import { memo, type ReactNode } from 'react';
import type { ChoiceQ, FillQ, Question } from '../types';
import type { Verdict } from '../lib/grade';
import { Blocks, Inline } from './Rich';
import { cn } from '../utils/cn';

const KEYS = 'ABCDEFGH';
const CIRCLED = '①②③④⑤⑥';
const TYPE_LABEL = { single: '单选题', multi: '多选题', judge: '判断题', fill: '填空题', essay: '简答题' } as const;
const EMPTY: string[] = [];

type OnAnswer = (n: number, v: string[]) => void;

interface Props {
  q: Question;
  value?: string[];
  /** 提交后才有；有值即进入只读 + 解析状态 */
  verdict?: Verdict;
  onAnswer: OnAnswer;
  marked: boolean;
  onToggleMark: (n: number) => void;
}

function StatusChip({ v, points }: { v: Verdict; points: number }) {
  const map = {
    correct: { text: `✓ 答对 +${points}`, cls: 'bg-ok-bg text-ok' },
    wrong: { text: '✗ 答错', cls: 'bg-bad-bg text-bad' },
    blank: { text: '— 未作答', cls: 'bg-bad-bg text-bad' },
    manual: { text: '主观题 · 对照自评', cls: 'bg-sunk text-accent' },
  } as const;
  const it = map[v.status];
  return <span className={cn('ml-auto rounded px-2 py-0.5 text-[13px] font-semibold', it.cls)}>{it.text}</span>;
}

