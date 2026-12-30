# Chapter 6 Transport Layer and TCP Protocol · Concepts

> This file only covers concepts, flows, header fields, and concept-question traps. For calculations, see [chapter-06-transport-layer-and-tcp-calculations.md](chapter-06-transport-layer-and-tcp-calculations.md).
> Chapter 7's flow control and congestion control (slow start, fast retransmit, etc.) are not covered here, to avoid mixing the two chapters.

## 0. What the Transport Layer Actually Adds

IP is only responsible for delivering data to the destination **host**, but a host has many application processes. The endpoints that truly communicate are processes, not hosts.

```text
Application layer    P1        P2        P3
                      \        |        /
Transport layer      TCP / UDP (ports)
                      |
Network layer        IP (host to host)
                      |
Link layer           Ethernet / Wi-Fi ...
```

- Network layer: host-to-host logical communication.
- Transport layer: process-to-process end-to-end logical communication.
- The transport layer shields upper layers from underlying network details: what an application process sees is an end-to-end logical channel between two transport-layer entities.

![Transport layer: host-to-host and process-to-process](../figures/ch06-transport-processes.svg)

### The Two Protocols

| Protocol | Full name | Data unit | Service |
| --- | --- | --- | --- |
| TCP | Transmission Control Protocol | TCP segment | Connection-oriented, reliable, full-duplex |
| UDP | User Datagram Protocol | UDP message / user datagram | Connectionless, best-effort delivery |

Transport-layer protocol data units are collectively called TPDU (Transport Protocol Data Unit).

## 1. Differences Between TCP and UDP

| Comparison item | TCP | UDP |
| --- | --- | --- |
| Connection | Connection-oriented, handshake before data transfer | Connectionless, send directly |
| Reliability | Reliable: acknowledgment, retransmission, in-order | Unreliable: best effort |
| Data form | Byte-stream oriented | Message oriented, preserves message boundaries |
| Communication mode | One-to-one only | One-to-one, one-to-many, many-to-one, many-to-many |
| Broadcast/multicast | Not supported | Supported |
| Header | Minimum 20 bytes | Fixed 8 bytes |
| Congestion control | Yes | No |
| Overhead | Large, more processing resources | Small, simple, low delay |
| Typical applications | HTTP, HTTPS, SMTP, FTP, Telnet | DNS, DHCP, TFTP, RIP, SNMP, streaming media |

Memory aid:

- TCP is connection-oriented, reliable, byte-stream, full-duplex, point-to-point.
- UDP is connectionless, unreliable, message-oriented, supports broadcast and multicast, small header.

Frequently wrong in exams:

- TCP is not "message-oriented"; it is **byte-stream oriented**.
- UDP is not "without checksum"; UDP has a checksum, it is just optional in IPv4.
- TCP cannot broadcast or multicast.
- TCP's high reliability does not mean it is necessarily faster than UDP; TCP's header, acknowledgment, retransmission, and window management all add overhead.

## 2. Ports and Sockets

### 2.1 Why Ports Are Needed

- Multiplexing: multiple application processes on the sender side can all pass data to the network layer through the transport layer.
- Demultiplexing: the receiver's transport layer delivers data received from the network layer to the correct application process.
- A port number is a transport-layer protocol port, a logical interface between the application layer and the transport layer.
- Port numbers have only **local significance**: the same port number on different hosts has no relationship.

### 2.2 Port Number Range and Classification

Port numbers are 16 bits, range 0–65535. The course slides say "65,535 different port numbers are allowed"; strictly speaking, 0–65535 gives 65,536 numbers, of which 0 is often reserved. For exams, follow the course slides and remember 65,535.

| Category | Range | Purpose |
| --- | --- | --- |
| Well-known ports | 0–1023 | Commonly used by servers, assigned by IANA |
| Registered ports | 1024–49151 | Registered with IANA to avoid conflicts |
| Ephemeral ports | 49152–65535 | Used temporarily by clients, reclaimed after communication ends |

![Port classification and sockets](../figures/ch06-ports-sockets.svg)

### 2.3 Frequently Tested Well-Known Ports

