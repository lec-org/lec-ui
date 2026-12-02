# @lec-space/ui 消费侧速查手册

> 本文件作为 `SKILL.md` 的按需展开参考，覆盖重名子路径对照、全量组件按 Apple HIG 七大类的精确导入路径、核心组合模板与常用 CSS Token。

---

## 一、重名组件「液态玻璃 vs 无玻璃原语」子路径对照

以下成对组件同时存在玻璃版与无玻璃版，导入时务必按所在层级选准子路径：

| 语义角色 | 液态玻璃版（壳层 / 焦点交互） | 无玻璃原语版（内容区 / 表单 / 列表） |
| --- | --- | --- |
| 按钮 | `GlassButton` `@lec-space/ui/button` | `Button` / `ButtonGroup` / `IconButton` / `CloseButton` `@lec-space/ui/plain-button` |
| 卡片 | `GlassCard` `@lec-space/ui/card` | `Card` `@lec-space/ui/plain-card` |
| 选项卡 | `GlassTabs` `@lec-space/ui/tabs` | `Tabs` `@lec-space/ui/plain-tabs` |
| 角标 / 徽标 | `GlassBadge` `@lec-space/ui/badge` | `Badge` `@lec-space/ui/plain-badge` |
| 下拉选择 | `GlassSelect` `@lec-space/ui/select` | `Select` `@lec-space/ui/plain-select` |
| 气泡框 | `GlassPopover` `@lec-space/ui/popover` | `Popover` / `Tip` `@lec-space/ui/plain-popover` |
| 下拉菜单 | `GlassDropdownMenu` `@lec-space/ui/dropdown-menu` | `DropdownMenu` `@lec-space/ui/plain-dropdown-menu` |
| 开关 | `GlassSwitch` `@lec-space/ui/switch` | `Switch` `@lec-space/ui/plain-switch` |
| 滑块 | `GlassSlider` `@lec-space/ui/slider` | `Slider` `@lec-space/ui/plain-slider` |
| 复选框 | `GlassCheckbox` `@lec-space/ui/checkbox` | `Checkbox` / `CheckboxGroup` `@lec-space/ui/plain-checkbox` |
| 轻提示 | `GlassToastRegion` / `toast` `@lec-space/ui/glass-toast` | `ToastRegion` / `toast` `@lec-space/ui/toast` |
| 可搜索选择 | `GlassCombobox` `@lec-space/ui/glass-combobox` | `Combobox` `@lec-space/ui/combobox` |
| `@` 提及输入 | `GlassMention` / `GlassMentionInput` `@lec-space/ui/glass-mention` | `Mention` / `MentionInput` `@lec-space/ui/mention` |

---

## 二、全量组件精确子路径目录

### 1. 液态玻璃层（21 组 · 汇总入口 `@lec-space/ui/glass`）

| 组件 | 精确子路径 | 典型用途 |
| --- | --- | --- |
| `GlassButton` | `@lec-space/ui/button` | 悬浮工具栏或焦点主操作按钮 |
| `GlassActionButton` | `@lec-space/ui/action-button` | 带箭头融回、加载与成功态的异步触发按钮 |
| `GlassButtonGroup` | `@lec-space/ui/button-group` | 共享同一液态胶囊的关联操作组 |
| `GlassTabs` | `@lec-space/ui/tabs` | 带透明光学折射滑块的顶层视图切换 |
| `GlassCard` | `@lec-space/ui/card` | 悬浮磨砂展示卡片（勿用于正文长列表） |
| `GlassBadge` | `@lec-space/ui/badge` | 高饱和着霜液态胶囊徽标 |
| `GlassSelect` | `@lec-space/ui/select` | 壳层液态下拉选择 |
| `GlassPopover` | `@lec-space/ui/popover` | 触发器原位膨胀的轻浮层面板 |
| `GlassDropdownMenu` | `@lec-space/ui/dropdown-menu` | 从按钮/按钮组末端拉出的玻璃操作菜单 |
| `GlassMenu` | `@lec-space/ui/menu` | 桌面级分组、复选、单选、子菜单与快捷键 |
| `GlassSearch` | `@lec-space/ui/search` | 液滴萌芽展开的顶层检索栏 |
| `GlassSlideToConfirm` | `@lec-space/ui/slide-to-confirm` | 高危不可逆操作的防误触滑动确认 |
| `GlassSwitch` | `@lec-space/ui/switch` | 拖动时化为光学透镜的开关 |
| `GlassSlider` | `@lec-space/ui/slider` | 拖动时弹性拉伸的玻璃滑块 |
| `GlassCheckbox` | `@lec-space/ui/checkbox` | 微距透明玻璃帽复选框 |
| `GlassToolbar` | `@lec-space/ui/toolbar` | 三分区悬浮工具栏（带 Scroll Edge 羽化） |
| `GlassSidebar` | `@lec-space/ui/sidebar` | 独立圆角悬浮侧边栏（支持分组折叠与窄栏） |
| `GlassDock` | `@lec-space/ui/dock` | 悬浮停靠栏（指针近距波纹放大与运行点） |
| `GlassToastRegion` / `toast` | `@lec-space/ui/glass-toast` | 液态玻璃堆栈通知（与无玻璃 `toast` 同 API） |
| `GlassCombobox` | `@lec-space/ui/glass-combobox` | 液态拉伸式可搜索选择器 |
| `GlassMention` / `GlassMentionInput` | `@lec-space/ui/glass-mention` | 液态玻璃 `@提及` 胶囊与富输入框 |

