import type { ReactNode } from "react";

export type Tone = "c" | "n" | "o" | "s" | "r" | "x";
const FILL: Record<Tone, string> = {
  c: "color-mix(in srgb, var(--c) 20%, var(--bg))",
  n: "var(--raise)",
  o: "var(--bg)",
  s: "var(--c)",
  r: "color-mix(in srgb, var(--no) 22%, var(--bg))",
  x: "none",
};
const STROKE: Record<Tone, string> = { c: "var(--c)", n: "var(--line)", o: "var(--mut)", s: "var(--c)", r: "var(--no)", x: "none" };

/** 画布。窄屏时保持最小宽度并允许横向滚动，避免文字缩到看不清 */
export function Svg({ w = 760, h, min = 600, label, children }: { w?: number; h: number; min?: number; label: string; children: ReactNode }) {
  return (
    <div className="scroll-x" tabIndex={0} role="group" aria-label={`${label}（可横向滚动）`}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontSize={13} fill="var(--tx)" className="block w-full" style={{ minWidth: Math.min(min, w), maxWidth: w }}>
        {children}
      </svg>
    </div>
  );
}

/** 支持 _{下标} */
const run = (s: string) => {
  const p = s.split(/_\{([^}]+)\}/);
  return p.length === 1 ? s : p.map((t, i) => (i % 2 ? <tspan key={i} dy={3.5} fontSize="0.75em">{t}</tspan> : t && <tspan key={i} dy={i ? -3.5 : 0}>{t}</tspan>));
};
/** 估算文字宽度，全角按 1em，半角按 0.56em */
const tw = (s: string, fs: number) => [...s].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e7f ? 1 : 0.56), 0) * fs;

interface TProps { x: number; y: number; t: string; a?: "start" | "middle" | "end"; c?: string; fs?: number; b?: boolean; halo?: boolean; mono?: boolean }
/** 文本，\n 换行，y 为整段的垂直中心 */
export function T({ x, y, t, a = "middle", c, fs = 13, b, halo, mono }: TProps) {
  const ls = t.split("\n");
  const lh = fs * 1.4;
  const y0 = y - ((ls.length - 1) * lh) / 2;
  return (
    <text x={x} y={y0} textAnchor={a} dominantBaseline="central" fontSize={fs} fontWeight={b ? 600 : undefined} fontFamily={mono ? "var(--font-mono)" : undefined} style={{ fill: c, ...(halo ? { paintOrder: "stroke", stroke: "var(--bg)", strokeWidth: 5, strokeLinejoin: "round" } : null) }}>
      {ls.length === 1 ? run(t) : ls.map((l, i) => (
        <tspan key={i} x={x} y={y0 + i * lh}>{l}</tspan>
      ))}
    </text>
  );
}

interface BProps { x: number; y: number; w: number; h: number; t?: string; tone?: Tone; fs?: number; r?: number; b?: boolean; mono?: boolean; dash?: boolean }
/** 方框 */
export function B({ x, y, w, h, t, tone = "n", fs = 13, r = 4, b, mono, dash }: BProps) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} style={{ fill: FILL[tone], stroke: STROKE[tone] }} strokeDasharray={dash ? "4 4" : undefined} />
      {t && <T x={x + w / 2} y={y + h / 2} t={t} fs={fs} b={b} mono={mono} c={tone === "s" ? "var(--bg)" : tone === "c" || tone === "r" ? "var(--hi)" : undefined} />}
    </g>
  );
}

interface AProps { x1: number; y1: number; x2: number; y2: number; t?: string; c?: string; dash?: boolean; both?: boolean; none?: boolean; dy?: number; dx?: number; ta?: "start" | "middle" | "end"; w?: number; fs?: number }
/** 箭头线 */
export function A({ x1, y1, x2, y2, t, c = "var(--mut)", dash, both, none, dy = -12, dx = 0, ta = "middle", w = 1.4, fs = 12.5 }: AProps) {
  const g = Math.atan2(y2 - y1, x2 - x1);
  const head = (x: number, y: number, a: number) => {
    const s = 8;
    const q = (o: number) => `${(x - s * Math.cos(a + o)).toFixed(1)},${(y - s * Math.sin(a + o)).toFixed(1)}`;
    return <polygon points={`${x},${y} ${q(0.42)} ${q(-0.42)}`} style={{ fill: c }} />;
  };
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: c }} strokeWidth={w} strokeDasharray={dash ? "5 4" : undefined} />
      {!none && head(x2, y2, g)}
      {both && head(x1, y1, g + Math.PI)}
      {t && <T x={(x1 + x2) / 2 + dx} y={(y1 + y2) / 2 + dy} t={t} a={ta} fs={fs} halo />}
    </g>
  );
}

export const L = ({ x1, y1, x2, y2, c = "var(--line)", dash, w = 1 }: { x1: number; y1: number; x2: number; y2: number; c?: string; dash?: boolean; w?: number }) => (
  <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: c }} strokeWidth={w} strokeDasharray={dash ? "4 4" : undefined} />
);

/** 尺寸标注 |←→| */
export const Dim = ({ x1, x2, y, t, c = "var(--mut)" }: { x1: number; x2: number; y: number; t: string; c?: string }) => {
  const m = (x1 + x2) / 2;
  const g = tw(t, 12) / 2 + 5;
  return (
    <g>
      <A x1={m - g} y1={y} x2={x1} y2={y} c={c} w={1} />
      <A x1={m + g} y1={y} x2={x2} y2={y} c={c} w={1} />
      <T x={m} y={y} t={t} fs={12} c={c} />
    </g>
  );
};
/** 叉号，表示丢失 */
export const X = ({ x, y, s = 5.5, c = "var(--no)" }: { x: number; y: number; s?: number; c?: string }) => (
  <path d={`M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}`} fill="none" style={{ stroke: c }} strokeWidth={2.4} strokeLinecap="round" />
);

