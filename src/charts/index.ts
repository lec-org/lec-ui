/**
 * `@lec-space/ui/charts` 数据可视化图表层（Apple HIG Charting Data & Charts）。
 *
 * 架构边界：
 * - 基于 `@tanstack/charts` 无头计算与交互引擎 + 默认高分语义化 SVG 渲染；
 * - 零 WebGL2（严禁抢占液态玻璃引擎上下文）、零 Three.js、零 Tailwind；
 * - 全量内置尾缘 Y 轴、条形图零基线、堆叠视觉分隔、双通道色盲友好符号/线型、
 *   全绘图区擦洗、5 准则无障碍实时播报与等价数据表切换。
 */
export { AreaChart, type AreaChartProps, type AreaRangeBandConfig } from "./area";
export { BarChart, type BarChartProps } from "./bar";
export { BoxPlot, type BoxPlotProps } from "./box-plot";
export {
  ComposedChart,
  type ComposedChartProps,
  type ComposedSeriesConfig,
} from "./composed";
export {
  ChartContainer,
  ChartLegend,
  ChartTooltipCard,
  SymbolGlyph,
  type ChartContainerProps,
  type ChartLegendItem,
  type ChartLegendProps,
  type ChartTooltipCardProps,
  type SymbolGlyphProps,
} from "./core/chart-container";
export {
  AUTO_CANVAS_POINT_THRESHOLD,
  ChartSurface,
  type ChartSurfaceProps,
} from "./core/chart-surface";
export {
  APPLE_MOTION_RENDERER,
  APPLE_SPRING_TRANSITION,
  APPLE_TOOLTIP_MOTION,
} from "./core/motion";
export {
  ChartSyncProvider,
  useChartSyncCursor,
  type ChartSyncProviderProps,
} from "./core/sync";
export { DonutChart, type DonutChartItem, type DonutChartProps } from "./donut";
export { HeatMap, type HeatMapProps, type HeatMapTone } from "./heatmap";
export { Histogram, type HistogramProps } from "./histogram";
export { LineChart, type LineChartProps } from "./line";
export { symbolMark, type SymbolMarkOptions } from "./marks/symbol-mark";
export {
  APPLE_CHART_THEME,
  CHART_DASH_PATTERNS,
  CHART_PALETTE,
  CHART_SYMBOLS,
  defaultFormatA11yAnnouncement,
  formatChartValue,
  formatCompactTick,
} from "./palette";
export { RangeBarChart, type RangeBarChartProps } from "./range-bar";
export { ScatterChart, type ScatterChartProps } from "./scatter";
export { Sparkline, type SparklineProps } from "./sparkline";
export {
  WaterfallChart,
  type WaterfallChartProps,
  type WaterfallItem,
} from "./waterfall";
export type {
  ChartBaseProps,
  ChartCurveType,
  ChartDataTableColumn,
  ChartDatum,
  ChartReadoutItem,
  ChartReadoutSnapshot,
  ChartReferenceLine,
  ChartRendererMode,
  ChartSeriesConfig,
  ChartSymbolShape,
  ChartYAxisSide,
} from "./types";
