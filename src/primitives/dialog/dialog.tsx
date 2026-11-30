import {
  Dialog as SdkDialog,
  DialogBackdrop as SdkDialogBackdrop,
  DialogClose as SdkDialogClose,
  DialogContent as SdkDialogContent,
  DialogDescription as SdkDialogDescription,
  DialogShortcut as SdkDialogShortcut,
  DialogTitle as SdkDialogTitle,
  DialogTrigger as SdkDialogTrigger,
} from "@ui-sdk/react/dialog";
import type { ComponentPropsWithoutRef } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./dialog.module.scss";

/** 对话框宽度规格 */
export type DialogSize = "sm" | "md" | "lg";

export type DialogProps = ComponentPropsWithoutRef<typeof SdkDialog>;

/**
 * 基础无玻璃模态对话框（原生 Top Layer + @ui-sdk/react/dialog）。
 * 自动处理焦点陷阱、Esc 关闭、外部点击关闭及滚动锁定。
 */
export function Dialog(props: DialogProps) {
  return <SdkDialog {...props} />;
}

export type DialogTriggerProps = ComponentPropsWithoutRef<
  typeof SdkDialogTrigger
>;

/** 打开对话框的触发器；传入 `render` 可直接复用 `<GlassButton>` 等自定义按钮 */
export function DialogTrigger({
  className,
  render,
  ...rest
}: DialogTriggerProps) {
  return (
    <SdkDialogTrigger
      {...rest}
      render={render}
      className={mergeClassName(!render && styles.trigger, className)}
    />
  );
}

export type DialogBackdropProps = ComponentPropsWithoutRef<
  typeof SdkDialogBackdrop
>;

/** 对话框背景遮罩层（带柔和渐入渐出动画） */
export function DialogBackdrop({ className, ...rest }: DialogBackdropProps) {
  return (
    <SdkDialogBackdrop
      {...rest}
      className={mergeClassName(styles.backdrop, className)}
    />
  );
}

export type DialogContentProps = ComponentPropsWithoutRef<
  typeof SdkDialogContent
> & {
  /** 对话框宽度档位，默认 md */
  size?: DialogSize;
};

/** 对话框主体容器（纯净高对比表面，无 WebGL 开销） */
export function DialogContent({
  size = "md",
  className,
  ...rest
}: DialogContentProps) {
  return (
    <SdkDialogContent
      {...rest}
      className={mergeClassName(cx(styles.content, styles[size]), className)}
    />
  );
}

export type DialogHeaderProps = ComponentPropsWithoutRef<"div">;

/** 对话框头部排布区域，包含标题与说明文字 */
export function DialogHeader({ className, ...rest }: DialogHeaderProps) {
  return <div {...rest} className={cx(styles.header, className)} />;
}

export type DialogTitleProps = ComponentPropsWithoutRef<typeof SdkDialogTitle>;

/** 对话框标题（自动绑定 aria-labelledby） */
export function DialogTitle({ className, ...rest }: DialogTitleProps) {
  return (
    <SdkDialogTitle
      {...rest}
      className={mergeClassName(styles.title, className)}
    />
  );
}

export type DialogDescriptionProps = ComponentPropsWithoutRef<
  typeof SdkDialogDescription
>;

/** 对话框说明文案（自动绑定 aria-describedby） */
export function DialogDescription({
  className,
  ...rest
}: DialogDescriptionProps) {
  return (
    <SdkDialogDescription
      {...rest}
      className={mergeClassName(styles.description, className)}
    />
  );
}

export type DialogFooterProps = ComponentPropsWithoutRef<"div">;

/** 对话框底部操作区（默认右对齐） */
export function DialogFooter({ className, ...rest }: DialogFooterProps) {
  return <div {...rest} className={cx(styles.footer, className)} />;
}

/** 关闭按钮外观变体 */
export type DialogCloseVariant = "secondary" | "primary" | "ghost" | "icon";

export type DialogCloseProps = ComponentPropsWithoutRef<typeof SdkDialogClose> & {
  /** 按钮外观风格；未传 render 时默认 secondary */
  variant?: DialogCloseVariant;
};

/**
 * 关闭对话框按钮。
 * 支持 `action` 异步回调：返回 Promise 时自动维持开启并进入 pending 状态直至完成。
 */
export function DialogClose({
  variant = "secondary",
  className,
  render,
  children,
  ...rest
}: DialogCloseProps) {
  const variantClass =
    variant === "primary"
      ? styles.closePrimary
      : variant === "ghost"
        ? styles.closeGhost
        : variant === "icon"
          ? styles.closeIcon
          : undefined;

  return (
    <SdkDialogClose
      {...rest}
      render={render}
      className={mergeClassName(
        cx(!render && styles.close, !render && variantClass),
        className,
      )}
    >
      {children ??
        (variant === "icon" ? (
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 3.5l8 8M11.5 3.5l-8 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        ) : null)}
    </SdkDialogClose>
  );
}

export type DialogShortcutProps = ComponentPropsWithoutRef<
  typeof SdkDialogShortcut
>;

/** 触发器内快捷键提示 */
export function DialogShortcut({ className, ...rest }: DialogShortcutProps) {
  return (
    <SdkDialogShortcut
      {...rest}
      className={mergeClassName(styles.shortcut, className)}
    />
  );
}

export { createDialogController } from "@ui-sdk/react/dialog";
