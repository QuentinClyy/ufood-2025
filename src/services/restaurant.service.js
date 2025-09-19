export default class RestaurantService {
  constructor() {
    this.baseURL = 'https://ufoodapi.herokuapp.com'
    this.cacheKey = 'restaurants_cache'
    this.token =
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiI2OGJhMzBmOTE3ZTlkZTI1MGM5MTkzYTgiLCJleHAiOjE3NTgyODc0NTd9.e-PleOhTfqfubssuV9ovJnTrP-FN5wz9quQdiiXDdMc'
  }

  registerToken(token) {
    this.token = token
  }

  async getRestaurants() {
    const cachedData = sessionStorage.getItem(this.cacheKey)
    if (cachedData) {
      const { timestamp, data } = JSON.parse(cachedData)
      const timeToExpire = 15 * 60 * 1000

      if (Date.now() - timestamp < timeToExpire) {
        console.log('Successfully gotten restaurants from cache')
        return data
      }
    }

    const response = await fetch(`${this.baseURL}/restaurants?limit=200`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    const data = await response.json()

    if (data && data.items) {
      const dataToCache = {
        timestamp: Date.now(),
        data,
      }
      sessionStorage.setItem(this.cacheKey, JSON.stringify(dataToCache))

      return data
    }

    return []
  }

  async getRestaurantById(restaurantId) {
    const response = await fetch(`${this.baseURL}/restaurants/${restaurantId}`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    return await response.json()
  }

  async getUserVisits(userId) {
    const response = await fetch(`${this.baseURL}/users/${userId}/restaurants/visits`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    return await response.json()
  }
}
