"use client";

import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from "react";

import { GlassLayer, type GlassMaterial } from "../../engine/glass-layer";
import { cx } from "../../utils/cx";
import styles from "./action-button.module.scss";

export type GlassActionState = "idle" | "pending" | "success";
export type GlassActionButtonSize = "sm" | "md" | "lg";

export interface GlassActionButtonProps
  extends Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className" | "onClick"
  > {
  /** 静止态标签（同时作为按钮无障碍名称）。 */
  children: ReactNode;
  /** 触发动作回调，返回 Promise 将保持 `pending` 直到结束。 */
  onAction: () => unknown;
  /** 动作抛错/拒绝时回调，按钮自动分裂回静止态。 */
  onActionError?: (error: unknown) => void;
  /** 执行中标签。 */
  pendingLabel?: ReactNode;
  /** 成功后标签。 */
  successLabel?: ReactNode;
  /** 成功后自动分裂回静止态的毫秒数，0（默认）表示保持融合态。 */
  resetAfter?: number;
  /** 变化时强制复位回静止态并分裂液滴。 */
  resetKey?: unknown;
  /** 静止态液滴内图标，默认箭头。 */
  icon?: ReactNode;
  /** 材质：`clear`（默认）或 `tinted`。 */
  material?: GlassMaterial;
  /** 尺寸：`sm` / `md` / `lg`。 */
  size?: GlassActionButtonSize;
  /** Clear 材质着霜度（0–1）。 */
  tint?: number;
  className?: string;
}

const METRICS: Record<
  GlassActionButtonSize,
  { apart: number; merged: number; cap: number; dropClass: string }
> = {
  sm: { apart: 52, merged: 30, cap: 32, dropClass: styles.dropSm },
  md: { apart: 65, merged: 36, cap: 40, dropClass: styles.dropMd },
  lg: { apart: 78, merged: 42, cap: 48, dropClass: styles.dropLg },
};

const MERGED_SHIFT = 3;
const LETTER = { duration: 0.4, gap: 0.01 };
const RISE = 0.38;
const CHECK = 0.54;
const SUCCESS_WAIT = 0.6;

const LETTERS_CSS = `
@keyframes lg-glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:lg-glass-letter .4s ease-out both;animation-delay:calc(var(--glass-c,0) * .01s)}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:none}}
`;

const fade = (to: string) =>
  `linear-gradient(${to},transparent,#000 8px,#000 calc(100% - 8px),transparent)`;
const LABEL_MASK: CSSProperties = {
  maskImage: `${fade("to right")},${fade("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${fade("to right")},${fade("to bottom")}`,
  WebkitMaskComposite: "source-in",
};
const BEND: CSSProperties = { scale: "var(--glass-bend, 1)" };

const svgAttrs = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const ArrowIcon = () => (
  <svg {...svgAttrs} strokeWidth="2">
    <path d="M4 12h14" />
    <path d="m11 5 7 7-7 7" />
  </svg>
);

const SpinnerIcon = () => (
  <svg {...svgAttrs} strokeWidth="2.5" data-glass-spin="">
    <path d="M21 12a9 9 0 1 1-6.22-8.56" />
  </svg>
);

const CheckIcon = () => (
  <svg {...svgAttrs} strokeWidth="2.5">
    <path data-glass-draw="" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);

/**
 * 液态玻璃异步液滴动作按钮原子（Merge）。
 *
 * 静止时末端图标作为独立液滴悬浮；按下后液滴融回主体进入 `pending` 旋转，
 * 成功后划出对勾并触发一次果冻脉动膨胀（`pulse`），文案逐字显影。
 */
