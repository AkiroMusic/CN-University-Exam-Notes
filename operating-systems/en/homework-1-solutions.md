# Operating System Homework 1

# Problem 1: Preemptive Priority Scheduling and CPU Utilization

## Problem Review

Three processes A, B, C are in memory and run in the priority order **A -> B -> C** (A highest). The system uses **preemptive scheduling**. Execution profile:

| Process | Segment 1 | Segment 2 | Segment 3 |
|---|---|---|---|
| A | compute 20ms | I/O 30ms | compute 10ms |
| B | compute 40ms | I/O 20ms | compute 10ms |
| C | compute 10ms | I/O 30ms | compute 20ms |

The three processes use the **same device** for I/O. Ignore system overhead. Draw the Gantt chart under multiprogramming and calculate CPU utilization.

## Background

- **Multiprogramming**: multiple processes reside in memory at the same time. When a process gives up the CPU waiting for I/O, the OS immediately hands the CPU to another ready process, overlapping "computation" with "I/O" and improving CPU utilization.
- **Priority scheduling + preemptive**: priority A > B > C. Preemptive means: whenever the CPU is idle (or occupied by a lower-priority process), it is given to the **highest-priority ready process**; when a higher-priority process changes from blocked (e.g., I/O completes) to ready, it **deprives** the running lower-priority process of the CPU.
- **Exclusive use of the I/O device**: all three processes use the same device. Once the device starts serving a process, it cannot be preempted before that I/O completes; I/O requests from other processes can only **queue (FCFS)**. The device and the CPU can work in parallel.
- **CPU utilization** = CPU busy time / total elapsed time (from when the first process enters until all are done).

## Approach

Track events as time advances. At each decision point ask three questions:

1. Who is waiting for the CPU? -> Give it to the highest priority (preemptive, can switch at any time).
2. Who is waiting for the device? -> If the device is busy, queue; if idle, the queue head starts immediately.
3. The CPU and the device each serve one process simultaneously; the two timelines advance in parallel.

## Detailed Steps (Segment-by-Segment Tracking)

**t = 0 ~ 20**: Only A, B, C, all ready. A has the highest priority -> **A computes** (20ms).
**t = 20**: A finishes segment 1 computation and moves to I/O; the device is idle -> **A uses the device immediately** (20~50). The CPU is free; B is first in the ready queue -> **B computes**.
**t = 20 ~ 50**: B is on the CPU (30ms done, 10ms left); A is on the device.
**t = 50**: A's I/O ends and A becomes **ready**. A's priority > B -> **A preempts B** (this is the scoring point for "preemptive"). B has computed 30ms with 10ms left and returns to the ready queue.
**t = 50 ~ 60**: **A does segment 2 computation** (10ms). At t = 60 **A completes (completion time 60ms)**. The CPU goes to B.
**t = 60 ~ 70**: **B finishes the last 10ms of segment 1 computation**. At t = 70 B moves to I/O; the device is idle -> **B uses the device** (70~90). The CPU goes to C.
**t = 70 ~ 80**: **C does segment 1 computation** (10ms). At t = 80 C requests I/O, but **the device is still occupied by B (until 90)** -> C can only queue for the device. At this point A is done, B is on the device, C is waiting for the device -> **CPU idle (80~90)**.
**t = 90**: B's I/O ends and B becomes ready (priority higher than C, but C is waiting for the device, not the CPU) -> **B does segment 2 computation**; meanwhile the device becomes free and C's I/O request is served -> **C uses the device** (90~120).
**t = 90 ~ 100**: B computes 10ms; at t = 100 **B completes (completion time 100ms)**. C is still using the device -> **CPU idle (100~120)**.
**t = 120**: C's I/O ends -> **C does segment 2 computation** (20ms).
**t = 140**: **C completes**. Everything is done; total elapsed time **140ms**.

## Gantt Chart

```
Time/ms   0    20         50   60   70   80    90   100       120       140
        +----+----------+----+----+----+-----+----+---------+---------+
CPU     | A  |    B     | A  | B  | C  | idle| B  |  idle   |    C    |
        +----+----------+----+----+----+-----+----+---------+---------+
                  A done at 60        ^B done at 100      ^C done at 140
                                 (t=50 A preempts B)

Device    0     20              50        70           90              120    140
              +---------------+        +------------+ +---------------+
I/O           |   A's I/O     |        |  B's I/O   | |   C's I/O     |
              |    (30ms)     |        |   (20ms)   | |    (30ms)     |
              +---------------+        +------------+ +---------------+
```

Interval-by-interval table (can be copied directly as a table equivalent to the Gantt chart):

| Time interval /ms | CPU | I/O device | Notes |
|---|---|---|---|
| 0 - 20   | A  | idle | A segment 1 computation |
| 20 - 50  | B  | A    | A does I/O (30); B computes 30ms |
| 50 - 60  | A  | idle | A becomes ready and preempts B; A finishes segment 2 computation -> **A completes** |
| 60 - 70  | B  | idle | B finishes the last 10ms of segment 1 computation |
| 70 - 80  | C  | B    | B does I/O (20); C computes 10ms then requests I/O; device busy, queues |
| 80 - 90  | idle | B  | A done, B on the device, C waiting for the device -> CPU has nothing to do |
| 90 - 100 | B  | C    | B's I/O ends and returns to CPU, C takes the device; B finishes segment 2 computation -> **B completes** |
| 100 - 120 | idle | C | Only C is on the device |
| 120 - 140 | C  | idle | C segment 2 computation 20ms -> **C completes** |

