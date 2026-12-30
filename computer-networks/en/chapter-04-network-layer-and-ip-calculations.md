# Chapter 4 Network Layer and IP Protocol · Calculations

> This file explains the calculations from scratch: binary and masks first, then question-by-question analysis. Every question includes the full problem statement.
> For the concepts, see [chapter-04-network-layer-and-ip-concepts.md](chapter-04-network-layer-and-ip-concepts.md).

## 0. Three Things to Learn First: Binary, Masks, Address Blocks

### 0.1 32 Bits and 4 Bytes

An IPv4 address is 32 bits, written as 4 decimal numbers, each 0–255, corresponding to 8 binary bits.

Example: 183.80.72.48

```text
183 = 10110111
80  = 01010000
72  = 01001000
48  = 00110000
```

### 0.2 Subnet Mask /n

/n means the first n bits are 1 and the rest are 0. It delimits the network prefix.

| Prefix | Mask | Block size | Usable hosts (minus network address and broadcast address) |
| --- | --- | --- | --- |
| /18 | 255.255.192.0 | 2¹⁴ = 16384 | 16382 |
| /20 | 255.255.240.0 | 2¹² = 4096 | 4094 |
| /21 | 255.255.248.0 | 2¹¹ = 2048 | 2046 |
| /22 | 255.255.252.0 | 2¹⁰ = 1024 | 1022 |
| /23 | 255.255.254.0 | 2⁹ = 512 | 510 |
| /24 | 255.255.255.0 | 2⁸ = 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

- Block size = 2 to the power of (32−n).
- Network address = IP address AND mask.
- Broadcast address = network address + block size − 1.
- Usable host range = network address + 1 to broadcast address − 1.
- /31 is a point-to-point link (2 addresses); /32 is a host route (1 address).

### 0.3 Memorize the Powers of 2

1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192, 16384.

## 1. Classful Addresses and Special Addresses

### 1.1 Question 1 (Practice 4 Q2)

**Question**: Based on classful IP addressing, among the four options below, the valid Internet host IP address is ( ).

A. 228.132.809.33
B. 201.32.17.255
C. 211.202.59.13
D. 127.0.0.1

**Analysis**:

- A has 809, which exceeds 255, so it is invalid.
- B is a Class C address; the last octet 255 is the broadcast address, not a host address.
- C is a Class C address; 211.202.59.13 is a valid host address.
- D, 127.0.0.1, is a loopback address, not an Internet host address.

Answer: C.

### 1.2 Question 2 (Practice 4 Q22)

**Question**: Based on IPv4, which of the following IP addresses is a private address (reusable address)? ( )

A. 172.15.1.1
B. 192.168.100.200
C. 11.0.0.1
D. 224.0.0.5

**Analysis**:

Three private address ranges: 10/8, 172.16/12 (172.16–172.31), 192.168/16.

- 172.15.1.1 is not in 172.16–172.31.
- 192.168.100.200 is in 192.168/16.
- 11.0.0.1 is public.
- 224.0.0.5 is a multicast address.

Answer: B.

### 1.3 Question 3 (Practice 4 Q5)

**Question**: An IP address is 184.231.138.239/18. The mask corresponding to this address is ( ).

A. 255.255.192.0
B. 255.255.224.0
C. 255.255.255.224
D. 255.255.255.192

**Analysis**:

/18 = the first 18 bits are 1 = 8 + 8 + 2 bits. The first two bits of the third octet are 1: 11000000 = 192.

Answer: A.

### 1.4 Question 4 (Practice 4 Q23)

**Question**: If a host's IP address is 183.80.72.48 and the subnet mask is 255.255.192.0, the network address of the network where this host resides is ( ).

A. 183.80.0.0
B. 183.80.64.0
C. 183.80.72.0
D. 183.80.192.0

**Analysis**:

Mask 255.255.192.0: look only at the third octet: 192 = 11000000, 72 = 01001000, AND = 01000000 = 64.

Network address = 183.80.64.0.

Answer: B.

### 1.5 Question 5 (Practice 4 Q25)

**Question**: The smallest assignable IP address and largest assignable IP address of the subnet where host 168.16.84.24/20 resides are ( ).

A. 168.16.80.1, 168.16.84.254
B. 168.16.80.1, 168.16.95.254
C. 168.16.84.1, 168.16.84.254
D. 168.16.84.1, 168.16.95.254

