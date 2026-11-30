/*
memory: 9400 KB
time: 44 ms
size: 387 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);
let arr: number[] = input.map(Number);

let mx: number = arr[0];
let pos: number = 1;
for (let i=1; i<9; i++) {
    if (mx < arr[i]) {
        mx = arr[i];
        pos = i+1;
    }
}

console.log(`${mx}\n${pos}`);