import { useState } from "react";
import { AreaChart } from "../../src/charts/area";
import { BarChart } from "../../src/charts/bar";
import { BoxPlot } from "../../src/charts/box-plot";
import { ComposedChart } from "../../src/charts/composed";
import { ChartSyncProvider } from "../../src/charts/core/sync";
import { DonutChart, type DonutChartItem } from "../../src/charts/donut";
import { HeatMap, type HeatMapTone } from "../../src/charts/heatmap";
import { Histogram } from "../../src/charts/histogram";
import { LineChart } from "../../src/charts/line";
import { RangeBarChart } from "../../src/charts/range-bar";
import { ScatterChart } from "../../src/charts/scatter";
import { Sparkline } from "../../src/charts/sparkline";
import { WaterfallChart } from "../../src/charts/waterfall";
import { Card } from "../../src/primitives/card";
import { SimpleGrid, Stack } from "../../src/primitives/layout";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import { Statistic } from "../../src/primitives/statistic";
import type { DemoEntry } from "./glass-demos";

/* ===== BarChart 示例 ===== */

const BAR_DATA = [
  { month: "1 月", desktop: 420, mobile: 310, web: 185 },
  { month: "2 月", desktop: 465, mobile: 348, web: 210 },
  { month: "3 月", desktop: 512, mobile: 392, web: 245 },
  { month: "4 月", desktop: 490, mobile: 430, web: 260 },
  { month: "5 月", desktop: 560, mobile: 478, web: 295 },
  { month: "6 月", desktop: 628, mobile: 525, web: 330 },
];

const BAR_SERIES = [
  { key: "desktop", label: "桌面客户端" },
  { key: "mobile", label: "移动端" },
  { key: "web", label: "Web 工作台" },
];

function BarChartDemo() {
  const [layout, setLayout] = useState<"grouped" | "stacked">("stacked");
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">(
    "vertical",
  );

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <BarChart
        title="月度活跃设备分布"
        summary="6 月总活跃达 1,483 万台，桌面端与移动端连续五个月保持同步增长。"
        unit="万台"
        data={BAR_DATA}
        xKey="month"
        series={BAR_SERIES}
        layout={layout}
        orientation={orientation}
        referenceLines={
          orientation === "vertical" && layout === "stacked"
            ? [{ value: 1200, label: "季度目标" }]
            : undefined
        }
        xAxisLabel="月份"
        yAxisLabel="活跃设备数"
        actions={
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <SegmentedControl
              size="sm"
              aria-label="切换柱图布局"
              value={layout}
              onValueChange={(v) => setLayout(v as "grouped" | "stacked")}
              options={[
                { value: "stacked", label: "堆叠" },
                { value: "grouped", label: "分组" },
              ]}
            />
            <SegmentedControl
              size="sm"
              aria-label="切换柱图方向"
              value={orientation}
              onValueChange={(v) =>
                setOrientation(v as "vertical" | "horizontal")
              }
              options={[
                { value: "vertical", label: "垂直" },
                { value: "horizontal", label: "水平" },
              ]}
            />
          </div>
        }
      />
    </div>
  );
}

/* ===== LineChart 示例 ===== */

const LINE_DATA = [
  { time: "08:00", active: 72, resting: 60 },
  { time: "10:00", active: 86, resting: 62 },
  { time: "12:00", active: 94, resting: 63 },
  { time: "14:00", active: 118, resting: 65 },
  { time: "16:00", active: 105, resting: 64 },
  { time: "18:00", active: 132, resting: 66 },
  { time: "20:00", active: 88, resting: 61 },
  { time: "22:00", active: 74, resting: 58 },
];

const LINE_SERIES = [
  { key: "active", label: "活动心率", unit: "次/分" },
  { key: "resting", label: "静息基线", unit: "次/分" },
];

function LineChartDemo() {
  const [curve, setCurve] = useState<"monotone" | "linear" | "step">(
    "monotone",
  );
  const [zeroBaseline, setZeroBaseline] = useState<"dynamic" | "zero">(
    "dynamic",
  );

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <LineChart
        title="全天心率变化趋势"
        summary="18:00 锻炼时段达到峰值 132 次/分，静息心率稳定在 58–66 次/分。"
        unit="次/分"
        data={LINE_DATA}
        xKey="time"
        series={LINE_SERIES}
        curve={curve}
        zeroBaseline={zeroBaseline === "zero"}
        referenceLines={[{ value: 100, label: "有氧阈值" }]}
        xAxisLabel="时段"
        yAxisLabel="心率"
        actions={
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <SegmentedControl
              size="sm"
              aria-label="切换基线范围"
              value={zeroBaseline}
              onValueChange={(v) => setZeroBaseline(v as "dynamic" | "zero")}
              options={[
                { value: "dynamic", label: "动态范围" },
                { value: "zero", label: "零基线" },
              ]}
            />
            <SegmentedControl
              size="sm"
              aria-label="切换插值曲线"
              value={curve}
              onValueChange={(v) =>
                setCurve(v as "monotone" | "linear" | "step")
              }
              options={[
                { value: "monotone", label: "平滑" },
                { value: "linear", label: "折线" },
                { value: "step", label: "阶梯" },
              ]}
            />
          </div>
        }
      />
    </div>
  );
}

