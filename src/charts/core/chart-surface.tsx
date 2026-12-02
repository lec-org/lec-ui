"use client";

import {
  CanvasChart,
  RendererChart,
  type ChartProps,
} from "@tanstack/charts/react/tooltip";
import type { ChartRendererMode } from "../types";
import { APPLE_MOTION_RENDERER } from "./motion";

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
 * - 常规数据量使用 `@tanstack/charts/motion` 物理动效 SVG 渲染器（原生支持临界阻尼弹簧形变、
 *   Mark 焦点态柔和退隐与带速度继承的 Tooltip 磁吸跟随，并自动尊重 `prefers-reduced-motion`）；
 * - 大数据集（>400 点或显式 `renderer="canvas"`）自动无缝切换至 Canvas 2D 保持 60fps，
 *   严守零 WebGL2 架构边界，不抢占液态玻璃引擎上下文。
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
  return (
    <RendererChart
      {...(chartProps as any)}
      renderer={APPLE_MOTION_RENDERER}
    />
  );
}