### 2. 基础无玻璃原语层（67 组 + 32 图标 · 汇总入口 `@lec-space/ui/primitives`）

按 Apple HIG 七大官方分类组织：

#### 内容（Content）
- **Avatar / AvatarGroup** (`@lec-space/ui/avatar`)：头像、首字母兜底与堆叠溢出计数
- **Typography** (`@lec-space/ui/typography`)：`Heading` / `Text` / `Link` / `Anchor` / `Code` / `Kbd` / `VisuallyHidden`
- **Table** (`@lec-space/ui/table`)：基础表格，支持 `stickyHeader` / `maxHeight` / `sortable` / `selected` / `responsiveCards`
- **Tag** (`@lec-space/ui/tag`)：6 语义色状态标签与可点选 Filter Chips
- **Statistic** (`@lec-space/ui/statistic`)：等宽数字指标卡、趋势胶囊与进度插槽
- **Tree** (`@lec-space/ui/tree`)：目录树形大纲
- **Carousel** (`@lec-space/ui/carousel`)：CSS Scroll Snap 惯性轮播
- **Image** (`@lec-space/ui/image`)：防 CLS 渐显图片、原生 Top Layer 灯箱 `preview` 与裁剪器
- **Descriptions** (`@lec-space/ui/descriptions`)：语义 `<dl>` 键值描述列表（多列/描边卡片）
- **Icons** (`@lec-space/ui/icons`)：32 组 24×24 统一矢量图标 + `createIcon` 工厂

#### 布局和组织（Layout and organization）
- **Layout** (`@lec-space/ui/layout`)：`Stack` / `Group` / `Inline` / `Container` / `SimpleGrid` / `Center`
- **AppShell** (`@lec-space/ui/app-shell`)：四栏桌面应用壳层（`AppShellHeader` / `AppShellNavbar` / `AppShellMain` / `AppShellAside` / `AppShellFooter` / `useAppShell`）
- **UIProvider** (`@lec-space/ui/provider`)：全局语言、明暗主题 Hook（`useColorScheme` / `useUI`）与模态计数（`onOverlayChange`）
- **Card** (`@lec-space/ui/plain-card`)：内容区默认 / 浮起 / 浅灰三档无玻璃卡片
- **GroupBox** (`@lec-space/ui/group-box`)：macOS 设置页圆角分组盒与设置行
- **Separator** (`@lec-space/ui/separator`)：水平/垂直 1px 发丝分割线
- **Accordion** (`@lec-space/ui/accordion`)：手风琴与可折叠披露区
- **Collapse** (`@lec-space/ui/collapse`)：零框体 0fr ↔ 1fr 平滑折叠容器（收起自动 `inert`）
- **SplitView** (`@lec-space/ui/split-view`)：可拖拽多栏分屏容器
- **ScrollArea** (`@lec-space/ui/scroll-area`)：`ScrollArea` / `ScrollAreaAutosize`（macOS 细滚动条 + 可选 Scroll Edge）

