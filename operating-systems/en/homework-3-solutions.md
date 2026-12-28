# Operating System Homework 3

## Problem 1: Double Buffering for 4 Data Blocks

### Problem Review
Double buffering, each buffer holds one data block. Disk -> buffer takes 60us (call it T), buffer -> user data area takes 15us (call it M), and the process takes 40us to process one data block (call it C). Process 4 data blocks; give the processing timeline and find the average processing time per data block.

### Background
- Three I/O stages: the input device reads a data block into the buffer (T, disk working); the buffer data is copied to the user work area (M); the process computes on the data in the user work area (C).
- In a **double buffering** system there are two buffers A and B. The disk can fill the next data block into an empty buffer while the previous block is doing M and C, so input can overlap with the other stages.
- Three resource constraints: (1) the disk is a serial device and can transfer to only one buffer at any instant; (2) a buffer cannot be used by the other side while it is "being written" or "being read out by M"; (3) the user data area is used serially, so M must wait for the previous block's C to finish before starting.
- Steady-state time per block: single buffering is max(T, C) + M; double buffering is **max(C+M, T)** (double buffering even covers M under the disk input).

### Approach
T = 60 > C + M = 55, so the bottleneck is disk input: the disk can fill A and B alternately almost without interruption. Lay out the timeline block by block under the three constraints.

### Detailed Steps
Trace block by block under the constraints (unit: us):

| Data block | Buffer used | Disk -> buffer (T) | Buffer -> user area (M) | Process (C) |
|---|---|---|---|---|
| 1 | A | 0 ~ 60 | 60 ~ 75 | 75 ~ 115 |
| 2 | B | 60 ~ 120 | 120 ~ 135 | 135 ~ 175 |
| 3 | A | 120 ~ 180 | 180 ~ 195 | 195 ~ 235 |
| 4 | B | 180 ~ 240 | 240 ~ 255 | 255 ~ 295 |

Key points:
- While block 2 is being input into buffer B (60~120), block 1 is doing M (60~75) and C (75~115), fully in parallel.
- M2 must wait for two things: buffer B filled (120) and the user area free (C1 ends at 115) -- take the larger, 120.
- After that both M and C finish before the next disk transfer ends; the disk is the bottleneck, and M_{i+1} is always held up by the end time of T_{i+1} (180, 240).

### Final Answer
- Total time = 295us.
- **Average processing time per data block = 295 / 4 = 73.75us.**
- Check: the first block's exclusive startup needs T+M+C = 115us; each later block finishes only max(T, M+C) = 60us after the previous one, and 115 + 3x60 = 295us, consistent.

### Common Pitfalls
1. Treating the disk as able to transfer to two buffers simultaneously -- the disk has only one head, so T must be serial.
2. Letting M2 start before T2 ends, or before C1 ends -- violates the buffer or user-area mutual exclusion respectively.
3. Only memorizing the formula max(C+M, T) = 60 and forgetting the first block has nothing to overlap with, writing 4x60 = 240us and missing the first block's full 115us.

---

## Problem 2: Single Buffering for 4 Data Blocks

### Problem Review
Same conditions as Problem 1, but with only one buffer. Find the time to process 4 data blocks and the average processing time.

### Background
- **Single buffering**: only one buffer; writing (T) and reading out (M) cannot happen at the same time.
- But C uses the user work area and does not occupy the buffer, so "the next block's T" can run in parallel with "the previous block's C" -- the only overlap that makes single buffering faster than pure serial execution.
- In steady state, the (i+1)-th block's T_{i+1} must wait for M_i to finish (buffer becomes empty), so each block takes max(T, C) + M.

### Approach
The three steps disk -> buffer -> user area can only use the single buffer alternately; the disk can fill the next block immediately after M ends. Lay out the timeline block by block.

### Detailed Steps
(Unit: us)

