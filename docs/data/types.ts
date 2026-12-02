/**
 * 文档站单源数据结构定义（纯 TypeScript，不依赖 React）。
 * 同一份数据同时驱动：
 * 1. 交互式组件文档站 UI 渲染
 * 2. AI 友好产物生成（llms.txt / llms-full.txt）
 * 3. 单页 Markdown 复制功能
 */

/** 属性表行定义 */
export type PropRow = {
  /** 属性名 */
  name: string;
  /** TypeScript 类型签名 */
  type: string;
  /** 默认值（无则展示 —） */
  default?: string;
  /** 中文说明（支持反引号包裹的行内代码） */
  description: string;
};

/** 舞台背景预设：影响 Demo 预览区的默认衬底（orbs 对应双向滑动彩色胶囊色块） */
export type StageBackdrop = "orbs" | "words" | "neutral";

/** 文档内容块联合类型 */
export type DocBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string; id: string }
  | { type: "list"; items: string[] }
  | { type: "note"; text: string }
  | {
      type: "demo";
      id: string;
      title?: string;
      backdrop?: StageBackdrop;
      tall?: boolean;
    }
  | { type: "code"; code: string; title?: string; lang?: "tsx" | "bash" | "scss" }
  | { type: "install"; subpath: string; imports: string[] }
  | { type: "props"; title?: string; rows: PropRow[] }
  | { type: "table"; columns: string[]; rows: string[][]; caption?: string }
  | { type: "when"; use: string[]; avoid: string[] }
  | { type: "index" };

/** 侧边栏分组标识 */
export type DocGroup = "start" | "form" | "charts" | "glass" | "primitives";

/**
 * Apple HIG 官方组件七大分类
 * 对齐 https://developer.apple.com/cn/design/human-interface-guidelines/components
 */
export type HigCategory =
  | "content"
  | "layout"
  | "menus"
  | "navigation"
  | "presentation"
  | "selection"
  | "status";

/** Apple HIG 分类元数据（按官方页面顺序排列） */
export const HIG_CATEGORIES: ReadonlyArray<{
  id: HigCategory;
  title: string;
  enTitle: string;
  description: string;
}> = [
  {
    id: "content",
    title: "内容",
    enTitle: "Content",
    description: "排版、图像、头像、表格、大纲、指标、轮播、标签与图标",
  },
  {
    id: "layout",
    title: "布局和组织",
    enTitle: "Layout and organization",
    description: "卡片、设置盒、分割线、手风琴、折叠、分栏与滚动区",
  },
  {
    id: "menus",
    title: "菜单和操作",
    enTitle: "Menus and actions",
    description: "按钮、复制、下拉菜单、右键菜单、菜单栏与撤销重做",
  },
  {
    id: "navigation",
    title: "导航和搜索",
    enTitle: "Navigation and search",
    description: "选项卡、面包屑、分页、步骤向导与命令面板",
  },
  {
    id: "presentation",
    title: "呈现",
    enTitle: "Presentation",
    description: "对话框、抽屉、警告框、操作表、气泡、悬停卡、文字与轻提示",
  },
  {
    id: "selection",
    title: "选择和输入",
    enTitle: "Selection and input",
    description: "文本与数值输入、选择器、开关、滑块、日期时间、颜色与上传",
  },
  {
    id: "status",
    title: "状态",
    enTitle: "Status",
    description: "进度指示、骨架屏、仪表盘、角标、提示横幅与空状态",
  },
];

/** 按 ID 查询 Apple HIG 分类元数据 */
export function higCategoryMeta(category?: HigCategory) {
  if (!category) return undefined;
  return HIG_CATEGORIES.find((c) => c.id === category);
}

/** 单篇文档页完整元数据与内容块 */
export type DocPage = {
  /** 路由标识，例如 "button" -> /docs/button */
  slug: string;
  /** 所属侧边栏分组 */
  group: DocGroup;
  /** 所属 Apple HIG 组件分类（基础无玻璃原语按 Apple HIG 七大类归组） */
  category?: HigCategory;
  /** 页面展示标题（中文友好名称） */
  title: string;
  /** 组件主导出标识符，例如 "GlassButton" */
  exportName?: string;
  /** 子路径导出名，例如 "button" -> "@lec-space/ui/button" */
  subpath?: string;
  /** 核心交互动词标签（液态玻璃组件专属，如 "按压"、"拉断"） */
  verb?: string;
  /** 徽标提示（如 "零 Three"、"WebGL2"、"无玻璃"） */
  tag?: string;
  /** 一句话核心定位 */
  signature?: string;
  /** 页面摘要说明 */
  description: string;
  /** 页首主演示 Demo ID */
  hero?: {
    id: string;
    backdrop?: StageBackdrop;
    tall?: boolean;
  };
  /** 正文结构化块列表 */
  blocks: DocBlock[];
};

export const DOC_GROUPS: ReadonlyArray<{
  id: DocGroup;
  title: string;
  subtitle: string;
}> = [
  { id: "start", title: "开始使用", subtitle: "架构、HIG 规范与接入" },
  { id: "form", title: "表单方案", subtitle: "B 端强类型表单（@lec-space/ui/form）" },
  { id: "charts", title: "数据图表", subtitle: "Apple HIG 零 WebGL2 图表层（@lec-space/ui/charts）" },
  { id: "glass", title: "液态玻璃", subtitle: "21 组 WebGL2 光学原子与壳层" },
  {
    id: "primitives",
    title: "基础原子",
    subtitle: "按 Apple HIG 七大类组织的无玻璃原语与图标",
  },
];
