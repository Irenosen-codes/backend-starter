import { describe, it, expect } from 'vitest'
import { priceJob, toMinutes } from '../src/practicals/subtitle-pricer.ts'

describe('priceJob', () => {
  it('takes 10% off a job of 15 minutes or more', () => {
    expect(priceJob({ type: 'voiceover', minute: 20, is4k: false, rush: false })).toBe(72000)
  })

  it('takes 10% off a job of 10 minutes or more', () => {
    expect(priceJob({ type: 'subtitles', minute: 10, is4k: true, rush: true })).toBe(16000)
  })

  it('takes 10% off a job of 10 minutes or more', () => {
    expect(priceJob({ type: 'translation', minute: 10, is4k: false, rush: false })).toBe(25000)
  })

  it('takes a text and gives a number', () => {
    expect(toMinutes('20')).toBe(20)
  })
})
