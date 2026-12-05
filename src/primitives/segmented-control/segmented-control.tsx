import { Tabs, TabsIndicator, TabsList, TabsTab } from "@ui-sdk/react/tabs";
import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./segmented-control.module.scss";

export interface SegmentedOption<T extends string = string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export type SegmentedControlSize = "sm" | "md" | "lg";

export interface SegmentedControlProps<T extends string = string> {
  /** 分段选项列表 */
  options: ReadonlyArray<SegmentedOption<T>>;
  /** 受控当前值 */
  value?: T;
  /** 非受控初始值 */
  defaultValue?: T;
  /** 选中值变更回调 */
  onValueChange?: (value: T) => void;
  /** 尺寸规格（macOS 紧凑阶梯：22px / 26px / 32px 项高） */
  size?: SegmentedControlSize;
  /** 轮廓形态：rounded（默认）或 pill */
  shape?: "rounded" | "pill";
  /** 是否撑满容器等宽分布 */
  fullWidth?: boolean;
  /** 无障碍名称 */
  "aria-label"?: string;
  className?: string;
}

/**
 * macOS 27 内容区无玻璃分段控制器（纯 CSS Modules + @ui-sdk/react/tabs）。
 * 具备凹槽底板、未选中项细竖线分隔与微立体白色选中滑块，适合表单与设置面板。
 */
export function SegmentedControl<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  size = "md",
  shape = "rounded",
  fullWidth = false,
  "aria-label": ariaLabel = "分段选择",
  className,
}: SegmentedControlProps<T>) {
  return (
    <Tabs
      value={value}
      defaultValue={value === undefined ? defaultValue ?? options[0]?.value : undefined}
      onValueChange={(next) => {
        if (next != null) onValueChange?.(next as T);
      }}
    >
      <TabsList
        aria-label={ariaLabel}
        className={cx(
          styles.root,
          styles[size],
          shape === "pill" && styles.pill,
          fullWidth && styles.fullWidth,
          className,
        )}
      >
        <TabsIndicator className={styles.indicator} />
        {options.map((opt) => (
          <TabsTab
            key={opt.value}
            value={opt.value}
            disabled={opt.disabled}
            className={styles.item}
          >
            {opt.icon}
            {opt.label}
          </TabsTab>
        ))}
      </TabsList>
    </Tabs>
  );
}
