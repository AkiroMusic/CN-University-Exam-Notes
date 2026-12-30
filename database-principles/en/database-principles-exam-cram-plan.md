# Database (DB) Pre-Exam Rapid Cram Review Plan and Core Exam Points Guide

> **Applicable scenario**: Very little time before the exam, need to quickly capture the core marks (Goal: use the least time to lock in **80%+ of the high-frequency paper marks**).
> **Material basis**: "Database Review Outline" + 6 mock test papers (1 to 6).

---

## 1. Core Strategy: First Grab the "Must-Test Big Questions + High-Frequency Objective Questions"

The 6 mock papers have the same number of objective questions, and the comprehensive question exam points are highly repetitive, but the comprehensive questions are not arranged exactly the same: papers 1, 2, and 5 are split into three blocks, papers 3 and 4 are integrated into one library borrowing big question, and paper 6 is split into six sub-questions. Only Mock Test 5 explicitly marks the total score structure of 20/10/10/60, and divides the comprehensive questions into 12/30/18. The current material has no official final exam paper notice; the following is estimated from the mock papers, and specific scores are not treated as confirmed facts. For short-time review, proceed in layers by score cost-effectiveness (ROI):

| Priority | Corresponding chapters | Paper form | Review goal |
| :--- | :--- | :--- | :--- |
| **P0 (must-get marks)** | Ch. 3 SQL, Ch. 6 Relational data theory, Ch. 7 Database design | Bulk of comprehensive questions (about 50–60 points) + objective questions | Recite the templates with eyes closed, zero low-level syntax mistakes |
| **P1 (high-frequency score pulling)** | Ch. 1/2 Basics and relational algebra, Ch. 5 Integrity, Ch. 11/12 Recovery and concurrency | Multiple choice/fill-in-the-blank/true-false + relational algebra | Memorize the comparison tables and fixed derivation routines |
| **P2 (template score grabbing)** | Ch. 4 Security, Ch. 5 Integrity triggers, Ch. 8 Database programming | Permission statements + latter half of comprehensive questions | Memorize SQL Server skeletons by rote; enough to be able to apply them |
| **P3 (low ROI fallback)** | Ch. 9 Storage management, Ch. 10 Query optimization | No clear comprehensive questions seen in the 6 mock papers and two unit tests, and few direct questions; but the two chapters are still listed within the review outline scope | When time is tight, first remember the hierarchy, indexes, the four stages of query processing, and "select first then join"; this cannot be taken to mean they will not be tested |

---

## 2. Progressive Study Plan (Advance by "4 Modules", Can Be Flexibly Compressed to 1 Day or 2 Days)

> **Suggested time allocation**:
> - If only **6 hours**: Module 1 (1.5h) → Module 2 (2.5h) → Module 3 (1.5h) → Module 4 (0.5h)
> - If **12 hours (1–2 days)**: Module 1 (3h) → Module 2 (5h) → Module 3 (3h) → Module 4 (1h)

### Stage 1: Build the Skeleton + Clear Up Easy-to-Confuse Objective Question Terms (25% of time)
**Goal**: Capture 80% of the concept questions in multiple choice, fill-in-the-blank, and true/false.
1. **Three-level schema and two-level mapping**
   - External schema (view, multiple), schema (global logical structure, 1), internal schema (storage structure, 1).
   - `External schema/schema mapping` → guarantees **logical independence** (schema changes, external schema unchanged).
   - `Schema/internal schema mapping` → guarantees **physical independence** (internal schema changes, schema unchanged).
2. **Three stages of data management**: manual management → file system → database system.
3. **DBMS and database system**:
   - The core software of a database system is **DBMS** (located between the operating system and users).
   - Three elements of a data model: **data structure, data operation, data integrity constraints**.
4. **Security vs integrity (must-test distinction)**:
   - **Security**: prevents **illegal users** (authentication, `GRANT`/`REVOKE`, views, auditing).
   - **Integrity**: prevents **legal users from writing wrong data** (entity integrity `PRIMARY KEY`, referential integrity `FOREIGN KEY`, user-defined integrity `NOT NULL`/`UNIQUE`/`CHECK`/triggers).
5. **Transaction ACID, recovery and concurrency control**:
   - **A (Atomicity)**: either all done or none done.
   - **C (Consistency)**: the database is in a consistent state before and after execution.
   - **I (Isolation)**: concurrent transactions do not interfere with each other.
   - **D (Durability)**: permanently saved after commit.
   - **Three concurrency hazards**: lost update, non-repeatable read, reading "dirty" data.
   - **Locking protocols**:
     - S lock (shared/read lock) is compatible with S lock, and mutually exclusive with X lock (exclusive/write lock).
     - Level 1 locking (add X lock before write until end) prevents lost updates; level 2 (+ add S lock before read, release after reading) prevents dirty reads; level 3 (+ add S lock before read until end) prevents non-repeatable reads.
   - **Deadlock prevention**: one-shot locking method, sequential locking method.
   - **Log recovery**: committed transactions → **REDO**; uncommitted transactions → **UNDO**.

---

### Stage 2: Conquer the Four Must-Test Comprehensive Question Types (45% of time)
**Goal**: For each type, only memorize "general formula + 1 classic example".

