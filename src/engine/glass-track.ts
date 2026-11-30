"use client";

import { useEffect, useRef } from "react";

import {
  clamp,
  getGlassEngine,
  lerp,
  surfaceColorOf,
  type GlassLens,
  type GlassView,
  type Rgb,
} from "./engine";

/**
 * 轨道微距玻璃控件的共享主题 Token（从 CSS 变量实时读取，兼容浅/深色主题）。
 */
export interface TrackTokens {
  surface: Rgb;
  track: string;
  accent: string;
  well: string;
  frostCenter: Rgb;
  frostEdge: Rgb;
}

export interface TrackOptics {
  refraction: number;
  restRefraction: number;
  bevelWidth: number;
  cornerRadius: number;
  magnification: number;
  dispersion: number;
  blurCenter: number;
  blurEdge: number;
  frostBlur: number;
  rimIntensity: number;
  topReflection: number;
  innerShading: number;
  causticStrength: number;
  shadowOpacity: number;
  shadowSoftness: number;
  shadowOffset: number;
}

/** 同步 bilalgursen/liquid-glass Hero Slider 精确光学参数（120 设计单位基准）。 */
export const TRACK_OPTICS: TrackOptics = {
  refraction: 37,
  restRefraction: 6,
  bevelWidth: 62,
  cornerRadius: 126,
  magnification: 0,
  dispersion: 0.12,
  blurCenter: 0.35,
  blurEdge: 2.2,
  frostBlur: 4,
  rimIntensity: 0.55,
  topReflection: 0.3,
  innerShading: 0.1,
  causticStrength: 0.08,
  shadowOpacity: 0.12,
  shadowSoftness: 34,
  shadowOffset: 22,
};

export interface TrackLensState {
  /** 透镜中心（设计单位）。 */
  x: number;
  y: number;
  /** 透镜半宽高（设计单位）。 */
  hx: number;
  hy: number;
  radius: number;
  bevel: number;
  refract: number;
  mag: number;
  disp: number;
  blurCenter: number;
  blurEdge: number;
  frost: number;
  /** 光学强度（0 = 扁平静止磨砂，1 = 全亮透明玻璃）。 */
  strength: number;
  shadowOpacity: number;
  shadowSoftness: number;
  shadowOffset: number;
  stretchX: number;
  stretchY: number;
  shiftX: number;
  frostCenter?: Rgb;
  frostEdge?: Rgb;
}

export function scaleTrackOptics(o: TrackOptics, k: number): TrackOptics {
  return {
    ...o,
    refraction: o.refraction * k,
    restRefraction: o.restRefraction * k,
    bevelWidth: o.bevelWidth * k,
    shadowSoftness: o.shadowSoftness * k,
    shadowOffset: o.shadowOffset * k,
  };
}

/** 计算从静止磨砂胶囊到按压透明放大透镜的连续插值状态。 */
export function computePressedLens(
  press: number,
  rest: { w: number; h: number },
  lens: { w: number; h: number },
  frostAtRest: number,
  o: TrackOptics = TRACK_OPTICS,
): Omit<TrackLensState, "x" | "y" | "stretchX" | "stretchY" | "shiftX"> {
  const p = clamp(press, -0.12, 1.15);
  const pc = clamp(press, 0, 1);
  const hx = lerp(rest.w / 2, lens.w / 2, p);
  const hy = lerp(rest.h / 2, lens.h / 2, p);
  const frost = frostAtRest * (1 - pc);
  const clear = 1 - frost;
  return {
    hx,
    hy,
    radius: Math.min(lerp(rest.h / 2, o.cornerRadius, pc), Math.min(hx, hy) - 1),
    bevel: Math.max(lerp(rest.h * 0.42, o.bevelWidth, pc), 2),
    refract: lerp(o.restRefraction, o.refraction, pc) * lerp(0.06, 1, clear),
    mag: o.magnification * pc,
    disp: o.dispersion * clear,
    blurCenter: lerp(o.blurCenter, o.frostBlur, frost),
    blurEdge: lerp(o.blurEdge, o.frostBlur, frost),
    frost,
    strength: clear,
    shadowOpacity: o.shadowOpacity * lerp(0.55, 1, pc),
    shadowSoftness: o.shadowSoftness * lerp(0.6, 1, pc),
    shadowOffset: o.shadowOffset * lerp(0.5, 1, pc),
  };
}

/** 圆角矩形路径辅助。 */
export function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.roundRect(x, y, Math.max(w, 0), Math.max(h, 0), rr);
}

/** 绘制滑块/开关共享胶囊轨道与选中高亮填充。 */
export function drawPillTrack(
  ctx: CanvasRenderingContext2D,
  options: {
    x: number;
    y: number;
    length: number;
    height: number;
    fillEnd: number;
    track: string;
    accent: string;
    fillOpacity?: number;
  },
): void {
  const { x, y, length, height, fillEnd, track, accent } = options;
  drawRoundRect(ctx, x, y - height / 2, length, height, height / 2);
  ctx.fillStyle = track;
  ctx.fill();

  const end = Math.max(x + height, fillEnd);
  const opacity = options.fillOpacity ?? 1;
  if (fillEnd <= x || opacity <= 0) return;
  ctx.save();
  ctx.globalAlpha = opacity;
  drawRoundRect(ctx, x, y - height / 2, end - x, height, height / 2);
  ctx.fillStyle = accent;
  ctx.fill();
  ctx.restore();
}

