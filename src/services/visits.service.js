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

  async createVisit(userId, restaurantId, visitData) {
    const response = await fetch(`${this.baseURL}/users/${userId}/restaurants/visits`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        authorization: `${this.token}`,
      },
      body: JSON.stringify({
        restaurant_id: restaurantId,
        date: visitData.date,
        rating: visitData.rating,
        comment: visitData.comment,
      }),
    })

    if (!response.ok) {
      throw new Error(`Failed to create visit: ${response.statusText}`)
    }

    return await response.json()
  }
}
