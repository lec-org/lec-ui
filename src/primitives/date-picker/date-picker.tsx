"use client";

import {
  CalendarDay as SdkCalendarDay,
  CalendarGrid as SdkCalendarGrid,
  CalendarHeading as SdkCalendarHeading,
  CalendarNext as SdkCalendarNext,
  CalendarPrevious as SdkCalendarPrevious,
  CalendarWeekday as SdkCalendarWeekday,
  CalendarWeekdays as SdkCalendarWeekdays,
  CalendarWeeks as SdkCalendarWeeks,
  DatePicker as SdkDatePicker,
  DatePickerClear as SdkDatePickerClear,
  DatePickerContent as SdkDatePickerContent,
  DatePickerInput as SdkDatePickerInput,
  DatePickerPreset as SdkDatePickerPreset,
  DatePickerTrigger as SdkDatePickerTrigger,
  type DateMatchers,
  type DatePickerValue,
} from "@ui-sdk/react/date-picker";
import { useState } from "react";
import { cx } from "../../utils/cx";
import styles from "./date-picker.module.scss";

export type DatePickerSize = "sm" | "md" | "lg";

/** 快捷日期预设项 */
export interface DatePickerPresetItem<T extends DatePickerValue = string> {
  /** 预设展示文案 */
  label: string;
  /** 预设对应的 ISO 日期或区间值 */
  value: T;
}

export interface DatePickerProps {
  /** 受控值：ISO 日期字符串（YYYY-MM-DD）或 null */
  value?: string | null;
  /** 非受控默认值 */
  defaultValue?: string | null;
  /** 值变更回调 */
  onValueChange?: (value: string | null) => void;
  /** 占位提示 */
  placeholder?: string;
  /** 最小可选 ISO 日期 */
  min?: string;
  /** 最大可选 ISO 日期 */
  max?: string;
  /** 不可选日期匹配规则 */
  unavailable?: DateMatchers;
  /** 语言区域，默认 zh-CN */
  locale?: string;
  /** 一周起始日（0 周日 ~ 6 周六） */
  weekStartsOn?: number;
  /** 尺寸阶梯：sm(30px) / md(36px) / lg(42px) */
  size?: DatePickerSize;
  /** 是否展示清除按钮 */
  clearable?: boolean;
  /** 可选快捷预设列表 */
  presets?: readonly DatePickerPresetItem<string>[];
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
  contentClassName?: string;
}

export type DateRangeValue = [string, string] | null;

