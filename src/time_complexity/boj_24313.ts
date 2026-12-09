const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
let [a1, a0]: number[] = input.shift()!.trim().split(/\s+/).map(Number);
let c: number = parseInt(input.shift()!);
let n0: number = parseInt(input.shift()!);

let f = (n: number) => {
    return a1 *n + a0;
}

let g = (n: number) => {
    return n;
}

if (f(n0) <= c*g(n0) && a1 <= c) {
    console.log("1");
}
else {
    console.log("0");
}