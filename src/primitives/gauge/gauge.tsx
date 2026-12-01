import {
  Meter as SdkMeter,
  MeterIndicator as SdkMeterIndicator,
  MeterLabel as SdkMeterLabel,
  MeterTrack as SdkMeterTrack,
  MeterValue as SdkMeterValue,
} from "@ui-sdk/react/meter";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./gauge.module.scss";

/** 仪表盘呈现形态 */
export type GaugeVariant = "linear" | "arc" | "ring";

/** 仪表盘语义强调色（auto 会依据 low/high/optimum 阈值自动切换绿/琥珀/红） */
export type GaugeTone = "auto" | "brand" | "success" | "warning" | "danger";

/** 仪表盘尺寸档位 */
export type GaugeSize = "sm" | "md" | "lg";

export type GaugeProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMeter>,
  "children"
> & {
  /** 呈现形态：横向条 `linear`、240° 开口仪表弧 `arc`、360° 闭合环 `ring`，默认 linear */
  variant?: GaugeVariant;
  /** 尺寸档位，默认 md */
  size?: GaugeSize;
  /** 语义配色策略，默认 auto */
  tone?: GaugeTone;
  /** 仪表标签（同时作为无障碍名称） */
  label?: ReactNode;
  /** 自定义数值文案；省略时由内核自动按 locale/format 格式化 */
  valueText?: ReactNode;
  /** 底部最小/最大刻度标签（仅 linear / arc 展示） */
  minLabel?: ReactNode;
  maxLabel?: ReactNode;
  /** 低阈值分界（配合 tone="auto" 实现类 HTML `<meter>` 的健康/警戒/危险三段着色） */
  low?: number;
  /** 高阈值分界 */
  high?: number;
  /** 理想值偏向：决定处于哪一侧为健康态（默认偏低为优，如内存/磁盘占用） */
  optimum?: number;
};

function resolveAutoTone(
  value: number,
  min: number,
  max: number,
  low?: number,
  high?: number,
  optimum?: number,
): Exclude<GaugeTone, "auto"> {
  const span = max - min || 1;
  const ratio = (value - min) / span;
  if (low === undefined && high === undefined) {
    if (ratio >= 0.85) return "danger";
    if (ratio >= 0.65) return "warning";
    return "success";
  }
  const lo = low ?? min + span * 0.33;
  const hi = high ?? min + span * 0.75;
  const opt = optimum ?? min;

  // 理想值在低区（如占用率）：越低越健康，超过 high 危险
  if (opt <= lo) {
    if (value >= hi) return "danger";
    if (value >= lo) return "warning";
    return "success";
  }
  // 理想值在高区（如电量/健康分）：越高越健康，低于 low 危险
  if (opt >= hi) {
    if (value <= lo) return "danger";
    if (value <= hi) return "warning";
    return "success";
  }
  // 理想值在中间区：落入中间区间健康，两侧警戒
  return value >= lo && value <= hi ? "success" : "warning";
}

const RING_SIZE: Record<GaugeSize, number> = { sm: 68, md: 92, lg: 120 };
const RING_STROKE: Record<GaugeSize, number> = { sm: 6, md: 8, lg: 10 };

/**
 * Apple HIG 状态指示 · 仪表盘 / 量表（基于 @ui-sdk/react/meter，零 WebGL）。
 * 与 `Progress`（任务推进中）语义区分：用于表达静态读数在最小~最大阈值区间内的位置（如存储占用、配额水位、达标度）。
 */
