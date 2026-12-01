import {
  Tooltip as SdkTooltip,
  TooltipArrow as SdkTooltipArrow,
  TooltipContent as SdkTooltipContent,
  TooltipShortcut as SdkTooltipShortcut,
  TooltipTrigger as SdkTooltipTrigger,
} from "@ui-sdk/react/tooltip";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./tooltip.module.scss";

export type TooltipProps = ComponentPropsWithoutRef<typeof SdkTooltip>;

/**
 * 基础无玻璃文字提示（纯 CSS Modules + @ui-sdk/react/tooltip）。
 * 支持悬浮/键盘聚焦触发、分组快速切换（无重复延迟）与视口碰撞自动翻转。
 */
export function Tooltip(props: TooltipProps) {
  return <SdkTooltip {...props} />;
}

export type TooltipTriggerProps = ComponentPropsWithoutRef<
  typeof SdkTooltipTrigger
>;

/** 触发文字提示的锚点元素 */
export function TooltipTrigger(props: TooltipTriggerProps) {
  return <SdkTooltipTrigger {...props} />;
}

/** 提示气泡色彩风格：contrast（高对比反色，默认）或 surface（浅底描边） */
export type TooltipTone = "contrast" | "surface";

export type TooltipContentProps = ComponentPropsWithoutRef<
  typeof SdkTooltipContent
> & {
  /** 气泡外观风格，默认 contrast */
  tone?: TooltipTone;
};

/** 文字提示气泡主体 */
export function TooltipContent({
  tone = "contrast",
  sideOffset = 6,
  className,
  ...rest
}: TooltipContentProps) {
  return (
    <SdkTooltipContent
      {...rest}
      sideOffset={sideOffset}
      className={mergeClassName(
        cx(styles.content, tone === "surface" && styles.surface),
        className,
      )}
    />
  );
}

export type TooltipArrowProps = ComponentPropsWithoutRef<
  typeof SdkTooltipArrow
>;

/** 提示气泡指向箭头 */
export function TooltipArrow({ className, ...rest }: TooltipArrowProps) {
  return (
    <SdkTooltipArrow
      {...rest}
      className={mergeClassName(styles.arrow, className)}
    />
  );
}

export type TooltipShortcutProps = ComponentPropsWithoutRef<
  typeof SdkTooltipShortcut
>;

/** 提示气泡内的平台自适应快捷键徽标（例如 ⌘S / Ctrl+S） */
export function TooltipShortcut({ className, ...rest }: TooltipShortcutProps) {
  return (
    <SdkTooltipShortcut
      {...rest}
      className={mergeClassName(styles.shortcut, className)}
    />
  );
}

export interface OverflowTooltipProps
  extends Omit<ComponentPropsWithoutRef<"span">, "children"> {
  /** 需要展示的文本或行内内容 */
  children: ReactNode;
  /** 自定义气泡提示内容（缺省直接复用 children） */
  label?: ReactNode;
  /** 最大展示行数，默认 1（单行省略）；大于 1 时启用多行 line-clamp */
  lines?: number;
  /** 气泡展开方位，默认 top */
  side?: TooltipContentProps["side"];
  /** 气泡外观风格，默认 contrast */
  tone?: TooltipTone;
}

/**
 * Apple HIG 截断兜底 · 溢出自适应文字提示（零 WebGL）。
 * 自动检测文本是否真实发生横向/纵向溢出截断，仅在内容被截断时才激活 Tooltip 提示，避免未截断文本弹出冗余气泡。
 */
export function OverflowTooltip({
  children,
  label,
  lines = 1,
  side = "top",
  tone = "contrast",
  className,
  style,
  ...rest
}: OverflowTooltipProps) {
  const elRef = useRef<HTMLSpanElement | null>(null);
  const [overflowing, setOverflowing] = useState(false);

  const measure = useCallback(() => {
    const el = elRef.current;
    if (!el) return;
    const isOverflow =
      lines > 1
        ? el.scrollHeight > el.clientHeight + 1
        : el.scrollWidth > el.clientWidth + 1;
    setOverflowing(isOverflow);
  }, [lines]);

  useEffect(() => {
    measure();
    const el = elRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure, children]);

  const clampStyle: CSSProperties | undefined =
    lines > 1
      ? ({ "--lg-overflow-lines": lines, ...style } as CSSProperties)
      : style;

  const textNode = (
    <span
      {...rest}
      ref={elRef}
      tabIndex={overflowing ? 0 : undefined}
      onMouseEnter={(e) => {
        measure();
        rest.onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        measure();
        rest.onFocus?.(e);
      }}
      style={clampStyle}
      className={cx(
        styles.overflowText,
        lines > 1 ? styles.overflowClamp : styles.overflowSingle,
        className,
      )}
    >
      {children}
    </span>
  );

  if (!overflowing) return textNode;

  return (
    <Tooltip>
      <TooltipTrigger render={textNode} />
      <TooltipContent side={side} tone={tone}>
        {label ?? children}
      </TooltipContent>
    </Tooltip>
  );
}

export { createTooltipController } from "@ui-sdk/react/tooltip";
