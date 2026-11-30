/*
0208	51	2	TypeScript / 수정	490
success
memory: 10208 KB
time: 51 ms
size: 490 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

let [n, m]: number[] = input.shift()!.split(/\s+/).map(Number);
let arr: number[] = [];
for (let i=0; i<=n; i++) {
    arr.push(i);
}

input.forEach((x, i) => {
    let [a, b]: number[] = x.split(/\s+/).map(Number);
    arr.splice(a, b-a+1, ...arr.slice(a, b+1).reverse());
});

console.log(arr.slice(1).join(' '));
