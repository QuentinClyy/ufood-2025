import { describe, it, expect, vi, beforeEach } from 'vitest'
import FavoritesService from '@/services/favorites.service.js'

const { authFetchMock } = vi.hoisted(() => ({
  authFetchMock: vi.fn(),
}))

vi.mock('@/util/http.util.js', () => {
  return {
    authFetch: authFetchMock,
  }
})

describe('FavoritesService', () => {
  const baseURL = 'https://api.fake.test'

  const createService = () => {
    const service = new FavoritesService()
    service.baseURL = baseURL
    return service
  }

  beforeEach(() => {
    localStorage.clear()
    vi.resetAllMocks()
  })

  it('getOrCreateCurrentFavoriteList retourne la liste en cache si elle existe', async () => {
    const cachedList = {
      id: 1,
      name: 'Cached List',
      restaurants: [{ id: 10 }],
    }

    localStorage.setItem('current_favorite_cache', JSON.stringify(cachedList))

    const service = createService()
    const spyGetFavorites = vi.spyOn(service, 'getFavoriteListsByUserId')
    const spyCreateFavorite = vi.spyOn(service, 'createFavoriteList')

    const result = await service.getOrCreateCurrentFavoriteList(123, 'user@test.com')

    expect(result).toEqual(cachedList)
    expect(spyGetFavorites).not.toHaveBeenCalled()
    expect(spyCreateFavorite).not.toHaveBeenCalled()
  })

  it('getOrCreateCurrentFavoriteList choisit "Default Favorites" si présent', async () => {
    const favoriteLists = [
      { id: 1, name: 'Random', restaurants: [] },
      { id: 2, name: 'Default Favorites', restaurants: [{ id: 5 }] },
    ]

    const service = createService()
    vi.spyOn(service, 'getFavoriteListsByUserId').mockResolvedValue(favoriteLists)

    const result = await service.getOrCreateCurrentFavoriteList(123, 'user@test.com')

    expect(result).toEqual(favoriteLists[1])

    const cached = JSON.parse(localStorage.getItem('current_favorite_cache'))
    expect(cached).toEqual(favoriteLists[1])
  })

  it("getOrCreateCurrentFavoriteList crée une liste par défaut si l'utilisateur n'en a aucune", async () => {
    const service = createService()

    vi.spyOn(service, 'getFavoriteListsByUserId').mockResolvedValue([])
    const createdList = {
      id: 99,
      name: 'Default Favorites',
      restaurants: [],
    }
    vi.spyOn(service, 'createFavoriteList').mockResolvedValue(createdList)

    const result = await service.getOrCreateCurrentFavoriteList(123, 'user@test.com')

    expect(result).toEqual(createdList)

    const cached = JSON.parse(localStorage.getItem('current_favorite_cache'))
    expect(cached).toEqual(createdList)
  })

  it('isInCurrentFavoriteList retourne true si le restaurant est dans la liste courante', () => {
    const cachedList = {
      id: 1,
      name: 'Default Favorites',
      restaurants: [{ id: 10 }, { id: 20 }],
    }
    localStorage.setItem('current_favorite_cache', JSON.stringify(cachedList))

    const service = createService()

    expect(service.isInCurrentFavoriteList(10)).toBe(true)
    expect(service.isInCurrentFavoriteList(999)).toBe(false)
  })

  it('addRestaurantToFavoriteList appelle authFetch et met à jour le cache', async () => {
    const initialList = {
      id: 1,
      name: 'Default Favorites',
      restaurants: [],
    }

    localStorage.setItem('current_favorite_cache', JSON.stringify(initialList))
    const service = createService()
    service.selectedFavoriteList = { ...initialList }

    authFetchMock.mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
    })

    await service.addRestaurantToFavoriteList(42)

    expect(authFetchMock).toHaveBeenCalledWith(
      `${baseURL}/favorites/${initialList.id}/restaurants`,
      expect.objectContaining({
        method: 'POST',
      }),
    )

    expect(service.selectedFavoriteList.restaurants).toEqual([{ id: 42 }])

    const cached = JSON.parse(localStorage.getItem('current_favorite_cache'))
    expect(cached.restaurants).toEqual([{ id: 42 }])
  })
})
