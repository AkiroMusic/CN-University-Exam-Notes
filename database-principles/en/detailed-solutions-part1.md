# Database Principles and Applications — Detailed Solutions (Part 1: Mock Tests 1–3)

## Mock Test 1

### I. Single Choice

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Answer | B | A | B | C | C | C | C | A | B | B |

**1. The core of a database system is -> B. Database management system**

A database system consists of four parts: the database, the database management system, application programs, and the database administrator. A database is just a pile of data on disk and cannot manage itself. The DBMS is responsible for the organization, access, maintenance, security, and concurrency of data, and is the software kernel of the whole system.

Process of elimination: the database is the "object being managed"; the DBA is a "person"; the data model is "abstract rules".

**Knowledge point:** Chapter 1 - Database System Components

**2. In the relational model, a candidate key refers to -> A. An attribute set that can uniquely identify a tuple**

The definition of a candidate key is an attribute set that can uniquely identify a tuple and contains no redundant attributes. It emphasizes "minimality".

Boundaries of the four options: the primary key is the one selected by the DBA from among multiple candidate keys and is a subset of the candidate keys; a foreign key is a candidate key of another relation; an index key is a physical access structure and has nothing to do with the logical model.

**Knowledge point:** Chapter 2 - Basic Concepts of the Relational Model

> **Tip:** "Candidate key" and "primary key" are often tested together in a confusing way. Memory anchor: a candidate key is "all the qualified ones", and the primary key is "the one selected"; a relation can have multiple candidate keys, but only one primary key.

**3. In SQL, the statement that deletes a table structure is -> B. DROP**

DROP TABLE deletes the definition of the table and all data, and the table disappears from the data dictionary. DELETE only deletes data and keeps the table structure; it can also carry a WHERE condition. TRUNCATE clears the data but keeps the structure, and is more efficient than DELETE. ALTER is used to modify the structure.

**Knowledge point:** Chapter 3 - SQL Data Definition

**4. Given A->B and B->C, deriving A->C belongs to -> C. Transitivity rule**

Armstrong's three axioms: reflexivity (if Y⊆X then X->Y), augmentation (if X->Y then XZ->YZ), and transitivity (if X->Y and Y->Z then X->Z). The form given in the question is exactly the definition of the transitivity rule.

**Knowledge point:** Chapter 6 - Armstrong's Axiom System

**5. Transaction isolation means -> C. Concurrent transactions do not interfere with each other**

The four ACID properties are easy to confuse:

| Property | One-line description |
| --- | --- |
| Atomicity (A) | All or nothing |
| Consistency (C) | The database is in a consistent state before and after execution |
| Isolation (I) | Concurrent transactions do not interfere with each other |
| Durability (D) | Takes effect permanently after commit |

A is atomicity, B is durability, and D is consistency.

**Knowledge point:** Chapter 12 - Transaction ACID Properties

> **Tip:** The four ACID options are almost always tested by mixing up the definitions. Writing the four definitions into a small four-row table and memorizing it will lock in the answer faster than reading the text repeatedly.

**6. In an E-R diagram, a diamond represents -> C. Relationship**

The three basic shapes of an E-R diagram: rectangle = entity, ellipse = attribute, diamond = relationship. The primary key is usually indicated by underlining the attribute name, not by a shape.

**Knowledge point:** Chapter 7 - Conceptual Structure Design

**7. Which of the following is NOT a purpose of views -> C. Increasing data redundancy**

The three standard purposes of views: simplify user operations, improve security (users can only see authorized columns and rows), and provide logical independence (changes in base table structures can be shielded by views). Increasing redundancy is exactly what views avoid: views do not store data and do not themselves create redundancy.

**Knowledge point:** Chapter 3 - Views

**8. If relation R is in 3NF, then R must be in -> A. 1NF**

Normal forms are nested layer by layer: 1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF. The definition of 3NF already implies 1NF and 2NF, so moving downward necessarily holds, while moving upward does not.

**Knowledge point:** Chapter 6 - Normal Form Inclusion Relationships

> **Tip:** There are only two ways normal form questions are asked: for "must belong to", answer the lower normal form; for "highest belongs to", answer the higher normal form. Do not reverse the direction.

**9. In SQL, group queries should use -> B. GROUP BY**

GROUP BY splits tuples into groups by column value. ORDER BY sorts, HAVING adds conditions to the grouped result, and WHERE filters tuples before grouping.

**Knowledge point:** Chapter 3 - Aggregate Queries

**10. Using the log to undo uncommitted transactions is called -> B. UNDO**

Log recovery uses operations in two directions: UNDO undoes modifications of uncommitted transactions, and REDO redoes transactions that have committed but whose changes may not have been written back to disk.

CHECKPOINT is a checkpoint, used to shorten recovery time; ROLLBACK is a transaction-level rollback statement, not the name of an operation in the recovery phase.

**Knowledge point:** Chapter 11 - Database Recovery Techniques

