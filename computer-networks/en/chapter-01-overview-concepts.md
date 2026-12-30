# Chapter 1 Overview · Concepts

> This file only covers concepts, classifications, comparisons, and concept-question traps. The calculations are in a separate file: [chapter-01-overview-calculations.md](chapter-01-overview-calculations.md).

## 0. Map of the Whole Course

This course answers only one question: how data gets from one process on one device completely to one process on another device.

The course splits this path into 5 layers; each layer solves only one class of problem, and the lower layer provides services to the upper layer.

![Five-layer model: data units and encapsulation](../figures/ch01-five-layer-model.svg)

The eight chapters each correspond to one segment of this path:

| Chapter | Problem solved | Core content | Modern example |
| --- | --- | --- | --- |
| 1 Overview | Map of the whole course | Network concepts, three switching modes, three elements of a protocol, layered model, performance metrics | What steps opening a web page goes through |
| 2 Physical layer | How bits travel over a medium | Four characteristics, encoding and modulation, Nyquist criterion, Shannon formula, multiplexing, transmission media | Gigabit fiber, Wi-Fi 6/7, 5G |
| 3 Data link layer | How frames are transmitted between adjacent nodes | Framing, transparent transmission, CRC, PPP, CSMA/CD, Ethernet, switches, VLAN | Home switches, corporate VLANs, data-center Ethernet |
| 4 Network layer and IP | How addresses are assigned, how packets are forwarded | Classful IP, subnet mask, CIDR, route aggregation, longest prefix match, fragmentation, ARP, ICMP, NAT, VPN | Home routers, public and private addresses, cloud server security groups |
| 5 Routing protocols | How the routing table is computed | Hierarchical routing, AS, RIP, OSPF, BGP | Carrier interconnection, CDN scheduling, BGP routing incidents |
| 6 Transport layer and TCP | Process to process, reliable transmission | Ports, stop-and-wait, GBN/SR, TCP header, sequence and acknowledgment numbers, three-way handshake, four-way termination, UDP | Web page loading, games, live streaming |
| 7 Flow control and congestion control | Don't overwhelm the receiver or the network | Sliding window, zero window, persist timer, slow start, congestion avoidance, fast retransmit, fast recovery, ssthresh and cwnd | Download speed changes on weak networks |
| 8 Application layer | Protocols used directly by applications | DNS, HTTP, SMTP/POP3/IMAP, FTP, DHCP | Looking up DNS before opening a web page, sending and receiving mail, getting an IP when connecting to Wi-Fi |

## 1. Computer Network Concepts and Classification

A **computer network** is a collection of interconnected, autonomous computers.

- Interconnected: hosts can exchange information through links and switching nodes.
- Autonomous: each computer has its own CPU and operating system and can process tasks independently. In the early "host + terminal" systems, terminals only had input/output capability and no processing capability, so they were not autonomous computers.

Two major functions: connectivity and sharing.

Two words that are easy to confuse:

- internet: a generic term, a "network of networks" formed by multiple networks interconnected by routers.
- Internet (the Internet): a proper noun, specifically the global network using the TCP/IP protocol suite.

| Classification dimension | Common types | Examples |
| --- | --- | --- |
| Scope | PAN, LAN, MAN, WAN | Bluetooth earphones (PAN), campus network and home Wi-Fi (LAN), metropolitan network (MAN), cross-province/cross-country (WAN) |
| User | Public network, private network | Carrier broadband (public), bank and government internal networks (private) |
| Topology | Bus, star, ring, tree, mesh | Modern home Wi-Fi is a star, with all devices connected to the router |
| Transmission technology | Broadcast, point-to-point | Shared Ethernet and Wi-Fi are broadcast; PPP leased lines are point-to-point |

