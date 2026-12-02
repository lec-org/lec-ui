"use client";

import {
  createContext,
  useContext,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import type { ChartCursorBinding, ChartCursorController } from "@tanstack/charts";
import { createChartCursor, cursorHost } from "@tanstack/charts/cursor";

interface ChartSyncRegistry {
  getController: (group: string) => ChartCursorController<any, any>;
}

const ChartSyncContext = createContext<ChartSyncRegistry | null>(null);

export interface ChartSyncProviderProps {
  /** 需要共享游标联动的多张图表子树 */
  children: ReactNode;
}

/**
 * 多图联动游标上下文（对标 Apple Dashboard 多图表同步擦洗体验）：
 * 包裹任意数量的 `@lec-space/ui/charts` 图表并赋予相同 `syncGroup`，
 * 悬停或键盘导览其中一张图表时，同组其余图表自动同步十字标尺与读数状态。
 */
export function ChartSyncProvider({ children }: ChartSyncProviderProps) {
  const controllersRef = useRef<Map<string, ChartCursorController<any, any>>>(
    new Map(),
  );

  const registry = useMemo<ChartSyncRegistry>(
    () => ({
      getController(group: string) {
        let controller = controllersRef.current.get(group);
        if (!controller) {
          controller = createChartCursor();
          controllersRef.current.set(group, controller);
        }
        return controller;
      },
    }),
    [],
  );

  return (
    <ChartSyncContext.Provider value={registry}>
      {children}
    </ChartSyncContext.Provider>
  );
}

/**
 * 根据 `syncGroup` 生成 `@tanstack/charts` 游标绑定对象；
 * 未置于 `<ChartSyncProvider>` 内或未传 `syncGroup` 时返回 `undefined`。
 */
export function useChartSyncCursor(
  syncGroup?: string,
  match: "x" | "y" | "xy" = "x",
): ChartCursorBinding<any, any, any> | undefined {
  const registry = useContext(ChartSyncContext);
  return useMemo(() => {
    if (!registry || !syncGroup) return undefined;
    return {
      use: cursorHost,
      controller: registry.getController(syncGroup),
      mode: "focus" as const,
      match,
      pin: false,
    };
  }, [registry, syncGroup, match]);
}
