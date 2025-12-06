// tests/unit/restaurant.service.test.js
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import RestaurantService from '@/services/restaurant.service.js'

describe('RestaurantService', () => {
  const baseURL = 'https://api.fake.test'

  const createService = () => {
    const service = new RestaurantService()
    service.baseURL = baseURL
    return service
  }

  beforeEach(() => {
    sessionStorage.clear()
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  it('getFromCache retourne les données si elles ne sont pas expirées', () => {
    const service = createService()
    const data = { items: [{ id: 1 }] }
    const cached = {
      timestamp: Date.now(),
      data,
    }

    sessionStorage.setItem(service.cacheKey, JSON.stringify(cached))

    const result = service.getFromCache()

    expect(result).toEqual(data)
  })

  it('getFromCache retourne null si le cache est expiré', () => {
    const service = createService()
    const data = { items: [{ id: 1 }] }
    const fifteenMinutes = 15 * 60 * 1000

    const cached = {
      timestamp: Date.now() - fifteenMinutes - 1000,
      data,
    }

    sessionStorage.setItem(service.cacheKey, JSON.stringify(cached))

    const result = service.getFromCache()

    expect(result).toBeNull()
  })

  it('getRestaurants retourne les données depuis le cache si disponible', async () => {
    const service = createService()
    const data = { items: [{ id: 1 }, { id: 2 }] }

    const cached = {
      timestamp: Date.now(),
      data,
    }

    sessionStorage.setItem(service.cacheKey, JSON.stringify(cached))

    const result = await service.getRestaurants()

    expect(result).toEqual(data)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('getRestaurants appelle l’API si le cache est vide et met en cache le résultat', async () => {
    const service = createService()
    const apiData = { items: [{ id: 1 }] }

    fetch.mockResolvedValueOnce({
      json: vi.fn().mockResolvedValue(apiData),
    })

    const result = await service.getRestaurants()

    expect(fetch).toHaveBeenCalledWith(`${baseURL}/unsecure/restaurants?limit=200`)
    expect(result).toEqual(apiData)

    const stored = JSON.parse(sessionStorage.getItem(service.cacheKey))
    expect(stored.data).toEqual(apiData)
  })

  it('getRestaurantById utilise le cache si disponible', async () => {
    const service = createService()
    const data = {
      items: [
        { id: 1, name: 'A' },
        { id: 2, name: 'B' },
      ],
    }

    const cached = {
      timestamp: Date.now(),
      data,
    }

    sessionStorage.setItem(service.cacheKey, JSON.stringify(cached))

    const result = await service.getRestaurantById(2)

    expect(result).toEqual({ id: 2, name: 'B' })
    expect(fetch).not.toHaveBeenCalled()
  })

  it("getRestaurantById appelle l'API si le cache est vide", async () => {
    const service = createService()
    const apiRestaurant = { id: 10, name: 'From API' }

    fetch.mockResolvedValueOnce({
      json: vi.fn().mockResolvedValue(apiRestaurant),
    })

    const result = await service.getRestaurantById(10)

    expect(fetch).toHaveBeenCalledWith(`${baseURL}/unsecure/restaurants/10`)
    expect(result).toEqual(apiRestaurant)
  })
})
