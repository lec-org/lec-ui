"use client";

import { useMemo, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";

import {
  GlassLayer,
  type GlassMaterial,
  type GlassOptics,
} from "../../engine/glass-layer";
import { cx } from "../../utils/cx";
import styles from "./card.module.scss";

export interface GlassCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "className"> {
  children?: ReactNode;
  /** 玻璃材质：`clear` 为径向边缘折射 + 磨砂遮罩（默认）；`tinted` 采样宿主自身背景色。 */
  material?: GlassMaterial;
  /** 透明玻璃着霜不透明度（0–1，默认 0.7，保证承载文案清晰可读）。 */
  tint?: number;
  /** 透明玻璃背景高斯模糊半径，单位 px（默认 5；设为 0 则呈完全通透折射）。 */
  blur?: number;
  /** 当卡片背后存在持续动画/视频内容时设为 true，触发实时逐帧背景重采。 */
  live?: boolean;
  /** 光学细调参数，会合并覆盖卡片默认光学预设。 */
  optics?: GlassOptics;
  className?: string;
}

/**
 * 卡片专属光学预设（同步 bilalgursen/liquid-glass 精确参数）：
 * 径向边缘拉伸（6.5% 视口）+ 5px 磨砂 + 1.3px 柔白内缘线；
 * 关闭按钮型强光与 WebGL 投影（改由下方独立 CSS 层绘制），兼顾大尺寸渲染性能与克制视觉。
 */
const CARD_OPTICS: GlassOptics = {
  bendMode: "radial",
  borderColor: "#ffffff",
  borderAlpha: 0.6,
  borderWidth: 1.3,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1,
  refraction: 1,
  bendDepth: 1.35,
  bendCurve: 9.75,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
};

const DEFAULT_TINT = 0.7;
const DEFAULT_BLUR = 5;
const DARK_BORDER_ALPHA = 0.25;

/**
 * 液态玻璃卡片原子（Hold）。
 *
 * 用于承载悬浮内容块（天气组件、播放控制、指标卡片等），
 * 作为 Surface 遵守光照法典：不随悬停膨大、不触发拖拽拉扯，保持稳定可读。
 */
export function GlassCard({
  children,
  material = "clear",
  tint = DEFAULT_TINT,
  blur = DEFAULT_BLUR,
  live = false,
  optics,
  className,
  style,
  ...rest
}: GlassCardProps) {
  const fallbackVars = {
    "--lg-card-tint": `${Math.min(1, Math.max(0, tint)) * 100}%`,
    "--lg-card-blur": `${Math.max(0, blur)}px`,
  } as CSSProperties;

  const mergedOptics = useMemo<GlassOptics>(
    () => ({
      ...CARD_OPTICS,
      ...optics,
      dark: {
        borderAlpha: optics?.borderAlpha ?? DARK_BORDER_ALPHA,
        ...optics?.dark,
      },
    }),
    [optics],
  );

  return (
    <div
      data-glass-host=""
      data-glass-interactive={rest.onClick ? "" : undefined}
      className={cx(styles.root, styles[material], className)}
      style={{ ...fallbackVars, ...style }}
      {...rest}
    >
      {/* 契约要求：GlassLayer 必须位于宿主首位 */}
      <GlassLayer
        material={material}
        tint={tint}
        blur={blur}
        live={live}
        swell={false}
        optics={mergedOptics}
      />
      <span aria-hidden="true" className={styles.shadow} />
      {children}
    </div>
  );
}

export default GlassCard;
