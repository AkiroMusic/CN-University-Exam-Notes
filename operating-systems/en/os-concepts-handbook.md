# OS Concepts Handbook (Scope of the Four Homework Sets)

This handbook contains only concepts, rules, comparisons, and commonly confused points. It does no calculation. The calculation side is handled separately: each original problem is worked from scratch, with the full problem statement reproduced.

## 1. Processes and Scheduling

### 1.1 Processes and Threads

- **Process**: one execution instance of a program. It owns an address space, an open-file table, a register context, and a PID.
- **Thread**: the basic unit of CPU scheduling. Threads in the same process share the address space and file table; switching between them costs less than switching processes.
- Three states: ready, running, blocked.
  - Ready: everything is in place except the CPU.
  - Running: holding the CPU.
  - Blocked: waiting for I/O or an event; giving it the CPU would not help.
  - A blocked process cannot become running directly; it must return to ready first.
- **Ready queue**: where processes wait for the CPU. Blocked processes are not in the ready queue.
- **Context switching**: save the current process's context and restore the next process's context.
- **Preemptive**: when a higher-priority process becomes ready, it may take the CPU away from the running process.
- **Non-preemptive**: the CPU changes hands only when the running process gives it up (blocks or finishes).

### 1.2 Multiprogramming and Jobs

- **Single-program batch processing**: only one job resides in memory at a time; the next job starts after the current one finishes.
- **Multiprogramming**: several jobs reside in memory at the same time. When one waits for I/O, the CPU goes to another. The CPU timeline and the device timeline run in parallel.
- **Degree of multiprogramming**: the number of jobs resident in memory at the same time. "Two jobs" in HW3-7 means a degree of 2.
- **Exclusive device use**: one device serves only one process at a time. It cannot be preempted; other requests queue in FCFS order.

### 1.3 Metrics

| Metric | Definition |
| --- | --- |
| Arrival (submission) time | When the job arrives in the system or enters the backing queue |
| Time entering memory | When the job scheduler selects the job and loads it into memory |
| Start time | When the process first actually gets the CPU |
| Completion time | When the process uses the CPU for the last time |
| Turnaround time T | Completion time - arrival (submission) time |
| Weighted turnaround time W | T ÷ service (run) time; dimensionless, >= 1 |
| Average turnaround time | ΣT ÷ n |
| Average weighted turnaround time | ΣW ÷ n |
| CPU utilization | CPU busy time ÷ total time (from the first process starting until all finish) |
| Response time | From submission to the first response (what interactive systems care about) |
| Throughput | Jobs completed per unit time |

### 1.4 Scheduling Algorithms Compared

| Algorithm | Rule | Preemptive | Advantages | Disadvantages |
| --- | --- | --- | --- | --- |
| FCFS | Queue by arrival; the head runs to completion | No | Simple, fair, no starvation | A long job blocks short jobs behind it (convoy effect); poor average turnaround |
| SJF / SPF | Pick the job with the shortest estimated runtime | No (SRTF is the preemptive version) | Optimal average turnaround when all jobs arrive together | Runtime must be known in advance; long jobs may starve |
| HRRF | Pick the job with the largest response ratio R | No (job scheduling in this course) | Favors short jobs and long-waiting jobs; no starvation | R must be recomputed at every decision |
| Priority | Pick the highest priority (smallest priority number) | Either | Can express importance | Static priorities can starve low-priority jobs |
| RR | Ready queue is FIFO; run one time slice q, then go to the tail | Yes | Fast response, fair | Too small q raises switching overhead; too large q degenerates to FCFS |
| Dynamic priority | priority changes with runtime/waiting time | Either | Aging eliminates starvation | The formula and coefficients must be designed |

- Response ratio: R = (waiting time + service time) ÷ service time = 1 + waiting time ÷ service time.
- Dynamic priority (the HW3-8 form): `priority = nice + a × cpuTime - b × waitTime`, with a > 0, b > 0; a smaller priority number means higher priority.
  - While running: cpuTime increases by 1 per tick, waitTime is cleared -> the priority number grows, so the process becomes less favored and cannot monopolize the CPU.
  - While ready: cpuTime is cleared, waitTime increases by 1 per tick -> the priority number shrinks, so a longer wait makes the process more favored.
  - waitTime has no upper bound, so eventually the process reaches the smallest priority number -> no starvation (aging).
