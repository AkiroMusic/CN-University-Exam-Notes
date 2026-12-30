import { code, eg, fig, h, must, p, qual, quant, table, trap, ul, type Chapter } from "../lib/types";
import { A, B, L, Plot, Seq, Svg, T } from "../ui/svg";

const DnsTree = () => {
  const n: [string, number, number][] = [["根", 380, 20], ["com", 130, 76], ["cn", 300, 76], ["org", 460, 76], ["arpa", 620, 76], ["edu", 240, 132], ["com", 370, 132], ["tsinghua", 180, 188], ["pku", 300, 188], ["mail", 120, 236], ["www", 240, 236]];
  const e = [[0, 1], [0, 2], [0, 3], [0, 4], [2, 5], [2, 6], [5, 7], [5, 8], [7, 9], [7, 10]];
  return (
    <Svg h={256} label="互联网的域名空间树">
      {e.map(([a, b], i) => <L key={i} x1={n[a][1]} y1={n[a][2]} x2={n[b][1]} y2={n[b][2]} c="var(--mut)" />)}
      {n.map(([t, x, y], i) => { const w = Math.max(48, t.length * 9 + 16); return <B key={i} x={x - w / 2} y={y - 14} w={w} h={28} t={t} tone={[0, 2, 5, 7, 9].includes(i) ? "c" : "n"} />; })}
      {[["根域名服务器", 20], ["顶级域名服务器", 76], ["权限域名服务器", 160]].map(([t, y]) => <T key={String(t)} x={752} y={+y} t={String(t)} a="end" fs={12.5} c="var(--mut)" halo />)}
      <T x={420} y={236} t="彩色路径读作 mail.tsinghua.edu.cn" a="start" c="var(--hi)" />
    </Svg>
  );
};

const FtpFig = () => (
  <Svg h={196} label="FTP 的控制连接与数据连接">
    <rect x={10} y={10} width={240} height={170} rx={8} style={{ fill: "var(--panel)", stroke: "var(--line)" }} />
    <rect x={510} y={10} width={240} height={170} rx={8} style={{ fill: "var(--panel)", stroke: "var(--line)" }} />
    <T x={130} y={30} t="FTP 客户" b c="var(--hi)" /><T x={630} y={30} t="FTP 服务器" b c="var(--hi)" />
    <B x={100} y={56} w={130} h={36} t="控制进程" /><B x={100} y={124} w={130} h={36} t="数据传送进程" />
    <B x={530} y={56} w={130} h={36} t="控制进程" /><B x={530} y={124} w={130} h={36} t="数据传送进程" />
    <A x1={230} y1={74} x2={530} y2={74} both c="var(--c)" w={2.4} t="控制连接，TCP 21，整个会话保持" />
    <A x1={530} y1={142} x2={230} y2={142} both c="var(--w5)" w={2.4} t="数据连接，TCP 20，每传一个文件建一次" />
    <T x={50} y={74} t="用户命令" fs={12.5} c="var(--mut)" /><T x={705} y={142} t="文件" fs={12.5} c="var(--mut)" />
  </Svg>
);

const HttpBars = () => {
  const r: [string, number, string][] = [["非持续连接，串行", 22, "11 × 2 RTT"], ["持续连接，非流水线", 12, "2 + 10 RTT"], ["持续连接，流水线", 3, "2 + 1 RTT"]];
  return (
    <Svg h={132} label="取回一个页面和 10 个小图片所需的 RTT 数对比">
      {r.map(([t, v, d], i) => (
        <g key={t}>
          <T x={0} y={24 + i * 42} t={t} a="start" />
          <rect x={158} y={10 + i * 42} width={v * 21} height={28} rx={3} style={{ fill: "var(--c)" }} opacity={1 - i * 0.22} />
          <T x={158 + v * 21 + 10} y={24 + i * 42} t={`${v} RTT（${d}）`} a="start" fs={12.5} />
        </g>
      ))}
    </Svg>
  );
};

