# Database Principles and Applications Review Outline

## Chapter 1 Introduction

### 1. Data

A record of symbols that describes things; it is the basic object stored in a database. The meaning of data is called the semantics of data, and data and its semantics are inseparable.

### 2. Database (DB)

A collection of large amounts of data that is stored in a computer for a long time, organized, and shareable.

Basic characteristics:

1. Data is organized, described, and stored according to a certain data model.
2. Data can be shared by various users.
3. Redundancy is relatively low.
4. Data independence is relatively high (unrelated to application programs).
5. Easy to extend.

### 3. Database Management System (DBMS)

A database management system (DBMS) is a layer of data management software located between users and the operating system.

### 4. Database System (DBS)

A system for storing, managing, processing, and maintaining data, consisting of the database, the database management system, application programs, and the database administrator.

1. The database provides the data storage function.
2. The database management system provides functions such as data organization, access, management, and maintenance.
3. The database application system uses the database according to application requirements.
4. The database administrator is responsible for the overall management of the database system.

### 5. Three Stages of Database Management Technology

Database management technology has gone through three stages: manual management, file systems, and database systems.

### 6. Characteristics of Database Systems

1. Structured data.
2. High data sharing, low redundancy, and easy extension.
3. High data independence.
4. Data is uniformly managed and controlled by the database management system.

### 7. Data Model

A data model is an abstraction of the data characteristics of the real world; it is the core and foundation of a database system.

### 8. Conceptual Model

The conceptual model is also called the information model. It models data and information from the user's point of view and is used for database design.

### 9. Logical Model and Physical Model

- The logical model mainly includes the network model, hierarchical model, relational model, object-oriented data model, object-relational data model, semi-structured data model, and so on. It models data from the perspective of the computer system and is used for DBMS implementation.
- The physical model is the abstraction of data at the lowest level. It describes the representation and access methods of data inside the system, as well as the storage and access methods on disk or tape.

### 10. Basic Concepts in the Conceptual Model

1. **Entity**: An objectively existing and mutually distinguishable thing is called an entity.
2. **Attribute**: A certain characteristic possessed by an entity is called an attribute.
3. **Key**: A set of attributes that uniquely identifies an entity is called a key.
4. **Relationship**: The relationships within things and between things in the real world are reflected in the information world as relationships within entity (types) and between entity (types). Relationships between entities include one-to-one, one-to-many, and many-to-many types.

### 11. Representation Method of the Conceptual Model

The E-R model.

### 12. Components of a Data Model

Data structure, data operation, and data integrity constraints.

### 13. Common Data Models

1. **Hierarchical model**: The earliest data model to appear in database systems. It uses a tree structure to represent various entities and the relationships between entities. It can only handle one-to-many entity relationships. Typical representative: IBM's IMS.
2. **Network model**: It uses a network structure to represent various entities and the relationships between entities. It can handle many-to-many entity relationships. The hierarchical model is a special case of the network model. Typical representative: the DBTG system.
3. **Relational model**: It is the most important data model. From the user's point of view, the logical structure of data in the relational model is a two-dimensional table, which consists of rows and columns.
   - Relation: A relation corresponds to what is usually called a table.
   - Tuple: A row in a table is a tuple.
   - Attribute: A column in a table is an attribute; giving each attribute a name gives the attribute name.
   - Primary key: Also called the key. It is an attribute group in a table that can uniquely determine a tuple.
   - Domain: A set of values with the same data type. The value range of an attribute comes from a certain domain.
   - Component: An attribute value in a tuple.
   - Relation schema: Relation name (attribute 1, attribute 2, ..., attribute n).
   - Integrity constraints: Entity integrity, referential integrity, and user-defined integrity.

### 14. Three-Level Schema Architecture

Three-level schema: external schema, schema, and internal schema.

1. **Schema**: Also called the logical schema. It is the description of the logical structure and characteristics of all data in the database, and it is the public data view of all users. A database has only one schema.
2. **External schema**: Also called a subschema or user schema. It is the description of the logical structure and characteristics of the local data that database users can see and use, and it is the data view of database users. A database can have multiple external schemas.
3. **Internal schema**: Also called the storage schema. It is the description of the physical structure and storage method of data, and it is the organization method of data inside the database. A database has only one internal schema.

### 15. Two-Level Mappings

