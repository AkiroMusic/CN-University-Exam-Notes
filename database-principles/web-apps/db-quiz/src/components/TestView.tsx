import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Question, TestMeta } from '../types';
import type { TestState } from '../lib/store';
import { autoTotal, fullTotal, grade, isAnswered, type Verdict } from '../lib/grade';
import QuestionCard from './QuestionCard';
import { cn } from '../utils/cn';

interface Props {
  subject: string;
  kind: string;
  index: number;
  count: number;
  test: TestMeta;
  state: TestState;
  onAnswer: (n: number, v: string[]) => void;
  onToggleMark: (n: number) => void;
  onClearMarks: () => void;
  onSubmit: (score: number) => void;
  onReset: () => void;
}

const TYPE_SHORT = { single: '单选', multi: '多选', judge: '判断', fill: '填空', essay: '简答' } as const;
const CELL_LABEL = { todo: '未答', done: '已答', correct: '答对', wrong: '答错', blank: '未作答', manual: '主观题' } as const;
const EMPTY_MARKS: Record<number, true> = {};

interface Stats {
  score: number;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  manual: number;
}

function ResetButton({ onConfirm }: { onConfirm: () => void }) {
  const [armed, setArmed] = useState(false);
  if (!armed) {
    return (
      <button type="button" className="btn" onClick={() => setArmed(true)}>
        重做
      </button>
    );
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-sm">
      <span className="text-mute">清空这份的作答？</span>
      <button type="button" className="btn btn-danger" onClick={onConfirm}>
        清空并重做
      </button>
      <button type="button" className="btn" onClick={() => setArmed(false)}>
        取消
      </button>
    </span>
  );
}

interface PanelProps {
  qs: Question[];
  answers: TestState['answers'];
  marks: Record<number, true>;
  verdicts: Verdict[] | null;
  stats: Stats | null;
  answered: number;
  ask: boolean;
  filter: Filter;
  onJump: (n: number) => void;
  onSubmit: () => void;
  onConfirm: () => void;
  onCancel: () => void;
  onReset: () => void;
  onWrongOnly: () => void;
  onMarkOnly: () => void;
}

type Filter = 'all' | 'wrong' | 'mark';

