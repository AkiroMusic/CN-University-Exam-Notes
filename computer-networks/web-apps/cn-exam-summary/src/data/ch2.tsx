import { CapacityLab, WaveLab } from "../labs/lower";
import { eg, fig, h, lab, must, p, qual, quant, table, trap, ul, type Chapter } from "../lib/types";
import { A, B, L, Svg, T } from "../ui/svg";

const ModelFig = () => (
  <Svg h={150} label="数据通信系统模型：源系统、传输系统、目的系统">
    {["信源\n（PC）", "发送器\n（调制）", "传输系统\n（信道）", "接收器\n（解调）", "信宿\n（PC）"].map((t, i) => <B key={t} x={14 + i * 150} y={42} w={i === 2 ? 118 : 104} h={52} t={t} tone={i === 2 ? "c" : "n"} />)}
    {[118, 268, 432, 568].map((x, i) => <A key={x} x1={x} y1={68} x2={[164, 314, 464, 614][i]} y2={68} />)}
    <T x={141} y={18} t="源系统" c="var(--mut)" />
    <T x={373} y={18} t="传输系统" c="var(--mut)" />
    <T x={605} y={18} t="目的系统" c="var(--mut)" />
    <T x={141} y={122} t="数字比特流 → 模拟信号" fs={12.5} c="var(--mut)" />
    <T x={373} y={122} t="噪声在这里混入" fs={12.5} c="var(--no)" />
    <T x={605} y={122} t="模拟信号 → 数字比特流" fs={12.5} c="var(--mut)" />
  </Svg>
);

function ModFig() {
  const bits = [0, 1, 1, 0, 1];
  const w = 124;
  const X = 120;
  const wave = (y: number, f: (b: number, i: number) => { a: number; n: number; ph: number }) => {
    let d = "";
    bits.forEach((b, i) => {
      const { a, n, ph } = f(b, i);
      for (let k = 0; k <= 40; k++) {
        const x = X + i * w + (k / 40) * w;
        const v = y - a * Math.sin(ph + (k / 40) * n * 2 * Math.PI);
        d += `${i === 0 && k === 0 ? "M" : "L"}${x.toFixed(1)} ${v.toFixed(1)}`;
      }
    });
    return d;
  };
  const rows: [string, string][] = [
    ["调幅 AM / ASK", wave(66, (b) => ({ a: b ? 20 : 2, n: 3, ph: 0 }))],
    ["调频 FM / FSK", wave(128, (b) => ({ a: 20, n: b ? 5 : 2, ph: 0 }))],
    ["调相 PM / PSK", wave(190, (b) => ({ a: 20, n: 3, ph: b ? Math.PI : 0 }))],
  ];
  return (
    <Svg h={220} label="调幅、调频、调相三种基本调制的波形">
      {bits.map((b, i) => <T key={i} x={X + (i + 0.5) * w} y={16} t={String(b)} fs={15} b c="var(--hi)" mono />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <L key={i} x1={X + i * w} y1={30} x2={X + i * w} y2={216} dash />)}
      {rows.map(([t, d], i) => (
        <g key={t}>
          <T x={0} y={66 + i * 62} t={t} a="start" />
          <path d={d} fill="none" style={{ stroke: "var(--c)" }} strokeWidth={1.8} />
        </g>
      ))}
    </Svg>
  );
}

function StarFig() {
  const Con = ({ cx, n, t, pts }: { cx: number; n: string; t: string; pts: [number, number][] }) => (
    <g>
      <L x1={cx - 84} y1={100} x2={cx + 84} y2={100} c="var(--mut)" />
      <L x1={cx} y1={18} x2={cx} y2={182} c="var(--mut)" />
      {pts.map(([x, y], i) => <circle key={i} cx={cx + x} cy={100 - y} r={4.5} style={{ fill: "var(--c)" }} />)}
      <T x={cx} y={204} t={n} b c="var(--hi)" />
      <T x={cx} y={224} t={t} fs={12.5} c="var(--mut)" />
    </g>
  );
  const q4: [number, number][] = [[42, 42], [-42, 42], [42, -42], [-42, -42]];
  const q8: [number, number][] = Array.from({ length: 8 }, (_, i) => [58 * Math.cos((i * Math.PI) / 4), 58 * Math.sin((i * Math.PI) / 4)]);
  const q16: [number, number][] = [-60, -20, 20, 60].flatMap((x) => [-60, -20, 20, 60].map((y) => [x, y] as [number, number]));
  return (
    <Svg h={236} label="QPSK、8PSK、16QAM 星座图">
      <Con cx={130} n="QPSK，4 个状态" t="每码元 2 bit" pts={q4} />
      <Con cx={380} n="8PSK，8 个状态" t="每码元 3 bit" pts={q8} />
      <Con cx={630} n="16QAM，16 个状态" t="每码元 4 bit" pts={q16} />
    </Svg>
  );
}

