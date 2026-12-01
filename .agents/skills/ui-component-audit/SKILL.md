---
name: ui-component-audit
description: 对 @lec-space/ui 新增或修改的组件执行 Apple HIG UI 视觉、交互规范、无障碍与构建门禁的强制增量验收（含静态红线脚本与真实浏览器逐图肉眼审图）。Use when auditing, reviewing, verifying, or finishing any component addition, edit, styling, or animation change in packages/ui.
---

# `@lec-space/ui` 组件 UI 与交互规范验收工作流

**核心铁律**：只跑通功能或“控制台无报错”**绝不算通过验收**。任何新增、修改或重构的组件交付前，必须完整通过以下四道闸门；完整视觉与交互逐项打分清单见 [CHECKLIST.md](CHECKLIST.md)，底层设计准绳见 [apple-hig-design/REFERENCE.md](../apple-hig-design/REFERENCE.md)。

## 闸门 A：静态红线自动扫描

先对本轮新增/修改的组件目录运行仓库自带静态审查脚本（使用 Node 24）：

```bash
export PATH="$HOME/.nvm/versions/node/v24.14.1/bin:$PATH"
cd /Users/bytedance/apries/lec-platform/packages/ui
node .agents/skills/ui-component-audit/scripts/audit-component.mjs src/primitives/<name>
```

对脚本报出的全部 `ERROR` 必须归零；对每条 `WARN` 须人工确认是否确属合理例外（如 `box-shadow` 半透阴影或特殊数据图形 SVG）。

## 闸门 B：工程类型、构建、体积门禁与文档生成

```bash
export PATH="$HOME/.nvm/versions/node/v24.14.1/bin:$PATH"
cd /Users/bytedance/apries/lec-platform/packages/ui
pnpm typecheck && pnpm build && pnpm docs:build
```

确认零 TypeScript 报错、`size-budget.json` 全绿、且 `docs/public/llms.txt` 与 `llms-full.txt` 同步刷新。

## 闸门 C：真实浏览器全态截图 + 主 Agent 亲自逐张肉眼审图

1. 确保本地文档站运行中（`pnpm docs:dev`，端口 `5179`）。
2. 在标准桌面视口（`1280×900`，必要时补移动端窄屏 `390×844`）采集每个变更组件的**高清截图**，至少覆盖：
   - **浅色默认态**与**深色模式**；
   - **核心交互展开态**（如浮层/下拉展开、选中、激活、切换方向或变体）；
   - **边缘/反馈态**（校验错误态、禁用态、长文案/多数据滚动态、关闭/复原态）。
3. **强制肉眼审图规则**：审阅者（主 Agent）必须亲自用 `read_file` **逐张打开每一张截图**，对照 [CHECKLIST.md](CHECKLIST.md) 的五大维度（UI 几何比例、颜色与深色对比度、交互手感与动效、Apple HIG 模式与文案、无障碍三件套）逐项核查。**严禁仅凭浏览器子代理的文字总结直接放行！**

## 闸门 D：缺陷清零、二次复验与验收结论

1. 将闸门 A–C 发现的所有缺陷按严重度分级：
   - **P0（阻断）**：违反架构红线（玻璃叠玻璃/硬编码死黑白/裸用原生 `<select>`）、功能/状态失效、错误仅靠颜色无文字、WCAG 对比度明显不达标、严重遮挡或裁切。
   - **P1（必改）**：浮层宽于触发器或半行腰斩、粗丑原生滚动条、项高虚胖、按钮高低不齐、堆叠遮字、单字孤行换行、缺 `prefers-reduced-motion` / `prefers-contrast`、悬停态污染触屏。
   - **P2（建议）**：微距节奏、文案精炼度与示例丰富度优化。
2. 所有 **P0 / P1 缺陷必须全部修复**，重跑闸门 A 与闸门 B，并对**所有修复涉及的页面重新截图并再次亲自 `read_file` 审图确认**。
3. 交付时附上简洁的验收摘要表（覆盖组件、发现并修复的问题、门禁通过状态）。
