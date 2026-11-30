import { ArrowUp, Menu, Moon, Search, Sun } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { GlassBadge } from "../../src/glass/badge";
import { GlassTabs } from "../../src/glass/tabs";
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../src/primitives/dialog";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../../src/primitives/drawer";
import { Input, InputAddon, InputClear, InputGroup } from "../../src/primitives/input";
import { Kbd, Text } from "../../src/primitives/typography";
import { cx } from "../../src/utils/cx";
import { DOC_GROUPS, PAGES, type DocPage } from "../data/content";
import styles from "./DocsLayout.module.scss";

export type DocsLayoutProps = {
  /** 当前展示的文档页 */
  page: DocPage;
  /** 当前主题 */
  theme: "light" | "dark";
  /** 切换主题回调 */
  onThemeChange: (theme: "light" | "dark") => void;
  /** 导航至指定 slug */
  onNavigate: (slug: string) => void;
  children: ReactNode;
};

/** 侧边目录树（桌面吸顶与移动端抽屉共用） */
function SidebarNav({
  currentSlug,
  onSelect,
}: {
  currentSlug: string;
  onSelect: (slug: string) => void;
}) {
  return (
    <nav className={styles.nav} aria-label="组件文档目录">
      {DOC_GROUPS.map((group) => {
        const items = PAGES.filter((p) => p.group === group.id);
        return (
          <div key={group.id} className={styles.navGroup}>
            <p className={styles.navGroupTitle}>
              <span>{group.title}</span>
              <span>{items.length}</span>
            </p>
            {items.map((item) => {
              const active = item.slug === currentSlug;
              return (
                <a
                  key={item.slug}
                  href={`/docs/${item.slug}`}
                  className={cx(styles.navLink, active && styles.navLinkActive)}
                  aria-current={active ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelect(item.slug);
                  }}
                >
                  <span className={styles.navLinkLabel}>{item.title}</span>
                  {item.tag === "零 Three" ? (
                    <span className={cx(styles.navPill, styles.navPillAccent)}>
                      零 Three
                    </span>
                  ) : item.verb ? (
                    <span className={styles.navPill}>{item.verb}</span>
                  ) : null}
                </a>
              );
            })}
          </div>
        );
      })}

      <div className={styles.navGroup}>
        <p className={styles.navGroupTitle}>
          <span>AI 与产物</span>
        </p>
        <a
          href="/llms.txt"
          target="_blank"
          rel="noreferrer"
          className={styles.navLink}
        >
          <span className={styles.navLinkLabel}>llms.txt（索引）</span>
        </a>
        <a
          href="/llms-full.txt"
          target="_blank"
          rel="noreferrer"
          className={styles.navLink}
        >
          <span className={styles.navLinkLabel}>llms-full.txt（全量）</span>
        </a>
      </div>
    </nav>
  );
}

/**
 * 正式文档站三栏响应式壳子：
 * 吸顶顶栏（品牌 + ⌘K 快速检索 + llms.txt + 液态主题切换）+ 左目录 + 中正文 + 右页内 TOC。
 */
