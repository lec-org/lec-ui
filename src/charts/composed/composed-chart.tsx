"use client";

import { useCallback, useId, useMemo, useState } from "react";
import {
  areaY,
  barY,
  crosshair,
  defineChart,
  group,
  lineY,
  type ChartGradient,
  type ChartMark,
  type ChartPoint,
} from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scaleOrdinal } from "@tanstack/charts/scales/ordinal";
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
import { APPLE_BAR_GROUP_FOCUS_STATES } from "../core/motion";
import { useChartSyncCursor } from "../core/sync";
import { symbolMark } from "../marks/symbol-mark";
import {
  APPLE_CHART_THEME,
  buildChartA11yOverview,
  computeNumericDomain,
  defaultFormatA11yAnnouncement,
  formatCompactTick,
  readCategoryLabel,
  resolveSeriesList,
  toFiniteNumber,
} from "../palette";
import type {
  ChartBaseProps,
  ChartCurveType,
  ChartDatum,
  ChartReferenceLine,
  ChartSeriesConfig,
  ChartYAxisSide,
} from "../types";

/** 组合图表单个系列配置（对标 Apple Swift Charts 多 Mark 组合） */
export interface ComposedSeriesConfig extends ChartSeriesConfig {
  /** 该系列的渲染标记类型 */
  type: "bar" | "line" | "area" | "scatter";
}

export interface ComposedChartProps extends ChartBaseProps {
  /** 图表数据源 */
  data: readonly ChartDatum[];
  /** X 轴类目字段名 */
  xKey: string;
  /** 多标记组合系列列表 */
  series: readonly ComposedSeriesConfig[];
  /** 折线/面积曲线插值方式，默认 `"monotone"` */
  curve?: ChartCurveType;
  /** 是否强制 Y 轴含零基线（若包含 bar 系列则按 Apple HIG 自动强制为 true） */
  zeroBaseline?: boolean;
  /** 固定 Y 轴范围 */
  yDomain?: readonly [number, number];
  /** Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 是否显示网格线，默认 true */
  showGrid?: boolean;
  /** 参考阈值线（对标 Apple Swift Charts RuleMark） */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义数值格式化 */
  valueFormatter?: (value: number, seriesKey: string) => string;
  /** 自定义 Y 轴刻度格式化 */
  tickFormatter?: (value: number) => string;
}

interface ComposedBarRow {
  category: string;
  value: number;
  seriesKey: string;
  sourceRow: ChartDatum;
}

/**
 * 多标记组合图表（对标 Apple Swift Charts 多 Mark 自由组合）：
 * 在同一坐标系下按「面积 → 柱形 → 折线 → 散点 → 阈值参考线 → 标尺」的清晰视觉层次叠加呈现，
 * 含柱形系列时自动锁零基线，共享双通道图例与 5 准则无障碍播报。
 */
