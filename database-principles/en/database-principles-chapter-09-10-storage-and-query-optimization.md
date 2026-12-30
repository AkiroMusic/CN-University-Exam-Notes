# Chapters 9–10: How Data Is Stored, How Queries Get Faster

> These two chapters mostly test multiple choice and fill-in-the-blank. The key is to remember the storage hierarchy, what indexes do, and the four steps a query goes through after being handed to the database.

## Chapter 9: Where is data actually stored in the end?

Tables in a database look like Excel, but a computer does not lay out a whole table flat on disk like paper. It puts data into files, then cuts them into blocks, making reading and writing convenient.

### 1. Two storage hierarchies

The logical organization hierarchy mentioned in the slides:

`tablespace → segment → partition → data block`

This is the hierarchy required by the review outline; write this order on the exam. Picture a warehouse: a tablespace is like a large storage area; a segment is a piece of space used by some database object; partitioning cuts a very large table or index into several parts; a data block is the small unit used for actual reads and writes. Here you only need to master their hierarchy names and order, not apply this abstract hierarchy to the internal implementation of every database product.

Physical organization hierarchy:

`file → block → record`

- File: a data file on disk.
- Block (page): a small piece of data that the database reads or writes at one time.
- Record: one row in a table.

Review outline wording: one tablespace can correspond to one or more physical files; one physical file belongs to only one tablespace.

### 2. Is every row the same length?

- Fixed-length record: every row occupies the same amount of space. Simple to manage, but short data may still fill the reserved space.
- Variable-length record: each row occupies space according to its actual content. Saves more space, but management is slightly more complex.

### 3. How can tables be laid out?

| Name | Plain explanation |
| --- | --- |
| Heap storage | New records go into empty space when they arrive; no guarantee of ordering by a column |
| Sequential storage | Sorted by some field, for example by student number |
| Multi-table cluster storage | Tables that are often queried together are placed as close as possible |
| B+ tree storage | Organized by an ordered directory, suitable for range searches |
| Hash storage | Computes the storage location from some value, suitable for exact-value searches |

### 4. What is an index like? Why does it speed up queries?

Looking things up in a very thick book, without a table of contents you can only flip from the first page to the last. An index is like a table of contents: first find the approximate location by name, then go read the data.

When the database queries the Student table, without an index it may have to check many rows; with an index it can first locate a certain student number or department. Indexes speed up lookups, but they take disk space, and the database must also maintain the index when data is updated.

Common indexes:

- Sequential index: after the table is sorted by some column, build a lookup directory along that order.
- Secondary index: build another directory for a column that the table was not originally sorted by.
- B+ tree index: ordered; suitable for finding one value and also for finding a range, such as grades 80–90.
- Hash index: suitable for exact lookup of a value, such as Sno='1001'; not suitable for ranges like "greater than 80."
- Bitmap index: suitable for columns with few distinct values, such as gender or status.

> The exam often asks "the purpose of creating an index": to speed up queries.

## Chapter 10: How is a query executed by the database?

The user writes:

```sql
SELECT Sname FROM Student WHERE Sdept = N'CS';
```

The database does not guess directly. It processes roughly in four steps:

| Order | Stage name | Plain terms: what it is doing |
| --- | --- | --- |
| 1 | Query analysis | Check whether the statement format is correct and whether words and punctuation are misspelled |
| 2 | Query checking | Check whether the Student table and Sdept column exist, and whether the user has permission |
| 3 | Query optimization | Figure out how to query with the least time and resources |
| 4 | Query execution | Actually read data and return results according to the chosen method |

**Exam order**: query analysis → query checking → query optimization → query execution.

Query checking also does semantic analysis, security and integrity checking, view conversion, etc.; query optimization is divided into algebraic optimization and physical optimization.

### Algebraic optimization: fetch less data first, then do big operations

Suppose Student has 100,000 rows and SC has 1,000,000 rows. The problem only wants records of CS department students who chose C01. A clumsy way is to join the two large tables completely first, then filter CS and C01; a more economical way is to first pick out CS students from Student and C01 records from SC, then join these two small piles.

Written in relational algebra:

```text
Filter then join: σ_Sdept='CS'(Student) ⋈ σ_Cno='C01'(SC)
```

Executing conditions as early as possible to reduce the rows to process later is called "pushing down" the selection operation. The key exam point: **select first, then join**, so fewer tuples participate in the join and efficiency is higher. Single-table filtering usually has two approaches: check every row from the beginning (full table scan), or locate through that column's index.


### Algebraic optimization and physical optimization

- Algebraic optimization: rewrite the query steps without changing the final result. For example, filter rows before joining.
- Physical optimization: choose the actual execution method, for example whether to use an index and which join algorithm to use.

When a user writes `SELECT`, they usually only describe what they want and do not need to tell the database how to find each step; the DBMS chooses the execution plan itself.

### Common equivalent rewrites: same result, cheaper method

These rules only change the processing order; the final query result must not change. The slides list 11 categories; below is one plain sentence for each:

1. Commutativity of join and Cartesian product: writing R then S, or S then R, gives the same result.
2. Associativity of join and Cartesian product: with three tables, which pair is processed first can be swapped, and the final result is unchanged.
3. Cascading projection: two consecutive column selections can be merged into one selection of the columns ultimately needed.
4. Cascading selection: two consecutive row filters can be merged into one more complete condition.
5. Selection and projection commute: as long as columns needed by the condition are not dropped early, filtering then selecting columns or selecting columns then filtering can be reordered.
6. Selection and Cartesian product commute: filter each table first, then combine the tables; usually fewer rows.
7. Distribution of selection over union: before merging two lists, rows not needed can be filtered out of each list first.
8. Distribution of selection over difference: before taking the difference, rows not meeting the condition can be filtered out of both sides first.
9. Distribution of selection over natural join: before joining, unrelated rows can be filtered out of one or both sides first.
10. Distribution of projection over Cartesian product: when combining two tables, keep only the columns needed later, but do not drop columns needed by the join.
11. Distribution of projection over union: before merging two lists, both sides can first be reduced to the needed columns.

The most important practical strategy is still: filter out unneeded rows first, then join.

## Common answers to this chapter's question bank

| How the question is asked | Answer |
| --- | --- |
| Logical organization hierarchy | Tablespace, segment, partition, data block |
| Physical organization hierarchy | File, block, record |
| How many tablespaces can one physical file belong to | One |
| Four stages of query processing | Query analysis, query checking, query optimization, query execution |
| Query optimization is divided into two types | Algebraic optimization, physical optimization |
| What to do first when optimizing | Select first, then join |
| Purpose of an index | Speed up queries |
| What is a B+ tree suitable for | Equality and range searches |
| What is a hash suitable for | Exact equality searches |
