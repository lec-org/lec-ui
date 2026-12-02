"use client";

import { useId, useMemo, type CSSProperties } from "react";
import {
  areaY,
  barY,
  defineChart,
  dot,
  lineY,
  type ChartGradient,
  type ChartMark,
} from "@tanstack/charts";
import { Chart } from "@tanstack/charts/react";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scalePoint } from "@tanstack/charts/scales/point";
import styles from "../core/chart.module.scss";
import { resolveChartCurve } from "../core/curves";
import { APPLE_CHART_THEME, computeNumericDomain } from "../palette";
import type { ChartCurveType } from "../types";
import { cx } from "../../utils/cx";

export interface SparklineProps {
  /** 数值序列（如近 14 日趋势） */
  data: readonly number[];
  /** 呈现形态：area（默认渐变面积）/ line（折线）/ bar（迷你柱） */
  variant?: "area" | "line" | "bar";
  /** 曲线插值方式，默认 `"monotone"` */
  curve?: ChartCurveType;
  /** 语义色调（支持 CSS 变量；同数据集小图建议与大图保持同色连续性），默认 `var(--lg-chart-1)` */
  color?: string;
  /** 是否在末端绘制强调圆点（line / area 模式生效），默认 true */
  highlightLast?: boolean;
  /** 宽度（px 或 CSS 宽度字符串），默认 120 */
  width?: number | string;
  /** 高度（px），默认 32 */
  height?: number;
  /** Apple HIG 缩略图规范：使用单个简洁高级别无障碍标签（如「近 7 日活跃趋势，上升 12%」） */
  ariaLabel: string;
  /** 容器类名 */
  className?: string;
  /** 容器样式 */
  style?: CSSProperties;
}

interface SparkDatum {
  idx: string;
  value: number;
}

/**
 * 迷你趋势图 Sparkline（对标 Apple HIG 缩略概览图规范）：
 * 零坐标轴与网格噪音、适合嵌入 Statistic 指标卡或 Table 行内；
 * 提供单个简洁无障碍标签且默认不劫持外层按钮焦点（`tabIndex={-1}`）。
 */
export function Sparkline({
  data,
  variant = "area",
  curve = "monotone",
  color = "var(--lg-chart-1)",
  highlightLast = true,
  width = 120,
  height = 32,
  ariaLabel,
  className,
  style,
}: SparklineProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const rows = useMemo<SparkDatum[]>(
    () =>
      data.map((value, index) => ({
        idx: String(index),
        value: Number.isFinite(value) ? value : 0,
      })),
    [data],
  );

  const definition = useMemo(() => {
    const indices = rows.map((r) => r.idx);
    const values = rows.map((r) => r.value);
    const domain = computeNumericDomain(values, {
      zeroBaseline: variant === "bar",
    });
    const curveImpl = resolveChartCurve(curve);
    const gradients: ChartGradient[] = [];
    const marks: ChartMark<any, any, any>[] = [];

    if (variant === "bar") {
      marks.push(
        barY(rows, {
          id: "spark-bars",
          x: "idx",
          y: "value",
          fill: color,
          radius: { end: 2 },
        }),
      );
    } else {
      if (variant === "area") {
        const gradId = `spark-grad-${uid}`;
        gradients.push({
          id: gradId,
          type: "linear",
          x1: 0,
          y1: 0,
          x2: 0,
          y2: 1,
          stops: [
            { offset: 0, color, opacity: 0.28 },
            { offset: 1, color, opacity: 0.01 },
          ],
        });
        marks.push(
          areaY(rows, {
            id: "spark-area",
            x: "idx",
            y1: () => domain[0],
            y2: "value",
            fill: `url(#${gradId})`,
            curve: curveImpl,
          }),
        );
      }

      marks.push(
        lineY(rows, {
          id: "spark-line",
          x: "idx",
          y: "value",
          stroke: color,
          strokeWidth: 1.75,
          lineCap: "round",
          lineJoin: "round",
          curve: curveImpl,
        }),
      );

      if (highlightLast && rows.length > 0) {
        const last = rows[rows.length - 1]!;
        marks.push(
          dot([last], {
            id: "spark-last",
            x: "idx",
            y: "value",
            r: 2.8,
            fill: color,
            stroke: "var(--lg-surface)",
            strokeWidth: 1.25,
          }),
        );
      }
    }

    return defineChart(
      {
        guides: false,
        margin: { top: 4, right: 4, bottom: 3, left: 3 },
        marks,
        gradients,
        scales: {
          x: {
            scale: () =>
              variant === "bar"
                ? scaleBand<string>().domain(indices).paddingInner(0.28).paddingOuter(0.05)
                : scalePoint<string>().domain(indices).padding(0),
            axis: false,
            grid: false,
          },
          y: {
            scale: () => scaleLinear().domain(domain),
            axis: false,
            grid: false,
          },
        },
        theme: APPLE_CHART_THEME,
      },
      {
        focus: false,
        focusRing: false,
        keyboard: false,
        pointer: false,
        svgAnimation: false,
      },
    );
  }, [rows, variant, curve, color, highlightLast, uid]);

  const numericWidth = typeof width === "number" ? width : undefined;

  return (
    <span
      className={cx(styles.sparkline, className)}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: `${height}px`,
        ...style,
      }}
    >
      <Chart
        definition={definition as any}
        width={numericWidth}
        height={height}
        tabIndex={-1}
        ariaLabel={ariaLabel}
      />
    </span>
  );
}