/* ===== AreaChart 示例 ===== */

const AREA_RANGE_DATA = [
  { day: "周一", avg: 21, min: 15, max: 26 },
  { day: "周二", avg: 23, min: 17, max: 28 },
  { day: "周三", avg: 20, min: 14, max: 25 },
  { day: "周四", avg: 18, min: 13, max: 22 },
  { day: "周五", avg: 22, min: 16, max: 27 },
  { day: "周六", avg: 25, min: 18, max: 30 },
  { day: "周日", avg: 24, min: 18, max: 29 },
];

const AREA_STACK_DATA = [
  { day: "周一", compute: 120, storage: 65, network: 42 },
  { day: "周二", compute: 138, storage: 68, network: 48 },
  { day: "周三", compute: 152, storage: 71, network: 55 },
  { day: "周四", compute: 145, storage: 72, network: 51 },
  { day: "周五", compute: 168, storage: 75, network: 60 },
  { day: "周六", compute: 130, storage: 76, network: 46 },
  { day: "周日", compute: 124, storage: 77, network: 44 },
];

function AreaChartDemo() {
  const [mode, setMode] = useState<"range" | "stacked">("range");

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      {mode === "range" ? (
        <AreaChart
          title="未来 7 日气温与波动区间"
          summary="周六最高温升至 30 °C，周四有小幅降温，昼夜温差维持在 9–12 °C。"
          unit="°C"
          data={AREA_RANGE_DATA}
          xKey="day"
          series={[{ key: "avg", label: "日均气温", unit: "°C" }]}
          rangeBand={{
            minKey: "min",
            maxKey: "max",
            label: "最低–最高温区间",
          }}
          zeroBaseline={false}
          xAxisLabel="星期"
          yAxisLabel="温度"
          actions={
            <SegmentedControl
              size="sm"
              aria-label="切换面积图模式"
              value={mode}
              onValueChange={(v) => setMode(v as "range" | "stacked")}
              options={[
                { value: "range", label: "范围带" },
                { value: "stacked", label: "堆叠面积" },
              ]}
            />
          }
        />
      ) : (
        <AreaChart
          title="集群资源日消耗构成"
          summary="周五计算与网络峰值合计 303 核时，存储基线增长平稳。"
          unit="核时"
          data={AREA_STACK_DATA}
          xKey="day"
          series={[
            { key: "compute", label: "计算节点" },
            { key: "storage", label: "对象存储" },
            { key: "network", label: "边缘带宽" },
          ]}
          stacked
          xAxisLabel="星期"
          yAxisLabel="消耗量"
          actions={
            <SegmentedControl
              size="sm"
              aria-label="切换面积图模式"
              value={mode}
              onValueChange={(v) => setMode(v as "range" | "stacked")}
              options={[
                { value: "range", label: "范围带" },
                { value: "stacked", label: "堆叠面积" },
              ]}
            />
          }
        />
      )}
    </div>
  );
}

/* ===== DonutChart 示例 ===== */

const DONUT_DATA: DonutChartItem[] = [
  { key: "storage", label: "云盘与文档", value: 48.2 },
  { key: "media", label: "照片与视频", value: 31.6 },
  { key: "backup", label: "设备备份", value: 19.4 },
  { key: "cache", label: "离线缓存", value: 8.8 },
];

function DonutChartDemo() {
  const [shape, setShape] = useState<"donut" | "pie">("donut");

  return (
    <div style={{ width: "100%", maxWidth: 560 }}>
      <DonutChart
        title="空间存储占用构成"
        summary="云盘与文档占总容量的 44.6%，可点击下方图例过滤或悬停查看单项占比。"
        unit="GB"
        data={DONUT_DATA}
        innerRadiusRatio={shape === "donut" ? 0.64 : 0}
        centerLabel="已用空间 (GB)"
        actions={
          <SegmentedControl
            size="sm"
            aria-label="切换环形或饼图"
            value={shape}
            onValueChange={(v) => setShape(v as "donut" | "pie")}
            options={[
              { value: "donut", label: "环形" },
              { value: "pie", label: "饼图" },
            ]}
          />
        }
      />
    </div>
  );
}

/* ===== Sparkline 示例 ===== */

function SparklineDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        <Card variant="default" padding="md">
          <Stack gap="sm">
            <Statistic
              label="日活请求"
              value="148.2k"
              trend="up"
              trendLabel="+14.6%"
            />
            <Sparkline
              data={[96, 102, 99, 114, 121, 118, 129, 134, 141, 148]}
              variant="area"
              color="var(--lg-chart-1)"
              width="100%"
              height={36}
              ariaLabel="近 10 日日活请求呈上升趋势，由 96k 升至 148.2k"
            />
          </Stack>
        </Card>

        <Card variant="default" padding="md">
          <Stack gap="sm">
            <Statistic
              label="P95 接口延迟"
              value="42 ms"
              trend="down"
              trendLabel="-8.3%"
            />
            <Sparkline
              data={[54, 52, 55, 49, 48, 46, 47, 44, 43, 42]}
              variant="line"
              color="var(--lg-chart-2)"
              width="100%"
              height={36}
              ariaLabel="近 10 日 P95 延迟持续下降，由 54 毫秒降至 42 毫秒"
            />
          </Stack>
        </Card>

        <Card variant="default" padding="md">
          <Stack gap="sm">
            <Statistic
              label="每小时构建次"
              value="28"
              trend="up"
              trendLabel="+4"
            />
            <Sparkline
              data={[12, 18, 15, 22, 19, 24, 21, 26, 25, 28]}
              variant="bar"
              color="var(--lg-chart-3)"
              width="100%"
              height={36}
              ariaLabel="近 10 小时构建频次柱状趋势，当前每小时 28 次"
            />
          </Stack>
        </Card>
      </SimpleGrid>
    </div>
  );
}