export function ComposedChart({
  data,
  xKey,
  series,
  curve = "monotone",
  zeroBaseline,
  yDomain,
  yAxisSide = "right",
  showGrid = true,
  referenceLines,
  valueFormatter,
  tickFormatter,
  title,
  summary,
  unit,
  actions,
  height = 270,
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
}: ComposedChartProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const syncCursor = useChartSyncCursor(syncGroup, "x");

  const resolvedSeries = useMemo(() => {
    const base = resolveSeriesList(series, { enableDashChannel: true });
    return base.map((item, idx) => {
      const type = series[idx]!.type;
      return {
        ...item,
        type,
        // 仅折线系列携带线型双通道；柱/面积统一用方块，散点保留其几何点形，确保图例与 Tooltip 100% 一致
        symbol: type === "bar" || type === "area" ? ("square" as const) : item.symbol,
        dash: type === "line" ? (item.dash ?? "") : undefined,
      };
    });
  }, [series]);

  const { hiddenSeries, toggleSeries } = useSeriesVisibility(series);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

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

  const hasBar = visibleSeries.some((s) => s.type === "bar");
  const effectiveZeroBaseline = hasBar ? true : (zeroBaseline ?? false);

  const numericDomain = useMemo<[number, number]>(() => {
    const values: number[] = [];
    for (const row of data) {
      for (const s of visibleSeries) {
        const v = toFiniteNumber(row[s.key]);
        if (v !== null) values.push(v);
      }
    }
    return computeNumericDomain(values, {
      zeroBaseline: effectiveZeroBaseline,
      fixedDomain: yDomain,
      referenceValues: referenceLines?.map((r) => r.value),
    });
  }, [data, visibleSeries, effectiveZeroBaseline, yDomain, referenceLines]);

  const resolvePointSnapshot = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined) => {
      if (!point) return null;
      const raw = point.datum as ComposedBarRow | ChartDatum | undefined;
      const row =
        (raw && "sourceRow" in raw ? (raw.sourceRow as ChartDatum) : raw) ??
        rowByCategory.get(String(point.xValue ?? ""));
      if (!row) return null;
      return buildRowReadoutSnapshot(
        row,
        xKey,
        visibleSeries,
        unit,
        valueFormatter,
      );
    },
    [rowByCategory, xKey, visibleSeries, unit, valueFormatter],
  );

  const definition = useMemo(() => {
    const curveImpl = resolveChartCurve(curve);
    const formatTick = tickFormatter ?? formatCompactTick;
    const gridStyle = showGrid
      ? { stroke: "var(--lg-chart-grid)", strokeOpacity: 1, strokeWidth: 1 }
      : false;

    const gradients: ChartGradient[] = [];
    const marks: ChartMark<any, any, any>[] = [
      crosshair({
        x: hasBar
          ? {
              band: {
                fill: "var(--lg-fg)",
                fillOpacity: 0.04,
                radius: 6,
              },
            }
          : {
              stroke: "var(--lg-border-strong)",
              strokeWidth: 1,
              strokeDasharray: "3 3",
            },
        y: false,
        marker: false,
      }),
    ];

    // 1. 面积层（最底）
    for (const s of visibleSeries.filter((item) => item.type === "area")) {
      const gradId = `comp-grad-${uid}-${s.key}`;
      gradients.push({
        id: gradId,
        type: "linear",
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 1,
        stops: [
          { offset: 0, color: s.color, opacity: 0.24 },
          { offset: 1, color: s.color, opacity: 0.02 },
        ],
      });
      marks.push(
        areaY(data, {
          id: `comp-area-${s.key}`,
          x: (row) => readCategoryLabel(row, xKey),
          y1: () => numericDomain[0],
          y2: (row) => toFiniteNumber(row[s.key]),
          fill: `url(#${gradId})`,
          curve: curveImpl,
        }),
      );
      marks.push(
        lineY(data, {
          id: `comp-area-line-${s.key}`,
          x: (row) => readCategoryLabel(row, xKey),
          y: (row) => toFiniteNumber(row[s.key]),
          z: () => s.key,
          stroke: s.color,
          strokeWidth: 1.75,
          curve: curveImpl,
          points: true,
        }),
      );
    }

    // 2. 柱形层
    const barSeries = visibleSeries.filter((item) => item.type === "bar");
    if (barSeries.length > 0) {
      const barRows: ComposedBarRow[] = [];
      for (const row of data) {
        const category = readCategoryLabel(row, xKey);
        for (const s of barSeries) {
          const val = toFiniteNumber(row[s.key]);
          if (val === null) continue;
          barRows.push({
            category,
            value: val,
            seriesKey: s.key,
            sourceRow: row,
          });
        }
      }
      marks.push(
        barY(barRows, {
          id: "comp-bars",
          x: "category",
          y: "value",
          color: "seriesKey",
          key: (d) => `${d.category}:${d.seriesKey}`,
          layout: barSeries.length > 1 ? group({ padding: 0.14 }) : undefined,
          maxThickness: 32,
          radius: { end: 5 },
          fillOpacity: 0.88,
          states: APPLE_BAR_GROUP_FOCUS_STATES,
        }),
      );
    }

    // 3. 参考阈值线层
    marks.push(...buildReferenceMarks(referenceLines, "y"));

    // 4. 折线层（叠加于柱形之上）
    for (const s of visibleSeries.filter((item) => item.type === "line")) {
      marks.push(
        lineY(data, {
          id: `comp-line-${s.key}`,
          x: (row) => readCategoryLabel(row, xKey),
          y: (row) => toFiniteNumber(row[s.key]),
          z: () => s.key,
          key: (row, idx) => `${s.key}:${readCategoryLabel(row, xKey)}:${idx}`,
          stroke: s.color,
          strokeWidth: 2.25,
          strokeDasharray: s.dash,
          lineCap: "round",
          lineJoin: "round",
          curve: curveImpl,
          points: true,
        }),
      );
      marks.push(
        symbolMark(data, {
          id: `comp-line-sym-${s.key}`,
          x: (row) => readCategoryLabel(row, xKey),
          y: (row) => toFiniteNumber(row[s.key]),
          seriesKey: s.key,
          shape: s.symbol,
          radius: 3.5,
          fill: s.color,
          stroke: "var(--lg-surface)",
          strokeWidth: 1.5,
          interactive: false,
        }),
      );
    }

    // 5. 散点层（最高视觉层，多点形双通道）
    for (const s of visibleSeries.filter((item) => item.type === "scatter")) {
      marks.push(
        symbolMark(data, {
          id: `comp-scatter-${s.key}`,
          x: (row) => readCategoryLabel(row, xKey),
          y: (row) => toFiniteNumber(row[s.key]),
          seriesKey: s.key,
          shape: s.symbol,
          radius: 4.5,
          fill: s.color,
          stroke: "var(--lg-surface)",
          strokeWidth: 1.5,
          interactive: true,
        }),
      );
    }

    return defineChart(
      {
        marks,
        gradients,
        scales: {
          x: {
            scale: () =>
              scaleBand<string>()
                .domain(categories)
                .paddingInner(0.28)
                .paddingOuter(0.14),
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
        ...(barSeries.length > 0
          ? {
              color: {
                scale: () =>
                  scaleOrdinal<string, string>()
                    .domain(barSeries.map((s) => s.key))
                    .range(barSeries.map((s) => s.color)),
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
    hasBar,
    visibleSeries,
    uid,
    data,
    xKey,
    numericDomain,
    referenceLines,
    categories,
    yAxisSide,
    yDomain,
    resolvePointSnapshot,
    formatA11yAnnouncement,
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
    ariaLabel ?? (typeof title === "string" ? `${title}组合图表` : "多标记组合图表");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: "组合图表",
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
        xAxisLabel ?? "类目",
        series,
        unit,
        valueFormatter,
      ),
    [dataTableColumns, xKey, xAxisLabel, series, unit, valueFormatter],
  );

  const legendItems = useMemo(
    () =>
      resolvedSeries.map((s) => ({
        key: s.key,
        label: s.label,
        color: s.color,
        symbol: s.type === "bar" || s.type === "area" ? ("square" as const) : s.symbol,
        dash: s.type === "line" ? (s.dash ?? "") : undefined,
      })),
    [resolvedSeries],
  );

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
