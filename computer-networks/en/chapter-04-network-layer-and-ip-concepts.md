# Chapter 4 Network Layer and IP Protocol · Concepts

> This file only covers concepts, classifications, comparisons, and concept-question traps. The calculations are in a separate file: [chapter-04-network-layer-and-ip-calculations.md](chapter-04-network-layer-and-ip-calculations.md).

## 0. What the Network Layer Does

- The data link layer solves the problem of transmitting frames between adjacent nodes within the same LAN; the network layer solves the problem of transmitting data across networks.
- Three major tasks of the network layer: host identification, routing, and error notification.
- Heterogeneous networks all support the IP protocol; the network layer ignores differences at the lower layers and treats the entire Internet as one unified virtual network.
- Data transmission is hop by hop; the two ends of each hop are directly connected to the same network.
- Direct delivery: source and destination are on the same network; indirect delivery: forwarded through a router.

## 1. Virtual Circuit Service and Datagram Service

| Comparison item | Virtual circuit service | Datagram service |
| --- | --- | --- |
| Who guarantees reliable communication | The network | The user host |
| Whether a connection must be established | Yes | No |
| Who decides the transmission path | The communicating hosts | The routers in the network |
| Basis for forwarding | Virtual circuit number | Destination address |
| When a node fails | All virtual circuits passing through that node fail | Packets may be lost; some routes may change |
| Packet order | In order | Possibly out of order |
| Transmission quality | High, network provides quality guarantees | Low, best-effort delivery |
| Typical networks | X.25, ATM | IP networks |

The Internet uses datagram service: connectionless, each packet forwarded independently, no guarantee of reliability, no guarantee of order, no guarantee of delay. Reliable transmission is left to the transport layer.

## 2. Classful IP Addressing

### 2.1 Representation of IP Addresses

- IPv4 addresses are 32 bits, 4 bytes, written in dotted decimal notation, e.g. 180.193.16.1.
- An IP address identifies the interface of a host or router connected to the network, not the whole device.
- A router with multiple interfaces needs multiple IP addresses; hosts on the same LAN must have the same network number.
- A two-level IP address structure: network number + host number.

### 2.2 The Five Classes

| Class | Leading bits | Network number bits | Host number bits | Network range | Maximum hosts per network |
| --- | --- | --- | --- | --- | --- |
| A | 0 | 8 | 24 | 1–126 | 16,777,214 (2²⁴−2) |
| B | 10 | 16 | 16 | 128.1–191.255 | 65,534 (2¹⁶−2) |
| C | 110 | 24 | 8 | 192.0.1–223.255.255 | 254 (2⁸−2) |
| D | 1110 | Multicast address |  | Starts at 224.0.0.0 |  |
| E | 1111 | Reserved |  | Starts at 240.0.0.0 |  |

- Class A network numbers 0 and 127 are reserved: 0 means the local network, 127 is used for loopback testing.
- Class B network number 128.0 is reserved and not assigned; Class C network number 192.0.0 is reserved and not assigned (can be assigned under CIDR).
- An all-0 host number is the network address, an all-1 host number is the broadcast address; generally they cannot be assigned to hosts.
- Special addresses: 0.0.0.0 means this host on this network; 255.255.255.255 means broadcast on this network; 127.x.x.x means loopback test.
- Private addresses: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16; for internal use only and cannot be routed on the Internet.

### 2.3 Advantages and Disadvantages of Classful Addressing

- Advantages: simple management; fast location of the network number; fast packet forwarding; supports subnetting.
- Disadvantages: address blocks are too large and waste a lot; address resources are tight; one organization requesting multiple Class C blocks inflates the routing table.

![IPCLASS](../figures/ch04-ip-classes.svg)

## 3. IP Datagram Header and Fragmentation

### 3.1 Header Format

- Fixed part 20 bytes, maximum 60 bytes; the header length must be a multiple of 4 bytes.
- Fields:

