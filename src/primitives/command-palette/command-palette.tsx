import {
  Command as SdkCommand,
  CommandEmpty as SdkCommandEmpty,
  CommandGroup as SdkCommandGroup,
  CommandGroupLabel as SdkCommandGroupLabel,
  CommandInput as SdkCommandInput,
  CommandItem as SdkCommandItem,
  CommandItemIcon as SdkCommandItemIcon,
  CommandItemText as SdkCommandItemText,
  CommandList as SdkCommandList,
  CommandPage as SdkCommandPage,
  CommandSeparator as SdkCommandSeparator,
  CommandShortcut as SdkCommandShortcut,
  CommandStatus as SdkCommandStatus,
} from "@ui-sdk/react/command";
import {
  Dialog as SdkDialog,
  DialogBackdrop as SdkDialogBackdrop,
  DialogContent as SdkDialogContent,
  DialogTitle as SdkDialogTitle,
} from "@ui-sdk/react/dialog";
import { useShortcut } from "@ui-sdk/react/shortcuts";
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useCallback,
  useState,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./command-palette.module.scss";

/** 命令面板宽度档位 */
export type CommandPaletteSize = "sm" | "md" | "lg";

export type CommandProps = ComponentPropsWithoutRef<typeof SdkCommand> & {
  /** 是否渲染独立边框表面（嵌入页面而非放在 CommandPalette 弹窗内时建议开启） */
  embedded?: boolean;
};

/**
 * 可独立嵌入的命令检索容器（基于 @ui-sdk/react/command，零 WebGL）。
 * 自动处理实时过滤、关键词高亮、多级页面（`CommandPage`）与屏幕阅读器播报。
 */
export function Command({
  embedded = false,
  className,
  ...rest
}: CommandProps) {
  return (
    <SdkCommand
      {...rest}
      className={mergeClassName(
        cx(styles.command, embedded && styles.commandEmbedded),
        className,
      )}
    />
  );
}

export type CommandPaletteProps = Omit<
  ComponentPropsWithoutRef<typeof SdkCommand>,
  "children"
> & {
  /** 面板内容（通常包含 `CommandInput`、`CommandList`、`CommandEmpty`、`CommandFooter`） */
  children?: ReactNode;
  /** 受控打开状态 */
  open?: boolean;
  /** 非受控默认打开状态 */
  defaultOpen?: boolean;
  /** 打开状态变更回调 */
  onOpenChange?: (open: boolean) => void;
  /** 全局唤起快捷键（默认 `"mod+k"` 即 macOS `⌘K` / Windows `Ctrl+K`；传 `false` 禁用） */
  shortcut?: string | false;
  /** 执行某条命令后是否自动关闭面板，默认 true */
  closeOnAction?: boolean;
  /** 面板宽度档位，默认 md */
  size?: CommandPaletteSize;
  /** 屏幕阅读器可读的对话框无障碍标题，默认「命令面板」 */
  label?: string;
  /** 面板弹窗容器自定义类名 */
  dialogClassName?: string;
};

/**
 * Apple HIG 搜索模式 · Spotlight 风格全局命令面板（`⌘K`，零 WebGL）。
 * 顶部锚定定位（过滤条目数量变化时不上下跳动），内置焦点陷阱、Esc 退出与焦点回还。
 */
export function CommandPalette({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  shortcut = "mod+k",
  closeOnAction = true,
  size = "md",
  label = "命令面板",
  dialogClassName,
  onAction,
  className,
  ...commandProps
}: CommandPaletteProps) {
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = open ?? innerOpen;

  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) {
        setInnerOpen(next);
      }
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );

  // 注册全局快捷键（如 mod+k），传 false 时跳过注册，避免多实例冲突
  useShortcut(shortcut === false ? null : shortcut, (event) => {
    event.preventDefault();
    setOpen(!isOpen);
  });

  const handleAction: CommandProps["onAction"] = (value, details) => {
    onAction?.(value, details);
    if (closeOnAction) {
      setOpen(false);
    }
  };

  return (
    <SdkDialog open={isOpen} onOpenChange={(next) => setOpen(next)}>
      <SdkDialogBackdrop className={styles.backdrop} />
      <SdkDialogContent
        className={mergeClassName(
          cx(styles.dialog, styles[size]),
          dialogClassName,
        )}
      >
        <SdkDialogTitle className={styles.srOnly}>{label}</SdkDialogTitle>
        <SdkCommand
          {...commandProps}
          onAction={handleAction}
          className={mergeClassName(styles.command, className)}
        >
          {children}
        </SdkCommand>
      </SdkDialogContent>
    </SdkDialog>
  );
}

