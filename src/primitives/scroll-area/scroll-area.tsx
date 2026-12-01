import {
  ScrollArea as SdkScrollArea,
  ScrollAreaContent as SdkScrollAreaContent,
  ScrollAreaCorner as SdkScrollAreaCorner,
  ScrollAreaScrollbar as SdkScrollAreaScrollbar,
  ScrollAreaThumb as SdkScrollAreaThumb,
  ScrollAreaViewport as SdkScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  ReactNode,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./scroll-area.module.scss";

/** 滚动条显示轴向 */
export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

function toCssLength(value?: number | string): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === "number" ? `${value}px` : value;
}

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
  /** 自适应高度模式：内容少时贴合自然高度，超出 maxHeight 才出现滚动条 */
  autosize?: boolean;
  /** 自适应最大高度（传入后自动开启 autosize） */
  maxHeight?: number | string;
  /** 自适应最大宽度（传入后自动开启 autosize） */
  maxWidth?: number | string;
  /** 视口容器自定义类名 */
  viewportClassName?: string;
};

/**
 * Apple HIG 布局与多任务 · 仿 macOS 悬浮细滚动条容器（基于 @ui-sdk/react/scroll-area，零 WebGL）。
 * 隐藏厚重系统原生滚动条而不牺牲滚轮/触控板/键盘/页内查找体验，支持悬停浮现、边缘羽化与 `autosize` 最大高度自适应。
 */
export function ScrollArea({
  children,
  orientation = "vertical",
  bordered = false,
  scrollEdge = false,
  autosize = false,
  maxHeight,
  maxWidth,
  viewportClassName,
  className,
  style,
  ...rest
}: ScrollAreaProps) {
  const showVertical = orientation === "vertical" || orientation === "both";
  const showHorizontal = orientation === "horizontal" || orientation === "both";
  const isAutosize = autosize || maxHeight !== undefined || maxWidth !== undefined;

  const sizeVars: CSSProperties | undefined = isAutosize
    ? ({
        ...(maxHeight !== undefined
          ? { "--lg-scroll-max-h": toCssLength(maxHeight) }
          : null),
        ...(maxWidth !== undefined
          ? { "--lg-scroll-max-w": toCssLength(maxWidth) }
          : null),
      } as CSSProperties)
    : undefined;

  const rootStyle: ScrollAreaProps["style"] =
    !sizeVars
      ? style
      : typeof style === "function"
        ? (state) => ({ ...sizeVars, ...style(state) })
        : { ...sizeVars, ...style };

  return (
    <SdkScrollArea
      {...rest}
      style={rootStyle}
      className={mergeClassName(
        cx(
          styles.root,
          bordered && styles.bordered,
          isAutosize && styles.autosize,
        ),
        className,
      )}
    >
      <SdkScrollAreaViewport
        className={mergeClassName(
          cx(
            styles.viewport,
            scrollEdge && styles.scrollEdge,
            isAutosize && styles.viewportAutosize,
          ),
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

export type ScrollAreaAutosizeProps = Omit<ScrollAreaProps, "autosize">;

/**
 * 自适应高度滚动容器快捷组件（预设 `autosize={true}`）。
 * 适用于下拉菜单、弹窗正文、评论列表等“内容少时贴合、超出 `maxHeight` 才滚动”的场景。
 */
export function ScrollAreaAutosize(props: ScrollAreaAutosizeProps) {
  return <ScrollArea {...props} autosize />;
}
