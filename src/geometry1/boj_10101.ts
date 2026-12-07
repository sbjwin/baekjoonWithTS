/*
9400	41	2	TypeScript / 수정	535
memory: 9400 KB
time: 41 ms
size: 535 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

let arr: number[] = input.map(Number);
arr.sort((a, b) => a-b);
let [a, b, c]: number[] = arr;

if (a==60 && b==60 && c==60) {
    console.log("Equilateral");
}
else if (a+b+c==180) {
    if ((a==b && b!=c) || (a!=b && b==c)) {
        console.log("Isosceles");
    }
    else {
        console.log("Scalene");
    }
}
else {
    console.log("Error");
}