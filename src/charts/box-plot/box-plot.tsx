"use client";

import { useCallback, useMemo, useState } from "react";
import {
  boxRows,
  boxX,
  boxY,
  crosshair,
  defineChart,
  type BoxDatum,
  type BoxSummaryDatum,
  type ChartPoint,
} from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import { buildReferenceMarks, createAppleTooltip } from "../core/helpers";
import {
  APPLE_CHART_THEME,
  buildChartA11yOverview,
  computeNumericDomain,
  defaultFormatA11yAnnouncement,
  formatChartValue,
  formatCompactTick,
  readCategoryLabel,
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

export interface BoxPlotProps extends ChartBaseProps {
  /** 原始样本数据（每条观测记录包含分组类目与数值，内部自动计算 Tukey 五数摘要与离群异常点） */
  data: readonly ChartDatum[];
  /** 分组类目字段名（如 `"region"`、`"service"`） */
  categoryKey: string;
  /** 观测数值字段名（如 `"latency"`、`"salary"`） */
  valueKey: string;
  /** 排布方向：vertical（默认，尾缘 Y 轴）或 horizontal */
  orientation?: "vertical" | "horizontal";
  /** 是否强制包含 0 基线，默认 false（箱线图聚焦分布离散度与四分位区间） */
  zeroBaseline?: boolean;
  /** 固定数值轴上下界 */
  valueDomain?: readonly [number, number];
  /** 垂直模式下 Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 箱体与中位线主色，默认 `--lg-chart-1` */
  color?: string;
  /** 是否显示辅助网格线，默认 true */
  showGrid?: boolean;
  /** 参考阈值线（如 SLA 延迟上限） */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义数值格式化 */
  valueFormatter?: (value: number) => string;
  /** 自定义刻度格式化 */
  tickFormatter?: (value: number) => string;
}

interface BoxObservation {
  category: string;
  value: number;
}

/**
 * 箱线图（Tukey BoxPlot，基于 `@tanstack/charts` `boxY` / `boxX`）：
 * 自动从原始样本计算下须、Q1、中位数、Q3、上须与离群异常点，直观对比多组分布离散度与偏态；
 * 内置参考阈值线、5 准则中文五数播报与等价五数汇总数据表。
 */
export function BoxPlot({
  data,
  categoryKey,
  valueKey,
  orientation = "vertical",
  zeroBaseline = false,
  valueDomain,
  yAxisSide = "right",
  color = "var(--lg-chart-1)",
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
  showDataTableToggle = true,
  dataTableColumns,
  formatA11yAnnouncement,
  renderer = "auto",
  tableMaxRows,
  className,
  style,
}: BoxPlotProps) {
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const observations = useMemo<BoxObservation[]>(() => {
    const out: BoxObservation[] = [];
    for (const row of data) {
      const v = toFiniteNumber(row[valueKey]);
      if (v === null) continue;
      out.push({
        category: readCategoryLabel(row, categoryKey),
        value: v,
      });
    }
    return out;
  }, [data, categoryKey, valueKey]);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const item of observations) {
      if (!seen.has(item.category)) {
        seen.add(item.category);
        out.push(item.category);
      }
    }
    return out;
  }, [observations]);

  const summaries = useMemo<BoxSummaryDatum<BoxObservation, string>[]>(() => {
    const rows = boxRows(observations, {
      category: "category",
      value: "value",
    });
    return rows.filter(
      (r): r is BoxSummaryDatum<BoxObservation, string> => r.kind === "summary",
    );
  }, [observations]);

  const numericDomain = useMemo<[number, number]>(
    () =>
      computeNumericDomain(
        observations.map((o) => o.value),
        {
          zeroBaseline,
          fixedDomain: valueDomain,
          referenceValues: referenceLines?.map((r) => r.value),
        },
      ),
    [observations, zeroBaseline, valueDomain, referenceLines],
  );

  const formatVal = useCallback(
    (v: number) =>
      valueFormatter ? valueFormatter(v) : formatChartValue(v, unit),
    [valueFormatter, unit],
  );

  const resolvePointSnapshot = useCallback(
    (
      point: ChartPoint<any, any, any> | null | undefined,
    ): ChartReadoutSnapshot | null => {
      if (!point) return null;
      const datum = point.datum as BoxDatum<BoxObservation, string> | undefined;
      if (!datum) return null;

      if (datum.kind === "outlier") {
        return {
          contextLabel: `${String(datum.category)} · 离群点`,
          items: [
            {
              key: "outlier",
              label: "异常观测值",
              value: datum.value,
              formattedValue: formatVal(datum.value),
              color,
              symbol: "circle",
            },
          ],
        };
      }

      return {
        contextLabel: String(datum.category),
        items: [
          {
            key: "median",
            label: "中位数",
            value: datum.median,
            formattedValue: formatVal(datum.median),
            color,
            symbol: "square",
          },
          {
            key: "iqr",
            label: "四分位 (Q1–Q3)",
            value: datum.q3 - datum.q1,
            formattedValue: `${formatVal(datum.q1)} – ${formatVal(datum.q3)}`,
            color,
            symbol: "square",
          },
          {
            key: "whisker",
            label: "须线范围",
            value: datum.whiskerHigh,
            formattedValue: `${formatVal(datum.whiskerLow)} – ${formatVal(datum.whiskerHigh)}`,
            color,
            symbol: "square",
          },
          {
            key: "count",
            label: "样本量",
            value: datum.count,
            formattedValue: `${datum.count.toLocaleString()} 条`,
            color,
            symbol: "square",
          },
        ],
      };
    },
    [formatVal, color],
  );

  const definition = useMemo(() => {
    const formatTick =
      tickFormatter ?? valueFormatter ?? ((v: number) => formatCompactTick(v));
    const gridStyle = showGrid
      ? { stroke: "var(--lg-chart-grid)", strokeOpacity: 1, strokeWidth: 1 }
      : false;

    const tooltipOption = createAppleTooltip(
      (primary) => resolvePointSnapshot(primary),
      formatA11yAnnouncement,
    );

    if (orientation === "horizontal") {
      return defineChart(
        {
          marks: [
            crosshair({
              x: false,
              y: {
                band: {
                  fill: "var(--lg-fg)",
                  fillOpacity: 0.04,
                  radius: 6,
                },
              },
              marker: false,
            }),
            boxX(observations, {
              id: "box-x",
              x: "value",
              y: "category",
              fill: color,
              fillOpacity: 0.24,
              stroke: color,
              strokeWidth: 1.75,
              r: 3.5,
            }),
            ...buildReferenceMarks(referenceLines, "x"),
          ],
          scales: {
            x: {
              scale: () => scaleLinear().domain(numericDomain),
              nice: !valueDomain,
              grid: gridStyle,
              axis: {
                line: { stroke: "var(--lg-border)", strokeWidth: 1 },
                ticks: {
                  spacing: 64,
                  line: false,
                  padding: 8,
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
                  .paddingInner(0.36)
                  .paddingOuter(0.2),
              grid: false,
              axis: {
                line: false,
                ticks: { line: false, padding: 8 },
              },
            },
          },
          theme: APPLE_CHART_THEME,
        },
        {
          focus: "nearest",
          focusRing: false,
          svgAnimation: renderer !== "canvas",
          tooltip: tooltipOption,
        },
      );
    }

    return defineChart(
      {
        marks: [
          crosshair({
            x: {
              band: {
                fill: "var(--lg-fg)",
                fillOpacity: 0.04,
                radius: 6,
              },
            },
            y: false,
            marker: false,
          }),
          boxY(observations, {
            id: "box-y",
            x: "category",
            y: "value",
            fill: color,
            fillOpacity: 0.24,
            stroke: color,
            strokeWidth: 1.75,
            r: 3.5,
          }),
          ...buildReferenceMarks(referenceLines, "y"),
        ],
        scales: {
          x: {
            scale: () =>
              scaleBand<string>()
                .domain(categories)
                .paddingInner(0.42)
                .paddingOuter(0.2),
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
        theme: APPLE_CHART_THEME,
      },
      {
        focus: "nearest",
        focusRing: false,
        svgAnimation: renderer !== "canvas",
        tooltip: tooltipOption,
      },
    );
  }, [
    tickFormatter,
    valueFormatter,
    showGrid,
    resolvePointSnapshot,
    formatA11yAnnouncement,
    orientation,
    observations,
    color,
    referenceLines,
    numericDomain,
    valueDomain,
    categories,
    yAxisSide,
    renderer,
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
    ariaLabel ?? (typeof title === "string" ? `${title}箱线图` : "分布箱线图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: "箱线图",
        title: typeof title === "string" ? title : undefined,
        xAxisLabel,
        yAxisLabel,
        unit,
        domain: numericDomain,
        seriesLabels: categories,
        referenceLines,
        pointCount: observations.length,
        customDescription: ariaDescription,
      }),
    [
      title,
      xAxisLabel,
      yAxisLabel,
      unit,
      numericDomain,
      categories,
      referenceLines,
      observations.length,
      ariaDescription,
    ],
  );

  const tableRows = useMemo<ChartDatum[]>(
    () =>
      summaries.map((s) => ({
        category: s.category,
        whiskerLow: s.whiskerLow,
        q1: s.q1,
        median: s.median,
        q3: s.q3,
        whiskerHigh: s.whiskerHigh,
        count: s.count,
      })),
    [summaries],
  );

  const resolvedTableColumns = useMemo<readonly ChartDataTableColumn[]>(
    () =>
      dataTableColumns ?? [
        { key: "category", label: xAxisLabel ?? "分组" },
        {
          key: "whiskerLow",
          label: "下须",
          numeric: true,
          format: (v) => (typeof v === "number" ? formatVal(v) : "—"),
        },
        {
          key: "q1",
          label: "Q1",
          numeric: true,
          format: (v) => (typeof v === "number" ? formatVal(v) : "—"),
        },
        {
          key: "median",
          label: "中位数",
          numeric: true,
          format: (v) => (typeof v === "number" ? formatVal(v) : "—"),
        },
        {
          key: "q3",
          label: "Q3",
          numeric: true,
          format: (v) => (typeof v === "number" ? formatVal(v) : "—"),
        },
        {
          key: "whiskerHigh",
          label: "上须",
          numeric: true,
          format: (v) => (typeof v === "number" ? formatVal(v) : "—"),
        },
        { key: "count", label: "样本量", numeric: true },
      ],
    [dataTableColumns, xAxisLabel, formatVal],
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
        pointCount={observations.length}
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
