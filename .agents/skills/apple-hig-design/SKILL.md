---
name: apple-hig-design
description: Comprehensive Apple HIG (macOS · Foundations, Patterns, Charting Data & Charts, and Adopting Liquid Glass) design, dark mode, interaction states, geometry, RTL, writing, privacy, data visualization & chart accessibility, Liquid Glass variants/grouping/morphing optics, fluid motion, accessibility, and desktop interaction patterns standard for @lec-space/ui. Use whenever creating, modifying, refactoring, animating, or reviewing any glass, primitive, chart, or form component or docs demo in this library.
---

# Apple HIG 全组件、数据图表化与液态玻璃工程规范

适用于 `@lec-space/ui` 所有**新增、修改与评审**任务（覆盖 `src/glass/`、`src/primitives/`、`src/charts/`、`src/form/` 与 `docs/`），完整对标 Apple 官方四大权威基石：**HIG「基础 Foundations」（18 项）**、**HIG「模式 Patterns」（25 项）**、**HIG「数据图表化 & 图表（Charting Data & Charts）」**与 **《Adopting Liquid Glass》采用指南（含 HIG Materials & Custom Views）**。完整参数表、液态玻璃细则、图表全章规范、模式矩阵、物理公式与踩坑红黑榜见 [REFERENCE.md](REFERENCE.md)。

## 1. 先做层级与材质决策

| 场景 | 目录 | 强制约束 |
| --- | --- | --- |
| 导航壳层、工具栏、Dock、侧栏、焦点按钮、下拉/弹窗浮层、微距瞬态控件 | `src/glass/` | 共享唯一 WebGL2 引擎（合批渲染与形变，零 `three`）；**严禁两层玻璃堆叠**；同屏 `tinted` 按钮 `<= 3`；**严禁用于内容层底板或列表卡片流**（仅滑块/开关/复选框可在交互瞬间化为瞬态玻璃） |
| 表单输入、选择、日历、文件、单选、分段、步进、卡片、标签、提示条、空态、指标、量表、分页、模态弹窗/抽屉 | `src/primitives/` | 零 WebGL、零滥用 `backdrop-filter`；纯 `@ui-sdk/react` + `*.module.scss`；列表/表单保持宽松行高与圆角分组，**Section Header 用 Title Case（不再全大写）** |
| 数据可视化图表（条形、折线、面积、散点、组合、占比、迷你趋势与共享坐标/标尺/图例） | `src/charts/` | **零 WebGL2（禁抢占玻璃引擎 Context）**、纯净无玻璃底板、默认高分语义化 SVG；严格执行 Apple HIG《数据图表化》与《图表》全章规范（详见下节与 [REFERENCE.md](REFERENCE.md)） |
| 声明式表单与受控字段桥接 | `src/form/` | 基于 `@tanstack/react-form` 隔离封装，复用基础原语与玻璃原语 |
| 业务面板、排班日历、成员选择器、导入向导 | 禁止进入本包 | 上层业务包组合复用 |

### 数据图表化专项速查红线（HIG Charting Data & Charts）
- **先问要不要画图**：仅在需要揭示趋势、实时状态变化或跨类对比时用图表；单纯陈列数据改用可滚动、搜索、排序的列表或 `Table`。保持图表简洁，用宏观摘要 + 按需下钻/详情渐进披露，同数据集多图保持类型、颜色、标记与注解的**连续性**。
- **标记与坐标轴纪律**：优先条形（Bar）、折线（Line）、点（Point）及合理组合；条形图 Y 轴下界必须从 `0` 起步，远离零区的折线/散点（如心率）可用非零动态范围；有天然边界（如 `0–100%`）用固定范围；刻度必用熟悉数列（`0, 5, 10` 等，禁 `1, 6, 11`）；网格线随交互能力克制减噪。
- **布局对齐与全区交互**：数据永远是视觉主角；紧凑环境缩短 Y 轴标签（单位可提至标题）最大化绘图区；**推荐将 Y 轴与网格标签置于尾缘（Trailing Edge）以保持图表前缘与页面内容齐平**；核心信息免交互可见，交互热区**扩展至整个绘图区**支持滑动擦洗，并提供沿逻辑维度（如 X 轴）的可预测键盘导航与超大数据集分桶跳转。
- **双通道配色与深度无障碍**：**绝不单靠颜色区分数据**（必配形状、线型、图案或直接标注），堆叠/相邻色块间必加 `1–2px` 视觉分隔；数值全开 `tabular-nums`；为图表提供结构化摘要（含图表类型、坐标含义与上下界）与按目的定制粒度的标记无障碍标签（**上下文前置 + 禁主观形容词 + 禁模糊缩写 + 描含义不描颜色 + 轴序一致**）；**纯视觉坐标轴与刻度标签必加 `aria-hidden="true"`**，动态变化须同步 `aria-live` 播报。

