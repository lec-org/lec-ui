# @lec-space/ui 架构与 Apple HIG / Liquid Glass 设计开发规范

> **受众分流提示**：
> - **如果你是在业务项目中使用 `@lec-space/ui` 构建页面**（消费侧 AI）：请勿通读本文件，直接加载随包提供的消费侧 Skill [skills/lec-ui/SKILL.md](skills/lec-ui/SKILL.md)（完整子路径速查见 [skills/lec-ui/REFERENCE.md](skills/lec-ui/REFERENCE.md)），并结合包根目录 [llms.txt](llms.txt) 检索全部 97 篇组件入口。
> - **如果你正在修改、扩展或验收 `@lec-space/ui` 自身源码**（维护侧 AI）：请严格遵守下文全部规范与 `.agents/skills/` 仓库级三件套 Skill。

本包是 LEC 平台统一 UI 原子组件库，完整遵循 **Apple HIG（Human Interface Guidelines · macOS 基准）** 的**「基础 Foundations」（18 项）**、**「模式 Patterns」（25 项）**、**《数据图表化（Charting data）》与《图表（Charts）》全章**以及官方 **《Adopting Liquid Glass》采用指南（含 HIG Materials & Applying Liquid Glass to Custom Views）**：
- **液态玻璃壳层 `@lec-space/ui/glass`**（`src/glass/`）：共享全页唯一原生 WebGL2 光学引擎的焦点交互与导航壳层。
- **基础无玻璃原语 `@lec-space/ui/primitives`**（`src/primitives/`）：零 WebGL、纯 `*.module.scss` + `@ui-sdk/react` 的内容区与表单原子。
- **数据可视化图表层 `@lec-space/ui/charts`**（`src/charts/`，演进方向）：零 WebGL2、默认高分语义化 SVG 的 Apple HIG 标准图表原子（与 `Gauge`/`Progress`/`Statistic` 单值原语清晰分工）。
- **统一矢量图标集 `@lec-space/ui/icons`**（`src/icons/`）：24×24 SF Symbols 光学对齐矢量图标（零外部依赖、全按需 Tree-shaking），统一收敛全库组件共用图标并对外开放复用。
- **表单方案 `@lec-space/ui/form`**（`src/form/`）：基于 `@tanstack/react-form` 的受控表单与字段桥接。

> **铁律：今后无论是新增、修改还是重构任何组件（不论液态玻璃、无玻璃基础原语还是表单方案），都必须严格遵守本规范，同等保证交互手感、液态玻璃分层克制、视觉表现、深色模式、键盘可达性、交互模式合规与无障碍降级。**
>
> **仓库级三件套 Skill 协同契约（缺一不可）**：
> 1. **规范底座（What）**：[.agents/skills/apple-hig-design/SKILL.md](.agents/skills/apple-hig-design/SKILL.md)（完整 18+25 项映射、Adopting Liquid Glass 工程细则、物理公式与踩坑手册见 [REFERENCE.md](.agents/skills/apple-hig-design/REFERENCE.md)）。
> 2. **开发 / 更新工作流（Build）**：[.agents/skills/ui-component-author/SKILL.md](.agents/skills/ui-component-author/SKILL.md)——**新增、修改或重构任何组件前必须先加载**，固化层级决策、`@ui-sdk` 内核与本库原语复用、样式编码红线与全链路文档注册。
> 3. **UI 与交互验收工作流（Audit）**：[.agents/skills/ui-component-audit/SKILL.md](.agents/skills/ui-component-audit/SKILL.md)——**交付前必须执行**，涵盖静态红线脚本（`audit-component.mjs`）、构建与体积门禁，以及**真实浏览器浅/深色/交互态截图 + 主 Agent 亲自逐张肉眼审图**，绝不允许仅凭“功能跑通 / 无控制台报错”放行。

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
   - `src/glass/` 仅用于悬浮于内容之上的功能交互层（导航、工具栏、Dock、侧栏、焦点按钮、浮层）以及内容层内**交互瞬间才化为玻璃的瞬态微距控件**（`GlassSlider` / `GlassSwitch` / `GlassCheckbox`）；**严禁两层玻璃直接堆叠**，**严禁将 Liquid Glass 用于内容层长正文底板或密集信息列表卡片流**，**同屏高饱和 `tinted` 玻璃按钮不超过 3 个**。
   - `src/primitives/` 严禁引入 WebGL 或滥用 `backdrop-filter`，专注正文阅读清晰度、宽松行高列表、密集表单与复杂表格。
   - **Z 轴空间层级秩序**：严格遵循 `L0 画布 → L2 抬升面 → 悬浮玻璃壳层 → 轻浮层（Popover/Menu/Tooltip） → 阻断模态（Dialog/Alert） → 顶层通知（Toast）`，禁止随意写死高 `z-index` 抢层。
   - **禁止写入业务/管理台组件**（如 `ScheduleCalendar`、`MemberPicker`、`ImportWizard` 等），业务组件须在上层包组合复用。
