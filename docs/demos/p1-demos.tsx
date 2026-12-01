import { useState } from "react";
import {
  AppShell,
  AppShellAside,
  AppShellBody,
  AppShellFooter,
  AppShellHeader,
  AppShellMain,
  AppShellNavbar,
  useAppShell,
} from "../../src/primitives/app-shell";
import { Button } from "../../src/primitives/button";
import { Card } from "../../src/primitives/card";
import {
  DateTimePicker,
  WeekPicker,
  type IsoWeekInfo,
} from "../../src/primitives/date-picker";
import {
  DescriptionItem,
  Descriptions,
} from "../../src/primitives/descriptions";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../src/primitives/dialog";
import { Image } from "../../src/primitives/image";
import {
  Center,
  Container,
  Group,
  SimpleGrid,
  Stack,
  type LayoutSpace,
} from "../../src/primitives/layout";
import { MultiSelect, type MultiSelectOption } from "../../src/primitives/multi-select";
import { LoadingOverlay } from "../../src/primitives/progress";
import { UIProvider, useUI } from "../../src/primitives/provider";
import { ScrollAreaAutosize } from "../../src/primitives/scroll-area";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableSortDirection,
} from "../../src/primitives/table";
import { Tag } from "../../src/primitives/tag";
import { toast } from "../../src/primitives/toast";
import { OverflowTooltip } from "../../src/primitives/tooltip";
import {
  Code,
  Link,
  Text,
  VisuallyHidden,
} from "../../src/primitives/typography";
import type { DemoEntry } from "./glass-demos";
import styles from "./demos.module.scss";

function DescriptionsDemo() {
  const [layout, setLayout] = useState<"horizontal" | "vertical">("horizontal");
  const [bordered, setBordered] = useState(true);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 540, gap: 14 }}>
      <div className={styles.row} style={{ justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
        <SegmentedControl<"horizontal" | "vertical">
          size="sm"
          value={layout}
          onValueChange={setLayout}
          aria-label="描述列表布局方向"
          options={[
            { value: "horizontal", label: "左右排布" },
            { value: "vertical", label: "上下堆叠" },
          ]}
        />
        <Button
          size="sm"
          variant={bordered ? "secondary" : "ghost"}
          onClick={() => setBordered((b) => !b)}
        >
          {bordered ? "有边框卡片" : "无边框清爽"}
        </Button>
      </div>

      <Descriptions
        title="发布单摘要"
        extra={<Tag size="sm" tone="success">已通过</Tag>}
        columns={2}
        layout={layout}
        bordered={bordered}
      >
        <DescriptionItem label="项目名称">LEC Platform</DescriptionItem>
        <DescriptionItem label="目标版本">v0.6.0-rc.1</DescriptionItem>
        <DescriptionItem label="负责人">林致远</DescriptionItem>
        <DescriptionItem label="构建耗时">42.8 秒</DescriptionItem>
        <DescriptionItem label="变更摘要" span={2}>
          补齐 P1 通用原语、按 Apple HIG 七大类重构文档站目录并接入 Electron 浮层协同钩子。
        </DescriptionItem>
      </Descriptions>
    </div>
  );
}

const MULTI_SELECT_OPTIONS: MultiSelectOption[] = [
  { value: "design", label: "设计系统", description: "Apple HIG 与光学组件" },
  { value: "editor", label: "协同文档", description: "富文本、评论与权限" },
  { value: "schedule", label: "排班日程", description: "团队日程与值班视图" },
  { value: "infra", label: "构建与发布", description: "CI、体积门禁与发版" },
  { value: "mobile", label: "移动端适配", description: "触屏手势与安全区" },
  { value: "security", label: "身份与审计", description: "SSO 与操作日志", disabled: true },
];

