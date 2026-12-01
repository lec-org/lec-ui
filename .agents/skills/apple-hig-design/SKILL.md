---
name: apple-hig-design
description: Comprehensive Apple HIG (macOS · Foundations & Patterns) design, dark mode, interaction states, geometry, RTL, writing, privacy, Liquid Glass optics, fluid motion, accessibility, and desktop interaction patterns standard for @lec-space/ui. Use whenever creating, modifying, refactoring, animating, or reviewing any glass, primitive, or form component or docs demo in this library.
---

# Apple HIG 全组件设计与交互模式工程规范

适用于 `@lec-space/ui` 所有**新增、修改与评审**任务（覆盖 `src/glass/`、`src/primitives/`、`src/form/` 与 `docs/`），完整对标 Apple 官方《人机界面指南》**「基础 Foundations」（18 项）**与**「模式 Patterns」（25 项）**。完整参数表、模式细则、物理公式、代码模板与踩坑红黑榜见 [REFERENCE.md](REFERENCE.md)。

## 1. 先做层级与材质决策

| 场景 | 目录 | 强制约束 |
| --- | --- | --- |
| 导航壳层、工具栏、Dock、侧栏、焦点按钮、下拉/弹窗浮层、微距开关/滑块/复选框 | `src/glass/` | 共享唯一 WebGL2 引擎（零 `three`）；**严禁两层浅色玻璃堆叠**；同屏 `tinted` 按钮 `<= 3`；**严禁用于内容卡片流或长文底板** |
| 输入框、选择、日历、文件、单选、分段、步进、卡片、标签、提示条、空态、指标、分页、模态弹窗/抽屉 | `src/primitives/` | 零 WebGL、零滥用 `backdrop-filter`；纯 `@ui-sdk/react` + `*.module.scss` |
| 声明式表单与受控字段桥接 | `src/form/` | 基于 `@tanstack/react-form` 隔离封装，复用基础原语与玻璃原语 |
| 业务面板、排班日历、成员选择器、导入向导 | 禁止进入本包 | 上层业务包组合复用 |

## 2. 新增 / 修改组件八步硬性自检（基础 + 模式）

1. **行为与 API 契约**
   - 行为交给 `@ui-sdk/react`（键盘、焦点陷阱与回还、定位、ARIA、异步 `pending`）。
   - 受控三件套（`value/open/checked` + `default*` + `on*Change`）；语义状态用 `data-open/pending/disabled/invalid/highlighted`，禁用 `data-state`；样式写 `<name>.module.scss` + `@layer lg.components`，禁用 Tailwind。
2. **颜色、深色模式与对比度（Color & Dark Mode）**
   - 零硬编码黑白灰，全部消费 `--lg-*` 语义 Token；浅色靠柔阴影，深色靠 **L0→L3 明度递增 + `--lg-surface-highlight` 顶边亮发丝线 + `--lg-border-strong`**，并同时兼容 `[data-theme="dark"]` 与系统 `prefers-color-scheme: dark`（含无障碍降级媒体查询）。
   - **绝不单靠颜色传达信息**（错误/状态/必填必配图标、文字或形状）；透明玻璃混入 `@include mixins.glass-tone-ink`；正文字对比 `>= 4.5:1`，大字/非文本控件边界 `>= 3:1`，增强对比模式下进一步加深。
3. **几何、排印、图标与 RTL / 包容性（Layout, Typography, Icons, RTL, Inclusion）**
   - 同心圆角 `R_inner = max(4px, R_outer - Padding)`；`8px` 间距栅格；字距与行高随字号反向联动；最小字号不低于 `11px`；正文阅读行宽受控（`55–75ch`）；变动数字与页码必加 `tabular-nums`。
   - 图标用矢量 SVG + `currentColor`，线宽与字重匹配、支持未选中线框/选中实心双态；装饰图标加 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议带 `Tooltip`）；**禁止将关键文案烤死在图片中**。
   - **RTL 与弹性本地化**：优先使用 CSS 逻辑属性（`margin-inline`/`padding-inline`/`inset-inline`/`text-align: start`），方向性图标随 `dir="rtl"` 镜像（时钟/对勾/播放键不翻转）；按钮与导航留足多语言文本膨胀余量，弹性子项加 `min-width: 0`，中文行内药丸用 `vertical-align: middle` + `box-sizing: border-box`。
4. **文案与隐私规范（Writing & Privacy）**
   - 按钮用动作导向动词（如「删除文件」「保存草稿」，禁用模糊「确定/是」）；错误提示讲清「原因 + 解决动作」不责怪用户；中英文排印与标点一致。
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
   - 同步 `package.json`、`vite.config.ts`、`size-budget.json`、`docs/`（文档自身 UI 用本库自举），并通过 `pnpm typecheck`、`pnpm build`、`pnpm docs:build`；UI/样式/动效修改须在真实浏览器切深浅色验收。

详见 [REFERENCE.md](REFERENCE.md)。
