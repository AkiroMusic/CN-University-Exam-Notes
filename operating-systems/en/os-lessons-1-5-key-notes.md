# Operating Systems Lessons 1-5 Key Notes

Note: Based on the course homework reference answers (HW1 problems 1-3, 6-8). Details not explicitly stated in the textbook follow the general convention.

## 0. Where the Five Lessons Sit on the Exam

| Lesson | Topic | Main thread | Exam format | Related homework |
|---|---|---|---|---|
| L01 | Overview | What the OS manages, how it interacts with hardware | Multiple choice, fill-in-the-blank, true/false | No direct correspondence |
| L02 | Program, process, thread | The minimal carrier of concurrency and its state machine | Multiple choice, fill-in, state transitions | No direct correspondence |
| L03 | CPU scheduling and context switching | Who gets the CPU, for how long, cost of switching | Guaranteed calculation | HW1-1, HW1-2, HW1-3, HW3-7 |
| L04 | Concurrency and race conditions | Why errors occur, conditions for correctness | Multiple choice, fill-in, true/false | No direct correspondence |
| L05 | Process and thread synchronization | Express "order" and "exclusivity" as P/V | Guaranteed programming and fill-in | HW1-6, HW1-7, HW1-8, HW3-6 |

The first five lessons form one line: the OS needs concurrency (L01, L02) -> concurrency brings scheduling problems (L03) -> concurrency brings correctness problems (L04) -> synchronization mechanisms solve them (L05). Deadlock, from lesson six onward, is the formalization of the "neither can get in" situation in L04.

---

## L01 Overview

### 1.1 Definition and Four Characteristics

The OS is the collection of programs that controls and manages all computer hardware and software resources, reasonably organizes and schedules work and resource allocation, and provides interfaces and an environment for users and other software. It is system software and the layer closest to the hardware.

Four characteristics, often tested for distinction:

| Characteristic | Meaning | Common pitfall |
|---|---|---|
| Concurrency | Two or more events occur within the same time interval | Distinguish from parallelism: parallelism is at the same instant and requires multiple processors |
| Sharing | Resources can be used jointly by multiple concurrent processes | Divided into mutually exclusive sharing (printer) and simultaneous access (disk file) |
| Virtual | Turning one physical entity into multiple logical counterparts | Time-division multiplexing (CPU, virtual processor) and space-division multiplexing (virtual memory) |
| Asynchrony | Processes run and stop intermittently at unpredictable speeds | Asynchrony is a result of concurrency, not deliberately created by the OS |

Concurrency and sharing are conditions for each other: without concurrency there is no sharing to speak of, and without sharing true concurrency is impossible.

### 1.2 Functions: Two Faces

As resource manager: processor management, memory management, file management, device management.

As user interface:

- Command interface: online (interactive, such as a shell), offline (batch, job control language)
- Program interface: system call
- Graphical user interface GUI (strictly speaking, a graphical form of the online command interface)

### 1.3 Kernel Mode and User Mode

The CPU has two states: kernel mode (supervisor mode) can execute all instructions; user mode (problem state) can execute only non-privileged instructions.

| Concept | Content | Typical examples |
|---|---|---|
| Privileged instruction | Executable only in kernel mode | Disable interrupts, set the clock, modify PSW, I/O instructions, switch page table base address, halt |
| Non-privileged instruction | Executable in user mode | Arithmetic operations, load data, memory access (subject to address checking) |

The **only** way to enter kernel mode from user mode: interrupt or exception. A system call uses a trap (visitor instruction) to actively create an exception; this is the only entry actively initiated by a program.

Full system call process (often tested as a short answer):

1. The user program places the system call number and arguments into agreed registers (or pushes them onto the stack)
2. Execute the trap instruction; the CPU switches to kernel mode and saves the breakpoint and context
3. The kernel looks up the system call table by number and transfers to the corresponding service routine
4. After execution, restore the context and return to user mode

Key point: the trap instruction itself executes in user mode, argument passing is completed in user mode, and the actual work is done in kernel mode.

### 1.4 Interrupts and Exceptions

