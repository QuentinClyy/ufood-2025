import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import AuthService from '@/services/auth.service.js'
import { showToast } from '@/util/toast-manager.helper.js'

vi.mock('@/util/toast-manager.helper.js', () => ({
  showToast: vi.fn(),
}))

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('fetch', vi.fn())
})

afterEach(() => {
  vi.resetAllMocks()
})

describe('AuthService', () => {
  const baseURL = 'https://api.fake.test'

  const createService = () => {
    const service = new AuthService()
    service.baseURL = baseURL
    return service
  }

  it('login stocke le token et le user et retourne le user', async () => {
    const fakeUser = { id: 1, name: 'Test User' }

    fetch.mockResolvedValueOnce({
      ok: true,
      json: vi.fn().mockResolvedValue({
        token: 'my-token',
        user: fakeUser,
      }),
    })

    const service = createService()
    const result = await service.login('test@example.com', 'password')

    expect(fetch).toHaveBeenCalledWith(`${baseURL}/login`, expect.any(Object))
    expect(localStorage.getItem('currentToken')).toBe('my-token')
    expect(JSON.parse(localStorage.getItem('currentUser'))).toEqual(fakeUser)
    expect(result).toEqual(fakeUser)
  })

  it('login lance une erreur quand la réponse n’est pas ok', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      json: vi.fn().mockResolvedValue({ message: 'Bad credentials' }),
    })

    const service = createService()

    await expect(service.login('bad@example.com', 'wrong')).rejects.toThrow('Bad credentials')
  })

  it('logout supprime le token, le user et affiche un toast en cas de succès', async () => {
    localStorage.setItem('currentToken', 'token')
    localStorage.setItem('currentUser', JSON.stringify({ id: 1 }))

    fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
    })

    const service = createService()
    await service.logout()

    expect(localStorage.getItem('currentToken')).toBeNull()
    expect(localStorage.getItem('currentUser')).toBeNull()
    expect(showToast).toHaveBeenCalledWith('Déconnexion réussie', 'success')
  })

  it("logout affiche une erreur toast en cas d'échec", async () => {
    fetch.mockRejectedValueOnce(new Error('Network error'))

    const service = createService()
    await service.logout()

    expect(showToast).toHaveBeenCalledWith('Logout error', 'error')
  })
})