/** 答题卡面板：题号格 + 进度/得分 + 提交。桌面端在右侧常驻，移动端从底栏展开。 */
function Panel(p: PanelProps) {
  const missing = p.qs.filter((q) => !isAnswered(p.answers[q.n])).map((q) => q.n);
  const markCount = p.qs.filter((q) => p.marks[q.n]).length;
  const wrongOnly = p.filter === 'wrong';
  const markOnly = p.filter === 'mark';
  return (
    <div>
      <div className="ticks" aria-hidden />
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-semibold">答题卡</h2>
        <p className="text-[13px] tabular-nums text-mute">
          {p.stats ? (
            <>
              得分 <b className="text-[15px] font-semibold text-ink">{p.stats.score}</b> / {p.stats.total}
            </>
          ) : (
            <>
              已答 <b className="text-[15px] font-semibold text-ink">{p.answered}</b> / {p.qs.length}
            </>
          )}
        </p>
      </div>

      <ol className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5">
        {p.qs.map((q, i) => {
          const st = p.verdicts ? p.verdicts[i].status : isAnswered(p.answers[q.n]) ? 'done' : 'todo';
          const marked = !!p.marks[q.n];
          return (
            <li key={q.n}>
              <button
                type="button"
                className={cn('cell', `cell-${st}`, marked && 'cell-mark')}
                aria-label={`第 ${q.n} 题，${CELL_LABEL[st]}${marked ? '，已标记' : ''}`}
                onClick={() => p.onJump(q.n)}
              >
                {q.n}
              </button>
            </li>
          );
        })}
      </ol>

      {p.stats ? (
        <>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] tabular-nums text-mute">
            <span>
              <i className="mr-1 inline-block size-2.5 rounded-sm bg-ok-bg align-[-1px] ring-1 ring-ok" />对 {p.stats.correct}
            </span>
            <span>
              <i className="mr-1 inline-block size-2.5 rounded-sm bg-bad align-[-1px]" />错 {p.stats.wrong}
            </span>
            <span>
              <i className="mr-1 inline-block size-2.5 rounded-sm border border-dashed border-bad align-[-1px]" />
              未答 {p.stats.blank}
            </span>
            {p.stats.manual > 0 && (
              <span>
                <i className="mr-1 inline-block size-2.5 rounded-sm border border-accent align-[-1px]" />
                主观 {p.stats.manual}
              </span>
            )}
            {markCount > 0 && (
              <span>
                <i className="mr-1 inline-block size-2.5 rounded-full bg-warn align-[-1px]" />
                已标记 {markCount}
              </span>
            )}
          </p>
          {p.stats.manual > 0 && <p className="mt-1 text-[12.5px] text-mute">主观题不自动判分，未计入得分。</p>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button type="button" className="btn" aria-pressed={wrongOnly} onClick={p.onWrongOnly}>
              只看错题
            </button>
            {(markCount > 0 || markOnly) && (
              <button type="button" className="btn" aria-pressed={markOnly} onClick={p.onMarkOnly}>
                只看标记（{markCount}）
              </button>
            )}
            <ResetButton onConfirm={p.onReset} />
          </div>
        </>
      ) : p.ask ? (
        <div className="mt-4 rounded-lg bg-warn-bg p-3 text-[14px] leading-[1.7] text-warn" role="alert">
          <p>
            还有 <b>{missing.length}</b> 题未作答（第 {missing.slice(0, 12).join('、')}
            {missing.length > 12 ? ' …' : ''} 题），提交后按未答计。
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={p.onCancel}>
              继续作答
            </button>
            <button type="button" className="btn btn-primary" onClick={p.onConfirm}>
              仍然提交
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-3 flex gap-x-3 text-[13px] text-mute">
            <span>
              <i className="mr-1 inline-block size-2.5 rounded-sm bg-ink align-[-1px]" />已答
            </span>
            <span>
              <i className="mr-1 inline-block size-2.5 rounded-sm border border-faint align-[-1px]" />未答
            </span>
            <span>点题号可跳转</span>
          </p>
          {(markCount > 0 || markOnly) && (
            <button type="button" className="btn mt-3 w-full" aria-pressed={markOnly} onClick={p.onMarkOnly}>
              只看标记（{markCount}）
            </button>
          )}
          <button type="button" className="btn btn-primary mt-4 w-full" onClick={p.onSubmit}>
            提交并查看解析
          </button>
        </>
      )}
    </div>
  );
}

function ClearMarksButton({ onConfirm }: { onConfirm: () => void }) {
  const [armed, setArmed] = useState(false);
  if (!armed) {
    return (
      <button type="button" className="btn" onClick={() => setArmed(true)}>
        清除全部标记
      </button>
    );
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-2 text-sm">
      <span className="text-mute">清除这份的全部标记？作答不受影响。</span>
      <button type="button" className="btn btn-danger" onClick={onConfirm}>
        清除标记
      </button>
      <button type="button" className="btn" onClick={() => setArmed(false)}>
        取消
      </button>
    </span>
  );
}

