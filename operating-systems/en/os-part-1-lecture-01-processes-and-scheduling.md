# OS Part 1 · Lecture 01: Processes and Scheduling

## Course Map

The four homework sets contain 30 problems in total; the final exam draws 9 of them. Part 1 follows the OS resource-management pipeline and has 6 lectures:

| Lecture | Module | Problems covered | Core question |
| --- | --- | --- | --- |
| 1 | Processes and scheduling | HW1-1/2/3, HW3-7/8 | Who gets the CPU next |
| 2 | Deadlock and Banker's algorithm | HW1-4/5 | Who waits for whom |
| 3 | PV synchronization | HW1-6/7/8, HW3-6 | How semaphores enforce order |
| 4 | Memory management | HW2-1 to 2-8 | How a logical address becomes a physical one |
| 5 | I/O and disks | HW3-1 to 3-5 | How data enters memory and how the head moves |
| 6 | File systems | HW4-1 to 4-6 | Where files live and how to find them |

Each lecture ends with a practice set. Finish it before moving on.

## 1. What the OS Is Busy With

The OS provides abstractions to the layers above (processes, virtual memory, files, sockets) and divides the CPU, memory, disk, and NIC among those abstractions below. The scheduler manages the scarcest of these resources: the CPU.

A concrete number: a laptop usually has a few hundred processes running and only a dozen or so logical cores. If 800 processes compete for 16 cores, each gets about 1/50 of a core on average. The system still feels responsive because each process runs for a short stretch, is switched out, and continues when its turn comes again. This "handing over" is the subject of this lecture.

A **process** is one execution instance of a program. A program is a recipe; a process is the meal being cooked from it. A process owns its address space, open-file table, register context, and PID.

A **thread** is the basic unit of CPU scheduling. Threads in the same process share the address space and file table, so switching is cheaper than between processes. HW1-3 is about thread scheduling; the rules are the same as process scheduling, but the scheduled object is lighter.

Modern parallels:

- Chrome's Site Isolation puts different sites in different processes, so one crashed page does not take down the whole browser.
- A Docker container is a process plus namespaces (isolated views) and cgroups (resource limits). Unlike a virtual machine, it shares the host kernel.
- Java 21 virtual threads and Go goroutines are lightweight threads implemented by the runtime; many goroutines are multiplexed onto a few OS threads. This is the modern version of the "two-level scheduling" in HW3-7.

## 2. Process States: Ready Is Not Blocked

![Process state transitions](../figures/os-process-states-dark.png)

- **Ready**: everything is in place except the CPU.
- **Running**: holding the CPU.
- **Blocked**: waiting for I/O or an event; giving it the CPU would not help.

"Blocked processes are not in the ready queue" is the single most important sentence for HW1-1. The CPU picks only from the ready queue and never stops to wait for a blocked process.

## 3. Multiprogramming: CPU and Device Are Two Parallel Timelines

Single-program operation: while A does I/O, the CPU idles. Multiprogramming: while A waits for I/O, the CPU immediately goes to B. The CPU timeline and the device timeline advance at the same time.

Think of a stall that sells only fried rice: one wok (the device) and one cook (the CPU). A's rice is steaming in the wok (I/O) while the cook stir-fries B; neither blocks the other. There is only one wok, so whoever takes it keeps it until done, and later customers queue.

The whole rule set of HW1-1 is three lines:

1. The CPU always goes to the highest-priority ready process (A > B > C).
2. When a higher-priority process moves from blocked to ready, it immediately preempts the running lower-priority process.
3. There is one I/O device. It is not preemptable and serves first-come first-served (FCFS).

![HW1-1 CPU and I/O Gantt chart](../figures/hw1-q1-gantt-dark.png)

Unpacking the first 60ms:

| Time | CPU | Device | What happens |
| --- | --- | --- | --- |
| 0 ~ 20 | A | idle | A's first computation |
| 20 ~ 50 | B | A | A goes to 30ms of I/O; the CPU goes to B |
| 50 ~ 60 | A | idle | A's I/O ends and A becomes ready; A's priority is higher than B's, so A preempts B; A finishes segment 2 and completes at 60 |

Two things happen at t = 50: A's I/O completes, and A preempts B. Miss this preemption point and the rest of the chart is wrong. The 60 to 140 stretch is left for the exercises; the method is the same.

Event-driven method:

1. Sort every event that can change a state by time: end of a CPU segment, I/O completion, process arrival.
2. At each event, change states (running -> blocked, blocked -> ready, running -> done).
3. On an I/O completion, first put the head of the device queue on the device (FCFS, non-preemptive).
4. Then choose a process from the ready queue according to the algorithm (a preemptive algorithm must re-choose after every event).
5. Record this stretch of CPU and device occupancy in the table.

Modern parallel: the Node.js main thread has a single event loop but does not stall on a network request, because the waiting is handed to libuv's thread pool; the CPU timeline is not wasted.

## 4. Four Metrics

