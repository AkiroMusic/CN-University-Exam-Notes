# Chapter 3: SQL

> SQL is one of the highest-scoring parts of this course. First treat it as "giving instructions to the database": tell it what to query, which table to add data to, and what to change. T-SQL is the SQL dialect used by SQL Server; the runnable code below is written for SQL Server.

## 1. What do the tables in a database look like?

The course enrollment system needs at least three tables:

- Student: one student per row, storing student ID, name, and department.
- Course: one course per row, storing course ID and course name.
- SC: one enrollment record per row, storing which student enrolled in which course and the grade.

Student example:

| Sno | Sname | Sdept |
| --- | --- | --- |
| 1001 | Xiao Lin | CS |
| 1002 | Xiao Zhou | Math |

SC example:

| Sno | Cno | Grade |
| --- | --- | ---: |
| 1001 | C01 | 86 |
| 1001 | C02 | 91 |

If everything is squeezed into one table, Xiao Lin's name and department are repeated for every course. After splitting into several tables, records are linked through numbers such as Sno and Cno.

## 2. What kinds of SQL statements are there?

| What you want to do | Textbook category | Common statements |
| --- | --- | --- |
| Create, modify, delete tables or views | DDL (define data) | CREATE, ALTER, DROP |
| Query, insert, modify, delete data in tables | DML (manipulate data) | SELECT, INSERT, UPDATE, DELETE |
| Grant and revoke permissions | DCL (control permissions) | GRANT, REVOKE |

Look at the statement verb to classify. Although `CREATE VIEW` contains SELECT, it is creating a view, so it belongs to DDL.

Five characteristics of SQL are often tested; put in plain words: one language can do definition, manipulation, and permission management; you tell the database "what you want" rather than how to find it step by step; you can operate on a batch of rows at once; it can be entered directly or embedded in programs; the common syntax is relatively concise.

The textbook's corresponding phrases: comprehensive and unified, highly non-procedural, set-oriented, multiple usage modes, concise and easy to learn.

SQL also corresponds to the database's three-level schema: the partial content users see can be represented by views; the overall table structure is the logical level; indexes, files, etc. belong to internal storage. Database objects are usually organized as "DBMS instance → database → schema → table/view/index."

## 3. Creating tables: first specify the columns and rules

```sql
CREATE TABLE dbo.Student (
    Sno   CHAR(8)       PRIMARY KEY,
    Sname NVARCHAR(20)  NOT NULL,
    Ssex  NVARCHAR(2),
    Sage  INT,
    Sdept NVARCHAR(20)
);
```

Go through it statement by statement:

- `CREATE TABLE dbo.Student`: creates a new table named Student.
- `Sno CHAR(8)`: the student ID is a fixed-length field of at most 8 characters.
- `PRIMARY KEY`: Sno is the primary key; it cannot be empty or duplicated.
- `Sname ... NOT NULL`: the name must be filled in.

Common constraints:

| Syntax | What the database does | Common use |
| --- | --- | --- |
| `PRIMARY KEY` | Primary key cannot be empty or duplicated | Student ID, course ID |
| `FOREIGN KEY` | Checks whether the referenced record exists | The student ID in the enrollment table must be an existing student ID in the Student table |
| `NOT NULL` | Does not allow empty | Name, required date |
| `UNIQUE` | Does not allow duplicates (unlike a primary key, it allows NULL) | ID number, email |
| `DEFAULT value` | Automatically fills a default when no value is given | Default credits, default status |
| `CHECK (condition)` | Rejects saving if the condition is not met | Grade between 0 and 100 |

Mock question: create the Course table with Cno as the primary key, Cname non-null, and Credit defaulting to 2.

```sql
CREATE TABLE dbo.Course (
    Cno    CHAR(4)      PRIMARY KEY,
    Cname  NVARCHAR(20) NOT NULL,
    Credit INT          DEFAULT 2,
    Cpno   CHAR(4)
);
```

The Student table creation question in Mock Test 5 also requires Sname to be required and Ssex to default to "男" when not filled in:

```sql
CREATE TABLE dbo.Student (
    Sno   CHAR(8) PRIMARY KEY,
    Sname NVARCHAR(20) NOT NULL,
    Ssex  NVARCHAR(2) DEFAULT N'男',
    Sage  INT,
    Sdept NVARCHAR(20)
);
```

Create the SC table with (Sno,Cno) together as the primary key, both student ID and course ID must exist in their corresponding tables, and the grade is between 0 and 100:

```sql
CREATE TABLE dbo.SC (
    Sno   CHAR(8) NOT NULL,
    Cno   CHAR(4) NOT NULL,
    Grade INT CHECK (Grade BETWEEN 0 AND 100),
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES dbo.Student(Sno),
    FOREIGN KEY (Cno) REFERENCES dbo.Course(Cno)
);
```

The primary key is written over two columns because one student can enroll in multiple courses; Sno alone would repeat, and Cno alone would also repeat; only the two columns together form a unique enrollment record.

A common book-lending table in mock papers:

```sql
CREATE TABLE dbo.Borrow (
    Rno        CHAR(10),
    Bno        CHAR(10),
    BorrowDate DATE NOT NULL,
    ReturnDate DATE,
    PRIMARY KEY (Rno, Bno),
    FOREIGN KEY (Rno) REFERENCES dbo.Reader(Rno),
    FOREIGN KEY (Bno) REFERENCES dbo.Book(Bno)
);
```

The question bank's reference answer uses `(Rno,Bno)` as the primary key; `ReturnDate` can be null, used to indicate "not yet returned." If the real business allows the same reader to borrow the same book repeatedly on different dates, a real design would also need a borrow date or a borrow serial number to distinguish records; for the exam, follow the reference answer.

Common data types: `CHAR(n)` fixed-length text, `VARCHAR(n)` variable-length text, `INT` integer, `SMALLINT` smaller-range integer, `DECIMAL(p,s)` / `NUMERIC(p,s)` exact decimal, `DATE` date, `DATETIME` date and time, `BIT` 0/1. Textbooks sometimes write BOOLEAN; SQL Server actually uses `BIT` for true/false values.

### Altering and dropping tables

- `ALTER TABLE`: changes the table's structure, e.g. adds a column.
- `UPDATE`: changes data in the table, not the table structure.
- `DELETE`: deletes rows; the table remains.
- `DROP TABLE`: deletes the table and its structure.

```sql
ALTER TABLE dbo.Student ADD Phone VARCHAR(20);
DELETE FROM dbo.Student WHERE Sno = '1001';
DROP TABLE dbo.Student;
```

The question bank sometimes asks about `CASCADE` and `RESTRICT`: conceptually, CASCADE means "delete everything that depends on this object too," and RESTRICT means "do not allow deletion while dependencies exist." SQL Server's `DROP TABLE` does not take these two words; when there are foreign key dependencies, you usually handle the foreign key constraint first, then drop the table. If the question asks you to explain the textbook concept, answer with the semantics above; if it asks you to write SQL Server code, use T-SQL.

### Creating a database schema, altering tables, dropping tables

A "schema" can first be understood as a category/folder in the database used to hold related objects. T-SQL example:

```sql
CREATE SCHEMA StudentInfo AUTHORIZATION dbo;
```

The two statements for altering the table structure are executed separately:

```sql
ALTER TABLE dbo.Student ADD Phone VARCHAR(20);
```

```sql
ALTER TABLE dbo.Student DROP COLUMN Phone;
```

In SQL Server, before dropping a schema you must first make sure it contains no tables, views, or other objects, then execute `DROP SCHEMA StudentInfo;`. Standard SQL's `CASCADE / RESTRICT` is the textbook concept of dependency deletion; SQL Server cannot put these two words directly after `DROP TABLE`.

## 4. Queries: first ask six things clearly

Read a query question in these six steps:

1. Which table to look in? `FROM`
2. Which rows satisfy the condition? `WHERE`
3. Do rows need to be grouped? `GROUP BY`
4. Which groups to keep? `HAVING`
5. Which columns to display? `SELECT`
6. Does the result need sorting? `ORDER BY`

The database's actual processing order is:

`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`