> **Tip:** Memory aid: uncommitted -> UNDO (regretted it, take it back); committed -> REDO (promised it, make it up). The criterion is always "whether there is a COMMIT".

### II. Fill in the Blanks

1. Data management technology went through three stages: manual management, file systems, and **database systems**.

   Textbooks divide data management into three stages; the second stage is file systems, and the third stage is marked by the emergence of the DBMS, with data managed uniformly by the DBMS.

2. In the relational model, the range of values of an attribute is called a **domain**.

   A domain is a set of values with the same data type. Distinguish: a tuple is "a row", an attribute is "a column", a component is "a cell", and cardinality is "the number of distinct values in a domain".

3. In SQL, the statement used to grant privileges is **GRANT**.

   The matching revocation statement is REVOKE. This pair is the implementation mechanism of DAC; `GRANT ... TO ... WITH GRANT OPTION` allows granting privileges onward.

4. If X->Y and Y⊆X, then X->Y is called a **trivial functional dependency**.

   A trivial dependency carries no new information because X already contains Y. Trivial dependencies can be ignored directly when determining normal forms.

5. If every attribute is indivisible, the relation is said to satisfy **1NF**.

   1NF is the minimum requirement of the relational model; "indivisible" means atomicity. Note: satisfying 1NF is the prerequisite for "being a relation", not a guarantee of "good design".

6. Among the three-level schema architecture, the one that describes the global logical structure is the **schema**.

   A database has only one schema. The external schema is a user view (there can be multiple), and the internal schema is physical storage (there is only one).

7. Common methods for avoiding deadlock include the **one-time locking method** and the **sequential locking method**.

   The one-time locking method requires a transaction to request all needed locks at once, breaking the "request and hold" condition; the sequential locking method orders all data objects and has transactions request locks in the same order, breaking the "circular wait" condition.

8. In SQL, the keyword that eliminates duplicate tuples is **DISTINCT**.

   `SELECT DISTINCT Sdept FROM Student` returns deduplicated department names. Note that DISTINCT applies to the entire result row, not to a single column.

9. When converting an E-R diagram to relational schemas, a 1:1 relationship is usually merged into **either end** entity.

   A 1:1 relationship can be merged into either end or made into a separate table. When merging, the key of the other end is added as a foreign key. A 1:n relationship must be merged into the n-side.

10. Database integrity includes entity integrity, referential integrity, and **user-defined integrity**.

    Three types of integrity: entity integrity (primary key non-null and unique), referential integrity (foreign key is null or equals a referenced primary key value), and user-defined integrity (specific business constraints, such as age 15-45).

### III. True/False

**1. A relation can have only one candidate key. -> False**

A relation can have multiple candidate keys; for example, in Student(Sno, IDNo), both can uniquely identify a student. But there can be only one primary key.

**2. In SQL, view data changes as base table data changes. -> True**

A view is a virtual table; it stores only the definition, not data. When a view is queried, the DBMS expands its definition into a query against base tables, so as soon as a base table changes, the view result changes immediately.

**3. If a relation schema satisfies 2NF, then it must satisfy 3NF. -> False**

2NF only eliminates partial dependencies of non-prime attributes on the key and does not deal with transitive dependencies. Counterexample: R(A,B,C), A is the key, A->B, B->C; it satisfies 2NF but not 3NF.

**4. Security control mainly prevents unauthorized user access, while integrity constraints mainly prevent legitimate users from entering erroneous data. -> True**

This is a very standard textbook distinction. Security guards against "people who should not be here"; integrity guards against "people who are here writing wrong data".

> **Tip:** Security and integrity are two completely different mechanisms; do not mix them. Security: authentication, access control, views, auditing. Integrity: primary keys, foreign keys, CHECK, assertions, triggers.

**5. Concurrent operations may cause lost modifications, non-repeatable reads, and reading "dirty" data. -> True**

These are three typical concurrency problems, corresponding to different isolation levels. In addition, phantom reads are a fourth type, usually discussed together with non-repeatable reads.

### IV. Comprehensive Questions

#### (I) Relational Algebra and Normalization

Given R(A,B,C) and S(B,C,D):

| R.A | R.B | R.C |
| --- | --- | --- |
| 1 | 2 | 3 |
| 4 | 5 | 6 |
| 7 | 8 | 9 |

| S.B | S.C | S.D |
| --- | --- | --- |
| 2 | 3 | x |
| 5 | 6 | y |
| 8 | 9 | z |

**(1) Projection of R on attributes B and C**

Projection selects columns; tuples with the same values must be deduplicated (a relation is a set):

```
π_{B,C}(R) = {(2, 3), (5, 6), (8, 9)}
```

**(2) Selection of tuples in R with B >= 5**

Selection selects rows and keeps all attributes:

```
σ_{B>=5}(R) = {(4, 5, 6), (7, 8, 9)}
```

**(3) Natural join of R and S**

Natural join = first an equijoin on the common attributes B and C, then remove duplicate columns. The common attributes of R and S are exactly B and C; the values of R on (B,C), {(2,3),(5,6),(8,9)}, correspond one-to-one with the three tuples of S.

