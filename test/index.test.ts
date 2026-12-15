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

describe("randomUsername(options)", () => {
  it("옵션 객체의 maxNum은 숫자 인자와 동일하게 동작한다", () => {
    for (let i = 0; i < 200; i++) {
      const [, , , code] = randomUsername({ maxNum: 10 }).match(nicknamePattern) ?? [];
      expect(Number(code)).toBeGreaterThanOrEqual(1);
      expect(Number(code)).toBeLessThanOrEqual(10);
    }
  });

  it.each([3, 4, 5, 6, 8])("maxLength %i를 넘지 않는다", (maxLength) => {
    for (let i = 0; i < 300; i++) {
      const name = randomUsername({ maxLength });
      expect(name).toMatch(nicknamePattern);
      expect(name.length).toBeLessThanOrEqual(maxLength);
    }
  });

  it("maxLength는 숫자 자릿수(maxNum 기준)를 포함한다", () => {
    for (let i = 0; i < 300; i++) {
      const name = randomUsername({ maxNum: 999, maxLength: 7 });
      expect(name).toMatch(nicknamePattern);
      expect(name.length).toBeLessThanOrEqual(7);
    }
  });

  it("뽑힌 숫자와 관계없이 단어 후보가 같다 (모든 단어가 모든 숫자와 조합 가능)", () => {
    const wordsByCodeLength = new Map<number, Set<string>>();
    for (let i = 0; i < 3000; i++) {
      const name = randomUsername({ maxNum: 999, maxLength: 5 });
      const code = name.match(/\d+$/)?.[0] ?? "";
      const word = name.slice(0, -code.length);
      if (!wordsByCodeLength.has(code.length)) wordsByCodeLength.set(code.length, new Set());
      wordsByCodeLength.get(code.length)!.add(word);
      // 단어 자리는 항상 maxLength - 3(999의 자릿수) = 2글자 이하
      expect(word.length).toBeLessThanOrEqual(2);
    }
    // 3자리 숫자에서도 2글자 단어가 나온다 (예: 고래999)
    expect([...wordsByCodeLength.get(3)!].some((w) => w.length === 2)).toBe(true);
  });

  it("짧은 단어로만 치우치지 않는다", () => {
    const lengths = new Set(
      Array.from({ length: 500 }, () => randomUsername({ maxLength: 10 }).length),
    );
    expect(lengths.size).toBeGreaterThan(3);
  });

  it("숫자 범위는 maxLength와 관계없이 1 ~ maxNum을 유지한다", () => {
    const codes = Array.from({ length: 1000 }, () =>
      Number(randomUsername({ maxNum: 999, maxLength: 5 }).match(/\d+$/)?.[0]),
    );
    expect(Math.min(...codes)).toBeGreaterThanOrEqual(1);
    expect(Math.max(...codes)).toBeGreaterThan(99);
    expect(Math.max(...codes)).toBeLessThanOrEqual(999);
  });

  it("남은 길이가 1 ~ 2면 명사만 붙인다", () => {
    const nounPattern = new RegExp(`^(${NOUNS.join("|")})\\d+$`);
    for (let i = 0; i < 500; i++) {
      const name = randomUsername({ maxNum: 999, maxLength: 5 });
      expect(name).toMatch(nounPattern);
    }
    for (let i = 0; i < 200; i++) {
      const name = randomUsername({ maxLength: 2 });
      expect(NOUNS).toContain(name);
      expect(name.length).toBeLessThanOrEqual(2);
    }
  });

  it.each([3, 0, -1])("maxNum 자릿수만으로 maxLength %i를 채우면 1글자 명사 + 숫자를 반환한다", (maxLength) => {
    for (let i = 0; i < 300; i++) {
      expect(randomUsername({ maxNum: 999, maxLength })).toMatch(/^[가-힣]\d{1,3}$/);
    }
  });

  it("padNumber면 maxNum 자릿수에 맞춰 앞을 0으로 채운다", () => {
    const codes = new Set<string>();
    for (let i = 0; i < 2000; i++) {
      const code = randomUsername({ maxNum: 999, padNumber: true }).match(/\d+$/)?.[0] ?? "";
      expect(code).toMatch(/^\d{3}$/);
      expect(Number(code)).toBeGreaterThanOrEqual(1);
      expect(Number(code)).toBeLessThanOrEqual(999);
      codes.add(code);
    }
    expect([...codes].some((c) => c.startsWith("0"))).toBe(true);
  });

  it("padNumber와 maxLength를 함께 쓰면 길이가 일정하다", () => {
    for (let i = 0; i < 300; i++) {
      const name = randomUsername({ maxNum: 999, maxLength: 5, padNumber: true });
      expect(name).toMatch(new RegExp(`^(${NOUNS.join("|")})\\d{3}$`));
      expect(name.length).toBeLessThanOrEqual(5);
    }
  });

  it("padNumber 기본값은 false (기존 형식 유지)", () => {
    for (let i = 0; i < 500; i++) {
      expect(randomUsername(999)).not.toMatch(/\D0\d*$/);
    }
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY])("maxLength %s는 무시한다", (maxLength) => {
    expect(randomUsername({ maxLength })).toMatch(nicknamePattern);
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