export interface DateRangePickerProps {
  /** 受控区间值：[startISO, endISO] 或 null */
  value?: DateRangeValue;
  /** 非受控默认区间值 */
  defaultValue?: DateRangeValue;
  /** 区间值变更回调 */
  onValueChange?: (value: DateRangeValue) => void;
  /** 开始日期占位文案 */
  startPlaceholder?: string;
  /** 结束日期占位文案 */
  endPlaceholder?: string;
  /** 最小可选 ISO 日期 */
  min?: string;
  /** 最大可选 ISO 日期 */
  max?: string;
  /** 最少跨度天数（含起止日） */
  minDays?: number;
  /** 最多跨度天数（含起止日） */
  maxDays?: number;
  /** 不可选日期匹配规则 */
  unavailable?: DateMatchers;
  /** 语言区域，默认 zh-CN */
  locale?: string;
  /** 一周起始日（0 周日 ~ 6 周六） */
  weekStartsOn?: number;
  /** 展示月份数（1 或 2），默认 2 */
  months?: 1 | 2;
  /** 尺寸阶梯 */
  size?: DatePickerSize;
  /** 是否展示清除按钮 */
  clearable?: boolean;
  /** 可选区间快捷预设 */
  presets?: readonly DatePickerPresetItem<[string, string]>[];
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
  startName?: string;
  endName?: string;
  /** 开始输入无障碍名称 */
  startAriaLabel?: string;
  /** 结束输入无障碍名称 */
  endAriaLabel?: string;
  className?: string;
  contentClassName?: string;
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="3.25"
        width="12"
        height="10.75"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M5.25 1.75v2.5M10.75 1.75v2.5M2 6.75h12"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M8.75 3.5L5.25 7l3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M5.25 3.5L8.75 7l-3.5 3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M4 4l6 6M10 4l-6 6"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CalendarMonthGrid({ offset = 0 }: { offset?: number }) {
  return (
    <SdkCalendarGrid offset={offset} className={styles.grid}>
      <SdkCalendarWeekdays className={styles.weekdays}>
        {(index) => (
          <SdkCalendarWeekday index={index} className={styles.weekday} />
        )}
      </SdkCalendarWeekdays>
      <SdkCalendarWeeks className={styles.weeks}>
        {(cell) => (
          <SdkCalendarDay value={cell.date} className={styles.day}>
            <span className={styles.dayInner}>
              {Number(cell.date.slice(8, 10))}
            </span>
          </SdkCalendarDay>
        )}
      </SdkCalendarWeeks>
    </SdkCalendarGrid>
  );
}

/**
 * macOS 27 内容区无玻璃日期选择器（基于 `@ui-sdk/react/date-picker`，零 WebGL）。
 *
 * 支持直接键盘输入（自动按区域解析并格式化）与弹出月历选择，输出标准 ISO 字符串（`YYYY-MM-DD`），
 * 无需额外引入第三方日期库，具备等宽数字对齐（`tabular-nums`）与深色高对比层级。
 */
export function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "YYYY/MM/DD",
  min,
  max,
  unavailable,
  locale = "zh-CN",
  weekStartsOn = 1,
  size = "md",
  clearable = true,
  presets,
  disabled = false,
  readOnly = false,
  invalid = false,
  required = false,
  name,
  "aria-label": ariaLabel = "选择日期",
  className,
  contentClassName,
}: DatePickerProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);

  return (
    <SdkDatePicker
      mode="single"
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange
          ? (next) =>
              onValueChange(typeof next === "string" ? next : null)
          : undefined
      }
      min={min}
      max={max}
      unavailable={unavailable}
      locale={locale}
      weekStartsOn={weekStartsOn}
      weekdayFormat="narrow"
      fixedWeeks
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      className={cx(styles.root, className)}
    >
      <div
        ref={setAnchorEl}
        data-invalid={invalid ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        className={cx(styles.field, styles[size])}
      >
        <SdkDatePickerInput
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
          placeholder={placeholder}
          className={styles.input}
        />
        {clearable && !disabled && !readOnly && (
          <SdkDatePickerClear
            aria-label="清除日期"
            className={styles.clearBtn}
          >
            <ClearIcon />
          </SdkDatePickerClear>
        )}
        <SdkDatePickerTrigger
          aria-label="打开日历面板"
          className={styles.triggerBtn}
        >
          <CalendarIcon />
        </SdkDatePickerTrigger>
      </div>

      <SdkDatePickerContent
        anchor={anchorEl}
        align="start"
        sideOffset={6}
        className={cx(styles.content, contentClassName)}
      >
        <div className={styles.header}>
          <SdkCalendarPrevious
            aria-label="上一个月"
            className={styles.navBtn}
          >
            <ChevronLeftIcon />
          </SdkCalendarPrevious>
          <SdkCalendarHeading className={styles.heading} />
          <SdkCalendarNext
            aria-label="下一个月"
            className={styles.navBtn}
          >
            <ChevronRightIcon />
          </SdkCalendarNext>
        </div>

        <CalendarMonthGrid />

        {presets && presets.length > 0 && (
          <div className={styles.presets}>
            {presets.map((preset) => (
              <SdkDatePickerPreset
                key={preset.label}
                value={preset.value}
                className={styles.presetBtn}
              >
                {preset.label}
              </SdkDatePickerPreset>
            ))}
          </div>
        )}
      </SdkDatePickerContent>
    </SdkDatePicker>
  );
}

