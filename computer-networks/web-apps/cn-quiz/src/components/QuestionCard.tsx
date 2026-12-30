import { memo, useEffect, useState } from 'react';
import type { AnswerValue, Kind, Question, Result, Status } from '../types';
import { IMG } from '../data/images';
import { LETTERS } from '../lib/grade';
import { cn } from '../utils/cn';
import { FieldView } from './Fields';
import { Md } from './Md';

export const KIND_LABEL: Record<Kind, string> = {
  single: '单选',
  multi: '多选',
  judge: '判断',
  fill: '填空',
  calc: '计算',
  essay: '简答',
  practice: '实践',
};

export const STATUS_STYLE: Record<Status, { chip: string; dot: string }> = {
  correct: { chip: 'bg-ok-soft text-ok border-ok/30', dot: 'bg-ok' },
  wrong: { chip: 'bg-bad-soft text-bad border-bad/30', dot: 'bg-bad' },
  partial: { chip: 'bg-warn-soft text-warn border-warn/30', dot: 'bg-warn' },
  blank: { chip: 'bg-paper text-ink3 border-line2', dot: 'bg-ink3' },
};

export const optKey = (q: Question, i: number) => (q.kind === 'judge' ? q.options![i] : LETTERS[i]);

function QImg({ name }: { name: string }) {
  const m = IMG[name];
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!zoom) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(false);
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [zoom]);
  if (!m) return null;
  return (
    <>
      <button
        type="button"
        onClick={() => setZoom(true)}
        className="group relative block max-w-full overflow-hidden rounded-lg border border-line bg-field"
        aria-label="查看大图"
      >
        <img
          src={m.src}
          width={m.w}
          height={m.h}
          alt="题目配图"
          loading="lazy"
          className="block h-auto max-h-[360px] w-auto max-w-full object-contain"
        />
        <span className="absolute bottom-1.5 right-1.5 rounded bg-black/70 px-1.5 py-0.5 text-[11px] text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          点击放大
        </span>
      </button>
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="题目配图大图"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3"
          onClick={() => setZoom(false)}
        >
          <img src={m.src} alt="题目配图" className="max-h-[92vh] max-w-full rounded-lg bg-field object-contain" />
          <button
            type="button"
            autoFocus
            className="absolute right-3 top-3 rounded-full bg-field px-3.5 py-1.5 text-[13px] font-medium text-ink"
            onClick={() => setZoom(false)}
          >
            关闭
          </button>
        </div>
      )}
    </>
  );
}

interface Props {
  q: Question;
  value: AnswerValue;
  onChange: (id: string, v: AnswerValue) => void;
  submitted: boolean;
  result?: Result;
  marked: boolean;
  onToggleMark: (id: string) => void;
}

