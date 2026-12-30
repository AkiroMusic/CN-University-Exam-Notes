import { eg, fig, h, must, ol, p, qual, quant, table, trap, ul, type Chapter } from "../lib/types";
import { Frame } from "../ui/fields";
import { A, B, Dim, L, Plot, Svg, T } from "../ui/svg";

const BufFig = () => {
  const step = (d: (i: number) => number, n = 8): [number, number][] => {
    const o: [number, number][] = [];
    for (let i = 0; i < n; i++) { o.push([d(i), i], [d(i), i + 1]); }
    return o;
  };
  const jit = [2, 2.6, 1.8, 2.9, 2.1, 3.1, 2.3, 2.2];
  let last = 0;
  const arr = step((i) => (last = Math.max(last + 0.05, i + jit[i])));
  return (
    <Plot h={250} x={[0, 15]} y={[0, 8]} xl="时间" yl="分组序号" xt={[0, 3, 6, 9, 12, 15]} yt={[0, 2, 4, 6, 8]} label="缓存消除时延抖动"
      lines={[{ p: step((i) => i), c: "var(--mut)", t: "等间隔发送", at: 13, dx: -8, dy: -6 }, { p: arr, c: "var(--w5)", t: "到达间隔不均匀", at: 15, dx: 10, dy: 2, ta: "start" }, { p: step((i) => i + 4.6), t: "推迟播放，恢复等间隔", at: 9, dx: 10, dy: 16, ta: "start" }]} />
  );
};

const BucketFig = () => (
  <Svg h={218} label="令牌桶">
    <A x1={330} y1={6} x2={330} y2={44} c="var(--c)" w={2} />
    <T x={344} y={22} t="以速率 r（个/秒）注入令牌" a="start" fs={12.5} />
    <path d="M280 44 V112 H380 V44" fill="none" style={{ stroke: "var(--hi)" }} strokeWidth={2.5} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={298 + (i % 4) * 21} cy={98 - Math.floor(i / 4) * 20} r={7} style={{ fill: "var(--c)" }} />)}
    <T x={394} y={82} t="桶最多装 b 个令牌" a="start" fs={12.5} />
    <A x1={330} y1={112} x2={330} y2={150} c="var(--c)" w={2} />
    <T x={344} y={130} t="取走令牌" a="start" fs={12.5} />
    <B x={260} y={150} w={140} h={36} t="有令牌才放行" tone="c" />
    {[0, 1, 2, 3].map((i) => <B key={i} x={110 + i * 32} y={154} w={27} h={28} r={2} />)}
    <A x1={30} y1={168} x2={104} y2={168} t="分组到达" /><A x1={240} y1={168} x2={260} y2={168} /><A x1={400} y1={168} x2={520} y2={168} t="进入网络" />
    <T x={330} y={206} t="队列等待令牌，桶满时多余的令牌丢弃" fs={12.5} c="var(--mut)" />
  </Svg>
);

