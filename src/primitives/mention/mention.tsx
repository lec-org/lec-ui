"use client";

import {
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  createTokenInputController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
  type Token,
  type TokenCodec,
  type TokenDeletion,
  type TokenInputController,
  type TokenInputSubmitDetails,
  type TokenInputValue,
  type TokenInputValueChangeDetails,
} from "@ui-sdk/react/token-input";
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuItem,
  TriggerMenuList,
  createTriggerMenuController,
  type TriggerBoundary,
  type TriggerDefinition,
  type TriggerMenuController,
  type TriggerMenuDataItem,
  type TriggerMenuSelectDetails,
} from "@ui-sdk/react/trigger-menu";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import { cx } from "../../utils/cx";
import styles from "./mention.module.scss";

export type MentionTone =
  | "accent"
  | "brand"
  | "neutral"
  | "success"
  | "warning"
  | "danger";

/** 同时兼容新规范 `sm`/`md` 与旧版 `small`/`regular` */
export type MentionSize = "sm" | "md" | "small" | "regular";

export interface MentionProps
  extends Omit<ComponentPropsWithoutRef<"span">, "onClick"> {
  /** 展示名称（如真名、Handle 或资源标题） */
  name: string;
  /** 可选头像链接；加载失败或未传时自动渲染姓名首字同心圆徽章 */
  avatar?: string;
  /** 是否为“提及当前用户自己”：开启后呈现高对比实色强调胶囊（纯白文字），一眼识别 */
  self?: boolean;
  /** 可选前缀符号，默认为空（头像胶囊本身已清晰表意人物提及；引用频道/文档时可传 `#`） */
  prefix?: string;
  /** 尺寸规格：`sm`（20px）/ `md`（24px 默认，与正文行高自然齐平；兼容 `small` / `regular`） */
  size?: MentionSize;
  /** 语义色调：默认 `accent`（克制的浅蓝微润底色 + 正文深墨色；配合 `self` 为高饱和实色） */
  tone?: MentionTone;
  /** 可选角色副标（按需传入，默认保持克制不堆叠嵌套标签） */
  roleLabel?: string;
  /** 可选尾标图标（如来源平台小标） */
  badge?: ReactNode;
  /** 传入后渲染为可键盘聚焦的交互 `<button>`（用于打开成员名片或主页） */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** 禁用交互态（配合 onClick 使用） */
  disabled?: boolean;
  /** 传入后展示移除按钮并在缩放退场后触发回调 */
  onRemove?: () => void;
  /** 移除按钮无障碍文案 */
  removeLabel?: string;
}

function getInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "?";
  return Array.from(trimmed)[0]?.toLocaleUpperCase() ?? "?";
}

function normalizeSize(size: MentionSize): "sm" | "md" {
  return size === "sm" || size === "small" ? "sm" : "md";
}

function normalizeTone(
  tone: MentionTone,
): "brand" | "neutral" | "success" | "warning" | "danger" {
  return tone === "accent" ? "brand" : tone;
}

