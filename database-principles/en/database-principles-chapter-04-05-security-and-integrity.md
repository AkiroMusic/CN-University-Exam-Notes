# Chapters 4–5: Database Security and Integrity

> The two chapter names are very similar; first distinguish them: security asks "who can see, who can change"; integrity asks "is the data filled in correctly." One is like a door access check, the other is like a form validation.

## Chapter 4: Database Security

### 1. What is security?

Suppose the grade table holds the whole school's grades. Students can see their own grades, teachers can see their class's grades, and the academic office can change grades. If anyone can open the table and change scores, the data is not secure.

**Exam phrasing**: Database security is protecting the database from data leakage, alteration, or destruction caused by illegal use.

Security mainly guards against "people who should not be operating"; it is not responsible for checking whether a grade entered by a legitimate user is between 0 and 100—that belongs to integrity.

### 2. Common security measures

| Measure | In plain terms | Common question-bank wording |
| --- | --- | --- |
| Identity authentication | First confirm who you are | The first line of defense for security control; methods include static passwords, dynamic passwords, biometrics, smart cards |
| Access control | Confirm whether you have permission to view or change | Permissions + legal permission checks |
| Views | Show you only the columns and rows you need | Can be used for security protection |
| Auditing | Record who did what and when | Trace afterward if something happens |
| Encryption | Turn data into content unreadable without the key | Data protection measure |

The purpose of data backup is to restore data after a failure; when the question bank asks "which is not a security measure," data backup is usually the answer.

TCSEC/TDI is the name of a security evaluation standard introduced in the course slides. The four indicators are security policy, accountability, assurance, and documentation. Security levels from low to high: D, C1, C2, B1, B2, B3, A1. For this course, mainly remember the level order and that C-level is discretionary access control and B-level is mandatory protection.

### 3. DAC: decide for yourself who gets permissions

DAC (discretionary access control) can be understood as: the table's owner hands different permission cards to different people. A permission consists of two things: **which object to operate on** and **which operation is allowed**.

- Object: the Student table, the Course table, or a certain column.
- Operation: SELECT (query), INSERT (insert), UPDATE (modify), DELETE (delete).

Granting permissions uses `GRANT`, revoking permissions uses `REVOKE`:

```sql
GRANT SELECT ON dbo.Student TO U1;
REVOKE SELECT ON dbo.Student FROM U1;
```

When a mock question grants table-wide query permission and single-column update permission at the same time, writing two T-SQL statements is clearer:

```sql
GRANT SELECT ON dbo.Student TO U1 WITH GRANT OPTION;
GRANT UPDATE ON dbo.Student(Sname) TO U1 WITH GRANT OPTION;
```

`DENY` is SQL Server's "explicitly deny" permission, which is not the same as revoking an existing permission. When the question bank asks about "revoking/reclaiming permissions," choose or write `REVOKE`.

Allowing U1 to pass the received permission on to others is called the grant option:

```sql
GRANT SELECT ON dbo.Student TO U1 WITH GRANT OPTION;
```

If you want to revoke permissions that U1 passed to others, the question bank's conceptual form uses `CASCADE`:

```sql
REVOKE SELECT ON dbo.Student FROM U1 CASCADE;
```

SQL Server's concrete revocation checks the permission grant chain; when CASCADE appears in an exam question, it means revoking along with permissions U1 passed on. `PUBLIC` means all database users; the course also points out that authorization cannot form a cycle.

### 4. Roles: a packaged list of permissions

Suppose 100 students all need to query the course table. Granting permission to 100 people one by one is tedious. You can first create a "student role," give the role the permission to query courses, and then add students to the role.

```sql
CREATE ROLE R_STUDENT;
GRANT SELECT ON dbo.Course TO R_STUDENT;
ALTER ROLE R_STUDENT ADD MEMBER U2;
ALTER ROLE R_STUDENT ADD MEMBER U3;
```

A role itself is not a person, but a group of permissions. For the exam, answer "a role is a named group of permissions related to database operations."

The outline also mentions three user permission levels: CONNECT can only log in; RESOURCE can create base tables and views, but cannot create schemas or new users; DBA is the database superuser.

### 5. MAC: the system enforces uniform rules by classification

MAC (mandatory access control) does not let the table's owner freely hand out permissions; the system controls them by classification rules.

- **Subject**: the person or program currently operating.
- **Object**: the data or file being operated on.
- Each subject has a clearance level, and each object has a classification level. The course slides give the classifications from high to low as top secret TS, secret S, confidential C, public P.

Formal course-slide rules:

- Reading data: the subject's level must be greater than or equal to the data's classification.
- Writing data: the subject's level must be less than or equal to the data's classification.

Remember it as "read down, write up": a lower level can write to a higher-level place but cannot see higher-level data; a higher level can see lower-level data.

