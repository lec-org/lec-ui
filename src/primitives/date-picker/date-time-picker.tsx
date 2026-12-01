"use client";

import type { DateMatchers } from "@ui-sdk/react/calendar";
import { useState } from "react";
import { CalendarIcon, ClockIcon, XIcon } from "../../icons";
import { cx } from "../../utils/cx";
import { Button } from "../button";
import { Calendar } from "../calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { TimeInput } from "../time-input";
import type { DatePickerSize } from "./date-picker";
import styles from "./date-picker.module.scss";

export type DateTimeGranularity = "minute" | "second";

export interface DateTimePickerProps {
  /** 受控值：本地 ISO 日期时间字符串（`YYYY-MM-DDTHH:mm` 或 `YYYY-MM-DDTHH:mm:ss`）或 null */
  value?: string | null;
  /** 非受控默认值 */
  defaultValue?: string | null;
  /** 值变更回调 */
  onValueChange?: (value: string | null) => void;
  /** 占位提示 */
  placeholder?: string;
  /** 时间精度：minute（默认，YYYY-MM-DDTHH:mm）或 second */
  granularity?: DateTimeGranularity;
  /** 最小可选 ISO 日期（YYYY-MM-DD） */
  min?: string;
  /** 最大可选 ISO 日期（YYYY-MM-DD） */
  max?: string;
  /** 不可选日期匹配规则 */
  unavailable?: DateMatchers;
  /** 语言区域，默认 zh-CN */
  locale?: string;
  /** 一周起始日（0 周日 ~ 6 周六），默认 1 */
  weekStartsOn?: number;
  /** 尺寸阶梯：sm / md / lg */
  size?: DatePickerSize;
  /** 是否允许一键清除，默认 true */
  clearable?: boolean;
  /** 禁用态 */
  disabled?: boolean;
  /** 只读态 */
  readOnly?: boolean;
  /** 错误态 */
  invalid?: boolean;
  /** 表单提交隐藏域 name */
  name?: string;
  /** 无障碍名称 */
  "aria-label"?: string;
  className?: string;
  contentClassName?: string;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function parseDateTime(
  raw: string | null | undefined,
  granularity: DateTimeGranularity,
): { date: string | null; time: string } {
  const defaultTime = granularity === "second" ? "09:00:00" : "09:00";
  if (!raw) return { date: null, time: defaultTime };
  const [datePart, rawTime] = raw.trim().split(/[T ]/);
  if (!datePart || !/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
    return { date: null, time: defaultTime };
  }
  const timeMatch = rawTime?.match(/^(\d{2}):(\d{2})(?::(\d{2}))?/);
  if (!timeMatch) return { date: datePart, time: defaultTime };
  const hh = timeMatch[1];
  const mm = timeMatch[2];
  const ss = timeMatch[3] ?? "00";
  return {
    date: datePart,
    time: granularity === "second" ? `${hh}:${mm}:${ss}` : `${hh}:${mm}`,
  };
}

function formatDateTimeDisplay(
  raw: string | null | undefined,
  granularity: DateTimeGranularity,
): string {
  const { date, time } = parseDateTime(raw, granularity);
  if (!date) return "";
  return `${date} ${time}`;
}

function nowDateTime(granularity: DateTimeGranularity): string {
  const d = new Date();
  const date = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const time =
    granularity === "second"
      ? `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`
      : `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
  return `${date}T${time}`;
}

/**
 * Apple HIG 选择和输入 · 日期时间选择器（零 WebGL，替代原生 `<input type="datetime-local">`）。
 * 组合本库 `Popover` + `Calendar`（带 Select 年月快跳）+ `TimeInput` 分段键盘时间输入，
 * 输出标准 `YYYY-MM-DDTHH:mm`（或精确到秒）本地 ISO 字符串。
 */
export function DateTimePicker({
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "选择日期与时间",
  granularity = "minute",
  min,
  max,
  unavailable,
  locale = "zh-CN",
  weekStartsOn = 1,
  size = "md",
  clearable = true,
  disabled = false,
  readOnly = false,
  invalid = false,
  name,
  "aria-label": ariaLabel = "选择日期与时间",
  className,
  contentClassName,
}: DateTimePickerProps) {
  const [open, setOpen] = useState(false);
  const [innerValue, setInnerValue] = useState<string | null>(defaultValue);
  const current = value !== undefined ? value : innerValue;
  const parsed = parseDateTime(current, granularity);

  const commit = (next: string | null) => {
    if (value === undefined) setInnerValue(next);
    onValueChange?.(next);
  };

  const handleDateChange = (nextDate: string | null) => {
    if (!nextDate) {
      commit(null);
      return;
    }
    commit(`${nextDate}T${parsed.time}`);
  };

  const handleTimeChange = (nextTime: string | null) => {
    if (!nextTime) return;
    const baseDate = parsed.date ?? nowDateTime(granularity).slice(0, 10);
    const normalizedTime =
      granularity === "second"
        ? nextTime.length === 5
          ? `${nextTime}:00`
          : nextTime
        : nextTime.slice(0, 5);
    commit(`${baseDate}T${normalizedTime}`);
  };

  const displayText = formatDateTimeDisplay(current, granularity);
  const interactive = !disabled && !readOnly;

  return (
    <div className={cx(styles.root, className)}>
      {name && <input type="hidden" name={name} value={current ?? ""} />}
      <Popover
        open={interactive ? open : false}
        onOpenChange={(next) => {
          if (interactive) setOpen(next);
        }}
      >
        <div
          data-invalid={invalid ? "" : undefined}
          data-disabled={disabled ? "" : undefined}
          className={cx(styles.field, styles.compositeField, styles[size])}
        >
          <PopoverTrigger
            render={
              <button
                type="button"
                disabled={disabled}
                aria-label={ariaLabel}
                aria-invalid={invalid || undefined}
                className={cx(
                  styles.compositeTrigger,
                  !displayText && styles.compositePlaceholder,
                )}
              >
                <span className={styles.compositeText}>
                  {displayText || placeholder}
                </span>
              </button>
            }
          />
          {clearable && interactive && current && (
            <button
              type="button"
              aria-label="清除日期与时间"
              className={styles.clearBtn}
              onClick={() => commit(null)}
            >
              <XIcon size={14} strokeWidth={2} />
            </button>
          )}
          <span className={styles.triggerStaticIcon} aria-hidden="true">
            <CalendarIcon size={16} strokeWidth={1.8} />
          </span>
        </div>

        <PopoverContent
          align="start"
          sideOffset={6}
          className={cx(styles.compositePopover, contentClassName)}
        >
          <Calendar
            size="sm"
            bordered={false}
            captionLayout="dropdown"
            mode="single"
            value={parsed.date}
            onValueChange={(val) =>
              handleDateChange(typeof val === "string" ? val : null)
            }
            min={min}
            max={max}
            unavailable={unavailable}
            locale={locale}
            weekStartsOn={weekStartsOn}
          />

          <div className={styles.timeFooter}>
            <div className={styles.timeInputRow}>
              <span className={styles.timeFooterLabel}>
                <ClockIcon size={13} />
                时间
              </span>
              <TimeInput
                size="sm"
                showIcon={false}
                granularity={granularity}
                value={parsed.time}
                onValueChange={handleTimeChange}
                aria-label="选择具体时间"
              />
            </div>
            <div className={styles.timeFooterActions}>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => commit(nowDateTime(granularity))}
              >
                此刻
              </Button>
              <Button
                size="sm"
                variant="primary"
                onClick={() => setOpen(false)}
              >
                确定
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
