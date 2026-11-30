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
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import {
  GlassLayer,
  type GlassMaterial,
  type GlassOptics,
} from "../../engine/glass-layer";
import type {
  MentionGroupItem,
  MentionOption,
  MentionSize,
  MentionTone,
  MentionTriggerConfig,
} from "../../primitives/mention";
import { cx } from "../../utils/cx";
import { GlassCard } from "../card/glass-card";
import styles from "./mention.module.scss";

export type {
  MentionGroupItem,
  MentionOption,
  MentionSize,
  MentionTone,
  MentionTriggerConfig,
};

export interface GlassMentionProps
  extends Omit<ComponentPropsWithoutRef<"span">, "onClick"> {
  /** 展示名称（如真名、Handle 或资源标题） */
  name: string;
  /** 可选头像链接；加载失败或未传时自动渲染姓名首字同心圆徽章 */
  avatar?: string;
  /** 是否为“提及当前用户自己”：开启后自动切换为有色液态玻璃（品牌蓝 + 纯白文字） */
  self?: boolean;
  /** 可选前缀符号，默认为空（头像胶囊本身已清晰表意人物提及；引用频道/应用可传 `#`） */
  prefix?: string;
  /** 尺寸规格：`sm`（22px）/ `md`（26px 默认，严格 2px 同心头像几何；兼容 `small` / `regular`） */
  size?: MentionSize;
  /** 语义色调：控制头像微光与 `self` / `tinted` 玻璃着色 */
  tone?: MentionTone;
  /** 玻璃材质：未显式传入时，`self=true` 默认 `tinted`，否则默认 `clear` */
  material?: GlassMaterial;
  /** 透明玻璃着霜浓度（0–1），默认 0.62 */
  tint?: number;
  /** 是否开启交互胶囊按住时的橡胶筋拖拽拉伸（默认在传入 onClick 时开启） */
  pull?: boolean;
  /** 光学细调参数 */
  optics?: GlassOptics;
  /** 可选角色副标（按需传入） */
  roleLabel?: string;
  /** 可选尾标图标 */
  badge?: ReactNode;
  /** 传入后渲染为可点击液态玻璃按钮（具备悬停水滴膨大、光学压感高光与橡胶筋拉伸） */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** 禁用交互态 */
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

function GlassMentionAvatar({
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
 * 液态玻璃人物/对象提及胶囊原子（共享原生 WebGL2 光学引擎 · Apple HIG 同心圆角几何）。
 *
 * - 提及他人（默认）：通透折射玻璃胶囊（`clear`）+ 2px 同心圆头像 + 自适应高对比文字；
 * - 提及自己（`self`）：有色品牌蓝液态玻璃（`tinted`）+ 纯白文字，在多彩舞台上醒目聚焦；
 * - 传入 `onClick` 后原生享有悬停水滴膨大、光学压感高光与橡胶筋弹性拖拽。
 */
export function GlassMention({
  name,
  avatar,
  self = false,
  prefix = "",
  size = "md",
  tone = "accent",
  material,
  tint = 0.62,
  pull,
  optics,
  roleLabel,
  badge,
  onClick,
  disabled = false,
  onRemove,
  removeLabel = "移除提及",
  className,
  ...rest
}: GlassMentionProps) {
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
  const resolvedMaterial: GlassMaterial = material ?? (self ? "tinted" : "clear");
  const interactive = Boolean(onClick);

  const inner = (
    <>
      <GlassLayer
        material={resolvedMaterial}
        tint={tint}
        swell={interactive}
        pull={pull ?? interactive}
        optics={optics}
      />
      <GlassMentionAvatar name={name} avatar={avatar} />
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
    styles[resolvedMaterial],
    self && styles.self,
    interactive && styles.interactive,
    className,
  );

  if (onClick) {
    return (
      <button
        type="button"
        data-glass-host=""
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
      data-glass-host=""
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

export interface GlassMentionGroupProps
  extends Omit<ComponentPropsWithoutRef<"div">, "onSelect"> {
  /** 要展示的成员或引用列表 */
  items: readonly MentionGroupItem[];
  /** 胶囊尺寸 */
  size?: MentionSize;
  /** 玻璃材质（默认不强制覆盖 item.self 的有色玻璃态） */
  material?: GlassMaterial;
  /** 最多直接显示的胶囊数量，超出后折叠为 `+N` 液态玻璃胶囊 */
  maxVisible?: number;
  /** 点击某位成员胶囊时的回调 */
  onSelect?: (item: MentionGroupItem) => void;
  /** 点击 `+N` 溢出胶囊时的回调 */
  onOverflowClick?: () => void;
}

/**
 * 液态玻璃多人提及列表容器：自动换行并支持超量折叠为 `+N` 液态玻璃胶囊。
 */
export function GlassMentionGroup({
  items,
  size = "md",
  material,
  maxVisible,
  onSelect,
  onOverflowClick,
  className,
  ...rest
}: GlassMentionGroupProps) {
  const sizeKey = normalizeSize(size);
  const visible =
    typeof maxVisible === "number" && maxVisible > 0
      ? items.slice(0, maxVisible)
      : items;
  const hiddenCount = Math.max(0, items.length - visible.length);

  return (
    <div className={cx(styles.group, className)} {...rest}>
      {visible.map((item) => (
        <GlassMention
          key={item.id}
          name={item.name}
          avatar={item.avatar}
          self={item.self}
          prefix={item.prefix}
          roleLabel={item.roleLabel}
          tone={item.tone}
          badge={item.badge}
          size={sizeKey}
          material={material}
          title={item.title}
          onClick={onSelect ? () => onSelect(item) : undefined}
        />
      ))}
      {hiddenCount > 0 &&
        (onOverflowClick ? (
          <button
            type="button"
            data-glass-host=""
            className={cx(
              styles.overflow,
              styles[`overflow_${sizeKey}`],
              styles.interactive,
            )}
            title={`还有 ${hiddenCount} 位成员`}
            onClick={onOverflowClick}
          >
            <GlassLayer material="clear" tint={0.62} swell pull />
            <span className={styles.overflowText}>+{hiddenCount}</span>
          </button>
        ) : (
          <span
            data-glass-host=""
            className={cx(styles.overflow, styles[`overflow_${sizeKey}`])}
            title={`还有 ${hiddenCount} 位成员`}
          >
            <GlassLayer material="clear" tint={0.62} swell={false} />
            <span className={styles.overflowText}>+{hiddenCount}</span>
          </span>
        ))}
    </div>
  );
}

/* ===== 液态玻璃 @提及 富文本输入框（GlassMentionInput） ===== */

export interface GlassMentionInputProps {
  /** 单触发模式（默认 `@`）的候选列表；多触发场景可直接传 `triggers` */
  options?: readonly MentionOption[];
  /** 多触发符配置（如同时支持 `@` 成员 + `#` 应用/文档） */
  triggers?: readonly MentionTriggerConfig[];
  /** 单触发模式下的触发字符，默认 `@` */
  trigger?: string;
  /** 触发边界规则，默认 `anywhere`（兼容中文无空格输入） */
  boundary?: TriggerBoundary;
  /** 受控富文本值 */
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
  /** 快捷键提交回调 */
  onSubmit?: (value: TokenInputValue, details: TokenInputSubmitDetails) => void;
  /** 提交快捷键，默认 `mod+enter` */
  submitShortcut?: "enter" | "mod+enter";
  /** 退格删除原子胶囊策略，默认 `select` */
  tokenDeletion?: TokenDeletion;
  /** 输入占位文案 */
  placeholder?: string;
  /** 无匹配项时的空态文案 */
  emptyText?: ReactNode;
  /** 多行模式（默认 true） */
  multiline?: boolean;
  /** 已插入的胶囊内是否展示移除 `×` 按钮 */
  removableTokens?: boolean;
  /** 磨砂模糊半径（px），默认 5 */
  blur?: number;
  /** 着霜不透明度（0–1），默认 0.7 */
  tint?: number;
  /** 光学细调参数 */
  optics?: GlassOptics;
  /** 外部控制器 */
  controller?: TokenInputController;
  /** 触发菜单外部控制器 */
  menuController?: TriggerMenuController;
  /** 自定义 Token 序列化编解码器 */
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

const INPUT_SURFACE_OPTICS: GlassOptics = {
  bendMode: "radial",
  borderColor: "#ffffff",
  borderAlpha: 0.6,
  borderWidth: 1.3,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1,
  refraction: 1,
  bendDepth: 1.35,
  bendCurve: 9.75,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
};

/**
 * 液态玻璃 `@提及` 富文本输入框（共享 WebGL2 光学引擎 + `@ui-sdk/react/token-input` & `trigger-menu`）。
 *
 * 输入底座与光标跟随弹层均采用真实 WebGL2 径向磨砂液态玻璃，自动随底层背景明暗切换高对比墨色；
 * 键入 `@` / `#`（或中文全角 `＠` / `＃`）即在光标处弹现玻璃候选面板并逐项错峰浮现，选中即插入同心圆角原子胶囊。
 */
export function GlassMentionInput({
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
  placeholder = "输入内容，键入 @ 提及成员，键入 # 引用应用…",
  emptyText = "未找到匹配项",
  multiline = true,
  removableTokens = false,
  blur = 5,
  tint = 0.7,
  optics,
  controller,
  menuController,
  codec,
  name,
  disabled = false,
  readOnly = false,
  "aria-label": ariaLabel = "液态玻璃提及输入框",
  className,
  editorClassName,
}: GlassMentionInputProps) {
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

  const mergedOptics = useMemo<GlassOptics>(
    () => ({
      ...INPUT_SURFACE_OPTICS,
      ...optics,
      dark: {
        borderAlpha: optics?.borderAlpha ?? 0.25,
        ...optics?.dark,
      },
    }),
    [optics],
  );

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
        <GlassMentionAvatar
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
      data-glass-host=""
      className={cx(
        styles.inputShell,
        multiline ? styles.multiline : styles.singleline,
        disabled && styles.inputDisabled,
        className,
      )}
    >
      <GlassLayer
        material="clear"
        blur={blur}
        tint={tint}
        swell={false}
        optics={mergedOptics}
      />
      <span aria-hidden="true" className={styles.shellShadow} />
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
          <TriggerMenuContent
            data-glass-skip=""
            sideOffset={10}
            render={
              <GlassCard
                blur={blur}
                tint={tint}
                optics={optics}
                className={styles.popup}
              />
            }
          >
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
                    {flatItems.map((entry, index) => {
                      const opt = map?.get(String(entry.value));
                      const displayName = opt?.name ?? entry.label;
                      return (
                        <TriggerMenuItem
                          key={String(entry.value)}
                          value={String(entry.value)}
                          label={displayName}
                          disabled={entry.disabled}
                          style={{ "--lg-opt-i": index } as CSSProperties}
                          className={styles.option}
                        >
                          <GlassMentionAvatar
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
export default GlassMention;
