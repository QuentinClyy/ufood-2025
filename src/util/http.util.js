import { showToast } from '@/util/toast-manager.helper.js'

const STATIC_TOKEN = import.meta.env.VITE_APP_TOKEN

const tokenCacheKey = 'currentToken'
const currentUserCacheKey = 'currentUser'

export async function authFetch(url, options = {}) {
  const token = localStorage.getItem(tokenCacheKey) || STATIC_TOKEN

  const headers = {
    ...options.headers,
    Authorization: token,
  }

  const response = await fetch(url, { ...options, headers })

  if (response.status === 401) {
    localStorage.removeItem(tokenCacheKey)
    localStorage.removeItem(currentUserCacheKey)
    window.dispatchEvent(new Event('auth-updated'))
    showToast('Votre session a expiré. Veuillez vous reconnecter.', 'warning')
  }

  return response
}