4. **样式架构（`*.module.scss` + `@layer`，禁用 Tailwind）**
   - Token 与宿主契约放在 `src/styles/` 并纳入 `@layer components, lg.base, lg.components`，确保宿主 `className` 无需 `!important` 即可自然覆盖。
   - 组件样式独立维护在 `<name>.module.scss`，禁止回退到单一巨型全局 CSS。

---

## 二、Liquid Glass 采用与交互规范（Adopting Liquid Glass）

完整对齐 Apple 官方 *Adopting Liquid Glass*、*HIG Materials* 与 *Applying Liquid Glass to Custom Views* 最佳实践：

1. **双变体边界（Regular vs Clear）与去自定义背板**
   - **`Regular`（默认首选）**：自动模糊并调节底层明度以保障可读性，适用于绝大多数工具栏、侧栏、Popover、Alert 与含文字控件。
   - **`Clear`（通透媒体专用）**：**仅用于高饱和照片、视频或画布上方**的沉浸控制层；底层媒体偏亮时，**须在玻璃后方加约 `35%` 暗色压暗层（dimming layer）**保障对比度；绝不用于密集纯文字背景。
   - **移除冗余自定义背景**：导航栏、工具栏、分栏、Sheet 与 Popover 禁止叠加多余的自定义实色/模糊背板，以免遮蔽玻璃采样或破坏 **Scroll Edge** 滚动边缘羽化。
2. **工具栏分组、菜单一致性与隐藏纪律**
   - 按功能将相关工具栏按钮放入**同一共享玻璃胶囊**，不同功能组之间用**固定间距分隔器（Fixed Spacer）**拉开成独立胶囊；**同一共享胶囊内严禁混排纯图标与纯文字**。
   - 所有工具栏图标必须具备无障碍 `aria-label`（桌面建议配 `Tooltip`）；隐藏工具栏项时**隐藏整项容器**（禁止只隐藏内部视图留出玻璃空洞）。
   - 常用菜单项配标准图标；**上下文菜单顶部高频动作必须与条目的滑动快捷操作（Swipe Actions）一致**。
3. **导航拓扑、背景延展与搜索惯例**
   - 清晰隔离最顶层玻璃导航与下方内容层；支持 Tab Bar ⇄ Sidebar 自适应与 Split View 连续流式缩放，审视侧栏/检查器相邻内容安全区；移动端紧凑视口支持 Tab Bar 随向下滚动自动微缩退让。
   - 媒体与 Hero 详情页可用 **Background Extension Effect**（将边缘内容镜像延展并柔和模糊铺于侧栏/检查器下方）营造端到端全出血沉浸体验。
   - 搜索遵循平台一致位置（宽屏工具栏右上角 / 移动端底部工具栏并随软键盘平滑上移）；集成于 Tab Bar 时作为独立语义搜索胶囊置于**尾端（Trailing End）**。
4. **窗口、Sheet、Action Sheet 与列表排印演进**
   - 窗口与分栏支持任意尺寸连续流式重排；**Half Sheet** 四周内缩（inset）透出底层上下文，展开至 **Full Height** 时自动过渡为高不透明表面以聚焦任务，并审视大圆角内边缘留白。
   - **Action Sheet 源锚定**：宽屏/桌面确认操作优先锚定在触发源控件旁内联浮现（`GlassMenu` / `Popover` / `DropdownMenu`），移动端触控窄屏保留底部双卡 `ActionSheet`。
   - 列表、表格与分组表单采用更宽松的行高、内边距与大圆角分组；**Section Header 统一使用 Title Case 首字母大写（告别旧版强制全大写）**。
5. **自定义玻璃合批、双过渡模式与多配置测试**
   - 多个相邻液态玻璃统一纳入唯一 WebGL2 引擎容器合批渲染（对标 `GlassEffectContainer`），支撑形状融合（Blending/Union）与低功耗。
   - 液态玻璃增删/展开遵循两种过渡：**近距融合用 `matchedGeometry`**（触发器→浮层果冻拉丝形变，本库 `useGlassPopup`），**远距浮现用 `materialize`**（伴随光学材质成形）。
   - 仅可交互玻璃开启按压流体响应；所有液态玻璃及自定义配色须在 **浅色 / 深色 × 常规 / 降低透明度 / 减弱动效 / 增强对比度** 全组合下验证。

