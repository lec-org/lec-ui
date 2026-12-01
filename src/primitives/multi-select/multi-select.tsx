"use client";

import { useMemo, useState, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import {
  Combobox,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxClear,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxList,
  ComboboxTrigger,
  type ComboboxSize,
} from "../combobox";
import styles from "./multi-select.module.scss";

/** 多选下拉单条候选项 */
export interface MultiSelectOption {
  /** 唯一值 */
  value: string;
  /** 展示标签 */
  label: string;
  /** 可选副说明 */
  description?: string;
  /** 可选前置图标/头像 */
  icon?: ReactNode;
  /** 是否禁用该选项 */
  disabled?: boolean;
}

export interface MultiSelectProps {
  /** 候选项列表 */
  options: readonly MultiSelectOption[];
  /** 受控选中值数组 */
  value?: string[];
  /** 非受控默认选中值数组 */
  defaultValue?: string[];
  /** 选中数组变更回调 */
  onValueChange?: (values: string[]) => void;
  /** 占位提示 */
  placeholder?: string;
  /** 无匹配项时的空态文案，默认「无匹配选项」 */
  emptyText?: string;
  /** 最多允许选择的数量（超出时其余未选项自动禁用） */
  maxValues?: number;
  /** 是否允许一键清空全部，默认 true */
  clearable?: boolean;
  /** 高度档位：sm / md / lg，默认 md */
  size?: ComboboxSize;
  /** 禁用态 */
  disabled?: boolean;
  /** 错误态 */
  invalid?: boolean;
  /** 表单字段名 */
  name?: string;
  /** 无障碍名称 */
  "aria-label"?: string;
  className?: string;
  contentClassName?: string;
}

/**
 * Apple HIG 选择和输入 · 开箱即用多选下拉框（零 WebGL）。
 * 基于本库 `Combobox` + `ComboboxChips` 封装，内置关键词搜索、已选胶囊删除、上限控制与全键盘导航。
 */
export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "选择或搜索多项…",
  emptyText = "无匹配选项",
  maxValues,
  clearable = true,
  size = "md",
  disabled = false,
  invalid = false,
  name,
  "aria-label": ariaLabel = "多选下拉框",
  className,
  contentClassName,
}: MultiSelectProps) {
  const [innerValues, setInnerValues] = useState<string[]>(defaultValue);
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const selectedValues = value !== undefined ? value : innerValues;

  const optionMap = useMemo(() => {
    const map = new Map<string, MultiSelectOption>();
    for (const opt of options) map.set(opt.value, opt);
    return map;
  }, [options]);

  const selectedItems = useMemo(
    () =>
      selectedValues
        .map((val) => optionMap.get(val))
        .filter((item): item is MultiSelectOption => Boolean(item)),
    [selectedValues, optionMap],
  );

  const reachedLimit =
    typeof maxValues === "number" &&
    maxValues > 0 &&
    selectedValues.length >= maxValues;

  const handleChange = (next: readonly string[] | null) => {
    const raw = next ? [...next] : [];
    const trimmed =
      typeof maxValues === "number" && maxValues > 0
        ? raw.slice(0, maxValues)
        : raw;
    if (value === undefined) setInnerValues(trimmed);
    onValueChange?.(trimmed);
  };

  return (
    <div
      className={cx(styles.root, className)}
      data-invalid={invalid ? "" : undefined}
      data-disabled={disabled ? "" : undefined}
    >
      {name &&
        selectedValues.map((val) => (
          <input key={val} type="hidden" name={name} value={val} />
        ))}
      <Combobox<string, true>
        multiple
        value={selectedValues}
        onValueChange={handleChange}
        disabled={disabled}
      >
        <div
          ref={setAnchorEl}
          className={cx(
            styles.control,
            styles[size],
            invalid && styles.invalid,
            disabled && styles.disabled,
          )}
        >
          <ComboboxChips className={styles.chips}>
            {selectedItems.map((item) => (
              <ComboboxChip key={item.value} value={item.value}>
                <span>{item.label}</span>
                {!disabled && <ComboboxChipRemove aria-label={`移除 ${item.label}`} />}
              </ComboboxChip>
            ))}
            <ComboboxInput
              aria-label={ariaLabel}
              aria-invalid={invalid || undefined}
              placeholder={selectedItems.length === 0 ? placeholder : ""}
              className={styles.input}
            />
          </ComboboxChips>
          <div className={styles.actions}>
            {clearable && !disabled && selectedItems.length > 0 && (
              <ComboboxClear aria-label="清空全部已选项" />
            )}
            <ComboboxTrigger aria-label="展开或收起多选列表" />
          </div>
        </div>

        <ComboboxContent
          anchor={anchorEl ?? undefined}
          className={cx(styles.content, contentClassName)}
        >
          <ComboboxList>
            {options.map((item) => {
              const isSelected = selectedValues.includes(item.value);
              const itemDisabled =
                Boolean(item.disabled) || (reachedLimit && !isSelected);
              return (
                <ComboboxItem
                  key={item.value}
                  value={item.value}
                  label={item.label}
                  disabled={itemDisabled}
                >
                  {item.icon && (
                    <span className={styles.itemIcon} aria-hidden="true">
                      {item.icon}
                    </span>
                  )}
                  <span className={styles.itemBody}>
                    <ComboboxItemText className={styles.itemLabel}>
                      {item.label}
                    </ComboboxItemText>
                    {item.description && (
                      <span className={styles.itemDesc}>{item.description}</span>
                    )}
                  </span>
                  <ComboboxItemIndicator />
                </ComboboxItem>
              );
            })}
          </ComboboxList>
          <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
