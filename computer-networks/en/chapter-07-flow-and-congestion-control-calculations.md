# Chapter 7 Flow Control and Congestion Control · Calculations

> Start from zero: rules first, then worked examples. Every problem includes the full question text.
> For the concepts, see [chapter-07-flow-and-congestion-control-concepts.md](chapter-07-flow-and-congestion-control-concepts.md).

## 0. Map of Calculation Questions in This Chapter

| Question type | Core method | Corresponding problems |
| --- | --- | --- |
| Send window calculation | `swnd = min(rwnd, cwnd)`; P1/P2/P3 three distances | Test Q17, Q28 |
| Congestion window evolution | Slow start doubling, congestion avoidance +1, timeout reset, fast recovery halving | Homework 6 figure problem 2, Test Q5, Q29 |
| Total connection time | Handshake + data transfer + termination + 2MSL | Test Q30 |
| Zero window | Persistence timer + zero-window probe | Concept question Q15 |

## 1. Send Window and Flow Control Calculations

### 1.1 Three Pointers and Three Distances

```text
P1: trailing edge of the send window (earliest unacknowledged byte)
P2: current send position (next byte to be sent)
P3: leading edge of the send window

Send window = P3 − P1 = rwnd
Sent but unacknowledged = P2 − P1
Usable window = P3 − P2
```

Example: send window 20 bytes, P1=51, bytes 51–61 already sent, 11 bytes total:

- P2=62, P3=71.
- Send window = 71−51 = 20 bytes.
- Sent but unacknowledged = 62−51 = 11 bytes.
- Usable window = 71−62 = 9 bytes (62–70).

### 1.2 Test 6 Q17

**Full question**: During the data transfer phase of a TCP connection, if the sender's send window value changes from 2000 to 3000, it means the sender can ( ).
A. Send 3000 TCP segments before receiving an acknowledgment
B. Send 1000 B before receiving an acknowledgment
C. Send 3000 B before receiving an acknowledgment
D. Send 2000 TCP segments before receiving an acknowledgment

**Solution**: The TCP window field is in **bytes**, not number of segments. Send window 3000 means that before receiving a new acknowledgment, at most 3000 bytes of data can be sent consecutively.

Answer: C.

### 1.3 Test 6 Q28

**Full question**: In TCP, the sender's window size depends on ( ).
A. Only the window allowed by the receiver
B. The window allowed by the receiver and the window allowed by the sender
C. The window allowed by the receiver and the congestion window
D. The window allowed by the sender and the congestion window

**Solution**: TCP is limited simultaneously by receiver processing capability and network congestion:

```text
Send window swnd = min(receive window rwnd, congestion window cwnd)
```

Answer: C.

## 2. Congestion Window Evolution

### 2.1 Four Rules

| Phase/event | Rule |
| --- | --- |
| Slow start | `cwnd < ssthresh`: each new ACK increases cwnd by 1 MSS; doubles per RTT |
| Congestion avoidance | `cwnd >= ssthresh`: each RTT increases cwnd by 1 MSS (linear) |
| Timeout | `ssthresh = max(cwnd/2, 2)`; `cwnd = 1`; restart slow start |
| 3 duplicate ACKs | Fast retransmit; fast recovery: `ssthresh = cwnd/2`, `cwnd = ssthresh`; then congestion avoidance |

Note the course convention: slow start starts with `cwnd = 1 MSS`; when doubling would exceed `ssthresh`, set `cwnd = ssthresh` and switch to congestion avoidance.

### 2.2 Homework 6 Figure Problem 2 (Textbook 5-38)

**Full question**: Suppose TCP's initial ssthresh value is 8 (in units of segments). When the congestion window rises to 12, a network timeout occurs; TCP uses slow start and congestion avoidance. Find the congestion window size for RTT = 1 to RTT = 15 respectively. Can you explain the reason for each change in the congestion window?

**Solution**:

| RTT | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| cwnd (MSS) | 1 | 2 | 4 | 8 | 9 | 10 | 11 | 12 | 1 | 2 | 4 | 6 | 7 | 8 | 9 |

Reasons:

- RTT 1–4: `cwnd < ssthresh=8`, slow start, 1→2→4→8.
- RTT 5–8: `cwnd >= 8`, congestion avoidance, +1 per RTT: 9→10→11→12.
- Timeout at cwnd=12: `ssthresh = 12/2 = 6`, `cwnd = 1`, restart slow start.
- RTT 9–11: slow start 1→2→4.
- RTT 12: continuing to double would reach 8, exceeding ssthresh=6, so cap at 6 and switch to congestion avoidance.
- RTT 13–15: congestion avoidance, +1 per RTT: 7→8→9.

