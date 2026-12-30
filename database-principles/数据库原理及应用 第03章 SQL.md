# 第 3 章：SQL

> SQL 是这门课分值最高的部分之一。先把它当成「对数据库下指令」：告诉它查什么、往哪张表加数据、要改什么。T-SQL 是 SQL Server 使用的 SQL 方言，下面的可运行代码按 SQL Server 写。

## 1. 数据库里的表先长什么样？

选课系统至少需要三张表：

- Student：每行一个学生，存学号、姓名、系别。
- Course：每行一门课，存课程号、课程名。
- SC：每行一条选课记录，存哪个学生选了哪门课和成绩。

Student 例子：

| Sno | Sname | Sdept |
| --- | --- | --- |
| 1001 | 小林 | CS |
| 1002 | 小周 | Math |

SC 例子：

| Sno | Cno | Grade |
| --- | --- | ---: |
| 1001 | C01 | 86 |
| 1001 | C02 | 91 |

如果把所有东西都挤进一张表，小林姓名和系别会在每门课上重复写。分成几张表后，通过 Sno、Cno 这些号码把记录连起来。

## 2. SQL 的指令分哪几种？

| 你想做什么 | 课本分类 | 常用指令 |
| --- | --- | --- |
| 创建、修改、删除表或视图 | DDL（定义数据） | CREATE、ALTER、DROP |
| 查、加、改、删表里的数据 | DML（操作数据） | SELECT、INSERT、UPDATE、DELETE |
| 给人授权、收回权限 | DCL（控制权限） | GRANT、REVOKE |

看指令动词分类。`CREATE VIEW` 虽然里面写了 SELECT，但它是在创建视图，所以属于 DDL。

SQL 的特点常考五条，换成人话是：一套语言能做定义、操作和权限管理；告诉数据库「想要什么」而不是每一步怎么找；一次可以对一批行操作；可以直接输入，也可以嵌进程序；常用语法相对简洁。

课本对应词：综合统一、高度非过程化、面向集合、多种使用方式、简洁易学。

SQL 还对应数据库的三级模式：用户看到的局部内容可用视图表示；整体表结构是逻辑层；索引、文件等属于内部存储。数据库对象通常按「DBMS 实例 → 数据库 → 模式（Schema）→ 表/视图/索引」组织。

## 3. 建表：先规定有哪些列和规则

```sql
CREATE TABLE dbo.Student (
    Sno   CHAR(8)       PRIMARY KEY,
    Sname NVARCHAR(20)  NOT NULL,
    Ssex  NVARCHAR(2),
    Sage  INT,
    Sdept NVARCHAR(20)
);
```

逐句看：

- `CREATE TABLE dbo.Student`：新建一张叫 Student 的表。
- `Sno CHAR(8)`：学号是最多 8 个字符的固定长度字段。
- `PRIMARY KEY`：Sno 是主码，不能空，也不能重复。
- `Sname ... NOT NULL`：姓名必须填写。

常见限制：

| 写法 | 数据库会做什么 | 常见用途 |
| --- | --- | --- |
| `PRIMARY KEY` | 主码不能空、不能重复 | 学号、课程号 |
| `FOREIGN KEY` | 检查引用的记录是否存在 | 选课表里的学号必须是学生表已有学号 |
| `NOT NULL` | 不允许空着 | 姓名、必填日期 |
| `UNIQUE` | 不允许重复（与主码不同，它允许 NULL） | 身份证号、邮箱 |
| `DEFAULT 值` | 没给值时自动填默认值 | 默认学分、默认状态 |
| `CHECK (条件)` | 不符合条件就拒绝保存 | 成绩在 0 到 100 之间 |

模拟题：建 Course 表，Cno 为主码、Cname 非空、Credit 默认 2。

```sql
CREATE TABLE dbo.Course (
    Cno    CHAR(4)      PRIMARY KEY,
    Cname  NVARCHAR(20) NOT NULL,
    Credit INT          DEFAULT 2,
    Cpno   CHAR(4)
);
```

模拟测试五的 Student 建表题还会要求 Sname 必填、性别没填时默认为「男」：

```sql
CREATE TABLE dbo.Student (
    Sno   CHAR(8) PRIMARY KEY,
    Sname NVARCHAR(20) NOT NULL,
    Ssex  NVARCHAR(2) DEFAULT N'男',
    Sage  INT,
    Sdept NVARCHAR(20)
);
```

