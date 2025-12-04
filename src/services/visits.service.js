import { authFetch } from '@/util/http.util.js'

export default class VisitsService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
  }

  async getVisitsByUserId(userId, page = 0) {
    const response = await authFetch(
      `${this.baseURL}/users/${userId}/restaurants/visits?page=${page}`,
    )

    return await response.json()
  }

  async getVisitsByRestaurantId(restaurantId, page = 0) {
    const response = await fetch(
      `${this.baseURL}/unsecure/restaurants/${restaurantId}/visits?page=${page}`,
      {
        method: 'GET',
      },
    )

    if (!response.ok) {
      throw new Error(`Failed to fetch visits for restaurant ${restaurantId}`)
    }

    return await response.json()
  }

  async createVisit(userId, restaurantId, visitData) {
    const response = await authFetch(`${this.baseURL}/users/${userId}/restaurants/visits`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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
