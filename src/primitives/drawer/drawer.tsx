import { XIcon } from "../../icons";
import {
  Drawer as SdkDrawer,
  DrawerBackdrop as SdkDrawerBackdrop,
  DrawerClose as SdkDrawerClose,
  DrawerContent as SdkDrawerContent,
  DrawerDescription as SdkDrawerDescription,
  DrawerHandle as SdkDrawerHandle,
  DrawerOutlet as SdkDrawerOutlet,
  DrawerShortcut as SdkDrawerShortcut,
  DrawerTitle as SdkDrawerTitle,
  DrawerTrigger as SdkDrawerTrigger,
} from "@ui-sdk/react/drawer";
import { useEffect, useState, type ComponentPropsWithoutRef } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import { useOverlayRegistration } from "../provider";
import styles from "./drawer.module.scss";

export type DrawerProps = ComponentPropsWithoutRef<typeof SdkDrawer>;

/**
 * 基础无玻璃边缘抽屉（基于 @ui-sdk/react/drawer）。
 * 支持 `side="bottom" | "top" | "left" | "right"` 与跟手拖拽关闭及吸附点（snapPoints），打开时自动向 UIProvider 注册浮层活跃数。
 */
export function Drawer({
  open,
  defaultOpen,
  onOpenChange,
  onOpenChangeComplete,
  ...rest
}: DrawerProps) {
  const [overlayActive, setOverlayActive] = useState(
    Boolean(open ?? defaultOpen),
  );
  useEffect(() => {
    if (open) setOverlayActive(true);
  }, [open]);
  useOverlayRegistration(Boolean(open || overlayActive));

  return (
    <SdkDrawer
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

export type DrawerTriggerProps = ComponentPropsWithoutRef<
  typeof SdkDrawerTrigger
>;

/** 打开抽屉的触发器；传入 `render` 可复用 `<GlassButton>` 等自定义按钮 */
export function DrawerTrigger({
  className,
  render,
  ...rest
}: DrawerTriggerProps) {
  return (
    <SdkDrawerTrigger
      {...rest}
      render={render}
      className={mergeClassName(!render && styles.trigger, className)}
    />
  );
}

export type DrawerBackdropProps = ComponentPropsWithoutRef<
  typeof SdkDrawerBackdrop
>;

/** 抽屉背景遮罩，透明度随拖拽进度实时联动 */
export function DrawerBackdrop({ className, ...rest }: DrawerBackdropProps) {
  return (
    <SdkDrawerBackdrop data-glass-skip=""
      {...rest}
      className={mergeClassName(styles.backdrop, className)}
    />
  );
}

export type DrawerContentProps = ComponentPropsWithoutRef<
  typeof SdkDrawerContent
>;

/** 抽屉面板容器 */
export function DrawerContent({ className, ...rest }: DrawerContentProps) {
  return (
    <SdkDrawerContent data-glass-skip=""
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export type DrawerHandleProps = ComponentPropsWithoutRef<
  typeof SdkDrawerHandle
>;

/** 抽屉拖拽把手（空内容时默认渲染药丸抓手；支持键盘步进切换吸附点） */
export function DrawerHandle({
  className,
  "aria-label": ariaLabel = "调整抽屉高度",
  ...rest
}: DrawerHandleProps) {
  return (
    <SdkDrawerHandle
      {...rest}
      aria-label={ariaLabel}
      className={mergeClassName(styles.handle, className)}
    />
  );
}

export type DrawerHeaderProps = ComponentPropsWithoutRef<"div">;

/** 抽屉头部区域 */
export function DrawerHeader({ className, ...rest }: DrawerHeaderProps) {
  return <div {...rest} className={cx(styles.header, className)} />;
}

export type DrawerTitleProps = ComponentPropsWithoutRef<typeof SdkDrawerTitle>;

/** 抽屉标题 */
export function DrawerTitle({ className, ...rest }: DrawerTitleProps) {
  return (
    <SdkDrawerTitle
      {...rest}
      className={mergeClassName(styles.title, className)}
    />
  );
}

export type DrawerDescriptionProps = ComponentPropsWithoutRef<
  typeof SdkDrawerDescription
>;

/** 抽屉描述文本 */
export function DrawerDescription({
  className,
  ...rest
}: DrawerDescriptionProps) {
  return (
    <SdkDrawerDescription
      {...rest}
      className={mergeClassName(styles.description, className)}
    />
  );
}

export type DrawerFooterProps = ComponentPropsWithoutRef<"div">;

/** 抽屉底部操作栏 */
export function DrawerFooter({ className, ...rest }: DrawerFooterProps) {
  return <div {...rest} className={cx(styles.footer, className)} />;
}

export type DrawerCloseVariant = "secondary" | "primary" | "icon";

export type DrawerCloseProps = ComponentPropsWithoutRef<typeof SdkDrawerClose> & {
  /** 按钮外观变体，默认 secondary */
  variant?: DrawerCloseVariant;
};

/** 关闭抽屉按钮 */
export function DrawerClose({
  variant = "secondary",
  className,
  render,
  children,
  ...rest
}: DrawerCloseProps) {
  const variantClass =
    variant === "primary"
      ? styles.closePrimary
      : variant === "icon"
        ? styles.closeIcon
        : undefined;

  return (
    <SdkDrawerClose
      {...rest}
      render={render}
      className={mergeClassName(
        cx(!render && styles.close, !render && variantClass),
        className,
      )}
    >
      {children ?? (variant === "icon" ? <XIcon size={15} strokeWidth={2} /> : null)}
    </SdkDrawerClose>
  );
}

export type DrawerOutletProps = ComponentPropsWithoutRef<
  typeof SdkDrawerOutlet
>;

/** 随抽屉展开联动缩放的背景内容区容器 */
export function DrawerOutlet({ className, ...rest }: DrawerOutletProps) {
  return (
    <SdkDrawerOutlet
      {...rest}
      className={mergeClassName(styles.outlet, className)}
    />
  );
}

export const DrawerShortcut = SdkDrawerShortcut;
export { createDrawerController, sheetPhysics } from "@ui-sdk/react/drawer";
