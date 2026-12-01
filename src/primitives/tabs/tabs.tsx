import {
  Tabs as SdkTabs,
  TabsIndicator as SdkTabsIndicator,
  TabsList as SdkTabsList,
  TabsPanel as SdkTabsPanel,
  TabsTab as SdkTabsTab,
  TabsTabIcon as SdkTabsTabIcon,
} from "@ui-sdk/react/tabs";
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from "react";
import { cx, mergeClassName } from "../../utils/cx";
import styles from "./tabs.module.scss";

/** 选项卡视觉风格：发丝底线滑条 / 凹槽胶囊滑块 */
export type TabsVariant = "underline" | "pill";

export type TabsProps = ComponentPropsWithoutRef<typeof SdkTabs>;

/**
 * 内容区无玻璃选项卡容器（基于 @ui-sdk/react/tabs，零 WebGL）。
 * 适用于卡片、弹窗、详情页内部的子视图切换，支持水平/垂直布局、方向键导航与 `hiddenUntilFound`。
 */
export function Tabs({ className, ...rest }: TabsProps) {
  return (
    <SdkTabs
      {...rest}
      className={mergeClassName(styles.root, className)}
    />
  );
}

export type TabsListProps = Omit<
  ComponentPropsWithoutRef<typeof SdkTabsList>,
  "children"
> & {
  /** 选项卡子项 */
  children?: ReactNode;
  /** 视觉风格，默认 underline */
  variant?: TabsVariant;
};

/** 选项卡标题栏（内置 StrictMode 安全的滑动指示条，首帧瞬间落位、切换顺滑跟随） */
export function TabsList({
  variant = "underline",
  children,
  className,
  ...rest
}: TabsListProps) {
  const indicatorRef = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    const el = indicatorRef.current;
    if (!el) return;
    // 首帧就绪标记放在局部变量与 rAF 内，避免 React StrictMode 双挂载取消首帧 rAF 后永久失活
    let rafId = requestAnimationFrame(() => {
      rafId = 0;
      el.dataset.ready = "";
    });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      delete el.dataset.ready;
    };
  }, []);

  return (
    <SdkTabsList
      {...rest}
      className={mergeClassName(cx(styles.list, styles[variant]), className)}
    >
      {children}
      <SdkTabsIndicator ref={indicatorRef} className={styles.indicator} />
    </SdkTabsList>
  );
}

export type TabsTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof SdkTabsTab>,
  "children"
> & {
  /** 选项标签文案 */
  children?: ReactNode;
  /** 可选前导图标（自动跳过读屏器，支持 RTL 镜像） */
  icon?: ReactNode;
  /** 是否在 RTL 布局下镜像前导图标 */
  mirrorIcon?: boolean;
};

/** 单个选项卡触发按钮 */
export function TabsTrigger({
  children,
  icon,
  mirrorIcon,
  className,
  ...rest
}: TabsTriggerProps) {
  return (
    <SdkTabsTab
      {...rest}
      className={mergeClassName(styles.tab, className)}
    >
      {icon !== undefined && (
        <SdkTabsTabIcon mirror={mirrorIcon} className={styles.tabIcon}>
          {icon}
        </SdkTabsTabIcon>
      )}
      {children}
    </SdkTabsTab>
  );
}

export type TabsContentProps = ComponentPropsWithoutRef<typeof SdkTabsPanel>;

/** 选项卡对应的内容面板 */
export function TabsContent({ className, ...rest }: TabsContentProps) {
  return (
    <SdkTabsPanel
      {...rest}
      className={mergeClassName(styles.panel, className)}
    />
  );
}
