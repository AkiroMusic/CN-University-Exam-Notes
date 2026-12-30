import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ALL_SETS, SUBJECTS, flatQuestions } from './data';
import type { AnswerValue, QSet, Question, Result } from './types';
import { gradeQuestion, isAnswered } from './lib/grade';
import { KIND_LABEL, QuestionCard, STATUS_STYLE, optKey } from './components/QuestionCard';
import { cn } from './utils/cn';

interface SetState {
  answers: Record<string, AnswerValue>;
  submitted: boolean;
  /** 标记（锚点）：拿不准、看解析时要重点看的题 */
  marks: Record<string, true>;
}
type Store = Record<string, SetState>;
type Filter = 'all' | 'review' | 'mark';

const KEY = 'answer-sheet-v1';
const EMPTY: SetState = { answers: {}, submitted: false, marks: {} };

function loadStore(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    const v = raw ? JSON.parse(raw) : {};
    if (!v || typeof v !== 'object') return {};
    const out: Store = {};
    for (const [k, s] of Object.entries(v as Record<string, Partial<SetState> | null>)) {
      if (!s || typeof s !== 'object') continue;
      const marks: Record<string, true> = {};
      if (s.marks && typeof s.marks === 'object') {
        for (const [qid, on] of Object.entries(s.marks)) if (on === true) marks[qid] = true;
      }
      out[k] = { answers: s.answers && typeof s.answers === 'object' ? s.answers : {}, submitted: s.submitted === true, marks };
    }
    return out;
  } catch {
    return {};
  }
}

const initialSet = () => {
  const h = decodeURIComponent(window.location.hash.slice(1));
  return ALL_SETS.some((s) => s.id === h) ? h : ALL_SETS[0].id;
};

const GROUP_NAME = { test: '测试', hw: '作业' } as const;

/* ───────────────────────── 目录 ───────────────────────── */

