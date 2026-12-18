# Database Principles and Applications · Mock Test 4

## I. Single Choice

1. The core of a database system is ( )
   A. Database
   B. Database management system
   C. Database administrator
   D. Data model

2. In the relational model, the smallest attribute set that can uniquely identify a tuple is called ( )
   A. Primary key
   B. Candidate key
   C. Foreign key
   D. Superkey

3. The SQL statement used to delete a table structure is ( )
   A. DELETE
   B. DROP
   C. TRUNCATE
   D. ALTER

4. If relation schema R∈1NF and every non-prime attribute is fully functionally dependent on the key, then R∈ ( )
   A. 1NF
   B. 2NF
   C. 3NF
   D. BCNF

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

7. In SQL, the clause used for grouping queries is ( )
   A. WHERE
   B. GROUP BY
   C. HAVING
   D. ORDER BY

8. If relation schema R is in 3NF, then R must be in ( )
   A. 1NF
   B. 2NF
   C. BCNF
   D. 4NF

9. In database integrity constraints, FOREIGN KEY implements ( )
   A. Entity integrity
   B. Referential integrity
   C. User-defined integrity
   D. Security

10. In database recovery, the operation that uses the log file to undo uncommitted transactions is called ( )
   A. REDO
   B. UNDO
   C. CHECKPOINT
   D. COMMIT

## II. Fill in the Blanks

1. Data management technology went through three stages: manual management, file systems, and ________.
2. In SQL, the statements used to define database objects belong to the ________ language.
3. In the relational model, the attribute or attribute set that can uniquely identify a tuple is called ________.
4. If a relation schema satisfies 2NF and has no transitive functional dependency of non-prime attributes on the key, it is at least in ________.
5. In an E-R diagram, a rectangle represents ________.
6. In database recovery, the operation of periodically copying database contents to tape or disk is called ________.
7. In database design, the result of requirements analysis is usually abstracted into a conceptual model using a ________ diagram.
8. A transaction has four properties: atomicity, consistency, ________, and durability.
9. In the three-level schema architecture, the one that describes the global logical structure is ________.
10. In concurrency control, the situation where two or more transactions wait for each other to release locks is called ________.

## III. True/False

1. A relation can have multiple candidate keys, but only one primary key. ( )
2. In SQL, a view is a virtual table; its data is not actually stored in the database. ( )
3. If a relation schema satisfies 3NF, it must satisfy BCNF. ( )
4. Integrity constraints and security control in a database are the same concept. ( )
5. Deadlock is a situation in concurrency control where two or more transactions wait for each other to release locks. ( )

## IV. Comprehensive Questions

1. A library management database has three relations:

   - Reader(Rno, Rname, Rsex, Rdept)
   - Book(Bno, Bname, Author, Price)
   - Borrow(Rno, Bno, BorrowDate, ReturnDate)

   Express the following queries in relational algebra:
   (1) Query the reader number and name of all readers in the Computer Science department.
   (2) Query the names of readers who borrowed the book Database Principles.
   (3) Query the reader numbers of readers who borrowed no books.
   (4) Query the reader numbers of readers who borrowed all books.

2. Create the Borrow table containing reader number Rno, book number Bno, borrow date BorrowDate, and return date ReturnDate; define the primary key as (Rno,Bno), foreign key Rno references Reader, and foreign key Bno references Book.

3. Given that Bno uniquely identifies a book, determine which normal form the Book relation belongs to and explain why.

4. Create an AFTER UPDATE trigger on the Book table: when Price is updated, if the new price is lower than 50% of the original price, roll back the transaction and output the message "price adjustment too large, rejected".

5. Create a stored procedure GetUnreturnedBookCount that takes the reader number @ReaderNo and outputs the number of books that reader has not returned.

6. E-R diagram: draw the E-R diagram for the library management database above, marking entities, attributes, relationship types, and relationship attributes.
