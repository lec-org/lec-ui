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
  {
    slug: "chart-scatter",
    group: "charts",
    title: "ScatterChart 散点与气泡图",
    exportName: "ScatterChart",
    subpath: "charts/scatter",
    signature:
      "对标 Apple Swift Charts `PointMark`：揭示双连续变量的相关性、集群分布与异常点，支持面积正比气泡映射、线性回归趋势带与四象限参考线。",
    description:
      "用于探索两个数值维度之间的关联与象限划分。多分组自动叠加圆/方/三角/菱形双通道几何点形确保色盲可读；开启 `sizeKey` 时严格按面积正比（`Math.sqrt`）缩放气泡半径，杜绝线性半径夸大面积的视觉失真。",
    hero: { id: "chart-scatter", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/scatter",
        imports: ["ScatterChart"],
      },
      {
        type: "when",
        use: [
          "分析两个连续数值指标的相关性、聚集区或四象限落位（如投入 vs 营收、延迟 vs 吞吐）",
          "在双轴基础上叠加第 3 维规模量度（气泡图）或线性回归拟合趋势线（`showTrendLine`）",
        ],
        avoid: [
          "按等距时间序列展示连续走势（请使用 `LineChart` 或 `AreaChart`）",
          "气泡数量过多严重重叠导致可读性骤降时（请改用 `HeatMap` 热力密度矩阵）",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "散点或气泡数据源" },
          { name: "xKey / yKey", type: "string", description: "X / Y 连续数值字段名" },
          { name: "labelKey", type: "string", description: "单点名称字段（用于悬浮读数卡标题与无障碍播报上下文）" },
          { name: "groupKey / groups", type: "string / readonly ChartSeriesConfig[]", description: "多分组着色与多点形双通道编码，支持点击图例筛选" },
          { name: "sizeKey / sizeRange", type: "string / readonly [number, number]", default: "— / [5, 17]", description: "气泡尺寸字段及半径范围（内部按面积开方映射）" },
          { name: "showTrendLine", type: "boolean", default: "false", description: "是否叠加最小二乘线性回归趋势线与 95% 置信带" },
          { name: "xReferenceLines / yReferenceLines", type: "readonly ChartReferenceLine[]", description: "垂直与水平参考阈值线（适合四象限切分）" },
          { name: "zeroBaselineX / zeroBaselineY", type: "boolean", default: "false", description: "是否强制 X / Y 轴包含 0 基线" },
          { name: "yAxisSide", type: '"right" | "left"', default: '"right"', description: "Y 轴位置（默认尾缘对齐）" },
        ],
      },
    ],
  },
  {
    slug: "chart-range-bar",
    group: "charts",
    title: "RangeBarChart 区间条形与甘特图",
    exportName: "RangeBarChart",
    subpath: "charts/range-bar",
    signature:
      "对标 Apple Swift Charts `BarMark(xStart:xEnd:)` / `BarMark(yStart:yEnd:)`：精准表达项目甘特排期、睡眠/专注时段与每日温差浮点区间。",
    description:
      "当每个类目对应一段「起止范围」而非从零出发的单一总量时使用。支持水平甘特排期与垂直浮点区间两种方向，自动计算跨度并在悬浮读数卡、5 准则中文语音播报及等价无障碍数据表中同步呈现。",
    hero: { id: "chart-range-bar", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/range-bar",
        imports: ["RangeBarChart"],
      },
      {
        type: "when",
        use: [
          "展示任务排期甘特图、版本里程碑或时段分布（如睡眠阶段、值班时段）",
          "展示每日最低–最高温度、心率区间、价格波动范围等浮点区间对比",
        ],
        avoid: [
          "对比从 0 起步的单一总量数值（请使用强制零基线的 `BarChart`）",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "区间数据源（每行含类目、起点与终点）" },
          { name: "categoryKey", type: "string", description: "类目或任务名字段" },
          { name: "startKey / endKey", type: "string", description: "区间起点与终点数值字段" },
          { name: "groupKey / groups", type: "string / readonly ChartSeriesConfig[]", description: "按阶段或状态分组着色并生成可交互图例" },
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "水平甘特排期或垂直浮点区间方向" },
          { name: "valueDomain", type: "readonly [number, number]", description: "固定数值轴范围（如 `[1, 12]` 周或 `[0, 24]` 小时）" },
          { name: "referenceLines", type: "readonly ChartReferenceLine[]", description: "当前进度竖线或预警阈值横线" },
          { name: "valueFormatter / spanFormatter", type: "(v: number) => string", description: "端点刻度与跨度自定义格式化" },
        ],
      },
    ],
  },
  {
    slug: "chart-heatmap",
    group: "charts",
    title: "HeatMap 热力矩阵图",
    exportName: "HeatMap",
    subpath: "charts/heatmap",
    signature:
      "对标 Apple Swift Charts `RectangleMark`：以单色相 6 档明度连续色阶（严禁彩虹色）直观呈现二维矩阵的密度、负载或留存热度。",
    description:
      "通过行列网格色阶变化快速定位峰值时段与异常热点。色阶基于语义 Token 与 `color-mix` 动态生成，天然适配深浅色、Display P3 广色域与高对比度模式；单元格间保留清晰呼吸缝并支持居中数值标注与连续色阶图例条。",
    hero: { id: "chart-heatmap", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/heatmap",
        imports: ["HeatMap"],
      },
      {
        type: "when",
        use: [
          "按二维类目交叉定位高频热点或低谷（如星期 × 时段流量负载、集群 × 接口延迟、同期群留存）",
          "散点过于密集需要用网格色阶聚合呈现分布规律",
        ],
        avoid: [
          "需要精确对比具体数值大小差异（色阶适合看模式，精确比较请用 `BarChart`）",
          "严禁使用多色相彩虹色谱代替单色相连续明度色阶",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "扁平矩阵数据（每项含 `xKey`、`yKey` 与 `valueKey`）" },
          { name: "xKey / yKey / valueKey", type: "string", description: "列类目、行类目与热度数值字段名" },
          { name: "xCategories / yCategories", type: "readonly string[]", description: "显式指定行列顺序（省略时按数据出现顺序提取）" },
          { name: "tone", type: '"blue" | "green" | "amber" | "red" | "purple"', default: '"blue"', description: "Apple HIG 单色相连续色阶主色调" },
          { name: "valueDomain", type: "readonly [number, number]", description: "固定色阶映射范围（如 `[0, 100]` 百分比）" },
          { name: "showCellValues", type: "boolean", default: "false", description: "是否在单元格居中显示高对比等宽数值" },
          { name: "cellInset / cellRadius", type: "number", default: "2 / 5", description: "单元格呼吸分隔缝内边距与圆角" },
        ],
      },
    ],
  },
  {
    slug: "chart-histogram",
    group: "charts",
    title: "Histogram 直方图",
    exportName: "Histogram",
    subpath: "charts/histogram",
    signature:
      "基于 `@tanstack/charts` `binX` 自动将连续观测样本按熟悉边界分箱，强制零基线与相邻分箱分隔缝，直观呈现频数分布与长尾特征。",
    description:
      "适合分析接口延迟分布、成绩分段、客单价集中度等连续变量频数形态。自动计算各区间频数与占比，支持均值/P95 垂直参考线注释、5 准则中文语音播报及等价分箱数据表。",
    hero: { id: "chart-histogram", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/histogram",
        imports: ["Histogram"],
      },
      {
        type: "when",
        use: [
          "探索连续数值观测值的分布形状、集中区间与长尾异常（如响应耗时、评分分布）",
          "配合 `referenceLines` 标注均值、中位数或 P95 SLA 警戒线",
        ],
        avoid: [
          "对比彼此独立的离散分类总额（请使用 `BarChart`）",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly number[] | readonly ChartDatum[]", description: "原始样本数字数组或对象数组" },
          { name: "valueKey", type: "string", description: "对象数组模式下指定数值字段名" },
          { name: "bins", type: "number", default: "10", description: "期望分箱数量（自动对齐熟悉刻度边界）" },
          { name: "xUnit / unit", type: "string", default: '— / "次"', description: "横轴区间单位与纵轴频数单位" },
          { name: "referenceLines", type: "readonly ChartReferenceLine[]", description: "垂直参考阈值线（如中位数 / P95）" },
          { name: "renderer", type: '"auto" | "svg" | "canvas"', default: '"auto"', description: "渲染引擎模式（零 WebGL2）" },
        ],
      },
    ],
  },
  {
    slug: "chart-box-plot",
    group: "charts",
    title: "BoxPlot 箱线图",
    exportName: "BoxPlot",
    subpath: "charts/box-plot",
    signature:
      "Tukey 五数摘要箱线图：自动从原始样本计算下须、Q1、中位数、Q3、上须与离群异常点，精准对比多组数据的离散度与偏态。",
    description:
      "当均值会掩盖剧烈波动或离群极值时，箱线图能一眼揭示各组分布的中位水平、四分位距（IQR）与异常离群点。支持垂直/水平双方向、SLA 参考线、5 准则中文五数播报及五数汇总等价数据表。",
    hero: { id: "chart-box-plot", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/box-plot",
        imports: ["BoxPlot"],
      },
      {
        type: "when",
        use: [
          "跨节点/跨部门/跨实验组对比数值分布离散度、中位数与离群异常点（如多区域延迟对比、A/B 测试分布）",
        ],
        avoid: [
          "只需要看单一汇总均值或总量对比（请使用 `BarChart`）",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly ChartDatum[]", description: "原始观测样本数组（每行含分组与观测值）" },
          { name: "categoryKey / valueKey", type: "string", description: "分组类目字段名与观测数值字段名" },
          { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "垂直（尾缘 Y 轴）或水平排布方向" },
          { name: "zeroBaseline", type: "boolean", default: "false", description: "是否强制包含 0 基线" },
          { name: "referenceLines", type: "readonly ChartReferenceLine[]", description: "阈值参考线（如 SLA 告警线）" },
        ],
      },
    ],
  },
  {
    slug: "chart-waterfall",
    group: "charts",
    title: "WaterfallChart 瀑布图",
    exportName: "WaterfallChart",
    subpath: "charts/waterfall",
    signature:
      "财务营收与漏斗增减拆解桥图：强制零基线、台阶虚线串联累计轨迹，以颜色 + 显式 `+`/`−` 符号双通道区分正向增长与负向扣减。",
    description:
      "清晰讲述「如何从期初值一步步加减演变为期末净值」。支持自定义期初/小计/总计柱（`isTotal: true`）或自动追加净值总计，色盲用户可通过显式正负符号与阶梯方向准确辨识每一项贡献。",
    hero: { id: "chart-waterfall", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts/waterfall",
        imports: ["WaterfallChart"],
      },
      {
        type: "when",
        use: [
          "财务营收/利润桥接拆解、预算偏差归因、用户规模增减与流失过程分析",
        ],
        avoid: [
          "不具累加关系的独立分类对比（请使用 `BarChart`）",
        ],
      },
      { type: "h", id: "props", text: "API 属性" },
      {
        type: "props",
        rows: [
          { name: "data", type: "readonly WaterfallItem[]", description: "步骤数组（`label`、`value`、可选 `isTotal` 标记期初/小计/总计）" },
          { name: "showTotal / totalLabel", type: "boolean / string", default: 'true / "净值总计"', description: "末尾无总计项时是否自动追加净值总计柱" },
          { name: "showConnectors", type: "boolean", default: "true", description: "是否绘制相邻台阶间的水平虚线引导" },
          { name: "referenceLines", type: "readonly ChartReferenceLine[]", description: "预算或目标阈值参考线" },
          { name: "yAxisSide", type: '"right" | "left"', default: '"right"', description: "Y 轴位置（默认尾缘对齐）" },
        ],
      },
    ],
  },
  {
    slug: "chart-interactions",
    group: "charts",
    title: "高阶交互与大数据渲染",
    exportName: "ChartSyncProvider",
    subpath: "charts",
    signature:
      "对标 Apple Swift Charts 交互与向量化大数据规范：内置 `ChartSyncProvider` 多图游标联动、`brushable` 区间拖拽刷选、`zoomable` 视口缩放与 `renderer='auto'` 自适应 Canvas 2D。",
    description:
      "全套图表共享同一套零 WebGL2 高阶交互底座：Dashboard 中包裹 `<ChartSyncProvider>` 并传入相同 `syncGroup` 即可同步标尺；折线/面积图开启 `brushable` 即可拖选时段；数据点超过 400 时自动切 Canvas 2D 保持 60fps，且等价数据表默认截断前 200 条防止卡顿。",
    hero: { id: "chart-interactions", backdrop: "neutral", tall: true },
    blocks: [
      {
        type: "install",
        subpath: "charts",
        imports: ["ChartSyncProvider", "LineChart", "AreaChart"],
      },
      {
        type: "when",
        use: [
          "监控大盘/经营驾驶舱需要多张指标图同步十字标尺（`ChartSyncProvider` + `syncGroup`）",
          "用户需要拖拽选取时间区间做局部统计（`LineChart` / `AreaChart` 的 `brushable`）或缩放密集散点（`ScatterChart` 的 `zoomable`）",
          "高频采样超过 400 个数据点时依靠 `renderer='auto'` 无缝切 Canvas 2D（零 WebGL2）",
        ],
        avoid: [
          "不要在卡片缩略图（`Sparkline`）上开启刷选或缩放交互",
        ],
      },
      { type: "h", id: "props", text: "高阶通用属性" },
      {
        type: "props",
        rows: [
          { name: "renderer", type: '"auto" | "svg" | "canvas"', default: '"auto"', description: "渲染引擎：auto 在数据点 > 400 时自动切换 Canvas 2D（严守零 WebGL2）" },
          { name: "syncGroup", type: "string", description: "多图同步游标分组名（需置于 `<ChartSyncProvider>` 内）" },
          { name: "brushable / brushRange / onBrushChange", type: "boolean / [string, string] / fn", default: "false", description: "折线/面积图 X 轴区间拖拽刷选与键盘微调手柄" },
          { name: "zoomable / onZoomChange", type: "boolean / fn", default: "false", description: "散点图聚焦滚轮缩放与拖拽平移视口（缩放后自动提供「重置视图」按钮）" },
          { name: "tableMaxRows", type: "number", default: "200", description: "等价无障碍数据表最大预览行数，防止超大数据集展开表格阻塞主线程" },
        ],
      },
    ],
  },
];
