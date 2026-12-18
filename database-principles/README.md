# Database Principles and Applications — Exam Review Notes

Final-exam review material for a Chinese university Database Principles and Applications course, covering the full syllabus: chapter test bank, mock tests with detailed solutions, unit tests, and a 12-chapter review outline.

## Contents

| File | Description |
| :--- | :--- |
| `数据库原理及应用 测试题目整理.md` / `.pdf` | Chinese chapter-test question bank: 8 sets, 180 questions after deduplicating 1 repeated item (single choice, multiple choice, true/false, fill-in-the-blank, short answer); questions only |
| `模拟测试/模拟测试一.md` … `模拟测试六.md` (+ `.pdf`) | Chinese mock tests 1–6: 10 single choice, 10 fill-in-the-blank, 5 true/false, and a comprehensive section each |
| `模拟测试/SQL 单元测试.md` (+ `.pdf`) | Chinese SQL unit test: single choice, fill-in-the-blank, short answer, 8 SQL query design questions |
| `模拟测试/数据库安全性与完整性单元测试.md` (+ `.pdf`) | Chinese security and integrity unit test: single choice, fill-in-the-blank, short answer, 7 SQL design questions |
| `模拟测试/模拟测试参考答案（精简版）.pdf` | Chinese concise answer key for mock tests 1–6 (answers only, no explanations) |
| `参考答案详解/` | Chinese answer books: 9 PDFs (combined collection + per-test detailed solutions with explanations, knowledge-point boxes and tips) |
| `数据库复习提纲.md` (+ `.pdf`) | Chinese 12-chapter review outline (Chapters 1–12) |
| `en/database-principles-test-bank.md` / `.pdf` | English edition of the chapter-test bank |
| `en/mock-tests/` | English editions of the 6 mock tests and 2 unit tests (Markdown + PDF) |
| `en/detailed-solutions-part1.md` … `part4.md` (+ `.pdf`) | English editions of the detailed solutions (mock tests 1–3, 4–6, SQL unit test, security unit test) |
| `en/database-principles-review-outline.md` / `.pdf` | English edition of the review outline |

## Coverage

| Area | Topics |
| :--- | :--- |
| Chapter 1 Introduction | Database systems, DBMS, three-level schema, two-level mappings, data independence |
| Chapter 2 Relational model | Relations, keys, integrity, relational algebra (selection, projection, join, division) |
| Chapter 3 SQL | DDL, DML, DQL, views, indexes, nested queries, set operations |
| Chapters 4–5 Security and integrity | DAC, MAC, roles, views, constraints, assertions, triggers |
| Chapter 6 Normalization | Functional dependencies, 1NF–BCNF, candidate keys, decomposition |
| Chapter 7 Database design | Requirements, E-R diagrams, logical design, physical design |
| Chapters 8–12 | Embedded SQL, stored procedures, storage, query optimization, recovery, concurrency control |

## Cleanup notes

- The chapter-test bank originally had 181 questions; one duplicate (the DBMS-core question) appeared in two Chapter 1 sets and was merged, so the bank has 180 questions with renumbered sections.
- The bank's 26 raw HTML tables (with inline widths/styles) were converted to plain Markdown tables, and a single inline image (the θ-join diagram) was rewritten as a standard Markdown table with the condition stated in text.
- Platform metadata and year tags were removed; obvious typos were fixed (`ALTER`, `CREATE TABLE`, `PRIMARY KEY`).
- The answer PDFs were renamed consistently (`参考答案详解` for the per-test files) and their embedded author metadata was stripped before publication.

## License

[MIT License](LICENSE) © 2026 Akiro

---

# 数据库原理及应用 — 期末复习笔记

中国高校《数据库原理及应用》课程期末复习资料，覆盖完整考纲：章节测试题库、带详细解析的模拟测试、单元测试，以及 12 章复习提纲。

## 内容

| 文件 | 说明 |
| :--- | :--- |
| `数据库原理及应用 测试题目整理.md` / `.pdf` | 中文章节测试题库：8 套，去重 1 题后共 180 题（单选、多选、判断、填空、问答），仅题目 |
| `模拟测试/模拟测试一.md` … `六.md`（及 `.pdf`） | 中文模拟测试一至六：每套 10 单选、10 填空、5 判断与综合题 |
| `模拟测试/SQL 单元测试.md`（及 `.pdf`） | 中文 SQL 单元测试：单选、填空、简答与 8 道 SQL 查询设计题 |
| `模拟测试/数据库安全性与完整性单元测试.md`（及 `.pdf`） | 中文安全性与完整性单元测试：单选、填空、简答与 7 道 SQL 设计题 |
| `模拟测试/模拟测试参考答案（精简版）.pdf` | 中文模拟测试一至六精简答案（仅答案，无解析） |
| `参考答案详解/` | 中文参考答案：9 份 PDF（合集 + 分套逐题解析，含知识点与 Tip） |
| `数据库复习提纲.md`（及 `.pdf`） | 中文 12 章复习提纲（第 1–12 章） |
| `en/database-principles-test-bank.md` / `.pdf` | 章节测试题库英文版 |
| `en/mock-tests/` | 6 套模拟测试与 2 套单元测试英文版（Markdown + PDF） |
| `en/detailed-solutions-part1.md` … `part4.md`（及 `.pdf`） | 详细解析英文版（模拟测试 1–3、4–6、SQL 单元测试、安全性与完整性单元测试） |
| `en/database-principles-review-outline.md` / `.pdf` | 复习提纲英文版 |

## 覆盖范围

| 模块 | 内容 |
| :--- | :--- |
| 第 1 章 绪论 | 数据库系统、DBMS、三级模式、二级映射、数据独立性 |
| 第 2 章 关系模型 | 关系、码、完整性、关系代数（选择、投影、连接、除） |
| 第 3 章 SQL | 数据定义、数据操纵、数据查询、视图、索引、嵌套查询、集合操作 |
| 第 4–5 章 安全性与完整性 | DAC、MAC、角色、视图、完整性约束、断言、触发器 |
| 第 6 章 规范化 | 函数依赖、1NF–BCNF、候选码、模式分解 |
| 第 7 章 数据库设计 | 需求分析、E-R 图、逻辑设计、物理设计 |
| 第 8–12 章 | 嵌入式 SQL、存储过程、存储管理、查询优化、恢复技术、并发控制 |

## 整理说明

- 章节测试题库原始 181 题，其中 1 道「数据库核心是 DBMS」重复出现在两套第 1 章测试中，已合并为一题，题库共 180 题并重排各节题号。
- 题库原有 26 个带内联样式的 HTML 表格，已全部改为标准 Markdown 表格；原本用内联图片表示的 θ 连接示意图改写为文字说明条件（B<D）的标准表格。
- 已去除平台来源与年份标记，并修正明显笔误（`ALTER`、`CREATE TABLE`、`PRIMARY KEY`）。
- 参考答案 PDF 统一改名为「参考答案详解」，并清除嵌入的作者元数据后入库。

## 许可

[MIT License](LICENSE) © 2026 Akiro
