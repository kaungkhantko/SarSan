import type { Adapter } from "../fix";

/** A mutable holder for plain text — the "document" a text run edits. */
export interface TextBuffer {
  value: string;
}

/**
 * Baseline adapter: yields the whole buffer as one run. DOM-less; the
 * reference for exercising the fix engine without a browser environment.
 */
export const textAdapter: Adapter<TextBuffer> = function* (buf) {
  yield {
    get text() {
      return buf.value;
    },
    replace(next: string) {
      buf.value = next;
    },
  };
};
