"use client";

import { Switch as SwitchControl } from "@ui-sdk/react/switch";
import { useId, useRef, useState, type PointerEvent, type ReactNode } from "react";

import {
  SPRINGS,
  clamp,
  stepSpring,
  type Rgb,
  type Spring,
} from "../../engine/engine";
import {
  TRACK_OPTICS,
  computePressedLens,
  drawPillTrack,
  scaleTrackOptics,
  useGlassTrack,
} from "../../engine/glass-track";
import { cx } from "../../utils/cx";
import styles from "./switch.module.scss";

export type GlassSwitchSize = "sm" | "md" | "lg";

export interface GlassSwitchProps {
  /** 受控开关状态。 */
  checked?: boolean;
  /** 非受控初始状态。 */
  defaultChecked?: boolean;
  /** 状态变更回调。 */
  onCheckedChange?: (checked: boolean) => void;
  /** 关联文案标签。 */
  label?: ReactNode;
  /** 辅助说明文案。 */
  description?: ReactNode;
  /** 开启态轨道强调色（支持任意 hex / rgb，默认跟随 `--lg-brand`）。 */
  color?: string;
  /** 尺寸阶梯：`sm`(22px) / `md`(28px) / `lg`(36px)。 */
  size?: GlassSwitchSize;
  /** 标签位置，默认位于开关右侧。 */
  labelSide?: "left" | "right";
  /** 禁用状态。 */
  disabled?: boolean;
  /** 表单字段名。 */
  name?: string;
  /** 按下时透镜相对静止旋钮的放大倍率（默认 1.55）。 */
  lensScale?: number;
  /** 边缘折射强度（默认 26）。 */
  refraction?: number;
  /** 切换落位回弹度（0–0.8，默认 0.3）。 */
  knobBounce?: number;
  className?: string;
}

/** 60 设计单位高轨道 + 51 单位磨砂旋钮（经典 iOS 液态开关比例）。 */
const TRACK = { w: 137, h: 60 };
const KNOB = { w: 81, h: 51 };
const PAD = (TRACK.h - KNOB.h) / 2;
const MARGIN = { x: 60, top: 50, bottom: 130 };
const HEIGHTS: Record<GlassSwitchSize, number> = { sm: 22, md: 28, lg: 36 };
const KNOB_CENTER: Rgb = [1, 1, 1];
const KNOB_EDGE: Rgb = [0.914, 0.922, 0.937];

/**
 * 液态玻璃开关原子（Flip）。
 *
 * 行为由 `@ui-sdk/react/switch` 托管（键盘、标签关联、原生隐藏表单 input）；
 * 渲染直接运行在共享原生 WebGL2 引擎（零 `three` 依赖）：点击或横向拖拽旋钮时，
 * 旋钮化作通透放大玻璃透镜滑过轨道并折射下方色彩。
 */
