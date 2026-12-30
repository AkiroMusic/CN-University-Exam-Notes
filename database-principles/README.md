# Database Principles and Applications — Exam Review Notes

Final-exam review material for a Chinese university Database Principles and Applications course, covering the full syllabus: chapter-by-chapter notes, chapter test bank with standard answers, mock tests and unit tests with detailed solutions, a 12-chapter review outline, and a quiz web app.

## Contents

| Path | Description |
| :--- | :--- |
| `数据库原理及应用 第01章 数据库系统概论.md` / `.pdf` … `数据库原理及应用 第11-12章 恢复与并发控制.md` / `.pdf` | Chinese chapter notes, 9 files covering Chapters 1–12: worked examples, plain-language explanations, textbook terms, and exam answer templates |
| `数据库原理及应用 考前速通.md` / `.pdf` | Chinese quick-review guide: core terms, one-line chapter summaries, exam structure, relation algebra patterns, SQL templates, normalization steps, E-R rules |
| `数据库原理及应用 极速冲刺复习计划.md` / `.pdf` | Chinese cram plan: time allocation, priority tiers, four-stage study plan, SQL Server templates, a 30-minute pre-exam checklist |
| `数据库原理及应用 复习资料核对说明.md` / `.pdf` | Chinese review notes: syllabus scope, exam structure evidence, answer conflicts and defects found in the source material, SQL Server implementation checks with Microsoft Learn links |
| `数据库原理及应用 测试题目整理.md` / `.pdf` | Chinese chapter-test question bank: 8 sets, 180 questions after deduplicating 1 repeated item (single choice, multiple choice, true/false, fill-in-the-blank, short answer) |
| `数据库原理及应用 测试题目标准答案.md` / `.pdf` | Chinese standard answers for the 180-question bank: quick-reference answers plus per-question explanations |
| `模拟测试/模拟测试一.md` … `模拟测试六.md` (+ `.pdf`) | Chinese mock tests 1–6: 10 single choice, 10 fill-in-the-blank, 5 true/false, and a comprehensive section each |
| `模拟测试/SQL 单元测试.md` (+ `.pdf`) | Chinese SQL unit test: single choice, fill-in-the-blank, short answer, 8 SQL query design questions |
| `模拟测试/数据库安全性与完整性单元测试.md` (+ `.pdf`) | Chinese security and integrity unit test: single choice, fill-in-the-blank, short answer, 7 SQL design questions |
| `模拟测试/模拟测试参考答案（精简版）.pdf` | Chinese concise answer key for mock tests 1–6 (answers only, no explanations) |
| `参考答案详解/` | Chinese answer books: 9 Markdown + 9 PDF files (combined collection + per-test detailed solutions with explanations, knowledge-point boxes and tips) |
| `数据库复习提纲.md` (+ `.pdf`) | Chinese 12-chapter review outline (Chapters 1–12) |
| `figures/` | 6 E-R diagrams referenced by the mock test solutions |
| `web-apps/db-quiz/` | React + Vite answer-sheet app source: 8 test papers, per-question grading and explanations, progress stored locally in the browser |
| `en/` | English editions: chapter notes (9), quick review, cram plan, review notes, test-bank answers, plus the existing test bank, mock tests, detailed solutions, and review outline (all Markdown + PDF) |
| `LICENSE` | MIT license copy |

## Coverage

| Area | Topics |
| :--- | :--- |
| Chapter 1 Introduction | Database systems, DBMS, three-level schema, two-level mappings, data independence |
| Chapter 2 Relational model | Relations, keys, integrity, relational algebra (selection, projection, join, division) |
| Chapter 3 SQL | DDL, DML, DQL, views, indexes, nested queries, set operations |
| Chapters 4–5 Security and integrity | DAC, MAC, roles, views, constraints, assertions, triggers |
| Chapter 6 Normalization | Functional dependencies, 1NF–BCNF, candidate keys, decomposition |
| Chapter 7 Database design | Requirements, E-R diagrams, logical design, physical design |
| Chapter 8 Database programming | Embedded SQL, cursors, stored procedures, functions |
| Chapters 9–12 | Storage management, query optimization, transactions, recovery, concurrency control |

## Web app

`web-apps/db-quiz/` is a self-contained Vite + React + TypeScript project. Dependencies are not checked in:

```bash
cd web-apps/db-quiz && pnpm install && pnpm dev
```

Answers are stored in `localStorage` in the browser; no server or account is needed.

## Source and cleanup notes

- The chapter-test bank originally had 181 questions; one duplicate (the DBMS-core question) appeared in two Chapter 1 sets and was merged, so the bank has 180 questions with renumbered sections.
- The bank's 26 raw HTML tables (with inline widths/styles) were converted to plain Markdown tables; a single inline image (the θ-join diagram) was rewritten as a standard Markdown table with the condition stated in text.
- Platform metadata and year tags were removed; obvious typos were fixed (`ALTER`, `CREATE TABLE`, `PRIMARY KEY`).
- The answer sections of the test papers were extracted into `参考答案详解/` as per-test Markdown files (in addition to the existing PDFs); the answer PDFs were renamed consistently and their embedded author metadata was stripped before publication.
- All Chinese notes and answer documents are mirrored 1:1 in English under `en/` (Markdown + PDF).

## License

