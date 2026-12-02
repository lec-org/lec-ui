# @lec-space/ui

LEC 平台统一 UI 组件库（对标 Apple HIG · macOS 27），采用清晰的双层原子架构：

- **Liquid Glass 液态玻璃层（`@lec-space/ui/glass`）**：21 组基于**单共享原生 WebGL2 光学引擎**（零 `three` 依赖）的交互原子与桌面壳层，静止时自动停机 0% GPU 消耗。
- **Primitives 内容区基础原语层（`@lec-space/ui/primitives`）**：67 组**零 WebGL 依赖**、按 Apple HIG 七大类组织的桌面级内容、布局与表单原语。
- **Icons 统一矢量图标层（`@lec-space/ui/icons`）**：32 组 SF Symbols 光学对齐 24×24 矢量图标（零外部依赖、支持按需 Tree-shaking）。
- **Form 表单方案（`@lec-space/ui/form`）**：基于 `@tanstack/react-form` 隔离封装的受控表单、栅格布局与 17 组预绑定字段组件。
- **Charts 数据可视化图表层（`@lec-space/ui/charts`）**：基于 `@tanstack/charts` 打造的 12 组零 WebGL2 Apple HIG 图表（`BarChart` / `LineChart` / `AreaChart` / `DonutChart` / `Sparkline` / `ComposedChart` / `ScatterChart` / `RangeBarChart` / `HeatMap` / `Histogram` / `BoxPlot` / `WaterfallChart`）与 `ChartSyncProvider` 多图联动、区间刷选、视口缩放及大数据自适应 Canvas 2D 渲染。
- **样式与无障碍**：全量样式隔离于 `@layer components, lg.base, lg.components`，零 Tailwind 依赖；原生支持浅/深色模式、Display P3 广色域渐进增强，以及 `prefers-reduced-motion`、`prefers-reduced-transparency`、`prefers-contrast` 无障碍降级。

在线文档站：<https://lec-org.github.io/lec-ui/>

## 安装

```bash
pnpm add @lec-space/ui
```

在应用根入口引入一次基础设计 Token（支持 `/styles` 或 `/styles.css`）：

```tsx
import "@lec-space/ui/styles";
```

## 导入方式

### 方式一：单组件扁平子路径（推荐生产使用，最小按需体积）

```tsx
import { GlassDock, GlassDockItem, GlassDockSeparator } from "@lec-space/ui/dock";
import { GlassToastRegion, toast } from "@lec-space/ui/glass-toast";
import { SegmentedControl } from "@lec-space/ui/segmented-control";
import { Button } from "@lec-space/ui/plain-button";
```

### 方式二：按双层汇总入口导入（清晰区分材质边界）

```tsx
import { GlassToolbar, GlassSidebar, GlassButton } from "@lec-space/ui/glass";
import { Input, Field, Dialog, GroupBox, Stepper } from "@lec-space/ui/primitives";
```

### 方式三：全量主入口

```tsx
import { GlassButton, Input, Dialog } from "@lec-space/ui";
```

## AI 编程工具接入（Antigravity / Cursor / Claude Code / Codex）

本包随 npm 分发了面向消费侧的 **Agent Skill**（`skills/lec-ui/`）与离线索引（`llms.txt`），帮助 AI 准确选择「液态玻璃 vs 无玻璃原语」、使用正确扁平子路径，避免编造 Props 或破坏材质分层。

### 方式一：安装消费侧 Skill（推荐）

从已安装的依赖直接接入到业务项目的 Skills 目录（任选你使用的工具目录）：

```bash
# Antigravity / 通用 Agent Skills 目录
mkdir -p .agents/skills && ln -s ../../node_modules/@lec-space/ui/skills/lec-ui .agents/skills/lec-ui

# Claude Code / Cursor 可对应软链至 .claude/skills/lec-ui 或 .cursor/skills/lec-ui
```

或使用 Skills CLI 从仓库直接安装：

```bash
npx skills add lec-org/lec-ui --skill lec-ui
```

### 方式二：直接贴入业务仓的 `AGENTS.md` / `CLAUDE.md`

如果不想单独配置 Skills 目录，可将下面这段精简指令直接粘贴到业务项目的 `AGENTS.md` 或 `CLAUDE.md`：

```md
## UI 组件库（@lec-space/ui）
- 编写或修改界面前，先阅读 `node_modules/@lec-space/ui/skills/lec-ui/SKILL.md`；需要查完整子路径与组合范例时读同目录 `REFERENCE.md` 与 `node_modules/@lec-space/ui/llms.txt`。
- 壳层导航与焦点交互用 `@lec-space/ui/glass`，内容区正文/表单/表格/弹窗/布局一律用 `@lec-space/ui/primitives`（无玻璃重名组件带 `plain-` 前缀，如 `@lec-space/ui/plain-button`），禁止玻璃叠玻璃。
- 应用根入口仅引入一次 `import "@lec-space/ui/styles";`，禁止覆盖组件私有类名。
```

### 方式三：离线与在线 `llms.txt`

- 包内离线索引：`node_modules/@lec-space/ui/llms.txt`
- 在线完整文档手册：<https://lec-org.github.io/lec-ui/llms-full.txt>

## 本地开发与构建

> 需要 Node.js >= 24 与 pnpm 10。

```bash
pnpm install
pnpm docs:dev     # 启动交互文档站（默认 http://localhost:5179）
pnpm dev          # 启动全量交互 Playground（默认 http://localhost:5178）
pnpm typecheck    # TypeScript 类型检查
pnpm build        # 构建 ES 产物、类型声明并执行 size-budget.json 体积门禁
pnpm docs:build   # 生成 llms.txt / llms-full.txt 并构建文档站静态产物
```

## License

MIT
