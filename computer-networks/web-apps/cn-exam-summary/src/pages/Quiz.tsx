import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { CHAPTERS, QUIZ } from "../data";
import { clearAnswers, useStore } from "../lib/store";
import type { QType, Question } from "../lib/types";
import { isRight, QItem } from "../ui/QItem";

const NAME = (n: number) => (n === 10 ? "综合" : CHAPTERS[n - 1].t);
const col = (n: number) => ({ ["--c"]: `var(--w${n === 10 ? 1 : n})` }) as CSSProperties;
const TYPES: QType[] = ["单选", "判断", "计算", "简答"];
type Show = "all" | "todo" | "wrong";

/* ───────── 模拟卷 ───────── */
const sample = <T,>(a: T[], k: number) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const r = Math.floor(Math.random() * (i + 1));
    [b[i], b[r]] = [b[r], b[i]];
  }
  return b.slice(0, k);
};
const PTS: Record<QType, number> = { 单选: 2, 判断: 1, 计算: 10, 简答: 5 };
const build = () => {
  const by = (t: QType) => QUIZ.filter((q) => q.type === t);
  return [...sample(by("单选"), 20), ...sample(by("判断"), 10), ...sample(by("计算").filter((q) => q.ch < 10), 3), ...sample(by("简答"), 2), ...sample(QUIZ.filter((q) => q.ch === 10), 1)];
};
/* 20×2 + 10×1 + 3×10 + 2×5 + 1×10 = 100 */

function Exam({ exit }: { exit: () => void }) {
  const [paper, setPaper] = useState<Question[]>(build);
  const [ans, setAns] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const set = useCallback((id: string, v: number) => setAns((a) => ({ ...a, [id]: v })), []);
  const obj = paper.filter((q) => q.a !== undefined);
  const left = obj.filter((q) => ans[q.id] === undefined).length;
  const got = (qs: Question[]) => qs.reduce((s, q) => s + (isRight(q, ans[q.id]) ? PTS[q.type] : 0), 0);
  const subj = paper.filter((q) => q.a === undefined);
  const judged = subj.filter((q) => ans[q.id] !== undefined).length;
  return (
    <div ref={top} className="sec">
      <h1 className="text-[34px]">模拟卷</h1>
      <p className="mt-2 max-w-[44em] text-mut">随机组卷，满分 100：单选 20 题各 2 分，判断 10 题各 1 分，计算 3 题各 10 分，简答 2 题各 5 分，综合 1 题 10 分。计算、简答和综合题在纸上作答，交卷后对照解答自评。</p>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className="btn" onClick={() => { setPaper(build()); setAns({}); setDone(false); top.current?.scrollIntoView(); }}>换一套题</button>
        <button type="button" className="btn" onClick={exit}>回到题库</button>
      </div>
      {done && (
        <div className="mt-8 rounded-lg bg-panel px-5 py-4" role="status">
          <p className="text-[20px] text-hi">客观题 <strong className="font-mono">{got(obj)}</strong> / 50 分，主观题自评 <strong className="font-mono">{got(subj)}</strong> / 50 分</p>
          <p className="text-mut">{judged < subj.length ? `还有 ${subj.length - judged} 道主观题没有自评，到题目下方点“做对了”或“没做对”。` : `总分 ${got(paper)} 分。`}</p>
        </div>
      )}
      <div className="mt-10 space-y-10">
        {paper.map((q, i) => (
          <div key={q.id} style={col(q.ch)}>
            <QItem q={q} no={i + 1} exam={{ v: ans[q.id], set, reveal: done }} />
          </div>
        ))}
      </div>
      {!done && (
        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line pt-6">
          <button type="button" className="btn btn-on" onClick={() => { setDone(true); top.current?.scrollIntoView(); }}>交卷</button>
          <span className="text-[14px] text-mut" aria-live="polite">{left ? `客观题还有 ${left} 题没答` : "客观题已全部作答"}</span>
        </div>
      )}
    </div>
  );
}

/* ───────── 题库 ───────── */
export default function QuizPage({ arg }: { arg: string }) {
  const target = QUIZ.find((q) => q.id === arg);
  const [ch, setCh] = useState(target?.ch ?? 0);
  const [type, setType] = useState<QType | "">("");
  const [show, setShow] = useState<Show>("all");
  const ans = useStore((s) => s.ans);

  /* “未做”和“错题”在切换筛选时取快照，避免答完一题它就从列表里消失 */
  const snap = useRef(ans);
  snap.current = ans;
  const list = useMemo(
    () =>
      QUIZ.filter((q) => {
        const v = snap.current[q.id];
        return (!ch || q.ch === ch) && (!type || q.type === type) && (show === "all" || (show === "todo" ? v === undefined : v !== undefined && !isRight(q, v)));
      }),
    [ch, type, show],
  );

  useEffect(() => {
    if (!target) return;
    setCh(target.ch);
    setType("");
    setShow("all");
    requestAnimationFrame(() => document.getElementById(`q${target.id}`)?.scrollIntoView());
  }, [target]);

  if (arg === "exam") return <Exam exit={() => (location.hash = "#/quiz")} />;

  const did = QUIZ.filter((q) => ans[q.id] !== undefined);
  const ok = did.filter((q) => isRight(q, ans[q.id])).length;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h1 className="text-[34px]">题库</h1>
        <a className="btn no-print" href="#/quiz/exam">随机组一套模拟卷 →</a>
      </div>
      <p className="mt-2 text-mut" aria-live="polite">共 {QUIZ.length} 题，已做 {did.length} 题{did.length > 0 && `，正确 ${ok} 题，正确率 ${Math.round((ok / did.length) * 100)}%`}。</p>
      <div className="no-print mt-6 space-y-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="按章筛选">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <button key={n} type="button" className="btn" aria-pressed={ch === n} style={n ? col(n) : undefined} onClick={() => setCh(n)}>{n ? NAME(n) : "全部"}</button>)}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="按题型筛选">
            {(["", ...TYPES] as const).map((t) => <button key={t} type="button" className="btn" aria-pressed={type === t} onClick={() => setType(t)}>{t || "所有题型"}</button>)}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="按作答情况筛选">
            {([["all", "不限"], ["todo", "未做"], ["wrong", "错题"]] as [Show, string][]).map(([k, t]) => <button key={k} type="button" className="btn" aria-pressed={show === k} onClick={() => setShow(k)}>{t}</button>)}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[14px]">
          <span className="text-mut">当前筛选出 {list.length} 题</span>
          {list.some((q) => ans[q.id] !== undefined) && <button type="button" className="text-mut underline underline-offset-3 hover:text-hi" onClick={() => clearAnswers(list.map((q) => q.id))}>清除这些题的作答记录</button>}
        </div>
      </div>
      {list.length ? (
        <div className="mt-12 space-y-10">
          {list.map((q, i) => (
            <div key={q.id} style={col(q.ch)}>
              {(i === 0 || list[i - 1].ch !== q.ch) && <h2 className="mb-6 border-b border-line pb-2 text-[21px]">{q.ch < 10 && <span className="mr-3 font-mono font-normal text-c">{q.ch}</span>}{NAME(q.ch)}</h2>}
              <QItem q={q} no={i + 1} />
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-12">{show === "wrong" ? "这个范围内没有错题。" : show === "todo" ? "这个范围内的题都做过了。" : "没有符合条件的题，换个题型或章节。"}</p>
      )}
    </div>
  );
}
