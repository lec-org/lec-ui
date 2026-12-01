# @lec-space/ui 架构与 Apple HIG 设计开发规范

本包是 LEC 平台统一 UI 原子组件库，完整遵循 **Apple HIG（Human Interface Guidelines，苹果官方《人机界面指南》· macOS 基准）** 的**「基础 Foundations」（18 项）**与**「模式 Patterns」（25 项）**双层设计系统：
- **液态玻璃壳层 `@lec-space/ui/glass`**（`src/glass/`）：共享全页唯一原生 WebGL2 光学引擎的焦点交互与导航壳层。
- **基础无玻璃原语 `@lec-space/ui/primitives`**（`src/primitives/`）：零 WebGL、纯 `*.module.scss` + `@ui-sdk/react` 的内容区与表单原子。
- **表单方案 `@lec-space/ui/form`**（`src/form/`）：基于 `@tanstack/react-form` 的受控表单与字段桥接。

> **铁律：今后无论是新增、修改还是重构任何组件（不论液态玻璃、无玻璃基础原语还是表单方案），都必须严格遵守本规范，同等保证交互手感、视觉表现、深色模式、键盘可达性、交互模式合规与无障碍降级。**
> 配套仓库级 Skill 位于 [.agents/skills/apple-hig-design/SKILL.md](.agents/skills/apple-hig-design/SKILL.md)（完整 18+25 项映射、参数公式与踩坑手册见 [REFERENCE.md](.agents/skills/apple-hig-design/REFERENCE.md)）。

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
   - `src/glass/` 仅用于悬浮导航、工具栏、Dock、侧栏、关键触发器与微距控件；**严禁将两层浅色半透明玻璃直接堆叠**，**严禁将 Liquid Glass 用于长正文底板或密集信息列表卡片流**，**同屏高饱和 `tinted` 有色玻璃按钮不超过 3 个**。
   - `src/primitives/` 严禁引入 WebGL 或滥用 `backdrop-filter`，专注正文阅读清晰度、密集表单与复杂表格。
   - **Z 轴空间层级秩序**：严格遵循 `L0 画布 → L2 抬升面 → 悬浮玻璃壳层 → 轻浮层（Popover/Menu/Tooltip） → 阻断模态（Dialog/Alert） → 顶层通知（Toast）`，禁止随意写死高 `z-index` 抢层。
   - **禁止写入业务/管理台组件**（如 `ScheduleCalendar`、`MemberPicker`、`ImportWizard` 等），业务组件须在上层包组合复用。
4. **样式架构（`*.module.scss` + `@layer`，禁用 Tailwind）**
   - Token 与宿主契约放在 `src/styles/` 并纳入 `@layer components, lg.base, lg.components`，确保宿主 `className` 无需 `!important` 即可自然覆盖。
   - 组件样式独立维护在 `<name>.module.scss`，禁止回退到单一巨型全局 CSS。

---

## 二、基础设计规范（Foundations · 视觉、排印、RTL、文案与隐私）

1. **光学排印、间距与布局节奏**
   - 严格复用语义字阶（`--lg-text-micro` `11px` 底线 ~ `--lg-text-title` `22px`、`rem` 基准以尊重浏览器字号缩放）与 **8px 基准间距栅格**（`4px` 微距补位）；字重克制（`400/500/600`，避免小字用 Thin/Ultralight）。
   - **字距与行高随字号反向联动**：大标题紧字距紧行高（`-0.03em ~ -0.02em`, `1.12~1.25`），正文零字距舒适行高（`0`, `1.5~1.55`），11–12px 微字加微正字距（`+0.01em ~ +0.02em`）防粘连；正文阅读行宽控在 `55–75ch`。
   - 所有动态数字、页码、统计指标、计时与表格数值列必须开启 `font-variant-numeric: tabular-nums` 防止数字跳动。
   - **分组与渐进披露**：优先以留白和背景面建立层级，克制使用分割线；高频主路径外露，低频选项收进菜单或折叠区；兼容安全区 `env(safe-area-inset-*)` 与分屏窄视口。
