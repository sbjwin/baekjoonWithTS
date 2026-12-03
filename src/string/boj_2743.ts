/*
9552	47	2	TypeScript / 수정	211
memory: 9552 KB
time: 47 ms
size: 211 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

console.log(input[0].trim().length);