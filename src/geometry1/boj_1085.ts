/*
9452	47	2	TypeScript / 수정	286
memory: 9452 KB
time: 47 ms
size: 286 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\s+/);
let [x, y, w, h]: number[] = input.map(Number);
let mn: number = Math.min(x, w-x, y, h-y);
console.log(mn);