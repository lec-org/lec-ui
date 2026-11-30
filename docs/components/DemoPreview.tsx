import { Code2, Eye } from "lucide-react";
import { useState } from "react";
import { SegmentedControl } from "../../src/primitives/segmented-control";
import { cx } from "../../src/utils/cx";
import type { StageBackdrop } from "../data/types";
import { DEMOS } from "../demos";
import { CodeBlock } from "./CodeBlock";
import { ColorPillsBackdrop } from "./ColorPillsBackdrop";
import styles from "./DemoPreview.module.scss";

export type DemoPreviewProps = {
  /** 注册在 docs/demos 中的演示 ID */
  id: string;
  /** 可选示例说明标题 */
  title?: string;
  /** 默认舞台衬底类型 */
  defaultBackdrop?: StageBackdrop;
  /** 浮层类演示需要更高且允许溢出的舞台 */
  tall?: boolean;
};

const VIEW_OPTIONS = [
  { value: "preview" as const, label: "预览", icon: <Eye /> },
  { value: "code" as const, label: "代码", icon: <Code2 /> },
];

const BACKDROP_OPTIONS: ReadonlyArray<{ value: StageBackdrop; label: string }> = [
  { value: "orbs", label: "色块" },
  { value: "words", label: "排版" },
  { value: "neutral", label: "纯灰" },
];

/**
 * 文档站交互式预览舞台（工具栏全部由本库 SegmentedControl 平滑滑动白块自举）：
 * - 顶部支持 预览 / 代码 切换（切换至代码时保持预览 DOM 挂载，避免 WebGL 玻璃重置闪烁）
 * - 支持一键切换舞台衬底（实时流体流光 / 排版光学网格 / 纯净中性灰），直观展示玻璃折射与对比度
 */
export function DemoPreview({
  id,
  title,
  defaultBackdrop = "orbs",
  tall,
}: DemoPreviewProps) {
  const demo = DEMOS[id];
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [backdrop, setBackdrop] = useState<StageBackdrop>(defaultBackdrop);

  if (!demo) {
    return null;
  }

  const { Component, source } = demo;

  return (
    <figure style={{ margin: 0 }}>
      <div className={styles.card}>
        <div className={styles.toolbar}>
          <SegmentedControl<"preview" | "code">
            aria-label={title ?? "示例视图"}
            size="md"
            value={tab}
            onValueChange={setTab}
            options={VIEW_OPTIONS}
          />

          <div className={styles.rightTools}>
            {tab === "preview" && (
              <SegmentedControl<StageBackdrop>
                aria-label="切换舞台背景"
                size="sm"
                shape="pill"
                value={backdrop}
                onValueChange={setBackdrop}
                options={BACKDROP_OPTIONS}
              />
            )}
          </div>
        </div>

        {/* 保持挂载，查看代码再切回预览时保留交互状态 */}
        <div
          data-glass-live={backdrop === "orbs" ? "" : undefined}
          className={cx(
            styles.stage,
            tall && styles.stageTall,
            backdrop === "neutral" && styles.stageNeutral,
            backdrop === "words" && styles.stageWords,
            tab !== "preview" && styles.hidden,
          )}
        >
          {backdrop === "orbs" && (
            <div className={styles.backdropFluid} aria-hidden="true">
              <ColorPillsBackdrop />
            </div>
          )}
          {backdrop === "words" && (
            <div className={styles.backdropWords} aria-hidden="true">
              <span className={styles.wordAccent}>MACOS 27 · LIQUID GLASS</span>
              <span>OPTICAL REFRACTION</span>
              <span className={styles.wordSub}>
                WEBGL2 · DISPERSION · FRESNEL · CAUSTIC
              </span>
            </div>
          )}
          <div className={styles.stageInner}>
            <Component />
          </div>
        </div>

        {tab === "code" && <CodeBlock code={source} bare />}
      </div>
      {title && <figcaption className={styles.caption}>{title}</figcaption>}
    </figure>
  );
}
