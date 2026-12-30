# Chapter 5 Routing Protocols · Concepts

> This file only covers concepts, classifications, comparisons, and concept-question traps. The calculations are in a separate file: [chapter-05-routing-protocols-calculations.md](chapter-05-routing-protocols-calculations.md).

## 0. Routers: Receive Packets First, Then Decide Where to Send Them

- Routers work at the network layer, so they are also called Layer 3 devices.
- A router has at least two network interfaces, each connected to a different network; each interface has its own IP address and subnet mask.
- The four components of a router: input ports, output ports, routing processor, switching fabric.
- Processing flow:
  1. The input port receives a frame, verifies it, strips the link-layer header and trailer to obtain an IP datagram, and places it in the input buffer queue.
  2. The routing processor looks up the routing table by destination address, decides the next hop, and puts the datagram in the queue of the corresponding output port.
  3. The output port re-encapsulates it into a frame and sends it to the next-hop device.
- The routing table is generated and updated by routing protocols and tends to change dynamically; the forwarding table is generated from the routing table and contains the output port, next-hop hardware address, etc., for fast lookup, and is usually implemented in hardware.
- By application scenario: access routers (edge), aggregation routers, core routers.

## 1. Hierarchical Routing and Autonomous Systems

The Internet is too large. If every router stored every network on the entire Internet, routing tables would explode, and any topology change would require notifying the whole network. Hierarchical routing divides the Internet into many autonomous systems.

- Autonomous System (AS): a group of routers that use a single routing policy.
- Routers within the same AS use the same routing metric and the same routing algorithm.
- AS number: originally 16 bits, later RFC 4893 recommended extending to 32 bits.
- Border router: connects the local AS to other ASes; responsible for advertising the local AS's routes outward, and also brings external routing information back into the local AS.

| Category | Scope | Role | Typical protocols |
| --- | --- | --- | --- |
| IGP (Interior Gateway Protocol) | Inside one AS | Generates routes between routers within the AS | RIP, OSPF, IS-IS |
| EGP (Exterior Gateway Protocol) | Between ASes | Exchanges reachability information between border routers | BGP |

- Static routing: manually configured by an administrator; suitable for small networks with few topology changes; simple and low overhead, but cannot adapt to changes in time.
- Dynamic routing: routers run routing protocols, exchange routing information, and execute algorithms to generate routing tables; can adapt to topology changes, but consumes network and computing resources.
- "Best route" is not absolute. Metrics can differ by scenario: bandwidth, delay, throughput, hop count, load, etc. What is called best is best relative to a particular metric.

### Two Classes of Routing Algorithms

| Algorithm | Core idea | Typical protocols |
| --- | --- | --- |
| Distance Vector | Each router only knows distances to its neighbors, exchanges full routing tables with neighbors; iterates using the Bellman-Ford idea | RIP |
| Link State | Each router floods the link states between itself and its neighbors to all routers in the area; every router obtains the same topology graph, then uses Dijkstra to compute shortest paths | OSPF, IS-IS |
| Path Vector | Exchanges prefixes and the AS paths traversed between ASes; selects routes by policy | BGP |

![PROTOCOL_MAP](../figures/ch05-routing-protocols.svg)

## 2. RIP Routing Information Protocol

- RIP is an Interior Gateway Protocol (IGP).
- Based on distance vector, using "hop count" as the routing metric, selecting the route with the shortest distance.
- The distance from a router to a directly connected network = 1.
- Each router passed through adds 1 to the distance.
- A path contains at most 15 routers, and the maximum distance is 15; distance 16 means unreachable.
- RIP exchanges information only with adjacent routers; what is exchanged is the complete routing table currently known to the router, by default every 30 seconds; triggered updates occur when topology changes.
- RIP is an application-layer protocol, but does the job of the network layer; it uses UDP for transport, port 520.
- RIP convergence: the process by which all routers obtain correct routing information after the network topology changes.

### RIP Update Rules

After receiving a routing table from neighbor X:

1. Change the "next hop" of all route entries in the message to X, and add 1 to all "distances".
2. Compare item by item with the local routing table:
   - The local table does not have this destination network: add it.
   - The local table has it, and the next hop is X: replace the old route with the new route.
   - The local table has it, but the next hop is not X, and the new distance is smaller: replace.
   - Otherwise: leave it unchanged.
3. If no update message from a neighbor is received for 180 consecutive seconds, mark the neighbor as unreachable and set the distance to 16.

![RIP_FLOW](../figures/ch05-rip-update.svg)

### RIP's Slow Convergence Problem

- Characteristic of distance vector algorithms: good news propagates fast, bad news propagates slowly.
- When a network failure occurs, bad news takes a long time to spread to all routers, and routing loops may occur during this period.
- Common mitigations:
  - Split Horizon: do not send a route learned from a neighbor back to that same neighbor.
  - Poison Reverse: set the distance of a route learned from a neighbor to 16 and send it back to that neighbor, explicitly telling it "do not go through my path".

