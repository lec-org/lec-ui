import {
  createMark,
  type ChartKey,
  type ChartMark,
  type ChartMarkState,
  type ChartPoint,
  type ChartValue,
  type SceneNode,
} from "@tanstack/charts";
import type { ChartSymbolShape } from "../types";

export interface SymbolMarkOptions<TDatum> {
  /** 标记唯一标识 */
  id?: string;
  /** X 轴取值函数 */
  x: (datum: TDatum, index: number) => ChartValue | null | undefined;
  /** Y 轴取值函数 */
  y: (datum: TDatum, index: number) => number | null | undefined;
  /** 系列归属键 */
  seriesKey: ChartKey;
  /** 双通道几何点形：圆 / 方 / 三角 / 菱形 */
  shape: ChartSymbolShape;
  /** 点标记半径（px）或按数据项计算的动态半径（气泡图按面积开方映射），默认 3.6 */
  radius?: number | ((datum: TDatum, index: number) => number);
  /** 填充色（支持 CSS 变量） */
  fill: string;
  /** 填充不透明度（气泡重叠透视建议 0.72），默认 1 */
  fillOpacity?: number;
  /** 描边色，默认 `--lg-surface` 制造与折线/背景的清晰隔离 */
  stroke?: string;
  /** 描边宽度，默认 1.5 */
  strokeWidth?: number;
  /** 是否同时生成交互焦点点，默认 false（折线+点组合时由折线承担主交互，散点图可设为 true） */
  interactive?: boolean;
  /** 可选焦点状态样式过渡（如聚焦强调 + 非聚焦退隐） */
  states?: readonly ChartMarkState<TDatum>[];
}

/**
 * 基于 `@tanstack/charts` `createMark` 的多点形双通道标记：
 * 原生支持 SVG / Canvas / SSR 渲染，弥补内置 `dot` 仅有圆形的限制，
 * 落实 Apple HIG「绝不单靠颜色区分数据系列」规范（圆/方/三角/菱形），并支持动态气泡半径。
 */
export function symbolMark<TDatum>(
  source: Iterable<TDatum>,
  options: SymbolMarkOptions<TDatum>,
): ChartMark<TDatum, ChartValue, number> {
  const rows = Array.from(source);
  const rawRadius = options.radius;
  const resolveRadius: (datum: TDatum, index: number) => number =
    typeof rawRadius === "function" ? rawRadius : () => rawRadius ?? 3.6;
  const stroke = options.stroke ?? "var(--lg-surface)";
  const strokeWidth = options.strokeWidth ?? 1.5;
  const fillOpacity = options.fillOpacity;

  return createMark<TDatum, ChartValue, number>(({ markIndex }) => {
    const markId = options.id ?? `symbol-${markIndex}`;
    const xValues: ChartValue[] = [];
    const yValues: number[] = [];
    const entries: { datum: TDatum; index: number; xVal: ChartValue; yVal: number }[] = [];

    rows.forEach((datum, index) => {
      const xVal = options.x(datum, index);
      const yVal = options.y(datum, index);
      if (xVal == null || yVal == null || !Number.isFinite(yVal)) return;
      xValues.push(xVal);
      yValues.push(yVal);
      entries.push({ datum, index, xVal, yVal });
    });

    return {
      id: markId,
      ...(options.states && options.states.length > 0
        ? {
            states: {
              data: entries.map((e) => e.datum),
              definitions: options.states,
            },
          }
        : {}),
      channels: {
        x: { scale: "x", values: xValues },
        y: { scale: "y", values: yValues },
      },
      render({ scales }) {
        const nodes: SceneNode[] = [];
        const points: ChartPoint<TDatum, ChartValue, number>[] = [];

        for (const item of entries) {
          const px = scales.x.map(item.xVal);
          const py = scales.y.map(item.yVal);
          if (!Number.isFinite(px) || !Number.isFinite(py)) continue;

          const key = `${markId}:${String(item.xVal)}:${item.index}`;
          const radius = resolveRadius(item.datum, item.index);
          const style = {
            fill: options.fill,
            ...(fillOpacity !== undefined ? { fillOpacity } : {}),
            stroke,
            strokeWidth,
          };

          let point: ChartPoint<TDatum, ChartValue, number> | undefined;
          if (options.interactive) {
            point = {
              datum: item.datum,
              datumIndex: item.index,
              key,
              markId,
              group: options.seriesKey,
              groupLabel: String(options.seriesKey),
              color: options.fill,
              x: px,
              y: py,
              xValue: item.xVal,
              yValue: item.yVal,
            };
            points.push(point);
          }

          if (options.shape === "circle") {
            nodes.push({
              kind: "dot",
              key,
              className: "ts-chart__symbol ts-chart__symbol--circle",
              x: px,
              y: py,
              radius,
              style,
              ...(point ? { point } : {}),
            });
          } else if (options.shape === "square") {
            const side = radius * 1.82;
            nodes.push({
              kind: "rect",
              key,
              className: "ts-chart__symbol ts-chart__symbol--square",
              x: px - side / 2,
              y: py - side / 2,
              width: side,
              height: side,
              radius: 1.5,
              style,
              ...(point ? { point } : {}),
            });
          } else if (options.shape === "triangle") {
            const r = radius * 1.25;
            const ring: readonly [number, number][] = [
              [px, py - r],
              [px + r * 0.92, py + r * 0.72],
              [px - r * 0.92, py + r * 0.72],
            ];
            nodes.push({
              kind: "area",
              key,
              className: "ts-chart__symbol ts-chart__symbol--triangle",
              points: ring,
              style,
              ...(point ? { point } : {}),
            });
          } else {
            // diamond
            const r = radius * 1.22;
            const ring: readonly [number, number][] = [
              [px, py - r],
              [px + r, py],
              [px, py + r],
              [px - r, py],
            ];
            nodes.push({
              kind: "area",
              key,
              className: "ts-chart__symbol ts-chart__symbol--diamond",
              points: ring,
              style,
              ...(point ? { point } : {}),
            });
          }
        }

        return {
          nodes: [
            {
              kind: "group",
              key: `${markId}:group`,
              className: "ts-chart__symbols",
              children: nodes,
            },
          ],
          ...(options.interactive ? { points } : {}),
        };
      },
    };
  });
}