Example: query students in the Computer Science department older than 20, showing only student ID and name, with older students first.

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = N'CS' AND Sage > 20
ORDER BY Sage DESC;
```

- `FROM` specifies querying the Student table.
- `WHERE` keeps only rows in the CS department with age greater than 20.
- `SELECT` displays only the two columns Sno and Sname.
- `ORDER BY Sage DESC` sorts by age from largest to smallest.

### Common conditions

| Meaning | SQL syntax | Note |
| --- | --- | --- |
| Age 18 to 22 | `Sage BETWEEN 18 AND 22` | Both endpoints included |
| Department is CS or Math | `Sdept IN (N'CS', N'Math')` | Column value is in the list |
| Surname Zhang | `Sname LIKE N'张%'` | `%` represents any number of characters |
| Second character of the name is unknown | `Sname LIKE N'_明'` | `_` represents one character |
| Phone not filled in | `Phone IS NULL` | Cannot write `Phone = NULL` |
| Remove duplicate rows | `SELECT DISTINCT Sdept ...` | DISTINCT goes after SELECT |
| Condition says "is any one in the list" | `= ANY (subquery)` | Equivalent to `IN (subquery)` |
| Condition says "differs from every value in the list" | `<> ALL (subquery)` | Equivalent to `NOT IN (subquery)` |
| Condition has both AND and OR | Add parentheses to be clear | AND is usually evaluated first; add parentheses if you want OR first |

## 5. Grouping and averages

Now we want to compute the average grade for each course. First split enrollment rows into groups by course ID, then compute the average for each group:

```sql
SELECT Cno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Cno;
```

The question bank's reference answer often abbreviates this as `AVG(Grade)`. If Grade is INT in SQL Server, averaging directly may drop decimals; when actually running and you need decimals, first convert Grade to DECIMAL. For exam writing, follow the reference answer's writing.

- `GROUP BY Cno`: rows with the same course ID go in one group.
- `AVG(Grade)`: computes the average grade of each group.
- `AS AvgGrade`: names the result column.

If you want only students whose average grade is below 60:

```sql
SELECT Sno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Sno
HAVING AVG(CAST(Grade AS DECIMAL(5,2))) < 60;
```

**Difference between WHERE and HAVING**: WHERE removes rows before grouping; HAVING filters whole groups after grouping. Conditions that compute a group value, such as `AVG(...)` and `COUNT(...)`, go in HAVING, not WHERE.

A common mock question: "students who enrolled in more than 3 courses":

```sql
SELECT Sno, COUNT(*) AS CourseCount
FROM dbo.SC
GROUP BY Sno
HAVING COUNT(*) > 3;
```

Common aggregates: `COUNT(*)` counts rows; `COUNT(Grade)` counts rows where Grade is not null; `SUM` sums; `AVG` averages; `MAX` maximum; `MIN` minimum. Except for `COUNT(*)`, these functions ignore NULL (empty values).

## 6. How to query two tables together? Use JOIN

Student names are in Student, grades are in SC. To see name and grade together, join them by matching student IDs:

```sql
SELECT s.Sno, s.Sname, sc.Cno, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno;
```

- `s` and `sc` are short names for the tables, convenient for referencing later.
- `ON s.Sno = sc.Sno` says to pair rows with the same student ID.
- `JOIN` by default keeps only rows that match on both sides.

To query the names and grades of students who enrolled in the "数据库" course, three tables are needed:

```sql
SELECT s.Sno, s.Sname, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
JOIN dbo.Course AS c ON sc.Cno = c.Cno
WHERE c.Cname = N'数据库';
```

Why three tables? Student has the name, SC has the grade, Course has the course name. Each table stores only the information it is responsible for.

`LEFT JOIN` keeps all rows of the left table. For example, to list teachers who teach no courses, use Teacher `LEFT JOIN` TC; for teachers with no courses, the right-side columns are NULL.

## 7. Subqueries: solve a small problem first, then use the answer

A subquery is a query placed inside another query.

### Find students who enrolled in no course

```sql
SELECT s.Sno, s.Sname
FROM dbo.Student AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.SC AS sc
    WHERE sc.Sno = s.Sno
);
```

The outer query looks at each student in turn; the inner query checks whether the enrollment table has a record for them; when there is no record, `NOT EXISTS` is true and the student is kept.

`EXISTS` only answers "are there any rows inside," returning true or false, without pulling out the rows inside.

### The NULL trap of NOT IN

`NOT IN` can also express "did not enroll":

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sno NOT IN (SELECT Sno FROM dbo.SC);
```

