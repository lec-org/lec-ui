"use client";

import {
  useCallback,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";
import { XIcon } from "../../icons";
import { cx } from "../../utils/cx";
import styles from "./tags-input.module.scss";

/** 标签输入框尺寸档位（对齐 macOS 阶梯：26px / 32px / 38px） */
export type TagsInputSize = "sm" | "md" | "lg";

/** 标签拒绝原因，用于精准向宿主反馈错误文案 */
export type TagsInputRejectReason = "duplicate" | "max" | "invalid";

export interface TagsInputProps {
  /** 受控标签数组 */
  value?: readonly string[];
  /** 非受控默认标签数组 */
  defaultValue?: readonly string[];
  /** 标签集合变化回调 */
  onValueChange?: (value: string[]) => void;
  /** 草稿输入文本变化回调（常用于在用户修改非法输入时即时清除错误提示） */
  onInputChange?: (input: string) => void;
  /** 占位提示（仅在无标签时展示，或自定义输入引导） */
  placeholder?: string;
  /** 尺寸档位，默认 md（32px） */
  size?: TagsInputSize;
  /** 最多允许添加的标签数 */
  maxTags?: number;
  /** 是否允许重复标签，默认 false */
  allowDuplicates?: boolean;
  /** 输入提交分隔符集合，默认逗号与分号（含中英文） */
  splitChars?: readonly string[];
  /** 失焦时是否自动提交当前草稿为标签，默认 true */
  addOnBlur?: boolean;
  /** 粘贴多段文本时是否按换行/逗号/分号/Tab 批量拆分为标签，默认 true */
  acceptPasteSplit?: boolean;
  /** 是否显示一键清除按钮，默认 true */
  clearable?: boolean;
  /** 标签校验函数：返回 true 通过，返回 false 或字符串原因则拒绝 */
  validate?: (tag: string) => boolean | string;
  /** 当标签因重复、超限或校验失败被拒绝时触发 */
  onReject?: (
    rejectedValue: string,
    reason: TagsInputRejectReason,
    message?: string,
  ) => void;
  /** 表单字段名（自动同步隐藏 input 以便原生 FormData 提交） */
  name?: string;
  /** 禁用态 */
  disabled?: boolean;
  /** 只读态 */
  readOnly?: boolean;
  /** 校验异常态 */
  invalid?: boolean;
  /** 无障碍标签 */
  "aria-label"?: string;
  /** 关联外部标签 ID */
  "aria-labelledby"?: string;
  /** 关联描述/错误节点 ID */
  "aria-describedby"?: string;
  id?: string;
  className?: string;
}

const DEFAULT_SPLIT_CHARS = [",", "，", ";", "；"] as const;

function escapeRegExp(ch: string): string {
  return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Apple HIG · macOS 27 自由文本标签输入框（Token Field，零 WebGL）。
 *
 * 适用于批量邮箱邀请、允许域名、IP/CIDR 列表与自由关键词标签录入：
 * - 支持回车与分隔符（`,` / `，` / `;`）即时生成标签，保护中文 IME 组合输入不误触发；
 * - 支持多行/分隔文本一次性粘贴拆分与校验；
 * - 支持空输入框 `Backspace` 快捷选中/删除末位标签、`ArrowLeft`/`ArrowRight` 游走与一键清除。
 */
export function TagsInput({
  value,
  defaultValue = [],
  onValueChange,
  onInputChange,
  placeholder = "输入内容后按回车添加…",
  size = "md",
  maxTags,
  allowDuplicates = false,
  splitChars = DEFAULT_SPLIT_CHARS,
  addOnBlur = true,
  acceptPasteSplit = true,
  clearable = true,
  validate,
  onReject,
  name,
  disabled = false,
  readOnly = false,
  invalid = false,
  "aria-label": ariaLabel = "标签输入",
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  id,
  className,
}: TagsInputProps) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState<string[]>(() => [...defaultValue]);
  const tags = isControlled ? [...value] : innerValue;

  const [draft, setDraft] = useState("");
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const [duplicateIdx, setDuplicateIdx] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dupTimerRef = useRef<number | null>(null);

  const commitTags = useCallback(
    (next: string[]) => {
      if (!isControlled) {
        setInnerValue(next);
      }
      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const flashDuplicate = useCallback((index: number) => {
    setDuplicateIdx(index);
    if (dupTimerRef.current !== null) {
      window.clearTimeout(dupTimerRef.current);
    }
    dupTimerRef.current = window.setTimeout(() => {
      setDuplicateIdx(null);
      dupTimerRef.current = null;
    }, 320);
  }, []);

  /** 批量尝试提交一个或多个候选标签，返回未被消费的残留文本 */
  const addCandidates = useCallback(
    (rawItems: readonly string[]): string => {
      if (disabled || readOnly) return "";
      let next = [...tags];
      let changed = false;
      const leftovers: string[] = [];

      for (const raw of rawItems) {
        const cleaned = raw.trim();
        if (!cleaned) continue;

        if (maxTags !== undefined && next.length >= maxTags) {
          onReject?.(cleaned, "max", `最多添加 ${maxTags} 项`);
          leftovers.push(cleaned);
          continue;
        }

        if (!allowDuplicates) {
          const existingIndex = next.indexOf(cleaned);
          if (existingIndex !== -1) {
            flashDuplicate(existingIndex);
            onReject?.(cleaned, "duplicate", "该标签已存在");
            continue;
          }
        }

        if (validate) {
          const res = validate(cleaned);
          if (res !== true) {
            onReject?.(
              cleaned,
              "invalid",
              typeof res === "string" ? res : "格式不符合要求",
            );
            leftovers.push(cleaned);
            continue;
          }
        }

        next = [...next, cleaned];
        changed = true;
      }

      if (changed) {
        commitTags(next);
      }
      setHighlightedIdx(null);
      return leftovers.join(", ");
    },
    [
      allowDuplicates,
      commitTags,
      disabled,
      flashDuplicate,
      maxTags,
      onReject,
      readOnly,
      tags,
      validate,
    ],
  );

  const removeAt = useCallback(
    (index: number) => {
      if (disabled || readOnly) return;
      if (index < 0 || index >= tags.length) return;
      const next = tags.filter((_, i) => i !== index);
      commitTags(next);
      setHighlightedIdx(null);
    },
    [commitTags, disabled, readOnly, tags],
  );

  const handleClearAll = useCallback(() => {
    if (disabled || readOnly) return;
    commitTags([]);
    setDraft("");
    setHighlightedIdx(null);
    inputRef.current?.focus();
  }, [commitTags, disabled, readOnly]);

  const handleChange = (nextText: string) => {
    setHighlightedIdx(null);
    onInputChange?.(nextText);
    if (splitChars.length > 0 && nextText) {
      const hasDelimiter = splitChars.some((ch) => nextText.includes(ch));
      if (hasDelimiter) {
        const pattern = new RegExp(
          `[${splitChars.map(escapeRegExp).join("")}]`,
          "g",
        );
        const parts = nextText.split(pattern);
        const tail = parts.pop() ?? "";
        const leftover = addCandidates(parts);
        setDraft(leftover ? `${leftover}${tail}` : tail);
        return;
      }
    }
    setDraft(nextText);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // 保护中文/日文等 IME 组合选词阶段，禁止误提交
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;

    if (event.key === "Enter") {
      if (draft.trim()) {
        event.preventDefault();
        const leftover = addCandidates([draft]);
        setDraft(leftover);
      }
      return;
    }

    if (event.key === "Escape") {
      if (highlightedIdx !== null) {
        setHighlightedIdx(null);
      } else if (draft) {
        setDraft("");
      }
      return;
    }

    if (event.key === "Backspace" && draft === "" && tags.length > 0) {
      event.preventDefault();
      if (highlightedIdx !== null) {
        removeAt(highlightedIdx);
      } else {
        setHighlightedIdx(tags.length - 1);
      }
      return;
    }

    if (event.key === "Delete" && highlightedIdx !== null) {
      event.preventDefault();
      removeAt(highlightedIdx);
      return;
    }

    if (event.key === "ArrowLeft" && draft === "" && tags.length > 0) {
      event.preventDefault();
      setHighlightedIdx((prev) =>
        prev === null ? tags.length - 1 : Math.max(0, prev - 1),
      );
      return;
    }

    if (event.key === "ArrowRight" && highlightedIdx !== null) {
      event.preventDefault();
      setHighlightedIdx((prev) => {
        if (prev === null || prev >= tags.length - 1) return null;
        return prev + 1;
      });
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    if (!acceptPasteSplit || disabled || readOnly) return;
    const text = event.clipboardData.getData("text/plain");
    if (!text) return;

    const separators = [...splitChars, "\n", "\r", "\t"];
    const hasSplit = separators.some((ch) => text.includes(ch));
    if (!hasSplit) return;

    event.preventDefault();
    const pattern = new RegExp(
      `[${separators.map(escapeRegExp).join("")}]+`,
      "g",
    );
    const merged = draft ? `${draft}\n${text}` : text;
    const leftover = addCandidates(merged.split(pattern));
    setDraft(leftover);
  };

  const handleBlur = () => {
    setHighlightedIdx(null);
    if (addOnBlur && draft.trim()) {
      const leftover = addCandidates([draft]);
      setDraft(leftover);
    }
  };

  const isMaxReached = maxTags !== undefined && tags.length >= maxTags;
  const showClear =
    clearable && !disabled && !readOnly && (tags.length > 0 || draft.length > 0);

  return (
    <div
      data-disabled={disabled ? "" : undefined}
      data-invalid={invalid ? "" : undefined}
      className={cx(styles.root, styles[size], className)}
      onMouseDown={(e) => {
        if (disabled) return;
        // 点击空白处将焦点引导至内部输入框，避免阻断删除按钮点击
        if ((e.target as HTMLElement).closest("button")) return;
        if (e.target !== inputRef.current) {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }}
    >
      <div className={styles.chips} role="list" aria-label="已添加标签">
        {tags.map((tag, index) => (
          <span
            key={`${tag}-${index}`}
            role="listitem"
            data-highlighted={highlightedIdx === index ? "" : undefined}
            data-duplicate={duplicateIdx === index ? "" : undefined}
            className={cx(
              styles.chip,
              (readOnly || disabled) && styles.chipReadOnly,
            )}
          >
            <span className={styles.chipText} title={tag}>
              {tag}
            </span>
            {!readOnly && !disabled && (
              <button
                type="button"
                tabIndex={-1}
                aria-label={`移除 ${tag}`}
                onClick={() => removeAt(index)}
                className={styles.chipRemove}
              >
                <XIcon size={11} strokeWidth={2.2} />
              </button>
            )}
          </span>
        ))}

        {!readOnly && (
          <input
            ref={inputRef}
            id={id}
            type="text"
            value={draft}
            disabled={disabled}
            readOnly={readOnly || isMaxReached}
            placeholder={tags.length === 0 ? placeholder : isMaxReached ? "" : ""}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
            aria-invalid={invalid || undefined}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            onBlur={handleBlur}
            className={styles.input}
          />
        )}
      </div>

      {(maxTags !== undefined || showClear) && (
        <div className={styles.meta}>
          {maxTags !== undefined && (
            <span className={styles.counter} aria-live="polite">
              {tags.length}/{maxTags}
            </span>
          )}
          {showClear && (
            <button
              type="button"
              aria-label="清空全部标签"
              onClick={handleClearAll}
              className={styles.clearBtn}
            >
              <XIcon size={12} strokeWidth={2} />
            </button>
          )}
        </div>
      )}

      {name &&
        tags.map((tag, idx) => (
          <input key={`hidden-${idx}`} type="hidden" name={name} value={tag} />
        ))}
    </div>
  );
}

export default TagsInput;
