/**
 * @lec-space/ui 主聚合入口（LEC 平台统一 UI 组件库 · Apple HIG macOS 27）。
 *
 * 内部清晰分为五层：
 * - `@lec-space/ui/glass`：Liquid Glass 液态玻璃壳层与交互原子（21 组 + WebGL2 光学引擎）
 * - `@lec-space/ui/primitives`：内容区无玻璃基础原语（67 组，零 WebGL 依赖）
 * - `@lec-space/ui/icons`：SF Symbols 光学对齐统一矢量图标集（32 组，零外部依赖）
 * - `@lec-space/ui/form`：B 端强类型表单方案（独立子路径，按需加载 `@tanstack/react-form`）
 * - `@lec-space/ui/charts`：Apple HIG 数据可视化图表层（独立子路径，按需加载 `@tanstack/charts`，零 WebGL2）
 * - 生产环境亦支持按单组件子路径导入（例如 `@lec-space/ui/dock`、`@lec-space/ui/plain-select`）实现最小按需体积。
 */
export * from "./glass";
export * from "./icons";
export * from "./primitives";