But if the subquery result may contain NULL, `NOT IN` cannot evaluate correctly and may return no rows at all. When the result column may be empty, `NOT EXISTS` is more reliable.

### Check whether a grade is above the average for that course

```sql
SELECT x.Sno, x.Cno, x.Grade
FROM dbo.SC AS x
WHERE x.Grade > (
    SELECT AVG(CAST(y.Grade AS DECIMAL(5,2)))
    FROM dbo.SC AS y
    WHERE y.Cno = x.Cno
);
```

The inner query uses `x.Cno` from the current row of the outer query, so for every enrollment record it computes the average for that course. This is called a **correlated subquery**.

### Find students who enrolled in all courses

In plain words: there is no course that this student did not enroll in.

```sql
SELECT s.Sname
FROM dbo.Student AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Course AS c
    WHERE NOT EXISTS (
        SELECT 1
        FROM dbo.SC AS sc
        WHERE sc.Sno = s.Sno
          AND sc.Cno = c.Cno
    )
);
```

The innermost query checks "did student s enroll in course c"; the middle one finds "courses they missed"; the outer one keeps only students with "no missed courses." This is the double-negation template for writing "all" in SQL.

### Subqueries can also go in FROM

When a subquery is placed after FROM, it first computes a temporary result table, which the outer query then continues to query. This temporary table needs a name:

```sql
SELECT T.Sdept, T.StudentCount
FROM (
    SELECT Sdept, COUNT(*) AS StudentCount
    FROM dbo.Student
    GROUP BY Sdept
) AS T
WHERE T.StudentCount > 30;
```

In plain words: first build a temporary table T of "how many students each department has," then pick departments with more than 30 students from T.

### Combine the results of two queries

To combine "student IDs that enrolled in C01" and "student IDs that enrolled in C02" into one list, use set operations. Both queries need to return the same number of columns, with comparable types in corresponding columns:

```sql
SELECT Sno FROM dbo.SC WHERE Cno = 'C01'
UNION
SELECT Sno FROM dbo.SC WHERE Cno = 'C02';
```

- `UNION`: combines and removes duplicates.
- `INTERSECT`: keeps only rows appearing on both sides.
- `EXCEPT`: keeps rows in the first result but not the second.

### Insert a query result into another table

```sql
INSERT INTO dbo.StudentBackup (Sno, Sname)
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = N'CS';
```

First query the students satisfying the condition, then insert the query result into the backup table. For this course's exam conventions, a subquery does not have its own `ORDER BY`; when the final result needs ordering, write the sort in the outermost query. SQL Server has a few syntax exceptions when paired with `TOP` or paging, but for this course answer by sorting in the outer query.

## 8. Inserting, modifying, and deleting data

```sql
-- add a student
INSERT INTO dbo.Student (Sno, Sname, Ssex, Sage, Sdept)
VALUES ('1003', N'小吴', N'女', 19, N'CS');

-- change Xiao Wu's age to 20
UPDATE dbo.Student
SET Sage = 20
WHERE Sno = '1003';

-- delete Xiao Wu's row
DELETE FROM dbo.Student
WHERE Sno = '1003';
```

Pay special attention: forgetting WHERE in `UPDATE` or `DELETE` may modify or delete all rows in the whole table.

To empty a table while keeping its structure, use `DELETE FROM dbo.Student;` or `TRUNCATE TABLE dbo.Student;`. DELETE can carry WHERE to delete only some rows; TRUNCATE empties the whole table, cannot take WHERE, and may be disallowed when there are foreign key references. Only `DROP TABLE` deletes the table structure. The reference answer for Mock Test 2 accepts DELETE FROM or TRUNCATE TABLE.

## 9. Views: saving a query rule

A view can be understood as a "virtual table." It usually does not store a separate copy of the query result; instead it stores the rule for how to query those columns and rows from the base tables.

Example: let users see only the student ID, name, and age of Computer Science students:

```sql
CREATE VIEW dbo.V_CS_Student AS
SELECT Sno, Sname, Sage
FROM dbo.Student
WHERE Sdept = N'CS'
WITH CHECK OPTION;
```

With `WITH CHECK OPTION`, after inserting or modifying data through this view, the row must still satisfy the view's condition. For example, if the view contains only CS students, you cannot insert a Math department student through this view.

Afterward you can query it like a table:

```sql
SELECT * FROM dbo.V_CS_Student;
```

Drop the view: `DROP VIEW dbo.V_CS_Student;`

Uses of views: simplify complex queries; let different users see the same data from different angles; show only rows and columns that are permitted; when the underlying table design changes, adjusting the view can reduce the impact on old programs; and views can express queries more clearly.

Views containing multi-table joins, grouping, or averages generally cannot be freely inserted/updated/deleted, because the database may not know which table and which row to write the change back to.

## 10. Indexes: helping queries scan less of the table

Without an index, the database may have to check from the first row onward, called a full table scan. An index is like the table of contents at the back of a book: first find the approximate location via the contents, then fetch the data. Indexes speed up queries but take space; when a table inserts or modifies data, the index also has to be maintained.

Indexes mentioned in this course: ordered index, secondary index, B+ tree, hash, bitmap, etc. For the exam, mainly remember "the purpose of creating an index is to speed up queries." T-SQL's creation form is `CREATE [UNIQUE] [CLUSTERED | NONCLUSTERED] INDEX ... ON table(column)`; SQL Server dropping an index must specify the table:

```sql
CREATE INDEX IX_Student_Sdept ON dbo.Student(Sdept);
DROP INDEX IX_Student_Sdept ON dbo.Student;
EXEC sys.sp_rename N'dbo.Student.IX_Student_Sdept', N'IX_Student_Department', N'INDEX';
```

SQL Server renames indexes using `sp_rename`; the textbook's `ALTER INDEX ... RENAME TO ...` is not T-SQL syntax.

## 11. The 8 query questions of the SQL unit test: answers side by side

These tables come from the unit test: Student(Sno,Sname,Ssex,Sage,Sdept), Course(Cno,Cname,Cpno,Ccredit), SC(Sno,Cno,Grade), Teacher(Tno,Tname,Title,Dept), TC(Tno,Cno).

### 1. Query CS department students older than 20, sorted by age descending

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = N'CS' AND Sage > 20
ORDER BY Sage DESC;
```

### 2. Number of students per department, keeping only departments with more than 30

```sql
SELECT Sdept, COUNT(*) AS StudentCount
FROM dbo.Student
GROUP BY Sdept
HAVING COUNT(*) > 30;
```

Here you first group by department, then use HAVING to filter groups with more than 30 students.

### 3. Query student ID, name, and grade for students who enrolled in the "数据库" course

```sql
SELECT s.Sno, s.Sname, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
JOIN dbo.Course AS c ON sc.Cno = c.Cno
WHERE c.Cname = N'数据库';
```

### 4. How many courses each teacher teaches, sorted by course count descending

```sql
SELECT t.Tname, COUNT(tc.Cno) AS CourseCount
FROM dbo.Teacher AS t
LEFT JOIN dbo.TC AS tc ON t.Tno = tc.Tno
GROUP BY t.Tno, t.Tname
ORDER BY CourseCount DESC;
```

LEFT JOIN is used so that teachers who teach no courses stay in the result; `COUNT(tc.Cno)` does not count the NULLs where the right side has no matching course, so the count shows 0.

### 5. Query other students in the same department as 2021001

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = (
    SELECT Sdept FROM dbo.Student WHERE Sno = '2021001'
)
AND Sno <> '2021001';
```

The subquery first finds this student's department; the outer query finds students in the same department; finally `<>` excludes the student themself.

### 6. Query enrollment records with a grade higher than the average for that course

```sql
SELECT x.Sno, x.Cno, x.Grade
FROM dbo.SC AS x
WHERE x.Grade > (
    SELECT AVG(CAST(y.Grade AS DECIMAL(5,2)))
    FROM dbo.SC AS y
    WHERE y.Cno = x.Cno
);
```

