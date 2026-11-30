import {
  Combobox as SdkCombobox,
  ComboboxChip as SdkComboboxChip,
  ComboboxChipRemove as SdkComboboxChipRemove,
  ComboboxChips as SdkComboboxChips,
  ComboboxClear as SdkComboboxClear,
  ComboboxContent as SdkComboboxContent,
  ComboboxEmpty as SdkComboboxEmpty,
  ComboboxGroupLabel as SdkComboboxGroupLabel,
  ComboboxInput as SdkComboboxInput,
  ComboboxItem as SdkComboboxItem,
  ComboboxItemIndicator as SdkComboboxItemIndicator,
  ComboboxItemText as SdkComboboxItemText,
  ComboboxList as SdkComboboxList,
  ComboboxSeparator as SdkComboboxSeparator,
  ComboboxTrigger as SdkComboboxTrigger,
  type ComboboxProps,
} from "@ui-sdk/react/combobox";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./combobox.module.scss";

export type ComboboxSize = "sm" | "md" | "lg";

/**
 * 可搜索下拉选择器根容器（基于 `@ui-sdk/react/combobox` 无头内核，零 WebGL）。
 * 支持即时过滤、匹配字符 `<mark>` 高亮、键盘方向键导航、清空按钮与多选 Chips。
 */
export function Combobox<
  T = string,
  Multiple extends boolean | undefined = false,
>(props: ComboboxProps<T, Multiple>) {
  return <SdkCombobox<T, Multiple> {...props} />;
}

export interface ComboboxControlProps extends ComponentPropsWithoutRef<"div"> {
  /** 输入框高度档位（对齐 macOS 桌面输入规范：26px / 32px / 38px） */
  size?: ComboboxSize;
}

/** 输入与清空/下拉按钮的统一外壳 */
export function ComboboxControl({
  size = "md",
  className,
  ...rest
}: ComboboxControlProps) {
  return (
    <div className={cx(styles.control, styles[size], className)} {...rest} />
  );
}

export type ComboboxInputProps = ComponentPropsWithoutRef<typeof SdkComboboxInput>;

/** 搜索输入框 */
export function ComboboxInput({ className, ...rest }: ComboboxInputProps) {
  return (
    <SdkComboboxInput
      {...rest}
      className={mergeClassName(styles.input, className)}
    />
  );
}

export type ComboboxTriggerProps = ComponentPropsWithoutRef<
  typeof SdkComboboxTrigger
>;

/** 展开/收起下拉箭头按钮 */
export function ComboboxTrigger({
  className,
  children,
  ...rest
}: ComboboxTriggerProps) {
  return (
    <SdkComboboxTrigger
      aria-label="展开选项"
      {...rest}
      className={mergeClassName(cx(styles.iconBtn, styles.trigger), className)}
    >
      {children ?? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M3.5 5.25L7 8.75l3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SdkComboboxTrigger>
  );
}

export type ComboboxClearProps = ComponentPropsWithoutRef<typeof SdkComboboxClear>;

/** 清空已选项按钮（有值或有输入时自动显示） */
export function ComboboxClear({
  className,
  children,
  ...rest
}: ComboboxClearProps) {
  return (
    <SdkComboboxClear
      aria-label="清空选择"
      {...rest}
      className={mergeClassName(styles.iconBtn, className)}
    >
      {children ?? (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path
            d="M3.25 3.25l6.5 6.5M9.75 3.25l-6.5 6.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}
    </SdkComboboxClear>
  );
}

export type ComboboxContentProps = ComponentPropsWithoutRef<
  typeof SdkComboboxContent
>;

/** 浮层选项面板（自动对齐输入框宽度与视口边界） */
export function ComboboxContent({
  sideOffset = 6,
  className,
  ...rest
}: ComboboxContentProps) {
  return (
    <SdkComboboxContent
      sideOffset={sideOffset}
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export type ComboboxListProps = ComponentPropsWithoutRef<typeof SdkComboboxList>;

/** 选项列表容器 */
export function ComboboxList({ className, ...rest }: ComboboxListProps) {
  return (
    <SdkComboboxList
      {...rest}
      className={mergeClassName(styles.list, className)}
    />
  );
}

/** 单个可选项（支持自定义头像/副标题等复合内容） */
export function ComboboxItem<T = string>({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxItem<T>>) {
  return (
    <SdkComboboxItem<T>
      {...rest}
      className={mergeClassName(styles.item, className)}
    />
  );
}

/** 选项文本（自动高亮输入关键词匹配片段） */
export function ComboboxItemText({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxItemText>) {
  return (
    <SdkComboboxItemText
      {...rest}
      className={mergeClassName(styles.itemText, className)}
    />
  );
}

/** 选中对勾指示器 */
export function ComboboxItemIndicator({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxItemIndicator>) {
  return (
    <SdkComboboxItemIndicator
      {...rest}
      className={mergeClassName(styles.indicator, className)}
    >
      {children ?? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M3 7.2l2.6 2.6L11 4.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SdkComboboxItemIndicator>
  );
}

/** 分组小标题 */
export function ComboboxGroupLabel({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxGroupLabel>) {
  return (
    <SdkComboboxGroupLabel
      {...rest}
      className={mergeClassName(styles.groupLabel, className)}
    />
  );
}

/** 分组分隔线 */
export function ComboboxSeparator({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxSeparator>) {
  return (
    <SdkComboboxSeparator
      {...rest}
      className={mergeClassName(styles.separator, className)}
    />
  );
}

/** 无匹配项占位提示 */
export function ComboboxEmpty({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxEmpty> & {
  children?: ReactNode;
}) {
  return (
    <SdkComboboxEmpty
      {...rest}
      className={mergeClassName(styles.empty, className)}
    >
      {children ?? "未找到匹配选项"}
    </SdkComboboxEmpty>
  );
}

/** 多选 Chips 容器 */
export function ComboboxChips({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxChips>) {
  return (
    <SdkComboboxChips
      {...rest}
      className={mergeClassName(styles.chips, className)}
    />
  );
}

/** 多选已选标签 */
export function ComboboxChip<T = string>({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxChip<T>>) {
  return (
    <SdkComboboxChip<T>
      {...rest}
      className={mergeClassName(styles.chip, className)}
    />
  );
}

/** 多选标签移除按钮 */
export function ComboboxChipRemove({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkComboboxChipRemove>) {
  return (
    <SdkComboboxChipRemove
      aria-label="移除"
      {...rest}
      className={mergeClassName(styles.chipRemove, className)}
    >
      {children ?? "×"}
    </SdkComboboxChipRemove>
  );
}

export {
  ComboboxGroup,
  ComboboxLabel,
  createComboboxController,
} from "@ui-sdk/react/combobox";
export type { ComboboxProps } from "@ui-sdk/react/combobox";
