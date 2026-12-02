import { useCallback, useState } from "react";
import { createMark, ruleX, ruleY } from "@tanstack/charts";
import type {
  ChartMark,
  ChartPoint,
  ChartTooltipInput,
  MaterializedChannel,
  SceneNode,
} from "@tanstack/charts";
import { tooltip } from "@tanstack/charts/tooltip";
import { APPLE_TOOLTIP_MOTION } from "./motion";
import type {
  ChartDataTableColumn,
  ChartDatum,
  ChartReadoutItem,
  ChartReadoutSnapshot,
  ChartReferenceLine,
  ChartSeriesConfig,
  ChartSymbolShape,
} from "../types";
import {
  defaultFormatA11yAnnouncement,
  formatChartValue,
  readCategoryLabel,
  toFiniteNumber,
} from "../palette";

export interface ResolvedSeriesItem extends ChartSeriesConfig {
  color: string;
  symbol: ChartSymbolShape;
  dash: string | undefined;
}

/**
 * 统一管理图例点击显隐状态（至少保留 1 条可见系列，防止误操作清空整张图表）。
 */
export function useSeriesVisibility(series: readonly ChartSeriesConfig[]) {
  const [hiddenSeries, setHiddenSeries] = useState<ReadonlySet<string>>(
    () => new Set(),
  );

  const toggleSeries = useCallback(
    (key: string) => {
      setHiddenSeries((prev) => {
        const next = new Set(prev);
        if (next.has(key)) {
          next.delete(key);
        } else if (series.length - next.size > 1) {
          next.add(key);
        }
        return next;
      });
    },
    [series.length],
  );

  return { hiddenSeries, toggleSeries };
}

/** 将参考阈值线数组转为 @tanstack/charts ruleY / ruleX 标记，并在提供 label 时绘制贴线语义注释 */
export function buildReferenceMarks(
  lines: readonly ChartReferenceLine[] | undefined,
  axis: "x" | "y",
): ChartMark<any, any, any>[] {
  if (!lines || lines.length === 0) return [];
  const marks: ChartMark<any, any, any>[] = [];

  lines.forEach((line, index) => {
    const stroke = line.color ?? "var(--lg-fg-muted)";
    const dashed = line.dashed ?? true;
    const common = {
      id: `ref-${axis}-${index}`,
      stroke,
      strokeWidth: 1.25,
      strokeOpacity: 0.72,
      strokeDasharray: dashed ? "4 4" : undefined,
    };
    marks.push(
      axis === "y"
        ? ruleY([line.value], common)
        : ruleX([line.value], common),
    );

    if (line.label) {
      const text = line.label;
      const channels: Record<string, MaterializedChannel> = {
        [axis]: { scale: axis, values: [line.value] },
      };
      marks.push(
        createMark<never, any, any>(() => ({
          id: `ref-${axis}-label-${index}`,
          channels,
          render({ chart, scales }) {
            const nodes: SceneNode[] = [];
            if (axis === "y") {
              const py = scales.y.map(line.value);
              if (Number.isFinite(py)) {
                // 标注置入绘图区前缘上方 5px，远离尾缘 Y 轴刻度避免碰撞
                const yPos = Math.max(chart.y + 11, py - 5);
                nodes.push({
                  kind: "label",
                  key: `ref-y-label-${index}`,
                  className: "ts-chart__ref-label",
                  ariaHidden: true,
                  x: chart.x + 2,
                  y: yPos,
                  text,
                  anchor: "start",
                  baseline: "auto",
                  fontSize: 11,
                  fontWeight: 500,
                  style: {
                    fill: stroke,
                    stroke: "var(--lg-surface)",
                    strokeWidth: 3,
                    opacity: 0.92,
                  },
                });
                nodes.push({
                  kind: "label",
                  key: `ref-y-label-fg-${index}`,
                  className: "ts-chart__ref-label",
                  ariaHidden: true,
                  x: chart.x + 2,
                  y: yPos,
                  text,
                  anchor: "start",
                  baseline: "auto",
                  fontSize: 11,
                  fontWeight: 500,
                  style: {
                    fill: stroke,
                    opacity: 0.92,
                  },
                });
              }
            } else {
              const px = scales.x.map(line.value);
              if (Number.isFinite(px)) {
                nodes.push({
                  kind: "label",
                  key: `ref-x-label-${index}`,
                  className: "ts-chart__ref-label",
                  ariaHidden: true,
                  x: Math.min(chart.x + chart.width - 4, px + 4),
                  y: chart.y + 12,
                  text,
                  anchor: "start",
                  baseline: "auto",
                  fontSize: 11,
                  fontWeight: 500,
                  style: { fill: stroke, opacity: 0.92 },
                });
              }
            }
            return { nodes };
          },
        })),
      );
    }
  });

  return marks;
}

