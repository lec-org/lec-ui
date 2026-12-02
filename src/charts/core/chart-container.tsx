"use client";

import { useState, type ReactNode } from "react";
import { Button } from "../../primitives/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../primitives/table";
import { cx } from "../../utils/cx";
import type {
  ChartBaseProps,
  ChartDataTableColumn,
  ChartDatum,
  ChartReadoutSnapshot,
  ChartSymbolShape,
} from "../types";
import styles from "./chart.module.scss";

export interface SymbolGlyphProps {
  /** 颜色（支持 CSS Token） */
  color: string;
  /** 双通道几何点形 */
  symbol?: ChartSymbolShape;
  /** 双通道虚线模式（设置后以线段形态展示） */
  dash?: string;
}

/**
 * 双通道图例与读数卡共享微型标识（装饰性 SVG，标记 aria-hidden="true"）。
 */
export function SymbolGlyph({ color, symbol = "circle", dash }: SymbolGlyphProps) {
  if (dash !== undefined) {
    return (
      <span className={styles.legendSwatch} aria-hidden="true">
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
          <line
            x1="0.5"
            y1="5"
            x2="13.5"
            y2="5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={dash || undefined}
          />
        </svg>
      </span>
    );
  }

  return (
    <span className={styles.legendSwatch} aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 10 10">
        {symbol === "square" ? (
          <rect x="1.5" y="1.5" width="7" height="7" rx="1.5" fill={color} />
        ) : symbol === "triangle" ? (
          <polygon points="5,1 9.2,8.5 0.8,8.5" fill={color} />
        ) : symbol === "diamond" ? (
          <polygon points="5,0.8 9.2,5 5,9.2 0.8,5" fill={color} />
        ) : (
          <circle cx="5" cy="5" r="3.8" fill={color} />
        )}
      </svg>
    </span>
  );
}

export interface ChartLegendItem {
  key: string;
  label: string;
  color: string;
  symbol?: ChartSymbolShape;
  dash?: string;
}

export interface ChartLegendProps {
  /** 图例项列表 */
  items: readonly ChartLegendItem[];
  /** 已隐藏的系列 key 集合 */
  hiddenKeys?: ReadonlySet<string>;
  /** 点击切换系列显隐 */
  onToggle?: (key: string) => void;
  /** 容器类名 */
  className?: string;
}

/**
 * 双通道图表图例：颜色 + 几何形状/线型同步表达，支持键盘与指针切换系列显隐。
 */