function MultiSelectDemo() {
  const [selected, setSelected] = useState<string[]>(["design", "editor"]);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 420, gap: 12 }}>
      <MultiSelect
        options={MULTI_SELECT_OPTIONS}
        value={selected}
        onValueChange={setSelected}
        maxValues={3}
        placeholder="搜索并选择最多 3 个模块…"
        aria-label="选择负责模块"
      />
      <Text size="caption" tone="muted">
        已选 {selected.length} / 3：{selected.length ? selected.join("、") : "暂无"}
      </Text>
    </div>
  );
}

function ProviderLivePanel() {
  const { locale, colorScheme, resolvedColorScheme, overlayCount } = useUI();

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 460, gap: 14 }}>
      <Descriptions columns={2} size="sm" bordered>
        <DescriptionItem label="语言区域">
          <Code>{locale}</Code>
        </DescriptionItem>
        <DescriptionItem label="解析主题">
          <Code>{resolvedColorScheme} · {colorScheme}</Code>
        </DescriptionItem>
        <DescriptionItem label="活跃模态浮层" span={2}>
          <Tag size="sm" tone={overlayCount > 0 ? "warning" : "success"}>
            {overlayCount > 0 ? `激活中（${overlayCount} 层）` : "空闲（0 层）"}
          </Tag>
        </DescriptionItem>
      </Descriptions>

      <div className={styles.row} style={{ justifyContent: "flex-start", gap: 8 }}>
        <Dialog>
          <DialogTrigger render={<Button variant="primary" size="sm">打开模态弹窗测试浮层计数</Button>} />
          <DialogBackdrop />
          <DialogContent size="sm">
            <DialogHeader>
              <DialogTitle>浮层计数已自动 +1</DialogTitle>
              <DialogDescription>
                Electron 等宿主只需在根部监听 UIProvider 的 onOverlayChange，即可自动隐藏或恢复原生视图。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button size="sm" variant="primary">关闭并释放</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function ProviderDemo() {
  const [lastCount, setLastCount] = useState(0);

  return (
    <UIProvider locale="zh-CN" onOverlayChange={setLastCount}>
      <div className={styles.panel} style={{ width: "100%", maxWidth: 460, gap: 10 }}>
        <ProviderLivePanel />
        <Text size="caption" tone="muted">
          最近一次 onOverlayChange 回调值：<Code>{lastCount}</Code>
        </Text>
      </div>
    </UIProvider>
  );
}

function ScrollAreaAutosizeDemo() {
  const [count, setCount] = useState(3);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 420, gap: 10 }}>
      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <Text size="caption" tone="muted">
          maxHeight = 168px（少内容自动贴合，超出后滚动）
        </Text>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setCount((c) => (c === 3 ? 12 : 3))}
        >
          切换为 {count === 3 ? "12 条" : "3 条"}
        </Button>
      </div>

      <ScrollAreaAutosize maxHeight={168} bordered scrollEdge>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: 10 }}>
          {Array.from({ length: count }, (_, idx) => (
            <div
              key={idx}
              style={{
                padding: "7px 10px",
                borderRadius: "var(--lg-radius-xs)",
                background: "var(--lg-well)",
                fontSize: "var(--lg-text-ui)",
              }}
            >
              变更记录 #{idx + 1} · 自动同步至工作区索引
            </div>
          ))}
        </div>
      </ScrollAreaAutosize>
    </div>
  );
}

function DateTimeAndWeekDemo() {
  const [dt, setDt] = useState<string | null>("2026-12-01T14:30");
  const [week, setWeek] = useState<string | null>("2026-W49");
  const [weekInfo, setWeekInfo] = useState<IsoWeekInfo | null>(null);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 460, gap: 14 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <Text size="caption" weight="medium">
          日期时间选择（替代原生 datetime-local）
        </Text>
        <DateTimePicker value={dt} onValueChange={setDt} />
        <Text size="caption" tone="muted">
          输出值：<Code>{dt ?? "null"}</Code>
        </Text>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <Text size="caption" weight="medium">
          ISO 周选择（替代原生 week）
        </Text>
        <WeekPicker
          value={week}
          onValueChange={(val, info) => {
            setWeek(val);
            setWeekInfo(info);
          }}
        />
        <Text size="caption" tone="muted">
          输出值：<Code>{week ?? "null"}</Code>
          {weekInfo ? ` · ${weekInfo.startDate} ~ ${weekInfo.endDate}` : ""}
        </Text>
      </div>
    </div>
  );
}

