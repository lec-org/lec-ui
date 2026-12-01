import { Bell, Mail } from "lucide-react";
import { useState } from "react";
import {
  Form,
  FormActions,
  FormSection,
  FormSubscribe,
  SchemaForm,
  useForm,
  type SchemaFieldItem,
} from "../../src/form";
import { Avatar } from "../../src/primitives/avatar";
import { Badge } from "../../src/primitives/badge";
import { Button } from "../../src/primitives/button";
import { Checkbox, CheckboxGroup } from "../../src/primitives/checkbox";
import {
  DatePicker,
  DateRangePicker,
  type DateRangeValue,
} from "../../src/primitives/date-picker";
import {
  FileInput,
  formatFileSize,
  type FileRejection,
} from "../../src/primitives/file-input";
import { NumberInput } from "../../src/primitives/number-input";
import { PasswordInput } from "../../src/primitives/password-input";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import { Select } from "../../src/primitives/select";
import { Switch } from "../../src/primitives/switch";
import { Tag } from "../../src/primitives/tag";
import styles from "./demos.module.scss";
import type { DemoEntry } from "./glass-demos";

/* ============================================================================
 * 7 个新增零 WebGL 表单基础原语演示
 * ========================================================================== */

function PlainCheckboxDemo() {
  const [checked, setChecked] = useState(true);
  const [roles, setRoles] = useState<string[]>(["read", "deploy"]);

  return (
    <div className={styles.col} style={{ width: "100%", maxWidth: 420, gap: 16 }}>
      <Checkbox
        checked={checked}
        onCheckedChange={(next) => setChecked(next === true)}
        label="我已阅读并同意服务条款"
        description="开启后即可在生产集群发布新版本"
      />
      <CheckboxGroup
        orientation="horizontal"
        value={roles}
        onValueChange={setRoles}
        options={[
          { value: "read", label: "只读查看" },
          { value: "write", label: "配置编辑" },
          { value: "deploy", label: "线上发布" },
          { value: "admin", label: "超管审计", disabled: true },
        ]}
      />
      <div className={styles.hint}>
        当前已勾选权限：{roles.length > 0 ? roles.join(" / ") : "无"}
      </div>
    </div>
  );
}

function PlainSwitchDemo() {
  const [autoDeploy, setAutoDeploy] = useState(true);
  const [auditLog, setAuditLog] = useState(false);

  return (
    <div className={styles.col} style={{ width: "100%", maxWidth: 380, gap: 14 }}>
      <Switch
        checked={autoDeploy}
        onCheckedChange={setAutoDeploy}
        label="合并主干后自动部署"
        description="推送至 main 分支时触发流水线构建"
      />
      <Switch
        size="sm"
        checked={auditLog}
        onCheckedChange={setAuditLog}
        label="记录详细审计日志（sm 紧凑）"
      />
      <Switch disabled defaultChecked label="强制 HTTPS 加密（已锁定）" />
    </div>
  );
}

function PlainSelectDemo() {
  const [region, setRegion] = useState<string | null>("cn-east");

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <Select
        value={region}
        onValueChange={setRegion}
        placeholder="请选择部署区域…"
        options={[
          { value: "cn-east", label: "华东 · 上海一区", description: "低延迟主集群" },
          { value: "cn-north", label: "华北 · 北京二区", description: "多可用区容灾" },
          { value: "ap-sg", label: "亚太 · 新加坡", description: "跨境加速节点" },
          { value: "us-west", label: "美西 · 硅谷", disabled: true, description: "维护中" },
        ]}
      />
      <div className={styles.demoStatus}>当前区域：{region ?? "未选择"}</div>
    </div>
  );
}

function NumberInputDemo() {
  const [budget, setBudget] = useState<number | null>(12800);
  const [replicas, setReplicas] = useState<number | null>(4);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <NumberInput
          value={budget}
          onValueChange={setBudget}
          min={0}
          max={1000000}
          step={500}
          prefix="¥"
          suffix="元"
          format={{ maximumFractionDigits: 2 }}
          aria-label="月度预算"
        />
        <NumberInput
          value={replicas}
          onValueChange={setReplicas}
          min={1}
          max={32}
          step={1}
          suffix="节点"
          aria-label="副本数"
        />
      </div>
      <div className={styles.demoStatus}>
        预算：¥{budget ?? 0} · 副本数：{replicas ?? 0}
      </div>
    </div>
  );
}

