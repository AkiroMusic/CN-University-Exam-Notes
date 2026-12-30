# Computer Networks Homework Collection

6 course assignments, 17 questions in total (including textbook end-of-chapter exercises), all with reference answers and explanations. Assignments 5 and 6 span multiple chapters and are split by chapter; question numbers follow the original assignments. Images are in `../figures/`.

---

## Questions

### Chapter 1 Overview

#### Assignment 1

1. **Textbook Chapter 1 end-of-chapter exercises (Questions 10, 20, 28)**

   **Question 10** Explain the basic working principles of circuit switching, message switching, and packet switching, and compare their characteristics in the data transmission process.

   **Question 20** Compare the advantages and disadvantages of the OSI reference model and the TCP/IP reference model.

   **Question 28** Suppose a link has a bandwidth of 10 Mbps and a round-trip time RTT of 100 ms. To send a data packet of size 4000 bytes, ignoring processing delay and queuing delay, what is the total delay? (Note: 1 byte = 8 bits)

2. A point-to-point link has a length of 100 km. If the propagation rate of data on the link is 10⁸ m/s and the link bandwidth is 20 Mbps, and it is known that the transmission delay of an already sent packet equals its propagation delay, then what is the size of the packet?
3. In the packet-switched network shown in the figure below, hosts H1 and H2 are interconnected through a router. The bandwidth of both link segments is 100 Mb/s, and the delay-bandwidth product (one-way propagation delay × bandwidth) of both is 1000 b. If H1 sends a file of size 1 MB to H2 and the packet length is 1000 B, what is the minimum time required from the moment H1 starts sending to the moment H2 receives all the data of the file? (Note: 1M = 10⁶.) [2023 National Unified Exam question]

   ![Assignment 1 Question 3](../figures/homework-1-q3.png)

4. A network topology and the bandwidth of each link are shown in the figure below. When the network operates in circuit-switching mode, host H1 establishes a circuit of bandwidth 10 Mb/s with H2, and the circuit establishment time is 32 μs. When the network operates in packet-switching mode, the packet length is 400 B, and packet header overhead is ignored. Now H1 sends a 2 MB (1M = 10⁶) file to H2. When circuit switching, message switching, and packet switching are used respectively, H2 needs at least time T1, T2, and T3 to receive the entire file contents. Please calculate the values of T1, T2, and T3. [2025 National Unified Exam question, originally a multiple-choice question, changed to a calculation question]

   ![Assignment 1 Question 4](../figures/homework-1-q4.png)

---

### Chapter 2 Physical Layer

#### Assignment 2

1. **Textbook Chapter 2 end-of-chapter exercises (Questions 2, 7, 8, 14)**

   **Question 2** Briefly describe the four characteristics of physical layer protocols, and illustrate each characteristic with an example.

   **Question 7** In digital communication modes, what are the differences between simplex, half-duplex, and full-duplex? Which communication mode is used by local area networks?

   **Question 8** An ideal low-pass channel has a bandwidth of 4000 Hz. According to Nyquist's theorem, what is its maximum symbol rate without intersymbol interference? If the amplitude of symbols is divided into 16 different levels for transmission, what is the maximum bit rate that can be obtained?

   **Question 14** Suppose CDMA technology is used and there are four users, whose chip sequences are:

   A: (-1 -1 -1 +1 +1 -1 +1 +1), B: (-1 -1 +1 -1 +1 +1 +1 -1), C: (-1 +1 -1 +1 +1 +1 -1 -1), D: (-1 +1 -1 -1 -1 -1 +1 -1).

   The received chip sequence is (-4 0 -2 0 +2 0 +2 -2). Which users sent data, and did they send data 1 or data 0?

2. Draw the Manchester encoding and NRZ encoding of the data string 01100111.
3. If the link between two routers has a frequency band of 8 kHz and a signal-to-noise ratio of 30 dB, and the actual data transmission rate of the link is about 50% of the theoretical maximum data transmission rate, then what is the actual data transmission rate of the link approximately?

---

### Chapter 3 Data Link Layer

#### Assignment 3

1. **Textbook Chapter 3 end-of-chapter exercises (Questions 2, 3, 9, 10)**

   **Question 2** Calculate the CRC checksum: data bits 101101, generator polynomial G(x) = x³ + x + 1.

   **Question 3** Briefly describe the working principle of CSMA/CD.

   **Question 9** A 10Base-T Ethernet uses a 10 Mbps shared hub to connect 8 computers, and all devices transmit data to different destinations simultaneously. Questions:

   (1) What is the actual available bandwidth for each computer?

   (2) If one computer continuously occupies the channel to transmit data, what does the available bandwidth of the other computers become?

   **Question 10** A network uses a full-duplex 100 Mbps Ethernet switch to connect 4 computers, each computer is connected to one port of the switch, and bidirectional data transmission is carried out between every pair at the same time (for example, A→B and B→A transmit simultaneously). Questions:

   (1) What is the theoretical maximum bidirectional bandwidth of each computer?

   (2) What must the backplane bandwidth of the entire switch be at least to achieve non-blocking transmission?

2. In a network using the CSMA/CD protocol, the transmission medium is a single complete cable, the transmission rate is 1 Gbps, and the signal propagation rate in the cable is 200000 km/s. If the minimum data frame length is reduced by 800 bits, should the distance between the two farthest stations be increased or decreased? What is the minimum specific amount of increase or decrease?
3. An Ethernet is shown in the figure below. The switching tables of the two switches are initially empty, and the hosts communicate in the following order: A->B, H->A, E->X, X->E. What are the final switching tables of the two switches (ignoring the aging time)? (Write the MAC address of host X as X_mac and the IP address as X_ip)

   ![Assignment 3 Question 3](../figures/homework-3-q3.png)

