import { Globe, Info, Plus, Trash2, Trophy, Zap } from "lucide-react";
import { useState } from "react";
import { GlassCard } from "../../src/glass/card";
import { GlassSwitch } from "../../src/glass/switch";
import {
  Alert,
  AlertAction,
  AlertActions,
  AlertBackdrop,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  AlertTrigger,
} from "../../src/primitives/alert";
import { Avatar } from "../../src/primitives/avatar";
import { Button } from "../../src/primitives/button";
import { Callout } from "../../src/primitives/callout";
import {
  Card,
  CardContent,
  CardFooter,
} from "../../src/primitives/card";
import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxList,
  ComboboxTrigger,
} from "../../src/primitives/combobox";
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
} from "../../src/primitives/drawer";
import { Empty } from "../../src/primitives/empty";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "../../src/primitives/field";
import { FormRow, GroupBox } from "../../src/primitives/group-box";
import {
  Input,
  InputAddon,
  InputClear,
  InputGroup,
  Textarea,
} from "../../src/primitives/input";
import {
  Mention,
  MentionGroup,
  MentionInput,
  createTriggerMenuController,
  toText,
  type MentionGroupItem,
  type MentionOption,
  type TokenInputValue,
} from "../../src/primitives/mention";
import { Pagination } from "../../src/primitives/pagination";
import {
  CircularProgress,
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  Skeleton,
  Spinner,
} from "../../src/primitives/progress";
import { RadioGroup, RadioItem } from "../../src/primitives/radio";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import { Separator } from "../../src/primitives/separator";
import { Statistic } from "../../src/primitives/statistic";
import { Stepper } from "../../src/primitives/stepper";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../src/primitives/table";
import { Tag, TagGroup } from "../../src/primitives/tag";
import { toast } from "../../src/primitives/toast";
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "../../src/primitives/tooltip";
import { Code, Heading, Kbd, Text } from "../../src/primitives/typography";
import type { DemoEntry } from "./glass-demos";
import styles from "./demos.module.scss";

const delay = (ms: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function PrimitiveInputBasicDemo() {
  const [slug, setSlug] = useState("lec-ui");
  return (
    <div className={styles.panel}>
      <InputGroup>
        <InputAddon>
          <Globe />
          @lec-space/
        </InputAddon>
        <Input value={slug} onValueChange={setSlug} placeholder="输入子包名" />
        <InputClear />
      </InputGroup>
      <Textarea
        autoResize
        defaultValue="支持 autoResize 自适应增高与清晰的高对比焦点环。"
      />
    </div>
  );
}

function PrimitiveFieldBasicDemo() {
  const [email, setEmail] = useState("invalid-email");
  const invalid = !email.includes("@");
  return (
    <div className={styles.panel}>
      <FieldSet>
        <FieldLegend>开发者通知配置</FieldLegend>
        <FieldGroup>
          <Field invalid={invalid}>
            <FieldLabel required>接收邮箱</FieldLabel>
            <Input
              value={email}
              onValueChange={setEmail}
              invalid={invalid}
              placeholder="name@company.com"
            />
            {invalid ? (
              <FieldError>请输入包含 @ 的合法邮箱地址</FieldError>
            ) : (
              <FieldDescription>构建失败或版本发布时将向此邮箱发送通知。</FieldDescription>
            )}
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  );
}

function PrimitiveDialogBasicDemo() {
  return (
    <Dialog>
      <DialogTrigger>打开模态对话框</DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>发布组件库快照</DialogTitle>
          <DialogDescription>
            原生 Top Layer 叠层，纯净高对比表面确保表单与关键信息零干扰阅读。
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
              toast.success("快照已提交");
            }}
          >
            确认发布
          </DialogClose>
        </DialogFooter>
        <DialogClose variant="icon" aria-label="关闭弹窗" />
      </DialogContent>
    </Dialog>
  );
}

