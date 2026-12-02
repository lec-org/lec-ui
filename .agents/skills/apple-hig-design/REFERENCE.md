# Apple HIG、数据图表化与 Adopting Liquid Glass 工程参考手册（@lec-space/ui）

本文档系统沉淀本库对标 Apple 官方《人机界面指南》（Human Interface Guidelines · macOS 基准）**「基础 Foundations」（18 项）**、**「模式 Patterns」（25 项）**、**《数据图表化（Charting data）》与《图表（Charts）》全章**以及 **《Adopting Liquid Glass》采用指南（含 HIG Materials & Applying Liquid Glass to Custom Views）**的完整设计红线、工程参数、组件映射、代码范式与避坑指南。

---

## 1. Apple 八大设计原则 → 组件决策准绳

1. **Purpose 目标感**：明确不做什么——本包只做纯净双层原子与表单方案，绝不混入业务复合组件。
2. **Agency 能动性**：让用户掌控节奏与可撤销性——可逆操作直接执行并配可撤销 `Toast` / `⌘Z`，真正不可逆动作才用 `Alert` / `Dialog` / `GlassSlideToConfirm`；异步按钮内置防连点。
3. **Responsibility 责任感**：默认内置无障碍三件套、WCAG 对比度、隐私保护、包容性文案与前庭安全。
4. **Familiarity 熟悉感**：遵循 macOS 惯例（`⌘K` 检索、`⌘Z`/`⇧⌘Z` 撤销重做、`Esc` 关浮层、方向键游走、视觉一致则行为一致）。
5. **Flexibility 灵活性**：兼容键鼠/触控板/触屏三模态、浏览器字号缩放（Dynamic Type）、多窗口分屏与 RTL 书写方向。
6. **Simplicity 简洁（非空洞极简）**：渐进披露，突出高频主路径，次级动作收进菜单；用留白、层级与对比代替密集分割线。
7. **Craft 匠心**：同心圆角、光学字距、精准对齐、零延迟视觉触感与 0% 静止功耗经得起逐帧审视。
8. **Delight 愉悦感**：前七条全部做对后的自然产物——液态拉断、磁吸落位与物理弹簧皆与用户手势因果绑定，拒绝无意义装饰晃动。

---

## 2. 「基础 Foundations」全 18 项工程落地图谱

| # | HIG「基础」条目 | 适用性 | 本库核心规范与落地红线 |
| --- | --- | --- | --- |
| 1 | **无障碍 Accessibility** | 核心必选 | 三件套媒体查询（`reduced-motion` / `reduced-transparency` / `contrast: more`）+ 键盘全可达 + 焦点回还 + **绝不单靠颜色传达信息**（配图标/文字/形状）+ `aria-live` 礼貌/紧急播报 + 200% 字号缩放不截断不重叠 |
| 2 | **App 图标 App icons** | 宿主边界 | 属应用级资产，组件库不内置 App Icon；宿主 Favicon/应用徽标须保持超椭圆几何一致，并适配浅色/深色/着霜背景 |
| 3 | **品牌 Branding** | 核心必选 | **克制融入、内容优先（Deferential Branding）**：通过 `--lg-brand` 语义强调色与排印气质传达品牌，严禁在工具栏/内容区堆砌 Logo 或大面积铺满品牌色 |
| 4 | **颜色 Color** | 核心必选 | 全量语义 Token + Display P3 广色域增强；正文字 `>= 4.5:1`（AA），大字/非文本控件边界 `>= 3:1`，`prefers-contrast: more` 朝 `7:1` 增强；语义色含义全局唯一（蓝=主动作/聚焦、红=危险、绿=成功、琥珀=警告），不作无意义装饰 |
| 5 | **深色模式 Dark Mode** | 核心必选 | L0→L3 明度递增（非死黑 `#000`）+ 顶边亮发丝线 `--lg-surface-highlight` + 提亮描边；**默认尊重系统外观**（支持 `prefers-color-scheme` 与显式 `data-theme` 同步）；透明玻璃混入 `@include mixins.glass-tone-ink`；暗色下避免刺眼纯白块与未降亮白底图 |
| 6 | **图标 Icons** | 核心必选 | 统一收敛于 `src/icons/`（对外导出 `@lec-space/ui/icons`，32 组 24×24 零依赖图标），**严禁在各组件内重复手写常见内联 `<svg>`**；`stroke="currentColor"`，阶梯 `14 / 16 / 18 / 20px`，线宽与相邻字重协调；支持未选中线框 / 选中实心双态；装饰图标默认 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议带 `Tooltip`）；高歧义操作优先配文字标签 |
| 7 | **图像 Images** | 核心必选 | 提供 `@2x` 高分资源（WebP/AVIF），声明明确宽高或 `aspect-ratio` 杜绝 CLS；头像统一用 `Avatar` 防破图；**严禁将关键文本烤死在图片内**（不可缩放/本地化/VoiceOver 读取）；暗色模式审视白底图刺眼度 |
| 8 | **沉浸式体验 Immersive experiences** | 桌面映射 | 原篇侧重 visionOS；桌面 Web 映射为**阅读/画布/媒体沉浸模式**：自动淡出外围工具栏与 chrome，指针移入边缘或按键即时唤出，支持 `Esc` 无障碍退出 |
| 9 | **包容性 Inclusion** | 核心必选 | 中立、友善、无文化/性别偏见的默认文案与示例数据；**预留多语言文本膨胀空间（30%–100%）**，禁止给按钮/Tab 写死固定像素宽度；避免依赖特定文化手势或单一色义 |
| 10 | **布局 Layout** | 核心必选 | macOS 三栏拓扑（Sidebar + Content + 可选 Inspector）+ 顶部悬浮 Toolbar + Scroll Edge 羽化；`8px` 基准栅格（`4px` 微距）；同心圆角 `R_inner = max(4px, R_outer - Padding)`；**留白分组优先于分割线**；**渐进披露**；正文阅读宽度控在 `55–75ch`；兼容安全区 `env(safe-area-inset-*)` 与分屏窄视口 |
| 11 | **材质 Materials** | 核心必选 | 严格双层：**Liquid Glass（`src/glass/`，悬浮功能/导航控制层）** vs **Solid 纯净表面（`src/primitives/`，内容/表单/表格层）**；**严禁玻璃叠玻璃**；严禁把 Liquid Glass 铺满正文底板或列表卡片流；同屏高饱和 `tinted` 按钮 `<= 3` |
| 12 | **动态效果 Motion** | 核心必选 | 零延迟响应 + 全程可打断（**绝不因动画阻塞操作**）+ 空间对称与原点锚定 + 橡胶筋与动量投射 + 仅合成层属性；高频重复动作短促克制；前庭安全禁全屏低频摇摆 |
| 13 | **隐私 Privacy** | 核心必选 | 敏感输入（密码/密钥）默认掩码、正确标注 `autocomplete`、**绝不预填密码**、禁止写入 `data-*`/日志；系统权限（通知/剪贴板/麦克风等）须**在用户触发功能的上下文中按需申请**；媒体采集/共享态必须常驻清晰指示 |
| 14 | **从右到左 Right to left** | 核心必选 | 样式优先使用 **CSS 逻辑属性**（`margin-inline`/`padding-inline`/`inset-inline`/`border-inline-start`/`text-align: start`）；`dir="rtl"` 下方向性图标/箭头/进度条/滑块镜像翻转；**时钟、对勾、媒体播放键、数字、电话号、代码块、品牌 Logo 保持不翻转** |
| 15 | **SF 符号 SF Symbols** | Web 对齐 | Web 虽不依赖系统 SF 字体，但遵循其光学体系：SVG 视图框与基线同文本光学对齐；线宽随字重同步（Regular `1.5px` / Semibold `1.75–2px`）；支持单色 `currentColor` 与语义层级着色；兼顾 RTL 方向变体 |
| 16 | **空间布局 Spatial layout** | 桌面映射 | 原篇为 visionOS 3D 空间；Web 桌面端映射为严格 **Z 轴层级秩序**：`L0 画布 → L2 内容卡片 → 悬浮玻璃壳层 → 轻浮层（Popover/Menu/Tooltip） → 阻断模态（Dialog/Alert） → 顶层通知（Toast）`，禁止随意 `z-index: 9999` 抢层 |
| 17 | **字体排印 Typography** | 核心必选 | `rem` 基准响应浏览器缩放；字距与行高随字号反向联动；最小可读字号底线 `11px`（常规正文 `13–15px`）；字重克制（`400/500/600`，避免小字用 Thin/Ultralight）；动态数字与表列强制 `tabular-nums`；截断文案配 `Tooltip` 或完整查看路径 |
| 18 | **编写 Writing** | 核心必选 | **动作导向动词按钮**（用「删除文件」「保存草稿」，禁用模糊「确定/是/否」）；标题短小可扫视；建设性错误文案（**讲清原因 + 给出修复动作**，绝不责怪用户、不裸露错误码）；中文规范全角标点，英文 macOS 标题/按钮用 Title Case、说明句用 Sentence case，按钮末尾不加句号 |

