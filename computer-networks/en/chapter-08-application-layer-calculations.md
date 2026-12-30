# Chapter 8 Application Layer · Calculations

> Start from zero: rules first, then worked examples. Every problem includes the full question text.
> For the concepts, see [chapter-08-application-layer-concepts.md](chapter-08-application-layer-concepts.md).

## 0. Map of Calculation Questions in This Chapter

| Question type | Core method | Corresponding problems |
| --- | --- | --- |
| HTTP request time | Non-persistent 2 RTT/object; persistent connection reuse | Test Q13 |
| DNS resolution time | Recursive/iterative query RTT + TCP/HTTP time | Test Q25 |
| FTP + TCP + congestion control comprehensive | Sequence numbers, termination, cwnd, total time, average rate | Test Q24 |
| DHCP lease | T1=0.5T, T2=0.875T | Formula card |

## 1. HTTP Request Time

### 1.1 Time Composition

One HTTP request usually includes:

```text
TCP connection establishment time + HTTP request/response round-trip time + document transmission time
```

- Non-persistent connection: each object must re-establish a TCP connection.
- Each object takes about `2 RTT + document transmission time`.
- Persistent connection: a TCP connection is established only once; in non-pipelined mode, each object still needs `1 RTT + transmission time`.

### 1.2 Test 7 Q13

**Full question**: Under the following conditions, the time required to request a Web page in non-persistent mode is ______ ms. The time required to request a Web page in persistent mode is ______ ms.
1) The average tested RTT is 150 ms, and the average transmission delay of one gif object is 35 ms.
2) A Web page contains 10 gif images; the sizes of the Web page's base HTML file, HTTP request messages, and TCP handshake messages are negligible.
3) The third step of the TCP three-way handshake piggybacks one HTTP request.
4) Non-pipelined mode is used.

**Solution**:

The base HTML file size is negligible, so its transmission delay is 0; request/response each take one RTT.

**Non-persistent mode**:

- Establish TCP connection: the first two handshakes take 1 RTT; the third handshake piggybacks the HTTP request, then after another 1 RTT the HTML response is received. So the HTML page takes `1 RTT + 1 RTT = 300 ms`.
- Each gif: re-establish TCP connection + request/response + transmission delay = `2×150 + 35 = 335 ms`.
- 10 gifs: `335×10 = 3350 ms`.
- Total time: `300 + 3350 = 3650 ms`.

**Persistent mode (non-pipelined)**:

- Establish TCP connection only once: `1 RTT = 150 ms`.
- HTML: `1 RTT = 150 ms`.
- Each gif: request/response 1 RTT + transmission delay 35 ms = `150 + 35 = 185 ms`.
- 10 gifs: `185×10 = 1850 ms`.
- Total time: `150 + 150 + 1850 = 2150 ms`.

Answer: **3650 ms; 2150 ms**.

Common mistake: the problem explicitly states "non-pipelined"; under a persistent connection each object still has to wait for the previous response to come back, so you cannot merge the 10 images into 1 RTT.

## 2. DNS Resolution Time

### 2.1 Rules

- Host has a cache: no DNS query needed; directly establish the TCP connection.
- Host has no cache: recursive query to the local name server.
- Local DNS has no cache: iteratively ask the root, top-level, and authoritative servers in turn.
- Each "ask one server and get an answer" consumes one RTT (problems usually ignore the delay between the host in the LAN and the local DNS).

### 2.2 Test 7 Q25 (2020 National Exam)

**Full question**: Suppose the local name server in the network shown below provides only recursive query service, and all other name servers provide only iterative query service; the round-trip time (RTT) from a host in the LAN to each server on the Internet is 10 ms, and all other delays are ignored. If host H requests to browse the plain-text Web page index.html through the hyperlink `http://www.abc.com/index.html`, then from clicking the hyperlink until the browser receives the index.html page, the minimum and maximum time required are respectively ( ).
A. 10ms, 40ms　B. 10ms, 50ms　C. 20ms, 40ms　D. 20ms, 50ms

**Solution**:

**Minimum time**: H already has a local IP cache for `www.abc.com`, so no DNS query is needed.

- TCP three-way handshake takes about 1.5 RTT; the third handshake piggybacks the HTTP request.
- The server returns the page in about 0.5 RTT.
- Total `2 RTT = 20 ms`.

**Maximum time**: H has no cache, and the local DNS also has no cache.

- Local DNS iteratively queries the root server: 1 RTT.
- Asks the .com top-level domain server: 1 RTT.
- Asks the abc.com authoritative domain server: 1 RTT.
- After getting the IP, TCP connection + HTTP request/response: 2 RTT.
- Total `3 + 2 = 5 RTT = 50 ms`.