2. **同心圆角、尺寸与中文混排**
   - 嵌套圆角满足 `R_inner = max(4px, R_outer - Padding)`（例：`Mention` `24px` 胶囊内嵌 `20px` 圆形头像、`2px` 边距；`Dialog` `20px` 外圆角 + `12px` 内距 → 内部 `8px`）。
   - 全局输入高度统一 macOS 阶梯 `sm: 26px / md: 32px / lg: 38px`；`GlassCheckbox` 为 `16/18/22px` + `CAP = 1.14`（圆形 SDF 半径须 `< Math.min(hx, hy) - 0.5`）；相邻可点击控件间隔 `>= 8px`，触控友好场景热区扩展至 `>= 44×44px`。
   - 嵌在中文正文中的 `inline-flex` 药丸必须使用 `vertical-align: middle` + 显式 `box-sizing: border-box`（禁止 `-0.22em` 导致下坠）。
   - 弹性子项加 `min-width: 0`，长文案截断配 `Tooltip` 或完整查看途径，空态/极值态不撑爆容器。
3. **图标、图像、品牌克制与 RTL / 包容性**
   - 图标统一使用矢量 SVG + `stroke="currentColor"`，尺寸阶梯 `14 / 16 / 18 / 20px`，线宽与相邻字重光学匹配，支持未选中线框 / 选中实心双态；装饰图标必加 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议搭配 `Tooltip`）。
   - 图片声明明确宽高或 `aspect-ratio` 杜绝 CLS；头像统一用 `Avatar` 防破图；**严禁将关键文案烤死在图片内**；暗色模式审视白底图刺眼度。
   - **品牌克制（Deferential Branding）**：用语义强调色与排印气质传达品牌，不抢夺用户内容注意力；默认文案与示例数据保持中立包容，按钮/导航禁止写死固定宽度以预留多语言文本膨胀空间（30%–100%）。
   - **从右到左（RTL）**：优先使用 CSS 逻辑属性（`margin-inline`、`padding-inline`、`inset-inline`、`border-inline-start`、`text-align: start`）；`dir="rtl"` 下方向性图标/进度条/滑块镜像，时钟、对勾、播放键、数字与代码保持不翻转。
4. **界面文案（Writing）与隐私（Privacy）**
   - **动作导向文案**：操作按钮使用明确动词（如「删除文件」「保存草稿」），禁用模糊的「确定」「是/否」；错误提示讲清「原因 + 解决动作」，不责怪用户、不裸露底层错误码；中文规范全角标点，英文 macOS 标题/按钮用 Title Case、说明句用 Sentence case，按钮末尾不加句号。
   - **隐私红线**：敏感字段默认掩码、配置正确 `autocomplete`、**绝不预填密码**、禁止将敏感值写入 `data-*` 或控制台日志；系统权限仅在用户触发相关功能的上下文中按需申请；采集/共享态须有常驻视觉指示。

---

## 三、颜色与深色模式铁律（Color & Dark Mode · 全组件通用）

1. **零硬编码黑白灰**：背景、表面、文字、边框与凹槽一律消费 `--lg-bg` / `--lg-stage` / `--lg-muted` / `--lg-surface` / `--lg-surface-elevated` / `--lg-fg` / `--lg-fg-muted` / `--lg-fg-faint` / `--lg-border` / `--lg-border-strong` / `--lg-well`，同时兼容 `[data-theme="dark"]` 与系统 `prefers-color-scheme: dark`（**包含无障碍降级媒体查询**），默认尊重系统外观。
2. **明暗分层逻辑**：浅色模式靠柔和阴影拉开层级；深色模式绝非死黑 `#000`，而是靠 **L0 → L3 表面明度递增 + 顶边亮发丝线 `--lg-surface-highlight` + 提亮描边 `--lg-border-strong`** 构建纵深。
3. **玻璃反色、对比度与去单一色依赖**：透明玻璃宿主必须混入 `@include mixins.glass-tone-ink` 自动响应 `data-glass-tone="light|dark"`；明暗双主题（含 `Display P3` 增强）正文字对比度 `>= 4.5:1`，大字/非文本控件边界 `>= 3:1`，增强对比模式下进一步加深；**绝不单靠颜色传达状态或错误，必须配合图标、文字或形状**；交付前须切浅色/深色肉眼核对。