| Protocol | Port | Notes |
| --- | ---: | --- |
| FTP | TCP 21 / 20 | 21 control connection, 20 data connection |
| Telnet | TCP 23 | Remote terminal |
| SMTP | TCP 25 | Mail sending |
| DNS | UDP/TCP 53 | Usually UDP queries, TCP for zone transfers |
| TFTP | UDP 69 | Simple file transfer |
| HTTP | TCP 80 | World Wide Web |
| HTTPS | TCP 443 | HTTP over TLS |
| SNMP | UDP 161 / 162 | 161 queries, 162 trap |
| RPC | TCP/UDP 111 | Remote procedure call port mapping |

### 2.4 Sockets and TCP Connections

```text
Socket socket = (IP address : port number)
TCP connection = { (IP₁ : port₁), (IP₂ : port₂) }
```

- The same IP address can have multiple different TCP connections.
- The same port number can also appear in multiple different TCP connections, as long as the four-tuples differ.
- What uniquely identifies a TCP connection is **the pair of two sockets**, not an IP alone or a port number alone.
- Four-tuple: source IP, source port, destination IP, destination port.

Test 6 Q4 tests exactly this; the answer is D: `{(IP address:port number),(IP address:port number)}`.

## 3. Basic Principles of Reliable Transmission

### 3.1 Ideal Channel vs. Actual Network

Ideal transmission conditions:

1. The channel produces no errors.
2. No matter how fast the sender sends, the receiver can keep up.

Real networks cannot achieve this: IP provides unreliable transmission. So the transport layer needs to implement its own reliability mechanisms.

### 3.2 Stop-and-Wait Protocol

Basic idea: after sending one packet, the sender stops and waits for the receiver's acknowledgment; after receiving the ACK, it sends the next one.

![Stop-and-wait and continuous ARQ](../figures/ch06-stop-and-wait-arq.svg)

Four core mechanisms:

1. **Packet numbering**: data packets and acknowledgments are both numbered, to distinguish new packets from duplicate packets.
2. **Packet backup**: the sender keeps a copy after sending, and clears it only after receiving the acknowledgment.
3. **Timeout retransmission**: start a timer for each packet sent; if no ACK is received before timeout, retransmit.
4. **Automatic Repeat reQuest ARQ**: retransmission is done automatically by the sender, without the receiver needing to request it.

### 3.3 Four Abnormal Cases

| Case | Receiver behavior | Sender behavior |
| --- | --- | --- |
| Packet error | Discard, no acknowledgment | Timeout retransmission |
| Packet lost | Knows nothing | Timeout retransmission |
| ACK lost | After receiving duplicate packet, discards duplicate and resends ACK | Timeout retransmission, may receive duplicate ACK |
| ACK delayed | After receiving duplicate packet, discards and resends ACK | Discards duplicate ACK; may have already retransmitted |

Key points:

- Receiver receives a duplicate packet: **discard, do not deliver upward**, but usually sends an ACK again.
- Sender receives a duplicate ACK: **discard**.
- Timeout should be greater than the average round-trip time RTT: too short causes unnecessary retransmissions, too long reduces efficiency.

### 3.4 Channel Utilization

Channel utilization of stop-and-wait:

```text
U = T_D / (T_D + RTT + T_A)
```

- `T_D`: transmission time of one packet.
- `RTT`: round-trip time.
- `T_A`: transmission time of the acknowledgment packet.

When RTT is much greater than `T_D`, the channel spends most of its time waiting for ACKs, so utilization is very low. This is why continuous ARQ appeared.

### 3.5 Continuous ARQ and Sliding Window

Continuous ARQ: before receiving an acknowledgment, the sender can send multiple packets consecutively, forming a pipeline.

- Send window: packets within the window can be sent consecutively without waiting for individual ACKs.
- Sliding window: each time an ACK is received, the window slides forward.
- Cumulative acknowledgment: the receiver sends an ACK for the last packet that arrived in order, indicating that everything up to that packet has been received.

The course uses Go-back-N:

- The receiver only accepts in order; out-of-order packets are discarded.
- After timeout, the sender retransmits all packets starting from the earliest unacknowledged packet.
- Advantage: simple implementation; an ACK loss does not necessarily cause retransmission.
- Disadvantage: when line quality is poor, many packets that already arrived correctly are retransmitted.

Test 6 Q12: when a frame is lost, the stop-and-wait protocol waits forever; the solution is a **timeout mechanism**, answer D.

## 4. TCP Characteristics and Byte-Stream Orientation

TCP's five keywords:

