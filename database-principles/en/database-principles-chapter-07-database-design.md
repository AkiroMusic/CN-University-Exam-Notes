# Chapter 7: Database Design

> The comprehensive question in this chapter is "read the problem description, draw an E-R diagram, then rewrite the diagram as tables." First figure out what things are in the problem and what relationships occur between them.

## 1. What is database design actually doing?

Someone wants to build a library borrowing system. Before writing SQL, you need to answer: do we need to record readers? What information does a book have? Who borrowed which book? Where is the borrowing date recorded?

Asking the requirements clearly, drawing the business relationships, splitting them into tables, and then deciding how the tables go into the database—this whole set of work is database design.

Exam-room definition: For an application, design appropriate logical table structures and physical storage methods so the database can effectively store and manage data and satisfy users' needs to query and process data. The goal is to provide users and applications with a usable information foundation and a relatively efficient operating environment.

You can think of it as renovating a house: first ask what the people living there need, then draw a floor plan, then decide on walls and rooms, and finally choose materials and build. The six stages of database design are:

| Order | Stage name | In plain terms | Main result in the course |
| --- | --- | --- | --- |
| 1 | Requirements analysis | Ask clearly what needs to be recorded, what needs to be queried, and who can query | Requirements specification, data dictionary |
| 2 | Conceptual structure design | First draw the objects and relationships in the business, ignoring the specific database | E-R diagram |
| 3 | Logical structure design | Turn what is in the diagram into one relational table after another | Relation schemas |
| 4 | Physical structure design | Decide how data is stored on disk and whether indexes are needed | Storage structures, indexes |
| 5 | Database implementation | Actually create tables, load data, and test | The established database |
| 6 | Operation and maintenance | Back up, repair, check security, tune performance | Daily DBA work |

Multiple-choice questions must distinguish: drawing an E-R diagram is **conceptual design**; turning an E-R diagram into tables is **logical design**; deciding indexes and storage methods is **physical design**.

The slides also give the database design slogan "three parts technology, seven parts management, twelve parts foundational data," meaning foundational data and management are also very important. Another characteristic is that structural design (how tables are organized) must be considered together with behavioral design (how programs use them). Common method names include the New Orleans method, the E-R model, the 3NF method, and UML; the question bank mainly tests E-R diagrams and which stage things belong to.

## 2. Requirements analysis and the data dictionary

Requirements analysis is not writing SQL right away, but first confirming with users:

- What information needs to be recorded? (Information requirements)
- What do users want to do with the data? (Processing requirements)
- Who can see it, and which values cannot be filled in arbitrarily? (Security and integrity requirements)

Structured Analysis (SA) is an analysis method that starts with the whole system and then decomposes it layer by layer into smaller functions; you can understand it as "look at the big picture first, then break down the details."

A **data dictionary** is the "manual for the data," not the business data itself. For example, it says the Student table has two columns, Sno and Sname, Sno is a character type, and Sname is at most 20 characters.

The data dictionary is established during the requirements analysis stage; its contents include data items, data structures, data flows, data stores, and processing procedures.

## 3. E-R diagram: first draw the people and things in the business

An E-R diagram uses three shapes:

- Rectangle: an object that needs to be recorded separately, called an entity (for example, reader, book).
- Ellipse: information about the object itself, called an attribute (for example, name, book title).
- Diamond: something that happens between objects, called a relationship (for example, a reader borrows a book).

Example: library borrowing system.

```text
[Reader] —— ◇Borrow◇ —— [Book]
  |                       |
  ├─ ReaderNo (primary key)  ├─ BookNo (primary key)
  ├─ Name                    ├─ Title
  └─ Phone                   └─ Author

On the Borrow relationship: BorrowDate, ReturnDate
```

On an actual exam paper, draw with rectangles, ellipses, and diamonds; the above is a text sketch. Underline primary key attributes. Attributes on a relationship should be drawn near the diamond.

### How to tell 1:1, 1:n, and m:n?

Ask yourself: "How many objects on the right can one object on the left link to? How many objects on the left can one object on the right link to?"

| Example | Relationship type | Why |
| --- | --- | --- |
| A student has only one current campus card, and a card belongs to only one student | 1:1 | At most one on each side |
| A department has many students, and a student is in only one department | 1:n | Department to student is one-to-many |
| A student enrolls in many courses, and a course also has many students | m:n | Both sides can have many |
| A doctor treats many patients, and a patient may also see many doctors | m:n | Both sides can have many |

Grades, purchase dates, quantities, and diagnosis results are usually information produced when "this relationship" happens, so they belong to the relationship, not to some fixed entity.

If a field also needs to record multiple attributes of its own, or needs to have relationships with other entities, it is usually not suitable to treat it as just an ordinary attribute; it may need its own entity. For example, if "address" also needs to record country, province, city, and postal code, it may be promoted to an entity.

### Three types of conflicts when merging multiple E-R diagrams

After several groups each finish drawing their local E-R diagrams, check the following when merging them:

| Conflict | In plain terms | Example |
| --- | --- | --- |
| Naming conflict | Same name but different meaning, or same meaning but different names | Both groups use "number": one means student number, the other means course number |
| Attribute conflict | The data type, range, or unit of the same attribute is inconsistent | One group writes student number as character type, the other writes it as integer type |
| Structural conflict | The same object is drawn as different things in different diagrams | One group treats "address" as an attribute, the other builds address as an independent entity |

## 4. How does an E-R diagram become relational tables?

### Remember three rules first

| Relationship in the diagram | How to turn it into tables | Example |
| --- | --- | --- |
| Entity | One entity makes one table | Reader → Reader table |
| 1:n relationship | Usually put the primary key of the "one" side into the "many" side as a foreign key | One department has many students: put DepartmentNo into Student |
| m:n relationship | Must create a new middle table holding both primary keys and relationship attributes | Student course enrollment: SC(Sno,Cno,Grade) |

