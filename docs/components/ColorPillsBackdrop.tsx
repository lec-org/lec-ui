import { useEffect, useRef, type CSSProperties } from "react";
import { cx } from "../../src/utils/cx";
import styles from "./ColorPillsBackdrop.module.scss";

/** Apple 系统高饱和色板：边缘锐利清晰，最适合展现液态玻璃的边缘折射与色散弯曲 */
const PILL_COLORS = [
  "#0a84ff",
  "#ff6b3d",
  "#30d158",
  "#ff375f",
  "#ffd60a",
  "#bf5af2",
] as const;

export interface ColorPillsBackdropProps {
  /** 紧凑尺寸（用于首页 Bento 画廊卡片，默认 false 为完整展示舞台尺寸） */
  compact?: boolean;
  className?: string;
}

function PillRow({
  shift,
  seconds,
  reverse = false,
  compact = false,
}: {
  shift: number;
  seconds: number;
  reverse?: boolean;
  compact?: boolean;
}) {
  const pills = [...PILL_COLORS, ...PILL_COLORS].map(
    (_, i) => PILL_COLORS[(i + shift) % PILL_COLORS.length],
  );

  return (
    <div
      className={cx(styles.track, reverse && styles.reverse)}
      style={{ "--pill-duration": `${seconds}s` } as CSSProperties}
    >
      {[0, 1].map((half) => (
        <div
          key={half}
          className={cx(styles.half, compact && styles.halfCompact)}
        >
          {pills.map((color, idx) => (
            <span
              key={idx}
              className={cx(styles.pill, compact && styles.pillCompact)}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * 极简克制的双向滑动胶囊色块背景（参考 liquidglass.onemorethink.dev/docs/card）：
 * - 两行圆角胶囊色块以不同节奏反向匀速滑过，左右边缘柔和渐隐；
 * - 配合父舞台的 `data-glass-live` 标记，由 `@lec-space/ui` 原生 WebGL2 引擎以 60fps
 *   实时折射并同步边缘镜像反光（离屏自动进入 Idle-Stop 0% 休眠，无需外部轮询）。
 */
export function ColorPillsBackdrop({
  compact = false,
  className,
}: ColorPillsBackdropProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage =
      root?.closest<HTMLElement>("[data-glass-live]") ?? root?.parentElement;
    if (!stage) return;

    const wakeAll = () => {
      const hosts = stage.querySelectorAll<HTMLElement>(
        "[data-glass-host], [data-glass-anchor]",
      );
      for (const host of hosts) {
        host.dispatchEvent(new Event("glass-measure"));
      }
    };

    // 挂载进入色块模式时立即唤醒同舞台所有玻璃进入 live 60fps 折射；切走时也重采一次静态背景
    const raf = requestAnimationFrame(wakeAll);
    return () => {
      cancelAnimationFrame(raf);
      requestAnimationFrame(wakeAll);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cx(styles.root, compact && styles.rootCompact, className)}
    >
      <PillRow shift={0} seconds={40} compact={compact} />
      <PillRow shift={3} seconds={48} reverse compact={compact} />
    </div>
  );
}
