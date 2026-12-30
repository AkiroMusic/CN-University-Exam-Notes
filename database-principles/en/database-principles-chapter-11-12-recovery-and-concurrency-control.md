# Chapters 11–12: Transactions, Recovery, and Concurrency Control

> These two chapters cover two things: how to rescue data when the database fails; how to avoid overwriting each other when many people use the database at the same time. First understand with the bank transfer example, then memorize the formal terms.

## Chapter 11: Transactions and database recovery

### 1. What is a transaction?

Zhang San transfers 100 yuan to Li Si; the database needs to do two things: subtract 100 from Zhang San's account, add 100 to Li Si's account.

If the first step succeeds and the second fails, 100 yuan vanishes into thin air. So these two steps must be treated as one complete thing: succeed together, or be undone together.

This kind of complete database work is called a **transaction**.

**Exam phrasing**: A transaction is a database operation sequence defined by the user; these operations are either all done or none done, and it is an indivisible unit of work.

Starting a transaction, confirming commit, and undoing on error usually use: `BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`.

### 2. The four letters ACID

| Letter | Chinese term | Transfer example | What in the question stem tells you to pick it |
| --- | --- | --- | --- |
| A | Atomicity | The two balance changes either both succeed or both are undone | All done or none done |
| C | Consistency | Total before transfer is 1000; after completion the total is still 1000 | Data goes from one legal state to another legal state |
| I | Isolation | Two transfers happening at the same time should not read each other's half-done state | Concurrent transactions do not interfere with each other |
| D | Durability | After the system confirms the transfer succeeded, a power outage must not make the record disappear | Permanently saved after commit |

### 3. What failures can a database encounter?

| Failure | Plain example | Textbook name | Recovery direction |
| --- | --- | --- | --- |
| A transaction fails midway | Insufficient balance; the transfer is not yet complete | Transaction internal failure | UNDO: undo this unfinished transaction |
| The whole machine suddenly loses power | On reboot it is unknown which transactions completed | System failure, soft failure | Undo uncommitted, redo committed |
| Hard disk damage | Data files cannot be read | Media failure, hard failure | Restore from backup, then redo committed modifications after the backup |
| Virus or human sabotage | A program deliberately corrupts data | Human-caused failure | Another failure category listed in the syllabus; relies on backup and recovery measures |

### 4. UNDO and REDO

The database keeps a log, like a bank's transaction record: who changed what and when, what the old value and new value were.

- **UNDO**: roll back uncommitted operations. For example, Zhang San has already been debited 100, but Li Si has not received it, and the transaction is not committed, so undo Zhang San's step.
- **REDO**: redo operations that were committed but not yet reliably written to the data files.

Memory aid: uncommitted → UNDO; committed → REDO.

### 5. Why must the log be written first?

Suppose the database changes the actual data first and the machine loses power before the record is written to the log; after restart the system does not know how to recover. Conversely, if the operation is recorded in the log first, even if the actual data is not fully written, it can still be undone or redone according to the log.

**Exam phrasing**: Logging follows the time order in which transaction operations occur; write the log file first, then write the database.

The most common redundant-information techniques: data dump (backup) and log registration.

- Dump: periodically copy the database.
- Static dump: users are not allowed to modify the database at the same time during the dump.
- Dynamic dump: users may continue using the database during the dump, but modifications occurring during that period must also be recorded.
- Massive dump: copy the entire database; incremental dump: copy only the changed part.
- The log can record each update per record, or record modified data blocks per block.

A **checkpoint** is like a bookmark in the log. The system writes a checkpoint into the log and maintains the information needed to restart; recovery can start checking near the most recent checkpoint instead of processing the log from long ago.

## Chapter 12: Concurrency control

### 1. Why are locks needed?

Two users buy the last ticket almost at the same time: both first see "1 left," then each decrements the inventory, and finally the database may sell two tickets. This is a conflict caused by multiple people operating on the same data at the same time.

Concurrency control is about specifying: when multiple people use the database together, which operations can be done at the same time and which must wait.

The review outline also lists timestamps, optimistic control, and multi-version concurrency control as concurrency control methods. The question bank most often asks you to judge concretely is locking; for the rest, just recognize the names for now. The internal implementation of multi-version concurrency control (MVCC) is outside the detailed scope of this exam guide.

### 2. Three common errors

#### Lost update