Two-level mappings: external schema/schema mapping and schema/internal schema mapping.

1. **External schema/schema mapping**: Guarantees the logical independence of data and programs.
2. **Schema/internal schema mapping**: Guarantees the physical independence of data and programs.

### 16. Composition of a Database System

- Database
- Database management system
- Application programs
- Database administrator

## Chapter 2 Relational Database

### 1. Relation

Entities in the real world and various relationships between entities are all represented by relations.

1. **Domain**: A set of values with the same data type.
2. **Cartesian product**: A set operation on domains. D1×D2×...×Dn = {(d1, d2, ..., dn) | di ∈ Di, i = 1, 2, ..., n}.
3. **Tuple**: Each element (d1, d2, ..., dn) in the Cartesian product is called a tuple.
4. **Cardinality**: The number of different values a domain allows.
5. **Relation**: A subset of D1×D2×...×Dn is called a relation on domains D1, D2, ..., Dn, denoted R(D1, D2, ..., Dn).

### 2. Three Types of Relations

1. Base table
2. Query table
3. View table

### 3. Six Properties of a Basic Relation

1. Columns are homogeneous (they come from the same domain).
2. Different columns can come from the same domain, and different attributes must be given different attribute names.
3. The order of columns can be changed arbitrarily.
4. The order of rows can be changed arbitrarily.
5. The candidate key of any two tuples cannot take the same value.
6. Components must be atomic values.

### 4. Relation Schema

Formally represented as: R(U, D, DOM, F), abbreviated as R(U).

- R: relation name
- U: the set of attribute names that make up the relation
- D: the domains from which the attributes in U come
- DOM: the set of mappings from attributes to domains
- F: the set of data dependencies between attributes

### 5. Relational Operations

Two major parts: query operations and update operations (insert, delete, modify).

### 6. Five Basic Query Operations

Selection, projection, union, difference, Cartesian product.

### 7. Relational Data Language

1. Relational algebra language

### 8. Relational Integrity

It is a certain constraint condition on a relation.

- Entity integrity: Primary attributes are unique and cannot be null.
- Referential integrity: It defines the reference relationship between the foreign key and the primary key; the foreign key can take a null value or a certain primary key value.
- User-defined integrity: It reflects the semantic requirements that the data involved in a specific application must satisfy.

### 9. Relational Algebra Operations

| Operator category | Operator | Meaning |
| --- | --- | --- |
| Set operators | ∪ | Union |
| Set operators | - | Difference |
| Set operators | ∩ | Intersection |
| Set operators | × | Cartesian product |
| Specialized relational operators | σ | Selection |
| Specialized relational operators | π | Projection |
| Specialized relational operators | ⋈ | Join |
| Specialized relational operators | ÷ | Division |

Example: 2.4, 2.5, 2.6, 2.11, 2.12, 2.13

Exercises: 6

## Chapter 3 Standard Language SQL for Relational Databases

### 1. SQL

SQL (Structured Query Language) is the standard language for relational databases.

### 2. Characteristics of SQL

SQL integrates the functions of data query, data manipulation, data definition, and data control. Its characteristics:

1. Comprehensive and unified (entities and the relationships between entities are all represented by relations, and each operation requires only one operator).
2. Highly non-procedural (conducive to improving data independence).
3. Set-oriented operation mode (a set of tuples).
4. The same syntax structure supports multiple usage methods (a standalone language, and also an embedded language).
5. The language is concise, easy to learn and use.

### 3. SQL Supports the Three-Level Schema Architecture of Relational Databases

### 4. Student-Course Schema

- Student table: Student(Sno, Sname, Ssex, Sage, Sdept)
- Course table: Course(Cno, Cname, Cpno, Ccredit)
- Student course selection table: SC(Sno, Cno, Grade)

### 5. Hierarchical Database Object Naming Mechanism

Modern relational database management systems provide a hierarchical database object naming mechanism:

- Multiple databases can be created in an instance of a relational database management system
- Multiple schemas can be created in a database
- A schema usually includes multiple database objects such as tables, views, and indexes

### 6. Defining and Dropping Schemas

