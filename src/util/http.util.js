const STATIC_TOKEN = import.meta.env.VITE_APP_TOKEN

export async function authFetch(url, options = {}) {
  const token = localStorage.getItem('token') || STATIC_TOKEN

  const headers = {
    ...options.headers,
    Authorization: token,
  }

  const response = await fetch(url, { ...options, headers })

  if (response.status === 401) {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    alert('Votre session a expiré. Veuillez vous reconnecter.')
    window.location.href = '/'
  }

  return response
}
