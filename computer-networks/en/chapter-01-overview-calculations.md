# Chapter 1 Overview · Calculations

> This file explains the calculations from scratch: units first, then formulas, then worked examples. Every question includes the full problem statement, so you don't need to flip back.
> For the concepts, see [chapter-01-overview-concepts.md](chapter-01-overview-concepts.md).

## 0. Learn Unit Conversion First

This is where points are easiest to lose. Remember this table first:

| Name | Conversion |
| --- | --- |
| 1 byte B | 8 bit |
| 1 kbit/s | 10³ bit/s |
| 1 Mbit/s | 10⁶ bit/s |
| 1 Gbit/s | 10⁹ bit/s |
| 1 KB (courseware example convention) | 2¹⁰ B = 1024 B |
| 1 MB (courseware example convention) | 2²⁰ B = 1,048,576 B |
| 1 ms | 10⁻³ s |
| 1 μs | 10⁻⁶ s |
| 1 ns | 10⁻⁹ s |

Notes:

- Communication rates use powers of 10: 1 Mbit/s = 10⁶ bit/s, 1 Gbit/s = 10⁹ bit/s.
- Whether data amounts use powers of 2 or powers of 10 depends on the question. The 100 MB in the courseware example is computed as 2²⁰ B; if a homework question states "1M=10⁶", compute with 10⁶ B.
- A 100 Mbps broadband connection has a theoretical peak of 100 ÷ 8 = 12.5 MB/s; a 1000M connection has a theoretical peak of 125 MB/s.
- Converting bit to Byte requires dividing by 8, not just changing the unit name.

## 1. The Four Delays

| Delay | Where it occurs | Formula | What determines it |
| --- | --- | --- | --- |
| Transmission delay (sending delay) | The NIC pushes the frame's bits onto the link | frame length (bit) ÷ transmission rate (bit/s) | Frame length, bandwidth |
| Propagation delay | The signal travels along the link | distance (m) ÷ propagation speed (m/s) | Distance, medium |
| Processing delay | The router inspects the header and looks up the table | No fixed formula | Device performance, protocol complexity |
| Queuing delay | Waiting in the router buffer | No fixed formula | Traffic load, queue length |

Total delay = transmission delay + propagation delay + processing delay + queuing delay. If the question says "ignore processing delay and queuing delay", compute only the first two.

Why it is computed this way:

- Transmission delay: how many bits can be pushed into the link per second. A frame has 8000 bit; the NIC pushes 10⁷ bit per second, so it takes 8000 ÷ 10⁷ seconds.
- Propagation delay: how many meters per second a bit travels in the medium. Distance is 1000 km; in fiber it travels 2×10⁸ m per second, so it takes 10⁶ ÷ (2×10⁸) seconds.
- Transmission delay is independent of link length; propagation delay is independent of bandwidth.
- Increasing bandwidth only reduces transmission delay; it does not change propagation speed or propagation delay.

Reference propagation speeds: 3.0×10⁸ m/s in vacuum, about 2.2×10⁸ m/s in copper, about 2.0×10⁸ m/s in fiber.

### RTT

RTT is round-trip time. For a simple link, RTT ≈ 2 × one-way propagation delay.

- Given one-way propagation delay, find RTT: multiply by 2.
- Given RTT, find one-way propagation delay: divide by 2.
- Asking "when the receiver finishes receiving": transmission delay + one-way propagation delay, i.e. transmission delay + RTT ÷ 2.
- Asking "when the sender receives the acknowledgment": transmission delay + RTT.

### Delay-Bandwidth Product

Delay-bandwidth product = propagation delay × bandwidth, in bits. It is equivalent to the volume of a pipe: during the time a bit takes to travel from one end of the link to the other, how many bits the sender has pushed into the link in total.

### Effective Data Rate

Effective data rate = data amount ÷ (transmission time + RTT). It computes the average rate when the time spent waiting for acknowledgments is also counted.

## 2. Smallest Example: One 8000-bit Frame

**Question**: A 1000 km fiber link has a propagation speed of 2×10⁸ m/s and a bandwidth of 10 Mbit/s. Send one 8000 bit frame, ignoring processing delay and queuing delay. Find the transmission delay, propagation delay, and total delay.

**Solution**:

- Transmission delay = 8000 bit ÷ 10⁷ bit/s = 8×10⁻⁴ s = 0.8 ms.
- Propagation delay = 1000×1000 m ÷ (2×10⁸ m/s) = 10⁶ ÷ (2×10⁸) = 5×10⁻³ s = 5 ms.
- Total delay = 0.8 + 5 = 5.8 ms.