1. `CREATE SCHEMA "S-T" AUTHORIZATION WANG;`
2. `DROP SCHEMA <schema name> <CASCADE|RESTRICT>`
   - CASCADE (cascade): Drops all database objects in the schema while dropping the schema.
   - RESTRICT (restrict): If the schema has subordinate database objects defined (such as tables, views, etc.), the drop statement is rejected. It can be executed only when the schema has no subordinate objects.

### 7. Defining, Dropping, and Modifying Base Tables

1. Create a base table:

   ```sql
   CREATE TABLE <table name>
     (<column name> <data type> [ <column-level integrity constraint> ]
      [,<column name> <data type> [ <column-level integrity constraint> ] ]
      ...
      [,<table-level integrity constraint> ] );
   ```

   Example: 3.5, 3.6, 3.7

2. Data types: Specify the type and length of an attribute. char(n), varchar(n), int, smallint, numeric(p,d), boolean, etc.
3. Modify a base table:

   ```sql
   ALTER TABLE <table name>
     [ ADD [COLUMN] <new column name> <data type> [ integrity constraint ] ]
     [ ADD <table-level integrity constraint> ]
     [ DROP [COLUMN] <column name> [CASCADE|RESTRICT] ]
     [ DROP CONSTRAINT <integrity constraint name> [RESTRICT|CASCADE] ]
     [ ALTER COLUMN <column name> <data type> ] ;
   ```

   Example: 3.8, 3.9, 3.10

4. Drop a base table: `DROP TABLE <table name> [RESTRICT|CASCADE];`

### 8. Creating and Dropping Indexes

1. Purpose of creating an index: to speed up queries.
2. Common indexes: indexes on sequential files, B+ tree indexes, hash indexes, bitmap indexes.
3. The database administrator or the owner of the table (the person who created the table) creates the index, and the relational database management system completes the index automatically.
4. Create an index:

   ```sql
   CREATE [UNIQUE] [CLUSTER] INDEX <index name>
     ON <table name> (<column name> [<order>] [,<column name> [<order>]] ...)
   ```

5. Rename an index: `ALTER INDEX <old index name> RENAME TO <new index name>;`
6. Drop an index: `DROP INDEX <index name>;`

### 9. Single-Table Queries

1. General format of the SELECT statement:

   ```sql
   SELECT [ALL|DISTINCT] <target column expression> [,<target column expression>] ...
   FROM <table or view name> [,<table or view name>] ... | (SELECT statement) [AS] <alias>
   [WHERE <condition expression>]
   [GROUP BY <column name 1> [HAVING <condition expression>]]
   [ORDER BY <column name 2> [ASC|DESC]];
   ```

   Example: 3.16, 3.18, 3.19, 3.21, 3.25, 3.30, 3.38, 3.40, 3.41, 3.43, 3.46, 3.48

2. Query conditions
3. Aggregate functions: count(), sum(), avg(), max(), min()

### 10. Join Queries

Queries that involve more than two tables at the same time.

1. Example: 3.51, 3.53

### 11. Nested Queries

A query in which one query block is nested in the WHERE clause or HAVING phrase condition of another query block.

1. The upper query block is called the outer query or parent query, and the lower query block is called the inner query or subquery.
2. The ORDER BY clause cannot be used in a subquery.
3. Example: 3.57, 3.59
4. Example: 3.60
5. A subquery with the EXISTS predicate does not return any data; it only produces the logical truth value "true" or the logical false value "false". Example: 3.62
6. Types of set operations: union operation UNION, intersection operation INTERSECT, difference operation EXCEPT. Example: 3.66, 3.68
7. A subquery can appear not only in the WHERE clause but also in the FROM clause; in this case, the temporary derived table (Derived Table) generated by the subquery becomes the query object of the main query.

### 12. Data Insertion

1. Insert a tuple:

   ```sql
   INSERT INTO <table name> [(<attribute column 1> [,<attribute column 2>] ...)]
   VALUES (<constant 1> [,<constant 2>] ...);
   ```

   Example: 3.71

2. Insert subquery results:

   ```sql
   INSERT INTO <table name> [(<attribute column 1> [,<attribute column 2>] ...)]
   subquery;
   ```

   Example: 3.74

### 13. Data Modification

```sql
UPDATE <table name>
SET <column name>=<expression> [,<column name>=<expression>] ...
[WHERE <condition>];
```

Example: 3.75

### 14. Data Deletion

```sql
DELETE FROM <table name>
[WHERE <condition>];
```

