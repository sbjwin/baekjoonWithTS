/*
10312	43	2	TypeScript / 수정	401
memory: 10312 KB
time: 43 ms
size: 401 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform === 'win32' ? 'input.txt' : 0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const mxLen: number = Math.max(...input.map((line) => line.length));

let ans: string = '';
for (let j = 0; j < mxLen; j++) {
    for (let i = 0; i < 5; i++) {
        ans += input[i][j] ?? '';
    }
}

console.log(ans);
