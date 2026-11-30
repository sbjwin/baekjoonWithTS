# baekjoonWithTS

TypeScript로 백준 문제를 푸는 저장소입니다. 풀이는 `src/<유형>/boj_<번호>.ts`.

## 풀이 파일 형식

```ts
declare const require: (module: string) => any;
declare const process: any;

const fs = require('fs');
const inputPath: string | number = process.platform === 'win32' ? 'input.txt' : 0;
const input: string[] = fs.readFileSync(inputPath, 'utf-8').trim().split(/\r?\n/);
```

- 로컬(Windows)에서는 루트의 `input.txt`를, 백준 채점 서버(Linux)에서는 표준 입력을 읽습니다.
- `declare` 두 줄은 `@types/node` 없이도 컴파일되도록 넣는 선언이라 제출 시에도 그대로 둡니다.

## 실행

```bash
npm install                            # 처음 한 번
npx tsx src/1d_array/boj_10807.ts      # 단일 파일 실행 (input.txt 사용)
npm run typecheck                      # 타입 검사
```

VS Code: Code Runner로 실행하거나, F5(“현재 TypeScript 파일 디버깅”)로 브레이크포인트 디버깅.