Example: 3.78

### 15. Null Value Handling

1. A null value is a value that is "unknown" or "nonexistent" or "meaningless".
2. To determine whether the value of an attribute is null, use IS NULL or IS NOT NULL.
3. Attributes defined with a NOT NULL constraint cannot take null values, and key attributes cannot take null values.

### 16. Views

A virtual table, derived from one or several base tables (or views); it stores only the definition of the view, not the data corresponding to the view.

1. Create a view:

   ```sql
   CREATE VIEW <view name> [(<column name> [,<column name>] ...)]
   AS <subquery>
   [WITH CHECK OPTION];
   ```

   Example: 3.86

2. Drop a view: `DROP VIEW <view name> [CASCADE];`

   Example: 3.93

3. Querying a view is the same as querying a base table.

   Example: 3.94

4. Updating a view: Inserting, deleting, and updating data through a view is actually an update to the base table.

   Example: 3.97

   Not all views are updatable.

5. Functions of views:
   - Views can simplify user operations
   - Views allow users to view the same data from multiple angles
   - Views provide a certain degree of logical independence for database refactoring
   - Views can provide security protection for confidential data
   - Proper use of views can express queries more clearly

Exercises: 5 (1-8)

## Chapter 4 Database Security

### 1. Data Protection

Data protection of a database mainly includes data security and data integrity.

### 2. Database Security

Database security refers to protecting the database to prevent data leakage, alteration, or destruction caused by illegal use.

### 3. Insecure Factors of Databases

1. Malicious access to and destruction of the database by unauthorized users
2. Leakage of important or sensitive data in the database
3. Vulnerability of the security environment

### 4. Four Indicators of the TCSEC/TDI Security Standard

Security policy, accountability, assurance, and documentation.

### 5. TCSEC/TDI Security Level Classification

### 6. Database Security Control

1. Security technologies: user identity authentication, multi-level access control, auditing, views, data encryption.
2. User identity authentication methods: static password authentication, dynamic password authentication, biometric authentication, smart card authentication.
3. The access control mechanism consists of two parts: user permissions and legal permission checking.
4. Discretionary access control: implemented through the SQL GRANT and REVOKE statements.

   General format of the GRANT statement:

   ```sql
   GRANT <permission> [,<permission>] ...
   ON <object name> [,<object name>] ...
   TO <user> [,<user>] ...
   [WITH GRANT OPTION];
   ```

   Example: 4.1, 4.2, 4.4

   Users who receive permissions: can be one or more users, or Public (all users); circular authorization is not allowed.

5. REVOKE statement:

   ```sql
   REVOKE <permission> [,<permission>] ...
   ON <object name> [,<object name>] ...
   FROM <user> [,<user>] ... [CASCADE|RESTRICT];
   ```

   Example: 4.8, 4.9

6. Create a user: `CREATE USER <username> [WITH] [DBA|RESOURCE|CONNECT]`

   - A user with CONNECT permission cannot create new users, cannot create schemas, and cannot create base tables; they can only log in to the database.
   - A user with RESOURCE permission can create base tables and views, but cannot create schemas or new users.
   - A user with DBA permission is a superuser in the system.

7. Database role: a named set of permissions related to database operations; a role is a collection of permissions. A role can be created for a group of users with the same permissions.

   ```sql
   CREATE ROLE <role name>
   GRANT <permission> [,<permission>] ...
   ON object name
   TO <role> [,<role>] ...
   ```

Exercises: 5, 6

## Chapter 5 Database Integrity

### 1. Database Integrity

Database integrity refers to the correctness and compatibility of data.

### 2. Entity Integrity

Entity integrity is defined with PRIMARY KEY in CREATE TABLE.

1. A key consisting of a single attribute can be defined as a column-level constraint or a table-level constraint.
2. A key consisting of multiple attributes can only be defined as a table-level constraint.
3. Entity integrity rules are checked automatically: check whether the primary key value is unique; check whether each attribute of the primary key is null.

Example: 5.1

### 3. Referential Integrity

Referential integrity is defined in CREATE TABLE by using the FOREIGN KEY phrase to define which columns are foreign keys and the REFERENCES phrase to specify which tables' primary keys these foreign keys reference.

1. When performing insert, delete, and update operations on the referenced table and the referencing table, referential integrity may be violated and must be checked.

   Example: 5.3