export function GlassActionButton({
  children,
  onAction,
  onActionError,
  pendingLabel,
  successLabel,
  resetAfter = 0,
  resetKey,
  icon,
  material = "clear",
  size = "md",
  tint,
  disabled = false,
  className,
  style,
  type = "button",
  ...rest
}: GlassActionButtonProps) {
  const m = METRICS[size];
  const [status, setStatus] = useState<GlassActionState>("idle");
  const [touched, setTouched] = useState(false);
  const [labelWidth, setLabelWidth] = useState<number>();
  const [landed, setLanded] = useState(0);
  const sizer = useRef<HTMLSpanElement>(null);
  const alive = useRef(true);

  const label =
    status === "pending"
      ? (pendingLabel ?? children)
      : status === "success"
        ? (successLabel ?? children)
        : children;

  useEffect(() => {
    const el = sizer.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setLabelWidth(el.offsetWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  useEffect(() => {
    if (status !== "success" || !resetAfter) return;
    const timer = setTimeout(() => setStatus("idle"), resetAfter);
    return () => clearTimeout(timer);
  }, [status, resetAfter]);

  const runId = useRef(0);
  const lastKey = useRef(resetKey);
  useEffect(() => {
    if (Object.is(lastKey.current, resetKey)) return;
    lastKey.current = resetKey;
    runId.current++;
    setStatus("idle");
  }, [resetKey]);

  const run = async () => {
    if (status !== "idle" || disabled) return;
    const id = ++runId.current;
    const isCurrent = () => alive.current && id === runId.current;
    setTouched(true);
    setStatus("pending");
    try {
      await onAction();
      if (isCurrent()) {
        setStatus("success");
        setLanded((n) => n + 1);
      }
    } catch (error) {
      if (isCurrent()) setStatus("idle");
      onActionError?.(error);
    }
  };

  const swap = touched ? { "data-glass-in": "" } : {};
  const spelled = typeof label === "string";
  const entrance = !touched
    ? 0
    : spelled
      ? LETTER.duration + LETTER.gap * Math.max(0, Array.from(label).length - 1)
      : RISE;
  const swollen = Math.max(entrance, touched ? CHECK : 0) + SUCCESS_WAIT;

  return (
    <button
      type={type}
      data-glass-host=""
      data-pending={status === "pending" ? "" : undefined}
      data-success={status === "success" ? "" : undefined}
      aria-busy={status === "pending"}
      aria-disabled={status !== "idle" || undefined}
      disabled={disabled}
      onClick={run}
      style={{ paddingRight: m.merged, ...style }}
      className={cx(styles.root, styles[size], styles[material], className)}
      {...rest}
    >
      <GlassLayer
        material={material}
        tint={tint}
        droplet={status === "idle" ? "apart" : "merged"}
        pulse={landed}
        pulseHold={swollen}
      />
      <style href="liquid-glass-letters" precedence="default">
        {LETTERS_CSS}
      </style>
      <span
        aria-hidden="true"
        className={styles.labelBox}
        style={{ width: labelWidth, ...LABEL_MASK, ...BEND }}
      >
        <span ref={sizer} className={styles.sizer}>
          {label}
        </span>
        {spelled ? (
          <span key={status}>
            {Array.from(label, (char, index) => (
              <span
                key={index}
                {...(touched ? { "data-glass-letter": "" } : {})}
                style={{ "--glass-c": index } as CSSProperties}
              >
                {char}
              </span>
            ))}
          </span>
        ) : (
          <span key={status} {...swap}>
            {label}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className={styles.spacer}
        style={{ width: status === "idle" ? m.apart - m.merged : 0 }}
      />
      {status === "idle" && (
        <span
          aria-hidden="true"
          data-glass-fallback=""
          className={styles.fallbackDivider}
          style={{ right: m.cap }}
        />
      )}
      <span
        aria-hidden="true"
        data-glass-drop=""
        className={cx(styles.droplet, m.dropClass)}
        style={{
          ...BEND,
          translate: status === "idle" ? undefined : `${-MERGED_SHIFT}px`,
        }}
      >
        <span key={status} className={styles.iconWrap} {...swap}>
          {status === "pending" ? (
            <SpinnerIcon />
          ) : status === "success" ? (
            <CheckIcon />
          ) : (
            (icon ?? <ArrowIcon />)
          )}
        </span>
      </span>
      <span className={styles.srOnly}>{children}</span>
      <span role="status" className={styles.srOnly}>
        {status === "pending"
          ? (pendingLabel ?? "")
          : status === "success"
            ? (successLabel ?? "")
            : ""}
      </span>
    </button>
  );
}

export default GlassActionButton;
