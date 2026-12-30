import { Fragment, type ReactNode } from 'react';
import { CwndChart, TcpWindowDiagram, WaveDiagram } from './Viz';

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.length > 4 && p.startsWith('**') && p.endsWith('**') ? (
      <strong key={i} className="font-semibold text-ink">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((c) => c.trim());

function Table({ rows }: { rows: string[] }) {
  const head = cells(rows[0]);
  const body = rows.slice(1).filter((r) => !/^\|\s*:?-{2,}/.test(r.trim())).map(cells);
  const cls = (c: string) => (c.replace(/\*\*/g, '').length <= 9 ? 'whitespace-nowrap' : 'min-w-[9em]');
  return (
    <div className="my-3 overflow-x-auto thin-scroll rounded-lg border border-line bg-card">
      <table className="w-full border-collapse text-left text-[13.5px] leading-6">
        <thead>
          <tr className="bg-paper/70">
            {head.map((h, i) => (
              <th key={i} className={`border-b border-line px-3 py-1.5 font-semibold text-ink ${cls(h)}`}>
                {inline(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((r, ri) => (
            <tr key={ri} className="border-b border-line/70 last:border-0">
              {r.map((c, ci) => (
                <td key={ci} className={`px-3 py-1.5 align-top text-ink2 ${cls(c)}`}>
                  {inline(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Viz({ name, arg }: { name: string; arg?: string }) {
  if (name === 'wave' && arg) return <WaveDiagram bits={arg} />;
  if (name === 'tcpwin') return <TcpWindowDiagram />;
  if (name === 'cwnd' && arg) return <CwndChart values={arg.split(',').map(Number)} />;
  return null;
}

const isSpecial = (t: string) =>
  !t || t.startsWith('|') || t.startsWith('### ') || t.startsWith('> ') || /^- /.test(t) || /^\d+\. /.test(t) || t.startsWith('{{');

/** 轻量 Markdown：段落、**粗体**、列表、表格、### 小标题、> 提示、{{图示}} */
export function Md({ text, className = '' }: { text: string; className?: string }) {
  const lines = text.split('\n');
  const out: ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const t = lines[i].trim();
    if (!t) {
      i++;
      continue;
    }
    const viz = t.match(/^\{\{(\w+)(?::(.+))?\}\}$/);
    if (viz) {
      out.push(<Viz key={k++} name={viz[1]} arg={viz[2]} />);
      i++;
      continue;
    }
    if (t.startsWith('### ')) {
      out.push(
        <h4 key={k++} className="mb-1.5 mt-5 flex items-center gap-2 text-[15px] font-semibold text-ink first:mt-0">
          <span className="h-3.5 w-1 rounded-full bg-accent" aria-hidden />
          {inline(t.slice(4))}
        </h4>,
      );
      i++;
      continue;
    }
    if (t.startsWith('|')) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
      out.push(<Table key={k++} rows={rows} />);
      continue;
    }
    if (t.startsWith('> ')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) buf.push(lines[i++].trim().replace(/^>\s?/, ''));
      out.push(
        <div key={k++} className="my-3 rounded-lg border-l-[3px] border-warn bg-warn-soft/70 px-3.5 py-2 text-[14px] leading-7 text-ink2">
          {buf.map((b, bi) => (
            <Fragment key={bi}>
              {bi > 0 && <br />}
              {inline(b)}
            </Fragment>
          ))}
        </div>,
      );
      continue;
    }
    if (/^- /.test(t) || /^\d+\. /.test(t)) {
      const ordered = /^\d+\. /.test(t);
      const items: { text: string; sub: string[] }[] = [];
      while (i < lines.length) {
        const raw = lines[i];
        const tt = raw.trim();
        if (!tt) break;
        const indent = raw.length - raw.trimStart().length;
        if (indent >= 2 && /^- /.test(tt) && items.length) {
          items[items.length - 1].sub.push(tt.slice(2));
        } else if (ordered ? /^\d+\. /.test(tt) : /^- /.test(tt)) {
          items.push({ text: tt.replace(/^(- |\d+\. )/, ''), sub: [] });
        } else break;
        i++;
      }
      const L = ordered ? 'ol' : 'ul';
      out.push(
        <L key={k++} className={`my-2 space-y-1 pl-5 ${ordered ? 'list-decimal' : 'list-disc'} marker:text-ink3`}>
          {items.map((it, ii) => (
            <li key={ii} className="pl-0.5">
              {inline(it.text)}
              {it.sub.length > 0 && (
                <ul className="mt-1 list-[circle] space-y-0.5 pl-5 marker:text-ink3">
                  {it.sub.map((s, si) => (
                    <li key={si}>{inline(s)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </L>,
      );
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && !isSpecial(lines[i].trim())) buf.push(lines[i++].trim());
    if (!buf.length) buf.push(lines[i++].trim());
    out.push(
      <p key={k++} className="my-2 first:mt-0 last:mb-0">
        {buf.map((b, bi) => (
          <Fragment key={bi}>
            {bi > 0 && <br />}
            {inline(b)}
          </Fragment>
        ))}
      </p>,
    );
  }
  return <div className={`md ${className}`}>{out}</div>;
}
