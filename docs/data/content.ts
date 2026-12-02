import { CHART_PAGES } from "./chart-pages";
import { FORM_PAGES } from "./form-pages";
import { GLASS_PAGES } from "./glass-pages";
import { PRIMITIVE_PAGES as RAW_PRIMITIVE_PAGES } from "./primitive-pages";
import { SPEC_PAGES } from "./spec-pages";
import {
  DOC_GROUPS,
  HIG_CATEGORIES,
  higCategoryMeta,
  type DocPage,
} from "./types";

/** 按 Apple HIG 官方七大类顺序聚合排序后的基础原子文档列表 */
const PRIMITIVE_PAGES: DocPage[] = [
  ...HIG_CATEGORIES.flatMap((cat) =>
    RAW_PRIMITIVE_PAGES.filter((p) => p.category === cat.id),
  ),
  ...RAW_PRIMITIVE_PAGES.filter((p) => !p.category),
];

const START_PAGES: DocPage[] = [
  {
    slug: "introduction",
    group: "start",
    title: "介绍与组件总览",
    signature:
      "LEC 平台统一 UI 组件库：21 组单共享 WebGL2 液态玻璃原子 + 67 组零 WebGL 内容区原语 + 6 组 Apple HIG 图表 + 32 组统一矢量图标集 + @lec-space/ui/form 表单方案。",
    description:
      "`@lec-space/ui` 是面向 macOS 27 / 桌面与 Web 应用的双层设计系统：内部清晰划分为 `@lec-space/ui/glass`（液态玻璃壳层与交互焦点）与 `@lec-space/ui/primitives`（克制清晰的内容区无玻璃原语），零 Tailwind、零 Three.js。",
    blocks: [
      {
        type: "p",
        text: "与传统堆砌 CSS `backdrop-filter: blur()` 的伪玻璃方案不同，本库在整页仅维护 **1 个原生 WebGL2 渲染上下文**，所有液态按钮、工具栏、侧边栏、停靠栏、浮层与微距轨道控件共享同一套离屏背景快照与 SDF 折射着色器，在静止时自动停机实现 **0% GPU 消耗**。",
      },
      {
        type: "list",
        items: [
          "**双层入口架构**：支持按层聚合导入（`@lec-space/ui/glass` / `@lec-space/ui/primitives`）与单组件扁平子路径按需导入（如 `@lec-space/ui/dock`、`@lec-space/ui/segmented-control`）。",
          "**单共享原生 WebGL2 引擎**：21 组液态玻璃组件彻底去除 `three` 依赖，共享唯一 WebGL2 Context。",
          "**行为内核（@ui-sdk/react）**：原生 Top Layer 浮层、焦点陷阱、方向键导航、屏幕阅读器 ARIA 与手势物理全由无头内核接管。",
          "**样式隔离（*.module.scss + @layer）**：零 Tailwind v4 耦合，按子路径导入自动只加载当前组件 0.3~5.5 kB 的作用域 CSS。",
          "**双层原子纪律**：业务复合组件（日程、导入向导、成员选择器等）严格剥离至上层业务包，本库保持纯粹可复用的原子契约。",
        ],
      },
      { type: "h", id: "catalog", text: "组件全景目录" },
      {
        type: "p",
        text: "按层级筛选并点击任意卡片，直接进入对应组件的交互舞台、使用边界与 API 文档。",
      },
      { type: "index" },
    ],
  },
  {
    slug: "installation",
    group: "start",
    title: "安装与按需导入",
    signature: "一条命令安装，一次引入全局 Token，支持按层级汇总或单组件子路径精确按需加载。",
    description:
      "支持 Tree-shaking 与组件级 CSS 拆分：既支持 `@lec-space/ui/glass` 与 `@lec-space/ui/primitives` 双层聚合入口，也支持单组件子路径最小体积导入。",
    blocks: [
      { type: "h", id: "install-pkg", text: "1. 安装依赖" },
      {
        type: "code",
        title: "终端",
        lang: "bash",
        code: `pnpm add @lec-space/ui`,
      },
      { type: "h", id: "import-styles", text: "2. 在应用入口引入基础 Token 样式" },
      {
        type: "p",
        text: "只需在应用根入口（例如 `main.tsx`）引入一次 `@lec-space/ui/styles`（或 `@lec-space/ui/styles.css`），所有样式均包裹在 `@layer components, lg.base, lg.components` 中，宿主项目的普通样式无需 `!important` 即可自然覆盖。",
      },
      {
        type: "code",
        title: "src/main.tsx",
        lang: "tsx",
        code: `import "@lec-space/ui/styles";
import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);`,
      },
      { type: "h", id: "subpath-import", text: "3. 双层汇总入口与单组件按需导入" },
      {
        type: "p",
        text: "按使用场景自由选择导入粒度：需要快速区分两层材质时可直接从 `@lec-space/ui/glass` 与 `@lec-space/ui/primitives` 导入；追求极致首屏体积时推荐使用单组件扁平子路径（JS 产物已自动携带对应组件 CSS，无需手动引入）。",
      },
      {
        type: "code",
        title: "方式 A：按单组件子路径精确导入（推荐生产使用）",
        lang: "tsx",
        code: `import { GlassButton } from "@lec-space/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@lec-space/ui/dialog";
import { Field, FieldLabel } from "@lec-space/ui/field";
import { Input } from "@lec-space/ui/input";

export function QuickEdit() {
  return (
    <Dialog>
      <DialogTrigger render={<GlassButton material="tinted">新建项目</GlassButton>} />
      <DialogContent>
        <Field>
          <FieldLabel required>项目名称</FieldLabel>
          <Input placeholder="输入项目名称…" />
        </Field>
      </DialogContent>
    </Dialog>
  );
}`,
      },
      {
        type: "code",
        title: "方式 B：按两层汇总入口清晰区分材质边界",
        lang: "tsx",
        code: `import { GlassToolbar, GlassDock, GlassButton } from "@lec-space/ui/glass";
import { Button, SegmentedControl, GroupBox, Input } from "@lec-space/ui/primitives";`,
      },
      { type: "h", id: "theming", text: "4. 明暗主题与定制 Token" },
      {
        type: "p",
        text: "默认跟随系统 `prefers-color-scheme`，也可以在 `<html>` 上显式设置 `data-theme=\"light\"` 或 `data-theme=\"dark\"` 实时切换全站主题。",
      },
      {
        type: "code",
        title: "主题覆盖示例",
        lang: "scss",
        code: `:root {
  --lg-brand: #2563eb;
  --lg-ring: #2563eb;
  --lg-radius-card: 24px;
}`,
      },
    ],
  },
  {
    slug: "design-principles",
    group: "start",
    title: "设计原则与 AI 指南",
    signature: "克制使用玻璃、严守性能红线，并同步生成 llms.txt 供 AI 编程工具准确调用。",
    description:
      "液态玻璃之所以显得高级，核心在于“克制”——当整个页面都是透明模糊时，玻璃就失去了焦点对比与光学衬底。",
    blocks: [
      { type: "h", id: "two-tier", text: "双层原子边界" },
      {
        type: "when",
        use: [
          "使用 `src/glass/*` 渲染导航栏、分段切换器、主动作按钮、悬浮菜单与微距控制器",
          "使用 `src/primitives/*` 渲染表单输入、弹窗、抽屉、表格、排版正文与提示反馈",
          "用克制的中性灰舞台（`--lg-bg` / `--lg-surface`）托起彩色内容与玻璃折射",
        ],
        avoid: [
          "不要把长表单、大表格或整页背景都做成液态玻璃",
          "不要在静止背景的 `GlassCard` 上随意开启 `live={true}`",
          "不要在原子库内堆砌特定业务领域的复合页面组件",
        ],
      },
      { type: "h", id: "performance", text: "光学引擎性能红线" },
      {
        type: "list",
        items: [
          "**单 Context 约束**：整页永远只有 1 个共享 WebGL2 Context，绝不为单个按钮或开关创建独立 Canvas/WebGL 实例。",
          "**静止零消耗**：玻璃元素静止时 `requestAnimationFrame` 循环完全停机；仅在拖拽、形变、滚动或显式 `live={true}` 时按需唤醒。",
          "**减弱动效兼容**：所有缩放、滑动与骨架动画均响应 `@media (prefers-reduced-motion: reduce)`。",
          "**严格体积门禁**：每次 `pnpm build` 自动校验 `size-budget.json`（全量组件 CSS 与核心 JS 体积受控）。",
        ],
      },
      { type: "h", id: "ai-ready", text: "AI 编程工具友好（llms.txt）" },
      {
        type: "p",
        text: "本文档站采用单源 TypeScript 数据驱动，构建时自动生成 `/llms.txt`（索引目录）与 `/llms-full.txt`（全量组件 API 与示例代码），可直接喂给 Cursor、Claude Code 或 Antigravity，避免 AI 编造不存在的 Props 或误用 Tailwind 类名。",
      },
      {
        type: "note",
        text: "你可以随时点击任意组件页右上角的「复制 Markdown」按钮，将当前组件的完整用法、使用边界与 Props 表一键粘贴到对话上下文中。",
      },
    ],
  },
];

