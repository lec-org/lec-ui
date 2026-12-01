import { SpinnerIcon } from "../../icons";
import {
  Progress as SdkProgress,
  ProgressIndicator as SdkProgressIndicator,
  ProgressLabel as SdkProgressLabel,
  ProgressTrack as SdkProgressTrack,
  ProgressValue as SdkProgressValue,
} from "@ui-sdk/react/progress";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./progress.module.scss";

/** 进度条语义色 */
export type ProgressTone = "default" | "brand" | "success" | "warning" | "danger";

export type ProgressProps = ComponentPropsWithoutRef<typeof SdkProgress> & {
  /** 语义色，默认 default（中性高对比） */
  tone?: ProgressTone;
};

const TONE_CLASS: Record<ProgressTone, string | undefined> = {
  default: undefined,
  brand: styles.toneBrand,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  danger: styles.toneDanger,
};

/**
 * 基础进度条容器（纯 CSS Modules + @ui-sdk/react/progress）。
 * `value={null}` 时自动进入不确定加载扫描态（indeterminate）。
 */
export function Progress({
  tone = "default",
  className,
  ...rest
}: ProgressProps) {
  return (
    <SdkProgress
      {...rest}
      className={mergeClassName(cx(styles.progress, TONE_CLASS[tone]), className)}
    />
  );
}

export type ProgressTrackProps = ComponentPropsWithoutRef<
  typeof SdkProgressTrack
>;

/** 进度条轨道 */
export function ProgressTrack({ className, ...rest }: ProgressTrackProps) {
  return (
    <SdkProgressTrack
      {...rest}
      className={mergeClassName(styles.track, className)}
    />
  );
}

export type ProgressIndicatorProps = ComponentPropsWithoutRef<
  typeof SdkProgressIndicator
>;

/** 进度条填充指示器 */
export function ProgressIndicator({
  className,
  ...rest
}: ProgressIndicatorProps) {
  return (
    <SdkProgressIndicator
      {...rest}
      className={mergeClassName(styles.indicator, className)}
    />
  );
}

export type ProgressLabelProps = ComponentPropsWithoutRef<
  typeof SdkProgressLabel
>;

/** 进度条名称标签 */
export function ProgressLabel({ className, ...rest }: ProgressLabelProps) {
  return (
    <SdkProgressLabel
      {...rest}
      className={mergeClassName(styles.label, className)}
    />
  );
}

export type ProgressValueProps = ComponentPropsWithoutRef<
  typeof SdkProgressValue
>;

/** 进度条数值文本（默认展示百分比，如 64%） */
export function ProgressValue({ className, ...rest }: ProgressValueProps) {
  return (
    <SdkProgressValue
      {...rest}
      className={mergeClassName(styles.value, className)}
    />
  );
}

/** 加载指示器尺寸 */
export type SpinnerSize = "sm" | "md" | "lg";

const SPINNER_PX: Record<SpinnerSize, number> = {
  sm: 14,
  md: 18,
  lg: 24,
};

export type SpinnerProps = ComponentPropsWithoutRef<"span"> & {
  /** 图标直径规格，默认 md（18px） */
  size?: SpinnerSize;
  /** 屏幕阅读器播报标签，默认 "加载中" */
  label?: string;
};

/** 轻量级环形加载指示器（纯 SVG + CSS 旋转，自动尊重减弱动效偏好） */
export function Spinner({
  size = "md",
  label = "加载中",
  className,
  ...rest
}: SpinnerProps) {
  const px = SPINNER_PX[size];
  return (
    <span
      {...rest}
      role="status"
      aria-label={label}
      className={cx(styles.spinner, className)}
    >
      <SpinnerIcon size={px} trackOpacity={0.2} />
    </span>
  );
}

export {
  Skeleton,
  SkeletonGroup,
  type SkeletonGroupProps,
  type SkeletonProps,
  type SkeletonShape,
  type SkeletonVariant,
} from "../skeleton";

export interface CircularProgressProps extends ComponentPropsWithoutRef<"span"> {
  /** 当前进度值（0 ~ max） */
  value: number;
  /** 最大值，默认 100 */
  max?: number;
  /** 圆环直径（px），默认 32 */
  size?: number;
  /** 描边粗细（px），默认 3 */
  strokeWidth?: number;
  /** 语义色调，默认 brand */
  tone?: ProgressTone;
  /** 是否在圆环中央显示百分比数字 */
  showValue?: boolean;
  /** 无障碍名称 */
  label?: string;
}

/**
 * macOS 27 环形确定进度指示器（Circular - Determinate）。
 */
export function CircularProgress({
  value,
  max = 100,
  size = 32,
  strokeWidth = 3,
  tone = "brand",
  showValue = false,
  label = "进度",
  className,
  ...rest
}: CircularProgressProps) {
  const clamped = Math.max(0, Math.min(max, value));
  const pct = max > 0 ? clamped / max : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct);

  return (
    <span
      {...rest}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.round(clamped)}
      className={cx(styles.circular, TONE_CLASS[tone], className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className={styles.circularTrack}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={styles.circularArc}
        />
      </svg>
      {showValue && (
        <span className={styles.circularLabel}>{Math.round(pct * 100)}%</span>
      )}
    </span>
  );
}

export interface LoadingOverlayProps extends ComponentPropsWithoutRef<"div"> {
  /** 是否显示局部加载遮罩 */
  visible: boolean;
  /** 可选加载提示文案 */
  label?: ReactNode;
  /** 加载图标尺寸，默认 md */
  spinnerSize?: SpinnerSize;
  /** 外层圆角是否继承父容器，默认 true */
  inheritRadius?: boolean;
}

/**
 * Apple HIG 状态 · 局部非阻断加载遮罩（零 WebGL）。
 * 放置于 `position: relative` 容器内，局部覆盖加载中的卡片、表格或表单区块，避免全屏阻塞用户其他操作。
 */
export function LoadingOverlay({
  visible,
  label,
  spinnerSize = "md",
  inheritRadius = true,
  className,
  ...rest
}: LoadingOverlayProps) {
  if (!visible) return null;

  return (
    <div
      {...rest}
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cx(
        styles.loadingOverlay,
        inheritRadius && styles.loadingOverlayInheritRadius,
        className,
      )}
    >
      <div className={styles.loadingOverlayInner}>
        <Spinner
          size={spinnerSize}
          label={typeof label === "string" ? label : "加载中"}
        />
        {label != null && (
          <span className={styles.loadingOverlayLabel}>{label}</span>
        )}
      </div>
    </div>
  );
}
