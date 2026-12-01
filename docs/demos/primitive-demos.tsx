import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Bookmark,
  ClipboardPaste,
  Copy,
  Download,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Globe,
  HelpCircle,
  Home,
  Info,
  Italic,
  Layers,
  MoreHorizontal,
  Palette,
  Pencil,
  Plus,
  Redo2,
  Save,
  Search,
  Settings,
  Share2,
  Sparkles,
  Trash2,
  Trophy,
  Underline,
  Undo2,
  VolumeX,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { GlassCard } from "../../src/glass/card";
import { GlassSwitch } from "../../src/glass/switch";
import * as UiIcons from "../../src/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Disclosure,
  DisclosureContent,
  DisclosureTrigger,
} from "../../src/primitives/accordion";
import {
  ActionSheet,
  ActionSheetAction,
  ActionSheetCancel,
  ActionSheetContent,
  ActionSheetDescription,
  ActionSheetGroup,
  ActionSheetHeader,
  ActionSheetTitle,
  ActionSheetTrigger,
} from "../../src/primitives/action-sheet";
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
import { Avatar, AvatarGroup } from "../../src/primitives/avatar";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../src/primitives/breadcrumb";
import {
  Button,
  ButtonGroup,
  CloseButton,
  IconButton,
} from "../../src/primitives/button";
import { Calendar, type CalendarValue } from "../../src/primitives/calendar";
import { Callout } from "../../src/primitives/callout";
import {
  Card,
  CardContent,
  CardFooter,
} from "../../src/primitives/card";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "../../src/primitives/carousel";
import { ColorWell } from "../../src/primitives/color-picker";
import { Collapse } from "../../src/primitives/collapse";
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
  Command,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPalette,
  CommandSeparator,
} from "../../src/primitives/command-palette";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "../../src/primitives/context-menu";
import { CopyButton } from "../../src/primitives/copy-button";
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
  FloatingPanel,
} from "../../src/primitives/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "../../src/primitives/dropdown-menu";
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
import { ActivityRings, Gauge } from "../../src/primitives/gauge";
import { FormRow, GroupBox } from "../../src/primitives/group-box";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../../src/primitives/hover-card";
import { Image, ImageCropper } from "../../src/primitives/image";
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
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarTrigger,
} from "../../src/primitives/menubar";
import { OTPInput } from "../../src/primitives/otp-input";
import { Pagination } from "../../src/primitives/pagination";
import {
  CircularProgress,
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  Spinner,
} from "../../src/primitives/progress";
import { RadioGroup, RadioItem } from "../../src/primitives/radio";
import { Rating } from "../../src/primitives/rating";
import { ScrollArea } from "../../src/primitives/scroll-area";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import { Separator } from "../../src/primitives/separator";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Tip,
} from "../../src/primitives/popover";
import { Skeleton, SkeletonGroup } from "../../src/primitives/skeleton";
import { Slider } from "../../src/primitives/slider";
import { SplitHandle, SplitPane, SplitView } from "../../src/primitives/split-view";
import { Statistic } from "../../src/primitives/statistic";
import { Stepper } from "../../src/primitives/stepper";
import { Step, Steps } from "../../src/primitives/steps";
import { Switch } from "../../src/primitives/switch";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../src/primitives/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../src/primitives/tabs";
import { Tag, TagGroup } from "../../src/primitives/tag";
import { TagsInput } from "../../src/primitives/tags-input";
import { TimeInput } from "../../src/primitives/time-input";
import { toast } from "../../src/primitives/toast";
import { Toggle, ToggleGroup } from "../../src/primitives/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from "../../src/primitives/tooltip";
import { Tree, TreeItem } from "../../src/primitives/tree";
import { Code, Heading, Kbd, Text } from "../../src/primitives/typography";
import { useUndo } from "../../src/primitives/undo";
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
  const [findText, setFindText] = useState("Liquid Glass");
  return (
    <div className={styles.row}>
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
            <Input defaultValue="0.6.0-beta.1" />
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

      <FloatingPanel>
        <DialogTrigger>非模态查找条（不锁页面）</DialogTrigger>
        <DialogContent size="sm" placement="bottom-end" edgeOffset={24}>
          <DialogHeader>
            <DialogTitle>页内查找与替换</DialogTitle>
            <DialogDescription>
              非模态浮动面板：打开期间仍可自由滚动与点击页面正文，按 Esc 关闭。
            </DialogDescription>
          </DialogHeader>
          <Input
            size="sm"
            value={findText}
            onValueChange={setFindText}
            placeholder="输入查找关键词…"
            aria-label="查找关键词"
          />
          <DialogFooter>
            <DialogClose render={<Button size="sm" variant="ghost">关闭</Button>} />
            <Button
              size="sm"
              variant="primary"
              onClick={() => toast.info(`已定位「${findText || "空"}」`)}
            >
              查找下一个
            </Button>
          </DialogFooter>
          <DialogClose variant="icon" aria-label="关闭浮动查找条" />
        </DialogContent>
      </FloatingPanel>
    </div>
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
    <div style={{ display: "grid", gap: 16, justifyItems: "center" }}>
      <div className={styles.row}>
        <Avatar size="sm" fallback="LQ" />
        <Avatar size="md" fallback="CM" />
        <Avatar size="lg" shape="rounded" fallback="ZY" />
        <Avatar size="xl" fallback="LG" />
      </div>

      <div className={styles.row}>
        <AvatarGroup size="md" max={4}>
          <Avatar fallback="AL" />
          <Avatar fallback="BM" />
          <Avatar fallback="CK" />
          <Avatar fallback="DW" />
          <Avatar fallback="EN" />
          <Avatar fallback="FX" />
        </AvatarGroup>
        <AvatarGroup size="sm" max={3} total={12} shape="rounded">
          <Avatar fallback="林" />
          <Avatar fallback="陈" />
          <Avatar fallback="周" />
        </AvatarGroup>
      </div>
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
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [align, setAlign] = useState<"left" | "center" | "right">("left");

  return (
    <div style={{ display: "grid", gap: 14, justifyItems: "center" }}>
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

      <div className={styles.row}>
        <ButtonGroup aria-label="文本样式">
          <IconButton
            variant="default"
            size="sm"
            active={bold}
            aria-label="加粗"
            onClick={() => setBold((v) => !v)}
          >
            <Bold />
          </IconButton>
          <IconButton
            variant="default"
            size="sm"
            active={italic}
            aria-label="斜体"
            onClick={() => setItalic((v) => !v)}
          >
            <Italic />
          </IconButton>
          <IconButton
            variant="default"
            size="sm"
            active={underline}
            aria-label="下划线"
            onClick={() => setUnderline((v) => !v)}
          >
            <Underline />
          </IconButton>
        </ButtonGroup>

        <ButtonGroup aria-label="对齐方式">
          <IconButton
            variant="default"
            size="sm"
            active={align === "left"}
            aria-label="左对齐"
            onClick={() => setAlign("left")}
          >
            <AlignLeft />
          </IconButton>
          <IconButton
            variant="default"
            size="sm"
            active={align === "center"}
            aria-label="居中对齐"
            onClick={() => setAlign("center")}
          >
            <AlignCenter />
          </IconButton>
          <IconButton
            variant="default"
            size="sm"
            active={align === "right"}
            aria-label="右对齐"
            onClick={() => setAlign("right")}
          >
            <AlignRight />
          </IconButton>
        </ButtonGroup>

        <ButtonGroup aria-label="历史操作">
          <Button size="sm">撤销</Button>
          <Button size="sm">重做</Button>
        </ButtonGroup>

        <CloseButton
          size="sm"
          onClick={() => toast.info("已点击 CloseButton")}
        />
      </div>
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
        仅项目负责人与管理员可修改值日生轮换表。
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
  { id: "suwanqing", name: "苏晚晴", meta: "@su.wanqing · 2026 级" },
  { id: "guqingyan", name: "顾清晏", meta: "@gu.qy · 2026 级" },
  { id: "chenmingyuan", name: "陈明远", meta: "@chen.my · 2025 级" },
  { id: "xuzhiwei", name: "许知微", meta: "@xu.zw · 2025 级" },
  { id: "zhouxubai", name: "周叙白", meta: "@zhou.xb · 2025 级" },
];

function PrimitiveComboboxBasicDemo() {
  const [selected, setSelected] = useState<string | null>("suwanqing");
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
  { id: "suwanqing", name: "苏晚晴", self: true, description: "@su.wanqing · 2026 级", roleLabel: "前端", keywords: ["swq", "suwanqing"] },
  { id: "guqingyan", name: "顾清晏", description: "@gu.qy · 2026 级", roleLabel: "全栈", keywords: ["gqy", "guqingyan"] },
  { id: "chenmingyuan", name: "陈明远", description: "@chen.my · 2025 级", roleLabel: "工坊作者", keywords: ["cmy", "chen"] },
  { id: "zhouxubai", name: "周叙白", description: "@zhou.xb · 2025 级", roleLabel: "队长", keywords: ["zxb", "zhou"] },
  { id: "xuzhiwei", name: "许知微", description: "@xu.zw · 2025 级", roleLabel: "客户端", keywords: ["xzw", "xu"] },
];

const MENTION_APPS: MentionOption[] = [
  { id: "orbit", name: "Orbit 伴程", description: "工作室桌面工作台", roleLabel: "桌面端", tone: "success" },
  { id: "lecdoc", name: "LecDoc 云文档", description: "团队知识库与实时协同", roleLabel: "应用", tone: "success" },
  { id: "lecoj", name: "LecOJ 在线判题", description: "算法题库与竞赛平台", roleLabel: "应用", tone: "warning" },
  { id: "lec-ui", name: "@lec-space/ui", description: "Liquid Glass 统一组件库", roleLabel: "组件库", tone: "brand" },
];

const MENTION_GROUP_DEMO: MentionGroupItem[] = [
  { id: "suwanqing", name: "苏晚晴", self: true },
  { id: "chenmingyuan", name: "陈明远" },
  { id: "zhouxubai", name: "周叙白" },
  { id: "guqingyan", name: "顾清晏" },
  { id: "xuzhiwei", name: "许知微" },
  { id: "liangzhaokai", name: "梁朝凯" },
];

function PrimitiveMentionInputDemo() {
  const [menuController] = useState(createTriggerMenuController);
  const [val, setVal] = useState<TokenInputValue>([
    {
      type: "mention",
      value: "suwanqing",
      label: "苏晚晴",
      data: { name: "苏晚晴", self: true, tone: "accent", prefix: "" },
    },
    " ",
    {
      type: "mention",
      value: "chenmingyuan",
      label: "陈明远",
      data: { name: "陈明远", tone: "accent", prefix: "" },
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
  const [reviewers, setReviewers] = useState(["陈明远", "苏晚晴", "周叙白"]);

  return (
    <div className={styles.col}>
      <p style={{ margin: 0, fontSize: 15, lineHeight: 1.85, color: "var(--lg-fg)" }}>
        <Mention
          name="苏晚晴"
          self
          onClick={() => toast.info("点击了自己的提及胶囊")}
        />{" "}
        <Mention
          name="陈明远"
          onClick={() => toast.info("打开 陈明远 的成员名片")}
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
            onClick={() => setReviewers(["陈明远", "苏晚晴", "周叙白"])}
          >
            恢复审阅人
          </Button>
        )}
      </div>
    </div>
  );
}

function PrimitiveSkeletonDemo() {
  const [loading, setLoading] = useState(true);
  return (
    <div className={styles.panel} style={{ maxWidth: 460 }}>
      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <Text size="sm" tone="muted">
          切换加载占位与真实内容（自动声明 aria-busy）
        </Text>
        <Button size="sm" variant="secondary" onClick={() => setLoading((v) => !v)}>
          {loading ? "展示已加载内容" : "重新模拟加载"}
        </Button>
      </div>
      <Card>
        <CardContent>
          <SkeletonGroup
            loading={loading}
            label="正在加载文档摘要"
            fallback={
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Skeleton variant="circle" width={40} height={40} />
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                    <Skeleton variant="text" width="42%" height={14} />
                    <Skeleton variant="text" width="28%" height={12} />
                  </div>
                </div>
                <Skeleton variant="text" lines={3} />
                <Skeleton variant="rect" height={88} />
              </div>
            }
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar size="md" fallback="陈" />
                <div>
                  <Text weight="medium">macOS 桌面设计规范 2.0</Text>
                  <Text size="caption" tone="muted">
                    刚刚更新 · 3 位协作者
                  </Text>
                </div>
              </div>
              <Text size="sm" tone="muted">
                严格对标 Apple HIG 加载模式：优先呈现结构化占位轮廓，避免长时间白屏和加载完成后的剧烈布局跳动。
              </Text>
              <div
                style={{
                  height: 88,
                  borderRadius: 12,
                  background:
                    "linear-gradient(135deg, color-mix(in srgb, var(--lg-brand) 16%, var(--lg-muted)), var(--lg-muted))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--lg-fg-muted)",
                  fontSize: 13,
                }}
              >
                预览封面已加载完成
              </div>
            </div>
          </SkeletonGroup>
        </CardContent>
      </Card>
    </div>
  );
}

function PrimitiveAccordionDemo() {
  return (
    <div className={styles.panel} style={{ maxWidth: 500 }}>
      <Accordion defaultValue={["appearance"]} variant="bordered">
        <AccordionItem value="appearance">
          <AccordionTrigger meta="跟随系统">外观与深色模式</AccordionTrigger>
          <AccordionContent>
            默认跟随操作系统外观设置，支持浅色、深色与 Display P3 广色域渐进增强，并自动响应降低透明度与增强对比度。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="shortcuts">
          <AccordionTrigger meta="已启用 12 组">键盘与全局快捷键</AccordionTrigger>
          <AccordionContent>
            使用 <Kbd>⌘K</Kbd> 呼出全局命令面板，<Kbd>⌘Z</Kbd> 撤销最近操作，<Kbd>Esc</Kbd> 安全退出浮层并将焦点回还至触发器。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="privacy">
          <AccordionTrigger meta="仅本机">隐私与同步策略</AccordionTrigger>
          <AccordionContent>
            所有敏感凭据均以掩码方式处理且不预填，系统权限仅在你触发对应能力时按需请求。
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Disclosure bordered>
        <DisclosureTrigger meta="单节独立披露">高级开发者选项</DisclosureTrigger>
        <DisclosureContent>
          当界面只需展开或收起单一区块（例如右侧 Inspector 检查器小节）时，直接使用 <code>Disclosure</code> 即可，无需维护数组状态。
        </DisclosureContent>
      </Disclosure>
    </div>
  );
}

function PrimitiveDropdownMenuDemo() {
  const [showRuler, setShowRuler] = useState(true);
  const [sortBy, setSortBy] = useState("updated");
  return (
    <div className={styles.row}>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="secondary" size="md">
              <MoreHorizontal size={16} aria-hidden="true" />
              文档操作
            </Button>
          }
        />
        <DropdownMenuContent align="start">
          <DropdownMenuGroup>
            <DropdownMenuLabel>编辑</DropdownMenuLabel>
            <DropdownMenuItem
              icon={<Pencil size={15} />}
              shortcutHint="⌘R"
              onSelect={() => toast.info("已进入重命名模式")}
            >
              重命名文档
            </DropdownMenuItem>
            <DropdownMenuItem
              icon={<Copy size={15} />}
              shortcutHint="⌘D"
              onSelect={() => toast.success("已创建文档副本")}
            >
              创建副本
            </DropdownMenuItem>
            <DropdownMenuSub>
              <DropdownMenuSubTrigger icon={<FolderOpen size={15} />}>
                移动到文件夹
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem onSelect={() => toast.success("已移至「设计资产」")}>
                  设计资产
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => toast.success("已移至「项目归档」")}>
                  项目归档
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>视图偏好</DropdownMenuLabel>
            <DropdownMenuCheckboxItem
              value="show-ruler"
              checked={showRuler}
              onCheckedChange={(v) => setShowRuler(Boolean(v))}
              shortcutHint="⇧R"
            >
              显示标尺
            </DropdownMenuCheckboxItem>
            <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
              <DropdownMenuRadioItem value="updated">按最近修改</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="name">按名称排序</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            destructive
            icon={<Trash2 size={15} />}
            shortcutHint="⌘⌫"
            onSelect={() =>
              toast.info("已将文档移到废纸篓", {
                action: {
                  label: "撤销",
                  onAction: () => toast.success("已恢复文档"),
                },
              })
            }
          >
            移到废纸篓
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function PrimitiveContextMenuDemo() {
  const [pinned, setPinned] = useState(false);
  const [tagColor, setTagColor] = useState("blue");
  return (
    <div className={styles.panel} style={{ maxWidth: 420 }}>
      <ContextMenu>
        <ContextMenuTrigger>
          <div
            tabIndex={0}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "28px 20px",
              borderRadius: 14,
              border: "1px dashed var(--lg-border-strong)",
              background: "var(--lg-surface)",
              textAlign: "center",
              cursor: "context-menu",
            }}
          >
            <FileText size={24} style={{ color: "var(--lg-brand)" }} aria-hidden="true" />
            <Text weight="medium">在此卡片上点击鼠标右键（或按 Shift+F10）</Text>
            <Text size="caption" tone="muted">
              当前状态：{pinned ? "已置顶" : "未置顶"} · 标签色：{tagColor}
            </Text>
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem
            icon={<Share2 size={15} />}
            shortcutHint="⇧⌘C"
            onSelect={() => toast.success("分享链接已复制到剪贴板")}
          >
            复制共享链接
          </ContextMenuItem>
          <ContextMenuCheckboxItem
            value="pin-workspace"
            checked={pinned}
            onCheckedChange={(v) => setPinned(Boolean(v))}
          >
            置顶到工作区
          </ContextMenuCheckboxItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger icon={<Palette size={15} />}>
              标记颜色
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuRadioGroup value={tagColor} onValueChange={setTagColor}>
                <ContextMenuRadioItem value="blue">海洋蓝</ContextMenuRadioItem>
                <ContextMenuRadioItem value="green">森林绿</ContextMenuRadioItem>
                <ContextMenuRadioItem value="amber">琥珀黄</ContextMenuRadioItem>
              </ContextMenuRadioGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuLabel>危险操作</ContextMenuLabel>
            <ContextMenuItem
              destructive
              icon={<Trash2 size={15} />}
              shortcutHint="⌘⌫"
              onSelect={() =>
                toast.info("已删除所选卡片", {
                  action: {
                    label: "撤销",
                    onAction: () => toast.success("已撤销删除"),
                  },
                })
              }
            >
              删除卡片
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </div>
  );
}

