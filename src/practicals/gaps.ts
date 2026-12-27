export function getLongestGap(times: number[]): number {
  let LongestGap = 0
  for (let i = 1; i < times.length; i++) {
    const gap = times[i] - times[i - 1]
    if (gap > LongestGap) {
      LongestGap = gap
    }
  }
  return LongestGap
}
