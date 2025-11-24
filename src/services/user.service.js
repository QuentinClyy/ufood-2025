export default class UserService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.token = import.meta.env.VITE_APP_TOKEN
  }

  registerToken(token) {
    this.token = token
  }

  async getUserById(userId) {
    const response = await fetch(`${this.baseURL}/users/${userId}`, {
      headers: {
        authorization: `${this.token}`,
      },
    })

    if (!response.ok) {
      return null
    }

    return await response.json()
  }
}
