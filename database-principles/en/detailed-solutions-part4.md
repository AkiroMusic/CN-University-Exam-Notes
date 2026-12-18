# Database Principles and Applications — Detailed Solutions (Part 4: Security and Integrity Unit Test)

## I. Single Choice

*Each question is worth 2 points.*

| Question No. | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Answer** | C | A | A | A | B | B | C | B | C | A |

### Question 1: The first line of defense in security control -> C. User authentication

The DBMS security model is layered:

1. User authentication
2. Access control (DAC / MAC)
3. View mechanism
4. Audit log
5. Data encryption

Entering the system requires first proving "who you are". If authentication fails, none of the later mechanisms run. Therefore it is the first line of defense.

### Question 2: The two elements of user privileges in DAC -> A. Data object and operation type

The structure of an authorization record is "who can perform what operation on what object":

```sql
GRANT SELECT ON Student TO U1;
--    operation type   data object   user
```

B is an authentication element; C is an element of MAC (classification level / license level); D is a role-management concept.

### Question 3: The effect of WITH GRANT OPTION -> A

It allows the grantee to pass the privilege on to others. Note that what is passed on is "the same privilege"; the scope cannot be expanded.

### Question 4: The rule for whether a subject can read an object in MAC -> A

The two rules of mandatory access control:

| Operation | Rule |
| :--- | :--- |
| Read (SELECT) | Subject's license level >= Object's classification level |
| Write (UPDATE) | Subject's license level = Object's classification level |

The read rule is called "read down": a higher level can view lower levels. Here A is correct.

> **Tip:** The MAC read/write rules are easily confused. Mnemonic: reading "sees wider", so subject >= object; writing "must not contaminate", so they must be exactly equal. If write-down were allowed, high-classification information would leak into low-classification objects.

### Question 5: Cascading revocation of privileges that U1 passed on -> B

```sql
REVOKE SELECT ON Student FROM U1 CASCADE;
```

CASCADE means "privileges that U1 passed on are revoked as well"; RESTRICT means "if U1 has passed any on, refuse this revocation". A lacks an option (the default behavior depends on the implementation), C refuses the revocation, and D's syntax does not exist.

### Question 6: Integrity of a database refers to the data's -> B. Correctness and compatibility

Integrity means the data meets semantic requirements. Correctness means the data itself is right (an age will not be written as 200); compatibility means the data do not contradict one another (the student referenced by a foreign key must exist).

A is security, C is a design goal, and D is a transaction property.

### Question 7: The keyword that implements entity integrity -> C. PRIMARY KEY

FOREIGN KEY is referential integrity, CHECK is user-defined integrity, and UNIQUE is also user-defined integrity (a uniqueness constraint, but it allows NULL). Only PRIMARY KEY is entity integrity, and it requires both non-null and unique.

### Question 8: The correct description of referential integrity -> B

There are two legal cases for a foreign key value:

1. Take NULL (meaning "not yet determined", provided the column allows nulls).
2. Take an existing primary key value in the referenced relation.

A is wrong: a foreign key is not required to be unique (a course can be selected by many students). C is wrong: a foreign key can be null (for example, a student who has not been assigned a class). D is wrong: a foreign key need not have the same name as the primary key.

### Question 9: The keyword that restricts the range of column values -> C. CHECK

CHECK (Sage BETWEEN 15 AND 45) is a column-level value-range restriction. DEFAULT supplies a default value, NOT NULL forbids nulls, and REFERENCES declares a foreign key.

### Question 10: The three constituent elements of a trigger -> A. Event, condition, action

The trigger model is ECA (Event-Condition-Action):

- Event: INSERT / UPDATE / DELETE.
- Condition: WHEN or IF test.
- Action: the procedure body that executes.

C names specific event types, not the three elements.

## II. Fill in the Blanks

*One point per blank.*

1. Access control mechanisms mainly include **discretionary access control (DAC)** and **mandatory access control (MAC)**.

2. Discretionary access control uses `GRANT` and `REVOKE` to grant and revoke privileges.

3. A subject is an **active entity** in the system (a user, a process); an object is a **passive entity** in the system (a file, a table, a view, a record).

