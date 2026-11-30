# Apple HIG 设计与工程参考手册（@lec-space/ui）

本文档沉淀本库在 Apple HIG（macOS 27）八大原则、深色模式、排印、材质层级、WebGL2 液态光学、流体物理动效与 React 19 实战中验证通过的完整参数、范式与避坑指南。

---

## 1. Apple 八大设计原则 → 组件决策准绳

1. **Purpose 目标感**：明确不做什么——本包只做纯净双层原子，绝不混入业务组件。
2. **Agency 能动性**：让用户掌控节奏与可撤销性——破坏性操作优先可撤销 `Toast`，不可逆动作才用 `Alert` / `Dialog` / `GlassSlideToConfirm`；异步按钮内置防连点。
3. **Responsibility 责任感**：默认内置无障碍三件套、WCAG AA（`>= 4.5:1`）对比度与前庭安全。
4. **Familiarity 熟悉感**：遵循 macOS 习惯（`⌘K` 检索、`Esc` 关浮层、方向键游走、视觉一致则行为一致）。
5. **Flexibility 灵活性**：兼容键鼠/触控板/触屏三模态与浏览器字号缩放（Dynamic Type）。
6. **Simplicity 简洁（非空洞极简）**：突出主路径，次级动作收进菜单；用顺序、留白、字重与对比建立清晰层级。
7. **Craft 匠心**：同心圆角、光学字距、精准对齐、零延迟反馈与 0% 静止功耗经得起逐帧审视。
8. **Delight 愉悦感**：前七条全部做对后的自然产物——液态拉断、磁吸落位与物理弹簧皆与用户手势因果绑定，拒绝无意义装饰晃动。

---

## 2. 深色模式、全状态矩阵、排印与图标规范（液态 & 非液态通用）

### 深色模式（Dark Mode）落地规范
- **零硬编码色值**：禁止直接写 `#fff`、`#000`、`#f5f5f5` 或固定半透黑来画表面与边框（实心品牌底上的纯白字等明确高对比场景除外）；统一消费语义 Token：
  - **表面四阶（深色明度递增，绝非死黑 `#000`）**：`--lg-bg`（L0 `#fbfbfc` / `#0b0c0e`）→ `--lg-stage` / `--lg-muted`（L1 `#ececee` / `#121318`）→ `--lg-surface`（L2 `#ffffff` / `#181a20`）→ `--lg-surface-elevated`（L3 `#ffffff` / `#20232b`）。
  - **文本三阶**：`--lg-fg`（主文）→ `--lg-fg-muted`（次级说明）→ `--lg-fg-faint`（占位/辅助）。
  - **边界与顶边高光**：`--lg-border`、`--lg-border-strong`、`--lg-surface-highlight`（深色模式顶部 `rgb(255 255 255 / 0.12)` 发丝高光边，替代浅色黑阴影构建空间深度）。
  - **广色域增强**：在支持 `color(display-p3 ...)` 的屏幕自动启用 Display P3 强调色。
- **透明玻璃文字反色**：所有 `material="clear"` 液态玻璃宿主必须混入 `@include mixins.glass-tone-ink`，由引擎写入 `data-glass-tone="light|dark"` 自动切换明暗文字。
- **双主题验收**：每次新增或改动组件，必须在文档站切一遍浅色与深色模式肉眼核对对比度、阴影/顶边高光、选中底色与浮层区分度。

### 通用交互状态与边缘态自检表

| 维度 | 必须覆盖的细节 |
| --- | --- |
| **8 类交互态** | `default` / `hover`（限 `hover: hover` + `pointer: fine`） / `active`（`pointerdown` `0ms` 响应、`85ms` 压缩） / `focus-visible`（`@include mixins.focus-ring`） / `selected·checked·current` / `disabled`（降透明 + `not-allowed`） / `pending`（内置防连点与紧凑态反馈，禁止 `cursor: wait`） / `invalid·error`（优先行内即时校验） |
| **键盘与焦点** | `Tab` 顺序自然、`Enter`/`Space` 触发、`Esc` 关闭浮层且焦点回还触发器、列表支持方向键与 typeahead |
| **热区与间距** | 相邻按钮间距 `>= 8px` 防误触；触控友好场景通过透明内边距扩展热区至 `>= 44×44px` |
| **边界与溢出** | 弹性行内子项加 `min-width: 0`；超长标题截断或优雅换行；空列表、无数据、极窄宽度不塌陷 |
| **四类语义反馈** | 状态（status）、完成（completion）、警告（warning）、错误（error）视觉区分明确，标签直白具体 |

