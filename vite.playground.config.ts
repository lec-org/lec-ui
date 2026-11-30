import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const rootDir = import.meta.dirname;

/** 独立 Playground 开发服务器配置，用于实时验证光学效果与交互手感。 */
export default defineConfig({
  root: resolve(rootDir, "playground"),
  plugins: [react()],
  css: {
    modules: {
      generateScopedName: "lg-[local]-[hash:base64:5]",
    },
  },
  resolve: {
    alias: {
      "@lec-space/ui": resolve(rootDir, "src"),
    },
  },
});