function MentionAvatar({
  name,
  avatar,
  className,
}: {
  name: string;
  avatar?: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();

  useEffect(() => {
    setFailedSrc(undefined);
  }, [avatar]);

  const showImg = Boolean(avatar && failedSrc !== avatar);

  return (
    <span className={cx(styles.avatar, className)} aria-hidden="true">
      {showImg ? (
        <img src={avatar} alt="" onError={() => setFailedSrc(avatar)} />
      ) : (
        <span>{getInitial(name)}</span>
      )}
    </span>
  );
}

/**
 * 行内人物/对象提及胶囊原语（零 WebGL · Apple HIG 同心圆角几何）。
 *
 * 采用无描边柔润胶囊 + 同心内嵌圆形头像 + 正文齐平基线设计：
 * - 提及他人（默认）：极浅品牌蓝微润底色配深色正文墨水，自然融入行内阅读流；
 * - 提及自己（`self`）：高对比实色强调蓝底配纯白文字，在密集文本中一眼聚焦。
 */
export function Mention({
  name,
  avatar,
  self = false,
  prefix = "",
  size = "md",
  tone = "accent",
  roleLabel,
  badge,
  onClick,
  disabled = false,
  onRemove,
  removeLabel = "移除提及",
  className,
  ...rest
}: MentionProps) {
  const [leaving, setLeaving] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleRemove = () => {
    if (!onRemove || leaving) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      onRemove();
      return;
    }
    setLeaving(true);
    timerRef.current = window.setTimeout(() => {
      onRemove();
    }, 145);
  };

  const sizeKey = normalizeSize(size);
  const toneKey = normalizeTone(tone);

  const inner = (
    <>
      <MentionAvatar name={name} avatar={avatar} />
      <span className={styles.label}>
        {prefix && (
          <span className={styles.prefix} aria-hidden="true">
            {prefix}
          </span>
        )}
        <span className={styles.name}>{name}</span>
      </span>
      {roleLabel && <span className={styles.role}>{roleLabel}</span>}
      {badge && (
        <span className={styles.badge} aria-hidden="true">
          {badge}
        </span>
      )}
    </>
  );

  const cls = cx(
    styles.mention,
    styles[sizeKey],
    styles[toneKey],
    self && styles.self,
    onClick && styles.interactive,
    className,
  );

  if (onClick) {
    return (
      <button
        type="button"
        disabled={disabled}
        data-size={sizeKey}
        data-tone={toneKey}
        data-self={self ? "" : undefined}
        className={cls}
        onClick={onClick}
        {...(rest as ComponentPropsWithoutRef<"button">)}
      >
        {inner}
      </button>
    );
  }

  return (
    <span
      data-size={sizeKey}
      data-tone={toneKey}
      data-self={self ? "" : undefined}
      data-leaving={leaving ? "" : undefined}
      className={cls}
      {...rest}
    >
      {inner}
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          aria-label={removeLabel}
          onClick={(e) => {
            e.stopPropagation();
            handleRemove();
          }}
        >
          <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M3 3l6 6M9 3L3 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </span>
  );
}

export interface MentionGroupItem {
  id: string;
  name: string;
  avatar?: string;
  /** 是否为当前用户自己 */
  self?: boolean;
  prefix?: string;
  roleLabel?: string;
  tone?: MentionTone;
  badge?: ReactNode;
  title?: string;
}

export interface MentionGroupProps
  extends Omit<ComponentPropsWithoutRef<"div">, "onSelect"> {
  /** 要展示的成员或引用列表 */
  items: readonly MentionGroupItem[];
  /** 胶囊尺寸 */
  size?: MentionSize;
  /** 最多直接显示的胶囊数量，超出后折叠为 `+N` 提示胶囊 */
  maxVisible?: number;
  /** 点击某位成员胶囊时的回调 */
  onSelect?: (item: MentionGroupItem) => void;
  /** 点击 `+N` 溢出胶囊时的回调（传入后 `+N` 变为可点击按钮） */
  onOverflowClick?: () => void;
}

/**
 * 多人提及列表容器：自动流式换行并支持超量折叠为 `+N` 无描边同心胶囊。
 */
export function MentionGroup({
  items,
  size = "md",
  maxVisible,
  onSelect,
  onOverflowClick,
  className,
  ...rest
}: MentionGroupProps) {
  const sizeKey = normalizeSize(size);
  const visible =
    typeof maxVisible === "number" && maxVisible > 0
      ? items.slice(0, maxVisible)
      : items;
  const hiddenCount = Math.max(0, items.length - visible.length);

  return (
    <div className={cx(styles.group, className)} {...rest}>
      {visible.map((item) => (
        <Mention
          key={item.id}
          name={item.name}
          avatar={item.avatar}
          self={item.self}
          prefix={item.prefix}
          roleLabel={item.roleLabel}
          tone={item.tone}
          badge={item.badge}
          size={sizeKey}
          title={item.title}
          onClick={onSelect ? () => onSelect(item) : undefined}
        />
      ))}
      {hiddenCount > 0 &&
        (onOverflowClick ? (
          <button
            type="button"
            className={cx(
              styles.overflow,
              styles[`overflow_${sizeKey}`],
              styles.overflowInteractive,
            )}
            title={`还有 ${hiddenCount} 位成员`}
            onClick={onOverflowClick}
          >
            +{hiddenCount}
          </button>
        ) : (
          <span
            className={cx(styles.overflow, styles[`overflow_${sizeKey}`])}
            title={`还有 ${hiddenCount} 位成员`}
          >
            +{hiddenCount}
          </span>
        ))}
    </div>
  );
}

