import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const rootDir = import.meta.dirname;

export default defineConfig({
  root: resolve(rootDir, "docs"),
  base: process.env.DOCS_BASE_PATH || "/",
  publicDir: resolve(rootDir, "docs/public"),
  plugins: [react()],
  css: {
    modules: {
      generateScopedName: "lg-[local]-[hash:base64:5]",
    },
  },
  server: {
    port: 5179,
    strictPort: false,
  },
  build: {
    outDir: resolve(rootDir, "dist-docs"),
    emptyOutDir: true,
    target: "es2022",
  },
});
