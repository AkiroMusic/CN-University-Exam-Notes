/* 各演算台共用的纯函数，不依赖 React，便于单独验证 */

export interface CrcResult { fcs: string; frame: string; quotient: string; dividend: string; steps: { at: number; rem: string }[] }

/** 模 2 长除法。steps[i] 为第 i 次异或发生的位置与异或后的整行 */
export function crc(m: string, g: string): CrcResult {
  const n = g.length - 1;
  const bits = [...m, ..."0".repeat(n)].map(Number);
  const dividend = bits.join("");
  const steps: CrcResult["steps"] = [];
  let quotient = "";
  for (let i = 0; i < m.length; i++) {
    if (!bits[i]) {
      quotient += "0";
      continue;
    }
    quotient += "1";
    for (let j = 0; j < g.length; j++) bits[i + j] ^= Number(g[j]);
    steps.push({ at: i, rem: bits.join("") });
  }
  const fcs = bits.slice(m.length).join("");
  return { fcs, frame: m + fcs, quotient, dividend, steps };
}

export const parseIp = (s: string): number | null => {
  const q = s.trim().split(".");
  if (q.length !== 4) return null;
  let v = 0;
  for (const x of q) {
    if (!/^\d{1,3}$/.test(x) || +x > 255) return null;
    v = v * 256 + +x;
  }
  return v;
};
export const ipStr = (v: number) => [24, 16, 8, 0].map((s) => Math.floor(v / 2 ** s) % 256).join(".");
export const bin32 = (v: number) => v.toString(2).padStart(32, "0");

export function subnet(ip: number, len: number) {
  const size = 2 ** (32 - len);
  const net = Math.floor(ip / size) * size;
  const bc = net + size - 1;
  const mask = 2 ** 32 - size;
  return { size, net, bc, mask, hosts: len >= 31 ? (len === 31 ? 2 : 1) : size - 2, first: len >= 31 ? net : net + 1, last: len >= 31 ? bc : bc - 1 };
}

/** IPv4 分片：偏移以 8 字节为单位 */
export function fragment(total: number, mtu: number, hdr = 20) {
  if (total <= mtu) return [{ len: total, data: total - hdr, off: 0, mf: 0 }];
  const max = Math.floor((mtu - hdr) / 8) * 8;
  const out: { len: number; data: number; off: number; mf: number }[] = [];
  for (let pos = 0, rest = total - hdr; rest > 0 && max > 0; ) {
    const d = rest + hdr <= mtu ? rest : max;
    rest -= d;
    out.push({ len: d + hdr, data: d, off: pos / 8, mf: rest > 0 ? 1 : 0 });
    pos += d;
  }
  return out;
}

/** 16 位反码求和检验和 */
export function checksum(words: number[]) {
  const raw = words.reduce((a, b) => a + b, 0);
  const folds: number[] = [];
  let s = raw;
  while (s > 0xffff) {
    s = (s & 0xffff) + Math.floor(s / 0x10000);
    folds.push(s);
  }
  return { raw, folds, sum: s, ck: ~s & 0xffff };
}

export type Loss = "to" | "dup";
/** 按传输轮次推演 cwnd。ev[k] 表示第 k 轮结束时发生的事件 */
export function cwndTrace(rounds: number, ssth0: number, ev: Record<number, Loss>, reno: boolean) {
  const out: { n: number; w: number; th: number; ph: "慢开始" | "拥塞避免" }[] = [];
  let w = 1;
  let th = ssth0;
  for (let n = 1; n <= rounds; n++) {
    out.push({ n, w, th, ph: w < th ? "慢开始" : "拥塞避免" });
    const e = ev[n];
    if (e) {
      th = Math.max(2, Math.floor(w / 2));
      w = e === "dup" && reno ? th : 1;
    } else w = w < th ? Math.min(w * 2, th) : w + 1;
  }
  return out;
}

/** 停等 / 连续 ARQ 信道利用率。td 发送时延，rtt 往返，ta 确认发送时延 */
export const arqU = (win: number, td: number, rtt: number, ta = 0) => Math.min(1, (win * td) / (td + rtt + ta));

/** 以太网线路占用：前导 8 + 首部 14 + 数据(≥46) + FCS 4 + 帧间隙 12 */
export function encap(app: number) {
  const seg = app + 20;
  const pkt = seg + 20;
  const pad = Math.max(0, 46 - pkt);
  const frame = pkt + pad + 18;
  return { seg, pkt, pad, frame, wire: frame + 20 };
}

const trim = (v: number, d: number) => String(+v.toFixed(d));
export function fmtTime(s: number) {
  if (s === 0) return "0";
  if (s >= 1) return `${trim(s, 3)} s`;
  if (s >= 1e-3) return `${trim(s * 1e3, 3)} ms`;
  if (s >= 1e-6) return `${trim(s * 1e6, 3)} μs`;
  return `${trim(s * 1e9, 3)} ns`;
}
export function fmtRate(b: number) {
  if (b >= 1e9) return `${trim(b / 1e9, 3)} Gb/s`;
  if (b >= 1e6) return `${trim(b / 1e6, 3)} Mb/s`;
  if (b >= 1e3) return `${trim(b / 1e3, 3)} kb/s`;
  return `${trim(b, 1)} b/s`;
}
export const fmtInt = (v: number) => Math.round(v).toLocaleString("en-US");
export const pct = (v: number) => `${trim(v * 100, 2)}%`;