建 SC 表，(Sno,Cno) 合起来当主码，学号和课程号都必须在对应表里存在，成绩在 0 到 100 之间：

```sql
CREATE TABLE dbo.SC (
    Sno   CHAR(8) NOT NULL,
    Cno   CHAR(4) NOT NULL,
    Grade INT CHECK (Grade BETWEEN 0 AND 100),
    PRIMARY KEY (Sno, Cno),
    FOREIGN KEY (Sno) REFERENCES dbo.Student(Sno),
    FOREIGN KEY (Cno) REFERENCES dbo.Course(Cno)
);
```

主码写在两列上，是因为同一个学生能选多门课；单独 Sno 会重复，单独 Cno 也会重复；两列合起来才是一条唯一选课记录。

模拟卷常见的图书借阅表：

```sql
CREATE TABLE dbo.Borrow (
    Rno        CHAR(10),
    Bno        CHAR(10),
    BorrowDate DATE NOT NULL,
    ReturnDate DATE,
    PRIMARY KEY (Rno, Bno),
    FOREIGN KEY (Rno) REFERENCES dbo.Reader(Rno),
    FOREIGN KEY (Bno) REFERENCES dbo.Book(Bno)
);
```

题库参考答案用 `(Rno,Bno)` 作主码；`ReturnDate` 可为空，用来表示还没归还。若现实业务允许同一读者在不同日期重复借同一本书，真实设计还要加借阅日期或借阅流水号区分记录；做题先按参考答案。

常见数据类型：`CHAR(n)` 固定长度文字，`VARCHAR(n)` 可变长度文字，`INT` 整数，`SMALLINT` 较小范围整数，`DECIMAL(p,s)` / `NUMERIC(p,s)` 精确小数，`DATE` 日期，`DATETIME` 日期和时间，`BIT` 0/1。教材中有时写 BOOLEAN，SQL Server 实际使用 `BIT` 表示真假值。

### 改表和删表

- `ALTER TABLE`：改表的结构，例如加一列。
- `UPDATE`：改表里的数据，不是改表结构。
- `DELETE`：删除行，表还在。
- `DROP TABLE`：把表和表结构删除。

```sql
ALTER TABLE dbo.Student ADD Phone VARCHAR(20);
DELETE FROM dbo.Student WHERE Sno = '1001';
DROP TABLE dbo.Student;
```

题库有时问 `CASCADE` 和 `RESTRICT`：概念上，CASCADE 是「连依赖这个对象的东西一起删」，RESTRICT 是「还有依赖就不许删」。SQL Server 的 `DROP TABLE` 不写这两个词；有外键依赖时，通常先处理外键约束再删表。若题目让你解释课本概念，按上面语义答；若要写 SQL Server 代码，用 T-SQL。

### 创建数据库模式、改表、删表

「模式」可以先理解成数据库里的一个分类/文件夹，用来装相关对象。T-SQL 示例：

```sql
CREATE SCHEMA StudentInfo AUTHORIZATION dbo;
```

改表结构的两条语句单独执行：

```sql
ALTER TABLE dbo.Student ADD Phone VARCHAR(20);
```

```sql
ALTER TABLE dbo.Student DROP COLUMN Phone;
```

SQL Server 里删除模式要先确保里面没有表、视图等对象，再执行 `DROP SCHEMA StudentInfo;`。标准 SQL 的 `CASCADE / RESTRICT` 是课本的依赖删除概念，SQL Server 不能把这两个词直接写在 `DROP TABLE` 后面。

## 4. 查询：先问清楚六件事

查询题可以按这六步读：

1. 去哪张表找？`FROM`
2. 哪些行符合条件？`WHERE`
3. 要不要把行分堆？`GROUP BY`
4. 哪些堆要留下？`HAVING`
5. 要显示哪些列？`SELECT`
6. 要不要排序？`ORDER BY`

数据库实际处理顺序是：

`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`

