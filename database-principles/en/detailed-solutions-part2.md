# Database Principles and Applications — Detailed Solutions (Part 2: Mock Tests 4–6)

## Mock Test 4

### I. Single Choice

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Answer | B | B | B | B | C | C | B | A | B | B |

#### 1. The core of a database system is → B. Database management system

#### 2. The smallest set of attributes that can uniquely identify a tuple is called → B. Candidate key

The keyword is "minimal". A superkey only requires unique identification, not minimality; the primary key is chosen from the candidate keys; a foreign key is a key of another relation.

**Tip:** Inclusion relationship among the four kinds of keys: superkey ⊇ candidate key ⊇ primary key; a foreign key is a cross-reference concept. When a question says "minimal", the answer is always candidate key.

#### 3. The statement that deletes a table structure is → B. DROP

#### 4. If R ∈ 1NF and every non-prime attribute is fully functionally dependent on the key, then R ∈ → B. 2NF

This sentence is the verbatim definition of 2NF.

#### 5. The isolation of transactions means → C. Concurrent transactions do not interfere with each other

#### 6. In an E-R diagram, a diamond represents → C. Relationship

#### 7. The clause used for grouped queries is → B. GROUP BY

#### 8. If R belongs to 3NF, then R necessarily belongs to → Official answer A. 1NF, but the options in this question are flawed

Normal form inclusion chain: 1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF. When 3NF holds, both 1NF and 2NF necessarily hold, so both A and B are logically correct statements. The official answer picks A, following the "take the outermost" habit of the setter, but under a strict sufficient-condition reading B is also correct. In an exam, choose A as the official answer; for understanding, be clear that B is equally valid.

**Tip:** If two options in a multiple-choice question are both valid, the setter was not rigorous. Test-taking strategy: prefer the "safest, outermost" one (1NF is the precondition for every relation), and do not agonize over it in the exam hall.

#### 9. FOREIGN KEY implements → B. Referential integrity

#### 10. The operation that undoes uncommitted transactions is called → B. UNDO

### II. Fill in the Blanks

1. Data management technology went through three stages: manual management, file systems, and **database systems**.

2. Statements used to define database objects are called the **data definition (DDL) language**.

3. An attribute or set of attributes that can uniquely identify a tuple is called a **key (candidate key)**.

4. If a relation satisfies 2NF and has no transitive functional dependency of a non-prime attribute on the key, it belongs to at least **3NF**.

5. In an E-R diagram, a rectangle represents an **entity**.

6. The operation of periodically copying database contents to tape or disk is called **data backup (dump)**.

    The textbook term is "dump", divided into static dump and dynamic dump. Either "backup" or "dump" is accepted.

7. Abstracting the results of requirements analysis into a conceptual model usually uses an **E-R diagram**.

8. Transactions have **atomicity, consistency, isolation, and durability**.

9. In the three-level schema architecture, the one describing the global logical structure is the **schema**.

10. The phenomenon in which two or more transactions wait for each other to release locks, creating a stalemate, is called **deadlock**.

### III. True/False

1. A relation can have multiple candidate keys, but only one primary key. → **True**

2. A view is a virtual table; its data is not actually stored in the database. → **True**

3. If a relation schema satisfies 3NF, it necessarily satisfies BCNF. → **False**

    3NF allows partial and transitive dependencies of prime attributes on keys, while BCNF requires every determinant to be a candidate key, which is stricter. Classic counterexample: STJ(S,T,J), where S is student, T is teacher, J is course; a teacher teaches only one course; F={SJ→T, T→J}. Both SJ and ST are candidate keys, and the determinant T of T→J is not a candidate key, so the relation is in 3NF but not BCNF.

    **Tip:** The only difference between 3NF and BCNF: 3NF only looks at non-prime attributes, while BCNF also looks at prime attributes. To test BCNF, take every functional dependency X→Y and ask "is X a candidate key?"; if even one is not, the relation is not in BCNF.

4. Database integrity constraints and security control are the same concept. → **False**

