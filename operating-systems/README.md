# Operating Systems — Final Review Notes

Final-exam review material for a Chinese university Operating Systems course. The folder combines a concept handbook, a lecture series organized around the homework problems, a from-scratch walkthrough of Homework 1, and fully worked solutions to Homework 1–4, all with diagrams.

## Contents

| File | Description |
| :--- | :--- |
| `OS 概念册（四份作业范围）.md` / `.pdf` | Concept handbook: definitions, rules, comparisons, and commonly confused points across all four homework sets, plus a 20-question self-test with answers |
| `OS 第一部分 第01讲 进程与调度.md` / `.pdf` | Lecture 01: process states, multiprogramming, the four metrics, FCFS/SJF/HRRF/priority/RR, dynamic priority and aging, two-level scheduling, exam format, practice sets |
| `OS 第一部分 第02讲 死锁与银行家.md` / `.pdf` | Lecture 02: the four necessary conditions for deadlock, process-resource allocation graphs, Banker's algorithm (Need, safe sequence, request evaluation, rollback), practice sets |
| `OS 第二部分 HW1 逐题精讲.md` / `.pdf` | Homework 1 walkthrough from zero background: every term explained, the original problem reproduced, and each step derived; covers HW1-1 to HW1-8 with 10 diagrams |
| `操作系统作业1 参考答案.md` / `.pdf` | Homework 1 solutions: preemptive priority scheduling, FCFS/HRRF, round-robin, deadlock and resource-allocation graphs, Banker's algorithm, producer–consumer, precedence graphs |
| `操作系统作业2 参考答案.md` / `.pdf` | Homework 2 solutions: TLB and effective access time, dynamic partitioning (FF/BF/WF), paging, FIFO/LRU page replacement, CLOCK, segmented–paged addresses |
| `操作系统作业3 参考答案.md` / `.pdf` | Homework 3 solutions: double/single buffering, disk scheduling, cluster-to-physical-address mapping, commander–soldier synchronization, two-level scheduling, dynamic priority |
| `操作系统作业4 参考答案.md` / `.pdf` | Homework 4 solutions: inode multi-level indexing, bit-map disk management, linked allocation/FAT, FCB decomposition, grouped free-block linking |
| `figures/` | 22 diagrams referenced by the Markdown files: print-friendly SVGs for the homework solutions and slide-style PNGs for the lectures and the walkthrough |
| `en/` | Complete English editions of all eight documents (Markdown + PDF) |

## Exam coverage

- **Processes and scheduling**: ready/running/blocked, the ready queue, context switching, preemption, multiprogramming, CPU utilization, turnaround and weighted turnaround, FCFS, SJF/SPF, HRRF, priority, RR, dynamic priority with aging, job vs process scheduling.
- **Deadlock and Banker's algorithm**: the four necessary conditions, request/assignment edges, cycles vs deadlock, Need/Work/safe sequence, the three-step request evaluation, and the difference between "not enough resources" and "unsafe".
- **Memory management**: logical vs physical addresses, page tables, TLB and effective access time, first/best/worst fit, page replacement (FIFO, LRU, CLOCK), Belady's anomaly, segmented-paged addressing.
- **I/O and disks**: single/double buffering and their steady-state formulas, disk geometry, cluster-to-CHS conversion, seek/rotation/transfer time, SSTF and elevator scheduling, optimal record layout.
- **File systems**: contiguous/linked/indexed allocation, inode multi-level indexing, FAT, FCB decomposition, bit maps, grouped free-block linking.
- **Synchronization**: semaphores, mutex vs synchronization vs counting semaphores, producer–consumer, customer–cashier, driver–conductor, and precedence graphs with PV operations.

The Part 1 lecture series is written around the homework problems. Lectures 01–02 are included here; later lectures follow the same pattern as they are completed.

Diagrams are shared between the Chinese and English editions, so the labels inside the figures are in Chinese; the surrounding text explains each figure.

## Source and cleanup notes

- The source notes were personal study material. Personal wording (interactive grading instructions, progress logs, "teacher's answer" references, unresolved markers) was removed, and structural HTML/mermaid markup was replaced with plain Markdown so the documents render cleanly on GitHub and in print.
- Diagrams that were embedded as base64 data URIs were extracted into `figures/` with ASCII file names; both the Chinese and English editions reference the same files.
- The instructor's original DOCX answer files are not redistributed; the solutions here are rewritten and expanded.
- All eight Markdown files are mirrored 1:1 in English under `en/`.

