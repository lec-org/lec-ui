"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import { useOverlayRegistration } from "../provider";
import styles from "./app-shell.module.scss";

export interface AppShellContextValue {
  /** 当前左侧导航栏宽度（px） */
  navbarWidth: number;
  /** 左侧导航栏是否处于收起态 */
  navbarCollapsed: boolean;
  /** 切换左侧导航栏展开/收起 */
  toggleNavbar: () => void;
  /** 显式设置左侧导航栏折叠态 */
  setNavbarCollapsed: (collapsed: boolean) => void;
  /** 右侧检查器/辅助栏是否处于收起态 */
  asideCollapsed: boolean;
  /** 切换右侧栏展开/收起 */
  toggleAside: () => void;
  /** 显式设置右侧栏折叠态 */
  setAsideCollapsed: (collapsed: boolean) => void;
  /** 是否允许拖拽调节左侧导航栏宽度 */
  navbarResizable: boolean;
  /** 当前是否处于拖拽调宽中（暂停过渡动画保持 60fps 跟手） */
  resizing: boolean;
  /** 内部使用：开始拖拽左栏边界 */
  startResizeNavbar: (e: ReactPointerEvent<HTMLDivElement>) => void;
  /** 内部使用：重置左栏宽度至默认值 */
  resetNavbarWidth: () => void;
  /** 当前是否处于窄屏抽屉模式（mobileNavbarOpen 控制抽屉显示） */
  mobileNavbarOpen: boolean;
  /** 切换窄屏导航抽屉 */
  setMobileNavbarOpen: (open: boolean) => void;
  /** 左侧栏最小/最大宽度（供无障碍 aria-valuemin/max 使用） */
  minNavbarWidth: number;
  maxNavbarWidth: number;
  /** 键盘步进微调左栏宽度 */
  nudgeNavbarWidth: (delta: number) => void;
}

const AppShellContext = createContext<AppShellContextValue | null>(null);

/** 读取所属 AppShell 的侧栏折叠态、宽度与开关方法 */
export function useAppShell(): AppShellContextValue {
  const ctx = useContext(AppShellContext);
  if (!ctx) {
    throw new Error("useAppShell() 必须在 <AppShell> 内部使用");
  }
  return ctx;
}

export interface AppShellProps extends ComponentPropsWithoutRef<"div"> {
  /** 顶部导航栏高度（px），默认 52；设为 0 则不预留顶栏高度 */
  headerHeight?: number;
  /** 受控左侧导航栏宽度（px） */
  navbarWidth?: number;
  /** 非受控默认左侧导航栏宽度（px），默认 240 */
  defaultNavbarWidth?: number;
  /** 左栏宽度变更回调 */
  onNavbarWidthChange?: (width: number) => void;
  /** 允许拖拽调节左栏宽度，默认 false */
  navbarResizable?: boolean;
  /** 左栏最小宽度（px），默认 180 */
  minNavbarWidth?: number;
  /** 左栏最大宽度（px），默认 380 */
  maxNavbarWidth?: number;
  /** 受控左栏收起态 */
  navbarCollapsed?: boolean;
  /** 非受控默认左栏收起态，默认 false */
  defaultNavbarCollapsed?: boolean;
  /** 左栏收起态变更回调 */
  onNavbarCollapsedChange?: (collapsed: boolean) => void;
  /** 右侧栏宽度（px），默认 264 */
  asideWidth?: number;
  /** 受控右栏收起态 */
  asideCollapsed?: boolean;
  /** 非受控默认右栏收起态，默认 false */
  defaultAsideCollapsed?: boolean;
  /** 右栏收起态变更回调 */
  onAsideCollapsedChange?: (collapsed: boolean) => void;
  /** 局部嵌入式模式（使用容器高度 100% 而非全视口 100dvh，适合工作区子视图与文档预览），默认 false */
  embedded?: boolean;
  children?: ReactNode;
}

/**
 * Apple HIG 布局和组织 · 四栏响应式应用壳层（Header + 可拖拽/可折叠 Navbar + Main + 可选 Aside / Footer，零 WebGL）。
 * 统一承接桌面级知识库、管理台与多栏协作应用的窗口拓扑；左栏支持 1px 发丝线 + 9px 隐形热区跟手拖拽与双击复原。
 */