5. A deadlock is a stalemate in concurrency control caused by two or more transactions waiting for each other to release locks. → **True**

### IV. Comprehensive Questions

#### 1. Relational Algebra Queries

**(1) Query the reader numbers and names of all readers in the Computer Science department.**

`π_{Rno, Rname}(σ_{Rdept='Computer Science'}(Reader))`

**(2) Query the names of readers who have borrowed the book Database Principles.**

`π_{Rname}(σ_{Bname='Database Principles'}(Book) ⋈ Borrow ⋈ Reader)`

**(3) Query the reader numbers of readers who have not borrowed any book.**

`π_{Rno}(Reader) - π_{Rno}(Borrow)`

**(4) Query the reader numbers of readers who have borrowed all books.**

`π_{Rno, Bno}(Borrow) ÷ π_{Bno}(Book)`

#### 2. Create the Borrow Table

```sql
CREATE TABLE Borrow (
    Rno        CHAR(10),
    Bno        CHAR(10),
    BorrowDate DATE NOT NULL,
    ReturnDate DATE,
    PRIMARY KEY (Rno, Bno),
    FOREIGN KEY (Rno) REFERENCES Reader(Rno),
    FOREIGN KEY (Bno) REFERENCES Book(Bno)
);
```

The primary key is written as `PRIMARY KEY (Rno, Bno)` rather than two column-level `PRIMARY KEY` declarations, because a composite primary key can only be declared once.

#### 3. Normal Form of Book

Functional dependencies:

`Bno → Bname, Bno → Author, Bno → Price`

The candidate key Bno is a single attribute, so there is no partial dependency and the relation satisfies 2NF; there is no transitive dependency (the only determinant is Bno), so it satisfies 3NF; the only determinant is a candidate key, so it satisfies BCNF.

Answer: belongs to 3NF (actually reaches BCNF).

**Knowledge point:** Chapter 6: Functional Dependencies and Normal Form Determination

#### 4. Create the Trigger

```sql
CREATE TRIGGER trg_Book_UpdatePrice
ON Book
AFTER UPDATE
AS
BEGIN
    IF UPDATE(Price)
    BEGIN
        IF EXISTS (
            SELECT *
            FROM inserted i
            JOIN deleted d ON i.Bno = d.Bno
            WHERE i.Price < d.Price * 0.5
        )
        BEGIN
            ROLLBACK TRANSACTION;
            PRINT 'Price adjustment too large; rejected';
        END
    END
END;
```

#### 5. Stored Procedure

```sql
CREATE PROCEDURE GetUnreturnedBookCount
    @ReaderNo CHAR(10)
AS
BEGIN
    SELECT COUNT(*) AS UnreturnedCount
    FROM Borrow
    WHERE Rno = @ReaderNo
      AND ReturnDate IS NULL;
END;
```

#### 6. E-R Diagram

```text
Reader (Rno, Rname, Rsex, Rdept) -- m -- [Borrow] -- n -- Book (Bno, Bname, Author, Price)
Relationship Borrow attributes: BorrowDate, ReturnDate
```

Relationship: Borrow, M:N. Relationship attributes: BorrowDate, ReturnDate.

Why M:N: One reader can borrow multiple different books at different times, and one book can be borrowed by multiple readers over time. Both ends are "many", so a separate Borrow table must be created.

Why the relationship attributes go on the relationship: the borrow date and return date describe "this particular borrowing event"; they belong neither to Reader (different borrow dates for the same reader differ) nor to Book (different borrow dates for the same book differ).

| Relation schema | Primary key | Foreign key |
|---|---|---|
| Reader(Rno, Rname, Rsex, Rdept) | Rno | None |
| Book(Bno, Bname, Author, Price) | Bno | None |
| Borrow(Rno, Bno, BorrowDate, ReturnDate) | (Rno, Bno) | Rno, Bno |

