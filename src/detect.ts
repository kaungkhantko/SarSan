import { ZawgyiDetector } from "./vendor/zawgyi-detector";

export type Script = "zawgyi" | "unicode";

export interface Detection {
  /** The more-likely encoding of the input. */
  script: Script;
  /** Confidence in `script`, 0..1. 0 when the input has no Myanmar code points. */
  confidence: number;
}

const detector = new ZawgyiDetector();

/**
 * Raw P(zawgyi | text) from the vendored model. -Infinity when the input has no
 * Myanmar-range code points. Exposed for the parity fixture only.
 */
export function zawgyiProbability(input: string): number {
  return detector.getZawgyiProbability(input);
}

/**
 * Detect whether Burmese text is Zawgyi- or Unicode-encoded. Input with no
 * Myanmar code points reports `{ script: "unicode", confidence: 0 }`.
 * @param threshold P(zawgyi) above which text is classified Zawgyi (default 0.5).
 */
export function detect(input: string, threshold = 0.5): Detection {
  const p = zawgyiProbability(input);
  if (!Number.isFinite(p)) return { script: "unicode", confidence: 0 };
  const script: Script = p > threshold ? "zawgyi" : "unicode";
  return { script, confidence: script === "zawgyi" ? p : 1 - p };
}
