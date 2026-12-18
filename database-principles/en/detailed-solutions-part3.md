# Database Principles and Applications — Detailed Solutions (Part 3: SQL Unit Test)

## I. Single Choice

*Each question is worth 2 points.*

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Answer** | B | B | C | B | C | B | B | B | B | A |

### Question 1: CREATE VIEW belongs to -> B. DDL

SQL's three major functions are classified by their object of operation:

| Category | Full Name | Typical Statements |
| :--- | :--- | :--- |
| DDL | Data Definition Language | CREATE / ALTER / DROP |
| DML | Data Manipulation Language | SELECT / INSERT / UPDATE / DELETE |
| DCL | Data Control Language | GRANT / REVOKE |

A view is a database object; creating a view means defining an object, so it belongs to DDL. The easiest mistake on this question is treating CREATE VIEW as a query (because the view definition contains SELECT), but the action performed by the statement itself is definition.

> **Knowledge point:** Chapter 3 - Functional Classification of SQL
>
> **Tip:** To classify DDL/DML, look at the verb, not the content: CREATE/ALTER/DROP are always DDL, no matter what is being created.

### Question 2: Difference between DROP TABLE Student CASCADE and RESTRICT -> B

RESTRICT (restricted drop): the table can be dropped only when no other object depends on it; if there are dependencies, an error is raised and the drop is refused. CASCADE (cascading drop): all objects that depend on the table are dropped together with the table.

A reverses the semantics, C fabricates the claim that "RESTRICT can only drop empty tables", and D says there is no difference.

### Question 3: Difference between WHERE and HAVING -> C

Execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.

- WHERE filters tuples before grouping and cannot use aggregate functions.
- HAVING filters groups after grouping and can use aggregate functions.

A swaps the two, B reverses the restriction on aggregate functions, and D says they are interchangeable.

> **Tip:** One-sentence mnemonic: WHERE handles rows, HAVING handles groups. Any aggregate condition such as COUNT(*) > 3 or AVG(Grade) > 80 can only go in HAVING.

### Question 4: Query "students who selected C01 and whose grade is higher than the average grade of that course" -> B

This is a typical uncorrelated subquery: the subquery "SELECT AVG(Grade) FROM SC WHERE Cno = 'C01'" is computed only once, independent of the outer query, and the outer query compares against its result.

```sql
SELECT Sno
FROM SC
WHERE Cno = 'C01'
  AND Grade > (SELECT AVG(Grade) FROM SC WHERE Cno = 'C01');
```

Why the other options do not work:

- A: GROUP BY + HAVING can only filter groups and cannot both compare rows and aggregate by group at the same level.
- C: sorting and taking the first half is semantically completely wrong; grade distributions are not symmetric.
- D: UNION is a set union and has nothing to do with "higher than average".

### Question 5: Return value of an EXISTS subquery -> C. Logical true or logical false

EXISTS only cares whether the subquery returns at least one row. It returns TRUE or FALSE, not concrete data. Therefore, writing SELECT * or SELECT 1 in an EXISTS subquery is completely equivalent.

This explains why the efficiency of EXISTS is usually unaffected by the SELECT list: the optimizer never fetches those columns at all.

### Question 6: COUNT(*) and COUNT(Grade) -> B

- COUNT(*) counts rows, including rows in which all columns are NULL.
- COUNT(column name) counts the number of non-NULL values in that column.

Grade allows NULL, so as long as one row has a NULL Grade, COUNT(*) is greater than COUNT(Grade). The two are equal only when every value in the Grade column is non-null, so A's word "definitely" is wrong.

> **Knowledge point:** Chapter 3 - Aggregate Functions and NULL
>
> **Tip:** All aggregate functions (except COUNT(*)) ignore NULL. This is one of the most frequent traps in SQL: the denominator of AVG(Grade) is the number of non-null grades, not the total number of students.

### Question 7: Updatability of views -> B

Conditions for a view to be updatable (textbook standard):

- Derived from a single table (or from multiple tables but updating only one of them).
- Does not contain aggregate functions, GROUP BY, or DISTINCT.
- Does not contain subqueries (some implementations allow them).

