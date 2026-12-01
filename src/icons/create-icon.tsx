import type { FC, ReactNode, SVGProps } from "react";

/**
 * `@lec-space/ui/icons` 通用矢量图标属性。
 *
 * 遵循 Apple HIG / SF Symbols 光学对齐规范：
 * - 统一采用 24×24 视图框与 `currentColor` 着色；
 * - 未传 `aria-label` 时自动设置 `aria-hidden="true"`，避免装饰图标干扰屏幕阅读器；
 * - 显式传入 `aria-label` 时自动声明 `role="img"`。
 */
export interface IconProps extends SVGProps<SVGSVGElement> {
  /** 图标宽高尺寸（对齐 14 / 16 / 18 / 20 / 24px 阶梯），默认 16 */
  size?: number | string;
  /** 线条描边宽度（基于 24×24 视图框），默认 1.75 */
  strokeWidth?: number | string;
}

export interface CreateIconOptions {
  /** 是否为实心填充型图标（如 Play / Pause / Dot），默认 false */
  filled?: boolean;
  /** 默认描边粗细，默认 1.75 */
  defaultStrokeWidth?: number;
}

/**
 * 创建统一光学契约的轻量矢量图标组件（零运行时样式依赖、完全支持 Tree-shaking）。
 */
export function createIcon(
  displayName: string,
  content: ReactNode,
  options?: CreateIconOptions,
): FC<IconProps> {
  const isFilled = options?.filled ?? false;
  const defaultStroke = options?.defaultStrokeWidth ?? 1.75;

  function Icon({
    size = 16,
    width,
    height,
    strokeWidth = defaultStroke,
    fill,
    stroke,
    role,
    "aria-label": ariaLabel,
    "aria-hidden": ariaHidden,
    ...rest
  }: IconProps) {
    const hasLabel = Boolean(ariaLabel);

    return (
      <svg
        width={width ?? size}
        height={height ?? size}
        viewBox="0 0 24 24"
        fill={fill ?? (isFilled ? "currentColor" : "none")}
        stroke={stroke ?? (isFilled ? "none" : "currentColor")}
        strokeWidth={isFilled ? undefined : strokeWidth}
        strokeLinecap={isFilled ? undefined : "round"}
        strokeLinejoin={isFilled ? undefined : "round"}
        role={role ?? (hasLabel ? "img" : undefined)}
        aria-label={ariaLabel}
        aria-hidden={hasLabel ? undefined : (ariaHidden ?? true)}
        {...rest}
      >
        {content}
      </svg>
    );
  }

  Icon.displayName = displayName;
  return Icon;
}
