import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { GlassToastRegion } from "../src/glass/toast";
import { DocPageView } from "./components/DocPageView";
import { DocsLayout } from "./components/DocsLayout";
import { PAGES, pageBySlug } from "./data/content";

type Theme = "light" | "dark";

const BASE_PREFIX = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

/** 从浏览器路径中解析当前文档 slug（兼容本地 / 与 GitHub Pages 子路径部署） */
function readSlugFromLocation(): string {
  const rawPath = window.location.pathname;
  const stripped =
    BASE_PREFIX && rawPath.startsWith(BASE_PREFIX)
      ? rawPath.slice(BASE_PREFIX.length)
      : rawPath;
  const path = stripped.replace(/\/+$/, "");
  const match = path.match(/^\/docs\/([^/]+)$/);
  if (match && pageBySlug(match[1])) {
    return match[1];
  }
  return "introduction";
}

function readInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem("lg-docs-theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function DocsApp() {
  const [slug, setSlug] = useState<string>(readSlugFromLocation);
  const [theme, setTheme] = useState<Theme>(readInitialTheme);

  const page = pageBySlug(slug) ?? PAGES[0];

  /* 同步主题属性、移动端浏览器状态栏 theme-color 与持久化存储（确保首帧与 GlassLens 采样一致） */
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    const statusBarColor = theme === "dark" ? "#0b0c0e" : "#fbfbfc";
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]:not([media])',
    );
    if (meta) {
      meta.content = statusBarColor;
    } else {
      const next = document.createElement("meta");
      next.name = "theme-color";
      next.content = statusBarColor;
      document.head.appendChild(next);
    }
    try {
      window.localStorage.setItem("lg-docs-theme", theme);
    } catch {
      /* 忽略隐私模式存储限制 */
    }
  }, [theme]);

  /* 同步页面标题与浏览器前进/后退历史栈 */
  useEffect(() => {
    document.title = `${page.title} — @lec-space/ui`;
  }, [page.title]);

  useEffect(() => {
    const onPopState = () => {
      setSlug(readSlugFromLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((nextSlug: string) => {
    const target = pageBySlug(nextSlug) ? nextSlug : "introduction";
    const nextPath = `${BASE_PREFIX}/docs/${target}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState(null, "", nextPath);
    }
    setSlug(target);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <>
      <DocsLayout
        page={page}
        theme={theme}
        onThemeChange={setTheme}
        onNavigate={navigate}
      >
        <DocPageView key={page.slug} page={page} onNavigate={navigate} />
      </DocsLayout>
      {/* 全局通知采用本库 macOS 27 液态玻璃通知栈自举 */}
      <GlassToastRegion side="top" align="center" />
    </>
  );
}
