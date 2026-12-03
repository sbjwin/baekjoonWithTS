/*
9412	47		TypeScript / 수정	522
memory: 9412 KB
time: 47 ms
size: 522 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const groups: string[] = ['ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ'];

let ans: number = 0;
const word: string = input[0].trim();
for (let i=0; i<word.length; i++) {
    for (let j=0; j<groups.length; j++) {
        if (groups[j].indexOf(word[i])!=-1) {
            ans += j+3;
            break;
        }
    }
}
console.log(ans);
