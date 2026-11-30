import {
  Archive,
  ArrowRight,
  Bell,
  Compass,
  Ellipsis,
  FileText,
  Folder,
  Grid2x2,
  Inbox,
  Layers,
  PanelLeft,
  Settings,
  Share2,
  Sparkles,
  Star,
  Terminal,
  Trash2,
  Users,
  Volume1,
  Volume2,
  Zap,
} from "lucide-react";
import { useMemo, useState, type ComponentType } from "react";
import { GlassActionButton } from "../../src/glass/action-button";
import { GlassBadge } from "../../src/glass/badge";
import { GlassButton } from "../../src/glass/button";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "../../src/glass/button-group";
import { GlassCard } from "../../src/glass/card";
import { GlassCheckbox } from "../../src/glass/checkbox";
import { GlassCombobox } from "../../src/glass/combobox";
import {
  GlassMention,
  GlassMentionGroup,
  GlassMentionInput,
  createTriggerMenuController,
  toText,
  type MentionGroupItem,
  type MentionOption,
} from "../../src/glass/mention";
import type { TokenInputValue } from "../../src/primitives/mention";
import {
  GlassDock,
  GlassDockItem,
  GlassDockSeparator,
} from "../../src/glass/dock";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "../../src/glass/dropdown-menu";
import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from "../../src/glass/menu";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "../../src/glass/popover";
import { GlassSearch, type GlassSearchLayer } from "../../src/glass/search";
import { GlassSelect } from "../../src/glass/select";
import {
  GlassSidebar,
  GlassSidebarContent,
  GlassSidebarFooter,
  GlassSidebarGroup,
  GlassSidebarHeader,
  GlassSidebarItem,
} from "../../src/glass/sidebar";
import { GlassSlideToConfirm } from "../../src/glass/slide-to-confirm";
import { GlassSlider } from "../../src/glass/slider";
import { GlassSwitch } from "../../src/glass/switch";
import { GlassTabs } from "../../src/glass/tabs";
import { createToaster, GlassToastRegion } from "../../src/glass/toast";
import {
  GlassToolbar,
  GlassToolbarButton,
  GlassToolbarSection,
  GlassToolbarSeparator,
  GlassToolbarTitle,
} from "../../src/glass/toolbar";
import { Avatar } from "../../src/primitives/avatar";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import { toast } from "../../src/primitives/toast";
import styles from "./demos.module.scss";

export type DemoEntry = {
  Component: ComponentType;
  source: string;
};

const delay = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function GlassButtonBasicDemo() {
  return (
    <div className={styles.cohesionRow}>
      <GlassButton size="lg" icon={<ArrowRight />}>
        透明折射
      </GlassButton>
      <GlassButton
        size="lg"
        material="tinted"
        className={styles.btnSky}
        icon={<Sparkles />}
        iconPosition="start"
      >
        有色玻璃
      </GlassButton>
    </div>
  );
}

function GlassButtonVariantsDemo() {
  const [count, setCount] = useState(0);
  return (
    <div className={styles.row}>
      <GlassButton size="sm">Small</GlassButton>
      <GlassButton size="md" material="tinted" className={styles.btnEmerald}>
        Medium
      </GlassButton>
      <GlassButton
        size="lg"
        material="tinted"
        className={styles.btnCoral}
        icon={<Zap />}
        iconPosition="start"
        onClick={async () => {
          await delay(750);
          setCount((c) => c + 1);
          toast.success(`异步提交完成（第 ${count + 1} 次）`);
        }}
      >
        异步提交（{count}）
      </GlassButton>
    </div>
  );
}

function GlassActionButtonBasicDemo() {
  return (
    <GlassActionButton
      size="lg"
      material="tinted"
      className={styles.actionDark}
      pendingLabel="发布中"
      successLabel="已发布"
      resetAfter={2400}
      onAction={async () => {
        await delay(1000);
        toast.success("版本已发布至生产环境");
      }}
    >
      发布版本
    </GlassActionButton>
  );
}

function GlassButtonGroupBasicDemo() {
  return (
    <GlassButtonGroup aria-label="文档快捷操作" size="lg">
      <GlassButtonGroupItem onClick={() => toast.info("已归档当前文档")}>
        <Archive />
        归档
      </GlassButtonGroupItem>
      <GlassButtonGroupSeparator />
      <GlassButtonGroupItem onClick={() => toast.success("分享链接已复制")}>
        <Share2 />
        分享
      </GlassButtonGroupItem>
      <GlassButtonGroupSeparator />
      <GlassButtonGroupItem
        aria-label="删除"
        onClick={() => toast.warning("触发删除确认")}
      >
        <Trash2 />
      </GlassButtonGroupItem>
    </GlassButtonGroup>
  );
}

function GlassTabsBasicDemo() {
  const [range, setRange] = useState<"day" | "week" | "month" | "year">("week");
  return (
    <GlassTabs
      aria-label="时间维度"
      size="lg"
      value={range}
      onValueChange={setRange}
      options={[
        { value: "day", label: "按日" },
        { value: "week", label: "按周" },
        { value: "month", label: "按月" },
        { value: "year", label: "按年" },
      ]}
    />
  );
}

