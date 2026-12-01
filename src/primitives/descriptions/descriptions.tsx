import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./descriptions.module.scss";

/** 描述列表排布方向：horizontal 左右键值对，vertical 上下堆叠 */
export type DescriptionsLayout = "horizontal" | "vertical";

/** 描述列表密度档位 */
export type DescriptionsSize = "sm" | "md";

/** 单条声明式描述项 */
export interface DescriptionEntry {
  /** 唯一键（缺省回退至索引） */
  key?: string;
  /** 字段名标签 */
  label: ReactNode;
  /** 字段值内容 */
  value: ReactNode;
  /** 跨列数，默认 1 */
  span?: number;
}

export interface DescriptionsProps
  extends Omit<ComponentPropsWithoutRef<"section">, "title"> {
  /** 可选区块标题 */
  title?: ReactNode;
  /** 可选右上角操作插槽 */
  extra?: ReactNode;
  /** 声明式描述项数组（也可直接传入 `<DescriptionItem>` 子元素） */
  items?: readonly DescriptionEntry[];
  /** 桌面端网格列数（1~4），默认 2；窄屏自动折叠为单列 */
  columns?: 1 | 2 | 3 | 4;
  /** 标签与值排列方式，默认 horizontal */
  layout?: DescriptionsLayout;
  /** 密度规格，默认 md */
  size?: DescriptionsSize;
  /** 是否以 macOS 设置卡片圆角描边包裹，默认 false */
  bordered?: boolean;
  /** 自定义键值对列表容器类名 */
  listClassName?: string;
}

export interface DescriptionItemProps extends ComponentPropsWithoutRef<"div"> {
  /** 字段名标签 */
  label: ReactNode;
  /** 跨列数，默认 1 */
  span?: number;
}

/** 单条语义键值对（`<dt>` + `<dd>`），需放置于 `<Descriptions>` 内 */
export function DescriptionItem({
  label,
  span,
  children,
  className,
  style,
  ...rest
}: DescriptionItemProps) {
  const itemStyle: CSSProperties | undefined = span
    ? ({ "--lg-desc-span": span, ...style } as CSSProperties)
    : style;

  return (
    <div
      {...rest}
      style={itemStyle}
      className={cx(styles.item, Boolean(span) && styles.itemSpan, className)}
    >
      <dt className={styles.term}>{label}</dt>
      <dd className={styles.detail}>{children}</dd>
    </div>
  );
}

/**
 * Apple HIG 内容展示 · 语义键值对描述列表（`<dl>` / `<dt>` / `<dd>`，零 WebGL）。
 * 用于详情页元信息、账户与账单摘要、审批单据字段清单等只读结构化数据，支持声明式 `items` 与组合式 `<DescriptionItem>`。
 */
export function Descriptions({
  title,
  extra,
  items,
  columns = 2,
  layout = "horizontal",
  size = "md",
  bordered = false,
  listClassName,
  className,
  style,
  children,
  ...rest
}: DescriptionsProps) {
  const rootStyle = {
    "--lg-desc-cols": columns,
    ...style,
  } as CSSProperties;

  return (
    <section
      {...rest}
      style={rootStyle}
      className={cx(
        styles.root,
        styles[`layout_${layout}`],
        styles[`size_${size}`],
        bordered && styles.bordered,
        className,
      )}
    >
      {(title != null || extra != null) && (
        <header className={styles.header}>
          {title != null && <h3 className={styles.title}>{title}</h3>}
          {extra != null && <div className={styles.extra}>{extra}</div>}
        </header>
      )}
      <dl className={cx(styles.list, listClassName)}>
        {items
          ? items.map((entry, idx) => (
              <DescriptionItem
                key={entry.key ?? String(idx)}
                label={entry.label}
                span={entry.span}
              >
                {entry.value}
              </DescriptionItem>
            ))
          : children}
      </dl>
    </section>
  );
}