function PrimitiveDrawerBasicDemo() {
  return (
    <div className={styles.row}>
      <Drawer side="right">
        <DrawerTrigger>右侧抽屉</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>侧边详情面板</DrawerTitle>
            <DrawerDescription>支持边缘拖拽手势关闭与防露底过冲衬底。</DrawerDescription>
          </DrawerHeader>
          <Separator />
          <Text size="ui" tone="muted">
            右侧抽屉适合承载详情预览、配置检查与辅助信息，不打断主画布心智模型。
          </Text>
          <DrawerFooter>
            <DrawerClose variant="primary">完成</DrawerClose>
          </DrawerFooter>
          <DrawerClose variant="icon" aria-label="关闭" />
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom">
        <DrawerTrigger>底部手势抽屉</DrawerTrigger>
        <DrawerBackdrop />
        <DrawerContent>
          <DrawerHandle />
          <DrawerHeader>
            <DrawerTitle>底部面板</DrawerTitle>
            <DrawerDescription>按住顶部药丸抓手向下拖拽即可关闭。</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose>关闭</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

function PrimitiveTooltipBasicDemo() {
  return (
    <div className={styles.row}>
      <Tooltip>
        <TooltipTrigger
          render={
            <button type="button" className={styles.plainBtn}>
              <Info size={14} />
              高对比反色提示
            </button>
          }
        />
        <TooltipContent>
          打开全局搜索
          <TooltipShortcut shortcut="Mod+K" />
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={
            <button type="button" className={styles.plainBtn}>
              浅底描边风格
            </button>
          }
        />
        <TooltipContent tone="surface">
          纯 CSS 渲染，零 WebGL 消耗
        </TooltipContent>
      </Tooltip>
    </div>
  );
}

function PrimitiveToastBasicDemo() {
  return (
    <div className={styles.row}>
      <button
        type="button"
        className={styles.plainBtn}
        onClick={() =>
          toast.success("构建通过", {
            description: "32 项体积门禁检查全部达标",
          })
        }
      >
        成功通知
      </button>
      <button
        type="button"
        className={styles.plainBtn}
        onClick={() =>
          toast.warning("已归档 3 条记录", {
            action: {
              label: "撤销",
              onAction: () => toast.info("已恢复记录"),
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
            loading: "正在生成类型声明…",
            success: "类型声明生成完毕",
            error: "生成失败",
          })
        }
      >
        Promise 追踪
      </button>
    </div>
  );
}

function PrimitiveAvatarBasicDemo() {
  return (
    <div className={styles.row}>
      <Avatar size="sm" fallback="LQ" />
      <Avatar size="md" fallback="CM" />
      <Avatar size="lg" shape="rounded" fallback="ZY" />
      <Avatar size="xl" fallback="LG" />
    </div>
  );
}

function PrimitiveSeparatorBasicDemo() {
  return (
    <div className={styles.panel}>
      <Text size="ui" weight="medium">
        双层原子架构
      </Text>
      <Separator />
      <div className={styles.row} style={{ justifyContent: "flex-start" }}>
        <Text size="caption" tone="muted">
          液态玻璃层
        </Text>
        <Separator orientation="vertical" />
        <Text size="caption" tone="muted">
          基础原子层
        </Text>
        <Separator orientation="vertical" />
        <Text size="caption" tone="muted">
          业务组件包
        </Text>
      </div>
    </div>
  );
}

function PrimitiveProgressBasicDemo() {
  return (
    <div className={styles.panel}>
      <Progress value={72} tone="brand">
        <ProgressLabel>构建上传进度</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>

      <Progress value={null} tone="success">
        <ProgressLabel>正在同步依赖（不确定扫描态）</ProgressLabel>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>

      <div className={styles.row} style={{ justifyContent: "flex-start" }}>
        <CircularProgress value={72} size={36} showValue />
        <CircularProgress value={42} size={28} tone="success" />
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </div>

      <div className={styles.skeletonRow}>
        <Skeleton shape="circle" width={36} height={36} />
        <div className={styles.skeletonLines}>
          <Skeleton shape="text" width="52%" />
          <Skeleton shape="text" width="84%" />
        </div>
      </div>
    </div>
  );
}

function PrimitiveTypographyBasicDemo() {
  return (
    <div className={styles.panel}>
      <Heading as="h3" size="title">
        克制的排版字阶
      </Heading>
      <Text size="sm" tone="muted">
        使用 <Code>tokens.scss</Code> 统一管理字号与高对比度中性灰。按{" "}
        <Kbd>⌘</Kbd> + <Kbd>K</Kbd> 可随时唤起全站文档搜索。
      </Text>
    </div>
  );
}

function PrimitiveTableBasicDemo() {
  return (
    <div className={styles.wideCol}>
      <Table compact>
        <TableHeader>
          <TableRow>
            <TableHead>层级</TableHead>
            <TableHead>渲染内核</TableHead>
            <TableHead>典型场景</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>液态玻璃层（15）</TableCell>
            <TableCell>单共享 WebGL2</TableCell>
            <TableCell>主按钮、导航、浮层、微距控件</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>基础原子层（11）</TableCell>
            <TableCell>纯 CSS Modules</TableCell>
            <TableCell>表单、弹窗、提示、表格、排版</TableCell>
          </TableRow>
        </TableBody>
        <TableCaption>双层原子严格隔离，零业务逻辑耦合。</TableCaption>
      </Table>
    </div>
  );
}

function PrimitiveButtonBasicDemo() {
  return (
    <div className={styles.row}>
      <Button>默认描边</Button>
      <Button
        variant="primary"
        icon={<Zap />}
        onClick={async () => {
          await delay(700);
          toast.success("异步保存完成");
        }}
      >
        主操作（异步）
      </Button>
      <Button variant="secondary" shape="pill">
        次级药丸
      </Button>
      <Button variant="destructive">删除</Button>
      <Button variant="ghost">幽灵按钮</Button>
    </div>
  );
}

function PrimitiveRadioBasicDemo() {
  const [appearance, setAppearance] = useState("auto");
  return (
    <div className={styles.panel}>
      <RadioGroup
        value={appearance}
        onValueChange={(v) => {
          if (v) setAppearance(v);
        }}
      >
        <RadioItem
          value="auto"
          label="跟随系统外观"
          description="日出浅色，日落自动切至深色模式"
        />
        <RadioItem value="light" label="始终浅色" />
        <RadioItem value="dark" label="始终深色" />
      </RadioGroup>
    </div>
  );
}

function PrimitiveSegmentedBasicDemo() {
  const [align, setAlign] = useState("center");
  return (
    <div className={styles.row}>
      <SegmentedControl
        value={align}
        onValueChange={setAlign}
        options={[
          { value: "left", label: "左对齐" },
          { value: "center", label: "居中" },
          { value: "right", label: "右对齐" },
        ]}
      />
      <SegmentedControl
        shape="pill"
        size="sm"
        defaultValue="day"
        options={[
          { value: "day", label: "日" },
          { value: "week", label: "周" },
          { value: "month", label: "月" },
        ]}
      />
    </div>
  );
}

function PrimitiveStepperBasicDemo() {
  const [count, setCount] = useState<number | null>(16);
  return (
    <div className={styles.row}>
      <Stepper value={count} onValueChange={setCount} min={0} max={100} />
      <Stepper variant="outside" defaultValue={8} min={0} max={32} />
      <Stepper variant="standalone" defaultValue={4} />
    </div>
  );
}

function PrimitiveGroupBoxBasicDemo() {
  const [autoSave, setAutoSave] = useState(true);
  const [density, setDensity] = useState("regular");
  return (
    <div className={styles.col}>
      <GroupBox title="编辑器外观" description="macOS 27 系统设置分组样式">
        <FormRow label="自动保存" description="每次编辑后自动同步本地快照">
          <GlassSwitch
            size="sm"
            checked={autoSave}
            onCheckedChange={setAutoSave}
          />
        </FormRow>
        <FormRow label="界面密度">
          <SegmentedControl
            size="sm"
            value={density}
            onValueChange={setDensity}
            options={[
              { value: "compact", label: "紧凑" },
              { value: "regular", label: "标准" },
            ]}
          />
        </FormRow>
        <FormRow label="缩进空格数">
          <Stepper size="sm" defaultValue={2} min={2} max={8} step={2} />
        </FormRow>
      </GroupBox>
    </div>
  );
}

function PrimitiveAlertBasicDemo() {
  return (
    <div className={styles.row}>
      <Alert>
        <AlertTrigger render={<Button variant="destructive">删除工作区</Button>} />
        <AlertBackdrop />
        <AlertContent>
          <AlertIcon tone="danger">
            <Trash2 />
          </AlertIcon>
          <AlertTitle>确定要删除此工作区？</AlertTitle>
          <AlertDescription>
            此操作不可撤销，关联的构建快照与配置将被永久移除。
          </AlertDescription>
          <AlertActions>
            <AlertAction
              variant="destructive"
              action={async () => {
                await delay(600);
                toast.success("已移除工作区");
              }}
            >
              永久删除
            </AlertAction>
            <AlertAction>取消</AlertAction>
          </AlertActions>
        </AlertContent>
      </Alert>

      <Alert>
        <AlertTrigger render={<Button>左右并排样式</Button>} />
        <AlertBackdrop />
        <AlertContent>
          <AlertTitle>保存当前更改？</AlertTitle>
          <AlertDescription>关闭前将保留你的所有未发布草稿。</AlertDescription>
          <AlertActions layout="row">
            <AlertAction>放弃</AlertAction>
            <AlertAction
              variant="primary"
              onClick={() => toast.success("草稿已保存")}
            >
              保存
            </AlertAction>
          </AlertActions>
        </AlertContent>
      </Alert>
    </div>
  );
}

function PrimitiveCardBasicDemo() {
  return (
    <div className={styles.cardGrid}>
      <Card
        title="LecDoc 云文档"
        description="团队知识库与多人实时协同文档"
        action={<Tag tone="success" size="sm">已内嵌</Tag>}
        interactive
        onClick={() => toast.info("打开 LecDoc 云文档")}
      >
        <Text tone="muted" size="sm">
          支持项目方案沉淀、学习路线与团队规范协作。
        </Text>
      </Card>
      <Card variant="elevated" padding="md">
        <CardContent>
          <Statistic
            label="本周考核进度"
            value="28.5"
            suffix="小时"
            trend="up"
            trendLabel="+14%"
            description="目标 38 小时 · 剩余 9.5 小时"
          >
            <Progress value={75}>
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
          </Statistic>
        </CardContent>
        <CardFooter>
          <Text tone="muted" size="sm">2026-W49</Text>
          <Button size="sm" variant="ghost">查看明细</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

const ENGINE_FILTERS = ["全部引擎", "Web", "Cocos", "Unity", "Godot"] as const;

function PrimitiveTagBasicDemo() {
  const [engine, setEngine] = useState<string>("全部引擎");
  const [tags, setTags] = useState(["全勤之星", "云函数", "官方文档"]);
  return (
    <div className={styles.col}>
      <TagGroup>
        <Tag tone="success">在岗 10 人</Tag>
        <Tag tone="brand">小游戏</Tag>
        <Tag tone="purple">SR 保底</Tag>
        <Tag tone="warning">待审批</Tag>
        <Tag tone="danger" variant="outline">高风险</Tag>
        <Tag tone="brand" variant="solid">当前应用</Tag>
      </TagGroup>
      <TagGroup>
        {ENGINE_FILTERS.map((item) => (
          <Tag
            key={item}
            selected={engine === item}
            onPress={() => setEngine(item)}
          >
            {item}
          </Tag>
        ))}
      </TagGroup>
      <TagGroup>
        {tags.map((item) => (
          <Tag
            key={item}
            tone="neutral"
            onRemove={() => setTags((prev) => prev.filter((t) => t !== item))}
          >
            {item}
          </Tag>
        ))}
        {tags.length < 3 && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setTags(["全勤之星", "云函数", "官方文档"])}
          >
            重置标签
          </Button>
        )}
      </TagGroup>
    </div>
  );
}

function PrimitiveCalloutBasicDemo() {
  const [showWarn, setShowWarn] = useState(true);
  return (
    <div className={styles.col}>
      <Callout tone="info" title="已接入单共享 WebGL2 光学引擎">
        内容区表单与提示条保持零 WebGL 渲染，确保低功耗与高可读性。
      </Callout>
      {showWarn ? (
        <Callout
          tone="warning"
          title="未检测到工作室周边 Wi-Fi 环境指纹"
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => toast.info("正在重新扫描环境信号…")}
            >
              重新扫描
            </Button>
          }
          onClose={() => setShowWarn(false)}
        >
          请确认已连接校园网并在工作室范围内再发起签到。
        </Callout>
      ) : (
        <Button size="sm" onClick={() => setShowWarn(true)}>
          重新显示告警横幅
        </Button>
      )}
      <Callout tone="danger" title="当前账号无权管理排班">
        仅工作室队长与管理员可修改值日生轮换表。
      </Callout>
    </div>
  );
}

function PrimitiveEmptyBasicDemo() {
  return (
    <div className={styles.col}>
      <Card padding="sm">
        <Empty
          size="sm"
          title="今日暂无排课或日程"
          description="可在日程课表页一键导入教务课表或手动新建待办。"
          action={
            <Button
              size="sm"
              variant="primary"
              onClick={() => toast.success("打开新建日程弹窗")}
            >
              <Plus size={14} />
              添加一条日程
            </Button>
          }
        />
      </Card>
    </div>
  );
}

const MEMBERS = [
  { id: "tangxin", name: "唐欣", meta: "@tangxin.llec · 2026 级" },
  { id: "lizijia", name: "李子佳", meta: "@lizijia.lzj123 · 2026 级" },
  { id: "linjiazheng", name: "林佳政", meta: "@linjiazheng.theo · 2025 级" },
  { id: "zhaoyikang", name: "赵亦康", meta: "@zhaoyikang.patri · 2025 级" },
  { id: "wangshuo", name: "王硕", meta: "@wangshuo.cddy · 2025 级" },
];

function PrimitiveComboboxBasicDemo() {
  const [selected, setSelected] = useState<string | null>("tangxin");
  return (
    <div className={styles.col} style={{ maxWidth: 320 }}>
      <Combobox
        value={selected}
        onValueChange={(next) => setSelected(next)}
      >
        <ComboboxControl>
          <ComboboxInput placeholder="搜索成员姓名或 Handle…" />
          <ComboboxClear />
          <ComboboxTrigger />
        </ComboboxControl>
        <ComboboxContent>
          <ComboboxList>
            {MEMBERS.map((m) => (
              <ComboboxItem key={m.id} value={m.id} label={m.name}>
                <Avatar size="sm" fallback={m.name.slice(0, 1)} />
                <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                  <ComboboxItemText>{m.name}</ComboboxItemText>
                  <span style={{ fontSize: 11, opacity: 0.6 }}>{m.meta}</span>
                </div>
                <ComboboxItemIndicator />
              </ComboboxItem>
            ))}
          </ComboboxList>
          <ComboboxEmpty>没有匹配的工作室成员</ComboboxEmpty>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

function PrimitiveStatisticBasicDemo() {
  const [coins, setCoins] = useState(97);
  const delta = coins - 85;
  return (
    <div className={styles.col}>
      <div className={styles.cardGrid}>
        <Card padding="md">
          <Statistic
            label={
              <>
                <Trophy size={14} /> 可用乐币
              </>
            }
            value={coins}
            suffix="分"
            trend={delta > 0 ? "up" : delta < 0 ? "down" : "flat"}
            trendLabel={delta >= 0 ? `+${delta}` : `${delta}`}
            description="点击下方按钮感受数值平滑滚动"
            size="lg"
          />
        </Card>
        <Card padding="md">
          <Statistic
            label="本周专注时长"
            value="09:19:42"
            trend="up"
            trendLabel="排名 #1"
            description="目标 38 小时 0 分"
          />
        </Card>
      </div>
      <div className={styles.row}>
        <Button size="sm" onClick={() => setCoins((c) => c + 12)}>
          +12 乐币
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCoins((c) => Math.max(0, c - 18))}>
          -18 乐币
        </Button>
      </div>
    </div>
  );
}

function PrimitiveStatisticGlassDemo() {
  return (
    <div className={styles.cardGrid}>
      <GlassCard live className={styles.demoCard}>
        <Statistic
          label={
            <>
              <Trophy size={14} /> 可用乐币
            </>
          }
          value="97"
          suffix="分"
          trend="up"
          trendLabel="+12"
          description="本周累计获取 24 · 已消费 0"
          size="lg"
        />
      </GlassCard>
      <GlassCard live className={styles.demoCard}>
        <Statistic
          label="本周专注时长"
          value="09:19:42"
          trend="up"
          trendLabel="排名 #1"
          description="目标 38 小时 0 分"
        />
      </GlassCard>
    </div>
  );
}

function PrimitivePaginationBasicDemo() {
  const [page, setPage] = useState(3);
  return (
    <div className={styles.col} style={{ alignItems: "center" }}>
      <Pagination
        page={page}
        total={120}
        pageSize={10}
        onPageChange={(next) => setPage(next)}
      />
      <Text tone="muted" size="sm">
        当前第 {page} 页 / 共 12 页（总计 120 条记录）
      </Text>
    </div>
  );
}

const MENTION_MEMBERS: MentionOption[] = [
  { id: "tangxin", name: "唐欣", self: true, description: "@tangxin.llec · 2026 级", roleLabel: "前端", keywords: ["tx", "tangxin"] },
  { id: "lizijia", name: "李子佳", description: "@lizijia.lzj123 · 2026 级", roleLabel: "全栈", keywords: ["lzj", "lizijia"] },
  { id: "linjiazheng", name: "林佳政", description: "@linjiazheng.theo · 2025 级", roleLabel: "工坊作者", keywords: ["ljz", "theo"] },
  { id: "wangshuo", name: "王硕", description: "@wangshuo.cddy · 2025 级", roleLabel: "队长", keywords: ["ws", "cddy"] },
  { id: "zhaoyikang", name: "赵亦康", description: "@zhaoyikang.patri · 2025 级", roleLabel: "客户端", keywords: ["zyk", "patri"] },
];

const MENTION_APPS: MentionOption[] = [
  { id: "orbit", name: "Orbit 伴程", description: "工作室桌面工作台", roleLabel: "桌面端", tone: "success" },
  { id: "lecdoc", name: "LecDoc 云文档", description: "团队知识库与实时协同", roleLabel: "应用", tone: "success" },
  { id: "lecoj", name: "LecOJ 在线判题", description: "算法题库与竞赛平台", roleLabel: "应用", tone: "warning" },
  { id: "lec-ui", name: "@lec-space/ui", description: "Liquid Glass 统一组件库", roleLabel: "组件库", tone: "brand" },
];

const MENTION_GROUP_DEMO: MentionGroupItem[] = [
  { id: "tangxin", name: "唐欣", self: true },
  { id: "linjiazheng", name: "林佳政" },
  { id: "wangshuo", name: "王硕" },
  { id: "lizijia", name: "李子佳" },
  { id: "zhaoyikang", name: "赵亦康" },
  { id: "liangzhaokai", name: "梁朝凯" },
];

function PrimitiveMentionInputDemo() {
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
    " 你好，请帮忙验收 ",
    {
      type: "app",
      value: "orbit",
      label: "Orbit 伴程",
      data: { name: "Orbit 伴程", tone: "success", prefix: "#" },
    },
    " 新版本，键入 @ 或 # 试试：",
  ]);

  return (
    <div className={styles.col} style={{ width: "100%", maxWidth: 480 }}>
      <MentionInput
        value={val}
        onValueChange={(next) => setVal(next)}
        menuController={menuController}
        placeholder="输入内容，键入 @ 提及成员，键入 # 引用应用…"
        triggers={[
          {
            char: "@",
            type: "mention",
            heading: "提及工作室成员",
            options: MENTION_MEMBERS,
            tone: "accent",
          },
          {
            char: "#",
            type: "app",
            heading: "引用产品与组件",
            options: MENTION_APPS,
            tone: "success",
          },
        ]}
        onSubmit={(submitted) => {
          toast.success(`已提交：${toText(submitted)}`);
        }}
      />
      <div className={styles.row} style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
        <div className={styles.row}>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => void menuController.open({ trigger: "@" })}
          >
            唤起 @ 成员
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => void menuController.open({ trigger: "#" })}
          >
            唤起 # 应用
          </Button>
        </div>
        <Text tone="muted" size="sm">
          退格键可先选中再原子删除胶囊
        </Text>
      </div>
      <div
        style={{
          padding: "8px 10px",
          borderRadius: 8,
          background: "var(--lg-well)",
          fontSize: 12,
          fontFamily: "var(--lg-font-mono)",
          color: "var(--lg-fg-muted)",
          wordBreak: "break-all",
        }}
      >
        {toText(val) || "（空内容）"}
      </div>
    </div>
  );
}