function PasswordInputDemo() {
  const [secret, setSecret] = useState("lec_live_9821a7f3");

  return (
    <div className={styles.col} style={{ width: "100%", maxWidth: 340, gap: 10 }}>
      <PasswordInput
        value={secret}
        onValueChange={setSecret}
        placeholder="输入 API 密钥或登录密码"
        aria-label="API 密钥"
      />
      <div className={styles.hint}>
        当前字符长度：{secret.length}（切换明文时自动保持光标位置）
      </div>
    </div>
  );
}

function DatePickerDemo() {
  const [date, setDate] = useState<string | null>("2026-12-01");
  const [range, setRange] = useState<DateRangeValue>([
    "2026-12-01",
    "2026-12-07",
  ]);

  return (
    <div className={styles.col} style={{ width: "100%", maxWidth: 420, gap: 14 }}>
      <DatePicker
        value={date}
        onValueChange={setDate}
        presets={[
          { label: "2026-12-01", value: "2026-12-01" },
          { label: "2026-12-15", value: "2026-12-15" },
        ]}
        aria-label="发布日期"
      />
      <DateRangePicker
        value={range}
        onValueChange={setRange}
        presets={[
          { label: "12 月第一周", value: ["2026-12-01", "2026-12-07"] },
          { label: "12 月整月", value: ["2026-12-01", "2026-12-31"] },
        ]}
      />
      <div className={styles.hint}>
        单日：{date ?? "未选"} · 区间：
        {range ? `${range[0]} 至 ${range[1]}` : "未选"}
      </div>
    </div>
  );
}