### 4. User-Defined Integrity

User-defined integrity: semantic requirements that the data of a specific application must satisfy.

1. Defining constraints on attributes in CREATE TABLE:
   - Column value is not null (NOT NULL)
   - Column value is unique (UNIQUE)
   - Check whether the column value satisfies a condition expression (CHECK)

   Example: 5.5, 5.6, 5.7, 5.8

2. In CREATE TABLE, the CHECK phrase can be used to define constraints on tuples, that is, tuple-level restrictions.

   Example: 5.9

### 5. Integrity Constraint Naming Clause

1. `CONSTRAINT <integrity constraint name> <integrity constraint>`

   `<integrity constraint>` includes NOT NULL, UNIQUE, PRIMARY KEY phrase, FOREIGN KEY phrase, CHECK phrase, etc.

   Example: 5.10

2. Use the ALTER TABLE statement to modify the integrity restrictions in a table.

   Example: 5.13

### 6. Triggers

1. A trigger is a special event-driven procedure defined by users on a relational table.
2. Triggers are stored in the database server; insert, delete, and update operations performed by users on the table are automatically activated by the server on the corresponding triggers.
3. Syntax in SQL Server:

   ```sql
   create trigger trigger name
   on table name instead of/after trigger event (insert, update, delete)
   As
       trigger action body
   ```

   Example: 5.18 (changed to SQL Server syntax)

4. Triggers can only be defined on base tables, not on views.
5. Trigger execution is activated by trigger events and executed automatically by the database server; multiple triggers can be defined on one data table.
6. `DROP TRIGGER <trigger name>`

Exercises: 6, 8 (use triggers)

## Chapter 6 Relational Data Theory

### 1. Database Normalization Theory

Database normalization theory: a powerful tool for database logical design.

### 2. Triple Representation of a Relation Schema

A relation schema is viewed as a triple: `R<U,F>`, where U is a set of attributes and F is a set of data dependencies on the attribute set U.

### 3. Data Dependency

Data dependency: a constraint relationship between attributes within a relation.

1. Functional dependency
2. Multivalued dependency

### 4. A "Good" Schema

A "good" schema should not have insertion anomalies, deletion anomalies, or update anomalies, and data redundancy should be as small as possible.

### 5. Functional Dependency

1. **Definition 6.1**: Let R(U) be a relation schema on attribute set U, and let X and Y be subsets of U. If for any possible relation r of R(U), there cannot be two tuples in r whose attribute values on X are equal while their attribute values on Y are unequal, then "X functionally determines Y" or "Y is functionally dependent on X" is said to hold, denoted X -> Y.
2. X -> Y, but Y ⊈ X, then X -> Y is called a nontrivial functional dependency.
3. X -> Y, but Y ⊆ X, then X -> Y is called a trivial functional dependency.
4. **Definition 6.2**: In R(U), if X -> Y, and for every proper subset X' of X, X' ↛ Y, then Y is said to be fully functionally dependent on X, denoted X ->F Y.
5. If X -> Y, but Y is not fully functionally dependent on X, then Y is said to be partially functionally dependent on X, denoted X ->P Y.
6. **Definition 6.3**: In R(U), if X -> Y (Y ⊈ X), Y ↛ X, Y -> Z, Z ⊈ Y, then Z is said to be transitively functionally dependent on X (transitive functional dependency). Denoted X ->(transitive) Z.

### 6. Key

1. **Definition 6.4**: Let K be an attribute or attribute combination in `R<U,F>`. If K ->F U, then K is called a candidate key of R.
2. If U is partially functionally dependent on K, that is, K ->P U, then K is called a superkey. A candidate key is the smallest superkey, that is, no proper subset of K is a candidate key.
3. If relation schema R has multiple candidate keys, one of them is selected as the primary key.
4. **Definition 6.5**: If an attribute or attribute group X in relation schema R is not a key of R, but X is a key of another relation schema, then X is called the external key (Foreign key) of R, also called the foreign key.

### 7. Normal Form

A normal form is a collection of relation schemas that conform to a certain level.

1NF ⊃ 2NF ⊃ 3NF ⊃ BCNF ⊃ 4NF ⊃ 5NF

### 8. 1NF

1NF: Every component must be an indivisible data item.

