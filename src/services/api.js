export default class Api {
  constructor() {
    this.baseURL = ''
  }

  registerToken(token) {
    this.token = token
  }

  async foo() {}

  async getRestaurants() {
    const response = await fetch(`${this.baseURL}/restaurants?limit=20`, {
      headers: {
        authorization: `${this.token}`,
      },
    })
    return await response.json()
  }
}