function GlassCardBasicDemo() {
  return (
    <div className={styles.cardGrid}>
      {/* 刻意显式关闭容器 live 继承，用于直观对比静态零消耗 vs live 实时折射 */}
      <GlassCard data-glass-live="false" className={styles.demoCard}>
        <span className={styles.eyebrow}>Frosted · Static</span>
        <div className={styles.metric}>0% Idle</div>
        <p className={styles.cardText}>
          默认 live=false，首帧渲染后停机，适合绝大多数静态内容卡片。
        </p>
      </GlassCard>
      <GlassCard live blur={2} tint={0.35} className={styles.demoCard}>
        <span className={styles.eyebrow}>Clear · Live</span>
        <div className={styles.metric}>WebGL2</div>
        <p className={styles.cardText}>
          开启 live 后持续采样动态背景，边缘径向拉伸折射色块。
        </p>
      </GlassCard>
    </div>
  );
}

function GlassBadgeBasicDemo() {
  return (
    <div className={styles.row}>
      <GlassBadge>v2 Beta</GlassBadge>
      <GlassBadge className={styles.badgeEmerald} tint={0.78}>
        Zero Three
      </GlassBadge>
      <GlassBadge className={styles.badgeSky} tint={0.74}>
        WebGL2
      </GlassBadge>
      <GlassBadge className={styles.badgeCoral} tint={0.76}>
        Optical
      </GlassBadge>
    </div>
  );
}

function GlassSelectBasicDemo() {
  const [role, setRole] = useState<string | null>("design");
  return (
    <GlassSelect
      label="工作空间角色"
      value={role}
      onValueChange={setRole}
      options={[
        { value: "design", label: "设计工程师" },
        { value: "frontend", label: "前端架构师" },
        { value: "product", label: "产品设计师" },
        { value: "infra", label: "基础设施", disabled: true },
      ]}
    />
  );
}

function GlassPopoverBasicDemo() {
  return (
    <GlassPopover>
      <GlassPopoverTrigger>
        <Bell />
        稍后提醒
      </GlassPopoverTrigger>
      <GlassPopoverContent>
        <GlassPopoverTitle>设置提醒时间</GlassPopoverTitle>
        <GlassPopoverDescription>
          按钮原位膨胀变形为气泡面板，关闭时文案自动回流。
        </GlassPopoverDescription>
        <div className={styles.popoverActions}>
          <GlassPopoverClose
            variant="solid"
            onClick={() => toast.success("已设置 1 小时后提醒")}
          >
            1 小时后
          </GlassPopoverClose>
          <GlassPopoverClose
            onClick={() => toast.info("已设置明早 9:00 提醒")}
          >
            明早 9:00
          </GlassPopoverClose>
        </div>
      </GlassPopoverContent>
    </GlassPopover>
  );
}

function GlassDropdownMenuBasicDemo() {
  return (
    <GlassDropdownMenu>
      <GlassButtonGroup aria-label="更多操作" size="lg">
        <GlassButtonGroupItem onClick={() => toast.info("已归档")}>
          <Archive />
          归档
        </GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassDropdownMenuTrigger asChild>
          <GlassButtonGroupItem aria-label="展开更多菜单">
            <Ellipsis />
          </GlassButtonGroupItem>
        </GlassDropdownMenuTrigger>
      </GlassButtonGroup>
      <GlassDropdownMenuContent align="end">
        <GlassDropdownMenuItem onSelect={() => toast.success("链接已复制")}>
          复制链接
        </GlassDropdownMenuItem>
        <GlassDropdownMenuItem onSelect={() => toast.info("开始导出 PDF")}>
          导出 PDF
        </GlassDropdownMenuItem>
        <GlassDropdownMenuSeparator />
        <GlassDropdownMenuItem
          destructive
          onSelect={() => toast.error("已移入回收站")}
        >
          <Trash2 />
          删除项目
        </GlassDropdownMenuItem>
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  );
}

function GlassMenuBasicDemo() {
  const [pinned, setPinned] = useState(true);
  const [sortBy, setSortBy] = useState("updated");
  return (
    <GlassMenu>
      <GlassMenuTrigger aria-label="打开结构化菜单" className={styles.menuIconBtn}>
        <Ellipsis />
      </GlassMenuTrigger>
      <GlassMenuContent align="center">
        <GlassMenuGroup>
          <GlassMenuLabel>视图选项</GlassMenuLabel>
          <GlassMenuCheckboxItem
            value="pinned"
            checked={pinned}
            onCheckedChange={setPinned}
          >
            置顶显示
          </GlassMenuCheckboxItem>
        </GlassMenuGroup>
        <GlassMenuSeparator />
        <GlassMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
          <GlassMenuLabel>排序方式</GlassMenuLabel>
          <GlassMenuRadioItem value="updated">最近更新</GlassMenuRadioItem>
          <GlassMenuRadioItem value="name">按名称排序</GlassMenuRadioItem>
        </GlassMenuRadioGroup>
        <GlassMenuSeparator />
        <GlassMenuSub>
          <GlassMenuSubTrigger>
            <Folder />
            移动到
          </GlassMenuSubTrigger>
          <GlassMenuSubContent>
            <GlassMenuItem onSelect={() => toast.info("已移至归档目录")}>
              归档目录
            </GlassMenuItem>
            <GlassMenuItem onSelect={() => toast.info("已移至团队共享区")}>
              团队共享区
            </GlassMenuItem>
          </GlassMenuSubContent>
        </GlassMenuSub>
        <GlassMenuItem onSelect={() => toast.success("已保存副本")}>
          保存副本
          <GlassMenuShortcut>⌘S</GlassMenuShortcut>
        </GlassMenuItem>
      </GlassMenuContent>
    </GlassMenu>
  );
}

