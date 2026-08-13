import type { Adapter } from "../fix";

/**
 * Flagship adapter: yields a Run per text node under `root`, in document
 * order. Replacing a run writes back to `node.data`, so the visible page
 * updates in place.
 *
 * The walk is a manual childNodes DFS rather than a TreeWalker: several DOM
 * implementations (happy-dom <= 15, some embedded engines) do not implement
 * TreeWalker correctly, and a foundation library cannot depend on it.
 *
 * DOM globals (Node) are referenced here only — the core stays
 * platform-neutral.
 */
export const domAdapter: Adapter<Node> = function* (root) {
  const stack: Node[] = [root];
  while (stack.length > 0) {
    const node = stack.pop()!;
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node as Text;
      yield {
        get text() {
          return text.data;
        },
        replace(next: string) {
          text.data = next;
        },
      };
      continue;
    }
    for (let i = node.childNodes.length - 1; i >= 0; i--) {
      stack.push(node.childNodes[i]);
    }
  }
};
