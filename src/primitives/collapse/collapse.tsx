"use client";

import {
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type TransitionEvent,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./collapse.module.scss";

export interface CollapseProps extends ComponentPropsWithoutRef<"div"> {
  /** 是否展开显示内容 */
  open: boolean;
  /**
   * 收起后是否保留子 DOM（默认 true，确保平滑展开与内部状态不丢失；
   * 设为 false 时在收起动画结束后卸载子节点以节省开销）。
   */
  keepMounted?: boolean;
  /** 展开/收起过渡完成回调 */
  onOpenChangeComplete?: (open: boolean) => void;
}

/**
 * Apple HIG · 无框体纯状态驱动平滑折叠容器（零 WebGL，CSS Grid `0fr ↔ 1fr`）。
 *
 * 与自带触发行的 `Accordion` / `Disclosure` 互补：适用于由外部开关、按钮或表格行动作控制的
 * 条件表单区块、审计日志 JSON 明细与高级设置渐进披露；收起态自动加 `inert` 阻断不可见元素的 Tab 聚焦。
 */
export function Collapse({
  open,
  keepMounted = true,
  onOpenChangeComplete,
  onTransitionEnd,
  className,
  children,
  ...rest
}: CollapseProps) {
  const [rendered, setRendered] = useState(open || keepMounted);
  const [visualOpen, setVisualOpen] = useState(open);

  useEffect(() => {
    if (open) {
      setRendered(true);
      // 非保活模式下延迟一帧切 data-open，让 0fr -> 1fr 过渡完整播放
      if (!keepMounted) {
        const raf = requestAnimationFrame(() => setVisualOpen(true));
        return () => cancelAnimationFrame(raf);
      }
      setVisualOpen(true);
      return;
    }
    setVisualOpen(false);
    return undefined;
  }, [open, keepMounted]);

  const handleTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    onTransitionEnd?.(event);
    if (event.target !== event.currentTarget) return;
    if (
      event.propertyName !== "grid-template-rows" &&
      event.propertyName !== "opacity"
    ) {
      return;
    }
    if (!open && !keepMounted) {
      setRendered(false);
    }
    onOpenChangeComplete?.(open);
  };

  return (
    <div
      {...rest}
      data-open={visualOpen ? "" : undefined}
      aria-hidden={!open || undefined}
      inert={!open ? true : undefined}
      onTransitionEnd={handleTransitionEnd}
      className={cx(styles.collapse, className)}
    >
      <div className={styles.inner}>{rendered ? children : null}</div>
    </div>
  );
}

export default Collapse;
