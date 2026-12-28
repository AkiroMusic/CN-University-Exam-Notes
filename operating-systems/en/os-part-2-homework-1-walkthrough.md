# OS · Homework 1: A From-Scratch Walkthrough

This note follows the order of the original HW1 problems. For each problem it first explains the words used in the statement, then reproduces the problem, then derives the answer from the first step. Terms such as "instant", "interval", "completion", and "waiting" are explained as they appear; no prior textbook vocabulary is assumed.

Read from top to bottom. After each problem, pause and make sure you can say in your own words "what the problem gives, what it asks for, and why each step is computed this way" before moving on.

## First, the Common Time Words

These words recur in HW1-2 and HW1-3.

| Word | In plain language | Example |
| --- | --- | --- |
| Arrival / submission | The instant a task enters the system and starts queueing | Submitted at 10:10 means it enters the queue at 10:10 |
| Start of running | The instant the CPU first actually executes this task | Arrives at 10:10 but its turn comes at 12:00, so the start time is 12:00 |
| Completion instant | The instant the task's last piece of work finishes | The task finishes at 13:00, so the completion instant is 13:00 |
| Runtime / service time | The total time the CPU actually spends on this task | Running from 12:00 to 13:00 gives a runtime of 60 minutes |
| Waiting time | How long the task queues between arrival and start | Arrives at 10:10, starts at 12:00, so it waits 110 minutes |
| Turnaround time T | The total elapsed time from arrival to completion | 13:00 - 10:10 = 170 minutes, including waiting and running |

"Completion instant" and "turnaround time" are not the same thing. 13:00 is a point on the clock; 170 minutes is a length of time. In HW1-3, "the completion instant is 4" also means a point in time, not "it ran for 4 slots". The figures later explain this.

## HW1-1 Preemptive Priority Scheduling and CPU Utilization

### First, the Words in This Problem

This problem is about three things: several processes taking turns on the CPU; whether the CPU can go to someone else while a process waits for I/O; and whether a returning high-priority process pushes a low-priority one off the CPU.

- **Process**: a program being executed. Think of the program as a recipe and the process as the person cooking from it. Cooking needs a stove (the CPU) and sometimes waits for water to boil (I/O).
- **Computation**: the process is using the CPU to calculate.
- **I/O (Input/Output)**: the process is reading or writing a device such as a disk, NIC, or printer. While waiting for I/O it cannot use the CPU.
- **Ready**: the process lacks nothing but the CPU.
- **Blocked**: the process is waiting for I/O. Giving it the CPU would not help because it needs the device to finish.
- **Priority A > B > C**: A is highest, B second, C last. When the CPU frees up, the highest-priority process among those that are ready gets it.
- **Preemption**: while a low-priority process runs, a high-priority process becomes ready; the system pauses the low-priority process and gives the CPU to the high-priority one. The unfinished part of the low-priority process resumes later.
- **Sharing one I/O device**: only one process can use the device at a time. The device cannot be taken away mid-operation; later requests queue.
- **Gantt chart**: a chart of who uses a resource over time. Here you draw two rows: one for the CPU and one for the I/O device.

A small diagram of the state changes:

![How a process moves among ready, running, and blocked](../figures/os-process-states-dark.png)

### The Original Problem

Three processes A, B, and C are in memory and run in the priority order A, B, C. The system uses preemptive scheduling. Their execution profiles:

- A: compute (20ms) -> I/O (30ms) -> compute (10ms)
- B: compute (40ms) -> I/O (20ms) -> compute (10ms)
- C: compute (10ms) -> I/O (30ms) -> compute (20ms)

All three use the same device for I/O, and system overhead is ignored. Draw the Gantt chart for multiprogramming and compute CPU utilization.

### Translating the Problem into Plain Words

Three people A, B, C share one CPU and one I/O device. Each person's work has three segments: compute for a while, wait for the device for a while, then compute again. The problem asks you to record, over time, whom the CPU and the device are serving, and then compute what fraction of the time the CPU is busy.

For example, "A computes 20ms" means A uses the CPU continuously for 20 milliseconds; "A I/O 30ms" means A waits at the device for 30 milliseconds, during which A does not hold the CPU.

### Step by Step

![HW1-1 The two timelines: CPU and I/O](../figures/hw1-q1-gantt-dark.png)

When reading the chart, the top row is the CPU, the bottom row is the device; move along the horizontal axis from left to right.

| Time | What the CPU does | What the I/O device does | Why |
| --- | --- | --- | --- |
| 0-20ms | A computes | idle | All three are waiting for the CPU; A has the highest priority, so A goes first. |
| 20-50ms | B computes | A does I/O | At t=20 A's computation ends and A waits at the device for 30ms. A is blocked and cannot use the CPU, so the CPU goes to the next ready process B. B needs 40ms in this segment and has done 30ms, leaving 10ms. |
| 50-60ms | A computes | idle | At t=50 A's I/O completes and A returns to the ready queue. A's priority is higher than running B's, so A preempts B. A computes 10ms and finishes. B's first segment still owes 10ms. |
| 60-70ms | B computes | idle | After A finishes, B completes the remaining 10ms of its first segment. |
| 70-80ms | C computes | B does I/O | At t=70 B's first segment ends and B does 20ms of I/O. The CPU goes to ready C, which computes 10ms. |
| 80-90ms | idle | B does I/O; C queues | At t=80 C's computation ends and C also wants the device. But the device is still serving B until t=90, so C blocks and queues. A is done, and neither B nor C can use the CPU, so no ready process exists and the CPU idles. |
| 90-100ms | B computes | C does I/O | At t=90 B's I/O completes, B returns to ready and runs; the device frees up and queued C starts its I/O. B's last computation is 10ms, finishing at t=100. |
| 100-120ms | idle | C does I/O | B is done and C is still on the device; nobody is ready, so the CPU idles. |
| 120-140ms | C computes | idle | At t=120 C's I/O completes; C computes for 20ms and everything ends at t=140. |

