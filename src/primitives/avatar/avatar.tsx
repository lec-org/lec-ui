import {
  Avatar as SdkAvatar,
  AvatarFallback as SdkAvatarFallback,
  AvatarImage as SdkAvatarImage,
} from "@ui-sdk/react/avatar";
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./avatar.module.scss";

/** 头像尺寸档位 */
export type AvatarSize = "sm" | "md" | "lg" | "xl";

/** 头像轮廓形状 */
export type AvatarShape = "circle" | "rounded";

interface AvatarGroupContextValue {
  size?: AvatarSize;
  shape?: AvatarShape;
}

const AvatarGroupContext = createContext<AvatarGroupContextValue | null>(null);

export type AvatarProps = ComponentPropsWithoutRef<typeof SdkAvatar> & {
  /** 尺寸规格，默认 md（36px）；位于 AvatarGroup 内时默认继承组尺寸 */
  size?: AvatarSize;
  /** 轮廓形状：circle（圆形，默认）或 rounded（圆角矩形） */
  shape?: AvatarShape;
  /** 快捷图片地址（传入时自动渲染 AvatarImage，无需手动拼装子组件） */
  src?: string;
  /** 图片替代文本 */
  alt?: string;
  /** 图片未就绪或加载失败时的兜底内容（如姓名首字母） */
  fallback?: ReactNode;
};

/**
 * 基础无玻璃头像组件（纯 CSS Modules + @ui-sdk/react/avatar）。
 * 支持快捷属性 `<Avatar src="..." alt="张三" fallback="张" />` 或组合子组件两种写法。
 */
export function Avatar({
  size,
  shape,
  src,
  alt,
  fallback,
  className,
  children,
  ...rest
}: AvatarProps) {
  const groupCtx = useContext(AvatarGroupContext);
  const resolvedSize = size ?? groupCtx?.size ?? "md";
  const resolvedShape = shape ?? groupCtx?.shape ?? "circle";
  const hasShorthand = src !== undefined || fallback !== undefined;

  return (
    <SdkAvatar
      {...rest}
      className={mergeClassName(
        cx(
          styles.avatar,
          styles[resolvedSize],
          resolvedShape === "rounded" && styles.rounded,
        ),
        className,
      )}
    >
      {children ??
        (hasShorthand ? (
          <>
            {src && <AvatarImage src={src} alt={alt ?? ""} />}
            {fallback !== undefined && (
              <AvatarFallback>{fallback}</AvatarFallback>
            )}
          </>
        ) : null)}
    </SdkAvatar>
  );
}

export type AvatarImageProps = ComponentPropsWithoutRef<typeof SdkAvatarImage>;

/** 头像图片节点（加载完成前保持隐藏，避免闪烁破图） */
export function AvatarImage({ className, ...rest }: AvatarImageProps) {
  return (
    <SdkAvatarImage
      {...rest}
      className={mergeClassName(styles.image, className)}
    />
  );
}

export type AvatarFallbackProps = ComponentPropsWithoutRef<
  typeof SdkAvatarFallback
>;

/** 头像兜底占位（图片缺失或加载失败时显示） */
export function AvatarFallback({ className, ...rest }: AvatarFallbackProps) {
  return (
    <SdkAvatarFallback
      {...rest}
      className={mergeClassName(styles.fallback, className)}
    />
  );
}

export interface AvatarGroupProps extends ComponentPropsWithoutRef<"div"> {
  /** 最多展示的头像枚数，超出部分自动折叠为 `+N` 计数牌 */
  max?: number;
  /** 实际成员总数（用于后端仅分页返回前几枚头像但需展示真实剩余人数） */
  total?: number;
  /** 统一传递给子头像的尺寸档位，默认 sm */
  size?: AvatarSize;
  /** 统一传递给子头像的轮廓形状，默认 circle */
  shape?: AvatarShape;
  /** 自定义重叠负边距像素值（如 -10），不传时随 size 自动适配 */
  overlap?: number;
  /** 自定义溢出 `+N` 节点渲染（便于外层包裹 Tooltip / Popover） */
  renderOverflow?: (overflowCount: number) => ReactNode;
}

const GROUP_SIZE_CLASS: Record<AvatarSize, string> = {
  sm: styles.groupSm,
  md: styles.groupMd,
  lg: styles.groupLg,
  xl: styles.groupXl,
};

/**
 * 堆叠头像组（零 WebGL）：自动为每枚头像绘制表面隔离描边环、悬停微抬与 `+N` 溢出折叠。
 * 适用于文档贡献者、页面验证人、日程参与人与工作室在线成员展示。
 */
export function AvatarGroup({
  max,
  total,
  size = "sm",
  shape = "circle",
  overlap,
  renderOverflow,
  style,
  className,
  children,
  ...rest
}: AvatarGroupProps) {
  const validChildren = Children.toArray(children).filter((child) =>
    isValidElement(child),
  );
  const limit =
    max !== undefined && max > 0 ? Math.min(max, validChildren.length) : validChildren.length;
  const visible = validChildren.slice(0, limit);
  const totalCount = total !== undefined ? Math.max(total, validChildren.length) : validChildren.length;
  const overflowCount = Math.max(0, totalCount - visible.length);

  const mergedStyle: CSSProperties | undefined =
    overlap !== undefined
      ? ({
          ...style,
          "--lg-avatar-overlap": `${overlap}px`,
        } as CSSProperties)
      : style;

  return (
    <AvatarGroupContext.Provider value={{ size, shape }}>
      <div
        {...rest}
        role={rest.role ?? "group"}
        style={mergedStyle}
        className={cx(styles.group, GROUP_SIZE_CLASS[size], className)}
      >
        {visible}
        {overflowCount > 0 &&
          (renderOverflow ? (
            renderOverflow(overflowCount)
          ) : (
            <span
              className={cx(
                styles.overflow,
                styles[size],
                shape === "rounded" && styles.rounded,
              )}
              aria-label={`其余 ${overflowCount} 位成员`}
            >
              +{overflowCount}
            </span>
          ))}
      </div>
    </AvatarGroupContext.Provider>
  );
}