Why add them: the last bit is pushed onto the link at 0.8 ms and still needs to travel 5 ms in the fiber to reach the receiver, so the moment the whole frame is received is 5.8 ms.

If the bandwidth is increased to 100 Mbit/s: transmission delay = 8000 ÷ 10⁸ = 8×10⁻⁵ s = 0.08 ms; propagation delay is still 5 ms; total delay is 5.08 ms. Bandwidth increased 10-fold, but total delay did not drop to 1/10.

## 3. Example 1 (Courseware 1.5.4): Four Cases for a 1000 km Fiber

**Question**: Node A wants to send a data block to Node B over a 1000 km fiber link. Assume processing delay and queuing delay are ignored, and the fiber propagation speed is 2×10⁸ m/s. Calculate the total delay in the following cases: (1) data block size 100 MB, channel bandwidth 1 Mbit/s; (2) data block size 100 MB, channel bandwidth 100 Mbit/s; (3) data block size 1 B, channel bandwidth 1 Mbit/s; (4) data block size 1 B, channel bandwidth 1 Gbit/s. Also verify whether the statement "the higher the data transmission rate, the smaller the total transmission delay" is correct.

**Solution**:

Compute the propagation delay first; all four cases use this value:

1000 km = 1000×1000 m = 10⁶ m

Propagation delay = 10⁶ ÷ (2×10⁸) = 5×10⁻³ s = 5 ms

**Case (1): 100 MB, 1 Mbit/s**

- Convert data amount to bits: 100 × 2²⁰ B × 8 = 838,860,800 bit.
- Transmission rate: 1 Mbit/s = 10⁶ bit/s.
- Transmission delay = 838,860,800 ÷ 10⁶ = 838.8608 s.
- Total delay = 838.8608 + 0.005 ≈ 838.9 s.

**Case (2): 100 MB, 100 Mbit/s**

- Transmission rate = 100×10⁶ = 10⁸ bit/s.
- Transmission delay = 838,860,800 ÷ 10⁸ = 8.388608 s.
- Total delay = 8.388608 + 0.005 = 8.393608 s ≈ 8.394 s.

**Case (3): 1 B, 1 Mbit/s**

- 1 B = 8 bit.
- Transmission delay = 8 ÷ 10⁶ = 8×10⁻⁶ s = 8 μs.
- Total delay = 0.008 ms + 5 ms = 5.008 ms.

**Case (4): 1 B, 1 Gbit/s**

- Transmission rate = 10⁹ bit/s.
- Transmission delay = 8 ÷ 10⁹ = 8×10⁻⁹ s = 8 ns.
- Total delay = 5 ms + 0.000008 ms = 5.000008 ms.

**Conclusion**: For large files, transmission delay dominates, and increasing bandwidth gives obvious gains; for small packets, propagation delay dominates, and raising bandwidth from 1 Mbit/s to 1 Gbit/s leaves total delay almost unchanged. High-speed links increase the transmission rate, not the propagation speed of bits on the link.

## 4. Example 2 (Courseware): Effective Data Rate

**Question**: Node A wants to send 100 MB of data to Node B at a rate of 100 Mbit/s, with an RTT of 2 s. Assume A can continue sending data to B only after receiving B's acknowledgment, and the acknowledgment is very short. Calculate the effective data rate at which A sends data to B.

**Solution**:

- Data amount = 100 × 2²⁰ × 8 = 838,860,800 bit.
- Transmission delay = 838,860,800 ÷ 10⁸ = 8.388608 s.
- Total elapsed time = transmission delay + time waiting for acknowledgment = 8.388608 + 2 = 10.388608 s.
- Effective data rate = 838,860,800 ÷ 10.388608 ≈ 80.7×10⁶ bit/s = 80.7 Mbit/s.

Why it is lower than 100 Mbit/s: two seconds of the total elapsed time are spent waiting for the acknowledgment, during which no data is sent. When the data amount is small, RTT accounts for a larger share, and the effective data rate is even lower.

## 5. Example 3 (Courseware): Delay-Bandwidth Product

**Question**: A 1000 km fiber link has a propagation speed of 2×10⁸ m/s and a bandwidth of 100 Mbit/s. Find the delay-bandwidth product of this link and explain its meaning.

**Solution**:

- Propagation delay = 10⁶ ÷ (2×10⁸) = 5×10⁻³ s = 5 ms.
- Bandwidth = 100 Mbit/s = 10⁸ bit/s.
- Delay-bandwidth product = 5×10⁻³ s × 10⁸ bit/s = 5×10⁵ bit = 500,000 bit = 500 kbit.
- In bytes: 500,000 ÷ 8 = 62,500 B = 62.5 KB.