---

### Chapter 4 Network Layer and IP Protocol

#### Assignment 4 (Practice Questions)

1. Test and view the network configuration information such as IP and MAC, ARP cache information, and routing table information on your own computer. Take screenshots of the information you viewed, annotate the explanations of the information on the images (such as which is the IP, which is the MAC address, which is the default route, etc.), and upload them.
2. Test the ping and traceroute commands on your own computer, and upload screenshots of the test results (with appropriate annotations on the images).

#### Assignment 5 · Chapter 4 Part

1. **Textbook Chapter 4 end-of-chapter exercises (Questions 11, 12, 14; sub-questions (1)(3)(4) of Question 16)**

   **Question 11** As shown in Figure 4-36, a router connects three Ethernets. Please answer the following questions based on the parameters given in the figure:

   (1) What class of address are the IP addresses configured for the router and hosts in the figure?

   (2) Hosts D and E in the figure cannot communicate normally. From the configuration point of view, why?

   (3) If host C needs to send an IP datagram so that both host D and host E can receive it, while host A and host B do not receive it, what should be filled in as the destination address of the IP datagram?

   ![Figure 4-36 Question 11 figure](../figures/book-4-11.jpg)

   **Question 12** As shown in Figure 4-37, suppose host A is connected to router R1, router R1 is connected to router R2, and router R2 is connected to host B (please note this is a question assumption; in engineering practice, hosts are generally not directly connected to routers). The maximum frame length supported by link A-R1 is 1024 bytes, including a 14-byte frame header; the maximum frame length supported by link R1-R2 is 512 bytes, including an 8-byte frame header; the maximum frame length supported by link R2-B is 512 bytes, including a 12-byte frame header. Suppose host A needs to send 920 bytes of data to host B. How many IP datagrams need to be sent on each of the three links, and what are the values of the total length, identification, DF bit, MF bit, and fragment offset fields of each packet?

   ![Figure 4-37 Question 12 figure](../figures/book-4-12.jpg)

   **Question 14** Consecutive IP addresses starting from 198.16.0.0 are available for allocation. Suppose 4 organizations A, B, C, and D respectively request 4 000, 2 000, 4 000, and 8 000 addresses, allocated in the order requested. Please give the start IP address and end IP address that each organization can be allocated, as well as the corresponding network prefix length.

   **Question 16** The routing table of a router is shown in Table 4-14. What should be the next hop chosen for the following destination addresses?

   Table 4-14 Question 16 Router routing table

   | Destination network | Next hop |
   | --- | --- |
   | 135.46.56.0/22 | Interface 0 |
   | 135.46.60.0/22 | Interface 1 |
   | 192.53.40.0/23 | Router 1 |
   | default | Router 2 |

   The original question had 5 destination addresses; the assignment requires (1)(3)(4):

   (1) 135.46.63.10

   (2) 135.46.57.14

   (3) 135.46.52.2

   (4) 192.53.40.7

   (5) 192.53.56.7

3. For the question shown in the figure below, write it in your homework notebook, with steps. There is more than one way to divide it; please note not to be overly similar to others'.

   ![Assignment 5 Question 3](../figures/homework-5-q3.png)

#### Assignment 5 · After-Class Practice

> Original assignment note: Do not write it in the homework notebook; it is only for after-class self-practice. Point-to-point links between routers usually use /31 address blocks for address allocation.

![Assignment 5 After-Class Practice](../figures/homework-5-exercises.png)

---

### Chapter 5 Routing Protocols

#### Assignment 5 · Chapter 5 Part

2. **Textbook Chapter 5 end-of-chapter exercises (Questions 8, 9)**

   > Assignment requirements: Question 8 requires explaining the reason for the update; Question 9 cannot just give the answer, but must give the calculated cost and the reason.

   **Question 8** A network uses the RIP routing protocol. Suppose router A in the network has the following entries in its routing table:

   | Destination network | Distance | Next hop |
   | --- | --- | --- |
   | N1 | 4 | B |
   | N2 | 2 | C |
   | N3 | 2 | C |
   | N4 | 5 | G |

   Now router A receives routing information from its neighbor router C:

   | Destination network | Distance | Next hop |
   | --- | --- | --- |
   | N1 | 2 | B |
   | N2 | 1 | F |
   | N3 | 3 | G |

   Please find the updated routing table of router A.

   **Question 9** For a network shown in Figure 5-36, from R6 to R2, which path does the RIP protocol tend to choose? Which path does the OSPF protocol tend to choose? (Note on the figure: TR is Token Ring, bandwidth 16 Mbps; Eth is Ethernet, bandwidth 10 Mbps; FE is Fast Ethernet, bandwidth 100 Mbps; T1 is T1, bandwidth 1.544 Mbps. For link cost, the default OSPF calculation method is: cost = reference bandwidth / interface bandwidth, and the default reference bandwidth is 100 Mbps.)

   ![Figure 5-36 Question 9 figure](../figures/book-5-9.jpg)

---

### Chapter 6 Transport Layer and TCP Protocol

#### Assignment 6 · Chapter 6 Part

1. **Textbook Chapter 6 end-of-chapter exercises (Questions 12, 22)**

   **Question 12** In the continuous ARQ protocol, if the send window size is 4 and the packet sequence numbers are [1,6], when the receiver receives packets 1, 2, and 4, how does the receiver acknowledge? How does the sender retransmit?

   **Question 22** The data field of a UDP user datagram is 8 192 bytes, and Ethernet is to be used for transmission at the link layer. How many IP fragments should it be divided into? Explain the data field length, MF value, and fragment offset field value of each datagram fragment.

