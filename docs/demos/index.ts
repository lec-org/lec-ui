import { CHART_DEMOS } from "./chart-demos";
import { FORM_AND_INPUT_DEMOS } from "./form-demos";
import { GLASS_DEMOS, type DemoEntry } from "./glass-demos";
import { P1_DEMOS } from "./p1-demos";
import { PRIMITIVE_DEMOS } from "./primitive-demos";

/** 全部可交互组件演示注册表（液态玻璃 + 基础原语 + B 端表单方案 + 数据图表） */
export const DEMOS: Record<string, DemoEntry> = {
  ...GLASS_DEMOS,
  ...PRIMITIVE_DEMOS,
  ...P1_DEMOS,
  ...FORM_AND_INPUT_DEMOS,
  ...CHART_DEMOS,
};

export type { DemoEntry };
