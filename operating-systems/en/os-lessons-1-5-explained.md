# Operating Systems Lessons 1-5: Consolidation Notes

This document and the Key Notes document divide the work: the Key Notes are a quick exam reference (definitions, tables, checklists), while this document explains causation and answers "why it is this way". If a lesson feels shaky, read that section through, close the notes, and try to restate the causal chain yourself; whatever you cannot restate is the gap.

Note: Based on the course homework reference answers (HW1 problems 1-3 and 6-8, HW3 problems 6-8). Details not made explicit in the textbook follow the general convention.

---

## 0. The Five Lessons Are One Causal Chain

```
L01 Overview (interrupts + dual mode)
  -> L02 Process/thread (the carrier of concurrency)
    -> L03 Scheduling (who gets the CPU)
      -> L04 Race conditions (why concurrency goes wrong)
        -> L05 Synchronization (setting rules with P/V)
          => L06 Deadlock (formalizing mutual waiting)
```

The causal links connect like this: the CPU must serve multiple programs, so it has to switch between them (L01); the unit of switching is the process (L02); switching on a single core means taking turns (L03); taking turns means instruction interleaving (L04); interleaving can corrupt shared data, so synchronization mechanisms are needed (L05). Deadlock in L06 is the consequence of misusing synchronization: each side holds one resource and waits for the other's.

A single core can also be "concurrent"; this is the premise of all five lessons. Concurrency means alternating progress within the same time interval; parallelism means truly running at the same instant, which requires multiple cores. True/false exam questions often target this pair.

---

## L01: The OS Stays Alive on the "Interrupt" Engine

### Why Dual Mode Must Exist

If a user program could execute any instruction, it could directly disable interrupts, change the page table base address, or write data into another process's memory. Then "multiple programs coexisting safely" would have no guarantee at all. So the CPU has two execution states: kernel mode (supervisor mode) can execute all instructions, and user mode (problem state) can execute only non-privileged instructions. Dangerous instructions (disable interrupts, set the clock, modify PSW, I/O instructions) are all confined to kernel mode.

Once modes exist, a new problem appears: a user program needs the OS's help (reading files, allocating memory), but it is in a low-privilege state; how can it get the high-privilege kernel to do the work? The only entry is interrupt or exception. A system call works like this: the user program actively executes a trap instruction; when the CPU receives it, it switches to kernel mode and transfers control to the kernel's service routine.

Four steps of a system call; write the short answer in this order:

1. The user program places the system call number and arguments into agreed registers (or pushes them onto the stack)
2. Execute the trap instruction; the CPU switches to kernel mode and saves the breakpoint and context
3. The kernel looks up the system call table by call number and transfers to the corresponding service routine
4. After execution, restore the context and return to user mode

Two points easily written backwards: the trap instruction itself executes in **user mode** (it is just an ordinary instruction that triggers a switch); argument passing also happens in user mode (step 1), and after entering kernel mode the arguments are merely consumed.

### Interrupts Are the Foundation Shared by All Five Lessons

External interrupts (I/O completion, clock) and internal interrupts (trap, page fault, division by zero) have the same effect: handing control of the CPU to the kernel. Looking ahead:

- L02's "a blocked process is woken up" is physically done by an I/O completion interrupt
- L03's "scheduling moments" include time-slice expiry (clock interrupt) and a high-priority process becoming ready (interrupt wakeup)
- In L05, P suspends a process and V wakes it, which likewise relies on the interrupt mechanism

So the sentence "the only way to enter kernel mode from user mode is interrupt or exception" is the hinge of the whole course and deserves separate memorization.

### Intuition for the Four Characteristics

| Characteristic | In one sentence | Intuition |
|---|---|---|
| Concurrency | Alternating within the same time interval | Multiple programs run on a single-core CPU, taking turns |
| Sharing | Resources can be used jointly by concurrent processes | Mutually exclusive sharing (printer, queueing) and simultaneous access (disk file, parallel reads) |
| Virtual | One physical entity maps to multiple logical counterparts | Time-division multiplexing creates a "virtual processor", space-division multiplexing creates "virtual memory" |
| Asynchrony | Processes run and stop intermittently at unpredictable speeds | This is a result of concurrency, not deliberately arranged by the OS |

