import { ArrowUp, ChevronRight, Menu, Moon, Search, Sun } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { version as PKG_VERSION } from "../../package.json";
import { GlassTabs } from "../../src/glass/tabs";
import { Button } from "../../src/primitives/button";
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
import { Empty } from "../../src/primitives/empty";
import {
  Input,
  InputAddon,
  InputClear,
  InputGroup,
} from "../../src/primitives/input";
import { Tag } from "../../src/primitives/tag";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../src/primitives/tooltip";
import { Kbd } from "../../src/primitives/typography";
import { cx } from "../../src/utils/cx";
import {
  DOC_GROUPS,
  HIG_CATEGORIES,
  higCategoryMeta,
  PAGES,
  type DocPage,
  type HigCategory,
} from "../data/content";
import styles from "./DocsLayout.module.scss";

const BASE_PREFIX = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

/** `@lec-space/ui` 官方矢量品牌图标（蓝色 U + 绿色悬浮控件，明暗主题自动切换配色） */
function LecUiLogo({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 192 192"
      fill="none"
      className={styles.brandMark}
      aria-hidden="true"
    >
      <path
        className={styles.brandMarkU}
        d="M22.5 54C22.5 47.7 26.1 42.3 31.95 40.05L57.9 30C63.6 27.75 69 31.8 69 37.65V102.75C69 120.6 79.65 132 96.75 132C113.85 132 124.5 120.6 124.5 102.75V84C124.5 77.4 129.9 72 136.5 72H159C165.6 72 171 77.4 171 84V102.75C171 144.6 141.6 174 96.75 174C51.9 174 22.5 144.6 22.5 102.75V54Z"
      />
      <path
        className={styles.brandMarkPill}
        d="M126 16.5H150C161.55 16.5 171 25.95 171 37.5C171 49.05 161.55 58.5 150 58.5H126C114.45 58.5 105 49.05 105 37.5C105 25.95 114.45 16.5 126 16.5Z"
      />
    </svg>
  );
}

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

