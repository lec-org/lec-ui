"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { GlassLayer, type GlassOptics } from "../../engine/glass-layer";
import { Badge, isBadgeElement } from "../../primitives/badge";
import { cx } from "../../utils/cx";
import styles from "./dock.module.scss";

type DockEntry =
  | { kind: "item"; slot: HTMLDivElement; btn: HTMLButtonElement }
  | { kind: "separator"; el: HTMLSpanElement };

type DockTooltipMode = "popover" | "native";

interface DockContextValue {
  tooltipMode: DockTooltipMode;
  registerItem: (
    slot: HTMLDivElement | null,
    btn: HTMLButtonElement | null,
  ) => () => void;
  registerSeparator: (el: HTMLSpanElement | null) => () => void;
}

const DockContext = createContext<DockContextValue>({
  tooltipMode: "popover",
  registerItem: () => () => {},
  registerSeparator: () => () => {},
});

function entryNode(entry: DockEntry): HTMLElement {
  return entry.kind === "item" ? entry.slot : entry.el;
}

export interface GlassDockProps extends ComponentPropsWithoutRef<"div"> {
  /** 原生视图旁使用系统提示，避免跨视图裁切。 */
  tooltipMode?: DockTooltipMode;
  /** 停靠栏排列方向，默认 horizontal */
  orientation?: "horizontal" | "vertical";
  /** 图标基础边长（px），默认 44 */
  baseSize?: number;
  /** 指针悬停时的最大近距放大倍率，默认 1.52（设为 1 可禁用放大） */
  magnification?: number;
  /** 近距放大影响半径（px），默认 148（覆盖左右约 2.5~3 个图标） */
  distance?: number;
  /** 是否持续追踪背后流动背景，默认 false */
  live?: boolean;
  /** 磨砂模糊半径（px），默认 5 */
  blur?: number;
  /** 着霜浓度（0–1），默认 0.65 */
  tint?: number;
  /** 光学细调参数 */
  optics?: GlassOptics;
}

/**
 * 悬浮液态停靠栏原子（1:1 对标 macOS 27 原生 `Dock` + `Dock Icon` 物理模型）。
 *
 * 原生体验与性能优化关键：
 * 1. **托盘高度锁定 + 宽度对称舒展**：独立玻璃托盘层固定高度，按总放大增量通过纯 GPU `scaleX/scaleY`
 *    向两端对称舒展，零布局重排、零 WebGL2 画布重建。
 * 2. **底边锚定向上破框生长**：图标本体 `transform-origin: center bottom` 向上冲出托盘顶边，
 *    运行指示点与磨砂气泡标签拆出缩放容器外（仅跟随水平 `X`，不放大、不上浮）。
 * 3. **波峰实时跟手 + 入/离场阻尼解耦**：鼠标横扫时波峰零粘滞贴合光标 `X`，仅在移入/移出时做平滑强度起落；
 *    `GlassDockSeparator` 与图标共享有序队列同步平移，杜绝碰撞。
 * 4. **空闲零开销**：静止或悬停不动收敛后自动停止 `rAF`，并尊重 `prefers-reduced-motion: reduce`。
 */