---

## 3. 「模式 Patterns」全 25 项分类与落地规范

### A 类 · 核心高频模式（14 项 · 组件库直接承载与强约束）

| # | HIG「模式」 | 核心设计红线（必须遵守） | 本库对应组件 / 缺口 |
| --- | --- | --- | --- |
| 1 | **数据输入 Entering data** | ① 能自动推断或给合理默认值的绝不让手输；② 离散选项优先用 `Select` / `SegmentedControl` / `Radio` / `DatePicker` 而非自由文本；③ **绝不用 `placeholder` 替代 `FieldLabel`**（聚焦输入后提示消失会丢上下文）；④ 敏感字段用 `PasswordInput` 且绝不预填；⑤ **校验时机**：不在用户刚开始输入时过早红字报错（优先失焦或提交后校验，修改中即时清除错误）；⑥ 支持回车提交、Tab 流畅切换与一键清除 | `Input` / `OTPInput` / `NumberInput` / `PasswordInput` / `DatePicker` / `Select` / `Combobox` / `Field` / `@lec-space/ui/form`（已覆盖） |
| 2 | **反馈 Feedback** | ① **四级反馈按严重度严格分层**：L1 原地微反馈（按钮/开关即时态）→ L2 非阻断轻量通知（`Toast`/`GlassToast`）→ L3 行内持久提示（`Callout`）→ L4 阻断确认（`Alert`/`Dialog`）；② 禁止用弹窗打断无害成功提示；③ **多通道传达**：视觉 + 明确文案 + `aria-live`（常规状态 `polite`，紧急错误 `assertive`），绝不单靠颜色 | `Toast` / `GlassToast` / `Callout` / `Alert` / `Badge` / `GlassActionButton` / `GlassSlideToConfirm`（已覆盖） |
| 3 | **加载 Loading** | ① **快显结构拒白屏**：优先展示骨架占位或已缓存内容，渐进渲染；② **确定进度 vs 不确定进度**：已知百分比/步骤用确定态 `Progress`，未知时长用不确定态指示器；③ **防闪烁阈值**：预计 `< 300ms` 完成的瞬时请求延迟显示加载态；④ **局部非阻断**：局部刷新绝不锁死整页，允许浏览其他区域或取消耗时任务，超长等待附状态文案 | `Progress` / `Skeleton` / `SkeletonGroup` + 按钮 `pending`（已覆盖） |
| 4 | **模态化 Modality** | ① 模态打断上下文，**克制使用**，仅用于关键确认、独立聚焦子任务或防数据丢失；② **退出路径明确**：清晰「取消 / 动作动词」按钮 + `Esc` 关闭 + 焦点精准回还触发器；③ **严禁模态叠模态**（Dialog 内再弹 Dialog，改用步骤切换或轻 Popover）；④ 未保存草稿关闭前提示防丢失；⑤ 桌面宽屏优先用非阻断 `Drawer` / `Popover` 保留背景参照 | `Dialog` / `Alert` / `Drawer` / `Popover`（已覆盖） |
| 5 | **搜索 Searching** | ① 固定可预期的检索位置（顶栏 `GlassSearch` + 全局 `⌘K` / `⌘F` 快捷键）；② 支持输入即过滤、最近搜索、作用域筛选（Scope / Tag）与一键清空；③ `Esc` 清空并退出焦点；④ **无结果空态必给建议**（检查拼写、放宽筛选或快捷新建），不能只留空白 | `GlassSearch` / `CommandPalette` / `Combobox` / `GlassCombobox` / `Empty`（已覆盖） |
| 6 | **设置 Settings** | ① 按逻辑主题分区（`GroupBox` / 侧栏分节），高频开关置顶；② **桌面即时生效优先**：偏好切换通常立即生效并落盘（无需底部「保存」按钮），仅高成本批处理配置才提供显式「保存/还原」；③ 每项复杂开关配简短副标题说明影响；④ 外观/语言优先提供「跟随系统」 | `GroupBox` / `Switch` / `GlassSwitch` / `SegmentedControl` / `Radio` / `Select`（已覆盖） |
| 7 | **撤销和重做 Undo and redo** | ① **能撤销就不弹窗**：删除/归档/批量修改等可逆动作直接执行，立即弹出带明确对象与「撤销」按钮的 `Toast`（如「已删除“设计稿” · 撤销」），真正不可逆高危操作才用 `Alert` 或 `GlassSlideToConfirm`；② 桌面支持 `⌘Z` 撤销与 `⇧⌘Z` 重做；③ 区分输入框文本撤销与业务对象撤销栈 | `useUndo` / `Toast`（支持 action 按钮）/ `GlassSlideToConfirm` / `Alert`（已覆盖） |
| 8 | **拖放 Drag and drop** | ① 三阶段视觉契约：**提起态**（微抬/阴影/半透预览）→ **目标悬停态**（清晰高亮投放区或插入指示线，非法目标显式拒绝态）→ **落位态**（弹簧归位或回弹取消）；② 清晰区分「同容器移动」与「跨容器复制」；③ **无障碍铁律**：任何拖放必须具备键盘/菜单替代路径（如文件选择按钮、上移/下移菜单项） | `FileInput`（已有拖拽上传）；列表/卡片通用排序按需扩展 |
| 9 | **文件管理 File management** | ① 自动保存优先，清晰显示保存/同步状态；② 上传/导出展示文件名、体积、格式限制提示、单文件进度与取消/重试；③ 删除文件走撤销/回收站或明确后果的二次确认；④ 空目录用 `Empty` 提供直接新建或拖入引导 | `FileInput` / `Tree` / `Breadcrumb` / `Progress` / `Empty` / `Alert`（已覆盖） |
| 10 | **管理通知 Managing notifications** | ① 按紧急度分级（静默红点 `Badge` → 自动收起 `Toast` → 需人工确认的持久 `Callout`）；② 同类高频通知做聚合或限频，避免弹窗轰炸；③ `Toast` 只承载简短消息与最多 1 个轻动作，**指针悬停时暂停自动计时**并支持手动关闭；④ 绝不在冷启动向用户索要系统通知权限 | `Toast` / `GlassToast` / `Badge` / `Callout`（已覆盖） |
| 11 | **提供帮助 Offering help** | ① **界面自解释优于写说明书**；② 帮助按层级就地呈现：字段 `description`（常驻轻说明）→ 图标 `Tooltip`（简短释义 + 快捷键键帽）→ 按需点击的 `Popover` 帮助卡；③ `Tooltip` 不承载可交互按钮或长段落 | `Tooltip` / `Popover` / `Tip` / `Field` / `Callout`（已覆盖） |
| 12 | **用户引导 Onboarding** | ① 让用户尽快进入真实工作区，**严禁冗长多页强制引导墙**；② 引导必须简短、可跳过、可交互，跳过后不再反复强弹；③ **优先采用情境微提示（Contextual Tip，对标 Apple TipKit）**，首次触达功能时轻柔提示一次；④ 登录与系统权限延后到使用相关功能时按需触发 | `Tip` / `Carousel` / `Popover` / `Empty` / `Callout`（已覆盖） |
| 13 | **多任务处理 Multitasking** | ① 窗口缩放弹性适配（半屏/窄分屏/宽屏无横向溢出与重叠）；② `Sidebar` / `Content` / `Inspector` 独立滚动，窄屏自动折叠或转为 `Drawer`；③ 切换标签或面板时保留用户滚动位置与未提交草稿；④ 导航链接尊重 `⌘+Click` / 中键新标签打开 | `SplitView` / `ScrollArea` / `GlassSidebar` / `GlassToolbar` / `Drawer` / `Tabs` / `GlassTabs`（已覆盖） |
| 14 | **协作和共享 Collaboration and sharing** | ① 共享入口清晰明了，权限档位（仅查看/可编辑/公开链接）直白无歧义，复制链接给即时轻反馈；② 协作者用 `Avatar` + `Mention` / `GlassMention` 明确区分「自己（实心主色）」与「他人（柔淡底色）」；③ 在线与编辑状态克制呈现，不遮挡核心内容 | `Avatar` / `Mention` / `GlassMention` / `Popover`（已覆盖） |