/* ===== ComposedChart 示例 ===== */

const COMPOSED_DATA = [
  { quarter: "Q1", actual: 240, forecast: 225, peak: 268 },
  { quarter: "Q2", actual: 285, forecast: 260, peak: 312 },
  { quarter: "Q3", actual: 310, forecast: 295, peak: 342 },
  { quarter: "Q4", actual: 368, forecast: 340, peak: 395 },
];

function ComposedChartDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <ComposedChart
        title="季度营收、预算与峰值对比"
        summary="四个季度实际营收均超出预算基线，Q4 峰值触及 395 万元。"
        unit="万元"
        data={COMPOSED_DATA}
        xKey="quarter"
        series={[
          { key: "actual", label: "实际营收", type: "bar" },
          { key: "forecast", label: "预算目标", type: "line" },
          { key: "peak", label: "单月峰值", type: "scatter", symbol: "diamond" },
        ]}
        referenceLines={[{ value: 300, label: "年度达标线" }]}
        xAxisLabel="季度"
        yAxisLabel="金额"
      />
    </div>
  );
}

/* ===== ScatterChart 示例 ===== */

const SCATTER_DATA = [
  { name: "协同文档", category: "efficiency", invest: 180, revenue: 620, team: 24 },
  { name: "智能表格", category: "efficiency", invest: 240, revenue: 890, team: 36 },
  { name: "设计系统", category: "efficiency", invest: 120, revenue: 410, team: 15 },
  { name: "视频会议", category: "collab", invest: 310, revenue: 1120, team: 52 },
  { name: "即时通讯", category: "collab", invest: 360, revenue: 1380, team: 64 },
  { name: "云盘存储", category: "collab", invest: 220, revenue: 740, team: 28 },
  { name: "AI 助手", category: "ai", invest: 290, revenue: 1260, team: 42 },
  { name: "知识检索", category: "ai", invest: 195, revenue: 820, team: 22 },
  { name: "自动化流", category: "ai", invest: 155, revenue: 690, team: 18 },
];

const SCATTER_GROUPS = [
  { key: "efficiency", label: "效率套件" },
  { key: "collab", label: "实时协作" },
  { key: "ai", label: "AI 能力" },
];

function ScatterChartDemo() {
  const [mode, setMode] = useState<"scatter" | "bubble">("scatter");

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <ScatterChart
        title="产品线研发投入与年度营收相关性"
        summary="投入与营收呈显著正相关，AI 助手与即时通讯位于高投入高回报第一象限。"
        data={SCATTER_DATA}
        xKey="invest"
        yKey="revenue"
        labelKey="name"
        groupKey="category"
        groups={SCATTER_GROUPS}
        sizeKey={mode === "bubble" ? "team" : undefined}
        sizeLabel="团队规模"
        sizeUnit="人"
        xAxisLabel="研发投入"
        yAxisLabel="年度营收"
        xUnit="万元"
        yUnit="万元"
        showTrendLine={mode === "scatter"}
        xReferenceLines={[{ value: 230, label: "平均投入" }]}
        yReferenceLines={[{ value: 850, label: "高营收线" }]}
        actions={
          <SegmentedControl
            size="sm"
            aria-label="切换散点与气泡模式"
            value={mode}
            onValueChange={(v) => setMode(v as "scatter" | "bubble")}
            options={[
              { value: "scatter", label: "散点回归" },
              { value: "bubble", label: "气泡面积" },
            ]}
          />
        }
      />
    </div>
  );
}

/* ===== RangeBarChart 示例 ===== */

const GANTT_DATA = [
  { task: "架构评审", phase: "design", start: 1, end: 3 },
  { task: "Token 与视觉规范", phase: "design", start: 2, end: 5 },
  { task: "图表底座封装", phase: "dev", start: 4, end: 8 },
  { task: "无障碍与键盘导览", phase: "dev", start: 6, end: 10 },
  { task: "双主题视觉验收", phase: "qa", start: 9, end: 11 },
  { task: "正式发版上线", phase: "release", start: 11, end: 12 },
];

const GANTT_GROUPS = [
  { key: "design", label: "设计" },
  { key: "dev", label: "研发" },
  { key: "qa", label: "验收" },
  { key: "release", label: "发布" },
];

const TEMP_RANGE_DATA = [
  { day: "周一", min: 15, max: 26 },
  { day: "周二", min: 17, max: 28 },
  { day: "周三", min: 14, max: 24 },
  { day: "周四", min: 13, max: 22 },
  { day: "周五", min: 16, max: 27 },
  { day: "周六", min: 18, max: 31 },
  { day: "周日", min: 17, max: 29 },
];