**Analysis**:

- /20 mask 255.255.240.0.
- Third octet 84 = 01010100, 240 = 11110000, AND = 01010000 = 80.
- Network address 168.16.80.0/20.
- Block size 2¹² = 4096; broadcast address = 168.16.95.255.
- Usable range 168.16.80.1–168.16.95.254.

Answer: B.

### 1.6 Question 6 (Practice 4 Q7)

**Question**: Based on the given IP addresses and subnet masks, fill in the table below; the content of (4) is ____.

![Practice 4 Q7: subnet table](../figures/ch04-test-q7-subnet-table.png)

| IP address | Subnet mask | Subnet address | Broadcast address | Host address range |
| --- | --- | --- | --- | --- |
| 28.85.245.8 | 255.255.255.0 | (1) | (2) | (3) |
| 153.50.6.27 | 255.255.255.128 | (4) | (5) | (6) |
| 200.12.45.123 | 255.255.255.224 | (7) | (8) | (9) |

**Solution**:

Row 1: mask /24; network address 28.85.245.0, broadcast 28.85.245.255, host range 28.85.245.1–28.85.245.254.

Row 2: mask /25; the block size of the last octet is 128, and the range splits into 0–127 and 128–255. 27 falls in the 0–127 block, so the network address is 153.50.6.0, broadcast 153.50.6.127, host range 153.50.6.1–153.50.6.126. Therefore (4) = 153.50.6.0.

Row 3: mask /27, 224 = 11100000, 123 = 01111011, AND = 01100000 = 96. Network address 200.12.45.96, broadcast 200.12.45.127, host range 200.12.45.97–200.12.45.126.

Answer: (4) = 153.50.6.0.

## 2. CIDR Address Blocks: Determine the Size First, Then Find the Boundary

There are two kinds of questions like this; first determine what requirement the question gives:

| Requirement given in the question | How to compute the block size |
| --- | --- |
| "Need 4000 addresses" | Find the smallest power of 2 not less than 4000: 4096 addresses, i.e. /20. What is allocated here is the whole address block; the network address and broadcast address also count inside the block. |
| "The LAN has 150 hosts" | The number of usable hosts must be ≥ number of hosts + number of required router interfaces, then find a block that satisfies this. Usable hosts of an ordinary subnet = total addresses − 2. |

### 2.1 Six Steps for CIDR Address Block Allocation

1. **Compute demand first**: if the request is for a number of addresses, use the requested number directly; if the request is for a number of hosts, add router interfaces.
2. **Choose the block size**: for a requested address count, take the "smallest power of 2 that is enough"; for a host count, find the smallest h such that `2ʰ−2 ≥ hosts + interfaces`.
3. **Convert to a prefix**: a block size of 2ʰ addresses has h host bits and network prefix `/ (32−h)`.
4. **Check alignment**: the start address of each block must fall on a block boundary. If not aligned, jump to the next boundary; there may be gaps in between.
5. **Write the address range**: from the network address to network address + block size − 1.
6. **Check**: blocks do not overlap, do not exceed the parent block, and have enough usable hosts.

Think of a whole range of addresses as a parking lot: first divide it into areas according to demand. An area of 4096 addresses must start at a 4096 boundary; you cannot cut a segment arbitrarily from the middle.

### 2.2 Question 8 (Textbook Chapter 4 Exercise 14): Allocate Address Blocks in Order

**Full question**: Starting from 198.16.0.0, there is a continuous range of IP addresses available for allocation. Suppose 4 organizations A, B, C, D request 4000, 2000, 4000, and 8000 addresses respectively, and allocation is done in the order requested. Give the start IP address and end IP address that each organization can be allocated, as well as the corresponding network prefix length.

What is requested here is a "number of addresses", so there is no need to add a gateway address to the host count, nor to subtract the network address and broadcast address from the block's total addresses. What the question asks to allocate is the full address block range.

**A wants 4000 addresses**: 4096 = 2¹² is enough; 12 host bits, so /20. The /20 block size is 16 values in the third octet. A starts at 198.16.0.0 and occupies up to 198.16.15.255.

**B wants 2000 addresses**: 2048 = 2¹¹, prefix /21. The next free address 198.16.16.0 is exactly aligned to the /21 boundary of 8 in the third octet, occupying up to 198.16.23.255.

