import type { DocPage } from "./types";

/**
 * 基于 Apple Human Interface Guidelines（macOS 基准）沉淀的正式设计与动画规范章节。
 * 与 26 组组件共享单源数据，同步输出至文档站与 llms.txt / llms-full.txt。
 */
export const SPEC_PAGES: DocPage[] = [
  {
    slug: "visual-spec",
    group: "start",
    title: "视觉与组件规范（macOS HIG）",
    tag: "HIG 基准",
    signature:
      "对标 Apple HIG（macOS）的材质分层、颜色、深色模式、排印、同心圆角、图标、图片与组件状态契约。",
    description:
      "这套规范将 Apple 人机界面指南的八大原则与桌面生产力美学转译为本库可直接落地的 CSS Token 与组件工程标准，确保液态玻璃焦点与中性灰内容底座高度和谐。",
    blocks: [
      { type: "h", id: "eight-principles", text: "一、Apple 八大原则 → 工程红线" },
      {
        type: "table",
        columns: ["HIG 原则", "核心含义", "本库工程落地红线"],
        rows: [
          [
            "**目标感 Purpose**",
            "明确不做什么比做什么更重要",
            "本库仅沉淀双层纯净原子（21 组液态玻璃 + 25 组基础原子），严禁混入业务组件",
          ],
          [
            "**能动性 Agency**",
            "让用户掌控局面、可撤销、无意外",
            "破坏性动作优先走 `Toast` 撤销或 `GlassSlideToConfirm` / `Dialog`；异步按钮内置防连点",
          ],
          [
            "**责任感 Responsibility**",
            "安全、隐私与无障碍包容性",
            "全组件响应减弱动效、降低透明度、增强对比度三件套与 WCAG AA（>= 4.5:1）",
          ],
          [
            "**熟悉感 Familiarity**",
            "尊重既有平台习惯与空间一致性",
            "遵循 macOS 惯例：`⌘K` 检索、`Esc` 关浮层、方向键游走、视觉一致则行为一致",
          ],
          [
            "**灵活性 Flexibility**",
            "适配多样视口与键鼠/触控板/触屏",
            "`@ui-sdk/react` 托管三模态输入，宽屏三栏与窄屏抽屉自然切换",
          ],
          [
            "**简洁 Simplicity**",
            "突出高频主路径，次级项退居二线",
            "仅 10% 焦点交互用液态玻璃；次级操作收进 `GlassDropdownMenu` / `GlassMenu`",
          ],
          [
            "**匠心 Craft**",
            "间距、同心圆角、字距与阻尼经得起逐帧审视",
            "同心圆角公式、字号反向联动字距、静止 0% GPU 消耗、52 项体积门禁",
          ],
          [
            "**愉悦感 Delight**",
            "前七条全部做对后的自然产物",
            "液态拉断、原位膨胀、透镜折射均与手势因果绑定，拒绝无意义的常驻晃动",
          ],
        ],
      },
      { type: "h", id: "macos-layout", text: "二、macOS 桌面拓扑与同心圆角" },
      {
        type: "list",
        items: [
          "**三栏空间拓扑**：左侧可折叠 `Sidebar`（220~260px）负责一级集合导航；中央自适应 `Content` 坚持纯净非玻璃底板；右侧可选 `Inspector` / TOC；顶部悬浮 `Toolbar` 遵循「前导导航 · 中央核心切换 · 尾随检索与辅助」三分区，并以 **Scroll Edge 滚动渐隐** 替代生硬割裂线。",
          "**指针精度与热区**：macOS 桌面控件保持紧凑精致（`30/36/42px` 基础档、`32/40/48px` 玻璃档），相邻按钮至少保留 `8px` 间距防误触；触控友好场景通过透明内边距扩展热区至 `>= 44×44px`。",
          "**8px 基准节奏（4px 微距补位）**：统一使用 `--lg-space-1`（4px）至 `--lg-space-12`（48px）控制内边距与模块留白。",
          "**同心圆角公式（Concentric Corners）**：嵌套圆角必须满足 `R_inner = max(4px, R_outer - Padding)`。例如 `Dialog` 外圆角 `20px` + `12px` 内距 → 内部控件圆角 `8px`；`GlassCard` `28px` + `16px` 内距 → 内部子卡 `12px`。",
        ],
      },
      { type: "h", id: "materials", text: "三、材质分层规范（Liquid Glass vs Solid）" },
      {
        type: "note",
        text: "核心铁律：Liquid Glass 属于悬浮于内容之上的功能交互层（Functional Layer），绝不能用于长正文背景或复杂数据表格，也禁止把两层浅色半透明玻璃直接堆叠。",
      },
      {
        type: "table",
        columns: ["材质层级", "本库对应组件 / 参数", "适用场景", "严禁场景"],
        rows: [
          [
            "**Regular 标准磨砂**",
            "`GlassCard`（默认 `blur:5, tint:0.7`）、`GlassButton(clear)`、`GlassTabs`、`GlassSelect`",
            "悬浮工具栏、主操作按钮、选项卡、气泡浮层、关键摘要卡",
            "长文阅读底板、大表单、多列表格",
          ],
          [
            "**Clear 通透折射**",
            "`GlassCard(blur:2, tint:0.35)`、`GlassSlider(restFrost:0)`",
            "悬浮在高饱和图片、彩色画布或视频之上的控制层",
            "密集纯文字背景（可读性会崩塌）",
          ],
          [
            "**Tinted 有色着霜**",
            "`GlassButton(tinted)`、`GlassActionButton(tinted)`、`GlassBadge`",
            "页面唯一主 CTA、高优先级状态徽标",
            "同屏超过 3 个高饱和染色玻璃按钮",
          ],
          [
            "**Transient 瞬态玻璃**",
            "`GlassSwitch`、`GlassSlider`、`GlassCheckbox`",
            "嵌于设置面板，静止克制、按住交互瞬间膨胀为折射透镜",
            "静止时大面积高模糊抢夺阅读注意力",
          ],
          [
            "**Solid 纯净表面**",
            "`src/primitives/*`（零 WebGL）",
            "表单输入、模态 Dialog、抽屉 Drawer、表格 Table、Tooltip、Toast",
            "滥用 `backdrop-filter` 制造脏灰模糊",
          ],
        ],
      },
      { type: "h", id: "color-dark", text: "四、颜色、Display P3 与深色模式层级" },
      {
        type: "p",
        text: "深色模式绝不是把白底直接反成死黑 `#000000`，而是通过 **L0 → L3 表面明度逐级抬升** + **顶部 1px 亮高光发丝边**（`--lg-surface-highlight`）来表达空间层次；同时在支持广色域的 macOS Retina 屏幕上通过 `@supports (color: color(display-p3 1 1 1))` 自动启用 Display P3 增强。",
      },
      {
        type: "table",
        columns: ["表面层级", "浅色 Light", "深色 Dark（明度递增）", "对应 Token"],
        rows: [
          ["**L0 底层画布**", "`#fbfbfc`", "`#0b0c0e`（深沉退后，非纯黑）", "`--lg-bg`"],
          ["**L1 舞台 / 凹槽**", "`#ececee` / `#f3f3f5`", "`#121318` / `#15171c`", "`--lg-stage` / `--lg-muted`"],
          ["**L2 抬升内容面**", "`#ffffff`", "`#181a20`（明显高于 L0）", "`--lg-surface`"],
          [
            "**L3 顶层浮层**",
            "`#ffffff` + 柔阴影",
            "`#20232b` + 顶部 `rgb(255 255 255 / 0.12)` 高光边",
            "`--lg-surface-elevated`",
          ],
        ],
      },
      { type: "h", id: "typography", text: "五、字体排印规范（macOS 语义字阶）" },
      {
        type: "p",
        text: "遵循 Apple 光学排印铁律：**字距（Tracking）与行高（Leading）随字号反向联动**——大标题紧字距紧行高，正文舒适行高零字距，11~12px 微小字号加微正字距防粘连；所有数值、进度、指标卡与表格数字列必须开启 `font-variant-numeric: tabular-nums`。",
      },
      {
        type: "table",
        columns: ["语义层级", "Web Token / 尺寸", "行高", "字距 Tracking", "典型场景"],
        rows: [
          ["**Display**", "`clamp(1.75rem, 3vw, 2.5rem)`", "`1.12`", "`--lg-tracking-display` (`-0.03em`)", "主标题、Hero 指标"],
          ["**Title**", "`--lg-text-title` (`22px`)", "`1.25`", "`--lg-tracking-title` (`-0.02em`)", "分区标题、文档 H1"],
          ["**Lead**", "`--lg-text-lead` (`17px`)", "`1.35`", "`--lg-tracking-lead` (`-0.015em`)", "引导段落、卡片主标题"],
          ["**Body**", "`--lg-text-body` (`15px`)", "`1.55`", "`--lg-tracking-body` (`0`)", "长正文、大号控件"],
          ["**Body Sm**", "`--lg-text-body-sm` (`14px`)", "`1.50`", "`0`", "常规按钮、弹窗正文、输入框"],
          ["**UI**", "`--lg-text-ui` (`13px`)", "`1.45`", "`0`", "macOS 侧边栏、工具栏、表格行"],
          ["**Caption**", "`--lg-text-caption` (`12px`)", "`1.45`", "`--lg-tracking-caption` (`+0.01em`)", "字段说明、错误提示、表头"],
          ["**Micro**", "`--lg-text-micro` (`11px`)", "`1.35`", "`--lg-tracking-micro` (`+0.02em`)", "角标、快捷键键帽"],
        ],
      },
      { type: "h", id: "icons-images", text: "六、图标、图片与组件状态契约" },
      {
        type: "list",
        items: [
          "**图标**：统一 SVG 矢量与 `stroke=\"currentColor\"`；尺寸阶梯 `14px (sm) / 16px (md) / 18px (lg) / 20px (xl)`；装饰性图标必加 `aria-hidden=\"true\"`，纯图标按钮必配 `aria-label` 与 `Tooltip`。",
          "**图片**：照片提供 `@2x` Retina 资源（WebP/AVIF），容器声明明确宽高或 `aspect-ratio` 杜绝 CLS；头像统一使用 `Avatar` 防止破图闪烁；暗色模式下审视白底图片刺眼度。",
          "**统一状态机（`@ui-sdk` 标准）**：所有组件统一使用 `data-open`、`data-pending`、`data-disabled`、`data-invalid`、`data-highlighted`、`data-starting-style`、`data-ending-style`、`data-glass-tone`，严禁混用 `data-state`；异步按钮在内部展示旋转小圈，禁止把系统鼠标改成 `cursor: wait`。",
        ],
      },
    ],
  },
  {
    slug: "motion-spec",
    group: "start",
    title: "动画与物理规范（Fluid Motion）",
    tag: "流体动效",
    signature:
      "基于 Apple Fluid Interfaces 的零延迟响应、全程可打断、物理弹簧参数、橡胶筋边界与无障碍降级规范。",
    description:
      "优秀的界面动画不是“播放一段预设的补间视频”，而是“用户与物理对象之间的实时对话”。本规范定义了全库 CSS 轻量过渡与 WebGL2 流体物理的统一参数基准。",
    blocks: [
      { type: "h", id: "five-laws", text: "一、流体交互五大铁律" },
      {
        type: "list",
        items: [
          "**1. 零延迟响应（Instant Response）**：交互反馈必须在 `pointerdown` 瞬间触发（`0ms` 延迟），严禁等到 `click` 抬起才给视觉反馈；拖拽控件必须 1:1 跟随指针并保留抓取偏移量（grab offset）。",
          "**2. 全程可打断（Interruptibility）**：任何动画进行中都可以被再次点击、反向拖回或按 `Esc` 立即接管，且必须从当前屏幕实时值（presentation value）无缝起步并继承速度，绝不锁死输入。",
          "**3. 空间一致性（Spatial Consistency）**：从右侧滑入的 `Drawer` 必须向右滑出；所有浮层以触发器作为 `transform-origin` 原点展开，建立清晰因果空间关系。",
          "**4. 软边界橡胶筋（Rubber-Banding）**：拖出边界时施加渐进阻力而非生硬卡死，让用户感到「响应正常，但已经到头了」。",
          "**5. 仅动画合成层属性**：CSS 动效优先仅操作 `transform / translate / scale / opacity`；WebGL 液态引擎由 `requestAnimationFrame` 与显示器刷新率同步，静止时自动停机零消耗。",
        ],
      },
      { type: "h", id: "curves-springs", text: "二、标准缓动曲线与弹簧参数表" },
      {
        type: "table",
        columns: ["动效层级", "曲线 / 弹簧参数", "推荐时长 / Response", "典型应用场景"],
        rows: [
          [
            "**瞬时微反馈**",
            "`--lg-ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`)",
            "`100ms ~ 150ms`",
            "非玻璃按钮按压 `scale(0.97)`、输入框边框与焦点环",
          ],
          [
            "**轻量浮层进出**",
            "`--lg-ease-out`",
            "进 `150~180ms` / 出 `120~150ms`",
            "`Tooltip` 缩放渐显、`Dialog` 轻升渐现（退场略快于进场）",
          ],
          [
            "**大面板与堆栈**",
            "`--lg-ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`)",
            "`260ms ~ 360ms`",
            "`Drawer` 边缘滑入、`Toast` 堆栈折叠与展开",
          ],
          [
            "**默认临界弹簧**",
            "`damping: 1.0`, `response: 0.3~0.4s`（无回弹）",
            "物理自然收敛",
            "常规面板位移、`GlassTabs` 透镜滑行、无甩动初速度的过渡",
          ],
          [
            "**手势惯性弹簧**",
            "`damping: 0.8`, `response: 0.3~0.4s`（轻度回弹）",
            "物理自然收敛",
            "**仅限带初速度的手势释放**：`GlassButton` 拖拽松手、`GlassSwitch` 甩动、`Drawer` 甩动吸附",
          ],
          [
            "**WebGL 液态物理**",
            "SDF 液桥融合 + 速度拉伸 + `pulse` 果冻脉动",
            "60/120Hz 实时驱动",
            "`GlassSelect`(拉断)、`GlassPopover`(膨胀)、`GlassMenu`(倾倒)、`GlassActionButton`(液滴融合)",
          ],
        ],
      },
      { type: "h", id: "physics-formulas", text: "三、手势速度投射与橡胶筋公式" },
      {
        type: "p",
        text: "在抽屉甩动吸附、滑块边界拖拉等物理手势中，采用 Apple 官方 *Designing Fluid Interfaces* 指数衰减投射与橡胶筋阻尼公式，而非僵硬的位移阈值判定：",
      },
      {
        type: "code",
        title: "fluid-physics.ts",
        lang: "tsx",
        code: `/**
 * Apple 动量投射公式：根据释放速度预测最终停靠落点，再选择最近吸附点。
 * decelerationRate: 0.998（常规滚动手感）或 0.99（利落吸附手感）
 */
export function projectMomentum(velocityPxPerSec: number, decelerationRate = 0.998): number {
  return ((velocityPxPerSec / 1000) * decelerationRate) / (1 - decelerationRate);
}

/**
 * Apple 橡胶筋软边界公式：拖出边界越远，跟随阻尼越大，避免生硬卡死。
 */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  return (overshoot * dimension * constant) / (dimension + constant * Math.abs(overshoot));
}`,
      },
      { type: "h", id: "a11y-degrade", text: "四、无障碍降级三件套（强制内建）" },
      {
        type: "note",
        text: "减弱动态效果不等于“去掉所有状态反馈”，而是把可能诱发前庭眩晕的位移、缩放与回弹替换为柔和的纯透明度交叉渐隐。",
      },
      {
        type: "table",
        columns: ["系统偏好设置", "CSS 媒体查询", "本库强制降级行为（已内建至 tokens.scss / glass.scss）"],
        rows: [
          [
            "**减弱动态效果**",
            "`@media (prefers-reduced-motion: reduce)`",
            "停用位移/缩放/回弹/骨架扫描/跑马灯循环，保留 `120~180ms` 纯 `opacity` 交叉渐隐",
          ],
          [
            "**降低透明度**",
            "`@media (prefers-reduced-transparency: reduce)`",
            "玻璃与半透明顶栏不透明度提升至 `>= 0.96` 近实色，关闭模糊并强化 `1px` 边界",
          ],
          [
            "**增强对比度**",
            "`@media (prefers-contrast: more)`",
            "加深文字与边框对比度、焦点环自动加粗至 `2.5px`、为玻璃宿主补足清晰外框",
          ],
        ],
      },
    ],
  },
];
