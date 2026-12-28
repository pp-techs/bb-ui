import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

// The example imports the package's sources, not its `dist`, so editing a component shows up
// at once and a fresh clone needs no build first. `globals.css` is already exported from `src`.
const uiSource = decodeURIComponent(new URL("../../packages/ui/src/", import.meta.url).pathname);

export default defineConfig({
  // Relative asset URLs: the site is served from /bb-ui/ on GitHub Pages and the app routes by hash.
  base: "./",
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@pp-techs\/bb-ui\/icons$/, replacement: `${uiSource}icons/index.tsx` },
      {
        find: /^@pp-techs\/bb-ui\/(components|lib|hooks)\/(.+)$/,
        replacement: `${uiSource}$1/$2`,
      },
    ],
    dedupe: ["react", "react-dom"],
  },
  build: {
    // Every page is in one bundle on purpose: this is a demo app, not a product.
    chunkSizeWarningLimit: 1000,
  },
  server: {
    port: 5173,
  },
});
