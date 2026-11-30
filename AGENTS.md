# @lec-space/ui 架构与开发红线

本包是 LEC 平台新一代**统一 UI 原子组件库**（Apple HIG · macOS 27 双层设计系统：Liquid Glass 壳层 `@lec-space/ui/glass` + 零 WebGL 内容区原语 `@lec-space/ui/primitives`），当前与旧 `packages/liquidglass` 并行过渡，待 `apps/lec-orbit` 迁完后统一下线旧包。

## 核心分层原则

1. **行为层外包给 `@ui-sdk`（vercel-labs/ui）**
   - 键盘导航、焦点管理、表单同步、浮层定位、ARIA、Promise 异步 `pending` 态统一基于 `@ui-sdk/core` 与 `@ui-sdk/react`（精确锁定版本）。
   - 禁止在组件内手写重复的弹窗栈、焦点陷阱、列表 typeahead。
2. **单一原生 WebGL2 光学引擎（零 `three` 依赖）**
   - 所有液态玻璃组件共用 `src/engine/engine.ts` 中的单个共享 WebGL2 上下文。
   - 严禁为单个组件独立创建 WebGL Context 或引入 `three`。
   - 光学常量（`GLOW` / `LIGHT` / `MIRROR` / `PULL` / `COHESION` / `SPRINGS`）构成核心视觉标识，禁止随意魔改。
3. **两级材质克制策略（绝不万物皆玻璃）**
   - `src/glass/`：液态玻璃原子（Button / Card / Tabs / Select / Popover / Menu / Switch / Slider / Checkbox 等焦点交互控件）。
   - `src/primitives/`：克制基础原子（Input / Textarea / Field / Dialog / Tooltip / Toast 等），采用纯 `*.module.scss` + `@ui-sdk/react`，禁止滥用 WebGL 或重型 `backdrop-filter`。
   - **禁止向本包写入任何业务/管理台组件**（如 `ScheduleCalendar`、`ImportWizard`、`MemberPicker`、`DataTable` 等）；业务组件必须独立成上层包组合复用本原子库。
4. **样式架构（`*.module.scss` + `className`，禁用 Tailwind）**
   - 基础 Token 与玻璃宿主契约放在 `src/styles/`，用 `@layer lg.base, lg.components` 隔离，确保宿主传入的 `className` 永远无需 `!important` 即可覆盖。
   - 每个组件样式独立写在 `<name>.module.scss` 中，严禁回退到单一巨型全局 CSS。
5. **光照交互法典**
   - 按钮类（`button: true`）：按压触发 `GLOW` 透光提亮 + `LIGHT` 内光 + `PULL` 拖拽拉伸 + `COHESION` 近距融合。
   - 表面类（Card / Popover / Menu / Lens）：仅接受克制的 `LIGHT` 内光（选项表面额外响应选项按压 `GLOW.select`）。
   - **鼠标仅悬停在玻璃上绝不乱发光**；组件不得私自叠加违背法典的杂乱光效。
6. **API 与状态属性规范（对齐 `@ui-sdk`）**
   - 受控三件套统一：`value / defaultValue / onValueChange`、`open / defaultOpen / onOpenChange`、`checked / defaultChecked / onCheckedChange`。
   - 状态属性统一使用语义布尔属性：`data-open`、`data-pending`、`data-disabled`、`data-highlighted`、`data-glass-tone="light|dark"`，禁用 `data-state`。
   - 产物体积必须通过 `size-budget.json` 门禁。
