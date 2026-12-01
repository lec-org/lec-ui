import {
  CheckIcon as BaseCheckIcon,
  ChevronRightIcon as BaseChevronRightIcon,
  DotIcon,
} from "../../icons";
import {
  Menu as SdkMenu,
  MenuCheckboxItem as SdkMenuCheckboxItem,
  MenuContent as SdkMenuContent,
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
  MenuTrigger as SdkMenuTrigger,
} from "@ui-sdk/react/menu";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./dropdown-menu.module.scss";

export type DropdownMenuProps = ComponentPropsWithoutRef<typeof SdkMenu>;

/**
 * 内容区无玻璃下拉菜单（基于 @ui-sdk/react/menu，零 WebGL）。
 * 专为列表项「…」、卡片更多操作、表格行操作等正文区场景设计，遵循 Apple HIG 克制材质分层。
 */
export function DropdownMenu(props: DropdownMenuProps) {
  return <SdkMenu {...props} />;
}

export type DropdownMenuTriggerProps = ComponentPropsWithoutRef<
  typeof SdkMenuTrigger
>;

/** 下拉菜单触发器；传入 `render` 可直接绑定自定义按钮或图标按钮 */
export function DropdownMenuTrigger({
  className,
  render,
  ...rest
}: DropdownMenuTriggerProps) {
  return (
    <SdkMenuTrigger
      {...rest}
      render={render}
      className={mergeClassName(!render && styles.trigger, className)}
    />
  );
}

export type DropdownMenuContentProps = ComponentPropsWithoutRef<
  typeof SdkMenuContent
>;

/** 下拉菜单浮层面板（原生 Top Layer + 按触发侧方向浮现） */
export function DropdownMenuContent({
  sideOffset = 6,
  className,
  ...rest
}: DropdownMenuContentProps) {
  return (
    <SdkMenuContent
      sideOffset={sideOffset}
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export type DropdownMenuItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuItem>,
  "children"
> & {
  /** 菜单项文案或自定义内容 */
  children?: ReactNode;
  /** 前导矢量图标（自动跳过屏幕阅读器与键盘 typeahead） */
  icon?: ReactNode;
  /** 是否在 RTL 布局下镜像前导图标（箭头等方向图标传 true） */
  mirrorIcon?: boolean;
  /** 尾随快捷键提示文本（如 `⌘C` / `⌫`） */
  shortcutHint?: string;
};

/** 常规菜单动作项（支持危险态 `destructive`、图标与快捷键回显） */
export function DropdownMenuItem({
  children,
  icon,
  mirrorIcon,
  shortcutHint,
  destructive,
  className,
  ...rest
}: DropdownMenuItemProps) {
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

export type DropdownMenuCheckboxItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuCheckboxItem>,
  "children"
> & {
  /** 选项文案 */
  children?: ReactNode;
  /** 尾随快捷键提示 */
  shortcutHint?: string;
};

/** 可多选复选菜单项（内置对勾弹入动画） */
export function DropdownMenuCheckboxItem({
  children,
  shortcutHint,
  className,
  ...rest
}: DropdownMenuCheckboxItemProps) {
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

export type DropdownMenuRadioGroupProps = ComponentPropsWithoutRef<
  typeof SdkMenuRadioGroup
>;

/** 互斥单选菜单组 */
export function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps) {
  return <SdkMenuRadioGroup {...props} />;
}

export type DropdownMenuRadioItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuRadioItem>,
  "children"
> & {
  /** 选项文案 */
  children?: ReactNode;
};

/** 互斥单选菜单项（内置实心圆点弹入动画） */
export function DropdownMenuRadioItem({
  children,
  className,
  ...rest
}: DropdownMenuRadioItemProps) {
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

export type DropdownMenuGroupProps = ComponentPropsWithoutRef<
  typeof SdkMenuGroup
>;

/** 菜单语义分组容器 */
export function DropdownMenuGroup({
  className,
  ...rest
}: DropdownMenuGroupProps) {
  return (
    <SdkMenuGroup
      {...rest}
      className={mergeClassName(styles.group, className)}
    />
  );
}

export type DropdownMenuLabelProps = ComponentPropsWithoutRef<
  typeof SdkMenuGroupLabel
>;

/** 菜单分组小标题 */
export function DropdownMenuLabel({
  className,
  ...rest
}: DropdownMenuLabelProps) {
  return (
    <SdkMenuGroupLabel
      {...rest}
      className={mergeClassName(styles.groupLabel, className)}
    />
  );
}

export type DropdownMenuSeparatorProps = ComponentPropsWithoutRef<
  typeof SdkMenuSeparator
>;

/** 菜单分组分割线 */
export function DropdownMenuSeparator({
  className,
  ...rest
}: DropdownMenuSeparatorProps) {
  return (
    <SdkMenuSeparator
      {...rest}
      className={mergeClassName(styles.separator, className)}
    />
  );
}

export type DropdownMenuShortcutProps = ComponentPropsWithoutRef<
  typeof SdkMenuShortcut
>;

/** 菜单项尾随快捷键文本 */
export function DropdownMenuShortcut({
  className,
  ...rest
}: DropdownMenuShortcutProps) {
  return (
    <SdkMenuShortcut
      {...rest}
      className={mergeClassName(styles.shortcut, className)}
    />
  );
}

export type DropdownMenuSubProps = ComponentPropsWithoutRef<typeof SdkMenuSub>;

/** 二级子菜单容器 */
export function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <SdkMenuSub {...props} />;
}

export type DropdownMenuSubTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof SdkMenuSubTrigger>,
  "children"
> & {
  /** 子菜单入口文案 */
  children?: ReactNode;
  /** 前导图标 */
  icon?: ReactNode;
};

/** 二级子菜单触发项（悬停或方向键展开，RTL 自动镜像尾随箭头） */
export function DropdownMenuSubTrigger({
  children,
  icon,
  className,
  ...rest
}: DropdownMenuSubTriggerProps) {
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

export type DropdownMenuSubContentProps = ComponentPropsWithoutRef<
  typeof SdkMenuSubContent
>;

/** 二级子菜单浮层面板 */
export function DropdownMenuSubContent({
  sideOffset = 6,
  className,
  ...rest
}: DropdownMenuSubContentProps) {
  return (
    <SdkMenuSubContent
      sideOffset={sideOffset}
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

function CheckIcon() {
  return <BaseCheckIcon size={12} strokeWidth={2.5} />;
}

function RadioDotIcon() {
  return <DotIcon size={8} />;
}

function ChevronRightIcon() {
  return <BaseChevronRightIcon size={13} strokeWidth={2} />;
}