A note on convention: the answer explanations in the security and integrity unit test write the "write" rule as levels having to be equal, which disagrees with the formal course slides. The review outline does not give the write rule; if the exam asks about writing, answer according to the course slides: "subject level ≤ object classification." The original unit test question only tests the read rule, whose convention is "subject level ≥ object classification."

| Comparison | DAC discretionary control | MAC mandatory control |
| --- | --- | --- |
| Who decides | The data's owner | System rules |
| Can it be re-granted | Can set `WITH GRANT OPTION` | Cannot grant on your own |
| Common example | GRANT / REVOKE | Classification levels and clearance levels |

### 6. How do views help with confidentiality?

Suppose the Student table has student ID, name, phone, home address, and department. Teaching assistants only need to see student ID, name, and department. You can create a view showing only these three columns, then grant only the view permission to the teaching assistants.

```sql
CREATE VIEW dbo.V_Student_Public AS
SELECT Sno, Sname, Sdept
FROM dbo.Student;
```

```sql
GRANT SELECT ON dbo.V_Student_Public TO U1;
```

A view can also include only certain rows, e.g. only CS students:

```sql
CREATE VIEW dbo.V_CS_Student AS
SELECT Sno, Sname, Sage
FROM dbo.Student
WHERE Sdept = N'CS';
```

For this to actually protect data, users must not also have query permission on the Student base table; otherwise they can bypass the view and query the original table directly.

### 7. Common answers from this chapter's question bank

| How the question is asked | Answer |
| --- | --- |
| The first line of defense for security control | User identity authentication |
| What two parts make up a DAC permission | Data object, operation type |
| WITH GRANT OPTION | Allows a user to grant the permission to others |
| GRANT / REVOKE | Grant / revoke permissions |
| What is a role | A named group of permissions |
| Why can views keep data confidential | Restrict visible rows and columns, grant only the view and not the base table |
| MAC read rule | Subject clearance level ≥ object classification |
| MAC write rule | Subject clearance level ≤ object classification |

---

## Chapter 5: Database Integrity

### 1. What is integrity?

An authorized teacher logs in and enters a student's grade as 180. The teacher has the right to use the database, but this value is unreasonable. Integrity rules are the "form validation" inside the database: when data violates business rules, it is rejected.

**Exam phrasing**: Database integrity is the correctness and compatibility of data.

- Correctness: values meet real-world and business requirements, e.g. a grade does not exceed 100.
- Compatibility: statements in related tables are consistent with each other, e.g. the student ID in SC enrollment actually exists in Student.

Three things a DBMS does for integrity management: allow rules to be defined; check rules before saving data; reject or handle according to the rules when they are not satisfied.

### 2. Three kinds of integrity checks

#### A. Entity integrity: every row has a unique identity

Sno in the Student table is the primary key. Two students cannot have the same Sno, and Sno cannot be empty. SQL uses `PRIMARY KEY`:

```sql
CREATE TABLE dbo.Student (
    Sno   CHAR(8) PRIMARY KEY,
    Sname NVARCHAR(20) NOT NULL
);
```

#### B. Referential integrity: a referenced person must actually exist

Sno in the SC table points to Sno in the Student table. Before adding an enrollment record, the database checks whether this student ID exists.

```sql
CREATE TABLE dbo.SC (
    Sno   CHAR(8) NOT NULL,
    Cno   CHAR(4) NOT NULL,
    Grade INT,
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES dbo.Student(Sno),
    FOREIGN KEY (Cno) REFERENCES dbo.Course(Cno)
);
```

- A column that references another table is called a **foreign key**.
- A foreign key's value is either empty (if nulls are allowed), or can be found in the referenced table's primary key.
- A foreign key does not have to be unique. The same student can appear in many enrollment records.

If a student is deleted but their enrollment records remain, it becomes "the enrollment table references a student that does not exist." `ON DELETE CASCADE` means when a student is deleted, related enrollment records are deleted too; when the question does not mention cascading, do not add it yourself. For example:

```sql
FOREIGN KEY (Sno) REFERENCES dbo.Student(Sno) ON DELETE CASCADE
```

When a row referenced by a foreign key is deleted or updated, common textbook handling options are: `NO ACTION` (reject), `CASCADE` (cascade), `SET NULL` (set to null), `SET DEFAULT` (set to default).

A single-column primary key can be written next to the column definition or as a table-level constraint; a composite primary key (such as Sno+Cno) must be written at table level as `PRIMARY KEY (Sno, Cno)`.

#### C. User-defined integrity: rules the business sets itself

For example, gender can only be male or female, age is between 15 and 45, and name cannot be empty:

```sql
CREATE TABLE dbo.Student (
    Sno   CHAR(8) PRIMARY KEY,
    Sname NVARCHAR(20) NOT NULL UNIQUE,
    Ssex  NVARCHAR(2) CHECK (Ssex IN (N'男', N'女')),
    Sage  INT CHECK (Sage BETWEEN 15 AND 45)
);
```

