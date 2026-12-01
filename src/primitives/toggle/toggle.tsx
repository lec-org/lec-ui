import {
  Toggle as SdkToggle,
  ToggleGroup as SdkToggleGroup,
  ToggleIcon as SdkToggleIcon,
} from "@ui-sdk/react/toggle";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./toggle.module.scss";

/** 开关按钮视觉变体 */
export type ToggleVariant = "subtle" | "outline" | "soft";

/** 开关按钮尺寸档位 */
export type ToggleSize = "sm" | "md" | "lg";

export type ToggleProps = Omit<
  ComponentPropsWithoutRef<typeof SdkToggle>,
  "children"
> & {
  /** 视觉风格，默认 subtle */
  variant?: ToggleVariant;
  /** 尺寸档位（对齐全局 26 / 32 / 38px 阶梯），默认 md */
  size?: ToggleSize;
  /** 是否胶囊圆角，默认 false */
  pill?: boolean;
  /** 前导图标 */
  icon?: ReactNode;
  /** 是否在 RTL 书写方向下水平镜像图标 */
  mirrorIcon?: boolean;
  /** 按钮文案（纯图标按钮务必提供 `aria-label`） */
  children?: ReactNode;
};

/**
 * Apple HIG 选择与输入 · 按钮式开关（基于 @ui-sdk/react/toggle，零 WebGL）。
 * 以 `aria-pressed` 表达独立或分组的持续按下态，适用于加粗/斜体/对齐/静音/收藏与多选筛选工具条。
 */
export function Toggle({
  variant = "subtle",
  size = "md",
  pill = false,
  icon,
  mirrorIcon = false,
  children,
  className,
  ...rest
}: ToggleProps) {
  const iconOnly = !!icon && (children === undefined || children === null);

  return (
    <SdkToggle
      {...rest}
      className={mergeClassName(
        cx(
          styles.toggle,
          styles[variant],
          styles[size],
          pill && styles.pill,
          iconOnly && styles.iconOnly,
        ),
        className,
      )}
    >
      {icon && (
        <SdkToggleIcon
          className={cx(styles.icon, mirrorIcon && styles.mirror)}
        >
          {icon}
        </SdkToggleIcon>
      )}
      {children !== undefined && children !== null && (
        <span className={styles.label}>{children}</span>
      )}
    </SdkToggle>
  );
}

export type ToggleGroupProps<T extends string = string> =
  ComponentPropsWithoutRef<typeof SdkToggleGroup<T>> & {
    /** 分组排布风格：连体工具条 `attached` 或独立间距 `spaced`，默认 attached */
    layout?: "attached" | "spaced";
  };

/** 按钮式开关分组容器（支持单选互斥与 `multiple` 多选，方向键游走） */
export function ToggleGroup<T extends string = string>({
  layout = "attached",
  className,
  ...rest
}: ToggleGroupProps<T>) {
  return (
    <SdkToggleGroup
      {...rest}
      className={mergeClassName(
        cx(styles.group, layout === "attached" ? styles.attached : styles.spaced),
        className,
      )}
    />
  );
}
