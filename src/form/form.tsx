"use client";

import {
  useCallback,
  useMemo,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx } from "../utils/cx";
import {
  FORM_INTERNALS,
  FormLayoutContext,
  useFormLayout,
  type FormInternals,
  type FormLayoutContextValue,
} from "./context";
import styles from "./form.module.scss";
import type {
  FormAppearance,
  FormColumns,
  FormLayout,
  FormSize,
} from "./types";

function getColumnsClass(columns: FormColumns): string {
  switch (columns) {
    case 2:
      return styles.cols2;
    case 3:
      return styles.cols3;
    case 4:
      return styles.cols4;
    default:
      return styles.cols1;
  }
}

function getGapClass(gap: "sm" | "md" | "lg"): string {
  switch (gap) {
    case "sm":
      return styles.gapSm;
    case "lg":
      return styles.gapLg;
    default:
      return styles.gapMd;
  }
}

export interface FormProps
  extends Omit<ComponentPropsWithoutRef<"form">, "onSubmit"> {
  /** 由 `useForm()` 创建的表单实例 */
  form: {
    handleSubmit: () => Promise<void> | void;
    AppForm: React.ComponentType<{ children?: ReactNode }>;
    [FORM_INTERNALS]?: FormInternals;
  };
  /** 标签与控件排列方式：vertical（默认）/ horizontal / inline */
  layout?: FormLayout;
  /** horizontal 模式下的标签列宽（默认 108px） */
  labelWidth?: number | string;
  /** 响应式网格列数：1 | 2 | 3 | 4（默认 1） */
  columns?: FormColumns;
  /** 网格间距档位：sm / md（默认）/ lg */
  gap?: "sm" | "md" | "lg";
  /** 全局只读详情展示态（字段可单独覆盖） */
  readOnly?: boolean;
  /** 全局外观材质：solid（默认零 WebGL 实心）或 glass（液态玻璃） */
  appearance?: FormAppearance;
  /** 全局控件尺寸：sm / md（默认）/ lg */
  size?: FormSize;
  /** 全局禁用态 */
  disabled?: boolean;
  children?: ReactNode;
}

/**
 * `@lec-space/ui/form` 表单根容器。
 *
 * 统一承载 `<form noValidate>` 提交拦截、响应式多列 CSS Grid 布局、全局只读态、
 * 材质切换（Solid / Glass）与自动滚动至首个校验报错字段。
 */
export function Form({
  form,
  layout = "vertical",
  labelWidth,
  columns = 1,
  gap = "md",
  readOnly = false,
  appearance = "solid",
  size = "md",
  disabled = false,
  className,
  style,
  children,
  ...rest
}: FormProps) {
  const internals = form[FORM_INTERNALS];

  const handleRef = useCallback(
    (el: HTMLFormElement | null) => {
      internals?.setFormElement(el);
    },
    [internals],
  );

  const layoutValue = useMemo<FormLayoutContextValue>(
    () => ({
      layout,
      labelWidth,
      columns,
      readOnly,
      appearance,
      size,
      disabled,
      registerTransform: internals?.registerTransform ?? (() => {}),
      unregisterTransform: internals?.unregisterTransform ?? (() => {}),
    }),
    [layout, labelWidth, columns, readOnly, appearance, size, disabled, internals],
  );

  const mergedStyle: CSSProperties | undefined =
    labelWidth != null
      ? {
          ...style,
          ["--lg-form-label-w" as string]:
            typeof labelWidth === "number" ? `${labelWidth}px` : labelWidth,
        }
      : style;

  const AppForm = form.AppForm;

  return (
    <FormLayoutContext.Provider value={layoutValue}>
      <AppForm>
        <form
          ref={handleRef}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            void form.handleSubmit();
          }}
          style={mergedStyle}
          className={cx(styles.form, className)}
          {...rest}
        >
          <div
            className={cx(
              layout === "inline"
                ? styles.inlineGrid
                : cx(styles.grid, getColumnsClass(columns), getGapClass(gap)),
            )}
          >
            {children}
          </div>
        </form>
      </AppForm>
    </FormLayoutContext.Provider>
  );
}

/* ============================================================================
 * FormGrid — 独立多列响应式网格（支持在 FormSection 或自定义区域中嵌套）
 * ========================================================================== */

export interface FormGridProps extends ComponentPropsWithoutRef<"div"> {
  /** 网格列数：1 | 2 | 3 | 4 */
  columns?: FormColumns;
  /** 间距档位 */
  gap?: "sm" | "md" | "lg";
}

/** 响应式多列字段排布网格（窄屏自动坍缩为 2 列 / 1 列） */
export function FormGrid({
  columns = 2,
  gap = "md",
  className,
  ...rest
}: FormGridProps) {
  return (
    <div
      className={cx(
        styles.grid,
        getColumnsClass(columns),
        getGapClass(gap),
        styles.colSpanFull,
        className,
      )}
      {...rest}
    />
  );
}

