import { dirname, posix, resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/**
 * 保留每个组件产物的按需 CSS 副作用导入：
 * Vite lib 模式 + cssCodeSplit 会产出独立的组件 CSS（如 button.css / select.css），
 * 此插件为含样式的 chunk 补齐相对 CSS import，使宿主按子路径导入时自动只加载对应组件的 CSS。
 */
function preserveComponentCssImport(): Plugin {
  return {
    name: "lg-preserve-component-css-import",
    apply: "build",
    generateBundle(_options, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type !== "chunk") continue;
        const importedCss = item.viteMetadata?.importedCss;
        if (!importedCss || importedCss.size === 0) continue;
        const fromDir = dirname(item.fileName);
        const imports = [...importedCss]
          .map((cssFile) => {
            let rel = posix.relative(
              fromDir === "." ? "" : fromDir.replaceAll("\\", "/"),
              cssFile.replaceAll("\\", "/"),
            );
            if (!rel.startsWith(".")) rel = `./${rel}`;
            return `import "${rel}";`;
          })
          .join("\n");
        item.code = `${imports}\n${item.code}`;
      }
    },
  };
}

const rootDir = import.meta.dirname;

const GLASS_ENTRIES = [
  "button",
  "button-group",
  "action-button",
  "card",
  "tabs",
  "badge",
  "select",
  "popover",
  "dropdown-menu",
  "menu",
  "search",
  "slide-to-confirm",
  "switch",
  "slider",
  "checkbox",
  "toolbar",
  "sidebar",
  "dock",
  "toast",
  "combobox",
  "mention",
] as const;

const PRIMITIVE_ENTRIES = [
  "input",
  "field",
  "dialog",
  "drawer",
  "tooltip",
  "toast",
  "avatar",
  "separator",
  "progress",
  "typography",
  "table",
  "button",
  "radio",
  "segmented-control",
  "stepper",
  "steps",
  "group-box",
  "alert",
  "card",
  "tag",
  "tags-input",
  "callout",
  "empty",
  "combobox",
  "statistic",
  "pagination",
  "mention",
  "checkbox",
  "switch",
  "select",
  "badge",
  "number-input",
  "password-input",
  "date-picker",
  "calendar",
  "file-input",
  "skeleton",
  "accordion",
  "collapse",
  "dropdown-menu",
  "context-menu",
  "copy-button",
  "command-palette",
  "popover",
  "breadcrumb",
  "tree",
  "split-view",
  "tabs",
  "otp-input",
  "rating",
  "carousel",
  "scroll-area",
  "undo",
  "slider",
  "toggle",
  "gauge",
  "color-picker",
  "time-input",
  "image",
  "hover-card",
  "menubar",
  "action-sheet",
  "descriptions",
  "multi-select",
  "provider",
  "layout",
  "app-shell",
] as const;

const CHART_ENTRIES = [
  "bar",
  "line",
  "area",
  "donut",
  "sparkline",
  "composed",
  "scatter",
  "range-bar",
  "heatmap",
  "histogram",
  "box-plot",
  "waterfall",
] as const;

export default defineConfig({
  plugins: [react(), preserveComponentCssImport()],
  css: {
    modules: {
      generateScopedName: "lg-[local]-[hash:base64:5]",
    },
  },
  build: {
    target: "es2022",
    cssCodeSplit: true,
    sourcemap: true,
    lib: {
      entry: {
        index: resolve(rootDir, "src/index.ts"),
        "glass/index": resolve(rootDir, "src/glass/index.ts"),
        "primitives/index": resolve(rootDir, "src/primitives/index.ts"),
        "icons/index": resolve(rootDir, "src/icons/index.ts"),
        "form/index": resolve(rootDir, "src/form/index.ts"),
        "charts/index": resolve(rootDir, "src/charts/index.ts"),
        "engine/index": resolve(rootDir, "src/engine/index.ts"),
        styles: resolve(rootDir, "src/styles/index.scss"),
        ...Object.fromEntries(
          GLASS_ENTRIES.map((name) => [
            `glass/${name}/index`,
            resolve(rootDir, `src/glass/${name}/index.ts`),
          ]),
        ),
        ...Object.fromEntries(
          PRIMITIVE_ENTRIES.map((name) => [
            `primitives/${name}/index`,
            resolve(rootDir, `src/primitives/${name}/index.ts`),
          ]),
        ),
        ...Object.fromEntries(
          CHART_ENTRIES.map((name) => [
            `charts/${name}/index`,
            resolve(rootDir, `src/charts/${name}/index.ts`),
          ]),
        ),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rolldownOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        /^@ui-sdk\/core(\/.*)?$/,
        /^@ui-sdk\/react(\/.*)?$/,
        /^@tanstack\/react-form(\/.*)?$/,
        /^@tanstack\/form-core(\/.*)?$/,
        /^@tanstack\/charts(\/.*)?$/,
      ],
    },
  },
});