**Tip:** The E-R diagram and the relation schemas should verify each other. After drawing the diagram, immediately write out the relation schemas and check whether every m:n relationship has become an independent table and whether every foreign key points to the correct primary key. If the two sides do not match, something was drawn wrong.

## Mock Test 5

### I. Single Choice

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Answer | C | B | B | B | A | A | B | D | A | A |

#### 1. The component responsible for the physical storage structure of the database is → C. Internal schema

The internal schema (storage schema) describes how data is organized on disk: file structure, indexes, compression, and encryption. A database has only one internal schema.

#### 2. The role of a foreign key is → B. Implementing referential integrity

A foreign key links two relations and guarantees that "a referenced value must exist". It is not responsible for unique identification (that is the primary key), nor does it directly improve query speed or eliminate redundancy.

#### 3. The statement that modifies a table structure is → B. ALTER TABLE

`ALTER TABLE Student ADD Sage INT;` adds a column, `DROP COLUMN` drops a column, and `MODIFY`/`ALTER COLUMN` changes a type. `UPDATE` modifies data.

#### 4. If R ∈ 1NF and every non-prime attribute is fully functionally dependent on the key, then R ∈ → B. 2NF

#### 5. The atomicity of a transaction means → A. A transaction either does everything or does nothing

#### 6. In an E-R diagram, a rectangle represents → A. Entity

#### 7. The clause used to sort query results is → B. ORDER BY

#### 8. If R belongs to BCNF, then R necessarily belongs to → D. All of the above

BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF, so 1NF, 2NF, and 3NF all hold.

**Tip:** Among the four options, "all of the above" is correct here, which shows the setter wanted to test the completeness of the normal form inclusion chain. When a question says "must belong to" and the options span multiple levels, recall the inclusion relation before choosing.

#### 9. PRIMARY KEY implements → A. Entity integrity

#### 10. Using the log to redo committed transactions → A. REDO

### II. Fill in the Blanks

1. The three-level schema architecture includes the external schema, the schema, and the **internal schema**.

2. In the relational model, a set of tuples is called a **relation**.

3. The statement used to revoke privileges is **REVOKE**.

4. If X→Y but Y ⊄ X, then X→Y is called a **nontrivial functional dependency**.

5. If a partial functional dependency of a non-prime attribute on the key exists, the relation belongs to **1NF**.

    It can only be determined to be 1NF, because 2NF requires eliminating partial dependencies, whereas a partial dependency is explicitly stated to exist here.

    **Tip:** Fill-in-the-blank questions on normal forms often ask "the highest normal form it belongs to". If you see "a partial dependency exists", answer 1NF; if you see "a transitive dependency exists", answer 2NF; if neither exists, answer 3NF.

6. An E-R diagram belongs to the **conceptual structure design phase**.

7. The commonly used locking protocols are the **three-level locking protocol**.

    Level 1 (acquire an X lock and hold it until the end of the transaction, preventing lost updates), Level 2 (acquire an S lock and release it immediately after reading, preventing dirty reads), Level 3 (acquire an S lock and hold it until the end of the transaction, preventing non-repeatable reads).

8. The function used to count tuples is **COUNT**.

9. When converting an E-R diagram to relation schemas, an M:N relationship is usually converted into an **independent relation schema (a separate table)**.

10. Integrity includes entity integrity, referential integrity, and **user-defined integrity**.

### III. True/False

1. A relation can have multiple primary keys. → **False**

    A relation can have multiple candidate keys, but only one primary key. The question substitutes "primary key" for "candidate key", a classic word switch.

2. A view is a virtual table; its data is not actually stored. → **True**

3. If a relation schema satisfies 3NF, it necessarily satisfies BCNF. → **False**

4. Database security control mainly prevents access by unauthorized users. → **True**

5. Concurrent operations may cause deadlocks. → **True**

### IV. Comprehensive Questions

#### (I) Relational Algebra and Normal Forms

The data: R(A,B,C) has three rows (10,20,30), (40,50,60), (70,80,90); S(B,C,D) has three rows (20,30,m), (50,60,n), (80,90,p).

**R**