---

## 三、基础设计规范（Foundations · 视觉、排印、RTL、文案与隐私）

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
   - 图标统一沉淀并复用 `src/icons/`（对外导出 `@lec-space/ui/icons`），采用 24×24 矢量 SVG + `stroke="currentColor"`，尺寸阶梯 `14 / 16 / 18 / 20px`，线宽与相邻字重光学匹配，支持未选中线框 / 选中实心双态；**严禁在各组件中重复手写常见内联 `<svg>`**（仅动态数据图形与特殊路径动画例外）；装饰图标默认 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议搭配 `Tooltip`）。
   - 图片声明明确宽高或 `aspect-ratio` 杜绝 CLS；头像统一用 `Avatar` 防破图；**严禁将关键文案烤死在图片内**；暗色模式审视白底图刺眼度。
   - **品牌克制（Deferential Branding）**：用语义强调色与排印气质传达品牌，不抢夺用户内容注意力；默认文案与示例数据保持中立包容，按钮/导航禁止写死固定宽度以预留多语言文本膨胀空间（30%–100%）。
   - **从右到左（RTL）**：优先使用 CSS 逻辑属性（`margin-inline`、`padding-inline`、`inset-inline`、`border-inline-start`、`text-align: start`）；`dir="rtl"` 下方向性图标/进度条/滑块镜像，时钟、对勾、播放键、数字与代码保持不翻转。
4. **界面文案（Writing）与隐私（Privacy）**
   - **动作导向文案**：操作按钮使用明确动词（如「删除文件」「保存草稿」），禁用模糊的「确定」「是/否」；错误提示讲清「原因 + 解决动作」，不责怪用户、不裸露底层错误码；中文规范全角标点，英文 macOS 标题/按钮用 Title Case、说明句用 Sentence case，按钮末尾不加句号。
   - **隐私红线**：敏感字段默认掩码、配置正确 `autocomplete`、**绝不预填密码**、禁止将敏感值写入 `data-*` 或控制台日志；系统权限仅在用户触发相关功能的上下文中按需申请；采集/共享态须有常驻视觉指示。

---

## 四、颜色与深色模式铁律（Color & Dark Mode · 全组件通用）

1. **零硬编码黑白灰**：背景、表面、文字、边框与凹槽一律消费 `--lg-bg` / `--lg-stage` / `--lg-muted` / `--lg-surface` / `--lg-surface-elevated` / `--lg-fg` / `--lg-fg-muted` / `--lg-fg-faint` / `--lg-border` / `--lg-border-strong` / `--lg-well`，同时兼容 `[data-theme="dark"]` 与系统 `prefers-color-scheme: dark`（**包含无障碍降级媒体查询**），默认尊重系统外观。
2. **明暗分层逻辑**：浅色模式靠柔和阴影拉开层级；深色模式绝非死黑 `#000`，而是靠 **L0 → L3 表面明度递增 + 顶边亮发丝线 `--lg-surface-highlight` + 提亮描边 `--lg-border-strong`** 构建纵深。
3. **玻璃反色、对比度与去单一色依赖**：透明玻璃宿主必须混入 `@include mixins.glass-tone-ink` 自动响应 `data-glass-tone="light|dark"`；明暗双主题（含 `Display P3` 增强）正文字对比度 `>= 4.5:1`，大字/非文本控件边界 `>= 3:1`，增强对比模式下进一步加深；**绝不单靠颜色传达状态或错误，必须配合图标、文字或形状**；交付前须切浅色/深色肉眼核对。

---

## 五、交互完整性与 Apple 物理动效法典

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

