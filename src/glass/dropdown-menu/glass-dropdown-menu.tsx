"use client";

import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  type MenuProps,
} from "@ui-sdk/react/menu";
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  type ComponentProps,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

import {
  GlassPopupAnchor,
  GlassPopupContext,
  GlassPopupSurface,
  OVER_CENTER,
  OVER_EDGE,
  spellLabel,
  useGlassPopup,
} from "../../engine/glass-popup";
import { cx } from "../../utils/cx";
import styles from "./dropdown-menu.module.scss";

export type GlassDropdownMenuProps = MenuProps & {
  /** 可选原位膨胀展开模式（`center` / `edge`）；默认不传则从触发器拉出液态脖颈。 */
  over?: "center" | "edge";
  /** 配合 `over` 使用，指定面板浮入方向。 */
  from?: "top" | "bottom";
};

const OverContext = createContext<"center" | "edge" | undefined>(undefined);

export type GlassDropdownMenuTriggerProps = {
  children?: ReactNode;
  /** 挂载到单个子元素（如 `GlassButtonGroupItem`），令整组玻璃成为液态菜单锚点。 */
  asChild?: boolean;
  className?: string;
} & Omit<
  ComponentProps<typeof MenuTrigger>,
  "children" | "className" | "render"
>;

export type GlassDropdownMenuContentProps = {
  children?: ReactNode;
  className?: string;
} & Omit<
  ComponentProps<typeof MenuContent>,
  "children" | "className" | "render"
>;

export type GlassDropdownMenuItemProps = {
  className?: string;
} & Omit<ComponentProps<typeof MenuItem>, "className" | "render">;

/**
 * 液态玻璃快捷下拉菜单原子（Open / GOOEY）。
 *
 * 适用于轻量操作列表，或配合 `GlassButtonGroup` 作为拆分按钮的溢出菜单。
 */
export function GlassDropdownMenu({
  children,
  over,
  from = "top",
  ...options
}: GlassDropdownMenuProps) {
  const popup = useGlassPopup({ opening: over ? "morph" : "stretch", from });
  return (
    <Menu {...options}>
      <OverContext.Provider value={over}>
        <GlassPopupContext.Provider value={popup}>
          {children}
        </GlassPopupContext.Provider>
      </OverContext.Provider>
    </Menu>
  );
}

export function GlassDropdownMenuTrigger({
  children,
  asChild = false,
  className,
  ...rest
}: GlassDropdownMenuTriggerProps) {
  const popup = useContext(GlassPopupContext);
  const over = useContext(OverContext);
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
      <span className={styles.triggerInner}>
        {over ? spellLabel(children) : children}
      </span>
    </MenuTrigger>
  );
}

export function GlassDropdownMenuContent({
  children,
  className,
  sideOffset,
  align = "center",
  ...rest
}: GlassDropdownMenuContentProps) {
  const popup = useContext(GlassPopupContext);
  const over = useContext(OverContext);
  const centered = over === "center";

  return (
    <MenuContent
      data-glass-popup=""
      data-glass-skip=""
      sideOffset={sideOffset ?? (over ? 0 : 12)}
      align={align}
      className={cx(
        styles.content,
        over && sideOffset === undefined
          ? centered
            ? OVER_CENTER
            : OVER_EDGE
          : undefined,
        className,
      )}
      {...rest}
      {...(centered ? { side: "bottom" as const } : null)}
    >
      {popup && <GlassPopupSurface popup={popup} />}
      <div data-glass-list="" className={styles.list}>
        {Children.toArray(children).map((child, index) =>
          isValidElement<{ style?: CSSProperties }>(child)
            ? cloneElement(child, {
                style: {
                  "--glass-i": index,
                  ...child.props.style,
                } as CSSProperties,
              })
            : child,
        )}
      </div>
    </MenuContent>
  );
}

export function GlassDropdownMenuItem({
  className,
  ...rest
}: GlassDropdownMenuItemProps) {
  return <MenuItem className={cx(styles.item, className)} {...rest} />;
}

export function GlassDropdownMenuSeparator({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <MenuSeparator
      data-glass-item=""
      style={style}
      className={cx(styles.separator, className)}
    />
  );
}

export default GlassDropdownMenu;