[MIT License](LICENSE) © 2026 Akiro

---

# 数据库原理及应用 — 期末复习笔记

中国高校《数据库原理及应用》课程期末复习资料，覆盖完整考纲：分章复习笔记、章节测试题库及标准答案、带详细解析的模拟测试与单元测试、12 章复习提纲，以及一个答题卡 Web 应用。

## 内容

| 路径 | 说明 |
| :--- | :--- |
| `数据库原理及应用 第01章 数据库系统概论.md` / `.pdf` … `数据库原理及应用 第11-12章 恢复与并发控制.md` / `.pdf` | 中文分章笔记，共 9 份覆盖第 1–12 章：生活例子、大白话解释、课本术语与考试答法 |
| `数据库原理及应用 考前速通.md` / `.pdf` | 中文考前速通：核心名词、12 章一句话总结、题型结构、关系代数四个固定问法、SQL 模板、范式四步、E-R 转表规则 |
| `数据库原理及应用 极速冲刺复习计划.md` / `.pdf` | 中文冲刺计划：时间分配、优先级分层、四阶段复习计划、SQL Server 模板与考前 30 分钟检查清单 |
| `数据库原理及应用 复习资料核对说明.md` / `.pdf` | 中文复核说明：考试范围、题型分值证据、资料中的答案冲突与题面瑕疵、SQL Server 实现细节核验（附 Microsoft Learn 链接） |
| `数据库原理及应用 测试题目整理.md` / `.pdf` | 中文章节测试题库：8 套，去重 1 题后共 180 题（单选、多选、判断、填空、问答） |
| `数据库原理及应用 测试题目标准答案.md` / `.pdf` | 中文题库标准答案：答案速查与逐题解析 |
| `模拟测试/模拟测试一.md` … `模拟测试六.md`（及 `.pdf`） | 中文模拟测试一至六：每套 10 单选、10 填空、5 判断与综合题 |
| `模拟测试/SQL 单元测试.md`（及 `.pdf`） | 中文 SQL 单元测试：单选、填空、简答与 8 道 SQL 查询设计题 |
| `模拟测试/数据库安全性与完整性单元测试.md`（及 `.pdf`） | 中文安全性与完整性单元测试：单选、填空、简答与 7 道 SQL 设计题 |
| `模拟测试/模拟测试参考答案（精简版）.pdf` | 中文模拟测试一至六精简答案（仅答案，无解析） |
| `参考答案详解/` | 中文参考答案：9 份 Markdown + 9 份 PDF（合集 + 分套逐题解析，含知识点与 Tip） |
| `数据库复习提纲.md`（及 `.pdf`） | 中文 12 章复习提纲（第 1–12 章） |
| `figures/` | 模拟测试解析引用的 6 张 E-R 图 |
| `web-apps/db-quiz/` | React + Vite 答题卡应用源码：8 套试卷在线作答、逐题判分与解析，进度保存在浏览器本地 |
| `en/` | 英文版：分章笔记（9 份）、考前速通、冲刺计划、复核说明、题库标准答案，以及原有的题库、模拟测试、详细解析与复习提纲（均为 Markdown + PDF） |
| `LICENSE` | MIT 许可副本 |

## 覆盖范围

| 模块 | 内容 |
| :--- | :--- |
| 第 1 章 绪论 | 数据库系统、DBMS、三级模式、二级映射、数据独立性 |
| 第 2 章 关系模型 | 关系、码、完整性、关系代数（选择、投影、连接、除） |
| 第 3 章 SQL | 数据定义、数据操纵、数据查询、视图、索引、嵌套查询、集合操作 |
| 第 4–5 章 安全性与完整性 | DAC、MAC、角色、视图、完整性约束、断言、触发器 |
| 第 6 章 规范化 | 函数依赖、1NF–BCNF、候选码、模式分解 |
| 第 7 章 数据库设计 | 需求分析、E-R 图、逻辑设计、物理设计 |
| 第 8 章 数据库编程 | 嵌入式 SQL、游标、存储过程、函数 |
| 第 9–12 章 | 存储管理、查询优化、事务、恢复技术、并发控制 |

## Web 应用

`web-apps/db-quiz/` 是独立的 Vite + React + TypeScript 项目，依赖未入库：

```bash
cd web-apps/db-quiz && pnpm install && pnpm dev
```

作答记录保存在浏览器 `localStorage`，不需要服务器或账号。

## 整理说明

- 章节测试题库原始 181 题，其中 1 道「数据库核心是 DBMS」重复出现在两套第 1 章测试中，已合并为一题，题库共 180 题并重排各节题号。
- 题库原有 26 个带内联样式的 HTML 表格，已全部改为标准 Markdown 表格；原本用内联图片表示的 θ 连接示意图改写为文字说明条件（B<D）的标准表格。
- 已去除平台来源与年份标记，并修正明显笔误（`ALTER`、`CREATE TABLE`、`PRIMARY KEY`）。
- 测试卷的参考答案已按套提取为 Markdown，存于 `参考答案详解/`（与原有 PDF 并存）；`参考答案详解/` 中的 PDF 统一改名，并清除嵌入的作者元数据后入库。
- 全部中文笔记与答案文档均在 `en/` 下有 1:1 英文版（Markdown + PDF）。

## 许可

[MIT License](LICENSE) © 2026 Akiro