function FileInputDemo() {
  const [files, setFiles] = useState<File[]>([]);
  const [rejectedMsg, setRejectedMsg] = useState<string | null>(null);

  const handleReject = (rejected: FileRejection[]) => {
    const names = rejected
      .map((r) => `${r.file.name}（${r.reasons.join(", ")}）`)
      .join("；");
    setRejectedMsg(`已拦截不符合规则的文件：${names}`);
  };

  return (
    <div className={styles.col} style={{ width: "100%", maxWidth: 440, gap: 10 }}>
      <FileInput
        multiple
        accept={["image/*", ".pdf", ".json"]}
        maxFiles={3}
        maxSize={5 * 1024 * 1024}
        value={files}
        onValueChange={(next) => {
          setFiles(next);
          setRejectedMsg(null);
        }}
        onReject={handleReject}
      />
      {rejectedMsg && (
        <div className={styles.hint} style={{ color: "var(--lg-danger)" }}>
          {rejectedMsg}
        </div>
      )}
      {files.length > 0 && (
        <div className={styles.hint}>
          已选择 {files.length} 个文件，合计{" "}
          {formatFileSize(files.reduce((acc, f) => acc + f.size, 0))}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * @lec-space/ui/form 完整 B 端表单演示
 * ========================================================================== */

interface ProjectFormValues {
  name: string;
  region: string | null;
  budget: number | null;
  owner: string | null;
  scheduleRange: DateRangeValue;
  enableCustomDomain: boolean;
  customDomain: string;
  env: "prod" | "staging" | "dev";
  capabilities: string[];
  replicas: number;
  cpuLimit: number;
  notes: string;
}

const REGION_OPTIONS = [
  { value: "cn-east", label: "华东 · 上海一区", description: "主力低延迟机房" },
  { value: "cn-north", label: "华北 · 北京二区", description: "高可用多活" },
  { value: "ap-sg", label: "亚太 · 新加坡", description: "海外加速" },
] as const;

const OWNER_OPTIONS = [
  { value: "chenmingyuan", label: "陈明远（@chen.my）" },
  { value: "suwanqing", label: "苏晚晴（@su.wanqing）" },
  { value: "zhouxubai", label: "周叙白（@zhou.xb）" },
  { value: "guqingyan", label: "顾清晏（@gu.qy）" },
] as const;

function FormHeroDemo() {
  const [readOnly, setReadOnly] = useState(false);
  const [submittedJson, setSubmittedJson] = useState<string | null>(null);

  const form = useForm<ProjectFormValues, Record<string, unknown>>({
    defaultValues: {
      name: "",
      region: "cn-east",
      budget: 24000,
      owner: "chenmingyuan",
      scheduleRange: ["2026-12-01", "2026-12-31"],
      enableCustomDomain: true,
      customDomain: "orbit.lec.space",
      env: "prod",
      capabilities: ["cdn", "waf"],
      replicas: 3,
      cpuLimit: 60,
      notes: "用于冬季大促期间的弹性扩容配置。",
    },
    onSubmit: async ({ value }) => {
      // 模拟异步接口请求，自动触发 SubmitButton 旋转指示器与防连点
      await new Promise((resolve) => window.setTimeout(resolve, 750));
      setSubmittedJson(JSON.stringify(value, null, 2));
    },
  });

  return (
    <div style={{ width: "100%", maxWidth: 740, display: "flex", flexDirection: "column", gap: 14 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <Switch
          size="sm"
          checked={readOnly}
          onCheckedChange={setReadOnly}
          label="切换只读详情态（Read-Only View）"
        />
        <FormSubscribe
          form={form}
          selector={(s) => ({
            isDirty: s.isDirty,
            attempts: s.submissionAttempts,
          })}
        >
          {({ isDirty, attempts }) => (
            <div style={{ display: "flex", gap: 6 }}>
              <Tag size="sm" tone={isDirty ? "warning" : "neutral"}>
                {isDirty ? "有未保存修改" : "内容未改动"}
              </Tag>
              {attempts > 0 && (
                <Tag size="sm" tone="brand">
                  已尝试提交 {attempts} 次
                </Tag>
              )}
            </div>
          )}
        </FormSubscribe>
      </div>

      <Form form={form} columns={2} readOnly={readOnly}>
        <FormSection
          variant="card"
          title="基础项目信息"
          description="尝试直接点击「创建项目」触发校验并自动聚焦首个非法字段"
        >
          <form.Text
            name="name"
            label="项目名称"
            required
            clearable
            placeholder="例如：LEC Orbit 控制台"
            validators={{
              onChange: ({ value }: { value: string }) =>
                !value.trim()
                  ? "项目名称不能为空"
                  : value.trim().length < 2
                    ? "至少输入 2 个字符"
                    : undefined,
            }}
          />
          <form.Select
            name="region"
            label="部署区域"
            required
            options={REGION_OPTIONS}
            validators={{
              onSubmit: ({ value }: { value: string | null }) =>
                !value ? "请选择部署区域" : undefined,
            }}
          />
          <form.Combobox
            name="owner"
            label="项目负责人"
            options={OWNER_OPTIONS}
            placeholder="输入姓名或账号检索…"
          />
          <form.Number
            name="budget"
            label="月度预算上限"
            prefix="¥"
            suffix="元"
            min={0}
            step={1000}
            format={{ maximumFractionDigits: 0 }}
          />
          <form.DateRangePicker
            name="scheduleRange"
            label="生效周期（提交时自动拆分为 startDate / endDate）"
            colSpan="full"
            transformTo={(range) => ({
              startDate: range?.[0] ?? null,
              endDate: range?.[1] ?? null,
            })}
          />
        </FormSection>

        <FormSection
          variant="card"
          title="运行策略与细粒度联动"
          description="通过 FormSubscribe 仅局部重渲染联动字段，零黑盒字符串表达式"
          collapsible
        >
          <form.SegmentedControl
            name="env"
            label="目标环境"
            options={[
              { value: "prod", label: "生产 Prod" },
              { value: "staging", label: "预发 Staging" },
              { value: "dev", label: "开发 Dev" },
            ]}
          />
          <form.Stepper name="replicas" label="常驻副本数" min={1} max={16} />
          <form.Switch
            name="enableCustomDomain"
            label="自定义域名"
            switchLabel="开启独立 HTTPS 域名接入"
          />
          <FormSubscribe
            form={form}
            selector={(s) => Boolean(s.values.enableCustomDomain)}
          >
            {(enabled) =>
              enabled ? (
                <form.Text
                  name="customDomain"
                  label="绑定域名"
                  required
                  prefix="https://"
                  placeholder="app.example.com"
                  validators={{
                    onChange: ({ value }: { value: string }) =>
                      !value.includes(".") ? "请输入有效域名" : undefined,
                  }}
                />
              ) : null
            }
          </FormSubscribe>
          <form.CheckboxGroup
            name="capabilities"
            label="安全与加速能力"
            colSpan="full"
            options={[
              { value: "cdn", label: "全球边缘 CDN" },
              { value: "waf", label: "WAF 防护" },
              { value: "trace", label: "全链路 Trace" },
            ]}
          />
          <form.Slider
            name="cpuLimit"
            label="自动扩容 CPU 阈值"
            min={20}
            max={95}
            step={5}
            unit="%"
            colSpan="full"
          />
          <form.Textarea
            name="notes"
            label="变更备注"
            colSpan="full"
            rows={2}
            placeholder="补充审批背景或回滚说明…"
          />
        </FormSection>

        {!readOnly && (
          <FormActions align="between">
            <form.ResetButton disableWhenPristine>恢复默认</form.ResetButton>
            <form.SubmitButton submittingText="正在提交…">
              创建项目
            </form.SubmitButton>
          </FormActions>
        )}
      </Form>

      {submittedJson && (
        <pre
          style={{
            margin: 0,
            padding: "12px 14px",
            borderRadius: "var(--lg-radius-sm)",
            border: "1px solid var(--lg-border)",
            background: "var(--lg-well)",
            fontSize: 12,
            lineHeight: 1.5,
            overflowX: "auto",
          }}
        >
          {`// 经过 transformTo 出参转换后的最终提交 JSON：\n${submittedJson}`}
        </pre>
      )}
    </div>
  );
}

function FormAppearanceDemo() {
  const [appearance, setAppearance] = useState<"solid" | "glass">("glass");
  const [layout, setLayout] = useState<"vertical" | "horizontal">("horizontal");

  const form = useForm({
    defaultValues: {
      themeMode: "auto" as "auto" | "light" | "dark",
      region: "cn-east" as string | null,
      notifications: true,
      volume: 72,
      telemetry: false,
    },
    onSubmit: async () => {
      await new Promise((r) => window.setTimeout(r, 450));
    },
  });

  return (
    <div style={{ width: "100%", maxWidth: 560, display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        <SegmentedControl
          size="sm"
          shape="pill"
          aria-label="切换材质"
          value={appearance}
          onValueChange={setAppearance}
          options={[
            { value: "solid", label: "Solid 零 WebGL（默认）" },
            { value: "glass", label: "Glass 液态玻璃" },
          ]}
        />
        <SegmentedControl
          size="sm"
          shape="pill"
          aria-label="切换布局"
          value={layout}
          onValueChange={setLayout}
          options={[
            { value: "horizontal", label: "横排标签" },
            { value: "vertical", label: "竖排标签" },
          ]}
        />
      </div>

      <Form
        form={form}
        layout={layout}
        labelWidth={100}
        appearance={appearance}
      >
        <FormSection variant="card" title="偏好设置面板">
          <form.SegmentedControl
            name="themeMode"
            label="外观模式"
            options={[
              { value: "auto", label: "跟随系统" },
              { value: "light", label: "浅色" },
              { value: "dark", label: "深色" },
            ]}
          />
          <form.Select
            name="region"
            label="默认节点"
            options={REGION_OPTIONS}
          />
          <form.Slider
            name="volume"
            label="提示音量"
            min={0}
            max={100}
            unit="%"
          />
          <form.Switch
            name="notifications"
            label="桌面推送"
            switchLabel="构建完成时弹出系统通知"
          />
          <form.Checkbox
            name="telemetry"
            label="匿名诊断"
            checkboxLabel="上传崩溃堆栈以协助改进"
          />
        </FormSection>
        <FormActions>
          <form.SubmitButton submittingText="保存中…">保存设置</form.SubmitButton>
        </FormActions>
      </Form>
    </div>
  );
}

const SCHEMA_FIELDS: SchemaFieldItem[] = [
  {
    name: "title",
    type: "text",
    label: "工单标题",
    required: true,
    placeholder: "一句话概括问题或诉求",
  },
  {
    name: "category",
    type: "select",
    label: "工单类型",
    required: true,
    options: [
      { value: "bug", label: "缺陷反馈" },
      { value: "access", label: "权限申请" },
      { value: "quota", label: "配额扩容" },
    ],
  },
  {
    name: "targetQuota",
    type: "number",
    label: "申请配额（仅扩容可见）",
    hidden: (values) => values.category !== "quota",
    props: { min: 1, max: 500, suffix: "核" },
  },
  {
    name: "priority",
    type: "priorityBadge",
    label: "紧急程度（自定义扩展控件）",
    colSpan: "full",
  },
  {
    name: "dueDate",
    type: "datePicker",
    label: "期望完成日期",
  },
  {
    name: "urgent",
    type: "switch",
    label: "短信提醒",
    props: { switchLabel: "立即通知值班同学" },
  },
];

function FormSchemaDemo() {
  const [result, setResult] = useState<string | null>(null);

  return (
    <div style={{ width: "100%", maxWidth: 640, display: "flex", flexDirection: "column", gap: 12 }}>
      <SchemaForm
        columns={2}
        fields={SCHEMA_FIELDS}
        defaultValues={{
          title: "",
          category: "quota",
          targetQuota: 32,
          priority: "P1",
          dueDate: "2026-12-05",
          urgent: true,
        }}
        components={{
          priorityBadge: ({ value, onChange }) => (
            <SegmentedControl
              size="sm"
              aria-label="选择紧急程度"
              value={String(value ?? "P2")}
              onValueChange={onChange}
              options={[
                { value: "P0", label: "P0 · 阻塞" },
                { value: "P1", label: "P1 · 高优" },
                { value: "P2", label: "P2 · 常规" },
              ]}
            />
          ),
        }}
        submitText="提交工单"
        onSubmit={async ({ value }) => {
          await new Promise((r) => window.setTimeout(r, 400));
          setResult(JSON.stringify(value, null, 2));
        }}
      />
      {result && (
        <pre
          style={{
            margin: 0,
            padding: "10px 12px",
            borderRadius: "var(--lg-radius-sm)",
            border: "1px solid var(--lg-border)",
            background: "var(--lg-well)",
            fontSize: 12,
          }}
        >
          {result}
        </pre>
      )}
    </div>
  );
}

function PlainBadgeDemo() {
  const [unread, setUnread] = useState(3);

  return (
    <div className={styles.col} style={{ width: "100%", maxWidth: 440, gap: 18 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 20 }}>
        <Badge count={unread} ring>
          <Button icon={<Bell size={15} />} aria-label="系统通知">
            通知
          </Button>
        </Badge>
        <Badge count={128} max={99} ring>
          <Button icon={<Mail size={15} />} aria-label="收件箱">
            消息
          </Button>
        </Badge>
        <Badge dot pulse tone="success" placement="bottom-right" overlap="circular" ring>
          <Avatar fallback="陈" size="md" />
        </Badge>
        <Badge content="新" tone="brand" size="sm" ring>
          <Button size="sm">工作台</Button>
        </Badge>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        <span className={styles.hint}>独立行内模式：</span>
        <Badge count={unread} />
        <Badge count={12} tone="brand" />
        <Badge count={108} max={99} tone="warning" />
        <Badge dot pulse tone="success" />
        <Badge content="BETA" tone="neutral" size="sm" />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <Button size="sm" onClick={() => setUnread((n) => n + 1)}>
          +1 条未读
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setUnread(0)}>
          全部已读
        </Button>
      </div>
    </div>
  );
}

export const FORM_AND_INPUT_DEMOS: Record<string, DemoEntry> = {
  "primitive-badge": {
    Component: PlainBadgeDemo,
    source: `import { Bell } from "lucide-react";
import { Avatar } from "@lec-space/ui/avatar";
import { Badge } from "@lec-space/ui/plain-badge";
import { Button } from "@lec-space/ui/plain-button";

export function Example() {
  return (
    <>
      <Badge count={3} ring>
        <Button icon={<Bell size={15} />}>通知</Button>
      </Badge>
      <Badge dot pulse tone="success" placement="bottom-right" overlap="circular" ring>
        <Avatar fallback="陈" />
      </Badge>
      <Badge count={128} max={99} />
    </>
  );
}`,
  },
  "primitive-checkbox": {
    Component: PlainCheckboxDemo,
    source: `import { useState } from "react";
import { Checkbox, CheckboxGroup } from "@lec-space/ui/plain-checkbox";

export function Example() {
  const [roles, setRoles] = useState<string[]>(["read", "deploy"]);
  return (
    <CheckboxGroup
      orientation="horizontal"
      value={roles}
      onValueChange={setRoles}
      options={[
        { value: "read", label: "只读查看" },
        { value: "write", label: "配置编辑" },
        { value: "deploy", label: "线上发布" },
      ]}
    />
  );
}`,
  },
  "primitive-switch": {
    Component: PlainSwitchDemo,
    source: `import { useState } from "react";
import { Switch } from "@lec-space/ui/plain-switch";

export function Example() {
  const [enabled, setEnabled] = useState(true);
  return (
    <Switch
      checked={enabled}
      onCheckedChange={setEnabled}
      label="合并主干后自动部署"
      description="推送至 main 分支时触发流水线构建"
    />
  );
}`,
  },
  "primitive-select": {
    Component: PlainSelectDemo,
    source: `import { useState } from "react";
import { Select } from "@lec-space/ui/plain-select";

export function Example() {
  const [region, setRegion] = useState<string | null>("cn-east");
  return (
    <Select
      value={region}
      onValueChange={setRegion}
      options={[
        { value: "cn-east", label: "华东 · 上海一区", description: "低延迟主集群" },
        { value: "cn-north", label: "华北 · 北京二区", description: "多可用区容灾" },
      ]}
    />
  );
}`,
  },
  "primitive-number-input": {
    Component: NumberInputDemo,
    source: `import { useState } from "react";
import { NumberInput } from "@lec-space/ui/number-input";

export function Example() {
  const [budget, setBudget] = useState<number | null>(12800);
  return (
    <NumberInput
      value={budget}
      onValueChange={setBudget}
      min={0}
      step={500}
      prefix="¥"
      suffix="元"
    />
  );
}`,
  },
  "primitive-password-input": {
    Component: PasswordInputDemo,
    source: `import { PasswordInput } from "@lec-space/ui/password-input";

export function Example() {
  return <PasswordInput placeholder="请输入密码" autoComplete="current-password" />;
}`,
  },
  "primitive-date-picker": {
    Component: DatePickerDemo,
    source: `import { useState } from "react";
import { DatePicker, DateRangePicker, type DateRangeValue } from "@lec-space/ui/date-picker";

export function Example() {
  const [date, setDate] = useState<string | null>("2026-12-01");
  const [range, setRange] = useState<DateRangeValue>(["2026-12-01", "2026-12-07"]);
  return (
    <>
      <DatePicker value={date} onValueChange={setDate} />
      <DateRangePicker value={range} onValueChange={setRange} />
    </>
  );
}`,
  },
  "primitive-file-input": {
    Component: FileInputDemo,
    source: `import { FileInput } from "@lec-space/ui/file-input";

export function Example() {
  return (
    <FileInput
      multiple
      accept={["image/*", ".pdf"]}
      maxFiles={3}
      maxSize={5 * 1024 * 1024}
    />
  );
}`,
  },
  "form-hero": {
    Component: FormHeroDemo,
    source: `import { Form, FormActions, FormSection, FormSubscribe, useForm } from "@lec-space/ui/form";

export function ProjectForm() {
  const form = useForm({
    defaultValues: {
      name: "",
      region: "cn-east" as string | null,
      scheduleRange: ["2026-12-01", "2026-12-31"] as [string, string] | null,
      enableCustomDomain: true,
      customDomain: "orbit.lec.space",
    },
    onSubmit: async ({ value }) => {
      // value 中已自动应用 transformTo，将 scheduleRange 拆为 startDate / endDate
      console.log(value);
    },
  });

  return (
    <Form form={form} columns={2}>
      <FormSection variant="card" title="基础项目信息">
        <form.Text
          name="name"
          label="项目名称"
          required
          validators={{
            onChange: ({ value }) => (!value.trim() ? "项目名称不能为空" : undefined),
          }}
        />
        <form.Select
          name="region"
          label="部署区域"
          options={[{ value: "cn-east", label: "华东 · 上海一区" }]}
        />
        <form.DateRangePicker
          name="scheduleRange"
          label="生效周期"
          colSpan="full"
          transformTo={(range) => ({
            startDate: range?.[0] ?? null,
            endDate: range?.[1] ?? null,
          })}
        />
        <form.Switch name="enableCustomDomain" label="自定义域名" />
        <FormSubscribe form={form} selector={(s) => s.values.enableCustomDomain}>
          {(enabled) =>
            enabled ? <form.Text name="customDomain" label="绑定域名" prefix="https://" /> : null
          }
        </FormSubscribe>
      </FormSection>
      <FormActions>
        <form.ResetButton disableWhenPristine>恢复默认</form.ResetButton>
        <form.SubmitButton submittingText="提交中…">创建项目</form.SubmitButton>
      </FormActions>
    </Form>
  );
}`,
  },
  "form-appearance": {
    Component: FormAppearanceDemo,
    source: `import { Form, FormActions, FormSection, useForm } from "@lec-space/ui/form";

export function SettingsForm() {
  const form = useForm({
    defaultValues: { region: "cn-east" as string | null, notifications: true, volume: 72 },
    onSubmit: async ({ value }) => console.log(value),
  });

  return (
    <Form form={form} layout="horizontal" labelWidth={100} appearance="glass">
      <FormSection variant="card" title="偏好设置面板">
        <form.Select name="region" label="默认节点" options={[{ value: "cn-east", label: "华东" }]} />
        <form.Slider name="volume" label="提示音量" unit="%" />
        <form.Switch name="notifications" label="桌面推送" />
      </FormSection>
      <FormActions>
        <form.SubmitButton>保存设置</form.SubmitButton>
      </FormActions>
    </Form>
  );
}`,
  },
  "form-schema": {
    Component: FormSchemaDemo,
    source: `import { SchemaForm, type SchemaFieldItem } from "@lec-space/ui/form";
import { SegmentedControl } from "@lec-space/ui/segmented-control";

const FIELDS: SchemaFieldItem[] = [
  { name: "title", type: "text", label: "工单标题", required: true },
  {
    name: "category",
    type: "select",
    label: "工单类型",
    options: [
      { value: "bug", label: "缺陷反馈" },
      { value: "quota", label: "配额扩容" },
    ],
  },
  {
    name: "targetQuota",
    type: "number",
    label: "申请配额",
    hidden: (values) => values.category !== "quota",
    props: { suffix: "核" },
  },
  { name: "priority", type: "priorityBadge", label: "紧急程度", colSpan: "full" },
];

export function TicketForm() {
  return (
    <SchemaForm
      columns={2}
      fields={FIELDS}
      defaultValues={{ title: "", category: "quota", targetQuota: 32, priority: "P1" }}
      components={{
        priorityBadge: ({ value, onChange }) => (
          <SegmentedControl
            size="sm"
            aria-label="选择紧急程度"
            value={String(value)}
            onValueChange={onChange}
            options={[
              { value: "P0", label: "P0 · 阻塞" },
              { value: "P1", label: "P1 · 高优" },
              { value: "P2", label: "P2 · 常规" },
            ]}
          />
        ),
      }}
      onSubmit={({ value }) => console.log(value)}
    />
  );
}`,
  },
};
