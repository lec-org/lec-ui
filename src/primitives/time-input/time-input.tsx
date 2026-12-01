import { ClockIcon } from "../../icons";
import {
  TimeInput as SdkTimeInput,
  TimeInputSegment as SdkTimeInputSegment,
} from "@ui-sdk/react/time-input";
import type { ComponentPropsWithoutRef } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./time-input.module.scss";

/** 时间输入框尺寸档位（对齐全局 26 / 32 / 38px 阶梯） */
export type TimeInputSize = "sm" | "md" | "lg";

export type TimeInputProps = Omit<
  ComponentPropsWithoutRef<typeof SdkTimeInput>,
  "children"
> & {
  /** 尺寸档位，默认 md */
  size?: TimeInputSize;
  /** 是否校验错误态 */
  invalid?: boolean;
  /** 是否展示前导时钟图标，默认 true */
  showIcon?: boolean;
};

/**
 * Apple HIG 选择与输入 · 分段键盘时间输入原语（基于 @ui-sdk/react/time-input，零 WebGL）。
 * 支持数字直输自动跳段、方向键 `↑↓` 微调、`12h / 24h` 制与精确到分钟/秒的粒度控制。
 */
export function TimeInput({
  size = "md",
  invalid = false,
  showIcon = true,
  className,
  "aria-invalid": ariaInvalid,
  "aria-label": ariaLabel = "时间输入",
  ...rest
}: TimeInputProps) {
  const isInvalid = invalid || ariaInvalid === true || ariaInvalid === "true";

  return (
    <SdkTimeInput
      aria-label={ariaLabel}
      aria-invalid={isInvalid || undefined}
      {...rest}
      className={mergeClassName(
        cx(styles.root, styles[size], isInvalid && styles.invalid),
        className,
      )}
    >
      {(state) => (
        <>
          {showIcon && (
            <span className={styles.leadingIcon} aria-hidden="true">
              <ClockIcon size={14} />
            </span>
          )}
          <span className={styles.segments}>
            {state.segments.map((segment) => (
              <SdkTimeInputSegment
                key={segment.key}
                segment={segment}
                className={
                  segment.editable ? styles.segment : styles.literal
                }
              />
            ))}
          </span>
        </>
      )}
    </SdkTimeInput>
  );
}
