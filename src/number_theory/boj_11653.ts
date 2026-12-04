/*
11792	75	2	TypeScript / 수정	395
memory: 11792 KB
time: 75 ms
size: 395 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string = fs.readFileSync(inputPath, 'utf-8').trim();

let n: number = parseInt(input);
let div: number = 2;
let out: string = '';

while (n > 1) {
    if (n%div==0) {
        out += div.toString() + '\n';
        n = n / div;
    }
    else {
        div++;
    }
}

console.log(out);