| Data block | Disk -> buffer (T) | Buffer -> user area (M) | Process (C) |
|---|---|---|---|
| 1 | 0 ~ 60 | 60 ~ 75 | 75 ~ 115 |
| 2 | 75 ~ 135 | 135 ~ 150 | 150 ~ 190 |
| 3 | 150 ~ 210 | 210 ~ 225 | 225 ~ 265 |
| 4 | 225 ~ 285 | 285 ~ 300 | 300 ~ 340 |

Key points:
- M1 ends at 75 and the buffer becomes free; the disk immediately starts T2 (75~135), while C1 (75~115) runs in parallel in the user area.
- T=60 > C=40, so the disk is still the bottleneck; from block 2 on, each block takes 60 + 15 = 75us.
- Total time = 115 + 3x75 = 340us.

### Final Answer
- Total time = 340us.
- **Average processing time per data block = 340 / 4 = 85us.**

### Common Pitfalls
1. Thinking T2 can run in parallel with M1 -- single buffering has only one buffer; write and read are mutually exclusive, so T2 must wait for M1 to end (75us).
2. Writing the steady-state formula value 75us/block -- the question asks for the "average over 4 data blocks"; the first block cannot overlap, so use 340/4.
3. Mixing up the answers with Problem 1: double buffering 73.75us, single buffering 85us; double buffering is faster.

---

## Problem 3: Disk Rotation and Optimized Record Layout

### Problem Review
Disk rotation speed 20ms/revolution, 10 sectors per track, 10 logical records A~J stored sequentially in sectors 1~10 of the same track. Process sequentially; after reading each record, spend 1ms processing, then read the next record sequentially. Locating the first record takes 1/2 revolution (10ms). Find: (1) total time to process all 10 records with sequential layout; (2) the record layout with minimum total time and that total time.

### Background
- 20ms per revolution, 10 sectors per track -> **reading one record (one sector) takes 2ms**; the time between adjacent sectors reaching the head is also 2ms.
- The disk rotates at constant speed: while the head processes data (1ms), the surface keeps turning, so by the time processing ends the next record's sector is often already "missed" and a full extra revolution (20ms) is needed to read it.
- "Reading" must completely span the 2ms interval during which that sector passes the head; if processing ends when the head is already in the middle of the sector, this pass is void and the next revolution must be waited for.
- Optimized layout idea: arrange the sectors of records so that when "read + process" ends, the next record's sector has just reached (or quickly reaches) the head. Read 2ms + process 1ms = 3ms cycle, while the sector interval is a multiple of 2ms, so spacing adjacent records 2 sectors apart (4ms) wastes only 1ms.

![HW3 Q3 Sequential vs optimized sector layout](../figures/hw3-q3-disk-layout.svg)

### Approach
(1) Trace the timeline sector by sector and find the pattern (each record is 22ms later than the previous). (2) Enumerate/construct a placement order: prefer letting each record reach the head "within 1ms after the previous record's processing ends", i.e., leave one sector gap.

### Detailed Steps

**(1) Sequential layout (A in sector 1, B in sector 2, ..., J in sector 10)**

Locating takes half a revolution, 10ms; at t=10 the head is aligned with sector 1. After that, reading a record takes 2ms and processing 1ms; when processing ends the head has slid into the middle of the next sector, so reading the next record must wait a full extra revolution. Timeline record by record (unit: ms):

| Record (sector) | Read interval | Process interval | Gap from previous read start |
|---|---|---|---|
| A (1) | 10 ~ 12 | 12 ~ 13 | (read immediately after locating) |
| B (2) | 32 ~ 34 | 34 ~ 35 | 22 (missed 12~14, wait a full revolution) |
| C (3) | 54 ~ 56 | 56 ~ 57 | 22 |
| D (4) | 76 ~ 78 | 78 ~ 79 | 22 |
| E (5) | 98 ~ 100 | 100 ~ 101 | 22 |
| F (6) | 120 ~ 122 | 122 ~ 123 | 22 |
| G (7) | 142 ~ 144 | 144 ~ 145 | 22 |
| H (8) | 164 ~ 166 | 166 ~ 167 | 22 |
| I (9) | 186 ~ 188 | 188 ~ 189 | 22 |
| J (10) | 208 ~ 210 | 210 ~ 211 | 22 |

