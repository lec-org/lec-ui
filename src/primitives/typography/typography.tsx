import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/cx";
import styles from "./typography.module.scss";

/** 标题层级 */
export type HeadingTag = "h1" | "h2" | "h3" | "h4";

/** 标题字号档位 */
export type HeadingSize = "display" | "title" | "section" | "card";

export type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  /** 语义 HTML 标签，默认 h2 */
  as?: HeadingTag;
  /** 视觉字阶，默认 title */
  size?: HeadingSize;
};

const HEADING_SIZE_CLASS: Record<HeadingSize, string> = {
  display: styles.headingDisplay,
  title: styles.headingTitle,
  section: styles.headingSection,
  card: styles.headingCard,
};

/** 排版标题原子（对齐 tokens.scss 的展示与界面字阶） */
export function Heading({
  as = "h2",
  size = "title",
  className,
  ...rest
}: HeadingProps) {
  const Tag = as;
  return (
    <Tag
      {...rest}
      className={cx(styles.heading, HEADING_SIZE_CLASS[size], className)}
    />
  );
}

/** 正文尺寸 */
export type TextSize = "lead" | "body" | "sm" | "ui" | "caption" | "micro";

/** 正文语义色 */
export type TextTone =
  | "default"
  | "muted"
  | "faint"
  | "brand"
  | "success"
  | "warning"
  | "danger";

/** 正文字重 */
export type TextWeight = "normal" | "medium" | "semibold";

export type TextProps = ComponentPropsWithoutRef<"p"> & {
  /** 渲染标签，默认 p */
  as?: "p" | "span" | "div";
  /** 字号规格，默认 sm（14px） */
  size?: TextSize;
  /** 语义色彩，默认 default */
  tone?: TextTone;
  /** 字重，默认 normal */
  weight?: TextWeight;
  /** 是否单行省略 */
  truncate?: boolean;
};

const TEXT_SIZE_CLASS: Record<TextSize, string> = {
  lead: styles.sizeLead,
  body: styles.sizeBody,
  sm: styles.sizeSm,
  ui: styles.sizeUi,
  caption: styles.sizeCaption,
  micro: styles.sizeMicro,
};

const TEXT_TONE_CLASS: Record<TextTone, string | undefined> = {
  default: undefined,
  muted: styles.toneMuted,
  faint: styles.toneFaint,
  brand: styles.toneBrand,
  success: styles.toneSuccess,
  warning: styles.toneWarning,
  danger: styles.toneDanger,
};

/** 排版正文原子 */
export function Text({
  as = "p",
  size = "sm",
  tone = "default",
  weight = "normal",
  truncate,
  className,
  ...rest
}: TextProps) {
  const Tag = as;
  return (
    <Tag
      {...rest}
      className={cx(
        styles.text,
        TEXT_SIZE_CLASS[size],
        TEXT_TONE_CLASS[tone],
        weight === "medium" && styles.weightMedium,
        weight === "semibold" && styles.weightSemibold,
        truncate && styles.truncate,
        className,
      )}
    />
  );
}

export type CodeProps = ComponentPropsWithoutRef<"code">;

/** 行内等宽代码片段 */
export function Code({ className, ...rest }: CodeProps) {
  return <code {...rest} className={cx(styles.code, className)} />;
}

export type KbdProps = ComponentPropsWithoutRef<"kbd">;

/** 键盘快捷键键帽 */
export function Kbd({ className, ...rest }: KbdProps) {
  return <kbd {...rest} className={cx(styles.kbd, className)} />;
}

/** 链接语义色调 */
export type LinkTone = "brand" | "default" | "muted" | "danger";

/** 链接下划线策略 */
export type LinkUnderline = "hover" | "always" | "never";

export type LinkProps = ComponentPropsWithoutRef<"a"> & {
  /** 语义色彩，默认 brand */
  tone?: LinkTone;
  /** 下划线显示时机，默认 hover */
  underline?: LinkUnderline;
  /** 是否为外部链接（自动补齐 target="_blank" 与 rel="noopener noreferrer"） */
  external?: boolean;
};

const LINK_TONE_CLASS: Record<LinkTone, string> = {
  brand: styles.linkBrand,
  default: styles.linkDefault,
  muted: styles.linkMuted,
  danger: styles.linkDanger,
};

const LINK_UNDERLINE_CLASS: Record<LinkUnderline, string> = {
  hover: styles.linkUnderlineHover,
  always: styles.linkUnderlineAlways,
  never: styles.linkUnderlineNever,
};

/** Apple HIG 排版链接原子（语义 `<a>`，内置焦点环、下划线策略与外链安全属性） */
export function Link({
  tone = "brand",
  underline = "hover",
  external = false,
  target,
  rel,
  className,
  ...rest
}: LinkProps) {
  return (
    <a
      {...rest}
      target={target ?? (external ? "_blank" : undefined)}
      rel={rel ?? (external ? "noopener noreferrer" : undefined)}
      className={cx(
        styles.link,
        LINK_TONE_CLASS[tone],
        LINK_UNDERLINE_CLASS[underline],
        className,
      )}
    />
  );
}

/** `Link` 的语义别名（方便从 Mantine `Anchor` 平滑迁移） */
export const Anchor = Link;
export type AnchorProps = LinkProps;

export type VisuallyHiddenProps = ComponentPropsWithoutRef<"span">;

/** 无障碍读屏隐藏原语：视觉上不可见，但对屏幕阅读器保持完整可读 */
export function VisuallyHidden({ className, ...rest }: VisuallyHiddenProps) {
  return <span {...rest} className={cx(styles.visuallyHidden, className)} />;
}
