import type { ChartTheme } from "@tanstack/charts";
import type {
  ChartDatum,
  ChartReadoutSnapshot,
  ChartSeriesConfig,
  ChartSymbolShape,
} from "./types";

/**
 * Apple HIG 校准 8 色语义色板（通过 CSS Token 实时响应浅/深色、Display P3 与增强对比）。
 */
export const CHART_PALETTE: readonly string[] = [
  "var(--lg-chart-1)",
  "var(--lg-chart-2)",
  "var(--lg-chart-3)",
  "var(--lg-chart-4)",
  "var(--lg-chart-5)",
  "var(--lg-chart-6)",
  "var(--lg-chart-7)",
  "var(--lg-chart-8)",
] as const;

/**
 * 多系列折线默认双通道线型序列（实线 / 虚线 / 点线 / 点划线），
 * 确保色觉障碍用户不依赖颜色也能分辨不同系列。
 */
export const CHART_DASH_PATTERNS: readonly (string | undefined)[] = [
  undefined,
  "6 4",
  "2 3",
  "8 3 2 3",
  "10 4",
  "4 3",
  "12 3 2 3 2 3",
  "3 2",
] as const;

/**
 * 多系列默认双通道点形序列（圆 / 方 / 三角 / 菱形）。
 */
export const CHART_SYMBOLS: readonly ChartSymbolShape[] = [
  "circle",
  "square",
  "triangle",
  "diamond",
] as const;

/**
 * 共享给 @tanstack/charts 的 Apple HIG 默认视觉主题。
 * 注：@tanstack/charts 内置 grid 组会施加 strokeOpacity: 0.11，因此 theme.grid 传 --lg-fg
 * 而在显式 grid 配置中通过 --lg-chart-grid + strokeOpacity: 1 精确掌控深浅色与增强对比度。
 */
export const APPLE_CHART_THEME: ChartTheme = {
  foreground: "var(--lg-fg)",
  muted: "var(--lg-chart-axis)",
  grid: "var(--lg-fg)",
  background: "transparent",
  palette: CHART_PALETTE,
  focusRing: {
    radius: 5.5,
    fill: "var(--lg-surface)",
    strokeWidth: 2,
  },
};

/** 为系列补齐默认颜色、双通道点形与双通道线型 */
export function resolveSeriesList(
  series: readonly ChartSeriesConfig[],
  options?: { enableDashChannel?: boolean },
): readonly (ChartSeriesConfig & {
  color: string;
  symbol: ChartSymbolShape;
  dash: string | undefined;
})[] {
  const useDash = options?.enableDashChannel && series.length > 1;
  return series.map((item, idx) => ({
    ...item,
    color: item.color ?? CHART_PALETTE[idx % CHART_PALETTE.length]!,
    symbol: item.symbol ?? CHART_SYMBOLS[idx % CHART_SYMBOLS.length]!,
    dash:
      item.dash !== undefined
        ? item.dash
        : useDash
          ? CHART_DASH_PATTERNS[idx % CHART_DASH_PATTERNS.length]
          : undefined,
  }));
}

/** 常规数值格式化（千分位、去除多余尾零） */
export function formatChartValue(value: number, unit?: string): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat("zh-CN", {
    maximumFractionDigits: abs >= 100 ? 0 : abs >= 10 ? 1 : 2,
  }).format(value);
  return unit ? `${formatted} ${unit}` : formatted;
}

/**
 * 紧凑 Y 轴刻度格式化（Apple HIG：紧凑视口尽量缩短垂直轴标签，长单位上提至标题）。
 */
export function formatCompactTick(value: number): string {
  if (!Number.isFinite(value)) return "";
  const abs = Math.abs(value);
  if (abs >= 1_000_000) {
    const n = value / 1_000_000;
    return `${Number.isInteger(n) ? n : n.toFixed(1)}M`;
  }
  if (abs >= 10_000) {
    const n = value / 1_000;
    return `${Number.isInteger(n) ? n : n.toFixed(1)}k`;
  }
  return new Intl.NumberFormat("zh-CN", {
    maximumFractionDigits: abs >= 10 ? 0 : 1,
  }).format(value);
}

/**
 * 安全提取数值（null/undefined/NaN 统一转为 null）。
 */
