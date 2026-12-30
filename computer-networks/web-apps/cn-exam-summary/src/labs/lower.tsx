import { useState } from "react";
import { L, Svg, T } from "../ui/svg";
import { crc, encap, fmtInt, fmtRate, fmtTime, pct } from "./calc";
import { Inputs, Lab, Num, Out, Pick } from "./kit";

/* ───────── 封装效率（首页） ───────── */
const HDR = [
  { k: "以太网", c: "var(--w3)" },
  { k: "IP", c: "var(--w4)" },
  { k: "TCP", c: "var(--w5)" },
  { k: "数据", c: "var(--w6)" },
];

export function EncapLab() {
  const [n, setN] = useState(120);
  const e = encap(n);
  type Seg = { b: number; t: string; c: string; soft?: boolean };
  const data: Seg = { b: n, t: "数据", c: HDR[3].c, soft: true };
  const tcp: Seg = { b: 20, t: "TCP 首部", c: HDR[2].c };
  const ip: Seg = { b: 20, t: "IP 首部", c: HDR[1].c };
  const pad: Seg = { b: e.pad, t: "填充", c: "var(--mut)", soft: true };
  const mac: Seg = { b: 14, t: "帧首部", c: HDR[0].c };
  const fcs: Seg = { b: 4, t: "FCS", c: HDR[0].c };
  const pre: Seg = { b: 8, t: "前导", c: "var(--w2)" };
  const ifg: Seg = { b: 12, t: "帧间隙", c: "var(--w2)", soft: true };
  const rows: { ch: number; l: string; pdu: string; b: number; lead: number; s: Seg[] }[] = [
    { ch: 6, l: "应用层", pdu: "报文", b: n, lead: 62, s: [data] },
    { ch: 5, l: "运输层", pdu: "报文段", b: e.seg, lead: 42, s: [tcp, data] },
    { ch: 4, l: "网络层", pdu: "数据报", b: e.pkt, lead: 22, s: [ip, tcp, data] },
    { ch: 3, l: "链路层", pdu: "帧", b: e.frame, lead: 8, s: [mac, ip, tcp, data, pad, fcs] },
    { ch: 2, l: "物理层", pdu: "比特流", b: e.wire, lead: 0, s: [pre, mac, ip, tcp, data, pad, fcs, ifg] },
  ];
  return (
    <div>
      <div className="space-y-1.5">
        {rows.map((r) => (
          <a key={r.ch} href={`#/ch${r.ch}`} className="group grid grid-cols-[52px_minmax(0,1fr)_84px] items-center gap-x-3 rounded-md py-1 sm:grid-cols-[72px_minmax(0,1fr)_128px]" style={{ ["--c" as string]: `var(--w${r.ch})` }}>
            <span className="text-[14px] font-semibold text-c underline-offset-4 group-hover:underline sm:text-[15px]">{r.l}</span>
            <span className="relative block h-9" aria-hidden="true">
              <span className="absolute inset-y-0 flex" style={{ left: `${(r.lead / e.wire) * 100}%`, width: `${(r.s.reduce((a, s) => a + s.b, 0) / e.wire) * 100}%` }}>
                {r.s.filter((s) => s.b > 0).map((s, i) => {
                  const f = s.b / e.wire;
                  return (
                    <span key={i} className="flex h-full items-center justify-center overflow-hidden whitespace-nowrap border-r border-bg text-[12.5px]" style={{ flex: `${s.b} 0 0`, background: s.soft ? `color-mix(in srgb, ${s.c} 26%, var(--bg))` : s.c, color: s.soft ? "var(--hi)" : "var(--bg)" }}>
                      {f > 0.066 && <span className="hidden sm:inline">{s.t}</span>}
                    </span>
                  );
                })}
              </span>
            </span>
            <span className="text-right text-[13px] leading-tight text-mut sm:text-[14px]">
              {r.pdu} <span className="font-mono text-tx">{r.b}</span> B
            </span>
          </a>
        ))}
      </div>
      <div className="mt-6 grid items-center gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto]">
        <label className="flex items-center gap-4 text-[14px] text-mut">
          <span className="shrink-0">应用数据 <span className="inline-block w-[4ch] text-right font-mono text-hi">{n}</span> B</span>
          <input type="range" min={1} max={1460} value={n} onChange={(ev) => setN(+ev.target.value)} className="w-full" />
        </label>
        <p className="text-[14px] text-mut" aria-live="polite">
          线路效率 = {n} / {e.wire} = <strong className="font-mono">{pct(n / e.wire)}</strong>
        </p>
      </div>
    </div>
  );
}