| Type | Source | Examples | Destination after handling |
|---|---|---|---|
| External interrupt (interrupt) | Events outside the CPU | I/O completion, clock interrupt, keyboard | Return to the instruction after the interrupted instruction |
| Internal interrupt (exception/trap) | Inside the CPU | System call (trap), page fault (fault), division by zero and illegal instruction (abort) | Trap returns to the next instruction, fault returns to re-execute the same instruction, abort does not return |

A fault is recoverable, an abort is not; this distinction has appeared in multiple-choice and true/false questions.

### 1.5 Kernel Structures

| Structure | Approach | Advantages | Disadvantages |
|---|---|---|---|
| Monolithic kernel | All functionality in kernel mode | High performance, calls do not cross modes | Huge, hard to maintain, one crash brings everything down |
| Microkernel | The kernel keeps only process management, low-level memory management, and interrupt handling; file system and drivers move to user-mode servers | Reliable, extensible, portable | Frequent mode switches and message passing, poor performance |
| Layered | One-way dependency, layer n uses only layer n-1 | Easy to debug and verify | Difficult to partition layers, low efficiency for cross-layer calls |
| Modular | Kernel core + dynamically loadable modules | Compromise, easy to extend | Difficult to define interfaces between modules |

The exam point for microkernels is the sentence "why is performance poor": service requests go through user-mode <-> kernel-mode round trips plus message passing.

---

## L02 Program, Process, Thread

### 2.1 Program and Process

A program is a static collection of instructions stored on disk; a process is one execution of a program and is the basic unit of **resource allocation** in the system.

Process entity (process image) = PCB + program segment + data segment. Creating a process is essentially creating a PCB; terminating a process is essentially reclaiming a PCB. **The PCB is the sole indicator of a process's existence**.

Four characteristics: dynamic (most basic), concurrency, independence, asynchrony.

### 2.2 What Is Stored in the PCB

| Category | Content |
|---|---|
| Process identification | Internal PID, external user ID UID |
| Processor state | General registers, PC, PSW, stack pointer (this is the "context") |
| Process scheduling information | State, priority, event being waited for, blocking reason |
| Process control information | Memory addresses of program and data, synchronization and communication mechanisms, list of held resources, link pointers |

Two organizations: linked list (PCBs in the same state chained into a queue), index (ready/blocked index table points to PCBs).

### 2.3 Process States

Five states: new, ready, running, blocked (waiting), terminated.

```
Create --admit (long-term scheduling)--> Ready --schedule--> Running --exit--> Terminated
                          ^               |
                          |               | request resource / wait for event (active)
                   event occurs (passive) v
                          +------------ Blocked
```

Five transitions, only these five are tested:

| Transition | Triggered by | Condition |
|---|---|---|
| Ready -> Running | Scheduler | Selected and allocated the CPU |
| Running -> Ready | Time slice expires, or preempted by higher priority | Deprived of the CPU |
| Running -> Blocked | The process itself (active) | Requests I/O, applies for a resource, waits for a signal |
| Blocked -> Ready | Another process or interrupt (passive) | The awaited event occurs |
| Running -> Terminated | The process itself or the system | Normal exit, abnormal exit, external intervention |

Three "impossibilities" must be memorized: blocked cannot directly become running, ready cannot directly become blocked, blocked cannot be scheduled.

Suspension (seven states) adds ready-suspended and blocked-suspended on top of this, moved between the swap area and memory by medium-term scheduling. Reasons for suspension: memory pressure, process debugging, periodic tasks, user request.

### 2.4 Process Control Primitives

A primitive is an operation that cannot be interrupted during execution, implemented by disabling interrupts.

| Primitive | What it does |
|---|---|
| Create | Allocate PID and a new PCB, allocate resources, initialize, insert into ready queue |
| Terminate | Remove from queue, reclaim resources, reclaim PCB |
| Block | Save context, change state to blocked, insert into the corresponding event wait queue, switch to the scheduler |
| Wakeup | Remove from wait queue, change state to ready, insert into ready queue |
| Switch | Save old context, restore new context |

Four typical events for process creation: user login, job scheduling, system providing a service, application request (such as fork).

### 2.5 Process Communication

