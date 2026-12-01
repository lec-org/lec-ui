import { createIcon, type IconProps } from "./create-icon";

/* ============================================================================
 * 1. 方向与导航（Directional & Navigation）
 *    注：RTL 布局下由宿主按需对方向性图标施加 scaleX(-1) 镜像。
 * ============================================================================ */

/** 向下折叠 / 下拉展开箭头 */
export const ChevronDownIcon = /*#__PURE__*/ createIcon(
  "ChevronDownIcon",
  <path d="m6 9 6 6 6-6" />,
);

/** 向上折叠 / 步进递增箭头 */
export const ChevronUpIcon = /*#__PURE__*/ createIcon(
  "ChevronUpIcon",
  <path d="m6 15 6-6 6 6" />,
);

/** 向左返回 / 上一页箭头 */
export const ChevronLeftIcon = /*#__PURE__*/ createIcon(
  "ChevronLeftIcon",
  <path d="m15 6-6 6 6 6" />,
);

/** 向右进入 / 子菜单 / 下一页箭头 */
export const ChevronRightIcon = /*#__PURE__*/ createIcon(
  "ChevronRightIcon",
  <path d="m9 6 6 6-6 6" />,
);

/** 双左箭头（跳转首页） */
export const ChevronsLeftIcon = /*#__PURE__*/ createIcon(
  "ChevronsLeftIcon",
  <>
    <path d="m11 6-6 6 6 6" />
    <path d="m18 6-6 6 6 6" />
  </>,
);

/** 双右箭头（跳转末页） */
export const ChevronsRightIcon = /*#__PURE__*/ createIcon(
  "ChevronsRightIcon",
  <>
    <path d="m6 6 6 6-6 6" />
    <path d="m13 6 6 6-6 6" />
  </>,
);

/** 向右直线箭头（动作推进 / 日期区间连接） */
export const ArrowRightIcon = /*#__PURE__*/ createIcon(
  "ArrowRightIcon",
  <>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </>,
);

/* ============================================================================
 * 2. 基础动作与状态控制（Actions & Selection）
 * ============================================================================ */

export interface CheckIconProps extends IconProps {
  /** 是否开启描边绘制动画标记（供 GlassActionButton 成功态使用） */
  draw?: boolean;
}

