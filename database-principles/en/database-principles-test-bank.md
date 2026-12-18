# Database Principles and Applications Test Question Collection

The course chapter tests contain 181 questions in total; after removing 1 duplicate question, 180 questions remain (questions only).

> Merged duplicate question: Chapter 1 "Database System Overview" Q1 and the original Q6 of "Introduction to Database Systems (II)" (the core of a database is the DBMS); the former is retained and the question numbers in the latter section were renumbered.

---

## Chapter 1 Introduction to Database Systems

### Chapter 1 Database System Overview (11 questions)

1. (Single choice) The core of a database system is\
   A. Database\
   B. Database management system (DBMS)\
   C. Application program\
   D. Hardware\

2. (Single choice) Which of the following is NOT a function of a database management system (DBMS)?\
   A. Data definition\
   B. Data manipulation\
   C. Data backup and recovery\
   D. Data generation\

3. (Single choice) Data independence of a database system means ( )\
   A. Data and application programs are independent of each other\
   B. Data and hardware are independent of each other\
   C. Data and users are independent of each other\
   D. Data and operating system are independent of each other\

4. (Single choice) In a relational database management system (RDBMS), in what form is data stored?\
   A. Key-value pairs\
   B. Documents\
   C. Tables\
   D. Graphs\

5. (Single choice) Which of the following is a characteristic of a non-relational database (NoSQL)?\
   A. Supports SQL\
   B. Data is stored in tabular form\
   C. Suitable for processing unstructured data\
   D. High data consistency requirements\

6. (Fill in the blank) The three main components of a database system are __________, _____________ and ____________.\

7. (Fill in the blank) The main functions of a database management system (DBMS) include data definition, ________, ________ and data security.\

8. (Fill in the blank) Data independence is divided into ________ independence and ________ independence.\

9. (Fill in the blank) The standard query language for relational databases is ________.\

10. (Fill in the blank) The two main advantages of a database system are ________ and ________.\

11. (Short answer) Suppose you are designing a student management system. Please answer the following questions:\
(1) Which type of database would you choose (relational or non-relational)? Why?\
(2) Design a simple database table structure containing at least 3 fields, and explain the role of each field.\
(3) List the database operations that the system may involve (such as create, read, update, and delete).\

### Chapter 1 Introduction to Database Systems (II) (28 questions)

1. (Single choice) The main difference between database system management and file system management is\
   A. The database system is complex, while the file system is simple\
   B. The file system cannot solve the problems of data redundancy and data independence\
   C. The file system can only manage program files, while the database system can manage various types of files\
   D. The file system manages a relatively small amount of data, while the database system can manage huge amounts of data\

2. (Single choice) Data independence means\
   A. Data are independent of each other\
   B. Application programs and database structures are independent of each other\
   C. The logical structure and physical structure of data are independent of each other\
   D. Data and disk are independent of each other\

3. (Single choice) () is a layer of data management software located between users and the operating system.\
   A. Database management system\
   B. Database system\
   C. Database\
   D. Database application system\

4. (Single choice) Which of the following four statements is incorrect? ()\
   A. The database reduces data redundancy\
   B. Data in the database can be shared\
   C. The database avoids all duplication of data\
   D. Data in the database are related\

5. (Single choice) In a database system, who is responsible for monitoring the operation of the database system and handling problems during operation in a timely manner? ()\
   A. Database administrator\
   B. System analyst\
   C. Database designer\
   D. Application programmer\

6. (Single choice) Which of the following is NOT a characteristic of a database system? ()\
   A. Structured data\
   B. Data is uniformly managed and controlled by the DBMS\
   C. High data redundancy\
   D. High data independence\

7. (Single choice) The database language that can perform query, insert, modify, and delete operations on data in a database is called\
   A. Data definition language\
   B. Data management language\
   C. Data manipulation language\
   D. Data control language\

8. (Single choice) In the three-level schema architecture, a database can have multiple\
   A. Conceptual schemas\
   B. External schemas\
   C. Internal schemas\
   D. Schemas\

9. (Single choice) In a relational database, the relational database schema is which of the three-level schema architecture?\
   A. External schema\
   B. Conceptual schema\
   C. Storage schema\
   D. Internal schema\

10. (Single choice) In the database three-level schema architecture, the number of conceptual schemas\
   A. Is only one\
   B. Can be any number\
   C. Is the same as the number of users\
   D. Is determined by the configured system parameters\

11. (Single choice) The description of the physical storage method of a database is called\
   A. External schema\
   B. Internal schema\
   C. Conceptual schema\
   D. Logical schema\

12. (Single choice) The main role of introducing two-level mappings between the three-level schemas of a database is\
   A. To improve the data independence of programs\
   B. To improve the security of data and programs\
   C. To maintain consistency between data and programs\
   D. To improve the portability of data and programs\

13. (Single choice) In the three-level schema architecture of a database, what describes the global logical structure and characteristics of the data in the database?\
   A. External schema\
   B. Internal schema\
   C. Storage schema\
   D. Schema\

14. (Single choice) To guarantee data independence of a database system, what needs to be modified?\
   A. The two-level mappings between the three schemas\
   B. The schema and internal schema\
   C. The schema and external schema\
   D. The three schemas\

15. (Single choice) In a relational database system, when the schema of a relation changes, user programs can remain unchanged. This is\
   A. Physical data independence\
   B. Logical data independence\
   C. Data location independence\
   D. Pure data independence\

16. (Single choice) Physical data independence means\
   A. The database and the DBMS are independent of each other\
   B. User programs and the DBMS are independent of each other\
   C. User application programs are independent of the data stored on disk in the database\
   D. Application programs are independent of the logical structure of the data in the database\

17. (Single choice) To guarantee logical data independence of a database, what needs to be modified?\
   A. The mapping between the schema and external schema\
   B. The mapping between the schema and internal schema\
   C. The schema\
   D. The external schema\

18. (Single choice) Logical data independence means\
   A. The internal schema changes while the schema remains unchanged\
   B. The schema changes while the internal schema remains unchanged\
   C. The schema changes while the external schema and application programs remain unchanged\
   D. The internal schema changes while the external schema and application programs remain unchanged\

19. (Fill in the blank) Data management technology has gone through three stages: manual management, file system management, and () management.\

