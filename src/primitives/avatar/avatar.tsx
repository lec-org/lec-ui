import {
  Avatar as SdkAvatar,
  AvatarFallback as SdkAvatarFallback,
  AvatarImage as SdkAvatarImage,
} from "@ui-sdk/react/avatar";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./avatar.module.scss";

/** 头像尺寸档位 */
export type AvatarSize = "sm" | "md" | "lg" | "xl";

/** 头像轮廓形状 */
export type AvatarShape = "circle" | "rounded";

export type AvatarProps = ComponentPropsWithoutRef<typeof SdkAvatar> & {
  /** 尺寸规格，默认 md（36px） */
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
  size = "md",
  shape = "circle",
  src,
  alt,
  fallback,
  className,
  children,
  ...rest
}: AvatarProps) {
  const hasShorthand = src !== undefined || fallback !== undefined;
  return (
    <SdkAvatar
      {...rest}
      className={mergeClassName(
        cx(
          styles.avatar,
          styles[size],
          shape === "rounded" && styles.rounded,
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
