import { describe, it, expect } from 'vitest'
import { getLongestGap } from '../src/practicals/gaps.ts'

describe('getLongestGap', () => {
  it('finds a gap in the middle of the list', () => {
    expect(getLongestGap([0, 10, 20, 230, 240])).toBe(210)
  })

  it('finds a gap at the start of the list', () => {
    expect(getLongestGap([0, 90, 100])).toBe(90)
  })

  it('when one time , it has no gap', () => {
    expect(getLongestGap([5])).toBe(0)
  })

  it('when the list is empty', () => {
    expect(getLongestGap([])).toBe(0)
  })

  // your 3 tests go here
})
