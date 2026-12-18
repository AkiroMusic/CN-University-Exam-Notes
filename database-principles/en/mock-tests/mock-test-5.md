# Database Principles and Applications · Mock Test 5

## I. Single Choice (2 points each, 20 points total)

1. In a database system, the one responsible for the physical storage structure is ( )
   A. External schema
   B. Schema
   C. Internal schema
   D. View

2. In the relational model, the role of a foreign key is to ( )
   A. Uniquely identify tuples
   B. Enforce referential integrity
   C. Improve query speed
   D. Eliminate redundancy

3. In SQL, the statement that modifies a table structure is ( )
   A. UPDATE
   B. ALTER TABLE
   C. MODIFY
   D. CREATE

4. If relation schema R∈1NF and every non-prime attribute is fully functionally dependent on the key, then R∈ ( )
   A. 1NF
   B. 2NF
   C. 3NF
   D. BCNF

5. The atomicity of a transaction means ( )
   A. A transaction is either all done or not done at all
   B. A transaction is permanently saved after commit
   C. Concurrent transactions do not interfere with each other
   D. The database is consistent before and after the transaction

6. In an E-R diagram, a rectangle represents ( )
   A. Entity
   B. Attribute
   C. Relationship
   D. Primary key

7. In SQL, the clause used to sort query results is ( )
   A. GROUP BY
   B. ORDER BY
   C. HAVING
   D. WHERE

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

## II. Fill in the Blanks (1 point each, 10 points total)

1. The three-level schema architecture of a database system consists of the external schema, schema, and ________.
2. In the relational model, a set of tuples is called a ________.
3. In SQL, the statement used to revoke privileges is ________.
4. If X->Y but Y⊄X, then X->Y is called a ________ functional dependency.
5. In a relation schema, if a non-prime attribute is partially functionally dependent on the key, then the relation is in ________.
6. In database design, an E-R diagram belongs to the ________ design phase.
7. In concurrency control, common locking protocols are the ________-level locking protocol.
8. In SQL, the function used to count tuples is ________.
9. When converting an E-R diagram to relation schemas, an M:N relationship is usually converted into ________.
10. Database integrity includes entity integrity, ________, and user-defined integrity.

## III. True/False (2 points each, 10 points total)

1. A relation can have multiple primary keys. ( )
2. In SQL, a view is a virtual table whose data is not actually stored. ( )
3. If a relation schema satisfies 3NF, it must satisfy BCNF. ( )
4. Database security control mainly prevents unauthorized users from accessing the database. ( )
5. Concurrent operations may cause deadlock. ( )

## IV. Comprehensive Questions (60 points total)

### (1) Relational Algebra and Normal Forms (12 points)

Given relations R and S:

R:

| A | B | C |
|---|---|---|
| 10 | 20 | 30 |
| 40 | 50 | 60 |
| 70 | 80 | 90 |

S:

| B | C | D |
|---|---|---|
| 20 | 30 | m |
| 50 | 60 | n |
| 80 | 90 | p |

(1) Write the projection of R onto attributes A and C. (3 points)
(2) Write the tuples in R with C<60. (3 points)
(3) Write the natural join result of R and S. (3 points)
(4) Let the functional dependency set of R be {A->B, A->C}. Determine which normal form R belongs to and explain why. (3 points)

### (2) SQL Programming (30 points)

Given tables:

- Student(Sno, Sname, Ssex, Sage, Sdept)
- Course(Cno, Cname, Credit, Cpno)
- Teacher(Tno, Tname, Title, Tdept)
- SC(Sno, Cno, Grade)

1. Create the Student table with primary key Sno, Sname NOT NULL, and Ssex default "M". (5 points)
2. Query the student number and name of students in the Computer Science department older than 20. (5 points)
3. Query the student number and name of students who took the "Database" course. (5 points)
4. Query the course number, course name, and highest grade of each course. (5 points)
5. Query the student number and average grade of students whose average grade is below 60. (5 points)
6. Create a view V_SC_PASS containing the student number, course number, and grade of students who passed (>=60), and explain the role of views. (5 points)

### (3) Database Design (18 points)

A hospital system: Doctor (doctor number, name, title, department); Patient (medical record number, name, sex, age); Treatment (a doctor treats a patient, recording diagnosis date and diagnosis result). One doctor can treat multiple patients, and one patient can be treated by multiple doctors.

(1) Draw the E-R diagram, marking entities, attributes, relationship type, and relationship attributes. (9 points)
(2) Convert it to relation schemas, indicating primary keys and foreign keys. (9 points)
