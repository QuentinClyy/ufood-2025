export default class FavoritesService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.cacheKey = 'favorites_cache'
    this.currentCacheKey = 'current_favorite_cache'
    this.selectedFavoriteList = this.getCurrentFromCache()
  }

  async getOrCreateCurrentFavoriteList(userEmail) {
    if (!userEmail) return null

    if (!this.selectedFavoriteList) {
      const cachedData = this.getFromCache()
      const filteredOutByEmail = cachedData.filter((item) => item.owner.email === userEmail)
      this.selectedFavoriteList =
        filteredOutByEmail.length > 0
          ? filteredOutByEmail[0]
          : await this.createFavoriteList(userEmail, 'Default Favorites', [])
    }

    this.cacheCurrentFavoriteList(this.selectedFavoriteList)
    return this.selectedFavoriteList
  }

  getCurrentFavoriteListName() {
    this.selectedFavoriteList = this.getCurrentFromCache()
    return this.selectedFavoriteList?.name || null
  }

  setCurrentFavoriteList(favoriteList) {
    this.selectedFavoriteList = favoriteList
    this.cacheCurrentFavoriteList(favoriteList)
  }

  isInCurrentFavoriteList(restaurantId) {
    this.selectedFavoriteList = this.getCurrentFromCache()
    return this.selectedFavoriteList?.restaurants.some(
      (restaurant) => restaurant.id === restaurantId,
    )
  }

  async getFavoriteListById(favoriteListId) {
    const cachedData = this.getFromCache()

    if (cachedData) return cachedData.find((list) => list.id === favoriteListId)

    const response = await fetch(`${this.baseURL}/favorites/${favoriteListId}`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    const favoriteList = await response.json()

    this.cacheData(favoriteList)

    return favoriteList
  }

  async createFavoriteList(userEmail, favoriteListName, restaurantList = []) {
    const response = await fetch(`${this.baseURL}/favorites`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authorization: `${this.token}`,
      },
      body: JSON.stringify({
        name: favoriteListName,
        owner: userEmail, // Should be removed when adding token from auth
        restaurants: restaurantList,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create favorite list: ${response.statusText}`)
    }

    const favoriteList = await response.json()

    this.cacheData(favoriteList)

    return favoriteList
  }

  updateFavoriteListById(listId, name, owner, restaurants = []) {
    const list = {
      id: listId,
      name,
      owner,
      restaurants,
    }

    this.updateListCache(list)
  }

  getFavoriteListsByUserId(userId) {
    const data = this.getFromCache()
    return data.filter((list) => list.owner.id === userId)
  }

  async renameList(listId, newName) {
    const data = this.getFromCache()
    const list = data.find((list) => list.id === listId)
    if (!list) return data

    list.name = newName?.trim() || list.name
    await this.updateFavoriteListById(list.id, list.name, list.owner, list.restaurants)
    // this.updateListCache(list)

    // TODO update in backend

    return data
  }

  async deleteFavoriteListById(favoriteListId) {
    const cachedData = this.getFromCache()
    const newData = cachedData.filter((list) => list.id !== favoriteListId)

    localStorage.setItem(this.cacheKey, JSON.stringify(newData))

    const response = await fetch(`${this.baseURL}/favorites/${favoriteListId}`, {
      method: 'DELETE',
      headers: {
        authorization: `${this.token}`,
      },
    })

    if (!response.ok) {
      throw new Error(`Failed to delete favorite list: ${response.statusText}`)
    }
  }

  async addRestaurantToFavoriteList(restaurantId) {
    this.selectedFavoriteList.restaurants.push({ id: restaurantId })
    this.cacheCurrentFavoriteList(this.selectedFavoriteList)
    await this.updateFavoriteListById(
      this.selectedFavoriteList.id,
      this.selectedFavoriteList.name,
      this.selectedFavoriteList.owner,
      this.selectedFavoriteList.restaurants,
    )
    // this.updateListCache(this.selectedFavoriteList)
    // TODO update in backend
  }

  async deleteRestaurantFromFavoriteList(restaurantId, listId = null) {
    if (!listId) listId = this.selectedFavoriteList.id

    const cachedData = this.getFromCache()
    const updatedList = cachedData.find((list) => list.id === listId)
    updatedList.restaurants = updatedList.restaurants.filter(
      (partialRestaurant) => partialRestaurant.id !== restaurantId,
    )

    if (updatedList.id === this.selectedFavoriteList.id) {
      this.selectedFavoriteList = updatedList
      this.cacheCurrentFavoriteList(this.selectedFavoriteList)
    }

    await this.updateFavoriteListById(
      updatedList.id,
      updatedList.name,
      updatedList.owner,
      updatedList.restaurants,
    )
    // this.updateListCache(updatedList)
    // TODO update in backend
  }

  getFromCache() {
    const cachedData = JSON.parse(localStorage.getItem(this.cacheKey))
    if (cachedData) {
      return cachedData
    }
    return null
  }

  async updateCache() {
    let cachedData = this.getFromCache()
    if (!cachedData) return

    cachedData.map(async (list) => {
      return await this.getFavoriteListById(list.id)
    })

    this.selectedFavoriteList = cachedData.find((list) => list.id === this.selectedFavoriteList.id)
    this.cacheCurrentFavoriteList(this.selectedFavoriteList)
  }

  updateListCache(updatedList) {
    const cachedData = JSON.parse(localStorage.getItem(this.cacheKey))
    if (!cachedData) return

    const newData = cachedData.map((list) => (list.id === updatedList.id ? updatedList : list))

    localStorage.setItem(this.cacheKey, JSON.stringify(newData))
  }

  cacheData(data, isDefault = false) {
    const cachedData = JSON.parse(localStorage.getItem(this.cacheKey))
    let dataToCache = []

    if (cachedData) dataToCache.push(...cachedData)
    dataToCache.push({
      ...data,
      isDefault,
    })

    localStorage.setItem(this.cacheKey, JSON.stringify(dataToCache))
  }

  getCurrentFromCache() {
    return JSON.parse(localStorage.getItem(this.currentCacheKey))
  }

  cacheCurrentFavoriteList(favoriteList) {
    localStorage.setItem(this.currentCacheKey, JSON.stringify(favoriteList))
  }
}
