"use client";

import {
  createFormHook,
  type DeepKeys,
  type FormAsyncValidateOrFn,
  type FormOptions,
  type FormValidateOrFn,
} from "@tanstack/react-form";
import { useCallback, useMemo, useRef, type ComponentType } from "react";
import {
  FORM_INTERNALS,
  fieldContext,
  formContext,
  type FormInternals,
} from "./context";
import {
  formActionComponents,
  formFieldComponents,
  type CheckboxFieldProps,
  type CheckboxGroupFieldProps,
  type ComboboxFieldProps,
  type DatePickerFieldProps,
  type DateRangePickerFieldProps,
  type FileInputFieldProps,
  type MentionFieldProps,
  type NumberFieldProps,
  type PasswordFieldProps,
  type RadioFieldProps,
  type SegmentedControlFieldProps,
  type SelectFieldProps,
  type SliderFieldProps,
  type StepperFieldProps,
  type SwitchFieldProps,
  type TextFieldProps,
  type TextareaFieldProps,
} from "./fields";
import type { FieldTransformEntry } from "./types";

const { useAppForm, withForm, withFieldGroup } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: formFieldComponents,
  formComponents: formActionComponents,
});

export { withFieldGroup, withForm };

/* ===== 点路径读写工具（不可变浅拷贝，避免污染 TanStack Form 内部状态） ===== */

function getByPath(obj: unknown, path: string): unknown {
  if (obj == null || typeof obj !== "object") return undefined;
  const parts = path.split(".");
  let cur: any = obj;
  for (const part of parts) {
    if (cur == null || typeof cur !== "object") return undefined;
    cur = cur[part];
  }
  return cur;
}

function setByPath(
  target: Record<string, unknown>,
  path: string,
  value: unknown,
): void {
  const parts = path.split(".");
  let cur: Record<string, unknown> = target;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]!;
    const existing = cur[key];
    cur[key] =
      existing != null && typeof existing === "object"
        ? Array.isArray(existing)
          ? [...existing]
          : { ...(existing as Record<string, unknown>) }
        : {};
    cur = cur[key] as Record<string, unknown>;
  }
  cur[parts[parts.length - 1]!] = value;
}

function deleteByPath(target: Record<string, unknown>, path: string): void {
  const parts = path.split(".");
  let cur: Record<string, unknown> = target;
  for (let i = 0; i < parts.length - 1; i++) {
    const key = parts[i]!;
    const existing = cur[key];
    if (existing == null || typeof existing !== "object") return;
    cur[key] = Array.isArray(existing)
      ? [...existing]
      : { ...(existing as Record<string, unknown>) };
    cur = cur[key] as Record<string, unknown>;
  }
  delete cur[parts[parts.length - 1]!];
}

function applyFieldTransforms<TFormData>(
  rawValue: TFormData,
  registry: Map<string, FieldTransformEntry>,
): Record<string, unknown> {
  if (rawValue == null || typeof rawValue !== "object") {
    return rawValue as unknown as Record<string, unknown>;
  }
  const cloned: Record<string, unknown> = {
    ...(rawValue as Record<string, unknown>),
  };

  for (const [name, entry] of registry.entries()) {
    const currentVal = getByPath(rawValue, name);
    if (entry.transformTo) {
      deleteByPath(cloned, name);
      const expanded = entry.transformTo(currentVal);
      if (expanded && typeof expanded === "object") {
        Object.assign(cloned, expanded);
      }
    } else if (entry.transform) {
      setByPath(cloned, name, entry.transform(currentVal));
    }
  }

  return cloned;
}

/**
 * 校验失败时自动定位首个非法字段：平滑滚动至视口中央并聚焦内部首个可交互控件。
 * 遵循 `prefers-reduced-motion: reduce` 无障碍偏好。
 */
function scrollToFirstInvalidField(formEl: HTMLFormElement | null): void {
  if (typeof window === "undefined" || !formEl) return;

  window.requestAnimationFrame(() => {
    const invalidNode =
      formEl.querySelector<HTMLElement>("[data-form-field][data-invalid]") ??
      formEl.querySelector<HTMLElement>('[aria-invalid="true"]') ??
      formEl.querySelector<HTMLElement>("[data-invalid]");

    if (!invalidNode) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    invalidNode.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });

    const focusTarget = invalidNode.matches(
      'input, textarea, select, button, [contenteditable="true"]',
    )
      ? invalidNode
      : invalidNode.querySelector<HTMLElement>(
          'input:not([type="hidden"]):not(:disabled), textarea:not(:disabled), select:not(:disabled), button:not(:disabled), [contenteditable="true"], [tabindex]:not([tabindex="-1"])',
        );

    focusTarget?.focus({ preventScroll: true });
  });
}

