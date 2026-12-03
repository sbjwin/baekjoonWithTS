/*
10200	47	2	TypeScript / 수정	386
memory: 10200 KB
time: 47 ms
size: 386 B
*/


const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim();

let pos: number[] = new Array(26).fill(-1);
for (let i=0; i<input.length; i++) {
    const idx: number = input[i].charCodeAt(0) - 97;
    if (pos[idx] === -1) {
        pos[idx] = i;
    }
}

console.log(pos.join(' '));