export function toFiniteNumber(raw: unknown): number | null {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : null;
  if (typeof raw === "string" && raw.trim() !== "") {
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

/**
 * 按 Apple HIG 零基线规则计算数值轴上下界：
 * - `zeroBaseline = true`（条形图强制）：确保包含 0，不夸大高度比例；
 * - `zeroBaseline = false`（远离零区的折线/心率等）：留出上下 ~10% 呼吸余量凸显真实波动。
 */
export function computeNumericDomain(
  values: readonly number[],
  options: {
    zeroBaseline: boolean;
    fixedDomain?: readonly [number, number];
    referenceValues?: readonly number[];
  },
): [number, number] {
  if (options.fixedDomain) {
    return [options.fixedDomain[0], options.fixedDomain[1]];
  }
  const all = [...values, ...(options.referenceValues ?? [])].filter(
    Number.isFinite,
  );
  if (all.length === 0) return [0, 100];

  let min = Math.min(...all);
  let max = Math.max(...all);

  if (options.zeroBaseline) {
    min = Math.min(0, min);
    max = Math.max(0, max);
    if (min === max) return [0, max === 0 ? 10 : max * 1.2];
    return [min, max * 1.06];
  }

  if (min === max) {
    const pad = Math.abs(min) * 0.1 || 5;
    return [min - pad, max + pad];
  }
  const span = max - min;
  const pad = span * 0.12;
  const lower = min >= 0 ? Math.max(0, min - pad) : min - pad;
  return [lower, max + pad];
}

/**
 * 遵循 Apple HIG 5 条图表无障碍标签准则生成默认播报文本：
 * 1. 上下文前置（X 轴时间/类目在前，数值在后）；
 * 2. 禁主观形容词，仅报真实数值；
 * 3. 尽量使用完整清晰格式与单位；
 * 4. 仅描述数据系列含义（label），绝不描述颜色外观；
 * 5. 全库统一先 X 后 Y 轴顺序。
 */
export function defaultFormatA11yAnnouncement(
  snapshot: ChartReadoutSnapshot,
): string {
  const parts = snapshot.items.map(
    (item) => `${item.label} ${item.formattedValue}`,
  );
  return `${snapshot.contextLabel}：${parts.join("，")}`;
}

/** 生成图表结构级无障碍概述（用于 `<desc>` 与无障碍容器描述） */
export function buildChartA11yOverview(options: {
  chartTypeName: string;
  title?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  unit?: string;
  domain?: readonly [number, number];
  seriesLabels: readonly string[];
  referenceLines?: readonly { value: number; label?: string }[];
  pointCount: number;
  customDescription?: string;
}): string {
  if (options.customDescription) return options.customDescription;
  const segments: string[] = [];
  if (options.title) segments.push(options.title);
  segments.push(`${options.chartTypeName}，共 ${options.pointCount} 组数据`);
  if (options.seriesLabels.length > 0) {
    segments.push(`包含系列：${options.seriesLabels.join("、")}`);
  }
  if (options.xAxisLabel || options.yAxisLabel) {
    const xPart = options.xAxisLabel ? `横轴为${options.xAxisLabel}` : "";
    const yPart = options.yAxisLabel
      ? `纵轴为${options.yAxisLabel}${options.unit ? `（单位：${options.unit}）` : ""}`
      : "";
    segments.push([xPart, yPart].filter(Boolean).join("，"));
  }
  if (options.domain) {
    segments.push(
      `数值范围 ${formatChartValue(options.domain[0], options.unit)} 至 ${formatChartValue(options.domain[1], options.unit)}`,
    );
  }
  if (options.referenceLines && options.referenceLines.length > 0) {
    const refDesc = options.referenceLines
      .map(
        (r) =>
          `${r.label ?? "参考线"} ${formatChartValue(r.value, options.unit)}`,
      )
      .join("、");
    segments.push(`参考阈值：${refDesc}`);
  }
  segments.push("使用左右方向键可逐项浏览数据读数");
  return `${segments.join("。")}。`;
}

/** 从数据行数组中安全读取字符串上下文标签 */
export function readCategoryLabel(row: ChartDatum, key: string): string {
  const raw = row[key];
  if (raw == null) return "";
  if (raw instanceof Date) {
    return `${raw.getMonth() + 1} 月 ${raw.getDate()} 日`;
  }
  return String(raw);
}
