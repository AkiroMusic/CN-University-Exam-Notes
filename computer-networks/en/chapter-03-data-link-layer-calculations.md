# Chapter 3 Data Link Layer · Calculations

> From scratch: method first, then worked examples. Every question includes the full problem statement, so you don't need to look things up.
> For the concepts, see [chapter-03-data-link-layer-concepts.md](chapter-03-data-link-layer-concepts.md).

## 0. Map of Calculation Questions in This Chapter

| Question type | Core method | Corresponding questions |
| --- | --- | --- |
| CRC check | Modulo-2 division; the remainder is the FCS | Assignment Question 2; Practice Q22 |
| PPP transparent transmission | Byte destuffing; bit destuffing | Practice Q3, Q13 |
| Binary exponential backoff | k = min(i,10), range of r, maximum wait | Practice Q4, Q15, Q21 |
| Minimum frame length and contention period | Minimum frame length = 2 × one-way propagation delay × bandwidth | Practice Q12; Assignment 1 Gbps question |
| Hub and switch bandwidth | Shared vs. dedicated; full-duplex multiply by 2 | Assignment Questions 9, 10; Practice Q17, Q25 |
| Data transmission time | Data amount ÷ bandwidth | Practice Q5 |
| Switch switching table | Learn source MAC, look up destination MAC, flood/forward | Assignment Question 3 |

## 1. CRC Check

### 1.1 Method

1. Write the generator polynomial as a binary divisor G. For example, G(x)=x³+x+1 is written as 1011.
2. The number of bits in G minus 1 is the number of redundant bits r. 1011 has 4 bits, so r=3.
3. Append r zeros to the data to get the dividend.
4. Divide by G using modulo-2 division: align with the leftmost 1 each time, XOR bit by bit, no borrow.
5. Divide until the remainder has fewer than r bits; the remainder is the FCS.
6. What is sent is "original data + FCS". The receiver divides by the same G; a remainder of 0 means no bit error is considered to have occurred.

Memory aid: divisor 1011 has 4 bits, so append 3 zeros, and the remainder is also 3 bits.

### 1.2 Question 1 (Assignment 3, Textbook Chapter 3 Exercise 2)

**Question**: Compute the CRC check code: data bits 101101, generator polynomial G(x)=x³+x+1.

**Solution**:

- G(x)=x³+x+1 corresponds to divisor 1011, which has 4 bits, so the redundant code has r = 3 bits.
- Append 3 zeros after the data 101101: 101101000.
- Modulo-2 division:

```text
101101000
1011
----
000001000    (first XOR)
     1011
     ----
000000011    (remainder 011)
```

- Remainder = 011.
- FCS = 011.
- Codeword sent = 101101 + 011 = 101101011.

Answer: CRC check code is 011; the transmitted sequence is 101101011.

Receiver verification: divide 101101011 by 1011; the remainder is 000, meaning no bit error was detected.

### 1.3 Question 2 (Practice 3 Q22)

**Question**: If A uses CRC checking when sending data to B, and the divisor G=10011 produced by the generator polynomial, then when the bit string received by B is ____, it can be concluded that no error occurred during transmission. [2023]
A. 10111 0000
B. 10111 0100
C. 10111 1000
D. 10111 1100

**Solution**:

G=10011 has 5 bits, so the redundant code has 4 bits. Divide each of the four options by 10011 and look at the remainder:

| Option | Received bit string | Remainder when divided by 10011 |
| --- | --- | --- |
| A | 101110000 | 1100 |
| B | 101110100 | 1000 |
| C | 101111000 | 0100 |
| D | 101111100 | 0000 |

Only D has remainder 0, so choose D.

**Answer**: D, 10111 1100.

## 2. PPP Transparent Transmission

### 2.1 Byte Stuffing (Asynchronous Transmission)

PPP uses byte stuffing in asynchronous transmission:

| Original byte | After stuffing |
| --- | --- |
| 7E | 7D 5E |
| 7D | 7D 5D |
| Control character less than 0x20 | 7D + (original byte + 0x20), e.g. 03 → 7D 23 |

