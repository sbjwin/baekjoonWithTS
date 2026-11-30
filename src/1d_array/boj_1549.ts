/*
success
memory: 9728 KB
time: 45 ms
size: 432 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const n: number = parseInt(input.shift()!);
let arr: number[] = input.shift()!.trim().split(/\s+/).map(Number);
let M = Math.max(...arr);

arr.forEach((x, i)=> {arr[i] = x/M*100.0; });

let sum: number = arr.reduce((acc, x) => acc+x, 0);

console.log(sum/arr.length);
