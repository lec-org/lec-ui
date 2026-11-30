"use client";

import {
  Checkbox as SdkCheckbox,
  CheckboxGroup as SdkCheckboxGroup,
  CheckboxIndicator as SdkCheckboxIndicator,
  type CheckedState,
} from "@ui-sdk/react/checkbox";
import { useId, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./checkbox.module.scss";

export type { CheckedState };
export type CheckboxSize = "sm" | "md";

export interface CheckboxProps {
  /** 受控勾选态（支持 true / false / "indeterminate"） */
  checked?: CheckedState;
  /** 非受控默认勾选态 */
  defaultChecked?: CheckedState;
  /** 勾选态变更回调 */
  onCheckedChange?: (checked: CheckedState) => void;
  /** 在 CheckboxGroup 内使用时的选项值 */
  value?: string;
  /** 标签文案 */
  label?: ReactNode;
  /** 辅助说明文案 */
  description?: ReactNode;
  /** 尺寸规格：sm(16px) / md(18px) */
  size?: CheckboxSize;
  /** 禁用态 */
  disabled?: boolean;
  /** 只读态 */
  readOnly?: boolean;
  /** 必填标记 */
  required?: boolean;
  /** 错误态 */
  invalid?: boolean;
  /** 原生表单字段名 */
  name?: string;
  /** 无障碍标签（无可见 label 时必填） */
  "aria-label"?: string;
  className?: string;
}

/**
 * macOS 27 内容区无玻璃复选框原语（基于 `@ui-sdk/react/checkbox`，零 WebGL）。
 *
 * 具备瞬时按压缩紧、勾选对勾微弹簧弹入与半选态横杠支持，完整兼容浅/深色主题与键盘导航。
 */
export function Checkbox({
  checked,
  defaultChecked,
  onCheckedChange,
  value,
  label,
  description,
  size = "md",
  disabled = false,
  readOnly = false,
  required = false,
  invalid = false,
  name,
  "aria-label": ariaLabel,
  className,
}: CheckboxProps) {
  const id = useId();
  const control = (
    <SdkCheckbox
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={
        onCheckedChange ? (next) => onCheckedChange(next) : undefined
      }
      value={value}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      aria-label={label == null ? ariaLabel : undefined}
      aria-invalid={invalid || undefined}
      data-invalid={invalid ? "" : undefined}
      className={cx(styles.box, styles[size])}
    >
      <SdkCheckboxIndicator className={styles.indicator}>
        {(state) =>
          state.indeterminate ? (
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2.5 6h7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2.4 6.2l2.4 2.4 4.8-5.1"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )
        }
      </SdkCheckboxIndicator>
    </SdkCheckbox>
  );

  if (label == null && description == null) {
    return (
      <span className={cx(styles.soloWrap, className)}>{control}</span>
    );
  }

  return (
    <label htmlFor={id} className={cx(styles.row, className)}>
      {control}
      <span className={styles.textCol}>
        {label != null && <span className={styles.label}>{label}</span>}
        {description != null && (
          <span className={styles.desc}>{description}</span>
        )}
      </span>
    </label>
  );
}

export interface CheckboxGroupOption<T extends string = string> {
  value: T;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface CheckboxGroupProps<T extends string = string> {
  /** 选项列表 */
  options?: readonly CheckboxGroupOption<T>[];
  /** 受控已选值数组 */
  value?: T[];
  /** 非受控默认已选值数组 */
  defaultValue?: T[];
  /** 选中数组变更回调 */
  onValueChange?: (value: T[]) => void;
  /** 排列方向，默认 vertical */
  orientation?: "vertical" | "horizontal";
  /** 尺寸规格 */
  size?: CheckboxSize;
  /** 整组禁用 */
  disabled?: boolean;
  /** 整组只读 */
  readOnly?: boolean;
  /** 表单字段名 */
  name?: string;
  /** 无障碍组名 */
  "aria-label"?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * 复选框分组原语（基于 `@ui-sdk/react/checkbox` CheckboxGroup）。
 */
export function CheckboxGroup<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  orientation = "vertical",
  size = "md",
  disabled = false,
  readOnly = false,
  name,
  "aria-label": ariaLabel,
  className,
  children,
}: CheckboxGroupProps<T>) {
  return (
    <SdkCheckboxGroup<T>
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      aria-label={ariaLabel}
      className={cx(
        styles.group,
        orientation === "horizontal" && styles.horizontal,
        className,
      )}
    >
      {children ??
        options?.map((opt) => (
          <Checkbox
            key={opt.value}
            value={opt.value}
            label={opt.label}
            description={opt.description}
            size={size}
            disabled={disabled || opt.disabled}
            readOnly={readOnly}
          />
        ))}
    </SdkCheckboxGroup>
  );
}

export default Checkbox;
