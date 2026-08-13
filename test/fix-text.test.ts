import { describe, expect, it } from "vitest";

import { textAdapter, type TextBuffer } from "../src/adapters/text";
import { detect } from "../src/detect";
import { fixInPlace, planRun } from "../src/fix";

const UNICODE = "မြန်မာ";
const ZAWGYI = "ျမန္မာ";

describe("planRun (pure)", () => {
  it("returns null for non-Burmese (low confidence)", () => {
    expect(planRun("hello", { target: "unicode" })).toBeNull();
  });

  it("returns null when already in target (no-op)", () => {
    expect(planRun(UNICODE, { target: "unicode" })).toBeNull();
  });
});

describe("fixInPlace over the text adapter", () => {
  it("fixes the buffer in place and reports counts", () => {
    const buf: TextBuffer = { value: ZAWGYI };
    const result = fixInPlace(buf, textAdapter, { target: "unicode" });
    expect(buf.value).toBe(UNICODE);
    expect(result).toEqual({ runsSeen: 1, runsChanged: 1 });
  });

  it("is idempotent", () => {
    const buf: TextBuffer = { value: ZAWGYI };
    fixInPlace(buf, textAdapter, { target: "unicode" });
    const second = fixInPlace(buf, textAdapter, { target: "unicode" });
    expect(buf.value).toBe(UNICODE);
    expect(second.runsChanged).toBe(0);
  });

  it("respects minConfidence: skips runs below the threshold", () => {
    const { confidence } = detect(ZAWGYI);
    const buf: TextBuffer = { value: ZAWGYI };
    const result = fixInPlace(buf, textAdapter, {
      target: "unicode",
      minConfidence: confidence + 0.0001,
    });
    expect(result.runsChanged).toBe(0);
    expect(buf.value).toBe(ZAWGYI);
  });
});
