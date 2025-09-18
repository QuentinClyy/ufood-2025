export default class RestaurantService {
  constructor() {
    this.baseURL = 'https://ufoodapi.herokuapp.com'
    this.token =
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiI2OGJhMzBmOTE3ZTlkZTI1MGM5MTkzYTgiLCJleHAiOjE3NTgyODc0NTd9.e-PleOhTfqfubssuV9ovJnTrP-FN5wz9quQdiiXDdMc'
  }

  registerToken(token) {
    this.token = token
  }

  async getRestaurants() {
    const response = await fetch(`${this.baseURL}/restaurants?limit=200`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    return await response.json()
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
