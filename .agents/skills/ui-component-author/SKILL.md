---
name: ui-component-author
description: 在 @lec-space/ui 中新增、修改或重构任意组件（src/glass、src/primitives、src/charts、src/form、src/icons）及同步更新文档站的标准开发工作流。Use when adding, creating, editing, extending, or refactoring any component or docs demo in packages/ui.
---

# `@lec-space/ui` 组件新增与更新工作流

负责把「查规范 → 选架构 → 写代码 → 接文档 → 交审查」固化为可重复执行的 5 步 SOP。
完整视觉与交互规范单一事实源见 [AGENTS.md](../../../AGENTS.md) 与 [apple-hig-design](../apple-hig-design/SKILL.md)；模板与高频红线速查见 [REFERENCE.md](REFERENCE.md)。

## Step 1：前置查规范与材质分层决策

动手写任何代码前，必须完成三项确认：
1. 读取 [AGENTS.md](../../../AGENTS.md) 与 [apple-hig-design/SKILL.md](../apple-hig-design/SKILL.md) 确认本次改动适用的设计准则。
2. 判定归属目录（严禁放错层）：
   - `src/glass/`：悬浮于内容之上的功能交互层（导航、工具栏、Dock、焦点按钮、浮层）及瞬态微距控件；共享唯一 WebGL2 引擎，默认 `live={false}`，同屏高饱和 `tinted` 按钮 `<= 3`，**严禁玻璃叠玻璃**。
   - `src/primitives/`：内容区、表单、表格、浮层与信息展示原语；**零 WebGL、零滥用 `backdrop-filter`**。
   - `src/charts/`：数据可视化图表层（`@lec-space/ui/charts`）；**零 WebGL2（禁抢占玻璃引擎）、纯净无玻璃底板、默认高分语义化 SVG**，必须逐条落实 [apple-hig-design/REFERENCE.md](../apple-hig-design/REFERENCE.md) 第 6 章《数据图表化与图表》全章规范（零基线、熟悉刻度、尾缘对齐、全绘图区热区、双通道配色+堆叠分隔、深度无障碍与 `aria-hidden` 刻度）。
   - `src/icons/`：24×24 SF Symbols 光学对齐共用矢量图标；**严禁在组件内重复手写常见内联 `<svg>`**。
   - `src/form/`：基于 `@tanstack/react-form` 的表单字段桥接。
   - **红线**：业务复合组件（排班日历、成员选择器、导入向导等）禁止进入本包。
3. 若需要实时预览，先在后台启动文档站 `pnpm docs:dev`（端口 `5179`，Node 24）。

## Step 2：行为内核与已有原语盘点（绝不重复造轮子）

1. 先检查 `node_modules/@ui-sdk/react/package.json` 的 `exports`，优先外包键盘导航、焦点陷阱/回还、浮层定位、ARIA、Promise `pending` 给 `@ui-sdk/react`。
2. 组合子控件时优先复用本库已有原语（如 `Select`、`Button`、`Tooltip`、`Popover`）：**严禁用浏览器原生 `<select>` 冒充自定义下拉**，避免失去本库动效与跨端外观一致。
3. 需要通用图标时，先查 `src/icons/index.ts`，缺失则在 `src/icons/icons.tsx` 用 `createIcon` 统一补充并导出。

## Step 3：按 Apple HIG 硬约束编码

实现 `<name>.tsx`、`<name>.module.scss`、`index.ts` 时逐项落实（代码模板见 [REFERENCE.md](REFERENCE.md)）：
- **API 契约**：受控三件套（`value/open/checked` + `default*` + `on*Change`）；语义状态用 `data-open/pending/disabled/invalid/highlighted`，禁用 `data-state`；Props 与关键业务逻辑写中文注释。
- **样式边界**：独立 `*.module.scss` + `@layer lg.components`，禁用 Tailwind；零硬编码黑白灰，全量消费 `--lg-*` Token；交互/含内边距元素显式声明 `box-sizing: border-box`。
- **8 态与动效**：覆盖 `default / hover`（限 `@media (hover: hover) and (pointer: fine)`）`/ active`（0ms 按压）`/ focus-visible`（`@include mixins.focus-ring`）`/ selected / disabled / pending`（禁 `cursor: wait`）`/ invalid`（不单靠颜色，必配文字原因）。
- **几何、RTL 与无障碍**：同心圆角 `R_inner = max(4px, R_outer - Padding)`；变动数字加 `tabular-nums`；优先 CSS 逻辑属性（`padding-inline`、`margin-inline`、`text-align: start`）；长列表加 macOS 极细圆角滚动条并按项高整数倍限高；完整响应 `prefers-reduced-motion`、`prefers-reduced-transparency`、`prefers-contrast: more`（深色模式同步兼容 `[data-theme="dark"]` 与 `prefers-color-scheme: dark`）。

## Step 4：全链路注册与文档站自举

新增或变更导出的组件必须同步更新以下 6 处（详见 [REFERENCE.md](REFERENCE.md)）：
1. 汇总出口：`src/primitives/index.ts`（或 `src/glass/index.ts` / `src/icons/index.ts`）。
2. 子路径配置：`package.json` 的 `exports` 与 `publishConfig.exports`。
3. 构建入口：`vite.config.ts` 的 `PRIMITIVE_ENTRIES` 或 `GLASS_ENTRIES`。
4. 体积门禁：`size-budget.json`（按实际产物预留约 10% 合理余量）。
5. 交互 Demo：`docs/demos/primitive-demos.tsx`（或 `glass-demos.tsx`），覆盖核心交互态、变体、错误/空态与中立包容示例文案。
6. 文档页面：`docs/data/primitive-pages.ts`（或 `glass-pages.ts`），写清安装子路径、适用/避免场景与完整 Props 表；同步更新总览计数。

## Step 5：强制移交验收（禁止跳过）

编码和文档接入完成后**不得直接宣称完工**，必须立即执行 **[ui-component-audit](../ui-component-audit/SKILL.md)** 完成静态扫描、构建体积门禁与真实浏览器逐图肉眼视觉验收，缺陷清零后方可交付。