function Card({ q, value, onChange, submitted, result, marked, onToggleMark }: Props) {
  const mine = typeof value === 'string' ? value : '';
  const arr = Array.isArray(value) ? value : [];

  const choose = (key: string) => {
    if (submitted) return;
    if (q.kind === 'multi') {
      const set = new Set(mine.split('').filter(Boolean));
      if (set.has(key)) set.delete(key);
      else set.add(key);
      onChange(q.id, Array.from(set).sort().join(''));
    } else {
      onChange(q.id, mine === key ? '' : key);
    }
  };

  const setField = (i: number, v: string | string[] | undefined) => {
    const next = (q.fields ?? []).map((_, j) => arr[j]);
    next[i] = v;
    onChange(q.id, next);
  };

  const isAns = (key: string) => (q.kind === 'judge' ? q.answer === key : (q.answer ?? '').includes(key));
  const isMine = (key: string) => (q.kind === 'judge' ? mine === key : mine.includes(key));
  const fmt = (s: string) => (q.kind === 'judge' ? s : s.split('').join('、'));
  const st = result ? STATUS_STYLE[result.status] : null;

  return (
    <article
      id={`q-${q.id}`}
      className={cn(
        'scroll-mt-20 rounded-xl border bg-card',
        marked ? 'border-warn/50' : 'border-line',
      )}
    >
      <header className="flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-line/70 px-4 py-2.5 sm:px-5">
        <span className="font-mono text-[13px] font-semibold text-accent">{q.label ?? `第 ${q.no} 题`}</span>
        <span className="rounded border border-line2 px-1.5 py-px text-[12px] text-ink2">{KIND_LABEL[q.kind]}</span>
        {q.src && <span className="rounded bg-accent-soft px-1.5 py-px text-[12px] text-accent">{q.src}</span>}
        <span className="ml-auto flex items-center gap-2">
          {submitted && result && st && (
            <span className={cn('rounded-full border px-2.5 py-0.5 text-[12.5px] font-medium', st.chip)}>{result.text}</span>
          )}
          <button
            type="button"
            aria-pressed={marked}
            onClick={() => onToggleMark(q.id)}
            title={marked ? '取消标记' : '标记为拿不准，看解析时重点看'}
            className={cn(
              'inline-flex h-[26px] items-center gap-1 rounded-full border px-2.5 text-[12px] font-medium transition-colors',
              marked
                ? 'border-warn bg-warn text-paper'
                : 'border-line2 bg-field/60 text-ink3 hover:border-warn/60 hover:text-warn',
            )}
          >
            <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden>
              <path
                d="M3.5 14.2V2.4m0 0h8.3L10 5.2l1.8 2.8H3.5"
                fill={marked ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {marked ? '已标记' : '标记'}
          </button>
        </span>
      </header>

      <div className="px-4 py-4 sm:px-5">
        <Md text={q.stem} className="text-[15.5px] leading-[1.85] text-ink" />

        {q.imgs && (
          <div className="mt-3 flex flex-wrap gap-3">
            {q.imgs.map((n) => (
              <QImg key={n} name={n} />
            ))}
          </div>
        )}

        {q.options && (
          <div
            className="mt-4 space-y-2"
            role={q.kind === 'multi' ? 'group' : 'radiogroup'}
            aria-label={q.kind === 'multi' ? '选项（可多选）' : '选项'}
          >
            {q.kind === 'multi' && !submitted && <div className="text-[12.5px] text-ink3">多选题：选出所有正确选项，少选或多选都不算对。</div>}
            {q.options.map((opt, i) => {
              const key = optKey(q, i);
              const sel = isMine(key);
              const right = submitted && isAns(key);
              const wrong = submitted && sel && !isAns(key);
              return (
                <div key={key}>
                  <button
                    type="button"
                    role={q.kind === 'multi' ? 'checkbox' : 'radio'}
                    aria-checked={sel}
                    disabled={submitted}
                    onClick={() => choose(key)}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-[15px] leading-7 transition-colors',
                      right
                        ? 'border-ok/60 bg-ok-soft'
                        : wrong
                          ? 'border-bad/60 bg-bad-soft'
                          : sel
                            ? 'border-accent bg-accent-soft'
                            : 'border-line bg-field enabled:hover:border-accent/60 enabled:hover:bg-accent-soft/40',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 inline-flex h-6 min-w-6 shrink-0 items-center justify-center border px-1 font-mono text-[13px] font-semibold',
                        q.kind === 'multi' ? 'rounded-md' : 'rounded-full',
                        right
                          ? 'border-ok bg-ok text-paper'
                          : wrong
                            ? 'border-bad bg-bad text-paper'
                            : sel
                              ? 'border-accent bg-accent text-paper'
                              : 'border-line2 text-ink2',
                      )}
                    >
                      {q.kind === 'judge' ? (i === 0 ? '✓' : '✗') : key}
                    </span>
                    <span className="min-w-0 flex-1 text-ink">{q.kind === 'judge' ? (i === 0 ? '对（正确）' : '错（错误）') : opt}</span>
                    {submitted && (right || sel) && (
                      <span className={cn('mt-0.5 shrink-0 text-[12.5px] font-medium', right ? 'text-ok' : 'text-bad')}>
                        {right ? (sel ? '你选对了' : '正确答案') : '你的选择'}
                      </span>
                    )}
                  </button>
                  {submitted && q.notes?.[i] && (
                    <p
                      className={cn(
                        'ml-3 border-l-2 py-1.5 pl-[1.45rem] pr-2 text-[14px] leading-7 text-ink2 sm:ml-[1.45rem] sm:pl-5',
                        right ? 'border-ok/50' : wrong ? 'border-bad/50' : 'border-line',
                      )}
                    >
                      {q.notes[i]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {q.fields && (
          <div className={cn('mt-4', q.cols === 3 ? 'grid gap-x-6 gap-y-3 sm:grid-cols-3' : q.cols === 2 ? 'grid gap-x-8 gap-y-3 sm:grid-cols-2' : 'space-y-4')}>
            {q.fields.map((f, i) => (
              <FieldView key={i} field={f} value={arr[i]} onChange={(v) => setField(i, v)} locked={submitted} res={result?.fields[i]} stack={q.cols === 3} />
            ))}
          </div>
        )}

        {submitted && result && (
          <section className="mt-5 border-t border-dashed border-line2 pt-4" aria-label="解析">
            {q.options && (
              <p className="mb-3 flex flex-wrap gap-x-6 gap-y-1 text-[14.5px]">
                <span className="text-ink2">
                  你的答案：
                  <b className={cn('font-mono font-semibold', result.status === 'correct' ? 'text-ok' : mine ? 'text-bad' : 'text-ink3')}>
                    {mine ? fmt(mine) : '未作答'}
                  </b>
                </span>
                <span className="text-ink2">
                  正确答案：<b className="font-mono font-semibold text-ok">{fmt(q.answer ?? '')}</b>
                </span>
              </p>
            )}
            <div className="mb-2 inline-flex items-center gap-1.5 rounded bg-ink px-2 py-0.5 text-[12px] font-medium tracking-wide text-paper">
              详解
            </div>
            <Md text={q.explain} className="text-[14.5px] leading-[1.9] text-ink2" />
          </section>
        )}
      </div>
    </article>
  );
}

export const QuestionCard = memo(Card);
