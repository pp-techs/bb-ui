import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    printWidth: 100,
    // docs/design is written by /figma-ds-map; its files are compared with Figma as they are.
    // Changesets writes CHANGELOG.md in its own format, and the release job checks it before publishing.
    ignorePatterns: ["**/dist/**", "pnpm-lock.yaml", "docs/design/**", "**/CHANGELOG.md"],
  },
  lint: {
    plugins: ["typescript"],
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
    ignorePatterns: ["**/dist/**"],
    overrides: [
      {
        files: ["apps/**", "packages/ui/**"],
        plugins: ["react"],
        env: { browser: true },
      },
    ],
  },
  run: {
    cache: true,
  },
});