export default function TestView({
  subject,
  kind,
  index,
  count,
  test,
  state,
  onAnswer,
  onToggleMark,
  onClearMarks,
  onSubmit,
  onReset,
}: Props) {
  const qs = test.questions;
  const { answers, submitted } = state;
  const marks = state.marks ?? EMPTY_MARKS;

  const verdicts = useMemo(
    () => (submitted ? qs.map((q) => grade(q, answers[q.n])) : null),
    [submitted, qs, answers],
  );
  const answered = useMemo(() => qs.filter((q) => isAnswered(answers[q.n])).length, [qs, answers]);
  const stats = useMemo<Stats | null>(() => {
    if (!verdicts) return null;
    const s: Stats = { score: 0, total: autoTotal(qs), correct: 0, wrong: 0, blank: 0, manual: 0 };
    for (const v of verdicts) {
      s.score += v.earned;
      s[v.status] += 1;
    }
    return s;
  }, [qs, verdicts]);
  const typeLine = useMemo(() => {
    const c: Record<string, number> = {};
    for (const q of qs) c[q.type] = (c[q.type] ?? 0) + 1;
    return (Object.keys(TYPE_SHORT) as (keyof typeof TYPE_SHORT)[])
      .filter((k) => c[k])
      .map((k) => `${TYPE_SHORT[k]} ${c[k]}`)
      .join(' · ');
  }, [qs]);

  const [ask, setAsk] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');
  const wrongOnly = filter === 'wrong';
  const markOnly = filter === 'mark';
  const markCount = qs.filter((q) => marks[q.n]).length;

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheet]);

  const doSubmit = () => {
    onSubmit(qs.reduce((s, q) => s + grade(q, answers[q.n]).earned, 0));
    setAsk(false);
    setSheet(false);
    window.scrollTo({ top: 0 });
  };
  const trySubmit = () => {
    if (answered < qs.length) {
      setAsk(true);
      setSheet(true);
    } else doSubmit();
  };
  const reset = () => {
    onReset();
    setFilter('all');
    setAsk(false);
    setSheet(false);
    window.scrollTo({ top: 0 });
  };
  const toggleWrongOnly = () => setFilter((f) => (f === 'wrong' ? 'all' : 'wrong'));
  const toggleMarkOnly = () => setFilter((f) => (f === 'mark' ? 'all' : 'mark'));
  const clearMarks = () => {
    onClearMarks();
    setFilter((f) => (f === 'mark' ? 'all' : f));
  };
  const jump = useCallback(
    (n: number) => {
      setSheet(false);
      // 目标题被当前过滤隐藏时回到全部，保证跳转可见
      if (wrongOnly && verdicts?.[n - 1]?.status === 'correct') setFilter('all');
      if (markOnly && !marks[n]) setFilter('all');
      requestAnimationFrame(() => {
        const el = document.getElementById(`q-${n}`);
        if (!el) return;
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        el.focus({ preventScroll: true });
      });
    },
    [wrongOnly, markOnly, verdicts, marks],
  );

  const shown =
    filter === 'wrong' && verdicts
      ? qs.filter((_, i) => verdicts[i].status !== 'correct')
      : filter === 'mark'
        ? qs.filter((q) => marks[q.n])
        : qs;

  const panel = (
    <Panel
      qs={qs}
      answers={answers}
      marks={marks}
      verdicts={verdicts}
      stats={stats}
      answered={answered}
      ask={ask}
      filter={filter}
      onJump={jump}
      onSubmit={trySubmit}
      onConfirm={doSubmit}
      onCancel={() => {
        setAsk(false);
        setSheet(false);
      }}
      onReset={reset}
      onWrongOnly={toggleWrongOnly}
      onMarkOnly={toggleMarkOnly}
    />
  );

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,46rem)_17rem] xl:justify-between xl:gap-12">
      <div className="min-w-0 max-w-[46rem]">
        <header className="border-b border-line pb-6">
          <p className="flex flex-wrap items-center gap-x-2 text-[13px] text-mute">
            <span>{subject}</span>
            <span aria-hidden>/</span>
            <span>{kind}</span>
            <span aria-hidden>/</span>
            <span className="tabular-nums">
              第 {index + 1} 份，共 {count} 份
            </span>
          </p>
          <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight sm:text-[32px]">{test.title}</h1>
          <p className="mt-2.5 text-sm tabular-nums text-mute">
            {qs.length} 题 · 满分 {fullTotal(qs)} 分 · {typeLine}
          </p>

          {stats && (
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3" role="status">
              <p className="tabular-nums">
                <span className="text-mute">得分 </span>
                <b className="text-[22px] font-semibold">{stats.score}</b>
                <span className="text-mute"> / {stats.total}</span>
                <span className="ml-4 text-sm text-mute">
                  对 {stats.correct} · 错 {stats.wrong} · 未答 {stats.blank}
                  {stats.manual > 0 && ` · 主观 ${stats.manual}（不计分）`}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-2 xl:hidden">
                <button type="button" className="btn" aria-pressed={wrongOnly} onClick={toggleWrongOnly}>
                  只看错题
                </button>
                {(markCount > 0 || markOnly) && (
                  <button type="button" className="btn" aria-pressed={markOnly} onClick={toggleMarkOnly}>
                    只看标记（{markCount}）
                  </button>
                )}
                <ResetButton onConfirm={reset} />
              </div>
            </div>
          )}
        </header>

        {markOnly && markCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg bg-warn-bg px-3 py-2.5 text-[14px] leading-[1.7] text-warn">
            <span>只看标记：共 {markCount} 题。确认过后可以逐题取消标记。</span>
            <ClearMarksButton onConfirm={clearMarks} />
          </div>
        )}

        {shown.length === 0 ? (
          <p className="py-16 text-center text-mute">
            {markOnly ? (
              <>
                这份没有标记的题目。做题时点题目右上角的“标记”，就会出现在这里。
                <button type="button" className="ml-1 underline underline-offset-4" onClick={() => setFilter('all')}>
                  显示全部题目
                </button>
              </>
            ) : (
              <>
                这份没有错题。
                <button type="button" className="ml-1 underline underline-offset-4" onClick={() => setFilter('all')}>
                  查看全部解析
                </button>
              </>
            )}
          </p>
        ) : (
          shown.map((q) => (
            <QuestionCard
              key={q.n}
              q={q}
              value={answers[q.n]}
              verdict={verdicts?.[q.n - 1]}
              onAnswer={onAnswer}
              marked={!!marks[q.n]}
              onToggleMark={onToggleMark}
            />
          ))
        )}

        {!submitted && (
          <div className="mt-6 hidden xl:block">
            <button type="button" className="btn btn-primary" onClick={trySubmit}>
              提交并查看解析
            </button>
            {ask && <span className="ml-3 text-sm text-warn">还有未作答的题，请在右侧答题卡确认。</span>}
          </div>
        )}
      </div>

      {/* 桌面端：右侧常驻答题卡 */}
      <aside className="hidden xl:block" aria-label="答题卡">
        <div className="sticky top-8 max-h-[calc(100dvh-4rem)] overflow-y-auto rounded-xl border border-line p-4">
          {panel}
        </div>
      </aside>

      {/* 小屏：底栏 + 上拉答题卡 */}
      {sheet && <div className="fixed inset-0 z-20 bg-black/35 xl:hidden" onClick={() => setSheet(false)} aria-hidden />}
      <div className="fixed inset-x-0 bottom-0 z-30 lg:left-64 xl:hidden">
        {sheet && (
          <div
            id="sheet"
            className="max-h-[62dvh] overflow-y-auto rounded-t-2xl border-t border-line bg-surface p-4 shadow-[0_-12px_32px_rgb(0_0_0/0.12)]"
          >
            {panel}
          </div>
        )}
        <div className="flex items-center gap-2 border-t border-line bg-surface px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            className="btn min-w-0 flex-1 justify-between"
            aria-expanded={sheet}
            aria-controls="sheet"
            onClick={() => setSheet((v) => !v)}
          >
            <span>答题卡</span>
            <span className="truncate font-normal tabular-nums text-mute">
              {stats ? `得分 ${stats.score} / ${stats.total}` : `已答 ${answered} / ${qs.length}`}
              <span aria-hidden className="ml-1.5">
                {sheet ? '▾' : '▴'}
              </span>
            </span>
          </button>
          {submitted ? (
            <button type="button" className="btn" aria-pressed={wrongOnly} onClick={toggleWrongOnly}>
              只看错题
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={trySubmit}>
              提交
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
