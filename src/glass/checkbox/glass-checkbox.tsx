"use client";

import { Checkbox as CheckboxControl } from "@ui-sdk/react/checkbox";
import { useId, useRef, useState, type ReactNode } from "react";

import { SPRINGS, clamp, stepSpring, type Spring } from "../../engine/engine";
import {
  TRACK_OPTICS,
  computePressedLens,
  drawRoundRect,
  scaleTrackOptics,
  useGlassTrack,
} from "../../engine/glass-track";
import { cx } from "../../utils/cx";
import styles from "./checkbox.module.scss";

export type GlassCheckboxSize = "sm" | "md" | "lg";
export type GlassCheckboxShape = "rounded" | "circle";

export interface GlassCheckboxProps {
  /** 受控勾选态。 */
  checked?: boolean;
  /** 非受控默认勾选态。 */
  defaultChecked?: boolean;
  /** 勾选变更回调。 */
  onCheckedChange?: (checked: boolean) => void;
  /** 文案标签。 */
  label?: ReactNode;
  /** 辅助说明文案。 */
  description?: ReactNode;
  /** 勾选强调色（支持任意 hex / rgb，默认跟随 `--lg-brand`）。 */
  color?: string;
  /** 形态：`rounded` 圆角方框 或 `circle` 圆形。 */
  shape?: GlassCheckboxShape;
  /** 尺寸阶梯：`sm`(16px) / `md`(18px) / `lg`(22px)。 */
  size?: GlassCheckboxSize;
  /** 禁用状态。 */
  disabled?: boolean;
  /** 表单字段名。 */
  name?: string;
  /** 按下时玻璃帽膨胀倍率（默认 1.18）。 */
  swell?: number;
  className?: string;
}

/** 逻辑交互盒尺寸（微距玻璃帽在此基础上外扩 `CAP` 倍以呈现边缘折射倒角）。 */
const BOX_SIZES: Record<GlassCheckboxSize, number> = { sm: 16, md: 18, lg: 22 };
const BOX = 100;
const MARGIN = { x: 40, top: 40, bottom: 120 };
/** 静止态玻璃帽外扩比例（兼顾微距玻璃折射边缘与行内视觉克制）。 */
const CAP = 1.14;
const REST_BEND = 0.55;

/**
 * 液态玻璃复选框原子（Tick）。
 *
 * 行为由 `@ui-sdk/react/checkbox` 托管；渲染运行在统一原生 WebGL2 引擎（零 `three` 依赖）：
 * 静止状态下即覆盖一层晶莹玻璃帽，勾选时下方色块与对勾描边在玻璃下实时折射展开。
 */
