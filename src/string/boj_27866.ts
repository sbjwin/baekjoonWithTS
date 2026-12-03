const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').split(/\r?\n/);

const s = input.shift()!.trim();
const n = parseInt(input.shift()!);

console.log(s[n-1]);
