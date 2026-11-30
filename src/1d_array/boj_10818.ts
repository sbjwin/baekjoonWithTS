/*
114440	321	TypeScript	432
memory: 114440 KB
time: 321 ms
size: 432 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const n: number = parseInt(input.shift()!);
const arr: number[] = input.shift()!.split(/\s+/).map(Number);

let mn: number = arr[0];
let mx: number = arr[0];
for (let a of arr) {
    if (mn > a) mn = a;
    if (mx < a) mx = a;
}

console.log(`${mn} ${mx}`);