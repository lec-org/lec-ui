import { useShortcut } from "@ui-sdk/react/shortcuts";
import { useCallback, useRef, useState } from "react";
import { toast } from "../toast";

export { createHistory, describeEntry, stageChanges } from "@ui-sdk/react/history";
export type {
  HistoryEntry,
  HistoryOptions,
  StagedChange,
} from "@ui-sdk/react/history";

export interface UndoRecord<T> {
  /** 快照值 */
  value: T;
  /** 本次操作的人类可读描述（用于撤销提示，如「删除文档」） */
  label?: string;
}

export interface UseUndoOptions<T> {
  /** 最大撤销步数上限，默认 50 */
  limit?: number;
  /** 是否自动绑定桌面全局 `mod+z`（撤销）与 `mod+shift+z`（重做）快捷键，默认 false */
  shortcuts?: boolean;
  /** 执行撤销时的回调 */
  onUndo?: (restored: T, undoneLabel?: string) => void;
  /** 执行重做时的回调 */
  onRedo?: (reapplied: T, redoneLabel?: string) => void;
}

export interface UseUndoReturn<T> {
  /** 当前最新状态值 */
  value: T;
  /** 提交新状态并压入撤销栈（支持函数式更新与操作标签） */
  set: (next: T | ((prev: T) => T), label?: string) => void;
  /** 提交新状态并立即弹出带「撤销」按钮的 Apple HIG 可撤销 Toast */
  commitWithToast: (
    next: T | ((prev: T) => T),
    message: string,
    undoLabel?: string,
  ) => void;
  /** 撤销一步 */
  undo: () => void;
  /** 重做一步 */
  redo: () => void;
  /** 清空撤销/重做栈并重置为指定值 */
  reset: (next: T) => void;
  /** 当前是否可撤销 */
  canUndo: boolean;
  /** 当前是否可重做 */
  canRedo: boolean;
  /** 历史栈深度 */
  pastCount: number;
  /** 重做栈深度 */
  futureCount: number;
  /** 最近一次变更标签 */
  lastLabel?: string;
}

interface StackState<T> {
  past: UndoRecord<T>[];
  present: UndoRecord<T>;
  future: UndoRecord<T>[];
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

/**
 * Apple HIG 撤销和重做模式（Undo & Redo）· 轻量级状态撤销栈 Hook。
 *
 * 贯彻「能撤销就不弹窗」的能动性原则：
 * - 支持受限容量的 `undo` / `redo` 不可变状态栈；
 * - 可选开启 `shortcuts: true` 自动绑定 macOS `⌘Z` / `⇧⌘Z`（Windows `Ctrl+Z` / `Ctrl+Shift+Z`），并自动避让原生输入框文本撤销；
 * - 内置 `commitWithToast`，一行代码即可完成「直接执行 + 弹出带撤销按钮的 Toast」。
 */
export function useUndo<T>(
  initialValue: T,
  options: UseUndoOptions<T> = {},
): UseUndoReturn<T> {
  const { limit = 50, shortcuts = false, onUndo, onRedo } = options;

  const [state, setState] = useState<StackState<T>>(() => ({
    past: [],
    present: { value: initialValue },
    future: [],
  }));

  const stateRef = useRef(state);
  stateRef.current = state;
  const onUndoRef = useRef(onUndo);
  onUndoRef.current = onUndo;
  const onRedoRef = useRef(onRedo);
  onRedoRef.current = onRedo;

  const set = useCallback(
    (next: T | ((prev: T) => T), label?: string) => {
      const curr = stateRef.current;
      const resolved =
        typeof next === "function"
          ? (next as (prev: T) => T)(curr.present.value)
          : next;
      if (Object.is(resolved, curr.present.value)) {
        return;
      }
      const nextPast = [...curr.past, curr.present];
      if (nextPast.length > limit) {
        nextPast.splice(0, nextPast.length - limit);
      }
      const nextState: StackState<T> = {
        past: nextPast,
        present: { value: resolved, label },
        future: [],
      };
      stateRef.current = nextState;
      setState(nextState);
    },
    [limit],
  );

  const undo = useCallback(() => {
    const curr = stateRef.current;
    if (curr.past.length === 0) return;
    const previous = curr.past[curr.past.length - 1];
    const nextPast = curr.past.slice(0, -1);
    const nextState: StackState<T> = {
      past: nextPast,
      present: previous,
      future: [curr.present, ...curr.future],
    };
    stateRef.current = nextState;
    setState(nextState);
    onUndoRef.current?.(previous.value, curr.present.label);
  }, []);

  const redo = useCallback(() => {
    const curr = stateRef.current;
    if (curr.future.length === 0) return;
    const [next, ...restFuture] = curr.future;
    const nextState: StackState<T> = {
      past: [...curr.past, curr.present],
      present: next,
      future: restFuture,
    };
    stateRef.current = nextState;
    setState(nextState);
    onRedoRef.current?.(next.value, next.label);
  }, []);

  const reset = useCallback((next: T) => {
    const nextState: StackState<T> = {
      past: [],
      present: { value: next },
      future: [],
    };
    stateRef.current = nextState;
    setState(nextState);
  }, []);

  const commitWithToast = useCallback(
    (
      next: T | ((prev: T) => T),
      message: string,
      undoLabel = "撤销",
    ) => {
      set(next, message);
      toast.info(message, {
        action: {
          label: undoLabel,
          onAction: () => {
            undo();
            toast.success("已撤销操作");
          },
        },
      });
    },
    [set, undo],
  );

  // 可选绑定全局 ⌘Z / ⇧⌘Z（输入框聚焦时让浏览器原生文本撤销优先）
  useShortcut(shortcuts ? "mod+z" : null, (event) => {
    if (isEditableTarget(event.target)) return;
    if (stateRef.current.past.length === 0) return;
    event.preventDefault();
    undo();
  });

  useShortcut(shortcuts ? "mod+shift+z" : null, (event) => {
    if (isEditableTarget(event.target)) return;
    if (stateRef.current.future.length === 0) return;
    event.preventDefault();
    redo();
  });

  return {
    value: state.present.value,
    set,
    commitWithToast,
    undo,
    redo,
    reset,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    pastCount: state.past.length,
    futureCount: state.future.length,
    lastLabel: state.present.label,
  };
}
