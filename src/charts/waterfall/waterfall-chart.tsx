"use client";

import { useCallback, useMemo, useState } from "react";
import {
  barY,
  createMark,
  crosshair,
  defineChart,
  ruleY,
  type ChartPoint,
  type SceneNode,
} from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import { buildReferenceMarks, createAppleTooltip } from "../core/helpers";
import { APPLE_BAR_PRIMARY_FOCUS_STATES } from "../core/motion";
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

export interface WaterfallItem {
  /** 步骤/科目名称（如「期初营收」「新客增长」「流失扣减」） */
  label: string;
  /** 增减变化值（正数为增长、负数为扣减；若 `isTotal: true` 则可省略由前序累计自动计算） */
  value?: number;
  /** 是否为期初/小计/总计汇总柱（从 0 基线起绘制） */
  isTotal?: boolean;
}

export interface WaterfallChartProps extends ChartBaseProps {
  /** 瀑布拆解项列表 */
  data: readonly WaterfallItem[];
  /** 是否在末尾自动追加一根净值总计柱，默认 true（若最后一项已标记 `isTotal: true` 则不重复追加） */
  showTotal?: boolean;
  /** 自动追加的总计柱名称，默认 `"净值总计"` */
  totalLabel?: string;
  /** Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 柱端圆角（px），默认 5 */
  barRadius?: number;
  /** 单柱最大像素宽度，默认 42 */
  maxBarThickness?: number;
  /** 是否绘制相邻台阶之间的水平连接引导线，默认 true */
  showConnectors?: boolean;
  /** 是否显示网格线，默认 true */
  showGrid?: boolean;
  /** 参考阈值线 */
  referenceLines?: readonly ChartReferenceLine[];
  /** 自定义数值格式化 */
  valueFormatter?: (value: number) => string;
  /** 自定义刻度格式化 */
  tickFormatter?: (value: number) => string;
  /** 点击/选中柱条回调 */
  onSelectItem?: (item: {
    label: string;
    delta: number;
    cumulative: number;
    kind: "increase" | "decrease" | "total";
  }) => void;
}

type StepKind = "increase" | "decrease" | "total";

interface WaterfallRow {
  label: string;
  start: number;
  end: number;
  delta: number;
  cumulative: number;
  kind: StepKind;
}

const KIND_COLOR: Record<StepKind, string> = {
  increase: "var(--lg-chart-2)",
  decrease: "var(--lg-chart-5)",
  total: "var(--lg-chart-1)",
};

const KIND_LABEL: Record<StepKind, string> = {
  increase: "正向增长 (+)",
  decrease: "负向减少 (−)",
  total: "汇总基准",
};

/**
 * 瀑布图 / 桥图（WaterfallChart，对标财务/漏斗增减拆解）：
 * 清晰呈现从期初到期末每一项正向贡献与负向扣减的累加过程；
 * 强制零基线，通过颜色 + 显式 `+`/`−` 符号双通道区分增减方向确保色盲友好，内置台阶连接虚线与等价明细数据表。
 */
