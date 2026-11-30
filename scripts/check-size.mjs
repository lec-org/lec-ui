import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

/**
 * 产物体积门禁脚本：
 * 参照 vercel-labs/ui 的 size-budget 规范，对每个核心 chunk 与独立 CSS 做硬性字节卡点，
 * 防止后续迭代重新膨胀成巨石包。
 */
const root = resolve(import.meta.dirname, "..");
const distDir = resolve(root, "dist");
const budget = JSON.parse(readFileSync(resolve(root, "size-budget.json"), "utf8"));
const distFiles = readdirSync(distDir);

function resolveDistFile(pattern) {
  if (!pattern.includes("*")) return pattern;
  const [prefix, suffix] = pattern.split("*");
  return distFiles.find((name) => name.startsWith(prefix) && name.endsWith(suffix)) ?? null;
}

let failed = false;
console.log("\n[@lec-space/ui] 产物体积门禁检查：");

for (const [pattern, limit] of Object.entries(budget)) {
  const matched = resolveDistFile(pattern);
  if (!matched) {
    console.error(`  [MISS] ${pattern} 未找到对应产物`);
    failed = true;
    continue;
  }
  const size = statSync(resolve(distDir, matched)).size;
  const pct = ((size / limit) * 100).toFixed(1);
  const ok = size <= limit;
  const mark = ok ? "PASS" : "FAIL";
  console.log(`  [${mark}] ${matched.padEnd(30)} ${String(size).padStart(7)} B / ${limit} B (${pct}%)`);
  if (!ok) failed = true;
}

if (failed) {
  console.error("\n体积超出 size-budget.json 上限，请排查是否误引入重型依赖或全局样式。");
  process.exit(1);
}
