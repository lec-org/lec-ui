#!/usr/bin/env node
/**
 * @lec-space/ui 组件静态红线自动审查脚本（闸门 A）
 *
 * 用法：
 *   node .agents/skills/ui-component-audit/scripts/audit-component.mjs src/primitives/calendar
 *   node .agents/skills/ui-component-audit/scripts/audit-component.mjs src/primitives/calendar src/primitives/tags-input
 *   node .agents/skills/ui-component-audit/scripts/audit-component.mjs --all-primitives
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../../../..");

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error(
    "用法：node audit-component.mjs <组件目录路径...> | --all-primitives | --all-glass",
  );
  process.exit(2);
}

/** 解析目标目录列表 */
function resolveTargets(cliArgs) {
  const dirs = [];
  for (const arg of cliArgs) {
    if (arg === "--all-primitives" || arg === "--all-glass") {
      const base = join(ROOT, "src", arg === "--all-glass" ? "glass" : "primitives");
      for (const entry of readdirSync(base)) {
        const full = join(base, entry);
        if (statSync(full).isDirectory()) dirs.push(full);
      }
    } else {
      const full = resolve(ROOT, arg);
      if (!existsSync(full)) {
        console.error(`[ERROR] 路径不存在：${arg}`);
        process.exit(2);
      }
      dirs.push(full);
    }
  }
  return dirs;
}

