import type {
  ChartAreaStateStyle,
  ChartBarStateStyle,
  ChartLineStateStyle,
  ChartMarkState,
  ChartMarkStateStyle,
  ChartMarkStateTransition,
  ChartMotionTransition,
  ChartRectStateStyle,
} from "@tanstack/charts";
import { motion } from "@tanstack/charts/motion";

/**
 * Apple HIG Fluid Motion 临界阻尼弹簧过渡：
 * 阻尼比约 0.94（几乎零过冲、约 260ms 干脆落位），用于柱高/折线/扇区切换与首次进入形变。
 */
export const APPLE_SPRING_TRANSITION: ChartMotionTransition = {
  type: "spring",
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};

/**
 * 悬浮读数卡（Tooltip）磁吸跟随弹簧过渡：
 * 刚度略高、响应更快，配合 @tanstack/charts 速度继承，滑过数据点时顺滑跟随不拖影。
 */
export const APPLE_TOOLTIP_MOTION: ChartMotionTransition = {
  type: "spring",
  stiffness: 420,
  damping: 36,
  mass: 0.8,
};

/** 焦点高亮与非焦点柔和退隐的统一快速阻尼过渡（150ms ease-out，尊重减弱动效） */
export const APPLE_FOCUS_TRANSITION: ChartMarkStateTransition = {
  type: "tween",
  duration: 150,
  easing: "ease-out",
  respectReducedMotion: true,
};

/**
 * 全局复用的 Apple Fluid Motion SVG 物理动效渲染器单例：
 * - `initial: true`：首次渲染优雅显现；
 * - `resize: false`：容器/窗口尺寸变化时不滞后卡顿；
 * - `respectReducedMotion: true`：系统开启减弱动效时自动瞬切。
 */
export const APPLE_MOTION_RENDERER = motion({
  initial: true,
  resize: false,
  respectReducedMotion: true,
  transition: APPLE_SPRING_TRANSITION,
});

/** 柱状图 / 区间条形图 / 瀑布图：聚焦柱组保持全亮，非聚焦柱条柔和退隐至 0.36 */
export const APPLE_BAR_GROUP_FOCUS_STATES: readonly ChartMarkState<
  any,
  ChartBarStateStyle<any>
>[] = [
  {
    when: { focus: "unmatched" },
    style: { opacity: 0.36 },
    transition: APPLE_FOCUS_TRANSITION,
  },
  {
    when: { focus: "group" },
    style: { opacity: 1 },
    transition: APPLE_FOCUS_TRANSITION,
  },
];

/** 单柱聚焦（直方图 / 区间浮条 / 瀑布图）：仅聚焦当前柱条，其余柱柔和退隐 */
export const APPLE_BAR_PRIMARY_FOCUS_STATES: readonly ChartMarkState<
  any,
  ChartBarStateStyle<any>
>[] = [
  {
    when: { focus: "unmatched" },
    style: { opacity: 0.36 },
    transition: APPLE_FOCUS_TRANSITION,
  },
  {
    when: { focus: "primary" },
    style: { opacity: 1 },
    transition: APPLE_FOCUS_TRANSITION,
  },
];

/** 矩形分箱（直方图）：聚焦当前分箱高亮，其余分箱柔和退隐 */
export const APPLE_RECT_PRIMARY_FOCUS_STATES: readonly ChartMarkState<
  any,
  ChartRectStateStyle<any>
>[] = [
  {
    when: { focus: "unmatched" },
    style: { opacity: 0.36 },
    transition: APPLE_FOCUS_TRANSITION,
  },
  {
    when: { focus: "primary" },
    style: { opacity: 1 },
    transition: APPLE_FOCUS_TRANSITION,
  },
];

/** 环形图 / 饼图扇区：非聚焦扇区柔和退隐，聚焦扇区微增描边突出层次 */
export const APPLE_DONUT_FOCUS_STATES: readonly ChartMarkState<
  any,
  ChartAreaStateStyle<any>
>[] = [
  {
    when: { focus: "unmatched" },
    style: { opacity: 0.38 },
    transition: APPLE_FOCUS_TRANSITION,
  },
  {
    when: { focus: "primary" },
    style: { opacity: 1, strokeWidth: 2.5 },
    transition: APPLE_FOCUS_TRANSITION,
  },
];

/** 折线图多系列聚焦：非当前聚焦折线退隐，聚焦折线微增粗凸显 */
export const APPLE_LINE_SERIES_FOCUS_STATES: readonly ChartMarkState<
  any,
  ChartLineStateStyle<any>
>[] = [
  {
    when: { focus: "unmatched" },
    style: { opacity: 0.35 },
    transition: APPLE_FOCUS_TRANSITION,
  },
  {
    when: { focus: "series" },
    style: { opacity: 1, strokeWidth: 2.75 },
    transition: APPLE_FOCUS_TRANSITION,
  },
];

/** 散点 / 气泡图：聚焦点位微增描边突出，其余点位柔和退隐 */
export const APPLE_SCATTER_FOCUS_STATES: readonly ChartMarkState<
  any,
  ChartMarkStateStyle<any>
>[] = [
  {
    when: { focus: "unmatched" },
    style: { opacity: 0.3 },
    transition: APPLE_FOCUS_TRANSITION,
  },
  {
    when: { focus: "primary" },
    style: { opacity: 1, strokeWidth: 2.25 },
    transition: APPLE_FOCUS_TRANSITION,
  },
];

/** 热力矩阵图：聚焦单元格勾勒清晰前景色边框，周围格轻柔退暗 */
export const APPLE_HEATMAP_FOCUS_STATES: readonly ChartMarkState<
  any,
  ChartMarkStateStyle<any>
>[] = [
  {
    when: { focus: "unmatched" },
    style: { opacity: 0.56 },
    transition: APPLE_FOCUS_TRANSITION,
  },
  {
    when: { focus: "primary" },
    style: { opacity: 1, stroke: "var(--lg-fg)", strokeWidth: 1.75 },
    transition: APPLE_FOCUS_TRANSITION,
  },
];
