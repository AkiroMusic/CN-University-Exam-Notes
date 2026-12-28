# Operating System Homework 2

# Problem 1: TLB and Effective Access Time

## Problem Review

Paged memory management system: one main memory access takes 100ns, one TLB access takes 20ns; with 32 TLB entries the hit rate is 90%. (1) Time to access one memory cell by logical address without a TLB? (2) How much faster is memory access on average with the TLB?

## Background

- **One memory access under paging**: after the CPU issues a logical address, the hardware must first consult the **page table** to obtain the physical frame number, then **access main memory again** to fetch the data -- without any acceleration, one data access actually requires **2 main memory accesses**.
- **TLB (Translation Lookaside Buffer)**: a fast associative cache holding recently used "page number -> frame number" mappings, much faster to access than the page table in main memory.
- **Effective Access Time (EAT)** (hit probability alpha, TLB access lambda, memory access t):
  - TLB hit: TLB lookup lambda + data access t;
  - TLB miss: TLB lookup lambda + page table lookup t + data access t;
  - **EAT = alpha(lambda + t) + (1 - alpha)(lambda + 2t)**.
- Without a TLB the reference value is EAT0 = 2t (page table lookup + data access).

## Detailed Steps

**(1) Without a TLB**: one page table lookup + one data access = 2 x 100ns.

**(2) With a TLB** (lambda=20ns, t=100ns, alpha=0.9):

- Hit (probability 0.9): 20 + 100 = 120ns
- Miss (probability 0.1): 20 + 100 + 100 = 220ns
- EAT = 0.9 x 120 + 0.1 x 220 = 108 + 22 = **130ns**

Speed comparison: 200ns / 130ns approx. **1.54x** (saves 70ns per access, about 35%).

## Final Answer

1. Without a TLB: **2 x 100 = 200ns**.
2. With a TLB the average memory access time is **130ns**, a speedup to **200/130 approx. 1.54x** of the original.

## Common Pitfalls

1. The miss path is **3 accesses** (TLB + page table in memory + data access); forgetting the TLB access gives 210ns.
2. For "how much faster", either 70ns or 1.54x is fine, but state clearly whether it is "1.54x as fast" or "saves 35%" to avoid ambiguity.
3. On a hit the page table in memory is **not** accessed -- the TLB directly provides the frame number.

---

# Problem 2: Variable Partitioning: FF / BF / WF Allocation

## Problem Review

Free partitions in address order: W1(10K), W2(4K), W3(20K), W4(18K), W5(7K), W6(9K), W7(12K), W8(15K). Request sequence: J1(12K), J2(10K), J3(9K). Give the allocation process for First Fit (FF), Best Fit (BF), and Worst Fit (WF).

## Background

- **First Fit (FF)**: scan the free partition list in **address** order and pick the **first** partition with size >= request.
- **Best Fit (BF)**: pick the **smallest** partition that satisfies the request (often keeping free partitions sorted by increasing size).
- **Worst Fit (WF)**: pick the **largest** partition (sorted by decreasing size).
- All three leave the remainder as a new free partition (splitting).

![HW2 Q2 FF / BF / WF allocation results compared](../figures/hw2-q2-memory-fit.svg)

## Detailed Steps and Allocation Process

### FF (find the first large enough partition in address order)

| Request | Scan result | Allocation | Free partition change |
|---|---|---|---|
| J1(12K) | W1(10) too small, W2(4) too small, **W3(20)** fits | J1->W3 | W3 becomes 8K |
| J2(10K) | **W1(10)** exactly fits | J2->W1 | W1 used up |
| J3(9K) | W2(4) too small, W3's remaining 8K too small, **W4(18)** fits | J3->W4 | W4 becomes 9K |

### BF (pick the smallest partition satisfying the request each time)

| Request | Candidates (>= request) | Smallest | Allocation |
|---|---|---|---|
| J1(12K) | W3(20), W4(18), W7(12), W8(15) | **W7(12)** | J1->W7, used up |
| J2(10K) | W1(10), W3(20), W4(18), W8(15) | **W1(10)** | J2->W1, used up |
| J3(9K) | W3(20), W4(18), W8(15), W6(9) | **W6(9)** | J3->W6, used up |

### WF (pick the largest partition each time)