There are two easy-to-miss idle stretches: 80-90ms and 100-120ms. Idle does not mean "all processes vanished"; it means "no ready process can use the CPU at this instant". Processes waiting for the device are blocked and are not candidates for the CPU.

### Computing CPU Utilization

**CPU utilization** means: over the whole interval from start to finish, what fraction of the time is the CPU actually computing.

1. Total time: from t=0 to t=140, so 140ms.
2. A actually uses the CPU: 20+10=30ms.
3. B actually uses the CPU: 40+10=50ms. Its first 40ms is split by the preemption at t=50 into 30ms and 10ms, but the sum is still 40ms; the second segment adds 10ms.
4. C actually uses the CPU: 10+20=30ms.
5. Total CPU busy time: 30+50+30=110ms.

Therefore:

```text
CPU utilization = CPU busy time ÷ total time
                = 110 ÷ 140
                ≈ 0.786
                = 78.6%
```

Cross-check: the CPU is idle for 10+20=30ms, and 140-30=110ms busy. Both methods agree.

**Answer on the exam sheet**: the Gantt chart marks A preempting B at t=50 and CPU idle at 80-90 and 100-120; CPU utilization is 110/140 ≈ 78.6%.

**Where this problem usually goes wrong**: treating blocked as ready; missing the preemption at t=50; treating the shared device as able to serve B and C at once; forgetting to exclude CPU idle time from utilization.

## HW1-2 FCFS and HRRF Job Scheduling

### First, the Words and Algorithms

This problem talks about "jobs", which you can think of as tasks handed to the system. The system processes one job at a time, so the three jobs queue.

- **Single-program batch processing**: only one job can run at a time. Until the current job finishes, later jobs cannot start.
- **Scheduling algorithm**: the rule that decides "who is next in line".
- **FCFS (First Come First Served)**: like a supermarket queue; whoever arrives first is served first. The job submitted first runs first and is not interrupted by later jobs.
- **HRRF (Highest Response Ratio First)**: whenever a new job must be chosen, score every waiting job and run the one with the highest score. The formula is `R = (waiting time + runtime) ÷ runtime`. A longer wait raises the score; a shorter runtime makes the same wait produce a higher score.
- **Turnaround time T**: how long from submission to completion. `T = completion instant - submission instant`. Both waiting and actual running count.
- **Weighted turnaround time W**: total turnaround divided by actual runtime. `W = T ÷ runtime`. It answers "for every 1 minute of actual running, how many minutes did the whole thing take". W=1 means no extra waiting; W=3 means the total stay is 3 times the runtime.
- **Average**: add each job's result and divide by the number of jobs.

The figure uses J2 as an example: J2 waits 110 minutes from submission to start, runs 60 minutes, so 170 minutes elapse to completion. "Completion instant 13:00" is a point in time; "turnaround 170 minutes" is a duration.

![J2: arrival, waiting, running, completion, and turnaround](../figures/hw1-q2-turnaround-dark.png)

### The Original Problem

A single-program batch system has three jobs with (submission time, estimated runtime): J1 (10:00, 120min), J2 (10:10, 60min), J3 (10:25, 25min). For FCFS and HRRF, give each job's start time, completion time, turnaround time, and weighted turnaround time, and compute the average turnaround time and average weighted turnaround time.

### First, What the Jobs Give Us

| Job | Submitted at | Runtime needed |
| --- | --- | --- |
| J1 | 10:00 | 120 minutes |
| J2 | 10:10 | 60 minutes |
| J3 | 10:25 | 25 minutes |

Note: submission time is not start time. J2 arrives at 10:10, but J1 is running, so J2 must queue.

### FCFS First

FCFS asks only "who submitted first": J1, then J2, then J3.

1. J1 arrives at 10:00 with nothing else in the system, so it starts at 10:00. It runs 120 minutes and completes at 12:00.
2. J2 arrives at 10:10 but J1 is still running, so J2 starts at 12:00. It runs 60 minutes and completes at 13:00.
3. J3 arrives at 10:25 and still waits for J1 and J2. It starts at 13:00, runs 25 minutes, and completes at 13:25.

| Job | Submit | Start | Completion | T calculation | T | W calculation | W |
| --- | --- | --- | --- | --- | --- | --- | --- |
| J1 | 10:00 | 10:00 | 12:00 | 12:00-10:00 | 120 min | 120÷120 | 1.00 |
| J2 | 10:10 | 12:00 | 13:00 | 13:00-10:10 | 170 min | 170÷60 | 2.83 |
| J3 | 10:25 | 13:00 | 13:25 | 13:25-10:25 | 180 min | 180÷25 | 7.20 |

Reading the J2 row: J2 enters the queue at 10:10 and finishes at 13:00. From 10:10 to 13:00 is 2 hours 50 minutes, i.e. 170 minutes. Of those 170, the first 110 are waiting and the last 60 are running.

- Average turnaround = (120+170+180)÷3 = 470÷3 ≈ **156.67 minutes**.
- Average weighted turnaround = (1.00+2.83+7.20)÷3 ≈ **3.68**.

### Then HRRF