export interface UseGlassTrackOptions {
  /** 画布偏移与尺寸（CSS px）。 */
  left: number;
  top: number;
  width: number;
  height: number;
  /** 1 设计单位对应的 CSS 像素数。 */
  unit: number;
  /** 每帧推进弹簧，返回 true 时继续下一帧，否则进入 Idle-Stop 零消耗休眠。 */
  step: (dt: number, reducedMotion: boolean) => boolean;
  /** 纯计算当前帧透镜几何与光学参数（零 DOM/Canvas 分配）。 */
  getLens: (tokens: TrackTokens) => TrackLensState | null;
  /** 绘制透镜下方的轨道/底盒背景层（仅在实际重绘帧调用一次）。 */
  paintBack: (bg: CanvasRenderingContext2D, tokens: TrackTokens) => void;
  /** 触发重绘的外部依赖列表（如 checked / value / size / color）。 */
  deps: readonly unknown[];
}

/**
 * 轨道微距玻璃共享 Hook（Switch / Slider / Checkbox 共用）。
 *
 * 直接注册到全页唯一的原生 WebGL2 共享引擎（`getGlassEngine()`），零 `three` 依赖，
 * 享有相同的 Idle-Stop 休眠、视口剔除、主题响应与上下文丢失兜底。
 */
export function useGlassTrack(options: UseGlassTrackOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const latest = useRef(options);
  latest.current = options;
  const wakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    wakeRef.current?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, options.deps);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    const engine = getGlassEngine();
    if (!canvas || !host || !ctx || !engine) return;

    let tokens: TrackTokens = {
      surface: [0.93, 0.93, 0.94],
      track: "#c6c5c9",
      accent: "#3291ff",
      well: "rgba(0, 0, 0, 0.055)",
      frostCenter: [1, 1, 1],
      frostEdge: [0.91, 0.92, 0.94],
    };

    const readTokens = () => {
      const style = getComputedStyle(host);
      const s = engine.resolveColor(surfaceColorOf(host.parentElement));
      const fc = engine.resolveColor(
        style.getPropertyValue("--lg-frost-center").trim() || "#ffffff",
      );
      const fe = engine.resolveColor(
        style.getPropertyValue("--lg-frost-edge").trim() || "#e9ebef",
      );
      tokens = {
        surface: [s[0], s[1], s[2]],
        track: style.getPropertyValue("--lg-track").trim() || "#c6c5c9",
        accent: style.getPropertyValue("--lg-brand").trim() || "#3291ff",
        well:
          style.getPropertyValue("--lg-well").trim() || "rgba(0, 0, 0, 0.055)",
        frostCenter: [fc[0], fc[1], fc[2]],
        frostEdge: [fe[0], fe[1], fe[2]],
      };
    };

    const view: GlassView = {
      canvas,
      ctx,
      dirty: true,
      visible: false,
      step: (dt, reduced) => latest.current.step(dt, reduced),
      lens: (refresh): GlassLens | null => {
        if (refresh) readTokens();
        const o = latest.current;
        if (o.width < 2 || o.height < 2) return null;
        const state = o.getLens(tokens);
        if (!state) return null;

        const rect = host.getBoundingClientRect();
        const u = o.unit;
        const frostCenter = state.frostCenter ?? tokens.frostCenter;
        const frostEdge = state.frostEdge ?? tokens.frostEdge;

        return {
          left: o.left,
          top: o.top,
          width: o.width,
          height: o.height,
          unit: u,
          cx: state.x * u,
          cy: state.y * u,
          hx: state.hx * u,
          hy: state.hy * u,
          radius: state.radius * u,
          bodyX: 0,
          bevel: state.bevel,
          shadow: state.shadowOpacity,
          shadowSoftness: state.shadowSoftness,
          shadowOffset: state.shadowOffset,
          strength: state.strength,
          color: frostCenter,
          frostEdgeColor: frostEdge,
          surface: tokens.surface,
          edgeClear: 0,
          outsideBack: true,
          stretch: [state.stretchX, state.stretchY],
          shift: [state.shiftX * u, 0],
          refraction: {
            paint: (back) => {
              o.paintBack(back, tokens);
            },
            refract: state.refract,
            magnify: state.mag,
            dispersion: state.disp,
            blurCenter: state.blurCenter,
            blurEdge: state.blurEdge,
            frost: state.frost,
          },
          cursorLight: true,
          pointerLight: true,
          screenX: rect.left + o.left + state.x * u,
          screenY: rect.top + o.top + state.y * u,
        };
      },
      lost: () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      },
    };

    const wake = () => {
      view.dirty = true;
      engine.wake();
    };
    wakeRef.current = wake;

    const io = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      view.visible = entry.isIntersecting;
      if (view.visible) wake();
    });
    io.observe(host);

    readTokens();
    engine.add(view);
    return () => {
      wakeRef.current = null;
      io.disconnect();
      engine.remove(view);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, []);

  return {
    canvasRef,
    wake: () => wakeRef.current?.(),
  };
}
