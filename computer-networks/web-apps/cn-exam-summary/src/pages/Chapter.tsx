import { useEffect, type CSSProperties } from "react";
import { ABBR, CHAPTERS, LV, QUIZ, secHref } from "../data";
import { setActive, toggleDone, useStore } from "../lib/store";
import type { Section } from "../lib/types";
import { Blocks, Row } from "../ui/Blocks";
import { QItem } from "../ui/QItem";

export const AbbrTable = ({ rows }: { rows: typeof ABBR }) => (
  <div className="scroll-x" tabIndex={0} role="group" aria-label="缩写表（可横向滚动）">
    <table className="tbl min-w-[640px]">
      <thead>
        <tr><th scope="col">缩写</th><th scope="col">英文全拼</th><th scope="col">中文</th><th scope="col">说明</th></tr>
      </thead>
      <tbody>
        {rows.map((a) => (
          <tr key={a.a}>
            <td className="whitespace-nowrap font-mono text-[14px]">{a.a}</td>
            <td>{a.en}</td>
            <td>{a.zh}</td>
            <td className="text-mut">{a.d}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

function Head({ s }: { s: Section }) {
  const done = useStore((x) => !!x.done[s.no]);
  return (
    <Row tag={<span className="font-mono text-[17px] leading-[34px]">{s.no}</span>} tone="text-c">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line pb-3">
        <h2 className="text-[23px]">{s.t}</h2>
        <div className="no-print flex items-center gap-5 text-[14px]">
          <span className={s.lv === 3 ? "font-semibold text-c" : "text-mut"}>{LV[s.lv]}</span>
          <label className="flex min-h-9 cursor-pointer items-center gap-2 text-mut hover:text-hi">
            <input type="checkbox" checked={done} onChange={() => toggleDone(s.no)} />
            已掌握
          </label>
        </div>
      </div>
    </Row>
  );
}

export default function ChapterPage({ n }: { n: number }) {
  const c = CHAPTERS[n - 1];
  const qs = QUIZ.filter((q) => q.ch === n);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive(e.target.id.slice(1));
      },
      { rootMargin: "-12% 0px -78% 0px" },
    );
    c.secs.forEach((s) => {
      const el = document.getElementById(`s${s.no}`);
      if (el) io.observe(el);
    });
    return () => {
      io.disconnect();
      setActive("");
    };
  }, [c]);

  return (
    <div style={{ ["--c"]: `var(--w${n})` } as CSSProperties}>
      <header>
        <Row tag={<span className="font-mono text-[40px] font-normal leading-[48px]">{n}</span>} tone="text-c">
          <h1 className="text-[34px] leading-[48px]">{c.t}</h1>
          <p className="mt-2 text-[18px] text-hi">{c.core}</p>
          <p className="mt-1 text-mut">{c.how}</p>
          <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {c.secs.map((s) => (
              <li key={s.no}>
                <a href={secHref(s.no)} className="flex min-h-10 items-center gap-3 border-b border-line text-[15px] hover:text-hi">
                  <span className="w-9 font-mono text-[14px] text-c">{s.no}</span>
                  <span className="min-w-0 flex-1">{s.t}</span>
                  <span className={`text-[13.5px] ${s.lv === 3 ? "text-c" : "text-mut"}`}>{LV[s.lv]}</span>
                </a>
              </li>
            ))}
          </ol>
          <button type="button" className="btn no-print mt-6" onClick={() => print()}>打印本章（自动换成白底）</button>
        </Row>
      </header>

      {c.secs.map((s) => (
        <section key={s.no} id={`s${s.no}`} className="sec mt-20">
          <Head s={s} />
          <div className="mt-6"><Blocks b={s.b} /></div>
        </section>
      ))}

      <section className="mt-24" aria-labelledby="ab">
        <Row>
          <h2 id="ab" className="mb-3 text-[23px]">本章缩写</h2>
          <AbbrTable rows={ABBR.filter((a) => a.ch === n)} />
        </Row>
      </section>

      <section className="mt-24" aria-labelledby="qz">
        <Row>
          <h2 id="qz" className="text-[23px]">本章习题</h2>
          <p className="mb-8 text-mut">共 {qs.length} 题。选完立即显示解析，做错的题会留在题库的错题里。</p>
        </Row>
        <div className="space-y-10">{qs.map((q, i) => <QItem key={q.id} q={q} no={i + 1} />)}</div>
      </section>

      <nav className="no-print mt-24" aria-label="前后章">
        <Row>
          <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-6">
            {n > 1 ? <a className="link" href={`#/ch${n - 1}`} style={{ ["--c"]: `var(--w${n - 1})` } as CSSProperties}>← {n - 1} {CHAPTERS[n - 2].t}</a> : <span />}
            {n < 9 ? <a className="link" href={`#/ch${n + 1}`} style={{ ["--c"]: `var(--w${n + 1})` } as CSSProperties}>{n + 1} {CHAPTERS[n].t} →</a> : <a className="link" href="#/quiz">去做题库 →</a>}
          </div>
        </Row>
      </nav>
    </div>
  );
}
