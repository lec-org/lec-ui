import {
  OTPInput as SdkOTPInput,
  OTPInputGroup as SdkOTPInputGroup,
  OTPInputSeparator as SdkOTPInputSeparator,
  OTPInputSlot as SdkOTPInputSlot,
} from "@ui-sdk/react/otp-input";
import { type ComponentPropsWithoutRef, Fragment, type ReactNode } from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./otp-input.module.scss";

/** 验证码输入尺寸档位 */
export type OTPInputSize = "sm" | "md" | "lg";

export type OTPInputProps = Omit<
  ComponentPropsWithoutRef<typeof SdkOTPInput>,
  "children"
> & {
  /** 自定义槽位排布；省略时按 `maxLength` 自动渲染标准分组槽位 */
  children?: ReactNode;
  /** 槽位尺寸档位，默认 md */
  size?: OTPInputSize;
  /** 是否掩码显示已输入字符（安全验证码/PIN 场景，遵循 Apple HIG Privacy） */
  mask?: boolean;
  /** 校验错误态 */
  invalid?: boolean;
  /** 自动渲染模式下每组位宽（如 6 位按 3-3 分隔，传 `0` 不分组），默认 6 位时为 3 */
  groupSize?: number;
};

/**
 * Apple HIG 管理账户与数据输入 · 一次性验证码分段输入（基于 @ui-sdk/react/otp-input，零 WebGL）。
 * 原生支持 `autocomplete="one-time-code"` 短信自动填充、整段粘贴、退格回跳、掩码保护与 `onValueCommit` 完成回调。
 */
export function OTPInput({
  size = "md",
  maxLength = 6,
  mask = false,
  invalid = false,
  groupSize,
  children,
  className,
  "aria-invalid": ariaInvalid,
  "aria-label": ariaLabel = "一次性验证码",
  ...rest
}: OTPInputProps) {
  const isInvalid = invalid || ariaInvalid === true || ariaInvalid === "true";
  const resolvedGroupSize =
    groupSize !== undefined ? groupSize : maxLength === 6 ? 3 : 0;

  const renderDefaultSlots = () => {
    const indices = Array.from({ length: maxLength }, (_, i) => i);
    if (!resolvedGroupSize || resolvedGroupSize >= maxLength) {
      return (
        <OTPInputGroup>
          {indices.map((index) => (
            <OTPInputSlot key={index} index={index} mask={mask} />
          ))}
        </OTPInputGroup>
      );
    }

    const chunks: number[][] = [];
    for (let i = 0; i < indices.length; i += resolvedGroupSize) {
      chunks.push(indices.slice(i, i + resolvedGroupSize));
    }

    return chunks.map((chunk, chunkIdx) => (
      <Fragment key={chunk[0]}>
        {chunkIdx > 0 && <OTPInputSeparator />}
        <OTPInputGroup>
          {chunk.map((index) => (
            <OTPInputSlot key={index} index={index} mask={mask} />
          ))}
        </OTPInputGroup>
      </Fragment>
    ));
  };

  return (
    <SdkOTPInput
      maxLength={maxLength}
      aria-label={ariaLabel}
      aria-invalid={isInvalid || undefined}
      {...rest}
      className={mergeClassName(
        cx(styles.root, styles[size], isInvalid && styles.invalid),
        className,
      )}
    >
      {children ?? renderDefaultSlots()}
    </SdkOTPInput>
  );
}

export type OTPInputGroupProps = ComponentPropsWithoutRef<
  typeof SdkOTPInputGroup
>;

/** 验证码连续槽位分组容器 */
export function OTPInputGroup({ className, ...rest }: OTPInputGroupProps) {
  return (
    <SdkOTPInputGroup
      {...rest}
      className={mergeClassName(styles.group, className)}
    />
  );
}

export type OTPInputSlotProps = Omit<
  ComponentPropsWithoutRef<typeof SdkOTPInputSlot>,
  "children"
> & {
  /** 是否掩码显示字符（显示为实心圆点 `•`） */
  mask?: boolean;
};

/** 单个验证码字符槽位（自动渲染模拟闪烁光标与弹入动效） */
export function OTPInputSlot({
  mask = false,
  className,
  ...rest
}: OTPInputSlotProps) {
  return (
    <SdkOTPInputSlot
      {...rest}
      className={mergeClassName(styles.slot, className)}
    >
      {(state) => (
        <>
          {state.char ? (
            <span key={state.char} className={styles.char}>
              {mask ? "•" : state.char}
            </span>
          ) : null}
          {state.hasFakeCaret ? (
            <span className={styles.caret} aria-hidden="true" />
          ) : null}
        </>
      )}
    </SdkOTPInputSlot>
  );
}

export type OTPInputSeparatorProps = ComponentPropsWithoutRef<
  typeof SdkOTPInputSeparator
>;

/** 验证码分组间短横线分隔符 */
export function OTPInputSeparator({
  children,
  className,
  ...rest
}: OTPInputSeparatorProps) {
  return (
    <SdkOTPInputSeparator
      aria-hidden="true"
      {...rest}
      className={mergeClassName(styles.separator, className)}
    >
      {children ?? "–"}
    </SdkOTPInputSeparator>
  );
}