function PrimitiveMentionPillsDemo() {
  const [expanded, setExpanded] = useState(false);
  const [reviewers, setReviewers] = useState(["林佳政", "唐欣", "王硕"]);

  return (
    <div className={styles.col}>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.85, color: "var(--lg-fg)" }}>
        <Mention
          name="唐欣"
          self
          onClick={() => toast.info("点击了自己的提及胶囊")}
        />{" "}
        <Mention
          name="林佳政"
          onClick={() => toast.info("打开 林佳政 的工作室名片")}
        />{" "}
        你好，今晚 8 点前同步一下{" "}
        <Mention
          name="Orbit 伴程"
          prefix="#"
          tone="brand"
          onClick={() => toast.info("打开 #Orbit 伴程")}
        />{" "}
        的验收清单。
      </p>

      <MentionGroup
        items={MENTION_GROUP_DEMO}
        maxVisible={expanded ? undefined : 4}
        onSelect={(item) => toast.info(`查看 ${item.name}`)}
        onOverflowClick={() => setExpanded(true)}
      />

      <div className={styles.row} style={{ flexWrap: "wrap" }}>
        {reviewers.map((name) => (
          <Mention
            key={name}
            name={name}
            size="sm"
            onRemove={() =>
              setReviewers((prev) => prev.filter((item) => item !== name))
            }
          />
        ))}
        {reviewers.length < 3 && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setReviewers(["林佳政", "唐欣", "王硕"])}
          >
            恢复审阅人
          </Button>
        )}
      </div>
    </div>
  );
}

