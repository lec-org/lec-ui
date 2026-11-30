"use client";

import {
  NumberInput as SdkNumberInput,
  NumberInputControl as SdkNumberInputControl,
  NumberInputDecrement as SdkNumberInputDecrement,
  NumberInputGroup as SdkNumberInputGroup,
  NumberInputIncrement as SdkNumberInputIncrement,
} from "@ui-sdk/react/number-input";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./number-input.module.scss";

export type NumberInputSize = "sm" | "md" | "lg";

export interface NumberInputProps {
  /** 受控数值（空时为 null） */
  value?: number | null;
  /** 非受控默认数值 */
  defaultValue?: number;
  /** 数值变化回调 */
  onValueChange?: (value: number | null) => void;
  /** 失焦/回车/步进提交后的数值回调 */
  onValueCommit?: (value: number | null) => void;
  /** 最小值 */
  min?: number;
  /** 最大值 */
  max?: number;
  /** 单步增量（默认 1） */
  step?: number;
  /** `Intl.NumberFormat` 格式化选项（如千分位、小数位、百分比） */
  format?: Intl.NumberFormatOptions;
  /** 区域格式化语言，默认 zh-CN */
  locale?: string;
  /** 前缀符号（如 ¥） */
  prefix?: ReactNode;
  /** 后缀单位（如 元 / 件 / %） */
  suffix?: ReactNode;
  /** 是否显示右侧微步进箭头（默认 true） */
  showStepper?: boolean;
  /** 是否允许滚轮微调（默认 false 防页面滚动误触） */
  wheel?: boolean;
  /** 尺寸阶梯：sm(26px) / md(32px) / lg(38px) */
  size?: NumberInputSize;
  /** 是否撑满父容器宽度（默认 false，紧凑自适应 180px；在 Form 网格内自动开启） */
  fullWidth?: boolean;
  /** 占位提示 */
  placeholder?: string;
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
 * macOS 27 内容区数字输入框原语（基于 `@ui-sdk/react/number-input`，零 WebGL）。
 *
 * 内置 `tabular-nums` 等宽数字、上下限钳制、`Intl.NumberFormat` 格式化、前后缀单位
 * 以及 macOS 经典右侧上下微步进箭头，适合金额、数量、配额等 B 端表单场景。
 */
export function NumberInput({
  value,
  defaultValue,
  onValueChange,
  onValueCommit,
  min,
  max,
  step = 1,
  format,
  locale = "zh-CN",
  prefix,
  suffix,
  showStepper = true,
  wheel = false,
  size = "md",
  fullWidth = false,
  placeholder,
  disabled = false,
  readOnly = false,
  invalid = false,
  required = false,
  name,
  "aria-label": ariaLabel,
  className,
}: NumberInputProps) {
  return (
    <SdkNumberInput
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange ? (next) => onValueChange(next) : undefined
      }
      onValueCommit={
        onValueCommit ? (next) => onValueCommit(next) : undefined
      }
      min={min}
      max={max}
      step={step}
      format={format}
      locale={locale}
      wheel={wheel}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      className={cx(styles.root, fullWidth && styles.fullWidth, className)}
    >
      <SdkNumberInputGroup
        data-invalid={invalid ? "" : undefined}
        className={cx(styles.group, styles[size])}
      >
        {prefix != null && (
          <span className={cx(styles.affix, styles.prefix)} aria-hidden="true">
            {prefix}
          </span>
        )}
        <SdkNumberInputControl
          placeholder={placeholder}
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
          className={styles.input}
        />
        {suffix != null && (
          <span className={cx(styles.affix, styles.suffix)} aria-hidden="true">
            {suffix}
          </span>
        )}
        {showStepper && !readOnly && (
          <span className={styles.stepper}>
            <SdkNumberInputIncrement
              aria-label="增加数值"
              className={cx(styles.stepBtn, styles.stepUp)}
            >
              <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path
                  d="M2.5 6.25L5 3.75l2.5 2.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </SdkNumberInputIncrement>
            <SdkNumberInputDecrement
              aria-label="减少数值"
              className={cx(styles.stepBtn, styles.stepDown)}
            >
              <svg viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path
                  d="M2.5 3.75L5 6.25l2.5-2.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </SdkNumberInputDecrement>
          </span>
        )}
      </SdkNumberInputGroup>
    </SdkNumberInput>
  );
}

export default NumberInput;