/* ===== 交互式 @提及 富文本输入框（基于 @ui-sdk/react/token-input + trigger-menu） ===== */

export interface MentionOption {
  /** 唯一标识（写入 Token `value`） */
  id: string;
  /** 展示名称（写入 Token `label` 并参与过滤） */
  name: string;
  /** 可选头像链接 */
  avatar?: string;
  /** 是否为当前登录用户自己（插入后高亮为实色蓝胶囊） */
  self?: boolean;
  /** 辅助说明（如 `@handle`、届别、所属应用） */
  description?: string;
  /** 可选角色标签（仅在候选面板展示，插入后保持胶囊极简） */
  roleLabel?: string;
  /** 插入后胶囊语义色 */
  tone?: MentionTone;
  /** 额外检索关键词（如拼音首字母、GitHub 账号） */
  keywords?: string[];
  /** 是否禁用 */
  disabled?: boolean;
}

export interface MentionTriggerConfig {
  /** 触发字符（如 `@`、`#`、`/`），自动兼容中文全角符号 `＠`、`＃`、`／` */
  char: string;
  /** Token 类型标识（默认 `mention`） */
  type?: string;
  /** 插入胶囊内是否展示前缀符号（默认 `@` 不显示冗余前缀，`#` 等非人物触发符保留前缀） */
  tokenPrefix?: string;
  /** 浮层顶部小标题提示（如 `提及成员`、`引用文档`） */
  heading?: ReactNode;
  /** 候选选项列表 */
  options: readonly MentionOption[];
  /** 该触发符下默认胶囊色调 */
  tone?: MentionTone;
  /** 触发边界规则，默认 `anywhere`（中文无需前置空格即可在 `请@苏晚晴` 处直接唤出） */
  boundary?: TriggerBoundary;
}

export interface MentionInputProps {
  /** 单触发模式（默认 `@`）的候选列表；多触发场景可直接传 `triggers` */
  options?: readonly MentionOption[];
  /** 多触发符配置（如同时支持 `@` 成员 + `#` 文档/工坊应用） */
  triggers?: readonly MentionTriggerConfig[];
  /** 单触发模式下的触发字符，默认 `@` */
  trigger?: string;
  /** 触发边界规则，默认 `anywhere`（兼容中文无空格输入） */
  boundary?: TriggerBoundary;
  /** 受控富文本值（字符串与原子 Token 交替数组，可用 `toText` / `fromText` 序列化） */
  value?: TokenInputValue;
  /** 非受控初始值 */
  defaultValue?: TokenInputValue;
  /** 内容变更回调 */
  onValueChange?: (
    value: TokenInputValue,
    details: TokenInputValueChangeDetails,
  ) => void;
  /** 选中某个候选项时的回调 */
  onMentionSelect?: (
    option: MentionOption,
    details: TriggerMenuSelectDetails<string>,
  ) => void;
  /** 快捷键提交回调（受 `submitShortcut` 控制） */
  onSubmit?: (value: TokenInputValue, details: TokenInputSubmitDetails) => void;
  /** 提交快捷键：`enter` 或 `mod+enter`（默认） */
  submitShortcut?: "enter" | "mod+enter";
  /** 退格删除原子胶囊策略：`select`（默认）/ `whole` / `revert` */
  tokenDeletion?: TokenDeletion;
  /** 输入占位文案 */
  placeholder?: string;
  /** 无匹配项时的空态文案 */
  emptyText?: ReactNode;
  /** 多行模式（默认 true） */
  multiline?: boolean;
  /** 已插入的胶囊内是否展示移除 `×` 按钮（默认 false，靠 Backspace 原子删除更清爽） */
  removableTokens?: boolean;
  /** 外部控制器 */
  controller?: TokenInputController;
  /** 触发菜单外部控制器 */
  menuController?: TriggerMenuController;
  /** 自定义 Token 序列化编解码器（默认 `[@label](type:value)`） */
  codec?: TokenCodec;
  /** 表单提交字段名 */
  name?: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否只读 */
  readOnly?: boolean;
  /** 无障碍标签 */
  "aria-label"?: string;
  className?: string;
  editorClassName?: string;
}

interface TokenDisplayData {
  name?: string;
  avatar?: string;
  self?: boolean;
  tone?: MentionTone;
  prefix?: string;
}