export const PRIMITIVE_DEMOS: Record<string, DemoEntry> = {
  "primitive-input-basic": {
    Component: PrimitiveInputBasicDemo,
    source: `import { useState } from "react";
import {
  Input,
  InputAddon,
  InputClear,
  InputGroup,
  Textarea,
} from "@lec-space/ui/input";

export function Example() {
  const [slug, setSlug] = useState("lec-ui");
  return (
    <>
      <InputGroup>
        <InputAddon>@lec-space/</InputAddon>
        <Input value={slug} onValueChange={setSlug} />
        <InputClear />
      </InputGroup>
      <Textarea autoResize placeholder="输入多行说明…" />
    </>
  );
}`,
  },
  "primitive-field-basic": {
    Component: PrimitiveFieldBasicDemo,
    source: `import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@lec-space/ui/field";
import { Input } from "@lec-space/ui/input";

export function Example({ invalid }: { invalid: boolean }) {
  return (
    <Field invalid={invalid}>
      <FieldLabel required>接收邮箱</FieldLabel>
      <Input invalid={invalid} placeholder="name@company.com" />
      {invalid ? (
        <FieldError>请输入合法邮箱地址</FieldError>
      ) : (
        <FieldDescription>用于接收构建与发布通知。</FieldDescription>
      )}
    </Field>
  );
}`,
  },
  "primitive-dialog-basic": {
    Component: PrimitiveDialogBasicDemo,
    source: `import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@lec-space/ui/dialog";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger>打开模态对话框</DialogTrigger>
      <DialogBackdrop />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>发布组件库快照</DialogTitle>
          <DialogDescription>支持异步关闭确认。</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose variant="ghost">取消</DialogClose>
          <DialogClose variant="primary" action={() => submitRelease()}>
            确认发布
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
  },
  "primitive-drawer-basic": {
    Component: PrimitiveDrawerBasicDemo,
    source: `import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@lec-space/ui/drawer";

export function Example() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger>底部手势抽屉</DrawerTrigger>
      <DrawerBackdrop />
      <DrawerContent>
        <DrawerHandle />
        <DrawerHeader>
          <DrawerTitle>底部面板</DrawerTitle>
        </DrawerHeader>
        <DrawerClose>关闭</DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}`,
  },
  "primitive-tooltip-basic": {
    Component: PrimitiveTooltipBasicDemo,
    source: `import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "@lec-space/ui/tooltip";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger>悬浮查看</TooltipTrigger>
      <TooltipContent>
        打开全局搜索 <TooltipShortcut shortcut="Mod+K" />
      </TooltipContent>
    </Tooltip>
  );
}`,
  },
  "primitive-toast-basic": {
    Component: PrimitiveToastBasicDemo,
    source: `import { toast, ToastRegion } from "@lec-space/ui/toast";

