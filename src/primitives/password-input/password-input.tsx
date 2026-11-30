"use client";

import {
  PasswordInput as SdkPasswordInput,
  PasswordInputControl as SdkPasswordInputControl,
  PasswordInputToggle as SdkPasswordInputToggle,
} from "@ui-sdk/react/password-input";
import { cx } from "../../utils/cx";
import styles from "./password-input.module.scss";

export type PasswordInputSize = "sm" | "md" | "lg";

export interface PasswordInputProps {
  /** 受控密码值 */
  value?: string;
  /** 非受控默认密码值 */
  defaultValue?: string;
  /** 密码值变更回调 */
  onValueChange?: (value: string) => void;
  /** 失焦回调 */
  onBlur?: () => void;
  /** 受控明文可见性 */
  visible?: boolean;
  /** 非受控默认可见性 */
  defaultVisible?: boolean;
  /** 可见性变更回调 */
  onVisibleChange?: (visible: boolean) => void;
  /** 是否显示明文切换按钮（默认 true） */
  showToggle?: boolean;
  /** 尺寸阶梯：sm(30px) / md(36px) / lg(42px) */
  size?: PasswordInputSize;
  /** 占位提示 */
  placeholder?: string;
  /** 浏览器自动填充提示（如 current-password / new-password） */
  autoComplete?: string;
  /** 禁用态 */
  disabled?: boolean;
  /** 只读态 */
  readOnly?: boolean;
  /** 错误态 */
  invalid?: boolean;
  /** 必填 */
  required?: boolean;
  /** 表单字段名 */
  name?: string;
  /** 无障碍名称 */
  "aria-label"?: string;
  className?: string;
}

/**
 * macOS 27 内容区密码输入框原语（基于 `@ui-sdk/react/password-input`，零 WebGL）。
 *
 * 切换明文/密文时保持光标位置不丢失，提交表单后自动恢复密文态，兼容系统密码管理器。
 */
export function PasswordInput({
  value,
  defaultValue,
  onValueChange,
  onBlur,
  visible,
  defaultVisible,
  onVisibleChange,
  showToggle = true,
  size = "md",
  placeholder = "请输入密码",
  autoComplete = "current-password",
  disabled = false,
  readOnly = false,
  invalid = false,
  required = false,
  name,
  "aria-label": ariaLabel,
  className,
}: PasswordInputProps) {
  return (
    <SdkPasswordInput
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
      visible={visible}
      defaultVisible={defaultVisible}
      onVisibleChange={
        onVisibleChange ? (next) => onVisibleChange(next) : undefined
      }
      autoComplete={autoComplete}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      data-invalid={invalid ? "" : undefined}
      className={cx(styles.root, styles[size], className)}
    >
      <SdkPasswordInputControl
        placeholder={placeholder}
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        onBlur={onBlur}
        className={styles.input}
      />
      {showToggle && (
        <SdkPasswordInputToggle
          aria-label="切换密码可见性"
          className={styles.toggle}
        >
          {(state) => (
            <svg
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
              data-visible={state.visible ? "" : undefined}
              className={styles.eyeIcon}
            >
              <path
                className={styles.eyeContour}
                d="M1.5 8C2.5 5.6 5.1 3.8 8 3.8s5.5 1.8 6.5 4.2c-1 2.4-3.6 4.2-6.5 4.2S2.5 10.4 1.5 8z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle
                className={styles.eyePupil}
                cx="8"
                cy="8"
                r="2.1"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              {/* 掩码底线：先擦除底层线条，让斜杠划过眼睛时有 Apple SF Symbols 立体断口 */}
              <path
                className={styles.eyeSlashMask}
                d="M2.6 2.6L13.4 13.4"
                stroke="var(--lg-surface)"
                strokeWidth="2.8"
                strokeLinecap="round"
                pathLength={1}
              />
              <path
                className={styles.eyeSlash}
                d="M2.6 2.6L13.4 13.4"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                pathLength={1}
              />
            </svg>
          )}
        </SdkPasswordInputToggle>
      )}
    </SdkPasswordInput>
  );
}

export default PasswordInput;
