# Chapter 5 Routing Protocols · Calculations

> Start from zero: rules first, then worked examples. Every problem includes the full question text.
> For the concepts, see [chapter-05-routing-protocols-concepts.md](chapter-05-routing-protocols-concepts.md).

## 0. Map of Calculation Questions in This Chapter

| Question type | Core method | Corresponding problems |
| --- | --- | --- |
| RIP routing table update | Add 1 to all distances, change next hop to the neighbor, then compare item by item | Homework Chapter 5 problem 8, Test 5 Q20 |
| RIP distance judgment | Directly connected network 1, add 1 per router passed, 16 means unreachable | Test 5 Q17, Q19 |
| OSPF cost and route selection | Cost = reference bandwidth ÷ interface bandwidth; Dijkstra computes total cost | Homework Chapter 5 problem 9 |
| CIDR route aggregation | Find the common prefix of multiple address blocks | Test 5 Q24 |
| TTL and ICMP | TTL decrements to 0, packet discarded and time exceeded reported | Test 5 Q25 |

## 1. RIP Routing Table Update: General Rules

### 1.1 After Receiving Neighbor X's Routing Table

First do two "preprocessing" steps:

1. Add 1 to the distance of all route entries.
2. Change the next hop of all route entries to neighbor X.

Then compare item by item with the local routing table:

