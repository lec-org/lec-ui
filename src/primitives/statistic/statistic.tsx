"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./statistic.module.scss";

export type StatisticSize = "sm" | "md" | "lg";
export type StatisticTrend = "up" | "down" | "flat";

export interface StatisticProps
  extends Omit<ComponentPropsWithoutRef<"div">, "prefix"> {
  /** 指标标题（如“可用乐币”、“本周考核”、“积分”） */
  label: ReactNode;
  /** 核心数值（内置 tabular-nums 等宽数字防跳动；传入 number 时默认启用平滑数值过渡） */
  value: ReactNode;
  /** 传入数字值变化时是否启用平滑滚动插值（默认 true，自动遵循 prefers-reduced-motion） */
  animated?: boolean;
  /** 自定义数值格式化函数（仅在 value 为 number 时用于插值渲染） */
  formatValue?: (val: number) => ReactNode;
  /** 前缀（如 `¥`、`+`） */
  prefix?: ReactNode;
  /** 后缀单位（如 `分`、`小时`、`%`） */
  suffix?: ReactNode;
  /** 趋势方向（配合 trendLabel 在右上角展示涨跌胶囊） */
  trend?: StatisticTrend;
  /** 趋势变化文案（如 `+12.5%`、`排名 #1`） */
  trendLabel?: ReactNode;
  /** 底部补充说明（如 `目标 38 小时 0 分`） */
  description?: ReactNode;
  /** 字号规格：sm / md（默认）/ lg */
  size?: StatisticSize;
}

function decimalsOf(n: number): number {
  const s = String(n);
  const dot = s.indexOf(".");
  return dot === -1 ? 0 : Math.min(s.length - dot - 1, 4);
}

/**
 * 看板数字指标原语（零 WebGL，内置 `tabular-nums` 等宽数字排印与可中断数值插值）。
 *
 * 顶部左右对齐呈现「指标名称 + 趋势胶囊」，中部高对比大号等宽数字，底部承载说明或进度条插槽；
 * 数值为 `number` 且发生变化时自动从当前帧平滑缓出至目标值，不打断连续点击更新。
 */
export function Statistic({
  label,
  value,
  animated = true,
  formatValue,
  prefix,
  suffix,
  trend,
  trendLabel,
  description,
  size = "md",
  className,
  children,
  ...rest
}: StatisticProps) {
  const isNum = typeof value === "number" && Number.isFinite(value);
  const targetNum = isNum ? value : null;
  const [displayNum, setDisplayNum] = useState<number>(targetNum ?? 0);
  const currentRef = useRef<number>(targetNum ?? 0);

  useEffect(() => {
    if (targetNum === null) return;
    if (
      !animated ||
      (typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      currentRef.current = targetNum;
      setDisplayNum(targetNum);
      return;
    }

    const from = currentRef.current;
    if (from === targetNum) return;

    const duration = 300;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // 强 ease-out（四次缓出），首帧即刻响应、落位干脆利落
      const eased = 1 - (1 - t) ** 4;
      const next = from + (targetNum - from) * eased;
      currentRef.current = next;
      setDisplayNum(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentRef.current = targetNum;
        setDisplayNum(targetNum);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [targetNum, animated]);

  const renderedValue =
    targetNum === null
      ? value
      : formatValue
        ? formatValue(displayNum)
        : decimalsOf(targetNum) > 0
          ? displayNum.toFixed(decimalsOf(targetNum))
          : Math.round(displayNum).toLocaleString();

  return (
    <div className={cx(styles.root, styles[size], className)} {...rest}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        {trendLabel != null && (
          <span
            className={cx(
              styles.trend,
              trend === "up" && styles.trendUp,
              trend === "down" && styles.trendDown,
              (!trend || trend === "flat") && styles.trendFlat,
            )}
          >
            {trend === "up" && "↑"}
            {trend === "down" && "↓"}
            {trendLabel}
          </span>
        )}
      </div>
      <div className={styles.valueRow}>
        {prefix != null && <span className={styles.affix}>{prefix}</span>}
        <span className={styles.value}>{renderedValue}</span>
        {suffix != null && <span className={styles.affix}>{suffix}</span>}
      </div>
      {description != null && (
        <p className={styles.description}>{description}</p>
      )}
      {children != null && <div className={styles.extra}>{children}</div>}
    </div>
  );
}
