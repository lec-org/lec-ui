"use client";

import { useCallback, useMemo, useState } from "react";
import { defineChart, type ChartPoint } from "@tanstack/charts";
import { pie, polar, radialArc } from "@tanstack/charts/polar";
import { scaleOrdinal } from "@tanstack/charts/scales/ordinal";
import { ChartContainer, ChartTooltipCard } from "../core/chart-container";
import { ChartSurface } from "../core/chart-surface";
import { createAppleTooltip } from "../core/helpers";
import { APPLE_DONUT_FOCUS_STATES } from "../core/motion";
import styles from "../core/chart.module.scss";
import {
  APPLE_CHART_THEME,
  CHART_PALETTE,
  buildChartA11yOverview,
  defaultFormatA11yAnnouncement,
  formatChartValue,
} from "../palette";
import type {
  ChartBaseProps,
  ChartDataTableColumn,
  ChartReadoutSnapshot,
} from "../types";

export interface DonutChartItem {
  /** 分类唯一键 */
  key: string;
  /** 分类语义名称 */
  label: string;
  /** 非负数值 */
  value: number;
  /** 可选自定义颜色（默认从 Apple HIG 8 色板自动分配） */
  color?: string;
}

export interface DonutChartProps extends ChartBaseProps {
  /** 占比分片数据 */
  data: readonly DonutChartItem[];
  /** 内径比例（0 = 实心饼图，默认 0.64 经典环形图） */
  innerRadiusRatio?: number;
  /** 相邻扇区间隙角度（弧度），默认 0.025（确保连续色块间清晰视觉分隔） */
  gapAngle?: number;
  /** 扇区圆角（px），默认 5 */
  cornerRadius?: number;
  /** 环形中心默认标题（如「总计」「本月支出」），仅在 innerRadiusRatio >= 0.45 时展示 */
  centerLabel?: string;
  /** 自定义中心总计值格式化 */
  centerValueFormatter?: (total: number) => string;
  /** 自定义分片数值格式化 */
  valueFormatter?: (value: number, item: DonutChartItem) => string;
  /** 点击/选中分片回调 */
  onSelectItem?: (item: DonutChartItem) => void;
}

interface ResolvedDonutItem extends DonutChartItem {
  color: string;
}

/**
 * 环形图 / 饼图（对标 Apple Swift Charts `SectorMark`）：
 * 强制相邻扇区视觉分隔（gapAngle + 1.5px 表面色描边）、中心总计随焦点实时联动、支持图例显隐重算占比。
 */