/** 递归收集目录下所有 .ts/.tsx/.scss 文件 */
function collectFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      out.push(...collectFiles(full));
    } else if (/\.(tsx?|scss)$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

/** 读取工程注册文件用于导出完整性检查 */
const pkgJson = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const viteConfigText = readFileSync(join(ROOT, "vite.config.ts"), "utf8");
const sizeBudget = JSON.parse(readFileSync(join(ROOT, "size-budget.json"), "utf8"));
const primitivesIndexText = readFileSync(join(ROOT, "src/primitives/index.ts"), "utf8");
const glassIndexText = readFileSync(join(ROOT, "src/glass/index.ts"), "utf8");

let totalErrors = 0;
let totalWarnings = 0;

function report(level, relFile, line, message) {
  if (level === "ERROR") totalErrors++;
  else totalWarnings++;
  const loc = line ? `${relFile}:${line}` : relFile;
  console.log(`  [${level}] ${loc} — ${message}`);
}

/** 审查单个 .ts / .tsx 文件 */
function auditTsx(filePath, isPrimitive) {
  const rel = relative(ROOT, filePath);
  const content = readFileSync(filePath, "utf8");
  const lines = content.split("\n");

  lines.forEach((lineText, idx) => {
    const lineNo = idx + 1;
    const trimmed = lineText.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("*")) return;

    // 1. 禁止使用 data-state（统一使用语义化 data-open/disabled/invalid 等）
    if (/\bdata-state\b/.test(lineText)) {
      report("ERROR", rel, lineNo, "检测到禁用属性 data-state，请改为语义化 data-open / data-disabled / data-invalid 等");
    }

    // 2. 禁止在组件中裸用原生 <select>（Calendar/Popover 等下拉应复用本库 Select）
    if (/<select[\s>]/i.test(lineText) || /\bCalendar(?:Month|Year)Select\b/.test(lineText)) {
      report("ERROR", rel, lineNo, "检测到原生 <select> 或系统原生年月选择器，请改用本库 Select 原语保证动效与外观一致");
    }

    // 3. 禁止手写常见内联 <svg>（应统一沉淀至 src/icons/）
    if (/<svg[\s>]/i.test(lineText) && !rel.startsWith("src/icons/")) {
      report("WARN", rel, lineNo, "检测到内联 <svg>，若属通用界面图标请统一复用或补充至 src/icons/");
    }

    // 4. 禁止在 primitives 中引入 WebGL / three / 玻璃引擎
    if (isPrimitive && /from\s+["'](\.\.\/\.\.\/engine|three)["']/.test(lineText)) {
      report("ERROR", rel, lineNo, "src/primitives/ 严禁引入 WebGL 引擎或 three 依赖");
    }

    // 5. 禁止创建独立 WebGL Context
    if (/getContext\(\s*["']webgl/.test(lineText)) {
      report("ERROR", rel, lineNo, "严禁在单组件内独立创建 WebGL Context，必须共享 src/engine/engine.ts");
    }

    // 6. 禁止 cursor: wait（pending 态不得改为沙漏光标）
    if (/cursor:\s*["']?wait/.test(lineText)) {
      report("ERROR", rel, lineNo, "pending 态禁止设置 cursor: wait");
    }
  });
}

/** 审查单个 .module.scss 文件 */
function auditScss(filePath, isPrimitive) {
  const rel = relative(ROOT, filePath);
  const content = readFileSync(filePath, "utf8");
  const lines = content.split("\n");

  // 1. 必须声明 @layer lg.components（兼容通过 @include 转发共享菜单样式的薄壳文件）
  const isForwardedStyles = /@include\s+[a-z0-9_-]+\.menu-styles/i.test(content);
  if (!isForwardedStyles && !/@layer\s+lg\.components/.test(content)) {
    report("ERROR", rel, 1, "缺少 @layer lg.components 层声明");
  }

  // 2. 有动画或过渡时必须包含 prefers-reduced-motion 降级
  const hasMotion = /\b(transition|animation)\s*:/.test(content);
  if (hasMotion && !/prefers-reduced-motion/.test(content)) {
    report("ERROR", rel, 1, "存在 transition/animation 动效但缺少 @media (prefers-reduced-motion: reduce) 降级");
  }

  // 3. 使用 backdrop-filter 时必须响应 prefers-reduced-transparency
  const hasBackdropFilter = /backdrop-filter\s*:/.test(content);
  if (hasBackdropFilter && !/prefers-reduced-transparency/.test(content)) {
    report("ERROR", rel, 1, "使用了 backdrop-filter 但缺少 @media (prefers-reduced-transparency: reduce) 降级");
  }

  // 4. 提醒补齐 prefers-contrast: more（高对比增强）
  if (!isForwardedStyles && !/prefers-contrast:\s*more/.test(content)) {
    report("WARN", rel, 1, "未发现 @media (prefers-contrast: more) 专项强化，请确认是否需加深边框/选中态对比度");
  }

  // 5. 长列表 overflow-y: auto 建议配细滚动条（支持复用 @include mixins.thin-scrollbar）
  if (
    /overflow-y:\s*auto/.test(content) &&
    !/scrollbar-width|::-webkit-scrollbar|thin-scrollbar/.test(content)
  ) {
    report("WARN", rel, 1, "检测到 overflow-y: auto 但未配置 macOS 极细滚动条样式（@include mixins.thin-scrollbar）");
  }

  // 6. 逐行扫描非逻辑属性、裸 :hover、硬编码黑白灰与 cursor: wait
  let insideSafeHoverMedia = false;
  let mediaDepth = 0;

  lines.forEach((lineText, idx) => {
    const lineNo = idx + 1;
    const trimmed = lineText.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) return;

    if (/@media\s*\([^)]*(hover:\s*hover|prefers-reduced-motion:\s*reduce)/.test(lineText)) {
      insideSafeHoverMedia = true;
      mediaDepth = 0;
    }
    if (insideSafeHoverMedia) {
      for (const ch of lineText) {
        if (ch === "{") mediaDepth++;
        else if (ch === "}") {
          mediaDepth--;
          if (mediaDepth <= 0) insideSafeHoverMedia = false;
        }
      }
    }

    // 非逻辑方向属性（RTL 兼容）
    if (/\b(margin-left|margin-right|padding-left|padding-right|text-align:\s*(left|right)|border-left|border-right)\b/.test(lineText)) {
      report("WARN", rel, lineNo, `发现非逻辑方向属性「${trimmed}」，请优先改用 margin-inline / padding-inline / text-align: start 等逻辑属性`);
    }

    // 裸 :hover（不含 ::-webkit-scrollbar 悬停及纯层叠 z-index 抬升）
    const nextChunk = `${lines[idx + 1] ?? ""} ${lines[idx + 2] ?? ""} ${lines[idx + 3] ?? ""}`;
    if (/:hover\b/.test(lineText) && !insideSafeHoverMedia && !/::-webkit-scrollbar/.test(lineText) && !/z-index\s*:/.test(nextChunk)) {
      report("WARN", rel, lineNo, "检测到未被 @media (hover: hover) and (pointer: fine) 包裹的 :hover，可能造成触屏粘滞");
    }

    // 禁用 cursor: wait
    if (/cursor:\s*wait\b/.test(lineText)) {
      report("ERROR", rel, lineNo, "pending 态禁止使用 cursor: wait");
    }

    // 疑似硬编码纯黑白背景或文字色（排除 box-shadow 阴影与 color-mix / 注释）
    if (
      /^\s*(color|background|background-color|border-color)\s*:\s*(#(?:000|fff|ffffff|000000|f5f5f5|333|666|999)\b)/i.test(
        lineText,
      )
    ) {
      report("ERROR", rel, lineNo, `检测到硬编码黑白灰「${trimmed}」，请改用 --lg-* 语义 Token`);
    }

    // primitives 滥用 backdrop-filter 提醒（Backdrop 遮罩除外）
    if (isPrimitive && /backdrop-filter\s*:\s*blur/.test(lineText) && !rel.includes("dialog") && !rel.includes("drawer") && !rel.includes("alert")) {
      report("WARN", rel, lineNo, "src/primitives/ 应克制使用 backdrop-filter，确认非滥用玻璃效果");
    }
  });
}

/** 审查导出与打包注册完整性 */
function auditRegistration(dirPath) {
  const rel = relative(ROOT, dirPath);
  const name = basename(dirPath);
  const isPrimitive = rel.startsWith("src/primitives/");
  const isGlass = rel.startsWith("src/glass/");
  if (!isPrimitive && !isGlass) return;

  // 1. 汇总 index.ts 导出检查
  const indexText = isPrimitive ? primitivesIndexText : glassIndexText;
  if (!indexText.includes(`"./${name}"`)) {
    report("ERROR", rel, 0, `未在 ${isPrimitive ? "src/primitives/index.ts" : "src/glass/index.ts"} 中导出 "./${name}"`);
  }

  // 2. vite.config.ts 入口检查
  if (!viteConfigText.includes(`"${name}"`)) {
    report("ERROR", rel, 0, `未在 vite.config.ts 的 ${isPrimitive ? "PRIMITIVE_ENTRIES" : "GLASS_ENTRIES"} 中注册 "${name}"`);
  }

  // 3. package.json exports & publishConfig.exports 检查
  const exportTarget = `./src/${isPrimitive ? "primitives" : "glass"}/${name}/index.ts`;
  const hasDevExport = Object.values(pkgJson.exports ?? {}).includes(exportTarget);
  if (!hasDevExport) {
    report("ERROR", rel, 0, `未在 package.json 的 exports 中映射 "${exportTarget}"`);
  }

  const pubTarget = `./dist/${isPrimitive ? "primitives" : "glass"}/${name}/index.js`;
  const hasPubExport = Object.values(pkgJson.publishConfig?.exports ?? {}).some(
    (v) => typeof v === "object" && v !== null && v.import === pubTarget,
  );
  if (!hasPubExport) {
    report("ERROR", rel, 0, `未在 package.json 的 publishConfig.exports 中映射 "${pubTarget}"`);
  }

  // 4. size-budget.json CSS 预算存在性提示
  const hasScss = collectFiles(dirPath).some((f) => f.endsWith(".module.scss"));
  if (hasScss) {
    const budgetKeys = Object.keys(sizeBudget);
    const hasMatch = budgetKeys.some(
      (k) => k === `${name}.css` || k === `${name}2.css` || k === `glass-${name}.css`,
    );
    if (!hasMatch) {
      report("WARN", rel, 0, `未在 size-budget.json 中找到 ${name}.css 对应体积预算项`);
    }
  }
}

const targetDirs = resolveTargets(args);
console.log(`\n[@lec-space/ui] Apple HIG 静态红线审查（共 ${targetDirs.length} 个组件目录）\n`);

for (const dir of targetDirs) {
  const rel = relative(ROOT, dir);
  const isPrimitive = rel.startsWith("src/primitives/");
  console.log(`▸ 检查 ${rel}`);
  const files = collectFiles(dir);
  for (const file of files) {
    if (file.endsWith(".scss")) auditScss(file, isPrimitive);
    else auditTsx(file, isPrimitive);
  }
  auditRegistration(dir);
}

console.log(`\n审查完成：${totalErrors} 个 ERROR，${totalWarnings} 个 WARN`);
if (totalErrors > 0) {
  process.exit(1);
}
