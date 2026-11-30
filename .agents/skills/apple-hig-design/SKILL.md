---
name: apple-hig-design
description: Comprehensive Apple HIG (macOS 27) design, dark mode, interaction states, geometry, Liquid Glass optics, fluid motion, and accessibility standard for @lec-space/ui. Use whenever creating, modifying, refactoring, animating, or reviewing any glass or primitive component or docs demo in this library.
---

# Apple HIG 全组件设计与动效工程规范

适用于 `@lec-space/ui` 所有**新增、修改与评审**任务（无论液态玻璃还是非液态基础原语）。完整参数表、物理公式、代码模板与踩坑红黑榜见 [REFERENCE.md](REFERENCE.md)。

## 1. 先做层级与材质决策

| 场景 | 目录 | 强制约束 |
| --- | --- | --- |
| 导航壳层、工具栏、Dock、侧栏、焦点按钮、下拉/弹窗浮层、微距开关/滑块/复选框 | `src/glass/` | 共享唯一 WebGL2 引擎（零 `three`）；**严禁两层浅色玻璃堆叠**；同屏 `tinted` 按钮 `<= 3` |
| 输入框、单选、分段、步进、卡片、标签、提示条、空态、指标、分页、模态弹窗/提示 | `src/primitives/` | 零 WebGL、零滥用 `backdrop-filter`；纯 `@ui-sdk/react` + `*.module.scss` |
| 业务面板、排班日历、成员选择器、导入向导 | 禁止进入本包 | 上层业务包组合复用 |

## 2. 新增 / 修改组件七步硬性自检

1. **行为与 API 契约**
   - 行为交给 `@ui-sdk/react`（键盘、焦点陷阱与回还、定位、ARIA、异步 `pending`）。
   - 受控三件套（`value/open/checked` + `default*` + `on*Change`）；语义状态用 `data-open/pending/disabled/invalid/highlighted`，禁用 `data-state`；样式写 `<name>.module.scss` + `@layer lg.components`，禁用 Tailwind。
2. **深色模式（Dark Mode）**
   - 零硬编码黑白灰，全部消费 `--lg-*` 语义 Token；浅色靠柔阴影，深色靠 **L0→L3 明度递增 + `--lg-surface-highlight` 顶边亮发丝线 + `--lg-border-strong`**。
   - 透明玻璃混入 `@include mixins.glass-tone-ink` 自动反色；切浅色/深色双主题核对 WCAG AA 对比度。
3. **几何、排印与图标边界**
   - 同心圆角 `R_inner = max(4px, R_outer - Padding)`；`8px` 间距栅格；字距与行高随字号反向联动；动态数字与页码必加 `tabular-nums`。
   - 中文行内 `inline-flex` 药丸用 `vertical-align: middle` + `box-sizing: border-box`；弹性子项加 `min-width: 0` 防长文案撑爆；相邻按钮间隔 `>= 8px`；矢量 SVG 用 `currentColor`，纯图标按钮必配 `aria-label`。
4. **全状态交互（8 态缺一不可）**
   - 逐一验证 `default` / `hover`（限 `hover: hover` + `pointer: fine`） / `active`（`pointerdown` 即时反馈） / `focus-visible`（`@include mixins.focus-ring`） / `selected·checked·current` / `disabled` / `pending`（禁止 `cursor: wait`） / `invalid·error`。
5. **Apple 物理动效与空间连续性**
   - 仅动画合成层属性；全程可打断（从屏幕实时值起步）；入场 `220–240ms` 按 `[data-side]` 锚定触发源，退场 `145–160ms` 同路径返回。
   - 液态浮层必须用 `useGlassPopup`（含输入控件加 `interactiveInput: true`）；按钮纯悬停不乱发光；动态背景走 `data-glass-live`（静态对照用 `data-glass-live="false"`）。
   - 基础原语用 `@include mixins.pressable`；滑动指示器 `ready` 放 `useLayoutEffect` 局部变量（防 StrictMode 失效）；滚窗切页做 FLIP 横滑 + 方向淡入 + 磁吸回弹；拖拽保留 grab offset + 橡胶筋软边界 + 动量投射。
6. **无障碍三件套与前庭安全**
   - 完整响应 `prefers-reduced-motion`（纯 `opacity` 交叉渐隐）、`prefers-reduced-transparency`（近实色降模糊）、`prefers-contrast: more`（强边框与 `2.5px` 焦点环）；避免全屏摇摆背景。
7. **文档自举与构建门禁**
   - 同步 `package.json`、`vite.config.ts`、`size-budget.json`、`docs/`（文档自身 UI 用本库自举），并通过 `pnpm typecheck`、`pnpm build`、`pnpm docs:build`。

详见 [REFERENCE.md](REFERENCE.md)。
