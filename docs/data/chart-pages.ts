import type { DocPage } from "./types";

/**
 * `@lec-space/ui/charts` 数据可视化图表层 P0 组件文档（对标 Apple HIG Charting Data & Swift Charts）。
 */
export const CHART_PAGES: DocPage[] = [
  {
    slug: "chart-bar",
    group: "charts",
    title: "BarChart 条形与柱状图",
    exportName: "BarChart",
    subpath: "charts/bar",
    signature:
      "对标 Apple Swift Charts `BarMark`：强制零基线、堆叠 1.5px 同背景分隔缝、默认尾缘 Y 轴对齐与等价无障碍数据表。",
    description:
      "用于跨类别数值对比、局部占整体比例及随时间分桶的总和展示。内置垂直柱图、水平条形图、分组与堆叠布局、参考阈值线（`RuleMark`）以及全绘图区大热区擦洗交互。",
    hero: { id: "chart-bar", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/bar",
        imports: ["BarChart"],
      },
      {
        type: "when",
        use: [
          "对比多个离散类目的数值大小，或展示按天/周/月汇总的总量（如活跃设备、销售额）",
          "用堆叠条形图呈现部分与整体的构成比例（内置 1.5px 分隔缝保障色觉障碍可读性）",
          "长类目名称场景切换 `orientation=\"horizontal\"` 避免 X 轴文字拥挤旋转",
        ],
        avoid: [
          "单纯罗列原始明细数据、无需直观比较或趋势分析时，改用可排序搜索的 `Table`",
          "需要刻意截断 Y 轴以观察远离零区的细微波动（如心率），改用 `LineChart`",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "图表数据源对象数组" },
          { name: "xKey", type: "string", description: "类目轴字段键名" },
          { name: "series", type: "readonly ChartSeriesConfig[]", description: "数据系列定义（key / label / color / unit）" },
          { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "垂直柱图或水平条形图" },
          { name: "layout", type: '"grouped" | "stacked"', default: '"grouped"', description: "多系列分组或堆叠（堆叠自动加 1.5px 背景色分隔缝）" },
          { name: "yAxisSide", type: '"right" | "left"', default: '"right"', description: "垂直柱图 Y 轴位置（默认尾缘对齐页面前缘）" },
          { name: "valueDomain", type: "readonly [number, number]", description: "固定数值轴上下界；省略时强制从 0 起步计算动态上界" },
          { name: "referenceLines", type: "readonly ChartReferenceLine[]", description: "目标线/均值线等参考规则线" },
          { name: "title / summary / unit", type: "ReactNode / string", description: "结论型标题、摘要与上提至头部的统一单位" },
          { name: "showDataTableToggle", type: "boolean", default: "true", description: "是否提供一键展开等价无障碍数据表" },
          { name: "height", type: "number", default: "260", description: "绘图区高度（px）" },
        ],
      },
    ],
  },
  {
    slug: "chart-line",
    group: "charts",
    title: "LineChart 折线图",
    exportName: "LineChart",
    subpath: "charts/line",
    signature:
      "对标 Apple Swift Charts `LineMark` + `PointMark`：双通道线型与多点形色盲友好编码、支持非零动态范围与全绘图区垂直标尺擦洗。",
    description:
      "通过折线斜率清晰揭示随时间或连续变量的变化幅度与总体趋势。内置单调无过冲平滑曲线（Fritsch-Carlson）、多系列虚线 + 几何点形双通道区分，以及适合心率/股价等远离零区指标的动态范围模式。",
    hero: { id: "chart-line", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/line",
        imports: ["LineChart"],
      },
      {
        type: "when",
        use: [
          "展示随时间连续变化的指标趋势（如心率、营收增速、系统延迟）",
          "多序列对比时自动叠加不同线型与圆/方/三角/菱形点标记，绝不单靠颜色区分",
          "远离零区且需放大关键波动的场景保持默认 `zeroBaseline={false}`",
        ],
        avoid: [
          "离散无顺序类目对比（容易误导趋势连续性），改用 `BarChart`",
          "单张图塞入超过 5 条高密重叠折线，建议拆分小图或提供系列筛选",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "时序或连续数据对象数组" },
          { name: "xKey", type: "string", description: "X 轴字段键名" },
          { name: "series", type: "readonly ChartSeriesConfig[]", description: "数据系列配置（支持自定义 symbol 与 dash）" },
          { name: "curve", type: '"monotone" | "linear" | "step"', default: '"monotone"', description: "曲线插值模式（monotone 无过冲平滑）" },
          { name: "zeroBaseline", type: "boolean", default: "false", description: "是否强制 Y 轴包含 0 基线" },
          { name: "yDomain", type: "readonly [number, number]", description: "固定 Y 轴范围（如电量 `[0, 100]`）" },
          { name: "yAxisSide", type: '"right" | "left"', default: '"right"', description: "Y 轴位置（默认尾缘对齐）" },
          { name: "showSymbols", type: "boolean", description: "是否叠加多点形双通道点标记（默认点数 <= 16 自动开启）" },
          { name: "enableDashChannel", type: "boolean", default: "true", description: "多序列是否自动启用虚线双通道区分" },
          { name: "referenceLines", type: "readonly ChartReferenceLine[]", description: "水平参考阈值线（如安全上限、均值线）" },
        ],
      },
    ],
  },
  {
    slug: "chart-area",
    group: "charts",
    title: "AreaChart 面积与区间图",
    exportName: "AreaChart",
    subpath: "charts/area",
    signature:
      "对标 Apple Swift Charts `AreaMark`：支持纵向渐变面积、堆叠构成面积（带表面分隔描边）与上下界波动/置信范围带。",
    description:
      "在折线趋势基础上以面积强化体量感或区间跨度。支持三种形态：单/多序列渐变面积、堆叠面积（自动锁定零基线并施加背景色描边分隔），以及通过 `rangeBand` 呈现如日温范围、预测置信区间等上下界范围带。",
    hero: { id: "chart-area", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/area",
        imports: ["AreaChart"],
      },
      {
        type: "when",
        use: [
          "展示随时间累积的体量变化或各组成部分在总量中的演变（`stacked` 模式）",
          "用 `rangeBand` 在主折线背后叠加最低–最高温、P50–P99 延迟或预测置信区间",
        ],
        avoid: [
          "多条非堆叠不透明面积相互遮挡导致底层序列看不清，此时改用 `LineChart`",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "图表数据源" },
          { name: "xKey", type: "string", description: "X 轴字段键名" },
          { name: "series", type: "readonly ChartSeriesConfig[]", description: "主面积/折线系列配置" },
          { name: "stacked", type: "boolean", default: "false", description: "是否堆叠面积（开启后自动强制零基线并加背景分隔描边）" },
          { name: "rangeBand", type: "AreaRangeBandConfig", description: "上下界范围带（`minKey` / `maxKey` / `label` / `color`）" },
          { name: "curve", type: '"monotone" | "linear" | "step"', default: '"monotone"', description: "曲线插值方式" },
          { name: "zeroBaseline", type: "boolean", default: "true", description: "是否强制零基线（堆叠模式恒为 true）" },
          { name: "yAxisSide", type: '"right" | "left"', default: '"right"', description: "Y 轴位置（默认尾缘对齐）" },
        ],
      },
    ],
  },
  {
    slug: "chart-donut",
    group: "charts",
    title: "DonutChart 环形与饼图",
    exportName: "DonutChart",
    subpath: "charts/donut",
    signature:
      "对标 Apple Swift Charts `SectorMark`：强制扇区视觉分隔缝、环形中心总计随焦点实时联动，支持点击图例显隐重算占比。",
    description:
      "用于表达少量分类（建议 2–6 项）在整体中的占比构成。默认采用更具呼吸感的环形形态（`innerRadiusRatio={0.64}`），在圆心直接展示总计数值或当前聚焦扇区占比，设为 `0` 即可切为实心饼图。",
    hero: { id: "chart-donut", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/donut",
        imports: ["DonutChart"],
      },
      {
        type: "when",
        use: [
          "表达 2–6 个清晰互斥类别占总体的构成比例（如存储占比、预算分配）",
          "在环形中心直接突出汇总值，减少用户跨区域扫视成本",
        ],
        avoid: [
          "分类超过 6–7 项或存在大量 < 2% 极细碎分片，改用按大小降序排列的水平 `BarChart`",
          "单指标完成率/容量占比，改用更紧凑的 `Gauge` 量表原语",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly DonutChartItem[]", description: "分片数据（`key` / `label` / `value` / `color?`）" },
          { name: "innerRadiusRatio", type: "number", default: "0.64", description: "内径占比（`0` 为实心饼图，`>= 0.45` 显示中心总计）" },
          { name: "gapAngle", type: "number", default: "0.025", description: "相邻扇区间隙弧度（叠加 1.5px 背景色描边保障色觉区分）" },
          { name: "cornerRadius", type: "number", default: "5", description: "扇区圆角（px）" },
          { name: "centerLabel", type: "string", default: '"总计"', description: "环形中心默认副标题" },
          { name: "onSelectItem", type: "(item: DonutChartItem) => void", description: "点击/选中某一扇区回调" },
        ],
      },
    ],
  },
  {
    slug: "chart-sparkline",
    group: "charts",
    title: "Sparkline 迷你趋势图",
    exportName: "Sparkline",
    subpath: "charts/sparkline",
    signature:
      "对标 Apple HIG 缩略概览图规范：零坐标轴噪音、单无障碍总标签不劫持按钮焦点，与详情大图保持色系连续性。",
    description:
      "面向 `Statistic` 指标卡、列表卡片与 `Table` 单元格的高密度迷你趋势快照。支持渐变面积、折线与迷你柱三种形态，遵守 Apple HIG「小图仅用单个简洁无障碍标签、同数据集大小图保持同色同型连续性」原则。",
    hero: { id: "chart-sparkline", backdrop: "neutral" },
    blocks: [
      {
        type: "install",
        subpath: "charts/sparkline",
        imports: ["Sparkline"],
      },
      {
        type: "when",
        use: [
          "在指标卡（`Statistic`）、侧栏列表或表格行内提供一眼扫视的趋势方向预览",
          "作为点击进入完整详情大图（`LineChart` / `AreaChart`）前的同色连续缩略入口",
        ],
        avoid: [
          "需要精确估读数值刻度、多系列对比或标尺擦洗分析时，改用完整 `LineChart` / `BarChart`",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly number[]", description: "数值序列数组" },
          { name: "variant", type: '"area" | "line" | "bar"', default: '"area"', description: "迷你图呈现形态" },
          { name: "curve", type: '"monotone" | "linear" | "step"', default: '"monotone"', description: "折线/面积曲线插值方式" },
          { name: "color", type: "string", default: '"var(--lg-chart-1)"', description: "语义色调（建议与同数据集大图保持一致）" },
          { name: "highlightLast", type: "boolean", default: "true", description: "折线/面积模式是否高亮末端数据点" },
          { name: "width / height", type: "number | string / number", default: "120 / 32", description: "渲染尺寸" },
          { name: "ariaLabel", type: "string", description: "必填：单个简洁高级别无障碍摘要（如「近 10 日活跃呈上升趋势」）" },
        ],
      },
    ],
  },
  {
    slug: "chart-composed",
    group: "charts",
    title: "ComposedChart 多标记组合图",
    exportName: "ComposedChart",
    subpath: "charts/composed",
    signature:
      "对标 Apple Swift Charts 多 Mark 自由组合：在同一坐标系按面积 → 柱形 → 折线 → 多点形散点 → 参考阈值线清晰叠加。",
    description:
      "当单一标记无法同时表达「总量对比 + 目标趋势 + 极值锚点」时使用。自动按视觉层级叠放各标记、含柱形时自动锁零基线，共享双通道图例、全绘图区擦洗标尺、等价无障碍数据表与 5 准则语音播报。",
    hero: { id: "chart-composed", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/composed",
        imports: ["ComposedChart"],
      },
      {
        type: "when",
        use: [
          "同一量纲下同时对比柱状实际值、折线预算/均值趋势与散点峰值/目标（如季度经营复盘）",
          "需要叠加水平阈值参考线（`referenceLines`）突显达标与告警边界",
        ],
        avoid: [
          "把不同量纲、毫无关联的 4–5 组指标强行塞进同一画布导致读图负担",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "共享 X 轴的数据源" },
          { name: "xKey", type: "string", description: "类目/时间字段名" },
          { name: "series", type: "readonly ComposedSeriesConfig[]", description: "每个系列可独立指定 `type: 'bar' | 'line' | 'area' | 'scatter'` 及 `symbol` / `dash`" },
          { name: "curve", type: '"monotone" | "linear" | "step"', default: '"monotone"', description: "折线与面积插值曲线" },
          { name: "zeroBaseline", type: "boolean", description: "是否强制零基线（包含 `bar` 系列时自动强制为 true）" },
          { name: "referenceLines", type: "readonly ChartReferenceLine[]", description: "参考阈值规则线" },
          { name: "yAxisSide", type: '"right" | "left"', default: '"right"', description: "Y 轴位置（默认尾缘对齐）" },
        ],
      },
    ],
  },
];
