# @lec-space/ui 架构与 Apple HIG 设计开发规范

本包是 LEC 平台统一 UI 原子组件库，遵循 **Apple HIG（Human Interface Guidelines，苹果官方《人机界面指南》· macOS 27）** 的双层设计系统：
- **液态玻璃壳层 `@lec-space/ui/glass`**（`src/glass/`）：共享全页唯一原生 WebGL2 光学引擎的焦点交互与导航壳层。
- **基础无玻璃原语 `@lec-space/ui/primitives`**（`src/primitives/`）：零 WebGL、纯 `*.module.scss` + `@ui-sdk/react` 的内容区与表单原子。

> **铁律：今后无论是新增、修改还是重构任何组件（不论液态玻璃还是非液态基础原语），都必须严格遵守本规范，同等保证交互手感、视觉表现、深色模式、键盘可达性与无障碍降级。**
> 配套仓库级 Skill 位于 [.agents/skills/apple-hig-design/SKILL.md](.agents/skills/apple-hig-design/SKILL.md)（完整参数、公式与踩坑手册见 [REFERENCE.md](.agents/skills/apple-hig-design/REFERENCE.md)）。

---

## 一、架构与材质分层红线

1. **行为层外包给 `@ui-sdk`（vercel-labs/ui）**
   - 键盘导航、焦点管理、焦点回还、表单同步、浮层定位、ARIA、Promise 异步 `pending` 与富文本提及输入（`token-input` + `trigger-menu`）统一基于 `@ui-sdk/core` 与 `@ui-sdk/react`。
   - 禁止手写重复的弹窗栈、焦点陷阱或列表 typeahead。
2. **单一原生 WebGL2 光学引擎（零 `three` 依赖）**
   - 所有液态玻璃共用 `src/engine/engine.ts` 的唯一共享 WebGL2 上下文；严禁为单组件独立创建 WebGL Context 或引入 `three`。
   - 核心光学常量（`GLOW` / `LIGHT` / `MIRROR` / `PULL` / `COHESION` / `SPRINGS`）为视觉识别基石，禁止随意魔改。
   - **动态背景 `live` 契约**：单组件默认 `live={false}`（静止 0% GPU Idle-Stop）；背景持续移动时通过 `live={true}` 或外层容器 `data-glass-live` 自动启用 60fps 实时折射与边缘镜像（内层 `data-glass-live="false"` 可显式豁免）。
3. **两级材质克制策略（绝不万物皆玻璃）**
   - `src/glass/` 仅用于悬浮导航、工具栏、Dock、侧栏、关键触发器与微距控件；**严禁将两层浅色半透明玻璃直接堆叠**，**同屏高饱和 `tinted` 有色玻璃按钮不超过 3 个**。
   - `src/primitives/` 严禁引入 WebGL 或重型 `backdrop-filter`，专注正文阅读清晰度、密集表单与复杂表格。
   - **模态聚焦 vs 并行不打断**：阻断式模态（`Dialog` / `Alert`）配柔和压暗衬底聚焦；非阻断浮层保持上下文连续不加黑幕。
   - **禁止写入业务/管理台组件**（如 `ScheduleCalendar`、`MemberPicker`、`ImportWizard` 等），业务组件须在上层包组合复用。
4. **样式架构（`*.module.scss` + `@layer`，禁用 Tailwind）**
   - Token 与宿主契约放在 `src/styles/` 并纳入 `@layer components, lg.base, lg.components`，确保宿主 `className` 无需 `!important` 即可自然覆盖。
   - 组件样式独立维护在 `<name>.module.scss`，禁止回退到单一巨型全局 CSS。

---

## 二、视觉表现、排版、图标与几何规范

1. **光学排印与间距节奏**
   - 严格复用语义字阶（`--lg-text-micro` `11px` ~ `--lg-text-title` `22px`、`rem` 基准以尊重浏览器字号缩放）与 **8px 基准间距栅格**（`4px` 微距补位）。
   - **字距与行高随字号反向联动**：大标题紧字距紧行高（`-0.03em ~ -0.02em`, `1.12~1.25`），正文零字距舒适行高（`0`, `1.5~1.55`），11–12px 微字加微正字距（`+0.01em ~ +0.02em`）防粘连。
   - 所有动态数字、页码、统计指标、计时与表格数值列必须开启 `font-variant-numeric: tabular-nums` 防止数字跳动。