/* ============================================================================
 * FormSection — B 端分组区块（支持 plain / card / group 与折叠）
 * ========================================================================== */

export type FormSectionVariant = "plain" | "card" | "group";

export interface FormSectionProps extends Omit<ComponentPropsWithoutRef<"section">, "title"> {
  /** 区块标题 */
  title?: ReactNode;
  /** 区块描述说明 */
  description?: ReactNode;
  /** 标题栏右侧操作插槽 */
  extra?: ReactNode;
  /** 视觉容器风格：plain（无框）/ card（白底微阴影卡片）/ group（浅灰分组盒） */
  variant?: FormSectionVariant;
  /** 区块内字段网格列数（默认继承外层 Form） */
  columns?: FormColumns;
  /** 网格间距 */
  gap?: "sm" | "md" | "lg";
  /** 是否允许折叠 */
  collapsible?: boolean;
  /** 默认是否折叠 */
  defaultCollapsed?: boolean;
}

/**
 * B 端表单分组区块：参考 macOS 系统设置分组视觉，自动占满整行并内置多列字段网格。
 */
export function FormSection({
  title,
  description,
  extra,
  variant = "plain",
  columns,
  gap = "md",
  collapsible = false,
  defaultCollapsed = false,
  className,
  children,
  ...rest
}: FormSectionProps) {
  const parentLayout = useFormLayout();
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const resolvedColumns = columns ?? parentLayout.columns;

  return (
    <section
      className={cx(
        styles.section,
        variant === "card" && styles.sectionCard,
        variant === "group" && styles.sectionGroup,
        className,
      )}
      {...rest}
    >
      {(title != null || description != null || extra != null || collapsible) && (
        <header className={styles.sectionHeader}>
          <div className={styles.sectionTitleWrap}>
            {title != null && <h3 className={styles.sectionTitle}>{title}</h3>}
            {description != null && (
              <p className={styles.sectionDescription}>{description}</p>
            )}
          </div>
          {(extra != null || collapsible) && (
            <div className={styles.sectionExtra}>
              {extra}
              {collapsible && (
                <button
                  type="button"
                  aria-expanded={!collapsed}
                  aria-label={collapsed ? "展开区块" : "收起区块"}
                  className={styles.collapseBtn}
                  onClick={() => setCollapsed((prev) => !prev)}
                >
                  <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 5.25L7 8.75l3.5-3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}
        </header>
      )}

      <div
        className={cx(
          styles.sectionCollapse,
          collapsed && styles.sectionCollapsed,
        )}
        aria-hidden={collapsed || undefined}
        inert={collapsed || undefined}
      >
        <div className={styles.sectionCollapseInner}>
          <div
            className={cx(
              styles.grid,
              getColumnsClass(resolvedColumns),
              getGapClass(gap),
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * FormActions — 表单底栏操作区（支持对齐与吸底）
 * ========================================================================== */

export interface FormActionsProps extends ComponentPropsWithoutRef<"div"> {
  /** 按钮对齐方式：start / end（默认）/ between */
  align?: "start" | "end" | "between";
  /** 是否在长表单滚动时吸底悬浮 */
  sticky?: boolean;
}

/** 表单操作按钮栏（自动跨全列，搭配 `<form.SubmitButton />` 与 `<form.ResetButton />` 使用） */
export function FormActions({
  align = "end",
  sticky = false,
  className,
  ...rest
}: FormActionsProps) {
  return (
    <div
      className={cx(
        styles.actions,
        align === "start" && styles.actionsStart,
        align === "end" && styles.actionsEnd,
        align === "between" && styles.actionsBetween,
        sticky && styles.actionsSticky,
        className,
      )}
      {...rest}
    />
  );
}

/* ============================================================================
 * FormSubscribe — 细粒度局部联动订阅容器
 * ========================================================================== */

export interface FormSubscribeProps<
  TForm extends { Subscribe: React.ComponentType<any>; state?: any },
  TSelected,
> {
  /** 表单实例 */
  form: TForm;
  /** 精确状态选择器（仅当返回值变化时才重渲染子树） */
  selector: (
    state: TForm extends { state: infer TState } ? TState : any,
  ) => TSelected;
  children: (selected: NoInfer<TSelected>) => ReactNode;
}

/**
 * 细粒度字段联动订阅容器：仅在 `selector` 返回值变更时局部重渲染，
 * 避免全表重绘，同时保持 100% 原生 TypeScript 类型检查（零字符串表达式黑盒）。
 */
export function FormSubscribe<
  TForm extends { Subscribe: React.ComponentType<any>; state?: any },
  TSelected,
>({ form, selector, children }: FormSubscribeProps<TForm, TSelected>) {
  const Subscribe = form.Subscribe;
  return <Subscribe selector={selector}>{children}</Subscribe>;
}