1. Connection-oriented.
2. Point-to-point (a connection has only two endpoints).
3. Reliable delivery.
4. Full-duplex communication.
5. Byte-stream oriented.

### 4.1 What Byte-Stream Oriented Means

- TCP treats the data handed down from the application layer as an unstructured stream of bytes.
- TCP does not guarantee that the "data blocks" read by the receiver application correspond one-to-one in size to the "data blocks" written by the sender.
- But the byte stream received by the receiver must be exactly the same as the byte stream sent by the sender: error-free, no loss, no duplication, in-order arrival.
- TCP decides how many bytes each segment contains based on the receiver's window and network congestion.
- Both sender and receiver have a send buffer and a receive buffer.

An example:

```text
The application process writes 5000 bytes at once
TCP may split it into 5 segments: 1001~2000, 2001~3000, 3001~4000, 4001~5000, 5001~6000
The sequence number of each segment = the sequence number of the first byte of that segment's data
```

Note: segment 5 has sequence number 5001, meaning the data it carries starts at the 5001st byte; if it has no data, the sequence number is another matter.

### 4.2 TCP Sockets

The endpoint of a TCP connection is called a socket:

```text
socket = (IP address : port number)
```

A TCP connection is uniquely determined by two sockets. A TCP connection is a logical connection (virtual connection), not a physical circuit.

### 4.3 MSS

- MSS (Maximum Segment Size): the maximum length of the **data field** in a TCP segment.
- MSS does not include the TCP header, nor the IP header.
- Default value 536 bytes: segment length 536+20=556 bytes, IP datagram length 576 bytes.
- MSS too small: low network utilization.
- MSS too large: the IP layer must fragment; if a fragment fails, the whole thing must be retransmitted.
- MSS is negotiated during connection establishment; the two directions can have different MSS values.

## 5. TCP Segment Header

The first 20 bytes of the TCP header are fixed, followed by 4n bytes of options; header length is 20–60 bytes.

![TCP header format](../figures/ch06-tcp-header.svg)

| Field | Length | Role |
| --- | ---: | --- |
| Source port | 2B | Sender port |
| Destination port | 2B | Receiver port |
| Sequence number seq | 4B | Sequence number of the first byte of data in this segment |
| Acknowledgment number ack | 4B | Sequence number of the next byte expected to be received |
| Data offset | 4 bits | Header length in units of 4 bytes; minimum 5 (20B), maximum 15 (60B) |
| Reserved | 6 bits | Set to 0 |
| URG | 1 bit | Urgent pointer valid |
| ACK | 1 bit | Acknowledgment number valid; the acknowledgment number is meaningful only when ACK=1 |
| PSH | 1 bit | Deliver to application as soon as possible, without waiting for the buffer to fill |
| RST | 1 bit | Reset the connection, used on serious errors |
| SYN | 1 bit | Synchronize sequence numbers, connection request / connection acceptance |
| FIN | 1 bit | Release the connection, indicating the sender has finished sending data |
| Window | 2B | Starting from the acknowledgment number, the number of bytes the receiver allows to be sent |
| Checksum | 2B | Header + data; a 12B pseudo-header is added during calculation |
| Urgent pointer | 2B | When URG=1, points to the end of urgent data |
| Options | 0–40B | MSS, window scale, timestamps, etc. |
| Padding | Variable | Makes the header length a multiple of 4B |

### 5.1 Sequence Numbers and Acknowledgment Numbers

- Sequence number: the sequence number of the **first byte** of the data sent in this segment.
- Acknowledgment number: the sequence number of the **next byte** expected from the peer.
- If ack = N, it means all data up to N−1 has been received correctly.
- SYN and FIN each consume one sequence number even if they carry no data.
- A pure ACK carrying no data does not consume a sequence number; if an ACK segment carries data, it consumes sequence numbers according to the number of data bytes.
- When the ACK flag bit is 0, the acknowledgment number field is invalid.

Small example: A sends B `seq=300, ack=101`, with 7 bytes of data. B's acknowledgment segment:

- B's own current sequence number should be 101 (because A expects to receive 101).
- B expects the next byte from A = 300+7 = 307.
- So B sends `seq=101, ack=307`.

Test 6 Q22 trap: SYN sequence number 1000 consumes one sequence number, so data starts at 1001; FIN sequence number 5001 means the last data byte is 5000, so the number of data bytes sent = 5000−1001+1 = 4000. Answer C.

