import {
  Menu as SdkMenu,
  MenuCheckboxItem as SdkMenuCheckboxItem,
  MenuContent as SdkMenuContent,
  MenuContextTrigger as SdkMenuContextTrigger,
  MenuGroup as SdkMenuGroup,
  MenuGroupLabel as SdkMenuGroupLabel,
  MenuItem as SdkMenuItem,
  MenuItemIcon as SdkMenuItemIcon,
  MenuItemIndicator as SdkMenuItemIndicator,
  MenuRadioGroup as SdkMenuRadioGroup,
  MenuRadioItem as SdkMenuRadioItem,
  MenuSeparator as SdkMenuSeparator,
  MenuShortcut as SdkMenuShortcut,
  MenuSub as SdkMenuSub,
  MenuSubContent as SdkMenuSubContent,
  MenuSubTrigger as SdkMenuSubTrigger,
} from "@ui-sdk/react/menu";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./context-menu.module.scss";

export type ContextMenuProps = ComponentPropsWithoutRef<typeof SdkMenu>;

/**
 * Apple HIG 桌面右键上下文菜单（基于 @ui-sdk/react/menu，零 WebGL）。
 * 支持鼠标右键、触屏长按与键盘 `Shift+F10` 在指针/焦点处唤出，兼作拖放与卡片操作的无障碍菜单替代路径。
 */
export function ContextMenu(props: ContextMenuProps) {
  return <SdkMenu {...props} />;
}

export type ContextMenuTriggerProps = ComponentPropsWithoutRef<
  typeof SdkMenuContextTrigger
>;

/** 右键感应区域（包裹任意卡片、文件项或画布元素） */
export function ContextMenuTrigger({
  className,
  ...rest
}: ContextMenuTriggerProps) {
  return (
    <SdkMenuContextTrigger
      {...rest}
      className={mergeClassName(styles.contextArea, className)}
    />
  );
}

export type ContextMenuContentProps = ComponentPropsWithoutRef<
  typeof SdkMenuContent
>;

