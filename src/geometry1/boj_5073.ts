/*
9420	46		TypeScript / 수정	730
memory: 9400 KB
time: 46 ms
size: 730 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

for (let i=0; i<input.length-1; i++) {
    let arr: number[] = input[i].trim().split(/\s+/).map(Number);
    arr.sort((a, b) => a-b);
    let [a, b, c]: number[] = arr;
    
    if (a+b>c) {
        if (a==b && b==c) {
            console.log("Equilateral");
        }
        else if (a==b && b!=c) {
            console.log("Isosceles");
        }
        else if (a!=b && b==c) {
            console.log("Isosceles");
        }
        else {
            console.log("Scalene");
        }
    }
    else {
        console.log("Invalid");
    }
}