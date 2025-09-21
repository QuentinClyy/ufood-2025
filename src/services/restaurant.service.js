export default class RestaurantService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.cacheKey = 'restaurants_cache'
    this.token = import.meta.env.VITE_APP_TOKEN
  }

  registerToken(token) {
    this.token = token
  }

  async getRestaurants() {
    const cachedData = this.getFromCache()

    if (cachedData) {
      return cachedData
    }

    const response = await fetch(`${this.baseURL}/restaurants?limit=200`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    const data = await response.json()

    if (data && data.items) {
      this.cacheData(data)

      return data
    }

    return []
  }

  async getRestaurantById(restaurantId) {
    const cachedData = this.getFromCache()

    if (cachedData) {
      return cachedData.items.find((restaurant) => restaurant.id === restaurantId)
    }

    const response = await fetch(`${this.baseURL}/restaurants/${restaurantId}`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    return await response.json()
  }

  getFromCache() {
    const cachedData = sessionStorage.getItem(this.cacheKey)
    if (cachedData) {
      const { timestamp, data } = JSON.parse(cachedData)
      const timeToExpire = 15 * 60 * 1000

      if (Date.now() - timestamp < timeToExpire) {
        console.log('Successfully gotten restaurants from cache')
        return data
      }
    }
    return null
  }

  cacheData(data) {
    const dataToCache = {
      timestamp: Date.now(),
      data,
    }
    sessionStorage.setItem(this.cacheKey, JSON.stringify(dataToCache))
  }
}
