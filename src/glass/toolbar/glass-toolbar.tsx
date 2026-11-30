"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { GlassLayer, type GlassOptics } from "../../engine/glass-layer";
import { cx } from "../../utils/cx";
import styles from "./toolbar.module.scss";

export type GlassToolbarSize = "sm" | "md" | "lg";
export type GlassToolbarVariant = "floating" | "attached";
export type GlassToolbarScrollEdge = "none" | "soft" | "hard";

export interface GlassToolbarProps extends ComponentPropsWithoutRef<"div"> {
  /** 工具栏高度档位，默认 md（52px） */
  size?: GlassToolbarSize;
  /** 形态：`floating`（悬浮药丸胶囊，默认）或 `attached`（吸附式圆角条） */
  variant?: GlassToolbarVariant;
  /** macOS Scroll Edge Effect 滚动边缘效果：`none` / `soft` / `hard` */
  scrollEdge?: GlassToolbarScrollEdge;
  /** 是否持续追踪背后滚动内容（静止背景建议保持 false 零消耗） */
  live?: boolean;
  /** 磨砂模糊半径（px），默认 5 */
  blur?: number;
  /** 着霜浓度（0–1），默认 0.7 */
  tint?: number;
  /** 透传光学微调参数 */
  optics?: GlassOptics;
}

/**
 * 悬浮液态工具栏原子（对标 macOS 27 Toolbar + Scroll Edge Effect）。
 *
 * 属于功能导航层，浮于内容画布之上，共享全页唯一 WebGL2 上下文；
 * 内部推荐通过 `GlassToolbarSection` 划分前导（start）、中央（center）、尾随（end）三区。
 */
export function GlassToolbar({
  size = "md",
  variant = "floating",
  scrollEdge = "none",
  live = false,
  blur = 5,
  tint = 0.7,
  optics,
  className,
  children,
  ...rest
}: GlassToolbarProps) {
  return (
    <div
      role="toolbar"
      data-glass-host=""
      className={cx(
        styles.root,
        styles[size],
        variant === "attached" && styles.attached,
        scrollEdge === "soft" && styles.edgeSoft,
        scrollEdge === "hard" && styles.edgeHard,
        className,
      )}
      {...rest}
    >
      <GlassLayer
        material="clear"
        live={live}
        blur={blur}
        tint={tint}
        swell={false}
        optics={optics}
      />
      {children}
    </div>
  );
}

export interface GlassToolbarSectionProps extends ComponentPropsWithoutRef<"div"> {
  /** 对应 macOS 工具栏三分区：start（前导）、center（中央）、end（尾随） */
  align?: "start" | "center" | "end";
}

/** 工具栏分区容器 */
export function GlassToolbarSection({
  align = "start",
  className,
  ...rest
}: GlassToolbarSectionProps) {
  const alignClass =
    align === "center"
      ? styles.alignCenter
      : align === "end"
        ? styles.alignEnd
        : styles.alignStart;
  return <div className={cx(styles.section, alignClass, className)} {...rest} />;
}

export interface GlassToolbarTitleProps
  extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  /** 主标题（文档名或当前视图名） */
  title: ReactNode;
  /** 可选副标题（如状态、路径或条数） */
  subtitle?: ReactNode;
}

/** 工具栏内联标题区 */
export function GlassToolbarTitle({
  title,
  subtitle,
  className,
  ...rest
}: GlassToolbarTitleProps) {
  return (
    <div className={cx(styles.titleWrap, className)} {...rest}>
      <span className={styles.title}>{title}</span>
      {subtitle != null && <span className={styles.subtitle}>{subtitle}</span>}
    </div>
  );
}

/** 工具栏垂直发丝分割线 */
export function GlassToolbarSeparator({
  className,
  ...rest
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      role="separator"
      aria-orientation="vertical"
      className={cx(styles.separator, className)}
      {...rest}
    />
  );
}

export interface GlassToolbarButtonProps
  extends ComponentPropsWithoutRef<"button"> {
  /** 是否处于当前激活态（如侧边栏/检查器已打开） */
  active?: boolean;
  /** 是否为纯图标紧凑正方形按钮 */
  iconOnly?: boolean;
}

/** macOS 无描边工具栏动作按钮（悬停与激活态自然呈现柔和玻璃高亮胶囊） */
export function GlassToolbarButton({
  active = false,
  iconOnly = false,
  type = "button",
  className,
  ...rest
}: GlassToolbarButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={active || undefined}
      data-active={active ? "" : undefined}
      className={cx(styles.btn, iconOnly && styles.btnIconOnly, className)}
      {...rest}
    />
  );
}
