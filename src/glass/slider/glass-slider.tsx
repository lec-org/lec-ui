"use client";

import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Slider, SliderThumb, SliderTrack } from "@ui-sdk/react/slider";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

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
  useGlassTrack,
} from "../../engine/glass-track";
import { cx } from "../../utils/cx";
import styles from "./slider.module.scss";

export type GlassSliderSize = "sm" | "md" | "lg" | "xl";

export interface GlassSliderProps {
  /** 受控数值。 */
  value?: number;
  /** 非受控默认值。 */
  defaultValue?: number;
  /** 数值变化回调。 */
  onValueChange?: (value: number) => void;
  /** 最小值（默认 0）。 */
  min?: number;
  /** 最大值（默认 100）。 */
  max?: number;
  /** 步进值（默认 1）。 */
  step?: number;
  /** 标签文本。 */
  label?: ReactNode;
  /** 表单字段名。 */
  name?: string;
  /** 轨道填充色（支持任意 hex / rgb，默认跟随 `--lg-brand`）。 */
  color?: string;
  /** 尺寸阶梯：`sm` / `md` / `lg` / `xl`。 */
  size?: GlassSliderSize;
  /** 轨道左侧图标节点。 */
  startIcon?: ReactNode;
  /** 轨道右侧图标节点。 */
  endIcon?: ReactNode;
  /** 是否显示右侧数值读数（默认显示）。 */
  showValue?: boolean;
  /** 静止态磨砂不透明度（1 = 白色实霜胶囊，0 = 静止也保持通透玻璃；按下时始终通透）。 */
  restFrost?: number;
  /** 边缘折射强度（默认 37）。 */
  refraction?: number;
  /** 色散强度（默认 0.12）。 */
  dispersion?: number;
  /** 拖动速度引起的胶囊拉伸系数（默认 3）。 */
  motionStretch?: number;
  /** 禁用状态。 */
  disabled?: boolean;
  className?: string;
}

const TRACK = 32;
const LENS = { w: 245, h: 120 };
const REST = { w: 132, h: 68 };
const PRESS_LEAD = 22;
const MARGIN = { x: 80, top: 80, bottom: 220 };
const TRACK_HEIGHTS: Record<GlassSliderSize, number> = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 26,
};
const THUMB_CENTER: Rgb = [1, 1, 1];
const THUMB_EDGE: Rgb = [0.914, 0.922, 0.937];

/**
 * 液态玻璃范围滑块原子（Slide）。
 *
 * 行为由 `@ui-sdk/react/slider` 托管（键盘方向键/PageUp/Home/End、表单隐藏 input、无障碍值读数）；
 * 渲染直接运行在共享原生 WebGL2 引擎（零 `three` 依赖）：按住时滑块展开为宽大透明放大透镜，
 * 快速滑动时随速度动态拉伸变形，松手后柔和回弹雾化。
 */
