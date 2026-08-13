export { convert, unicodeToZawgyi, zawgyiToUnicode } from "./convert";
export type { Target } from "./convert";
export { detect } from "./detect";
export type { Detection, Script } from "./detect";
export { fixInPlace, planRun } from "./fix";
export type { Adapter, FixOptions, FixResult, Run } from "./fix";
export { normalize } from "./normalize";

export const version = "0.1.0";
