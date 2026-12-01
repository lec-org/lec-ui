import { StarIcon } from "../../icons";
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

function StarOutlineIcon() {
  return <StarIcon className={styles.starBase} />;
}

function StarFilledIcon() {
  return <StarIcon className={styles.starFill} filled />;
}