HRRF does not fix the queue at the start. Every time the CPU frees up, it looks again at the waiting jobs, computes their R, and picks the largest.

**First choice, 10:00**: only J1 has arrived, so there is nothing to compare; J1 runs from 10:00 to 12:00.

**Second choice, 12:00**: J1 is done. Now J2 and J3 are waiting. Waiting time must be measured up to "now", i.e. 12:00.

- J2 waits from 10:10 to 12:00: 110 minutes. Its own runtime is 60 minutes. `R₂=(110+60)÷60=170÷60≈2.83`.
- J3 waits from 10:25 to 12:00: 95 minutes. Its own runtime is 25 minutes. `R₃=(95+25)÷25=120÷25=4.80`.
- 4.80 is larger than 2.83, so J3 runs first. J3 runs 25 minutes from 12:00 and completes at 12:25. J2 then runs its remaining 60 minutes and completes at 13:25.

| Job | Submit | Start | Completion | T | W |
| --- | --- | --- | --- | --- | --- |
| J1 | 10:00 | 10:00 | 12:00 | 120 min | 120÷120=1.00 |
| J3 | 10:25 | 12:00 | 12:25 | 120 min | 120÷25=4.80 |
| J2 | 10:10 | 12:25 | 13:25 | 195 min | 195÷60=3.25 |

- Average turnaround = (120+120+195)÷3 = **145 minutes**.
- Average weighted turnaround = (1.00+4.80+3.25)÷3 ≈ **3.02**.

![FCFS and HRRF side by side](../figures/hw1-q2-fcfs-hrrf-dark.png)

**Why does HRRF favor short jobs?** For the same 100-minute wait, a short job divides the wait by a smaller runtime, so its R is larger.

**Why does a long-waiting job still get a chance?** The waiting time keeps adding to the numerator. If a long job is never chosen, its R slowly grows and eventually puts it at the front. That is why HRRF starves long jobs less easily than pure shortest-job-first.

**Conclusion for this problem**: HRRF's average turnaround of 145 minutes is shorter than FCFS's 156.67; its average weighted turnaround of 3.02 is also below FCFS's 3.68. But not every job gets faster: J2's weighted turnaround rises from 2.83 to 3.25 because J3 cut in front of it.

**Where this problem usually goes wrong**: computing HRRF with the current waiting time at 12:00 rather than the job's final completion time; treating W as minutes when it is a dimensionless ratio; forgetting to divide the averages by 3.

## HW1-3 Reverse-Inferring an Arrival Time and RR Scheduling

### First, the Words in This Problem

- **Time unit**: the problem cuts time into slots, each one time unit long.
- **Time slice q=1**: a thread may hold the CPU for at most one slot at a time. If it is not finished, someone else runs and it queues again.
- **Ready queue**: the list of threads that are ready and waiting for the CPU. The head runs next.
- **FCFS**: order by arrival; in the FCFS table given by the problem, each thread runs all its slots consecutively.
- **RR (Round Robin)**: the head runs one slot; if unfinished, it goes to the tail; then the new head runs. It is taking turns, a small piece at a time.
- **Completion instant**: the point in time when the last slot ends. For example, slot 3 runs from t=3 to t=4, so its end instant is t=4.

**The time numbering needs special attention**: the problem records "the start of the 1st time unit" as t=1. So slot 1 is t=1 to t=2, slot 2 is t=2 to t=3, and slot k runs from t=k to t=k+1. Write the exam answer with this numbering.

### The Original Problem

In a time-slice-based thread scheduling system, all time slices are 1 time unit. If the scheduling algorithm allows, each newly arrived thread starts running immediately at its arrival instant.

(1) Threads A, B, D arrive at the start of the 1st, 2nd, and 8th time units respectively, and the FCFS schedule is:

| Time unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Average turnaround |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FCFS | A | A | A | B | B | B | C | D | D | D | 3.5 |

Compute thread C's arrival time and show the work.

(2) Give the round-robin schedule and compute the average turnaround time.

### (1) Reverse-Inferring C's Arrival from the Average Turnaround

First translate the problem's table into "when each thread arrives and when it finishes":

| Thread | Arrival | Slots run | End instant of the last slot (completion) | Turnaround |
| --- | --- | --- | --- | --- |
| A | t=1 | slots 1, 2, 3 | slot 3 ends at t=4 | 4-1=3 |
| B | t=2 | slots 4, 5, 6 | slot 6 ends at t=7 | 7-2=5 |
| C | call it a | slot 7 | slot 7 ends at t=8 | 8-a |
| D | t=8 | slots 8, 9, 10 | slot 10 ends at t=11 | 11-8=3 |

Here "A's completion instant t=4" does not mean A ran 4 time units. A runs only slots 1, 2, and 3, i.e. 3 units. Because slot 3 extends from t=3 to t=4, the clock instant at completion is 4.

Now use the given average turnaround of 3.5:

1. There are 4 threads and the average is 3.5, so their turnarounds sum to `3.5×4=14`.
2. A, B, D have turnarounds 3, 5, 3, summing to `3+5+3=11`.
3. So C's turnaround is `14-11=3`.
4. C finishes at t=8. From arrival to completion is 3 units, so its arrival is `8-3=5`.

**Answer: C arrives at the start of the 5th time unit.**

### (2) Round Robin

First understand the queue rules: after A runs one slot without finishing, it goes to the tail. If a new thread arrives at the same instant, the problem allows it to start at its arrival instant. So when "a new thread arrives" and "a time slice expires" happen together, enqueue the newcomer first, then put the just-preempted unfinished thread at the tail.

