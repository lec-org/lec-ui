import {
  Field as SdkField,
  FieldControl as SdkFieldControl,
  FieldDescription as SdkFieldDescription,
  FieldError as SdkFieldError,
  FieldGroup as SdkFieldGroup,
  FieldLabel as SdkFieldLabel,
  FieldLegend as SdkFieldLegend,
  FieldSet as SdkFieldSet,
} from "@ui-sdk/react/field";
import type { ComponentPropsWithoutRef } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./field.module.scss";

export type FieldProps = ComponentPropsWithoutRef<typeof SdkField>;

/**
 * 表单字段容器：自动建立 label / control / description / error 之间的无障碍关联。
 */
export function Field({ className, ...rest }: FieldProps) {
  return (
    <SdkField {...rest} className={mergeClassName(styles.field, className)} />
  );
}

export type FieldLabelProps = ComponentPropsWithoutRef<typeof SdkFieldLabel> & {
  /** 是否展示必填星号提示 */
  required?: boolean;
};

/** 表单字段标签 */
export function FieldLabel({
  required,
  className,
  children,
  ...rest
}: FieldLabelProps) {
  const renderMark = () =>
    required ? (
      <span className={styles.requiredMark} aria-hidden="true">
        *
      </span>
    ) : null;

  return (
    <SdkFieldLabel
      {...rest}
      className={mergeClassName(styles.label, className)}
    >
      {typeof children === "function" ? (
        (state) => (
          <>
            {children(state)}
            {renderMark()}
          </>
        )
      ) : (
        <>
          {children}
          {renderMark()}
        </>
      )}
    </SdkFieldLabel>
  );
}

export type FieldDescriptionProps = ComponentPropsWithoutRef<
  typeof SdkFieldDescription
>;

/** 表单字段说明文字（屏幕阅读器自动通过 aria-describedby 关联） */
export function FieldDescription({
  className,
  ...rest
}: FieldDescriptionProps) {
  return (
    <SdkFieldDescription
      {...rest}
      className={mergeClassName(styles.description, className)}
    />
  );
}

export type FieldErrorProps = ComponentPropsWithoutRef<typeof SdkFieldError>;

/** 表单字段校验错误提示（仅在字段处于 invalid 或匹配规则时渲染） */
export function FieldError({ className, ...rest }: FieldErrorProps) {
  return (
    <SdkFieldError
      {...rest}
      className={mergeClassName(styles.error, className)}
    />
  );
}

export type FieldControlProps = ComponentPropsWithoutRef<typeof SdkFieldControl>;

/** 原生表单控件桥接槽位（可通过 `render` 接入自定义输入组件） */
export function FieldControl(props: FieldControlProps) {
  return <SdkFieldControl {...props} />;
}

export type FieldSetProps = ComponentPropsWithoutRef<typeof SdkFieldSet>;

/** 原生 `<fieldset>` 分组容器，`disabled` 可联动禁用组内全部控件 */
export function FieldSet({ className, ...rest }: FieldSetProps) {
  return (
    <SdkFieldSet
      {...rest}
      className={mergeClassName(styles.fieldset, className)}
    />
  );
}

export type FieldLegendProps = ComponentPropsWithoutRef<typeof SdkFieldLegend>;

/** 字段分组标题（`<legend>`） */
export function FieldLegend({ className, ...rest }: FieldLegendProps) {
  return (
    <SdkFieldLegend
      {...rest}
      className={mergeClassName(styles.legend, className)}
    />
  );
}

export type FieldGroupProps = ComponentPropsWithoutRef<typeof SdkFieldGroup> & {
  /** 字段排列方向：vertical（默认）或 horizontal */
  orientation?: "vertical" | "horizontal";
};

/** 表单字段排布容器（纯布局无语义角色） */
export function FieldGroup({
  orientation = "vertical",
  className,
  ...rest
}: FieldGroupProps) {
  return (
    <SdkFieldGroup
      {...rest}
      className={mergeClassName(
        cx(styles.group, orientation === "horizontal" && styles.horizontal),
        className,
      )}
    />
  );
}

export { useFieldControl } from "@ui-sdk/react/field";
