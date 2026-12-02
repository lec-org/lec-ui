"use client";

import { useCallback, useMemo, useState } from "react";
import {
  binX,
  crosshair,
  defineChart,
  rect,
  type ChartPoint,
} from "@tanstack/charts";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import { buildReferenceMarks, createAppleTooltip } from "../core/helpers";
import { APPLE_RECT_PRIMARY_FOCUS_STATES } from "../core/motion";
import {
  APPLE_CHART_THEME,
  buildChartA11yOverview,
  computeNumericDomain,
  defaultFormatA11yAnnouncement,
  formatChartValue,
  formatCompactTick,
  toFiniteNumber,
} from "../palette";
import type {
  ChartBaseProps,
  ChartDataTableColumn,
  ChartDatum,
  ChartReadoutSnapshot,
  ChartReferenceLine,
  ChartYAxisSide,
} from "../types";

export interface HistogramProps extends ChartBaseProps {
  /** 原始样本数据：可直接传数字数组，或对象数组配合 `valueKey` */
  data: readonly number[] | readonly ChartDatum[];
  /** 当 `data` 为对象数组时指定数值字段名 */
  valueKey?: string;
  /** 期望分箱数量（传递给 `@tanstack/charts` `binX` 自动对齐熟悉边界），默认 10 */
  bins?: number;
  /** X 轴数值单位（如 `"ms"`、`"分"`） */
  xUnit?: string;
  /** 柱体语义色（默认 `--lg-chart-1` 苹果蓝） */
  color?: string;
  /** Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 柱顶圆角（px），默认 4 */
  barRadius?: number;
  /** 是否显示水平网格线，默认 true */
  showGrid?: boolean;
  /** 垂直参考阈值线（如均值线、P95 线） */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义 X 轴区间端点格式化 */
  xTickFormatter?: (value: number) => string;
  /** 自定义 Y 轴频数格式化 */
  yTickFormatter?: (value: number) => string;
  /** 点击某分箱柱回调 */
  onSelectBin?: (bin: {
    x1: number;
    x2: number;
    count: number;
    ratio: number;
  }) => void;
}

interface HistogramBinRow {
  x1: number;
  x2: number;
  mid: number;
  count: number;
  ratio: number;
}

/**
 * 直方图（对标 Apple Swift Charts `BarMark` + 连续数值分箱）：
 * 基于 `@tanstack/charts` `binX` 自动将连续观测值归入熟悉区间统计频数分布，
 * 强制零基线与相邻分箱 `1.5px` 同背景色分隔缝，内置 P95/均值参考线、区间占比读数卡与等价分箱数据表。
 */
