# OS Part 1 · Lecture 02: Deadlock and Banker's Algorithm (HW1-4, HW1-5)

## Pace Adjustment

From here on, each topic follows the pattern "original problem -> key points -> steps -> similar exercises". If you have not done the Lecture 1 exercises yet, you can skip the variants and practice directly on the original HW1-1, 1-2, 1-3, 3-7, and 3-8 problems.

The remaining 5 lectures:

| Lecture | Problems |
| --- | --- |
| 2 | Deadlock and Banker's algorithm: HW1-4, HW1-5 |
| 3 | PV synchronization: HW1-6/7/8, HW3-6 |
| 4 | Memory: HW2-1 to 2-8 |
| 5 | Disks and I/O: HW3-1 to 3-5 |
| 6 | File systems: HW4-1 to 4-6 |

## 1. The Four Necessary Conditions for Deadlock

| Condition | Meaning | Where it appears in HW1-4 |
| --- | --- | --- |
| Mutual exclusion | A resource can be held by only one process at a time | Each instance of R1 and R2 belongs to one process at a time |
| Hold and wait | Hold old resources while requesting new ones | Holding R1 and requesting R2; holding R1 and R2 and requesting a second R1 |
| No preemption | An allocated resource cannot be taken by force | A process can only wait for the holder to release it |
| Circular wait | A closed waiting chain exists | P1 -> R1 -> P2 -> R2 -> P1 |

Deadlock requires all four conditions at once. Breaking any one of them prevents deadlock.

## 2. HW1-4: The Deadlock Point and the Process-Resource Graph

### The Key to the Problem

Each process's resource sequence:

```
request R1 -> request R2 -> request R1 -> release R1 -> release R2 -> release R1
```

Step 3 is the crux: the process already holds one R1 and one R2 and wants another R1. There are only two R1 instances in total.

### One Path to Deadlock

| Step | Operation | Free R1 | Free R2 | Held by P1 | Held by P2 | Result |
| --- | --- | --- | --- | --- | --- | --- |
| ① | P1 requests R1 | 2 -> 1 | 1 | R1×1 | - | Success |
| ② | P2 requests R1 | 1 -> 0 | 1 | R1×1 | R1×1 | Success; R1 is exhausted |
| ③ | P1 requests R2 | 0 | 1 -> 0 | R1×1 + R2 | R1×1 | Success; R2 is exhausted |
| ④ | P1 requests R1 (second time) | 0 | 0 | - | - | P1 blocks |
| ⑤ | P2 requests R2 | 0 | 0 | - | - | P2 blocks; deadlock |

The sequence with the roles of P1 and P2 swapped also works.

### The Graph at the Deadlock Point

- Assignment edges (resource -> process): R1 -> P1, R1 -> P2, R2 -> P1
- Request edges (process -> resource): P1 -> R1, P2 -> R2

Draw resources as rectangles with one dot per instance (two dots for R1, one for R2) and processes as circles.

![HW1-4 Process-resource allocation graph](../figures/hw1-q4-resource-graph-dark.png)

### One-Sentence Deadlock Argument

On the cycle P1 -> R1 -> P2 -> R2 -> P1, both R1 instances are allocated to P1 and P2 and the only R2 instance is allocated to P1. No free instance outside the cycle can break the wait, so all four conditions hold and this is a deadlock point.

A cycle does not always mean deadlock. The cycle is locked only when every instance of every resource class on it is already allocated.

### Answer Template

1. Write the progress table: operation, free R1, free R2, holdings of both processes.
2. Mark the instant when both processes are blocked and state the deadlock point.
3. Draw the graph: resource rectangles with instance dots, assignment edges resource -> process, request edges process -> resource.
4. Add the criterion: all resource instances on the cycle are allocated and no free instance can break the cycle.

## 3. HW1-5: Banker's Algorithm

### Three Definitions

- Need = Maximum - Allocation
- Work = currently available resources + resources returned by processes already judged able to finish
- Safe sequence: an order of processes such that each process's Need does not exceed the Work available when its turn comes

