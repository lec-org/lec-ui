import type {
  ComponentPropsWithoutRef,
  CSSProperties,
  ElementType,
  ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./layout.module.scss";

/** 语义间距档位（对齐 4px Apple HIG 空间栅格） */
export type LayoutSpace = "none" | "xs" | "sm" | "md" | "lg" | "xl" | number | string;

/** Flex 交叉轴对齐方式 */
export type LayoutAlign = "start" | "center" | "end" | "stretch" | "baseline";

/** Flex 主轴分布方式 */
export type LayoutJustify =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";

/** 版心宽度档位 */
export type ContainerSize = "xs" | "sm" | "md" | "lg" | "xl" | "full" | number | string;

/** 响应式网格列数配置 */
export type ResponsiveCols =
  | number
  | {
      /** 默认（移动端）列数 */
      base?: number;
      /** >= 640px 列数 */
      sm?: number;
      /** >= 960px 列数 */
      md?: number;
      /** >= 1200px 列数 */
      lg?: number;
    };

const SPACE_TOKEN: Record<string, string> = {
  none: "0px",
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
};

const CONTAINER_MAX: Record<string, string> = {
  xs: "540px",
  sm: "720px",
  md: "960px",
  lg: "1140px",
  xl: "1320px",
  full: "100%",
};

function resolveSpace(value: LayoutSpace | undefined, fallback: string): string {
  if (value === undefined) return fallback;
  if (typeof value === "number") return `${value}px`;
  return SPACE_TOKEN[value] ?? value;
}

function resolveContainerMax(size: ContainerSize | undefined): string {
  if (size === undefined) return CONTAINER_MAX.lg;
  if (typeof size === "number") return `${size}px`;
  return CONTAINER_MAX[size] ?? size;
}

export type StackProps = ComponentPropsWithoutRef<"div"> & {
  /** 语义标签，默认 div */
  as?: ElementType;
  /** 子项垂直间距，默认 md（12px） */
  gap?: LayoutSpace;
  /** 交叉轴对齐方式，默认 stretch */
  align?: LayoutAlign;
  /** 主轴分布方式，默认 start */
  justify?: LayoutJustify;
};

/**
 * Apple HIG 布局和组织 · 垂直堆叠容器（零 WebGL）。
 * 按 4px 栅格统一垂直间距与对齐，替代重复手写 `display: flex; flex-direction: column`。
 */
export function Stack({
  as: Tag = "div",
  gap = "md",
  align = "stretch",
  justify = "start",
  className,
  style,
  ...rest
}: StackProps) {
  const vars = {
    "--lg-stack-gap": resolveSpace(gap, "12px"),
    ...style,
  } as CSSProperties;

  return (
    <Tag
      {...rest}
      style={vars}
      className={cx(
        styles.stack,
        styles[`align_${align}`],
        styles[`justify_${justify}`],
        className,
      )}
    />
  );
}

export type GroupProps = ComponentPropsWithoutRef<"div"> & {
  /** 语义标签，默认 div */
  as?: ElementType;
  /** 子项间距，默认 sm（8px） */
  gap?: LayoutSpace;
  /** 交叉轴对齐方式，默认 center */
  align?: LayoutAlign;
  /** 主轴分布方式，默认 start */
  justify?: LayoutJustify;
  /** 是否允许换行，默认 wrap */
  wrap?: "wrap" | "nowrap";
  /** 是否让直接子元素均分可用宽度，默认 false */
  grow?: boolean;
};

/**
 * Apple HIG 布局和组织 · 水平编组容器（`Group` / `Inline`，零 WebGL）。
 * 适用于工具按钮行、标题与徽章组合、表单操作区等高频横向编排。
 */
export function Group({
  as: Tag = "div",
  gap = "sm",
  align = "center",
  justify = "start",
  wrap = "wrap",
  grow = false,
  className,
  style,
  ...rest
}: GroupProps) {
  const vars = {
    "--lg-group-gap": resolveSpace(gap, "8px"),
    ...style,
  } as CSSProperties;

  return (
    <Tag
      {...rest}
      style={vars}
      className={cx(
        styles.group,
        styles[`align_${align}`],
        styles[`justify_${justify}`],
        wrap === "nowrap" && styles.nowrap,
        grow && styles.grow,
        className,
      )}
    />
  );
}

/** `Group` 的语义别名 */
export const Inline = Group;
export type InlineProps = GroupProps;

export type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  /** 语义标签，默认 div */
  as?: ElementType;
  /** 最大宽度档位（xs 540 / sm 720 / md 960 / lg 1140 / xl 1320 / full）或自定义像素值，默认 lg */
  size?: ContainerSize;
  /** 左右内边距档位，默认 lg（16px） */
  padding?: LayoutSpace;
};

