/*
9800	46	2	TypeScript / 수정	625
memory: 9800 KB
time: 46 ms
size: 625 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const n: number = parseInt(input.shift()!);
let brd: number[][] = Array.from({length: 120}, ()=>Array(120).fill(0));

for (let i=0; i<n; i++) {
    let [x, y] = input[i].split(/\s+/).map(Number);
    for (let r=y; r<y+10; r++) {
        for (let c=x; c<x+10; c++) {
            brd[r][c] = 1;
        }
    }
}

let area: number = 0;
for (let r=0; r<=100; r++) {
    for (let c=0; c<=100; c++) {
        area += brd[r][c];
    }
}

console.log(area);