```
{(1, 2, 3, x), (4, 5, 6, y), (7, 8, 9, z)}
```

The result schema is (A,B,C,D).

> **Tip:** A natural join is not a Cartesian product. First find the common attributes -> merge rows with the same values on the common attributes -> keep only one copy of the common attributes. If the two tables have no common attributes, natural join degenerates into a Cartesian product.

**(4) Normal form determination for R**

Step 1: find the candidate key. Given F={A->B, B->C}. A determines B, and B determines C, so A determines all attributes; A is a candidate key (single attribute, minimal).

Step 2: check partial dependencies. The candidate key is a single attribute and cannot have a proper subset, so there are automatically no partial dependencies; R is at least 2NF.

Step 3: check transitive dependencies. A->B and B->C, and B is not a candidate key (B determines only B and C, not A), so C is transitively dependent on the key A.

Conclusion: R ∈ 2NF, but not in 3NF.

**Knowledge point:** Chapter 6 - Functional Dependencies and Normal Form Determination

> **Tip:** Three steps for normal form determination: (1) find the candidate key, (2) check partial dependencies (2NF), (3) check transitive dependencies (3NF). For a single-attribute key, skip step (2) directly, because a single attribute has no proper subset and "partial dependency" is mathematically impossible.

#### (II) SQL Programming

**1. Create the Course table**

```sql
CREATE TABLE Course (
    Cno     CHAR(4)       PRIMARY KEY,
    Cname   VARCHAR(20)   NOT NULL,
    Credit INT            DEFAULT 2,
    Cpno    CHAR(4)
);
```

Key points: `PRIMARY KEY` enforces entity integrity, `NOT NULL` enforces user-defined integrity, and `DEFAULT 2` supplies a default value.

**2. Query students aged between 18 and 22**

```sql
SELECT Sno, Sname, Sage
FROM Student
WHERE Sage BETWEEN 18 AND 22;
```

`BETWEEN ... AND ...` is a closed interval, equivalent to `Sage >= 18 AND Sage <= 22`.

**3. Query students who have not taken any course**

```sql
SELECT Sno, Sname
FROM Student
WHERE Sno NOT IN (SELECT Sno FROM SC);
```

Approach: first get the set of "students who have taken a course" in the subquery, then take the complement with NOT IN. This is the most direct way.

NOT IN has a pitfall: if the subquery result contains NULL, the whole NOT IN returns UNKNOWN and no rows can be found. SC.Sno is part of the primary key and cannot be NULL, so it is safe for this question. A more robust way is NOT EXISTS:

```sql
SELECT Sno, Sname
FROM Student s
WHERE NOT EXISTS (SELECT 1 FROM SC WHERE SC.Sno = s.Sno);
```

> **Tip:** There are two patterns for "has not ..." questions: NOT IN is intuitive but fears NULL; NOT EXISTS is wordier but always correct. In an exam, if the subquery column may be null, prefer NOT EXISTS.

**4. Query the average grade of each course, sorted by average grade in descending order**

```sql
SELECT Cno, AVG(Grade) AS AvgGrade
FROM SC
GROUP BY Cno
ORDER BY AvgGrade DESC;
```

The aggregate function AVG automatically ignores NULL. ORDER BY can reference an alias defined in SELECT.

**5. Query students who have taken more than 3 courses**

```sql
SELECT Sno, COUNT(*) AS Cnt
FROM SC
GROUP BY Sno
HAVING COUNT(*) > 3;
```

Key distinction: `COUNT(*) > 3` is a condition after grouping and must go in HAVING; putting it in WHERE causes an error because grouping has not happened yet when WHERE executes.

**6. Create view V_CS_AVG**

```sql
CREATE VIEW V_CS_AVG AS
SELECT Student.Sno, Sname, AVG(Grade) AS AvgGrade
FROM Student
JOIN SC ON Student.Sno = SC.Sno
WHERE Sdept = 'CS'
GROUP BY Student.Sno, Sname;
```

Purposes of a view: simplify queries (no need to write a three-table join every time), improve security (only expose the average grades of CS students, not raw grades or other departments), and provide logical independence (when base tables are split or renamed, only the view definition needs to be changed, and applications do not need to change).

Note that GROUP BY must include Sname because SELECT contains a non-aggregate column, and standard SQL requires all such columns to appear in GROUP BY.

**Knowledge point:** Chapter 3 - View Definition and Purpose

#### (III) Database Design

**(1) E-R diagram**

Two entities: Book and Reader. One relationship: Purchase, of type M:N (one reader can buy many books, and one book can be bought by many readers). Relationship attributes: PurchaseDate and Qty.

```
+------------------------------+                             +------------------------------+
| Book                         |   m                     n   | Reader                       |
| BookNo (PK), Title, Author,  |--------< Purchase >---------| ReaderNo (PK), Name, Sex,    |
| Publisher, Price             |      PurchaseDate, Qty      | Phone                        |
+------------------------------+                             +------------------------------+
```