export function DonutChart({
  data,
  innerRadiusRatio = 0.64,
  gapAngle = 0.025,
  cornerRadius = 5,
  centerLabel = "总计",
  centerValueFormatter,
  valueFormatter,
  onSelectItem,
  title,
  summary,
  unit,
  actions,
  height = 240,
  ariaLabel,
  ariaDescription,
  showLegend = true,
  interactiveLegend = true,
  showDataTableToggle = true,
  dataTableColumns,
  formatA11yAnnouncement,
  className,
  style,
}: DonutChartProps) {
  const resolvedItems = useMemo<readonly ResolvedDonutItem[]>(
    () =>
      data.map((item, idx) => ({
        ...item,
        color: item.color ?? CHART_PALETTE[idx % CHART_PALETTE.length]!,
      })),
    [data],
  );

  const [hiddenKeys, setHiddenKeys] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [focusedKey, setFocusedKey] = useState<string | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const toggleItem = useCallback(
    (key: string) => {
      setHiddenKeys((prev) => {
        const next = new Set(prev);
        if (next.has(key)) {
          next.delete(key);
        } else if (resolvedItems.length - next.size > 1) {
          next.add(key);
        }
        return next;
      });
    },
    [resolvedItems.length],
  );

  const visibleItems = useMemo(
    () => resolvedItems.filter((item) => !hiddenKeys.has(item.key)),
    [resolvedItems, hiddenKeys],
  );

  const total = useMemo(
    () =>
      visibleItems.reduce(
        (acc, item) => acc + (Number.isFinite(item.value) && item.value > 0 ? item.value : 0),
        0,
      ),
    [visibleItems],
  );

  const itemByKey = useMemo(() => {
    const map = new Map<string, ResolvedDonutItem>();
    for (const item of visibleItems) map.set(item.key, item);
    return map;
  }, [visibleItems]);

  const buildItemSnapshot = useCallback(
    (item: ResolvedDonutItem): ChartReadoutSnapshot => {
      const pct = total > 0 ? ((item.value / total) * 100).toFixed(1) : "0.0";
      const valText = valueFormatter
        ? valueFormatter(item.value, item)
        : formatChartValue(item.value, unit);
      return {
        contextLabel: item.label,
        items: [
          {
            key: item.key,
            label: "数值（占比）",
            value: item.value,
            formattedValue: `${valText}（${pct}%）`,
            color: item.color,
            symbol: "circle",
          },
        ],
      };
    },
    [total, valueFormatter, unit],
  );

  const resolvePointItem = useCallback(
    (point: ChartPoint<any, any, any> | null | undefined) => {
      if (!point) return undefined;
      const key = String(
        (point.datum as { key?: string } | undefined)?.key ?? point.group ?? "",
      );
      return itemByKey.get(key);
    },
    [itemByKey],
  );

  const definition = useMemo(() => {
    const slices = pie(visibleItems, {
      value: "value",
      gapAngle: visibleItems.length > 1 ? gapAngle : 0,
    });

    const colorDomain = visibleItems.map((item) => item.key);
    const colorRange = visibleItems.map((item) => item.color);
    const clampedInner = Math.max(0, Math.min(0.88, innerRadiusRatio));

    return defineChart(
      {
        guides: false,
        marks: [
          polar({
            inset: 6,
            scales: { angle: null, radius: null },
            marks: [
              radialArc(slices, {
                id: "donut-slices",
                startAngle: "startAngle",
                endAngle: "endAngle",
                key: "key",
                color: "key",
                innerRadius: ({ radius }) => radius * clampedInner,
                outerRadius: ({ radius }) => radius,
                cornerRadius,
                // Apple HIG：相邻色块间留出清晰同背景色分隔缝
                stroke: "var(--lg-surface)",
                strokeWidth: 1.5,
                states: APPLE_DONUT_FOCUS_STATES,
              }),
            ],
          }),
        ],
        scales: { x: null, y: null },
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
        tooltip: createAppleTooltip((primary) => {
          const item = resolvePointItem(primary);
          return item ? buildItemSnapshot(item) : null;
        }, formatA11yAnnouncement),
      },
    );
  }, [
    visibleItems,
    gapAngle,
    innerRadiusRatio,
    cornerRadius,
    resolvePointItem,
    buildItemSnapshot,
    formatA11yAnnouncement,
  ]);

  const handleFocusChange = useCallback(
    (point: ChartPoint<any, any, any> | null) => {
      const item = resolvePointItem(point);
      if (!item) {
        setFocusedKey(null);
        return;
      }
      setFocusedKey(item.key);
      const snap = buildItemSnapshot(item);
      const formatter = formatA11yAnnouncement ?? defaultFormatA11yAnnouncement;
      setLiveAnnouncement(formatter(snap));
    },
    [resolvePointItem, buildItemSnapshot, formatA11yAnnouncement],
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
      const key = String(
        (point.datum as { key?: string } | undefined)?.key ?? point.group ?? "",
      );
      const item = itemByKey.get(key);
      if (item) onSelectItem(item);
    },
    [onSelectItem, itemByKey],
  );

  const activeItem = focusedKey ? itemByKey.get(focusedKey) : undefined;
  const showCenter = innerRadiusRatio >= 0.45;
  const centerPrimaryText = activeItem
    ? `${total > 0 ? ((activeItem.value / total) * 100).toFixed(1) : "0.0"}%`
    : centerValueFormatter
      ? centerValueFormatter(total)
      : formatChartValue(total);
  const centerSecondaryText = activeItem ? activeItem.label : centerLabel;

  const computedAriaLabel =
    ariaLabel ??
    (typeof title === "string"
      ? `${title}${innerRadiusRatio > 0 ? "环形图" : "饼图"}`
      : "占比环形图");

  const computedAriaDesc = useMemo(
    () =>
      buildChartA11yOverview({
        chartTypeName: innerRadiusRatio > 0 ? "环形图" : "饼图",
        title: typeof title === "string" ? title : undefined,
        unit,
        seriesLabels: visibleItems.map((i) => i.label),
        pointCount: visibleItems.length,
        customDescription: ariaDescription,
      }),
    [innerRadiusRatio, title, unit, visibleItems, ariaDescription],
  );

  const tableRows = useMemo(
    () =>
      visibleItems.map((item) => ({
        label: item.label,
        value: item.value,
        percent: total > 0 ? `${((item.value / total) * 100).toFixed(1)}%` : "0.0%",
      })),
    [visibleItems, total],
  );

  const resolvedTableColumns = useMemo<readonly ChartDataTableColumn[]>(
    () =>
      dataTableColumns ?? [
        { key: "label", label: "类别" },
        {
          key: "value",
          label: unit ? `数值（${unit}）` : "数值",
          numeric: true,
          format: (raw) =>
            typeof raw === "number" ? formatChartValue(raw, unit) : "—",
        },
        { key: "percent", label: "占比", numeric: true },
      ],
    [dataTableColumns, unit],
  );

  const legendItems = useMemo(
    () =>
      resolvedItems.map((item) => ({
        key: item.key,
        label: item.label,
        color: item.color,
        symbol: "circle" as const,
      })),
    [resolvedItems],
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
      hiddenSeries={hiddenKeys}
      onToggleSeries={toggleItem}
      liveAnnouncement={liveAnnouncement}
      data={tableRows}
      resolvedTableColumns={resolvedTableColumns}
      className={className}
      style={style}
    >
      <div className={styles.donutWrap} style={{ height }}>
        <ChartSurface
          renderer="svg"
          pointCount={visibleItems.length}
          definition={definition as any}
          height={height}
          ariaLabel={computedAriaLabel}
          ariaDescription={computedAriaDesc}
          onFocusChange={handleFocusChange}
          onFocusGroupChange={handleFocusGroupChange}
          onSelect={onSelectItem ? handleSelect : undefined}
          renderTooltipBody={({ primaryPoint }) => {
            const item = resolvePointItem(primaryPoint);
            if (!item) return null;
            return <ChartTooltipCard snapshot={buildItemSnapshot(item)} />;
          }}
        />
        {showCenter ? (
          <div className={styles.donutCenter} aria-hidden="true">
            <span className={styles.donutTotal}>{centerPrimaryText}</span>
            <span className={styles.donutCaption}>{centerSecondaryText}</span>
          </div>
        ) : null}
      </div>
    </ChartContainer>
  );
}
