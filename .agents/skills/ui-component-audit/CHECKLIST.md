# `@lec-space/ui` UI 与交互规范逐项核验清单

供 [SKILL.md](SKILL.md) 闸门 C 逐张肉眼审图与代码复核使用。发现任一 `P0` / `P1` 项不达标均须修复后二次截图复验。

---

## 一、UI 几何、比例与视觉对齐（逐图肉眼必看）

- [ ] **控件高度阶梯齐平**：表单/按钮类严格遵循 `sm: 26px / md: 32px / lg: 38px`；同一行或同一操作栏（如 `DialogFooter`、工具栏）内相邻按钮**像素级等高齐平**。
- [ ] **选项与项高准确**：菜单、下拉、列表单行项无虚胖（必写 `box-sizing: border-box`，`sm` ~26px / `md` ~30–32px）。
- [ ] **浮层宽与触发器严丝合缝**：下拉菜单宽度默认贴合触发器（`min-width: var(--anchor-width)`），不无端留出大片右侧空白；展开位置不意外压住核心导航/顶栏开关。
- [ ] **长列表限高与细滚动条**：滚动浮层的 `max-height` 精确匹配 `上下内距 + N × 单项高`，避免顶/底项被腰斩成半行；必须配置 macOS 极细圆角半透明滚动条，杜绝粗重深灰原生滚动条。
- [ ] **同心圆角与 8px 栅格**：嵌套容器满足 `R_inner = max(4px, R_outer - Padding)`；相邻可点击控件间距 `>= 8px`。
- [ ] **排版、断行与数字对齐**：无难看的单字孤行换行；长文案截断或弹性子项加 `min-width: 0`；变动数字、页码、日期、计数器开启 `tabular-nums`；分组标题用 Title Case（不强转全大写）。
- [ ] **堆叠与图标细节**：堆叠头像/徽标不吃掉双字母缩写边缘；下拉触发器只显示单枚清晰箭头（绝不出现系统原生+自定义双箭头）；图标统一来自 `src/icons/`，装饰图标 `aria-hidden="true"`，纯图标按钮必配 `aria-label`。
- [ ] **可点击区域范围合理**：垂直步骤头/列表按钮按需收敛宽度（`align-self: flex-start`），不无故拉满 100% 宽度产生突兀的长条悬停底色。

---

## 二、颜色、深色模式与材质边界（浅/深双图必看）

- [ ] **零硬编码黑白灰**：背景、表面、文字、边框均消费 `--lg-*` 语义 Token，同时兼容 `[data-theme="dark"]` 与 `prefers-color-scheme: dark`。
- [ ] **深色模式纵深与对比度**：表面按 L0 → L3 明度递增 + 顶边发丝高光 `--lg-surface-highlight` + `--lg-border-strong`；正文对比度 `>= 4.5:1`，大字/控件边 `>= 3:1`。
- [ ] **深色实心语义按钮专门检查**：`destructive` / `primary` / `success` 等实心按钮在深色下配白字仍须 `>= 4.5:1`（切勿直接把深色下偏浅的文字色 Token 当实心按钮底色）。
- [ ] **绝不单靠颜色传达信息**：错误态、已完成、加载中、必填项必须同时具备文字说明、对勾/叉号/旋转圈图标或形状区分。
- [ ] **两级材质红线**：`src/primitives/` 零 WebGL、零滥用 `backdrop-filter`；`src/glass/` 不堆叠两层玻璃、同屏 `tinted` 按钮 `<= 3`、透明玻璃混入 `@include mixins.glass-tone-ink`。

---

## 三、交互完整性与 Apple 物理动效（实际点击操作必测）

- [ ] **绝不裸用系统原生弹窗控件**：日期年月切换、菜单、下拉等均复用本库原语（如 `Select` / `Popover` / `DropdownMenu`），确保一致的圆角阴影与方向性浮现动效。
- [ ] **8 类交互态完备**：`default`、`hover`（限 `@media (hover: hover) and (pointer: fine)`）、`active`（`pointerdown` 0ms 响应）、`focus-visible`（`@include mixins.focus-ring`）、`selected / checked / active`、`disabled`、`pending`（防连点、禁用 `cursor: wait`）、`invalid / error`。
- [ ] **物理动效与全程可打断**：仅动画合成层属性；入场 `--lg-ease-drawer`（210–260ms）、退场 `--lg-ease-out`（140–160ms）同路径返回、箭头旋转精准写在 `svg` 上；快速连点/中途反向不卡死不跳变。
- [ ] **键盘与焦点体验**：`Tab` 顺序自然、`Enter`/`Space` 触发、`Esc` 关闭浮层并回还焦点；折叠/隐藏区域加 `inert` 防不可见元素被 Tab 误聚焦；中文 IME 输入法选词回车不误触发提交。