![HW1-5 Safe sequence and request evaluation in Banker's algorithm](../figures/hw1-q5-bankers-dark.png)

### (1) Need Table

| Process | Maximum | Allocation | Need |
| --- | --- | --- | --- |
| P1 | (3,2,2) | (1,0,0) | (2,2,2) |
| P2 | (6,1,3) | (5,1,1) | (1,0,2) |
| P3 | (3,1,4) | (2,1,1) | (1,0,3) |
| P4 | (4,2,2) | (0,0,2) | (4,2,0) |

### (2) Safety Check

Initial Available = Work = (1,1,2).

| Round | Process | Need | Work before | Need <= Work | Work after += Allocation |
| --- | --- | --- | --- | --- | --- |
| 1 | P2 | (1,0,2) | (1,1,2) | Yes | (6,2,3) |
| 2 | P1 | (2,2,2) | (6,2,3) | Yes | (7,2,3) |
| 3 | P3 | (1,0,3) | (7,2,3) | Yes | (9,3,4) |
| 4 | P4 | (4,2,0) | (9,3,4) | Yes | (9,3,6) |

A safe sequence ⟨P2, P1, P3, P4⟩ is found, so the system is in a safe state.

### (3)-(5) Three Requests

| Part | Request | ① Request <= Need | ② Request <= Available | State after trial allocation | Safety | Conclusion |
| --- | --- | --- | --- | --- | --- | --- |
| (3) | P2 (1,0,1) | Yes | Yes, Available = (0,1,1) | P2 Alloc = (6,1,2), Need = (0,0,1) | Work = (0,1,1) -> P2 -> (6,2,3) -> P1 -> (7,2,3) -> P3 -> (8,3,4) -> P4; safe | Allocate |
| (4) | P1 (1,0,1) | Yes | No: R1 in Available = (0,1,1) is 0 | No trial allocation | - | Cannot allocate: not enough resources, block |
| (5) | P3 (0,0,1) | Yes | Yes | Available = (0,1,0), P3 Alloc = (2,1,2), Need = (1,0,2) | With Work = (0,1,0), none of P1, P2, P3, P4 has Need <= Work | Cannot allocate: unsafe, roll back |

Why (5) sticks at Work = (0,1,0): P1 needs 2 R1, P2 needs 1 R3, P3 needs 1 R1, and P4 needs 4 R1; none can be satisfied.

### Two Rejection Reasons

- Not enough resources: Request <= Available fails, as in (4).
- Unsafe: the trial allocation is possible, but no safe sequence exists afterwards, as in (5).

Unsafe does not mean deadlocked already. It means "continuing this way may deadlock in the future", so Banker's algorithm conservatively refuses.

### Answer Template

1. Copy the Need table with three columns: Maximum, Allocation, Need.
2. Write the safety check with four columns: Work, Need, Need <= Work, Work += Allocation. Add the full Allocation of each passing process back to Work.
3. For each request, write the three steps: (1) Request <= Need; (2) Request <= Available; (3) trial allocation and safety check. Allocate if safe; roll back and block if unsafe.
4. State the conclusion as "can allocate" or "cannot allocate: not enough resources / unsafe (roll back)".

### Common Mistakes

1. Parts (4) and (5) start from the state after the allocation in (3) takes effect; Available is already (0,1,1).
2. In the safety check, add the process's full Allocation to Work after it passes, not just its Need.
3. The rejection reasons in (4) and (5) differ; keep them separate in the answer.
4. A failed trial allocation must be rolled back; do not treat the trial state as the real state.
5. Unsafe is not the same as already deadlocked.

## 4. Deadlock Handling in the Real World

- Databases (SQL Server, InnoDB) maintain a wait-for graph and roll back one cheap transaction when a cycle is detected. SQL Server's error number is 1205.
- The Linux kernel's lockdep checks lock ordering; engineering practice uses "acquire all locks in a fixed order" to break circular wait.
- Banker's algorithm requires knowing every process's maximum demand in advance, so real systems rarely run it directly. The exam tests the reasoning about safe states.

## 5. Practice

### Set A (L1-L2, one minute each)

1. True or false: a cycle in a process-resource allocation graph always means deadlock.
2. Fill in: a request edge points from ____ to ____; an assignment edge points from ____ to ____.
3. Fill in: Need = ____; a safe state means ____.
4. True or false: when the system is in an unsafe state, deadlock has already occurred.
5. Choose: in Banker's algorithm, after both Request <= Need and Request <= Available hold, the next step is ( ).
   A. Allocate directly B. Trial allocation plus safety check C. Roll back immediately D. Wake the waiting queue
6. True or false: after a process passes the safety check, its held Allocation is added to Work.
7. Fill in: one safe sequence for the initial state of HW1-5 is ____.

Set A answers: 1 false; 2 process -> resource, resource -> process; 3 Max - Allocation, a safe sequence exists that lets every process finish in turn; 4 false; 5 B; 6 true; 7 ⟨P2, P1, P3, P4⟩ (⟨P2, P3, P1, P4⟩ and others also work).

### Set B (L3, 10 minutes each)

1. A system has 2 instances of resource class R1 and 2 instances of R2, shared by P1 and P2. Both processes use resources in the order request R1 -> request R2 -> request R1 -> release R1 -> release R2 -> release R1. Describe a reachable deadlock point and draw the process-resource allocation graph at that point.

2. A system has three resource classes R1, R2, R3, with current Available = (1,1,1):

   | Process | Maximum | Allocation |
   | --- | --- | --- |
   | P1 | (2,1,1) | (1,0,1) |
   | P2 | (1,1,1) | (1,1,0) |
   | P3 | (2,2,1) | (0,1,0) |
   | P4 | (1,0,3) | (0,0,1) |

   (1) Compute each process's Need.
   (2) Is the system safe? Give one safe sequence.
   (3) Can P4's request (1,0,1) be granted?
   (4) Can P2's request (0,0,1) be granted?
   (5) Starting from (4), can P1's request (1,1,0) be granted?

### Set C (L4, 15 minutes)

After the allocation in part (3) of HW1-5, Available = (0,1,1). Starting from that state, evaluate the following two requests independently:

- Request A: P1 requests (0,1,0)
- Request B: P1 requests (0,0,1)

Write the full evaluation for each, state whether it can be granted, and explain why the two conclusions differ.

The answers to Sets B and C are omitted: work them out independently, then check the steps against the reference solutions for the original homework problems.
