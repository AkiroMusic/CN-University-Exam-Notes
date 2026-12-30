import type { CSSProperties } from "react";
import { ABBR, CHAPTERS, QUIZ, SEC_TITLE, secHref } from "../data";
import { EncapLab } from "../labs/lower";
import { md } from "../lib/md";
import { useStore } from "../lib/store";

const BIG: [string, string, string][] = [
  ["时延与三种交换", "发送 = 长度 ÷ 速率，传播 = 距离 ÷ 信号速度，分组交换多出 (k−1) 次转发", "1.2"],
  ["信道极限速率", "奈氏 2W·log₂V 与香农 W·log₂(1+S/N)，取较小值", "2.3"],
  ["CDMA 码片", "规格化内积：+1 发 1，−1 发 0，0 没发", "2.5"],
  ["CRC 冗余码", "补 n 个 0，模 2 除法，余数写满 n 位", "3.2"],
  ["最短帧长、争用期", "L = 2τ × C", "3.5"],
  ["交换机自学习、冲突域", "学源地址，查目的地址，未知则泛洪", "3.7"],
  ["子网划分与聚合", "块大小 = 256 − 掩码末字节，从大到小分配", "4.2"],
  ["IP 分片", "数据取 8 的倍数，偏移 = 起始字节 ÷ 8", "4.4"],
  ["最长前缀匹配", "逐行 AND，取前缀最长", "4.5"],
  ["RIP 更新、Dijkstra", "距离加 1 再比较；每步并入最小代价结点", "4.7"],
  ["滑动窗口利用率", "U = W·T_{D} ÷ (T_{D} + RTT)，GBN 窗口 ≤ 2ⁿ − 1", "5.3"],
  ["三次握手、四次挥手", "SYN、FIN 各占一个序号，ack = 对方 seq + 1", "5.5"],
  ["拥塞窗口变化", "超时降到 1，3 个重复 ACK 降到一半", "5.7"],
  ["访问网页全过程", "DHCP → ARP → DNS → TCP → HTTP", "6.9"],
];

export default function Home() {
  const done = useStore((s) => s.done);
  return (
    <div>
      <h1 className="text-[36px] sm:text-[46px]">计算机网络</h1>
      <p className="mt-3 max-w-[42em] text-pretty text-[17px]">
        期末全考点。{CHAPTERS.reduce((a, c) => a + c.secs.length, 0)} 个考点、{ABBR.length} 条缩写、{QUIZ.length} 道带解析的题目，按谢希仁《计算机网络》第 8 版的九章编排。
      </p>

      <section className="mt-10" aria-label="数据封装过程与章节入口">
        <EncapLab />
        <p className="mt-4 text-[14px] text-mut">拖动滑块，看一段数据逐层加上首部后有多长，各段按真实字节比例绘制。橙色是帧首部和 FCS，棕色是前导码和帧间隙。点击任一层进入对应章节。</p>
      </section>

      <section className="mt-20">
        <h2 className="text-[24px]">大题从这里出</h2>
        <p className="mt-1 text-mut">先把这 {BIG.length} 类做熟，再补选择和简答。</p>
        <div className="scroll-x mt-4" tabIndex={0} role="group" aria-label="大题清单">
          <table className="tbl min-w-[640px]">
            <thead><tr><th scope="col">题型</th><th scope="col">方法</th><th scope="col">考点</th></tr></thead>
            <tbody>
              {BIG.map(([t, m, no]) => (
                <tr key={t}>
                  <td className="whitespace-nowrap">{t}</td>
                  <td>{md(m)}</td>
                  <td className="whitespace-nowrap"><a className="link" style={{ ["--c"]: `var(--w${parseInt(no)})` } as CSSProperties} href={secHref(no)}>{no} {SEC_TITLE[no]}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-[24px]">章节</h2>
        <ol className="mt-4">
          {CHAPTERS.map((c) => {
            const k = c.secs.filter((s) => done[s.no]).length;
            return (
              <li key={c.n} style={{ ["--c"]: `var(--w${c.n})` } as CSSProperties}>
                <a href={`#/ch${c.n}`} className="group grid grid-cols-[32px_minmax(0,1fr)_auto] items-baseline gap-x-4 border-b border-line py-4 sm:grid-cols-[32px_10em_minmax(0,1fr)_auto]">
                  <span className="font-mono text-[20px] text-c">{c.n}</span>
                  <span className="text-[18px] font-semibold text-hi underline-offset-4 group-hover:underline">{c.t}</span>
                  <span className="col-start-2 row-start-2 text-[15px] text-mut sm:col-start-auto sm:row-start-auto">{c.core}</span>
                  <span className="text-[14px] text-mut"><span className="font-mono text-tx">{k}/{c.secs.length}</span> 已掌握</span>
                </a>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