export function Histogram({
  data,
  valueKey,
  bins = 10,
  xUnit,
  color = "var(--lg-chart-1)",
  yAxisSide = "right",
  barRadius = 4,
  showGrid = true,
  referenceLines,
  xTickFormatter,
  yTickFormatter,
  onSelectBin,
  title,
  summary,
  unit = "次",
  actions,
  height = 260,
  ariaLabel,
  ariaDescription,
  xAxisLabel = "数值区间",
  yAxisLabel = "频数",
  showDataTableToggle = true,
  dataTableColumns,
  formatA11yAnnouncement,
  renderer = "auto",
  tableMaxRows,
  className,
  style,
}: HistogramProps) {
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const numericSamples = useMemo<number[]>(() => {
    const out: number[] = [];
    for (const item of data) {
      const raw =
        typeof item === "number"
          ? item
          : valueKey
            ? (item as ChartDatum)[valueKey]
            : undefined;
      const n = toFiniteNumber(raw);
      if (n !== null) out.push(n);
    }
    return out;
  }, [data, valueKey]);

  const binRows = useMemo<HistogramBinRow[]>(() => {
    if (numericSamples.length === 0) return [];
    const total = numericSamples.length;
    const rawBins = binX(
      numericSamples.map((v) => ({ v })),
      {
        value: "v",
        thresholds: bins,
      },
    );
    return rawBins.map((b) => ({
      x1: b.x1,
      x2: b.x2,
      mid: (b.x1 + b.x2) / 2,
      count: b.value,
      ratio: total > 0 ? b.value / total : 0,
    }));
  }, [numericSamples, bins]);

  const xDomain = useMemo<[number, number]>(() => {
    if (binRows.length === 0) return [0, 100];
    const lo = binRows[0]!.x1;
    const hi = binRows[binRows.length - 1]!.x2;
    const refs = referenceLines?.map((r) => r.value) ?? [];
    return [Math.min(lo, ...refs), Math.max(hi, ...refs)];
  }, [binRows, referenceLines]);

  const yDomain = useMemo<[number, number]>(
    () =>
      computeNumericDomain(
        binRows.map((b) => b.count),
        { zeroBaseline: true },
      ),
    [binRows],
  );

  const formatXVal = useCallback(
    (v: number) =>
      xTickFormatter ? xTickFormatter(v) : formatChartValue(v, xUnit),
    [xTickFormatter, xUnit],
  );

  const resolvePointSnapshot = useCallback(
    (
      point: ChartPoint<any, any, any> | null | undefined,
    ): ChartReadoutSnapshot | null => {
      if (!point) return null;
      const bin = point.datum as HistogramBinRow | undefined;
      if (!bin) return null;
      const pct = (bin.ratio * 100).toFixed(1);
      return {
        contextLabel: `${formatXVal(bin.x1)} – ${formatXVal(bin.x2)}`,
        items: [
          {
            key: "count",
            label: `${yAxisLabel}（占比）`,
            value: bin.count,
            formattedValue: `${formatChartValue(bin.count, unit)}（${pct}%）`,
            color,
            symbol: "square",
          },
        ],
      };
    },
    [formatXVal, yAxisLabel, unit, color],
  );

  const definition = useMemo(() => {
    const formatX = xTickFormatter ?? formatCompactTick;
    const formatY = yTickFormatter ?? formatCompactTick;
    const gridStyle = showGrid
      ? { stroke: "var(--lg-chart-grid)", strokeOpacity: 1, strokeWidth: 1 }
      : false;

    return defineChart(
      {
        marks: [
          crosshair({
            x: {
              stroke: "var(--lg-border-strong)",
              strokeWidth: 1,
              strokeDasharray: "3 3",
            },
            y: false,
            marker: false,
          }),
          rect(binRows, {
            id: "histogram-bins",
            x1: "x1",
            x2: "x2",
            y1: () => 0,
            y2: "count",
            key: (b) => `${b.x1}:${b.x2}`,
            fill: color,
            // Apple HIG：相邻直方柱保留清晰表面色分隔缝
            stroke: "var(--lg-surface)",
            strokeWidth: 1.5,
            radius: [barRadius, barRadius, 0, 0] as const,
            states: APPLE_RECT_PRIMARY_FOCUS_STATES,
          }),
          ...buildReferenceMarks(referenceLines, "x"),
        ],
        scales: {
          x: {
            scale: () => scaleLinear().domain(xDomain),
            nice: false,
            grid: false,
            axis: {
              line: { stroke: "var(--lg-border)", strokeWidth: 1 },
              ticks: {
                spacing: 64,
                line: false,
                padding: 8,
                format: (v) => formatX(Number(v)),
              },
              tickLabels: {
                thin: { minGap: 10, priority: "ends" },
              },
            },
          },
          y: {
            side: yAxisSide,
            scale: () => scaleLinear().domain(yDomain),
            nice: true,
            grid: gridStyle,
            axis: {
              line: false,
              ticks: {
                count: 4,
                line: false,
                padding: 8,
                format: (v) => formatY(Number(v)),
              },
            },
          },
        },
        theme: APPLE_CHART_THEME,
      },
      {
        focus: "nearest",
        focusRing: false,
        svgAnimation: renderer !== "canvas",
        tooltip: createAppleTooltip(
          (primary) => resolvePointSnapshot(primary),
          formatA11yAnnouncement,
        ),
      },
    );
  }, [
    xTickFormatter,
    yTickFormatter,
    showGrid,
    binRows,
    color,
    barRadius,
    referenceLines,
    xDomain,
    yAxisSide,
    yDomain,
    renderer,
    resolvePointSnapshot,
    formatA11yAnnouncement,
  ]);

  const handleFocusChange = useCallback(
    (point: ChartPoint<any, any, any> | null) => {
      const snap = resolvePointSnapshot(point);
      if (!snap) return;
      const formatter = formatA11yAnnouncement ?? defaultFormatA11yAnnouncement;
      setLiveAnnouncement(formatter(snap));
    },
    [resolvePointSnapshot, formatA11yAnnouncement],
  );

  const handleFocusGroupChange = useCallback(
    (points: readonly ChartPoint<any, any, any>[]) => {
      handleFocusChange(points[0] ?? null);
    },
    [handleFocusChange],
  );

  const handleSelect = useCallback(
    (point: ChartPoint<any, any, any> | null) => {
      if (!point || !onSelectBin) return;
      const bin = point.datum as HistogramBinRow | undefined;
      if (bin) {
        onSelectBin({
          x1: bin.x1,
          x2: bin.x2,
          count: bin.count,
          ratio: bin.ratio,
        });
      }
    },
    [onSelectBin],
  );

  const computedAriaLabel =
    ariaLabel ?? (typeof title === "string" ? `${title}直方图` : "频数分布直方图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: "直方图",
        title: typeof title === "string" ? title : undefined,
        xAxisLabel,
        yAxisLabel,
        unit,
        domain: yDomain,
        seriesLabels: [yAxisLabel],
        referenceLines,
        pointCount: binRows.length,
        customDescription: ariaDescription,
      }),
    [
      title,
      xAxisLabel,
      yAxisLabel,
      unit,
      yDomain,
      referenceLines,
      binRows.length,
      ariaDescription,
    ],
  );

  const tableRows = useMemo<ChartDatum[]>(
    () =>
      binRows.map((b) => ({
        range: `${formatXVal(b.x1)} – ${formatXVal(b.x2)}`,
        count: b.count,
        percent: `${(b.ratio * 100).toFixed(1)}%`,
      })),
    [binRows, formatXVal],
  );

  const resolvedTableColumns = useMemo<readonly ChartDataTableColumn[]>(
    () =>
      dataTableColumns ?? [
        { key: "range", label: xUnit ? `${xAxisLabel}（${xUnit}）` : xAxisLabel },
        {
          key: "count",
          label: unit ? `${yAxisLabel}（${unit}）` : yAxisLabel,
          numeric: true,
          format: (raw) => {
            const n = toFiniteNumber(raw);
            return n !== null ? formatChartValue(n, unit) : "—";
          },
        },
        { key: "percent", label: "占比", numeric: true },
      ],
    [dataTableColumns, xAxisLabel, xUnit, yAxisLabel, unit],
  );

  return (
    <ChartContainer
      title={title}
      summary={summary}
      unit={unit}
      actions={actions}
      showLegend={false}
      showDataTableToggle={showDataTableToggle}
      tableMaxRows={tableMaxRows}
      liveAnnouncement={liveAnnouncement}
      data={tableRows}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <ChartSurface
        renderer={renderer}
        pointCount={binRows.length}
        definition={definition as any}
        height={height}
        ariaLabel={computedAriaLabel}
        ariaDescription={computedAriaDesc}
        onFocusChange={handleFocusChange}
        onFocusGroupChange={handleFocusGroupChange}
        onSelect={onSelectBin ? handleSelect : undefined}
        renderTooltipBody={({ primaryPoint }) => {
          const snapshot = resolvePointSnapshot(primaryPoint);
          if (!snapshot) return null;
          return <ChartTooltipCard snapshot={snapshot} />;
        }}
      />
    </ChartContainer>
  );
}
