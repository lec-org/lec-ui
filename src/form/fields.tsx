"use client";

import {
  Slider as SdkSlider,
  SliderControl as SdkSliderControl,
  SliderIndicator as SdkSliderIndicator,
  SliderThumb as SdkSliderThumb,
  SliderTrack as SdkSliderTrack,
} from "@ui-sdk/react/slider";
import { useEffect, type ReactNode } from "react";
import { GlassButton, type GlassButtonProps } from "../glass/button";
import { GlassCheckbox } from "../glass/checkbox";
import { GlassCombobox } from "../glass/combobox";
import { GlassMentionInput } from "../glass/mention";
import { GlassSelect } from "../glass/select";
import { GlassSlider } from "../glass/slider";
import { GlassSwitch } from "../glass/switch";
import { GlassTabs } from "../glass/tabs";
import { Button, type ButtonProps } from "../primitives/button";
import {
  Checkbox,
  CheckboxGroup,
  type CheckboxGroupOption,
} from "../primitives/checkbox";
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxList,
  ComboboxTrigger,
} from "../primitives/combobox";
import {
  DatePicker,
  DateRangePicker,
  type DatePickerPresetItem,
  type DatePickerProps,
  type DateRangePickerProps,
  type DateRangeValue,
} from "../primitives/date-picker";
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "../primitives/field";
import {
  FileInput,
  formatFileSize,
  type FileInputProps,
  type FileRejection,
} from "../primitives/file-input";
import {
  Input,
  InputAddon,
  InputClear,
  InputGroup,
  Textarea,
} from "../primitives/input";
import {
  MentionInput,
  toLabel,
  type MentionOption,
  type MentionTriggerConfig,
  type TokenInputValue,
} from "../primitives/mention";
import { NumberInput } from "../primitives/number-input";
import { PasswordInput } from "../primitives/password-input";
import { RadioGroup, RadioItem } from "../primitives/radio";
import {
  SegmentedControl,
  type SegmentedOption,
} from "../primitives/segmented-control";
import { Select, type SelectOption } from "../primitives/select";
import { Stepper, type StepperVariant } from "../primitives/stepper";
import { Switch } from "../primitives/switch";
import { cx } from "../utils/cx";
import {
  extractErrorMessage,
  useFieldContext,
  useFormContext,
  useFormLayout,
} from "./context";
import styles from "./form.module.scss";
import type {
  BaseFormFieldProps,
  FormColSpan,
  FormOption,
} from "./types";

function getColSpanClass(colSpan?: FormColSpan): string | undefined {
  switch (colSpan) {
    case 1:
      return styles.colSpan1;
    case 2:
      return styles.colSpan2;
    case 3:
      return styles.colSpan3;
    case 4:
      return styles.colSpan4;
    case "full":
      return styles.colSpanFull;
    default:
      return undefined;
  }
}

interface FormFieldShellInternalProps<TValue> extends BaseFormFieldProps<TValue> {
  /** 是否在只读态启用等宽数字 */
  tabularReadOnly?: boolean;
  /** 是否跳过外层 FieldLabel（例如垂直布局下独立 Checkbox 将 label 放在勾选框右侧） */
  hideLabel?: boolean;
  /** 默认只读态格式化函数 */
  formatReadOnly?: (value: TValue) => ReactNode;
  /** 控件渲染器 */
  children: (ctx: {
    value: TValue;
    onChange: (next: TValue) => void;
    onBlur: () => void;
    invalid: boolean;
    disabled: boolean;
    size: "sm" | "md" | "lg";
    appearance: "solid" | "glass";
    name: string;
  }) => ReactNode;
}

/**
 * 表单字段统一外框：负责状态订阅、错误提取、标签/说明排版、网格跨列、
 * 只读详情态渲染，以及 `convertValue`（入参）与 `transform` / `transformTo`（出参）注册。
 */