例题：查计算机系、年龄大于 20 的学生，只显示学号和姓名，年龄大的排前面。

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = N'CS' AND Sage > 20
ORDER BY Sage DESC;
```

- `FROM` 指明查 Student 表。
- `WHERE` 只留下 CS 系并且年龄大于 20 的行。
- `SELECT` 只显示 Sno、Sname 两列。
- `ORDER BY Sage DESC` 按年龄从大到小排。

### 常见条件

| 题目意思 | SQL 写法 | 注意 |
| --- | --- | --- |
| 18 到 22 岁 | `Sage BETWEEN 18 AND 22` | 两个端点都包含 |
| 系别是 CS 或 Math | `Sdept IN (N'CS', N'Math')` | 列值在清单中 |
| 姓张 | `Sname LIKE N'张%'` | `%` 代表任意多个字符 |
| 名字第二个字未知 | `Sname LIKE N'_明'` | `_` 代表一个字符 |
| 电话没有填 | `Phone IS NULL` | 不能写 `Phone = NULL` |
| 去掉重复行 | `SELECT DISTINCT Sdept ...` | DISTINCT 放 SELECT 后 |
| 条件里写“是列表中任意一个” | `= ANY (子查询)` | 与 `IN (子查询)` 等价 |
| 条件里写“与列表中每个值都不等” | `<> ALL (子查询)` | 与 `NOT IN (子查询)` 等价 |
| 条件同时有 AND 和 OR | 加括号写清楚 | AND 通常先算；想先做 OR 就加括号 |

## 5. 分组和平均分

现在要算每门课的平均成绩。先按课程号把选课行分成几堆，再对每堆算平均值：

```sql
SELECT Cno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Cno;
```

题库参考答案常简写 `AVG(Grade)`。如果 Grade 在 SQL Server 里是 INT，直接取平均可能丢掉小数；实际运行要保留小数时，先把 Grade 转成 DECIMAL。考试写法按参考答案中的的参考答案。

- `GROUP BY Cno`：课程号一样的行放在一组。
- `AVG(Grade)`：算每组平均分。
- `AS AvgGrade`：给结果列起名。

如果只要平均分低于 60 的学生：

```sql
SELECT Sno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Sno
HAVING AVG(CAST(Grade AS DECIMAL(5,2))) < 60;
```

**WHERE 和 HAVING 的区别**：WHERE 在分组之前删行；HAVING 在分组之后筛整组。`AVG(...)`、`COUNT(...)` 这种算一组的条件放 HAVING，不能放 WHERE。

模拟卷常见「选课超过 3 门的学生」：

```sql
SELECT Sno, COUNT(*) AS CourseCount
FROM dbo.SC
GROUP BY Sno
HAVING COUNT(*) > 3;
```

常用统计：`COUNT(*)` 数行；`COUNT(Grade)` 数 Grade 不为空的行；`SUM` 求和；`AVG` 求平均；`MAX` 最大；`MIN` 最小。除了 `COUNT(*)`，这些函数都会忽略 NULL（空值）。

## 6. 两张表怎样一起查？用 JOIN

学生姓名在 Student，成绩在 SC。要同时看到姓名和成绩，就按相同学号把它们接起来：

```sql
SELECT s.Sno, s.Sname, sc.Cno, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno;
```

- `s`、`sc` 是表的短名字，方便后面引用。
- `ON s.Sno = sc.Sno` 说明按学号相同的行配对。
- `JOIN` 默认只留下两边能对上的行。

查选了「数据库」课的学生姓名和成绩，需要三张表：

```sql
SELECT s.Sno, s.Sname, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
JOIN dbo.Course AS c ON sc.Cno = c.Cno
WHERE c.Cname = N'数据库';
```

为什么要三张？Student 里有姓名，SC 里有成绩，Course 里有课程名。每张表只存自己负责的信息。

`LEFT JOIN` 会保留左边表的所有行。比如要把没开课的老师也列出来，就用 Teacher `LEFT JOIN` TC；没有课程的老师右侧列会是 NULL。

## 7. 子查询：先算小问题，再用答案

子查询就是一条查询里面再放一条查询。

### 查「没选任何课」的学生

```sql
SELECT s.Sno, s.Sname
FROM dbo.Student AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.SC AS sc
    WHERE sc.Sno = s.Sno
);
```

外层逐个看学生；内层检查选课表里有没有他的记录；没有记录时 `NOT EXISTS` 为真，就把这个学生留下。

`EXISTS` 只回答「里面有没有行」，结果是真或假，不把里面的行拿出来。

### NOT IN 的 NULL 陷阱

`NOT IN` 也能写「没有选课」：

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sno NOT IN (SELECT Sno FROM dbo.SC);
```

