export default class FavoritesService {
  constructor() {
    this.STORAGE_PREFIX = 'ufood_favorites_'
  }

  getCurrentUserId() {
    return '69098b9b4dbbc5ce277f6004'
  }

  getKey(userId) {
    return `${this.STORAGE_PREFIX}${userId}`
  }

  _readRaw(userId) {
    if (typeof window === 'undefined' || !userId) {
      return null
    }

    const raw = localStorage.getItem(this.getKey(userId))
    if (!raw) return null

    try {
      return JSON.parse(raw)
    } catch (e) {
      console.error('Invalid favorites data in localStorage', e)
      return null
    }
  }

  _writeRaw(userId, data) {
    if (typeof window === 'undefined' || !userId) return
    localStorage.setItem(this.getKey(userId), JSON.stringify(data))
  }

  _normalize(userId) {
    const raw = this._readRaw(userId)

    if (!raw) {
      return {
        lists: [
          {
            id: 'default',
            name: 'Restaurants favoris',
            restaurants: [],
          },
        ],
      }
    }

    if (raw.name && Array.isArray(raw.restaurants)) {
      return {
        lists: [
          {
            id: 'default',
            name: raw.name || 'Restaurants favoris',
            restaurants: raw.restaurants,
          },
        ],
      }
    }

    if (Array.isArray(raw.lists)) {
      return {
        lists: raw.lists.map((list, index) => ({
          id: list.id || `list_${index}`,
          name: list.name || `Liste ${index + 1}`,
          restaurants: Array.isArray(list.restaurants) ? list.restaurants : [],
        })),
      }
    }

    return {
      lists: [
        {
          id: 'default',
          name: 'Restaurants favoris',
          restaurants: [],
        },
      ],
    }
  }

  _save(userId, normalized) {
    this._writeRaw(userId, normalized)
  }

  async getAllLists(userId = this.getCurrentUserId()) {
    const data = this._normalize(userId)
    return {
      userId,
      lists: data.lists,
    }
  }

  async createList(name, userId = this.getCurrentUserId()) {
    const data = this._normalize(userId)
    const id = `list_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`

    const newList = {
      id,
      name: name?.trim() || 'Nouvelle liste',
      restaurants: [],
    }

    data.lists.push(newList)
    this._save(userId, data)

    return newList
  }

  async renameList(listId, newName, userId = this.getCurrentUserId()) {
    const data = this._normalize(userId)
    const list = data.lists.find((l) => l.id === listId)
    if (!list) return data.lists

    list.name = newName?.trim() || list.name
    this._save(userId, data)

    return data.lists
  }

  async deleteList(listId, userId = this.getCurrentUserId()) {
    const data = this._normalize(userId)

    if (data.lists.length <= 1) {
      return data.lists
    }

    data.lists = data.lists.filter((l) => l.id !== listId)
    this._save(userId, data)

    return data.lists
  }

  async addRestaurantToList(listId, restaurant, userId = this.getCurrentUserId()) {
    const data = this._normalize(userId)
    const list = data.lists.find((l) => l.id === listId) || data.lists[0]

    const normalized =
      typeof restaurant === 'object'
        ? {
            id: restaurant.id || restaurant._id || restaurant.restaurant_id,
            name: restaurant.name || '',
            slug: restaurant.slug || null,
          }
        : { id: restaurant }

    if (!normalized.id) {
      console.error('Cannot add favorite without valid id', restaurant)
      return list
    }

    const exists = list.restaurants.some((r) => r.id === normalized.id)
    if (!exists) {
      list.restaurants.push(normalized)
    }

    this._save(userId, data)
    return list
  }

  async removeRestaurantFromList(listId, restaurantId, userId = this.getCurrentUserId()) {
    const data = this._normalize(userId)
    const list = data.lists.find((l) => l.id === listId) || data.lists[0]

    list.restaurants = list.restaurants.filter((r) => r.id !== restaurantId)
    this._save(userId, data)

    return list
  }

  readFromStorage(userId) {
    if (typeof window === 'undefined' || !userId) {
      return {
        name: 'Restaurants favoris',
        restaurants: [],
      }
    }

    const raw = localStorage.getItem(this.getKey(userId))

    if (!raw) {
      return {
        name: 'Restaurants favoris',
        restaurants: [],
      }
    }

    try {
      const data = JSON.parse(raw)
      return {
        name: data.name || 'Restaurants favoris',
        restaurants: Array.isArray(data.restaurants) ? data.restaurants : [],
      }
    } catch (e) {
      console.error('Invalid favorites data in localStorage', e)
      return {
        name: 'Restaurants favoris',
        restaurants: [],
      }
    }
  }

  writeToStorage(userId, list) {
    if (typeof window === 'undefined' || !userId) return

    const payload = {
      name: list.name || 'Restaurants favoris',
      restaurants: Array.isArray(list.restaurants) ? list.restaurants : [],
    }
    localStorage.setItem(this.getKey(userId), JSON.stringify(payload))
  }

  async getFavoriteList(userId = this.getCurrentUserId()) {
    const data = this._normalize(userId)
    const list = data.lists[0]
    return {
      id: list.id,
      name: list.name,
      restaurants: list.restaurants,
    }
  }

  async addRestaurantToFavorites(userId = this.getCurrentUserId(), restaurant) {
    const data = this._normalize(userId)
    const list = data.lists[0]

    return this.addRestaurantToList(list.id, restaurant, userId)
  }

  async deleteRestaurantFromFavorites(userId = this.getCurrentUserId(), restaurantId) {
    const data = this._normalize(userId)
    const list = data.lists[0]

    return this.removeRestaurantFromList(list.id, restaurantId, userId)
  }

  async updateFavoriteList(favoriteList) {
    const userId = this.getCurrentUserId()
    const data = this._normalize(userId)

    const list = data.lists.find((l) => l.id === favoriteList.id) || data.lists[0]

    list.name = favoriteList.name || list.name
    list.restaurants = Array.isArray(favoriteList.restaurants)
      ? favoriteList.restaurants
      : list.restaurants

    this._save(userId, data)

    return {
      id: list.id,
      name: list.name,
      restaurants: list.restaurants,
    }
  }
}
