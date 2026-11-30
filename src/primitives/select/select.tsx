"use client";

import {
  Select as SdkSelect,
  SelectContent as SdkSelectContent,
  SelectItem as SdkSelectItem,
  SelectItemIndicator as SdkSelectItemIndicator,
  SelectItemText as SdkSelectItemText,
  SelectTrigger as SdkSelectTrigger,
  SelectValue as SdkSelectValue,
} from "@ui-sdk/react/select";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./select.module.scss";

export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption<T extends string = string> {
  /** 选项值 */
  value: T;
  /** 展示文案 */
  label: string;
  /** 可选辅助说明 */
  description?: string;
  /** 是否禁用 */
  disabled?: boolean;
}

export interface SelectProps<T extends string = string> {
  /** 选项数组 */
  options: readonly SelectOption<T>[];
  /** 受控选中值 */
  value?: T | null;
  /** 非受控默认选中值 */
  defaultValue?: T;
  /** 选中值变更回调 */
  onValueChange?: (value: T | null) => void;
  /** 占位提示 */
  placeholder?: string;
  /** 尺寸阶梯：sm(26px) / md(32px) / lg(38px) */
  size?: SelectSize;
  /** 是否撑满父容器宽度（默认 false，按内容自适应紧凑宽度；在 Form 网格内自动开启） */
  fullWidth?: boolean;
  /** 禁用态 */
  disabled?: boolean;
  /** 错误态 */
  invalid?: boolean;
  /** 必填 */
  required?: boolean;
  /** 表单字段名 */
  name?: string;
  /** 触发器无障碍名称 */
  "aria-label"?: string;
  className?: string;
  contentClassName?: string;
  /** 自定义渲染单行选项尾部内容 */
  renderEnd?: (option: SelectOption<T>) => ReactNode;
}

/**
 * macOS 27 内容区无玻璃下拉选择器（基于 `@ui-sdk/react/select`，零 WebGL）。
 *
 * 具备键盘首字检索（typeahead）、触发侧 `[data-side]` 方向浮现、箭头平滑旋转与选项微缩放按压反馈，
 * 适合高密度 B 端表单与筛选场景。
 */
export function Select<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "请选择…",
  size = "md",
  fullWidth = false,
  disabled = false,
  invalid = false,
  required = false,
  name,
  "aria-label": ariaLabel,
  className,
  contentClassName,
  renderEnd,
}: SelectProps<T>) {
  return (
    <SdkSelect<T, false>
      items={options as SelectOption<T>[]}
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange ? (next) => onValueChange(next ?? null) : undefined
      }
      disabled={disabled}
      required={required}
      name={name}
    >
      <SdkSelectTrigger
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        data-invalid={invalid ? "" : undefined}
        className={cx(
          styles.trigger,
          styles[size],
          fullWidth && styles.fullWidth,
          className,
        )}
      >
        <SdkSelectValue placeholder={placeholder} className={styles.value} />
        <span className={styles.chevron} aria-hidden="true">
          <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M3.75 5.25L7 8.5l3.25-3.25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </SdkSelectTrigger>

      <SdkSelectContent
        sideOffset={6}
        className={cx(styles.content, contentClassName)}
      >
        {options.map((opt) => (
          <SdkSelectItem
            key={opt.value}
            value={opt.value}
            label={opt.label}
            disabled={opt.disabled}
            className={styles.item}
          >
            <span className={styles.itemMain}>
              <SdkSelectItemText className={styles.itemLabel}>
                {opt.label}
              </SdkSelectItemText>
              {opt.description && (
                <span className={styles.itemDesc}>{opt.description}</span>
              )}
            </span>
            {renderEnd?.(opt)}
            <SdkSelectItemIndicator className={styles.check}>
              <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path
                  d="M3 7.2l2.6 2.6L11 4.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </SdkSelectItemIndicator>
          </SdkSelectItem>
        ))}
      </SdkSelectContent>
    </SdkSelect>
  );
}

export default Select;
