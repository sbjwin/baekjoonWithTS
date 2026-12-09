/*
9436	48	2	TypeScript / 수정	249
memory: 9436 KB
time: 48 ms
size: 249 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
let n: number = parseInt(input.shift()!);
console.log(`${1}\n${0}`);
