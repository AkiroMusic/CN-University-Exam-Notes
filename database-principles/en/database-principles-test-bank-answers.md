# Database Principles and Applications — Standard Answers to Test Questions

> Corresponding question bank: `database-principles-test-bank.md` (8 chapter test sets, 180 questions in total)

> Basis for answers: official reference answers to the original chapter test papers (all 8 sets obtained question by question), course slides (Chapters 1–7), `database-principles-review-outline.pdf`, all 8 full test papers and detailed reference answers, and the chapter question bank; doubtful questions were additionally cross-checked against public question banks. Where official answers conflict with the textbook, question stems are missing, or a question has multiple solutions, this is noted in the explanations.

---

## Quick Answer Reference

### Chapter 1 Database System Overview (11 questions)

1. B; 2. D; 3. A; 4. C; 5. C; 6. Database, database management system (DBMS), application programs; 7. Data manipulation, data backup and recovery; 8. Logical, physical; 9. SQL (Structured Query Language); 10. Data sharing, data independence; 11. Reference points:

### Chapter 1 Introduction to Database Systems (II) (28 questions)

1. B; 2. B; 3. A; 4. C; 5. A; 6. C; 7. C; 8. B; 9. B; 10. A; 11. B; 12. A; 13. D; 14. A; 15. B; 16. C; 17. A; 18. C; 19. Database (database system); 20. Shareable (shared); 21. Database management system (DBMS); 22. Schema; 23. Mapping (mapping); 24. Schema; 25. Schema; 26. Logical independence; 27. Physical independence; 28. √

### Chapter 2 Relational Database Systems (30 questions)

1. D; 2. C; 3. B; 4. C; 5. B; 6. D; 7. A; 8. B; 9. D; 10. B; 11. C; 12. C; 13. A; 14. B; 15. C; 16. D; 17. A; 18. D; 19. B; 20. A; 21. A; 22. C; 23. B; 24. A; 25. Data manipulation; 26. Attribute; 27. Null value (NULL); 28. Foreign code (foreign key); 29. Data structure; 30. Null value (NULL)

### Chapter 2 Relational Database Systems (II) (30 questions)

1. B; 2. C; 3. C; 4. A; 5. A; 6. C; 7. C; 8. A, B; 9. A, B, C, D; 10. A; 11. B; 12. A; 13. C; 14. B; 15. B; 16. D; 17. C; 18. A; 19. D; 20. A; 21. A; 22. A; 23. A; 24. A; 25. A; 26. A; 27. A; 28. A; 29. A, B, C, D; 30. A

### Chapter 3 Standard Language SQL for Relational Databases (35 questions)

1. D; 2. B; 3. C; 4. C; 5. A, C; 6. A; 7. B; 8. B; 9. D; 10. A; 11. B; 12. B; 13. D; 14. A; 15. D; 16. D; 17. D; 18. A; 19. D; 20. A, B, D; 21. C; 22. C; 23. C; 24. D; 25. B; 26. C; 27. A; 28. B; 29. B; 30. B; 31. B; 32. A; 33. ADD phone; 34. '%庆%'; 35. 班级 IS NULL

### Chapters 4 and 5 (14 questions)

1. A; 2. C; 3. B; 4. C; 5. C; 6. D; 7. C; 8. C; 9. C; 10. ×; 11. √; 12. ×; 13. ×; 14. √

### Chapter 6 Normalization Theory (22 questions)

1. A; 2. D; 3. A; 4. B; 5. B; 6. C; 7. C; 8. D; 9. D; 10. D; 11. D; 12. A; 13. D; 14. A; 15. Functional dependency; 16. Third (3NF); 17. Third (3NF); 18. Third (3NF); 19. Second (2NF); 20. BCNF (Boyce-Codd Normal Form); 21. Fully functionally dependent on any candidate key; 22. Technology, management, basic data

### Chapter 7 Database Design (10 questions)

1. B; 2. C; 3. C; 4. D; 5. B; 6. D; 7. A; 8. C; 9. C; 10. Structural

---

## Answers and Explanations by Question

### Chapter 1 Database System Overview (11 questions)

1. **B (Database management system, DBMS)**
   - Explanation: A database system is composed of the database, DBMS, application programs, and database administrator; the DBMS is the core software responsible for organizing, accessing, and maintaining data.

2. **D (Data generation)**
   - Explanation: A DBMS provides data definition (DDL), data manipulation (DML), data control (DCL), and database creation and maintenance functions; "data generation" is not a DBMS function.