export interface Msg { f: number; t: number; m: string; s?: string; lost?: boolean; dash?: boolean; red?: boolean; gap?: number }
export interface Side { at: number; i: number; t: string; side?: "l" | "r"; c?: string; o?: number }
/**
 * 时序图：who 参与者，msgs 自上而下的消息，side 为某行旁的状态/说明
 */
export function Seq({ who, msgs, side = [], w = 760, pad = 150, row = 46, slope = 16, label }: { who: string[]; msgs: Msg[]; side?: Side[]; w?: number; pad?: number; row?: number; slope?: number; label: string }) {
  const xs = who.map((_, i) => pad + (i * (w - 2 * pad)) / Math.max(1, who.length - 1));
  const ys: number[] = [];
  let y = 62;
  for (const m of msgs) {
    y += m.gap ?? 0;
    ys.push(y);
    y += m.s ? row + 14 : row;
  }
  const hgt = y + 12;
  return (
    <Svg w={w} h={hgt} label={label}>
      {who.map((n, i) => (
        <g key={i}>
          <L x1={xs[i]} y1={36} x2={xs[i]} y2={hgt - 4} c="var(--line)" w={1.5} />
          <T x={xs[i]} y={16} t={n} b c="var(--hi)" />
        </g>
      ))}
      {msgs.map((m, i) => {
        const [a, b] = [xs[m.f], xs[m.t]];
        const y1 = ys[i];
        const k = m.lost ? 0.58 : 1;
        const [ex, ey] = [a + (b - a) * k, y1 + slope * k];
        const col = m.lost || m.red ? "var(--no)" : m.dash ? "var(--mut)" : "var(--c)";
        return (
          <g key={i}>
            <A x1={a} y1={y1} x2={ex} y2={ey} c={col} dash={m.dash} none={m.lost} w={1.6} />
            {m.lost && <X x={ex} y={ey} />}
            <T x={(a + b) / 2} y={y1 - 9} t={m.m} halo fs={13} c="var(--hi)" />
            {m.s && <T x={(a + b) / 2} y={y1 + slope + 8} t={m.s} halo fs={12} c="var(--mut)" />}
          </g>
        );
      })}
      {side.map((s, i) => {
        const l = (s.side ?? (s.at === 0 ? "l" : "r")) === "l";
        return <T key={i} x={xs[s.at] + (l ? -12 : 12)} y={(ys[s.i] ?? y) + (s.o ?? 0)} t={s.t} a={l ? "end" : "start"} fs={12.5} c={s.c ?? "var(--tx)"} />;
      })}
    </Svg>
  );
}

/** 折线图：数据点用真实坐标，自动映射 */
export function Plot({ w = 760, h = 260, x, y, xl, yl, xt, yt, lines, label, extra }: {
  w?: number; h?: number; x: [number, number]; y: [number, number]; xl: string; yl: string; xt: number[]; yt: number[];
  lines: { p: [number, number][]; c?: string; dash?: boolean; t?: string; at?: number; dy?: number; dx?: number; ta?: "start" | "middle" | "end"; dots?: boolean }[];
  label: string; extra?: (sx: (v: number) => number, sy: (v: number) => number) => ReactNode;
}) {
  const [l, r, t, b] = [54, 20, 26, 40];
  const sx = (v: number) => l + ((v - x[0]) / (x[1] - x[0])) * (w - l - r);
  const sy = (v: number) => h - b - ((v - y[0]) / (y[1] - y[0])) * (h - t - b);
  return (
    <Svg w={w} h={h} label={label}>
      {yt.map((v) => (
        <g key={v}>
          <L x1={l} y1={sy(v)} x2={w - r} y2={sy(v)} />
          <T x={l - 8} y={sy(v)} t={String(v)} a="end" fs={12} c="var(--mut)" />
        </g>
      ))}
      {xt.map((v) => <T key={v} x={sx(v)} y={h - b + 14} t={String(v)} fs={12} c="var(--mut)" />)}
      <T x={w - r} y={h - 8} t={xl} a="end" fs={12} c="var(--mut)" />
      <T x={l - 40} y={10} t={yl} a="start" fs={12} c="var(--mut)" />
      {lines.map((s, i) => {
        const at = s.p[s.at ?? s.p.length - 1];
        const c = s.c ?? "var(--c)";
        return (
          <g key={i}>
            <polyline points={s.p.map(([a, c2]) => `${sx(a).toFixed(1)},${sy(c2).toFixed(1)}`).join(" ")} fill="none" style={{ stroke: c }} strokeWidth={2} strokeLinejoin="round" strokeDasharray={s.dash ? "6 5" : undefined} />
            {s.dots && s.p.map(([a, c2], j) => <circle key={j} cx={sx(a)} cy={sy(c2)} r={3} style={{ fill: c }} />)}
            {s.t && <T x={sx(at[0]) + (s.dx ?? 0)} y={sy(at[1]) + (s.dy ?? -12)} t={s.t} a={s.ta ?? "end"} fs={12.5} c={c} halo />}
          </g>
        );
      })}
      {extra?.(sx, sy)}
    </Svg>
  );
}
