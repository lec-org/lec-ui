"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** 组件库内置语言区域 */
export type UILocale = "zh-CN" | "en-US";

/** 主题色板模式（支持跟随系统） */
export type ColorScheme = "light" | "dark" | "system";

/** 解析后的实际明暗主题 */
export type ResolvedColorScheme = "light" | "dark";

export interface UIContextValue {
  /** 当前语言区域，默认 zh-CN */
  locale: UILocale;
  /** 当前配置的主题模式 */
  colorScheme: ColorScheme;
  /** 解析后的实际明暗主题 */
  resolvedColorScheme: ResolvedColorScheme;
  /** 切换主题模式 */
  setColorScheme: (scheme: ColorScheme) => void;
  /** 当前活跃模态浮层数量（供 Electron 等宿主判断是否隐藏原生视图） */
  overlayCount: number;
  /** 内部使用：注册/注销一个活跃模态浮层 */
  registerOverlay: () => () => void;
}

export interface UIProviderProps {
  /** 语言区域，默认 zh-CN */
  locale?: UILocale;
  /** 受控主题模式 */
  colorScheme?: ColorScheme;
  /** 非受控默认主题模式，默认 system */
  defaultColorScheme?: ColorScheme;
  /** 主题模式变更回调 */
  onColorSchemeChange?: (scheme: ColorScheme) => void;
  /** 是否自动将主题同步至 document.documentElement[data-theme]，默认 false（显式开启或受控切换时同步） */
  syncDocumentTheme?: boolean;
  /** 模态浮层活跃数量变化回调（如 Electron 主进程在 count > 0 时隐藏 WebContentsView） */
  onOverlayChange?: (activeCount: number) => void;
  children: ReactNode;
}

function getSystemScheme(): ResolvedColorScheme {
  if (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

function getDocumentTheme(): ResolvedColorScheme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.theme;
    if (attr === "dark" || attr === "light") return attr;
  }
  return getSystemScheme();
}

const NOOP = () => {};
const NOOP_REGISTER = () => NOOP;

const UIContext = createContext<UIContextValue | null>(null);

/**
 * 全局 UI 配置与宿主协同提供器（零样式、零 WebGL）。
 * 统一承载语言区域（locale）、明暗主题状态（colorScheme）与模态浮层活跃计数回调（onOverlayChange），
 * 使 Electron / 多视图宿主可通过单点监听自动协同原生层显隐。
 */
export function UIProvider({
  locale = "zh-CN",
  colorScheme,
  defaultColorScheme = "system",
  onColorSchemeChange,
  syncDocumentTheme = false,
  onOverlayChange,
  children,
}: UIProviderProps) {
  const [innerScheme, setInnerScheme] =
    useState<ColorScheme>(defaultColorScheme);
  const [systemScheme, setSystemScheme] =
    useState<ResolvedColorScheme>(getSystemScheme);
  const [overlayCount, setOverlayCount] = useState(0);

  const countRef = useRef(0);
  const onOverlayChangeRef = useRef(onOverlayChange);
  onOverlayChangeRef.current = onOverlayChange;

  const activeScheme = colorScheme ?? innerScheme;
  const resolvedColorScheme: ResolvedColorScheme =
    activeScheme === "system" ? systemScheme : activeScheme;

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystemScheme(mq.matches ? "dark" : "light");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!syncDocumentTheme || typeof document === "undefined") return;
    if (activeScheme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = activeScheme;
    }
  }, [activeScheme, syncDocumentTheme]);

  const setColorScheme = useCallback(
    (next: ColorScheme) => {
      if (colorScheme === undefined) {
        setInnerScheme(next);
      }
      onColorSchemeChange?.(next);
    },
    [colorScheme, onColorSchemeChange],
  );

  const registerOverlay = useCallback(() => {
    let released = false;
    countRef.current += 1;
    const nextUp = countRef.current;
    setOverlayCount(nextUp);
    onOverlayChangeRef.current?.(nextUp);

    return () => {
      if (released) return;
      released = true;
      countRef.current = Math.max(0, countRef.current - 1);
      const nextDown = countRef.current;
      setOverlayCount(nextDown);
      onOverlayChangeRef.current?.(nextDown);
    };
  }, []);

  const value = useMemo<UIContextValue>(
    () => ({
      locale,
      colorScheme: activeScheme,
      resolvedColorScheme,
      setColorScheme,
      overlayCount,
      registerOverlay,
    }),
    [
      locale,
      activeScheme,
      resolvedColorScheme,
      setColorScheme,
      overlayCount,
      registerOverlay,
    ],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

/** 读取全局 UI 配置；未包裹 UIProvider 时返回安全默认值 */
export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (ctx) return ctx;
  const resolved = getDocumentTheme();
  return {
    locale: "zh-CN",
    colorScheme: "system",
    resolvedColorScheme: resolved,
    setColorScheme: NOOP,
    overlayCount: 0,
    registerOverlay: NOOP_REGISTER,
  };
}

/** 读取并切换全局明暗主题（内置在亮/暗间快速翻转的 toggleColorScheme） */
export function useColorScheme() {
  const { colorScheme, resolvedColorScheme, setColorScheme } = useUI();
  const toggleColorScheme = useCallback(() => {
    setColorScheme(resolvedColorScheme === "dark" ? "light" : "dark");
  }, [resolvedColorScheme, setColorScheme]);

  return {
    colorScheme,
    resolvedColorScheme,
    setColorScheme,
    toggleColorScheme,
  };
}

/**
 * 向最近的 UIProvider 注册活跃模态浮层状态。
 * `active` 为 true 时计数 +1，变为 false 或组件卸载时自动释放 -1。
 */
export function useOverlayRegistration(active: boolean) {
  const ctx = useContext(UIContext);
  const registerOverlay = ctx?.registerOverlay;

  useEffect(() => {
    if (!active || !registerOverlay) return;
    return registerOverlay();
  }, [active, registerOverlay]);
}