#### 菜单和操作（Menus and actions）
- **Button 家族** (`@lec-space/ui/plain-button`)：`Button` / `ButtonGroup` / `IconButton` / `CloseButton`
- **DropdownMenu** (`@lec-space/ui/plain-dropdown-menu`)：内容区零 WebGL 下拉菜单
- **ContextMenu** (`@lec-space/ui/context-menu`)：右键 / 长按 / `Shift+F10` 上下文菜单
- **Menubar** (`@lec-space/ui/menubar`)：桌面应用顶部菜单栏
- **CopyButton** (`@lec-space/ui/copy-button`)：带非 HTTPS 兜底与对勾反馈的一键复制原子
- **useUndo** (`@lec-space/ui/undo`)：状态撤销重做栈 Hook（内置 `⌘Z` / `⇧⌘Z`）

#### 导航和搜索（Navigation and search）
- **CommandPalette** (`@lec-space/ui/command-palette`)：`⌘K` 全局命令与搜索面板
- **Tabs** (`@lec-space/ui/plain-tabs`)：内容区底线/胶囊无玻璃选项卡
- **Breadcrumb** (`@lec-space/ui/breadcrumb`)：面包屑路径栏
- **Pagination** (`@lec-space/ui/pagination`)：固定槽位防跳动分页器
- **Steps** (`@lec-space/ui/steps`)：水平/垂直多步向导与审批进度条

#### 呈现（Presentation）
- **Dialog / FloatingPanel** (`@lec-space/ui/dialog`)：原生 Top Layer 模态对话框与非模态浮动面板
- **Alert** (`@lec-space/ui/alert`)：居中紧凑确认警告框
- **Drawer** (`@lec-space/ui/drawer`)：四方向滑入抽屉（支持跟手拖拽关闭）
- **ActionSheet** (`@lec-space/ui/action-sheet`)：双卡底部操作表
- **Popover / Tip** (`@lec-space/ui/plain-popover`)：内容区轻气泡与 TipKit 情境提示卡
- **HoverCard** (`@lec-space/ui/hover-card`)：富媒体悬停预览卡
- **Tooltip / OverflowTooltip** (`@lec-space/ui/tooltip`)：轻量高对比提示与溢出自动触发提示
- **Toast** (`@lec-space/ui/toast`)：命令式堆栈轻提示（`ToastRegion` / `toast`）

#### 选择和输入（Selection and input）
- **Input / Textarea** (`@lec-space/ui/input`)：单行输入与自适应文本域
- **Field** (`@lec-space/ui/field`)：自动串联 Label / Control / Description / Error 的字段壳
- **NumberInput** (`@lec-space/ui/number-input`)：Intl 格式化与范围钳制数字输入
- **PasswordInput** (`@lec-space/ui/password-input`)：不丢光标的密码输入
- **OTPInput** (`@lec-space/ui/otp-input`)：一次性验证码分段输入
- **TagsInput** (`@lec-space/ui/tags-input`)：回车/粘贴拆分自由标签输入
- **Select** (`@lec-space/ui/plain-select`)：内容区表单下拉选择
- **Combobox** (`@lec-space/ui/combobox`)：可搜索单/多选组合框
- **MultiSelect** (`@lec-space/ui/multi-select`)：开箱即用带搜索与上限保护的多选下拉
- **Mention / MentionInput** (`@lec-space/ui/mention`)：`@` / `#` 提及胶囊与原子富输入框
- **Checkbox / CheckboxGroup** (`@lec-space/ui/plain-checkbox`)：复选框与多选组
- **RadioGroup** (`@lec-space/ui/radio`)：单选组
- **Switch** (`@lec-space/ui/plain-switch`)：无玻璃布尔开关
- **Toggle** (`@lec-space/ui/toggle`)：`aria-pressed` 开关按钮与工具条组
- **SegmentedControl** (`@lec-space/ui/segmented-control`)：内容区无玻璃分段器
- **Slider** (`@lec-space/ui/plain-slider`)：单值与双滑块区间滑块
- **Stepper** (`@lec-space/ui/stepper`)：内嵌/外置/独立三态数值步进器
- **Rating** (`@lec-space/ui/rating`)：支持半星的星级评分
- **Calendar** (`@lec-space/ui/calendar`)：可嵌入单选/区间/多选月历
- **DatePicker / DateRangePicker / DateTimePicker / WeekPicker** (`@lec-space/ui/date-picker`)：零第三方日期库依赖的日期/时间/周选择器
- **TimeInput** (`@lec-space/ui/time-input`)：分段键盘时间输入
- **ColorPicker** (`@lec-space/ui/color-picker`)：紧凑色块与 2D 色盘取色器
- **FileInput** (`@lec-space/ui/file-input`)：拖拽/粘贴文件上传与附件列表

