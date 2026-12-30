# DB Notes and Exam Materials Review Notes

## 1. Materials used for the review

| Material | Content | Purpose |
| --- | --- | --- |
| `数据库复习提纲.pdf` | Chapters 1–12 | Confirm the course's official review scope |
| `模拟测试/`, `参考答案详解/` | 6 mock papers + 2 unit tests | Check common question types, testing style, and reference answers |
| `数据库原理及应用 测试题目整理.md` | 8 groups, 180 questions in total, covering chapters 1–7 | Supplement chapter concept questions, terminology questions, and candidate key questions |

## 2. Conclusions on exam scope

The official review outline covers chapters 1–12, and the notes also cover these 12 chapters. The scope cannot be narrowed based only on the questions that appeared in the mock papers.

| Chapter | Main content of the outline | How it appears in the practice papers |
| --- | --- | --- |
| 1 Introduction | DB/DBMS/DBS, data models, three-level schema and two-level mapping | High-frequency objective questions |
| 2 Relational database | Relational terminology, relational properties, integrity, relational algebra | High-frequency objective questions; the relational algebra part of comprehensive questions |
| 3 SQL | DDL, DML, queries, joins, subqueries, null values, views, indexes | Main content of comprehensive questions and the SQL unit test |
| 4 Security | Authentication, DAC/MAC, grant and revoke, roles, views, auditing | Objective questions, security unit test; GRANT/REVOKE appears in mock 3 and others |
| 5 Integrity | Primary and foreign keys, CHECK, constraints, triggers | Objective questions, security unit test, triggers in comprehensive questions |
| 6 Relational data theory | Functional dependencies, keys, 1NF–5NF | Normalization sub-question of relational algebra comprehensive questions; chapter question bank has candidate key calculation |
| 7 Database design | Six stages, data dictionary, E-R diagram, conversion to relation schemas | E-R diagram and table conversion in comprehensive questions; chapter question bank has stage assignment questions |
| 8 Database programming | Embedded SQL, SQLCA, host variables, cursors, stored procedures, functions | Mocks 3/4/6 have stored procedures; mock 3 has an ODBC true/false question |
| 9 Storage management | Tablespaces, segments, partitions, blocks, files, records, indexes | Few direct questions in the mock papers, but included in the outline scope |
| 10 Query processing and optimization | Four query stages, algebraic/physical optimization, select first then join | Few direct questions in the mock papers, but included in the outline scope |
| 11 Recovery | Transactions, ACID, failures, dumps, logs, checkpoints, UNDO/REDO | Several mock papers have transaction and log exam points |
| 12 Concurrency control | Concurrency anomalies, X/S locks, three-level locking, livelock/deadlock | Several mock papers have lock, concurrency anomaly, and deadlock exam points |

The chapter question bank (`数据库原理及应用 测试题目整理.md`) has 180 questions in total, distributed by file title: Chapter 1 has 39 questions, Chapter 2 has 60, Chapter 3 has 35, Chapters 4–5 have 14, Chapter 6 has 22, Chapter 7 has 10. It does not cover Chapters 8–12; the last five chapters still need to be reviewed according to the review outline and mock papers.

## 3. Question types and scores: what can and cannot be confirmed

### Six mock papers

The outer structure that can be confirmed across all six mock papers: 10 single-choice, 10 fill-in-the-blank, 5 true/false, and comprehensive questions. Mock test 5 explicitly states the scores: single-choice 20, fill-in-the-blank 10, true/false 10, comprehensive 60.

The comprehensive question format varies:

- Mock tests 1, 2, 5: three blocks—relational algebra and normal forms, SQL programming, database design.
- Mock tests 3, 4: one library borrowing big question that continuously tests relational algebra, table creation, normal forms, triggers, stored procedures, and E-R diagrams.
- Mock test 6: six sub-questions on relational algebra, creating SC, normal forms, triggers, stored procedures, and E-R diagrams.
- Mock test 5 separately marks: relational algebra and normal forms 12 points, SQL 30 points, E-R design 18 points.

Therefore "relational algebra/normal forms, SQL, E-R diagram design" can be treated as the core of the big questions that repeatedly appear in the mock papers; however, the existing materials contain no official final exam paper notice, so it cannot be confirmed that the official exam will definitely follow mock test 5's scores and layout.

### Two unit tests

| Unit test | Question types and scores |
| --- | --- |
| SQL unit test | Single-choice 20, fill-in-the-blank 15, short answer 15, SQL query design 50 |
| Security and integrity unit test | Single-choice 20, fill-in-the-blank 15, short answer 15, SQL design 50 |

This is the format of specialized practice papers and cannot be taken directly as the final exam structure.

## 4. Comprehensive question templates that repeatedly appear on papers

1. Relational algebra: projection, selection, natural join; "does not have..." uses difference; "selected all..." uses division.
2. Normal forms: given functional dependencies, find the candidate key, then judge partial dependency, transitive dependency, and the highest normal form.
3. SQL: table creation constraints; single-table filtering and sorting; multi-table joins; grouped statistics; no matching records; above average; selected all objects; views.
4. Database design: identify entities, attributes, relationship types, and relationship attributes from the problem statement; draw the E-R diagram; convert to relation schemas and write primary keys and foreign keys.
5. Triggers and procedures: mocks 3/4/6 repeatedly feature templates such as price adjustment, grade checking, average grade, or number of unreturned books.

## 5. Answer conflicts or problem-statement flaws found in the materials

When reviewing, understand according to textbook definitions, then write the teacher's reference answer according to what the question asks; do not memorize erroneous explanations as principles when encountering the following:

1. **Mock test 3, true/false question 4**: "A 3NF relation schema is definitely also in 2NF" is true. That paper's reference answer indicates the official answer was once marked ×, and the explanation file already notes that this answer is wrong.
2. **Mock test 4, single-choice question 8**: the stem asks which normal form 3NF definitely belongs to; among the options both 1NF and 2NF hold, so it has multiple valid answers. The original answer chose 1NF; according to the normal form containment relation, 2NF also definitely holds.
3. **Security and integrity unit test, explanation of the MAC write rule**: the explanation says "the subject level must equal the object classification." Chapter 3 of the textbook says that for reading, subject level ≥ object classification, and for writing, subject level ≤ object classification; the original question only asked about the read rule, so there is no conflict in the reading wording.
4. **Security and integrity unit test, CHECK and AFTER INSERT trigger**: the question in one place requires `Grade` to have a CHECK of 0–100, and in another place requires an AFTER INSERT trigger to change negative scores to 0. SQL Server performs constraint checking first; illegal values are rejected by CHECK, and the AFTER trigger cannot fix them afterward. On the exam, write separately according to each sub-question; the actual implementation needs a design adjustment.
5. **SQL unit test, COUNT fill-in-the-blank**: the wording "ignores null values but counts the total number of tuples" is imprecise. To count rows write `COUNT(*)`, which does not check column values; to count non-null values of some column write `COUNT(column_name)`.
6. **SQL dialect**: the question bank has standard SQL syntax such as `CASCADE / RESTRICT` and `GRANT role TO user`; the SQL examples in this course are written in SQL Server T-SQL. When standard SQL concepts need to be explained, the notes distinguish them from runnable T-SQL. In SQL Server, role membership should use `ALTER ROLE ... ADD MEMBER ...`; `DENY` is an explicit denial, not a revocation—use `REVOKE` to revoke.
7. **The chapter question bank's functional dependency question has one attribute set that appears to be a typo**: Chapter 6 question 13 gives U={A,B,C,D}, but the functional dependencies contain A→E. E is not in U; when computing the closure according to the attribute set in the stem, E cannot be treated as a relation attribute; the question bank answer chooses CD.
8. **Trigger definition location has a difference between the course wording and the SQL Server implementation**: the review outline uses the exam wording "triggers can only be defined on base tables, not on views"; SQL Server actually supports INSTEAD OF triggers on views. The notes keep the course wording as the answer and mark the implementation detail as 【Extension · Not tested】. [Microsoft Learn: DML triggers](https://learn.microsoft.com/en-us/sql/relational-databases/triggers/dml-triggers?view=sql-server-ver17)

## 6. Notes already supplemented according to the review

- Chapter 1: added database characteristics, the four categories of DBMS functions, and the wording difference in the question bank fill-in-the-blank.
- Chapter 2: clarified the "cardinality" of relations/domains, added the intersection operation and the uniqueness of tuple candidate keys.
- Chapter 3: completed the SQL object hierarchy, data types, and direct ways to write the 8 query questions in the SQL unit test.
- Chapters 4–5: added column-level authorization, DENY, cascading delete, the MAC rule conflict, and the trigger/constraint conflict.
- Chapter 6: added a candidate key example with composite attributes and recorded the flaws in the normal form questions of mock 3 / mock 4.
- Chapter 7: added database design principles, methods, requirements analysis, E-R conflicts, and relational decomposition exam points.
- Chapter 8: added ODBC, named/anonymous blocks, and question bank exam point explanations.
- Chapters 9–10: added index categories, full table scan/index lookup, and the slide's equivalence transformation rules.
- Chapters 11–12: added virus failure, log format, checkpoints; marked the two-phase locking protocol, which is not listed in the outline/mock papers, as 【Extension · Not tested】.
- NoSQL and ODBC, which appear in the chapter question bank but are not developed as main exam points in the review outline, are also marked in the notes as question bank supplements with definitions explained.

## 7. SQL Server implementation detail verification

The following details were checked against Microsoft Learn's SQL Server / Transact-SQL documentation:

- [DML triggers](https://learn.microsoft.com/en-us/sql/relational-databases/triggers/dml-triggers?view=sql-server-ver17): CHECK and other constraints are checked before the AFTER trigger; when a constraint fails, the AFTER trigger does not execute. SQL Server also supports INSTEAD OF triggers on views, which is marked separately from the simplified exam wording in this course's slides.
- [AVG (Transact-SQL)](https://learn.microsoft.com/en-us/sql/t-sql/functions/avg-transact-sql?view=sql-server-ver17): when the input expression is INT, it returns INT; if the average grade needs to keep decimals, CAST to DECIMAL first.
- [GRANT object permissions](https://learn.microsoft.com/en-us/sql/t-sql/statements/grant-object-permissions-transact-sql?view=sql-server-ver17): column-level permissions support adding column names after the table permission scope, for example UPDATE(Sname).
- [ALTER ROLE](https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-role-transact-sql?view=sql-server-ver17): SQL Server 2012 and later use `ALTER ROLE role_name ADD MEMBER user_name` to add members to a role.
- [DROP TABLE](https://learn.microsoft.com/en-us/sql/t-sql/statements/drop-table-transact-sql?view=sql-server-ver17): T-SQL's DROP TABLE syntax does not include CASCADE/RESTRICT; when there are foreign key references, the referencing constraints must be handled first.
- [Unique constraints and check constraints](https://learn.microsoft.com/en-us/sql/relational-databases/tables/unique-constraints-and-check-constraints?view=sql-server-ver16): SQL Server's UNIQUE constraint allows one NULL for a single column; more than one identical NULL value is treated as a duplicate.