---

## 四、Apple HIG 模式与界面文案

- [ ] **数据输入与校验时机**：不用 `placeholder` 替代 `FieldLabel`；不在首字符时过早报错；报错讲清「原因 + 解决动作/格式示例」，用户修改输入时即时清除错误。
- [ ] **反馈与模态克制**：轻反馈走原地态或 `Toast`，高危不可逆才走 `Alert`；非模态浮动面板不锁背景滚动、无黑幕遮罩；不出现模态叠模态。
- [ ] **动作导向文案与包容性**：按钮用明确动词（如「删除草稿」「保存恢复码」），不用模糊「确定/是」；按钮与标签不写死像素宽度，预留多语言文本膨胀余量；示例文案干净无裸露 Markdown 反引号。

---

## 五、无障碍三件套与 RTL 逻辑属性

- [ ] `@media (prefers-reduced-motion: reduce)`：关闭位移、缩放、回弹、旋转、脉冲，降级为 `120–180ms` 纯 `opacity` 交叉渐隐。
- [ ] `@media (prefers-reduced-transparency: reduce)`：半透明遮罩/玻璃提不透明度并关闭 `backdrop-filter`（同时兼容 `data-theme="dark"` 与 `prefers-color-scheme: dark`）。
- [ ] `@media (prefers-contrast: more)`：强化边框、状态芯片与选中边界对比度，焦点环随 `--lg-ring-width` 自动加粗至 `2.5px`。
- [ ] **RTL 逻辑属性**：优先使用 `padding-inline` / `margin-inline` / `inset-inline` / `text-align: start` / `border-start-start-radius` 等逻辑属性，避免写死 `left`/`right`。

---

## 六、数据图表专项核验（`@lec-space/ui/charts` 适用）

- [ ] **架构与材质纯洁**：零 WebGL2 Context 创建、零 Three.js、图表底板为纯净无玻璃表面（不套 `GlassCard`）；悬浮读数浮层高对比且数值全开 `tabular-nums`。
- [ ] **坐标轴、零基线与熟悉刻度**：条形图 Y 轴下界严格从 `0` 开始；固定/动态范围符合指标语义；刻度步长为 `1 / 2 / 5 × 10^n` 熟悉数列（无 `1, 6, 11` 等反直觉间隔）；带交互读数的图表网格线克制低噪。
- [ ] **前缘对齐与紧凑空间**：图表前缘与页面其他内容齐平（推荐 Y 轴置尾缘 Trailing Edge）；紧凑视口下缩短 Y 轴标签并将长单位上提至标题，无标签重叠或裁切；同数据集大小图/多视角保持类型、颜色、标记与注解连续一致。
- [ ] **全绘图区热区与键盘导览**：核心结论免交互即可读懂；点击/拖拽/悬停热区扩展至整个绘图区支持连续擦洗吸附；键盘沿 X 轴等逻辑维度单调可预测导览，超大数据支持分桶跳转；数据/范围变更同步 `aria-live="polite"` 播报。
- [ ] **双通道色盲友好与堆叠分隔**：多系列绝不单靠颜色区分（必配点形/线型/图案或直接标注）；堆叠条形/环图相邻色块间留 `1–2px` 背景色分隔缝；深/浅色与 `prefers-contrast: more` 下图形 `>= 3:1`、文本 `>= 4.5:1`。
- [ ] **深度无障碍 5 准则与隐藏刻度**：提供图表级概述（标题 + 类型 + 坐标含义 + 上下界 + 摘要，可选数据表）；按目的决定标记粒度；无障碍标签满足「上下文前置 + 禁主观形容词 + 禁模糊缩写 + 描含义不描颜色 + 先 X 后 Y 一致轴序」；**纯视觉坐标轴与刻度标签全部加 `aria-hidden="true"`**。
- [ ] **打印与降级**：`@media print` 自动高对比浅底清晰描边且加 `break-inside: avoid`；`@media (prefers-reduced-motion: reduce)` 关闭生长/位移补间改渐隐或瞬显。
