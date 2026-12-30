import type { ReactNode } from 'react';
import type { AllocField, BlankField, EssayField, Field, FieldResult, GridField, PairsField, PickField, WaveField } from '../types';
import { cn } from '../utils/cn';
import { WaveSvg } from './Viz';

type Val = string | string[] | undefined;

interface Props<F> {
  field: F;
  value: Val;
  onChange: (v: Val) => void;
  locked: boolean;
  res?: FieldResult;
  /** 多栏布局：标签在上、输入框占满栏宽 */
  stack?: boolean;
}

export function Mark({ ok, className }: { ok: boolean; className?: string }) {
  return (
    <span
      role="img"
      aria-label={ok ? '正确' : '错误'}
      className={cn('inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-paper', ok ? 'bg-ok' : 'bg-bad', className)}
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
        <path
          d={ok ? 'M3.5 8.5l3 3 6-7' : 'M4.5 4.5l7 7m0-7l-7 7'}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

const inputBase =
  'h-10 rounded-md border px-2.5 font-mono text-[14.5px] text-ink outline-none transition-colors placeholder:font-sans placeholder:text-ink3/70 focus:border-accent focus:ring-2 focus:ring-accent/20';

const stateCls = (locked: boolean, r?: { filled: boolean; ok: boolean }) =>
  !locked || !r ? 'border-line2 bg-field' : r.ok ? 'border-ok bg-ok-soft/60' : r.filled ? 'border-bad bg-bad-soft/60' : 'border-line2 bg-paper';

const Answer = ({ children }: { children: ReactNode }) => (
  <span className="text-[13px] leading-6 text-ok">
    正确答案：<b className="font-mono font-semibold">{children}</b>
  </span>
);

function Blank({ field: f, value, onChange, locked, res, stack }: Props<BlankField>) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <label className={stack ? 'flex min-w-0 flex-col gap-1' : 'flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5'}>
        {f.label && <span className="text-[14px] leading-6 text-ink2">{f.label}</span>}
        <span className={cn('min-w-0 max-w-full items-center gap-2', stack ? 'flex' : 'inline-flex')}>
          <input
            type="text"
            value={(value as string) ?? ''}
            onChange={(e) => onChange(e.target.value)}
            readOnly={locked}
            autoComplete="off"
            spellCheck={false}
            placeholder={locked ? '未填' : '填写答案'}
            className={cn(inputBase, 'min-w-0', stack ? 'w-full flex-1' : f.wide ? 'w-[13.5rem]' : 'w-[7.5rem]', stateCls(locked, res))}
          />
          {f.unit && <span className="text-[13px] text-ink3">{f.unit}</span>}
          {locked && res && <Mark ok={res.ok} />}
        </span>
      </label>
      {locked && res && !res.ok && <Answer>{f.show ?? f.accept[0]}</Answer>}
    </div>
  );
}

function Pick({ field: f, value, onChange, locked, res }: Props<PickField>) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5" role="radiogroup" aria-label={f.label}>
        <span className="text-[14px] leading-6 text-ink2">{f.label}</span>
        <span className="inline-flex flex-wrap items-center gap-1.5">
          {f.choices.map((c) => {
            const sel = value === c;
            const right = locked && c === f.answer;
            const wrong = locked && sel && c !== f.answer;
            return (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={sel}
                disabled={locked}
                onClick={() => onChange(sel ? '' : c)}
                className={cn(
                  'min-h-9 rounded-md border px-3 py-1 text-[14px] transition-colors',
                  right
                    ? 'border-ok bg-ok-soft font-medium text-ok'
                    : wrong
                      ? 'border-bad bg-bad-soft text-bad line-through'
                      : sel
                        ? 'border-accent bg-accent text-paper'
                        : 'border-line2 bg-field text-ink2 enabled:hover:border-accent enabled:hover:text-accent',
                )}
              >
                {c}
              </button>
            );
          })}
          {locked && res && <Mark ok={res.ok} />}
        </span>
      </div>
    </div>
  );
}

