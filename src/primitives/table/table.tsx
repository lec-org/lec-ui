import type { ComponentPropsWithoutRef } from "react";
import { cx } from "../../utils/cx";
import styles from "./table.module.scss";

export type TableProps = ComponentPropsWithoutRef<"table"> & {
  /** 紧凑密度模式，适合 API 属性表与高密度只读列表 */
  compact?: boolean;
  /** 外层横向滚动容器的附加类名 */
  wrapperClassName?: string;
};

/**
 * 基础语义表格原子（纯结构展示，零业务逻辑，适合 Props 文档表与轻量数据展示）。
 */
export function Table({
  compact,
  wrapperClassName,
  className,
  ...rest
}: TableProps) {
  return (
    <div className={cx(styles.wrapper, wrapperClassName)}>
      <table
        {...rest}
        className={cx(styles.table, compact && styles.compact, className)}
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

export type TableRowProps = ComponentPropsWithoutRef<"tr">;

/** 表格行（`<tr>`） */
export function TableRow({ className, ...rest }: TableRowProps) {
  return <tr {...rest} className={cx(styles.row, className)} />;
}

export type TableHeadProps = ComponentPropsWithoutRef<"th">;

/** 表头单元格（`<th>`） */
export function TableHead({ className, ...rest }: TableHeadProps) {
  return <th {...rest} className={cx(styles.head, className)} />;
}

export type TableCellProps = ComponentPropsWithoutRef<"td">;

/** 数据单元格（`<td>`） */
export function TableCell({ className, ...rest }: TableCellProps) {
  return <td {...rest} className={cx(styles.cell, className)} />;
}

export type TableCaptionProps = ComponentPropsWithoutRef<"caption">;

/** 表格说明标题（`<caption>`） */
export function TableCaption({ className, ...rest }: TableCaptionProps) {
  return <caption {...rest} className={cx(styles.caption, className)} />;
}