export function GlassCheckbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  description,
  color,
  shape = "rounded",
  size = "md",
  disabled = false,
  name,
  swell = 1.18,
  className,
}: GlassCheckboxProps) {
  const id = useId();
  const isControlled = checked !== undefined;
  const [innerOn, setInnerOn] = useState(defaultChecked);
  const on = isControlled ? checked : innerOn;

  const commit = (next: boolean) => {
    if (!isControlled) setInnerOn(next);
    onCheckedChange?.(next);
  };

  const box = BOX_SIZES[size];
  const radius = shape === "circle" ? BOX / 2 : 30;
  const unit = box / BOX;
  const canvasW = (BOX + MARGIN.x * 2) * unit;
  const canvasH = (BOX + MARGIN.top + MARGIN.bottom) * unit;

  const pressedRef = useRef(false);
  const sim = useRef({
    fill: { x: on ? 1 : 0, v: 0 } as Spring,
    press: { x: 0, v: 0 } as Spring,
  });

  const { canvasRef, wake } = useGlassTrack({
    left: -MARGIN.x * unit,
    top: -MARGIN.top * unit,
    width: canvasW,
    height: canvasH,
    unit,
    deps: [on, size, shape, color, swell],
    step(dt, reduced) {
      const s = sim.current;
      if (reduced) {
        s.fill = { x: on ? 1 : 0, v: 0 };
        s.press = { x: pressedRef.current ? 1 : 0, v: 0 };
        return false;
      }
      const a = stepSpring(s.fill, on ? 1 : 0, { omega: 18, zeta: 1 }, dt);
      const b = stepSpring(
        s.press,
        pressedRef.current ? 1 : 0,
        SPRINGS.press,
        dt,
      );
      return a || b;
    },
    getLens() {
      const s = sim.current;
      const scaled = scaleTrackOptics(TRACK_OPTICS, (BOX * CAP * swell) / 120);
      const optics = {
        ...scaled,
        restRefraction: scaled.refraction * REST_BEND,
        cornerRadius: radius * CAP * swell,
      };
      const lens = computePressedLens(
        s.press.x,
        { w: BOX * CAP, h: BOX * CAP },
        { w: BOX * CAP * swell, h: BOX * CAP * swell },
        0,
        optics,
      );
      // 限制圆角半径严格小于半边长，避免圆形形态在 SDF 边界出现奇异法线点
      lens.radius = Math.min(
        radius * (lens.hy / (BOX / 2)),
        Math.min(lens.hx, lens.hy) - 0.5,
      );
      return {
        ...lens,
        x: MARGIN.x + BOX / 2,
        y: MARGIN.top + BOX / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
      };
    },
    paintBack(bg, tokens) {
      const s = sim.current;
      const x = MARGIN.x * unit;
      const y = MARGIN.top * unit;
      const r = (radius / BOX) * box;

      drawRoundRect(bg, x, y, box, box, r);
      bg.fillStyle = tokens.well;
      bg.fill();

      const p = clamp(s.fill.x, 0, 1);
      if (p > 0) {
        bg.save();
        bg.globalAlpha = p;
        drawRoundRect(bg, x, y, box, box, r);
        bg.fillStyle = color ?? tokens.accent;
        bg.fill();
        bg.restore();

        // 对勾描边随填充进度一笔划出，位于玻璃帽之下接受实时折射
        const cx = x + box / 2;
        const cy = y + box / 2;
        const pts = [
          [cx - 0.27 * box, cy + 0.02 * box],
          [cx - 0.08 * box, cy + 0.2 * box],
          [cx + 0.29 * box, cy - 0.2 * box],
        ] as const;
        const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
        const l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
        bg.save();
        bg.strokeStyle = "#ffffff";
        bg.lineWidth = box * 0.13;
        bg.lineCap = "round";
        bg.lineJoin = "round";
        bg.setLineDash([l1 + l2, l1 + l2]);
        bg.lineDashOffset = (l1 + l2) * (1 - p);
        bg.beginPath();
        bg.moveTo(pts[0][0], pts[0][1]);
        bg.lineTo(pts[1][0], pts[1][1]);
        bg.lineTo(pts[2][0], pts[2][1]);
        bg.stroke();
        bg.restore();
      }
    },
  });

  const setPressed = (value: boolean) => {
    if (pressedRef.current === value) return;
    pressedRef.current = value;
    wake();
  };

  return (
    <div className={cx(styles.wrapper, className)}>
      <CheckboxControl
        id={id}
        checked={on}
        onCheckedChange={(next) => {
          commit(next === true);
          wake();
        }}
        disabled={disabled}
        name={name}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        className={styles.control}
        style={{
          width: box,
          height: box,
          borderRadius: shape === "circle" ? box / 2 : box * 0.3,
        }}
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
      </CheckboxControl>
      {(label != null || description != null) && (
        <label htmlFor={id} className={styles.label} style={{ minHeight: box }}>
          {label != null && <span className={styles.title}>{label}</span>}
          {description != null && (
            <span className={styles.description}>{description}</span>
          )}
        </label>
      )}
    </div>
  );
}

export default GlassCheckbox;