| Field | Bits | Purpose |
| --- | --- | --- |
| Version | 4 | 4 for IPv4 |
| Header length | 4 | Unit 4 bytes; minimum 5 (20 B), maximum 15 (60 B) |
| Differentiated services | 8 | Service type / differentiated services |
| Total length | 16 | Total length of header + data, maximum 65535 B |
| Identification | 16 | Fragments of the same datagram use the same identification |
| Flags | 3 | DF: DF=1 means fragmentation not allowed; MF: MF=1 means more fragments follow, MF=0 means last fragment |
| Fragment offset | 13 | Relative position of the fragment in the original datagram, unit 8 bytes |
| Time to live TTL | 8 | Maximum number of routers passed; decremented by 1 at each router; discarded when it reaches 0 |
| Protocol | 8 | Which protocol the data part goes to: ICMP=1, IGMP=2, TCP=6, UDP=17, OSPF=89 |
| Header checksum | 16 | Checks only the header, not the data; uses binary ones' complement sum |
| Source address | 32 | Source IP |
| Destination address | 32 | Destination IP |
| Options | Variable | Padded with 0 so the header length is a multiple of 4 bytes |

### 3.2 Fragmentation

- MTU: the maximum length of the data part of a data frame that the link layer can transmit.
- When the total length of an IP datagram exceeds the MTU, it must be fragmented; if DF=1, fragmentation is not allowed, the datagram is discarded and an ICMP error is returned.
- Each fragment has its own IP header; the identification is the same; MF indicates whether more fragments follow; the fragment offset is in units of 8 bytes.
- The data part length of a fragment must be a multiple of 8, except for the last fragment.
- Reassembly is done only at the destination host; routers do not reassemble.

![IPHEADER](../figures/ch04-ip-header.svg)

## 4. ARP Address Resolution Protocol

- Purpose: resolve an IP address into a MAC address within the same LAN.
- ARP request: sent by broadcast, with the content "Who has IP X? Please tell me your MAC".
- ARP reply: sent by unicast; the target host tells the requester its MAC.
- ARP cache: stores recently resolved IP-to-MAC mappings, with a lifetime.
- If the destination host is not on the same LAN, the host resolves the MAC of the default gateway/router, not the MAC of the destination host.
- When a router forwards, each hop uses ARP to find the next hop's MAC; ARP requests are not forwarded by routers.
- ARP packets are encapsulated in Ethernet frames for transmission.

![ARP](../figures/ch04-arp.svg)

## 5. ICMP Internet Control Message Protocol

- ICMP is an IP-layer protocol; its messages are encapsulated in IP datagrams for transmission.
- Purpose: report errors, provide exception reports, and perform queries.

| Type | Value | Description |
| --- | --- | --- |
| Destination unreachable | 3 | Destination network/host/port unreachable |
| Time exceeded | 11 | TTL decremented to 0, or fragment reassembly timed out |
| Parameter problem | 12 | A header field has a problem |
| Redirect | 5 | Tells the host there is a better route |
| Echo request/reply | 8 / 0 | Used by ping |
| Timestamp request/reply | 13 / 14 | Clock synchronization and time measurement |

- Cases where no ICMP error report is sent: no error report for an ICMP error message; no report for non-first fragments; no report for multicast addresses; no report for special addresses (127.x, 0.0.0.0).
- ICMP error messages are sent only to the source host, not to intermediate routers.
- ping: uses ICMP echo request and reply to test connectivity.
- traceroute/tracert: uses TTL and ICMP time exceeded / port unreachable to trace the path.

## 6. Subnetting and CIDR

### 6.1 Subnetting

- Borrow several bits from the host number as the subnet number: IP address = network number + subnet number + host number.
- Subnet mask: 32 bits; network number and subnet number bits are 1, host number bits are 0.
- Network address = IP address AND subnet mask.
- Broadcast address: host number all 1s.
- Default subnet masks: Class A 255.0.0.0; Class B 255.255.0.0; Class C 255.255.255.0.
- Subnetting is transparent to the outside; the outside still sees only the original network number.

### 6.2 CIDR and Longest Prefix Match