export type CommandInputProps = ComponentPropsWithoutRef<
  typeof SdkCommandInput
> & {
  /** 是否在输入框右侧显示 `Esc` 键帽提示，默认 true */
  showEscHint?: boolean;
  /** 自定义输入框外层包裹类名 */
  wrapperClassName?: string;
};

/** Spotlight 顶部搜索输入框（方向键切换高亮项时始终保持输入焦点） */
export function CommandInput({
  showEscHint = true,
  wrapperClassName,
  className,
  placeholder = "搜索命令、页面或快捷操作…",
  "aria-label": ariaLabel = "搜索命令",
  ...rest
}: CommandInputProps) {
  return (
    <div className={cx(styles.inputWrap, wrapperClassName)}>
      <span className={styles.searchIcon} aria-hidden="true">
        <SearchIcon />
      </span>
      <SdkCommandInput
        {...rest}
        aria-label={ariaLabel}
        placeholder={placeholder}
        className={mergeClassName(styles.input, className)}
      />
      {showEscHint && (
        <kbd className={styles.kbd} aria-hidden="true">
          Esc
        </kbd>
      )}
    </div>
  );
}

export type CommandListProps = ComponentPropsWithoutRef<typeof SdkCommandList>;

/** 可滚动的命令候选列表 */
export function CommandList({ className, ...rest }: CommandListProps) {
  return (
    <SdkCommandList
      {...rest}
      className={mergeClassName(styles.list, className)}
    />
  );
}

export type CommandGroupProps = ComponentPropsWithoutRef<
  typeof SdkCommandGroup
>;

/** 命令语义分组（组内无匹配项时自动隐藏） */
export function CommandGroup({ className, ...rest }: CommandGroupProps) {
  return (
    <SdkCommandGroup
      {...rest}
      className={mergeClassName(styles.group, className)}
    />
  );
}

export type CommandGroupLabelProps = ComponentPropsWithoutRef<
  typeof SdkCommandGroupLabel
>;

/** 命令分组小标题 */
export function CommandGroupLabel({
  className,
  ...rest
}: CommandGroupLabelProps) {
  return (
    <SdkCommandGroupLabel
      {...rest}
      className={mergeClassName(styles.groupLabel, className)}
    />
  );
}

export type CommandItemProps = Omit<
  ComponentPropsWithoutRef<typeof SdkCommandItem>,
  "children"
> & {
  /** 命令主文案（留空时自动取 `label` 并以 `<mark>` 高亮命中字） */
  children?: ReactNode;
  /** 前导图标 */
  icon?: ReactNode;
  /** RTL 布局下是否镜像前导图标 */
  mirrorIcon?: boolean;
  /** 标题下方的简短副标题说明 */
  description?: ReactNode;
  /** 右侧快捷键提示文本（如 `⌘N`；若在 CommandItem 上已传 `shortcut` 键序列也会自动格式化） */
  shortcutHint?: string;
};

/** 单条可执行命令（自动高亮搜索命中字、展示图标与平台快捷键） */
export function CommandItem({
  children,
  icon,
  mirrorIcon,
  description,
  shortcutHint,
  shortcut,
  className,
  ...rest
}: CommandItemProps) {
  return (
    <SdkCommandItem
      {...rest}
      shortcut={shortcut}
      className={mergeClassName(styles.item, className)}
    >
      {icon !== undefined && (
        <SdkCommandItemIcon mirror={mirrorIcon} className={styles.itemIcon}>
          {icon}
        </SdkCommandItemIcon>
      )}
      <span className={styles.itemBody}>
        <SdkCommandItemText className={styles.itemText}>
          {children}
        </SdkCommandItemText>
        {description !== undefined && (
          <span className={styles.itemDesc}>{description}</span>
        )}
      </span>
      {(shortcut || shortcutHint) && (
        <SdkCommandShortcut className={styles.shortcut}>
          {shortcutHint}
        </SdkCommandShortcut>
      )}
    </SdkCommandItem>
  );
}