(In a formal answer, attributes are drawn as separate ellipses; here they are listed inside the entity boxes to save space.)

**(2) Convert to relational schemas**

- Book(**BookNo**, Title, Author, Publisher, Price)
- Reader(**ReaderNo**, Name, Sex, Phone)
- Purchase(**ReaderNo**, **BookNo**, PurchaseDate, Qty)

Primary keys are marked in bold (underlined in the original layout). An M:N relationship must be made into a separate table, and its primary key is formed by combining the keys of the two entities. The foreign keys are ReaderNo (references Reader.ReaderNo) and BookNo (references Book.BookNo).

> **Tip:** The three fixed rules for converting E-R to relational schemas: 1:1 merges into either end; 1:n merges into the n-side; m:n must be made into a separate table. When an m:n relationship becomes its own table, the primary key is usually the combination of the keys from both ends, and the relationship's own attributes (PurchaseDate and Qty in this example) also go into that table.

---

## Mock Test 2

### I. Single Choice

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Answer | A | B | C | D | B | C | A | C | A | D |

**1. The three elements of a data model are -> A. Data structure, data manipulation, integrity constraints**

A data model must answer three questions: what the data looks like (data structure), what can be done with the data (data manipulation), and what data is legal (integrity constraints). B is system composition, C is the three levels of models, and D is the three-level schema architecture.

**Knowledge point:** Chapter 1 - Three Elements of the Data Model

**2. Among the three-level schema architecture, the one that describes the logical structure of all data is -> B. Schema**

There is only one schema, and it is the global logical view. The external schema is a user's local view and there can be multiple; the internal schema is physical storage and there is only one.

**3. The physical independence of a database means -> C. When the internal schema changes, the schema can remain unchanged**

The two mappings must be distinguished:

| Mapping | Independence guaranteed | Direction of change |
| --- | --- | --- |
| External schema/schema mapping | Logical independence | Schema changes, external schema unchanged |
| Schema/internal schema mapping | Physical independence | Internal schema changes, schema unchanged |

A describes logical independence, and its direction is reversed as well.

> **Tip:** Memory aid: "external-schema" governs logical independence, and "schema-internal" governs physical independence. To tell which side changes and which stays unchanged, just follow the order of the names: the later one changes, and the earlier one does not need to move.

**4. Selecting tuples that satisfy a condition from a Cartesian product -> D. Selection**

Selection (σ) filters by row; projection (π) filters by column; join (⋈) first takes a Cartesian product, then filters by condition and merges; division (÷) is used for "all" queries.

**5. The rule that implements entity integrity is -> B. Primary key**

Entity integrity requires the primary key to be non-null and unique, enforced by PRIMARY KEY. A foreign key implements referential integrity; an index is a physical structure; a view is a virtual table.

**6. If R is in 3NF, then R -> C. Must be in 2NF**

Normal forms are nested downward: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF. 3NF presupposes 2NF, so this necessarily holds. A and B have the direction reversed, and D has no necessary relationship with 3NF.

**7. The statement that grants privileges to users -> A. GRANT**

GRANT grants privileges, REVOKE revokes privileges, COMMIT commits a transaction, and CREATE creates objects.

**8. Converting an E-R diagram to relational schemas belongs to -> C. Logical structure design**

Six stages of database design: requirements analysis -> conceptual structure design (draw E-R diagrams) -> logical structure design (convert E-R to relational schemas) -> physical structure design -> database implementation -> operation and maintenance. Note that "drawing E-R diagrams" and "converting to relational schemas" are two different stages; this is a high-frequency trap.

> **Tip:** An E-R diagram belongs to conceptual design; converting it into tables belongs to logical design. When the words "E-R diagram" appear in a question, first check whether it asks "draw" or "convert".

**9. In ACID, "either execute all or execute none" -> A. Atomicity**

Atomicity treats a transaction as an indivisible unit; if it fails, the whole thing rolls back.

**10. Transaction T1 has placed an S lock on a data object; other transactions -> D. Can only place S locks**

Lock compatibility matrix:

| Existing lock / Requested lock | S | X |
| --- | --- | --- |
| S | Compatible | Incompatible |
| X | Incompatible | Incompatible |

An S lock is a shared lock, allowing multiple transactions to read simultaneously; an X lock is an exclusive lock and is exclusive. So other transactions can still place S locks but cannot place X locks.

**Knowledge point:** Chapter 12 - Locking and Locking Protocols

### II. Fill in the Blanks

1. The main functions of a DBMS include data definition, data manipulation, **data control**, and database creation and maintenance.

   The four major functions: DDL definition, DML manipulation, DCL control, and database creation and maintenance.

2. Relations do not allow **completely identical tuples**.

   The essence of a relation is a set of tuples; a set cannot contain duplicate elements. This is also why a relation always has a key.

3. The statement that deletes all data in a table but keeps the table structure is **DELETE FROM table_name** (or **TRUNCATE TABLE table_name**).

   `DELETE FROM Student;` deletes all rows while keeping the table; `DROP TABLE Student;` deletes the table together with its data.