- CIDR (Classless Inter-Domain Routing): abolishes classes A/B/C and uses variable-length network prefixes, with slash notation /n.
- CIDR address block: a set of consecutive IP addresses with the same network prefix; number of addresses = 2 to the power of (32−n).
- /32 is a host route; /31 is used for point-to-point links; /0 is the default route.
- Route aggregation: merge multiple small address blocks into one large CIDR block to reduce routing table entries.
- Longest prefix match: when multiple entries in the routing table match, choose the one with the longest network prefix (most specific).
- Any two CIDR address blocks either do not overlap or one contains the other.
- Address planning: allocate blocks of power-of-2 size according to demand; blocks must not contain one another.

![SUBNET](../figures/ch04-subnet-cidr.svg)

## 7. NAT and VPN

### 7.1 NAT

- A private network uses private addresses internally; private addresses cannot be routed on the Internet.
- The NAT router sits at the boundary where the private network connects to the Internet and maintains a NAT translation table.
- Outbound: replace the source IP from a private address with a global address.
- Inbound: replace the destination IP from a global address back to a private address.
- Communication through NAT must be initiated by an internal host; an internal host cannot directly act as an Internet server.
- NAPT: translates both IP addresses and port numbers, allowing multiple internal hosts to share one global IP.
- NAT breaks the end-to-end integrity of the Internet.

### 7.2 VPN

- VPN (Virtual Private Network): departments use private networks internally, and different private networks communicate over the public Internet.
- Two key technologies: encryption and tunneling.
- Tunneling: encrypt internal datagrams and encapsulate them in outer datagrams for transmission over the public network.
- Common types: intranet VPN, extranet VPN, remote access VPN.

![NAT](../figures/ch04-nat.svg)

## 8. IPv6 (Supplementary)

- IPv6 addresses are 128 bits; the address space is 2⁹⁶ times that of IPv4, not 96 times.
- The IPv6 basic header is fixed at 40 bytes; the IPv4 header length is variable.
- IPv4 to IPv6 transition: dual protocol stacks and tunneling.
- IPv6's Hop Limit field is equivalent to IPv4's TTL.
- The correct statements in Practice 4 Q20 are III and IV; choose D.

## 9. High-Frequency Concept-Question Traps

1. Routers forward packets by destination IP address, not MAC address.
2. Valid host IP: each octet 0–255; network numbers cannot be all 0/all 1 in reserved cases; 127.x is a loopback address, not an ordinary host address.
3. ARP is "look up the MAC of the destination IP before sending"; the receiver does not need an ARP request.
4. Reassembly of IP fragments happens only at the destination host; routers do not reassemble.
5. The mask for /18 is 255.255.192.0; for /20 it is 255.255.240.0.
6. ICMP is encapsulated in IP datagrams, not directly in frames; ICMP error messages do not generate further ICMP errors.
7. ARP maps IP to MAC; DNS maps domain names to IP; RARP maps MAC to IP.
8. NAT modifies IP addresses and ports, breaking end-to-end integrity; internal hosts behind NAT cannot directly act as servers.
9. The purpose of CIDR is route aggregation/supernetting; longest prefix match is used to choose the most specific route.
10. One VLAN is one broadcast domain; communication between VLANs requires a router or layer-3 switch.
11. Fragmentation-related fields: identification, flags, fragment offset; TTL is unrelated to fragmentation.
12. ping uses ICMP echo request/reply; traceroute uses TTL + ICMP time exceeded.
13. Private addresses: 10/8, 172.16/12, 192.168/16.
14. IPv6: address space is 2⁹⁶ times; basic header fixed at 40 B; dual stack and tunneling are transition technologies; Hop Limit ≈ TTL.

## 10. Division of Concept and Calculation Questions

- Concept questions (Practice 4): Q1, Q2, Q3, Q4, Q6, Q8, Q9, Q11, Q12, Q13, Q14, Q15, Q19, Q20, Q21, Q22.
- Calculation questions (Practice 4): Q5, Q7, Q10, Q16, Q17, Q18, Q23, Q24, Q25.
- Concept questions (Assignment 4): Textbook Chapter 4 exercise 11 (classful addresses and special addresses), exercise 16 (routing table longest prefix match).
- Calculation questions (Assignment 5 Chapter 4 part): Textbook Chapter 4 exercise 12 (fragmentation), exercise 14 (CIDR address allocation), exercise 16 (routing table lookup).
