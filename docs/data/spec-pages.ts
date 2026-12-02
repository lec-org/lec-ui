import type { DocPage } from "./types";

/**
 * 基于 Apple Human Interface Guidelines（macOS 基准 · 基础 Foundations + 模式 Patterns）
 * 与官方《Adopting Liquid Glass》指南沉淀的正式设计与交互规范章节。
 * 与全部组件文档共享单源数据，同步输出至文档站与 llms.txt / llms-full.txt。
 */
export const SPEC_PAGES: DocPage[] = [
  {
    slug: "visual-spec",
    group: "start",
    title: "视觉与基础规范（HIG Foundations）",
    tag: "HIG 基础",
    signature:
      "对标 Apple HIG「基础 Foundations」（18 项）的材质分层、颜色、深色模式、排印、同心圆角、图标、图像、RTL、文案与隐私契约。",
    description:
      "这套规范将 Apple 人机界面指南的八大原则与「基础」全 18 项转译为本库可直接落地的 CSS Token 与组件工程标准，确保液态玻璃焦点与中性灰内容底座高度和谐。",
    blocks: [
      { type: "h", id: "eight-principles", text: "一、Apple 八大原则 → 工程红线" },
      {
        type: "table",
        columns: ["HIG 原则", "核心含义", "本库工程落地红线"],
        rows: [
          [
            "**目标感 Purpose**",
            "明确不做什么比做什么更重要",
            "本库仅沉淀纯净原子、图表与表单方案（21 组液态玻璃 + 67 组基础原子 + `@lec-space/ui/form` + 规划中的 `@lec-space/ui/charts`），严禁混入业务组件",
          ],
          [
            "**能动性 Agency**",
            "让用户掌控局面、可撤销、无意外",
            "可逆动作优先直接执行 + 可撤销 `Toast` / `⌘Z`；真正不可逆动作才用 `Alert` / `GlassSlideToConfirm`；异步按钮内置防连点",
          ],
          [
            "**责任感 Responsibility**",
            "安全、隐私与无障碍包容性",
            "全组件响应减弱动效、降低透明度、增强对比度三件套，不单靠颜色传达信息，遵循敏感输入隐私保护",
          ],
          [
            "**熟悉感 Familiarity**",
            "尊重既有平台习惯与空间一致性",
            "遵循 macOS 惯例：`⌘K` 检索、`⌘Z`/`⇧⌘Z` 撤销重做、`Esc` 关浮层、方向键游走、视觉一致则行为一致",
          ],
          [
            "**灵活性 Flexibility**",
            "适配多样视口、多语言与三模态输入",
            "`@ui-sdk/react` 托管键鼠/触控板/触屏，支持浏览器字号缩放、分屏自适应与 RTL 书写方向",
          ],
          [
            "**简洁 Simplicity**",
            "渐进披露，突出主路径，次级退居二线",
            "仅焦点壳层用液态玻璃；留白分组优先于分割线；次级操作收进 `GlassDropdownMenu` / `GlassMenu`",
          ],
          [
            "**匠心 Craft**",
            "间距、同心圆角、字距与阻尼经得起逐帧审视",
            "同心圆角公式、字号反向联动字距、静止 0% GPU 消耗、85 项导出与体积门禁",
          ],
          [
            "**愉悦感 Delight**",
            "前七条全部做对后的自然产物",
            "液态拉断、原位膨胀、透镜折射均与手势因果绑定，拒绝无意义的常驻晃动",
          ],
        ],
      },
      { type: "h", id: "macos-layout", text: "二、macOS 桌面拓扑、空间层级与同心圆角" },
      {
        type: "list",
        items: [
          "**三栏空间拓扑**：左侧可折叠 `Sidebar`（220~260px）负责一级集合导航；中央自适应 `Content` 坚持纯净非玻璃底板，正文阅读宽度控制在 `55~75ch`；右侧可选 `Inspector` / TOC；顶部悬浮 `Toolbar` 遵循「前导导航 · 中央核心切换 · 尾随检索与辅助」三分区，并以 **Scroll Edge 滚动渐隐** 替代生硬割裂线。",
          "**分组与渐进披露**：优先用留白和表面层级组织信息，克制使用密集分割线；高频主路径外露，低频高级选项收进折叠区或菜单；兼容 `env(safe-area-inset-*)` 安全区与分屏窄视口。",
          "**Z 轴空间秩序（Spatial Layout 桌面映射）**：严格遵守 `L0 画布 → L2 内容面 → 悬浮玻璃壳层 → 轻浮层（Popover/Menu/Tooltip） → 阻断模态（Dialog/Alert） → 顶层通知（Toast）`，禁止随意写死高 `z-index` 抢层。",
          "**指针精度与统一高度阶梯**：输入类原语统一 macOS 高度 `sm: 26px / md: 32px / lg: 38px`，常规按钮 `30/36/42px`、玻璃档 `32/40/48px`；相邻按钮至少保留 `8px` 间距防误触；触控友好场景通过透明内边距扩展热区至 `>= 44×44px`。",
          "**8px 基准节奏（4px 微距补位）**：统一使用 `--lg-space-1`（4px）至 `--lg-space-12`（48px）控制内边距与模块留白。",
          "**同心圆角公式（Concentric Corners）**：嵌套圆角必须满足 `R_inner = max(4px, R_outer - Padding)`。例如 `Dialog` 外圆角 `20px` + `12px` 内距 → 内部控件圆角 `8px`；`GlassCard` `28px` + `16px` 内距 → 内部子卡 `12px`。",
        ],
      },
      { type: "h", id: "materials", text: "三、材质分层规范（Liquid Glass vs Solid）" },
      {
        type: "note",
        text: "核心铁律：Liquid Glass 属于悬浮于内容之上的功能交互层（Functional Layer），绝不能用于长正文背景、信息列表卡片流或复杂数据表格，也禁止把两层浅色半透明玻璃直接堆叠。",
      },
      {
        type: "table",
        columns: ["材质层级", "本库对应组件 / 参数", "适用场景", "严禁场景"],
        rows: [
          [
            "**Regular 标准磨砂**",
            "`GlassCard`（默认 `blur:5, tint:0.7`）、`GlassButton(clear)`、`GlassTabs`、`GlassSelect`",
            "悬浮工具栏、主操作按钮、选项卡、气泡浮层、关键焦点摘要卡",
            "长文阅读底板、大表单、密集列表卡片流、多列表格",
          ],
          [
            "**Clear 通透折射**",
            "`GlassCard(blur:2, tint:0.35)`、`GlassSlider(restFrost:0)`",
            "仅限悬浮在高饱和图片、视频或彩色画布之上的媒体控制层（底层偏亮时加约 `35%` 暗色压暗层）",
            "密集纯文字背景（可读性会崩塌）",
          ],
          [
            "**Tinted 有色着霜**",
            "`GlassButton(tinted)`、`GlassActionButton(tinted)`、`GlassBadge`",
            "页面唯一主 CTA、高优先级状态徽标",
            "同屏超过 3 个高饱和染色玻璃按钮",
          ],
          [
            "**Transient 瞬态玻璃**",
            "`GlassSwitch`、`GlassSlider`、`GlassCheckbox`",
            "嵌于设置面板，静止克制、按住交互瞬间膨胀为折射透镜",
            "静止时大面积高模糊抢夺阅读注意力",
          ],
          [
            "**Solid 纯净表面**",
            "`src/primitives/*`（零 WebGL）",
            "表单输入、模态 Dialog、抽屉 Drawer、表格 Table、Tooltip、Toast",
            "滥用 `backdrop-filter` 制造脏灰模糊",
          ],
        ],
      },
      { type: "h", id: "color-dark", text: "四、颜色、Display P3 与深色模式层级" },
      {
        type: "p",
        text: "深色模式绝不是把白底直接反成死黑 `#000000`，而是通过 **L0 → L3 表面明度逐级抬升** + **顶部 1px 亮高光发丝边**（`--lg-surface-highlight`）来表达空间层次；同时尊重系统外观（`prefers-color-scheme` 与 `data-theme` 同步），并在广色域屏自动启用 Display P3 增强。正文字对比度 `>= 4.5:1`、大字与控件边界 `>= 3:1`，**绝不单靠颜色传达状态或错误**（必须配图标、文案或形状）。",
      },
      {
        type: "table",
        columns: ["表面层级", "浅色 Light", "深色 Dark（明度递增）", "对应 Token"],
        rows: [
          ["**L0 底层画布**", "`#fbfbfc`", "`#0b0c0e`（深沉退后，非纯黑）", "`--lg-bg`"],
          ["**L1 舞台 / 凹槽**", "`#ececee` / `#f3f3f5`", "`#121318` / `#15171c`", "`--lg-stage` / `--lg-muted`"],
          ["**L2 抬升内容面**", "`#ffffff`", "`#181a20`（明显高于 L0）", "`--lg-surface`"],
          [
            "**L3 顶层浮层**",
            "`#ffffff` + 柔阴影",
            "`#20232b` + 顶部 `rgb(255 255 255 / 0.12)` 高光边",
            "`--lg-surface-elevated`",
          ],
        ],
      },
      { type: "h", id: "typography", text: "五、字体排印规范（macOS 语义字阶）" },
      {
        type: "p",
        text: "遵循 Apple 光学排印铁律：**字距（Tracking）与行高（Leading）随字号反向联动**——大标题紧字距紧行高，正文舒适行高零字距，11~12px 微小字号加微正字距防粘连；最小可读字号底线 `11px`；字重克制（`400/500/600`，避免小字用 Thin）；所有数值、进度、指标卡与表格数字列必须开启 `font-variant-numeric: tabular-nums`。",
      },
      {
        type: "table",
        columns: ["语义层级", "Web Token / 尺寸", "行高", "字距 Tracking", "典型场景"],
        rows: [
          ["**Display**", "`clamp(1.75rem, 3vw, 2.5rem)`", "`1.12`", "`--lg-tracking-display` (`-0.03em`)", "主标题、Hero 指标"],
          ["**Title**", "`--lg-text-title` (`22px`)", "`1.25`", "`--lg-tracking-title` (`-0.02em`)", "分区标题、文档 H1"],
          ["**Lead**", "`--lg-text-lead` (`17px`)", "`1.35`", "`--lg-tracking-lead` (`-0.015em`)", "引导段落、卡片主标题"],
          ["**Body**", "`--lg-text-body` (`15px`)", "`1.55`", "`--lg-tracking-body` (`0`)", "长正文、大号控件"],
          ["**Body Sm**", "`--lg-text-body-sm` (`14px`)", "`1.50`", "`0`", "常规按钮、弹窗正文、输入框"],
          ["**UI**", "`--lg-text-ui` (`13px`)", "`1.45`", "`0`", "macOS 侧边栏、工具栏、表格行"],
          ["**Caption**", "`--lg-text-caption` (`12px`)", "`1.45`", "`--lg-tracking-caption` (`+0.01em`)", "字段说明、错误提示、表头"],
          ["**Micro**", "`--lg-text-micro` (`11px`)", "`1.35`", "`--lg-tracking-micro` (`+0.02em`)", "角标、快捷键键帽（底线）"],
        ],
      },
      { type: "h", id: "icons-images", text: "六、图标、SF 符号光学对齐、图像与状态契约" },
      {
        type: "list",
        items: [
          "**图标与 SF Symbols 对齐**：统一 SVG 矢量与 `stroke=\"currentColor\"`；尺寸阶梯 `14 / 16 / 18 / 20px`；线宽与相邻字重光学匹配，支持未选中线框 / 选中实心双态；装饰性图标必加 `aria-hidden=\"true\"`，纯图标按钮必配 `aria-label` 与 `Tooltip`。",
          "**图像铁律**：照片提供 `@2x` Retina 资源（WebP/AVIF），容器声明明确宽高或 `aspect-ratio` 杜绝 CLS；头像统一使用 `Avatar` 防破图；**严禁将关键文本烤死在图片中**（无法缩放、本地化与屏幕阅读器读取）；暗色模式下审视白底图片刺眼度。",
          "**统一状态机（`@ui-sdk` 标准）**：所有组件统一使用 `data-open`、`data-pending`、`data-disabled`、`data-invalid`、`data-highlighted`、`data-starting-style`、`data-ending-style`、`data-glass-tone`，严禁混用 `data-state`；异步按钮在内部展示旋转小圈，禁止把系统鼠标改成 `cursor: wait`。",
        ],
      },
      { type: "h", id: "writing-rtl-privacy", text: "七、编写、品牌、包容性、RTL 与隐私" },
      {
        type: "list",
        items: [
          "**编写（Writing）**：按钮使用动作导向动词（如「删除文件」「保存草稿」，禁用模糊「确定/是/否」）；列表/表格/表单的 **Section Header 统一使用 Title Case（告别旧版全大写）**；错误文案讲清「原因 + 解决动作」不责怪用户、不裸露错误码；中文使用规范全角标点，英文 macOS 标题/按钮用 Title Case、说明句用 Sentence case，按钮末尾不加句号。",
          "**品牌与包容性（Branding & Inclusion）**：品牌表达克制退后（内容优先，用 `--lg-brand` 与排印建立识别而非满屏 Logo）；默认文案与示例数据保持中立包容；按钮与导航禁止写死固定宽度以预留多语言文本膨胀（30%–100%）。",
          "**从右到左（RTL）**：优先使用 CSS 逻辑属性（`margin-inline` / `padding-inline` / `inset-inline` / `text-align: start`）；`dir=\"rtl\"` 下方向性箭头、进度条与滑块镜像翻转，时钟、对勾、播放键、数字、代码与品牌 Logo 保持不翻转。",
          "**隐私（Privacy）**：密码与令牌默认掩码、配置准确 `autocomplete`、**绝不预填密码**、禁止将敏感值写入 `data-*` 或控制台日志；系统权限仅在用户触发相关功能的上下文按需申请；录音/录屏/共享态保持常驻清晰指示。",
        ],
      },
    ],
  },
  {
    slug: "liquid-glass-spec",
    group: "start",
    title: "液态玻璃采用规范（Adopting Liquid Glass）",
    tag: "Liquid Glass",
    signature:
      "对标 Apple 官方《Adopting Liquid Glass》指南、HIG Materials 与 Custom Views 的变体选型、工具栏分组、背景延展、模态演进与合批形变规范。",
    description:
      "Liquid Glass 不是给每个盒子加模糊滤镜，而是一套悬浮于内容之上的功能层架构。本规范完整转译 Apple 官方 8 大实践维度，指导在 Web 桌面端克制、精准地采用液态玻璃。",
    blocks: [
      { type: "h", id: "lg-variants", text: "一、材质分层、双变体（Regular vs Clear）与去自定义背景" },
      {
        type: "note",
        text: "核心铁律：严禁在内容层铺设 Liquid Glass（仅滑块/开关/复选框可在按压瞬间化为瞬态玻璃）；同时移除导航栏、工具栏、分栏、Sheet 与 Popover 上冗余的自定义实色或模糊背板，避免遮挡玻璃折射或破坏滚动边缘（Scroll Edge）效果。",
      },
      {
        type: "table",
        columns: ["变体", "光学与可读性机制", "适用场景", "压暗层与红线"],
        rows: [
          [
            "**Regular（标准，默认）**",
            "模糊底层并自动调节明度以保障前景文字与图标清晰，配合 Scroll Edge 强化对比",
            "Toolbar、Sidebar、Popover、Alert、常规按钮与文字较多的浮层",
            "默认首选；严禁两层玻璃直接堆叠",
          ],
          [
            "**Clear（通透，媒体专用）**",
            "极高通透度，最大化透出底层视觉丰富的媒体内容",
            "**仅限照片、视频、高饱和彩色画布上方**的沉浸控制层",
            "底层偏亮时须在玻璃后叠加约 **35% 暗色压暗层（dimming layer）**；严禁用于密集文字底板",
          ],
          [
            "**Tinted（着色突出）**",
            "在玻璃上叠加品牌/语义染色以传达主次强调（对标 `glassProminent`）",
            "页面主 CTA、高优先级状态徽标",
            "同屏高饱和 `tinted` 玻璃按钮 `<= 3`；需具备浅/深/增强对比完整变体",
          ],
        ],
      },
      { type: "h", id: "lg-controls-nav", text: "二、控件、导航与背景延展（Controls & Navigation）" },
      {
        type: "list",
        items: [
          "**交互唤醒与标准按钮**：滑块与开关旋钮在交互瞬间化为液态玻璃；按钮流畅形变为菜单与 Popover（`useGlassPopup`）；优先使用标准玻璃按钮样式，避免为单按钮硬编码滤镜。",
          "**滚动边缘效果（Scroll Edge Effect）**：内容滚动至悬浮栏下方时，通过滚动边缘羽化柔化底层文字以保持前景控件可读（`GlassToolbar` 的 `scrollEdge`；悬浮胶囊态需左右 12% 线性渐隐羽化）。",
          "**同心圆角与自适应导航**：控件与窗口保持同心曲率 `R_inner = max(4px, R_outer - Padding)`；支持 Tab Bar ⇄ Sidebar 视口自适应及 Split View（Sidebar + Content + Inspector）连续流式缩放。",
          "**背景延展效果（Background Extension Effect）**：针对产品 Hero 图、相册或媒体页，将相邻边缘图像做镜像延展并柔和模糊铺于侧栏/检查器下方，无需真实把正文塞进侧栏底下即可实现端到端全出血视觉延伸。",
          "**Tab Bar 随滚动自动微缩**：移动端/紧凑视口向下滚动内容时可自动收起 Tab Bar 退让内容，向上回滚时展开恢复。",
        ],
      },
      { type: "h", id: "lg-menus-toolbars", text: "三、菜单与工具栏分组纪律（Menus & Toolbars）" },
      {
        type: "list",
        items: [
          "**同功能共享玻璃胶囊 + Fixed Spacer 分组**：将功能相近或作用于同一区域的操作放入同一共享玻璃胶囊（如「撤销 + 重做」一组，「批注 + 更多」一组），不同功能组之间用固定间隔（Fixed Spacer）分离成独立胶囊。",
          "**同组严禁图文混排**：共享同一玻璃背景的工具栏项**绝不混排纯图标与纯文字按钮**；常用操作优先采用标准图标减噪。",
          "**全量图标无障碍标签**：无论是否可见文字，每个工具栏图标必须声明 `aria-label`（桌面建议配 `Tooltip`）。",
          "**隐藏整项不留空洞**：条件隐藏工具栏按钮时须隐藏整个工具栏项节点，绝不只隐藏内部内容而在玻璃条中留下空白占位。",
          "**上下文菜单对齐滑动操作**：常用菜单项配标准图标加速扫视；上下文菜单顶部高频操作必须与该条目的滑动快捷操作（Swipe Actions）保持一致。",
        ],
      },
      { type: "h", id: "lg-modals-layout-search", text: "四、窗口、模态、列表排印与搜索（Windows, Modals, Layout & Search）" },
      {
        type: "list",
        items: [
          "**连续流式缩放**：窗口与分栏支持任意宽高连续平滑缩放，配合安全区避免内容撞击窗口控制条与标题栏。",
          "**Sheet 材质演进**：Sheet 采用更大圆角并审视边缘留白；**Half Sheet** 四周内缩（inset）透出底层上下文，展开至 **Full Height** 时过渡为更高不透明度的实感表面聚焦当前任务。",
          "**Action Sheet 源锚定（Source Anchoring）**：优先锚定在触发它的源控件附近内联浮现且不完全阻断外部交互（宽屏/桌面用 `GlassMenu` / `Popover` / `DropdownMenu`；移动端窄屏保留底部双卡 `ActionSheet`）。",
          "**列表宽松呼吸感 & Section Header 用 Title Case**：列表、表格与分组表单加大行高、内边距与分区圆角；**分组标题统一改用 Title Case 首字母大写，不再强制全大写（ALL CAPS）**。",
          "**搜索位置与尾端独立胶囊**：桌面端置于工具栏右上角，移动端置于底部工具栏并避让软键盘；集成在 Tab Bar 中时作为独立语义搜索胶囊置于**尾端（Trailing End）**。",
        ],
      },
      { type: "h", id: "lg-custom-perf", text: "五、自定义玻璃合批、双过渡模式与性能红线" },
      {
        type: "list",
        items: [
          "**统一容器合批渲染**：多个相邻液态玻璃必须纳入共享容器（对应 Apple `GlassEffectContainer` 与本库唯一共享 WebGL2 引擎 `src/engine/engine.ts`），既降低采样开销，又使相邻元素产生真实 SDF 融合（Blending / Union）。",
          "**双过渡模式**：位于容器融合间距内的元素切换使用 **`matchedGeometry`**（几何匹配拉丝形变，如按钮展开为菜单）；远距出现/消失使用 **`materialize`**（伴随光学材质成形，而非单一透明度淡入）。",
          "**形状与交互克制**：默认胶囊（Capsule），大面板用同心圆角矩形；仅可交互控件开启指针/触控按压流体响应，静态玻璃不乱响应按压。",
          "**多配置验收与 0% 静止功耗**：严控同屏液态玻璃数量；默认 `live={false}` 静止自动停机与离屏休眠；每次改动须在 **浅色 / 深色 × 常规 / 降低透明度 / 减弱动效 / 增强对比度** 全组合下验证。",
        ],
      },
    ],
  },
  {
    slug: "patterns-spec",
    group: "start",
    title: "交互模式规范（HIG Patterns）",
    tag: "HIG 模式",
    signature:
      "对标 Apple HIG「模式 Patterns」（25 项）的反馈分级、模态化、数据输入、加载、搜索、撤销、拖放、通知、帮助与引导交互规范。",
    description:
      "「基础」决定组件长什么样，「模式」决定用户在真实桌面级产品里如何完成任务。本规范将 Apple HIG 25 项模式按 Web 桌面适用性系统分层，明确交互红线与组件映射。",
    blocks: [
      { type: "h", id: "core-patterns", text: "一、核心高频模式（14 项 · 组件库直接承载）" },
      {
        type: "table",
        columns: ["HIG 模式", "核心交互红线", "本库组件 / 演进方向"],
        rows: [
          [
            "**数据输入 Entering data**",
            "离散选项优先选择器而非手输；**绝不**用 `placeholder` 替代 `FieldLabel`；不在首字符输入时过早报错（失焦/提交校验，修正时即时清除）；敏感字段掩码且不预填",
            "`Input` / `OTPInput` / `NumberInput` / `PasswordInput` / `DatePicker` / `Select` / `Combobox` / `Field` / `form`",
          ],
          [
            "**反馈 Feedback**",
            "四级匹配：L1 原地微态 → L2 非阻断 `Toast` → L3 行内持久 `Callout` → L4 阻断 `Alert`；禁弹窗打断无害成功；配合 `aria-live=\"polite|assertive\"`",
            "`Toast` / `GlassToast` / `Callout` / `Alert` / `Badge` / `GlassActionButton`",
          ],
          [
            "**加载 Loading**",
            "优先结构化占位拒白屏；区分确定进度与不确定进度；`< 300ms` 延迟展示加载器防闪烁；局部刷新不锁整页，长任务可取消",
            "`Progress` / `Skeleton` / `SkeletonGroup` + `pending`",
          ],
          [
            "**模态化 Modality**",
            "克制使用、**严禁模态叠模态**；清晰退出路径（动作动词 + 取消 + `Esc` + 焦点回还）；未保存草稿关闭前提示；宽屏优先非阻断 `Drawer` / `Popover`",
            "`Dialog` / `Alert` / `Drawer` / `Popover`",
          ],
          [
            "**搜索 Searching**",
            "固定入口（顶栏 + `⌘K` / `⌘F`）；输入即过滤、作用域筛选与一键清除；`Esc` 退出；空结果给明确建议而非白板",
            "`GlassSearch` / `CommandPalette` / `Combobox` / `Empty`",
          ],
          [
            "**设置 Settings**",
            "按主题分组、高频项置顶；桌面常规开关**即时生效**无需额外保存按钮；复杂项配副标题说明后果；外观/语言优先提供「跟随系统」",
            "`GroupBox` / `Switch` / `GlassSwitch` / `SegmentedControl` / `Radio`",
          ],
          [
            "**撤销和重做 Undo and redo**",
            "**能撤销就不弹窗**：可逆删除/归档直接执行并给带「撤销」的 `Toast` + 支持 `⌘Z`/`⇧⌘Z`；仅不可逆高危操作走二次确认",
            "`useUndo` / `Toast`（action）/ `GlassSlideToConfirm` / `Alert`",
          ],
          [
            "**拖放 Drag and drop**",
            "呈现提起态、悬停目标高亮/插入线、落位归位三阶段；区分移动与复制；**必须提供键盘/菜单替代路径**",
            "`FileInput`（拖拽上传）；列表排序按需扩展",
          ],
          [
            "**文件管理 File management**",
            "自动保存优先，展示同步状态；上传展示文件名/体积/校验/单文件进度与取消；删除提供撤销或二次确认；空目录给新建/拖入引导",
            "`FileInput` / `Tree` / `Breadcrumb` / `Progress` / `Empty` / `Alert`",
          ],
          [
            "**管理通知 Notifications**",
            "按紧急度分层（红点 → `Toast` → `Callout`）；同类高频通知合并限频；`Toast` 悬停暂停计时且支持手动关闭；禁冷启动索要系统通知权限",
            "`Toast` / `GlassToast` / `Badge` / `Callout`",
          ],
          [
            "**提供帮助 Offering help**",
            "界面自解释优先；按 `Field description → Tooltip（含快捷键） → Popover` 就地分层；`Tooltip` 不承载交互按钮或长段文",
            "`Tooltip` / `Popover` / `Field` / `Callout`",
          ],
          [
            "**用户引导 Onboarding**",
            "尽快进入真实产品价值，**严禁强制多页引导墙**；引导简短可跳过且不再强弹；优先采用情境微提示（对标 TipKit）",
            "`Tip` / `Carousel` / `Popover` / `Empty` / `Callout`",
          ],
          [
            "**多任务处理 Multitasking**",
            "半屏/窄屏无横向溢出；侧栏/正文/检查器独立滚动、窄屏自动转 `Drawer`；切视图保留滚动与草稿；尊重 `⌘+Click` 新标签打开",
            "`SplitView` / `ScrollArea` / `GlassSidebar` / `GlassToolbar` / `Drawer` / `Tabs` / `GlassTabs`",
          ],
          [
            "**协作和共享 Collaboration**",
            "共享权限档位直白无歧义，复制链接即时轻反馈；`Avatar` + `Mention` 清晰区分本人实心主色与他人柔淡底色",
            "`Avatar` / `Mention` / `GlassMention` / `Popover`",
          ],
        ],
      },
      { type: "h", id: "scene-patterns", text: "二、场景化桌面体验模式（8 项）" },
      {
        type: "list",
        items: [
          "**数据图表化（Charting data）**：对应规划中的 `@lec-space/ui/charts` 核心可视化体系——完整规范（用途决策、零基线、熟悉刻度、尾缘坐标对齐、全绘图区热区、双通道配色、堆叠分隔与深度无障碍 5 准则）详见独立专章「数据图表化规范（HIG Charting Data & Charts）」。",
          "**全屏显示（Going full screen）**：平滑进入/退出并永远支持 `Esc` 退出；沉浸浏览自动淡出非必要工具栏，鼠标移至边缘唤出。",
          "**启动（Launching）**：拒绝纯品牌静态开屏页阻塞首屏；首屏骨架与真实界面拓扑同构，尽快恢复上次工作上下文。",
          "**管理账户（Managing accounts）**：优先延迟登录；严格配置 `autocomplete`（`username` / `current-password` / `webauthn`）兼容密码管理器与 Passkey；最小化必填字段。",
          "**播放音频 & 播放视频（Playing audio / video）**：禁止未经交互的有声自动播放；提供完整键盘控制（空格/方向键/静音/字幕/全屏）；播放中自动淡出控件；遵守 `prefers-reduced-motion`。",
          "**打印（Printing）**：可打印视图通过 `@media print` 隐藏液态玻璃壳层/侧栏/按钮，切换高对比浅色排版，对卡片与表格行设 `break-inside: avoid`。",
          "**评分和评论（Ratings and reviews）**：禁冷启动、报错后或专注任务中途弹窗；仅在正向里程碑后克制触发，并记住拒绝选择不反复打扰。",
        ],
      },
      { type: "h", id: "native-boundaries", text: "三、原生硬件与垂类模式边界（3 项）" },
      {
        type: "list",
        items: [
          "**提供触感反馈（Playing haptics）**：Web 桌面端无 Taptic Engine，使用 `0ms` 按压微压缩（`@mixin pressable`）、物理弹簧落位与光学脉动构建「视觉触感（Visual Haptics）」替代；移动端避免滥用 `navigator.vibrate`。",
          "**直播观看 App（Live-viewing apps）**：流媒体直播垂类场景；若业务涉及实时流，遵循清晰 `Live` 语义徽标 + 控制层自动收起 + 低干扰叠加。",
          "**体能训练（Workouts）**：watchOS / HealthKit 专属硬件健康模式，对桌面 Web 组件库标注为 **N/A（不适用）**。",
        ],
      },
    ],
  },
  {
    slug: "motion-spec",
    group: "start",
    title: "动画与物理规范（Fluid Motion）",
    tag: "流体动效",
    signature:
      "基于 Apple Fluid Interfaces 的零延迟响应、全程可打断、统一物理弹簧标尺、橡胶筋边界与无障碍降级规范。",
    description:
      "优秀的界面动画不是“播放一段预设的补间视频”，而是“用户与物理对象之间的实时对话”。本规范定义了全库 CSS 轻量过渡与 WebGL2 流体物理的统一权威标尺。",
    blocks: [
      { type: "h", id: "five-laws", text: "一、流体交互五大铁律" },
      {
        type: "list",
        items: [
          "**1. 零延迟响应与视觉触感（Instant Response）**：交互反馈必须在 `pointerdown` 瞬间触发（`0ms` 延迟），严禁等到 `click` 抬起才给视觉反馈；拖拽控件必须 1:1 跟随指针并保留抓取偏移量（grab offset）。",
          "**2. 全程可打断、绝不阻塞（Interruptibility）**：任何动画进行中都可以被再次点击、反向拖回或按 `Esc` 立即接管，且必须从当前屏幕实时值（presentation value）无缝起步并继承速度，绝不因动画拖慢用户操作。",
          "**3. 空间一致性（Spatial Consistency）**：从右侧滑入的 `Drawer` 必须向右滑出；所有浮层以触发器作为 `transform-origin` 原点展开并按 `[data-side]` 偏移 `4–6px` 浮现。",
          "**4. 软边界橡胶筋（Rubber-Banding）**：拖出边界时施加渐进阻力而非生硬卡死，让用户感到「响应正常，但已经到头了」。",
          "**5. 仅动画合成层属性**：CSS 动效优先仅操作 `transform / translate / scale / opacity`；WebGL 液态引擎由 `requestAnimationFrame` 与显示器刷新率同步，静止时自动停机零消耗。",
        ],
      },
      { type: "h", id: "curves-springs", text: "二、全库统一缓动曲线与弹簧标尺" },
      {
        type: "table",
        columns: ["动效层级", "曲线 / 弹簧参数", "推荐时长 / Response", "典型应用场景"],
        rows: [
          [
            "**瞬时按压 / 轻退场**",
            "`--lg-ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`)",
            "按压 `85ms` / 轻退场 `145–160ms`",
            "`@mixin pressable` 下沉、浮层关闭、颜色与焦点环切换",
          ],
          [
            "**浮层 / 滑块 / FLIP**",
            "`--lg-ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`)",
            "浮层/滑块 `220–260ms`；抽屉/堆栈 `260–360ms`",
            "浮层展开、滑动指示块、页码 FLIP、箭头旋转、`Drawer` 边缘滑入",
          ],
          [
            "**轻弹性回弹**",
            "`--lg-ease-spring` (`cubic-bezier(0.34, 1.4, 0.64, 1)`)",
            "`200–240ms`",
            "松手回弹、Radio 白点/勾选/清除按钮弹入",
          ],
          [
            "**默认临界弹簧**",
            "`damping: 1.0`, `response: 0.3~0.4s`（无回弹）",
            "物理自然收敛",
            "常规面板位移、`GlassTabs` 透镜滑行、无甩动初速度的过渡",
          ],
          [
            "**手势惯性弹簧**",
            "`damping: ~0.8`, `response: 0.3~0.4s`（轻度回弹）",
            "物理自然收敛",
            "**仅限带初速度的手势释放**：`GlassButton` 拖拽松手、`GlassSwitch` 甩动、`Drawer` 甩动吸附",
          ],
          [
            "**WebGL 液态物理**",
            "SDF 液桥融合 + 速度拉伸 + `pulse` 果冻脉动",
            "60/120Hz 实时驱动",
            "`GlassSelect`(拉断)、`GlassPopover`(膨胀)、`GlassMenu`(倾倒)、`GlassActionButton`(液滴融合)",
          ],
        ],
      },
      { type: "h", id: "physics-formulas", text: "三、手势速度投射与橡胶筋公式" },
      {
        type: "p",
        text: "在抽屉甩动吸附、滑块边界拖拉等物理手势中，采用 Apple 官方 *Designing Fluid Interfaces* 指数衰减投射与橡胶筋阻尼公式，而非僵硬的位移阈值判定：",
      },
      {
        type: "code",
        title: "fluid-physics.ts",
        lang: "tsx",
        code: `/**
 * Apple 动量投射公式：根据释放速度预测最终停靠落点，再选择最近吸附点。
 * decelerationRate: 0.998（常规滚动手感）或 0.99（利落吸附手感）
 */
export function projectMomentum(velocityPxPerSec: number, decelerationRate = 0.998): number {
  return ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

/**
 * Apple 橡胶筋软边界公式：拖出边界越远，跟随阻尼越大，避免生硬卡死。
 */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}`,
      },
      { type: "h", id: "a11y-degrade", text: "四、无障碍降级三件套（强制内建）" },
      {
        type: "note",
        text: "减弱动态效果不等于“去掉所有状态反馈”，而是把可能诱发前庭眩晕的位移、缩放与回弹替换为柔和的纯透明度交叉渐隐。",
      },
      {
        type: "table",
        columns: ["系统偏好设置", "CSS 媒体查询", "本库强制降级行为（已内建至 tokens.scss / glass.scss）"],
        rows: [
          [
            "**减弱动态效果**",
            "`@media (prefers-reduced-motion: reduce)`",
            "停用位移/缩放/回弹/骨架扫描/跑马灯循环，保留 `120~180ms` 纯 `opacity` 交叉渐隐",
          ],
          [
            "**降低透明度**",
            "`@media (prefers-reduced-transparency: reduce)`",
            "玻璃与半透明顶栏不透明度提升至 `>= 0.96` 近实色，关闭模糊并强化 `1px` 边界（兼容系统暗色与显式暗色）",
          ],
          [
            "**增强对比度**",
            "`@media (prefers-contrast: more)`",
            "加深文字、品牌色与边框对比度、焦点环自动加粗至 `2.5px`、为玻璃宿主补足清晰外框（兼容系统暗色与显式暗色）",
          ],
        ],
      },
    ],
  },
  {
    slug: "charts-spec",
    group: "start",
    title: "数据图表化规范（HIG Charting Data & Charts）",
    tag: "HIG 图表",
    signature:
      "对标 Apple HIG《数据图表化（Charting data）》与《图表（Charts）》全章，定义 @lec-space/ui/charts 的用途决策、标记选型、坐标轴与零基线、尾缘对齐、全绘图区交互、色盲友好双通道编码及深度无障碍 5 准则。",
    description:
      "图表旨在以清晰、克制且无障碍的方式传达数据洞见，而非堆砌华丽装饰。本规范完整转译 Apple 官方姊妹规范《数据图表化》与《图表》，作为 `@lec-space/ui/charts`（`src/charts/`）的设计、研发与验收最高准绳。",
    blocks: [
      { type: "h", id: "charts-purpose", text: "一、何时画图与设计高效图表的 7 条法则" },
      {
        type: "when",
        use: [
          "基于历史或预测数值分析趋势（如流量、营收、温度变化）",
          "可视化逐渐变化的流程、系统或数量的当前状态（如负载、电量、心率）",
          "跨多个类别评估不同项目，或对比不同时期的同一项目",
        ],
        avoid: [
          "仅需展示原始数据明细、无需传达关系或辅助分析（改用可滚动、搜索和排序的列表或 `Table`）",
          "把过多维度和细节硬塞进单张图表导致视觉压迫、淹没关键关系",
          "要求用户必须悬停或点击交互后才能看懂图表的核心结论",
        ],
      },
      {
        type: "list",
        items: [
          "**首选常见熟悉图表**：优先条形图、折线图、散点图等认知门槛最低的类型；若引入新颖形态（如多层活动圆环），须配渐进引导或动画帮助用户理解。",
          "**三层视角与渐进披露**：从宏观（总计/均值摘要）、中观（子集/分组筛选）、微观（单点精确读数）三层组织信息；先给简洁高层视图，按需通过筛选、缩放或概览小图 → 详情大图展开细节。",
          "**结论型描述文字先行**：用标题、副标题和注解直接总结最重要洞见（如「未来一小时可能有小雨」），但视觉摘要不能替代结构化无障碍标签。",
          "**尺寸匹配功能与详细程度**：分析大图给足标签与交互空间；概览小图（Sparkline / 缩略预览）专注单指标快照，不强加繁杂坐标。",
          "**多图一致性 & 同数据集连续性（Continuity）**：同目的图表保持一致样式；同一数据集在概览小图与展开大图之间必须沿用**相同的图表类型、颜色、标记形态、注解与描述语言**。",
        ],
      },
      { type: "h", id: "charts-anatomy-marks", text: "二、图表剖析（Anatomy）与标记选型（Marks）" },
      {
        type: "table",
        columns: ["标记类型", "核心语义与适用任务", "工程红线与组合策略"],
        rows: [
          [
            "**条形（Bar）**",
            "跨类别数值对比、局部占整体比例、随时间分桶的总和（如每日步数/订单量）",
            "**Y 轴下界必须从 `0` 起步**；堆叠条形图相邻色块间必加 `1–2px` 视觉分隔缝",
          ],
          [
            "**折线（Line）**",
            "随时间连续变化，用斜率揭示变化幅度与总体趋势",
            "远离零区的细微波动可用非零动态 Y 轴；多序列必叠加线型/点形区分",
          ],
          [
            "**点（Point / Scatter）**",
            "展示离散单点、双变量相关性、离群值与群集分布",
            "不同系列必配不同几何点形（圆/方/三角/空心），绝不单靠颜色区分",
          ],
          [
            "**组合标记（Composed）**",
            "折线 + 顶部点标记（趋势兼顾单点聚焦）、折线/条形 + 垂直标尺 `Rule`（游标/参考阈值）",
            "组合须服务明确叙事意图，禁止堆砌无意义装饰图层",
          ],
        ],
      },
      { type: "h", id: "charts-axes-layout", text: "三、坐标轴、零基线、熟悉刻度与前缘对齐" },
      {
        type: "list",
        items: [
          "**固定范围 vs 动态范围**：天然有明确上下界的指标（如电量 `0%–100%`）用固定范围；波动跨度大且需填满绘图区的数据（如每日步数）用动态范围。",
          "**零基线精准决策**：条形图必须以 `0` 为 Y 轴下界避免夸大比例差异；远离零区的折线/散点（如心率 55–145 bpm）从 `0` 起步会压扁重要差异，应采用合理的非零动态下界并明确标注。",
          "**熟悉刻度数列**：刻度与网格线仅采用人类一眼可推断步长的数列（`1 / 2 / 5 × 10^n`，如 `0, 5, 10`），严禁 `1, 6, 11` 等反直觉间隔。",
          "**网格线按交互克制减噪**：具备悬停/拖拽读数的交互式图表应减少网格线密度并降低标签视重（`--lg-fg-faint`），让数据标记成为唯一视觉主角。",
          "**前缘齐平与尾缘 Y 轴（Trailing Edge）**：图表前缘应与页面标题及周围视图前缘严格齐平；**推荐将 Y 轴与垂直网格标签置于尾缘（LTR 右侧）**避免左侧宽窄不一的刻度把前缘推歪，紧凑环境下缩短刻度文本并将长单位上提至标题；全量数值必开 `tabular-nums`。",
        ],
      },
      { type: "h", id: "charts-interaction-color", text: "四、全绘图区热区、键盘导览与色盲友好配色" },
      {
        type: "list",
        items: [
          "**全绘图区大热区擦洗（Scrubbing）**：细小数据点与窄条形极难精准命中，**必须将点击与滑动热区扩展至整个绘图区**，支持指针拖移/悬停连续吸附最近数据点并 0ms 响应、全程可打断。",
          "**可预测逻辑键盘导航**：支持沿逻辑维度（如 X 轴时序）的 `ArrowLeft` / `ArrowRight` / `Home` / `End` 顺畅导览，绝不在 DOM 间乱跳；超大型数据集默认按摘要子集/分桶移动焦点。",
          "**重要变化多通道感知**：数据或坐标轴范围变动时用克制动画辅助追踪，同时必须通过 `aria-live=\"polite\"` 告知屏幕阅读器及关闭动画（`prefers-reduced-motion`）的用户。",
          "**双通道编码与堆叠分隔**：**绝不单靠颜色区分数据**，必须叠加点形、线型、图案或直接标签；堆叠条形、环图等连续色块间必须加 `1–2px` 背景色分隔缝；深/浅色与增强对比下图形边界 `>= 3:1`、文本 `>= 4.5:1`。",
        ],
      },
      { type: "h", id: "charts-a11y-arch", text: "五、深度无障碍（对标 VoiceOver + Audio Graphs）与架构红线" },
      {
        type: "note",
        text: "强制红线：纯视觉参考用的坐标轴和刻度文本必须标记 `aria-hidden=\"true\"`，避免屏幕阅读器逐个朗读无上下文的刻度数字噪声；图表数据由结构化概述与标记无障碍标签清晰承载。",
      },
      {
        type: "list",
        items: [
          "**图表级概述 + 按目的定粒度**：概述需阐明标题、图表类型、各坐标轴含义、上下界与宏观摘要（支持等价无障碍数据表与可选 Web Audio 声化）；精确查询图（如步数）逐标记设标签，地形轮廓图按区段汇总，按钮内缩略小图仅设 1 个简洁总标签。",
          "**无障碍标签 5 条硬准则**：① **上下文前置**（如「6 月 6 日，8,420 步」，不重复轴名）；② **禁主观形容词**（禁「迅速」「逐渐」「几乎」，只报真实数值）；③ **禁模糊缩写**（用「6 月 6 日」而非「6/6」，用「60 分钟/60 米」而非「60m」）；④ **描含义不描外观**（报「收缩压/舒张压」，不报「红色/蓝色」）；⑤ **全应用轴序一致**（统一先 X 轴后 Y 轴）。",
          "**`@lec-space/ui/charts` 架构纯洁**：零 WebGL2（严禁抢占液态玻璃引擎上下文）、零 Three.js、零 Tailwind；内容区纯净无玻璃底板（不套 `GlassCard`），默认高分语义化 SVG（超大数据量按需 Canvas2D + 无障碍 DOM 层）；`@media print` 自动切高对比浅底清晰描边并加 `break-inside: avoid`。",
        ],
      },
    ],
  },
];