4. The projection operation selects the **columns (attributes)** of a relation.

   Projection selects columns and selection selects rows. If projection produces duplicate tuples, they must be deduplicated under set semantics.

5. If every non-prime attribute is fully functionally dependent on the key, then R is at least in **2NF**.

   The definition of 2NF is "1NF + elimination of partial functional dependencies of non-prime attributes on the key".

6. The common tool for conceptual structure design is the **E-R diagram**.

   An E-R diagram uses rectangles, ellipses, and diamonds to represent entities, attributes, and relationships, respectively.

7. Discretionary access control is mainly implemented through the **GRANT** statement.

   The matching REVOKE is responsible for revocation. The textbook wording is "implemented through GRANT and REVOKE"; filling in only GRANT is also accepted, but writing both is safer.

8. A trigger is a special kind of **stored procedure** that executes automatically when a specific event occurs.

   A trigger consists of three parts: event (INSERT/UPDATE/DELETE), condition, and action; it does not need to be called explicitly by the user.

9. For committed transactions, perform the **redo (REDO)** operation; for uncommitted transactions, perform the undo operation.

   The basic principle of recovery: committed transactions must be made up (REDO), and uncommitted transactions must be undone (UNDO).

10. To prevent one transaction's execution from affecting other transactions, **concurrency control** should be adopted.

    Concurrency control methods include locking, timestamps, optimistic control, etc.; the goal is to guarantee isolation.

### III. True/False

**1. A relation can have multiple candidate keys, but only one primary key. -> True**

A candidate key is "any minimal attribute set that can uniquely identify tuples"; the primary key is the one chosen by the DBA from among them.

**2. A view is a virtual table; its data is not actually stored in the database. -> True**

The database stores only the view definition (one query statement); the data is computed temporarily at query time.

**3. If there is a partial functional dependency of a non-prime attribute on the key, then the relation is in 2NF. -> False**

Exactly the opposite. A relation with partial dependencies does not satisfy 2NF and is at most 1NF. 2NF requires eliminating partial dependencies.

**4. Database integrity constraints and security control are the same concept. -> False**

Security prevents unauthorized users (authentication, access control, views, auditing); integrity prevents legitimate users from writing wrong data (primary keys, foreign keys, CHECK, assertions, triggers). The goals and means are different.

**5. A deadlock is a situation in concurrency control caused by two or more transactions waiting for each other to release locks. -> True**

T1 holds A and waits for B; T2 holds B and waits for A; neither releases, forming a circular wait.

### IV. Comprehensive Questions

#### (I) Relational Algebra and Normalization

The data is the same as in Mock Test 1: R(A,B,C) has three rows and S(B,C,D) has three rows.

| R.A | R.B | R.C |
| --- | --- | --- |
| 1 | 2 | 3 |
| 4 | 5 | 6 |
| 7 | 8 | 9 |

| S.B | S.C | S.D |
| --- | --- | --- |
| 2 | 3 | x |
| 5 | 6 | y |
| 8 | 9 | z |

**(1) Projection of R on attributes A and B**

```
π_{A,B}(R) = {(1, 2), (4, 5), (7, 8)}
```

Projection keeps only the specified columns and outputs them in column order.

**(2) Selection of tuples in R with A > 3**

```
σ_{A>3}(R) = {(4, 5, 6), (7, 8, 9)}
```

Be careful not to read it as B > 3; the condition in this question is A.

**(3) Natural join of R and S**

```
{(1, 2, 3, x), (4, 5, 6, y), (7, 8, 9, z)}
```

The common attributes are B and C, and the two sets of values correspond exactly, so all three rows are retained; the result schema is (A,B,C,D).

**(4) Normal form determination for R**

F={A->B, B->C}. A is a candidate key (it determines all attributes and cannot be reduced further).

- Single-attribute key -> no partial dependencies -> at least 2NF
- A->B->C and B is not a key -> C is transitively dependent on A -> not in 3NF

Conclusion: R ∈ 2NF, not in 3NF.

#### (II) E-R Diagram and Relational Schemas for a Student Course-Selection System

**(1) E-R diagram**

Three entities: Student, Course, Teacher. Three relationships:

- Enrollment: Student and Course, M:N, relationship attribute Grade
- Teaching: Teacher and Course, M:N, relationship attribute Semester
- Prerequisite: Course and Course, 1:N (one course can have multiple prerequisite courses, and one prerequisite course can be referenced by multiple courses)

```
Prerequisite (self-relationship, 1:N): Course --1--< Course   (Cpno -> Cno)

+------------------------------------+                           +------------------------------------+
| Student                            |   m                   n   | Course                             |
| Sno (PK), Sname, Sex, Sage, Sdept  |------< Enrollment >-------| Cno (PK), Cname, Credit, Cpno      |
+------------------------------------+           Grade           +------------------------------------+
                                                                                   |
                                                                                   m
                                                                               Teaching
                                                                               Semester
                                                                                   n
                                                                                   |
                                                                 +------------------------------------+
                                                                 | Teacher                            |
                                                                 | Tno (PK), Tname, Title, Tdept      |
                                                                 +------------------------------------+
```

