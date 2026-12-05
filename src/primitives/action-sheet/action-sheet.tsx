import {
  Drawer as SdkDrawer,
  DrawerBackdrop as SdkDrawerBackdrop,
  DrawerClose as SdkDrawerClose,
  DrawerContent as SdkDrawerContent,
  DrawerDescription as SdkDrawerDescription,
  DrawerTitle as SdkDrawerTitle,
  DrawerTrigger as SdkDrawerTrigger,
} from "@ui-sdk/react/drawer";
import { useEffect, useState, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import { useOverlayRegistration } from "../provider";
import styles from "./action-sheet.module.scss";

export type ActionSheetProps = Omit<
  ComponentPropsWithoutRef<typeof SdkDrawer>,
  "side"
>;

/**
 * Apple HIG 呈现 · 操作表（Action Sheet，基于 @ui-sdk/react/drawer，零 WebGL）。
 * 经典双卡结构：上方圆角操作组（标题/说明 + 发丝线分隔大热区选项 + 危险项语义红）+ 下方独立加粗「取消」卡；
 * 原生 Top Layer 叠层，支持向下拖拽手势、Esc 退出与完整焦点回还，打开时自动向 UIProvider 注册浮层活跃数。
 */
export function ActionSheet({
  open,
  defaultOpen,
  onOpenChange,
  onOpenChangeComplete,
  ...rest
}: ActionSheetProps) {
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
      side="bottom"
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

export type ActionSheetTriggerProps = ComponentPropsWithoutRef<
  typeof SdkDrawerTrigger
>;

/** 操作表触发器 */
export function ActionSheetTrigger({
  className,
  ...rest
}: ActionSheetTriggerProps) {
  return (
    <SdkDrawerTrigger
      {...rest}
      className={mergeClassName(styles.trigger, className)}
    />
  );
}

export type ActionSheetContentProps = Omit<
  ComponentPropsWithoutRef<typeof SdkDrawerContent>,
  "children"
> & {
  /** 操作表内部卡片内容（通常由 `ActionSheetGroup` 与 `ActionSheetCancel` 组成） */
  children?: ReactNode;
};

/** 操作表浮层内容容器（自动挂载柔和压暗衬底与底部安全区留白） */
export function ActionSheetContent({
  children,
  className,
  ...rest
}: ActionSheetContentProps) {
  return (
    <>
      <SdkDrawerBackdrop data-glass-skip="" className={styles.backdrop} />
      <SdkDrawerContent data-glass-skip=""
        {...rest}
        className={mergeClassName(styles.sheet, className)}
      >
        <div className={styles.stack}>{children}</div>
      </SdkDrawerContent>
    </>
  );
}

/** 操作表主选项卡片分组（外层圆角容器） */
export function ActionSheetGroup({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div {...rest} className={cx(styles.group, className)} />;
}

/** 操作表顶部说明区 */
export function ActionSheetHeader({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div {...rest} className={cx(styles.header, className)} />;
}

/** 操作表标题 */
export function ActionSheetTitle({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkDrawerTitle>) {
  return (
    <SdkDrawerTitle
      {...rest}
      className={mergeClassName(styles.title, className)}
    />
  );
}

/** 操作表简短副标题说明 */
export function ActionSheetDescription({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkDrawerDescription>) {
  return (
    <SdkDrawerDescription
      {...rest}
      className={mergeClassName(styles.description, className)}
    />
  );
}

export type ActionSheetActionProps = Omit<
  ComponentPropsWithoutRef<typeof SdkDrawerClose>,
  "children"
> & {
  /** 危险操作态（以 `--lg-danger` 醒目警示） */
  destructive?: boolean;
  /** 前导图标 */
  icon?: ReactNode;
  /** 按钮文案 */
  children?: ReactNode;
};

/** 操作表单行动作按钮（内置 `>= 48px` 舒适点击热区与异步防连点） */
export function ActionSheetAction({
  destructive = false,
  icon,
  children,
  className,
  ...rest
}: ActionSheetActionProps) {
  return (
    <SdkDrawerClose
      {...rest}
      className={mergeClassName(
        cx(styles.action, destructive && styles.destructive),
        className,
      )}
    >
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </SdkDrawerClose>
  );
}

export type ActionSheetCancelProps = ComponentPropsWithoutRef<
  typeof SdkDrawerClose
>;

/** 底部独立圆角「取消」按钮卡片（与上方危险/操作项清晰分离防误触） */
export function ActionSheetCancel({
  children = "取消",
  className,
  ...rest
}: ActionSheetCancelProps) {
  return (
    <SdkDrawerClose
      {...rest}
      className={mergeClassName(styles.cancel, className)}
    >
      {children}
    </SdkDrawerClose>
  );
}
