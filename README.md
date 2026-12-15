## korean-random-username

랜덤 한국어 닉네임 생성기 (`형용사 + 명사 + 숫자`)

- ESM / CommonJS 모두 지원
- TypeScript 타입 내장
- 의존성 없음

### Installation

```
npm install korean-random-username

yarn add korean-random-username

pnpm add korean-random-username
```

### Import

```javascript
// ESM
import { randomUsername } from "korean-random-username";

// CommonJS
const { randomUsername } = require("korean-random-username");
```

### Usage

#### 한국어 닉네임 자동생성

```javascript
const username = randomUsername();
console.log(username);
// 성실한자몽
```

#### 닉네임 뒤 랜덤 숫자 지정

```javascript
// 1 ~ 1000 random number added
const username = randomUsername(1000);
console.log(username);
// 성실한자몽673
```

`maxNum`이 1보다 작거나 숫자가 아니면 숫자를 붙이지 않고, 소수는 내림 처리합니다.

#### 단어 목록 사용

```javascript
import { ADJECTIVES, NOUNS } from "korean-random-username";

console.log(ADJECTIVES.length, NOUNS.length);
```

### Requirements

Node.js 18 이상

### License

MIT
