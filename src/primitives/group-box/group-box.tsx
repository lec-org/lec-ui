import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../utils/cx";
import styles from "./group-box.module.scss";

export interface GroupBoxProps
  extends Omit<ComponentPropsWithoutRef<"section">, "title"> {
  /** 分组上方标题（如「外观与显示」） */
  title?: ReactNode;
  /** 分组上方辅助说明 */
  description?: ReactNode;
  /** 内部圆角盒体附加类名 */
  boxClassName?: string;
}

/**
 * macOS 27 系统设置风格分组盒（Group Box）。
 * 内部搭配 `<FormRow>` 使用时自动生成 14px 内缩发丝分割线。
 */
export function GroupBox({
  title,
  description,
  boxClassName,
  className,
  children,
  ...rest
}: GroupBoxProps) {
  return (
    <section {...rest} className={cx(styles.wrapper, className)}>
      {(title != null || description != null) && (
        <header className={styles.header}>
          {title != null && <h3 className={styles.title}>{title}</h3>}
          {description != null && <p className={styles.desc}>{description}</p>}
        </header>
      )}
      <div className={cx(styles.box, boxClassName)}>{children}</div>
    </section>
  );
}

export interface FormRowProps extends ComponentPropsWithoutRef<"div"> {
  /** 左侧设置项名称 */
  label: ReactNode;
  /** 左侧辅助说明文字 */
  description?: ReactNode;
  /** 右侧控件区（如 Button / Stepper / SegmentedControl / GlassSwitch） */
  children?: ReactNode;
}

/** macOS 27 左右对齐表单设置行（Form Row） */
export function FormRow({
  label,
  description,
  className,
  children,
  ...rest
}: FormRowProps) {
  return (
    <div {...rest} className={cx(styles.row, className)}>
      <div className={styles.rowMeta}>
        <span className={styles.rowLabel}>{label}</span>
        {description != null && (
          <span className={styles.rowDesc}>{description}</span>
        )}
      </div>
      {children != null && <div className={styles.rowControl}>{children}</div>}
    </div>
  );
}
