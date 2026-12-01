import {
  Slider as SdkSlider,
  SliderControl as SdkSliderControl,
  SliderIndicator as SdkSliderIndicator,
  SliderThumb as SdkSliderThumb,
  SliderTrack as SdkSliderTrack,
  SliderValue as SdkSliderValue,
} from "@ui-sdk/react/slider";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./slider.module.scss";

/** 无玻璃滑块尺寸档位 */
export type SliderSize = "sm" | "md" | "lg";

/** 无玻璃滑块语义强调色 */
export type SliderTone = "brand" | "success" | "warning" | "danger";

export interface SliderMark {
  /** 刻度对应的数值 */
  value: number;
  /** 可选刻度标签 */
  label?: ReactNode;
}

export type SliderProps<Value extends number | number[] = number | number[]> =
  Omit<ComponentPropsWithoutRef<typeof SdkSlider<Value>>, "children"> & {
    /** 尺寸档位，默认 md */
    size?: SliderSize;
    /** 进度条语义色，默认 brand */
    tone?: SliderTone;
    /** 顶栏标题（传入时与右侧当前值自动对齐） */
    label?: ReactNode;
    /** 是否展示格式化后的实时读数，默认 false */
    showValue?: boolean;
    /** 轨道底部刻度标记 */
    marks?: SliderMark[];
    /** 多滑块区间模式下每个滑块的无障碍名称 */
    thumbLabels?: string[];
    /** 自定义内部结构；省略时自动渲染标准轨道与单/双滑块 */
    children?: ReactNode;
  };

/**
 * Apple HIG 选择与输入 · 内容区无玻璃滑块（基于 @ui-sdk/react/slider，零 WebGL）。
 * 支持单值与双滑块区间（Range）、水平/垂直方向、键盘方向键与 PageUp/PageDown 大步进、以及可选刻度标记。
 */
export function Slider<Value extends number | number[] = number | number[]>({
  size = "md",
  tone = "brand",
  label,
  showValue = false,
  marks,
  thumbLabels,
  orientation = "horizontal",
  min = 0,
  max = 100,
  value,
  defaultValue,
  children,
  className,
  "aria-label": ariaLabel,
  ...rest
}: SliderProps<Value>) {
  const sample = value ?? defaultValue;
  const thumbCount = Array.isArray(sample) ? Math.max(1, sample.length) : 1;
  const span = max - min || 1;

  return (
    <SdkSlider
      min={min}
      max={max}
      value={value}
      defaultValue={defaultValue}
      orientation={orientation}
      aria-label={ariaLabel}
      {...rest}
      className={mergeClassName(
        cx(styles.root, styles[size], styles[`tone_${tone}`]),
        className,
      )}
    >
      {children ?? (
        <>
          {(label || showValue) && (
            <div className={styles.header}>
              {label ? <span className={styles.label}>{label}</span> : <span />}
              {showValue && <SdkSliderValue className={styles.value} />}
            </div>
          )}
          <SdkSliderControl className={styles.control}>
            <SdkSliderTrack className={styles.track}>
              <SdkSliderIndicator className={styles.indicator} />
              {Array.from({ length: thumbCount }, (_, idx) => (
                <SdkSliderThumb
                  key={idx}
                  index={idx}
                  aria-label={
                    thumbLabels?.[idx] ??
                    (thumbCount > 1
                      ? idx === 0
                        ? "区间下限"
                        : "区间上限"
                      : typeof label === "string"
                        ? label
                        : ariaLabel ?? "滑块")
                  }
                  className={styles.thumb}
                />
              ))}
            </SdkSliderTrack>
          </SdkSliderControl>
          {marks && marks.length > 0 && orientation === "horizontal" && (
            <div className={styles.marks} aria-hidden="true">
              {marks.map((mark) => {
                const pct = Math.min(
                  100,
                  Math.max(0, ((mark.value - min) / span) * 100),
                );
                return (
                  <span
                    key={mark.value}
                    className={styles.mark}
                    style={{ insetInlineStart: `${pct}%` }}
                  >
                    <span className={styles.markTick} />
                    {mark.label !== undefined && (
                      <span className={styles.markLabel}>{mark.label}</span>
                    )}
                  </span>
                );
              })}
            </div>
          )}
        </>
      )}
    </SdkSlider>
  );
}