- `nice` comes from Unix; smaller values mean higher priority (Linux range: -20 to 19).

### 1.5 Two-Level Scheduling

| Scheduling | Also called | What it controls | Queue |
| --- | --- | --- | --- |
| Job scheduling | High-level / long-term scheduling | Backing jobs -> entering memory | Backing queue |
| Process scheduling | Low-level / short-term scheduling | Ready processes in memory -> CPU | Ready queue |

- "Time entering memory" and "start time" are two different columns. The former is decided by job scheduling, the latter by process scheduling.
- When job scheduling uses FCFS and process scheduling uses SPF, SPF chooses only among jobs that are already in memory.

### 1.6 Common Concept Questions

- Can a blocked process become running directly? Why?
- What is the difference between preemptive and non-preemptive scheduling? Which kind of event is the preemption point in HW1-1?
- Which algorithms can starve? Which cannot? Why?
- What happens when the RR time slice is too large or too small?
- What is the difference between turnaround time and weighted turnaround time?
- In two-level scheduling, why are "entering memory" and "starting to run" different?
- In dynamic priority, what are the signs and clearing rules for cpuTime and waitTime? Why does waitTime prevent starvation?

## 2. Synchronization and Deadlock

### 2.1 Deadlock

- **Deadlock**: every process in a set is waiting for an event that only another process in the set can cause, so none can make progress.
- Four necessary conditions:
  1. **Mutual exclusion**: a resource can be held by only one process at a time.
  2. **Hold and wait**: a process holds old resources while requesting new ones, and does not release what it holds while waiting.
  3. **No preemption**: an allocated resource cannot be taken away by force.
  4. **Circular wait**: a closed chain of process-resource waiting exists.
- **Process-resource allocation graph (RAG)**:
  - Circles are processes; rectangles are resource classes; dots inside a rectangle are instances.
  - Request edge: process -> resource.
  - Assignment edge: resource -> process.
- A cycle does not necessarily mean deadlock. Deadlock occurs only when every instance of every resource class on the cycle is already allocated and no free instance outside the cycle can break the wait.
- With single-instance resources, a cycle is a deadlock.

### 2.2 Banker's Algorithm

- Need = Maximum - Allocation.
- **Safe state**: there exists a process sequence (a safe sequence) such that, when each process runs in turn, its Need does not exceed the current Available plus the resources returned by the processes before it.
- A safe state definitely has no deadlock. An unsafe state is only "may deadlock"; it is not necessarily deadlocked already.
- Three steps for a Request:
  1. Request <= Need?
  2. Request <= Available?
  3. Trial allocation (Available -= Request, Allocation += Request, Need -= Request), then run the safety check.
     - Safe: allocate for real.
     - Unsafe: roll back and block the process.
- Keep the two rejection reasons separate:
  - Not enough resources: Request <= Available fails.
  - Unsafe: no safe sequence exists after the trial allocation, so roll back.
- Safety check: Work starts as Available; repeatedly find a process with Need <= Work; if it passes, Work += that process's Allocation, until all processes pass or no process can proceed.

### 2.3 Semaphores

- A semaphore S is an integer variable accessible only through two atomic operations:
  - wait(S) / P(S): decrement S; if S < 0, block the process and put it in the waiting queue.
  - signal(S) / V(S): increment S; if S <= 0, wake one waiting process.
- The physical meaning of the initial value: the number of resources available initially, or the number of times an event has already occurred.
  - Mutex semaphore: initial value 1 (only one process may enter the critical section at a time).
  - Synchronization semaphore: initial value 0 (the event has not happened) or 1 (the first round may proceed immediately, i.e. one permit is prepaid).
  - Resource semaphore: initial value = total number of resources (e.g. 30 seats in a restaurant -> Sn = 30).