/** 侧边目录树（桌面吸顶与移动端抽屉共用，基础原子按 Apple HIG 七大类分组可折叠） */
function SidebarNav({
  currentSlug,
  onSelect,
}: {
  currentSlug: string;
  onSelect: (slug: string) => void;
}) {
  const [collapsedCats, setCollapsedCats] = useState<Record<string, boolean>>({});

  // 当前激活页面若落在某个已折叠的 HIG 分类下，自动展开该分类
  useEffect(() => {
    const activePage = PAGES.find((p) => p.slug === currentSlug);
    if (activePage?.category) {
      const cat = activePage.category;
      setCollapsedCats((prev) => (prev[cat] ? { ...prev, [cat]: false } : prev));
    }
  }, [currentSlug]);

  const toggleCategory = (cat: HigCategory) => {
    setCollapsedCats((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const renderNavLink = (item: DocPage) => {
    const active = item.slug === currentSlug;
    return (
      <a
        key={item.slug}
        href={`${BASE_PREFIX}/docs/${item.slug}`}
        className={cx(styles.navLink, active && styles.navLinkActive)}
        aria-current={active ? "page" : undefined}
        onClick={(e) => {
          e.preventDefault();
          onSelect(item.slug);
        }}
      >
        <span className={styles.navLinkLabel}>{item.title}</span>
      </a>
    );
  };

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
            {group.id === "primitives" ? (
              <div className={styles.subGroupStack}>
                {HIG_CATEGORIES.map((cat) => {
                  const catItems = items.filter((p) => p.category === cat.id);
                  if (catItems.length === 0) return null;
                  const collapsed = Boolean(collapsedCats[cat.id]);
                  return (
                    <div key={cat.id} className={styles.subGroup}>
                      <button
                        type="button"
                        className={styles.subGroupTrigger}
                        aria-expanded={!collapsed}
                        onClick={() => toggleCategory(cat.id)}
                      >
                        <ChevronRight
                          size={12}
                          className={cx(
                            styles.subGroupChevron,
                            !collapsed && styles.subGroupChevronOpen,
                          )}
                          aria-hidden="true"
                        />
                        <span className={styles.subGroupTitle}>{cat.title}</span>
                        <span className={styles.subGroupCount}>
                          {catItems.length}
                        </span>
                      </button>
                      {!collapsed && (
                        <div className={styles.subGroupList}>
                          {catItems.map(renderNavLink)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              items.map(renderNavLink)
            )}
          </div>
        );
      })}

      <div className={styles.navGroup}>
        <p className={styles.navGroupTitle}>
          <span>AI 与产物</span>
        </p>
        <a
          href={`${BASE_PREFIX}/llms.txt`}
          target="_blank"
          rel="noreferrer"
          className={styles.navLink}
        >
          <span className={styles.navLinkLabel}>llms.txt（索引）</span>
        </a>
        <a
          href={`${BASE_PREFIX}/llms-full.txt`}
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
 * 正式文档站三栏响应式壳子（全量由 `@lec-space/ui` 自举）：
 * 吸顶顶栏（Tag 版本徽标 + Button ⌘K 检索 + Tooltip llms.txt + GlassTabs 主题切换）
 * + 左目录（Drawer / Tag）+ 中正文 + 右页内 TOC（Button 返回顶部）+ ⌘K Dialog/Input/Empty 检索。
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
      const cat = higCategoryMeta(p.category);
      const hay = [
        p.title,
        p.exportName,
        p.slug,
        p.verb,
        cat?.title,
        cat?.enTitle,
        p.signature,
        p.description,
      ]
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
                  <Button
                    size="md"
                    variant="default"
                    className={styles.mobileMenuBtn}
                    aria-label="打开导航目录"
                  >
                    <Menu size={16} />
                  </Button>
                }
              />
              <DrawerBackdrop />
              <DrawerContent>
                <DrawerHeader>
                  <div className={styles.drawerTitleRow}>
                    <LecUiLogo size={22} />
                    <DrawerTitle>@lec-space/ui</DrawerTitle>
                    <Tag size="sm" tone="brand">
                      v{PKG_VERSION}
                    </Tag>
                  </div>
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
              href={`${BASE_PREFIX}/docs/introduction`}
              className={styles.brandLink}
              onClick={(e) => {
                e.preventDefault();
                handleSelectSlug("introduction");
              }}
            >
              <LecUiLogo size={24} />
              <span className={styles.brandText}>@lec-space/ui</span>
            </a>
            <span className={styles.brandBadge}>
              <Tag size="sm" tone="brand">
                v{PKG_VERSION}
              </Tag>
            </span>
          </div>

          <div className={styles.headerRight}>
            <Button
              size="md"
              variant="default"
              shape="pill"
              className={styles.searchTrigger}
              aria-label="搜索组件与文档"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={14} />
              <span className={styles.searchLabel}>搜索组件与文档…</span>
              <span className={styles.searchKbd}>
                <Kbd>⌘K</Kbd>
              </span>
            </Button>

            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={`${BASE_PREFIX}/llms.txt`}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.llmsLink}
                  >
                    llms.txt
                  </a>
                }
              />
              <TooltipContent side="bottom">
                打开 AI 友好精简目录索引
              </TooltipContent>
            </Tooltip>

            <Button
              size="md"
              variant="default"
              shape="pill"
              className={styles.mobileThemeBtn}
              aria-label={theme === "dark" ? "切换为浅色模式" : "切换为深色模式"}
              onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </Button>

            <div className={styles.desktopThemeTabs}>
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
          <Button
            size="sm"
            variant="ghost"
            className={styles.backTopBtn}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp size={13} />
            返回顶部
          </Button>
        </aside>
      </div>

      {/* ⌘K 快速检索弹窗（完全由本库 Dialog + Input + Empty + Tag 自举构建） */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogBackdrop />
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>快速检索文档</DialogTitle>
            <DialogDescription>
              输入中文名、英文导出名、HIG 分类或交互动词（如 button、呈现、选择和输入）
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
              <Empty
                size="sm"
                title="未找到匹配文档"
                description={`没有找到与「${query}」相关的组件或指南，换个关键词试试。`}
              />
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
                  <div className={styles.searchItemTags}>
                    {item.category && (
                      <Tag size="sm" tone="brand" className={styles.navTag}>
                        {higCategoryMeta(item.category)?.title}
                      </Tag>
                    )}
                    {item.exportName && (
                      <Tag size="sm" tone="neutral" className={styles.navTag}>
                        {item.exportName}
                      </Tag>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
