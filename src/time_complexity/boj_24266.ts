/*
9436	45	2	TypeScript / 수정	257
memory: 9436 KB
time: 45 ms
size: 257 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
const n: bigint = BigInt(input.shift()!);
console.log(`${n * n * n}\n${3}`);