Walk through it slot by slot from t=1:

| Slot | Who runs | Slot ends | What happens at the end | Next |
| --- | --- | --- | --- | --- |
| 1: t=1-2 | A | t=2 | B arrives; A still needs 2 slots. Enqueue B first, then put A at the tail: queue [B,A] | B |
| 2: t=2-3 | B | t=3 | B still needs 2 slots; go to the tail. Queue [A,B] | A |
| 3: t=3-4 | A | t=4 | A still needs 1 slot; go to the tail. Queue [B,A] | B |
| 4: t=4-5 | B | t=5 | C arrives at t=5; B still needs 1 slot. Enqueue C first, then B at the tail: queue [A,C,B] | A |
| 5: t=5-6 | A | t=6 | A finishes and leaves the queue | C |
| 6: t=6-7 | C | t=7 | C needs only 1 slot and finishes at the end of this slot | B |
| 7: t=7-8 | B | t=8 | B finishes and leaves the queue | D arrives at t=8 and runs |
| 8: t=8-9 | D | t=9 | D still needs 2 slots; back to the tail | D |
| 9: t=9-10 | D | t=10 | D still needs 1 slot; back to the tail | D |
| 10: t=10-11 | D | t=11 | D finishes | all done |

t=5 is easy to misread. A was already in the queue at t=4; at t=5 C has just arrived and B has just used up its slice, but the head of the queue is still A. So slot 5 runs A, not C.

The schedule in the problem's format:

| Time unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RR | A | B | A | B | A | C | B | D | D | D |

![HW1-3 Two schedules, time units, and completion instants](../figures/hw1-q3-rr-dark.png)

Turnaround is "completion instant minus arrival instant":

| Thread | Arrival | Completion | T |
| --- | --- | --- | --- |
| A | t=1 | t=6 | 6-1=5 |
| B | t=2 | t=8 | 8-2=6 |
| C | t=5 | t=7 | 7-5=2 |
| D | t=8 | t=11 | 11-8=3 |

Average turnaround = (5+6+2+3)÷4 = **4 time units**.

The reference answer is 4. If the problem instead used "the preempted thread enters the queue first and the newcomer goes behind it", the queue rule changes and the result becomes 3.75. This problem, following the statement's hint and the reference answer, uses 4.

## HW1-4 The Deadlock Point and the Process-Resource Graph

### First, the Words in This Problem

- **Resource**: something a process needs, such as a printer, lock, or device. Here R1 is one resource class with two available instances; R2 is another class with one instance.
- **Resource instance**: one concrete slot in a resource class. R1 having two instances means at most two R1 slots can be handed to different processes at the same time.
- **Requesting a resource**: a process asks the system for a resource slot. If none is available, it waits.
- **Deadlock**: two or more processes wait for resources held by each other. Because everyone is waiting, nobody can finish and release anything, so everything stalls.
- **Process-resource allocation graph**: a graph of resources and processes that shows who holds what and who is waiting.
  - Circles are processes.
  - Rectangles are resource classes; dots inside show how many instances the class has.
  - `process -> resource` means "the process requests and waits for this resource".
  - `resource -> process` means "this resource instance has been allocated to the process".
- **Cycle**: arrows that go around and return to the start, representing a chain of mutual waiting. When a resource has multiple instances, "a cycle exists" is not enough; you must check whether every instance of the resources on the cycle is already allocated.

### The Original Problem

A computer system has two resource classes, R1 and R2, with two instances of R1 and one of R2, shared by processes P1 and P2. Both processes use resources in this order:

request R1 -> request R2 -> request R1 -> release R1 -> release R2 -> release R1

Describe a deadlock point the system can reach and draw the process-resource allocation graph at that point.

### Follow the Processes Step by Step

The problem imposes a fixed order: take R1, take R2, take a second R1, and only then release. Note: if a resource is not available, the process stops at the request step and cannot reach the later release steps.

| Step | What happens | Free R1 instances | Free R2 instances | Who holds what | What happens now |
| --- | --- | --- | --- | --- | --- |
| 1 | P1 requests R1; the system grants one | 1 | 1 | P1 holds 1 R1 | P1 continues |
| 2 | P2 requests R1; the system grants the other | 0 | 1 | P1 and P2 each hold 1 R1 | both R1 slots are used |
| 3 | P1 requests R2; the system grants the only R2 | 0 | 0 | P1 holds R1 and R2; P2 holds R1 | no free instance of either class |
| 4 | P1 requests one more R1 | 0 | 0 | P1 still holds the earlier R1 and R2 | no R1 to give, so P1 waits. P2 is not stuck yet, so this is not a two-sided deadlock. |
| 5 | P2 requests R2 | 0 | 0 | P1 holds R1, R2; P2 holds R1 | R2 is in P1's hands, so P2 waits. Now P1 waits for R1 and P2 waits for R2; neither can continue, and this is the deadlock point. |

In plain words: P1 holds R2 and wants a second R1; P2 holds one R1 and wants R2. Both R1 slots are allocated and R2 is held by P1. P1 waits for P2's R1 and P2 waits for P1's R2, so neither reaches the release steps.

### Drawing the Resource Allocation Graph

![HW1-4 Who holds resources and who waits at deadlock](../figures/hw1-q4-resource-graph-dark.png)

Reading the arrows:

- `R1 -> P1`: one R1 instance has been given to P1.
- `R1 -> P2`: the other R1 instance has been given to P2.
- `R2 -> P1`: the only R2 instance has been given to P1.
- `P1 -> R1`: P1 is still requesting a second R1.
- `P2 -> R2`: P2 is requesting R2.