| Time | Event |
| --- | --- |
| 1969 | ARPANET goes into operation, the first packet-switched network |
| 1983 | TCP/IP becomes the standard protocol of ARPANET; this year is usually regarded as the birth of the Internet |
| 1985 | NSFNET is established, connecting five U.S. supercomputer centers and expanding to universities and research institutions |
| 1991 | The first World Wide Web (WWW) server and browser appear |
| 1994 | China achieves full-function connection to the international Internet |
| 1995 | NSFNET is retired, and commercialization of the Internet begins in full |

## 2. Composition of the Internet and the Three Switching Modes

At a macro level, the Internet is divided into the edge part and the core part.

The **edge part** is all hosts connected to the Internet (end systems). There are two categories of communication between end systems:

- Client/Server (C/S): the client actively initiates a request; the server passively waits and responds. A browser visiting Bilibili or a phone app calling an API are both of this type.
- Peer-to-Peer (P2P): each host is both a client and a server, and they are peers. BitTorrent and blockchain nodes belong to this type; WeChat file transfer within the same LAN also uses P2P.

What actually communicates is a **process** inside the host, not the whole machine. The port in Chapter 6 is exactly the numbering assigned to processes.

The **core part** consists of routers and links, and its task is to deliver packets from the source host to the destination host. The core uses packet switching. The three switching modes compare as follows:

| Switching mode | Transmission unit | Connection established in advance? | Resource usage | Delay characteristics | Typical scenario |
| --- | --- | --- | --- | --- | --- |
| Circuit switching | Bit stream | Yes: establish connection, transmit, release connection | Exclusively occupies the end-to-end link during communication | Low and stable delay; connection setup is slow | Traditional telephone network PSTN |
| Message switching | Complete message | No, store-and-forward hop by hop | Occupied segment by segment; the whole message is received before forwarding | Large delay for large messages | Early telegraph |
| Packet switching | Packet (header + data part) | Datagram: no connection; virtual circuit: logical connection first | Occupied segment by segment; links are shared | Relatively low delay; possible out-of-order and jitter | Internet |

- Circuit switching: a connection is established before communication, and the resources of this path are exclusively occupied by this call during the call. Computer data is mostly bursty: a sudden burst, then idle for the rest of the time; with circuit switching, line utilization is often below 10%, even below 1%.
- Message switching: no connection is established in advance; store-and-forward is done in units of the whole message. Each intermediate node must receive the complete message, put it in a buffer, and then forward it to the next hop. Large messages occupy buffers for a long time, and later messages have to wait.
- Packet switching: long messages are cut into equal-length data segments, each with a header added to form a packet; routers forward by the destination address in the header, and the receiver strips the header and reassembles by sequence number. High link utilization and flexible: when a node fails, traffic can take a detour; the cost is header overhead, possible out-of-order delivery, and delay jitter.

Packet switching has two organizational forms:

- Datagram: each packet is routed independently and may take a different path. IP is a datagram service.
- Virtual circuit: a logical connection is established first, all packets travel along the same path, and the connection is released at the end. ATM and Frame Relay belong to this type; modern MPLS has a similar idea [Extension · not on the exam].

Conclusions frequently tested:

- For continuous transmission of a large amount of data, where transmission time is much greater than connection setup time: circuit switching has a faster transmission rate.
- For bursty data: message switching and packet switching do not allocate bandwidth in advance, so channel utilization is higher.
- Packets are shorter than messages: packet switching has lower delay and better flexibility than message switching.

Modern scenario: when you watch a video on Bilibili, the server does not pull a dedicated line just for you. The video is cut into many packets; each packet finds its own path, possibly taking different routes, and is reassembled by sequence number in your player's buffer.

## 3. Protocols and Standards

Hardware being connected does not mean the two sides can understand each other. A USB-C cable can charge, carry data, and carry video; what it actually does is decided by the protocol. Two people on a phone call have a connected line, but if one only speaks Chinese and the other only English, they still cannot communicate.

A network protocol is a complete set of rules that both communicating parties follow. Its three elements are:

