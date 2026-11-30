import {
  Input as SdkInput,
  InputClear as SdkInputClear,
  InputGroup as SdkInputGroup,
} from "@ui-sdk/react/input";
import { Textarea as SdkTextarea } from "@ui-sdk/react/textarea";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./input.module.scss";

/** 输入框尺寸规格 */
export type InputSize = "sm" | "md" | "lg";

export type InputProps = Omit<ComponentPropsWithoutRef<typeof SdkInput>, "size"> & {
  /** 输入框尺寸，默认 md */
  size?: InputSize;
  /** 显式标记校验异常态（与 Field 的 invalid 状态互通） */
  invalid?: boolean;
};

/**
 * 基础无玻璃单行输入框（纯 CSS Modules + @ui-sdk/react/input）。
 * 自动与外层 `<Field>` 关联 label、description、error 及禁用状态。
 */
export function Input({
  size = "md",
  invalid,
  className,
  ...rest
}: InputProps) {
  return (
    <SdkInput
      {...rest}
      aria-invalid={invalid || rest["aria-invalid"] || undefined}
      data-invalid={invalid ? "" : undefined}
      className={mergeClassName(cx(styles.input, styles[size]), className)}
    />
  );
}

export type InputGroupProps = ComponentPropsWithoutRef<typeof SdkInputGroup> & {
  /** 组合输入框尺寸，默认 md */
  size?: InputSize;
};

/**
 * 组合输入框容器：统一承载前缀图标/文本、核心 Input 与后缀清除按钮。
 * 点击容器内非交互区域会自动聚焦内部输入框。
 */
export function InputGroup({
  size = "md",
  className,
  ...rest
}: InputGroupProps) {
  return (
    <SdkInputGroup
      {...rest}
      className={mergeClassName(cx(styles.group, styles[size]), className)}
    />
  );
}

export type InputAddonProps = ComponentPropsWithoutRef<"span"> & {
  children?: ReactNode;
};

/** 组合输入框内的前缀/后缀装饰（图标、协议前缀或单位） */
export function InputAddon({ className, ...rest }: InputAddonProps) {
  return <span {...rest} className={cx(styles.addon, className)} />;
}

export type InputClearProps = ComponentPropsWithoutRef<typeof SdkInputClear>;

/**
 * 组合输入框一键清空按钮：仅在输入框有内容时显示，清空后自动恢复焦点。
 */
export function InputClear({
  className,
  children,
  "aria-label": ariaLabel = "清空输入",
  ...rest
}: InputClearProps) {
  return (
    <SdkInputClear
      {...rest}
      aria-label={ariaLabel}
      className={mergeClassName(styles.clear, className)}
    >
      {children ?? (
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 4l6 6M10 4l-6 6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </SdkInputClear>
  );
}

export type TextareaProps = ComponentPropsWithoutRef<typeof SdkTextarea> & {
  /** 文本域字号与内边距尺寸，默认 md */
  size?: InputSize;
  /** 显式标记校验异常态 */
  invalid?: boolean;
};

/**
 * 基础无玻璃多行文本域（纯 CSS Modules + @ui-sdk/react/textarea）。
 * 支持 `autoResize` 自适应撑高与 `submitShortcut` 快捷键提交。
 */
export function Textarea({
  size = "md",
  invalid,
  className,
  ...rest
}: TextareaProps) {
  return (
    <SdkTextarea
      {...rest}
      aria-invalid={invalid || rest["aria-invalid"] || undefined}
      data-invalid={invalid ? "" : undefined}
      className={mergeClassName(cx(styles.textarea, styles[size]), className)}
    />
  );
}

export { createInputController } from "@ui-sdk/react/input";