20. (Fill in the blank) A database is a collection of related data that is stored in a computer for a long time, organized, uniformly managed, and ()\

21. (Fill in the blank) The most important software in a database system is ()\

22. (Fill in the blank) The description of the database structure is called the database ()\

23. (Fill in the blank) In the three-level schema architecture of a database, the process of converting requests and results between layers is called ()\

24. (Fill in the blank) The database () reflects the structure of the data and the relationships among data, and is relatively stable.\

25. (Fill in the blank) Logical data independence refers to the ability to modify () without modifying the external schema and application programs.\

26. (Fill in the blank) The external schema/schema mapping can guarantee () between data and application programs.\

27. (Fill in the blank) The schema/internal schema mapping can guarantee () between data and application programs.\

28. (True/False) A database instance refers to the instantaneous data in a database at a specific moment.\

---

## Chapter 2 Relational Database Systems

### Chapter 2 Relational Database Systems (30 questions)

1. (Single choice) The conceptual model is the first level of abstraction of the real world. The conceptual model commonly used in database technology is\
   A. Hierarchical model\
   B. Relational model\
   C. Network model\
   D. Entity-Relationship model\

2. (Single choice) A company has multiple departments and multiple employees. Each employee can belong to only one department, and a department can have multiple employees. The type of relationship between employees and departments is\
   A. Many-to-many\
   B. One-to-one\
   C. Many-to-one\
   D. One-to-many\

3. (Single choice) In a conceptual model, what is used to represent two different entity values in the same entity set?\
   A. Entity type\
   B. Key\
   C. Attribute\
   D. Relationship\

4. (Single choice) Which of the following is NOT one of the three elements of a data model?\
   A. Data operations\
   B. Data integrity constraints\
   C. Data definition\
   D. Data structure\

5. (Single choice) The data structure of the relational model is\
   A. Hierarchical structure\
   B. Relational structure\
   C. Network structure\
   D. Tree structure\

6. (Single choice) Which of the following statements is incorrect?\
   A. The hierarchical model can only represent one-to-many relationships\
   B. The network model can represent complex many-to-many relationships\
   C. The relational model can represent entities and relationships between entities using only a single relational structure\
   D. The most widely used data model at present is the object-oriented data model\

7. (Single choice) The data model that represents entities and relationships between entities with a tree structure is\
   A. Hierarchical model\
   B. Network model\
   C. Relational model\
   D. Object-oriented model\

8. (Single choice) Which of the following statements about the properties of a relation is incorrect?\
   A. The values of any two tuples in a relation cannot be completely identical\
   B. The values of any two attributes in a relation cannot be completely identical\
   C. Any two tuples in a relation can be swapped in order\
   D. Any two attributes in a relation can be swapped in order\

9. (Single choice) The data structure of the relational data model is\
   A. Tree\
   B. Graph\
   C. Index\
   D. Relation\

10. (Single choice) Which of the following descriptions of the correspondence between conceptual model concepts and relational model concepts is incorrect?\
   A. Relationship -> relation schema\
   B. Entity type -> relation instance\
   C. Key -> candidate key\
   D. Attribute -> attribute\

11. (Single choice) Three domains contain 3, 4, and 5 elements respectively. The cardinality of the Cartesian product of the three domains is\
   A. 20\
   B. 12\
   C. 60\
   D. 15\

12. (Single choice) In the relational model, a candidate key\
   A. Can consist of multiple arbitrary attributes\
   B. Can consist of at most one attribute\
   C. Can consist of one or more attributes whose values can uniquely identify any tuple in the relation schema\
   D. Must consist of multiple attributes\

13. (Single choice) Which of the following statements about the relationship between a foreign key and its corresponding primary key is correct?\
   A. A foreign key does not necessarily have the same name as the corresponding primary key\
   B. A foreign key must have the same name as the corresponding primary key\
   C. A foreign key must have the same name as the corresponding primary key and be unique\
   D. A foreign key must have the same name as the corresponding primary key, but it is not necessarily unique\

14. (Single choice) In a relation, an attribute that is not contained in any candidate key is called\
   A. Prime attribute\
   B. Non-prime attribute\
   C. Non-key\
   D. Primary key\

15. (Single choice) There is a "Train Operation" relation containing attributes such as TrainNo, Date, ActualDepartureTime, ActualArrivalTime, and StatusSummary. The primary key of this relation is\
   A. TrainNo\
   B. Date\
   C. (TrainNo, Date)\
   D. (TrainNo, StatusSummary)\

16. (Single choice) For the relation schema Student(BachelorApartmentNo, ApartmentAddress, Sno, IDNo, Name, Gender, Major, BirthDate), the () attribute cannot be a candidate key of this relation schema.\
   A. BachelorApartmentNo\
   B. Sno\
   C. IDNo\
   D. Name\

17. (Single choice) In the relation schema EMP(EmployeeNo, Name, Age, Skill), assuming EmployeeNo is unique and each employee can declare only one skill, the primary key of the EMP table is\
   A. EmployeeNo\
   B. Name, Skill\
   C. Skill\
   D. EmployeeNo, Skill\

18. (Single choice) There are supplier relation S and part relation P as shown in the figure below. Their primary keys are "SupplierNo" and "PartNo", respectively. Moreover, the attribute "SupplierNo" of part relation P is its foreign key, and the attribute "Color" can only take values (Red, White, Blue). (Here it is assumed that the foreign key uses the "restrict" strategy.)\

If new rows are inserted into relation P, the values of the new rows are listed as follows. Which of them can be inserted? ()

I (201, White, S10); II (301, Red, T11); III (301, Green, B01)

Supplier relation S:

| SupplierNo | SupplierName | City |
|---|---|---|
| B01 | RedStar | Beijing |
| S10 | Universe | Shanghai |
| T20 | Dawn | Tianjin |
| Z01 | Lixin | Chongqing |

Part relation P:

| PartNo | Color | SupplierNo |
|---|---|---|
| 010 | Red | B01 |
| 201 | Blue | T20 |
| 312 | White | S10 |

   A. Only I\
   B. Only I and II\
   C. Only II\
   D. None of them\