const SORTABLE_ROWS = [
  { id: "ui", name: "@lec-space/ui", modules: 66, sizeKb: 42 },
  { id: "icons", name: "@lec-space/icons", modules: 32, sizeKb: 14 },
  { id: "orbit", name: "lec-orbit", modules: 84, sizeKb: 128 },
  { id: "doc", name: "lec-doc", modules: 51, sizeKb: 96 },
];

function InteractiveTableDemo() {
  const [sortDir, setSortDir] = useState<TableSortDirection>("desc");
  const [selectedId, setSelectedId] = useState<string>("ui");

  const sorted = [...SORTABLE_ROWS].sort((a, b) => {
    if (!sortDir) return 0;
    return sortDir === "asc" ? a.modules - b.modules : b.modules - a.modules;
  });

  const cycleSort = () => {
    setSortDir((prev) => (prev === "desc" ? "asc" : prev === "asc" ? false : "desc"));
  };

  return (
    <div style={{ width: "100%", maxWidth: 540 }}>
      <Table stickyHeader maxHeight={200} responsiveCards>
        <TableHeader>
          <TableRow>
            <TableHead>包名称</TableHead>
            <TableHead sortable sortDirection={sortDir} onSort={cycleSort}>
              模块数
            </TableHead>
            <TableHead>产物体积</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sorted.map((row) => (
            <TableRow
              key={row.id}
              interactive
              selected={selectedId === row.id}
              onClick={() => setSelectedId(row.id)}
            >
              <TableCell label="包名称">{row.name}</TableCell>
              <TableCell label="模块数">{row.modules}</TableCell>
              <TableCell label="产物体积">{row.sizeKb} kB</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function ToastUpdateDemo() {
  const runImport = () => {
    const id = toast.loading("正在导入文档压缩包…", {
      description: "解析 Markdown 与图片资源中",
    });
    window.setTimeout(() => {
      toast.update(id, {
        type: "success",
        title: "导入完成",
        description: "已原地更新同一条 Toast，共导入 24 篇文档",
        duration: 3600,
      });
    }, 1200);
  };

  return (
    <div className={styles.row} style={{ justifyContent: "center", gap: 10 }}>
      <Button size="md" variant="primary" onClick={runImport}>
        触发 Loading → 按 ID 原地更新
      </Button>
    </div>
  );
}

function TypographyLinksDemo() {
  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 460, gap: 10 }}>
      <div className={styles.row} style={{ justifyContent: "flex-start", gap: 16, flexWrap: "wrap" }}>
        <Link href="#link-demo" onClick={(e) => e.preventDefault()}>
          默认品牌链接（悬停下划线）
        </Link>
        <Link href="#link-always" underline="always" onClick={(e) => e.preventDefault()}>
          常驻下划线
        </Link>
        <Link href="#link-muted" tone="muted" onClick={(e) => e.preventDefault()}>
          次级灰链接
        </Link>
        <Link href="#link-danger" tone="danger" onClick={(e) => e.preventDefault()}>
          危险操作链接
        </Link>
      </div>
      <Text size="caption" tone="muted">
        内置 <Code>VisuallyHidden</Code> 供读屏器播报附加说明：
        <VisuallyHidden>此段内容仅对屏幕阅读器可见</VisuallyHidden>
        （视觉隐藏但可被 VoiceOver 朗读）
      </Text>
    </div>
  );
}

function OverflowTooltipDemo() {
  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 320, gap: 10 }}>
      <Card padding="sm">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <OverflowTooltip>短文本不溢出（悬停不弹窗）</OverflowTooltip>
          <OverflowTooltip>
            这是一段非常长的项目路径名称：packages/ui/src/primitives/tooltip/overflow-tooltip.tsx（悬停才弹出完整提示）
          </OverflowTooltip>
        </div>
      </Card>
    </div>
  );
}

function LoadingOverlayDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 420, gap: 10 }}>
      <div style={{ position: "relative", borderRadius: "var(--lg-radius-md)" }}>
        <Card title="季度报表数据" padding="md">
          <Descriptions columns={2} size="sm">
            <DescriptionItem label="活跃空间">128 个</DescriptionItem>
            <DescriptionItem label="本周新增">2,410 篇</DescriptionItem>
          </Descriptions>
        </Card>
        <LoadingOverlay visible={loading} label="正在刷新最新统计…" />
      </div>
      <div className={styles.row} style={{ justifyContent: "flex-start" }}>
        <Button size="sm" variant="secondary" onClick={() => setLoading((v) => !v)}>
          {loading ? "结束加载态" : "模拟局部加载"}
        </Button>
      </div>
    </div>
  );
}

const PREVIEW_SAMPLE_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#145fb9"/>
          <stop offset="52%" stop-color="#2788f5"/>
          <stop offset="100%" stop-color="#008675"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="620" cy="140" r="96" fill="rgba(255,255,255,0.18)"/>
      <rect x="64" y="310" width="380" height="120" rx="22" fill="rgba(255,255,255,0.16)"/>
      <text x="94" y="366" fill="#ffffff" font-family="system-ui,sans-serif" font-size="30" font-weight="600">@lec-space/ui Image Preview</text>
      <text x="94" y="404" fill="rgba(255,255,255,0.88)" font-family="system-ui,sans-serif" font-size="18">点击图片打开原生 Top Layer 轻灯箱预览</text>
    </svg>`,
  );

function ImagePreviewDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Image
        src={PREVIEW_SAMPLE_SVG}
        alt="品牌视觉预览样图"
        aspectRatio="16 / 10"
        radius="md"
        preview
        caption="点击或键盘聚焦回车，可打开轻灯箱放大预览（Esc 退出）"
      />
    </div>
  );
}

function LayoutPrimitivesDemo() {
  const [gap, setGap] = useState<LayoutSpace>("md");
  const [cols, setCols] = useState<2 | 3>(3);

  return (
    <Container size="sm" padding="none" style={{ width: "100%" }}>
      <Stack gap="lg">
        <Group justify="between" align="center">
          <SegmentedControl<"sm" | "md" | "lg">
            size="sm"
            aria-label="切换间距档位"
            value={gap as "sm" | "md" | "lg"}
            onValueChange={setGap}
            options={[
              { value: "sm", label: "紧凑 sm" },
              { value: "md", label: "标准 md" },
              { value: "lg", label: "舒展 lg" },
            ]}
          />
          <SegmentedControl<"2" | "3">
            size="sm"
            aria-label="切换网格列数"
            value={String(cols) as "2" | "3"}
            onValueChange={(v) => setCols(Number(v) as 2 | 3)}
            options={[
              { value: "2", label: "2 列" },
              { value: "3", label: "3 列" },
            ]}
          />
        </Group>

        <SimpleGrid cols={{ base: 1, sm: cols }} spacing={gap}>
          {["Stack 垂直堆叠", "Group 水平编组", "Container 居中版心", "SimpleGrid 网格", "Center 居中", "零 JS 监听"].map(
            (label, idx) => (
              <Card key={label} padding="sm">
                <Center style={{ minHeight: 52, flexDirection: "column", gap: 2 }}>
                  <Text size="ui" weight="semibold">
                    {label}
                  </Text>
                  <Text size="caption" tone="muted">
                    栅格单元 #{idx + 1}
                  </Text>
                </Center>
              </Card>
            ),
          )}
        </SimpleGrid>
      </Stack>
    </Container>
  );
}

function AppShellToolbarControls() {
  const {
    navbarCollapsed,
    toggleNavbar,
    asideCollapsed,
    toggleAside,
    navbarWidth,
  } = useAppShell();

  return (
    <>
      <Group gap="sm" align="center">
        <Button size="sm" variant="ghost" onClick={toggleNavbar}>
          {navbarCollapsed ? "展开左栏" : "收起左栏"}
        </Button>
        <Text size="ui" weight="semibold">
          LEC 文档工作台
        </Text>
        <Tag size="sm" tone="neutral">
          左栏 {navbarWidth}px
        </Tag>
      </Group>
      <Group gap="xs" align="center">
        <Button size="sm" variant="secondary" onClick={toggleAside}>
          {asideCollapsed ? "显示右栏" : "隐藏右栏"}
        </Button>
      </Group>
    </>
  );
}

function AppShellDemo() {
  const [activeDoc, setActiveDoc] = useState("设计原则与双层材质");
  const navItems = [
    "设计原则与双层材质",
    "空间布局与四栏拓扑",
    "团队权限与成员角色",
    "版本历史与回滚策略",
  ];

  return (
    <div style={{ width: "100%", height: 340 }}>
      <AppShell
        embedded
        headerHeight={46}
        defaultNavbarWidth={188}
        minNavbarWidth={150}
        maxNavbarWidth={260}
        navbarResizable
        asideWidth={172}
      >
        <AppShellHeader>
          <AppShellToolbarControls />
        </AppShellHeader>
        <AppShellBody>
          <AppShellNavbar>
            <Stack gap="xs">
              <Text size="caption" tone="faint" weight="semibold">
                空间目录（右边缘可拖拽）
              </Text>
              {navItems.map((title) => (
                <Button
                  key={title}
                  size="sm"
                  variant={activeDoc === title ? "secondary" : "ghost"}
                  style={{ justifyContent: "flex-start" }}
                  onClick={() => setActiveDoc(title)}
                >
                  {title}
                </Button>
              ))}
            </Stack>
          </AppShellNavbar>

          <AppShellMain padding="md">
            <Stack gap="sm">
              <Text size="body" weight="semibold">
                {activeDoc}
              </Text>
              <Text size="ui" tone="muted">
                AppShell 统一沉淀了顶栏、可拖拽调宽且可一键折叠的左侧导航栏、独立滚动主画布、右侧检查器栏与底部状态栏。
              </Text>
              <Text size="caption" tone="muted">
                拖动左侧栏右边缘的发丝分隔线即可实时调宽，双击分隔线恢复默认宽度。
              </Text>
            </Stack>
          </AppShellMain>

          <AppShellAside>
            <Stack gap="sm">
              <Text size="caption" tone="faint" weight="semibold">
                文档大纲 / 属性
              </Text>
              <Descriptions columns={1} layout="vertical" size="sm">
                <DescriptionItem label="状态">
                  <Tag size="sm" tone="success">已发布</Tag>
                </DescriptionItem>
                <DescriptionItem label="协作者">3 人</DescriptionItem>
                <DescriptionItem label="字数">1,280 字</DescriptionItem>
              </Descriptions>
            </Stack>
          </AppShellAside>
        </AppShellBody>
        <AppShellFooter>
          <span>已自动保存 · 拖拽左栏边界可实时缩放</span>
          <span>UTF-8 · Markdown</span>
        </AppShellFooter>
      </AppShell>
    </div>
  );
}

export const P1_DEMOS: Record<string, DemoEntry> = {
  "primitive-descriptions": {
    Component: DescriptionsDemo,
    source: `import { Descriptions, DescriptionItem } from "@lec-space/ui/descriptions";