/* ───────── 时延 ───────── */
export function DelayLab() {
  const [len, setLen] = useState(1500);
  const [rate, setRate] = useState(100);
  const [km, setKm] = useState(1000);
  const [v, setV] = useState<"2" | "3">("2");
  const tx = (len * 8) / (rate * 1e6);
  const pr = (km * 1e3) / (+v * 1e8);
  const sum = tx + pr || 1;
  const bdp = pr * rate * 1e6;
  const say = tx > pr * 5 ? "发送时延占主导，提高带宽能明显缩短总时延。" : pr > tx * 5 ? "传播时延占主导，再提高带宽几乎没有帮助，只能缩短距离（如 CDN）。" : "两者同量级，提高带宽和缩短距离都有效。";
  return (
    <Lab t="发送时延与传播时延" hint="改动任一参数，看总时延由谁决定。">
      <Inputs>
        <Num l="数据长度（字节）" v={len} set={setLen} min={1} />
        <Num l="发送速率（Mb/s）" v={rate} set={setRate} min={0.001} />
        <Num l="链路长度（km）" v={km} set={setKm} />
        <Pick l="传输媒体" v={v} set={setV} o={[["2", "光纤/铜缆 2×10⁸ m/s"], ["3", "自由空间 3×10⁸ m/s"]]} />
      </Inputs>
      <div>
        <div className="flex h-7 overflow-hidden rounded" aria-hidden="true">
          <div style={{ width: `${(tx / sum) * 100}%`, background: "var(--c)" }} />
          <div className="flex-1" style={{ background: "color-mix(in srgb, var(--c) 28%, var(--bg))" }} />
        </div>
        <p className="mt-2 text-[14.5px]">发送占 {pct(tx / sum)}，传播占 {pct(pr / sum)}。{say}</p>
      </div>
      <Out o={[["发送时延", fmtTime(tx)], ["传播时延", fmtTime(pr)], ["两者之和", fmtTime(tx + pr)], ["时延带宽积", `${fmtInt(bdp)} bit`]]} />
    </Lab>
  );
}