| Request | Largest | Allocation | Free partition change |
|---|---|---|---|
| J1(12K) | **W3(20)** | J1->W3 | W3 becomes 8K |
| J2(10K) | Remaining largest **W4(18)** | J2->W4 | W4 becomes 8K |
| J3(9K) | Remaining largest **W8(15)** | J3->W8 | W8 becomes 6K |

## Final Answer

- FF: J1->W3 (8K left), J2->W1 (used up), J3->W4 (9K left).
- BF: J1->W7, J2->W1, J3->W6 (all three partitions exactly used up).
- WF: J1->W3 (8K left), J2->W4 (8K left), J3->W8 (6K left).

## Common Pitfalls

1. BF does not give J1 W3(20K) -- that is "next largest", not "smallest satisfying"; W7(12K) exactly equals the request and is optimal.
2. FF looks only at address order, not size; W1 is first, so J2(10K) lands directly in W1.
3. WF must **re-examine** the remaining free partitions for the largest after every allocation (W4's 18K is its original size, not W3's remainder).

---

# Problem 3: Paging: Logical Address Format and Page Table Size

## Problem Review

Paging: each process has a 32-page logical space, each page 2KB; physical space 1MB. (1) Write the logical address format; (2) ignoring access permission bits, how many entries does the page table have? How many bits does each entry need at minimum?

## Background

- **Logical address = page number + page offset**: page number bits determined by the number of pages (ceil(log2(pages))), offset bits by the page size (log2(page size)).
- **Page table**: one per process, number of entries = number of logical pages; each entry stores the **physical frame number** of that page; the frame number bits are determined by the total number of frames in physical space.

## Detailed Steps

**(1) Logical address format**:

- Page offset: 2KB = 2^11 -> **11 bits**;
- Page number: 32 pages = 2^5 -> **5 bits**;
- Total logical address length 5 + 11 = **16 bits**.

Format (high bits on the left):

![HW2 Q3 Logical address format under paging](../figures/hw2-q3-address.svg)

**(2) Page table**:

- Number of page table entries = number of logical pages = **32 entries**;
- Physical space 1MB = 2^20 B, frame size = page size = 2KB -> number of frames = 2^20 / 2^11 = 2^9 = 512 -> frame number **9 bits**;
- Ignoring access permission bits, each page table entry must hold at least one frame number: **at least 9 bits**.

## Final Answer

1. Logical address 16 bits: **page number 5 bits + page offset 11 bits**.
2. Page table **32 entries**, each entry at least **9 bits** (can hold 512 frame numbers).

## Common Pitfalls

1. The number of page table entries is determined by the number of **logical** pages (32), while the entry width is determined by the number of **physical** frames (9 bits) -- do not mix up the two directions.
2. "Ignoring access permission bits" is a hint: no need to reserve space for status/protection bits.
3. The offset bits are computed from the page **size** (2KB -> 11 bits), not from the number of pages.

---

# Problem 4: FIFO and LRU Page Replacement (3 Frames)

## Problem Review

Reference string: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5; memory has 3 frames, initially empty. Give the page change process and the number of page faults for FIFO and LRU.

## Background

- **Page fault**: the referenced page is not in memory -> page fault interrupt -> page in; initially all frames are empty, so the first 3 references must fault.
- **FIFO**: evict the page loaded **earliest** (depends only on load order, not recent use).
- **LRU**: evict the page **least recently used** (friendly to locality).
- This string is the classic example of **Belady's anomaly**: FIFO gives 9 faults with 3 frames and 10 faults with 4 frames.

## FIFO Process (evict earliest loaded)

| Step | Reference | Frame 1 | Frame 2 | Frame 3 | Result | Notes |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | -- | -- | fault | load |
| 2 | 2 | 1 | 2 | -- | fault | load |
| 3 | 3 | 1 | 2 | 3 | fault | load |
| 4 | 4 | 4 | 2 | 3 | fault | evict 1, loaded earliest |
| 5 | 1 | 4 | 1 | 3 | fault | evict 2 |
| 6 | 2 | 4 | 1 | 2 | fault | evict 3 |
| 7 | 5 | 5 | 1 | 2 | fault | evict 4 |
| 8 | 1 | 5 | 1 | 2 | **hit** | |
| 9 | 2 | 5 | 1 | 2 | **hit** | |
| 10 | 3 | 5 | 3 | 2 | fault | evict 1 |
| 11 | 4 | 5 | 3 | 4 | fault | evict 2 |
| 12 | 5 | 5 | 3 | 4 | **hit** | |

