/*
9396	46	2	TypeScript / 수정	917
memory: 9396 KB
time: 46 ms
size: 917 B
*/

const fs = require('fs');
const inputPath: string | 0 = process.platform==='win32'?'input.txt':0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);

const xset = new Set<number>();
const yset = new Set<number>();

for (let co of input) {
    let [x, y]: number[] = co.trim().split(/\s+/).map(Number);
    xset.add(x);
    yset.add(y);
}

const xarr: number[] = Array.from(xset);
const yarr: number[] = Array.from(yset);

let found: boolean = false;
for (let x of xarr) {
    for (let y of yarr) {
        let isExist: boolean = false;
        for (let t of input) {
            let [tx, ty]: number[] = t.trim().split(/\s+/).map(Number);
            if (tx==x && ty==y) {
                isExist = true;
                break;
            }
        }

        if (!isExist) {
            console.log(`${x} ${y}`);
            found = true;
        }
    }
    
    if (found) break;
}