### 光学排印规范（字距与行高随字号反向联动）

| 语义层级 | Token / 尺寸 | 行高 | 字距 Tracking | 典型场景 |
| --- | --- | --- | --- | --- |
| **Display** | `clamp(1.75rem, 3vw, 2.5rem)` | `1.12` | `--lg-tracking-display` (`-0.03em`) | 主标题、Hero 指标 |
| **Title** | `--lg-text-title` (`22px`) | `1.25` | `--lg-tracking-title` (`-0.02em`) | 分区标题、文档 H1 |
| **Lead** | `--lg-text-lead` (`17px`) | `1.35` | `--lg-tracking-lead` (`-0.015em`) | 引导段、卡片主标题 |
| **Body / Sm** | `15px` / `14px` | `1.55` / `1.50` | `0` | 正文、常规按钮、表单输入 |
| **UI** | `--lg-text-ui` (`13px`) | `1.45` | `0` | 侧栏、工具栏、表格行 |
| **Caption** | `--lg-text-caption` (`12px`) | `1.45` | `+0.01em` | 字段说明、错误、表头 |
| **Micro** | `--lg-text-micro` (`11px`) | `1.35` | `+0.02em` | 角标、快捷键键帽 |

- 强制使用 `rem` 字阶以尊重用户系统字号设置（Dynamic Type）；所有变动数字、页码、统计卡、计时与表格数值列必须加 `font-variant-numeric: tabular-nums`。

### 图标、图片与几何黄金参数
- **图标**：统一 SVG 矢量 + `stroke="currentColor"`；阶梯 `14 / 16 / 18 / 20px`；装饰图标必加 `aria-hidden="true"`，纯图标按钮必配 `aria-label`（建议带 `Tooltip`）。
- **图片**：声明明确宽高或 `aspect-ratio` 杜绝 CLS；头像统一用 `Avatar` 防破图；暗色模式检查白底图刺眼度。
- **同心圆角**：`R_inner = max(4px, R_outer - Padding)`。
  - `Mention`：`24px` 高 + `20px` 圆形头像 + `2px` 边距（`sm`: `20px` + `16px`）；`GlassMention`：`26px` + `22px`（`sm`: `22px` + `18px`）；默认无描边、去冗余 `@` 前缀，`self` 实心强调 vs 他人柔淡底色。
  - 中文行内混排：`inline-flex` 药丸用 `vertical-align: middle` + `box-sizing: border-box`（禁止 `-0.22em` 下坠）。
  - `GlassCheckbox`：逻辑 `16 / 18 / 22px` + `CAP = 1.14`；圆形 SDF 圆角半径须严格 `< Math.min(hx, hy) - 0.5` 防边缘奇异高光。
  - `GlassToolbar`：`floating` 悬浮胶囊的 `scrollEdge` 须内缩并加左右 `12%` 线性渐变 `mask-image` 羽化；仅 `attached` 贴顶栏通栏铺满。

---

## 3. 动效曲线、流体物理与 WebGL2 引擎契约

### 动效曲线与弹簧标尺