**FIFO page faults = 9**.

## LRU Process (evict least recently used)

| Step | Reference | Frame 1 | Frame 2 | Frame 3 | Result | Notes |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | -- | -- | fault | |
| 2 | 2 | 1 | 2 | -- | fault | |
| 3 | 3 | 1 | 2 | 3 | fault | |
| 4 | 4 | 4 | 2 | 3 | fault | 1 is least recently used, evict 1 |
| 5 | 1 | 4 | 1 | 3 | fault | 2 is least recently used, evict 2 |
| 6 | 2 | 4 | 1 | 2 | fault | 3 is least recently used, evict 3 |
| 7 | 5 | 5 | 1 | 2 | fault | 4 is least recently used, evict 4 |
| 8 | 1 | 5 | 1 | 2 | **hit** | 1 becomes most recently used |
| 9 | 2 | 5 | 1 | 2 | **hit** | 2 becomes most recently used |
| 10 | 3 | 3 | 1 | 2 | fault | 5 is least recently used (not referenced since step 7), evict 5 |
| 11 | 4 | 3 | 4 | 2 | fault | 1 is least recently used (step 8), evict 1 |
| 12 | 5 | 3 | 4 | 5 | fault | 2 is least recently used (step 9), evict 2 |

**LRU page faults = 10**.

## Final Answer

- FIFO: **9** faults (3 hits); LRU: **10** faults (2 hits).

## Common Pitfalls

1. FIFO steps 8 and 9 are **hits**; do not record them as faults (this is where the wrong count of 10 usually comes from).
2. LRU step 10 evicts **5** (not referenced since step 7), not 1; recording the "last used time" step by step prevents mistakes.
3. On a hit the frame position does not change (the page order in the table only reflects eviction logic, not hardware page movement).

---

# Problem 5: LRU Scheduling Process and Physical Addresses (4 Frames, Page Size 100B)

## Problem Review

Paged virtual memory, main memory 400B divided into 4 frames (numbered 0~3), LRU algorithm. Virtual address sequence: 22, 214, 146, 618, 270, 490, 492, 96, 128. (1) Page trace; (2) memory scheduling process (prefer the lowest-numbered frame); (3) physical address sequence; (4) page fault rate.

## Background

- Main memory 400B / 4 frames -> **frame size (page size) = 100B**; page p covers [100p, 100p+99], page number = floor(virtual address / 100).
- **LRU**: on a fault with no free frame, evict the page **least recently used**; with free frames, place in the lowest-numbered frame as required.
- **Physical address = frame number x 100 + page offset** (page offset = virtual address mod 100).

## (1) Page Trace

| Virtual address | 22 | 214 | 146 | 618 | 270 | 490 | 492 | 96 | 128 |
|---|---|---|---|---|---|---|---|---|---|
| Page number | 0 | 2 | 1 | 6 | 2 | 4 | 4 | 0 | 1 |

Page trace: **0, 2, 1, 6, 2, 4, 4, 0, 1**.

## (2) Memory Scheduling Process (LRU, 4 Frames, Prefer Low-Numbered Frames)

| Step | Page | Frame 0 | Frame 1 | Frame 2 | Frame 3 | Result | Notes |
|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | -- | -- | -- | fault | free frame 0 |
| 2 | 2 | 0 | 2 | -- | -- | fault | free frame 1 |
| 3 | 1 | 0 | 2 | 1 | -- | fault | free frame 2 |
| 4 | 6 | 0 | 2 | 1 | 6 | fault | free frame 3 |
| 5 | 2 | 0 | 2 | 1 | 6 | **hit** | frame 1 |
| 6 | 4 | **4** | 2 | 1 | 6 | fault | no free frame; least recently used = 0 (not referenced since step 1) -> evict page 0 in frame 0 |
| 7 | 4 | 4 | 2 | 1 | 6 | **hit** | frame 0 |
| 8 | 0 | 4 | 2 | **0** | 6 | fault | least recently used = 1 (not referenced since step 3) -> evict page 1 in frame 2 |
| 9 | 1 | 4 | 2 | 0 | **1** | fault | least recently used = 6 (not referenced since step 4) -> evict page 6 in frame 3 |

