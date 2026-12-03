/*
9376	46		TypeScript / 수정	400
memory: 9376 KB
time: 46 ms
size: 400 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

let n: number = parseInt(input[0]);
let out: string = '';
for (let i=1; i<=n; i++) {
    let [r, s]: string[] = input[i].split(/\s+/);
    out += s.split('').map(c=>c.repeat(parseInt(r))).join('') + '\n';
}

console.log(out);