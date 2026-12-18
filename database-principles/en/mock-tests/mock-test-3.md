# Database Principles and Applications · Mock Test 3

## I. Single Choice

1. The core software of a database system is ( ).
   A. Database management system
   B. Database
   C. Application program
   D. Database administrator

2. In relational algebra, the operation that selects tuples satisfying a certain condition from the Cartesian product of two relations is called ( ).
   A. Projection
   B. Selection
   C. Join
   D. Division

3. In SQL, the statement used to revoke user privileges is ( ).
   A. GRANT
   B. REVOKE
   C. DENY
   D. DROP

4. In the three-level schema architecture, the one that describes the logical structure of all data is ( ).
   A. External schema
   B. Storage schema
   C. Internal schema
   D. Schema

5. Transaction isolation means ( ).
   A. Operations in a transaction are either all done or none done
   B. Changes are permanently saved after the transaction commits
   C. Concurrent transactions do not interfere with each other
   D. A transaction must keep the database in a consistent state

6. Relation schema R(A,B,C) with F={A->B, B->C}; R is at most in ( ).
   A. 1NF
   B. 2NF
   C. 3NF
   D. BCNF

7. In database design, converting an E-R diagram to relation schemas belongs to the ( ) phase.
   A. Requirements analysis
   B. Conceptual design
   C. Logical design
   D. Physical design

8. If transaction T has placed a shared lock on data D, then T can ( ) D.
   A. Only read, not write
   B. Only write, not read
   C. Read and write
   D. Neither read nor write

9. In database recovery, the file that records the update operations of transactions on the database is ( )
   A. Data file
   B. Log file
   C. Backup file
   D. Index file

10. Which of the following is NOT a database security control measure ( )
   A. User authentication
   B. Access control
   C. View mechanism
   D. Data backup

## II. Fill in the Blanks

1. Data management technology went through three stages: manual management, file systems, and ____.
2. In SQL, the CREATE TABLE statement belongs to the ____ function.
3. In the relational model, the attribute or attribute set that can uniquely identify a tuple is called ____.
4. If relation R is in 2NF and no non-prime attribute is transitively dependent on a candidate key, then R is in ____.
5. In database integrity constraints, PRIMARY KEY implements ____ integrity.
6. The most common techniques for building redundant data are ____________ and registering log files.
7. In database design, a ____ diagram is used to describe the conceptual model.
8. The four properties of a transaction are abbreviated as ____.
9. ____ describes the logical structure and characteristics of all data in the database and is the public data view of all users.
10. In concurrency control, a situation where two transactions wait for each other to release locks is called ____.

## III. True/False

1. A view is a virtual table; the database stores only the view definition, not the data corresponding to the view. ( )
2. A relation schema can have multiple candidate keys, but only one primary key. ( )
3. In SQL, the DELETE statement can delete a table structure. ( )
4. A relation schema in 3NF is definitely in 2NF as well. ( )
5. ODBC is a database connection standard that allows applications to access different types of databases. ( )

## IV. Comprehensive Questions

A library lending database contains the relations:

- Reader(Rno, Rname, Rsex, Rdept)
- Book(Bno, Bname, Author, Price)
- Borrow(Rno, Bno, BorrowDate, ReturnDate)

1. Complete the following queries in relational algebra
   (1) Query the reader number and name of all readers in the "Computer Science" department.
   (2) Query the names of readers who borrowed the book "Database Principles".
   (3) Query the reader numbers of readers who have never borrowed any book.
   (4) Query the reader numbers of readers who have borrowed all books.
2. Write the SQL statement to create the Borrow table; Rno and Bno must reference the primary keys of Reader and Book respectively, and BorrowDate must be NOT NULL.
3. Write the basic functional dependencies of the Book relation and determine the normal form it at least satisfies (assume Bno uniquely identifies a book and Bname is not unique).
4. Create a trigger: when Book.Price is updated, if the new price is lower than 50% of the original price, automatically restore Price to the original price and output "price adjustment too large, rejected".
5. Write a stored procedure that takes a reader number and outputs the number of books that reader currently has not returned.
6. Draw the E-R diagram among Reader, Book, and Borrow, marking relationship type and main attributes.
