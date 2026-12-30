# Chapter 6 Transport Layer and TCP Protocol · Calculations

> Start from zero: rules first, then worked examples. Every problem includes the full question text.
> For the concepts, see [chapter-06-transport-layer-and-tcp-concepts.md](chapter-06-transport-layer-and-tcp-concepts.md).

## 0. Map of Calculation Questions in This Chapter

| Question type | Core method | Corresponding problems |
| --- | --- | --- |
| Stop-and-wait channel utilization | `U = T_D / (T_D + RTT + T_A)` | Course slide formula |
| TCP sequence and acknowledgment numbers | One sequence number per data byte; SYN/FIN each take one | Homework 6 figure problem 1, Test Q22, Q25 |
| Three-way handshake sequence numbers | `SYN x → SYN+ACK y,x+1 → ACK x+1,y+1` | Test Q3 |
| Continuous ARQ / Go-back-N | Cumulative ACK, window sliding, timeout fallback | Homework 6 textbook problem 12, Test Q23 |
| TCP header length and MSS | Data offset unit 4B; MSS counts data only | Formula card |
| UDP header parsing | Split hex into 2B fields | Homework 6 figure problem 3 |
| UDP checksum | Pseudo-header + 16-bit one's complement sum | Course slide example |
| 2MSL / total connection time | Wait 2MSL after the last ACK | Chapter 7 comprehensive problem Q30 for full calculation |

## 1. Channel Utilization of Stop-and-Wait

### 1.1 Formula

```text
U = T_D / (T_D + RTT + T_A)
```

- `T_D`: transmission time of one data packet = data length ÷ transmission rate.
- `RTT`: round-trip time.
- `T_A`: transmission time of the acknowledgment packet = ACK length ÷ transmission rate.
- Units must be consistent: lengths in bits, rates in bit/s, time in s.

Why the denominator has `RTT`: after sending one packet, the sender must stop and wait for the ACK; the waiting time also occupies the channel cycle.

### 1.2 A Numerical Example

Conditions: data 1000 B, ACK 20 B, transmission rate 10 Mb/s, RTT = 20 ms.

- `T_D = 1000×8 ÷ 10×10⁶ = 0.8 ms`
- `T_A = 20×8 ÷ 10×10⁶ = 0.016 ms`
- `U = 0.8 ÷ (0.8 + 20 + 0.016) = 0.8 ÷ 20.816 ≈ 0.0384`

Result about 3.84%. When RTT is much greater than the transmission time, stop-and-wait spends most of the time waiting for ACKs, so continuous ARQ is needed.

## 2. TCP Sequence and Acknowledgment Numbers

### 2.1 Three Rules

1. TCP numbers by **bytes**, one sequence number per data byte.
2. A segment's `seq` = the sequence number of the first byte of the data in this segment.
3. Acknowledgment number `ack = N` means: everything up to `N−1` has been received, and the next expected byte is `N`.
4. `SYN` and `FIN` each consume one sequence number even if they carry no data.
5. A pure ACK carrying no data does not consume a sequence number.

![TCP sequence counting: SYN and FIN each take one sequence number](../figures/ch06-tcp-sequence-numbers.svg)

### 2.2 Test 6 Q22

**Full question**: When host A establishes a TCP connection with host B, the sequence number in the SYN segment sent is 1000; when disconnecting, the sequence number in the FIN segment sent by A to B is 5001. With no retransmission, the number of bytes of application-layer data A has sent to B is ( ).
A. 4002　B. 4001　C. 4000　D. 3999

**Solution**:

- SYN's sequence number is 1000, and SYN consumes 1 sequence number, so the first data byte is 1001.
- FIN's sequence number is 5001, and FIN itself occupies 5001, so the last data byte is 5000.
- Number of data bytes = 5000 − 1001 + 1 = 4000.

Answer: C.

Common mistake: do not use 5001−1000=4001; both SYN and FIN occupy sequence numbers, so both boundaries must be subtracted.

### 2.3 Test 6 Q25

