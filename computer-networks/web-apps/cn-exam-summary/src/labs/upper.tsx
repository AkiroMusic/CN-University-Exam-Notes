import { useState } from "react";
import { A, L, Svg, T } from "../ui/svg";
import { arqU, bin32, checksum, cwndTrace, fmtInt, fmtRate, fmtTime, fragment, ipStr, parseIp, pct, subnet, type Loss } from "./calc";
import { Inputs, Lab, Num, Out, Pick } from "./kit";

/* ───────── 子网 / CIDR ───────── */
export function SubnetLab() {
  const [s, setS] = useState("192.168.10.133/26");
  const [sub, setSub] = useState(2);
  const m = /^\s*([\d.]+)\s*\/\s*(\d{1,2})\s*$/.exec(s);
  const ip = m && parseIp(m[1]);
  const len = m ? +m[2] : 99;
  if (ip == null || len > 32)
    return (
      <Lab t="子网计算" hint="格式：点分十进制地址/前缀长度。">
        <Field s={s} setS={setS} />
        <p className="text-[14.5px] text-no">格式应类似 192.168.10.133/26，每段 0 到 255，前缀 0 到 32。</p>
      </Lab>
    );
  const r = subnet(ip, len);
  const b = bin32(ip);
  const k = Math.min(sub, 32 - len);
  const cnt = 2 ** k;
  const part = subnet(r.net, len + k);
  return (
    <Lab t="子网计算" hint="输入任意地址和前缀，彩色部分为网络前缀，灰色部分为主机号。">
      <Field s={s} setS={setS} />
      <div className="scroll-x font-mono text-[14px]" aria-label={`二进制 ${b}`} role="img" tabIndex={0}>
        <div className="flex min-w-[560px]">
          {[...b].map((c, i) => (
            <span key={i} className={`flex h-8 flex-1 items-center justify-center border-r border-bg ${i < len ? "bg-c font-semibold text-bg" : "bg-raise text-tx"} ${i % 8 === 7 && i < 31 ? "mr-1.5" : ""}`}>{c}</span>
          ))}
        </div>
      </div>
      <Out o={[["子网掩码", ipStr(r.mask)], ["网络地址", `${ipStr(r.net)}/${len}`], ["广播地址", len >= 31 ? "无" : ipStr(r.bc)], ["可用主机", `${ipStr(r.first)} – ${ipStr(r.last)}`], ["地址总数", `2^${32 - len} = ${fmtInt(r.size)}`], ["可分配主机数", fmtInt(r.hosts)]]} />
      {len < 31 && (
        <div>
          <div className="max-w-[260px]"><Pick l="再等分为" v={String(k)} set={(v) => setSub(+v)} o={[1, 2, 3, 4].filter((x) => len + x <= 32).map((x) => [String(x), `${2 ** x} 个子网（/${len + x}）`])} /></div>
          <div className="scroll-x mt-3" tabIndex={0} role="group" aria-label="子网划分结果">
            <table className="tbl min-w-[520px] font-mono">
              <thead><tr><th>#</th><th>网络地址</th><th>可用范围</th><th>广播地址</th></tr></thead>
              <tbody>
                {Array.from({ length: cnt }, (_, i) => {
                  const q = subnet(r.net + i * part.size, len + k);
                  return (
                    <tr key={i}>
                      <td style={{ minWidth: 0 }}>{i + 1}</td>
                      <td>{ipStr(q.net)}/{len + k}</td>
                      <td>{ipStr(q.first)} – {ipStr(q.last)}</td>
                      <td>{len + k >= 31 ? "无" : ipStr(q.bc)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </Lab>
  );
}
const Field = ({ s, setS }: { s: string; setS: (v: string) => void }) => (
  <label className="field max-w-[320px]">
    IP 地址/前缀
    <input value={s} onChange={(e) => setS(e.target.value)} spellCheck={false} autoComplete="off" />
  </label>
);

/* ───────── IP 分片 ───────── */
export function FragLab() {
  const [t, setT] = useState(3820);
  const [mtu, setMtu] = useState(1420);
  const fs = fragment(t, mtu);
  const sum = t - 20;
  const show = fs.slice(0, 20);
  return (
    <Lab t="IPv4 分片" hint="首部按 20 字节计。除最后一片外，数据部分必须是 8 的倍数。">
      <Inputs>
        <Num l="原数据报总长度（字节）" v={t} set={setT} min={21} max={65535} step={1} />
        <Num l="下一段链路 MTU（字节）" v={mtu} set={setMtu} min={68} max={65535} step={1} />
      </Inputs>
      <div className="flex h-9 gap-0.5" aria-hidden="true">
        {show.map((f, i) => (
          <div key={i} className="flex min-w-0 items-center justify-center overflow-hidden rounded-sm font-mono text-[12.5px] text-bg" style={{ width: `${(f.data / sum) * 100}%`, background: "var(--c)", opacity: 1 - (i % 2) * 0.28 }}>{f.data / sum > 0.09 && f.data}</div>
        ))}
      </div>
      <div className="scroll-x" tabIndex={0} role="group" aria-label="分片结果">
        <table className="tbl min-w-[480px] font-mono">
          <thead><tr><th>片</th><th>总长度</th><th>数据长度</th><th>片偏移</th><th>MF</th></tr></thead>
          <tbody>{show.map((f, i) => <tr key={i}><td style={{ minWidth: 0 }}>{i + 1}</td><td>{f.len}</td><td>{f.data}</td><td>{f.off}<span className="text-mut">（{f.off * 8}÷8）</span></td><td>{f.mf}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="text-[14.5px]">
        {fs.length === 1 ? "总长度不超过 MTU，不需要分片。" : `共 ${fs.length} 片${fs.length > 20 ? "（只列出前 20 片）" : ""}，因分片多传 ${(fs.length - 1) * 20} 字节首部。`}
      </p>
    </Lab>
  );
}

/* ───────── 检验和 ───────── */
export function ChecksumLab() {
  const [s, setS] = useState("4500 003C 1C46 4000 4006 0000 AC10 0A63 AC10 0A0C");
  const w = s.trim().split(/[\s,]+/).filter(Boolean);
  const ok = w.length > 0 && w.every((x) => /^[0-9a-fA-F]{1,4}$/.test(x));
  const r = ok ? checksum(w.map((x) => parseInt(x, 16))) : null;
  const h = (v: number, n = 4) => v.toString(16).toUpperCase().padStart(n, "0");
  return (
    <Lab t="反码求和检验和" hint="输入若干个 16 位十六进制字，检验和字段先填 0000。默认值是一个 IP 首部。">
      <label className="field">
        16 位字（空格分隔）
        <input value={s} onChange={(e) => setS(e.target.value)} spellCheck={false} />
      </label>
      {r ? (
        <Out o={[["直接相加", h(r.raw, 5)], ["高位回卷后", r.folds.length ? r.folds.map((x) => h(x)).join(" → ") : `${h(r.sum)}（无进位）`], ["取反 = 检验和", h(r.ck)], ["接收方验算", `${h(r.sum)} + ${h(r.ck)} = FFFF`]]} />
      ) : (
        <p className="text-[14.5px] text-no">每组 1 到 4 位十六进制数，用空格隔开。</p>
      )}
    </Lab>
  );
}

/* ───────── ARQ 利用率 ───────── */
export function ArqLab() {
  const [len, setLen] = useState(1500);
  const [rate, setRate] = useState(100);
  const [rtt, setRtt] = useState(10);
  const [n, setN] = useState(4);
  const td = (len * 8) / (rate * 1e6);
  const T0 = rtt / 1e3;
  const full = (td + T0) / td;
  const need = Math.ceil(full - 1e-9);
  const rows: [string, number, string][] = [
    ["停止等待", 1, "W = 1"],
    ["后退 N 帧 GBN", 2 ** n - 1, `W = 2^${n} − 1 = ${2 ** n - 1}`],
    ["选择重传 SR", 2 ** (n - 1), `W = 2^${n - 1} = ${2 ** (n - 1)}`],
  ];
  return (
    <Lab t="滑动窗口与信道利用率" hint="忽略确认帧的发送时延，假定无差错。">
      <Inputs>
        <Num l="帧长（字节）" v={len} set={setLen} min={1} />
        <Num l="数据率（Mb/s）" v={rate} set={setRate} min={0.001} />
        <Num l="往返时间 RTT（ms）" v={rtt} set={setRtt} min={0} />
        <Num l="序号位数 n" v={n} set={setN} min={1} max={16} step={1} />
      </Inputs>
      <div className="space-y-2.5">
        {rows.map(([t, w, f]) => {
          const u = arqU(w, td, T0);
          return (
            <div key={t} className="grid grid-cols-[minmax(0,1fr)_64px] items-center gap-x-3 sm:grid-cols-[112px_minmax(0,1fr)_64px]">
              <span className="col-span-2 text-[14px] sm:col-span-1">{t}</span>
              <span className="relative block h-7 overflow-hidden rounded bg-bg">
                <span className="absolute inset-y-0 left-0 bg-c" style={{ width: `${Math.max(u * 100, 0.4)}%`, opacity: 0.55 }} />
                <span className="absolute inset-y-0 left-2.5 flex items-center font-mono text-[12.5px] text-hi">{f}</span>
              </span>
              <span className="text-right font-mono text-[14px] text-hi">{pct(u)}</span>
            </div>
          );
        })}
      </div>
      <Out o={[["发送时延 Td", fmtTime(td)], ["停等吞吐量", fmtRate(arqU(1, td, T0) * rate * 1e6)], ["跑满信道所需窗口", `${fmtInt(need)} 帧`], ["GBN 最少序号位数", String(Math.max(1, Math.ceil(Math.log2(need + 1) - 1e-12)))]]} />
    </Lab>
  );
}

/* ───────── 拥塞窗口 ───────── */
export function CwndLab() {
  const [th, setTh] = useState(16);
  const [ver, setVer] = useState<"r" | "t">("r");
  const [ev, setEv] = useState<Record<number, Loss>>({ 13: "to", 22: "dup" });
  const [cur, setCur] = useState(13);
  const N = 28;
  const d = cwndTrace(N, th, ev, ver === "r");
  const top = Math.max(26, ...d.map((x) => x.w + 2));
  const [X0, X1, Y0, Y1] = [44, 748, 262, 20];
  const sx = (n: number) => X0 + ((n - 1) / (N - 1)) * (X1 - X0 - 10);
  const sy = (w: number) => Y0 - (w / top) * (Y0 - Y1);
  const c = d[cur - 1];
  const nx = d[cur];
  const put = (e?: Loss) => {
    const q = { ...ev };
    if (e) q[cur] = e;
    else delete q[cur];
    setEv(q);
  };
  const say = ev[cur] === "to"
    ? `第 ${cur} 轮超时：ssthresh 降为 ${c.w} 的一半（至少为 2），cwnd 重置为 1，重新慢开始。`
    : ev[cur] === "dup"
      ? ver === "r"
        ? `第 ${cur} 轮收到 3 个重复 ACK：ssthresh 降为 ${c.w} 的一半，cwnd 直接从新门限继续线性增长（快恢复）。`
        : `第 ${cur} 轮收到 3 个重复 ACK：Tahoe 同样把 cwnd 重置为 1。`
      : `第 ${cur} 轮处于${c.ph}阶段，下一轮 cwnd ${c.w < c.th ? "加倍（不超过门限）" : "加 1"}。`;
  return (
    <Lab t="拥塞窗口推演" hint="点图中的点选中某一轮，再指定该轮发生的事件。">
      <Inputs>
        <Num l="初始门限 ssthresh" v={th} set={setTh} min={2} max={64} step={1} />
        <Pick l="算法版本" v={ver} set={setVer} o={[["r", "TCP Reno（有快恢复）"], ["t", "TCP Tahoe（无快恢复）"]]} />
        <label className="field">
          选中的轮次
          <input type="number" min={1} max={N} value={cur} onChange={(e) => setCur(Math.min(N, Math.max(1, Math.round(+e.target.value) || 1)))} />
        </label>
      </Inputs>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn" aria-pressed={ev[cur] === "to"} onClick={() => put("to")}>第 {cur} 轮超时</button>
        <button type="button" className="btn" aria-pressed={ev[cur] === "dup"} onClick={() => put("dup")}>第 {cur} 轮 3 个重复 ACK</button>
        <button type="button" className="btn" disabled={!ev[cur]} style={ev[cur] ? undefined : { opacity: 0.45 }} onClick={() => put()}>清除该轮事件</button>
      </div>
      <Svg h={306} label="拥塞窗口随传输轮次变化">
        {[0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64].filter((v) => v <= top).map((v) => (
          <g key={v}>
            <L x1={X0} y1={sy(v)} x2={X1} y2={sy(v)} />
            <T x={X0 - 8} y={sy(v)} t={String(v)} a="end" fs={12} c="var(--mut)" />
          </g>
        ))}
        <T x={4} y={8} t="cwnd（报文段）" a="start" fs={12} c="var(--mut)" />
        <polyline fill="none" strokeWidth={1.5} strokeDasharray="5 4" style={{ stroke: "var(--mut)" }} points={d.flatMap((x, i) => [`${sx(x.n) - (i ? 12 : 0)},${sy(x.th)}`, `${sx(x.n) + 12},${sy(x.th)}`]).join(" ")} />
        <polyline fill="none" strokeWidth={2} style={{ stroke: "var(--c)" }} points={d.map((x) => `${sx(x.n)},${sy(x.w)}`).join(" ")} />
        {d.map((x) => (
          <g key={x.n} onClick={() => setCur(x.n)} style={{ cursor: "pointer" }}>
            <rect x={sx(x.n) - 13} y={Y1} width={26} height={Y0 - Y1 + 26} fill="transparent" />
            <circle cx={sx(x.n)} cy={sy(x.w)} r={x.n === cur ? 6.5 : 4} style={{ fill: ev[x.n] ? "var(--no)" : "var(--c)", stroke: x.n === cur ? "var(--hi)" : "none" }} strokeWidth={2} />
            <T x={sx(x.n)} y={Y0 + 14} t={String(x.n)} fs={12} c={x.n === cur ? "var(--hi)" : "var(--mut)"} b={x.n === cur} />
          </g>
        ))}
        <T x={X1} y={294} t="传输轮次（虚线为 ssthresh）" a="end" fs={12} c="var(--mut)" />
        {Object.entries(ev).map(([k, e]) => d[+k - 1] && <T key={k} x={sx(+k)} y={sy(d[+k - 1].w) - 15} t={e === "to" ? "超时" : "3 重复 ACK"} fs={12.5} c="var(--no)" halo />)}
        {nx && <A x1={sx(cur)} y1={sy(c.w)} x2={sx(cur + 1)} y2={sy(nx.w)} c="var(--hi)" w={1} />}
      </Svg>
      <p className="text-[14.5px]" aria-live="polite">cwnd = <strong>{c.w}</strong>，ssthresh = <strong>{c.th}</strong>。{say}{nx && <> 第 {cur + 1} 轮 cwnd = <strong>{nx.w}</strong>。</>}</p>
    </Lab>
  );
}
