import { describe, it, expect } from 'vitest'
import { toKobo } from '../src/money.js'
import { toNaira } from '../src/money.js'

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

describe('toNaira', () => {
  it('change kobo into naira', () => {
    expect(toNaira(150000)).toBe(1500)
  })

  it('turn whole number to have a decimal', () => {
    expect(toNaira(1999)).toBe(19.99)
  })

  it('change 0 kobo to 0 naira', () => {
    expect(toNaira(0)).toBe(0)
  })
})
