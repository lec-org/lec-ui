import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
} from "@ui-sdk/react/number-input";
import type { ComponentPropsWithoutRef } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./stepper.module.scss";

/** 步进器形态（完整对齐 macOS 27 三种 Stepper 变体） */
export type StepperVariant = "inside" | "outside" | "standalone";
export type StepperSize = "sm" | "md" | "lg";

export type StepperProps = Omit<
  ComponentPropsWithoutRef<typeof NumberInput>,
  "children"
> & {
  /** 形态：inside（内嵌，默认）/ outside（外置紧贴）/ standalone（纯步进按钮） */
  variant?: StepperVariant;
  /** 尺寸规格，默认 md（30px） */
  size?: StepperSize;
  /** 输入框无障碍标签 */
  "aria-label"?: string;
};

/**
 * macOS 27 数值步进器（纯 CSS Modules + @ui-sdk/react/number-input）。
 * 支持上下方向键步进、长按连续递增/递减、Shift 大步长以及 `tabular-nums` 等宽数字。
 */
export function Stepper({
  variant = "inside",
  size = "md",
  "aria-label": ariaLabel = "数值步进",
  className,
  ...rest
}: StepperProps) {
  return (
    <NumberInput
      {...rest}
      className={mergeClassName(cx(styles.root, styles[size]), className)}
    >
      <NumberInputGroup
        className={cx(
          variant !== "standalone" && styles.group,
          variant === "outside" && styles.outsideGroup,
        )}
      >
        {variant !== "standalone" && (
          <NumberInputControl
            aria-label={ariaLabel}
            className={styles.control}
          />
        )}
        <span
          className={cx(
            styles.arrows,
            variant === "standalone" && styles.standaloneArrows,
          )}
        >
          <NumberInputIncrement
            aria-label="增加"
            className={styles.arrowBtn}
          >
            <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden="true">
              <path
                d="M1.5 4.5L4.5 1.5l3 3"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </NumberInputIncrement>
          <NumberInputDecrement
            aria-label="减少"
            className={styles.arrowBtn}
          >
            <svg width="9" height="6" viewBox="0 0 9 6" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5l3 3 3-3"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </NumberInputDecrement>
        </span>
      </NumberInputGroup>
    </NumberInput>
  );
}

export { createNumberInputController } from "@ui-sdk/react/number-input";