The Prerequisite relationship is a self-relationship: the Course entity has a 1:N relationship with itself. In the diagram, the end labeled 1 is "the course being taken as a prerequisite", and the end labeled n is "the course that requires a prerequisite". Textbooks also often write it as 1:n without direction; both notations are accepted.

**(2) Relational schemas**

- Student(Sno, Sname, Sex, Sage, Sdept)
- Course(Cno, Cname, Credit, Cpno)
  - Foreign key: Cpno -> Course.Cno
- Teacher(Tno, Tname, Title, Tdept)
- Enrollment(Sno, Cno, Grade)
  - Foreign keys: Sno -> Student.Sno, Cno -> Course.Cno
- Teaching(Tno, Cno, Semester)
  - Foreign keys: Tno -> Teacher.Tno, Cno -> Course.Cno

> **Tip:** The attribute "Cpno" has two roles: it is a foreign key in the Course table (self-reference), and at the same time it absorbs the 1:N Prerequisite relationship into the Course table. The two M:N relationships (Enrollment and Teaching) must each be made into a separate table.

#### (III) SQL Programming

**1. Create the SC table and define entity integrity and referential integrity**

```sql
CREATE TABLE SC (
    Sno    CHAR(8)   NOT NULL,
    Cno    CHAR(4)   NOT NULL,
    Grade DECIMAL(4,1),
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES Student(Sno),
    FOREIGN KEY (Cno) REFERENCES Course(Cno)
);
```

`PRIMARY KEY (Sno, Cno)` is a table-level constraint used for a composite primary key; the two `FOREIGN KEY` constraints implement referential integrity.

**2. Query the student numbers and names of all students in the Computer Science department**

```sql
SELECT Sno, Sname
FROM Student
WHERE Sdept = 'CS';
```

**3. Query the student number and grade for students who took course C01, sorted by grade in descending order**

```sql
SELECT Sno, Grade
FROM SC
WHERE Cno = 'C01'
ORDER BY Grade DESC;
```

DESC is descending; the default is ASC ascending. In SQL Server, NULL sorts first; standard SQL does not specify.

**4. Query the course number, course name, and number of students enrolled for each course**

```sql
SELECT Course.Cno, Cname, COUNT(SC.Sno) AS Cnt
FROM Course
LEFT JOIN SC ON Course.Cno = SC.Cno
GROUP BY Course.Cno, Cname;
```

The reason for using LEFT JOIN is that courses with no enrollees must still appear in the result, with a count of 0. If you write JOIN (inner join), courses with no enrollees disappear entirely; this is the most common point loss on this question.

`COUNT(SC.Sno)` and `COUNT(*)` are equivalent here (because SC.Sno is part of the primary key and cannot be null), but `COUNT(SC.Sno)` expresses "count the enrollment records" more explicitly.

> **Tip:** Whenever a question says "each course", "each department", "all ..." and asks for statistics, think of LEFT JOIN first. An inner join misses the row whose count is 0.

**5. Query students whose average grade is higher than 80**

```sql
SELECT Sno, AVG(Grade) AS AvgGrade
FROM SC
GROUP BY Sno
HAVING AVG(Grade) > 80;
```

After HAVING you can write an aggregate function directly, or use an alias from SELECT (SQL Server supports this; standard SQL prefers repeating the aggregate expression).

**6. Create view V_CS_SC**

```sql
CREATE VIEW V_CS_SC AS
SELECT Student.Sno, Sname, Cno, Grade
FROM Student
JOIN SC ON Student.Sno = SC.Sno
WHERE Sdept = 'CS';
```

Purposes of a view: simplify queries (wrap the three-table join inside the view), improve security (data outside the CS department is invisible), and provide logical independence (when table structures change, only the view definition needs to be modified).

This view only has joins and no aggregation, so it is an updatable view; through it you can perform INSERT/UPDATE/DELETE on the SC table (subject to the condition in the view definition).

---

## Mock Test 3

### I. Single Choice

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Answer | A | C | B | D | C | B | C | A | B | D |

**1. The core software of a database system is -> A. Database management system**

Note that this question asks for the "core software". The database is a data collection, application programs are upper-layer user code, and the DBA is a person. Only the DBMS is the software kernel.

> **Tip:** Questions 1 and 7 both ask about "core", but one says "core" and the other says "core software". When you see the word "software", you must choose DBMS; without "software", the answer is usually also DBMS, but watch out for DBA as a distractor in multiple choice.

**2. Selecting tuples that satisfy a condition from the Cartesian product of two relations -> C. Join**

The definition of join is "Cartesian product + selection". Note the distinction from plain selection: selection filters rows within a single relation, while join first forms the product of two relations and then filters.

**3. The statement that revokes user privileges -> B. REVOKE**