function FiberFig() {
  return (
    <Svg h={166} label="多模光纤与单模光纤的光线传播">
      {[["多模光纤", 20, 44], ["单模光纤", 116, 44]].map(([t, y, hh], k) => (
        <g key={String(t)}>
          <T x={0} y={+y + 22} t={String(t)} a="start" b c="var(--hi)" />
          <rect x={90} y={+y} width={440} height={+hh} style={{ fill: "var(--panel)", stroke: "var(--line)" }} />
          <rect x={90} y={k ? +y + 18 : +y + 7} width={440} height={k ? 8 : 30} style={{ fill: "color-mix(in srgb, var(--c) 22%, var(--bg))" }} />
          {k ? <A x1={90} y1={+y + 22} x2={530} y2={+y + 22} c="var(--c)" w={2} /> : (
            <>
              <polyline fill="none" style={{ stroke: "var(--c)" }} strokeWidth={1.8} points={Array.from({ length: 12 }, (_, i) => `${90 + i * 40},${i % 2 ? +y + 8 : +y + 36}`).join(" ")} />
              <polyline fill="none" style={{ stroke: "var(--mut)" }} strokeWidth={1.4} points={Array.from({ length: 7 }, (_, i) => `${90 + i * 73.3},${i % 2 ? +y + 9 : +y + 35}`).join(" ")} />
            </>
          )}
        </g>
      ))}
      <T x={546} y={42} t={"多束光以不同入射角全反射\n脉冲展宽，适合近距离"} a="start" fs={12.5} />
      <T x={546} y={138} t={"纤芯只有一个波长量级\n光直线前进，衰耗小、距离远"} a="start" fs={12.5} />
      <T x={310} y={84} t="包层折射率小于纤芯，入射角大于临界角时全反射" fs={12.5} c="var(--mut)" />
    </Svg>
  );
}

function WireFig() {
  const O = "var(--w3)", G = "var(--w4)", U = "var(--w5)", N = "var(--w2)";
  const b: [string, string, boolean][] = [["白橙", O, true], ["橙", O, false], ["白绿", G, true], ["蓝", U, false], ["白蓝", U, true], ["绿", G, false], ["白棕", N, true], ["棕", N, false]];
  return (
    <Svg h={138} min={520} label="T568B 线序：白橙、橙、白绿、蓝、白蓝、绿、白棕、棕">
      {b.map(([t, c, s], i) => {
        const x = 60 + i * 84;
        return (
          <g key={t}>
            <T x={x + 16} y={14} t={String(i + 1)} fs={13} c="var(--mut)" mono />
            <rect x={x} y={28} width={32} height={72} rx={3} style={{ fill: s ? "#e9e9e6" : c }} />
            {s && [0, 1, 2].map((k) => <rect key={k} x={x} y={36 + k * 24} width={32} height={10} style={{ fill: c }} />)}
            <T x={x + 16} y={118} t={t} />
          </g>
        );
      })}
    </Svg>
  );
}

function MuxFig() {
  const op = [1, 0.72, 0.5, 0.32];
  const cell = (x: number, y: number, w: number, hh: number, i: number, t?: string) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={hh} style={{ fill: "var(--c)", stroke: "var(--bg)" }} opacity={op[i]} />
      {t && <T x={x + w / 2} y={y + hh / 2} t={t} fs={12.5} b c={i < 2 ? "var(--bg)" : "var(--hi)"} />}
    </g>
  );
  const U = "ABCD";
  const st: [number, string][] = [[0, "A"], [2, "C"], [1, "B"], [0, "A"], [3, "D"], [1, "B"]];
  return (
    <Svg h={202} label="频分、时分、统计时分复用对比">
      <T x={110} y={12} t="频分 FDM" b c="var(--hi)" />
      {[0, 1, 2, 3].map((i) => cell(30, 30 + i * 30, 170, 29, i, `用户 ${U[i]}`))}
      <T x={12} y={90} t="频率" fs={12} c="var(--mut)" />
      <T x={115} y={172} t={"同一时间，不同频带\n每人一直占着自己的频带"} fs={12.5} c="var(--mut)" />
      <T x={375} y={12} t="时分 TDM" b c="var(--hi)" />
      {Array.from({ length: 8 }, (_, k) => (
        <g key={k}>
          {[1, 5, 6].includes(k) ? <rect x={272 + k * 26} y={30} width={26} height={119} style={{ fill: "var(--panel)", stroke: "var(--line)" }} strokeDasharray="3 3" /> : cell(272 + k * 26, 30, 26, 119, k % 4, U[k % 4])}
        </g>
      ))}
      <T x={376} y={172} t={"固定时隙，空闲也占用\n虚线框为浪费的时隙"} fs={12.5} c="var(--mut)" />
      <T x={640} y={12} t="统计时分 STDM" b c="var(--hi)" />
      {st.map(([i, t], k) => cell(548 + k * 31, 30, 31, 119, i, t))}
      <T x={641} y={172} t={"按需分配时隙，利用率高\n每个时隙要带用户地址"} fs={12.5} c="var(--mut)" />
    </Svg>
  );
}

