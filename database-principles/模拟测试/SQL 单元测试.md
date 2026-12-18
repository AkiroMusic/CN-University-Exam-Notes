# 关系数据库标准语言 SQL 单元测试

## 一、单项选择题（每题 2 分，共 20 分）

1. SQL 语言集数据定义、数据操纵、数据控制功能于一体，其中 `CREATE VIEW` 属于（ ）。
   A. DML
   B. DDL
   C. DCL
   D. 嵌入式 SQL

2. 在 SQL 中，`DROP TABLE Student CASCADE` 与 `DROP TABLE Student RESTRICT` 的核心区别是（ ）。
   A. `CASCADE` 删除表时保留数据，`RESTRICT` 删除数据
   B. `CASCADE` 允许删除被其他对象依赖的表并连带删除依赖对象，`RESTRICT` 在有依赖时拒绝删除
   C. `RESTRICT` 只能删除空表，`CASCADE` 可删除任意表
   D. 两者没有区别，均可安全删除

3. 关于 `WHERE` 子句与 `HAVING` 子句的区别，下列说法正确的是（ ）。
   A. `WHERE` 作用于分组后的结果，`HAVING` 作用于分组前的元组
   B. `WHERE` 中可以使用聚合函数，`HAVING` 中不能
   C. `WHERE` 作用于分组前的元组，`HAVING` 作用于分组后的结果
   D. 两者可以互换使用，没有本质区别

4. 查询“选修了课程号为 `C01` 且成绩高于该课程平均成绩的学生学号”，下列 SQL 结构最恰当的是（ ）。
   A. 仅使用 `GROUP BY` 和 `HAVING`
   B. 使用不相关子查询，在子查询中计算 `C01` 的平均成绩
   C. 使用 `ORDER BY` 按成绩排序后取前半部分
   D. 使用 `UNION` 合并两个查询结果

5. 在 SQL 中，`EXISTS` 子查询的返回值为（ ）。
   A. 子查询结果集的全部元组
   B. 子查询结果集的第一行
   C. 逻辑真或逻辑假
   D. 子查询结果集的元组个数

6. 设 `SC(Sno, Cno, Grade)` 中 `Grade` 允许为空。执行 `SELECT COUNT(*), COUNT(Grade) FROM SC;` 的结果（ ）。
   A. 两者一定相等
   B. `COUNT(*)` 可能大于 `COUNT(Grade)`
   C. `COUNT(*)` 一定小于 `COUNT(Grade)`
   D. 两者均忽略空值，结果相等

7. 关于视图的可更新性，下列说法正确的是（ ）。
   A. 所有视图都可以执行 `INSERT`、`UPDATE`、`DELETE`
   B. 由多表连接且包含聚合函数的视图通常不可更新
   C. 视图更新与基表更新完全无关
   D. `WITH CHECK OPTION` 用于禁止对视图的任何查询

8. 在 SQL 中，`GRANT SELECT ON Student TO U1 WITH GRANT OPTION` 的作用是（ ）。
   A. 将 `Student` 表的所有权限授予 `U1`
   B. 允许 `U1` 将 `SELECT` 权限继续授予其他用户
   C. 将 `Student` 表的 `SELECT` 权限授予所有用户
   D. 使 `U1` 的权限不可回收

9. 嵌入式 SQL 中，用于在主语言和 SQL 之间传递单条记录数据的机制是（ ）。
   A. 游标
   B. 主变量
   C. SQLCA
   D. 视图

10. 查询“没有选修任何课程的学生姓名”，下列表达最准确的是（ ）。
    A. `SELECT Sname FROM Student WHERE Sno NOT IN (SELECT Sno FROM SC);`
    B. `SELECT Sname FROM Student WHERE Sno IN (SELECT Sno FROM SC WHERE Cno IS NULL);`
    C. `SELECT Sname FROM Student, SC WHERE Student.Sno = SC.Sno AND Grade IS NULL;`
    D. `SELECT Sname FROM Student WHERE NOT EXISTS (SELECT * FROM SC WHERE Sno = Student.Sno AND Cno = NULL);`