Both read a balance of 100. A plans to subtract 10, B plans to subtract 20. A saves 90, then B saves 80. The final balance is 80; A's modification was overwritten. A's modification is lost.

#### Reading "dirty" data

A changes the balance to 80 but has not committed; B reads 80 at this moment. Later A realizes the operation was wrong and rolls back to 100. The 80 B read never became official data; this is called reading dirty data.

#### Non-repeatable read

A queries the balance the first time and gets 100; in between, B changes the balance to 80 and commits; A queries again and gets 80. Within the same transaction, querying the same row twice gives different results.

**Three problem types to memorize for the exam**: lost update, non-repeatable read, dirty read.

### 3. S locks and X locks

A lock is a "usage permit" in the database.

- **S lock (shared lock, read lock)**: means I want to read. Multiple people can read the same data at the same time, but no one can modify it at the same time.
- **X lock (exclusive lock, write lock)**: means I want to modify. Once acquired, others cannot place any lock on this data.

| Already held by someone | A newcomer wants an S lock | A newcomer wants an X lock |
| --- | --- | --- |
| S lock | Allowed | Not allowed |
| X lock | Not allowed | Not allowed |

So: S and S can coexist; as soon as an X appears, no other lock can be acquired at the same time. This is the S/X lock compatibility model adopted by this course; do not treat this simplified table as a complete description of all database isolation level implementations.

### 4. Three-level locking protocol

A locking protocol is "the rules for when to acquire locks and when to release them."

| Level | Rule | What problem it prevents |
| --- | --- | --- |
| Level 1 | Acquire X lock before modifying data, release only when the transaction ends | Prevents lost updates and ensures transactions are recoverable |
| Level 2 | Level 1 rules + acquire S lock before reading data, but release right after reading | Lost update, dirty read |
| Level 3 | Level 1 rules + acquire S lock before reading data, release only when the transaction ends | Lost update, dirty read, non-repeatable read |

The difference between level 2 and level 3 is only when the read lock is released: release immediately after reading is level 2; wait until the whole transaction ends is level 3.

### 5. Livelock and deadlock

- **Livelock**: a transaction keeps waiting, but other transactions always get the chance first, so it never gets its turn. The textbook's solution: first come, first served.
- **Deadlock**: two transactions wait for each other to release locks. For example, A holds data 1 and waits for data 2; B holds data 2 and waits for data 1. Neither side can continue.
- **One-time locking method**: before the transaction starts, request all the locks it will use at once; if it cannot get them, wait first, avoiding holding half and then blocking each other.
- **Sequential locking method**: specify that everyone acquires locks in the same order, reducing the chance of waiting in a cycle.

### 【Extension · Not tested】Two-phase locking protocol

The slide outline and the 6 mock papers do not list the two-phase locking protocol as an exam point; if time is tight you can skip it. If later slides require it, review: it divides a transaction into an expanding phase (only acquire locks, do not release) and a shrinking phase (only release locks, do not acquire new ones). Following this protocol guarantees that the schedule is serializable, meaning the result of interleaved execution is equivalent to some one-after-another execution order.

## Common answers to this chapter's question bank

| How the question is asked | Answer |
| --- | --- |
| Transaction properties ACID | Atomicity, consistency, isolation, durability |
| Recovery of uncommitted transactions | UNDO |
| Recovery of committed transactions | REDO |
| What to do after a system crash | Undo uncommitted, redo committed |
| Order of writing the log | Write the log first, then write the database |
| Basic unit of concurrency control | Transaction |
| What an S lock represents | Shared lock, read lock; other transactions can acquire an S lock too |
| What an X lock represents | Exclusive lock, write lock; other transactions cannot acquire any lock |
| Level 1 locking protocol | Prevents lost updates |
| Level 2 locking protocol | Prevents lost updates and dirty reads |
| Level 3 locking protocol | Additionally prevents non-repeatable reads |
| Common solution for livelock | First come, first served |
| Deadlock prevention methods | One-time locking method, sequential locking method |

## Most easily confused points in this chapter

1. Atomicity is "succeed together or fail together"; consistency is "data conforms to rules"; isolation is "concurrent transactions should not interfere with each other"; durability is "saved after commit."
2. Uncommitted UNDO, committed REDO.
3. Write the log first, then write the database.
4. Level 2 read lock is released right after reading; level 3 read lock is released only when the transaction ends.
5. Livelock is never getting a turn; deadlock is waiting for each other.
