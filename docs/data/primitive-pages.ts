import type { DocPage } from "./types";

/**
 * 全部基础无玻璃原语与矢量图标集文档（单源配置，按 Apple HIG 七大类归组）。
 * 纯 CSS Modules（*.module.scss）+ @ui-sdk/react 行为内核，零 WebGL、零重型滤镜，
 * 为表单、弹窗、数据阅读等高信息密度区域提供清晰克制的中性灰底座。
 */
export const PRIMITIVE_PAGES: DocPage[] = [
  {
    slug: "input",
    group: "primitives",
    category: "selection",
    title: "Input 输入框与文本域",
    exportName: "Input",
    subpath: "input",
    tag: "无玻璃",
    signature: "纯净高对比单行/多行文本输入原子，支持前后缀组合、一键清空与自适应增高。",
    description:
      "封装 `@ui-sdk/react/input` 与 `@ui-sdk/react/textarea`，自动响应外层 `<Field>` 的 `invalid`、`disabled` 与无障碍标注。包含 `InputGroup`、`InputAddon`、`InputClear` 与 `Textarea`。",
    hero: { id: "primitive-input-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "一切表单录入、配置编辑、多行备注等高频文本输入场景",
          "需要带协议前缀、图标装饰或一键清空按钮的组合输入",
        ],
        avoid: [
          "跨图层全局命令式搜索框（请使用液态玻璃 `GlassSearch`）",
        ],
      },
      {
        type: "install",
        subpath: "input",
        imports: ["Input", "InputGroup", "InputAddon", "InputClear", "Textarea"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "输入框高度与字号档位（30px / 36px / 42px）。",
          },
          {
            name: "value / defaultValue",
            type: "string",
            description: "受控或非受控文本值。",
          },
          {
            name: "onValueChange",
            type: "(value: string) => void",
            description: "值变化回调（比原生 onChange 更简洁）。",
          },
          {
            name: "invalid",
            type: "boolean",
            default: "false",
            description: "显式标记错误校验态，自动呈现红色描边与焦点环。",
          },
          {
            name: "autoResize",
            type: "boolean",
            default: "false",
            description: "（Textarea）根据输入行数自动撑高。",
          },
        ],
      },
    ],
  },
  {
    slug: "field",
    group: "primitives",
    category: "selection",
    title: "Field 表单字段",
    exportName: "Field",
    subpath: "field",
    tag: "无玻璃",
    signature: "自动串联 Label、Control、Description 与 Error 的无障碍表单容器。",
    description:
      "基于 `@ui-sdk/react/field`，自动生成 `htmlFor`、`aria-describedby` 与校验错误展示逻辑；附带原生 `<fieldset>` 分组（`FieldSet` / `FieldLegend`）与排布容器 `FieldGroup`。",
    hero: { id: "primitive-field-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "所有包含标签、辅助说明或校验错误提示的表单字段",
          "需要整组联动禁用控件时使用 `FieldSet disabled`",
        ],
        avoid: [
          "无需标签与校验反馈的孤立工具栏搜索输入",
        ],
      },
      {
        type: "install",
        subpath: "field",
        imports: [
          "Field",
          "FieldLabel",
          "FieldDescription",
          "FieldError",
          "FieldSet",
          "FieldLegend",
          "FieldGroup",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "invalid",
            type: "boolean",
            description: "（Field）标记当前字段校验失败并触发 `FieldError` 展示。",
          },
          {
            name: "disabled",
            type: "boolean",
            description: "（Field / FieldSet）联动禁用内部输入控件。",
          },
          {
            name: "required",
            type: "boolean",
            default: "false",
            description: "（FieldLabel）在标签右侧展示红色必填星号。",
          },
          {
            name: "orientation",
            type: '"vertical" | "horizontal"',
            default: '"vertical"',
            description: "（FieldGroup）组内多个字段的排列方向。",
          },
        ],
      },
    ],
  },
  {
    slug: "dialog",
    group: "primitives",
    category: "presentation",
    title: "Dialog 对话框与浮动面板",
    exportName: "Dialog / FloatingPanel",
    subpath: "dialog",
    tag: "无玻璃",
    signature:
      "基于浏览器原生 Top Layer 的纯净模态对话框与非模态浮动面板（FloatingPanel），支持异步关闭与边沿停靠。",
    description:
      "默认以模态方式呈现并内建焦点陷阱、滚动锁定与 `DialogClose action` 异步等待保护；使用 `FloatingPanel`（或 `<Dialog modal={false}>`）搭配 `placement` 可构建不锁背景滚动的页内查找条、新建评论框等非模态浮窗。",
    hero: { id: "primitive-dialog-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "需要打断当前任务并聚焦完成的表单编辑、配置创建、风险确认（默认 `Dialog`）",
          "编辑器页内查找替换条、选区评论输入、辅助检查器等允许同时操作底层页面的非模态浮窗（`FloatingPanel` + `placement=\"top-end\"`）",
          "可通过 `DialogTrigger render={<GlassButton />}` 与液态玻璃触发器无缝搭配",
        ],
        avoid: [
          "与触发按钮位置强绑定的轻提示（请使用 `GlassPopover` / `Popover`）",
          "单向非阻断状态反馈（请使用 `Toast`）",
          "严禁在模态 Dialog 内再嵌套打开模态 Dialog",
        ],
      },
      {
        type: "install",
        subpath: "dialog",
        imports: [
          "Dialog",
          "FloatingPanel",
          "DialogTrigger",
          "DialogBackdrop",
          "DialogContent",
          "DialogHeader",
          "DialogTitle",
          "DialogDescription",
          "DialogFooter",
          "DialogClose",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "open / defaultOpen",
            type: "boolean",
            description: "（Dialog）受控或非受控开启状态。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "（DialogContent）对话框最大宽度档位（22rem / 28rem / 36rem）。",
          },
          {
            name: "variant",
            type: '"secondary" | "primary" | "ghost" | "icon"',
            default: '"secondary"',
            description: "（DialogClose）关闭按钮外观风格。",
          },
          {
            name: "action",
            type: "() => void | Promise<unknown>",
            description: "（DialogClose）关闭前执行的动作；返回 Promise 时保持窗口开启直至完成。",
          },
        ],
      },
    ],
  },
  {
    slug: "drawer",
    group: "primitives",
    category: "presentation",
    title: "Drawer 抽屉",
    exportName: "Drawer",
    subpath: "drawer",
    tag: "无玻璃",
    signature: "四方向边缘滑入抽屉，支持物理跟手拖拽关闭与防露底过冲衬底。",
    description:
      "基于 `@ui-sdk/react/drawer`，支持 `bottom` / `top` / `left` / `right` 四个方向、顶部药丸抓手 `DrawerHandle` 与 `snapPoints` 吸附档位。",
    hero: { id: "primitive-drawer-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "侧边详情面板、移动端底部操作表、文档站移动端侧边目录",
          "需要不完全遮挡上下文的边缘滑入工作面板",
        ],
        avoid: [
          "需要强聚焦居中决策的确认弹窗（请使用 `Dialog`）",
        ],
      },
      {
        type: "install",
        subpath: "drawer",
        imports: [
          "Drawer",
          "DrawerTrigger",
          "DrawerBackdrop",
          "DrawerContent",
          "DrawerHandle",
          "DrawerHeader",
          "DrawerTitle",
          "DrawerDescription",
          "DrawerFooter",
          "DrawerClose",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "side",
            type: '"bottom" | "top" | "left" | "right"',
            default: '"bottom"',
            description: "（Drawer）抽屉滑入的屏幕边缘方向。",
          },
          {
            name: "snapPoints",
            type: "SnapPoint[]",
            description: "（Drawer）可选的拖拽吸附高度点列表。",
          },
          {
            name: "modal",
            type: "boolean",
            default: "true",
            description: "（Drawer）是否为模态抽屉。",
          },
          {
            name: "DrawerHandle",
            type: "PartProps<'button'>",
            description: "空子元素时默认渲染顶部药丸抓手，支持键盘步进切换吸附点。",
          },
        ],
      },
    ],
  },
  {
    slug: "tooltip",
    group: "primitives",
    category: "presentation",
    title: "Tooltip 文字提示",
    exportName: "Tooltip",
    subpath: "tooltip",
    tag: "无玻璃",
    signature: "零 WebGL 开销的轻量高对比提示气泡，内置平台自适应快捷键标签。",
    description:
      "基于 `@ui-sdk/react/tooltip` 实现视口碰撞自动翻转与连续悬浮瞬时切换（`data-instant`），支持反色高对比与浅底描边两种风格。",
    hero: { id: "primitive-tooltip-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "纯图标按钮的名称说明与快捷键提示（如 `⌘K` / `Ctrl+K`）",
          "补充简短只读名词解释",
        ],
        avoid: [
          "内部包含按钮、链接或表单等交互元素（请使用 `GlassPopover`）",
        ],
      },
      {
        type: "install",
        subpath: "tooltip",
        imports: ["Tooltip", "TooltipTrigger", "TooltipContent", "TooltipShortcut"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "tone",
            type: '"contrast" | "surface"',
            default: '"contrast"',
            description: "（TooltipContent）高对比反色或浅底描边样式。",
          },
          {
            name: "side",
            type: '"top" | "bottom" | "left" | "right"',
            default: '"top"',
            description: "（TooltipContent）优先展示方位，空间不足自动翻转。",
          },
          {
            name: "sideOffset",
            type: "number",
            default: "6",
            description: "（TooltipContent）与触发元素的间距（px）。",
          },
          {
            name: "shortcut",
            type: "string",
            description: "（TooltipShortcut）快捷键字符串，例如 `Mod+K`，自动按系统格式化。",
          },
          {
            name: "lines / label",
            type: "number / ReactNode",
            default: "1 / —",
            description: "（OverflowTooltip）最大展示行数与自定义气泡文案；仅在文本真实溢出截断时弹出提示。",
          },
        ],
      },
      { type: "h", id: "overflow-tooltip", text: "溢出自适应提示（OverflowTooltip）" },
      {
        type: "demo",
        id: "primitive-overflow-tooltip",
        title: "仅在文本发生溢出截断时弹出提示气泡",
        backdrop: "neutral",
      },
    ],
  },
  {
    slug: "toast",
    group: "primitives",
    category: "presentation",
    title: "Toast 轻提示",
    exportName: "ToastRegion",
    subpath: "toast",
    tag: "无玻璃",
    signature: "命令式堆栈轻提示系统：悬浮自动展开、支持手势滑动关闭与 Promise 态。",
    description:
      "在应用根节点挂载一次 `<ToastRegion />` 即可在任意位置调用 `toast()`、`toast.success()`、`toast.warning()`、`toast.error()` 与 `toast.promise()`。",
    hero: { id: "primitive-toast-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "保存成功、复制完成、网络异常、异步任务完成等非阻断全局通知",
          "需要附带单步“撤销（Undo）”动作的轻量反馈",
        ],
        avoid: [
          "必须由用户阅读并明确确认的阻断性风险提示（请使用 `Dialog`）",
        ],
      },
      {
        type: "install",
        subpath: "toast",
        imports: ["ToastRegion", "toast"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "side",
            type: '"top" | "bottom"',
            default: '"bottom"',
            description: "（ToastRegion）堆栈停靠在视口顶部或底部。",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"end"',
            description: "（ToastRegion）水平停靠位置；Electron 桌面端推荐使用 `side=\"top\" align=\"center\"` 避开左右窗口控制按钮。",
          },
          {
            name: "toast.success / warning / error / info",
            type: "(title, options?) => id",
            description: "按语义类型触发带内置图标的轻提示，支持 `description` 与 `action`。",
          },
          {
            name: "toast.promise",
            type: "(promise, { loading, success, error })",
            description: "自动追踪异步 Promise 生命周期并原地平滑切换文案与状态图标。",
          },
          {
            name: "toast.loading / toast.update",
            type: "(title, options?) => id / (id, options) => boolean",
            description: "手动发起常驻加载通知并按返回 `id` 原地更新为成功/失败态，适合导入任务等异步流。",
          },
        ],
      },
      { type: "h", id: "toast-update", text: "按 ID 原地更新（loading → success）" },
      {
        type: "demo",
        id: "primitive-toast-update",
        title: "先返回 loading ID，任务完成后按 ID 原地更新",
        backdrop: "neutral",
      },
    ],
  },
  {
    slug: "avatar",
    group: "primitives",
    category: "content",
    title: "Avatar 头像与头像组",
    exportName: "Avatar / AvatarGroup",
    subpath: "avatar",
    tag: "无玻璃",
    signature: "支持图片防闪烁占位、首字母兜底与堆叠溢出计数（AvatarGroup）的基础头像原语。",
    description:
      "基于 `@ui-sdk/react/avatar`，图片在完全加载就绪前保持隐藏并自动展示 `fallback`，配合 `AvatarGroup` 可一键呈现协作者/贡献者堆叠头像与 `+N` 折叠计数。",
    hero: { id: "primitive-avatar-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "用户账号头像、协作者列表、评论作者标识",
          "文档版本贡献者、日程参与人与页面验证人堆叠头像展示（`AvatarGroup`）",
        ],
        avoid: [
          "展示大幅封面图或商品海报（请使用 `@lec-space/ui/image` 并声明明确宽高比）",
        ],
      },
      {
        type: "install",
        subpath: "avatar",
        imports: ["Avatar", "AvatarGroup", "AvatarImage", "AvatarFallback"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "size",
            type: '"sm" | "md" | "lg" | "xl"',
            default: '"md"',
            description: "尺寸规格（28px / 36px / 44px / 56px）。",
          },
          {
            name: "shape",
            type: '"circle" | "rounded"',
            default: '"circle"',
            description: "圆形或圆角矩形轮廓。",
          },
          {
            name: "src / alt",
            type: "string",
            description: "快捷图片地址与替代文本。",
          },
          {
            name: "fallback",
            type: "ReactNode",
            description: "无图片或加载失败时显示的兜底内容（如姓名缩写）。",
          },
        ],
      },
    ],
  },
  {
    slug: "separator",
    group: "primitives",
    category: "layout",
    title: "Separator 分割线",
    exportName: "Separator",
    subpath: "separator",
    tag: "无玻璃",
    signature: "极简 1px 发丝分割线（291 B），支持水平与纵向语义分隔。",
    description:
      "基于 `@ui-sdk/react/separator`，使用统一设计 Token `--lg-border` 绘制，支持无障碍 `decorative` 标记。",
    hero: { id: "primitive-separator-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "separator",
        imports: ["Separator"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "分割线方向。",
          },
          {
            name: "decorative",
            type: "boolean",
            default: "false",
            description: "设为 `true` 时对屏幕阅读器隐藏，仅作视觉装饰。",
          },
        ],
      },
    ],
  },
  {
    slug: "progress",
    group: "primitives",
    category: "status",
    title: "Progress 进度与加载",
    exportName: "Progress",
    subpath: "progress",
    tag: "无玻璃",
    signature: "覆盖确定进度、不确定扫描、环形加载与骨架屏占位的一体化加载原子组。",
    description:
      "全部动效均遵循 `prefers-reduced-motion: reduce` 无障碍规范，`Progress` 基于 `@ui-sdk/react/progress` 自动维护 `aria-valuenow`。",
    hero: { id: "primitive-progress-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "文件上传、构建部署进度（`Progress`）",
          "按钮或局部区域加载中（`Spinner`）",
          "首屏异步卡片与列表结构占位（`Skeleton`）",
        ],
        avoid: [
          "需要用户手动拖动调节的数值控件（请使用 `GlassSlider`）",
        ],
      },
      {
        type: "install",
        subpath: "progress",
        imports: [
          "Progress",
          "ProgressLabel",
          "ProgressValue",
          "ProgressTrack",
          "ProgressIndicator",
          "Spinner",
          "Skeleton",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "value",
            type: "number | null",
            description: "（Progress）当前进度值；传 `null` 自动进入不确定扫描态。",
          },
          {
            name: "tone",
            type: '"default" | "brand" | "success" | "warning" | "danger"',
            default: '"default"',
            description: "（Progress）语义强调色。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "（Spinner）加载环直径（14px / 18px / 24px）。",
          },
          {
            name: "shape / width / height",
            type: '"rect" | "text" | "circle"',
            default: '"rect"',
            description: "（Skeleton）骨架块形状与快捷尺寸。",
          },
          {
            name: "visible / label / spinnerSize",
            type: 'boolean / ReactNode / "sm" | "md" | "lg"',
            default: '— / — / "md"',
            description: "（LoadingOverlay）局部非阻断加载遮罩显隐、提示文案与图标规格。",
          },
        ],
      },
      { type: "h", id: "loading-overlay", text: "局部非阻断加载遮罩（LoadingOverlay）" },
      {
        type: "demo",
        id: "primitive-loading-overlay",
        title: "覆盖卡片或表格局部区域，不阻塞页面其他操作",
        backdrop: "neutral",
      },
    ],
  },
  {
    slug: "typography",
    group: "primitives",
    category: "content",
    title: "Typography 排版",
    exportName: "Heading",
    subpath: "typography",
    tag: "无玻璃",
    signature: "严格对齐 tokens.scss 语义字阶的 Heading、Text、Code 与 Kbd 排版原子。",
    description:
      "内置中英文混排无衬线与等宽字体栈，所有字号与颜色层级均满足 WCAG >= 4.5:1 对比度要求。",
    hero: { id: "primitive-typography-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "typography",
        imports: ["Heading", "Text", "Code", "Kbd"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "Heading.as / size",
            type: '"h1"~"h4" / "display" | "title" | "section" | "card"',
            default: '"h2" / "title"',
            description: "将语义标签与视觉字阶解耦，保证合理的标题大纲层级。",
          },
          {
            name: "Text.size",
            type: '"lead" | "body" | "sm" | "ui" | "caption" | "micro"',
            default: '"sm"',
            description: "正文语义字号。",
          },
          {
            name: "Text.tone",
            type: '"default" | "muted" | "faint" | "brand" | "success" | "warning" | "danger"',
            default: '"default"',
            description: "文本语义色彩。",
          },
          {
            name: "Code / Kbd",
            type: "原生 code / kbd 属性",
            description: "分别渲染行内等宽代码徽章与带微立体底边的快捷键键帽。",
          },
          {
            name: "Link / Anchor",
            type: 'tone / underline / external',
            default: '"brand" / "hover" / false',
            description: "语义超链接原语，内置焦点环、下划线策略与外链安全属性。",
          },
          {
            name: "VisuallyHidden",
            type: "ComponentPropsWithoutRef<'span'>",
            description: "无障碍读屏可见、视觉隐藏原语。",
          },
        ],
      },
      { type: "h", id: "links-a11y", text: "链接（Link / Anchor）与读屏隐藏（VisuallyHidden）" },
      {
        type: "demo",
        id: "primitive-typography-links",
        title: "语义链接色调、下划线策略与无障碍读屏辅助",
        backdrop: "neutral",
      },
    ],
  },
  {
    slug: "table",
    group: "primitives",
    category: "content",
    title: "Table 表格",
    exportName: "Table",
    subpath: "table",
    tag: "无玻璃",
    signature: "零业务逻辑的语义化基础表格，支持横向溢出保护与紧凑密度模式。",
    description:
      "你当前浏览的整站 API 属性表就是由它渲染的。保持零排序/分页/业务请求耦合，复杂业务 DataTable 将沉淀于独立业务组件包。",
    hero: { id: "primitive-table-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "文档 API 属性表、参数对照表、轻量结构化清单",
          "作为上层业务 DataTable 组件的纯渲染视图底座",
        ],
        avoid: [
          "不要往原子 Table 内塞入业务分页器、远程查询或特定业务列渲染逻辑",
        ],
      },
      {
        type: "install",
        subpath: "table",
        imports: [
          "Table",
          "TableHeader",
          "TableBody",
          "TableFooter",
          "TableRow",
          "TableHead",
          "TableCell",
          "TableCaption",
        ],
      },
      { type: "h", id: "table-interactive", text: "粘性表头、列排序与选中行" },
      {
        type: "demo",
        id: "primitive-table-interactive",
        title: "支持点击列头排序、点击行高亮与窄屏 data-label 折叠卡片",
        backdrop: "neutral",
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "compact",
            type: "boolean",
            default: "false",
            description: "开启紧凑单元格内边距（7px 10px），适合高密度参数对照。",
          },
          {
            name: "stickyHeader / maxHeight",
            type: "boolean / number | string",
            default: "false",
            description: "开启粘性吸顶表头并限定容器滚动最大高度。",
          },
          {
            name: "responsiveCards",
            type: "boolean",
            default: "false",
            description: "窄屏 `<640px` 自动依据 `TableCell` 的 `label` / `data-label` 折叠为纵排卡片。",
          },
          {
            name: "sortable / sortDirection / onSort",
            type: 'boolean / "asc" | "desc" | false / () => void',
            default: "false",
            description: "（TableHead）列排序按钮、排序箭头高亮与 `aria-sort` 语义标注。",
          },
          {
            name: "interactive / selected",
            type: "boolean",
            default: "false",
            description: "（TableRow）可点击行态与选中高亮态。",
          },
          {
            name: "wrapperClassName",
            type: "string",
            description: "外层带圆角边框与横向滚动容器的附加类名。",
          },
        ],
      },
    ],
  },
  {
    slug: "plain-button",
    group: "primitives",
    category: "menus",
    title: "Button 基础按钮与按钮组",
    exportName: "Button / IconButton / CloseButton / ButtonGroup",
    subpath: "plain-button",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 内容区标准无玻璃按钮家族：含推按钮、纯图标按钮、关闭按钮与无缝贴合按钮组。",
    description:
      "基于 `@ui-sdk/react/button`，零 WebGL，提供 `Button`、`IconButton`（强制 `aria-label` 与 `active` 激活态）、`CloseButton` 以及 `ButtonGroup`（水平/垂直拼接），适用于表单、表格行操作与富文本固定工具栏。",
    hero: { id: "primitive-button-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "表单内部提交/取消、表格行内操作、弹窗按钮与高密度设置页控件",
          "富文本工具栏、对齐切换、撤销重做等需要内容区零 WebGL 按钮组的场景（`ButtonGroup` + `IconButton`）",
        ],
        avoid: [
          "悬浮于彩色画布或页面核心焦点入口的液态主按钮（请使用 `GlassButton` / `GlassButtonGroup`）",
          "同一个 `ButtonGroup` 内不要混排纯图标按钮与纯文字按钮",
        ],
      },
      {
        type: "install",
        subpath: "plain-button",
        imports: ["Button", "IconButton", "CloseButton", "ButtonGroup"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "variant",
            type: '"default" | "primary" | "secondary" | "destructive" | "ghost"',
            default: '"default"',
            description: "按钮视觉风格。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "macOS 桌面高度档位（26px / 32px / 38px）。",
          },
          {
            name: "shape",
            type: '"rounded" | "pill"',
            default: '"rounded"',
            description: "同心圆角或药丸形态。",
          },
          {
            name: "onClick",
            type: "() => void | Promise<unknown>",
            description: "返回 Promise 时自动防连点并在按钮内展示加载旋转小圈。",
          },
        ],
      },
    ],
  },
  {
    slug: "radio",
    group: "primitives",
    category: "selection",
    title: "RadioGroup 单选组",
    exportName: "RadioGroup",
    subpath: "radio",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 Toggles - Radio Buttons：蓝色实心圆点选中态与完整方向键循环导航。",
    description:
      "封装 `@ui-sdk/react/radio`，自动参与原生表单提交与外层 `<Field>` 禁用联动，支持垂直与水平两种排布。",
    hero: { id: "primitive-radio-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "radio",
        imports: ["RadioGroup", "RadioItem"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "value / defaultValue",
            type: "T",
            description: "（RadioGroup）受控或非受控当前选中值。",
          },
          {
            name: "orientation",
            type: '"vertical" | "horizontal"',
            default: '"vertical"',
            description: "（RadioGroup）单选项排列方向。",
          },
          {
            name: "label / description",
            type: "ReactNode",
            description: "（RadioItem）单选项标题与辅助说明。",
          },
        ],
      },
    ],
  },
  {
    slug: "segmented-control",
    group: "primitives",
    category: "selection",
    title: "SegmentedControl 分段器",
    exportName: "SegmentedControl",
    subpath: "segmented-control",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 内容区无玻璃 Segmented Control：凹槽底板、细竖线分隔与微立体白色滑块。",
    description:
      "相比悬浮导航用的 `GlassTabs`，本组件专为表单、设置面板与检查器内容区设计，零 WebGL、紧凑高效。",
    hero: { id: "primitive-segmented-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "segmented-control",
        imports: ["SegmentedControl"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "options",
            type: "SegmentedOption<T>[]",
            description: "分段选项数组，支持 `value`、`label`、`icon`、`disabled`。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "紧凑高度档位（22px / 26px / 32px 项高）。",
          },
          {
            name: "shape / fullWidth",
            type: '"rounded" | "pill" / boolean',
            default: '"rounded" / false',
            description: "圆角风格与是否等宽撑满容器。",
          },
        ],
      },
    ],
  },
  {
    slug: "stepper",
    group: "primitives",
    category: "selection",
    title: "Stepper 数值步进器",
    exportName: "Stepper",
    subpath: "stepper",
    tag: "macOS 27",
    signature:
      "完整覆盖 macOS 27 三种 Stepper 形态（内嵌 Inside / 外置 Outside / 独立 Standalone）。",
    description:
      "基于 `@ui-sdk/react/number-input`，支持上下键精细步进、按住连发、Shift 大步长与 `tabular-nums` 等宽数字。",
    hero: { id: "primitive-stepper-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "stepper",
        imports: ["Stepper"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "variant",
            type: '"inside" | "outside" | "standalone"',
            default: '"inside"',
            description: "对齐 macOS 27 套件的三种步进器外观结构。",
          },
          {
            name: "value / defaultValue",
            type: "number | null",
            description: "受控或非受控当前数值。",
          },
          {
            name: "min / max / step",
            type: "number",
            description: "数值边界与步进增量，支持 `largeStep`（Shift 步进）。",
          },
        ],
      },
    ],
  },
  {
    slug: "group-box",
    group: "primitives",
    category: "layout",
    title: "GroupBox 设置盒",
    exportName: "GroupBox",
    subpath: "group-box",
    tag: "macOS 27",
    signature:
      "macOS 27 系统设置标志性圆角分组盒与左右对齐设置行，自动绘制内缩发丝分割线。",
    description:
      "告别单调的上下堆叠表单，在桌面设置页与检查器中以极高信息密度优雅排布开关、步进器、分段器与按钮。",
    hero: { id: "primitive-group-box-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "group-box",
        imports: ["GroupBox", "FormRow"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "title / description",
            type: "ReactNode",
            description: "（GroupBox）分组容器上方标题与说明。",
          },
          {
            name: "label / description",
            type: "ReactNode",
            description: "（FormRow）左侧设置项名称与副文案；`children` 自动靠右对齐。",
          },
        ],
      },
    ],
  },
  {
    slug: "alert",
    group: "primitives",
    category: "presentation",
    title: "Alert 确认警告框",
    exportName: "Alert",
    subpath: "alert",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 居中紧凑确认弹窗：48px 图标位 + 居中标题文案 + 竖向/并排确认动作。",
    description:
      "基于 `@ui-sdk/react/alert-dialog`：点击遮罩不会误关闭，强制用户明确做出选择，并支持异步 `action` Promise 防连点。",
    hero: { id: "primitive-alert-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "alert",
        imports: [
          "Alert",
          "AlertTrigger",
          "AlertBackdrop",
          "AlertContent",
          "AlertIcon",
          "AlertTitle",
          "AlertDescription",
          "AlertActions",
          "AlertAction",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "tone",
            type: '"default" | "warning" | "danger"',
            default: '"default"',
            description: "（AlertIcon）顶部 48px 图标槽位语义色。",
          },
          {
            name: "layout",
            type: '"stacked" | "row"',
            default: '"stacked"',
            description: "（AlertActions）macOS 经典竖向满宽按钮或左右并排（Side-by-side）。",
          },
          {
            name: "variant / action",
            type: '"secondary" | "primary" | "destructive" / () => Promise',
            description: "（AlertAction）按钮风格与关闭前异步动作。",
          },
        ],
      },
    ],
  },
  {
    slug: "plain-card",
    group: "primitives",
    category: "layout",
    title: "Card 内容卡片",
    exportName: "Card",
    subpath: "plain-card",
    tag: "常用原语",
    signature:
      "内容区无玻璃卡片原语：默认 / 浮起 / 浅灰三档表面，支持快捷头部与可点击微抬反馈。",
    description:
      "严格遵循 Apple HIG 分层原则：看板指标卡、应用导航卡、工坊卡片与设置管理模块使用本组件承载信息，将 `GlassCard` 留给浮层焦点。",
    hero: { id: "primitive-card-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "工作台 Bento 看板卡片、应用导航卡、工坊卡片、设置面板分组卡片",
        ],
        avoid: [
          "需要浮在彩色壁纸/画布之上折射背后内容的悬浮面板（请使用 `GlassCard`）",
        ],
      },
      {
        type: "install",
        subpath: "plain-card",
        imports: [
          "Card",
          "CardHeader",
          "CardTitle",
          "CardDescription",
          "CardAction",
          "CardContent",
          "CardFooter",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "variant",
            type: '"default" | "elevated" | "muted"',
            default: '"default"',
            description: "卡片表面层级：标准白/L1 卡、浮起阴影卡或浅灰内嵌卡。",
          },
          {
            name: "padding",
            type: '"none" | "sm" | "md" | "lg"',
            default: '"md"',
            description: "卡片内边距档位（0 / 12 / 16 / 20px）。",
          },
          {
            name: "interactive",
            type: "boolean",
            default: "false",
            description: "开启可点击悬停微抬与描边高亮反馈。",
          },
          {
            name: "title / description / action",
            type: "ReactNode",
            description: "快捷头部插槽，传入即自动渲染标准 `CardHeader` 与 `CardContent`。",
          },
        ],
      },
    ],
  },
  {
    slug: "tags-input",
    group: "primitives",
    category: "selection",
    title: "TagsInput 标签输入",
    exportName: "TagsInput",
    subpath: "tags-input",
    tag: "Token Field",
    signature:
      "对标 macOS Token Field 的自由文本标签输入原语：支持回车/分隔符即时成片、多行粘贴拆分、去重脉冲与自定义校验。",
    description:
      "零 WebGL、纯 CSS Modules 构建，适用于批量邮箱邀请、SSO 允许域名、考勤 IP/CIDR 列表与自由关键词录入。完整保护中文 IME 组合选词阶段，空输入框支持 `Backspace` / 左右方向键游走删改标签。",
    hero: { id: "primitive-tags-input", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "tags-input",
        imports: ["TagsInput"],
      },
      {
        type: "when",
        use: [
          "批量录入自由文本项（成员邀请邮箱、允许域名、IP/CIDR 网段、自定义文章标签）",
          "需要直接粘贴逗号、分号、Tab 或换行分隔列表并一次性校验拆分的表单字段",
        ],
        avoid: [
          "仅允许从已知固定候选集多选时，请优先使用带下拉检索的 `Combobox`（`ComboboxChips`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "string[]", description: "受控或非受控标签数组" },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "最小高度阶梯（26px / 32px / 38px），换行自然撑高" },
          { name: "maxTags", type: "number", description: "最多可添加的标签数量（传入时自动显示右侧计数）" },
          { name: "allowDuplicates", type: "boolean", default: "false", description: "是否允许重复项；关闭时重复输入会对已有标签脉冲提示" },
          { name: "splitChars", type: "readonly string[]", default: '[",", "，", ";", "；"]', description: "键入时自动提交标签的分隔符集合" },
          { name: "acceptPasteSplit / addOnBlur", type: "boolean", default: "true", description: "粘贴多段文本自动拆分；失焦自动提交当前草稿" },
          { name: "validate / onReject", type: "fn", description: "自定义格式校验（返回 true 或错误文案）及拒绝回调" },
          { name: "clearable / disabled / readOnly / invalid", type: "boolean", description: "一键清空、禁用、只读与校验异常态" },
        ],
      },
    ],
  },
  {
    slug: "tag",
    group: "primitives",
    category: "content",
    title: "Tag 标签与筛选胶囊",
    exportName: "Tag",
    subpath: "tag",
    tag: "常用原语",
    signature:
      "零 WebGL 语义状态胶囊与可点选 Filter Chips：6 种语义色、3 种形态与可关闭/筛选模式。",
    description:
      "适用于状态标识（如 `在岗 10 人`、`小游戏`、`已内嵌`）与列表二级筛选条（如 `全部年级`、`Web`、`Godot`），搭配 `TagGroup` 自动流式换行。",
    hero: { id: "primitive-tag-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "tag",
        imports: ["Tag", "TagGroup"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "tone",
            type: '"neutral" | "brand" | "success" | "warning" | "danger" | "purple"',
            default: '"neutral"',
            description: "语义色调。",
          },
          {
            name: "variant",
            type: '"soft" | "outline" | "solid"',
            default: '"soft"',
            description: "柔底、细描边或实色强调形态。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "胶囊高度（20px / 24px / 28px）。",
          },
          {
            name: "selected / onPress",
            type: "boolean / MouseEventHandler",
            description: "传入 `onPress` 自动切换为可键盘聚焦的筛选胶囊（Filter Chip）。",
          },
          {
            name: "onRemove",
            type: "() => void",
            description: "传入后展示移除小叉按钮。",
          },
        ],
      },
    ],
  },
  {
    slug: "callout",
    group: "primitives",
    category: "status",
    title: "Callout 页内提示横幅",
    exportName: "Callout",
    subpath: "callout",
    tag: "常用原语",
    signature:
      "页内常驻状态反馈条（替代旧版内联 Message）：5 种语义色、默认状态图标、操作槽与可关闭。",
    description:
      "用于表单报错、权限不足说明、环境校验提示与风险警示等需要持久停留在内容区的状态反馈；临时飘浮通知请用 `Toast` / `GlassToastRegion`。",
    hero: { id: "primitive-callout-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "callout",
        imports: ["Callout"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "tone",
            type: '"info" | "success" | "warning" | "danger" | "neutral"',
            default: '"info"',
            description: "提示语义色与默认内置图标。",
          },
          {
            name: "title",
            type: "ReactNode",
            description: "加粗主标题（短提示可直接仅传 `children`）。",
          },
          {
            name: "action / onClose",
            type: "ReactNode / () => void",
            description: "右侧尾随操作插槽与可选关闭按钮。",
          },
        ],
      },
    ],
  },
  {
    slug: "empty",
    group: "primitives",
    category: "status",
    title: "Empty 空状态",
    exportName: "Empty",
    subpath: "empty",
    tag: "常用原语",
    signature:
      "轻量空数据占位原语：图标 + 标题 + 引导文案 + 行动按钮，支持卡片紧凑与整页三档密度。",
    description:
      "统一全平台所有空列表、未导入数据、搜索无结果与初始化引导的视觉占位。",
    hero: { id: "primitive-empty-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "empty",
        imports: ["Empty"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "title / description",
            type: "ReactNode",
            description: "空态主标题与补充说明。",
          },
          {
            name: "icon",
            type: "ReactNode | null",
            description: "自定义图标；不传显示默认收件箱图标，传 `null` 隐藏。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "紧凑卡片态、常规态或整页大留白态。",
          },
          {
            name: "action",
            type: "ReactNode",
            description: "底部主引导按钮槽位。",
          },
        ],
      },
    ],
  },
  {
    slug: "combobox",
    group: "primitives",
    category: "selection",
    title: "Combobox 可搜索选择",
    exportName: "Combobox",
    subpath: "combobox",
    tag: "常用原语",
    signature:
      "基于 @ui-sdk/react/combobox：即时输入过滤、匹配字 <mark> 高亮、键盘导航、清空与多选 Chips。",
    description:
      "替代手写搜索下拉框（如成员选择器、课程/集群选择器）：内置 Top-Layer 定位、方向键循环导航、无匹配空态与完整 ARIA 语义。",
    hero: { id: "primitive-combobox-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "combobox",
        imports: [
          "Combobox",
          "ComboboxControl",
          "ComboboxInput",
          "ComboboxClear",
          "ComboboxTrigger",
          "ComboboxContent",
          "ComboboxList",
          "ComboboxItem",
          "ComboboxItemText",
          "ComboboxItemIndicator",
          "ComboboxEmpty",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "value / defaultValue / onValueChange",
            type: "T | T[] | null",
            description: "受控或非受控选中值（开启 `multiple` 时为数组）。",
          },
          {
            name: "query / onQueryChange",
            type: "string / (q: string) => void",
            description: "搜索关键词受控接口（默认由内核自动按选项文本过滤）。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "（ComboboxControl）对齐桌面输入规范的 26px / 32px / 38px 高度。",
          },
        ],
      },
    ],
  },
  {
    slug: "statistic",
    group: "primitives",
    category: "content",
    title: "Statistic 指标数值",
    exportName: "Statistic",
    subpath: "statistic",
    tag: "常用原语",
    signature:
      "看板核心数字展示原语：tabular-nums 等宽排印、前后缀单位、涨跌趋势胶囊与进度条插槽。",
    description:
      "面向工作台看板、积分余额、专注计时与目标完成率，所有数字强制等宽避免实时跳动。",
    hero: { id: "primitive-statistic-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "statistic",
        imports: ["Statistic"],
      },
      { type: "h", id: "glass-combo", text: "搭配 GlassCard 组成液态玻璃指标卡" },
      {
        type: "p",
        text: "`Statistic` 本身是无底色排印原语：放进 `Card` 就是白底看板卡，放进 `GlassCard` 立刻成为悬浮液态玻璃指标卡，无需维护两套重复组件。",
      },
      {
        type: "demo",
        id: "primitive-statistic-glass",
        backdrop: "orbs",
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "label / value",
            type: "ReactNode",
            description: "指标名称与核心数值。",
          },
          {
            name: "prefix / suffix",
            type: "ReactNode",
            description: "前缀符号（如 ¥）与后缀单位（如 分 / 小时）。",
          },
          {
            name: "trend / trendLabel",
            type: '"up" | "down" | "flat" / ReactNode',
            description: "涨跌趋势方向与胶囊文案。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "数值字号阶梯。",
          },
        ],
      },
    ],
  },
  {
    slug: "pagination",
    group: "primitives",
    category: "navigation",
    title: "Pagination 分页器",
    exportName: "Pagination",
    subpath: "pagination",
    tag: "常用原语",
    signature:
      "基于 @ui-sdk/react/pagination：固定槽位长度防跳动、省略号折叠、链接/按钮双模式。",
    description:
      "一行传入 `total` 与 `pageSize`（或 `pageCount`）即可开箱使用，也支持通过子部件自由定制翻页布局，适用于博客、题库与发布历史列表。",
    hero: { id: "primitive-pagination-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "pagination",
        imports: ["Pagination"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "page / defaultPage / onPageChange",
            type: "number / (page: number) => void",
            default: "1",
            description: "当前页码（从 1 起）与翻页回调。",
          },
          {
            name: "pageCount / total & pageSize",
            type: "number",
            description: "总页数，或传入总条数与每页条数自动换算。",
          },
          {
            name: "size / showEdges",
            type: '"sm" | "md" / boolean',
            default: '"md" / false',
            description: "按钮尺寸与是否展示首页/末页快捷按钮。",
          },
        ],
      },
    ],
  },
  {
    slug: "mention",
    group: "primitives",
    category: "selection",
    title: "Mention 提及与 @ 输入",
    exportName: "Mention",
    subpath: "mention",
    tag: "常用原语",
    signature:
      "涵盖 `@提及` 语义胶囊（Mention / MentionGroup）与 `@` / `#` 触发的原子富文本输入框（MentionInput）。",
    description:
      "既支持完整平替旧版 `@lec-space/liquidglass` 的行内成员胶囊与多人 `+N` 折叠列表，又内置基于 `@ui-sdk/react/token-input` + `trigger-menu` 的光标跟随提及编辑器，支持中文无空格触发、原子退格删除与 `[@姓名](mention:id)` 编解码。",
    hero: { id: "primitive-mention-input", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "mention",
        imports: ["Mention", "MentionGroup", "MentionInput", "toText"],
      },
      { type: "h", id: "pills", text: "展示胶囊与多人折叠列表（Mention / MentionGroup）" },
      {
        type: "p",
        text: "适用于工坊作者署名、更新日志提交者、通知中心关联成员与小组值日列表；传入 `onClick` 自动变为可聚焦交互胶囊（悬停轻浮 + 头像微放 + 按压缩放），同时兼容 `small`/`regular` 旧版尺寸名实现零成本迁移。",
      },
      {
        type: "demo",
        id: "primitive-mention-pills",
        backdrop: "neutral",
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "name / avatar / self",
            type: "string / string / boolean",
            default: "self: false",
            description: "（Mention）展示名称、同心圆头像（自动首字兜底）与是否提及自己（`self=true` 呈实色强调蓝+纯白字）。",
          },
          {
            name: "prefix / size / tone",
            type: 'string / "sm" | "md" / MentionTone',
            default: '"" / "md" / "accent"',
            description: "（Mention）默认不显示冗余 `@` 前缀（引用频道/文档可传 `#`），尺寸兼容 `small`/`regular`。",
          },
          {
            name: "items / maxVisible / onSelect",
            type: "MentionGroupItem[] / number / (item) => void",
            description: "（MentionGroup）多人胶囊列表、超量折叠为 `+N` 与点击回调。",
          },
          {
            name: "options / triggers",
            type: "MentionOption[] / MentionTriggerConfig[]",
            description: "（MentionInput）单触发 `@` 候选项，或多触发符配置（如 `@` 成员 + `#` 应用/文档）。",
          },
          {
            name: "value / defaultValue / onValueChange",
            type: "TokenInputValue",
            description: "（MentionInput）富文本片段与原子 Token 数组，配合 `toText` / `fromText` 与后端互转。",
          },
          {
            name: "tokenDeletion / submitShortcut",
            type: '"select" | "whole" | "revert" / "mod+enter" | "enter"',
            default: '"select" / "mod+enter"',
            description: "（MentionInput）退格删除胶囊策略与快捷键提交方式（中文输入法合成安全）。",
          },
        ],
      },
    ],
  },
  {
    slug: "plain-checkbox",
    group: "primitives",
    category: "selection",
    title: "Checkbox 复选框",
    exportName: "Checkbox / CheckboxGroup",
    subpath: "plain-checkbox",
    tag: "无玻璃",
    signature: "内容区零 WebGL 复选框与多选分组原语，支持半选态、瞬时按压回弹与键盘导航。",
    description:
      "基于 `@ui-sdk/react/checkbox` 构建的 macOS 27 无玻璃复选框，适用于 B 端长表单、权限矩阵与表格行勾选，支持 `CheckboxGroup` 多选数组受控。",
    hero: { id: "primitive-checkbox", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "plain-checkbox", imports: ["Checkbox", "CheckboxGroup"] },
      {
        type: "props",
        rows: [
          { name: "checked / defaultChecked", type: 'boolean | "indeterminate"', description: "受控或非受控勾选状态，支持半选态" },
          { name: "onCheckedChange", type: "(checked: CheckedState) => void", description: "勾选状态变更回调" },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "控件尺寸：sm(16px) / md(18px)" },
          { name: "options / value / onValueChange", type: "CheckboxGroupOption[] / T[]", description: "（CheckboxGroup）多选选项列表与选中值数组" },
        ],
      },
    ],
  },
  {
    slug: "plain-switch",
    group: "primitives",
    category: "selection",
    title: "Switch 开关",
    exportName: "Switch",
    subpath: "plain-switch",
    tag: "无玻璃",
    signature: "内容区零 WebGL 布尔开关，按下拇指呈现 Apple 原生横向拉伸微动效。",
    description:
      "基于 `@ui-sdk/react/switch` 的无玻璃实心开关，适合表单配置项与高密度设置列表，零 WebGL 上下文开销。",
    hero: { id: "primitive-switch", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "plain-switch", imports: ["Switch"] },
      {
        type: "props",
        rows: [
          { name: "checked / defaultChecked", type: "boolean", description: "受控或非受控开关状态" },
          { name: "onCheckedChange", type: "(checked: boolean) => void", description: "状态变更回调" },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "尺寸阶梯：sm(20px高) / md(24px高)" },
          { name: "label / description / labelSide", type: 'ReactNode / "left" | "right"', default: '"right"', description: "关联标签、辅助说明与标签朝向" },
        ],
      },
    ],
  },
  {
    slug: "plain-select",
    group: "primitives",
    category: "selection",
    title: "Select 下拉选择",
    exportName: "Select",
    subpath: "plain-select",
    tag: "无玻璃",
    signature: "高密度 B 端表单专用零 WebGL 下拉选择器，支持首字检索与触发侧方向浮现。",
    description:
      "基于 `@ui-sdk/react/select` 封装的 macOS 27 无玻璃下拉菜单，内置键盘首字检索（typeahead）、选项描述与 `renderEnd` 尾部扩展槽位。",
    hero: { id: "primitive-select", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "plain-select", imports: ["Select"] },
      {
        type: "props",
        rows: [
          { name: "options", type: "readonly SelectOption<T>[]", description: "选项列表（含 value / label / description / disabled）" },
          { name: "value / defaultValue", type: "T | null", description: "受控或非受控当前选中值" },
          { name: "onValueChange", type: "(value: T | null) => void", description: "选中值变化回调" },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "触发器高度档位：30px / 36px / 42px" },
          { name: "invalid / disabled", type: "boolean", default: "false", description: "校验异常态或禁用态" },
        ],
      },
    ],
  },
  {
    slug: "number-input",
    group: "primitives",
    category: "selection",
    title: "NumberInput 数字输入",
    exportName: "NumberInput",
    subpath: "number-input",
    tag: "无玻璃",
    signature: "支持千分位 Intl 格式化、前后缀单位、范围钳制与 tabular-nums 对齐的数字输入框。",
    description:
      "基于 `@ui-sdk/react/number-input` 封装，适合金额、配额、数量等 B 端表单输入场景；支持方向键步进、上下限约束与失焦提交回调。",
    hero: { id: "primitive-number-input", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "number-input", imports: ["NumberInput"] },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue", type: "number | null", description: "受控或非受控数值（空输入时为 null）" },
          { name: "onValueChange / onValueCommit", type: "(value: number | null) => void", description: "实时变化与失焦/回车提交回调" },
          { name: "min / max / step", type: "number", default: "step=1", description: "允许范围与步长" },
          { name: "prefix / suffix / format", type: "ReactNode / Intl.NumberFormatOptions", description: "前后缀单位（如 ¥ / 元）与区域数字格式化配置" },
        ],
      },
    ],
  },
  {
    slug: "password-input",
    group: "primitives",
    category: "selection",
    title: "PasswordInput 密码输入",
    exportName: "PasswordInput",
    subpath: "password-input",
    tag: "无玻璃",
    signature: "切换明文/密文不丢光标位置、提交自动恢复密文的无玻璃密码输入框。",
    description:
      "基于 `@ui-sdk/react/password-input` 封装，原生兼容系统密码管理器与 `autoComplete`，支持 `showToggle` 显隐眼睛按钮。",
    hero: { id: "primitive-password-input", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "password-input", imports: ["PasswordInput"] },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue", type: "string", description: "受控或非受控密码字符串" },
          { name: "onValueChange / onBlur", type: "(value: string) => void / () => void", description: "值变更与失焦回调" },
          { name: "showToggle", type: "boolean", default: "true", description: "是否展示明文切换按钮" },
          { name: "autoComplete", type: "string", default: '"current-password"', description: "浏览器自动填充提示" },
        ],
      },
    ],
  },
  {
    slug: "calendar",
    group: "primitives",
    category: "selection",
    title: "Calendar 内联月历",
    exportName: "Calendar",
    subpath: "calendar",
    tag: "嵌入式日历",
    signature:
      "独立可嵌入的 macOS 27 月历原语：支持单选/区间/多选、年月下拉快跳、日程事件标记点与侧栏迷你尺寸。",
    description:
      "基于 `@ui-sdk/react/calendar` 构建，零 WebGL 与零第三方日期库；单 Tab 焦点、方向键跨月漫游与 `tabular-nums` 对齐，既可作为侧栏常驻迷你月历（`size=\"sm\"`），也可配合 `bordered={false}` 直接嵌入多维表格或自定义 Popover。",
    hero: { id: "primitive-calendar", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "calendar",
        imports: ["Calendar", "createCalendarController"],
      },
      {
        type: "when",
        use: [
          "日程侧栏常驻迷你月历（`size=\"sm\"` + `markers` 日程小圆点提示）",
          "嵌入多维表格单元格、筛选弹层或排期看板的日期/区间选择（`bordered={false}`）",
          "跨年份快速跳转场景（`captionLayout=\"dropdown\"` + `showTodayButton`）",
        ],
        avoid: [
          "常规表单输入日期请优先使用带键盘输入与弹出层的 `DatePicker` / `DateRangePicker`",
          "复杂课程表或 24 小时多人排班画布属于垂类日程模块，不应强行塞入基础月历原语",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "mode", type: '"single" | "range" | "multiple"', default: '"single"', description: "选择模式：单日、日期区间或多日" },
          { name: "value / defaultValue / onValueChange", type: "CalendarValue", description: "受控或非受控选中值（ISO 日期字符串、区间元组或字符串数组）" },
          { name: "month / defaultMonth / onMonthChange", type: "string", description: "受控或非受控展示月份（`YYYY-MM`）" },
          { name: "captionLayout", type: '"label" | "dropdown"', default: '"label"', description: "头部导航形态：纯年月标题或复用本库 Select 的带物理动效年月下拉快跳" },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "紧凑迷你月历（sm）或标准月历（md）" },
          { name: "bordered", type: "boolean", default: "true", description: "是否展示卡片描边；嵌入外部 Popover 时可关闭" },
          { name: "months", type: "number", default: "1", description: "并排展示的月份数量（1~3）" },
          { name: "markers", type: "Record<string, CalendarDayMarkerInput>", description: "按 `YYYY-MM-DD` 挂载 1~3 枚日程语义圆点（支持语义 tone 或自定义 color）" },
          { name: "showTodayButton / footer", type: "boolean / ReactNode", default: "false", description: "底部「今天」快捷跳转按钮及自定义扩展内容插槽" },
          { name: "renderDay", type: "(cell: CalendarGridCell) => ReactNode", description: "自定义日格内容渲染钩子" },
        ],
      },
    ],
  },
  {
    slug: "date-picker",
    group: "primitives",
    category: "selection",
    title: "DatePicker 日期与区间",
    exportName: "DatePicker / DateRangePicker",
    subpath: "date-picker",
    tag: "无玻璃",
    signature: "零第三方日期库依赖：支持键盘直输解析、双月区间悬停预览与快捷预设。",
    description:
      "基于 `@ui-sdk/react/date-picker` 封装，输出标准无时区偏移的 ISO 字符串（`YYYY-MM-DD` 或 `[startISO, endISO]`），默认中文区域与 `tabular-nums` 等宽数字对齐。",
    hero: { id: "primitive-date-picker", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "date-picker",
        imports: ["DatePicker", "DateRangePicker", "DateTimePicker", "WeekPicker"],
      },
      { type: "h", id: "datetime-week", text: "日期时间（DateTimePicker）与周选择（WeekPicker）" },
      {
        type: "demo",
        id: "primitive-date-time-week",
        title: "替代原生 datetime-local 与 week 输入框",
        backdrop: "neutral",
      },
      {
        type: "props",
        rows: [
          { name: "value / onValueChange", type: "string | null 或 [string, string] | null", description: "单日 ISO 字符串、起止区间、`YYYY-MM-DDTHH:mm` 或 ISO 周 `YYYY-Www`" },
          { name: "min / max / unavailable", type: "string / DateMatchers", description: "最小/最大可选日期与禁用日期规则（支持周末、区间、函数）" },
          { name: "presets", type: "DatePickerPresetItem[]", description: "面板底部的快捷日期/区间预设按钮" },
          { name: "months", type: "1 | 2", default: "2", description: "（DateRangePicker）并排显示的月份数" },
          { name: "granularity", type: '"minute" | "second"', default: '"minute"', description: "（DateTimePicker）时间精度" },
          { name: "formatLabel", type: "(info: IsoWeekInfo) => string", description: "（WeekPicker）自定义已选周次的展示文案，支持回传起止周一/周日" },
        ],
      },
    ],
  },
  {
    slug: "plain-badge",
    group: "primitives",
    category: "status",
    title: "Badge 角标",
    exportName: "Badge",
    subpath: "plain-badge",
    tag: "无玻璃",
    signature: "从 Dock 拆出的零 WebGL 未读计数与状态红点原语，支持包裹边角定位与独立行内展示。",
    description:
      "面向图标按钮、头像、Tab 标签与 `GlassDockItem` 复用的通用角标原语；内置 `max`（如 `99+`）数值封顶、`tabular-nums` 等宽数字、纯红点呼吸脉冲、表面隔离环与微弹簧入场。",
    hero: { id: "primitive-badge", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "plain-badge", imports: ["Badge"] },
      {
        type: "when",
        use: [
          "图标按钮、头像、Dock 应用项或导航菜单右上角的未读消息计数与红点提醒",
          "列表尾部或 Tab 旁边的独立数量胶囊、在线脉冲圆点",
        ],
        avoid: [
          "需要液态玻璃流光跑马灯的营销微标请使用 `@lec-space/ui/badge`（`GlassBadge`）",
          "多字文本分类标签请使用 `@lec-space/ui/tag`（`Tag`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "count / max / showZero", type: "number / number / boolean", default: "max=99, showZero=false", description: "未读计数、封顶上限（自动展示 `99+`）与零值显隐控制" },
          { name: "content", type: "ReactNode", description: "自定义短文案（如 `\"新\"`、`\"BETA\"`），优先级高于 `count`" },
          { name: "dot / pulse", type: "boolean", default: "false", description: "纯圆点模式与呼吸脉冲光环（自动响应 `prefers-reduced-motion`）" },
          { name: "tone", type: '"danger" | "brand" | "success" | "warning" | "neutral"', default: '"danger"', description: "语义色调，默认与 Dock 角标一致采用 `--lg-danger`" },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "尺寸阶梯：`sm`（16px，对齐 Dock）或 `md`（18px）" },
          { name: "placement / overlap / offset / ring", type: '"top-end" | "top-start" | "bottom-end" | "bottom-start"（兼容 top-right 等） / "rectangular" | "circular" / [number, number] / boolean', default: '"top-end" / "rectangular"', description: "包裹子元素时的逻辑锚定角位（兼容 RTL）、外轮廓几何（圆形头像传 `circular` 自动贴合圆周 45°）、像素微调与 `2px` 表面裁切隔离环" },
        ],
      },
    ],
  },
  {
    slug: "file-input",
    group: "primitives",
    category: "selection",
    title: "FileInput 文件上传",
    exportName: "FileInput",
    subpath: "file-input",
    tag: "无玻璃",
    signature: "支持拖拽投放、剪贴板粘贴、类型体积拦截与键盘导航附件列表的文件上传控件。",
    description:
      "基于 `@ui-sdk/react/file-input` 封装，提供 `dropzone` 拖拽区与 `button` 轻量按钮两种形态，内置 `data-drag-accept` / `data-drag-reject` 实时拖拽反馈与 `formatFileSize` 格式化工具。",
    hero: { id: "primitive-file-input", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "file-input", imports: ["FileInput", "formatFileSize"] },
      {
        type: "props",
        rows: [
          { name: "value / onValueChange", type: "File[] / (files: File[]) => void", description: "受控文件数组与变更回调" },
          { name: "variant", type: '"dropzone" | "button"', default: '"dropzone"', description: "拖拽投放区或紧凑按钮形态" },
          { name: "accept / multiple / maxFiles / maxSize", type: "string | string[] / boolean / number", description: "类型白名单、多选开关、数量上限与单文件字节数限制" },
          { name: "onReject", type: "(rejected: FileRejection[]) => void", description: "文件被类型/大小/数量规则拦截时的回调" },
        ],
      },
    ],
  },
  {
    slug: "skeleton",
    group: "primitives",
    category: "status",
    title: "Skeleton 骨架屏",
    exportName: "Skeleton / SkeletonGroup",
    subpath: "skeleton",
    tag: "HIG 加载",
    signature: "对标 Apple HIG 加载模式的结构化占位原语，零 WebGL、纯合成层扫光并内置 aria-busy 语义容器。",
    description:
      "在异步数据加载期间立即呈现内容轮廓以消除白屏与布局抖动（CLS）；支持矩形、圆形与多行文本（末行自动 68% 收尾），并在 `prefers-reduced-motion` 下平滑降级为静态柔和底面。",
    hero: { id: "primitive-skeleton", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "skeleton", imports: ["Skeleton", "SkeletonGroup"] },
      {
        type: "when",
        use: [
          "首屏、详情卡片、列表项等已知布局轮廓的异步加载占位",
          "需要配合 `SkeletonGroup` 在加载完成瞬间无缝切入真实内容并向读屏器播报状态",
        ],
        avoid: [
          "预计 300ms 内完成的极短操作（避免闪现骨架屏造成视觉抖动）",
          "已知确切进度的上传/导出任务请使用 `Progress` 或 `CircularProgress`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "variant / shape", type: '"rect" | "text" | "circle"', default: '"rect"', description: "占位形态（`shape` 为兼容旧版 `progress` 导出的别名）" },
          { name: "width / height / radius", type: "number | string", description: "自定义宽、高与圆角（数字默认按 px 处理）" },
          { name: "lines", type: "number", default: "1", description: "`variant=\"text\"` 时渲染的行数，末行按 68% 宽度自然收尾" },
          { name: "animated", type: "boolean", default: "true", description: "是否启用 GPU 合成层扫光（减弱动效模式下自动关闭）" },
          { name: "loading / fallback / label", type: "boolean / ReactNode / string", default: 'loading=true, label="正在加载内容"', description: "（SkeletonGroup）控制加载态切换、骨架占位节点与屏幕阅读器播报文本" },
        ],
      },
    ],
  },
  {
    slug: "accordion",
    group: "primitives",
    category: "layout",
    title: "Accordion 手风琴与披露",
    exportName: "Accordion / Disclosure",
    subpath: "accordion",
    tag: "HIG 渐进披露",
    signature: "基于 @ui-sdk/react/accordion 与 collapsible 的渐进披露折叠原语，支持动态高度可打断展开与 4 种 macOS 外观。",
    description:
      "对标 Apple HIG 渐进披露与设置模式，将低频高级选项或帮助说明优雅收纳在可折叠小节中；内置方向键导航、旋转指示箭头与 `hiddenUntilFound` 页内查找自动展开。",
    hero: { id: "primitive-accordion", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "accordion",
        imports: [
          "Accordion",
          "AccordionItem",
          "AccordionTrigger",
          "AccordionContent",
          "Disclosure",
          "DisclosureTrigger",
          "DisclosureContent",
        ],
      },
      {
        type: "when",
        use: [
          "macOS 风格设置分组、FAQ 帮助问答与多节参数折叠区（`Accordion`）",
          "右侧 Inspector 检查器或表单底部单个「高级选项」折叠区块（`Disclosure`）",
        ],
        avoid: [
          "仅有 2~4 个高频平行视图切换时请改用 `SegmentedControl` 或 `GlassTabs`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "variant", type: '"default" | "bordered" | "separated" | "ghost"', default: '"bordered"', description: "（Accordion）分隔线、一体化卡片、独立分组卡片或 Inspector 紧凑无框风格" },
          { name: "value / defaultValue / onValueChange", type: "string[]", description: "（Accordion）受控或非受控展开项键值数组" },
          { name: "multiple / collapsible", type: "boolean / boolean", default: "false / true", description: "（Accordion）是否允许同时展开多项、以及单选模式下是否允许全部收起" },
          { name: "meta / hideChevron", type: "ReactNode / boolean", default: "hideChevron=false", description: "（Trigger）标题右侧状态摘要与是否隐藏默认旋转箭头" },
          { name: "open / defaultOpen / onOpenChange / bordered", type: "boolean", default: "bordered=false", description: "（Disclosure）单节折叠受控状态与是否带卡片外框" },
        ],
      },
    ],
  },
  {
    slug: "plain-dropdown-menu",
    group: "primitives",
    category: "menus",
    title: "DropdownMenu 下拉菜单",
    exportName: "DropdownMenu",
    subpath: "plain-dropdown-menu",
    tag: "无玻璃",
    signature: "内容区零 WebGL 下拉菜单，支持动作项、复选、单选、二级子菜单、快捷键回显与危险项语义分层。",
    description:
      "基于 `@ui-sdk/react/menu` 的纯净内容区菜单，采用 `12px / 8px` 同心圆角与原生 Top Layer 定位，适用于列表行「…」、卡片更多操作等遵循材质克制的正文区域。",
    hero: { id: "primitive-dropdown-menu", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "plain-dropdown-menu",
        imports: [
          "DropdownMenu",
          "DropdownMenuTrigger",
          "DropdownMenuContent",
          "DropdownMenuItem",
          "DropdownMenuCheckboxItem",
          "DropdownMenuRadioGroup",
          "DropdownMenuRadioItem",
          "DropdownMenuSub",
          "DropdownMenuSubTrigger",
          "DropdownMenuSubContent",
          "DropdownMenuSeparator",
        ],
      },
      {
        type: "when",
        use: [
          "列表项、卡片右上角、表格行内收纳次级操作的纯净无玻璃菜单",
          "需要勾选态、互斥排序、二级子菜单与快捷键回显的内容区操作集合",
        ],
        avoid: [
          "顶部悬浮导航栏或 Dock 上的焦点交互菜单请使用 `@lec-space/ui/dropdown-menu`（液态玻璃版）",
          "表单值选择请使用 `@lec-space/ui/plain-select`（`Select`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "受控或非受控展开状态" },
          { name: "side / align / sideOffset", type: '"top" | "bottom" | "left" | "right" / "start" | "center" | "end" / number', default: "sideOffset=6", description: "（Content）浮层相对触发器的方向、对齐与像素间距" },
          { name: "icon / mirrorIcon / shortcutHint / destructive", type: "ReactNode / boolean / string / boolean", description: "（Item）前导图标、RTL 镜像、快捷键提示与危险语义高亮" },
          { name: "checked / onCheckedChange", type: "boolean", description: "（CheckboxItem）复选菜单项状态" },
          { name: "value / onValueChange", type: "string", description: "（RadioGroup）互斥单选菜单组当前值" },
        ],
      },
    ],
  },
  {
    slug: "context-menu",
    group: "primitives",
    category: "menus",
    title: "ContextMenu 右键菜单",
    exportName: "ContextMenu",
    subpath: "context-menu",
    tag: "HIG 桌面菜单",
    signature: "在指针处按右键、长按或键盘 Shift+F10 唤出的桌面级上下文菜单，零 WebGL、支持子菜单与无障碍替代路径。",
    description:
      "基于 `@ui-sdk/react/menu` 的 `MenuContextTrigger` 构建，专为桌面文件卡片、画布对象与列表项提供自然上下文操作，同时满足 Apple HIG「拖放」模式对键盘/菜单替代路径的无障碍要求。",
    hero: { id: "primitive-context-menu", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "context-menu",
        imports: [
          "ContextMenu",
          "ContextMenuTrigger",
          "ContextMenuContent",
          "ContextMenuItem",
          "ContextMenuCheckboxItem",
          "ContextMenuRadioGroup",
          "ContextMenuRadioItem",
          "ContextMenuSub",
          "ContextMenuSubTrigger",
          "ContextMenuSubContent",
          "ContextMenuSeparator",
        ],
      },
      {
        type: "when",
        use: [
          "桌面级文件卡片、画布元素、大纲节点与列表行的右键快捷操作",
          "为拖拽排序、移动或复制提供完整的键盘（`Shift+F10`）与菜单替代路径",
        ],
        avoid: [
          "绝不把核心唯一入口只藏在右键菜单中，高频主动作应保留可见按钮或工具栏入口",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "受控或非受控展开状态" },
          { name: "children", type: "ReactNode", description: "（ContextMenuTrigger）包裹任意响应右键与长按的目标区域" },
          { name: "icon / mirrorIcon / shortcutHint / destructive", type: "ReactNode / boolean / string / boolean", description: "（ContextMenuItem）前导图标、RTL 镜像、快捷键提示与危险态" },
        ],
      },
    ],
  },
  {
    slug: "command-palette",
    group: "primitives",
    category: "navigation",
    title: "CommandPalette 命令面板",
    exportName: "CommandPalette / Command",
    subpath: "command-palette",
    tag: "HIG ⌘K 搜索",
    signature: "对标 macOS Spotlight 的全局命令与搜索面板（⌘K），顶部锚定防过滤跳动、自动高亮命中字并支持内嵌模式。",
    description:
      "基于 `@ui-sdk/react/command`、`dialog` 与 `shortcuts` 构建的零 WebGL 桌面命令中枢；支持全局 `mod+k` 呼出、多级子页（`CommandPage`）、关键词模糊匹配高亮、无结果引导空态与完整焦点回还。",
    hero: { id: "primitive-command-palette", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "command-palette",
        imports: [
          "CommandPalette",
          "Command",
          "CommandInput",
          "CommandList",
          "CommandGroup",
          "CommandGroupLabel",
          "CommandItem",
          "CommandSeparator",
          "CommandEmpty",
          "CommandFooter",
        ],
      },
      {
        type: "when",
        use: [
          "桌面级产品的全局搜索、页面直达、主题切换与高频命令执行（`⌘K`）",
          "在侧栏或面板内需要独立可过滤命令清单时直接使用 `<Command embedded />`",
        ],
        avoid: [
          "简单表单字段下拉筛选请使用 `Combobox` 或 `Select`",
          "同一页面勿同时启用多个 `shortcut=\"mod+k\"` 实例（次级实例请传 `shortcut={false}`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "（CommandPalette）受控或非受控弹窗显隐状态" },
          { name: "shortcut", type: "string | false", default: '"mod+k"', description: "（CommandPalette）全局呼出快捷键（自动映射 macOS `⌘` / Windows `Ctrl`），传 `false` 禁用" },
          { name: "closeOnAction / size / label", type: 'boolean / "sm" | "md" | "lg" / string', default: 'true / "md" / "命令面板"', description: "执行命令后自动关闭、面板宽度档位与读屏器无障碍标题" },
          { name: "onAction", type: "(value: string, details) => void", description: "回车或点击选中命令时的统一执行回调" },
          { name: "value / keywords / icon / description / shortcutHint", type: "string / string[] / ReactNode / ReactNode / string", description: "（CommandItem）命令标识与展示名、额外搜索关键词、图标、副标题与快捷键提示" },
          { name: "embedded", type: "boolean", default: "false", description: "（Command）独立内嵌渲染时是否附带外框表面" },
        ],
      },
    ],
  },
  {
    slug: "plain-popover",
    group: "primitives",
    category: "presentation",
    title: "Popover 气泡与情境提示",
    exportName: "Popover / Tip",
    subpath: "plain-popover",
    tag: "HIG 引导帮助",
    signature: "内容区零 WebGL 轻浮层与对标 Apple TipKit 的情境微提示卡，支持非阻断定位与 localStorage 记忆关闭。",
    description:
      "基于 `@ui-sdk/react/popover` 构建，包含通用 `Popover` 轻浮层与专为 Apple HIG「用户引导 / 提供帮助」设计的 `Tip` 组件：首次触达功能时轻柔出现，关闭后可自动记忆不再反复打扰。",
    hero: { id: "primitive-popover", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "plain-popover",
        imports: [
          "Popover",
          "PopoverTrigger",
          "PopoverContent",
          "PopoverTitle",
          "PopoverDescription",
          "PopoverClose",
          "Tip",
        ],
      },
      {
        type: "when",
        use: [
          "正文与表单区域内的就地帮助、轻筛选器、属性快编等非阻断浮层（`Popover`）",
          "对标 Apple TipKit 的轻量情境引导（`Tip`），替代冗长多页强制教程墙",
        ],
        avoid: [
          "悬浮顶栏或 Dock 上的液态玻璃浮层请使用 `@lec-space/ui/popover`（`GlassPopover`）",
          "简短纯文本悬停说明请使用 `@lec-space/ui/tooltip`（`Tooltip`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "（Popover / Tip）受控或非受控显隐状态" },
          { name: "side / align / sideOffset", type: '"top" | "bottom" | "left" | "right" / "start" | "center" | "end" / number', default: "sideOffset=8", description: "（PopoverContent / Tip）相对触发器的浮现方向与偏移" },
          { name: "title / description / icon", type: "ReactNode", description: "（Tip）提示标题、一句话说明与左侧图标" },
          { name: "trigger / actionLabel / dismissLabel", type: "ReactElement / string / string", default: 'dismissLabel="知道了"', description: "（Tip）传入 `trigger` 以锚定气泡展示，省略则以行内可折叠卡片展示" },
          { name: "storageKey", type: "string", description: "（Tip）持久化键名，用户关闭后写入 `localStorage` 避免再次弹出" },
        ],
      },
    ],
  },
  {
    slug: "breadcrumb",
    group: "primitives",
    category: "navigation",
    title: "Breadcrumb 面包屑",
    exportName: "Breadcrumb",
    subpath: "breadcrumb",
    tag: "HIG 路径导航",
    signature: "对标 macOS Finder 路径栏的语义面包屑原语，零 WebGL、支持中段折叠省略与 RTL 分隔符镜像。",
    description:
      "采用 `<nav>` + `<ol>` + `aria-current=\"page\"` 标准无障碍结构，支持长层级标题优雅截断、图标前缀与点击 `BreadcrumbEllipsis` 展开隐藏路径。",
    hero: { id: "primitive-breadcrumb", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "breadcrumb",
        imports: [
          "Breadcrumb",
          "BreadcrumbItem",
          "BreadcrumbLink",
          "BreadcrumbPage",
          "BreadcrumbSeparator",
          "BreadcrumbEllipsis",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "label", type: "string", default: '"面包屑导航"', description: "（Breadcrumb）`aria-label` 导航区域无障碍名称" },
          { name: "href / onClick / icon / asButton", type: "string / function / ReactNode / boolean", description: "（BreadcrumbLink）父级回跳链接或按钮回调与前导图标" },
          { name: "children", type: "ReactNode", description: "（BreadcrumbPage / BreadcrumbSeparator）末级当前页标题或自定义分隔符号" },
          { name: "onClick / label", type: "function / string", default: 'label="展开隐藏路径"', description: "（BreadcrumbEllipsis）中段折叠按钮点击事件与无障碍名称" },
        ],
      },
    ],
  },
  {
    slug: "tree",
    group: "primitives",
    category: "content",
    title: "Tree 树形大纲",
    exportName: "Tree / TreeItem",
    subpath: "tree",
    tag: "HIG 文件大纲",
    signature: "基于 @ui-sdk/react/tree 的 macOS Finder / Xcode 风格目录大纲原语，单行精准高亮、零 WebGL。",
    description:
      "支持多级嵌套分支与叶子节点、方向键（`↑↓←→` / `Home` / `End` / typeahead）游走、`Alt/Option` 一键展开子树与 `loadChildren` 异步懒加载。",
    hero: { id: "primitive-tree", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "tree", imports: ["Tree", "TreeItem", "TreeGroup"] },
      {
        type: "when",
        use: [
          "桌面级文件目录浏览器、文档大纲、组件层级树与嵌套资源导航",
        ],
        avoid: [
          "仅有 1 层平铺导航列表时直接使用 `GlassSidebar` 或普通列表即可",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "string | null (单选) 或 string[] (多选)", description: "（Tree）受控或非受控选中节点值" },
          { name: "expanded / defaultExpanded / onExpandedChange", type: "string[]", description: "（Tree）展开的分支节点键值数组" },
          { name: "mode / checkable / loadChildren", type: '"single" | "multiple" | "none" / boolean / async fn', default: 'mode="single"', description: "选择模式、复选框模式与异步懒加载子节点回调" },
          { name: "value / title / icon / meta / branch", type: "string / ReactNode / ReactNode / ReactNode / boolean", description: "（TreeItem）节点标识、标题、图标、右侧辅助元信息与显式分支标记" },
        ],
      },
    ],
  },
  {
    slug: "split-view",
    group: "primitives",
    category: "layout",
    title: "SplitView 可调分栏",
    exportName: "SplitView / SplitPane / SplitHandle",
    subpath: "split-view",
    tag: "HIG 多任务分屏",
    signature: "对标 macOS NSSplitView 的多栏可拖拽分屏容器，1px 发丝线 + 9px 隐形热区，零重渲染 60fps 流畅缩放。",
    description:
      "基于 `@ui-sdk/react/resizable` 构建，拖拽期间直接写入 `--resizable-panel-size` CSS 变量实现零 React 重渲染；支持水平/垂直三栏拓扑、键盘方向键微调、双击复位与布局持久化。",
    hero: { id: "primitive-split-view", backdrop: "neutral" },
    blocks: [
      { type: "install", subpath: "split-view", imports: ["SplitView", "SplitPane", "SplitHandle"] },
      {
        type: "props",
        rows: [
          { name: "orientation / bordered", type: '"horizontal" | "vertical" / boolean', default: '"horizontal" / false', description: "（SplitView）水平或垂直分栏方向与是否附带外框圆角" },
          { name: "layout / defaultLayout / onLayoutChange", type: "number[]", description: "（SplitView）各面板初始/受控占比数组（总和 100）" },
          { name: "minSize / maxSize / defaultSize / collapsible", type: "number / number / number / boolean", description: "（SplitPane）单栏最小/最大尺寸约束与是否支持拖至阈值折叠" },
          { name: "disabled / aria-label", type: "boolean / string", default: 'aria-label="调整分栏尺寸"', description: "（SplitHandle）禁用拖拽与无障碍手柄名称" },
        ],
      },
    ],
  },
  {
    slug: "plain-tabs",
    group: "primitives",
    category: "navigation",
    title: "Tabs 选项卡",
    exportName: "Tabs",
    subpath: "plain-tabs",
    tag: "无玻璃",
    signature: "内容区零 WebGL 选项卡原语，提供发丝底线与凹槽胶囊双变体，内置 StrictMode 安全滑动指示条。",
    description:
      "基于 `@ui-sdk/react/tabs` 构建，专为卡片内部、设置弹窗与详情页中部子视图切换设计；首帧零飞入闪跳，切换时指示条按 `--lg-ease-drawer` 顺滑滑行，支持水平与垂直方向。",
    hero: { id: "primitive-tabs", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "plain-tabs",
        imports: ["Tabs", "TabsList", "TabsTrigger", "TabsContent"],
      },
      {
        type: "when",
        use: [
          "卡片、弹窗或详情页内部 3~6 个关联内容面板的切换",
        ],
        avoid: [
          "顶部悬浮导航壳层请使用 `@lec-space/ui/tabs`（`GlassTabs`）",
          "2~4 项紧凑态状态切换（不带独立面板）请使用 `@lec-space/ui/segmented-control`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "string | null", description: "（Tabs）受控或非受控当前激活选项卡键值" },
          { name: "orientation / activation", type: '"horizontal" | "vertical" / "automatic" | "manual"', default: '"horizontal" / "automatic"', description: "（Tabs）排列方向与方向键聚焦激活策略" },
          { name: "variant", type: '"underline" | "pill"', default: '"underline"', description: "（TabsList）发丝底线滑条或凹槽胶囊滑块外观" },
          { name: "value / icon / mirrorIcon / disabled", type: "string / ReactNode / boolean / boolean", description: "（TabsTrigger）唯一键值、前导图标、RTL 镜像与禁用态" },
        ],
      },
    ],
  },
  {
    slug: "otp-input",
    group: "primitives",
    category: "selection",
    title: "OTPInput 验证码输入",
    exportName: "OTPInput",
    subpath: "otp-input",
    tag: "HIG 账户安全",
    signature: "对标 Apple HIG 管理账户与隐私规范的一次性验证码分段输入原语，零 WebGL、原生支持短信自动填充与掩码保护。",
    description:
      "基于 `@ui-sdk/react/otp-input` 构建，默认按 6 位 3-3 分组排布，原生内置 `autocomplete=\"one-time-code\"`、整段粘贴、退格回跳、闪烁光标、`mask` PIN 码保护与 `onValueCommit` 完成回调。",
    hero: { id: "primitive-otp-input", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "otp-input",
        imports: ["OTPInput", "OTPInputGroup", "OTPInputSlot", "OTPInputSeparator"],
      },
      {
        type: "when",
        use: [
          "二次验证（2FA）、邮箱/短信一次性验证码、邀请码与安全 PIN 输入",
        ],
        avoid: [
          "常规不定长密码请使用 `@lec-space/ui/password-input`（`PasswordInput`）",
          "切勿在用户未输完或刚输入第一位时就过早显示校验错误态",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "string", description: "受控或非受控当前验证码字符串" },
          { name: "onValueCommit", type: "(value: string) => void", description: "全部槽位填满时的自动提交回调" },
          { name: "maxLength / groupSize", type: "number / number", default: "6 / 3（6位时）", description: "总长度与自动分组每组位宽（传 `0` 关闭分组分隔）" },
          { name: "size / mask / invalid", type: '"sm" | "md" | "lg" / boolean / boolean', default: '"md" / false / false', description: "槽位尺寸档位、圆点掩码保护与校验错误态" },
          { name: "pattern", type: "string", description: "允许输入的字符正则（默认数字，如自定义字母数字验证码）" },
        ],
      },
    ],
  },
  {
    slug: "rating",
    group: "primitives",
    category: "selection",
    title: "Rating 星级评分",
    exportName: "Rating",
    subpath: "rating",
    tag: "HIG 评分反馈",
    signature: "基于 @ui-sdk/react/rating 的无障碍星级评分原语，线框/实心双重形态区分分值，支持半星与 RTL 裁切。",
    description:
      "遵循 Apple HIG「评分与评论」及无障碍规范：以空心线框与实心填充双重形态传达分值（绝不单靠颜色），原生支持 `step={0.5}` 半星、指针悬停预览、键盘方向键与只读展示态。",
    hero: { id: "primitive-rating", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "rating",
        imports: ["Rating"],
      },
      {
        type: "when",
        use: [
          "内容/作品评价、任务正向完成后的轻量满意度反馈与只读口碑展示",
        ],
        avoid: [
          "遵循 Apple HIG 规范：切勿在冷启动、报错后或任务中途弹评分窗口打断用户",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "number", description: "受控或非受控当前分值" },
          { name: "max / step", type: "number / number", default: "5 / 1", description: "总星数与步进精度（传 `0.5` 开启半星评分）" },
          { name: "size / showValue", type: '"sm" | "md" | "lg" / boolean', default: '"md" / false', description: "星星尺寸档位与是否在右侧展示等宽分值读数" },
          { name: "readOnly / disabled / deselectable", type: "boolean", default: "false", description: "只读展示态、禁用态与再次点击当前星清零开关" },
        ],
      },
    ],
  },
  {
    slug: "carousel",
    group: "primitives",
    category: "content",
    title: "Carousel 轮播视图",
    exportName: "Carousel",
    subpath: "carousel",
    tag: "HIG 引导展示",
    signature: "基于原生 CSS Scroll Snap 与 @ui-sdk/react/carousel 的惯性轮播原语，离屏切片自动 inert 保障无障碍。",
    description:
      "充分借力触控板双指轻扫、触屏惯性与系统橡皮筋边界，拒绝接管滚轮；提供平滑伸展胶囊指示器、RTL 自动镜像翻页箭头与可选 `CarouselPlayToggle` 播放控制。",
    hero: { id: "primitive-carousel", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "carousel",
        imports: [
          "Carousel",
          "CarouselViewport",
          "CarouselContent",
          "CarouselItem",
          "CarouselControls",
          "CarouselIndicators",
          "CarouselPrevious",
          "CarouselNext",
          "CarouselPlayToggle",
        ],
      },
      {
        type: "when",
        use: [
          "2~5 张紧凑特性概览、图文案例画廊与可跳过的轻量功能引导",
        ],
        avoid: [
          "避免把核心关键操作或强制必读协议藏在后面的轮播页中",
          "减弱动效偏好下避免依赖自动轮播，务必保留手动前后翻页按钮",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "page / defaultPage / onPageChange", type: "number", description: "（Carousel）1-based 当前页码受控或非受控状态" },
          { name: "orientation / loop / slidesPerPage", type: '"horizontal" | "vertical" / boolean / number', default: '"horizontal" / false / 1', description: "滚动轴向、首尾循环与每页展示切片数" },
          { name: "playing / defaultPlaying / interval", type: "boolean / boolean / number", description: "自动轮播播放态与切换间隔（配合 `CarouselPlayToggle` 使用）" },
        ],
      },
    ],
  },
  {
    slug: "scroll-area",
    group: "primitives",
    category: "layout",
    title: "ScrollArea 滚动容器",
    exportName: "ScrollArea",
    subpath: "scroll-area",
    tag: "HIG 悬浮滚动条",
    signature: "仿 macOS 悬浮细滚动条容器，隐藏笨重原生滚动条而不牺牲惯性/键盘/页内查找，可选 Scroll Edge 羽化。",
    description:
      "基于 `@ui-sdk/react/scroll-area` 构建，自动跟踪横向/纵向内容溢出，滚动或悬停时柔和浮现悬浮滑块；开启 `scrollEdge` 后自动在未触顶/未触底的溢出边缘叠加 18px 线性渐隐羽化。",
    hero: { id: "primitive-scroll-area", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "scroll-area",
        imports: ["ScrollArea", "ScrollAreaAutosize"],
      },
      { type: "h", id: "autosize", text: "最大高度自适应（ScrollAreaAutosize）" },
      {
        type: "demo",
        id: "primitive-scroll-area-autosize",
        title: "少内容贴合自然高度，超出 maxHeight 自动触发悬浮细滚动条",
        backdrop: "neutral",
      },
      {
        type: "when",
        use: [
          "侧栏大纲、日志流、检查器面板与固定高度分栏内的优雅独立滚动",
          "弹窗正文、下拉结果等需要内容少时不留空白、超出上限才滚动的容器（`ScrollAreaAutosize`）",
        ],
        avoid: [
          "整页文档主滚动保持原生 `window` 滚动即可，切勿用 `ScrollArea` 包裹整页破坏浏览器地址栏收起与滚动记忆",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "orientation", type: '"vertical" | "horizontal" | "both"', default: '"vertical"', description: "启用的悬浮细滚动条轴向" },
          { name: "autosize / maxHeight / maxWidth", type: "boolean / number | string", default: "false", description: "自适应高度模式与最大尺寸上限（传入 `maxHeight` 自动启用，或直接使用 `ScrollAreaAutosize`）" },
          { name: "bordered", type: "boolean", default: "false", description: "是否附带 macOS 卡片外框圆角与顶边微高光" },
          { name: "scrollEdge", type: "boolean", default: "false", description: "是否在未触顶/未触底的溢出边缘启用 18px 羽化渐隐遮罩" },
          { name: "viewportClassName", type: "string", description: "内部视口元素自定义样式类名" },
        ],
      },
    ],
  },
  {
    slug: "undo",
    group: "primitives",
    category: "menus",
    title: "useUndo 撤销与重做",
    exportName: "useUndo",
    subpath: "undo",
    tag: "HIG ⌘Z 撤销",
    signature: "贯彻 Apple HIG「能撤销就不弹窗」的轻量级状态撤销栈 Hook，内置 ⌘Z/⇧⌘Z 快捷键与 Toast 一键撤销。",
    description:
      "提供受限容量的不可变 `undo` / `redo` 历史栈与 `commitWithToast` 快捷方法，并自动避让原生输入框文本撤销；同时透传 `@ui-sdk/react/history` 的 `createHistory`、`stageChanges` 与 `describeEntry`。",
    hero: { id: "primitive-undo", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "undo",
        imports: ["useUndo", "createHistory", "stageChanges", "describeEntry"],
      },
      {
        type: "when",
        use: [
          "可逆的删除、归档、排序、批量标记等桌面高频操作：直接执行并通过 `commitWithToast` 提供即时撤销",
          "白板、表单草稿或任务列表需要桌面 `⌘Z` / `⇧⌘Z` 撤销重做体验",
        ],
        avoid: [
          "真正不可逆的高危动作（永久注销账号、清空生产库）请使用 `Alert` 或 `GlassSlideToConfirm`",
        ],
      },
      {
        type: "props",
        title: "useUndo(initialValue, options) 参数与返回值",
        rows: [
          { name: "limit", type: "number", default: "50", description: "（options）撤销历史栈最大步数上限" },
          { name: "shortcuts", type: "boolean", default: "false", description: "（options）是否绑定全局 `mod+z` / `mod+shift+z`（自动忽略聚焦中的输入框）" },
          { name: "onUndo / onRedo", type: "(value: T, label?: string) => void", description: "（options）撤销或重做完成后的回调通知" },
          { name: "set / commitWithToast", type: "(next, labelOrMessage) => void", description: "（返回值）写入新状态并压栈；`commitWithToast` 自动弹出带「撤销」动作的 Toast" },
          { name: "undo / redo / reset", type: "function", description: "（返回值）撤销一步、重做一步与清空历史栈重置" },
          { name: "canUndo / canRedo / pastCount / futureCount", type: "boolean / number", description: "（返回值）用于控制工具栏按钮禁用态与历史深度提示" },
        ],
      },
    ],
  },
  {
    slug: "plain-slider",
    group: "primitives",
    category: "selection",
    title: "Slider 滑块",
    exportName: "Slider",
    subpath: "plain-slider",
    tag: "无玻璃",
    signature: "内容区零 WebGL 滑块原语，原生支持单值与双滑块区间（Range）、水平/垂直方向与刻度标记。",
    description:
      "基于 `@ui-sdk/react/slider` 构建，专为表单、属性检查器、音视频进度与价格区间筛选设计；内置扩展触控热区、键盘方向键与 `PageUp/PageDown` 大步进微调以及 RTL 镜像。",
    hero: { id: "primitive-slider", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "plain-slider",
        imports: ["Slider"],
      },
      {
        type: "when",
        use: [
          "设置表单、属性检查器、媒体音量与预算/时间区间双滑块调节",
        ],
        avoid: [
          "需要液态玻璃折射微距手感的主控台滑块请使用 `@lec-space/ui/slider`（`GlassSlider`）",
          "需要精确键入具体数值请使用 `NumberInput` 或 `Stepper`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "number | number[]", description: "传入单个数字渲染单滑块，传入 `[min, max]` 数组自动渲染双滑块区间" },
          { name: "min / max / step / minStepsBetweenThumbs", type: "number", default: "0 / 100 / 1 / 0", description: "数值上下限、步进与双滑块最小间距" },
          { name: "size / tone / orientation", type: '"sm" | "md" | "lg" / "brand" | "success" | "warning" | "danger" / "horizontal" | "vertical"', default: '"md" / "brand" / "horizontal"', description: "轨道滑块尺寸、强调色与排列轴向" },
          { name: "label / showValue / format / marks", type: "ReactNode / boolean / fn / SliderMark[]", description: "顶栏标题、实时等宽读数、数值格式化与底部刻度标记" },
        ],
      },
    ],
  },
  {
    slug: "toggle",
    group: "primitives",
    category: "selection",
    title: "Toggle 开关按钮",
    exportName: "Toggle / ToggleGroup",
    subpath: "toggle",
    tag: "HIG 按钮开关",
    signature: "对标 Apple HIG Toggles（按钮态）的无玻璃开关与工具条按钮组，以 aria-pressed 表达持续按下态。",
    description:
      "基于 `@ui-sdk/react/toggle` 构建，与表单 `Switch`（开/关设置项）及 `SegmentedControl`（单选互斥视图）互补，支持独立按钮开关、单选或多选工具条及方向键游走。",
    hero: { id: "primitive-toggle", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "toggle",
        imports: ["Toggle", "ToggleGroup", "ToggleIcon"],
      },
      {
        type: "when",
        use: [
          "编辑器格式工具栏（加粗/斜体/下划线/对齐）、收藏/置顶/静音开关与多选筛选按钮组",
        ],
        avoid: [
          "系统设置页「开/关某项功能」请使用 `Switch` 或 `GlassSwitch`",
          "互斥面板视图切换请使用 `SegmentedControl` 或 `Tabs`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "pressed / defaultPressed / onPressedChange", type: "boolean", description: "（Toggle）独立使用时受控或非受控按下态" },
          { name: "variant / size / pill / icon", type: '"subtle" | "outline" | "soft" / "sm" | "md" | "lg" / boolean / ReactNode', default: '"subtle" / "md" / false', description: "（Toggle）外观变体、尺寸档位、胶囊圆角与前导图标" },
          { name: "value / defaultValue / onValueChange / multiple", type: "string[] / boolean", description: "（ToggleGroup）分组受控选中值数组与是否启用多选模式" },
          { name: "layout / orientation", type: '"attached" | "spaced" / "horizontal" | "vertical"', default: '"attached" / "horizontal"', description: "（ToggleGroup）macOS 连体凹槽工具条或独立间距排布" },
        ],
      },
    ],
  },
  {
    slug: "gauge",
    group: "primitives",
    category: "status",
    title: "Gauge 仪表盘",
    exportName: "Gauge / ActivityRings",
    subpath: "gauge",
    tag: "HIG 状态量表",
    signature: "对标 Apple HIG Gauges 与 Activity Rings 的量表状态原语，严格区别于 Progress 任务进度。",
    description:
      "基于 `@ui-sdk/react/meter`（`role=\"meter\"`）构建，提供横向刻度条（`linear`）、240° 开口仪表弧（`arc`）、360° 闭合环（`ring`）与同心多环 `ActivityRings`，支持按 `low / high / optimum` 阈值自动呈现健康/警戒/危险三段色。",
    hero: { id: "primitive-gauge", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "gauge",
        imports: ["Gauge", "ActivityRings"],
      },
      {
        type: "when",
        use: [
          "磁盘/云空间占用、CPU/额度水位、电量健康度、多维度日常目标达成环等静态区间读数",
        ],
        avoid: [
          "文件上传、构建导出等随时间推进的任务进度请使用 `@lec-space/ui/progress`（`Progress`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "variant / size / tone", type: '"linear" | "arc" | "ring" / "sm" | "md" | "lg" / "auto" | "brand" | "success" | "warning" | "danger"', default: '"linear" / "md" / "auto"', description: "（Gauge）外观形态、尺寸档位与语义着色策略" },
          { name: "value / min / max / low / high / optimum", type: "number", default: "min=0 / max=100", description: "（Gauge）当前读数、区间范围与自动阈值分界" },
          { name: "label / valueText / minLabel / maxLabel", type: "ReactNode", description: "（Gauge）标题、自定义读数文案与起止刻度标尺" },
          { name: "rings / size / showLegend", type: "ActivityRingItem[] / number / boolean", default: "size=96 / showLegend=false", description: "（ActivityRings）同心环数据集、外环直径与右侧图例开关" },
        ],
      },
    ],
  },
  {
    slug: "color-picker",
    group: "primitives",
    category: "selection",
    title: "ColorPicker 颜色选择器",
    exportName: "ColorWell / ColorPicker",
    subpath: "color-picker",
    tag: "HIG 取色盘",
    signature: "对标 Apple HIG Color Wells 的零 WebGL 取色原语，提供紧凑色块触发器与完整 2D 色盘/透明度/吸管/预设色板。",
    description:
      "基于 `@ui-sdk/react/color-picker` 与无玻璃 `Popover` 构建：`ColorWell` 以精巧色块呈现当前色并按需弹出色盘，`ColorPicker` 支持直接嵌入属性检查器，原生兼容 HEX/CSS 直输与浏览器 `EyeDropper` 屏幕吸管。",
    hero: { id: "primitive-color-picker", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "color-picker",
        imports: ["ColorWell", "ColorPicker", "APPLE_COLOR_SWATCHES"],
      },
      {
        type: "when",
        use: [
          "主题强调色定制、标签/分类染色、画布图形与个人主页配色选择",
        ],
        avoid: [
          "仅需从 3~5 个固定语义色中单选时，直接使用带色点的 `RadioGroup` 或 `Select` 更轻巧",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange / onValueCommit", type: "string", default: '"#007aff"', description: "受控或非受控 CSS 颜色字符串与实时/松手回调" },
          { name: "showAlpha / showInput / swatches", type: "boolean / boolean / string[]", default: "false / true / Apple 12 色", description: "透明度滑块、HEX 输入框与预设色板配置" },
          { name: "size / shape / showValue", type: '"sm" | "md" | "lg" / "rounded" | "circle" / boolean', default: '"md" / "rounded" / false', description: "（ColorWell）色块触发器尺寸、形态与旁侧色值显示" },
          { name: "bordered", type: "boolean", default: "true", description: "（ColorPicker）独立嵌入页面时是否渲染外框表面" },
        ],
      },
    ],
  },
  {
    slug: "time-input",
    group: "primitives",
    category: "selection",
    title: "TimeInput 时间输入",
    exportName: "TimeInput",
    subpath: "time-input",
    tag: "HIG 时间选择",
    signature: "对标 macOS 系统时钟控件的分段键盘时间输入原语，零 WebGL、支持数字直输自动跳段与 12h/24h 制。",
    description:
      "基于 `@ui-sdk/react/time-input` 构建，与 `DatePicker` 和 `Input` 共享统一 26/32/38px 高度阶梯；聚焦各时间段自动以品牌胶囊高亮，支持 `↑↓` 方向键微调与精确到秒的粒度配置。",
    hero: { id: "primitive-time-input", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "time-input",
        imports: ["TimeInput", "TimeInputSegment"],
      },
      {
        type: "when",
        use: [
          "会议开始时间、日程提醒、营业时段与定时任务等需要精确到分/秒的表单输入",
        ],
        avoid: [
          "选择年/月/日日期请使用 `@lec-space/ui/date-picker`（`DatePicker`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "string | null", description: "受控或非受控 ISO 24 小时时间串（如 `\"14:30\"` 或 `\"09:15:30\"`）" },
          { name: "granularity / hourCycle", type: '"hour" | "minute" | "second" / 12 | 24', default: '"minute" / locale 默认', description: "时间精度与 12/24 小时显示制" },
          { name: "min / max", type: "string", description: "允许输入的最小/最大时间边界" },
          { name: "size / invalid / showIcon / disabled / readOnly", type: '"sm" | "md" | "lg" / boolean', default: '"md" / false / true', description: "输入框尺寸档位、校验错误态、前导时钟图标与禁用/只读态" },
        ],
      },
    ],
  },
  {
    slug: "image",
    group: "primitives",
    category: "content",
    title: "Image 图片与裁剪器",
    exportName: "Image / ImageCropper",
    subpath: "image",
    tag: "HIG 图像裁剪",
    signature: "对标 Apple HIG Image Views 与 Image Wells 的图像原语：防 CLS 骨架渐显 + 破图兜底 + 头像/封面拖拽缩放裁剪。",
    description:
      "`Image` 通过显式 `aspectRatio` 杜绝布局抖动并在加载失败时提供优雅占位；`ImageCropper` 基于 `@ui-sdk/react/image-cropper` 提供圆形头像与矩形封面裁剪、滚轮/滑块缩放、90° 旋转、水平镜像与 `cropImage` 导出。",
    hero: { id: "primitive-image", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "image",
        imports: ["Image", "ImageCropper", "cropImage"],
      },
      {
        type: "when",
        use: [
          "需要稳定宽高比、渐进淡入与破图兜底的文章插图、封面与画廊视图（`Image`）",
          "用户上传头像或封面后需要交互式平移、缩放、旋转裁剪（`ImageCropper`）",
        ],
        avoid: [
          "小尺寸圆形人物姓名缩写头像直接使用 `@lec-space/ui/avatar`（`Avatar`）即可",
        ],
      },
      { type: "h", id: "image-preview", text: "轻量灯箱放大预览（preview）" },
      {
        type: "demo",
        id: "primitive-image-preview",
        title: "点击或回车唤起原生 Top Layer 轻灯箱预览（支持缩放与 Esc 关闭）",
        backdrop: "neutral",
      },
      {
        type: "props",
        rows: [
          { name: "src / alt / aspectRatio / fit / radius", type: 'string / string / CSS aspectRatio / "cover" | "contain" | "fill" / "none" | "sm" | "md" | "lg" | "full"', default: 'fit="cover" / radius="md"', description: "（Image）图片源、无障碍替代文、固定比例、填充模式与圆角" },
          { name: "preview / previewSrc", type: "boolean / string", default: "false", description: "（Image）开启点击放大轻灯箱预览及可选高清大图地址，打开时自动通知 `UIProvider`" },
          { name: "fallback / caption", type: "ReactNode / ReactNode", description: "（Image）加载失败自定义回退与语义 `<figcaption>` 图注" },
          { name: "src / shape / mode / aspectRatio / height", type: 'string / "circle" | "rectangle" / "frame" | "box" / number / number', default: '"circle" / "frame" / 240', description: "（ImageCropper）裁剪源图、选区形状、交互模式、锁定宽高比与视口高度" },
          { name: "onCropChange / onCropCommit / showControls", type: "(crop, details) => void / boolean", default: "showControls=true", description: "（ImageCropper）裁剪区域变更回调（可直接传入 `cropImage` 导出）与内置工具栏开关" },
        ],
      },
    ],
  },
  {
    slug: "hover-card",
    group: "primitives",
    category: "presentation",
    title: "HoverCard 悬停预览卡",
    exportName: "HoverCard",
    subpath: "hover-card",
    tag: "HIG 轻预览",
    signature: "对标 macOS Quick Look 的富媒体悬停预览浮层，零 WebGL、支持延迟开关与指针安全移行。",
    description:
      "基于 `@ui-sdk/react/hover-card` 构建，用于在悬停成员 `@Mention`、链接或文件条目时展示头像、简介与关键指标预览，与仅承载简短纯文本的 `Tooltip` 严格分工。",
    hero: { id: "primitive-hover-card", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "hover-card",
        imports: ["HoverCard", "HoverCardTrigger", "HoverCardContent", "HoverCardArrow"],
      },
      {
        type: "when",
        use: [
          "成员名片预览、文档/链接富媒体摘要与鼠标移入即可浏览的非阻断预览卡",
        ],
        avoid: [
          "仅展示 2~6 个字的按钮名称或快捷键提示请使用 `@lec-space/ui/tooltip`（`Tooltip`）",
          "需要点击持久展开并完成表单编辑的浮层请使用 `@lec-space/ui/plain-popover`（`Popover`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "（HoverCard）受控或非受控显隐状态" },
          { name: "delay / closeDelay", type: "number / number", description: "（HoverCard）悬停展开延迟与移出收起缓冲时长（毫秒）" },
          { name: "side / align / sideOffset", type: '"top" | "bottom" | "left" | "right" / "start" | "center" | "end" / number', default: "sideOffset=8", description: "（HoverCardContent）相对触发器的浮现方向与偏移" },
        ],
      },
    ],
  },
  {
    slug: "menubar",
    group: "primitives",
    category: "menus",
    title: "Menubar 应用菜单栏",
    exportName: "Menubar",
    subpath: "menubar",
    tag: "HIG 菜单栏",
    signature: "对标 macOS 桌面应用顶部菜单栏（文件/编辑/视图/帮助），展开后划过相邻标题丝滑切换，零 WebGL。",
    description:
      "基于 `@ui-sdk/react/menubar` 与无玻璃 `DropdownMenu` 构建，支持单 Tab 焦点站、方向键跨菜单无缝游走、复选/单选菜单项与快捷键提示。",
    hero: { id: "primitive-menubar", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "menubar",
        imports: [
          "Menubar",
          "MenubarMenu",
          "MenubarTrigger",
          "MenubarContent",
          "MenubarItem",
          "MenubarCheckboxItem",
          "MenubarRadioGroup",
          "MenubarRadioItem",
          "MenubarSeparator",
        ],
      },
      {
        type: "when",
        use: [
          "文档编辑器、画布工具、Web IDE 等桌面级工作台顶部多组结构化命令栏",
        ],
        avoid: [
          "单个独立的按钮下拉操作菜单直接使用 `DropdownMenu` 即可",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "orientation / loop / disabled", type: '"horizontal" | "vertical" / boolean / boolean', default: '"horizontal" / true / false', description: "（Menubar）排列方向、方向键首尾循环与整栏禁用态" },
          { name: "shortcutHint / destructive / icon", type: "string / boolean / ReactNode", description: "（MenubarItem）右侧快捷键提示、危险操作红与前导图标" },
        ],
      },
    ],
  },
  {
    slug: "action-sheet",
    group: "primitives",
    category: "presentation",
    title: "ActionSheet 操作表",
    exportName: "ActionSheet",
    subpath: "action-sheet",
    tag: "HIG 底部操作表",
    signature: "对标 Apple HIG Action Sheets 的经典双卡底部操作单：上方操作组 + 下方独立加粗取消卡，支持手势下滑关闭。",
    description:
      "基于 `@ui-sdk/react/drawer`（`side=\"bottom\"` 原生 Top Layer）构建，零 WebGL；专为窄屏/移动 Web 端与触控友好场景设计，内置 `>= 50px` 舒适点击热区、安全区留白与危险项语义区分。",
    hero: { id: "primitive-action-sheet", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "action-sheet",
        imports: [
          "ActionSheet",
          "ActionSheetTrigger",
          "ActionSheetContent",
          "ActionSheetGroup",
          "ActionSheetHeader",
          "ActionSheetTitle",
          "ActionSheetDescription",
          "ActionSheetAction",
          "ActionSheetCancel",
        ],
      },
      {
        type: "when",
        use: [
          "触控端/窄屏场景下由明确按钮触发的 2~5 项关联操作或删除确认",
        ],
        avoid: [
          "遵循 Apple《Adopting Liquid Glass》源锚定规范：桌面宽屏下按钮旁的上下文确认操作请优先从触发源内联弹出（`GlassMenu` / `DropdownMenu` / `Popover`）",
          "关键数据丢失或系统级阻断警告请使用 `@lec-space/ui/alert`（`Alert`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "open / defaultOpen / onOpenChange", type: "boolean", description: "（ActionSheet）受控或非受控弹层状态" },
          { name: "destructive / icon / action", type: "boolean / ReactNode / async fn", description: "（ActionSheetAction）语义危险红、前导图标与支持防连点的异步动作回调" },
          { name: "children", type: "ReactNode", default: '"取消"', description: "（ActionSheetCancel）底部独立取消卡片文案" },
        ],
      },
    ],
  },
  {
    slug: "copy-button",
    group: "primitives",
    category: "menus",
    title: "CopyButton 复制按钮",
    exportName: "CopyButton",
    subpath: "copy-button",
    tag: "剪贴板原语",
    signature:
      "内置非 HTTPS Clipboard 回退与原地图标平滑切换的一键复制原子，同时支持开箱按钮与 Render-Prop 模式。",
    description:
      "零 WebGL、纯 CSS Modules 构建。开箱自带剪贴板写入能力，宿主只需传入 `value` 即可使用：默认优先调用 `navigator.clipboard.writeText`，在内网 HTTP 或受限 WebView 下自动降级为 `textarea + execCommand`；仅在 Electron 等需要走原生 IPC 剪贴板的场景下才可选传 `copyText` 覆盖默认实现。",
    hero: { id: "primitive-copy-button", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "copy-button",
        imports: ["CopyButton", "copyToClipboard"],
      },
      {
        type: "when",
        use: [
          "API Key、SCIM Token、MFA 恢复码、邀请码、命令行或分享链接的一键复制",
          "需要自定义触发按钮样式时，通过 Render-Prop `({ copied, copy }) => ...` 复用剪贴板状态机",
        ],
        avoid: [
          "需要弹出多格式复制菜单（如「复制 Markdown / 复制纯文本」）时请使用 `DropdownMenu`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value", type: "string | (() => string)", description: "要写入剪贴板的文本（支持惰性求值函数）" },
          { name: "timeout", type: "number", default: "1800", description: "复制成功态保持时长（毫秒），连点自动重置" },
          { name: "variant / size / shape", type: '"default" | "secondary" | "ghost" / "sm" | "md" | "lg" / "rounded" | "pill"', default: '"default" / "sm" / "rounded"', description: "按钮外观、尺寸与圆角形态" },
          { name: "label / copiedLabel", type: "ReactNode", description: "默认态与成功态文字（不传则为纯图标按钮）" },
          { name: "copyText", type: "(text: string) => Promise<void> | void", description: "自定义写入实现（适配 Electron 宿主剪贴板桥接）" },
          { name: "onCopied / onError", type: "fn", description: "复制成功或失败时的回调" },
          { name: "children", type: "ReactNode | ((state: { copied, copy }) => ReactNode)", description: "支持 Render-Prop 自定义渲染任意触发组件" },
        ],
      },
    ],
  },
  {
    slug: "steps",
    group: "primitives",
    category: "navigation",
    title: "Steps 步骤向导",
    exportName: "Steps / Step",
    subpath: "steps",
    tag: "流程向导",
    signature:
      "面向多步向导与审批进度的步骤条原语（区别于数值微调器 Stepper）：支持水平/垂直布局、回点已完成步骤与多态语义图标。",
    description:
      "零 WebGL、纯 CSS Modules 构建。适用于 MFA 两步验证向导、空间初始化、导入向导与状态流程；遵循 Apple HIG「绝不单靠颜色传达状态」，已完成配对勾、异常配叉号、加载配旋转圈并自动写入 `aria-current=\"step\"`。",
    hero: { id: "primitive-steps", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "steps",
        imports: ["Steps", "Step"],
      },
      {
        type: "when",
        use: [
          "2~5 步的线性配置向导（MFA 启用、团队初始化、数据导入流程）",
          "需要清晰呈现当前所处阶段、已完成项与异常卡点的审批/发布进度",
        ],
        avoid: [
          "纯数值加减微调请使用 `@lec-space/ui/stepper`（macOS `Stepper`）",
          "无先后顺序依赖的平行视图切换请使用 `Tabs` 或 `SegmentedControl`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "value / defaultValue / onValueChange", type: "number", default: "0", description: "受控或非受控当前步骤索引（从 0 开始，等于总步数表示全部完成）" },
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "水平进度条或垂直向导布局" },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "节点与字号尺寸档位" },
          { name: "allowClickSelect", type: 'boolean | "completed"', default: "false", description: "是否允许点击步骤头跳转；`\"completed\"` 仅允许回点已完成步骤" },
          { name: "completedContent", type: "ReactNode", description: "全部步骤完成（`value >= steps.length`）时渲染的完成面板" },
          { name: "title / description / icon / status / disabled", type: "StepProps", description: "（Step）步骤标题、副标题、自定义图标、显式状态覆盖（`error` / `loading`）与禁用态" },
        ],
      },
    ],
  },
  {
    slug: "collapse",
    group: "primitives",
    category: "layout",
    title: "Collapse 折叠容器",
    exportName: "Collapse",
    subpath: "collapse",
    tag: "渐进披露",
    signature:
      "零框体、纯状态驱动的平滑折叠容器（CSS Grid 0fr ↔ 1fr），收起态自动施加 inert 阻断误聚焦。",
    description:
      "与自带标题触发行的 `Accordion` / `Disclosure` 互补，适合由外部 `Switch`、表格操作按钮或表单选项直接驱动的条件区域、审计 JSON 明细与高级设置平滑展开。",
    hero: { id: "primitive-collapse", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "collapse",
        imports: ["Collapse"],
      },
      {
        type: "when",
        use: [
          "勾选某个开关或单选项后，条件展开关联的补充表单字段",
          "审计日志行内展开/收起 JSON 载荷或报错堆栈详情",
        ],
        avoid: [
          "需要内置可点击标题行与旋转箭头的独立折叠块，请优先使用 `Accordion` 或 `Disclosure`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "open", type: "boolean", description: "受控展开状态" },
          { name: "keepMounted", type: "boolean", default: "true", description: "收起后是否保留子 DOM（false 时收起动画完成后卸载内部重节点）" },
          { name: "onOpenChangeComplete", type: "(open: boolean) => void", description: "展开或收起过渡结束后的回调" },
        ],
      },
    ],
  },
  {
    slug: "descriptions",
    group: "primitives",
    category: "content",
    title: "Descriptions 描述列表",
    exportName: "Descriptions / DescriptionItem",
    subpath: "descriptions",
    tag: "语义键值",
    signature:
      "语义化 `<dl>/<dt>/<dd>` 键值描述列表原语，支持多列响应式网格、水平/垂直排布与 macOS 卡片描边态。",
    description:
      "用于详情页元信息、订单与财务摘要、审批单据属性面板等结构化只读展示，支持声明式 `items` 数组与组合式 `<DescriptionItem>` 双模式，并在窄屏下自动折叠为单列。",
    hero: { id: "primitive-descriptions", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "descriptions",
        imports: ["Descriptions", "DescriptionItem"],
      },
      {
        type: "when",
        use: [
          "详情抽屉、账户资料、财务流水与审批单据的键值元数据展示",
          "需要多列对齐与窄屏自动单列回退的只读字段集合",
        ],
        avoid: [
          "需要对大量同构记录进行排序、勾选或横向对比的数据集（请使用 `Table`）",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "title / extra", type: "ReactNode", description: "可选列表标题与右上角操作插槽" },
          { name: "items", type: "readonly DescriptionEntry[]", description: "声明式键值数组（未传时渲染 `<DescriptionItem>` 子元素）" },
          { name: "columns", type: "1 | 2 | 3 | 4", default: "2", description: "桌面端列数，窄屏 `<640px` 自动降级为单列" },
          { name: "layout", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "标签与内容左右排布或上下堆叠" },
          { name: "size", type: '"sm" | "md"', default: '"md"', description: "密度档位" },
          { name: "bordered", type: "boolean", default: "false", description: "是否启用 macOS 卡片外框与内部分隔线" },
          { name: "span", type: "number", default: "1", description: "（DescriptionItem）占据列数" },
        ],
      },
    ],
  },
  {
    slug: "multi-select",
    group: "primitives",
    category: "selection",
    title: "MultiSelect 多选下拉",
    exportName: "MultiSelect",
    subpath: "multi-select",
    tag: "多选原语",
    signature:
      "基于 `Combobox` + `ComboboxChips` 封装的开箱即用多选下拉框，内置搜索过滤、上限保护与等宽浮层。",
    description:
      "提供声明式 `options` 与 `string[]` 受控三件套，无需手写冗长的多选组合结构即可获得关键词过滤、已选胶囊一键移除、最大可选数量限制与全键盘导航体验。",
    hero: { id: "primitive-multi-select", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "multi-select",
        imports: ["MultiSelect"],
      },
      {
        type: "when",
        use: [
          "从既定候选项集合中选择多个成员、权限角色、标签或筛选条件",
          "需要开箱即用的多选搜索、一键清空与 `maxValues` 数量上限",
        ],
        avoid: [
          "允许用户自由键入任意新文本生成标签时，请使用 `TagsInput`",
          "只需单选且无搜索需求时，请优先使用 `Select`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "options", type: "readonly MultiSelectOption[]", description: "候选项列表（含 `value`、`label`、`description`、`icon`、`disabled`）" },
          { name: "value / defaultValue / onValueChange", type: "string[]", description: "受控或非受控选中值数组" },
          { name: "maxValues", type: "number", description: "最大可选数量，达到上限时自动禁用其余未选项" },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "高度规格档位" },
          { name: "clearable", type: "boolean", default: "true", description: "是否展示一键清空全部按钮" },
          { name: "disabled / invalid", type: "boolean", default: "false", description: "禁用态与表单校验错误态" },
        ],
      },
    ],
  },
  {
    slug: "provider",
    group: "primitives",
    category: "layout",
    title: "UIProvider 全局配置",
    exportName: "UIProvider / useUI / useColorScheme",
    subpath: "provider",
    tag: "全局协同",
    signature:
      "零样式全局配置与宿主协同提供器：统一管理语言区域、明暗主题 Hook 与模态浮层活跃计数回调。",
    description:
      "放置于应用根节点，为子组件提供 `locale`、`colorScheme` 读写能力及 `onOverlayChange` 活跃浮层计数。`Dialog`、`Drawer`、`Alert`、`ActionSheet` 与 `Image` 预览打开时会自动注册与释放计数，使 Electron 等多视图宿主可单点联动原生层显隐。",
    hero: { id: "primitive-provider", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "provider",
        imports: ["UIProvider", "useUI", "useColorScheme", "useOverlayRegistration"],
      },
      {
        type: "when",
        use: [
          "Electron 或嵌入式桌面宿主需要在任意模态浮层打开时自动隐藏原生 `WebContentsView`",
          "全站统一读写明暗主题（`useColorScheme`）与语言区域（`zh-CN` / `en-US`）",
        ],
        avoid: [
          "不包裹 `UIProvider` 时所有组件仍可独立运行并安全降级，无需为单个静态卡片重复嵌套",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "locale", type: '"zh-CN" | "en-US"', default: '"zh-CN"', description: "全局语言区域配置" },
          { name: "colorScheme / defaultColorScheme / onColorSchemeChange", type: '"light" | "dark" | "system"', default: '"system"', description: "受控或非受控明暗主题模式" },
          { name: "syncDocumentTheme", type: "boolean", default: "false", description: "是否自动将当前主题写入 `document.documentElement.dataset.theme`" },
          { name: "onOverlayChange", type: "(activeCount: number) => void", description: "任意模态浮层打开/关闭时触发最新活跃层数，便于 Electron 主进程协同" },
        ],
      },
    ],
  },
  {
    slug: "layout",
    group: "primitives",
    category: "layout",
    title: "Layout 布局原语",
    exportName: "Stack / Group / Container / SimpleGrid / Center",
    subpath: "layout",
    tag: "布局原语",
    signature:
      "零运行时样式注入的极薄布局原语家族：用 `Stack`、`Group`、`Container`、`SimpleGrid` 与 `Center` 覆盖 90% 日常编排。",
    description:
      "基于纯 CSS Modules 与 4px 栅格语义间距档位（`none` / `xs` / `sm` / `md` / `lg` / `xl`）构建，完整兼容逻辑属性（RTL）与响应式断点网格，大幅减少业务页面重复手写 Flex / Grid 样板代码。",
    hero: { id: "primitive-layout", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "layout",
        imports: ["Stack", "Group", "Inline", "Container", "SimpleGrid", "Center"],
      },
      {
        type: "when",
        use: [
          "替代零散的 `display: flex` 垂直堆叠（`Stack`）与水平操作行（`Group` / `Inline`）",
          "页面阅读版心居中（`Container`）与多列卡片自适应网格（`SimpleGrid`）",
        ],
        avoid: [
          "多栏可拖拽窗口壳层请使用 `AppShell` 或 `SplitView`",
          "复杂不规则自定义二维排版仍建议在对应业务 `*.module.scss` 中精确编写 Grid 模板",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "Stack: gap / align / justify / as", type: 'LayoutSpace / LayoutAlign / LayoutJustify / ElementType', default: '"md" / "stretch" / "start" / "div"', description: "垂直堆叠间距（支持 `none/xs/sm/md/lg/xl` 或像素值）与对齐方式" },
          { name: "Group / Inline: gap / align / justify / wrap / grow", type: 'LayoutSpace / ... / "wrap" | "nowrap" / boolean', default: '"sm" / "center" / "start" / "wrap" / false', description: "水平编组间距、换行控制与子项等宽拉伸" },
          { name: "Container: size / padding", type: '"xs" | "sm" | "md" | "lg" | "xl" | "full" | number / LayoutSpace', default: '"lg" / "lg"', description: "最大版心宽度（540~1320px）与左右逻辑内边距" },
          { name: "SimpleGrid: cols / minChildWidth / spacing / verticalSpacing", type: "number | { base, sm, md, lg } / number | string / LayoutSpace", default: 'cols=2 / spacing="md"', description: "响应式列数对象或按最小宽度自动填满列，零 JS 窗口监听" },
          { name: "Center: inline / as", type: "boolean / ElementType", default: 'false / "div"', description: "极简水平垂直居中容器" },
        ],
      },
    ],
  },
  {
    slug: "app-shell",
    group: "primitives",
    category: "layout",
    title: "AppShell 应用壳层",
    exportName: "AppShell",
    subpath: "app-shell",
    tag: "四栏壳层",
    signature:
      "对标 macOS 桌面工作台的四栏应用壳层：顶栏 + 可拖拽调宽可折叠左栏 + 主画布 + 右侧检查器栏与状态底栏。",
    description:
      "统一沉淀知识库、团队协作与管理台的核心窗口拓扑。支持 1px 发丝线 + 9px 隐形热区 60fps 跟手拖拽左栏宽度、双击恢复默认宽度、键盘方向键微调、`useAppShell()` 跨栏联动以及窄屏 `<768px` 自动转为抽屉（联动 `UIProvider` 浮层计数）。",
    hero: { id: "primitive-app-shell", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "app-shell",
        imports: [
          "AppShell",
          "AppShellHeader",
          "AppShellBody",
          "AppShellNavbar",
          "AppShellMain",
          "AppShellAside",
          "AppShellFooter",
          "useAppShell",
        ],
      },
      {
        type: "when",
        use: [
          "文档协作平台、团队管理台、IDE 或多栏工作区的主框架搭建",
          "需要同时支持桌面端拖拽调宽/折叠侧栏与窄屏抽屉化导航的响应式应用",
        ],
        avoid: [
          "仅需局部两块区域的简单比例拖拽分割时，优先使用更轻量的 `SplitView`",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "headerHeight", type: "number", default: "52", description: "顶部导航栏高度（px），传 0 则不预留顶栏空间" },
          { name: "navbarWidth / defaultNavbarWidth / onNavbarWidthChange", type: "number", default: "240", description: "受控或非受控左侧导航栏宽度（px）" },
          { name: "navbarResizable / minNavbarWidth / maxNavbarWidth", type: "boolean / number / number", default: "false / 180 / 380", description: "开启左栏右边缘拖拽调宽及宽度安全范围（支持双击与 Home 键复原）" },
          { name: "navbarCollapsed / asideCollapsed", type: "boolean", default: "false", description: "受控或通过 `useAppShell()` 切换左右侧栏的展开与收起" },
          { name: "asideWidth", type: "number", default: "264", description: "右侧检查器/评论/目录栏宽度（px）" },
          { name: "embedded", type: "boolean", default: "false", description: "局部容器模式（高度 `100%` 并带圆角边框，替代全视口 `100dvh`）" },
        ],
      },
    ],
  },
  {
    slug: "icons",
    group: "primitives",
    category: "content",
    title: "Icons 矢量图标集",
    exportName: "@lec-space/ui/icons",
    subpath: "icons",
    tag: "统一图标层",
    signature: "32 组 SF Symbols 光学对齐 24×24 矢量图标：统一收敛全库共用图标，零外部依赖、全按需 Tree-shaking。",
    description:
      "所有组件库内部共用的方向箭头、关闭/清除、选中对勾、语义状态、加载指示器及时间/文件/媒体/工具图标已全部收敛至 `@lec-space/ui/icons`。支持 `size` / `strokeWidth` / `currentColor` 继承，装饰态默认自动 `aria-hidden=\"true\"`，传入 `aria-label` 自动切换为 `role=\"img\"`。",
    hero: { id: "primitive-icons", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "icons",
        imports: ["SearchIcon", "ChevronRightIcon", "CheckIcon", "XIcon", "StarIcon"],
      },
      {
        type: "when",
        use: [
          "组件库内部与宿主应用需要轻量、零依赖、与 `@lec-space/ui` 线宽和视觉重心完全一致的常用界面图标",
          "需要用 `createIcon` 按同一套光学与无障碍契约快速扩展业务图标",
        ],
        avoid: [
          "需要上千个行业专属图形时，可按需搭配 `lucide-react` 等第三方全量图标库使用",
        ],
      },
      {
        type: "props",
        rows: [
          { name: "size", type: "number | string", default: "16", description: "图标宽高尺寸（推荐 14 / 16 / 18 / 20 / 24px 阶梯）" },
          { name: "strokeWidth", type: "number | string", default: "1.75", description: "24×24 视图框下的线条粗细，随相邻字重微调" },
          { name: "aria-label", type: "string", description: "不传时自动 `aria-hidden=\"true\"`；传入时自动切换 `role=\"img\"` 供屏幕阅读器播报" },
          { name: "filled / draw / trackOpacity", type: "boolean / boolean / number", description: "分别用于 `StarIcon` 实心态、`CheckIcon` 描边动画、`SpinnerIcon` 底轨透明度" },
        ],
      },
    ],
  },
];