function RangeBarChartDemo() {
  const [mode, setMode] = useState<"gantt" | "temp">("gantt");

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      {mode === "gantt" ? (
        <RangeBarChart
          title="v0.7 图表体系发布排期"
          summary="全周期共 12 周，当前处于第 7 周研发与无障碍并进阶段。"
          data={GANTT_DATA}
          categoryKey="task"
          startKey="start"
          endKey="end"
          groupKey="phase"
          groups={GANTT_GROUPS}
          orientation="horizontal"
          valueDomain={[1, 12]}
          valueFormatter={(v) => `第 ${v} 周`}
          spanFormatter={(span) => `${span} 周`}
          referenceLines={[{ value: 7, label: "当前进度" }]}
          xAxisLabel="排期周次"
          yAxisLabel="里程碑"
          actions={
            <SegmentedControl
              size="sm"
              aria-label="切换区间条形图模式"
              value={mode}
              onValueChange={(v) => setMode(v as "gantt" | "temp")}
              options={[
                { value: "gantt", label: "甘特排期" },
                { value: "temp", label: "温差浮条" },
              ]}
            />
          }
        />
      ) : (
        <RangeBarChart
          title="未来 7 日昼夜温差区间"
          summary="周六最高温达 31 °C，全周昼夜温差稳定在 9–13 °C 之间。"
          unit="°C"
          data={TEMP_RANGE_DATA}
          categoryKey="day"
          startKey="min"
          endKey="max"
          orientation="vertical"
          referenceLines={[{ value: 28, label: "高温预警" }]}
          xAxisLabel="星期"
          yAxisLabel="温度"
          actions={
            <SegmentedControl
              size="sm"
              aria-label="切换区间条形图模式"
              value={mode}
              onValueChange={(v) => setMode(v as "gantt" | "temp")}
              options={[
                { value: "gantt", label: "甘特排期" },
                { value: "temp", label: "温差浮条" },
              ]}
            />
          }
        />
      )}
    </div>
  );
}

/* ===== HeatMap 示例 ===== */

const HEAT_DAYS = ["周一", "周二", "周三", "周四", "周五"];
const HEAT_SLOTS = ["09:00", "11:00", "13:00", "15:00", "17:00", "19:00", "21:00"];
const HEAT_MATRIX = [
  [38, 72, 54, 84, 76, 42, 18],
  [44, 81, 58, 92, 85, 48, 22],
  [46, 88, 62, 96, 89, 51, 24],
  [41, 79, 56, 87, 82, 46, 20],
  [36, 74, 52, 78, 64, 31, 14],
];

const HEAT_DATA = HEAT_DAYS.flatMap((day, r) =>
  HEAT_SLOTS.map((slot, c) => ({
    day,
    slot,
    load: HEAT_MATRIX[r]![c]!,
  })),
);

function HeatMapDemo() {
  const [tone, setTone] = useState<HeatMapTone>("blue");
  const [showValues, setShowValues] = useState<"on" | "off">("on");

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <HeatMap
        title="工作日各时段接口请求负载"
        summary="周三 15:00 达到一周最高负载 96%，晚间 21:00 后稳定回落至 25% 以下。"
        unit="%"
        data={HEAT_DATA}
        xKey="slot"
        yKey="day"
        valueKey="load"
        valueLabel="集群负载"
        xCategories={HEAT_SLOTS}
        yCategories={HEAT_DAYS}
        tone={tone}
        valueDomain={[0, 100]}
        showCellValues={showValues === "on"}
        xAxisLabel="时段"
        yAxisLabel="工作日"
        actions={
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <SegmentedControl
              size="sm"
              aria-label="切换单色相色阶"
              value={tone}
              onValueChange={(v) => setTone(v as HeatMapTone)}
              options={[
                { value: "blue", label: "海蓝" },
                { value: "green", label: "翠绿" },
                { value: "amber", label: "琥珀" },
              ]}
            />
            <SegmentedControl
              size="sm"
              aria-label="切换单元格数值标注"
              value={showValues}
              onValueChange={(v) => setShowValues(v as "on" | "off")}
              options={[
                { value: "on", label: "显示数值" },
                { value: "off", label: "纯色块" },
              ]}
            />
          </div>
        }
      />
    </div>
  );
}

/* ===== Histogram 示例 ===== */

// 确定性伪随机生成 180 条近似对数正态分布的接口响应延迟样本（ms），保证 SSR 与客户端一致
const HISTOGRAM_SAMPLES: number[] = Array.from({ length: 180 }, (_, i) => {
  const u1 = ((i * 73 + 17) % 181) / 181;
  const u2 = ((i * 37 + 53) % 179) / 179;
  const base = 34 + Math.sin(u1 * Math.PI * 2) * 12 + u2 * 26;
  const tail = i % 15 === 0 ? 38 + (i % 4) * 14 : 0;
  return Math.round(Math.max(12, base + tail));
});

