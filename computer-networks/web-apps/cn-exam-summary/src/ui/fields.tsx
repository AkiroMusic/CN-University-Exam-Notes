import { useState } from "react";
import { md } from "../lib/md";

export interface F { n: string; b: number; d: string; v?: boolean; alt?: boolean }

/** 32 位宽的协议首部。点字段看含义 */
export function BitHeader({ rows, ticks = [0, 4, 8, 16, 24, 31], first = 0 }: { rows: F[][]; ticks?: number[]; first?: number }) {
  const flat = rows.flat();
  const [sel, setSel] = useState(first);
  let k = -1;
  const cur = flat[sel];
  return (
    <div>
      <div className="scroll-x">
        <div className="min-w-[600px]">
          <div className="relative h-5 font-mono text-[12px] leading-5 text-mut" aria-hidden="true">
            {ticks.map((t) => (
              <span key={t} className="absolute" style={t === 31 ? { right: 0 } : { left: `calc(${(t / 32) * 100}% + 2px)` }}>{t}</span>
            ))}
          </div>
          <div className="border-l border-t border-mut/60">
            {rows.map((r, i) => (
              <div key={i} className="grid" style={{ gridTemplateColumns: "repeat(32,minmax(0,1fr))" }}>
                {r.map((f) => {
                  k++;
                  const id = k;
                  const on = id === sel;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSel(id)}
                      className={`flex min-h-11 items-center justify-center border-b border-r border-mut/60 px-0.5 text-center text-[13.5px] leading-tight transition-colors ${on ? "bg-c font-semibold text-bg" : f.alt ? "bg-panel text-mut hover:bg-raise" : "text-tx hover:bg-raise"}`}
                      style={{ gridColumn: `span ${f.b}`, ...(f.v ? { writingMode: "vertical-rl", textOrientation: "upright", letterSpacing: "-1px", fontSize: 11.5, padding: "4px 0" } : null) }}
                    >
                      {f.n}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 min-h-[3.6em] text-[15px]" aria-live="polite">
        <strong>{cur.n}</strong>
        <span className="text-mut">（{cur.b} 位{cur.b % 8 === 0 && `，${cur.b / 8} 字节`}）</span> {md(cur.d)}
      </p>
    </div>
  );
}

export interface S { n: string; b: string; w: number; d: string; alt?: boolean }
/** 按字节排开的帧格式 */
export function Frame({ parts, first = 0 }: { parts: S[]; first?: number }) {
  const [sel, setSel] = useState(first);
  return (
    <div>
      <div className="scroll-x">
        <div className="flex min-w-[600px]">
          {parts.map((s, i) => (
            <button key={i} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} className="group min-w-0 text-center" style={{ flex: `${s.w} 1 0` }}>
              <span className={`flex h-14 items-center justify-center whitespace-pre-line border-y border-r border-mut/60 px-1 text-[13.5px] leading-tight transition-colors ${i === 0 ? "border-l" : ""} ${i === sel ? "bg-c font-semibold text-bg" : s.alt ? "bg-panel text-mut group-hover:bg-raise" : "text-tx group-hover:bg-raise"}`}>{s.n}</span>
              <span className="mt-1 block font-mono text-[12.5px] leading-5 text-mut">{s.b}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="mt-3 min-h-[3.6em] text-[15px]" aria-live="polite">
        <strong>{parts[sel].n.replace(/\n/g, "")}</strong>
        <span className="text-mut">（{parts[sel].b}）</span> {md(parts[sel].d)}
      </p>
    </div>
  );
}
