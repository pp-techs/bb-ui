import { defineConfig } from "vite-plus";

// One file per component, so a consumer imports only what it uses. @shadcn/react is bundled in
// because the message scroller needs this repo's patched copy of it.
export default defineConfig({
  pack: {
    entry: ["src/components/*.tsx", "src/icons/index.tsx", "src/lib/*.ts", "src/hooks/*.ts"],
    format: "esm",
    dts: true,
    clean: true,
    deps: { alwaysBundle: [/^@shadcn\/react/] },
  },
});
