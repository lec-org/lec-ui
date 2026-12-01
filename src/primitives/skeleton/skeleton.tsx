import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./skeleton.module.scss";

/** 骨架占位形态：矩形块 / 单行或多行文本 / 圆形头像 */
export type SkeletonVariant = "rect" | "text" | "circle";

/** 兼容旧版 `@lec-space/ui/progress` 的 `SkeletonShape` 类型别名 */
export type SkeletonShape = SkeletonVariant;

export type SkeletonProps = Omit<ComponentPropsWithoutRef<"span">, "children"> & {
  /** 占位形态，默认 rect */
  variant?: SkeletonVariant;
  /** `variant` 的兼容别名（平滑兼容从 `@lec-space/ui/progress` 迁移的调用方） */
  shape?: SkeletonShape;
  /** 显式宽度（数值默认按 px 处理） */
  width?: number | string;
  /** 显式高度（数值默认按 px 处理） */
  height?: number | string;
  /** 自定义圆角（覆盖默认形态圆角） */
  radius?: number | string;
  /** 当 variant="text" 时自动渲染的文本行数，末行按 68% 宽自然收尾，默认 1 */
  lines?: number;
  /** 是否开启柔和扫光动效（prefers-reduced-motion 下自动关闭），默认 true */
  animated?: boolean;
};

function toCssSize(value: number | string | undefined): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === "number" ? `${value}px` : value;
}

/**
 * Apple HIG 加载模式 · 结构化骨架占位原语（零 WebGL）。
 * 用于在数据加载期间立即呈现内容轮廓，避免长时间白屏与布局抖动（CLS）。
 */
export function Skeleton({
  variant,
  shape,
  width,
  height,
  radius,
  lines = 1,
  animated = true,
  className,
  style,
  ...rest
}: SkeletonProps) {
  const resolvedVariant: SkeletonVariant = variant ?? shape ?? "rect";
  const baseStyle: CSSProperties = {
    width: toCssSize(width),
    height: toCssSize(height),
    borderRadius: toCssSize(radius),
    ...style,
  };

  if (resolvedVariant === "text" && lines > 1) {
    return (
      <span
        {...rest}
        aria-hidden="true"
        className={cx(styles.lines, className)}
        style={width !== undefined ? { width: toCssSize(width), ...style } : style}
      >
        {Array.from({ length: lines }, (_, index) => {
          const isLast = index === lines - 1;
          return (
            <span
              key={index}
              className={cx(
                styles.root,
                styles.text,
                animated && styles.animated,
                isLast && styles.lineLast,
              )}
              style={{
                height: toCssSize(height),
                borderRadius: toCssSize(radius),
              }}
            />
          );
        })}
      </span>
    );
  }

  return (
    <span
      {...rest}
      aria-hidden="true"
      className={cx(
        styles.root,
        styles[resolvedVariant],
        animated && styles.animated,
        className,
      )}
      style={baseStyle}
    />
  );
}

export type SkeletonGroupProps = ComponentPropsWithoutRef<"div"> & {
  /** 是否处于加载占位态；为 false 时直接渲染 children 真实内容，默认 true */
  loading?: boolean;
  /** 加载中时渲染的骨架内容；不传则由调用方在 children 自行排布 Skeleton */
  fallback?: ReactNode;
  /** 屏幕阅读器播报的加载提示文案，默认「正在加载内容」 */
  label?: string;
};

/**
 * 骨架屏语义容器：统一向屏幕阅读器声明 `aria-busy` 与礼貌状态播报，
 * 避免多个 Skeleton 占位块各自发声或被忽略；同时支持 `loading` 一键切换真实内容。
 */
export function SkeletonGroup({
  loading = true,
  fallback,
  label = "正在加载内容",
  className,
  children,
  ...rest
}: SkeletonGroupProps) {
  if (!loading) {
    return <>{children}</>;
  }

  return (
    <div
      {...rest}
      aria-busy="true"
      className={cx(styles.group, className)}
    >
      <span role="status" aria-live="polite" className={styles.srOnly}>
        {label}
      </span>
      {fallback ?? children}
    </div>
  );
}
