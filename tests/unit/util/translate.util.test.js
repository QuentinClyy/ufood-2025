import { describe, it, expect } from 'vitest'
import { translateDay } from '@/util/translate.util.js'

describe('translateDay', () => {
  it('translate Monday to Lundi', () => {
    expect(translateDay('Monday')).toBe('Lundi')
  })

  it('translate Sunday to Dimanche', () => {
    expect(translateDay('Sunday')).toBe('Dimanche')
  })

  it('nest pas un jour de la semaine', () => {
    expect(translateDay('Jour')).toBe('Jour')
  })
})
