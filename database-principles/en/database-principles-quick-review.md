# DB Quick Review: First Understand What the Question Is Asking

> This page is for quick recall before the exam; do not use it to replace the chapter explanations. Each term gets a plain-language sentence first, then the exam answer.

## 1. First recognize a few basic terms

| Textbook term | Plain meaning | Exam answer |
| --- | --- | --- |
| Database DB | A collection of stored, interrelated data | A large collection of data stored for a long time, organized, and shareable |
| DBMS | Software that manages the database | Located between users and the operating system; the core software of a database system |
| Database system DBS | The whole system made up of data, software, programs, and management personnel | DB + DBMS + application programs + DBA |
| Relation | A table | A relational database organizes data using tables |
| Tuple | A row | One record in a table |
| Attribute | A column | One field in a table |
| Primary key | The identifier that identifies a row | Unique and cannot be empty |
| Foreign key | A column pointing to the number of another table | Used to establish reference relationships and ensure referential integrity |
| Transaction | A group of database operations that must be completed together | All done or none done |
| Index | A directory that helps locate data quickly | The purpose of creating an index is to speed up queries |

## 2. One sentence for each of the 12 chapters

| Chapter | Think of it first as | Exam points you must remember |
| --- | --- | --- |
| 1 Database system introduction | Excel is not enough, so let the DBMS manage tables uniformly | DB/DBMS/DBS; three elements of a data model; three-level schema and two-level mapping |
| 2 Relational model and algebra | Filter rows, select columns, join tables, do set operations on tables | Selection σ, projection π, natural join ⋈, division ÷; entity/referential/user-defined integrity |
| 3 SQL | Use text to command the database to query, insert, modify, delete data | WHERE handles rows, HAVING handles groups; joins; subqueries; views |
| 4 Security | Who can see, who can modify | Authentication, GRANT/REVOKE, DAC/MAC, views |
| 5 Integrity | Whether the values filled in are correct | PRIMARY KEY, FOREIGN KEY, CHECK, triggers |
| 6 Relational data theory | Whether information in a table is copied too many times | Functional dependencies; candidate key; 1NF, 2NF, 3NF, BCNF |
| 7 Database design | First draw the business diagram, then turn it into tables | 6 stages; E-R diagram; m:n needs its own table |
| 8 Database programming | Store frequently used SQL workflows for reuse | Host variables, SQLCA, cursors, stored procedures, functions; mock 3 also tests the ODBC name |
| 9 Storage management | How tables and records are placed on disk | Tablespace-segment-partition-data block; file-block-record; indexes |
| 10 Query optimization | How the database finds results with fewer steps | Analysis-checking-optimization-execution; select first then join |
| 11 Recovery | How to get data back after a failure | ACID; UNDO uncommitted; REDO committed; write log first then data |
| 12 Concurrency control | Avoid overwriting each other when several people modify data at once | Lost update, dirty read, non-repeatable read; S/X locks; three-level locking protocol |

Question bank supplement: the chapter question bank has one question on NoSQL characteristics; according to that question's options, NoSQL is suitable for handling semi-structured/unstructured data with no fixed structure. It is not a focus of the review outline, and its priority is lower than the relational model.

## 3. Question types in the mock papers and unit tests

The common outer question structure of the 6 mock papers is 10 single-choice, 10 fill-in-the-blank, 5 true/false, and comprehensive questions. Mock test 5 explicitly marks scores: single-choice 20, fill-in-the-blank 10, true/false 10, comprehensive 60.

The comprehensive questions are similar in content but not arranged exactly the same way: mocks 1, 2, and 5 split into three blocks—relational algebra/normal forms, SQL, and E-R design; mocks 3 and 4 combine this content into one library borrowing big question; mock 6 splits into six sub-questions. Only mock 5 explicitly marks relational algebra/normal forms 12 points, SQL 30 points, E-R design 18 points. The exact scores of the actual final exam should still follow the teacher's notice.

The two unit tests are specialized papers: single-choice 20 + fill-in-the-blank 15 + short answer 15 + design question 50. The SQL unit test mainly practices SQL; the other practices database security and integrity.

## 4. Four fixed phrasing patterns for relational algebra

Assume Student(Sno,Sname,Sdept), Course(Cno,Cname), SC(Sno,Cno,Grade).

