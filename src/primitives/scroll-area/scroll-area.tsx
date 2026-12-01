import {
  ScrollArea as SdkScrollArea,
  ScrollAreaContent as SdkScrollAreaContent,
  ScrollAreaCorner as SdkScrollAreaCorner,
  ScrollAreaScrollbar as SdkScrollAreaScrollbar,
  ScrollAreaThumb as SdkScrollAreaThumb,
  ScrollAreaViewport as SdkScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./scroll-area.module.scss";

/** 滚动条显示轴向 */
export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export type ScrollAreaProps = Omit<
  ComponentPropsWithoutRef<typeof SdkScrollArea>,
  "children"
> & {
  /** 可滚动内容 */
  children?: ReactNode;
  /** 启用的悬浮滚动条轴向，默认 vertical */
  orientation?: ScrollAreaOrientation;
  /** 是否附带 macOS 卡片外框圆角，默认 false */
  bordered?: boolean;
  /** 是否在上下溢出边缘启用 macOS Scroll Edge 羽化渐隐遮罩，默认 false */
  scrollEdge?: boolean;
  /** 视口容器自定义类名 */
  viewportClassName?: string;
};

/**
 * Apple HIG 布局与多任务 · 仿 macOS 悬浮细滚动条容器（基于 @ui-sdk/react/scroll-area，零 WebGL）。
 * 隐藏厚重系统原生滚动条而不牺牲滚轮/触控板/键盘/页内查找体验，支持悬停浮现与可选边缘羽化。
 */
export function ScrollArea({
  children,
  orientation = "vertical",
  bordered = false,
  scrollEdge = false,
  viewportClassName,
  className,
  ...rest
}: ScrollAreaProps) {
  const showVertical = orientation === "vertical" || orientation === "both";
  const showHorizontal = orientation === "horizontal" || orientation === "both";

  return (
    <SdkScrollArea
      {...rest}
      className={mergeClassName(
        cx(styles.root, bordered && styles.bordered),
        className,
      )}
    >
      <SdkScrollAreaViewport
        className={mergeClassName(
          cx(styles.viewport, scrollEdge && styles.scrollEdge),
          viewportClassName,
        )}
      >
        <SdkScrollAreaContent className={styles.content}>
          {children}
        </SdkScrollAreaContent>
      </SdkScrollAreaViewport>
      {showVertical && (
        <SdkScrollAreaScrollbar
          orientation="vertical"
          className={styles.scrollbar}
        >
          <SdkScrollAreaThumb className={styles.thumb} />
        </SdkScrollAreaScrollbar>
      )}
      {showHorizontal && (
        <SdkScrollAreaScrollbar
          orientation="horizontal"
          className={styles.scrollbar}
        >
          <SdkScrollAreaThumb className={styles.thumb} />
        </SdkScrollAreaScrollbar>
      )}
      {orientation === "both" && (
        <SdkScrollAreaCorner className={styles.corner} />
      )}
    </SdkScrollArea>
  );
}