"Concurrency and sharing are conditions for each other" often appears in true/false questions. The two multiplexing directions of virtualization are frequent fill-in-the-blank items: the CPU uses time division (round-robin time slices), memory uses space division (partitioning and paging).

### Why Microkernels Are Slow

A microkernel moves services such as the file system and drivers out of the kernel; the services a process needs live in user-mode server processes. Thus every service use requires: user mode -> kernel (message sent in) -> service process -> kernel (result sent back) -> user mode. Multiple mode switches plus message copying are much slower than a function call in a monolithic kernel. What it buys is reliability (a crashing service does not affect the kernel) and portability.

### Self-Test After Closing the Notes

1. Why does system call argument passing happen in user mode?
2. Without dual mode, would the promise of "concurrency" still hold? Where exactly does it break?
3. On which exact path does a microkernel's performance loss occur?

---

## L02: A Process Is "a Program in Execution + All Its Memory"

### Why the PCB Is the Sole Indicator

A program is a static sequence of instructions on disk; once it runs, it produces a mass of dynamic information: where the PC points, what is in the registers, which files are open, which resources are held. This information needs somewhere to live, and that place is the PCB (Process Control Block).

Process entity = PCB + program segment + data segment. The essence of creating a process is building a PCB; the essence of terminating one is reclaiming its PCB. Saying "the PCB is the sole indicator of a process's existence" means: the OS sees no "programs", only PCBs and the memory they point to.

The PCB stores four kinds of information; among them, "processor state" (general registers, PC, PSW, stack pointer) is exactly the "context" discussed in L03, and these are what get saved and restored when switching processes.

### State Machine: Deriving Three Impossibilities from "Active/Passive"

Five states: new, ready, running, blocked, terminated. There are only five transitions:

```
Create --admit--> Ready --schedule--> Running --exit--> Terminated
                ^              |
                |              | request I/O, wait for resource (active)
           event occurs (passive) v
                +---------- Blocked
```

Memorizing the five transitions is easy to forget; try another angle: among the five transitions, only one is decided by the process **itself**, namely "Running -> Blocked" (the process actively requests I/O or waits for an event). The other four are all decided by the outside world (scheduler, interrupts). From this perspective you can derive the three "impossibilities" yourself:

1. **Blocked -> Running is impossible**: a blocked process is not on the CPU, so nobody can act "actively" for it; an event occurring can only make it ready, after which it waits for scheduling.
2. **Ready -> Blocked is impossible**: a ready process is likewise not on the CPU; it cannot even perform the action of "requesting a resource".
3. **A blocked process cannot be scheduled**: scheduling can only choose from the ready queue.

"Running -> Ready" has two triggers: time slice expiry, or preemption by higher priority. Both are passive deprivation.

### Threads: Splitting "Scheduling" from "Resources"

A process carries two things at once: resource allocation + scheduling. But the granularity of these two does not match: an application often has multiple execution streams sharing the same address space; if every execution stream were a full process, switching would require changing the page table and flushing the TLB, which is too expensive. The thread is the result of splitting them apart: the process remains the resource allocation unit, and the thread becomes the CPU scheduling unit.

Threads in the same process share: address space, global variables, open files. Private: thread ID, register set (including PC), stack. The three private items are exactly what an "execution stream" needs, and the shared items are exactly "resources".

The reason a single blocking user-level thread (ULT) blocks the whole process is worth going through once: the kernel cannot see user-level threads at all; it only manages processes. When some thread makes a blocking system call (such as reading a file), the kernel thinks "this process is going to block", so the entire process (including other user-level threads still running) is suspended. Kernel-level threads (KLT) do not have this problem, because the kernel knows each thread exists and can block only the one in trouble. The cost is that a KLT switch must trap to the kernel, slower than a pure user-mode ULT switch.

