import { describe, expect, it } from "vitest";

import { convert, unicodeToZawgyi, zawgyiToUnicode } from "../src/convert";
import { normalize } from "../src/normalize";

const UNICODE = "မြန်မာ";

describe("conversion (rabbit-node)", () => {
  it("converts Zawgyi to Unicode", () => {
    expect(zawgyiToUnicode("ျမန္မာ")).toBe(UNICODE);
  });

  it("round-trips Unicode -> Zawgyi -> Unicode", () => {
    expect(zawgyiToUnicode(unicodeToZawgyi(UNICODE))).toBe(UNICODE);
  });
});

describe("convert(text, target)", () => {
  it("leaves already-target text unchanged", () => {
    expect(convert(UNICODE, "unicode")).toBe(UNICODE);
  });

  it("is idempotent", () => {
    const once = convert(UNICODE, "unicode");
    expect(convert(once, "unicode")).toBe(once);
  });

  it("converts unicode to zawgyi and back", () => {
    const zawgyi = convert(UNICODE, "zawgyi");
    expect(convert(zawgyi, "unicode")).toBe(UNICODE);
  });

  it("passes non-Burmese through unchanged", () => {
    expect(convert("hello 123", "zawgyi")).toBe("hello 123");
  });
});

describe("normalize", () => {
  it("applies NFC normalization", () => {
    expect(normalize("e\u0301")).toBe("\u00e9");
  });

  it("leaves already-normalized text unchanged", () => {
    expect(normalize(UNICODE)).toBe(UNICODE);
  });
});
