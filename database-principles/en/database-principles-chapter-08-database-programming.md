# Chapter 8: Database Programming

> This chapter is about "how a program sends SQL to the database" and how to store frequently used SQL for reuse. Common exam points are host variables, cursors, stored procedures, and functions.

## 1. Two ways to use SQL

- **Interactive SQL**: a person types SQL directly in a database tool and immediately sees the result.
- **Embedded SQL**: a programmer writes SQL inside a C, C++, or other program so the program can query the database automatically.

Programming languages and SQL are not the same language. A program may retrieve many rows at once, but programs often need to process them row by row, so some "messaging tools" are needed.

## 2. What do host variables, SQLCA, and cursors each do?

| Name | In plain terms | Exam trigger |
| --- | --- | --- |
| Host variable | Passes a specific value or one record between the program and SQL | Passing single-record data |
| SQLCA (SQL Communication Area) | A receipt the program gets after SQL executes, saying whether it succeeded or failed | Storing execution status and error codes |
| Cursor | Lets the program read a batch of query results one row at a time in order | Multiple records, row-by-row processing |

You can think of a cursor as a bookmark: the database has many result rows, and the program uses the bookmark to remember which row it has read so it can continue with the next one.

Conceptual cursor steps: define the result to query → open the query → fetch one row → process it → fetch the next row → close when finished.

## 3. What is procedural SQL?

Ordinary SQL mainly describes "what result is wanted." Procedural SQL can also write variables, conditional branches, loops, and error handling, executing step by step like a small program. It consists of program blocks one after another; a block with a name that can be called repeatedly is called a named block (such as a stored procedure), while one written temporarily to execute is called an anonymous block.

## 4. Stored procedures: store a workflow in the database

A stored procedure is a SQL workflow saved in the database server in advance. Later, a program or user can call it by name without rewriting it every time.

Real-life example: the school needs to calculate a student's average grade every day. You can store "find grades by student number and compute the average" as a procedure, then only pass the student number later.

Frequently tested advantages of stored procedures:

1. After compilation it is saved on the server, so repeated calls execute relatively efficiently.
2. The client and server do not need to repeatedly pass many SQL statements, so communication volume is lower.
3. Part of the business rules can be centralized on the database side.

### Input a student number, return the average grade (T-SQL)

```sql
CREATE PROCEDURE dbo.GetStudentAvgGrade
    @Sno CHAR(8),
    @AvgGrade DECIMAL(5,2) OUTPUT
AS
BEGIN
    SELECT @AvgGrade = AVG(CAST(Grade AS DECIMAL(5,2)))
    FROM dbo.SC
    WHERE Sno = @Sno;
END;
```

Line-by-line explanation:

- `@Sno` is an input variable; give it a student number when calling.
- `@AvgGrade` is the result variable.
- `OUTPUT` means the computed value should be brought back to the caller.
- `SELECT @AvgGrade = AVG(Grade)` puts the average grade into the result variable.

Calling example:

```sql
DECLARE @a DECIMAL(5,2);
EXEC dbo.GetStudentAvgGrade
     @Sno = '1001',
     @AvgGrade = @a OUTPUT;
SELECT @a AS AvgGrade;
```

If the question only asks to "input a student number and query the average grade," the procedure can also directly `SELECT AVG(Grade)` to return a result set; only when the question explicitly says "output parameter" is an OUTPUT parameter needed.

### Input a reader number and query the number of unreturned books

```sql
CREATE PROCEDURE dbo.GetUnreturnedBookCount
    @ReaderNo CHAR(10)
AS
BEGIN
    SELECT COUNT(*) AS UnreturnedCount
    FROM dbo.Borrow
    WHERE Rno = @ReaderNo
      AND ReturnDate IS NULL;
END;
```

In the problem, "unreturned" is represented by ReturnDate being empty, so write `IS NULL`, not `= NULL`.

In SQL Server, calling a stored procedure uses `EXEC`, not `CALL`. Deleting a stored procedure uses `DROP PROCEDURE dbo.<procedure name>;`.

## 5. Functions: must compute and hand back one value

Both functions and stored procedures can contain SQL. The difference is: a function must state what type its return value is, and must use `RETURN` to hand the value back.

```sql
CREATE FUNCTION dbo.GetAvgByCno (@Cno CHAR(4))
RETURNS DECIMAL(5,2)
AS
BEGIN
    DECLARE @avg DECIMAL(5,2);
    SELECT @avg = AVG(CAST(Grade AS DECIMAL(5,2)))
    FROM dbo.SC
    WHERE Cno = @Cno;
    RETURN @avg;
END;
```

| Comparison | Stored procedure | Function |
| --- | --- | --- |
| Must it return a value | Not required; can use OUTPUT or return a query result | Must have RETURNS and RETURN |
| How to call it | `EXEC procedure_name ...` | Can be used inside a query like an expression |
| Common exam question | Input a student number and query the average grade | Define a function and specify the return type |

## 6. Common answers to this chapter's question bank

| How the question is asked | Answer |
| --- | --- |
| Two ways to use SQL | Interactive, embedded |
| How embedded SQL is handled | Precompilation |
| Three tools for SQL-program communication | SQLCA, host variables, cursors |
| Passing a single record | Host variable |
| Processing multiple results row by row | Cursor |
| Storing execution status and error codes | SQLCA |
| Interface standard for different applications to access different databases (question bank) | ODBC (Open Database Connectivity) |
| How to call a stored procedure | EXEC |
| Difference between stored procedures and functions | A function must specify a return type and return a value |
| Advantages of stored procedures | Relatively efficient, reduces communication, convenient for centralized implementation of business rules |

ODBC (Open Database Connectivity) is a general connection standard. Applications connect to different types of databases through corresponding drivers, so mock test 3 marks "ODBC can access different types of databases" as true.

## Places where this chapter is easy to get wrong

1. Host variables handle a single record; cursors handle multiple rows in a batch of results.
2. SQLCA is an execution receipt, not a data table.
3. Calling a stored procedure uses `EXEC`.
4. A function must write `RETURNS type` and `RETURN value`.
5. Output parameters must write `OUTPUT` both in the definition and in the call.