The receiver reverses it: 7D 5E becomes 7E, 7D 5D becomes 7D, 7D 23 becomes 03.

### 2.2 Question 3 (Practice 3 Q3)

**Question**: The data part of a PPP frame (written in hexadecimal) is 7D5EFE277D5D7D5D657D5E. What is the real data? (Write it in hexadecimal.)

**Solution**:

Restore segment by segment:

- 7D 5E → 7E
- FE → FE
- 27 → 27
- 7D 5D → 7D
- 7D 5D → 7D
- 65 → 65
- 7D 5E → 7E

Real data: **7E FE 27 7D 7D 65 7E**.

### 2.3 Bit Stuffing (Synchronous Transmission)

Rule: the sender inserts a 0 immediately after every 5 consecutive 1s; the receiver deletes the 0 after every 5 consecutive 1s.

Purpose: prevent 01111110 (0x7E) from appearing in the data and being confused with the PPP frame's flag field.

### 2.4 Question 4 (Practice 3 Q13)

**Question**: PPP uses synchronous transmission to send the bit string 01011111001. After bit stuffing, the bit string is ____.
A. 010011111001
B. 010111101001
C. 010111110001
D. 010111110010

**Solution**:

Original string: 0 1 0 1 1 1 1 1 0 0 1

Bits 4 through 8 are 5 consecutive 1s; insert a 0 after these 5 ones, giving:

0 1 0 1 1 1 1 1 0 0 0 1 = **010111110001**

Answer: C.

## 3. Binary Exponential Backoff Algorithm

### 3.1 Rules

1. Basic backoff time = 2t (contention period). For 10 Mb/s Ethernet it is 512 bit times = 51.2 μs.
2. k = min(number of retransmissions, 10).
3. Pick a random number r from {0, 1, …, 2^k − 1}.
4. Waiting time = r × basic backoff time.
5. If still unsuccessful after 16 retransmissions, discard the frame and report to the higher layer.

1st collision k=1, r ∈ {0,1}; 2nd collision k=2, r ∈ {0,1,2,3}; 3rd collision k=3, r ∈ {0,…,7}.

### 3.2 Question 5 (Practice 3 Q4)

**Question**: There are only two stations on an Ethernet; they send data at the same time and a collision occurs. They retransmit according to the truncated binary exponential backoff algorithm. The number of retransmissions is denoted i, i=1, 2, 3, … Calculate the probability of failure on the 3rd retransmission.

**Solution**:

On the i-th retransmission, both sides each pick r randomly from 2^i values. The condition for another collision is that the two pick the same r.

- Probability of failure on the i-th retransmission = 2^i × (1/2^i)² = 1/2^i.
- For the 3rd: 1/2³ = 1/8 = 12.5%.

Answer: 1/8 (12.5%).

### 3.3 Question 6 (Practice 3 Q15)

**Question**: Given that the contention period time slot of 10Base-T Ethernet is 51.2 microseconds, if a NIC experiences 4 consecutive collisions while sending a frame, the maximum time it waits before trying to retransmit the frame again, determined by the binary exponential backoff algorithm, is ____. [2023]
A. 51.2 microseconds
B. 204.8 microseconds
C. 768 microseconds
D. 819.2 microseconds

**Solution**:

- 4 consecutive collisions, k = min(4,10) = 4.
- The range of r is {0,…,2⁴−1} = {0,…,15}; maximum r = 15.
- Maximum wait = 15 × 51.2 μs = 768 μs.

Answer: C.

### 3.4 Question 7 (Practice 3 Q21)

**Question**: In the collision domain of a 10Base-T Ethernet, if host A experiences 11 consecutive collisions while sending a data frame to host B, the maximum interval before A tries to send this data frame again is ____. [2025]
A. 0.512 ms
B. 0.5632 ms
C. 52.3776 ms
D. 104.8064 ms

**Solution**:

- k = min(11,10) = 10.
- The range of r is {0,…,2¹⁰−1} = {0,…,1023}; maximum r = 1023.
- Maximum wait = 1023 × 51.2 μs = 52377.6 μs = 52.3776 ms.

Answer: C.

## 4. Minimum Frame Length and Contention Period

