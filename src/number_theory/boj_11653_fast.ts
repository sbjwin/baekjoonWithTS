/*
11780	43	2	TypeScript / 수정	417
memory: 11780 KB
time: 43 ms
size: 417 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string = fs.readFileSync(inputPath, 'utf-8').trim();

let n: number = parseInt(input);
let div: number = 2;
let out: string = '';

while (div * div <= n) {
    if (n%div==0) {
        out += div + '\n';
        n /= div;
    }
    else {
        div++;
    }
}

if (n>1) out += n + '\n';

console.log(out);