/*
9448	49	2	TypeScript / 수정	287
memory: 9448 KB
time: 49 ms
size: 287 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
const n: bigint = BigInt(input.shift()!);
console.log(`${(n-BigInt(2))*(n-BigInt(1))*n/BigInt(6)}\n${3}`);