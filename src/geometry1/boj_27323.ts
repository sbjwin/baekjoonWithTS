/*
9640	43	2	TypeScript / 수정	272
memory: 9640 KB
time: 43 ms
size: 272 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

let a: number = parseInt(input[0]);
let b: number = parseInt(input[1]);

console.log(a*b);