# Database Principles and Applications · Mock Test 1

## I. Single Choice

1. The core of a database system is ( )
   A. Database
   B. Database management system
   C. Database administrator
   D. Data model

2. In the relational model, a candidate key refers to ( )
   A. An attribute set that can uniquely identify a tuple
   B. The primary key chosen by the user
   C. A foreign key
   D. An index key

3. The SQL statement used to delete a table structure is ( )
   A. DELETE
   B. DROP
   C. TRUNCATE
   D. ALTER

4. In the relation schema R(A,B,C), if A->B and B->C, then A->C holds; this is ( )
   A. Reflexivity
   B. Augmentation
   C. Transitivity
   D. Decomposition

5. Transaction isolation means ( )
   A. A transaction is either done entirely or not at all
   B. A transaction is permanently saved after commit
   C. Concurrent transactions do not interfere with each other
   D. The database is consistent before and after the transaction

6. In an E-R diagram, a diamond represents ( )
   A. Entity
   B. Attribute
   C. Relationship
   D. Primary key

7. Which of the following is NOT a main purpose of views ( )
   A. Simplify queries
   B. Improve security
   C. Increase data redundancy
   D. Provide logical independence

8. If relation schema R is in 3NF, then R must be in ( )
   A. 1NF
   B. BCNF
   C. 4NF
   D. 5NF

9. In SQL, grouping queries should use ( )
   A. ORDER BY
   B. GROUP BY
   C. HAVING
   D. WHERE

10. In database recovery, the operation that uses the log file to undo uncommitted transactions is called ( )
   A. REDO
   B. UNDO
   C. CHECKPOINT
   D. ROLLBACK

## II. Fill in the Blanks

1. Data management technology went through three stages: manual management, file systems, and ________.
2. In the relational model, the range of values of an attribute is called ________.
3. In SQL, the statement used to grant privileges is ________.
4. If X->Y and Y⊆X, then X->Y is called a ________ functional dependency.
5. In a relation schema, if every attribute is indivisible, the relation is said to satisfy ________.
6. In the three-level schema architecture, the one that describes the global logical structure is ________.
7. In concurrency control, common methods to avoid deadlock include the ________ method and the sequential locking method.
8. In SQL, the keyword used to eliminate duplicate tuples is ________.
9. When converting an E-R diagram to relation schemas, a 1:1 relationship is usually merged into the entity at ________ end.
10. Database integrity includes entity integrity, referential integrity, and ________ integrity.

## III. True/False

1. A relation can have only one candidate key. ( )
2. In SQL, view data changes when the underlying base table data changes. ( )
3. If a relation schema satisfies 2NF, it must satisfy 3NF. ( )
4. Database security control mainly prevents illegal user access, while integrity constraints mainly prevent legitimate users from entering incorrect data. ( )
5. Concurrent operations may cause lost updates, non-repeatable reads, and dirty reads. ( )

## IV. Comprehensive Questions

### (1) Relational Algebra and Normal Forms

Given relations R and S:

R:

| A | B | C |
|---|---|---|
| 1 | 2 | 3 |
| 4 | 5 | 6 |
| 7 | 8 | 9 |

S:

| B | C | D |
|---|---|---|
| 2 | 3 | x |
| 5 | 6 | y |
| 8 | 9 | z |

(1) Write the projection of R onto attributes B and C.
(2) Write the tuples in R with B>=5.
(3) Write the natural join result of R and S.
(4) Let the functional dependency set of R be {A->B, B->C}. Determine which normal form R belongs to and explain why.

### (2) SQL Programming

Given tables:

- Student(Sno, Sname, Ssex, Sage, Sdept)
- Course(Cno, Cname, Credit, Cpno)
- Teacher(Tno, Tname, Title, Tdept)
- SC(Sno, Cno, Grade)

1. Create the Course table with primary key Cno, Cname NOT NULL, and Credit default 2.
2. Query the student number, name, and age of students aged between 18 and 22.
3. Query the student number and name of students who have not taken any course.
4. Query the average grade of each course, output the course number and average grade, ordered by average grade descending.
5. Query the student number and number of courses taken for students who took more than 3 courses.
6. Create a view V_CS_AVG containing the student number, name, and average grade of Computer Science students, and explain the role of views.

### (3) Database Design

A bookstore system: Book (BookNo, Title, Author, Publisher, Price); Reader (ReaderNo, Name, Sex, Phone); Sale (a reader buys a book, recording purchase date and quantity). One reader can buy multiple books, and one book can be bought by multiple readers.

(1) Draw the E-R diagram, marking entities, attributes, relationship type, and relationship attributes.
(2) Convert it to relation schemas, indicating primary keys and foreign keys.