export function DocsLayout({
  page,
  theme,
  onThemeChange,
  onNavigate,
  children,
}: DocsLayoutProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  /* 监听页面滚动状态，驱动顶栏 macOS Scroll Edge 渐隐效果 */
  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 8);
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  /* 全局监听 ⌘K / Ctrl+K 快捷键打开文档检索弹窗 */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const headings = useMemo(() => {
    const items: Array<{ id: string; text: string }> = [];
    for (const b of page.blocks) {
      if (b.type === "h") items.push({ id: b.id, text: b.text });
    }
    return items;
  }, [page]);

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PAGES;
    return PAGES.filter((p) => {
      const hay = [p.title, p.exportName, p.slug, p.verb, p.signature, p.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const handleSelectSlug = (slug: string) => {
    onNavigate(slug);
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <div className={styles.shell}>
      <header className={styles.header} data-scrolled={scrolled ? "" : undefined}>
        <div className={styles.headerInner}>
          <div className={styles.brandGroup}>
            <Drawer side="left" open={mobileOpen} onOpenChange={setMobileOpen}>
              <DrawerTrigger
                render={
                  <button
                    type="button"
                    className={styles.mobileMenuBtn}
                    aria-label="打开导航目录"
                  >
                    <Menu size={16} />
                  </button>
                }
              />
              <DrawerBackdrop />
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>@lec-space/ui</DrawerTitle>
                </DrawerHeader>
                <div className={styles.mobileNavScroll}>
                  <SidebarNav
                    currentSlug={page.slug}
                    onSelect={handleSelectSlug}
                  />
                </div>
                <DrawerClose variant="icon" aria-label="关闭目录" />
              </DrawerContent>
            </Drawer>

            <a
              href="/docs/introduction"
              className={styles.brandLink}
              onClick={(e) => {
                e.preventDefault();
                handleSelectSlug("introduction");
              }}
            >
              <span className={styles.brandMark} aria-hidden="true">
                LG
              </span>
              <span>@lec-space/ui</span>
            </a>
            <GlassBadge>v2 Docs</GlassBadge>
          </div>

          <div className={styles.headerRight}>
            <button
              type="button"
              className={styles.searchTrigger}
              onClick={() => setSearchOpen(true)}
            >
              <Search size={14} />
              <span className={styles.searchLabel}>搜索组件与文档…</span>
              <Kbd>⌘K</Kbd>
            </button>

            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className={styles.llmsLink}
            >
              llms.txt
            </a>

            <GlassTabs<"light" | "dark">
              aria-label="切换文档站主题"
              size="sm"
              value={theme}
              onValueChange={onThemeChange}
              options={[
                { value: "light", label: "浅色", icon: <Sun /> },
                { value: "dark", label: "深色", icon: <Moon /> },
              ]}
            />
          </div>
        </div>
      </header>

      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <SidebarNav currentSlug={page.slug} onSelect={handleSelectSlug} />
        </aside>

        <main className={styles.main}>{children}</main>

        <aside className={styles.toc} aria-label="本页目录">
          {headings.length > 0 && (
            <>
              <p className={styles.tocTitle}>本页目录</p>
              <ul className={styles.tocList}>
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className={styles.tocLink}>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
          <button
            type="button"
            className={styles.backTopBtn}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp size={13} />
            返回顶部
          </button>
        </aside>
      </div>

      {/* ⌘K 快速检索弹窗（完全由本库 Dialog + Input 原子构建） */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogBackdrop />
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>快速检索文档</DialogTitle>
            <DialogDescription>
              输入中文名、英文导出名或交互动词（如 button、拉断、dialog）
            </DialogDescription>
          </DialogHeader>

          <InputGroup>
            <InputAddon>
              <Search />
            </InputAddon>
            <Input
              autoFocus
              value={query}
              onValueChange={setQuery}
              placeholder={`搜索全部 ${PAGES.length} 篇文档…`}
              onKeyDown={(e) => {
                if (e.key === "Enter" && filteredPages.length > 0) {
                  handleSelectSlug(filteredPages[0].slug);
                }
              }}
            />
            <InputClear />
          </InputGroup>

          <div className={styles.searchResults}>
            {filteredPages.length === 0 ? (
              <Text size="ui" tone="muted" style={{ padding: "12px 4px" }}>
                没有找到与「{query}」匹配的组件或指南。
              </Text>
            ) : (
              filteredPages.map((item) => (
                <button
                  key={item.slug}
                  type="button"
                  className={styles.searchItem}
                  onClick={() => handleSelectSlug(item.slug)}
                >
                  <div className={styles.searchItemMeta}>
                    <span className={styles.searchItemTitle}>{item.title}</span>
                    <span className={styles.searchItemDesc}>
                      {item.signature ?? item.description}
                    </span>
                  </div>
                  {item.exportName && (
                    <span className={styles.navPill}>{item.exportName}</span>
                  )}
                </button>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