function HistogramDemo() {
  const [bins, setBins] = useState<"8" | "12" | "16">("12");

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <Histogram
        title="核心网关 API 响应延迟分布"
        summary="86% 的请求在 65 ms 内完成，P95 延迟位于 96 ms，长尾超时占比低于 4%。"
        data={HISTOGRAM_SAMPLES}
        bins={Number(bins)}
        xUnit="ms"
        unit="次"
        xAxisLabel="响应延迟"
        yAxisLabel="请求频数"
        referenceLines={[
          { value: 52, label: "中位数" },
          { value: 96, label: "P95 上限", color: "var(--lg-chart-5)" },
        ]}
        actions={
          <SegmentedControl
            size="sm"
            aria-label="切换直方图分箱数量"
            value={bins}
            onValueChange={(v) => setBins(v as "8" | "12" | "16")}
            options={[
              { value: "8", label: "8 桶" },
              { value: "12", label: "12 桶" },
              { value: "16", label: "16 桶" },
            ]}
          />
        }
      />
    </div>
  );
}

/* ===== BoxPlot 示例 ===== */

const BOXPLOT_DATA = [
  ...[24, 28, 30, 31, 33, 35, 36, 38, 40, 42, 44, 62].map((v) => ({
    region: "华东节点",
    latency: v,
  })),
  ...[32, 36, 39, 41, 44, 46, 48, 51, 53, 56, 60, 82].map((v) => ({
    region: "华北节点",
    latency: v,
  })),
  ...[28, 31, 34, 36, 38, 40, 41, 43, 45, 47, 50].map((v) => ({
    region: "华南节点",
    latency: v,
  })),
  ...[42, 46, 50, 54, 58, 61, 65, 69, 73, 78, 95].map((v) => ({
    region: "海外节点",
    latency: v,
  })),
];

function BoxPlotDemo() {
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">(
    "vertical",
  );

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <BoxPlot
        title="各区域集群接口延迟离散度对比"
        summary="华东与华南节点中位数稳定在 35–40 ms 且离散度最小，海外节点中位数偏高并存在 95 ms 离群峰值。"
        unit="ms"
        data={BOXPLOT_DATA}
        categoryKey="region"
        valueKey="latency"
        orientation={orientation}
        referenceLines={[{ value: 70, label: "SLA 告警线", color: "var(--lg-chart-5)" }]}
        xAxisLabel="区域节点"
        yAxisLabel="响应延迟"
        actions={
          <SegmentedControl
            size="sm"
            aria-label="切换箱线图方向"
            value={orientation}
            onValueChange={(v) => setOrientation(v as "vertical" | "horizontal")}
            options={[
              { value: "vertical", label: "垂直" },
              { value: "horizontal", label: "水平" },
            ]}
          />
        }
      />
    </div>
  );
}

/* ===== WaterfallChart 示例 ===== */

const WATERFALL_DATA = [
  { label: "Q3 期末", value: 420, isTotal: true },
  { label: "新客签约", value: 185 },
  { label: "存量增购", value: 92 },
  { label: "客户流失", value: -64 },
  { label: "算力成本", value: -48 },
  { label: "效率优化", value: 35 },
  { label: "Q4 净额", isTotal: true },
];

function WaterfallChartDemo() {
  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <WaterfallChart
        title="Q4 季度净营收增减拆解"
        summary="新客签约（+185 万元）与存量增购（+92 万元）驱动净营收由 420 万元增至 620 万元。"
        unit="万元"
        data={WATERFALL_DATA}
        xAxisLabel="变动科目"
        yAxisLabel="金额"
        referenceLines={[{ value: 550, label: "季度预算" }]}
      />
    </div>
  );
}

/* ===== 高阶交互与大数据 Canvas 示例 ===== */

const SYNC_DATA = [
  { time: "09:00", qps: 1420, latency: 36 },
  { time: "10:00", qps: 1890, latency: 41 },
  { time: "11:00", qps: 2340, latency: 48 },
  { time: "12:00", qps: 1980, latency: 42 },
  { time: "13:00", qps: 2150, latency: 45 },
  { time: "14:00", qps: 2780, latency: 56 },
  { time: "15:00", qps: 3120, latency: 63 },
  { time: "16:00", qps: 2640, latency: 52 },
  { time: "17:00", qps: 2210, latency: 44 },
  { time: "18:00", qps: 1650, latency: 38 },
];

const LARGE_CANVAS_DATA = Array.from({ length: 600 }, (_, i) => ({
  tick: `T${i + 1}`,
  throughput: Math.round(
    1200 + Math.sin(i / 22) * 320 + Math.cos(i / 7) * 85 + (i % 19) * 4,
  ),
}));

