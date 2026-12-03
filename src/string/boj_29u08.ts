/*
9424	44		TypeScript / 수정	351
memory: 9424 KB
time: 44 ms
size: 351 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\s+/);

let a: number = parseInt(input[0].split('').reverse().join(''));
let b: number = parseInt(input[1].split('').reverse().join(''));

if (a > b) console.log(a);
else console.log(b);