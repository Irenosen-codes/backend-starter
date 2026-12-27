# Blocking and non-blocking file reads

## What I measured

I tested two ways of reading a 300 MB file to see how they affect other tasks running in JavaScript.

## Results

| Way of reading | Longest gap |
| -------------- | ----------- |
| `readFileSync` | 140 ms      |
| `readFile`     | 5 ms        |

## Why the first one blocks

With readFileSync, JavaScript reads the file on the main thread. The call stack stays busy until the reading is finished, so the event loop cannot run other waiting tasks.

With readFile, a worker from the thread pool handles the file reading while the main thread remains free. When the reading is finished, the callback waits in a queue until the event loop can put it on the call stack to run.

## What I would use in a server

I would use readFile because it allows the server to keep handling other tasks while waiting for a file to finish reading.
