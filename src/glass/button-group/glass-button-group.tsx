"use client";

import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";

import { GlassLayer, type GlassMaterial } from "../../engine/glass-layer";
import { GlassPopupAnchor, GlassPopupContext } from "../../engine/glass-popup";
import { cx } from "../../utils/cx";
import styles from "./button-group.module.scss";

export type GlassButtonGroupSize = "sm" | "md" | "lg";
export type GlassButtonGroupOrientation = "horizontal" | "vertical";

export interface GlassButtonGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "className"> {
  children?: ReactNode;
  /** 排列方向：`horizontal`（横向胶囊，默认）或 `vertical`（纵向堆叠）。 */
  orientation?: GlassButtonGroupOrientation;
  /** 尺寸阶梯：`sm`(32px) / `md`(40px) / `lg`(48px)。 */
  size?: GlassButtonGroupSize;
  /** 玻璃材质：`clear`（透明折射玻璃，默认，自动随背景明暗反色）或 `tinted`（有色玻璃，可通过 `--lg-group-bg` 染色）。 */
  material?: GlassMaterial;
  /** Clear 材质着霜度（0–1）。 */
  tint?: number;
  className?: string;
}

export interface GlassButtonGroupItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  children?: ReactNode;
  /** 挂载到单个子元素（如路由链接或菜单触发器）。 */
  asChild?: boolean;
  className?: string;
}

interface GroupCtx {
  size: GlassButtonGroupSize;
  vertical: boolean;
}

const GroupContext = createContext<GroupCtx>({ size: "md", vertical: false });
const STACKED_OPTICS = { shadowOffset: 0.35, shadowSoftness: 0.35 };

const PAD_CLASS: Record<GlassButtonGroupSize, string> = {
  sm: styles.padSm,
  md: styles.padMd,
  lg: styles.padLg,
};

const STACKED_CLASS: Record<GlassButtonGroupSize, string> = {
  sm: styles.stackedSm,
  md: styles.stackedMd,
  lg: styles.stackedLg,
};

const ITEM_SIZE_CLASS: Record<GlassButtonGroupSize, string> = {
  sm: styles.itemSm,
  md: styles.itemMd,
  lg: styles.itemLg,
};

/**
 * 液态玻璃按钮组原子（Share）。
 *
 * 多项关联操作共享同一块玻璃本体；嵌套 `GlassButtonGroup` 时外层仅负责间距排布，
 * 置于 `GlassDropdownMenu` / `GlassMenu` 内时自动成为整组液态菜单锚点。
 */
export function GlassButtonGroup({
  children,
  orientation = "horizontal",
  size = "md",
  material = "clear",
  tint,
  className,
  ...rest
}: GlassButtonGroupProps) {
  const vertical = orientation === "vertical";
  const popup = useContext(GlassPopupContext);

  // 嵌套分组模式：外层仅提供间距容器，每个子分组拥有独立玻璃体
  if (
    Children.toArray(children).some(
      (child) => isValidElement(child) && child.type === GlassButtonGroup,
    )
  ) {
    return (
      <div
        role="group"
        data-orientation={orientation}
        className={cx(
          styles.outerGroup,
          vertical && styles.outerVertical,
          className,
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      role="group"
      data-glass-host=""
      data-orientation={orientation}
      data-glass-fill={popup && material === "tinted" ? "" : undefined}
      className={cx(
        styles.root,
        vertical && styles.vertical,
        vertical && STACKED_CLASS[size],
        PAD_CLASS[size],
        styles[material],
        className,
      )}
      {...rest}
    >
      {popup ? (
        <GlassPopupAnchor popup={popup} />
      ) : (
        <GlassLayer
          material={material}
          tint={tint}
          optics={vertical ? STACKED_OPTICS : undefined}
        />
      )}
      <GroupContext.Provider value={{ size, vertical }}>
        {children}
      </GroupContext.Provider>
    </div>
  );
}

export function GlassButtonGroupItem({
  children,
  asChild = false,
  className,
  type = "button",
  ...rest
}: GlassButtonGroupItemProps) {
  const { size } = useContext(GroupContext);
  const classes = cx(styles.item, ITEM_SIZE_CLASS[size], className);
  if (asChild) {
    const child = Children.only(children) as ReactElement<{ className?: string }>;
    return cloneElement(child, {
      ...rest,
      className: cx(classes, child.props.className),
    } as Record<string, unknown>);
  }
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export function GlassButtonGroupSeparator({
  className,
}: {
  className?: string;
}) {
  const { vertical } = useContext(GroupContext);
  return (
    <span
      role="separator"
      aria-orientation={vertical ? "horizontal" : "vertical"}
      className={cx(
        vertical ? styles.separatorVertical : styles.separatorHorizontal,
        className,
      )}
    />
  );
}

export function GlassButtonGroupText({
  children,
  className,
  ...rest
}: { children?: ReactNode; className?: string } & Omit<
  HTMLAttributes<HTMLSpanElement>,
  "children" | "className"
>) {
  const { size } = useContext(GroupContext);
  return (
    <span
      className={cx(styles.text, ITEM_SIZE_CLASS[size], className)}
      {...rest}
    >
      {children}
    </span>
  );
}

export default GlassButtonGroup;
