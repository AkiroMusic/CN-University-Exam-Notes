# Chapter 3 Data Link Layer · Concepts

> This file only covers concepts, classifications, comparisons, and concept-question traps. The calculations are in a separate file: [chapter-03-data-link-layer-calculations.md](chapter-03-data-link-layer-calculations.md).
>

## 0. What the Data Link Layer Does

- Position: below the network layer and above the physical layer. The network layer handles host to host, the transport layer handles process to process, and the data link layer handles **adjacent node to adjacent node**.
- Transmission unit: frame.
- Frame = header + data + trailer. The header holds control information such as destination address, source address, and type; the data part is the network layer's IP datagram; the trailer is the FCS check sequence.
- Different links can use different data link layer protocols: Ethernet, PPP, Wi-Fi, etc.
- Physical link vs. data link: a physical link is the actual line; a data link = physical link + protocol and control mechanisms.

## 1. Three Basic Functions

### 1.1 Framing

- Add a header and trailer to the data handed down by the network layer to form a complete frame.
- One purpose of the frame header and trailer is **frame delimitation**: determining where the frame starts and ends.
- For example, use control character SOH (0x01) to indicate the start of a frame and EOT (0x04) to indicate the end.
- MTU (Maximum Transmission Unit): the upper limit on the length of the frame's data part.

### 1.2 Transparent Transmission

Transparent transmission: no matter what bit combination appears in the data, it passes through the data link layer unchanged and is not mistaken for a frame boundary.

- **Byte stuffing** (PPP asynchronous transmission): a 0x7E in the data becomes 7D 5E; a 0x7D becomes 7D 5D; a control character less than 0x20 becomes 7D plus the original byte plus 0x20, e.g. 03 becomes 7D 23. The receiver reverses the process.
- **Bit stuffing** (PPP synchronous transmission): the sender inserts a 0 after every 5 consecutive 1s; the receiver deletes the 0 after every 5 consecutive 1s. This way 01111110 (0x7E) never appears in the data and cannot be confused with the flag field.
- Ethernet does not need byte stuffing: it does not use reserved control characters for delimitation, so the data field can contain any bit combination; the start of a frame relies on the preamble and start-of-frame delimiter, and the end of a frame is judged by carrier loss at the physical layer and the inter-frame gap.

### 1.3 Error Detection

- Bit error: 1 becomes 0 or 0 becomes 1 during transmission.
- Bit error rate BER: the proportion of erroneous bits out of the total bits transmitted.
- CRC (Cyclic Redundancy Check): the sender appends an n-bit redundant code FCS after the data; the receiver divides by the same generator polynomial; if the remainder is 0, accept; if not 0, discard.
- CRC is an error detection method; FCS is the redundant code appended after the data. FCS can be computed with CRC, but CRC is not the only way to obtain an FCS.
- CRC can only detect bit errors; it cannot handle frame loss, frame duplication, or frame out-of-order. Achieving "no bit errors" does not equal "reliable transmission"; reliable transmission also needs mechanisms such as frame numbering, acknowledgment, and retransmission.
- Limitations of CRC: cannot correct errors; some error patterns (multiples of the generator polynomial, very long burst errors) may go undetected; the choice of generator polynomial affects detection capability.
- Common generator polynomials: CRC-16, CRC-CCITT, CRC-32.

## 2. Channel Types

| Type | Characteristics | Typical protocols |
| --- | --- | --- |
| Point-to-point channel | Exclusively used by two devices, one-to-one, full-duplex, not prone to collisions | PPP |
| Broadcast channel | Multiple devices share the same medium, one-to-many broadcast, prone to collisions | CSMA/CD, wireless LAN |

Channel allocation methods for shared channels:

- Static partitioning: FDM, TDM, WDM, CDM; no collisions once the channel is obtained, but high cost and possible waste.
- Dynamic partitioning:
  - Random access: send whenever there is data; collisions need to be resolved. LANs mainly use this method.
  - Token access: only a station holding a free token can send; no collisions.
  - Polling access: a central controller polls in sequence; no collisions but low efficiency, and a failure of the center paralyzes the whole network.

## 3. PPP Protocol

PPP (Point-to-Point Protocol) is used on point-to-point links, such as user to ISP, router to router.

### 3.1 Characteristics

- Simple; framing; transparent transmission; supports multiple network layer protocols; supports multiple link types; error detection; detects link state; sets MTU; network layer address negotiation; data compression negotiation.
- Does not need error correction, does not set sequence numbers, does not perform flow control.
- Supports only point-to-point links, not multipoint lines; supports only full-duplex links.

### 3.2 Components

