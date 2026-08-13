# SarSan

**Reliable Burmese Zawgyi/Unicode handling for JavaScript applications.**

SarSan detects Burmese text, converts between Zawgyi and Unicode in both
directions, and fixes editable text runs in place. It is framework-agnostic,
offline, and built on proven detection and conversion engines.

> **Status:** pre-release; not yet published to npm.

## Why SarSan Exists

Unicode is a standard character encoding. Zawgyi is a legacy, non-Unicode font
encoding. They overlap in the Myanmar code-point range but represent text using
different conventions, so text can look broken when it moves between devices,
fonts, or applications.

Font switching cannot reliably solve this problem. Applications need to detect
the representation and convert the text itself.

## String Integration

Use `@sarsan/core` for pure string operations:

```ts
import { convert, detect, normalize } from "@sarsan/core";

const detection = detect("မြန်မာ");
// { script: "unicode", confidence: number }

const unicode = convert("ျမန္မာ", "unicode");
const zawgyi = convert("မြန်မာ", "zawgyi");
const normalized = normalize(unicode);
```

`convert` detects the input representation and leaves text already in the
requested representation unchanged. Calling it repeatedly with the same target
is safe and idempotent.

## Document Integration

Use the DOM adapter when an application needs to repair a live document:

```ts
import { fixInPlace } from "@sarsan/core";
import { domAdapter } from "@sarsan/core/dom";

const result = fixInPlace(document.body, domAdapter, {
  target: "unicode",
  minConfidence: 0.8,
});

console.log(result.runsChanged);
```

The adapter walks text nodes, not markup. SarSan evaluates each run separately,
converts only runs that meet the confidence threshold, and writes back only when
the text changes. The `@sarsan/core/text` adapter provides the same engine for a
mutable plain-text buffer without a DOM.

`detect`, `convert`, and `normalize` are pure functions. `fixInPlace` is the
explicit effectful API and is the only operation that mutates a document.

## Safety And Limits

- Detection returns the likely representation and a confidence value.
- Document fixing is detection-gated and configurable through
  `minConfidence`.
- Already-correct and non-Burmese text is left unchanged.
- Fixing the same document twice is a no-op.
- Detection is probabilistic and cannot guarantee perfect results for short,
  ambiguous, or mixed-encoding input.
- `normalize` currently provides Unicode NFC normalization; Myanmar-specific
  canonical reordering is outside the initial scope.

## Runtime Support

The core package does not require a framework, the DOM, or Node-only APIs. Its
v0.1 detector uses the host's global `atob` to decode the embedded model, so the
runtime must provide `atob` or a compatible polyfill. Browsers, Node, Deno, Bun,
and web workers commonly provide it; other JavaScript hosts may need a shim.

The DOM adapter additionally requires a DOM implementation. The model decoder
will become self-contained in a later version so the `atob` requirement can be
removed.

## Learn About Zawgyi And Unicode

These resources provide background for anyone new to the problem:

- [Unicode FAQ: Myanmar Scripts and Languages](https://www.unicode.org/faq/myanmar.html)
  explains the difference between Unicode and legacy font encodings, why a
  universal font cannot solve it, and why detection is imperfect.
- [Unicode Myanmar code chart](https://www.unicode.org/charts/PDF/U1000.pdf)
  lists the characters in the primary Myanmar block.
- [UTN #11: Representing Myanmar in Unicode](https://www.unicode.org/notes/tn11/UTN11_4.pdf)
  gives a deeper technical explanation of Myanmar text representation.

## Credits

- Conversion via [`rabbit-node`](https://www.npmjs.com/package/rabbit-node)
  (MIT).
- Detection model vendored from [Google's `myanmar-tools`](https://github.com/googlei18n/myanmar-tools)
  (Apache-2.0).

See **[MISSION.md](MISSION.md)** for SarSan's purpose and focus.

## License

Apache-2.0 (planned).
