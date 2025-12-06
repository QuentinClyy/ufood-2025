import { describe, it, expect } from 'vitest'
import { normalizeString } from '@/util/string.util.js'

describe('normalizeString', () => {
  it('retire les accents simples', () => {
    expect(normalizeString('école')).toBe('ecole')
    expect(normalizeString('CAFÉ')).toBe('CAFE')
  })

  it('laisse une string sans accents intacte', () => {
    expect(normalizeString('restaurant')).toBe('restaurant')
  })

  it('gère la string vide', () => {
    expect(normalizeString('')).toBe('')
  })
})
