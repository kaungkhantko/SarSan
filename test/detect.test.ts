import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { detect, zawgyiProbability } from "../src/detect";

const here = dirname(fileURLToPath(import.meta.url));
const tsv = readFileSync(resolve(here, "fixtures/compatibility.tsv"), "utf8");

describe("detector parity with google/myanmar-tools", () => {
  const rows = tsv
    .split("\n")
    .filter((l) => l.length > 0)
    .map((l) => {
      const tab = l.indexOf("\t");
      return { expected: l.slice(0, tab), text: l.slice(tab + 1) };
    });

  for (const { expected, text } of rows) {
    it(`matches ${expected} for ${JSON.stringify(text).slice(0, 24)}`, () => {
      const got = zawgyiProbability(text);
      const want = expected === "-Infinity" ? -Infinity : Number(expected);
      if (want === -Infinity) {
        expect(got).toBe(-Infinity);
      } else {
        expect(got).toBeCloseTo(want, 6);
      }
    });
  }
});

describe("detect()", () => {
  it("returns unicode/confidence 0 for non-Myanmar input", () => {
    expect(detect("hello")).toEqual({ script: "unicode", confidence: 0 });
  });

  it("classifies strong Unicode text", () => {
    const { script } = detect("မြန်မာ");
    expect(script).toBe("unicode");
  });

  it("classifies strong Zawgyi text", () => {
    const { script } = detect("ျမန္မာ");
    expect(script).toBe("zawgyi");
  });
});