### RIPv2

- RIPv1 does not support VLSM and CIDR; RIPv2 adds support for variable-length subnet masks and CIDR, and also supports simple authentication and multicast.
- One RIPv2 message contains at most 25 route entries, with a maximum length of 4 + 20×25 = 504 bytes.

## 3. OSPF Open Shortest Path First

- OSPF is an Interior Gateway Protocol (IGP).
- Uses the link-state algorithm and Dijkstra's shortest path algorithm SPF.
- Link state: which routers this router is adjacent to, and the metrics of these links.
- Each router floods its link state to all routers in the area; all routers eventually build a consistent link-state database (LSD), i.e., the network-wide topology graph, and then each computes its own shortest path tree.
- OSPF is a network-layer protocol, encapsulated directly in IP datagrams; the protocol field value in the IP header is 89.
- OSPF uses reliable flooding; updates must be acknowledged; link states carry a 32-bit sequence number, with larger sequence numbers being newer; link states are refreshed every 30 minutes.
- Advantages: fast convergence; supports VLSM and CIDR; supports multiple metrics; supports load balancing over multiple equal-cost paths; supports authentication; suitable for large autonomous systems.

### OSPF Areas

- OSPF further divides an autonomous system into multiple areas, limiting the propagation of link-state information to within an area.
- Area 0.0.0.0 is the Backbone Area.
- Non-backbone areas cannot exchange routing information directly; they must go through the backbone area.
- Area identifiers are 32 bits, expressed in dotted decimal notation, and are only locally significant within the autonomous system.
- Router roles:
  - Internal Router IR: all interfaces are in the same area.
  - Area Border Router ABR: connects multiple areas, responsible for inter-area route summarization.
  - Backbone Router BR: has an interface connected to the backbone area.
  - Autonomous System Boundary Router ASBR: connects the local AS to other ASes.

![OSPF_AREAS](../figures/ch05-ospf-areas.svg)

### OSPF's Five Message Types

| Message | Role |
| --- | --- |
| Hello | Discover neighbors and establish adjacency; by default every 10 seconds; if 4 consecutive periods pass without receiving one, the neighbor is considered unreachable |
| DDP (Database Description) | Exchange link-state database summaries to synchronize the database |
| LSR (Link State Request) | Request missing link states from neighbors |
| LSU (Link State Update) | Send link-state updates, using reliable flooding |
| LSAck (Link State Acknowledgment) | Acknowledge receipt of an LSU |

- In broadcast LANs, a Designated Router DR and Backup Designated Router BDR are elected; the DR represents the network segment in sending link states, reducing broadcast volume.
- OSPF does not have RIP's "bad news propagates slowly" problem; convergence is fast.

## 4. BGP Border Gateway Protocol

- BGP is an Exterior Gateway Protocol (EGP), used between autonomous systems.
- BGP's goal is to find a relatively good route that can reach the destination network, not to find the absolutely best route.
- Routing metrics differ across ASes, and policies (political, security, economic, etc.) must also be considered between ASes, so BGP focuses more on reachability and policy.
- BGP-4 uses a path vector routing protocol.
- BGP is an application-layer protocol, based on TCP, port 179.
- A router connecting two ASes is called a border router; a border router that exchanges routing information with other ASes is called a BGP speaker.

### eBGP and iBGP

- eBGP: a TCP connection established between BGP speakers of different ASes, exchanging routes between ASes.
- iBGP: a TCP connection established within the same AS, propagating external routes inside the AS.
- Route advertisement rules: a prefix learned from eBGP can be advertised to iBGP peers in the local AS; a prefix learned from iBGP cannot be advertised to another iBGP peer in the local AS.
- An AS usually runs both an IGP (such as OSPF or RIP) and iBGP; eBGP runs between ASes.

### BGP Routes and AS-PATH

- BGP route = [prefix, BGP attributes] = [prefix, AS-PATH, NEXT-HOP].
- Prefix: the destination subnet, expressed in CIDR.
- AS-PATH: the list of AS numbers to traverse to reach that prefix; note it is AS numbers, not router numbers.
- NEXT-HOP: the next-hop address to use when going to the destination network.
- Loop prevention: the same AS number is not allowed to appear twice in AS-PATH. When an AS receives a route that already contains its own AS number, it discards it directly.

![BGP_ASPATH](../figures/ch05-bgp-as-path.svg)

### BGP Route Selection Order (Course Slides Version)

When there are multiple BGP routes for the same destination prefix, select in the following order:

1. Highest Local Preference value. Default value 100; larger is preferred; valid only within the AS.
2. Fewest AS hops, i.e., shortest AS-PATH.
3. Hot Potato routing: choose the route with the smallest intra-AS cost to the egress gateway, so packets leave the local AS as soon as possible.
4. Route with the smallest BGP ID.

Additional note: MED (Multi-Exit Discriminator) is used by a neighboring AS to tell the outside "which entry point is better to come in through"; it is compared before Hot Potato, provided that the routes being compared come from the same neighboring AS.

### BGP's Four Message Types

| Message | Role |
| --- | --- |
| OPEN | Establish a relationship with an adjacent BGP speaker and negotiate parameters |
| UPDATE | Advertise routes or withdraw routes |
| NOTIFICATION | Report errors and close the BGP connection |
| KEEPALIVE | Periodically confirm that the peer is still reachable |

- BGP messages have a 19-byte common header: marker, length, type.
- After a BGP speaker establishes a TCP connection, it uses OPEN to negotiate the peering relationship; after receiving a KEEPALIVE confirmation, it uses UPDATE to exchange routes.
- Initially, complete routing information is exchanged; afterwards, incremental updates are used.

## 5. Comparison of the Three Routing Protocols

| Item | RIP | OSPF | BGP |
| --- | --- | --- | --- |
| Type | IGP | IGP | EGP |
| Routing algorithm | Distance vector | Link state | Path vector |
| Main metric | Hop count | Link cost (default reference bandwidth / interface bandwidth) | Policy, AS-PATH, local preference, etc. |
| Exchange peers | Adjacent routers | All routers in the area | BGP speakers between ASes |
| Exchanged content | Complete routing table | Link state | Prefix + BGP attributes |
| Update method | Periodic update every 30 seconds by default, plus triggered updates | Flooding when link state changes, reliable flooding | Incremental UPDATE, reliability guaranteed by TCP |
| Encapsulation | UDP 520 | Encapsulated directly in IP, protocol number 89 | TCP 179 |
| Scope | Small networks, max 15 hops | Large ASes, supports area division | Between ASes |
| Convergence | Relatively slow, possible slow convergence | Fast | Policy-dependent, huge routing tables |
| Loop prevention | Max hop count 16 means unreachable | Link-state database and SPF | No repeated AS in AS-PATH |

## 6. High-Frequency Traps in Concept Questions

1. RIP's "distance" is hop count; the distance to a directly connected network is 1, the maximum is 15, and 16 means unreachable, not 16 hops.
2. RIP is distance vector, OSPF is link state, BGP is path vector.
3. RIP uses UDP 520, OSPF is encapsulated directly in IP (protocol number 89), BGP uses TCP 179.
4. RIP and BGP are application-layer protocols; OSPF and ICMP are network-layer protocols. When judging "application-layer protocol", do not look only at whether it does routing work.
5. OSPF uses Hello messages to discover neighbors and keep alive; BGP uses KEEPALIVE to keep alive; RIP has no Hello, and relies on periodic routing table exchange.
6. OSPF area 0 is the backbone area; non-backbone areas must communicate through the backbone area.
7. OSPF area division is mainly to reduce flooding traffic, not simply to reduce routing table size or increase security.
8. BGP's AS-PATH records AS numbers, not routers; AS-PATH does not allow repeated AS numbers, which is used for loop prevention.
9. BGP route selection does not find the absolutely shortest path; it first looks at local preference, then AS hops, then Hot Potato, and finally BGP ID.
10. BGP uses TCP 179; BGP's four message types: OPEN, UPDATE, NOTIFICATION, KEEPALIVE.
11. The routing table is generated by routing protocols, and the forwarding table is generated from the routing table; the forwarding table is better suited for fast lookup.
12. Static routing is simple with low overhead, but cannot adapt to topology changes in time; dynamic routing can adapt to changes, but consumes resources.
13. The default route is 0.0.0.0/0; the default route is used when the routing table has no more specific match.
14. An autonomous system AS uses a single routing policy; IGP is within an AS, EGP is between ASes.
15. RIP's slow convergence problem is mitigated by split horizon and poison reverse; OSPF does not have the "bad news propagates slowly" problem.

## 7. Division of Work Between Concept and Calculation Questions

- Concept questions (Test 5): Q1, Q3, Q4, Q5, Q6, Q7, Q14, Q15, Q16, Q18, Q21, Q22, Q23, Q25.
- Calculation questions (Test 5): Q17, Q19, Q20, Q24; Q10–Q13 are review questions on Chapter 4 subnetting.
- Concept questions (Homework Chapter 5): characteristics of RIP, characteristics of OSPF, characteristics of BGP, comparison of the three protocols.
- Calculation questions (Homework Chapter 5): Textbook Chapter 5 problem 8 (RIP routing table update), problem 9 (RIP vs. OSPF route selection comparison).
