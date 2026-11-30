"use client";

import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox";
import { useState, type CSSProperties, type ReactNode } from "react";
import {
  GlassPopupAnchor,
  GlassPopupSurface,
  useGlassPopup,
} from "../../engine/glass-popup";
import { cx } from "../../utils/cx";
import styles from "./combobox.module.scss";

export interface GlassComboboxOption {
  /** 选项唯一值 */
  value: string;
  /** 选项展示名称（同时作为输入过滤匹配文本） */
  label: string;
  /** 辅助说明（如 Handle / 届别 / 集群名） */
  description?: ReactNode;
  /** 前置图标或头像节点 */
  icon?: ReactNode;
  /** 是否禁用该选项 */
  disabled?: boolean;
}

export type GlassComboboxSize = "sm" | "md";

export interface GlassComboboxProps {
  /** 字段标签，同时作为无障碍关联标签 */
  label?: ReactNode;
  /** 可搜索选项列表 */
  options: readonly GlassComboboxOption[];
  /** 受控选中值，`null` 表示未选 */
  value?: string | null;
  /** 非受控默认值 */
  defaultValue?: string | null;
  /** 选中值变更回调 */
  onValueChange?: (value: string | null) => void;
  /** 输入占位提示文案 */
  placeholder?: string;
  /** 无匹配项时的空态文案 */
  emptyText?: ReactNode;
  /** 胶囊输入框尺寸：sm（38px）/ md（46px 默认） */
  size?: GlassComboboxSize;
  /** 是否禁用 */
  disabled?: boolean;
  /** 表单提交字段名 */
  name?: string;
  className?: string;
}

/**
 * 液态玻璃可搜索下拉选择器（Stretch · 与 `GlassSelect` 同源 WebGL2 液态拉伸物理引擎）。
 *
 * 展开时浮层面板直接从搜索胶囊中拉出液态脖颈、扯断回弹并逐项交错浮现（`--glass-i`），
 * 选中时在落点激发光学压感高光，关闭时沿原路径液态回流；同时支持中文输入法安全过滤与 `<mark>` 高亮。
 */
export function GlassCombobox({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "搜索并选择…",
  emptyText = "未找到匹配选项",
  size = "md",
  disabled,
  name,
  className,
}: GlassComboboxProps) {
  const popup = useGlassPopup({ matchWidth: true, interactiveInput: true });
  const [controlEl, setControlEl] = useState<HTMLDivElement | null>(null);
  const controlled = value !== undefined ? { value } : {};
  const initial = defaultValue !== undefined ? { defaultValue } : {};

  return (
    <Combobox
      {...controlled}
      {...initial}
      onValueChange={(next: unknown) =>
        onValueChange?.((next as string | null) ?? null)
      }
      disabled={disabled}
      name={name}
    >
      <div className={cx(styles.field, className)}>
        {label != null && (
          <ComboboxLabel className={styles.label}>{label}</ComboboxLabel>
        )}
        <div
          ref={setControlEl}
          data-glass-host=""
          className={cx(styles.control, styles[size])}
        >
          <GlassPopupAnchor popup={popup} />
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className={styles.searchIcon}
          >
            <circle
              cx="9"
              cy="9"
              r="5.75"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M13.5 13.5L17 17"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <ComboboxInput placeholder={placeholder} className={styles.input} />
          <ComboboxClear aria-label="清空选择" className={styles.iconBtn}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
              <path
                d="M3.25 3.25l6.5 6.5M9.75 3.25l-6.5 6.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </ComboboxClear>
          <ComboboxTrigger
            aria-label="展开选项"
            className={cx(styles.iconBtn, styles.trigger)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3.5 5.25L7 8.75l3.5-3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </ComboboxTrigger>
        </div>
      </div>

      <ComboboxContent
        data-glass-popup=""
        data-glass-skip=""
        anchor={controlEl ?? undefined}
        sideOffset={12}
        className={styles.content}
      >
        <GlassPopupSurface popup={popup} />
        <ComboboxList className={styles.list}>
          {options.map((opt, index) => (
            <ComboboxItem
              key={opt.value}
              value={opt.value}
              label={opt.label}
              disabled={opt.disabled}
              style={{ "--glass-i": index } as CSSProperties}
              className={styles.item}
            >
              {opt.icon}
              <span className={styles.itemBody}>
                <ComboboxItemText className={styles.itemText}>
                  {opt.label}
                </ComboboxItemText>
                {opt.description != null && (
                  <span className={styles.itemDesc}>{opt.description}</span>
                )}
              </span>
              <ComboboxItemIndicator className={styles.indicator}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M3 7.2l2.6 2.6L11 4.4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </ComboboxItemIndicator>
            </ComboboxItem>
          ))}
        </ComboboxList>
        <ComboboxEmpty className={styles.empty}>{emptyText}</ComboboxEmpty>
      </ComboboxContent>
    </Combobox>
  );
}

export default GlassCombobox;