**C wants 4000 addresses**: needs /20. The address after B is 198.16.24.0, but the third octet of a /20 must be a multiple of 16; 24 is not aligned, and the next boundary is 32. So C starts at 198.16.32.0; 198.16.24.0–198.16.31.255 is left empty; C occupies up to 198.16.47.255.

**D wants 8000 addresses**: 8192 = 2¹³, prefix /19. After C the third octet is 48, but /19 must align on 32 in the third octet, so the next boundary is 64. D starts at 198.16.64.0 and occupies up to 198.16.95.255.

| Organization | Requested | Actual block size | Prefix | Address range |
| --- | ---: | ---: | --- | --- |
| A | 4000 | 4096 | /20 | 198.16.0.0–198.16.15.255 |
| B | 2000 | 2048 | /21 | 198.16.16.0–198.16.23.255 |
| C | 4000 | 4096 | /20 | 198.16.32.0–198.16.47.255 |
| D | 8000 | 8192 | /19 | 198.16.64.0–198.16.95.255 |

### 2.3 Question 9 (Assignment 5 Question 3): VLSM Address Planning

**Full question**: An autonomous system is allocated the IP address block 30.138.118/23 and contains 5 LANs, whose connection diagram is shown in Figure 4-77. The numbers of hosts on LAN2 through LAN5 are 91, 150, 3, and 15 respectively. Give the address block (including prefix) for each LAN. LAN1 is the backbone LAN connecting 3 router interfaces.

![Assignment 5 Question 3: CIDR address allocation topology](../figures/ch04-hw-cidr-q3.png)

**Read the parent block first**: 30.138.118.0/23 has 2⁹ = 512 addresses, range 30.138.118.0–30.138.119.255, equal to two /24s.

For a LAN host count, add router interface addresses, then choose the smallest block:

| LAN | Host and router interface demand | Reason for choice | Allocated block |
| --- | ---: | --- | --- |
| LAN3 | 150+1=151 | /25 has only 126 usable; /24 has 254 | 30.138.118.0/24 |
| LAN2 | 91+1=92 | /26 has only 62 usable; /25 has 126 | 30.138.119.0/25 |
| LAN5 | 15+1=16 | /28 has only 14 usable; /27 has 30 | 30.138.119.128/27 |
| LAN4 | 3+1=4 | /30 has only 2 usable; /29 has 6 | 30.138.119.160/29 |
| LAN1 | 3 router interfaces | /30 has only 2 usable; /29 has 6 | 30.138.119.168/29 |

Allocate from largest to smallest, checking each time whether the next address is aligned:

1. LAN3 takes 30.138.118.0/24, covering 30.138.118.0–30.138.118.255.
2. The remainder starts at 30.138.119.0; LAN2 takes /25 from .0 to .127.
3. The next address .128 is exactly aligned to /27; LAN5 takes .128–.159.
4. .160 is aligned to /29; LAN4 takes .160–.167.
5. .168 is aligned to /29; LAN1 takes .168–.175.

| LAN | Address block | Usable host range | Broadcast address |
| --- | --- | --- | --- |
| LAN3 | 30.138.118.0/24 | 30.138.118.1–30.138.118.254 | 30.138.118.255 |
| LAN2 | 30.138.119.0/25 | 30.138.119.1–30.138.119.126 | 30.138.119.127 |
| LAN5 | 30.138.119.128/27 | 30.138.119.129–30.138.119.158 | 30.138.119.159 |
| LAN4 | 30.138.119.160/29 | 30.138.119.161–30.138.119.166 | 30.138.119.167 |
| LAN1 | 30.138.119.168/29 | 30.138.119.169–30.138.119.174 | 30.138.119.175 |

The answer is not unique; any allocation that satisfies capacity, alignment, non-overlap, and stays within /23 is acceptable. This scheme splits LAN5 into the smallest fitting /27, and the addresses of LAN4 and LAN1 are shifted accordingly.

### 2.4 After-Class Practice 4-26: Including /31 Point-to-Point Links

**Full question**: A large company has a headquarters and three subordinate departments. The company is allocated the network prefix 192.77.33.0/24. The headquarters has 5 LANs in total: LAN1–LAN4 all connect to router R1, and R1 connects to router R2 through LAN5. R2 connects to LAN6–LAN8 of the three remote departments through WANs. The number next to each LAN is the host count. Allocate an appropriate network prefix to each LAN. Assignment note: point-to-point links between routers usually use /31.

