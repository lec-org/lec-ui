import { Code2, Eye } from "lucide-react";
import { useState } from "react";
import { cx } from "../../src/utils/cx";
import type { StageBackdrop } from "../data/types";
import { DEMOS } from "../demos";
import { CodeBlock } from "./CodeBlock";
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

const BACKDROPS: ReadonlyArray<{ id: StageBackdrop; label: string }> = [
  { id: "orbs", label: "色球" },
  { id: "words", label: "排版" },
  { id: "neutral", label: "纯灰" },
];

/**
 * 文档站交互式预览舞台：
 * - 顶部支持 预览 / 代码 切换（切换至代码时保持预览 DOM 挂载，避免 WebGL 玻璃重置闪烁）
 * - 支持一键切换舞台衬底（色球折射 / 排版文字 / 纯净中性灰），便于直观测试光学质感与对比度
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
          <div className={styles.tabs} role="tablist" aria-label={title ?? "示例视图"}>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "preview"}
              className={cx(styles.tabBtn, tab === "preview" && styles.tabActive)}
              onClick={() => setTab("preview")}
            >
              <Eye size={13} />
              预览
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "code"}
              className={cx(styles.tabBtn, tab === "code" && styles.tabActive)}
              onClick={() => setTab("code")}
            >
              <Code2 size={13} />
              代码
            </button>
          </div>

          <div className={styles.rightTools}>
            {tab === "preview" && (
              <div className={styles.backdropSwitch} aria-label="切换舞台背景">
                {BACKDROPS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={cx(
                      styles.bgBtn,
                      backdrop === item.id && styles.bgActive,
                    )}
                    onClick={() => setBackdrop(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 保持挂载，查看代码再切回预览时保留交互状态 */}
        <div
          className={cx(
            styles.stage,
            tall && styles.stageTall,
            backdrop === "neutral" && styles.stageNeutral,
            tab !== "preview" && styles.hidden,
          )}
        >
          {backdrop === "orbs" && (
            <div className={styles.backdropOrbs} aria-hidden="true">
              <div className={styles.orbCoral} />
              <div className={styles.orbSky} />
              <div className={styles.orbMint} />
              <div className={styles.orbAmber} />
            </div>
          )}
          {backdrop === "words" && (
            <div className={styles.backdropWords} aria-hidden="true">
              <span>LIQUID GLASS</span>
              <span>OPTICAL ENGINE</span>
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