19. (Single choice) There are supplier relation S and part relation P as shown in the figure below. Their primary keys are "SupplierNo" and "PartNo", respectively. Moreover, the attribute "SupplierNo" of part relation P is its foreign key, and the attribute "Color" can only take values (Red, White, Blue). (Here it is assumed that the foreign key uses the "restrict" strategy.)\

If rows in relation S are to be deleted, the deleted rows are listed as follows. Which of them can be deleted? ()

I (S10, Universe, Shanghai); II (Z01, Lixin, Chongqing)

Supplier relation S:

| SupplierNo | SupplierName | City |
|---|---|---|
| B01 | RedStar | Beijing |
| S10 | Universe | Shanghai |
| T20 | Dawn | Tianjin |
| Z01 | Lixin | Chongqing |

Part relation P:

| PartNo | Color | SupplierNo |
|---|---|---|
| 010 | Red | B01 |
| 201 | Blue | T20 |
| 312 | White | S10 |

   A. Only I\
   B. Only II\
   C. All of them\
   D. None of them\

20. (Single choice) There are supplier relation S and part relation P as shown in the figure below. Their primary keys are "SupplierNo" and "PartNo", respectively. Moreover, the attribute "SupplierNo" of part relation P is its foreign key, and the attribute "Color" can only take values (Red, White, Blue). (It is assumed that the foreign key uses the "restrict" strategy.)\

If relation P or relation S is to be updated, which of the following update operations can be executed? ()

I. Change SupplierNo Z01 in table S to Z30; II. Change SupplierNo B01 in table P to B02

Supplier relation S:

| SupplierNo | SupplierName | City |
|---|---|---|
| B01 | RedStar | Beijing |
| S10 | Universe | Shanghai |
| T20 | Dawn | Tianjin |
| Z01 | Lixin | Chongqing |

Part relation P:

| PartNo | Color | SupplierNo |
|---|---|---|
| 010 | Red | B01 |
| 201 | Blue | T20 |
| 312 | White | S10 |

   A. Only I\
   B. Only II\
   C. All of them\
   D. None of them\

21. (Single choice) The rule that the primary key in a relation is not allowed to take null values conforms to the () constraint rule.\
   A. Entity integrity\
   B. Referential integrity\
   C. User-defined integrity\
   D. Data integrity\

22. (Single choice) In the student relation (Sno, Sname, Sex), the domain of Sno is specified as a string of 8 digits. The constraint on the Sno value belongs to\
   A. Entity integrity constraint\
   B. Referential integrity constraint\
   C. User-defined integrity constraint\
   D. Key integrity constraint\

23. (Single choice) In a relational database, the connections between relations are realized through defined ()\
   A. Primary key\
   B. Foreign key\
   C. Candidate key\
   D. Superkey\

24. (Single choice) If attribute A is a prime attribute of relation R, then attribute A cannot take a null value (NULL). This is\
   A. Entity integrity constraint\
   B. Referential integrity constraint\
   C. User-defined integrity constraint\
   D. Domain integrity constraint\

25. (Fill in the blank) _____________ is a description of the dynamic characteristics of the system, mainly including query and update operations.\

26. (Fill in the blank) In the E-R model, rectangles represent entities, diamonds represent relationships between entities, and ellipses represent the ____________ of entities.\

27. (Fill in the blank) The entity integrity constraint of a relational database requires that the prime attributes of a base relation cannot take ______________\

28. (Fill in the blank) In relations A(S,SN,D) and B(D,CN,NM), the primary key of A is S, the primary key of B is D, and the values of attribute D in A come from attribute D in B. Then D in A is called _______________\

29. (Fill in the blank) _____________ is a collection of data object types and is a description of the static characteristics of the system.\

30. (Fill in the blank) According to the referential integrity constraint rule, the value of a foreign key either takes the primary key value of some tuple in the corresponding relation, or takes ______________\

### Chapter 2 Relational Database Systems (II) (30 questions)

1. (Single choice) Which of the following is NOT a basic operation of relational algebra?\
   A. Union\
   B. Intersection\
   C. Difference\
   D. Generalized Cartesian product\

2. (Single choice) Among the following relational operations, () is not a specialized relational operation.\
   A. Selection\
   B. Join\
   C. Generalized Cartesian product\
   D. Projection\

3. (Single choice) Among the following relational operations, () is not a traditional set operation.\
   A. Union\
   B. Intersection\
   C. Division\
   D. Difference\

4. (Single choice) The intersection of sets R and S can be expressed using the basic operations of relational algebra as\
   A. R-(R-S)\
   B. R+(R-S)\
   C. R-(S-R)\
   D. S-(R-S)\

5. (Single choice) Which of the following relations can undergo a union operation?\
   A. R1(A,B,C) and R2(A,B,C)\
   B. R1(A,B,C) and R2(A,D,C)\
   C. R1(A,B,C) and R2(A,B,C,D)\
   D. R1(A,B) and R2(A,B,C)\

6. (Single choice) Relation R1 contains two tuples A and B, and relation R2 contains two tuples A and C. If R1 and R2 are union-compatible, then the result of R2-R1 is\
   A. Tuple A\
   B. Tuple B\
   C. Tuple C\
   D. The two tuples B and C\

7. (Single choice) Given the instance values of two relations R and S, the tuples contained in the result of R-S are\

R:

| A | B | C |
|---|---|---|
| 1 | 2 | 3 |
| 1 | 4 | 5 |
| 6 | 4 | 3 |

S:

| A | B | C |
|---|---|---|
| 1 | 4 | 5 |
| 1 | 7 | 5 |
| 6 | 4 | 3 |

   A. (1, 4, 5)\
   B. (6, 4, 3)\
   C. (1, 2, 3)\
   D. (1, 7, 5)\

8. (Multiple choice) Given the instance values of two relations R and S, the tuples contained in the result of R∩S are\

R:

| A | B | C |
|---|---|---|
| 1 | 2 | 3 |
| 1 | 4 | 5 |
| 6 | 4 | 3 |

S:

| A | B | C |
|---|---|---|
| 1 | 4 | 5 |
| 1 | 7 | 5 |
| 6 | 4 | 3 |

   A. (1, 4, 5)\
   B. (6, 4, 3)\
   C. (1, 2, 3)\
   D. (1, 7, 5)\

9. (Multiple choice) Given the instance values of two relations R and S, the tuples contained in the result of R∪S are\

