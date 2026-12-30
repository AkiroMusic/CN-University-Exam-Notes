# Chapter 1: Introduction to Database Systems

> This chapter mainly tests terminology, comparisons, and the three-level schema. Look at the examples first, then the textbook terms. Exam answers are written at the end of each section.

## 1. Why do we need databases?

Suppose the class monitor keeps student information in three Excel files: one for students, one for course enrollment, and one for grades. Zhang San moves dorms; his dorm has been copied into all three files, so it has to be changed three times. Miss one change and the data contradicts itself. Two people editing the file at the same time may overwrite each other. To find "students who have not enrolled in any course," you have to match up the lists by hand.

These are exactly the troubles databases aim to solve: put related data together, have one management software manage it by rules, and allow many programs and users to use it together.

**Exam phrasing**: A database (Database, DB) is a large collection of data stored in a computer for a long time, organized, and shareable.

Basic characteristics of a database: data is organized and stored according to a data model; it can be shared; redundancy is relatively low; data independence is relatively high; it is easy to extend. "Low redundancy" does not mean "absolutely no duplication."

A "database" is not some mysterious big machine. It can first be understood as: a group of interrelated tables organized by rules. This course mainly covers relational databases, so we start by understanding them through tables; the concept of a database itself is not limited to tables—there are other ways of organizing data, such as documents and key-value stores.

## 2. Don't mix up these four names

Continuing with the course enrollment system as an example:

| Name | In plain terms | Example in the course enrollment system |
| --- | --- | --- |
| Data | A record describing something | Student ID 1001, name Xiao Lin, grade 86 |
| Database (DB) | Where data is kept | All records in the Student, Course, and SC tables |
| Database Management System (DBMS) | Software that manages data | SQL Server, MySQL, Oracle |
| Database System (DBS) | The whole working environment | Data + DBMS + course enrollment program + the person who manages the database |

A piece of data also needs meaning for people to understand it. For example, seeing "86" alone, you don't know whether it is a grade or an age; once you know it is a "grade," that meaning is called the semantics of the data. Textbooks say data and semantics are inseparable.

A DBMS is like a very strict administrator: it receives requests to look up data, checks permissions, performs queries/inserts/updates/deletes, and helps save and recover data. It is the core software of a database system.

From the user's perspective, it mainly does four kinds of things: define tables and views (DDL); query, insert, modify, and delete data (DML); grant or revoke permissions (DCL); and back up, restore, and maintain the database.

The question bank has a fill-in-the-blank: "The main functions of a DBMS include data definition, ___, ___, and data security." The original exam answer recorded in the standard answer file is "data manipulation, data backup and recovery"; the review outline, however, classifies them as DDL, DML, DCL, and database maintenance. When filling in according to the original sentence, prefer the standard answer; when asked about functional categories, write DDL/DML/DCL and maintenance.

**Exam phrasing**: A DBMS is a layer of data management software located between users and the operating system. A complete database system includes the database, the DBMS, application programs, and the database administrator (DBA).

> The question bank has a fill-in-the-blank about "the three main components"; the standard answer writes database, DBMS, and application programs. When the question asks for the complete composition, add the DBA.

## 3. How did data management develop into databases?

Imagine three stages of how a school manages grades:

1. **Manual management**: paper records. Finding information is slow, and sharing among multiple people is inconvenient.
2. **File systems**: each program stores its own file. The program decides how the file is laid out and read. A student's information is easily duplicated, and programs easily get tied to the file format.
3. **Database systems**: the DBMS manages the data uniformly. Different programs can use the same data according to permissions, and the DBMS can check rules and handle concurrent operations by multiple people.

**Exam phrasing**: manual management → file systems → database systems.

A frequently tested list of four characteristics of database systems: structured data; high sharing, low redundancy, easy to extend; high data independence; uniformly managed and controlled by the DBMS.

Note: "low redundancy" does not equal "no duplication at all." Some duplication exists to establish links between tables; if a question says databases can avoid all duplication, mark it false.

Representatives of common models may also appear in multiple-choice questions: the hierarchical model is represented by IMS, the network model by DBTG, and the relational model is currently the most important and most commonly used model.

## 4. Data model: first figure out clearly what to record

The school course enrollment system needs to record: students, courses, which courses a student chose, and what grade they got. Organizing the real-world situation into a set of storable structures—that organizing method is called a **data model**.

A data model has three things:

| Question | Term | Course enrollment example |
| --- | --- | --- |
| What does the data look like? | Data structure | How many tables are used, what columns each table has |
| How can data be processed? | Data operation | Query, insert, modify, delete |
| Which data is not allowed to be filled in arbitrarily? | Integrity constraints | Grades cannot exceed 100; the student ID in an enrollment record must be a real student |

Remember the three words as: **structure, operation, constraints**. When a question asks for "the three elements of a data model," do not write "data definition."

### How the real world becomes tables

When designing a database, you usually follow this path:

`real-world situation → first draw a business relationship diagram → then split it into tables → then decide how the tables are stored on the machine`

- Real world: Xiao Lin enrolled in the database course.
- Conceptual model: draw "student," "course," "enrollment," and the relationships between them.
- Logical model: design tables such as Student, Course, and SC.
- Physical model: decide the actual storage method, such as data files, pages, and indexes.