// 应用根节点挂载一次 <ToastRegion />
export function Example() {
  return (
    <button
      onClick={() =>
        toast.success("构建通过", {
          description: "32 项体积门禁检查全部达标",
        })
      }
    >
      触发通知
    </button>
  );
}`,
  },
  "primitive-avatar-basic": {
    Component: PrimitiveAvatarBasicDemo,
    source: `import { Avatar } from "@lec-space/ui/avatar";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Avatar size="sm" fallback="LQ" />
      <Avatar size="md" fallback="CM" />
      <Avatar size="lg" shape="rounded" fallback="ZY" />
    </div>
  );
}`,
  },
  "primitive-separator-basic": {
    Component: PrimitiveSeparatorBasicDemo,
    source: `import { Separator } from "@lec-space/ui/separator";

export function Example() {
  return (
    <>
      <Separator />
      <Separator orientation="vertical" />
    </>
  );
}`,
  },
  "primitive-progress-basic": {
    Component: PrimitiveProgressBasicDemo,
    source: `import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  Skeleton,
  Spinner,
} from "@lec-space/ui/progress";

export function Example() {
  return (
    <>
      <Progress value={72} tone="brand">
        <ProgressLabel>构建上传进度</ProgressLabel>
        <ProgressValue />
        <ProgressTrack><ProgressIndicator /></ProgressTrack>
      </Progress>
      <Spinner size="md" />
      <Skeleton shape="text" width="80%" />
    </>
  );
}`,
  },
  "primitive-typography-basic": {
    Component: PrimitiveTypographyBasicDemo,
    source: `import { Code, Heading, Kbd, Text } from "@lec-space/ui/typography";