#### Assignment 6 · Figure Questions (Chapter 6)

Figure question 1 (corresponding to original figure question number 5-23)

![Assignment 6 Figure Question 1](../figures/homework-6-fig1.png)

Figure question 3 (corresponding to original figure question number 5-49)

![Assignment 6 Figure Question 3](../figures/homework-6-fig3.png)

---

### Chapter 7 Flow Control and Congestion Control

#### Assignment 6 · Chapter 7 Part

2. **Textbook Chapter 7 end-of-chapter exercises (Question 15)**

   **Question 15** In the 8 situations listed in this question, draw the changes of the TCP send window and mark the position of the available window. It is known that host A wants to send 3 KB of data to host B. After the TCP connection is established, the send window size of A is 2 KB. The initial sequence number of A is 0.

   (1) At the beginning, A sends 1 KB of data.

   (2) Then A keeps sending data until the send window is used up.

   (3) Sender A receives an acknowledgment segment for byte 1000.

   (4) Sender A sends another 850 B of data.

   (5) Sender A receives an acknowledgment segment with ack=900.

   (6) Sender A receives an acknowledgment segment for byte 2047.

   (7) Sender A sends all the remaining data.

   (8) Sender A receives an acknowledgment segment with ack=3072.

#### Assignment 6 · Figure Question (Chapter 7)

Figure question 2 (corresponding to original figure question number 5-38)

![Assignment 6 Figure Question 2](../figures/homework-6-fig2.png)

---

### Chapter 8 Application Layer

No homework assigned yet.

---

## Reference Answers

### Assignment 1 (Chapter 1 Overview)

#### Textbook Question 10: Three Switching Methods

- **Circuit switching**: Before communication, an end-to-end dedicated physical path is established (connection establishment → data transmission → connection release). During communication, this path is exclusively occupied by the pair of users, and data is transmitted directly as a bit stream. Delay is small and stable, and real-time performance is strong; the disadvantages are slow connection establishment and low channel utilization for bursty data.
- **Message switching**: No connection is established in advance; the whole message is used as the unit for store-and-forward at each station. Intermediate nodes must receive the entire message and buffer it before forwarding to the next station. It does not need to exclusively occupy a link, but large messages have large delay and occupy much buffer space.
- **Packet switching**: The message is divided into several smaller packets with headers, and store-and-forward is performed station by station in units of packets; links are shared on demand (statistical multiplexing). Delay is relatively small, flexibility is good, and link utilization is high; the costs are header overhead and the possibility of out-of-order delivery, loss, and jitter.
- **Comparison**: Circuit switching is suitable for continuous, real-time, high-volume traffic; message switching is suitable for non-real-time telegraph-type traffic; packet switching is most suitable for bursty computer data and is the foundation of the Internet.

#### Textbook Question 20: OSI and TCP/IP Reference Models

**OSI reference model (7 layers)**

- Advantages: clear layer division and complete concepts; clearly distinguishes service, interface, and protocol; formulated by ISO as a legal standard, convenient for teaching, standardization, and interconnection of heterogeneous networks.
- Disadvantages: the model was formulated together with protocols, making implementation overly complex and inefficient; some functions (error control, flow control, etc.) appear repeatedly in multiple layers; the standard formulation cycle was long and products came to market late, so the market was captured by TCP/IP.

**TCP/IP reference model (4 layers)**

- Advantages: mature protocols existed first and the model was summarized later; simple, practical, and efficient in implementation; along with the Internet it became a de facto standard, open, extensible, and convenient for interconnecting heterogeneous networks.
- Disadvantages: it does not clearly distinguish service, interface, and protocol; the network interface layer is not a truly independent layer (it combines the physical layer and data link layer); the model mainly targets the TCP/IP protocol suite and is less general than OSI.

#### Textbook Question 28: Total Delay

Transmission delay = 4000×8 ÷ 10×10⁶ = 3.2 ms; one-way propagation delay = RTT ÷ 2 = 100 ÷ 2 = 50 ms;
Total delay = 3.2 + 50 = **53.2 ms**.

> If the question asks "from the start of sending to receiving the acknowledgment", then the total delay is transmission delay + RTT = 3.2 + 100 = 103.2 ms; this question takes 53.2 ms based on "sent to the receiver and completely received by the receiver".

#### Question 2: Packet Size on a Point-to-Point Link

Propagation delay = 100 km ÷ 10⁸ m/s = 10⁵ ÷ 10⁸ = 1 ms.
Transmission delay = propagation delay = 1 ms = 10⁻³ s.
Packet length = transmission rate × transmission delay = 20×10⁶ bit/s × 10⁻³ s = 2×10⁴ bit = **2500 B** (= 2.5 KB).

#### Question 3: Packet-Switching Pipeline Delay (2023 National Unified Exam)

Each link: one-way propagation delay = delay-bandwidth product ÷ bandwidth = 1000 b ÷ 100×10⁶ b/s = 10 μs.
Number of packets = 1 MB ÷ 1000 B = 10⁶ ÷ 10³ = 1000; each packet is 1000 B = 8000 bit, transmission delay per link = 8000 ÷ 100×10⁶ = 80 μs.
First packet reaches H2: 80 + 10 + 80 + 10 = 180 μs; the remaining 999 packets arrive one every 80 μs in pipeline.
Total time = 180 + 999×80 = 80,100 μs = **80.1 ms**.

#### Question 4: Time for the Three Switching Methods (2025 National Unified Exam adaptation)

2 MB = 2×10⁶ B = 1.6×10⁷ bit.

