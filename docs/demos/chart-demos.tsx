import { useState } from "react";
import { AreaChart } from "../../src/charts/area";
import { BarChart } from "../../src/charts/bar";
import { ComposedChart } from "../../src/charts/composed";
import { DonutChart, type DonutChartItem } from "../../src/charts/donut";
import { LineChart } from "../../src/charts/line";
import { Sparkline } from "../../src/charts/sparkline";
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
};