### 2.3 Test 6 Q5

**Full question**: Suppose TCP's slow start threshold is initially 8 (in units of segments). When the congestion window rises to 12, a network timeout occurs; TCP starts slow start and congestion avoidance. Then at the 12th transmission round, the congestion window size is ( ).
A. 4　B. 6　C. 7　D. 8

**Solution**: Using the sequence from the previous problem:

```text
1, 2, 4, 8, 9, 10, 11, 12, 1, 2, 4, 6, ...
```

The 12th round is the 4th round of slow start after timeout; by the capping rule it is 6.

Answer: B.

### 2.4 Test 6 Q29 (2025 National Exam)

**Full question**: The partial process of host A sending data to host B over TCP is shown in the figure below, where seq is the sequence number, ack_seq is the acknowledgment sequence number, and rcvwnd is the receive window. At time t₀, A's congestion window and send window are both 2000B, the congestion control threshold is 8000B, MSS = 1000B, and A always sends TCP segments of MSS. If at time t₁ A receives the acknowledgment segment shown in the figure, then before receiving a new acknowledgment segment, the number of additional TCP segments A can send to B is ( ).
A. 2　B. 3　C. 4　D. 5

Information in the figure: at time t₀, A sends two segments:

```text
seq = 2001, 1000B data (2001–3000)
seq = 3001, 1000B data (3001–4000)
```

At time t₁, B's acknowledgment segment is received:

```text
seq = 4001, ack_seq = 3001, rcvwnd = 4000B
```

**Solution**:

1. At t₀, `cwnd=2000 < ssthresh=8000`, in slow start.
2. A sent 2000B (2 MSS); the `ack=3001` received at t₁ only acknowledges the first segment 2001–3000 (1 MSS).
3. In slow start, each new ACK increases cwnd by 1 MSS: `cwnd = 2000 + 1000 = 3000B`.
4. New send window `swnd = min(cwnd, rcvwnd) = min(3000, 4000) = 3000B`.
5. Sent but unacknowledged: 3001–4000 still has 1000B.
6. Can still send: `3000 − 1000 = 2000B = 2 MSS`.

Answer: A, 2 segments.

Common mistake: do not double cwnd directly to 4000 just because two segments were sent at t₀; at t₁ only one acknowledgment was received, so only 1 MSS can be added.

### 2.5 Test 6 Q30 (2024 National Exam)

**Full question**: Suppose host H sends a 3000B message to a server over TCP, with round-trip time RTT = 10ms, maximum segment lifetime MSL = 30s, maximum segment size MSS = 1000B, ignoring TCP segment transmission delay. After the message transmission ends, H first requests to disconnect. Then from the moment H requests to establish the TCP connection until H enters the CLOSED state, the minimum time required is ( ).
A. 30.03s　B. 30.04s　C. 60.03s　D. 60.04s

**Solution**:

1. 3000B = 3 MSS. Initial cwnd=1 MSS, slow start:
   - Round 1: send 1 MSS;
   - Round 2: cwnd=2 MSS, send 2 MSS;
   - Two rounds total 3 MSS, so data transfer needs **2 RTT**.
2. Connection establishment: the first two handshakes take **1 RTT**; the third handshake can piggyback data, so data transfer starts from the third handshake, without adding an extra RTT.
3. Connection release: the server has no data to send; per this problem's answer convention, ACK and FIN can be sent back-to-back, so the release phase counts as **1 RTT**.
4. Finally wait `2MSL = 2 × 30s = 60s`.

Total time:

```text
(1 + 2 + 1) RTT + 2MSL
= 4 × 10ms + 60s
= 0.04s + 60s
= 60.04s
```

Answer: D.

Note: if the problem were calculated with "four-way termination strictly taking one RTT each", it would be 1 RTT more; this problem follows the classroom answer convention, where the release phase counts as 1 RTT when the server has no data.

## 3. Quick Answers

| Problem | Answer |
| --- | --- |
| Test Q17 | C |
| Test Q28 | C |
| Homework 6 figure problem 2 | 1,2,4,8,9,10,11,12,1,2,4,6,7,8,9 |
| Test Q5 | B, 6 |
| Test Q29 | A, 2 segments |
| Test Q30 | D, 60.04s |