function GlassSearchBasicDemo() {
  const layers = useMemo<GlassSearchLayer[]>(
    () => [
      {
        value: "apps",
        label: "应用",
        icon: <Grid2x2 />,
        items: [
          { value: "oj", label: "LEC OJ 评测台", description: "在线判题与竞赛" },
          { value: "orbit", label: "Orbit 日程台", description: "团队排班协同" },
        ],
      },
      {
        value: "docs",
        label: "文档",
        icon: <FileText />,
        items: [
          { value: "tokens", label: "光学法典", description: "单引擎渲染红线" },
          { value: "v2", label: "v2 迁移指南", description: "按子路径按需导入" },
        ],
      },
      {
        value: "people",
        label: "成员",
        icon: <Users />,
        search: async (q, signal) => {
          await delay(220);
          if (signal.aborted) return [];
          const list = [
            { value: "lin", label: "林清浅", description: "光学引擎" },
            { value: "chen", label: "陈默", description: "前端架构" },
          ];
          return list.filter(
            (m) => !q.trim() || m.label.includes(q.trim()) || m.description.includes(q.trim()),
          );
        },
      },
    ],
    [],
  );

  return (
    <div className={styles.col}>
      <GlassSearch
        label="全局搜索"
        placeholder="聚焦空置 1 秒查看末端液滴萌芽…"
        layers={layers}
        layersAfter={1000}
        onAction={(item, layer) =>
          toast.info(`已打开 [${layer.label}] ${item.label}`)
        }
      />
    </div>
  );
}

function GlassSlideToConfirmBasicDemo() {
  return (
    <div className={styles.col}>
      <GlassSlideToConfirm
        pendingLabel="发布中"
        successLabel="已发布"
        resetAfter={2200}
        onConfirm={async () => {
          await delay(900);
          toast.success("已发布至生产环境");
        }}
      >
        向右滑动以发布到生产环境
      </GlassSlideToConfirm>
    </div>
  );
}

function GlassSwitchBasicDemo() {
  const [notify, setNotify] = useState(true);
  const [sync, setSync] = useState(false);
  return (
    <div className={styles.panel}>
      <GlassSwitch
        checked={notify}
        onCheckedChange={setNotify}
        label="推送通知"
        description="按住旋钮横向拖动体验透镜折射"
      />
      <GlassSwitch
        checked={sync}
        onCheckedChange={setSync}
        size="lg"
        color="#16b877"
        label="自动同步深色主题"
        description="自定义翡翠绿轨道强调色"
      />
    </div>
  );
}

function GlassSliderBasicDemo() {
  const [volume, setVolume] = useState(64);
  const [clarity, setClarity] = useState(40);
  return (
    <div className={styles.panel}>
      <GlassSlider
        label="输出音量"
        value={volume}
        onValueChange={setVolume}
        startIcon={<Volume1 size={16} />}
        endIcon={<Volume2 size={16} />}
      />
      <GlassSlider
        label="通透透镜模式（restFrost=0）"
        value={clarity}
        onValueChange={setClarity}
        restFrost={0}
        color="#f59e0b"
        size="lg"
      />
    </div>
  );
}

function GlassCheckboxBasicDemo() {
  const [remember, setRemember] = useState(true);
  const [agree, setAgree] = useState(true);
  return (
    <div className={styles.panel}>
      <GlassCheckbox
        checked={remember}
        onCheckedChange={setRemember}
        label="记住当前设备"
        description="默认圆角方形微距玻璃帽（md）"
      />
      <GlassCheckbox
        checked={agree}
        onCheckedChange={setAgree}
        shape="circle"
        color="#ea580c"
        label="阅读并同意组件库规范"
        description="圆形玻璃帽 + 橙色强调态（md）"
      />
      <div className={styles.row} style={{ marginTop: 4 }}>
        <GlassCheckbox defaultChecked size="sm" label="小号 sm" />
        <GlassCheckbox defaultChecked size="md" label="默认 md" />
        <GlassCheckbox defaultChecked size="lg" shape="circle" label="大号 lg" />
      </div>
    </div>
  );
}

function GlassToolbarBasicDemo() {
  const [sidebarOn, setSidebarOn] = useState(true);
  const [mode, setMode] = useState<"design" | "code">("design");
  return (
    <div className={styles.wideCol}>
      <GlassToolbar live>
        <GlassToolbarSection align="start">
          <GlassToolbarButton
            iconOnly
            active={sidebarOn}
            aria-label="切换侧边栏"
            onClick={() => setSidebarOn((v) => !v)}
          >
            <PanelLeft />
          </GlassToolbarButton>
          <GlassToolbarSeparator />
          <GlassToolbarTitle title="Liquid Glass 规范" subtitle="macOS 27" />
        </GlassToolbarSection>

        <GlassToolbarSection align="center">
          <GlassTabs
            size="sm"
            aria-label="切换模式"
            value={mode}
            onValueChange={setMode}
            options={[
              { value: "design", label: "设计" },
              { value: "code", label: "代码" },
            ]}
          />
        </GlassToolbarSection>

        <GlassToolbarSection align="end">
          <GlassToolbarButton onClick={() => toast.success("分享链接已复制")}>
            <Share2 />
            分享
          </GlassToolbarButton>
        </GlassToolbarSection>
      </GlassToolbar>
    </div>
  );
}

