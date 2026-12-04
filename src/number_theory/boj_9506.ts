/*
9668	40	2	TypeScript / 수정	789
memory: 9668 KB
time: 40 ms
size: 789 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
let out: string[] = [];

for (let line of input) {
    let num: number = parseInt(line);
    let arr: number[] = [1];

    if (num==-1) break;

    for (let a=2; a*a<num; a++) {
        if (num%a==0) {
            arr.push(a);
            let b: number = num/a;
            if (b!=a) arr.push(b);
        }
    }

    arr.sort((x, y)=>x-y);

    let sum: number = arr.reduce((acc, num) => acc + num);
    let ans: string = num.toString();
    if (sum==num) {
        ans += " = " + arr.join(' + ');
    }
    else {
        ans += ' is NOT perfect.';
    }

    out.push(ans);
}

console.log(out.join('\n'));