import { Tag } from "@lec-space/ui/tag";

export function Example() {
  return (
    <Descriptions
      title="发布单摘要"
      extra={<Tag size="sm" tone="success">已通过</Tag>}
      columns={2}
      bordered
    >
      <DescriptionItem label="项目名称">LEC Platform</DescriptionItem>
      <DescriptionItem label="目标版本">v0.6.0-rc.1</DescriptionItem>
      <DescriptionItem label="负责人">林致远</DescriptionItem>
      <DescriptionItem label="构建耗时">42.8 秒</DescriptionItem>
      <DescriptionItem label="变更摘要" span={2}>
        补齐 P1 通用原语、按 Apple HIG 七大类重构文档站目录并接入 Electron 浮层协同钩子。
      </DescriptionItem>
    </Descriptions>
  );
}`,
  },
  "primitive-multi-select": {
    Component: MultiSelectDemo,
    source: `import { useState } from "react";
import { MultiSelect, type MultiSelectOption } from "@lec-space/ui/multi-select";

const options: MultiSelectOption[] = [
  { value: "design", label: "设计系统", description: "Apple HIG 与光学组件" },
  { value: "editor", label: "协同文档", description: "富文本、评论与权限" },
  { value: "schedule", label: "排班日程", description: "团队日程与值班视图" },
  { value: "infra", label: "构建与发布", description: "CI、体积门禁与发版" },
];

