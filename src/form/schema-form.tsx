"use client";

import type { ReactNode } from "react";
import { FormFieldShell } from "./fields";
import { Form, FormActions } from "./form";
import type {
  CustomFieldRenderer,
  FormAppearance,
  FormColumns,
  FormLayout,
  FormSize,
  SchemaFieldItem,
} from "./types";
import { useForm, type UseFormSubmitPayload } from "./use-form";

export interface SchemaFormProps<
  TFormData extends Record<string, any> = Record<string, any>,
  TSubmitData = TFormData,
> {
  /** 声明式字段配置数组 */
  fields: readonly SchemaFieldItem[];
  /** 表单初始值 */
  defaultValues: TFormData;
  /** 自定义扩展字段组件注册表（键名对应 `field.type`，复用同一套校验、只读与布局外框） */
  components?: Record<string, CustomFieldRenderer>;
  /** 表单级校验规则（兼容 Standard Schema v1，如 Zod / Valibot / ArkType） */
  validators?: Record<string, any>;
  /** 入参数据转换 */
  convertValues?: (initialValues: TFormData) => TFormData;
  /** 出参数据转换 */
  transformValues?: (values: Record<string, unknown>) => TSubmitData;
  /** 提交回调（支持异步 Promise，自动驱动防连点） */
  onSubmit?: (
    payload: UseFormSubmitPayload<TSubmitData, TFormData>,
  ) => void | Promise<void>;
  /** 校验失败回调 */
  onSubmitInvalid?: (props: any) => void;
  /** 校验失败自动滚动到首个错误字段，默认 true */
  scrollToFirstError?: boolean;
  /** 标签布局方式 */
  layout?: FormLayout;
  /** horizontal 模式下的标签宽度 */
  labelWidth?: number | string;
  /** 多列网格列数 */
  columns?: FormColumns;
  /** 网格间距 */
  gap?: "sm" | "md" | "lg";
  /** 全局只读详情态 */
  readOnly?: boolean;
  /** 全局外观材质：solid（默认）或 glass */
  appearance?: FormAppearance;
  /** 全局控件尺寸 */
  size?: FormSize;
  /** 全局禁用态 */
  disabled?: boolean;
  /** 提交按钮文案，默认 "提交" */
  submitText?: ReactNode;
  /** 重置按钮文案，默认 "重置" */
  resetText?: ReactNode;
  /** 是否展示重置按钮，默认 true */
  showReset?: boolean;
  /** 是否隐藏默认底部操作栏 */
  hideActions?: boolean;
  /** 操作栏对齐方式 */
  actionsAlign?: "start" | "end" | "between";
  /** 自定义操作区渲染（覆盖默认 Submit / Reset） */
  renderActions?: (form: any) => ReactNode;
  className?: string;
}

function buildRequiredValidator(item: SchemaFieldItem) {
  if (!item.required || item.validators) return item.validators;
  const labelText = typeof item.label === "string" ? item.label : "该项";
  return {
    onSubmit: ({ value }: { value: unknown }) => {
      if (
        value === undefined ||
        value === null ||
        value === "" ||
        (Array.isArray(value) && value.length === 0)
      ) {
        return `请填写${labelText}`;
      }
      return undefined;
    },
  };
}