Meaning: think of the link as a pipe; the signal takes 5 ms to go from one end to the other, and in those 5 ms the sender pours bits into the pipe at 10⁸ bit per second, for a total of 500 kbit. The pipe can hold 500 kbit at the same time.

## 6. Assignment 1 Question 2

**Question**: A point-to-point link is 100 km long, the propagation speed of data on the link is 10⁸ m/s, and the link bandwidth is 20 Mbps. Given that the transmission delay and propagation delay of an already sent packet are equal, how large is this packet?

**Solution**:

- Propagation delay = 100 km ÷ 10⁸ m/s = 100×1000 m ÷ 10⁸ m/s = 10⁵ ÷ 10⁸ = 10⁻³ s = 1 ms.
- Transmission delay = propagation delay = 1 ms = 10⁻³ s.
- Packet size = transmission rate × transmission delay = 20×10⁶ bit/s × 10⁻³ s = 2×10⁴ bit.
- In bytes: 2×10⁴ ÷ 8 = 2500 B = 2.5 KB.

Answer: 2500 B (or 2.5 KB, or 2×10⁴ bit).

Common mistake: 2×10⁴ bit is not 2×10⁴ KB. Converting bit to Byte requires dividing by 8.

## 7. Assignment 1 Question 28 (Textbook Chapter 1 Exercise 28)

**Question**: Suppose a link has a bandwidth of 10 Mbps and a round-trip time RTT of 100 ms. To send a data packet of 4000 bytes, ignoring processing delay and queuing delay, what is the total delay?

**Solution**:

- Data amount = 4000 B × 8 = 32,000 bit.
- Transmission delay = 32,000 ÷ 10⁷ = 3.2×10⁻³ s = 3.2 ms.
- RTT = 100 ms, one-way propagation delay = 100 ÷ 2 = 50 ms.
- Total delay = transmission delay + one-way propagation delay = 3.2 + 50 = 53.2 ms.

Answer: 53.2 ms.

About "seeing RTT means multiplying by 2": RTT is already round-trip, equal to 2 × one-way propagation delay. If the question asks "when the receiver finishes receiving", use RTT ÷ 2; if it asks "when the sender receives the acknowledgment", use the full RTT (3.2 + 100 = 103.2 ms). Do not multiply the transmission delay by 2 again.

## 8. Assignment 1 Question 3 (2023 National Unified Exam)

**Question**: In the packet-switched network shown in the figure below, hosts H1 and H2 are interconnected through a router. The bandwidth of both link segments is 100 Mb/s, and the delay-bandwidth product (one-way propagation delay × bandwidth) of each is 1000 b. If H1 sends a file of size 1 MB to H2 and the packet length is 1000 B, then from the moment H1 starts sending to the moment H2 receives all the data of the file, what is the minimum time required? (Note: 1M=10⁶.)

Figure: H1 — 100 Mb/s — router — 100 Mb/s — H2.

**Solution**:

Step 1: find the propagation delay of each link segment.

Delay-bandwidth product = propagation delay × bandwidth, so:

Propagation delay = delay-bandwidth product ÷ bandwidth = 1000 bit ÷ 100×10⁶ bit/s = 10⁻⁵ s = 10 μs

Step 2: find the size and transmission delay of each packet.

- Packet length = 1000 B = 1000×8 = 8000 bit.
- Transmission delay per link segment = 8000 ÷ 100×10⁶ = 8×10⁻⁵ s = 80 μs.

Step 3: find the number of packets.

- 1 MB = 10⁶ B (the problem states 1M=10⁶).
- Number of packets = 10⁶ ÷ 1000 = 1000.

Step 4: compute the time for the first packet to reach H2.

- H1 sends: 80 μs;
- Link 1 propagates: 10 μs;
- Router forwards: 80 μs;
- Link 2 propagates: 10 μs;
- Total: 80 + 10 + 80 + 10 = 180 μs.

Step 5: compute the total time.

- After that, one packet arrives every 80 μs, for the remaining 999 packets;
- Total time = 180 + 999×80 = 80,100 μs = 80.1 ms.

Answer: 80.1 ms.

Timeline (unit: μs):

| Packet | H1 starts sending | H1 finishes sending | Router finishes receiving | Router finishes sending | H2 finishes receiving |
| --- | --- | --- | --- | --- | --- |
| P1 | 0 | 80 | 90 | 170 | 180 |
| P2 | 80 | 160 | 170 | 250 | 260 |
| P3 | 160 | 240 | 250 | 330 | 340 |
| P1000 | 79,920 | 80,000 | 80,010 | 80,090 | 80,100 |