R:

| A | B | C |
|---|---|---|
| 1 | 2 | 3 |
| 1 | 4 | 5 |
| 6 | 4 | 3 |

S:

| A | B | C |
|---|---|---|
| 1 | 4 | 5 |
| 1 | 7 | 5 |
| 6 | 4 | 3 |

   A. (1, 4, 5)\
   B. (6, 4, 3)\
   C. (1, 2, 3)\
   D. (1, 7, 5)\

10. (Single choice) In the specialized operations of relational algebra, the operation of extracting tuples that satisfy a condition from a relation is called\
   A. Selection\
   B. Projection\
   C. Join\
   D. Intersection\

11. (Single choice) In relational algebra, after performing a projection operation on a relation, the number of tuples in the new relation is () the number of tuples in the original relation.\
   A. Less than\
   B. Less than or equal to\
   C. Equal to\
   D. Greater than\

12. (Single choice) The result of applying the operation σB<5(R) to relation R is\
R

| A | B | C |
|---|---|---|
| 3 | 6 | 7 |
| 2 | 5 | 7 |
| 7 | 2 | 3 |
| 4 | 4 | 3 |

   A.

| A | B | C |
|---|---|---|
| 7 | 2 | 3 |
| 4 | 4 | 3 |

   B.

| B |
|---|
| 2 |
| 4 |

   C.

| A | C |
|---|---|
| 7 | 3 |
| 4 | 3 |

   D.

| A | B | C |
|---|---|---|
| 2 | 5 | 7 |
| 7 | 2 | 3 |
| 4 | 4 | 3 |

13. (Single choice) The result of applying the operation π3,2(R) to relation R is\
R

| A | B | C |
|---|---|---|
| 3 | 6 | 7 |
| 2 | 6 | 7 |
| 7 | 2 | 3 |
| 4 | 4 | 3 |

   A.

| A | B | C |
|---|---|---|
| 2 | 6 | 7 |
| 7 | 2 | 3 |

   B.

| A |
|---|
| 3 |
| 2 |
| 7 |
| 4 |

   C.

| C | B |
|---|---|
| 7 | 6 |
| 3 | 2 |
| 3 | 4 |

   D.

| B | C |
|---|---|
| 6 | 7 |
| 6 | 7 |
| 2 | 3 |
| 4 | 3 |

14. (Single choice) Two relations undergoing a natural join operation must have\
   A. The same number of attributes\
   B. Common attributes\
   C. The same relation name\
   D. The same key\

15. (Single choice) If relation R has 4 attributes and 3 tuples, and relation S has 3 attributes and 5 tuples, then the number of attributes and the number of tuples of R×S are respectively\
   A. 7 and 8\
   B. 7 and 15\
   C. 12 and 8\
   D. 12 and 15\

16. (Single choice) The operation that places the tuples discarded during the natural join of relations R and S into the result relation is\
   A. Left outer join\
   B. Right outer join\
   C. Outer union\
   D. Outer join\

17. (Single choice) If the cardinalities of relations R and S are 3 and 4 respectively, then the cardinality of the generalized Cartesian product of R and S is\
   A. 7\
   B. 9\
   C. 12\
   D. 16\

