/*
10220	52	TypeScript	473
memory: 10220 KB
time: 52 ms
size: 473 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const [n, m]: number[] = input.shift()!.split(/\s+/).map(Number);
let arr: number[] = Array.from({length: n}, (_, i)=>i+1);

for (let i=0; i<m; i++) {
    let [a, b]: number[] = input[i].split(/\s+/).map(Number);
    a--; b--;
    [arr[a], arr[b]] = [arr[b], arr[a]];
}

console.log(arr.join(' '));