export function Example() {
  return (
    <>
      <Heading as="h3" size="title">克制的排版字阶</Heading>
      <Text size="sm" tone="muted">
        使用 <Code>tokens.scss</Code> 管理字阶，按 <Kbd>⌘</Kbd> + <Kbd>K</Kbd> 检索。
      </Text>
    </>
  );
}`,
  },
  "primitive-table-basic": {
    Component: PrimitiveTableBasicDemo,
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
    <Table compact>
      <TableHeader>
        <TableRow>
          <TableHead>层级</TableHead>
          <TableHead>渲染内核</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>液态玻璃层</TableCell>
          <TableCell>单共享 WebGL2</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,
  },
  "primitive-button-basic": {
    Component: PrimitiveButtonBasicDemo,
    source: `import { Button } from "@lec-space/ui/plain-button";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <Button>默认描边</Button>
      <Button variant="primary" onClick={() => saveAsync()}>主操作</Button>
      <Button variant="secondary" shape="pill">次级药丸</Button>
      <Button variant="destructive">删除</Button>
    </div>
  );
}`,
  },
  "primitive-radio-basic": {
    Component: PrimitiveRadioBasicDemo,
    source: `import { RadioGroup, RadioItem } from "@lec-space/ui/radio";

export function Example() {
  return (
    <RadioGroup defaultValue="auto">
      <RadioItem value="auto" label="跟随系统外观" />
      <RadioItem value="light" label="始终浅色" />
      <RadioItem value="dark" label="始终深色" />
    </RadioGroup>
  );
}`,
  },
  "primitive-segmented-basic": {
    Component: PrimitiveSegmentedBasicDemo,
    source: `import { SegmentedControl } from "@lec-space/ui/segmented-control";