![Assignment 5 after-class practice: CIDR address planning topology](../figures/ch04-hw-cidr-exercise.png)

Host counts are computed as "hosts + router interfaces". LAN5 lies between R1 and R2, so addresses must also be reserved for two router interfaces; WAN1–WAN3 are point-to-point links, and each /31 gives exactly one address to each end.

| Network | Demand | Minimum prefix | Address range |
| --- | ---: | --- | --- |
| LAN1 | 50+1=51 | /26 | 192.77.33.0–192.77.33.63 |
| LAN3 | 28+1=29 | /27 | 192.77.33.64–192.77.33.95 |
| LAN8 | 25+1=26 | /27 | 192.77.33.96–192.77.33.127 |
| LAN6 | 20+1=21 | /27 | 192.77.33.128–192.77.33.159 |
| LAN7 | 20+1=21 | /27 | 192.77.33.160–192.77.33.191 |
| LAN2 | 10+1=11 | /28 | 192.77.33.192–192.77.33.207 |
| LAN4 | 10+1=11 | /28 | 192.77.33.208–192.77.33.223 |
| LAN5 | 4+2=6 | /29 | 192.77.33.224–192.77.33.231 |
| WAN1 | 2 point-to-point interfaces | /31 | 192.77.33.232–192.77.33.233 |
| WAN2 | 2 point-to-point interfaces | /31 | 192.77.33.234–192.77.33.235 |
| WAN3 | 2 point-to-point interfaces | /31 | 192.77.33.236–192.77.33.237 |

Capacity check: all blocks fall within 192.77.33.0/24, are aligned to boundaries, and do not overlap; the remaining addresses 192.77.33.238–192.77.33.255 can be kept for future expansion. This allocation is only one feasible scheme, not the only one.

## 3. IP Datagram Fragmentation: Distinguish Three Lengths First

- Link-layer frame length: includes the link-layer frame header and the IP datagram.
- IP datagram total length: IP header + IP data.
- Fragment data length: the IP data carried by each fragment, excluding that fragment's own IP header.

**Read the question carefully**: if the question directly gives "IP MTU=800 B", then 800 B is the maximum total length of an IP datagram; if it gives "maximum frame length 512 B, of which the frame header is 8 B", subtract the link-layer frame header first to get the IP MTU of that link.

Each IP fragment carries another IP header. If there are no option fields, the header is 20 B.

```text
IP MTU − IP header 20 B = maximum fragment data length
Non-last fragment data length is rounded down to a multiple of 8
Fragment offset = start of this data in the original IP data ÷ 8
```

### 3.1 Practice 4 Q17: MTU=800 B

**Full question**: If a router forwards an IP datagram with a total length of 1580 B (header length 20 B) onto a link with MTU=800 B and fragments it, with each fragment as large as possible, then the total length field and the MF flag of the 2nd fragment are ( ). [2021]
A. 796, 0　B. 796, 1　C. 800, 0　D. 800, 1

The MTU given here is the upper limit on the IP datagram total length; **do not subtract the link-layer frame header**.

1. Original data part = 1580−20 = 1560 B.
2. Each fragment can carry at most 800−20 = 780 B of data.
3. A non-last fragment must be a multiple of 8; 780 rounded down to 776 B.
4. 1560 = 776 + 776 + 8, so there are 3 fragments in total.
5. The 2nd fragment starts at offset 776 B in the original data; fragment offset = 776÷8 = 97.
6. A 3rd fragment follows the 2nd, so MF=1; the total length of this fragment = 776+20 = 796 B.

| Fragment | Data length | Total length | Offset | MF |
| --- | ---: | ---: | ---: | ---: |
| 1 | 776 | 796 | 0 | 1 |
| 2 | 776 | 796 | 97 | 1 |
| 3 | 8 | 28 | 194 | 0 |

Answer: B (796, 1).

780 cannot be used directly for a non-last fragment because 780÷8 is not an integer; the offset field is in units of 8 bytes, so the non-last fragment data amount must be aligned.

### 3.2 Textbook Chapter 4 Exercise 12: Three Links, MTU Changes Segment by Segment