### The three basic terms in an E-R diagram

An E-R diagram is a diagram that draws the objects and relationships in the business.

| Thing in the diagram | Name | Course enrollment example |
| --- | --- | --- |
| A category of things that needs to be recorded separately | Entity | Student, Course |
| Information about an entity | Attribute | Student ID, name, course name |
| Something that happens between entities | Relationship | A student enrolls in a course |

Graphical notation: rectangles for entities, ellipses for attributes, diamonds for relationships. For example, a grade belongs to the event "this student enrolled in this course," so the grade is an attribute of the "enrollment" relationship.

There are three kinds of relationships: 1:1 (one to one), 1:n (one to many), m:n (many to many). For example, one student can enroll in multiple courses, and one course can be enrolled in by many students; that is m:n.

### Three common data models

| Model | What the data looks like | Relationships it can express | Memory example |
| --- | --- | --- | --- |
| Hierarchical model | A tree | Mainly expresses 1:n | IMS; one department has multiple classes |
| Network model | A network | Can express m:n | DBTG; one person can join multiple clubs, and one club has multiple people |
| Relational model | One table after another | Uses tables to express entities and relationships | The most common relational databases today |

## 5. Basic terms in a table

Look at this Student table:

| Sno | Sname | Sdept |
| --- | --- | --- |
| 1001 | Xiao Lin | CS |
| 1002 | Xiao Zhou | Math |

| Textbook term | In plain terms |
| --- | --- |
| Relation | A table |
| Tuple | A row of records |
| Attribute | A column, such as Sname |
| Domain | The range of values allowed for a column, e.g. Ssex can be male or female |
| Component | The concrete value in a given row and column, e.g. Xiao Lin's Sdept is CS |
| Relation schema | The table's name and column names, i.e. the table's design description, such as Student(Sno, Sname, Sdept) |

## 6. Three-level schema: the same data can have different views

In the course enrollment system, students only need to see "my courses and grades," teachers need to see "the whole class's grades," and administrators need to see the complete student and course information. Everyone uses the same system, but sees different content. Databases use three levels to describe this situation:

| Level | In plain terms | Course enrollment example | Count |
| --- | --- | --- | --- |
| External schema (user schema) | The part seen by a certain kind of user | Students see their own grades; teachers see class grades | Can be multiple |
| Schema (logical schema) | What tables the whole database has and how tables relate to each other | The overall design of Student, Course, SC | One |
| Internal schema (storage schema) | What structure on disk the data is actually stored in | Data files, pages, indexes | One |

### Two mappings and two independences

A "mapping" can first be thought of as a conversion description between two levels. Databases rely on these descriptions to shield upper levels from changes in lower levels.

| Which level changed? | Which mapping helps convert? | Exam name | Plain explanation |
| --- | --- | --- | --- |
| The schema changed, e.g. the logical design of a table changed | External schema / schema mapping | Logical data independence | By adjusting external views, user programs try to stay unchanged |
| The internal schema changed, e.g. file location or index changed | Schema / internal schema mapping | Physical data independence | The table design and programs try to stay unchanged |

**Exam-room memory aid**: external-schema pairs with logical; schema-internal pairs with physical. One database can have multiple external schemas, but only one schema and one internal schema.

### Schema and instance

- **Schema**: the database's design description, e.g. what columns the Student table has. Changes are infrequent.
- **Instance**: which students are actually in the table right now. The instance changes when students enroll or leave.

## 7. How to answer this chapter's questions

| How the question is asked | Standard answer | Why |
| --- | --- | --- |
| The core software of a database system | DBMS | It is responsible for managing data and executing operations |
| Where the DBMS is located | Between users and the operating system | This is the exact sentence from the course slides definition |
| The three stages of data management | Manual, file system, database system | Write them in development order |
| The three elements of a data model | Data structure, data operation, integrity constraints | Remember "what it looks like, what it can do, what cannot be filled in arbitrarily" |
| The logical structure of all data | Schema | It describes the whole database |
| The physical storage method | Internal schema | It describes how data is stored on the machine |
| One database can have multiple what | External schemas | Different users can see different parts |
| Schema changes, application programs can stay unchanged | Logical independence | The external schema/schema mapping helps adjust |
| Internal schema changes, schema can stay unchanged | Physical independence | The schema/internal schema mapping helps adjust |
| Databases avoid all duplication | False | They can only reduce redundancy, not eliminate all duplication |

## Supplementary multiple-choice questions from the question bank

The chapter test question bank also asked about general characteristics of NoSQL: it is often used in scenarios where a fixed table structure is unsuitable and the data is relatively flexible. According to that question bank's options, choose "suitable for handling semi-structured/unstructured data." This point is not in the main exam-point list of the review outline, so its priority is lower than relational database fundamentals.

## The four most confusing things in this chapter

1. DB is data, DBMS is software, DBS is the whole system.
2. The external schema is the part shown to users, the schema is the global table design, and the internal schema is the actual storage method.
3. External/schema corresponds to logical independence; schema/internal corresponds to physical independence.
4. A relation is a table, a tuple is a row, and an attribute is a column.
