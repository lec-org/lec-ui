# 第三方开源声明与致谢（Third-Party Notices）

`@lec-space/ui` 在开发过程中直接基于、改写或参考了以下开源项目的核心代码、光学参数、着色器算法与无头交互内核。在此向各位作者与社区维护者致以诚挚谢意，并严格依照各上游项目的开源协议保留其版权与许可声明。

---

## 1. liquid-glass（Bilal Abdullah Gürşen）

- **项目仓库**：https://github.com/bilalgursen/liquid-glass
- **官方主页**：https://liquidglass.onemorethink.dev
- **开源协议**：MIT License
- **在本项目中的使用范围**：
  - `src/engine/` 下的原生 WebGL2 液态玻璃折射光学引擎、DOM 快照采样管线、弹簧物理驱动交互、浮层液态拉伸/融合机制与光学参数预设（`engine.ts`、`dom-snapshot.ts`、`glass-layer.tsx`、`glass-popup.tsx`、`glass-track.ts`）以及 `src/glass/` 下的液态玻璃交互组件原型。

以下为上游仓库完整的 MIT 版权与许可原文：

```text
MIT License

Copyright (c) 2026 Bilal Abdullah Gürşen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 2. Glass-HQ / liquid-glass

- **项目仓库**：https://github.com/Glass-HQ/liquid-glass
- **开源协议**：MIT License
- **参考范围**：`src/engine/engine.ts` 中引用的光学响应、微光（GLOW）、指针光效（LIGHT）与橡胶筋拉扯物理常量（PULL）。

---

## 3. liquid-glass-studio

- **项目仓库**：https://github.com/iyinchao/liquid-glass-studio
- **参考范围**：`src/engine/engine.ts` 中引用的边缘折射镜像（MIRROR）光学研究与参数参考。

---

## 4. 核心运行时开源依赖

`@lec-space/ui` 同时依赖以下优秀开源项目（由包管理器按各自开源协议安装与分发）：

- **[@ui-sdk/core & @ui-sdk/react](https://github.com/vercel-labs/ui)**（vercel-labs/ui）：无头交互状态机、键盘导航、焦点管理与 ARIA 无障碍行为层。
- **[@tanstack/react-form](https://tanstack.com/form)**（TanStack，MIT License）：强类型无头表单状态机，支撑 `@lec-space/ui/form`。
- **[@tanstack/charts](https://tanstack.com/charts)**（TanStack，MIT License）：可组合数据可视化底层能力，支撑 `@lec-space/ui/charts`。