A view derived from a multi-table join and containing aggregate functions is generally not updatable, because a change to one row cannot be uniquely mapped back to the base tables.

D describes WITH CHECK OPTION as "prohibiting queries"; in fact it means "prohibiting inserting or modifying data through the view so that the data no longer satisfies the view definition condition".

### Question 8: GRANT ... WITH GRANT OPTION -> B

The meaning of WITH GRANT OPTION is that the authorized user can pass this privilege on to others. A is wrong about "all privileges" (only SELECT was granted), C is wrong about "all users" (only U1 was granted), and D is wrong about "cannot be revoked" (the privilege can be revoked with CASCADE).

When revoking, REVOKE ... CASCADE also revokes privileges that were passed on.

### Question 9: Passing a single record between the host language and SQL -> B. Host variable

The two interfaces of embedded SQL:

- Host variable: passes the data of a single record (EXEC SQL SELECT ... INTO :hostvar).
- Cursor: handles a result set of multiple records, FETCH row by row.

SQLCA is the communication area (it stores status information such as SQLCODE), not a data-passing mechanism.

### Question 10: Query "names of students who did not select any course" -> A

A uses NOT IN to take the complement; the semantics are correct. SC.Sno is part of the primary key and is therefore non-null, so there is no NULL trap here and NOT IN is safe.

Problems with the other options:

- B: Cno IS NULL finds "the course number is null in an enrollment record", not "did not select any course".
- C: Grade IS NULL finds "selected a course but has no grade".
- D: Cno = NULL is never true (it should be IS NULL), and this form would also need to be rewritten as a correlated subquery to be correct.

> **Tip:** This question is the model for "when NOT IN is safe". The criterion: could the column output by the subquery be NULL? Primary key / non-null column -> safe; other columns -> use NOT EXISTS instead.

## II. Fill in the Blanks

*One point per blank.*

1. In LIKE, the wildcard `_` represents any single character, and `%` represents zero or more characters.

   `LIKE 'Zhang%'` matches every name starting with "Zhang"; `LIKE 'Zhang_'` matches names starting with "Zhang" followed by exactly one more character (that is, two-character names).

   > **Tip:** The underscore matches one character and the percent sign matches a string of characters. The "stroke count" of the two symbols corresponds neatly to the match length, which makes them easy to remember.

2. Use `DISTINCT` to remove duplicate tuples.

3. Use `COUNT(*)` to count the total number of tuples.

   The question says "ignore null values but count the total number of tuples": COUNT(*) does not ignore null values; it counts rows directly. It is the only aggregate function that does not inspect column values.

4. The sorting clause is `ORDER BY`, and the default sort order is ascending (`ASC`).

5. LEFT OUTER JOIN also outputs unmatched tuples from the **left table**.

   A left outer join preserves all rows of the left table and fills the columns of the right table with NULL when there is no match.

6. Create an index with `CREATE INDEX`; drop an index with `DROP INDEX`.

7. Adding a column uses the `ADD` clause; dropping a column uses the `DROP COLUMN` clause.

8. WITH CHECK OPTION guarantees that the tuples after the operation **satisfy the condition in the view definition** (they remain within the visible range of the view).

   Example: if the view is defined with WHERE Sdept = 'CS', then after adding WITH CHECK OPTION, inserting a record with Sdept = 'MA' through the view will be rejected.

9. A **cursor** is a data buffer set up by the system for the user.

   A cursor holds the query result set and works with FETCH to retrieve data row by row for processing by the host language.

10. The execution of the subquery depends on **the current tuple value of the outer query (parent query)**.

    This is the definition of a correlated subquery. Execution: for each row fetched by the outer query, the subquery is re-executed with that row's values.

## III. Short Answer

### 1. Execution order and roles of WHERE, GROUP BY, and HAVING

Execution order: FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY.

- WHERE: filters tuples row by row before grouping; operates on rows; cannot use aggregate functions.
- GROUP BY: groups the filtered tuples by the values of the specified columns; each group forms a "group".
- HAVING: filters groups after grouping; operates on groups; can use aggregate functions.

