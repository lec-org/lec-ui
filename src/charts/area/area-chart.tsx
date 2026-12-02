"use client";

import { useCallback, useId, useMemo, useState } from "react";
import {
  areaY,
  crosshair,
  defineChart,
  lineY,
  stack,
  type ChartControl,
  type ChartGradient,
  type ChartMark,
  type ChartPoint,
} from "@tanstack/charts";
import { brushX, type BrushRange } from "@tanstack/charts/interaction/brush";
import { controlledSignal } from "@tanstack/charts/interaction/signal";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scaleOrdinal } from "@tanstack/charts/scales/ordinal";
import { scalePoint } from "@tanstack/charts/scales/point";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import { resolveChartCurve } from "../core/curves";
import {
  buildDefaultTableColumns,
  buildReferenceMarks,
  buildRowReadoutSnapshot,
  createAppleTooltip,
  useSeriesVisibility,
} from "../core/helpers";
import { useChartSyncCursor } from "../core/sync";
import {
  APPLE_CHART_THEME,
  buildChartA11yOverview,
  computeNumericDomain,
  defaultFormatA11yAnnouncement,
  formatChartValue,
  formatCompactTick,
  readCategoryLabel,
  resolveSeriesList,
  toFiniteNumber,
} from "../palette";
import type {
  ChartBaseProps,
  ChartCurveType,
  ChartDatum,
  ChartReadoutItem,
  ChartReferenceLine,
  ChartSeriesConfig,
  ChartYAxisSide,
} from "../types";

/** 置信区间 / 上下界范围带配置（如每日温度范围、预测上下界） */
export interface AreaRangeBandConfig {
  /** 下界字段名 */
  minKey: string;
  /** 上界字段名 */
  maxKey: string;
  /** 范围带语义名称（如「预测区间」「日温范围」） */
  label: string;
  /** 范围带色调，默认 `--lg-chart-1` */
  color?: string;
}

export interface AreaChartProps extends ChartBaseProps {
  /** 图表数据源 */
  data: readonly ChartDatum[];
  /** X 轴字段名 */
  xKey: string;
  /** 主数据系列配置 */
  series: readonly ChartSeriesConfig[];
  /** 是否堆叠面积，默认 false */
  stacked?: boolean;
  /** 可选上下界范围带（与主折线叠加呈现置信/波动区间） */
  rangeBand?: AreaRangeBandConfig;
  /** 曲线插值方式，默认 `"monotone"` */
  curve?: ChartCurveType;
  /** 是否强制从 0 起步；堆叠模式自动强制为 true，默认 true */
  zeroBaseline?: boolean;
  /** 固定 Y 轴上下界 */
  yDomain?: readonly [number, number];
  /** Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 是否显示网格线，默认 true */
  showGrid?: boolean;
  /** 参考阈值线 */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义数值格式化 */
  valueFormatter?: (value: number, seriesKey: string) => string;
  /** 自定义 Y 轴刻度格式化 */
  tickFormatter?: (value: number) => string;
  /** 是否开启 X 轴区间拖拽刷选（对标 Swift Charts `chartXSelection(range:)`） */
  brushable?: boolean;
  /** 受控刷选区间 `[startCategory, endCategory]` */
  brushRange?: readonly [string, string];
  /** 区间刷选变化回调 */
  onBrushChange?: (range: readonly [string, string]) => void;
}

interface StackedAreaRow {
  category: string;
  value: number;
  seriesKey: string;
  sourceRow: ChartDatum;
}

/**
 * 面积图（对标 Apple Swift Charts `AreaMark`）：
 * 支持纵向渐变面积、堆叠面积（带表面分隔描边）、上下界范围带（`rangeBand`）、区间刷选、多图同步游标与大数据自动 Canvas 渲染。
 */