Pattern: from B on, each record = wait 19ms + read 2ms + process 1ms; the gap between adjacent read starts is always 20 + 2 = 22ms.
Total time = 10 (locate) + 2 + 1 + 9x22 = **211ms**.

**(2) Optimized layout**

Reading one record takes 2ms and processing takes 1ms, 3ms total; we want the next record's sector to be "just starting" or "arriving as soon as possible" when processing ends. Store records with one sector gap (use odd sectors first, then continue from even sectors):

**A->sector 1, B->sector 3, C->sector 5, D->sector 7, E->sector 9, F->sector 2, G->sector 4, H->sector 6, I->sector 8, J->sector 10**

| Record (sector) | Read interval | Process interval | Gap from previous |
|---|---|---|---|
| A (1) | 10 ~ 12 | 12 ~ 13 | -- |
| B (3) | 14 ~ 16 | 16 ~ 17 | 4 |
| C (5) | 18 ~ 20 | 20 ~ 21 | 4 |
| D (7) | 22 ~ 24 | 24 ~ 25 | 4 |
| E (9) | 26 ~ 28 | 28 ~ 29 | 4 |
| F (2) | 32 ~ 34 | 34 ~ 35 | 6 (continue from sector 2 after the first revolution) |
| G (4) | 36 ~ 38 | 38 ~ 39 | 4 |
| H (6) | 40 ~ 42 | 42 ~ 43 | 4 |
| I (8) | 44 ~ 46 | 46 ~ 47 | 4 |
| J (10) | 48 ~ 50 | 50 ~ 51 | 4 |

The only imperfection is E->F: processing E ends at 29ms, while sector 10 (28~30) is occupied by J and the head is mid-sector; F can only wait for sector 2 on the second revolution (from 32ms), 2ms extra.
Total time = 10 (locate) + 2 (read A) + 1 (process A) + gap total of 9 records = 38 (8x4 + 6) = **51ms** (verified optimal by exhaustive search).

### Final Answer
- (1) Sequential layout takes **211ms**.
- (2) Optimized layout: A, B, C, D, E, F, G, H, I, J in sectors **1, 3, 5, 7, 9, 2, 4, 6, 8, 10** respectively, taking **51ms**.

### Common Pitfalls
1. Forgetting the disk keeps rotating during processing and computing each record as 2+1=3ms (40ms total) -- that makes part (1) meaningless.
2. Treating a sector "currently passing" when processing ends as readable -- reading must completely span the sector, so a sector already passing can only wait a full revolution.
3. In the optimized layout, putting records in adjacent sectors (1, 2, 3, ...): after 1ms of processing the next sector is already half gone, so a full revolution is still needed.
4. After optimization, forgetting the initial 10ms locating time before B~E.

---

## Problem 4: SSTF and Elevator Scheduling

### Problem Review
200 cylinders (0~199), the arm is at cylinder 143 and has just finished a request at cylinder 125 (i.e., moving toward increasing cylinder numbers). Request queue: 86, 147, 91, 177, 94, 150, 102, 175, 130. Find the response order and head movement distance under SSTF (Shortest Seek Time First) and the elevator scheduling algorithm.

### Background
- **SSTF** (Shortest Seek Time First): at each step choose the request closest to the current head position, ignoring direction. Advantage: short average seek; disadvantage: far requests may be postponed indefinitely (starvation).
- **Elevator scheduling algorithm** (elevator / SCAN idea): the head serves requests along the current direction until no requests remain in that direction, then reverses. "Just finished 125" tells us the current direction is **increasing cylinder number**.
- Movement distance = sum of absolute differences between consecutive response positions.