function renderSingleField(
  form: any,
  item: SchemaFieldItem,
  customComponents?: Record<string, CustomFieldRenderer>,
) {
  const validators = buildRequiredValidator(item);
  const shared = {
    name: item.name,
    label: item.label,
    description: item.description,
    required: item.required,
    disabled: item.disabled,
    readOnly: item.readOnly,
    renderReadOnly: item.renderReadOnly,
    emptyText: item.emptyText,
    colSpan: item.colSpan,
    convertValue: item.convertValue,
    transform: item.transform,
    transformTo: item.transformTo,
    validators,
  };
  const extra = item.props ?? {};

  // 优先匹配自定义扩展组件注册表
  const customRenderer = customComponents?.[item.type];
  if (customRenderer) {
    return (
      <form.AppField key={item.name} name={item.name} validators={validators}>
        {() => (
          <FormFieldShell
            label={item.label}
            description={item.description}
            required={item.required}
            disabled={item.disabled}
            readOnly={item.readOnly}
            renderReadOnly={item.renderReadOnly}
            emptyText={item.emptyText}
            colSpan={item.colSpan}
            convertValue={item.convertValue}
            transform={item.transform}
            transformTo={item.transformTo}
          >
            {(ctx) =>
              customRenderer({
                ...ctx,
                readOnly: false,
                props: item.props,
                field: item,
              })
            }
          </FormFieldShell>
        )}
      </form.AppField>
    );
  }

  switch (item.type) {
    case "text":
      return (
        <form.Text
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          {...extra}
        />
      );
    case "textarea":
      return (
        <form.Textarea
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          {...extra}
        />
      );
    case "password":
      return (
        <form.Password
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          {...extra}
        />
      );
    case "number":
      return (
        <form.Number
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          {...extra}
        />
      );
    case "select":
      return (
        <form.Select
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          options={item.options ?? []}
          {...extra}
        />
      );
    case "combobox":
      return (
        <form.Combobox
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          options={item.options ?? []}
          {...extra}
        />
      );
    case "radio":
      return (
        <form.Radio
          key={item.name}
          {...shared}
          options={item.options ?? []}
          {...extra}
        />
      );
    case "checkbox":
      return <form.Checkbox key={item.name} {...shared} {...extra} />;
    case "checkboxGroup":
      return (
        <form.CheckboxGroup
          key={item.name}
          {...shared}
          options={item.options ?? []}
          {...extra}
        />
      );
    case "switch":
      return <form.Switch key={item.name} {...shared} {...extra} />;
    case "segmentedControl":
      return (
        <form.SegmentedControl
          key={item.name}
          {...shared}
          options={item.options ?? []}
          {...extra}
        />
      );
    case "stepper":
      return <form.Stepper key={item.name} {...shared} {...extra} />;
    case "slider":
      return <form.Slider key={item.name} {...shared} {...extra} />;
    case "datePicker":
      return (
        <form.DatePicker
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          {...extra}
        />
      );
    case "dateRangePicker":
      return <form.DateRangePicker key={item.name} {...shared} {...extra} />;
    case "fileInput":
      return <form.FileInput key={item.name} {...shared} {...extra} />;
    case "mention":
      return (
        <form.Mention
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          {...extra}
        />
      );
    default:
      return (
        <form.Text
          key={item.name}
          {...shared}
          placeholder={item.placeholder}
          {...extra}
        />
      );
  }
}

/**
 * 轻量声明式配置表单（与 TSX `useForm` 共享完全相同的底层驱动、组件注册表与样式体系）。
 *
 * 适用于后端下发配置、中台快速 CRUD 表单等场景；可通过 `components` 自由注入业务自定义控件，
 * 通过函数式 `hidden: (values) => boolean` 实现细粒度显隐联动（零字符串表达式黑盒）。
 */
export function SchemaForm<
  TFormData extends Record<string, any> = Record<string, any>,
  TSubmitData = TFormData,
>({
  fields,
  defaultValues,
  components,
  validators,
  convertValues,
  transformValues,
  onSubmit,
  onSubmitInvalid,
  scrollToFirstError = true,
  layout = "vertical",
  labelWidth,
  columns = 1,
  gap = "md",
  readOnly = false,
  appearance = "solid",
  size = "md",
  disabled = false,
  submitText = "提交",
  resetText = "重置",
  showReset = true,
  hideActions = false,
  actionsAlign = "end",
  renderActions,
  className,
}: SchemaFormProps<TFormData, TSubmitData>) {
  const form = useForm<TFormData, TSubmitData>({
    defaultValues,
    validators: validators as any,
    convertValues,
    transformValues,
    scrollToFirstError,
    onSubmit,
    onSubmitInvalid,
  });

  return (
    <Form
      form={form}
      layout={layout}
      labelWidth={labelWidth}
      columns={columns}
      gap={gap}
      readOnly={readOnly}
      appearance={appearance}
      size={size}
      disabled={disabled}
      className={className}
    >
      {fields.map((item) => {
        if (typeof item.hidden === "boolean") {
          return item.hidden ? null : renderSingleField(form, item, components);
        }
        if (typeof item.hidden === "function") {
          const checkHidden = item.hidden;
          return (
            <form.Subscribe
              key={item.name}
              selector={(state) => checkHidden(state.values as Record<string, unknown>)}
            >
              {(isHidden) =>
                isHidden ? null : renderSingleField(form, item, components)
              }
            </form.Subscribe>
          );
        }
        return renderSingleField(form, item, components);
      })}

      {!hideActions && !readOnly && (
        <FormActions align={actionsAlign}>
          {renderActions ? (
            renderActions(form)
          ) : (
            <>
              {showReset && <form.ResetButton>{resetText}</form.ResetButton>}
              <form.SubmitButton>{submitText}</form.SubmitButton>
            </>
          )}
        </FormActions>
      )}
    </Form>
  );
}

export default SchemaForm;