export function FormFieldShell<TValue>({
  label,
  description,
  required = false,
  disabled: fieldDisabled,
  readOnly: fieldReadOnly,
  renderReadOnly,
  emptyText = "—",
  appearance: fieldAppearance,
  size: fieldSize,
  colSpan,
  convertValue,
  transform,
  transformTo,
  hidden = false,
  tabularReadOnly = false,
  hideLabel = false,
  formatReadOnly,
  className,
  children,
}: FormFieldShellInternalProps<TValue>) {
  const field = useFieldContext<TValue>();
  const layoutCtx = useFormLayout();

  // 注册字段级提交出参转换器（组件卸载时自动清理）
  useEffect(() => {
    if (!transform && !transformTo) return;
    layoutCtx.registerTransform(field.name, { transform, transformTo });
    return () => {
      layoutCtx.unregisterTransform(field.name);
    };
  }, [field.name, transform, transformTo, layoutCtx]);

  if (hidden) return null;

  const isReadOnly = fieldReadOnly ?? layoutCtx.readOnly;
  const isDisabled = fieldDisabled ?? layoutCtx.disabled;
  const appearance = fieldAppearance ?? layoutCtx.appearance;
  const size = fieldSize ?? layoutCtx.size;
  const isHorizontal = layoutCtx.layout === "horizontal";

  const rawValue = field.state.value;
  const value = convertValue ? convertValue(rawValue) : rawValue;

  const showErrors =
    field.state.meta.isTouched || field.form.state.submissionAttempts > 0;
  const errorMessage = showErrors
    ? extractErrorMessage(field.state.meta.errors)
    : null;
  const isInvalid = Boolean(errorMessage) && !isReadOnly;

  const renderReadOnlyContent = () => {
    if (renderReadOnly) {
      const custom = renderReadOnly(value);
      return custom == null || custom === "" ? (
        <span className={styles.readOnlyEmpty}>{emptyText}</span>
      ) : (
        custom
      );
    }
    if (formatReadOnly) {
      const formatted = formatReadOnly(value);
      return formatted == null || formatted === "" ? (
        <span className={styles.readOnlyEmpty}>{emptyText}</span>
      ) : (
        formatted
      );
    }
    if (value == null || value === "") {
      return <span className={styles.readOnlyEmpty}>{emptyText}</span>;
    }
    return String(value);
  };

  return (
    <div
      data-form-field={field.name}
      data-invalid={isInvalid ? "" : undefined}
      className={cx(styles.fieldItem, getColSpanClass(colSpan), className)}
    >
      <Field
        name={field.name}
        disabled={isDisabled}
        invalid={isInvalid}
        className={cx(
          styles.fieldShell,
          isHorizontal && styles.fieldHorizontal,
        )}
      >
        {label != null && !hideLabel && (
          <div className={styles.labelSlot}>
            <FieldLabel required={required && !isReadOnly}>{label}</FieldLabel>
          </div>
        )}

        <div className={styles.controlSlot}>
          {isReadOnly ? (
            <div
              className={cx(
                styles.readOnlyValue,
                tabularReadOnly && styles.readOnlyTabular,
              )}
            >
              {renderReadOnlyContent()}
            </div>
          ) : (
            children({
              value,
              onChange: (next) => field.handleChange(next),
              onBlur: () => field.handleBlur(),
              invalid: isInvalid,
              disabled: isDisabled,
              size,
              appearance,
              name: field.name,
            })
          )}
        </div>

        {(description != null || errorMessage != null) && (
          <div className={styles.metaSlot}>
            {errorMessage != null && !isReadOnly ? (
              <p className={styles.errorText} role="alert" aria-live="polite">
                {errorMessage}
              </p>
            ) : (
              description != null && (
                <FieldDescription>{description}</FieldDescription>
              )
            )}
          </div>
        )}
      </Field>
    </div>
  );
}

/* ============================================================================
 * 1. TextField — 单行文本输入
 * ========================================================================== */

export interface TextFieldProps extends BaseFormFieldProps<string> {
  /** 占位提示 */
  placeholder?: string;
  /** 原生输入类型，如 text / email / url / tel */
  type?: "text" | "email" | "url" | "tel" | "search";
  /** 前置装饰（图标或文本，如 https://） */
  prefix?: ReactNode;
  /** 后置装饰（单位或后缀） */
  suffix?: ReactNode;
  /** 是否展示一键清空按钮 */
  clearable?: boolean;
  maxLength?: number;
  autoComplete?: string;
}