| 类别 | Token / 物理参数 | 时长 / Response | 适用场景 |
| --- | --- | --- | --- |
| **瞬时按压 / 收起** | `--lg-ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`) | 按压 `85ms` / 退场 `145–160ms` | `@mixin pressable` 下沉、浮层关闭、颜色切换 |
| **面板 / 滑块 / FLIP** | `--lg-ease-drawer` (`cubic-bezier(0.32, 0.72, 0, 1)`) | `220–260ms`（抽屉 `260–360ms`） | 浮层展开、滑动指示块、页码 FLIP、箭头旋转 |
| **轻弹性回弹** | `--lg-ease-spring` (`cubic-bezier(0.34, 1.4, 0.64, 1)`) | `200–240ms` | 松手回弹、Radio 白点/勾选/清除按钮弹入 |
| **默认临界弹簧** | `damping: 1.0`, `response: 0.3–0.4s`（无过冲） | 物理收敛 | 常规位移、透镜滑行、无甩动初速度的过渡 |
| **手势惯性弹簧** | `damping: ~0.8`, `response: 0.3–0.4s`（轻回弹） | 物理收敛 | **仅限带甩动/拖拽初速度的手势释放** |

### 流体物理五大法则与公式
1. **零延迟响应**：在 `pointerdown` 立即响应（`0ms`），拖拽 1:1 跟踪并保留抓取偏移量（`grabOffset`），配合 `setPointerCapture` 与小防误触阈值（~3–10px）。
2. **全程可打断**：绝不锁死输入；中途反向从当前屏幕实时值（presentation value）起步并接续速度。
3. **空间对称与原点锚定**：右进右出、下进下出；浮层 `transform-origin` 指向触发器并按 `[data-side]` 偏移 `4–6px` 浮现。
4. **软边界橡胶筋与动量投射**（用于抽屉甩动、滑块出界等手势）：
   ```ts
   // Apple 指数衰减动量投射（d = 0.998 常规滚动 / 0.99 利落吸附）
   export const projectMomentum = (vPxPerSec: number, d = 0.998) =>
     ((vPxPerSec / 1000) * d) / (1 - d);

   // Apple 橡胶筋软边界（出界越远阻尼越大）
   export const rubberband = (overshoot: number, dim: number, c = 0.55) =>
     (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
   ```
5. **仅动画合成层属性**：优先 `transform / translate / scale / opacity`；禁止全视口背景持续晃动或 ~0.2Hz 低频摇摆（防前庭眩晕）。

### WebGL2 引擎选型与 `data-glass-live` 契约
- **`GlassLayer`**：按钮、卡片、侧栏、工具栏、Dock、提及胶囊、Toast。
- **`useGlassPopup`**：触发器→浮层果冻拉丝与形变（`Select` / `DropdownMenu` / `Popover` / `Menu` / `Combobox`；含输入框加 `interactiveInput: true`）。
- **`GlassLens`**：分段/选项卡滑动放大透镜（`GlassTabs`）。
- **`useGlassTrack`**：微距轨道/底盒控件（`GlassSwitch` / `GlassSlider` / `GlassCheckbox`）。
- **材质堆叠红线**：严禁两层浅色透明玻璃直接堆叠；同屏高饱和 `tinted` 玻璃按钮不超过 3 个；越大表面越厚重（模糊与阴影更深）；阻断式模态配压暗衬底聚焦，非阻断面板不加黑幕。
- **动态背景 `data-glass-live`**：默认 `live={false}` 静止 0% GPU；移动背景容器标 `data-glass-live` 后，`GlassLayer` / `useGlassPopup` / `GlassBadge` 自动 60fps 实时折射与边缘镜像，内层 `data-glass-live="false"` 可显式豁免，离屏仍 0% 休眠。

---

## 4. 高频动效代码范式

### 范式 A · StrictMode 安全滑动指示器 + FLIP 滚窗（参考 `Pagination`）
```tsx
useLayoutEffect(() => {
  // ready 必须放在 effect 局部变量中，禁止存在跨挂载 useRef（防止 StrictMode 取消首帧 rAF 后永久失活）
  let ready = false;
  let rafId = 0;

  const sync = (allowMotion: boolean) => {
    // 1. 先 cancel 在途 WAAPI 动画，再统一测量真实目标几何（避免动画首帧污染测量）
    // 2. 用 (rect.left + rect.right) / 2 中心反推，免疫 :active scale 干扰
    // 3. 位移项做 FLIP 横滑；新滚入项沿行进方向滑入；居中原地接住的白块做磁吸 scale 回弹
    // 4. 直接写标准 ind.style.transform / width / height，不依赖 CSS 变量插值
    if (!ready && !rafId) {
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        ready = true;
        ind.dataset.ready = "";
      });
    }
  };

  sync(false);
  return () => {
    cancelAnimationFrame(rafId);
    delete ind.dataset.ready;
  };
}, []);
```