export type CommandItemTextProps = ComponentPropsWithoutRef<
  typeof SdkCommandItemText
>;

/** 命令文本高亮槽位（自定义行布局时可单独使用） */
export function CommandItemText({
  className,
  ...rest
}: CommandItemTextProps) {
  return (
    <SdkCommandItemText
      {...rest}
      className={mergeClassName(styles.itemText, className)}
    />
  );
}

export type CommandItemIconProps = ComponentPropsWithoutRef<
  typeof SdkCommandItemIcon
>;

/** 命令图标槽位（自动跳过屏幕阅读器与搜索过滤） */
export function CommandItemIcon({
  className,
  ...rest
}: CommandItemIconProps) {
  return (
    <SdkCommandItemIcon
      {...rest}
      className={mergeClassName(styles.itemIcon, className)}
    />
  );
}

export type CommandShortcutProps = ComponentPropsWithoutRef<
  typeof SdkCommandShortcut
>;

/** 平台自适应快捷键标签（自动转换 macOS `⌘` 与 Windows `Ctrl`） */
export function CommandShortcut({
  className,
  ...rest
}: CommandShortcutProps) {
  return (
    <SdkCommandShortcut
      {...rest}
      className={mergeClassName(styles.shortcut, className)}
    />
  );
}

export type CommandPageProps = ComponentPropsWithoutRef<typeof SdkCommandPage>;

/** 多层级子页面命令集（按 Backspace 返回上一层） */
export function CommandPage(props: CommandPageProps) {
  return <SdkCommandPage {...props} />;
}

export type CommandSeparatorProps = ComponentPropsWithoutRef<
  typeof SdkCommandSeparator
>;

/** 命令分组分割线（搜索过滤时自动隐藏） */
export function CommandSeparator({
  className,
  ...rest
}: CommandSeparatorProps) {
  return (
    <SdkCommandSeparator
      {...rest}
      className={mergeClassName(styles.separator, className)}
    />
  );
}

export type CommandEmptyProps = Omit<
  ComponentPropsWithoutRef<typeof SdkCommandEmpty>,
  "children"
> & {
  /** 无匹配结果时的主提示，默认「未找到匹配的命令」 */
  children?: ReactNode;
  /** 符合 Apple HIG 搜索模式的辅助建议文案 */
  hint?: ReactNode;
};

/** 无结果引导空态（放在 `CommandList` 外部，出现时自动向屏幕阅读器播报） */
export function CommandEmpty({
  children = "未找到匹配的命令",
  hint = "尝试更换关键词，或按 Esc 清空搜索条件",
  className,
  ...rest
}: CommandEmptyProps) {
  return (
    <SdkCommandEmpty
      {...rest}
      className={mergeClassName(styles.empty, className)}
    >
      <span>{children}</span>
      {hint && <span className={styles.emptyHint}>{hint}</span>}
    </SdkCommandEmpty>
  );
}

export type CommandStatusProps = ComponentPropsWithoutRef<
  typeof SdkCommandStatus
>;

/** 屏幕阅读器礼貌状态播报区（用于结果计数或异步加载反馈） */
export function CommandStatus({ className, ...rest }: CommandStatusProps) {
  return (
    <SdkCommandStatus
      {...rest}
      className={mergeClassName(styles.status, className)}
    />
  );
}

export type CommandFooterProps = ComponentPropsWithoutRef<"div">;

/** 命令面板底部快捷键操作指引条（默认呈现方向键 / 回车 / Esc 提示） */
export function CommandFooter({
  children,
  className,
  ...rest
}: CommandFooterProps) {
  return (
    <div {...rest} className={cx(styles.footer, className)}>
      {children ?? (
        <span className={styles.footerHints} aria-hidden="true">
          <span className={styles.footerHint}>
            <kbd className={styles.kbd}>↑</kbd>
            <kbd className={styles.kbd}>↓</kbd>
            选择
          </span>
          <span className={styles.footerHint}>
            <kbd className={styles.kbd}>↵</kbd>
            执行
          </span>
          <span className={styles.footerHint}>
            <kbd className={styles.kbd}>Esc</kbd>
            关闭
          </span>
        </span>
      )}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="7.2" cy="7.2" r="4.8" />
      <path d="m11 11 3 3" />
    </svg>
  );
}
