import { Separator as SdkSeparator } from "@ui-sdk/react/separator";
import type { ComponentPropsWithoutRef } from "react";
import { mergeClassName } from "../../utils/cx";
import styles from "./separator.module.scss";

export type SeparatorProps = ComponentPropsWithoutRef<typeof SdkSeparator>;

/**
 * 基础分割线原子（基于 @ui-sdk/react/separator）。
 * 默认水平方向 1px 发丝线；设为 `orientation="vertical"` 时可作为纵向分隔。
 */
export function Separator({ className, ...rest }: SeparatorProps) {
  return (
    <SdkSeparator
      {...rest}
      className={mergeClassName(styles.separator, className)}
    />
  );
}
