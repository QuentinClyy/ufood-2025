export default class AuthService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.token = import.meta.env.VITE_APP_TOKEN
    this.authURL = this.baseURL.replace('/unsecure', '')
  }

  registerToken(token) {
    this.token = token
  }

  async login(email, password) {
    const response = await fetch(`${this.authURL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: this.token,
      },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || 'Login failed')
    }

    const data = await response.json()
    const user = data.user || data
    if (data.token) {
      localStorage.setItem('token', data.token)
    }
    localStorage.setItem('user', JSON.stringify(user))
    return user
  }

  async signup(name, email, password) {
    const response = await fetch(`${this.authURL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: this.token,
      },
      body: JSON.stringify({ name, email, password }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || 'Signup failed')
    }

    const data = await response.json()
    const user = data.user || data
    if (data.token) {
      localStorage.setItem('token', data.token)
    }
    localStorage.setItem('user', JSON.stringify(user))
    return user
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      return JSON.parse(userStr)
    }
    return null
  }

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  async verifySession(userId) {
    const token = localStorage.getItem('token')
    if (!token) return false

    try {
      const response = await fetch(`${this.authURL}/users/${userId}`, {
        headers: {
          Authorization: token,
        },
      })

      if (response.status === 401 || response.status === 403) {
        this.logout()
        alert('Votre session a expiré. Veuillez vous reconnecter.')
        window.location.href = '/'
        return false
      }

      return response.ok
    } catch {
      return false
    }
  }
}