### Approach
SSTF is locally optimal at each step; the elevator first sweeps requests above 143 (147, 150, 175, 177), then reverses and sweeps the rest (130, 102, 94, 91, 86).

![HW3 Q4 Head movement under SSTF and elevator scheduling](../figures/hw3-q4-disk-schedule.svg)

### Detailed Steps

**SSTF (start 143)**

| Step | Current position | Request chosen | Distance moved |
|---|---|---|---|
| 1 | 143 | 147 | 4 |
| 2 | 147 | 150 | 3 |
| 3 | 150 | 130 | 20 |
| 4 | 130 | 102 | 28 |
| 5 | 102 | 94 | 8 |
| 6 | 94 | 91 | 3 |
| 7 | 91 | 86 | 5 |
| 8 | 86 | 175 | 89 |
| 9 | 175 | 177 | 2 |

Response order: **147, 150, 130, 102, 94, 91, 86, 175, 177**; movement distance = 4+3+20+28+8+3+5+89+2 = **162** (tracks).

**Elevator scheduling (start 143, upward)**

| Step | Current position | Response | Distance moved | Direction |
|---|---|---|---|---|
| 1 | 143 | 147 | 4 | up |
| 2 | 147 | 150 | 3 | up |
| 3 | 150 | 175 | 25 | up |
| 4 | 175 | 177 | 2 | up (no requests above, reverse) |
| 5 | 177 | 130 | 47 | down |
| 6 | 130 | 102 | 28 | down |
| 7 | 102 | 94 | 8 | down |
| 8 | 94 | 91 | 3 | down |
| 9 | 91 | 86 | 5 | down |

Response order: **147, 150, 175, 177, 130, 102, 94, 91, 86**; movement distance = 34 + 91 = **125** (tracks).

### Final Answer
- SSTF: response order 147, 150, 130, 102, 94, 91, 86, 175, 177; distance **162**.
- Elevator: response order 147, 150, 175, 177, 130, 102, 94, 91, 86; distance **125**.

### Common Pitfalls
1. SSTF step 3 starting from 150 mistakenly choosing 175 (distance 25) -- 130 is closer at 20; SSTF must choose the globally nearest, which is exactly why it oscillates and ends up traveling farther.
2. Thinking the elevator must travel to cylinder 199 before reversing (an extreme reading of SCAN). The elevator algorithm is defined as "reverse when no requests remain in that direction"; 177 is the highest request, so it reverses at 177 for a total distance of 125; going all the way to 199 and back would be 56+113 = 169.
3. Ignoring "just finished 125" -- it determines that the elevator's initial direction is upward; reversing the direction changes both the response order and the distance.

---

## Problem 5: Cluster Numbers and Disk Physical Addresses

### Problem Review
Disk with 300 cylinders, 10 tracks per cylinder (i.e., 10 surfaces, head numbers 0~9), 200 sectors per track, 512B per sector, 2 sectors per cluster. Find: (1) disk capacity; (2) when the head is at cylinder 85, the SSTF access order for cluster numbers 100260, 60005, 101660, 110560; (3) the physical address of cluster 100530 and which I/O system program performs the cluster-to-physical-address translation.

### Background
- A cluster is the file-space allocation unit: 200/2 = 100 clusters per track, 10x100 = 1000 clusters per cylinder, 300x1000 = 300000 clusters for the whole disk (cluster numbers start at 0).
- Cluster number conversion: cylinder = cluster div 1000; from the remainder, head = remainder div 100; offset within cylinder = remainder mod 100, corresponding sector numbers = offset x 2 and offset x 2 + 1.
- In disk I/O, the program that translates a logical block number (cluster number) from the file system into a "cylinder/head/sector" physical address is the **disk driver** (device driver), which performs this conversion when scheduling I/O requests.

### Approach
(1) Multiply the geometry directly. (2) Convert the 4 cluster numbers to cylinder numbers, then apply SSTF. (3) Decompose 100530 by division.

