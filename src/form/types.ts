import type { ReactNode } from "react";

/** 表单字段标签排列方式 */
export type FormLayout = "vertical" | "horizontal" | "inline";

/** 表单全局材质风格：默认纯实心无玻璃（solid），按需切换液态玻璃（glass） */
export type FormAppearance = "solid" | "glass";

/** 表单控件尺寸阶梯 */
export type FormSize = "sm" | "md" | "lg";

/** 表单网格列数 */
export type FormColumns = 1 | 2 | 3 | 4;

/** 单个字段在网格中跨越的列数 */
export type FormColSpan = 1 | 2 | 3 | 4 | "full";

/** 只读展示态自定义渲染函数 */
export type FieldReadOnlyRenderer<TValue = unknown> = (
  value: TValue,
) => ReactNode;

/** 表单字段值写入前（回填初始化）转换函数 */
export type FieldConvertValue<TIn = unknown, TOut = unknown> = (
  value: TIn,
) => TOut;

/** 字段提交前值转换函数（替换该字段名对应的值） */
export type FieldTransform<TValue = unknown> = (value: TValue) => unknown;

/** 字段提交前展开转换函数（移除原字段名并将返回对象合并进顶层提交数据，如日期区间拆分为 startDate / endDate） */
export type FieldTransformTo<TValue = unknown> = (
  value: TValue,
) => Record<string, unknown>;

/** 字段提交转换注册项 */
export interface FieldTransformEntry {
  transform?: FieldTransform<any>;
  transformTo?: FieldTransformTo<any>;
}

/** 所有预绑定表单字段共享的 UI 与数据流属性 */
export interface BaseFormFieldProps<TValue = any> {
  /** 字段标题标签 */
  label?: ReactNode;
  /** 字段下方辅助说明文案 */
  description?: ReactNode;
  /** 是否展示必填星号（仅视觉提示，实际校验请配置 validators） */
  required?: boolean;
  /** 字段级禁用态（优先级高于表单级 disabled） */
  disabled?: boolean;
  /** 字段级只读展示态（优先级高于表单级 readOnly；开启后以纯文本详情展示） */
  readOnly?: boolean;
  /** 只读态下的自定义展示渲染器 */
  renderReadOnly?: FieldReadOnlyRenderer<TValue>;
  /** 只读态下值为空时的占位文案，默认 "—" */
  emptyText?: ReactNode;
  /** 字段级材质覆盖（默认继承 `<Form appearance>`） */
  appearance?: FormAppearance;
  /** 字段级尺寸覆盖（默认继承 `<Form size>`） */
  size?: FormSize;
  /** 在多列网格中跨越的列数 */
  colSpan?: FormColSpan;
  /** 入参数据转换：读取/回填字段值时转换为控件所需格式 */
  convertValue?: FieldConvertValue<unknown, TValue>;
  /** 出参数据转换：提交前将字段值转换为接口所需格式 */
  transform?: FieldTransform<TValue>;
  /** 出参展开转换：提交前将字段值拆解为多个顶层字段并移除原字段名 */
  transformTo?: FieldTransformTo<TValue>;
  /** 隐藏字段（不占网格空间） */
  hidden?: boolean;
  className?: string;
}

/** 通用选项结构（用于 Select / Combobox / Radio / CheckboxGroup / SegmentedControl） */
export interface FormOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  disabled?: boolean;
}

/** 轻量配置式 `<SchemaForm>` 内置支持的字段控件类型 */
export type BuiltinSchemaFieldType =
  | "text"
  | "textarea"
  | "password"
  | "number"
  | "select"
  | "combobox"
  | "radio"
  | "checkbox"
  | "checkboxGroup"
  | "switch"
  | "segmentedControl"
  | "stepper"
  | "slider"
  | "datePicker"
  | "dateRangePicker"
  | "fileInput"
  | "mention";

/** `<SchemaForm>` 字段类型（内置类型 + 任意自定义扩展键名） */
export type SchemaFieldType = BuiltinSchemaFieldType | (string & {});

/** `<SchemaForm>` 自定义组件渲染器入参 */
export interface CustomFieldRendererProps {
  /** 当前字段名 */
  name: string;
  /** 当前字段值 */
  value: unknown;
  /** 写入字段值 */
  onChange: (value: unknown) => void;
  /** 触发失焦标记 */
  onBlur: () => void;
  /** 是否处于校验错误态 */
  invalid: boolean;
  /** 是否禁用 */
  disabled: boolean;
  /** 是否只读 */
  readOnly: boolean;
  /** 控件尺寸 */
  size: FormSize;
  /** 当前外观材质 */
  appearance: FormAppearance;
  /** 字段配置项中传入的透传 props */
  props?: Record<string, unknown>;
  /** 完整字段 schema 配置 */
  field: SchemaFieldItem;
}

/** `<SchemaForm>` 自定义控件渲染器 */
export type CustomFieldRenderer = (ctx: CustomFieldRendererProps) => ReactNode;

/** `<SchemaForm>` 单个字段的声明式配置项 */
export interface SchemaFieldItem {
  /** 字段路径（支持点路径如 `"contact.email"`） */
  name: string;
  /** 字段控件类型（内置类型或通过 `components` 注册的自定义类型） */
  type: SchemaFieldType;
  /** 字段标签 */
  label?: ReactNode;
  /** 字段说明 */
  description?: ReactNode;
  /** 占位提示文案 */
  placeholder?: string;
  /** 是否必填（同时用于视觉星号提示；若未单独写 validators 且设为 true，可自动补充基础必填提示） */
  required?: boolean;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否只读展示 */
  readOnly?: boolean;
  /** 只读自定义渲染器 */
  renderReadOnly?: FieldReadOnlyRenderer<any>;
  /** 只读空态占位 */
  emptyText?: ReactNode;
  /** 网格跨列数 */
  colSpan?: FormColSpan;
  /** 选项列表（select / combobox / radio / checkboxGroup / segmentedControl 使用） */
  options?: readonly FormOption<string>[];
  /** 透传给底层组件的专属属性（如 min / max / step / accept / presets 等） */
  props?: Record<string, unknown>;
  /** TanStack Form 字段级校验规则（兼容 Standard Schema v1，如 Zod / Valibot / ArkType） */
  validators?: Record<string, unknown>;
  /** 入参数据转换 */
  convertValue?: FieldConvertValue<unknown, any>;
  /** 提交出参值转换 */
  transform?: FieldTransform<any>;
  /** 提交出参展开转换 */
  transformTo?: FieldTransformTo<any>;
  /** 动态显隐：可传布尔值，或基于当前表单值的函数（内部自动做细粒度订阅） */
  hidden?: boolean | ((values: Record<string, unknown>) => boolean);
}
