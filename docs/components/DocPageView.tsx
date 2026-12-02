import { ArrowLeft, ArrowRight, Check, FileText, Minus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "../../src/primitives/button";
import { Callout } from "../../src/primitives/callout";
import { Card } from "../../src/primitives/card";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import { Separator } from "../../src/primitives/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../src/primitives/table";
import { Tag } from "../../src/primitives/tag";
import { toast } from "../../src/primitives/toast";
import { Code, Heading } from "../../src/primitives/typography";
import { cx } from "../../src/utils/cx";
import {
  adjacentPages,
  CHART_PAGES,
  FORM_PAGES,
  GLASS_PAGES,
  HIG_CATEGORIES,
  higCategoryMeta,
  pageToMarkdown,
  PRIMITIVE_PAGES,
  type DocBlock,
  type DocPage,
  type HigCategory,
} from "../data/content";
import { DEMOS } from "../demos";
import { CodeBlock } from "./CodeBlock";
import { ColorPillsBackdrop } from "./ColorPillsBackdrop";
import { DemoPreview } from "./DemoPreview";
import styles from "./DocPageView.module.scss";

/** 解析文本中的 `行内代码` 与 **加粗** 标记（允许加粗内容内含单个 `*`，如 `*.module.scss`） */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*(?:(?!\*\*).)+\*\*)/g);
  return (
    <>
      {parts.map((part, idx): ReactNode => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return <Code key={idx}>{part.slice(1, -1)}</Code>;
        }
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={idx} style={{ color: "var(--lg-fg)", fontWeight: 600 }}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      })}
    </>
  );
}

/** 需要占满整行的宽幅演示组件（表单方案、卡片双栏、工具栏、表格、应用壳层等） */
const WIDE_SLUGS = new Set([
  "form",
  "chart-bar",
  "chart-line",
  "chart-area",
  "chart-composed",
  "button",
  "card",
  "toolbar",
  "table",
  "app-shell",
]);

/** 计算 Bento 两列网格每张瓦片是否占满整行，保证每段末尾不会孤立留白 */
function computeTileSpans(items: DocPage[], firstWide: boolean): boolean[] {
  const spans = items.map(
    (item, idx) => (firstWide && idx === 0) || WIDE_SLUGS.has(item.slug),
  );
  let colOffset = 0;
  for (let i = 0; i < spans.length; i++) {
    if (spans[i]) {
      if (colOffset === 1 && i > 0) {
        spans[i - 1] = true;
      }
      colOffset = 0;
    } else {
      colOffset = (colOffset + 1) % 2;
    }
  }
  if (colOffset === 1 && spans.length > 0) {
    spans[spans.length - 1] = true;
  }
  return spans;
}

/** 渲染单段组件 Bento 网格 */
function CatalogGrid({
  items,
  firstWide,
  onNavigate,
}: {
  items: DocPage[];
  firstWide: boolean;
  onNavigate: (slug: string) => void;
}) {
  const spans = computeTileSpans(items, firstWide);
  return (
    <div className={styles.catalogGrid}>
      {items.map((item, idx) => {
        const demo = item.hero ? DEMOS[item.hero.id] : undefined;
        const DemoComp = demo?.Component;
        const backdrop = item.hero?.backdrop ?? "neutral";
        const isWide = spans[idx];
        const catMeta = higCategoryMeta(item.category);
        const badgeLabel =
          item.verb ??
          (item.group === "primitives" && catMeta
            ? catMeta.title
            : (item.tag ?? "原子"));

        return (
          <article
            key={item.slug}
            className={cx(
              styles.tile,
              backdrop === "neutral" && styles.tileNeutral,
              isWide && styles.tileWide,
            )}
          >
            <div
              className={styles.tileStage}
              data-glass-live={backdrop === "orbs" ? "" : undefined}
            >
              {backdrop === "orbs" && (
                <div className={styles.tileOrbs} aria-hidden="true">
                  <ColorPillsBackdrop compact />
                </div>
              )}
              {backdrop === "words" && (
                <div className={styles.tileWords} aria-hidden="true">
                  <span>LIQUID GLASS</span>
                  <span>REFRACTION</span>
                </div>
              )}
              <div className={styles.tileDemoWrap}>
                {DemoComp ? <DemoComp /> : null}
              </div>
            </div>

            <a
              href={`/docs/${item.slug}`}
              className={styles.tileFooter}
              aria-label={`查看 ${item.title} 文档`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.slug);
              }}
            >
              <span className={styles.tileMeta}>
                <span className={styles.tileTitleRow}>
                  <span className={styles.tileTitle}>{item.title}</span>
                  <Tag
                    size="sm"
                    tone={item.group === "glass" ? "brand" : "neutral"}
                  >
                    {badgeLabel}
                  </Tag>
                </span>
                <span className={styles.tileDesc}>{item.signature}</span>
              </span>
              <span className={styles.tileArrow} aria-hidden="true">
                <ArrowRight size={15} />
              </span>
            </a>
          </article>
        );
      })}
    </div>
  );
}