| Local situation | Action |
| --- | --- |
| The local table does not have this destination network | Add it |
| The local table has it, and the next hop is also X | Replace the old route with the new route (trust the neighbor's latest message) |
| The local table has it, the next hop is not X, and the new distance is smaller | Replace the old route with the new route (found a better path) |
| Otherwise | Leave unchanged |

Why replace even when the distance becomes larger if "the next hop is also X": because this route was originally learned from X, and X is now telling you that its distance to the destination network has changed; the old value may be stale. The same neighbor has the most authority on paths going through it.

### 1.2 Homework Chapter 5 Problem 8

**Full question**: A network uses the RIP routing protocol. Assume router A in the network has the following entries in its routing table:

| Destination network | Distance | Next hop |
| --- | ---: | --- |
| N1 | 4 | B |
| N2 | 2 | C |
| N3 | 2 | C |
| N4 | 5 | G |

Now router A receives the following routing information from neighbor router C:

| Destination network | Distance | Next hop |
| --- | ---: | --- |
| N1 | 2 | B |
| N2 | 1 | F |
| N3 | 3 | G |

Find router A's routing table after the update.

**Solution**:

Step 1: add 1 to all three entries sent by C, and change the next hop to C:

| Destination network | Distance after +1 | New next hop |
| --- | ---: | --- |
| N1 | 3 | C |
| N2 | 2 | C |
| N3 | 4 | C |

Step 2: compare item by item:

- **N1**: Local is `N1 distance 4, next hop B`. New route `N1 distance 3, next hop C`. Next hops differ, new distance 3 < 4, so replace with `N1 3 C`.
- **N2**: Local is `N2 distance 2, next hop C`. New route `N2 distance 2, next hop C`. Next hops are the same, so by the rule replace with the new route; the value does not change, still `N2 2 C`.
- **N3**: Local is `N3 distance 2, next hop C`. New route `N3 distance 4, next hop C`. Next hops are the same, so trust C's latest message and replace with `N3 4 C`. Even though the distance changed from 2 to 4, the old value is stale.
- **N4**: C's message has no N4, so keep `N4 5 G`.

**Final routing table**:

| Destination network | Distance | Next hop | Reason for change |
| --- | ---: | --- | --- |
| N1 | 3 | C | Shorter via C: 3 < 4 |
| N2 | 2 | C | Same next hop, replaced by latest message, value unchanged |
| N3 | 4 | C | Same next hop, C says its distance is now 3, so A via C is 4 |
| N4 | 5 | G | No update received about N4 |

### 1.3 Test 5 Q17

**Full question**: An autonomous system uses RIP. If router R1 in this autonomous system receives the distance vector from its neighbor router R2, and the distance vector contains the information `<Net1, 16>`, then the conclusion that can be drawn is ( ).
A. R2 can reach Net1 via R1, with 17 hops
B. R2 can reach Net1, with 16 hops
C. R1 can reach Net1 via R2, with 17 hops
D. R1 cannot reach Net1 via R2

**Solution**: In RIP, distance 16 means unreachable, not reachable in 16 hops. R2 saying its distance to Net1 is 16 is equivalent to "I cannot reach Net1". Therefore R1 cannot reach Net1 via R2.

Answer: D.

### 1.4 Test 5 Q19

**Full question**: In RIP, suppose router X and router K are two adjacent routers. X tells K "my distance to destination network Y is N". Then K, upon receiving this information, knows that "if the next router to network Y is chosen as X, then my distance to network Y is ( )". (Assume N is less than 15)
A. N　B. N−1　C. 1　D. N+1

**Solution**: K to X is 1 hop, X to Y is N hops, so K via X to Y is N+1 hops.

Answer: D.

## 2. Test 5 Q20: RIP Routing Table Update

**Full question**: All routers in a network run the RIP protocol. Router R1's current routing table is as follows:

| Destination network | Distance (hops) | Next-hop router |
| --- | ---: | --- |
| NetA | 3 | R2 |
| NetB | 2 | R3 |
| NetC | 5 | R2 |

Now R1 receives a routing update message from adjacent router R2, with the following content:

| Destination network | Distance (hops) |
| --- | ---: |
| NetA | 1 |
| NetB | 4 |
| NetD | 2 |

Assume no failure has occurred in the network at this time. According to the RIP protocol, in router R1's routing table after the update, the distance and next hop to reach NetB are respectively ( ).
A. 2, R3　B. 4, R2　C. 5, R2　D. 3, R3

**Solution**:

Step 1: add 1 to each entry sent by R2, and change all next hops to R2:

| Destination network | Distance after +1 | Next hop |
| --- | ---: | --- |
| NetA | 2 | R2 |
| NetB | 5 | R2 |
| NetD | 3 | R2 |

Step 2: compare item by item:

- **NetA**: Local `3, next hop R2`; new `2, next hop R2`. Next hops are the same, replace with `2, R2`.
- **NetB**: Local `2, next hop R3`; new `5, next hop R2`. Next hops differ, and the new distance 5 is not smaller than the old distance 2, so leave unchanged and keep `2, R3`.
- **NetD**: Not present locally, add `3, R2`.
- **NetC**: Not in the update message, keep `5, R2`.

The question only asks about NetB: distance 2, next hop R3.

Answer: A.

Common mistake: do not change NetB directly to `5, R2`. Replacement happens only if "the next hop was already R2" or "the new distance is smaller"; neither condition holds here.

## 3. OSPF Cost and Dijkstra

### 3.1 OSPF Cost Formula

Course slides default:

`cost = reference bandwidth ÷ interface bandwidth`

The default reference bandwidth is 100 Mb/s.

| Link type | Bandwidth | OSPF cost |
| --- | ---: | ---: |
| TR (Token Ring) | 16 Mb/s | 100 ÷ 16 ≈ 6.25 (often taken as 6 in implementations) |
| Eth (Ethernet) | 10 Mb/s | 100 ÷ 10 = 10 |
| FE (Fast Ethernet) | 100 Mb/s | 100 ÷ 100 = 1 |
| T1 | 1.544 Mb/s | 100 ÷ 1.544 ≈ 64.77 (often taken as 64 in implementations) |

Exact ratios are used below; if truncated to integers, the path conclusion is unchanged.

### 3.2 Homework Chapter 5 Problem 9

**Full question**: For a network as shown in Figure 5-36, from R6 to R2, which path does the RIP protocol tend to choose? Which path does the OSPF protocol tend to choose? (TR is Token Ring, bandwidth 16 Mb/s; Eth is Ethernet, bandwidth 10 Mb/s; FE is Fast Ethernet, bandwidth 100 Mb/s; T1 is a primary rate group, bandwidth 1.544 Mb/s. OSPF default calculation method: cost = reference bandwidth / interface bandwidth, reference bandwidth default 100 Mb/s.)

![Chapter 5 Problem 9: Figure 5-36 network topology](../figures/ch05-q9-topology.svg)

#### First, Compute RIP

RIP only looks at hop count. The main paths from R6 to R2:

| Path | Hops |
| --- | ---: |
| R6 → R5 → R2 | 2 |
| R6 → R4 → R1 → R2 | 3 |
| R6 → R8 → R3 → R5 → R2 | 4 |
| R6 → R8 → R7 → R4 → R1 → R2 | 5 |

The fewest hops is `R6 → R5 → R2`, so RIP tends to choose this one.

#### Then Compute OSPF

First compute the cost of each edge using the cost formula:

- FE edge: cost 1
- Eth edge: cost 10
- TR edge: cost about 6.25
- T1 edge: cost about 64.77

Run Dijkstra starting from R6, recording nodes whose shortest distance has been finalized:

| Selected node | Distance to R6 | What was updated |
| --- | ---: | --- |
| R6 | 0 | R8=1, R4=10, R5=64.77 |
| R8 | 1 | R3=2, R7=11 |
| R3 | 2 | R5=3 (smaller than the original 64.77) |
| R5 | 3 | R2=13 |
| R4 | 10 | R1=16.25; R7 via R4 is 20, not better than 11 |
| R7 | 11 | No better update |
| R2 | 13 | Reached the target |

So the shortest path is:

`R6 → R8 → R3 → R5 → R2`

Total cost = 1 + 1 + 1 + 10 = 13.

Compare with other paths:

- R6 → R4 → R1 → R2: 10 + 6.25 + 6.25 = 22.5
- R6 → R5 → R2: 64.77 + 10 = 74.77

13 is the smallest, so OSPF tends to choose `R6 → R8 → R3 → R5 → R2`.

**Answer**: RIP chooses `R6→R5→R2`; OSPF chooses `R6→R8→R3→R5→R2`.

The core of this problem: RIP only looks at hop count, so it chooses the 2-hop T1 path; OSPF looks at total cost, and T1 is too slow—the detour FE path has two more hops, but its total cost is smaller.

## 4. Test 5 Q24: CIDR Route Aggregation

**Full question**: Aggregate the following 4 /24 address blocks as much as possible. The aggregated address block is ( ).
212.56.132.0/24
212.56.133.0/24
212.56.134.0/24
212.56.135.0/24
A. 212.56.132.0/22
B. 212.56.132.0/23
C. 212.56.130.0/24
D. 212.56.134.0/23

**Solution**:

Look at the binary of the third octet:

```text
132 = 10000100
133 = 10000101
134 = 10000110
135 = 10000111
```

The first 6 bits are all `100001`; only the last 2 bits differ. The first two octets are fixed at 16 bits; adding the 6 identical bits of the third octet, the common prefix length = 16 + 6 = 22.

The four /24s merge into one /22 address block: `212.56.132.0/22`.

Verification: a /22 block has a size of 4 /24s, which exactly covers 132–135.

Answer: A.

You can also use a shortcut: 4 = 2² /24 blocks, so the prefix is shortened by 2 bits: 24 − 2 = /22; the starting address takes the smallest, 212.56.132.0.

## 5. Test 5 Q25: TTL Reaches 1

**Full question**: If a router receives an IP datagram with a TTL value of 1, the router's action is ( ).
A. Forward the IP datagram
B. Only discard the IP datagram
C. Discard the IP datagram and send the source host an ICMP error report message of type destination unreachable
D. Discard the IP datagram and send the source host an ICMP error report message of type time exceeded

**Solution**: The router decrements TTL by 1 before forwarding. TTL goes from 1 to 0; the datagram cannot continue to be forwarded, so it must be discarded, and an ICMP time exceeded message is sent to the source host. traceroute uses this mechanism.

Answer: D.

## 6. Formula Quick Reference and Common Mistakes

| Scenario | Method |
| --- | --- |
| RIP distance | Directly connected network distance 1; add 1 per router passed; max 15, 16 means unreachable |
| RIP update | Add 1 to all entries from the neighbor first, change next hop to the neighbor, then compare by the 4 rules |
| RIP same next hop | Replace the old value with the new message even if the distance becomes larger |
| RIP different next hop | Replace only if the new distance is smaller |
| OSPF cost | Reference bandwidth ÷ interface bandwidth; default reference bandwidth 100 Mb/s |
| OSPF route selection | Use Dijkstra to compute total cost; smallest cost wins, hop count ignored |
| OSPF high bandwidth | Higher bandwidth, smaller cost, more willing to use |
| CIDR aggregation | Find the common prefix; 4 /24s can combine into /22 at most |
| TTL reaches 0 | Discard and send ICMP time exceeded |

Common mistakes:

- RIP distance 16 means unreachable, not reachable in 16 hops.
- After receiving a neighbor update in RIP, add 1 first; do not compare the original distance directly.
- For a route from the same neighbor, replace if the next hop is the same, even if the distance becomes larger.
- For a route from a different neighbor, replace only if the new distance is smaller.
- Smaller OSPF cost is better, because cost = reference bandwidth ÷ bandwidth.
- OSPF does not select routes by hop count; it may choose a path with more hops.
- CIDR aggregation must look at the binary common prefix first; do not simply take the first address and add a prefix.
- TTL decrementing to 0 is "time exceeded", not "destination unreachable".

## 7. Quick Answers

| Problem | Answer |
| --- | --- |
| Homework Chapter 5 problem 8 | N1 3 C; N2 2 C; N3 4 C; N4 5 G |
| Test 5 Q17 | D |
| Test 5 Q19 | D |
| Test 5 Q20 | A, NetB is 2, R3 |
| Homework Chapter 5 problem 9 | RIP: R6→R5→R2; OSPF: R6→R8→R3→R5→R2 |
| Test 5 Q24 | A, 212.56.132.0/22 |
| Test 5 Q25 | D, time exceeded |