3. **A (Data and application programs are independent of each other)**
   - Explanation: Data independence means that application programs and the data structure of the database are independent of each other; it is divided into logical independence and physical independence.

4. **C (Tables)**
   - Explanation: A relational database stores data in two-dimensional tables (relations); rows are tuples and columns are attributes.

5. **C (Suitable for processing unstructured data)**
   - Explanation: NoSQL generally does not support full SQL and does not require a fixed table structure; it is suitable for semi-structured/unstructured data and horizontal scaling. A and B are characteristics of relational databases; D is not a common characteristic of NoSQL.

6. **Database, database management system (DBMS), application programs**
   - Explanation: The official answer of the chapter test is written as "database, database management system (DBMS), application programs". Another textbook formulation says "database, DBMS, database application system (application programs)", which has the same meaning; a complete system also includes the database administrator and the software/hardware environment.

7. **Data manipulation, data backup and recovery (official answer; the course slides phrase it as data manipulation, data control)**
   - Explanation: The reference answer to the original chapter test paper is "data manipulation, data backup and recovery", and grading follows that. From the user's perspective, the Chapter 1 course slides list DBMS functions as: data definition (DDL), data manipulation (DML), data control (DCL), and database maintenance (dump/restore, etc.); according to the course slides, "data manipulation (operations), data control" is also acceptable. The exam follows the original paper answer given by the course instructor; both formulations should be known.

8. **Logical, physical**
   - Explanation: Data independence is divided into logical data independence and physical data independence.

9. **SQL (Structured Query Language)**
   - Explanation: SQL is the standard query language for relational databases.

10. **Data sharing, data independence**
    - Explanation: Some textbooks also answer "high data sharing, high data independence"; the core is data sharing and data independence.

11. **Reference points:**
    (1) Choose a relational database (such as MySQL/SQL Server). The data of a student management system is mainly structured records and requires transactions, constraints, and SQL queries; non-relational databases can serve extended scenarios such as logs and documents.
    (2) Sample table: Student(Sno CHAR(10) PRIMARY KEY, Sname VARCHAR(20) NOT NULL, Ssex CHAR(2), Sage INT, Sdept VARCHAR(20)). Here Sno is the student number and the primary key, Sname is the name and is NOT NULL, Ssex is gender, Sage is age, and Sdept is the department.
    (3) Main operations: insert (INSERT to register a student), delete (DELETE for withdrawal/deleting records), update (UPDATE to modify name, department, etc.), and query (SELECT to query the roster by student number/department).
    - Explanation: This is an open-ended question; answering with the three points "type selection + field design + CRUD operations" is sufficient.

---

### Chapter 1 Introduction to Database Systems (II) (28 questions)

1. **B**
   - Explanation: In file systems, data and programs are tightly coupled, sharing is poor, redundancy is large, and independence is poor; a database system is managed uniformly by a DBMS and can solve the problems of data redundancy and data independence.

2. **B (Application programs and the database structure are independent of each other)**
   - Explanation: Data independence means that application programs and the database data structure are independent of each other; when the data structure changes, applications do not need to be modified.

3. **A (Database management system)**
   - Explanation: A DBMS is a layer of data management software located between users and the operating system.

4. **C (Databases avoid all duplication of data)**
   - Explanation: A database can only reduce redundancy, not avoid all duplication (for example, primary key/foreign key associations retain necessary duplicated fields).

5. **A (Database administrator)**
   - Explanation: The DBA is responsible for monitoring operation, handling operational problems, and maintaining the database.

6. **C (Large data redundancy)**
   - Explanation: The characteristics of a database system are structured data, high sharing and low redundancy, high data independence, and unified management and control by the DBMS; "large data redundancy" is not one of its characteristics.

7. **C (Data manipulation language)**
   - Explanation: Data operations such as query, insert, modify, and delete are performed by the data manipulation language (DML).

8. **B (External schema)**
   - Explanation: There can be multiple external schemas (user schemas/subschemas); there is only one schema (conceptual schema) and one internal schema.

9. **B (Conceptual schema)**
   - Explanation: A relational database schema is a relational schema, which belongs to the conceptual schema (schema/logical schema) among the three-level schemas and describes the global logical structure.

10. **A (Only one)**
    - Explanation: A database has only one conceptual schema (schema).

11. **B (Internal schema)**
    - Explanation: The internal schema is also called the storage schema and describes the physical storage method and organization form of data.