export function WaterfallChart({
  data,
  showTotal = true,
  totalLabel = "净值总计",
  yAxisSide = "right",
  barRadius = 5,
  maxBarThickness = 42,
  showConnectors = true,
  showGrid = true,
  referenceLines,
  valueFormatter,
  tickFormatter,
  onSelectItem,
  title,
  summary,
  unit,
  actions,
  height = 270,
  ariaLabel,
  ariaDescription,
  xAxisLabel = "科目",
  yAxisLabel = "金额",
  showLegend = true,
  showDataTableToggle = true,
  dataTableColumns,
  formatA11yAnnouncement,
  renderer = "auto",
  tableMaxRows,
  className,
  style,
}: WaterfallChartProps) {
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const rows = useMemo<WaterfallRow[]>(() => {
    const out: WaterfallRow[] = [];
    let running = 0;

    for (const item of data) {
      if (item.isTotal) {
        const val =
          item.value !== undefined && Number.isFinite(item.value)
            ? item.value
            : running;
        running = val;
        out.push({
          label: item.label,
          start: 0,
          end: val,
          delta: val,
          cumulative: val,
          kind: "total",
        });
      } else {
        const delta = toFiniteNumber(item.value) ?? 0;
        const start = running;
        const end = running + delta;
        running = end;
        out.push({
          label: item.label,
          start,
          end,
          delta,
          cumulative: end,
          kind: delta >= 0 ? "increase" : "decrease",
        });
      }
    }

    const lastIsTotal = data.length > 0 && data[data.length - 1]!.isTotal === true;
    if (showTotal && data.length > 0 && !lastIsTotal) {
      out.push({
        label: totalLabel,
        start: 0,
        end: running,
        delta: running,
        cumulative: running,
        kind: "total",
      });
    }

    return out;
  }, [data, showTotal, totalLabel]);

  const categories = useMemo(() => rows.map((r) => r.label), [rows]);

  const numericDomain = useMemo<[number, number]>(() => {
    const vals: number[] = [];
    for (const r of rows) {
      vals.push(r.start, r.end);
    }
    return computeNumericDomain(vals, {
      zeroBaseline: true,
      referenceValues: referenceLines?.map((r) => r.value),
    });
  }, [rows, referenceLines]);

  const formatSigned = useCallback(
    (delta: number, kind: StepKind) => {
      const absText = valueFormatter
        ? valueFormatter(Math.abs(delta))
        : formatChartValue(Math.abs(delta), unit);
      if (kind === "total") {
        return valueFormatter
          ? valueFormatter(delta)
          : formatChartValue(delta, unit);
      }
      return delta >= 0 ? `+${absText}` : `−${absText}`;
    },
    [valueFormatter, unit],
  );

  const formatTotal = useCallback(
    (v: number) =>
      valueFormatter ? valueFormatter(v) : formatChartValue(v, unit),
    [valueFormatter, unit],
  );

  const resolvePointSnapshot = useCallback(
    (
      point: ChartPoint<any, any, any> | null | undefined,
    ): ChartReadoutSnapshot | null => {
      if (!point) return null;
      const row = point.datum as WaterfallRow | undefined;
      if (!row) return null;
      const color = KIND_COLOR[row.kind];
      return {
        contextLabel: row.label,
        items:
          row.kind === "total"
            ? [
                {
                  key: "total",
                  label: "汇总金额",
                  value: row.cumulative,
                  formattedValue: formatTotal(row.cumulative),
                  color,
                  symbol: "square",
                },
              ]
            : [
                {
                  key: "delta",
                  label: row.kind === "increase" ? "本期增加" : "本期减少",
                  value: row.delta,
                  formattedValue: formatSigned(row.delta, row.kind),
                  color,
                  symbol: "square",
                },
                {
                  key: "cumulative",
                  label: "累计结余",
                  value: row.cumulative,
                  formattedValue: formatTotal(row.cumulative),
                  color: KIND_COLOR.total,
                  symbol: "square",
                },
              ],
      };
    },
    [formatSigned, formatTotal],
  );

  const definition = useMemo(() => {
    const formatTick =
      tickFormatter ?? valueFormatter ?? ((v: number) => formatCompactTick(v));
    const gridStyle = showGrid
      ? { stroke: "var(--lg-chart-grid)", strokeOpacity: 1, strokeWidth: 1 }
      : false;

    const connectorMark = showConnectors
      ? createMark<WaterfallRow, string, number>(() => ({
          id: "waterfall-connectors",
          channels: {
            x: { scale: "x", values: categories },
            y: { scale: "y", values: rows.map((r) => r.end) },
          },
          render({ scales }) {
            const nodes: SceneNode[] = [];
            const bw = scales.x.bandwidth ?? 24;
            const halfW = Math.min(bw, maxBarThickness) / 2;
            for (let i = 0; i < rows.length - 1; i++) {
              const cur = rows[i]!;
              const next = rows[i + 1]!;
              const x1 = scales.x.map(cur.label);
              const x2 = scales.x.map(next.label);
              const py = scales.y.map(cur.end);
              if (
                !Number.isFinite(x1) ||
                !Number.isFinite(x2) ||
                !Number.isFinite(py)
              ) {
                continue;
              }
              nodes.push({
                kind: "polyline",
                key: `wf-conn-${i}`,
                className: "ts-chart__wf-connector",
                points: [
                  [x1 + halfW, py],
                  [x2 - halfW, py],
                ],
                style: {
                  stroke: "var(--lg-border-strong)",
                  strokeWidth: 1,
                  strokeDasharray: "2 2",
                  strokeOpacity: 0.72,
                },
              });
            }
            return { nodes };
          },
        }))
      : null;

    const hasNegative = numericDomain[0] < 0;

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
          ...(hasNegative
            ? [
                ruleY([0], {
                  id: "wf-zero",
                  stroke: "var(--lg-border-strong)",
                  strokeWidth: 1,
                }),
              ]
            : []),
          ...(connectorMark ? [connectorMark] : []),
          barY(rows, {
            id: "waterfall-bars",
            x: "label",
            y1: (r) => Math.min(r.start, r.end),
            y2: (r) => Math.max(r.start, r.end),
            fill: (r) => KIND_COLOR[r.kind],
            key: (r, idx) => `${r.label}:${idx}`,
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
            nice: true,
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
        tooltip: createAppleTooltip(
          (primary) => resolvePointSnapshot(primary),
          formatA11yAnnouncement,
        ),
      },
    );
  }, [
    tickFormatter,
    valueFormatter,
    showGrid,
    showConnectors,
    categories,
    rows,
    maxBarThickness,
    numericDomain,
    barRadius,
    referenceLines,
    yAxisSide,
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
      if (!point || !onSelectItem) return;
      const row = point.datum as WaterfallRow | undefined;
      if (row) {
        onSelectItem({
          label: row.label,
          delta: row.delta,
          cumulative: row.cumulative,
          kind: row.kind,
        });
      }
    },
    [onSelectItem],
  );

  const computedAriaLabel =
    ariaLabel ?? (typeof title === "string" ? `${title}瀑布图` : "增减拆解瀑布图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: "瀑布图",
        title: typeof title === "string" ? title : undefined,
        xAxisLabel,
        yAxisLabel,
        unit,
        domain: numericDomain,
        seriesLabels: ["正向增长", "负向减少", "汇总基准"],
        referenceLines,
        pointCount: rows.length,
        customDescription: ariaDescription,
      }),
    [
      title,
      xAxisLabel,
      yAxisLabel,
      unit,
      numericDomain,
      referenceLines,
      rows.length,
      ariaDescription,
    ],
  );

  const legendItems = useMemo(() => {
    const presentKinds = new Set(rows.map((r) => r.kind));
    return (["increase", "decrease", "total"] as const)
      .filter((k) => presentKinds.has(k))
      .map((k) => ({
        key: k,
        label: KIND_LABEL[k],
        color: KIND_COLOR[k],
        symbol: "square" as const,
      }));
  }, [rows]);

  const tableRows = useMemo<ChartDatum[]>(
    () =>
      rows.map((r) => ({
        label: r.label,
        kind: KIND_LABEL[r.kind],
        delta: formatSigned(r.delta, r.kind),
        cumulative: formatTotal(r.cumulative),
      })),
    [rows, formatSigned, formatTotal],
  );

  const resolvedTableColumns = useMemo<readonly ChartDataTableColumn[]>(
    () =>
      dataTableColumns ?? [
        { key: "label", label: xAxisLabel },
        { key: "kind", label: "类型" },
        {
          key: "delta",
          label: unit ? `变动（${unit}）` : "变动",
          numeric: true,
        },
        {
          key: "cumulative",
          label: unit ? `累计（${unit}）` : "累计",
          numeric: true,
        },
      ],
    [dataTableColumns, xAxisLabel, unit],
  );

  return (
    <ChartContainer
      title={title}
      summary={summary}
      unit={unit}
      actions={actions}
      showLegend={showLegend}
      interactiveLegend={false}
      showDataTableToggle={showDataTableToggle}
      tableMaxRows={tableMaxRows}
      legendItems={legendItems}
      liveAnnouncement={liveAnnouncement}
      data={tableRows}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <ChartSurface
        renderer={renderer}
        pointCount={rows.length}
        definition={definition as any}
        height={height}
        ariaLabel={computedAriaLabel}
        ariaDescription={computedAriaDesc}
        onFocusChange={handleFocusChange}
        onFocusGroupChange={handleFocusGroupChange}
        onSelect={onSelectItem ? handleSelect : undefined}
        renderTooltipBody={({ primaryPoint }) => {
          const snapshot = resolvePointSnapshot(primaryPoint);
          if (!snapshot) return null;
          return <ChartTooltipCard snapshot={snapshot} />;
        }}
      />
    </ChartContainer>
  );
}
