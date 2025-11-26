import { authFetch } from '@/util/http.util.js'

export default class FavoritesService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.currentCacheKey = 'current_favorite_cache'
    this.selectedFavoriteList = this.getCurrentFromCache()
  }

  async getOrCreateCurrentFavoriteList(userId, userEmail) {
    if (!userEmail || !userId) return null
    this.selectedFavoriteList = this.getCurrentFromCache()

    if (!this.selectedFavoriteList) {
      const data = await this.getFavoriteListsByUserId(userId)
      const defaultFavorites = data?.filter(
        (favoriteList) => favoriteList.name === 'Default Favorites',
      )

      if (defaultFavorites.length > 0) {
        this.selectedFavoriteList = defaultFavorites[0]
      } else {
        this.selectedFavoriteList =
          data.length > 0
            ? data[0]
            : await this.createFavoriteList(userEmail, 'Default Favorites', [])
      }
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

  async createFavoriteList(userEmail, favoriteListName, restaurantList = []) {
    const response = await authFetch(`${this.baseURL}/favorites`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: favoriteListName,
        restaurants: restaurantList,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create favorite list: ${response.statusText}`)
    }

    return await response.json()
  }

  async updateFavoriteListById(listId, name, restaurants = []) {
    const response = await authFetch(`${this.baseURL}/favorites/${listId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        restaurants,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to update favorite list: ${response.statusText}`)
    }
  }

  async getFavoriteListsByUserId(userId) {
    const response = await fetch(`${this.baseURL}/unsecure/users/${userId}/favorites`, {
      method: 'GET',
    })

    if (!response.ok) {
      throw new Error(`Failed to get favorite list: ${response.statusText}`)
    }

    const data = await response.json()
    return data.items
  }

  async deleteFavoriteListById(favoriteListId) {
    const response = await authFetch(`${this.baseURL}/favorites/${favoriteListId}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error(`Failed to delete favorite list: ${response.statusText}`)
    }
  }

  async addRestaurantToFavoriteList(restaurantId) {
    const response = await authFetch(
      `${this.baseURL}/favorites/${this.selectedFavoriteList.id}/restaurants`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: restaurantId,
        }),
      },
    )

    if (!response.ok) {
      throw new Error(`Failed to add restaurant: ${response.statusText}`)
    } else {
      this.selectedFavoriteList.restaurants.push({ id: restaurantId })
      this.cacheCurrentFavoriteList(this.selectedFavoriteList)
    }
  }

  async deleteRestaurantFromFavoriteList(restaurantId, listId = null) {
    if (!listId) listId = this.selectedFavoriteList.id

    const response = await authFetch(
      `${this.baseURL}/favorites/${listId}/restaurants/${restaurantId}`,
      { method: 'DELETE' },
    )

    if (!response.ok) {
      throw new Error(`Failed to delete restaurant from favorite list: ${response.statusText}`)
    } else {
      if (listId === this.selectedFavoriteList.id) {
        this.selectedFavoriteList = this.selectedFavoriteList.restaurants.filter(
          (partialRestaurant) => partialRestaurant.id !== listId,
        )
        this.cacheCurrentFavoriteList(this.selectedFavoriteList)
      }
    }
  }

  getCurrentFromCache() {
    return JSON.parse(localStorage.getItem(this.currentCacheKey))
  }

  cacheCurrentFavoriteList(favoriteList) {
    localStorage.setItem(this.currentCacheKey, JSON.stringify(favoriteList))
  }

  clearCurrentFavoriteList() {
    localStorage.removeItem(this.currentCacheKey)
    this.selectedFavoriteList = null
  }
}
