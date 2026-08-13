import { convert, type Target } from "./convert";
import { detect } from "./detect";

/** A single editable text run yielded by an adapter. */
export interface Run {
  readonly text: string;
  replace(next: string): void;
}

/** Turns a document root into a stream of editable runs. */
export type Adapter<Root> = (root: Root) => Iterable<Run>;

export interface FixOptions {
  target: Target;
  /** Skip runs whose detection confidence is below this (0..1). Default 0.5. */
  minConfidence?: number;
}

export interface FixResult {
  runsSeen: number;
  runsChanged: number;
}

/**
 * Pure: compute the replacement for one run's text, or null to leave it alone.
 * Gates on confidence (the safety promise) and skips no-op conversions
 * (idempotence). No side effects.
 */
export function planRun(text: string, opts: FixOptions): string | null {
  const { confidence } = detect(text);
  if (confidence < (opts.minConfidence ?? 0.5)) return null;
  const next = convert(text, opts.target);
  return next === text ? null : next;
}

/**
 * Effectful shell — the ONLY mutating function in the core. Walks the runs an
 * adapter yields and applies planRun to each. Idempotent: a second run is a
 * no-op.
 */
export function fixInPlace<Root>(
  root: Root,
  adapter: Adapter<Root>,
  opts: FixOptions,
): FixResult {
  let runsSeen = 0;
  let runsChanged = 0;
  for (const run of adapter(root)) {
    runsSeen++;
    const next = planRun(run.text, opts);
    if (next !== null) {
      run.replace(next);
      runsChanged++;
    }
  }
  return { runsSeen, runsChanged };
}