- A method for encapsulating IP datagrams onto a serial link.
- LCP (Link Control Protocol): establishes, configures, and tests the data link connection.
- NCP (Network Control Protocol): supports different network layer protocols, e.g. assigning a temporary IP address to a user.

### 3.3 Working Phases

1. Link establishment: LCP negotiates link parameters.
2. Authentication (optional): PAP uses plaintext username and password; CHAP uses challenge-response and is more secure.
3. Network layer protocol phase: NCP negotiates network layer parameters, e.g. assigns an IP address.
4. Link termination: LCP notifies the other side, releases resources, and closes the physical link.

### 3.4 PPP Frame Format

| Field | Length | Description |
| --- | --- | --- |
| Flag F | 1 byte | 0x7E |
| Address A | 1 byte | 0xFF |
| Control C | 1 byte | 0x03 |
| Protocol | 2 bytes | 0x0021 means IP, 0xC021 means LCP, 0x8021 means NCP, 0xC023 means PAP |
| Information | Variable, no more than 1500 bytes | Network layer data |
| FCS | 2 or 4 bytes | Check sequence |
| Flag F | 1 byte | 0x7E |

PPP is byte-oriented; frame lengths are always an integer number of bytes. PPPoE: running PPP over Ethernet, common in fiber broadband access.

![Ethernet V2 frame and PPP frame format](../figures/ch03-frame-formats.svg)


## 4. LANs and Topologies

- LAN: small coverage, high rate, low delay, low bit error rate, easy to build and maintain.
- LAN is a network type classified by coverage; Ethernet is a specific technical standard for implementing LANs (IEEE 802.3); Wi-Fi is IEEE 802.11.

| Topology | Advantages | Disadvantages | Typical application |
| --- | --- | --- | --- |
| Star | Easy to expand, convenient for centralized management | Heavy load on the central node; a central failure paralyzes the whole network | Home, office |
| Bus | Simple wiring, low cost | Prone to collisions; a bus failure paralyzes the whole network | Early Ethernet |
| Ring | Deterministic transmission, equal access rights | A single point of failure affects the whole network; reconfiguration is difficult | Early Token Ring |
| Tree | Easy to expand, easy fault isolation | Heavy dependence on the root node | Enterprise campus networks |
| Mesh | High reliability, high redundancy | High cost, complex structure | Backbone networks |
| Hybrid | Combines the advantages of several topologies | Complex design and maintenance | Campus networks, etc. |

The data link layer is divided into the LLC sublayer and the MAC sublayer:

- LLC (Logical Link Control): provides a unified service interface to the network layer, is medium-independent, and handles error control.
- MAC (Medium Access Control): medium access control rules, frame encapsulation and decapsulation, MAC address management; medium-dependent.
- In practical Ethernet, LLC functions are basically merged into MAC, and the data link layer usually refers to the MAC sublayer.

## 5. CSMA/CD Protocol

CSMA/CD: Carrier Sense Multiple Access with Collision Detection.

- Multiple Access MA: multiple devices connect to the same bus, forming a broadcast environment.
- Carrier Sense CS: listen to the bus before sending to check whether it is idle; listen before transmitting.
- Collision Detection CD: keep listening while transmitting; on detecting a collision, stop transmitting immediately, send a jamming signal to reinforce the collision, wait a random time, and retransmit.

### 5.1 Contention Period and Minimum Frame Length

- The one-way end-to-end propagation delay is denoted t. In the worst case, A needs 2t to detect a collision with B.
- 2t is called the contention period or collision window. Only if no collision is detected after the contention period can it be certain that this transmission will not collide.
- The contention period of 10 Mb/s Ethernet = 51.2 μs = 512 bit times = 64 B.
- Minimum frame length = 64 B. Reason: the sender must not finish transmitting the frame before the collision signal comes back, otherwise it would mistakenly think transmission succeeded.
- Frames shorter than 64 B are all invalid frames produced by collisions and are discarded.
- For 10 Mb/s Ethernet, the maximum end-to-end one-way delay is < 25.6 μs, and the maximum end-to-end distance is about 5 km.

### 5.2 Binary Exponential Backoff Algorithm

1. Basic backoff time = 2t (512 bit times = 51.2 μs for 10 Mb/s Ethernet).
2. k = min(number of retransmissions, 10).
3. Pick a random number r from {0, 1, …, 2^k − 1}.
4. Waiting time = r × basic backoff time.
5. If still unsuccessful after 16 retransmissions, discard the frame and report to the higher layer.

Example: 1st collision k=1, r is 0 or 1; 2nd collision k=2, r is 0 to 3; 3rd collision k=3, r is 0 to 7. The more consecutive collisions, the larger the waiting range, reducing the probability of colliding again.

