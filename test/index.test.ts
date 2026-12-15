import { describe, expect, it } from "vitest";
import { ADJECTIVES, NOUNS, randomUsername } from "../src";

const nicknamePattern = new RegExp(
  `^(${ADJECTIVES.join("|")})(${NOUNS.join("|")})(\\d*)$`,
);

describe("randomUsername", () => {
  it("형용사 + 명사 조합을 반환한다", () => {
    for (let i = 0; i < 200; i++) {
      const [, , , code] = randomUsername().match(nicknamePattern) ?? [];
      expect(code).toBe("");
    }
  });

  it("maxNum을 넘기면 1 ~ maxNum 범위의 숫자를 붙인다", () => {
    for (let i = 0; i < 500; i++) {
      const [, , , code] = randomUsername(10).match(nicknamePattern) ?? [];
      const n = Number(code);
      expect(n).toBeGreaterThanOrEqual(1);
      expect(n).toBeLessThanOrEqual(10);
    }
  });

  it.each([0, -5, Number.NaN, 0.5])("maxNum이 %s이면 숫자를 붙이지 않는다", (maxNum) => {
    expect(randomUsername(maxNum)).toMatch(/^\D+$/);
  });

  it("소수 maxNum은 내림 처리한다", () => {
    for (let i = 0; i < 200; i++) {
      expect(Number(randomUsername(2.9).match(/\d+$/)?.[0])).toBeLessThanOrEqual(2);
    }
  });
});

describe("단어 목록", () => {
  it.each([
    ["ADJECTIVES", ADJECTIVES],
    ["NOUNS", NOUNS],
  ])("%s에 중복이나 공백이 없다", (_, list) => {
    expect(new Set(list).size).toBe(list.length);
    for (const word of list) expect(word).toMatch(/^[가-힣]+$/);
  });
});