但如果括号里的结果可能有 NULL，`NOT IN` 会变得无法正确判断，可能一行也查不出来。结果列可能为空时，用 `NOT EXISTS` 更稳。

### 查成绩是否高于本课程平均分

```sql
SELECT x.Sno, x.Cno, x.Grade
FROM dbo.SC AS x
WHERE x.Grade > (
    SELECT AVG(CAST(y.Grade AS DECIMAL(5,2)))
    FROM dbo.SC AS y
    WHERE y.Cno = x.Cno
);
```

里面的查询用到了外层当前行的 `x.Cno`，所以每看一条选课记录，就计算那门课的平均分。这叫**相关子查询**。

### 查「选了全部课程」的学生

大白话：不存在一门课程，是这个学生没选的。

```sql
SELECT s.Sname
FROM dbo.Student AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Course AS c
    WHERE NOT EXISTS (
        SELECT 1
        FROM dbo.SC AS sc
        WHERE sc.Sno = s.Sno
          AND sc.Cno = c.Cno
    )
);
```

最里面检查「学生 s 有没有选课程 c」；中间找「他有没有漏选的课程」；外面只留下「没有漏选课程」的学生。这是 SQL 写「全部」的双重否定模板。

### 子查询也能放在 FROM 里

子查询放在 FROM 后面时，会先算出一张临时结果表，再由外层继续查询。这张临时表要起名字：

```sql
SELECT T.Sdept, T.StudentCount
FROM (
    SELECT Sdept, COUNT(*) AS StudentCount
    FROM dbo.Student
    GROUP BY Sdept
) AS T
WHERE T.StudentCount > 30;
```

人话：先做出「每个系各有多少学生」的临时表 T，再从 T 里挑人数超过 30 的系。

### 把两个查询结果合起来

如果要把「选 C01 的学生号」和「选 C02 的学生号」合成一份名单，可以用集合运算。两边查询需要返回列数相同、对应列类型能比较：

```sql
SELECT Sno FROM dbo.SC WHERE Cno = 'C01'
UNION
SELECT Sno FROM dbo.SC WHERE Cno = 'C02';
```

- `UNION`：合并并去重。
- `INTERSECT`：只留两边都出现的行。
- `EXCEPT`：留第一份结果有、第二份没有的行。

### 把查询结果插进另一张表

```sql
INSERT INTO dbo.StudentBackup (Sno, Sname)
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = N'CS';
```

先查出符合条件的学生，再把查询结果插到备份表。按本课程考场口径，子查询不单独写 `ORDER BY`；需要排列最终结果时，在最外层查询写排序。SQL Server 有少数与 `TOP` 或分页搭配的语法例外，但本课答题按外层排序处理。

## 8. 插入、修改、删除数据

```sql
-- 增加一名学生
INSERT INTO dbo.Student (Sno, Sname, Ssex, Sage, Sdept)
VALUES ('1003', N'小吴', N'女', 19, N'CS');

-- 把小吴年龄改成 20
UPDATE dbo.Student
SET Sage = 20
WHERE Sno = '1003';

-- 删除小吴这行
DELETE FROM dbo.Student
WHERE Sno = '1003';
```

特别注意：`UPDATE` 或 `DELETE` 忘写 WHERE，可能改掉或删掉整张表的所有行。

如果要清空表但保留表结构，可用 `DELETE FROM dbo.Student;` 或 `TRUNCATE TABLE dbo.Student;`。DELETE 可以带 WHERE 只删部分行；TRUNCATE 清空整张表，不能带 WHERE，且有外键引用时可能不允许执行。`DROP TABLE` 才会删掉表结构。模拟测试二的参考答案接受 DELETE FROM 或 TRUNCATE TABLE。

## 9. 视图：保存一条查询规则

视图可以理解成一张「虚拟表」。它通常不另存一份查询结果，而是保存如何从原表查出这些列、这些行的规则。

例：只让用户看到计算机系学生的学号、姓名、年龄：

```sql
CREATE VIEW dbo.V_CS_Student AS
SELECT Sno, Sname, Sage
FROM dbo.Student
WHERE Sdept = N'CS'
WITH CHECK OPTION;
```

