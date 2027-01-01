import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

const file = process.argv[2] ?? "big.csv";
const input = createReadStream(file, "utf8");
const lines = createInterface({ input });

let isFirst = true;
let count = 0;
let totalAmount = 0;

const totals: Record<string, number> = {};

const timeNow = Date.now()
const memory = () => Math.round(process.memoryUsage().rss / 1024 / 1024);

let highest = 0

const timer = setInterval(() => {
   highest = Math.max(highest, memory())
   console.log(memory())
}, 1000)





for await (const line of lines) {
    if (isFirst) {
        isFirst = false;
        continue;
    }

    const columns = line.split(",");

    const account = columns[1];
    const amount = Number(columns[2]);

    count += 1;
    totalAmount += amount;

    totals[account] = (totals[account] ?? 0) + amount;
}

clearInterval(timer)
highest = Math.max(highest, memory())

console.log("Total rows:", count);
console.log("Total amount:", totalAmount);

const pairs = Object.entries(totals);

pairs.sort((a, b) => b[1] - a[1]);

console.log(pairs.slice(0, 5));

console.log(`Highest memory: ${highest}MB`)

const timePassed = Date.now() - timeNow 
console.log(`Time taken: ${timePassed / 1000}`) 

