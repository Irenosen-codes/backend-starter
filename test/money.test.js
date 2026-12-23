import { describe, it, expect } from 'vitest'
import { toKobo } from '../src/money.js'

describe('toKobo', () => {
  it('change naira into kobo', () => {
    expect(toKobo(1500)).toBe(150000)
  })

  it('turns decimal to whole number', () => {
    expect(toKobo(19.99)).toBe(1999)
  })

  it('change 0 naira to 0 kobo', () => {
    expect(toKobo(0)).toBe(0)
  })
})