function ChartInteractionsDemo() {
  const [tab, setTab] = useState<"sync" | "brush" | "canvas">("sync");
  const [brushed, setBrushed] = useState<readonly [string, string]>([
    "11:00",
    "15:00",
  ]);

  return (
    <div style={{ width: "100%", maxWidth: 680 }}>
      <Stack gap="md">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <SegmentedControl
            size="sm"
            aria-label="切换高阶交互演示"
            value={tab}
            onValueChange={(v) => setTab(v as "sync" | "brush" | "canvas")}
            options={[
              { value: "sync", label: "多图同步游标" },
              { value: "brush", label: "区间拖拽刷选" },
              { value: "canvas", label: "Canvas 600 点" },
            ]}
          />
          {tab === "brush" ? (
            <span style={{ fontSize: 12, color: "var(--lg-fg-muted)", fontVariantNumeric: "tabular-nums" }}>
              已选区间：{brushed[0]} – {brushed[1]}
            </span>
          ) : null}
        </div>

        {tab === "sync" ? (
          <ChartSyncProvider>
            <Stack gap="md">
              <LineChart
                title="核心接口 QPS 走势（与下方延迟图同步标尺）"
                unit="次/秒"
                height={180}
                data={SYNC_DATA}
                xKey="time"
                series={[{ key: "qps", label: "每秒请求数" }]}
                syncGroup="monitor-demo"
                showDataTableToggle={false}
              />
              <AreaChart
                title="P95 接口延迟走势（同组 syncGroup 联动）"
                unit="ms"
                height={180}
                data={SYNC_DATA}
                xKey="time"
                series={[{ key: "latency", label: "P95 延迟", color: "var(--lg-chart-3)" }]}
                zeroBaseline={false}
                syncGroup="monitor-demo"
                showDataTableToggle={false}
              />
            </Stack>
          </ChartSyncProvider>
        ) : tab === "brush" ? (
          <LineChart
            title="拖拽刷选高峰时段（支持键盘微调起止手柄）"
            summary={`当前刷选范围 ${brushed[0]} 至 ${brushed[1]}，拖拽左右手柄可实时聚焦区间。`}
            unit="次/秒"
            height={250}
            data={SYNC_DATA}
            xKey="time"
            series={[{ key: "qps", label: "每秒请求数" }]}
            brushable
            brushRange={brushed}
            onBrushChange={setBrushed}
            xAxisLabel="时段"
            yAxisLabel="QPS"
          />
        ) : (
          <LineChart
            title="高频监控曲线（600 点自动切换 Canvas 2D 零 WebGL2）"
            summary="超过 400 个数据点时 renderer='auto' 自动切换 Canvas 2D 渲染，数据表默认截断前 200 条防阻塞。"
            unit="req/s"
            height={250}
            data={LARGE_CANVAS_DATA}
            xKey="tick"
            series={[{ key: "throughput", label: "集群吞吐量" }]}
            showSymbols={false}
            renderer="auto"
            xAxisLabel="采样帧"
            yAxisLabel="吞吐量"
          />
        )}
      </Stack>
    </div>
  );
}