2. **同心圆角、尺寸与中文混排**
   - 嵌套圆角满足 `R_inner = max(4px, R_outer - Padding)`（例：`Mention` `24px` 胶囊内嵌 `20px` 圆形头像、`2px` 边距；`Dialog` `20px` 外圆角 + `12px` 内距 → 内部 `8px`）。
   - 控件体量与 `13px` UI 文本协调（如 `GlassCheckbox` 为 `16/18/22px` + `CAP = 1.14`，且圆形 SDF 半径须严格 `< Math.min(hx, hy) - 0.5`）；相邻可点击控件至少间隔 `8px` 防误触，触控友好场景热区扩展至 `>= 44×44px`。
   - 嵌在中文正文中的 `inline-flex` 药丸必须使用 `vertical-align: middle` + 显式 `box-sizing: border-box`（禁止 `-0.22em` 导致下坠）。
   - 弹性子项加 `min-width: 0`，长文案截断或优雅换行，空态/极值态不撑爆容器。
3. **图标、图片与去噪语义**
   - 图标统一使用矢量 SVG + `stroke="currentColor"`，尺寸阶梯 `14 / 16 / 18 / 20px`；装饰图标必加 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议搭配 `Tooltip`）。
   - 图片声明明确宽高或 `aspect-ratio` 杜绝布局抖动（CLS）；头像统一用 `Avatar` 防破图；暗色模式审视白底图片刺眼度。
   - 高频内联标签（如 `Mention`）默认无描边、去冗余 `@` 前缀，以实心主色（`self` 自己）vs 轻柔淡蓝底（他人）清晰分层；悬浮工具栏（`floating`）的 `scrollEdge` 必须做左右边缘羽化。

---

## 三、深色模式铁律（Dark Mode · 全组件通用）

1. **零硬编码黑白灰**：背景、表面、文字、边框与凹槽一律消费 `--lg-bg` / `--lg-stage` / `--lg-muted` / `--lg-surface` / `--lg-surface-elevated` / `--lg-fg` / `--lg-fg-muted` / `--lg-fg-faint` / `--lg-border` / `--lg-border-strong` / `--lg-well`，同时兼容 `[data-theme="dark"]` 与系统 `prefers-color-scheme: dark`。
2. **明暗分层逻辑**：浅色模式靠柔和阴影拉开层级；深色模式绝非死黑 `#000`，而是靠 **L0 → L3 表面明度递增 + 顶边亮发丝线 `--lg-surface-highlight` + 提亮描边 `--lg-border-strong`** 构建纵深。
3. **玻璃反色与对比度**：透明玻璃宿主必须混入 `@include mixins.glass-tone-ink` 自动响应 `data-glass-tone="light|dark"`；明暗双主题文字与语义色（含 `Display P3` 增强）均须达到 WCAG AA（`>= 4.5:1`），交付前必须切一遍浅色/深色肉眼核对。

---

## 四、交互完整性与 Apple 物理动效法典

**核心准则：交互与视觉一体设计；所有组件（含无玻璃原语）必须具备零延迟反馈、全程可打断与空间连续性，绝不允许无过渡硬切。**

1. **8 类交互态与能动性（Agency）**
   - 逐一覆盖：`default`、`hover`（仅包裹在 `@media (hover: hover) and (pointer: fine)` 防触屏粘滞）、`active`（`pointerdown` `0ms` 即时响应，绝不等 `click` 抬起）、`focus-visible`（统一 `@include mixins.focus-ring`）、`selected / checked / current`、`disabled`（降透明 + `not-allowed` + 禁交互）、`pending`（内置防连点与紧凑态反馈，**禁止改成 `cursor: wait`**）、`invalid / error`（优先行内即时提示）。
   - 键盘 `Tab` / `Enter` / `Space` / `Esc` / 方向键全程可达；破坏性动作优先可撤销 `Toast`，不可逆操作才用 `Alert` / `Dialog` / `GlassSlideToConfirm` 二次确认。
