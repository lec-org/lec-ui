"use client";

import { Button } from "@ui-sdk/react/button";
import {
  Children,
  cloneElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";

import {
  GlassLayer,
  type GlassMaterial,
  type GlassOptics,
} from "../../engine/glass-layer";
import { cx } from "../../utils/cx";
import styles from "./button.module.scss";

export type GlassButtonSize = "sm" | "md" | "lg" | "xl";
export type GlassButtonShape = "pill" | "rounded" | "square";

export interface GlassButtonProps
  extends Omit<ComponentProps<typeof Button>, "children" | "className"> {
  /** 按钮内容；省略且仅传 `icon` 时自动呈现为等宽圆形/方形图标按钮。 */
  children?: ReactNode;
  /** 玻璃材质：`clear` 为透明折射玻璃（默认）；`tinted` 采样宿主自身 CSS 背景色渲染有色玻璃。 */
  material?: GlassMaterial;
  /** 控件尺寸阶梯：`sm`(32px) / `md`(40px) / `lg`(48px) / `xl`(64px)。 */
  size?: GlassButtonSize;
  /** 默认圆角形态，外部传入的 `className` 可自由覆盖任意 `border-radius`。 */
  shape?: GlassButtonShape;
  /** 可选图标节点（推荐搭配 `lucide-react` 或 `@lec-space/icons`）。 */
  icon?: ReactNode;
  /** 图标位置，默认位于文案末尾。 */
  iconPosition?: "start" | "end";
  /** 透明玻璃着霜浓度（0–1），越大越柔和可读。 */
  tint?: number;
  /** 是否开启按住橡胶筋拖拽拉伸与回弹（默认开启）。 */
  pull?: boolean;
  /** 光学细调参数，直接透传至共享 WebGL2 引擎。 */
  optics?: GlassOptics;
  /** 将液态玻璃直接挂载到单个子元素（如路由 `<Link>`），替代默认 `<button>`。 */
  asChild?: boolean;
  className?: string;
}

const PendingSpinner = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    data-glass-spin=""
    aria-hidden="true"
  >
    <path d="M21 12a9 9 0 1 1-6.22-8.56" />
  </svg>
);

/**
 * 液态玻璃按钮原子（Press）。
 *
 * 行为由 `@ui-sdk/react/button` 托管：当 `onClick` 返回 Promise 时，
 * 自动进入 `data-pending` / `aria-busy` 状态阻止重复提交，并在按钮内展示旋转加载指示器；
 * 视觉由共享 WebGL2 `GlassLayer` 绘制，支持悬停水滴微颤、按压保色透光、橡胶筋拖拽与近距按钮融合。
 */
export function GlassButton({
  children,
  material = "clear",
  size = "md",
  shape = "pill",
  icon,
  iconPosition = "end",
  tint,
  pull = true,
  optics,
  asChild = false,
  className,
  type = "button",
  ...rest
}: GlassButtonProps) {
  const isIconOnly = icon != null && children == null;
  const classes = cx(
    styles.root,
    styles[size],
    styles[shape],
    styles[material],
    className,
  );

  // 契约要求：GlassLayer 必须作为 data-glass-host 宿主的第一个子节点
  const renderContent = (label: ReactNode, pending = false) => {
    const activeIcon = pending ? <PendingSpinner /> : icon;
    const hasIcon = activeIcon != null;
    const effectivePosition = icon != null ? iconPosition : "start";
    return (
      <>
        <GlassLayer
          material={material}
          tint={tint}
          pull={pull}
          optics={optics}
        />
        {hasIcon && effectivePosition === "start" && activeIcon}
        {label}
        {hasIcon && effectivePosition === "end" && activeIcon}
      </>
    );
  };

  if (asChild) {
    const child = Children.only(children) as ReactElement<{
      className?: string;
      children?: ReactNode;
    }>;
    return cloneElement(
      child,
      {
        ...rest,
        "data-glass-host": "",
        "data-icon-only": isIconOnly ? "" : undefined,
        className: cx(classes, child.props.className),
      } as Record<string, unknown>,
      renderContent(child.props.children),
    );
  }

  return (
    <Button
      data-glass-host=""
      data-icon-only={isIconOnly ? "" : undefined}
      type={type}
      className={classes}
      {...rest}
    >
      {(state) => renderContent(children, state.pending)}
    </Button>
  );
}

export default GlassButton;