- **Circuit switching**: First spend 32 μs establishing the circuit, then send end-to-end at 10 Mb/s:
  T1 = 32 μs + 1.6×10⁷ ÷ 10×10⁶ = 32 μs + 1.6 s = **1.600032 s**.
- **Message switching**: The whole message is stored and forwarded station by station over three links, with transmission delays of 1.6 s (10 Mb/s), 0.16 s (100 Mb/s), and 0.016 s (1000 Mb/s) respectively:
  T2 = 1.6 + 0.16 + 0.016 = **1.776 s**.
- **Packet switching**: Number of packets = 2×10⁶ ÷ 400 = 5000, each packet 400 B = 3200 bit; single-packet transmission delays on the three links are 320 μs, 32 μs, and 3.2 μs respectively.
  The first packet arrives after 320 + 32 + 3.2 = 355.2 μs, and thereafter one arrives every 320 μs:
  T3 = 355.2 + 4999×320 = 1,600,035.2 μs = **1.6000352 s**.

---

### Assignment 2 (Chapter 2 Physical Layer)

#### Textbook Question 2: Four Characteristics of Physical Layer Protocols

- **Mechanical characteristics**: The shape, size, number and arrangement of pins of connectors, cable fixing methods, etc. Example: the pin arrangement of an RJ-45 connector and network port.
- **Electrical characteristics**: The voltage range, impedance, transmission rate, distance limit, etc. of signals on interface lines. Example: differential voltage levels on Ethernet twisted pairs.
- **Functional characteristics**: The meaning represented by a certain level on a certain line. Example: one voltage range represents "1" and another range represents "0".
- **Procedural characteristics (procedure characteristics)**: The order in which different functional events occur. Example: the handshake steps and sequence for establishing a connection, transmitting data, and releasing a connection.

#### Textbook Question 7: Three Communication Modes

- **Simplex**: Signals can only be transmitted in one direction; one side only sends and the other only receives. Example: broadcast, television.
- **Half-duplex**: Signals can be transmitted in both directions, but only in one direction at the same time; both sides can send and receive but not simultaneously. Example: walkie-talkie, shared Ethernet (hub + CSMA/CD).
- **Full-duplex**: Both sides can send and receive simultaneously. Example: telephone, switched full-duplex Ethernet.
- Local area networks: early shared-medium Ethernet used half-duplex; modern switched Ethernet generally uses full-duplex.

#### Textbook Question 8: Nyquist's Theorem

Maximum symbol rate without intersymbol interference = 2W = 2×4000 = **8000 Baud**.
16 amplitude levels → each symbol carries log₂16 = 4 bit;
Maximum bit rate = 2W·log₂N = 8000×4 = **32,000 bit/s = 32 kbps**.

#### Textbook Question 14: CDMA Chip Decoding

S = (-4, 0, -2, 0, +2, 0, +2, -2). Take the normalized inner product (dot product ÷ 8) with each user's chip sequence:

- A: 4+0+2+0+2+0+2−2 = 8 → 8/8 = +1 → sends **1**
- B: 4+0−2+0+2+0+2+2 = 8 → 8/8 = +1 → sends **1**
- C: 4+0+2+0+2+0−2+2 = 8 → 8/8 = +1 → sends **1**
- D: 4+0+2+0−2+0+2+2 = 8 → 8/8 = +1 → sends **1**

Conclusion: **All four users A, B, C, and D sent data 1**. Verification: the bitwise sum of A+B+C+D equals S exactly.

#### Question 2: Encoding of 01100111

According to the textbook convention: NRZ high level represents 1 and low level represents 0; Manchester has a transition in the middle of each bit, with 0 represented by low→high and 1 represented by high→low.

| Bit | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NRZ level | Low | High | High | Low | Low | High | High | High |
| Manchester (first half → second half) | Low→High | High→Low | High→Low | Low→High | Low→High | High→Low | High→Low | High→Low |

> If the courseware convention is "0 is high→low, 1 is low→high", simply invert the entire Manchester row; the criterion is that there must be a transition in the middle of each bit, using the transition direction to distinguish 0/1.

#### Question 3: Shannon's Formula

Signal-to-noise ratio 30 dB → S/N = 10^(30/10) = 1000.
C = W·log₂(1 + S/N) = 8000×log₂(1+1000) ≈ 8000×9.966 ≈ 79,738 bit/s ≈ 79.7 kbps.
Actual rate = 50%×C ≈ **39.9 kbps ≈ 40 kbps**.

---

### Assignment 3 (Chapter 3 Data Link Layer)

#### Textbook Question 2: CRC Checksum

G(x) = x³ + x + 1 → divisor 1011, 3 redundant bits.
Append 000 to data 101101 to get 101101000; modulo-2 division by 1011 → quotient 100001, remainder **011**.
CRC checksum (FCS) = **011**, actual transmitted bit sequence = **101101011** (the receiver divides by 1011 and considers it error-free if the remainder is 0).

#### Textbook Question 3: Working Principle of CSMA/CD

- **Multi-point access**: Multiple stations share the same bus (the same collision domain).
- **Carrier sensing (listen before talk)**: Detect whether the channel is idle before sending; if busy, keep waiting; if idle, send.
- **Collision detection (listen while talking)**: Continue listening during transmission; if an abnormal signal voltage is detected, a collision is determined, transmission stops immediately, and a jamming signal to reinforce the collision is sent (jam, 32 or 48 bit).
- **Random retransmission**: Use the truncated binary exponential backoff algorithm, wait a random r×2τ, and retry; if retransmission still fails after 16 times, discard the frame and report to higher layers.
- To ensure the sender can detect the worst-case collision before finishing the frame, the frame length cannot be too short: for 10 Mbps Ethernet, the contention period 2τ = 51.2 μs and the minimum valid frame length is 64 B.