/** 通用字段级校验器配置（兼容同步函数、异步函数与 Standard Schema v1，如 Zod / Valibot / ArkType） */
export interface BoundFieldValidators {
  onMount?: any;
  onChange?: any;
  onChangeAsync?: any;
  onChangeAsyncDebounceMs?: number;
  onBlur?: any;
  onBlurAsync?: any;
  onBlurAsyncDebounceMs?: number;
  onSubmit?: any;
  onSubmitAsync?: any;
  onDynamic?: any;
  onDynamicAsync?: any;
  onDynamicAsyncDebounceMs?: number;
}

/** 快捷字段组件公共属性（带 `DeepKeys<TFormData>` 强类型字段路径补全） */
export type BoundFieldProps<TFormData, TProps> = TProps & {
  /** 强类型字段路径（自动推导嵌套对象路径） */
  name: DeepKeys<TFormData>;
  /** 字段级校验规则（同步/异步函数或 Standard Schema v1） */
  validators?: BoundFieldValidators;
  /** 异步校验防抖毫秒数 */
  asyncDebounceMs?: number;
};

/** 绑定到 `form` 实例上的全部 17 个直写型字段组件集合 */
export interface LecFormShortcuts<TFormData> {
  Text: ComponentType<BoundFieldProps<TFormData, TextFieldProps>>;
  Textarea: ComponentType<BoundFieldProps<TFormData, TextareaFieldProps>>;
  Password: ComponentType<BoundFieldProps<TFormData, PasswordFieldProps>>;
  Number: ComponentType<BoundFieldProps<TFormData, NumberFieldProps>>;
  Select: <T extends string = string>(
    props: BoundFieldProps<TFormData, SelectFieldProps<T>>,
  ) => React.JSX.Element;
  Combobox: ComponentType<BoundFieldProps<TFormData, ComboboxFieldProps>>;
  Radio: <T extends string = string>(
    props: BoundFieldProps<TFormData, RadioFieldProps<T>>,
  ) => React.JSX.Element;
  Checkbox: ComponentType<BoundFieldProps<TFormData, CheckboxFieldProps>>;
  CheckboxGroup: <T extends string = string>(
    props: BoundFieldProps<TFormData, CheckboxGroupFieldProps<T>>,
  ) => React.JSX.Element;
  Switch: ComponentType<BoundFieldProps<TFormData, SwitchFieldProps>>;
  SegmentedControl: <T extends string = string>(
    props: BoundFieldProps<TFormData, SegmentedControlFieldProps<T>>,
  ) => React.JSX.Element;
  Stepper: ComponentType<BoundFieldProps<TFormData, StepperFieldProps>>;
  Slider: ComponentType<BoundFieldProps<TFormData, SliderFieldProps>>;
  DatePicker: ComponentType<BoundFieldProps<TFormData, DatePickerFieldProps>>;
  DateRangePicker: ComponentType<
    BoundFieldProps<TFormData, DateRangePickerFieldProps>
  >;
  FileInput: ComponentType<BoundFieldProps<TFormData, FileInputFieldProps>>;
  Mention: ComponentType<BoundFieldProps<TFormData, MentionFieldProps>>;
}

export interface UseFormSubmitPayload<TSubmitData, TFormData> {
  /** 经过字段级 `transform`/`transformTo` 与表单级 `transformValues` 转换后的提交数据 */
  value: TSubmitData;
  /** 未经出参转换的原始表单值 */
  rawValue: TFormData;
  /** 底层 TanStack Form API 实例 */
  formApi: any;
}

export type UseFormOptions<
  TFormData,
  TSubmitData = TFormData,
  TOnMount extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnChange extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnChangeAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnBlur extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnBlurAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnSubmit extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnSubmitAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnDynamic extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnDynamicAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnServer extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