export const CHART_DEMOS: Record<string, DemoEntry> = {
  "chart-bar": {
    Component: BarChartDemo,
    source: `import { useState } from "react";
import { BarChart } from "@lec-space/ui/charts/bar";
import { SegmentedControl } from "@lec-space/ui/segmented-control";

const data = [
  { month: "1 月", desktop: 420, mobile: 310, web: 185 },
  { month: "2 月", desktop: 465, mobile: 348, web: 210 },
  { month: "3 月", desktop: 512, mobile: 392, web: 245 },
  { month: "4 月", desktop: 490, mobile: 430, web: 260 },
  { month: "5 月", desktop: 560, mobile: 478, web: 295 },
  { month: "6 月", desktop: 628, mobile: 525, web: 330 },
];

export function Example() {
  const [layout, setLayout] = useState<"grouped" | "stacked">("stacked");
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">("vertical");

  return (
    <BarChart
      title="月度活跃设备分布"
      summary="6 月总活跃达 1,483 万台，桌面端与移动端连续五个月保持同步增长。"
      unit="万台"
      data={data}
      xKey="month"
      series={[
        { key: "desktop", label: "桌面客户端" },
        { key: "mobile", label: "移动端" },
        { key: "web", label: "Web 工作台" },
      ]}
      layout={layout}
      orientation={orientation}
      referenceLines={
        orientation === "vertical" && layout === "stacked"
          ? [{ value: 1200, label: "季度目标" }]
          : undefined
      }
      xAxisLabel="月份"
      yAxisLabel="活跃设备数"
      actions={
        <SegmentedControl
          size="sm"
          value={layout}
          onValueChange={(v) => setLayout(v as "grouped" | "stacked")}
          options={[
            { value: "stacked", label: "堆叠" },
            { value: "grouped", label: "分组" },
          ]}
        />
      }
    />
  );
}`,
  },
  "chart-line": {
    Component: LineChartDemo,
    source: `import { useState } from "react";
import { LineChart } from "@lec-space/ui/charts/line";
import { SegmentedControl } from "@lec-space/ui/segmented-control";

const data = [
  { time: "08:00", active: 72, resting: 60 },
  { time: "10:00", active: 86, resting: 62 },
  { time: "12:00", active: 94, resting: 63 },
  { time: "14:00", active: 118, resting: 65 },
  { time: "16:00", active: 105, resting: 64 },
  { time: "18:00", active: 132, resting: 66 },
  { time: "20:00", active: 88, resting: 61 },
  { time: "22:00", active: 74, resting: 58 },
];

export function Example() {
  const [curve, setCurve] = useState<"monotone" | "linear" | "step">("monotone");

  return (
    <LineChart
      title="全天心率变化趋势"
      summary="18:00 锻炼时段达到峰值 132 次/分，静息心率稳定在 58–66 次/分。"
      unit="次/分"
      data={data}
      xKey="time"
      series={[
        { key: "active", label: "活动心率", unit: "次/分" },
        { key: "resting", label: "静息基线", unit: "次/分" },
      ]}
      curve={curve}
      zeroBaseline={false}
      referenceLines={[{ value: 100, label: "有氧阈值" }]}
      xAxisLabel="时段"
      yAxisLabel="心率"
      actions={
        <SegmentedControl
          size="sm"
          value={curve}
          onValueChange={(v) => setCurve(v as "monotone" | "linear" | "step")}
          options={[
            { value: "monotone", label: "平滑" },
            { value: "linear", label: "折线" },
            { value: "step", label: "阶梯" },
          ]}
        />
      }
    />
  );
}`,
  },
  "chart-area": {
    Component: AreaChartDemo,
    source: `import { AreaChart } from "@lec-space/ui/charts/area";

const data = [
  { day: "周一", avg: 21, min: 15, max: 26 },
  { day: "周二", avg: 23, min: 17, max: 28 },
  { day: "周三", avg: 20, min: 14, max: 25 },
  { day: "周四", avg: 18, min: 13, max: 22 },
  { day: "周五", avg: 22, min: 16, max: 27 },
  { day: "周六", avg: 25, min: 18, max: 30 },
  { day: "周日", avg: 24, min: 18, max: 29 },
];

export function Example() {
  return (
    <AreaChart
      title="未来 7 日气温与波动区间"
      summary="周六最高温升至 30 °C，周四有小幅降温，昼夜温差维持在 9–12 °C。"
      unit="°C"
      data={data}
      xKey="day"
      series={[{ key: "avg", label: "日均气温", unit: "°C" }]}
      rangeBand={{ minKey: "min", maxKey: "max", label: "最低–最高温区间" }}
      zeroBaseline={false}
      xAxisLabel="星期"
      yAxisLabel="温度"
    />
  );
}`,
  },
  "chart-donut": {
    Component: DonutChartDemo,
    source: `import { DonutChart } from "@lec-space/ui/charts/donut";

const data = [
  { key: "storage", label: "云盘与文档", value: 48.2 },
  { key: "media", label: "照片与视频", value: 31.6 },
  { key: "backup", label: "设备备份", value: 19.4 },
  { key: "cache", label: "离线缓存", value: 8.8 },
];

export function Example() {
  return (
    <DonutChart
      title="空间存储占用构成"
      summary="云盘与文档占总容量的 44.6%，可点击下方图例过滤或悬停查看单项占比。"
      unit="GB"
      data={data}
      innerRadiusRatio={0.64}
      centerLabel="已用空间 (GB)"
    />
  );
}`,
  },
  "chart-sparkline": {
    Component: SparklineDemo,
    source: `import { Sparkline } from "@lec-space/ui/charts/sparkline";
import { Card } from "@lec-space/ui/plain-card";
import { SimpleGrid, Stack } from "@lec-space/ui/layout";
import { Statistic } from "@lec-space/ui/statistic";

export function Example() {
  return (
    <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
      <Card variant="default" padding="md">
        <Stack gap="sm">
          <Statistic label="日活请求" value="148.2k" trend="up" trendLabel="+14.6%" />
          <Sparkline
            data={[96, 102, 99, 114, 121, 118, 129, 134, 141, 148]}
            variant="area"
            color="var(--lg-chart-1)"
            width="100%"
            height={36}
            ariaLabel="近 10 日日活请求呈上升趋势，由 96k 升至 148.2k"
          />
        </Stack>
      </Card>
    </SimpleGrid>
  );
}`,
  },
  "chart-composed": {
    Component: ComposedChartDemo,
    source: `import { ComposedChart } from "@lec-space/ui/charts/composed";

const data = [
  { quarter: "Q1", actual: 240, forecast: 225, peak: 268 },
  { quarter: "Q2", actual: 285, forecast: 260, peak: 312 },
  { quarter: "Q3", actual: 310, forecast: 295, peak: 342 },
  { quarter: "Q4", actual: 368, forecast: 340, peak: 395 },
];

export function Example() {
  return (
    <ComposedChart
      title="季度营收、预算与峰值对比"
      summary="四个季度实际营收均超出预算基线，Q4 峰值触及 395 万元。"
      unit="万元"
      data={data}
      xKey="quarter"
      series={[
        { key: "actual", label: "实际营收", type: "bar" },
        { key: "forecast", label: "预算目标", type: "line" },
        { key: "peak", label: "单月峰值", type: "scatter", symbol: "diamond" },
      ]}
      referenceLines={[{ value: 300, label: "年度达标线" }]}
      xAxisLabel="季度"
      yAxisLabel="金额"
    />
  );
}`,
  },
  "chart-scatter": {
    Component: ScatterChartDemo,
    source: `import { ScatterChart } from "@lec-space/ui/charts/scatter";

const data = [
  { name: "协同文档", category: "efficiency", invest: 180, revenue: 620, team: 24 },
  { name: "视频会议", category: "collab", invest: 310, revenue: 1120, team: 52 },
  { name: "AI 助手", category: "ai", invest: 290, revenue: 1260, team: 42 },
];

export function Example() {
  return (
    <ScatterChart
      title="产品线研发投入与年度营收相关性"
      summary="投入与营收呈显著正相关，AI 助手位于高投入高回报第一象限。"
      data={data}
      xKey="invest"
      yKey="revenue"
      labelKey="name"
      groupKey="category"
      groups={[
        { key: "efficiency", label: "效率套件" },
        { key: "collab", label: "实时协作" },
        { key: "ai", label: "AI 能力" },
      ]}
      xAxisLabel="研发投入"
      yAxisLabel="年度营收"
      xUnit="万元"
      yUnit="万元"
      showTrendLine
      xReferenceLines={[{ value: 230, label: "平均投入" }]}
      yReferenceLines={[{ value: 850, label: "高营收线" }]}
    />
  );
}`,
  },
  "chart-range-bar": {
    Component: RangeBarChartDemo,
    source: `import { RangeBarChart } from "@lec-space/ui/charts/range-bar";

const data = [
  { task: "架构评审", phase: "design", start: 1, end: 3 },
  { task: "图表底座封装", phase: "dev", start: 4, end: 8 },
  { task: "双主题视觉验收", phase: "qa", start: 9, end: 11 },
];

export function Example() {
  return (
    <RangeBarChart
      title="v0.7 图表体系发布排期"
      summary="全周期共 12 周，当前处于第 7 周研发阶段。"
      data={data}
      categoryKey="task"
      startKey="start"
      endKey="end"
      groupKey="phase"
      groups={[
        { key: "design", label: "设计" },
        { key: "dev", label: "研发" },
        { key: "qa", label: "验收" },
      ]}
      valueDomain={[1, 12]}
      valueFormatter={(v) => \`第 \${v} 周\`}
      spanFormatter={(span) => \`\${span} 周\`}
      referenceLines={[{ value: 7, label: "当前进度" }]}
    />
  );
}`,
  },
  "chart-heatmap": {
    Component: HeatMapDemo,
    source: `import { HeatMap } from "@lec-space/ui/charts/heatmap";

const data = [
  { day: "周一", slot: "09:00", load: 38 },
  { day: "周一", slot: "15:00", load: 84 },
  { day: "周三", slot: "15:00", load: 96 },
];

export function Example() {
  return (
    <HeatMap
      title="工作日各时段接口请求负载"
      summary="周三 15:00 达到一周最高负载 96%。"
      unit="%"
      data={data}
      xKey="slot"
      yKey="day"
      valueKey="load"
      valueLabel="集群负载"
      tone="blue"
      valueDomain={[0, 100]}
      showCellValues
      xAxisLabel="时段"
      yAxisLabel="工作日"
    />
  );
}`,
  },
  "chart-histogram": {
    Component: HistogramDemo,
    source: `import { Histogram } from "@lec-space/ui/charts/histogram";

export function Example({ samples }: { samples: number[] }) {
  return (
    <Histogram
      title="核心网关 API 响应延迟分布"
      summary="86% 的请求在 65 ms 内完成，P95 延迟位于 96 ms。"
      data={samples}
      bins={12}
      xUnit="ms"
      unit="次"
      referenceLines={[
        { value: 52, label: "中位数" },
        { value: 96, label: "P95 上限", color: "var(--lg-chart-4)" },
      ]}
    />
  );
}`,
  },
  "chart-box-plot": {
    Component: BoxPlotDemo,
    source: `import { BoxPlot } from "@lec-space/ui/charts/box-plot";

export function Example({ data }: { data: { region: string; latency: number }[] }) {
  return (
    <BoxPlot
      title="各区域集群接口延迟离散度对比"
      unit="ms"
      data={data}
      categoryKey="region"
      valueKey="latency"
      referenceLines={[{ value: 70, label: "SLA 告警线", color: "var(--lg-chart-4)" }]}
    />
  );
}`,
  },
  "chart-waterfall": {
    Component: WaterfallChartDemo,
    source: `import { WaterfallChart } from "@lec-space/ui/charts/waterfall";

const data = [
  { label: "Q3 期末", value: 420, isTotal: true },
  { label: "新客签约", value: 185 },
  { label: "存量增购", value: 92 },
  { label: "客户流失", value: -64 },
  { label: "算力成本", value: -48 },
  { label: "效率优化", value: 35 },
  { label: "Q4 净额", isTotal: true },
];

export function Example() {
  return (
    <WaterfallChart
      title="Q4 季度净营收增减拆解"
      unit="万元"
      data={data}
      referenceLines={[{ value: 550, label: "季度预算" }]}
    />
  );
}`,
  },
  "chart-interactions": {
    Component: ChartInteractionsDemo,
    source: `import { ChartSyncProvider, LineChart, AreaChart } from "@lec-space/ui/charts";

export function SyncDashboard({ data }: { data: { time: string; qps: number; latency: number }[] }) {
  return (
    <ChartSyncProvider>
      <LineChart
        title="核心接口 QPS 走势"
        data={data}
        xKey="time"
        series={[{ key: "qps", label: "每秒请求数" }]}
        syncGroup="monitor"
        brushable
      />
      <AreaChart
        title="P95 接口延迟走势"
        data={data}
        xKey="time"
        series={[{ key: "latency", label: "P95 延迟" }]}
        syncGroup="monitor"
        renderer="auto"
      />
    </ChartSyncProvider>
  );
}`,
  },
};
