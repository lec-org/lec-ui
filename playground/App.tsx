import {
  Archive,
  ArrowRight,
  Bell,
  Ellipsis,
  FileText,
  Folder,
  Globe,
  Grid2x2,
  Info,
  Moon,
  Share2,
  Sparkles,
  Sun,
  Trash2,
  Users,
  Volume1,
  Volume2,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { GlassActionButton } from "../src/glass/action-button";
import { GlassBadge } from "../src/glass/badge";
import { GlassButton } from "../src/glass/button";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "../src/glass/button-group";
import { GlassCard } from "../src/glass/card";
import { GlassCheckbox } from "../src/glass/checkbox";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "../src/glass/dropdown-menu";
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
} from "../src/glass/menu";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "../src/glass/popover";
import { GlassSearch, type GlassSearchLayer } from "../src/glass/search";
import { GlassSelect } from "../src/glass/select";
import { GlassSlideToConfirm } from "../src/glass/slide-to-confirm";
import { GlassSlider } from "../src/glass/slider";
import { GlassSwitch } from "../src/glass/switch";
import { GlassTabs } from "../src/glass/tabs";
import { Avatar } from "../src/primitives/avatar";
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
} from "../src/primitives/dialog";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../src/primitives/drawer";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../src/primitives/field";
import {
  Input,
  InputAddon,
  InputClear,
  InputGroup,
  Textarea,
} from "../src/primitives/input";
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  Skeleton,
  Spinner,
} from "../src/primitives/progress";
import { Separator } from "../src/primitives/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../src/primitives/table";
import { toast, ToastRegion } from "../src/primitives/toast";
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "../src/primitives/tooltip";
import { Code, Heading, Kbd, Text } from "../src/primitives/typography";
import styles from "./app.module.scss";

type Theme = "light" | "dark";
type ViewMode = "day" | "week" | "month" | "year";

