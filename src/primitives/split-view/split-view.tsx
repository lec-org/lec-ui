import {
  Resizable as SdkResizable,
  ResizableHandle as SdkResizableHandle,
  ResizablePanel as SdkResizablePanel,
} from "@ui-sdk/react/resizable";
import type { ComponentPropsWithoutRef } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./split-view.module.scss";

export type SplitViewProps = ComponentPropsWithoutRef<typeof SdkResizable> & {
  /** 是否附带 macOS 卡片外框与圆角，默认 false（铺满容器时保持无外框） */
  bordered?: boolean;
};

/**
 * Apple HIG 多任务分屏 · 可拖拽调节多栏容器（基于 @ui-sdk/react/resizable，零 WebGL）。
 * 拖拽期间通过 `--resizable-panel-size` 逐帧直写 CSS 变量零重渲染，支持水平/垂直分栏、键盘微调与双击复位。
 */
export function SplitView({
  bordered = false,
  className,
  ...rest
}: SplitViewProps) {
  return (
    <SdkResizable
      {...rest}
      className={mergeClassName(
        cx(styles.root, bordered && styles.bordered),
        className,
      )}
    />
  );
}

export type SplitPaneProps = ComponentPropsWithoutRef<typeof SdkResizablePanel>;

/** 分屏中的独立可滚动面板（支持 `defaultSize`、`minSize`、`maxSize` 与 `collapsible`） */
export function SplitPane({ className, ...rest }: SplitPaneProps) {
  return (
    <SdkResizablePanel
      {...rest}
      className={mergeClassName(styles.pane, className)}
    />
  );
}

export type SplitHandleProps = ComponentPropsWithoutRef<
  typeof SdkResizableHandle
>;

/** 1px 发丝线 + 9px 隐形热区的拖拽分隔手柄（悬停/拖拽/键盘聚焦清晰高亮） */
export function SplitHandle({
  className,
  "aria-label": ariaLabel = "调整分栏尺寸",
  ...rest
}: SplitHandleProps) {
  return (
    <SdkResizableHandle
      aria-label={ariaLabel}
      {...rest}
      className={mergeClassName(styles.handle, className)}
    />
  );
}