export function ChartLegend({
  items,
  hiddenKeys,
  onToggle,
  className,
}: ChartLegendProps) {
  if (items.length === 0) return null;

  return (
    <ul className={cx(styles.legend, className)} aria-label="图表图例">
      {items.map((item) => {
        const hidden = hiddenKeys?.has(item.key) ?? false;
        const interactive = Boolean(onToggle);
        return (
          <li key={item.key}>
            {interactive ? (
              <button
                type="button"
                className={cx(
                  styles.legendItem,
                  styles.legendInteractive,
                  hidden && styles.legendHidden,
                )}
                aria-pressed={!hidden}
                onClick={() => onToggle?.(item.key)}
              >
                <SymbolGlyph
                  color={item.color}
                  symbol={item.symbol}
                  dash={item.dash}
                />
                <span>{item.label}</span>
              </button>
            ) : (
              <span className={styles.legendItem}>
                <SymbolGlyph
                  color={item.color}
                  symbol={item.symbol}
                  dash={item.dash}
                />
                <span>{item.label}</span>
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export interface ChartTooltipCardProps {
  /** 当前聚焦/悬停的读数快照 */
  snapshot: ChartReadoutSnapshot;
}

/**
 * Apple HIG 悬浮读数卡片：L3 抬升表面 + 顶边亮发丝边 + 等宽数字 + 双通道标识。
 */
export function ChartTooltipCard({ snapshot }: ChartTooltipCardProps) {
  return (
    <div className={styles.tooltip}>
      {snapshot.contextLabel ? (
        <div className={styles.tooltipHeader}>{snapshot.contextLabel}</div>
      ) : null}
      <div className={styles.tooltipList}>
        {snapshot.items.map((item) => (
          <div key={item.key} className={styles.tooltipRow}>
            <span className={styles.tooltipLabel}>
              <SymbolGlyph
                color={item.color}
                symbol={item.symbol}
                dash={item.dash}
              />
              <span className={styles.tooltipLabelText}>{item.label}</span>
            </span>
            <span className={styles.tooltipValue}>{item.formattedValue}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export interface ChartContainerProps extends ChartBaseProps {
  /** 图表主体绘图内容 */
  children: ReactNode;
  /** 图例条目列表 */
  legendItems?: readonly ChartLegendItem[];
  /** 已隐藏系列集合 */
  hiddenSeries?: ReadonlySet<string>;
  /** 切换系列显隐回调 */
  onToggleSeries?: (key: string) => void;
  /** 当前 aria-live 播报文本（按 Apple HIG 5 准则生成） */
  liveAnnouncement?: string;
  /** 原始数据行（用于渲染等价无障碍数据表） */
  data?: readonly ChartDatum[];
  /** 派生后的无障碍数据表列 */
  resolvedTableColumns?: readonly ChartDataTableColumn[];
}

/**
 * Apple HIG 统一图表容器：
 * 集成结论型标题/副标题/单位槽、双通道图例、aria-live 实时播报与等价无障碍数据表切换。
 */
export function ChartContainer({
  title,
  summary,
  unit,
  actions,
  showLegend,
  interactiveLegend = true,
  showDataTableToggle = false,
  tableMaxRows = 200,
  legendItems = [],
  hiddenSeries,
  onToggleSeries,
  liveAnnouncement,
  data,
  resolvedTableColumns,
  className,
  style,
  children,
}: ChartContainerProps) {
  const [tableOpen, setTableOpen] = useState(false);

  const canShowTable =
    showDataTableToggle &&
    data !== undefined &&
    data.length > 0 &&
    resolvedTableColumns !== undefined &&
    resolvedTableColumns.length > 0;

  const displayTableRows =
    data && data.length > tableMaxRows ? data.slice(0, tableMaxRows) : data;
  const truncatedCount =
    data && displayTableRows ? data.length - displayTableRows.length : 0;

  const hasHeader = Boolean(title || summary || unit || actions || canShowTable);
  const shouldShowLegend =
    showLegend !== undefined ? showLegend : legendItems.length > 1;

  return (
    <figure className={cx(styles.root, className)} style={style}>
      {hasHeader ? (
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            {title || unit ? (
              <div className={styles.titleRow}>
                {title ? <figcaption className={styles.title}>{title}</figcaption> : null}
                {unit ? <span className={styles.unit}>单位：{unit}</span> : null}
              </div>
            ) : null}
            {summary ? <p className={styles.summary}>{summary}</p> : null}
          </div>
          {actions || canShowTable ? (
            <div className={styles.actions}>
              {actions}
              {canShowTable ? (
                <Button
                  size="sm"
                  variant="ghost"
                  aria-expanded={tableOpen}
                  onClick={() => setTableOpen((prev) => !prev)}
                >
                  {tableOpen ? "收起数据表" : "数据表"}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      {shouldShowLegend ? (
        <ChartLegend
          items={legendItems}
          hiddenKeys={hiddenSeries}
          onToggle={interactiveLegend ? onToggleSeries : undefined}
        />
      ) : null}

      <div className={styles.stage}>{children}</div>

      {canShowTable && tableOpen ? (
        <div className={styles.tableWrap}>
          <Table compact maxHeight={240} stickyHeader>
            <TableHeader>
              <TableRow>
                {resolvedTableColumns.map((col) => (
                  <TableHead
                    key={col.key}
                    style={col.numeric ? { textAlign: "end" } : undefined}
                  >
                    {col.label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {(displayTableRows ?? []).map((row, idx) => (
                <TableRow key={idx}>
                  {resolvedTableColumns.map((col) => {
                    const raw = row[col.key];
                    const text = col.format
                      ? col.format(raw, row)
                      : raw == null
                        ? "—"
                        : String(raw);
                    return (
                      <TableCell
                        key={col.key}
                        style={
                          col.numeric
                            ? {
                                textAlign: "end",
                                fontVariantNumeric: "tabular-nums",
                              }
                            : undefined
                        }
                      >
                        {text}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {truncatedCount > 0 ? (
            <p className={styles.tableNotice}>
              当前展示前 {tableMaxRows.toLocaleString()} 条数据（共{" "}
              {data.length.toLocaleString()} 条），完整数据请通过业务导出查看。
            </p>
          ) : null}
        </div>
      ) : null}

      <div
        className={styles.srOnly}
        data-chart-live-region="true"
        aria-live="polite"
        aria-atomic="true"
      >
        {liveAnnouncement ?? ""}
      </div>
    </figure>
  );
}
