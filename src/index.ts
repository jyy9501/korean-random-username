import { ADJECTIVES, NOUNS } from "./words";

const pick = <T>(list: readonly T[]): T =>
  list[Math.floor(Math.random() * list.length)];

const generateRandomCode = (maxNum: number): string => {
  const max = Math.floor(maxNum);
  if (!Number.isFinite(max) || max < 1) return "";
  return (Math.floor(Math.random() * max) + 1).toString();
};

/**
 * 랜덤 한국어 닉네임을 생성합니다.
 *
 * @param maxNum 지정하면 1 ~ maxNum 사이의 랜덤 숫자를 닉네임 뒤에 붙입니다.
 * @example
 * randomUsername();     // "성실한자몽"
 * randomUsername(1000); // "성실한자몽673"
 */
export const randomUsername = (maxNum = 0): string =>
  pick(ADJECTIVES) + pick(NOUNS) + generateRandomCode(maxNum);

export { ADJECTIVES, NOUNS };