Why it is not 1000×180: the links form a pipeline. While the router sends P1, H1 is sending P2; while the router sends P2, H1 is sending P3. The first packet pays "transmission + propagation" twice; each additional packet only adds one transmission delay of 80 μs.

"How to compute the packet length": the packet length is the 1000 B given in the problem and needs no calculation; what needs calculating is how many bits it is, how long the transmission delay is, and how many packets there are in total.

## 9. Assignment 1 Question 4 (2025 National Unified Exam): Three Switching Modes

**Question** (full text): A network topology is shown in the figure below. When the network runs in circuit-switching mode, host H1 establishes a circuit with H2 with a bandwidth of 10 Mb/s, and the circuit establishment time is 32 μs; when it runs in packet-switching mode, the packet length is 400 B, and packet header overhead is ignored. Now H1 sends a 2 MB (1M=10⁶) file to H2. When circuit switching, message switching, and packet switching are used respectively, H2 needs at least T1, T2, and T3 time to receive the entire file contents. Please calculate the values of T1, T2, and T3.

Topology: H1 — 10 Mb/s — R1 — 100 Mb/s — R2 — 1000 Mb/s — H2.

![2025 National Unified Exam: timelines of the three switching modes](../figures/ch01-switching-timelines.svg)


### First Convert the File Size to Bits

2 MB = 2×10⁶ B = 16×10⁶ bit = 16 Mbit.

All three switching modes below start from these 16 Mbit; the only difference is "how to move 16 Mbit across three link segments".

### Circuit Switching T1

Circuit switching has two steps: establish the connection, then transmit the data.

1. Establish the connection: 32 μs = 32×10⁻⁶ s.
2. Transmit the data: circuit bandwidth 10 Mb/s = 10⁷ bit/s, so 16×10⁶ bit ÷ 10⁷ bit/s = 1.6 s.
3. T1 = 1.6 + 0.000032 = 1.600032 s.

Why 10 Mb/s is used: the circuit established is 10 Mb/s, and the whole path is computed at 10 Mb/s, not 1000 Mb/s.

### Message Switching T2

Message switching treats the 2 MB as one whole message, without fragmentation. Each router must "receive the whole thing, store it, then send it to the next segment", so the times of the three link segments add directly.

| Link | Bandwidth | Transmission time of the whole message |
| --- | --- | --- |
| L1: H1→R1 | 10 Mb/s | 16×10⁶ ÷ 10⁷ = 1.6 s |
| L2: R1→R2 | 100 Mb/s | 16×10⁶ ÷ 10⁸ = 0.16 s |
| L3: R2→H2 | 1000 Mb/s | 16×10⁶ ÷ 10⁹ = 0.016 s |

T2 = 1.6 + 0.16 + 0.016 = 1.776 s.

Why it cannot be pipelined: there is only one message, and R1 has not finished receiving it before 1.6 s, so it cannot start sending to R2. Thus each segment has to wait for the previous segment to finish completely.

### Packet Switching T3

Packet switching cuts the 2 MB into 5000 small packets; each packet can be forwarded independently, and different packets can advance on different links at the same time. This is pipelining.

Step 1: number of packets and transmission delay per packet.

- Packet length 400 B = 3200 bit.
- Number of packets = 2×10⁶ B ÷ 400 B = 5000.
- L1 transmission delay per packet = 3200 ÷ 10⁷ = 320 μs.
- L2 transmission delay per packet = 3200 ÷ 10⁸ = 32 μs.
- L3 transmission delay per packet = 3200 ÷ 10⁹ = 3.2 μs.

Step 2: the first packet traverses all three segments.

P1: H1 sends for 320 μs → R1 finishes receiving; R1 sends for 32 μs → R2 finishes receiving; R2 sends for 3.2 μs → H2 finishes receiving.

Time for the first packet to reach H2 = 320 + 32 + 3.2 = 355.2 μs.

Step 3: how often each subsequent packet arrives.

The bottleneck is L1, which can send only one packet to R1 every 320 μs. So H2 receives one packet every 320 μs.

Total time = 355.2 μs for the first packet + 4999 remaining packets × 320 μs

= 355.2 + 1,599,680 = 1,600,035.2 μs = 1.6000352 s.

Another way to see it: the moment the last packet leaves H1 = 5000×320 μs = 1.6 s; it still needs the L2 and L3 transmission delays of 32 + 3.2 = 35.2 μs, so T3 = 1.6 s + 35.2 μs = 1.6000352 s.

### Comparison of Results