/**
 * macOS 27 内容区无玻璃日期区间选择器（支持双月并排、悬停区间预览、快捷预设）。
 *
 * 值结构为 `[startISO, endISO] | null`，完整支持键盘输入起止日期、方向键跨月漫游与表单校验。
 */
export function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  startPlaceholder = "开始日期",
  endPlaceholder = "结束日期",
  min,
  max,
  minDays,
  maxDays,
  unavailable,
  locale = "zh-CN",
  weekStartsOn = 1,
  months = 2,
  size = "md",
  clearable = true,
  presets,
  disabled = false,
  readOnly = false,
  invalid = false,
  required = false,
  name,
  startName,
  endName,
  startAriaLabel = "开始日期",
  endAriaLabel = "结束日期",
  className,
  contentClassName,
}: DateRangePickerProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);

  return (
    <SdkDatePicker
      mode="range"
      months={months}
      pageBy="month"
      value={value}
      defaultValue={defaultValue}
      onValueChange={
        onValueChange
          ? (next) =>
              onValueChange(
                Array.isArray(next) && next.length === 2
                  ? [next[0], next[1]]
                  : null,
              )
          : undefined
      }
      min={min}
      max={max}
      minDays={minDays}
      maxDays={maxDays}
      unavailable={unavailable}
      locale={locale}
      weekStartsOn={weekStartsOn}
      weekdayFormat="narrow"
      fixedWeeks
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
      startName={startName}
      endName={endName}
      className={cx(styles.root, className)}
    >
      <div
        ref={setAnchorEl}
        data-invalid={invalid ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        className={cx(styles.field, styles.rangeField, styles[size])}
      >
        <SdkDatePickerInput
          aria-label={startAriaLabel}
          aria-invalid={invalid || undefined}
          placeholder={startPlaceholder}
          className={styles.input}
        />
        <span className={styles.rangeSep} aria-hidden="true">
          <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M3 7h8M8.25 4.25L11 7l-2.75 2.75"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <SdkDatePickerInput
          end
          aria-label={endAriaLabel}
          aria-invalid={invalid || undefined}
          placeholder={endPlaceholder}
          className={styles.input}
        />
        {clearable && !disabled && !readOnly && (
          <SdkDatePickerClear
            aria-label="清除日期区间"
            className={styles.clearBtn}
          >
            <ClearIcon />
          </SdkDatePickerClear>
        )}
        <SdkDatePickerTrigger
          aria-label="打开区间日历面板"
          className={styles.triggerBtn}
        >
          <CalendarIcon />
        </SdkDatePickerTrigger>
      </div>

      <SdkDatePickerContent
        anchor={anchorEl}
        align="start"
        sideOffset={6}
        className={cx(styles.content, contentClassName)}
      >
        <div className={styles.header}>
          <SdkCalendarPrevious
            aria-label="上一个月"
            className={styles.navBtn}
          >
            <ChevronLeftIcon />
          </SdkCalendarPrevious>
          <SdkCalendarHeading className={styles.heading} />
          <SdkCalendarNext
            aria-label="下一个月"
            className={styles.navBtn}
          >
            <ChevronRightIcon />
          </SdkCalendarNext>
        </div>

        <div className={styles.gridsRow}>
          <CalendarMonthGrid offset={0} />
          {months === 2 && <CalendarMonthGrid offset={1} />}
        </div>

        {presets && presets.length > 0 && (
          <div className={styles.presets}>
            {presets.map((preset) => (
              <SdkDatePickerPreset
                key={preset.label}
                value={preset.value}
                className={styles.presetBtn}
              >
                {preset.label}
              </SdkDatePickerPreset>
            ))}
          </div>
        )}
      </SdkDatePickerContent>
    </SdkDatePicker>
  );
}

export default DatePicker;
