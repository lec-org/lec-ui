import type { CSSProperties, ReactNode } from "react";

/** 通用图表数据行类型 */
export type ChartDatum = Record<string, unknown>;

/** 双通道点标记几何形状（避免仅靠颜色区分系列） */
export type ChartSymbolShape = "circle" | "square" | "triangle" | "diamond";

/** 折线/面积曲线插值方式 */
export type ChartCurveType = "linear" | "monotone" | "step";

/** Y 轴位置：默认 right（Apple HIG 尾缘对齐，保持页面前缘整洁） */
export type ChartYAxisSide = "right" | "left";

/** 图表渲染模式：auto（默认，超过 400 点自动切换 Canvas 2D 高性能渲染）/ svg / canvas（零 WebGL2） */
export type ChartRendererMode = "auto" | "svg" | "canvas";

/** 单条数据系列配置 */
export interface ChartSeriesConfig {
  /** 数据对象中对应的数值字段键名 */
  key: string;
  /** 系列语义名称（用于图例、Tooltip 与无障碍播报，避免仅用颜色命名） */
  label: string;
  /** 可选自定义颜色（默认自动分配 `--lg-chart-1..8` 语义色板） */
  color?: string;
  /** 可选双通道点标记形状（多系列默认按圆/方/三角/菱形自动分配） */
  symbol?: ChartSymbolShape;
  /** 可选双通道虚线样式（如 `"6 4"`，多折线默认自动分配区分） */
  dash?: string;
  /** 可选系列专属单位（用于数值与无障碍播报，避免歧义缩写） */
  unit?: string;
}

/** 水平/垂直参考阈值线（对标 Apple Swift Charts RuleMark） */
export interface ChartReferenceLine {
  /** 阈值线在数值轴上的位置 */
  value: number;
  /** 参考线语义标注（如「目标线」「安全上限」） */
  label?: string;
  /** 参考线颜色，默认 `--lg-fg-muted` */
  color?: string;
  /** 是否虚线绘制，默认 true */
  dashed?: boolean;
}

/** 悬浮/键盘聚焦时的单条读数项 */
export interface ChartReadoutItem {
  /** 系列唯一键 */
  key: string;
  /** 系列语义名称 */
  label: string;
  /** 原始数值 */
  value: number | null;
  /** 格式化后的展示文案 */
  formattedValue: string;
  /** 系列颜色 */
  color: string;
  /** 双通道几何形状 */
  symbol?: ChartSymbolShape;
  /** 双通道虚线模式 */
  dash?: string;
}

/** 悬浮/聚焦读数快照（供 Tooltip 与 aria-live 共用） */
export interface ChartReadoutSnapshot {
  /** 上下文标题（X 轴类目或时间点，如「6 月 6 日」） */
  contextLabel: string;
  /** 当前上下文下的各系列读数列表 */
  items: readonly ChartReadoutItem[];
}

/** 等价无障碍数据表列定义 */
export interface ChartDataTableColumn {
  /** 数据行字段名 */
  key: string;
  /** 列标题 */
  label: string;
  /** 是否数值列（自动右对齐并开启 tabular-nums） */
  numeric?: boolean;
  /** 自定义单元格格式化 */
  format?: (value: unknown, row: ChartDatum) => string;
}

/** 图表头部描述与无障碍通用属性 */
export interface ChartBaseProps {
  /** 图表主标题（建议使用清晰描述性标题） */
  title?: ReactNode;
  /** 结论型大标题/副标题摘要（Apple HIG：让用户无需细看坐标即可掌握核心洞见） */
  summary?: ReactNode;
  /** 数值单位（上提至标题区，避免每个 Y 轴刻度重复带长单位） */
  unit?: string;
  /** 标题栏右侧自定义操作槽（如时间范围分段器、筛选器） */
  actions?: ReactNode;
  /** 图表容器高度（px），默认 260 */
  height?: number;
  /** 无障碍图表名称（建议写明指标、对象与时间范围，禁止只写“图表”） */
  ariaLabel?: string;
  /** 无障碍结构概述（图表类型、坐标含义、上下界与宏观摘要） */
  ariaDescription?: string;
  /** X 轴语义名称（用于生成无障碍结构概述） */
  xAxisLabel?: string;
  /** Y 轴语义名称（用于生成无障碍结构概述） */
  yAxisLabel?: string;
  /** 是否显示图例，默认多系列自动显示 */
  showLegend?: boolean;
  /** 是否允许点击图例切换系列显隐，默认 true */
  interactiveLegend?: boolean;
  /** 是否展示「数据表」一键切换按钮（提供等价无障碍表格替代），默认 true */
  showDataTableToggle?: boolean;
  /** 自定义数据表列（省略时按 xKey + series 自动生成） */
  dataTableColumns?: readonly ChartDataTableColumn[];
  /** 自定义焦点无障碍播报格式化（遵循 Apple HIG 5 准则） */
  formatA11yAnnouncement?: (snapshot: ChartReadoutSnapshot) => string;
  /** 渲染引擎：auto（默认，>400 点自动切 Canvas 2D）/ svg / canvas（均零 WebGL2） */
  renderer?: ChartRendererMode;
  /** 多图游标联动分组名（配合 `<ChartSyncProvider>` 实现 Dashboard 多图同步标尺擦洗） */
  syncGroup?: string;
  /** 等价无障碍数据表最大预览行数，默认 200（防止万级大数据展开表格阻塞主线程） */
  tableMaxRows?: number;
  /** 自定义容器类名 */
  className?: string;
  /** 自定义容器内联样式 */
  style?: CSSProperties;
}
