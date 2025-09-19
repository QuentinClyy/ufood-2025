export default class VisitsService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.token = import.meta.env.VITE_APP_TOKEN
  }

  registerToken(token) {
    this.token = token
  }

  async getVisits(userId) {
    const response = await fetch(`${this.baseURL}/users/${userId}/restaurants/visits`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    return await response.json()
  }
}