| Method | Mechanism | Notes |
|---|---|---|
| Shared storage | Based on shared data structures, or based on a shared memory region | Reads and writes must be synchronized and mutually exclusive by the programmer |
| Message passing | Direct (send to a specified process), indirect (send to a mailbox) | Handled by the kernel, inherently synchronized |
| Pipe | Half-duplex, FIFO, byte stream, fixed buffer | Write blocks when full, read blocks when empty; data disappears once read |

### 2.6 Threads

Motivation for threads: process switching requires changing the address space, which is expensive; concurrency is needed within the same task; multiple cores need true parallelism.

A thread is the basic unit of CPU **scheduling**; a process remains the basic unit of resource allocation.

| Item | Process | Thread |
|---|---|---|
| Resources | Independent address space, independent resources | Shares the owning process's address space, global variables, open files |
| Private | Everything | Thread ID, PC, registers, stack |
| Switching cost | High (switch page table, flush TLB) | Low (no address space switch within the same process) |
| Communication | Requires IPC mechanisms | Directly read and write shared variables (hence synchronization is required) |
| Concurrency granularity | Coarse | Fine |

Implementation models:

| Model | Description | Cost |
|---|---|---|
| User-level thread ULT | Managed by a user library, invisible to the kernel | Switching does not trap to the kernel, fast; one thread blocking blocks the whole process; cannot use multiple cores |
| Kernel-level thread KLT | Managed by the kernel, the kernel creates a TCB for each thread | Can run in parallel on multiple cores, one thread blocking does not affect others; switching requires trapping to the kernel |
| Many-to-one | Multiple ULTs map to one KLT | Same disadvantages as ULT |
| One-to-one | One ULT to one KLT | Same as KLT, thread count limited by the kernel |
| Many-to-many | n ULTs map to m KLTs (m <= n) | Balanced, complex implementation |

Thread states are only ready, running, blocked; there is no suspended state.

---

## L03 CPU Scheduling and Context Switching

### 3.1 Context Switching

The context is the CPU state of a process, stored in its own PCB: general registers, PC, PSW, stack pointer.

Switching process: save the current process's context to its PCB -> update the PCB state -> move the PCB to the corresponding queue -> select a new process -> update its PCB -> restore the context from its PCB.

Two parts of overhead:

- Direct overhead: saving and restoring registers, queue operations
- Indirect overhead: cold start of the new process's cache and TLB, which is often larger

Two concepts must be distinguished: a mode switch (user <-> kernel) does not necessarily cause a process switch; a process switch is always accompanied by a mode switch.

Moments when switching is not allowed: during interrupt handling, inside kernel critical sections, during atomic operations (otherwise kernel data structures would be corrupted).

### 3.2 Three-Level Scheduling

| Level | Name | What it does | Frequency |
|---|---|---|---|
| High | Job scheduling | Disk backing queue -> memory, create process | Lowest |
| Medium | Memory scheduling / swapping | Swap out and swap in suspended processes | Medium |
| Low | Process scheduling | Ready queue -> CPU | Highest |

Scheduling modes: non-preemptive (common in batch processing, simple implementation, low overhead), preemptive (time slice expires, a higher-priority process arrives, a more urgent event occurs).

### 3.3 Six Evaluation Metrics

| Metric | Formula | Notes |
|---|---|---|
| CPU utilization | CPU busy time / total time | The denominator runs from the entry of the first process to completion of all processes |
| System throughput | Jobs completed per unit time | More long jobs means lower throughput |
| Turnaround time T | Completion time - arrival (submission) time | Smaller is better |
| Weighted turnaround W | T / service time | A ratio, >= 1, measures "how much relatively delayed" |
| Waiting time | T - service time, or start time - arrival time | Does not count service other than I/O waiting |
| Response time | First response - submission | Primary metric in interactive systems |

### 3.4 Algorithm Comparison