### 范式 B · CSS Grid 顺滑折叠退场（参考 `Callout`）
```scss
.collapse {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition:
    grid-template-rows 200ms var(--lg-ease-drawer),
    opacity 150ms var(--lg-ease-out);

  &[data-closing] {
    grid-template-rows: 0fr;
    opacity: 0;
  }
}

.collapseInner {
  overflow: hidden;
  min-height: 0;
}
```

### 范式 C · 触发侧 `[data-side]` 方向浮现（参考 `Combobox` / `Tooltip` / `Toast`）
- 按 `[data-side="top" | "bottom" | "left" | "right"]` 在 `@starting-style` 向触发侧偏移 `4–6px` 过渡到 `translate: 0`；
- `Tooltip` 在 `[data-instant]` 下保持 `transition: none`，实现跨图标连续浏览零延迟。

---

## 5. 无障碍三件套（强制）

| 系统偏好 | 媒体查询 | 强制降级行为 |
| --- | --- | --- |
| **减弱动效** | `@media (prefers-reduced-motion: reduce)` | 停用位移/缩放/回弹/FLIP/滚数/循环跑马灯，降级为 `120–180ms` 纯 `opacity` 交叉渐隐 |
| **降低透明** | `@media (prefers-reduced-transparency: reduce)` | 玻璃与半透顶栏提不透明度至 `>= 0.96` 近实色，关闭模糊并强化 `1px` 边界 |
| **增强对比** | `@media (prefers-contrast: more)` | 加深文字与边框对比度、焦点环自动加粗至 `2.5px` |

---

## 6. 实战踩坑红黑榜

| 踩坑现象 | 根因 | 正确做法 |
| --- | --- | --- |
| 滑动指示块开发模式完全不滑、直接瞬移 | 首帧 `ready` 存在 `useRef`，StrictMode 取消了首次 `rAF` 导致 `data-ready` 永不挂载 | 用 `useLayoutEffect` 局部变量 `let ready = false` 并在 cleanup 删除 `data-ready` |
| 分页器中段（`6→7→8`）只有按下没有切页动效 | 当前槽位居中坐标不变，数字硬替换 | 页码加 FLIP 横滑 + 方向淡入 + 居中白块磁吸回弹 |
| 滚动色块上玻璃边缘反光定格在旧颜色 | `live=false` 时 `reflection.live` 亦为 `false`，且未覆盖 `useGlassPopup` | 引擎层统一支持 `data-glass-live` 继承并同步 `reflection.live` |
| 悬浮胶囊工具栏下露出硬切白色矩形横条 | `scrollEdge="soft"` 在 `floating` 形态下未做左右羽化 | 悬浮态内缩 + 左右 `12%` `mask-image` 渐隐；浮空示例关闭 `scrollEdge` |
| 行内 Mention 标签相对中文下坠、头像挤压 | `inline-flex` 用了 `-0.22em` 且缺 `box-sizing: border-box` | 改用 `vertical-align: middle` + `box-sizing: border-box` + `2px` 同心边距 |
| 下拉箭头旋转生硬跳变 | `transition: transform` 写在外层按钮而非内部 `svg` | 精准写在 `.iconBtn svg` 上 |
| 多画布各自创建 WebGL Context 导致玻璃黑屏 | 浏览器单页 WebGL Context 上限约 8–16 个，抢占主引擎 | 严禁独立创建 WebGL Context；背景优先轻量 DOM（如 `ColorPillsBackdrop`） |
