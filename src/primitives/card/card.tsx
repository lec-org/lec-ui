import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./card.module.scss";

export type CardVariant = "default" | "elevated" | "muted";
export type CardPadding = "none" | "sm" | "md" | "lg";

export interface CardProps extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  /** 表面层级：default（标准白/L1 卡）、elevated（浮起阴影卡）、muted（浅灰内嵌卡） */
  variant?: CardVariant;
  /** 内边距档位，默认 md（16px） */
  padding?: CardPadding;
  /** 是否开启可点击悬停微抬反馈（适合应用导航卡、工坊卡片等） */
  interactive?: boolean;
  /** 快捷标题（传入时自动渲染标准 CardHeader，也可改用子组件自由组合） */
  title?: ReactNode;
  /** 快捷副标题说明 */
  description?: ReactNode;
  /** 快捷右上角操作区 */
  action?: ReactNode;
}

const PAD_CLASS: Record<CardPadding, string> = {
  none: styles.padNone,
  sm: styles.padSm,
  md: styles.padMd,
  lg: styles.padLg,
};

/**
 * macOS 27 内容区无玻璃卡片原语（零 WebGL）。
 *
 * 严格遵循 Apple HIG 分层原则：看板指标卡、应用导航卡、工坊卡片、设置管理模块等
 * 内容区承载容器使用本组件，与壳层 `GlassCard` 清晰区隔。
 */
export function Card({
  variant = "default",
  padding = "md",
  interactive = false,
  title,
  description,
  action,
  className,
  children,
  ...rest
}: CardProps) {
  const hasQuickHeader = title != null || description != null || action != null;

  return (
    <div
      data-variant={variant}
      data-interactive={interactive ? "" : undefined}
      className={cx(
        styles.root,
        variant === "elevated" && styles.elevated,
        variant === "muted" && styles.muted,
        interactive && styles.interactive,
        PAD_CLASS[padding],
        className,
      )}
      {...rest}
    >
      {hasQuickHeader ? (
        <>
          <CardHeader>
            <div className={styles.headerMain}>
              {title != null && <CardTitle>{title}</CardTitle>}
              {description != null && (
                <CardDescription>{description}</CardDescription>
              )}
            </div>
            {action != null && <CardAction>{action}</CardAction>}
          </CardHeader>
          {children != null && <CardContent>{children}</CardContent>}
        </>
      ) : (
        children
      )}
    </div>
  );
}

/** 卡片头部容器（标题 + 右上角动作槽） */
export function CardHeader({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.header, className)} {...rest} />;
}

/** 卡片标题 */
export function CardTitle({
  className,
  ...rest
}: ComponentPropsWithoutRef<"h3">) {
  return <h3 className={cx(styles.title, className)} {...rest} />;
}

/** 卡片副标题说明 */
export function CardDescription({
  className,
  ...rest
}: ComponentPropsWithoutRef<"p">) {
  return <p className={cx(styles.description, className)} {...rest} />;
}

/** 卡片右上角辅助操作区 */
export function CardAction({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.action, className)} {...rest} />;
}

/** 卡片主体内容区 */
export function CardContent({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.content, className)} {...rest} />;
}

/** 卡片底部动作/元信息栏 */
export function CardFooter({
  className,
  ...rest
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cx(styles.footer, className)} {...rest} />;
}