#### 状态（Status）
- **Progress / Spinner / CircularProgress / LoadingOverlay** (`@lec-space/ui/progress`)：进度条、环形加载与局部加载遮罩
- **Skeleton** (`@lec-space/ui/skeleton`)：结构化扫光骨架屏
- **Callout** (`@lec-space/ui/callout`)：5 语义色页内持久提示横幅
- **Empty** (`@lec-space/ui/empty`)：空状态占位
- **Badge** (`@lec-space/ui/plain-badge`)：未读计数角标与状态红点（支持 `top-end` 等逻辑方位）
- **Gauge** (`@lec-space/ui/gauge`)：量表与活动圆环

### 3. 数据可视化图表层（12 组 + 多图联动 · 汇总入口 `@lec-space/ui/charts`）

基于 `@tanstack/charts`，零 WebGL2，内置尾缘 Y 轴、条形图零基线、堆叠 1.5px 分隔缝、双通道色盲友好点形/线型、单色相连续热力色阶、全绘图区擦洗、5 准则中文 `aria-live` 播报、一键等价数据表、`<ChartSyncProvider>` 多图同步游标、`brushable` 区间刷选、`zoomable` 视口缩放与 `renderer="auto"` 大数据 Canvas 2D 自动切换：

| 组件 | 精确子路径 | 典型用途 |
| --- | --- | --- |
| `BarChart` | `@lec-space/ui/charts/bar` | 垂直/水平条形图、分组/堆叠柱图、参考阈值线（强制零基线） |
| `LineChart` | `@lec-space/ui/charts/line` | 单/多序列趋势线（虚线+多点形双通道）、非零动态范围、区间刷选与同步游标 |
| `AreaChart` | `@lec-space/ui/charts/area` | 渐变面积趋势、堆叠面积、上下界波动/置信范围带（`rangeBand`）与区间刷选 |
| `DonutChart` | `@lec-space/ui/charts/donut` | 环形图 / 饼图（扇区视觉分隔缝 + 中心总计随焦点联动） |
| `Sparkline` | `@lec-space/ui/charts/sparkline` | 指标卡/表格行内零坐标迷你趋势图（`area` / `line` / `bar`） |
| `ComposedChart` | `@lec-space/ui/charts/composed` | 同坐标系组合 `bar` / `line` / `area` / `scatter` 与参考阈值线 |
| `ScatterChart` | `@lec-space/ui/charts/scatter` | 双变量相关性散点图、面积正比气泡图、线性回归趋势带、四象限参考线与视口缩放 |
| `RangeBarChart` | `@lec-space/ui/charts/range-bar` | 水平甘特/排期时间轴、睡眠/专注时段与垂直浮点温差区间条 |
| `HeatMap` | `@lec-space/ui/charts/heatmap` | 二维类目密度/负载热力矩阵（单色相 6 档明度连续色阶，严禁彩虹色） |
| `Histogram` | `@lec-space/ui/charts/histogram` | 连续样本自动分箱频数直方图（强制零基线 + 占比读数 + P95 参考线） |
| `BoxPlot` | `@lec-space/ui/charts/box-plot` | Tukey 五数摘要箱线图（下须/Q1/中位数/Q3/上须 + 离群异常点） |
| `WaterfallChart` | `@lec-space/ui/charts/waterfall` | 财务营收/漏斗增减拆解瀑布图（颜色 + `+`/`−` 符号双通道 + 台阶连接线） |
| `ChartSyncProvider` | `@lec-space/ui/charts` | 多图游标同步上下文（配合同 `syncGroup` 实现 Dashboard 联动擦洗） |

---

## 三、核心组合实战模板

### 1. 桌面四栏工作台（`UIProvider` + `AppShell` + `Layout`）

