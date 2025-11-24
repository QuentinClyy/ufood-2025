export default class AuthService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.token = import.meta.env.VITE_APP_TOKEN
  }

  registerToken(token) {
    this.token = token
  }

  async getCurrentUser() {
    return {
      id: '6923623cc97ee38ee758bb9f',
      email: 'ಠ_ಠ@gmail.com',
    }
  }
}