### B 类 · 场景化 Web 桌面模式（8 项 · 业务页面落地准绳）

- **15. 数据图表化（Charting data）**：对应 `@lec-space/ui/charts` 核心体系——详见下方 **「第 6 章 · Apple HIG《数据图表化》与《图表》全章工程规范」**（涵盖用途决策、解剖结构与标记选型、零基线与熟悉刻度、尾缘坐标对齐、全绘图区热区与键盘导航、双通道色盲友好配色、堆叠视觉分隔，以及三层深度无障碍与 5 条标签写作硬准则）。
- **16. 全屏显示（Going full screen）**：进入/退出平滑过渡且永远支持 `Esc` 退出；沉浸浏览时自动淡出工具栏，指针靠近边缘唤出；尊重安全区与视口尺寸突变。
- **17. 启动（Launching）**：禁止静态纯品牌开屏页阻塞首屏；首屏骨架与真实界面拓扑同构，尽快恢复上次工作上下文并进入可交互态。
- **18. 管理账户（Managing accounts）**：优先延迟登录（允许先浏览体验）；严格配置标准 `autocomplete`（`username`、`current-password`、`new-password`、`one-time-code`、`webauthn`）兼容密码管理器与 Passkey；最小化必填项；账号注销与权限变更走高安全确认。
- **19–20. 播放音频 / 播放视频（Playing audio / video）**：禁止未经用户交互的有声自动播放；提供完整键盘可达控制（空格播放/暂停、方向键快进与音量、静音、字幕、全屏）；播放中自动收起控件浮层；遵守 `prefers-reduced-motion`（不强播无控制背景动效视频）。
- **21. 打印（Printing）**：在可打印页面通过 `@media print` 隐藏液态玻璃导航壳层/侧栏/浮层/按钮，切换为高对比白底黑字排版，对卡片与表格行加 `break-inside: avoid` 防止跨页腰斩。
- **22. 评分和评论（Ratings and reviews）**：严禁冷启动、报错后或任务中途弹评分窗；仅在用户完成正向关键里程碑后克制触发，并记住用户拒绝选择不反复骚扰（对应原语：`Rating`）。

### C 类 · 原生硬件 / 垂类模式（3 项 · 明确边界）

- **23. 提供触感反馈（Playing haptics）**：Web 桌面端无 Taptic Engine；通过 **0ms 按压微压缩（`@mixin pressable`）、物理弹簧落位与光学脉动** 构成「视觉触感（Visual Haptics）」替代；移动端勿滥用 `navigator.vibrate`。
- **24. 直播观看 App（Live-viewing apps）**：流媒体直播垂类场景；若业务涉及实时流，遵循「清晰 `Live` 语义徽标 + 控制层自动淡出 + 低干扰叠加」。
- **25. 体能训练（Workouts）**：watchOS / HealthKit 专属硬件健康模式，对桌面 Web 组件库标注 **N/A（不适用）**。

---

## 4. 深色模式、全状态矩阵、排印与图标黄金参数

### 深色模式（Dark Mode）落地规范
- **零硬编码色值**：禁止直接写 `#fff`、`#000`、`#f5f5f5` 或固定半透黑来画表面与边框（实心品牌底上的 `--lg-brand-fg` 等语义 Token 除外）；统一消费：
  - **表面四阶（深色明度递增，绝非死黑 `#000`）**：`--lg-bg`（L0 `#fbfbfc` / `#0b0c0e`）→ `--lg-stage` / `--lg-muted`（L1 `#ececee` / `#121318`）→ `--lg-surface`（L2 `#ffffff` / `#181a20`）→ `--lg-surface-elevated`（L3 `#ffffff` / `#20232b`）。
  - **文本三阶**：`--lg-fg`（主文）→ `--lg-fg-muted`（次级说明）→ `--lg-fg-faint`（占位/辅助，注意在 L2/L3 上需满足可读对比度）。
  - **边界与顶边高光**：`--lg-border`、`--lg-border-strong`、`--lg-surface-highlight`（深色模式顶部 `rgb(255 255 255 / 0.12)` 发丝高光边，替代浅色黑阴影构建空间深度）。
  - **广色域增强**：在支持 `color(display-p3 ...)` 的屏幕自动启用 Display P3 强调色；同时必须保证 sRGB 深/浅双模式 Token 定义完整。
- **透明玻璃文字反色**：所有 `material="clear"` 液态玻璃宿主必须混入 `@include mixins.glass-tone-ink`，由引擎写入 `data-glass-tone="light|dark"` 自动切换明暗文字。
- **系统偏好完整联动**：所有涉及深色覆盖的媒体查询（包括 `@media (prefers-reduced-transparency: reduce)` 与 `@media (prefers-contrast: more)`）都必须同时兼容 `:where([data-theme="dark"])` 与 `@media (prefers-color-scheme: dark) { :where(:root:not([data-theme="light"])) }`。

### 通用交互状态与边缘态自检表

| 维度 | 必须覆盖的细节 |
| --- | --- |
| **8 类交互态** | `default` / `hover`（限 `hover: hover` + `pointer: fine`） / `active`（`pointerdown` `0ms` 响应、`85ms` 压缩） / `focus-visible`（`@include mixins.focus-ring`） / `selected·checked·current` / `disabled`（降透明 + `not-allowed`） / `pending`（内置防连点与紧凑态反馈，禁止 `cursor: wait`） / `invalid·error`（失焦/提交校验、修改中即时清除、不单靠颜色） |
| **键盘与焦点** | `Tab` 顺序自然、`Enter`/`Space` 触发、`Esc` 关闭浮层且焦点回还触发器、列表支持方向键与 typeahead |
| **热区与间距** | 相邻按钮间距 `>= 8px` 防误触；触控友好场景通过透明内边距扩展热区至 `>= 44×44px` |
| **边界、溢出与 RTL** | 弹性行内子项加 `min-width: 0`；预留多语言膨胀空间；优先 CSS 逻辑属性；超长标题截断配完整查看途径；空列表、无数据、极窄宽度不塌陷 |
| **四类语义反馈** | 状态（status）、完成（completion）、警告（warning）、错误（error）视觉与图标区分明确，动作按钮直白具体，配合 `aria-live` |

### 光学排印规范（字距与行高随字号反向联动）

