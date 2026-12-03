/*
9604	46	2	TypeScript / 수정	233
memory: 9604 KB
time: 46 ms
size: 233 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);
let s = input[0].trim();
console.log(`${s.charCodeAt(0)}`);