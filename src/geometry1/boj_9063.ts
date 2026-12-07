/*
22984	80		TypeScript / 수정	655
memory: 22984 KB
time: 80 ms
size: 655 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

const n: number = parseInt(input.shift()!);

let minX: number = Number.MAX_SAFE_INTEGER;
let maxX: number = Number.MIN_SAFE_INTEGER;
let minY: number = Number.MAX_SAFE_INTEGER;
let maxY: number = Number.MIN_SAFE_INTEGER;

for (let t of input) {
    let [x, y]: number[] = t.trim().split(/\s+/).map(Number);
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
}

console.log((maxX - minX) * (maxY - minY));
