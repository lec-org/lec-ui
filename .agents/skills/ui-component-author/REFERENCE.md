# `@lec-space/ui` 组件开发脚手架与避坑速查

供 [SKILL.md](SKILL.md) 配套参考，沉淀本库组件标准结构、高频样式范式与实战踩坑清单。

## 1. 标准目录结构与最小文件模板

```text
src/primitives/<name>/
├── <name>.tsx           # 组件实现 + 中文 Props 注释 + 受控三件套
├── <name>.module.scss   # 独立作用域样式（全部置于 @layer lg.components）
└── index.ts             # 干净的具名导出与类型导出（必要时 default export）
```

### `*.module.scss` 黄金起步模板
```scss
@use "../../styles/mixins" as mixins;

@layer lg.components {
  .root {
    @include mixins.focus-ring;
    @include mixins.pressable;

    box-sizing: border-box;
    font-family: var(--lg-font-sans);
    color: var(--lg-fg);
    background: var(--lg-surface);
    border: 1px solid var(--lg-border-strong);
    border-radius: var(--lg-radius-sm);

    @media (hover: hover) and (pointer: fine) {
      &:hover:not(:disabled, [data-disabled]) {
        background: var(--lg-well);
      }
    }

    &:disabled,
    &[data-disabled] {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .root {
      transition: opacity 120ms linear;
      transform: none !important;
    }
  }

  @media (prefers-contrast: more) {
    .root {
      border-color: var(--lg-border-strong);
    }
  }
}
```

## 2. 常用设计 Token 与 Mixin 速查

| 用途 | 推荐写法 | 禁止写法 |
|---|---|---|
| 表面层级 | `--lg-bg` / `--lg-stage` / `--lg-muted` / `--lg-surface` / `--lg-surface-elevated` | `#fff`、`#000`、`#f5f5f5` |
| 文字层级 | `--lg-fg` / `--lg-fg-muted` / `--lg-fg-faint` / `--lg-brand-fg` | `#333`、`#666`、`gray` |
| 边框与顶高光 | `--lg-border` / `--lg-border-strong` / `--lg-surface-highlight` | 硬编码 `rgba(0,0,0,0.1)` 画主表面 |
| 焦点环与按压 | `@include mixins.focus-ring;` / `@include mixins.pressable;` | 裸写 `outline: none` 无替代焦点态 |
| 透明玻璃反色 | `@include mixins.glass-tone-ink;` | 写死白色/黑色文字 |
| 方向间距/圆角 | `padding-inline`、`margin-block`、`text-align: start`、`border-start-start-radius` | `padding-left`、`text-align: left` |
| 动效曲线 | `--lg-ease-out`（按压/退场）、`--lg-ease-drawer`（浮层/滑块）、`--lg-ease-spring`（轻回弹） | 随意写 `ease` / `linear` 做位移 |

## 3. 必避的工程与 UI 高频坑

1. **下拉浮层绝不裸用原生 `<select>`**：如 `Calendar` 年月切换必须复用本库 `Select` 原语，确保 Top Layer 浮现动效、箭头旋转与深浅色一致。
2. **选项项高与 `box-sizing`**：凡同时设置 `min-height` 与 `padding` 的列表项必须加 `box-sizing: border-box`，否则在 `content-box` 下高度会虚胖（如 `32 + 12 = 44px`）。
3. **滚动浮层三件套**：长列表浮层必须同时保证：
   - 宽度贴合锚点（`min-width: var(--anchor-width); width: max-content;`），不无端留白；
   - `max-height` 按 `上下 padding + N × 单项高度` 整数倍设定，不腰斩半行；
   - 配置 macOS 极细圆角半透明滚动条（`scrollbar-width: thin` + `::-webkit-scrollbar`）。
4. **深色模式实心语义按钮对比度**：`--lg-danger` / `--lg-success` 在深色 Token 中偏亮以适配深底文字；若用作**实心按钮背景 + 白字**，必须为深色模式单独配置高对比深底（同时匹配 `:where([data-theme="dark"])` 与 `@media (prefers-color-scheme: dark)`），保证 WCAG AA `>= 4.5:1`。
5. **表单校验与 `<Field>` 联动**：错误态不可仅靠红框提示；在 Demo 与业务示例中必须把 `invalid` 传给 `<Field invalid={...}>` 并配 `<FieldError match>` 写明原因与格式示例，且在用户重新输入时即时清除错误。
6. **堆叠与并排细节**：
   - `AvatarGroup` 等堆叠元素控制好负边距（避免吃掉双字母缩写边缘）；
   - 同一工具栏/底部操作条（如 `DialogFooter`）内相邻按钮保持像素级等高齐平；
   - 垂直可点击步骤头/列表项按需 `align-self: flex-start`，避免无意撑满 100% 产生过长悬停灰条。
7. **剪贴板与非 HTTPS 环境**：剪贴板功能统一复用 `copyToClipboard`（先判 `window.isSecureContext`，降级时对离屏 `textarea` 执行 `focus({ preventScroll: true })` 再 `select()` + `execCommand("copy")`）。

## 4. 全链路注册清单

| 文件 | 变更内容 |
|---|---|
| `src/primitives/index.ts`（或 `src/glass/index.ts`） | 新增 `export * from "./<name>";` |
| `package.json` | 在 `exports` 和 `publishConfig.exports` 同步新增 `"./<subpath>"` |
| `vite.config.ts` | 将 `<name>` 加入 `PRIMITIVE_ENTRIES` 或 `GLASS_ENTRIES` |
| `size-budget.json` | 新增对应 `*.css` 字节预算 |
| `docs/demos/primitive-demos.tsx` | 编写交互完整 Demo 并注册到 `PRIMITIVE_DEMOS` |
| `docs/data/primitive-pages.ts` | 注册 `DocPage`（含 `install`、`when`、`props`）并更新 `docs/data/content.ts` 数量 |