| Algorithm | Preemptive | Selection basis | Advantages | Disadvantages / starvation |
|---|---|---|---|---|
| FCFS | No | Arrival order | Fair, simple, no starvation | Bad for short jobs, poor average turnaround |
| SJF / SPF | No | Shortest service time | Theoretically shortest average waiting and average turnaround | Requires knowing runtime in advance, long jobs starve |
| SRTN | Yes | Shortest remaining time | Preemptive version of SJF | Same as above, frequent switching |
| HRRN | No | Highest response ratio | Balances long and short jobs, no starvation | Must compute R at every scheduling decision, high overhead |
| Priority | Both | Priority value | Flexible, can express importance | Low-priority starvation, needs aging |
| RR | Yes (time slice) | FIFO + time slice q | Fast response, fair, no starvation | Too small q means high switching overhead; too large q degenerates to FCFS |
| Multilevel feedback queue | Yes | Multiple queues + different q | Balances response and turnaround, no need to know runtime in advance | Complex implementation, many parameters |

Response ratio R = (waiting time + required service time) / required service time = 1 + waiting time / service time. The longer the wait, the larger R, so no process starves.

Four rules of the multilevel feedback queue: queue priority decreases and time slice increases; a new process enters the tail of queue level 1; if not finished after its time slice, it is demoted; lower queues are scheduled only when higher queues are empty; a preempted process returns to the tail of its original queue.

### 3.5 Problem-Solving Template

Always write the header like this, with no row omitted:

| Job/Process | Arrival (submission) | Service time | Start time | Completion time | Turnaround T | Weighted W |
|---|---|---|---|---|---|---|

- Average turnaround = sum(T) / n, average weighted turnaround = sum(W) / n; both averages must be written, missing one loses points
- For Gantt chart questions, draw both CPU and device timelines and mark every switch point
- When computing CPU utilization, add busy intervals segment by segment, then cross-check by subtracting idle intervals from the total time

Four high-frequency pitfalls:

1. For preemptive scheduling, mark every preemption point. In HW1-1 the preemption point is at t = 50; missing it makes everything wrong.
2. Queueing for a shared device creates CPU idle intervals. The 80-90 and 100-120 idle intervals in HW1-1 come from this; do not count them as busy.
3. HRRF's waiting time is calculated up to the **current scheduling moment**, not the final waiting time.
4. Weighted turnaround is a ratio, not a number of minutes; "start running time" is not "submission time".

---

## L04 Concurrency and Race Conditions

### 4.1 Race Conditions

When multiple processes (threads) concurrently access and operate on the same data and the result depends on the order of access, this is a race condition.

Typical example: `count++` is three things at the machine level: load, add, store.

```
load  R1, count     // (1)
add   R1, 1         // (2)
store count, R1     // (3)
```

Two processes interleave as (1)(1)(2)(2)(3)(3); count increases only once, a lost update. The fault is not in the instructions but in the fact that the "read-modify-write" whole is not atomic.

### 4.2 Four Sections of a Critical Section

```
do {
    entry section         // check and lock
    critical section      // access critical resource
    exit section          // unlock
    remainder section
} while (true)
```

Critical resource: a resource that only one process may use at a time. Critical section: the code that accesses the critical resource.

### 4.3 Four Criteria for Synchronization Mechanisms

| Criterion | Requirement | Consequence of violation |
|---|---|---|
| Idle lets in | Allow a process to enter when the critical section is idle | Resource waste |
| Busy waits | Other processes must wait when a process is in the critical section | Mutual exclusion fails |
| Bounded waiting | A process requesting entry can enter within finite time | Starvation |
| Yield while waiting | Release the CPU (block) when unable to enter | Busy waiting consumes CPU |

The first three are hard requirements; the fourth is a "better" requirement. All pure software methods and hardware instruction methods satisfy the first three but not the fourth.

### 4.4 Software Methods (Two Processes)

Let flag[i] mean i wants to enter, and turn mean whose turn it is.

| Method | Approach | Which criterion is violated |
|---|---|---|
| Single flag | turn indicates who is allowed to enter | Idle lets in (must alternate; if the other does not enter, you cannot enter) |
| Two flags, check first | Check the other's flag before setting your own | Busy waits (both checks pass at the same time, both enter) |
| Two flags, set first | Set your flag before checking the other's | Both may fail to enter, infinite wait (starvation) |
| Peterson | flag + turn, turn means "let the other go first" | Satisfies the first three, not yield while waiting (busy wait) |