export function GlassSwitch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  description,
  color,
  size = "md",
  labelSide = "right",
  disabled = false,
  name,
  lensScale = 1.55,
  refraction = 26,
  knobBounce = 0.3,
  className,
}: GlassSwitchProps) {
  const id = useId();
  const isControlled = checked !== undefined;
  const [innerOn, setInnerOn] = useState(defaultChecked);
  const on = isControlled ? checked : innerOn;

  const commit = (next: boolean) => {
    if (!isControlled) setInnerOn(next);
    onCheckedChange?.(next);
  };

  const unit = HEIGHTS[size] / TRACK.h;
  const w = TRACK.w * unit;
  const h = TRACK.h * unit;
  const travel = TRACK.w - KNOB.w - PAD * 2;
  const canvasW = (TRACK.w + MARGIN.x * 2) * unit;
  const canvasH = (TRACK.h + MARGIN.top + MARGIN.bottom) * unit;

  const sim = useRef({
    pos: { x: on ? 1 : 0, v: 0 } as Spring,
    press: { x: 0, v: 0 } as Spring,
    pressed: false,
    dragPos: null as number | null,
  });
  const drag = useRef<{
    startX: number;
    startPos: number;
    moved: boolean;
  } | null>(null);
  const pointerToggled = useRef(false);

  const { canvasRef, wake } = useGlassTrack({
    left: -MARGIN.x * unit,
    top: -MARGIN.top * unit,
    width: canvasW,
    height: canvasH,
    unit,
    deps: [on, size, color, lensScale, refraction, knobBounce],
    step(dt, reduced) {
      const s = sim.current;
      const target = s.dragPos ?? (on ? 1 : 0);
      if (reduced) {
        s.pos = { x: target, v: 0 };
        s.press = { x: s.pressed ? 1 : 0, v: 0 };
        return false;
      }
      const travelling = s.dragPos === null && Math.abs(s.pos.x - target) > 0.08;
      const a =
        s.dragPos !== null
          ? stepSpring(s.pos, target, { omega: 40, zeta: 1 }, dt)
          : stepSpring(
              s.pos,
              target,
              { omega: 15, zeta: Math.max(0.1, 1 - knobBounce) },
              dt,
            );
      const b = stepSpring(
        s.press,
        s.pressed || travelling ? 1 : 0,
        SPRINGS.press,
        dt,
      );
      return a || b;
    },
    getLens() {
      const s = sim.current;
      const k = (KNOB.h * lensScale) / 120;
      const optics = {
        ...scaleTrackOptics(TRACK_OPTICS, k),
        refraction,
        cornerRadius: 999,
      };
      const lens = computePressedLens(
        s.press.x,
        KNOB,
        { w: KNOB.w * lensScale, h: KNOB.h * lensScale },
        1,
        optics,
      );
      return {
        ...lens,
        x: MARGIN.x + PAD + KNOB.w / 2 + s.pos.x * travel,
        y: MARGIN.top + TRACK.h / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
        frostCenter: KNOB_CENTER,
        frostEdge: KNOB_EDGE,
      };
    },
    paintBack(bg, tokens) {
      const s = sim.current;
      drawPillTrack(bg, {
        x: MARGIN.x * unit,
        y: (MARGIN.top + TRACK.h / 2) * unit,
        length: w,
        height: h,
        fillEnd: (MARGIN.x + TRACK.w) * unit,
        track: tokens.track,
        accent: color ?? tokens.accent,
        fillOpacity: clamp(s.pos.x, 0, 1),
      });
    },
  });

  const localX = (e: PointerEvent<HTMLButtonElement>) =>
    e.clientX - e.currentTarget.getBoundingClientRect().left;

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    sim.current.pressed = true;
    drag.current = { startX: localX(e), startPos: on ? 1 : 0, moved: false };
    wake();
  };

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = localX(e) - d.startX;
    if (!d.moved && Math.abs(dx) < 3) return;
    d.moved = true;
    sim.current.dragPos = clamp(d.startPos + dx / (travel * unit), 0, 1);
    wake();
  };

  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    const s = sim.current;
    s.pressed = false;
    if (!d) {
      wake();
      return;
    }
    const next = d.moved ? (s.dragPos ?? 0) > 0.5 : !on;
    s.dragPos = null;
    pointerToggled.current = true;
    commit(next);
    wake();
  };

  const control = (
    <SwitchControl
      id={id}
      checked={on}
      onCheckedChange={(next, details) => {
        if (!pointerToggled.current) {
          commit(next);
          wake();
          return;
        }
        pointerToggled.current = false;
        details.cancel();
      }}
      disabled={disabled}
      name={name}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={styles.control}
      style={{ width: w, height: h }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={styles.canvas}
        style={{
          left: -MARGIN.x * unit,
          top: -MARGIN.top * unit,
          width: canvasW,
          height: canvasH,
        }}
      />
    </SwitchControl>
  );

  if (label == null && description == null) {
    return <span className={cx(styles.wrapper, className)}>{control}</span>;
  }

  return (
    <div
      className={cx(
        styles.wrapper,
        labelSide === "left" && styles.reverse,
        className,
      )}
    >
      {control}
      <label htmlFor={id} className={styles.label}>
        {label != null && <span className={styles.title}>{label}</span>}
        {description != null && (
          <span className={styles.description}>{description}</span>
        )}
      </label>
    </div>
  );
}

export default GlassSwitch;
