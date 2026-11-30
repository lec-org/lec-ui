"use client";

import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  createCommandController,
} from "@ui-sdk/react/command";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

import { stepSpring, type Spring } from "../../engine/engine";
import {
  GlassLayer,
  type GlassMaterial,
  type GlassOptics,
} from "../../engine/glass-layer";
import { cx } from "../../utils/cx";
import styles from "./search.module.scss";

export interface GlassSearchItem {
  /** 层内唯一标识。 */
  value: string;
  /** 展示文案，同时参与输入匹配。 */
  label: string;
  /** 次要说明行。 */
  description?: string;
  /** 可选覆盖层图标的项图标。 */
  icon?: ReactNode;
  /** 额外检索关键词。 */
  keywords?: string[];
  disabled?: boolean;
}

export interface GlassSearchLayer {
  value: string;
  /** 图层名称（用于液滴无障碍名与结果过滤标签）。 */
  label: string;
  icon: ReactNode;
  /** 预置本地检索项。 */
  items?: GlassSearchItem[];
  /** 异步远端检索函数，输入变化时自动 abort 前一次请求。 */
  search?: (query: string, signal: AbortSignal) => Promise<GlassSearchItem[]>;
}

export interface GlassSearchProps {
  layers: GlassSearchLayer[];
  /** 搜索框无障碍名称。 */
  label: string;
  placeholder?: string;
  /** 选中某项时触发；返回 Promise 将等待结束后清空输入。 */
  onAction?: (item: GlassSearchItem, layer: GlassSearchLayer) => unknown;
  onQueryChange?: (query: string) => void;
  defaultLayer?: string | null;
  onLayerChange?: (layer: string | null) => void;
  /** 空态聚焦/悬停等待多少毫秒后萌芽分出图层液滴（默认 2000ms）。 */
  layersAfter?: number;
  /** 挂载时播放唤出入场动效（适合快捷键呼出的搜索栏）。 */
  arrive?: boolean;
  /** 无匹配结果文案。 */
  empty?: ReactNode;
  /** 最大展示结果数（默认 50）。 */
  limit?: number;
  material?: GlassMaterial;
  tint?: number;
  blur?: number;
  optics?: GlassOptics;
  className?: string;
}

const HEIGHT = 48;
const DROPLETS = 4;

export const SEARCH = {
  gap: 8,
  bodyMin: 120,
  opening: { mass: 7, stiffness: 586, damping: 132 },
  closing: { mass: 4, stiffness: 307, damping: 132 },
  meltMs: 91,
  rowMs: 500,
  rowBackMs: 248,
  iconFrom: 0.7,
  iconTo: 0.99,
  iconScale: 0.4,
  iconBlur: 7,
  flowSpeed: 44,
  flowGap: 40,
  arriveMs: 149,
  arriveScale: 1.1,
};

const FLOW_FADE =
  "linear-gradient(to right,transparent,#000 14px,#000 calc(100% - 14px),transparent)";
const FLOW_MASK: CSSProperties = {
  maskImage: FLOW_FADE,
  WebkitMaskImage: FLOW_FADE,
};

const ARRIVE_CSS = `
@keyframes lg-glass-search-in{from{opacity:0;scale:var(--glass-search-from,1.1);filter:blur(4px)}}
[data-glass-arrive]{animation:lg-glass-search-in var(--glass-search-ms,149ms) cubic-bezier(.2,.9,.3,1.12)}
@media (prefers-reduced-motion:reduce){[data-glass-arrive]{animation:none}}
`;

const OPTICS: GlassOptics = {
  borderColor: "#ffffff",
  borderAlpha: 0.27,
  borderWidth: 0,
  outlineColor: "#000000",
  outlineAlpha: 0.13,
  outlineWidth: 0.85,
  inner: 0.25,
  reflection: 0.25,
  caustic: 0.25,
  rim: 0.75,
  mirror: 0.25,
  saturation: 2,
  shadow: 1.74,
  shadowSoftness: 4.17,
  shadowOffset: 1.82,
  shadowFlush: true,
};

const LensIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={styles.lensIcon}
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

