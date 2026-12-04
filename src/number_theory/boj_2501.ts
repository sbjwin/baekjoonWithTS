/*
10328	45	2	TypeScript / 수정	512
memory: 10328 KB
time: 45 ms
size: 512 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\s+/);

let [n, k]: number[] = input.map(Number);
let arr: number[] = (n==1)?[1]:[1, n];
for (let i=2; i*i<=n; i++) {
    if (n%i==0) {
        arr.push(i);
        let j: number = n/i;
        if (j!=i) arr.push(j);
    }
}

arr = arr.sort((a, b) => a-b);


if (arr.length < k) {
    console.log(0);
}
else {
    console.log(arr[k-1]);  
}
