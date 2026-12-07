/*
9640	44	2	TypeScript / 수정	480
memory: 9640 KB
time: 44 ms
size: 480 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\s+/);

let [a, b, c]: number[] = input.map(Number).sort((x, y)=>x-y);
console.log(c<a+b?a+b+c:2*(a+b)-1);