### 9. 2NF

1. **Definition 6.6**: If relation schema R ∈ 1NF, and every non-primary attribute is fully functionally dependent on every candidate key, then R ∈ 2NF.

   Example: 6.4

### 10. 3NF

1. **Definition 6.7**: Let relation schema `R<U,F>` ∈ 1NF. If there do not exist such a key X, attribute group Y, and non-primary attribute Z (Z ⊈ Y) in R that X -> Y and Y -> Z hold while Y ↛ X does not hold, then `R<U,F>` ∈ 3NF.

### 11. BCNF

1. **Definition 6.8**: Let relation schema `R<U,F>` ∈ 1NF. If whenever X -> Y and Y ⊈ X, X must contain a key, then `R<U,F>` ∈ BCNF.
   - All non-primary attributes are fully functionally dependent on each candidate key
   - All primary attributes are fully functionally dependent on each candidate key that does not contain them
   - No attribute is fully functionally dependent on any set of attributes that is not a key

Exercises: 2, 6

## Chapter 7 Database Design

### 1. Database Design

Database design: For a given application environment, construct (design) an optimized database logical schema and physical structure, and on this basis build the database and its application system so that it can effectively store and manage data and satisfy various users' application requirements, including information management requirements and data operation requirements.

### 2. Goal of Database Design

The goal of database design is to provide an information infrastructure and a highly efficient operating environment for users and various application systems.

### 3. Characteristics of Database Design

1. Thirty percent technology, seventy percent management, one hundred and twenty percent basic data;
2. Combination of structural design and behavioral design.

### 4. Database Design Methods and Requirements

Database design requires knowledge and techniques from many aspects. Common design methods: New Orleans, E-R model, 3NF, UML, etc.

### 5. Six Stages of Database Design

Requirements analysis (foundation), conceptual structure design (conceptual model - key), logical structure design (data model), physical structure design (physical structure), database implementation, database operation and maintenance.

### 6. Requirements Analysis

1. Analyze user requirements: information requirements, processing requirements, security and integrity requirements.
2. Communicate continuously and in depth with users to gradually determine their actual requirements.
3. Analysis method: Structured Analysis (SA) adopts a top-down, layer-by-layer decomposition approach.

### 7. Data Dictionary

1. It is a description of the data in the database, that is, metadata, not the data itself.
2. It is established during the requirements analysis stage.
3. It includes: data items, data structures, data flows, data stores, and processing procedures.

### 8. Conceptual Model

1. The process of abstracting the user requirements obtained from requirements analysis into an information structure (that is, the conceptual model) is conceptual structure design.
2. Tool for describing the conceptual structure: the E-R model (entity, attribute, relationship).
3. Relationships between entities: one-to-one 1:1, one-to-many 1:n, many-to-many m:n.
4. E-R diagram: entities are represented by rectangles, attributes by ellipses, and relationships by diamonds.
5. Example: the E-R diagram of the student records management subsystem.
6. Principles for dividing entities and attributes:
   - As an attribute, it cannot have properties that need to be described; it must be an indivisible data item and cannot contain other attributes.
   - An attribute cannot have relationships with other entities.

### 9. Logical Structure Design

1. Convert the E-R diagram into a relational model: convert entity types, entity attributes, and relationships between entity types into relation schemas.
2. Conversion principle: One entity type is converted into one relation schema; the attributes of the relation are the attributes of the entity, and the key of the relation is the key of the entity.
3. Conversion of relationships:
   - A 1:1 relationship can be converted into an independent relation schema, or merged with the relation schema corresponding to either end.
   - A 1:n relationship can be converted into an independent relation schema, or merged with the relation schema corresponding to the n end.
   - An m:n relationship is converted into one relation schema.
4. The result of database logical design is not unique; the optimization of the relational data model is usually guided by normalization theory.
5. Perform necessary decomposition on relation schemas to improve data operation efficiency and storage space utilization. It is divided into horizontal decomposition and vertical decomposition.
6. Define user subschemas (external schemas), mainly considering users' habits and convenience:
   - Use aliases that better match users' habits;
   - Define different views for users at different levels to ensure system security;
   - Simplify users' use of the system.

### 10. Physical Structure Design

