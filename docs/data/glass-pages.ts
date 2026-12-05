import type { DocPage } from "./types";

/**
 * 15 个液态玻璃交互原子文档（单源配置）。
 * 所有组件均运行于全页唯一的原生 WebGL2 共享引擎之上，零 three、零 Tailwind。
 */
export const GLASS_PAGES: DocPage[] = [
  {
    slug: "button",
    group: "glass",
    title: "Button 按钮",
    exportName: "GlassButton",
    subpath: "button",
    verb: "按压",
    signature: "按下时产生橡胶筋形变与近距液桥融合的透明/有色玻璃按钮。",
    description:
      "基于 `@ui-sdk/react/button` 与共享 WebGL2 引擎打造。支持透明折射与高饱和有色玻璃双材质、拖拽形变、相邻按钮液桥融合，以及返回 Promise 时的内置异步加载态。",
    hero: { id: "glass-button-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "页面或浮层中最核心的主操作按钮（如提交、发起、确认）",
          "悬浮于图片、色彩块或画布之上的工具操作入口",
          "需要自带异步防连点 loading 反馈的动作按钮",
        ],
        avoid: [
          "高密度表格行内重复出现的几十个次级操作按钮（请使用普通无玻璃按钮）",
          "需要液滴融合 → 旋转 → 对勾三段式确认反馈的强确认动作（请使用 `GlassActionButton`）",
        ],
      },
      {
        type: "install",
        subpath: "button",
        imports: ["GlassButton"],
      },
      { type: "h", id: "variants", text: "材质与异步态" },
      {
        type: "p",
        text: "通过 `material=\"tinted\"` 配合 CSS 变量 `--lg-button-bg` / `--lg-button-fg` 即可渲染高饱和有色玻璃；`onClick` 返回 `Promise` 时自动进入 `data-pending` 并阻止重复触发。",
      },
      {
        type: "demo",
        id: "glass-button-variants",
        title: "透明、有色与尺寸变体",
        backdrop: "orbs",
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "material",
            type: '"clear" | "tinted"',
            default: '"clear"',
            description: "玻璃材质：`clear` 透明折射自动反色，`tinted` 有色高饱和玻璃。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "按钮尺寸档位（高度分别为 36px / 44px / 52px）。",
          },
          {
            name: "icon",
            type: "ReactNode",
            description: "图标节点，配合 `iconPosition` 控制在文案前或后展示。",
          },
          {
            name: "iconPosition",
            type: '"start" | "end"',
            default: '"end"',
            description: "图标放置位置。",
          },
          {
            name: "tint",
            type: "number",
            default: "0.72",
            description: "有色模式下的着霜浓度（0~1）。",
          },
          {
            name: "onClick",
            type: "(e: MouseEvent) => void | Promise<unknown>",
            description: "点击回调；返回 Promise 时自动呈现加载旋转态并防止重复点击。",
          },
        ],
      },
    ],
  },
  {
    slug: "action-button",
    group: "glass",
    title: "ActionButton 动作按钮",
    exportName: "GlassActionButton",
    subpath: "action-button",
    verb: "融合",
    signature: "末端箭头液滴在点击时融回主体，依次演绎加载与成功对勾。",
    description:
      "专为需要明确过程反馈的异步关键动作设计。点击后分离的箭头小液滴通过 WebGL 融合回主胶囊，依次切换加载旋转、对勾脉动与自动复位。",
    hero: { id: "glass-action-button-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "发布版本、部署上线、保存配置等需要清晰状态反馈的异步提交动作",
          "希望在不跳转页面的情况下完成“点击 → 执行中 → 已完成”闭环反馈",
        ],
        avoid: [
          "普通的同步路由跳转或切换按钮（请使用 `GlassButton`）",
          "高危不可逆操作需要防误触拖拽确认时（请使用 `GlassSlideToConfirm`）",
        ],
      },
      {
        type: "install",
        subpath: "action-button",
        imports: ["GlassActionButton"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "onAction",
            type: "() => void | Promise<unknown>",
            description: "点击触发的异步动作；Promise resolve 后进入成功态，reject 时回退空闲态。",
          },
          {
            name: "pendingLabel",
            type: "ReactNode",
            default: '"处理中"',
            description: "异步进行中显示的提示文案。",
          },
          {
            name: "successLabel",
            type: "ReactNode",
            default: '"已完成"',
            description: "执行成功后显示的提示文案。",
          },
          {
            name: "resetAfter",
            type: "number",
            description: "成功态持续毫秒数；设置后自动复位回初始态，不传则停留在成功态。",
          },
          {
            name: "material",
            type: '"clear" | "tinted"',
            default: '"clear"',
            description: "玻璃材质风格。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "控件高度规格。",
          },
        ],
      },
    ],
  },
  {
    slug: "button-group",
    group: "glass",
    title: "ButtonGroup 按钮组",
    exportName: "GlassButtonGroup",
    subpath: "button-group",
    verb: "共享",
    signature: "将一组关联操作收束进同一块液态玻璃胶囊，支持水平与垂直排列。",
    description:
      "多个相关动作共享一块连续的玻璃折射本体，内置微距分割线，并可与 `GlassDropdownMenuTrigger` 或 `GlassMenuTrigger` 无缝组合实现拆分菜单按钮。",
    hero: { id: "glass-button-group-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "工具栏中 2~4 个高频强关联动作（例如 归档 / 分享 / 更多）",
          "需要共享同一块玻璃轮廓、避免多个独立按钮视觉碎片化",
        ],
        avoid: [
          "表达单选视图切换状态（请使用 `GlassTabs`）",
          "超过 5 个动作的长工具条（应将低频项折叠进 `GlassDropdownMenu`）",
        ],
      },
      {
        type: "install",
        subpath: "button-group",
        imports: [
          "GlassButtonGroup",
          "GlassButtonGroupItem",
          "GlassButtonGroupSeparator",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "按钮组排列方向。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "组内所有按钮项共享的尺寸规格。",
          },
          {
            name: "material",
            type: '"clear" | "tinted"',
            default: '"clear"',
            description: "整块玻璃胶囊的材质类型。",
          },
        ],
      },
    ],
  },
  {
    slug: "tabs",
    group: "glass",
    title: "Tabs 选项卡",
    exportName: "GlassTabs",
    subpath: "tabs",
    verb: "游走",
    signature: "选中态以一枚透明折射光学透镜在轨道上物理滑行。",
    description:
      "基于 `@ui-sdk/react/tabs` 实现完整键盘方向键与 ARIA 语义；切换选项时透明透镜沿轨道弹簧滑行并实时放大折射经过的文字。",
    hero: { id: "glass-tabs-basic", backdrop: "words" },
    blocks: [
      {
        type: "when",
        use: [
          "时间维度、主题切换、视图模式等 2~5 项互斥分段切换",
          "需要高频点击且期望具备鲜明物理质感的顶栏控制器",
        ],
        avoid: [
          "选项超过 6 个或文本过长（请使用 `GlassSelect`）",
          "跨页面级主导航栏（建议使用标准语义链接与侧边栏）",
        ],
      },
      {
        type: "install",
        subpath: "tabs",
        imports: ["GlassTabs"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "options",
            type: "GlassTabOption<T>[]",
            description: "选项数组，每项包含 `value`、`label`、可选 `icon` 与 `disabled`。",
          },
          {
            name: "value",
            type: "T",
            description: "受控当前选中值。",
          },
          {
            name: "defaultValue",
            type: "T",
            description: "非受控初始选中值。",
          },
          {
            name: "onValueChange",
            type: "(value: T) => void",
            description: "选中值变化回调。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "分段轨道尺寸。",
          },
        ],
      },
    ],
  },
  {
    slug: "card",
    group: "glass",
    title: "Card 卡片",
    exportName: "GlassCard",
    subpath: "card",
    verb: "承载",
    signature: "默认静止零消耗的磨砂玻璃容器，支持开启 live 模式实时折射移动背景。",
    description:
      "默认 `live={false}` 在首帧完成离屏快照与着色器渲染后即完全停机（0% 静止 GPU 消耗）；当卡片背后存在流动色块或视频时，可开启 `live` 实时追踪折射。",
    hero: { id: "glass-card-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "仪表盘关键指标卡、悬浮摘要卡、视觉展示区的核心容器",
          "置于彩色插画或动态背景之上的半透明信息承载面",
        ],
        avoid: [
          "长篇正文阅读容器或大表单页面（请使用纯净 `--lg-surface` 容器）",
          "不要在静止背景上盲目开启 `live={true}`，保持默认即可兼顾质感与续航",
        ],
      },
      {
        type: "install",
        subpath: "card",
        imports: ["GlassCard"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "live",
            type: "boolean",
            default: "false",
            description: "是否持续采样动态背景；静态背景保持 `false` 可实现静止零消耗。",
          },
          {
            name: "blur",
            type: "number",
            default: "5",
            description: "径向磨砂模糊半径（px），值越小折射越通透。",
          },
          {
            name: "tint",
            type: "number",
            default: "0.7",
            description: "着霜遮盖浓度（0~1），平衡通透度与文字可读性。",
          },
          {
            name: "radius",
            type: "number",
            default: "28",
            description: "卡片圆角半径（px），同步传递给 WebGL2 SDF 圆角矩形。",
          },
        ],
      },
    ],
  },
  {
    slug: "badge",
    group: "glass",
    title: "Badge 徽标",
    exportName: "GlassBadge",
    subpath: "badge",
    verb: "流动",
    signature: "高饱和着霜液态胶囊徽标，支持文字流经透镜与自定义色调。",
    description:
      "适合用于版本号、状态标签、焦点角标。可通过 CSS 变量 `--lg-badge-bg` 与 `tint` 灵活控制颜色与通透度。",
    hero: { id: "glass-badge-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "页面标题旁的版本徽章（如 v2 Beta、Zero Three）",
          "需要从复杂背景中脱颖而出的高亮状态标识",
        ],
        avoid: [
          "表格内数百行密集状态列（大量 WebGL 节点会分散焦点，请用纯 CSS 标签）",
        ],
      },
      {
        type: "install",
        subpath: "badge",
        imports: ["GlassBadge"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "children",
            type: "string",
            description: "在玻璃曲面下连续循环流动的短文案（如 `\"v2 Beta\"`）。",
          },
          {
            name: "tint",
            type: "number",
            default: "0.82",
            description: "背景染色与着霜不透明度（0~1）。",
          },
          {
            name: "speed",
            type: "number",
            default: "0.4",
            description: "静止时每秒文案循环流速（悬停父容器时自然加速）。",
          },
          {
            name: "onClick",
            type: "MouseEventHandler<HTMLButtonElement>",
            default: "—",
            description: "设置后以按钮展示微标，支持键盘激活。",
          },
          {
            name: "disabled",
            type: "boolean",
            default: "false",
            description: "禁用可点击微标。",
          },
          {
            name: "dotColor",
            type: "string",
            description: "循环文案之间的分隔圆点颜色，默认继承文字色。",
          },
          {
            name: "className",
            type: "string",
            description: "自定义样式类，可通过 `--lg-badge-bg` 覆盖品牌染色。",
          },
        ],
      },
    ],
  },
  {
    slug: "select",
    group: "glass",
    title: "Select 选择器",
    exportName: "GlassSelect",
    subpath: "select",
    verb: "拉断",
    signature: "选项面板从触发按钮拉出一段液态颈部，展开后弹性拉断独立悬浮。",
    description:
      "采用 `GOOEY` 液态物理，底层定位、焦点循环、首字母检索与原生 Top Layer 全部由 `@ui-sdk/react/select` 驱动。",
    hero: { id: "glass-select-basic", backdrop: "orbs", tall: true },
    blocks: [
      {
        type: "when",
        use: [
          "工作空间角色、排序维度、模型切换等单选下拉场景",
          "需要完整键盘导航与屏幕阅读器兼容的玻璃风选择器",
        ],
        avoid: [
          "仅 2~3 个高频切换项且希望一眼可见（请使用 `GlassTabs`）",
          "上百条远程异步检索数据（请使用 `GlassSearch`）",
        ],
      },
      {
        type: "install",
        subpath: "select",
        imports: ["GlassSelect"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "options",
            type: "GlassSelectOption[]",
            description: "选项列表，支持 `value`、`label`、`disabled`。",
          },
          {
            name: "value",
            type: "string | null",
            description: "受控选中值。",
          },
          {
            name: "onValueChange",
            type: "(value: string | null) => void",
            description: "选项变更回调。",
          },
          {
            name: "label",
            type: "string",
            description: "无障碍名称与占位标签。",
          },
          {
            name: "placeholder",
            type: "string",
            default: '"请选择"',
            description: "未选中时的占位文案。",
          },
        ],
      },
    ],
  },
  {
    slug: "popover",
    group: "glass",
    title: "Popover 气泡框",
    exportName: "GlassPopover",
    subpath: "popover",
    verb: "膨胀",
    signature: "触发按钮原位膨胀变形为轻量气泡面板，关闭时文案回流收拢。",
    description:
      "采用 `MORPH` 原位变形物理，适合承载提醒设置、快捷确认、轻表单等紧凑交互面板。",
    hero: { id: "glass-popover-basic", backdrop: "orbs", tall: true },
    blocks: [
      {
        type: "when",
        use: [
          "与触发按钮强绑定的快捷设置、二次确认或轻说明浮层",
          "希望视觉焦点连续衔接而非突兀弹出的微交互面板",
        ],
        avoid: [
          "大段表单编辑或阻断式模态流程（请使用无玻璃 `Dialog`）",
          "纯只读简短文字提示（请使用无玻璃 `Tooltip`）",
        ],
      },
      {
        type: "install",
        subpath: "popover",
        imports: [
          "GlassPopover",
          "GlassPopoverTrigger",
          "GlassPopoverContent",
          "GlassPopoverTitle",
          "GlassPopoverDescription",
          "GlassPopoverClose",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "open / defaultOpen",
            type: "boolean",
            description: "受控或非受控展开状态。",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            description: "展开/收起状态变更回调。",
          },
          {
            name: "side",
            type: '"top" | "bottom" | "left" | "right"',
            default: '"bottom"',
            description: "（Content）相对于触发器的展开方位。",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"center"',
            description: "（Content）对齐方式。",
          },
        ],
      },
    ],
  },
  {
    slug: "dropdown-menu",
    group: "glass",
    title: "DropdownMenu 下拉菜单",
    exportName: "GlassDropdownMenu",
    subpath: "dropdown-menu",
    verb: "展开",
    signature: "从单个按钮或整条 GlassButtonGroup 末端液态拉出操作列表。",
    description:
      "与 `GlassButtonGroup` 深度联动：传入 `asChild` 即可让菜单从整条按钮组的玻璃本体平滑伸展，支持分割线与危险操作高亮。",
    hero: { id: "glass-dropdown-menu-basic", backdrop: "orbs", tall: true },
    blocks: [
      {
        type: "when",
        use: [
          "按钮组末端的“更多操作”下拉列表",
          "单层扁平动作集合（复制、导出、归档、删除）",
        ],
        avoid: [
          "需要勾选框、单选组、多级子菜单或快捷键列（请使用 `GlassMenu`）",
        ],
      },
      {
        type: "install",
        subpath: "dropdown-menu",
        imports: [
          "GlassDropdownMenu",
          "GlassDropdownMenuTrigger",
          "GlassDropdownMenuContent",
          "GlassDropdownMenuItem",
          "GlassDropdownMenuSeparator",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "asChild",
            type: "boolean",
            default: "false",
            description: "（Trigger）将触发行为合并到子元素（如 `GlassButtonGroupItem`）。",
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            default: '"start"',
            description: "（Content）面板相对触发器的对齐边。",
          },
          {
            name: "destructive",
            type: "boolean",
            default: "false",
            description: "（Item）标记为破坏性危险操作样式。",
          },
          {
            name: "onSelect",
            type: "() => void",
            description: "（Item）菜单项被点击或回车激活时触发。",
          },
        ],
      },
    ],
  },
  {
    slug: "menu",
    group: "glass",
    title: "Menu 结构化菜单",
    exportName: "GlassMenu",
    subpath: "menu",
    verb: "倾倒",
    signature: "完整桌面级结构化玻璃菜单：分组、复选、单选、子菜单与快捷键。",
    description:
      "采用 `GROW` 倾倒展开物理，支持分组标题、多选 CheckboxItem、单选 RadioGroup、多级悬浮 SubMenu 以及右侧快捷键提示。",
    hero: { id: "glass-menu-basic", backdrop: "orbs", tall: true },
    blocks: [
      {
        type: "when",
        use: [
          "桌面级上下文菜单、视图配置菜单（排序/置顶/移动子目录/快捷键）",
          "同时包含动作项与状态切换项的复合菜单",
        ],
        avoid: [
          "仅 3~4 个纯点击动作的轻量下拉（使用 `GlassDropdownMenu` 更简洁）",
        ],
      },
      {
        type: "install",
        subpath: "menu",
        imports: [
          "GlassMenu",
          "GlassMenuTrigger",
          "GlassMenuContent",
          "GlassMenuGroup",
          "GlassMenuLabel",
          "GlassMenuItem",
          "GlassMenuCheckboxItem",
          "GlassMenuRadioGroup",
          "GlassMenuRadioItem",
          "GlassMenuSub",
          "GlassMenuSubTrigger",
          "GlassMenuSubContent",
          "GlassMenuShortcut",
          "GlassMenuSeparator",
        ],
      },
      { type: "h", id: "props", text: "核心子组件" },
      {
        type: "props",
        rows: [
          {
            name: "GlassMenuCheckboxItem",
            type: "{ checked, onCheckedChange }",
            description: "带勾选状态的菜单项，点击切换布尔开关。",
          },
          {
            name: "GlassMenuRadioGroup",
            type: "{ value, onValueChange }",
            description: "管理组内互斥单选 `GlassMenuRadioItem`。",
          },
          {
            name: "GlassMenuSub",
            type: "SubTrigger + SubContent",
            description: "级联子菜单，悬浮或右方向键展开。",
          },
          {
            name: "GlassMenuShortcut",
            type: "children: ReactNode",
            description: "右侧对齐的等宽快捷键提示标签（如 `⌘S`）。",
          },
        ],
      },
    ],
  },
  {
    slug: "search",
    group: "glass",
    title: "Search 液滴搜索",
    exportName: "GlassSearch",
    subpath: "search",
    verb: "萌芽",
    signature: "聚焦空置后末端萌芽分出数据源液滴，键入即时弹性展开多层检索结果。",
    description:
      "支持同时接入本地静态列表与异步远程搜索（自动携带 `AbortSignal` 取消竞态请求），聚焦空置片刻后端点自动萌芽分出切换图层液滴。",
    hero: { id: "glass-search-basic", backdrop: "orbs", tall: true },
    blocks: [
      {
        type: "when",
        use: [
          "工作台全局搜索、跨类型（应用/文档/成员）统一检索入口",
          "需要带异步防竞态与分类图层切换的焦点搜索体验",
        ],
        avoid: [
          "普通表单字段中的文本录入（请使用基础原子 `Input` / `InputGroup`）",
        ],
      },
      {
        type: "install",
        subpath: "search",
        imports: ["GlassSearch"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "layers",
            type: "GlassSearchLayer[]",
            description: "数据源图层列表，每层支持静态 `items` 或异步 `search(query, signal)`。",
          },
          {
            name: "layersAfter",
            type: "number",
            default: "1200",
            description: "聚焦且输入为空后多少毫秒触发末端图层液滴萌芽。",
          },
          {
            name: "onAction",
            type: "(item, layer) => void",
            description: "用户点击或回车选中某条搜索结果时触发。",
          },
          {
            name: "placeholder",
            type: "string",
            description: "搜索框占位文案。",
          },
        ],
      },
    ],
  },
  {
    slug: "slide-to-confirm",
    group: "glass",
    title: "SlideToConfirm 滑动确认",
    exportName: "GlassSlideToConfirm",
    subpath: "slide-to-confirm",
    verb: "拖拽",
    signature: "将液态玻璃滑块拖拽至轨道末端，以防误触的方式执行关键异步动作。",
    description:
      "未达终点松手自动弹簧回弹；抵达终点后进入异步执行加载态与成功对勾态，可配置 `resetAfter` 自动复位。",
    hero: { id: "glass-slide-to-confirm-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "生产环境发布、资金转账、清空实例等高风险防误触确认场景",
          "替代繁琐的二次输入确认弹窗，用物理手势建立操作仪式感",
        ],
        avoid: [
          "高频日常操作（反复滑动会带来操作疲劳，请使用 `GlassButton`）",
        ],
      },
      {
        type: "install",
        subpath: "slide-to-confirm",
        imports: ["GlassSlideToConfirm"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "onConfirm",
            type: "() => void | Promise<unknown>",
            description: "滑至末端后触发的确认回调，支持异步 Promise。",
          },
          {
            name: "pendingLabel",
            type: "ReactNode",
            default: '"确认中"',
            description: "异步执行期间的轨道文案。",
          },
          {
            name: "successLabel",
            type: "ReactNode",
            default: '"已确认"',
            description: "确认成功后的轨道文案。",
          },
          {
            name: "resetAfter",
            type: "number",
            description: "成功态自动复位的延迟毫秒数。",
          },
        ],
      },
    ],
  },
  {
    slug: "switch",
    group: "glass",
    title: "Switch 开关",
    exportName: "GlassSwitch",
    subpath: "switch",
    verb: "翻转",
    tag: "零 Three",
    signature: "按住并横向拖动旋钮时膨胀为透明折射透镜，零 three 原生 WebGL2 绘制。",
    description:
      "已彻底移除原参考库中的 Three.js 依赖，与全页其余液态组件共用唯一原生 WebGL2 引擎。支持点击切换与按住旋钮横向拖拽物理跟随。",
    hero: { id: "glass-switch-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "即时生效的布尔偏好设置（推送通知、深色联动、功能实验开关）",
        ],
        avoid: [
          "需要随整张表单统一点击“提交”才生效的多选协议（请使用 `GlassCheckbox`）",
        ],
      },
      {
        type: "install",
        subpath: "switch",
        imports: ["GlassSwitch"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "checked / defaultChecked",
            type: "boolean",
            description: "受控或非受控开关状态。",
          },
          {
            name: "onCheckedChange",
            type: "(checked: boolean) => void",
            description: "开关状态变化回调。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "开关轨道与旋钮尺寸档位。",
          },
          {
            name: "color",
            type: "string",
            default: '"#3291ff"',
            description: "开启态轨道强调色（支持任意 CSS 颜色值）。",
          },
          {
            name: "label / description",
            type: "ReactNode",
            description: "自带的关联标题与辅助说明。",
          },
        ],
      },
    ],
  },
  {
    slug: "slider",
    group: "glass",
    title: "Slider 滑块",
    exportName: "GlassSlider",
    subpath: "slider",
    verb: "滑动",
    tag: "零 Three",
    signature: "按住拖动手柄时切换为通透宽幅光学透镜并随拖动速度弹性拉伸。",
    description:
      "与全页共用唯一原生 WebGL2 上下文（零 `three`），支持键盘方向键精细步进、首尾图标以及可自定义的静止磨砂浓度 `restFrost`。",
    hero: { id: "glass-slider-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "音量、亮度、透明度、缩放倍率等连续数值微调场景",
        ],
        avoid: [
          "需要精确键入多位数字的业务参数（请结合 `Input type=\"number\"`）",
        ],
      },
      {
        type: "install",
        subpath: "slider",
        imports: ["GlassSlider"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "value / defaultValue",
            type: "number",
            description: "受控或非受控当前数值。",
          },
          {
            name: "min / max / step",
            type: "number",
            default: "0 / 100 / 1",
            description: "数值范围与步进精度。",
          },
          {
            name: "onValueChange",
            type: "(value: number) => void",
            description: "数值实时变更回调。",
          },
          {
            name: "restFrost",
            type: "number",
            default: "1",
            description: "静止态手柄磨砂度（`0` 为静止即通透透镜，`1` 为默认磨砂）。",
          },
          {
            name: "color",
            type: "string",
            default: '"#3291ff"',
            description: "已填充进度轨的强调色。",
          },
          {
            name: "startIcon / endIcon",
            type: "ReactNode",
            description: "轨道首尾辅助图标。",
          },
        ],
      },
    ],
  },
  {
    slug: "checkbox",
    group: "glass",
    title: "Checkbox 复选框",
    exportName: "GlassCheckbox",
    subpath: "checkbox",
    verb: "勾选",
    tag: "零 Three",
    signature: "覆有一层微距透明玻璃帽的复选框，勾选时对勾描边在玻璃下平滑展开。",
    description:
      "零 `three` 原生 WebGL2 实现，支持圆角方形与圆形玻璃帽两种形态、三档尺寸以及自定义品牌选中色。",
    hero: { id: "glass-checkbox-basic", backdrop: "neutral" },
    blocks: [
      {
        type: "when",
        use: [
          "表单同意条款、多选配置项、偏好清单勾选",
        ],
        avoid: [
          "切换后立即生效的系统级开关（请使用 `GlassSwitch`）",
        ],
      },
      {
        type: "install",
        subpath: "checkbox",
        imports: ["GlassCheckbox"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "checked / defaultChecked",
            type: "boolean",
            description: "受控或非受控勾选状态。",
          },
          {
            name: "onCheckedChange",
            type: "(checked: boolean) => void",
            description: "勾选状态变化回调。",
          },
          {
            name: "shape",
            type: '"rounded" | "circle"',
            default: '"rounded"',
            description: "玻璃帽轮廓形态。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "复选框尺寸规格（16px / 18px / 22px）。",
          },
          {
            name: "color",
            type: "string",
            default: '"#3291ff"',
            description: "勾选态底色。",
          },
        ],
      },
    ],
  },
  {
    slug: "toolbar",
    group: "glass",
    title: "Toolbar 悬浮工具栏",
    exportName: "GlassToolbar",
    subpath: "toolbar",
    verb: "悬浮",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 Toolbar：三分区布局 + 无描边工具按钮 + Scroll Edge 滚动边缘渐隐。",
    description:
      "Apple HIG Liquid Glass 的核心功能壳层。浮于主内容画布之上，支持前导/中央/尾随三分区、内联标题以及柔和/锐利两种 Scroll Edge 边缘效果。",
    hero: { id: "glass-toolbar-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "应用顶栏导航与工具控制条（文档标题 + 视图切换 + 搜索/检查器）",
          "画布底部或表格批量选中时的悬浮操作条",
        ],
        avoid: [
          "不要把长表单字段塞进工具栏；保持每个分区 1~3 个高频动作",
        ],
      },
      {
        type: "install",
        subpath: "toolbar",
        imports: [
          "GlassToolbar",
          "GlassToolbarSection",
          "GlassToolbarTitle",
          "GlassToolbarButton",
          "GlassToolbarSeparator",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "variant",
            type: '"floating" | "attached"',
            default: '"floating"',
            description: "`floating` 为独立药丸悬浮条，`attached` 为吸附式圆角条。",
          },
          {
            name: "scrollEdge",
            type: '"none" | "soft" | "hard"',
            default: '"none"',
            description: "macOS Scroll Edge 滚动边缘渐隐或 1px 锐利分割。",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            default: '"md"',
            description: "工具栏高度档位（42px / 52px / 60px）。",
          },
          {
            name: "live",
            type: "boolean",
            default: "false",
            description: "背后存在实时滚动或动态画布时开启。",
          },
        ],
      },
    ],
  },
  {
    slug: "sidebar",
    group: "glass",
    title: "Sidebar 悬浮侧边栏",
    exportName: "GlassSidebar",
    subpath: "sidebar",
    verb: "导航",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 Sidebars - Composed：圆角独立悬浮玻璃侧栏、分组折叠与窄栏模式。",
    description:
      "遵循同心圆角法则（外框 22px - 内距 10px = 导航项 12px），支持分组可折叠标题、计数徽标、选中胶囊高亮以及 64px 仅图标折叠态。",
    hero: { id: "glass-sidebar-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "macOS 风格工作台、文档站、邮箱/网盘/项目空间的一级集合导航",
        ],
        avoid: [
          "深层 4~5 级以上的超长树形文件目录（请配合无玻璃 `OutlineView` 使用）",
        ],
      },
      {
        type: "install",
        subpath: "sidebar",
        imports: [
          "GlassSidebar",
          "GlassSidebarHeader",
          "GlassSidebarContent",
          "GlassSidebarGroup",
          "GlassSidebarItem",
          "GlassSidebarFooter",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "collapsed",
            type: "boolean",
            default: "false",
            description: "是否折叠为 64px 仅图标窄栏。",
          },
          {
            name: "width",
            type: "number | string",
            default: "248",
            description: "展开态宽度。",
          },
          {
            name: "collapsible",
            type: "boolean",
            default: "false",
            description: "（GlassSidebarGroup）允许点击分组标题折叠/展开。",
          },
          {
            name: "active / badge",
            type: "boolean / ReactNode",
            description: "（GlassSidebarItem）当前选中高亮态与右侧数字徽标。",
          },
        ],
      },
    ],
  },
  {
    slug: "dock",
    group: "glass",
    title: "Dock 悬浮停靠栏",
    exportName: "GlassDock",
    subpath: "dock",
    verb: "停靠",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 Dock：共享 WebGL2 玻璃底座 + 指针余弦近距波纹放大 + 运行状态点。",
    description:
      "适合多应用工作台底部快捷切换栏或画布工具停靠栏；指针划过时触发平滑余弦放大波纹，悬停弹出名称气泡，支持 `prefers-reduced-motion` 自动降级。",
    hero: { id: "glass-dock-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "多子应用工作台底部全局切换栏、创意画布快捷工具停靠栏",
        ],
        avoid: [
          "需要同时展示大量文字标签的常规后台菜单（请使用 `GlassSidebar`）",
        ],
      },
      {
        type: "install",
        subpath: "dock",
        imports: ["GlassDock", "GlassDockItem", "GlassDockSeparator"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "orientation",
            type: '"horizontal" | "vertical"',
            default: '"horizontal"',
            description: "停靠栏水平或垂直排列方向。",
          },
          {
            name: "tooltipMode",
            type: '"popover" | "native"',
            default: '"popover"',
            description: "相邻内容由原生视图承载时可选 native，使用系统提示显示名称。",
          },
          {
            name: "magnification",
            type: "number",
            default: "1.52",
            description: "指针靠近时的最大图标放大倍率（设为 `1` 关闭放大）。",
          },
          {
            name: "distance",
            type: "number",
            default: "148",
            description: "近距波纹影响半径（px，覆盖左右约 2.5~3 个图标）。",
          },
          {
            name: "active / badge",
            type: "boolean / ReactNode",
            description: "（GlassDockItem）底部运行指示点与右上角未读角标。",
          },
        ],
      },
    ],
  },
  {
    slug: "glass-toast",
    group: "glass",
    title: "GlassToast 液态通知",
    exportName: "GlassToastRegion",
    subpath: "glass-toast",
    verb: "浮现",
    tag: "macOS 27",
    signature:
      "对标 macOS 27 Liquid Glass - Notification：液态玻璃质感堆栈通知，与无玻璃 toast() 共用同一命令式 API。",
    description:
      "独立拆在 `./glass-toast` 子路径下，保证基础 `ToastRegion` 零 WebGL 负担；默认采用 `side=\"top\" align=\"center\"` 顶部居中布局，天然避开 Electron 窗口左上 macOS 红绿灯与右上 Windows 窗口控制按钮，同时支持 6 方位自由切换。",
    hero: { id: "glass-toast-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "install",
        subpath: "glass-toast",
        imports: ["GlassToastRegion", "toast"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "side / align",
            type: '"top" | "bottom" / "start" | "center" | "end"',
            default: '"top" / "center"',
            description: "通知堆栈在视口的 6 方位停靠位置；Electron 桌面端推荐默认顶部居中。",
          },
          {
            name: "blur / tint",
            type: "number / number",
            default: "5 / 0.76",
            description: "玻璃通知的径向模糊半径与着霜不透明度。",
          },
        ],
      },
    ],
  },
  {
    slug: "glass-combobox",
    group: "glass",
    title: "GlassCombobox 液态搜索选择",
    exportName: "GlassCombobox",
    subpath: "glass-combobox",
    verb: "浮选",
    tag: "macOS 27",
    signature:
      "共享 WebGL2 液态拉伸引擎（Stretch）：搜索胶囊拉出液态脖颈、扯断回弹并逐项交错浮现选项。",
    description:
      "结合 `@ui-sdk/react/combobox` 行为内核与同源于 `GlassSelect` 的 WebGL2 `GlassPopup` 物理拉伸引擎，支持中文输入法无打断键入、`<mark>` 命中高亮、逐项波纹入场与落点光学压感高光。",
    hero: { id: "glass-combobox-basic", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "悬浮工具栏、画布顶部或多彩舞台上的可搜索选择器（成员指派、应用跳转、集群切换）",
        ],
        avoid: [
          "密集纯白表单页里的常规搜索下拉（优先使用零 WebGL 的 `Combobox`）",
        ],
      },
      {
        type: "install",
        subpath: "glass-combobox",
        imports: ["GlassCombobox"],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "options",
            type: "GlassComboboxOption[]",
            description: "可搜索选项列表，支持 `value`、`label`、`description`、`icon`、`disabled`。",
          },
          {
            name: "value / defaultValue / onValueChange",
            type: "string | null / (v: string | null) => void",
            description: "受控或非受控选中值。",
          },
          {
            name: "size",
            type: '"sm" | "md"',
            default: '"md"',
            description: "液态搜索胶囊高度（38px / 46px）。",
          },
        ],
      },
    ],
  },
  {
    slug: "glass-mention",
    group: "glass",
    title: "GlassMention 液态提及",
    exportName: "GlassMention",
    subpath: "glass-mention",
    verb: "点名",
    tag: "macOS 27",
    signature:
      "共享 WebGL2 液态玻璃 `@提及` 胶囊（GlassMention / GlassMentionGroup）与玻璃光标跟随富输入框（GlassMentionInput）。",
    description:
      "交互式 `GlassMention` 胶囊原生享有悬停水滴微膨、按压光学高光与橡胶筋弹性拖拽；`GlassMentionInput` 则以真实 WebGL2 径向磨砂玻璃承载输入底座与 `@`/`#` 光标弹层，适合悬浮于多彩舞台、封面海报或玻璃看板之上的协作交互。",
    hero: { id: "glass-mention-input", backdrop: "orbs" },
    blocks: [
      {
        type: "when",
        use: [
          "悬浮于多彩画布、封面头图、视频/工坊舞台或玻璃工作台上的成员署名与快捷 `@` 评论栏",
          "需要同时支持透明折射（`clear`）与有色玻璃（`tinted`）的强调型成员胶囊",
        ],
        avoid: [
          "单屏大量密集渲染几十上百个成员胶囊的列表/表格（优先使用零 WebGL 的 `Mention` / `MentionInput`）",
        ],
      },
      {
        type: "install",
        subpath: "glass-mention",
        imports: ["GlassMention", "GlassMentionGroup", "GlassMentionInput", "toText"],
      },
      { type: "h", id: "pills", text: "液态玻璃胶囊与多人折叠（GlassMention / GlassMentionGroup）" },
      {
        type: "p",
        text: "悬停或按住拖曳下方胶囊，体验透明折射（`clear`）与有色玻璃（`tinted`）的水滴微膨、橡胶筋拉伸与背景自动反色；`+2` 溢出胶囊同样由 WebGL2 玻璃层渲染。",
      },
      {
        type: "demo",
        id: "glass-mention-pills",
        backdrop: "orbs",
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          {
            name: "name / avatar / self",
            type: "string / string / boolean",
            default: "self: false",
            description: "（GlassMention）展示名称、2px 同心圆头像与是否提及自己（`self=true` 默认切换为品牌蓝有色液态玻璃）。",
          },
          {
            name: "material / tone / prefix / size",
            type: '"clear" | "tinted" / MentionTone / string / "sm" | "md"',
            default: 'prefix: "" / size: "md"',
            description: "（GlassMention）透明折射或有色玻璃材质、语义色调、可选前缀与尺寸。",
          },
          {
            name: "pull / onClick",
            type: "boolean / MouseEventHandler",
            description: "（GlassMention）传入 `onClick` 自动启用水滴膨大与按住橡胶筋拖拽物理。",
          },
          {
            name: "options / triggers",
            type: "MentionOption[] / MentionTriggerConfig[]",
            description: "（GlassMentionInput）单触发 `@` 或多触发 `@` / `#` 候选配置。",
          },
          {
            name: "blur / tint",
            type: "number / number",
            default: "5 / 0.7",
            description: "（GlassMentionInput）输入底座与光标玻璃弹层的磨砂模糊半径与着霜浓度。",
          },
        ],
      },
    ],
  },
];
