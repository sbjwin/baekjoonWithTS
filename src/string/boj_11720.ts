/*
9796	47	2	TypeScript / 수정	358
memory: 9796 KB
time: 47 ms
size: 358 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const n: number = parseInt(input.shift()!);
let snum: string = input.shift()!.trim();
let sum: number = 0;
for (let s of snum.split('')) {
    sum += parseInt(s);
}

console.log(sum);
