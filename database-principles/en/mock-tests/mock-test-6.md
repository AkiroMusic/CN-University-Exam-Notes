# Database Principles and Applications · Mock Test 6

## I. Single Choice

1. A database management system is located ( )
   A. Between hardware and the operating system
   B. Between the operating system and users
   C. Between application programs and users
   D. Between the database and application programs

2. In the relational model, the primary key refers to ( )
   A. An attribute set that can uniquely identify tuples
   B. A candidate key chosen by the user
   C. A foreign key
   D. An index key

3. The SQL statement used to insert data is ( )
   A. INSERT
   B. UPDATE
   C. DELETE
   D. SELECT

4. If relation schema R∈2NF and no non-prime attribute is transitively dependent on the key, then R∈ ( )
   A. 1NF
   B. 2NF
   C. 3NF
   D. BCNF

5. Transaction consistency means ( )
   A. A transaction is either done entirely or not at all
   B. A transaction is permanently saved after commit
   C. Concurrent transactions do not interfere with each other
   D. The database is in a consistent state before and after the transaction

6. In an E-R diagram, an ellipse represents ( )
   A. Entity
   B. Attribute
   C. Relationship
   D. Primary key

7. In SQL, the clause used to restrict grouped results is ( )
   A. WHERE
   B. GROUP BY
   C. HAVING
   D. ORDER BY

8. If relation schema R is in BCNF, then R must be in ( )
   A. 1NF
   B. 2NF
   C. 3NF
   D. All of the above

9. In database integrity constraints, PRIMARY KEY implements ( )
   A. Entity integrity
   B. Referential integrity
   C. User-defined integrity
   D. Security

10. In database recovery, the operation that uses the log file to redo committed transactions is called ( )
   A. REDO
   B. UNDO
   C. CHECKPOINT
   D. COMMIT

## II. Fill in the Blanks

1. The three-level schema architecture of a database system includes the external schema, schema, and ________.
2. In the relational model, the range of values of an attribute is called ________.
3. In SQL, the statement used to grant privileges is ________.
4. If X->Y and Y⊆X, then X->Y is called a ________ functional dependency.
5. In a relation schema, if every attribute is indivisible, the relation satisfies ________.
6. In database design, an E-R diagram belongs to the ________ design phase.
7. In concurrency control, common methods to avoid deadlock include the ________ method and sequential locking.
8. In SQL, the keyword used to eliminate duplicate tuples is ________.
9. When converting an E-R diagram to relation schemas, a 1:1 relationship is usually merged into the entity at ________ end.
10. Database integrity includes entity integrity, referential integrity, and ________ integrity.

## III. True/False

1. A relation can have only one candidate key. ( )
2. In SQL, view data changes when the underlying base table data changes. ( )
3. If a relation schema satisfies 2NF, it must satisfy 3NF. ( )
4. Database security control mainly prevents unauthorized users from accessing the database, while integrity constraints mainly prevent legitimate users from entering incorrect data. ( )
5. Concurrent operations may cause lost updates, non-repeatable reads, and dirty reads. ( )

## IV. Comprehensive Questions

### 1. Relational Algebra

The student course-selection database has three relations:

- Student(Sno, Sname, Ssex, Sage, Sdept)
- Course(Cno, Cname, Credit, Cpno)
- SC(Sno, Cno, Grade)

Express the following queries in relational algebra:

(1) Query the student number and name of all students in the Computer Science department.
(2) Query the names of students who took the Database Principles course.
(3) Query the student numbers of students who took no courses.
(4) Query the student numbers of students who took all courses.

### 2. Create the SC Table

Create the SC table with student number Sno, course number Cno, and grade Grade; define the primary key as (Sno,Cno), foreign key Sno references Student, foreign key Cno references Course, and Grade ranges from 0 to 100.

### 3. Normal Form

Given relation schema SC(Sno, Cno, Grade). Determine which normal form SC is in and explain why.

### 4. Trigger

Create an AFTER INSERT trigger on the SC table: when a grade is inserted, if the grade is outside 0 to 100, roll back the transaction and output the message "invalid grade".

### 5. Stored Procedure

Create a stored procedure GetStudentAvgGrade that takes student number @Sno and outputs the student's average grade.

### 6. E-R Diagram

Draw the E-R diagram for the student course-selection database above, marking entities, attributes, relationship type, and relationship attributes.
