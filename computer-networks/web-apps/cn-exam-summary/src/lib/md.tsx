import type { ReactNode } from "react";

/**
 * 极简行内标记：
 *   **粗体**   `代码`   [[分子||分母]]   _{下标}   ^{上标}
 */
const RE = /(\*\*.+?\*\*|`[^`]+`|\[\[.+?\|\|.+?\]\]|_\{[^}]+\}|\^\{[^}]+\})/g;

export function md(s: string): ReactNode {
  const parts = s.split(RE);
  if (parts.length === 1) return s;
  return parts.map((t, i) => {
    if (i % 2 === 0) return t;
    if (t.startsWith("**")) return <strong key={i}>{md(t.slice(2, -2))}</strong>;
    if (t.startsWith("`")) return <code key={i} className="code">{t.slice(1, -1)}</code>;
    if (t.startsWith("_{")) return <sub key={i}>{t.slice(2, -1)}</sub>;
    if (t.startsWith("^{")) return <sup key={i}>{t.slice(2, -1)}</sup>;
    const [a, b] = t.slice(2, -2).split("||");
    return (
      <span key={i} className="frac">
        <span>{md(a)}</span>
        <span>{md(b)}</span>
      </span>
    );
  });
}

/** 去掉标记，供搜索使用 */
export const plain = (s: string) =>
  s
    .replace(/\*\*|`/g, "")
    .replace(/\[\[(.+?)\|\|(.+?)\]\]/g, "($1)/($2)")
    .replace(/[_^]\{([^}]+)\}/g, "$1");