| Metric | Formula | Meaning |
| --- | --- | --- |
| Turnaround time T | completion time - arrival (submission) time | How long the job stayed in the system, including waiting + running |
| Weighted turnaround time W | T ÷ service time | Dimensionless, >= 1; how many times slower than its own runtime |
| Average turnaround time | ΣT ÷ n | Needed by HW1-2, HW1-3, HW3-7 |
| Average weighted turnaround time | ΣW ÷ n | Needed by HW1-2, HW3-7 |
| CPU utilization | CPU busy time ÷ total time | Total time from the first process starting until all finish |

Why weighted turnaround matters: a 25-minute job dragged to 180 minutes has W = 7.2; a 120-minute job dragged to 130 minutes has W ≈ 1.08. Average turnaround is too coarse a signal; weighted turnaround shows how badly short jobs are treated.

## 5. Scheduling Algorithms

### 5.1 FCFS (First-Come First-Served)

Queue in arrival order; the head runs to completion before anyone else. Simplest to implement, and no starvation. The drawback: a long job at the front makes every short job behind it wait, which is the convoy effect.

In the FCFS result of HW1-2, J3 runs only 25 minutes but is dragged to 180, giving W = 7.2. That is the convoy effect.

Modern parallels: printer queues, batch job queues, consuming a Kafka partition in offset order.

### 5.2 SJF / SPF (Shortest Job/Process First)

Pick the job or process with the shortest estimated runtime each time. When all jobs arrive together, it is optimal for average turnaround.

Two costs: the runtime must be known or estimated in advance, and long jobs may never be scheduled (starvation).

The process scheduling in HW3-7 is SPF: it chooses the shorter of the two jobs already in memory. Jobs in the backing queue are not eligible yet.

Modern parallel: Envoy's Least Request load balancing, which sends a request to the instance with the fewest queued requests.

### 5.3 HRRF (Highest Response Ratio First)

Response ratio R = (waiting time + service time) ÷ service time = 1 + waiting time ÷ service time.

At every scheduling decision, recompute R for every waiting job at the current time and pick the largest.

It balances two concerns: a short job has a large R (the SJF tendency), and a long wait also grows R (the seed of aging), so long jobs do not starve. The cost is recomputation at every decision.

Using the decision point in HW1-2: at 12:00, J2 has waited 110 minutes and J3 has waited 95 minutes:

- R(J2) = (110 + 60) / 60 ≈ 2.83
- R(J3) = (95 + 25) / 25 = 4.80

J3 has the higher response ratio, so J3 runs first at 12:00. HRRF's average turnaround of 145 beats FCFS's 156.67, but J2's own W rises from 2.83 to 3.25: the improvement in the average is paid for by an individual job.

### 5.4 Priority Scheduling (Used by HW1-1)

Give each process a priority and pick the highest (or the smallest priority number) each time. It may be preemptive or non-preemptive.

The problem: static priorities can starve. If high-priority processes keep arriving, a low-priority process may never run.

Modern parallels: Windows' 32 priority levels (0-31), where the foreground window and I/O completion get temporary boosts; Linux's nice values from -20 to 19 (smaller is higher priority) and the real-time classes SCHED_FIFO / SCHED_RR; Kubernetes PriorityClass, which lets a high-priority Pod preempt a lower-priority one.

### 5.5 Round Robin (RR)

The ready queue is FIFO. The head runs for one time slice q; if it is not finished, it goes to the tail and the next process runs.

If q is too large, RR degenerates into FCFS. If q is too small, context-switching overhead dominates. Modern time slices are usually milliseconds while a switch itself takes microseconds.

HW1-3 has a convention trap: when an arrival and a time-slice expiry happen at the same moment, who enters the queue first? The problem says "if the scheduling algorithm allows, each newly arrived thread starts running immediately at its arrival time", so arrivals are processed before expiries: a newly arrived thread goes ahead of the preempted one.

Modern parallels: Nginx's default upstream round robin, Kafka partition round-robin assignment, DNS round robin.

### 5.6 Dynamic Priority: Aging (HW3-8)

`priority = nice + a × cpuTime - b × waitTime`, with a > 0, b > 0; a smaller priority number means higher priority.

- While running: cpuTime increases by 1 per tick and waitTime is cleared. The priority number grows, making the process less favored and preventing it from monopolizing the CPU.
- While ready: cpuTime is cleared and waitTime increases by 1 per tick. The priority number shrinks, making the process more favored the longer it waits.
- waitTime can grow without bound, so regardless of the nice gap, the number eventually becomes the smallest and the process cannot starve. This is aging.

The variable name `nice` comes from Unix. Linux still has the `nice` command, with values from -20 to 19.

Modern parallels: Linux CFS uses vruntime to record how much weighted runtime each process has accumulated and always picks the smallest vruntime, so a process that slept a long time naturally comes back near the front. Since Linux 6.6 (October 2023), ordinary process selection uses EEVDF; weights and vruntime remain. What changed is "whom to pick"; aging itself did not change.

### 5.7 Two-Level Scheduling (HW3-7)

A job passes through two gates:

| Scheduling | Controls | Queue | Setting in this problem |
| --- | --- | --- | --- |
| Job scheduling (high-level) | Backing jobs -> entering memory | Backing queue | FCFS, at most 2 jobs in memory |
| Process scheduling (low-level) | Ready jobs in memory -> CPU | Ready queue | SPF |

So "time entering memory" and "start time" are different columns: J2 enters memory at 10:05 but reaches the CPU only at 10:45.

Modern parallels: the Kubernetes scheduler decides which node a Pod goes to (admission), then kubelet and the node OS arrange processes within the node; on a supercomputer, Slurm places jobs on nodes and the OS schedules within a node.

## 6. Exam Format

| Problem | Type | Steps that must appear on the answer sheet | Where points are lost |
| --- | --- | --- | --- |
| HW1-1 | Preemptive priority + I/O | Two timelines for CPU and device (or a Gantt chart); preemption points; total time; busy time; utilization | Missing a preemption; missing device queuing; counting idle CPU as busy |
| HW1-2 | FCFS / HRRF | Compute R at each decision; table of start, completion, T, W; the two averages | Using the final waiting time for R; forgetting to divide by service time for W |
| HW1-3 | RR reverse inference | Half-open interval [k-1, k); set up the T equation; state the enqueue convention | Guessing the arrival time; treating completion as k-1; unclear convention |
| HW3-7 | Two-level scheduling | Five columns: entering memory, start, finish, T, W | Writing entering memory as start time; letting SPF choose outside memory |
| HW3-8 | Dynamic priority | Formula; sign argument for a and b; role of waitTime | Writing only cpuTime; reversing the coefficients or setting them to 0 |

## 7. Modern Scheduler Comparison

| System | Mechanism | Corresponds to |
| --- | --- | --- |
| Linux | CFS (vruntime + red-black tree) -> EEVDF since 6.6; nice weights | Aging, weighted round robin |
| Windows | 32 priority levels; foreground window and I/O completion get boosts | Dynamic priority |
| macOS / iOS | QoS classes (userInteractive / userInitiated / utility / background), App Nap | Priority + power-saving demotion |
| Kubernetes | requests / limits -> cgroup cpu.weight and cpu.max; exceeding the limit causes throttling | Quotas, two-level scheduling |
| Go / Java | Runtime schedulers for goroutines and virtual threads (M:N) | Two-level scheduling |

## 8. Practice

### Set A (L1-L2, one minute each)

1. True or false: a blocked process is still waiting for the CPU.
2. Fill in: turnaround time T = ______; weighted turnaround time W = ______.
3. Choose: which algorithm most easily starves long jobs? A. FCFS B. HRRF C. SJF D. RR
4. True or false: the smaller the RR time slice, the lower the context-switching overhead.
5. Fill in: the response ratio of HRRF is R = ______ = 1 + ______.
6. Choose: in preemptive priority scheduling, a low-priority process is running when a high-priority process completes its I/O. The high-priority process becomes ( ) and then ( ).
   A. running; keeps waiting B. ready; preempts the CPU immediately C. blocked; waits for I/O D. ready; waits for the current time slice to expire

Set A answers: 1 false; 2 completion - arrival, T ÷ service time; 3 C; 4 false; 5 (waiting + service) ÷ service, waiting ÷ service; 6 B.

### Set B (L3, 15 minutes)

1. Three processes A, B, C share one I/O device. Priority A > B > C, preemptive priority scheduling. Execution profile:
   - A: compute 10ms -> I/O 20ms -> compute 10ms
   - B: compute 30ms -> I/O 20ms -> compute 10ms
   - C: compute 10ms -> I/O 20ms -> compute 10ms

   All three arrive at t = 0. Draw two-row Gantt charts for the CPU and the device and compute CPU utilization.

2. A single-program batch system has three jobs:

   | Job | Submission time | Runtime |
   | --- | --- | --- |
   | J1 | 8:00 | 100 min |
   | J2 | 8:10 | 40 min |
   | J3 | 8:30 | 20 min |

   Schedule them with FCFS and HRRF. For each job give start, completion, turnaround, and weighted turnaround, plus the two averages.

3. RR with q = 1; arrival and service times:

   | Thread | Arrival | Service |
   | --- | --- | --- |
   | A | 0 | 2 |
   | B | 1 | 3 |
   | C | 3 | 1 |
   | D | 6 | 2 |

   Under the convention "process arrivals before time-slice expiries at the same instant", write the schedule (time units starting at 1) and the average turnaround time.

### Set C (L4, 20 minutes)

In a single-program batch system, four threads A, B, C, D arrive at 0, 1, a, 7 with service times 2, 3, 1, 3. C arrives before B finishes. Under FCFS the average turnaround time is 2.75.

(1) Find C's arrival time a.
(2) Using that arrival time, switch to RR (q = 1) with the "arrivals first" convention. Write the schedule and the average turnaround time.
(3) Switch to the "preempted thread enters first" convention. What is the average turnaround time? At which instant do the two conventions differ?

The answers to Sets B and C are omitted: work them out independently, then check the steps against the reference solutions for the original homework problems.