function Essay({ field: f, value, onChange, locked, res }: Props<EssayField>) {
  return (
    <div className="flex flex-col gap-2">
      {f.label && <span className="text-[14px] text-ink2">{f.label}</span>}
      <textarea
        value={(value as string) ?? ''}
        onChange={(e) => onChange(e.target.value)}
        readOnly={locked}
        rows={f.rows ?? 5}
        placeholder={locked ? '（未作答）' : (f.placeholder ?? '在这里写下你的答案…')}
        className={cn(
          'w-full resize-y rounded-md border px-3 py-2 text-[14.5px] leading-7 text-ink outline-none placeholder:text-ink3/70 focus:border-accent focus:ring-2 focus:ring-accent/20',
          locked ? 'border-line bg-paper/60' : 'border-line2 bg-field',
        )}
      />
      {locked && res && (
        <div className="rounded-lg border border-line bg-field px-3.5 py-2.5">
          <div className="mb-1.5 text-[12.5px] text-ink3">要点对照（按关键词粗略匹配，仅供自查，请以下方参考答案为准）</div>
          <ul className="space-y-1">
            {f.points.map((p, i) => {
              const hit = res.hits?.[i];
              return (
                <li key={i} className="flex items-start gap-2 text-[14px] leading-6">
                  <span
                    className={cn(
                      'mt-0.5 shrink-0 rounded px-1.5 text-[12px] font-medium leading-5',
                      hit ? 'bg-ok-soft text-ok' : 'bg-warn-soft text-warn',
                    )}
                  >
                    {hit ? '已提到' : '未提到'}
                  </span>
                  <span className="text-ink2">{p.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function Wave({ field: f, value, onChange, locked, res }: Props<WaveField>) {
  const v = ((value as string) || '').padEnd(f.bits.length, '?');
  const toggle = (i: number) => {
    const c = v[i];
    const next = f.mode === 'nrz' ? (c === 'H' ? 'L' : 'H') : c === 'U' ? 'D' : 'U';
    onChange(v.slice(0, i) + next + v.slice(i + 1));
  };
  const marks = locked && res && !res.ok ? v.split('').map((c, i) => c === f.answer[i]) : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2 text-[14px] text-ink2">
        {f.label}
        {locked && res && <Mark ok={res.ok} />}
      </div>
      <div className="rounded-lg border border-line bg-field px-2 py-2">
        <WaveSvg bits={f.bits} value={v} mode={f.mode} onToggle={locked ? undefined : toggle} marks={marks} label={f.label} />
      </div>
      {!locked && <div className="text-[12.5px] text-ink3">第一行数字是要编码的比特；点击下面对应的格子画出该位的波形，再点一次切换。</div>}
      {locked && res?.note && <div className="text-[13px] text-ok">{res.note}</div>}
      {locked && res && !res.ok && (
        <div className="mt-1">
          <div className="mb-1 text-[13px] text-ok">正确波形：</div>
          <div className="rounded-lg border border-ok/40 bg-ok-soft/40 px-2 py-2">
            <WaveSvg bits={f.bits} value={f.answer} mode={f.mode} />
          </div>
        </div>
      )}
    </div>
  );
}

function Chips({ title, items, tone }: { title: string; items: string[]; tone: 'ok' | 'bad' | 'warn' }) {
  if (!items.length) return null;
  const cls = { ok: 'bg-ok-soft text-ok', bad: 'bg-bad-soft text-bad', warn: 'bg-warn-soft text-warn' }[tone];
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
      <span className="text-ink3">{title}</span>
      {items.map((x) => (
        <span key={x} className={cn('rounded px-2 py-0.5 font-mono', cls)}>
          {x}
        </span>
      ))}
    </div>
  );
}

function Pairs({ field: f, value, onChange, locked, res }: Props<PairsField>) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2 text-[14px] font-medium text-ink">
        {f.label}
        {locked && res && <Mark ok={res.ok} />}
      </div>
      <textarea
        value={(value as string) ?? ''}
        onChange={(e) => onChange(e.target.value)}
        readOnly={locked}
        rows={5}
        spellCheck={false}
        placeholder={locked ? '（未作答）' : (f.placeholder ?? '每行一条：主机 接口号')}
        className={cn(
          'w-full max-w-xs resize-y rounded-md border px-3 py-2 font-mono text-[14.5px] leading-7 text-ink outline-none placeholder:font-sans placeholder:text-ink3/70 focus:border-accent focus:ring-2 focus:ring-accent/20',
          stateCls(locked, res),
        )}
      />
      {locked && res && (
        <div className="space-y-1.5">
          <Chips title="填对的表项" items={res.right ?? []} tone="ok" />
          <Chips title="多填 / 填错" items={res.extra ?? []} tone="bad" />
          <Chips title="遗漏的表项" items={res.missing ?? []} tone="warn" />
        </div>
      )}
    </div>
  );
}

function Alloc({ field: f, value, onChange, locked, res }: Props<AllocField>) {
  const arr = (value as string[]) ?? [];
  const set = (i: number, s: string) => {
    const next = f.items.map((_, j) => arr[j] ?? '');
    next[i] = s;
    onChange(next);
  };
  return (
    <div className="flex flex-col gap-2">
      <div className="text-[14px] text-ink2">
        {f.label}（总地址块 <span className="font-mono text-ink">{f.parent}</span>）
      </div>
      <ul className="space-y-2">
        {f.items.map((it, i) => {
          const c = res?.cells?.[i];
          return (
            <li key={it.name} className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-3">
              <label className="flex items-center gap-2">
                <span className="w-14 shrink-0 font-mono text-[14px] font-semibold text-ink">{it.name}</span>
                <input
                  type="text"
                  value={arr[i] ?? ''}
                  onChange={(e) => set(i, e.target.value)}
                  readOnly={locked}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={locked ? '未填' : 'a.b.c.d/n'}
                  className={cn(inputBase, 'w-[12.5rem] max-w-full', stateCls(locked, c))}
                />
                {locked && c && <Mark ok={c.ok} />}
              </label>
              <div className="pl-16 text-[13px] leading-5 sm:pl-0 sm:pt-2.5">
                {locked && c ? (
                  <span className={c.ok ? 'text-ok' : 'text-bad'}>
                    {c.msg}
                    {!c.ok && <span className="text-ink3">　参考：<span className="font-mono text-ok">{f.sample[i]}</span></span>}
                  </span>
                ) : (
                  <span className="text-ink3">
                    至少 {it.need} 个地址{it.note ? `（${it.note}）` : ''}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Grid({ field: f, value, onChange, locked, res }: Props<GridField>) {
  const arr = (value as string[]) ?? [];
  const set = (i: number, s: string) => {
    const next = f.cols.map((_, j) => arr[j] ?? '');
    next[i] = s;
    onChange(next);
  };
  return (
    <div className="flex flex-col gap-2">
      <div className="text-[14px] text-ink2">{f.label}</div>
      <div className="overflow-x-auto thin-scroll pb-1">
        <div className="flex w-max gap-1.5">
          {f.cols.map((c, i) => {
            const r = res?.cells?.[i];
            return (
              <label key={c} className="flex w-11 flex-col items-center gap-1">
                <span className="font-mono text-[11.5px] text-ink3">{c}</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={arr[i] ?? ''}
                  onChange={(e) => set(i, e.target.value)}
                  readOnly={locked}
                  autoComplete="off"
                  aria-label={`第 ${c} 轮`}
                  className={cn(inputBase, 'w-11 px-0 text-center', stateCls(locked, r))}
                />
                {locked && r && (
                  <span className={cn('h-5 font-mono text-[12.5px] font-semibold', r.ok ? 'text-ok' : 'text-bad')}>
                    {r.ok ? '✓' : f.answer[i]}
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </div>
      {locked && res && !res.ok && <div className="text-[13px] text-ink3">格子下方的红色数字是该轮次的正确值。</div>}
    </div>
  );
}

export function FieldView(p: Props<Field>) {
  const f = p.field;
  switch (f.t) {
    case 'blank':
      return <Blank {...p} field={f} />;
    case 'pick':
      return <Pick {...p} field={f} />;
    case 'essay':
      return <Essay {...p} field={f} />;
    case 'wave':
      return <Wave {...p} field={f} />;
    case 'pairs':
      return <Pairs {...p} field={f} />;
    case 'alloc':
      return <Alloc {...p} field={f} />;
    case 'grid':
      return <Grid {...p} field={f} />;
  }
}
