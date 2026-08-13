# Security Policy

## Reporting a vulnerability

Please report security vulnerabilities **privately** — do not open a public
issue for them. Use one of:

- GitHub private vulnerability reporting:
  https://github.com/kaungkhantko/SarSan/security/advisories/new
- Direct email to the maintainers (ask via a public issue if the address is
  not listed here).

Include, when possible:

- The affected package version and runtime.
- A description of the vulnerability and its impact.
- Steps to reproduce, or a minimal proof of concept.

## What to report

Anything that could compromise a consumer of this library, including but not
limited to:

- Code injection or prototype pollution.
- Secrets or credentials committed to the repository.
- Unsafe handling of untrusted input.
- Malicious or compromised dependencies.
- Vulnerabilities in vendored upstream code (Rabbit, Google Myanmar Tools).

## Expectations

- We aim to acknowledge reports within 5 business days.
- We will not disclose a reported issue until a fix is available or the report
  is declined.
- Public disclosure happens only after a release containing the fix, unless
  the reporter requests otherwise.

## Supported versions

SarSan is pre-release (0.x). Until 1.0, security fixes are only guaranteed for
the latest published release. Updates may require a minor or patch bump.