---

## 四、交互完整性与 Apple 物理动效法典

**核心准则：交互与视觉一体设计；所有组件（含无玻璃原语）必须具备零延迟视觉触感、全程可打断与空间连续性，绝不允许无过渡硬切或因动画阻塞操作。**

1. **8 类交互态与能动性（Agency）**
   - 逐一覆盖：`default`、`hover`（仅包裹在 `@media (hover: hover) and (pointer: fine)` 防触屏粘滞）、`active`（`pointerdown` `0ms` 即时响应，绝不等 `click` 抬起）、`focus-visible`（统一 `@include mixins.focus-ring`）、`selected / checked / current`、`disabled`（降透明 + `not-allowed` + 禁交互）、`pending`（内置防连点与紧凑态反馈，**禁止改成 `cursor: wait`**）、`invalid / error`（优先行内提示）。
   - 键盘 `Tab` / `Enter` / `Space` / `Esc` / 方向键全程可达。
2. **流体物理五大法则与统一曲线标尺**
   - **零延迟 + 全程可打断**：动画进行中绝不锁死输入，打断/反向时从当前屏幕实时值无缝起步并接续速度；高频重复操作短促克制。
   - **空间对称与原点锚定**：怎么进就怎么出（右进右出、下进下出），浮层 `transform-origin` 锚定触发源并按 `[data-side]` 偏移 `4–6px` 浮现。
   - **手势直觉**：拖拽控件 1:1 跟随并保留抓取偏移（`grabOffset`）+ `setPointerCapture` + 小阈值防误触 + 边界橡胶筋阻力（`rubberband`）+ 速度动量投射（`projectMomentum`）。
   - **统一曲线与非对称节奏**：`--lg-ease-out`（按压 `85ms` / 轻退场 `145–160ms`）、`--lg-ease-drawer`（浮层/滑块/FLIP `220–260ms`，抽屉/堆栈 `260–360ms`）、`--lg-ease-spring`（松手回弹/勾选弹入 `200–240ms`）；默认临界阻尼（`damping: 1.0`），仅带甩动/拖拽初速度的手势释放赋予轻度弹性（`damping: ~0.8`）；优先仅动画合成层属性（`transform / translate / scale / opacity`）。
3. **液态玻璃 & 基础原语专项动效要求**
   - **液态按钮与浮层**：按钮按压触发 `GLOW` + `LIGHT` + `PULL` + `COHESION`，**纯悬停绝不乱发光**；下拉/菜单/Combobox 须采用 `useGlassPopup`（带输入控件配 `interactiveInput: true`），禁止用静态 `<GlassCard>` 淡入降级。
   - **无玻璃原语**：复用 `@include mixins.pressable`（桌面视觉触感替代）；滑动指示器 `ready` 态置于 `useLayoutEffect` 局部变量（免疫 React StrictMode 双挂载）并写标准 `transform`/`width`；滚窗分页先 cancel 并测量再做 WAAPI FLIP 横滑 + 方向淡入 + 磁吸回弹；退场用缩放收拢或 CSS Grid `1fr → 0fr` 折叠；数值更新支持可打断平滑滚数。

---

## 五、Apple HIG 核心交互模式红线（Patterns）

1. **反馈分级与通知（Feedback & Managing Notifications）**
   - 按严重度四级匹配：L1 原地状态微反馈 → L2 非阻断 `Toast` / `GlassToast`（简短文案、悬停暂停自动关闭、限频合并，绝不用弹窗打断无害成功提示）→ L3 行内持久 `Callout` → L4 阻断 `Alert` / `Dialog`；配合 `aria-live="polite|assertive"` 播报。
2. **模态化（Modality）**
   - 克制使用模态；**严禁模态叠模态**；必须提供清晰退出路径（动作动词 + 取消 + `Esc` + 焦点回还触发器），未保存草稿关闭前确认防丢；桌面宽屏优先用非阻断 `Drawer` / `Popover` 保留上下文。
