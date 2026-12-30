# Chapter 2: Relational Model and Relational Algebra

> This chapter has two kinds of questions: basic terms for tables, and relational algebra computations. Relational algebra questions often ask for "students in a department," "people who did not enroll in any course," and "people who enrolled in all courses"; the method and answer for each type is given directly below.

## 1. First get the terms for a "table" straight

Look at an enrollment table SC:

| Sno | Cno | Grade |
| --- | --- | ---: |
| 1001 | C01 | 86 |
| 1001 | C02 | 91 |
| 1002 | C01 | 78 |

- The whole table is called a **relation**.
- Each row is called a **tuple**, e.g. "1001, C01, 86" is an enrollment record.
- Each column is called an **attribute**, e.g. Sno is the student ID column.
- The content in each cell is called a **component**, e.g. the grade 86 in the first row.
- The range of values allowed in a column is called a **domain**. For example, the grade domain can be defined as 0 to 100.
- How many columns a relation has is called its **degree**; how many rows it has is called its **cardinality**. When the outline says "the cardinality of a domain," it means how many different values that domain has; be clear about whether the cardinality refers to a relation or a domain.

The mathematical description of a relation: first combine all possible values of each column, then pick out the rows that actually exist from those combinations; these rows form the relation. The three columns each have different value ranges, so a row of data is formed by taking one value from each of the three ranges.

The Cartesian product lists all possible combinations. If two domains have 3 and 4 values respectively, there are 3×4=12 combinations; if three domains have 3, 4, and 5 values, the number of combinations is 3×4×5=60. That is, the cardinality of a Cartesian product equals the product of the cardinalities of the domains.

The design description of a relation is called a **relation schema**, e.g. `Student(Sno, Sname, Sdept)`. The formal textbook notation is `R(U,D,DOM,F)`: R is the table name, U is the set of column names, D is the value ranges of these columns, DOM specifies which range each column uses, and F is the rules that must hold between columns. For beginners, it is enough to read "table name (column names...)."

A relation can be: a base table that actually stores data; a query table computed temporarily by a query; or a view table defined on top of other tables.

## 2. The six rules for tables

The relational model treats a table as a set, so there are several rules:

1. Values in the same column must belong to the same category. A grade column cannot have a number in one row and an address in another.
2. Two columns can use the same kind of value, but their column names must differ. For example, "student ID" and "course ID" are both numbers, but they still cannot be given the same name.
3. The order of rows does not matter.
4. The order of columns does not matter.
5. Every record in a relation must be distinguishable by a candidate key; there cannot be two records with the same candidate key, so there cannot be completely duplicate rows either.
6. A single cell holds only one value. For example, in the enrollment table you cannot write "C01, C02" in a single Cno cell; it should be split into two rows.

Rule 6 is also called "components must be atomic."

## 3. Which is the primary key, which is the foreign key?

Suppose the Student table has Sno (student ID) and Sname (name); the Course table has Cno (course ID) and Cname (course name); the SC table records who enrolled in which course.

- **Candidate key**: the fewest columns with which a row can be uniquely identified. In Student, Sno uniquely identifies a student, so Sno is a candidate key.
- **Primary key**: the designer picks one candidate key as the official identifier. Student's Sno can serve as the primary key.
- **Foreign key**: a primary key from another table stored in this table, used to establish a link between the two tables. SC.Sno must correspond to Student.Sno, and SC.Cno must correspond to Course.Cno.

The primary key of SC is usually `(Sno, Cno)`: one student can enroll in multiple courses, and one course can have many students, so only by looking at the student ID and course ID together can you identify an enrollment record.

A relation can have multiple candidate keys, but only one can be chosen as the primary key. A foreign key is not required to be unique, and it can be empty (if the column allows nulls).

## 4. Three kinds of integrity: three mistakes that are not allowed

| Rule name | In plain terms | Example | SQL keyword |
| --- | --- | --- | --- |
| Entity integrity | Every record needs its own identity number, with no duplicates or blanks | A student ID cannot repeat and cannot be empty | PRIMARY KEY |
| Referential integrity | You cannot reference a person or thing that does not exist at all | The enrollment table has student ID 9999, but Student has no 9999 | FOREIGN KEY / REFERENCES |
| User-defined integrity | Restrictions defined by the business itself | Grade 0–100; age greater than 0 | CHECK, NOT NULL, etc. |

If an exam asks "what is a foreign key for," answer: to establish reference relationships between tables and guarantee referential integrity.

## 5. Relational algebra: symbols for operating on tables

Relational algebra can be understood as "writing the table operations you want to do in mathematical symbols."

| Symbol | Name | What it does | What it resembles in Excel |
| --- | --- | --- | --- |
| `σ` | Selection | Picks rows that satisfy a condition | Filter |
| `π` | Projection | Keeps only the specified columns, keeping one copy of duplicate rows | Hide other columns, remove duplicates |
| `∪` | Union | Combines the rows of two tables with the same structure | Merge lists |
| `−` | Difference | Keeps rows that are in the first table but not in the second | All minus already chosen |
| `∩` | Intersection | Keeps only rows that appear in both tables | Common part of two lists |
| `×` | Cartesian product | Pairs every row of A with every row of B | All possible combinations |
| `⋈` | Join | Combines corresponding rows of two tables by common information | Look up matches by student ID |
| `÷` | Division | Finds people who satisfy every item in the right-hand list | Find people who enrolled in all courses |