Threads have no suspended state (suspension is a process-level medium-term scheduling concept); they have only ready, running, blocked.

### Self-Test After Closing the Notes

1. Use the "active/passive" perspective to explain why ready cannot directly become blocked.
2. What causes the two facts "ULT switching is fast" and "one ULT blocking blocks all"?
3. What is the relationship between the "processor state information" in the PCB and the "context" of L03?

---

## L03: Three Groups of Scheduling Concepts

### The Cost of Context Switching

Switch = save the old process's context to its PCB -> change state, move queue -> select a new process -> restore context from the new process's PCB.

The overhead has two parts: direct overhead is register save/restore and queue operations; indirect overhead is the cold start of the new process's cache and TLB, which is often larger. This explains why RR's time slice cannot be too small: the more switches, the larger the share of indirect overhead.

A pair of concepts easily confused: a mode switch (user <-> kernel) does not necessarily cause a process switch (a system call switches to kernel mode and back, with the process unchanged); a process switch is always accompanied by a mode switch.

### The Metric Family: One Relation Remembers Three Definitions

Turnaround time T = completion time - submission time. It consists of two parts: T = service time + waiting time. Waiting time is again split in two places: backing-queue waiting before entering memory, and waiting in the ready queue.

Weighted turnaround W = T / service time. Why divide? Turnaround time is "unfairly favorable" to long jobs: a long job with turnaround 120 minutes sounds normal, while a short job dragged to 60 minutes is already terrible. After dividing by service time, W measures "for each 1 minute of actual running, how many minutes were you dragged through the system". W >= 1; the closer W is to 1, the less the job waited.

When solving problems, compute both averages: average turnaround = sum(T)/n, average weighted turnaround = sum(W)/n; missing one loses points.

### The Algorithm Family: A "Patch Chain"

The seven algorithms are not parallel alternatives; they form a patch chain. Once you understand the motivation for each patch, you remember the advantages and disadvantages:

```
FCFS (fair but bad for short jobs)
  -> SJF/SPF (theoretically shortest average turnaround, but requires knowing runtime in advance; long jobs starve)
        -> HRRN (patched with response ratio R = 1 + wait/service: no advance knowledge needed,
                  the longer the wait the larger R; long jobs eventually get in, no starvation)
              (but HRRN must recompute R for all waiting jobs at every scheduling decision, high overhead)

RR (fast response, fair, no starvation, but the choice of q is a dilemma)
  -> Multilevel feedback queue (multiple queues + increasing time slices, balances response and turnaround,
                                no advance knowledge needed, cost is complex implementation)
```

The mechanism behind HRRN's freedom from starvation: waiting time w grows without bound while service time s is fixed, so R = 1 + w/s must eventually exceed that of every other job at some point. Long jobs need no advance knowledge and will not starve; the cost is recomputing at every decision.

RR's q: too large degenerates to FCFS (response is no longer fast), too small makes switching overhead too large a share (less effective work time). A q slightly larger than one interaction is reasonable.

Four rules of the multilevel feedback queue: queue priority decreases and time slice increases; a new process enters the tail of queue level 1; if not finished after its time slice, it is demoted; lower queues are scheduled only when higher queues are empty.

### Four High-Frequency Pitfalls (Directly Tied to HW1-1/2/3)

