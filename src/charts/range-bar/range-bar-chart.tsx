"use client";

import { useCallback, useMemo, useState } from "react";
import {
  barX,
  barY,
  crosshair,
  defineChart,
  type ChartPoint,
} from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scaleOrdinal } from "@tanstack/charts/scales/ordinal";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import {
  buildReferenceMarks,
  createAppleTooltip,
  useSeriesVisibility,
} from "../core/helpers";
import { APPLE_BAR_PRIMARY_FOCUS_STATES } from "../core/motion";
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
  ChartDataTableColumn,
  ChartDatum,
  ChartReadoutItem,
  ChartReadoutSnapshot,
  ChartReferenceLine,
  ChartSeriesConfig,
  ChartYAxisSide,
} from "../types";

export interface RangeBarChartProps extends ChartBaseProps {
  /** 区间数据源（每条记录包含类目、起点值与终点值） */
  data: readonly ChartDatum[];
  /** 类目/任务名字段名（如 `"task"`、`"day"`） */
  categoryKey: string;
  /** 区间起点字段名（如 `"start"`、`"min"`） */
  startKey: string;
  /** 区间终点字段名（如 `"end"`、`"max"`） */
  endKey: string;
  /** 分组字段名（如阶段 `"phase"`、状态 `"status"`，按组着色并生成交互图例） */
  groupKey?: string;
  /** 分组系列配置（省略时自动从 groupKey 去重派生或单色展示） */
  groups?: readonly ChartSeriesConfig[];
  /** 排布方向：horizontal（默认，甘特/排期/睡眠阶段）或 vertical（浮点区间如每日温差/心率区间） */
  orientation?: "horizontal" | "vertical";
  /** 数值轴是否强制包含 0 基线，默认 false（区间图聚焦起止范围跨度） */
  zeroBaseline?: boolean;
  /** 固定数值轴上下界（如 `[0, 24]` 小时或 `[1, 12]` 周） */
  valueDomain?: readonly [number, number];
  /** 垂直模式下 Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 浮条圆角（px），默认 6（胶囊式柔和两端） */
  barRadius?: number;
  /** 单条最大像素厚度，默认 24 */
  maxBarThickness?: number;
  /** 是否显示辅助网格线，默认 true */
  showGrid?: boolean;
  /** 参考阈值线（如「今日进度」竖线或「安全基线」横线） */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义区间端点格式化（用于刻度、读数卡与数据表，如 `v => "第 " + v + " 周"` 或 `v => v + "°C"`） */
  valueFormatter?: (value: number) => string;
  /** 自定义数值轴刻度格式化（默认复用 `valueFormatter` 或紧凑数字格式） */
  tickFormatter?: (value: number) => string;
  /** 自定义跨度（end - start）格式化，如 `span => span + " 周"`；传 `false` 隐藏跨度行 */
  spanFormatter?: ((span: number, row: ChartDatum) => string) | false;
  /** 点击/选中区间条回调 */
  onSelectDatum?: (datum: ChartDatum) => void;
}

interface RangeRow {
  category: string;
  start: number;
  end: number;
  span: number;
  groupKey: string;
  sourceRow: ChartDatum;
}

/**
 * 区间条形图与甘特图（对标 Apple Swift Charts `BarMark(xStart:xEnd:)` / `BarMark(yStart:yEnd:)`）：
 * 适用于项目排期甘特图、睡眠/专注时段分布以及每日最高–最低温/心率浮条；
 * 支持水平与垂直双方向、分组着色图例筛选、参考线注释、5 准则中文播报与等价无障碍数据表。
 */