Memory aid: `σ` looks at conditions to pick rows; `π` looks at column names to keep columns. The subscript under the symbol is the condition or the column names.

The five most basic query operations in relational algebra are selection, projection, union, difference, and Cartesian product; join, intersection, and division are also often used in questions. Relational operations also include updates: insert, delete, modify. Union and difference can only be used on two tables with corresponding structures: the same number of columns, and columns in corresponding positions must be comparable.

## 6. Two small tables, four operations worked out on the spot

Student:

| Sno | Sname | Sdept |
| --- | --- | --- |
| 1001 | Xiao Lin | CS |
| 1002 | Xiao Zhou | Math |
| 1003 | Xiao Wu | CS |

SC:

| Sno | Cno |
| --- | --- |
| 1001 | C01 |
| 1002 | C01 |

### Selection: pick rows that satisfy the condition

"Only Computer Science students":

`σ_Sdept='CS'(Student)`

The result is the two rows for Xiao Lin and Xiao Wu, still keeping all three columns Sno, Sname, Sdept.

### Projection: keep only the specified columns

"Only look at student ID and name":

`π_Sno,Sname(Student)`

The result keeps only Sno and Sname. Projection removes completely duplicate rows.

### Difference: all students minus students with enrollment records

`π_Sno(Student) − π_Sno(SC)`

The student IDs in Student are 1001, 1002, 1003; those in SC are 1001, 1002; the difference is 1003. This is the student who did not enroll in any course.

### Join: combine by matching student IDs

Both Student and SC have Sno. Combining rows where Sno matches on both sides tells you the student's name and the course they enrolled in.

The natural join symbol is `⋈`. It matches on attributes with the same name on both sides, and keeps only one copy of the duplicate Sno column.

## 7. Four fixed relational algebra question types

The following uses three tables:

- Student(Sno, Sname, Sdept)
- Course(Cno, Cname)
- SC(Sno, Cno, Grade)

### Type 1: Query the student IDs and names of Computer Science students

First filter for the CS department, then keep only student ID and name:

`π_Sno,Sname(σ_Sdept='CS'(Student))`

### Type 2: Query the names of students who enrolled in "Database Principles"

The course name is in Course, the student name is in Student, and SC in between links the two:

`π_Sname(Student ⋈ SC ⋈ σ_Cname='数据库原理'(Course))`

Order for solving: first find the course → join to SC by course ID → join to Student by student ID → display only the name.

### Type 3: Query the student IDs of students who did not enroll in any course

All students minus students already appearing in the enrollment table:

`π_Sno(Student) − π_Sno(SC)`

### Type 4: Query the student IDs of students who enrolled in all courses

Write the answer as:

`π_Sno,Cno(SC) ÷ π_Cno(Course)`

Why division? The left side is the records of "who enrolled in which course"; the right side is the list of "all courses." The student IDs left after division are people who, for every course on the right, have an enrollment record on the left.

## 8. Work through one division example

All courses are C01 and C02. The enrollment records are as follows:

| Sno | Cno |
| --- | --- |
| 1001 | C01 |
| 1001 | C02 |
| 1002 | C01 |
| 1003 | C01 |
| 1003 | C02 |

Check each person:

- 1001 has C01 and C02: keep.
- 1002 has only C01, missing C02: eliminate.
- 1003 has C01 and C02: keep.

Result: 1001, 1003. In a division question, the right side always holds the list of "all objects," such as all courses or all books.

## 9. Differences between selection, projection, and join

| What the question wants | What to use | What the result looks like |
| --- | --- | --- |
| Records satisfying a condition | Selection `σ` | Fewer rows, columns unchanged |
| A few specified pieces of information | Projection `π` | Fewer columns, duplicate rows removed |
| Information from one table plus another | Join `⋈` | Corresponding rows of two tables combined |
| People who did not do something | Full set minus those who did | Difference `−` |
| People who did everything | Compare against the complete list | Division `÷` |

Joins usually use common columns. For a natural join, first find the columns with the same name in both tables; if there is no common column, natural join cannot match, and the result is equivalent to pairing all rows of both tables.

## 10. Quick answer reference for this chapter

| How the question is asked | Answer |
| --- | --- |
| A relation cannot have completely identical tuples | True |
| Can values in two columns come from the same type/domain? | They can come from the same domain, but the column names must differ |
| How to compute the number of rows in a Cartesian product | Rows in left table × rows in right table |
| Pick rows from a table by condition | Selection `σ` |
| Pick a few columns from a table | Projection `π` |
| Combine two tables by a common column | Natural join `⋈` |
| Find people who did not enroll in any course | All student IDs − student IDs in the enrollment table |
| Find people who enrolled in all courses | Enrollment relation ÷ all course IDs |
| Can a primary key be empty | No |
| Can a foreign key have duplicates | Yes |
