"use client";

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@ui-sdk/react/segmented-control";
import { useState, type ReactNode } from "react";

import { GlassLens } from "../../engine/glass-lens";
import { cx } from "../../utils/cx";
import styles from "./tabs.module.scss";

export type GlassTabsSize = "sm" | "md" | "lg";

export interface GlassTabOption<T extends string = string> {
  /** 选项唯一值。 */
  value: T;
  /** 展示文案。 */
  label?: ReactNode;
  /** 可选前置图标。 */
  icon?: ReactNode;
  /** 是否禁用该选项。 */
  disabled?: boolean;
  /** 仅展示图标时必须提供的无障碍名称。 */
  "aria-label"?: string;
}

export interface GlassTabsProps<T extends string = string> {
  /** 选项集合。 */
  options: readonly GlassTabOption<T>[];
  /** 受控当前值；传 `null` 表示未选中。 */
  value?: T | null;
  /** 非受控初始值。 */
  defaultValue?: T | null;
  /** 选中值变更回调。 */
  onValueChange?: (value: T) => void;
  /** 无障碍分组名称（WAI-ARIA radiogroup 必需）。 */
  "aria-label": string;
  /** 表单字段名：配合隐藏原生 radio 自动参与表单提交与重置。 */
  name?: string;
  /** 尺寸阶梯：`sm`(28px) / `md`(32px) / `lg`(40px)。 */
  size?: GlassTabsSize;
  /** 禁用整个分段控件。 */
  disabled?: boolean;
  /** 自定义静止态高亮胶囊样式类，其 CSS 背景色与圆角会被 GlassLens 自动采样。 */
  highlightClassName?: string;
  className?: string;
}

/**
 * 液态玻璃分段控制器 / 标签栏原子（Travel）。
 *
 * 行为由 `@ui-sdk/react/segmented-control` 托管（单 Tab 焦停点、方向键巡航、隐藏表单 input）；
 * 切换或按住拖拽时，选中高亮化为通透放大玻璃透镜滑过各选项，落位后再柔和雾化回静止态。
 */
export function GlassTabs<T extends string = string>({
  options,
  value,
  defaultValue = null,
  onValueChange,
  name,
  size = "md",
  disabled,
  highlightClassName,
  className,
  ...aria
}: GlassTabsProps<T>) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState<T | null>(defaultValue);
  const currentValue = isControlled ? value : innerValue;

  const handleChange = (next: T | null) => {
    if (next === null) return;
    if (!isControlled) setInnerValue(next);
    onValueChange?.(next);
  };

  return (
    <SegmentedControl<T>
      aria-label={aria["aria-label"]}
      value={currentValue}
      onValueChange={handleChange}
      name={name}
      disabled={disabled}
      data-glass-host=""
      className={cx(styles.root, className)}
    >
      <GlassLens value={currentValue} disabled={disabled} />
      {options.map((option) => {
        const selected = option.value === currentValue;
        return (
          <SegmentedControlItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
            aria-label={option["aria-label"]}
            className={cx(styles.item, styles[size])}
          >
            {selected && (
              <span
                aria-hidden="true"
                data-glass-highlight=""
                className={cx(styles.highlight, highlightClassName)}
              />
            )}
            {option.icon != null && (
              <span className={styles.content}>{option.icon}</span>
            )}
            {option.label !== undefined &&
              option.label !== null &&
              option.label !== "" && (
                <span className={styles.content}>{option.label}</span>
              )}
          </SegmentedControlItem>
        );
      })}
    </SegmentedControl>
  );
}

export default GlassTabs;