const fold = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .toLowerCase();

function rank(item: GlassSearchItem, typed: string) {
  if (!typed) return 1;
  const text = fold(item.label);
  if (text.startsWith(typed)) return 5;
  if (text.split(/[\s\-_./]+/).some((word) => word.startsWith(typed))) return 4;
  if (text.includes(typed)) return 3;
  if (item.keywords?.some((word) => fold(word).includes(typed))) return 2;
  return 0;
}

interface Row {
  key: string;
  item: GlassSearchItem;
  layer: GlassSearchLayer;
  score: number;
}

/**
 * 液态玻璃多层聚合搜索原子（Find）。
 *
 * 行为由 `@ui-sdk/react/command` 托管；空态停留片刻后各数据源以液滴链从末端萌芽分离（`BUD`），
 * 键入内容时液滴融回主体并向下弹性伸展出结果列表，支持自动行内补全（Tab/→）与多源异步搜索。
 */
export function GlassSearch({
  layers,
  label,
  placeholder,
  onAction,
  onQueryChange,
  defaultLayer = null,
  onLayerChange,
  layersAfter = 2000,
  arrive = false,
  empty = "未找到相关结果",
  limit = 50,
  material = "clear",
  tint = 0.74,
  blur = 3.5,
  optics,
  className,
}: GlassSearchProps) {
  const { gap: GAP, bodyMin: BODY_MIN, meltMs: MELT_MS } = SEARCH;
  const glass = useMemo<GlassOptics>(
    () => ({ ...OPTICS, ...optics, dark: { ...OPTICS.dark, ...optics?.dark } }),
    [optics],
  );
  const [controller] = useState(createCommandController);
  const [query, setQuery] = useState("");
  const [layer, setLayer] = useState<string | null>(defaultLayer);
  const chosen = layers.find((l) => l.value === layer) ?? null;
  const active = query !== "" || chosen !== null;

  const pick = (next: string | null) => {
    setLayer(next);
    onLayerChange?.(next);
    controller.focus();
  };
  const type = (next: string) => {
    setQuery(next);
    onQueryChange?.(next);
  };

  const [remote, setRemote] = useState<Record<string, GlassSearchItem[]>>({});
  const [waiting, setWaiting] = useState(0);
  const layersRef = useRef(layers);
  layersRef.current = layers;

  useEffect(() => {
    if (!active) {
      setRemote({});
      return;
    }
    const asked = layersRef.current.filter(
      (l) => l.search && (!layer || l.value === layer),
    );
    if (!asked.length) return;
    const abort = new AbortController();
    let live = true;
    setWaiting(asked.length);
    for (const l of asked) {
      Promise.resolve()
        .then(() => l.search!(query, abort.signal))
        .then(
          (items) =>
            live && setRemote((before) => ({ ...before, [l.value]: items })),
          () => {},
        )
        .finally(() => live && setWaiting((n) => n - 1));
    }
    return () => {
      live = false;
      abort.abort();
      setWaiting(0);
    };
  }, [query, layer, active]);

  const { rows, answered } = useMemo<{
    rows: Row[];
    answered: Set<GlassSearchLayer>;
  }>(() => {
    if (!active) return { rows: [], answered: new Set() };
    const typed = fold(query.trim());
    const seen = new Set<string>();
    const found: Row[] = [];
    for (const l of layers) {
      if (chosen && l !== chosen) continue;
      const own = (l.items ?? []).map((item) => ({
        item,
        score: rank(item, typed),
      }));
      const sent = (remote[l.value] ?? []).map((item) => ({
        item,
        score: Math.max(1, rank(item, typed)),
      }));
      for (const { item, score } of [...own, ...sent]) {
        const key = `${l.value}:${item.value}`;
        if (score <= 0 || seen.has(key)) continue;
        seen.add(key);
        found.push({ key, item, layer: l, score });
      }
    }
    return {
      rows: found
        .sort((a, b) => b.score - a.score)
        .slice(0, Math.max(1, limit)),
      answered: new Set(found.map((row) => row.layer)),
    };
  }, [active, query, layers, chosen, remote, limit]);

  const chips = useMemo(
    () => (chosen ? [] : layers.filter((l) => answered.has(l))),
    [chosen, layers, answered],
  );
  const top = rows[0];
  const completion =
    top &&
    query &&
    query.length < 32 &&
    top.item.label.length > query.length &&
    fold(top.item.label.slice(0, query.length)) === fold(query)
      ? top.item.label.slice(query.length)
      : "";

  const loading = waiting > 0;
  const open = active && (rows.length > 0 || !loading);
  const [was, setWas] = useState(open);
  const [leaving, setLeaving] = useState(false);
  if (was !== open) {
    setWas(open);
    setLeaving(!open);
  }
  const last = useRef({ rows, chips, root: !chosen });
  if (open) last.current = { rows, chips, root: !chosen };
  const shown = open ? { rows, chips, root: !chosen } : last.current;

  const body = useRef<HTMLDivElement>(null);
  const [bodyHeight, setBodyHeight] = useState(0);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = body.current;
    const hostEl = el?.closest<HTMLElement>("[data-glass-host]");
    if (!el || !hostEl) return;
    const ro = new ResizeObserver(() => {
      setBodyHeight(el.offsetHeight);
      setWidth(hostEl.offsetWidth);
    });
    ro.observe(el);
    ro.observe(hostEl);
    return () => ro.disconnect();
  }, []);

  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [rested, setRested] = useState(false);
  const fit = Math.min(
    DROPLETS,
    Math.floor((width - BODY_MIN) / (HEIGHT + GAP)),
  );
  const droplets = layers.length > 1 && fit > 1 ? layers.slice(0, fit) : [];
  const waitable = (focused || hovered) && !active && droplets.length > 0;

  useEffect(() => {
    if (!waitable) {
      setRested(false);
      return;
    }
    const id = setTimeout(() => setRested(true), Math.max(0, layersAfter));
    return () => clearTimeout(id);
  }, [waitable, layersAfter]);

  const apart = waitable && rested;
  const room = droplets.length * (HEIGHT + GAP);
  const focusExpr = `(var(--glass-drop-out, 1) - ${SEARCH.iconFrom}) / ${Math.max(0.01, SEARCH.iconTo - SEARCH.iconFrom)}`;

  const [wasApart, setWasApart] = useState(apart);
  const [melting, setMelting] = useState(false);
  if (wasApart !== apart) {
    setWasApart(apart);
    setMelting(!apart);
  }
  useEffect(() => {
    if (!melting) return;
    const id = setTimeout(() => setMelting(false), MELT_MS);
    return () => clearTimeout(id);
  }, [melting, MELT_MS]);

  const host = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const tall = useRef<Spring>({ x: HEIGHT, v: 0 });
  const goal = HEIGHT + (open && !melting ? bodyHeight : 0);

  useEffect(() => {
    const el = host.current;
    const inside = clip.current;
    if (!el || !inside) return;
    const spring = tall.current;
    const land = () => {
      spring.x = goal;
      spring.v = 0;
      el.style.height = inside.style.height = `${goal}px`;
      el.dispatchEvent(new Event("glass-measure"));
      if (!open) setLeaving(false);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
    let raf = 0;
    let lastTime = 0;
    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 1 / 30) : 1 / 60;
      lastTime = now;
      const { mass, stiffness, damping } = open
        ? SEARCH.opening
        : SEARCH.closing;
      const m = Math.max(0.05, mass);
      const k = Math.max(1, stiffness);
      const moving = stepSpring(
        spring,
        goal,
        {
          omega: Math.sqrt(k / m),
          zeta: Math.max(0.05, damping) / (2 * Math.sqrt(k * m)),
        },
        dt,
      );
      if (moving) raf = requestAnimationFrame(tick);
      inside.style.height = el.style.height;
      el.style.height = `${Math.max(HEIGHT * 0.85, spring.x).toFixed(2)}px`;
      el.dispatchEvent(new Event("glass-measure"));
      if (!moving) land();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [goal, open]);

  const room2 = useRef<HTMLDivElement>(null);
  const sizer = useRef<HTMLSpanElement>(null);
  const [flow, setFlow] = useState(0);
  useEffect(() => {
    const box = room2.current;
    const text = sizer.current;
    if (!box || !text) return;
    const measure = () =>
      setFlow(text.offsetWidth > box.clientWidth + 0.5 ? text.offsetWidth : 0);
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    ro.observe(text);
    return () => ro.disconnect();
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const atEnd =
      input.selectionStart === query.length &&
      input.selectionEnd === query.length;
    if (
      completion &&
      top &&
      ((e.key === "Tab" && !e.shiftKey) || (e.key === "ArrowRight" && atEnd))
    ) {
      e.preventDefault();
      type(top.item.label);
    } else if (e.key === "Backspace" && !query && chosen) {
      e.preventDefault();
      pick(null);
    } else if (e.key === "Escape" && (query || chosen)) {
      e.preventDefault();
      if (query) type("");
      else pick(null);
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (
      e.target instanceof Element &&
      e.target.closest('button, input, [role="option"]')
    ) {
      return;
    }
    e.preventDefault();
    controller.focus();
  };

  const renderRowContent = (row: Row, rootList: boolean) => (
    <>
      <span aria-hidden="true" className={styles.rowIcon}>
        {row.item.icon ?? row.layer.icon}
      </span>
      <span className={styles.rowText}>
        <span className={styles.rowLabel}>{row.item.label}</span>
        {row.item.description && (
          <span className={styles.rowDesc}>{row.item.description}</span>
        )}
      </span>
      {rootList && (
        <span className={styles.rowLayerTag}>{row.layer.label}</span>
      )}
    </>
  );

  return (
    <Command
      controller={controller}
      query={query}
      onQueryChange={type}
      filter={false}
      status={loading ? "loading" : "idle"}
      onAction={(value: string) => {
        const row = rows.find((r) => r.key === value);
        if (!row) return;
        const result = onAction?.(row.item, row.layer);
        Promise.resolve(result).then(
          () => type(""),
          () => {},
        );
        return result;
      }}
      onFocus={() => setFocused(true)}
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget) && setFocused(false)
      }
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      data-glass-arrive={arrive ? "" : undefined}
      style={
        arrive
          ? ({
              "--glass-search-from": SEARCH.arriveScale,
              "--glass-search-ms": `${SEARCH.arriveMs}ms`,
            } as CSSProperties)
          : undefined
      }
      className={cx(
        styles.command,
        (open || leaving) && styles.commandOpen,
        className,
      )}
    >
      {arrive && (
        <style href="liquid-glass-search" precedence="default">
          {ARRIVE_CSS}
        </style>
      )}
      <div
        ref={host}
        data-glass-host=""
        data-open={open ? "" : undefined}
        onPointerDown={onPointerDown}
        className={cx(styles.host, styles[material])}
      >
        <GlassLayer
          material={material}
          tint={tint}
          blur={blur}
          swell={false}
          droplet={apart ? "apart" : "merged"}
          restHeight={HEIGHT}
          optics={glass}
        />
        <div ref={clip} className={styles.clip}>
          <div
            className={styles.inputRow}
            style={{
              paddingRight: apart ? room + 8 : 14,
              transitionDuration: `${apart ? SEARCH.rowMs : SEARCH.rowBackMs}ms`,
            }}
          >
            <LensIcon />
            {chosen && (
              <button
                type="button"
                aria-label={chosen.label}
                aria-pressed="true"
                onClick={() => pick(null)}
                className={styles.chip}
              >
                {chosen.icon}
                {chosen.label}
              </button>
            )}
            <div ref={room2} className={styles.inputWrap}>
              <CommandInput
                aria-label={label}
                render={<input aria-expanded={open} />}
                placeholder={placeholder}
                onKeyDown={onKeyDown}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="search"
                className={styles.input}
              />
              {placeholder && (
                <span
                  aria-hidden="true"
                  className={styles.placeholder}
                  style={flow && !query ? FLOW_MASK : undefined}
                >
                  <span ref={sizer} className={styles.sizer}>
                    {placeholder}
                  </span>
                  {query ? null : flow ? (
                    <span
                      data-glass-marquee=""
                      className={styles.marquee}
                      style={
                        {
                          "--glass-marquee-duration": `${((flow + SEARCH.flowGap) / Math.max(1, SEARCH.flowSpeed)).toFixed(2)}s`,
                        } as CSSProperties
                      }
                    >
                      {[0, 1].map((half) => (
                        <span key={half} style={{ paddingRight: SEARCH.flowGap }}>
                          {placeholder}
                        </span>
                      ))}
                    </span>
                  ) : (
                    placeholder
                  )}
                </span>
              )}
              {completion && top && (
                <span aria-hidden="true" className={styles.completion}>
                  <span className={styles.invisible}>{query}</span>
                  <span className={styles.completionTail}>{completion}</span>
                  <span className={styles.completionLayer}>
                    {" "}
                    — {top.layer.label}
                  </span>
                </span>
              )}
            </div>
            {open && top && !melting && (
              <span key={top.key} aria-hidden="true" className={styles.topIcon}>
                {top.item.icon ?? top.layer.icon}
              </span>
            )}
          </div>
          <div ref={body}>
            {(open || leaving) && (
              <div aria-hidden="true" className={styles.divider} />
            )}
            {(open || leaving) && shown.chips.length > 1 && (
              <div className={styles.chipsBar}>
                {shown.chips.map((l) => (
                  <button
                    key={l.value}
                    type="button"
                    data-glass-pick=""
                    aria-pressed="false"
                    tabIndex={open ? 0 : -1}
                    onClick={() => pick(l.value)}
                    className={styles.chip}
                  >
                    {l.icon}
                    {l.label}
                  </button>
                ))}
              </div>
            )}
            <CommandList
              className={cx(styles.list, open && rows.length > 0 && styles.listPadded)}
            >
              {open &&
                rows.map((row) => (
                  <CommandItem
                    key={row.key}
                    value={row.key}
                    label={row.item.label}
                    disabled={row.item.disabled}
                    data-glass-item=""
                    className={styles.row}
                  >
                    {renderRowContent(row, shown.root)}
                  </CommandItem>
                ))}
            </CommandList>
            {leaving && shown.rows.length > 0 && (
              <div aria-hidden="true" className={styles.leavingList}>
                {shown.rows.map((row, index) => (
                  <div
                    key={row.key}
                    data-highlighted={index === 0 ? "" : undefined}
                    className={styles.row}
                  >
                    {renderRowContent(row, shown.root)}
                  </div>
                ))}
              </div>
            )}
            {open && !loading && rows.length === 0 && (
              <CommandEmpty className={styles.empty}>{empty}</CommandEmpty>
            )}
          </div>
        </div>
        {droplets.map((l, index) => (
          <button
            key={l.value}
            type="button"
            data-glass-drop=""
            aria-label={l.label}
            title={l.label}
            aria-pressed="false"
            aria-hidden={!apart || undefined}
            tabIndex={apart ? 0 : -1}
            onClick={() => pick(l.value)}
            style={{
              right: (droplets.length - 1 - index) * (HEIGHT + GAP),
              translate: "var(--glass-drop-x, 0px) 0",
              scale: "var(--glass-drop-size, 1)",
            }}
            className={cx(styles.droplet, !apart && styles.dropletHidden)}
          >
            <span
              aria-hidden="true"
              data-glass-fallback=""
              className={styles.dropletFallback}
            />
            <span
              aria-hidden="true"
              className={styles.dropletIcon}
              style={{
                opacity: `clamp(0, ${focusExpr}, 1)`,
                scale: `calc(${SEARCH.iconScale} + ${1 - SEARCH.iconScale} * clamp(0, ${focusExpr}, 1))`,
                filter: `blur(calc((1 - clamp(0, ${focusExpr}, 1)) * ${SEARCH.iconBlur}px))`,
              }}
            >
              {l.icon}
            </span>
          </button>
        ))}
      </div>
    </Command>
  );
}

export default GlassSearch;
