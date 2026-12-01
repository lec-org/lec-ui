import { Menubar as SdkMenubar } from "@ui-sdk/react/menubar";
import type { ComponentPropsWithoutRef } from "react";
import { mergeClassName } from "../../utils/cx";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  type DropdownMenuTriggerProps,
} from "../dropdown-menu";
import styles from "./menubar.module.scss";

export type MenubarProps = ComponentPropsWithoutRef<typeof SdkMenubar>;

/**
 * Apple HIG 菜单和操作 · 桌面应用顶部菜单栏（基于 @ui-sdk/react/menubar，零 WebGL）。
 * 对标 macOS 菜单栏（文件 / 编辑 / 视图 / 窗口 / 帮助）：展开一项后划过相邻标题自动丝滑切换，
 * 支持单 Tab 焦点站与左右方向键无缝游走。
 */
export function Menubar({
  className,
  "aria-label": ariaLabel = "应用菜单栏",
  ...rest
}: MenubarProps) {
  return (
    <SdkMenubar
      aria-label={ariaLabel}
      {...rest}
      className={mergeClassName(styles.bar, className)}
    />
  );
}

/** 单个顶层菜单栏触发按钮 */
export function MenubarTrigger({
  className,
  ...rest
}: DropdownMenuTriggerProps) {
  return (
    <DropdownMenuTrigger
      {...rest}
      className={mergeClassName(styles.trigger, className)}
    />
  );
}

export const MenubarMenu = DropdownMenu;
export const MenubarContent = DropdownMenuContent;
export const MenubarGroup = DropdownMenuGroup;
export const MenubarLabel = DropdownMenuLabel;
export const MenubarItem = DropdownMenuItem;
export const MenubarCheckboxItem = DropdownMenuCheckboxItem;
export const MenubarRadioGroup = DropdownMenuRadioGroup;
export const MenubarRadioItem = DropdownMenuRadioItem;
export const MenubarSub = DropdownMenuSub;
export const MenubarSubTrigger = DropdownMenuSubTrigger;
export const MenubarSubContent = DropdownMenuSubContent;
export const MenubarSeparator = DropdownMenuSeparator;
