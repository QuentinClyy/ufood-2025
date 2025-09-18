export default class UserService {
  constructor() {
    this.baseURL = 'https://ufoodapi.herokuapp.com'
    this.token =
      'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiI2OGJhMzBmOTE3ZTlkZTI1MGM5MTkzYTgiLCJleHAiOjE3NTgyODc0NTd9.e-PleOhTfqfubssuV9ovJnTrP-FN5wz9quQdiiXDdMc'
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
