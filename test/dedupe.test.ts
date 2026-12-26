import { describe, it, expect } from 'vitest'
import { dedupe } from '../src/practicals/dedupe.ts'

describe('dedupe', () => {
  it('remove repeated number', () => {
    expect(dedupe([3, 1, 3, 2, 1])).toEqual([3, 1, 2])
  })

  it('removes repitition', () => {
    expect(dedupe(['reel', 'edit', 'reel'])).toEqual(['reel', 'edit'])
  })

  it('list stays the same', () => {
    expect(dedupe(['Reel', 'reel'])).toEqual(['Reel', 'reel'])
  })
})