export function GlassSlider({
  value,
  defaultValue = 50,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  name,
  color,
  size = "md",
  startIcon,
  endIcon,
  showValue = true,
  restFrost = 1,
  refraction = 37,
  dispersion = 0.12,
  motionStretch = 3,
  disabled = false,
  className,
}: GlassSliderProps) {
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = useState(defaultValue);
  const current = isControlled ? value : innerValue;

  const commit = (next: number) => {
    if (!isControlled) setInnerValue(next);
    onValueChange?.(next);
  };

  const trackRef = useRef<HTMLDivElement>(null);
  const [areaW, setAreaW] = useState(260);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => {
      const next = el.offsetWidth;
      if (next > 0) setAreaW(next);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const unit = TRACK_HEIGHTS[size] / TRACK;
  const length = Math.max(areaW / unit, 1);
  const areaH = REST.h * unit + 8;
  const fraction = max > min ? clamp((current - min) / (max - min), 0, 1) : 0;
  const canvasW = areaW + MARGIN.x * 2 * unit;
  const canvasH = (MARGIN.top + MARGIN.bottom) * unit;

  const sim = useRef({
    value: { x: fraction, v: 0 } as Spring,
    press: { x: 0, v: 0 } as Spring,
    stretch: 0,
    pressed: false,
  });
  const drag = useRef<{ startX: number; startFraction: number } | null>(null);
  const optics = { ...TRACK_OPTICS, refraction, dispersion };

  const glassCenter = () => {
    const s = sim.current;
    const lens = computePressedLens(s.press.x, REST, LENS, restFrost, optics);
    const pc = clamp(s.press.x, 0, 1);
    const inset = lens.hx * (1 - 0.44 * pc);
    return {
      lens,
      x: Math.min(
        length - inset,
        Math.max(inset, s.value.x * length - PRESS_LEAD * pc),
      ),
    };
  };

  const { canvasRef, wake } = useGlassTrack({
    left: -MARGIN.x * unit,
    top: areaH / 2 - MARGIN.top * unit,
    width: canvasW,
    height: canvasH,
    unit,
    deps: [current, areaW, size, color, restFrost, refraction, dispersion],
    step(dt, reduced) {
      const s = sim.current;
      const pressTarget = s.pressed ? 1 : 0;
      if (reduced) {
        s.value = { x: fraction, v: 0 };
        s.press = { x: pressTarget, v: 0 };
        s.stretch = 0;
        return false;
      }
      const moving = stepSpring(s.value, fraction, { omega: 30, zeta: 1 }, dt);
      const speed = s.value.v * length;
      const stretch = clamp(speed * 3e-5 * motionStretch, -0.04, 0.04);
      s.stretch += (stretch - s.stretch) * Math.min(1, dt * 18);
      const pressing = stepSpring(s.press, pressTarget, SPRINGS.press, dt);
      return moving || pressing || Math.abs(s.stretch) > 1e-4;
    },
    getLens() {
      const s = sim.current;
      const { lens, x } = glassCenter();
      return {
        ...lens,
        x: MARGIN.x + x,
        y: MARGIN.top,
        stretchX: 1 + Math.abs(s.stretch),
        stretchY: 1 - Math.abs(s.stretch) * 0.45,
        shiftX: s.stretch * -60,
        frostCenter: THUMB_CENTER,
        frostEdge: THUMB_EDGE,
      };
    },
    paintBack(bg, tokens) {
      const s = sim.current;
      drawPillTrack(bg, {
        x: MARGIN.x * unit,
        y: MARGIN.top * unit,
        length: areaW,
        height: TRACK * unit,
        fillEnd: (MARGIN.x + s.value.x * length) * unit,
        track: tokens.track,
        accent: color ?? tokens.accent,
      });
    },
  });

  const setFraction = (f: number) => {
    const raw = min + clamp(f, 0, 1) * (max - min);
    commit(Math.min(max, Math.max(min, Math.round(raw / step) * step)));
    wake();
  };

  const localX = (e: PointerEvent<HTMLDivElement>) =>
    e.clientX - e.currentTarget.getBoundingClientRect().left;

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    sim.current.pressed = true;
    const x = localX(e);
    const { lens, x: gx } = glassCenter();
    let start = fraction;
    if (Math.abs(x / unit - gx) > lens.hx + 8) {
      start = x / Math.max(areaW, 1);
      setFraction(start);
    }
    drag.current = { startX: x, startFraction: start };
    wake();
    e.preventDefault();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || disabled) return;
    setFraction(d.startFraction + (localX(e) - d.startX) / Math.max(areaW, 1));
  };

  const onPointerUp = () => {
    drag.current = null;
    sim.current.pressed = false;
    wake();
  };

  return (
    <Field className={cx(styles.field, className)}>
      {(label != null || showValue) && (
        <div className={styles.header}>
          {label != null ? (
            <FieldLabel className={styles.label}>{label}</FieldLabel>
          ) : (
            <span />
          )}
          {showValue && (
            <span className={styles.value}>{Math.round(current)}</span>
          )}
        </div>
      )}
      <Slider
        value={current}
        onValueChange={(next) => {
          commit(next as number);
          wake();
        }}
        min={min}
        max={max}
        step={step}
        largeStep={(max - min) / 10}
        disabled={disabled}
        name={name}
        className={styles.slider}
      >
        {startIcon != null && <span className={styles.icon}>{startIcon}</span>}
        <SliderTrack
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className={styles.track}
          style={{ height: areaH }}
        >
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={styles.canvas}
            style={{
              left: -MARGIN.x * unit,
              top: areaH / 2 - MARGIN.top * unit,
              width: canvasW,
              height: canvasH,
            }}
          />
          <SliderThumb className={styles.thumb} />
        </SliderTrack>
        {endIcon != null && <span className={styles.icon}>{endIcon}</span>}
      </Slider>
    </Field>
  );
}

export default GlassSlider;