### 4.1 Formula

CSMA/CD requires: the sender has not finished transmitting the frame when the collision signal comes back.

Minimum frame length = 2 × one-way propagation delay × bandwidth

- 10 Mb/s Ethernet: contention period 2t = 51.2 μs, corresponding to 512 bit times, i.e. 64 B, so the minimum frame length is 64 B.
- Frames shorter than 64 B are invalid frames produced by collisions and are discarded.

### 4.2 Question 8 (Practice 3 Q12)

**Question**: Suppose a 100 Mbps LAN using the CSMA/CD protocol has a minimum frame length of 128 B. The maximum one-way propagation delay between two stations in one collision domain is ____.
A. 2.56 microseconds
B. 5.12 microseconds
C. 10.24 microseconds
D. 20.48 microseconds

**Solution**:

- Minimum frame length 128 B = 128×8 = 1024 bit.
- Time to transmit 1024 bit = 1024 ÷ 100×10⁶ = 1.024×10⁻⁵ s = 10.24 μs.
- 2 × one-way propagation delay ≤ 10.24 μs.
- One-way propagation delay ≤ 5.12 μs.

Answer: B.

### 4.3 Question 9 (Assignment 3 Question 2)

**Question**: In a network using the CSMA/CD protocol, the transmission medium is a single complete cable, the transmission rate is 1 Gbps, and the signal propagation speed in the cable is 200000 km/s. If the minimum data frame length is reduced by 800 bits, should the distance between the two farthest stations be increased or decreased? What is the minimum specific amount of increase or decrease?

**Solution**:

Minimum frame length L = 2 × τ × R, where τ is the one-way propagation delay and R is the bandwidth.

- Reducing the minimum frame length by 800 bit is equivalent to reducing 2τ by 800 ÷ 10⁹ = 8×10⁻⁷ s.
- τ decreases by 4×10⁻⁷ s.
- Distance change = propagation speed × change in τ = 200000 km/s × 4×10⁻⁷ s = 0.08 km = 80 m.

A shorter minimum frame length means the maximum allowed distance must also become shorter, so the distance needs to **decrease by at least 80 m**.

Answer: decrease, at least 80 m.

## 5. Hub and Switch Bandwidth

### 5.1 Rules

- Hub: all ports share the total bandwidth B. With N users transmitting simultaneously, the average per user is B/N; if one user occupies the channel continuously, the others can only wait, and their bandwidth is 0.
- Switch: each port has dedicated bandwidth B; in full-duplex, sending and receiving happen simultaneously, so each port's bidirectional bandwidth is 2B; total capacity of N ports = N × B × 2.

### 5.2 Question 10 (Assignment 3, Textbook Chapter 3 Exercise 9)

**Question**: A 10Base-T Ethernet uses a 10 Mbps shared hub to connect 8 computers, and all devices send data to different destinations at the same time. Questions:
(1) What is the actual usable bandwidth of each computer?
(2) If one computer occupies the channel continuously to transmit data, what does the usable bandwidth of the other computers become?

**Solution**:

(1) The hub's total bandwidth is 10 Mbps; with 8 computers using it simultaneously, the average is 10 ÷ 8 = 1.25 Mbps per computer.
(2) One computer occupies the channel continuously; the other computers sense the channel busy and can only wait, so their usable bandwidth is 0.

Answer: 1.25 Mbps; 0.

### 5.3 Question 11 (Assignment 3, Textbook Chapter 3 Exercise 10)

**Question**: A network uses a full-duplex 100 Mbps Ethernet switch to connect 4 computers, each connected to one port of the switch, and all pairs perform simultaneous bidirectional data transmission (e.g. A→B and B→A at the same time). Questions:
(1) What is the theoretical maximum bidirectional bandwidth of each computer?
(2) What must the switch's backplane bandwidth be at least to achieve non-blocking transmission?

**Solution**:

(1) Each port is 100 Mbps full-duplex: 100 Mbps sending + 100 Mbps receiving, 200 Mbps bidirectional in total.
(2) 4 ports × 200 Mbps = 800 Mbps = 0.8 Gbps.