## License

[MIT License](LICENSE) © 2026 Akiro

---

# 操作系统 — 期末复习笔记

中国高校《操作系统》课程期末复习资料。本文件夹把概念手册、按作业题组织的讲次笔记、HW1 零基础逐题精讲，以及作业 1–4 的完整参考答案合在一起，全部配图。

## 内容

| 文件 | 说明 |
| :--- | :--- |
| `OS 概念册（四份作业范围）.md` / `.pdf` | 概念手册：四份作业范围内的定义、规则、对比与易混点，附 20 题概念自测及答案 |
| `OS 第一部分 第01讲 进程与调度.md` / `.pdf` | 第 01 讲：进程状态、多道程序、四个指标、FCFS/SJF/HRRF/优先级/RR、动态优先数与老化、两层调度、考场形态与练习 |
| `OS 第一部分 第02讲 死锁与银行家.md` / `.pdf` | 第 02 讲：死锁四条件、进程-资源分配图、银行家算法（Need、安全序列、请求判定、回滚）与练习 |
| `OS 第二部分 HW1 逐题精讲.md` / `.pdf` | HW1 零基础逐题讲解：先解释术语，再贴原题，从第一步开始推；覆盖 HW1-1 至 HW1-8，含 10 张配图 |
| `操作系统作业1 参考答案.md` / `.pdf` | 作业 1 答案：抢占式优先级调度、FCFS/HRRF、时间片轮转、死锁与资源分配图、银行家算法、生产者–消费者、前趋图 |
| `操作系统作业2 参考答案.md` / `.pdf` | 作业 2 答案：快表与有效访问时间、可变分区（FF/BF/WF）、页式存储、FIFO/LRU 页面置换、CLOCK、段页式地址 |
| `操作系统作业3 参考答案.md` / `.pdf` | 作业 3 答案：双缓冲/单缓冲、磁盘调度、簇号转物理地址、指挥官–士兵同步、两级调度、动态优先数 |
| `操作系统作业4 参考答案.md` / `.pdf` | 作业 4 答案：inode 多级索引、位示图管理磁盘、链接分配/FAT、FCB 分解、成组链接法 |
| `figures/` | 文档引用的 22 张配图：作业答案使用适合打印的 SVG，讲次与精讲使用幻灯片风格 PNG |
| `en/` | 上述八份文档的完整英文版（Markdown + PDF） |

## 考点覆盖

- **进程与调度**：就绪/运行/阻塞、就绪队列、上下文切换、抢占、多道程序、CPU 利用率、周转与带权周转、FCFS、SJF/SPF、HRRF、优先级、RR、动态优先数与老化、作业调度与进程调度。
- **死锁与银行家算法**：四个必要条件、请求边/分配边、有环与死锁、Need/Work/安全序列、请求判定三步，以及「资源不够」与「不安全」的区别。
- **内存管理**：逻辑地址与物理地址、页表、快表与有效访问时间、首次/最佳/最差适应、页面置换（FIFO、LRU、CLOCK）、Belady 异常、段页式地址。
- **I/O 与磁盘**：单缓冲/双缓冲及稳态公式、磁盘几何、簇号转 CHS、寻道/旋转/传输时间、SSTF 与电梯调度、记录优化分布。
- **文件系统**：连续/链接/索引分配、inode 多级索引、FAT、FCB 分解、位示图、成组链接法。
- **同步**：信号量、互斥/同步/计数信号量、生产者–消费者、顾客–收银员、司机–售票员、前趋图与 PV 操作。

第一部分讲次按作业题组织。本次收录第 01–02 讲，后续讲次完成后按同一体例补充。

配图由中英文版本共用，图内标注为中文；正文对每张图都有解释。

## 来源与整理说明

- 原始笔记为个人复习资料。已清理个人化措辞（互动判分说明、进度记录、"老师答案"、待确认标记），并把 HTML/mermaid 标记改为标准 Markdown，使 GitHub 预览与打印版式一致。
- 原先以内联 base64 嵌入的配图已提取到 `figures/`，文件名统一为 ASCII；中英文版本引用同一套文件。
- 不转载教师原始的 DOCX 答案文件；本文件夹中的答案均为重写与扩写。
- 八份 Markdown 文档在 `en/` 下均有 1:1 英文镜像版。

## 许可

[MIT License](LICENSE) © 2026 Akiro