### 5.3 Two Important Measures of Ethernet

- Connectionless, best-effort delivery: no connection, no numbering, no acknowledgment; whether to retransmit a corrupted frame is left to the higher layer.
- 10 Mb/s Ethernet uses Manchester encoding; the bandwidth of Manchester encoding is twice that of the original baseband signal.

Ethernet using CSMA/CD is half-duplex; modern switched Ethernet does not need CSMA/CD when working full-duplex.

![CSMA/CD: contention period 2t and minimum frame length](../figures/ch03-csma-cd.svg)


## 6. Ethernet and MAC Addresses

### 6.1 IEEE 802 and NICs

- IEEE 802.3 is the Ethernet standard; IEEE 802.11 is the wireless LAN Wi-Fi standard.
- A NIC (network adapter) implements data link layer and physical layer functions: encapsulation/decapsulation, signal conversion, MAC address recognition, serial/parallel conversion, buffering.

### 6.2 MAC Address

- MAC address: 48 bits (6 bytes), written as 12 hexadecimal digits.
- The first 3 bytes are the Organizationally Unique Identifier OUI, assigned to vendors by IEEE; the last 3 bytes are assigned by the vendor.
- I/G bit: 0 for an individual address, 1 for a group address; the broadcast address is 48 ones (FF:FF:FF:FF:FF:FF) and can only be used as a destination address.
- G/L bit: 0 for globally administered, 1 for locally administered.
- A NIC only accepts frames whose destination address is its own unicast address, the broadcast address, or a group address it belongs to; all others are discarded.

### 6.3 Ethernet V2 MAC Frame Format

| Field | Length | Description |
| --- | --- | --- |
| Preamble | 7 bytes | 10101010, inserted by the physical layer, used for clock synchronization |
| Start of frame delimiter SFD | 1 byte | 10101011, marks the start of the frame |
| Destination address | 6 bytes | MAC address |
| Source address | 6 bytes | MAC address |
| Type | 2 bytes | Upper-layer protocol type, e.g. IP |
| Data | 46–1500 bytes | IP datagram; padded if less than 46 bytes |
| FCS | 4 bytes | Check range from destination address to the end of the data |

- Minimum MAC frame length 64 B (6+6+2+46+4), maximum 1518 B (6+6+2+1500+4).
- The preamble and SFD total 8 bytes and are inserted by the physical layer; they are not counted in the MAC frame length.
- Invalid MAC frames: frame length is not an integer number of bytes; FCS detects an error; data field length is not between 46 and 1500 bytes. Ethernet directly discards invalid frames and is not responsible for retransmission.
- The difference between IEEE 802.3 and Ethernet V2 is the "length/type" field: greater than 0x0600 means type, less than 0x0600 means length; when the length field is less than 0x0600, the data field must carry an LLC frame.

## 7. Extending Ethernet: Hubs and Switches

### 7.1 Hub

- Works at the physical layer; amplifies signals and broadcasts them to all ports (except the input port).
- All ports are in the same collision domain and share bandwidth; all ports are in the same broadcast domain.
- Extending Ethernet with a hub: coverage becomes larger, but the collision domain becomes larger and total throughput does not increase; Ethernet segments of different rates cannot be interconnected with a hub.

### 7.2 Switch

- Works at the data link layer; it is a multi-port bridge that forwards and filters frames by MAC address.
- Each port is an independent collision domain; each port is usually full-duplex and has exclusive bandwidth.
- By default all ports are in the same broadcast domain; VLANs can isolate broadcast domains.
- Supports store-and-forward (buffer the whole frame before forwarding, check errors) and cut-through (forward once the destination address is received, without checking errors).
- Plug and play: the switching table is built by self-learning; entries have an aging time (default 5 minutes).
- Spanning Tree Protocol STP: logically cuts some links to eliminate loops and avoid broadcast storms.

### 7.3 Switch Self-Learning Steps

1. On receiving a frame, first look at the source MAC address: write or update "source MAC + incoming port" in the switching table.
2. Then look at the destination MAC address: look it up in the table.
   - Found, and the port differs from the incoming port: forward from that port.
   - Found, but the port is the same as the incoming port: discard.
   - Not found: broadcast (flood) to all ports except the incoming port.
3. Aging: if no frame from a certain MAC has been received for a long time, delete the entry.

![Switch self-learning and forwarding table](../figures/ch03-switch-self-learning.svg)


### 7.4 Collision Domain and Broadcast Domain

- Collision domain: the part of the network where frames sent by a station can collide with other stations.
- Broadcast domain: the part of the network that broadcast frames can reach.
- Hub: one collision domain, one broadcast domain.
- Switch: each port is one collision domain, one broadcast domain by default; VLANs split one broadcast domain into multiple broadcast domains.

