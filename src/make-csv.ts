import { createWriteStream } from "node:fs";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";


function* column(total: number){
    yield "id,account,amount\n"
    for(let i = 1; i <= total; i++){
        const account = `ACC-${i % 200}`
        const amount = i % 150
        yield `${i},${account},${amount}\n`;
    }
}

const source = Readable.from(column(45_000_000));

const destination = createWriteStream("big.csv");

await pipeline(source, destination);