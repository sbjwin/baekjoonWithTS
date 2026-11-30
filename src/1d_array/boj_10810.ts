/*
10208	52	TypeScript	442
memory: 10208 KB
time: 52 ms
size: 442 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const [n, m]: number[] = input.shift()!.split(/\s+/).map(Number);
let cnt: number[] = Array(n+1).fill(0);
for (let i=0; i<m; i++) {
    let [i, j, k]: number[] = input.shift()!.split(/\s+/).map(Number);
    cnt.fill(k, i, j+1);
}

console.log(cnt.slice(1).join(' '));