export function GlassDock({
  tooltipMode = "popover",
  orientation = "horizontal",
  baseSize = 44,
  magnification = 1.52,
  distance = 148,
  live = false,
  blur = 5,
  tint = 0.65,
  optics,
  style,
  className,
  children,
  onPointerEnter,
  onPointerMove,
  onPointerLeave,
  ...rest
}: GlassDockProps) {
  const dockRef = useRef<HTMLDivElement>(null);
  const trayRef = useRef<HTMLDivElement>(null);
  const entriesRef = useRef<DockEntry[]>([]);
  const pointerRef = useRef<number | null>(null);
  const smoothPointerRef = useRef<number | null>(null);
  const strengthRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const sync = () => {
      reducedMotionRef.current = mq.matches;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stepAnimation = useCallback(
    (now: number) => {
      rafRef.current = 0;
      const dock = dockRef.current;
      const tray = trayRef.current;
      const entries = entriesRef.current;
      if (!dock || entries.length === 0) {
        lastTimeRef.current = 0;
        return;
      }

      const dt = lastTimeRef.current
        ? Math.min(0.05, Math.max(0.001, (now - lastTimeRef.current) / 1000))
        : 1 / 60;
      lastTimeRef.current = now;

      const isHorizontal = orientation === "horizontal";
      const dockRect = dock.getBoundingClientRect();
      const dockOrigin = isHorizontal ? dockRect.left : dockRect.top;
      const pointer = pointerRef.current;
      const disabled = reducedMotionRef.current || magnification <= 1;

      // 1. 入/离场放大强度系数（0 <-> 1）走时间无关的指数阻尼，60Hz/120Hz 手感一致
      const prevStrength = strengthRef.current;
      const targetStrength = !disabled && pointer !== null ? 1 : 0;
      const strengthRate = targetStrength > prevStrength ? 20 : 15;
      let strength =
        prevStrength +
        (targetStrength - prevStrength) * (1 - Math.exp(-dt * strengthRate));
      if (Math.abs(targetStrength - strength) < 0.002) {
        strength = targetStrength;
      }
      strengthRef.current = strength;

      // 2. 光标相位坐标：初次进入瞬间定位到光标正下方；横扫时高响应近零延迟跟手；离场时原位锁定并平滑回落
      let smoothPointer = smoothPointerRef.current;
      if (!disabled && pointer !== null) {
        if (smoothPointer === null || prevStrength < 0.01) {
          smoothPointer = pointer;
        } else {
          smoothPointer =
            smoothPointer +
            (pointer - smoothPointer) * (1 - Math.exp(-dt * 48));
          if (Math.abs(pointer - smoothPointer) < 0.25) {
            smoothPointer = pointer;
          }
        }
        smoothPointerRef.current = smoothPointer;
      } else if (strength === 0) {
        smoothPointer = null;
        smoothPointerRef.current = null;
      }

      // 3. 按 Hann 余弦钟形曲线计算每个图标的瞬时放大倍率与增量
      const scales: number[] = new Array(entries.length).fill(1);
      const extras: number[] = new Array(entries.length).fill(0);
      let totalExtra = 0;

      if (strength > 0 && smoothPointer !== null) {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          if (entry.kind !== "item") continue;
          const slot = entry.slot;
          const restCenter =
            dockOrigin +
            (isHorizontal
              ? slot.offsetLeft + slot.offsetWidth / 2
              : slot.offsetTop + slot.offsetHeight / 2);
          const delta = Math.abs(smoothPointer - restCenter);
          if (delta < distance) {
            const weight = 0.5 * (1 + Math.cos((Math.PI * delta) / distance));
            const s = 1 + (magnification - 1) * strength * weight;
            const extra = baseSize * (s - 1);
            scales[i] = s;
            extras[i] = extra;
            totalExtra += extra;
          }
        }
      }

      // 4. 独立玻璃托盘层：高度固定不变，仅沿主轴对称伸展，零重排、零 WebGL2 画布重建
      if (tray) {
        const restSpan = isHorizontal ? dock.offsetWidth : dock.offsetHeight;
        if (totalExtra < 0.05 || restSpan <= 0) {
          tray.style.transform = "";
        } else {
          const trayScale = (restSpan + totalExtra) / restSpan;
          tray.style.transform = isHorizontal
            ? `scaleX(${trayScale.toFixed(4)})`
            : `scaleY(${trayScale.toFixed(4)})`;
        }
      }

      // 5. 图标槽位与分隔线按严格 DOM 顺序对称让位，保持相邻间隙与托盘两端留白像素级恒定
      let accum = 0;
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        if (entry.kind === "separator") {
          const offset = accum - totalExtra / 2;
          if (Math.abs(offset) < 0.05) {
            entry.el.style.transform = "";
          } else {
            entry.el.style.transform = isHorizontal
              ? `translate3d(${offset.toFixed(2)}px, 0, 0)`
              : `translate3d(0, ${offset.toFixed(2)}px, 0)`;
          }
          continue;
        }

        const s = scales[i];
        const extra = extras[i];
        const offset = accum + extra / 2 - totalExtra / 2;
        accum += extra;

        // 槽位仅做平移（不缩放），保证运行指示点与气泡标签尺寸恒定且水平精准居中
        if (Math.abs(offset) < 0.05) {
          entry.slot.style.transform = "";
        } else {
          entry.slot.style.transform = isHorizontal
            ? `translate3d(${offset.toFixed(2)}px, 0, 0)`
            : `translate3d(0, ${offset.toFixed(2)}px, 0)`;
        }

        // 图标本体以 bottom center 为锚点向上破框生长
        if (Math.abs(s - 1) < 0.0005) {
          entry.btn.style.transform = "";
          entry.slot.style.removeProperty("--lg-dock-grow");
        } else {
          entry.btn.style.transform = `scale(${s.toFixed(4)})`;
          entry.slot.style.setProperty("--lg-dock-grow", `${extra.toFixed(2)}px`);
        }
      }

      const needsNextFrame =
        strength !== targetStrength ||
        (!disabled && pointer !== null && smoothPointer !== pointer);

      if (needsNextFrame) {
        rafRef.current = requestAnimationFrame(stepAnimation);
      } else {
        lastTimeRef.current = 0;
      }
    },
    [baseSize, distance, magnification, orientation],
  );

  const wake = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(stepAnimation);
    }
  }, [stepAnimation]);

  const sortEntries = useCallback(() => {
    entriesRef.current.sort((a, b) => {
      const pos = entryNode(a).compareDocumentPosition(entryNode(b));
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return 0;
    });
  }, []);

  const registerItem = useCallback(
    (slot: HTMLDivElement | null, btn: HTMLButtonElement | null) => {
      if (!slot || !btn) return () => {};
      const entry: DockEntry = { kind: "item", slot, btn };
      entriesRef.current.push(entry);
      sortEntries();
      return () => {
        entriesRef.current = entriesRef.current.filter((item) => item !== entry);
      };
    },
    [sortEntries],
  );

  const registerSeparator = useCallback(
    (el: HTMLSpanElement | null) => {
      if (!el) return () => {};
      const entry: DockEntry = { kind: "separator", el };
      entriesRef.current.push(entry);
      sortEntries();
      return () => {
        entriesRef.current = entriesRef.current.filter((item) => item !== entry);
      };
    },
    [sortEntries],
  );

  const rootStyle: CSSProperties = {
    "--lg-dock-base": `${baseSize}px`,
    "--lg-dock-overhang": `${Math.max(0, Math.round(baseSize * (magnification - 1) + 4))}px`,
    ...style,
  } as CSSProperties;

  return (
    <DockContext.Provider value={{ tooltipMode, registerItem, registerSeparator }}>
      <div
        ref={dockRef}
        role="toolbar"
        aria-orientation={orientation}
        style={rootStyle}
        className={cx(
          styles.root,
          orientation === "vertical" && styles.vertical,
          className,
        )}
        onPointerEnter={(e) => {
          if (dockRef.current) dockRef.current.dataset.active = "";
          pointerRef.current =
            orientation === "horizontal" ? e.clientX : e.clientY;
          wake();
          onPointerEnter?.(e);
        }}
        onPointerMove={(e) => {
          if (dockRef.current && !("active" in dockRef.current.dataset)) {
            dockRef.current.dataset.active = "";
          }
          pointerRef.current =
            orientation === "horizontal" ? e.clientX : e.clientY;
          wake();
          onPointerMove?.(e);
        }}
        onPointerLeave={(e) => {
          if (dockRef.current) delete dockRef.current.dataset.active;
          pointerRef.current = null;
          wake();
          onPointerLeave?.(e);
        }}
        {...rest}
      >
        <div
          ref={trayRef}
          aria-hidden="true"
          data-glass-host=""
          style={{ position: "absolute" }}
          className={styles.tray}
        >
          <GlassLayer
            material="clear"
            live={live}
            blur={blur}
            tint={tint}
            swell={false}
            optics={optics}
          />
        </div>
        {children}
      </div>
    </DockContext.Provider>
  );
}

