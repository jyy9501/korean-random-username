import { ADJECTIVES, NOUNS } from "./words";

export interface RandomUsernameOptions {
  /** 지정하면 1 ~ maxNum 사이의 랜덤 숫자를 닉네임 뒤에 붙입니다. */
  maxNum?: number;
  /** 숫자를 포함한 닉네임의 최대 글자 수입니다. */
  maxLength?: number;
  /** true면 숫자 앞을 0으로 채워 maxNum의 자릿수에 맞춥니다. (예: 999 → "007") */
  padNumber?: boolean;
}

const MIN_ADJECTIVE_LENGTH = Math.min(...ADJECTIVES.map((w) => w.length));
const MIN_NOUN_LENGTH = Math.min(...NOUNS.map((w) => w.length));

const randomInt = (max: number): number => Math.floor(Math.random() * max);

const pick = <T>(list: readonly T[]): T => list[randomInt(list.length)];

const normalizeMaxNum = (maxNum: number | undefined): number => {
  const max = Math.floor(maxNum ?? 0);
  return Number.isFinite(max) && max >= 1 ? max : 0;
};

const generateRandomCode = (max: number, padNumber = false): string => {
  if (!max) return "";
  const code = (randomInt(max) + 1).toString();
  return padNumber ? code.padStart(max.toString().length, "0") : code;
};

/** 길이 제한을 만족하는 (형용사, 명사) 조합 중 하나를 균등한 확률로 고릅니다. */
const pickWithinLength = (budget: number): string => {
  const nounCountWithin = (length: number) =>
    NOUNS.filter((w) => w.length <= length).length;
  const weights = ADJECTIVES.map((adj) => nounCountWithin(budget - adj.length));

  let r = randomInt(weights.reduce((sum, w) => sum + w, 0));
  const index = weights.findIndex((w) => (r -= w) < 0);
  const adjective = ADJECTIVES[index];
  const nouns = NOUNS.filter((w) => w.length <= budget - adjective.length);
  return adjective + pick(nouns);
};

/**
 * 랜덤 한국어 닉네임을 생성합니다.
 *
 * @param options 숫자를 넘기면 `maxNum`으로 처리합니다.
 * @example
 * randomUsername();                               // "성실한자몽"
 * randomUsername(1000);                           // "성실한자몽673"
 * randomUsername({ maxNum: 999, maxLength: 6 }); // "파란곰583"
 * randomUsername({ maxNum: 999, padNumber: true }); // "성실한자몽007"
 */
export function randomUsername(
  options: number | RandomUsernameOptions = {},
): string {
  const { maxNum, maxLength, padNumber } =
    typeof options === "number" ? { maxNum: options } : options;
  const max = normalizeMaxNum(maxNum);
  const limit = Math.floor(maxLength ?? Number.NaN);

  if (!Number.isFinite(limit)) {
    return pick(ADJECTIVES) + pick(NOUNS) + generateRandomCode(max, padNumber);
  }

  // 단어 자리는 가장 긴 숫자(maxNum의 자릿수) 기준으로 정합니다.
  // 그래야 뽑힌 숫자와 관계없이 모든 단어가 1 ~ maxNum의 모든 숫자와 조합될 수 있습니다.
  const code = generateRandomCode(max, padNumber);
  const room = limit - (max ? max.toString().length : 0);

  // 형용사 + 명사가 들어가면 조합으로, 아니면 명사만 사용합니다.
  if (room >= MIN_ADJECTIVE_LENGTH + MIN_NOUN_LENGTH) {
    return pickWithinLength(room) + code;
  }
  const nouns = NOUNS.filter((w) => w.length <= Math.max(room, MIN_NOUN_LENGTH));
  return pick(nouns) + code;
}

export { ADJECTIVES, NOUNS };