const MailFig = () => (
  <Svg h={150} label="电子邮件的发送、传送、读取过程">
    <B x={10} y={44} w={120} h={48} t={"发件人\n用户代理 UA"} />
    <B x={226} y={44} w={120} h={48} t={"发送方\n邮件服务器"} tone="c" />
    <B x={442} y={44} w={120} h={48} t={"接收方\n邮件服务器"} tone="c" />
    <B x={640} y={44} w={110} h={48} t={"收件人\n用户代理 UA"} />
    <A x1={130} y1={68} x2={226} y2={68} t="SMTP" w={2} c="var(--c)" />
    <A x1={346} y1={68} x2={442} y2={68} t="SMTP" w={2} c="var(--c)" />
    <A x1={562} y1={68} x2={640} y2={68} t="POP3" w={2} c="var(--w5)" />
    <T x={601} y={84} t="IMAP" fs={12.5} halo />
    <T x={178} y={116} t="推 push" fs={12.5} c="var(--mut)" /><T x={394} y={116} t="推 push" fs={12.5} c="var(--mut)" /><T x={601} y={116} t="拉 pull" fs={12.5} c="var(--mut)" />
    <T x={380} y={14} t="两个服务器直接建立 TCP 连接，不经过任何中间邮件服务器" fs={12.5} c="var(--mut)" />
    <T x={380} y={142} t="用浏览器收发邮件时，首尾两段改用 HTTP，中间仍是 SMTP" fs={12.5} c="var(--mut)" />
  </Svg>
);

const SockFig = () => {
  const s = ["socket()", "bind()", "listen()", "accept()", "recv()", "send()", "close()"], c = ["socket()", "connect()", "send()", "recv()", "close()"];
  const sy = [20, 58, 96, 134, 196, 240, 288], cy = [96, 134, 186, 250, 288];
  return (
    <Svg h={324} label="TCP 套接字编程的系统调用顺序">
      <T x={92} y={35} t="服务器" b c="var(--hi)" /><T x={672} y={111} t="客户" b c="var(--hi)" />
      {s.map((t, i) => <g key={t}><B x={150} y={sy[i]} w={120} h={28} t={t} mono tone={t === "accept()" ? "c" : "n"} />{i > 0 && <A x1={210} y1={sy[i - 1] + 28} x2={210} y2={sy[i]} />}</g>)}
      {c.map((t, i) => <g key={t}><B x={490} y={cy[i]} w={120} h={28} t={t} mono tone={t === "connect()" ? "c" : "n"} />{i > 0 && <A x1={550} y1={cy[i - 1] + 28} x2={550} y2={cy[i]} />}</g>)}
      <A x1={490} y1={148} x2={270} y2={148} both c="var(--c)" w={2} t="三次握手" />
      <A x1={490} y1={200} x2={270} y2={210} c="var(--c)" w={2} t="请求数据" />
      <A x1={270} y1={254} x2={490} y2={264} c="var(--c)" w={2} t="响应数据" />
      <A x1={490} y1={302} x2={270} y2={302} both c="var(--c)" w={2} t="四次挥手" />
      <T x={138} y={148} t="阻塞等待" a="end" fs={12.5} c="var(--mut)" />
      <T x={138} y={72} t="绑定熟知端口" a="end" fs={12.5} c="var(--mut)" />
      <T x={622} y={148} t="系统分配短暂端口" a="start" fs={12.5} c="var(--mut)" />
    </Svg>
  );
};

const P2pFig = () => {
  const N = Array.from({ length: 36 }, (_, i) => i);
  return (
    <Plot h={240} x={[0, 35]} y={[0, 3.5]} xl="对等方数目 N" yl="最短分发时间（小时）" xt={[0, 5, 10, 15, 20, 25, 30, 35]} yt={[0, 1, 2, 3]} label="C/S 与 P2P 分发时间对比"
      lines={[{ p: N.map((n) => [n, n / 10]), c: "var(--w5)", t: "C/S：线性增长", at: 30, dx: -10 }, { p: N.map((n) => [n, n / (10 + n)]), t: "P2P：趋于上限 F/u", dy: 16 }]} />
  );
};

