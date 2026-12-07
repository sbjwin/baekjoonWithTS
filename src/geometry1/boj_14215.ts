/*
9640	44	2	TypeScript / 수정	480
memory: 9640 KB
time: 44 ms
size: 480 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\s+/);

let arr: number[] = input.map(Number);
arr.sort((a, b) => a-b);

for (let a=arr[2]; a>=1; a--) {
    for (let b=arr[1]; b>=1; b--) {
        for (let c=arr[0]; c>=1; c--) {
            if (b+c > a) {
                console.log(a+b+c);
                process.exit(0);
            }
        }
    }
}