import { describe, it, expect } from 'vitest'
import { summariseClient } from '../src/practicals/client-summary.ts'

const tola = {
  name: 'Tola Studios',
  contacts: { email: 'hello@tolastudios.com', phone: '0803 555 1234' },
  projects: [
    { title: 'Logo', fee: 300, paid: true },
    { title: 'Reel', fee: 900, paid: false },
  ],
}

const kemi = {
  name: 'Kemi',
  projects: [{ title: 'Banner', fee: 150, paid: false }],
}

describe('summariseClient ', () => {
  it('sums up the payments', () => {
    expect(summariseClient(tola).total).toBe(1200)
  })

  it('gets the unpaid value', () => {
    expect(summariseClient(tola).unpaid).toBe(900)
  })

  it('reveals clients email', () => {
    expect(summariseClient(kemi).email).toBe('none')
  })
})