| Element | Chinese term | What it governs | Example |
| --- | --- | --- | --- |
| Syntax | Grammar | Data format, encoding, field order | The first 4 bits of the IP header are the version number; an HTTP request line is `GET /index.html HTTP/1.1` |
| Semantics | Meaning | The meaning of fields and what action to take upon receipt | TCP SYN=1 means a request to establish a connection; HTTP 404 means the resource does not exist |
| Timing | Timing | The order of events, speed matching | The three-way handshake must be SYN first, then SYN+ACK, finally ACK |

- RFC (Request for Comments) is the vehicle for Internet technical documents, maintained by organizations such as the IETF, numbered RFCxxxx.
- Not all RFCs are formal standards. RFCs are divided into the standards track and non-standards track (Informational, Experimental, Historic, etc.).
- Standards track: Internet Draft → Proposed Standard → Internet Standard (recorded as STDxx).

## 4. Layered Architecture

For two hosts to transfer one file, seven things need to be handled: there is a path to transmit data; activate this path; let the network identify the receiver; confirm the other side is powered on and connected; confirm the other side is ready to receive and store; convert when file formats are incompatible; handle errors and accidents to guarantee the correct file is received.

It is too complex for one machine to do all of this. Layering groups these problems: each layer depends only on the services provided by the lower layer and provides a simpler interface to the upper layer. The benefits are that layers can be implemented and replaced independently (swap Wi-Fi for 5G and the applications above do not change), standardization is easier, and faults can be isolated layer by layer.

Common terms:

- Entity: a hardware or software process in each layer that can send or receive information.
- Peer entity: entities at the same layer in different nodes.
- Protocol: communication rules between peer entities, horizontal.
- Service: functions provided by a lower layer to the adjacent upper layer, vertical.
- Interface and service access point (SAP): the boundary where two adjacent layers interact.
- PDU = SDU + PCI: SDU is the data handed down by the upper layer, PCI is the control information added by this layer, and PDU is the data unit exchanged between peer layers.
- Four types of service primitives: Request, Indication, Response, Confirm.

Three models:

- OSI seven layers (legal standard, de jure): physical layer, data link layer, network layer, transport layer, session layer, presentation layer, application layer. The lower three layers are the communication subnet, the upper three are the resource subnet, and the transport layer bridges the two.
- TCP/IP four layers (de facto standard): network interface layer, internet layer, transport layer, application layer.
- Five layers for teaching: physical layer, data link layer, network layer, transport layer, application layer. The network interface layer is split into the physical layer and the data link layer to make layer-by-layer teaching easier.

Why OSI failed:

- The TCP/IP-based Internet had already been running successfully worldwide first.
- OSI produced the model first and the protocols later, lacked commercial drive, and was out of touch with the market.
- Protocol implementations were complex and inefficient, and equipment costs were high.
- The standardization cycle was too long, and products could not reach the market in time.
- The layering was not very reasonable; some functions appeared repeatedly in multiple layers.

| Layer | One-sentence task | Data unit | Typical protocols and devices | Everyday analogy |
| --- | --- | --- | --- | --- |
| Application layer | Support specific network applications | message | HTTP, DNS, SMTP, FTP | The content of the letter you write |
| Transport layer | Process-to-process end-to-end communication | TCP segment; UDP user datagram | TCP, UDP | Writing the recipient's room number on the envelope |
| Network layer | Host-to-host: addressing, routing, forwarding | IP datagram (packet) | IP, ICMP; routers | A sorting center choosing routes by address |
| Data link layer | Transmit frames between adjacent nodes | frame | Ethernet, PPP; switches | Carrying the parcel from station A to station B |
| Physical layer | Transmit bits over the medium | bit | Twisted pair, fiber, radio; hubs | The roads and flight routes themselves |

Note the boundaries of the three scopes: the data link layer handles adjacent node to adjacent node, the network layer handles host to host, and the transport layer handles process to process. Each layer is one scope larger than the previous one; the exam likes to test this.

