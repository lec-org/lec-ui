import {
  Toast as SdkToast,
  ToastAction as SdkToastAction,
  ToastClose as SdkToastClose,
  ToastDescription as SdkToastDescription,
  ToastRegion as SdkToastRegion,
  ToastTitle as SdkToastTitle,
  type ToastData,
  type ToastItem,
  type ToastType,
} from "@ui-sdk/react/toast";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { mergeClassName } from "../../utils/cx";
import styles from "./toast.module.scss";

function ToastStatusIcon({ type }: { type?: ToastType }) {
  if (!type || type === "default") return null;
  if (type === "success") {
    return (
      <span className={styles.icon} aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5.2 8.2l1.9 1.9 3.8-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }
  if (type === "error") {
    return (
      <span className={styles.icon} aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5.8 5.8l4.4 4.4M10.2 5.8l-4.4 4.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
  if (type === "warning") {
    return (
      <span className={styles.icon} aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 2.4L14 13H2L8 2.4z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 6.4v3M8 11.2v.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
  if (type === "info") {
    return (
      <span className={styles.icon} aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M8 7.2v3.6M8 5.2v.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
  if (type === "loading") {
    return (
      <span className={styles.icon} aria-hidden="true">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={styles.spinner}
        >
          <circle
            cx="8"
            cy="8"
            r="6"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.75"
          />
          <path
            d="M14 8a6 6 0 0 0-6-6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
  return null;
}

export type ToastRegionProps = ComponentPropsWithoutRef<typeof SdkToastRegion>;

/**
 * 全局轻提示挂载区域（置于应用根节点即可，支持多条叠放、悬浮展开与滑动关闭）。
 * 配合 `toast("已保存")` / `toast.success(...)` / `toast.error(...)` / `toast.promise(...)` 使用。
 */
export function ToastRegion({
  className,
  children,
  side = "bottom",
  align = "end",
  ...rest
}: ToastRegionProps) {
  return (
    <SdkToastRegion
      {...rest}
      side={side}
      align={align}
      className={mergeClassName(styles.region, className)}
    >
      {children ??
        ((data: ToastData<ReactNode>, _item: ToastItem<ReactNode>) => (
          <Toast>
            <ToastStatusIcon type={data.type} />
            <div className={styles.body}>
              {data.title != null && <ToastTitle />}
              {data.description != null && <ToastDescription />}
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
    </SdkToastRegion>
  );
}

export type ToastProps = ComponentPropsWithoutRef<typeof SdkToast>;

/** 单条通知卡片容器 */
export function Toast({ className, ...rest }: ToastProps) {
  return (
    <SdkToast {...rest} className={mergeClassName(styles.toast, className)} />
  );
}

export type ToastTitleProps = ComponentPropsWithoutRef<typeof SdkToastTitle>;

/** 通知标题 */
export function ToastTitle({ className, ...rest }: ToastTitleProps) {
  return (
    <SdkToastTitle
      {...rest}
      className={mergeClassName(styles.title, className)}
    />
  );
}

export type ToastDescriptionProps = ComponentPropsWithoutRef<
  typeof SdkToastDescription
>;

/** 通知辅助说明 */
export function ToastDescription({
  className,
  ...rest
}: ToastDescriptionProps) {
  return (
    <SdkToastDescription
      {...rest}
      className={mergeClassName(styles.description, className)}
    />
  );
}

export type ToastActionProps = ComponentPropsWithoutRef<typeof SdkToastAction>;

/** 通知内操作按钮（如“撤销”） */
export function ToastAction({ className, ...rest }: ToastActionProps) {
  return (
    <SdkToastAction
      {...rest}
      className={mergeClassName(styles.action, className)}
    />
  );
}

export type ToastCloseProps = ComponentPropsWithoutRef<typeof SdkToastClose>;

/** 通知关闭按钮 */
export function ToastClose({ className, children, ...rest }: ToastCloseProps) {
  return (
    <SdkToastClose
      {...rest}
      className={mergeClassName(styles.close, className)}
    >
      {children ?? (
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.25 3.25l6.5 6.5M9.75 3.25l-6.5 6.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </SdkToastClose>
  );
}

export { createToaster, toast } from "@ui-sdk/react/toast";
export type {
  ToastActionData,
  ToastData,
  Toaster,
  ToastItem,
  ToastOptions,
  ToastType,
} from "@ui-sdk/react/toast";