export function Example() {
  const [selected, setSelected] = useState<string[]>(["design", "editor"]);
  return (
    <MultiSelect
      options={options}
      value={selected}
      onValueChange={setSelected}
      maxValues={3}
      placeholder="搜索并选择最多 3 个模块…"
    />
  );
}`,
  },
  "primitive-provider": {
    Component: ProviderDemo,
    source: `import { UIProvider, useUI } from "@lec-space/ui/provider";
import { Dialog, DialogBackdrop, DialogClose, DialogContent, DialogTrigger } from "@lec-space/ui/dialog";

export function Example() {
  return (
    <UIProvider
      locale="zh-CN"
      onOverlayChange={(count) => window.electron?.setOverlayVisible(count > 0)}
    >
      <Dialog>
        <DialogTrigger>打开模态弹窗测试浮层计数</DialogTrigger>
        <DialogBackdrop />
        <DialogContent size="sm">
          <DialogClose variant="primary">关闭并释放</DialogClose>
        </DialogContent>
      </Dialog>
    </UIProvider>
  );
}`,
  },
  "primitive-scroll-area-autosize": {
    Component: ScrollAreaAutosizeDemo,
    source: `import { ScrollAreaAutosize } from "@lec-space/ui/scroll-area";

export function Example({ items }: { items: Array<{ id: string; label: string }> }) {
  return (
    <ScrollAreaAutosize maxHeight={168} bordered scrollEdge>
      {items.map((item) => (
        <div key={item.id}>{item.label}</div>
      ))}
    </ScrollAreaAutosize>
  );
}`,
  },
  "primitive-date-time-week": {
    Component: DateTimeAndWeekDemo,
    source: `import { useState } from "react";
import { DateTimePicker, WeekPicker } from "@lec-space/ui/date-picker";

export function Example() {
  const [dt, setDt] = useState<string | null>("2026-12-01T14:30");
  const [week, setWeek] = useState<string | null>("2026-W49");

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <DateTimePicker value={dt} onValueChange={setDt} />
      <WeekPicker value={week} onValueChange={(val) => setWeek(val)} />
    </div>
  );
}`,
  },
  "primitive-table-interactive": {
    Component: InteractiveTableDemo,
    source: `import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lec-space/ui/table";