function PrimitiveCommandPaletteDemo() {
  const [open, setOpen] = useState(false);
  const [lastCmd, setLastCmd] = useState<string>("尚未执行命令");

  const runAction = (val: string) => {
    setLastCmd(val);
    toast.success(`已执行命令：${val}`);
  };

  return (
    <div className={styles.panel} style={{ maxWidth: 520 }}>
      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <Button variant="primary" onClick={() => setOpen(true)}>
          <Search size={15} aria-hidden="true" />
          打开命令面板（Spotlight）
        </Button>
        <Text size="caption" tone="muted">
          最近执行：{lastCmd}
        </Text>
      </div>

      {/* 文档内演示禁掉全局 mod+k 避免与文档站顶部搜索冲突；业务项目保持默认 shortcut="mod+k" */}
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        shortcut={false}
        onAction={runAction}
      >
        <CommandInput placeholder="输入关键词搜索命令、页面或操作…" />
        <CommandList>
          <CommandGroup>
            <CommandGroupLabel>快捷创建</CommandGroupLabel>
            <CommandItem
              value="新建设计文档"
              icon={<FileText size={16} />}
              description="在当前工作区创建空白文档"
              shortcutHint="⌘N"
            />
            <CommandItem
              value="新建项目文件夹"
              icon={<FolderOpen size={16} />}
              description="按主题归档文件与附件"
              shortcutHint="⇧⌘N"
            />
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup>
            <CommandGroupLabel>工作区与偏好</CommandGroupLabel>
            <CommandItem
              value="切换深浅色外观"
              icon={<Sparkles size={16} />}
              keywords={["dark", "light", "theme", "主题"]}
              shortcutHint="⇧⌘L"
            />
            <CommandItem
              value="打开偏好设置"
              icon={<Settings size={16} />}
              keywords={["settings", "preferences", "配置"]}
              shortcutHint="⌘,"
            />
          </CommandGroup>
        </CommandList>
        <CommandEmpty />
        <CommandFooter />
      </CommandPalette>

      <Command embedded onAction={runAction}>
        <CommandInput showEscHint={false} placeholder="内嵌模式预览：试试输入「外观」或「文档」…" />
        <CommandList style={{ maxHeight: 200 }}>
          <CommandGroup>
            <CommandGroupLabel>推荐命令</CommandGroupLabel>
            <CommandItem
              value="新建设计文档"
              icon={<FileText size={16} />}
              shortcutHint="⌘N"
            />
            <CommandItem
              value="切换深浅色外观"
              icon={<Sparkles size={16} />}
              keywords={["dark", "theme", "主题"]}
              shortcutHint="⇧⌘L"
            />
            <CommandItem
              value="打开偏好设置"
              icon={<Settings size={16} />}
              keywords={["settings", "配置"]}
              shortcutHint="⌘,"
            />
          </CommandGroup>
        </CommandList>
        <CommandEmpty />
      </Command>
    </div>
  );
}

function PrimitivePopoverTipDemo() {
  const [showInlineTip, setShowInlineTip] = useState(true);
  return (
    <div className={styles.panel} style={{ maxWidth: 480 }}>
      <div className={styles.row}>
        <Popover>
          <PopoverTrigger
            render={
              <Button variant="secondary">
                <HelpCircle size={15} aria-hidden="true" />
                查看快捷键帮助
              </Button>
            }
          />
          <PopoverContent align="start">
            <PopoverHeader>
              <PopoverTitle>桌面效率快捷键</PopoverTitle>
              <PopoverClose />
            </PopoverHeader>
            <PopoverDescription>
              按 <Kbd>⌘K</Kbd> 快速检索任意页面或命令；在卡片上点击右键或按 <Kbd>Shift+F10</Kbd> 呼出上下文菜单。
            </PopoverDescription>
            <PopoverFooter>
              <PopoverClose render={<Button size="sm" variant="primary">知道了</Button>} />
            </PopoverFooter>
          </PopoverContent>
        </Popover>

        <Tip
          trigger={
            <Button variant="ghost">
              <Sparkles size={15} aria-hidden="true" />
              锚定引导气泡
            </Button>
          }
          title="试试键盘直接操作"
          description="所有列表与大纲均支持方向键游走，无须频繁切换鼠标。"
          actionLabel="体验命令面板"
          onAction={() => toast.info("可前往 CommandPalette 页面体验 Spotlight ⌘K")}
        />
      </div>

      {showInlineTip ? (
        <Tip
          open={showInlineTip}
          onOpenChange={setShowInlineTip}
          title="情境微提示（对标 Apple TipKit）"
          description="首次触达功能时轻柔出现一次，关闭时按 CSS Grid 平滑折叠退场；传入 storageKey 后会记住选择，绝不反复打扰。"
          dismissLabel="知道了"
        />
      ) : (
        <Button size="sm" variant="ghost" onClick={() => setShowInlineTip(true)}>
          重新展示行内 Tip
        </Button>
      )}
    </div>
  );
}