4. A database role is a named set of **privileges** related to database operations; its purpose is to simplify the **authorization** process.

   A role packages "a bunch of privileges" into one name. To authorize a user, you only grant the role, without issuing GRANT statements one by one.

5. Integrity constraints fall into three categories: entity integrity, referential integrity, and user-defined integrity.

6. The phrase that specifies which primary key a foreign key references is `REFERENCES`.

   ```sql
   FOREIGN KEY (Sno) REFERENCES Student(Sno)
   ```

7. `NOT NULL` means **the column does not allow null values**; `UNIQUE` means **the values in the column must be unique** (but one null is allowed).

8. An assertion can define complex integrity constraints involving **multiple** tables, while a trigger is an event-driven special **stored procedure**.

   Assertions are defined with CREATE ASSERTION and are a standard SQL mechanism, but many DBMSs (including SQL Server) do not implement them; in practice triggers are more often used instead.

## III. Short Answer

### 1. Main differences between DAC and MAC

| Dimension | DAC (Discretionary Access Control) | MAC (Mandatory Access Control) |
| :--- | :--- | :--- |
| Who authorizes | The data owner decides independently | The system enforces uniformly according to a security policy |
| Privilege transfer | Can be passed on via WITH GRANT OPTION | Cannot be passed on |
| Basis of control | User + object + operation | Subject license level + object classification level |
| Flexibility | High | Low |
| Security | Relatively low (leakage possible through misauthorization) | High (cannot be bypassed) |
| Typical implementation | GRANT / REVOKE | Classification labels + read/write rules |

Core difference: DAC gives the authorization right to the data owner; it is flexible but depends on human judgment. MAC hard-codes the rules in the system; no user (including the DBA) can violate them.

### 2. The three main stages of DBMS integrity implementation

1. Define integrity constraints: declare constraints with PRIMARY KEY, FOREIGN KEY, CHECK, NOT NULL, and so on when creating tables, or define complex rules separately with CREATE ASSERTION and CREATE TRIGGER.
2. Integrity checking: on every INSERT/UPDATE/DELETE, the DBMS automatically checks whether the data after the operation satisfies all constraints.
3. Violation handling: when a check fails, take an action: reject the operation (RESTRICT), cascade (CASCADE), set to null (SET NULL), or trigger a user-defined action.

These three stages form the complete closed loop of "define -> check -> handle".

### 3. Why the view mechanism can improve security

Principle: a view is a virtual table defined on top of base tables; users can only see the rows and columns exposed by the view.

Specific mechanisms:

1. Column-level isolation: the view selects only some columns, so users cannot query unauthorized columns. For example, if only (Sno, Sname, Sage) are exposed, the contact-information column is invisible.
2. Row-level isolation: the view carries a WHERE condition and exposes only some rows. For example, with a view defined as WHERE Sdept = 'CS', students from other departments do not exist for external users.
3. Privilege separation: grant only SELECT on the view, and no privilege on base tables. Users cannot bypass the view to query base tables directly.

Key prerequisite: privileges on the base tables must be revoked, and only view privileges granted. If a user also holds base-table privileges, the view is effectively useless.

## IV. SQL Design

### 1. Authorization (6 points)

```sql
GRANT SELECT, UPDATE(Sname) ON Student TO U1 WITH GRANT OPTION;
```

Key points:

- Table-level privileges and column-level privileges can be written in the same GRANT statement.
- Column-level privileges are written by putting the column name in parentheses: UPDATE(Sname).
- WITH GRANT OPTION allows U1 to pass the privileges on.

### 2. Role (6 points)

```sql
CREATE ROLE R_STUDENT;
GRANT SELECT ON Student TO R_STUDENT;
GRANT SELECT ON Course TO R_STUDENT;
GRANT R_STUDENT TO U2, U3;
```

Key points: a role is a set of privileges. First create the role, then grant privileges to the role, and finally grant the role to users. Users automatically inherit all privileges of the role.

> **Tip:** The value of roles lies in batch management: 100 student users need only GRANT R_STUDENT TO ...; when privileges change, modify the role, without changing each user individually. This is what "simplify authorization" means.