## 六、Apple HIG 核心交互模式红线（Patterns）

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
7. **数据图表化与图表规范（Charting Data & Charts · `@lec-space/ui/charts` 强约束）**
   - **克制画图与架构边界**：仅在需要分析趋势、可视化状态变化或跨类对比时用图表（单纯陈列数据改用可搜索排序的 `Table`）；`src/charts/` 属内容区纯净无玻璃层，**严禁创建 WebGL Context（禁抢占玻璃引擎）**，默认采用高分语义化 SVG（超大数据量按需 Canvas2D + 等价无障碍 DOM 映射）。
   - **标记、坐标轴与零基线**：优先条形（Bar）、折线（Line）、点（Point）及清晰组合；有天然上下界（如 `0–100%`）用固定范围，波动大用动态范围；**条形图 Y 轴下界必须从 `0` 开始**（远离零区的折线/散点如心率可用非零动态下界）；刻度必用熟悉数列（`0, 5, 10` 等，禁 `1, 6, 11`）；支持交互读数时减少网格线与淡化刻度视重。
   - **视觉层级、尾缘对齐与连续性**：数据标记为主角，结论型标题/副标题/摘要先行；**优先将 Y 轴与网格标签置于尾缘（Trailing Edge）以保持图表前缘与页面内容齐平**，紧凑视口缩短 Y 轴标签并将长单位上提至标题；同数据集的大小图/多视角必须保持图表类型、颜色、标记与注解**连续一致**；所有刻度与读数必开 `tabular-nums`。
   - **全区交互、键盘导航与多通道变化**：核心结论免交互可见；**交互热区扩展至整个绘图区**支持滑动擦洗吸附最近数据点（避免细小点/柱难以命中）；提供沿逻辑维度（如 X 轴）的可预测键盘导航及超大数据集分桶跳转；数据/坐标变化除克制动画外必须同步 `aria-live="polite"` 播报。
   - **双通道配色与堆叠分隔**：**绝不单靠颜色区分数据系列**（必叠加点形/线型/图案或直接标注），堆叠条形/环图相邻色块间必加 `1–2px` 视觉分隔；适配浅/深色、Display P3 与 `prefers-contrast: more`（图形 `>= 3:1`、文本 `>= 4.5:1`）。
   - **图表深度无障碍（对标 VoiceOver + Audio Graphs）**：提供包含图表类型、坐标含义、上下界与摘要的图表级概述（可选等价数据表/声化）；按图表目的决定标记粒度（单点详查 vs 区段汇总 vs 迷你图单标签）；标记无障碍标签严守 5 准则（**上下文前置、禁主观形容词、禁模糊缩写如 `6/6` / `60m`、描含义不描颜色、全应用先 X 后 Y 轴序一致**）；**纯视觉坐标轴与刻度标签必加 `aria-hidden="true"`**。
   - **全屏、媒体与打印**：全屏平滑进出必可 `Esc` 退出；音视频不自动有声播放；可打印页面（含图表）通过 `@media print` 隐藏玻璃壳层并切高对比白底清晰描边且加 `break-inside: avoid`。

---

## 七、无障碍三件套与防眩晕（强制）

1. `@media (prefers-reduced-motion: reduce)`：关闭位移、缩放、回弹、FLIP、滚数、循环跑马灯与自动播背景动效，降级为 `120–180ms` 纯 `opacity` 交叉渐隐（绝非去掉所有状态反馈）。
2. `@media (prefers-reduced-transparency: reduce)`：玻璃与半透明顶栏提不透明度至近实色，关闭模糊并强化 `1px` 边框（同时适配 `data-theme="dark"` 与 `prefers-color-scheme: dark`）。
3. `@media (prefers-contrast: more)`：加深文字、品牌色与边框对比度、加粗焦点环至 `2.5px`（同时适配 `data-theme="dark"` 与 `prefers-color-scheme: dark`）。
4. **前庭安全**：避免全视口持续晃动或 ~0.2Hz 低频摇摆背景；明暗主题切换平滑不刺眼；200% 浏览器缩放布局不重叠不截断。

---

## 八、API 契约、文档自举与交付门禁

- **受控三件套**：`value / defaultValue / onValueChange`、`open / defaultOpen / onOpenChange`、`checked / defaultChecked / onCheckedChange`。
- **统一状态属性**：`data-open`、`data-pending`、`data-disabled`、`data-invalid`、`data-highlighted`、`data-glass-tone="light|dark"`，禁用 `data-state`。
- **文档站自举（Dogfooding）**：`docs/` 自身导航、切换、卡片、提示与 Toast 优先用本库组件自举；动态舞台使用克制的双向滑动胶囊色块（`ColorPillsBackdrop`）+ `data-glass-live`。
- **交付前必跑**：同步更新 `package.json` exports、`vite.config.ts`、`size-budget.json` 与 `docs/`，并严格执行 [.agents/skills/ui-component-audit/SKILL.md](.agents/skills/ui-component-audit/SKILL.md) 四道闸门：静态红线脚本、全量 `pnpm typecheck` / `pnpm build` / `pnpm docs:build`（同步刷新 `llms.txt` / `llms-full.txt`）、真实浏览器浅/深色/交互态截图并**由主 Agent 亲自逐张审图**，任何 P0/P1 视觉与交互缺陷修复后须二次截图复验。
