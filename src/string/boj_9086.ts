/*
9380	38	2	TypeScript / 수정	323
memory: 9380 KB
time: 38 ms
size: 323 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const n: number = parseInt(input.shift()!);
let out = input.slice(0, n)
    .map((s:string)=>s[0]+s[s.length-1])
    .join('\n');

console.log(out);