function PrimitiveBreadcrumbDemo() {
  const [collapsed, setCollapsed] = useState(true);
  return (
    <div className={styles.panel} style={{ maxWidth: 540 }}>
      <Breadcrumb>
        <BreadcrumbItem>
          <BreadcrumbLink
            icon={<Home size={13} />}
            onClick={() => toast.info("返回「全部工作区」")}
          >
            工作区
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        {collapsed ? (
          <>
            <BreadcrumbItem>
              <BreadcrumbEllipsis
                label="展开中间路径"
                onClick={() => setCollapsed(false)}
              />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        ) : (
          <>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => toast.info("进入「设计资产」")}>
                设计资产
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => toast.info("进入「macOS 规范」")}>
                macOS 规范
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        <BreadcrumbItem>
          <BreadcrumbLink
            icon={<Folder size={13} />}
            onClick={() => toast.info("进入「模式组件」")}
          >
            模式组件
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>面包屑导航</BreadcrumbPage>
        </BreadcrumbItem>
      </Breadcrumb>

      {!collapsed && (
        <div className={styles.row}>
          <Button size="sm" variant="ghost" onClick={() => setCollapsed(true)}>
            折叠中段路径
          </Button>
        </div>
      )}
    </div>
  );
}

function PrimitiveTreeDemo() {
  const [selected, setSelected] = useState<string | null>("command-palette");
  return (
    <div className={styles.panel} style={{ maxWidth: 420 }}>
      <Card>
        <CardContent>
          <Tree
            value={selected}
            onValueChange={(next) => setSelected(next)}
            defaultExpanded={["packages", "primitives"]}
            aria-label="项目目录树"
          >
            <TreeItem
              value="packages"
              title="packages/ui"
              icon={<Folder size={15} />}
              meta="3 项"
            >
              <TreeItem
                value="glass"
                title="glass"
                icon={<Layers size={15} />}
                meta="21"
              >
                <TreeItem value="dock" title="glass-dock.tsx" icon={<FileCode2 size={15} />} />
                <TreeItem value="toolbar" title="glass-toolbar.tsx" icon={<FileCode2 size={15} />} />
              </TreeItem>
              <TreeItem
                value="primitives"
                title="primitives"
                icon={<Folder size={15} />}
                meta="62"
              >
                <TreeItem value="command-palette" title="command-palette.tsx" icon={<FileCode2 size={15} />} />
                <TreeItem value="context-menu" title="context-menu.tsx" icon={<FileCode2 size={15} />} />
                <TreeItem value="tree" title="tree.tsx" icon={<FileCode2 size={15} />} />
              </TreeItem>
              <TreeItem value="agents" title="AGENTS.md" icon={<FileText size={15} />} />
            </TreeItem>
          </Tree>
        </CardContent>
      </Card>
      <Text size="caption" tone="muted">
        当前选中：{selected ?? "无"}（方向键游走 · Option+点击全展开）
      </Text>
    </div>
  );
}

function PrimitiveSplitViewDemo() {
  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 620 }}>
      <div style={{ height: 220, width: "100%" }}>
        <SplitView bordered defaultLayout={[30, 44, 26]}>
          <SplitPane minSize={18} maxSize={45}>
            <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 6 }}>
              <Text size="caption" tone="muted" weight="semibold">
                侧栏大纲
              </Text>
              <Text size="ui">概览</Text>
              <Text size="ui" tone="muted">
                组件资产
              </Text>
              <Text size="ui" tone="muted">
                发布记录
              </Text>
            </div>
          </SplitPane>
          <SplitHandle aria-label="调整侧栏与正文宽度" />
          <SplitPane minSize={30}>
            <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
              <Text weight="semibold">中央正文画布</Text>
              <Text size="sm" tone="muted">
                左右拖动中间 1px 发丝分隔线（内置 9px 隐形热区），或聚焦手柄后用方向键精准微调，双击复位。
              </Text>
            </div>
          </SplitPane>
          <SplitHandle aria-label="调整正文与检查器宽度" />
          <SplitPane minSize={18} maxSize={40}>
            <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 6 }}>
              <Text size="caption" tone="muted" weight="semibold">
                Inspector 检查器
              </Text>
              <Text size="caption" tone="muted">
                宽屏三栏独立滚动，零重渲染 60fps 流畅缩放。
              </Text>
            </div>
          </SplitPane>
        </SplitView>
      </div>
    </div>
  );
}

function PrimitiveTabsDemo() {
  return (
    <div className={styles.panel} style={{ maxWidth: 520, gap: 20 }}>
      <Tabs defaultValue="general">
        <TabsList variant="underline">
          <TabsTrigger value="general" icon={<Settings size={14} />}>
            通用设置
          </TabsTrigger>
          <TabsTrigger value="appearance" icon={<Palette size={14} />}>
            外观主题
          </TabsTrigger>
          <TabsTrigger value="shortcuts" icon={<Zap size={14} />}>
            快捷键
          </TabsTrigger>
        </TabsList>
        <TabsContent value="general">
          卡片与弹窗内部推荐使用 <code>underline</code> 发丝底线风格，切换时品牌指示条顺滑跟手。
        </TabsContent>
        <TabsContent value="appearance">
          自动同步系统深浅色与 Display P3 广色域，所有指示条遵循 StrictMode 安全首帧定位。
        </TabsContent>
        <TabsContent value="shortcuts">
          支持键盘方向键 <Kbd>←</Kbd> / <Kbd>→</Kbd>、<Kbd>Home</Kbd> 与 <Kbd>End</Kbd> 快速切换。
        </TabsContent>
      </Tabs>

      <Tabs defaultValue="preview">
        <TabsList variant="pill">
          <TabsTrigger value="preview">实时预览</TabsTrigger>
          <TabsTrigger value="tokens">设计 Token</TabsTrigger>
          <TabsTrigger value="a11y">无障碍</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <code>pill</code> 风格采用柔和凹槽 + 抬升滑块，外 10px / 内 7px 同心圆角。
        </TabsContent>
        <TabsContent value="tokens">
          全部消费 <code>--lg-*</code> 语义变量，零硬编码色值。
        </TabsContent>
        <TabsContent value="a11y">
          减弱动效模式下指示条自动降级为柔和透明度渐隐。
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PrimitiveOTPInputDemo() {
  const [code, setCode] = useState("482");
  const [mask, setMask] = useState(false);

  return (
    <div className={styles.panel} style={{ maxWidth: 420, gap: 16 }}>
      <Field>
        <FieldLabel>输入 6 位一次性安全码</FieldLabel>
        <OTPInput
          value={code}
          onValueChange={(next) => setCode(next)}
          onValueCommit={(committed) =>
            toast.success(`验证码已提交：${mask ? "••••••" : committed}`)
          }
          mask={mask}
          maxLength={6}
        />
        <FieldDescription>
          支持短信自动填充（autocomplete=&quot;one-time-code&quot;）、整段粘贴与退格回跳。
        </FieldDescription>
      </Field>

      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <label
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            fontSize: "var(--lg-text-ui)",
            color: "var(--lg-fg-muted)",
            cursor: "pointer",
          }}
        >
          <GlassSwitch size="sm" checked={mask} onCheckedChange={setMask} />
          掩码保护（PIN 模式）
        </label>
        <div className={styles.row} style={{ gap: 8 }}>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setCode("482916")}
          >
            填入示例
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setCode("")}
          >
            清空
          </Button>
        </div>
      </div>
    </div>
  );
}

function PrimitiveRatingDemo() {
  const [score, setScore] = useState(4.5);

  return (
    <div className={styles.panel} style={{ maxWidth: 420, gap: 16 }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <Text size="caption" tone="muted">
          交互式半星评分（step=0.5，支持键盘方向键与悬停预览）
        </Text>
        <Rating
          size="lg"
          step={0.5}
          value={score}
          onValueChange={(next) => setScore(next ?? 0)}
          showValue
          aria-label="本次交互体验评分"
        />
      </div>

      <Separator />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <Text size="caption" tone="muted">
          只读展示态（线框与实心双重形态，色盲无障碍）
        </Text>
        <div className={styles.row} style={{ justifyContent: "flex-start", gap: 20 }}>
          <Rating size="sm" defaultValue={4} readOnly showValue aria-label="4 分" />
          <Rating size="md" defaultValue={3.5} step={0.5} readOnly showValue aria-label="3.5 分" />
        </div>
      </div>
    </div>
  );
}

const CAROUSEL_SLIDES = [
  {
    tag: "Liquid Glass",
    title: "单共享 WebGL2 光学引擎",
    desc: "整页仅维护 1 个 WebGL2 上下文，静止时自动停机，GPU 消耗 0%。",
    metric: "0% 静止功耗",
  },
  {
    tag: "Fluid Motion",
    title: "零延迟视觉触感与弹簧阻尼",
    desc: "pointerdown 瞬时响应，全程可打断，绝不因动效拖慢桌面操作节奏。",
    metric: "0ms 按压起跳",
  },
  {
    tag: "Accessibility",
    title: "无障碍三件套强制内建",
    desc: "完整响应减弱动效、降低透明度与增强对比度，同步适配系统深浅色。",
    metric: "WCAG AA+",
  },
  {
    tag: "HIG Patterns",
    title: "48 组内容区零 WebGL 原语",
    desc: "从命令面板、分栏视图到验证码与撤销栈，完整覆盖桌面交互模式。",
    metric: "48 组原语",
  },
] as const;

function PrimitiveCarouselDemo() {
  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 500 }}>
      <Carousel aria-label="组件库核心亮点轮播">
        <CarouselViewport>
          <CarouselContent>
            {CAROUSEL_SLIDES.map((slide, idx) => (
              <CarouselItem key={slide.title}>
                <Card variant="elevated" padding="md">
                  <CardContent>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 8,
                        marginBottom: 10,
                      }}
                    >
                      <Tag tone="brand" size="sm">
                        {slide.tag}
                      </Tag>
                      <Text size="caption" tone="muted">
                        0{idx + 1} / 0{CAROUSEL_SLIDES.length}
                      </Text>
                    </div>
                    <Text size="lead" weight="semibold" style={{ display: "block" }}>
                      {slide.title}
                    </Text>
                    <Text
                      size="sm"
                      tone="muted"
                      style={{ marginTop: 6, display: "block" }}
                    >
                      {slide.desc}
                    </Text>
                  </CardContent>
                  <CardFooter>
                    <Text size="caption" tone="muted">
                      关键指标
                    </Text>
                    <Text size="ui" weight="semibold">
                      {slide.metric}
                    </Text>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </CarouselViewport>
        <CarouselControls>
          <CarouselIndicators />
          <div style={{ display: "inline-flex", gap: 8 }}>
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </CarouselControls>
      </Carousel>
    </div>
  );
}