Highest layer at which devices work: hub layer 1, switch layer 2, router layer 3.

Encapsulation process:

```text
Sender                              Receiver
Application layer  data                    →  message  → Application layer
Transport layer    data + H4               →  segment  → Transport layer
Network layer      segment + H3            →  datagram → Network layer
Link layer         datagram + H2 + T2      →  frame    → Link layer
Physical layer     bit stream              →  bit stream → Physical layer
```

In the middle, a router only decapsulates up to the network layer: it receives a frame, strips the link-layer header and trailer, looks up the routing table by destination IP, and re-encapsulates it into a frame for the next link before sending it out. A switch only looks at the link-layer MAC address.

Cloud computing and edge computing (courseware 1.4.4):

- Cloud computing: computing and storage are concentrated in remote data centers, and users obtain them on demand.
- Edge computing: part of the computation is pushed down to edge nodes close to users (base stations, equipment rooms, the router side), suitable for low-latency scenarios.
- The two are complementary: the cloud handles global storage, long-term analysis, and training; the edge handles real-time, high-frequency, local tasks. Autonomous driving, cloud gaming, and video calls are typical scenarios.

## 5. Performance Metrics (Concepts)

| Metric | Meaning | Unit | Common mistake |
| --- | --- | --- | --- |
| Data rate | Number of bits sent per second | bit/s | 1 Byte = 8 bit; the numeral base differs between data amount and data rate |
| Bandwidth | Analog: highest frequency minus lowest frequency; digital: highest data rate of the link | Hz or bit/s | Bandwidth is a capability upper bound, not the actual speed |
| Throughput | Actual amount of data passing per unit time | bit/s | Less than or equal to bandwidth; affected by congestion, bit errors, device performance |
| Packet loss rate | Ratio of lost packets to total packets sent | % | Caused by congestion, failures, electromagnetic interference |
| Round-trip time RTT | Time from the sender finishing sending data to receiving the acknowledgment | s | It is round-trip, not one-way |
| Delay-bandwidth product | Number of bits simultaneously "in flight" on the link | bit | It is the volume of the pipe, not its cross-section |
| Utilization | Ratio of actual traffic to bandwidth | % | Courseware rule of thumb: above 50%, delay rises noticeably |

The four components of delay:

| Delay | Where it occurs | What determines it |
| --- | --- | --- |
| Transmission delay (sending delay) | The NIC pushes the frame's bits onto the link | Frame length, bandwidth |
| Propagation delay | The signal travels along the link | Distance, medium |
| Processing delay | The router inspects the header and looks up the table | Device performance, protocol complexity |
| Queuing delay | Waiting in the router buffer | Traffic load, queue length |

- Total delay is the sum of the four parts. Which term dominates depends on the scenario: large files are dominated by transmission delay, and long-distance small packets by propagation delay.
- Increasing bandwidth only reduces transmission delay; the propagation speed of bits on the link is determined by the medium and will not get faster no matter how high the bandwidth is.
- Bandwidth is like lane width, propagation speed is like vehicle speed; throughput is the actual traffic flow.
- High-speed links increase the transmission rate, not the propagation rate.

## 6. Stringing Chapter 1 Together: Opening a Web Page

1. Type `www.bilibili.com` in the browser; first ask the DNS server which IP this domain corresponds to. Application layer.
2. Once the IP is obtained, the browser establishes a TCP connection with the server, starting with a three-way handshake. Transport layer.
3. The HTTP request is encapsulated into an IP datagram; your home router looks up its routing table and forwards the packet toward the carrier. Network layer.
4. On each link, the IP datagram is put into an Ethernet frame or Wi-Fi frame; switches forward by MAC address. Data link layer.
5. Frames become optical signals in fiber or radio waves in the air. Physical layer.
6. The server replies; the response is decapsulated in reverse along the way, and the browser renders the page.

## 7. High-Frequency Concept-Question Traps