有 `WITH CHECK OPTION` 时，经由这个视图新增或修改数据后，该行仍必须满足视图条件。例如视图只含 CS 学生，就不能经由这个视图插入一个 Math 系学生。

以后可以像查表一样查：

```sql
SELECT * FROM dbo.V_CS_Student;
```

删除视图：`DROP VIEW dbo.V_CS_Student;`

视图的作用：把复杂查询变简单；让不同用户从不同角度看同一份数据；只显示获准查看的行和列；底层表设计变化时，可以通过调整视图减小对旧程序的影响；还可以把查询表达得更清楚。

含多表连接、分组、平均值的视图通常不能直接随意增删改，因为数据库不一定知道该把修改写回哪张表、哪一行。

## 10. 索引：帮查询少翻表

没有索引时，数据库可能要从第一行往后检查，这叫全表扫描。索引像书后面的目录：先按目录找到大致位置，再去取数据。索引能加快查询，但要占空间；表新增或修改数据时，也要维护索引。

本课程提到的索引：顺序索引、辅助索引、B+ 树、哈希、位图等。考试主要记住「建立索引的目的是加快查询」。T-SQL 的创建形式为 `CREATE [UNIQUE] [CLUSTERED | NONCLUSTERED] INDEX ... ON 表(列)`；SQL Server 删除索引要写明表：

```sql
CREATE INDEX IX_Student_Sdept ON dbo.Student(Sdept);
DROP INDEX IX_Student_Sdept ON dbo.Student;
EXEC sys.sp_rename N'dbo.Student.IX_Student_Sdept', N'IX_Student_Department', N'INDEX';
```

SQL Server 重命名索引使用 `sp_rename`；课本中的 `ALTER INDEX ... RENAME TO ...` 不是 T-SQL 写法。

## 11. SQL 单元测试的 8 道查询题：直接对照答案

这些表来自单元测试：Student(Sno,Sname,Ssex,Sage,Sdept)、Course(Cno,Cname,Cpno,Ccredit)、SC(Sno,Cno,Grade)、Teacher(Tno,Tname,Title,Dept)、TC(Tno,Cno)。

### 1. 查 CS 系且年龄大于 20 的学生，按年龄从大到小

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = N'CS' AND Sage > 20
ORDER BY Sage DESC;
```

### 2. 每个系的人数，只留超过 30 人的系

```sql
SELECT Sdept, COUNT(*) AS StudentCount
FROM dbo.Student
GROUP BY Sdept
HAVING COUNT(*) > 30;
```

这里先按系分组，再用 HAVING 筛出人数超过 30 的组。

### 3. 查选了「数据库」课的学生学号、姓名、成绩

```sql
SELECT s.Sno, s.Sname, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
JOIN dbo.Course AS c ON sc.Cno = c.Cno
WHERE c.Cname = N'数据库';
```

### 4. 每位教师教了几门课，按门数降序

```sql
SELECT t.Tname, COUNT(tc.Cno) AS CourseCount
FROM dbo.Teacher AS t
LEFT JOIN dbo.TC AS tc ON t.Tno = tc.Tno
GROUP BY t.Tno, t.Tname
ORDER BY CourseCount DESC;
```

用 LEFT JOIN 是为了没教课的老师也留在结果里；`COUNT(tc.Cno)` 不数右边没有匹配课程的 NULL，所以门数显示 0。

### 5. 查和 2021001 同系的其他学生

```sql
SELECT Sno, Sname
FROM dbo.Student
WHERE Sdept = (
    SELECT Sdept FROM dbo.Student WHERE Sno = '2021001'
)
AND Sno <> '2021001';
```

子查询先查出这个学生的系别；外层找同系学生；最后用 `<>` 排除他本人。

### 6. 查成绩高于自己那门课平均分的选课记录

```sql
SELECT x.Sno, x.Cno, x.Grade
FROM dbo.SC AS x
WHERE x.Grade > (
    SELECT AVG(CAST(y.Grade AS DECIMAL(5,2)))
    FROM dbo.SC AS y
    WHERE y.Cno = x.Cno
);
```

这里内层用到了外层当前行的课程号 `x.Cno`，所以要按每条记录对应的课程重新计算平均分，叫相关子查询。

### 7. 查选修了全部课程的学生姓名

```sql
SELECT s.Sname
FROM dbo.Student AS s
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.Course AS c
    WHERE NOT EXISTS (
        SELECT 1
        FROM dbo.SC AS sc
        WHERE sc.Sno = s.Sno AND sc.Cno = c.Cno
    )
);
```

读成：「不存在一门课，是这个学生没选的。」

### 8. 查教过所有 CS 学生选修课程的教师

```sql
SELECT t.Tname
FROM dbo.Teacher AS t
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.SC AS sc
    JOIN dbo.Student AS s ON s.Sno = sc.Sno
    WHERE s.Sdept = N'CS'
      AND NOT EXISTS (
          SELECT 1
          FROM dbo.TC AS tc
          WHERE tc.Tno = t.Tno AND tc.Cno = sc.Cno
      )
);
```

里层找「这位老师没教、但有 CS 学生选过的课程」；外层排除存在这种漏教课程的老师。

### 模拟卷常见的其他 SQL 小题

```sql
-- 每门课的最高分
SELECT c.Cno, c.Cname, MAX(sc.Grade) AS MaxGrade
FROM dbo.Course AS c
LEFT JOIN dbo.SC AS sc ON c.Cno = sc.Cno
GROUP BY c.Cno, c.Cname;