18. (Single choice) For relation schemas S(Sno,Sname,Age,Dept), C(Cno,Cname,Teacher), and SC(Sno,Cno,Score), which of the following have the same query result?\
I. πSname((S)∞σScore>60(SC))
II. πSname(σScore>60(S∞SC))
III. σScore>60(πSname((S∞SC))
IV. σScore>60(πSname((S)∞(SC))
   A. I and II\
   B. III and IV\
   C. I and III\
   D. II and IV\

19. (Single choice) In relational algebra, the operation of selecting tuples satisfying a certain condition between the attributes from the Cartesian product of two relations is called\
   A. Union\
   B. Selection\
   C. Natural join\
   D. Theta join\

20. (Single choice) Relations R and S are given below and undergo the operation shown in the figure. The number of tuples contained in the result is\

R:

| A | B | C |
|---|---|---|
| 1 | 2 | 3 |
| 4 | 5 | 6 |
| 7 | 8 | 9 |

S:

| D | E |
|---|---|
| 5 | 6 |
| 7 | 8 |
| 9 | 10 |

Operation condition: B < D (theta join).

   A. 6\
   B. 7\
   C. 8\
   D. 9\

21. (Single choice) The join of sets R and S can be expressed using the basic operations of relational algebra as\
   A. σF (R×S)\
   B. πF (R×S)\
   C. σF (R∪S)\
   D. πF (R∪S)\

22. (Single choice) Based on relations R and S below, attribute A is the primary key of relation R, and attribute B is the primary key of relation S. If the relational algebra operation result of relations R and S is as follows, which operation was performed?\

R:

| A | B | C |
|---|---|---|
| a1 | b1 | 5 |
| a2 | b2 | 6 |
| a3 | b3 | 8 |
| a4 | b4 | 12 |

S:

| B | E |
|---|---|
| b1 | 3 |
| b2 | 7 |
| b3 | 10 |
| b4 | 2 |
| b5 | 2 |

Result:

| A | R.B | C | S.B | E |
|---|---|---|---|---|
| A1 | B1 | 5 | B2 | 7 |
| A1 | B1 | 5 | B3 | 10 |
| A2 | B2 | 6 | B2 | 7 |
| A2 | B2 | 6 | B3 | 10 |
| A3 | B3 | 8 | B3 | 10 |

   A. R∞S C<E\
   B. R∞S C>E\
   C. R∞S R.B=S.B\
   D. R∞S\

23. (Single choice) The school database has two relations, Student(Sno, Sname) and Dormitory(BuildingName, RoomNo, BedNo, Sno). Suppose some students do not live in a dormitory, and beds may be idle. If all student accommodation assignments are to be listed, including students without accommodation and idle beds, then one should perform\
   A. Full outer join\
   B. Left outer join\
   C. Right outer join\
   D. Natural join\

24. (Single choice) Which of the following relations can directly undergo the division operation R÷S?\
   A. R(A,B,C),S(B)\
   B. R(A,B,C),S(B,D)\
   C. R(A,B,C),S(D,E)\
   D. R(A,B),S(A,B,C)\

25. (Single choice) Based on the student course-selection database: Student(Sno, Sname, Sex, BirthDate, Dept), Course(Cno, Cname, PrerequisiteCno), Enrollment(Sno, Cno, Grade), the relational algebra expression that correctly queries "the course numbers of courses taken by all students" is\
   A. πSno,Cno(Enrollment)÷πSno(Student)\
   B. πSno,Cno(Enrollment)÷πCno(Course)\
   C. πCno(Enrollment)\
   D. Enrollment÷Student\

26. (Single choice) Based on the student course-selection database in the previous question, the relational algebra expression that correctly queries "the course numbers of courses taken by all students in the Mathematics department" is\
   A. πSno,Cno(Enrollment)÷πSno(σDept='Mathematics'(Student))\
   B. πSno,Cno(σDept='Mathematics'(Enrollment∞Student))÷πCno(Student)\
   C. Enrollment÷πSno(σDept='Mathematics'(Student))\
   D. πCno(σDept='Mathematics'(Enrollment∞Student∞Course))\

27. (Single choice) Supplier-Part-Project Database:\
Supplier (S)(SupplierCode(SNO), SupplierName(SNAME), SupplierStatus(STATUS), SupplierCity(CITY))
Part (P)(PartCode(PNO), PartName(PNAME), Color(COLOR), Weight(WEIGHT))
Project (J)(ProjectCode(JNO), ProjectName(JNAME), ProjectCity(CITY))
Supply (SPJ)(SupplierCode(SNO), PartCode(PNO), ProjectCode(JNO), SupplyQuantity(QTY))
Based on the supplier-part database, the relational algebra expression that correctly queries "the part codes that supplier S1 supplies to both projects J1 and J2" is
   A. πPNO(σSNO='S1'∧JNO='J1'(SPJ))∩πPNO(σSNO='S1'∧JNO='J2'(SPJ))\
   B. πPNO((σSNO='S1'∧JNO='J1'(SPJ))∩(σSNO='S1'∧JNO='J2'(SPJ)))\
   C. ΠPNO((σSNO='S1'∧(JNO='J1'∨JNO='J2')(SPJ)))\
   D. ΠPNO((σSNO='S1'∧(JNO='J1'∧JNO='J2')(SPJ)))\

28. (Single choice) Based on the supplier-part database in the previous question, the relational algebra expression that correctly queries "the names, colors, and weights of parts used by all projects" is\
   A. ΠPNAME,COLOR,WEIGHT((ΠJNO,PNO(SPJ)÷ΠJNO(J))∞P)\
   B. ΠPNAME,COLOR,WEIGHT((ΠJNO,PNO(SPJ)÷ΠJNO(P))∞J)\
   C. ΠPNAME,COLOR,WEIGHT,JNO,PNO(ΠJNO,PNO(SPJ∞P)÷ΠJNO(J)\
   D. ΠPNAME,COLOR,WEIGHT,PNO((SPJ∞P)÷J\

29. (Multiple choice) Based on the supplier-part database in the previous question, the relational algebra expressions that correctly query "the supplier names of suppliers who supply parts named 'Brake' to the project named 'BYD'" are\
   A. ΠSNAME(σJNAME='BYD'∧PNAME='Brake'(S∞SPJ∞P∞J))\
   B. ΠSNAME((σJNAME='BYD'(J))∞SPJ∧∞(σPNAME='Brake'(P)∞S))\
   C. ΠSNAME(ΠJNO(σJNAME='BYD'(J)))∞SPJ∞ΠPNO(σPNAME='Brake'(P)))∞S)\
   D. ΠSNAME(ΠSNO(((ΠJNO(σJNAME='BYD'(J)))∞SPJ∞ΠPNO(σPNAME='Brake'(P)))∞S)\

30. (Single choice) Based on the supplier-part database, the relational algebra expression that correctly queries "the project numbers of projects that have not used red parts produced by Tianjin suppliers" is\
   A. ΠJNO(J)-ΠJNO(σCITY='Tianjin'(S)∞SPJ∞σCOLOR='Red'(P))\
   B. ΠJNO(J)-(σCITY≠'Tianjin'(S)∞SPJ∞σCOLOR≠'Red'(P))\
   C. ΠJNO(J)-ΠJNO(σCITY='Tianjin'∧COLOR='Red'(S∞SPJ∞P))\
   D. ΠJNO(J)-(σCITY≠'Tianjin'∧COLOR≠'Red'(S∞SPJ∞P))\

---

## Chapter 3 SQL: The Standard Language for Relational Databases

### Chapter 3 SQL: The Standard Language for Relational Databases (35 questions)

1. (Single choice) Which of the following statements about the characteristics of SQL is incorrect?\
   A. SQL supports the three-level schema architecture of relational databases\
   B. SQL is powerful and implements data definition, data manipulation, data control, and other functions\
   C. SQL is concise and implements core functions with only a small number of verbs\
   D. SQL is an independent language and cannot be embedded in programs written in other high-level languages.\

2. (Single choice) SQL has the functions of ()\
   A. Relational normalization, data manipulation, data control\
   B. Data definition, data manipulation, data control\
   C. Data definition, relational normalization, data control\
   D. Data definition, relational normalization, data manipulation\

3. (Single choice) SQL integrates data query, data update, data definition, and data control functions. The function implemented by the statements CREATE, DROP, and ALTER is\
   A. Data query\
   B. Data update\
   C. Data definition\
   D. Data control\

4. (Single choice) Which of the following SQL commands is NOT a data update statement?\
   A. DELETE\
   B. UPDATE\
   C. SELECT\
   D. INSERT\

5. (Multiple choice) As stated in the question\
   A. GRANT\
   B. CREATE\
   C. REVOKE\
   D. SELECT\

6. (Single choice) Based on the student course-selection database:\
Student(Sno, Sname, Sex, BirthDate, Dept), Course(Cno, Cname, PrerequisiteCno), Enrollment(Sno, Cno, Grade). Among the following base table definitions, the correct one is ()
   A. CREATE TABLE S (SNO CHAR(6), SN CHAR(10) NOT NULL, SEX CHAR(2) DEFAULT 'Male', SB DATE, SD CHAR(16), CHECK (SEX IN ('Male', 'Female')), PRIMARY KEY(SNO));\
   B. CREATE TABLE C (CNO CHAR(6) PRIMARY KEY, CN CHAR(10) NOT NULL, PC CHAR(10), FOREIGN KEY(PC) REFERENCES C(CNO));\
   C. CREATE TABLE C (CNO CHAR(6), CN CHAR(10) NOT NULL, PC CHAR(6) FOREIGN KEY, PRIMARY KEY(CNO));\
   D. CREATE TABLE SC (SNO CHAR(6) PRIMARY KEY, CNO CHAR(6) PRIMARY KEY, GRADE DEC(4,1), FOREIGN KEY(SNO) REFERENCES S(SNO), FOREIGN KEY(CNO) REFERENCES S(CNO), CHECK(GRADE BETWEEN 0 AND 100));\

7. (Single choice) For the following statement, which description is correct? ()\
ALTER TABLE Product
ADD Year DATE DEFAULT '2020-01-01'
   A. Adds an attribute named DATE to table Product\
   B. This attribute has a default value of '2020-01-01'\
   C. The data type of this attribute is string\
   D. This attribute can be specified as the primary key\

8. (Single choice) When creating a base table, if an attribute is defined as follows:\
TeacherNO INT NOT NULL UNIQUE
which of the following descriptions is correct? ()
   A. Each TeacherNO may be non-unique\
   B. TeacherNO cannot be null\
   C. The value of TeacherNO can be 'T101'\
   D. TeacherNO is the primary key\

9. (Single choice) If the structure of a table is to be modified, the SQL statement that should be used is ()\
   A. CHANGE TABLE\
   B. UPDATE TABLE\
   C. MODIFY TABLE\
   D. ALTER TABLE\

10. (Single choice) When entering data into the student table S, it is often necessary to enter 'Male' into the student sex column over and over again. Which of the following methods can simplify this operation?\
   A. Create a DEFAULT constraint\
   B. Create a CHECK constraint\
   C. Create a UNIQUE constraint\
   D. Create a PRIMARY KEY constraint\

11. (Single choice) In SQL, the command verb used to delete a table is ()\
   A. DELETE\
   B. DROP\
   C. REMOVE\
   D. CLEAR\

12. (Single choice) The student relation schema is S(Sno,Sname,Sex,Age), where the attributes of S represent the student's student number, name, sex, and age respectively. To delete the attribute "Age" from table S, the SQL statement that can be used is ()\
   A. DELETE AGE from S\
   B. ALTER TABLE S DROP COLUMN Age\
   C. UPDATE S Age\
   D. ALTER TABLE S(Age)\

13. (Single choice) If the input range of salary is to be restricted in a relation table that manages employee salaries, the () constraint should be used.\
   A. PRIMARY KEY\
   B. FOREIGN KEY\
   C. UNIQUE\
   D. CHECK\

14. (Single choice) In an SQL query statement, if all attributes of a relation table need to be displayed in the result, () can be used as shorthand.\
   A. Asterisk (*)\
   B. Percent sign (%)\
   C. Hash sign (#)\
   D. Underscore (_)\

15. (Single choice) In SQL query statements, the ways to rename a target column do NOT include ()\
   A. Using AS after the renamed object to indicate the new name\
   B. Adding a space and the new name after the renamed object\
   C. Using an equals sign before the renamed object, with the new name before the equals sign\
   D. Expressing the new name in parentheses after the rename\

16. (Single choice) The relation table SC(SNO,CNO,GRADE) has 20 tuples. Which of the following expressions may NOT evaluate to 20? ()\
   A. COUNT(*)\
   B. COUNT(SNO)\
   C. COUNT(CNO)\
   D. COUNT(DISTINCT SNO)\

17. (Single choice) The result of one SQL query is a ()\
   A. Data item\
   B. Record\
   C. Tuple\
   D. Set\

18. (Single choice) The projection operation in relational algebra corresponds to the function of the () clause in a SELECT statement.\
   A. SELECT\
   B. WHERE\
   C. FROM\
   D. GROUP BY\

19. (Single choice) The phrase that can remove duplicate tuples in an SQL query is ()\
   A. ORDER BY\
   B. DESC\
   C. GROUP BY\
   D. DISTINCT\

20. (Multiple choice) A query statement contains "%Tian_". Which of the following cannot be included in the query result?\
   A. ZhangTian\
   B. ChenLitian\
   C. TianHua\
   D. TianLihua\

21. (Single choice) Which of the following aggregate functions does not ignore null values (NULL) in its calculation?\
   A. SUM(column_name)\
   B. MAX(column_name)\
   C. COUNT(*)\
   D. AVG(column_name)\

22. (Single choice) In the SELECT statement of SQL, the clause used to sort the query result tuples is ()\
   A. GROUP BY\
   B. DISTINCT\
   C. ORDER BY\
   D. WHERE\

23. (Single choice) To find tuples in relation R where attribute A is not null, the WHERE clause should be expressed as\
   A. A<>NULL\
   B. A<>''\
   C. A IS NOT NULL\
   D. A NOT IS NULL\

24. (Single choice) To find all tuples in relation R whose B attribute value contains the character 'h', the WHERE clause should be expressed as\
   A. B LIKE '_h_'\
   B. B LIKE '%h_'\
   C. B LIKE '_h%'\
   D. B LIKE '%h%'\

25. (Single choice) In relation R, to find all tuples where attribute C has the value 'c1' or 'c2' and attribute D has a value greater than 10, the WHERE clause should be expressed as\
   A. C='C1' OR C='C2' AND D>10\
   B. (C='C1' OR C='C2') AND D>10\
   C. D>10 AND C='C1' OR C='C2'\
   D. D>10 OR C='C1' AND C='C2'\

26. (Single choice) In SQL, which of the following operations involving null values is incorrect?\
   A. AGE IS NULL\
   B. AGE IS NOT NULL\
   C. AGE=NULL\
   D. NOT (AGE IS NULL)\

27. (Single choice) In SQL, the operator equivalent to "NOT IN" is\
   A. <>ALL\
   B. <>SOME\
   C. =SOME\
   D. =ALL\

28. (Single choice) There is a relation DEPT(DNO,DNAME). To find DNAME values whose third-to-last letter is W and that contain at least 4 letters, the query condition clause should be written as WHERE DNAME LIKE\
   A. '_ _W_%'\
   B. '%_W_ _'\
   C. '_W_ _'\
   D. '_W_%'\

29. (Single choice) For the pattern matching LIKE '_a%', the string that can match it is\
   A. 'alibaba'\
   B. 'aaa'\
   C. 'bbaa'\
   D. 'bba'\

30. (Single choice) The Grade relation is shown in the following table:\
Sno ____ Cno ____ Score
S1 ____ C1 ____ 80
S1 ____ C2 ____ 75
S2 ____ C1 ____ NULL
S2 ____ C2 ____ 55
S3 ____ C3 ____ 90
Execute the following SQL statement:
SELECT COUNT (DISTINCT Sno)
FROM Grade
WHERE Score>60
The query result is
   A. 1\
   B. 2\
   C. 3\
   D. 4\

31. (Single choice) To find the student number and name of students with surname 'Li', the correct SQL statement is\
   A. SELECT S#,SNAME FROM S WHERE SNAME='Li%'\
   B. SELECT S#,SNAME FROM S WHERE SNAME LIKE 'Li%'\
   C. SELECT S#,SNAME FROM S WHERE SNAME='%Li%'\
   D. SELECT S#,SNAME FROM S WHERE SNAME LIKE '%Li%'\

32. (Single choice) The predicate "=ANY" in the query condition of a SELECT statement is equivalent to ()\
   A. IN\
   B. NOT IN\
   C. BETWEEN\
   D. NOT BETWEEN\

33. (Fill in the blank) The SQL statement for adding a phone column of char(11) data type to the EMP table is:\
ALTER TABLE EMP______________char(11);

34. (Fill in the blank) The condition expression for retrieving records where the name attribute contains 'Qing' is: Name LIKE_______\

35. (Fill in the blank) Given the student relation (Sno, Sname, Age, Class), to retrieve the names of students whose Class is null, the condition expression in the WHERE clause of the SQL query is ________\

---

## Chapters 4-5 Database Security and Integrity

### Chapters 4 and 5 (14 questions)

1. (Single choice) Protecting the database and preventing data leakage, alteration, or destruction caused by unauthorized or illegal use refers to data\
   A. Security\
   B. Integrity\
   C. Concurrency control\
   D. Recovery\

2. (Single choice) Among the following SQL statements, the one that can implement "revoke user ZHAO's update privilege on student number (XH) of the student table (STUD)" is\
   A. REVOKE UPDATE (XH) ON STUD FROM ZHAO\
   B. REVOKE UPDATE (XH) ON TABLE FROM PUBLIC\
   C. REVOKE UPDATE (XH) ON STUD FROM ZHAO\
   D. REVOKE UPDATE (XH) ON STUD FROM\

3. (Single choice) Security control guards against (), preventing them from accessing database data.\
   A. Semantically invalid data\
   B. Unauthorized users\
   C. Incorrect data\
   D. Data violating constraints\

4. (Single choice) A database security audit system provides a () security mechanism.\
   A. Pre-event inspection\
   B. Tracking during the event\
   C. Post-event inspection\
   D. Pre-event prediction\

5. (Single choice) The T-SQL statement that grants user Li Yong the privilege to update attribute QTY of relation SPJ is ()\
   A. GRANT QTY ON SPJ TO 'Li Yong'\
   B. GRANT UPDATE(QTY) ON SPJ TO 'Li Yong'\
   C. GRANT UPDATE(QTY) ON SPJ TO Li Yong\
   D. GRANT UPDATE ON SPJ(QTY) TO 'Li Yong'\

6. (Single choice) In a database system, the function that ensures data and semantics are correct and valid is\
   A. Concurrency control\
   B. Access control\
   C. Security control\
   D. Integrity control\

7. (Single choice) In a database table definition, restricting the values of the grade column to the range 0 to 100 belongs to data () constraints.\
   A. Entity integrity\
   B. Referential integrity\
   C. User-defined integrity\
   D. User operation\

8. (Single choice) There is a relation: Student(Sno, Sname, Dept). The domain of Sno is specified to be a string of 8 digits. This rule belongs to ()\
   A. Entity integrity constraint\
   B. Referential integrity constraint\
   C. User-defined integrity constraint\
   D. Key integrity constraint\

9. (Single choice) Which of the following statements about primary key constraints is incorrect?\
   A. Only one primary key constraint can be set in a table\
   B. A primary key constraint cannot be defined on a column with null values\
   C. A primary key constraint can be defined on a column with null values\
   D. A combination of multiple fields can be set as the primary key\

10. (True/False) Data integrity means protecting the database from malicious destruction and illegal access.\

11. (True/False) When inserting a tuple into a referencing table, once the referential integrity constraint is violated, the tuple insertion is rejected. ( )\

12. (True/False) Triggers can be defined not only on base tables but also on views. ( )\

13. (True/False) In referential integrity checking, insert, delete, and update operations on a referencing table may violate referential integrity, while insert, delete, update, and query operations on a referenced table will not violate referential integrity. ()\

14. (True/False) The security level of mandatory access control is higher than that of discretionary access control. ()\

---

## Chapter 6 Normalization Theory

### Chapter 6 Normalization Theory (22 questions)

1. (Single choice) The relational database normalization theory was introduced to solve the () problems in relational databases.\
   A. Data redundancy, data update, and data inconsistency\
   B. Improving query speed\
   C. Reducing the complexity of data operations\
   D. Ensuring data security and integrity\

2. (Single choice) In relational normalization, an insertion anomaly refers to ()\
   A. Being unable to insert any data\
   B. Data that should not be inserted is inserted\
   C. Being unable to insert data containing NULL values\
   D. Data that should be inserted cannot be inserted\

3. (Single choice) In relational normalization, a deletion anomaly refers to ()\
   A. Data that should not be deleted is deleted\
   B. Being unable to delete any data\
   C. Data that should be deleted is not deleted\
   D. Data containing NULL values is deleted\

4. (Single choice) Relational normalization theory is used to solve certain problems in relational database design, but it does NOT include the following () problem.\
   A. Update anomaly\
   B. Improving query speed\
   C. Data redundancy\
   D. Data inconsistency\

5. (Single choice) In relation schema R, the semantics of the functional dependency X→Y is\
   A. In some relation instance of R, if two tuples have equal X values, then their Y values are also equal\
   B. In every relation instance of R, if two tuples have equal X values, then their Y values are also equal\
   C. In some relation instance of R, the Y value should equal the X value\
   D. In every relation instance of R, the Y value should equal the X value\

6. (Single choice) In relation schema normalization, the relationship among normal forms is ()\
   A. 1NF⊆2NF⊆3NF\
   B. 1NF=2NF=3NF\
   C. 3NF⊆2NF⊆1NF\
   D. No inclusion relationship\

7. (Single choice) If relation schema R has no non-prime attributes, then\
   A. R is in 1NF but not necessarily in 2NF\
   B. R is in 2NF but not necessarily in 3NF\
   C. R is in 3NF but not necessarily in BCNF\
   D. R is in BCNF\

8. (Single choice) If there is a relation schema R(A,B,C) where A, B, and C have no functional dependencies among them, which of the following statements is correct?\
   A. R is in 1NF but not necessarily in 2NF\
   B. R is in 2NF but not necessarily in 3NF\
   C. R is in 3NF but not necessarily in BCNF\
   D. R is in BCNF\

9. (Single choice) A relation schema in BCNF\
   A. Has eliminated insertion and deletion anomalies\
   B. Has eliminated insertion and deletion anomalies and data redundancy\
   C. Still has insertion and deletion anomalies\
   D. Within the scope of functional dependencies, has eliminated insertion and deletion anomalies\

10. (Single choice) Suppose the functional dependency on relation schema R(A,B) is A→B. Then, within the scope of functional dependencies, R belongs at most to\
   A. 1NF\
   B. 2NF\
   C. 3NF\
   D. BCNF\

11. (Single choice) Given the functional dependency set F={A→B,C→B} on relation schema R(A,B,C), the candidate key(s) of R is/are\
   A. AB\
   B. ABC\
   C. BC\
   D. AC\

12. (Single choice) Given the functional dependency set F={A→B,C→B,B→C,B→D} on relation R(A,B,C,D), the candidate key(s) of R is/are\
   A. A\
   B. AC\
   C. ACD\
   D. ABC\

13. (Single choice) Given relation schema R(U,F), U={A,B,C,D}, F={B→A,D→A,A→E,AC→B}, its candidate key(s) is/are\
   A. ABD\
   B. ABE\
   C. ACD\
   D. CD\

14. (Single choice) Given relation schema R(U,F), U={A,B,C,D,E}, F={A→C,C→D,B→C,DE→C,CE→A}, the candidate key(s) of this schema is/are ()\
   A. BE\
   B. BCE\
   C. ADE\
   D. ABD\

15. (Fill in the blank) Relation schema normalization needs to consider dependencies among data. People have proposed many types of data dependencies, among which the most important is ____________\

16. (Fill in the blank) If relation schema R is in second normal form and every non-prime attribute is not transitively dependent on the candidate key of R, then R is called a () normal form relation schema.\

17. (Fill in the blank) If all attributes in relation schema R are prime attributes, then the degree of normalization of R reaches at least the () normal form.\

18. (Fill in the blank) If all attributes of a relation together form a candidate key, then the lowest normal form that the relation can satisfy is the () normal form.\

19. (Fill in the blank) If all candidate keys of relation schema R are single attributes, then R belongs at least to the () normal form.\

20. (Fill in the blank) Within the scope of functional dependencies, () reaches the highest degree of normalization.\

21. (Fill in the blank) If a relation is in 1NF and each of its non-prime attributes is ____________ the candidate key, then the relation is in 2NF.\

22. (Fill in the blank) Three parts (1), seven parts (2), twelve parts (3) is the basic rule of database construction.\

---

## Chapter 7 Database Design

### Chapter 7 Database Design (10 questions)

1. (Single choice) The result obtained in the conceptual structure design phase of database design is\
   A. Data requirements described by a data dictionary\
   B. The conceptual structure represented by an E-R diagram\
   C. The logical data structure supported by a certain DBMS\
   D. The physical structure including storage structure and access methods\

2. (Single choice) () is a tool used to describe the conceptual structure of a database.\
   A. Two-dimensional table\
   B. Relational model\
   C. E-R diagram\
   D. Data flow diagram\

3. (Single choice) In database design, using an E-R diagram to describe the information structure without involving the representation of information in a computer corresponds to the database's\
   A. Requirements analysis phase\
   B. Logical structure design phase\
   C. Conceptual structure design phase\
   D. Physical structure design phase\

4. (Single choice) In database design, the E-R diagram is produced in ()\
   A. Requirements analysis phase\
   B. Physical structure design phase\
   C. Logical structure design phase\
   D. Conceptual structure design phase\

5. (Single choice) When merging sub-E-R diagrams, inconsistencies, i.e., conflicts, in the sub-diagrams must be eliminated. Conflicts among sub-E-R diagrams mainly fall into three categories: attribute conflicts, naming conflicts, and structural conflicts. A naming conflict refers to ()\
   A. A name being too long or too short\
   B. The same name with different meanings, or different names with the same meaning\
   C. Attribute type conflict\
   D. Conflict in attribute value units\

6. (Single choice) In database design, the phase in which the E-R diagram tool is used is\
   A. Requirements analysis phase\
   B. Physical structure design phase\
   C. Database implementation phase\
   D. Conceptual structure design phase\

7. (Single choice) In database design, a student's student number is defined as character type in one local application and as integer type in another local application. During integration, there exists\
   A. Attribute conflict\
   B. Naming conflict\
   C. Relationship conflict\
   D. Structural conflict\

8. (Single choice) When converting an E-R model to relation schemas, if an M:N relationship is converted into a relation schema, the candidate key of that relation schema is\
   A. The key of the entity at the M end\
   B. The key of the entity at the N end\
   C. The combination of the keys of the entities at the M end and the N end\
   D. Other attributes selected anew\

9. (Single choice) In an E-R model, if there are 3 different entity types and 3 m:n relationships, according to the rules for converting an E-R model into relation schemas, the number of relations after conversion is\
   A. 4\
   B. 5\
   C. 6\
   D. 7\

10. (Fill in the blank) When merging sub-E-R diagrams, the main conflicts are of three types: attribute conflicts, naming conflicts, and () conflicts.\