function Choice({ q, value, verdict, onAnswer }: { q: ChoiceQ; value: string[]; verdict?: Verdict; onAnswer: OnAnswer }) {
  const multi = q.type === 'multi';
  const judge = q.type === 'judge';
  const toggle = (k: string) => {
    if (!multi) return onAnswer(q.n, [k]);
    onAnswer(q.n, value.includes(k) ? value.filter((x) => x !== k) : [...value, k].sort());
  };
  return (
    <fieldset disabled={!!verdict} className="mt-3 grid min-w-0 gap-0.5">
      <legend className="sr-only">
        第 {q.n} 题选项{multi ? '（可多选）' : ''}
      </legend>
      {q.options.map((opt, i) => {
        const k = KEYS[i];
        const on = value.includes(k);
        const right = q.answer.includes(k);
        const state = !verdict ? (on ? 'on' : '') : right ? (on ? 'hit' : 'miss') : on ? 'bad' : '';
        const why = verdict ? q.explain.opts?.[k] : undefined;
        return (
          <label key={k} className={cn('opt', state && `opt-${state}`)}>
            <input
              type={multi ? 'checkbox' : 'radio'}
              name={`q${q.n}`}
              className="sr-only"
              checked={on}
              onChange={() => toggle(k)}
            />
            <span className="mark">
              <i aria-hidden>[</i>
              {judge ? 'TF'[i] : k}
              <i aria-hidden>]</i>
            </span>
            <span className="block min-w-0 flex-1">
              <Blocks value={opt} />
              {verdict && (state || why) && (
                <span className="mt-1 block text-[14px] leading-[1.7] text-mute">
                  {state === 'hit' && <b className="mr-2 font-semibold text-ok">✓ 正确答案 · 你选了这项</b>}
                  {state === 'miss' && <b className="mr-2 font-semibold text-ok">✓ 正确答案</b>}
                  {state === 'bad' && <b className="mr-2 font-semibold text-bad">✗ 你选了这项</b>}
                  {why && <Inline text={why} />}
                </span>
              )}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

function Fill({ q, value, verdict, onAnswer }: { q: FillQ; value: string[]; verdict?: Verdict; onAnswer: OnAnswer }) {
  const many = q.blanks.length > 1;
  return (
    <div className="mt-3 grid max-w-xl gap-2">
      {q.blanks.map((_, i) => {
        const ok = verdict?.blanks?.[i];
        return (
          <label key={i} className="flex items-center gap-2.5">
            <span className="mark">{many ? CIRCLED[i] : '答'}</span>
            <span className="sr-only">
              第 {q.n} 题{many ? `第 ${i + 1} 空` : '答案'}
            </span>
            <input
              type="text"
              className={cn('field', verdict && (ok ? 'field-ok' : 'field-bad'))}
              value={value[i] ?? ''}
              readOnly={!!verdict}
              placeholder={verdict ? '（未填）' : '填写答案'}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              onChange={(e) =>
                onAnswer(
                  q.n,
                  q.blanks.map((__, j) => (j === i ? e.target.value : (value[j] ?? ''))),
                )
              }
            />
            {verdict && (
              <span className={cn('w-4 flex-none text-center font-semibold', ok ? 'text-ok' : 'text-bad')}>
                <span aria-hidden>{ok ? '✓' : '✗'}</span>
                <span className="sr-only">{ok ? '正确' : '错误'}</span>
              </span>
            )}
          </label>
        );
      })}
    </div>
  );
}

function Section({ title, tone, children }: { title: string; tone?: 'warn'; children: ReactNode }) {
  return (
    <section
      className={cn(
        'grid gap-x-4 gap-y-1 sm:grid-cols-[4.5rem_minmax(0,1fr)]',
        tone === 'warn' && 'rounded-lg bg-warn-bg px-3 py-2.5 text-warn',
      )}
    >
      <h4 className={cn('label pt-[0.3em]', tone === 'warn' && 'text-warn')}>{title}</h4>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Feedback({ q, value, verdict }: { q: Question; value: string[]; verdict: Verdict }) {
  const ex = q.explain;
  let mine: string | null = null;
  let right: string | null = null;
  // 作答与展示的“正确答案”不同、却按存疑规则判对的情况，需要明说，避免困惑
  let viaAlt = false;
  if (q.type === 'fill') {
    mine = q.blanks.map((_, i) => value[i]?.trim() || '（未填）').join(' ｜ ');
    right = q.show ?? q.blanks.map((b) => b[0]).join('、');
  } else if (q.type !== 'essay') {
    const name = (k: string) => (q.type === 'judge' ? (k === 'A' ? '对' : '错') : k);
    mine = value.length ? value.map(name).join('、') : '未作答';
    right = q.answer.split('').map(name).join('、');
    viaAlt = verdict.status === 'correct' && value.join('') !== q.answer;
  }
  return (
    <div className="mt-4 grid gap-3.5 border-t border-dashed border-line pt-4 text-[15px] leading-[1.75]">
      {mine !== null && (
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <span>
            <span className="text-mute">你的答案　</span>
            <b className="font-semibold">{mine}</b>
          </span>
          <span>
            <span className="text-mute">正确答案　</span>
            <b className="font-semibold text-ok">{right}</b>
          </span>
          {viaAlt && <span className="text-warn">你的作答按下方「答案存疑」的说明同样判对</span>}
        </p>
      )}
      {q.type === 'essay' && (
        <Section title="参考答案">
          <Blocks value={q.reference} />
        </Section>
      )}
      {ex.dispute && (
        <Section title="答案存疑" tone="warn">
          <p>
            <Inline text={ex.dispute} />
          </p>
        </Section>
      )}
      <Section title="解析">
        <Blocks value={ex.why} />
      </Section>
      {ex.know && (
        <Section title="知识点">
          <dl className="grid gap-1.5">
            {ex.know.map(([term, desc]) => (
              <div key={term}>
                <dt className="mr-2.5 inline font-semibold">
                  <Inline text={term} />
                </dt>
                <dd className="inline text-mute">
                  <Inline text={desc} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
      {ex.tip && (
        <Section title="易错提醒">
          <p>
            <Inline text={ex.tip} />
          </p>
        </Section>
      )}
    </div>
  );
}

function QuestionCard({ q, value = EMPTY, verdict, onAnswer, marked, onToggleMark }: Props) {
  return (
    <article
      id={`q-${q.n}`}
      tabIndex={-1}
      className={cn(
        'scroll-mt-16 border-b py-7 outline-none last:border-b-0 lg:scroll-mt-4',
        marked ? 'border-warn/50' : 'border-line',
      )}
    >
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-mono text-[15px] font-semibold tabular-nums">{String(q.n).padStart(2, '0')}</span>
        <span className="text-[13px] text-mute">
          {TYPE_LABEL[q.type]} · {q.points} 分
        </span>
        {verdict && <StatusChip v={verdict} points={q.points} />}
        <button
          type="button"
          aria-pressed={marked}
          onClick={() => onToggleMark(q.n)}
          title={marked ? '取消标记' : '标记为拿不准，看解析时重点看'}
          className={cn(
            'inline-flex h-7 shrink-0 items-center gap-1 rounded-full border px-2.5 text-[12.5px] font-medium transition-colors',
            marked
              ? 'border-warn bg-warn text-surface'
              : 'border-line text-mute hover:border-warn hover:text-warn',
            !verdict && 'ml-auto',
          )}
        >
          <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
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
      </header>

      <div className="mt-2 text-[16px] leading-[1.75] sm:text-[17px]">
        <Blocks value={q.stem} />
      </div>
      {q.note && <p className="mt-2 text-[14px] leading-[1.7] text-mute">{q.note}</p>}

      {q.type === 'fill' ? (
        <Fill q={q} value={value} verdict={verdict} onAnswer={onAnswer} />
      ) : q.type === 'essay' ? (
        <label className="mt-3 block">
          <span className="sr-only">第 {q.n} 题作答</span>
          <textarea
            className="field"
            rows={7}
            value={value[0] ?? ''}
            readOnly={!!verdict}
            placeholder={verdict ? '（未作答）' : '在这里写下你的回答'}
            onChange={(e) => onAnswer(q.n, [e.target.value])}
          />
        </label>
      ) : (
        <Choice q={q} value={value} verdict={verdict} onAnswer={onAnswer} />
      )}

      {verdict && <Feedback q={q} value={value} verdict={verdict} />}
    </article>
  );
}

export default memo(QuestionCard);
