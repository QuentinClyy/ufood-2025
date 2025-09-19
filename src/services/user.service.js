export default class UserService {
  constructor() {
    this.baseURL = 'https://ufoodapi.herokuapp.com'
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

    return await response.json()
  }
}