```tsx
import "@lec-space/ui/styles";
import { UIProvider, useColorScheme } from "@lec-space/ui/provider";
import {
  AppShell,
  AppShellHeader,
  AppShellBody,
  AppShellNavbar,
  AppShellMain,
  AppShellAside,
} from "@lec-space/ui/app-shell";
import { Group, Stack } from "@lec-space/ui/layout";
import { Button } from "@lec-space/ui/plain-button";
import { ToastRegion } from "@lec-space/ui/toast";

function HeaderActions() {
  const { resolvedColorScheme, setColorScheme } = useColorScheme();
  return (
    <Group gap="sm" align="center">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setColorScheme(resolvedColorScheme === "dark" ? "light" : "dark")}
      >
        切换主题
      </Button>
    </Group>
  );
}

export function WorkspacePage() {
  return (
    <UIProvider locale="zh-CN" defaultColorScheme="system" syncDocumentTheme>
      <AppShell defaultNavbarWidth={240} asideWidth={280} navbarResizable>
        <AppShellHeader>
          <Group justify="between" align="center" style={{ width: "100%" }}>
            <strong>工作台</strong>
            <HeaderActions />
          </Group>
        </AppShellHeader>
        <AppShellBody>
          <AppShellNavbar>侧栏导航</AppShellNavbar>
          <AppShellMain>
            <Stack gap="md">主内容区</Stack>
          </AppShellMain>
          <AppShellAside>右侧检查器</AppShellAside>
        </AppShellBody>
      </AppShell>
      <ToastRegion />
    </UIProvider>
  );
}
```

### 2. B 端强类型表单（`@lec-space/ui/form`）

支持两种风格：组合式（`useForm` 返回的 `<form.Text />` / `<form.Select />` / `<form.SubmitButton />` 快捷绑定组件 + `Form` + `FormGrid` / `FormSection`）与配置式（`SchemaForm`），原生兼容 Zod / Valibot 等 Standard Schema v1 校验器：

```tsx
import { Form, FormActions, FormGrid, useForm } from "@lec-space/ui/form";

export function ProjectForm() {
  const form = useForm({
    defaultValues: { name: "", region: "cn" },
    onSubmit: async ({ value }) => {
      console.log(value);
    },
  });

  return (
    <Form form={form}>
      <FormGrid columns={2}>
        <form.Text name="name" label="项目名称" required />
        <form.Select
          name="region"
          label="区域"
          options={[
            { value: "cn", label: "中国区" },
            { value: "us", label: "美西区" },
          ]}
        />
      </FormGrid>
      <FormActions>
        <form.ResetButton disableWhenPristine>恢复默认</form.ResetButton>
        <form.SubmitButton submittingText="正在提交…">保存配置</form.SubmitButton>
      </FormActions>
    </Form>
  );
}
```

### 3. 异步 Toast 与可逆撤销模式

```tsx
import { toast } from "@lec-space/ui/toast";

async function handleSave(run: () => Promise<void>) {
  const id = toast.loading("正在保存修改…");
  try {
    await run();
    toast.update(id, { type: "success", title: "保存成功" });
  } catch (err) {
    toast.update(id, {
      type: "error",
      title: "保存失败",
      description: err instanceof Error ? err.message : "请稍后重试",
    });
  }
}
```

---

## 四、常用 CSS Design Tokens 覆写

全库 Token 位于 `@layer lg.base`，业务 CSS 在普通顶层声明即可自然覆盖（无需 `!important`）：

```css
:root {
  --lg-brand: #0071e3;       /* 品牌强调色 */
  --lg-ring: #0071e3;        /* 键盘焦点环颜色 */
  --lg-bg: #ffffff;          /* 画布底色 */
  --lg-surface: #ffffff;     /* 卡片表面色 */
  --lg-fg: #18181b;          /* 主文字色 */
  --lg-fg-muted: #71717a;    /* 次要说明文字色 */
  --lg-border: rgb(0 0 0 / 0.08);
}

[data-theme="dark"] {
  --lg-brand: #3b96ff;
  --lg-bg: #0b0c0e;
  --lg-surface: #181a20;
}
```

完整 97 篇组件清单与详情链接，请直接阅读随包分发的 `node_modules/@lec-space/ui/llms.txt`。
