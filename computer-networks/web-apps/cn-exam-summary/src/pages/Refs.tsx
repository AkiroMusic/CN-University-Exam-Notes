import { useDeferredValue, useState, type CSSProperties } from "react";
import { ABBR, CHAPTERS, secHref } from "../data";
import { CapacityLab, CrcLab, DelayLab, EncapLab, MinFrameLab, WaveLab } from "../labs/lower";
import { ArqLab, ChecksumLab, CwndLab, FragLab, SubnetLab } from "../labs/upper";
import { Lab } from "../labs/kit";
import { md } from "../lib/md";
import type { Block } from "../lib/types";
import { Table } from "../ui/Blocks";
import { AbbrTable } from "./Chapter";

const col = (n: number) => ({ ["--c"]: `var(--w${n})` }) as CSSProperties;

/* ───────── 公式与数值 ───────── */
const NUM: [number, string[][]][] = [
  [2, [["E1 / T1", "2.048 Mb/s / 1.544 Mb/s"], ["一路 PCM 话音", "8000 × 8 = 64 kb/s"], ["OC-1 / STM-1", "51.84 Mb/s / 155.52 Mb/s"], ["同步卫星单向时延", "约 250 – 300 ms"]]],
  [3, [["10 Mb/s 以太网争用期", "51.2 μs，即 512 bit = 64 B"], ["帧间最小间隔", "96 bit 时间（10 Mb/s 时 9.6 μs）"], ["以太网帧长", "64 – 1518 B，带 VLAN 标签 1522 B"], ["数据部分", "46 – 1500 B"], ["MAC 地址", "48 位，前 24 位为 OUI"], ["最大重传次数", "16 次，退避指数最大 10"]]],
  [4, [["IPv4 首部", "20 – 60 B"], ["IPv6 基本首部", "40 B"], ["RIP", "30 s 更新，180 s 判不可达，最多 15 跳"], ["OSPF 问候", "每 10 s，40 s 未收到判不可达"], ["协议号", "ICMP 1，IGMP 2，TCP 6，UDP 17，OSPF 89"], ["类型字段", "IPv4 0x0800，ARP 0x0806，IPv6 0x86DD"]]],
  [5, [["TCP 首部", "20 – 60 B"], ["UDP 首部", "8 B，伪首部 12 B"], ["MSS", "默认 536 B，以太网 1460 B"], ["序号空间", "2³² 字节"], ["窗口字段", "最大 65 535 B，扩大后左移最多 14 位"], ["MSL", "建议 2 分钟"], ["快重传触发", "3 个重复 ACK"]]],
  [6, [["域名标号 / 总长", "63 / 255 字符"], ["DHCP 续租点", "0.5T 与 0.875T"], ["Base64", "3 字节 → 4 字符"], ["TFTP 数据块", "512 B"]]],
];

export function FormulaPage() {
  return (
    <div>
      <h1 className="text-[34px]">公式与数值</h1>
      <p className="mt-2 text-mut">全书定量考点汇总。点考点编号可回到推导和例题。</p>
      {CHAPTERS.map((c) => {
        const rows = c.secs.flatMap((s) => s.b.filter((b): b is Extract<Block, { k: "note" }> => b.k === "note" && !!b.f).map((b) => ({ s, b })));
        const nums = NUM.find(([n]) => n === c.n)?.[1];
        return (
          <section key={c.n} className="mt-14" style={col(c.n)}>
            <h2 className="text-[23px]"><span className="mr-3 font-mono font-normal text-c">{c.n}</span>{c.t}</h2>
            <div className="mt-3">
              {rows.map(({ s, b }, i) => (
                <div key={i} className="grid gap-x-8 gap-y-1 border-b border-line py-4 md:grid-cols-[minmax(0,1fr)_260px]">
                  <div className="min-w-0">
                    {b.f!.map((f, k) => <p key={k} className="font-math text-[18px] leading-[1.9] text-hi">{md(f)}</p>)}
                    <a className="link text-[14px]" href={secHref(s.no)}>{s.no} {s.t}</a>
                  </div>
                  <dl className="text-[14px] leading-[1.7]">
                    {b.w?.map(([k, v]) => (
                      <div key={k} className="flex gap-3">
                        <dt className="shrink-0 font-math text-hi">{md(k)}</dt>
                        <dd className="text-mut">{md(v)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            {nums && <div className="mt-6"><Table head={["必背数值", ""]} rows={nums} /></div>}
          </section>
        );
      })}
    </div>
  );
}

/* ───────── 缩写 ───────── */
export function AbbrPage({ init }: { init: string }) {
  const [q, setQ] = useState(init);
  const [ch, setCh] = useState(0);
  const k = useDeferredValue(q.trim().toLowerCase());
  const hit = ABBR.filter((a) => (!ch || a.ch === ch) && (!k || `${a.a} ${a.en} ${a.zh} ${a.d}`.toLowerCase().includes(k)));
  if (k) hit.sort((a, b) => +b.a.toLowerCase().startsWith(k) - +a.a.toLowerCase().startsWith(k));
  return (
    <div>
      <h1 className="text-[34px]">缩写全拼</h1>
      <p className="mt-2 text-mut">共 {ABBR.length} 条，按首次出现的章节归类。</p>
      <div className="no-print mt-6 max-w-[420px]">
        <label className="field">
          输入缩写、英文或中文
          <input className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="例如 OSPF、窗口、Protocol" />
        </label>
      </div>
      <div className="no-print mt-4 flex flex-wrap gap-2" role="group" aria-label="按章筛选">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button key={n} type="button" className="btn" aria-pressed={ch === n} style={n ? col(n) : undefined} onClick={() => setCh(n)}>{n ? CHAPTERS[n - 1].t : "全部"}</button>
        ))}
      </div>
      <p className="mt-6 text-[14px] text-mut" aria-live="polite">{hit.length} 条</p>
      {hit.length ? <AbbrTable rows={hit} /> : <p className="mt-4">没有匹配的缩写。换个关键词，或选“全部”章节。</p>}
    </div>
  );
}

/* ───────── 演算台 ───────── */
export function LabsPage() {
  const L: [number, string, React.ReactNode][] = [
    [1, "1.6", <Lab key="e" t="封装效率" hint="各段按真实字节比例绘制。"><EncapLab /></Lab>],
    [1, "1.4", <DelayLab key="d" />], [2, "2.2", <WaveLab key="w" />], [2, "2.3", <CapacityLab key="c" />], [3, "3.2", <CrcLab key="r" />], [3, "3.5", <MinFrameLab key="m" />],
    [4, "4.2", <SubnetLab key="s" />], [4, "4.4", <FragLab key="f" />], [4, "4.4", <ChecksumLab key="k" />], [5, "5.3", <ArqLab key="a" />], [5, "5.7", <CwndLab key="v" />],
  ];
  return (
    <div>
      <h1 className="text-[34px]">演算台</h1>
      <p className="mt-2 text-mut">{L.length} 个可改参数的计算工具。做题时先手算，再用它核对。</p>
      <div className="mt-10 space-y-10">
        {L.map(([n, no, el], i) => (
          <div key={i} style={col(n)}>
            {el}
            <p className="mt-2 text-[14px]"><a className="link" href={secHref(no)}>对应考点 {no}</a></p>
          </div>
        ))}
      </div>
    </div>
  );
}
