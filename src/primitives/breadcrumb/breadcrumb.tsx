import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./breadcrumb.module.scss";

export type BreadcrumbProps = ComponentPropsWithoutRef<"nav"> & {
  /** 屏幕阅读器导航区域名称，默认「面包屑导航」 */
  label?: string;
};

/**
 * Apple HIG 文件管理与路径导航 · 面包屑栏（对标 macOS Finder 路径栏，零 WebGL）。
 * 自动提供 `<nav>` + `<ol>` 语义结构、RTL 方向分隔符镜像与长标题省略截断。
 */
export function Breadcrumb({
  label = "面包屑导航",
  className,
  children,
  ...rest
}: BreadcrumbProps) {
  return (
    <nav aria-label={label} {...rest} className={cx(styles.nav, className)}>
      <ol className={styles.list}>{children}</ol>
    </nav>
  );
}

export type BreadcrumbItemProps = ComponentPropsWithoutRef<"li">;

/** 单个路径节点容器 */
export function BreadcrumbItem({ className, ...rest }: BreadcrumbItemProps) {
  return <li {...rest} className={cx(styles.item, className)} />;
}

export type BreadcrumbLinkProps = ComponentPropsWithoutRef<"a"> & {
  /** 可选前导图标（如文件夹/主页图标） */
  icon?: ReactNode;
  /** 无 `href` 且仅作点击回调时以 `<button>` 语义渲染，避免空链接违背无障碍规范 */
  asButton?: boolean;
};

/** 可点击回跳的父级路径节点 */
export function BreadcrumbLink({
  icon,
  asButton,
  href,
  className,
  children,
  onClick,
  ...rest
}: BreadcrumbLinkProps) {
  const content = (
    <>
      {icon !== undefined && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.label}>{children}</span>
    </>
  );

  if (asButton || href === undefined) {
    return (
      <button
        type="button"
        onClick={onClick as ComponentPropsWithoutRef<"button">["onClick"]}
        className={cx(styles.link, className)}
      >
        {content}
      </button>
    );
  }

  return (
    <a href={href} onClick={onClick} {...rest} className={cx(styles.link, className)}>
      {content}
    </a>
  );
}

export type BreadcrumbPageProps = ComponentPropsWithoutRef<"span"> & {
  /** 可选前导图标 */
  icon?: ReactNode;
};

/** 当前所在末级页面节点（自动声明 `aria-current="page"`） */
export function BreadcrumbPage({
  icon,
  className,
  children,
  ...rest
}: BreadcrumbPageProps) {
  return (
    <span
      aria-current="page"
      {...rest}
      className={cx(styles.page, className)}
    >
      {icon !== undefined && (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={styles.label}>{children}</span>
    </span>
  );
}

export type BreadcrumbSeparatorProps = ComponentPropsWithoutRef<"li">;

/** 路径分隔符（默认渲染支持 RTL 镜像的细箭头，对屏幕阅读器隐藏） */
export function BreadcrumbSeparator({
  children,
  className,
  ...rest
}: BreadcrumbSeparatorProps) {
  return (
    <li
      role="presentation"
      aria-hidden="true"
      {...rest}
      className={cx(styles.separator, className)}
    >
      {children ?? <ChevronIcon />}
    </li>
  );
}

export type BreadcrumbEllipsisProps = ComponentPropsWithoutRef<"button"> & {
  /** 无障碍说明文案，默认「展开隐藏路径」 */
  label?: string;
};

/** 路径过长时的中段折叠占位符（传入 `onClick` 或配合 `DropdownMenuTrigger` 展开隐藏层级） */
export function BreadcrumbEllipsis({
  label = "展开隐藏路径",
  onClick,
  className,
  ...rest
}: BreadcrumbEllipsisProps) {
  if (!onClick) {
    return (
      <span
        aria-label={label}
        className={cx(styles.ellipsis, styles.ellipsisStatic, className)}
      >
        …
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      {...rest}
      className={cx(styles.ellipsis, className)}
    >
      …
    </button>
  );
}

function ChevronIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4l4 4-4 4" />
    </svg>
  );
}
