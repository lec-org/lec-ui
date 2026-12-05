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
import {
  useEffect,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import { XIcon } from "../../icons";
import { cx, mergeClassName } from "../../utils/cx";
import { useOverlayRegistration } from "../provider";
import styles from "./dialog.module.scss";

/** 对话框宽度规格 */
export type DialogSize = "sm" | "md" | "lg";

/** 对话框停靠位置（非模态浮动面板常用 top-end / bottom-end） */
export type DialogPlacement =
  | "center"
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end";

export type DialogProps = ComponentPropsWithoutRef<typeof SdkDialog>;

/**
 * 基础无玻璃对话框（原生 Top Layer + @ui-sdk/react/dialog）。
 * 默认 `modal={true}`（模态焦点陷阱与滚动锁定，打开时自动向 UIProvider 注册浮层活跃数）；
 * 传入 `modal={false}` 即可切换为非模态浮动面板。
 */
export function Dialog({
  open,
  defaultOpen,
  onOpenChange,
  onOpenChangeComplete,
  modal = true,
  ...rest
}: DialogProps) {
  const [overlayActive, setOverlayActive] = useState(
    Boolean(open ?? defaultOpen),
  );
  useEffect(() => {
    if (open) setOverlayActive(true);
  }, [open]);
  // 打开时立刻注册浮层；关闭时延后至退场动画彻底结束再释放，避免关闭首帧触发上层整树重渲染掉帧或原生层提前遮挡
  useOverlayRegistration(Boolean(modal !== false && (open || overlayActive)));

  return (
    <SdkDialog
      {...rest}
      modal={modal}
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

export type FloatingPanelProps = Omit<DialogProps, "modal">;

/**
 * 非模态浮动面板快捷根容器（预设 `modal={false}` 与 `closeOnOutsidePress={false}`）。
 * 打开期间不阻断底层页面滚动与交互，适用于编辑器 `⌘F` 页内查找替换条、浮动评论框与辅助检查器。
 */
export function FloatingPanel({
  closeOnOutsidePress = false,
  ...rest
}: FloatingPanelProps) {
  return (
    <SdkDialog
      {...rest}
      modal={false}
      closeOnOutsidePress={closeOnOutsidePress}
    />
  );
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

/** 对话框背景遮罩层（带柔和渐入渐出动画；非模态场景无需渲染此组件） */
export function DialogBackdrop({ className, ...rest }: DialogBackdropProps) {
  return (
    <SdkDialogBackdrop data-glass-skip=""
      {...rest}
      className={mergeClassName(styles.backdrop, className)}
    />
  );
}

const PLACEMENT_CLASS: Record<Exclude<DialogPlacement, "center">, string> = {
  top: styles.placementTop,
  "top-start": styles.placementTopStart,
  "top-end": styles.placementTopEnd,
  bottom: styles.placementBottom,
  "bottom-start": styles.placementBottomStart,
  "bottom-end": styles.placementBottomEnd,
};

export type DialogContentProps = ComponentPropsWithoutRef<
  typeof SdkDialogContent
> & {
  /** 对话框宽度档位，默认 md */
  size?: DialogSize;
  /** 停靠位置，默认 center；非模态浮动面板推荐使用 top-end / bottom-end */
  placement?: DialogPlacement;
  /** 是否采用紧凑非模态浮动表面样式（去除 backdrop 遮罩并收紧内距）；placement 非 center 时默认开启 */
  floating?: boolean;
  /** 非居中停靠时距视口边缘的偏移像素，默认 16 */
  edgeOffset?: number;
};

/** 对话框主体容器（纯净高对比表面，无 WebGL 开销） */
export function DialogContent({
  size = "md",
  placement = "center",
  floating,
  edgeOffset,
  style,
  className,
  ...rest
}: DialogContentProps) {
  const isFloating = floating ?? placement !== "center";
  const placementClass =
    placement !== "center" ? PLACEMENT_CLASS[placement] : undefined;

  const mergedStyle: CSSProperties | undefined =
    edgeOffset !== undefined
      ? ({
          ...(typeof style === "object" ? style : undefined),
          "--lg-floating-offset": `${edgeOffset}px`,
        } as CSSProperties)
      : (style as CSSProperties | undefined);

  return (
    <SdkDialogContent data-glass-skip=""
      {...rest}
      style={mergedStyle}
      className={mergeClassName(
        cx(
          styles.content,
          styles[size],
          isFloating && styles.floating,
          placementClass,
        ),
        className,
      )}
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
        (variant === "icon" ? <XIcon size={15} strokeWidth={2} /> : null)}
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