### Detailed Steps

**(1) Capacity**

300 cylinders x 10 tracks x 200 sectors x 512B = **307200000B = 300000KB approx. 292.97MB (about 293MB)**.
(If using the rough convention 1MB = 10^6B, write 307.2MB; both are common, but giving the exact value is safest.)

**(2) SSTF access order**

| Cluster number | Cylinder (cluster / 1000) | Distance from head (85) |
|---|---|---|
| 100260 | 100 | 15 |
| 60005 | 60 | 25 |
| 101660 | 101 | 16 |
| 110560 | 110 | 25 |

Starting from 85, choose the nearest at each step: 85->100 (15)->101 (1)->110 (9)->60 (50).
**Access order: 100260 -> 101660 -> 110560 -> 60005**, total head movement 15+1+9+50 = **75 cylinders**.

**(3) Physical address of cluster 100530**

- Cylinder = 100530 div 1000 = **100**, remainder 530;
- Head (track) = 530 div 100 = **5**, remainder 30;
- Offset within cylinder = 30; a cluster occupies 2 sectors -> sector numbers = 30x2 = **60 and 61**.

Physical address: **cylinder 100, head 5 (track), sector 60 (the cluster occupies sectors 60 and 61)**. This conversion is done by the **disk driver (device driver)** in the I/O system.

### Final Answer
- (1) 307200000B approx. 293MB.
- (2) 100260 -> 101660 -> 110560 -> 60005, movement 75 cylinders.
- (3) Cylinder 100, head 5, sector 60 (occupying sectors 60~61); converted by the disk driver.

### Common Pitfalls
1. Computing 200 clusters per track -- each cluster has 2 sectors, so a track has only 100 clusters and a cylinder has 1000 clusters.
2. Forgetting that the remainder must be divided again by the clusters per track to get the head number.
3. Taking the offset 30 of cluster 100530 directly as the sector number -- it must be multiplied by 2 (2 sectors per cluster).
4. Answering "file system" for "cluster number -> physical address" -- the file system only handles cluster numbers; physical conversion belongs to the disk driver.

---

## Problem 6: wait/signal Coordination Between Commander and Soldiers

### Problem Review
A commander repeatedly issues combat orders to two soldiers, but may issue a new order only after receiving **all** soldiers' "acknowledgements" of the previous order. In the program skeleton `semaphore S1=(1), S2=1;`, the commander's loop has two blanks (2)(3), and soldier 1 and soldier 2 each have one blank (4)(5).

### Background
- Here S1 and S2 are **synchronization semaphores**, each recording "the number of acknowledgements from soldier 1 / soldier 2 not yet consumed by the commander": a soldier signals the corresponding semaphore when acknowledging an order; the commander must "collect" each semaphore once before issuing a new order.
- Meaning of the initial value: initial value 1 means "there is currently no order awaiting acknowledgement, the commander can issue the first order directly" -- equivalent to prepaying a "permission" for the first order. If both initial values were 0, the commander would wait for an acknowledgement that never arrives before issuing the first order, causing deadlock.

### Approach
The commander waits on both semaphores before sending; a soldier signals upon receiving the order. The first order must be sendable, so both initial values must be 1; hence (1) = 1 (symmetric with the given S2=1).

### Detailed Steps
Fill-in result:

```c
semaphore S1 = (1) 1, S2 = 1;

process commander:
    while (true) {
        (2) wait(S1);        // wait for soldier 1's acknowledgement of the previous order
        (3) wait(S2);        // wait for soldier 2's acknowledgement of the previous order
        send order to soldier 1;
        send order to soldier 2;
    }

process soldier1:
    while (true) {
        receive commander's order;
        (4) signal(S1);      // acknowledge receipt
    }

process soldier2:
    while (true) {
        receive commander's order;
        (5) signal(S2);      // acknowledge receipt
    }
```

