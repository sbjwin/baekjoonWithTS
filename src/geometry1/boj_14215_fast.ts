/*
9516	46	2	TypeScript / 수정	278
memory: 9516 KB
time: 46 ms
size: 278 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\s+/);

let [a, b, c]: number[] = input.map(Number).sort((x, y)=>x-y);
console.log(c<a+b?a+b+c:2*(a+b)-1);