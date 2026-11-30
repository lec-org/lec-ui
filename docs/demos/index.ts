import { GLASS_DEMOS, type DemoEntry } from "./glass-demos";
import { PRIMITIVE_DEMOS } from "./primitive-demos";

/** 全部可交互组件演示注册表（15 液态玻璃 + 11 基础原子） */
export const DEMOS: Record<string, DemoEntry> = {
  ...GLASS_DEMOS,
  ...PRIMITIVE_DEMOS,
};

export type { DemoEntry };
