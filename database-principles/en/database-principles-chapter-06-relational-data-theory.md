# Chapter 6: Functional Dependencies and Normal Forms

> This chapter's title sounds abstract, but the actual problem is very concrete: if the same fact is copied too many times in one table, will a change be missed? Will some information be deleted along with something else? Asking you about functional dependencies and normal forms is checking these problems.

## 1. First look at a large table that easily goes wrong

Suppose one table puts students, courses, department heads, and grades all together:

| Student ID | Name | Department | Department Head | Course ID | Grade |
| --- | --- | --- | --- | --- | ---: |
| 1001 | Xiao Lin | Computer Science | Teacher Wang | C01 | 86 |
| 1001 | Xiao Lin | Computer Science | Teacher Wang | C02 | 91 |
| 1002 | Xiao Zhou | Computer Science | Teacher Wang | C01 | 78 |

What happens?

- Xiao Lin's name and department are copied twice; the more students in the department, the more times the department head is copied.
- When the department head changes, many rows must be changed; miss one row and two department heads appear in the table.
- If a course has no one enrolled yet, there may be nowhere to record that course's information.
- If you delete a student's last enrollment record, the student's information is deleted along with it.

These are called data redundancy and insertion, deletion, and update anomalies. Normalization is splitting data into more suitable tables so there is less duplication and fewer errors.

## 2. Functional dependency: knowing one value, can you determine another?

Suppose the school rules that each student ID belongs to only one student. Then knowing Sno=1001 determines the name is Xiao Lin. Write it as:

`Sno → Sname`

The arrow is read as "determines." This does not mean the database will automatically compute the name; it means that by business rules, one Sno should not correspond to two different names.

Now look at enrollment: knowing only Sno, you do not know which course the student enrolled in; knowing only Cno, you also do not know a certain student's grade. But knowing Sno and Cno together, you can determine the Grade of this enrollment record:

`(Sno, Cno) → Grade`

The left side can be one column, or several columns together.

| Textbook term | In plain terms | Example |
| --- | --- | --- |
| Functional dependency | Once the left-side values are determined, the right-side value is determined | Sno → Sname |
| Trivial dependency | The right side is already contained in the left side, providing no new information | (Sno,Cno) → Sno |
| Full dependency | All left-side columns must be taken together to determine the right side | (Sno,Cno) → Grade |
| Partial dependency | Taking only part of the left side is enough to determine the right side | (Sno,Cno) → Sname, because Sno alone is enough |
| Transitive dependency | It takes a detour through an intermediate step to determine | Sno → Sdept, Sdept → DeptHead, so Sno can indirectly determine DeptHead |

Questions also ask "what rule derives A→C from A→B and B→C": the answer is the **transitivity rule**. The other two common inference rules are:

- Reflexivity: if the right-side attributes are already contained in the left side, then the left side determines the right side, e.g. (Sno,Cno)→Sno.
- Augmentation: if X determines Y, then after adding the same set of columns to both sides it still holds, e.g. if X→Y, then XZ→YZ.
- Transitivity: if X determines Y and Y determines Z, then X determines Z.

A "candidate key" is the minimum set of attributes that can uniquely identify a row. In the Student table, usually Sno is enough; in the SC table, usually Sno and Cno are needed together.

## 3. Names of keys

| Term | In everyday words | Example |
| --- | --- | --- |
| Superkey | Can identify a row, possibly carrying unnecessary columns | Sno can identify a student; Sno+name also can, but name is redundant |
| Candidate key | Can identify a row and no column can be removed further | Sno |
| Primary key | One candidate key chosen as the official identifier | The designer chooses Sno as Student's primary key |
| Prime attribute | An attribute belonging to at least one candidate key | Sno, Cno |
| Non-prime attribute | An attribute belonging to no candidate key | Grade |
| Foreign key | A value in this table that must correspond to a primary key in another table | SC.Sno corresponds to Student.Sno |

A table may have several candidate keys, but only one can be chosen as the primary key. The keyword for a candidate key is "minimum": if a question says "the minimum set of attributes that uniquely identifies a tuple," answer candidate key.

### Given functional dependencies, how to find candidate keys?

First ask "can these columns together determine all columns?" Write down the columns that can be determined one by one until no new column can be added.

