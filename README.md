<div align="center">

# @lec-space/ui

**对标 Apple HIG（macOS 27）的双层原子 React UI 组件库**

原生 WebGL2 液态玻璃壳层 × 零 WebGL 内容区桌面原语 × Apple HIG 数据图表 × 强类型表单 × AI Native

[![npm version](https://img.shields.io/npm/v/@lec-space/ui?style=flat-square&color=007AFF)](https://www.npmjs.com/package/@lec-space/ui)
[![license](https://img.shields.io/github/license/lec-org/lec-ui?style=flat-square)](./LICENSE)
[![React](https://img.shields.io/badge/React-%3E%3D19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Zero Tailwind](https://img.shields.io/badge/CSS-Zero%20Tailwind%20%7C%20%40layer-06B6D4?style=flat-square)](#样式隔离与主题定制)
[![Docs](https://img.shields.io/badge/Docs-Online%20Playground-111827?style=flat-square)](https://lec-org.github.io/lec-ui/)

[在线文档与交互演示](https://lec-org.github.io/lec-ui/) · [完整组件目录](#组件目录) · [AI 工具接入（Skill / llms.txt）](#ai-编程工具原生支持) · [致谢与开源声明](#致谢与上游声明)

</div>

---

## 简介

`@lec-space/ui` 是一套面向现代 Web 桌面端与全平台应用的开源 React 19 UI 组件库，严格遵循 **Apple Human Interface Guidelines（macOS 27 基准）** 与 **Adopting Liquid Glass** 设计规范。

与“万物皆玻璃”导致的性能与可读性灾难不同，`@lec-space/ui` 采用克制而清晰的**双层原子材质架构**：

- **壳层导航与焦点交互**交由基于**单共享原生 WebGL2 光学引擎**（零 `three` 依赖）的 **Liquid Glass 层（`@lec-space/ui/glass`）**，提供真实的物理折射、弹簧形变与液态融合动效，并在静止时自动停机（0% GPU 消耗）；
- **内容区正文、密集表单、数据表格与复杂工作台**交由**零 WebGL 依赖**的 **Primitives 原语层（`@lec-space/ui/primitives`）**、**Charts 图表层（`@lec-space/ui/charts`）** 与 **Form 表单方案（`@lec-space/ui/form`）**，确保极致清晰度与渲染性能。

> **上游致谢说明**：本库的 Liquid Glass 液态玻璃光学引擎与物理玻璃交互体系基于开源项目 **[bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)**（MIT License）衍生并进一步演进，详见 [致谢与上游声明](#致谢与上游声明) 及 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

---

## 核心特性

- **单共享原生 WebGL2 液态玻璃引擎**：全页所有玻璃控件共享唯一 WebGL2 上下文（零 Three.js 体积负担），具备边缘折射、近距液桥融合、弹簧拉扯与 **Idle-Stop 自动停机**（静止时 0% GPU 占用）；动态背景可通过 `live` 属性或容器 `data-glass-live` 按需开启 60fps 实时采样。
- **双层材质克制架构**：清晰划分悬浮壳层（21 组 Liquid Glass 原子）与内容工作区（67 组零 WebGL 原语、12 组零 WebGL2 图表、17 组预绑定表单字段、32 组 SF Symbols 对齐矢量图标），从根源避免玻璃叠玻璃与视觉噪音。
- **完整对齐 Apple HIG（macOS 27）**：覆盖 HIG Foundations（视觉/排印/同心圆角/Display P3/RTL）、Patterns（反馈分级/模态化/撤销/搜索/表单/加载）及 Charting Data 规范，交互采用 Fluid Motion 物理弹簧与全程可打断动效。
- **零 Tailwind 与 CSS Cascade Layers 隔离**：全量基于 `*.module.scss` 与 `@layer components, lg.base, lg.components`，零外部样式框架绑定，宿主应用覆盖样式无需 `!important`。
- **深度无障碍与宽色域支持**：原生支持浅色/深色模式、`Display P3` 广色域渐进增强、RTL 逻辑属性，以及 `prefers-reduced-motion`、`prefers-reduced-transparency`、`prefers-contrast` 无障碍三件套自动降级。
- **极致按需加载与体积门禁**：支持 100+ 单组件扁平子路径 ESM Tree-shaking，每次构建均通过 [`size-budget.json`](./size-budget.json) 强约束体积预算。
- **AI Native 开发体验**：随 npm 包同步分发消费侧 **Agent Skill**（`skills/lec-ui/`）与离线/在线 **`llms.txt`**，帮助 Cursor / Claude Code / Codex / Antigravity 准确选型、避免幻觉 API。

---

## 架构与模块总览

| 模块入口 | 数量 / 能力 | 渲染底层 | 适用场景 |
| --- | --- | --- | --- |
| `@lec-space/ui/glass` | **21 组**液态玻璃交互原子与壳层 | 单共享原生 WebGL2 + `@ui-sdk` | 悬浮工具栏、Dock、侧栏、焦点按钮、液态浮层与瞬态交互控件 |
| `@lec-space/ui/primitives` | **67 组**内容区无玻璃基础原语 | 纯 CSS Modules + `@ui-sdk`（零 WebGL） | 表单输入、表格、对话框、抽屉、树形大纲、命令面板、布局壳层 |
| `@lec-space/ui/charts` | **12 组**数据可视化图表 + 多图联动 | `@tanstack/charts` + 语义化 SVG / 自适应 Canvas 2D | 柱状/折线/面积/环形/迷你/组合/散点/甘特/热力/直方/箱线/瀑布图 |
| `@lec-space/ui/form` | **17 组**预绑定字段 + `SchemaForm` / `useForm` | `@tanstack/react-form` + Standard Schema v1 | 强类型 B 端表单、栅格分区、异步校验与字段联动 |
| `@lec-space/ui/icons` | **32 组** SF Symbols 光学对齐 24×24 矢量图标 | 纯内联 SVG（零外部依赖） | 通用桌面图标，支持 Tree-shaking 与 `currentColor` |
| `@lec-space/ui/styles` | 全局设计 Token 与 CSS Layer 契约 | SCSS / CSS Variables | 明暗主题、语义字阶、Display P3、无障碍降级 Token |
| `@lec-space/ui/engine` | 底层共享光学引擎与 Hook | 原生 WebGL2 | `GlassLayer`、`GlassLens`、`useGlassPopup` 等底层能力封装 |

> **材质使用黄金法则**：导航壳层与焦点操作使用 `/glass`；内容区正文、密集列表、表单与表格一律使用 `/primitives`（与玻璃层同名的无玻璃组件统一带 `plain-` 子路径前缀，如 `@lec-space/ui/plain-button`）；**禁止玻璃叠玻璃**。

---

## 快速开始

### 环境要求

- **React**：`>= 19.0.0`（含 `react-dom >= 19.0.0`）
- **Node.js**（本地开发）：`>= 24.0.0`

### 1. 安装

```bash
# pnpm（推荐）
pnpm add @lec-space/ui

# npm
npm install @lec-space/ui

# yarn
yarn add @lec-space/ui

# bun
bun add @lec-space/ui
```

### 2. 引入全局样式 Token

在应用根入口文件引入一次基础设计 Token（支持 `@lec-space/ui/styles` 或 `@lec-space/ui/styles.css`）：

```tsx
import "@lec-space/ui/styles";
```

### 3. 最小组合示例

```tsx
import { GlassToolbar, GlassButton } from "@lec-space/ui/glass";
import { Card, Input, Field, FieldLabel, Stack } from "@lec-space/ui/primitives";
import { GlassToastRegion, toast } from "@lec-space/ui/glass-toast";

export function App() {
  return (
    <div style={{ padding: 24 }}>
      {/* 悬浮壳层：Liquid Glass 液态玻璃 */}
      <GlassToolbar>
        <GlassButton
          material="tinted"
          onClick={() => toast.success("配置已保存")}
        >
          保存更改
        </GlassButton>
      </GlassToolbar>

      {/* 内容工作区：零 WebGL 无玻璃基础原语 */}
      <Card style={{ marginTop: 20, maxWidth: 420 }}>
        <Stack gap="md">
          <Field>
            <FieldLabel>项目名称</FieldLabel>
            <Input placeholder="输入项目名称…" />
          </Field>
        </Stack>
      </Card>

      <GlassToastRegion />
    </div>
  );
}
```

---

## 导入策略与按需加载

`@lec-space/ui` 在 `package.json` 的 `exports` 中暴露了细粒度 ESM 入口，提供三种导入方式：

### 方式一：单组件扁平子路径（推荐生产使用，最小产物体积）

```tsx
import { GlassDock, GlassDockItem, GlassDockSeparator } from "@lec-space/ui/dock";
import { GlassToastRegion, toast } from "@lec-space/ui/glass-toast";
import { SegmentedControl } from "@lec-space/ui/segmented-control";
import { Button } from "@lec-space/ui/plain-button";
import { BarChart } from "@lec-space/ui/charts/bar";
```

### 方式二：按架构层汇总导入（清晰区分材质边界）

```tsx
import { GlassToolbar, GlassSidebar, GlassButton } from "@lec-space/ui/glass";
import { Input, Field, Dialog, GroupBox, Stepper } from "@lec-space/ui/primitives";
import { useForm, Form, TextField } from "@lec-space/ui/form";
import { LineChart, ChartSyncProvider } from "@lec-space/ui/charts";
import { SearchIcon, CheckIcon } from "@lec-space/ui/icons";
```

### 方式三：全量主入口（快速原型）

```tsx
import { GlassButton, Input, Dialog } from "@lec-space/ui";
```

> **重名子路径命名约定**：同时存在液态玻璃版与无玻璃版的组件（如 Button、Card、Tabs、Badge、Select、Popover、DropdownMenu、Checkbox、Switch、Slider），液态玻璃版占用原名子路径（如 `@lec-space/ui/button`），内容区无玻璃版统一使用 `plain-` 前缀（如 `@lec-space/ui/plain-button`）；Toast / Combobox / Mention 则默认无玻璃，玻璃版加 `glass-` 前缀（如 `@lec-space/ui/glass-toast`）。

---

## 组件目录

在线交互文档与完整 Props 说明请访问：<https://lec-org.github.io/lec-ui/>

<details>
<summary><strong>Liquid Glass 液态玻璃层（21 组 WebGL2 光学原子与壳层）</strong></summary>

| 组件 | 扁平子路径 | 说明 |
| --- | --- | --- |
| `GlassButton` | `@lec-space/ui/button` | 支持橡胶筋按压形变与近距液桥融合的透明/有色玻璃按钮 |
| `GlassActionButton` | `@lec-space/ui/action-button` | 异步动作按钮：末端液滴融回主体，依次演绎加载与完成态 |
| `GlassButtonGroup` | `@lec-space/ui/button-group` | 将关联操作收束进同一块液态玻璃胶囊（支持水平/垂直） |
| `GlassTabs` | `@lec-space/ui/tabs` | 选中态以透明折射光学透镜在轨道上物理滑行 |
| `GlassCard` | `@lec-space/ui/card` | 默认静止零消耗的磨砂玻璃容器，支持 `live` 实时折射 |
| `GlassBadge` | `@lec-space/ui/badge` | 高饱和着霜液态胶囊徽标，支持文字流经透镜 |
| `GlassSelect` | `@lec-space/ui/select` | 面板从触发器拉出液态颈部并弹性拉断悬浮的选择器 |
| `GlassPopover` | `@lec-space/ui/popover` | 触发按钮原位膨胀变形为轻量玻璃气泡面板 |
| `GlassDropdownMenu` | `@lec-space/ui/dropdown-menu` | 从单个按钮或整条按钮组末端液态拉出的操作列表 |
| `GlassMenu` | `@lec-space/ui/menu` | 桌面级结构化玻璃菜单（分组、复选、单选、子菜单、快捷键） |
| `GlassSearch` | `@lec-space/ui/search` | 聚焦空置分出数据源液滴、键入弹性展开多层结果的搜索框 |
| `GlassSlideToConfirm` | `@lec-space/ui/slide-to-confirm` | 拖拽玻璃滑块至轨道末端执行防误触异步确认动作 |
| `GlassSwitch` | `@lec-space/ui/switch` | 按住拖动旋钮时膨胀为透明折射透镜的布尔开关 |
| `GlassSlider` | `@lec-space/ui/slider` | 拖动时化为通透宽幅光学透镜并随速度拉伸的滑块 |
| `GlassCheckbox` | `@lec-space/ui/checkbox` | 覆有微距透明玻璃帽的复选框 |
| `GlassToolbar` | `@lec-space/ui/toolbar` | macOS 27 三分区悬浮工具栏与 Scroll Edge 滚动边缘渐隐 |
| `GlassSidebar` | `@lec-space/ui/sidebar` | 圆角独立悬浮玻璃侧边栏，支持分组折叠与窄栏模式 |
| `GlassDock` | `@lec-space/ui/dock` | 共享 WebGL2 玻璃底座 + 指针余弦波纹放大 + 运行状态点 |
| `GlassToast` | `@lec-space/ui/glass-toast` | 液态玻璃堆栈通知，与无玻璃 `toast()` 共用命令式 API |
| `GlassCombobox` | `@lec-space/ui/glass-combobox` | 液态拉伸可搜索选择器，支持实时过滤与交错浮现 |
| `GlassMention` | `@lec-space/ui/glass-mention` | 液态玻璃 `@提及` 胶囊与光标跟随富文本输入框 |

</details>

<details>
<summary><strong>Primitives 内容区基础原语层（67 组零 WebGL 原语 · 按 Apple HIG 七大类组织）</strong></summary>

- **内容（Content）**：`Avatar`（`/avatar`）、`Typography`（`/typography`）、`Table`（`/table`）、`Tag`（`/tag`）、`Statistic`（`/statistic`）、`Tree`（`/tree`）、`Carousel`（`/carousel`）、`Image`（`/image`）、`Descriptions`（`/descriptions`）
- **布局和组织（Layout and organization）**：`Separator`（`/separator`）、`GroupBox`（`/group-box`）、`Card`（`/plain-card`）、`Accordion`（`/accordion`）、`SplitView`（`/split-view`）、`ScrollArea`（`/scroll-area`）、`Collapse`（`/collapse`）、`UIProvider`（`/provider`）、`Layout`（`/layout`：`Stack` / `Group` / `Container` / `SimpleGrid` / `Center`）、`AppShell`（`/app-shell`）
- **菜单和操作（Menus and actions）**：`Button`（`/plain-button`）、`DropdownMenu`（`/plain-dropdown-menu`）、`ContextMenu`（`/context-menu`）、`useUndo`（`/undo`）、`Menubar`（`/menubar`）、`CopyButton`（`/copy-button`）
- **导航和搜索（Navigation and search）**：`Pagination`（`/pagination`）、`CommandPalette`（`/command-palette`）、`Breadcrumb`（`/breadcrumb`）、`Tabs`（`/plain-tabs`）、`Steps`（`/steps`）
- **呈现（Presentation）**：`Dialog` / `FloatingPanel`（`/dialog`）、`Drawer`（`/drawer`）、`Tooltip`（`/tooltip`）、`Toast`（`/toast`）、`Alert`（`/alert`）、`Popover`（`/plain-popover`）、`HoverCard`（`/hover-card`）、`ActionSheet`（`/action-sheet`）
- **选择和输入（Selection and input）**：`Input`（`/input`）、`Field`（`/field`）、`RadioGroup`（`/radio`）、`SegmentedControl`（`/segmented-control`）、`Stepper`（`/stepper`）、`TagsInput`（`/tags-input`）、`Combobox`（`/combobox`）、`Mention`（`/mention`）、`Checkbox`（`/plain-checkbox`）、`Switch`（`/plain-switch`）、`Select`（`/plain-select`）、`NumberInput`（`/number-input`）、`PasswordInput`（`/password-input`）、`Calendar`（`/calendar`）、`DatePicker`（`/date-picker`）、`FileInput`（`/file-input`）、`OTPInput`（`/otp-input`）、`Rating`（`/rating`）、`Slider`（`/plain-slider`）、`Toggle`（`/toggle`）、`ColorPicker`（`/color-picker`）、`TimeInput`（`/time-input`）、`MultiSelect`（`/multi-select`）
- **状态（Status）**：`Progress`（`/progress`）、`Callout`（`/callout`）、`Empty`（`/empty`）、`Badge`（`/plain-badge`）、`Skeleton`（`/skeleton`）、`Gauge`（`/gauge`）

</details>

<details>
<summary><strong>Charts 数据可视化图表层（12 组 Apple HIG 零 WebGL2 图表）</strong></summary>

| 图表 | 扁平子路径 | 说明 |
| --- | --- | --- |
| `BarChart` | `@lec-space/ui/charts/bar` | 条形/柱状图：强制零基线、堆叠分隔缝、尾缘 Y 轴与等价无障碍数据表 |
| `LineChart` | `@lec-space/ui/charts/line` | 折线图：线型 + 多点形色盲友好双通道编码、全绘图区标尺擦洗 |
| `AreaChart` | `@lec-space/ui/charts/area` | 面积与区间图：支持渐变面积、堆叠构成与置信范围带 |
| `DonutChart` | `@lec-space/ui/charts/donut` | 环形与饼图：扇区分隔缝、中心总计随焦点联动、图例过滤重算 |
| `Sparkline` | `@lec-space/ui/charts/sparkline` | 迷你趋势图：零坐标轴噪音、单无障碍总标签不劫持按钮焦点 |
| `ComposedChart` | `@lec-space/ui/charts/composed` | 多标记组合图：同坐标系叠加面积、柱形、折线、散点与参考阈值线 |
| `ScatterChart` | `@lec-space/ui/charts/scatter` | 散点与气泡图：面积正比映射、线性回归趋势带与四象限参考线 |
| `RangeBarChart` | `@lec-space/ui/charts/range-bar` | 区间条形与甘特图：精准表达项目排期、时段与波动区间 |
| `HeatMap` | `@lec-space/ui/charts/heatmap` | 热力矩阵图：单色相 6 档明度连续色阶（拒绝彩虹色失真） |
| `Histogram` | `@lec-space/ui/charts/histogram` | 直方图：基于 `binX` 自动熟悉边界分箱与频数分布展示 |
| `BoxPlot` | `@lec-space/ui/charts/box-plot` | 箱线图：自动计算 Tukey 五数摘要与离群异常点 |
| `WaterfallChart` | `@lec-space/ui/charts/waterfall` | 瀑布图：强制零基线、累计台阶虚线与 `+`/`−` 符号双通道编码 |

内置高阶能力（`@lec-space/ui/charts`）：`ChartSyncProvider` 多图游标联动、`brushable` 区间拖拽刷选、`zoomable` 视口缩放与 `renderer="auto"` 大数据自适应 Canvas 2D 渲染。

</details>

<details>
<summary><strong>Form 表单方案（@lec-space/ui/form）与 Icons 矢量图标集（@lec-space/ui/icons）</strong></summary>

- **Form 表单方案（`@lec-space/ui/form`）**：基于 `@tanstack/react-form` 与原生 Standard Schema v1，提供 `useForm`、`Form`、`FormSection`、`FormGrid`、`FormActions`、`SchemaForm` 与 17 组预绑定字段组件（`TextField`、`TextareaField`、`NumberField`、`PasswordField`、`SelectField`、`ComboboxField`、`CheckboxField`、`CheckboxGroupField`、`RadioField`、`SwitchField`、`SegmentedControlField`、`SliderField`、`StepperField`、`DatePickerField`、`DateRangePickerField`、`FileInputField`、`MentionField`）。
- **Icons 矢量图标集（`@lec-space/ui/icons`）**：32 组 24×24 SF Symbols 光学对齐 SVG 图标及 `createIcon` 工厂函数，零外部依赖、全量按需 Tree-shaking。

</details>

---

## 样式隔离与主题定制

### CSS Cascade Layers

所有基础 Token 与组件样式均位于 `@layer components, lg.base, lg.components` 中。业务项目未包裹在 layer 内的常规样式天然拥有更高优先级，覆盖样式无需 `!important`。

### 明暗模式切换

默认自动跟随系统 `prefers-color-scheme`，也可以在根元素（或任意局部容器）显式指定 `data-theme`：

```html
<html data-theme="dark">
```

### 自定义设计 Token

通过覆盖 `--lg-*` CSS 变量即可定制品牌强调色、表面色与图表色板：

```css
:root {
  --lg-brand: #007aff;
  --lg-ring: #007aff;
  --lg-chart-1: #007aff;
}
```

### 动态背景与性能契约

- 默认情况下，液态玻璃组件在交互结束并静止后自动进入 **Idle-Stop（0% GPU 占用）**。
- 当玻璃下方存在持续滚动/视频/动画背景时，可在单组件上传入 `live`，或在祖先容器标注 `data-glass-live` 自动启用 60fps 实时背景采样（内部子区域可用 `data-glass-live="false"` 豁免）。

### 无障碍自动降级

全库内置三项系统级无障碍媒体查询响应：

- `@media (prefers-reduced-motion: reduce)`：关闭位移、缩放与弹簧回弹，平滑降级为轻量 `opacity` 交叉渐隐；
- `@media (prefers-reduced-transparency: reduce)`：玻璃表面自动提升为高不透明实色并强化 `1px` 边界描边；
- `@media (prefers-contrast: more)`：增强文本与控件描边对比度，确保 WCAG 清晰可读。

---

## AI 编程工具原生支持

本包随 npm 同步分发面向消费侧的 **Agent Skill**（`skills/lec-ui/`）与离线索引（`llms.txt`），帮助 Antigravity / Cursor / Claude Code / Codex 准确区分「液态玻璃 vs 无玻璃原语」、使用正确的扁平子路径，避免编造 Props 或破坏材质分层。

### 方式一：安装消费侧 Skill（推荐）

从已安装的依赖软链到项目的 Skills 目录：

```bash
# Antigravity / 通用 Agent Skills 目录
mkdir -p .agents/skills && ln -s ../../node_modules/@lec-space/ui/skills/lec-ui .agents/skills/lec-ui

# Claude Code / Cursor 可对应软链至 .claude/skills/lec-ui 或 .cursor/skills/lec-ui
```

或使用 Skills CLI 直接安装：

```bash
npx skills add lec-org/lec-ui --skill lec-ui
```

### 方式二：贴入项目 `AGENTS.md` / `CLAUDE.md`

```md
## UI 组件库（@lec-space/ui）
- 编写或修改界面前，先阅读 `node_modules/@lec-space/ui/skills/lec-ui/SKILL.md`；需要查完整子路径与组合范例时读同目录 `REFERENCE.md` 与 `node_modules/@lec-space/ui/llms.txt`。
- 壳层导航与焦点交互用 `@lec-space/ui/glass`，内容区正文/表单/表格/弹窗/布局一律用 `@lec-space/ui/primitives`（无玻璃重名组件带 `plain-` 前缀，如 `@lec-space/ui/plain-button`），禁止玻璃叠玻璃。
- 应用根入口仅引入一次 `import "@lec-space/ui/styles";`，禁止覆盖组件私有类名。
```

### 方式三：离线与在线 `llms.txt`

- 包内离线索引：`node_modules/@lec-space/ui/llms.txt`
- 在线完整文档手册：<https://lec-org.github.io/lec-ui/llms-full.txt>

---

## 浏览器兼容性

| 能力层 | 浏览器要求 | 降级策略 |
| --- | --- | --- |
| **Liquid Glass（`/glass`）** | 支持 WebGL2 的现代桌面/移动浏览器（Chrome、Edge、Safari、Firefox 最新两个大版本） | 不支持 WebGL2、上下文丢失或系统开启“降低透明度”时，自动回退至高对比半透明/实色 CSS 表面，交互与无障碍功能完整保留 |
| **Primitives / Charts / Form / Icons** | 支持 CSS Cascade Layers（`@layer`）的现代浏览器 | 零 WebGL 依赖，轻量化直接渲染 |

---

## 本地开发与项目结构

> 环境要求：Node.js `>= 24` 与 `pnpm 10`。

```text
lec-ui/
├── src/
│   ├── engine/        # 单共享原生 WebGL2 光学折射引擎与 DOM 快照管线
│   ├── glass/         # 21 组 Liquid Glass 液态玻璃交互原子与壳层
│   ├── primitives/    # 67 组零 WebGL 内容区基础原语（按 Apple HIG 七大类组织）
│   ├── charts/        # 12 组 Apple HIG 数据可视化图表与联动引擎
│   ├── form/          # 基于 @tanstack/react-form 的表单方案与预绑定字段
│   ├── icons/         # 32 组 24×24 SF Symbols 光学对齐矢量图标
│   └── styles/        # 全局设计 Token、@layer 隔离契约与 SCSS Mixins
├── docs/              # 在线交互文档站源码（Vite + React）
├── playground/        # 全量组件交互 Playground
├── skills/lec-ui/     # 随 npm 分发的消费侧 AI Agent Skill
├── scripts/           # 体积门禁检查（check-size.mjs）与 llms.txt 生成脚本
├── size-budget.json   # 各子路径 CSS / JS 产物体积预算门禁
├── AGENTS.md          # 维护侧架构与 Apple HIG 开发规范
└── THIRD_PARTY_NOTICES.md  # 第三方开源许可与上游致谢声明
```

常用开发命令：

```bash
pnpm install        # 安装依赖
pnpm docs:dev       # 启动交互文档站（默认 http://localhost:5179）
pnpm dev            # 启动全量交互 Playground（默认 http://localhost:5178）
pnpm typecheck      # TypeScript 严格类型检查
pnpm build          # 构建 ESM 产物、类型声明并执行 size-budget.json 体积门禁
pnpm docs:build     # 生成 llms.txt / llms-full.txt 并构建文档站静态产物
pnpm check:size     # 单独运行构建产物体积预算检查
```

---

## 贡献指南

欢迎通过 [Issues](https://github.com/lec-org/lec-ui/issues) 提交缺陷反馈、交互细节建议或组件需求，也欢迎直接提交 Pull Request！

在修改或新增组件之前，建议先阅读仓库根目录的 [AGENTS.md](./AGENTS.md)，了解以下核心约定：

1. **严守双层材质边界**：内容区组件不得引入 WebGL2，液态玻璃组件不得堆叠玻璃或独立新建 WebGL Context；
2. **完整覆盖交互与主题态**：所有变更需验证浅色/深色模式、键盘导航、焦点环以及无障碍三件套降级；
3. **通过构建与门禁检查**：提交 PR 前请确保 `pnpm typecheck && pnpm build && pnpm docs:build` 全部通过且未突破 [`size-budget.json`](./size-budget.json) 体积预算。

---

## 致谢与上游声明

`@lec-space/ui` 的诞生离不开开源社区的卓越探索，特别向以下上游项目致敬：

- **[bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)**（by [Bilal Abdullah Gürşen](https://github.com/bilalgursen)，MIT License）
  - 本库的 **Liquid Glass 液态玻璃原生 WebGL2 光学折射引擎、DOM 快照采样管线、弹簧物理交互模型及核心玻璃交互原型**（press / merge / travel / flow / drag / hold / stretch / unfold 等）直接基于该项目衍生并适配演进。
  - 在此基础上，`@lec-space/ui` 进一步扩展了无 Tailwind 的 CSS Modules + `@layer` 样式体系、单共享引擎暂停/底板即时采样优化、双层材质边界规范、67 组 Apple HIG 桌面无玻璃原语、12 组数据图表、强类型 B 端表单、统一矢量图标集及完整的中文交互文档站。
- **[Glass-HQ/liquid-glass](https://github.com/Glass-HQ/liquid-glass)**（MIT License）与 **[iyinchao/liquid-glass-studio](https://github.com/iyinchao/liquid-glass-studio)**：提供光学折射、边缘镜像与微光物理常量参考。
- **[@ui-sdk/core & @ui-sdk/react](https://github.com/vercel-labs/ui)**（vercel-labs/ui）：提供无头交互状态机、焦点管理与键盘无障碍基础设施。
- **[@tanstack/react-form](https://tanstack.com/form)** & **[@tanstack/charts](https://tanstack.com/charts)**：提供强类型表单状态机与数据可视化底层能力。
- **Apple Human Interface Guidelines**：为整套双层设计系统、交互模式与图表规范提供系统性参考基准。

完整的上游版权声明与许可原文请参阅 **[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)**。

---

## 开源协议

本项目基于 **[MIT License](./LICENSE)** 开源。

使用或二次分发本项目时，请同时遵守 [LICENSE](./LICENSE) 及 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) 中保留的上游开源许可声明。
