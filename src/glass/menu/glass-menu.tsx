"use client";

import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIndicator,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  type MenuProps,
  type MenuSubProps,
} from "@ui-sdk/react/menu";
import {
  Children,
  useContext,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";

import {
  GlassPopupAnchor,
  GlassPopupContext,
  GlassPopupSurface,
  useGlassPopup,
} from "../../engine/glass-popup";
import { cx } from "../../utils/cx";
import { GlassCard } from "../card/glass-card";
import styles from "./menu.module.scss";

export type GlassMenuProps = MenuProps;

export type GlassMenuTriggerProps = {
  children?: ReactNode;
  asChild?: boolean;
  className?: string;
} & Omit<
  ComponentProps<typeof MenuTrigger>,
  "children" | "className" | "render"
>;

export type GlassMenuContentProps = {
  children?: ReactNode;
  className?: string;
} & Omit<
  ComponentProps<typeof MenuContent>,
  "children" | "className" | "render"
>;

export type GlassMenuItemProps = {
  className?: string;
} & Omit<ComponentProps<typeof MenuItem>, "className" | "render">;

export type GlassMenuCheckboxItemProps = {
  children?: ReactNode;
  className?: string;
} & Omit<
  ComponentProps<typeof MenuCheckboxItem>,
  "children" | "className" | "render"
>;

export type GlassMenuRadioItemProps = {
  children?: ReactNode;
  className?: string;
} & Omit<
  ComponentProps<typeof MenuRadioItem>,
  "children" | "className" | "render"
>;

export type GlassMenuSubTriggerProps = {
  children?: ReactNode;
  className?: string;
} & Omit<
  ComponentProps<typeof MenuSubTrigger>,
  "children" | "className" | "render"
>;

const svgAttrs = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/**
 * 液态玻璃结构化菜单原子（Grow）。
 *
 * 按钮玻璃向菜单展开方向流畅倾倒生长，支持分组标题、复选/单选菜单项、快捷键与多级子菜单。
 */
export function GlassMenu({ children, ...options }: GlassMenuProps) {
  const popup = useGlassPopup({ opening: "grow" });
  return (
    <Menu {...options}>
      <GlassPopupContext.Provider value={popup}>
        {children}
      </GlassPopupContext.Provider>
    </Menu>
  );
}

export function GlassMenuTrigger({
  children,
  asChild = false,
  className,
  ...rest
}: GlassMenuTriggerProps) {
  const popup = useContext(GlassPopupContext);
  if (asChild || !popup) {
    return (
      <MenuTrigger render={Children.only(children) as ReactElement} {...rest} />
    );
  }
  return (
    <MenuTrigger
      data-glass-host=""
      className={cx(styles.trigger, className)}
      {...rest}
    >
      <GlassPopupAnchor popup={popup} />
      <span className={styles.triggerInner}>{children}</span>
    </MenuTrigger>
  );
}

export function GlassMenuContent({
  children,
  className,
  side = "bottom",
  align = "start",
  sideOffset = 8,
  ...rest
}: GlassMenuContentProps) {
  const popup = useContext(GlassPopupContext);
  return (
    <MenuContent
      data-glass-popup=""
      data-glass-skip=""
      side={side}
      align={align}
      sideOffset={sideOffset}
      className={cx(styles.surface, className)}
      {...rest}
    >
      {popup && <GlassPopupSurface popup={popup} />}
      <GlassPopupContext.Provider value={null}>
        <div data-glass-list="" className={styles.list}>
          {children}
        </div>
      </GlassPopupContext.Provider>
    </MenuContent>
  );
}

export function GlassMenuItem({ className, ...rest }: GlassMenuItemProps) {
  return <MenuItem className={cx(styles.row, className)} {...rest} />;
}

export function GlassMenuCheckboxItem({
  children,
  className,
  ...rest
}: GlassMenuCheckboxItemProps) {
  return (
    <MenuCheckboxItem
      data-glass-item=""
      className={cx(styles.row, className)}
      {...rest}
    >
      {children}
      <MenuItemIndicator className={styles.indicator}>
        <svg {...svgAttrs} strokeWidth={2.4}>
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </MenuItemIndicator>
    </MenuCheckboxItem>
  );
}

export function GlassMenuRadioGroup({
  className,
  ...rest
}: { className?: string } & Omit<
  ComponentProps<typeof MenuRadioGroup>,
  "className" | "render"
>) {
  return <MenuRadioGroup className={cx(styles.group, className)} {...rest} />;
}

export function GlassMenuRadioItem({
  children,
  className,
  ...rest
}: GlassMenuRadioItemProps) {
  return (
    <MenuRadioItem
      data-glass-item=""
      className={cx(styles.row, className)}
      {...rest}
    >
      {children}
      <MenuItemIndicator className={styles.indicator}>
        <span aria-hidden="true" className={styles.radioDot} />
      </MenuItemIndicator>
    </MenuRadioItem>
  );
}

export function GlassMenuGroup({
  className,
  ...rest
}: { className?: string } & Omit<
  ComponentProps<typeof MenuGroup>,
  "className" | "render"
>) {
  return <MenuGroup className={cx(styles.group, className)} {...rest} />;
}

export function GlassMenuLabel({
  className,
  ...rest
}: { className?: string } & Omit<
  ComponentProps<typeof MenuGroupLabel>,
  "className" | "render"
>) {
  return <MenuGroupLabel className={cx(styles.label, className)} {...rest} />;
}

export function GlassMenuShortcut({
  className,
  ...rest
}: { className?: string } & Omit<
  ComponentProps<typeof MenuShortcut>,
  "className" | "render"
>) {
  return <MenuShortcut className={cx(styles.shortcut, className)} {...rest} />;
}

export function GlassMenuSeparator({ className }: { className?: string }) {
  return <MenuSeparator className={cx(styles.separator, className)} />;
}

export function GlassMenuSub(props: MenuSubProps) {
  return <MenuSub {...props} />;
}

export function GlassMenuSubTrigger({
  children,
  className,
  ...rest
}: GlassMenuSubTriggerProps) {
  return (
    <MenuSubTrigger
      data-glass-item=""
      className={cx(styles.row, className)}
      {...rest}
    >
      {children}
      <svg {...svgAttrs} className={styles.subChevron}>
        <path d="M9 6l6 6-6 6" />
      </svg>
    </MenuSubTrigger>
  );
}

export function GlassMenuSubContent({
  children,
  className,
  sideOffset = 14,
  alignOffset = -6,
  ...rest
}: GlassMenuContentProps) {
  return (
    <MenuSubContent
      data-glass-skip=""
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      render={
        <GlassCard className={cx(styles.surface, styles.subContent, className)} />
      }
      {...rest}
    >
      <div className={styles.list}>{children}</div>
    </MenuSubContent>
  );
}

export default GlassMenu;