export const ch6: Chapter = {
  n: 6,
  t: "应用层",
  core: "应用进程之间遵循什么约定来完成一件具体的事？",
  how: "选择题考端口、运输层协议和报文含义，综合题常让你说清“访问一个网页发生了什么”。",
  secs: [
    {
      no: "6.1", t: "域名系统 DNS", lv: 3, b: [
        p("**DNS**（Domain Name System）把便于记忆的域名转换为 IP 地址，是**分布式**的联机数据库系统，采用 C/S 方式。查询一般用 **UDP 53**，响应过长或区域传送时用 TCP 53。"),
        fig("域名是逻辑概念，从右到左级别递减，不区分大小写。每个标号不超过 63 个字符，完整域名不超过 255 个字符。", <DnsTree />),
        table(["服务器", "职责"], [
          ["根域名服务器", "最高层次，知道所有顶级域名服务器的地址。共 13 个域名（a 到 m），借助任播部署了大量镜像"],
          ["顶级域名服务器 TLD", "管理该顶级域下注册的二级域名。TLD 是 Top Level Domain"],
          ["权限域名服务器", "负责一个**区**（zone），给出最终 IP 地址"],
          ["本地域名服务器", "不属于层次结构，主机的查询首先发给它，又称默认域名服务器"],
        ]),
        fig("最常见的组合：主机到本地服务器用递归查询，本地服务器对外用迭代查询。", <Seq who={["主机", "本地域名服务器", "根服务器", "顶级 com", "权限 abc.com"]} pad={74} row={32} slope={10} label="DNS 递归与迭代查询" msgs={[
          { f: 0, t: 1, m: "① 递归：y.abc.com？" }, { f: 1, t: 2, m: "② 迭代查询" }, { f: 2, t: 1, m: "③ 去问 com 的服务器", dash: true }, { f: 1, t: 3, m: "④ 迭代查询" }, { f: 3, t: 1, m: "⑤ 去问 abc.com 的服务器", dash: true }, { f: 1, t: 4, m: "⑥ 迭代查询" }, { f: 4, t: 1, m: "⑦ IP 地址是…", dash: true }, { f: 1, t: 0, m: "⑧ 结果", dash: true },
        ]} />),
        table(["", "递归查询", "迭代查询"], [
          ["谁来继续问", "被问的服务器替你继续查", "被问的服务器只告诉你下一步问谁"],
          ["返回内容", "最终结果或报错", "结果，或下一个服务器地址"],
          ["常用在", "主机 → 本地域名服务器", "本地域名服务器 → 其他服务器"],
        ]),
        quant(["DNS 解析时间（全部迭代，无缓存）= RTT_{主机–本地} + ∑ RTT_{本地–各级}"], [], "**高速缓存**能省去大部分查询。域名服务器和主机都有缓存，每项有生存时间 TTL。最好情况主机缓存命中，不发任何报文；最坏情况本地服务器要发 3 次迭代查询（三级域名）。"),
        table(["资源记录类型", "含义"], [["A / AAAA", "域名 → IPv4 / IPv6 地址"], ["CNAME", "别名 → 规范名，CDN 常用"], ["NS", "该域由哪个域名服务器负责"], ["MX", "该域的邮件服务器"], ["PTR", "IP → 域名（反向解析）"]]),
        trap("域名的“点”与 IP 地址的“点”没有对应关系。一个域名可对应多个 IP，一个 IP 也可有多个域名。"),
      ],
    },
    {
      no: "6.2", t: "文件传送 FTP 与远程终端 TELNET", lv: 2, b: [
        fig("FTP 使用两条并行的 TCP 连接，控制信息**带外**传送。", <FtpFig />),
        table(["数据连接方式", "谁发起", "服务器端口"], [
          ["主动 PORT", "服务器连客户，客户告知自己的端口", "20"],
          ["被动 PASV", "客户连服务器，便于穿过客户侧防火墙", "服务器随机开放的端口"],
        ]),
        table(["", "FTP", "TFTP"], [
          ["全拼", "File Transfer Protocol", "Trivial File Transfer Protocol 简单文件传送协议"],
          ["运输层", "TCP 21 / 20", "UDP 69"],
          ["可靠性", "由 TCP 保证", "自己实现停等，每块 512 B 数据，末块不足 512 表示结束"],
          ["功能", "鉴别、列目录、多种类型", "只传文件，不能列目录、无鉴别"],
        ]),
        ul("FTP 是**有状态**协议，控制连接在会话期间一直打开。FTP 传文件会复制整个文件；NFS（Network File System，网络文件系统）允许只读写文件的一部分。", "**TELNET** 使用 TCP 23，用 NVT（Network Virtual Terminal，网络虚拟终端）格式屏蔽不同系统差异。它明文传输，已被 SSH（Secure Shell，TCP 22）取代。"),
        trap("数据连接的端口 20 只在**主动模式**下固定。题目默认考主动模式。"),
      ],
    },
    {
      no: "6.3", t: "万维网 WWW 与 HTTP", lv: 3, b: [
        p("万维网用三个工具解决三个问题：**URL**（Uniform Resource Locator，统一资源定位符）标识文档，**HTTP**（HyperText Transfer Protocol，超文本传送协议）传送文档，**HTML**（HyperText Markup Language，超文本标记语言）显示文档。"),
        p("URL 格式：`<协议>://<主机>:<端口>/<路径>`。HTTP 使用 TCP 80，HTTPS 使用 443。HTTP 本身**无连接、无状态**。"),
        code("GET /dir/index.html HTTP/1.1        ← 请求行：方法 URL 版本\nHost: www.example.com                ← 首部行\nConnection: keep-alive\nUser-Agent: Mozilla/5.0\nCookie: id=1678\n                                     ← 空行，首部结束\n（实体主体，GET 通常没有）\n\nHTTP/1.1 200 OK                      ← 状态行：版本 状态码 短语\nContent-Type: text/html\nContent-Length: 5120\nSet-Cookie: id=1678\n\n<html> … </html>", "请求报文与响应报文只有第一行不同。每行以 CRLF 结尾，全部是 ASCII 文本。"),
        table(["方法", "作用"], [["GET", "请求读取 URL 标识的信息"], ["HEAD", "只读取首部，用于测试"], ["POST", "提交数据（如表单）"], ["PUT", "在指明的 URL 下存储文档"], ["DELETE", "删除 URL 标识的资源"], ["CONNECT", "用于代理服务器建立隧道"]]),
        table(["状态码", "类别", "常见"], [["1xx", "通知", "101 切换协议"], ["2xx", "成功", "200 OK，202 Accepted"], ["3xx", "重定向", "301 永久移动，302 临时，304 未修改（用缓存）"], ["4xx", "客户差错", "400 请求错误，403 禁止，404 找不到"], ["5xx", "服务器差错", "500 内部错误，502 网关错误，503 不可用"]]),
        h("连接方式与页面加载时间"),
        quant(["取一个文档 = 2·RTT + 文档传输时间"], [], "第 1 个 RTT 用于 TCP 握手的前两次，第 2 个 RTT 用于请求与响应（请求随第三次握手一起发出）。"),
        fig("取一个 HTML 和其中引用的 10 个小图片，忽略传输时间和 DNS。", <HttpBars />),
        table(["版本", "关键特性", "运输层"], [
          ["HTTP/1.0", "非持续连接，每个对象新建一次 TCP", "TCP"],
          ["HTTP/1.1", "默认持续连接，支持流水线，有队头阻塞；增加 Host 首部", "TCP"],
          ["HTTP/2", "二进制分帧、多路复用、首部压缩（HPACK）、服务器推送", "TCP"],
          ["HTTP/3", "基于 **QUIC**，消除运输层队头阻塞，1-RTT 或 0-RTT 建连，内置加密", "**UDP**"],
        ]),
        eg("网页含一个 HTML（很小）和 6 个小图片，RTT = 50 ms，DNS 已缓存，忽略传输时间。HTTP/1.1 非流水线持续连接与非持续串行连接各需多久？", ["持续：建连加取 HTML 用 2 RTT，6 个图片各 1 RTT，共 8 RTT。", "非持续：7 个对象各 2 RTT，共 14 RTT。"], "400 ms；700 ms"),
        h("Cookie、代理与 CDN"),
        ul("**Cookie**：在无状态的 HTTP 上保存状态。服务器用 `Set-Cookie` 下发识别码，浏览器之后用 `Cookie` 首部带回。", "**代理服务器**（万维网高速缓存）：代表浏览器发请求，命中则直接返回，减少访问时延和出口流量。用条件 GET（`If-Modified-Since`）验证新鲜度，未修改返回 304。", "**CDN**（Content Delivery Network，内容分发网络）：把内容复制到各地边缘结点，靠 DNS 把用户导向最近结点，缩短**传播时延**。"),
        quant(["平均时延 = h·T_{缓存} + (1 − h)·(T_{缓存} + T_{源})"], [["h", "缓存命中率"]], "命中率 0.4 时，出口链路流量降为原来的 60%，若链路原先接近饱和，排队时延会明显下降。"),
        table(["文档类型", "内容何时生成", "在哪运行"], [["静态文档", "写好后不变", "—"], ["动态文档", "浏览器访问时由服务器程序（CGI 等）创建", "服务器端"], ["活动文档", "把程序副本发到浏览器，能连续更新屏幕", "浏览器端，如 JavaScript"]]),
      ],
    },
    {
      no: "6.4", t: "电子邮件", lv: 2, b: [
        p("电子邮件系统由三部分组成：**用户代理 UA**（User Agent）、**邮件服务器**、**邮件协议**。地址格式为 `用户名@邮件服务器域名`。"),
        fig("发信用 SMTP（推），收信用 POP3 或 IMAP（拉）。", <MailFig />),
        table(["协议", "全拼", "端口", "特点"], [
          ["SMTP", "Simple Mail Transfer Protocol 简单邮件传送协议", "TCP 25", "只能传 7 位 ASCII 码；三阶段：连接建立、邮件传送、连接释放"],
          ["POP3", "Post Office Protocol v3 邮局协议", "TCP 110", "下载到本地，默认从服务器删除；简单"],
          ["IMAP4", "Internet Message Access Protocol 网际报文存取协议", "TCP 143", "联机操作服务器上的邮箱，多设备同步，可只读首部"],
          ["MIME", "Multipurpose Internet Mail Extensions 通用互联网邮件扩充", "—", "**不是传送协议**，而是把非 ASCII 内容转成 7 位 ASCII，扩充了首部字段"],
        ]),
        table(["MIME 编码", "规则", "开销"], [["Base64", "每 3 字节（24 位）分成 4 组 6 位，各用一个可打印字符表示，不足补 =", "约增加 1/3"], ["Quoted-printable", "可打印字符不变；其他字节写成 = 加两位十六进制", "适合少量非 ASCII"]]),
        eg("3072 字节的二进制文件用 Base64 编码，且每发完 80 字节插入 CR 和 LF 两个字节。一共发送多少字节？", ["Base64 后：3072 × 4 ÷ 3 = 4096 B。", "4096 ÷ 80 = 51.2，插入 52 次（末尾不足 80 的部分也加）得 104 B。"], "4200 字节"),
        trap("SMTP 命令序列：HELO → MAIL FROM → RCPT TO → DATA → QUIT。SMTP 不使用中间服务器转发。"),
      ],
    },
    {
      no: "6.5", t: "动态主机配置 DHCP", lv: 2, b: [
        p("**DHCP**（Dynamic Host Configuration Protocol）提供即插即用连网。新主机可自动得到 **IP 地址、子网掩码、默认路由器、DNS 服务器地址**。服务器用 **UDP 67**，客户用 **UDP 68**。"),
        fig("四步记作 D-O-R-A。四个报文都可能用广播，因为客户还没有 IP 地址。", <Seq who={["DHCP 客户（UDP 68）", "DHCP 服务器（UDP 67）"]} pad={190} row={42} label="DHCP 工作过程" msgs={[
          { f: 0, t: 1, m: "DHCPDISCOVER 发现", s: "源 0.0.0.0，目的 255.255.255.255" }, { f: 1, t: 0, m: "DHCPOFFER 提供", s: "可能有多个服务器响应", dash: true }, { f: 0, t: 1, m: "DHCPREQUEST 请求", s: "仍广播，告知其他服务器未被选中" }, { f: 1, t: 0, m: "DHCPACK 确认", s: "含租用期", dash: true },
        ]} />),
        ul("地址有**租用期 T**：到 0.5T 时向原服务器请求续租；到 0.875T 仍未成功则广播请求；到期必须停止使用。", "每个网络不必都有 DHCP 服务器，可用 **DHCP 中继代理**以单播方式转发给远处的服务器。"),
        trap("DHCP 是应用层协议，基于 UDP。它无法用 TCP，因为没有 IP 地址就不能建立连接，也不能广播。"),
      ],
    },
    {
      no: "6.6", t: "简单网络管理 SNMP", lv: 1, b: [
        p("**SNMP**（Simple Network Management Protocol）使用 UDP。代理进程在 **161** 端口接收请求，管理站在 **162** 端口接收 trap（陷阱）。"),
        table(["组成", "全拼", "作用"], [["SNMP", "Simple Network Management Protocol", "规定管理站与代理交换的分组格式"], ["SMI", "Structure of Management Information 管理信息结构", "规定对象如何命名、数据类型、编码（BER）"], ["MIB", "Management Information Base 管理信息库", "被管对象的集合，每个设备维护"]]),
        qual("可类比编程：SMI 相当于语法规则，MIB 相当于变量声明，SNMP 相当于对变量的读写语句。"),
      ],
    },
    {
      no: "6.7", t: "P2P 文件分发", lv: 2, b: [
        quant([
          "T_{CS} ≥ max{ [[N·F||u_{s}]], [[F||d_{min}]] }",
          "T_{P2P} ≥ max{ [[F||u_{s}]], [[F||d_{min}]], [[N·F||u_{s} + ∑u_{i}]] }",
        ], [["F", "文件长度（bit）"], ["N", "对等方数目"], ["u_{s}", "服务器上传速率"], ["u_{i}", "第 i 个对等方上传速率"], ["d_{min}", "最慢对等方的下载速率"]], "C/S 的时间随 N 线性增长；P2P 每来一个对等方也带来一份上传能力，时间有上限。"),
        fig("设每个对等方上传速率 u，F/u = 1 小时，u_{s} = 10u，下载不是瓶颈。", <P2pFig />),
        eg("F = 15 Gbit，u_{s} = 30 Mb/s，d = 2 Mb/s，每个对等方上传 300 kb/s，N = 100。求两种方式的最短分发时间。", ["C/S：100 × 15 G ÷ 30 M = 50 000 s；15 G ÷ 2 M = 7500 s，取大者。", "P2P：15 G ÷ 30 M = 500 s；7500 s；1500 G ÷ (30 M + 100 × 0.3 M) = 25 000 s，取大者。"], "C/S 50 000 s；P2P 25 000 s"),
        ul("**集中目录服务器**：Napster，有单点故障。", "**全分布式**：Gnutella，用洪泛查询，通信量大。", "**BitTorrent**：文件分成 256 KB 的文件块，由追踪器（tracker）管理洪流；策略是**最稀有的优先**和**一报还一报**。", "**DHT**（Distributed Hash Table，分布式散列表）：如 Chord，查找复杂度 O(log N)。"),
      ],
    },
    {
      no: "6.8", t: "套接字编程接口", lv: 2, b: [
        p("**API**（Application Programming Interface，应用编程接口）是应用程序与操作系统的接口，**套接字**是最常用的网络 API。对软件工程专业，这一节最能把协议和代码对应起来。"),
        fig("面向连接的调用顺序。`connect()` 触发三次握手，`accept()` 返回一个新的套接字专门服务该客户。", <SockFig />),
        code("# 服务器                                  # 客户\nfrom socket import *                      from socket import *\ns = socket(AF_INET, SOCK_STREAM)          c = socket(AF_INET, SOCK_STREAM)\ns.bind(('', 12000))                       c.connect(('127.0.0.1', 12000))\ns.listen(5)                               c.send(b'hello')\nwhile True:                               print(c.recv(1024))\n    conn, addr = s.accept()               c.close()\n    data = conn.recv(1024)\n    conn.send(data.upper())\n    conn.close()", "SOCK_STREAM 对应 TCP，SOCK_DGRAM 对应 UDP。UDP 服务器不需要 listen 和 accept，直接 recvfrom / sendto。"),
        qual("并发服务器为每个连接创建从属套接字和线程（或用 I/O 多路复用），主套接字继续监听。所有连接的服务器端口相同，靠四元组区分。", "TCP 是字节流，`recv()` 一次返回的字节数不确定，应用要自己处理“粘包”：定长、分隔符或长度前缀。"),
      ],
    },
    {
      no: "6.9", t: "综合：访问一个网页的全过程", lv: 3, b: [
        p("这道题串起全书。假设主机刚接入以太网，在浏览器输入 `http://www.example.com/`。"),
        table(["顺序", "动作", "协议", "说明"], [
          ["1", "获取本机配置", "DHCP → UDP → IP → 以太网", "得到 IP、掩码、网关、DNS 地址"],
          ["2", "查网关的 MAC", "ARP", "DNS 服务器通常不在本网，先要把帧发给网关"],
          ["3", "解析域名", "DNS → UDP 53", "递归加迭代，得到 Web 服务器 IP"],
          ["4", "建立连接", "TCP 三次握手", "目的端口 80。HTTPS 还要 TLS 握手，端口 443"],
          ["5", "发请求", "HTTP GET", "封装为报文段 → 数据报 → 帧"],
          ["6", "逐跳转发", "IP、OSPF / BGP、ARP", "路由器查转发表，每跳更换 MAC，TTL 减 1；出口处 NAT 改源地址"],
          ["7", "返回响应", "HTTP 200", "慢开始逐步增大窗口"],
          ["8", "渲染与后续请求", "HTTP", "解析 HTML，再取图片、样式、脚本"],
          ["9", "释放连接", "TCP 四次挥手", "持续连接会保留一段时间"],
        ]),
        must("答题模板：**DHCP、ARP、DNS、TCP、HTTP** 五个协议按顺序出现，再补充 IP 转发与路由。"),
        quant(["首次打开时间 ≈ T_{DNS} + RTT_{TCP} + RTT_{TLS} + RTT_{HTTP} + 传输时间"], [], "HTTP 明文：DNS + 2 RTT。HTTPS 用 TLS 1.3：DNS + 3 RTT。HTTP/3 首次：DNS + 2 RTT，恢复会话时 0-RTT 可省一个。"),
      ],
    },
  ],
};