- Mutual exclusion vs synchronization:
  - Mutual exclusion: multiple processes must not access a shared resource at the same time. P(mutex) -> critical section -> V(mutex).
  - Synchronization: enforce the order of actions. V after the earlier action completes; P before the later action starts.
- Common patterns:
  - Producer-consumer: a resource-counting semaphore (empty slots / full slots) + a synchronization semaphore + a mutex semaphore when needed.
  - Precedence graph: one semaphore per directed edge, initial value 0. A predecessor does V on each outgoing edge after finishing; a successor does P on each incoming edge before starting.
  - One semaphore per edge. For a node, the number of P operations equals the number of incoming edges and the number of V operations equals the number of outgoing edges.
  - Logically redundant edges are still written out as in the original graph, so the correspondence stays one-to-one.
  - A synchronization semaphore with initial value 1: the first round does not wait for a confirmation because one permit is prepaid (the commander and soldiers in HW3-6).

### 2.4 Common Concept Questions

- What are the four necessary conditions for deadlock? Which one can be broken to prevent deadlock?
- What are the directions of request and assignment edges? Does a cycle always mean deadlock?
- What is the relationship among safe state, unsafe state, and deadlock?
- What are the three steps of Banker's algorithm? What is the difference between the two rejection reasons?
- What are the semantics of wait/signal? What does a semaphore's initial value represent?
- What are the initial values of a mutex semaphore and a synchronization semaphore?
- How many semaphores does a precedence graph need? What initial value? Where do the P and V operations go?
- Why is the initial value 1 rather than 0 in HW3-6?
- In the customer-cashier problem, what type of semaphore are S1, S2, and Sn?

## 3. Memory Management

### 3.1 Addresses and Paging

- **Logical address**: the address the program sees. **Physical address**: the real address of a memory cell.
- Pages and frames have the same size. The page table records page number -> frame number.
- Logical address = page number + page offset.
  - Page-number bits = log2(number of logical pages).
  - Offset bits = log2(page size).
- Number of page-table entries = number of logical pages.
- Page-table entry width >= log2(number of physical frames); physical frames = physical memory size ÷ page size.
- Frame-number bits = physical-address bits - page-offset bits.
- Address translation: look up the page number in the page table to get the frame number; physical address = frame number × page size + page offset.
- **TLB**: a cache of recently used page-number -> frame-number mappings.
  - Hit: TLB lookup + data fetch = 2 memory accesses (one TLB, one memory).
  - Miss: TLB lookup + page-table lookup in memory + data fetch = 3 memory accesses.
  - No TLB: page-table lookup + data fetch = 2 memory accesses.
- Effective access time EAT with hit rate α, TLB time λ, memory time t:
  - EAT = α(λ + t) + (1 - α)(λ + 2t)

### 3.2 Variable Partitioning

- Dynamic partitioning: memory is divided according to job needs; free areas form a free-partition table or list.
- Three placement algorithms:
  - **FF (First Fit)**: find the first free area large enough, in address order.
  - **BF (Best Fit)**: find the smallest free area that is large enough.
  - **WF (Worst Fit)**: find the largest free area.
- Allocation: cut the requested size out of a free area; the remainder stays as a new free area.
- Deallocation: when a partition is released, check whether the upper and lower neighbors are free and merge them if so. Failing to merge makes all later allocations wrong.
- **External fragmentation**: small free areas between partitions; their total may be enough while no single one is.
- **Internal fragmentation**: unused space inside a partition allocated to a job (fixed partitioning).

### 3.3 Page Replacement

- **Page fault**: the accessed page is not in memory; a page-fault interrupt loads it from disk.
- Page-fault rate = number of page faults ÷ total number of accesses (the denominator is accesses, not distinct pages).
- **FIFO**: evict the page loaded earliest (by load time).
- **LRU**: evict the page unused for the longest time (a hit also refreshes its last-used time).
- **CLOCK**: one reference bit per page. While scanning, a 1 is cleared to 0 and the hand advances; a 0 is evicted. The new page is loaded with its reference bit set to 1, and the hand stops at that position.
- **Belady's anomaly**: with FIFO, increasing the number of frames can increase the number of page faults (sequence 3 in HW2-4: 9 faults with 3 frames, 10 with 4 frames).
- **Fixed allocation with local replacement**: each process gets a fixed number of frames and may replace only within its own frames.

