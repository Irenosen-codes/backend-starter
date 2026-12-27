import { readFile, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { getLongestGap } from './gaps.ts'

// Make a 300 MB file to read
writeFileSync('big.tmp', Buffer.alloc(300 * 1024 * 1024))

let ticks: number[] = []

const clock = setInterval(() => {
  ticks.push(Math.round(performance.now()))
}, 5)

setTimeout(() => {
  readFileSync('big.tmp')
}, 100)

setTimeout(() => {
  console.log(`readFileSync: longest gap ${getLongestGap(ticks)} ms`)
  ticks = []

  readFile('big.tmp', (error) => {
    if (error) {
      console.log(error.message)
    }
    console.log(`readFile: longest gap ${getLongestGap(ticks)} ms`)
    clearInterval(clock)
    unlinkSync('big.tmp')
  })
}, 1500)
