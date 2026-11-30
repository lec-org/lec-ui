import {
  Progress as SdkProgress,
  ProgressIndicator as SdkProgressIndicator,
  ProgressLabel as SdkProgressLabel,
  ProgressTrack as SdkProgressTrack,
  ProgressValue as SdkProgressValue,
} from "@ui-sdk/react/progress";
import type { ComponentPropsWithoutRef, CSSProperties } from "react";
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
      <svg width={px} height={px} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle
          cx="10"
          cy="10"
          r="7.5"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="2"
        />
        <path
          d="M17.5 10A7.5 7.5 0 0 0 10 2.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/** 骨架屏形状 */
export type SkeletonShape = "rect" | "text" | "circle";

export type SkeletonProps = ComponentPropsWithoutRef<"span"> & {
  /** 占位形状：rect（矩形，默认）、text（单行文本）、circle（圆形） */
  shape?: SkeletonShape;
  /** 快捷宽度（数字默认按 px） */
  width?: number | string;
  /** 快捷高度（数字默认按 px） */
  height?: number | string;
};

/** 内容加载骨架屏占位块 */
export function Skeleton({
  shape = "rect",
  width,
  height,
  style,
  className,
  ...rest
}: SkeletonProps) {
  const mergedStyle: CSSProperties = {
    width,
    height,
    ...style,
  };
  return (
    <span
      {...rest}
      aria-hidden="true"
      style={mergedStyle}
      className={cx(
        styles.skeleton,
        shape === "text" && styles.skeletonText,
        shape === "circle" && styles.skeletonCircle,
        className,
      )}
    />
  );
}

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
