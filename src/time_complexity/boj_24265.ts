/*
9440	48	2	TypeScript / 수정	257
memory: 9440 KB
time: 48 ms
size: 257 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
let n: number = parseInt(input.shift()!);
console.log(`${(n-1)*n/2}\n${2}`);
