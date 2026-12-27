import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const rootDir = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: "pages",
  base: "/weihao-lin/",
  publicDir: "../public",
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": resolve(rootDir, "src"),
    },
  },
  plugins: [tailwindcss(), viteReact()],
  build: {
    outDir: "../pages-dist",
    emptyOutDir: true,
  },
});