### 3.4 Segmented-Paged Memory

- Logical address = segment number + page number within the segment + page offset.
- Segment-number bits = log2(number of segments).
- Page-number bits = log2(maximum pages per segment).
- Offset bits = log2(page size).
- **Segment table**: one per process; each entry points to that segment's page table.
- **Page table**: one per segment; the number of entries equals the maximum pages per segment.
- The logical-address width is determined by the segment/page structure and has nothing to do with the physical-address width.

### 3.5 Common Concept Questions

- What determines the number of page-number bits and the number of offset bits?
- What determines the number of page-table entries and the width of an entry?
- How many memory accesses on a TLB hit/miss? What is the EAT formula?
- What is the difference among FF, BF, and WF? Which one tends to leave small fragments?
- Why must adjacent free areas be merged when a partition is released?
- What are the eviction rules of FIFO, LRU, and CLOCK? What is Belady's anomaly?
- What is the denominator of the page-fault rate?
- What three parts make up a segmented-paged address? How many entries do the segment table and page tables have?
- What does fixed allocation with local replacement mean?

## 4. I/O and Disks

### 4.1 Buffering

- Three stages: T = read from disk into the buffer; M = copy from the buffer to the user work area; C = process the data.
- **Single buffer**: one buffer, so T and M cannot overlap. C uses the user work area, so it can overlap with the next block's T (T must wait for M to finish).
  - Steady-state time per block = max(T, C) + M.
- **Double buffer**: two buffers A and B. The disk can write the next block into the empty buffer while the previous block undergoes M and C.
  - Steady-state time per block = max(T, C + M).
- The first block has nothing to overlap with: with either single or double buffering, the first block takes T + M + C.
- A disk is a serial device; it can transfer to only one buffer at a time.
- The user data area is serial: M can start only after the previous block's C finishes.

### 4.2 Disks

- Disk geometry: cylinder, head/platter surface, sector.
- **Cluster**: the unit of file allocation; one cluster contains several sectors (e.g. 2).
- Capacity = cylinders × heads × sectors per track × sector size.
- Cluster number -> physical address:
  - Clusters per track = sectors per track ÷ sectors per cluster.
  - Clusters per cylinder = heads × clusters per track.
  - Cylinder number = cluster number ÷ clusters per cylinder (quotient). Split the remainder: head number = remainder ÷ clusters per track (quotient); offset within track = remainder mod clusters per track; sector number = offset within track × sectors per cluster.
  - The conversion from cluster number to cylinder/head/sector is done by the disk driver (device driver).
- Disk access time: seek time (moving the head to the cylinder) + rotational latency (waiting for the sector to arrive under the head) + transfer time.
- Rotation is at a constant speed. Reading a sector requires the head to pass completely over that sector.
- The disk keeps rotating while a record is processed. If the head has already passed the next record's sector when processing ends, the read must wait for the next revolution.
- Optimal record layout: place the next record so that it arrives under the head exactly or as soon as possible after "read + process" (leave one sector gap).
- Disk scheduling:
  - **SSTF (Shortest Seek Time First)**: always pick the request nearest the current head; far requests may starve.
  - **Elevator (SCAN/LOOK idea)**: serve requests in the current direction; turn around when there are no more requests in that direction; no need to reach the end.
  - Head travel distance = sum of the absolute differences between consecutive served positions.
  - The elevator's initial direction is determined by "the cylinder just finished" and "the current cylinder" (HW3-4: just finished 125, currently at 143 -> upward).

### 4.3 Common Concept Questions

- Which stages can overlap in single and double buffering? What are the steady-state formulas?
- Why can't the first block use the steady-state formula directly?
- Why must disk rotation be considered while processing a record? Why must a sector be read completely?
- What is the difference between SSTF and elevator scheduling? Why can SSTF starve a request?
- When does elevator scheduling turn around?
- How is a cluster number converted to cylinder/head/sector? Which program does it?
- What are seek time, rotational latency, and transfer time?

