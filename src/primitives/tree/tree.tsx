import {
  Tree as SdkTree,
  TreeGroup as SdkTreeGroup,
  TreeItem as SdkTreeItem,
  TreeItemIndicator as SdkTreeItemIndicator,
  TreeItemLabel as SdkTreeItemLabel,
  type TreeMode,
  type TreeProps as SdkTreeProps,
} from "@ui-sdk/react/tree";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { mergeClassName } from "../../utils/cx";
import styles from "./tree.module.scss";

export type TreeProps<Mode extends TreeMode = "single"> = SdkTreeProps<Mode>;

/**
 * Apple HIG 文件管理与大纲导航 · 树形视图（基于 @ui-sdk/react/tree，零 WebGL）。
 * 支持键盘方向键（`↑↓←→` / `Home` / `End` / typeahead）、`Alt/Option` 展开全部子树、单选/多选与懒加载。
 */
export function Tree<Mode extends TreeMode = "single">({
  className,
  ...rest
}: TreeProps<Mode>) {
  return (
    <SdkTree
      {...rest}
      className={mergeClassName(styles.tree, className)}
    />
  );
}

export type TreeItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkTreeItem>,
  "children"
> & {
  /** 节点展示标题 */
  title: ReactNode;
  /** 可选节点图标（如文件夹、文档图标） */
  icon?: ReactNode;
  /** 右侧辅助元信息（如文件数、扩展名或状态徽标） */
  meta?: ReactNode;
  /** 子节点（传入 `TreeItem` 时自动包裹为 `TreeGroup` 并视为分支节点） */
  children?: ReactNode;
};

/**
 * 树形节点：内置 macOS Finder 风格单行高亮与层级缩进；
 * 传入 `children` 时自动生成可展开的 `TreeGroup` 子树。
 */
export function TreeItem({
  title,
  icon,
  meta,
  branch,
  children,
  className,
  ...rest
}: TreeItemProps) {
  const isBranch = branch || children != null;

  return (
    <SdkTreeItem
      {...rest}
      branch={isBranch}
      className={mergeClassName(styles.item, className)}
    >
      <div className={styles.row}>
        {isBranch ? (
          <SdkTreeItemIndicator className={styles.indicator}>
            <ChevronRightIcon />
          </SdkTreeItemIndicator>
        ) : (
          <span className={styles.indicatorSpacer} aria-hidden="true" />
        )}
        {icon !== undefined && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <SdkTreeItemLabel className={styles.label}>{title}</SdkTreeItemLabel>
        {meta !== undefined && <span className={styles.meta}>{meta}</span>}
      </div>
      {children != null && (
        <SdkTreeGroup className={styles.group}>{children}</SdkTreeGroup>
      )}
    </SdkTreeItem>
  );
}

export type TreeGroupProps = ComponentPropsWithoutRef<typeof SdkTreeGroup>;

/** 显式子树分组容器（自定义布局时可单独组合使用） */
export function TreeGroup({ className, ...rest }: TreeGroupProps) {
  return (
    <SdkTreeGroup
      {...rest}
      className={mergeClassName(styles.group, className)}
    />
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4l4 4-4 4" />
    </svg>
  );
}