GRANT grants, REVOKE revokes, DENY is an explicit deny specific to SQL Server (not standard SQL), and DROP deletes objects.

**4. Among the three-level schema architecture, the one that describes the logical structure of all data is -> D. Schema**

Schema = logical schema = global logical structure; there is only one per database.

**5. Transaction isolation means -> C. Concurrent transactions do not interfere with each other**

A is atomicity, B is durability, and D is consistency.

**6. R(A,B,C), F={A->B, B->C}; the highest normal form R belongs to is -> B. 2NF**

A is a candidate key. A single-attribute key has no partial dependencies -> 2NF. A->B->C exists and B is not a key -> there is a transitive dependency -> not 3NF.

This is also the same model repeatedly appearing throughout the whole set of materials; be sure to remember this counterexample.

**Knowledge point:** Chapter 6 - The Boundary Between 2NF and 3NF

**7. Converting an E-R diagram to relational schemas belongs to -> C. Logical design**

Drawing an E-R diagram is conceptual design; converting it to relational schemas is logical design; choosing storage structures and indexes is physical design.

**8. If transaction T has placed a shared lock on data D, then T can do what to D -> A. Only read, not write**

An S lock (shared lock) is a read lock. A transaction holding an S lock can only read; to write, it must first upgrade to an X lock.

> **Tip:** S = Shared = read lock, X = eXclusive = write lock. All locking protocol questions can be derived from this: reads require S, writes require X, S and X are mutually exclusive, and S and S are compatible.

**9. The file that records transaction update operations on the database is -> B. Log file**

The log file records every update of every transaction in chronological order (transaction ID, operation type, object, old value, new value) and is the basis for recovery.

**10. Which of the following is NOT a database security control measure -> D. Data backup**

Security measures: user authentication, access control (DAC/MAC), view mechanism, auditing. Data backup belongs to recovery techniques; it addresses data reconstruction after a failure, not prevention of unauthorized access.

**Knowledge point:** Chapter 4 - Security vs. Chapter 11 - Recovery

### II. Fill in the Blanks

1. Data management technology went through three stages: manual management, file systems, and **database systems**.

2. CREATE TABLE belongs to the **data definition (DDL)** function.

   SQL's three major functions: DDL (CREATE/ALTER/DROP), DML (SELECT/INSERT/UPDATE/DELETE), DCL (GRANT/REVOKE).

3. An attribute or attribute set that can uniquely identify a tuple is called a **key** (candidate key / primary key).

   Strictly speaking, "candidate key" is the most accurate: minimal and able to uniquely identify. Filling in "key" or "primary key" is also considered correct in most textbook grading.

4. If R is in 2NF and every non-prime attribute is not transitively dependent on the candidate key, then R is in **3NF**.

5. PRIMARY KEY implements **entity integrity**.

6. The most common techniques for establishing redundant data are **data backup** and **log registration**.

   The two foundations of recovery: redundancy. Backups guarantee a copy, and logs guarantee replay.

7. In database design, an **E-R** diagram is used to describe the conceptual model.

8. The four properties of a transaction are abbreviated as **ACID**.

   Atomicity, consistency, isolation, durability.

9. **Schema** is the description of the logical structure and characteristics of all data in the database, and it is the public data view of all users.

   The sentence in the question is the textbook's original definition of "schema".

10. The situation in which two transactions wait for each other to release locks is called **deadlock**.

### III. True/False

**1. A view is a virtual table; the database stores only the view definition, not the data corresponding to the view. -> True**

**2. A relation schema can have multiple candidate keys, but only one primary key. -> True**

**3. The DELETE statement can delete a table structure. -> False**

DELETE only deletes rows. To delete a table structure, use DROP TABLE.

**4. A relation schema in 3NF must also be in 2NF. -> True (the official answer marks it False; the official answer is judged incorrect here)**

The normal form inclusion chain: 1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF; outer conditions are looser and inner conditions are stricter. The definition of 3NF already eliminates partial and transitive dependencies of non-prime attributes on the key, and eliminating partial dependencies is exactly the requirement of 2NF, so 3NF necessarily satisfies 2NF.

According to the standard textbook definition, the statement is true and should be marked True. The reference answer gives False, which is an error in the answer.

> **Tip:** When a reference answer disagrees with your own derivation, go back to the definition first and do not rush to change your answer. The normal form inclusion chain is a hard conclusion (BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF) and cannot be overturned by any single question.

**5. ODBC is a database connectivity standard that allows applications to access different types of databases. -> True**

ODBC (Open Database Connectivity) is an open database connectivity standard proposed by Microsoft; it shields differences between DBMSs through drivers. JDBC is the Java counterpart.

### IV. Comprehensive Questions

Book Borrowing Database

Relations:

- Reader(Rno, Rname, Rsex, Rdept)
- Book(Bno, Bname, Author, Price)
- Borrow(Rno, Bno, BorrowDate, ReturnDate)

#### 1. Relational Algebra Queries

**(1) Query the reader numbers and names of all readers in the Computer Science department**

