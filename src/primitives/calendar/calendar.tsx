"use client";

import {
  Calendar as SdkCalendar,
  CalendarDay as SdkCalendarDay,
  CalendarGrid as SdkCalendarGrid,
  CalendarHeading as SdkCalendarHeading,
  CalendarNext as SdkCalendarNext,
  CalendarPrevious as SdkCalendarPrevious,
  CalendarWeekday as SdkCalendarWeekday,
  CalendarWeekdays as SdkCalendarWeekdays,
  CalendarWeeks as SdkCalendarWeeks,
  createCalendarController,
  type CalendarController,
  type CalendarGridCell,
  type CalendarMode,
  type CalendarValue,
  type DateMatchers,
} from "@ui-sdk/react/calendar";
import { useMemo, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "../../icons";
import { cx } from "../../utils/cx";
import { Select, type SelectOption } from "../select";
import styles from "./calendar.module.scss";

/** 内联月历尺寸档位：sm 适合侧边栏迷你月历与表格弹层，md 适合独立展示面板 */
export type CalendarSize = "sm" | "md";

/** 月份标题区交互形态：label 纯标题，dropdown 支持年月下拉快速跳转 */
export type CalendarCaptionLayout = "label" | "dropdown";

/** 日期单元格底部语义标记点配色 */
export type CalendarMarkerTone =
  | "brand"
  | "neutral"
  | "success"
  | "warning"
  | "danger";

/** 单枚日期事件标记点配置 */
export interface CalendarDayMarker {
  /** 语义色调，默认 brand */
  tone?: CalendarMarkerTone;
  /** 可选自定义色值（优先于 tone，适用于用户自选日程颜色） */
  color?: string;
  /** 可选无障碍提示标题 */
  label?: string;
}

export type CalendarDayMarkerInput =
  | boolean
  | CalendarMarkerTone
  | CalendarDayMarker
  | readonly (CalendarMarkerTone | CalendarDayMarker)[];

export interface CalendarProps {
  /** 选择模式：single（单日）/ range（区间）/ multiple（多日），默认 single */
  mode?: CalendarMode;
  /** 受控值：single 为 `YYYY-MM-DD | null`，range 为 `[start, end] | null`，multiple 为 `string[]` */
  value?: CalendarValue;
  /** 非受控默认值 */
  defaultValue?: CalendarValue;
  /** 值变更回调 */
  onValueChange?: (value: CalendarValue) => void;
  /** 受控当前展示月份（`YYYY-MM`） */
  month?: string;
  /** 非受控默认展示月份（`YYYY-MM`） */
  defaultMonth?: string;
  /** 展示月份变更回调 */
  onMonthChange?: (month: string) => void;
  /** 最小可选 ISO 日期（`YYYY-MM-DD`） */
  min?: string;
  /** 最大可选 ISO 日期（`YYYY-MM-DD`） */
  max?: string;
  /** 不可选日期匹配规则（支持数组、区间、星期、函数等） */
  unavailable?: DateMatchers;
  /** 区间模式最少跨度天数（含起止日） */
  minDays?: number;
  /** 区间模式最多跨度天数（含起止日） */
  maxDays?: number;
  /** 区间是否允许跨越不可选日期 */
  allowUnavailable?: boolean;
  /** 单选模式下再次点击已选日期是否取消选中，默认 false */
  deselectable?: boolean;
  /** 并排展示的月份数量（如 1 或 2），默认 1 */
  months?: number;
  /** 翻页步进：month（每次翻 1 月）或 page（翻整组月份），默认 month */
  pageBy?: "month" | "page";
  /** 标题栏形态：label（纯文本）或 dropdown（基于本库 Select 的带物理动效年月快跳），默认 label */
  captionLayout?: CalendarCaptionLayout;
  /** 尺寸档位：sm（迷你月历）/ md（标准月历），默认 md */
  size?: CalendarSize;
  /** 是否显示卡片外框与阴影，嵌入外部 Popover 或侧栏时可设为 false，默认 true */
  bordered?: boolean;
  /** 语言区域，默认 zh-CN */
  locale?: string;
  /** 一周起始日（0 周日 ~ 6 周六），默认 1（周一） */
  weekStartsOn?: number;
  /** 星期列标题格式，默认 narrow */
  weekdayFormat?: "narrow" | "short" | "long";
  /** 固定 6 行防止切月高度抖动，默认 true */
  fixedWeeks?: boolean;
  /** 是否显示相邻月补齐日期，默认 true */
  showOutsideDays?: boolean;
  /** 指定“今天”的 ISO 日期（便于测试或指定时区） */
  today?: string;
  /** 时区名称，如 `Asia/Shanghai` */
  timeZone?: string;
  /** 是否在底部显示「今天」快捷跳转按钮 */
  showTodayButton?: boolean;
  /** 「今天」按钮文案，默认「今天」 */
  todayLabel?: string;
  /** 点击「今天」时是否同时选中今天（仅 single 模式生效），默认 true */
  selectTodayOnJump?: boolean;
  /** 日期标记映射表（key 为 `YYYY-MM-DD`，每个日期最多展示 3 枚圆点） */
  markers?: Readonly<Record<string, CalendarDayMarkerInput>>;
  /** 自定义日格内容渲染（传入后接管日期数字与标记区域） */
  renderDay?: (cell: CalendarGridCell) => ReactNode;
  /** 底部扩展内容插槽（如日程图例、清除按钮） */
  footer?: ReactNode;
  /** 外部编程控制器（通过 `createCalendarController()` 创建） */
  controller?: CalendarController;
  /** 禁用态 */
  disabled?: boolean;
  /** 只读态（允许键盘浏览但不修改值） */
  readOnly?: boolean;
  /** 无障碍区域标签 */
  "aria-label"?: string;
  className?: string;
}

/** 获取本地 ISO 日期（YYYY-MM-DD） */
function getTodayISO(explicitToday?: string): string {
  if (explicitToday) return explicitToday;
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** 解析 YYYY-MM 字符串为数值年月 */
function parseYearMonth(ym: string | undefined, fallbackISO: string): [number, number] {
  const source = ym && /^\d{4}-\d{2}/.test(ym) ? ym : fallbackISO.slice(0, 7);
  return [Number(source.slice(0, 4)), Number(source.slice(5, 7))];
}

/** 将年月限制在 min/max 区间内，避免切换年份后落到不可选月份 */
function clampYearMonth(
  year: number,
  month: number,
  min?: string,
  max?: string,
): string {
  let y = year;
  let m = month;
  if (min && /^\d{4}-\d{2}/.test(min)) {
    const minY = Number(min.slice(0, 4));
    const minM = Number(min.slice(5, 7));
    if (y < minY || (y === minY && m < minM)) {
      y = minY;
      m = minM;
    }
  }
  if (max && /^\d{4}-\d{2}/.test(max)) {
    const maxY = Number(max.slice(0, 4));
    const maxM = Number(max.slice(5, 7));
    if (y > maxY || (y === maxY && m > maxM)) {
      y = maxY;
      m = maxM;
    }
  }
  return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}`;
}

/** 构造年份下拉选项（按 min/max 或当前年 ±10 年范围生成） */
function buildYearOptions(
  activeYear: number,
  locale: string,
  min?: string,
  max?: string,
): SelectOption[] {
  const minYear =
    min && /^\d{4}/.test(min) ? Number(min.slice(0, 4)) : activeYear - 10;
  const maxYear =
    max && /^\d{4}/.test(max) ? Number(max.slice(0, 4)) : activeYear + 10;
  const start = Math.min(minYear, activeYear);
  const end = Math.max(maxYear, activeYear);
  const isZh = locale.toLowerCase().startsWith("zh");

  const options: SelectOption[] = [];
  for (let y = start; y <= end; y++) {
    options.push({
      value: String(y),
      label: isZh ? `${y}年` : String(y),
    });
  }
  return options;
}

/** 构造 1~12 月下拉选项，并自动禁用超出 min/max 边界的月份 */
function buildMonthOptions(
  activeYear: number,
  locale: string,
  min?: string,
  max?: string,
): SelectOption[] {
  const minYm = min && /^\d{4}-\d{2}/.test(min) ? min.slice(0, 7) : null;
  const maxYm = max && /^\d{4}-\d{2}/.test(max) ? max.slice(0, 7) : null;

  let formatter: Intl.DateTimeFormat | null = null;
  try {
    formatter = new Intl.DateTimeFormat(locale, { month: "long" });
  } catch {
    formatter = null;
  }

  return Array.from({ length: 12 }, (_, idx) => {
    const m = idx + 1;
    const mStr = String(m).padStart(2, "0");
    const ym = `${String(activeYear).padStart(4, "0")}-${mStr}`;
    const label = formatter
      ? formatter.format(new Date(2026, idx, 1))
      : `${m}月`;
    const isDisabled =
      (minYm !== null && ym < minYm) || (maxYm !== null && ym > maxYm);

    return {
      value: mStr,
      label,
      disabled: isDisabled,
    };
  });
}

/** 归一化单个日期的事件标记点配置（最多保留 3 枚，防止迷你日格拥挤） */
function normalizeMarkers(
  input: CalendarDayMarkerInput | undefined,
): CalendarDayMarker[] {
  if (!input) return [];
  if (input === true) return [{ tone: "brand" }];
  if (typeof input === "string") return [{ tone: input }];
  if (Array.isArray(input)) {
    return input.slice(0, 3).map((item) =>
      typeof item === "string" ? { tone: item } : item,
    );
  }
  return [input as CalendarDayMarker];
}

function markerToneClass(
  tone: CalendarMarkerTone | undefined,
): string | undefined {
  switch (tone) {
    case "neutral":
      return styles.markerNeutral;
    case "success":
      return styles.markerSuccess;
    case "warning":
      return styles.markerWarning;
    case "danger":
      return styles.markerDanger;
    default:
      return undefined;
  }
}

/** 按偏移月份生成副标题（仅多月并排时用于区分每个月网格） */
function formatOffsetMonth(
  baseMonth: string | undefined,
  offset: number,
  locale: string,
): string {
  const fallback = getTodayISO().slice(0, 7);
  const [yStr, mStr] = (baseMonth || fallback).split("-");
  const date = new Date(Number(yStr), Number(mStr) - 1 + offset, 1);
  try {
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
    }).format(date);
  } catch {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  }
}

/**
 * Apple HIG · macOS 27 独立内联月历面板（基于 `@ui-sdk/react/calendar`，零 WebGL）。
 *
 * 适用于侧栏常驻迷你月历（`size="sm"`）、多维表格/日程嵌入式日历（`bordered={false}`）
 * 以及独立日期/区间/多日选择面板；年月快跳复用本库 `Select` 原语，具备完整 Top-Layer 方向浮现动效与箭头旋转。
 */
export function Calendar({
  mode = "single",
  value,
  defaultValue,
  onValueChange,
  month,
  defaultMonth,
  onMonthChange,
  min,
  max,
  unavailable,
  minDays,
  maxDays,
  allowUnavailable,
  deselectable = false,
  months = 1,
  pageBy = "month",
  captionLayout = "label",
  size = "md",
  bordered = true,
  locale = "zh-CN",
  weekStartsOn = 1,
  weekdayFormat = "narrow",
  fixedWeeks = true,
  showOutsideDays = true,
  today,
  timeZone,
  showTodayButton = false,
  todayLabel = "今天",
  selectTodayOnJump = true,
  markers,
  renderDay,
  footer,
  controller: externalController,
  disabled = false,
  readOnly = false,
  "aria-label": ariaLabel = "月历",
  className,
}: CalendarProps) {
  const internalController = useMemo(() => createCalendarController(), []);
  const controller = externalController ?? internalController;
  const monthCount = Math.max(1, Math.min(3, Math.floor(months)));
  const todayISO = getTodayISO(today);

  const handleJumpToday = () => {
    controller.setMonth(todayISO.slice(0, 7));
    if (selectTodayOnJump && mode === "single" && !readOnly && !disabled) {
      controller.setValue(todayISO);
    }
    controller.focus(todayISO);
  };

  const hasFooter = showTodayButton || footer !== undefined;

  return (
    <SdkCalendar
      mode={mode}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
      month={month}
      defaultMonth={defaultMonth}
      onMonthChange={onMonthChange ? (next) => onMonthChange(next) : undefined}
      min={min}
      max={max}
      unavailable={unavailable}
      minDays={minDays}
      maxDays={maxDays}
      allowUnavailable={allowUnavailable}
      deselectable={deselectable}
      months={monthCount}
      pageBy={pageBy}
      locale={locale}
      weekStartsOn={weekStartsOn}
      weekdayFormat={weekdayFormat}
      fixedWeeks={fixedWeeks}
      showOutsideDays={showOutsideDays}
      today={today}
      timeZone={timeZone}
      controller={controller}
      disabled={disabled}
      readOnly={readOnly}
      aria-label={ariaLabel}
      className={cx(
        styles.calendar,
        size === "sm" && styles.sm,
        bordered ? styles.bordered : styles.borderless,
        className,
      )}
    >
      {(state) => {
        const [activeYear, activeMonthNum] = parseYearMonth(
          state.month,
          todayISO,
        );
        const activeMonthStr = String(activeMonthNum).padStart(2, "0");
        const yearOptions =
          captionLayout === "dropdown" && monthCount === 1
            ? buildYearOptions(activeYear, locale, min, max)
            : [];
        const monthOptions =
          captionLayout === "dropdown" && monthCount === 1
            ? buildMonthOptions(activeYear, locale, min, max)
            : [];

        return (
          <>
            <div className={styles.header}>
              <SdkCalendarPrevious
                aria-label="上一个月"
                className={styles.navBtn}
              >
                <ChevronLeftIcon
                  size={size === "sm" ? 13 : 14}
                  strokeWidth={2}
                />
              </SdkCalendarPrevious>

              {captionLayout === "dropdown" && monthCount === 1 ? (
                <div className={styles.dropdowns}>
                  <Select
                    size="sm"
                    options={yearOptions}
                    value={String(activeYear)}
                    disabled={disabled}
                    aria-label="选择年份"
                    className={styles.captionSelect}
                    contentClassName={styles.captionSelectContent}
                    onValueChange={(nextYear) => {
                      if (!nextYear) return;
                      controller.setMonth(
                        clampYearMonth(Number(nextYear), activeMonthNum, min, max),
                      );
                    }}
                  />
                  <Select
                    size="sm"
                    options={monthOptions}
                    value={activeMonthStr}
                    disabled={disabled}
                    aria-label="选择月份"
                    className={styles.captionSelect}
                    contentClassName={styles.captionSelectContent}
                    onValueChange={(nextMonth) => {
                      if (!nextMonth) return;
                      controller.setMonth(
                        clampYearMonth(activeYear, Number(nextMonth), min, max),
                      );
                    }}
                  />
                </div>
              ) : (
                <SdkCalendarHeading className={styles.heading} />
              )}

              <SdkCalendarNext aria-label="下一个月" className={styles.navBtn}>
                <ChevronRightIcon
                  size={size === "sm" ? 13 : 14}
                  strokeWidth={2}
                />
              </SdkCalendarNext>
            </div>

            <div className={styles.months}>
              {Array.from({ length: monthCount }, (_, offset) => (
                <div key={offset} className={styles.monthPane}>
                  {monthCount > 1 && (
                    <div className={styles.monthSubheading}>
                      {formatOffsetMonth(state.month, offset, locale)}
                    </div>
                  )}
                  <SdkCalendarGrid offset={offset} className={styles.grid}>
                    <SdkCalendarWeekdays className={styles.weekdays}>
                      {(index) => (
                        <SdkCalendarWeekday
                          index={index}
                          className={styles.weekday}
                        />
                      )}
                    </SdkCalendarWeekdays>
                    <SdkCalendarWeeks>
                      {(cell) => {
                        const dayMarkers = normalizeMarkers(markers?.[cell.date]);
                        const markerTitle = dayMarkers
                          .map((m) => m.label)
                          .filter(Boolean)
                          .join(" · ");

                        return (
                          <SdkCalendarDay
                            value={cell.date}
                            title={markerTitle || undefined}
                            className={styles.day}
                          >
                            <span className={styles.dayInner}>
                              {renderDay ? (
                                renderDay(cell)
                              ) : (
                                <>
                                  <span>{Number(cell.date.slice(8, 10))}</span>
                                  {dayMarkers.length > 0 && (
                                    <span
                                      className={styles.markers}
                                      aria-hidden="true"
                                    >
                                      {dayMarkers.map((dot, idx) => (
                                        <span
                                          key={idx}
                                          className={cx(
                                            styles.markerDot,
                                            !dot.color &&
                                              markerToneClass(dot.tone),
                                          )}
                                          style={
                                            dot.color
                                              ? { background: dot.color }
                                              : undefined
                                          }
                                        />
                                      ))}
                                    </span>
                                  )}
                                </>
                              )}
                            </span>
                          </SdkCalendarDay>
                        );
                      }}
                    </SdkCalendarWeeks>
                  </SdkCalendarGrid>
                </div>
              ))}
            </div>

            {hasFooter && (
              <div className={styles.footer}>
                {showTodayButton && (
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={handleJumpToday}
                    className={styles.todayBtn}
                  >
                    {todayLabel}
                  </button>
                )}
                {footer !== undefined && (
                  <div className={styles.footerExtra}>{footer}</div>
                )}
              </div>
            )}
          </>
        );
      }}
    </SdkCalendar>
  );
}

export {
  createCalendarController,
  type CalendarController,
  type CalendarGridCell,
  type CalendarMode,
  type CalendarValue,
  type DateMatchers,
};
export default Calendar;