1. **Mark the preemption point**. In HW1-1 the preemption point is at t=50 (A's I/O ends, its priority is higher, it deprives B). The non-preemptive answer is completely different.
2. **Device queueing creates CPU idle intervals**. The 80-90 and 100-120 CPU idle intervals in HW1-1 come from C's I/O request queueing behind B. When the device is busy the CPU may have nothing to do; these two intervals cannot be counted as busy.
3. **HRRN's waiting time is calculated up to the "current scheduling moment"**. At decision 2 at t=12:00, J2 has waited 110 minutes (12:00-10:10), not its final waiting time.
4. **Weighted turnaround is a ratio, not minutes**; "start running time" and "submission time" are two different numbers.

HW3-7 adds a fifth trap: in a two-level system, "time entering memory" and "start running time" must be written separately. Job scheduling (high level) decides who enters memory, process scheduling (low level) decides who in memory gets the CPU; the two levels can produce different winners: J2 enters memory first, but J3 enters later and is shorter, so SPF lets J3 run first.

HW3-8's dynamic priority design (`priority = nice + a*cpuTime - b*waitTime`, a, b > 0) is the exam-paper version of the "aging" idea: running more pays a price (priority number increases), waiting more gets compensation (priority number decreases). waitTime grows without bound, so any process eventually becomes the one with the smallest priority number, and starvation is eliminated. The coefficients must be strictly positive: if a=0 there is no penalty for occupying the CPU; if b=0 waiting gets no compensation and starvation remains.

### Self-Test After Closing the Notes

1. From FCFS to the multilevel feedback queue, which specific defect of the previous algorithm does each patch fix?
2. Why is cache/TLB cold start indirect overhead? How does it affect the lower bound on time slice q?
3. In HW3-7, how far apart are J2's memory-entry time and start-running time? Where does the difference come from?

---

## L04: Race Condition = Interleaving Breaks an Invariant

### The Smallest Sample of the Problem

`count++` is three instructions at the machine level:

```
load  R1, count    // read
add   R1, 1        // add
store count, R1    // write
```

Two processes each execute count++ once; ideally count increases by 2. But the scheduler may switch away between any two instructions, for example:

```
P1: load  (reads 5)     count = 5
P1: add   (R1 = 6)
     -- switch to P2 --
P2: load  (reads 5)     count = 5
P2: add   (R1 = 6)
P2: store (count = 6)
     -- switch back to P1 --
P1: store (count = 6)   <- P1's update is overwritten
```

count increased by only 1; this is a lost update. The fault is not in any single instruction but in the fact that the "read-modify-write" whole may be cut apart in the middle.

### Critical Sections and the Four Criteria

Critical resource: a resource that only one process may use at a time. Critical section: the code segment that accesses the critical resource. Four sections: entry section (check and lock), critical section, exit section (unlock), remainder section.

Four criteria for synchronization mechanisms:

| Criterion | Nature | Consequence of violation |
|---|---|---|
| Idle lets in | Hard requirement | Resource waste |
| Busy waits | Hard requirement | Mutual exclusion fails (most serious) |
| Bounded waiting | Hard requirement | Starvation |
| Yield while waiting | "Better" requirement | Busy waiting wastes CPU |

The first three are "must", the fourth is "best". All pure software methods and hardware instruction methods (TSL, Swap, CAS) satisfy the first three but not the fourth (busy waiting). This "all fail the fourth" statement appears repeatedly in multiple-choice and true/false questions.

### Where Each of the Four Software Methods Dies

This is the part of the lesson most worth understanding: the four methods do not fail randomly; each violates exactly one criterion.

| Method | Approach | Where it dies |
|---|---|---|
| Single flag | turn records "whose turn it is now" | Idle lets in: must strictly alternate; if the other does not enter, you can never enter |
| Two flags, check first | Check the other's flag, then set your own | Busy waits: both check at the same time, see the other has not entered, both set and both enter |
| Two flags, set first | Set your own flag, then check the other's | Bounded waiting: both set at the same time, deadlock each other, neither can enter |
| Peterson | flag + turn (turn = yielding to the other) | Yield while waiting: satisfies the first three, but the while loop busy waits |

The distinction between single flag and two flags is worth analyzing: the single flag's turn is "permission" (only when it is your turn may you enter), while the two flags' flag is "intention" (I want to enter). Check-then-set = there is a gap between check and set; set-then-check = intentions are honest but mutual yielding leads to deadlock. Peterson uses turn as the "final arbiter" and inserts it into that gap.

### Common Limitation of Hardware Methods

Disabling interrupts only applies to single processors (on multicore, other cores keep executing), and disabling interrupts is a privileged instruction unusable by user programs. TSL/Swap/CAS are atomic instructions and support multiprocessors, but spin waiting does not release the CPU and likewise fails yield while waiting. They compress "check + set" into one instruction, closing the gap so mutual exclusion holds, but the waiting method is still busy waiting.

### Self-Test After Closing the Notes

1. What is the necessary condition for a lost update to occur? (Hint: not "two processes", but "the middle of read-modify-write can be switched away from")
2. Where exactly is the race window of two flags, check first, between which two instructions?
3. Why does Peterson satisfy bounded waiting but not yield while waiting? On which statement does the waiting happen?

---

## L05: P/V Is a "Permission" Accounting System

### The Physical Meaning of the Semaphore Value (One Table Settles Everything)

A record-type semaphore is an integer value plus a waiting queue, modifiable only atomically by P (wait) and V (signal):

- P: value decreases by 1; if the result is < 0, the process blocks and joins the queue
- V: value increases by 1; if the result is <= 0, wake one process from the queue

So the meaning of value has two ranges:

| value | Meaning |
|---|---|
| > 0 | value "permissions" remain available to issue |
| = 0 | permissions are exactly used up, nobody is queued |
| < 0 | there are \|value\| processes queued waiting for permission |

This table directly yields all initial-value questions: **initial value = number of permissions available at the initial moment**. A mutex initially has 1 "enter the critical section" permission, so mutex = 1; a synchronization semaphore represents "the number of times some event has occurred", and initially the event has not occurred, so = 0; a resource semaphore represents "the number of remaining resources", so initial value = total resources (such as n empty buffer slots, or 30 restaurant seats).

P may block, V never blocks. When V happens before P, the signal is "stored" in value and not lost; this is why synchronization semaphores work.

### Three Patterns and Their Initial Values

| Pattern | Semaphore role | Initial value | Where P goes | Where V goes |
|---|---|---|---|---|
| Mutual exclusion | mutex | 1 | Before the critical section | After the critical section |
| Synchronization | One per "ordering relation" | 0 (initial message count is 0) | Before the waiting party's action | After the occurring party's action |
| Precedence graph | One per edge | All 0 | At the start of the successor node (per incoming edge) | At completion of the predecessor node (per outgoing edge) |

The precedence graph is a purely mechanical question: number of P operations at a node = in-degree, number of V operations = out-degree, number of semaphores = number of edges. HW1-8 also gives a bonus insight: when an edge is logically redundant (an indirect path already guarantees the order), omitting it causes no error; but omitting a non-redundant edge causes the successor to execute early. The standard approach is still one semaphore per edge, faithful to the original graph.

### Producer-Consumer: Why the P Order Cannot Be Reversed

Standard form: `P(empty); P(mutex); put; V(mutex); V(full);`

The deadlock mechanism of the counterexample `P(mutex); P(empty);`, step by step:

1. The buffer is full (empty = 0); the producer does P(mutex) first and acquires the lock
2. Then P(empty): decrements by 1 to -1, the producer blocks, **still holding mutex**
3. The consumer wants to take an item; P(full) passes (items exist), but P(mutex) cannot pass (the lock is held by the producer in step 2)
4. The producer waits for an "empty slot", which requires the consumer's V(empty); the consumer waits for the "lock", which requires the producer's V(mutex). Both wait for each other: deadlock

The key step is step 2: **blocking does not release locks already held**. The P operation has no semantics of "conveniently returning mutex", so the resource semaphore must come before mutex, ensuring "claim the resource first, then enter the critical section; if the resource is unavailable, do not hold the lock".

The order of V operations does not matter (both V(mutex); V(full) and V(full); V(mutex) are correct), because V does not block; returning the lock first or announcing the product first is only a different accounting order.

### One-Sentence Key Points for Two Classic Variants

- **Readers-writers (reader-priority version)**: the first reader takes the write lock and the last reader releases it; rcount records "the current number of readers", and rcount itself must be protected by mutex. In this version writers may starve.
- **Dining philosophers**: the root cause of deadlock is the symmetric strategy "everyone picks up the left chopstick first". Four solutions: limit to four people, odd/even different order, AND semaphore taking both at once, lock the chopstick-pickup action. The exam tests the idea and why it breaks deadlock (breaking "request and hold" or breaking symmetry).

### Three-Step Problem-Solving Method + Two Checks

1. **Find relationships**: who is the producer, who is the consumer, which "A must precede B" relations exist, which resources are critical. Draw all ordering relations as arrows.
2. **Set semaphores**: one synchronization semaphore per ordering relation (initial value 0), one mutual exclusion semaphore per critical resource (initial value 1), one resource semaphore per capacity (initial value = capacity).
3. **Place operations**: P goes before "must wait for this event", V goes after "this event is complete". Resource semaphores go before mutex.

Two checks: the P and V operations of every semaphore appear in pairs; every synchronization semaphore's V is in another process (a synchronization semaphore that V's and P's itself is a no-op).

### Self-Test After Closing the Notes

1. When semaphore value = -3, execute V once more: what does value become? Is any process woken?
2. In producer-consumer, if the P order is reversed, what are the four steps of the deadlock chain? What is each stuck party waiting for?
3. In the HW3-6 commander problem, why are the two synchronization semaphores initialized to 1 rather than 0? (Hint: before the first command is issued, the "confirmation" event has not happened, but the commander must be able to issue the first command. Think "prepaid permission".)

---

## Three Hidden Threads Across Lessons

1. **Every switch originates from an interrupt**. L01 establishes the "only entry"; L02's wakeup, L03's scheduling moments, and L05's suspend/wakeup are all physically driven by interrupts.
2. **Active and passive**. In the state machine, only "Running -> Blocked" is the process's own decision; scheduling, preemption, and wakeup are all decided by the outside world. When unsure whether a transition is legal, ask "who performs this action".
3. **Correctness under interleaved execution**. L04 points out the problem (invariants broken by interleaving), L05 gives the mechanism (encoding waiting as semaphores), and L06 will give the consequence of mechanism failure (mutual waiting forming a cycle). Database locking protocols and the TCP state machine in networking use the same line of thinking.

---

## Practice

Convention: Group A 8 minutes (1 minute per question), then check the answers. Group B 35 minutes, Group C 30 minutes. Groups B and C are comprehensive exercises; complete them independently first.

### Group A (L1-L2, 8 Questions)

1. True/False: The time-division multiplexing aspect of virtualization is used to construct a virtual processor, and space-division multiplexing is used to construct virtual memory.
2. Multiple choice: The main reason a microkernel OS performs poorly is ( )
   A. Too few kernel functions  B. Frequent mode switches and message passing  C. Cannot support multiprocessors  D. Hard to maintain
3. Multiple choice: When a process changes from running to blocked, the trigger is ( )
   A. Scheduler  B. The process itself  C. Clock interrupt  D. Another process
4. Fill in: The four typical events for creating a process are ________, ________, ________, ________.
5. True/False: In RR scheduling, the smaller the time slice, the shorter the average turnaround time is guaranteed to be.
6. Multiple choice: Thread switching within the same process is faster than process switching mainly because ( )
   A. No need to save registers  B. No address space switch, no need to flush the TLB  C. No PCB needed  D. Threads have higher priority
7. Fill in: Among the four criteria for synchronization mechanisms, the one not satisfied by pure software methods and hardware instruction methods such as TSL is ________.
8. Fill in: A record-type semaphore S.value = -3 means ________ processes are in the waiting queue; executing V(S) once now changes S.value to ________ and wakes ________ process(es).

### Group A Answers (Check After Finishing)

1. True. Time division corresponds to the CPU (virtual processor), space division to memory (virtual memory).
2. B. Services live in user-mode server processes; each request crosses user mode <-> kernel mode and passes messages.
3. B. Running -> Blocked is the only one of the five transitions triggered by the process itself (actively requesting I/O or waiting for an event).
4. User login, job scheduling, system providing a service, application request (such as fork).
5. False. If the time slice is too small, context switches increase sharply and the switching overhead (including cache/TLB cold start) becomes too large a share, making average turnaround worse.
6. B. Threads in the same process share the address space; switching does not need to change the page table or flush the TLB. Registers still need save/restore (A is wrong).
7. Yield while waiting. They all busy wait.
8. 3; S.value becomes -2; wakes 1. After V adds 1, the value is still <= 0, meaning people remain in the queue.

### Group B (L3, 3 Questions, 35 Minutes)

**B1 (12 minutes)** A multiprogramming system limited to two jobs; job scheduling is FCFS, process scheduling is SPF (shortest process first). Four jobs (arrival time, estimated runtime):

| Job | Arrival | Runtime |
|---|---|---|
| J1 | 10:00 | 40 min |
| J2 | 10:10 | 25 min |
| J3 | 10:20 | 10 min |
| J4 | 10:25 | 15 min |

Find each job's memory-entry time, start-running time, finish time, turnaround time, weighted turnaround time, and both averages. Note: memory-entry time and start-running time must be listed separately.

**B2 (12 minutes)** Three processes A, B, C are in memory, with priority A > B > C, preemptive priority scheduling, and the same I/O device (FCFS queue when busy), ignoring system overhead:

| Process | Segment 1 | Segment 2 | Segment 3 |
|---|---|---|---|
| A | compute 10 ms | I/O 20 ms | compute 10 ms |
| B | compute 30 ms | I/O 20 ms | compute 10 ms |
| C | compute 10 ms | I/O 25 ms | compute 5 ms |

Draw Gantt charts for the two timelines of CPU and device, mark all preemption points and CPU idle intervals, and calculate each process's completion time and the CPU utilization.

**B3 (11 minutes)** Precedence relations: S1 -> S2, S1 -> S3, S1 -> S6, S2 -> S4, S3 -> S5, S4 -> S6, S5 -> S6.

(1) Set up semaphores and write the execution skeleton of the six processes with P/V, explaining which edge each semaphore corresponds to and its initial value.
(2) Removing which edge still leaves all precedence constraints satisfied? Explain why.
(3) What happens if the P/V for S4 -> S6 is omitted?

### Group C (L4, 2 Questions, 30 Minutes)

**C1 (18 minutes)** The consumer-producer code below compiles; the buffer capacity is 5. Find all errors, explain the consequence of each error (under what conditions something goes wrong, and what goes wrong), and give a corrected version.

```c
semaphore empty = 1, full = 5, mutex = 1;

consumer() {
    while (1) {
        P(mutex);
        P(full);
        take product;
        V(empty);
        V(mutex);
        consume;
    }
}

producer() {
    while (1) {
        produce product;
        P(mutex);
        P(empty);
        put product;
        V(full);
        V(mutex);
    }
}
```

Follow-up 1: If empty's initial value is changed to 1 (nothing else changed), is the program still correct? How do you evaluate correctness and efficiency respectively?
Follow-up 2: In consumer, does swapping the order of `V(mutex)` and `V(empty)` cause a problem?

**C2 (12 minutes)** Round-robin (q = 1) system, convention "at the same instant, process arrival events first, then time-slice expiry events". Thread A arrives at t=0 (start of time unit 1), B at t=1, and C's arrival time is unknown. The schedule is:

| Time unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| RR | A | B | A | B | C | B | C |

The average turnaround time is known to be 4.0.

(1) Derive C's arrival time backwards, showing the equation setup.
(2) Explain why unit 2 is B rather than A: at t=1, A has 1 unit of work remaining.
(3) Explain why unit 5 is C: what happens at t=4, and by what rule is C chosen for the CPU?

Grading points: for scheduling problems, Gantt chart intervals, preemption points, idle intervals, and the two averages each carry a point; for P/V problems, initial values, placement, direction, and pairing checks each carry a point.