12. **A (Improve the data independence of programs)**
    - Explanation: The two-level mapping separates the external schema, schema, and internal schema, shields underlying changes, and improves data independence.

13. **D (Schema)**
    - Explanation: The schema (conceptual schema/logical schema) describes the global logical structure and characteristics of all data in the database.

14. **A (The two-level mapping between the three schemas)**
    - Explanation: Data independence is achieved through the two-level mappings between the three schemas; to ensure independence, the mappings should be modified rather than the schemas directly.

15. **B (Logical data independence)**
    - Explanation: When the schema changes while the external schema/application programs remain unchanged, this is logical independence.

16. **C (The user's application programs are independent of the data stored in the database on disk)**
    - Explanation: Physical independence means that user programs are independent of the physical data organization on disk; D describes logical independence.

17. **A (The mapping between schema and external schema)**
    - Explanation: The external schema/schema mapping guarantees logical independence: modifying this mapping adapts to schema changes.

18. **C (Schema changes, external schema and application programs remain unchanged)**
    - Explanation: Logical independence: when the schema changes, the external schema/application programs can remain unchanged.

19. **Database (database system)**
    - Explanation: Data management technology has gone through three stages: manual management, file systems, and database systems.

20. **Shareable (shared)**
    - Explanation: A database is a collection of related data stored in a computer for a long time, organized, uniformly managed, and shareable.

21. **Database management system (DBMS)**
    - Explanation: The DBMS is the most important software in a database system.

22. **Schema**
    - Explanation: The description of the database structure is called the database schema.

23. **Mapping (mapping)**
    - Explanation: The conversion of requests and results between the three schemas is performed through two-level mappings (external schema/schema, schema/internal schema).

24. **Schema**
    - Explanation: The schema reflects the data structure and its relationships and is relatively stable; an instance is the data at a certain moment and changes over time.

25. **Schema**
    - Explanation: Logical independence means modifying the schema without modifying the external schema and application programs.

26. **Logical independence**
    - Explanation: The external schema/schema mapping guarantees the logical independence of data and programs.

27. **Physical independence**
    - Explanation: The schema/internal schema mapping guarantees the physical independence of data and programs.

28. **√**
    - Explanation: An instance is the instantaneous data of the database at a particular moment; the schema is relatively stable, while instances change over time.

---

### Chapter 2 Relational Database Systems (30 questions)

1. **D (Entity-Relationship model)**
   - Explanation: The conceptual model models from the user's viewpoint; the E-R model (Entity-Relationship model) is commonly used.

2. **C (Many-to-one)**
   - Explanation: Looking from employee to department: each employee belongs to only one department, and multiple employees can belong to the same department, so employee→department is many-to-one; if asking department→employee, it is one-to-many.

3. **B (Key)**
   - Explanation: In the conceptual model, a key (code) identifies different entity values in the same entity set.

4. **C (Data definition)**
   - Explanation: The three elements of a data model are data structure, data manipulation, and data integrity constraints; data definition is not one of the three elements.

5. **B (Relational structure)**
   - Explanation: The relational model uses two-dimensional tables (relations) as its data structure.

6. **D (The most widely used data model at present is the object-oriented data model)**
   - Explanation: The most widely used model at present is the relational model, not the object-oriented data model.

7. **A (Hierarchical model)**
   - Explanation: The hierarchical model uses a tree structure to represent entities and the relationships between entities.

8. **B (The values of any two attributes in a relation cannot be completely the same)**
   - Explanation: The properties of a relation require columns to be homogeneous, column names to be different, rows/columns to be exchangeable, tuples not to be repeated, and components to be atomic; however, values of different attributes can be the same (for example, two students can have the same age).

9. **D (Relation)**
   - Explanation: The data structure of the relational data model is the relation (two-dimensional table).

10. **B (Entity type -> relation instance)**
    - Explanation: In the conceptual model, an entity type corresponds to a relation schema, an entity value (entity) corresponds to a tuple/relation instance; a key corresponds to a candidate key, an attribute corresponds to an attribute, and a relationship corresponds to a relation schema.

11. **C (60)**
    - Explanation: The cardinality of the Cartesian product = 3×4×5 = 60.

12. **C (Can consist of one or more attributes whose values can uniquely identify any tuple in the relation schema)**
    - Explanation: A candidate key is a set of attributes that can uniquely identify tuples and contains no redundant attributes; it can consist of one or more attributes.

13. **A (A foreign key does not necessarily have the same name as the corresponding primary key)**
    - Explanation: A foreign key is a set of attributes corresponding to the primary key of another relation; names are not required to be the same, only the domains must correspond.

14. **B (Non-primary attribute)**
    - Explanation: An attribute not contained in any candidate key is called a non-primary attribute.

15. **C ((Train number, date))**
    - Explanation: The same train number has different operation records on different dates; "train number + date" is needed to uniquely determine a record.

16. **D (Name)**
    - Explanation: Names may be duplicated and cannot uniquely identify a student; student number and ID number can uniquely identify a student; a single-apartment room number can also serve as a candidate key if it can be uniquely assigned.

17. **A (Employee number)**
    - Explanation: The employee number is unique, and each employee declares only one skill, so the employee number determines all attributes; hence the primary key is the employee number.

18. **D (Neither)**
    - Explanation: In I, part number 201 already exists (primary key duplication); in II, supplier number T11 does not exist in S (foreign key violation); in III, the color "green" is not within the allowed values (red, white, blue) (user-defined integrity violation).

19. **B (Only II)**
    - Explanation: In I, supplier S10 is referenced by row 312 of P and cannot be deleted under the restrict strategy; in II, Z01 is not referenced and can be deleted.

20. **A (Only I)**
    - Explanation: In I, changing S.Z01 to Z30 is allowed because no P row references Z01; in II, changing P.B01 to B02 fails because B02 does not exist in S, violating referential integrity and cannot be executed.

21. **A (Entity integrity)**
    - Explanation: The primary key is non-null and unique, which reflects entity integrity.

22. **C (User-defined integrity constraint)**
    - Explanation: The student number must be an 8-digit numeric string, which is a specific business rule and belongs to user-defined integrity.

23. **B (Foreign key)**
    - Explanation: Relationships between relations are defined and implemented through foreign keys (foreign codes).

24. **A (Entity integrity constraint)**
    - Explanation: Primary attributes are components of a candidate key and cannot be NULL; this is the entity integrity constraint.

25. **Data manipulation**
    - Explanation: Among the three elements of a data model, data structure describes static characteristics, and data manipulation describes dynamic characteristics (query, update).

26. **Attribute**
    - Explanation: In an E-R diagram, rectangles represent entities, diamonds represent relationships, and ellipses represent attributes.

27. **Null value (NULL)**
    - Explanation: Entity integrity requires that the primary attributes of a base relation cannot be NULL.

28. **Foreign code (foreign key)**
    - Explanation: Attribute D of A references primary key D of B, so D is a foreign code (foreign key) in A.

29. **Data structure**
    - Explanation: Data structure is the set of data object types and describes the static characteristics of the system.

30. **Null value (NULL)**
    - Explanation: Referential integrity rule: a foreign key value is either NULL or equal to some primary key value in the referenced relation.

---

### Chapter 2 Relational Database Systems (II) (30 questions)

1. **B (Intersection)**
   - Explanation: The five basic operations of relational algebra are union, difference, Cartesian product, selection, and projection; intersection is not a basic operation.

2. **C (Generalized Cartesian product)**
   - Explanation: Specialized relational operations include selection, projection, join, and division; the generalized Cartesian product belongs to traditional set operations. Note: the official answer of the original chapter test paper marks A (selection), which conflicts with the classification in the textbook/review outline (the review outline explicitly classifies σ selection, π projection, join, and ÷ division as "specialized operators", and × Cartesian product as a "set operator"); according to the textbook, it should be C.

3. **C (Division)**
   - Explanation: Traditional set operations include union, intersection, difference, and Cartesian product; division is a specialized relational operation.

4. **A (R-(R-S))**
   - Explanation: R∩S = R - (R - S).

5. **A (R1(A,B,C) and R2(A,B,C))**
   - Explanation: The union operation requires the two relations to be union-compatible: the same number of attributes and corresponding attributes with the same domains.

6. **C (C tuple)**
   - Explanation: R1={A,B}, R2={A,C}; R2-R1 removes A from R2 since it belongs to R1, leaving C.

7. **C ((1,2,3))**
   - Explanation: R-S retains tuples that are in R but not in S; only (1,2,3).

8. **A, B ((1,4,5), (6,4,3))**
   - Explanation: The common tuples of the two relations are (1,4,5) and (6,4,3).

9. **A, B, C, D (All)**
   - Explanation: R∪S is the set of all distinct tuples of the two relations: (1,2,3), (1,4,5), (6,4,3), (1,7,5).

10. **A (Selection)**
    - Explanation: Selection (σ) selects tuples (rows) that satisfy a condition.

11. **B (Less than or equal to)**
    - Explanation: Projection selects columns and then removes duplicate tuples; the number of result tuples cannot exceed the original number of tuples (≤).

12. **A**
    - Explanation: σB<5(R): the B values are 6, 5, 2, 4; taking the two rows with B<5, (7,2,3) and (4,4,3), gives A.

13. **C**
    - Explanation: π3,2(R) takes columns 3 and 2 and removes duplicates: (7,6), (3,2), (3,4), giving C.

14. **B (Common attributes)**
    - Explanation: Natural join requires the two relations to have common attributes; it joins on equality of the common attributes and removes duplicate columns.

15. **B (7 and 15)**
    - Explanation: R×S has number of attributes = 4+3 = 7, number of tuples = 3×5 = 15.

16. **D (Outer join)**
    - Explanation: Outer join (left/right/full outer join) also puts tuples discarded by natural join into the result, filling missing components with NULL.

17. **C (12)**
    - Explanation: The cardinality of the Cartesian product = 3×4 = 12.

18. **A (I and II)**
    - Explanation: I: first select Score>60 on SC, then naturally join with S, then project Sname; II: first naturally join, then select Score>60, then project. Selection can be pushed down before the join; the two are equivalent.

19. **D (θ join)**
    - Explanation: Selecting tuples from the Cartesian product of two relations whose attributes satisfy a certain condition is a θ join (conditional join).

20. **A (6)**
    - Explanation: R.B takes 2, 5, 8, and S.D takes 5, 7, 9; the number of B<D combinations: 2 pairs with 3, 5 pairs with 2, 8 pairs with 1, total 6.

21. **A (σF(R×S))**
    - Explanation: A join can be expressed by applying a selection operation to the Cartesian product: σF(R×S).

22. **A (R∞S C<E)**
    - Explanation: The result retains both R.B and S.B columns and keeps only combinations with C<E (5<7, 5<10, 6<7, 6<10, 8<10), that is, R⋈S and C<E.

23. **A (Full outer join)**
    - Explanation: To retain both students without accommodation and vacant beds, a full outer join is needed.

24. **A (R(A,B,C),S(B))**
    - Explanation: The division operation R÷S requires the attribute set of S to be a subset of the attribute set of R; only A satisfies this.

25. **A (π学号，课程号（选课）÷π学号（学生）)**
    - Explanation: "Courses taken by all students" uses division: the dividend is the projection of (学号,课程号) from 选课, and the divisor is the projection of all student numbers.

26. **A (π学号，课程号（选课）÷π学号（σ所在系='数学'(学生)）)**
    - Explanation: The divisor is changed to the set of student numbers of the mathematics department; the quotient is the course numbers taken by all mathematics department students.

27. **A**
    - Explanation: Select the PNO sets for S1 supplying J1 and S1 supplying J2 respectively, then take their intersection.

28. **A (ΠPNAME,COLOR,WEIGHT((ΠJNO,PNO(SPJ)÷ΠJNO(J))∞P)**
    - Explanation: First use division to obtain the part numbers used by all projects, then join with P to obtain name, color, and weight.

29. **A, B, C, D**
    - Explanation: The official answer of the chapter test is A, B, C, D. A joins the four tables and then selects; B first selects J and P respectively and then joins with SPJ and S (the original text "∞SPJΛ∞" is a typesetting typo and should be ⋈SPJ⋈); C first projects the target project and brake part numbers and then joins; D wraps an extra ΠSNO on top of C before projecting SNAME, which is redundant but the result is also correct, so it also holds. The explanation in that test paper is self-contradictory (on one hand marking ABCD, on the other saying B has a syntax error and D is redundant); according to the semantics of "can correctly query", all four are selected.

30. **A (ΠJNO(J)-ΠJNO(σCITY='天津'(S)∞SPJ∞σCOLOR='红'(P))）**
    - Explanation: First find the project numbers that use red parts from Tianjin suppliers, then subtract them from all project numbers. Note: expression C is logically equivalent; if it is a single-choice question, choose A according to the textbook standard.

---

### Chapter 3 Standard Language SQL for Relational Databases (35 questions)

1. **D (SQL is an independent language that cannot be embedded in high-level languages)**
   - Explanation: SQL can be used both independently and embedded in high-level languages such as C and Java (embedded SQL), so D is wrong.

2. **B (Data definition, data manipulation, data control)**
   - Explanation: SQL functions include data definition, data manipulation (including query), and data control; they do not include relational normalization.

3. **C (Data definition)**
   - Explanation: CREATE, DROP, and ALTER are statements of the data definition language (DDL).

4. **C (SELECT)**
   - Explanation: Data update includes INSERT, UPDATE, and DELETE; SELECT is data query.

5. **A, C (GRANT, REVOKE)**
   - Explanation: The question stem of the original chapter test paper indeed has only the four characters "as stated in the question" (a defect in the original paper; it cannot be completed), and the reference answer is A, C. From the options it can be inferred that the question tests the data control language: GRANT authorizes and REVOKE revokes; CREATE belongs to DDL and SELECT belongs to DQL. The original question stem is missing; this question is doubtful.

6. **A**
   - Explanation: In A, CREATE TABLE is spelled correctly, and CHECK and PRIMARY KEY are written legally; in B, PRIMAR is misspelled; in C, the column-level FOREIGN KEY lacks REFERENCES; in D, there are two PRIMARY KEYs and the foreign key reference is wrong.

7. **B (This attribute has a default value of '2020-01-01')**
   - Explanation: The statement adds a Year column (DATE type) to Product; DEFAULT specifies the default value; the attribute name is Year, not DATE, and its type is DATE, not a string.

8. **B (TeacherNO cannot be NULL)**
   - Explanation: NOT NULL requires non-null; UNIQUE requires uniqueness; it is not a PRIMARY KEY; INT does not allow 'T101'.

9. **D (ALTER TABLE)**
   - Explanation: Modifying the table structure uses ALTER TABLE.

10. **A (Create a DEFAULT constraint)**
    - Explanation: DEFAULT sets the default value "男" for the gender column; the column can be omitted when inserting data.

11. **B (DROP)**
    - Explanation: DROP TABLE deletes a table; DELETE deletes data.

12. **B (ALTER TABLE S DROP COLUMN Age)**
    - Explanation: Deleting a column uses ALTER TABLE ... DROP COLUMN.

13. **D (CHECK)**
    - Explanation: Restricting the range of a column value uses a CHECK constraint.

14. **A (Asterisk *)**
    - Explanation: SELECT * displays all attributes in the table.

15. **D (After renaming, express the new name in parenthesized form)**
    - Explanation: Renaming can use AS, a space alias, or SQL Server's "alias=column name" form; the parenthesized form is not a standard column alias form.

16. **D (COUNT(DISTINCT SNO))**
    - Explanation: With 20 rows, COUNT(*) and COUNT(non-null primary attribute) are both 20; COUNT(DISTINCT SNO) removes duplicates and may be less than 20.

17. **D (Set)**
    - Explanation: A relation/query result is a set of tuples (may contain multiple tuples).

18. **A (SELECT)**
    - Explanation: Projection corresponds to selecting columns in the SELECT clause.

19. **D (DISTINCT)**
    - Explanation: DISTINCT eliminates duplicate tuples.

20. **A, B, D (张田, 陈李田, 田丽华)**
    - Explanation: The pattern `%田_` means any characters before "田", and exactly one character after "田", i.e., it ends with "田 + one character"; only "田华" matches. 张田 and 陈李田 end with "田", and 田丽华 has two characters after "田"; none match. Note: the official answer of the chapter test marks only A and D, missing B (陈李田 is equally impossible); according to LIKE semantics, it should be A, B, D.

21. **C (COUNT(*))**
    - Explanation: COUNT(*) counts all rows and does not ignore NULL; SUM/MAX/AVG ignore NULL.

22. **C (ORDER BY)**
    - Explanation: ORDER BY sorts the query result.

23. **C (A IS NOT NULL)**
    - Explanation: Testing for null values must use IS NULL / IS NOT NULL; =NULL or <>NULL cannot be used.

24. **D (B LIKE '%h%')**
    - Explanation: Containing the character h uses LIKE with % on both sides.

25. **B ((C='C1' OR C='C2') AND D>10)**
    - Explanation: AND has higher precedence than OR, so the OR condition must be parenthesized.

26. **C (AGE=NULL)**
    - Explanation: Comparing with NULL should use IS NULL; `=NULL` is always UNKNOWN.

27. **A (<>ALL)**
    - Explanation: NOT IN is equivalent to <>ALL (not equal to all values in the subquery result).

28. **B ('%_W__')**
    - Explanation: The third letter from the end is W: W is followed by two characters `__`, W is preceded by at least one character `_`, and anything before that is `%`, i.e., `%_W__`.

29. **B ('aaa')**
    - Explanation: `_a%` requires the second character to be a; only aaa matches.

30. **B (2)**
    - Explanation: Rows with score>60: S1(80), S1(75), S3(90); DISTINCT student numbers are S1 and S3, 2 in total.

31. **B (WHERE SNAME LIKE '李%')**
    - Explanation: The surname "李" uses LIKE '李%'.

32. **A (IN)**
    - Explanation: =ANY is equivalent to IN.

33. **ADD phone**
    - Explanation: ALTER TABLE EMP ADD phone char(11); (ADD can be written as ADD COLUMN)

34. **'%庆%'**
    - Explanation: Name LIKE '%庆%' means the name contains "庆".

35. **班级 IS NULL**
    - Explanation: WHERE 班级 IS NULL

---

### Chapters 4 and 5 (14 questions)

1. **A (Security)**
   - Explanation: Security protects the database from data leakage, alteration, and destruction caused by unauthorized or illegal use.

2. **C (REVOKE UPDATE(XH) ON STUD FROM ZHAO)**
   - Explanation: Revoking privileges uses REVOKE privilege ON object FROM user; statement C is complete and correct.

3. **B (Illegal users)**
   - Explanation: Security control guards against illegal users and illegal operations; integrity constraints guard against semantically invalid and incorrect data.

4. **C (Post-event checking)**
   - Explanation: Audit logs record operations that have already occurred; auditing is a post-event checking and tracing mechanism.

5. **C (GRANT UPDATE(QTY) ON SPJ TO 李勇)**
   - Explanation: Column-level privileges are written in parentheses after UPDATE; do not put quotes around the user name (in T-SQL, 李勇 is a login name).

6. **D (Integrity control)**
   - Explanation: Integrity control ensures the correctness and validity of data and its semantics; access/security control prevents illegal access.

7. **C (User-defined integrity)**
   - Explanation: The specific business rule limiting the score column to 0–100 belongs to user-defined integrity.

8. **C (User-defined integrity constraint)**
   - Explanation: The student number must be an 8-digit numeric string, which is a user-defined domain/format constraint.

9. **C (A primary key constraint can be defined on a nullable field)**
   - Explanation: Primary key columns cannot be NULL, so "a primary key constraint can be defined on a nullable field" is wrong; a table can have only one primary key, which may consist of multiple columns.

10. **×**
    - Explanation: This statement describes security; integrity prevents semantically invalid and incorrect data from existing in the database.

11. **√**
    - Explanation: When inserting a tuple into a referencing table, if the foreign key value does not match a primary key in the referenced table (and is not NULL), the insertion should be rejected.

12. **×**
    - Explanation: Triggers can only be defined on base tables, not on views.

13. **×**
    - Explanation: Deletion/modification of the referenced table can also violate referential integrity (for example, deleting a referenced primary key from the referenced table); only queries cannot.

14. **√**
    - Explanation: MAC adds mandatory access control on top of DAC; its security level is higher than DAC.

---

### Chapter 6 Normalization Theory (22 questions)

1. **A (Data redundancy, data update, and data inconsistency)**
   - Explanation: Normalization theory mainly solves data redundancy, update anomalies, and data inconsistency.

2. **D (Data that should be inserted cannot be inserted)**
   - Explanation: Insertion anomaly means that due to unreasonable schema design, useful data that should be inserted cannot be inserted.

3. **A (Data that should not be deleted is deleted)**
   - Explanation: Deletion anomaly means that deleting some data also loses other information that should have been retained.

4. **B (Improve query speed)**
   - Explanation: Normalization theory solves redundancy, update anomalies, and inconsistency; it does not directly solve query speed (it may even increase joins).

5. **B (In every relation instance of R, if two tuples have equal X values, their Y values are also equal)**
   - Explanation: A functional dependency is a semantic constraint that holds for all legal instances of a relation schema, not an accidental phenomenon in a particular instance.

6. **C (3NF⊆2NF⊆1NF)**
   - Explanation: Normal forms are nested level by level: 3NF satisfies 2NF, and 2NF satisfies 1NF.

7. **C (R is in 3NF but not necessarily in BCNF)**
   - Explanation: No non-primary attributes → no partial/transitive dependency of non-primary attributes on keys → at least 3NF; however, non-key determinants may still exist among primary attributes, so it is not necessarily BCNF.

8. **D (R is in BCNF)**
   - Explanation: There is no functional dependency among A, B, C (only trivial dependencies); all determinants are candidate keys, so it is in BCNF.

9. **D (Within the scope of functional dependencies, insertion and deletion anomalies have been eliminated)**
   - Explanation: BCNF has eliminated insertion and deletion anomalies within the scope of functional dependencies (anomalies caused by multivalued dependencies require 4NF).

10. **D (BCNF)**
    - Explanation: On R(A,B), A→B, the candidate key is A; the determinants of all non-trivial functional dependencies are candidate keys, so the highest normal form is BCNF.

11. **D (AC)**
    - Explanation: F={A→B,C→B}; A and C do not determine each other; AC can determine A, B, C, and no proper subset can; the candidate key is AC.

12. **A (A)**
    - Explanation: F={A→B,C→B,B→C,B→D}: A→B→C, D, so A is a candidate key; C→B→D but cannot derive A. The candidate key is A.

13. **D (CD)**
    - Explanation: From D→A and A→E; also, since AC→B and C and A are already available, B can be derived; thus CD can derive all attributes A, B, C, D, E; neither proper subset C nor D can derive all attributes; the candidate key is CD.

14. **A (BE)**
    - Explanation: BE: B→C→D, and C, E derive A through CE→A, so BE derives all attributes; the other options contain redundant attributes or are incomplete.

15. **Functional dependency**
    - Explanation: The most important data dependency is functional dependency (the other type is multivalued dependency).

16. **Third (3NF)**
    - Explanation: On the basis of 2NF, every non-primary attribute is not transitively dependent on candidate keys, which is 3NF.

17. **Third (3NF)**
    - Explanation: All attributes are primary attributes, i.e., there are no non-primary attributes; naturally there is no partial/transitive dependency of non-primary attributes on keys, so it is at least 3NF.

18. **Third (3NF)**
    - Explanation: All attributes together form the candidate key (all-key); there are no non-primary attributes, so it satisfies at least 3NF (not necessarily BCNF).

19. **Second (2NF)**
    - Explanation: All candidate keys are single attributes, so there is no proper subset; hence no partial functional dependency of non-primary attributes on keys, so it is at least 2NF.

20. **BCNF (Boyce-Codd Normal Form)**
    - Explanation: Within the scope of functional dependencies, BCNF is the highest normalization level.

21. **Fully functionally dependent on any candidate key**
    - Explanation: 2NF: 1NF and every non-primary attribute is fully functionally dependent on candidate keys. The official answer of the chapter test is "fully functionally dependent on any candidate key", which has the same meaning.

22. **Technology, management, basic data**
    - Explanation: Database design: "three parts technology, seven parts management, twelve parts basic data".

---

### Chapter 7 Database Design (10 questions)

1. **B (Conceptual structure represented by an E-R diagram)**
   - Explanation: The result of conceptual structure design is a conceptual model, usually represented by an E-R diagram.

2. **C (E-R diagram)**
   - Explanation: An E-R diagram is a common tool for describing conceptual structure.

3. **C (Conceptual structure design stage)**
   - Explanation: Describing the information structure with an E-R diagram without involving computer representation belongs to the conceptual structure design stage.

4. **D (Conceptual structure design stage)**
   - Explanation: E-R diagrams are produced in the conceptual structure design stage.

5. **B (Same name with different meanings or different names with the same meaning)**
   - Explanation: Naming conflict refers to same name with different meanings or different names with the same meaning; attribute type/unit conflicts belong to attribute conflicts.

6. **D (Conceptual structure design stage)**
   - Explanation: E-R diagrams are tools used in the conceptual structure design stage.

7. **A (Attribute conflict)**
   - Explanation: The same attribute has different types in different sub-E-R diagrams (character type vs. integer type), which belongs to attribute conflict.

8. **C (Combination of the key of the M-side entity and the key of the N-side entity)**
   - Explanation: An M:N relationship is converted into an independent relation schema, and the candidate key is the combination of the keys of the entities on both sides.

9. **C (6)**
   - Explanation: Three entity types each convert to 1 relation schema (3), and three M:N relationships each convert to 1 relation schema (3), total 6.

10. **Structural**
    - Explanation: Conflicts when merging sub-E-R diagrams fall into three categories: attribute conflicts, naming conflicts, and structural conflicts.

---