export function AppShell({
  headerHeight = 52,
  navbarWidth: controlledWidth,
  defaultNavbarWidth = 240,
  onNavbarWidthChange,
  navbarResizable = false,
  minNavbarWidth = 180,
  maxNavbarWidth = 380,
  navbarCollapsed: controlledNavCollapsed,
  defaultNavbarCollapsed = false,
  onNavbarCollapsedChange,
  asideWidth = 264,
  asideCollapsed: controlledAsideCollapsed,
  defaultAsideCollapsed = false,
  onAsideCollapsedChange,
  embedded = false,
  className,
  style,
  children,
  ...rest
}: AppShellProps) {
  const [innerWidth, setInnerWidth] = useState(defaultNavbarWidth);
  const [innerNavCollapsed, setInnerNavCollapsed] = useState(
    defaultNavbarCollapsed,
  );
  const [innerAsideCollapsed, setInnerAsideCollapsed] = useState(
    defaultAsideCollapsed,
  );
  const [mobileNavbarOpen, setMobileNavbarOpen] = useState(false);
  const [resizing, setResizing] = useState(false);

  const navbarWidth = controlledWidth ?? innerWidth;
  const navbarCollapsed = controlledNavCollapsed ?? innerNavCollapsed;
  const asideCollapsed = controlledAsideCollapsed ?? innerAsideCollapsed;

  const widthRef = useRef(navbarWidth);
  widthRef.current = navbarWidth;

  // 窄屏导航抽屉打开时同步通知 UIProvider（Electron 主进程可自动协同隐藏原生视图）
  useOverlayRegistration(mobileNavbarOpen);

  useEffect(() => {
    if (!mobileNavbarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavbarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileNavbarOpen]);

  const commitWidth = useCallback(
    (next: number) => {
      const clamped = Math.round(
        Math.max(minNavbarWidth, Math.min(maxNavbarWidth, next)),
      );
      if (controlledWidth === undefined) setInnerWidth(clamped);
      onNavbarWidthChange?.(clamped);
    },
    [controlledWidth, minNavbarWidth, maxNavbarWidth, onNavbarWidthChange],
  );

  const setNavbarCollapsed = useCallback(
    (next: boolean) => {
      if (controlledNavCollapsed === undefined) setInnerNavCollapsed(next);
      onNavbarCollapsedChange?.(next);
    },
    [controlledNavCollapsed, onNavbarCollapsedChange],
  );

  const setAsideCollapsed = useCallback(
    (next: boolean) => {
      if (controlledAsideCollapsed === undefined) setInnerAsideCollapsed(next);
      onAsideCollapsedChange?.(next);
    },
    [controlledAsideCollapsed, onAsideCollapsedChange],
  );

  const toggleNavbar = useCallback(() => {
    setNavbarCollapsed(!navbarCollapsed);
  }, [navbarCollapsed, setNavbarCollapsed]);

  const toggleAside = useCallback(() => {
    setAsideCollapsed(!asideCollapsed);
  }, [asideCollapsed, setAsideCollapsed]);

  const resetNavbarWidth = useCallback(() => {
    commitWidth(defaultNavbarWidth);
  }, [commitWidth, defaultNavbarWidth]);

  const nudgeNavbarWidth = useCallback(
    (delta: number) => {
      commitWidth(widthRef.current + delta);
    },
    [commitWidth],
  );

  const startResizeNavbar = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!navbarResizable || navbarCollapsed) return;
      e.preventDefault();
      const startX = e.clientX;
      const startW = widthRef.current;
      const isRtl = getComputedStyle(e.currentTarget).direction === "rtl";
      setResizing(true);

      const onMove = (ev: PointerEvent) => {
        const delta = (ev.clientX - startX) * (isRtl ? -1 : 1);
        commitWidth(startW + delta);
      };
      const onUp = () => {
        setResizing(false);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    },
    [navbarResizable, navbarCollapsed, commitWidth],
  );

  const ctxValue = useMemo<AppShellContextValue>(
    () => ({
      navbarWidth,
      navbarCollapsed,
      toggleNavbar,
      setNavbarCollapsed,
      asideCollapsed,
      toggleAside,
      setAsideCollapsed,
      navbarResizable,
      resizing,
      startResizeNavbar,
      resetNavbarWidth,
      mobileNavbarOpen,
      setMobileNavbarOpen,
      minNavbarWidth,
      maxNavbarWidth,
      nudgeNavbarWidth,
    }),
    [
      navbarWidth,
      navbarCollapsed,
      toggleNavbar,
      setNavbarCollapsed,
      asideCollapsed,
      toggleAside,
      setAsideCollapsed,
      navbarResizable,
      resizing,
      startResizeNavbar,
      resetNavbarWidth,
      mobileNavbarOpen,
      minNavbarWidth,
      maxNavbarWidth,
      nudgeNavbarWidth,
    ],
  );

  const rootStyle = {
    "--lg-shell-header-h": `${headerHeight}px`,
    "--lg-shell-navbar-w": `${navbarWidth}px`,
    "--lg-shell-aside-w": `${asideWidth}px`,
    ...style,
  } as CSSProperties;

  return (
    <AppShellContext.Provider value={ctxValue}>
      <div
        {...rest}
        style={rootStyle}
        data-resizing={resizing ? "" : undefined}
        data-navbar-collapsed={navbarCollapsed ? "" : undefined}
        data-aside-collapsed={asideCollapsed ? "" : undefined}
        data-mobile-nav-open={mobileNavbarOpen ? "" : undefined}
        className={cx(styles.shell, embedded && styles.embedded, className)}
      >
        {children}
        {mobileNavbarOpen && (
          <div
            className={styles.mobileBackdrop}
            aria-hidden="true"
            onClick={() => setMobileNavbarOpen(false)}
          />
        )}
      </div>
    </AppShellContext.Provider>
  );
}

