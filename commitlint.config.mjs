export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Dependabot's machine-generated bodies carry long release-note URLs.
    "body-max-line-length": [2, "always", 200],
  },
};