/* ───────── 编码波形 ───────── */
export function WaveLab() {
  const [s, setS] = useState("10011010");
  const [conv, setConv] = useState<"x" | "i">("x");
  const bits = [...s].map(Number);
  const w = 620 / Math.max(bits.length, 1);
  const X0 = 124;
  const nrz = bits.flatMap((b) => [b, b]);
  const rz = bits.flatMap((b) => [b ? 1 : -1, 0]);
  const man = bits.flatMap((b) => ((b === 1) === (conv === "x") ? [1, 0] : [0, 1]));
  let lv = 1;
  const dif = bits.flatMap((b) => {
    if (b === 0) lv = 1 - lv;
    const a = lv;
    lv = 1 - lv;
    return [a, lv];
  });
  const path = (h: number[], y: number, mid = false) => {
    const yy = (q: number) => (mid ? y + 16 - q * 16 : y + 32 - q * 32);
    let d = "";
    h.forEach((q, i) => {
      const x = X0 + (i * w) / 2;
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${yy(q)}L${(x + w / 2).toFixed(1)} ${yy(q)}`;
    });
    return d;
  };
  const rows: [string, string][] = [["不归零 NRZ", path(nrz, 44)], ["归零 RZ", path(rz, 104, true)], ["曼彻斯特", path(man, 164)], ["差分曼彻斯特", path(dif, 224)]];
  return (
    <Lab t="四种编码的波形" hint="输入 1 到 12 位比特串。虚线是码元边界，点线是码元中心。">
      <Inputs>
        <label className="field">
          比特串
          <input value={s} inputMode="numeric" maxLength={12} onChange={(e) => setS(e.target.value.replace(/[^01]/g, ""))} />
        </label>
        <Pick l="曼彻斯特约定" v={conv} set={setConv} o={[["x", "1 为高→低（谢希仁教材）"], ["i", "1 为低→高（IEEE 802.3）"]]} />
      </Inputs>
      <Svg h={272} label={`比特串 ${s} 的四种编码波形`}>
        {bits.map((b, i) => <T key={i} x={X0 + (i + 0.5) * w} y={16} t={String(b)} fs={15} b c="var(--hi)" mono />)}
        {Array.from({ length: bits.length + 1 }, (_, i) => <L key={i} x1={X0 + i * w} y1={30} x2={X0 + i * w} y2={266} dash />)}
        {bits.map((_, i) => <line key={i} x1={X0 + (i + 0.5) * w} y1={30} x2={X0 + (i + 0.5) * w} y2={266} style={{ stroke: "var(--line)" }} strokeDasharray="1 5" />)}
        {rows.map(([t, d], i) => (
          <g key={t}>
            <T x={0} y={60 + i * 60} t={t} a="start" />
            <path d={d} fill="none" style={{ stroke: "var(--c)" }} strokeWidth={2} strokeLinejoin="miter" />
          </g>
        ))}
      </Svg>
    </Lab>
  );
}

/* ───────── 信道容量 ───────── */
export function CapacityLab() {
  const [w, setW] = useState(3);
  const [db, setDb] = useState(30);
  const [v, setV] = useState(16);
  const sn = 10 ** (db / 10);
  const ny = 2 * w * 1e3 * Math.log2(v);
  const sh = w * 1e3 * Math.log2(1 + sn);
  return (
    <Lab t="奈氏准则与香农公式" hint="实际上限取两者中较小的一个。">
      <Inputs>
        <Num l="带宽 W（kHz）" v={w} set={setW} min={0.001} />
        <Num l="信噪比（dB）" v={db} set={setDb} min={-20} max={100} />
        <Num l="码元状态数 V" v={v} set={setV} min={2} max={65536} step={1} />
      </Inputs>
      <Out o={[["S/N 真值", String(+sn.toFixed(3))], ["奈氏 2W·log₂V", fmtRate(ny)], ["香农 W·log₂(1+S/N)", fmtRate(sh)], ["可达上限", fmtRate(Math.min(ny, sh))]]} />
      <p className="text-[14.5px]">{ny <= sh ? `当前受码元状态数限制。V 增大到约 ${Math.floor(Math.sqrt(1 + sn))} 时会碰到香农极限。` : "当前受噪声限制。继续增加状态数没有用，只能提高带宽或信噪比。"}</p>
    </Lab>
  );
}

/* ───────── CRC ───────── */
export function CrcLab() {
  const [m, setM] = useState("101001");
  const [g, setG] = useState("1101");
  const ok = m.length > 0 && g.length > 1 && g[0] === "1" && g.at(-1) === "1";
  const r = ok ? crc(m, g) : null;
  const pad = " ".repeat(g.length + 2);
  const lines: { t: string; hi?: boolean }[] = [];
  if (r) {
    lines.push({ t: `${pad}${" ".repeat(0)}${r.quotient.padStart(m.length)}   ← 商（不用写进答案）` });
    lines.push({ t: `${g} )${r.dividend}` });
    r.steps.forEach((s, i) => {
      lines.push({ t: `${pad}${" ".repeat(s.at)}${g}`, hi: true });
      const nx = r.steps[i + 1];
      const from = nx ? nx.at : m.length;
      lines.push({ t: `${pad}${" ".repeat(from)}${s.rem.slice(from, nx ? from + g.length : undefined)}` });
    });
  }
  return (
    <Lab t="CRC 长除法" hint="逐步显示模 2 除法。生成多项式的最高位和最低位都必须是 1。">
      <Inputs>
        <label className="field">
          数据 M
          <input value={m} inputMode="numeric" maxLength={24} onChange={(e) => setM(e.target.value.replace(/[^01]/g, ""))} />
        </label>
        <label className="field">
          除数 P
          <input value={g} inputMode="numeric" maxLength={9} onChange={(e) => setG(e.target.value.replace(/[^01]/g, ""))} />
        </label>
      </Inputs>
      {r ? (
        <>
          <pre className="scroll-x font-mono text-[14px] leading-[1.6]" tabIndex={0}>
            {lines.map((l, i) => <div key={i} className={l.hi ? "text-c" : undefined}>{l.t}</div>)}
          </pre>
          <Out o={[["冗余位数 n", String(g.length - 1)], ["余数 FCS", r.fcs], ["发送的比特串", <>{m}<span className="text-c">{r.fcs}</span></>]]} />
        </>
      ) : (
        <p className="text-[14.5px] text-no">M 不能为空，P 至少 2 位且首尾都是 1。</p>
      )}
    </Lab>
  );
}

/* ───────── CSMA/CD 最短帧 ───────── */
export function MinFrameLab() {
  const [d, setD] = useState(1000);
  const [r, setR] = useState(1000);
  const [v, setV] = useState(2);
  const tau = d / (v * 1e8);
  const bits = 2 * tau * r * 1e6;
  return (
    <Lab t="最短帧长" hint="发送时延必须不小于争用期 2τ，否则帧发完了才撞上，发送方无从得知。">
      <Inputs>
        <Num l="电缆长度（m）" v={d} set={setD} min={1} />
        <Num l="数据率（Mb/s）" v={r} set={setR} min={0.1} />
        <Num l="传播速率（×10⁸ m/s）" v={v} set={setV} min={0.1} max={3} />
      </Inputs>
      <Out o={[["单程传播 τ", fmtTime(tau)], ["争用期 2τ", fmtTime(2 * tau)], ["最短帧长", `${fmtInt(bits)} bit`], ["折合字节", `${fmtInt(Math.ceil(bits / 8 - 1e-9))} B`]]} />
    </Lab>
  );
}