Follow the arrows around: P1 requests R1, and one R1 instance is held by P2; P2 requests R2, and R2 is held by P1. So P1->R1->P2->R2->P1 forms a cycle. Both R1 instances and the only R2 instance are allocated, and no free resource can let a process finish and break the cycle. Hence deadlock.

### Why "a Cycle" Is Not Always Enough

If R1 had three instances and the graph allocated only two, one free R1 might remain. A process waiting for R1 could take it, finish, release resources, and break the waiting cycle. So the answer must state: all relevant resource instances on the cycle are allocated, and no free instance can break the wait.

The four usual deadlock conditions all appear here:

| Condition | Plain meaning | This problem |
| --- | --- | --- |
| Mutual exclusion | One resource instance can go to only one process at a time | Every R1 and R2 slot is held by a single process |
| Hold and wait | Hold resources while requesting more | P1 holds R1 and R2 while requesting a second R1; P2 holds R1 while requesting R2 |
| No preemption | Resources cannot be taken by force | P1's R2 cannot simply be taken and given to P2 |
| Circular wait | Processes form a circle of mutual waiting | P1 waits for P2's R1; P2 waits for P1's R2 |

**Answer on the exam sheet**: after step 5 both processes are blocked; the assignment and request edges have the directions above; state the cycle P1->R1->P2->R2->P1 and note that both R1 instances and the only R2 instance are allocated.

## HW1-5 Banker's Algorithm

### First, the Four Names in the Table

The problem gives three resources R1, R2, R3. The numbers in parentheses correspond to them in order. For example, `(1,0,2)` means 1 R1, 0 R2, and 2 R3.

| Name | In plain words | Example |
| --- | --- | --- |
| Maximum | The most this process declares it will ever need | P1's maximum is (3,2,2) |
| Allocation | How much the process already holds | P1 currently holds (1,0,0) |
| Need | How much more it needs in order to finish | Maximum minus Allocation |
| Available | How much the system currently has free | (1,1,2) here |
| Work | A "pretend free-resource" counter used in the safety check | Starts as a copy of Available and simulates resources returned as processes finish |

When comparing two resource vectors, **compare every position separately**. `(1,0,2) <= (1,1,2)` holds because 1<=1, 0<=1, and 2<=2; `(2,2,2) <= (1,1,2)` does not, because the demands for the first two resources exceed what is on hand.

- **Safe state**: there is an order in which every process can obtain what it still needs, finish, and return what it holds.
- That order is a **safe sequence**, e.g. `<P2,P1,P3,P4>`, read as "let P2 finish, then P1, then P3, and finally P4".
- **Banker's algorithm**: like checking the books before lending money. Before granting resources, pretend to allocate them and see whether all processes can still be ordered into a safe sequence. If yes, grant for real; if not, undo the trial allocation and make the requester wait.

### The Original Problem

The current system state is as follows, with Available = (1, 1, 2):

| Process | Maximum (R1 R2 R3) | Allocation (R1 R2 R3) |
| --- | --- | --- |
| P1 | 3 2 2 | 1 0 0 |
| P2 | 6 1 3 | 5 1 1 |
| P3 | 3 1 4 | 2 1 1 |
| P4 | 4 2 2 | 0 0 2 |

(1) Compute each process's remaining resource need.
(2) Is the system in a safe state? Why?
(3) P2 issues Request₂(1, 0, 1). Can it be granted?
(4) Starting from (3), P1 issues Request₁(1, 0, 1). Can it be granted?
(5) Starting from (4), P3 issues Request₃(0, 0, 1). Can it be granted?

### (1) Compute Each Process's Remaining Need

Formula: `Need = Maximum - Allocation`. Subtract position by position.

- P1: needs at most `(3,2,2)` and holds `(1,0,0)`, so it still needs `(3-1, 2-0, 2-0)=(2,2,2)`.
- P2: `(6,1,3)-(5,1,1)=(1,0,2)`.
- P3: `(3,1,4)-(2,1,1)=(1,0,3)`.
- P4: `(4,2,2)-(0,0,2)=(4,2,0)`.

| Process | Maximum | Allocation | Need |
| --- | --- | --- | --- |
| P1 | (3,2,2) | (1,0,0) | (2,2,2) |
| P2 | (6,1,3) | (5,1,1) | (1,0,2) |
| P3 | (3,1,4) | (2,1,1) | (1,0,3) |
| P4 | (4,2,2) | (0,0,2) | (4,2,0) |

### (2) Is the Current State Safe?

Set Work to Available, i.e. `(1,1,2)`. Then ask: "Is there a process whose Need does not exceed Work in every position?"

1. P1 needs `(2,2,2)` but Work is `(1,1,2)`. R1 and R2 are insufficient, so P1 cannot be assumed to finish now.
2. P2 needs `(1,0,2)`, and all three positions are within `(1,1,2)`, so P2 can finish first.
3. After P2 finishes, return its Allocation `(5,1,1)`. Work changes from `(1,1,2)` to `(1+5,1+1,2+1)=(6,2,3)`.
4. P1 now needs `(2,2,2)` and Work is `(6,2,3)`, enough. P1 finishes and returns its `(1,0,0)`, so Work becomes `(7,2,3)`.
5. P3 needs `(1,0,3)` and Work is `(7,2,3)`, enough. P3 returns `(2,1,1)`, so Work becomes `(9,3,4)`.
6. P4 needs `(4,2,0)` and Work is `(9,3,4)`, enough. P4 returns `(0,0,2)`.

