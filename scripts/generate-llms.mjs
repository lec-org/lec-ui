/**
 * 从单源文档配置（docs/data/content.ts）自动生成 AI 友好产物：
 * - docs/public/llms.txt       文档站轻量索引目录
 * - llms.txt                   随 npm 包根目录分发的同步索引目录
 * - docs/public/llms-full.txt  全部文档与 Props 表全文 Markdown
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
  const { CHART_PAGES, DOC_GROUPS, GLASS_PAGES, HIG_CATEGORIES, PAGES, PRIMITIVE_PAGES, pageToMarkdown } = mod;

  mkdirSync(outDir, { recursive: true });

  // 1. 生成 llms.txt（精简目录索引）
  const indexLines = [
    "# @lec-space/ui",
    "",
    `> LEC 平台统一 UI 组件库（Apple HIG · macOS 27）：${GLASS_PAGES.length} 组单共享原生 WebGL2 液态玻璃交互原子（\`/glass\`）+ ${PRIMITIVE_PAGES.length} 篇零 WebGL 内容区无玻璃原语与图标（\`/primitives\`，按 Apple HIG 七大类组织）+ ${CHART_PAGES.length} 组 Apple HIG 数据可视化图表（\`/charts\`，基于 \`@tanstack/charts\`），零 Tailwind，零 Three.js。`,
    "",
    "- 样式引入：`import \"@lec-space/ui/styles\";`",
    "- 按层导入：`import { GlassDock } from \"@lec-space/ui/glass\";` / `import { SegmentedControl } from \"@lec-space/ui/primitives\";`",
    "- 单组件按需导入：`import { GlassButton } from \"@lec-space/ui/button\";`",
    "- 消费侧 AI Skill：`skills/lec-ui/SKILL.md`（完整子路径速查见 `skills/lec-ui/REFERENCE.md`）",
    "- 全量文档：`/llms-full.txt`（在线：<https://lec-org.github.io/lec-ui/llms-full.txt>）",
    "",
  ];

  for (const group of DOC_GROUPS) {
    indexLines.push(`## ${group.title}（${group.subtitle}）`, "");
    const groupPages = PAGES.filter((p) => p.group === group.id);
    if (group.id === "primitives") {
      for (const cat of HIG_CATEGORIES) {
        const catPages = groupPages.filter((p) => p.category === cat.id);
        if (catPages.length === 0) continue;
        indexLines.push(`### ${cat.title}（${cat.enTitle}）`, "");
        for (const page of catPages) {
          const sub = page.subpath ? ` [\`@lec-space/ui/${page.subpath}\`]` : "";
          const summary = page.signature ?? page.description;
          indexLines.push(`- [${page.title}](/docs/${page.slug})${sub}: ${summary}`);
        }
        indexLines.push("");
      }
    } else {
      for (const page of groupPages) {
        const sub = page.subpath
          ? ` [\`@lec-space/ui/${page.subpath}\`]`
          : "";
        const summary = page.signature ?? page.description;
        indexLines.push(`- [${page.title}](/docs/${page.slug})${sub}: ${summary}`);
      }
      indexLines.push("");
    }
  }

  const indexContent = indexLines.join("\n");
  writeFileSync(resolve(outDir, "llms.txt"), indexContent, "utf8");
  writeFileSync(resolve(rootDir, "llms.txt"), indexContent, "utf8");

  // 2. 生成 llms-full.txt（完整 Markdown 手册）
  const fullLines = [
    "# @lec-space/ui 完整组件文档（AI Context）",
    "",
    `本文件由 \`docs/data/content.ts\` 单源自动生成，包含全部架构规范、${GLASS_PAGES.length} 组液态玻璃原子与 ${PRIMITIVE_PAGES.length} 篇按 Apple HIG 七大类组织的内容区无玻璃原语与图标文档。`,
    "",
    "---",
    "",
  ];

  for (const page of PAGES) {
    fullLines.push(pageToMarkdown(page), "---", "");
  }

  writeFileSync(resolve(outDir, "llms-full.txt"), fullLines.join("\n"), "utf8");

  console.log(
    `[docs:llms] 已生成 llms.txt、docs/public/llms.txt 与 docs/public/llms-full.txt（共 ${PAGES.length} 篇文档）`,
  );
} finally {
  await server.close();
}