> = Omit<
  FormOptions<
    TFormData,
    TOnMount,
    TOnChange,
    TOnChangeAsync,
    TOnBlur,
    TOnBlurAsync,
    TOnSubmit,
    TOnSubmitAsync,
    TOnDynamic,
    TOnDynamicAsync,
    TOnServer,
    never
  >,
  "onSubmit"
> & {
  /** 入参数据转换：对 `defaultValues` 进行一次初始化转换（如后端时间字段转为区间数组） */
  convertValues?: (initialValues: TFormData) => TFormData;
  /** 出参数据转换：在字段级 `transform` 执行完成后，对整个提交对象做最终整形 */
  transformValues?: (values: Record<string, unknown>) => TSubmitData;
  /** 校验失败时是否自动平滑滚动并聚焦首个出错字段，默认 `true` */
  scrollToFirstError?: boolean;
  /** 校验通过后的提交回调（支持异步 Promise，自动驱动 `<form.SubmitButton>` 防连点） */
  onSubmit?: (
    payload: UseFormSubmitPayload<TSubmitData, TFormData>,
  ) => void | Promise<void>;
};

function makeFieldShortcut<TProps extends Record<string, any>>(
  appForm: any,
  componentKey: keyof typeof formFieldComponents,
) {
  function BoundField({
    name,
    validators,
    asyncDebounceMs,
    ...componentProps
  }: {
    name: string;
    validators?: BoundFieldValidators;
    asyncDebounceMs?: number;
  } & TProps) {
    return (
      <appForm.AppField
        name={name}
        validators={validators}
        asyncDebounceMs={asyncDebounceMs}
      >
        {(field: Record<string, ComponentType<any>>) => {
          const Comp = field[componentKey];
          if (!Comp) return null;
          return <Comp {...componentProps} />;
        }}
      </appForm.AppField>
    );
  }
  BoundField.displayName = `Form.${String(componentKey)}`;
  return BoundField;
}

/**
 * `@lec-space/ui/form` 核心 Hook（基于 `@tanstack/react-form` 无头驱动 + 全自研组件预绑定）。
 *
 * 开箱具备：
 * - 完整 TypeScript 嵌套字段路径推导（`<form.Text name="..." />` 直接智能补全）
 * - 原生 Standard Schema v1 校验（直接传入 Zod / Valibot / ArkType，零额外适配器）
 * - 入参 `convertValues` / 字段级 `convertValue` + 出参 `transform` / `transformTo` / `transformValues`
 * - 提交校验失败自动平滑滚动并聚焦首个报错字段
 * - 异步提交期间自动防连点（配合 `<form.SubmitButton />`）
 */
export function useForm<
  TFormData,
  TSubmitData = TFormData,
  TOnMount extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnChange extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnChangeAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnBlur extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnBlurAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnSubmit extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnSubmitAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnDynamic extends undefined | FormValidateOrFn<TFormData> = undefined,
  TOnDynamicAsync extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
  TOnServer extends undefined | FormAsyncValidateOrFn<TFormData> = undefined,