| Order | Need | Work before | Can it finish first? | After returning Allocation, Work becomes |
| --- | --- | --- | --- | --- |
| P2 | (1,0,2) | (1,1,2) | yes | (1,1,2)+(5,1,1)=(6,2,3) |
| P1 | (2,2,2) | (6,2,3) | yes | (6,2,3)+(1,0,0)=(7,2,3) |
| P3 | (1,0,3) | (7,2,3) | yes | (7,2,3)+(2,1,1)=(9,3,4) |
| P4 | (4,2,0) | (9,3,4) | yes | (9,3,4)+(0,0,2)=(9,3,6) |

So a safe sequence `<P2,P1,P3,P4>` exists, and the current system is safe.

Note that Work each time increases by Allocation, i.e. the resources the process already holds, not by Need. Need is what the process still has to request from the system.

### (3) P2 Requests (1,0,1)

**Read the request first**: P2 wants one more R1, zero R2, and one more R3.

Banker's algorithm uses three gates:

1. **Does it still need this much?** P2's Need is `(1,0,2)`; the request `(1,0,1)` does not exceed it, so this passes.
2. **Can the system provide it now?** Available is `(1,1,2)`; every position of `(1,0,1)` is within Available, so this passes.
3. **Pretend to allocate it and check safety.** After the trial allocation: Available becomes `(1,1,2)-(1,0,1)=(0,1,1)`; P2's holdings become `(6,1,2)`; P2 still needs `(0,0,1)`.

Now run the safety check starting from Work=`(0,1,1)`:

| Who finishes now | Need | Is Work enough? | What is returned | New Work |
| --- | --- | --- | --- | --- |
| P2 | (0,0,1) | yes | (6,1,2) | (0,1,1)+(6,1,2)=(6,2,3) |
| P1 | (2,2,2) | yes | (1,0,0) | (7,2,3) |
| P3 | (1,0,3) | yes | (2,1,1) | (9,3,4) |
| P4 | (4,2,0) | yes | (0,0,2) | (9,3,6) |

Every process fits, so the trial allocation is still safe. P2's request **can be granted**.

### (4) P1 Requests (1,0,1)

"Starting from (3)" means keeping the state after (3) succeeded: Available=`(0,1,1)`.

1. P1's Need is `(2,2,2)`; the request `(1,0,1)` does not exceed what it still needs.
2. But Available has 0 R1 and P1 wants 1 R1. The system cannot provide it now.
3. The trial allocation is never reached, so no safety check is needed. P1 waits and the system state is unchanged.

**Conclusion: cannot grant, because resources are insufficient.**

### (5) P3 Requests (0,0,1)

The request in (4) was not granted, so the system state is unchanged and still starts from Available=`(0,1,1)`.

1. P3 still needs `(1,0,3)`; the request `(0,0,1)` does not exceed Need.
2. Available=`(0,1,1)` can provide `(0,0,1)`.
3. Pretend to give it to P3: Available becomes `(0,1,0)`; P3 still needs `(1,0,2)`.
4. Start checking from Work=`(0,1,0)`:
   - P1 still needs `(2,2,2)`; neither R1 nor R3 is enough.
   - P2 still needs `(0,0,1)`, but Work's R3 is 0.
   - P3 still needs `(1,0,2)`; neither R1 nor R3 is enough.
   - P4 still needs `(4,2,0)`; neither R1 nor R2 is enough.
5. No process can finish first, so no safe sequence exists.

**Conclusion: cannot grant, because the trial allocation would make the system unsafe.** Undo the pretend allocation, restore Available=`(0,1,1)`, and make P3 wait.

"Unsafe" does not mean deadlocked already. It means: after this allocation, no order can be found that guarantees every process finishes, so Banker's algorithm does not take the risk.

![HW1-5 Safe sequence and the three requests](../figures/hw1-q5-bankers-dark.png)

| Request | Can the resources be provided? | Safety check after trial | Result | Reason |
| --- | --- | --- | --- | --- |
| P2 `(1,0,1)` | yes | a safe sequence exists | grant | still safe after allocation |
| P1 `(1,0,1)` | no, only 0 R1 left | not needed | deny | insufficient resources |
| P3 `(0,0,1)` | yes | no process can finish first | deny and roll back | unsafe |

**Where this problem usually goes wrong**: forgetting to subtract every Need column; comparing vectors without checking all three positions; adding Need instead of Allocation back to Work; swapping the reasons for (4) "not enough resources" and (5) "unsafe"; treating unsafe as already deadlocked.

## HW1-6 Driver and Conductor Synchronization

### First, the Words in This Problem

- **Synchronization**: arranging order. One action must wait until another action finishes.
- **Semaphore**: think of it as a "permit counter". `P(S)` or `wait(S)` means taking a permit; if one is available, continue; otherwise wait. `V(S)` or `signal(S)` means issuing a permit and possibly waking one waiter.
- **Synchronization semaphore with initial value 0**: at the start there is no permit and the event to wait for has not happened. The permit is issued only after another process actually performs the action.
- **One waiting relation, one semaphore**: whoever must wait does P before its action; whoever completes the condition does V afterwards.

This problem has only two ordering relations:

1. The door must be closed before the driver starts.
2. The bus must stop before the conductor opens the door.

### The Original Problem

A bus has a driver and a conductor, whose activities are shown in the figure. Use semaphores and wait/signal operations to synchronize them.

- Driver loop: start the bus -> drive normally -> stop at the station -> next round.
- Conductor loop: close the door -> sell tickets -> open the door -> next round.