| 语义层级 | Token / 尺寸 | 行高 | 字距 Tracking | 典型场景 |
| --- | --- | --- | --- | --- |
| **Display** | `clamp(1.75rem, 3vw, 2.5rem)` | `1.12` | `--lg-tracking-display` (`-0.03em`) | 主标题、Hero 指标 |
| **Title** | `--lg-text-title` (`22px`) | `1.25` | `--lg-tracking-title` (`-0.02em`) | 分区标题、文档 H1 |
| **Lead** | `--lg-text-lead` (`17px`) | `1.35` | `--lg-tracking-lead` (`-0.015em`) | 引导段、卡片主标题 |
| **Body / Sm** | `15px` / `14px` | `1.55` / `1.50` | `0` | 正文、常规按钮、表单输入 |
| **UI** | `--lg-text-ui` (`13px`) | `1.45` | `0` | 侧栏、工具栏、表格行 |
| **Caption** | `--lg-text-caption` (`12px`) | `1.45` | `+0.01em` | 字段说明、错误、表头 |
| **Micro** | `--lg-text-micro` (`11px`) | `1.35` | `+0.02em` | 角标、快捷键键帽（最小可读底线） |

- 强制使用 `rem` 字阶以尊重用户系统字号设置（Dynamic Type）；所有变动数字、页码、统计卡、计时与表格数值列必须加 `font-variant-numeric: tabular-nums`。

### 图标、图片与几何黄金参数
- **图标**：统一 SVG 矢量 + `stroke="currentColor"`；阶梯 `14 / 16 / 18 / 20px`；线宽与字重匹配；选中实心 / 未选中线框；装饰图标必加 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议带 `Tooltip`）；方向性图标支持 RTL 翻转。
- **图片**：声明明确宽高或 `aspect-ratio` 杜绝 CLS；头像统一用 `Avatar` 防破图；严禁把关键文案烤死在图片里；暗色模式检查白底图刺眼度。
- **同心圆角**：`R_inner = max(4px, R_outer - Padding)`。
  - `Mention`：`24px` 高 + `20px` 圆形头像 + `2px` 边距（`sm`: `20px` + `16px`）；`GlassMention`：`26px` + `22px`（`sm`: `22px` + `18px`）；默认无描边、去冗余 `@` 前缀，`self` 实心强调 vs 他人柔淡底色。
  - 中文行内混排：`inline-flex` 药丸用 `vertical-align: middle` + `box-sizing: border-box`（禁止 `-0.22em` 下坠）。
  - `GlassCheckbox`：逻辑 `16 / 18 / 22px` + `CAP = 1.14`；圆形 SDF 圆角半径须严格 `< Math.min(hx, hy) - 0.5` 防边缘奇异高光。
  - `GlassToolbar`：`floating` 悬浮胶囊的 `scrollEdge` 须内缩并加左右 `12%` 线性渐变 `mask-image` 羽化；仅 `attached` 贴顶栏通栏铺满。
  - 全局输入高度阶梯：所有输入类原语统一 macOS 尺寸 `sm: 26px / md: 32px / lg: 38px`。

---

## 5. Apple《Adopting Liquid Glass》液态玻璃完整工程规范

对标 Apple 官方文档 *Adopting Liquid Glass*、*HIG — Materials (Liquid Glass)* 与 *Applying Liquid Glass to custom views*，将液态玻璃从「视觉滤镜」升级为「分层架构、交互行为、排版布局与合批渲染」四位一体的完整工程标准：

### 5.1 材质分层与双变体（Regular vs Clear）
- **独立功能层铁律**：Liquid Glass 是悬浮于内容之上的**功能与导航层（Functional Layer）**，通过折射、反光与实时流动将视觉注意力交还给底层内容。**严禁在内容层使用 Liquid Glass**（内容层一律使用 `src/primitives/` 标准材质）；**唯一例外**是内容层内带瞬态交互（transient interactive）的微距控件（`GlassSlider` / `GlassSwitch` / `GlassCheckbox`），静止时保持克制，仅在用户按压/拖拽交互瞬间化为 Liquid Glass 折射透镜。
- **严禁自定义背景干扰**：移除导航栏、工具栏、分栏、Sheet 与 Popover 上不必要的自定义实色背景或视觉特效视图，防止遮挡玻璃本身折射或破坏系统滚动边缘效果（Scroll Edge Effect）。
- **双变体精确选型**：

| 变体 | 光学行为与可读性机制 | 适用场景 | 压暗层与红线 |
| --- | --- | --- | --- |
| **`Regular`（标准，默认首选）** | 模糊底层并自动调节明度以维持前景文字与图标对比度；配合 Scroll Edge 进一步增强可读性 | 绝大多数系统与自定义组件：Toolbar、Sidebar、Popover、Alert、常规按钮与文字较多的浮层 | 本库默认档（如 `GlassCard` 默认 `blur:5, tint:0.7`）；严禁两层玻璃直接堆叠 |
| **`Clear`（通透，谨慎使用）** | 高通透、最小化遮挡，让丰富的媒体底层透出成为视觉主角 | **仅限悬浮在照片、视频、高饱和彩色画布等视觉丰富媒体上方**的沉浸控制层 | 若底层媒体偏亮，**必须在玻璃后方叠加约 `35%` 不透明度的暗色压暗层（dimming layer）**；底层本身足够暗或已自带媒体暗罩则无需重复叠加；**绝不用于密集纯文字背景** |
| **`Tinted`（着色突出）** | 在玻璃材质上施加品牌/语义染色以传达主次强调（对标 `glassProminent`） | 页面主 CTA、高优先级状态徽标 | 同屏高饱和 `tinted` 玻璃按钮 `<= 3`；颜色须具备浅色/深色/增强对比四态完整定义 |

### 5.2 控件（Controls）与同心曲率
- **交互唤醒与流畅形变**：滑块与开关旋钮在交互瞬间激活液态玻璃；按钮通过流畅形变（morph）展开为菜单与 Popover（本库由 `useGlassPopup` 承载）；控件几何圆润化以自然贴合窗口与屏幕转角，并支持更大尺寸档位（Extra-Large / `lg`）给标签与强调留足呼吸空间。
- **标准按钮样式矩阵**：优先使用标准玻璃按钮（`clear` / `tinted` 对应 Apple `glass` / `glassProminent` / `clearGlass` / `prominentClearGlass`），而非对每个按钮各自硬编码自定义滤镜。
- **防拥挤与禁堆叠**：保持标准间距指标（相邻按钮 `>= 8px`），严禁将液态玻璃控件相互重叠或叠放在另一层玻璃表面上。
- **滚动边缘效果（Scroll Edge Effect）**：内容在悬浮工具栏/自定义操作栏下方滚动时，通过羽化/模糊滚动边缘（本库 `GlassToolbar` 的 `scrollEdge`）柔化底层文字与图标，确保前景控件始终清晰可读；悬浮胶囊态的 `scrollEdge` 须同步做左右 `12%` 线性羽化，不露硬切白条。
- **同心圆角（Concentric Shapes）**：遵循 `R_inner = max(4px, R_outer - Padding)`，让窗口、Sheet、Popover 与内部控件形成连贯的同心曲率。

### 5.3 导航、安全区与背景延展（Navigation & Background Extension）
- **导航与内容清晰分层**：Tab Bar、Sidebar 与悬浮 Toolbar 处于最顶层液态玻璃层，与下方内容层在视觉和结构上明确分离。
- **自适应拓扑与 Split View**：支持 Tab Bar 随视口/设备上下文自适应转为 Sidebar；宽屏桌面优先采用 **Split View（Sidebar + Content + 可选 Inspector）** 实现连续流式列宽重排。
- **安全区与边缘渗透**：审视侧栏与检查器相邻内容的安全区，让底层内容恰当透出在玻璃侧栏边缘下方而非留出尴尬空白。
- **背景延展效果（Background Extension Effect）**：针对产品详情页 Hero 图、相册或媒体页，无需把正文真实塞进侧栏底下，而是**将相邻边缘内容做镜像延展并施加柔和模糊铺于侧栏/检查器下方**，营造端到端（edge-to-edge）全出血视觉延伸，同时保证侧栏可读性。
- **Tab Bar 随滚动自动收起**：在移动端/紧凑视口中，向下滚动内容时可自动将 Tab Bar 微缩退让（`onScrollDown`）以凸显内容，向上回滚时流畅展开恢复。

