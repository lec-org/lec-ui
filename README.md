# @lec-space/ui

LEC 平台统一 UI 组件库（对标 Apple HIG · macOS 27），采用清晰的双层原子架构：

- **Liquid Glass 液态玻璃层（`@lec-space/ui/glass`）**：21 组基于**单共享原生 WebGL2 光学引擎**（零 `three` 依赖）的交互原子与桌面壳层，静止时自动停机 0% GPU 消耗。
- **Primitives 内容区基础原语层（`@lec-space/ui/primitives`）**：57 组**零 WebGL 依赖**、基于 `@ui-sdk/react` 行为内核与 `*.module.scss` 的桌面级内容与表单原语。
- **Icons 统一矢量图标层（`@lec-space/ui/icons`）**：31 组 SF Symbols 光学对齐 24×24 矢量图标（零外部依赖、支持按需 Tree-shaking）。
- **Form 表单方案（`@lec-space/ui/form`）**：基于 `@tanstack/react-form` 隔离封装的受控表单、栅格布局与 17 组预绑定字段组件。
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
