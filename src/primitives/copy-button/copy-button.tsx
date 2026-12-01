"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { CheckIcon, CopyIcon } from "../../icons";
import { cx } from "../../utils/cx";
import styles from "./copy-button.module.scss";

export type CopyButtonVariant = "default" | "secondary" | "ghost";
export type CopyButtonSize = "sm" | "md" | "lg";
export type CopyButtonShape = "rounded" | "pill";

/** Render-prop 渲染函数收到的复制状态与触发方法 */
export interface CopyButtonRenderState {
  copied: boolean;
  copy: () => Promise<void>;
}

export interface CopyButtonProps
  extends Omit<ComponentPropsWithoutRef<"button">, "value" | "children"> {
  /** 要复制到剪贴板的文本内容（支持函数按需惰性求值） */
  value: string | (() => string);
  /** 复制成功态保持时长（毫秒），默认 1800ms */
  timeout?: number;
  /** 外观变体：default / secondary / ghost，默认 default */
  variant?: CopyButtonVariant;
  /** 尺寸档位（26 / 32 / 38px），默认 sm */
  size?: CopyButtonSize;
  /** 圆角形态，默认 rounded */
  shape?: CopyButtonShape;
  /** 默认态按钮文字（不传则为纯图标按钮） */
  label?: ReactNode;
  /** 复制成功态按钮文字（仅在传入 label 或显式指定时展示） */
  copiedLabel?: ReactNode;
  /** 自定义复制实现（如 Electron IPC 剪贴板桥接） */
  copyText?: (text: string) => Promise<void> | void;
  /** 复制成功回调 */
  onCopied?: (text: string) => void;
  /** 复制失败回调 */
  onError?: (error: unknown) => void;
  /**
   * 支持自定义 Render-prop（如 `<CopyButton value={code}>{({ copied, copy }) => ...}</CopyButton>`）
   * 或直接传入静态子节点作为按钮标签。
   */
  children?: ReactNode | ((state: CopyButtonRenderState) => ReactNode);
}

/** 通过离屏只读 textarea 同步执行 execCommand("copy") 回退 */
function fallbackCopyToClipboard(text: string): void {
  if (typeof document === "undefined") {
    throw new Error("当前环境不支持剪贴板写入");
  }

  const activeEl = document.activeElement as HTMLElement | null;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);

  const selection = document.getSelection();
  const previousRange =
    selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

  textarea.focus({ preventScroll: true });
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  try {
    const ok = document.execCommand("copy");
    if (!ok) {
      throw new Error("浏览器拒绝执行复制命令");
    }
  } finally {
    document.body.removeChild(textarea);
    if (previousRange && selection) {
      selection.removeAllRanges();
      selection.addRange(previousRange);
    }
    activeEl?.focus?.({ preventScroll: true });
  }
}

/**
 * 写入系统剪贴板（兼容安全上下文 Clipboard API 与内网 HTTP / WebView 同步降级回退）。
 */
export async function copyToClipboard(text: string): Promise<void> {
  const canUseClipboardApi =
    typeof window !== "undefined" &&
    window.isSecureContext !== false &&
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function";

  if (canUseClipboardApi) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // 权限受限或非聚焦环境失败时平滑降级到 textarea 回退方案
    }
  }

  fallbackCopyToClipboard(text);
}

/**
 * Apple HIG · macOS 27 一键复制原子按钮（零 WebGL，内置非 HTTPS Clipboard 回退）。
 *
 * 兼具两种用法：
 * 1. 开箱即用：`<CopyButton value={token} />` 或 `<CopyButton value={token} label="复制密钥" copiedLabel="已复制" />`；
 * 2. 自定义触发器：`<CopyButton value={token}>{({ copied, copy }) => ...}</CopyButton>`。
 */
export function CopyButton({
  value,
  timeout = 1800,
  variant = "default",
  size = "sm",
  shape = "rounded",
  label,
  copiedLabel,
  copyText,
  onCopied,
  onError,
  onClick,
  disabled = false,
  className,
  children,
  "aria-label": ariaLabel,
  ...rest
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copy = useCallback(async () => {
    if (disabled) return;
    const text = typeof value === "function" ? value() : value;
    try {
      if (copyText) {
        await copyText(text);
      } else {
        await copyToClipboard(text);
      }
      setCopied(true);
      onCopied?.(text);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, timeout);
    } catch (error) {
      onError?.(error);
    }
  }, [copyText, disabled, onCopied, onError, timeout, value]);

  if (typeof children === "function") {
    return <>{children({ copied, copy })}</>;
  }

  const displayLabel = copied
    ? (copiedLabel ?? (label !== undefined || children !== undefined ? "已复制" : undefined))
    : (label ?? children);

  const isIconOnly = displayLabel === undefined || displayLabel === null;
  const iconSize = size === "sm" ? 13 : size === "lg" ? 16 : 15;

  return (
    <button
      {...rest}
      type={rest.type ?? "button"}
      disabled={disabled}
      data-copied={copied ? "" : undefined}
      aria-label={ariaLabel ?? (copied ? "已复制" : "复制")}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          void copy();
        }
      }}
      className={cx(
        styles.button,
        styles[size],
        variant === "secondary" && styles.secondary,
        variant === "ghost" && styles.ghost,
        shape === "pill" && styles.pill,
        isIconOnly && styles.iconOnly,
        className,
      )}
    >
      <span className={styles.iconStack} aria-hidden="true">
        <span
          className={cx(
            styles.iconSlot,
            copied ? styles.iconHidden : styles.iconVisible,
          )}
        >
          <CopyIcon size={iconSize} strokeWidth={1.85} />
        </span>
        <span
          className={cx(
            styles.iconSlot,
            copied ? styles.iconVisible : styles.iconHidden,
          )}
        >
          <CheckIcon size={iconSize} strokeWidth={2.2} />
        </span>
      </span>
      {!isIconOnly && <span>{displayLabel}</span>}
      <span className={styles.srOnly} aria-live="polite">
        {copied ? "已复制到剪贴板" : ""}
      </span>
    </button>
  );
}

export default CopyButton;