Peterson's two-process version, for true/false questions just state the conclusion:

```c
// Process Pi, the other process Pj
flag[i] = true;
turn = j;              // politeness: give the other priority
while (flag[j] && turn == j);   // busy wait
critical section;
flag[i] = false;
```

### 4.5 Hardware Methods

| Method | Description | Limitation |
|---|---|---|
| Disable interrupts | Disable interrupts before entering the critical section, enable after leaving | Only applies to single processors; disabling interrupts is a privileged instruction; ineffective on multicore; does not satisfy yield while waiting |
| TestAndSet (TSL) | Test and set, one atomic instruction returning the old value | Busy wait, possible starvation, but supports multiprocessors |
| Swap / XCHG | Atomically swap key and lock | Same as above |
| CAS | Compare and swap, basis of modern instruction sets | Same as above |

TSL usage (recognize it in multiple-choice questions):

```c
while (TestAndSet(&lock));  // returns true if already locked, keep waiting
critical section;
lock = false;
```

---

## L05 Process and Thread Synchronization

### 5.1 Synchronization and Mutual Exclusion Are Not the Same

| | Synchronization (direct constraint) | Mutual exclusion (indirect constraint) |
|---|---|---|
| Cause | Processes cooperate and must follow an order | Competing for the same critical resource |
| Relationship | Ordering constraint | Only one at a time |
| Semaphore initial value | Initial event/message count, usually 0 | 1 (resource count) |
| Example | The driver must wait for the door to close before starting | Two people cannot use the printer at the same time |

### 5.2 Semaphores

Standard definition of a record-type semaphore, write it this way in the exam:

```c
typedef struct {
    int value;
    struct process *L;   // waiting queue
} semaphore;

void wait(semaphore S) {      // P operation
    S.value--;
    if (S.value < 0) block(S.L);
}

void signal(semaphore S) {    // V operation
    S.value++;
    if (S.value <= 0) wakeup(S.L);
}
```

Key properties: when S.value < 0, |S.value| equals the number of processes in the waiting queue; when S.value > 0, it equals the number of available resources. P may block, V never blocks.

Four variants:

- Integer semaphore: only decrement, no queue, busy wait, does not satisfy yield while waiting
- Record semaphore: the version above, satisfies yield while waiting
- AND semaphore: Swait(S1, ..., Sn), requests all at once, allocates only if all are satisfied, avoids deadlock
- Semaphore set: Swait(S, d, n) requests d at a time, blocks only when below n, used for quantity control

### 5.3 Three Fixed Patterns

Mutual exclusion (critical section protection):

```c
semaphore mutex = 1;
P(mutex); critical section; V(mutex);
```

Synchronization (ordering): initial value = initial number of available "messages". The party that happens first does V, the party that happens later does P.

Precedence graph: one semaphore per directed edge, initial value all 0; a predecessor node does V on its outgoing edges when it finishes, a successor node does P on its incoming edges at its start. Number of P operations per node = in-degree, number of V operations = out-degree.

### 5.4 Producer-Consumer (Parent Model of HW1-7)

```c
semaphore empty = n;   // number of empty buffers, resource semaphore
semaphore full  = 0;   // number of products available, synchronization semaphore
semaphore mutex = 1;   // buffer mutual exclusion

producer() {
    while (1) {
        produce an item;
        P(empty);        // request an empty slot first
        P(mutex);        // then take the lock
        put into buffer;
        V(mutex);
        V(full);         // product count +1
    }
}

consumer() {
    while (1) {
        P(full);         // first check whether a product exists
        P(mutex);
        take product;
        V(mutex);
        V(empty);        // empty slot +1
        consume;
    }
}
```

The order of P operations cannot be reversed. If written as `P(mutex); P(empty);`: the consumer holds the lock waiting for products, the producer wants to put a product but cannot get the lock, both wait for each other, deadlock. This is the most common mistake and the easiest exam question.

The order of V operations does not matter; whether `V(mutex)` or `V(full)` comes first does not affect correctness.

### 5.5 Readers-Writers (Reader Priority)

