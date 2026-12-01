import {
  Accordion as SdkAccordion,
  AccordionHeader as SdkAccordionHeader,
  AccordionItem as SdkAccordionItem,
  AccordionPanel as SdkAccordionPanel,
  AccordionTrigger as SdkAccordionTrigger,
} from "@ui-sdk/react/accordion";
import {
  Collapsible as SdkCollapsible,
  CollapsiblePanel as SdkCollapsiblePanel,
  CollapsibleTrigger as SdkCollapsibleTrigger,
} from "@ui-sdk/react/collapsible";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./accordion.module.scss";

/** 手风琴外观风格：默认分割线 / 一体化边框卡片 / 独立卡片分组 / 无边框紧凑小节 */
export type AccordionVariant = "default" | "bordered" | "separated" | "ghost";

export type AccordionProps = ComponentPropsWithoutRef<typeof SdkAccordion> & {
  /** 外观变体，默认 bordered（对齐 macOS 设置卡片组） */
  variant?: AccordionVariant;
};

/**
 * Apple HIG 渐进披露 · 手风琴折叠容器（基于 @ui-sdk/react/accordion，零 WebGL）。
 * 支持单选互斥、多选同时展开（`multiple`）、`collapsible` 允许全部收起及键盘方向键导航。
 */
export function Accordion({
  variant = "bordered",
  collapsible = true,
  className,
  ...rest
}: AccordionProps) {
  return (
    <SdkAccordion
      {...rest}
      collapsible={collapsible}
      className={mergeClassName(
        cx(styles.accordion, styles[variant]),
        className,
      )}
    />
  );
}

export type AccordionItemProps = ComponentPropsWithoutRef<
  typeof SdkAccordionItem
>;

/** 手风琴单个折叠条目 */
export function AccordionItem({ className, ...rest }: AccordionItemProps) {
  return (
    <SdkAccordionItem
      {...rest}
      className={mergeClassName(styles.item, className)}
    />
  );
}

export type AccordionTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof SdkAccordionTrigger>,
  "children"
> & {
  /** 标题主文案或自定义节点 */
  children?: ReactNode;
  /** 标题右侧辅助元信息（如「3 项已启用」），自动使用次级字色 */
  meta?: ReactNode;
  /** 隐藏默认旋转箭头（自行渲染指示器时使用） */
  hideChevron?: boolean;
};

/** 手风琴标题触发行（内含语义标题与旋转指示箭头） */
export function AccordionTrigger({
  children,
  meta,
  hideChevron = false,
  className,
  ...rest
}: AccordionTriggerProps) {
  return (
    <SdkAccordionHeader className={styles.header}>
      <SdkAccordionTrigger
        {...rest}
        className={mergeClassName(styles.trigger, className)}
      >
        <span className={styles.triggerLabel}>{children}</span>
        {meta !== undefined && <span className={styles.triggerMeta}>{meta}</span>}
        {!hideChevron && (
          <span className={styles.chevron} aria-hidden="true">
            <ChevronDownIcon />
          </span>
        )}
      </SdkAccordionTrigger>
    </SdkAccordionHeader>
  );
}

export type AccordionContentProps = Omit<
  ComponentPropsWithoutRef<typeof SdkAccordionPanel>,
  "children"
> & {
  /** 折叠面板内容 */
  children?: ReactNode;
};

/** 手风琴展开内容区（基于面板动态高度过渡，支持全程可打断与 `hiddenUntilFound`） */
export function AccordionContent({
  children,
  className,
  ...rest
}: AccordionContentProps) {
  return (
    <SdkAccordionPanel
      {...rest}
      className={mergeClassName(styles.panel, className)}
    >
      <div className={styles.panelInner}>{children}</div>
    </SdkAccordionPanel>
  );
}

export type DisclosureProps = ComponentPropsWithoutRef<typeof SdkCollapsible> & {
  /** 是否以 macOS 卡片边框包裹，默认 false（适合嵌在 Inspector / 设置区内部） */
  bordered?: boolean;
};

/**
 * 轻量单节渐进披露容器（基于 @ui-sdk/react/collapsible，零 WebGL）。
 * 适合「高级选项」「查看详情」等独立展开/收起区块，无需为单项构造 Accordion `value` 数组。
 */
export function Disclosure({
  bordered = false,
  className,
  ...rest
}: DisclosureProps) {
  return (
    <SdkCollapsible
      {...rest}
      className={mergeClassName(
        cx(styles.disclosure, bordered && styles.disclosureBordered),
        className,
      )}
    />
  );
}

export type DisclosureTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof SdkCollapsibleTrigger>,
  "children"
> & {
  /** 触发行主文案 */
  children?: ReactNode;
  /** 触发行右侧辅助元信息 */
  meta?: ReactNode;
  /** 隐藏默认旋转箭头 */
  hideChevron?: boolean;
};

/** 单节披露触发按钮 */
export function DisclosureTrigger({
  children,
  meta,
  hideChevron = false,
  className,
  ...rest
}: DisclosureTriggerProps) {
  return (
    <SdkCollapsibleTrigger
      {...rest}
      className={mergeClassName(styles.trigger, className)}
    >
      <span className={styles.triggerLabel}>{children}</span>
      {meta !== undefined && <span className={styles.triggerMeta}>{meta}</span>}
      {!hideChevron && (
        <span className={styles.chevron} aria-hidden="true">
          <ChevronDownIcon />
        </span>
      )}
    </SdkCollapsibleTrigger>
  );
}

export type DisclosureContentProps = Omit<
  ComponentPropsWithoutRef<typeof SdkCollapsiblePanel>,
  "children"
> & {
  /** 展开区内容 */
  children?: ReactNode;
};

/** 单节披露内容面板 */
export function DisclosureContent({
  children,
  className,
  ...rest
}: DisclosureContentProps) {
  return (
    <SdkCollapsiblePanel
      {...rest}
      className={mergeClassName(styles.panel, className)}
    >
      <div className={styles.panelInner}>{children}</div>
    </SdkCollapsiblePanel>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}
