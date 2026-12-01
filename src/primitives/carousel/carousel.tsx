import {
  Carousel as SdkCarousel,
  CarouselContent as SdkCarouselContent,
  CarouselIndicator as SdkCarouselIndicator,
  CarouselIndicatorGroup as SdkCarouselIndicatorGroup,
  CarouselItem as SdkCarouselItem,
  CarouselNext as SdkCarouselNext,
  CarouselPlayToggle as SdkCarouselPlayToggle,
  CarouselPrevious as SdkCarouselPrevious,
  CarouselViewport as SdkCarouselViewport,
} from "@ui-sdk/react/carousel";
import {
  type ComponentPropsWithoutRef,
  type ComponentPropsWithRef,
  createContext,
  type Ref,
  type RefObject,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./carousel.module.scss";

interface CarouselFluidContextValue {
  /** 注册滚动视口元素，用于驱动相邻指示器连续形变 */
  setViewport: (el: HTMLDivElement | null) => void;
  /** 注册指示器容器元素 */
  setIndicatorGroup: (el: HTMLDivElement | null) => void;
  /** 立即同步一次各指示器权重 */
  syncIndicators: () => void;
}

const CarouselFluidContext = createContext<CarouselFluidContextValue | null>(
  null,
);

function assignRef<T>(ref: Ref<T> | undefined, value: T | null): void {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref && typeof ref === "object") {
    (ref as RefObject<T | null>).current = value;
  }
}

export type CarouselProps = ComponentPropsWithoutRef<typeof SdkCarousel>;

/**
 * Apple HIG 图像与功能引导 · 轮播视图（基于 @ui-sdk/react/carousel，零 WebGL）。
 * 原生 CSS Scroll Snap 契合触控板/触屏惯性与橡皮筋边界，离屏卡片自动标记 `inert` 保证键盘与读屏无障碍；
 * 内置零重渲染流体进度同步，左右滚动时相邻指示点随进度 1:1 连续伸缩与混色交接。
 */
export function Carousel({
  className,
  "aria-label": ariaLabel = "轮播内容",
  ...rest
}: CarouselProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const indicatorGroupRef = useRef<HTMLDivElement | null>(null);

  const syncIndicators = useCallback(() => {
    const vp = viewportRef.current;
    const group = indicatorGroupRef.current;
    if (!vp || !group) return;

    const dots = Array.from(
      group.querySelectorAll<HTMLElement>("[role='tab']:not([hidden])"),
    );
    const count = dots.length;
    if (count === 0) return;

    const vertical = vp.dataset.orientation === "vertical";
    const maxScroll = vertical
      ? vp.scrollHeight - vp.clientHeight
      : vp.scrollWidth - vp.clientWidth;

    let progress = 0;
    if (count > 1 && maxScroll > 0.5) {
      const isRtl = !vertical && getComputedStyle(vp).direction === "rtl";
      const rawPos = vertical
        ? vp.scrollTop
        : isRtl
          ? Math.abs(vp.scrollLeft)
          : vp.scrollLeft;
      const ratio = Math.min(1, Math.max(0, rawPos / maxScroll));
      progress = ratio * (count - 1);
    }

    group.dataset.fluid = "";
    for (let i = 0; i < count; i++) {
      // 当前页与相邻页按距离线性分摊权重，相邻两颗点之和恒为 1，整排总宽度零抖动
      const weight = Math.max(0, 1 - Math.abs(progress - i));
      dots[i].style.setProperty("--lg-dot-weight", weight.toFixed(4));
    }
  }, []);

  const bindScrollTracking = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return () => {};

    let rafId = 0;
    const scheduleSync = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        syncIndicators();
      });
    };

    syncIndicators();
    vp.addEventListener("scroll", scheduleSync, { passive: true });
    const ro = new ResizeObserver(scheduleSync);
    ro.observe(vp);
    if (vp.firstElementChild) {
      ro.observe(vp.firstElementChild);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      vp.removeEventListener("scroll", scheduleSync);
      ro.disconnect();
    };
  }, [syncIndicators]);

  const cleanupRef = useRef<(() => void) | null>(null);

  const setViewport = useCallback(
    (el: HTMLDivElement | null) => {
      if (viewportRef.current === el) return;
      cleanupRef.current?.();
      cleanupRef.current = null;
      viewportRef.current = el;
      if (el) {
        cleanupRef.current = bindScrollTracking();
      }
    },
    [bindScrollTracking],
  );

  const setIndicatorGroup = useCallback(
    (el: HTMLDivElement | null) => {
      indicatorGroupRef.current = el;
      if (el) {
        requestAnimationFrame(syncIndicators);
      }
    },
    [syncIndicators],
  );

  useLayoutEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const fluidCtx = useMemo<CarouselFluidContextValue>(
    () => ({ setViewport, setIndicatorGroup, syncIndicators }),
    [setViewport, setIndicatorGroup, syncIndicators],
  );

  return (
    <CarouselFluidContext.Provider value={fluidCtx}>
      <SdkCarousel
        aria-label={ariaLabel}
        {...rest}
        className={mergeClassName(styles.root, className)}
      />
    </CarouselFluidContext.Provider>
  );
}