(Bold marks the page newly loaded at that step.)

## (3) Physical Address Sequence

| Virtual address | Page number | Page offset | Frame loaded | Physical address = frame x 100 + offset |
|---|---|---|---|---|
| 22 | 0 | 22 | 0 | 0 x 100 + 22 = **22** |
| 214 | 2 | 14 | 1 | 1 x 100 + 14 = **114** |
| 146 | 1 | 46 | 2 | 2 x 100 + 46 = **246** |
| 618 | 6 | 18 | 3 | 3 x 100 + 18 = **318** |
| 270 | 2 | 70 | 1 | 1 x 100 + 70 = **170** |
| 490 | 4 | 90 | 0 | 0 x 100 + 90 = **90** |
| 492 | 4 | 92 | 0 | 0 x 100 + 92 = **92** |
| 96 | 0 | 96 | 2 | 2 x 100 + 96 = **296** |
| 128 | 1 | 28 | 3 | 3 x 100 + 28 = **328** |

Physical address sequence: **22, 114, 246, 318, 170, 90, 92, 296, 328**.
(Note that the physical address uses the frame number **at that moment**: after step 6's replacement page 4 is in frame 0, so 490->90, 492->92; after step 8's replacement page 0 is in frame 2, so 96->296.)

## (4) Page Fault Rate

7 faults / 9 references: **7/9 approx. 77.8%**.

## Final Answer

1. Page trace 0, 2, 1, 6, 2, 4, 4, 0, 1.
2. Scheduling process as in the table above (eviction order: page 0 -> page 1 -> page 6).
3. Physical address sequence 22, 114, 246, 318, 170, 90, 92, 296, 328.
4. Page fault rate **7/9 approx. 77.8%**.

## Common Pitfalls

1. Page size is derived: 400B / 4 frames = 100B; do not fall back on the "power of two" habit.
2. Replacement happens **in a specific frame** (LRU only decides which page to evict; the new page goes into the frame where the evicted page was): page 0 enters the second time in frame 2 (it evicts page 1 from frame 2).
3. Hit pages (steps 5, 7) must also refresh their "last used time", otherwise the LRU decision at step 6 would be wrong.
4. The denominator of the page fault rate is the **number of references, 9**, not the number of distinct pages in the trace.

---

# Problem 6: FIFO and CLOCK Replacement (Access to 17CAH at Time 260)

## Problem Review

Logical and physical address spaces are both 64KB, byte-addressed; page size 1KB; a process has at most 6 pages; fixed allocation with local replacement, 4 frames allocated. Before time 260:

| Page number | Frame number | Load time | Reference bit |
|---|---|---|---|
| 0 | 7 | 130 | 1 |
| 1 | 4 | 230 | 1 |
| 2 | 2 | 200 | 1 |
| 3 | 9 | 160 | 1 |

Access logical address 17CAH: (1) Page number? (2) Physical address under FIFO? (3) Physical address under CLOCK (pointer moves clockwise, currently pointing at frame 2; the frame ring is ordered by frame number 2->4->7->9, frame 2 holds page 2, frame 4 holds page 1, frame 7 holds page 0, frame 9 holds page 3).

## Background

- **Address split**: page size 1KB = 2^10 -> page offset 10 bits; logical space 64KB = 2^16 -> page number 6 bits.
- **Fixed allocation with local replacement**: the process can replace only within its own 4 frames; replacement candidates = the 4 resident pages of the process.
- **FIFO**: evict the page with the **earliest load time**.
- **CLOCK (simplified NRU)**: scan each page's reference bit in a circle -- if 1, clear it to 0 and advance; if 0, evict that page, load the new page, set its reference bit to 1, and leave the pointer at that position.
- Hexadecimal address: 1 hex digit = 4 binary bits, 17CAH = 0001 0111 1100 1010B.

## (1) Page Number

17CAH = 0001 0111 1100 1010B:

- High 6 bits = 000101B = **5** -> page number 5 (page 5 is not in the resident set, causing a page fault);
- Low 10 bits = 11 1100 1010B = 3CAH = **970** -> page offset.