export const ch2: Chapter = {
  n: 2,
  t: "物理层",
  core: "怎样把 0 和 1 变成信号，信道最多能传多快？",
  how: "计算题集中在奈氏准则、香农公式、CDMA 码片。选择题考编码、介质与复用。",
  secs: [
    {
      no: "2.1", t: "物理层的基本概念", lv: 2, b: [
        p("物理层考虑的是怎样在各种传输媒体上传输**比特流**，而不是指具体的传输媒体。它的作用是屏蔽媒体和通信手段的差异。"),
        table(["接口特性", "规定什么", "例子"], [
          ["机械特性", "接线器的形状、尺寸、引脚数目", "RJ-45 有 8 根引脚"],
          ["电气特性", "各线上的电压范围、阻抗", "−5 V 到 −15 V 表示 1"],
          ["功能特性", "某条线上某一电平的意义", "第 2 根线用于发送数据"],
          ["过程特性", "不同功能事件的出现顺序", "先请求发送，再允许发送"],
        ]),
        fig("数据通信系统三大部分：源系统、传输系统、目的系统。", <ModelFig />),
        table(["概念", "解释"], [
          ["数据 / 信号", "数据是运送消息的实体；信号是数据的电气或电磁表现"],
          ["模拟信号 / 数字信号", "消息参数取值连续 / 取值离散"],
          ["码元", "代表不同离散数值的基本波形，1 码元可携带多个比特"],
          ["波特（Baud）", "码元传输速率单位，1 Baud = 每秒 1 个码元"],
          ["单工 / 半双工 / 全双工", "只能单向 / 可双向但不能同时 / 可同时双向"],
        ]),
        trap("传输媒体在物理层**之下**，不属于物理层，有时被称为第 0 层。", "“引脚数目”是机械特性，“引脚上电压代表什么”是功能特性，“电压范围是多少”是电气特性。"),
      ],
    },
    {
      no: "2.2", t: "编码与调制", lv: 3, b: [
        p("**基带调制（编码）**把数字信号变成另一种数字信号，仍是基带信号；**带通调制**用载波把频谱搬到高频段，变成模拟信号。"),
        table(["编码", "规则", "自带时钟", "特点"], [
          ["NRZ 不归零", "高电平 1，低电平 0", "否", "连续相同比特时失去同步"],
          ["RZ 归零", "正脉冲 1，负脉冲 0，每位中间回到零电平", "是", "占用带宽较大"],
          ["曼彻斯特", "位中心向下跳变为 1、向上跳变为 0（也可反过来定义）", "是", "传统以太网使用，频带宽度翻倍"],
          ["差分曼彻斯特", "位中心**总有**跳变；位开始处有跳变为 0，无跳变为 1", "是", "抗干扰更好，用于令牌环"],
          ["4B/5B、8B/10B", "用 5 位或 10 位码组代表 4 位或 8 位数据", "靠码表保证跳变", "效率 80%，用于快速以太网、千兆以太网"],
        ]),
        lab(<WaveLab />),
        quant(["数据率 R = 码元率 B × log_{2}V"], [["V", "码元的离散状态数"]], "曼彻斯特编码每比特要两个电平，码元率是数据率的 2 倍，编码效率 50%。10 Mb/s 的以太网码元率是 20 MBaud。"),
        fig("三种基本带通调制。实际系统多用相位与振幅联合的 QAM（Quadrature Amplitude Modulation，正交振幅调制）。", <ModFig />),
        fig("星座图上的一个点就是一种码元状态。点越密，每码元比特越多，但越容易被噪声判错。", <StarFig />),
        eg("一条 QAM-64 链路的码元率为 6 MBaud，数据率是多少？", ["64 个状态，每码元携带 log₂64 = 6 bit。", "数据率 = 6 M × 6。"], "36 Mb/s"),
      ],
    },
    {
      no: "2.3", t: "信道的极限容量", lv: 3, b: [
        quant(["奈氏准则　B_{max} = 2W（Baud），C = 2W·log_{2}V（bit/s）", "香农公式　C = W·log_{2}(1 + S/N)（bit/s）", "信噪比（dB）= 10·log_{10}(S/N)"],
          [["W", "信道带宽（Hz）"], ["V", "码元状态数"], ["S/N", "信号平均功率与噪声平均功率之比，真值，无单位"]],
          "两个公式都给上限。题目同时给出 V 和 S/N 时，两个都算，**取较小值**。"),
        lab(<CapacityLab />),
        qual("奈氏准则针对**理想低通、无噪声**信道，限制来自**码间串扰**，它限制码元率，不限制每码元的比特数。", "香农公式针对**有高斯白噪声**的信道，给出信息传输率的绝对上限，与调制技术无关。", "香农公式的意义：只要信息速率低于极限，就一定能找到某种办法实现无差错传输。它没有说怎么做。"),
        table(["dB", "10", "20", "30", "3"], [["S/N 真值", "10", "100", "1000", "约 2"]], "常用换算，建议背下"),
        eg("信道带宽 3 kHz，信噪比 30 dB，每个码元有 16 种状态。最高数据率是多少？", [
          "30 dB → S/N = 1000。", "香农：3000 × log₂(1001) ≈ 3000 × 9.97 ≈ 29.9 kb/s。", "奈氏：2 × 3000 × log₂16 = 24 kb/s。", "取较小者。",
        ], "24 kb/s"),
        trap("香农公式里的 S/N 是真值，不能直接代 dB。", "想提高香农极限只有两个办法：增大带宽 W，或增大信噪比。增大码元状态数不改变香农极限。"),
      ],
    },
    {
      no: "2.4", t: "传输媒体", lv: 2, b: [
        table(["媒体", "结构", "优点", "缺点", "典型用途"], [
          ["双绞线 UTP / STP", "两根绝缘铜线绞合，绞合可减小电磁干扰", "便宜、易安装", "距离约 100 m", "局域网接入"],
          ["同轴电缆", "内导体、绝缘层、屏蔽层、护套", "抗干扰好", "布线不便", "有线电视"],
          ["多模光纤", "利用全反射，多束光并行", "带宽高、抗电磁干扰", "色散使脉冲展宽", "楼内、园区"],
          ["单模光纤", "纤芯直径约一个波长，光直线传播", "衰耗小，可达数十 km 以上", "光源（激光）较贵", "长途干线"],
          ["短波", "靠电离层反射", "距离远", "多径效应，质量差、速率低", "应急通信"],
          ["地面微波", "直线传播，约 50 km 需中继", "容量大", "受天气影响，保密性差", "移动基站回传"],
          ["同步卫星", "离地约 3.6 万 km", "覆盖广，费用与距离无关", "端到端传播时延约 250 到 300 ms", "偏远地区"],
        ]),
        fig("光纤靠全反射传光。", <FiberFig />),
        fig("T568B 线序。1、2 发送，3、6 接收（10/100BASE-T）；千兆以太网四对线全用。", <WireFig />),
        trap("UTP 是 Unshielded Twisted Pair（非屏蔽双绞线），STP 是 Shielded Twisted Pair（屏蔽双绞线）。注意生成树协议 Spanning Tree Protocol 也缩写为 STP。", "单模、多模的“模”指光的入射角度模式，不是模拟信号。"),
      ],
    },
    {
      no: "2.5", t: "信道复用", lv: 3, b: [
        fig("四个用户 A 到 D 共享一条信道的三种办法。", <MuxFig />),
        table(["复用", "全拼", "怎么分", "用在哪"], [
          ["FDM", "Frequency Division Multiplexing 频分", "不同频带，同时传", "广播、ADSL"],
          ["TDM", "Time Division Multiplexing 时分", "固定时隙，轮流传", "E1、T1 电话中继"],
          ["STDM", "Statistical TDM 统计时分（异步时分）", "动态时隙，带地址", "集中器"],
          ["WDM", "Wavelength Division Multiplexing 波分", "不同波长，即光的频分", "光纤干线"],
          ["CDM / CDMA", "Code Division Multiple Access 码分多址", "同频同时，用不同码片", "3G 移动通信"],
        ]),
        h("CDMA 的计算"),
        p("每比特时间划分为 m 个**码片**。站点发 1 时发自己的码片序列，发 0 时发其反码，不发则为全 0。各站码片**两两正交**。"),
        quant(["S·T = [[1||m]] ∑ S_{i}T_{i} = 0　　S·S = 1　　S·S′ = −1"], [["S、T", "两个不同站的码片向量，1 写作 +1，0 写作 −1"], ["S′", "S 的反码"]], "接收方用某站码片与收到的叠加信号做规格化内积：结果为 **+1** 表示发了 1，**−1** 表示发了 0，**0** 表示没发。", "若信息率为 b，则发送速率要提高到 m·b，这是一种扩频通信。"),
        eg("四站码片 A(−1 −1 −1 +1 +1 −1 +1 +1)，B(−1 −1 +1 −1 +1 +1 +1 −1)，C(−1 +1 −1 +1 +1 +1 −1 −1)，D(−1 +1 −1 −1 −1 −1 +1 −1)。收到 (−1 +1 −3 +1 −1 −3 +1 +1)。哪些站发了数据，发的是什么？", [
          "与 A：(+1 −1 +3 +1 −1 +3 +1 +1) ÷ 8 = +1，A 发 1。",
          "与 B：(+1 −1 −3 −1 −1 −3 +1 −1) ÷ 8 = −1，B 发 0。",
          "与 C：(+1 +1 +3 +1 −1 −3 −1 −1) ÷ 8 = 0，C 没发。",
          "与 D：(+1 +1 +3 −1 +1 +3 +1 −1) ÷ 8 = +1，D 发 1。",
        ], "A、D 发 1，B 发 0，C 未发送"),
      ],
    },
    {
      no: "2.6", t: "数字传输与宽带接入", lv: 1, b: [
        table(["系统", "速率", "构成"], [
          ["PCM 一路话音", "64 kb/s", "采样 8000 次/秒 × 8 bit。PCM 是 Pulse Code Modulation，脉冲编码调制"],
          ["E1（欧洲、中国）", "2.048 Mb/s", "32 时隙 × 8 bit × 8000，其中 30 路话音"],
          ["T1（北美）", "1.544 Mb/s", "(24 × 8 + 1) bit × 8000，24 路话音"],
          ["SONET STS-1 / OC-1", "51.84 Mb/s", "SONET 为 Synchronous Optical Network，同步光纤网"],
          ["SDH STM-1", "155.52 Mb/s", "等于 OC-3。SDH 为 Synchronous Digital Hierarchy，同步数字系列"],
        ]),
        table(["接入技术", "媒体", "特点"], [
          ["ADSL", "电话线", "Asymmetric Digital Subscriber Line，非对称数字用户线：上行慢下行快，用频分把话音与数据分开"],
          ["HFC", "光纤 + 同轴", "Hybrid Fiber Coax，光纤同轴混合网，基于有线电视网，用户共享带宽"],
          ["FTTx", "光纤", "Fiber To The x，如 FTTH 光纤到户。常用 PON（Passive Optical Network，无源光网络）"],
        ]),
        quant(["采样频率 ≥ 2·f_{max}（奈奎斯特采样定理）"], [], "话音最高频率约 3.4 kHz，取 4 kHz 留余量，所以采样 8000 次/秒。"),
      ],
    },
    {
      no: "2.7", t: "物理层设备", lv: 2, b: [
        table(["设备", "作用", "冲突域", "广播域"], [
          ["中继器 Repeater", "再生数字信号，延长距离，两个端口", "不隔离", "不隔离"],
          ["集线器 Hub", "多端口中继器，把收到的比特从所有其他端口转发", "不隔离", "不隔离"],
        ]),
        ul("集线器组成的网络**物理上是星形，逻辑上是总线**，仍使用 CSMA/CD，只能半双工。", "所有端口共享带宽：10 Mb/s 集线器接 10 台主机，平均每台约 1 Mb/s。"),
        must("中继器**再生**信号（整形后重新发送），放大器**放大**信号（噪声也放大）。前者用于数字，后者用于模拟。"),
        qual("5-4-3 规则（10 Mb/s 同轴以太网）：最多 5 个网段、4 个中继器、其中 3 个网段可接主机。目的是保证总传播时延在争用期之内。"),
      ],
    },
  ],
};