**Full question**: Client A connects to FTP server B to upload data. When A establishes the data connection, it chooses the initial sequence number 100; each segment is 1000 B, each send window is 3000 B, and the file to transfer is 8000 B. When the connection is established and file transfer begins, the sequence number of the first byte of the file is ( ); when the file transfer finishes and A actively disconnects, the acknowledgment number in the second message of the disconnection is ( ).
A. 0, 8002　B. 100, 8001　C. 101, 8100　D. 101, 8102

**Solution**:

- During connection establishment, SYN's sequence number is 100, and SYN consumes 1 sequence number, so the sequence number of the file's first byte = 101.
- The file is 8000 B; the sequence number of the last byte = 101 + 8000 − 1 = 8100.
- A actively closes; A sends FIN, FIN's sequence number = 8100 + 1 = 8101.
- B's acknowledgment of FIN (the 2nd message of the four-way termination) has acknowledgment number = 8101 + 1 = 8102.
- So the answer is `101, 8102`, choose D.

The "each segment 1000 B" and "window 3000 B" in the problem are distractors: the file is a contiguous byte stream; the first byte's sequence number depends only on the initial sequence number, and the last byte depends only on the file length.

### 2.4 Homework 6 Figure Problem 1 (Textbook 5-23)

**Full question**: Host A sends two consecutive TCP segments to host B, with sequence numbers 70 and 100 respectively. Ask:
(1) How many bytes of data does the first segment carry?
(2) What should be the acknowledgment number in the acknowledgment B sends after receiving the first segment?
(3) If the acknowledgment number in the acknowledgment B sends after receiving the second segment is 180, how many bytes of data are in the second segment sent by A?
(4) If A's first segment is lost but the second segment reaches B, B sends an acknowledgment to A after receiving the second segment. What should this acknowledgment number be?

**Solution**:

(1) The first segment starts at 70, the second starts at 100, so the first segment's data is 70–99, length = 100 − 70 = 30 bytes.

(2) After B receives the first segment, the next byte expected is 100, so the acknowledgment number = 100.

(3) The second segment starts at 100; B's acknowledgment number 180 means the next expected byte is 180, so the second segment's data is 100–179, length = 180 − 100 = 80 bytes.

(4) The first segment is lost, and B still expects 70; the second segment arrives first with sequence number 100, which is out of order. B sends a duplicate acknowledgment with acknowledgment number = 70.

**Answer**: (1) 30 bytes; (2) 100; (3) 80 bytes; (4) 70.

## 3. Three-Way Handshake Calculation

### 3.1 Flow and Sequence Numbers

```text
A → B: SYN=1, seq=x
B → A: SYN=1, ACK=1, seq=y, ack=x+1
A → B: ACK=1, seq=x+1, ack=y+1
```

- The first SYN consumes 1 sequence number, so B acknowledges `x+1`.
- The second SYN also consumes 1 sequence number, so A acknowledges `y+1`.
- If the third ACK carries no data, it does not consume a sequence number; the next data segment still starts at `x+1`.

### 3.2 Test 6 Q3

**Full question**: Host A sends host B a TCP message (SYN=1, seq=11220), expecting to establish a TCP connection with B. If B receives and accepts this connection request, the correct TCP segment B may send to A is ( ).
A. (SYN=0, ACK=0, seq=11221, ack=11221)
B. (SYN=1, ACK=1, seq=11220, ack=11220)
C. (SYN=1, ACK=1, seq=11221, ack=11221)
D. (SYN=0, ACK=0, seq=11220, ack=11220)

**Solution**:

- The server accepts the connection, so the second handshake must have `SYN=1, ACK=1`, eliminating A and D.
- It received A's `seq=11220`; SYN consumes one sequence number, so the acknowledgment number is `ack=11221`, eliminating B.
- The server's own sequence number among the options is 11221, so choose C.

Answer: C.

## 4. Continuous ARQ / Go-back-N

### 4.1 Rules

- Packets within the send window can be sent consecutively.
- The receiver accepts in order; out-of-order packets are discarded.
- Cumulative acknowledgment: acknowledges the last packet that arrived in order; the acknowledgment number means "the next packet expected".
- After receiving an acknowledgment, the sender slides the window forward.
- After timeout, starting from the earliest unacknowledged packet, fall back and retransmit all packets already sent after it.

