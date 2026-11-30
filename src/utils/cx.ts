/**
 * 轻量 className 合并工具，专门配合 *.module.scss 与外部传入的 className 使用。
 */
export function cx(
  ...classes: ReadonlyArray<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/** @ui-sdk 组件槽位支持的类名类型（既支持普通字符串，也支持按组件状态动态计算） */
export type PartClassName<S = unknown> =
  | string
  | ((state: S) => string | undefined)
  | undefined;

/**
 * 合并内部基础类名与外部传入的 PartClassName，完整保留 @ui-sdk 的状态函数式 className 能力。
 */
export function mergeClassName<S>(
  base: string | false | null | undefined,
  user: PartClassName<S>,
): string | ((state: S) => string) {
  if (typeof user === "function") {
    return (state: S) => cx(base, user(state));
  }
  return cx(base, user);
}