export function App() {
  const [theme, setTheme] = useState<Theme>("light");
  const [range, setRange] = useState<ViewMode>("week");
  const [asyncCount, setAsyncCount] = useState(0);
  const [role, setRole] = useState<string | null>("design");
  const [pinned, setPinned] = useState(true);
  const [sortBy, setSortBy] = useState("updated");
  const [notifyOn, setNotifyOn] = useState(true);
  const [darkSync, setDarkSync] = useState(false);
  const [volume, setVolume] = useState(64);
  const [brightness, setBrightness] = useState(42);
  const [remember, setRemember] = useState(true);
  const [agree, setAgree] = useState(false);
  const [lastPicked, setLastPicked] = useState("等待交互…");
  const [projectSlug, setProjectSlug] = useState("lec-ui");
  const [projectDesc, setProjectDesc] = useState(
    "高对比中性灰基础原子与单共享 WebGL2 液态玻璃焦点的清晰分层组合。",
  );
  const slugInvalid = !/^[a-z0-9-]+$/.test(projectSlug);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const delay = (ms: number) =>
    new Promise<void>((resolve) => setTimeout(resolve, ms));

  const searchLayers = useMemo<GlassSearchLayer[]>(
    () => [
      {
        value: "apps",
        label: "应用",
        icon: <Grid2x2 />,
        items: [
          {
            value: "oj",
            label: "LEC OJ 评测台",
            description: "在线判题与竞赛管理",
            keywords: ["judge", "problem"],
          },
          {
            value: "orbit",
            label: "Orbit 日程工作台",
            description: "团队日程与排班协同",
            keywords: ["calendar", "schedule"],
          },
          {
            value: "sso",
            label: "统一身份中心",
            description: "账号、角色与 OAuth 应用",
            keywords: ["auth", "login"],
          },
        ],
      },
      {
        value: "docs",
        label: "文档",
        icon: <FileText />,
        items: [
          {
            value: "tokens",
            label: "Liquid Glass 光学法典",
            description: "GLOW / LIGHT / MIRROR 设计红线",
          },
          {
            value: "migration",
            label: "v2 原子库迁移指南",
            description: "从 1.x 单体 CSS 迁移至子路径导出",
          },
        ],
      },
      {
        value: "people",
        label: "成员",
        icon: <Users />,
        search: async (q, signal) => {
          await delay(260);
          if (signal.aborted) return [];
          const all = [
            { value: "alice", label: "林清浅", description: "设计工程 · 光学引擎" },
            { value: "bob", label: "陈默", description: "前端架构 · UI SDK" },
            { value: "cara", label: "周远航", description: "平台内核 · 基础设施" },
          ];
          return all.filter(
            (m) =>
              !q.trim() ||
              m.label.includes(q.trim()) ||
              m.description.includes(q.trim()),
          );
        },
      },
    ],
    [],
  );

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>@lec-space/ui</h1>
            <GlassBadge>v2 Beta</GlassBadge>
            <GlassBadge className={styles.badgeEmerald} tint={0.78}>
              Zero Three
            </GlassBadge>
          </div>
          <p className={styles.subtitle}>
            Phase 3 完成 · 15 个液态玻璃原子 + 11 组纯净基础无玻璃原子 · 单共享 WebGL2 引擎 · @ui-sdk 内核 · module.scss
          </p>
        </div>

        <GlassTabs
          aria-label="切换主题"
          value={theme}
          onValueChange={setTheme}
          options={[
            { value: "light", label: "浅色", icon: <Sun /> },
            { value: "dark", label: "深色", icon: <Moon /> },
          ]}
        />
      </header>

      {/* 1. Buttons, ButtonGroup, ActionButton */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            1. GlassButton · GlassButtonGroup · GlassActionButton
          </h2>
          <p className={styles.sectionDesc}>
            拖拽按钮观察橡胶筋拉伸与近距液桥融合；点击「发布版本」体验末端液滴融合 → 旋转 → 对勾脉动
          </p>
        </div>

        <div className={styles.stage}>
          <div className={styles.backdropGrid} aria-hidden="true">
            <div className={styles.orbCoral} />
            <div className={styles.orbSky} />
            <div className={styles.orbMint} />
            <div className={styles.orbAmber} />
          </div>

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
            <GlassButton
              size="lg"
              material="tinted"
              className={styles.btnCoral}
              icon={<Zap />}
              iconPosition="start"
              onClick={async () => {
                await delay(800);
                setAsyncCount((c) => c + 1);
              }}
            >
              异步提交（{asyncCount}）
            </GlassButton>
          </div>

          <div className={styles.row}>
            <GlassActionButton
              size="lg"
              material="tinted"
              className={styles.actionDark}
              pendingLabel="发布中"
              successLabel="已发布"
              resetAfter={2600}
              onAction={() => delay(1100)}
            >
              发布版本
            </GlassActionButton>

            <GlassDropdownMenu>
              <GlassButtonGroup aria-label="文档快捷操作" size="lg">
                <GlassButtonGroupItem onClick={() => setLastPicked("已归档")}>
                  <Archive />
                  归档
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupItem onClick={() => setLastPicked("已分享")}>
                  <Share2 />
                  分享
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassDropdownMenuTrigger asChild>
                  <GlassButtonGroupItem aria-label="更多操作">
                    <Ellipsis />
                  </GlassButtonGroupItem>
                </GlassDropdownMenuTrigger>
              </GlassButtonGroup>
              <GlassDropdownMenuContent align="end">
                <GlassDropdownMenuItem onSelect={() => setLastPicked("复制链接")}>
                  复制链接
                </GlassDropdownMenuItem>
                <GlassDropdownMenuItem onSelect={() => setLastPicked("导出 PDF")}>
                  导出 PDF
                </GlassDropdownMenuItem>
                <GlassDropdownMenuSeparator />
                <GlassDropdownMenuItem
                  destructive
                  onSelect={() => setLastPicked("已删除")}
                >
                  <Trash2 />
                  删除项目
                </GlassDropdownMenuItem>
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>
        </div>
      </section>

      {/* 2. Popups: Select (GOOEY), Popover (MORPH), DropdownMenu (GOOEY), Menu (GROW) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            2. 液态浮层家族：GlassSelect（拉断）· GlassPopover（膨胀）· GlassMenu（倾倒）
          </h2>
          <p className={styles.sectionDesc}>
            三种截然不同的 WebGL 液态展开物理，底层定位/焦点/Escape/Top Layer 全由 @ui-sdk 接管
          </p>
        </div>

        <div className={`${styles.stage} ${styles.stageTall}`}>
          <div className={styles.backdropGrid} aria-hidden="true">
            <div className={styles.orbSky} />
            <div className={styles.orbAmber} />
            <div className={styles.orbCoral} />
          </div>

          <div className={styles.row}>
            <GlassSelect
              label="工作空间角色"
              value={role}
              onValueChange={(v) => {
                setRole(v);
                if (v) setLastPicked(`选择角色: ${v}`);
              }}
              options={[
                { value: "design", label: "设计工程师" },
                { value: "frontend", label: "前端架构师" },
                { value: "product", label: "产品设计师" },
                { value: "infra", label: "基础设施", disabled: true },
              ]}
            />

            <GlassPopover>
              <GlassPopoverTrigger>
                <Bell />
                稍后提醒（Morph）
              </GlassPopoverTrigger>
              <GlassPopoverContent>
                <GlassPopoverTitle>设置提醒时间</GlassPopoverTitle>
                <GlassPopoverDescription>
                  触发按钮原位膨胀成当前气泡，关闭时文案会逐字回流进按钮。
                </GlassPopoverDescription>
                <div className={styles.popoverActions}>
                  <GlassPopoverClose
                    variant="solid"
                    onClick={() => setLastPicked("提醒：1 小时后")}
                  >
                    1 小时后
                  </GlassPopoverClose>
                  <GlassPopoverClose
                    onClick={() => setLastPicked("提醒：明早 9:00")}
                  >
                    明早 9:00
                  </GlassPopoverClose>
                </div>
              </GlassPopoverContent>
            </GlassPopover>

            <GlassMenu>
              <GlassMenuTrigger
                aria-label="完整结构菜单"
                className={styles.menuIconBtn}
              >
                <Ellipsis />
              </GlassMenuTrigger>
              <GlassMenuContent align="end">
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
                  <GlassMenuRadioItem value="updated">
                    最近更新
                  </GlassMenuRadioItem>
                  <GlassMenuRadioItem value="name">
                    按名称排序
                  </GlassMenuRadioItem>
                </GlassMenuRadioGroup>
                <GlassMenuSeparator />
                <GlassMenuSub>
                  <GlassMenuSubTrigger>
                    <Folder />
                    移动到
                  </GlassMenuSubTrigger>
                  <GlassMenuSubContent>
                    <GlassMenuItem onSelect={() => setLastPicked("移动到：归档")}>
                      归档目录
                    </GlassMenuItem>
                    <GlassMenuItem onSelect={() => setLastPicked("移动到：共享")}>
                      团队共享区
                    </GlassMenuItem>
                  </GlassMenuSubContent>
                </GlassMenuSub>
                <GlassMenuItem onSelect={() => setLastPicked("触发保存")}>
                  保存副本
                  <GlassMenuShortcut>⌘S</GlassMenuShortcut>
                </GlassMenuItem>
                <GlassMenuSeparator />
                <GlassMenuItem
                  destructive
                  onSelect={() => setLastPicked("菜单删除")}
                >
                  <Trash2 />
                  删除
                </GlassMenuItem>
              </GlassMenuContent>
            </GlassMenu>
          </div>

          <span className={styles.statusNote}>最近交互：{lastPicked}</span>
        </div>
      </section>

      {/* 3. Zero-Three Track Controls: Switch, Slider, Checkbox */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            3. 零 three 原生 WebGL2 微距控件：GlassSwitch · GlassSlider · GlassCheckbox
          </h2>
          <p className={styles.sectionDesc}>
            与全页共用唯一 WebGL2 Context：长按并拖拽开关/滑块体验透镜折射与速度拉伸
          </p>
        </div>

        <div className={styles.stage}>
          <div className={styles.controlsGrid}>
            <div className={styles.controlPanel}>
              <h3 className={styles.controlHeading}>Switch · Flip</h3>
              <GlassSwitch
                checked={notifyOn}
                onCheckedChange={setNotifyOn}
                label="推送通知"
                description="点击或按住旋钮横向滑动切换"
              />
              <GlassSwitch
                checked={darkSync}
                onCheckedChange={setDarkSync}
                size="lg"
                color="#16b877"
                label="大号开关"
                description="自定义翡翠绿轨道强调色"
              />
            </div>

            <div className={styles.controlPanel}>
              <h3 className={styles.controlHeading}>Slider · Slide</h3>
              <GlassSlider
                label="输出音量"
                value={volume}
                onValueChange={setVolume}
                startIcon={<Volume1 size={16} />}
                endIcon={<Volume2 size={16} />}
              />
              <GlassSlider
                label="通透模式滑块（静止即透明）"
                value={brightness}
                onValueChange={setBrightness}
                restFrost={0}
                color="#f59e0b"
                size="lg"
              />
            </div>

            <div className={styles.controlPanel}>
              <h3 className={styles.controlHeading}>Checkbox · Tick</h3>
              <GlassCheckbox
                checked={remember}
                onCheckedChange={setRemember}
                label="记住当前设备"
                description="静止即带微距玻璃帽折射"
              />
              <GlassCheckbox
                checked={agree}
                onCheckedChange={setAgree}
                shape="circle"
                size="lg"
                color="#ea580c"
                label="圆形玻璃帽复选框"
                description="勾选时对勾描边在玻璃下展开"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Search & SlideToConfirm */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            4. GlassSearch（多层液滴萌芽）· GlassSlideToConfirm（滑动确认）
          </h2>
          <p className={styles.sectionDesc}>
            搜索框聚焦空置 1 秒后末端会自动萌芽分出数据源液滴；输入关键字即刻弹性伸展结果
          </p>
        </div>

        <div className={`${styles.stage} ${styles.stageTall}`}>
          <div className={styles.backdropGrid} aria-hidden="true">
            <div className={styles.orbMint} />
            <div className={styles.orbSky} />
            <div className={styles.orbAmber} />
          </div>

          <div className={styles.searchWrap}>
            <GlassSearch
              label="全局搜索"
              placeholder="搜索应用、文档或成员（空置 1 秒萌芽）…"
              layers={searchLayers}
              layersAfter={1000}
              className={styles.searchFull}
              onAction={(item, layer) => {
                setLastPicked(`打开 [${layer.label}] ${item.label}`);
              }}
            />
          </div>

          <div className={styles.slideWrap}>
            <GlassSlideToConfirm
              pendingLabel="执行中"
              successLabel="已确认"
              resetAfter={2400}
              onConfirm={() => delay(1000)}
            >
              向右滑动以发布到生产环境
            </GlassSlideToConfirm>
          </div>
        </div>
      </section>

      {/* 5. Tabs & Cards */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            5. GlassTabs（Travel）· GlassCard（Hold）
          </h2>
          <p className={styles.sectionDesc}>
            左侧标准磨砂（默认静止零消耗），右侧 live 模式追踪背后移动色块
          </p>
        </div>

        <div className={styles.stage}>
          <div className={styles.backdropWords} aria-hidden="true">
            <span>REFRACTION</span>
            <span>LIQUID LENS</span>
          </div>

          <div className={styles.row}>
            <GlassTabs<ViewMode>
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
          </div>
        </div>

        <div className={styles.stage}>
          <div className={styles.movingTrack} aria-hidden="true">
            <div className={styles.orbCoral} />
            <div className={styles.orbSky} />
            <div className={styles.orbAmber} />
            <div className={styles.orbMint} />
          </div>

          <div className={styles.cardGrid}>
            <GlassCard className={styles.demoCard}>
              <span className={styles.cardEyebrow}>Frosted Surface</span>
              <div className={styles.cardMetric}>0% Idle</div>
              <p className={styles.cardBody}>
                默认 live=false，首帧绘制后渲染循环彻底停机，适合绝大多数静态卡片场景。
              </p>
            </GlassCard>

            <GlassCard live blur={2} tint={0.35} className={styles.demoCard}>
              <span className={styles.cardEyebrow}>Live Clear Optics</span>
              <div className={styles.cardMetric}>WebGL2</div>
              <p className={styles.cardBody}>
                开启 live=true 后实时采样移动背景，边缘径向拉伸折射背后流动色块。
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* 6. Phase 3: Crisp Non-Glass Primitives */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            6. 基础无玻璃原子（Phase 3）：克制清晰的中性灰底座
          </h2>
          <p className={styles.sectionDesc}>
            零 WebGL、零 backdrop-filter 滥用，与上方液态玻璃焦点形成高对比视觉层次
          </p>
        </div>

        <div className={styles.primitivesGrid}>
          {/* 表单原子：Field + Input + InputGroup + Textarea */}
          <div className={styles.primitiveCard}>
            <div className={styles.primitiveCardHeader}>
              <Heading as="h3" size="card">
                表单原子 · Field / Input / Textarea
              </Heading>
              <Text size="caption" tone="muted">
                原生无障碍绑定 + 清空按钮 + 实时校验态
              </Text>
            </div>
            <Separator />
            <FieldSet>
              <FieldLegend>包基础配置</FieldLegend>
              <FieldGroup>
                <Field invalid={slugInvalid}>
                  <FieldLabel required>子包标识</FieldLabel>
                  <InputGroup>
                    <InputAddon>
                      <Globe />
                      @lec-space/
                    </InputAddon>
                    <Input
                      value={projectSlug}
                      onValueChange={setProjectSlug}
                      placeholder="输入小写字母与连字符"
                      invalid={slugInvalid}
                    />
                    <InputClear />
                  </InputGroup>
                  {slugInvalid ? (
                    <FieldError>仅支持小写字母、数字与连字符（-）</FieldError>
                  ) : (
                    <FieldDescription>
                      按子路径导入：<Code>@lec-space/{projectSlug}/input</Code>
                    </FieldDescription>
                  )}
                </Field>

                <Field>
                  <FieldLabel>架构说明</FieldLabel>
                  <Textarea
                    autoResize
                    value={projectDesc}
                    onValueChange={setProjectDesc}
                    placeholder="输入多行描述…"
                  />
                </Field>
              </FieldGroup>
            </FieldSet>
          </div>

          {/* 浮层与反馈原子：Dialog / Drawer / Tooltip / Toast */}
          <div className={styles.primitiveCard}>
            <div className={styles.primitiveCardHeader}>
              <Heading as="h3" size="card">
                浮层与反馈 · Dialog / Drawer / Tooltip / Toast
              </Heading>
              <Text size="caption" tone="muted">
                原生 Top Layer 叠层，可无缝使用液态玻璃按钮作为触发器
              </Text>
            </div>
            <Separator />

            <div className={styles.primitiveActionRow}>
              <Dialog>
                <DialogTrigger>打开 Dialog</DialogTrigger>
                <DialogBackdrop />
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>发布组件库快照</DialogTitle>
                    <DialogDescription>
                      纯净非玻璃模态层确保表单阅读与编辑零视觉干扰，Esc 与点击遮罩均可关闭。
                    </DialogDescription>
                  </DialogHeader>
                  <Field>
                    <FieldLabel>版本号</FieldLabel>
                    <Input defaultValue="2.0.0-beta.1" />
                  </Field>
                  <DialogFooter>
                    <DialogClose variant="ghost">取消</DialogClose>
                    <DialogClose
                      variant="primary"
                      action={async () => {
                        await delay(500);
                        toast.success("快照已提交", {
                          description: "版本 2.0.0-beta.1 已加入发布队列",
                        });
                      }}
                    >
                      确认提交
                    </DialogClose>
                  </DialogFooter>
                  <DialogClose variant="icon" aria-label="关闭弹窗" />
                </DialogContent>
              </Dialog>

              <Drawer side="right">
                <DrawerTrigger>右侧 Drawer</DrawerTrigger>
                <DrawerBackdrop />
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>引擎运行指标</DrawerTitle>
                    <DrawerDescription>
                      支持拖拽边缘回弹关闭；单页仅维护 1 个 WebGL2 Context。
                    </DrawerDescription>
                  </DrawerHeader>
                  <Separator />
                  <FieldGroup>
                    <Progress value={volume} tone="brand">
                      <ProgressLabel>着色器复用率</ProgressLabel>
                      <ProgressValue />
                      <ProgressTrack>
                        <ProgressIndicator />
                      </ProgressTrack>
                    </Progress>
                    <Text size="ui" tone="muted">
                      所有轨道控件与液态按钮共享同一离屏快照与着色器管线，静止时自动停机。
                    </Text>
                  </FieldGroup>
                  <DrawerFooter>
                    <DrawerClose variant="primary">完成</DrawerClose>
                  </DrawerFooter>
                  <DrawerClose variant="icon" aria-label="关闭抽屉" />
                </DrawerContent>
              </Drawer>

              <Drawer side="bottom">
                <DrawerTrigger>底部抽屉</DrawerTrigger>
                <DrawerBackdrop />
                <DrawerContent>
                  <DrawerHandle />
                  <DrawerHeader>
                    <DrawerTitle>底部手势面板</DrawerTitle>
                    <DrawerDescription>
                      按住顶部药丸把手向下拖拽即可跟手关闭，松手自动物理回弹。
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter>
                    <DrawerClose>关闭</DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>

              <Tooltip>
                <TooltipTrigger
                  render={
                    <button type="button" className={styles.plainBtn}>
                      <Info size={14} />
                      悬浮提示
                    </button>
                  }
                />
                <TooltipContent>
                  纯 CSS 轻量提示，零 WebGL 消耗
                  <TooltipShortcut shortcut="Mod+K" />
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator />

            <div className={styles.primitiveSubBlock}>
              <Text size="caption" tone="muted" weight="medium">
                命令式 Toast 堆栈（悬浮展开 / 左右滑动关闭）
              </Text>
              <div className={styles.primitiveActionRow}>
                <button
                  type="button"
                  className={styles.plainBtn}
                  onClick={() =>
                    toast.success("样式构建通过", {
                      description: "27 项体积预算全部达标",
                    })
                  }
                >
                  成功通知
                </button>
                <button
                  type="button"
                  className={styles.plainBtn}
                  onClick={() =>
                    toast.warning("检测到未保存变更", {
                      action: {
                        label: "撤销",
                        onAction: () => setLastPicked("已撤销 Toast 操作"),
                      },
                    })
                  }
                >
                  带撤销动作
                </button>
                <button
                  type="button"
                  className={styles.plainBtn}
                  onClick={() =>
                    toast.promise(delay(900), {
                      loading: "正在编译类型声明…",
                      success: "类型声明生成完毕",
                      error: "编译失败",
                    })
                  }
                >
                  Promise 通知
                </button>
              </div>
            </div>
          </div>

          {/* 展示与排版原子：Avatar / Progress / Spinner / Skeleton / Typography */}
          <div className={styles.primitiveCard}>
            <div className={styles.primitiveCardHeader}>
              <Heading as="h3" size="card">
                展示与排版 · Avatar / Progress / Typography
              </Heading>
              <Text size="caption" tone="muted">
                头像、进度与骨架态、字阶系统与键帽
              </Text>
            </div>
            <Separator />

            <div className={styles.avatarRow}>
              <Avatar size="sm" fallback="LQ" />
              <Avatar size="md" fallback="CM" />
              <Avatar size="lg" shape="rounded" fallback="ZY" />
              <Avatar size="xl" fallback="LG" />
              <Separator orientation="vertical" />
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </div>

            <Progress value={volume} tone="brand">
              <ProgressLabel>构建进度（联动上方音量滑块）</ProgressLabel>
              <ProgressValue />
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>

            <Progress value={null} tone="success">
              <ProgressLabel>后台同步（不确定扫描态）</ProgressLabel>
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>

            <div className={styles.skeletonRow}>
              <Skeleton shape="circle" width={36} height={36} />
              <div className={styles.skeletonLines}>
                <Skeleton shape="text" width="56%" />
                <Skeleton shape="text" width="84%" />
              </div>
            </div>

            <div className={styles.typoRow}>
              <Text size="ui" tone="muted">
                快捷键 <Kbd>⌘</Kbd> + <Kbd>K</Kbd> 打开搜索，支持{" "}
                <Code>module.scss</Code> 隔离。
              </Text>
            </div>
          </div>

          {/* 语义表格原子：Table */}
          <div className={styles.primitiveCard}>
            <div className={styles.primitiveCardHeader}>
              <Heading as="h3" size="card">
                语义表格 · Table（纯结构，零业务逻辑）
              </Heading>
              <Text size="caption" tone="muted">
                适用于文档 Props 表与常规数据展示，业务复杂表格将沉淀至独立业务库
              </Text>
            </div>
            <Table compact>
              <TableHeader>
                <TableRow>
                  <TableHead>层级</TableHead>
                  <TableHead>子路径示例</TableHead>
                  <TableHead>渲染内核</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>液态玻璃层（15）</TableCell>
                  <TableCell>
                    <Code>/button</Code> · <Code>/select</Code>
                  </TableCell>
                  <TableCell>单共享 WebGL2</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>基础原子层（11）</TableCell>
                  <TableCell>
                    <Code>/input</Code> · <Code>/dialog</Code>
                  </TableCell>
                  <TableCell>纯 CSS Modules</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>业务组件层</TableCell>
                  <TableCell>独立业务包</TableCell>
                  <TableCell>组合上述原子</TableCell>
                </TableRow>
              </TableBody>
              <TableCaption>
                双层原子严格隔离：玻璃归焦点，内容归清晰。
              </TableCaption>
            </Table>
          </div>
        </div>
      </section>

      <ToastRegion />
    </main>
  );
}
