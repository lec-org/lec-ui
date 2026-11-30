"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select";
import type { CSSProperties, ReactNode } from "react";

import {
  GlassPopupAnchor,
  GlassPopupSurface,
  useGlassPopup,
} from "../../engine/glass-popup";
import { cx } from "../../utils/cx";
import styles from "./select.module.scss";

export interface GlassSelectOption {
  /** 选项唯一值。 */
  value: string;
  /** 展示文案或节点。 */
  label: ReactNode;
  /** 是否禁用该选项。 */
  disabled?: boolean;
}

export interface GlassSelectProps {
  /** 字段标签，同时作为无障碍关联标签。 */
  label?: ReactNode;
  /** 选项列表。 */
  options: readonly GlassSelectOption[];
  /** 受控值，`null` 表示未选。 */
  value?: string | null;
  /** 非受控默认值。 */
  defaultValue?: string | null;
  /** 值变化回调。 */
  onValueChange?: (value: string | null) => void;
  /** 占位提示文案。 */
  placeholder?: string;
  /** 禁用状态。 */
  disabled?: boolean;
  /** 表单提交字段名。 */
  name?: string;
  className?: string;
}

/**
 * 液态玻璃选择器原子（Stretch）。
 *
 * 行为由 `@ui-sdk/react/select` 托管（键盘巡航、typeahead、Top Layer、ARIA 与表单提交）；
 * 展开时下拉面板从触发按钮中拉出液态脖颈并扯断回弹（`GOOEY`），关闭时原路回流。
 */
export function GlassSelect({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "请选择",
  disabled,
  name,
  className,
}: GlassSelectProps) {
  const popup = useGlassPopup({ matchWidth: true });
  const controlled = value !== undefined ? { value } : {};
  const initial = defaultValue !== undefined ? { defaultValue } : {};

  return (
    <Select
      {...controlled}
      {...initial}
      onValueChange={(next: unknown) =>
        onValueChange?.((next as string | null) ?? null)
      }
      placeholder={placeholder}
      disabled={disabled}
      name={name}
    >
      <div className={cx(styles.field, className)}>
        {label != null && (
          <SelectLabel className={styles.label}>{label}</SelectLabel>
        )}
        <SelectTrigger data-glass-host="" className={styles.trigger}>
          <GlassPopupAnchor popup={popup} />
          <SelectValue />
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.chevron}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </SelectTrigger>
      </div>
      <SelectContent
        data-glass-popup=""
        data-glass-skip=""
        sideOffset={12}
        className={styles.content}
      >
        <GlassPopupSurface popup={popup} />
        <SelectList className={styles.list}>
          {options.map((option, index) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
              style={{ "--glass-i": index } as CSSProperties}
              className={styles.item}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectList>
      </SelectContent>
    </Select>
  );
}

export default GlassSelect;