## (2) FIFO

Load times of the 4 resident pages: page0=130, page1=230, page2=200, page3=160 -> earliest = **page 0**.
Evict page 0 (frame 7); page 5 is loaded into frame 7:

Physical address = 7 x 1024 + 970 = 7168 + 970 = 8138 = **1FCAH**.

## (3) CLOCK

Scan clockwise starting from frame 2 (ring order 2->4->7->9->2...), all 4 resident reference bits are 1:

| Round | Frame (page) | Reference bit | Action |
|---|---|---|---|
| 1 | 2 (page 2) | 1->0 | clear to 0, pointer -> frame 4 |
| 1 | 4 (page 1) | 1->0 | clear to 0, pointer -> frame 7 |
| 1 | 7 (page 0) | 1->0 | clear to 0, pointer -> frame 9 |
| 1 | 9 (page 3) | 1->0 | clear to 0, pointer -> frame 2 |
| 2 | 2 (page 2) | already 0 | **evict page 2**, load page 5 into frame 2, set reference bit to 1 |

Physical address = 2 x 1024 + 970 = 2048 + 970 = 3018 = **0BCAH**.

## Final Answer

1. Page number **5** (offset 3CAH = 970).
2. FIFO: evict page 0 -> physical address **1FCAH**.
3. CLOCK: after one full scan clearing all bits to 0, evict page 2 -> physical address **0BCAH**.

## Common Pitfalls

1. The page offset takes the **low 10 bits** (3CAH), not the low 12 bits -- page size 1KB = 2^10.
2. After CLOCK replacement the pointer stays at the evicted page's position (frame 2 in this problem); "scan a full circle clearing all bits, return to the start and evict" is the standard process when all reference bits are 1.
3. FIFO looks at **load time** (130 earliest is page 0); only LRU looks at reference bits/times -- the two algorithms give different results here.
4. Physical address = frame number x 1024 + offset; hex arithmetic: 7 x 400H = 1C00H, 1C00H + 3CAH = 1FCAH.

---

# Problem 7: Segmented-Paging Address Structure

## Problem Review

Physical memory 2^36 bytes; logical space 32 segments, each segment at most 2^12 pages, page size 1024 bytes; segment table + page table translation. Answer 7 questions and show the calculation basis.

## Background

- **Segmented-paging logical address = segment number S + page number within segment P + page offset W**.
- Segment number bits = log2(number of segments); page number bits per segment = log2(max pages per segment); offset bits = log2(page size).
- **Physical address = frame number F + page offset W**; frame size = page size.

## Detailed Steps

- 32 segments = 2^5 -> segment number **5 bits**;
- At most 2^12 pages per segment -> page number within segment **12 bits**;
- Page size 1024 = 2^10 -> page offset **10 bits**.

**(1) Logical address bits** = 5 + 12 + 10 = **27 bits**.
**(2) Segment number** = **5 bits**.
**(3) Page offset** = **10 bits**.
**(4) Frame size** = page size = **1024 bytes (2^10 B)**.
**(5) Frame number bits** = physical address bits - offset bits = 36 - 10 = **26 bits**.
**(6) Total frames** = 2^36 / 2^10 = **2^26**.
**(7) Page table entries** = max pages per segment = 2^12 = **4096 entries** (each process has one page table per segment, and a page table entry corresponds to each page in the segment).

![HW2 Q7 Segmented-paged address structure](../figures/hw2-q7-segment-page.svg)

## Final Answer

| Question | Answer |
|---|---|
| (1) | 27 bits (5+12+10) |
| (2) | 5 bits |
| (3) | 10 bits |
| (4) | 1024 bytes |
| (5) | 26 bits |
| (6) | 2^26 = 67108864 frames |
| (7) | 2^12 = 4096 page table entries |

## Common Pitfalls

1. The logical address width has nothing to do with the **physical** address width (36 bits) -- it is determined by the segment/page structure; do not mix them up.
2. Frame number bits are computed from physical space: 36 - 10 = 26; not from the 12-bit logical page number.
3. Page table entries = the **upper bound on pages per segment**, 2^12, independent of the number of segments (32 is the number of segment table entries).

---