| Rule | Effect |
| --- | --- |
| `NOT NULL` | This cell cannot be empty |
| `UNIQUE` | This column cannot repeat; under this course's SQL Server question convention, one NULL is allowed |
| `CHECK` | Must satisfy the condition inside the parentheses |
| `DEFAULT` | When the user gives no value, automatically fills a preset value |

When several fields are checked together, a table-level `CHECK` can also be written. When a question gives a cross-field rule, first rewrite the business sentence as a logical condition. Integrity constraints can also be given names, and later added or dropped via `ALTER TABLE`.

The review outline also mentions **assertions**: writing a rule that needs to check multiple tables at once as one overall condition. A trigger, on the other hand, is "automatically execute a piece of action after a certain event occurs." When the exam asks the difference, grasp this point first. Assertions are a standard SQL concept from the textbook; SQL Server does not implement `CREATE ASSERTION`, so it is not written here as runnable T-SQL.

### 3. Triggers: automatically do something after an event occurs

A trigger is an automatic rule written in advance in the database. For example, automatically check when someone inserts a grade; undo a modification when someone drops a price drastically.

**Exam phrasing**: A trigger is a special event-driven procedure defined on a relational table. Its three components are event, condition, and action. Under this course's slide convention, triggers are defined on base tables, not on views.

SQL Server's T-SQL also supports defining `INSTEAD OF` triggers on views; this is a database implementation detail, marked [Extension · not tested]; for the exam, still answer by the course slide convention. For the base-table triggers common in this course: `AFTER` means execute after the original operation succeeds, and `INSTEAD OF` means the trigger replaces the original operation. A trigger has two temporary tables:

| Table name | What is inside | Which operations have it |
| --- | --- | --- |
| `inserted` | Newly inserted or modified rows | INSERT, UPDATE |
| `deleted` | Deleted or pre-modification old rows | DELETE, UPDATE |

#### Example 1: reject an invalid grade

```sql
CREATE TRIGGER dbo.trg_SC_CheckGrade
ON dbo.SC
AFTER INSERT
AS
BEGIN
    IF EXISTS (SELECT 1 FROM inserted WHERE Grade < 0 OR Grade > 100)
    BEGIN
        ROLLBACK TRANSACTION;
        PRINT N'成绩不合法';
    END
END;
```

In plain words: check the just-inserted rows; if any row's grade is out of range, undo this operation.

#### Example 2: reject a new price below half the original price

```sql
CREATE TRIGGER dbo.trg_Book_CheckPrice
ON dbo.Book
AFTER UPDATE
AS
BEGIN
    IF UPDATE(Price)
       AND EXISTS (
           SELECT 1
           FROM inserted AS i
           JOIN deleted AS d ON i.Bno = d.Bno
           WHERE i.Price < d.Price * 0.5
       )
    BEGIN
        ROLLBACK TRANSACTION;
        PRINT N'价格调整幅度过大，已拒绝';
    END
END;
```

There is a row both before and after UPDATE, so pair the new price in `inserted` with the old price in `deleted` by book ID and compare.

#### When the question says "fix," do not write "reject"

If the question asks to change negative grades to 0, the action should be UPDATE, not rollback:

```sql
CREATE TRIGGER dbo.trg_SC_FixGrade
ON dbo.SC
AFTER INSERT
AS
BEGIN
    UPDATE sc
    SET Grade = 0
    FROM dbo.SC AS sc
    JOIN inserted AS i ON sc.Sno = i.Sno AND sc.Cno = i.Cno
    WHERE i.Grade < 0;
END;
```

When reading the question, circle the verb first: "reject" → `ROLLBACK TRANSACTION`; "fix" → `UPDATE`.

There is one combined conflict inside the exam questions: the security and integrity unit test first requires SC.Grade to have `CHECK (Grade BETWEEN 0 AND 100)`, and also requires an AFTER INSERT trigger to change negative grades to 0. SQL Server checks constraints first; out-of-range data is rejected by CHECK, and the AFTER trigger never gets the illegal data to fix. In the exam, write the reference structure for each of the two sub-questions separately; in an actual implementation of automatic fixing, you cannot keep both the CHECK constraint that rejects negatives first, or you need a different trigger design.

## The most confusing things in this chapter

1. Security manages "who has permission"; integrity manages "whether data values are reasonable."
2. PRIMARY KEY corresponds to entity integrity; FOREIGN KEY corresponds to referential integrity; CHECK etc. correspond to user-defined integrity.
3. A foreign key can repeat; it is not required to be unique.
4. INSERT looks at inserted; DELETE looks at deleted; UPDATE uses both new and old temporary tables.
5. For trigger questions, first see whether to roll back or fix.
6. Role and authorization syntax appearing in the course question bank should be written per the question; the runnable code here follows SQL Server T-SQL.
