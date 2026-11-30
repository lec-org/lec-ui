import { Button as SdkButton } from "@ui-sdk/react/button";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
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

/** 按钮圆角形态 */
export type ButtonShape = "rounded" | "pill";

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
  /** 前置图标 */
  icon?: ReactNode;
  children?: ReactNode;
};

const PendingIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    className={styles.spinner}
    aria-hidden="true"
  >
    <circle
      cx="10"
      cy="10"
      r="7.5"
      stroke="currentColor"
      strokeOpacity="0.25"
      strokeWidth="2"
    />
    <path
      d="M17.5 10A7.5 7.5 0 0 0 10 2.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * macOS 27 内容区标准无玻璃按钮（纯 CSS Modules + @ui-sdk/react/button）。
 * 返回 Promise 的 `onClick` 自动防连点并在按钮内展示旋转加载指示器。
 */
export function Button({
  variant = "default",
  size = "md",
  shape = "rounded",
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