export function TextField({
  placeholder,
  type = "text",
  prefix,
  suffix,
  clearable = false,
  maxLength,
  autoComplete,
  ...shell
}: TextFieldProps) {
  return (
    <FormFieldShell<string> {...shell}>
      {({ value, onChange, onBlur, invalid, disabled, size, name }) => {
        const strVal = value ?? "";
        if (prefix != null || suffix != null || clearable) {
          return (
            <InputGroup size={size}>
              {prefix != null && <InputAddon>{prefix}</InputAddon>}
              <Input
                name={name}
                type={type}
                size={size}
                value={strVal}
                onValueChange={(next) => onChange(next)}
                onBlur={onBlur}
                placeholder={placeholder}
                disabled={disabled}
                invalid={invalid}
                maxLength={maxLength}
                autoComplete={autoComplete}
              />
              {clearable && !disabled && <InputClear />}
              {suffix != null && <InputAddon>{suffix}</InputAddon>}
            </InputGroup>
          );
        }
        return (
          <Input
            name={name}
            type={type}
            size={size}
            value={strVal}
            onValueChange={(next) => onChange(next)}
            onBlur={onBlur}
            placeholder={placeholder}
            disabled={disabled}
            invalid={invalid}
            maxLength={maxLength}
            autoComplete={autoComplete}
          />
        );
      }}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 2. TextareaField — 多行文本域
 * ========================================================================== */

export interface TextareaFieldProps extends BaseFormFieldProps<string> {
  placeholder?: string;
  rows?: number;
  autoResize?: boolean;
  maxLength?: number;
}

export function TextareaField({
  placeholder,
  rows = 3,
  autoResize = true,
  maxLength,
  ...shell
}: TextareaFieldProps) {
  return (
    <FormFieldShell<string> {...shell}>
      {({ value, onChange, onBlur, invalid, disabled, size, name }) => (
        <Textarea
          name={name}
          size={size}
          rows={rows}
          autoResize={autoResize}
          value={value ?? ""}
          onValueChange={(next) => onChange(next)}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          invalid={invalid}
          maxLength={maxLength}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 3. PasswordField — 密码输入框
 * ========================================================================== */

export interface PasswordFieldProps extends BaseFormFieldProps<string> {
  placeholder?: string;
  showToggle?: boolean;
  autoComplete?: string;
}

export function PasswordField({
  placeholder = "请输入密码",
  showToggle = true,
  autoComplete = "current-password",
  ...shell
}: PasswordFieldProps) {
  return (
    <FormFieldShell<string>
      {...shell}
      formatReadOnly={(val) => (val ? "••••••••" : null)}
    >
      {({ value, onChange, onBlur, invalid, disabled, size, name }) => (
        <PasswordInput
          name={name}
          size={size}
          value={value ?? ""}
          onValueChange={(next) => onChange(next)}
          onBlur={onBlur}
          placeholder={placeholder}
          showToggle={showToggle}
          disabled={disabled}
          invalid={invalid}
          autoComplete={autoComplete}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 4. NumberField — 数值输入框
 * ========================================================================== */

export interface NumberFieldProps extends BaseFormFieldProps<number | null> {
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  format?: Intl.NumberFormatOptions;
  locale?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  showStepper?: boolean;
}

export function NumberField({
  placeholder,
  min,
  max,
  step = 1,
  format,
  locale,
  prefix,
  suffix,
  showStepper = true,
  ...shell
}: NumberFieldProps) {
  return (
    <FormFieldShell<number | null>
      {...shell}
      tabularReadOnly
      formatReadOnly={(val) => {
        if (val == null || Number.isNaN(val)) return null;
        const formatted = format
          ? new Intl.NumberFormat(locale ?? "zh-CN", format).format(val)
          : String(val);
        return (
          <>
            {prefix}
            {formatted}
            {suffix}
          </>
        );
      }}
    >
      {({ value, onChange, onBlur, invalid, disabled, size, name }) => (
        <NumberInput
          name={name}
          size={size}
          fullWidth
          value={value ?? null}
          onValueChange={(next) => onChange(next)}
          onValueCommit={() => onBlur()}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          format={format}
          locale={locale}
          prefix={prefix}
          suffix={suffix}
          showStepper={showStepper}
          disabled={disabled}
          invalid={invalid}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 5. SelectField — 下拉单选（自动适配 solid / glass）
 * ========================================================================== */

export interface SelectFieldProps<T extends string = string>
  extends BaseFormFieldProps<T | null> {
  options: readonly SelectOption<T>[];
  placeholder?: string;
  renderEnd?: (option: SelectOption<T>) => ReactNode;
}

export function SelectField<T extends string = string>({
  options,
  placeholder = "请选择…",
  renderEnd,
  ...shell
}: SelectFieldProps<T>) {
  return (
    <FormFieldShell<T | null>
      {...shell}
      formatReadOnly={(val) => {
        if (val == null || val === "") return null;
        return options.find((opt) => opt.value === val)?.label ?? val;
      }}
    >
      {({ value, onChange, onBlur, invalid, disabled, size, appearance, name }) =>
        appearance === "glass" ? (
          <GlassSelect
            name={name}
            options={options}
            value={value ?? null}
            onValueChange={(next) => {
              onChange((next as T | null) ?? null);
              onBlur();
            }}
            placeholder={placeholder}
            disabled={disabled}
          />
        ) : (
          <Select<T>
            name={name}
            size={size}
            fullWidth
            options={options}
            value={value ?? null}
            onValueChange={(next) => {
              onChange(next);
              onBlur();
            }}
            placeholder={placeholder}
            disabled={disabled}
            invalid={invalid}
            renderEnd={renderEnd}
          />
        )
      }
    </FormFieldShell>
  );
}

/* ============================================================================
 * 6. ComboboxField — 可搜索下拉单选（自动适配 solid / glass）
 * ========================================================================== */

export interface ComboboxFieldProps extends BaseFormFieldProps<string | null> {
  options: readonly FormOption<string>[];
  placeholder?: string;
  emptyText?: ReactNode;
  clearable?: boolean;
}

export function ComboboxField({
  options,
  placeholder = "搜索并选择…",
  emptyText = "未找到匹配选项",
  clearable = true,
  ...shell
}: ComboboxFieldProps) {
  return (
    <FormFieldShell<string | null>
      {...shell}
      formatReadOnly={(val) => {
        if (val == null || val === "") return null;
        return options.find((opt) => opt.value === val)?.label ?? val;
      }}
    >
      {({ value, onChange, onBlur, invalid, disabled, size, appearance, name }) =>
        appearance === "glass" ? (
          <GlassCombobox
            name={name}
            size={size === "sm" ? "sm" : "md"}
            options={options}
            value={value ?? null}
            onValueChange={(next) => {
              onChange(next);
              onBlur();
            }}
            placeholder={placeholder}
            emptyText={emptyText}
            disabled={disabled}
          />
        ) : (
          <Combobox<string, false>
            name={name}
            items={options.map((opt) => ({
              value: opt.value,
              label: opt.label,
              disabled: opt.disabled,
            }))}
            value={value ?? null}
            onValueChange={(next) => {
              onChange(next ?? null);
              onBlur();
            }}
            disabled={disabled}
          >
            <ComboboxControl size={size}>
              <ComboboxInput
                placeholder={placeholder}
                aria-invalid={invalid || undefined}
                onBlur={onBlur}
              />
              {clearable && !disabled && <ComboboxClear />}
              <ComboboxTrigger />
            </ComboboxControl>
            <ComboboxContent>
              <ComboboxList>
                {options.map((opt) => (
                  <ComboboxItem
                    key={opt.value}
                    value={opt.value}
                    label={opt.label}
                    disabled={opt.disabled}
                  >
                    <ComboboxItemText>{opt.label}</ComboboxItemText>
                    <ComboboxItemIndicator />
                  </ComboboxItem>
                ))}
              </ComboboxList>
              <ComboboxEmpty>{emptyText}</ComboboxEmpty>
            </ComboboxContent>
          </Combobox>
        )
      }
    </FormFieldShell>
  );
}

/* ============================================================================
 * 7. RadioField — 单选按钮组
 * ========================================================================== */

export interface RadioFieldProps<T extends string = string>
  extends BaseFormFieldProps<T> {
  options: readonly FormOption<T>[];
  orientation?: "vertical" | "horizontal";
}

export function RadioField<T extends string = string>({
  options,
  orientation = "horizontal",
  ...shell
}: RadioFieldProps<T>) {
  return (
    <FormFieldShell<T>
      {...shell}
      formatReadOnly={(val) => {
        if (val == null || val === "") return null;
        return options.find((opt) => opt.value === val)?.label ?? val;
      }}
    >
      {({ value, onChange, onBlur, disabled, name }) => (
        <RadioGroup<T>
          name={name}
          orientation={orientation}
          value={value}
          onValueChange={(next) => {
            onChange(next as T);
            onBlur();
          }}
          disabled={disabled}
        >
          {options.map((opt) => (
            <RadioItem
              key={opt.value}
              value={opt.value}
              label={opt.label}
              description={opt.description}
              disabled={opt.disabled}
            />
          ))}
        </RadioGroup>
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 8. CheckboxField — 单个布尔复选框（自动适配 solid / glass）
 * ========================================================================== */

export interface CheckboxFieldProps extends BaseFormFieldProps<boolean> {
  /** 复选框右侧行内文案（未传且处于垂直布局时自动复用 label） */
  checkboxLabel?: ReactNode;
  /** 复选框下方补充说明 */
  checkboxDescription?: ReactNode;
  shape?: "rounded" | "circle";
  /** 只读态开启时展示文案，默认 "是" */
  checkedText?: ReactNode;
  /** 只读态关闭时展示文案，默认 "否" */
  uncheckedText?: ReactNode;
}

export function CheckboxField({
  checkboxLabel,
  checkboxDescription,
  shape = "rounded",
  checkedText = "是",
  uncheckedText = "否",
  label,
  ...shell
}: CheckboxFieldProps) {
  const layoutCtx = useFormLayout();
  const useInlineOnly =
    checkboxLabel == null && label != null && layoutCtx.layout !== "horizontal";
  const boxText = checkboxLabel ?? (useInlineOnly ? label : undefined);

  return (
    <FormFieldShell<boolean>
      {...shell}
      label={label}
      hideLabel={useInlineOnly}
      formatReadOnly={(val) => (val ? checkedText : uncheckedText)}
    >
      {({ value, onChange, onBlur, invalid, disabled, size, appearance, name }) => (
        <div className={styles.inlineControlRow}>
          {appearance === "glass" ? (
            <GlassCheckbox
              name={name}
              size={size}
              shape={shape}
              checked={Boolean(value)}
              onCheckedChange={(next) => {
                onChange(next);
                onBlur();
              }}
              label={boxText}
              description={checkboxDescription}
              disabled={disabled}
            />
          ) : (
            <Checkbox
              name={name}
              size={size === "sm" ? "sm" : "md"}
              checked={Boolean(value)}
              onCheckedChange={(next) => {
                onChange(next === true);
                onBlur();
              }}
              label={boxText}
              description={checkboxDescription}
              disabled={disabled}
              invalid={invalid}
            />
          )}
        </div>
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 9. CheckboxGroupField — 多选复选框组
 * ========================================================================== */

export interface CheckboxGroupFieldProps<T extends string = string>
  extends BaseFormFieldProps<T[]> {
  options: readonly CheckboxGroupOption<T>[];
  orientation?: "vertical" | "horizontal";
}

export function CheckboxGroupField<T extends string = string>({
  options,
  orientation = "horizontal",
  ...shell
}: CheckboxGroupFieldProps<T>) {
  return (
    <FormFieldShell<T[]>
      {...shell}
      formatReadOnly={(val) => {
        if (!Array.isArray(val) || val.length === 0) return null;
        return val.map((item) => {
          const text = options.find((opt) => opt.value === item)?.label ?? item;
          return (
            <span key={item} className={styles.readOnlyChip}>
              {text}
            </span>
          );
        });
      }}
    >
      {({ value, onChange, onBlur, disabled, size, name }) => (
        <CheckboxGroup<T>
          name={name}
          size={size === "sm" ? "sm" : "md"}
          orientation={orientation}
          options={options}
          value={Array.isArray(value) ? value : []}
          onValueChange={(next) => {
            onChange(next);
            onBlur();
          }}
          disabled={disabled}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 10. SwitchField — 布尔开关（自动适配 solid / glass）
 * ========================================================================== */

export interface SwitchFieldProps extends BaseFormFieldProps<boolean> {
  /** 开关旁辅助文案 */
  switchLabel?: ReactNode;
  switchDescription?: ReactNode;
  labelSide?: "left" | "right";
  /** 只读态开启文案，默认 "已开启" */
  checkedText?: ReactNode;
  /** 只读态关闭文案，默认 "未开启" */
  uncheckedText?: ReactNode;
}

export function SwitchField({
  switchLabel,
  switchDescription,
  labelSide = "right",
  checkedText = "已开启",
  uncheckedText = "未开启",
  ...shell
}: SwitchFieldProps) {
  return (
    <FormFieldShell<boolean>
      {...shell}
      formatReadOnly={(val) => (val ? checkedText : uncheckedText)}
    >
      {({ value, onChange, onBlur, invalid, disabled, size, appearance, name }) => (
        <div className={styles.inlineControlRow}>
          {appearance === "glass" ? (
            <GlassSwitch
              name={name}
              size={size}
              labelSide={labelSide}
              checked={Boolean(value)}
              onCheckedChange={(next) => {
                onChange(next);
                onBlur();
              }}
              label={switchLabel}
              description={switchDescription}
              disabled={disabled}
            />
          ) : (
            <Switch
              name={name}
              size={size === "sm" ? "sm" : "md"}
              labelSide={labelSide}
              checked={Boolean(value)}
              onCheckedChange={(next) => {
                onChange(next);
                onBlur();
              }}
              label={switchLabel}
              description={switchDescription}
              disabled={disabled}
              invalid={invalid}
            />
          )}
        </div>
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 11. SegmentedControlField — 分段控制器（自动适配 solid / glass）
 * ========================================================================== */

export interface SegmentedControlFieldProps<T extends string = string>
  extends BaseFormFieldProps<T> {
  options: readonly SegmentedOption<T>[];
  shape?: "rounded" | "pill";
  fullWidth?: boolean;
}

export function SegmentedControlField<T extends string = string>({
  options,
  shape = "rounded",
  fullWidth = false,
  ...shell
}: SegmentedControlFieldProps<T>) {
  return (
    <FormFieldShell<T>
      {...shell}
      formatReadOnly={(val) => {
        if (val == null || val === "") return null;
        return options.find((opt) => opt.value === val)?.label ?? val;
      }}
    >
      {({ value, onChange, onBlur, disabled, size, appearance, name }) =>
        appearance === "glass" ? (
          <GlassTabs<T>
            name={name}
            size={size}
            aria-label={typeof shell.label === "string" ? shell.label : name}
            options={options}
            value={value ?? null}
            onValueChange={(next) => {
              onChange(next);
              onBlur();
            }}
            disabled={disabled}
          />
        ) : (
          <SegmentedControl<T>
            size={size}
            shape={shape}
            fullWidth={fullWidth}
            aria-label={typeof shell.label === "string" ? shell.label : name}
            options={options}
            value={value}
            onValueChange={(next) => {
              onChange(next);
              onBlur();
            }}
          />
        )
      }
    </FormFieldShell>
  );
}

/* ============================================================================
 * 12. StepperField — 数值步进器
 * ========================================================================== */

export interface StepperFieldProps extends BaseFormFieldProps<number> {
  min?: number;
  max?: number;
  step?: number;
  variant?: StepperVariant;
}

export function StepperField({
  min,
  max,
  step = 1,
  variant = "inside",
  ...shell
}: StepperFieldProps) {
  return (
    <FormFieldShell<number> {...shell} tabularReadOnly>
      {({ value, onChange, onBlur, disabled, size, name }) => (
        <Stepper
          name={name}
          size={size}
          variant={variant}
          min={min}
          max={max}
          step={step}
          value={typeof value === "number" ? value : (min ?? 0)}
          onValueChange={(next) => {
            if (typeof next === "number" && !Number.isNaN(next)) {
              onChange(next);
            }
            onBlur();
          }}
          disabled={disabled}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 13. SliderField — 滑块（solid 零 WebGL / glass 液态透镜）
 * ========================================================================== */

export interface SliderFieldProps extends BaseFormFieldProps<number> {
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  /** 右侧数值读数后缀单位（如 `%`、`px`） */
  unit?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export function SliderField({
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  unit = "",
  startIcon,
  endIcon,
  ...shell
}: SliderFieldProps) {
  return (
    <FormFieldShell<number>
      {...shell}
      tabularReadOnly
      formatReadOnly={(val) =>
        typeof val === "number" ? `${val}${unit}` : null
      }
    >
      {({ value, onChange, onBlur, disabled, size, appearance, name }) => {
        const numericVal = typeof value === "number" ? value : min;
        if (appearance === "glass") {
          return (
            <GlassSlider
              name={name}
              size={size}
              min={min}
              max={max}
              step={step}
              value={numericVal}
              onValueChange={(next) => {
                onChange(next);
                onBlur();
              }}
              showValue={showValue}
              startIcon={startIcon}
              endIcon={endIcon}
              disabled={disabled}
            />
          );
        }
        return (
          <SdkSlider
            name={name}
            min={min}
            max={max}
            step={step}
            value={numericVal}
            onValueChange={(next) => {
              const v = Array.isArray(next) ? next[0] : next;
              if (typeof v === "number") onChange(v);
            }}
            onValueCommit={() => onBlur()}
            disabled={disabled}
            className={styles.solidSlider}
          >
            {startIcon}
            <SdkSliderControl className={styles.solidSliderControl}>
              <SdkSliderTrack className={styles.solidSliderTrack}>
                <SdkSliderIndicator className={styles.solidSliderIndicator} />
                <SdkSliderThumb
                  aria-label={
                    typeof shell.label === "string" ? shell.label : name
                  }
                  className={styles.solidSliderThumb}
                />
              </SdkSliderTrack>
            </SdkSliderControl>
            {endIcon}
            {showValue && (
              <span className={styles.solidSliderValue}>
                {numericVal}
                {unit}
              </span>
            )}
          </SdkSlider>
        );
      }}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 14. DatePickerField — 单日选择
 * ========================================================================== */

export interface DatePickerFieldProps
  extends BaseFormFieldProps<string | null>,
    Pick<
      DatePickerProps,
      | "placeholder"
      | "min"
      | "max"
      | "unavailable"
      | "locale"
      | "weekStartsOn"
      | "clearable"
    > {
  presets?: readonly DatePickerPresetItem<string>[];
}

export function DatePickerField({
  placeholder,
  min,
  max,
  unavailable,
  locale,
  weekStartsOn,
  clearable = true,
  presets,
  ...shell
}: DatePickerFieldProps) {
  return (
    <FormFieldShell<string | null> {...shell} tabularReadOnly>
      {({ value, onChange, onBlur, invalid, disabled, size, name }) => (
        <DatePicker
          name={name}
          size={size}
          value={value ?? null}
          onValueChange={(next) => {
            onChange(next);
            onBlur();
          }}
          placeholder={placeholder}
          min={min}
          max={max}
          unavailable={unavailable}
          locale={locale}
          weekStartsOn={weekStartsOn}
          clearable={clearable}
          presets={presets}
          disabled={disabled}
          invalid={invalid}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 15. DateRangePickerField — 日期区间选择
 * ========================================================================== */

export interface DateRangePickerFieldProps
  extends BaseFormFieldProps<DateRangeValue>,
    Pick<
      DateRangePickerProps,
      | "startPlaceholder"
      | "endPlaceholder"
      | "min"
      | "max"
      | "minDays"
      | "maxDays"
      | "unavailable"
      | "locale"
      | "weekStartsOn"
      | "months"
      | "clearable"
      | "presets"
    > {}

export function DateRangePickerField({
  startPlaceholder,
  endPlaceholder,
  min,
  max,
  minDays,
  maxDays,
  unavailable,
  locale,
  weekStartsOn,
  months = 2,
  clearable = true,
  presets,
  ...shell
}: DateRangePickerFieldProps) {
  return (
    <FormFieldShell<DateRangeValue>
      {...shell}
      tabularReadOnly
      formatReadOnly={(val) =>
        Array.isArray(val) && val.length === 2 ? `${val[0]} 至 ${val[1]}` : null
      }
    >
      {({ value, onChange, onBlur, invalid, disabled, size, name }) => (
        <DateRangePicker
          name={name}
          size={size}
          value={value ?? null}
          onValueChange={(next) => {
            onChange(next);
            onBlur();
          }}
          startPlaceholder={startPlaceholder}
          endPlaceholder={endPlaceholder}
          min={min}
          max={max}
          minDays={minDays}
          maxDays={maxDays}
          unavailable={unavailable}
          locale={locale}
          weekStartsOn={weekStartsOn}
          months={months}
          clearable={clearable}
          presets={presets}
          disabled={disabled}
          invalid={invalid}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 16. FileInputField — 附件上传
 * ========================================================================== */

export interface FileInputFieldProps
  extends BaseFormFieldProps<File[]>,
    Pick<
      FileInputProps,
      | "variant"
      | "accept"
      | "multiple"
      | "maxFiles"
      | "maxSize"
      | "minSize"
      | "title"
      | "hint"
      | "buttonText"
    > {
  onReject?: (rejected: FileRejection[]) => void;
}

export function FileInputField({
  variant = "dropzone",
  accept,
  multiple = false,
  maxFiles,
  maxSize,
  minSize,
  title,
  hint,
  buttonText,
  onReject,
  ...shell
}: FileInputFieldProps) {
  return (
    <FormFieldShell<File[]>
      {...shell}
      formatReadOnly={(files) => {
        if (!Array.isArray(files) || files.length === 0) return null;
        return files.map((file, idx) => (
          <span key={`${file.name}-${idx}`} className={styles.readOnlyChip}>
            {file.name}（{formatFileSize(file.size)}）
          </span>
        ));
      }}
    >
      {({ value, onChange, onBlur, invalid, disabled, name }) => (
        <FileInput
          name={name}
          variant={variant}
          accept={accept}
          multiple={multiple}
          maxFiles={maxFiles}
          maxSize={maxSize}
          minSize={minSize}
          title={title}
          hint={hint}
          buttonText={buttonText}
          value={Array.isArray(value) ? value : []}
          onValueChange={(files) => {
            onChange(files);
            onBlur();
          }}
          onReject={onReject}
          disabled={disabled}
          invalid={invalid}
        />
      )}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 17. MentionField — @提及 富文本输入（自动适配 solid / glass）
 * ========================================================================== */

export interface MentionFieldProps extends BaseFormFieldProps<TokenInputValue> {
  options?: readonly MentionOption[];
  triggers?: readonly MentionTriggerConfig[];
  trigger?: string;
  placeholder?: string;
  emptyText?: ReactNode;
  multiline?: boolean;
  removableTokens?: boolean;
}

export function MentionField({
  options,
  triggers,
  trigger = "@",
  placeholder,
  emptyText,
  multiline = true,
  removableTokens = false,
  ...shell
}: MentionFieldProps) {
  return (
    <FormFieldShell<TokenInputValue>
      {...shell}
      formatReadOnly={(val) => {
        if (!Array.isArray(val) || val.length === 0) return null;
        const text = toLabel(val).trim();
        return text || null;
      }}
    >
      {({ value, onChange, onBlur, disabled, appearance, name }) => {
        const current = Array.isArray(value) ? value : [];
        if (appearance === "glass") {
          return (
            <GlassMentionInput
              name={name}
              options={options}
              triggers={triggers}
              trigger={trigger}
              placeholder={placeholder}
              emptyText={emptyText}
              multiline={multiline}
              removableTokens={removableTokens}
              value={current}
              onValueChange={(next) => {
                onChange(next);
                onBlur();
              }}
              disabled={disabled}
            />
          );
        }
        return (
          <MentionInput
            name={name}
            options={options}
            triggers={triggers}
            trigger={trigger}
            placeholder={placeholder}
            emptyText={emptyText}
            multiline={multiline}
            removableTokens={removableTokens}
            value={current}
            onValueChange={(next) => {
              onChange(next);
              onBlur();
            }}
            disabled={disabled}
          />
        );
      }}
    </FormFieldShell>
  );
}

/* ============================================================================
 * 表单级操作按钮（SubmitButton / ResetButton）
 * ========================================================================== */

function SubmitSpinner() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={styles.submitSpinner}
      aria-hidden="true"
    >
      <circle
        cx="10"
        cy="10"
        r="7.5"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <path
        d="M17.5 10A7.5 7.5 0 0 0 10 2.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface FormSubmitButtonProps extends Omit<ButtonProps, "type"> {
  /** 提交中展示文案（默认保持原 children + 内置旋转指示器） */
  submittingText?: ReactNode;
  /** 外观覆盖（默认跟随 `<Form appearance>`） */
  appearance?: "solid" | "glass";
  /** glass 模式透传属性 */
  glassProps?: Partial<GlassButtonProps>;
}

/**
 * 表单提交按钮：自动细粒度订阅 `isSubmitting`，异步提交期间自动防连点并展示内置加载指示器（零 `cursor: wait`）。
 */
export function FormSubmitButton({
  children = "提交",
  submittingText,
  variant = "primary",
  size,
  icon,
  appearance: propAppearance,
  disabled,
  glassProps,
  ...rest
}: FormSubmitButtonProps) {
  const form = useFormContext();
  const layoutCtx = useFormLayout();
  const appearance = propAppearance ?? layoutCtx.appearance;
  const resolvedSize = size ?? layoutCtx.size;

  return (
    <form.Subscribe
      selector={(state) => ({
        isSubmitting: state.isSubmitting,
        canSubmit: state.canSubmit,
      })}
    >
      {({ isSubmitting }) => {
        const label =
          isSubmitting && submittingText != null ? submittingText : children;
        const isDisabled = isSubmitting || disabled || layoutCtx.disabled;

        if (appearance === "glass") {
          return (
            <GlassButton
              material="tinted"
              size={resolvedSize}
              type="submit"
              icon={isSubmitting ? <SubmitSpinner /> : icon}
              iconPosition="start"
              aria-busy={isSubmitting || undefined}
              disabled={isDisabled}
              {...glassProps}
            >
              {label}
            </GlassButton>
          );
        }

        return (
          <Button
            variant={variant}
            size={resolvedSize}
            type="submit"
            icon={isSubmitting ? <SubmitSpinner /> : icon}
            aria-busy={isSubmitting || undefined}
            disabled={isDisabled}
            {...rest}
          >
            {label}
          </Button>
        );
      }}
    </form.Subscribe>
  );
}

export interface FormResetButtonProps extends Omit<ButtonProps, "type"> {
  /** 仅在表单存在未保存修改（isDirty）时可点击，默认 false */
  disableWhenPristine?: boolean;
}

/**
 * 表单重置按钮：点击恢复初始 `defaultValues` 并清空校验状态。
 */
export function FormResetButton({
  children = "重置",
  variant = "default",
  size,
  disableWhenPristine = false,
  disabled,
  onClick,
  ...rest
}: FormResetButtonProps) {
  const form = useFormContext();
  const layoutCtx = useFormLayout();
  const resolvedSize = size ?? layoutCtx.size;

  return (
    <form.Subscribe
      selector={(state) => ({
        isSubmitting: state.isSubmitting,
        isDirty: state.isDirty,
      })}
    >
      {({ isSubmitting, isDirty }) => (
        <Button
          variant={variant}
          size={resolvedSize}
          type="button"
          disabled={
            disabled ||
            layoutCtx.disabled ||
            isSubmitting ||
            (disableWhenPristine && !isDirty)
          }
          onClick={(e, details) => {
            form.reset();
            onClick?.(e, details);
          }}
          {...rest}
        >
          {children}
        </Button>
      )}
    </form.Subscribe>
  );
}

/** 供 `createFormHook` 注册的全部预绑定字段集合 */
export const formFieldComponents = {
  TextField,
  TextareaField,
  PasswordField,
  NumberField,
  SelectField,
  ComboboxField,
  RadioField,
  CheckboxField,
  CheckboxGroupField,
  SwitchField,
  SegmentedControlField,
  StepperField,
  SliderField,
  DatePickerField,
  DateRangePickerField,
  FileInputField,
  MentionField,
};

/** 供 `createFormHook` 注册的表单级操作按钮集合 */
export const formActionComponents = {
  SubmitButton: FormSubmitButton,
  ResetButton: FormResetButton,
};