export interface GlassDockItemProps extends ComponentPropsWithoutRef<"button"> {
  /** 悬停/聚焦时在上方展示的应用或工具名称 */
  label: string;
  /** 图标或彩色应用徽章内容 */
  icon: ReactNode;
  /** 是否显示底部“运行中”指示小圆点 */
  active?: boolean;
  /** 右上角未读数量或提示角标 */
  badge?: ReactNode;
}

/** 液态停靠栏单个应用/工具图标项 */
export function GlassDockItem({
  label,
  icon,
  active = false,
  badge,
  type = "button",
  className,
  ...rest
}: GlassDockItemProps) {
  const { registerItem, tooltipMode } = useContext(DockContext);
  const slotRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(
    () => registerItem(slotRef.current, btnRef.current),
    [registerItem],
  );

  return (
    <div ref={slotRef} className={styles.slot}>
      {tooltipMode === "popover" && (
        <span className={styles.tooltip} aria-hidden="true">{label}</span>
      )}
      <button
        ref={btnRef}
        type={type}
        title={tooltipMode === "native" ? label : undefined}
        aria-label={label}
        data-active={active ? "" : undefined}
        className={cx(styles.item, className)}
        {...rest}
      >
        {icon}
        {badge != null && (
          <span className={styles.badgeAnchor}>
            {isBadgeElement(badge) ? (
              badge
            ) : typeof badge === "number" ? (
              <Badge count={badge} size="sm" />
            ) : (
              <Badge content={badge} size="sm" />
            )}
          </span>
        )}
      </button>
      {active && <span className={styles.activeDot} aria-hidden="true" />}
    </div>
  );
}

/** 停靠栏分组分割线（同步参与水平/垂直让位队列） */
export function GlassDockSeparator({
  className,
  ...rest
}: ComponentPropsWithoutRef<"span">) {
  const { registerSeparator } = useContext(DockContext);
  const sepRef = useRef<HTMLSpanElement>(null);

  useEffect(() => registerSeparator(sepRef.current), [registerSeparator]);

  return (
    <span
      ref={sepRef}
      role="separator"
      className={cx(styles.separator, className)}
      {...rest}
    />
  );
}
