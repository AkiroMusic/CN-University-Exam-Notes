# Relational Database Standard Language SQL Unit Test

## I. Single Choice (2 points each, 20 points total)

1. SQL integrates data definition, data manipulation, and data control; among these, `CREATE VIEW` belongs to ( ).
   A. DML
   B. DDL
   C. DCL
   D. Embedded SQL

2. In SQL, the core difference between `DROP TABLE Student CASCADE` and `DROP TABLE Student RESTRICT` is ( ).
   A. `CASCADE` keeps the data when deleting the table, while `RESTRICT` deletes the data
   B. `CASCADE` allows deleting a table on which other objects depend and deletes dependent objects too; `RESTRICT` refuses deletion when there are dependencies
   C. `RESTRICT` can only delete empty tables, while `CASCADE` can delete any table
   D. There is no difference; both are safe to delete

3. Regarding the difference between the `WHERE` clause and the `HAVING` clause, which statement is correct ( ).
   A. `WHERE` acts on the grouped result; `HAVING` acts on tuples before grouping
   B. Aggregate functions can be used in `WHERE` but not in `HAVING`
   C. `WHERE` acts on tuples before grouping; `HAVING` acts on the grouped result
   D. They can be used interchangeably with no essential difference

4. To query the student numbers of students who took course `C01` and whose grade is higher than the course average, the most appropriate SQL structure is ( ).
   A. Use only `GROUP BY` and `HAVING`
   B. Use an uncorrelated subquery that computes the average grade of `C01` in the subquery
   C. Use `ORDER BY` to sort by grade and take the first half
   D. Use `UNION` to merge two query results

5. In SQL, the return value of an `EXISTS` subquery is ( ).
   A. All tuples of the subquery result set
   B. The first row of the subquery result set
   C. Logical true or logical false
   D. The number of tuples in the subquery result set

6. Suppose `Grade` in `SC(Sno, Cno, Grade)` allows NULL. The result of `SELECT COUNT(*), COUNT(Grade) FROM SC;` is ( ).
   A. The two are always equal
   B. `COUNT(*)` may be greater than `COUNT(Grade)`
   C. `COUNT(*)` is always less than `COUNT(Grade)`
   D. Both ignore NULL values, so the results are equal

7. Regarding view updatability, which statement is correct ( ).
   A. All views can execute `INSERT`, `UPDATE`, `DELETE`
   B. A view derived from a multi-table join and containing aggregate functions is usually not updatable
   C. View updates are completely unrelated to base table updates
   D. `WITH CHECK OPTION` forbids any query on the view

8. In SQL, the effect of `GRANT SELECT ON Student TO U1 WITH GRANT OPTION` is ( ).
   A. Grant all privileges on the `Student` table to `U1`
   B. Allow `U1` to further grant the `SELECT` privilege to other users
   C. Grant the `SELECT` privilege on the `Student` table to all users
   D. Make `U1`'s privilege non-revocable

9. In embedded SQL, the mechanism used to transfer single-record data between the host language and SQL is ( ).
   A. Cursor
   B. Host variable
   C. SQLCA
   D. View

10. To query the names of students who took no courses, the most accurate expression is ( ).
    A. `SELECT Sname FROM Student WHERE Sno NOT IN (SELECT Sno FROM SC);`
    B. `SELECT Sname FROM Student WHERE Sno IN (SELECT Sno FROM SC WHERE Cno IS NULL);`
    C. `SELECT Sname FROM Student, SC WHERE Student.Sno = SC.Sno AND Grade IS NULL;`
    D. `SELECT Sname FROM Student WHERE NOT EXISTS (SELECT * FROM SC WHERE Sno = Student.Sno AND Cno = NULL);`

## II. Fill in the Blanks (1 point per blank, 15 points total)

1. In SQL, the string matching operator is `LIKE`; the wildcard `________` matches any single character, and `________` matches zero or more characters.
2. In a `SELECT` statement, the keyword `________` is used to remove duplicate tuples from the query result.
3. Among the aggregate functions `COUNT`, `SUM`, `AVG`, `MAX`, `MIN`, `________` is used to count all tuples while ignoring NULL values.
4. In SQL, the clause used to sort query results is `________`, and the default sort order is `________`.
5. In a join condition, `INNER JOIN` outputs only tuples satisfying the join condition; `LEFT OUTER JOIN` also outputs unmatched tuples from the ________ table (filling the other side with `NULL`).
6. In SQL, the statement to create an index is `________`, and the statement to drop an index is `________`.
7. In an `ALTER TABLE` statement, the `________` clause adds a column, and the `________` clause drops a column.
8. The purpose of `WITH CHECK OPTION` in a view definition is to ensure that tuples resulting from `INSERT`, `UPDATE`, or `DELETE` on the view ________.
9. In embedded SQL, `________` is a data buffer set up by the system for the user to store the execution results of SQL statements for the host language to process row by row.
10. A correlated subquery is characterized by: the execution of the subquery depends on the current tuple value of the ________.

## III. Short Answer (5 points each, 15 points total)

1. Briefly describe the execution order and respective roles of the `WHERE`, `GROUP BY`, and `HAVING` clauses in SQL.
2. Briefly describe the difference between a base table and a view, and explain two main roles of views in database applications.
3. Explain the semantic difference between `IN` subqueries and `EXISTS` subqueries. For which types of queries is `NOT EXISTS` usually safer than `NOT IN`? Briefly explain why.

## IV. SQL Query Design (50 points total)

Background: the following relation schemas are given (primary keys marked; foreign key relationships implied):

- `Student(Sno, Sname, Ssex, Sage, Sdept)`, primary key `Sno`
- `Course(Cno, Cname, Cpno, Ccredit)`, primary key `Cno`, `Cpno` is the prerequisite course number
- `SC(Sno, Cno, Grade)`, primary key `(Sno, Cno)`, `Sno` references `Student`, `Cno` references `Course`
- `Teacher(Tno, Tname, Title, Dept)`, primary key `Tno`
- `TC(Tno, Cno)`, primary key `(Tno, Cno)`, indicating a teacher teaches a course

The questions increase in difficulty; please write the corresponding SQL statements.

### Question 1 (5 points)

Query the student number and name of students in the Computer Science department (`Sdept = 'CS'`) older than 20, ordered by age descending.

### Question 2 (5 points)

Query the number of students in each department, output the department name and count, and show only departments with more than 30 students.

### Question 3 (6 points)

Query the student number, name, and grade of students who took the "Database" course (`Cname = 'Database'`).

### Question 4 (6 points)

Query the number of courses taught by each teacher, output teacher name and course count, ordered by course count descending.

### Question 5 (6 points)

Query the student number and name of all students in the same department as the student with student number `2021001` (excluding that student).

### Question 6 (7 points)

Query the student number, course number, and grade of students whose grade is higher than the average grade of their course.

### Question 7 (7 points)

Query the names of students who took all courses.

Hint: use the `NOT EXISTS` double negation to implement "there is no course that this student has not taken".

### Question 8 (8 points)

Query the names of teachers who teach at least all courses taken by students in the Computer Science department (`Sdept = 'CS'`).

Note: that is, for every course taken by a Computer Science student, the teacher teaches that course. Use a `NOT EXISTS` structure.
