export default class FavoritesService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.token = import.meta.env.VITE_APP_TOKEN
  }

  registerToken(token) {
    this.token = token
  }

  async getFavoriteList(favoriteListId) {
    const response = await fetch(`${this.baseURL}/favorites/${favoriteListId}`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    return await response.json()
  }

  async addRestaurantToFavorites(favoriteListId, restaurantId) {
    console.error('ADDING')
    const response = await fetch(`${this.baseURL}/favorites/${favoriteListId}/restaurants`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authorization: `${this.token}`,
      },
      body: JSON.stringify({
        id: restaurantId,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to add restaurant to favorite list: ${response.statusText}`)
    }

    return await response.json()
  }

  async deleteRestaurantFromFavorites(favoriteListId, restaurantId) {
    const response = await fetch(
      `${this.baseURL}/favorites/${favoriteListId}/restaurants/${restaurantId}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          authorization: `${this.token}`,
        },
      },
    )

    if (!response.ok) {
      throw new Error(`Failed to delete restaurant from favorite list: ${response.statusText}`)
    }

    return await response.json()
  }

  async updateFavoriteList(favoriteList) {
    const response = await fetch(`${this.baseURL}/favorites/${favoriteList.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        authorization: `${this.token}`,
      },
      body: JSON.stringify(favoriteList),
    })

    if (!response.ok) {
      throw new Error(`Failed to update favorite list: ${response.statusText}`)
    }

    return await response.json()
  }

  async createFavoriteList(userId, favoriteListName, restaurantIds) {
    const response = await fetch(`${this.baseURL}/favorites`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authorization: `${this.token}`,
      },
      body: JSON.stringify({
        name: favoriteListName,
        owner: userId,
        restaurants: restaurantIds,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create favorite list: ${response.statusText}`)
    }

    return await response.json()
  }
}