### 5.2 Pseudo-Header in the Header Calculation

When computing the TCP checksum, a 12-byte pseudo-header is temporarily added:

| Field | Length |
| --- | ---: |
| Source IP address | 4B |
| Destination IP address | 4B |
| All zeros | 1B |
| Protocol number 6 | 1B |
| TCP total length | 2B |

The pseudo-header is only used for checksum calculation and is not sent with the segment.

### 5.3 Difference Between Window and MSS

- Window: how many more bytes the receiver can still accept; a flow-control field, in bytes.
- MSS: the maximum number of bytes in the data part of each TCP segment; it is an option, not a window.
- The two have no direct relationship; the window is a 2B field, MSS is an option.

## 6. TCP Connection Management

Three phases of a TCP connection:

1. Connection establishment (three-way handshake)
2. Data transfer
3. Connection release (four-way termination)

### 6.1 Three-Way Handshake

![TCP three-way handshake](../figures/ch06-three-way-handshake.svg)

Flow:

1. Client A sends `SYN=1, seq=x`, enters `SYN-SENT`.
2. Server B replies `SYN=1, ACK=1, seq=y, ack=x+1`, enters `SYN-RCVD`.
3. Client A sends `ACK=1, seq=x+1, ack=y+1`, enters `ESTABLISHED`; B also enters `ESTABLISHED` upon receiving it.

Why three times:

- Let both sides know the other exists and confirm both sides' send/receive capabilities.
- Negotiate parameters (MSS, window scale, timestamps, etc.).
- Prevent an expired old connection request from suddenly arriving at B and causing B to establish a connection erroneously.

State mnemonic:

```text
A: CLOSED → SYN-SENT → ESTABLISHED
B: CLOSED → LISTEN → SYN-RCVD → ESTABLISHED
```

Test 6 Q3: A sends `SYN=1, seq=11220`; when B accepts, it replies `SYN=1, ACK=1`, acknowledgment number 11221. The server's own sequence number cannot be written as a duplicate of 11220; among the options it can only be `seq=11221, ack=11221`, so choose C. The core point: SYN consumes one sequence number, so the acknowledgment number is x+1.

Test 6 Q18: the second handshake sets both SYN and ACK, answer C.

### 6.2 Four-Way Termination

TCP is full-duplex, so the two directions must be closed separately.

![TCP four-way termination](../figures/ch06-four-way-termination.svg)

Flow:

1. Active closer A sends `FIN=1, seq=u`, enters `FIN-WAIT-1`.
2. B replies `ACK=1, seq=v, ack=u+1`, enters `CLOSE-WAIT`; A enters `FIN-WAIT-2`. At this point the A→B direction is closed; it is in half-closed state.
3. After B finishes sending data, it sends `FIN=1, ACK=1, seq=w, ack=u+1`, enters `LAST-ACK`.
4. A replies `ACK=1, seq=u+1, ack=w+1`, enters `TIME-WAIT`; after waiting 2MSL, enters `CLOSED`; B enters `CLOSED` after receiving the ACK.

State mnemonic:

```text
A: ESTABLISHED → FIN-WAIT-1 → FIN-WAIT-2 → TIME-WAIT → CLOSED
B: ESTABLISHED → CLOSE-WAIT → LAST-ACK → CLOSED
```

### 6.3 Why Wait 2MSL at the End

MSL (Maximum Segment Lifetime): the maximum time a TCP segment can exist in the network.

Two purposes of waiting 2MSL:

1. Ensure the last ACK can reach B; if it is lost, B retransmits FIN, and A can reply with ACK again.
2. Let old segments of this connection disappear from the network, avoiding affecting the next new connection using the same port.

Course slides: MSL is often taken as 2 minutes, so 2MSL is often taken as 4 minutes; for specific problems, compute according to the given MSL.

### 6.4 Keepalive Timer

- Prevents the connection from staying idle for a long time.
- Usually 2 hours.
- The server resets it each time it receives client data.
- If no client information is received for 2 hours, send probe segments; one every 75 seconds, 10 in total; if still no response, terminate the connection.

## 7. UDP Protocol

UDP only adds two functions to IP:

1. Multiplexing and demultiplexing (ports).
2. Error detection (checksum).

### 7.1 UDP Characteristics

