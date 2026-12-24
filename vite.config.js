import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves dist/404.html for unknown paths. Copying the built
// index.html there lets React Router handle deep links like /blog/<slug>
// on a static host.
const spaFallback = () => ({
  name: "spa-fallback-404",
  closeBundle() {
    const dist = resolve(process.cwd(), "dist");
    copyFileSync(resolve(dist, "index.html"), resolve(dist, "404.html"));
  },
});

// Repository site: https://mpvii.github.io/porterfolio/
export default defineConfig({
  base: "/porterfolio/",
  plugins: [react(), spaFallback()],
  build: {
    outDir: "dist",
  },
});
