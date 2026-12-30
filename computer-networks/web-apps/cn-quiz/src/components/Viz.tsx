import type { KeyboardEvent } from 'react';

/* ───────────── 波形：NRZ / 曼彻斯特 ───────────── */

const HALF: Record<string, [number, number] | null> = {
  H: [1, 1],
  L: [0, 0],
  U: [0, 1],
  D: [1, 0],
  '?': null,
};

export function WaveSvg({
  bits,
  value,
  mode,
  onToggle,
  marks,
  label,
}: {
  bits: string;
  value: string;
  mode: 'nrz' | 'man';
  onToggle?: (i: number) => void;
  marks?: boolean[];
  label?: string;
}) {
  const n = bits.length;
  const bw = 44;
  const padL = 8;
  const W = padL * 2 + n * bw;
  const yHi = 30;
  const yLo = 62;
  const H = 76;
  const y = (lv: number) => (lv ? yHi : yLo);

  // 逐半位生成折线
  const segs: string[] = [];
  let prev: number | null = null;
  for (let i = 0; i < n; i++) {
    const hv = HALF[value[i] ?? '?'];
    const x0 = padL + i * bw;
    if (!hv) {
      prev = null;
      continue;
    }
    hv.forEach((lv, h) => {
      const xs = x0 + (h * bw) / 2;
      const xe = xs + bw / 2;
      if (prev === null) segs.push(`M${xs} ${y(lv)}`);
      else if (prev !== lv) segs.push(`L${xs} ${y(lv)}`);
      segs.push(`L${xe} ${y(lv)}`);
      prev = lv;
    });
  }

  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle?.(i);
    }
  };
  const cellName = (c: string) =>
    ({ H: '高电平', L: '低电平', U: '低→高', D: '高→低', '?': '未设置' })[c] ?? '未设置';

  return (
    <div className="overflow-x-auto thin-scroll">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block w-full min-w-[300px] max-w-[460px]"
        role={onToggle ? 'group' : 'img'}
        aria-label={label ?? (mode === 'nrz' ? 'NRZ 波形' : '曼彻斯特波形')}
      >
        {Array.from({ length: n }, (_, i) => {
          const x0 = padL + i * bw;
          const c = value[i] ?? '?';
          const bad = marks && marks[i] === false;
          return (
            <g key={i}>
              {onToggle ? (
                <rect
                  x={x0 + 1}
                  y={18}
                  width={bw - 2}
                  height={H - 20}
                  rx={4}
                  tabIndex={0}
                  role="button"
                  aria-label={`第 ${i + 1} 位（比特 ${bits[i]}）：${cellName(c)}，点击切换`}
                  onClick={() => onToggle(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="cursor-pointer fill-accent-soft/60 hover:fill-accent-soft"
                />
              ) : bad ? (
                <rect x={x0 + 1} y={18} width={bw - 2} height={H - 20} rx={4} className="fill-bad-soft" />
              ) : null}
              <text x={x0 + bw / 2} y={12} textAnchor="middle" className="fill-ink font-mono text-[12px] font-semibold">
                {bits[i]}
              </text>
              {c === '?' && (
                <text x={x0 + bw / 2} y={51} textAnchor="middle" className="pointer-events-none fill-ink3 text-[13px]">
                  ?
                </text>
              )}
            </g>
          );
        })}
        {Array.from({ length: n + 1 }, (_, i) => (
          <line
            key={i}
            x1={padL + i * bw}
            x2={padL + i * bw}
            y1={16}
            y2={H - 2}
            className="stroke-line2"
            strokeDasharray="3 3"
            strokeWidth={1}
          />
        ))}
        <path d={segs.join(' ')} fill="none" className="pointer-events-none stroke-ink" strokeWidth={2.2} strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export const nrzOf = (bits: string) => bits.replace(/[01]/g, (b) => (b === '1' ? 'H' : 'L'));
export const manOf = (bits: string) => bits.replace(/[01]/g, (b) => (b === '0' ? 'U' : 'D'));

export function WaveDiagram({ bits }: { bits: string }) {
  return (
    <figure className="my-3 rounded-lg border border-line bg-card px-3 py-3">
      <div className="mb-1 text-[12px] font-medium text-ink3">NRZ（高电平 = 1，低电平 = 0）</div>
      <WaveSvg bits={bits} value={nrzOf(bits)} mode="nrz" />
      <div className="mb-1 mt-3 text-[12px] font-medium text-ink3">曼彻斯特（位中间：低→高 = 0，高→低 = 1）</div>
      <WaveSvg bits={bits} value={manOf(bits)} mode="man" />
    </figure>
  );
}

/* ───────────── TCP 发送窗口（教材第 7 章第 15 题） ───────────── */

const WIN_STEPS: { label: string; a: number; s: number; e: number }[] = [
  { label: '初始', a: 0, s: 0, e: 2048 },
  { label: '（1）', a: 0, s: 1024, e: 2048 },
  { label: '（2）', a: 0, s: 2048, e: 2048 },
  { label: '（3）', a: 1001, s: 2048, e: 3049 },
  { label: '（4）', a: 1001, s: 2898, e: 3049 },
  { label: '（5）', a: 1001, s: 2898, e: 3049 },
  { label: '（6）', a: 2048, s: 2898, e: 4096 },
  { label: '（7）', a: 2048, s: 3072, e: 4096 },
  { label: '（8）', a: 3072, s: 3072, e: 5120 },
];

export function TcpWindowDiagram() {
  const MAX = 5120;
  const pct = (v: number) => `${(v / MAX) * 100}%`;
  const ticks = [0, 1024, 2048, 3072, 4096, 5120];
  return (
    <figure className="my-3 rounded-lg border border-line bg-card p-3">
      <div className="overflow-x-auto thin-scroll">
        <div className="min-w-[520px]">
          {WIN_STEPS.map((st, i) => (
            <div key={i} className="flex items-center gap-2 py-[3px]">
              <div className="w-10 shrink-0 text-right text-[12px] text-ink2">{st.label}</div>
              <div className="relative h-5 flex-1 rounded-sm bg-paper">
                <div className="absolute inset-y-0 left-0 bg-line2" style={{ width: pct(st.a) }} />
                <div className="absolute inset-y-0 bg-[#e3a23a]" style={{ left: pct(st.a), width: pct(st.s - st.a) }} />
                <div className="absolute inset-y-0 bg-[#5bb48a]" style={{ left: pct(st.s), width: pct(st.e - st.s) }} />
                <div
                  className="absolute -inset-y-[2px] rounded-sm border-2 border-ink"
                  style={{ left: pct(st.a), width: pct(st.e - st.a) }}
                />
                <div className="absolute -inset-y-1 border-l border-dashed border-bad" style={{ left: pct(3072) }} />
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2 pt-1">
            <div className="w-10 shrink-0" />
            <div className="relative h-4 flex-1 font-mono text-[10px] text-ink3">
              {ticks.map((t, i) => (
                <span
                  key={t}
                  className="absolute"
                  style={i === 0 ? { left: 0 } : i === ticks.length - 1 ? { right: 0 } : { left: pct(t), transform: 'translateX(-50%)' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-ink2">
        <span className="inline-flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-line2" />已确认</span>
        <span className="inline-flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-[#e3a23a]" />已发送未确认</span>
        <span className="inline-flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-[#5bb48a]" />可用窗口</span>
        <span className="inline-flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm border-2 border-ink" />发送窗口（2048 B）</span>
        <span className="inline-flex items-center gap-1.5"><i className="h-3 border-l border-dashed border-bad" />数据末尾（3072）</span>
      </figcaption>
    </figure>
  );
}

/* ───────────── 拥塞窗口曲线 ───────────── */

export function CwndChart({ values }: { values: number[] }) {
  const n = values.length;
  const step = 38;
  const padL = 30;
  const padB = 24;
  const padT = 18;
  const W = padL + n * step + 8;
  const H = 150;
  const max = Math.max(...values) + 1;
  const x = (i: number) => padL + i * step + step / 2;
  const y = (v: number) => padT + (1 - v / max) * (H - padT - padB);
  const path = values.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');
  return (
    <figure className="my-3 rounded-lg border border-line bg-card p-3">
      <div className="overflow-x-auto thin-scroll">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: W, maxWidth: 'none' }} className="block" role="img" aria-label="拥塞窗口随传输轮次变化的曲线">
          <line x1={padL} x2={W - 4} y1={H - padB} y2={H - padB} className="stroke-line2" />
          <line x1={padL} x2={padL} y1={padT - 6} y2={H - padB} className="stroke-line2" />
          <text x={4} y={padT - 6} className="fill-ink3 text-[10px]">cwnd</text>
          <path d={path} fill="none" className="stroke-accent" strokeWidth={2} strokeLinejoin="round" />
          {values.map((v, i) => (
            <g key={i}>
              <circle cx={x(i)} cy={y(v)} r={3.5} className="fill-accent" />
              <text x={x(i)} y={y(v) - 8} textAnchor="middle" className="fill-ink font-mono text-[11px] font-semibold">
                {v}
              </text>
              <text x={x(i)} y={H - 8} textAnchor="middle" className="fill-ink3 font-mono text-[10px]">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mt-1 text-[12px] text-ink3">横轴：传输轮次；纵轴：拥塞窗口 cwnd（单位：报文段 / MSS）</figcaption>
    </figure>
  );
}
