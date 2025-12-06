// tests/unit/visits.service.test.js
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import VisitsService from '@/services/visits.service.js'

// on hoist le mock pour qu'il soit dispo dans vi.mock
const { authFetchMock } = vi.hoisted(() => ({
  authFetchMock: vi.fn(),
}))

vi.mock('@/util/http.util.js', () => {
  return {
    authFetch: authFetchMock,
  }
})

describe('VisitsService', () => {
  const baseURL = 'https://api.fake.test'

  const createService = () => {
    const service = new VisitsService()
    service.baseURL = baseURL // on force l'URL pour ne pas dépendre de l'env
    return service
  }

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
    vi.resetAllMocks()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('getVisitsByUserId utilise authFetch et retourne le JSON', async () => {
    const service = createService()
    const fakeData = { items: [{ id: 1 }, { id: 2 }] }

    authFetchMock.mockResolvedValueOnce({
      json: vi.fn().mockResolvedValue(fakeData),
    })

    const result = await service.getVisitsByUserId(123, 0)

    expect(authFetchMock).toHaveBeenCalledWith(`${baseURL}/users/123/restaurants/visits?page=0`)

    expect(result).toEqual(fakeData)
  })

  it('getVisitsByRestaurantId appelle fetch et retourne le JSON quand ok', async () => {
    const service = createService()
    const fakeData = { items: [{ id: 10 }] }

    fetch.mockResolvedValueOnce({
      ok: true,
      json: vi.fn().mockResolvedValue(fakeData),
    })

    const result = await service.getVisitsByRestaurantId(42, 1)

    expect(fetch).toHaveBeenCalledWith(`${baseURL}/unsecure/restaurants/42/visits?page=1`, {
      method: 'GET',
    })

    expect(result).toEqual(fakeData)
  })

  it('getVisitsByRestaurantId lance une erreur quand la réponse est non-ok', async () => {
    const service = createService()

    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
    })

    await expect(service.getVisitsByRestaurantId(10, 0)).rejects.toThrow(
      'Failed to fetch visits for restaurant 10',
    )
  })

  it('createVisit utilise authFetch et retourne le JSON quand ok', async () => {
    const service = createService()
    const fakeVisit = { id: 1, rating: 4 }

    authFetchMock.mockResolvedValueOnce({
      ok: true,
      statusText: 'OK',
      json: vi.fn().mockResolvedValue(fakeVisit),
    })

    const visitData = {
      date: '2025-01-01',
      rating: 5,
      comment: 'Super resto',
    }

    const result = await service.createVisit(123, 456, visitData)

    expect(authFetchMock).toHaveBeenCalledWith(
      `${baseURL}/users/123/restaurants/visits`,
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          restaurant_id: 456,
          date: visitData.date,
          rating: visitData.rating,
          comment: visitData.comment,
        }),
      }),
    )

    expect(result).toEqual(fakeVisit)
  })

  it('createVisit lance une erreur quand la réponse est non-ok', async () => {
    const service = createService()

    authFetchMock.mockResolvedValueOnce({
      ok: false,
      statusText: 'Bad Request',
    })

    const visitData = {
      date: '2025-01-01',
      rating: 3,
      comment: 'Moyen',
    }

    await expect(service.createVisit(123, 456, visitData)).rejects.toThrow(
      'Failed to create visit: Bad Request',
    )
  })
})
