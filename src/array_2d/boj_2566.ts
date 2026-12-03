/*
9392	46	2	TypeScript / 수정	553
memory: 9392 KB
time: 46 ms
size: 553 B
*/


const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

let arr: number[][] = [];
let mx: number = -1;
let r: number = 0;
let c: number = 0;

for (let i=0; i<9; i++) {
    let line: number[] = input[i].split(/\s+/).map(Number);
    arr.push(line);
    for (let j=0; j<9; j++) {
        if (mx < arr[i][j]) {
            mx = arr[i][j];
            r = i + 1;
            c = j + 1;
        }
    }
};

console.log(`${mx}\n${r} ${c}`);