Example: R(A,B,C), with rules A→B and B→C.

1. Start from A, holding `{A}`.
2. A determines B, add B, now `{A,B}`.
3. B determines C, add C, now `{A,B,C}`.
4. A determines all attributes, so A is a key; A has only one column and cannot be shrunk further, so it is a candidate key.

The set of all attributes derivable "starting from X" is formally called the attribute closure of X, written X⁺. Questions use it to check "can it determine all columns."

Now a composite key example: R(A,B,C), F={A→B, C→B}. Neither A nor C appears on the right side of any dependency, so they cannot be derived from other columns; a candidate key must contain both A and C. Compute AC⁺: A and C determine B, so AC⁺={A,B,C}. Removing either A or C means not all columns can be determined, so the candidate key is AC.

## 4. Normal forms: check whether a table has unreasonable duplication

Normal forms are standards for organizing relational tables. The higher the level, the stricter the restrictions usually are:

`1NF → 2NF → 3NF → BCNF → 4NF → 5NF`

If a table satisfies BCNF, it definitely also satisfies 3NF, 2NF, and 1NF; the reverse is not necessarily true. 4NF and 5NF are higher-level organization standards; the course slides require knowing their position in the hierarchy; the main normal-form calculations in this set of mock papers focus on 1NF to BCNF.

### 1NF: one value per cell

Wrong example: writing "C01, C02" in one Cno cell. The database does not know whether this is one value or two, making queries and modifications troublesome.

Correct approach: split into two rows, one course per row.

**Exam phrasing**: Every component is an indivisible data item.

### 2NF: with a composite primary key, do not rely on only half of it

Consider a large enrollment table with primary key `(Sno, Cno)`:

| Sno | Cno | Sname | Cname | Grade |
| --- | --- | --- | --- | ---: |
| 1001 | C01 | Xiao Lin | Database | 86 |
| 1001 | C02 | Xiao Lin | Operating Systems | 91 |

- The grade Grade requires knowing both "who" and "which course," so it depends on the whole primary key `(Sno,Cno)`.
- The name Sname only needs Sno to be determined, not Cno.
- The course name Cname only needs Cno to be determined, not Sno.

Name and course name depend on only part of the composite primary key, called **partial dependency**. If this exists, the relation is not in 2NF.

How to fix: split into Student(Sno,Sname), Course(Cno,Cname), SC(Sno,Cno,Grade).

**Exam phrasing**: A relation is in 2NF only if it is in 1NF and every non-prime attribute is fully functionally dependent on the candidate key.

If the candidate key has only one column, there is no "part" to split, so there is no partial dependency, and the 2NF gate passes automatically.

### 3NF: non-prime attributes should not need a middleman to be determined

Suppose a table has Sno, Sdept, DeptHead:

- The student ID determines which department the student belongs to: `Sno → Sdept`.
- The department determines the department head: `Sdept → DeptHead`.
- So the student ID can indirectly determine the department head.

DeptHead is not directly determined by the student ID, but goes through Sdept one step; this is called **transitive dependency**. The department head repeats in every student row, and it is easy to miss a change when the head changes.

How to fix: the student table stores only Sno and Sdept; then a department table stores Sdept and DeptHead.

**Exam phrasing**: On the basis of 2NF, a relation is in 3NF only if there is no transitive dependency of non-prime attributes on the candidate key.

### BCNF: if an attribute determines others, its left side must itself be a key

Check every "X determines Y": if X cannot uniquely identify the whole row but can determine other attributes, it is not in BCNF.

In plain words: if "knowing X means knowing Y," then X should at least be able to identify a record. The left side of every non-trivial functional dependency must be a superkey.

**Exam phrasing**: If X→Y is a non-trivial functional dependency, then X must contain a candidate key (that is, X is a superkey); such a relation is in BCNF.

The review outline also mentions multivalued dependencies and 4NF, 5NF. First remember they are higher organization requirements than BCNF; the current mock questions mainly ask you to judge 1NF, 2NF, 3NF, BCNF, and you do not need to mix in proof details of higher normal forms this round.

## 5. Fixed method for normal-form questions: write in these four steps