/**
 * 从一行原始数据与可见系列配置生成统一的悬浮/无障碍读数快照。
 */
export function buildRowReadoutSnapshot(
  row: ChartDatum,
  xKey: string,
  visibleSeries: readonly ResolvedSeriesItem[],
  unit?: string,
  valueFormatter?: (value: number, seriesKey: string) => string,
): ChartReadoutSnapshot {
  const contextLabel = readCategoryLabel(row, xKey);
  const items: ChartReadoutItem[] = visibleSeries.map((s) => {
    const num = toFiniteNumber(row[s.key]);
    const itemUnit = s.unit ?? unit;
    return {
      key: s.key,
      label: s.label,
      value: num,
      formattedValue:
        num === null
          ? "—"
          : valueFormatter
            ? valueFormatter(num, s.key)
            : formatChartValue(num, itemUnit),
      color: s.color,
      symbol: s.symbol,
      dash: s.dash,
    };
  });
  return { contextLabel, items };
}

/**
 * 构造符合 Apple HIG 5 准则的 @tanstack/charts Tooltip 扩展配置：
 * 将底层内置 [role="status"][aria-live="polite"] 节点的 aria-label 从默认原始字段名
 * 替换为语义化、带单位的纯文本播报（避免向屏幕阅读器暴露原始英文 key）。
 */
export function createAppleTooltip(
  resolveSnapshot: (
    primaryPoint: ChartPoint<any, any, any>,
    points: readonly ChartPoint<any, any, any>[],
  ) => ChartReadoutSnapshot | null,
  formatAnnouncement?: (snapshot: ChartReadoutSnapshot) => string,
): ChartTooltipInput<any, any, any> {
  const formatText = (
    primary: ChartPoint<any, any, any> | undefined,
    points: readonly ChartPoint<any, any, any>[],
  ): string => {
    if (!primary) return "";
    const snapshot = resolveSnapshot(primary, points);
    if (!snapshot) return "";
    const formatter = formatAnnouncement ?? defaultFormatA11yAnnouncement;
    return formatter(snapshot);
  };

  return {
    use: tooltip,
    motion: APPLE_TOOLTIP_MOTION,
    formatGroup(points, context) {
      return formatText(context.primaryPoint ?? points[0], points);
    },
    format(point) {
      return formatText(point, [point]);
    },
  };
}

/** 自动派生无障碍等价数据表列配置 */
export function buildDefaultTableColumns(
  xKey: string,
  xLabel: string,
  series: readonly ChartSeriesConfig[],
  unit?: string,
  valueFormatter?: (value: number, seriesKey: string) => string,
): ChartDataTableColumn[] {
  return [
    {
      key: xKey,
      label: xLabel,
      format: (raw) =>
        raw instanceof Date
          ? `${raw.getMonth() + 1} 月 ${raw.getDate()} 日`
          : raw == null
            ? "—"
            : String(raw),
    },
    ...series.map<ChartDataTableColumn>((s) => ({
      key: s.key,
      label: s.unit ? `${s.label}（${s.unit}）` : s.label,
      numeric: true,
      format: (raw) => {
        const num = toFiniteNumber(raw);
        if (num === null) return "—";
        return valueFormatter
          ? valueFormatter(num, s.key)
          : formatChartValue(num, s.unit ?? unit);
      },
    })),
  ];
}