Step-by-step verification: initially S1=S2=1; the commander's first-round waits both pass immediately (sends the 1st order); after both soldiers signal, S1=S2=1 again; the commander's second-round waits consume exactly the two soldiers' acknowledgements of the 1st order... Thus before each (k+1)-th order, S1 and S2 each hold exactly one acknowledgement of the k-th order to consume, fully satisfying "issue a new order only after all soldiers acknowledge".

### Final Answer
- (1) **S1 = 1**; (2) **wait(S1)**; (3) **wait(S2)**; (4) **signal(S1)**; (5) **signal(S2)**.

### Common Pitfalls
1. Filling the initial value with 0 -- the first order can never be sent (waiting on an empty semaphore deadlocks).
2. Using S1 and S2 as mutexes with P/V mixed into the soldier processes -- this problem has no mutual exclusion for shared resources; they are purely acknowledgement counters.
3. The order of the commander's two waits (S1 then S2) can be swapped without affecting correctness; but omitting either loses the "all soldiers acknowledge" constraint.

---

## Problem 7: Job Scheduling and Process Scheduling in a Two-Job System

### Problem Review
A multiprogramming system limited to two jobs, 4 jobs (arrival time, estimated runtime): J1 (10:00, 30min), J2 (10:05, 20min), J3 (10:10, 5min), J4 (10:20, 10min). Job scheduling is FCFS; process scheduling is Shortest Process First (SPF). Find each job's memory-entry time, start-running time, finish time, turnaround time, and weighted turnaround time.

### Background
- "Two-job" = memory holds at most 2 jobs at once; backing jobs are loaded into memory in FCFS order.
- Jobs in memory are chosen for the CPU by **process scheduling** (SPF: pick the shortest runtime); jobs not yet in memory do not compete in SPF.
- Turnaround time = finish time - arrival time; weighted turnaround time = turnaround time / actual runtime.

### Approach
First fill memory in arrival order: J1 and J2 fill the two slots; J3 and J4 wait in the backing queue. Then whenever a job finishes, FCFS loads the head of the backing queue, and SPF picks the shortest in-memory job to run.

### Detailed Steps
Timeline trace:

- 10:00  J1 arrives, enters memory, CPU idle -> starts running immediately (10:00~10:30).
- 10:05  J2 arrives, enters memory (second slot), waits.
- 10:10  J3 arrives, memory full, enters the backing queue.
- 10:20  J4 arrives, backing queue (FCFS order J3, J4).
- 10:30  J1 finishes. One slot freed -> FCFS loads J3. The runnable jobs in memory are J2 (20min) and J3 (5min); SPF picks **J3** to run (10:30~10:35).
- 10:35  J3 finishes. Load J4. Runnable jobs are J2 (20min) and J4 (10min); SPF picks **J4** (10:35~10:45).
- 10:45  J4 finishes. Only J2 remains in memory -> runs (10:45~11:05).

Result table:

| Job | Arrival | Entered memory | Start running | Finish | Turnaround (min) | Weighted turnaround |
|---|---|---|---|---|---|---|
| J1 | 10:00 | 10:00 | 10:00 | 10:30 | 30 | 30/30 = 1.0 |
| J2 | 10:05 | 10:05 | 10:45 | 11:05 | 60 | 60/20 = 3.0 |
| J3 | 10:10 | 10:30 | 10:30 | 10:35 | 25 | 25/5 = 5.0 |
| J4 | 10:20 | 10:35 | 10:35 | 10:45 | 25 | 25/10 = 2.5 |

Average turnaround time = (30+60+25+25)/4 = **35min**; average weighted turnaround time = (1+3+5+2.5)/4 = **2.875**.

### Final Answer
See the table above; average turnaround time 35min, average weighted turnaround time 2.875.

### Common Pitfalls
1. Letting J2 run immediately after J1 finishes -- ignoring that J3 has been loaded by FCFS and is shorter than J2, so SPF lets J3 cut in.
2. Writing "memory-entry time" as "start-running time" -- for J2, J3, J4 these two times differ.
3. Forgetting to divide by runtime for weighted turnaround, or dividing by something other than the estimated runtime.

