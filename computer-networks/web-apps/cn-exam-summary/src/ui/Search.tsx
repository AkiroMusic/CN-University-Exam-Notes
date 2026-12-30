import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { searchIndex, type Hit } from "../data";

const MAX = 40;

function find(q: string): Hit[] {
  const ws = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!ws.length) return [];
  return searchIndex()
    .map((h) => {
      const t = h.t.toLowerCase();
      const b = h.body.toLowerCase();
      if (!ws.every((w) => t.includes(w) || b.includes(w))) return null;
      let sc = h.kind === "考点" ? 4.5 : h.kind === "缩写" ? 2 : 0;
      for (const w of ws) sc += t === w ? 20 : t.startsWith(w) ? 8 : t.includes(w) ? 5 : Math.min(3, b.split(w).length - 1) * 0.5;
      return { h, sc };
    })
    .filter((x) => x !== null)
    .sort((a, b) => b.sc - a.sc)
    .slice(0, MAX)
    .map((x) => x.h);
}

/** 截取关键词附近的一段并高亮 */
function Snip({ s, q }: { s: string; q: string }) {
  const w = q.toLowerCase().split(/\s+/).find((x) => x && s.toLowerCase().includes(x));
  if (!w) return <>{s.slice(0, 90)}</>;
  const i = s.toLowerCase().indexOf(w);
  const a = Math.max(0, i - 24);
  return <>{a > 0 && "…"}{s.slice(a, i)}<mark>{s.slice(i, i + w.length)}</mark>{s.slice(i + w.length, i + w.length + 70)}</>;
}

export function Search({ open, close }: { open: boolean; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [q, setQ] = useState("");
  const [cur, setCur] = useState(0);
  const dq = useDeferredValue(q);
  const hits = useMemo(() => (open ? find(dq) : []), [dq, open]);

  useEffect(() => {
    const d = ref.current;
    if (open && !d?.open) d?.showModal();
    if (!open && d?.open) d.close();
  }, [open]);
  useEffect(() => setCur(0), [dq]);
  useEffect(() => {
    list.current?.children[cur]?.scrollIntoView({ block: "nearest" });
  }, [cur]);

  const go = (h?: Hit) => {
    if (!h) return;
    location.hash = h.href;
    close();
  };
  return (
    <dialog
      ref={ref}
      aria-label="搜索"
      onClose={close}
      onClick={(e) => e.target === ref.current && close()}
      className="mx-auto mt-[8vh] w-[min(680px,calc(100vw-24px))] rounded-lg bg-panel p-0 text-tx"
    >
      <div className="flex max-h-[76vh] flex-col">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <input
            autoFocus
            type="search"
            className="input"
            value={q}
            placeholder="搜考点、缩写、题目，例如：最短帧长"
            aria-label="搜索关键词"
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === "ArrowDown") { e.preventDefault(); setCur((c) => Math.min(c + 1, hits.length - 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setCur((c) => Math.max(c - 1, 0)); }
              else if (e.key === "Enter") go(hits[cur]);
              else if (e.key === "Escape") { e.preventDefault(); close(); }
            }}
          />
          <button type="button" className="btn" onClick={close}>关闭</button>
        </div>
        <ul ref={list} className="min-h-0 flex-1 overflow-y-auto p-2">
          {hits.map((h, i) => (
            <li key={h.kind + h.href}>
              <a href={h.href} onClick={close} onMouseMove={() => setCur(i)} className={`block rounded-md px-3 py-2 ${i === cur ? "bg-raise" : ""}`} style={{ ["--c" as string]: `var(--w${h.ch > 9 ? 1 : h.ch})` }}>
                <span className="flex items-baseline gap-3">
                  <span className="shrink-0 text-[13px] text-c">{h.kind}</span>
                  <span className="min-w-0 truncate font-semibold text-hi">{h.t}</span>
                </span>
                <span className="line-clamp-2 text-[14px] leading-relaxed text-mut"><Snip s={h.body} q={dq} /></span>
              </a>
            </li>
          ))}
        </ul>
        {!hits.length && <p className="px-5 pb-5 text-[15px] text-mut">{dq.trim() ? "没有找到。试试更短的关键词，或用英文缩写。" : "多个关键词用空格分开。上下键选择，回车打开。"}</p>}
        {hits.length === MAX && <p className="border-t border-line px-5 py-2 text-[13.5px] text-mut">只显示前 {MAX} 条，加关键词可缩小范围。</p>}
      </div>
    </dialog>
  );
}