## CPU Utilization Calculation

- Total time: T = 140ms
- CPU busy time: A totals 20+10=30ms, B totals 40+10=50ms, C totals 10+20=30ms
  (segment-by-segment check: 20 + 30 + 10 + 10 + 10 + 10 + 20 = 110ms)
- **CPU utilization = 110 / 140 approx. 78.6%**

## Final Answer

- Gantt chart as above (key points: at t=50 A's I/O ends and **preempts** B; CPU is idle in 80~90 and 100~120).
- **CPU utilization approx. 78.6% (110/140)**

## Common Pitfalls

1. **Missing the preemption**: under non-preemptive scheduling B would run until t=60 and the answer would be completely different. The preemption point is t=50.
2. **Missing device queueing**: when C requests I/O at t=80 the device is occupied by B, so C's I/O can only start at t=90 -- this directly creates the two CPU idle intervals.
3. Counting CPU idle intervals as busy, or forgetting to subtract them from total time.
4. The three computation segments must be accumulated separately (B is 30+10+10=50ms, not computed in one go).

---

# Problem 2: FCFS and HRRF Job Scheduling

## Problem Review

A single-program batch system has three jobs with (submission time, estimated runtime):

| Job | Submission time | Estimated runtime |
|---|---|---|
| J1 | 10:00 | 120 min |
| J2 | 10:10 | 60 min |
| J3 | 10:25 | 25 min |

Schedule with **FCFS** (First-Come First-Served) and **HRRF** (Highest Response Ratio First, also called HRRN). Give each job's start time, completion time, turnaround time, weighted turnaround time, and compute the average turnaround time and average weighted turnaround time.

## Background

- **Single-program batch**: memory holds only one job at a time; jobs run **serially** in the order chosen by the scheduling algorithm. The next job starts only after the previous one finishes.
- **Turnaround time** T = completion time - submission time (total time a job spends in the system).
- **Weighted turnaround time** W = T / actual runtime (dimensionless; reflects "for each 1 minute of actual running, how many minutes were you dragged through"; W >= 1).
- **FCFS**: schedule in submission order. Fair and simple, but turnaround degrades sharply when short jobs sit behind long jobs.
- **HRRF (Highest Response Ratio First)**: at every scheduling decision, compute the response ratio for **all waiting jobs**:
  **R = (waiting time + required service time) / required service time = 1 + waiting time / service time**, and pick the one with the largest R.
  Properties: when waiting times are equal, shorter jobs win (larger R); when service times are equal, the one waiting longer wins. A long job's R grows the longer it waits, so **unlike SJF it does not starve long jobs**. The cost is recomputing R for all waiting jobs at every decision.

## Approach

FCFS is simply submission order. The key to HRRF is to **recompute every waiting job's response ratio at each scheduling decision moment using the current time**, then compare.

## Detailed Steps

### (1) FCFS

- At 10:00 only J1 has arrived -> J1 runs first.

| Job | Submission | Start | Completion | Turnaround T = completion - submission | Weighted W = T/runtime |
|---|---|---|---|---|---|
| J1 | 10:00 | 10:00 | 12:00 | 120 min | 120/120 = **1.00** |
| J2 | 10:10 | 12:00 | 13:00 | 13:00-10:10 = **170 min** | 170/60 approx. **2.83** |
| J3 | 10:25 | 13:00 | 13:25 | 13:25-10:25 = **180 min** | 180/25 = **7.20** |

- **Average turnaround time** = (120 + 170 + 180) / 3 = 470/3 approx. **156.67 min**
- **Average weighted turnaround time** = (1.00 + 2.83 + 7.20) / 3 approx. **3.68**

### (2) HRRF

**Decision 1 (t = 10:00)**: only J1 has arrived -> J1 runs, 10:00 ~ 12:00.

**Decision 2 (t = 12:00, J1 completes)**: J2 has waited 12:00-10:10 = 110 min; J3 has waited 12:00-10:25 = 95 min.

- R2 = (110 + 60) / 60 = 170/60 approx. **2.83**
- R3 = (95 + 25) / 25 = 120/25 = **4.80**

R3 > R2 -> **J3 runs first**: 12:00 ~ 12:25.

**Decision 3 (t = 12:25)**: only J2 remains -> J2 runs: 12:25 ~ 13:25.

| Job | Submission | Start | Completion | Turnaround T | Weighted W |
|---|---|---|---|---|---|
| J1 | 10:00 | 10:00 | 12:00 | 120 min | 1.00 |
| J3 | 10:25 | 12:00 | 12:25 | 120 min | 120/25 = **4.80** |
| J2 | 10:10 | 12:25 | 13:25 | 13:25-10:10 = **195 min** | 195/60 = **3.25** |

- **Average turnaround time** = (120 + 195 + 120) / 3 = 435/3 = **145 min**
- **Average weighted turnaround time** = (1.00 + 4.80 + 3.25) / 3 = 9.05/3 approx. **3.02**

## Comparison of Results

| Algorithm | Average turnaround time | Average weighted turnaround time |
|---|---|---|
| FCFS | approx. 156.67 min | approx. 3.68 |
| **HRRF** | **145 min** | **approx. 3.02** |

HRRF lets the short job J3 cut in, and both metrics are better than FCFS -- exactly the "takes care of short jobs without starving long jobs" property of the response-ratio algorithm.

## Common Pitfalls

1. The waiting time used to compute R in HRRF must be measured up to the **current scheduling moment** (12:00), not the job's final waiting time.
2. Weighted turnaround is a **ratio**, not minutes; J3's W = 7.2 is the main reason FCFS looks bad.
3. "Start running time" means the moment execution begins on the CPU (for single-program batch = the previous job's completion time), not the submission time.

---

# Problem 3: Thread Scheduling: Deriving Arrival Time + Round Robin

## Problem Review

A time-slice-based thread scheduling system where all time slices = 1 time unit; **if the scheduling algorithm allows, each newly arrived thread starts running immediately at its arrival moment**.

(1) Threads A, B, D arrive at the **start** of time units 1, 2, 8 respectively. FCFS schedule:

| Time unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Average turnaround time |
|---|---|---|---|---|---|---|---|---|---|---|---|
| FCFS | A | A | A | B | B | B | C | D | D | D | 3.5 |

Find thread C's arrival time and show the calculation.

(2) Give the schedule of round-robin (RR, time slice = 1) and compute the average turnaround time.

## Background

- **Turnaround time** = completion time - arrival time.
- Time convention: denote "the k-th time unit" as the interval [k-1, k). A thread arriving at the start of unit k has arrival time k-1; if it runs through units k~m consecutively, its completion time is m. All times below use this convention.
- **FCFS**: queue in arrival order; the head occupies the CPU until it finishes (in this problem the threads happen to occupy 3, 3, 1, 3 units respectively).
- **RR (round robin)**: ready queue is FIFO; the head runs for 1 time slice, and if unfinished goes to the tail, then the next head runs; newly arrived threads join the tail. The meaning of "run immediately on arrival" in this problem: **when an arrival and a time-slice-expiry switch happen at the same instant, the newly arrived thread is queued before the switched-out thread** -- so it gets the CPU as soon as it arrives. This matches the problem statement "a newly arrived thread starts running immediately at its arrival moment if the algorithm allows". (Conversely, if the convention puts the switched-out thread in the queue first, the new thread waits a round; see the note at the end of this problem.)

## (1) Deriving C's Arrival Time

**Given** (denoting unit k as [k-1, k)): arrival A=0 (start of unit 1), B=1, D=7 (start of unit 8). From the FCFS table we know each thread's completion time and run length:

| Thread | Units run | Completion time | Arrival time | Turnaround time |
|---|---|---|---|---|
| A | 1~3 (3 units) | 3 | 0 | 3 - 0 = 3 |
| B | 4~6 (3 units) | 6 | 1 | 6 - 1 = 5 |
| C | 7 (1 unit) | 7 | **let it be a** | 7 - a |
| D | 8~10 (3 units) | 10 | 7 | 10 - 7 = 3 |

**Set up the equation**: average turnaround = (3 + 5 + (7-a) + 3) / 4 = (18 - a) / 4 = **3.5**

Solve: 18 - a = 14 -> **a = 4**.

So **C arrives at time 4 (the start of time unit 5)**.

**Check**: T_A=3, T_B=5, T_C=3, T_D=3, average (3+5+3+3)/4 = 14/4 = 3.5 OK.
Also, when C arrives at time 4 the CPU is occupied by B (units 4~6 are B); FCFS does not allow cutting in, so C queues until t=6 and runs unit 7 -- consistent with "run immediately on arrival" (the algorithm **does not allow** it at that moment).

## (2) Round Robin (RR, q = 1)

Arrivals: A=0, B=1, C=4, D=7; service amounts: A=3, B=3, C=1, D=3.
Convention: at the same instant, process arrival events first, then time-slice expiry events (based on the problem's "new thread runs immediately" rule).

**Step-by-step trace** (Q = ready queue, head on the left):

| Time | Event | Ready queue Q | Running on CPU |
|---|---|---|---|
| 0 | A arrives | [A] | A runs unit 1 (A has 2 left) |
| 1 | B arrives; A's time slice expires | [B, A] | **B gets the CPU immediately on arrival**, runs unit 2 (B has 2 left) |
| 2 | B's time slice expires | [A, B] | A runs unit 3 (A has 1 left) |
| 3 | A's time slice expires | [B, A] | B runs unit 4 (B has 1 left) |
| 4 | C arrives; B's time slice expires | [A, C, B] | A runs unit 5, **A completes at t=5** |
| 5 | -- | [C, B] | C runs unit 6, **C completes at t=6** |
| 6 | -- | [B] | B runs unit 7, **B completes at t=7** |
| 7 | D arrives (queue empty, CPU idle -> runs immediately) | [D] | D runs unit 8 (D has 2 left) |
| 8 | D's time slice expires | [D] | D runs unit 9 (D has 1 left) |
| 9 | D's time slice expires | [D] | D runs unit 10, **D completes at t=10** |

**Schedule table** (same format as the FCFS table in the problem):

| Time unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| RR | A | B | A | B | A | C | B | D | D | D |

**Turnaround times** (completion - arrival):

| Thread | Arrival | Completion | Turnaround time |
|---|---|---|---|
| A | 0 | 5 | 5 |
| B | 1 | 7 | 6 |
| C | 4 | 6 | 2 |
| D | 7 | 10 | 3 |

**Average turnaround time = (5 + 6 + 2 + 3) / 4 = 16/4 = 4.0**

> **Note (on convention differences)**: if the course convention is "at the same instant, the thread switched out by the time slice joins the queue first and the newly arrived thread joins after", the schedule is A A B A B C B D D D, with turnarounds A=4, B=6, C=2, D=3, average = 15/4 = **3.75**. Both conventions are common; this document uses "new arrivals join first" because it makes the problem's rule "a newly arrived thread starts running immediately at its arrival moment" actually take effect (B runs immediately in unit 2), which fits the problem better. **In an exam, choose one according to the course convention.**

## Common Pitfalls

1. In (1), do not guess C's arrival time; **set up an equation with average turnaround 3.5 and solve** -- that is why the problem asks for the calculation.
2. In RR, note that at t=4 A is ahead of C in the queue (A joined at t=3), so C cannot jump ahead of A the instant it arrives.
3. Completion time is "the end of the last unit run"; turnaround = completion time - arrival time, do not forget the subtraction.

---

# Problem 4: Deadlock Point and Process-Resource Allocation Graph

## Problem Review

The system has **2 instances** of resource R1 and **1 instance** of resource R2, shared by processes P1 and P2. Both processes use resources in the following order:

> Request R1 -> Request R2 -> Request R1 -> Release R1 -> Release R2 -> Release R1

Describe the **deadlock point** the system may reach during execution, and draw the **process-resource allocation graph** at the deadlock point.

## Background

- **Deadlock**: every process in a set is waiting for an event that can only be caused by another process in the same set (waiting for a resource held by the other), and they can never make progress.
- **Four necessary conditions for deadlock**:
  1. **Mutual exclusion**: a resource can be used by only one process at a time;
  2. **Hold and wait**: a process already holds a resource and makes a new request, **not releasing** what it holds while waiting for the new resource;
  3. **No preemption**: allocated resources cannot be forcibly taken away;
  4. **Circular wait**: a circular wait chain process-resource exists, P1 -> R1 -> P2 -> R2 -> P1.
- **Process-resource allocation graph (RAG)**: circles = processes, boxes = resource classes (dots inside a box = number of instances); **request edge**: process -> resource (drawn when P is requesting a resource class and is blocked); **assignment edge**: resource -> process (an instance has been allocated to P).
- **Deadlock determination**: a **cycle** in the graph does not necessarily mean deadlock (if instances outside the cycle can break it); but if **all instances** of every resource class on the cycle are allocated, the processes in the cycle wait for each other and nobody can release -> deadlock.
- Note the key detail: each process requests R1 **twice** -- first holding one R1, then **while still holding it** requesting a second R1 ("hold and wait").

## Approach

The necessary and sufficient deadlock scenario: **both processes each hold 1 R1, and one of them also holds R2**. Then:
- The process holding R2 requests a second R1 -> no free R1 instance -> blocks;
- The other process requests R2 -> the only R2 instance is held by the other -> blocks.
Both wait for each other and never release -> deadlock.

## Detailed Steps (One Typical Execution Sequence)

| Step | Operation | R1 free | R2 free | P1 holds | P2 holds | Result |
|---|---|---|---|---|---|---|
| (1) | P1 requests R1 | 2->1 | 1 | R1 x1 | -- | Success |
| (2) | P2 requests R1 | 1->0 | 1 | R1 x1 | R1 x1 | Success, **both R1 instances allocated** |
| (3) | P1 requests R2 | 0 | 1->0 | R1 x1 + R2 | R1 x1 | Success, **the only R2 instance allocated** |
| (4) | **P1 requests R1 (2nd time)** | 0 | 0 | -- | -- | **P1 blocks**: no free R1 instance |
| (5) | **P2 requests R2** | 0 | 0 | -- | -- | **P2 blocks**: R2 is held by P1 |

**Deadlock point**: after step (5) executes (P1 is stuck at its 3rd operation, P2 at its 2nd operation), P1 waits for the R1 in P2's hand and P2 waits for the R2 in P1's hand, forming the circular wait **P1 -> R1 -> P2 -> R2 -> P1**; the system can make no further progress.

(The mirror sequence swapping P1 and P2 also holds; if the schedule happens to let one process run through its first 3 steps alone, acquire the 2nd R1, and eventually release everything, the system does not deadlock -- that is why the problem says "the deadlock point the system **may** reach": deadlock depends on the execution order.)

## Process-Resource Allocation Graph at the Deadlock Point

Edges at the deadlock moment:
- Assignment edges: R1 -> P1 (instance 1), R1 -> P2 (instance 2), R2 -> P1 (the only instance)
- Request edges: P1 -> R1 (requesting the 2nd R1, blocked), P2 -> R2 (blocked)

```
+---------------- allocation edge: R1 instance 1 -> P1 ----------------+
|                                                                      v
+----------+  <---- request edge: P1 requests 2nd R1 (blocked) ----  +----------+
| R1 (x2)  |                                                        |    P1    |
+----------+                                                        +----------+
     |                                                                  ^
     | allocation edge: R1 instance 2 -> P2             allocation edge: R2 -> P1
     v                                                                  |
+----------+  request edge: P2 requests R2 (blocked) --------------> +----------+
|    P2    |                                                        | R2 (x1)  |
+----------+                                                        +----------+
```

**Deadlock check**: on the cycle P1 -> R1 -> P2 -> R2 -> P1, both R1 instances are held by P1 and P2, and the only R2 instance is held by P1; no free instance outside the cycle can break it, and all four necessary conditions hold -> this point is a deadlock point.

## Final Answer

- Deadlock point: after P1 completes "request R1, request R2" and P2 completes "request R1", when P1's 3rd step requests the 2nd R1 and P2's 2nd step requests R2 are both blocked -- from then on the system is deadlocked and no process can make progress.
- Process-resource allocation graph as above: 3 assignment edges (R1->P1, R1->P2, R2->P1), 2 request edges (P1->R1, P2->R2), forming a circular wait.

## Common Pitfalls

1. **Ignoring the second R1 request**: treating the sequence as "request R1, request R2, release..." yields no deadlock -- each process actually holds R1 and R2 at the same time before requesting the 2nd R1.
2. A deadlock point requires **both sides blocked**; a graph with only P1 blocked while P2 is still running is not a deadlock point.
3. In the graph, the "request edge" direction is **process -> resource** and the "assignment edge" direction is **resource -> process**; do not reverse them.
4. A cycle is not necessarily deadlock; proving "all instances of the resources on the cycle are allocated" is what makes it rigorous.

---

# Problem 5: Banker's Algorithm

## Problem Review

Current system state: **Available = (1, 1, 2)**

| Process | Maximum | Allocation |
|---|---|---|
| | R1 R2 R3 | R1 R2 R3 |
| P1 | 3 2 2 | 1 0 0 |
| P2 | 6 1 3 | 5 1 1 |
| P3 | 3 1 4 | 2 1 1 |
| P4 | 4 2 2 | 0 0 2 |

(1) Compute the resources each process still needs; (2) Is the system in a safe state? (3) Can P2's request (1,0,1) be granted? (4) On top of (3), can P1's request (1,0,1) be granted? (5) On top of (4), can P3's request (0,0,1) be granted?

## Background

- **Banker's Algorithm (Dijkstra, 1965)**: the classic deadlock-avoidance algorithm. The name comes from a banker lending money: lend only when "even after lending this money, all customers can still receive what they need in turn and finish".
- **Need = Maximum - Allocation** (resources still needed).
- **Safe state**: there exists a process sequence <P...> (**safe sequence**) such that each process's remaining need <= "current Available + resources returned by all processes before it after they finish". Safe state => definitely no deadlock; **unsafe => only "possibly" deadlock, not already deadlocked**.
- **Three steps for a request**:
  1. Request <= Need? (otherwise error: exceeds the declared maximum)
  2. Request <= Available? (otherwise the process waits, insufficient resources)
  3. **Tentative allocation**: Available -= Request; Allocation += Request; Need -= Request, then run the **safety check** -- if safe, grant the allocation; **if unsafe, roll back** and make the process wait.

## (1) Remaining Need = Max - Alloc

| Process | Maximum | Allocation | **Need = Max - Alloc** |
|---|---|---|---|
| P1 | (3, 2, 2) | (1, 0, 0) | **(2, 2, 2)** |
| P2 | (6, 1, 3) | (5, 1, 1) | **(1, 0, 2)** |
| P3 | (3, 1, 4) | (2, 1, 1) | **(1, 0, 3)** |
| P4 | (4, 2, 2) | (0, 0, 2) | **(4, 2, 0)** |

## (2) Is It Safe?

Start with Work = Available = (1,1,2), find a process with Need <= Work one at a time; once found, "let it finish and return all its Allocation":

| Round | Check | Need | Work (before check) | Need <= Work? | Updated Work = Work + Allocation |
|---|---|---|---|---|---|
| 1 | P1 | (2,2,2) | (1,1,2) | No (R1: 2>1) | -- |
| 2 | **P2** | (1,0,2) | (1,1,2) | Yes | (1,1,2)+(5,1,1) = **(6,2,3)** |
| 3 | **P1** | (2,2,2) | (6,2,3) | Yes | (6,2,3)+(1,0,0) = **(7,2,3)** |
| 4 | **P3** | (1,0,3) | (7,2,3) | Yes | (7,2,3)+(2,1,1) = **(9,3,4)** |
| 5 | **P4** | (4,2,0) | (9,3,4) | Yes | (9,3,4)+(0,0,2) = **(9,3,6)** |

A sequence covering all 4 processes is found: **<P2, P1, P3, P4>** (<P2, P3, P1, P4> and others also work).
**Conclusion: the system is in a safe state.**

## (3) P2 Requests Request2 = (1, 0, 1)

**Step 1**: Request2 <= Need2? (1,0,1) <= (1,0,2): 1<=1, 0<=0, 1<=2 OK
**Step 2**: Request2 <= Available? (1,0,1) <= (1,1,2): 1<=1, 0<=1, 1<=2 OK
**Step 3, tentative allocation**:

| Process | Allocation' | Need' |
|---|---|---|
| P2 | (6, 1, **2**) | (0, 0, **1**) |

Available' = (1,1,2) - (1,0,1) = **(0, 1, 1)**

**Safety check** (Work = (0,1,1)):

| Round | Check | Need' | Work | Pass? | Work update |
|---|---|---|---|---|---|
| 1 | P1 | (2,2,2) | (0,1,1) | No (2>0) | -- |
| 2 | **P2** | (0,0,1) | (0,1,1) | Yes | (0,1,1)+(6,1,2) = (6,2,3) |
| 3 | **P1** | (2,2,2) | (6,2,3) | Yes | (7,2,3) |
| 4 | **P3** | (1,0,3) | (7,2,3) | Yes | (8,3,4) |
| 5 | **P4** | (4,2,0) | (8,3,4) | Yes | (8,3,6) |

A safe sequence **<P2, P1, P3, P4>** exists.
**Conclusion: the request can be granted.** After allocation Available = (0,1,1), P2's Alloc = (6,1,2), Need = (0,0,1).

## (4) On Top of (3), P1 Requests Request1 = (1, 0, 1)

Current Available = (0, 1, 1).

**Step 1**: Request1 <= Need1? (1,0,1) <= (2,2,2) OK
**Step 2**: Request1 <= Available? (1,0,1) <= (0,1,1): **R1 request 1 > available 0, not satisfied (fail)**

**Conclusion: cannot be granted** -- the system currently has no free R1, so P1 must block and wait (no tentative allocation is made; the state is unchanged, still the post-(3) state).

## (5) On Top of (4), P3 Requests Request3 = (0, 0, 1)

(4) did not change the state, so start again from Available = (0,1,1).

**Step 1**: Request3 <= Need3? (0,0,1) <= (1,0,3) OK
**Step 2**: Request3 <= Available? (0,0,1) <= (0,1,1): 0<=0, 0<=1, 1<=1 OK
**Step 3, tentative allocation**: P3's Allocation = (2,1,**2**), Need = (1,0,**2**); Available' = (0,1,1) - (0,0,1) = **(0, 1, 0)**

**Safety check** (Work = (0,1,0)):

| Check | Need | Work | Need <= Work? |
|---|---|---|---|
| P1 | (2,2,2) | (0,1,0) | No (R1: 2>0) |
| P2 | (0,0,1) | (0,1,0) | No (R3: 1>0) |
| P3 | (1,0,2) | (0,1,0) | No (R1: 1>0) |
| P4 | (4,2,0) | (0,1,0) | No (R1: 4>0) |

**No process can make progress**, so no safe sequence is found -> this request would put the system into an **unsafe state**.
**Conclusion: cannot be granted** -- the Banker's Algorithm cancels the tentative allocation (restores Available = (0,1,1)) and makes P3 block and wait.

## Summary of Final Answers

1. Need: P1 (2,2,2), P2 (1,0,2), P3 (1,0,3), P4 (4,2,0).
2. **Safe**, with a safe sequence such as <P2, P1, P3, P4>.
3. **Can be granted** (after tentative allocation a safe sequence <P2,P1,P3,P4> still exists).
4. **Cannot be granted**: the requested R1 exceeds the 0 available in current Available (0,1,1); P1 waits.
5. **Cannot be granted**: after tentative allocation Work=(0,1,0) and none of the four processes' Needs can be satisfied; unsafe; P3 waits and the state is rolled back.

## Common Pitfalls

1. (4) and (5) are judged on the system state **after (3)'s allocation takes effect** (Available is already (0,1,1)); do not use the initial values.
2. (5)'s "cannot be granted" is because it is **unsafe** (possible future deadlock), while (4)'s is because **resources are insufficient** -- the two are different in nature and should be stated separately.
3. Unsafe does not mean deadlocked right now; it means the Banker's Algorithm **conservatively refuses**; if forced, all processes might later wait for each other.
4. In each safety check, once a process "passes", its **entire Allocation** must be returned to Work.

---

# Problem 6: Driver-Conductor Synchronization (wait / signal)

## Problem Review

A bus has one driver and one conductor, with the following activities (repeated in a loop):

```
        Driver                       Conductor
     +---------+                   +----------+
 +-->| Start   |               +-->| Close    |
 |   | bus     |               |   | door     |
 |   +----+----+               |   +----+-----+
 |        v                    |        v
 |   +---------+               |   +----------+
 |   | Drive   |               |   | Sell     |
 |   | normally|               |   | tickets  |
 |   +----+----+               |   +----+-----+
 |        v                    |        v
 |   +---------+               |   +----------+
 |   | Stop at |               |   | Open     |
 |   | station |               |   | door     |
 |   +----+----+               |   +----+-----+
 +--------+                    +--------+
```

Implement synchronization of the two using semaphores and wait/signal operations.

## Background

- **Semaphore**: an integer variable accessible only through atomic operations **wait(S) (i.e., P)** and **signal(S) (i.e., V)**. wait(S): S decreases by 1; if S < 0 the process blocks and joins S's waiting queue. signal(S): S increases by 1; if S <= 0 wake one waiting process.
- The physical meaning of a **synchronization semaphore's** initial value: **the number of times "some event" has already occurred initially**. Initially here "the door is not closed, the bus has not stopped", so neither event has occurred -> both initial values are 0.
- **Synchronization analysis** (who must wait for whom):
  1. The driver can **start the bus** only after the conductor has **closed the door** -> after closing the door the conductor signals, the driver waits;
  2. The conductor can **open the door** only after the driver has **stopped at the station** -> after stopping, the driver signals, the conductor waits.
- "Selling tickets" has no constraint with the other party and can overlap with driving; no extra semaphore is needed.

## Final Answer

```c
semaphore S1 = 0;   // door is closed (whether the driver can start the bus); initial 0: door not closed initially
semaphore S2 = 0;   // bus has stopped at the station (whether the conductor can open the door); initial 0: bus not stopped initially

process driver() {
    while (true) {
        wait(S1);        // wait for the conductor to close the door
        start the bus;
        drive normally;
        stop at the station;
        signal(S2);      // bus has stopped, notify the conductor that the door can be opened
    }
}

process conductor() {
    while (true) {
        close the door;
        signal(S1);      // door is closed, notify the driver that the bus can start
        sell tickets;    // no constraint with the driver, happens while driving
        wait(S2);        // wait for the driver to stop at the station
        open the door;
    }
}
```

**Correctness explanation**:
- If the driver executes wait(S1) first: S1=0, the driver blocks until the conductor does "close the door -> signal(S1)", which guarantees "close the door before starting".
- If the conductor reaches wait(S2) first: it likewise blocks until the driver does "stop at the station -> signal(S2)", which guarantees "stop before opening the door".
- Each semaphore handles one one-way synchronization relation, used in wait/signal pairs; signals are never lost (if signal executes before wait the signal is saved) and deadlock does not occur.

## Common Pitfalls

1. The **position and direction** of signal and wait cannot be reversed: after "closing the door" it is the conductor who calls signal(S1), not the driver; after "stopping" it is the driver who calls signal(S2).
2. Setting the initial values to 1 is wrong -- these are not mutexes but synchronization semaphores; initial value = initial event count = 0.
3. No third semaphore is needed: the ticket-selling action has no shared-data constraint with the driver's actions (the problem tests synchronization only).

---

# Problem 7: Customer-Cashier Problem (Flowchart Fill-in + Semaphore Meanings)

## Problem Review

A restaurant has one cashier and allows at most 30 customers to dine at the same time. Customers and the cashier are two kinds of processes; the workflow (Figure 3.1) is as follows, with three semaphores **S1 = 0, S2 = 0, Sn = 30**:

```
Customer process i (i = 1, 2, ..., 30)        Cashier process
    enter                                      +--------+
     |                                    +--->| P(S1)  |
     v                                    |    +---+----+
  +--------+                              |        v
  |  (1)   |                              |    +--------+
  +---+----+                              |    | charge |
      v                                   |    +---+----+
  +--------+                              |        v
  |  dine  |                              |    +--------+
  +---+----+                              +--->|  (4)   |
   pay v                                        +--------+
  +--------+
  |  (2)   |
  +--------+
  |  (3)   |
  +---+----+
      v
  +--------+
  | V(Sn)  |
  +--------+
  | leave  |
  +--------+
```

(1) Complete the flowchart by filling in the relevant statements at (1)~(4); (2) explain the role of S1, S2, Sn and the physical meaning of their initial values.

## Background

- This is a variant of the **producer-consumer** model:
  - **Sn is a resource (counting) semaphore**: initial value = number of available resources (30 dining seats). P(Sn) claims a seat, V(Sn) returns a seat.
  - **S1 and S2 are synchronization semaphores**: initial value 0 means "some message/event has not yet occurred initially". S1 is the "customer -> cashier" message (I have finished eating, come charge me); S2 is the "cashier -> customer" message (payment is done, you may leave).
- The number of charges and the total number of customers are conserved: each customer is charged once, and the cashier serves one at a time. But note that S2 is a synchronization semaphore **shared by all customers**: `V(S2)` wakes **one** customer in the waiting queue, and does not strictly guarantee that the woken one is exactly the customer just charged. In this model all customers are equivalent (total number charged = total number allowed to leave), and the textbook standard solution accepts this approximation; if strict per-customer guarantee (each customer may leave only after **their own** payment) is required, add an independent completion semaphore for each customer.

## (1) Flowchart Fill-in

| Blank | Fill in | Process | Role |
|---|---|---|---|
| **(1)** | **P(Sn)** | Customer (after entering, before dining) | Claim a dining seat; if all 30 seats are taken, block and wait |
| **(2)** | **V(S1)** | Customer (after dining, at payment) | Notify the cashier "a customer is waiting to pay" (send message) |
| **(3)** | **P(S2)** | Customer (at payment) | Wait for payment to complete (receive message); can leave only after that |
| **(4)** | **V(S2)** | Cashier (after each charge) | Send the message "one customer's payment is complete", waking one customer waiting to leave |

Completed workflow (pseudocode):

```c
semaphore S1 = 0, S2 = 0, Sn = 30;

process customer i() {
    enter restaurant;
    P(Sn);          // (1) claim a dining seat (at most 30 people in the restaurant at once)
    dine;
    V(S1);          // (2) notify the cashier: a customer is waiting to pay
    P(S2);          // (3) wait for payment to complete
    V(Sn);          // return the seat before leaving
    leave;
}

process cashier() {
    while (true) {
        P(S1);      // work only when a customer is waiting to pay; otherwise block
        charge;
        V(S2);      // (4) payment complete, let one customer go
    }
}
```

**Why (2) must precede (3)**: the customer must first "call" (V(S1)) before the cashier can charge and issue V(S2); if the customer does P(S2) first while S2 can only be issued by the cashier after charging -> both wait for each other -> deadlock.

## (2) Roles of the Three Semaphores and Physical Meaning of Initial Values

| Semaphore | Type | Role | Initial value | Physical meaning of initial value |
|---|---|---|---|---|
| **Sn** | Resource (counting) semaphore | Controls restaurant capacity: ensures customers dining simultaneously (from entering to leaving) <= 30 | 30 | Initially the restaurant has 30 free seats; each P takes one seat, each V frees one seat. The initial value is the "maximum number of customers allowed at once" |
| **S1** | Synchronization semaphore (customer -> cashier) | Customer notifies the cashier "I have finished dining, waiting to pay" | 0 | Initially no customer is waiting to pay |
| **S2** | Synchronization semaphore (cashier -> customer) | Cashier notifies "payment complete, you may leave"; the value of S2 = number of customers whose payment is complete but who have not yet left | 0 | Initially no customer has completed payment |

## Common Pitfalls

1. Put P(Sn) **before dining** and V(Sn) **before leaving**, so the 30-seat constraint covers "the whole stay in the restaurant"; if V(Sn) is placed right after dining, people in the payment stage would exceed capacity.
2. Reversing the order of (2)/(3) causes deadlock (reason above).
3. S1 and S2 must be initialized to 0: a synchronization semaphore's initial value = initial message count = 0; if set to 1, a false "payment complete" message could appear when no customer exists.

---

# Problem 8: Describing Precedence Relations with Semaphores and P, V Operations

## Problem Review

Precedence graph as follows; implement these precedence relations with semaphores and P, V operations:

```
        +--> S2 --> S4 --+
        |                v
  S1 ---+---------------- S5
        |                ^
        +--> S3 --------+
```

That is, the precedence relations: **S1->S2, S1->S3, S1->S5, S2->S4, S4->S5, S3->S5**.

## Background

- **Precedence graph**: a directed acyclic graph; nodes = statements/program segments; an edge S_i -> S_j means S_j can start only after S_i completes.
- **Standard method for describing precedence with semaphores**: **one semaphore per directed edge, all initial values 0** (meaning "the completion message on this edge has not been sent yet").
  - After predecessor node S_i completes, execute **V** once on each of its **outgoing edges** (send the "I am done" message);
  - Before successor node S_j starts, execute **P** once on each of its **incoming edges** (wait for all predecessors' messages).
- Correctness: S_j's P necessarily blocks before the corresponding V -> S_j cannot execute before S_i; if V happens before P the message is saved and not lost. Nodes without an edge between them can naturally run concurrently.

## Final Answer

6 edges -> 6 semaphores (all initial values 0):

| Semaphore | Corresponding precedence edge |
|---|---|
| a | S1 -> S2 |
| b | S1 -> S3 |
| c | S1 -> S5 |
| d | S2 -> S4 |
| e | S4 -> S5 |
| f | S3 -> S5 |

```c
semaphore a = 0, b = 0, c = 0, d = 0, e = 0, f = 0;

process P1() { S1; V(a); V(b); V(c); }        // after S1, notify S2, S3, S5
process P2() { P(a); S2; V(d); }              // wait for S1, then notify S4
process P3() { P(b); S3; V(f); }              // wait for S1, then notify S5
process P4() { P(d); S4; V(e); }              // wait for S2, then notify S5
process P5() { P(c); P(e); P(f); S5; }        // wait for all three predecessors S1, S4, S3 before S5
```

**Key points**:
- Number of P operations per node = **in-degree**, number of V operations = **out-degree**: S1 has 3 outgoing (3 V); S5 has 3 incoming (3 P); S2, S3, S4 each have 1 in and 1 out.
- The 6 semaphores correspond exactly to the 6 edges. Among them **the direct edge S1->S5 is logically redundant**: even without it, S5 still waits for S4 (S4 waits for S2, S2 waits for S1) and S3 (S3 waits for S1); the indirect paths already guarantee S1 before S5 and prevent early execution. But the standard method requires **one semaphore per directed edge**, faithful to the original graph, so P(c)/V(c) are still kept. What really causes a successor to execute early is omitting a **non-redundant edge** (such as S4->S5, S1->S3).
- When the five processes run concurrently, the precedence constraints hold regardless of scheduling order, and no deadlock occurs (each edge's message is one-way and delivered in order).

## Common Pitfalls

1. **Missing the direct edge S1 -> S5** (the long arrow from S1 straight to S5): under the standard "one semaphore per edge" method P(c)/V(c) should still be written, matching the original graph one-to-one; note this edge is logically redundant (indirect paths also guarantee S1 before S5), so omitting it does not make S5 run early, but omitting non-redundant edges such as S4->S5 or S1->S3 really does.
2. Writing semaphore initial values as 1 -- precedence edge messages do not exist initially, so all must be 0.
3. Reversing the direction of P and V: P goes at the **successor's** start, V at the **predecessor's** completion.
4. Before S5 starts, wait for the messages of all three incoming edges (**three consecutive P operations**).