---

## Problem 8: Dynamic Priority Design

### Problem Review
The scheduling policy picks the process with the smallest priority number. nice is the static priority number specified by the user; in the running state cpuTime increments periodically and waitTime is cleared to 0; in the ready state cpuTime is cleared to 0 and waitTime increments periodically. Questions: (1) Why does using only priority = nice cause starvation? (2) Design a dynamic priority using nice, cpuTime, waitTime that avoids starvation, and explain the role of waitTime.

### Background
- In priority scheduling, "smaller number = higher priority". Once a static priority number is fixed, the system's scheduling preference is permanently fixed.
- Starvation: a low-priority process gets no CPU for a long time. A static scheme has no mechanism to correct over time; waiting longer never changes the selection order.
- Dynamic priority (aging) idea: make "using more CPU" pay a price (priority number grows) and "waiting longer" receive compensation (priority number shrinks); combining the two both penalizes long runs and eliminates starvation.

### Approach
(1) Analyze the failure scenario of priority=nice. (2) Construct a linear combination where cpuTime contributes positively (raises priority number) and waitTime negatively (lowers priority number), and explain its convergence.

### Detailed Steps

**(1) Cause of starvation**

priority = nice is set entirely by the user at creation and never changes afterward. As long as ready processes with smaller nice (higher priority) always exist in the system -- for example, high-priority processes keep arriving, or one high-priority process stays runnable for a long time -- a process with larger nice never gets selected at any scheduling decision. Its waiting time can grow arbitrarily without changing nice, and cpuTime/waitTime changes do not participate in the calculation at all, so it may get no CPU indefinitely: starvation.

**(2) Dynamic priority design**

Take positive constants a > 0, b > 0 (for example a = 1, b = 2), and define:

```
priority = nice + a x cpuTime - b x waitTime
```

Mechanism analysis:
- While a process runs continuously, cpuTime grows and waitTime is cleared to 0, so the priority number keeps increasing -> it is quickly preempted by other processes, preventing one process from monopolizing the CPU for long.
- While a process is ready and waiting, cpuTime is cleared to 0 and waitTime grows, so the priority number keeps decreasing -> the longer it waits, the more likely it is selected.
- Since waitTime can grow without bound, no matter how large the gap in nice, b x waitTime will eventually exceed nice + a x cpuTime, so a low-nice process must become the smallest priority number within finite time and be scheduled -- **starvation is eliminated**.

**Role of waitTime**:
1. Aging/compensation: a negative term growing with waiting time offsets the gap in static nice, guaranteeing every process eventually runs and fundamentally avoiding starvation.
2. Responsiveness: lets long-waiting interactive processes regain high priority, shortening their response time.
3. Fairness tuning: a process that just ran has waitTime cleared to 0 (given by the problem), so it does not immediately grab the CPU again, naturally producing a round-robin tendency.

### Final Answer
- (1) nice is fixed and waiting time does not participate in the calculation; as long as a higher-priority (smaller nice) process is always runnable, a low-priority process may get no CPU indefinitely.
- (2) `priority = nice + a*cpuTime - b*waitTime` (a, b > 0); waitTime guarantees every process is eventually scheduled through the aging mechanism "the longer the wait, the smaller the priority number", eliminating starvation and taking care of long-waiting interactive processes.

### Common Pitfalls
1. Using only cpuTime or only waitTime in the formula -- the former still starves (waiting gets no compensation), the latter makes long-computing processes get interrupted repeatedly without penalizing CPU use.
2. Setting a coefficient to 0 or negative -- a>0 and b>0 are required for the two effects above.
3. Ignoring the given "waitTime is set to 0 in the running state" -- it is part of the formula's consistency (preventing a just-finished process from immediately preempting again).