function GlassSidebarBasicDemo() {
  const [active, setActive] = useState("inbox");
  const [collapsed, setCollapsed] = useState(false);
  return (
    <GlassSidebar live collapsed={collapsed} width={236}>
      <GlassSidebarHeader>
        {!collapsed && (
          <strong style={{ fontSize: 13, letterSpacing: "-0.01em" }}>
            LEC 工作台
          </strong>
        )}
        <GlassToolbarButton
          iconOnly
          aria-label="折叠侧边栏"
          onClick={() => setCollapsed((v) => !v)}
        >
          <PanelLeft />
        </GlassToolbarButton>
      </GlassSidebarHeader>
      <GlassSidebarContent>
        <GlassSidebarGroup label="常用" collapsible>
          <GlassSidebarItem
            icon={<Inbox />}
            badge={12}
            active={active === "inbox"}
            onClick={() => setActive("inbox")}
          >
            收件箱
          </GlassSidebarItem>
          <GlassSidebarItem
            icon={<Star />}
            active={active === "starred"}
            onClick={() => setActive("starred")}
          >
            星标收藏
          </GlassSidebarItem>
          <GlassSidebarItem
            icon={<Layers />}
            badge="v2"
            active={active === "kit"}
            onClick={() => setActive("kit")}
          >
            组件库
          </GlassSidebarItem>
        </GlassSidebarGroup>
      </GlassSidebarContent>
      <GlassSidebarFooter>
        <GlassSidebarItem
          icon={<Settings />}
          active={active === "settings"}
          onClick={() => setActive("settings")}
        >
          系统偏好
        </GlassSidebarItem>
      </GlassSidebarFooter>
    </GlassSidebar>
  );
}

function GlassDockBasicDemo() {
  const [activeApp, setActiveApp] = useState("finder");
  return (
    <GlassDock live aria-label="快捷应用停靠栏">
      <GlassDockItem
        label="浏览"
        icon={<Compass />}
        active={activeApp === "finder"}
        onClick={() => setActiveApp("finder")}
      />
      <GlassDockItem
        label="文档"
        icon={<FileText />}
        active={activeApp === "docs"}
        badge={3}
        onClick={() => setActiveApp("docs")}
      />
      <GlassDockItem
        label="工作台"
        icon={<Grid2x2 />}
        active={activeApp === "apps"}
        onClick={() => setActiveApp("apps")}
      />
      <GlassDockItem
        label="终端"
        icon={<Terminal />}
        active={activeApp === "term"}
        onClick={() => setActiveApp("term")}
      />
      <GlassDockSeparator />
      <GlassDockItem
        label="偏好设置"
        icon={<Settings />}
        onClick={() => toast.info("打开偏好设置")}
      />
    </GlassDock>
  );
}

const glassDemoToaster = createToaster();

type ToastPlacement = "top-center" | "top-end" | "bottom-center" | "bottom-end";

function GlassToastBasicDemo() {
  const [placement, setPlacement] = useState<ToastPlacement>("top-center");
  const [side, align] = placement.split("-") as [
    "top" | "bottom",
    "center" | "end",
  ];

  return (
    <div className={styles.col} style={{ alignItems: "center" }}>
      <SegmentedControl<ToastPlacement>
        size="sm"
        aria-label="选择通知位置"
        value={placement}
        onValueChange={setPlacement}
        options={[
          { value: "top-center", label: "顶部居中（Electron）" },
          { value: "top-end", label: "右上" },
          { value: "bottom-center", label: "底部居中" },
          { value: "bottom-end", label: "右下" },
        ]}
      />
      <div className={styles.row}>
        <GlassButton
          size="md"
          onClick={() =>
            glassDemoToaster.success("macOS 27 液态通知", {
              description: "默认顶部居中，自动避开 Electron 左右窗口控件。",
            })
          }
        >
          弹出液态成功通知
        </GlassButton>
        <GlassButton
          size="md"
          material="tinted"
          className={styles.btnSky}
          onClick={() =>
            glassDemoToaster.info("检测到新版本", {
              description: "v2.0.0 壳层组件已就绪",
              action: {
                label: "查看",
                onAction: () => toast.success("已跳转更新日志"),
              },
            })
          }
        >
          带动作液态通知
        </GlassButton>
      </div>
      <GlassToastRegion toaster={glassDemoToaster} side={side} align={align} />
    </div>
  );
}