# Problem 8: Dynamic Partitioning First Fit (FF): Final Image After Allocation and Reclamation

## Problem Review

Memory 640K, the low 40K holds the OS, user area 40K~640K (600K). Allocate from low addresses. Request sequence: Job1 requests 200K -> Job2 requests 70K -> Job3 requests 150K -> Job2 releases 70K -> Job4 requests 80K -> Job3 releases 150K -> Job5 requests 100K -> Job6 requests 60K -> Job7 requests 50K -> Job6 releases 60K. Draw the final memory image.

## Background

- **FF (First Fit)**: free partitions are ordered by **address**; take the first partition >= request; the remainder stays as a new free partition.
- **Reclamation (release) rule**: after releasing a partition, must check its **upper and lower neighbors** for free partitions; merge adjacent ones into a larger free partition (otherwise fragmentation would never be reclaimed and later allocations would be wrong) -- the key point of this problem.
- Initial free partition: 40~640 (600K).

## Full Allocation and Reclamation Process (FF)

| Step | Operation | Result (by address) |
|---|---|---|
| 1 | Job1 requests 200K | 40~240 Job1; free 240~640 (400K) |
| 2 | Job2 requests 70K | 240~310 Job2; free 310~640 (330K) |
| 3 | Job3 requests 150K | 310~460 Job3; free 460~640 (180K) |
| 4 | Job2 releases 70K | 240~310 becomes free (neither neighbor is free, no merge) |
| 5 | Job4 requests 80K | FF scan: 240~310 (70K) too small -> **460~540 Job4**; free 240~310 (70K), 540~640 (100K) |
| 6 | Job3 releases 150K | 310~460 becomes free; merges with upper neighbor 240~310 (free) -> **free 240~460 (220K)** |
| 7 | Job5 requests 100K | FF first fit = 240~460 -> **240~340 Job5**; free 340~460 (120K) |
| 8 | Job6 requests 60K | FF: 340~460 (120K) -> **340~400 Job6**; free 400~460 (60K) |
| 9 | Job7 requests 50K | FF: 400~460 (60K) -> **400~450 Job7**; free 450~460 (10K) |
| 10 | Job6 releases 60K | 340~400 becomes free (both neighbors are jobs, no merge) |

## Final Memory Image (by Address, Low to High)

```
640 +----------------+
    | free 100K      |  540~640
540 +----------------+
    | Job4  80K      |  460~540
460 +----------------+
    | free 10K       |  450~460
450 +----------------+
    | Job7  50K      |  400~450
400 +----------------+
    | free 60K       |  340~400
340 +----------------+
    | Job5  100K     |  240~340
240 +----------------+
    | Job1  200K     |  40~240
40  +----------------+
    | OS 40K         |  0~40
0   +----------------+
```

| Address range | Size | Content |
|---|---|---|
| 0 ~ 40K | 40K | Operating system |
| 40 ~ 240K | 200K | Job1 |
| 240 ~ 340K | 100K | Job5 |
| 340 ~ 400K | 60K | free |
| 400 ~ 450K | 50K | Job7 |
| 450 ~ 460K | 10K | free |
| 460 ~ 540K | 80K | Job4 |
| 540 ~ 640K | 100K | free |

Check: allocated 200+100+50+80 = 430K, free 60+10+100 = 170K, 430+170 = 600K = total user area capacity OK.

## Final Answer

Final image as in the diagram/table above: Job1 (40~240), Job5 (240~340), Job7 (400~450), Job4 (460~540) resident; 3 free partitions (340~400 total 60K, 450~460 total 10K, 540~640 total 100K).

## Common Pitfalls

1. **Forgetting to merge at step 6**: after Job3 releases, it merges with the upper free partition (Job2's original 70K) into 240~460 (220K) -- without merging, Job5 would be allocated at 310~410 and the final image would be completely wrong. This is the biggest scoring loss in this problem.
2. When Job4 requests, 240~310 has only 70K < 80K, so FF must skip it and find the next one.
3. When Job6 is released its two neighbors (Job5, Job7) are not free, so no merge occurs -- merging only happens between **adjacent** free partitions.
4. FF is "starting from low addresses" only when free partitions are **ordered by address**; this problem starts in address order, and the remainder stays in its original position after allocation.
