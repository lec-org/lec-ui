import {
  Radio as SdkRadio,
  RadioGroup as SdkRadioGroup,
  RadioIndicator as SdkRadioIndicator,
} from "@ui-sdk/react/radio";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./radio.module.scss";

export type RadioGroupProps<T extends string = string> = Omit<
  ComponentPropsWithoutRef<typeof SdkRadioGroup<T>>,
  "orientation"
> & {
  /** 选项排列方向：vertical（默认）或 horizontal */
  orientation?: "vertical" | "horizontal";
};

/**
 * macOS 27 原生单选组（纯 CSS Modules + @ui-sdk/react/radio）。
 * 内置单一 Tab 焦点停靠与方向键循环切换，自动联动外层 `<Field>`。
 */
export function RadioGroup<T extends string = string>({
  orientation = "vertical",
  className,
  ...rest
}: RadioGroupProps<T>) {
  return (
    <SdkRadioGroup<T>
      {...rest}
      className={mergeClassName(
        cx(styles.group, orientation === "horizontal" && styles.horizontal),
        className,
      )}
    />
  );
}

export type RadioItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkRadio>,
  "children"
> & {
  /** 选项主标题 */
  label?: ReactNode;
  /** 可选辅助说明 */
  description?: ReactNode;
  /** 若不传 label，也可直接传 children */
  children?: ReactNode;
};

/** 单个 macOS 27 蓝色实心圆点单选项 */
export function RadioItem({
  label,
  description,
  className,
  children,
  ...rest
}: RadioItemProps) {
  const text = label ?? children;
  return (
    <label className={styles.itemRow}>
      <SdkRadio
        {...rest}
        className={mergeClassName(styles.radio, className)}
      >
        <SdkRadioIndicator className={styles.indicator} />
      </SdkRadio>
      {(text != null || description != null) && (
        <span className={styles.textCol}>
          {text != null && <span className={styles.label}>{text}</span>}
          {description != null && (
            <span className={styles.desc}>{description}</span>
          )}
        </span>
      )}
    </label>
  );
}

export { createRadioGroupController } from "@ui-sdk/react/radio";