| A | B | C |
|---|---|---|
| 10 | 20 | 30 |
| 40 | 50 | 60 |
| 70 | 80 | 90 |

**S**

| B | C | D |
|---|---|---|
| 20 | 30 | m |
| 50 | 60 | n |
| 80 | 90 | p |

**(1) Projection of R on attributes A and C.**

`π_{A,C}(R) = {(10, 30), (40, 60), (70, 90)}`

Note that these are the A and C columns, skipping B.

**(2) Tuples of R with C<60.**

`σ_{C<60}(R) = {(10, 20, 30)}`

Only the first row satisfies 30<60. The second row has C=60, which does not satisfy "less than" (strictly less than, excluding equality), and the third row's 90 also fails.

**Tip:** The boundary between "<" and "≤" is where points are won or lost. With C<60 the row with C=60 does not count; with C≤60 it does.

**(3) Natural join of R and S.**

`R ⋈ S = {(10, 20, 30, m), (40, 50, 60, n), (70, 80, 90, p)}`

The values of the common attributes B and C match one-to-one, all three rows are retained, and the result schema is (A,B,C,D).

**(4) Normal form of R.**

F={A→B, A→C}. A is the candidate key (it determines B and C, and together with A itself that covers all three attributes).

- Single-attribute key → no partial dependency → satisfies 2NF
- Non-prime attributes B and C both depend directly on A, with no intermediate attribute → no transitive dependency → satisfies 3NF
- The only determinant is A, and A is a candidate key → satisfies BCNF

Conclusion: R belongs to 3NF and also to BCNF.

Compared with F={A→B, B→C} in Mock Tests 1/2/3: once B becomes an intermediate determinant, the relation drops to 2NF. The only difference is whether the dependency chain has an intermediate "middleman" that bypasses the key.

**Knowledge point:** Chapter 6: Identifying Transitive Dependencies

#### (II) SQL Programming

##### 1. Create the Student Table

```sql
CREATE TABLE Student (
    Sno      CHAR(8)       PRIMARY KEY,
    Sname    VARCHAR(20)   NOT NULL,
    Ssex     CHAR(2)       DEFAULT 'M',
    Sage     INT,
    Sdept    VARCHAR(20)
);
```

##### 2. Query the student numbers and names of students in the Computer Science department who are older than 20.

```sql
SELECT Sno, Sname
FROM Student
WHERE Sdept = 'CS' AND Sage > 20;
```

##### 3. Query the student numbers and names of students who selected the course "Database".

```sql
SELECT Student.Sno, Sname
FROM Student
JOIN SC ON Student.Sno = SC.Sno
JOIN Course ON SC.Cno = Course.Cno
WHERE Cname = 'Database';
```

Three-table join: Student supplies the name, SC supplies the link, and Course supplies the course-name condition. If the same student selected the same-named course more than once, the result would contain duplicates and DISTINCT would be needed. In this question the course name is unique, so DISTINCT can be omitted.

##### 4. Query the course number, course name, and highest grade of each course.

```sql
SELECT Course.Cno, Cname, MAX(Grade) AS MaxGrade
FROM Course
LEFT JOIN SC ON Course.Cno = SC.Cno
GROUP BY Course.Cno, Cname;
```

LEFT JOIN ensures courses that nobody selected still appear (with the maximum grade shown as NULL). GROUP BY must include Cname because it is a non-aggregated SELECT column.

##### 5. Query students whose average grade is below 60.

```sql
SELECT Sno, AVG(Grade) AS AvgGrade
FROM SC
GROUP BY Sno
HAVING AVG(Grade) < 60;
```

##### 6. Create the view V_SC_PASS.

```sql
CREATE VIEW V_SC_PASS AS
SELECT Sno, Cno, Grade
FROM SC
WHERE Grade >= 60;
```

Purposes of a view: simplify queries (no need to write WHERE Grade >= 60 every time), improve security (failing grades are invisible to certain users), and provide logical independence.