const SCROLL_LOGS = [
  { id: "01", title: "同步深浅色语义 Token", author: "陈明远", time: "09:12" },
  { id: "02", title: "补齐无障碍三件套媒体查询", author: "苏晚晴", time: "09:40" },
  { id: "03", title: "新增 CommandPalette ⌘K 检索面板", author: "周叙白", time: "10:15" },
  { id: "04", title: "完成 Tree 树形大纲流体展开动效", author: "顾清晏", time: "11:02" },
  { id: "05", title: "优化 SplitView 发丝分隔线 9px 热区", author: "许知微", time: "11:48" },
  { id: "06", title: "校准 Tabs RTL 物理左缘滑条基准", author: "陈明远", time: "13:20" },
  { id: "07", title: "实现 OTPInput 3-3 分组与掩码保护", author: "苏晚晴", time: "14:05" },
  { id: "08", title: "实现 Rating 线框/实心半星无障碍评分", author: "周叙白", time: "14:46" },
  { id: "09", title: "完成 Carousel Scroll Snap 惯性轮播", author: "顾清晏", time: "15:30" },
  { id: "10", title: "通过全部体积门禁与深浅色双模验收", author: "许知微", time: "16:18" },
] as const;

function PrimitiveScrollAreaDemo() {
  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 460 }}>
      <ScrollArea
        bordered
        scrollEdge
        style={{ height: 220, width: "100%" }}
        aria-label="最近构建与提交记录"
      >
        <div style={{ padding: "8px 14px" }}>
          {SCROLL_LOGS.map((item, index) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                padding: "9px 0",
                borderBottom:
                  index < SCROLL_LOGS.length - 1
                    ? "1px solid var(--lg-border)"
                    : undefined,
              }}
            >
              <div style={{ minWidth: 0 }}>
                <Text size="ui" weight="medium">
                  {item.title}
                </Text>
                <Text size="caption" tone="muted" style={{ display: "block" }}>
                  {item.author} · #{item.id}
                </Text>
              </div>
              <Text
                size="caption"
                tone="muted"
                style={{ fontVariantNumeric: "tabular-nums", flexShrink: 0 }}
              >
                {item.time}
              </Text>
            </div>
          ))}
        </div>
      </ScrollArea>
      <Text size="caption" tone="muted">
        向下滚动查看仿 macOS 悬浮细滚动条浮现，以及上下边缘的 Scroll Edge 渐隐羽化。
      </Text>
    </div>
  );
}

interface UndoTask {
  id: string;
  title: string;
}

const INITIAL_UNDO_TASKS: UndoTask[] = [
  { id: "t1", title: "核对深浅色模式下高对比焦点环" },
  { id: "t2", title: "导出新版 llms-full.txt 供 AI 检索" },
  { id: "t3", title: "归档历史草稿并清理冗余资源" },
];

function PrimitiveUndoDemo() {
  const {
    value: tasks,
    commitWithToast,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
    pastCount,
    futureCount,
  } = useUndo<UndoTask[]>(INITIAL_UNDO_TASKS, {
    shortcuts: true,
  });

  const handleDelete = (task: UndoTask) => {
    commitWithToast(
      (prev) => prev.filter((item) => item.id !== task.id),
      `已删除「${task.title}」`,
    );
  };

  const handleAdd = () => {
    const id = `t-${Date.now()}`;
    const label = `新增评审项 #${tasks.length + 1}`;
    commitWithToast(
      (prev) => [...prev, { id, title: label }],
      `已添加「${label}」`,
    );
  };

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 480, gap: 12 }}>
      <div className={styles.row} style={{ justifyContent: "space-between", width: "100%" }}>
        <div className={styles.row} style={{ gap: 8 }}>
          <Button size="sm" variant="primary" icon={<Plus size={14} />} onClick={handleAdd}>
            新增任务
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon={<Undo2 size={14} />}
            disabled={!canUndo}
            onClick={undo}
          >
            撤销{pastCount > 0 ? ` (${pastCount})` : ""}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon={<Redo2 size={14} />}
            disabled={!canRedo}
            onClick={redo}
          >
            重做{futureCount > 0 ? ` (${futureCount})` : ""}
          </Button>
        </div>
        <Button
          size="sm"
          variant="ghost"
          disabled={!canUndo && !canRedo}
          onClick={() => reset(INITIAL_UNDO_TASKS)}
        >
          重置
        </Button>
      </div>

      <Card padding="sm">
        <CardContent>
          {tasks.length === 0 ? (
            <Empty
              size="sm"
              title="列表已清空"
              description="点击上方「撤销」或按 ⌘Z 可立即找回已删除的任务。"
            />
          ) : (
            <div style={{ display: "flex", flexDirection: "column" }}>
              {tasks.map((task, idx) => (
                <div
                  key={task.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    padding: "8px 4px",
                    borderBottom:
                      idx < tasks.length - 1
                        ? "1px solid var(--lg-border)"
                        : undefined,
                  }}
                >
                  <Text size="ui">{task.title}</Text>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(task)}
                    aria-label={`删除 ${task.title}`}
                  >
                    <Trash2 size={14} aria-hidden="true" />
                    删除
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Text size="caption" tone="muted">
        贯彻 Apple HIG「能撤销就不弹窗」：删除直接生效并弹出带撤销按钮的 Toast，同时支持{" "}
        <Kbd>⌘Z</Kbd> / <Kbd>⇧⌘Z</Kbd>。
      </Text>
    </div>
  );
}

function PrimitiveSliderDemo() {
  const [volume, setVolume] = useState(64);
  const [priceRange, setPriceRange] = useState<number[]>([20, 76]);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 440, gap: 22 }}>
      <Slider
        label="系统媒体音量"
        value={volume}
        onValueChange={(next) => {
          if (typeof next === "number") setVolume(next);
        }}
        showValue
        format={(v) => `${v}%`}
        marks={[
          { value: 0, label: "静音" },
          { value: 50, label: "50%" },
          { value: 100, label: "最大" },
        ]}
      />

      <Separator />

      <Slider
        label="筛选区间（双滑块 Range）"
        value={priceRange}
        onValueChange={(next) => {
          if (Array.isArray(next)) setPriceRange(next);
        }}
        minStepsBetweenThumbs={5}
        showValue
        format={(v) => `¥${v}`}
        thumbLabels={["最低预算", "最高预算"]}
      />
    </div>
  );
}

function PrimitiveToggleDemo() {
  const [marks, setMarks] = useState<string[]>(["bold"]);
  const [align, setAlign] = useState<string[]>(["left"]);
  const [bookmarked, setBookmarked] = useState(true);
  const [muted, setMuted] = useState(false);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 460, gap: 16 }}>
      <div className={styles.row} style={{ justifyContent: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <ToggleGroup
          multiple
          value={marks}
          onValueChange={(next) => setMarks(next)}
          aria-label="文本样式（多选）"
        >
          <Toggle value="bold" icon={<Bold />} aria-label="加粗" />
          <Toggle value="italic" icon={<Italic />} aria-label="斜体" />
          <Toggle value="underline" icon={<Underline />} aria-label="下划线" />
        </ToggleGroup>

        <ToggleGroup
          value={align}
          onValueChange={(next) => {
            if (next.length) setAlign(next);
          }}
          aria-label="对齐方式（单选）"
        >
          <Toggle value="left" icon={<AlignLeft />} aria-label="左对齐" />
          <Toggle value="center" icon={<AlignCenter />} aria-label="居中对齐" />
          <Toggle value="right" icon={<AlignRight />} aria-label="右对齐" />
        </ToggleGroup>
      </div>

      <Separator />

      <div className={styles.row} style={{ justifyContent: "flex-start", gap: 10, flexWrap: "wrap" }}>
        <Toggle
          variant="outline"
          pill
          icon={<Bookmark />}
          pressed={bookmarked}
          onPressedChange={(next) => setBookmarked(next)}
        >
          {bookmarked ? "已收藏" : "收藏文档"}
        </Toggle>
        <Toggle
          variant="soft"
          icon={<VolumeX />}
          pressed={muted}
          onPressedChange={(next) => setMuted(next)}
        >
          {muted ? "已静音" : "静音通知"}
        </Toggle>
      </div>

      <Text size="caption" tone="muted">
        已选样式：{marks.length ? marks.join(" / ") : "无"} · 对齐：{align[0] ?? "无"}
      </Text>
    </div>
  );
}

function PrimitiveGaugeDemo() {
  const [storage, setStorage] = useState(74);

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 500, gap: 20 }}>
      <Gauge
        label="团队云空间配额"
        value={storage}
        min={0}
        max={100}
        low={60}
        high={85}
        optimum={0}
        valueText={`${storage} / 100 GB`}
        minLabel="0 GB"
        maxLabel="100 GB"
      />

      <div className={styles.row} style={{ justifyContent: "flex-start", gap: 8 }}>
        {[38, 74, 92].map((val) => (
          <Button
            key={val}
            size="sm"
            variant={storage === val ? "primary" : "ghost"}
            onClick={() => setStorage(val)}
          >
            切至 {val} GB
          </Button>
        ))}
      </div>

      <Separator />

      <div
        className={styles.row}
        style={{ justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}
      >
        <Gauge
          variant="arc"
          size="md"
          label="CPU 负载"
          value={storage}
          valueText={`${storage}%`}
          minLabel="0"
          maxLabel="100"
        />
        <Gauge
          variant="ring"
          size="md"
          tone="brand"
          label="本周达标"
          value={82}
          valueText="82%"
        />
        <ActivityRings
          size={92}
          showLegend
          rings={[
            { label: "开发", value: 88, tone: "danger" },
            { label: "评审", value: 72, tone: "success" },
            { label: "沉淀", value: 64, tone: "brand" },
          ]}
        />
      </div>
    </div>
  );
}

function PrimitiveColorPickerDemo() {
  const [accent, setAccent] = useState("#007aff");
  const [surface, setSurface] = useState("#af52de");

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 460, gap: 16 }}>
      <div className={styles.row} style={{ justifyContent: "flex-start", gap: 16, flexWrap: "wrap" }}>
        <Field>
          <FieldLabel>主题强调色（支持 Alpha 透明度）</FieldLabel>
          <ColorWell
            value={accent}
            onValueChange={(next) => setAccent(next)}
            showValue
            showAlpha
            aria-label="选择主题强调色"
          />
        </Field>
        <Field>
          <FieldLabel>徽章圆色块</FieldLabel>
          <ColorWell
            value={surface}
            onValueChange={(next) => setSurface(next)}
            shape="circle"
            aria-label="选择徽章配色"
          />
        </Field>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "12px 14px",
          borderRadius: "var(--lg-radius-md)",
          border: "1px solid var(--lg-border)",
          background: "var(--lg-surface)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: 9999,
              background: accent,
              boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.12)",
            }}
          />
          <Text size="ui" weight="medium">
            实时主题色预览
          </Text>
        </div>
        <span
          style={{
            padding: "3px 10px",
            borderRadius: 9999,
            background: surface,
            color: "var(--lg-brand-fg)",
            fontSize: "var(--lg-text-caption)",
            fontWeight: 600,
          }}
        >
          标签样例
        </span>
      </div>
    </div>
  );
}

