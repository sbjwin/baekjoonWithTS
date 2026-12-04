/*
9388	40		TypeScript / 수정	421
memory: 9388 KB
time: 40 ms
size: 421 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

for (let line of input) {
    let [a, b]: number[] = line.trim().split(/\s+/).map(Number);
    if (a==0 && b==0) break;
    if (b%a==0) console.log("factor");
    else if (a%b==0) console.log("multiple");
    else console.log("neither");
}