const GLASS_COMBOBOX_OPTIONS = [
  {
    value: "tangxin",
    label: "唐欣",
    description: "@tangxin.llec · 2026 级",
    icon: <Avatar size="sm" fallback="唐" />,
  },
  {
    value: "lizijia",
    label: "李子佳",
    description: "@lizijia.lzj123 · 2026 级",
    icon: <Avatar size="sm" fallback="李" />,
  },
  {
    value: "linjiazheng",
    label: "林佳政",
    description: "@linjiazheng.theo · 2025 级",
    icon: <Avatar size="sm" fallback="林" />,
  },
  {
    value: "wangshuo",
    label: "王硕",
    description: "@wangshuo.cddy · 工作室队长",
    icon: <Avatar size="sm" fallback="王" />,
  },
  {
    value: "zhaoyikang",
    label: "赵亦康",
    description: "@zhaoyikang.patri · 2025 级",
    icon: <Avatar size="sm" fallback="赵" />,
  },
];

function GlassComboboxBasicDemo() {
  const [member, setMember] = useState<string | null>("tangxin");
  return (
    <GlassCombobox
      options={GLASS_COMBOBOX_OPTIONS}
      value={member}
      onValueChange={setMember}
      placeholder="搜索工作室成员…"
      emptyText="没有匹配的成员"
    />
  );
}

const GLASS_MENTION_MEMBERS: MentionOption[] = [
  { id: "tangxin", name: "唐欣", self: true, description: "@tangxin.llec · 2026 级", roleLabel: "前端", keywords: ["tx", "tangxin"] },
  { id: "lizijia", name: "李子佳", description: "@lizijia.lzj123 · 2026 级", roleLabel: "全栈", keywords: ["lzj", "lizijia"] },
  { id: "linjiazheng", name: "林佳政", description: "@linjiazheng.theo · 2025 级", roleLabel: "工坊作者", keywords: ["ljz", "theo"] },
  { id: "wangshuo", name: "王硕", description: "@wangshuo.cddy · 2025 级", roleLabel: "队长", keywords: ["ws", "cddy"] },
];

const GLASS_MENTION_APPS: MentionOption[] = [
  { id: "orbit", name: "Orbit 伴程", description: "工作室桌面工作台", roleLabel: "桌面端", tone: "success" },
  { id: "lecdoc", name: "LecDoc 云文档", description: "团队知识库与实时协同", roleLabel: "应用", tone: "success" },
  { id: "lec-ui", name: "@lec-space/ui", description: "Liquid Glass 统一组件库", roleLabel: "组件库", tone: "brand" },
];

const GLASS_MENTION_GROUP_ITEMS: MentionGroupItem[] = [
  { id: "tangxin", name: "唐欣", self: true },
  { id: "linjiazheng", name: "林佳政" },
  { id: "wangshuo", name: "王硕" },
  { id: "lizijia", name: "李子佳" },
  { id: "zhaoyikang", name: "赵亦康" },
];

function GlassMentionInputDemo() {
  const [menuController] = useState(createTriggerMenuController);
  const [val, setVal] = useState<TokenInputValue>([
    {
      type: "mention",
      value: "tangxin",
      label: "唐欣",
      data: { name: "唐欣", self: true, tone: "accent", prefix: "" },
    },
    " ",
    {
      type: "mention",
      value: "linjiazheng",
      label: "林佳政",
      data: { name: "林佳政", tone: "accent", prefix: "" },
    },
    " 你好，键入 @ 提及成员或 # 引用应用：",
  ]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 460 }}>
      <GlassMentionInput
        value={val}
        onValueChange={(next) => setVal(next)}
        menuController={menuController}
        triggers={[
          {
            char: "@",
            type: "mention",
            heading: "提及工作室成员",
            options: GLASS_MENTION_MEMBERS,
            tone: "accent",
          },
          {
            char: "#",
            type: "app",
            heading: "引用产品与组件",
            options: GLASS_MENTION_APPS,
            tone: "success",
          },
        ]}
        onSubmit={(submitted) => {
          toast.success(`已发送：${toText(submitted)}`);
        }}
      />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <GlassButton
          size="sm"
          onClick={() => void menuController.open({ trigger: "@" })}
        >
          唤起 @ 成员
        </GlassButton>
        <GlassButton
          size="sm"
          onClick={() => void menuController.open({ trigger: "#" })}
        >
          唤起 # 应用
        </GlassButton>
      </div>
    </div>
  );
}

function GlassMentionPillsDemo() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.9, color: "var(--lg-fg)" }}>
        <GlassMention
          name="唐欣"
          self
          onClick={() => toast.info("点击了自己的液态提及胶囊")}
        />{" "}
        <GlassMention
          name="林佳政"
          onClick={() => toast.info("打开 林佳政 成员名片")}
        />{" "}
        你好，悬停或按住拖动胶囊感受同心液态物理。
      </p>
      <GlassMentionGroup
        items={GLASS_MENTION_GROUP_ITEMS}
        maxVisible={expanded ? undefined : 3}
        onSelect={(item) => toast.info(`查看 ${item.name}`)}
        onOverflowClick={() => setExpanded(true)}
      />
    </div>
  );
}

