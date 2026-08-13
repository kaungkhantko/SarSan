import rabbit from "rabbit-node";

import { detect } from "./detect";

export type Target = "unicode" | "zawgyi";

export function zawgyiToUnicode(input: string): string {
  return rabbit.zg2uni(input);
}

export function unicodeToZawgyi(input: string): string {
  return rabbit.uni2zg(input);
}

/**
 * Detect the source encoding and convert to `target`. Text already in the
 * target encoding (or non-Burmese) passes through unchanged. Idempotent:
 * convert(convert(t, x), x) === convert(t, x).
 */
export function convert(input: string, target: Target): string {
  const { script } = detect(input);
  if (script === target) return input;
  return target === "unicode" ? zawgyiToUnicode(input) : unicodeToZawgyi(input);
}