export function Example() {
  return (
    <SegmentedControl
      defaultValue="center"
      options={[
        { value: "left", label: "左对齐" },
        { value: "center", label: "居中" },
        { value: "right", label: "右对齐" },
      ]}
    />
  );
}`,
  },
  "primitive-stepper-basic": {
    Component: PrimitiveStepperBasicDemo,
    source: `import { Stepper } from "@lec-space/ui/stepper";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Stepper defaultValue={16} min={0} max={100} />
      <Stepper variant="outside" defaultValue={8} />
      <Stepper variant="standalone" defaultValue={4} />
    </div>
  );
}`,
  },
  "primitive-group-box-basic": {
    Component: PrimitiveGroupBoxBasicDemo,
    source: `import { FormRow, GroupBox } from "@lec-space/ui/group-box";
import { GlassSwitch } from "@lec-space/ui/switch";
import { Stepper } from "@lec-space/ui/stepper";

export function Example() {
  return (
    <GroupBox title="编辑器外观">
      <FormRow label="自动保存" description="编辑后自动同步本地快照">
        <GlassSwitch size="sm" defaultChecked />
      </FormRow>
      <FormRow label="缩进空格数">
        <Stepper size="sm" defaultValue={2} min={2} max={8} step={2} />
      </FormRow>
    </GroupBox>
  );
}`,
  },
  "primitive-alert-basic": {
    Component: PrimitiveAlertBasicDemo,
    source: `import {
  Alert,
  AlertAction,
  AlertActions,
  AlertBackdrop,
  AlertContent,
  AlertDescription,
  AlertTitle,
  AlertTrigger,
} from "@lec-space/ui/alert";
import { Button } from "@lec-space/ui/plain-button";

export function Example() {
  return (
    <Alert>
      <AlertTrigger render={<Button variant="destructive">删除工作区</Button>} />
      <AlertBackdrop />
      <AlertContent>
        <AlertTitle>确定要删除此工作区？</AlertTitle>
        <AlertDescription>此操作不可撤销。</AlertDescription>
        <AlertActions>
          <AlertAction variant="destructive" action={() => deleteWorkspace()}>
            永久删除
          </AlertAction>
          <AlertAction>取消</AlertAction>
        </AlertActions>
      </AlertContent>
    </Alert>
  );
}`,
  },
  "primitive-card-basic": {
    Component: PrimitiveCardBasicDemo,
    source: `import { Card } from "@lec-space/ui/plain-card";
import { Tag } from "@lec-space/ui/tag";

export function Example() {
  return (
    <Card
      title="LecDoc 云文档"
      description="团队知识库与多人实时协同文档"
      action={<Tag tone="success" size="sm">已内嵌</Tag>}
      interactive
    >
      支持项目方案沉淀、学习路线与团队规范协作。
    </Card>
  );
}`,
  },
  "primitive-tag-basic": {
    Component: PrimitiveTagBasicDemo,
    source: `import { useState } from "react";
import { Tag, TagGroup } from "@lec-space/ui/tag";

