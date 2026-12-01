import {
  ColorPicker as SdkColorPicker,
  ColorPickerArea as SdkColorPickerArea,
  ColorPickerAreaThumb as SdkColorPickerAreaThumb,
  ColorPickerEyeDropper as SdkColorPickerEyeDropper,
  ColorPickerInput as SdkColorPickerInput,
  ColorPickerSlider as SdkColorPickerSlider,
  ColorPickerSliderThumb as SdkColorPickerSliderThumb,
  ColorPickerSwatch as SdkColorPickerSwatch,
  ColorPickerSwatches as SdkColorPickerSwatches,
  ColorPickerSwatchItem as SdkColorPickerSwatchItem,
} from "@ui-sdk/react/color-picker";
import { type ComponentPropsWithoutRef, type ReactNode, useState } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import styles from "./color-picker.module.scss";

/** Apple HIG macOS 经典系统预设色板 */
export const APPLE_COLOR_SWATCHES = [
  "#007aff",
  "#5856d6",
  "#af52de",
  "#ff2d55",
  "#ff3b30",
  "#ff9500",
  "#ffcc00",
  "#34c759",
  "#00c7be",
  "#5ac8fa",
  "#8e8e93",
  "#1c1c1e",
] as const;

export type ColorPickerProps = Omit<
  ComponentPropsWithoutRef<typeof SdkColorPicker>,
  "children"
> & {
  /** 是否显示透明度（Alpha）滑块，默认 false */
  showAlpha?: boolean;
  /** 是否显示色值文本输入框与浏览器原生吸管按钮，默认 true */
  showInput?: boolean;
  /** 预设色板列表；传空数组 `[]` 隐藏预设色板，默认使用 Apple 系统色板 */
  swatches?: readonly string[];
  /** 是否渲染外框表面（独立嵌入页面时建议开启），默认 true */
  bordered?: boolean;
  /** 自定义内部结构 */
  children?: ReactNode;
};

/**
 * Apple HIG 选择与输入 · 嵌入式取色面板（基于 @ui-sdk/react/color-picker，零 WebGL）。
 * 包含 2D 饱和度/明度取色画板、色相/透明度滑块、CSS/HEX 文本直输、浏览器原生吸管与预设色板。
 */
export function ColorPicker({
  showAlpha = false,
  showInput = true,
  swatches = APPLE_COLOR_SWATCHES,
  bordered = true,
  defaultValue = "#007aff",
  value,
  children,
  className,
  "aria-label": ariaLabel = "颜色选择器",
  ...rest
}: ColorPickerProps) {
  return (
    <SdkColorPicker
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      aria-label={ariaLabel}
      {...rest}
      className={mergeClassName(
        cx(styles.panel, bordered && styles.bordered),
        className,
      )}
    >
      {children ?? (
        <>
          <SdkColorPickerArea className={styles.area}>
            <SdkColorPickerAreaThumb
              aria-label="选择饱和度与明度"
              className={styles.areaThumb}
            />
          </SdkColorPickerArea>

          <div className={styles.sliders}>
            <SdkColorPickerSlider channel="hue" className={styles.slider}>
              <SdkColorPickerSliderThumb
                aria-label="色相"
                className={styles.sliderThumb}
              />
            </SdkColorPickerSlider>

            {showAlpha && (
              <SdkColorPickerSlider
                channel="alpha"
                className={cx(styles.slider, styles.alphaSlider)}
              >
                <SdkColorPickerSliderThumb
                  aria-label="不透明度"
                  className={styles.sliderThumb}
                />
              </SdkColorPickerSlider>
            )}
          </div>

          {showInput && (
            <div className={styles.inputRow}>
              <SdkColorPickerSwatch className={styles.previewSwatch} />
              <SdkColorPickerInput
                aria-label="颜色值"
                className={styles.input}
              />
              <SdkColorPickerEyeDropper
                aria-label="从屏幕吸取颜色"
                className={styles.eyeDropper}
              >
                <PipetteIcon />
              </SdkColorPickerEyeDropper>
            </div>
          )}

          {swatches.length > 0 && (
            <SdkColorPickerSwatches
              aria-label="预设色板"
              className={styles.swatches}
            >
              {swatches.map((hex) => (
                <SdkColorPickerSwatchItem
                  key={hex}
                  value={hex}
                  aria-label={`选择颜色 ${hex}`}
                  className={styles.swatchItem}
                />
              ))}
            </SdkColorPickerSwatches>
          )}
        </>
      )}
    </SdkColorPicker>
  );
}

/** ColorWell 触发器尺寸 */
export type ColorWellSize = "sm" | "md" | "lg";

export interface ColorWellProps
  extends Omit<ColorPickerProps, "bordered" | "children" | "className"> {
  /** 触发按钮自定义类名 */
  className?: string;
  /** 触发色块尺寸档位，默认 md */
  size?: ColorWellSize;
  /** 触发色块形态：圆角矩形 `rounded` 或圆形 `circle`，默认 rounded */
  shape?: "rounded" | "circle";
  /** 是否在色块旁展示当前色值文字（如 `#007aff`），默认 false */
  showValue?: boolean;
  /** 气泡浮现方向，默认 bottom */
  side?: "top" | "bottom" | "left" | "right";
  /** 气泡对齐方式，默认 start */
  align?: "start" | "center" | "end";
}

/**
 * Apple HIG 选择与输入 · 色块取色器（Color Well，零 WebGL）。
 * 以紧凑的 macOS 色块按钮呈现当前色，点击后以非阻断无玻璃气泡展开完整取色盘。
 */
export function ColorWell({
  size = "md",
  shape = "rounded",
  showValue = false,
  side = "bottom",
  align = "start",
  value,
  defaultValue = "#007aff",
  onValueChange,
  disabled,
  className,
  "aria-label": ariaLabel = "选择颜色",
  ...rest
}: ColorWellProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;

  return (
    <Popover>
      <PopoverTrigger
        disabled={disabled}
        aria-label={`${ariaLabel}（当前 ${current}）`}
        className={mergeClassName(
          cx(
            styles.wellTrigger,
            styles[`well_${size}`],
            shape === "circle" && !showValue && styles.wellCircle,
          ),
          className,
        )}
      >
        <span
          className={cx(
            styles.wellChip,
            shape === "circle" && styles.wellChipCircle,
          )}
          aria-hidden="true"
        >
          <span
            className={styles.wellFill}
            style={{ backgroundColor: current }}
          />
        </span>
        {showValue && <span className={styles.wellText}>{current}</span>}
      </PopoverTrigger>
      <PopoverContent
        side={side}
        align={align}
        className={styles.popoverContent}
      >
        <ColorPicker
          {...rest}
          bordered={false}
          value={current}
          disabled={disabled}
          onValueChange={(next, details) => {
            if (value === undefined) {
              setUncontrolled(next);
            }
            onValueChange?.(next, details);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

function PipetteIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m2 22 1-1h3l9-9" />
      <path d="M3 21v-3l9-9" />
      <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
    </svg>
  );
}