2. **流体物理五大法则与曲线标尺**
   - **零延迟 + 全程可打断**：动画进行中绝不锁死输入，打断/反向时必须从当前屏幕实时值无缝起步并接续速度。
   - **空间对称与原点锚定**：怎么进就怎么出（右进右出、下进下出），浮层 `transform-origin` 锚定触发源并按 `[data-side]` 偏移 `4–6px` 浮现。
   - **手势直觉**：拖拽类控件 1:1 跟随并保留抓取偏移（grab offset）+ `setPointerCapture` + 小阈值防误触 + 边界橡胶筋阻力（`rubberband`）+ 速度动量投射（`projectMomentum`）。
   - **曲线与非对称节奏**：`--lg-ease-out`（按压 `85ms` / 关闭 `145–160ms`）、`--lg-ease-drawer`（浮层/滑块/FLIP `220–260ms`）、`--lg-ease-spring`（松手回弹/勾选弹入 `200–240ms`）；默认使用无过冲临界阻尼，仅带甩动/按压释放的手势赋予轻度弹性；优先仅动画合成层属性（`transform / translate / scale / opacity`）。
3. **液态玻璃 & 基础原语专项动效要求**
   - **液态按钮与浮层**：按钮按压触发 `GLOW` + `LIGHT` + `PULL` + `COHESION`，**纯悬停绝不乱发光**；下拉/菜单/Combobox 须采用 `useGlassPopup`（果冻拉伸与形变，带输入控件配 `interactiveInput: true`），禁止用静态 `<GlassCard>` 淡入降级。
   - **无玻璃原语**：复用 `@include mixins.pressable`；滑动指示器 `ready` 态必须置于 `useLayoutEffect` 局部变量（免疫 React StrictMode 双挂载）并写标准 `transform`/`width`；滚窗分页须先统一 cancel 并测量，再执行 WAAPI FLIP 横滑 + 方向淡入 + 居中白块磁吸回弹；退场使用缩放收拢或 CSS Grid `1fr → 0fr` 折叠；数值更新支持可打断平滑滚数。

---

## 五、无障碍三件套与防眩晕（强制）

1. `@media (prefers-reduced-motion: reduce)`：关闭位移、缩放、回弹、FLIP、滚数与循环跑马灯，降级为 `120–180ms` 纯 `opacity` 交叉渐隐（绝非去掉所有状态反馈）。
2. `@media (prefers-reduced-transparency: reduce)`：玻璃与半透明顶栏提不透明度至近实色，关闭模糊并强化 `1px` 边框。
3. `@media (prefers-contrast: more)`：加深文字与边框对比度、加粗焦点环至 `2.5px`。
4. **前庭安全**：避免全视口持续晃动或 ~0.2Hz 低频摇摆背景；明暗主题切换平滑不刺眼。

---

## 六、API 契约、文档自举与交付门禁

- **受控三件套**：`value / defaultValue / onValueChange`、`open / defaultOpen / onOpenChange`、`checked / defaultChecked / onCheckedChange`。
- **统一状态属性**：`data-open`、`data-pending`、`data-disabled`、`data-invalid`、`data-highlighted`、`data-glass-tone="light|dark"`，禁用 `data-state`。
- **文档站自举（Dogfooding）**：`docs/` 自身导航、切换、卡片、提示与 Toast 优先用本库组件自举；动态舞台使用克制的双向滑动胶囊色块（`ColorPillsBackdrop`）+ `data-glass-live`。
- **交付前必跑**：同步更新 `package.json` exports、`vite.config.ts`、`size-budget.json` 与 `docs/`，并通过 `pnpm typecheck`、`pnpm build`（全量体积门禁）与 `pnpm docs:build`（同步刷新 `llms.txt` / `llms-full.txt`）。
