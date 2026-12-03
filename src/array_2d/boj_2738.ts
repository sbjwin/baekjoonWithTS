/*
11332	53	2	TypeScript / 수정	757
memory: 11332 KB
time: 53 ms
size: 757 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const [n, m]: number[] = input.shift()!.split(/\s+/).map(Number);

let A: number[][] = [];
for (let i=0; i<n; i++) {
    let arr: number[] = input.shift()!.split(/\s+/).map(Number);
    A.push(arr);
}

let B: number[][] = [];
for (let i=0; i<n; i++) {
    let arr: number[] = input.shift()!.split(/\s+/).map(Number);
    B.push(arr);
}

let C: number[][] = Array.from({length: n}, ()=>Array.from({length: m}, ()=>0));

for (let i=0; i<n; i++) {
    for (let j=0; j<m; j++) {
        C[i][j] = A[i][j] + B[i][j];
    }
}

for (let i=0; i< n; i++) {
    console.log(C[i].join(' '));
}