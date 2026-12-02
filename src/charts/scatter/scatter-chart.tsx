"use client";

import { useCallback, useMemo, useState } from "react";
import {
  createMark,
  crosshair,
  defineChart,
  linearRegressionRowsY,
  type ChartControl,
  type ChartMark,
  type ChartPoint,
  type SceneNode,
} from "@tanstack/charts";
import { controlledSignal } from "@tanstack/charts/interaction/signal";
import { zoomX, type ZoomXWindow } from "@tanstack/charts/interaction/zoom";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { Button } from "../../primitives/button";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import {
  buildReferenceMarks,
  createAppleTooltip,
  useSeriesVisibility,
} from "../core/helpers";
import { APPLE_SCATTER_FOCUS_STATES } from "../core/motion";
import { useChartSyncCursor } from "../core/sync";
import { symbolMark } from "../marks/symbol-mark";
import {
  APPLE_CHART_THEME,
  buildChartA11yOverview,
  computeNumericDomain,
  defaultFormatA11yAnnouncement,
  formatChartValue,
  formatCompactTick,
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

export interface ScatterChartProps extends ChartBaseProps {
  /** 散点/气泡数据源 */
  data: readonly ChartDatum[];
  /** X 轴数值字段名 */
  xKey: string;
  /** Y 轴数值字段名 */
  yKey: string;
  /** 单点标题/名称字段名（用于读数卡与无障碍播报上下文） */
  labelKey?: string;
  /** 分组字段名（按不同分组赋予颜色 + 圆/方/三角/菱形双通道几何点形） */
  groupKey?: string;
  /** 分组系列配置（省略时自动从数据中的 groupKey 值或默认单系列派生） */
  groups?: readonly ChartSeriesConfig[];
  /** 气泡尺寸映射字段名；设置后启用气泡模式，按面积正比（Math.sqrt）映射半径防止视觉夸大 */
  sizeKey?: string;
  /** 气泡维度语义名称（如「团队规模」「交易额」） */
  sizeLabel?: string;
  /** 气泡维度单位（如「人」「万元」） */
  sizeUnit?: string;
  /** 气泡最小/最大半径（px），默认 `[5, 17]` */
  sizeRange?: readonly [number, number];
  /** 非气泡模式单点半径（px），默认 5 */
  pointRadius?: number;
  /** X 轴单位（如「万元」「ms」） */
  xUnit?: string;
  /** Y 轴单位（默认回退至 `unit`） */
  yUnit?: string;
  /** X 轴是否强制包含 0 基线，默认 false（按实际相关性分布自适应） */
  zeroBaselineX?: boolean;
  /** Y 轴是否强制包含 0 基线，默认 false */
  zeroBaselineY?: boolean;
  /** 固定 X 轴数值范围 */
  xDomain?: readonly [number, number];
  /** 固定 Y 轴数值范围 */
  yDomain?: readonly [number, number];
  /** Y 轴位置，默认 `"right"`（Apple HIG 尾缘对齐） */
  yAxisSide?: ChartYAxisSide;
  /** 是否显示辅助网格线，默认 true */
  showGrid?: boolean;
  /** 是否叠加最小二乘线性回归趋势线与置信区间带，默认 false */
  showTrendLine?: boolean;
  /** 垂直参考阈值线（如四象限中位线） */
  xReferenceLines?: readonly ChartReferenceLine[];
  /** 水平参考阈值线（如目标基线） */
  yReferenceLines?: readonly ChartReferenceLine[];
  /** 自定义 X 轴刻度格式化 */
  xTickFormatter?: (value: number) => string;
  /** 自定义 Y 轴刻度格式化 */
  yTickFormatter?: (value: number) => string;
  /** 点击/选中散点回调 */
  onSelectDatum?: (datum: ChartDatum) => void;
  /** 是否开启 X 轴视口缩放与平移（对标 Swift Charts `chartScrollableAxes`；聚焦后滚轮缩放、拖拽平移） */
  zoomable?: boolean;
  /** 缩放视口范围变化回调 */
  onZoomChange?: (window: readonly [number, number]) => void;
}

/**
 * 散点图与气泡图（对标 Apple Swift Charts `PointMark`）：
 * 展示两个连续变量间的相关性、聚集特征与异常值；多分组自动叠加圆/方/三角/菱形双通道几何点形；
 * 启用 `sizeKey` 时严格按面积正比（平方根）缩放气泡半径，可选四象限参考线、线性回归趋势线、视口缩放与大数据 Canvas 自动切换。
 */
export function ScatterChart({
  data,
  xKey,
  yKey,
  labelKey,
  groupKey,
  groups,
  sizeKey,
  sizeLabel = "规模",
  sizeUnit,
  sizeRange = [5, 17],
  pointRadius = 5,
  xUnit,
  yUnit,
  zeroBaselineX = false,
  zeroBaselineY = false,
  xDomain,
  yDomain,
  yAxisSide = "right",
  showGrid = true,
  showTrendLine = false,
  xReferenceLines,
  yReferenceLines,
  xTickFormatter,
  yTickFormatter,
  onSelectDatum,
  zoomable = false,
  onZoomChange,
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
  syncGroup,
  tableMaxRows,
  className,
  style,
}: ScatterChartProps) {
  const effectiveYUnit = yUnit ?? unit;
  const effectiveXLabel = xAxisLabel ?? xKey;
  const effectiveYLabel = yAxisLabel ?? yKey;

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
    return [{ key: "__default__", label: effectiveYLabel }];
  }, [groups, groupKey, data, effectiveYLabel]);

  const resolvedGroups = useMemo(
    () => resolveSeriesList(derivedGroups, { enableDashChannel: false }),
    [derivedGroups],
  );
  const { hiddenSeries, toggleSeries } = useSeriesVisibility(derivedGroups);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const syncCursor = useChartSyncCursor(syncGroup, "xy");
  const [zoomWindow, setZoomWindow] = useState<ZoomXWindow<number> | null>(null);

  const visibleGroups = useMemo(
    () => resolvedGroups.filter((g) => !hiddenSeries.has(g.key)),
    [resolvedGroups, hiddenSeries],
  );
  const groupByKey = useMemo(() => {
    const map = new Map(resolvedGroups.map((g) => [g.key, g]));
    return map;
  }, [resolvedGroups]);

  const visibleRows = useMemo(() => {
    if (!groupKey) return data;
    const allowed = new Set(visibleGroups.map((g) => g.key));
    return data.filter((row) => {
      const key = row[groupKey] == null ? "默认" : String(row[groupKey]);
      return allowed.has(key);
    });
  }, [data, groupKey, visibleGroups]);

  const numericXDomain = useMemo<[number, number]>(() => {
    const values: number[] = [];
    for (const row of visibleRows) {
      const v = toFiniteNumber(row[xKey]);
      if (v !== null) values.push(v);
    }
    return computeNumericDomain(values, {
      zeroBaseline: zeroBaselineX,
      fixedDomain: xDomain,
      referenceValues: xReferenceLines?.map((r) => r.value),
    });
  }, [visibleRows, xKey, zeroBaselineX, xDomain, xReferenceLines]);

  const numericYDomain = useMemo<[number, number]>(() => {
    const values: number[] = [];
    for (const row of visibleRows) {
      const v = toFiniteNumber(row[yKey]);
      if (v !== null) values.push(v);
    }
    return computeNumericDomain(values, {
      zeroBaseline: zeroBaselineY,
      fixedDomain: yDomain,
      referenceValues: yReferenceLines?.map((r) => r.value),
    });
  }, [visibleRows, yKey, zeroBaselineY, yDomain, yReferenceLines]);

  const sizeBounds = useMemo<[number, number]>(() => {
    if (!sizeKey) return [0, 1];
    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;
    for (const row of visibleRows) {
      const v = toFiniteNumber(row[sizeKey]);
      if (v !== null && v >= 0) {
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }
    if (!Number.isFinite(min) || !Number.isFinite(max)) return [0, 1];
    if (min === max) return [0, max || 1];
    return [min, max];
  }, [visibleRows, sizeKey]);

  /** 按面积正比（Math.sqrt）计算气泡半径，杜绝线性半径夸大面积的视觉误导 */
  const resolveBubbleRadius = useCallback(
    (row: ChartDatum): number => {
      if (!sizeKey) return pointRadius;
      const v = toFiniteNumber(row[sizeKey]);
      if (v === null || v <= 0) return sizeRange[0];
      const [lo, hi] = sizeBounds;
      const norm = hi > lo ? Math.max(0, Math.min(1, (v - lo) / (hi - lo))) : 0.5;
      const minArea = sizeRange[0] * sizeRange[0];
      const maxArea = sizeRange[1] * sizeRange[1];
      return Math.sqrt(minArea + norm * (maxArea - minArea));
    },
    [sizeKey, pointRadius, sizeBounds, sizeRange],
  );

  const resolvePointSnapshot = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined): ChartReadoutSnapshot | null => {
      if (!point) return null;
      const row = point.datum as ChartDatum | undefined;
      if (!row) return null;

      const xVal = toFiniteNumber(row[xKey]);
      const yVal = toFiniteNumber(row[yKey]);
      const gKey = groupKey
        ? row[groupKey] == null
          ? "默认"
          : String(row[groupKey])
        : "__default__";
      const groupMeta = groupByKey.get(gKey) ?? resolvedGroups[0];
      const color = groupMeta?.color ?? "var(--lg-chart-1)";
      const symbol = sizeKey ? "circle" : (groupMeta?.symbol ?? "circle");

      const titleText =
        labelKey && row[labelKey] != null
          ? String(row[labelKey])
          : groupKey && groupMeta
            ? groupMeta.label
            : "";

      const items: ChartReadoutItem[] = [
        {
          key: xKey,
          label: effectiveXLabel,
          value: xVal,
          formattedValue: xVal !== null ? formatChartValue(xVal, xUnit) : "—",
          color,
          symbol,
        },
        {
          key: yKey,
          label: effectiveYLabel,
          value: yVal,
          formattedValue:
            yVal !== null ? formatChartValue(yVal, effectiveYUnit) : "—",
          color,
          symbol,
        },
      ];

      if (sizeKey) {
        const sVal = toFiniteNumber(row[sizeKey]);
        items.push({
          key: sizeKey,
          label: sizeLabel,
          value: sVal,
          formattedValue: sVal !== null ? formatChartValue(sVal, sizeUnit) : "—",
          color,
          symbol: "circle",
        });
      }

      if (labelKey && groupKey && groupMeta) {
        items.unshift({
          key: "__group__",
          label: "分组",
          value: null,
          formattedValue: groupMeta.label,
          color,
          symbol,
        });
      }

      return {
        contextLabel: titleText,
        items,
      };
    },
    [
      xKey,
      yKey,
      labelKey,
      groupKey,
      groupByKey,
      resolvedGroups,
      sizeKey,
      sizeLabel,
      sizeUnit,
      effectiveXLabel,
      effectiveYLabel,
      xUnit,
      effectiveYUnit,
    ],
  );

  const definition = useMemo(() => {
    const formatX = xTickFormatter ?? formatCompactTick;
    const formatY = yTickFormatter ?? formatCompactTick;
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
        y: {
          stroke: "var(--lg-border-strong)",
          strokeWidth: 1,
          strokeDasharray: "3 3",
        },
        marker: false,
      }),
      ...buildReferenceMarks(xReferenceLines, "x"),
      ...buildReferenceMarks(yReferenceLines, "y"),
    ];

    if (showTrendLine && visibleRows.length >= 2) {
      const regRows = linearRegressionRowsY(visibleRows, {
        x: (row) => toFiniteNumber(row[xKey]),
        y: (row) => toFiniteNumber(row[yKey]),
        ci: 0.95,
      });
      if (regRows.length >= 2) {
        // 回归线与置信带作为纯视觉辅助层绘制（不产出交互点），避免抢占真实业务散点的键盘/鼠标焦点
        marks.push(
          createMark<never, number, number>(() => ({
            id: "scatter-trend",
            channels: {
              x: { scale: "x", values: regRows.map((r) => r.x) },
              y: { scale: "y", values: regRows.map((r) => r.y) },
            },
            render({ scales }) {
              const nodes: SceneNode[] = [];
              const linePts: [number, number][] = [];
              const upperPts: [number, number][] = [];
              const lowerPts: [number, number][] = [];

              for (const r of regRows) {
                const px = scales.x.map(r.x);
                const py = scales.y.map(r.y);
                if (!Number.isFinite(px) || !Number.isFinite(py)) continue;
                linePts.push([px, py]);
                if (r.y1 !== undefined && r.y2 !== undefined) {
                  const pLo = scales.y.map(r.y1);
                  const pHi = scales.y.map(r.y2);
                  if (Number.isFinite(pLo) && Number.isFinite(pHi)) {
                    upperPts.push([px, pHi]);
                    lowerPts.push([px, pLo]);
                  }
                }
              }

              if (upperPts.length >= 2 && lowerPts.length >= 2) {
                nodes.push({
                  kind: "area",
                  key: "scatter-trend-ci",
                  className: "ts-chart__trend-ci",
                  points: [...upperPts, ...lowerPts.reverse()],
                  style: {
                    fill: "var(--lg-fg-muted)",
                    fillOpacity: 0.08,
                  },
                });
              }
              if (linePts.length >= 2) {
                nodes.push({
                  kind: "polyline",
                  key: "scatter-trend-line",
                  className: "ts-chart__trend-line",
                  points: linePts,
                  style: {
                    stroke: "var(--lg-fg-muted)",
                    strokeWidth: 1.5,
                    strokeDasharray: "5 4",
                    strokeOpacity: 0.78,
                  },
                });
              }
              return { nodes };
            },
          })),
        );
      }
    }

    for (const g of visibleGroups) {
      const groupRows = groupKey
        ? visibleRows.filter((row) => {
            const k = row[groupKey] == null ? "默认" : String(row[groupKey]);
            return k === g.key;
          })
        : visibleRows;

      marks.push(
        symbolMark(groupRows, {
          id: `scatter-${g.key}`,
          x: (row) => toFiniteNumber(row[xKey]),
          y: (row) => toFiniteNumber(row[yKey]),
          seriesKey: g.key,
          shape: sizeKey ? "circle" : g.symbol,
          radius: sizeKey ? (row) => resolveBubbleRadius(row) : pointRadius,
          fill: g.color,
          fillOpacity: sizeKey ? 0.74 : 0.9,
          stroke: "var(--lg-surface)",
          strokeWidth: sizeKey ? 1.5 : 1.25,
          interactive: true,
          states: APPLE_SCATTER_FOCUS_STATES,
        }),
      );
    }

    const activeXWindow: ZoomXWindow<number> = zoomWindow ?? {
      start: numericXDomain[0],
      end: numericXDomain[1],
    };
    const controls: ChartControl<any, any>[] = [];
    if (zoomable) {
      controls.push(
        zoomX<number>({
          id: "scatter-zoom-x",
          extent: numericXDomain,
          scaleExtent: [1, 12],
          wheelActivation: "focus",
          ariaLabel: `${effectiveXLabel}缩放与平移视口`,
          format: (v) => formatX(v),
          window: controlledSignal(activeXWindow, (next) => {
            setZoomWindow(next);
            onZoomChange?.([next.start, next.end]);
          }),
        }),
      );
    }

    return defineChart(
      {
        margin: sizeKey ? { top: 22 } : undefined,
        marks,
        scales: {
          x: {
            scale: () =>
              scaleLinear().domain(
                zoomable
                  ? [activeXWindow.start, activeXWindow.end]
                  : numericXDomain,
              ),
            nice: !xDomain && !zoomable,
            grid: gridStyle,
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
            scale: () => scaleLinear().domain(numericYDomain),
            nice: !yDomain,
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
    xTickFormatter,
    yTickFormatter,
    showGrid,
    xReferenceLines,
    yReferenceLines,
    showTrendLine,
    visibleRows,
    xKey,
    yKey,
    visibleGroups,
    groupKey,
    sizeKey,
    resolveBubbleRadius,
    pointRadius,
    numericXDomain,
    xDomain,
    yAxisSide,
    numericYDomain,
    yDomain,
    resolvePointSnapshot,
    formatA11yAnnouncement,
    zoomable,
    zoomWindow,
    effectiveXLabel,
    onZoomChange,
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
      const row = point.datum as ChartDatum | undefined;
      if (row) onSelectDatum(row);
    },
    [onSelectDatum],
  );

  const allRefLines = useMemo(
    () => [...(xReferenceLines ?? []), ...(yReferenceLines ?? [])],
    [xReferenceLines, yReferenceLines],
  );

  const computedAriaLabel =
    ariaLabel ??
    (typeof title === "string"
      ? `${title}${sizeKey ? "气泡图" : "散点图"}`
      : sizeKey
        ? "数据气泡图"
        : "数据散点图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: sizeKey ? "气泡图" : "散点图",
        title: typeof title === "string" ? title : undefined,
        xAxisLabel: effectiveXLabel,
        yAxisLabel: effectiveYLabel,
        unit: effectiveYUnit,
        domain: numericYDomain,
        seriesLabels: groupKey ? visibleGroups.map((g) => g.label) : [],
        referenceLines: allRefLines.length > 0 ? allRefLines : undefined,
        pointCount: visibleRows.length,
        customDescription: ariaDescription,
      }),
    [
      sizeKey,
      title,
      effectiveXLabel,
      effectiveYLabel,
      effectiveYUnit,
      numericYDomain,
      groupKey,
      visibleGroups,
      allRefLines,
      visibleRows.length,
      ariaDescription,
    ],
  );

  const resolvedTableColumns = useMemo<readonly ChartDataTableColumn[]>(() => {
    if (dataTableColumns) return dataTableColumns;
    const cols: ChartDataTableColumn[] = [];
    if (labelKey) cols.push({ key: labelKey, label: "名称" });
    if (groupKey) {
      cols.push({
        key: groupKey,
        label: "分组",
        format: (raw) => {
          const key = raw == null ? "默认" : String(raw);
          return groupByKey.get(key)?.label ?? key;
        },
      });
    }
    cols.push({
      key: xKey,
      label: xUnit ? `${effectiveXLabel}（${xUnit}）` : effectiveXLabel,
      numeric: true,
      format: (raw) => {
        const n = toFiniteNumber(raw);
        return n !== null ? formatChartValue(n, xUnit) : "—";
      },
    });
    cols.push({
      key: yKey,
      label: effectiveYUnit
        ? `${effectiveYLabel}（${effectiveYUnit}）`
        : effectiveYLabel,
      numeric: true,
      format: (raw) => {
        const n = toFiniteNumber(raw);
        return n !== null ? formatChartValue(n, effectiveYUnit) : "—";
      },
    });
    if (sizeKey) {
      cols.push({
        key: sizeKey,
        label: sizeUnit ? `${sizeLabel}（${sizeUnit}）` : sizeLabel,
        numeric: true,
        format: (raw) => {
          const n = toFiniteNumber(raw);
          return n !== null ? formatChartValue(n, sizeUnit) : "—";
        },
      });
    }
    return cols;
  }, [
    dataTableColumns,
    labelKey,
    groupKey,
    groupByKey,
    xKey,
    yKey,
    sizeKey,
    effectiveXLabel,
    effectiveYLabel,
    xUnit,
    effectiveYUnit,
    sizeLabel,
    sizeUnit,
  ]);

  const legendItems = useMemo(
    () =>
      groupKey
        ? resolvedGroups.map((g) => ({
            key: g.key,
            label: g.label,
            color: g.color,
            symbol: sizeKey ? ("circle" as const) : g.symbol,
          }))
        : [],
    [groupKey, resolvedGroups, sizeKey],
  );

  const isZoomed =
    zoomable &&
    zoomWindow !== null &&
    (Math.abs(zoomWindow.start - numericXDomain[0]) > 1e-6 ||
      Math.abs(zoomWindow.end - numericXDomain[1]) > 1e-6);

  const mergedActions =
    isZoomed || actions ? (
      <>
        {isZoomed ? (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setZoomWindow(null);
              onZoomChange?.(numericXDomain);
            }}
          >
            重置视图
          </Button>
        ) : null}
        {actions}
      </>
    ) : undefined;

  return (
    <ChartContainer
      title={title}
      summary={summary}
      unit={unit}
      actions={mergedActions}
      showLegend={showLegend}
      interactiveLegend={interactiveLegend}
      showDataTableToggle={showDataTableToggle}
      tableMaxRows={tableMaxRows}
      legendItems={legendItems}
      hiddenSeries={hiddenSeries}
      onToggleSeries={groupKey ? toggleSeries : undefined}
      liveAnnouncement={liveAnnouncement}
      data={visibleRows}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <ChartSurface
        renderer={renderer}
        pointCount={visibleRows.length}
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
