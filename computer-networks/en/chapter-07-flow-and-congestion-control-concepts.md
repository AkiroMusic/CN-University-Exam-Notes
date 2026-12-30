# Chapter 7 Flow Control and Congestion Control · Concepts

> This file only covers concepts, mechanisms, and easily confused points. For calculations, see [chapter-07-flow-and-congestion-control-calculations.md](chapter-07-flow-and-congestion-control-calculations.md).

## 0. Flow Control vs. Congestion Control

| Comparison item | Flow control | Congestion control |
| --- | --- | --- |
| What it solves | Prevent the sender from overflowing the receiver's buffer | Prevent too much data from being injected into the network, avoiding router/link overload |
| Scope | Point-to-point, end-to-end | Global, involving all hosts, routers, and links |
| Control variable | Receive window `rwnd` | Congestion window `cwnd` |
| Feedback method | Receiver notifies via the window field in the TCP header | Network feedback such as timeout, duplicate ACKs |
| Typical mechanisms | Sliding window, zero window, persistence timer | Slow start, congestion avoidance, fast retransmit, fast recovery |

Actual send window:

```text
swnd = min(rwnd, cwnd)
```

- `rwnd`: the window allowed by the receiver (advertised window).
- `cwnd`: the window estimated by the sender based on network congestion.
- Take the smaller of the two, so as not to exceed receiver capacity or inject too much into the network.

## 1. Flow Control

### 1.1 Byte-Based Sliding Window

TCP uses pipelined transmission and the sliding window protocol. The window is in **bytes**, not in number of segments.

- The sender maintains a send window; the receiver maintains a receive window.
- Send window: bytes sent but not acknowledged + bytes allowed to be sent but not yet sent.
- Without receiving an acknowledgment, the sender can continuously send the data within the send window.
- Data sent but not acknowledged must be kept in the send buffer for retransmission.
- The receive window only allows receiving data that falls within the window.

![TCP send window P1/P2/P3](../figures/ch07-sliding-window.svg)

Three pointers:

| Pointer | Meaning |
| --- | --- |
| P1 | Trailing edge of the send window (earliest unacknowledged byte) |
| P2 | Current send position (next byte to be sent) |
| P3 | Leading edge of the send window |

Three distances:

```text
P3 − P1 = send window (rwnd)
P2 − P1 = bytes sent but not acknowledged
P3 − P2 = usable window (bytes that can still be sent immediately)
```

Window sliding: after receiving an in-order ACK, the trailing edge moves forward; the leading edge also moves forward, increasing the usable window. If the receiver's window shrinks, the send window also shrinks.

### 1.2 Receive Buffer and Receive Window

- The receive buffer stores: data that arrived in order but has not yet been read by the application; data that arrived out of order.
- Receive window = currently available receive buffer space, which changes dynamically.
- If the application reads slowly, the buffer fills up and the receive window may shrink to 0.
- If the application reads quickly, the window can grow, but never beyond the receive buffer size.

The TCP standard does not specify exactly how out-of-order data must be handled; usually it is temporarily placed in the receive window, and delivered to the application in order once the missing bytes arrive. TCP requires the receiver to have cumulative acknowledgment functionality to reduce transmission overhead; acknowledgments can be delayed, and can be piggybacked when there is data to send, but should not be delayed excessively, otherwise unnecessary retransmissions may result.

### 1.3 Zero Window and Persistence Timer

When receiver B advertises `rwnd = 0`:

- Sender A stops sending and starts the **persistence timer**.
- When the persistence timer expires, A sends a zero-window probe segment (carrying only 1 byte).
- When B acknowledges the probe, it gives the current window value:
  - If the window is still 0, A resets the persistence timer;
  - If the window is greater than 0, the deadlock is broken and A resumes sending.

Even when the window is 0, B must still receive: zero-window probe segments, acknowledgment segments, and segments carrying urgent data.

![Zero window and persistence timer](../figures/ch07-zero-window-persist-timer.svg)

Note the distinction:

- **Retransmission timer**: used to retransmit lost/erroneous data.
- **Persistence timer**: used to send probes at zero window, preventing deadlock caused by a lost window update.

Test 6 Q15 says "the retransmission timer is used to prevent deadlock caused by a lost non-zero window notification", which is wrong; that is the persistence timer.

### 1.4 Retransmission Timeout

- The timeout must not be too short: it causes unnecessary retransmissions and increases network load.
- It must not be too long: network idle time increases and efficiency drops.
- It must be greater than the connection's round-trip time RTT.
- TCP uses an adaptive algorithm to dynamically adjust the timeout interval according to network conditions.

## 2. Congestion Control

### 2.1 What Congestion Is

Congestion: during a certain period, the demand for some resource in the network exceeds the available portion that the resource can provide; network performance degrades noticeably, throughput decreases as input load increases, and in severe cases the system collapses.

Causes of congestion:

- Node buffer capacity too small.
- Link capacity insufficient.
- Router processing rate too slow.
- Congestion itself worsens congestion: packet loss causes retransmission, and retransmission increases load.

Only adding resources does not necessarily solve congestion: increasing buffers without keeping up link and processing speeds only makes queuing delay longer; increasing processing speed may move the bottleneck elsewhere.

Congestion control classification:

| Type | Idea | Example |
| --- | --- | --- |
| Open-loop control | Designed in advance to try to avoid congestion; no mid-course correction during operation | Preventive |
| Closed-loop control | Real-time feedback; adjusts sender behavior after congestion occurs | TCP slow start, congestion avoidance |

### 2.2 Congestion Window and Detection Signals

- `cwnd`: congestion window, reflecting the current degree of network congestion.
- No congestion in the network: cwnd can increase.
- Congestion or possible congestion detected: cwnd decreases.
- Actual send window: `swnd = min(rwnd, cwnd)`.

How TCP judges congestion:

| Signal | Meaning |
| --- | --- |
| Retransmission timer times out | The network has already become congested |
| 3 consecutive duplicate ACKs received | The network may be congested; individual segments were lost |

Note: packet loss is only one manifestation of congestion, not necessarily congestion itself; but TCP treats timeout or 3 duplicate ACKs as congestion.

### 2.3 The Four Algorithms

#### Slow Start

- Purpose: at the beginning of a connection, gradually probe network capacity from small to large, avoiding congestion caused by burst traffic.
- Initial `cwnd`: old standard 1–2 MSS; RFC 5681 2–4 MSS; course examples usually use **1 MSS**.
- Each time an acknowledgment for a new segment is received, `cwnd` increases by 1 MSS.
- After each transmission round (RTT), `cwnd` roughly doubles, so growth is exponential.
- Slow start is used when `cwnd < ssthresh`.

Why called "slow start": the initial window is very small, a conservative starting point; but it doubles every RTT, so actual growth is fast.

#### Congestion Avoidance

- When `cwnd >= ssthresh`, switch to congestion avoidance.
- After each RTT, `cwnd` increases by only 1 MSS (regardless of how many ACKs were received in that RTT).
- Linear growth, additive increase (AI).
- Purpose: let the window grow slowly to reduce the risk of congestion.

#### Handling on Timeout

```text
ssthresh = max(cwnd / 2, 2)
cwnd = 1
restart slow start
```

#### Fast Retransmit

- When the receiver receives an out-of-order segment, it immediately sends a duplicate acknowledgment.
- When the sender receives 3 consecutive duplicate ACKs, it immediately retransmits the lost segment without waiting for timeout.
- Fast retransmit does not cancel the retransmission timer; it only allows earlier retransmission.

![Fast retransmit](../figures/ch07-fast-retransmit.svg)

#### Fast Recovery

When 3 duplicate ACKs are received:

```text
ssthresh = cwnd / 2
cwnd = ssthresh
perform congestion avoidance
```

It is not a restart of slow start. Fast recovery embodies multiplicative decrease (MD) and additive increase (AI), together called AIMD.

![TCP congestion window changes](../figures/ch07-congestion-control.svg)

### 2.4 Transmission Rounds

One transmission round is one RTT. It emphasizes sending all segments allowed by `cwnd` consecutively and receiving the acknowledgment for the last byte.

For example, if `cwnd = 4`, one transmission round is the time needed to send 4 segments consecutively and receive acknowledgments for those 4 segments.

### 2.5 High-Frequency Confusions

| Wrong statement | Correct statement |
| --- | --- |
| Slow start doubles every RTT until the end | After reaching ssthresh, switch to congestion avoidance, adding only 1 MSS per RTT |
| After timeout cwnd = ssthresh | Timeout: ssthresh = max(cwnd/2,2), cwnd = 1 |
| After 3 duplicate ACKs cwnd = 1 | Fast recovery: ssthresh = cwnd/2, cwnd = ssthresh |
| The congestion window is the send window | Send window = min(rwnd, cwnd) |
| Flow control is a global problem | Flow control is end-to-end/point-to-point; congestion control is global |
| Zero window causes permanent deadlock | Solved by persistence timer + zero-window probe segment |
| The retransmission timer handles zero window | The persistence timer handles zero window |
| Receiving 3 duplicate ACKs means congestion has occurred | It means "possible congestion", handled with fast retransmit/fast recovery |

## 3. One-Page Summary

```text
Flow control: rwnd, receiver capability, sliding window, zero window + persistence timer
Congestion control: cwnd, network capability, timeout / 3 duplicate ACKs
Send window = min(rwnd, cwnd)
Slow start: cwnd < ssthresh, +1 MSS per ACK, doubles per RTT
Congestion avoidance: cwnd >= ssthresh, +1 MSS per RTT
Timeout: ssthresh = max(cwnd/2, 2), cwnd = 1, slow start
3 duplicate ACKs: fast retransmit; fast recovery ssthresh = cwnd/2, cwnd = ssthresh, congestion avoidance
```
