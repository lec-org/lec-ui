import { Check, Copy } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { Button } from "../../src/primitives/button";
import { toast } from "../../src/primitives/toast";
import { cx } from "../../src/utils/cx";
import styles from "./CodeBlock.module.scss";

const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "function",
  "return",
  "const",
  "let",
  "async",
  "await",
  "type",
  "interface",
  "true",
  "false",
  "null",
  "undefined",
  "new",
  "if",
  "else",
  "pnpm",
  "add",
]);

/**
 * 零依赖轻量词法高亮器：识别注释、字符串、JSX 标签、关键字与数字字面量。
 */
function highlightCode(code: string): ReactNode[] {
  const tokenRegex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9._-]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of code.matchAll(tokenRegex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      nodes.push(code.slice(lastIndex, idx));
    }
    const token = match[0];
    if (token.startsWith("//") || token.startsWith("/*")) {
      nodes.push(
        <span key={key++} className={styles.tokComment}>
          {token}
        </span>,
      );
    } else if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith("`")
    ) {
      nodes.push(
        <span key={key++} className={styles.tokString}>
          {token}
        </span>,
      );
    } else if (token.startsWith("<")) {
      nodes.push(
        <span key={key++} className={styles.tokTag}>
          {token}
        </span>,
      );
    } else if (/^\d/.test(token)) {
      nodes.push(
        <span key={key++} className={styles.tokNumber}>
          {token}
        </span>,
      );
    } else if (KEYWORDS.has(token)) {
      nodes.push(
        <span key={key++} className={styles.tokKeyword}>
          {token}
        </span>,
      );
    } else {
      nodes.push(token);
    }
    lastIndex = idx + token.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }
  return nodes;
}

export type CodeBlockProps = {
  /** 代码正文 */
  code: string;
  /** 可选顶部文件名或语言标签 */
  title?: string;
  /** 嵌入到 DemoPreview 内时隐藏外层边框 */
  bare?: boolean;
  className?: string;
};

/** 带轻量语法高亮与一键复制反馈的代码块（操作按钮由本库 Button 自举） */
export function CodeBlock({ code, title, bare, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(() => highlightCode(code.trim()), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      toast.success("代码已复制");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error("复制失败，请手动选中复制");
    }
  };

  return (
    <div className={cx(styles.wrapper, bare && styles.bare, className)}>
      {title ? (
        <div className={styles.header}>
          <span className={styles.title}>{title}</span>
          <Button size="sm" variant="default" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? "已复制" : "复制"}
          </Button>
        </div>
      ) : (
        <Button
          size="sm"
          variant="default"
          className={styles.floatingCopy}
          onClick={handleCopy}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "已复制" : "复制"}
        </Button>
      )}
      <pre className={styles.pre}>
        <code>{highlighted}</code>
      </pre>
    </div>
  );
}
