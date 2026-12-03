/*
28368	65	2	TypeScript / 수정	217
memory: 28368 KB
time: 65 ms
size: 217 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string = fs.readFileSync(inputPath, 'utf-8').trim();

console.log(input===''?0:input.split(/\s+/).length);