/**
 * Apple HIG 布局和组织 · 居中版心容器（零 WebGL）。
 * 提供一致的最大阅读宽度与水平逻辑留白，避免宽屏下行长失控。
 */
export function Container({
  as: Tag = "div",
  size = "lg",
  padding = "lg",
  className,
  style,
  ...rest
}: ContainerProps) {
  const vars = {
    "--lg-container-max": resolveContainerMax(size),
    "--lg-container-px": resolveSpace(padding, "16px"),
    ...style,
  } as CSSProperties;

  return (
    <Tag {...rest} style={vars} className={cx(styles.container, className)} />
  );
}

export type SimpleGridProps = ComponentPropsWithoutRef<"div"> & {
  /** 语义标签，默认 div */
  as?: ElementType;
  /** 列数：支持固定数字（1~6）或断点对象 `{ base, sm, md, lg }`，默认 2 */
  cols?: ResponsiveCols;
  /** 按子项最小宽度自动填充列（如 `220` 或 `"14rem"`；设置后优先于 `cols`） */
  minChildWidth?: number | string;
  /** 网格统一间距，默认 md（12px） */
  spacing?: LayoutSpace;
  /** 可选独立纵向间距（缺省沿用 spacing） */
  verticalSpacing?: LayoutSpace;
};

/**
 * Apple HIG 布局和组织 · 响应式等分网格（零 WebGL）。
 * 支持断点列数对象或 `minChildWidth` 自动填充，零 JS 窗口监听、纯 CSS Grid 驱动。
 */
export function SimpleGrid({
  as: Tag = "div",
  cols = 2,
  minChildWidth,
  spacing = "md",
  verticalSpacing,
  className,
  style,
  ...rest
}: SimpleGridProps) {
  const colGap = resolveSpace(spacing, "12px");
  const rowGap = resolveSpace(verticalSpacing ?? spacing, colGap);

  const isAutoFit = minChildWidth !== undefined;
  const resolvedMin =
    typeof minChildWidth === "number" ? `${minChildWidth}px` : minChildWidth;

  const baseCols = typeof cols === "number" ? cols : (cols.base ?? 1);
  const smCols = typeof cols === "number" ? cols : (cols.sm ?? baseCols);
  const mdCols = typeof cols === "number" ? cols : (cols.md ?? smCols);
  const lgCols = typeof cols === "number" ? cols : (cols.lg ?? mdCols);

  const customVars: Record<string, string> = {
    "--lg-grid-col-gap": colGap,
    "--lg-grid-row-gap": rowGap,
  };
  if (isAutoFit && resolvedMin) {
    customVars["--lg-grid-min-w"] = resolvedMin;
  } else {
    customVars["--lg-grid-cols-base"] = String(Math.max(1, baseCols));
    customVars["--lg-grid-cols-sm"] = String(Math.max(1, smCols));
    customVars["--lg-grid-cols-md"] = String(Math.max(1, mdCols));
    customVars["--lg-grid-cols-lg"] = String(Math.max(1, lgCols));
  }
  const vars = { ...customVars, ...style } as CSSProperties;

  return (
    <Tag
      {...rest}
      style={vars}
      className={cx(
        styles.simpleGrid,
        isAutoFit && styles.simpleGridAutoFit,
        className,
      )}
    />
  );
}

export type CenterProps = ComponentPropsWithoutRef<"div"> & {
  /** 语义标签，默认 div */
  as?: ElementType;
  /** 是否以 inline-flex 渲染，默认 false */
  inline?: boolean;
  children?: ReactNode;
};

/** 极简水平垂直居中容器 */
export function Center({
  as: Tag = "div",
  inline = false,
  className,
  ...rest
}: CenterProps) {
  return (
    <Tag
      {...rest}
      className={cx(styles.center, inline && styles.centerInline, className)}
    />
  );
}