1. The storage structure and access methods of a database on physical devices are called the physical structure of the database; it depends on the selected database management system.
2. The focus of physical structure evaluation: time and space efficiency.
3. During the database operation stage, database maintenance work is completed by the database administrator:
   - Database dump and recovery
   - Database security and integrity control
   - Database performance monitoring, analysis, and improvement
   - Database reorganization and reconstruction

Exercises: 7, 8

## Chapter 8 Database Programming

### 1. Two Usage Methods of the SQL Language

The SQL language provides 2 usage methods: interactive and embedded.

### 2. Embedded SQL

Embedded SQL: Embedding SQL statements in a programming language, such as C, C++, etc. (host language).

1. Embedded SQL is processed by a precompilation method.
2. Communication with the host language: SQL communication area, host variables, cursors.

### 3. Procedural SQL

Procedural SQL: An extension of SQL that adds procedural statement functionality.

1. The basic structure is a block; all procedural SQL programs consist of blocks, and each block completes one logical operation.
2. Definition of variables and constants, assignment statements, conditional control statements, loop control statements, error handling.
3. Procedural SQL blocks have two types: named blocks and anonymous blocks.

### 4. Stored Procedures

1. A procedure written in procedural SQL statements, compiled and optimized, and stored in the database server; it only needs to be called when used.
2. Advantages: (1) high execution efficiency; (2) reduces communication between the client and the server; (3) facilitates the implementation of enterprise rules.
3. Create a stored procedure:

   ```sql
   CREATE PROCEDURE procedure name ([parameter 1, parameter 2, ...])
   AS
       <procedural SQL block>
   ```

   Example: 8.5 (changed to SQL Server statement)

4. Execute a stored procedure: `exec stored procedure name (parameter 1......)`
5. Drop a stored procedure: `drop stored procedure name`

### 5. Functions

1. Functions are similar to stored procedures; the difference is that a function must specify the return type.
2. Create a function:

   ```sql
   CREATE FUNCTION function name ([parameter 1, parameter 2, ...]) RETURNS <type>
   Begin
       <procedural SQL block>
   End
   ```

   Example: custom function: query the average grade of students who selected a certain course

Exercises: 2 (use stored procedures for (1)(3), and a function for (2))

## Chapter 9 Relational Database Storage Management

### 1. Data Organization

1. Logical organization method: tablespace-segment-partition-data block. One tablespace corresponds to one or more physical files on disk, but one physical file can belong to only one tablespace.
2. Physical organization method: file-block-record.
3. Record representation:
   - Fixed-length record storage: each record occupies the same amount of space
   - Variable-length record storage: each record occupies a different amount of space
4. Organization of relational tables: heap storage, sequential storage, multi-table clustered storage, B+ tree storage, hash storage.
5. Index structures: sequential table index, secondary index, B+ tree index, hash index, bitmap index.

## Chapter 10 Relational Query Processing and Query Optimization

### 1. Query Processing

1. Query processing: the process by which a relational database management system executes query statements; its task is to convert query statements submitted by users into efficient query execution plans.
2. Divided into 4 stages: query analysis, query checking, query optimization, query execution.
3. Task of query analysis: scan, lexical analysis, and syntax analysis of query statements.
4. Task of query checking: perform semantic analysis, view conversion, etc.
5. Query optimization: algebraic optimization and physical optimization.
6. Query execution: generate a query execution plan according to the execution strategy obtained by the optimizer, and generate code for execution by a code generator.
7. A selection operation involving only one relation is generally implemented by full-table scan or an index-based algorithm.

### 2. Query Optimization

1. Relational query optimization is a key factor affecting the performance of a relational database management system.
2. Advantages of query optimization: users do not need to consider how best to express a query to achieve better efficiency; the system decides.
3. For selection and join operations, perform the selection operation first, so that the number of tuples participating in the join can be greatly reduced.

### 3. Algebraic Optimization

1. Improve query efficiency through equivalent transformations of relational algebra expressions.
2. Common equivalence transformation rules:
   1. Commutative law of join and Cartesian product
   2. Associative law of join and Cartesian product
   3. Cascade law of projection
   4. Cascade law of selection
   5. Commutative law of selection and projection operations
   6. Commutative law of selection and Cartesian product
   7. Distribution law of selection over union
   8. Distribution law of selection over difference
   9. Distribution law of selection over natural join
   10. Distribution law of projection over Cartesian product
   11. Distribution law of projection over union