export const GLASS_DEMOS: Record<string, DemoEntry> = {
  "glass-button-basic": {
    Component: GlassButtonBasicDemo,
    source: `import { ArrowRight, Sparkles } from "lucide-react";
import { GlassButton } from "@lec-space/ui/button";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <GlassButton size="lg" icon={<ArrowRight />}>
        透明折射
      </GlassButton>
      <GlassButton
        size="lg"
        material="tinted"
        icon={<Sparkles />}
        iconPosition="start"
      >
        有色玻璃
      </GlassButton>
    </div>
  );
}`,
  },
  "glass-button-variants": {
    Component: GlassButtonVariantsDemo,
    source: `import { Zap } from "lucide-react";
import { GlassButton } from "@lec-space/ui/button";

export function Example() {
  return (
    <GlassButton
      size="lg"
      material="tinted"
      icon={<Zap />}
      iconPosition="start"
      onClick={async () => {
        await submitForm();
      }}
    >
      异步提交
    </GlassButton>
  );
}`,
  },
  "glass-action-button-basic": {
    Component: GlassActionButtonBasicDemo,
    source: `import { GlassActionButton } from "@lec-space/ui/action-button";

export function Example() {
  return (
    <GlassActionButton
      size="lg"
      material="tinted"
      pendingLabel="发布中"
      successLabel="已发布"
      resetAfter={2400}
      onAction={() => deployRelease()}
    >
      发布版本
    </GlassActionButton>
  );
}`,
  },
  "glass-button-group-basic": {
    Component: GlassButtonGroupBasicDemo,
    source: `import { Archive, Share2, Trash2 } from "lucide-react";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@lec-space/ui/button-group";

export function Example() {
  return (
    <GlassButtonGroup aria-label="文档快捷操作" size="lg">
      <GlassButtonGroupItem onClick={onArchive}>
        <Archive /> 归档
      </GlassButtonGroupItem>
      <GlassButtonGroupSeparator />
      <GlassButtonGroupItem onClick={onShare}>
        <Share2 /> 分享
      </GlassButtonGroupItem>
      <GlassButtonGroupSeparator />
      <GlassButtonGroupItem aria-label="删除" onClick={onDelete}>
        <Trash2 />
      </GlassButtonGroupItem>
    </GlassButtonGroup>
  );
}`,
  },
  "glass-tabs-basic": {
    Component: GlassTabsBasicDemo,
    source: `import { useState } from "react";
import { GlassTabs } from "@lec-space/ui/tabs";

export function Example() {
  const [range, setRange] = useState("week");
  return (
    <GlassTabs
      aria-label="时间维度"
      size="lg"
      value={range}
      onValueChange={setRange}
      options={[
        { value: "day", label: "按日" },
        { value: "week", label: "按周" },
        { value: "month", label: "按月" },
        { value: "year", label: "按年" },
      ]}
    />
  );
}`,
  },
  "glass-card-basic": {
    Component: GlassCardBasicDemo,
    source: `import { GlassCard } from "@lec-space/ui/card";

export function Example() {
  return (
    <>
      {/* 静态背景默认 live=false，静止 0% GPU 消耗 */}
      <GlassCard>标准磨砂卡片</GlassCard>

      {/* 动态背景按需开启 live 模式 */}
      <GlassCard live blur={2} tint={0.35}>
        实时透明折射卡片
      </GlassCard>
    </>
  );
}`,
  },
  "glass-badge-basic": {
    Component: GlassBadgeBasicDemo,
    source: `import { GlassBadge } from "@lec-space/ui/badge";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <GlassBadge>v2 Beta</GlassBadge>
      <GlassBadge tint={0.78}>Zero Three</GlassBadge>
      <GlassBadge tint={0.74}>WebGL2</GlassBadge>
    </div>
  );
}`,
  },
  "glass-select-basic": {
    Component: GlassSelectBasicDemo,
    source: `import { useState } from "react";
import { GlassSelect } from "@lec-space/ui/select";

export function Example() {
  const [role, setRole] = useState<string | null>("design");
  return (
    <GlassSelect
      label="工作空间角色"
      value={role}
      onValueChange={setRole}
      options={[
        { value: "design", label: "设计工程师" },
        { value: "frontend", label: "前端架构师" },
        { value: "product", label: "产品设计师" },
      ]}
    />
  );
}`,
  },
  "glass-popover-basic": {
    Component: GlassPopoverBasicDemo,
    source: `import { Bell } from "lucide-react";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@lec-space/ui/popover";

export function Example() {
  return (
    <GlassPopover>
      <GlassPopoverTrigger>
        <Bell /> 稍后提醒
      </GlassPopoverTrigger>
      <GlassPopoverContent>
        <GlassPopoverTitle>设置提醒时间</GlassPopoverTitle>
        <GlassPopoverDescription>
          按钮原位膨胀变形为气泡面板，关闭时文案自动回流。
        </GlassPopoverDescription>
        <GlassPopoverClose variant="solid">1 小时后</GlassPopoverClose>
      </GlassPopoverContent>
    </GlassPopover>
  );
}`,
  },
  "glass-dropdown-menu-basic": {
    Component: GlassDropdownMenuBasicDemo,
    source: `import { Archive, Ellipsis, Trash2 } from "lucide-react";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@lec-space/ui/button-group";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@lec-space/ui/dropdown-menu";

export function Example() {
  return (
    <GlassDropdownMenu>
      <GlassButtonGroup size="lg">
        <GlassButtonGroupItem><Archive /> 归档</GlassButtonGroupItem>
        <GlassButtonGroupSeparator />
        <GlassDropdownMenuTrigger asChild>
          <GlassButtonGroupItem aria-label="更多"><Ellipsis /></GlassButtonGroupItem>
        </GlassDropdownMenuTrigger>
      </GlassButtonGroup>
      <GlassDropdownMenuContent align="end">
        <GlassDropdownMenuItem>复制链接</GlassDropdownMenuItem>
        <GlassDropdownMenuSeparator />
        <GlassDropdownMenuItem destructive><Trash2 /> 删除项目</GlassDropdownMenuItem>
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  );
}`,
  },
  "glass-menu-basic": {
    Component: GlassMenuBasicDemo,
    source: `import {
  GlassMenu,
  GlassMenuCheckboxItem,
  GlassMenuContent,
  GlassMenuGroup,
  GlassMenuItem,
  GlassMenuLabel,
  GlassMenuRadioGroup,
  GlassMenuRadioItem,
  GlassMenuSeparator,
  GlassMenuShortcut,
  GlassMenuTrigger,
} from "@lec-space/ui/menu";

export function Example() {
  return (
    <GlassMenu>
      <GlassMenuTrigger aria-label="菜单">···</GlassMenuTrigger>
      <GlassMenuContent>
        <GlassMenuGroup>
          <GlassMenuLabel>视图选项</GlassMenuLabel>
          <GlassMenuCheckboxItem value="pinned" checked>置顶显示</GlassMenuCheckboxItem>
        </GlassMenuGroup>
        <GlassMenuSeparator />
        <GlassMenuRadioGroup value="updated">
          <GlassMenuRadioItem value="updated">最近更新</GlassMenuRadioItem>
          <GlassMenuRadioItem value="name">按名称排序</GlassMenuRadioItem>
        </GlassMenuRadioGroup>
        <GlassMenuSeparator />
        <GlassMenuItem>
          保存副本 <GlassMenuShortcut>⌘S</GlassMenuShortcut>
        </GlassMenuItem>
      </GlassMenuContent>
    </GlassMenu>
  );
}`,
  },
  "glass-search-basic": {
    Component: GlassSearchBasicDemo,
    source: `import { GlassSearch } from "@lec-space/ui/search";

export function Example() {
  return (
    <GlassSearch
      label="全局搜索"
      placeholder="聚焦空置 1 秒查看末端液滴萌芽…"
      layersAfter={1000}
      layers={[
        { value: "apps", label: "应用", items: [{ value: "oj", label: "LEC OJ 评测台" }] },
        { value: "docs", label: "文档", items: [{ value: "v2", label: "v2 迁移指南" }] },
      ]}
      onAction={(item, layer) => console.log(layer.label, item.label)}
    />
  );
}`,
  },
  "glass-slide-to-confirm-basic": {
    Component: GlassSlideToConfirmBasicDemo,
    source: `import { GlassSlideToConfirm } from "@lec-space/ui/slide-to-confirm";

export function Example() {
  return (
    <GlassSlideToConfirm
      pendingLabel="发布中"
      successLabel="已发布"
      resetAfter={2200}
      onConfirm={() => deployProduction()}
    >
      向右滑动以发布到生产环境
    </GlassSlideToConfirm>
  );
}`,
  },
  "glass-switch-basic": {
    Component: GlassSwitchBasicDemo,
    source: `import { useState } from "react";
import { GlassSwitch } from "@lec-space/ui/switch";

export function Example() {
  const [checked, setChecked] = useState(true);
  return (
    <GlassSwitch
      checked={checked}
      onCheckedChange={setChecked}
      color="#16b877"
      label="推送通知"
      description="零 Three.js 原生 WebGL2 绘制"
    />
  );
}`,
  },
  "glass-slider-basic": {
    Component: GlassSliderBasicDemo,
    source: `import { useState } from "react";
import { GlassSlider } from "@lec-space/ui/slider";

export function Example() {
  const [volume, setVolume] = useState(64);
  return (
    <GlassSlider
      label="输出音量"
      value={volume}
      onValueChange={setVolume}
      restFrost={0}
    />
  );
}`,
  },
  "glass-checkbox-basic": {
    Component: GlassCheckboxBasicDemo,
    source: `import { useState } from "react";
import { GlassCheckbox } from "@lec-space/ui/checkbox";

export function Example() {
  const [checked, setChecked] = useState(true);
  return (
    <GlassCheckbox
      checked={checked}
      onCheckedChange={setChecked}
      shape="circle"
      color="#ea580c"
      label="阅读并同意组件库规范"
    />
  );
}`,
  },
  "glass-toolbar-basic": {
    Component: GlassToolbarBasicDemo,
    source: `import { PanelLeft, Share2 } from "lucide-react";
import {
  GlassToolbar,
  GlassToolbarButton,
  GlassToolbarSection,
  GlassToolbarSeparator,
  GlassToolbarTitle,
} from "@lec-space/ui/toolbar";

export function Example() {
  return (
    <GlassToolbar scrollEdge="soft">
      <GlassToolbarSection align="start">
        <GlassToolbarButton iconOnly aria-label="切换侧边栏">
          <PanelLeft />
        </GlassToolbarButton>
        <GlassToolbarSeparator />
        <GlassToolbarTitle title="Liquid Glass 规范" subtitle="macOS 27" />
      </GlassToolbarSection>
      <GlassToolbarSection align="end">
        <GlassToolbarButton><Share2 /> 分享</GlassToolbarButton>
      </GlassToolbarSection>
    </GlassToolbar>
  );
}`,
  },
  "glass-sidebar-basic": {
    Component: GlassSidebarBasicDemo,
    source: `import { Inbox, Settings, Star } from "lucide-react";
import {
  GlassSidebar,
  GlassSidebarContent,
  GlassSidebarFooter,
  GlassSidebarGroup,
  GlassSidebarHeader,
  GlassSidebarItem,
} from "@lec-space/ui/sidebar";

export function Example() {
  return (
    <GlassSidebar width={240}>
      <GlassSidebarHeader><strong>LEC 工作台</strong></GlassSidebarHeader>
      <GlassSidebarContent>
        <GlassSidebarGroup label="常用" collapsible>
          <GlassSidebarItem icon={<Inbox />} badge={12} active>收件箱</GlassSidebarItem>
          <GlassSidebarItem icon={<Star />}>星标收藏</GlassSidebarItem>
        </GlassSidebarGroup>
      </GlassSidebarContent>
      <GlassSidebarFooter>
        <GlassSidebarItem icon={<Settings />}>系统偏好</GlassSidebarItem>
      </GlassSidebarFooter>
    </GlassSidebar>
  );
}`,
  },
  "glass-dock-basic": {
    Component: GlassDockBasicDemo,
    source: `import { Compass, FileText, Settings, Terminal } from "lucide-react";
import {
  GlassDock,
  GlassDockItem,
  GlassDockSeparator,
} from "@lec-space/ui/dock";

export function Example() {
  return (
    <GlassDock>
      <GlassDockItem label="浏览" icon={<Compass />} active />
      <GlassDockItem label="文档" icon={<FileText />} badge={3} />
      <GlassDockItem label="终端" icon={<Terminal />} />
      <GlassDockSeparator />
      <GlassDockItem label="偏好设置" icon={<Settings />} />
    </GlassDock>
  );
}`,
  },
  "glass-toast-basic": {
    Component: GlassToastBasicDemo,
    source: `import { GlassToastRegion, toast } from "@lec-space/ui/glass-toast";

export function Example() {
  return (
    <>
      <button onClick={() => toast.success("macOS 27 液态通知")}>
        弹出液态通知
      </button>
      <GlassToastRegion side="top" align="center" />
    </>
  );
}`,
  },
  "glass-combobox-basic": {
    Component: GlassComboboxBasicDemo,
    source: `import { useState } from "react";
import { GlassCombobox } from "@lec-space/ui/glass-combobox";
import { Avatar } from "@lec-space/ui/avatar";

const MEMBERS = [
  { value: "tangxin", label: "唐欣", description: "@tangxin.llec · 2026 级", icon: <Avatar size="sm" fallback="唐" /> },
  { value: "lizijia", label: "李子佳", description: "@lizijia.lzj123 · 2026 级", icon: <Avatar size="sm" fallback="李" /> },
  { value: "wangshuo", label: "王硕", description: "@wangshuo.cddy · 工作室队长", icon: <Avatar size="sm" fallback="王" /> },
];

export function Example() {
  const [member, setMember] = useState<string | null>("tangxin");
  return (
    <GlassCombobox
      options={MEMBERS}
      value={member}
      onValueChange={setMember}
      placeholder="搜索工作室成员…"
    />
  );
}`,
  },
  "glass-mention-input": {
    Component: GlassMentionInputDemo,
    source: `import { useState } from "react";
import { GlassMentionInput, toText } from "@lec-space/ui/glass-mention";
import type { TokenInputValue } from "@lec-space/ui/mention";

const MEMBERS = [
  { id: "tangxin", name: "唐欣", description: "@tangxin.llec", roleLabel: "前端" },
  { id: "linjiazheng", name: "林佳政", description: "@linjiazheng.theo", roleLabel: "作者" },
];

export function Example() {
  const [value, setValue] = useState<TokenInputValue>([]);
  return (
    <GlassMentionInput
      value={value}
      onValueChange={(next) => setValue(next)}
      options={MEMBERS}
      onSubmit={(submitted) => console.log(toText(submitted))}
    />
  );
}`,
  },
  "glass-mention-pills": {
    Component: GlassMentionPillsDemo,
    source: `import { GlassMention, GlassMentionGroup } from "@lec-space/ui/glass-mention";

export function Example() {
  return (
    <>
      <GlassMention name="林佳政" roleLabel="作者" onClick={() => {}} />
      <GlassMention name="唐欣" material="tinted" tone="brand" onClick={() => {}} />
      <GlassMentionGroup
        maxVisible={3}
        items={[
          { id: "1", name: "林佳政", roleLabel: "作者" },
          { id: "2", name: "唐欣", tone: "success" },
          { id: "3", name: "王硕", tone: "warning" },
          { id: "4", name: "李子佳" },
        ]}
      />
    </>
  );
}`,
  },
};
