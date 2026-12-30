import { memo, useState } from "react";
import { SEC_TITLE, secHref } from "../data";
import { md } from "../lib/md";
import { setAnswer, useStore } from "../lib/store";
import type { Question } from "../lib/types";
import { Row, Steps } from "./Blocks";

export const isRight = (q: Question, v: number | undefined) => v !== undefined && (q.a === undefined ? v === 1 : v === q.a);

interface Props {
  q: Question;
  no: number;
  /** 模拟卷模式：由外部保存作答，交卷后才显示对错 */
  exam?: { v: number | undefined; set: (id: string, v: number) => void; reveal: boolean };
}

/** 一道题。练习模式选完立即判分并记入本地进度 */
export const QItem = memo(({ q, no, exam }: Props) => {
  const saved = useStore((s) => s.ans[q.id]);
  const [open, setOpen] = useState(false);
  const objective = q.a !== undefined;
  const v = exam ? exam.v : saved;
  const reveal = exam ? exam.reveal : objective && v !== undefined;
  const opts = q.type === "判断" ? ["对", "错"] : q.o;
  const val = (i: number) => (q.type === "判断" ? 1 - i : i);
  const pick = (x: number) => (exam ? exam.set(q.id, x) : setAnswer(q.id, x));
  const show = objective ? reveal : exam ? exam.reveal : open;

  return (
    <article id={`q${q.id}`} className="sec">
      <Row tag={<span className="font-mono">{no}</span>} tone={reveal || (!objective && v !== undefined) ? (isRight(q, v) ? "text-ok" : "text-no") : "text-mut"}>
        <p className="whitespace-pre-line text-hi">
          <span className="mr-2 text-[14px] text-mut">{q.ch === 10 ? "综合" : q.type}</span>
          {md(q.q)}
        </p>
        {opts && (
          <div className={`mt-3 grid gap-2 ${q.type === "判断" ? "max-w-[260px] grid-cols-2" : "sm:grid-cols-2"}`}>
            {opts.map((o, i) => {
              const x = val(i);
              const on = v === x;
              const right = reveal && x === q.a;
              const wrong = reveal && on && !right;
              return (
                <button
                  key={i}
                  type="button"
                  aria-pressed={on}
                  disabled={exam ? exam.reveal : reveal}
                  onClick={() => pick(x)}
                  className={`flex min-h-11 items-start gap-3 rounded-md border px-3.5 py-2 text-left text-[15px] leading-relaxed transition-colors ${right ? "border-ok text-hi" : wrong ? "border-no text-hi" : on ? "border-c bg-raise text-hi" : reveal ? "border-line text-mut" : "border-line text-tx hover:bg-raise"}`}
                >
                  {q.type === "单选" && <span className="font-mono text-mut">{"ABCD"[i]}</span>}
                  <span className="min-w-0 flex-1">{md(o)}</span>
                  {right && <span className="shrink-0 text-[13.5px] text-ok">正确</span>}
                  {wrong && <span className="shrink-0 text-[13.5px] text-no">你选的</span>}
                </button>
              );
            })}
          </div>
        )}
        {!objective && !exam && (
          <button type="button" className="btn mt-3" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "收起解答" : "查看解答"}</button>
        )}
        {show && (
          <div className="mt-3 rounded-lg bg-panel px-5 py-4 text-[15px]">
            {q.why.length > 1 ? <Steps s={q.why} /> : <p>{md(q.why[0])}</p>}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px]">
              <a className="link" href={secHref(q.sec)}>回看 {q.sec} {SEC_TITLE[q.sec]}</a>
              {objective && !exam && <button type="button" className="text-mut underline underline-offset-3 hover:text-hi" onClick={() => setAnswer(q.id, null)}>重做</button>}
              {!objective && (
                <span className="flex gap-2">
                  <button type="button" className="btn" aria-pressed={v === 1} onClick={() => pick(1)}>做对了</button>
                  <button type="button" className="btn" aria-pressed={v === 0} onClick={() => pick(0)}>没做对</button>
                </span>
              )}
            </div>
          </div>
        )}
      </Row>
    </article>
  );
});