#### Textbook Question 9: 10Base-T Shared Hub

(1) A hub works at the physical layer, all ports are in the same collision domain, and the total bandwidth of 10 Mbps is shared. When 8 computers transmit simultaneously, the average available bandwidth per computer = 10 ÷ 8 = **1.25 Mbps**.
(2) If one computer continuously occupies the channel, the entire collision domain is monopolized by it, and the other computers cannot get sending opportunities, so their available bandwidth is **0 Mbps**.

#### Textbook Question 10: Full-Duplex Switch

(1) Each port of the switch exclusively owns 100 Mbps and full-duplex transmission and reception are independent; the theoretical maximum bidirectional bandwidth of each computer = 100 Mbps (send) + 100 Mbps (receive) = **200 Mbps**.
(2) For 4 ports to transmit bidirectionally without blocking simultaneously, the backplane bandwidth must be at least 4 × 100 Mbps × 2 = **800 Mbps**.

#### Question 2: Minimum Frame Length and Farthest Distance

CSMA/CD requires the minimum frame length L_min = R × 2τ = R × 2d/v.
Minimum frame length reduced by 800 bit → 2τ reduced by 800 ÷ 10⁹ = 0.8 μs → τ reduced by 0.4 μs.
Farthest distance reduced by Δd = v·Δτ = 2×10⁸ m/s × 0.4×10⁻⁶ s = **80 m**.
Conclusion: The distance between the two farthest stations needs to **decrease**, by at least **80 m**.

#### Question 3: Switching Tables of Two Switches

Analysis in communication order:

- **A→B**: Switch 1 receives the frame from port 1, learns A→1; B is unknown, so it broadcasts to all ports except port 1 (including port 6 toward Switch 2). Switch 2 receives it from port 3, learns A→3; B is unknown, so it broadcasts to all ports except port 3.
- **H→A**: Switch 2 learns H→4 from port 4, looks up A→3, and forwards only from port 3 to Switch 1; Switch 1 learns H→6 from port 6, looks up A→1, and forwards only from port 1 to A.
- **E→X**: E enters port 2 of Switch 1 through the hub; Switch 1 learns E→2; X is unknown, so it broadcasts to all ports except port 2 (the hub also delivers the frame to X). Switch 2 learns E→3 from port 3; X is unknown, so it broadcasts to the remaining ports.
- **X→E**: X enters port 2 of Switch 1 through the hub; Switch 1 learns X→2; looks up E→2, and forwards from port 2 (through the hub to E).

Final switching tables:

| Switch 1: MAC address | Interface |
| --- | --- |
| A | 1 |
| E | 2 |
| X | 2 |
| H | 6 |

| Switch 2: MAC address | Interface |
| --- | --- |
| A | 3 |
| H | 4 |
| E | 3 |

Note: B, C, D, F, G, I, and J have never sent frames and will not be learned; E and X under the hub share port 2 of Switch 1, so both entries point to interface 2.

---

### Assignment 4 (Practice Questions)

#### Question 1: Viewing IP, MAC, ARP Cache, and Routing Table

- **macOS**: `ifconfig` (view IP and the MAC on the ether line); `ipconfig getifaddr en0`; `arp -a` (ARP cache); `netstat -rn` (routing table, including the default line); `route -n get default` (default route).
- **Windows**: `ipconfig /all` (IP, mask, MAC, default gateway); `arp -a`; `route print` (the destination network line "0.0.0.0" is the default route).
- **Linux**: `ip addr` (IP and MAC); `ip neigh` or `arp -n`; `ip route` (the "default via …" line is the default route).
- Screenshots must be annotated with: local IP address and subnet mask, MAC address, default gateway, IP↔MAC mappings in the ARP table, and destination network/mask/next hop/interface in the routing table.

#### Question 2: ping and traceroute

- `ping target host`: Sends ICMP Echo Request and waits for Echo Reply, showing round-trip time RTT, TTL, and packet loss; can determine connectivity and approximate delay.
- `traceroute target host` (`tracert` on Windows): Sends probe packets hop by hop with TTL increasing from 1; each hop router returns an ICMP Time Exceeded message, thereby listing the IP and round-trip delay of each hop along the path.
- Screenshots must be annotated with: the command executed and target, IP and RTT of each hop, hops that timed out (`*`), and whether the target was finally reached.

---

### Assignment 5 · Chapter 4 Part

#### Textbook Question 11

(1) The first byte of the IP address, 130, is between 128 and 191 → **Class B address**.

(2) Host D = 130.130.13.3, host E = 130.130.14.4. Although both are connected to the same Ethernet (the same LAN), calculated with subnet mask 255.255.255.0: D's network number is 130.130.13.0 and E's network number is 130.130.14.0, so they are not in the same subnet. A packet sent from E to D will be treated by E as inter-network communication and handed to the default gateway (and this LAN has no route/gateway configured for 130.130.14.0/24), so they cannot communicate normally. The essence is that E's IP address does not match the LAN subnet it is actually on (E should be configured in the 130.130.13.x network).

(3) The destination address is **255.255.255.255** (limited broadcast address). Routers do not forward local broadcasts, so only D and E in the LAN where host C resides can receive it, while A and B in other network segments will not receive it.

> Another common convention: if C, D, and E are all regarded as in 130.130.13.0/24 according to the "subnet that should have been configured correctly", then filling in the subnet broadcast address 130.130.13.255 also lets D and E receive it while A and B do not; both answers appear in different textbook versions/reference answers, and limited broadcast 255.255.255.255 is stricter (does not depend on subnet assumptions). In the exam, answer according to the course convention.

