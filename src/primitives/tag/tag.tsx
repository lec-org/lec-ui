"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./tag.module.scss";

export type TagTone =
  | "neutral"
  | "brand"
  | "success"
  | "warning"
  | "danger"
  | "purple";

export type TagVariant = "soft" | "outline" | "solid";
export type TagSize = "sm" | "md" | "lg";

export interface TagProps extends ComponentPropsWithoutRef<"span"> {
  /** 语义色调，默认 neutral */
  tone?: TagTone;
  /** 视觉变体：soft（柔底默认）、outline（细描边）、solid（实色强调） */
  variant?: TagVariant;
  /** 尺寸规格：sm（20px）、md（24px）、lg（28px） */
  size?: TagSize;
  /** 前置图标 */
  icon?: ReactNode;
  /** 是否处于选中态（用于筛选胶囊 Filter Chip） */
  selected?: boolean;
  /** 传入点击回调时自动渲染为可键盘聚焦的 `<button>` 筛选胶囊 */
  onPress?: MouseEventHandler<HTMLButtonElement>;
  /** 是否禁用交互（配合 onPress 使用） */
  disabled?: boolean;
  /** 显示关闭按钮并触发移除回调（自动播放轻柔缩放退场） */
  onRemove?: () => void;
  /** 移除按钮的无障碍文案 */
  removeLabel?: string;
}

/**
 * 轻量语义标签与筛选胶囊原语（零 WebGL）。
 *
 * 适用于状态标识（`在岗 10 人`、`小游戏`、`已内嵌`）与可点选的二级筛选条（`全部年级`、`Web`、`Godot`）；
 * 内置轻触按压缩放、选中态柔和浮起与可移除标签的平滑退场动效。
 */
export function Tag({
  tone = "neutral",
  variant = "soft",
  size = "md",
  icon,
  selected = false,
  onPress,
  disabled = false,
  onRemove,
  removeLabel = "移除标签",
  className,
  children,
  ...rest
}: TagProps) {
  const [leaving, setLeaving] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleRemove = () => {
    if (!onRemove || leaving) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onRemove();
      return;
    }
    setLeaving(true);
    timerRef.current = window.setTimeout(() => {
      onRemove();
    }, 145);
  };

  const cls = cx(
    styles.tag,
    styles[size],
    styles[tone],
    variant === "outline" && styles.outline,
    variant === "solid" && styles.solid,
    onPress && styles.interactive,
    className,
  );

  if (onPress) {
    return (
      <button
        type="button"
        disabled={disabled}
        aria-pressed={selected}
        data-selected={selected ? "" : undefined}
        className={cls}
        onClick={onPress}
      >
        {icon}
        {children}
      </button>
    );
  }

  return (
    <span
      data-selected={selected ? "" : undefined}
      data-leaving={leaving ? "" : undefined}
      className={cls}
      {...rest}
    >
      {icon}
      {children}
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          aria-label={removeLabel}
          onClick={(e) => {
            e.stopPropagation();
            handleRemove();
          }}
        >
          <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M3 3l6 6M9 3L3 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}

/** 标签与筛选胶囊水平流式分组容器 */
export function TagGroup({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.group, className)} {...rest} />;
}