export const ch8: Chapter = {
  n: 8,
  t: "音视频与服务质量",
  core: "网络只承诺尽力而为，怎样让声音和画面听起来、看起来是连续的？",
  how: "多数学校低频或不考。考的话集中在时延抖动、RTP 和漏桶。",
  secs: [
    {
      no: "8.1", t: "多媒体传输的特点", lv: 1, b: [
        ul("信息量大：未压缩的话音 64 kb/s，数字化视频可达每秒数百 Mb。", "对**时延**和**时延抖动**敏感，但能容忍少量丢失。所以常用 UDP，不用 TCP 重传。"),
        fig("接收端先缓存一段时间再匀速播放，以增加时延为代价消除抖动。到达线与播放线的横向间隔，就是分组在缓存里等待的时间。", <BufFig />),
        table(["类型", "例子", "时延要求"], [["流式存储音视频", "点播，边下载边播放", "启动可等几秒"], ["流式实况音视频", "直播", "可有数秒滞后"], ["交互式音视频", "IP 电话、视频会议", "端到端 < 150 ms 好，150 – 400 ms 可接受，> 400 ms 难以交谈"]]),
        quant(["缓存推迟 ≥ 最大时延 − 最小时延"], [], "推迟太短，晚到的分组来不及播放被丢弃；推迟太长，交互性变差。需要折中。"),
      ],
    },
    {
      no: "8.2", t: "相关协议", lv: 1, b: [
        table(["协议", "全拼", "作用", "运输层"], [
          ["RTP", "Real-time Transport Protocol 实时运输协议", "封装音视频数据，首部含**序号**（检测丢失）和**时间戳**（消除抖动）", "UDP 偶数端口"],
          ["RTCP", "RTP Control Protocol 实时运输控制协议", "反馈丢包率、抖动，配合同步，不携带音视频", "UDP，RTP 端口 + 1"],
          ["RTSP", "Real-Time Streaming Protocol 实时流式协议", "播放、暂停、快进等**带外控制**，像遥控器", "TCP 或 UDP 554"],
          ["SIP", "Session Initiation Protocol 会话发起协议", "IP 电话的呼叫建立与管理，文本协议，地址像邮箱", "UDP 或 TCP 5060"],
          ["H.323", "ITU-T 制定的一组标准", "IP 电话信令与编码，比 SIP 复杂", "TCP、UDP"],
          ["VoIP", "Voice over IP", "在 IP 网络上打电话的统称", "—"],
        ]),
        trap("RTP 不保证按时交付，也不提供服务质量保证，它只是给应用提供序号和时间信息。"),
      ],
    },
    {
      no: "8.3", t: "服务质量 QoS", lv: 1, b: [
        p("**QoS**（Quality of Service）是服务性能的总效果，指标有可用性、差错率、响应时间、吞吐量、丢失率等。"),
        table(["", "综合服务 IntServ", "区分服务 DiffServ"], [["对象", "单个会话（流）", "一类流量（聚合）"], ["做法", "用 RSVP（Resource reSerVation Protocol）逐路由器预留资源", "用 DSCP 标记分组，路由器按类别处理（PHB）"], ["状态", "每个路由器记录每个流，扩展性差", "复杂性放在边界，核心简单"]]),
        fig("令牌桶（漏桶管制器）限制平均速率、峰值速率和突发长度。", <BucketFig />),
        quant(["任何时间 t 内进入网络的分组数 ≤ r·t + b", "最大突发时间 T = [[b||M − r]]", "WFQ 中第 i 队列带宽 R_{i} = R × [[w_{i}||∑w_{j}]]"], [["r", "令牌注入速率"], ["b", "桶容量"], ["M", "最大输出速率"], ["w_{i}", "加权公平排队 WFQ（Weighted Fair Queuing）的权重"]], "推导：突发期间消耗 M·T，等于桶存量 b 加上期间补充 r·T。"),
        eg("令牌桶容量 8 Mbit 且已满，令牌速率 1 Mb/s，最大输出速率 6 Mb/s。能以最大速率持续多久？", ["b + r·T = M·T。", "T = 8 ÷ (6 − 1)。"], "1.6 s"),
      ],
    },
  ],
};

const HideFig = () => (
  <Svg h={204} label="隐蔽站问题与暴露站问题">
    <T x={205} y={12} t="隐蔽站：该等却没等" b c="var(--hi)" /><T x={575} y={12} t="暴露站：不必等却等了" b c="var(--hi)" />
    {[[112, "A"], [298, "C"]].map(([x, t]) => <circle key={String(t)} cx={+x} cy={104} r={106} style={{ fill: "color-mix(in srgb, var(--c) 9%, transparent)", stroke: "var(--c)" }} strokeDasharray="4 4" transform={`translate(${+x} 104) scale(1 .72) translate(${-+x} -104)`} />)}
    <B x={92} y={88} w={40} h={30} t="A" /><B x={185} y={88} w={40} h={30} t="B" tone="c" /><B x={278} y={88} w={40} h={30} t="C" />
    <A x1={132} y1={103} x2={185} y2={103} c="var(--c)" /><A x1={278} y1={103} x2={225} y2={103} c="var(--no)" />
    <T x={205} y={68} t="在 B 处碰撞" fs={12.5} c="var(--no)" halo />
    <T x={205} y={196} t="A 和 C 互相听不到，同时发给 B" fs={12.5} c="var(--mut)" />
    <B x={430} y={88} w={40} h={30} t="A" /><B x={515} y={88} w={40} h={30} t="B" tone="c" /><B x={600} y={88} w={40} h={30} t="C" tone="c" /><B x={685} y={88} w={40} h={30} t="D" />
    <A x1={515} y1={103} x2={470} y2={103} c="var(--c)" /><A x1={640} y1={103} x2={685} y2={103} dash t="不敢发" dy={-26} />
    <T x={575} y={196} t="B 发给 A 时，C 听到信号，误以为不能发给 D" fs={12.5} c="var(--mut)" />
  </Svg>
);