-- 每门课的选课人数，没人选的课程也显示 0
SELECT c.Cno, c.Cname, COUNT(sc.Sno) AS StudentCount
FROM dbo.Course AS c
LEFT JOIN dbo.SC AS sc ON c.Cno = sc.Cno
GROUP BY c.Cno, c.Cname;

-- 平均成绩高于 80 的学生
SELECT Sno, AVG(CAST(Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.SC
GROUP BY Sno
HAVING AVG(CAST(Grade AS DECIMAL(5,2))) > 80;
```

每个 `CREATE VIEW` 在 SQL Server 里单独执行一个批次。下面分开列出：

```sql
CREATE VIEW dbo.V_SC_PASS AS
SELECT Sno, Cno, Grade
FROM dbo.SC
WHERE Grade >= 60;
```

```sql
CREATE VIEW dbo.V_CS_AVG AS
SELECT s.Sno, s.Sname,
       AVG(CAST(sc.Grade AS DECIMAL(5,2))) AS AvgGrade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
WHERE s.Sdept = N'CS'
GROUP BY s.Sno, s.Sname;
```

```sql
CREATE VIEW dbo.V_CS_SC AS
SELECT s.Sno, s.Sname, sc.Cno, sc.Grade
FROM dbo.Student AS s
JOIN dbo.SC AS sc ON s.Sno = sc.Sno
WHERE s.Sdept = N'CS';
```

## 12. 本章题库常见答案

| 题目问法 | 答案 |
| --- | --- |
| 创建视图属于 DDL 还是 DML | DDL，因为 CREATE 是创建对象 |
| 选修了某课的学生 | Student 接 SC，再接 Course，按 Sno/Cno 对应 |
| 没选课 | `NOT EXISTS` 或安全情况下 `NOT IN` |
| 选修全部课程 | 双重 `NOT EXISTS` |
| 分组后筛选 | HAVING |
| 结果排序 | ORDER BY，默认升序 ASC |
| 统计行数 | COUNT(*) |
| COUNT(Grade) 与 COUNT(*) | COUNT(Grade) 不数 NULL；COUNT(*) 数所有行 |
| 去掉重复 | DISTINCT |
| SQL 中判空 | IS NULL / IS NOT NULL |
| 删除行 / 删除表结构 | DELETE / DROP TABLE |
| 改表结构 | ALTER TABLE |
| 授权 / 收权 | GRANT / REVOKE |
| 视图存不存查询结果 | 课程口径：只保存定义，不保存对应数据 |

## 本章最容易丢分的地方

1. `WHERE` 筛行，`HAVING` 筛分组结果。
2. `DELETE` 不删表结构，`DROP TABLE` 才删结构。
3. `= NULL` 错，写 `IS NULL`。
4. 「高于平均分」和「选齐全部课程」是两种不同的子查询题。
5. 多表查询要看清每个字段在哪张表，再把表连起来。
6. SQL Server 代码用 T-SQL 写；题库里的 CASCADE/RESTRICT 有些是标准 SQL 概念，不能直接照抄成 SQL Server 命令。
