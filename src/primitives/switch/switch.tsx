"use client";

import {
  Switch as SdkSwitch,
  SwitchThumb as SdkSwitchThumb,
} from "@ui-sdk/react/switch";
import { useId, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./switch.module.scss";

export type SwitchSize = "sm" | "md";

export interface SwitchProps {
  /** 受控开关态 */
  checked?: boolean;
  /** 非受控默认开关态 */
  defaultChecked?: boolean;
  /** 开关状态变更回调 */
  onCheckedChange?: (checked: boolean) => void;
  /** 关联文案标签 */
  label?: ReactNode;
  /** 辅助说明文案 */
  description?: ReactNode;
  /** 标签位置：right（默认）或 left */
  labelSide?: "left" | "right";
  /** 尺寸规格：sm(20px高) / md(24px高) */
  size?: SwitchSize;
  /** 禁用态 */
  disabled?: boolean;
  /** 只读态 */
  readOnly?: boolean;
  /** 错误态 */
  invalid?: boolean;
  /** 表单字段名 */
  name?: string;
  /** 无障碍标签（无可见 label 时必填） */
  "aria-label"?: string;
  className?: string;
}

/**
 * macOS 27 内容区无玻璃开关原语（基于 `@ui-sdk/react/switch`，零 WebGL）。
 *
 * 按下时拇指呈现 Apple 原生横向弹性拉长，松手沿平滑曲线落位，适合大表单与密集设置面板。
 */
export function Switch({
  checked,
  defaultChecked,
  onCheckedChange,
  label,
  description,
  labelSide = "right",
  size = "md",
  disabled = false,
  readOnly = false,
  invalid = false,
  name,
  "aria-label": ariaLabel,
  className,
}: SwitchProps) {
  const id = useId();
  const control = (
    <SdkSwitch
      id={id}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={
        onCheckedChange ? (next) => onCheckedChange(next) : undefined
      }
      disabled={disabled}
      readOnly={readOnly}
      name={name}
      aria-label={label == null ? ariaLabel : undefined}
      aria-invalid={invalid || undefined}
      data-invalid={invalid ? "" : undefined}
      className={cx(styles.track, styles[size])}
    >
      <SdkSwitchThumb className={styles.thumb} />
    </SdkSwitch>
  );

  if (label == null && description == null) {
    return (
      <span className={cx(styles.soloWrap, className)}>{control}</span>
    );
  }

  return (
    <label
      htmlFor={id}
      className={cx(
        styles.row,
        labelSide === "left" && styles.reverse,
        className,
      )}
    >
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

export default Switch;