1. Find candidate keys: what minimum attributes can determine the whole row?
2. Check partial dependencies: does any non-prime attribute depend on only part of a composite key? If yes, it is still in 1NF but not in 2NF, so the highest is at most 1NF. A single-attribute key has no part to split; this step can be skipped.
3. Check transitive dependencies: is any non-prime attribute determined by the key only through an intermediate attribute? If yes, the highest is usually 2NF.
4. Check BCNF: is the left side of every non-trivial dependency able to uniquely identify the whole row? If not, it is not in BCNF.

Do not just write "2NF." Write out the candidate key and the dependencies you found to earn process points.

## 6. Three standard examples from the question bank

### Example 1: R(A,B,C), F={A→B, B→C}

- A determines B, B determines C, so A determines all attributes. The candidate key is A.
- A is a single attribute, so no partial dependency is possible; it is in 2NF.
- A→B→C, B is not a candidate key. C depends on A indirectly through B, which is a transitive dependency, so it is not in 3NF.

**Answer: at most 2NF.**

### Example 2: R(A,B,C), F={A→B, A→C}

- A determines all attributes and is the candidate key.
- Single-attribute key, no partial dependency.
- B and C are both directly determined by A, with no middleman.
- A, which determines the other attributes, is itself a key.

**Answer: BCNF (therefore also 3NF, 2NF, 1NF).**

### Example 3: SC(Sno,Cno,Grade)

- One student can enroll in multiple courses, and one course has many students; neither Sno nor Cno alone can identify an enrollment record.
- The candidate key is `(Sno,Cno)`.
- The grade requires both student ID and course ID to be determined, not just one column, so there is no partial dependency.
- There is also no dependency "determining Grade through a middleman."

**Answer: at least 3NF; the question bank answer notes it actually reaches BCNF.**

### Example 4: Book(Bno,Bname,Author,Price)

The question says Bno uniquely identifies a book, and Bname is not unique:

- Bno → Bname, Author, Price.
- The candidate key is Bno.
- A single-column key has no partial dependency; other attributes are directly determined by Bno.

**Answer: at least 3NF, actually reaches BCNF.** "Bname is not unique" just tells you the book title cannot be used as a key.

## 7. Common answers from this chapter's question bank

| How the question is asked | Answer |
| --- | --- |
| 1NF requirement | The component in every cell is indivisible |
| 2NF requirement | Non-prime attributes fully depend on the candidate key, not on only part of a composite key |
| 3NF requirement | No transitive dependency of non-prime attributes on the key |
| BCNF requirement | Every determinant is a superkey |
| 3NF definitely belongs to what | 2NF (and of course 1NF) |
| BCNF definitely belongs to what | 3NF, 2NF, 1NF |
| Keyword for candidate key | Minimum and can uniquely identify a row |
| Number of primary keys vs candidate keys | Multiple candidate keys, only one primary key |
| X→Y and Y⊆X | Trivial functional dependency |

## Where points are most easily lost in this chapter

1. Find candidate keys first, then talk about 2NF and 3NF; without keys, you cannot judge the rest.
2. A single-attribute key cannot have partial dependency.
3. `{A→B, B→C}` is at most 2NF; `{A→B, A→C}` can reach BCNF. Check whether B is a middleman.
4. When asked "what is the highest it belongs to," answer the highest level; when asked "what does it definitely belong to," answer the lower levels it necessarily satisfies.
5. 3NF is not necessarily BCNF; BCNF is necessarily 3NF.

### Flaws in the normal-form questions in the reference material

- Mock Test 3, True/False question 4, "3NF is definitely also 2NF": the correct answer should be **√**. That mock paper's reference answer marks it ×; the explanation file has already pointed out this misjudgment.
- Mock Test 4, Single Choice question 8 asks "3NF definitely belongs to which normal form"; both 1NF and 2NF are valid among the options; the reference answer chooses 1NF, but this single-choice question has two correct options. When reviewing, remember by definition that 3NF necessarily belongs to 2NF and 1NF; if the platform forces that paper's answer, you can only follow the A option it gives.
- Chapter Test Chapter 6 question 13 writes U={A,B,C,D}, but the functional dependencies have an extra A→E. E is not in the relation's attribute set U, so it should be treated as a typo in the question stem; computing by U, the question bank answer chooses CD.
