import {
  FlipHorizontalIcon as BaseFlipHorizontalIcon,
  ImageOffIcon,
  RotateCwIcon as BaseRotateCwIcon,
  SearchIcon,
  XIcon,
} from "../../icons";
import {
  ImageCropper as SdkImageCropper,
  ImageCropperFlip as SdkImageCropperFlip,
  ImageCropperGrid as SdkImageCropperGrid,
  ImageCropperHandle as SdkImageCropperHandle,
  ImageCropperImage as SdkImageCropperImage,
  ImageCropperRotate as SdkImageCropperRotate,
  ImageCropperSelection as SdkImageCropperSelection,
  ImageCropperViewport as SdkImageCropperViewport,
  ImageCropperZoom as SdkImageCropperZoom,
} from "@ui-sdk/react/image-cropper";
import {
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import { useOverlayRegistration } from "../provider";
import styles from "./image.module.scss";

/** 图片容器圆角档位 */
export type ImageRadius = "none" | "sm" | "md" | "lg" | "full";

/** 图片适配填充模式 */
export type ImageFit = "cover" | "contain" | "fill";

export interface ImageProps
  extends Omit<ComponentPropsWithoutRef<"img">, "placeholder"> {
  /** 固定纵横比（如 `"16 / 9"`、`"4 / 3"`、`1`），用于预留布局空间杜绝 CLS 抖动 */
  aspectRatio?: CSSProperties["aspectRatio"];
  /** 填充方式，默认 cover */
  fit?: ImageFit;
  /** 圆角档位，默认 md */
  radius?: ImageRadius;
  /** 加载失败或无图时的自定义回退内容 */
  fallback?: ReactNode;
  /** 可选图注文字（使用语义 `<figcaption>`） */
  caption?: ReactNode;
  /** 是否开启点击放大轻灯箱预览（基于原生 Top Layer `<dialog>`，零外部依赖） */
  preview?: boolean;
  /** 可选高清预览图地址（缺省直接复用 src） */
  previewSrc?: string;
  /** 外层容器自定义类名 */
  wrapperClassName?: string;
}

/**
 * Apple HIG 内容展示 · 图片视图（Image View，零 WebGL）。
 * 支持显式 `aspectRatio` 杜绝布局抖动、加载中骨架平滑渐显、加载失败优雅兜底与可选轻量 Top Layer 放大预览。
 */
export function Image({
  src,
  alt = "",
  aspectRatio,
  fit = "cover",
  radius = "md",
  fallback,
  caption,
  preview = false,
  previewSrc,
  wrapperClassName,
  className,
  style,
  onLoad,
  onError,
  ...rest
}: ImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">(
    src ? "loading" : "error",
  );
  const [previewOpen, setPreviewOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useOverlayRegistration(previewOpen);

  useLayoutEffect(() => {
    if (!src) {
      setStatus("error");
      return;
    }
    const el = imgRef.current;
    if (el?.complete) {
      setStatus(el.naturalWidth > 0 ? "loaded" : "error");
    } else {
      setStatus("loading");
    }
  }, [src]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (previewOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [previewOpen]);

  const canPreview = preview && status === "loaded" && Boolean(previewSrc ?? src);

  const openPreview = () => {
    if (!canPreview) return;
    setZoomed(false);
    setPreviewOpen(true);
  };

  const closePreview = () => {
    setPreviewOpen(false);
    setZoomed(false);
  };

  const frame = (
    <div
      className={cx(
        styles.frame,
        styles[`radius_${radius}`],
        canPreview && styles.framePreviewable,
        wrapperClassName,
      )}
      style={{ aspectRatio, ...style }}
      data-status={status}
    >
      {status === "loading" && (
        <span className={styles.skeleton} aria-hidden="true" />
      )}
      {status === "error" ? (
        <div className={styles.fallback} role="img" aria-label={alt || "图片加载失败"}>
          {fallback ?? (
            <>
              <ImageBrokenIcon />
              <span>图片暂不可用</span>
            </>
          )}
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          {...rest}
          className={cx(
            styles.img,
            styles[`fit_${fit}`],
            status === "loaded" && styles.loaded,
            className,
          )}
          onLoad={(e) => {
            setStatus("loaded");
            onLoad?.(e);
          }}
          onError={(e) => {
            setStatus("error");
            onError?.(e);
          }}
        />
      )}
      {canPreview && (
        <button
          type="button"
          className={styles.previewTrigger}
          aria-label={alt ? `放大预览 ${alt}` : "放大预览图片"}
          onClick={openPreview}
        >
          <span className={styles.previewHint} aria-hidden="true">
            <SearchIcon size={15} />
            <span>预览</span>
          </span>
        </button>
      )}
      {preview && (
        <dialog
          ref={dialogRef}
          className={styles.previewDialog}
          aria-label={alt || "图片预览"}
          onClose={closePreview}
          onClick={(e) => {
            if (e.target === e.currentTarget) closePreview();
          }}
        >
          {previewOpen && (
            <div className={styles.previewStage}>
              <div className={styles.previewToolbar}>
                <button
                  type="button"
                  className={styles.previewBtn}
                  onClick={() => setZoomed((z) => !z)}
                >
                  {zoomed ? "还原 100%" : "放大 160%"}
                </button>
                <button
                  type="button"
                  className={styles.previewCloseBtn}
                  aria-label="关闭图片预览"
                  onClick={closePreview}
                >
                  <XIcon size={16} />
                </button>
              </div>
              <div className={styles.previewMediaWrap}>
                <img
                  src={previewSrc ?? src}
                  alt={alt}
                  className={cx(
                    styles.previewImg,
                    zoomed && styles.previewImgZoomed,
                  )}
                  onClick={() => setZoomed((z) => !z)}
                />
              </div>
              {(caption || alt) && (
                <p className={styles.previewCaption}>{caption ?? alt}</p>
              )}
            </div>
          )}
        </dialog>
      )}
    </div>
  );

  if (!caption) return frame;

  return (
    <figure className={styles.figure}>
      {frame}
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}

export type ImageCropperProps = Omit<
  ComponentPropsWithoutRef<typeof SdkImageCropper>,
  "children"
> & {
  /** 图片替代文本 */
  alt?: string;
  /** 裁剪视口高度（像素），默认 240 */
  height?: number;
  /** 是否显示内置底部控制栏（缩放滑块、旋转、镜像），默认 true */
  showControls?: boolean;
  /** 自定义内部结构 */
  children?: ReactNode;
};

/**
 * Apple HIG 选择与输入 · 图片裁剪器（Image Well / Cropper，基于 @ui-sdk/react/image-cropper，零 WebGL）。
 * 支持圆形头像或矩形封面裁剪、拖拽平移、滚轮/滑块缩放、90° 旋转、水平镜像与三分构图网格，配合 `cropImage` 直接导出结果。
 */
export function ImageCropper({
  alt = "待裁剪图片",
  height = 240,
  showControls = true,
  shape = "circle",
  mode = "frame",
  children,
  className,
  ...rest
}: ImageCropperProps) {
  return (
    <SdkImageCropper
      shape={shape}
      mode={mode}
      {...rest}
      className={mergeClassName(styles.cropperRoot, className)}
    >
      {children ?? (
        <>
          <SdkImageCropperViewport
            className={styles.cropperViewport}
            style={{ height }}
          >
            <SdkImageCropperImage alt={alt} className={styles.cropperImg} />
            <SdkImageCropperSelection
              aria-label="裁剪选区"
              className={styles.cropperSelection}
            >
              <SdkImageCropperGrid className={styles.cropperGrid} />
            </SdkImageCropperSelection>
            {mode === "box" && (
              <>
                <SdkImageCropperHandle
                  position="nw"
                  aria-label="调整左上角"
                  className={styles.cropperHandle}
                />
                <SdkImageCropperHandle
                  position="ne"
                  aria-label="调整右上角"
                  className={styles.cropperHandle}
                />
                <SdkImageCropperHandle
                  position="sw"
                  aria-label="调整左下角"
                  className={styles.cropperHandle}
                />
                <SdkImageCropperHandle
                  position="se"
                  aria-label="调整右下角"
                  className={styles.cropperHandle}
                />
              </>
            )}
          </SdkImageCropperViewport>

          {showControls && (
            <div className={styles.cropperControls}>
              <span className={styles.zoomLabel} aria-hidden="true">
                缩放
              </span>
              <SdkImageCropperZoom
                aria-label="缩放比例"
                className={styles.cropperZoom}
              />
              <div className={styles.cropperActions}>
                <SdkImageCropperRotate
                  aria-label="顺时针旋转 90 度"
                  title="顺时针旋转 90°"
                  className={styles.cropperBtn}
                >
                  <RotateCwIcon />
                </SdkImageCropperRotate>
                <SdkImageCropperFlip
                  direction="horizontal"
                  aria-label="水平镜像翻转"
                  title="水平镜像翻转"
                  className={styles.cropperBtn}
                >
                  <FlipHorizontalIcon />
                </SdkImageCropperFlip>
              </div>
            </div>
          )}
        </>
      )}
    </SdkImageCropper>
  );
}

function ImageBrokenIcon() {
  return <ImageOffIcon size={20} strokeWidth={1.6} />;
}

function RotateCwIcon() {
  return <BaseRotateCwIcon size={14} strokeWidth={1.8} />;
}

function FlipHorizontalIcon() {
  return <BaseFlipHorizontalIcon size={14} strokeWidth={1.8} />;
}
