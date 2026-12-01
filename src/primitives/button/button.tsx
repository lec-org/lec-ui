import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { SpinnerIcon, XIcon } from "../../icons";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./button.module.scss";

/** 按钮外观变体（对齐 macOS 27 内容区按钮体系） */
export type ButtonVariant =
  | "default"
  | "primary"
  | "secondary"
  | "destructive"
  | "ghost";

/** 按钮尺寸规格（macOS 桌面紧凑阶梯：26px / 32px / 38px） */
export type ButtonSize = "sm" | "md" | "lg";

/** 纯图标按钮额外支持紧凑 22px（xs） */
export type IconButtonSize = "xs" | ButtonSize;

/** 按钮圆角形态 */
export type ButtonShape = "rounded" | "pill";

/** 按钮组排列方向 */
export type ButtonGroupOrientation = "horizontal" | "vertical";

export type ButtonProps = Omit<
  ComponentPropsWithoutRef<typeof SdkButton>,
  "children"
> & {
  /** 外观变体，默认 default（微立体描边） */
  variant?: ButtonVariant;
  /** 尺寸档位，默认 md（32px） */
  size?: ButtonSize;
  /** 圆角形态：rounded（默认同心圆角）或 pill（药丸） */
  shape?: ButtonShape;
  /** 是否处于激活/选中态（常用于工具栏开关态按钮） */
  active?: boolean;
  /** 前置图标 */
  icon?: ReactNode;
  children?: ReactNode;
};

const PendingIcon = () => (
  <SpinnerIcon className={styles.spinner} trackOpacity={0.25} />
);

/**
 * macOS 27 内容区标准无玻璃按钮（纯 CSS Modules + @ui-sdk/react/button）。
 * 返回 Promise 的 `onClick` 自动防连点并在按钮内展示旋转加载指示器。
 */
export function Button({
  variant = "default",
  size = "md",
  shape = "rounded",
  active = false,
  icon,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  const variantClass = variant !== "default" ? styles[variant] : undefined;
  return (
    <SdkButton
      {...rest}
      type={type}
      aria-pressed={active ? true : rest["aria-pressed"]}
      data-active={active ? "" : undefined}
      className={mergeClassName(
        cx(
          styles.button,
          styles[size],
          variantClass,
          shape === "pill" && styles.pill,
        ),
        className,
      )}
    >
      {(state) => (
        <>
          {state.pending ? <PendingIcon /> : icon}
          {children}
        </>
      )}
    </SdkButton>
  );
}

export type IconButtonProps = Omit<
  ComponentPropsWithoutRef<typeof SdkButton>,
  "children" | "aria-label"
> & {
  /** 强制无障碍名称（遵循 Apple HIG：纯图标按钮必配 aria-label） */
  "aria-label": string;
  /** 外观变体，默认 ghost（适合编辑器与工具栏） */
  variant?: ButtonVariant;
  /** 尺寸档位（22 / 26 / 32 / 38px），默认 md */
  size?: IconButtonSize;
  /** 圆角形态，默认 rounded */
  shape?: ButtonShape;
  /** 激活态高亮（如文本加粗、居中对齐已启用） */
  active?: boolean;
  /** 图标内容 */
  children: ReactNode;
};

/**
 * macOS 27 内容区等宽高纯图标按钮（零 WebGL，内置异步 pending 态与强制 aria-label 契约）。
 * 适用于富文本固定工具栏、表格行内操作与卡片头部动作；建议搭配 Tooltip 使用。
 */
export function IconButton({
  variant = "ghost",
  size = "md",
  shape = "rounded",
  active = false,
  type = "button",
  className,
  children,
  ...rest
}: IconButtonProps) {
  const variantClass = variant !== "default" ? styles[variant] : undefined;
  return (
    <SdkButton
      {...rest}
      type={type}
      aria-pressed={active ? true : rest["aria-pressed"]}
      data-active={active ? "" : undefined}
      className={mergeClassName(
        cx(
          styles.button,
          styles.iconOnly,
          styles[size],
          variantClass,
          shape === "pill" && styles.pill,
        ),
        className,
      )}
    >
      {(state) => (state.pending ? <PendingIcon /> : children)}
    </SdkButton>
  );
}

export type CloseButtonProps = Omit<
  IconButtonProps,
  "children" | "aria-label"
> & {
  /** 无障碍关闭文案，默认「关闭」 */
  "aria-label"?: string;
  /** 自定义图标（默认内置 24×24 光学对齐 XIcon） */
  icon?: ReactNode;
};

/**
 * 标准无玻璃关闭按钮原子（默认 ghost 变体 + 内置 XIcon + `aria-label="关闭"`）。
 */
export function CloseButton({
  "aria-label": ariaLabel = "关闭",
  variant = "ghost",
  size = "sm",
  shape = "rounded",
  icon,
  ...rest
}: CloseButtonProps) {
  return (
    <IconButton
      {...rest}
      aria-label={ariaLabel}
      variant={variant}
      size={size}
      shape={shape}
    >
      {icon ?? <XIcon size={size === "xs" ? 12 : 14} strokeWidth={2} />}
    </IconButton>
  );
}

export type ButtonGroupProps = ComponentPropsWithoutRef<"div"> & {
  /** 排列方向：horizontal（水平，默认）或 vertical（垂直） */
  orientation?: ButtonGroupOrientation;
  /** 是否无缝拼接共享边线与两端圆角，默认 true；设为 false 时采用 HIG 8px 间距 */
  attached?: boolean;
};

/**
 * 内容区无玻璃按钮组（支持包裹 `Button` 与 `IconButton`）。
 * 遵循 Apple HIG 工具栏分组原则：同组内保持纯图标或纯文字一致，不混排。
 */
export function ButtonGroup({
  orientation = "horizontal",
  attached = true,
  role = "group",
  className,
  ...rest
}: ButtonGroupProps) {
  return (
    <div
      {...rest}
      role={role}
      data-orientation={orientation}
      className={cx(
        styles.group,
        orientation === "vertical" && styles.groupVertical,
        attached ? styles.groupAttached : styles.groupSpaced,
        className,
      )}
    />
  );
}