function Nav({
  current,
  onSelect,
  progress,
}: {
  current: string;
  onSelect: (id: string) => void;
  progress: Record<string, { done: number; total: number; submitted: boolean }>;
}) {
  return (
    <nav aria-label="题库目录" className="pb-8">
      {SUBJECTS.map((sub) => (
        <div key={sub.id}>
          <div className="px-4 pt-5">
            <div className="text-[11px] font-medium tracking-[0.2em] text-ink3">学科</div>
            <div className="mt-1 text-[19px] font-bold leading-tight text-ink">{sub.name}</div>
            <div className="mt-0.5 text-[12.5px] text-ink3">{sub.desc}</div>
          </div>
          {sub.groups.map((g) => (
            <section key={g.id} className={g.id === 'test' ? 'theme-test' : 'theme-hw'}>
              <h2 className="mt-5 flex items-baseline gap-2 border-t border-line px-4 pb-2 pt-4">
                <span className="inline-block h-2.5 w-2.5 translate-y-px rounded-sm bg-accent" aria-hidden />
                <span className="text-[15px] font-semibold text-ink">{g.name}</span>
                <span className="text-[12px] text-ink3">{g.desc}</span>
              </h2>
              <ul className="space-y-0.5 px-2">
                {g.sets.map((s) => {
                  const p = progress[s.id];
                  const active = s.id === current;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => onSelect(s.id)}
                        className={cn(
                          'flex w-full items-center gap-2 rounded-lg border-l-[3px] px-3 py-2 text-left transition-colors',
                          active ? 'border-accent bg-accent-soft' : 'border-transparent hover:bg-line/40',
                        )}
                      >
                        <span className="min-w-0 flex-1">
                          <span className={cn('block text-[14.5px] font-medium leading-6', active ? 'text-accent' : 'text-ink')}>{s.title}</span>
                          <span className="block truncate text-[12.5px] leading-5 text-ink3">{s.chapter}</span>
                        </span>
                        {p.submitted ? (
                          <span className="shrink-0 rounded-full bg-ok-soft px-2 py-0.5 text-[11.5px] font-medium text-ok">已提交</span>
                        ) : p.done > 0 ? (
                          <span className="shrink-0 rounded-full border border-line2 px-2 py-0.5 font-mono text-[11.5px] text-ink2">
                            {p.done}/{p.total}
                          </span>
                        ) : (
                          <span className="shrink-0 font-mono text-[11.5px] text-ink3">{p.total} 题</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      ))}
    </nav>
  );
}

/* ───────────────────────── 答题卡 ───────────────────────── */

function AnswerCard({
  set,
  answers,
  submitted,
  results,
  marks,
  onPick,
  onJump,
}: {
  set: QSet;
  answers: Record<string, AnswerValue>;
  submitted: boolean;
  results: Record<string, Result> | null;
  marks: Record<string, true>;
  onPick: (q: Question, key: string) => void;
  onJump: (id: string) => void;
}) {
  return (
    <div className="space-y-4">
      {set.sections.map((sec, si) => (
        <div key={si}>
          {sec.title && <div className="mb-2 border-b border-line pb-1 text-[12.5px] font-medium text-ink2">{sec.title}</div>}
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            {sec.questions.map((q) => {
              const v = answers[q.id];
              const r = results?.[q.id];
              const mine = typeof v === 'string' ? v : '';
              const done = isAnswered(q, v);
              const marked = marks[q.id] === true;
              return (
                <li key={q.id} className="flex min-w-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onJump(q.id)}
                    aria-label={`跳到${q.label ?? `第 ${q.no} 题`}`}
                    className={cn(
                      'h-7 min-w-[1.75rem] shrink-0 rounded px-0.5 text-right font-mono text-[12.5px] font-semibold xl:h-6',
                      marked ? 'bg-warn-soft hover:bg-warn-soft/70' : 'hover:bg-line/50',
                      r ? (r.status === 'correct' ? 'text-ok' : r.status === 'wrong' ? 'text-bad' : r.status === 'partial' ? 'text-warn' : 'text-ink3') : 'text-ink',
                    )}
                  >
                    {q.no}
                  </button>
                  {q.options ? (
                    <span className="flex gap-[3px]">
                      {q.options.map((_, i) => {
                        const key = optKey(q, i);
                        const sel = q.kind === 'judge' ? mine === key : mine.includes(key);
                        const ans = q.kind === 'judge' ? q.answer === key : (q.answer ?? '').includes(key);
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={submitted}
                            aria-pressed={sel}
                            aria-label={`第 ${q.no} 题选 ${key}`}
                            onClick={() => onPick(q, key)}
                            className={cn(
                              'h-[26px] w-[30px] rounded-[5px] border font-mono text-[11.5px] leading-none transition-colors xl:h-[21px] xl:w-[24px]',
                              submitted
                                ? ans
                                  ? sel
                                    ? 'border-ok bg-ok text-paper'
                                    : 'border-ok bg-ok-soft font-bold text-ok'
                                  : sel
                                    ? 'border-bad bg-bad text-paper line-through'
                                    : 'border-line text-ink3/70'
                                : sel
                                  ? 'border-ink bg-ink text-paper'
                                  : 'border-line2 text-ink3 hover:border-ink2 hover:text-ink',
                            )}
                          >
                            {key}
                          </button>
                        );
                      })}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onJump(q.id)}
                      className={cn(
                        'flex h-[26px] min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-[5px] border px-1.5 text-[11.5px] xl:h-[21px]',
                        r
                          ? STATUS_STYLE[r.status].chip
                          : done
                            ? 'border-ink bg-ink text-paper'
                            : 'border-dashed border-line2 text-ink3 hover:border-ink2',
                      )}
                    >
                      <span className="truncate">{r ? r.text : done ? `${KIND_LABEL[q.kind]} · 已填` : KIND_LABEL[q.kind]}</span>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── 弹窗 ───────────────────────── */

function Dialog({
  title,
  children,
  confirmText,
  cancelText,
  danger,
  onConfirm,
  onCancel,
}: {
  title: string;
  children: ReactNode;
  confirmText: string;
  cancelText: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-3 sm:items-center" onClick={onCancel}>
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dlg-title"
        className="w-full max-w-sm rounded-2xl bg-card p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="dlg-title" className="text-[17px] font-semibold text-ink">
          {title}
        </h2>
        <div className="mt-2 text-[14.5px] leading-7 text-ink2">{children}</div>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="h-10 rounded-lg border border-line2 px-4 text-[14.5px] text-ink2 hover:bg-line/40">
            {cancelText}
          </button>
          <button
            type="button"
            autoFocus
            onClick={onConfirm}
            className={cn('h-10 rounded-lg px-4 text-[14.5px] font-medium text-paper', danger ? 'bg-bad hover:bg-bad/90' : 'bg-accent hover:bg-accent/90')}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── 主体 ───────────────────────── */

export default function App() {
  const [store, setStore] = useState<Store>(loadStore);
  const [setId, setSetId] = useState<string>(initialSet);
  const [navOpen, setNavOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [dialog, setDialog] = useState<null | 'submit' | 'reset' | 'unmark'>(null);
  const [filter, setFilter] = useState<Filter>('all');

  const set = useMemo(() => ALL_SETS.find((s) => s.id === setId) ?? ALL_SETS[0], [setId]);
  const subject = useMemo(() => SUBJECTS.find((s) => s.groups.some((g) => g.sets.some((x) => x.id === set.id))) ?? SUBJECTS[0], [set]);
  const qs = useMemo(() => flatQuestions(set), [set]);
  const cur = store[set.id] ?? EMPTY;
  const { answers, submitted, marks } = cur;

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
    } catch {
      /* 存储不可用时忽略 */
    }
  }, [store]);

  useEffect(() => {
    const onHash = () => {
      const h = decodeURIComponent(window.location.hash.slice(1));
      if (ALL_SETS.some((s) => s.id === h)) setSetId(h);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const overlay = navOpen || cardOpen || dialog !== null;
  useEffect(() => {
    document.body.style.overflow = overlay ? 'hidden' : '';
    if (!overlay) return;
    const h = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (dialog) setDialog(null);
      else if (cardOpen) setCardOpen(false);
      else setNavOpen(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [overlay, dialog, cardOpen]);

  const selectSet = useCallback((id: string) => {
    setSetId(id);
    setFilter('all');
    setNavOpen(false);
    setCardOpen(false);
    window.history.replaceState(null, '', `#${id}`);
    window.scrollTo(0, 0);
  }, []);

  const change = useCallback(
    (qid: string, v: AnswerValue) => {
      setStore((s) => {
        const c = s[setId] ?? EMPTY;
        if (c.submitted) return s;
        return { ...s, [setId]: { ...c, answers: { ...c.answers, [qid]: v } } };
      });
    },
    [setId],
  );

  const toggleMark = useCallback(
    (qid: string) => {
      setStore((s) => {
        const c = s[set.id] ?? EMPTY;
        const next = { ...c.marks };
        if (next[qid]) delete next[qid];
        else next[qid] = true;
        return { ...s, [set.id]: { ...c, marks: next } };
      });
    },
    [set.id],
  );

  const pick = useCallback(
    (q: Question, key: string) => {
      const v = answers[q.id];
      const mine = typeof v === 'string' ? v : '';
      if (q.kind === 'multi') {
        const st = new Set(mine.split('').filter(Boolean));
        if (st.has(key)) st.delete(key);
        else st.add(key);
        change(q.id, Array.from(st).sort().join(''));
      } else change(q.id, mine === key ? '' : key);
    },
    [answers, change],
  );

  const results = useMemo(() => {
    if (!submitted) return null;
    const m: Record<string, Result> = {};
    qs.forEach((q) => (m[q.id] = gradeQuestion(q, answers[q.id])));
    return m;
  }, [submitted, qs, answers]);

  const progress = useMemo(() => {
    const m: Record<string, { done: number; total: number; submitted: boolean }> = {};
    ALL_SETS.forEach((s) => {
      const st = store[s.id] ?? EMPTY;
      const all = flatQuestions(s);
      m[s.id] = { total: all.length, done: all.filter((q) => isAnswered(q, st.answers[q.id])).length, submitted: st.submitted };
    });
    return m;
  }, [store]);

  const done = progress[set.id].done;
  const total = qs.length;
  const markCount = qs.filter((q) => marks[q.id] === true).length;
  const reviewCount = results ? qs.filter((q) => results[q.id].status !== 'correct').length : 0;

  const jump = useCallback(
    (id: string) => {
      setCardOpen(false);
      // 在标记视图里点已标记的题号时保持过滤，其余情况回到全部，保证目标可见
      setFilter((f) => (f === 'mark' && marks[id] ? 'mark' : 'all'));
      window.setTimeout(() => document.getElementById(`q-${id}`)?.scrollIntoView({ block: 'start' }), 30);
    },
    [marks],
  );

  const doSubmit = () => {
    setStore((s) => ({ ...s, [set.id]: { ...(s[set.id] ?? EMPTY), submitted: true } }));
    setDialog(null);
    setCardOpen(false);
    setFilter('all');
    window.scrollTo(0, 0);
  };
  const askSubmit = () => (done < total ? setDialog('submit') : doSubmit());
  const doReset = () => {
    setStore((s) => {
      const c = s[set.id] ?? EMPTY;
      // 标记是复习线索，清空作答时保留
      return { ...s, [set.id]: { ...c, answers: {}, submitted: false } };
    });
    setDialog(null);
    setCardOpen(false);
    setFilter('all');
    window.scrollTo(0, 0);
  };
  const doClearMarks = () => {
    setStore((s) => {
      const c = s[set.id] ?? EMPTY;
      return { ...s, [set.id]: { ...c, marks: {} } };
    });
    setDialog(null);
  };

  const visible = (q: Question) =>
    filter === 'all'
      ? true
      : filter === 'mark'
        ? marks[q.id] === true
        : !results || results[q.id].status !== 'correct';

  const submitBtn = (
    <button type="button" onClick={askSubmit} className="h-11 w-full rounded-lg bg-accent text-[15px] font-semibold text-paper transition-colors hover:bg-accent/90">
      提交答案
    </button>
  );
  const filterBtn = (
    <button
      type="button"
      aria-pressed={filter === 'review'}
      title="待回看：选错、部分正确 / 待补充、未作答的题"
      onClick={() => {
        setFilter((f) => (f === 'review' ? 'all' : 'review'));
        setCardOpen(false);
        window.scrollTo(0, 0);
      }}
      className={cn(
        'h-11 w-full whitespace-nowrap rounded-lg border px-2 text-[14px] font-medium transition-colors xl:h-10',
        filter === 'review' ? 'border-accent bg-accent text-paper' : 'border-line2 bg-field text-ink2 hover:border-accent hover:text-accent',
      )}
    >
      {filter === 'review' ? '显示全部题目' : `只看待回看（${reviewCount}）`}
    </button>
  );
  const markBtn = (
    <button
      type="button"
      aria-pressed={filter === 'mark'}
      title="只看标记（锚点）的题"
      onClick={() => {
        setFilter((f) => (f === 'mark' ? 'all' : 'mark'));
        setCardOpen(false);
        window.scrollTo(0, 0);
      }}
      className={cn(
        'h-11 w-full whitespace-nowrap rounded-lg border px-2 text-[14px] font-medium transition-colors xl:h-10',
        filter === 'mark' ? 'border-warn bg-warn text-paper' : 'border-line2 bg-field text-ink2 hover:border-warn hover:text-warn',
      )}
    >
      {filter === 'mark' ? '显示全部题目' : `只看标记（${markCount}）`}
    </button>
  );
  const resetBtn = (
    <button type="button" onClick={() => setDialog('reset')} className="h-10 w-full rounded-lg border border-line2 bg-field text-[14px] text-ink2 hover:border-bad hover:text-bad">
      清空并重做本套
    </button>
  );

  const cardFooter = submitted ? (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-ink3">
        <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-ok" />选对</span>
        <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm border border-ok bg-ok-soft" />正确答案（未选）</span>
        <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-bad" />选错</span>
        <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-warn" />部分 / 待补充</span>
        <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm bg-ink3" />未答</span>
        <span className="inline-flex items-center gap-1"><i className="h-2.5 w-2.5 rounded-sm border border-warn/50 bg-warn-soft" />已标记</span>
      </div>
      <p className="text-[12px] leading-5 text-ink3">“待回看”= 选错、部分正确 / 待补充、未作答的题；标记过的题号带底色。</p>
      {filterBtn}
      {(markCount > 0 || filter === 'mark') && markBtn}
      {resetBtn}
    </div>
  ) : (
    <div className="space-y-2.5">
      <div>
        <div className="mb-1 flex justify-between text-[12.5px] text-ink2">
          <span>已作答</span>
          <span className="font-mono">
            {done} / {total}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-label="作答进度">
          <div className="h-full rounded-full bg-ink transition-[width]" style={{ width: `${(done / total) * 100}%` }} />
        </div>
      </div>
      {submitBtn}
      {(markCount > 0 || filter === 'mark') && markBtn}
      {done > 0 && (
        <button type="button" onClick={() => setDialog('reset')} className="w-full text-center text-[12.5px] text-ink3 underline-offset-2 hover:text-bad hover:underline">
          清空本套作答
        </button>
      )}
    </div>
  );

  const cardHead = (
    <div className="mb-3 flex items-baseline justify-between gap-2">
      <h2 className="text-[15px] font-semibold text-ink">答题卡</h2>
      <span className="truncate text-[12px] text-ink3">
        {GROUP_NAME[set.group]} · {set.title}
      </span>
    </div>
  );
  const cardTip = !submitted && set.group === 'test' && (
    <p className="mb-3 text-[12px] leading-5 text-ink3">可直接在这里涂卡，或在题目下方点选；点题号跳到该题。拿不准的题点右上角“标记”，之后可只看标记。</p>
  );

  return (
    <div className={cn('min-h-screen', set.group === 'test' ? 'theme-test' : 'theme-hw')}>
      {/* 顶栏 */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-line bg-paper/90 px-2 backdrop-blur sm:gap-3 sm:px-4">
        <button
          type="button"
          onClick={() => setNavOpen(true)}
          aria-label="打开题库目录"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-ink hover:bg-line/50 lg:hidden"
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden>
            <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <div className="flex shrink-0 items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-[14px] font-bold text-paper" aria-hidden>
            答
          </span>
          <span className="hidden text-[15px] font-semibold text-ink sm:inline">答题卡</span>
        </div>
        <nav aria-label="当前位置" className="ml-1 flex min-w-0 items-center gap-1.5 text-[13px] text-ink3">
          <span className="hidden md:inline">{subject.name}</span>
          <span className="hidden md:inline" aria-hidden>/</span>
          <span className="shrink-0 rounded bg-accent px-1.5 py-px text-[12px] font-semibold text-paper">{GROUP_NAME[set.group]}</span>
          <span aria-hidden>/</span>
          <span className="hidden truncate sm:inline">{set.chapter}</span>
          <span className="hidden sm:inline" aria-hidden>/</span>
          <span className="truncate font-medium text-ink">{set.title}</span>
        </nav>
      </header>

      {/* 侧栏（桌面） */}
      <aside className="thin-scroll fixed bottom-0 left-0 top-14 hidden w-[272px] overflow-y-auto border-r border-line bg-paper lg:block">
        <Nav current={set.id} onSelect={selectSet} progress={progress} />
      </aside>

      {/* 侧栏（移动端抽屉） */}
      {navOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="题库目录">
          <div className="absolute inset-0 bg-black/60" onClick={() => setNavOpen(false)} />
          <div className="thin-scroll absolute inset-y-0 left-0 w-[290px] max-w-[86vw] overflow-y-auto bg-paper shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper px-4 py-2.5">
              <span className="text-[14px] font-semibold text-ink">题库目录</span>
              <button type="button" autoFocus onClick={() => setNavOpen(false)} className="h-9 rounded-lg px-3 text-[13.5px] text-ink2 hover:bg-line/50">
                关闭
              </button>
            </div>
            <Nav current={set.id} onSelect={selectSet} progress={progress} />
          </div>
        </div>
      )}

      {/* 主体 */}
      <main className="lg:pl-[272px]">
        <div className="mx-auto flex max-w-[1140px] items-start gap-6 px-3 pb-28 pt-6 sm:px-5 xl:pb-16">
          <div className="min-w-0 flex-1">
            <header className="mb-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-ink3">
                <span className="rounded bg-accent px-2 py-0.5 text-[12.5px] font-semibold text-paper">{GROUP_NAME[set.group]}</span>
                <span>{subject.name}</span>
                <span aria-hidden>·</span>
                <span>{set.chapter}</span>
              </div>
              <h1 className="mt-2 text-[27px] font-bold leading-tight tracking-tight text-ink sm:text-[32px]">{set.title}</h1>
              <p className="mt-1.5 text-[14.5px] text-ink2">
                {set.chapter}
                <span className="mx-2 text-line2" aria-hidden>|</span>
                {set.meta}
              </p>
              {set.note && <p className="mt-1.5 text-[13.5px] leading-6 text-ink3">{set.note}</p>}
              <p className={cn('mt-3 rounded-lg border px-3.5 py-2 text-[13.5px] leading-6', submitted ? 'border-ok/30 bg-ok-soft text-ok' : 'border-line bg-card text-ink2')}>
                {submitted
                  ? '已提交。每道题下方给出了你的答案、正确答案、逐项解析和知识点详解；标记过的题可在答题卡里只看。'
                  : '选择或填写答案后点击“提交答案”，每道题下方会出现逐项解析。拿不准的题点“标记”，看解析时可只看标记。作答进度会自动保存在本机。'}
              </p>
            </header>

            {filter === 'mark' && markCount > 0 && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-lg border border-warn/30 bg-warn-soft px-3.5 py-2.5 text-[13px] leading-6 text-warn">
                <span>
                  只看标记：共 {markCount} 题。确认过后可以逐题取消标记。
                </span>
                <button type="button" onClick={() => setDialog('unmark')} className="font-medium underline underline-offset-2 hover:opacity-80">
                  清除全部标记
                </button>
              </div>
            )}

            {set.sections.map((sec, si) => {
              const list = sec.questions.filter(visible);
              if (!list.length) return null;
              return (
                <section key={si} className="mb-9 last:mb-0" aria-label={sec.title ?? set.title}>
                  {sec.title && (
                    <div className="mb-3">
                      <h2 className="flex items-center gap-2.5 border-b-2 border-accent/70 pb-1.5 text-[17.5px] font-semibold text-ink">
                        <span className="grid h-6 min-w-6 place-items-center rounded bg-accent px-1 font-mono text-[12.5px] text-paper">{si + 1}</span>
                        {sec.title}
                      </h2>
                      {sec.desc && <p className="mt-1.5 text-[13px] leading-6 text-ink3">{sec.desc}</p>}
                    </div>
                  )}
                  <div className="space-y-4">
                    {list.map((q) => (
                      <QuestionCard
                        key={q.id}
                        q={q}
                        value={answers[q.id]}
                        onChange={change}
                        submitted={submitted}
                        result={results?.[q.id]}
                        marked={marks[q.id] === true}
                        onToggleMark={toggleMark}
                      />
                    ))}
                  </div>
                </section>
              );
            })}

            {filter !== 'all' && ((filter === 'review' && submitted && reviewCount === 0) || (filter === 'mark' && markCount === 0)) && (
              <div className="rounded-xl border border-line bg-card px-5 py-10 text-center text-[14.5px] text-ink2">
                {filter === 'mark' ? '这一套没有标记的题目。做题时点题目右上角的“标记”，就会出现在这里。' : '这一套没有待回看的题目。'}
                <button type="button" onClick={() => setFilter('all')} className="ml-1 font-medium text-accent underline underline-offset-2">
                  显示全部题目
                </button>
              </div>
            )}

            {!submitted && (
              <div className="mt-8 hidden xl:block">
                <div className="mx-auto max-w-xs">{submitBtn}</div>
              </div>
            )}
          </div>

          {/* 答题卡（桌面） */}
          <aside className="sticky top-[4.5rem] hidden w-[336px] shrink-0 xl:block" aria-label="答题卡">
            <div className="thin-scroll max-h-[calc(100vh-5.5rem)] overflow-y-auto overflow-x-hidden rounded-xl border border-line bg-card p-4">
              {cardHead}
              {cardTip}
              <AnswerCard set={set} answers={answers} submitted={submitted} results={results} marks={marks} onPick={pick} onJump={jump} />
              <div className="mt-4 border-t border-dashed border-line2 pt-4">{cardFooter}</div>
            </div>
          </aside>
        </div>
      </main>

      {/* 底部栏（非桌面） */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card/95 px-3 py-2 backdrop-blur lg:left-[272px] xl:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <button
            type="button"
            onClick={() => setCardOpen(true)}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line2 bg-field text-[14.5px] font-medium text-ink"
          >
            <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden>
              <path d="M3.5 4.5h3v3h-3zM3.5 12.5h3v3h-3zM9.5 6h7M9.5 14h7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            答题卡
            <span className="font-mono text-[13px] text-ink3">{submitted ? '已提交' : `${done}/${total}`}</span>
          </button>
          <div className="w-[46%] max-w-[220px]">{submitted ? filterBtn : submitBtn}</div>
        </div>
      </div>

      {/* 答题卡（移动端底部面板） */}
      {cardOpen && (
        <div className="fixed inset-0 z-40 xl:hidden" role="dialog" aria-modal="true" aria-label="答题卡">
          <div className="absolute inset-0 bg-black/60" onClick={() => setCardOpen(false)} />
          <div className="thin-scroll absolute inset-x-0 bottom-0 mx-auto max-h-[82vh] max-w-xl overflow-y-auto rounded-t-2xl bg-card px-4 pb-5 pt-3 shadow-xl">
            <div className="sticky -top-3 z-10 -mx-4 mb-1 flex items-center justify-between bg-card px-4 pb-2 pt-3">
              <span className="text-[12px] text-ink3">点题号可跳到该题</span>
              <button type="button" autoFocus onClick={() => setCardOpen(false)} className="h-9 rounded-lg px-3 text-[13.5px] text-ink2 hover:bg-line/50">
                收起
              </button>
            </div>
            {cardHead}
            <AnswerCard set={set} answers={answers} submitted={submitted} results={results} marks={marks} onPick={pick} onJump={jump} />
            <div className="mt-4 border-t border-dashed border-line2 pt-4">{cardFooter}</div>
          </div>
        </div>
      )}

      {dialog === 'submit' && (
        <Dialog title="还有题目没有作答" confirmText="确认提交" cancelText="继续作答" onConfirm={doSubmit} onCancel={() => setDialog(null)}>
          本套共 {total} 题，还有 <b className="text-ink">{total - done}</b> 题未作答。提交后未作答的题会直接显示答案与解析，且不能再修改。
        </Dialog>
      )}
      {dialog === 'reset' && (
        <Dialog title="清空本套作答？" confirmText="清空并重做" cancelText="取消" danger onConfirm={doReset} onCancel={() => setDialog(null)}>
          将清除“{set.title}”的全部作答记录{submitted ? '和提交状态' : ''}，其他套次不受影响。标记会保留。
        </Dialog>
      )}
      {dialog === 'unmark' && (
        <Dialog title="清除本套标记？" confirmText="清除标记" cancelText="取消" danger onConfirm={doClearMarks} onCancel={() => setDialog(null)}>
          将清除“{set.title}”的 {markCount} 个标记，作答记录不受影响。
        </Dialog>
      )}
    </div>
  );
}
