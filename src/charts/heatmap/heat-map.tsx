"use client";

import { useCallback, useMemo, useState } from "react";
import {
  createMark,
  defineChart,
  type ChartMark,
  type ChartPoint,
  type SceneNode,
} from "@tanstack/charts";
import { scaleBand } from "@tanstack/charts/scales/band";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import styles from "../core/chart.module.scss";
import { createAppleTooltip } from "../core/helpers";
import { APPLE_HEATMAP_FOCUS_STATES } from "../core/motion";
import {
  APPLE_CHART_THEME,
  buildChartA11yOverview,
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
} from "../types";

export type HeatMapTone = "blue" | "green" | "amber" | "red" | "purple";

const TONE_TOKEN_MAP: Record<HeatMapTone, string> = {
  blue: "var(--lg-chart-1)",
  green: "var(--lg-chart-2)",
  amber: "var(--lg-chart-3)",
  red: "var(--lg-chart-5)",
  purple: "var(--lg-chart-4)",
};

/** 根据语义色调生成 6 档单色相连续明度色阶（遵循 Apple HIG：严禁彩虹色，深浅色/P3 自动适配） */
function buildSequentialRamp(accentToken: string): readonly string[] {
  return [
    "var(--lg-well)",
    `color-mix(in srgb, ${accentToken} 22%, var(--lg-well))`,
    `color-mix(in srgb, ${accentToken} 42%, var(--lg-well))`,
    `color-mix(in srgb, ${accentToken} 64%, var(--lg-well))`,
    `color-mix(in srgb, ${accentToken} 84%, var(--lg-well))`,
    accentToken,
  ];
}

export interface HeatMapProps extends ChartBaseProps {
  /** 热力矩阵数据源（扁平数组，每项包含 x 类别、y 类别与热度数值） */
  data: readonly ChartDatum[];
  /** X 轴（列）类目字段名（如 `"hour"`、`"day"`） */
  xKey: string;
  /** Y 轴（行）类目字段名（如 `"weekday"`、`"service"`） */
  yKey: string;
  /** 热度数值字段名（如 `"value"`、`"load"`） */
  valueKey: string;
  /** 热度指标语义名称（用于读数卡与数据表列名），默认 `"数值"` */
  valueLabel?: string;
  /** 显式指定 X 轴类目顺序（省略时按数据出现顺序自动去重） */
  xCategories?: readonly string[];
  /** 显式指定 Y 轴类目顺序（省略时按数据出现顺序自动去重） */
  yCategories?: readonly string[];
  /** Apple HIG 单色相连续色阶色调，默认 `"blue"` */
  tone?: HeatMapTone;
  /** 固定色阶映射值域 `[min, max]`（省略时按数据真实最小/最大值自动计算） */
  valueDomain?: readonly [number, number];
  /** 是否在每个单元格中心直接显示等宽数值，默认 false */
  showCellValues?: boolean;
  /** 单元格内边距（px，用于制造相邻色块间的清晰呼吸分隔缝），默认 2 */
  cellInset?: number;
  /** 单元格圆角（px），默认 5 */
  cellRadius?: number;
  /** 自定义数值格式化 */
  valueFormatter?: (value: number) => string;
  /** 点击/选中单元格回调 */
  onSelectDatum?: (datum: ChartDatum) => void;
}

interface HeatCellRow {
  xLabel: string;
  yLabel: string;
  value: number;
  levelIndex: number;
  fill: string;
  sourceRow: ChartDatum;
}

/**
 * 热力矩阵图（对标 Apple Swift Charts `RectangleMark`）：
 * 使用 Apple HIG 单色相 6 档明度连续色阶（严禁彩虹色）呈现二维类目密度或负载分布；
 * 单元格间默认保留清晰分隔缝与柔和圆角，内置连续色阶图例条、行列坐标标签、键盘导览、5 准则中文播报与等价无障碍数据表。
 */