#### 1. Relational Algebra (4 must-test sub-questions)
- **Projection $\pi$ (select columns, remove duplicates)**: $\pi_{A,C}(R)$
- **Selection $\sigma$ (select rows)**: $\sigma_{B \ge 5}(R)$ (watch the `<` and `<=` boundaries)
- **Natural join $\bowtie$**: find common attributes → merge rows with equal values → keep only one copy of the common attributes.
- **"None..." always uses difference `-`**: $\pi_{Sno}(Student) - \pi_{Sno}(SC)$
- **"All/every..." always uses division `÷`**: $\pi_{Sno,Cno}(SC) \div \pi_{Cno}(Course)$

#### 2. Normal Form Determination (three-step routine)
1. **Find the candidate key**: the (set of) attribute(s) that can derive all attributes and is minimal.
2. **Check 2NF**: is **partial functional dependency of non-prime attributes on the key** eliminated? (A single-attribute key can be skipped directly; it automatically satisfies 2NF)
3. **Check 3NF**: is **transitive functional dependency of non-prime attributes on the key** eliminated?
4. **Check BCNF**: for every nontrivial dependency $X \to Y$, is the determinant $X$ a candidate key?
- **High-frequency counterexamples to memorize**:
  - `R(A,B,C), F={A→B, B→C}` → candidate key A, transitive dependency `A→B→C` exists → **highest is 2NF**.
  - `R(A,B,C), F={A→B, A→C}` → no partial dependency, no transitive dependency → **satisfies 3NF (and is BCNF)**.
  - **Normal form inclusion chain**: `1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF` (when asked "definitely belongs to", answer at the lower level; when asked "highest belongs to", answer at the higher level).

#### 3. SQL Programming (DDL + DQL + Views)
- **Create table (DDL) template**:
```sql
CREATE TABLE SC (
    Sno CHAR(8) NOT NULL,
    Cno CHAR(4) NOT NULL,
    Grade INT CHECK (Grade BETWEEN 0 AND 100),
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES Student(Sno),
    FOREIGN KEY (Cno) REFERENCES Course(Cno)
);
```
- **Grouping and filtering**:
  - `WHERE` filters **rows** (before grouping), `HAVING` filters **groups** (after grouping, e.g. `HAVING COUNT(*) > 3`).
  - When the question says "**each course/each person**" and requires statistics, prefer `LEFT JOIN` (to prevent records with a count of 0 from being lost).
- **Null check and deduplication**: `IS NULL` / `IS NOT NULL`; `DISTINCT`.
- **View**:
  - Virtual table, stores only the definition not the data, changes with the base table.
  - Three functions: **simplify queries, improve security, provide logical independence** (does not include improving redundancy!).

#### 4. E-R Diagram and Relational Schema Conversion
- **Diagram elements**: rectangle = entity, ellipse = attribute, diamond = relationship (underline the primary key attribute).
- **Conversion rules**:
  - `1:1` relationship: merge into **either end** entity.
  - `1:n` relationship: merge into the **n end** entity (put the 1-end primary key as a foreign key into the n end).
  - `m:n` relationship: **must create a separate table**; relationship attributes (such as grade, borrow date, diagnosis result) go into the new table, primary key is the combination of the two-end primary keys (if it can happen repeatedly, such as multiple diagnoses/purchases, the **date** also needs to be included in the primary key).

---

### Stage 3: SQL Server Programming Templates + Half-Closed-Book Paper Drills (20% of time)
**Goal**: Capture the step marks for triggers and stored procedures, and test the memory from the first two stages.

#### 1. Trigger template (focus on remembering the `inserted` new table / `deleted` old table)
```sql
CREATE TRIGGER trg_Book_UpdatePrice
ON Book
AFTER UPDATE
AS
BEGIN
    IF UPDATE(Price)
    BEGIN
        IF EXISTS (
            SELECT *
            FROM inserted i
            JOIN deleted d ON i.Bno = d.Bno
            WHERE i.Price < d.Price * 0.5
        )
        BEGIN
            ROLLBACK TRANSACTION;
            PRINT 'Price adjustment too large; rejected';
        END
    END
END;
```

#### 2. Stored procedure template
```sql
CREATE PROCEDURE GetUnreturnedBookCount
    @ReaderNo CHAR(10)
AS
BEGIN
    SELECT COUNT(*) AS UnreturnedCount
    FROM Borrow
    WHERE Rno = @ReaderNo
      AND ReturnDate IS NULL;
END;
```

#### 3. Drill arrangement
- Only pick **Mock Tests 1, 3, 5** and do them once timed (for the other three papers, only look at answers and wrong questions).
- **Write with pen only**: SQL statements, relational algebra expressions, normalization reasons, relation schema primary/foreign keys.

---

### Stage 4: 30 Minutes Before the Exam "Anti-Mark-Loss Checklist" (10% of time)
- [ ] `DROP TABLE` deletes the table structure; `DELETE FROM` / `TRUNCATE` deletes data and keeps the structure.
- [ ] `GRANT` grants privileges; `REVOKE` revokes privileges.
- [ ] One relation can have **multiple candidate keys**, but only **one primary key**.
- [ ] After writing `SELECT`, check: does `GROUP BY` include all non-aggregate columns in `SELECT`?
- [ ] After writing relational algebra, check: does the question have "all/every" (use `÷`) or "none" (use `-`)?
- [ ] **Reference answer errata reminder**: Mock Test 3 true/false question 4 ("A 3NF relation schema is definitely also 2NF") original answer marks `×`, but actually according to the standard definition it should be **`√`**. In Mock Test 4 single choice question 8, both the 1NF and 2NF options hold; the question is flawed. The exam follows definitions; if practicing with the original paper, record the option it gives.