Answer: 200 Mbps; 800 Mbps (0.8 Gbps).

### 5.4 Question 12 (Practice 3 Q17)

**Question**: A 16-port switch has 10/100M full-duplex auto-negotiation on every port. The bus bandwidth of this switch is ____.
A. 10M
B. 100M
C. 1.6G
D. 3.2G

**Solution**:

16 × 100 Mbps × 2 = 3200 Mbps = 3.2 Gbps.

Answer: D.

### 5.5 Question 13 (Practice 3 Q25)

**Question**: There are 10 stations (labeled A1, A2, A3, … A10) connected to an Ethernet. If all 10 stations are connected to a 10 Mbps Ethernet hub, what bandwidth can station A3 get?
A. 1 Mbps
B. 3 Mbps
C. 10 Mbps
D. 100 Mbps

**Solution**:

The hub shares 10 Mbps; with 10 stations using it simultaneously, the average per station is 10 ÷ 10 = 1 Mbps.

Answer: A.

## 6. Data Transmission Time

### Question 14 (Practice 3 Q5)

**Question**: For an image of 1024×768 pixels, each pixel requires 3 bytes. Assuming the image is not compressed and the extra overhead added during transmission is not considered, how many seconds does it take to transmit with a 56 kbps modem? How many milliseconds with a 100 Mbps Ethernet? (Write the answer to each question on one line, 2 questions in total)

**Solution**:

- Image size = 1024 × 768 × 3 = 2,359,296 B.
- Convert to bits: 2,359,296 × 8 = 18,874,368 bit.
- 56 kbps = 56,000 bit/s: 18,874,368 ÷ 56,000 ≈ 337.0 s.
- 100 Mbps = 100,000,000 bit/s: 18,874,368 ÷ 100,000,000 = 0.18874368 s = 188.7 ms.

Answer: 337.0 seconds; 188.7 milliseconds.

## 7. Switch Switching Table

### 7.1 Question 15 (Assignment 3 Question 3)

**Question**: An Ethernet is shown in the figure below. The switching tables of the two switches are initially empty. The hosts communicate in the following order: A→B, H→A, E→X, X→E. What are the final switching tables of the two switches (ignoring the aging time)? (Write the MAC address of host X as X_mac and its IP address as X_ip)

Topology:

- Switch 1: port 1 connects to A; port 2 connects to a hub, which connects to X and E; port 3 connects to D; port 4 connects to B; port 5 connects to C; port 6 connects to port 3 of Switch 2.
- Switch 2: port 1 connects to F; port 2 connects to G; port 3 connects to port 6 of Switch 1; port 4 connects to H; port 5 connects to I; port 6 connects to J.

![Assignment 3 Question 3: two switches and a hub topology](../figures/ch03-switch-table-topology.png)


**Solution**:

Step 1, A→B:

- Switch 1 receives A's frame on port 1 and learns A→1.
- Destination B is unknown, so it broadcasts to ports 2, 3, 4, 5, 6 (all except port 1).
- Switch 2 receives this frame on port 3 and learns A→3; destination B is unknown, so it broadcasts to all ports except port 3.

At this point:

- Switch 1: A→1
- Switch 2: A→3

Step 2, H→A:

- Switch 2 receives H's frame on port 4 and learns H→4.
- Destination A is known to be on port 3, so it forwards to port 3.
- Switch 1 receives this frame on port 6 and learns H→6; destination A is known to be on port 1, so it forwards to port 1.

At this point:

- Switch 1: A→1, H→6
- Switch 2: A→3, H→4

Step 3, E→X:

- E enters Switch 1 through the hub on port 2; Switch 1 learns E→2.
- Destination X is unknown, so it broadcasts to ports 1, 3, 4, 5, 6 (all except port 2).
- Switch 2 receives this frame on port 3 and learns E→3; destination X is unknown, so it broadcasts to all ports except port 3.

At this point:

- Switch 1: A→1, E→2, H→6
- Switch 2: A→3, E→3, H→4

Step 4, X→E:

- X enters Switch 1 through the hub on port 2; Switch 1 learns X→2.
- Destination E maps to port 2 in the switching table, the same as the incoming port, so Switch 1 discards the frame and does not forward it.
- Switch 2 never receives this frame, so it does not learn X.

