/*
9456	42	2	TypeScript / 수정	717
memory: 9456 KB
time: 42 ms
size: 717 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

let m: number = parseInt(input[0]);
let n: number = parseInt(input[1]);

let isPrime: boolean[] = Array(n+1).fill(true);
isPrime[0] = false;
isPrime[1] = false;

for (let i=2; i*i<=n; i++) {
    if (isPrime[i]) {
        for (let j=2*i; j<=n; j+=i) {
            isPrime[j] = false;
        }
    }
}

let sum: number = 0;
let mn: number = 20000;
for (let i=m; i<=n; i++) {
    if (isPrime[i]) {
        sum += i;
        if (mn > i) mn = i;
    }
}

if (mn==20000) {
    console.log("-1");
}
else {
    console.log(`${sum}\n${mn}`);
}