The relationship among the three can be summarized in one sentence: WHERE decides "which rows participate in grouping", GROUP BY decides "how to group", and HAVING decides "which groups remain".

### 2. Differences between base tables and views, and two roles of views

Differences:

| Aspect | Base Table | View |
| :--- | :--- | :--- |
| Data storage | Actually stores data | Stores only the definition, not the data |
| Data source | Itself | Derived from one or more base tables |
| Physical structure | Yes | No (virtual table) |
| Updates | Direct updates | Limited; multi-table/aggregate views are not updatable |

Two main roles:

1. Simplify queries: encapsulate complex multi-table joins and aggregate conditions in a view, so users only write a simple SELECT * FROM view.
2. Improve security: grant users only permissions on the view, so they cannot see unauthorized rows and columns in base tables. For example, if only the three columns (Sno, Sname, Sage) are exposed, users cannot query contact information.
3. (Supplementary) Provide logical independence: when the base table structure changes, only the view definition needs to be adjusted, and upper-layer applications do not need to change.

### 3. Semantic difference between IN subqueries and EXISTS subqueries

IN subquery: computes the complete result set of the subquery first, then tests whether the outer value belongs to this set. It has "value matching" semantics.

EXISTS subquery: does not care what values the subquery returns; it only cares whether the result set is non-empty. It has "existence" semantics and is usually written as a correlated subquery.

The scenario in which NOT EXISTS is safer than NOT IN: when the result column of the subquery may be NULL.

Reason: the equivalent expansion of NOT IN is x <> v1 AND x <> v2 AND .... If any vi is NULL, the result of x <> NULL is UNKNOWN, the entire AND chain becomes UNKNOWN, the outer condition is not satisfied, and the query returns an empty result.

NOT EXISTS only tests whether the subquery returns rows; NULL does not affect its truth value, so it is always correct.

```sql
-- Has NULL risk
SELECT Sname FROM Student WHERE Sno NOT IN (SELECT Sno FROM SC);

-- Always safe
SELECT Sname FROM Student s
WHERE NOT EXISTS (SELECT 1 FROM SC WHERE SC.Sno = s.Sno);
```

## IV. SQL Query Design

Background tables:

- Student(Sno, Sname, Ssex, Sage, Sdept)
- Course(Cno, Cname, Cpno, Ccredit)
- SC(Sno, Cno, Grade)
- Teacher(Tno, Tname, Title, Dept)
- TC(Tno, Cno)

### Question 1: Students in the CS department older than 20, ordered by age in descending order

```sql
SELECT Sno, Sname
FROM Student
WHERE Sdept = 'CS' AND Sage > 20
ORDER BY Sage DESC;
```

Key point: combine multiple WHERE conditions with AND, and place ORDER BY last.

### Question 2: Number of students in each department, showing only departments with more than 30 students

```sql
SELECT Sdept, COUNT(*) AS Cnt
FROM Student
GROUP BY Sdept
HAVING COUNT(*) > 30;
```

Key point: grouping conditions must go in HAVING, not in WHERE.

### Question 3: Student number, name, and grade of students who selected the "Database" course

```sql
SELECT Student.Sno, Sname, Grade
FROM Student
JOIN SC ON Student.Sno = SC.Sno
JOIN Course ON SC.Cno = Course.Cno
WHERE Cname = 'Database';
```

Key point: three-table join. The course name is in Course, the grade is in SC, and the name is in Student; the tables must be chained together.

### Question 4: Number of courses taught by each teacher, in descending order of course count

```sql
SELECT Tname, COUNT(TC.Cno) AS CourseCount
FROM Teacher
LEFT JOIN TC ON Teacher.Tno = TC.Tno
GROUP BY Teacher.Tno, Tname
ORDER BY CourseCount DESC;
```

Key points:

- LEFT JOIN ensures that teachers who teach no courses also appear (course count 0).
- Including Teacher.Tno in GROUP BY is more rigorous, preventing teachers with the same name from being merged.
- ORDER BY uses the alias.

### Question 5: Other students in the same department as 2021001

