import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import ts from "typescript";
import vite from "../vite.config.ts";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const json = (name) => JSON.parse(readFileSync(resolve(root, name), "utf8"));
const budget = json("size-budget.json");
const pkg = json("package.json");
const published = pkg.publishConfig.exports;
let failed = false;

function fail(message) {
  console.error(`  [FAIL] ${message}`);
  failed = true;
}

console.log("\n[@lec-space/ui] 产物体积门禁检查：");
for (const [pattern, limit] of Object.entries(budget)) {
  const matches = globSync(pattern, { cwd: dist }).sort();
  if (!matches.length) fail(`${pattern} 未找到对应产物`);
  for (const file of matches) {
    const size = statSync(resolve(dist, file)).size;
    const result = `${file.padEnd(30)} ${String(size).padStart(7)} B / ${limit} B (${((100 * size) / limit).toFixed(1)}%)`;
    if (size > limit) fail(result);
    else console.log(`  [PASS] ${result}`);
  }
}

// 按真实入口路径对齐源码别名和发布别名，styles/styles.css 共用同一产物。
const entries = vite.build.lib.entry;
const sources = new Map(Object.entries(entries).map(([name, file]) => [file, name]));
const covered = new Set();
const sourceOnly = new Map([
  ["./styles/tokens", "./src/styles/tokens.scss"],
  ["./styles/glass", "./src/styles/glass.scss"],
]);
for (const key of new Set([...Object.keys(pkg.exports), ...Object.keys(published)])) {
  const source = pkg.exports[key];
  const target = published[key];
  if (!source || !existsSync(resolve(root, source))) {
    fail(`${key} 缺少源码导出或文件`);
    continue;
  }
  // 工作区有两个仅供源码消费者使用的 Sass 分片，发布包仅包含合并后的样式。
  if (sourceOnly.get(key) === source && !target) continue;
  if (key === "./llms.txt" && source === target && source === key) continue;
  const entry = sources.get(resolve(root, source));
  if (!entry) {
    fail(`${key} 的源码 ${source} 缺少 Vite 入口`);
    continue;
  }
  covered.add(entry);
  const css = source.endsWith(".scss");
  const runtime = css ? target : target?.import;
  const output = css ? `${entry}.css` : vite.build.lib.fileName("es", entry);
  if (runtime !== `./dist/${output}` || !existsSync(resolve(dist, output))) {
    fail(`${key} 的发布路径应为 ./dist/${output} 且产物须存在`);
  }
  if (!css && (target?.types !== `./dist/types/${entry}.d.ts` || !existsSync(resolve(root, target.types)))) {
    fail(`${key} 缺少与入口一致的类型声明`);
  }
}
for (const name of Object.keys(entries)) {
  if (!covered.has(name)) fail(`Vite 入口 ${name} 缺少公开导出`);
}

// 遍历发布 JS 的 import、export from 和字面量动态 import。保留路径以便定位间接污染。
const imports = new Map();
function checkPure(file, chain, visited) {
  if (visited.has(file)) return;
  visited.add(file);
  const path = [...chain, relative(dist, file)];
  if (!existsSync(file)) return fail(`引用的产物不存在：${path.join(" → ")}`);
  if (!imports.has(file)) {
    const code = readFileSync(file, "utf8");
    const engine = /(?:^|\/)engine(?:-[^/]+\.js|\/index\.js)$/.test(file) || /\.getContext\(\s*["']webgl2["']/.test(code);
    const deps = ts.preProcessFile(code).importedFiles.map(({ fileName }) => fileName);
    imports.set(file, { engine, deps });
  }
  const { engine, deps } = imports.get(file);
  if (engine) return fail(`无玻璃入口引入 WebGL2 引擎：${path.join(" → ")}`);
  for (const name of deps) {
    if (name.startsWith(".") && /\.[cm]?js$/.test(name)) checkPure(resolve(dirname(file), name), path, visited);
    if (name === pkg.name || name.startsWith(pkg.name + "/")) {
      const target = published["." + name.slice(pkg.name.length)]?.import;
      if (target) checkPure(resolve(root, target), path, visited);
      else fail(`无法解析包内引用：${path.join(" → ")} → ${name}`);
    }
  }
}
// form 公开支持同步 appearance="glass"，保留该入口的玻璃依赖。
const pureEntries = Object.keys(entries).filter(name => /^(primitives|charts|icons)\//.test(name));
for (const entry of pureEntries) checkPure(resolve(dist, vite.build.lib.fileName("es", entry)), [], new Set());
if (failed) process.exitCode = 1;
else console.log(`  [PASS] ${covered.size} 个 Vite 入口与导出一致，${pureEntries.length} 个无玻璃入口通过依赖检查`);
