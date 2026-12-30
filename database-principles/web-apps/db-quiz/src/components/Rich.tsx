import { memo } from 'react';
import type { Block } from '../types';

const INLINE = /(`[^`]+`|\*\*[^*]+\*\*|_\{[^}]+\})/g;

/** 行内标记：`code`、**加粗**、_{下标} */
export function Inline({ text }: { text: string }) {
  if (!/[`*_]/.test(text)) return <>{text}</>;
  const parts = text.split(INLINE);
  return (
    <>
      {parts.map((p, i) => {
        if (i % 2 === 0) return p;
        if (p[0] === '`') return <code key={i}>{p.slice(1, -1)}</code>;
        if (p[0] === '*') return <strong key={i}>{p.slice(2, -2)}</strong>;
        return <sub key={i}>{p.slice(2, -1)}</sub>;
      })}
    </>
  );
}

export const Blocks = memo(function Blocks({ value }: { value: Block | Block[] }) {
  const list = Array.isArray(value) ? value : [value];
  return (
    <div className="rich">
      {list.map((b, i) => {
        if (typeof b === 'string') {
          return (
            <p key={i}>
              <Inline text={b} />
            </p>
          );
        }
        if ('code' in b) {
          return (
            <pre key={i}>
              <code>{b.code}</code>
            </pre>
          );
        }
        const [head, ...rows] = b.table;
        return (
          <div key={i} className={b.wrap ? 'tbl tbl-wrap' : 'tbl'}>
            <table>
              {b.caption && <caption>{b.caption}</caption>}
              <thead>
                <tr>
                  {head.map((c, j) => (
                    <th key={j} scope="col">
                      <Inline text={c} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, j) => (
                  <tr key={j}>
                    {r.map((c, k) => (
                      <td key={k}>
                        <Inline text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
});
