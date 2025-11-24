import { authFetch } from '@/util/http.util.js'

export default class UserService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
  }

  async getUserById(userId) {
    const response = await authFetch(`${this.baseURL}/users/${userId}`)

    if (!response.ok) {
      return null
    }

    return await response.json()
  }

  async getUsers(searchQuery = null) {
    const response = await authFetch(
      `${this.baseURL}/users${searchQuery ? `?q=${searchQuery}` : ''}`,
    )

    if (!response.ok) {
      throw new Error('Failed to fetch users', response.statusText)
    }

    return await response.json()
  }
}