/** 介绍页可交互组件实时 Bento 画廊：支持按层筛选 + 基础原子 Apple HIG 七大类分段筛选 */
function ComponentCatalog({ onNavigate }: { onNavigate: (slug: string) => void }) {
  const [filter, setFilter] = useState<
    "all" | "form" | "charts" | "glass" | "primitives"
  >("all");
  const [higFilter, setHigFilter] = useState<"all" | HigCategory>("all");

  const flatList =
    filter === "form"
      ? FORM_PAGES
      : filter === "charts"
        ? CHART_PAGES
        : filter === "glass"
          ? GLASS_PAGES
          : [...FORM_PAGES, ...CHART_PAGES, ...GLASS_PAGES, ...PRIMITIVE_PAGES];

  const primitiveSections = HIG_CATEGORIES.map((cat) => ({
    cat,
    items: PRIMITIVE_PAGES.filter((p) => p.category === cat.id),
  })).filter(
    (sec) =>
      sec.items.length > 0 && (higFilter === "all" || sec.cat.id === higFilter),
  );

  return (
    <div className={styles.catalogWrap}>
      <div className={styles.catalogFilter}>
        <SegmentedControl<"all" | "form" | "charts" | "glass" | "primitives">
          aria-label="按层级筛选组件"
          size="md"
          shape="pill"
          value={filter}
          onValueChange={setFilter}
          options={[
            {
              value: "all",
              label: `全部（${FORM_PAGES.length + CHART_PAGES.length + GLASS_PAGES.length + PRIMITIVE_PAGES.length}）`,
            },
            { value: "form", label: `表单方案（${FORM_PAGES.length}）` },
            { value: "charts", label: `数据图表（${CHART_PAGES.length}）` },
            { value: "glass", label: `液态玻璃（${GLASS_PAGES.length}）` },
            {
              value: "primitives",
              label: `基础无玻璃（${PRIMITIVE_PAGES.length}）`,
            },
          ]}
        />
      </div>

      {filter === "primitives" && (
        <div
          className={styles.higFilterRow}
          role="group"
          aria-label="按 Apple HIG 分类筛选基础原子"
        >
          <button
            type="button"
            className={cx(
              styles.higChip,
              higFilter === "all" && styles.higChipActive,
            )}
            aria-pressed={higFilter === "all"}
            onClick={() => setHigFilter("all")}
          >
            <span>全部分类</span>
            <span className={styles.higChipCount}>{PRIMITIVE_PAGES.length}</span>
          </button>
          {HIG_CATEGORIES.map((cat) => {
            const count = PRIMITIVE_PAGES.filter((p) => p.category === cat.id).length;
            if (count === 0) return null;
            const active = higFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={cx(styles.higChip, active && styles.higChipActive)}
                aria-pressed={active}
                onClick={() => setHigFilter(cat.id)}
              >
                <span>{cat.title}</span>
                <span className={styles.higChipCount}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      {filter === "primitives" ? (
        <div className={styles.catalogSections}>
          {primitiveSections.map(({ cat, items }) => (
            <section key={cat.id} className={styles.catalogSection}>
              <header className={styles.catalogSectionHead}>
                <div className={styles.catalogSectionTitleRow}>
                  <h3 className={styles.catalogSectionTitle}>{cat.title}</h3>
                  <span className={styles.catalogSectionEn}>{cat.enTitle}</span>
                  <Tag size="sm" tone="neutral">
                    {items.length}
                  </Tag>
                </div>
                <p className={styles.catalogSectionDesc}>{cat.description}</p>
              </header>
              <CatalogGrid
                items={items}
                firstWide={false}
                onNavigate={onNavigate}
              />
            </section>
          ))}
        </div>
      ) : (
        <CatalogGrid
          items={flatList}
          firstWide={true}
          onNavigate={onNavigate}
        />
      )}
    </div>
  );
}

function renderBlock(
  block: DocBlock,
  index: number,
  onNavigate: (slug: string) => void,
) {
  switch (block.type) {
    case "h":
      return (
        <h2 key={index} id={block.id} className={styles.h2}>
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p key={index} className={styles.p}>
          <InlineText text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul key={index} className={styles.list}>
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText text={item} />
            </li>
          ))}
        </ul>
      );
    case "note":
      return (
        <Callout key={index} tone="info">
          <InlineText text={block.text} />
        </Callout>
      );
    case "code":
      return <CodeBlock key={index} code={block.code} title={block.title} />;
    case "install": {
      const importLine = `import { ${block.imports.join(", ")} } from "@lec-space/ui/${block.subpath}";`;
      return (
        <CodeBlock
          key={index}
          title={`按需子路径导入 · ./${block.subpath}`}
          code={importLine}
        />
      );
    }
    case "when":
      return (
        <div key={index} className={styles.whenGrid}>
          <Card title="适用场景" padding="md">
            <ul className={styles.whenList}>
              {block.use.map((u, i) => (
                <li key={i} className={styles.whenItem}>
                  <Check size={14} className={styles.iconGood} aria-hidden="true" />
                  <span>
                    <InlineText text={u} />
                  </span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="不建议使用" padding="md">
            <ul className={styles.whenList}>
              {block.avoid.map((a, i) => (
                <li key={i} className={styles.whenItem}>
                  <Minus size={14} className={styles.iconAvoid} aria-hidden="true" />
                  <span>
                    <InlineText text={a} />
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      );
    case "demo":
      return (
        <DemoPreview
          key={index}
          id={block.id}
          title={block.title}
          defaultBackdrop={block.backdrop}
          tall={block.tall}
        />
      );
    case "props":
      return (
        <Table key={index} className={styles.docTable}>
          <TableHeader>
            <TableRow>
              <TableHead style={{ width: "42%" }}>属性与说明</TableHead>
              <TableHead style={{ width: "34%" }}>类型</TableHead>
              <TableHead>默认值</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {block.rows.map((row) => (
              <TableRow key={row.name}>
                <TableCell>
                  <span className={styles.propName}>{row.name}</span>
                  <p className={styles.propDesc}>
                    <InlineText text={row.description} />
                  </p>
                </TableCell>
                <TableCell>
                  <span className={styles.propType}>{row.type}</span>
                </TableCell>
                <TableCell>
                  <span className={styles.propDefault}>{row.default ?? "—"}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      );
    case "table":
      return (
        <Table key={index} compact className={styles.docTable}>
          <TableHeader>
            <TableRow>
              {block.columns.map((col, ci) => (
                <TableHead key={ci}>{col}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {block.rows.map((row, ri) => (
              <TableRow key={ri}>
                {row.map((cell, ci) => (
                  <TableCell key={ci}>
                    <InlineText text={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
          {block.caption && <TableCaption>{block.caption}</TableCaption>}
        </Table>
      );
    case "index":
      return <ComponentCatalog key={index} onNavigate={onNavigate} />;
  }
}

export type DocPageViewProps = {
  page: DocPage;
  onNavigate: (slug: string) => void;
};

/** 渲染单篇文档正文（头部元数据、Hero 预览、结构化块与页底翻页，全量由本库原语自举） */
export function DocPageView({ page, onNavigate }: DocPageViewProps) {
  const { prev, next } = adjacentPages(page.slug);
  const catMeta = higCategoryMeta(page.category);
  const groupText =
    page.group === "form"
      ? "B 端表单方案"
      : page.group === "charts"
        ? "数据图表"
        : page.group === "glass"
          ? "液态玻璃原子"
          : page.group === "primitives"
            ? catMeta
              ? `基础无玻璃原子 · ${catMeta.title}`
              : "基础无玻璃原子"
            : "指南";

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(pageToMarkdown(page));
      toast.success("已复制本页 Markdown", {
        description: "可直接粘贴至 AI 对话上下文",
      });
    } catch {
      toast.error("复制失败");
    }
  };

  return (
    <article className={styles.article}>
      <div className={styles.topMeta}>
        <div className={styles.metaLeft}>
          <span className={styles.groupLabel}>{groupText}</span>
          {page.verb && (
            <Tag size="sm" tone="brand">
              {page.verb}
            </Tag>
          )}
          {page.tag && (
            <Tag
              size="sm"
              tone={page.tag === "零 Three" ? "success" : "neutral"}
            >
              {page.tag}
            </Tag>
          )}
          {page.exportName && <Code>{page.exportName}</Code>}
        </div>

        <Button size="sm" variant="secondary" onClick={handleCopyMarkdown}>
          <FileText size={13} />
          复制 Markdown
        </Button>
      </div>

      <div className={styles.headerBlock}>
        <Heading as="h1" size="display">
          {page.title}
        </Heading>
        {page.signature && (
          <p className={styles.signature}>
            <InlineText text={page.signature} />
          </p>
        )}
        <p className={styles.description}>
          <InlineText text={page.description} />
        </p>
      </div>

      {page.hero && (
        <DemoPreview
          id={page.hero.id}
          defaultBackdrop={page.hero.backdrop}
          tall={page.hero.tall}
        />
      )}

      {page.blocks.map((block, idx) => renderBlock(block, idx, onNavigate))}

      <Separator className={styles.pagerSep} />

      <nav className={styles.pager} aria-label="上下篇文档">
        {prev ? (
          <a
            href={`/docs/${prev.slug}`}
            className={styles.pagerLink}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(prev.slug);
            }}
          >
            <Card interactive padding="sm" className={styles.pagerCard}>
              <span className={styles.pagerHint}>
                <ArrowLeft size={12} />
                上一篇
              </span>
              <span className={styles.pagerTitle}>{prev.title}</span>
            </Card>
          </a>
        ) : (
          <div />
        )}

        {next ? (
          <a
            href={`/docs/${next.slug}`}
            className={styles.pagerLink}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(next.slug);
            }}
          >
            <Card
              interactive
              padding="sm"
              className={cx(styles.pagerCard, styles.pagerNext)}
            >
              <span className={styles.pagerHint}>
                下一篇
                <ArrowRight size={12} />
              </span>
              <span className={styles.pagerTitle}>{next.title}</span>
            </Card>
          </a>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
