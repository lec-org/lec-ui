"use client";

import type { ReactNode } from "react";
import { GlassLayer, type GlassOptics } from "../../engine/glass-layer";
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastRegion,
  ToastTitle,
  type ToastData,
  type ToastItem,
  type ToastRegionProps,
} from "../../primitives/toast";
import { cx } from "../../utils/cx";
import styles from "./glass-toast.module.scss";

export interface GlassToastRegionProps extends ToastRegionProps {
  /** 磨砂模糊半径（px），默认 5 */
  blur?: number;
  /** 着霜不透明度（0–1），默认 0.74 */
  tint?: number;
  /** 光学细调参数 */
  optics?: GlassOptics;
}

/**
 * 液态玻璃全局轻通知区域（对标 macOS 27 `Liquid Glass - Notification`）。
 *
 * 默认停靠在 **顶部居中**（`side="top" align="center"`），天然避开 Electron 窗口左上的 macOS 红绿灯与右上的 Windows 窗口控制按钮；
 * 同时支持 `side="top" | "bottom"` × `align="start" | "center" | "end"` 全部 6 个位置。
 */
export function GlassToastRegion({
  side = "top",
  align = "center",
  blur = 5,
  tint = 0.76,
  optics,
  children,
  ...rest
}: GlassToastRegionProps) {
  return (
    <ToastRegion side={side} align={align} {...rest}>
      {children ??
        ((data: ToastData<ReactNode>, _item: ToastItem<ReactNode>) => (
          <Toast data-glass-host="" className={styles.glassToast}>
            <GlassLayer
              material="clear"
              blur={blur}
              tint={tint}
              swell={false}
              optics={optics}
            />
            {data.type && data.type !== "default" && (
              <span
                aria-hidden="true"
                className={cx(
                  styles.dot,
                  data.type === "success" && styles.dotSuccess,
                  data.type === "warning" && styles.dotWarning,
                  data.type === "error" && styles.dotError,
                )}
              />
            )}
            <div className={styles.body}>
              {data.title != null && <ToastTitle className={styles.title} />}
              {data.description != null && (
                <ToastDescription className={styles.desc} />
              )}
            </div>
            <div className={styles.actions}>
              {data.action && <ToastAction />}
              {data.cancel ? (
                <ToastClose action={data.cancel.onCancel}>
                  {data.cancel.label}
                </ToastClose>
              ) : (
                <ToastClose aria-label="关闭通知" />
              )}
            </div>
          </Toast>
        ))}
    </ToastRegion>
  );
}

export { createToaster, toast } from "../../primitives/toast";
