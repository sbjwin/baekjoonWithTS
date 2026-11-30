/*
10200	54		TypeScript / 수정	394
memory: 10200 KB
time: 54 ms
size: 394 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const n: number = parseInt(input.shift()!);
let arr: number[] = input[0].split(/\s+/).map(Number);
let v: number = parseInt(input[1]);

let cnt: number = 0;
for (let a of arr) {
    if (a==v) cnt++;
}

console.log(cnt);