```c
semaphore rw = 1;      // write lock, also the "someone is reading" marker
semaphore mutex = 1;   // protects rcount
int rcount = 0;

writer() { P(rw); write; V(rw); }

reader() {
    P(mutex);
    if (rcount == 0) P(rw);   // first reader takes the write lock, blocking writers
    rcount++;
    V(mutex);
    read;
    P(mutex);
    rcount--;
    if (rcount == 0) V(rw);   // last reader releases the writer
    V(mutex);
}
```

This version favors readers; writers may starve. For writer priority, add a wmutex so later readers queue behind writers.

### 5.6 Dining Philosophers (Concept Tested, Not Code)

Five philosophers sit around a table, one chopstick between each pair, and each needs two chopsticks to eat. Deadlock cause: all five pick up the left chopstick simultaneously and each waits for the right one.

Four solutions:

1. Allow at most four philosophers to pick up chopsticks at the same time (add a semaphore with initial value 4)
2. Odd/even numbering with different orders: odd-numbered take left then right, even-numbered take right then left
3. Use an AND semaphore to request both chopsticks at once
4. Allow picking up only when both left and right are free (use a mutex to protect the pickup action)

### 5.7 Monitors

A monitor encapsulates the shared data structure, the procedures that operate on the data, and the initialization code. Only one process may execute inside the monitor at any time (mutual exclusion is guaranteed by the compiler, with no need to write P/V yourself).

Condition variables are used with `wait` (block yourself and release the monitor) and `signal` (wake one waiter). Java's `synchronized` is a monitor implementation.

Difference from semaphores: semaphore P/V is scattered in the programmer's hands and easy to get wrong; monitor mutual exclusion is automatic, and condition variables handle only synchronization.

### 5.8 Three-Step Problem-Solving Method

1. Find relationships: who is the producer, who is the consumer, who must wait for whom, which resources are critical. Draw all "A must precede B" arrows.
2. Set semaphores: one synchronization semaphore per ordering relation (initial value 0), one mutual exclusion semaphore per critical resource (initial value 1), one resource semaphore per capacity limit (initial value = capacity).
3. Place operations: P goes before the action that must wait for the event, V goes after the action that completes the event.

Check: count the P and V operations for each semaphore; they must come in pairs; each synchronization semaphore's V must be in another process.

---

## Cross-Lesson Pitfall Quick Reference

| No. | Wrong statement | Correct statement |
|---|---|---|
| 1 | Concurrency means running at the same time | Concurrency is alternating within the same time interval; parallelism is at the same instant |
| 2 | Blocked can directly become running | Blocked can only become ready first, then be selected by the scheduler |
| 3 | Ready can directly become blocked | Only the running state can actively request resources and block |
| 4 | The process is the scheduling unit | The process is the resource allocation unit; the thread is the scheduling unit |
| 5 | System calls are initiated in kernel mode | The trap instruction executes in user mode and triggers kernel-mode handling |
| 6 | User mode can disable interrupts | Disabling interrupts is a privileged instruction |
| 7 | Two flags, check first, guarantees mutual exclusion | It violates busy waits; both processes may enter at the same time |
| 8 | Satisfying "idle lets in, busy waits, bounded waiting" implies yield while waiting | Yield while waiting is an independent requirement; software methods and TSL do not satisfy it |
| 9 | A synchronization semaphore's initial value is 1 | A synchronization semaphore's initial value = initial event count, generally 0 |
| 10 | Producer-consumer can do P(mutex) first without harm | P(mutex) first causes deadlock |
| 11 | The smaller the time slice, the better RR | Too small and switching overhead becomes too large a share |
| 12 | A FIFO page replacement hit counts as a page fault | That is a trap in the memory part; remember "a hit is not a page fault" |
| 13 | HRRF waiting time is the final waiting time | Calculate up to the current scheduling moment |
| 14 | Preemptive scheduling only needs to look at priority, not devices | Queueing for shared devices creates CPU idle intervals |

---

## Practice

### Group A (L1-L2, 8 questions, 8 minutes)

