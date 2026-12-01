import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "../../icons";
import { cx } from "../../utils/cx";
import styles from "./table.module.scss";

/** 列排序方向 */
export type TableSortDirection = "asc" | "desc" | false;

export type TableProps = ComponentPropsWithoutRef<"table"> & {
  /** 紧凑密度模式，适合 API 属性表与高密度只读列表 */
  compact?: boolean;
  /** 粘性吸顶表头（配合 maxHeight 滚动长表时保持列标题常驻） */
  stickyHeader?: boolean;
  /** 滚动容器最大高度（如 360 或 "60vh"），常与 stickyHeader 联用 */
  maxHeight?: number | string;
  /** 窄屏（<640px）自动依据单元格 data-label 折叠为纵排卡片 */
  responsiveCards?: boolean;
  /** 外层横向滚动容器的附加类名 */
  wrapperClassName?: string;
  /** 外层滚动容器内联样式 */
  wrapperStyle?: CSSProperties;
};

/**
 * 基础语义表格原子（纯结构与交互态，零业务逻辑，完美配合 `@tanstack/react-table`）。
 * 支持紧凑密度、粘性表头、列排序指示、可选中/可点击行与窄屏 `data-label` 卡片折叠。
 */
export function Table({
  compact,
  stickyHeader,
  maxHeight,
  responsiveCards,
  wrapperClassName,
  wrapperStyle,
  className,
  ...rest
}: TableProps) {
  const resolvedMaxHeight =
    typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight;
  return (
    <div
      className={cx(
        styles.wrapper,
        stickyHeader && styles.stickyWrapper,
        wrapperClassName,
      )}
      style={
        resolvedMaxHeight
          ? { maxHeight: resolvedMaxHeight, ...wrapperStyle }
          : wrapperStyle
      }
    >
      <table
        {...rest}
        className={cx(
          styles.table,
          compact && styles.compact,
          stickyHeader && styles.stickyHeader,
          responsiveCards && styles.responsiveCards,
          className,
        )}
      />
    </div>
  );
}

export type TableHeaderProps = ComponentPropsWithoutRef<"thead">;

/** 表头分组（`<thead>`） */
export function TableHeader({ className, ...rest }: TableHeaderProps) {
  return <thead {...rest} className={cx(styles.header, className)} />;
}

export type TableBodyProps = ComponentPropsWithoutRef<"tbody">;

/** 表体分组（`<tbody>`） */
export function TableBody({ className, ...rest }: TableBodyProps) {
  return <tbody {...rest} className={cx(styles.body, className)} />;
}

export type TableFooterProps = ComponentPropsWithoutRef<"tfoot">;

/** 表尾汇总分组（`<tfoot>`） */
export function TableFooter({ className, ...rest }: TableFooterProps) {
  return <tfoot {...rest} className={cx(styles.footer, className)} />;
}

export type TableRowProps = ComponentPropsWithoutRef<"tr"> & {
  /** 可点击行态（指针手型与更清晰悬停反馈） */
  interactive?: boolean;
  /** 选中态（常用于批量勾选或当前激活记录） */
  selected?: boolean;
};

/** 表格行（`<tr>`） */
export function TableRow({
  interactive,
  selected,
  className,
  ...rest
}: TableRowProps) {
  return (
    <tr
      {...rest}
      aria-selected={selected || undefined}
      data-selected={selected ? "" : undefined}
      className={cx(
        styles.row,
        interactive && styles.rowInteractive,
        selected && styles.rowSelected,
        className,
      )}
    />
  );
}

export type TableHeadProps = ComponentPropsWithoutRef<"th"> & {
  /** 是否允许点击排序（启用后自动包裹语义 button 并展示排序箭头） */
  sortable?: boolean;
  /** 当前列排序方向：asc / desc / false */
  sortDirection?: TableSortDirection;
  /** 点击表头切换排序回调 */
  onSort?: () => void;
};

/** 表头单元格（`<th>`），可选内置无障碍排序指示器 */
export function TableHead({
  sortable,
  sortDirection = false,
  onSort,
  children,
  className,
  "aria-sort": ariaSort,
  ...rest
}: TableHeadProps) {
  const computedAriaSort =
    ariaSort ??
    (sortable
      ? sortDirection === "asc"
        ? "ascending"
        : sortDirection === "desc"
          ? "descending"
          : "none"
      : undefined);

  return (
    <th
      {...rest}
      aria-sort={computedAriaSort}
      data-sort={sortDirection || undefined}
      className={cx(styles.head, sortable && styles.headSortable, className)}
    >
      {sortable ? (
        <button
          type="button"
          className={styles.sortBtn}
          onClick={onSort}
        >
          <span className={styles.sortLabel}>{children}</span>
          <span className={styles.sortIcons} aria-hidden="true">
            <ChevronUpIcon
              size={10}
              strokeWidth={2.2}
              className={cx(
                styles.sortIcon,
                sortDirection === "asc" && styles.sortIconActive,
              )}
            />
            <ChevronDownIcon
              size={10}
              strokeWidth={2.2}
              className={cx(
                styles.sortIcon,
                sortDirection === "desc" && styles.sortIconActive,
              )}
            />
          </span>
        </button>
      ) : (
        children
      )}
    </th>
  );
}

export type TableCellProps = ComponentPropsWithoutRef<"td"> & {
  /** 窄屏卡片折叠模式下的左侧字段标签（写入 data-label） */
  label?: string;
};

/** 数据单元格（`<td>`） */
export function TableCell({ label, className, ...rest }: TableCellProps) {
  return (
    <td
      {...rest}
      data-label={label ?? (rest as Record<string, unknown>)["data-label"]}
      className={cx(styles.cell, className)}
    />
  );
}

export type TableCaptionProps = ComponentPropsWithoutRef<"caption">;

/** 表格说明标题（`<caption>`） */
export function TableCaption({ className, ...rest }: TableCaptionProps) {
  return <caption {...rest} className={cx(styles.caption, className)} />;
}