Answer: **D, 20ms, 50ms**.

## 3. FTP + TCP + Congestion Control Comprehensive

### 3.1 Test 7 Q24 (2023 National Exam, adapted to fill-in-the-blank)

**Full question**: A network topology is shown in the figure below. After host H logs in to an FTP server, it uploads a file F of size 18000B to the server. Suppose when H establishes the data connection to transfer F, it chooses the initial sequence number 100, MSS = 1000B, the initial congestion control threshold is 4MSS, RTT = 10ms, and TCP segment transmission delay is ignored. During the transfer of F, H always sends data to the server in MSS segments, with no errors, packet loss, or out-of-order events.
Please answer the following questions:
1) Is FTP's control connection persistent or non-persistent? [1]. Is FTP's data connection persistent or non-persistent? [2]. When H logs in to the FTP server, is the established TCP connection the control connection or the data connection? [3]. (Fill A for persistent, B for non-persistent, C for control connection, D for data connection)
2) When H sends F over the data connection, what is the sequence number of F's first byte? [4]. During disconnection of the data connection, what is the acknowledgment number of the ACK segment sent by the FTP server in the second wave? [5].
3) During H's transfer of F over the data connection, when H receives an acknowledgment segment with acknowledgment number 2101, what is H's congestion window adjusted to? [6] MSS. When it receives an acknowledgment segment with acknowledgment number 7101, what is H's congestion window adjusted to? [7] MSS.
4) From H requesting to establish the data connection until confirming that F has been completely received by the server, what is the minimum time required? [8] ms. What is the average application-layer data transmission rate during this period? [9] Mb/s.

**Solution**:

**1) Connection types**

- The FTP control connection is maintained throughout the session; it is **persistent** → A.
- The data connection is established on demand and closed after transfer; it is **non-persistent** → B.
- When logging in to the FTP server, authentication and commands are completed through the control connection → C.
- Answer: **A, B, C**.

**2) Sequence and acknowledgment numbers**

- Initial SYN sequence number = 100; SYN consumes 1 sequence number → the sequence number of file F's first byte = 101.
- File 18000 B; last byte = `101 + 18000 − 1 = 18100`.
- H sends FIN; FIN sequence number = `18100 + 1 = 18101`.
- The acknowledgment number of the ACK in the server's second wave = `18101 + 1 = 18102`.
- Answer: **101; 18102**.

**3) Congestion window**

Initial `ssthresh = 4 MSS`, initial `cwnd = 1 MSS`, no packet loss.

| Transmission round | MSS sent | Cumulative MSS | cwnd after round |
| ---: | ---: | ---: | ---: |
| 1 | 1 | 1 | 2 |
| 2 | 2 | 3 | 4 |
| 3 | 4 | 7 | 5 |
| 4 | 5 | 12 | 6 |
| 5 | 6 | 18 | 6 (data finished) |

- Receiving `ack=2101`: means 2000B = 2 MSS have been received; at this point in round 2 of slow start, cwnd increases from 2 by 1 → **3 MSS**.
- Receiving `ack=7101`: means 7000B = 7 MSS have been received; after round 3 sent 4 MSS, cumulative 7 MSS, at this point cwnd = **5 MSS** (after reaching ssthresh=4, switched to congestion avoidance, +1).
- Answer: **3; 5**.

**4) Total time and average rate**

- 18000B = 18 MSS; according to the table above, 5 transmission rounds are needed to send it all: `5 RTT`.
- Establishing the data connection additionally needs `1 RTT`.
- Total time = `6 RTT = 6×10ms = 60ms`.
- Average rate = `18000B ÷ 60ms = 300000 B/s = 0.3 MB/s = 2.4 Mb/s`.
- Answer: **60; 2.4**.

**Summary of answers to this problem**: A, B, C, 101, 18102, 3, 5, 60, 2.4.

## 4. DHCP Lease Calculation

The lease period T is determined by the server; the client sets two timers:

```text
T1 = 0.5T   → request renewal
T2 = 0.875T → if T1 gets no response, request again
```

Example: T = 100 s:

- T1 = 50 s;
- T2 = 87.5 s.

If DHCPNACK is received, immediately stop using the original IP and apply again; if the lease expires without renewal, also stop using it.

## 5. Quick Answers

| Problem | Answer |
| --- | --- |
| Test Q13 | 3650 ms; 2150 ms |
| Test Q25 | D, 20 ms, 50 ms |
| Test Q24 | A, B, C, 101, 18102, 3, 5, 60, 2.4 |
| DHCP lease example | T1=50s, T2=87.5s |
