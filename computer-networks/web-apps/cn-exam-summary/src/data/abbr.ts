import type { Abbr } from "../lib/types";

/** 每行：缩写|英文全拼|中文|解释。按章分组 */
const RAW: Record<number, string> = {
  1: `ARPANET|Advanced Research Projects Agency Network|阿帕网|1969 年的分组交换网，互联网前身
ISP|Internet Service Provider|互联网服务提供者|向用户提供接入、拥有地址块和线路的公司
IXP|Internet eXchange Point|互联网交换点|让两个网络直接相连交换分组
RFC|Request For Comments|请求评论|互联网标准文档的发布形式
IETF|Internet Engineering Task Force|互联网工程部|制定互联网标准的组织
ISO|International Organization for Standardization|国际标准化组织|提出 OSI 参考模型
OSI|Open Systems Interconnection|开放系统互连|七层参考模型
TCP/IP|Transmission Control Protocol / Internet Protocol|传输控制协议/网际协议|互联网协议族，事实标准
PDU|Protocol Data Unit|协议数据单元|对等层之间传送的数据单位
SDU|Service Data Unit|服务数据单元|相邻层之间交换的数据单位
SAP|Service Access Point|服务访问点|相邻层实体交换信息的地方，如端口、协议字段
PAN|Personal Area Network|个人区域网|约 10 m 范围
LAN|Local Area Network|局域网|约 1 km 范围，多用广播技术
MAN|Metropolitan Area Network|城域网|5 到 50 km
WAN|Wide Area Network|广域网|几十到几千 km，核心部分
AN|Access Network|接入网|把端系统连到 ISP 的第一个路由器
C/S|Client / Server|客户/服务器|客户请求，服务器响应
P2P|Peer-to-Peer|对等连接|通信双方地位平等
RTT|Round-Trip Time|往返时间|发出数据到收到确认的时间
QoS|Quality of Service|服务质量|时延、抖动、丢失率、吞吐量等的总称
WWW|World Wide Web|万维网|分布式超媒体系统，是互联网上的应用`,
  2: `NRZ|Non-Return to Zero|不归零编码|高低电平代表 1 和 0，无自同步
RZ|Return to Zero|归零编码|每位中间回到零电平
AM / ASK|Amplitude Modulation / Amplitude Shift Keying|调幅/幅移键控|用振幅区分码元
FM / FSK|Frequency Modulation / Frequency Shift Keying|调频/频移键控|用频率区分码元
PM / PSK|Phase Modulation / Phase Shift Keying|调相/相移键控|用初相位区分码元
QAM|Quadrature Amplitude Modulation|正交振幅调制|振幅与相位联合调制
QPSK|Quadrature Phase Shift Keying|正交相移键控|4 种相位，每码元 2 bit
S/N|Signal-to-Noise ratio|信噪比|信号与噪声平均功率之比
UTP|Unshielded Twisted Pair|非屏蔽双绞线|局域网最常用的线缆
STP（线缆）|Shielded Twisted Pair|屏蔽双绞线|带金属屏蔽层的双绞线
FDM|Frequency Division Multiplexing|频分复用|各用户占不同频带
TDM|Time Division Multiplexing|时分复用|各用户占固定时隙
STDM|Statistical Time Division Multiplexing|统计时分复用|按需动态分配时隙
WDM|Wavelength Division Multiplexing|波分复用|光的频分复用
DWDM|Dense Wavelength Division Multiplexing|密集波分复用|一根光纤复用几十路以上光载波
CDM|Code Division Multiplexing|码分复用|用正交码片区分用户
CDMA|Code Division Multiple Access|码分多址|多用户共享信道的码分技术
PCM|Pulse Code Modulation|脉冲编码调制|话音采样、量化、编码为 64 kb/s
SONET|Synchronous Optical Network|同步光纤网|美国的光传输标准
SDH|Synchronous Digital Hierarchy|同步数字系列|国际光传输标准
ADSL|Asymmetric Digital Subscriber Line|非对称数字用户线|利用电话线的宽带接入
HFC|Hybrid Fiber Coax|光纤同轴混合网|基于有线电视网的接入
FTTH|Fiber To The Home|光纤到户|光纤接入方式
PON|Passive Optical Network|无源光网络|不需供电的光分配网
OLT|Optical Line Terminal|光线路终端|PON 的局端设备
ONU|Optical Network Unit|光网络单元|PON 的用户端设备`,
  3: `MTU|Maximum Transfer Unit|最大传送单元|帧数据部分的长度上限
CRC|Cyclic Redundancy Check|循环冗余检验|模 2 除法检错方法
FCS|Frame Check Sequence|帧检验序列|帧尾部的冗余码
BER|Bit Error Rate|误码率|差错比特占总比特的比率
PPP|Point-to-Point Protocol|点对点协议|用户与 ISP 之间的链路层协议
LCP|Link Control Protocol|链路控制协议|PPP 中建立、配置链路
NCP|Network Control Protocol|网络控制协议|PPP 中支持不同网络层协议
PPPoE|PPP over Ethernet|以太网上的点对点协议|宽带拨号常用
PAP|Password Authentication Protocol|口令鉴别协议|PPP 鉴别，两次握手，明文口令
CHAP|Challenge-Handshake Authentication Protocol|口令握手鉴别协议|PPP 鉴别，三次握手，较安全
HDLC|High-level Data Link Control|高级数据链路控制|面向比特的链路协议，用零比特填充
LLC|Logical Link Control|逻辑链路控制|局域网链路层上子层
MAC|Medium Access Control|媒体接入控制|局域网链路层下子层；MAC 地址即硬件地址
OUI|Organizationally Unique Identifier|组织唯一标识符|MAC 地址前 24 位
NIC|Network Interface Card|网络接口卡|网络适配器，即网卡
CSMA/CD|Carrier Sense Multiple Access with Collision Detection|载波监听多点接入/碰撞检测|半双工以太网的协议
SFD|Start Frame Delimiter|帧开始定界符|前导码最后一个字节
STP（协议）|Spanning Tree Protocol|生成树协议|消除交换机环路
VLAN|Virtual Local Area Network|虚拟局域网|与物理位置无关的逻辑广播域
VID|VLAN Identifier|VLAN 标识符|12 位，标记帧属于哪个 VLAN
SOH / EOT|Start Of Header / End Of Transmission|首部开始/传输结束|帧定界控制字符
ARQ|Automatic Repeat reQuest|自动重传请求|确认加超时重传的可靠传输机制`,
  4: `IP|Internet Protocol|网际协议|网络层核心协议
ARP|Address Resolution Protocol|地址解析协议|由 IP 地址找 MAC 地址
ICMP|Internet Control Message Protocol|网际控制报文协议|差错报告与询问
IGMP|Internet Group Management Protocol|网际组管理协议|多播组成员管理
CIDR|Classless Inter-Domain Routing|无分类域间路由选择|任意长度前缀的编址
VLSM|Variable Length Subnet Mask|变长子网掩码|按需划分不同大小的子网
TTL|Time To Live|生存时间|IP 数据报可经过的最大跳数
DF / MF|Don't Fragment / More Fragment|不能分片/还有分片|IP 首部的分片标志
PING|Packet InterNet Groper|分组网间探测|用 ICMP 回送报文测连通性
AS|Autonomous System|自治系统|单一管理下的一组路由器
IGP|Interior Gateway Protocol|内部网关协议|AS 内部的路由协议，如 RIP、OSPF
EGP|External Gateway Protocol|外部网关协议|AS 之间的路由协议，如 BGP-4
RIP|Routing Information Protocol|路由信息协议|距离向量，最多 15 跳
OSPF|Open Shortest Path First|开放最短路径优先|链路状态，Dijkstra 算法
BGP|Border Gateway Protocol|边界网关协议|路径向量，AS 之间
LSA|Link State Advertisement|链路状态通告|OSPF 洪泛的内容
NAT|Network Address Translation|网络地址转换|私有地址与公网地址互换
NAPT|Network Address and Port Translation|网络地址与端口转换|多主机共用一个公网地址
VPN|Virtual Private Network|虚拟专用网|公网上用隧道构成的专用网
SDN|Software Defined Network|软件定义网络|控制平面集中，数据平面流表转发
MPLS|MultiProtocol Label Switching|多协议标记交换|用短标记做快速转发
TCAM|Ternary Content Addressable Memory|三态内容可寻址存储器|硬件最长前缀匹配
PIM|Protocol Independent Multicast|协议无关多播|多播路由协议
IPv6|Internet Protocol version 6|网际协议第 6 版|128 位地址，40 字节基本首部
IANA|Internet Assigned Numbers Authority|互联网号码分配机构|分配地址、端口、协议号`,
  5: `TCP|Transmission Control Protocol|传输控制协议|面向连接的可靠字节流
UDP|User Datagram Protocol|用户数据报协议|无连接、尽最大努力交付
GBN|Go-Back-N|后退 N 帧|累积确认，出错后全部重传
SR|Selective Repeat|选择重传|只重传出错的分组
MSS|Maximum Segment Size|最大报文段长度|TCP 数据字段的上限
MSL|Maximum Segment Lifetime|最长报文段寿命|建议 2 分钟，TIME-WAIT 等 2MSL
RTO|Retransmission Time-Out|超时重传时间|平滑 RTT 加上 4 倍的偏差
SACK|Selective ACKnowledgment|选择确认|TCP 选项，告知已收到的不连续块
SYN|SYNchronize|同步标志|建立连接时同步序号
FIN|FINish|终止标志|请求释放连接
RST|ReSeT|复位标志|异常中止或拒绝连接
PSH / URG|PuSH / URGent|推送/紧急标志|尽快交付/紧急数据
cwnd|congestion window|拥塞窗口|发送方估计的网络承受量
rwnd|receiver window|接收窗口|接收方通告的可用缓存
ssthresh|slow start threshold|慢开始门限|慢开始与拥塞避免的分界
AIMD|Additive Increase Multiplicative Decrease|加法增大乘法减小|TCP 拥塞避免的总策略
AQM|Active Queue Management|主动队列管理|队列未满时提前丢弃
RED|Random Early Detection|随机早期检测|AQM 的一种实现
ECN|Explicit Congestion Notification|显式拥塞通知|路由器标记而不丢弃分组
PAWS|Protect Against Wrapped Sequence numbers|防止序号绕回|用时间戳区分新旧序号`,
  6: `DNS|Domain Name System|域名系统|域名到 IP 地址的分布式数据库
TLD|Top Level Domain|顶级域|com、cn、org 等
FTP|File Transfer Protocol|文件传送协议|控制连接 21，数据连接 20
TFTP|Trivial File Transfer Protocol|简单文件传送协议|UDP 69，停等方式
NFS|Network File System|网络文件系统|联机访问远程文件的一部分
TELNET|TErminaL NETwork|远程终端协议|TCP 23，明文
NVT|Network Virtual Terminal|网络虚拟终端|TELNET 的统一格式
SSH|Secure Shell|安全外壳|加密的远程登录，TCP 22
URL|Uniform Resource Locator|统一资源定位符|协议、主机、端口、路径
HTTP|HyperText Transfer Protocol|超文本传送协议|TCP 80，无状态
HTTPS|HyperText Transfer Protocol Secure|安全超文本传送协议|HTTP over TLS，端口 443
HTML|HyperText Markup Language|超文本标记语言|网页的结构描述
CSS|Cascading Style Sheets|层叠样式表|网页的外观描述
CGI|Common Gateway Interface|通用网关接口|服务器调用程序生成动态文档
QUIC|Quick UDP Internet Connections|快速 UDP 互联网连接|HTTP/3 的运输基础，标准中已作为专名使用
CDN|Content Delivery Network|内容分发网络|就近提供内容副本
UA|User Agent|用户代理|邮件客户端或浏览器
SMTP|Simple Mail Transfer Protocol|简单邮件传送协议|TCP 25，推送邮件
POP3|Post Office Protocol version 3|邮局协议第 3 版|TCP 110，下载邮件
IMAP|Internet Message Access Protocol|网际报文存取协议|TCP 143，联机管理邮箱
MIME|Multipurpose Internet Mail Extensions|通用互联网邮件扩充|非 ASCII 内容的编码与类型
DHCP|Dynamic Host Configuration Protocol|动态主机配置协议|UDP 67、68，自动分配地址
BOOTP|BOOTstrap Protocol|引导程序协议|DHCP 的前身
SNMP|Simple Network Management Protocol|简单网络管理协议|UDP 161、162
SMI|Structure of Management Information|管理信息结构|被管对象的命名与编码规则
MIB|Management Information Base|管理信息库|被管对象集合
API|Application Programming Interface|应用编程接口|应用与系统之间的接口
DHT|Distributed Hash Table|分布式散列表|P2P 中的分布式查找`,
  7: `DoS / DDoS|(Distributed) Denial of Service|（分布式）拒绝服务|耗尽目标资源
MITM|Man-In-The-Middle|中间人攻击|在通信双方之间冒充对方
DES|Data Encryption Standard|数据加密标准|56 位密钥，已不安全
AES|Advanced Encryption Standard|高级加密标准|128、192、256 位密钥
RSA|Rivest–Shamir–Adleman|RSA 公钥算法|基于大数分解难题
ECC|Elliptic Curve Cryptography|椭圆曲线密码|更短密钥达到同等强度
DH|Diffie–Hellman|DH 密钥交换|公开信道上协商共享密钥
MD5|Message Digest 5|报文摘要算法第 5 版|128 位摘要，已不安全
SHA|Secure Hash Algorithm|安全散列算法|SHA-1 为 160 位，SHA-256 为 256 位
MAC（鉴别）|Message Authentication Code|报文鉴别码|带密钥的完整性校验
HMAC|Hash-based Message Authentication Code|散列报文鉴别码|用散列函数构造的 MAC
KDC|Key Distribution Center|密钥分配中心|分配对称会话密钥
CA|Certification Authority|认证中心|签发公钥证书
PKI|Public Key Infrastructure|公钥基础结构|证书的签发、管理、验证体系
IPsec|IP Security|IP 安全协议族|网络层安全
AH|Authentication Header|鉴别首部|只鉴别不加密，协议号 51
ESP|Encapsulating Security Payload|封装安全有效载荷|鉴别加加密，协议号 50
SA|Security Association|安全关联|IPsec 的单向逻辑连接
IKE|Internet Key Exchange|互联网密钥交换|自动建立 SA
SSL|Secure Sockets Layer|安全套接字层|TLS 的前身，已废弃
TLS|Transport Layer Security|运输层安全|HTTPS 的基础
PGP|Pretty Good Privacy|优良保密协议|电子邮件加密与签名
IDS / IPS|Intrusion Detection / Prevention System|入侵检测/防御系统|报警/阻断攻击`,
  8: `RTP|Real-time Transport Protocol|实时运输协议|带序号与时间戳，基于 UDP
RTCP|RTP Control Protocol|实时运输控制协议|反馈传输质量
RTSP|Real-Time Streaming Protocol|实时流式协议|播放控制，带外协议
SIP|Session Initiation Protocol|会话发起协议|IP 电话信令
VoIP|Voice over IP|IP 电话|在 IP 网络上传话音
RSVP|Resource reSerVation Protocol|资源预留协议|综合服务用的信令
IntServ|Integrated Services|综合服务|按流预留资源
DiffServ|Differentiated Services|区分服务|按类别处理
DSCP|Differentiated Services Code Point|区分服务码点|DS 字段的前 6 位
PHB|Per-Hop Behavior|每跳行为|路由器对一类分组的处理方式
WFQ|Weighted Fair Queuing|加权公平排队|按权重分配带宽`,
  9: `WLAN|Wireless Local Area Network|无线局域网|802.11 系列标准
AP|Access Point|接入点|无线局域网的基站
BSS / ESS|Basic / Extended Service Set|基本/扩展服务集|一个 AP 的覆盖/多个 BSS 相连
SSID|Service Set Identifier|服务集标识符|无线网络名称
CSMA/CA|Carrier Sense Multiple Access with Collision Avoidance|载波监听多点接入/碰撞避免|无线局域网的 MAC 协议
RTS / CTS|Request / Clear To Send|请求/允许发送|预约信道，缓解隐蔽站问题
NAV|Network Allocation Vector|网络分配向量|虚拟载波监听的计时
SIFS|Short InterFrame Space|短帧间间隔|优先级最高，用于 ACK、CTS
DIFS|DCF InterFrame Space|分布协调功能帧间间隔|普通数据帧使用
DCF / PCF|Distributed / Point Coordination Function|分布/点协调功能|争用方式/集中轮询方式
WEP|Wired Equivalent Privacy|有线等效保密|早期 Wi-Fi 加密，已破解
WPA|Wi-Fi Protected Access|无线局域网受保护的接入|WPA2、WPA3 为后续版本
WPAN|Wireless Personal Area Network|无线个人区域网|蓝牙、ZigBee
WSN|Wireless Sensor Network|无线传感器网络|物联网常用
GSM|Global System for Mobile communications|全球移动通信系统|2G 标准
LTE|Long Term Evolution|长期演进|4G 技术，全 IP`,
};

export const ABBR: Abbr[] = Object.entries(RAW).flatMap(([ch, s]) =>
  s.split("\n").map((l) => {
    const [a, en, zh, d] = l.split("|");
    return { a, en, zh, d, ch: +ch };
  }),
);
