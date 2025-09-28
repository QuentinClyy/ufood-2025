export default class AuthService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.token = import.meta.env.VITE_APP_TOKEN
  }

  registerToken(token) {
    this.token = token
  }

  getUser() {}
}