1. True/False: Concurrency means two events occur at the same instant.
2. Fill in: The only way to enter kernel mode from user mode is ________.
3. Fill in: The sole indicator of a process's existence is ________; a process image consists of ________, ________, ________.
4. Multiple choice: Which of the following transitions cannot occur? ( )
   A. Running -> Ready  B. Ready -> Blocked  C. Blocked -> Ready  D. Running -> Blocked
5. Multiple choice: System call argument passing occurs in ( )
   A. Kernel mode  B. User mode  C. Inside the trap instruction  D. Interrupt handler
6. Fill in: Multiple threads in the same process share ________, ________, ________, and each has its own private ________, ________, ________.
7. Multiple choice: The main disadvantage of user-level threads is ( )
   A. High switching overhead  B. One thread blocking blocks the whole process  C. Requires kernel support  D. Cannot share data
8. True/False: A mode switch is always accompanied by a process switch.

### Group A Answers (Check After Finishing)

1. False. Same instant is parallelism; concurrency is alternating within the same time interval.
2. Interrupt or exception (system calls actively create an exception via the trap instruction).
3. PCB; PCB, program segment, data segment.
4. B. Ready cannot directly become blocked; it must first be scheduled to the running state.
5. B. Arguments are placed in agreed registers or pushed onto the stack in user mode; only after the trap does the CPU enter kernel mode.
6. Shared: address space, global variables, open files; private: thread ID, registers (including PC), stack.
7. B. User-level threads are invisible to the kernel; one thread making a blocking system call blocks the whole process.
8. False. Reversed. A process switch is always accompanied by a mode switch, but a mode switch does not necessarily switch processes.

### Group B (L3, 3 questions, 35 minutes)

**B1 (12 minutes)** Three processes A, B, C are in memory, with priority A > B > C, using preemptive priority scheduling. All three use the same I/O device; ignore system overhead.

| Process | Segment 1 | Segment 2 | Segment 3 |
|---|---|---|---|
| A | compute 10 ms | I/O 20 ms | compute 10 ms |
| B | compute 30 ms | I/O 10 ms | compute 20 ms |
| C | compute 20 ms | I/O 20 ms | none |

Requirements: draw Gantt charts for the CPU and the device, calculate each process's completion time and the CPU utilization. Preemption points must be marked.

**B2 (12 minutes)** Single-program batch system with four jobs:

| Job | Submission time | Runtime |
|---|---|---|
| J1 | 0 | 8 |
| J2 | 2 | 4 |
| J3 | 4 | 1 |
| J4 | 6 | 3 |

Schedule with FCFS and HRRN respectively. Give the scheduling order, each job's start and completion time, average turnaround time, average weighted turnaround time, and explain which is better.

**B3 (11 minutes)** Time-slice-based thread scheduling system with a time slice of 1 time unit; a newly arrived thread runs immediately if the algorithm allows. Threads A, B, D arrive at the start of time units 1, 2, 8 respectively. The FCFS scheduling result is as follows, with an average turnaround time of 2.75:

| Time unit | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| FCFS | A | A | B | B | B | C | C | D | D | D |

(1) Find the arrival time of thread C and show the equation setup.
(2) Give the round-robin (q = 1) scheduling process table and average turnaround time. Convention: at the same instant, process arrival events first, then time-slice expiry events.

### Group C (L4, 2 questions, 25 minutes)

**C1 (diagnosis)** The following producer-consumer code compiles but may deadlock. Point out which line is wrong, under what conditions the deadlock occurs, and how to fix it.

```c
semaphore empty = 8, full = 0, mutex = 1;

producer() {
    while (1) {
        produce item;
        P(mutex);
        P(empty);
        put item;
        V(mutex);
        V(full);
    }
}
```

Follow-up: if the buffer size is changed from 8 to 1, will "swapping the V order to `V(full); V(mutex);`" still cause a problem? Why?

**C2 (precedence graph)** Precedence relations: S1 -> S2, S1 -> S4, S2 -> S3, S3 -> S4, S4 -> S5. Use semaphores and P/V operations to write the five processes, and explain the meaning and initial value of each semaphore.

Groups B and C are comprehensive exercises; it is recommended to complete them independently first, then check against the grading points.