Here the inner query uses the current outer row's course ID `x.Cno`, so the average must be recomputed per record's course; this is called a correlated subquery.

### 7. Query the names of students who enrolled in all courses

```sql
SELECT s.Sname
FROM dbo.Student AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Course AS c
    WHERE NOT EXISTS (
        SELECT 1
        FROM dbo.SC AS sc
        WHERE sc.Sno = s.Sno AND sc.Cno = c.Cno
    )
);
```

Read it as: "There is no course that this student did not enroll in."

### 8. Query teachers who have taught every course that CS students enrolled in

```sql
SELECT t.Tname
FROM dbo.Teacher AS t
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.SC AS sc
    JOIN dbo.Student AS s ON s.Sno = sc.Sno
    WHERE s.Sdept = N'CS'
      AND NOT EXISTS (
          SELECT 1
          FROM dbo.TC AS tc
          WHERE tc.Tno = t.Tno AND tc.Cno = sc.Cno
      )
);
```

The inner layer finds "courses this teacher did not teach but that CS students enrolled in"; the outer layer excludes teachers for whom such a missed course exists.

### Other common SQL questions in mock papers

```sql
-- highest grade for each course
SELECT c.Cno, c.Cname, MAX(sc.Grade) AS MaxGrade
FROM dbo.Course AS c
LEFT JOIN dbo.SC AS sc ON c.Cno = sc.Cno
GROUP BY c.Cno, c.Cname;

-- enrollment count for each course; courses with no enrollment show 0
SELECT c.Cno, c.Cname, COUNT(sc.Sno) AS StudentCount
FROM dbo.Course AS c
LEFT JOIN dbo.SC AS sc ON c.Cno = sc.Cno
GROUP BY c.Cno, c.Cname;

-- students whose average grade is above 80
SELECT Sno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Sno
HAVING AVG(CAST(Grade AS DECIMAL(5,2))) > 80;
```

In SQL Server, each `CREATE VIEW` is executed as its own batch. They are listed separately below:

```sql
CREATE VIEW dbo.V_SC_PASS AS
SELECT Sno, Cno, Grade
FROM dbo.SC
WHERE Grade >= 60;
```

```sql
CREATE VIEW dbo.V_CS_AVG AS
SELECT s.Sno, s.Sname,
       AVG(CAST(sc.Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
WHERE s.Sdept = N'CS'
GROUP BY s.Sno, s.Sname;
```

```sql
CREATE VIEW dbo.V_CS_SC AS
SELECT s.Sno, s.Sname, sc.Cno, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
WHERE s.Sdept = N'CS';
```

## 12. Common answers from this chapter's question bank

| How the question is asked | Answer |
| --- | --- |
| Is creating a view DDL or DML | DDL, because CREATE creates an object |
| Students who enrolled in a certain course | Join Student to SC, then to Course, matching on Sno/Cno |
| Did not enroll in any course | `NOT EXISTS`, or `NOT IN` when safe |
| Enrolled in all courses | Double `NOT EXISTS` |
| Filter after grouping | HAVING |
| Sort results | ORDER BY, default ascending ASC |
| Count rows | COUNT(*) |
| COUNT(Grade) vs COUNT(*) | COUNT(Grade) does not count NULL; COUNT(*) counts all rows |
| Remove duplicates | DISTINCT |
| Test for null in SQL | IS NULL / IS NOT NULL |
| Delete rows / delete table structure | DELETE / DROP TABLE |
| Change table structure | ALTER TABLE |
| Grant / revoke permissions | GRANT / REVOKE |
| Does a view store query results | Course convention: stores only the definition, not the corresponding data |

## Where points are most easily lost in this chapter

1. `WHERE` filters rows; `HAVING` filters grouped results.
2. `DELETE` does not delete the table structure; only `DROP TABLE` deletes the structure.
3. `= NULL` is wrong; write `IS NULL`.
4. "Higher than the average" and "enrolled in all courses" are two different subquery questions.
5. For multi-table queries, check which table each field is in, then join the tables.
6. Write SQL Server code in T-SQL; some CASCADE/RESTRICT items in the question bank are standard SQL concepts and cannot be copied directly as SQL Server commands.