#### Textbook Question 12: IP Fragmentation

The IP header is fixed at 20 B; the maximum IP datagram length on each link = frame length upper limit − frame header:

- **A–R1**: 1024 − 14 = 1010 B, of which the IP data part can be at most 1010 − 20 = 990 B ≥ 920 B → no fragmentation, **1** IP datagram (total length 940 B, MF=0, fragment offset 0, DF=0).
- **R1–R2**: 512 − 8 = 504 B, data part at most 484 B; fragment offset is in units of 8 B, so take the largest multiple of 8 not exceeding 484, which is 480 B. 920 = 480 + 440 → **2** fragments.
- **R2–B**: 512 − 12 = 500 B, data part at most 480 B; the two fragments (data 480 B, 440 B) have total lengths 500 B and 460 B, both fit → still **2** fragments, no further fragmentation.

| Link | Fragment | Total length/B | Data length/B | Identification | DF | MF | Fragment offset (in 8 B units) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A–R1 | 1 | 940 | 920 | 12345 | 0 | 0 | 0 |
| R1–R2 | 1 | 500 | 480 | 12345 | 0 | 1 | 0 |
| R1–R2 | 2 | 460 | 440 | 12345 | 0 | 0 | 60 |
| R2–B | 1 | 500 | 480 | 12345 | 0 | 1 | 0 |
| R2–B | 2 | 460 | 440 | 12345 | 0 | 0 | 60 |

> All fragments of the same original datagram have the same identification (value arbitrary, often 1 or 12345); DF=0 means fragmentation is allowed; the second fragment's offset = 480 ÷ 8 = 60.

#### Textbook Question 14: CIDR Address Allocation

Allocated in request order; each block size is the smallest power of 2 not less than the requested number, and the start address is aligned to the block size:

| Organization | Requested addresses | Allocated block | Prefix | Start IP | End IP |
| --- | --- | --- | --- | --- | --- |
| A | 4000 | 4096 = 2¹² | /20 | 198.16.0.0 | 198.16.15.255 |
| B | 2000 | 2048 = 2¹¹ | /21 | 198.16.16.0 | 198.16.23.255 |
| C | 4000 | 4096 = 2¹² | /20 | 198.16.32.0 | 198.16.47.255 |
| D | 8000 | 8192 = 2¹³ | /19 | 198.16.64.0 | 198.16.95.255 |

Note: C starts at 198.16.32.0 and D starts at 198.16.64.0 because the start address of an address block must be aligned to the block size (the third byte of a /20 is a multiple of 16, and of a /19 is a multiple of 32).

#### Textbook Question 16: Longest Prefix Match

| Destination address | Matched route | Next hop |
| --- | --- | --- |
| (1) 135.46.63.10 | 135.46.60.0/22 (60.0~63.255) | **Interface 1** |
| (2) 135.46.57.14 | 135.46.56.0/22 (56.0~59.255) | Interface 0 |
| (3) 135.46.52.2 | No specific route, use default | **Router 2** |
| (4) 192.53.40.7 | 192.53.40.0/23 (40.0~41.255) | **Router 1** |
| (5) 192.53.56.7 | No specific route, use default | Router 2 |

#### Question 3 (Textbook 4-25): VLSM Partitioning

Conditions: The allocated address block is 30.138.118.0/23 (512 addresses in total); LAN2 has 91 hosts, LAN3 has 150, LAN4 has 3, LAN5 has 15; LAN1 connects 3 router interfaces (needs at least 3 addresses).

Required block sizes (usable addresses = block size − 2):

| LAN | Hosts | Minimum required block | Chosen prefix |
| --- | --- | --- | --- |
| LAN3 | 150 | ≥ 152 → 256 | /24 |
| LAN2 | 91 | ≥ 93 → 128 | /25 |
| LAN5 | 15 | ≥ 17 → 32 | /27 |
| LAN1 | 3 router interfaces | ≥ 3 → 8 | /29 |
| LAN4 | 3 | ≥ 5 → 8 | /29 |

One valid partition (by block size from largest to smallest, aligned to boundaries, non-overlapping):

| LAN | Address block | Usable addresses |
| --- | --- | --- |
| LAN3 | 30.138.118.0/24 | 254 |
| LAN2 | 30.138.119.0/25 | 126 |
| LAN5 | 30.138.119.128/27 | 30 |
| LAN1 | 30.138.119.160/29 | 6 |
| LAN4 | 30.138.119.168/29 | 6 |

Remaining 30.138.119.176 ~ 30.138.119.255 unallocated. The partition is not unique: as long as each block size is a power of 2, the start address is aligned to the block size, they do not overlap, and all fall within 30.138.118.0/23, it is valid.

---

### Assignment 5 · After-Class Practice (Textbook 4-26)

Conditions: network prefix 192.77.33.0/24; LAN1 50 hosts, LAN2 10, LAN3 28, LAN4 10, LAN5 4, LAN6 20, LAN7 20, LAN8 25; WAN1~WAN3 from R2 to R3, R4, and R5 are point-to-point links (hint: use /31).

Prefix selection for each network segment:

| Network | Hosts | Prefix |
| --- | --- | --- |
| LAN1 | 50 | /26 (62 usable) |
| LAN2 | 10 | /28 (14 usable) |
| LAN3 | 28 | /27 (30 usable) |
| LAN4 | 10 | /28 (14 usable) |
| LAN5 | 4 | /29 (6 usable) |
| LAN6 | 20 | /27 (30 usable) |
| LAN7 | 20 | /27 (30 usable) |
| LAN8 | 25 | /27 (30 usable) |
| WAN1~WAN3 | point-to-point | /31 (2 addresses) |