Final switching tables:

Switch 1:

| Address | Interface |
| --- | --- |
| A | 1 |
| E | 2 |
| H | 6 |
| X | 2 |

Switch 2:

| Address | Interface |
| --- | --- |
| A | 3 |
| E | 3 |
| H | 4 |

Note: B, C, D, F, G, I, J have never sent a frame, so they do not appear in the switching tables. X's frame is filtered by Switch 1, so Switch 2 cannot learn X.

## 8. Formula Cheat Sheet and Common Mistakes

| Scenario | Formula or rule |
| --- | --- |
| CRC | Bits in divisor − 1 = number of appended zeros = number of remainder bits; modulo-2 division uses XOR |
| PPP byte stuffing | 7E→7D5E, 7D→7D5D, control character→7D+(original byte+0x20) |
| PPP bit stuffing | Insert 0 after every 5 consecutive 1s |
| Backoff | k=min(i,10), r∈{0,…,2^k−1}, wait=r×51.2 μs (10 Mb/s) |
| Minimum frame length | L=2×τ×R; 10 Mb/s Ethernet 64 B; contention period 51.2 μs=512 bit times |
| Hub bandwidth | Shared B; N users average B/N; when one occupies it, others get 0 |
| Switch bandwidth | Each port dedicated B; full-duplex bidirectional 2B; N-port total capacity N×B×2 |
| Data transmission time | Data amount (bit) ÷ bandwidth (bit/s) |
| Switch self-learning | Learn source MAC, look up destination MAC; flood if not found; discard if same port |

Common mistakes:

- The number of zeros appended for CRC is the number of bits in the divisor minus 1, not the number of bits in the divisor.
- Modulo-2 division is XOR, no borrow.
- PPP byte destuffing must look at two bytes together; do not leave 7D behind alone.
- Bit stuffing inserts a 0 after 5 consecutive 1s, not 6.
- The maximum k for backoff is 10; anything above 10 is treated as 10; 16 failures means discard.
- The contention period of 10 Mb/s Ethernet is 51.2 μs, not 51.2 ms.
- Full-duplex switch total capacity must be multiplied by 2; hub sharing is not multiplied by 2.
- An unknown destination address at a switch means flood, not discard; discard only when the destination port equals the incoming port.
- A switch only learns source MAC addresses, not destination MAC addresses; only hosts that have sent a frame appear in the table.

## 9. Question List

| Question | Type | Key method |
| --- | --- | --- |
| Assignment 3 Question 2 | CRC | Append 3 zeros, modulo-2 division, remainder 011 |
| Practice Q22 | CRC verification | Divide the four options by 10011; D has remainder 0 |
| Practice Q3 | PPP byte destuffing | 7D5E→7E, 7D5D→7D |
| Practice Q13 | PPP bit stuffing | Insert 0 after 5 consecutive 1s, choose C |
| Practice Q4 | Retransmission failure probability | Failure probability on the i-th try is 1/2^i; i=3 gives 1/8 |
| Practice Q15 | Maximum backoff wait | k=4, rmax=15, 15×51.2=768 μs |
| Practice Q21 | Maximum backoff wait | k=10, rmax=1023, 1023×51.2=52.3776 ms |
| Practice Q12 | Minimum frame length and propagation delay | 1024 bit ÷ 100 Mbps = 10.24 μs, one-way ≤5.12 μs |
| Assignment 1 Gbps | Change in minimum frame length | Distance decreases by 80 m |
| Assignment Question 9 | Hub bandwidth | 10÷8=1.25 Mbps; when one occupies it, others get 0 |
| Assignment Question 10 | Switch bandwidth | 200 Mbps each; 800 Mbps total |
| Practice Q17 | Total switch bandwidth | 16×100×2=3.2 Gbps |
| Practice Q25 | Hub shared bandwidth | 10÷10=1 Mbps |
| Practice Q5 | Transmission time | 18,874,368 bit ÷ bandwidth |
| Assignment Question 3 | Switching table | Learn source, look up destination, flood/forward/discard |
