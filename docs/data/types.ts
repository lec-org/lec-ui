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
export type DocGroup = "start" | "form" | "glass" | "primitives";

/** 单篇文档页完整元数据与内容块 */
export type DocPage = {
  /** 路由标识，例如 "button" -> /docs/button */
  slug: string;
  /** 所属侧边栏分组 */
  group: DocGroup;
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
  { id: "glass", title: "液态玻璃", subtitle: "21 组 WebGL2 光学原子与壳层" },
  { id: "primitives", title: "基础原子", subtitle: "33 组 macOS 27 无玻璃原子" },
];
