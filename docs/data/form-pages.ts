import type { DocPage } from "./types";

/** `@lec-space/ui/form` B 端表单方案完整文档页 */
export const FORM_PAGES: DocPage[] = [
  {
    slug: "form",
    group: "form",
    title: "Form B 端表单方案",
    exportName: "useForm / Form / SchemaForm",
    subpath: "form",
    tag: "TanStack Form",
    signature:
      "底层依托 @tanstack/react-form 无头状态机 + 原生 Standard Schema v1，上层全量自研 macOS 27 表单控件与 B 端能力。",
    description:
      "`@lec-space/ui/form` 是独立按需子路径（不引入 `/form` 时对业务包增加 0 字节）。采用「无头核心不造轮子 + 组件体系强掌控」架构：直接透出强类型预绑定字段组件（`<form.Text>`、`<form.Select>`、`<form.DateRangePicker>` 等 17 种控件），开箱支持响应式多列网格、只读详情态、入/出参数据转换、提交报错自动滚动聚焦、细粒度局部联动，以及轻量配置式 `<SchemaForm>`。",
    hero: {
      id: "form-hero",
      backdrop: "neutral",
      tall: true,
    },
    blocks: [
      {
        type: "install",
        subpath: "form",
        imports: [
          "useForm",
          "Form",
          "FormSection",
          "FormGrid",
          "FormActions",
          "FormSubscribe",
          "SchemaForm",
        ],
      },
      {
        type: "when",
        use: [
          "B 端中台创建/编辑/详情一体化表单（一键切换 `readOnly` 只读展示态）",
          "需要 TypeScript 嵌套字段路径自动补全与 Standard Schema v1（Zod / Valibot / ArkType）零适配校验的表单",
          "包含接口格式转换（如 `DateRangePicker` 提交拆分为 `startDate`/`endDate`）与字段条件联动的复杂表单",
          "需要按需快速搭建配置式 CRUD 表单并注入自定义业务控件（`<SchemaForm>`）",
        ],
        avoid: [
          "仅有一个搜索框或单个开关的微型交互——直接使用 `@lec-space/ui/input` 或 `@lec-space/ui/plain-switch` 更轻",
          "长表单切勿默认全量开启 `appearance=\"glass\"`；仅在轻量设置浮层按需切换液态玻璃",
        ],
      },
      { type: "h", id: "appearance-layout", text: "布局切换与 Solid / Glass 材质" },
      {
        type: "p",
        text: "默认采用零 WebGL 的纯实心 `appearance=\"solid\"`，保证中台大表单的清晰度与零 GPU 占用；在偏好设置面板或轻量浮层中，可通过一行 `appearance=\"glass\"` 将 Select / Combobox / Switch / Checkbox / Slider / SegmentedControl / Mention 与提交按钮无缝切换为液态玻璃材质。",
      },
      {
        type: "demo",
        id: "form-appearance",
        title: "实时切换 Solid / Glass 材质与横竖排标签布局",
        backdrop: "orbs",
      },
      { type: "h", id: "schema-form", text: "轻量配置式 SchemaForm 与自定义扩展" },
      {
        type: "p",
        text: "面向后端下发配置或中台高频 CRUD，`<SchemaForm>` 与 TSX `useForm` 共享完全相同的底层驱动和 17 个内置控件，并通过 `components` 注册表自由接入任意自定义业务控件，通过 `hidden: (values) => boolean` 实现细粒度显隐联动。",
      },
      {
        type: "demo",
        id: "form-schema",
        title: "配置驱动 + 条件联动 + 自定义扩展控件",
        backdrop: "neutral",
      },
      { type: "h", id: "standard-schema", text: "原生 Standard Schema v1（Zod / Valibot / ArkType）" },
      {
        type: "p",
        text: "依托 `@tanstack/react-form`，无需安装任何 `@hookform/resolvers` 类胶水包，直接将 Zod / Valibot / ArkType schema 传给 `validators.onSubmit` 或 `validators.onChange` 即可获得自动类型推导与字段错误定位。",
      },
      {
        type: "code",
        title: "配合 Zod 校验示例",
        lang: "tsx",
        code: `import { z } from "zod";
import { Form, FormActions, useForm } from "@lec-space/ui/form";

const projectSchema = z.object({
  name: z.string().min(2, "项目名称至少 2 个字符"),
  budget: z.number().min(1000, "预算不得低于 1,000 元"),
});

export function CreateWithZod() {
  const form = useForm({
    defaultValues: { name: "", budget: 5000 },
    validators: { onSubmit: projectSchema },
    onSubmit: async ({ value }) => {
      await fetch("/api/projects", { method: "POST", body: JSON.stringify(value) });
    },
  });

  return (
    <Form form={form} columns={2}>
      <form.Text name="name" label="项目名称" required />
      <form.Number name="budget" label="预算" prefix="¥" />
      <FormActions>
        <form.SubmitButton>创建</form.SubmitButton>
      </FormActions>
    </Form>
  );
}`,
      },
      { type: "h", id: "bound-fields", text: "17 个预绑定字段组件一览" },
      {
        type: "table",
        columns: ["快捷写法", "默认控件（Solid）", "Glass 模式自动切换", "字段值类型"],
        rows: [
          ["`<form.Text />`", "`Input` / `InputGroup`", "保持实心", "`string`"],
          ["`<form.Textarea />`", "`Textarea`", "保持实心", "`string`"],
          ["`<form.Password />`", "`PasswordInput`", "保持实心", "`string`"],
          ["`<form.Number />`", "`NumberInput`", "保持实心", "`number \\| null`"],
          ["`<form.Select />`", "`Select`", "`GlassSelect`", "`T \\| null`"],
          ["`<form.Combobox />`", "`Combobox`", "`GlassCombobox`", "`string \\| null`"],
          ["`<form.Radio />`", "`RadioGroup`", "保持实心", "`T`"],
          ["`<form.Checkbox />`", "`Checkbox`", "`GlassCheckbox`", "`boolean`"],
          ["`<form.CheckboxGroup />`", "`CheckboxGroup`", "保持实心", "`T[]`"],
          ["`<form.Switch />`", "`Switch`", "`GlassSwitch`", "`boolean`"],
          ["`<form.SegmentedControl />`", "`SegmentedControl`", "`GlassTabs`", "`T`"],
          ["`<form.Stepper />`", "`Stepper`", "保持实心", "`number`"],
          ["`<form.Slider />`", "零 WebGL Solid Slider", "`GlassSlider`", "`number`"],
          ["`<form.DatePicker />`", "`DatePicker`", "保持实心", "`string \\| null`"],
          ["`<form.DateRangePicker />`", "`DateRangePicker`", "保持实心", "`[string, string] \\| null`"],
          ["`<form.FileInput />`", "`FileInput`", "保持实心", "`File[]`"],
          ["`<form.Mention />`", "`MentionInput`", "`GlassMentionInput`", "`TokenInputValue`"],
        ],
      },
      {
        type: "props",
        title: "useForm(options) 核心配置",
        rows: [
          { name: "defaultValues", type: "TFormData", description: "表单初始值（同时作为 TypeScript 字段路径与类型推导源）" },
          { name: "validators", type: "FormValidators<TFormData>", description: "表单级校验规则，支持函数与 Standard Schema v1（Zod / Valibot / ArkType）" },
          { name: "convertValues", type: "(initial: TFormData) => TFormData", description: "入参初始化数据转换（如后端扁平字段组合为前端区间数组）" },
          { name: "transformValues", type: "(values: Record<string, unknown>) => TSubmitData", description: "出参整表转换（在字段级 `transform`/`transformTo` 后执行）" },
          { name: "scrollToFirstError", type: "boolean", default: "true", description: "提交校验失败时自动平滑滚动并聚焦首个出错字段" },
          { name: "onSubmit", type: "({ value, rawValue, formApi }) => void | Promise<void>", description: "校验通过后的提交回调；返回 Promise 自动驱动 SubmitButton 防连点" },
        ],
      },
      {
        type: "props",
        title: "<Form /> 布局与全局属性",
        rows: [
          { name: "form", type: "AnyLecForm", description: "由 `useForm()` 返回的表单实例" },
          { name: "layout", type: '"vertical" | "horizontal" | "inline"', default: '"vertical"', description: "字段标签排列方式；窄屏下 horizontal 自动折为 vertical" },
          { name: "columns", type: "1 | 2 | 3 | 4", default: "1", description: "响应式 CSS Grid 列数（<=900px 最多 2 列，<=640px 自动 1 列）" },
          { name: "labelWidth", type: "number | string", default: '"108px"', description: "`layout=\"horizontal\"` 模式下的左侧标签列宽" },
          { name: "readOnly", type: "boolean", default: "false", description: "全局只读详情展示态，自动将控件转为清晰文本/标签展示" },
          { name: "appearance", type: '"solid" | "glass"', default: '"solid"', description: "全局材质模式：默认纯实心无玻璃，按需切换液态玻璃" },
          { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "全局控件尺寸档位" },
          { name: "disabled", type: "boolean", default: "false", description: "全局禁用态" },
        ],
      },
      {
        type: "props",
        title: "字段通用增强属性（BaseFormFieldProps）",
        rows: [
          { name: "colSpan", type: '1 | 2 | 3 | 4 | "full"', description: "在多列网格中横跨的列数（`\"full\"` 占满整行）" },
          { name: "readOnly", type: "boolean", description: "字段级只读态覆盖" },
          { name: "renderReadOnly", type: "(value: T) => ReactNode", description: "自定义只读详情态的展示内容" },
          { name: "convertValue", type: "(value: unknown) => T", description: "字段级入参转换（读取渲染时转换）" },
          { name: "transform", type: "(value: T) => unknown", description: "字段级出参转换（提交时替换当前字段值）" },
          { name: "transformTo", type: "(value: T) => Record<string, unknown>", description: "字段级展开转换（提交时移除原字段名并合并返回键值到顶层）" },
        ],
      },
    ],
  },
];
