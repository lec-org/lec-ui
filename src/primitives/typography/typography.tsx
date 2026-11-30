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
