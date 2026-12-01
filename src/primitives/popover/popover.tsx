import {
  Popover as SdkPopover,
  PopoverArrow as SdkPopoverArrow,
  PopoverClose as SdkPopoverClose,
  PopoverContent as SdkPopoverContent,
  PopoverDescription as SdkPopoverDescription,
  PopoverTitle as SdkPopoverTitle,
  PopoverTrigger as SdkPopoverTrigger,
} from "@ui-sdk/react/popover";
import {
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./popover.module.scss";

export type PopoverProps = ComponentPropsWithoutRef<typeof SdkPopover>;

/**
 * 内容区无玻璃轻浮层（基于 @ui-sdk/react/popover，零 WebGL）。
 * 不加暗色遮罩，保持背景上下文连续可见，适合就地帮助、轻编辑面板与筛选器。
 */
export function Popover(props: PopoverProps) {
  return <SdkPopover {...props} />;
}

export type PopoverTriggerProps = ComponentPropsWithoutRef<
  typeof SdkPopoverTrigger
>;

/** 轻浮层触发器；传入 `render` 可直接复用自定义按钮 */
export function PopoverTrigger({
  className,
  render,
  ...rest
}: PopoverTriggerProps) {
  return (
    <SdkPopoverTrigger
      {...rest}
      render={render}
      className={mergeClassName(!render && styles.trigger, className)}
    />
  );
}

export type PopoverContentProps = ComponentPropsWithoutRef<
  typeof SdkPopoverContent
>;

/** 轻浮层主体面板（按 `[data-side]` 方向浮现，支持 Esc 退出与焦点回还） */
export function PopoverContent({
  sideOffset = 8,
  className,
  ...rest
}: PopoverContentProps) {
  return (
    <SdkPopoverContent
      sideOffset={sideOffset}
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export type PopoverHeaderProps = ComponentPropsWithoutRef<"div">;

/** 轻浮层头部排布区 */
export function PopoverHeader({ className, ...rest }: PopoverHeaderProps) {
  return <div {...rest} className={cx(styles.header, className)} />;
}

export type PopoverTitleProps = ComponentPropsWithoutRef<typeof SdkPopoverTitle>;

/** 轻浮层标题（自动绑定 aria-labelledby） */
export function PopoverTitle({ className, ...rest }: PopoverTitleProps) {
  return (
    <SdkPopoverTitle
      {...rest}
      className={mergeClassName(styles.title, className)}
    />
  );
}

export type PopoverDescriptionProps = ComponentPropsWithoutRef<
  typeof SdkPopoverDescription
>;

/** 轻浮层说明文字（自动绑定 aria-describedby） */
export function PopoverDescription({
  className,
  ...rest
}: PopoverDescriptionProps) {
  return (
    <SdkPopoverDescription
      {...rest}
      className={mergeClassName(styles.description, className)}
    />
  );
}

export type PopoverFooterProps = ComponentPropsWithoutRef<"div">;

/** 轻浮层底部动作区 */
export function PopoverFooter({ className, ...rest }: PopoverFooterProps) {
  return <div {...rest} className={cx(styles.footer, className)} />;
}

export type PopoverCloseProps = ComponentPropsWithoutRef<typeof SdkPopoverClose>;

/** 轻浮层关闭按钮（不传 children 且未使用 `render` 时渲染标准关闭图标） */
export function PopoverClose({
  children,
  render,
  className,
  "aria-label": ariaLabel = "关闭",
  ...rest
}: PopoverCloseProps) {
  const isDefaultIcon = !children && !render;
  return (
    <SdkPopoverClose
      aria-label={isDefaultIcon ? ariaLabel : undefined}
      {...rest}
      render={render}
      className={mergeClassName(isDefaultIcon && styles.closeBtn, className)}
    >
      {isDefaultIcon ? <CloseIcon /> : children}
    </SdkPopoverClose>
  );
}

export type PopoverArrowProps = ComponentPropsWithoutRef<typeof SdkPopoverArrow>;

/** 指向触发器的方向指示箭头 */
export function PopoverArrow({ className, ...rest }: PopoverArrowProps) {
  return (
    <SdkPopoverArrow
      {...rest}
      className={mergeClassName(styles.arrow, className)}
    />
  );
}

export interface TipProps {
  /** 提示标题（简短直白） */
  title: ReactNode;
  /** 一句话核心说明 */
  description?: ReactNode;
  /** 左侧特征图标（不传时渲染默认闪光提示图标） */
  icon?: ReactNode;
  /** 可选主行动按钮文案（如「立即试用」） */
  actionLabel?: string;
  /** 主行动按钮回调 */
  onAction?: () => void;
  /** 关闭/跳过按钮文案，默认「知道了」 */
  dismissLabel?: string;
  /** 关闭后回调 */
  onDismiss?: () => void;
  /** 受控显隐状态 */
  open?: boolean;
  /** 非受控默认显隐状态，默认 true（行内态）或 false（气泡态需触发或显式设 true） */
  defaultOpen?: boolean;
  /** 显隐状态变更回调 */
  onOpenChange?: (open: boolean) => void;
  /** 持久化存储键名：用户关闭后写入 `localStorage`，下次访问不再重复打扰（遵循 Apple HIG Onboarding） */
  storageKey?: string;
  /** 传入触发节点时以锚定气泡形式呈现；省略时以行内情境提示卡呈现 */
  trigger?: ReactElement;
  /** 气泡定位方向（仅传入 `trigger` 时生效），默认 bottom */
  side?: PopoverContentProps["side"];
  /** 气泡对齐方式，默认 start */
  align?: PopoverContentProps["align"];
  /** 自定义类名 */
  className?: string;
}

function readDismissed(storageKey: string | undefined): boolean {
  if (!storageKey || typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(storageKey) === "1";
  } catch {
    return false;
  }
}

function markDismissed(storageKey: string | undefined): void {
  if (!storageKey || typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey, "1");
  } catch {
    // 隐私模式或存储受限时静默忽略
  }
}

/**
 * Apple HIG 用户引导与提供帮助 · 情境微提示（对标 Apple TipKit，零 WebGL）。
 * 支持两种呈现形态：
 * 1. **行内情境卡**（不传 `trigger`）：紧贴目标功能区域柔和展示，关闭时平滑折叠退场；
 * 2. **锚定引导气泡**（传入 `trigger`）：附着在按钮或控件旁按需提示。
 * 支持 `storageKey` 记忆关闭状态，跳过后绝不反复打扰用户。
 */
export function Tip({
  title,
  description,
  icon,
  actionLabel,
  onAction,
  dismissLabel = "知道了",
  onDismiss,
  open,
  defaultOpen,
  onOpenChange,
  storageKey,
  trigger,
  side = "bottom",
  align = "start",
  className,
}: TipProps) {
  const initialOpen = defaultOpen ?? (trigger ? false : true);
  const [innerOpen, setInnerOpen] = useState<boolean>(() =>
    readDismissed(storageKey) ? false : initialOpen,
  );
  const [closing, setClosing] = useState(false);

  const isOpen = open ?? innerOpen;

  // 若受控重新打开，清除折叠退出态
  useEffect(() => {
    if (isOpen) setClosing(false);
  }, [isOpen]);

  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) {
        setInnerOpen(next);
      }
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  const handleDismiss = useCallback(() => {
    markDismissed(storageKey);
    onDismiss?.();
    if (trigger) {
      setOpen(false);
      return;
    }
    // 行内卡片执行 200ms CSS Grid 折叠后再卸载
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 200);
  }, [onDismiss, setOpen, storageKey, trigger]);

  const body = (
    <div className={styles.tipRow}>
      <span className={styles.tipIcon} aria-hidden="true">
        {icon ?? <SparkleIcon />}
      </span>
      <div className={styles.tipBody}>
        <div className={styles.header}>
          <div className={styles.title}>{title}</div>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="关闭提示"
            onClick={handleDismiss}
          >
            <CloseIcon />
          </button>
        </div>
        {description !== undefined && (
          <p className={styles.description}>{description}</p>
        )}
        {(actionLabel || dismissLabel) && (
          <div className={styles.tipActions}>
            {actionLabel && (
              <button
                type="button"
                className={styles.tipActionBtn}
                onClick={() => {
                  onAction?.();
                  handleDismiss();
                }}
              >
                {actionLabel}
              </button>
            )}
            {dismissLabel && (
              <button
                type="button"
                className={styles.tipDismissBtn}
                onClick={handleDismiss}
              >
                {dismissLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  if (trigger) {
    return (
      <SdkPopover open={isOpen} onOpenChange={setOpen}>
        <SdkPopoverTrigger render={trigger} />
        <SdkPopoverContent
          side={side}
          align={align}
          sideOffset={8}
          className={mergeClassName(
            cx(styles.content, styles.tipPopover),
            className,
          )}
        >
          {body}
        </SdkPopoverContent>
      </SdkPopover>
    );
  }

  if (!isOpen && !closing) {
    return null;
  }

  return (
    <div
      className={styles.tipCollapse}
      data-closing={closing ? "" : undefined}
      role="region"
      aria-label="功能提示"
    >
      <div className={styles.tipCollapseInner}>
        <div className={cx(styles.tipCard, className)}>{body}</div>
      </div>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 2.2 9.4 6l3.8 1.4-3.8 1.4L8 12.6 6.6 8.8 2.8 7.4 6.6 6 8 2.2Z" />
    </svg>
  );
}