- Connectionless: no connection needs to be established before sending.
- Best-effort delivery: no reliability guarantee.
- Message-oriented: delivers one complete message at a time, no merging, no splitting.
- No congestion control: network congestion will not make the source host slow down.
- Supports one-to-one, one-to-many, many-to-one, many-to-many.
- Header is only 8 bytes.

### 7.2 UDP Header

```text
0          8          16         24         32
+----------+----------+----------+----------+
| Src port | Dst port |  Length  | Checksum |
+----------+----------+----------+----------+
|                   Data                    |
+-------------------------------------------+
```

| Field | Length | Role |
| --- | ---: | --- |
| Source port | 2B | Used when a reply is needed; can be all 0 if not needed |
| Destination port | 2B | Must be used for delivery to the endpoint |
| Length | 2B | Total length of the UDP user datagram, minimum 8 (header only) |
| Checksum | 2B | Checks header and data; optional in IPv4, all 0 means not computed |

### 7.3 UDP Checksum and Pseudo-Header

UDP checksum calculation also adds a 12-byte pseudo-header:

- Source IP 4B
- Destination IP 4B
- All zeros 1B
- Protocol number 17 1B
- UDP length 2B

The pseudo-header is only used for calculation, not sent. The checksum covers the pseudo-header, UDP header, and data.

If the receiver's UDP finds no corresponding application process for the destination port: discard the message, and ICMP sends a "port unreachable" error message.

Test 6 Q27: the incorrect statement is B; the pseudo-header does not need to be sent to the destination host.

## 8. High-Frequency Traps in Concept Questions

| Trap | Correct statement |
| --- | --- |
| TCP is message-oriented | TCP is byte-stream oriented; UDP is message-oriented |
| TCP supports broadcast | TCP can only be one-to-one; UDP supports broadcast/multicast |
| Port numbers are globally unique | Port numbers have only local significance |
| One IP+port uniquely identifies a TCP connection | Two sockets are needed, i.e., a four-tuple |
| The ACK field is always valid | The acknowledgment number is valid only when the ACK flag bit is 1 |
| SYN/FIN do not consume sequence numbers | SYN and FIN each consume one sequence number even without data |
| Pure ACK consumes a sequence number | A pure ACK carrying no data does not consume a sequence number |
| MSS is the total segment length | MSS is only the max data field length, excluding the TCP header |
| The data offset unit is bytes | The unit is 4 bytes (32-bit words) |
| The pseudo-header is sent with the segment | The pseudo-header is only used for checksum calculation and is not sent |
| TCP does not need a checksum | TCP checksum is mandatory; UDP checksum is optional in IPv4 |
| 2MSL is just waiting for the peer | It ensures the last ACK arrives and lets old segments disappear |
| Stop-and-wait deadlocks on loss | Solved with a timeout timer |

## 9. Boundary Between This Chapter and Later Chapters

Chapter 6 concepts only covers:

- Role of the transport layer, TCP/UDP comparison
- Ports, sockets
- Stop-and-wait, continuous ARQ, sliding window, cumulative acknowledgment
- TCP byte stream, header, connection establishment and release
- UDP header and checksum

Chapter 7 covers:

- Flow control (receive window, zero window, persistence timer)
- Congestion control (slow start, congestion avoidance, fast retransmit, fast recovery, ssthresh, cwnd)
- Test 6 Q5, Q15, Q17, Q28, Q29 belong to Chapter 7 or comprehensive questions, not covered here.

Chapter 4 covers:

- Q11 is IP fragmentation, Chapter 4 content.
- Q21, Q26 are NAT, Chapter 4 content.

## 10. One-Page Summary

```text
Transport layer: process to process; IP: host to host
TCP: connection, reliable, full-duplex, byte stream, point-to-point
UDP: connectionless, unreliable, message-oriented, supports broadcast/multicast, header 8B
Port: 16 bits, local significance; socket=(IP:port); TCP connection=two sockets
Reliable transmission: numbering, backup, timeout retransmission, ARQ
Stop-and-wait: send one, wait one; continuous ARQ: send consecutively within window, cumulative ACK, Go-back-N
TCP header: 20B fixed + 0~40B options; seq = first byte; ack = next expected byte
Three-way handshake: SYN x → SYN+ACK y,x+1 → ACK x+1,y+1
Four-way termination: FIN u → ACK u+1 → FIN w,ACK u+1 → ACK w+1, wait 2MSL
UDP header: source port, destination port, length, checksum, each 2B
```
