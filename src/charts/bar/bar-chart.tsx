"use client";

import { useCallback, useMemo, useState } from "react";
import {
  barX,
  barY,
  crosshair,
  defineChart,
  group,
  stack,
  type ChartPoint,
} from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scaleOrdinal } from "@tanstack/charts/scales/ordinal";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import {
  buildDefaultTableColumns,
  buildReferenceMarks,
  buildRowReadoutSnapshot,
  createAppleTooltip,
  useSeriesVisibility,
} from "../core/helpers";
import { APPLE_BAR_GROUP_FOCUS_STATES } from "../core/motion";
import { useChartSyncCursor } from "../core/sync";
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
  ChartDatum,
  ChartReferenceLine,
  ChartSeriesConfig,
  ChartYAxisSide,
} from "../types";

export interface BarChartProps extends ChartBaseProps {
  /** 图表数据源（对象数组） */
  data: readonly ChartDatum[];
  /** 类目轴字段名（如 `"month"`、`"department"`） */
  xKey: string;
  /** 数据系列配置（至少 1 项） */
  series: readonly ChartSeriesConfig[];
  /** 柱条方向：垂直柱图（默认）或水平条形图 */
  orientation?: "vertical" | "horizontal";
  /** 多系列排布方式：分组（grouped）或堆叠（stacked，默认自动施加 1.5px 同背景色分隔缝） */
  layout?: "grouped" | "stacked";
  /** 数值轴固定范围（如 `[0, 100]`）；省略时按 Apple HIG 强制从 0 起步计算动态上界 */
  valueDomain?: readonly [number, number];
  /** 垂直柱图 Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 柱端圆角（px），默认 5 */
  barRadius?: number;
  /** 单柱最大像素宽度，默认 36 */
  maxBarThickness?: number;
  /** 是否显示网格线，默认 true（低噪浅描边） */
  showGrid?: boolean;
  /** 参考阈值线（对标 Apple Swift Charts RuleMark） */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义数值展示格式化（Tooltip 与数据表共用） */
  valueFormatter?: (value: number, seriesKey: string) => string;
  /** 自定义刻度格式化 */
  tickFormatter?: (value: number) => string;
  /** 点击/选中某一柱条回调 */
  onSelectDatum?: (datum: ChartDatum, seriesKey: string) => void;
}

interface BarLongRow {
  category: string;
  value: number;
  seriesKey: string;
  sourceRow: ChartDatum;
}

/**
 * 条形图 / 柱状图（对标 Apple Swift Charts `BarMark`）：
 * 强制零基线防止高度比例失真，堆叠态自动加 1.5px 背景色分隔缝，默认尾缘 Y 轴对齐页面前缘。
 */