1. The Internet is essentially a packet-switched network; the first packet-switched network was ARPANET (1969); TCP/IP became the standard in 1983, usually regarded as the birth of the Internet.
2. internet is a generic term (interconnected networks); Internet is a proper noun (the Internet).
3. Circuit switching requires establishing a connection and exclusively occupies resources during communication; message switching stores and forwards whole messages; packet switching stores and forwards in units of packets.
4. In datagram service, each packet is routed independently; in virtual circuit service, a logical connection is established first and all packets travel along the same path.
5. For continuous large amounts of data where transmission time is much greater than connection setup time, circuit switching is faster; for bursty data, packet switching has higher utilization; packet switching has lower delay than message switching.
6. Three elements of a protocol: syntax, semantics, synchronization.
7. Layer n provides services to layer n+1; n+1 is above, n is below.
8. OSI is a legal standard (de jure); TCP/IP is a de facto standard.
9. Reasons OSI failed: TCP/IP occupied the market first, OSI had model before protocols, implementations were complex, the standardization cycle was long, and layer functions were duplicated.
10. PDU is a general term; the network-layer data unit is an IP datagram (packet), the link layer is a frame, the transport layer is a segment, the application layer is a message, and the physical layer is a bit.
11. Router layer 3, switch layer 2, hub layer 1.
12. The entities that communicate in a network are processes, not whole machines.
13. Throughput is less than or equal to bandwidth; high bandwidth does not equal fast actual speed.
14. High-speed links increase the transmission rate, not the propagation rate; propagation speed is determined only by the medium.
15. The four parts of total delay: transmission delay, propagation delay, processing delay, queuing delay; "receive delay" is not a standard term.
16. RTT is round-trip time; if the question asks when the receiver finishes receiving, use half of it; if it asks when the acknowledgment is received, use the full RTT.
17. The delay-bandwidth product is the volume inside the pipe, in bits, not the cross-section.
18. Whether 1 MB means 2²⁰ B depends on the question: courseware examples use 2²⁰ B; if the homework question says 1M=10⁶, use 10⁶.

## 8. Chapter 1 Concept Questions (Originally Lecture 1 Group A)

1. The Internet is essentially a ____ switched network.
   A. circuit  B. message  C. packet  D. virtual circuit

2. The three elements of a protocol are ____, ____, ____.
3. In the five-layer model, the data units of the data link layer and the network layer are ____ and ____ respectively.
4. True/False: After a link's bandwidth is upgraded from 100 Mbit/s to 1 Gbit/s, the propagation speed of bits on the link also increases 10-fold. ( )
5. In the OSI reference model, the relationship between layer n and layer n+1 is ____.
6. The highest functional layers implemented by routers, switches, and hubs are ____, ____, and ____ respectively.
7. Delay consists of four parts: ____, ____, ____, ____.
8. In the TCP/IP model, the layer that provides both connectionless and connection-oriented services is the ____ layer.

Answers: 1 C; 2 syntax, semantics, synchronization; 3 frame, IP datagram (packet); 4 false; 5 layer n provides services to layer n+1; 6 3, 2, 1; 7 transmission delay, propagation delay, processing delay, queuing delay; 8 transport layer.

## 9. Division Between Concept Questions and Calculation Questions

- Concept questions (Practice 1): Q1, Q2, Q3, Q4, Q6, Q7, Q8, Q9, Q10, Q11, Q12, Q13, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q22, Q23, Q24.
- Calculation questions (Practice 1): Q5, Q14, Q25.
- Concept questions (Assignment 1): Textbook Chapter 1 exercises 10 (principles and comparison of the three switching modes) and 20 (advantages and disadvantages of OSI and TCP/IP).
- Calculation questions (Assignment 1): Textbook Chapter 1 exercise 28, Assignment 1 Question 2, Question 3 (2023 National Unified Exam), Question 4 (2025 National Unified Exam).
