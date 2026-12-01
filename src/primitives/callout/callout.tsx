"use client";

import {
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoCircleIcon,
  XCircleIcon,
  XIcon,
} from "../../icons";
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./callout.module.scss";

export type CalloutTone = "info" | "success" | "warning" | "danger" | "neutral";

export interface CalloutProps
  extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  /** 语义类型：info（默认）、success、warning、danger、neutral */
  tone?: CalloutTone;
  /** 提示标题（可选；短文案可直接只传 children） */
  title?: ReactNode;
  /** 自定义前置图标（传入 null 可隐藏默认图标） */
  icon?: ReactNode | null;
  /** 右侧尾随操作槽（如重试按钮、去设置链接） */
  action?: ReactNode;
  /** 传入后展示关闭按钮（带平滑折畳收起动效后触发回调） */
  onClose?: () => void;
  /** 关闭按钮无障碍文案 */
  closeLabel?: string;
}

function DefaultToneIcon({ tone }: { tone: CalloutTone }) {
  if (tone === "success") {
    return <CheckCircleIcon />;
  }
  if (tone === "warning") {
    return <AlertTriangleIcon />;
  }
  if (tone === "danger") {
    return <XCircleIcon />;
  }
  return <InfoCircleIcon />;
}

/**
 * 页内常驻状态提示横幅（Callout / Inline Alert，替代旧版内联 `Message`）。
 *
 * 用于表单报错、权限提示、环境异常、授权风险说明等需要持久停留于页面内的反馈，
 * 支持轻柔浮现入场与关闭时的高度折叠平滑退场，与临时飘浮的 `Toast`、阻断确认的 `Alert` 职责分明。
 */
export function Callout({
  tone = "info",
  title,
  icon,
  action,
  onClose,
  closeLabel = "关闭提示",
  role,
  className,
  children,
  ...rest
}: CalloutProps) {
  const [leaving, setLeaving] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleClose = () => {
    if (!onClose || leaving) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onClose();
      return;
    }
    setLeaving(true);
    timerRef.current = window.setTimeout(() => {
      onClose();
    }, 200);
  };

  const resolvedRole =
    role ?? (tone === "danger" || tone === "warning" ? "alert" : "status");

  return (
    <div
      className={styles.collapse}
      data-leaving={leaving ? "" : undefined}
    >
      <div className={styles.collapseInner}>
        <div
          role={resolvedRole}
          data-tone={tone}
          data-leaving={leaving ? "" : undefined}
          className={cx(styles.root, styles[tone], className)}
          {...rest}
        >
          {icon !== null && (
            <span className={styles.icon}>
              {icon ?? <DefaultToneIcon tone={tone} />}
            </span>
          )}
          <div className={styles.body}>
            {title != null && <p className={styles.title}>{title}</p>}
            {children != null && <div className={styles.content}>{children}</div>}
          </div>
          {(action != null || onClose) && (
            <div className={styles.trailing}>
              {action}
              {onClose && (
                <button
                  type="button"
                  className={styles.close}
                  aria-label={closeLabel}
                  onClick={handleClose}
                >
                  <XIcon size={13} strokeWidth={2} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