### First, the Two "Permits" in the Figure

![What the driver and conductor do, and when they signal each other](../figures/hw1-q6-driver-conductor-dark.png)

- S1 means "the door is closed; the driver may start".
- S2 means "the bus has stopped; the conductor may open the door".

Initially S1=0 and S2=0, because the door has not been closed and the bus has not stopped at a station yet. Neither event has happened.

### Reading the Code Line by Line

```c
semaphore S1 = 0;  // permit to the driver after the door is closed
semaphore S2 = 0;  // permit to the conductor after the bus stops

process driver() {
    while (true) {
        P(S1);                // wait here until "door closed" arrives
        start the bus;
        drive normally;
        stop at the station;
        V(S2);                // the bus has stopped; signal the conductor
    }
}

process conductor() {
    while (true) {
        close the door;
        V(S1);                // the door is closed; signal the driver
        sell tickets;
        P(S2);                // cannot open the door until the bus stops
        open the door;
    }
}
```

Why must `P(S1)` come before "start the bus"? Putting it after would be too late: the driver might start while the door is still open. `V(S1)` comes after "close the door", meaning the closing has actually finished.

Why must `P(S2)` come before "open the door"? The driver does `V(S2)` only after stopping. The conductor can open the door only after receiving the permit, so the door is never opened while the bus is moving.

If the driver reaches `P(S1)` while the semaphore is 0, it waits there; when the conductor later does `V(S1)`, the driver continues. Conversely, if the conductor reaches `P(S2)` first, it waits until the driver stops and does `V(S2)`. Whichever process starts first, the ordering holds.

**Why is there no third semaphore?** Selling tickets can happen while the driver is driving; the problem imposes no ordering there, and the two processes do not modify shared data, so no extra semaphore is needed.

**Exam points**: S1 and S2 both start at 0; V(S1) after closing the door and P(S1) before starting; V(S2) after stopping and P(S2) before opening.

## HW1-7 Customers and Cashier

### First, the Words in This Problem

Think of a restaurant with 30 seats and one cashier. A customer takes a seat slot, eats, notifies the cashier for checkout, waits for the cashier to finish, then leaves and returns the slot.

- **Sn=30**: the restaurant has 30 "permission to enter and occupy" tokens. Each customer takes one before entering and returns it on leaving. Beyond 30, later customers wait.
- **S1**: the signal by which a customer tells the cashier "I am ready to pay".
- **S2**: the signal by which the cashier tells a customer "payment is done; you may leave".
- Sn is a **counting semaphore**: it counts down from 30 and shows how many seats remain.
- S1 and S2 are **synchronization semaphores** carrying ordering messages: the customer notifies first, then the cashier charges; only after the cashier finishes can the customer leave.
- The "pay" box in the statement's flow is understood as the customer arriving at the payment/checkout stage; then V(S1) notifies the cashier to start charging, and the customer uses P(S2) to wait for the charge to finish.

### The Original Problem

A restaurant has one cashier and allows at most 30 customers to dine at the same time. Customers and the cashier are two kinds of processes, with the workflow shown in Figure 3.1. Three semaphores S1, S2, and Sn are used, with initial values 0, 0, and 30.

(1) Complete the flowchart by filling in statements (1)-(4).
(2) Explain the roles of S1, S2, and Sn and the physical meaning of their initial values.

Customer flow: enter -> (1) -> dine -> pay -> (2) -> (3) -> V(Sn) -> leave.
Cashier flow: P(S1) -> charge -> (4) -> loop.

### Filling in the Flow

![A customer enters, takes a seat, pays, and leaves; the cashier charges after being notified](../figures/hw1-q7-customer-cashier-dark.png)

| Blank | Fill in | Why here |
| --- | --- | --- |
| (1) | P(Sn) | The customer takes a seat slot before dining. If none is free, wait. |
| (2) | V(S1) | The customer reaches checkout and tells the cashier "someone wants to pay". |
| (3) | P(S2) | The customer waits for the cashier's "payment done" signal. |
| (4) | V(S2) | After charging, the cashier tells one customer that it may leave. |

As pseudocode:

```c
semaphore S1 = 0, S2 = 0, Sn = 30;

process customer_i() {
    enter the restaurant;
    P(Sn);       // (1) take a dining slot
    dine;
    go to payment;
    V(S1);       // (2) tell the cashier that a customer is waiting
    P(S2);       // (3) wait for the cashier to finish
    V(Sn);       // return the slot before leaving
    leave;
}

process cashier() {
    while (true) {
        P(S1);   // wait here when no customer is waiting to pay
        charge;
        V(S2);   // (4) signal "you may leave"
    }
}
```

### Walking Through One Customer

Initially Sn=30, S1=0, S2=0.

1. The customer enters and does P(Sn), taking one slot; Sn goes from 30 to 29.
2. The customer dines, reaches payment, and does V(S1). This is like pressing the call bell to tell the cashier someone is here.
3. The customer does P(S2). If the cashier has not finished charging, the customer waits here.
4. The cashier does P(S1), receives the checkout notice, and starts charging; after finishing, it does V(S2), signaling "done" to the customer.
5. The customer continues past P(S2), does V(Sn), returns the slot, and leaves.

**Why are P(Sn) and V(Sn) placed there?** P(Sn) is before entering and dining, V(Sn) is before leaving. A slot is thus held from entry until departure. If V(Sn) were done right after eating, people queueing to pay would not count toward the 30, and more than 30 could enter.