### 5.4 菜单与工具栏（Menus and Toolbars）
- **工具栏分组共享胶囊（Grouping & Fixed Spacer）**：
  - 将功能相近或作用于同一区域的操作放入**同一共享玻璃胶囊**（例如「撤销 + 重做」一组，「批注 + 更多」一组）；不同功能组之间用**固定间距分隔器（Fixed Spacer）**拉开形成独立胶囊。
  - **同组禁图文混排**：共享同一玻璃背景的工具栏项**绝不混排纯图标与纯文字按钮**；高频通用操作优先使用标准图标减噪。
  - **全量图标无障碍标签**：无论界面是否显示可见文字，每个工具栏图标都必须声明清晰的 `aria-label`（兼顾屏幕阅读器与语音控制，桌面配 `Tooltip`）。
  - **隐藏整项不留空洞**：条件隐藏工具栏按钮时，必须隐藏整个工具栏项容器（不渲染占位 DOM），绝不只隐藏内部内容而在玻璃条中留下空洞。
- **菜单图标与操作一致性**：常用菜单项（剪切/复制/粘贴/删除等）配标准图标加速扫视；**上下文菜单顶部高频操作必须与对应列表项的滑动快捷操作（Swipe Actions）保持一致**。

### 5.5 窗口、Sheet 与 Action Sheet（Windows and Modals）
- **任意尺寸连续流式缩放**：窗口与分栏支持任意宽高平滑连续缩放（而非生硬离散跳变），配合安全区防止内容撞击窗口控制区与标题栏。
- **Sheet 圆角与半高→全高材质演进**：
  - Sheet 采用更饱满的圆角，内部边距需审查避免边缘控件紧贴大圆角。
  - **半高 Sheet（Half Sheet）四周内缩（inset）离开屏幕边缘**，允许底层页面从边缘缝隙透出保持上下文。
  - **当半高 Sheet 展开至全高（Full Height）时，背景自动过渡为更高不透明度的实感表面**，降低背景干扰并强化任务聚焦；移除 Sheet/Popover 内多余的自定义模糊背板。
- **Action Sheet 源锚定（Source Anchoring）**：
  - Apple 新规范中，Action Sheet 优先**锚定在触发它的源控件附近内联浮现**（且弹出期间允许用户与界面其他区域交互），而非在所有尺寸屏幕都僵硬地从底部弹出。
  - **Web 跨端映射**：宽屏/桌面触发确认操作优先使用锚定源控件的 `GlassMenu` / `Popover` / `DropdownMenu`；移动端触控窄屏或明确需要全宽操作表时使用 `ActionSheet`（底部双卡 + 危险红项 + 独立圆角取消卡）。

### 5.6 组织、布局与搜索（Organization, Layout & Search）
- **更宽松的呼吸空间**：列表、表格与分组表单采用更大的行高、内边距与更圆润的分区圆角，让内容在液态玻璃层下清爽通透。
- **分组标题采用 Title-Style 大小写（告别全大写）**：列表、表格与表单的 **Section Header 不再强制 `text-transform: uppercase` 全大写**，统一改为 Title-Style 首字母大写（中文正常自然排印），显著提升长扫视可读性。
- **搜索位置与语义独立胶囊**：
  - 宽屏/桌面端搜索置于工具栏右上角（Trailing Upper Corner），移动端可置于底部工具栏方便拇指触达，聚焦激活时平滑避让软键盘。
  - 若搜索整合于 Tab Bar 中，应作为**独立语义搜索项**与常规 Tab 分离，独立置于**尾端（Trailing End）**的圆胶囊中，便于快速直达检索。

### 5.7 自定义玻璃合批、融合、双过渡模式与性能（Custom Views & Performance）
- **形状与交互配置**：自定义玻璃默认采用**胶囊（Capsule）**形态，较大尺寸面板改用匹配同心曲率的**圆角矩形**；通过着色（`tinted`）建立视觉层级，仅对可交互元素开启指针/触控流体响应（`interactive`），装饰性静态玻璃不乱响应按压。
- **容器合批与液态融合（`GlassEffectContainer` / `Union`）**：
  - 多个液态玻璃元素**必须纳入统一渲染容器合批**（在 `@lec-space/ui` 即全局唯一共享的 WebGL2 引擎 `src/engine/engine.ts`），既大幅降低 GPU 采样开销，又使相邻玻璃在接近或静止合并（Union）时产生真实的 SDF 液桥融合。
- **两种官方液态过渡模式**：
  - **`matchedGeometry`（几何匹配形变，近距首选）**：当增删/展开的元素位于容器融合间距内时（如按钮展开为菜单/气泡），直接进行几何形变与液桥拉丝（本库 `useGlassPopup`）。
  - **`materialize`（材质显现，远距首选）**：当元素相距较远或独立浮现时，不只做简单 `opacity` 淡入，还伴随光学材质成形过渡。
- **App 图标分层哲学（宿主应用参考）**：简化为多片实心半透明几何的前/中/背景分层，交由系统施加反射/折射/高光与 6 种外观（Default Light / Dark / Clear Light / Clear Dark / Tinted Light / Tinted Dark），宿主 Web Favicon 与品牌应用图标宜遵循同源几何简化原则。
- **多配置验证与性能红线**：控制同屏同时活跃的液态玻璃数量；严禁创建多个独立 WebGL Context；默认 `live={false}`（静止 0% GPU Idle-Stop）与离屏休眠；每次改动须在**浅色 / 深色 × 常规 / 降低透明度 / 减弱动效 / 增强对比度**全组合下验证。

---

## 6. Apple HIG《数据图表化（Charting data）》与《图表（Charts）》完整工程规范（`@lec-space/ui/charts`）