## 5. File Systems

### 5.1 File Allocation Methods

| Method | How it works | Advantages | Disadvantages |
| --- | --- | --- | --- |
| Contiguous allocation | A file occupies consecutive disk blocks | Fast sequential and random access | External fragmentation; hard to grow |
| Implicit linking | Each block stores the next block number at its end | No external fragmentation; easy to grow | Sequential access only; the tail pointer wastes space; reading block k requires walking the chain |
| Explicit linking (FAT) | One FAT for the whole disk; entries store the next cluster number | Chain walking happens in memory | The FAT occupies memory |
| Indexed allocation (inode) | The inode stores direct/indirect block numbers | Random access and easy growth | Each indirect level costs an extra disk read |

- inode multi-level indexing: 12 direct blocks + 1 single-indirect + 1 double-indirect + 1 triple-indirect (parameters of this course's problem).
  - Each disk block is 512B and holds 128 addresses.
  - Maximum file blocks = 12 + 128 + 128² + 128³.
- FAT:
  - A directory entry stores "file name + first cluster number".
  - FAT[i] stores the next cluster after cluster i; the end of a file holds an end marker.
  - 2B entries -> 16-bit cluster numbers -> 65536 entries -> FAT at most 128KB -> maximum file 65536 × 4KB = 256MB.
  - Once the FAT is in memory, following the chain to the next cluster needs no data-cluster read.
- Implicit linking:
  - Block-number bits = ceil(log2(total blocks)); 16GB / 1KB = 2²⁴ blocks -> 24 bits -> 3B.
  - Actual data space per block = block size - pointer bytes (1024 - 3 = 1021B).
  - Maximum file = total blocks × data space per block.
  - Byte offset -> logical block number = offset ÷ data per block; offset within block = offset mod data per block.

### 5.2 Directories and FCBs

- A directory file is itself a file; its contents are directory entries (file name -> first cluster number / FCB).
- **File control block (FCB)**: file name + attributes + physical location and other information.
- Directory-search disk accesses: average accesses ≈ number of entries ÷ entries per block ÷ 2 (on average half the entries are scanned).
- **FCB decomposition**: split the directory into a name part (file name + internal number) and a description part (internal number + the rest).
  - First search the name part to find the internal number, then read the description part once by that number.
  - After decomposition, average disk accesses = half the blocks of the name part + 1 (the description read).
  - Comparing before and after: n blocks before, m blocks in the name part after; accesses decrease when m/2 + 1 < n/2, i.e. n > m + 2.
  - Entries per block must be rounded down (an entry cannot span blocks).

### 5.3 Free-Space Management

- **Bitmap**: one bit per physical block; 1 means allocated and 0 means free (per the problem's convention).
  - Word number = block number ÷ word size (integer part); bit number = block number mod word size.
  - Block number = word number × word size + bit number.
  - Block number and CHS: cylinder number = block number ÷ blocks per cylinder; split the remainder into head and sector numbers.
  - All numbering starts from 0 in this course's problem.
- **Grouped free-block linking**:
  - Free-block stack: the bottom holds the number of currently available free blocks (the count); the rest hold the block numbers of the current group.
  - **Group block**: the first block of a group; it stores the next group's count and block numbers (e.g. block 10 stores 6, 23, 22, 29, 32, 26, 28).
  - Allocation: take a number from the top of the stack. When only one block number remains, that block is a group block: copy its contents into the stack first, then allocate it.
  - Chain-end marker 0 is not a real block number; it is not counted and not allocated.
  - Deallocation: push the block number onto the stack. When the stack is full, write the entire stack (count + block numbers) into the newly freed block, making it the new group block, and leave only its number in the stack.
  - The count includes only real free blocks.

### 5.4 Common Concept Questions

- What are the advantages and disadvantages of contiguous, linked, and indexed allocation?
- How do inode direct blocks and indirect levels determine the maximum file size?
- What does a FAT directory entry store? What does a FAT entry store?
- When the FAT is in memory, does following the chain to the next cluster require a disk read?
- Why is the per-block data space in implicit linking not the full block size?
- Why does FCB decomposition reduce disk accesses? What is the condition?
- In a bitmap, how do block number, word number, and bit number convert into one another?
- In grouped linking, what happens when allocation meets a group block? What happens when the stack is full on deallocation? What is 0?
- How is a cluster number converted to cylinder/head/sector? Who does it?

## 6. Concept Self-Test (answers at the end)

1. Can a blocked process become running directly?
2. What is the difference between preemptive and non-preemptive scheduling?
3. Which scheduling algorithms can starve long jobs? Why does HRRF not starve them?
4. What are the definitions of turnaround time and weighted turnaround time?
5. In two-level scheduling, what does job scheduling control, and what does process scheduling control?
6. What are the four necessary conditions for deadlock?
7. What are the directions of request and assignment edges in a process-resource allocation graph?
8. Does an unsafe state mean the system is already deadlocked?
9. What are the three steps of Request evaluation in Banker's algorithm? What are the two rejection reasons?
10. How are the initial values of a mutex semaphore and a synchronization semaphore determined?
11. In a precedence graph, how many semaphores per edge? What initial value? Where do P and V go?
12. What determines the number of page-table entries and the width of an entry?
13. On a TLB miss, how many memory accesses does one access need? What is the EAT formula?
14. What is the difference between FIFO and LRU eviction? What is Belady's anomaly?
15. What are the steady-state per-block formulas for single and double buffering?
16. When does elevator scheduling turn around? Why can SSTF starve a request?
17. Which program performs the cluster-to-cylinder/head/sector conversion?
18. In grouped linking, what is the chain-end 0? What happens when the stack is full on deallocation?
19. Why does FCB decomposition reduce disk accesses? What is the condition?
20. How is the actual data space per block computed in implicit linking?

Answers:

1. No. It must return to ready first.
2. Preemptive scheduling lets a higher-priority ready process take the CPU from the running process; non-preemptive scheduling waits until the running process blocks or finishes.
3. SJF/SPF and static priority. With HRRF, the response ratio grows with waiting time, so a longer wait gives a larger R and long jobs do not starve.
4. T = completion time - arrival (submission) time; W = T ÷ service time.
5. Job scheduling loads backing jobs into memory (deciding the time entering memory); process scheduling puts ready processes in memory onto the CPU (deciding the start time).
6. Mutual exclusion, hold and wait, no preemption, circular wait.
7. Request edge: process -> resource; assignment edge: resource -> process.
8. No. Unsafe only means deadlock is possible; the system may still be progressing safely at the moment.
9. (1) Request <= Need; (2) Request <= Available; (3) trial allocation plus safety check. Rejection reasons: not enough resources; unsafe after the trial allocation (roll back).
10. Mutex semaphore: 1. Synchronization semaphore: the number of initially available events (usually 0; 1 when the first round may proceed directly). Resource semaphore: the number of resources.
11. One semaphore per edge, initial value 0. A predecessor does V on its outgoing edges after finishing; a successor does P on its incoming edges before starting.
12. Number of entries = number of logical pages; entry width is determined by the number of physical frames (>= log2 frames).
13. 3 accesses (TLB + page table in memory + data fetch). EAT = α(λ + t) + (1 - α)(λ + 2t).
14. FIFO evicts the earliest-loaded page; LRU evicts the least recently used page. Belady's anomaly: with FIFO, more frames can cause more page faults.
15. Single buffer: max(T, C) + M; double buffer: max(T, C + M).
16. It turns around when there are no more requests in the current direction. SSTF only looks at the nearest request each time, so a far request may never be served.
17. The disk driver (device driver).
18. 0 is the chain-end marker, not a real block number, and is not counted. When the stack is full on deallocation, write the whole stack into the newly freed block, make it the new group block, and keep only its number in the stack.
19. The name part becomes smaller and holds more entries per block, so the average number of disk accesses for the name search drops sharply; the cost is one extra read of the description part. Condition: n > m + 2.
20. Block size minus the bytes of the tail pointer (e.g. 1024 - 3 = 1021B).