**Full question**: As shown in Figure 4-37, host A connects to R1, R1 connects to R2, and R2 connects to host B. The maximum frame length of A-R1 is 1024 B (including a 14 B frame header); of R1-R2 it is 512 B (including an 8 B frame header); of R2-B it is 512 B (including a 12 B frame header). A wants to send 920 B of data to B. Find how many IP datagram packets are sent on each of the three links, and the total length, identification, DF, MF, and fragment offset of each packet.

![Textbook Chapter 4 Exercise 12: three-segment MTU topology](../figures/ch04-textbook-4-12.png)

#### Step 1: Maximum IP Datagram Total Length Each Link Can Carry

The question gives the limit on the "whole frame"; subtract the link-layer frame header first:

| Link | Maximum frame length | Link-layer frame header | IP MTU |
| --- | ---: | ---: | ---: |
| A-R1 | 1024 | 14 | 1010 B |
| R1-R2 | 512 | 8 | 504 B |
| R2-B | 512 | 12 | 500 B |

Original IP datagram total length = IP header 20 + data 920 = 940 B.

#### Step 2: A-R1 Does Not Fragment

940 ≤ 1010, so the first link carries 1 packet with total length 940.

#### Step 3: R1-R2 Needs Fragmentation

The IP MTU of R1-R2 is 504, so each fragment carries at most 504−20=484 B of data. A non-last fragment must be a multiple of 8, so round down to 480 B. Original data 920 = 480+440, so it is cut into two fragments.

- Fragment 1: data 480, total length 500; offset 0; more fragments follow, MF=1.
- Fragment 2: data 440, total length 460; starts at 480, so offset 480÷8=60; last fragment, MF=0.

#### Step 4: R2-B Does Not Fragment Again

The IP MTU of R2-B is 500. Fragment 1 has total length exactly 500 and fragment 2 has total length 460; both fit.

| Link | Count | IP total length | Identification | DF | MF | Fragment offset |
| --- | ---: | --- | --- | --- | --- | --- |
| A-R1 | 1 | 940 | X | 0 | 0 | 0 |
| R1-R2 | 2 | 500, 460 | Same X | 0 | 1, 0 | 0, 60 |
| R2-B | 2 | 500, 460 | Same X | 0 | 1, 0 | 0, 60 |

The question gives no specific ID value, so write X; the key point is that all fragments have the same ID. After IP fragmentation, each hop adds a new Ethernet frame header, but the datagram is not reassembled back into an IP datagram; only the destination host reassembles.

## 4. Routing Table: Try to Match Every Destination Address

### 4.1 Core Algorithm

1. AND the destination IP with the mask of each route.
2. If the result equals the destination network in the routing table, that entry matches.
3. When multiple entries match, choose the one with the longest prefix and smallest range.
4. Only when no specific entry matches is the default route /0 used.

### 4.2 Practice 4 Q10: 128.96.39.143

**Full question**: A router receives a packet with destination IP 128.96.39.143 and selects the next hop according to the routing table.

![Practice 4 Q10: routing table](../figures/ch04-test-q10-routing-table.png)

| Destination network | Subnet mask | Next hop |
| --- | --- | --- |
| 128.96.39.0 | 255.255.255.128 | Interface 0 |
| 128.96.39.128 | 255.255.255.128 | Interface 1 |
| 128.96.40.0 | 255.255.255.128 | R2 |
| 192.4.153.0 | 255.255.255.192 | R3 |
| Default | — | R4 |

The last octet of the mask, 128 = `10000000`, means the last byte is split into two blocks: 0–127 and 128–255.

The last octet of the destination address, 143 = `10001111`. Keep only the highest bit: `10000000` = 128, so the network address is 128.96.39.128/25, next hop Interface 1. It is not in 128.96.39.0/25 (0–127).

### 4.3 Textbook Chapter 4 Exercise 16: Expand /22 and /23 into Ranges

**Full question**: The routing table is as follows; find the next hop for each destination address.

| Destination network | Next hop |
| --- | --- |
| 135.46.56.0/22 | Interface 0 |
| 135.46.60.0/22 | Interface 1 |
| 192.53.40.0/23 | Router 1 |
| Default | Router 2 |

