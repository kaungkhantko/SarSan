/**
 * Generic Unicode NFC normalization. NOTE: not Myanmar canonical reordering
 * (ZNorm-grade); that is deferred to a later version.
 */
export function normalize(input: string): string {
  return input.normalize("NFC");
}