export function Example() {
  const [engine, setEngine] = useState("全部引擎");
  return (
    <TagGroup>
      <Tag tone="success">在岗 10 人</Tag>
      <Tag tone="brand" selected={engine === "Web"} onPress={() => setEngine("Web")}>
        Web
      </Tag>
    </TagGroup>
  );
}`,
  },
  "primitive-callout-basic": {
    Component: PrimitiveCalloutBasicDemo,
    source: `import { Callout } from "@lec-space/ui/callout";
import { Button } from "@lec-space/ui/plain-button";

export function Example() {
  return (
    <Callout
      tone="warning"
      title="未检测到工作室周边 Wi-Fi 环境指纹"
      action={<Button size="sm">重新扫描</Button>}
    >
      请确认已连接校园网并在工作室范围内再发起签到。
    </Callout>
  );
}`,
  },
  "primitive-empty-basic": {
    Component: PrimitiveEmptyBasicDemo,
    source: `import { Empty } from "@lec-space/ui/empty";
import { Button } from "@lec-space/ui/plain-button";

export function Example() {
  return (
    <Empty
      size="sm"
      title="今日暂无排课或日程"
      description="可在日程课表页一键导入教务课表或手动新建待办。"
      action={<Button size="sm" variant="primary">添加一条日程</Button>}
    />
  );
}`,
  },
  "primitive-combobox-basic": {
    Component: PrimitiveComboboxBasicDemo,
    source: `import {
  Combobox,
  ComboboxClear,
  ComboboxContent,
  ComboboxControl,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxList,
  ComboboxTrigger,
} from "@lec-space/ui/combobox";

export function Example() {
  return (
    <Combobox defaultValue="tangxin">
      <ComboboxControl>
        <ComboboxInput placeholder="搜索成员姓名…" />
        <ComboboxClear />
        <ComboboxTrigger />
      </ComboboxControl>
      <ComboboxContent>
        <ComboboxList>
          <ComboboxItem value="tangxin" label="唐欣">
            <ComboboxItemText>唐欣</ComboboxItemText>
            <ComboboxItemIndicator />
          </ComboboxItem>
        </ComboboxList>
        <ComboboxEmpty>没有匹配的工作室成员</ComboboxEmpty>
      </ComboboxContent>
    </Combobox>
  );
}`,
  },
  "primitive-statistic-basic": {
    Component: PrimitiveStatisticBasicDemo,
    source: `import { Statistic } from "@lec-space/ui/statistic";

export function Example() {
  return (
    <Statistic
      label="可用乐币"
      value="97"
      suffix="分"
      trend="up"
      trendLabel="+12"
      description="本周累计获取 24 · 已消费 0"
    />
  );
}`,
  },
  "primitive-statistic-glass": {
    Component: PrimitiveStatisticGlassDemo,
    source: `import { GlassCard } from "@lec-space/ui/card";
import { Statistic } from "@lec-space/ui/statistic";

export function Example() {
  return (
    <GlassCard style={{ padding: 20 }}>
      <Statistic
        label="可用乐币"
        value="97"
        suffix="分"
        trend="up"
        trendLabel="+12"
        description="本周累计获取 24 · 已消费 0"
        size="lg"
      />
    </GlassCard>
  );
}`,
  },
  "primitive-pagination-basic": {
    Component: PrimitivePaginationBasicDemo,
    source: `import { useState } from "react";
import { Pagination } from "@lec-space/ui/pagination";

export function Example() {
  const [page, setPage] = useState(3);
  return <Pagination page={page} total={120} pageSize={10} onPageChange={setPage} />;
}`,
  },
  "primitive-mention-input": {
    Component: PrimitiveMentionInputDemo,
    source: `import { useState } from "react";
import { MentionInput, toText, type TokenInputValue } from "@lec-space/ui/mention";

const MEMBERS = [
  { id: "tangxin", name: "唐欣", description: "@tangxin.llec", roleLabel: "前端" },
  { id: "linjiazheng", name: "林佳政", description: "@linjiazheng.theo", roleLabel: "作者" },
  { id: "wangshuo", name: "王硕", description: "@wangshuo.cddy", roleLabel: "队长" },
];

export function Example() {
  const [value, setValue] = useState<TokenInputValue>([]);
  return (
    <MentionInput
      value={value}
      onValueChange={(next) => setValue(next)}
      options={MEMBERS}
      placeholder="输入内容，键入 @ 提及成员…"
      onSubmit={(submitted) => console.log(toText(submitted))}
    />
  );
}`,
  },
  "primitive-mention-pills": {
    Component: PrimitiveMentionPillsDemo,
    source: `import { Mention, MentionGroup } from "@lec-space/ui/mention";

export function Example() {
  return (
    <>
      <Mention name="林佳政" roleLabel="负责人" onClick={() => {}} />
      <MentionGroup
        maxVisible={4}
        items={[
          { id: "1", name: "林佳政", roleLabel: "作者" },
          { id: "2", name: "唐欣", tone: "success" },
          { id: "3", name: "王硕", tone: "warning" },
          { id: "4", name: "李子佳" },
          { id: "5", name: "赵亦康", tone: "neutral" },
        ]}
      />
    </>
  );
}`,
  },
};