export function AreaChart({
  data,
  xKey,
  series,
  stacked = false,
  rangeBand,
  curve = "monotone",
  zeroBaseline = true,
  yDomain,
  yAxisSide = "right",
  showGrid = true,
  referenceLines,
  valueFormatter,
  tickFormatter,
  brushable = false,
  brushRange,
  onBrushChange,
  title,
  summary,
  unit,
  actions,
  height = 260,
  ariaLabel,
  ariaDescription,
  xAxisLabel,
  yAxisLabel,
  showLegend,
  interactiveLegend = true,
  showDataTableToggle = true,
  dataTableColumns,
  formatA11yAnnouncement,
  renderer = "auto",
  syncGroup,
  tableMaxRows,
  className,
  style,
}: AreaChartProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const resolvedSeries = useMemo(
    () =>
      resolveSeriesList(series, { enableDashChannel: !stacked }).map((s) => ({
        ...s,
        symbol: "square" as const,
        dash: stacked ? undefined : (s.dash ?? ""),
      })),
    [series, stacked],
  );
  const { hiddenSeries, toggleSeries } = useSeriesVisibility(series);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const syncCursor = useChartSyncCursor(syncGroup, "x");
  const [internalBrush, setInternalBrush] = useState<BrushRange<string> | null>(
    null,
  );

  const visibleSeries = useMemo(
    () => resolvedSeries.filter((s) => !hiddenSeries.has(s.key)),
    [resolvedSeries, hiddenSeries],
  );

  const categories = useMemo(
    () => data.map((row) => readCategoryLabel(row, xKey)),
    [data, xKey],
  );

  const rowByCategory = useMemo(() => {
    const map = new Map<string, ChartDatum>();
    for (const row of data) {
      map.set(readCategoryLabel(row, xKey), row);
    }
    return map;
  }, [data, xKey]);

  const effectiveZeroBaseline = stacked ? true : zeroBaseline;

  const numericDomain = useMemo<[number, number]>(() => {
    const values: number[] = [];
    if (stacked && visibleSeries.length > 1) {
      for (const row of data) {
        let sum = 0;
        for (const s of visibleSeries) {
          const v = toFiniteNumber(row[s.key]);
          if (v !== null) sum += v;
        }
        values.push(sum);
      }
    } else {
      for (const row of data) {
        for (const s of visibleSeries) {
          const v = toFiniteNumber(row[s.key]);
          if (v !== null) values.push(v);
        }
        if (rangeBand) {
          const lo = toFiniteNumber(row[rangeBand.minKey]);
          const hi = toFiniteNumber(row[rangeBand.maxKey]);
          if (lo !== null) values.push(lo);
          if (hi !== null) values.push(hi);
        }
      }
    }
    return computeNumericDomain(values, {
      zeroBaseline: effectiveZeroBaseline,
      fixedDomain: yDomain,
      referenceValues: referenceLines?.map((r) => r.value),
    });
  }, [
    data,
    visibleSeries,
    stacked,
    rangeBand,
    effectiveZeroBaseline,
    yDomain,
    referenceLines,
  ]);

  const buildAreaSnapshot = useCallback(
    (row: ChartDatum) => {
      const base = buildRowReadoutSnapshot(
        row,
        xKey,
        visibleSeries,
        unit,
        valueFormatter,
      );
      if (!rangeBand) return base;
      const lo = toFiniteNumber(row[rangeBand.minKey]);
      const hi = toFiniteNumber(row[rangeBand.maxKey]);
      const rangeItem: ChartReadoutItem = {
        key: `${rangeBand.minKey}-${rangeBand.maxKey}`,
        label: rangeBand.label,
        value: hi,
        formattedValue:
          lo !== null && hi !== null
            ? `${formatChartValue(lo)} – ${formatChartValue(hi, unit)}`
            : "—",
        color: rangeBand.color ?? "var(--lg-chart-1)",
        symbol: "square",
      };
      return {
        contextLabel: base.contextLabel,
        items: [...base.items, rangeItem],
      };
    },
    [xKey, visibleSeries, unit, valueFormatter, rangeBand],
  );

  const resolvePointSnapshot = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined) => {
      if (!point) return null;
      const raw = point.datum as StackedAreaRow | ChartDatum | undefined;
      const row =
        (raw && "sourceRow" in raw ? (raw.sourceRow as ChartDatum) : raw) ??
        rowByCategory.get(String(point.xValue ?? ""));
      if (!row) return null;
      return buildAreaSnapshot(row);
    },
    [rowByCategory, buildAreaSnapshot],
  );

  const activeBrush = useMemo<BrushRange<string> | null>(() => {
    if (!brushable || categories.length < 2) return null;
    if (brushRange) return { start: brushRange[0], end: brushRange[1] };
    if (internalBrush) return internalBrush;
    const startIdx = Math.floor(categories.length * 0.25);
    const endIdx = Math.max(startIdx + 1, Math.floor(categories.length * 0.75));
    return {
      start: categories[startIdx]!,
      end: categories[Math.min(categories.length - 1, endIdx)]!,
    };
  }, [brushable, brushRange, internalBrush, categories]);

  const definition = useMemo(() => {
    const curveImpl = resolveChartCurve(curve);
    const formatTick = tickFormatter ?? formatCompactTick;
    const gridStyle = showGrid
      ? { stroke: "var(--lg-chart-grid)", strokeOpacity: 1, strokeWidth: 1 }
      : false;

    const gradients: ChartGradient[] = [];
    const marks: ChartMark<any, any, any>[] = [
      crosshair({
        x: {
          stroke: "var(--lg-border-strong)",
          strokeWidth: 1,
          strokeDasharray: "3 3",
        },
        y: false,
        marker: {
          radius: 4.5,
          fill: "var(--lg-surface)",
          strokeWidth: 2,
        },
      }),
      ...buildReferenceMarks(referenceLines, "y"),
    ];

    if (rangeBand) {
      const bandColor = rangeBand.color ?? "var(--lg-chart-1)";
      marks.push(
        areaY(data, {
          id: "area-range-band",
          x: (row) => readCategoryLabel(row, xKey),
          y1: (row) => toFiniteNumber(row[rangeBand.minKey]),
          y2: (row) => toFiniteNumber(row[rangeBand.maxKey]),
          fill: bandColor,
          fillOpacity: 0.16,
          stroke: bandColor,
          strokeWidth: 0.75,
          curve: curveImpl,
        }),
      );
    }

    const isStacked = stacked && visibleSeries.length > 1;
    if (isStacked) {
      const stackedRows: StackedAreaRow[] = [];
      for (const row of data) {
        const category = readCategoryLabel(row, xKey);
        for (const s of visibleSeries) {
          const val = toFiniteNumber(row[s.key]);
          if (val === null) continue;
          stackedRows.push({
            category,
            value: val,
            seriesKey: s.key,
            sourceRow: row,
          });
        }
      }

      marks.push(
        areaY(stackedRows, {
          id: "area-stacked",
          x: "category",
          y: "value",
          z: "seriesKey",
          color: "seriesKey",
          key: (d) => `${d.category}:${d.seriesKey}`,
          layout: stack(),
          fillOpacity: 0.78,
          // Apple HIG：堆叠相邻色块之间施加表面色描边分隔
          stroke: "var(--lg-surface)",
          strokeWidth: 1.5,
          curve: curveImpl,
        }),
      );
    } else {
      for (const s of visibleSeries) {
        const gradId = `area-grad-${uid}-${s.key}`;
        gradients.push({
          id: gradId,
          type: "linear",
          x1: 0,
          y1: 0,
          x2: 0,
          y2: 1,
          stops: [
            { offset: 0, color: s.color, opacity: 0.28 },
            { offset: 1, color: s.color, opacity: 0.02 },
          ],
        });

        marks.push(
          areaY(data, {
            id: `area-${s.key}`,
            x: (row) => readCategoryLabel(row, xKey),
            y1: () => numericDomain[0],
            y2: (row) => toFiniteNumber(row[s.key]),
            fill: `url(#${gradId})`,
            curve: curveImpl,
          }),
        );
        marks.push(
          lineY(data, {
            id: `area-line-${s.key}`,
            x: (row) => readCategoryLabel(row, xKey),
            y: (row) => toFiniteNumber(row[s.key]),
            z: () => s.key,
            key: (row, idx) => `${s.key}:${readCategoryLabel(row, xKey)}:${idx}`,
            stroke: s.color,
            strokeWidth: 2,
            strokeDasharray: s.dash,
            lineCap: "round",
            lineJoin: "round",
            curve: curveImpl,
            points: true,
          }),
        );
      }
    }

    const controls: ChartControl<any, any>[] = [];
    if (brushable && activeBrush && categories.length >= 2) {
      controls.push(
        brushX<string>({
          id: "area-brush-x",
          values: categories,
          ariaLabel: `${xAxisLabel ?? "区间"}刷选`,
          startAriaLabel: "区间起点",
          endAriaLabel: "区间终点",
          handleSize: 6,
          selectionStyle: {
            fill: "var(--lg-chart-1)",
            fillOpacity: 0.14,
            stroke: "var(--lg-chart-1)",
            strokeWidth: 1,
          },
          handleStyle: {
            fill: "var(--lg-chart-1)",
            stroke: "var(--lg-surface)",
            strokeWidth: 1.5,
          },
          range: controlledSignal(activeBrush, (next) => {
            if (!brushRange) setInternalBrush(next);
            onBrushChange?.([next.start, next.end]);
          }),
        }),
      );
    }

    return defineChart(
      {
        marks,
        gradients,
        scales: {
          x: {
            scale: () => scalePoint<string>().domain(categories).padding(0.15),
            grid: false,
            axis: {
              line: { stroke: "var(--lg-border)", strokeWidth: 1 },
              ticks: { line: false, padding: 8 },
              tickLabels: {
                thin: { minGap: 8, priority: "ends" },
              },
            },
          },
          y: {
            side: yAxisSide,
            scale: () => scaleLinear().domain(numericDomain),
            nice: !yDomain,
            grid: gridStyle,
            axis: {
              line: false,
              ticks: {
                count: 4,
                line: false,
                padding: 8,
                format: (v) => formatTick(Number(v)),
              },
            },
          },
        },
        ...(isStacked
          ? {
              color: {
                scale: () =>
                  scaleOrdinal<string, string>()
                    .domain(visibleSeries.map((s) => s.key))
                    .range(visibleSeries.map((s) => s.color)),
              },
            }
          : {}),
        theme: APPLE_CHART_THEME,
      },
      {
        focus: "group-x",
        focusRing: true,
        svgAnimation: renderer !== "canvas",
        ...(syncCursor ? { cursor: syncCursor } : {}),
        ...(controls.length > 0 ? { controls } : {}),
        tooltip: createAppleTooltip(
          (primary) => resolvePointSnapshot(primary),
          formatA11yAnnouncement,
        ),
      },
    );
  }, [
    curve,
    tickFormatter,
    showGrid,
    referenceLines,
    rangeBand,
    data,
    xKey,
    stacked,
    visibleSeries,
    uid,
    numericDomain,
    categories,
    yAxisSide,
    yDomain,
    resolvePointSnapshot,
    formatA11yAnnouncement,
    brushable,
    activeBrush,
    brushRange,
    onBrushChange,
    xAxisLabel,
    renderer,
    syncCursor,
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

  const computedAriaLabel =
    ariaLabel ?? (typeof title === "string" ? `${title}面积图` : "数据面积图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: stacked ? "堆叠面积图" : "面积图",
        title: typeof title === "string" ? title : undefined,
        xAxisLabel,
        yAxisLabel,
        unit,
        domain: numericDomain,
        seriesLabels: visibleSeries.map((s) => s.label),
        referenceLines,
        pointCount: data.length,
        customDescription: ariaDescription,
      }),
    [
      stacked,
      title,
      xAxisLabel,
      yAxisLabel,
      unit,
      numericDomain,
      visibleSeries,
      referenceLines,
      data.length,
      ariaDescription,
    ],
  );

  const resolvedTableColumns = useMemo(
    () =>
      dataTableColumns ??
      buildDefaultTableColumns(
        xKey,
        xAxisLabel ?? "时间/类目",
        series,
        unit,
        valueFormatter,
      ),
    [dataTableColumns, xKey, xAxisLabel, series, unit, valueFormatter],
  );

  const legendItems = useMemo(() => {
    const base = resolvedSeries.map((s) => ({
      key: s.key,
      label: s.label,
      color: s.color,
      symbol: stacked ? ("square" as const) : undefined,
      dash: stacked ? undefined : (s.dash ?? ""),
    }));
    if (rangeBand) {
      base.push({
        key: `${rangeBand.minKey}-${rangeBand.maxKey}`,
        label: rangeBand.label,
        color: rangeBand.color ?? "var(--lg-chart-1)",
        symbol: "square" as const,
        dash: undefined,
      });
    }
    return base;
  }, [resolvedSeries, stacked, rangeBand]);

  return (
    <ChartContainer
      title={title}
      summary={summary}
      unit={unit}
      actions={actions}
      showLegend={showLegend}
      interactiveLegend={interactiveLegend}
      showDataTableToggle={showDataTableToggle}
      tableMaxRows={tableMaxRows}
      legendItems={legendItems}
      hiddenSeries={hiddenSeries}
      onToggleSeries={toggleSeries}
      liveAnnouncement={liveAnnouncement}
      data={data}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <ChartSurface
        renderer={renderer}
        pointCount={data.length * Math.max(1, visibleSeries.length)}
        definition={definition as any}
        height={height}
        ariaLabel={computedAriaLabel}
        ariaDescription={computedAriaDesc}
        onFocusChange={handleFocusChange}
        onFocusGroupChange={handleFocusGroupChange}
        renderTooltipBody={({ primaryPoint }) => {
          const snapshot = resolvePointSnapshot(primaryPoint);
          if (!snapshot) return null;
          return <ChartTooltipCard snapshot={snapshot} />;
        }}
      />
    </ChartContainer>
  );
}