function PrimitiveTimeInputDemo() {
  const [meetingTime, setMeetingTime] = useState<string | null>("14:30");
  const [alarmTime, setAlarmTime] = useState<string | null>("09:15:30");

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 440, gap: 16 }}>
      <div className={styles.row} style={{ justifyContent: "flex-start", gap: 16, flexWrap: "wrap" }}>
        <Field>
          <FieldLabel>会议开始时间（24 小时制）</FieldLabel>
          <TimeInput
            value={meetingTime}
            onValueChange={setMeetingTime}
            hourCycle={24}
            aria-label="会议开始时间"
          />
        </Field>

        <Field>
          <FieldLabel>提醒时间（12 小时制）</FieldLabel>
          <TimeInput
            defaultValue="09:30"
            hourCycle={12}
            aria-label="提醒时间"
          />
        </Field>
      </div>

      <Field>
        <FieldLabel>精确到秒（granularity=&quot;second&quot;）</FieldLabel>
        <TimeInput
          size="lg"
          granularity="second"
          hourCycle={24}
          value={alarmTime}
          onValueChange={setAlarmTime}
          aria-label="精确计时时间"
        />
        <FieldDescription>
          当前值：{meetingTime ?? "未设置"} · 精确计时：{alarmTime ?? "未设置"}（支持键盘数字直输与 ↑↓ 微调）
        </FieldDescription>
      </Field>
    </div>
  );
}