### 3. Cascading revocation (5 points)

```sql
REVOKE SELECT ON Student FROM U1 CASCADE;
```

CASCADE means revoking together the privileges that U1 passed on. If RESTRICT is used, the revocation is refused when U1 has passed privileges on.

### 4. Table constraints (9 points)

```sql
CREATE TABLE Student (
    Sno    CHAR(8)    PRIMARY KEY,
    Sname  VARCHAR(20) NOT NULL UNIQUE,
    Ssex   CHAR(2)    CHECK (Ssex IN ('M', 'F')),
    Sage   INT        CHECK (Sage BETWEEN 15 AND 45)
);
```

Point-by-point correspondence:

- PRIMARY KEY -> entity integrity.
- NOT NULL + UNIQUE -> non-null and unique.
- CHECK (Ssex IN ('M', 'F')) -> enumeration restriction.
- CHECK (Sage BETWEEN 15 AND 45) -> range restriction.

Note: multiple column-level CHECK constraints can be listed side by side; the difference between UNIQUE and PRIMARY KEY is that UNIQUE allows NULL.

### 5. Referential integrity (6 points)

```sql
CREATE TABLE SC (
    Sno    CHAR(8),
    Cno    CHAR(4),
    Grade INT CHECK (Grade BETWEEN 0 AND 100),
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES Student(Sno) ON DELETE CASCADE,
    FOREIGN KEY (Cno) REFERENCES Course(Cno)
);
```

Key points:

- ON DELETE CASCADE implements "when a student is deleted, that student's enrollment records are deleted in cascade".
- The foreign key on Cno was not required to cascade, so the default NO ACTION (refuse the delete) is used.
- The CHECK on Grade is user-defined integrity.

> **Knowledge point:** Chapter 5 - Violation Handling for Referential Integrity
>
> **Tip:** There are four options for foreign-key violation handling: NO ACTION (reject), CASCADE (cascade), SET NULL (set to null), SET DEFAULT (set to the default value). When the question says "cascading delete", it means ON DELETE CASCADE; when it says "set to null", it means ON DELETE SET NULL.

### 6. Trigger: fix a negative grade to 0 (9 points)

```sql
CREATE TRIGGER trg_SC_FixGrade
ON SC
AFTER INSERT
AS
BEGIN
    UPDATE SC
    SET Grade = 0
    FROM SC
    JOIN inserted i ON SC.Sno = i.Sno AND SC.Cno = i.Cno
    WHERE i.Grade < 0;
END;
```

The question requires "automatically correct to 0" rather than "reject the insert", so the action uses UPDATE rather than ROLLBACK.

The inserted table holds the rows just inserted. Join it to SC through (Sno, Cno) to change negative grades to 0.

> **Tip:** For trigger questions, first check whether the action is "reject" or "correct". Rejection uses ROLLBACK TRANSACTION; correction uses UPDATE. These two words are usually stated very clearly in the question; missing them leads to writing the opposite.

### 7. View-based security plan (9 points)

```sql
CREATE VIEW V_CS_Student AS
SELECT Sno, Sname, Sage
FROM Student
WHERE Sdept = 'CS';

GRANT SELECT ON V_CS_Student TO U4;
```

U4 cannot query information about students outside the CS department. There are three layers of reasons:

1. The view definition itself restricts the rows: WHERE Sdept = 'CS', so the view contains only CS students. When U4 queries the view, the DBMS expands the view definition into a query on the base table, with the condition automatically included.
2. The columns are also trimmed: only Sno, Sname, and Sage are exposed; columns such as Ssex and Sdept are invisible.
3. U4 has no privilege on any base table: U4 cannot write SELECT * FROM Student to bypass the view. Once base-table privileges are revoked, the view is the only entry point.

If U4 is also granted SELECT on the Student base table, the view's security isolation immediately fails; this point is the key to scoring this question.

> **Knowledge point:** Chapter 4 - View Mechanism and Security
>
> **Tip:** The standard three steps for a security design question: create a view that narrows rows and columns -> grant only view privileges -> confirm that base-table privileges have been revoked. Many people write only the first two steps and miss the third, so security is not actually enforced.