Destination addresses: (1) 135.46.63.10; (2) 135.46.57.14; (3) 135.46.52.2; (4) 192.53.40.7; (5) 192.53.56.7. The assignment requires doing (1)(3)(4).

- The /22 block size is 2¹⁰=1024 addresses, i.e. the third octet in groups of 4: 56–59, 60–63.
- The /23 block size is 2⁹=512 addresses, i.e. the third octet in groups of 2: 40–41.

Judge each one:

| Destination address | Which range it falls in | Next hop |
| --- | --- | --- |
| 135.46.63.10 | 135.46.60.0/22, third octet 60–63 | Interface 1 |
| 135.46.57.14 | 135.46.56.0/22, third octet 56–59 | Interface 0 |
| 135.46.52.2 | No match | Default: Router 2 |
| 192.53.40.7 | 192.53.40.0/23, third octet 40–41 | Router 1 |
| 192.53.56.7 | No match | Default: Router 2 |

Required by the assignment: (1) Interface 1; (3) Router 2; (4) Router 1.

## 5. NAT: Replace Source Outbound, Replace Destination on the Reply

### 5.1 Practice 4 Q24

**Full question**: R2 implements NAT. Host H sends an IP packet to the Internet; after being forwarded by R2, the source IP address is ( ). [2023 real exam question]
A. 195.123.0.33　B. 195.123.0.35　C. 192.168.0.1　D. 192.168.0.3

![Practice 4 Q24: NAT topology](../figures/ch04-q24-nat-topology.png)

Before H sends the packet outbound, its source IP is 192.168.0.3. The R1-R2 link is 195.123.0.34/30: a /30 block has 4 addresses, network .32, usable .33 and .34, broadcast .35. R1 uses .34, so R2's external interface is .33. NAT replaces the source IP from 192.168.0.3 with 195.123.0.33 on the outbound path.

Answer: A. Option .35 is the broadcast address, not a usable interface address.

## 6. Collision Domains and Broadcast Domains: Practice 4 Q18

**Full question**: In the network shown, how many collision domains and broadcast domains are there respectively? [2020]
A. 2, 2　B. 2, 4　C. 4, 2　D. 4, 4

![Practice 4 Q18: network topology](../figures/ch04-q18-topology.png)

Count collision domains: there are 4 hub segments in the figure; each hub joins the hosts below it and the switch port into one shared collision domain, so there are 4.

Count broadcast domains: the router separates the left and right sides, and broadcasts do not cross the router, so there are 2 broadcast domains.

Answer: C (4, 2). According to the drawing convention of this question/courseware, point-to-point switch–router links are not counted as shared segments where collisions can occur.

## 7. Textbook Chapter 4 Exercise 11: Classful Addresses, Misconfiguration, and Broadcast

**Full question**: As shown in Figure 4-36, a router connects three Ethernets, with interface addresses 130.130.11.1, 130.130.12.1, and 130.130.13.1 respectively; hosts A=130.130.11.2, B=130.130.12.2, C=130.130.13.2, D=130.130.13.3, E=130.130.14.4.

(1) Which class do the IP addresses belong to? (2) Why can't D and E communicate normally? (3) C wants to send an IP datagram so that both D and E receive it while A and B do not. What should be filled in as the destination address?

![Textbook Chapter 4 Exercise 11: three-Ethernet topology](../figures/ch04-textbook-4-11.png)

(1) The first byte 130 falls in 128–191, so it is Class B.

(2) The figure does not print a subnet mask. Strictly speaking, the subnet boundary cannot be uniquely derived from the figure alone. Using the subnet convention common in this question, treat the third byte as the subnet number: D=130.130.13.3 belongs to 130.130.13.0, and E=130.130.14.4 belongs to 130.130.14.0; they are configured as different networks. The router interface on the third Ethernet is 130.130.13.1, and no interface is configured for the 130.130.14.0 subnet, so E's network configuration does not match the LAN it is on.

(3) Fill in **255.255.255.255 (limited broadcast address)**, not 130.130.13.255.

Reason: the question requires "both D and E on the local Ethernet receive it, but A and B on the other side of the router do not". 255.255.255.255 means broadcast only on the current local network; routers do not forward limited broadcasts. 130.130.13.255 is a directed broadcast that depends on the subnet mask; the figure gives no mask, and E is configured as 130.130.14.4, so there is no guarantee that E would treat .13.255 as a local broadcast.
