/*
9396	40	TypeScript	370
memory: 9396 KB
time: 40 ms
size: 370 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);
let arr: number[] = input.map(Number);
let cnt: boolean[] = Array(31).fill(false);
for (let a of arr) {
    cnt[a] = true;
}

for (let a = 1; a<=30; a++) {
    if (cnt[a]==false) console.log(a);
}