![Hub and switch: collision domain and broadcast domain](../figures/ch03-hub-vs-switch.svg)


## 8. Virtual LAN VLAN

- VLAN: a logical group formed by some LAN segments, independent of physical location; IEEE 802.1Q standard.
- Each VLAN is a broadcast domain; broadcasts propagate only within their VLAN.
- Uses of VLAN: isolate broadcast domains, enhance security, flexible management.
- Communication between VLANs requires a router or a layer-3 switch.
- VLAN is not a new type of LAN, only a service provided by LANs.
- Partitioning methods: based on switch port (most common, layer 1), based on MAC address (layer 2), based on protocol type (layer 2), based on IP subnet address (layer 3), based on high-layer application or service.
- 802.1Q frame: a 4-byte VLAN tag is inserted into the standard Ethernet frame, including a 2-byte tag type 0x8100 and a 2-byte TCI; the TCI contains a 3-bit priority, a 1-bit CFI, and a 12-bit VLAN ID (up to 4096 VLANs). The maximum tagged frame length changes from 1518 B to 1522 B.
- The link between switches is called a trunk link.

![VLAN and 802.1Q frame tag](../figures/ch03-vlan.svg)


## 9. High-Speed Ethernet

- Fast Ethernet 100BASE-T: 100 Mb/s; 100BASE-TX uses Category 5 twisted pair, 100BASE-FX uses fiber; CSMA/CD is not used in full-duplex; minimum frame length remains 64 B; maximum segment length 100 m.
- Gigabit Ethernet 1000BASE-X: 1 Gb/s; half-duplex uses CSMA/CD, full-duplex does not; frame format unchanged.
- 10 Gigabit Ethernet 10GE: 10 Gb/s; works only in full-duplex, does not use CSMA/CD; frame format and minimum/maximum frame length unchanged.
- All high-speed Ethernets retain the traditional Ethernet frame format for good compatibility.

## 10. High-Frequency Concept-Question Traps

1. Ethernet MAC addresses are 48 bits, written as 12 hexadecimal digits.
2. A bus LAN shares the bus, and the problem to solve is collisions.
3. Ethernet using CSMA/CD is half-duplex; modern switched Ethernet does not use CSMA/CD in full-duplex.
4. The contention period of 10 Mb/s Ethernet is 51.2 μs, not 51.2 ms; the contention period of 512 bit times = 64 B.
5. Ethernet minimum frame 64 B, maximum frame 1518 B; data field 46–1500 B.
6. A 16-port switch: 16 collision domains, 1 broadcast domain; VLANs can increase broadcast domains.
7. When a switch receives a frame whose destination address is not found: flood (broadcast to all ports except the incoming port), not discard.
8. A hub is physically a star and logically a bus.
9. For VLAN, one VLAN is one broadcast domain; a VLAN can span multiple switches; it is not a new type of LAN.
10. The address field of a PPP frame is 0xFF, not the destination IP; protocol field 0x0021 means IP.
11. CRC can only detect bit errors, not frame loss, duplication, or out-of-order; CRC is not reliable transmission.
12. Ethernet directly discards invalid frames and is not responsible for retransmission.
13. 100BASE-T uses twisted pair; 10BASE-T uses Manchester encoding.
14. Data link layer functions: frame delimitation, error control, flow control; circuit management does not belong to the data link layer.
15. The reason broadcast information degrades network performance: every computer must process every broadcast message.

## 11. Division of Concept and Calculation Questions

- Concept questions (Practice 3): Q1, Q2, Q6, Q7, Q8, Q9, Q10, Q11, Q14, Q16, Q18, Q19, Q20, Q23, Q24.
- Calculation questions (Practice 3): Q3 (PPP byte destuffing), Q4 (backoff failure probability), Q5 (image transmission time), Q12 (minimum frame length and propagation delay), Q13 (bit stuffing), Q15 (maximum backoff wait), Q17 (switch bandwidth), Q21 (maximum backoff wait), Q22 (CRC check), Q25 (hub shared bandwidth).
- Concept questions (Assignment 3): Textbook Chapter 3 exercise 3 (working principle of CSMA/CD), exercise 9 (10Base-T hub shared bandwidth), exercise 10 (full-duplex switch bandwidth).
- Calculation questions (Assignment 3): Textbook Chapter 3 exercise 2 (CRC check), exercise 9 parts (1)(2) (bandwidth calculation), exercise 10 parts (1)(2) (bandwidth calculation), exercise 2 (1 Gbps minimum frame length), exercise 3 (switch switching table).