Exercises: 4

## Chapter 11 Database Recovery Technology

### 1. Transaction

1. A transaction is a database operation sequence defined by the user; these operations are either all done or not done at all, and it is an indivisible unit of work.
2. A program usually contains multiple transactions.
3. Statements for defining transactions: begin transaction, commit, rollback.
4. ACID properties of transactions:
   - Atomicity
   - Consistency
   - Isolation
   - Durability

### 2. Database Recovery

Database recovery: The database management system must have the function of restoring the database from an erroneous state to a known correct state (also called a consistent state or complete state).

### 3. Types of Failures

1. Failures within a transaction: failures discovered by the transaction program itself and unexpected failures that cannot be handled by the application program. Recovery strategy adopted: transaction undo (UNDO).
2. System failure: Called a soft failure; it refers to any event that causes the system to stop running, requiring the system to restart. Recovery strategy adopted: transaction undo (UNDO) and redo (REDO).
3. Media failure: Called a hard failure; it refers to external storage failure (disk damage, etc.).
4. Computer virus: A man-made failure or destruction; a computer program developed by some pranksters.

### 4. Implementation Techniques of Recovery

1. The most commonly used techniques for establishing redundant data: data dump and log file registration.
2. A dump is the process in which the database administrator periodically copies the entire database to tape, disk, or other storage media for preservation.
3. Dumps are divided into: static dumps and dynamic dumps.
4. It is necessary to record the modification activities of each transaction on the database during a dynamic dump and establish a log file.
5. Dumps are also divided into: mass dumps and incremental dumps.
6. A log file is a file used to record the update operations of transactions on the database. Two formats:
   - Log files in units of records
   - Log files in units of data blocks
7. Principles for registering log files:
   1. The order of registration strictly follows the time order of concurrent transaction execution;
   2. Write the log file first, then write the database.

### 5. Recovery Strategies

1. Recovery from transaction failure: completed automatically by the system; transparent to users and requires no user intervention.
2. Recovery from system failure: completed automatically by the system upon restart; requires no user intervention.
3. Recovery from media failure: reinstall the database and redo completed transactions; requires database administrator intervention.

### 6. Recovery Technology with Checkpoints

1. Add checkpoint records to the log file, add a restart file, and have the recovery subsystem dynamically maintain the log while logging.
2. When a system failure occurs, the recovery subsystem adopts different recovery strategies according to the different states of transactions.

Exercises: 4, 5

## Chapter 12 Concurrency Control

### 1. Concurrency Control

1. To make full use of system resources and give play to the characteristics of shared database resources, multiple transactions should be allowed to execute in parallel.
2. In a single-processor system, parallel execution of transactions means that the parallel operations of these parallel transactions run alternately and interleaved.
3. A transaction is the basic unit of concurrency control.
4. Data inconsistencies caused by concurrent operations include lost modifications, non-repeatable reads, and reading "dirty" data.
5. Main techniques of concurrency control: locking, timestamps, optimistic control methods, multi-version concurrency control, etc.

### 2. Locking

1. Before transaction T operates on a certain data object (such as a table, record, etc.), it first sends a request to the system to lock it; this is called locking.
2. Types of locks: exclusive lock (X lock/write lock) and shared lock (S lock/read lock).

### 3. Locking Protocols

1. When using X locks and S locks to lock data objects, some rules need to be agreed upon; these rules are locking protocols.
2. Level-one locking protocol: Transaction T must first apply an X lock on data R before modifying it, and release it only when the transaction ends. The level-one locking protocol can prevent lost modifications and guarantees that transaction T is recoverable.
3. Level-two locking protocol: The level-one locking protocol plus transaction T must first apply an S lock on data R before reading it, and the S lock can be released after reading. The level-two locking protocol can prevent lost modifications and reading "dirty" data.
4. Level-three locking protocol: The level-one locking protocol plus transaction T must first apply an S lock on data R before reading it, and release it only when the transaction ends. The level-three locking protocol can prevent lost modifications, reading dirty data, and non-repeatable reads.

### 4. Livelock and Deadlock

1. Transaction T is in a state of waiting forever, which is called livelock. Solution strategy: first come, first served.
2. Transactions T1 and T2 are in a state of waiting for each other, forming a deadlock.
