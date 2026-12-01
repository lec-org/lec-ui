import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const rootDir = import.meta.dirname;

/**
 * 为本地 dev / preview 静态 .txt / .md 响应补齐 charset=utf-8，
 * 避免浏览器因缺少字符集声明将 llms.txt / llms-full.txt 误判为非 UTF-8 导致中文乱码；
 * 同时跳过条件缓存校验并标记 no-store，防止浏览器沿用先前缓存的旧无 charset 响应头。
 */
function utf8TextHeaderPlugin(): Plugin {
  const attachHeader = (
    req: { url?: string; headers?: Record<string, string | string[] | undefined> },
    res: { setHeader: (name: string, value: string) => void },
    next: () => void,
  ) => {
    const pathname = req.url?.split("?")[0] ?? "";
    if (pathname.endsWith(".txt") || pathname.endsWith(".md")) {
      if (req.headers) {
        delete req.headers["if-none-match"];
        delete req.headers["if-modified-since"];
      }
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
    }
    next();
  };
  return {
    name: "lec-docs-utf8-text-header",
    configureServer(server) {
      server.middlewares.use(attachHeader);
    },
    configurePreviewServer(server) {
      server.middlewares.use(attachHeader);
    },
  };
}

export default defineConfig({
  root: resolve(rootDir, "docs"),
  base: process.env.DOCS_BASE_PATH || "/",
  publicDir: resolve(rootDir, "docs/public"),
  plugins: [react(), utf8TextHeaderPlugin()],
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