export function HeatMap({
  data,
  xKey,
  yKey,
  valueKey,
  valueLabel = "数值",
  xCategories,
  yCategories,
  tone = "blue",
  valueDomain,
  showCellValues = false,
  cellInset = 2,
  cellRadius = 5,
  valueFormatter,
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
  showLegend = true,
  showDataTableToggle = true,
  dataTableColumns,
  formatA11yAnnouncement,
  renderer = "auto",
  tableMaxRows,
  className,
  style,
}: HeatMapProps) {
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const accentToken = TONE_TOKEN_MAP[tone];
  const colorRamp = useMemo(
    () => buildSequentialRamp(accentToken),
    [accentToken],
  );

  const resolvedXCategories = useMemo(() => {
    if (xCategories && xCategories.length > 0) return [...xCategories];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const row of data) {
      const label = readCategoryLabel(row, xKey);
      if (!seen.has(label)) {
        seen.add(label);
        out.push(label);
      }
    }
    return out;
  }, [xCategories, data, xKey]);

  const resolvedYCategories = useMemo(() => {
    if (yCategories && yCategories.length > 0) return [...yCategories];
    const seen = new Set<string>();
    const out: string[] = [];
    for (const row of data) {
      const label = readCategoryLabel(row, yKey);
      if (!seen.has(label)) {
        seen.add(label);
        out.push(label);
      }
    }
    return out;
  }, [yCategories, data, yKey]);

  const bounds = useMemo<[number, number]>(() => {
    if (valueDomain) return [valueDomain[0], valueDomain[1]];
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    for (const row of data) {
      const v = toFiniteNumber(row[valueKey]);
      if (v !== null) {
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) return [0, 100];
    if (min === max) return [0, max === 0 ? 1 : max];
    return [min, max];
  }, [data, valueKey, valueDomain]);

  const cells = useMemo<HeatCellRow[]>(() => {
    const [min, max] = bounds;
    const span = max - min;
    const out: HeatCellRow[] = [];
    for (const row of data) {
      const v = toFiniteNumber(row[valueKey]);
      if (v === null) continue;
      const ratio = span > 0 ? Math.max(0, Math.min(1, (v - min) / span)) : 0;
      const levelIndex = Math.min(5, Math.floor(ratio * 5.999));
      out.push({
        xLabel: readCategoryLabel(row, xKey),
        yLabel: readCategoryLabel(row, yKey),
        value: v,
        levelIndex,
        fill: colorRamp[levelIndex] ?? accentToken,
        sourceRow: row,
      });
    }
    return out;
  }, [data, xKey, yKey, valueKey, bounds, colorRamp, accentToken]);

  const formatVal = useCallback(
    (v: number) =>
      valueFormatter ? valueFormatter(v) : formatChartValue(v, unit),
    [valueFormatter, unit],
  );

  const resolvePointSnapshot = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined): ChartReadoutSnapshot | null => {
      if (!point) return null;
      const datum = point.datum as HeatCellRow | undefined;
      if (!datum) return null;
      return {
        contextLabel: `${datum.yLabel} · ${datum.xLabel}`,
        items: [
          {
            key: valueKey,
            label: valueLabel,
            value: datum.value,
            formattedValue: formatVal(datum.value),
            color: datum.fill,
            symbol: "square",
          },
        ],
      };
    },
    [valueKey, valueLabel, formatVal],
  );

  const definition = useMemo(() => {
    // 基于 createMark 确定性渲染每个热力矩阵格，避免 scaleOrdinal 按首次出现顺序打乱 6 档色阶
    const heatMatrixMark: ChartMark<HeatCellRow, string, string> = createMark<
      HeatCellRow,
      string,
      string
    >(() => ({
      id: "heat-cells",
      states: {
        data: cells,
        definitions: APPLE_HEATMAP_FOCUS_STATES,
      },
      channels: {
        x: { scale: "x", values: cells.map((c) => c.xLabel) },
        y: { scale: "y", values: cells.map((c) => c.yLabel) },
      },
      render({ scales }) {
        const rectNodes: SceneNode[] = [];
        const points: ChartPoint<HeatCellRow, string, string>[] = [];

        const bwX = scales.x.bandwidth ?? 24;
        const bwY = scales.y.bandwidth ?? 24;
        const w = Math.max(2, bwX - cellInset * 2);
        const h = Math.max(2, bwY - cellInset * 2);

        cells.forEach((c, index) => {
          const cx = scales.x.map(c.xLabel);
          const cy = scales.y.map(c.yLabel);
          if (!Number.isFinite(cx) || !Number.isFinite(cy)) return;

          const key = `${c.yLabel}:${c.xLabel}`;
          const point: ChartPoint<HeatCellRow, string, string> = {
            datum: c,
            datumIndex: index,
            key,
            markId: "heat-cells",
            group: valueLabel,
            groupLabel: valueLabel,
            color: c.fill,
            x: cx,
            y: cy,
            xValue: c.xLabel,
            yValue: c.yLabel,
          };
          points.push(point);

          rectNodes.push({
            kind: "rect",
            key,
            className: "ts-chart__heat-cell",
            x: cx - w / 2,
            y: cy - h / 2,
            width: w,
            height: h,
            radius: cellRadius,
            style: {
              fill: c.fill,
            },
          });
        });

        return {
          nodes: [
            {
              kind: "group",
              key: "heat-cells:group",
              className: "ts-chart__heat-cells",
              children: rectNodes,
            },
          ],
          points,
        };
      },
    }));

    // 数值文字拆为独立只读视觉层，避免与单元格焦点 states 共享描边属性导致文字发粗
    const heatValueLabelsMark: ChartMark<HeatCellRow, string, string> | null =
      showCellValues
        ? createMark<HeatCellRow, string, string>(() => ({
            id: "heat-values",
            channels: {
              x: { scale: "x", values: cells.map((c) => c.xLabel) },
              y: { scale: "y", values: cells.map((c) => c.yLabel) },
            },
            render({ scales }) {
              const labelNodes: SceneNode[] = [];
              for (const c of cells) {
                const cx = scales.x.map(c.xLabel);
                const cy = scales.y.map(c.yLabel);
                if (!Number.isFinite(cx) || !Number.isFinite(cy)) continue;
                labelNodes.push({
                  kind: "label",
                  key: `hv:${c.yLabel}:${c.xLabel}`,
                  className: "ts-chart__heat-value",
                  ariaHidden: true,
                  x: cx,
                  y: cy,
                  text: valueFormatter
                    ? valueFormatter(c.value)
                    : formatCompactTick(c.value),
                  anchor: "middle",
                  baseline: "middle",
                  fontSize: 11,
                  fontWeight: 500,
                  style: {
                    fill:
                      c.levelIndex >= 4
                        ? "var(--lg-surface)"
                        : "var(--lg-fg)",
                  },
                });
              }
              return {
                nodes: [
                  {
                    kind: "group",
                    key: "heat-values:group",
                    className: "ts-chart__heat-values",
                    children: labelNodes,
                  },
                ],
              };
            },
          }))
        : null;

    return defineChart(
      {
        marks: [
          heatMatrixMark,
          ...(heatValueLabelsMark ? [heatValueLabelsMark] : []),
        ],
        scales: {
          x: {
            scale: () =>
              scaleBand<string>()
                .domain(resolvedXCategories)
                .paddingInner(0)
                .paddingOuter(0),
            grid: false,
            axis: {
              line: false,
              ticks: { line: false, padding: 8 },
              tickLabels: {
                thin: { minGap: 6, priority: "ends" },
              },
            },
          },
          y: {
            scale: () =>
              scaleBand<string>()
                .domain(resolvedYCategories)
                .paddingInner(0)
                .paddingOuter(0),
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
        focusRing: true,
        svgAnimation: false,
        tooltip: createAppleTooltip(
          (primary) => resolvePointSnapshot(primary),
          formatA11yAnnouncement,
        ),
      },
    );
  }, [
    cells,
    cellInset,
    cellRadius,
    showCellValues,
    valueFormatter,
    valueLabel,
    resolvedXCategories,
    resolvedYCategories,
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
      const datum = point.datum as HeatCellRow | undefined;
      if (datum?.sourceRow) onSelectDatum(datum.sourceRow);
    },
    [onSelectDatum],
  );

  const computedAriaLabel =
    ariaLabel ?? (typeof title === "string" ? `${title}热力矩阵图` : "热力矩阵图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: "热力矩阵图",
        title: typeof title === "string" ? title : undefined,
        xAxisLabel,
        yAxisLabel,
        unit,
        domain: bounds,
        seriesLabels: [valueLabel],
        pointCount: cells.length,
        customDescription: ariaDescription,
      }),
    [
      title,
      xAxisLabel,
      yAxisLabel,
      unit,
      bounds,
      valueLabel,
      cells.length,
      ariaDescription,
    ],
  );

  const resolvedTableColumns = useMemo<readonly ChartDataTableColumn[]>(
    () =>
      dataTableColumns ?? [
        { key: yKey, label: yAxisLabel ?? "行类别" },
        { key: xKey, label: xAxisLabel ?? "列类别" },
        {
          key: valueKey,
          label: unit ? `${valueLabel}（${unit}）` : valueLabel,
          numeric: true,
          format: (raw) => {
            const n = toFiniteNumber(raw);
            return n !== null ? formatVal(n) : "—";
          },
        },
      ],
    [
      dataTableColumns,
      yKey,
      xKey,
      valueKey,
      yAxisLabel,
      xAxisLabel,
      unit,
      valueLabel,
      formatVal,
    ],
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
      data={data}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <ChartSurface
        renderer={renderer}
        pointCount={cells.length}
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
      {showLegend ? (
        <div
          className={styles.heatScale}
          aria-label={`色阶范围：${formatVal(bounds[0])} 至 ${formatVal(bounds[1])}`}
          style={{ marginTop: 8, justifyContent: "flex-end", width: "100%" }}
        >
          <span>{formatVal(bounds[0])}</span>
          <span className={styles.heatSwatchRow} aria-hidden="true">
            {colorRamp.map((bg, idx) => (
              <span
                key={idx}
                className={styles.heatSwatch}
                style={{ background: bg }}
              />
            ))}
          </span>
          <span>{formatVal(bounds[1])}</span>
        </div>
      ) : null}
    </ChartContainer>
  );
}
