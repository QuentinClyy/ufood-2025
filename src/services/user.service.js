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

  // Would be better to have return user email and user name with visit
  async getPartialUserById(userId) {
    const response = await authFetch(`${this.baseURL}/unsecure/users/${userId}`, {
      method: 'GET',
    })

    if (!response.ok) {
      return null
    }

    const user = await response.json()
    return {
      id: userId,
      email: user.email,
      name: user.name,
    }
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

  async isFollowingUserById(userId) {
    const response = await authFetch(`${this.baseURL}/follow/${userId}`, {
      method: 'GET',
    })

    return response.ok
  }

  async followUserById(userId) {
    const response = await authFetch(`${this.baseURL}/follow`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id: userId }),
    })

    if (!response.ok) {
      throw new Error('Failed to follow user', response.statusText)
    }

    return await response.json()
  }

  async unfollowUserById(userId) {
    const response = await authFetch(`${this.baseURL}/follow/${userId}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error('Failed to unfollow user', response.statusText)
    }

    return await response.json()
  }
}