### 液态玻璃专项速查红线（Adopting Liquid Glass）
- **双变体边界（Regular vs Clear）**：常规控件、文字较多的浮层/侧栏/工具栏默认用 **`Regular`**（自动模糊并调节背景明度）；**`Clear`** 仅用于高饱和图片/视频/画布之上的媒体控制层，若底层媒体偏亮须加约 **`35%` 暗色压暗层（dimming layer）**保障可读性。
- **禁自定义背景干扰**：移除导航栏、工具栏、分栏、Sheet 与 Popover 上冗余自定义实色或视觉特效背景，避免遮挡玻璃折射与破坏 **Scroll Edge** 滚动边缘羽化。
- **工具栏分组与菜单一致**：同功能操作归入同一共享玻璃胶囊，不同功能组间以 **Fixed Spacer** 分离；**同一共享胶囊内绝不混排纯图标与纯文字**；隐藏项时隐藏整项容器（禁留空洞）；上下文菜单顶部高频项与条目的滑动快捷操作保持一致。
- **导航、搜索与模态演进**：Tab Bar ⇄ Sidebar 自适应与 Split View 连续流式缩放；媒体/Hero 页可用 **Background Extension** 镜像模糊延展至侧栏下方；搜索位于桌面工具栏右上角或在 Tab Bar 尾端独立成语义胶囊；**Half Sheet** 四周内缩透出底层内容，展开至 **Full Height** 时过渡为高不透明聚焦面；**Action Sheet** 宽屏/桌面优先从触发源内联锚定（`sourceView`），移动端保留底部双卡。
- **容器合批与双过渡模式**：多个液态玻璃必须共享统一 WebGL2 容器合批渲染以支持形变融合；近距元素切换用 **`matchedGeometry`**（液桥拉丝形变），远距出现/消失用 **`materialize`**（光学材质显现）。

## 2. 新增 / 修改组件八步硬性自检（基础 + 模式 + 液态玻璃）

1. **行为与 API 契约**
   - 行为交给 `@ui-sdk/react`（键盘、焦点陷阱与回还、定位、ARIA、异步 `pending`）。
   - 受控三件套（`value/open/checked` + `default*` + `on*Change`）；语义状态用 `data-open/pending/disabled/invalid/highlighted`，禁用 `data-state`；样式写 `<name>.module.scss` + `@layer lg.components`，禁用 Tailwind。
2. **颜色、深色模式与对比度（Color & Dark Mode）**
   - 零硬编码黑白灰，全部消费 `--lg-*` 语义 Token；浅色靠柔阴影，深色靠 **L0→L3 明度递增 + `--lg-surface-highlight` 顶边亮发丝线 + `--lg-border-strong`**，并同时兼容 `[data-theme="dark"]` 与系统 `prefers-color-scheme: dark`（含无障碍降级媒体查询）。
   - **绝不单靠颜色传达信息**（错误/状态/必填必配图标、文字或形状）；透明玻璃混入 `@include mixins.glass-tone-ink`；正文字对比 `>= 4.5:1`，大字/非文本控件边界 `>= 3:1`，增强对比模式下进一步加深。
