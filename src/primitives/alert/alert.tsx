import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
import { useEffect, useState, type ComponentPropsWithoutRef } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import { useOverlayRegistration } from "../provider";
import styles from "./alert.module.scss";

export type AlertProps = ComponentPropsWithoutRef<typeof AlertDialog>;

/**
 * macOS 27 居中紧凑确认弹窗（基于 `@ui-sdk/react/alert-dialog`）。
 * 与常规表单 `Dialog` 区分：点击遮罩不会误关闭，强制用户明确响应确认或取消动作；打开时自动向 UIProvider 注册浮层活跃数。
 */
export function Alert({
  open,
  defaultOpen,
  onOpenChange,
  onOpenChangeComplete,
  ...rest
}: AlertProps) {
  const [overlayActive, setOverlayActive] = useState(
    Boolean(open ?? defaultOpen),
  );
  useEffect(() => {
    if (open) setOverlayActive(true);
  }, [open]);
  useOverlayRegistration(Boolean(open || overlayActive));

  return (
    <AlertDialog
      {...rest}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next, details) => {
        if (next) setOverlayActive(true);
        onOpenChange?.(next, details);
      }}
      onOpenChangeComplete={(next) => {
        if (!next) setOverlayActive(false);
        onOpenChangeComplete?.(next);
      }}
    />
  );
}

export type AlertTriggerProps = ComponentPropsWithoutRef<
  typeof AlertDialogTrigger
>;

/** 触发 Alert 弹窗的按钮；传入 `render` 可直接复用任意按钮 */
export function AlertTrigger({
  className,
  render,
  ...rest
}: AlertTriggerProps) {
  return (
    <AlertDialogTrigger
      {...rest}
      render={render}
      className={mergeClassName(!render && styles.trigger, className)}
    />
  );
}

export type AlertBackdropProps = ComponentPropsWithoutRef<
  typeof AlertDialogBackdrop
>;

/** Alert 背景压暗遮罩 */
export function AlertBackdrop({ className, ...rest }: AlertBackdropProps) {
  return (
    <AlertDialogBackdrop data-glass-skip=""
      {...rest}
      className={mergeClassName(styles.backdrop, className)}
    />
  );
}

export type AlertContentProps = ComponentPropsWithoutRef<
  typeof AlertDialogContent
>;

/** macOS 27 居中紧凑卡片容器（最大宽 296px） */
export function AlertContent({ className, ...rest }: AlertContentProps) {
  return (
    <AlertDialogContent data-glass-skip=""
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export interface AlertIconProps extends ComponentPropsWithoutRef<"div"> {
  /** 图标容器语义色调 */
  tone?: "default" | "warning" | "danger";
}

/** Alert 顶部居中 48px 应用/警示图标位 */
export function AlertIcon({
  tone = "default",
  className,
  ...rest
}: AlertIconProps) {
  return (
    <div
      {...rest}
      aria-hidden="true"
      className={cx(
        styles.icon,
        tone === "danger" && styles.iconDanger,
        tone === "warning" && styles.iconWarning,
        className,
      )}
    />
  );
}

export type AlertTitleProps = ComponentPropsWithoutRef<typeof AlertDialogTitle>;

/** Alert 居中加粗标题 */
export function AlertTitle({ className, ...rest }: AlertTitleProps) {
  return (
    <AlertDialogTitle
      {...rest}
      className={mergeClassName(styles.title, className)}
    />
  );
}

export type AlertDescriptionProps = ComponentPropsWithoutRef<
  typeof AlertDialogDescription
>;

/** Alert 居中辅助说明 */
export function AlertDescription({
  className,
  ...rest
}: AlertDescriptionProps) {
  return (
    <AlertDialogDescription
      {...rest}
      className={mergeClassName(styles.description, className)}
    />
  );
}

export interface AlertActionsProps extends ComponentPropsWithoutRef<"div"> {
  /** 按钮排布：stacked（macOS 竖向满宽，默认）或 row（左右并排 Side-by-side） */
  layout?: "stacked" | "row";
}

/** Alert 底部动作按钮容器 */
export function AlertActions({
  layout = "stacked",
  className,
  ...rest
}: AlertActionsProps) {
  return (
    <div
      {...rest}
      className={cx(
        styles.actions,
        layout === "row" && styles.actionsRow,
        className,
      )}
    />
  );
}

export type AlertActionVariant = "secondary" | "primary" | "destructive";

export type AlertActionProps = ComponentPropsWithoutRef<
  typeof AlertDialogClose
> & {
  /** 动作按钮风格，默认 secondary */
  variant?: AlertActionVariant;
};

/** Alert 动作关闭按钮（支持异步 `action` Promise，未结束前保持开启防连点） */
export function AlertAction({
  variant = "secondary",
  className,
  ...rest
}: AlertActionProps) {
  return (
    <AlertDialogClose
      {...rest}
      className={mergeClassName(
        cx(
          styles.action,
          variant === "primary" && styles.actionPrimary,
          variant === "destructive" && styles.actionDestructive,
        ),
        className,
      )}
    />
  );
}

export {
  confirm,
  createAlertDialogController,
  createConfirm,
} from "@ui-sdk/react/alert-dialog";
