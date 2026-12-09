/*
9440	47	2	TypeScript / 수정	251
memory: 9440 KB
time: 47 ms
size: 251 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
let n: number = parseInt(input.shift()!);
console.log(`${n*n}\n${2}`);
