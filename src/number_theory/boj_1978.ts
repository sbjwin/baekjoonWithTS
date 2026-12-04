/*
9420	43		TypeScript / 수정	533
memory: 9420 KB
time: 43 ms
size: 533 B
*/


const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

const n: number = parseInt(input.shift()!);
let arr: number[] = input.shift()!.trim().split(/\s+/).map(Number);
let cnt: number = 0;

const isPrime = (x: number) => {
    if (x<2) return false;
    for (let i=2; i*i<=x; i++) {
        if (x%i==0) return false;
    }
    return true;
}

arr.forEach((num)=>{
    if (isPrime(num)) cnt++;
});

console.log(cnt);
