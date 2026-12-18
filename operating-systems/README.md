# Operating Systems — Final Review Notes

Final-exam review material for a Chinese university Operating Systems course, covering Lectures 1–5 (overview, processes/threads, CPU scheduling, concurrency and race conditions, process/thread synchronization) plus full worked solutions to Homework 1–4.

## Contents

| File | Description |
| :--- | :--- |
| `OS 第1-5讲 重点笔记.md` / `.pdf` | Chinese key notes: definitions, tables, checklists, exam pitfall quick-reference |
| `OS 第1-5讲 巩固讲解.md` / `.pdf` | Chinese explained guide: the causal reasoning behind each topic, self-test questions, graded practice sets |
| `操作系统作业1 参考答案.md` / `.pdf` | Chinese solutions to Homework 1: preemptive priority scheduling, FCFS/HRRF, round-robin, deadlock and resource-allocation graphs, Banker's algorithm, producer–consumer, precedence graphs |
| `操作系统作业2 参考答案.md` / `.pdf` | Chinese solutions to Homework 2: TLB and effective access time, dynamic partitioning (FF/BF/WF), paging, FIFO/LRU page replacement, CLOCK, segmented–paged addresses |
| `操作系统作业3 参考答案.md` / `.pdf` | Chinese solutions to Homework 3: double/single buffering, disk scheduling, cluster-to-physical-address mapping, commander–soldier synchronization, two-level scheduling, dynamic priority |
| `操作系统作业4 参考答案.md` / `.pdf` | Chinese solutions to Homework 4: inode multi-level indexing, bit-map disk management, linked allocation/FAT, FCB decomposition, grouped free-block linking |
| `en/` | Complete English editions of all six documents (Markdown + PDF) |

## Exam coverage

- **L01 Overview**: definition and four characteristics (concurrency, sharing, virtual, asynchrony), kernel/user mode, interrupts and exceptions, kernel structures, system calls.
- **L02 Programs, processes, threads**: PCB, five-state model, process control primitives, IPC, user-level vs kernel-level threads.
- **L03 CPU scheduling**: context switching, three-level scheduling, six evaluation metrics, FCFS/SJF/SRTN/HRRN/priority/RR/multilevel feedback queue.
- **L04 Concurrency and race conditions**: critical sections, four synchronization criteria, software methods (Peterson) and hardware methods (TSL, Swap, CAS).
- **L05 Process/thread synchronization**: semaphores, producer–consumer, readers–writers, dining philosophers, monitors.
- **Homework 1–4** cover the calculation and programming question types: Gantt charts, banker's algorithm, page replacement, disk scheduling, PV synchronization, and file-system layout.

## Source and cleanup notes

- The source notes were personal study material; personal wording (e.g. interactive grading instructions, "teacher's answer", unresolved markers) was trimmed and structural HTML/mermaid markup replaced with plain Markdown so the documents render cleanly on GitHub and in print.
- All six Markdown files are mirrored 1:1 in English under `en/`.

## License

[MIT License](LICENSE) © 2026 Akiro

---

# 操作系统 — 期末复习笔记

中国高校《操作系统》课程期末复习资料，覆盖第 1–5 讲（概述、进程与线程、CPU 调度、并发与竞态、进程线程同步），并附作业 1–4 的完整参考答案。

## 内容

| 文件 | 说明 |
| :--- | :--- |
| `OS 第1-5讲 重点笔记.md` / `.pdf` | 中文重点笔记：定义、表格、清单与考场易错点速查 |
| `OS 第1-5讲 巩固讲解.md` / `.pdf` | 中文巩固讲解：讲因果、合上笔记自测，以及分组练习 |
| `操作系统作业1 参考答案.md` / `.pdf` | 中文作业 1 答案：抢占式优先级调度、FCFS/HRRF、时间片轮转、死锁与资源分配图、银行家算法、生产者–消费者、前趋图 |
| `操作系统作业2 参考答案.md` / `.pdf` | 中文作业 2 答案：快表与有效访问时间、可变分区（FF/BF/WF）、页式存储、FIFO/LRU 页面置换、CLOCK、段页式地址 |
| `操作系统作业3 参考答案.md` / `.pdf` | 中文作业 3 答案：双缓冲/单缓冲、磁盘调度、簇号转物理地址、指挥官–士兵同步、两级调度、动态优先数 |
| `操作系统作业4 参考答案.md` / `.pdf` | 中文作业 4 答案：inode 多级索引、位示图管理磁盘、链接分配/FAT、FCB 分解、成组链接法 |
| `en/` | 上述六份文档的完整英文版（Markdown + PDF） |

## 考点覆盖

- **L01 概述**：定义与四特征（并发、共享、虚拟、异步）、内核态与用户态、中断与异常、内核结构、系统调用。
- **L02 程序·进程·线程**：PCB、五状态模型、进程控制原语、进程通信、用户级线程与内核级线程。
- **L03 CPU 调度**：上下文切换、三级调度、六个评价指标、FCFS/SJF/SRTN/HRRN/优先级/RR/多级反馈队列。
- **L04 并发与竞态**：临界区、同步机制四准则、软件方法（Peterson）与硬件方法（TSL、Swap、CAS）。
- **L05 进程线程同步**：信号量、生产者–消费者、读者–写者、哲学家进餐、管程。
- **作业 1–4**：覆盖计算类与编程类题型——甘特图、银行家算法、页面置换、磁盘调度、PV 同步与文件系统布局。

## 来源与整理说明

- 原始笔记为个人复习资料；已清理个人化措辞（如互动判分说明、"老师答案"、待确认标记），并把 HTML/mermaid 标记改为标准 Markdown，使 GitHub 预览与打印版式一致。
- 六份 Markdown 文档在 `en/` 下均有 1:1 英文镜像版。

## 许可

[MIT License](LICENSE) © 2026 Akiro
