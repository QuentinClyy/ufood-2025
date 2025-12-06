import { ref } from 'vue'
import { showToast } from '@/util/toast-manager.helper.js'

const currentUser = ref(null)

export default class AuthService {
  constructor() {
    this.baseURL = import.meta.env.VITE_APP_API_URL
    this.tokenCacheKey = 'currentToken'
    this.currentUserCacheKey = 'currentUser'
  }

  async login(email, password) {
    const response = await fetch(`${this.baseURL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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
      localStorage.setItem(this.tokenCacheKey, data.token)
    }
    localStorage.setItem(this.currentUserCacheKey, JSON.stringify(user))

    currentUser.value = user

    return user
  }

  async signup(name, email, password) {
    const response = await fetch(`${this.baseURL}/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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
      localStorage.setItem(this.tokenCacheKey, data.token)
    } else {
      return await this.login(email, password)
    }
    localStorage.setItem(this.currentUserCacheKey, JSON.stringify(user))

    currentUser.value = user

    return user
  }

  getCurrentUser() {
    const userStr = localStorage.getItem(this.currentUserCacheKey)
    if (userStr) {
      currentUser.value = JSON.parse(userStr)
      return currentUser.value
    }
    return null
  }

  async logout() {
    try {
      const response = await fetch(`${this.baseURL}/logout`, {
        method: 'POST',
        headers: {
          Authorization: localStorage.getItem(this.tokenCacheKey),
        },
      })

      if (!response.ok) {
        throw new Error(response.status)
      }

      localStorage.removeItem(this.tokenCacheKey)
      localStorage.removeItem(this.currentUserCacheKey)
      currentUser.value = null
      showToast('Déconnexion réussie', 'success')
    } catch (error) {
      showToast('Logout error', 'error')
      console.error('Logout error:', error)
    }
  }

  async isAuthenticated() {
    const token = localStorage.getItem(this.tokenCacheKey)
    if (!token) return false

    try {
      const response = await fetch(`${this.baseURL}/tokenInfo`, {
        //todo: token route returns unauthorized
        method: 'GET',
        headers: {
          Authorization: token,
        },
      })

      if (response.status === 401 || response.status === 403) {
        await this.logout()
        window.dispatchEvent(new Event('auth-updated'))
        showToast('Votre session a expiré. Veuillez vous reconnecter.', 'warning')
        return false
      }

      return response.ok
    } catch {
      return false
    }
  }
}
