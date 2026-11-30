/*
9412	48	TypeScript	318
memory: 9412 KB
time: 48 ms
size: 318 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);
const set = new Set<Number>();
for (let i=0; i<10; i++) {
    let a: number = parseInt(input[i]) % 42;
    set.add(a);
}

console.log(set.size);