This view is a row-subset view on a single table with a selection condition, so it is an updatable view. Adding WITH CHECK OPTION prevents inserting records with Grade<60 through the view.

#### (III) Hospital System E-R Diagram and Relation Schemas

**(1) E-R Diagram**

```text
Doctor (Tno, Name, Title, Dept) -- m -- [Treatment] -- n -- Patient (RecordNo, Name, Sex, Age)
Relationship Treatment attributes: DiagDate, Diagnosis
```

Entities: Doctor and Patient. Relationship: Treatment, M:N, with relationship attributes DiagDate and Diagnosis.

**(2) Relation Schemas**

- Doctor(Tno, Name, Title, Dept)
- Patient(RecordNo, Name, Sex, Age)
- Treatment(Tno, RecordNo, DiagDate, Diagnosis)
  - Foreign keys: Tno → Doctor.Tno, RecordNo → Patient.RecordNo

The primary key is (Tno, RecordNo, DiagDate) rather than (Tno, RecordNo): the same doctor may treat the same patient on multiple dates, and each occurrence is a separate record, so DiagDate must be included in the primary key.

**Tip:** When creating a table for an m:n relationship, the primary key is not necessarily the simple combination of the keys of the two entities. If the relationship can occur repeatedly (the same pair of entities related multiple times), the attribute that distinguishes each occurrence (date, sequence number) must be added to the primary key. This is the criterion for deciding whether the primary key should include the date.

## Mock Test 6

### I. Single Choice

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Answer | B | B | A | C | D | B | C | D | A | A |

#### 1. A database management system is located → B. Between the operating system and users

Layering: hardware → operating system → DBMS → application programs → users. The textbook wording is: "the DBMS is a layer of data management software located between users and the operating system".

#### 2. In the relational model, the primary key refers to → B. A candidate key selected by the user

The primary key must be a candidate key (able to uniquely identify and minimal), then selected by the user/designer. A only says "uniquely identifies", which describes a superkey or candidate key; C is a foreign key; D is an index key.

#### 3. The statement used to insert data is → A. INSERT

#### 4. If R ∈ 2NF and no non-prime attribute is transitively dependent on the key, then R ∈ → C. 3NF

#### 5. The consistency of a transaction means → D. The database is in a consistent state before and after the transaction executes

Distinguish this from atomicity: atomicity says "all or nothing", while consistency says "from one valid state to another valid state". A transfer example illustrates it best: A decreases by 100 and B increases by 100; atomicity guarantees both SQL statements execute or neither does, and consistency guarantees the total remains unchanged.

#### 6. In an E-R diagram, an ellipse represents → B. Attribute

#### 7. The condition clause used to restrict the results of grouping is → C. HAVING

WHERE filters rows (before grouping); HAVING filters groups (after grouping).

#### 8. If R belongs to BCNF, then R necessarily belongs to → D. All of the above

#### 9. PRIMARY KEY implements → A. Entity integrity

#### 10. Using the log to redo committed transactions → A. REDO

### II. Fill in the Blanks

1. The three-level schema architecture includes the external schema, the schema, and the **internal schema**.

2. The value range of an attribute is called a **domain**.

3. The statement used to grant privileges is **GRANT**.

4. If X→Y and Y ⊆ X, then X→Y is called a **trivial functional dependency**.

5. If every attribute is indivisible, the relation is said to satisfy **1NF**.

6. An E-R diagram belongs to the **conceptual structure design phase**.

7. Common methods for avoiding deadlocks include the **one-time locking method** and the **sequential locking method**.

8. The keyword used to eliminate duplicate tuples is **DISTINCT**.

9. A 1:1 relationship is usually merged into **either end's entity**.

10. Integrity includes entity integrity, referential integrity, and **user-defined integrity**.

### III. True/False

1. A relation can have only one candidate key. → **False**

2. The data of a view changes as the data of the base tables changes. → **True**

3. If a relation schema satisfies 2NF, it necessarily satisfies 3NF. → **False**