A 1:1 relationship can be made into an independent table, or merged into either end. If the question asks to state the merge location, answer "either end." Therefore, 3 entities plus 3 m:n relationships convert at minimum to 3 entity tables + 3 relationship tables, 6 tables total.

### Complete example: the bookstore problem

Problem: A book has book number, title, author, publisher, and price; a reader has reader number, name, gender, and phone. One reader can buy many books, and one book can also be bought by many readers; record the purchase date and quantity.

**Step 1: find the entities**: Book, Reader.

**Step 2: find the attributes**: Book's book number, title, author, publisher, price; Reader's reader number, name, gender, phone.

**Step 3: determine the relationship**: Reader and Book are m:n; the relationship is called "Purchase." Purchase date and quantity hang on the Purchase relationship.

**Step 4: convert to relation schemas**:

- Book(**BookNo**, Title, Author, Publisher, Price)
- Reader(**ReaderNo**, Name, Gender, Phone)
- Purchase(**ReaderNo**, **BookNo**, PurchaseDate, Quantity)

In the Purchase table, ReaderNo is a foreign key referencing Reader's reader number; BookNo is a foreign key referencing Book's book number. Usually (ReaderNo, BookNo) is the primary key of Purchase. If the same reader can repeatedly buy the same book at different times, the date or a purchase serial number also needs to be added to the primary key to distinguish the two purchases.

## 5. Conversion methods for other problems

### Student course enrollment

- Student(**Sno**, Sname, Ssex, Sage, Sdept)
- Course(**Cno**, Cname, Credit, Cpno)
- SC(**Sno**, **Cno**, Grade): primary key (Sno,Cno); Sno points to Student, Cno points to Course.

A course's prerequisite is a self-relationship between courses: a course can have one prerequisite, and a course may also be a prerequisite for many courses. In the table, `Cpno` points to `Course(Cno)`, so it is Course's self-referencing foreign key.

Teacher teaching is also an exam question type: teacher and course are m:n, so the teaching relationship needs an independent table, for example `TC(Tno,Cno,Term)`, where Tno references teacher, Cno references course, and Term (the term in which the course is offered) is a relationship attribute. The reference answer writes this relation schema but does not clearly mark its primary key; by general modeling thinking, `(Tno,Cno,Term)` can be used to distinguish course offering records in different terms. If a teacher can still teach multiple classes for the same course in the same term, a class number or offering ID is also needed.

### Hospital treatment

- Doctor(**StaffNo**, Name, Title, Department)
- Patient(**RecordNo**, Name, Gender, Age)
- Treat(**StaffNo**, **RecordNo**, **DiagnosisDate**, DiagnosisResult)

Treatment is an m:n relationship, so it needs its own table; StaffNo and RecordNo are foreign keys. The same doctor may treat the same patient multiple times on different dates, so the question bank answer puts DiagnosisDate in the primary key to avoid mistaking two treatments for one record.

### Library borrowing

- Reader(**Rno**, Rname, Rsex, Rdept)
- Book(**Bno**, Bname, Author, Price)
- Borrow(**Rno**, **Bno**, BorrowDate, ReturnDate)

Borrow's Rno and Bno are foreign keys pointing to Reader and Book respectively. The reference answers for mock tests 3 and 4 use `(Rno,Bno)` as the primary key; the problem treats borrowing time as an attribute but does not set up multiple records for the same reader repeatedly borrowing the same book. If a real system needs to record repeated borrowings, a borrow date or serial number must be added.

### Splitting a table: split by row, or split by column?

Sometimes a table is too large and the designer splits it into several tables:

- Horizontal decomposition: split by row. For example, store 2025 orders and 2026 orders separately. Each table has the same columns, different rows.
- Vertical decomposition: split by column. For example, put Student's student number and name in one table, and less frequently used detailed information in another table. Each table has different columns, and they can be joined back later using the student number.

For the exam, remember: horizontal splits rows, vertical splits columns.

## 6. Physical design and subsequent maintenance

Logical design determines "which tables and columns exist." Physical design further determines: where tables are placed, how they are stored, and whether indexes should be built for frequently queried columns. When evaluating a physical plan, mainly look at how much time queries/updates take and how much storage space is used.

After the database is built, it must also be maintained: backup and recovery, security and integrity control, checking and improving performance, and reorganizing data when necessary. These are mainly the DBA's responsibility.

## 7. Common answers to this chapter's question bank

| How the question is asked | Answer |
| --- | --- |
| How many stages does database design have | 6 |
| Which stage does the data dictionary belong to | Requirements analysis |
| What is a data dictionary | Descriptive information about the data in the database, i.e. metadata, not the data itself |
| What diagram is commonly used in conceptual design | E-R diagram |
| Which stage is drawing an E-R diagram | Conceptual structure design |
| Which stage is converting an E-R diagram to relation schemas | Logical structure design |
| How to convert an m:n relationship | Create a separate relation table with both primary keys plus relationship attributes |
| Which side does a 1:n relationship merge into | The n side (the many side) |
| Which side does a 1:1 relationship merge into | Either end |
| E-R diagram shapes | Rectangle entity, ellipse attribute, diamond relationship |

## Check each item when answering this chapter

1. Have all entities in the problem statement been drawn?
2. Are each entity's attributes complete? Is the primary key marked?
3. Is the relationship type 1:1, 1:n, or m:n?
4. Are relationship attributes such as dates, grades, and quantities placed on the relationship?
5. After converting to tables, are primary keys and foreign keys clearly written?