const DEMO_ARTWORK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1d4ed8"/>
          <stop offset="50%" stop-color="#7c3aed"/>
          <stop offset="100%" stop-color="#ec4899"/>
        </linearGradient>
        <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f472b6" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#312e81" stop-opacity="0.92"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#sky)"/>
      <circle cx="590" cy="135" r="72" fill="#fde68a" fill-opacity="0.88"/>
      <path d="M0 320 Q 180 210 380 295 T 800 265 L 800 500 L 0 500 Z" fill="url(#hill1)"/>
      <path d="M0 390 Q 260 280 510 360 T 800 330 L 800 500 L 0 500 Z" fill="url(#hill2)"/>
    </svg>`,
  );

function PrimitiveImageDemo() {
  const [cropShape, setCropShape] = useState<"circle" | "rectangle">("circle");

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 480, gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 12, width: "100%" }}>
        <Image
          src={DEMO_ARTWORK_SVG}
          alt="霞光山脉矢量风景示例"
          aspectRatio="16 / 10"
          caption="固定 16:10 纵横比防 CLS 抖动"
        />
        <Image
          src=""
          alt="失效资源占位"
          aspectRatio="16 / 10"
          caption="破图 / 空源优雅兜底"
        />
      </div>

      <Separator />

      <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
        <div className={styles.row} style={{ justifyContent: "space-between", width: "100%" }}>
          <Text size="ui" weight="medium">
            头像 / 封面裁剪器（ImageCropper）
          </Text>
          <SegmentedControl
            size="sm"
            value={cropShape}
            onValueChange={(v) => setCropShape(v as "circle" | "rectangle")}
            options={[
              { value: "circle", label: "圆形头像" },
              { value: "rectangle", label: "矩形封面" },
            ]}
          />
        </div>
        <ImageCropper
          src={DEMO_ARTWORK_SVG}
          alt="待裁剪示例图"
          shape={cropShape}
          aspectRatio={cropShape === "circle" ? 1 : 16 / 9}
          height={210}
        />
      </div>
    </div>
  );
}

function PrimitiveHoverCardDemo() {
  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 460, gap: 12 }}>
      <Text as="div" size="sm" tone="muted">
        将指针悬停在{" "}
        <HoverCard>
          <HoverCardTrigger href="#member-preview" onClick={(e) => e.preventDefault()}>
            @陈明远
          </HoverCardTrigger>
          <HoverCardContent align="start">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <Avatar size="md" fallback="陈" />
              <div style={{ minWidth: 0 }}>
                <Text size="ui" weight="semibold" style={{ display: "block" }}>
                  陈明远
                </Text>
                <Text size="caption" tone="muted">
                  设计系统负责人 · @chen.my
                </Text>
              </div>
            </div>
            <Text size="caption" tone="muted" style={{ display: "block", marginBottom: 10 }}>
              专注桌面级交互细节、WebGL2 光学材质与 Apple HIG 无障碍工程落地。
            </Text>
            <div style={{ display: "flex", gap: 14, fontVariantNumeric: "tabular-nums" }}>
              <Text size="caption">
                <strong>62</strong> <span style={{ color: "var(--lg-fg-muted)" }}>基础原语</span>
              </Text>
              <Text size="caption">
                <strong>21</strong> <span style={{ color: "var(--lg-fg-muted)" }}>液态玻璃</span>
              </Text>
            </div>
          </HoverCardContent>
        </HoverCard>{" "}
        或{" "}
        <HoverCard>
          <HoverCardTrigger href="#pkg-preview" onClick={(e) => e.preventDefault()}>
            @lec-space/ui
          </HoverCardTrigger>
          <HoverCardContent align="center">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <Text size="ui" weight="semibold">
                @lec-space/ui
              </Text>
              <Tag tone="brand" size="sm">
                v0.5.0
              </Tag>
            </div>
            <Text size="caption" tone="muted" style={{ display: "block" }}>
              LEC 平台双层原子组件库：单共享 WebGL2 液态玻璃 + 零 WebGL 内容区桌面原语。
            </Text>
          </HoverCardContent>
        </HoverCard>{" "}
        上（或用键盘 Tab 聚焦）即可唤出富媒体预览卡。
      </Text>
    </div>
  );
}

function PrimitiveMenubarDemo() {
  const [showRuler, setShowRuler] = useState(true);
  const [showGrid, setShowGrid] = useState(false);
  const [density, setDensity] = useState("regular");

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 480, gap: 12 }}>
      <Menubar aria-label="编辑器顶部菜单栏">
        <MenubarMenu>
          <MenubarTrigger>文件</MenubarTrigger>
          <MenubarContent align="start">
            <MenubarItem icon={<Plus />} shortcutHint="⌘N" onSelect={() => toast.info("已新建空白文档")}>
              新建文档
            </MenubarItem>
            <MenubarItem icon={<FolderOpen />} shortcutHint="⌘O" onSelect={() => toast.info("打开工作区文件")}>
              打开…
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={<Save />} shortcutHint="⌘S" onSelect={() => toast.success("已保存当前更改")}>
              保存
            </MenubarItem>
            <MenubarItem icon={<Download />} shortcutHint="⇧⌘E" onSelect={() => toast.info("导出为 PDF")}>
              导出为 PDF
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>编辑</MenubarTrigger>
          <MenubarContent align="start">
            <MenubarItem icon={<Undo2 />} shortcutHint="⌘Z" onSelect={() => toast.info("撤销上一步")}>
              撤销
            </MenubarItem>
            <MenubarItem icon={<Redo2 />} shortcutHint="⇧⌘Z" onSelect={() => toast.info("重做")}>
              重做
            </MenubarItem>
            <MenubarSeparator />
            <MenubarItem icon={<Copy />} shortcutHint="⌘C" onSelect={() => toast.info("已复制到剪贴板")}>
              复制
            </MenubarItem>
            <MenubarItem icon={<ClipboardPaste />} shortcutHint="⌘V" onSelect={() => toast.info("已粘贴内容")}>
              粘贴
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent align="start">
            <MenubarCheckboxItem value="ruler" checked={showRuler} onCheckedChange={setShowRuler}>
              显示标尺
            </MenubarCheckboxItem>
            <MenubarCheckboxItem value="grid" checked={showGrid} onCheckedChange={setShowGrid}>
              显示参考网格
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarRadioGroup value={density} onValueChange={setDensity}>
              <MenubarRadioItem value="compact">紧凑密度</MenubarRadioItem>
              <MenubarRadioItem value="regular">标准密度</MenubarRadioItem>
              <MenubarRadioItem value="relaxed">舒适密度</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu>
          <MenubarTrigger>帮助</MenubarTrigger>
          <MenubarContent align="start">
            <MenubarItem icon={<Search />} shortcutHint="⌘K" onSelect={() => toast.info("按 ⌘K 唤起全局命令面板")}>
              搜索所有命令
            </MenubarItem>
            <MenubarItem icon={<HelpCircle />} onSelect={() => toast.info("已打开键盘快捷键速查表")}>
              快捷键速查
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>

      <Text size="caption" tone="muted">
        点击任意菜单后左右移动指针即可自动切换，支持方向键游走 · 当前密度：{density}
      </Text>
    </div>
  );
}

function PrimitiveActionSheetDemo() {
  return (
    <div className={styles.row}>
      <ActionSheet>
        <ActionSheetTrigger render={<Button variant="secondary">唤出操作表</Button>} />
        <ActionSheetContent>
          <ActionSheetGroup>
            <ActionSheetHeader>
              <ActionSheetTitle>管理「设计规范草案」</ActionSheetTitle>
              <ActionSheetDescription>
                选择要对该文档执行的操作，危险项将立即移至废纸篓。
              </ActionSheetDescription>
            </ActionSheetHeader>
            <ActionSheetAction
              icon={<Copy />}
              onClick={() => toast.success("已复制分享链接")}
            >
              复制分享链接
            </ActionSheetAction>
            <ActionSheetAction
              icon={<Share2 />}
              onClick={() => toast.info("已打开协作者共享面板")}
            >
              共享给团队成员
            </ActionSheetAction>
            <ActionSheetAction
              destructive
              icon={<Trash2 />}
              onClick={() =>
                toast.warning("已移至废纸篓", {
                  action: { label: "撤销", onAction: () => toast.success("已恢复文档") },
                })
              }
            >
              删除当前草稿
            </ActionSheetAction>
          </ActionSheetGroup>
          <ActionSheetCancel>取消</ActionSheetCancel>
        </ActionSheetContent>
      </ActionSheet>
    </div>
  );
}

const UI_ICON_LIST: Array<{
  name: string;
  label: string;
  Component: React.ComponentType<UiIcons.IconProps>;
}> = [
  { name: "ChevronDownIcon", label: "向下箭头", Component: UiIcons.ChevronDownIcon },
  { name: "ChevronUpIcon", label: "向上箭头", Component: UiIcons.ChevronUpIcon },
  { name: "ChevronLeftIcon", label: "向左箭头", Component: UiIcons.ChevronLeftIcon },
  { name: "ChevronRightIcon", label: "向右箭头", Component: UiIcons.ChevronRightIcon },
  { name: "ChevronsLeftIcon", label: "双左箭头", Component: UiIcons.ChevronsLeftIcon },
  { name: "ChevronsRightIcon", label: "双右箭头", Component: UiIcons.ChevronsRightIcon },
  { name: "ArrowRightIcon", label: "推进箭头", Component: UiIcons.ArrowRightIcon },
  { name: "CheckIcon", label: "对勾", Component: UiIcons.CheckIcon },
  { name: "XIcon", label: "关闭/清除", Component: UiIcons.XIcon },
  { name: "MinusIcon", label: "减号/半选", Component: UiIcons.MinusIcon },
  { name: "DotIcon", label: "单选圆点", Component: UiIcons.DotIcon },
  { name: "SearchIcon", label: "搜索", Component: UiIcons.SearchIcon },
  { name: "SparklesIcon", label: "微提示星芒", Component: UiIcons.SparklesIcon },
  { name: "StarIcon", label: "圆润星形", Component: UiIcons.StarIcon },
  { name: "CheckCircleIcon", label: "成功", Component: UiIcons.CheckCircleIcon },
  { name: "XCircleIcon", label: "错误", Component: UiIcons.XCircleIcon },
  { name: "AlertTriangleIcon", label: "警告", Component: UiIcons.AlertTriangleIcon },
  { name: "InfoCircleIcon", label: "信息", Component: UiIcons.InfoCircleIcon },
  { name: "SpinnerIcon", label: "双环加载", Component: UiIcons.SpinnerIcon },
  { name: "LoaderArcIcon", label: "单弧加载", Component: UiIcons.LoaderArcIcon },
  { name: "CalendarIcon", label: "日历", Component: UiIcons.CalendarIcon },
  { name: "ClockIcon", label: "时钟", Component: UiIcons.ClockIcon },
  { name: "InboxIcon", label: "收件箱", Component: UiIcons.InboxIcon },
  { name: "UploadIcon", label: "上传", Component: UiIcons.UploadIcon },
  { name: "FileIcon", label: "文件", Component: UiIcons.FileIcon },
  { name: "CopyIcon", label: "复制", Component: UiIcons.CopyIcon },
  { name: "PlayIcon", label: "播放", Component: UiIcons.PlayIcon },
  { name: "PauseIcon", label: "暂停", Component: UiIcons.PauseIcon },
  { name: "PipetteIcon", label: "吸管取色", Component: UiIcons.PipetteIcon },
  { name: "ImageOffIcon", label: "破图占位", Component: UiIcons.ImageOffIcon },
  { name: "RotateCwIcon", label: "顺时针旋转", Component: UiIcons.RotateCwIcon },
  { name: "FlipHorizontalIcon", label: "水平镜像", Component: UiIcons.FlipHorizontalIcon },
];

function PrimitiveIconsDemo() {
  const [iconSize, setIconSize] = useState("18");
  const [query, setQuery] = useState("");
  const px = Number(iconSize);
  const filtered = UI_ICON_LIST.filter((item) => {
    const q = query.trim().toLowerCase();
    return !q || item.name.toLowerCase().includes(q) || item.label.includes(q);
  });

  return (
    <div className={styles.panel} style={{ width: "100%", maxWidth: 580, gap: 14 }}>
      <div
        className={styles.row}
        style={{ justifyContent: "space-between", width: "100%", gap: 10, flexWrap: "wrap" }}
      >
        <div style={{ flex: "1 1 180px", minWidth: 160 }}>
          <Input
            size="sm"
            value={query}
            onValueChange={setQuery}
            placeholder="筛选图标名称或中文…"
            aria-label="筛选图标"
          />
        </div>
        <SegmentedControl
          size="sm"
          value={iconSize}
          onValueChange={setIconSize}
          options={[
            { value: "14", label: "14px" },
            { value: "16", label: "16px" },
            { value: "18", label: "18px" },
            { value: "20", label: "20px" },
            { value: "24", label: "24px" },
          ]}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(88px, 1fr))",
          gap: 8,
          width: "100%",
        }}
      >
        {filtered.map(({ name, label, Component }) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              const code = `import { ${name} } from "@lec-space/ui/icons";`;
              navigator.clipboard?.writeText(code).catch(() => {});
              toast.success(`已复制 ${name} 导入代码`);
            }}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              padding: "10px 6px",
              borderRadius: "var(--lg-radius-sm)",
              border: "1px solid var(--lg-border)",
              background: "var(--lg-surface)",
              color: "var(--lg-fg)",
              cursor: "pointer",
              minWidth: 0,
            }}
          >
            <Component size={px} />
            <span
              style={{
                fontSize: "var(--lg-text-micro)",
                color: "var(--lg-fg-muted)",
                maxWidth: "100%",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      <Text size="caption" tone="muted">
        共 {filtered.length} / {UI_ICON_LIST.length} 个图标 · 点击任意卡片一键复制按需导入语句
      </Text>
    </div>
  );
}

/* ---------- Calendar（独立内联月历） ---------- */
function PrimitiveCalendarDemo() {
  const [mode, setMode] = useState<"single" | "range" | "mini">("single");
  const [single, setSingle] = useState<CalendarValue>("2026-12-08");
  const [range, setRange] = useState<CalendarValue>([
    "2026-12-10",
    "2026-12-16",
  ]);

  const markers = {
    "2026-12-03": "brand" as const,
    "2026-12-08": ["brand", "success"] as const,
    "2026-12-12": "warning" as const,
    "2026-12-18": ["brand", "warning", "danger"] as const,
    "2026-12-24": "success" as const,
  };

  return (
    <div style={{ display: "grid", gap: 14, justifyItems: "center" }}>
      <SegmentedControl
        value={mode}
        onValueChange={(v) => setMode(v as "single" | "range" | "mini")}
        size="sm"
        options={[
          { value: "single", label: "年月快选 + 事件标记" },
          { value: "mini", label: "侧栏迷你月历" },
          { value: "range", label: "区间选择" },
        ]}
      />

      {mode === "single" && (
        <Calendar
          value={single}
          onValueChange={setSingle}
          defaultMonth="2026-12"
          captionLayout="dropdown"
          showTodayButton
          markers={markers}
          footer={
            <Text size="caption" tone="muted" style={{ fontVariantNumeric: "tabular-nums" }}>
              已选：{typeof single === "string" ? single : "未选择"}
            </Text>
          }
        />
      )}

      {mode === "mini" && (
        <div style={{ width: 240 }}>
          <Calendar
            size="sm"
            value={single}
            onValueChange={setSingle}
            defaultMonth="2026-12"
            showTodayButton
            markers={markers}
          />
        </div>
      )}

      {mode === "range" && (
        <Calendar
          mode="range"
          value={range}
          onValueChange={setRange}
          defaultMonth="2026-12"
          footer={
            <Text size="caption" tone="muted" style={{ fontVariantNumeric: "tabular-nums" }}>
              {Array.isArray(range) && range.length === 2
                ? `${range[0]} → ${range[1]}`
                : "点击起止日期"}
            </Text>
          }
        />
      )}
    </div>
  );
}

/* ---------- TagsInput（自由文本标签输入） ---------- */
function PrimitiveTagsInputDemo() {
  const [emails, setEmails] = useState<string[]>([
    "alice@lec.studio",
    "bob@lec.studio",
  ]);
  const [rejectMsg, setRejectMsg] = useState<string | null>(null);
  const [domains, setDomains] = useState<string[]>([
    "lec.studio",
    "orbit.lec.studio",
  ]);

  return (
    <div style={{ display: "grid", gap: 16, width: "100%", maxWidth: 460 }}>
      <Field invalid={Boolean(rejectMsg)}>
        <FieldLabel>批量邀请协作者邮箱</FieldLabel>
        <TagsInput
          value={emails}
          onValueChange={(next) => {
            setEmails(next);
            setRejectMsg(null);
          }}
          onInputChange={() => {
            if (rejectMsg) setRejectMsg(null);
          }}
          maxTags={6}
          placeholder="输入邮箱后回车，或直接粘贴逗号/换行分隔列表…"
          validate={(tag) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tag) ||
            `「${tag}」不是有效邮箱地址，请输入如 name@example.com`
          }
          onReject={(_val, _reason, msg) => setRejectMsg(msg ?? "输入无效")}
          invalid={Boolean(rejectMsg)}
        />
        {rejectMsg ? (
          <FieldError match>{rejectMsg}</FieldError>
        ) : (
          <FieldDescription>
            支持逗号、分号或回车提交与批量粘贴拆分；空输入框按 Backspace 选中并删除末位标签。
          </FieldDescription>
        )}
      </Field>

      <Field>
        <FieldLabel>SSO 允许登录域名（紧凑尺寸 sm）</FieldLabel>
        <TagsInput
          size="sm"
          value={domains}
          onValueChange={setDomains}
          placeholder="输入域名如 example.com…"
        />
      </Field>
    </div>
  );
}

/* ---------- CopyButton（一键复制按钮） ---------- */
function PrimitiveCopyButtonDemo() {
  const token = "lec_live_sk_98a4f2c7e1b04d3a8f12";

  return (
    <div style={{ display: "grid", gap: 14, width: "100%", maxWidth: 460 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          padding: "8px 10px 8px 12px",
          border: "1px solid var(--lg-border-strong)",
          borderRadius: "var(--lg-radius-sm)",
          background: "var(--lg-surface)",
        }}
      >
        <Code>{token}</Code>
        <CopyButton
          value={token}
          variant="ghost"
          size="sm"
          onCopied={() => toast.success("API 密钥已复制到剪贴板")}
        />
      </div>

      <div className={styles.row}>
        <CopyButton
          value="pnpm add @lec-space/ui"
          label="复制安装命令"
          copiedLabel="已复制命令"
          size="md"
        />
        <CopyButton
          value="https://lec-org.github.io/lec-ui/"
          variant="secondary"
          shape="pill"
          label="复制链接"
          copiedLabel="已复制"
          size="md"
        />
        <CopyButton value="LEC-2026-RECOVERY-8829">
          {({ copied, copy }) => (
            <Button
              size="md"
              variant={copied ? "secondary" : "primary"}
              onClick={copy}
            >
              {copied ? "已复制恢复码 ✓" : "Render-Prop 自定义"}
            </Button>
          )}
        </CopyButton>
      </div>
    </div>
  );
}

/* ---------- Steps（流程步骤向导） ---------- */
function PrimitiveStepsDemo() {
  const [active, setActive] = useState(1);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
    "horizontal",
  );

  return (
    <div style={{ display: "grid", gap: 16, width: "100%", maxWidth: 640 }}>
      <div className={styles.row} style={{ justifyContent: "space-between" }}>
        <SegmentedControl
          size="sm"
          value={orientation}
          onValueChange={(v) =>
            setOrientation(v as "horizontal" | "vertical")
          }
          options={[
            { value: "horizontal", label: "水平向导" },
            { value: "vertical", label: "垂直向导" },
          ]}
        />
        <ButtonGroup attached={false}>
          <Button
            size="sm"
            disabled={active <= 0}
            onClick={() => setActive((s) => Math.max(0, s - 1))}
          >
            上一步
          </Button>
          <Button
            size="sm"
            variant="primary"
            onClick={() => setActive((s) => (s >= 3 ? 0 : s + 1))}
          >
            {active >= 3 ? "重新演示" : active === 2 ? "完成配置" : "下一步"}
          </Button>
        </ButtonGroup>
      </div>

      <Steps
        value={active}
        onValueChange={setActive}
        orientation={orientation}
        allowClickSelect="completed"
        completedContent={
          <Text size="ui" weight="medium">
            两步验证已全部启用，恢复密钥已安全备份。
          </Text>
        }
      >
        <Step title="绑定验证器" description="扫码添加 TOTP">
          <Text size="ui" tone="muted">
            请使用 1Password 或 Apple 密码 App 扫描页面二维码以绑定动态口令。
          </Text>
        </Step>
        <Step title="核验动态码" description="输入 6 位验证码">
          <Text size="ui" tone="muted">
            输入验证器当前显示的 6 位数字验证码，确认设备时钟同步无误。
          </Text>
        </Step>
        <Step title="保存恢复码" description="备份 10 组恢复码">
          <Text size="ui" tone="muted">
            请妥善保存一次性恢复码，设备丢失时可用于安全找回账号权限。
          </Text>
        </Step>
      </Steps>
    </div>
  );
}

/* ---------- Collapse（无框体平滑折叠容器） ---------- */
function PrimitiveCollapseDemo() {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showPayload, setShowPayload] = useState(true);

  return (
    <div style={{ display: "grid", gap: 14, width: "100%", maxWidth: 460 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <Text size="ui" weight="medium">
          开启自定义 Webhook 签名校验
        </Text>
        <Switch
          checked={showAdvanced}
          onCheckedChange={setShowAdvanced}
          aria-label="开启自定义 Webhook 签名校验"
        />
      </div>

      <Collapse open={showAdvanced}>
        <div
          style={{
            display: "grid",
            gap: 10,
            padding: 12,
            border: "1px solid var(--lg-border)",
            borderRadius: "var(--lg-radius-sm)",
            background: "var(--lg-surface)",
          }}
        >
          <Field>
            <FieldLabel>签名密钥（HMAC-SHA256）</FieldLabel>
            <Input size="sm" placeholder="whsec_..." />
          </Field>
          <Text size="caption" tone="muted">
            收起态自动施加 inert，避免隐藏表单项被 Tab 键盘焦点误触。
          </Text>
        </div>
      </Collapse>

      <div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setShowPayload((v) => !v)}
        >
          {showPayload ? "收起审计事件 JSON" : "展开审计事件 JSON"}
        </Button>
        <Collapse open={showPayload}>
          <pre
            style={{
              margin: "10px 0 0",
              padding: 12,
              borderRadius: "var(--lg-radius-sm)",
              border: "1px solid var(--lg-border)",
              background: "var(--lg-muted)",
              fontFamily: "var(--lg-font-mono)",
              fontSize: "var(--lg-text-caption)",
              overflowX: "auto",
            }}
          >
            {JSON.stringify(
              {
                event: "space.member.invited",
                actor: "alice@lec.studio",
                role: "editor",
              },
              null,
              2,
            )}
          </pre>
        </Collapse>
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
  FloatingPanel,
} from "@lec-space/ui/dialog";
import { Field, FieldLabel } from "@lec-space/ui/field";
import { Input } from "@lec-space/ui/input";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 12 }}>
      <Dialog>
        <DialogTrigger>打开模态对话框</DialogTrigger>
        <DialogBackdrop />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>发布组件库快照</DialogTitle>
            <DialogDescription>支持异步关闭确认。</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel>版本号</FieldLabel>
            <Input defaultValue="0.6.0-beta.1" />
          </Field>
          <DialogFooter>
            <DialogClose variant="ghost">取消</DialogClose>
            <DialogClose variant="primary" action={() => submitRelease()}>
              确认发布
            </DialogClose>
          </DialogFooter>
          <DialogClose variant="icon" aria-label="关闭弹窗" />
        </DialogContent>
      </Dialog>

      <FloatingPanel>
        <DialogTrigger>非模态查找条（不锁页面）</DialogTrigger>
        <DialogContent size="sm" placement="bottom-end" edgeOffset={24}>
          <DialogHeader>
            <DialogTitle>页内查找与替换</DialogTitle>
            <DialogDescription>
              非模态浮动面板：打开期间仍可自由滚动与点击页面正文，按 Esc 关闭。
            </DialogDescription>
          </DialogHeader>
          <Input size="sm" defaultValue="Liquid Glass" placeholder="输入关键词…" />
          <DialogFooter>
            <DialogClose variant="ghost">关闭</DialogClose>
            <DialogClose variant="primary">下一个</DialogClose>
          </DialogFooter>
        </DialogContent>
      </FloatingPanel>
    </div>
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
    source: `import { Avatar, AvatarGroup } from "@lec-space/ui/avatar";

