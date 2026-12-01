import {
  Rating as SdkRating,
  RatingItem as SdkRatingItem,
} from "@ui-sdk/react/rating";
import { type ComponentPropsWithoutRef, useState } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./rating.module.scss";

/** 评分星星尺寸档位 */
export type RatingSize = "sm" | "md" | "lg";

export type RatingProps = Omit<
  ComponentPropsWithoutRef<typeof SdkRating>,
  "children"
> & {
  /** 星星尺寸档位，默认 md */
  size?: RatingSize;
  /** 是否在右侧展示等宽数值读数（如 `4.5 / 5`），默认 false */
  showValue?: boolean;
};

/**
 * Apple HIG 评分和评论 · 星级评分原语（基于 @ui-sdk/react/rating，零 WebGL）。
 * 以「未选中线框 vs 选中实心」双重形态传达分值（不单靠颜色），支持半星（`step={0.5}`）、悬停预览、键盘方向键与 RTL。
 */
export function Rating({
  size = "md",
  max = 5,
  showValue = false,
  value,
  defaultValue,
  onValueChange,
  getValueLabel = (score, total) => `${score} / ${total} 星`,
  className,
  style,
  "aria-label": ariaLabel = "评分",
  ...rest
}: RatingProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<number | null>(
    defaultValue ?? 0,
  );
  const currentValue = (value !== undefined ? value : uncontrolledValue) ?? 0;

  return (
    <span
      className={cx(
        styles.wrap,
        styles[size],
        typeof className === "string" && className,
      )}
      style={typeof style === "function" ? undefined : style}
    >
      <SdkRating
        max={max}
        value={value}
        defaultValue={defaultValue}
        getValueLabel={getValueLabel}
        onValueChange={(next, details) => {
          if (value === undefined) {
            setUncontrolledValue(next);
          }
          onValueChange?.(next, details);
        }}
        aria-label={ariaLabel}
        {...rest}
        style={typeof style === "function" ? style : undefined}
        className={mergeClassName(
          styles.root,
          typeof className === "function" ? className : undefined,
        )}
      >
        <SdkRatingItem className={styles.item}>
          <StarOutlineIcon />
          <span className={styles.starFillWrap} aria-hidden="true">
            <StarFilledIcon />
          </span>
        </SdkRatingItem>
      </SdkRating>
      {showValue && (
        <span className={styles.valueText} aria-hidden="true">
          {currentValue} / {max}
        </span>
      )}
    </span>
  );
}

/** Apple SF Symbols 风格圆润五角星路径（外尖与内凹均为顺滑圆弧，实心/线框共用确保像素级重合） */
const STAR_PATH =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

function StarOutlineIcon() {
  return (
    <svg
      className={styles.starBase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={STAR_PATH} />
    </svg>
  );
}

function StarFilledIcon() {
  return (
    <svg
      className={styles.starFill}
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={STAR_PATH} />
    </svg>
  );
}