export function Example() {
  return (
    <Table stickyHeader maxHeight={200} responsiveCards>
      <TableHeader>
        <TableRow>
          <TableHead>包名称</TableHead>
          <TableHead sortable sortDirection={sortDir} onSort={cycleSort}>
            模块数
          </TableHead>
          <TableHead>产物体积</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow
            key={row.id}
            interactive
            selected={selectedId === row.id}
            onClick={() => setSelectedId(row.id)}
          >
            <TableCell label="包名称">{row.name}</TableCell>
            <TableCell label="模块数">{row.modules}</TableCell>
            <TableCell label="产物体积">{row.sizeKb} kB</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`,
  },
  "primitive-toast-update": {
    Component: ToastUpdateDemo,
    source: `import { Button } from "@lec-space/ui/plain-button";
import { toast } from "@lec-space/ui/toast";

export function Example() {
  const runImport = () => {
    const id = toast.loading("正在导入文档压缩包…", {
      description: "解析 Markdown 与图片资源中",
    });
    setTimeout(() => {
      toast.update(id, {
        type: "success",
        title: "导入完成",
        description: "已原地更新同一条 Toast，共导入 24 篇文档",
        duration: 3600,
      });
    }, 1200);
  };

  return <Button variant="primary" onClick={runImport}>触发 Loading → 按 ID 原地更新</Button>;
}`,
  },
  "primitive-typography-links": {
    Component: TypographyLinksDemo,
    source: `import { Link, VisuallyHidden } from "@lec-space/ui/typography";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <Link href="/docs" underline="hover">默认品牌链接</Link>
      <Link href="/docs" underline="always">常驻下划线</Link>
      <Link href="/docs" tone="muted">次级灰链接</Link>
      <Link href="/docs" tone="danger">危险操作链接</Link>
      <VisuallyHidden>此段内容仅对屏幕阅读器可见</VisuallyHidden>
    </div>
  );
}`,
  },
  "primitive-overflow-tooltip": {
    Component: OverflowTooltipDemo,
    source: `import { OverflowTooltip } from "@lec-space/ui/tooltip";

export function Example() {
  return (
    <div style={{ maxWidth: 320 }}>
      <OverflowTooltip>短文本不溢出（悬停不弹窗）</OverflowTooltip>
      <OverflowTooltip>
        这是一段非常长的项目路径名称：packages/ui/src/primitives/tooltip/overflow-tooltip.tsx
      </OverflowTooltip>
    </div>
  );
}`,
  },
  "primitive-loading-overlay": {
    Component: LoadingOverlayDemo,
    source: `import { Card } from "@lec-space/ui/plain-card";
import { LoadingOverlay } from "@lec-space/ui/progress";

export function Example({ loading }: { loading: boolean }) {
  return (
    <div style={{ position: "relative", borderRadius: "var(--lg-radius-md)" }}>
      <Card title="季度报表数据">...</Card>
      <LoadingOverlay visible={loading} label="正在刷新最新统计…" />
    </div>
  );
}`,
  },
  "primitive-image-preview": {
    Component: ImagePreviewDemo,
    source: `import { Image } from "@lec-space/ui/image";

export function Example({ url }: { url: string }) {
  return (
    <Image
      src={url}
      alt="品牌视觉预览样图"
      aspectRatio="16 / 10"
      radius="md"
      preview
      caption="点击或键盘聚焦回车，可打开轻灯箱放大预览（Esc 退出）"
    />
  );
}`,
  },
  "primitive-layout": {
    Component: LayoutPrimitivesDemo,
    source: `import { Center, Container, Group, SimpleGrid, Stack } from "@lec-space/ui/layout";
import { Card } from "@lec-space/ui/plain-card";

export function Example() {
  return (
    <Container size="sm" padding="none">
      <Stack gap="lg">
        <Group justify="between" align="center">{/* 间距与列数控制 */}</Group>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
          {items.map((label) => (
            <Card key={label} padding="sm">
              <Center style={{ minHeight: 52 }}>{label}</Center>
            </Card>
          ))}
        </SimpleGrid>
      </Stack>
    </Container>
  );
}`,
  },
  "primitive-app-shell": {
    Component: AppShellDemo,
    source: `import {
  AppShell,
  AppShellAside,
  AppShellBody,
  AppShellFooter,
  AppShellHeader,
  AppShellMain,
  AppShellNavbar,
} from "@lec-space/ui/app-shell";

export function Example() {
  return (
    <AppShell
      embedded
      headerHeight={46}
      defaultNavbarWidth={188}
      navbarResizable
      asideWidth={172}
    >
      <AppShellHeader>...</AppShellHeader>
      <AppShellBody>
        <AppShellNavbar>...</AppShellNavbar>
        <AppShellMain padding="md">...</AppShellMain>
        <AppShellAside>...</AppShellAside>
      </AppShellBody>
      <AppShellFooter>...</AppShellFooter>
    </AppShell>
  );
}`,
  },
};