export function Example() {
  return (
    <div style={{ display: "grid", gap: 16, justifyItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Avatar size="sm" fallback="LQ" />
        <Avatar size="md" fallback="CM" />
        <Avatar size="lg" shape="rounded" fallback="ZY" />
        <Avatar size="xl" fallback="LG" />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <AvatarGroup size="md" max={4}>
          <Avatar fallback="AL" />
          <Avatar fallback="BM" />
          <Avatar fallback="CK" />
          <Avatar fallback="DW" />
          <Avatar fallback="EN" />
          <Avatar fallback="FX" />
        </AvatarGroup>

        <AvatarGroup size="sm" max={3} total={12} shape="rounded">
          <Avatar fallback="林" />
          <Avatar fallback="陈" />
          <Avatar fallback="周" />
        </AvatarGroup>
      </div>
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
    source: `import {
  Button,
  ButtonGroup,
  CloseButton,
  IconButton,
} from "@lec-space/ui/plain-button";
import { Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight } from "lucide-react";

export function Example() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <Button>默认描边</Button>
        <Button variant="primary" onClick={() => saveAsync()}>主操作</Button>
        <Button variant="secondary" shape="pill">次级药丸</Button>
        <Button variant="ghost">幽灵按钮</Button>
        <Button variant="destructive">删除</Button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <ButtonGroup aria-label="文本样式">
          <IconButton size="sm" active aria-label="加粗"><Bold /></IconButton>
          <IconButton size="sm" aria-label="斜体"><Italic /></IconButton>
          <IconButton size="sm" aria-label="下划线"><Underline /></IconButton>
        </ButtonGroup>

        <ButtonGroup aria-label="对齐方式">
          <IconButton size="sm" active aria-label="左对齐"><AlignLeft /></IconButton>
          <IconButton size="sm" aria-label="居中对齐"><AlignCenter /></IconButton>
          <IconButton size="sm" aria-label="右对齐"><AlignRight /></IconButton>
        </ButtonGroup>

        <CloseButton size="sm" aria-label="关闭面板" />
      </div>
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
    <Combobox defaultValue="suwanqing">
      <ComboboxControl>
        <ComboboxInput placeholder="搜索成员姓名…" />
        <ComboboxClear />
        <ComboboxTrigger />
      </ComboboxControl>
      <ComboboxContent>
        <ComboboxList>
          <ComboboxItem value="suwanqing" label="苏晚晴">
            <ComboboxItemText>苏晚晴</ComboboxItemText>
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
  { id: "suwanqing", name: "苏晚晴", description: "@su.wanqing", roleLabel: "前端" },
  { id: "chenmingyuan", name: "陈明远", description: "@chen.my", roleLabel: "作者" },
  { id: "zhouxubai", name: "周叙白", description: "@zhou.xb", roleLabel: "队长" },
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
      <Mention name="陈明远" roleLabel="负责人" onClick={() => {}} />
      <MentionGroup
        maxVisible={4}
        items={[
          { id: "1", name: "陈明远", roleLabel: "作者" },
          { id: "2", name: "苏晚晴", tone: "success" },
          { id: "3", name: "周叙白", tone: "warning" },
          { id: "4", name: "顾清晏" },
          { id: "5", name: "许知微", tone: "neutral" },
        ]}
      />
    </>
  );
}`,
  },
  "primitive-skeleton": {
    Component: PrimitiveSkeletonDemo,
    source: `import { Skeleton, SkeletonGroup } from "@lec-space/ui/skeleton";

export function Example({ loading }: { loading: boolean }) {
  return (
    <SkeletonGroup
      loading={loading}
      label="正在加载文档摘要"
      fallback={
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Skeleton variant="circle" width={40} height={40} />
          <Skeleton variant="text" lines={3} />
          <Skeleton variant="rect" height={88} />
        </div>
      }
    >
      <p>已加载完成的真实内容</p>
    </SkeletonGroup>
  );
}`,
  },
  "primitive-accordion": {
    Component: PrimitiveAccordionDemo,
    source: `import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Disclosure,
  DisclosureContent,
  DisclosureTrigger,
} from "@lec-space/ui/accordion";

export function Example() {
  return (
    <>
      <Accordion defaultValue={["appearance"]} variant="bordered">
        <AccordionItem value="appearance">
          <AccordionTrigger meta="跟随系统">外观与深色模式</AccordionTrigger>
          <AccordionContent>支持浅色、深色与 Display P3 渐进增强。</AccordionContent>
        </AccordionItem>
      </Accordion>
      <Disclosure bordered>
        <DisclosureTrigger>高级开发者选项</DisclosureTrigger>
        <DisclosureContent>单节独立折叠内容。</DisclosureContent>
      </Disclosure>
    </>
  );
}`,
  },
  "primitive-dropdown-menu": {
    Component: PrimitiveDropdownMenuDemo,
    source: `import { Button } from "@lec-space/ui/plain-button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@lec-space/ui/plain-dropdown-menu";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="secondary">文档操作</Button>} />
      <DropdownMenuContent align="start">
        <DropdownMenuItem shortcutHint="⌘R" onSelect={() => {}}>重命名文档</DropdownMenuItem>
        <DropdownMenuCheckboxItem defaultChecked>显示标尺</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive shortcutHint="⌘⌫" onSelect={() => {}}>移到废纸篓</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
  },
  "primitive-context-menu": {
    Component: PrimitiveContextMenuDemo,
    source: `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@lec-space/ui/context-menu";

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <div>在此区域点击右键或按 Shift+F10</div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem shortcutHint="⇧⌘C" onSelect={() => {}}>复制共享链接</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem destructive shortcutHint="⌘⌫" onSelect={() => {}}>删除卡片</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,
  },
  "primitive-command-palette": {
    Component: PrimitiveCommandPaletteDemo,
    source: `import { useState } from "react";
import {
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPalette,
} from "@lec-space/ui/command-palette";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <CommandPalette open={open} onOpenChange={setOpen} shortcut="mod+k" onAction={console.log}>
      <CommandInput placeholder="搜索命令、页面或操作…" />
      <CommandList>
        <CommandGroup>
          <CommandGroupLabel>快捷操作</CommandGroupLabel>
          <CommandItem value="新建设计文档" shortcutHint="⌘N" />
          <CommandItem value="打开偏好设置" shortcutHint="⌘," />
        </CommandGroup>
      </CommandList>
      <CommandEmpty />
      <CommandFooter />
    </CommandPalette>
  );
}`,
  },
  "primitive-popover": {
    Component: PrimitivePopoverTipDemo,
    source: `import { Button } from "@lec-space/ui/plain-button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Tip,
} from "@lec-space/ui/plain-popover";

export function Example() {
  return (
    <>
      <Popover>
        <PopoverTrigger render={<Button variant="secondary">查看帮助</Button>} />
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>桌面快捷键</PopoverTitle>
            <PopoverClose />
          </PopoverHeader>
          <PopoverDescription>按 ⌘K 快速搜索任意命令与页面。</PopoverDescription>
          <PopoverFooter>
            <PopoverClose render={<Button size="sm" variant="primary">知道了</Button>} />
          </PopoverFooter>
        </PopoverContent>
      </Popover>

      <Tip
        storageKey="tip-cmd-palette"
        title="情境微提示"
        description="用户关闭后会记住状态，不再重复打扰。"
      />
    </>
  );
}`,
  },
  "primitive-breadcrumb": {
    Component: PrimitiveBreadcrumbDemo,
    source: `import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@lec-space/ui/breadcrumb";

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbItem><BreadcrumbLink onClick={() => {}}>工作区</BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbEllipsis onClick={() => {}} /></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink onClick={() => {}}>模式组件</BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbPage>面包屑导航</BreadcrumbPage></BreadcrumbItem>
    </Breadcrumb>
  );
}`,
  },
  "primitive-tree": {
    Component: PrimitiveTreeDemo,
    source: `import { useState } from "react";
import { Tree, TreeItem } from "@lec-space/ui/tree";

export function Example() {
  const [selected, setSelected] = useState<string | null>("command-palette");
  return (
    <Tree value={selected} onValueChange={setSelected} defaultExpanded={["packages", "primitives"]}>
      <TreeItem value="packages" title="packages/ui">
        <TreeItem value="primitives" title="primitives">
          <TreeItem value="command-palette" title="command-palette.tsx" />
          <TreeItem value="tree" title="tree.tsx" />
        </TreeItem>
      </TreeItem>
    </Tree>
  );
}`,
  },
  "primitive-split-view": {
    Component: PrimitiveSplitViewDemo,
    source: `import { SplitHandle, SplitPane, SplitView } from "@lec-space/ui/split-view";

export function Example() {
  return (
    <div style={{ height: 240 }}>
      <SplitView bordered defaultLayout={[28, 46, 26]}>
        <SplitPane minSize={18}>侧栏大纲</SplitPane>
        <SplitHandle />
        <SplitPane minSize={30}>中央正文</SplitPane>
        <SplitHandle />
        <SplitPane minSize={18}>Inspector 检查器</SplitPane>
      </SplitView>
    </div>
  );
}`,
  },
  "primitive-tabs": {
    Component: PrimitiveTabsDemo,
    source: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@lec-space/ui/plain-tabs";

export function Example() {
  return (
    <Tabs defaultValue="general">
      <TabsList variant="underline">
        <TabsTrigger value="general">通用设置</TabsTrigger>
        <TabsTrigger value="appearance">外观主题</TabsTrigger>
        <TabsTrigger value="shortcuts">快捷键</TabsTrigger>
      </TabsList>
      <TabsContent value="general">通用设置内容</TabsContent>
      <TabsContent value="appearance">外观主题内容</TabsContent>
      <TabsContent value="shortcuts">快捷键内容</TabsContent>
    </Tabs>
  );
}`,
  },
  "primitive-otp-input": {
    Component: PrimitiveOTPInputDemo,
    source: `import { useState } from "react";
import { OTPInput } from "@lec-space/ui/otp-input";
import { toast } from "@lec-space/ui/toast";

export function Example() {
  const [code, setCode] = useState("");
  return (
    <OTPInput
      value={code}
      onValueChange={setCode}
      onValueCommit={(val) => toast.success(\`验证码已提交：\${val}\`)}
      maxLength={6}
    />
  );
}`,
  },
  "primitive-rating": {
    Component: PrimitiveRatingDemo,
    source: `import { useState } from "react";
import { Rating } from "@lec-space/ui/rating";

export function Example() {
  const [score, setScore] = useState(4.5);
  return (
    <Rating
      size="lg"
      step={0.5}
      value={score}
      onValueChange={(next) => setScore(next ?? 0)}
      showValue
      aria-label="本次交互体验评分"
    />
  );
}`,
  },
  "primitive-carousel": {
    Component: PrimitiveCarouselDemo,
    source: `import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
} from "@lec-space/ui/carousel";

export function Example() {
  return (
    <Carousel aria-label="亮点轮播">
      <CarouselViewport>
        <CarouselContent>
          <CarouselItem>第一张卡片</CarouselItem>
          <CarouselItem>第二张卡片</CarouselItem>
          <CarouselItem>第三张卡片</CarouselItem>
        </CarouselContent>
      </CarouselViewport>
      <CarouselControls>
        <CarouselIndicators />
        <div>
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </CarouselControls>
    </Carousel>
  );
}`,
  },
  "primitive-scroll-area": {
    Component: PrimitiveScrollAreaDemo,
    source: `import { ScrollArea } from "@lec-space/ui/scroll-area";

export function Example() {
  return (
    <ScrollArea bordered scrollEdge style={{ height: 220 }}>
      <div style={{ padding: 14 }}>
        {/* 长列表或侧栏大纲内容 */}
      </div>
    </ScrollArea>
  );
}`,
  },
  "primitive-undo": {
    Component: PrimitiveUndoDemo,
    source: `import { Button } from "@lec-space/ui/plain-button";
import { useUndo } from "@lec-space/ui/undo";

export function Example() {
  const { value, commitWithToast, undo, redo, canUndo, canRedo } = useUndo(
    ["项目 A", "项目 B"],
    { shortcuts: true },
  );

  return (
    <>
      <Button disabled={!canUndo} onClick={undo}>撤销</Button>
      <Button disabled={!canRedo} onClick={redo}>重做</Button>
      {value.map((item) => (
        <Button
          key={item}
          onClick={() =>
            commitWithToast(
              (prev) => prev.filter((x) => x !== item),
              \`已删除「\${item}」\`,
            )
          }
        >
          删除 {item}
        </Button>
      ))}
    </>
  );
}`,
  },
  "primitive-slider": {
    Component: PrimitiveSliderDemo,
    source: `import { useState } from "react";
import { Slider } from "@lec-space/ui/plain-slider";

export function Example() {
  const [range, setRange] = useState<number[]>([20, 76]);
  return (
    <Slider
      label="筛选区间"
      value={range}
      onValueChange={(next) => Array.isArray(next) && setRange(next)}
      showValue
      format={(v) => \`¥\${v}\`}
    />
  );
}`,
  },
  "primitive-toggle": {
    Component: PrimitiveToggleDemo,
    source: `import { Bold, Italic, Underline } from "lucide-react";
import { Toggle, ToggleGroup } from "@lec-space/ui/toggle";

export function Example() {
  return (
    <ToggleGroup multiple defaultValue={["bold"]} aria-label="文本样式">
      <Toggle value="bold" icon={<Bold />} aria-label="加粗" />
      <Toggle value="italic" icon={<Italic />} aria-label="斜体" />
      <Toggle value="underline" icon={<Underline />} aria-label="下划线" />
    </ToggleGroup>
  );
}`,
  },
  "primitive-gauge": {
    Component: PrimitiveGaugeDemo,
    source: `import { ActivityRings, Gauge } from "@lec-space/ui/gauge";

export function Example() {
  return (
    <>
      <Gauge label="团队云空间" value={74} low={60} high={85} valueText="74 / 100 GB" />
      <Gauge variant="arc" label="CPU 负载" value={74} valueText="74%" />
      <ActivityRings
        showLegend
        rings={[
          { label: "开发", value: 88, tone: "danger" },
          { label: "评审", value: 72, tone: "success" },
          { label: "沉淀", value: 64, tone: "brand" },
        ]}
      />
    </>
  );
}`,
  },
  "primitive-color-picker": {
    Component: PrimitiveColorPickerDemo,
    source: `import { useState } from "react";
import { ColorWell } from "@lec-space/ui/color-picker";

export function Example() {
  const [color, setColor] = useState("#007aff");
  return <ColorWell value={color} onValueChange={setColor} showValue showAlpha />;
}`,
  },
  "primitive-time-input": {
    Component: PrimitiveTimeInputDemo,
    source: `import { useState } from "react";
import { TimeInput } from "@lec-space/ui/time-input";

export function Example() {
  const [time, setTime] = useState<string | null>("14:30");
  return <TimeInput value={time} onValueChange={setTime} hourCycle={24} />;
}`,
  },
  "primitive-image": {
    Component: PrimitiveImageDemo,
    source: `import { Image, ImageCropper } from "@lec-space/ui/image";

export function Example({ src }: { src: string }) {
  return (
    <>
      <Image src={src} alt="示例图" aspectRatio="16 / 10" caption="固定纵横比防抖动" />
      <ImageCropper src={src} shape="circle" aspectRatio={1} height={220} />
    </>
  );
}`,
  },
  "primitive-hover-card": {
    Component: PrimitiveHoverCardDemo,
    source: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@lec-space/ui/hover-card";

export function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#profile">@陈明远</HoverCardTrigger>
      <HoverCardContent>设计系统负责人 · 悬停预览富媒体名片</HoverCardContent>
    </HoverCard>
  );
}`,
  },
  "primitive-menubar": {
    Component: PrimitiveMenubarDemo,
    source: `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@lec-space/ui/menubar";

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent align="start">
          <MenubarItem shortcutHint="⌘N">新建文档</MenubarItem>
          <MenubarItem shortcutHint="⌘S">保存</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>编辑</MenubarTrigger>
        <MenubarContent align="start">
          <MenubarItem shortcutHint="⌘Z">撤销</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,
  },
  "primitive-action-sheet": {
    Component: PrimitiveActionSheetDemo,
    source: `import {
  ActionSheet,
  ActionSheetAction,
  ActionSheetCancel,
  ActionSheetContent,
  ActionSheetGroup,
  ActionSheetHeader,
  ActionSheetTitle,
  ActionSheetTrigger,
} from "@lec-space/ui/action-sheet";
import { Button } from "@lec-space/ui/plain-button";

export function Example() {
  return (
    <ActionSheet>
      <ActionSheetTrigger render={<Button>唤出操作表</Button>} />
      <ActionSheetContent>
        <ActionSheetGroup>
          <ActionSheetHeader>
            <ActionSheetTitle>管理文档</ActionSheetTitle>
          </ActionSheetHeader>
          <ActionSheetAction>复制分享链接</ActionSheetAction>
          <ActionSheetAction destructive>删除草稿</ActionSheetAction>
        </ActionSheetGroup>
        <ActionSheetCancel>取消</ActionSheetCancel>
      </ActionSheetContent>
    </ActionSheet>
  );
}`,
  },
  "primitive-calendar": {
    Component: PrimitiveCalendarDemo,
    source: `import { useState } from "react";
import { Calendar, type CalendarValue } from "@lec-space/ui/calendar";

export function Example() {
  const [date, setDate] = useState<CalendarValue>("2026-12-08");
  return (
    <Calendar
      value={date}
      onValueChange={setDate}
      captionLayout="dropdown"
      showTodayButton
      markers={{
        "2026-12-08": ["brand", "success"],
        "2026-12-18": ["brand", "warning", "danger"],
      }}
    />
  );
}`,
  },
  "primitive-tags-input": {
    Component: PrimitiveTagsInputDemo,
    source: `import { useState } from "react";
import { TagsInput } from "@lec-space/ui/tags-input";

export function Example() {
  const [emails, setEmails] = useState(["alice@lec.studio"]);
  return (
    <TagsInput
      value={emails}
      onValueChange={setEmails}
      maxTags={6}
      placeholder="输入邮箱后回车或粘贴批量列表…"
      validate={(tag) =>
        /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(tag) || "请输入有效邮箱"
      }
    />
  );
}`,
  },
  "primitive-copy-button": {
    Component: PrimitiveCopyButtonDemo,
    source: `import { CopyButton } from "@lec-space/ui/copy-button";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <CopyButton value="pnpm add @lec-space/ui" label="复制命令" copiedLabel="已复制" />
      <CopyButton value="lec_live_sk_98a4f2c7" variant="ghost" />
    </div>
  );
}`,
  },
  "primitive-steps": {
    Component: PrimitiveStepsDemo,
    source: `import { useState } from "react";
import { Step, Steps } from "@lec-space/ui/steps";

export function Example() {
  const [step, setStep] = useState(1);
  return (
    <Steps value={step} onValueChange={setStep} allowClickSelect="completed">
      <Step title="绑定验证器" description="扫码添加 TOTP 密钥" />
      <Step title="核验动态码" description="输入 6 位验证码" />
      <Step title="保存恢复码" description="离线备份应急密钥" />
    </Steps>
  );
}`,
  },
  "primitive-collapse": {
    Component: PrimitiveCollapseDemo,
    source: `import { useState } from "react";
import { Collapse } from "@lec-space/ui/collapse";
import { Button } from "@lec-space/ui/plain-button";

export function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button size="sm" onClick={() => setOpen((v) => !v)}>
        {open ? "收起高级选项" : "展开高级选项"}
      </Button>
      <Collapse open={open}>
        <div style={{ paddingTop: 12 }}>仅展开时可聚焦并参与 Tab 顺序。</div>
      </Collapse>
    </div>
  );
}`,
  },
  "primitive-icons": {
    Component: PrimitiveIconsDemo,
    source: `import {
  CheckCircleIcon,
  ChevronRightIcon,
  SearchIcon,
  StarIcon,
  XIcon,
} from "@lec-space/ui/icons";

export function Example() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <SearchIcon size={16} />
      <ChevronRightIcon size={16} />
      <CheckCircleIcon size={18} />
      <StarIcon size={18} filled />
      <XIcon size={16} />
    </div>
  );
}`,
  },
};