## 二、填空题（每空 1 分，共 15 分）

1. SQL 中字符串匹配运算符是 `LIKE`，其中通配符 `________` 表示任意单个字符，`________` 表示零个或多个字符。
2. 在 `SELECT` 语句中，去除查询结果中的重复元组应使用关键字 `________`。
3. 聚合函数 `COUNT`、`SUM`、`AVG`、`MAX`、`MIN` 中，忽略空值但统计元组总数应使用 `________`。
4. SQL 中用于对查询结果排序的子句是 `________`，默认排序方式为 `________`。
5. 连接条件中，`INNER JOIN` 只输出满足连接条件的元组；`LEFT OUTER JOIN` 除满足条件的元组外，还输出________表中不匹配的元组（用 `NULL` 填充另一侧）。
6. 在 SQL 中创建索引的语句是 `________`，删除索引的语句是 `________`。
7. `ALTER TABLE` 语句中，增加列使用 `________` 子句，删除列使用 `________` 子句。
8. 视图定义中使用 `WITH CHECK OPTION` 的作用是：对视图进行 `INSERT`、`UPDATE`、`DELETE` 时，保证操作后的元组________。
9. 嵌入式 SQL 中，`________` 是系统为用户开设的数据缓冲区，用于存放 SQL 语句的执行结果，供主语言逐条处理。
10. 相关子查询的执行特点是：子查询的执行依赖于________的当前元组值。

## 三、简答题（每题 5 分，共 15 分）

1. 简述 SQL 中 `WHERE` 子句、`GROUP BY` 子句、`HAVING` 子句三者的执行顺序及各自作用。
2. 简述基本表与视图的区别，并说明视图在数据库应用中的两个主要作用。
3. 说明 `IN` 子查询与 `EXISTS` 子查询在语义上的区别。对于什么类型的查询，`NOT EXISTS` 通常比 `NOT IN` 更安全？简要解释原因。

## 四、SQL 查询设计题（共 50 分）

背景：设有如下关系模式（主码已标出，外码关系隐含）：

- `Student(Sno, Sname, Ssex, Sage, Sdept)`，主码 `Sno`
- `Course(Cno, Cname, Cpno, Ccredit)`，主码 `Cno`，`Cpno` 为先修课号
- `SC(Sno, Cno, Grade)`，主码 `(Sno, Cno)`，`Sno` 参照 `Student`，`Cno` 参照 `Course`
- `Teacher(Tno, Tname, Title, Dept)`，主码 `Tno`
- `TC(Tno, Cno)`，主码 `(Tno, Cno)`，表示教师讲授课程

以下题目难度逐题递增，请写出相应的 SQL 语句。

### 第 1 题（5 分）

查询计算机系（`Sdept = 'CS'`）年龄大于 20 岁的学生学号和姓名，结果按年龄降序排列。

### 第 2 题（5 分）

查询每个系的学生人数，输出系名和人数，只显示人数超过 30 的系。

### 第 3 题（6 分）

查询选修了“数据库”课程（`Cname = '数据库'`）的学生的学号、姓名和成绩。

### 第 4 题（6 分）

查询每位教师讲授的课程门数，输出教师姓名和课程门数，结果按课程门数降序排列。

### 第 5 题（6 分）

查询与学号为 `2021001` 的学生在同一个系的所有学生的学号和姓名（不包括该学生本人）。

### 第 6 题（7 分）

查询成绩高于其所在课程平均成绩的学生学号、课程号和成绩。

### 第 7 题（7 分）

查询选修了全部课程的学生姓名。

提示：使用 `NOT EXISTS` 双重否定实现“没有一门课是该学生没选的”。

### 第 8 题（8 分）

查询至少讲授了“计算机系”（`Sdept = 'CS'`）学生所选全部课程的教师姓名。

说明：即对于计算机系学生选过的每一门课程，该教师都讲授了该课程。使用 `NOT EXISTS` 结构实现。
