// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";

import { domAdapter } from "../src/adapters/dom";
import { fixInPlace } from "../src/fix";

const UNICODE = "မြန်မာ";
const ZAWGYI = "ျမန္မာ";

describe("domAdapter + fixInPlace", () => {
  it("fixes Burmese text nodes in place, leaving markup and Latin alone", () => {
    document.body.innerHTML = `<p>Hello <span>${ZAWGYI}</span> world <b>123</b></p>`;
    const result = fixInPlace(document.body, domAdapter, { target: "unicode" });

    expect(document.querySelector("span")!.textContent).toBe(UNICODE);
    expect(document.querySelector("b")!.textContent).toBe("123");
    expect(document.body.textContent).toContain("Hello ");
    expect(result.runsChanged).toBe(1);
  });

  it("is idempotent on the live tree", () => {
    document.body.innerHTML = `<span>${ZAWGYI}</span>`;
    fixInPlace(document.body, domAdapter, { target: "unicode" });
    const second = fixInPlace(document.body, domAdapter, {
      target: "unicode",
    });
    expect(document.querySelector("span")!.textContent).toBe(UNICODE);
    expect(second.runsChanged).toBe(0);
  });

  it("accepts a Document root", () => {
    document.body.innerHTML = `<p>${ZAWGYI}</p>`;
    const result = fixInPlace(document, domAdapter, { target: "unicode" });
    expect(document.querySelector("p")!.textContent).toBe(UNICODE);
    expect(result.runsChanged).toBe(1);
  });
});