**What the initial values mean**: S1=0 means no customer is waiting to pay at the start; S2=0 means no customer has finished paying and is waiting to leave; Sn=30 means there are 30 free seats and no customer occupies one yet.

**The reference answer's terminology**: S1 and S2 synchronize customers with the cashier; Sn makes customers mutually exclusive over the limited dining slots. Here "mutually exclusive" does not mean only one customer may enter; it means the total number of customers inside at any instant must not exceed 30.

## HW1-8 Precedence Graph and PV Operations

### First, the Words in This Problem

- **Statement / program segment**: S1, S2, S3, S4, S5 in this problem can be treated as five things to do.
- **Precedence relation**: one thing must finish before another. For example, `S1->S2` means "S1 must finish before S2 can start".
- **Precedence graph**: draw each thing as a box and use arrows to show what must finish first.
- **Incoming edge**: an arrow pointing into a box; it shows what that box must wait for.
- **Outgoing edge**: an arrow leaving a box; it shows whom that box must notify when done.
- **P / V**: a later action uses P to wait for a notification before starting; an earlier action uses V to send the notification when done.
- **Initial value 0**: at the start no completion notice exists, so each edge's semaphore starts at 0.

### The Original Problem

Use semaphores and P/V operations to implement the precedence relation shown in the figure.

The precedence relation is:

- S2 cannot start until S1 finishes.
- S3 cannot start until S1 finishes.
- S5 must also receive this direct notice from S1.
- S4 cannot start until S2 finishes.
- S5 cannot start until S3 finishes.
- S5 cannot start until S4 finishes.

### One Arrow Becomes One Signal

![Semaphore letters for each precedence edge, following the standard answer](../figures/hw1-q8-precedence-dark.png)

To match the reference answer, the semaphores are named as follows:

| Semaphore | Edge | Who does V | Who does P |
| --- | --- | --- | --- |
| a | S1 -> S2 | after S1 finishes | before S2 starts |
| b | S1 -> S5 | after S1 finishes | before S5 starts |
| c | S1 -> S3 | after S1 finishes | before S3 starts |
| d | S2 -> S4 | after S2 finishes | before S4 starts |
| e | S3 -> S5 | after S3 finishes | before S5 starts |
| f | S4 -> S5 | after S4 finishes | before S5 starts |

The principle is two sentences: **V at the arrow's source when it finishes; P at the arrow's destination before it starts.** Every arrow is paired this way.

In the code, `S1;` and `S2;` execute the corresponding program segments; the lowercase `a` to `f` are the six semaphores. `cobegin ... coend` means the five segments may all start trying to run at once; the actual order is enforced by P/V.

```c
semaphore a=0, b=0, c=0, d=0, e=0, f=0;

cobegin
    { S1; V(a); V(b); V(c); }
    { P(a); S2; V(d); }
    { P(c); S3; V(e); }
    { P(d); S4; V(f); }
    { P(b); P(e); P(f); S5; }
coend
```

### What Each Line Waits For and Whom It Notifies

- `{ S1; V(a); V(b); V(c); }`: S1 finishes and sends three notices: a to S2, b to S5, c to S3. S1 has three outgoing edges, hence three V operations.
- `{ P(a); S2; V(d); }`: S2 takes a before starting. If S1 has not finished, a is still 0 and S2 waits; after S2 finishes it does V(d) to notify S4.
- `{ P(c); S3; V(e); }`: S3 waits for c from S1 before starting; after S3 finishes it sends e to S5.
- `{ P(d); S4; V(f); }`: S4 waits for d from S2 before starting; after S4 finishes it sends f to S5.
- `{ P(b); P(e); P(f); S5; }`: S5 has three incoming arrows, so it must collect three notices: b from S1, e from S3, and f from S4. S5 can start only after all three P operations pass.

Why does S5 have three P operations? Because three things must finish before S5: S1, S3, and S4. Missing one P would let S5 start without waiting for that arrow's work.

The correspondence of b, c, e, f in the standard answer is exactly the table above. The letters themselves can be changed, but copying the table on the exam is the least likely to be confused with the reference answer.

**How to check the answer on the exam sheet**: count each node's incoming and outgoing arrows. The number of P operations should equal the number of incoming arrows; the number of V operations should equal the number of outgoing arrows. S1 has 3 outgoing edges, hence 3 V operations; S5 has 3 incoming edges, hence 3 P operations.

## After HW1, Remember These Points

| Problem | What it really asks you to do | The one sentence to remember |
| --- | --- | --- |
| HW1-1 | Lay out CPU and I/O on two timelines, then compute the busy fraction | A process waiting for the device cannot use the CPU; a returning high-priority process preempts |
| HW1-2 | Schedule jobs by FCFS and HRRF, compute T, W, and their averages | Turnaround is the duration from arrival to completion; the completion instant is a point on the clock |
| HW1-3 | Reverse-infer C's arrival from the average turnaround, then schedule by RR | One slot is one unit; the last boundary of a slot is the completion instant |
| HW1-4 | Find the instant when both sides are stuck and draw the resource graph | Request edge P->resource; assignment edge resource->P |
| HW1-5 | Compute Need, find a safe sequence, judge three requests | Insufficient resources and unsafe-after-allocation are two different rejection reasons |
| HW1-6 | Use two semaphores to guarantee start-after-close and open-after-stop | The waiter does P; the side that completes the condition does V |
| HW1-7 | Use Sn to cap the restaurant at 30 and S1/S2 for checkout messages | P(Sn) when taking a slot; V(Sn) when leaving |
| HW1-8 | Turn six precedence arrows into six semaphores | V at each source, P at each destination, initial value 0 |