| Mode | Calculation | Result |
| --- | --- | --- |
| Circuit switching T1 | Setup 32 μs + 16 Mbit ÷ 10 Mb/s | 1.600032 s |
| Message switching T2 | Whole message segment by segment 1.6 + 0.16 + 0.016 | 1.776 s |
| Packet switching T3 | 5000×320 μs + 32 μs + 3.2 μs | 1.6000352 s |

So T1 < T3 < T2. Circuit switching is 3.2 μs faster than packet switching, and message switching is the slowest.

Why circuit and packet differ by so little: both have the same 1.6 s bottleneck transmission time; circuit pays an extra 32 μs for connection setup, while packet pays an extra 35.2 μs for the last packet to traverse L2 and L3. Since 32 < 35.2, circuit is slightly faster.

## 10. Group C: If Bandwidth Is Increased, Does Total Delay Drop to 1/10?

**Question**: A 2000 km fiber link has a propagation speed of 2×10⁸ m/s, and its bandwidth is upgraded from 10 Mbit/s to 100 Mbit/s. Xiao Ming says: "The bandwidth increased 10-fold, so the delay of sending a 500 B packet will also drop to 1/10 of the original." Calculate the total delay of this packet on the link before and after the upgrade (ignoring processing delay and queuing delay), and point out where Xiao Ming's statement is wrong.

**Solution**:

- Propagation delay = 2000×1000 m ÷ (2×10⁸ m/s) = 2×10⁶ ÷ (2×10⁸) = 10⁻² s = 10 ms.
- 500 B = 500×8 = 4000 bit.
- Before upgrade, 10 Mbit/s: transmission delay = 4000 ÷ 10⁷ = 4×10⁻⁴ s = 0.4 ms; total delay = 10 + 0.4 = 10.4 ms.
- After upgrade, 100 Mbit/s: transmission delay = 4000 ÷ 10⁸ = 4×10⁻⁵ s = 0.04 ms; total delay = 10 + 0.04 = 10.04 ms.

Xiao Ming's error: increasing bandwidth only reduces the transmission delay from 0.4 ms to 0.04 ms; the 10 ms propagation delay is unchanged. Total delay goes from 10.4 ms to 10.04 ms, a decrease of only about 3.5%, far from 1/10.

## 11. Five-Step Template for Calculations and Common Mistakes

Five-step template:

1. Draw a timeline, mark the start and end points, and confirm which segment the question asks for.
2. Unify units: convert data amounts to bit, rates to bit/s, distances to m, and times to s.
3. Decide which delays to compute; if the question says to ignore processing delay and queuing delay, don't compute them.
4. Substitute into the formulas and write each step clearly.
5. Check the order of magnitude: the transmission delay of 1 B should be on the microsecond scale, and that of 100 MB on the second scale.

Common mistakes:

- 1 B = 8 bit; converting bit to Byte means dividing by 8.
- Whether 1 MB is 2²⁰ B or 10⁶ B depends on the question.
- 1 Mbit/s = 10⁶ bit/s, not 2²⁰.
- RTT is round-trip; if asking when the receiver finishes receiving, use RTT÷2; if asking when the acknowledgment is received, use the full RTT.
- Transmission delay is independent of link length; propagation delay is independent of bandwidth.
- The delay-bandwidth product is in bits, not bit/s.
- Pipeline total time = first packet time + (N−1)×transmission delay, not N×first packet time.
- Message switching stores and forwards the whole message segment by segment and cannot be pipelined.
- When the number of packets is not an integer, round up.

## 12. Question List

| Question | Type | Key method |
| --- | --- | --- |
| Smallest example: 8000 bit frame | Transmission/propagation/total delay | Add the two delays |
| Example 1: 1000 km, four cases | Transmission delay vs propagation delay | Compute separately, then add |
| Example 2: 100 MB, RTT 2 s | Effective data rate | Data amount ÷ (transmission time + RTT) |
| Example 3: 1000 km, 100 Mbit/s | Delay-bandwidth product | Propagation delay × bandwidth |
| Assignment 1 Question 2 | Transmission delay = propagation delay | Find propagation delay first, then multiply by bandwidth |
| Assignment 1 Question 28 | RTT and total delay | One-way propagation = RTT÷2 |
| Assignment 1 Question 3 (2023) | Two-segment link pipeline | First packet 180 μs + 999×80 μs |
| Assignment 1 Question 4 (2025) | Circuit/message/packet | Circuit 1.6 s + 32 μs; message segment by segment; packet pipeline |
| Group C: 2000 km, 10→100 Mbit/s | Bandwidth and total delay | Propagation delay dominates |