```
π_{Rno, Rname}(σ_{Rdept='CS'}(Reader))
```

Select first, then project. Projection takes only two columns, and the selection condition is inside Reader.

**(2) Query the names of readers who have borrowed the book "Database Principles"**

```
π_{Rname}(σ_{Bname='Database Principles'}(Book) ⋈ Borrow ⋈ Reader)
```

Approach: first select the book in Book, join Borrow on Bno to get borrowing records, then join Reader on Rno to get names, and finally project the name. Natural join automatically matches on same-named attributes (Bno, Rno); this step is the key to the question.

**(3) Query the reader numbers of readers who have never borrowed any book**

```
π_{Rno}(Reader) - π_{Rno}(Borrow)
```

Set difference takes the complement. First take all reader numbers, then subtract reader numbers that appear in the Borrow table.

**(4) Query the reader numbers of readers who have borrowed all books**

```
π_{Rno, Bno}(Borrow) ÷ π_{Bno}(Book)
```

The semantics of division is "for all": each Rno in the result has every Bno from Book paired with it in Borrow.

> **Tip:** In relational algebra there is only one way to write "all": ÷. To recognize it, check whether the question contains "all", "every", or "each". For "none", use set difference; for "at least one", use join + projection.

**Knowledge point:** Chapter 2 - Relational Algebra (Division)

#### 2. Create the Borrow Table

```sql
CREATE TABLE Borrow (
    Rno        CHAR(10),
    Bno        CHAR(10),
    BorrowDate DATE NOT NULL,
    ReturnDate DATE,
    PRIMARY KEY (Rno, Bno),
    FOREIGN KEY (Rno) REFERENCES Reader(Rno),
    FOREIGN KEY (Bno) REFERENCES Book(Bno)
);
```

ReturnDate is allowed to be null, meaning "not yet returned". This is exactly the basis for the `WHERE ReturnDate IS NULL` test in the later stored procedure.

#### 3. Functional Dependencies and Normal Form of Book

From "Bno uniquely identifies a book", we have:

```
Bno -> Bname,   Bno -> Author,   Bno -> Price
```

The candidate key is Bno (single attribute).

- Single-attribute key -> no partial dependencies -> satisfies 2NF
- All determinants contain the candidate key Bno (Bno is the only determinant) -> no transitive dependencies -> satisfies 3NF
- On top of 3NF, every determinant is a superkey -> satisfies BCNF

Conclusion: it first satisfies 3NF and actually reaches BCNF. If the question asks "at least", answering 3NF is sufficient; if it asks "highest", answer BCNF.

Note that the question deliberately says "Bname is not unique": this is a reminder that you cannot treat Bname as a key. Does it also mean that a dependency such as Bname -> Author may exist? Strictly speaking, "book title is not unique" only says that Bname cannot uniquely identify a book; it does not constitute a functional dependency (books with the same title may have different authors), so one cannot conclude on this basis that 2NF does not hold.

> **Tip:** In normal form questions, every qualifying sentence given in the question is useful. "Bname is not unique" is blocking the wrong idea of "treating the title as a key"; it is not asking you to construct Bname -> Author.

#### 4. Create a Trigger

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
            PRINT 'Price adjustment is too large; rejected';
        END
    END
END;
```

Several points that must be written correctly:

- `AFTER UPDATE`: fires after the update; at this time `inserted` holds the new values and `deleted` holds the old values
- `IF UPDATE(Price)`: checks whether the Price column is involved in this UPDATE statement, avoiding running the logic for unrelated updates
- `inserted JOIN deleted ON i.Bno = d.Bno`: pairs new and old rows by primary key
- `ROLLBACK TRANSACTION`: rolls back the entire transaction; this is more thorough than "restoring the price to its original value", and both forms are accepted by the question

**Knowledge point:** Chapter 8 - Triggers (inserted / deleted Tables)

> **Tip:** A trigger question has only two virtual tables: `inserted` (new rows) and `deleted` (old rows). On INSERT there is only `inserted`; on DELETE there is only `deleted`; on UPDATE both exist. Remember this and AFTER trigger questions will basically never be written incorrectly.

#### 5. Stored Procedure: Query the Number of Unreturned Books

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

`ReturnDate IS NULL` is the condition for "not returned". You cannot write `= NULL`; NULL compared with any value is UNKNOWN.

#### 6. E-R Diagram

Entities: Reader and Book. Relationship: Borrow, M:N, with relationship attributes BorrowDate and ReturnDate.

```
+------------------------------+                             +--------------------------------+
| Reader                       |   m                     n   | Book                           |
| Rno (PK), Rname, Rsex, Rdept |---------< Borrow >----------| Bno (PK), Bname, Author, Price |
+------------------------------+   BorrowDate, ReturnDate    +--------------------------------+
```

> **Tip:** For action-type relationships such as borrowing, purchasing, enrolling, and treating, the attributes almost always belong to the relationship (date, quantity, grade, diagnosis result), not to one of the entities. The reason is that the same reader borrowing the same book at different times constitutes two separate records.