3. **几何、排印、图标与 RTL / 包容性（Layout, Typography, Icons, RTL, Inclusion）**
   - 同心圆角 `R_inner = max(4px, R_outer - Padding)`；`8px` 间距栅格；字距与行高随字号反向联动；最小字号不低于 `11px`；正文阅读行宽受控（`55–75ch`）；变动数字与页码必加 `tabular-nums`。
   - 图标统一从 `src/icons/`（`@lec-space/ui/icons`）复用或补充，禁止在各组件内重复手写常见内联 `<svg>`（仅动态数据图形与专属变形动画例外）；24×24 视图框 + `currentColor` + 光学线宽，装饰图标默认 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议带 `Tooltip`）；**禁止将关键文案烤死在图片中**。
   - **RTL 与弹性本地化**：优先使用 CSS 逻辑属性（`margin-inline`/`padding-inline`/`inset-inline`/`text-align: start`），方向性图标随 `dir="rtl"` 镜像（时钟/对勾/播放键不翻转）；按钮与导航留足多语言文本膨胀余量，弹性子项加 `min-width: 0`，中文行内药丸用 `vertical-align: middle` + `box-sizing: border-box`。
4. **文案与隐私规范（Writing & Privacy）**
   - 按钮用动作导向动词（如「删除文件」「保存草稿」，禁用模糊「确定/是」）；列表/表格/表单的 **Section Header 使用 Title Case（不再全大写）**；错误提示讲清「原因 + 解决动作」不责怪用户；中英文排印与标点一致。
   - 敏感输入默认掩码、正确设置 `autocomplete`、绝不预填密码或把敏感值写入 `data-*` / 日志；权限申请仅在用户触发的上下文按需请求。
5. **全状态交互（8 态缺一不可）**
   - 逐一验证 `default` / `hover`（限 `hover: hover` + `pointer: fine`） / `active`（`pointerdown` `0ms` 即时反馈） / `focus-visible`（`@include mixins.focus-ring`） / `selected·checked·current` / `disabled` / `pending`（禁止 `cursor: wait`） / `invalid·error`。
6. **核心交互模式合规（Apple HIG Patterns）**
   - **反馈分级**：静默原地更新 → 非阻断 `Toast` → 行内 `Callout` → 阻断 `Alert`；配合 `aria-live="polite|assertive"`。
   - **模态化**：克制使用、**禁止模态叠模态**、提供明确取消/完成与 `Esc` 退出并回还焦点，未保存草稿关闭前提示保护；宽屏优先非阻断 `Drawer`/`Popover`。
   - **数据输入与加载**：离散选项优先选择器而非手输；**绝不用 `placeholder` 替代 `Label`**；不在首字符输入时过早报错（失焦/提交校验，修正时即时清除）；加载优先结构化占位并区分确定/不确定进度，`< 300ms` 防闪烁，局部加载不锁整页。
   - **撤销、搜索、拖放与引导**：可逆操作直接执行 + `Toast` 撤销 / `⌘Z`·`⇧⌘Z`；搜索提供清除、筛选、空态引导与 `⌘K`；拖放提供提起/目标/落位三态且**必须配键盘/菜单替代路径**；引导克制可跳过、情境微提示优先于强制引导墙。
7. **Apple 物理动效与无障碍三件套（Motion & Accessibility）**
   - 仅动画合成层属性；全程可打断（绝不因动画阻塞操作）；入场 `220–240ms` 按 `[data-side]` 锚定触发源，退场 `145–160ms` 同路径返回；液态浮层必须用 `useGlassPopup`，按钮纯悬停不乱发光，动态背景走 `data-glass-live`。
   - 完整响应 `prefers-reduced-motion`（`120–180ms` 纯 `opacity` 交叉渐隐）、`prefers-reduced-transparency`（近实色降模糊）、`prefers-contrast: more`（强边框与 `2.5px` 焦点环）；避免全屏摇摆背景与无控制自动播动效。
8. **文档自举、真实浏览器验收与构建门禁**
   - 同步 `package.json`、`vite.config.ts`、`size-budget.json`、`docs/`（文档自身 UI 用本库自举），并通过 `pnpm typecheck`、`pnpm build`、`pnpm docs:build`；UI/样式/动效修改须在真实浏览器切深浅色与无障碍/外观配置组合验收。

详见 [REFERENCE.md](REFERENCE.md)。