/**
 * 交互式 `@提及` 富文本输入框（基于 `@ui-sdk/react/token-input` + `@ui-sdk/react/trigger-menu`，零 WebGL）。
 *
 * 键入 `@`（或自定义 `#` / `/` 及中文全角 `＠`）时，在光标处平滑浮现候选列表；
 * 选中后插入与行内 `Mention` 完全一致的同心圆角无描边原子胶囊（自动区分 `self` 高亮蓝与常规柔润底）。
 */
export function MentionInput({
  options,
  triggers,
  trigger = "@",
  boundary = "anywhere",
  value,
  defaultValue,
  onValueChange,
  onMentionSelect,
  onSubmit,
  submitShortcut = "mod+enter",
  tokenDeletion = "select",
  placeholder = "输入内容，键入 @ 提及成员…",
  emptyText = "未找到匹配成员",
  multiline = true,
  removableTokens = false,
  controller,
  menuController,
  codec,
  name,
  disabled = false,
  readOnly = false,
  "aria-label": ariaLabel = "提及输入框",
  className,
  editorClassName,
}: MentionInputProps) {
  const triggerConfigs = useMemo<readonly MentionTriggerConfig[]>(() => {
    if (triggers && triggers.length > 0) return triggers;
    return [
      {
        char: trigger,
        type: "mention",
        options: options ?? [],
        tone: "accent",
        boundary,
      },
    ];
  }, [triggers, trigger, options, boundary]);

  const { triggerDefs, optionByTrigger, headingByTrigger } = useMemo(() => {
    const byTrigger = new Map<string, Map<string, MentionOption>>();
    const headings = new Map<string, ReactNode>();
    const defs: TriggerDefinition<string>[] = triggerConfigs.map((cfg) => {
      const map = new Map<string, MentionOption>();
      for (const opt of cfg.options) map.set(opt.id, opt);
      byTrigger.set(cfg.char, map);
      if (cfg.heading != null) headings.set(cfg.char, cfg.heading);

      const triggerType = cfg.type ?? "mention";
      const defaultTone = cfg.tone ?? "accent";
      // 人物 @ 触发默认不显示冗余 @ 前缀（头像即人物语义），非 @ 触发符保留前缀如 #
      const displayPrefix =
        cfg.tokenPrefix !== undefined
          ? cfg.tokenPrefix
          : cfg.char === "@"
            ? ""
            : cfg.char;

      return {
        char: cfg.char,
        type: triggerType,
        boundary: cfg.boundary ?? boundary,
        items: cfg.options.map((opt) => ({
          value: opt.id,
          label: opt.name,
          keywords: [
            opt.description,
            opt.roleLabel,
            ...(opt.keywords ?? []),
          ].filter((k): k is string => Boolean(k)),
          disabled: opt.disabled,
        })),
        insert: (item) => {
          const opt = map.get(String(item.value));
          const displayName = opt?.name ?? item.label;
          return {
            type: triggerType,
            value: String(item.value),
            label: displayName,
            data: {
              name: displayName,
              avatar: opt?.avatar,
              self: opt?.self,
              tone: opt?.tone ?? defaultTone,
              prefix: displayPrefix,
            },
          };
        },
      };
    });
    return {
      triggerDefs: defs,
      optionByTrigger: byTrigger,
      headingByTrigger: headings,
    };
  }, [triggerConfigs, boundary]);

  const fallbackOptionById = useMemo(() => {
    const map = new Map<string, { opt: MentionOption; cfg: MentionTriggerConfig }>();
    for (const cfg of triggerConfigs) {
      for (const opt of cfg.options) {
        if (!map.has(opt.id)) map.set(opt.id, { opt, cfg });
      }
    }
    return map;
  }, [triggerConfigs]);

  const renderInlineToken = (token: Token) => {
    const meta = (token.data ?? {}) as TokenDisplayData;
    const found = fallbackOptionById.get(token.value);
    const defaultPrefix =
      found?.cfg.tokenPrefix !== undefined
        ? found.cfg.tokenPrefix
        : found?.cfg.char && found.cfg.char !== "@"
          ? found.cfg.char
          : "";
    const prefix = meta.prefix ?? defaultPrefix;
    const rawName =
      meta.name ??
      found?.opt.name ??
      (token.label.startsWith("@") ? token.label.slice(1) : token.label);
    const avatar = meta.avatar ?? found?.opt.avatar;
    const isSelf = meta.self ?? found?.opt.self ?? false;
    const toneKey = normalizeTone(
      meta.tone ?? found?.opt.tone ?? found?.cfg.tone ?? "accent",
    );

    return (
      <TokenInputToken
        className={cx(
          styles.inlineToken,
          styles[toneKey],
          isSelf && styles.self,
        )}
      >
        <MentionAvatar
          name={rawName}
          avatar={avatar}
          className={styles.inlineAvatar}
        />
        <span className={styles.inlineLabel}>
          {prefix && (
            <span className={styles.prefix} aria-hidden="true">
              {prefix}
            </span>
          )}
          <span className={styles.name}>{rawName}</span>
        </span>
        {removableTokens && (
          <TokenInputTokenRemove className={styles.inlineRemove}>
            <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M3 3l6 6M9 3L3 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </TokenInputTokenRemove>
        )}
      </TokenInputToken>
    );
  };

  return (
    <div
      className={cx(
        styles.inputShell,
        multiline ? styles.multiline : styles.singleline,
        disabled && styles.inputDisabled,
        className,
      )}
    >
      <TokenInput
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        onSubmit={onSubmit}
        submitShortcut={submitShortcut}
        tokenDeletion={tokenDeletion}
        controller={controller}
        codec={codec}
        name={name}
        disabled={disabled}
        readOnly={readOnly}
        renderToken={renderInlineToken}
      >
        <TriggerMenu<string>
          triggers={triggerDefs}
          controller={menuController}
          onSelect={(selectedValue, details) => {
            const opt = optionByTrigger
              .get(details.trigger)
              ?.get(String(selectedValue));
            if (opt) onMentionSelect?.(opt, details);
          }}
        >
          <TokenInputEditor
            aria-label={ariaLabel}
            placeholder={placeholder}
            className={cx(styles.editor, editorClassName)}
          />
          <TriggerMenuContent sideOffset={8} className={styles.popup}>
            {({ trigger: activeTrigger, items }) => {
              const map = activeTrigger
                ? optionByTrigger.get(activeTrigger)
                : undefined;
              const heading = activeTrigger
                ? headingByTrigger.get(activeTrigger)
                : undefined;
              const flatItems = (items ?? []).filter(
                (entry): entry is TriggerMenuDataItem<string> =>
                  typeof entry === "object" &&
                  entry !== null &&
                  "value" in entry &&
                  "label" in entry,
              );

              return (
                <>
                  {heading != null && flatItems.length > 0 && (
                    <div className={styles.popupHeading}>{heading}</div>
                  )}
                  <TriggerMenuList className={styles.optionList}>
                    {flatItems.map((entry) => {
                      const opt = map?.get(String(entry.value));
                      const displayName = opt?.name ?? entry.label;
                      return (
                        <TriggerMenuItem
                          key={String(entry.value)}
                          value={String(entry.value)}
                          label={displayName}
                          disabled={entry.disabled}
                          className={styles.option}
                        >
                          <MentionAvatar
                            name={displayName}
                            avatar={opt?.avatar}
                            className={styles.optionAvatar}
                          />
                          <span className={styles.optionBody}>
                            <span className={styles.optionName}>
                              {displayName}
                              {opt?.self && (
                                <span className={styles.selfBadge}>我</span>
                              )}
                            </span>
                            {opt?.description && (
                              <span className={styles.optionDesc}>
                                {opt.description}
                              </span>
                            )}
                          </span>
                          {opt?.roleLabel && (
                            <span className={styles.optionRole}>
                              {opt.roleLabel}
                            </span>
                          )}
                        </TriggerMenuItem>
                      );
                    })}
                  </TriggerMenuList>
                  <TriggerMenuEmpty className={styles.empty}>
                    {emptyText}
                  </TriggerMenuEmpty>
                </>
              );
            }}
          </TriggerMenuContent>
        </TriggerMenu>
      </TokenInput>
    </div>
  );
}

export {
  createTokenInputController,
  createTriggerMenuController,
  defaultCodec,
  fromText,
  toLabel,
  toText,
};
export type {
  Token,
  TokenCodec,
  TokenDeletion,
  TokenInputController,
  TokenInputSubmitDetails,
  TokenInputValue,
  TokenInputValueChangeDetails,
  TriggerBoundary,
  TriggerMenuController,
  TriggerMenuSelectDetails,
};
