import { Globe, Info, Trash2, Zap } from "lucide-react";
import { useState } from "react";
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
};