完整对标 Apple 官方姊妹规范 **[数据图表化（Charting data）](https://developer.apple.com/cn/design/human-interface-guidelines/charting-data)** 与 **[图表（Charts）](https://developer.apple.com/cn/design/human-interface-guidelines/charts)**，作为本库未来 `@lec-space/ui/charts`（`src/charts/`）架构设计、视觉呈现、交互行为与无障碍验收的最高工程标准。

### 6.1 用途决策与设计高效图表的 7 条法则
1. **何时画图、何时不画图**：
   - 仅当需要支撑以下三类数据驱动任务时使用图表：① **分析趋势**（基于历史或预测数值）；② **可视化实时/过程状态**（随时间变化的流程、系统或数量）；③ **多维对比评估**（跨类别比较不同项，或不同时期对比同一项）。
   - **反例红线**：如果只需展示原始明细，不需要传达关系或辅助分析，**严禁强行画图**，改用可滚动、搜索与排序的列表或 `Table`。
2. **突出重点、保持简洁与渐进披露**：
   - 抵制把所有维度硬塞进单张图的冲动，过多数据会产生视觉压迫并淹没关系；优先展示清晰的高层视图，通过筛选器、粒度切换、概览小图 → 展开大图或悬停下钻让用户按需获取细节。
   - **三层视角检验（宏观 / 中观 / 微观）**：宏观提供总计/均值摘要，中观支持识别子集与分组对比，微观支持聚焦单个数据点。
3. **首选熟悉图表，新颖形态须配引导**：优先条形图、折线图、散点图等认知零门槛类型；若引入新颖可视化（如多层活动圆环），必须通过渐进动画或引导帮助用户建立读图心智。
4. **描述性文字与结论摘要先行**：使用结论型标题、副标题和注解直接提炼最重要洞见（如「未来一小时可能有小雨」「本周均值较上周提升 12%」），让用户无需逐点估算即得主旨；**但视觉摘要绝不能替代结构化无障碍标签**。
5. **尺寸匹配功能、主题与详细程度**：详情分析图保证充裕画布与标签呼吸空间；概览卡片/表格行内的小图表（Sparkline / 缩略预览）专注传达趋势快照，不做繁杂坐标与重交互。
6. **多图一致性与同数据集连续性（Continuity）**：
   - 同应用内目的相似的图表保持统一图表类型与视觉风格，仅在突显有意义差异时引入变化；
   - **同数据集多视角/大小图切换时必须保持连续性**：概览小图与点击展开的完整大图必须沿用**相同的图表类型、系列颜色、标记形态、注解样式与描述术语**，强化视觉承接。

### 6.2 图表解剖结构（Anatomy）与标记选型（Marks）
`@lec-space/ui/charts` 的原语分层直接对齐 Apple Charts 解剖模型：
- **绘图区（Plot Area）**：承载数据图形的核心区域，与周围标题、坐标轴、图例形成清晰主次。
- **比例尺（Scales）**：将连续数值、日期时间或离散类别映射到位置、长度、颜色、形状等视觉通道。
- **标记（Marks）与组合原则**：

| 标记类型 | 核心语义与典型场景 | 关键工程约束 |
| --- | --- | --- |
| **条形（Bar）** | 跨类别数值对比、局部占整体比例、随时间分桶的总和（如每日步数/每日订单） | **Y 轴下界必须为 `0`**；堆叠条形图相邻色块间必加 `1–2px` 视觉分隔；单柱端角按同心圆角轻度圆润 |
| **折线（Line）** | 连续时间序列变化，用斜率揭示变化幅度与总体趋势 | 支持缺失值断点策略；远离零区的细微波动允许非零动态 Y 轴；多序列必叠加线型或点形区分 |
| **点（Point / Scatter）** | 展示离散单点、双变量相关性、离群值与群集 | 不同系列必配不同几何形状（圆/方/三角/菱形/空心），避免仅凭颜色区分 |
| **组合标记（Composed）** | 折线 + 顶部点标记（趋势 + 单点聚焦）、折线/条形 + 垂直标尺 `Rule`（游标读数/均值阈值参考线）、面积 + 折线 | 组合须服务于明确叙事意图，严禁无意义堆砌装饰图层 |

### 6.3 坐标轴、范围、熟悉刻度与网格线铁律（Axes, Scales & Gridlines）
1. **固定范围 vs 动态范围**：
   - 具有天然明确上下界的指标（如电量 `0%–100%`、满意度 `0–5`）使用**固定范围**，建立稳定心理标尺；
   - 数值跨度极大且需让图形充分铺满绘图区的指标（如每日步数、接口流量）使用**动态范围**，使最大值贴近绘图区上沿。
2. **零基线（Lower Bound = 0）精准规则**：
   - **条形图 / 柱状面积对比**：下界**必须从 `0` 起步**，确保柱高比例与数值比例严格成正比，绝不制造视觉夸大；
   - **远离零区的折线 / 散点（如心率 55–145 bpm、体温、股价）**：强制从 `0` 起步会压扁关键差异，应使用贴合数据区间的动态非零下界，并在坐标轴上清晰标明下界值。
3. **熟悉刻度序列（Familiar Tick Sequences）**：
   - 刻度生成算法必须产出人类一眼可读的整洁序列（`1 / 2 / 5 × 10^n`，如 `0, 5, 10, 15` 或 `0, 20, 40, 60`）；**严禁出现反直觉步长**（如 `1, 6, 11` 或 `0, 3.7, 7.4`）。
4. **网格线与刻度标签视重按交互克制调节**：
   - 过多网格线分散数据注意力，过少则无法估读；
   - **具备交互读数（悬停/拖拽标尺显示精确值）的图表**，应减少网格线密度并降低标签视重（`--lg-fg-faint` + 极淡 `--lg-border`），让数据标记成为绝对主角。

### 6.4 布局、前缘对齐与紧凑视口优化（Layout & Alignment）
1. **一致的视觉层次**：数据标记 > 结论摘要/标题 > 图例/注释 > 坐标轴与网格线，绝不让辅助元素抢夺数据焦点。
2. **前缘齐平与尾缘 Y 轴（Apple 标志性排布）**：
   - 图表绘图区前缘（LTR 左侧 / RTL 右侧）应与页面中标题、卡片及周围视图的前缘严丝合缝对齐；
   - **优先提供 Y 轴置于尾缘（Trailing Edge，LTR 右侧）的默认或推荐排布**，并将垂直网格线标签锚定在其尾侧，避免左侧宽窄不一的数字把页面左缘推歪；若刻度标签看似悬空，配短刻度线将其锚定回网格线。
3. **紧凑环境最大化绘图区宽度**：
   - 垂直轴标签在不损清晰度的前提下尽量简短（如 `10k` / `20k`），将长单位（如「万元」「ms」「次/分」）上提至标题或副标题，避免每个刻度重复带单位；
   - 在不遮挡数据标记的前提下，允许将较长类别标签置入绘图区内侧。
4. **等宽数字与 RTL**：所有坐标刻度、图例数值与悬浮读数必开 `font-variant-numeric: tabular-nums`；容器样式使用 CSS 逻辑属性，RTL 下保持数值与单位文字不翻转。

### 6.5 交互、全绘图区热区、键盘导航与变化感知（Interaction & Changes）
1. **核心结论免交互直达**：交互用于深入探索（如拖拽垂直标尺查看任意时刻精确值、切换时间范围或筛选系列），**绝不能要求用户必须悬停或点击才能看懂图表主要结论**。
2. **大热区友好交互（全绘图区擦洗 Scrubbing）**：
   - 单个细柱、折线点往往面积过小，对触屏、触控板与运动控制能力较弱的用户极不友好；
   - **强制扩展点击与指针热区至整个绘图区**：用户在绘图区任意位置悬停、点击或拖动（`setPointerCapture`），即以最近邻/垂线吸附连续展示当前焦点数据点与垂直标尺，且手势全程 0ms 响应、可随时打断。
3. **键盘与切换控制的可预测逻辑导航**：
   - 禁止让键盘焦点按无序 DOM 顺序在页面中来回跳转；必须提供**沿逻辑维度（如沿 X 轴时序）单调前进/后退的键盘导航**（`ArrowLeft` / `ArrowRight`、`Home` / `End`，多系列支持 `ArrowUp` / `ArrowDown` 切换系列）；
   - **超大数据集分桶导航**：当数据点过多（如 > 50 点）时，默认按合理摘要区间/子集移动键盘焦点（并可按需展开细粒度），防止用户陷入几百次按键陷阱。
4. **重要变化的多通道感知**：
   - 当切换时间范围、筛选条件或实时数据刷新引起标记或坐标轴范围变化时，用克制的过渡动画（`220–260ms var(--lg-ease-drawer)`，全程可打断）帮助视觉追踪；
   - 同时**必须通过 `aria-live="polite"` 播报区间与核心数值变化**，确保屏幕阅读器用户及开启 `prefers-reduced-motion: reduce` 的用户同样准确感知变化。

### 6.6 颜色、双通道区分与堆叠视觉分隔（Color & Separation）
1. **绝不单靠颜色区分数据或传达关键信息**：
   - 除色板区分外，多系列图表**必须叠加至少一种非颜色视觉通道**：不同点形状（圆/方/三角/菱形）、不同线型（实线/虚线/点划线）、填充纹理/图案或直接数据标注；
   - 图表色板内置浅色、深色、Display P3 广色域与 `prefers-contrast: more` 四态语义 Token（`--lg-chart-1` … `--lg-chart-8`），确保图形与背景对比度 `>= 3:1`、文本标签 `>= 4.5:1`。
2. **连续相邻色块之间必须添加视觉分隔**：
   - 在堆叠条形图、堆叠柱状图、堆叠面积与饼图/环图中，相邻不同颜色的标记之间**必须添加 `1–2px` 与画布/表面同色的分隔缝或描边**，防止色觉差异用户在相邻色块处难以分辨边界。

### 6.7 图表深度无障碍规范（Enhancing Chart Accessibility · 强制达标）
完整映射 Apple VoiceOver + Audio Graphs 标准到 Web ARIA 生态，每个 `@lec-space/ui/charts` 组件必须内置以下四层能力：
1. **图表级概述与可选数据表/音频图形**：
   - 容器提供清晰语义角色与结构化概述，完整传达：**图表标题 + 图表类型（条形/折线/散点等）+ 各坐标轴代表含义 + 坐标轴上下界范围 + 宏观核心摘要**；
   - 支持可选的**等价无障碍数据表切换**（或屏幕阅读器可见的隐藏语义 `<table>`）以及未来可扩展的 **Web Audio 声化（Audio Graph Sonification）** 钩子。
2. **按图表目的定制标记级无障碍粒度**：
   - **精确查询型图表**（如每日步数条形图）：每个重要标记或交互元素具备独立无障碍标签；
   - **整体趋势/轮廓型图表**（如路线海拔剖面图）：按合理区段汇总描述趋势变化，避免海量无意义单点轰炸；
   - **迷你缩略图 / 卡片按钮内嵌小图（Sparkline）**：使用**单个简洁高级别无障碍标签**整体描述，不拆碎外层按钮焦点。
3. **图表无障碍标签编写 5 条硬性准则**：
   - **① 上下文前置 + 清晰全面**：不能只播报孤立数值，必须「上下文在前 + 精确详情在后」（如「6 月 6 日，8,420 步」），且避免重复图表概述已说明的坐标轴名称；
   - **② 严禁主观形容词**：禁用「迅速」「逐渐」「几乎」「大幅上涨」等主观推断词，**一律使用真实数值**让用户自行得出结论；
   - **③ 杜绝模糊格式与缩写**：用完整无歧义表达——如「6 月 6 日」而非「6/6」、「60 分钟」或「60 米」而非易混淆的「60m」；
   - **④ 描述数据所代表的含义，而非视觉外观**：写「收缩压 120 毫米汞柱，舒张压 80 毫米汞柱」，**禁止描述「红色圆点、蓝色方块」**；
   - **⑤ 全应用坐标轴引用顺序一致**：统一遵循「先 X 轴（时间/类别），后 Y 轴（数值）」的固定语序。
4. **对辅助技术隐藏纯视觉坐标轴与刻度标签（强制）**：
   - 所有纯视觉参考用的坐标轴刻度数字与网格线标签**必须标记 `aria-hidden="true"`**，防止屏幕阅读器把孤立刻度值当正文朗读造成严重噪声；真实数值与范围统一由图表概述和标记无障碍标签清晰承载。

### 6.8 `@lec-space/ui/charts` 架构边界、材质与打印约束
- **零 WebGL2 & 零 Three.js**：`src/charts/` **严禁创建 WebGL 上下文**（防止与液态玻璃全局唯一 WebGL2 引擎抢占浏览器 Context 上限）；常规图表使用**高分语义化 SVG**（原生锐利、支持 CSS Token 与 DOM/ARIA 精细控制），超大数据集（> 5,000 点）按需 Canvas2D 渲染并配等价无障碍 DOM 摘要与分桶导航层。
- **纯净无玻璃底板**：图表绘图区位于内容层，底板采用纯净表面（透明融入容器或 `--lg-surface`），**严禁把整张图表放进 `GlassCard` 或给网格线加模糊滤镜**；悬停/拖拽标尺的读数浮层（Chart Tooltip）采用高对比纯净轻浮层（`--lg-surface-elevated` + 阴影/亮发丝边）。
- **与现有原语分工**：单值量表/进度/KPI 卡继续使用 `Gauge`、`Progress`、`Statistic`；多点关系与趋势图表归属 `src/charts/`（`@lec-space/ui/charts` 及单图表按需子路径）。
- **打印与无障碍三件套**：`@media print` 自动切高对比浅底清晰描边且加 `break-inside: avoid`；`@media (prefers-reduced-motion: reduce)` 关闭生长/位移补间改纯渐隐或瞬显；`@media (prefers-contrast: more)` 加粗线条与标记描边并增强网格及标签对比度。

---

## 7. 动效曲线、流体物理与 WebGL2 引擎契约（全库统一唯一标尺）

### 动效曲线与弹簧标尺

| 类别 | Token / 物理参数 | 时长 / Response | 适用场景 |
| --- | --- | --- | --- |
| **瞬时按压 / 收起** | `--lg-ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) | 按压 `85ms` / 轻退场 `145–160ms` | `@mixin pressable` 下沉、浮层关闭、颜色与焦点环切换 |
| **浮层 / 滑块 / FLIP** | `--lg-ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`) | 浮层/滑块 `220–260ms`；抽屉/堆栈 `260–360ms` | 浮层展开、滑动指示块、页码 FLIP、箭头旋转、Drawer 滑入 |
| **轻弹性回弹** | `--lg-ease-spring` (`cubic-bezier(0.34, 1.4, 0.64, 1)`) | `200–240ms` | 松手回弹、Radio 白点/勾选/清除按钮弹入 |
| **默认临界弹簧** | `damping: 1.0`, `response: 0.3–0.4s`（无过冲） | 物理收敛 | 常规位移、透镜滑行、无甩动初速度的过渡 |
| **手势惯性弹簧** | `damping: ~0.8`, `response: 0.3–0.4s`（轻回弹） | 物理收敛 | **仅限带甩动/拖拽初速度的手势释放** |

### 流体物理五大法则与公式
1. **零延迟响应**：在 `pointerdown` 立即响应（`0ms`），拖拽 1:1 跟踪并保留抓取偏移量（`grabOffset`），配合 `setPointerCapture` 与小防误触阈值（~3–10px）。
2. **全程可打断**：绝不锁死输入、绝不让用户等动画结束才能继续操作；中途反向从当前屏幕实时值（presentation value）起步并接续速度。
3. **空间对称与原点锚定**：右进右出、下进下出；浮层 `transform-origin` 指向触发器并按 `[data-side]` 偏移 `4–6px` 浮现。
4. **软边界橡胶筋与动量投射**（用于抽屉甩动、滑块出界等手势）：
   ```ts
   // Apple 指数衰减动量投射（d = 0.998 常规滚动 / 0.99 利落吸附）
   export const projectMomentum = (vPxPerSec: number, d = 0.998) =>
     ((vPxPerSec / 1000) * d) / (1 - d);

   // Apple 橡胶筋软边界（出界越远阻尼越大）
   export const rubberband = (overshoot: number, dim: number, c = 0.55) =>
     (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
   ```
5. **仅动画合成层属性**：优先 `transform / translate / scale / opacity`；禁止全视口背景持续晃动或 ~0.2Hz 低频摇摆（防前庭眩晕）。

### WebGL2 引擎选型与 `data-glass-live` 契约
- **`GlassLayer`**：按钮、卡片、侧栏、工具栏、Dock、提及胶囊、Toast。
- **`useGlassPopup`**：触发器→浮层果冻拉丝与形变（`Select` / `DropdownMenu` / `Popover` / `Menu` / `Combobox`；含输入框加 `interactiveInput: true`）。
- **`GlassLens`**：分段/选项卡滑动放大透镜（`GlassTabs`）。
- **`useGlassTrack`**：微距轨道/底盒控件（`GlassSwitch` / `GlassSlider` / `GlassCheckbox`）。
- **材质堆叠红线**：严禁两层浅色透明玻璃直接堆叠；严禁将液态玻璃用作正文底板或密集列表卡片流；同屏高饱和 `tinted` 玻璃按钮不超过 3 个；阻断式模态配压暗衬底聚焦，非阻断面板不加黑幕。
- **动态背景 `data-glass-live`**：默认 `live={false}` 静止 0% GPU；移动背景容器标 `data-glass-live` 后，`GlassLayer` / `useGlassPopup` / `GlassBadge` 自动 60fps 实时折射与边缘镜像，内层 `data-glass-live="false"` 可显式豁免，离屏仍 0% 休眠。

---

## 8. 高频动效代码范式

### 范式 A · StrictMode 安全滑动指示器 + FLIP 滚窗（参考 `Pagination`）
```tsx
useLayoutEffect(() => {
  // ready 必须放在 effect 局部变量中，禁止存在跨挂载 useRef（防止 StrictMode 取消首帧 rAF 后永久失活）
  let ready = false;
  let rafId = 0;

  const sync = (allowMotion: boolean) => {
    // 1. 先 cancel 在途 WAAPI 动画，再统一测量真实目标几何（避免动画首帧污染测量）
    // 2. 用 (rect.left + rect.right) / 2 中心反推，免疫 :active scale 干扰
    // 3. 位移项做 FLIP 横滑；新滚入项沿行进方向滑入；居中原地接住的白块做磁吸 scale 回弹
    // 4. 直接写标准 ind.style.transform / width / height，不依赖 CSS 变量插值
    if (!ready && !rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        ready = true;
        ind.dataset.ready = "";
      });
    }
  };

  sync(false);
  return () => {
    cancelAnimationFrame(rafId);
    delete ind.dataset.ready;
  };
}, []);
```

### 范式 B · CSS Grid 顺滑折叠退场（参考 `Callout` / `FormSection`）
```scss
.collapse {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition:
    grid-template-rows 200ms var(--lg-ease-drawer),
    opacity 150ms var(--lg-ease-out);

  &[data-closing] {
    grid-template-rows: 0fr;
    opacity: 0;
  }
}

