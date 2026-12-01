"use client";

import {
  Children,
  isValidElement,
  useCallback,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from "react";
import { CheckIcon, SpinnerIcon, XIcon } from "../../icons";
import { cx } from "../../utils/cx";
import styles from "./steps.module.scss";

export type StepsOrientation = "horizontal" | "vertical";
export type StepsSize = "sm" | "md";
export type StepStatus = "upcoming" | "current" | "completed" | "error" | "loading";

export interface StepProps {
  /** 步骤主标题 */
  title: ReactNode;
  /** 可选步骤副标题说明 */
  description?: ReactNode;
  /** 自定义节点图标（默认按状态展示序号 / 对勾 / 异常叉 / 加载圈） */
  icon?: ReactNode;
  /** 显式覆盖当前步骤状态（常用于标识某步校验失败 `error` 或异步中 `loading`） */
  status?: StepStatus;
  /** 是否禁用该步点击切换 */
  disabled?: boolean;
  /** 可选步骤面板内容：水平模式渲染在底部面板，垂直模式内嵌展开在步骤下方 */
  children?: ReactNode;
}

/**
 * 步骤声明项：作为 `<Steps>` 的直接子元素使用。
 */
export function Step(_props: StepProps): ReactElement | null {
  return null;
}

Step.displayName = "Step";

export interface StepsProps
  extends Omit<ComponentPropsWithoutRef<"div">, "defaultValue"> {
  /** 受控当前步骤索引（从 0 开始；等于步骤总数表示全部完成） */
  value?: number;
  /** 非受控默认步骤索引，默认 0 */
  defaultValue?: number;
  /** 步骤切换回调 */
  onValueChange?: (step: number) => void;
  /** 排列方向：horizontal（水平，默认）或 vertical（垂直） */
  orientation?: StepsOrientation;
  /** 尺寸档位：sm / md，默认 md */
  size?: StepsSize;
  /**
   * 是否允许点击步骤头切换：
   * - `false`（默认）：只读进度指示；
   * - `"completed"`：仅允许回点已完成的步骤；
   * - `true`：允许点击任意未禁用步骤。
   */
  allowClickSelect?: boolean | "completed";
  /** 当所有步骤都完成（`value >= steps.length`）时渲染的完成态内容 */
  completedContent?: ReactNode;
  /** 无障碍区域标签 */
  "aria-label"?: string;
}

function resolveStepStatus(
  index: number,
  active: number,
  explicit?: StepStatus,
): StepStatus {
  if (explicit) return explicit;
  if (index < active) return "completed";
  if (index === active) return "current";
  return "upcoming";
}

/**
 * Apple HIG · macOS 27 流程步骤向导（零 WebGL，区别于数值微调器 `Stepper`）。
 *
 * 适用于 MFA 两步验证向导、空间初始化、分步导入配置与审批进度条；
 * 严格遵循「不单靠颜色传达状态」：已完成配对勾、异常配叉号、加载配旋转圈、当前步带 `aria-current="step"`。
 */
export function Steps({
  value,
  defaultValue = 0,
  onValueChange,
  orientation = "horizontal",
  size = "md",
  allowClickSelect = false,
  completedContent,
  "aria-label": ariaLabel = "流程步骤",
  className,
  children,
  ...rest
}: StepsProps) {
  const isControlled = value !== undefined;
  const [innerStep, setInnerStep] = useState(defaultValue);
  const active = isControlled ? value : innerStep;

  const steps: StepProps[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement<StepProps>(child) && child.type === Step) {
      steps.push(child.props);
    }
  });

  const handleSelect = useCallback(
    (index: number) => {
      if (!isControlled) {
        setInnerStep(index);
      }
      onValueChange?.(index);
    },
    [isControlled, onValueChange],
  );

  const iconSize = size === "sm" ? 13 : 14;
  const activeStep = active >= 0 && active < steps.length ? steps[active] : null;
  const isAllCompleted = active >= steps.length && steps.length > 0;
  const horizontalPanelContent = isAllCompleted
    ? completedContent
    : activeStep?.children;

  return (
    <div
      {...rest}
      aria-label={ariaLabel}
      className={cx(
        styles.root,
        orientation === "vertical" ? styles.vertical : styles.horizontal,
        size === "sm" && styles.sm,
        className,
      )}
    >
      <ol className={styles.list}>
        {steps.map((step, index) => {
          const status = resolveStepStatus(index, active, step.status);
          const isLast = index === steps.length - 1;
          const canClick =
            !step.disabled &&
            (allowClickSelect === true ||
              (allowClickSelect === "completed" && index < active));

          const indicatorContent =
            status === "loading" ? (
              <SpinnerIcon
                size={iconSize}
                className={styles.spinner}
                trackOpacity={0.24}
              />
            ) : status === "completed" ? (
              <CheckIcon size={iconSize} strokeWidth={2.3} />
            ) : status === "error" ? (
              <XIcon size={iconSize} strokeWidth={2.3} />
            ) : (
              step.icon ?? index + 1
            );

          const headBody = (
            <>
              <span className={styles.indicator} aria-hidden="true">
                {indicatorContent}
              </span>
              <span className={styles.text}>
                <span className={styles.title}>{step.title}</span>
                {step.description !== undefined && (
                  <span className={styles.description}>{step.description}</span>
                )}
              </span>
            </>
          );

          return (
            <li
              key={index}
              data-status={status}
              aria-current={status === "current" ? "step" : undefined}
              className={styles.item}
            >
              {canClick ? (
                <button
                  type="button"
                  disabled={step.disabled}
                  onClick={() => handleSelect(index)}
                  className={cx(styles.head, styles.headInteractive)}
                >
                  {headBody}
                </button>
              ) : (
                <div className={styles.head}>{headBody}</div>
              )}

              {orientation === "horizontal" && !isLast && (
                <div
                  aria-hidden="true"
                  data-completed={index < active ? "" : undefined}
                  className={styles.connector}
                >
                  <span className={styles.connectorFill} />
                </div>
              )}

              {orientation === "vertical" && (!isLast || step.children !== undefined) && (
                <div className={styles.verticalBody}>
                  <div className={styles.verticalRail} aria-hidden="true">
                    {!isLast && (
                      <div
                        data-completed={index < active ? "" : undefined}
                        className={styles.connector}
                      >
                        <span className={styles.connectorFill} />
                      </div>
                    )}
                  </div>
                  <div className={styles.verticalContent}>
                    {status === "current" && step.children}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {orientation === "horizontal" && horizontalPanelContent !== undefined && (
        <div className={styles.panel}>{horizontalPanelContent}</div>
      )}

      {orientation === "vertical" && isAllCompleted && completedContent !== undefined && (
        <div className={styles.panel}>{completedContent}</div>
      )}
    </div>
  );
}

export default Steps;