export type AppShellHeaderProps = ComponentPropsWithoutRef<"header">;

/** 应用壳层顶部导航栏 */
export function AppShellHeader({ className, ...rest }: AppShellHeaderProps) {
  return <header {...rest} className={cx(styles.header, className)} />;
}

export type AppShellBodyProps = ComponentPropsWithoutRef<"div">;

/** 应用壳层中间多栏主体容器（包裹 Navbar / Main / Aside） */
export function AppShellBody({ className, ...rest }: AppShellBodyProps) {
  return <div {...rest} className={cx(styles.body, className)} />;
}

export type AppShellNavbarProps = ComponentPropsWithoutRef<"aside">;

/** 应用壳层左侧导航栏（支持桌面端折叠与拖拽调宽、窄屏滑出抽屉） */
export function AppShellNavbar({
  className,
  children,
  ...rest
}: AppShellNavbarProps) {
  const {
    navbarWidth,
    navbarCollapsed,
    navbarResizable,
    startResizeNavbar,
    resetNavbarWidth,
    minNavbarWidth,
    maxNavbarWidth,
    nudgeNavbarWidth,
    mobileNavbarOpen,
  } = useAppShell();

  return (
    <aside
      aria-label="主导航栏"
      {...rest}
      data-collapsed={navbarCollapsed ? "" : undefined}
      data-mobile-open={mobileNavbarOpen ? "" : undefined}
      className={cx(
        styles.navbar,
        navbarCollapsed && styles.navbarCollapsed,
        mobileNavbarOpen && styles.navbarMobileOpen,
        className,
      )}
    >
      <div className={styles.navbarScroll}>{children}</div>
      {navbarResizable && !navbarCollapsed && (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="调整导航栏宽度（双击恢复默认）"
          aria-valuemin={minNavbarWidth}
          aria-valuemax={maxNavbarWidth}
          aria-valuenow={navbarWidth}
          tabIndex={0}
          className={styles.resizeHandle}
          onPointerDown={startResizeNavbar}
          onDoubleClick={resetNavbarWidth}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              nudgeNavbarWidth(-16);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              nudgeNavbarWidth(16);
            } else if (e.key === "Home") {
              e.preventDefault();
              resetNavbarWidth();
            }
          }}
        />
      )}
    </aside>
  );
}

export type AppShellMainProps = ComponentPropsWithoutRef<"main"> & {
  /** 主内容区内边距档位，默认 md（20px） */
  padding?: "none" | "sm" | "md" | "lg";
};

/** 应用壳层主内容画布（独立纵向滚动，自动承接剩余空间） */
export function AppShellMain({
  padding = "md",
  className,
  ...rest
}: AppShellMainProps) {
  return (
    <main
      {...rest}
      className={cx(styles.main, styles[`pad_${padding}`], className)}
    />
  );
}

export type AppShellAsideProps = ComponentPropsWithoutRef<"aside">;

/** 应用壳层可选右侧检查器 / 评论 / 目录栏 */
export function AppShellAside({ className, ...rest }: AppShellAsideProps) {
  const { asideCollapsed } = useAppShell();
  return (
    <aside
      aria-label="辅助侧边栏"
      {...rest}
      data-collapsed={asideCollapsed ? "" : undefined}
      className={cx(
        styles.aside,
        asideCollapsed && styles.asideCollapsed,
        className,
      )}
    />
  );
}

export type AppShellFooterProps = ComponentPropsWithoutRef<"footer">;

/** 应用壳层可选底部状态栏 */
export function AppShellFooter({ className, ...rest }: AppShellFooterProps) {
  return <footer {...rest} className={cx(styles.footer, className)} />;
}