/** 文档站全部页面有序列表 */
export const PAGES: DocPage[] = [
  ...START_PAGES,
  ...SPEC_PAGES,
  ...FORM_PAGES,
  ...CHART_PAGES,
  ...GLASS_PAGES,
  ...PRIMITIVE_PAGES,
];

/** 按 slug 查找文档页 */
export function pageBySlug(slug: string): DocPage | undefined {
  return PAGES.find((p) => p.slug === slug);
}

/** 获取当前页的上一篇与下一篇（用于页底翻页导航） */
export function adjacentPages(slug: string): {
  prev: DocPage | null;
  next: DocPage | null;
} {
  const idx = PAGES.findIndex((p) => p.slug === slug);
  if (idx < 0) return { prev: null, next: null };
  return {
    prev: idx > 0 ? PAGES[idx - 1] : null,
    next: idx < PAGES.length - 1 ? PAGES[idx + 1] : null,
  };
}

/** 将单篇文档页序列化为干净的 Markdown（供页面“复制 Markdown”与 llms-full.txt 复用） */
export function pageToMarkdown(page: DocPage): string {
  const lines: string[] = [];
  lines.push(`# ${page.title}${page.exportName ? ` (\`${page.exportName}\`)` : ""}`);
  lines.push("");
  if (page.signature) {
    lines.push(`> ${page.signature}`);
    lines.push("");
  }
  if (page.subpath) {
    lines.push(`- 子路径导入：\`@lec-space/ui/${page.subpath}\``);
    if (page.category) {
      const cat = higCategoryMeta(page.category);
      if (cat) lines.push(`- Apple HIG 分类：${cat.title}（${cat.enTitle}）`);
    }
    if (page.verb) lines.push(`- 交互隐喻：${page.verb}`);
    lines.push("");
  }
  lines.push(page.description);
  lines.push("");

  for (const block of page.blocks) {
    switch (block.type) {
      case "h":
        lines.push(`## ${block.text}`, "");
        break;
      case "p":
        lines.push(block.text, "");
        break;
      case "note":
        lines.push(`> ${block.text}`, "");
        break;
      case "list":
        for (const item of block.items) lines.push(`- ${item}`);
        lines.push("");
        break;
      case "install":
        lines.push(
          "```tsx",
          `import { ${block.imports.join(", ")} } from "@lec-space/ui/${block.subpath}";`,
          "```",
          "",
        );
        break;
      case "code":
        lines.push(`\`\`\`${block.lang ?? "tsx"}`, block.code, "```", "");
        break;
      case "when":
        lines.push("### 适用场景");
        for (const u of block.use) lines.push(`- ✅ ${u}`);
        lines.push("", "### 避免场景");
        for (const a of block.avoid) lines.push(`- ⛔ ${a}`);
        lines.push("");
        break;
      case "props":
        if (block.title) lines.push(`### ${block.title}`, "");
        lines.push("| 属性 | 类型 | 默认值 | 说明 |");
        lines.push("| :--- | :--- | :--- | :--- |");
        for (const r of block.rows) {
          lines.push(
            `| \`${r.name}\` | \`${r.type.replaceAll("|", "\\|")}\` | ${r.default ? `\`${r.default}\`` : "—"} | ${r.description} |`,
          );
        }
        lines.push("");
        break;
      case "table":
        lines.push(`| ${block.columns.join(" | ")} |`);
        lines.push(`| ${block.columns.map(() => ":---").join(" | ")} |`);
        for (const row of block.rows) {
          lines.push(`| ${row.map((cell) => cell.replaceAll("|", "\\|")).join(" | ")} |`);
        }
        if (block.caption) lines.push("", `*${block.caption}*`);
        lines.push("");
        break;
      case "demo":
      case "index":
        break;
    }
  }
  return lines.join("\n").trim() + "\n";
}

export {
  CHART_PAGES,
  DOC_GROUPS,
  FORM_PAGES,
  GLASS_PAGES,
  HIG_CATEGORIES,
  higCategoryMeta,
  PRIMITIVE_PAGES,
};
export type {
  DocBlock,
  DocGroup,
  DocPage,
  HigCategory,
  PropRow,
  StageBackdrop,
} from "./types";