>(
  options: UseFormOptions<
    TFormData,
    TSubmitData,
    TOnMount,
    TOnChange,
    TOnChangeAsync,
    TOnBlur,
    TOnBlurAsync,
    TOnSubmit,
    TOnSubmitAsync,
    TOnDynamic,
    TOnDynamicAsync,
    TOnServer
  >,
) {
  const {
    defaultValues,
    convertValues,
    transformValues,
    scrollToFirstError = true,
    onSubmit,
    onSubmitInvalid,
    ...restOptions
  } = options;

  const formElRef = useRef<HTMLFormElement | null>(null);
  const transformRegistryRef = useRef<Map<string, FieldTransformEntry>>(
    new Map(),
  );

  // 用 ref 持有最新回调，避免因内联函数变化导致底层表单实例重复配置
  const callbacksRef = useRef({
    onSubmit,
    onSubmitInvalid,
    transformValues,
    scrollToFirstError,
  });
  callbacksRef.current = {
    onSubmit,
    onSubmitInvalid,
    transformValues,
    scrollToFirstError,
  };

  const resolvedDefaultValues = useMemo(() => {
    if (defaultValues !== undefined && convertValues) {
      return convertValues(defaultValues);
    }
    return defaultValues;
    // 仅在初始挂载时应用默认转换，避免外部内联对象引用抖动
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const appForm = useAppForm({
    ...restOptions,
    defaultValues: resolvedDefaultValues,
    onSubmit: async ({ value, formApi }) => {
      const {
        onSubmit: submitFn,
        transformValues: transformAll,
      } = callbacksRef.current;
      if (!submitFn) return;

      const afterFieldTransforms =
        transformRegistryRef.current.size > 0
          ? applyFieldTransforms(value, transformRegistryRef.current)
          : (value as unknown as Record<string, unknown>);

      const finalValue = (
        transformAll ? transformAll(afterFieldTransforms) : afterFieldTransforms
      ) as TSubmitData;

      await submitFn({
        value: finalValue,
        rawValue: value,
        formApi,
      });
    },
    onSubmitInvalid: (props) => {
      if (callbacksRef.current.scrollToFirstError) {
        scrollToFirstInvalidField(formElRef.current);
      }
      callbacksRef.current.onSubmitInvalid?.(props);
    },
  });

  const registerTransform = useCallback(
    (name: string, entry: FieldTransformEntry) => {
      transformRegistryRef.current.set(name, entry);
    },
    [],
  );

  const unregisterTransform = useCallback((name: string) => {
    transformRegistryRef.current.delete(name);
  }, []);

  const setFormElement = useCallback((el: HTMLFormElement | null) => {
    formElRef.current = el;
  }, []);

  // 仅基于 appForm 稳定创建快捷字段组件，防止表单重渲染时卸载重建输入框
  const enhancedForm = useMemo(() => {
    const internals: FormInternals = {
      setFormElement,
      registerTransform,
      unregisterTransform,
    };

    const shortcuts: LecFormShortcuts<TFormData> = {
      Text: makeFieldShortcut<TextFieldProps>(appForm, "TextField"),
      Textarea: makeFieldShortcut<TextareaFieldProps>(appForm, "TextareaField"),
      Password: makeFieldShortcut<PasswordFieldProps>(appForm, "PasswordField"),
      Number: makeFieldShortcut<NumberFieldProps>(appForm, "NumberField"),
      Select: makeFieldShortcut<SelectFieldProps<any>>(
        appForm,
        "SelectField",
      ) as LecFormShortcuts<TFormData>["Select"],
      Combobox: makeFieldShortcut<ComboboxFieldProps>(appForm, "ComboboxField"),
      Radio: makeFieldShortcut<RadioFieldProps<any>>(
        appForm,
        "RadioField",
      ) as LecFormShortcuts<TFormData>["Radio"],
      Checkbox: makeFieldShortcut<CheckboxFieldProps>(appForm, "CheckboxField"),
      CheckboxGroup: makeFieldShortcut<CheckboxGroupFieldProps<any>>(
        appForm,
        "CheckboxGroupField",
      ) as LecFormShortcuts<TFormData>["CheckboxGroup"],
      Switch: makeFieldShortcut<SwitchFieldProps>(appForm, "SwitchField"),
      SegmentedControl: makeFieldShortcut<SegmentedControlFieldProps<any>>(
        appForm,
        "SegmentedControlField",
      ) as LecFormShortcuts<TFormData>["SegmentedControl"],
      Stepper: makeFieldShortcut<StepperFieldProps>(appForm, "StepperField"),
      Slider: makeFieldShortcut<SliderFieldProps>(appForm, "SliderField"),
      DatePicker: makeFieldShortcut<DatePickerFieldProps>(
        appForm,
        "DatePickerField",
      ),
      DateRangePicker: makeFieldShortcut<DateRangePickerFieldProps>(
        appForm,
        "DateRangePickerField",
      ),
      FileInput: makeFieldShortcut<FileInputFieldProps>(
        appForm,
        "FileInputField",
      ),
      Mention: makeFieldShortcut<MentionFieldProps>(appForm, "MentionField"),
    };

    return Object.assign(appForm, shortcuts, {
      [FORM_INTERNALS]: internals,
    });
  }, [appForm, registerTransform, unregisterTransform, setFormElement]);

  return enhancedForm;
}

/** 任意 `useForm()` 返回的表单实例类型 */
export type AnyLecForm = ReturnType<typeof useForm<any, any>>;
