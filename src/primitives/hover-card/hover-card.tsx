import {
  HoverCard as SdkHoverCard,
  HoverCardArrow as SdkHoverCardArrow,
  HoverCardContent as SdkHoverCardContent,
  HoverCardTrigger as SdkHoverCardTrigger,
  type HoverCardProps as SdkHoverCardProps,
} from "@ui-sdk/react/hover-card";
import type { ComponentPropsWithoutRef } from "react";
import { mergeClassName } from "../../utils/cx";
import styles from "./hover-card.module.scss";

export type HoverCardProps = SdkHoverCardProps;

/**
 * Apple HIG 呈现与轻预览 · 悬停预览卡（基于 @ui-sdk/react/hover-card，零 WebGL）。
 * 对标 macOS Quick Look / 链接与成员名片轻预览：指针停留或键盘聚焦时延迟浮现富媒体预览，
 * 与纯文本 `Tooltip` 严格分工。
 */
export function HoverCard(props: HoverCardProps) {
  return <SdkHoverCard {...props} />;
}

export type HoverCardTriggerProps = ComponentPropsWithoutRef<
  typeof SdkHoverCardTrigger
>;

/** 悬停预览触发元素（默认为 `<a>`，可通过 `render` 替换为自定义元素） */
export function HoverCardTrigger({
  className,
  ...rest
}: HoverCardTriggerProps) {
  return (
    <SdkHoverCardTrigger
      {...rest}
      className={mergeClassName(styles.trigger, className)}
    />
  );
}

export type HoverCardContentProps = ComponentPropsWithoutRef<
  typeof SdkHoverCardContent
>;

/** 悬停预览浮层卡片（按 `[data-side]` 原点锚定并 4px 方向浮现） */
export function HoverCardContent({
  sideOffset = 8,
  className,
  ...rest
}: HoverCardContentProps) {
  return (
    <SdkHoverCardContent
      sideOffset={sideOffset}
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export type HoverCardArrowProps = ComponentPropsWithoutRef<
  typeof SdkHoverCardArrow
>;

/** 可选指向触发器的小箭头 */
export function HoverCardArrow({ className, ...rest }: HoverCardArrowProps) {
  return (
    <SdkHoverCardArrow
      {...rest}
      className={mergeClassName(styles.arrow, className)}
    />
  );
}