.collapseInner {
  overflow: hidden;
  min-height: 0;
}
```

### 范式 C · 触发侧 `[data-side]` 方向浮现（参考 `Combobox` / `Tooltip` / `Toast`）
- 按 `[data-side="top" | "bottom" | "left" | "right"]` 在 `@starting-style` 向触发侧偏移 `4–6px` 过渡到 `translate: 0`；
- `Tooltip` 在 `[data-instant]` 下保持 `transition: none`，实现跨图标连续浏览零延迟。

---

## 9. 无障碍三件套（强制）

| 系统偏好 | 媒体查询 | 强制降级行为 |
| --- | --- | --- |
| **减弱动效** | `@media (prefers-reduced-motion: reduce)` | 停用位移/缩放/回弹/FLIP/滚数/循环跑马灯，降级为 `120–180ms` 纯 `opacity` 交叉渐隐 |
| **降低透明** | `@media (prefers-reduced-transparency: reduce)` | 玻璃与半透顶栏提不透明度至 `>= 0.96` 近实色，关闭模糊并强化 `1px` 边界（**须同时兼容 `data-theme="dark"` 与 `prefers-color-scheme: dark`**） |
| **增强对比** | `@media (prefers-contrast: more)` | 加深文字、品牌色与边框对比度、焦点环自动加粗至 `2.5px`（**须同时兼容 `data-theme="dark"` 与 `prefers-color-scheme: dark`**） |

---

## 10. 实战踩坑红黑榜

| 踩坑现象 | 根因 | 正确做法 |
| --- | --- | --- |
| 滑动指示块开发模式完全不滑、直接瞬移 | 首帧 `ready` 存在 `useRef`，StrictMode 取消了首次 `rAF` 导致 `data-ready` 永不挂载 | 用 `useLayoutEffect` 局部变量 `let ready = false` 并在 cleanup 删除 `data-ready` |
| 分页器中段（`6→7→8`）只有按下没有切页动效 | 当前槽位居中坐标不变，数字硬替换 | 页码加 FLIP 横滑 + 方向淡入 + 居中白块磁吸回弹 |
| 滚动色块上玻璃边缘反光定格在旧颜色 | `live=false` 时 `reflection.live` 亦为 `false`，且未覆盖 `useGlassPopup` | 引擎层统一支持 `data-glass-live` 继承并同步 `reflection.live` |
| 主题切换时 `GlassLens` 胶囊滞留旧主题颜色 | `GlassLens` 未监听 `data-theme` 变更重采样 | 监听主题属性触发 `lens(refresh)`，按下起飞前同步采样 |
| 系统暗色下开启「降低透明度/增强对比度」反变浅色 | 无障碍媒体查询仅写了 `[data-theme="dark"]`，漏写 `@media (prefers-color-scheme: dark)` | 无障碍暗色覆写必须同时匹配 `[data-theme="dark"]` 与 `:root:not([data-theme="light"])` |
| 悬浮胶囊工具栏下露出硬切白色矩形横条 | `scrollEdge="soft"` 在 `floating` 形态下未做左右羽化 | 悬浮态内缩 + 左右 `12%` `mask-image` 渐隐；浮空示例关闭 `scrollEdge` |
| 行内 Mention 标签相对中文下坠、头像挤压 | `inline-flex` 用了 `-0.22em` 且缺 `box-sizing: border-box` | 改用 `vertical-align: middle` + `box-sizing: border-box` + `2px` 同心边距 |
| 嵌套子组件 `Badge` 被外层样式冲掉绝对定位 | 直接给 `<Badge>` 传定位类名触发 CSS 级联覆盖 | 用独立 `<span className={styles.badgeAnchor}>` 包裹定位 |
| 下拉箭头旋转生硬跳变 | `transition: transform` 写在外层按钮而非内部 `svg` | 精准写在 `.iconBtn svg` 上 |
| 多画布各自创建 WebGL Context 导致玻璃黑屏 | 浏览器单页 WebGL Context 上限约 8–16 个，抢占主引擎 | 严禁独立创建 WebGL Context；背景优先轻量 DOM（如 `ColorPillsBackdrop`） |
| `Clear` 通透玻璃浮在亮色照片上字看不清 | 未区分 `Regular` 与 `Clear` 适用条件，或在亮底媒体后漏加压暗层 | 常规内容一律用 `Regular`；`Clear` 仅用于富媒体，底层偏亮时在玻璃后加约 `35%` 暗色压暗层 |
| 工具栏玻璃胶囊内图标和文字混排、隐藏项留空洞 | 同组混排不同内容形态，或只隐藏内部元素未卸载整项容器 | 按功能用 Fixed Spacer 分组，同胶囊禁图文混排；条件隐藏时隐藏整项节点 |
| 导航栏/Sheet/Popover 加了自定义背景导致滚动边缘失效 | 额外半透/实色底板遮盖玻璃采样层与 Scroll Edge 羽化 | 移除冗余自定义背景，交由液态玻璃层与标准材质自然渲染 |
| 列表/表单分组标题被强制大写难以扫视 | 沿用旧版 iOS 全大写样式（`uppercase`） | 遵循 Liquid Glass 新规，Section Header 统一使用 Title Case 首字母大写 |
| 条形图截断 Y 轴下界导致微小差异被夸张放大 | 未遵循条形图零基线规则 | 条形图 Y 轴下界必须从 `0` 起步；仅远离零区的折线/散点可用非零动态下界 |
| 多系列图表色盲用户无法区分，堆叠柱边界糊成一片 | 仅用颜色区分数据系列，且堆叠块直接紧贴 | 颜色必叠加点形/线型/图案双通道，堆叠相邻色块间加 `1–2px` 背景色分隔缝 |
| 屏幕阅读器打开图表反复朗读无意义的“0、20、40、60” | 未对纯视觉坐标刻度加 `aria-hidden="true"`，且缺图表摘要 | 纯视觉坐标轴与刻度标签必加 `aria-hidden="true"`，改由图表级概述 + 上下文前置的标记无障碍标签播报 |
| 折线图数据点太小，鼠标/手指难以点中查看读数 | 点击热区只绑在几像素的点圆圈上 | 将热区扩展至整个绘图区，支持水平滑动擦洗吸附最近数据点并配键盘沿 X 轴导航 |
| 左侧 Y 轴标签把图表前缘推歪，与页面标题错位 | Y 轴默认放左侧且每个刻度重复带长单位 | 优先将 Y 轴置于尾缘（Trailing Edge）对齐页面前缘；缩短刻度标签并将长单位上提至标题 |
