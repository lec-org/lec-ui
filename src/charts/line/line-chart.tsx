"use client";

import { useCallback, useMemo, useState } from "react";
import {
  crosshair,
  defineChart,
  lineY,
  type ChartMark,
  type ChartPoint,
} from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react/tooltip";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scalePoint } from "@tanstack/charts/scales/point";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { resolveChartCurve } from "../core/curves";
import {
  buildDefaultTableColumns,
  buildReferenceMarks,
  buildRowReadoutSnapshot,
  createAppleTooltip,
  useSeriesVisibility,
} from "../core/helpers";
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

export interface LineChartProps extends ChartBaseProps {
  /** 图表数据源 */
  data: readonly ChartDatum[];
  /** X 轴类目/时间字段名 */
  xKey: string;
  /** 数据系列配置 */
  series: readonly ChartSeriesConfig[];
  /** 曲线插值方式：monotone（默认平滑无过冲）/ linear / step */
  curve?: ChartCurveType;
  /** 是否强制 Y 轴包含 0 基线；远离零区的细微波动（如心率/股价）建议 false（默认） */
  zeroBaseline?: boolean;
  /** 固定 Y 轴上下界（如 `[0, 100]`） */
  yDomain?: readonly [number, number];
  /** Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 是否叠加双通道多点形标记（圆/方/三角/菱形）；默认在点数 <= 16 时自动展示 */
  showSymbols?: boolean;
  /** 多系列是否启用不同虚线双通道区分，默认 true */
  enableDashChannel?: boolean;
  /** 线条粗细（px），默认 2.25 */
  strokeWidth?: number;
  /** 是否显示网格线，默认 true */
  showGrid?: boolean;
  /** 参考阈值线（对标 Apple Swift Charts RuleMark） */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义数值格式化 */
  valueFormatter?: (value: number, seriesKey: string) => string;
  /** 自定义 Y 轴刻度格式化 */
  tickFormatter?: (value: number) => string;
  /** 点击/选中数据点回调 */
  onSelectDatum?: (datum: ChartDatum, seriesKey: string) => void;
}

/**
 * 折线图（对标 Apple Swift Charts `LineMark` + `PointMark` + `RuleMark`）：
 * 支持双通道线型+多点形区分、非零动态范围（心率/趋势场景）、全绘图区垂直标尺擦洗与 5 准则无障碍播报。
 */
export function LineChart({
  data,
  xKey,
  series,
  curve = "monotone",
  zeroBaseline = false,
  yDomain,
  yAxisSide = "right",
  showSymbols,
  enableDashChannel = true,
  strokeWidth = 2.25,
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
  className,
  style,
}: LineChartProps) {
  const resolvedSeries = useMemo(
    () => resolveSeriesList(series, { enableDashChannel }),
    [series, enableDashChannel],
  );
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

  const numericDomain = useMemo<[number, number]>(() => {
    const values: number[] = [];
    for (const row of data) {
      for (const s of visibleSeries) {
        const v = toFiniteNumber(row[s.key]);
        if (v !== null) values.push(v);
      }
    }
    return computeNumericDomain(values, {
      zeroBaseline,
      fixedDomain: yDomain,
      referenceValues: referenceLines?.map((r) => r.value),
    });
  }, [data, visibleSeries, zeroBaseline, yDomain, referenceLines]);

  const shouldRenderSymbols =
    showSymbols !== undefined
      ? showSymbols
      : data.length <= 16 && (visibleSeries.length > 1 || data.length <= 10);

  const resolvePointSnapshot = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined) => {
      if (!point) return null;
      const row =
        (point.datum as ChartDatum | undefined) ??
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

    for (const s of visibleSeries) {
      marks.push(
        lineY(data, {
          id: `line-${s.key}`,
          x: (row) => readCategoryLabel(row, xKey),
          y: (row) => toFiniteNumber(row[s.key]),
          z: () => s.key,
          key: (row, idx) => `${s.key}:${readCategoryLabel(row, xKey)}:${idx}`,
          stroke: s.color,
          strokeWidth,
          strokeDasharray: s.dash,
          lineCap: "round",
          lineJoin: "round",
          curve: curveImpl,
          points: true,
        }),
      );

      if (shouldRenderSymbols) {
        marks.push(
          symbolMark(data, {
            id: `sym-${s.key}`,
            x: (row) => readCategoryLabel(row, xKey),
            y: (row) => toFiniteNumber(row[s.key]),
            seriesKey: s.key,
            shape: s.symbol,
            radius: 3.6,
            fill: s.color,
            stroke: "var(--lg-surface)",
            strokeWidth: 1.5,
            interactive: false,
          }),
        );
      }
    }

    return defineChart(
      {
        marks,
        scales: {
          x: {
            scale: () => scalePoint<string>().domain(categories).padding(0.2),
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
        theme: APPLE_CHART_THEME,
      },
      {
        focus: "group-x",
        focusRing: true,
        svgAnimation: true,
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
    visibleSeries,
    data,
    xKey,
    strokeWidth,
    shouldRenderSymbols,
    categories,
    yAxisSide,
    numericDomain,
    yDomain,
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
      if (!point || !onSelectDatum) return;
      const row =
        (point.datum as ChartDatum | undefined) ??
        rowByCategory.get(String(point.xValue ?? ""));
      if (row) onSelectDatum(row, String(point.group ?? visibleSeries[0]?.key ?? ""));
    },
    [onSelectDatum, rowByCategory, visibleSeries],
  );

  const computedAriaLabel =
    ariaLabel ?? (typeof title === "string" ? `${title}折线图` : "数据折线图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: "折线图",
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
        xAxisLabel ?? "时间/类目",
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
        symbol: shouldRenderSymbols ? s.symbol : undefined,
        dash: shouldRenderSymbols ? undefined : (s.dash ?? ""),
      })),
    [resolvedSeries, shouldRenderSymbols],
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
      legendItems={legendItems}
      hiddenSeries={hiddenSeries}
      onToggleSeries={toggleSeries}
      liveAnnouncement={liveAnnouncement}
      data={data}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <Chart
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
