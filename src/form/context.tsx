"use client";

import { createFormHookContexts } from "@tanstack/react-form";
import { createContext, useContext } from "react";
import type {
  FieldTransformEntry,
  FormAppearance,
  FormColumns,
  FormLayout,
  FormSize,
} from "./types";

/**
 * TanStack Form 官方推荐的字段与表单上下文（供 `createFormHook` 与所有预绑定字段共享）。
 */
export const {
  fieldContext,
  formContext,
  useFieldContext,
  useFormContext,
} = createFormHookContexts();

export interface FormLayoutContextValue {
  /** 标签与控件排列方式 */
  layout: FormLayout;
  /** horizontal 模式下标签列宽 */
  labelWidth?: number | string;
  /** 网格列数 */
  columns: FormColumns;
  /** 全局只读详情展示态 */
  readOnly: boolean;
  /** 全局材质模式：solid（默认零 WebGL）或 glass */
  appearance: FormAppearance;
  /** 全局控件尺寸 */
  size: FormSize;
  /** 全局禁用态 */
  disabled: boolean;
  /** 注册字段级提交出参转换器 */
  registerTransform: (name: string, entry: FieldTransformEntry) => void;
  /** 注销字段级提交出参转换器 */
  unregisterTransform: (name: string) => void;
}

const DEFAULT_FORM_LAYOUT: FormLayoutContextValue = {
  layout: "vertical",
  labelWidth: undefined,
  columns: 1,
  readOnly: false,
  appearance: "solid",
  size: "md",
  disabled: false,
  registerTransform: () => {},
  unregisterTransform: () => {},
};

export const FormLayoutContext =
  createContext<FormLayoutContextValue>(DEFAULT_FORM_LAYOUT);

/** 读取外层 `<Form>` 下发的布局、只读、材质与转换注册能力 */
export function useFormLayout(): FormLayoutContextValue {
  return useContext(FormLayoutContext);
}

/**
 * 统一提取 TanStack Form / Standard Schema（Zod / Valibot / ArkType）/ 原生 Error 的可读错误文案。
 */
export function extractErrorMessage(errors: readonly unknown[]): string | null {
  for (const err of errors) {
    if (err == null) continue;
    if (typeof err === "string") {
      if (err.trim()) return err;
      continue;
    }
    if (err instanceof Error && err.message) {
      return err.message;
    }
    if (typeof err === "object") {
      if ("message" in err && typeof (err as { message?: unknown }).message === "string") {
        const msg = (err as { message: string }).message;
        if (msg.trim()) return msg;
      }
      if (Array.isArray(err)) {
        const nested = extractErrorMessage(err);
        if (nested) return nested;
      }
    }
  }
  return null;
}

/**
 * 表单实例内部私有桥接句柄（用于 `<Form>` 绑定 `<form>` DOM 引用和注册字段 transform）。
 */
export const FORM_INTERNALS = Symbol("lec.form.internals");

export interface FormInternals {
  setFormElement: (el: HTMLFormElement | null) => void;
  registerTransform: (name: string, entry: FieldTransformEntry) => void;
  unregisterTransform: (name: string) => void;
}
