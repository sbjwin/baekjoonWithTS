/*
9760	48	2	TypeScript / 수정	277
memory: 9760 KB
time: 48 ms
size: 277 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

let out: string = '';
input.forEach((line: string) => {
    out += line + '\n';
});

console.log(out);