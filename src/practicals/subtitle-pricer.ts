type JobType = 'subtitles' | 'translation' | 'voiceover' | 'other'

export interface PricingJob {
  type: JobType
  minute: number
  is4k: boolean
  rush: boolean
}

function getRate(type: JobType): number {
  if (type === 'translation') {
    return 2500
  }
  if (type === 'voiceover') {
    return 4000
  } else {
    return 1000
  }
}

export function priceJob(job: PricingJob): number {
  let price = getRate(job.type) * job.minute

  if (job.minute >= 15) {
    price = price - (price * 10) / 100
  }

  if (job.is4k) {
    price += 1000
  }

  if (job.rush) {
    price += 5000
  }

  return price
}

export function toMinutes(value: number | string): number {
  if (typeof value === 'string') {
    return Number(value)
  } else {
    return value
  }
}