```sql
SELECT Sno, Sname
FROM Student
WHERE Sdept = (SELECT Sdept FROM Student WHERE Sno = '2021001')
  AND Sno <> '2021001';
```

Key points:

- The subquery returns a single value (that student's department), so use `=` rather than `IN`.
- The student themselves must be excluded; otherwise 2021001 would also appear in the result.

> **Tip:** For questions such as "same department", "same class", or "same major", the standard pattern is "a scalar subquery to get the attribute value + exclude the student themselves". Forgetting `AND Sno <> '...'` is the most common source of lost points.

### Question 6: Students whose grade is higher than the average grade of the course

```sql
SELECT x.Sno, x.Cno, x.Grade
FROM SC x
WHERE x.Grade > (
    SELECT AVG(y.Grade)
    FROM SC y
    WHERE y.Cno = x.Cno
);
```

Key point: correlated subquery. The subquery references x.Cno from the outer query, so for each row fetched by the outer query, the subquery must recompute "the average grade of this course".

Compare with the uncorrelated subquery in Question 4 of the single-choice unit test: there the course is fixed at C01 and the average is computed only once; here the course changes from row to row, so the subquery must be correlated.

> **Knowledge point:** Chapter 3 - Correlated Subqueries
>
> **Tip:** Distinguish correlated from uncorrelated: does the subquery reference a column of the outer query? If yes, it is a correlated subquery and executes once per outer row; if no, it is computed once.

### Question 7: Names of students who selected all courses

```sql
SELECT Sname
FROM Student s
WHERE NOT EXISTS (
    SELECT *
    FROM Course c
    WHERE NOT EXISTS (
        SELECT *
        FROM SC sc
        WHERE sc.Sno = s.Sno AND sc.Cno = c.Cno
    )
);
```

This is a double negation: find students for whom "there does not exist any course that the student did not select".

Layer-by-layer translation:

| Layer | Meaning |
| :--- | :--- |
| Inner NOT EXISTS | Student s did not select course c |
| Middle NOT EXISTS | No such course c exists (that is, s selected all courses) |
| Outer | Retrieve the name of each student s satisfying the condition |

Corresponds to the relational-algebra division $\pi_{Sno,Cno}(SC) \div \pi_{Cno}(Course)$.

> **Tip:** There are three approaches for "all" queries: (1) relational-algebra division (written derivation), (2) NOT EXISTS double negation (standard SQL), (3) grouped count where COUNT(*) = total number of courses (good readability). In the exam, writing (3) is the easiest to verify; writing (2) matches the textbook standard answer.

The complete statement for approach (3):

```sql
-- Grouped count: number of courses this student selected = total number of courses
SELECT Sname
FROM Student s
WHERE (SELECT COUNT(DISTINCT Cno) FROM SC WHERE Sno = s.Sno)
    = (SELECT COUNT(*) FROM Course);
```

### Question 8: Names of teachers who teach at least all courses selected by CS students

```sql
SELECT Tname
FROM Teacher t
WHERE NOT EXISTS (
    SELECT *
    FROM SC sc
    JOIN Student st ON sc.Sno = st.Sno
    WHERE st.Sdept = 'CS'
      AND NOT EXISTS (
          SELECT *
          FROM TC tc
          WHERE tc.Tno = t.Tno AND tc.Cno = sc.Cno
      )
);
```

Again a double negation, except that "all courses" is replaced by "the set of courses selected by CS students":

- Inner: teacher t does not teach course c.
- Middle: there is no course that a CS student selected and that t does not teach.
- Outer: such teachers are the answer.

Note that the middle layer must restrict st.Sdept = 'CS'; otherwise it treats "all courses" as the universal set and the condition becomes stricter.

> **Tip:** Question 8 is a variant of Question 7; the only difference is the definition of the "universal set". The question says "all courses selected by CS students", so the universal set becomes $\pi_{Cno}(\sigma_{Sdept='CS'}(Student \bowtie SC))$, not $\pi_{Cno}(Course)$. When writing a double negation, first delimit the "universal set" precisely with a subquery, then apply the NOT EXISTS template.
>
> **Knowledge point:** Chapter 3 - Nested Queries and Universal Quantifiers
