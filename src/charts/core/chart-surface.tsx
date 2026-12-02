"use client";

import {
  CanvasChart,
  Chart,
  type ChartProps,
} from "@tanstack/charts/react/tooltip";
import type { ChartRendererMode } from "../types";

/** `renderer="auto"` 时触发切换 Canvas 2D 高性能渲染的默认数据点阈值 */
export const AUTO_CANVAS_POINT_THRESHOLD = 400;

export interface ChartSurfaceProps extends ChartProps<any, any, any> {
  /** 渲染模式：auto（>400 点自动切 Canvas 2D）/ svg / canvas（零 WebGL2） */
  renderer?: ChartRendererMode;
  /** 当前绘图数据总点数（用于 auto 模式自动决策渲染器） */
  pointCount?: number;
}

/**
 * 自适应双渲染引擎表面组件：
 * 常规数据量使用清晰语义化 SVG（天然 SSR + 矢量锐利）；
 * 大数据集（>400 点或显式 `renderer="canvas"`）自动无缝切换至 `@tanstack/charts` Canvas 2D，
 * 严守零 WebGL2 架构边界，不抢占液态玻璃引擎上下文。
 */
export function ChartSurface({
  renderer = "auto",
  pointCount = 0,
  ...chartProps
}: ChartSurfaceProps) {
  const useCanvas =
    renderer === "canvas" ||
    (renderer === "auto" && pointCount > AUTO_CANVAS_POINT_THRESHOLD);

  if (useCanvas) {
    return <CanvasChart {...(chartProps as any)} />;
  }
  return <Chart {...chartProps} />;
}