/** 右键菜单浮层面板（自动避让视口边缘） */
export function ContextMenuContent({
  className,
  ...rest
}: ContextMenuContentProps) {
  return (
    <SdkMenuContent
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export type ContextMenuItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuItem>,
  "children"
> & {
  /** 菜单项文案 */
  children?: ReactNode;
  /** 前导矢量图标 */
  icon?: ReactNode;
  /** RTL 模式下是否镜像前导图标 */
  mirrorIcon?: boolean;
  /** 尾随快捷键提示 */
  shortcutHint?: string;
};

/** 右键菜单动作项 */
export function ContextMenuItem({
  children,
  icon,
  mirrorIcon,
  shortcutHint,
  destructive,
  className,
  ...rest
}: ContextMenuItemProps) {
  return (
    <SdkMenuItem
      {...rest}
      destructive={destructive}
      data-destructive={destructive ? "" : undefined}
      className={mergeClassName(styles.item, className)}
    >
      {icon !== undefined && (
        <SdkMenuItemIcon mirror={mirrorIcon} className={styles.icon}>
          {icon}
        </SdkMenuItemIcon>
      )}
      <span className={styles.label}>{children}</span>
      {shortcutHint && (
        <SdkMenuShortcut className={styles.shortcut}>
          {shortcutHint}
        </SdkMenuShortcut>
      )}
    </SdkMenuItem>
  );
}

export type ContextMenuCheckboxItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuCheckboxItem>,
  "children"
> & {
  /** 选项文案 */
  children?: ReactNode;
  /** 尾随快捷键提示 */
  shortcutHint?: string;
};

/** 右键菜单复选项 */
export function ContextMenuCheckboxItem({
  children,
  shortcutHint,
  className,
  ...rest
}: ContextMenuCheckboxItemProps) {
  return (
    <SdkMenuCheckboxItem
      {...rest}
      className={mergeClassName(cx(styles.item, styles.checkable), className)}
    >
      <SdkMenuItemIndicator className={styles.indicator}>
        <CheckIcon />
      </SdkMenuItemIndicator>
      <span className={styles.label}>{children}</span>
      {shortcutHint && (
        <SdkMenuShortcut className={styles.shortcut}>
          {shortcutHint}
        </SdkMenuShortcut>
      )}
    </SdkMenuCheckboxItem>
  );
}

export type ContextMenuRadioGroupProps = ComponentPropsWithoutRef<
  typeof SdkMenuRadioGroup
>;

/** 右键菜单互斥单选组 */
export function ContextMenuRadioGroup(props: ContextMenuRadioGroupProps) {
  return <SdkMenuRadioGroup {...props} />;
}

export type ContextMenuRadioItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuRadioItem>,
  "children"
> & {
  /** 选项文案 */
  children?: ReactNode;
};

/** 右键菜单互斥单选项 */
export function ContextMenuRadioItem({
  children,
  className,
  ...rest
}: ContextMenuRadioItemProps) {
  return (
    <SdkMenuRadioItem
      {...rest}
      className={mergeClassName(cx(styles.item, styles.checkable), className)}
    >
      <SdkMenuItemIndicator className={styles.indicator}>
        <RadioDotIcon />
      </SdkMenuItemIndicator>
      <span className={styles.label}>{children}</span>
    </SdkMenuRadioItem>
  );
}

export type ContextMenuGroupProps = ComponentPropsWithoutRef<
  typeof SdkMenuGroup
>;

/** 右键菜单分组容器 */
export function ContextMenuGroup({
  className,
  ...rest
}: ContextMenuGroupProps) {
  return (
    <SdkMenuGroup
      {...rest}
      className={mergeClassName(styles.group, className)}
    />
  );
}

export type ContextMenuLabelProps = ComponentPropsWithoutRef<
  typeof SdkMenuGroupLabel
>;

/** 右键菜单分组小标题 */
export function ContextMenuLabel({
  className,
  ...rest
}: ContextMenuLabelProps) {
  return (
    <SdkMenuGroupLabel
      {...rest}
      className={mergeClassName(styles.groupLabel, className)}
    />
  );
}

export type ContextMenuSeparatorProps = ComponentPropsWithoutRef<
  typeof SdkMenuSeparator
>;

/** 右键菜单分割线 */
export function ContextMenuSeparator({
  className,
  ...rest
}: ContextMenuSeparatorProps) {
  return (
    <SdkMenuSeparator
      {...rest}
      className={mergeClassName(styles.separator, className)}
    />
  );
}

export type ContextMenuShortcutProps = ComponentPropsWithoutRef<
  typeof SdkMenuShortcut
>;

/** 右键菜单快捷键文本 */
export function ContextMenuShortcut({
  className,
  ...rest
}: ContextMenuShortcutProps) {
  return (
    <SdkMenuShortcut
      {...rest}
      className={mergeClassName(styles.shortcut, className)}
    />
  );
}

export type ContextMenuSubProps = ComponentPropsWithoutRef<typeof SdkMenuSub>;

/** 右键菜单二级子菜单容器 */
export function ContextMenuSub(props: ContextMenuSubProps) {
  return <SdkMenuSub {...props} />;
}

export type ContextMenuSubTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuSubTrigger>,
  "children"
> & {
  /** 子菜单入口文案 */
  children?: ReactNode;
  /** 前导图标 */
  icon?: ReactNode;
};

/** 右键菜单二级子菜单触发项 */
export function ContextMenuSubTrigger({
  children,
  icon,
  className,
  ...rest
}: ContextMenuSubTriggerProps) {
  return (
    <SdkMenuSubTrigger
      {...rest}
      className={mergeClassName(styles.item, className)}
    >
      {icon !== undefined && (
        <SdkMenuItemIcon className={styles.icon}>{icon}</SdkMenuItemIcon>
      )}
      <span className={styles.label}>{children}</span>
      <span className={styles.subChevron} aria-hidden="true">
        <ChevronRightIcon />
      </span>
    </SdkMenuSubTrigger>
  );
}

export type ContextMenuSubContentProps = ComponentPropsWithoutRef<
  typeof SdkMenuSubContent
>;

/** 右键菜单二级子菜单浮层面板 */
export function ContextMenuSubContent({
  sideOffset = 6,
  className,
  ...rest
}: ContextMenuSubContentProps) {
  return (
    <SdkMenuSubContent
      sideOffset={sideOffset}
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.2 6.3 4.8 9 9.8 3.2" />
    </svg>
  );
}

function RadioDotIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true">
      <circle cx="4" cy="4" r="3" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4l4 4-4 4" />
    </svg>
  );
}