export function BarChart({
  data,
  xKey,
  series,
  orientation = "vertical",
  layout = "grouped",
  valueDomain,
  yAxisSide = "right",
  barRadius = 5,
  maxBarThickness = 36,
  showGrid = true,
  referenceLines,
  valueFormatter,
  tickFormatter,
  onSelectDatum,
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
}: BarChartProps) {
  const resolvedSeries = useMemo(
    () =>
      resolveSeriesList(series).map((s) => ({
        ...s,
        symbol: "square" as const,
        dash: undefined,
      })),
    [series],
  );
  const { hiddenSeries, toggleSeries } = useSeriesVisibility(series);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const syncCursor = useChartSyncCursor(
    syncGroup,
    orientation === "horizontal" ? "y" : "x",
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

  const longRows = useMemo<BarLongRow[]>(() => {
    const out: BarLongRow[] = [];
    for (const row of data) {
      const category = readCategoryLabel(row, xKey);
      for (const s of visibleSeries) {
        const val = toFiniteNumber(row[s.key]);
        if (val === null) continue;
        out.push({
          category,
          value: val,
          seriesKey: s.key,
          sourceRow: row,
        });
      }
    }
    return out;
  }, [data, xKey, visibleSeries]);

  const numericDomain = useMemo<[number, number]>(() => {
    const values: number[] = [];
    if (layout === "stacked") {
      for (const row of data) {
        let posSum = 0;
        let negSum = 0;
        for (const s of visibleSeries) {
          const v = toFiniteNumber(row[s.key]);
          if (v === null) continue;
          if (v >= 0) posSum += v;
          else negSum += v;
        }
        values.push(posSum);
        if (negSum < 0) values.push(negSum);
      }
    } else {
      for (const item of longRows) values.push(item.value);
    }
    return computeNumericDomain(values, {
      zeroBaseline: true,
      fixedDomain: valueDomain,
      referenceValues: referenceLines?.map((r) => r.value),
    });
  }, [data, visibleSeries, layout, longRows, valueDomain, referenceLines]);

  const resolvePointSnapshot = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined) => {
      if (!point) return null;
      const datum = point.datum as BarLongRow | undefined;
      const row =
        datum?.sourceRow ??
        rowByCategory.get(String(point.xValue ?? point.yValue ?? ""));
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
    const isStacked = layout === "stacked" && visibleSeries.length > 1;
    const barLayout =
      visibleSeries.length > 1
        ? isStacked
          ? stack()
          : group({ padding: 0.14 })
        : undefined;

    const colorDomain = visibleSeries.map((s) => s.key);
    const colorRange = visibleSeries.map((s) => s.color);
    const formatTick = tickFormatter ?? formatCompactTick;
    const gridStyle = showGrid
      ? { stroke: "var(--lg-chart-grid)", strokeOpacity: 1, strokeWidth: 1 }
      : false;

    const barCommon = {
      id: "bars",
      color: "seriesKey" as const,
      key: (d: BarLongRow) => `${d.category}:${d.seriesKey}`,
      layout: barLayout,
      maxThickness: maxBarThickness,
      radius: isStacked
        ? { end: barRadius, stack: "outer" as const }
        : { end: barRadius },
      // Apple HIG：堆叠色块间强制 1.5px 同背景色分隔缝，色觉障碍用户亦可清晰分辨
      ...(isStacked
        ? { stroke: "var(--lg-surface)", strokeWidth: 1.5 }
        : {}),
      states: APPLE_BAR_GROUP_FOCUS_STATES,
    };

    if (orientation === "horizontal") {
      const refMarks = buildReferenceMarks(referenceLines, "x");
      return defineChart(
        {
          marks: [
            crosshair({
              x: false,
              y: {
                band: {
                  fill: "var(--lg-fg)",
                  fillOpacity: 0.045,
                  radius: 6,
                },
              },
              marker: false,
            }),
            barX(longRows, {
              ...barCommon,
              x: "value",
              y: "category",
            }),
            ...refMarks,
          ],
          scales: {
            x: {
              scale: () => scaleLinear().domain(numericDomain),
              nice: !valueDomain,
              grid: gridStyle,
              axis: {
                line: false,
                ticks: {
                  spacing: 64,
                  line: false,
                  padding: 6,
                  format: (v) => formatTick(Number(v)),
                },
                tickLabels: {
                  thin: { minGap: 10, priority: "ends" },
                },
              },
            },
            y: {
              scale: () =>
                scaleBand<string>()
                  .domain(categories)
                  .paddingInner(0.28)
                  .paddingOuter(0.14),
              grid: false,
              axis: {
                line: false,
                ticks: { line: false, padding: 8 },
              },
            },
          },
          color: {
            scale: () =>
              scaleOrdinal<string, string>()
                .domain(colorDomain)
                .range(colorRange),
          },
          theme: APPLE_CHART_THEME,
        },
        {
          focus: "group-y",
          focusRing: false,
          svgAnimation: renderer !== "canvas",
          ...(syncCursor ? { cursor: syncCursor } : {}),
          tooltip: createAppleTooltip(
            (primary) => resolvePointSnapshot(primary),
            formatA11yAnnouncement,
          ),
        },
      );
    }

    const refMarks = buildReferenceMarks(referenceLines, "y");
    return defineChart(
      {
        marks: [
          crosshair({
            x: {
              band: {
                fill: "var(--lg-fg)",
                fillOpacity: 0.045,
                radius: 6,
              },
            },
            y: false,
            marker: false,
          }),
          barY(longRows, {
            ...barCommon,
            x: "category",
            y: "value",
          }),
          ...refMarks,
        ],
        scales: {
          x: {
            scale: () =>
              scaleBand<string>()
                .domain(categories)
                .paddingInner(0.26)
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
            nice: !valueDomain,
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
        color: {
          scale: () =>
            scaleOrdinal<string, string>()
              .domain(colorDomain)
              .range(colorRange),
        },
        theme: APPLE_CHART_THEME,
      },
      {
        focus: "group-x",
        focusRing: false,
        svgAnimation: renderer !== "canvas",
        ...(syncCursor ? { cursor: syncCursor } : {}),
        tooltip: createAppleTooltip(
          (primary) => resolvePointSnapshot(primary),
          formatA11yAnnouncement,
        ),
      },
    );
  }, [
    layout,
    visibleSeries,
    tickFormatter,
    showGrid,
    maxBarThickness,
    barRadius,
    orientation,
    referenceLines,
    longRows,
    numericDomain,
    valueDomain,
    categories,
    yAxisSide,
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

  const handleSelect = useCallback(
    (point: ChartPoint<any, any, any> | null) => {
      if (!point || !onSelectDatum) return;
      const datum = point.datum as BarLongRow | undefined;
      if (datum?.sourceRow) {
        onSelectDatum(datum.sourceRow, datum.seriesKey);
      }
    },
    [onSelectDatum],
  );

  const computedAriaLabel =
    ariaLabel ?? (typeof title === "string" ? `${title}条形图` : "数据条形图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName:
          orientation === "horizontal"
            ? layout === "stacked"
              ? "水平堆叠条形图"
              : "水平条形图"
            : layout === "stacked"
              ? "堆叠柱状图"
              : "柱状图",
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
      orientation,
      layout,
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
        symbol: "square" as const,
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
        pointCount={longRows.length}
        definition={definition as any}
        height={height}
        ariaLabel={computedAriaLabel}
        ariaDescription={computedAriaDesc}
        onFocusChange={handleFocusChange}
        onFocusGroupChange={handleFocusGroupChange}
        onSelect={onSelectDatum ? handleSelect : undefined}
        renderTooltipBody={({ primaryPoint }) => {
          const snapshot = resolvePointSnapshot(primaryPoint);
          if (!snapshot) return null;
          return <ChartTooltipCard snapshot={snapshot} />;
        }}
      />
    </ChartContainer>
  );
}