/** 选中对勾图标（遵循 Apple HIG：RTL 书写方向下保持正向不翻转） */
export function CheckIcon({
  size = 16,
  width,
  height,
  strokeWidth = 2,
  draw = false,
  role,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  ...rest
}: CheckIconProps) {
  const hasLabel = Boolean(ariaLabel);
  return (
    <svg
      width={width ?? size}
      height={height ?? size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={role ?? (hasLabel ? "img" : undefined)}
      aria-label={ariaLabel}
      aria-hidden={hasLabel ? undefined : (ariaHidden ?? true)}
      {...rest}
    >
      <path
        data-glass-draw={draw ? "" : undefined}
        d="M4.5 12.75l5.5 5.5 9.5-12.5"
      />
    </svg>
  );
}

/** 关闭 / 清除 / 移除叉号 */
export const XIcon = /*#__PURE__*/ createIcon(
  "XIcon",
  <path d="M6 6l12 12M18 6 6 18" />,
);

/** 减号 / 复选框半选态（Indeterminate）横线 */
export const MinusIcon = /*#__PURE__*/ createIcon(
  "MinusIcon",
  <path d="M5 12h14" />,
  { defaultStrokeWidth: 2.2 },
);

/** 实心圆点（单选菜单选中指示器） */
export const DotIcon = /*#__PURE__*/ createIcon(
  "DotIcon",
  <circle cx="12" cy="12" r="5" />,
  { filled: true },
);

/** 搜索放大镜 */
export const SearchIcon = /*#__PURE__*/ createIcon(
  "SearchIcon",
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>,
);

/** 星芒 / 情境微提示图标（Tip / 智能辅助） */
export const SparklesIcon = /*#__PURE__*/ createIcon(
  "SparklesIcon",
  <path d="M12 3 14.1 8.9 20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1L12 3Z" />,
);

/** Apple SF Symbols 风格圆润五角星路径（线框与实心共用以确保像素级重合） */
const STAR_PATH =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

export interface StarIconProps extends IconProps {
  /** 是否实心填充态，默认 false（线框） */
  filled?: boolean;
}

/** 圆润五角星（支持线框/实心双态，用于评分与收藏） */
export function StarIcon({
  size = 16,
  width,
  height,
  strokeWidth = 1.75,
  filled = false,
  role,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  ...rest
}: StarIconProps) {
  const hasLabel = Boolean(ariaLabel);
  return (
    <svg
      width={width ?? size}
      height={height ?? size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={role ?? (hasLabel ? "img" : undefined)}
      aria-label={ariaLabel}
      aria-hidden={hasLabel ? undefined : (ariaHidden ?? true)}
      {...rest}
    >
      <path d={STAR_PATH} />
    </svg>
  );
}

/* ============================================================================
 * 3. 语义状态反馈与加载（Status & Loading）
 * ============================================================================ */

/** 成功圆环对勾 */
export const CheckCircleIcon = /*#__PURE__*/ createIcon(
  "CheckCircleIcon",
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="m8.2 12.3 2.6 2.6 5.2-5.6" />
  </>,
);

/** 错误圆环叉号 */
export const XCircleIcon = /*#__PURE__*/ createIcon(
  "XCircleIcon",
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="m9 9 6 6M15 9l-6 6" />
  </>,
);

/** 警告三角感叹号 */
export const AlertTriangleIcon = /*#__PURE__*/ createIcon(
  "AlertTriangleIcon",
  <>
    <path d="M12 3.5 21 19.5H3L12 3.5Z" />
    <path d="M12 9.5v4.5M12 16.8v.2" />
  </>,
);

/** 信息圆环提示 */
export const InfoCircleIcon = /*#__PURE__*/ createIcon(
  "InfoCircleIcon",
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 10.8v5.2M12 7.8v.2" />
  </>,
);

export interface SpinnerIconProps extends IconProps {
  /** 底轨环不透明度，默认 0.24 */
  trackOpacity?: number;
}

/** 带淡色底轨的旋转加载圈（供 Button / Progress / Toast / Form 使用） */
export function SpinnerIcon({
  size = 16,
  width,
  height,
  strokeWidth = 2.25,
  trackOpacity = 0.24,
  role,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  ...rest
}: SpinnerIconProps) {
  const hasLabel = Boolean(ariaLabel);
  return (
    <svg
      width={width ?? size}
      height={height ?? size}
      viewBox="0 0 24 24"
      fill="none"
      role={role ?? (hasLabel ? "img" : undefined)}
      aria-label={ariaLabel}
      aria-hidden={hasLabel ? undefined : (ariaHidden ?? true)}
      {...rest}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity={trackOpacity}
        strokeWidth={strokeWidth}
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 单弧开口旋转圈（供液态玻璃按钮 / 滑动确认加载态使用） */
export const LoaderArcIcon = /*#__PURE__*/ createIcon(
  "LoaderArcIcon",
  <path d="M21 12a9 9 0 1 1-6.22-8.56" />,
  { defaultStrokeWidth: 2.5 },
);

/* ============================================================================
 * 4. 时间、文件、媒体与工具（Time, Files, Media & Tools）
 * ============================================================================ */

/** 日历图标 */
export const CalendarIcon = /*#__PURE__*/ createIcon(
  "CalendarIcon",
  <>
    <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
    <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
  </>,
);

/** 时钟图标（遵循 Apple HIG RTL 规范：保持正向不翻转） */
export const ClockIcon = /*#__PURE__*/ createIcon(
  "ClockIcon",
  <>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 7v5l3.2 2" />
  </>,
);

/** 收件箱 / 空状态占位图标 */
export const InboxIcon = /*#__PURE__*/ createIcon(
  "InboxIcon",
  <path d="M4 13.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3.5M4 13.5 6.5 6a2 2 0 0 1 1.9-1.5h7.2a2 2 0 0 1 1.9 1.5l2.5 7.5M4 13.5h4.5l1.5 2h4l1.5-2H20" />,
);

/** 文件上传图标 */
export const UploadIcon = /*#__PURE__*/ createIcon(
  "UploadIcon",
  <>
    <path d="M12 15V5.5M12 5.5 8.25 9.25M12 5.5l3.75 3.75" />
    <path d="M4.75 15.25v2.25A2.25 2.25 0 0 0 7 19.75h10a2.25 2.25 0 0 0 2.25-2.25v-2.25" />
  </>,
);

/** 文档文件图标 */
export const FileIcon = /*#__PURE__*/ createIcon(
  "FileIcon",
  <>
    <path d="M6 3h7.5L19 8.5V19.5A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5V4.5A1.5 1.5 0 0 1 6 3Z" />
    <path d="M13.5 3v5.5H19" />
  </>,
);

/** 复制图标（双页叠放，SF Symbols 光学对齐） */
export const CopyIcon = /*#__PURE__*/ createIcon(
  "CopyIcon",
  <>
    <rect x="9" y="9" width="11" height="11" rx="2.25" />
    <path d="M6 15H5.75A1.75 1.75 0 0 1 4 13.25V5.75A1.75 1.75 0 0 1 5.75 4h7.5A1.75 1.75 0 0 1 15 5.75V6" />
  </>,
);

/** 播放键（实心，遵循 Apple HIG RTL 规范：保持正向不翻转） */
export const PlayIcon = /*#__PURE__*/ createIcon(
  "PlayIcon",
  <path d="M7 4.8 19.5 12 7 19.2V4.8Z" />,
  { filled: true },
);

/** 暂停键（实心） */
export const PauseIcon = /*#__PURE__*/ createIcon(
  "PauseIcon",
  <>
    <rect x="6" y="4.5" width="4.2" height="15" rx="1.4" />
    <rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" />
  </>,
  { filled: true },
);

/** 屏幕吸管取色图标 */
export const PipetteIcon = /*#__PURE__*/ createIcon(
  "PipetteIcon",
  <>
    <path d="m2 22 1-1h3l9-9" />
    <path d="M3 21v-3l9-9" />
    <path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" />
  </>,
);

/** 破图 / 图片不可用占位图标 */
export const ImageOffIcon = /*#__PURE__*/ createIcon(
  "ImageOffIcon",
  <>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="9" cy="9" r="1.5" />
    <path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.1 0L6 19" />
  </>,
);

/** 顺时针旋转 90° 图标 */
export const RotateCwIcon = /*#__PURE__*/ createIcon(
  "RotateCwIcon",
  <>
    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
  </>,
);

/** 水平镜像翻转图标 */
export const FlipHorizontalIcon = /*#__PURE__*/ createIcon(
  "FlipHorizontalIcon",
  <>
    <path d="M12 3v18" />
    <path d="m8 7-5 5 5 5V7Z" />
    <path d="m16 7 5 5-5 5V7Z" />
  </>,
);