### 4.2 Homework 6 Textbook Problem 12

**Full question**: In the continuous ARQ protocol, if the send window size is 4 and packet sequence numbers are [1,6]. When the receiver receives packets 1, 2, and 4, how does the receiver acknowledge? How does the sender retransmit?

**Solution**:

- The initial send window is `[1,2,3,4]`; the sender can send 1, 2, 3, 4 consecutively.
- The receiver receives 1, 2, 4 in turn:
  - 1 and 2 arrive in order and are accepted.
  - 4 is out of order (missing 3); a Go-back-N receiver discards 4.
- The receiver sends a cumulative ACK for the last packet that arrived in order, packet 2: acknowledgment number 3 (expecting 3 next).
- After receiving the acknowledgment, the sender slides the window to `[3,4,5,6]` and can continue sending 5, 6.
- After packet 3 times out, Go-back-N retransmits starting from 3: retransmit 3, 4, 5, 6.

**Answer**: acknowledgment number 3 (also can be written as ACK 2, meaning acknowledged up to 2); window slides to [3,4,5,6]; after timeout retransmit 3, 4, 5, 6.

### 4.3 Test 6 Q23

**Full question**: In the continuous ARQ protocol, the send window size is 4 and the sequence number range is [1,15]. Suppose the receiver acknowledges that the next expected packet is number 6. At this time, after the sender receives the acknowledgment, the sequence numbers in the updated send window may be ( ).
A. [2,3,4,5]　B. [6,7,8,9]　C. [7,8,9,10]　D. [1,2,3,4]

**Solution**: The receiver expects 6, meaning 1–5 have all been received in order, and the trailing edge of the send window moves to 6. Window size 4, so the window is `[6,7,8,9]`.

Answer: B.

## 5. TCP Header Length and MSS

### 5.1 Header Length

The "data offset" field in the TCP header is 4 bits, with a unit of 4 bytes:

```text
TCP header length = data offset value × 4 bytes
```

| Data offset | Header length | Notes |
| ---: | ---: | --- |
| 5 | 20 B | Minimum fixed header |
| 8 | 32 B | 20 B fixed + 12 B options |
| 15 | 60 B | Maximum, options up to 40 B |

### 5.2 MSS

- MSS (Maximum Segment Size) is the maximum length of the TCP data field, excluding the TCP header.
- Default MSS = 536 B.
- TCP segment length = 536 + 20 = 556 B.
- IP datagram length = 556 + 20 = 576 B.
- If the problem gives MSS=1000 B, then a TCP segment carries at most 1000 B of data, and the total segment length = 1000 + TCP header length.

## 6. UDP Header Parsing

### 6.1 Header Format

```text
0          8          16         24         32
+----------+----------+----------+----------+
| Src port | Dst port |  Length  | Checksum |
+----------+----------+----------+----------+
|                   Data                    |
+-------------------------------------------+
```

Each field is 2 bytes. The length field includes the 8-byte UDP header and the data, so `data length = total length − 8`.

### 6.2 Homework 6 Figure Problem 3 (Textbook 5-49)

**Full question**: The following is a UDP header stored in hexadecimal format:

```text
CB84000D001C001C
```

Ask:
(1) What is the source port number?
(2) What is the destination port number?
(3) What is the total length of this user datagram?
(4) What is the data length?
(5) Is this packet in the client-to-server direction or the server-to-client direction?
(6) What is the client process?

**Solution**:

First split the 16 hexadecimal characters into groups of 4:

```text
CB84 | 000D | 001C | 001C
```

| Field | Hex | Decimal | Conclusion |
| --- | --- | ---: | --- |
| Source port | CB84 | 52100 | 52100 |
| Destination port | 000D | 13 | 13 |
| Length | 001C | 28 | 28 bytes |
| Checksum | 001C | 28 | 28 |

