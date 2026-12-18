# Database Security and Integrity Unit Test

## I. Single Choice (2 points each, 20 points total)

1. Database security means protecting the database from data leakage, alteration, or destruction caused by illegal use. Among the following measures, the first line of defense in database security control is ( ).
   A. Access control
   B. View mechanism
   C. User authentication
   D. Audit log

2. In discretionary access control (DAC), user privileges consist of two elements, which are ( ).
   A. Data object and operation type
   B. Username and password
   C. Classification level and license level
   D. Role and user group

3. Regarding the role of the `WITH GRANT OPTION` clause, which statement is correct ( ).
   A. It allows the authorized user to grant the acquired privilege to other users
   B. It allows the authorized user to bypass integrity constraints
   C. It grants the privilege to all users in the database (PUBLIC)
   D. It makes the privilege permanently valid and non-revocable

4. In mandatory access control (MAC), the rule for whether a subject can read an object is ( ).
   A. Subject's license level ≥ Object's classification level
   B. Subject's license level ≤ Object's classification level
   C. Subject's license level = Object's classification level
   D. The subject can read as long as it passes authentication

5. In SQL, to revoke user U1's SELECT privilege on the Student table and cascade-revoke the privileges U1 granted to others, the correct statement is ( ).
   A. `REVOKE SELECT ON Student FROM U1;`
   B. `REVOKE SELECT ON Student FROM U1 CASCADE;`
   C. `REVOKE SELECT ON Student FROM U1 RESTRICT;`
   D. `DROP SELECT ON Student FROM U1 CASCADE;`

6. Database integrity means the data's ( ).
   A. Security and confidentiality
   B. Correctness and compatibility
   C. Independence and redundancy
   D. Concurrency and recoverability

7. In a `CREATE TABLE` statement, the keyword that implements entity integrity is ( ).
   A. `FOREIGN KEY`
   B. `CHECK`
   C. `PRIMARY KEY`
   D. `UNIQUE`

8. Regarding referential integrity, which description is correct ( ).
   A. Foreign key values must be unique
   B. A foreign key value is either null or equal to a primary key value in the referenced relation
   C. A foreign key value cannot be null
   D. A foreign key must have the same name as the primary key of the referenced table

9. In user-defined integrity, the keyword used to restrict the range of column values is ( ).
   A. `DEFAULT`
   B. `NOT NULL`
   C. `CHECK`
   D. `REFERENCES`

10. The three constituent elements of a trigger are ( ).
    A. Event, condition, action
    B. Table name, column name, constraint name
    C. Insert, delete, update
    D. Grant, revoke, audit

## II. Fill in the Blanks (1 point per blank, 15 points total)

1. In database security control, the access control mechanism mainly consists of two parts: ________ and ________.
2. Discretionary access control implements privilege granting and revocation through the SQL statements ________ and ________.
3. In mandatory access control, a subject refers to an ________ entity in the system, and an object refers to a ________ entity in the system.
4. A database role is a named set of ________ related to database operations; its purpose is to simplify the process of ________.
5. Integrity constraints fall into three categories: ________ integrity, ________ integrity, and user-defined integrity.
6. In `CREATE TABLE`, the phrase defining a foreign key is `FOREIGN KEY`, and the phrase specifying which primary key the foreign key references is ________.
7. In user-defined integrity, `NOT NULL` means ________, and `UNIQUE` means ________.
8. An assertion can define complex integrity constraints involving ________ tables, while a trigger is an event-driven special ________.

## III. Short Answer (5 points each, 15 points total)

1. Briefly describe the main differences between discretionary access control (DAC) and mandatory access control (MAC).
2. Briefly describe the three main stages (or mechanisms) by which a DBMS implements integrity.
3. Why can the view mechanism improve database security? Briefly explain the principle.

## IV. SQL Design (50 points total)

Background: the following relation schemas are given:

- Student table `Student(Sno, Sname, Ssex, Sage, Sdept)`
- Course table `Course(Cno, Cname, Cpno, Ccredit)`
- Course-selection table `SC(Sno, Cno, Grade)`

Write the corresponding SQL statements for the following requirements.

1. (Security - authorization, 6 points) Grant the `SELECT` privilege on the `Student` table and the `UPDATE` privilege on the `Sname` column to user `U1`, and allow `U1` to grant these privileges to other users.
2. (Security - roles, 6 points) Create a role `R_STUDENT`, grant the `SELECT` privilege on the `Student` and `Course` tables to this role, then add users `U2` and `U3` to this role.
3. (Security - revocation, 5 points) Revoke user `U1`'s `SELECT` privilege on the `Student` table and require cascading revocation of the privileges U1 granted.
4. (Integrity - table constraints, 9 points) Create the `Student` table with requirements:
   - `Sno` is the primary key;
   - `Sname` is NOT NULL and UNIQUE;
   - `Ssex` can only be 'M' or 'F';
   - `Sage` ranges from 15 to 45.
5. (Integrity - referential integrity, 6 points) Create the `SC` table with requirements:
   - `(Sno, Cno)` is the primary key;
   - `Sno` references the primary key of the `Student` table, and when a student in `Student` is deleted, the corresponding course-selection records in `SC` are cascade-deleted;
   - `Cno` references the primary key of the `Course` table;
   - `Grade` ranges from 0 to 100.
6. (Integrity - trigger, 9 points) Create an `INSERT` trigger on the `SC` table with the requirement: when the inserted `Grade` is less than 0, automatically correct `Grade` to 0. (Use trigger syntax in textbook style; write the main structure of `CREATE TRIGGER`.)
7. (Comprehensive design, 9 points) Design a security control scheme using the view mechanism: create a view `V_CS_Student` containing only the `Sno`, `Sname`, and `Sage` columns of students in the Computer Science department (`Sdept = 'CS'`). Then explain: if only the `SELECT` privilege on `V_CS_Student` is granted to user `U4` and no privilege on the base `Student` table is granted, can `U4` query information about students from other departments? Why?
