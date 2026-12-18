# Database Principles and Applications · Mock Test 2

## I. Single Choice

1. The three elements of a data model are ( )
   A. Data structure, data operation, integrity constraints
   B. Data, database, database management system
   C. Conceptual model, logical model, physical model
   D. External schema, schema, internal schema

2. In the three-level schema architecture of a database system, the one that describes the logical structure of all data is ( ).
   A. External schema
   B. Schema
   C. Internal schema
   D. Storage schema

3. Physical data independence of a database means ( ).
   A. When the external schema changes, the schema can remain unchanged
   B. When the schema changes, the external schema can remain unchanged
   C. When the internal schema changes, the schema can remain unchanged
   D. When the schema changes, the internal schema can remain unchanged

4. In relational algebra, the operation that selects tuples satisfying a given condition from a relation is called ( ).
   A. Projection
   B. Division
   C. Join
   D. Selection

5. In a relational database, the rule of entity integrity is implemented by ( ).
   A. Foreign key
   B. Primary key
   C. Index
   D. View

6. If relation R is in 3NF, then R ( ).
   A. Must be in BCNF
   B. Must not be in BCNF
   C. Must be in 2NF
   D. Must be in 4NF

7. In SQL, the statement used to grant privileges to users is ( ).
   A. GRANT
   B. REVOKE
   C. COMMIT
   D. CREATE

8. In database design, converting an E-R diagram to relation schemas belongs to the ( ) phase.
   A. Requirements analysis
   B. Conceptual structure design
   C. Logical structure design
   D. Physical structure design

9. Among the ACID properties of a transaction, "either all executed or none executed" reflects ( ).
   A. Atomicity
   B. Consistency
   C. Isolation
   D. Durability

10. In concurrency control, if transaction T1 has placed a shared lock (S lock) on a data object, then other transactions on the same data object ( ).
   A. Can place an S lock or an X lock
   B. Can place only an X lock
   C. Cannot place any lock
   D. Can place only an S lock

## II. Fill in the Blanks

1. The main functions of a database management system (DBMS) include data definition, data manipulation, ________, and database creation and maintenance.
2. One basic property of a relation in the relational model is that a relation does not allow ________ tuples.
3. In SQL, the statement used to delete all data in a table but keep the table structure is ________.
4. In relational algebra, the projection operation selects the ________ of a relation.
5. If every non-prime attribute of relation schema R is fully functionally dependent on the key, then R is at least in ________ normal form.
6. In database design, the common tool for conceptual structure design is the ________ diagram.
7. In database security control, discretionary access control is mainly implemented through the ________ statement.
8. A trigger is a special kind of ________ that executes automatically when a specific event occurs.
9. In database recovery, when using the log file to recover, committed transactions undergo ________, and uncommitted transactions undergo undo.
10. To prevent one transaction's execution from affecting other transactions, ________ should be adopted.

## III. True/False

1. A relation can have multiple candidate keys, but only one primary key. ( )
2. In SQL, a view is a virtual table; its data is not actually stored in the database. ( )
3. If a relation schema has partial functional dependencies of non-prime attributes on the key, then the schema is in 2NF. ( )
4. Integrity constraints and security control in a database are the same concept. ( )
5. Deadlock is a deadlock in concurrency control caused by two or more transactions waiting for each other to release locks. ( )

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

Express the following using relational algebra.

(1) The projection of relation R onto attributes A and B.
(2) The tuples in relation R with A>3.
(3) The natural join of R and S and its result (joined on common attributes B, C).
(4) Let the functional dependency set of R be {A->B, B->C}. Determine which normal form R belongs to and briefly explain why.

### (2) Student Course-Selection Database Design

A university needs to build a student course-selection database. The known information is:

- Student: student number, name, sex, age, department;
- Course: course number, course name, credits, prerequisite course number;
- Teacher: teacher number, name, title, department;
- Course selection: students take courses, recording grades;
- Teaching: one teacher can teach multiple courses, and one course can be taught by multiple teachers, recording the semester offered.

Please complete:

(1) Draw the E-R diagram of this system, marking entities, attributes, relationship types, and relationship attributes.
(2) Convert the E-R diagram to relation schemas and indicate the primary key and foreign keys of each schema.

### (3) SQL Programming

Assume the following four tables exist:

- Student(Sno, Sname, Ssex, Sage, Sdept)
- Course(Cno, Cname, Credit, Cpno)
- Teacher(Tno, Tname, Title, Tdept)
- SC(Sno, Cno, Grade)

1. Create the SC course-selection table and define entity integrity and referential integrity.
2. Query the student number and name of all students in the Computer Science department (Sdept='CS').
3. Query the student number and grade of students who took course C01, ordered by grade descending.
4. Query the course number, course name, and number of students taking each course.
5. Query the student number and average grade of students whose average grade is above 80.
6. Create a view V_CS_SC containing the student number, name, course number, and grade of Computer Science ('CS') students, and explain the role of views.
