/**
 * 从单源文档配置（docs/data/content.ts）自动生成 AI 友好产物：
 * - docs/public/llms.txt       轻量索引目录
 * - docs/public/llms-full.txt  全部 29 篇文档与 Props 表全文 Markdown
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createServer } from "vite";

const rootDir = resolve(import.meta.dirname, "..");
const outDir = resolve(rootDir, "docs/public");

const server = await createServer({
  root: rootDir,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "silent",
});

try {
  const mod = await server.ssrLoadModule("/docs/data/content.ts");
  const { DOC_GROUPS, PAGES, pageToMarkdown } = mod;

  mkdirSync(outDir, { recursive: true });

  // 1. 生成 llms.txt（精简目录索引）
  const indexLines = [
    "# @lec-space/ui",
    "",
    "> LEC 平台统一 UI 组件库（Apple HIG · macOS 27）：21 组单共享原生 WebGL2 液态玻璃交互原子（`/glass`）+ 25 组零 WebGL 内容区无玻璃原语（`/primitives`），零 Tailwind，零 Three.js。",
    "",
    "- 样式引入：`import \"@lec-space/ui/styles\";`",
    "- 按层导入：`import { GlassDock } from \"@lec-space/ui/glass\";` / `import { SegmentedControl } from \"@lec-space/ui/primitives\";`",
    "- 单组件按需导入：`import { GlassButton } from \"@lec-space/ui/button\";`",
    "- 全量文档：`/llms-full.txt`",
    "",
  ];

  for (const group of DOC_GROUPS) {
    indexLines.push(`## ${group.title}（${group.subtitle}）`, "");
    for (const page of PAGES.filter((p) => p.group === group.id)) {
      const sub = page.subpath
        ? ` [\`@lec-space/ui/${page.subpath}\`]`
        : "";
      const summary = page.signature ?? page.description;
      indexLines.push(`- [${page.title}](/docs/${page.slug})${sub}: ${summary}`);
    }
    indexLines.push("");
  }

  writeFileSync(resolve(outDir, "llms.txt"), indexLines.join("\n"), "utf8");

  // 2. 生成 llms-full.txt（完整 Markdown 手册）
  const fullLines = [
    "# @lec-space/ui 完整组件文档（AI Context）",
    "",
    "本文件由 `docs/data/content.ts` 单源自动生成，包含全部架构规范、21 组液态玻璃原子与 25 组内容区无玻璃原语的使用边界与 API 属性表。",
    "",
    "---",
    "",
  ];

  for (const page of PAGES) {
    fullLines.push(pageToMarkdown(page), "---", "");
  }

  writeFileSync(resolve(outDir, "llms-full.txt"), fullLines.join("\n"), "utf8");

  console.log(
    `[docs:llms] 已生成 docs/public/llms.txt 与 docs/public/llms-full.txt（共 ${PAGES.length} 篇文档）`,
  );
} finally {
  await server.close();
}