export function Gauge({
  variant = "linear",
  size = "md",
  tone = "auto",
  value = 0,
  min = 0,
  max = 100,
  label,
  valueText,
  minLabel,
  maxLabel,
  low,
  high,
  optimum,
  className,
  "aria-label": ariaLabel,
  ...rest
}: GaugeProps) {
  const clamped = Math.min(max, Math.max(min, value));
  const percent = max === min ? 0 : (clamped - min) / (max - min);
  const resolvedTone =
    tone === "auto"
      ? resolveAutoTone(clamped, min, max, low, high, optimum)
      : tone;

  if (variant === "linear") {
    return (
      <SdkMeter
        value={clamped}
        min={min}
        max={max}
        aria-label={!label ? ariaLabel ?? "量表" : ariaLabel}
        {...rest}
        className={mergeClassName(
          cx(
            styles.linearRoot,
            styles[size],
            styles[`tone_${resolvedTone}`],
          ),
          className,
        )}
      >
        {(label || valueText !== null) && (
          <div className={styles.linearHeader}>
            {label ? (
              <SdkMeterLabel className={styles.label}>{label}</SdkMeterLabel>
            ) : (
              <span />
            )}
            {valueText !== undefined ? (
              <span className={styles.value} aria-hidden="true">
                {valueText}
              </span>
            ) : (
              <SdkMeterValue className={styles.value} />
            )}
          </div>
        )}
        <SdkMeterTrack className={styles.track}>
          <SdkMeterIndicator className={styles.indicator} />
        </SdkMeterTrack>
        {(minLabel !== undefined || maxLabel !== undefined) && (
          <div className={styles.bounds} aria-hidden="true">
            <span>{minLabel}</span>
            <span>{maxLabel}</span>
          </div>
        )}
      </SdkMeter>
    );
  }

  const dim = RING_SIZE[size];
  const stroke = RING_STROKE[size];
  const radius = (dim - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  // arc 形态采用 240° 开口仪表弧，ring 形态为完整 360°
  const sweepRatio = variant === "arc" ? 240 / 360 : 1;
  const arcLength = circumference * sweepRatio;
  const fillLength = arcLength * percent;
  const rotation = variant === "arc" ? 150 : -90;

  return (
    <SdkMeter
      value={clamped}
      min={min}
      max={max}
      aria-label={!label ? ariaLabel ?? "仪表盘" : ariaLabel}
      {...rest}
      className={mergeClassName(
        cx(styles.radialRoot, styles[size], styles[`tone_${resolvedTone}`]),
        className,
      )}
    >
      <div className={styles.radialStage} style={{ width: dim, height: dim }}>
        <svg
          width={dim}
          height={dim}
          viewBox={`0 0 ${dim} ${dim}`}
          className={styles.radialSvg}
          aria-hidden="true"
        >
          <circle
            className={styles.radialTrack}
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${arcLength} ${circumference}`}
            transform={`rotate(${rotation} ${dim / 2} ${dim / 2})`}
          />
          <circle
            className={styles.radialFill}
            data-empty={percent <= 0 ? "" : undefined}
            cx={dim / 2}
            cy={dim / 2}
            r={radius}
            fill="none"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${fillLength} ${circumference}`}
            transform={`rotate(${rotation} ${dim / 2} ${dim / 2})`}
          />
        </svg>
        <div className={styles.radialCenter}>
          {valueText !== undefined ? (
            <span className={styles.radialValue} aria-hidden="true">
              {valueText}
            </span>
          ) : (
            <SdkMeterValue className={styles.radialValue} />
          )}
        </div>
        {variant === "arc" && (minLabel !== undefined || maxLabel !== undefined) && (
          <div className={styles.arcBounds} aria-hidden="true">
            <span>{minLabel}</span>
            <span>{maxLabel}</span>
          </div>
        )}
      </div>
      {label && (
        <SdkMeterLabel className={styles.radialLabel}>{label}</SdkMeterLabel>
      )}
    </SdkMeter>
  );
}

export interface ActivityRingItem {
  /** 环标签（如「学习」「打卡」「贡献」） */
  label: string;
  /** 当前完成度百分比（0 ~ 100，支持超额 >100 截断到满环） */
  value: number;
  /** 语义色或自定义 CSS 颜色变量 */
  tone?: Exclude<GaugeTone, "auto">;
}

export interface ActivityRingsProps extends ComponentPropsWithoutRef<"div"> {
  /** 同心活动环数据（由外向内排列，建议 2~3 环） */
  rings: ActivityRingItem[];
  /** 外环直径像素，默认 96 */
  size?: number;
  /** 是否在右侧附带图例与百分比读数，默认 false */
  showLegend?: boolean;
}

const DEFAULT_RING_TONES: Exclude<GaugeTone, "auto">[] = [
  "danger",
  "success",
  "brand",
];

/**
 * Apple HIG 状态指示 · 同心目标达成环（Activity Rings 风格，零 WebGL）。
 * 以同心多层圆环直观呈现多维度日常目标完成度，自动附带屏幕阅读器摘要。
 */
export function ActivityRings({
  rings,
  size = 96,
  showLegend = false,
  className,
  ...rest
}: ActivityRingsProps) {
  const stroke = Math.max(6, Math.round(size * 0.1));
  const gap = 3;
  const summary = rings
    .map((r) => `${r.label} ${Math.round(r.value)}%`)
    .join("，");

  return (
    <div
      role="img"
      aria-label={summary || "目标达成环"}
      {...rest}
      className={cx(styles.ringsRoot, className)}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className={styles.radialSvg}
        aria-hidden="true"
      >
        {rings.map((ring, idx) => {
          const tone = ring.tone ?? DEFAULT_RING_TONES[idx % DEFAULT_RING_TONES.length];
          const radius = size / 2 - stroke / 2 - idx * (stroke + gap);
          if (radius <= 2) return null;
          const c = 2 * Math.PI * radius;
          const pct = Math.min(100, Math.max(0, ring.value)) / 100;
          return (
            <g key={ring.label} className={styles[`tone_${tone}`]}>
              <circle
                className={styles.ringTrackSoft}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                strokeWidth={stroke}
              />
              <circle
                className={styles.radialFill}
                data-empty={pct <= 0 ? "" : undefined}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={`${c * pct} ${c}`}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            </g>
          );
        })}
      </svg>

      {showLegend && (
        <div className={styles.ringsLegend} aria-hidden="true">
          {rings.map((ring, idx) => {
            const tone =
              ring.tone ?? DEFAULT_RING_TONES[idx % DEFAULT_RING_TONES.length];
            return (
              <div
                key={ring.label}
                className={cx(styles.legendRow, styles[`tone_${tone}`])}
              >
                <span className={styles.legendDot} />
                <span className={styles.legendLabel}>{ring.label}</span>
                <span className={styles.legendValue}>
                  {Math.round(ring.value)}%
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
