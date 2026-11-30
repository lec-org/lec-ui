import {
  Tooltip as SdkTooltip,
  TooltipArrow as SdkTooltipArrow,
  TooltipContent as SdkTooltipContent,
  TooltipShortcut as SdkTooltipShortcut,
  TooltipTrigger as SdkTooltipTrigger,
} from "@ui-sdk/react/tooltip";
import type { ComponentPropsWithoutRef } from "react";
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

export { createTooltipController } from "@ui-sdk/react/tooltip";
