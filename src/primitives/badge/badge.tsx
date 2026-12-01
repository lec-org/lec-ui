"use client";

import {
  isValidElement,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./badge.module.scss";

export type BadgeTone = "danger" | "brand" | "success" | "warning" | "neutral";
export type BadgeSize = "sm" | "md";
export type BadgeOverlap = "rectangular" | "circular";
export type BadgePlacement =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-end"
  | "top-start"
  | "bottom-end"
  | "bottom-start";

const PLACEMENT_ALIAS: Record<
  BadgePlacement,
  "top-end" | "top-start" | "bottom-end" | "bottom-start"
> = {
  "top-right": "top-end",
  "top-end": "top-end",
  "top-left": "top-start",
  "top-start": "top-start",
  "bottom-right": "bottom-end",
  "bottom-end": "bottom-end",
  "bottom-left": "bottom-start",
  "bottom-start": "bottom-start",
};

export interface BadgeProps
  extends Omit<ComponentPropsWithoutRef<"span">, "content"> {
  /** 未读或提醒数值（大于 `max` 时自动显示 `${max}+`） */
  count?: number;
  /** 最大封顶数值，默认 `99` */
  max?: number;
  /** 数值为 `0` 时是否依然显示，默认 `false` */
  showZero?: boolean;
  /** 自定义短文案或节点（优先级高于 `count`，例如 `"NEW"`） */
  content?: ReactNode;
  /** 纯圆点状态指示模式（不显示数字） */
  dot?: boolean;
  /** 开启柔和呼吸脉冲光环（适合在线/运行中状态点，自动响应减弱动效） */
  pulse?: boolean;
  /** 语义色调，默认 `danger` */
  tone?: BadgeTone;
  /** 尺寸规格：`sm`（16px，对齐 Dock / 紧凑图标）或 `md`（18px，默认） */
  size?: BadgeSize;
  /** 包裹子元素时的角标锚定方位，默认 `top-right` */
  placement?: BadgePlacement;
  /** 包裹子元素的外轮廓几何：矩形（默认）或圆形（如 `Avatar` / 圆形按钮，自动贴合圆周 45° 弧线） */
  overlap?: BadgeOverlap;
  /** 包裹模式下的位置微调偏移 `[x, y]`（单位 px） */
  offset?: readonly [number, number];
  /** 是否在角标外缘绘制 `2px` 同表面裁切隔离环（贴合头像/深色按钮边角更清晰） */
  ring?: boolean;
  /** 强制隐藏角标（仍正常渲染 `children`） */
  hidden?: boolean;
  /** 独立行内模式传空即可；传入子元素时自动切换为角标包裹定位模式 */
  children?: ReactNode;
}

/**
 * macOS 27 内容区无玻璃角标与未读提醒原语（零 WebGL）。
 *
 * 支持两种用法：
 * 1. **包裹定位模式**：传入 `children`（图标按钮、头像、Tab 等），自动悬浮定位在边角；
 * 2. **独立行内模式**：不传 `children`，直接作为列表尾部计数胶囊或状态圆点使用。
 */
export function Badge({
  count,
  max = 99,
  showZero = false,
  content,
  dot = false,
  pulse = false,
  tone = "danger",
  size = "md",
  placement = "top-right",
  overlap = "rectangular",
  offset,
  ring = false,
  hidden = false,
  className,
  style,
  children,
  ...rest
}: BadgeProps) {
  const hasCustomContent = content !== undefined && content !== null && content !== "";
  const isNumericVisible =
    typeof count === "number" && !Number.isNaN(count) && (count > 0 || showZero);

  const visible = !hidden && (dot || hasCustomContent || isNumericVisible);

  const displayLabel: ReactNode = dot
    ? null
    : hasCustomContent
      ? content
      : isNumericVisible
        ? count > max
          ? `${max}+`
          : count
        : null;

  const isSingleChar =
    !dot &&
    (typeof displayLabel === "number"
      ? displayLabel >= 0 && displayLabel < 10
      : typeof displayLabel === "string" && displayLabel.length === 1);

  const offsetStyle: CSSProperties | undefined =
    offset != null
      ? {
          ["--lg-badge-ox" as string]: `${offset[0]}px`,
          ["--lg-badge-oy" as string]: `${offset[1]}px`,
        }
      : undefined;

  const pillNode = visible ? (
    <span
      data-slot="badge"
      data-tone={tone}
      data-dot={dot ? "" : undefined}
      style={children != null ? offsetStyle : { ...offsetStyle, ...style }}
      className={cx(
        styles.badge,
        styles[tone],
        styles[size],
        dot && styles.dot,
        pulse && styles.pulse,
        ring && styles.ring,
        isSingleChar && styles.singleChar,
        children != null && styles.anchored,
        children != null && styles[PLACEMENT_ALIAS[placement]],
        children != null && overlap === "circular" && styles.circular,
        children == null && className,
      )}
      {...(children == null ? rest : undefined)}
    >
      {displayLabel}
    </span>
  ) : null;

  // 独立行内模式（不包裹子元素）
  if (children == null) {
    return pillNode;
  }

  // 包裹定位模式：贴合子元素边角
  return (
    <span
      className={cx(styles.wrapper, className)}
      style={style}
      {...rest}
    >
      {children}
      {pillNode}
    </span>
  );
}

/** 判断传入节点是否为已构造的 Badge 元素（供 Dock 等容器直接透传自定义角标） */
export function isBadgeElement(node: ReactNode): boolean {
  return isValidElement(node) && node.type === Badge;
}

export default Badge;
