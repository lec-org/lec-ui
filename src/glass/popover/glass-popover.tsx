"use client";

import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  type PopoverProps,
} from "@ui-sdk/react/popover";
import { useContext, type ComponentProps, type ReactNode } from "react";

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
import styles from "./popover.module.scss";

export type GlassPopoverProps = PopoverProps & {
  /**
   * 气泡浮入方向：`bottom`（默认）按钮上抛、面板由下浮入；`top` 按钮下沉、面板由上落入。
   */
  from?: "top" | "bottom";
};

export type GlassPopoverTriggerProps = {
  children?: ReactNode;
  className?: string;
} & Omit<
  ComponentProps<typeof PopoverTrigger>,
  "children" | "className" | "render"
>;

export type GlassPopoverContentProps = {
  children?: ReactNode;
  className?: string;
  /** 面板相对触发按钮的覆盖模式：`center`（居中原位膨胀）或 `edge`（贴边向外生长）。 */
  over?: "center" | "edge";
  /** `over="edge"` 时的展开方向。 */
  side?: "top" | "bottom";
} & Omit<
  ComponentProps<typeof PopoverContent>,
  "children" | "className" | "render" | "side" | "inline"
>;

export type GlassPopoverCloseProps = {
  /** `quiet` 柔和半透按钮；`solid` 高对比主操作按钮。 */
  variant?: "quiet" | "solid";
  className?: string;
} & Omit<ComponentProps<typeof PopoverClose>, "className" | "render">;

const OVER_CLASS = {
  center: OVER_CENTER,
  edge: OVER_EDGE,
} as const;

/**
 * 液态玻璃气泡面板原子（Unfold / MORPH）。
 *
 * 行为由 `@ui-sdk/react/popover` 托管；点击触发按钮时，按钮自身化作气泡卡片原位膨胀展开，
 * 关闭时内容先淡出、卡片柔和收回按钮并逐字浮现标签。
 */
export function GlassPopover({
  children,
  from = "bottom",
  ...options
}: GlassPopoverProps) {
  const popup = useGlassPopup({ opening: "morph", from });
  return (
    <Popover {...options}>
      <GlassPopupContext.Provider value={popup}>
        {children}
      </GlassPopupContext.Provider>
    </Popover>
  );
}

export function GlassPopoverTrigger({
  children,
  className,
  ...rest
}: GlassPopoverTriggerProps) {
  const popup = useContext(GlassPopupContext);
  return (
    <PopoverTrigger
      data-glass-host=""
      className={cx(styles.trigger, className)}
      {...rest}
    >
      {popup && <GlassPopupAnchor popup={popup} />}
      <span className={styles.triggerInner}>{spellLabel(children)}</span>
    </PopoverTrigger>
  );
}

export function GlassPopoverContent({
  children,
  className,
  over = "center",
  side = "bottom",
  align = "center",
  sideOffset,
  ...rest
}: GlassPopoverContentProps) {
  const popup = useContext(GlassPopupContext);
  return (
    <PopoverContent
      data-glass-popup=""
      data-glass-skip=""
      side={over === "center" ? "bottom" : side}
      align={align}
      sideOffset={sideOffset ?? 0}
      className={cx(
        styles.content,
        sideOffset === undefined ? OVER_CLASS[over] : undefined,
        className,
      )}
      {...rest}
    >
      {popup && <GlassPopupSurface popup={popup} />}
      <GlassPopupContext.Provider value={null}>
        <div data-glass-list="" className={styles.list}>
          {children}
        </div>
      </GlassPopupContext.Provider>
    </PopoverContent>
  );
}

export function GlassPopoverTitle({
  className,
  ...rest
}: { className?: string } & Omit<
  ComponentProps<typeof PopoverTitle>,
  "className" | "render"
>) {
  return <PopoverTitle className={cx(styles.title, className)} {...rest} />;
}

export function GlassPopoverDescription({
  className,
  ...rest
}: { className?: string } & Omit<
  ComponentProps<typeof PopoverDescription>,
  "className" | "render"
>) {
  return (
    <PopoverDescription
      className={cx(styles.description, className)}
      {...rest}
    />
  );
}

export function GlassPopoverClose({
  variant = "quiet",
  className,
  ...rest
}: GlassPopoverCloseProps) {
  return (
    <PopoverClose
      data-glass-pick=""
      className={cx(
        styles.close,
        variant === "solid" ? styles.closeSolid : styles.closeQuiet,
        className,
      )}
      {...rest}
    />
  );
}

export default GlassPopover;
