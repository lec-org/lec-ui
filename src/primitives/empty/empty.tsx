import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./empty.module.scss";

export type EmptySize = "sm" | "md" | "lg";

export interface EmptyProps
  extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  /** 占位图标（默认提供克制的空收件箱线条图标；传入 null 可隐藏） */
  icon?: ReactNode | null;
  /** 主提示标题 */
  title: ReactNode;
  /** 补充引导说明 */
  description?: ReactNode;
  /** 底部操作按钮槽位 */
  action?: ReactNode;
  /** 尺寸密度：sm（卡片内紧凑态）、md（默认）、lg（整页空态） */
  size?: EmptySize;
}

/**
 * 轻量空状态占位原语（零 WebGL）。
 *
 * 适用于卡片内无数据（今日无课表/无日程）、搜索无结果、列表初始化引导等场景。
 */
export function Empty({
  icon,
  title,
  description,
  action,
  size = "md",
  className,
  children,
  ...rest
}: EmptyProps) {
  return (
    <div className={cx(styles.root, styles[size], className)} {...rest}>
      {icon !== null && (
        <span className={styles.icon} aria-hidden="true">
          {icon ?? (
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 13.5V17a2 2 0 002 2h12a2 2 0 002-2v-3.5M4 13.5L6.5 6A2 2 0 018.4 4.5h7.2A2 2 0 0117.5 6l2.5 7.5M4 13.5h4.5l1.5 2h4l1.5-2H20"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </span>
      )}
      <p className={styles.title}>{title}</p>
      {description != null && (
        <p className={styles.description}>{description}</p>
      )}
      {(action != null || children != null) && (
        <div className={styles.action}>
          {action}
          {children}
        </div>
      )}
    </div>
  );
}
