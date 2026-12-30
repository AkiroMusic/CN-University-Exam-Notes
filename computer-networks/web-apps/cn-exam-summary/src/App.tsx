import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { CHAPTERS, secHref } from "./data";
import { useActive, useHash, useStore } from "./lib/store";
import ChapterPage from "./pages/Chapter";
import Home from "./pages/Home";
import QuizPage from "./pages/Quiz";
import { AbbrPage, FormulaPage, LabsPage } from "./pages/Refs";
import { Search } from "./ui/Search";

const TOOLS: [string, string][] = [["formula", "公式与数值"], ["abbr", "缩写全拼"], ["labs", "演算台"], ["quiz", "题库与模拟卷"]];

/** 滚动到哈希指向的考点；没有则回到页首 */
function jump(sec: string) {
  const el = sec && document.getElementById(`s${sec}`);
  if (el) el.scrollIntoView();
  else scrollTo(0, 0);
}

function Nav({ page, sec, onGo }: { page: string; sec: string; onGo?: () => void }) {
  const done = useStore((s) => s.done);
  const active = useActive() || sec;
  const link = (on: boolean) => `flex min-h-9 items-center rounded-md px-3 text-[15px] transition-colors ${on ? "bg-raise font-semibold text-hi" : "text-tx hover:bg-raise hover:text-hi"}`;
  return (
    <nav aria-label="目录" className="space-y-1">
      <a href="#/" className={link(page === "")} aria-current={page === "" ? "page" : undefined} onClick={onGo}>首页</a>
      <ol>
        {CHAPTERS.map((c) => {
          const on = page === `ch${c.n}`;
          const k = c.secs.filter((s) => done[s.no]).length / c.secs.length;
          return (
            <li key={c.n} className="flex gap-2" style={{ ["--c"]: `var(--w${c.n})` } as CSSProperties}>
              {/* 每章一段线缆：条纹为未学，实色为已掌握的比例 */}
              <span aria-hidden="true" className="relative ml-1 w-[5px] shrink-0" style={{ background: "repeating-linear-gradient(135deg, var(--c) 0 3px, color-mix(in srgb, var(--c) 28%, var(--bg)) 3px 8px)" }}>
                <span className="absolute inset-x-0 top-0 bg-c" style={{ height: `${k * 100}%` }} />
              </span>
              <div className="min-w-0 flex-1 py-0.5">
                <a href={`#/ch${c.n}`} className={link(on)} aria-current={on ? "page" : undefined} onClick={onGo}>
                  <span className="w-6 font-mono text-c">{c.n}</span>
                  {c.t}
                </a>
                {on && (
                  <ol className="py-1">
                    {c.secs.map((s) => {
                      const cur = active === s.no;
                      return (
                        <li key={s.no}>
                          <a
                            href={secHref(s.no)}
                            aria-current={cur ? "true" : undefined}
                            onClick={() => { if (location.hash === secHref(s.no)) jump(s.no); onGo?.(); }}
                            className={`flex min-h-8 items-center gap-2 rounded-md py-1 pl-3 pr-2 text-[14px] leading-snug hover:text-hi ${cur ? "text-c" : "text-mut"}`}
                          >
                            <span className="w-8 shrink-0 font-mono text-[13px]">{s.no}</span>
                            <span className="min-w-0 flex-1 text-balance">{s.t}</span>
                            {done[s.no] && <svg viewBox="0 0 12 12" className="h-3 w-3 shrink-0" role="img" aria-label="已掌握"><path d="M2 6.5 5 9.5 10 3" fill="none" stroke="var(--c)" strokeWidth="1.8" /></svg>}
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="pt-3">
        {TOOLS.map(([k, t]) => <a key={k} href={`#/${k}`} className={link(page === k)} aria-current={page === k ? "page" : undefined} onClick={onGo}>{t}</a>)}
      </div>
    </nav>
  );
}

export default function App() {
  const [page, arg = ""] = useHash().split("/");
  const [find, setFind] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const n = /^ch([1-9])$/.exec(page)?.[1];
  const title = n ? CHAPTERS[+n - 1].t : (TOOLS.find(([k]) => k === page)?.[1] ?? "");

  useEffect(() => {
    document.title = title ? `${title} · 计算机网络期末全考点` : "计算机网络期末全考点";
  }, [title]);
  useEffect(() => {
    setFind(false);
    menu.current?.close();
    if (page !== "quiz") jump(arg);
    else if (!arg || arg === "exam") scrollTo(0, 0);
  }, [page, arg]);
  useEffect(() => {
    if (first.current) first.current = false;
    else main.current?.focus({ preventScroll: true });
  }, [page]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) {
        e.preventDefault();
        menu.current?.close();
        setFind(true);
      }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const close = useCallback(() => setFind(false), []);
  const shut = useCallback(() => menu.current?.close(), []);

  let decoded = "";
  try {
    decoded = decodeURIComponent(arg);
  } catch {
    /* 无效的转义，忽略 */
  }

  return (
    <div className="lg:grid lg:grid-cols-[272px_minmax(0,1fr)] print:block">
      <a href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }} className="sr-only z-20 rounded bg-c px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:left-3 focus:top-3">跳到正文</a>

      <aside className="no-print sticky top-0 hidden h-dvh flex-col border-r border-line lg:flex">
        <div className="px-4 pb-3 pt-5">
          <button type="button" className="btn w-full justify-between text-mut" onClick={() => setFind(true)}>搜索 <kbd className="font-mono text-[13px]">/</kbd></button>
        </div>
        <div className="scroll-x min-h-0 flex-1 overflow-y-auto px-3 pb-6"><Nav page={page} sec={arg} /></div>
      </aside>

      <div className="no-print sticky top-0 z-10 flex h-14 items-center gap-2 border-b border-line bg-bg px-4 lg:hidden">
        <button type="button" className="btn" onClick={() => menu.current?.showModal()}>目录</button>
        <span className="min-w-0 flex-1 truncate text-center font-semibold text-hi">{title || "计算机网络"}</span>
        <button type="button" className="btn" onClick={() => setFind(true)}>搜索</button>
      </div>
      <dialog ref={menu} aria-label="目录" onClick={(e) => e.target === menu.current && shut()} className="h-dvh w-[min(320px,86vw)] overflow-y-auto bg-bg px-3 py-4 text-tx">
        <div className="mb-3 flex justify-end"><button type="button" className="btn" onClick={shut}>关闭</button></div>
        <Nav page={page} sec={arg} onGo={shut} />
      </dialog>

      <main ref={main} id="main" tabIndex={-1} className="min-w-0 px-5 pb-24 pt-8 outline-none sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-[900px]">
          {n ? <ChapterPage key={n} n={+n} /> : page === "formula" ? <FormulaPage /> : page === "abbr" ? <AbbrPage key={decoded} init={decoded} /> : page === "labs" ? <LabsPage /> : page === "quiz" ? <QuizPage arg={arg} /> : <Home />}
        </div>
      </main>

      <Search open={find} close={close} />
    </div>
  );
}
