/*
10200	54		TypeScript / 수정	394
11748	50	TypeScript	403
memory: 11748 KB
time: 50 ms
size: 403 B
*/

const fs = require('fs');

const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

let [n, x]: number[] = input.shift()!.split(/\s+/).map(Number);
let arr: number[] = input.shift()!.split(/\s+/).map(Number);
let ans: number[] = [];
for (let a of arr) {
    if (a < x) ans.push(a);
}

console.log(ans.join(" "))