3. **数据输入与设置（Entering Data & Settings）**
   - 离散选项优先选择器而非手输；**绝不用 `placeholder` 替代 `FieldLabel`**；不在首字符输入时过早报错（失焦/提交校验，修正时即时清除）；桌面设置按主题分组、常规开关即时生效无需额外保存按钮。
4. **加载与启动（Loading & Launching）**
   - 优先结构化占位（骨架屏/缓存数据）拒白屏；明确区分确定进度与不确定进度；`< 300ms` 瞬时请求延迟显示加载器防闪烁；局部加载不锁整页，长任务可取消；拒绝纯品牌开屏页阻塞首屏。
5. **撤销重做、搜索与拖放（Undo/Redo, Searching & Drag and Drop）**
   - **能撤销就不弹窗**：可逆删除/归档直接执行并给带「撤销」的 `Toast` + 支持 `⌘Z` / `⇧⌘Z`；仅不可逆高危操作走 `Alert` / `GlassSlideToConfirm`。
   - **搜索**：统一入口（`GlassSearch` + `⌘K` / `⌘F`）、实时过滤/作用域/清除与 `Esc` 退出，空结果给操作建议。
   - **拖放**：清晰呈现提起/悬停落点/落位三态，区分移动与复制，且**必须提供键盘或菜单替代路径**。
6. **帮助、引导、文件、多任务、协作与场景模式**
   - **帮助与引导**：界面自解释优先；帮助按 `Field description → Tooltip → Popover` 分层；引导简短可跳过、优先情境微提示，严禁强制教程墙。
   - **文件、多任务与协作**：自动保存优先，上传展示单文件进度与取消；分屏/窄屏弹性适配，切换视图保留滚动与草稿，尊重 `⌘+Click`；共享权限清晰、`Mention`/`Avatar` 区分本人与他人。
   - **图表、全屏、媒体与打印**：图表色盲友好 + `tabular-nums` + 文本摘要；全屏平滑进出必可 `Esc` 退出；音视频不自动有声播放；可打印页面通过 `@media print` 隐藏玻璃壳层并切高对比白底。

---

## 六、无障碍三件套与防眩晕（强制）

1. `@media (prefers-reduced-motion: reduce)`：关闭位移、缩放、回弹、FLIP、滚数、循环跑马灯与自动播背景动效，降级为 `120–180ms` 纯 `opacity` 交叉渐隐（绝非去掉所有状态反馈）。
2. `@media (prefers-reduced-transparency: reduce)`：玻璃与半透明顶栏提不透明度至近实色，关闭模糊并强化 `1px` 边框（同时适配 `data-theme="dark"` 与 `prefers-color-scheme: dark`）。
3. `@media (prefers-contrast: more)`：加深文字、品牌色与边框对比度、加粗焦点环至 `2.5px`（同时适配 `data-theme="dark"` 与 `prefers-color-scheme: dark`）。
4. **前庭安全**：避免全视口持续晃动或 ~0.2Hz 低频摇摆背景；明暗主题切换平滑不刺眼；200% 浏览器缩放布局不重叠不截断。

---

## 七、API 契约、文档自举与交付门禁

- **受控三件套**：`value / defaultValue / onValueChange`、`open / defaultOpen / onOpenChange`、`checked / defaultChecked / onCheckedChange`。
- **统一状态属性**：`data-open`、`data-pending`、`data-disabled`、`data-invalid`、`data-highlighted`、`data-glass-tone="light|dark"`，禁用 `data-state`。
- **文档站自举（Dogfooding）**：`docs/` 自身导航、切换、卡片、提示与 Toast 优先用本库组件自举；动态舞台使用克制的双向滑动胶囊色块（`ColorPillsBackdrop`）+ `data-glass-live`。
- **交付前必跑**：同步更新 `package.json` exports、`vite.config.ts`、`size-budget.json` 与 `docs/`，并通过 `pnpm typecheck`、`pnpm build`（全量体积门禁）与 `pnpm docs:build`（同步刷新 `llms.txt` / `llms-full.txt`）；UI/样式/动效修改须在真实浏览器完成深浅色截图验收。
