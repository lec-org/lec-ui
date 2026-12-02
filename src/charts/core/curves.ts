import type { ChartCurve } from "@tanstack/charts";
import type { ChartCurveType } from "../types";

type Pt = readonly [number, number];

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

/**
 * 计算 Fritsch-Carlson 单调三次样条切线斜率，保证平滑曲线绝不产生虚假过冲。
 */
function monotoneSlopes(points: readonly Pt[]): number[] {
  const n = points.length;
  const slopes = new Array<number>(n).fill(0);
  if (n < 2) return slopes;

  const dx: number[] = [];
  const dy: number[] = [];
  const secants: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    const dxi = points[i + 1]![0] - points[i]![0];
    const dyi = points[i + 1]![1] - points[i]![1];
    dx.push(dxi);
    dy.push(dyi);
    secants.push(dxi === 0 ? 0 : dyi / dxi);
  }

  slopes[0] = secants[0] ?? 0;
  slopes[n - 1] = secants[n - 2] ?? 0;

  for (let i = 1; i < n - 1; i++) {
    const s0 = secants[i - 1]!;
    const s1 = secants[i]!;
    if (s0 === 0 || s1 === 0 || s0 * s1 <= 0) {
      slopes[i] = 0;
    } else {
      const w1 = 2 * dx[i]! + dx[i - 1]!;
      const w2 = dx[i]! + 2 * dx[i - 1]!;
      slopes[i] = (w1 + w2) / (w1 / s0 + w2 / s1);
    }
  }

  return slopes;
}

function buildMonotoneSegment(points: readonly Pt[], startCommand: "M" | "L"): string {
  if (points.length === 0) return "";
  const first = points[0]!;
  let d = `${startCommand}${fmt(first[0])},${fmt(first[1])}`;
  if (points.length === 1) return d;

  const slopes = monotoneSlopes(points);
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i]!;
    const p1 = points[i + 1]!;
    const h = (p1[0] - p0[0]) / 3;
    const cp1x = p0[0] + h;
    const cp1y = p0[1] + slopes[i]! * h;
    const cp2x = p1[0] - h;
    const cp2y = p1[1] - slopes[i + 1]! * h;
    d += `C${fmt(cp1x)},${fmt(cp1y)},${fmt(cp2x)},${fmt(cp2y)},${fmt(p1[0])},${fmt(p1[1])}`;
  }
  return d;
}

function buildStepSegment(points: readonly Pt[], startCommand: "M" | "L"): string {
  if (points.length === 0) return "";
  const first = points[0]!;
  let d = `${startCommand}${fmt(first[0])},${fmt(first[1])}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]!;
    const cur = points[i]!;
    d += `H${fmt(cur[0])}V${fmt(cur[1])}`;
    if (prev[0] === cur[0] && prev[1] === cur[1]) continue;
  }
  return d;
}

const MONOTONE_CURVE: ChartCurve = {
  line(points) {
    return buildMonotoneSegment(points, "M");
  },
  area(top, bottom) {
    if (top.length === 0) return "";
    const topPath = buildMonotoneSegment(top, "M");
    const revBottom = [...bottom].reverse();
    const bottomPath = buildMonotoneSegment(revBottom, "L");
    return `${topPath}${bottomPath}Z`;
  },
};

const STEP_CURVE: ChartCurve = {
  line(points) {
    return buildStepSegment(points, "M");
  },
  area(top, bottom) {
    if (top.length === 0) return "";
    const topPath = buildStepSegment(top, "M");
    const revBottom = [...bottom].reverse();
    const bottomPath = buildStepSegment(revBottom, "L");
    return `${topPath}${bottomPath}Z`;
  },
};

/**
 * 将友好的曲线模式字符串映射为 `@tanstack/charts` `ChartCurve`（linear 返回 undefined 走默认折线）。
 */
export function resolveChartCurve(curve: ChartCurveType | undefined): ChartCurve | undefined {
  if (curve === "monotone") return MONOTONE_CURVE;
  if (curve === "step") return STEP_CURVE;
  return undefined;
}