| What the question means | How to write it | Plain terms |
| --- | --- | --- |
| Find the student number and name of CS department students | `π_Sno,Sname(σ_Sdept='CS'(Student))` | Filter CS first, then keep only student number and name |
| Find the names of students who chose a certain course | `π_Sname(Student ⋈ SC ⋈ σ_Cname='Database'(Course))` | Find the course, join enrollment, join student, keep only names |
| Find students who did not choose any course | `π_Sno(Student) − π_Sno(SC)` | All students minus students who appear in the enrollment table |
| Find students who chose all courses | `π_Sno,Cno(SC) ÷ π_Cno(Course)` | Check whether each person selected the entire course list |

## 5. SQL query order and templates

SQL execution order: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.

- WHERE: remove rows that do not meet the condition.
- GROUP BY: group the remaining rows.
- HAVING: remove groups that do not meet the condition.
- ORDER BY: sort; default ASC ascending, DESC descending.

```sql
-- Average grade per course, highest average first
SELECT Cno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Cno
ORDER BY AvgGrade DESC;

-- Students whose average grade is below 60
SELECT Sno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Sno
HAVING AVG(CAST(Grade AS DECIMAL(5,2))) < 60;

-- Students who did not enroll in any course: no enrollment record is found in the subquery
SELECT s.Sno, s.Sname
FROM dbo.Student AS s
WHERE NOT EXISTS (
    SELECT 1 FROM dbo.SC AS sc WHERE sc.Sno = s.Sno
);
```

Question bank answers often abbreviate `AVG(Grade)`. If Grade is INT in SQL Server and decimals need to be kept at runtime, convert to DECIMAL first (as in the examples above); if the exam follows the reference answer's abbreviation, still explain the calculation steps according to the problem.

NULL (empty value) cannot be tested with `= NULL`; write `IS NULL`. `COUNT(*)` counts rows; `COUNT(column)` does not count rows where that column is NULL.

## 6. Four-step answer for normalization questions

1. Find the candidate key: which column or columns can uniquely identify the whole row?
2. Check partial dependency: if the primary key has multiple columns, does a non-prime attribute depend on only one of them? If so, it does not satisfy 2NF.
3. Check transitive dependency: is a non-prime attribute determined by the primary key only through an intermediate attribute? If so, it does not satisfy 3NF.
4. Check BCNF: for every nontrivial dependency, can the left side uniquely identify the whole row? If not, it does not satisfy BCNF.

Must-remember hierarchy: `BCNF → 3NF → 2NF → 1NF` (further left means stricter). A 3NF relation is always in 2NF; a BCNF relation is always in 3NF.

Typical questions:

- `{A→B, B→C}`: candidate key A; A→B→C has an intermediary B; highest is 2NF.
- `{A→B, A→C}`: candidate key A; both are directly determined by A; can reach BCNF.

## 7. Three rules for turning an E-R diagram into tables

| Relationship | How to convert into tables |
| --- | --- |
| 1:1 | Can be merged into either end, or made into a separate table |
| 1:n | Usually put the primary key of the "one" end into the "many" end as a foreign key |
| m:n | Must create a separate middle table holding both primary keys and relationship attributes |

Shapes: rectangle=entity, ellipse=attribute, diamond=relationship. Grades, dates, quantities, and diagnosis results usually belong to the relationship.

## 8. SQL Server writing reminders

- SQL dialect follows SQL Server T-SQL: variables are written `@Sno`, procedures use `EXEC`, triggers use `inserted` / `deleted`.
- `DELETE` deletes rows; `DROP TABLE` deletes the entire table; `ALTER TABLE` changes the table structure.
- Some question bank questions use standard SQL's `CASCADE / RESTRICT` as a concept multiple-choice question; actual SQL Server statements cannot copy these two options directly—answer conceptually or write runnable T-SQL according to what the question asks.

## 9. Quick memory for transactions and locks

- Atomicity: the two transfer steps either both succeed or both are undone.
- Consistency: the total before and after the transfer conforms to the rules.
- Isolation: concurrent transactions should not read each other's improper intermediate states.
- Durability: data is saved after commit.
- UNDO: undo uncommitted transactions; REDO: redo committed transactions.
- Write the log first, then write the database.
- S lock allows multiple people to read; X lock is used for writing, and other locks cannot enter at the same time.
- Level 1 locking prevents lost updates; level 2 additionally prevents dirty reads; level 3 additionally prevents non-repeatable reads.
