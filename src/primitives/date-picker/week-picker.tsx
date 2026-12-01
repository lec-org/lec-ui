"use client";

import type { DateMatchers } from "@ui-sdk/react/calendar";
import { useState } from "react";
import { CalendarIcon, XIcon } from "../../icons";
import { cx } from "../../utils/cx";
import { Button } from "../button";
import { Calendar } from "../calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import type { DatePickerSize } from "./date-picker";
import styles from "./date-picker.module.scss";

/** ISO 周元数据 */
export interface IsoWeekInfo {
  /** 标准 ISO 周字符串，例如 `2026-W49` */
  isoWeek: string;
  /** ISO 周年份 */
  year: number;
  /** ISO 周序号（1~53） */
  week: number;
  /** 该周周一 ISO 日期（YYYY-MM-DD） */
  startDate: string;
  /** 该周周日 ISO 日期（YYYY-MM-DD） */
  endDate: string;
}

export interface WeekPickerProps {
  /** 受控值：标准 ISO 周字符串（`YYYY-Www`，如 `2026-W49`）或 null */
  value?: string | null;
  /** 非受控默认值 */
  defaultValue?: string | null;
  /** 值变更回调（同时回传解析后的起止周一/周日信息） */
  onValueChange?: (value: string | null, info: IsoWeekInfo | null) => void;
  /** 占位提示 */
  placeholder?: string;
  /** 自定义已选周的展示文本 */
  formatLabel?: (info: IsoWeekInfo) => string;
  /** 最小可选 ISO 日期（YYYY-MM-DD） */
  min?: string;
  /** 最大可选 ISO 日期（YYYY-MM-DD） */
  max?: string;
  /** 不可选日期匹配规则 */
  unavailable?: DateMatchers;
  /** 语言区域，默认 zh-CN */
  locale?: string;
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

function formatUtcDate(d: Date): string {
  return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
}

/** 由 ISO 日期（YYYY-MM-DD）计算所属 ISO 8601 周（周一至周日） */
export function isoDateToWeekInfo(isoDate: string): IsoWeekInfo | null {
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const da = Number(m[3]);
  const utc = new Date(Date.UTC(y, mo - 1, da));
  if (Number.isNaN(utc.getTime())) return null;

  // ISO 星期：周一=1 ... 周日=7
  const dow = utc.getUTCDay() || 7;
  const monday = new Date(utc);
  monday.setUTCDate(utc.getUTCDate() - dow + 1);
  const sunday = new Date(monday);
  sunday.setUTCDate(monday.getUTCDate() + 6);

  // 该周周四决定 ISO 周年份
  const thursday = new Date(monday);
  thursday.setUTCDate(monday.getUTCDate() + 3);
  const isoYear = thursday.getUTCFullYear();
  const jan4 = new Date(Date.UTC(isoYear, 0, 4));
  const jan4Dow = jan4.getUTCDay() || 7;
  const week1Monday = new Date(jan4);
  week1Monday.setUTCDate(jan4.getUTCDate() - jan4Dow + 1);
  const week =
    Math.round((monday.getTime() - week1Monday.getTime()) / (7 * 86400000)) + 1;

  return {
    isoWeek: `${isoYear}-W${pad2(week)}`,
    year: isoYear,
    week,
    startDate: formatUtcDate(monday),
    endDate: formatUtcDate(sunday),
  };
}

/** 由标准 ISO 周（YYYY-Www）反推周一至周日起止日期 */
export function parseIsoWeek(isoWeek: string | null | undefined): IsoWeekInfo | null {
  if (!isoWeek) return null;
  const m = isoWeek.trim().match(/^(\d{4})-W(\d{2})$/i);
  if (!m) return null;
  const year = Number(m[1]);
  const week = Number(m[2]);
  if (week < 1 || week > 53) return null;

  const jan4 = new Date(Date.UTC(year, 0, 4));
  const jan4Dow = jan4.getUTCDay() || 7;
  const week1Monday = new Date(jan4);
  week1Monday.setUTCDate(jan4.getUTCDate() - jan4Dow + 1);

  const monday = new Date(week1Monday);
  monday.setUTCDate(week1Monday.getUTCDate() + (week - 1) * 7);
  return isoDateToWeekInfo(formatUtcDate(monday));
}

function defaultFormatWeek(info: IsoWeekInfo): string {
  const start = info.startDate.slice(5).replace("-", "/");
  const end = info.endDate.slice(5).replace("-", "/");
  return `${info.year} 年第 ${info.week} 周 (${start}–${end})`;
}

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

/**
 * Apple HIG 选择和输入 · ISO 周选择器（零 WebGL，替代原生 `<input type="week">`）。
 * 点击月历中任意一天自动整周吸附高亮（周一至周日），输出标准 `YYYY-Www` 字符串与起止日期。
 */
export function WeekPicker({
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "选择周次",
  formatLabel = defaultFormatWeek,
  min,
  max,
  unavailable,
  locale = "zh-CN",
  size = "md",
  clearable = true,
  disabled = false,
  readOnly = false,
  invalid = false,
  name,
  "aria-label": ariaLabel = "选择周次",
  className,
  contentClassName,
}: WeekPickerProps) {
  const [open, setOpen] = useState(false);
  const [innerValue, setInnerValue] = useState<string | null>(defaultValue);
  const current = value !== undefined ? value : innerValue;
  const info = parseIsoWeek(current);

  const commitInfo = (nextInfo: IsoWeekInfo | null) => {
    const nextVal = nextInfo?.isoWeek ?? null;
    if (value === undefined) setInnerValue(nextVal);
    onValueChange?.(nextVal, nextInfo);
  };

  const handleDaySelect = (nextVal: unknown) => {
    // 使用 range 模式让已选整周以连续胶囊呈现；点击任意一天时取新锚点并吸附为该周 [周一, 周日]
    let pickedIso: string | null = null;
    if (typeof nextVal === "string") {
      pickedIso = nextVal;
    } else if (Array.isArray(nextVal) && nextVal.length > 0) {
      pickedIso =
        typeof nextVal[0] === "string"
          ? nextVal[0]
          : typeof nextVal[1] === "string"
            ? nextVal[1]
            : null;
    }
    if (!pickedIso) return;
    const nextInfo = isoDateToWeekInfo(pickedIso);
    commitInfo(nextInfo);
    setOpen(false);
  };

  const displayText = info ? formatLabel(info) : "";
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
              aria-label="清除周次"
              className={styles.clearBtn}
              onClick={() => commitInfo(null)}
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
            mode="range"
            value={info ? [info.startDate, info.endDate] : null}
            onValueChange={handleDaySelect}
            min={min}
            max={max}
            unavailable={unavailable}
            locale={locale}
            weekStartsOn={1}
            defaultMonth={info ? info.startDate.slice(0, 7) : undefined}
          />

          <div className={styles.weekFooter}>
            <span className={styles.weekFooterHint}>
              {info ? `${info.isoWeek}（周一至周日）` : "点击任意日期选中整周"}
            </span>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                commitInfo(isoDateToWeekInfo(todayIso()));
                setOpen(false);
              }}
            >
              本周
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