const CaFig = () => {
  const X = 76;
  return (
    <Svg h={246} min={680} label="CSMA/CA 的帧间间隔与 RTS、CTS 预约">
      {[["源站", 50], ["目的站", 104], ["其他站", 158]].map(([t, y]) => <g key={String(t)}><T x={0} y={+y} t={String(t)} a="start" /><L x1={X} y1={+y + 16} x2={752} y2={+y + 16} c="var(--mut)" /></g>)}
      <Dim x1={X} x2={X + 54} y={52} t="DIFS" />
      <B x={X + 54} y={36} w={52} h={30} t="RTS" tone="c" r={0} />
      <B x={X + 134} y={90} w={52} h={30} t="CTS" tone="s" r={0} />
      <B x={X + 214} y={36} w={170} h={30} t="数据帧" tone="c" r={0} />
      <B x={X + 412} y={90} w={52} h={30} t="ACK" tone="s" r={0} />
      {[[X + 106, X + 134, 80], [X + 186, X + 214, 80], [X + 384, X + 412, 80]].map(([a, b, y]) => <g key={a}><L x1={a} y1={34} x2={a} y2={122} dash /><L x1={b} y1={34} x2={b} y2={122} dash /><T x={(a + b) / 2} y={y} t="SIFS" fs={12} c="var(--mut)" halo /></g>)}
      <B x={X + 106} y={144} w={358} h={14} t="" tone="n" r={0} /><T x={X + 285} y={151} t="NAV（由 RTS 设定）" fs={12} halo />
      <B x={X + 186} y={160} w={278} h={14} t="" tone="n" r={0} /><T x={X + 325} y={167} t="NAV（由 CTS 设定）" fs={12} halo />
      <L x1={X + 464} y1={30} x2={X + 464} y2={206} dash />
      <Dim x1={X + 464} x2={X + 526} y={158} t="DIFS" />
      {[0, 1, 2, 3, 4].map((i) => <L key={i} x1={X + 526 + i * 14} y1={146} x2={X + 526 + i * 14} y2={174} c="var(--mut)" />)}
      <B x={X + 584} y={144} w={90} h={30} t="发送下一帧" r={0} fs={12.5} />
      <T x={X + 556} y={194} t="争用窗口，随机退避" fs={12.5} />
      <T x={380} y={230} t="SIFS < DIFS，所以 CTS、ACK 总能抢在其他站之前发出" c="var(--hi)" />
    </Svg>
  );
};

