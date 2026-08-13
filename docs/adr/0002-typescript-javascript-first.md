# Use TypeScript for a JavaScript-First Library

SarSan will be implemented in TypeScript as a JavaScript and npm-first library
rather than as a Rust or Go core exposed through WebAssembly. The primary users
and flagship document surface are JavaScript-native, while the proven engines we
integrate already fit that ecosystem. A systems-language boundary would add glue
and marshalling without solving a current performance problem.