One valid address allocation:

| Network | Address block |
| --- | --- |
| LAN1 | 192.77.33.0/26 |
| LAN3 | 192.77.33.64/27 |
| LAN8 | 192.77.33.96/27 |
| LAN6 | 192.77.33.128/27 |
| LAN7 | 192.77.33.160/27 |
| LAN2 | 192.77.33.192/28 |
| LAN4 | 192.77.33.208/28 |
| LAN5 | 192.77.33.224/29 |
| WAN1 (R2–R3) | 192.77.33.232/31 |
| WAN2 (R2–R4) | 192.77.33.234/31 |
| WAN3 (R2–R5) | 192.77.33.236/31 |

Remaining 192.77.33.238 ~ 192.77.33.255 unused. If /30 is used instead of /31: WAN1 192.77.33.232/30, WAN2 192.77.33.236/30, WAN3 192.77.33.240/30, using 244 addresses in total, still within the /24.

---

### Assignment 5 · Chapter 5 Part

#### Textbook Question 8: RIP Routing Table Update

RIP update steps: First change the next hop of each route sent by C to C and add 1 to the distance, obtaining N1 3 C, N2 2 C, N3 4 C. Then compare item by item with A's original table:

- **N1**: Originally 4, B; new 3, C. Different next hop and smaller new distance → update to **N1 3 C**.
- **N2**: Originally 2, C; new 2, C. Same next hop → replace with the new entry, still **N2 2 C** (unchanged).
- **N3**: Originally 2, C; new 4, C. Same next hop → even though the distance increases, it must be replaced with **N3 4 C** (this route was already via C, C's latest advertised distance is 3, and A should update to 4).
- **N4**: Not advertised by C, keep **N4 5 G**.

| Destination network | Distance | Next hop |
| --- | --- | --- |
| N1 | 3 | C |
| N2 | 2 | C |
| N3 | 4 | C |
| N4 | 5 | G |

#### Textbook Question 9: RIP and OSPF Path Selection

RIP uses hop count (number of routers traversed) as its metric; OSPF uses link cost as its metric, cost = reference bandwidth / interface bandwidth (reference bandwidth 100 Mbps).
Link costs: TR = 100/16 = 6.25; Eth = 100/10 = 10; FE = 100/100 = 1; T1 = 100/1.544 ≈ 64.77 (often taken as 65).

Candidate paths from R6 to R2:

| Path | Hops (RIP) | Total cost (OSPF) |
| --- | --- | --- |
| R6–R5–R2 (T1, Eth) | 2 | 64.77 + 10 = 74.77 |
| R6–R4–R1–R2 (Eth, TR, TR) | 3 | 10 + 6.25 + 6.25 = 22.5 |
| R6–R8–R3–R5–R2 (FE, FE, FE, Eth) | 4 | 1 + 1 + 1 + 10 = 13 |
| R6–R8–R7–R4–R1–R2 (FE, Eth, Eth, TR, TR) | 5 | 1 + 10 + 10 + 6.25 + 6.25 = 33.5 |
| R6–R4–R7–R8–R3–R5–R2 (Eth, Eth, Eth, FE, FE, Eth) | 6 | 10 + 10 + 10 + 1 + 1 + 10 = 42 |

- **RIP**: Chooses the fewest-hop **R6–R5–R2** (2 hops).
- **OSPF**: Chooses the lowest-total-cost **R6–R8–R3–R5–R2** (cost 13).

Reason: RIP only looks at hop count, so a low-speed T1 link also counts as 1 hop; OSPF calculates cost by bandwidth, and the T1 cost is as high as 64.77, so it avoids T1 and uses an all-high-speed path instead.

---

### Assignment 6 · Chapter 6 Part

#### Textbook Question 12: Continuous ARQ (Go-back-N)

Send window size 4, sequence number range [1,6]; the sender's initial window is [1,2,3,4], and it can continuously send packets 1~4.
The receiver receives packets 1, 2, and 4 in sequence:

- Packets 1 and 2 arrive in order; packet 4 is out of order (missing 3) and is not delivered to the upper layer (a GBN receiver usually discards it directly).
- According to the cumulative acknowledgment rule, the receiver acknowledges the last packet that arrived in order (packet 2), with acknowledgment number **3** (expecting packet 3 next; if recorded as "acknowledged up to packet 2", it is ACK 2).
- After receiving this acknowledgment, the sender slides the window forward to **[3,4,5,6]** and can continue sending packets 5 and 6.
- Packet 3 is not acknowledged; after its timer expires, Go-back-N retransmits starting from packet 3: **retransmit 3, 4, 5, 6** (all packets sent after packet 3).

#### Textbook Question 22: UDP Datagram Fragmentation

UDP user datagram = 8 B header + 8192 B data = 8200 B, which serves as the data part of the IP datagram.
Ethernet MTU = 1500 B; subtracting the 20 B IP header, each fragment's data part is at most 1480 B (1480 is a multiple of 8, satisfying the fragment offset requirement).
8200 ÷ 1480 = 5 remainder 800 → **6** IP datagram fragments in total.

| Fragment | Data field length/B | Total length/B | MF | Fragment offset |
| --- | --- | --- | --- | --- |
| 1 | 1480 | 1500 | 1 | 0 |
| 2 | 1480 | 1500 | 1 | 185 |
| 3 | 1480 | 1500 | 1 | 370 |
| 4 | 1480 | 1500 | 1 | 555 |
| 5 | 1480 | 1500 | 1 | 740 |
| 6 | 800 | 820 | 0 | 925 |

Fragment offset is in units of 8 B: 0, 1480/8=185, 2960/8=370, 4440/8=555, 5920/8=740, 7400/8=925.

#### Figure Question 1 (Original question number 5-23): TCP Sequence Numbers and Acknowledgment Numbers

TCP sequence number = the sequence number of the first byte of data in this segment; acknowledgment number = the sequence number of the next byte expected to be received.

(1) First segment seq=70, second segment seq=100 → first segment data length = 100 − 70 = **30 bytes**.
(2) After B receives the first segment (data bytes 70~99), it expects byte 100 next → acknowledgment number = **100**.
(3) After B receives the second segment, it sends back ack=180, indicating the second segment's data is 100~179 → data length = 180 − 100 = **80 bytes**.
(4) The first segment is lost and the second arrives first (sequence number 100, while B expects 70) → B sends a duplicate acknowledgment with acknowledgment number = **70** (expecting byte 70).

#### Figure Question 3 (Original question number 5-49): UDP Header Parsing

UDP header in hexadecimal: **CB84 000D 001C 001C**, with every 4 hexadecimal digits representing 2 bytes.

(1) Source port = 0xCB84 = **52100**.
(2) Destination port = 0x000D = **13**.
(3) Total length = 0x001C = **28 bytes**.
(4) Data length = 28 − 8 = **20 bytes**.
(5) Port 13 is a well-known port (<1024, server side, daytime service); 52100 is an ephemeral client port (49152~65535) → the direction is **client → server**.
(6) The client process is the daytime client process using ephemeral port **52100**; the server process is the daytime service process on port 13.

---

### Assignment 6 · Chapter 7 Part

#### Textbook Question 15: TCP Send Window Changes

Convention: TCP numbers by byte, initial sequence number seq=0; send window 2 KB = 2048 B; A sends 3 KB = 3072 B in total (bytes 0~3071).

| Step | Event | Send window | Sent but unacknowledged | Available window |
| --- | --- | --- | --- | --- |
| (0) Initial | Connection established | [0, 2047] | None | [0, 2047] |
| (1) | Send 1 KB (0~1023) | [0, 2047] | 0~1023 | [1024, 2047] |
| (2) | Continue sending until the window is used up (1024~2047) | [0, 2047] | 0~2047 | None (0) |
| (3) | Receive acknowledgment for byte 1000 (ack=1001) | [1001, 3048] | 1001~2047 | [2048, 3048] |
| (4) | Send another 850 B (2048~2897) | [1001, 3048] | 1001~2897 | [2898, 3048] |
| (5) | Receive ack=900 (late/duplicate acknowledgment <1001, discarded) | [1001, 3048] | 1001~2897 | [2898, 3048] |
| (6) | Receive acknowledgment for byte 2047 (ack=2048) | [2048, 4095] | 2048~2897 | [2898, 4095] (actual remaining data 2898~3071, 174 B in total) |
| (7) | Send all remaining data (2898~3071) | [2048, 4095] | 2048~3071 | [3072, 4095] (window space free, no more data to send) |
| (8) | Receive ack=3072 | [3072, 5119] | None | [3072, 5119] (no more data to send) |

Key points: Acknowledgment number ack=N means bytes 0~N−1 have all been received and byte N is expected next; send window front edge = back edge + window size − 1; ack=900 is less than the window back edge 1001, so it is an old acknowledgment and does not move the window.

#### Figure Question 2 (Original question number 5-38): Slow Start and Congestion Avoidance

> Convention note: According to the common convention of the course standard answer, after slow start doubles from 1 to 4, the next round is capped at ssthresh = 6 (rather than 8) and then switches to congestion avoidance. If the class convention is "double to 8 > 6 and then switch to congestion avoidance", the results shift starting from RTT 12: RTT 12~15 are 8, 9, 10, 11; the two conventions agree for the first 11 rounds, and in the exam answer according to the course convention.

Conditions: initial ssthresh = 8 (segments), the network times out when cwnd rises to 12, and slow start and congestion avoidance are used.
Rules: Slow start doubles every RTT and switches to congestion avoidance after reaching ssthresh (+1 per RTT); after a timeout, ssthresh = cwnd/2 = 6, cwnd = 1, and slow start restarts (when the slow-start doubling exceeds ssthresh, it is capped at ssthresh).

| Transmission round (RTT) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cwnd (segments) | 1 | 2 | 4 | 8 | 9 | 10 | 11 | 12 | 1 | 2 | 4 | 6 | 7 | 8 | 9 |

Reasons for the changes:

- RTT 1~4: Slow start; cwnd doubles each round: 1 → 2 → 4 → 8 (reaching ssthresh=8).
- RTT 5~8: Congestion avoidance, +1 per round: 9 → 10 → 11 → 12.
- A timeout occurs at cwnd=12: ssthresh = 12/2 = 6, cwnd is reset to 1, and slow start restarts.
- RTT 9~11: Slow start 1 → 2 → 4; if doubling to 8 next round it would exceed ssthresh=6, so RTT 12 takes 6 (capped) and switches to congestion avoidance.
- RTT 13~15: Congestion avoidance +1 per round: 7 → 8 → 9.

---

> Cross-check note: The course assignment did not provide official standard answers. These answers mainly follow the courseware conventions (formulas and rules for delay, Shannon, Nyquist, CDMA, CRC, CSMA/CD, switching tables, RIP, OSPF, IP fragmentation, and CIDR are all taken from the courseware); the two questions on TCP send window and congestion window were cross-checked and match publicly available textbook answers; questions such as 4-11, 4-25, and 4-26 that have multiple valid expressions or partitions have been noted in the explanations.