export const ch9: Chapter = {
  n: 9,
  t: "无线网络与移动网络",
  core: "看不见碰撞、位置会变，以太网那套办法哪里要改？",
  how: "核心考点只有两个：CSMA/CA 与 802.11 帧的地址字段。",
  secs: [
    {
      no: "9.1", t: "无线局域网的组成", lv: 2, b: [
        table(["概念", "全拼", "说明"], [
          ["WLAN", "Wireless Local Area Network 无线局域网", "分为有固定基础设施和无固定基础设施（自组网络）"],
          ["BSS", "Basic Service Set 基本服务集", "一个接入点 AP 加若干移动站，最小构件"],
          ["AP", "Access Point 接入点", "BSS 中的基站，工作在链路层"],
          ["SSID / BSSID", "Service Set Identifier / Basic SSID", "网络名，不超过 32 字节 / AP 的 48 位 MAC 地址"],
          ["ESS / DS", "Extended Service Set / Distribution System", "多个 BSS 经分配系统相连，漫游时 IP 可不变"],
          ["关联", "association", "移动站选定一个 AP 建立联系。扫描分被动（听信标帧）和主动（发探测请求）"],
        ]),
        table(["标准", "频段", "最高速率", "别名"], [["802.11b", "2.4 GHz", "11 Mb/s", ""], ["802.11a", "5 GHz", "54 Mb/s", ""], ["802.11g", "2.4 GHz", "54 Mb/s", ""], ["802.11n", "2.4 / 5 GHz", "600 Mb/s", "Wi-Fi 4"], ["802.11ac", "5 GHz", "约 7 Gb/s", "Wi-Fi 5"], ["802.11ax", "2.4 / 5 / 6 GHz", "约 9.6 Gb/s", "Wi-Fi 6"]]),
        ul("**自组网络 ad hoc**：没有 AP，结点互相转发，移动站兼作路由器。", "安全：WEP（已破解）→ WPA → WPA2（AES）→ WPA3。"),
      ],
    },
    {
      no: "9.2", t: "CSMA/CA 协议", lv: 3, b: [
        p("**CSMA/CA** 全拼 Carrier Sense Multiple Access with **Collision Avoidance**，载波监听多点接入/**碰撞避免**。同时使用**停止等待**的链路层确认。"),
        qual("**为什么不能用碰撞检测 CD**：① 无线信道上接收信号强度往往远小于发送信号，边发边检测硬件代价太高；② 即使能检测，也有隐蔽站问题，发送端没检测到碰撞，不代表接收端没有碰撞。"),
        fig("两种典型问题。RTS / CTS 用来缓解隐蔽站问题。", <HideFig />),
        fig("RTS（Request To Send）与 CTS（Clear To Send）预约信道。其他站听到后设置 NAV（Network Allocation Vector，网络分配向量），在这段时间内不发送，这叫**虚拟载波监听**。", <CaFig />),
        ol("站点检测到信道空闲，等待 **DIFS** 后发送整个数据帧。", "信道忙则执行退避：选随机数，信道空闲时倒计时，忙则**冻结**，减到 0 时发送。", "目的站正确收到后等待 **SIFS** 发送 ACK。", "源站超时没收到 ACK 就重传，争用窗口加倍。"),
        table(["帧间间隔", "全拼", "用途"], [["SIFS（最短）", "Short InterFrame Space", "ACK、CTS、分片帧、对轮询的回答"], ["PIFS", "Point coordination function IFS", "点协调功能 PCF 使用"], ["DIFS（最长）", "Distributed coordination function IFS", "普通数据帧、RTS"]], "间隔越短优先级越高"),
        table(["", "CSMA/CD", "CSMA/CA"], [["使用场合", "有线以太网", "无线局域网"], ["碰撞处理", "检测到就停发", "尽量避免，碰撞后仍发完整帧"], ["确认", "没有", "必须有 ACK"], ["退避时机", "发生碰撞后", "信道忙变空闲后就先退避"], ["预约", "没有", "可选 RTS / CTS"]]),
        trap("只有一种情况可以不退避：检测到信道空闲，且这是要发送的**第一个数据帧**（不是连续发送的后续帧，也不是重传）。", "RTS / CTS 是可选的。数据帧很短时使用它反而增加开销。"),
      ],
    },
    {
      no: "9.3", t: "802.11 帧与地址", lv: 2, b: [
        fig("802.11 数据帧。首部 30 字节，有 4 个地址字段。点击字段查看说明。", <Frame first={2} parts={[
          { n: "帧控制", b: "2 B", w: 1.2, d: "含协议版本、类型、**去往 AP**（To DS）、**来自 AP**（From DS）、更多分片、重试等位。" }, { n: "持续期", b: "2 B", w: 1.2, d: "占用信道的时间（微秒），其他站据此设置 NAV。" }, { n: "地址 1", b: "6 B", w: 1.5, d: "**接收地址**：直接接收该帧的站。" }, { n: "地址 2", b: "6 B", w: 1.5, d: "**发送地址**：实际发出该帧的站。" }, { n: "地址 3", b: "6 B", w: 1.5, d: "去往 AP 时为目的地址；来自 AP 时为源地址。" }, { n: "序号控制", b: "2 B", w: 1.2, d: "12 位序号 + 4 位分片号，用于识别重复帧。" }, { n: "地址 4", b: "6 B", w: 1.5, alt: true, d: "仅自组网络（无线分配系统中继）时使用。" }, { n: "数据", b: "0–2312 B", w: 2.6, d: "通常不超过 1500 字节，因为要与以太网互通。" }, { n: "FCS", b: "4 B", w: 1, d: "帧检验序列。" },
        ]} />),
        table(["情形", "去往 AP", "来自 AP", "地址 1", "地址 2", "地址 3"], [["AP → 移动站", "0", "1", "目的地址", "AP 地址", "源地址"], ["移动站 → AP", "1", "0", "AP 地址", "源地址", "目的地址"]]),
        must("记法：**地址 1 是收的，地址 2 是发的，地址 3 是剩下那个**。"),
        trap("AP 有自己的 MAC 地址并出现在 802.11 帧里；以太网交换机转发时，自己的 MAC 地址**不出现**在帧中。"),
      ],
    },
    {
      no: "9.4", t: "其他无线网络与移动性", lv: 1, b: [
        table(["网络", "全拼", "代表技术"], [["WPAN", "Wireless Personal Area Network 无线个人区域网", "蓝牙（802.15.1，约 10 m）、ZigBee（802.15.4，低功耗）"], ["WMAN", "Wireless Metropolitan Area Network 无线城域网", "WiMAX（802.16）"], ["WSN", "Wireless Sensor Network 无线传感器网络", "物联网"], ["蜂窝移动", "Cellular Network", "1G 模拟 → 2G GSM → 3G CDMA → 4G LTE（全 IP）→ 5G NR"]]),
        h("移动 IP"),
        p("移动 IP 让主机换网络时仍保持**同一 IP 地址**，TCP 连接不断。移动主机有**永久地址**（归属地址）和临时的**转交地址**。"),
        ol("通信者 B 把数据报发往 A 的永久地址，被**归属代理**截获。", "归属代理用隧道把数据报转发到**外地代理**（目的地址为转交地址）。", "外地代理拆封后交给 A。", "A 回复时直接发给 B，源地址用永久地址。"),
        qual("这样绕行称为**三角形路由选择**，效率低。改进是让 B 获知转交地址后直接通信。", "**切换**：移动站换基站。硬切换先断后连，软切换先连后断。"),
      ],
    },
  ],
};