export type CarouselViewportProps = ComponentPropsWithRef<
  typeof SdkCarouselViewport
>;

/** 轮播原生滚动视口 */
export function CarouselViewport({
  ref,
  className,
  ...rest
}: CarouselViewportProps) {
  const fluid = useContext(CarouselFluidContext);

  return (
    <SdkCarouselViewport
      {...rest}
      ref={(node) => {
        fluid?.setViewport(node);
        assignRef(ref, node);
      }}
      className={mergeClassName(styles.viewport, className)}
    />
  );
}

export type CarouselContentProps = ComponentPropsWithoutRef<
  typeof SdkCarouselContent
>;

/** 轮播卡片轨道容器 */
export function CarouselContent({
  className,
  ...rest
}: CarouselContentProps) {
  return (
    <SdkCarouselContent
      {...rest}
      className={mergeClassName(styles.content, className)}
    />
  );
}

export type CarouselItemProps = ComponentPropsWithoutRef<
  typeof SdkCarouselItem
>;

/** 单个轮播切片（离屏时由内核自动置为 inert） */
export function CarouselItem({ className, ...rest }: CarouselItemProps) {
  return (
    <SdkCarouselItem
      {...rest}
      className={mergeClassName(styles.item, className)}
    />
  );
}

export type CarouselControlsProps = ComponentPropsWithoutRef<"div">;

/** 底部控制栏布局容器（左侧指示圆点，右侧前后翻页按钮） */
export function CarouselControls({
  className,
  ...rest
}: CarouselControlsProps) {
  return <div {...rest} className={cx(styles.controls, className)} />;
}

export type CarouselPreviousProps = ComponentPropsWithoutRef<
  typeof SdkCarouselPrevious
>;

/** 上一页按钮（RTL 下自动镜像箭头） */
export function CarouselPrevious({
  children,
  className,
  "aria-label": ariaLabel = "上一项",
  ...rest
}: CarouselPreviousProps) {
  return (
    <SdkCarouselPrevious
      aria-label={ariaLabel}
      {...rest}
      className={mergeClassName(cx(styles.navBtn, styles.navArrow), className)}
    >
      {children ?? <ChevronLeftIcon />}
    </SdkCarouselPrevious>
  );
}

export type CarouselNextProps = ComponentPropsWithoutRef<
  typeof SdkCarouselNext
>;

/** 下一页按钮（RTL 下自动镜像箭头） */
export function CarouselNext({
  children,
  className,
  "aria-label": ariaLabel = "下一项",
  ...rest
}: CarouselNextProps) {
  return (
    <SdkCarouselNext
      aria-label={ariaLabel}
      {...rest}
      className={mergeClassName(cx(styles.navBtn, styles.navArrow), className)}
    >
      {children ?? <ChevronRightIcon />}
    </SdkCarouselNext>
  );
}

export type CarouselIndicatorsProps = Omit<
  ComponentPropsWithRef<typeof SdkCarouselIndicatorGroup>,
  "children"
>;

/** 轮播页码圆点指示器组（随滚动进度连续插值，相邻圆点 1:1 实时伸缩混色交接） */
export function CarouselIndicators({
  ref,
  className,
  ...rest
}: CarouselIndicatorsProps) {
  const fluid = useContext(CarouselFluidContext);

  return (
    <SdkCarouselIndicatorGroup
      {...rest}
      ref={(node) => {
        fluid?.setIndicatorGroup(node);
        assignRef(ref, node);
      }}
      className={mergeClassName(styles.indicators, className)}
    >
      {({ pageCount }) => {
        if (pageCount) {
          queueMicrotask(() => fluid?.syncIndicators());
        }
        return Array.from({ length: pageCount ?? 0 }, (_, index) => (
          <SdkCarouselIndicator
            key={index}
            page={index + 1}
            aria-label={`切换到第 ${index + 1} 项`}
            className={styles.indicator}
          />
        ));
      }}
    </SdkCarouselIndicatorGroup>
  );
}

export type CarouselPlayToggleProps = ComponentPropsWithoutRef<
  typeof SdkCarouselPlayToggle
>;

/** 自动轮播播放/暂停切换按钮（配合 `playing` / `defaultPlaying` 使用） */
export function CarouselPlayToggle({
  children,
  className,
  ...rest
}: CarouselPlayToggleProps) {
  return (
    <SdkCarouselPlayToggle
      {...rest}
      className={mergeClassName(styles.navBtn, className)}
    >
      {children ??
        ((state) => (
          <>
            <span className={styles.srOnly}>
              {state.playing ? "暂停自动轮播" : "开始自动轮播"}
            </span>
            {state.playing ? <PauseIcon /> : <PlayIcon />}
          </>
        ))}
    </SdkCarouselPlayToggle>
  );
}

function PlayIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.5 3.1 13 8l-8.5 4.9V3.1Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <rect x="3.8" y="3" width="3" height="10" rx="1" />
      <rect x="9.2" y="3" width="3" height="10" rx="1" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 3.5 5.5 8 10 12.5" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3.5 10.5 8 6 12.5" />
    </svg>
  );
}