(1) Source port = 0xCB84 = 52100.
(2) Destination port = 0x000D = 13.
(3) Total length = 0x001C = 28 bytes.
(4) Data length = 28 − 8 = 20 bytes.
(5) 52100 is an ephemeral port (49152–65535), usually the client; 13 is a well-known port (daytime), the server side. Therefore the direction is **client → server**.
(6) The client process is the daytime client process using ephemeral port 52100; the server process is the daytime service process on port 13.

## 7. UDP Checksum Calculation

### 7.1 Rules

Scope of the UDP checksum calculation:

```text
12-byte pseudo-header + 8-byte UDP header + data + padding if necessary
```

- Do one's complement addition in units of 16 bits.
- If the sum has a carry, add the carry back to the low 16 bits (end-around carry).
- Finally, bitwise invert the result to get the checksum.
- The receiver adds the checksum into the one's complement sum again; if the result is 0xFFFF, no error was detected.
- In IPv4, the UDP checksum is optional; all 0 means not computed. If the computed checksum happens to be 0, fill in 0xFFFF when sending.

### 7.2 Course Slide Example

The 16-bit words given by the course slides (including pseudo-header, UDP header, data, and padding):

```text
9913  0868  AB03  0E0B  0011  000F  043F
000D  000F  0000  5445  5354  494E  4700
```

One's complement sum:

```text
0x9913 + 0x0868 + 0xAB03 + 0x0E0B + 0x0011
+ 0x000F + 0x043F + 0x000D + 0x000F + 0x0000
+ 0x5445 + 0x5354 + 0x494E + 0x4700
= 0x96ED   (after carry handling)
```

Invert:

```text
~0x96ED = 0x6912
```

So the checksum is `0x6912` (binary `01101001 00010010`).

Receiver verification: add `0x6912` in as well; the one's complement sum should be `0xFFFF`, which inverts to 0, indicating no error was detected.

## 8. 2MSL and Total Connection Time

- After sending the last ACK, the active closer enters `TIME-WAIT` and waits `2MSL`.
- If MSL = 30 s, then `2MSL = 60 s`.
- If a problem asks for "the total time from requesting connection establishment to entering CLOSED", it is generally split into:
  1. Three-way handshake time
  2. Data transfer time
  3. Four-way termination time
  4. The final `2MSL`
- Note: the data transfer phase of Test 6 Q30 needs Chapter 7's slow start to determine how many RTTs are needed; the full solution is in the Chapter 7 calculations file. In this chapter, just remember 2MSL and the composition of the total time.

## 9. Boundary of Calculation Questions in This Chapter

This calculations file already covers:

- Homework 6 textbook problem 12 (continuous ARQ)
- Homework 6 figure problem 1 (TCP sequence and acknowledgment numbers)
- Homework 6 figure problem 3 (UDP header parsing)
- Test 6 Q3, Q22, Q23, Q25

Not included in this chapter for now:

- Homework 6 textbook problem 22: UDP datagram fragmentation, actually Chapter 4 IP fragmentation, already handled in Chapter 4.
- Homework 6 textbook problem 15, figure problem 2: TCP send window changes, slow start and congestion avoidance, belong to Chapter 7.
- Test 6 Q5, Q15, Q17, Q28, Q29, Q30: Chapter 7 flow control/congestion control or comprehensive questions.
- Test 6 Q11, Q21, Q26: Chapter 4 IP fragmentation/NAT.

## 10. Quick Answers

| Problem | Answer |
| --- | --- |
| Stop-and-wait utilization example | About 3.84% |
| Test Q22 | C, 4000 bytes |
| Test Q25 | D, 101, 8102 |
| Homework 6 figure problem 1 | (1) 30 B; (2) 100; (3) 80 B; (4) 70 |
| Test Q3 | C |
| Homework 6 textbook problem 12 | ACK 3; window [3,4,5,6]; retransmit 3,4,5,6 |
| Test Q23 | B, [6,7,8,9] |
| Homework 6 figure problem 3 | Source port 52100; destination port 13; total length 28; data 20; client→server; daytime client |
| Course slide UDP checksum | 0x6912 |
