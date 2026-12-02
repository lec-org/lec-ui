---
name: lec-ui
description: 使用 @lec-space/ui（Apple HIG · macOS 27 双层 UI 组件库，含 WebGL2 液态玻璃壳层、零 WebGL 内容区基础原语、图标集与 B 端表单方案）构建或迁移 React 19 页面。Use when the user installs, imports, or builds UI with @lec-space/ui, mentions Liquid Glass, GlassButton/GlassDock/AppShell/UIProvider, or asks to style/refactor pages using @lec-space/ui.
---

# 使用 @lec-space/ui 构建界面

`@lec-space/ui` 是面向 React 19+ 的双层原子组件库（零 Tailwind、零 Three.js）：
- **液态玻璃层（`@lec-space/ui/glass`）**：21 组共享全页唯一原生 WebGL2 引擎的交互壳层（静止 0% GPU）。
- **基础原语层（`@lec-space/ui/primitives`）**：67 组零 WebGL 内容区、布局与表单原语。
- **矢量图标集（`@lec-space/ui/icons`）**：32 组 24×24 SF Symbols 风格按需图标。
- **B 端表单方案（`@lec-space/ui/form`）**：基于 `@tanstack/react-form` 的强类型表单与 17 组预绑定字段。
- **数据可视化图表层（`@lec-space/ui/charts`）**：基于 `@tanstack/charts` 的 12 组零 WebGL2 Apple HIG 图表（`BarChart` / `LineChart` / `AreaChart` / `DonutChart` / `Sparkline` / `ComposedChart` / `ScatterChart` / `RangeBarChart` / `HeatMap` / `Histogram` / `BoxPlot` / `WaterfallChart`）与 `ChartSyncProvider` 多图联动/刷选/缩放/Canvas 大数据渲染。

## 快速接入

1. **安装依赖**：`pnpm add @lec-space/ui`（`peerDependencies`: `react >= 19`, `react-dom >= 19`）。
2. **在应用根入口引入一次样式**（全库样式包裹在 `@layer components, lg.base, lg.components`，宿主样式无需 `!important` 即可自然覆盖）：

```tsx
import "@lec-space/ui/styles";
import { UIProvider } from "@lec-space/ui/provider";
import { ToastRegion } from "@lec-space/ui/toast";

export function App({ children }: { children: React.ReactNode }) {
  return (
    <UIProvider locale="zh-CN" defaultColorScheme="system" syncDocumentTheme>
      {children}
      <ToastRegion />
    </UIProvider>
  );
}
```

3. **优先按单组件扁平子路径导入**（体积最小，严格区分玻璃与无玻璃）：

```tsx
import { GlassToolbar, GlassButton } from "@lec-space/ui/glass"; // 壳层用玻璃
import { Button } from "@lec-space/ui/plain-button";             // 内容区用无玻璃
import { Stack, Group } from "@lec-space/ui/layout";
import { Input } from "@lec-space/ui/input";
```

## 材质选型红线（绝不万物皆玻璃）

| 区域 / 场景 | 选用层级 | 典型组件 |
| --- | --- | --- |
| 悬浮导航壳层、工具栏、侧栏、Dock、焦点主按钮 | `@lec-space/ui/glass` | `GlassToolbar` / `GlassSidebar` / `GlassDock` / `GlassButton` / `GlassTabs` |
| 页面骨架、正文阅读、表单、表格、列表卡片、弹窗与抽屉 | `@lec-space/ui/primitives` | `AppShell` / `Layout` / `Card` / `Button` / `Input` / `Table` / `Dialog` |
| B 端复杂校验表单与多列配置表单 | `@lec-space/ui/form` | `useForm` / `Form` / `FormGrid` / `SchemaForm` |
| 趋势、占比、相关性、区间、热力与统计分布图表 | `@lec-space/ui/charts` | `BarChart` / `LineChart` / `AreaChart` / `DonutChart` / `Sparkline` / `ComposedChart` / `ScatterChart` / `RangeBarChart` / `HeatMap` / `Histogram` / `BoxPlot` / `WaterfallChart` + `ChartSyncProvider` |

**强制禁令**：
- 严禁**玻璃叠玻璃**（例如在 `GlassCard` 或 `GlassSidebar` 里再塞 `GlassCard` / `GlassPopover`）。
- 严禁把 `GlassCard` 当作正文长列表或数据卡片流底板（改用 `@lec-space/ui/plain-card`）。
- 同屏高饱和 `tinted` 玻璃按钮不超过 **3** 个；主/次按钮保持清晰层级。
- 严禁在组件外部硬写 CSS 覆写组件内部私有类名；需要改色或尺寸优先走 props 与 `--lg-*` CSS 变量。

## 关键约定与高频避坑

- **受控三件套**：所有受控组件统一使用 `value / defaultValue / onValueChange`、`open / defaultOpen / onOpenChange`、`checked / defaultChecked / onCheckedChange`。
- **重名组件子路径区分**：默认子路径如 `/button`、`/card`、`/select`、`/tabs`、`/popover`、`/badge`、`/switch`、`/slider`、`/checkbox`、`/dropdown-menu` 是**液态玻璃版**；内容区无玻璃版一律带 `plain-` 前缀（如 `@lec-space/ui/plain-button`、`@lec-space/ui/plain-card`、`@lec-space/ui/plain-select`）。
- **明暗主题与 Token 覆写**：给根元素设置 `data-theme="dark" | "light"`，或通过 `UIProvider` + `useColorScheme()` 切换；覆写 `--lg-brand`、`--lg-bg`、`--lg-surface` 等即可换肤，避免硬编码 `#fff` / `#000`。
- **动态背景玻璃**：液态玻璃默认 `live={false}`（静止零消耗）；仅在背景持续滚动或动画时，给背景外层加 `data-glass-live` 或对单组件传 `live`。
- **易混淆组件边界**：
  - 未读红点/计数角标用 `Badge`（`@lec-space/ui/plain-badge`，支持 `top-end` 等 RTL 逻辑方位，**没有**独立 `Indicator` 组件）；分类标签/可点选筛选用 `Tag`（`@lec-space/ui/tag`）。
  - 多步向导用 `Steps`（`@lec-space/ui/steps`）；数值增减微调用 `Stepper`（`@lec-space/ui/stepper`）。
  - 异步通知加载态直接用 `const id = toast.loading("保存中…")` 配合 `toast.update(id, { type: "success", title: "已保存" })`。
  - 可逆删除/归档优先用 `useUndo`（`@lec-space/ui/undo`）+ 带撤销按钮的 `Toast`，仅高危不可逆操作弹 `Alert` 或 `GlassSlideToConfirm`。
  - 通用 React Hooks（防抖、监听视口等）不在本库重造，按需搭配 `@mantine/hooks` 或自有 Hooks。
- **桌面多视图宿主（Electron 等）**：在根节点使用 `<UIProvider onOverlayChange={(count) => ...}>`，`Dialog` / `Drawer` / `Alert` / `ActionSheet` / `Image` 预览开关时会自动上报活跃模态浮层数，用于联动原生子视图显隐。

## 延伸速查

- **全量组件精确子路径、重名对照与实战代码范例**：见 [REFERENCE.md](REFERENCE.md)。
- **离线全量 97 篇组件目录索引**：读取已安装包根目录的 `node_modules/@lec-space/ui/llms.txt`。
- **完整 Props 与文档手册**：在线查阅 <https://lec-org.github.io/lec-ui/llms-full.txt>。
