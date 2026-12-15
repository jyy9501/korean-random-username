## korean-random-username

랜덤 한국어 닉네임 생성기 (`형용사 + 명사 + 숫자`)

- ESM / CommonJS 모두 지원
- TypeScript 타입 내장
- 의존성 없음
- 형용사 360여 개 × 명사 520여 개, 약 19만 가지 조합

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

#### 최대 길이 제한

```javascript
// 숫자를 포함해 최대 6글자
const username = randomUsername({ maxNum: 999, maxLength: 6 });
console.log(username);
// 파란곰583
```

| 옵션 | 타입 | 설명 |
| --- | --- | --- |
| `maxNum` | `number` | 1 ~ `maxNum` 사이의 랜덤 숫자를 뒤에 붙입니다. |
| `maxLength` | `number` | 숫자를 포함한 최대 글자 수입니다. |
| `padNumber` | `boolean` | `true`면 숫자 앞을 0으로 채워 `maxNum`의 자릿수에 맞춥니다. 기본값 `false` |

- 숫자가 우선입니다. 숫자는 항상 1 ~ `maxNum` 범위에서 뽑습니다.
- 단어 자리는 가장 긴 숫자(`maxNum`의 자릿수)를 기준으로 정합니다. 그래서 뽑힌 단어는 1 ~ `maxNum`의 모든 숫자와 조합될 수 있습니다. (`고래99`가 나온다면 `고래999`도 나옵니다.)

| 단어 자리 (`maxLength` - `maxNum` 자릿수) | 단어 구성 | 예시 (`maxNum: 999`) |
| --- | --- | --- |
| 3 이상 | 형용사 + 명사 | `maxLength: 7` → `착한곰583` |
| 1 ~ 2 | 명사만 | `maxLength: 5` → `고래583`, `고래7` |
| 0 이하 | 1글자 명사 (길이 초과) | `maxLength: 3` → `곰583` |

- 단어는 단어 자리를 만족하는 (형용사, 명사) 조합 중에서 균등한 확률로 고릅니다.
- 에러를 던지지 않습니다.

#### 숫자 자릿수 맞추기

```javascript
const username = randomUsername({ maxNum: 999, padNumber: true });
console.log(username);
// 성실한자몽007
```

`maxLength`와 함께 쓸 수 있습니다. 숫자는 항상 `maxNum`의 자릿수로 고정됩니다.

```javascript
randomUsername({ maxNum: 999, maxLength: 5, padNumber: true });
// 고래007, 고래099, 감602
```

#### 단어 목록 사용

```javascript
import { ADJECTIVES, NOUNS } from "korean-random-username";

console.log(ADJECTIVES.length, NOUNS.length);
```

### Requirements

Node.js 18 이상

### License

MIT
