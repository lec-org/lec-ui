"use client";

import {
  Pagination as SdkPagination,
  PaginationEllipsis as SdkPaginationEllipsis,
  PaginationFirst as SdkPaginationFirst,
  PaginationItem as SdkPaginationItem,
  PaginationLast as SdkPaginationLast,
  PaginationLink as SdkPaginationLink,
  PaginationList as SdkPaginationList,
  PaginationNext as SdkPaginationNext,
  PaginationPrevious as SdkPaginationPrevious,
} from "@ui-sdk/react/pagination";
import {
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./pagination.module.scss";

export type PaginationSize = "sm" | "md";

export type PaginationProps = ComponentPropsWithoutRef<typeof SdkPagination> & {
  /** 按钮尺寸：sm（26px）/ md（30px 默认） */
  size?: PaginationSize;
  /** 默认渲染时是否额外显示“首页/末页”跳转按钮 */
  showEdges?: boolean;
};

/**
 * 分页导航原语（基于 `@ui-sdk/react/pagination`，零 WebGL）。
 *
 * 严格遵循 Apple HIG 空间连续性：
 * - 指示白块在同视窗切页时（如 1→2→3）平滑滑行并自适应宽度；
 * - 中段视窗滚动、当前槽位居中不动时（如 6→7→8），相邻页码以 FLIP 物理横滑滚入，
 *   新露出页码沿行进方向轻滑淡入，白块给予细腻的磁吸落位回弹；
 * - 全程兼容 `prefers-reduced-motion: reduce` 无障碍降级。
 */
export function Pagination({
  size = "md",
  showEdges = false,
  "aria-label": ariaLabel = "分页导航",
  className,
  children,
  ...rest
}: PaginationProps) {
  return (
    <SdkPagination
      aria-label={ariaLabel}
      {...rest}
      className={mergeClassName(cx(styles.root, styles[size]), className)}
    >
      {children ?? (
        <PaginationList>
          {({ items }) => (
            <>
              {showEdges && (
                <PaginationItem>
                  <PaginationFirst />
                </PaginationItem>
              )}
              <PaginationItem>
                <PaginationPrevious />
              </PaginationItem>
              {items.map((entry) => (
                <PaginationItem key={String(entry)}>
                  {typeof entry === "number" ? (
                    <PaginationLink page={entry} />
                  ) : (
                    <PaginationEllipsis />
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext />
              </PaginationItem>
              {showEdges && (
                <PaginationItem>
                  <PaginationLast />
                </PaginationItem>
              )}
            </>
          )}
        </PaginationList>
      )}
    </SdkPagination>
  );
}

/** 分页列表容器（内置当前页滑动白块 + 视窗滚动 FLIP 空间连续动效） */
export function PaginationList({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationList>) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const ind = indicatorRef.current;
    if (!wrap || !ind) return;

    // 必须放在 effect 作用域内：避免 React StrictMode 二次挂载取消首帧 rAF 后永远丢掉 data-ready
    let ready = false;
    let rafId = 0;
    let prevPage: number | null = null;
    let prevIndX: number | null = null;
    let prevCenters = new Map<string, number>();
    const activeAnims = new WeakMap<Element, Animation>();

    const isReduced = () =>
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const runAnim = (
      el: Element,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      activeAnims.get(el)?.cancel();
      if (typeof el.animate !== "function") return;
      const anim = el.animate(keyframes, options);
      activeAnims.set(el, anim);
      anim.onfinish = () => {
        if (activeAnims.get(el) === anim) activeAnims.delete(el);
      };
    };

    const sync = (allowMotion: boolean) => {
      const wr = wrap.getBoundingClientRect();
      const reduced = isReduced();
      const canAnimate = allowMotion && ready && !reduced;

      // 1. 解析当前激活页码与翻页方向（+1 向右翻页/数字左滑，-1 向左翻页/数字右滑）
      const active = wrap.querySelector<HTMLElement>(
        '[aria-current="page"], [data-current]',
      );
      const nextPageRaw = active?.dataset.pgPage ?? active?.textContent?.trim();
      const nextPage =
        nextPageRaw && /^\d+$/.test(nextPageRaw) ? Number(nextPageRaw) : null;
      const pageChanged =
        nextPage !== null && prevPage !== null && nextPage !== prevPage;
      const dir =
        pageChanged && nextPage !== null && prevPage !== null
          ? nextPage > prevPage
            ? 1
            : -1
          : 0;

      // 2. 先取消在途 FLIP 动画并统一测量所有页码与当前激活项的真实目标几何（避免动画首帧污染测量）
      const links = wrap.querySelectorAll<HTMLElement>("[data-pg-page]");
      const measuredLinks: Array<{ el: HTMLElement; key: string; centerX: number }> = [];
      const nextCenters = new Map<string, number>();

      for (const el of links) {
        activeAnims.get(el)?.cancel();
        const key = el.dataset.pgPage;
        if (!key) continue;
        const rect = el.getBoundingClientRect();
        // 用中心点计算，避免 :active scale(0.92) 造成左右边缘偏移
        const centerX = (rect.left + rect.right) / 2 - wr.left;
        nextCenters.set(key, centerX);
        measuredLinks.push({ el, key, centerX });
      }

      const activeBox = active
        ? (() => {
            const ar = active.getBoundingClientRect();
            const w = active.offsetWidth;
            const h = active.offsetHeight;
            if (w < 1 || h < 1) return null;
            return {
              x: (ar.left + ar.right) / 2 - wr.left - w / 2,
              y: (ar.top + ar.bottom) / 2 - wr.top - h / 2,
              w,
              h,
            };
          })()
        : null;

      // 3. 对所有发生位移或新滚入的页码执行 FLIP 物理横滑
      if (canAnimate && pageChanged) {
        for (const { el, key, centerX } of measuredLinks) {
          const prevX = prevCenters.get(key);
          if (prevX !== undefined) {
            const dx = prevX - centerX;
            if (Math.abs(dx) > 1) {
              runAnim(
                el,
                [
                  { transform: `translate3d(${dx.toFixed(1)}px, 0, 0)` },
                  { transform: "translate3d(0, 0, 0)" },
                ],
                {
                  duration: 240,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                },
              );
            }
          } else if (dir !== 0 && prevCenters.size > 0) {
            // 新滚入视窗的页码沿行进方向轻滑淡入
            runAnim(
              el,
              [
                {
                  transform: `translate3d(${dir * 14}px, 0, 0) scale(0.88)`,
                  opacity: 0,
                },
                { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
              ],
              {
                duration: 220,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              },
            );
          }
        }
      }

      prevCenters = nextCenters;
      if (nextPage !== null) prevPage = nextPage;

      // 4. 更新当前页立体白块：槽位变化时平滑滑行；视窗滚动而白块原地接住新页码时给予细腻磁吸回弹
      if (!activeBox) {
        delete ind.dataset.visible;
        prevIndX = null;
        return;
      }

      const { x, y, w, h } = activeBox;
      const stayedCentered =
        prevIndX !== null && Math.abs(x - prevIndX) <= 1;

      // 直接写标准 transform/width/height，确保所有浏览器引擎下 CSS transition 100% 触发平滑滑行
      ind.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      ind.style.width = `${w.toFixed(2)}px`;
      ind.style.height = `${h.toFixed(2)}px`;
      ind.dataset.visible = "";
      prevIndX = x;

      if (canAnimate && pageChanged && stayedCentered) {
        runAnim(
          ind,
          [
            { scale: "0.94" },
            { scale: "1.02", offset: 0.58 },
            { scale: "1" },
          ],
          {
            duration: 240,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          },
        );
      }

      if (!ready && !rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          ready = true;
          ind.dataset.ready = "";
        });
      }
    };

    sync(false);

    const mo = new MutationObserver(() => sync(true));
    mo.observe(wrap, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["aria-current", "data-current"],
    });

    const ro = new ResizeObserver(() => sync(false));
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(rafId);
      delete ind.dataset.ready;
      mo.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.listWrap} data-indicator="">
      <span ref={indicatorRef} aria-hidden="true" className={styles.indicator} />
      <SdkPaginationList
        {...rest}
        className={mergeClassName(styles.list, className)}
      />
    </div>
  );
}

/** 分页列表项 */
export function PaginationItem({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationItem>) {
  return (
    <SdkPaginationItem
      {...rest}
      className={mergeClassName(styles.item, className)}
    />
  );
}

/** 页码链接/按钮 */
export function PaginationLink({
  className,
  page,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationLink>) {
  return (
    <SdkPaginationLink
      page={page}
      data-pg-page={page}
      {...rest}
      className={mergeClassName(styles.btn, className)}
    />
  );
}

/** 上一页按钮 */
export function PaginationPrevious({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationPrevious>) {
  return (
    <SdkPaginationPrevious
      aria-label="上一页"
      {...rest}
      className={mergeClassName(cx(styles.btn, styles.navPrev), className)}
    >
      {children ?? (
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M8.75 3.5L5.25 7l3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SdkPaginationPrevious>
  );
}

/** 下一页按钮 */
export function PaginationNext({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationNext>) {
  return (
    <SdkPaginationNext
      aria-label="下一页"
      {...rest}
      className={mergeClassName(cx(styles.btn, styles.navNext), className)}
    >
      {children ?? (
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M5.25 3.5L8.75 7l-3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SdkPaginationNext>
  );
}

/** 首页跳转按钮 */
export function PaginationFirst({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationFirst>) {
  return (
    <SdkPaginationFirst
      aria-label="第一页"
      {...rest}
      className={mergeClassName(cx(styles.btn, styles.navPrev), className)}
    >
      {children ?? (
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M7.5 3.5L4 7l3.5 3.5M10.5 3.5L7 7l3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SdkPaginationFirst>
  );
}

/** 末页跳转按钮 */
export function PaginationLast({
  className,
  children,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationLast>) {
  return (
    <SdkPaginationLast
      aria-label="最后一页"
      {...rest}
      className={mergeClassName(cx(styles.btn, styles.navNext), className)}
    >
      {children ?? (
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M3.5 3.5L7 7l-3.5 3.5M6.5 3.5L10 7l-3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </SdkPaginationLast>
  );
}

/** 省略号占位 */
export function PaginationEllipsis({
  className,
  ...rest
}: ComponentPropsWithoutRef<typeof SdkPaginationEllipsis>) {
  return (
    <SdkPaginationEllipsis
      {...rest}
      className={mergeClassName(styles.ellipsis, className)}
    />
  );
}

export {
  createPaginationController,
  paginationRange,
} from "@ui-sdk/react/pagination";