4. Security control mainly prevents access by unauthorized users, while integrity constraints mainly prevent valid users from entering incorrect data. → **True**

5. Concurrent operations may cause lost updates, non-repeatable reads, and reading "dirty" data. → **True**

### IV. Comprehensive Questions

#### 1. Relational Algebra Queries

**(1) Query the student numbers and names of all students in the Computer Science department.**

`π_{Sno, Sname}(σ_{Sdept='CS'}(Student))`

**(2) Query the names of students who selected the course Database Principles.**

`π_{Sname}(σ_{Cname='Database Principles'}(Course) ⋈ SC ⋈ Student)`

**(3) Query the student numbers of students who have not selected any course.**

`π_{Sno}(Student) - π_{Sno}(SC)`

**(4) Query the student numbers of students who have selected all courses.**

`π_{Sno, Cno}(SC) ÷ π_{Cno}(Course)`

**Tip:** The division operation is always written as "full projection ÷ full projection": the left side is the combined projection of "entity + object", and the right side is the projection of the full set of "objects". Whatever is modified by "all" goes on the right side of the division sign.

#### 2. Create the SC Table

```sql
CREATE TABLE SC (
    Sno    CHAR(8),
    Cno    CHAR(4),
    Grade  INT CHECK (Grade BETWEEN 0 AND 100),
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES Student(Sno),
    FOREIGN KEY (Cno) REFERENCES Course(Cno)
);
```

`CHECK (Grade BETWEEN 0 AND 100)` is user-defined integrity, restricting the column's value range.

#### 3. Normal Form of SC

The candidate key is (Sno, Cno) (a composite key).

The only non-prime attribute is Grade, and it is determined by (Sno, Cno) as a whole: Sno alone cannot determine the grade, nor can Cno alone, so it is a full functional dependency.

- No partial dependency → satisfies 2NF
- The only non-prime attribute depends directly on the whole key, with no intermediate determinant → no transitive dependency → satisfies 3NF
- The only determinant is (Sno, Cno), which is the candidate key → satisfies BCNF

Answer: belongs to 3NF (actually reaches BCNF).

**Knowledge point:** Chapter 6: Full Functional Dependencies under Composite Keys

**Tip:** The key question for judging partial dependency with a composite key is: "Given only part of the key, can this non-prime attribute be determined?" If it can, it is a partial dependency (bad); if it cannot, it is a full dependency (good). In SC, Sno alone cannot determine Grade, so it is a full dependency.

#### 4. Create the Trigger

```sql
CREATE TRIGGER trg_SC_CheckGrade
ON SC
AFTER INSERT
AS
BEGIN
    IF EXISTS (SELECT * FROM inserted WHERE Grade < 0 OR Grade > 100)
    BEGIN
        ROLLBACK TRANSACTION;
        PRINT 'Invalid grade';
    END
END;
```

An INSERT trigger only needs to query the inserted table. Note that the CHECK constraint already blocks out-of-range values, so the trigger here is a "double safeguard" and is also commonly used to give a friendlier message. Strictly speaking, if the table already has a CHECK constraint, illegal values cannot be inserted at all and the trigger will not fire. For the exam, just write the trigger as the question requires; do not dwell on this point.

#### 5. Stored Procedure

```sql
CREATE PROCEDURE GetStudentAvgGrade
    @Sno CHAR(8)
AS
BEGIN
    SELECT AVG(Grade) AS AvgGrade
    FROM SC
    WHERE Sno = @Sno;
END;
```

AVG automatically ignores NULL. If a student has no course-selection records, it returns NULL rather than 0; `ISNULL(AVG(Grade), 0)` is needed to display 0 (optional, depending on the question's requirement).

#### 6. E-R Diagram

```text
Student (Sno, Sname, Ssex, Sage, Sdept) -- m -- [Enrollment] -- n -- Course (Cno, Cname, Credit, Cpno)
Relationship Enrollment attributes: Grade
```

Entities: Student, Course. Relationship: Enrollment, M:N, with relationship attribute Grade.
