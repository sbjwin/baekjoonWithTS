/*
9552	46	2	TypeScript / 수정	216
memory: 9552 KB
time: 46 ms
size: 216 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string = fs.readFileSync(inputPath, 'utf-8').trim();
const n: number = parseInt(input);
console.log(4*n);