export function RangeBarChart({
  data,
  categoryKey,
  startKey,
  endKey,
  groupKey,
  groups,
  orientation = "horizontal",
  zeroBaseline = false,
  valueDomain,
  yAxisSide = "right",
  barRadius = 6,
  maxBarThickness = 24,
  showGrid = true,
  referenceLines,
  valueFormatter,
  tickFormatter,
  spanFormatter,
  onSelectDatum,
  title,
  summary,
  unit,
  actions,
  height = 280,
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
  tableMaxRows,
  className,
  style,
}: RangeBarChartProps) {
  const derivedGroups = useMemo<readonly ChartSeriesConfig[]>(() => {
    if (groups && groups.length > 0) return groups;
    if (groupKey) {
      const seen = new Set<string>();
      const out: ChartSeriesConfig[] = [];
      for (const row of data) {
        const raw = row[groupKey];
        const key = raw == null ? "默认" : String(raw);
        if (!seen.has(key)) {
          seen.add(key);
          out.push({ key, label: key });
        }
      }
      if (out.length > 0) return out;
    }
    return [{ key: "__default__", label: "区间" }];
  }, [groups, groupKey, data]);

  const resolvedGroups = useMemo(
    () =>
      resolveSeriesList(derivedGroups, { enableDashChannel: false }).map((g) => ({
        ...g,
        symbol: "square" as const,
        dash: undefined,
      })),
    [derivedGroups],
  );
  const { hiddenSeries, toggleSeries } = useSeriesVisibility(derivedGroups);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const visibleGroups = useMemo(
    () => resolvedGroups.filter((g) => !hiddenSeries.has(g.key)),
    [resolvedGroups, hiddenSeries],
  );
  const groupByKey = useMemo(
    () => new Map(resolvedGroups.map((g) => [g.key, g])),
    [resolvedGroups],
  );

  const rangeRows = useMemo<RangeRow[]>(() => {
    const allowed = new Set(visibleGroups.map((g) => g.key));
    const out: RangeRow[] = [];
    for (const row of data) {
      const s = toFiniteNumber(row[startKey]);
      const e = toFiniteNumber(row[endKey]);
      if (s === null || e === null) continue;
      const gKey = groupKey
        ? row[groupKey] == null
          ? "默认"
          : String(row[groupKey])
        : "__default__";
      if (!allowed.has(gKey)) continue;
      const lo = Math.min(s, e);
      const hi = Math.max(s, e);
      out.push({
        category: readCategoryLabel(row, categoryKey),
        start: lo,
        end: hi,
        span: hi - lo,
        groupKey: gKey,
        sourceRow: row,
      });
    }
    return out;
  }, [data, categoryKey, startKey, endKey, groupKey, visibleGroups]);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const out: string[] = [];
    for (const r of rangeRows) {
      if (!seen.has(r.category)) {
        seen.add(r.category);
        out.push(r.category);
      }
    }
    return out;
  }, [rangeRows]);

  const numericDomain = useMemo<[number, number]>(() => {
    const values: number[] = [];
    for (const r of rangeRows) {
      values.push(r.start, r.end);
    }
    return computeNumericDomain(values, {
      zeroBaseline,
      fixedDomain: valueDomain,
      referenceValues: referenceLines?.map((r) => r.value),
    });
  }, [rangeRows, zeroBaseline, valueDomain, referenceLines]);

  const formatEndpoint = useCallback(
    (v: number) =>
      valueFormatter ? valueFormatter(v) : formatChartValue(v, unit),
    [valueFormatter, unit],
  );

  const resolvePointSnapshot = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined): ChartReadoutSnapshot | null => {
      if (!point) return null;
      const datum = point.datum as RangeRow | undefined;
      if (!datum) return null;
      const gMeta = groupByKey.get(datum.groupKey) ?? resolvedGroups[0];
      const color = gMeta?.color ?? "var(--lg-chart-1)";

      const items: ChartReadoutItem[] = [
        {
          key: "range",
          label: "起止区间",
          value: datum.end,
          formattedValue: `${formatEndpoint(datum.start)} – ${formatEndpoint(datum.end)}`,
          color,
          symbol: "square",
        },
      ];

      if (spanFormatter !== false) {
        items.push({
          key: "span",
          label: "跨度",
          value: datum.span,
          formattedValue: spanFormatter
            ? spanFormatter(datum.span, datum.sourceRow)
            : formatChartValue(datum.span, unit),
          color,
          symbol: "square",
        });
      }

      if (groupKey && gMeta) {
        items.unshift({
          key: "group",
          label: "阶段",
          value: null,
          formattedValue: gMeta.label,
          color,
          symbol: "square",
        });
      }

      return {
        contextLabel: datum.category,
        items,
      };
    },
    [groupByKey, resolvedGroups, formatEndpoint, spanFormatter, unit, groupKey],
  );

  const definition = useMemo(() => {
    const colorDomain = visibleGroups.map((g) => g.key);
    const colorRange = visibleGroups.map((g) => g.color);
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
                  fillOpacity: 0.045,
                  radius: 6,
                },
              },
              marker: false,
            }),
            barX(rangeRows, {
              id: "range-bars-x",
              x1: "start",
              x2: "end",
              y: "category",
              color: "groupKey",
              key: (d, idx) => `${d.category}:${d.groupKey}:${idx}`,
              maxThickness: maxBarThickness,
              radius: barRadius,
              states: APPLE_BAR_PRIMARY_FOCUS_STATES,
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
                  spacing: 68,
                  line: false,
                  padding: 8,
                  format: (v) => formatTick(Number(v)),
                },
                tickLabels: {
                  thin: { minGap: 12, priority: "ends" },
                },
              },
            },
            y: {
              scale: () =>
                scaleBand<string>()
                  .domain(categories)
                  .paddingInner(0.32)
                  .paddingOuter(0.16),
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
          focus: "nearest",
          focusRing: false,
          svgAnimation: true,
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
                fillOpacity: 0.045,
                radius: 6,
              },
            },
            y: false,
            marker: false,
          }),
          barY(rangeRows, {
            id: "range-bars-y",
            x: "category",
            y1: "start",
            y2: "end",
            color: "groupKey",
            key: (d, idx) => `${d.category}:${d.groupKey}:${idx}`,
            maxThickness: maxBarThickness,
            radius: barRadius,
            states: APPLE_BAR_PRIMARY_FOCUS_STATES,
          }),
          ...buildReferenceMarks(referenceLines, "y"),
        ],
        scales: {
          x: {
            scale: () =>
              scaleBand<string>()
                .domain(categories)
                .paddingInner(0.32)
                .paddingOuter(0.16),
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
        focus: "nearest",
        focusRing: false,
        svgAnimation: true,
        tooltip: tooltipOption,
      },
    );
  }, [
    visibleGroups,
    tickFormatter,
    valueFormatter,
    showGrid,
    resolvePointSnapshot,
    formatA11yAnnouncement,
    orientation,
    rangeRows,
    maxBarThickness,
    barRadius,
    referenceLines,
    numericDomain,
    valueDomain,
    categories,
    yAxisSide,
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
      const datum = point.datum as RangeRow | undefined;
      if (datum?.sourceRow) onSelectDatum(datum.sourceRow);
    },
    [onSelectDatum],
  );

  const computedAriaLabel =
    ariaLabel ??
    (typeof title === "string"
      ? `${title}${orientation === "horizontal" ? "区间条形图" : "浮点区间图"}`
      : "区间条形图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName:
          orientation === "horizontal" ? "水平区间条形图" : "垂直浮点区间图",
        title: typeof title === "string" ? title : undefined,
        xAxisLabel,
        yAxisLabel,
        unit,
        domain: numericDomain,
        seriesLabels: groupKey ? visibleGroups.map((g) => g.label) : [],
        referenceLines,
        pointCount: rangeRows.length,
        customDescription: ariaDescription,
      }),
    [
      orientation,
      title,
      xAxisLabel,
      yAxisLabel,
      unit,
      numericDomain,
      groupKey,
      visibleGroups,
      referenceLines,
      rangeRows.length,
      ariaDescription,
    ],
  );

  const tableRows = useMemo<ChartDatum[]>(
    () =>
      rangeRows.map((r) => ({
        category: r.category,
        group: groupByKey.get(r.groupKey)?.label ?? r.groupKey,
        start: r.start,
        end: r.end,
        span: r.span,
        __source: r.sourceRow as unknown as string,
      })),
    [rangeRows, groupByKey],
  );

  const resolvedTableColumns = useMemo<readonly ChartDataTableColumn[]>(() => {
    if (dataTableColumns) return dataTableColumns;
    const cols: ChartDataTableColumn[] = [
      { key: "category", label: yAxisLabel ?? xAxisLabel ?? "项目" },
    ];
    if (groupKey) cols.push({ key: "group", label: "阶段" });
    cols.push(
      {
        key: "start",
        label: "起点",
        numeric: true,
        format: (raw) => {
          const n = toFiniteNumber(raw);
          return n !== null ? formatEndpoint(n) : "—";
        },
      },
      {
        key: "end",
        label: "终点",
        numeric: true,
        format: (raw) => {
          const n = toFiniteNumber(raw);
          return n !== null ? formatEndpoint(n) : "—";
        },
      },
    );
    if (spanFormatter !== false) {
      cols.push({
        key: "span",
        label: "跨度",
        numeric: true,
        format: (raw, row) => {
          const n = toFiniteNumber(raw);
          if (n === null) return "—";
          return spanFormatter
            ? spanFormatter(n, row)
            : formatChartValue(n, unit);
        },
      });
    }
    return cols;
  }, [
    dataTableColumns,
    yAxisLabel,
    xAxisLabel,
    groupKey,
    formatEndpoint,
    spanFormatter,
    unit,
  ]);

  const legendItems = useMemo(
    () =>
      groupKey
        ? resolvedGroups.map((g) => ({
            key: g.key,
            label: g.label,
            color: g.color,
            symbol: "square" as const,
          }))
        : [],
    [groupKey, resolvedGroups],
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
      onToggleSeries={groupKey ? toggleSeries : undefined}
      liveAnnouncement={liveAnnouncement}
      data={tableRows}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <ChartSurface
        renderer={renderer}
        pointCount={rangeRows.length}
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
