"use client";

import {
  createContext,
  useContext,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { GlassLayer, type GlassOptics } from "../../engine/glass-layer";
import { cx } from "../../utils/cx";
import styles from "./sidebar.module.scss";

const SidebarContext = createContext<{ collapsed: boolean }>({
  collapsed: false,
});

export interface GlassSidebarProps extends ComponentPropsWithoutRef<"aside"> {
  /** 是否收起为仅图标窄栏（64px），默认 false */
  collapsed?: boolean;
  /** 展开态宽度，默认 248px */
  width?: number | string;
  /** 是否实时采样背后流动内容，默认 false（静止零消耗） */
  live?: boolean;
  /** 径向磨砂半径（px），默认 6 */
  blur?: number;
  /** 着霜浓度（0–1），默认 0.72 */
  tint?: number;
  /** 光学细调参数 */
  optics?: GlassOptics;
}

/**
 * 悬浮液态侧边栏原子（对标 macOS 27 `Sidebars - Composed`）。
 *
 * 独立圆角玻璃导航栏，支持分组折叠、选中态胶囊高亮、尾随数字徽标与窄栏折叠模式，
 * 内外圆角严格遵循同心圆角公式（外 `22px` - 内距 `10px` = 项 `12px`）。
 */
export function GlassSidebar({
  collapsed = false,
  width,
  live = false,
  blur = 6,
  tint = 0.72,
  optics,
  style,
  className,
  children,
  ...rest
}: GlassSidebarProps) {
  const customStyle: CSSProperties = {
    ...(width != null
      ? ({
          "--lg-sidebar-w": typeof width === "number" ? `${width}px` : width,
        } as CSSProperties)
      : {}),
    ...style,
  };

  return (
    <SidebarContext.Provider value={{ collapsed }}>
      <aside
        data-glass-host=""
        data-collapsed={collapsed ? "" : undefined}
        style={customStyle}
        className={cx(styles.root, collapsed && styles.collapsed, className)}
        {...rest}
      >
        <GlassLayer
          material="clear"
          live={live}
          blur={blur}
          tint={tint}
          swell={false}
          optics={optics}
        />
        {children}
      </aside>
    </SidebarContext.Provider>
  );
}

/** 侧边栏顶部工作区/品牌头 */
export function GlassSidebarHeader({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.header, className)} {...rest} />;
}

/** 侧边栏可滚动导航列表主体 */
export function GlassSidebarContent({
  className,
  ...rest
}: ComponentPropsWithoutRef<"nav">) {
  return <nav className={cx(styles.content, className)} {...rest} />;
}

/** 侧边栏底部固定操作区 */
export function GlassSidebarFooter({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.footer, className)} {...rest} />;
}

export interface GlassSidebarGroupProps extends ComponentPropsWithoutRef<"div"> {
  /** 分组标题 */
  label?: ReactNode;
  /** 是否允许点击标题折叠/展开 */
  collapsible?: boolean;
  /** 折叠分组的初始展开状态，默认 true */
  defaultOpen?: boolean;
}

/** 侧边栏导航分组（支持原生折叠） */
export function GlassSidebarGroup({
  label,
  collapsible = false,
  defaultOpen = true,
  className,
  children,
  ...rest
}: GlassSidebarGroupProps) {
  const { collapsed } = useContext(SidebarContext);
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={cx(styles.group, className)} {...rest}>
      {label != null && !collapsed &&
        (collapsible ? (
          <button
            type="button"
            aria-expanded={open}
            className={cx(styles.groupHeader, styles.groupCollapsible)}
            onClick={() => setOpen((v) => !v)}
          >
            <span>{label}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className={styles.chevron}
              data-open={open ? "" : undefined}
              aria-hidden="true"
            >
              <path
                d="M4.25 2.5L7.75 6l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : (
          <div className={styles.groupHeader}>{label}</div>
        ))}
      <div
        className={styles.groupCollapse}
        data-closed={collapsible && !open && !collapsed ? "" : undefined}
        aria-hidden={collapsible && !open && !collapsed ? true : undefined}
      >
        <div className={styles.groupItems}>{children}</div>
      </div>
    </div>
  );
}

export interface GlassSidebarItemProps
  extends ComponentPropsWithoutRef<"button"> {
  /** 左侧图标 */
  icon?: ReactNode;
  /** 右侧计数或状态徽标 */
  badge?: ReactNode;
  /** 当前是否激活选中 */
  active?: boolean;
}

/** 侧边栏导航项 */
export function GlassSidebarItem({
  icon,
  badge,
  active = false,
  type = "button",
  className,
  children,
  ...rest
}: GlassSidebarItemProps) {
  const { collapsed } = useContext(SidebarContext);
  return (
    <button
      type={type}
      aria-current={active ? "page" : undefined}
      data-active={active ? "" : undefined}
      title={collapsed && typeof children === "string" ? children : undefined}
      className={cx(styles.item, className)}
      {...rest}
    >
      {icon != null && (
        <span className={styles.itemIcon} aria-hidden="true">
          {icon}
        </span>
      )}
      {!collapsed && <span className={styles.itemLabel}>{children}</span>}
      {!collapsed && badge != null && (
        <span className={styles.itemBadge}>{badge}</span>
      )}
    </button>
  );
}
