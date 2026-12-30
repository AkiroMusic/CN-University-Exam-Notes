# 数据库原理及应用 · SQL 单元测试（参考答案详解）

> 逐题答案与解析，题目见 `../模拟测试/SQL 单元测试.md`。

---

### 一、单项选择题（每题 2 分）

| 题号 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| 答案 | B | B | C | B | C | B | B | B | B | A |

#### 1. CREATE VIEW 属于 → B. DDL

SQL 三大功能按“操作对象”划分：

| 类别 | 全称 | 典型语句 |
|---|---|---|
| DDL | 数据定义语言 | CREATE / ALTER / DROP |
| DML | 数据操纵语言 | SELECT / INSERT / UPDATE / DELETE |
| DCL | 数据控制语言 | GRANT / REVOKE |

视图是一个数据库对象，创建视图属于“定义对象”，所以是 DDL。这一题最容易错的是把 CREATE VIEW 当成查询（因为视图定义里含 SELECT），但语句本身的动作是“定义”。

> **知识点 第 3 章 · SQL 语言的功能分类**

> **Tip** 判断 DDL/DML 看动词不看内容：CREATE/ALTER/DROP 一律 DDL，不管创建的是什么。

#### 2. DROP TABLE Student CASCADE 与 RESTRICT 的区别 → B

RESTRICT（受限删除）：只有当表中没有其他对象依赖它时才能删，有依赖就报错拒绝。CASCADE（级联删除）：连同依赖该表的所有对象一起删除。A 把语义说反了，C 编造了“RESTRICT 只能删空表”，D 说没区别。

#### 3. WHERE 与 HAVING 的区别 → C

执行顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY。

- WHERE 在分组前过滤元组，不能使用聚合函数
- HAVING 在分组后过滤组，可以使用聚合函数

A 把两者说反，B 说反了聚合函数的使用限制，D 说可以互换。

> **Tip** 一句话记忆：WHERE 管行，HAVING 管组。凡是要写 COUNT(*) > 3、AVG(Grade) > 80 这种聚合条件，只能放 HAVING。

#### 4. 查询“选修 C01 且成绩高于该课程平均成绩的学生”→ B

这是典型的不相关子查询：子查询“SELECT AVG(Grade) FROM SC WHERE Cno=‘C01’ ”只算一次，和外层查询无关，外层用它的结果做比较。

```sql
SELECT Sno
FROM SC
WHERE Cno = 'C01'
AND Grade > (SELECT AVG(Grade) FROM SC WHERE Cno = 'C01');
```

为什么其他选项不行：

- A：GROUP BY + HAVING 只能筛“组”，无法在同一层里既按行比较又按组聚合
- C：排序后取前半部分在语义上完全错误，成绩分布不是对称的

- D：UNION 是并集，和“高于平均”没有关系

#### 5. EXISTS 子查询的返回值 → C. 逻辑真或逻辑假

EXISTS 只关心子查询是否至少返回一行，返回 TRUE/FALSE，不返回具体数据。所以 EXISTS 子查询里写 SELECT * 还是 SELECT 1 完全等价。
这解释了为什么 EXISTS 的效率通常不受 SELECT 列表影响——优化器根本不会去取那些列。

#### 6. COUNT(*) 与 COUNT(Grade) → B

- COUNT(*) 统计行数，包括所有列都为 NULL 的行
- COUNT(列名) 统计该列非 NULL 的值的个数

Grade 允许为空，所以只要有一行 Grade 是 NULL，COUNT(*) 就大于 COUNT(Grade)。两者相等只在 Grade 列全非空时成立，所以 A 的“一定”是错的。

> **知识点 第 3 章 · 聚合函数与 NULL**

> **Tip** 所有聚合函数（除 COUNT(*)）都忽略 NULL。这是 SQL 里最高频的坑之一：AVG(Grade) 的分母是非空成绩数，不是总人数。

#### 7. 视图的可更新性 → B

视图可更新的条件（教材标准）：

- 由单表导出（或多表但只更新其中一张）
- 不含聚合函数、GROUP BY、DISTINCT
- 不含子查询（部分实现允许）

由多表连接且含聚合函数的视图通常不可更新，因为一行的修改无法唯一映射回基表。D 把 WITH CHECK OPTION 说成“禁止查询”，实际是“禁止通过视图插入/修改出不满足视图定义条件的数据”。

#### 8. GRANT ... WITH GRANT OPTION → B

WITH GRANT OPTION 的含义是：被授权的用户可以把这份权限继续转授给别人。A 错在“所有权限”（只授了SELECT），C 错在“所有用户”（只授了 U1），D 错在“不可回收”（可级联回收）。回收时用 REVOKE ... CASCADE 会把转授出去的权限一并收回。

#### 9. 主语言与 SQL 之间传递单条记录 → B. 主变量

嵌入式 SQL 的两个接口：

- 主变量：传递单条记录的数据（EXEC SQL SELECT ... INTO :hostvar）
- 游标：处理多条记录的结果集，逐行 FETCH

SQLCA 是通信区（存放 SQLCODE 等状态信息），不是数据传递机制。

#### 10. 查询“没有选修任何课程的学生姓名”→ A

A 用 NOT IN 取补集，语义正确。SC.Sno 作为主码的一部分非空，不存在 NULL 陷阱，所以 NOT IN 在这里是安全的。其他选项的问题：

- B：Cno IS NULL 找的是“选课记录里课程号为空”，不是“没选课”
- C：Grade IS NULL 找的是“选了课但没成绩”
- D：Cno = NULL 永远不成立（应为 IS NULL），而且这种写法本身也要改成相关子查询才对

> **Tip** 本题是“NOT IN 什么时候安全”的样板。判断标准：子查询输出的列是否可能为 NULL。主码/非空列 → 安全；其他列 → 改 NOT EXISTS。

### 二、填空题（每空 1 分）

1. LIKE 中通配符 _ 表示任意单个字符，% 表示零个或多个字符。
LIKE '张%' 匹配所有姓张的，LIKE '张 _' 匹配姓张且名字只有两个字。

> **Tip** 下划线一个字符，百分号一串字符。两个符号的“笔画数”正好对应匹配长度，比较好记。

2. 去除重复元组使用 DISTINCT。
3. 统计元组总数应使用 COUNT(*)。
题目说“忽略空值但统计元组总数”——COUNT(*) 不忽略空值，直接数行。这是唯一一个不检查列值的聚合函数。

4. 排序子句是 ORDER BY，默认排序方式为升序（ASC）。
5. LEFT OUTER JOIN 还输出左表中不匹配的元组。
左外连接保留左表全部行，右表没有匹配的列填 NULL。

6. 创建索引 CREATE INDEX，删除索引 DROP INDEX。
7. 增加列使用 ADD 子句，删除列使用 DROP COLUMN 子句。
8. WITH CHECK OPTION 保证操作后的元组满足视图定义中的条件（仍在视图可见范围内）。
例：视图定义为 WHERE Sdept='CS'，加了 WITH CHECK OPTION 后，通过视图插入 Sdept='MA' 的记录会被拒绝。

9. 游标（Cursor）是系统为用户开设的数据缓冲区。
游标保存查询结果集，配合 FETCH 逐行取数据，供主语言处理。

10. 子查询的执行依赖于外层查询（父查询）的当前元组值。
这就是相关子查询的定义。执行方式：外层每取一行，子查询就带着这一行的值重新执行一次。

### 三、简答题

1. WHERE、GROUP BY、HAVING 的执行顺序与作用

执行顺序：FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY

- WHERE：在分组前对元组逐行筛选，作用对象是行，不能使用聚合函数
- GROUP BY：把筛选后的元组按指定列的值分组，每组产生一个“组”
- HAVING：在分组后对组筛选，作用对象是组，可以使用聚合函数

三者的关系可以用一句话概括：WHERE 决定“哪些行参与分组”，GROUP BY 决定“怎么分”，HAVING 决定“哪些组留下”。

2. 基本表与视图的区别，视图的两个作用

区别：

| | 基本表 | 视图 |
|---|---|---|
| 数据存储 | 实际存储数据 | 只存定义，不存数据 |
| 数据来源 | 自身 | 由一个或多个基本表导出 |
| 物理结构 | 有 | 无（虚表） |
| 更新 | 直接更新 | 受限，多表/聚合视图不可更新 |

两个主要作用：

1. 简化查询：把复杂的多表连接、聚合条件封装在视图里，用户只写简单的 SELECT * FROM 视图
2. 提高安全性：只把视图的权限授予用户，用户看不到基表里未授权的行和列。比如只暴露 (Sno, Sname, Sage) 三列，用户就查不到联系方式
3.（补充）提供逻辑独立性：基表结构变化时，只要调整视图定义，上层应用不用改

3. IN 子查询与 EXISTS 子查询的语义区别

IN 子查询：先算出子查询的完整结果集，再判断外层值是否属于这个集合。是“值匹配”语义。EXISTS 子查询：不关心子查询返回什么值，只关心结果集是否非空。是“存在性”语义，通常写成相关子查询。NOT EXISTS 比 NOT IN 更安全的场景：子查询的结果列可能为 NULL 时。原因：NOT IN 的等价展开是 x <> v1 AND x <> v2 AND ...。如果任一 vi 是 NULL，x <> NULL 的结果是UNKNOWN，整个 AND 链变成 UNKNOWN，外层条件不成立，查询返回空结果。NOT EXISTS 只判断子查询是否返回行，NULL 不影响它的真值，所以永远正确。

-- 有 NULL 风险

```sql
SELECT Sname FROM Student WHERE Sno NOT IN (SELECT Sno FROM SC);
```

-- 永远安全

```sql
SELECT Sname FROM Student s
WHERE NOT EXISTS (SELECT 1 FROM SC WHERE SC.Sno = s.Sno);
```

### 四、SQL 查询设计题

背景表：

- Student(Sno, Sname, Ssex, Sage, Sdept)
- Course(Cno, Cname, Cpno, Ccredit)
- SC(Sno, Cno, Grade)
- Teacher(Tno, Tname, Title, Dept)
- TC(Tno, Cno)

#### 1. 计算机系年龄大于 20 岁的学生，按年龄降序

```sql
SELECT Sno, Sname
FROM Student
WHERE Sdept = 'CS' AND Sage > 20
ORDER BY Sage DESC;
```

考点：WHERE 多条件用 AND，ORDER BY 放在最后。

#### 2. 每个系的学生人数，只显示超过 30 人的系

```sql
SELECT Sdept, COUNT(*) AS Cnt
FROM Student
GROUP BY Sdept
HAVING COUNT(*) > 30;
```

考点：分组条件必须放 HAVING，不能放 WHERE。

#### 3. 选修“数据库”课程的学号、姓名和成绩

```sql
SELECT Student.Sno, Sname, Grade
FROM Student
JOIN SC ON Student.Sno = SC.Sno
JOIN Course ON SC.Cno = Course.Cno
WHERE Cname = '数据库';
```

考点：三表连接。课程名在 Course，成绩在 SC，姓名在 Student，必须串起来。

#### 4. 每位教师讲授的课程门数，按门数降序

```sql
SELECT Tname, COUNT(TC.Cno) AS CourseCount
FROM Teacher

LEFT JOIN TC ON Teacher.Tno = TC.Tno
GROUP BY Teacher.Tno, Tname
ORDER BY CourseCount DESC;
```

考点：

- LEFT JOIN 保证没开课的教师也出现（门数 0）
- GROUP BY 带上 Teacher.Tno 更严谨，防止同名教师被合并
- ORDER BY 用别名

#### 5. 与 2021001 同系的其他学生

```sql
SELECT Sno, Sname
FROM Student
WHERE Sdept = (SELECT Sdept FROM Student WHERE Sno = '2021001')
AND Sno <> '2021001';
```

考点：

- 子查询返回单值（该学生的系），用 = 而不是 IN
- 必须排除本人，否则 2021001 自己也会出现在结果里

> **Tip** “同系”“同班”“同专业”这类题，标准套路是“标量子查询取属性值 + 排除本人”。漏掉 AND Sno <> '...' 是最常见的失分点。

#### 6. 成绩高于本课程平均成绩的学生

```sql
SELECT x.Sno, x.Cno, x.Grade
FROM SC x
WHERE x.Grade > (
SELECT AVG(y.Grade)
FROM SC y
WHERE y.Cno = x.Cno
);
```

考点：相关子查询。子查询引用外层的 x.Cno，所以外层每取一行，子查询都要重新算一次“这门课的平均分”。对比第 4 题单元测试选择题里的不相关子查询：那里课程固定为 C01，平均分只算一次；这里课程随行变化，必须相关。

> **知识点 第 3 章 · 相关子查询**

> **Tip** 区分相关/不相关：子查询里有没有引用外层的列。有引用就是相关子查询，外层每行执行一次；没有引用就是一次算完。

#### 7. 选修了全部课程的学生姓名

```sql
SELECT Sname
FROM Student s
WHERE NOT EXISTS (
SELECT *
FROM Course c
WHERE NOT EXISTS (
SELECT *
FROM SC sc
WHERE sc.Sno = s.Sno AND sc.Cno = c.Cno
)
);
```

这是双重否定：找出“不存在任何一门课是这名学生没选的”学生。

逐层翻译：

| 层 | 含义 |
|---|---|
| 内层 NOT EXISTS | 学生 s 没有选课程 c |
| 中层 NOT EXISTS | 不存在这样的课程 c（即 s 把课都选了） |
| 外层 | 取出满足条件的 s 的姓名 |

对应关系代数的除运算 𝜋_Sno,Cno(SC) ÷ 𝜋_Cno(Course)。

> **Tip** “全部”类查询有三条路：

（1）关系代数除运算（笔试推导）
（2）NOT EXISTS 双重否定（标准 SQL）
（3）COUNT(*) = 总课程数分组计数（可读性好）。考场上写（3）最容易验证，写（2）才符合教材标准答案。

写法（3）的完整语句：

-- 分组计数：该生选过的课程数 = 课程总数

```sql
SELECT Sname
FROM Student s
WHERE (SELECT COUNT(DISTINCT Cno) FROM SC WHERE Sno = s.Sno)
= (SELECT COUNT(*) FROM Course);
```

#### 8. 至少讲授了计算机系学生所选全部课程的教师姓名

```sql
SELECT Tname
FROM Teacher t
WHERE NOT EXISTS (
SELECT *
FROM SC sc
JOIN Student st ON sc.Sno = st.Sno
WHERE st.Sdept = 'CS'
AND NOT EXISTS (
SELECT *
FROM TC tc
WHERE tc.Tno = t.Tno AND tc.Cno = sc.Cno
)
);
```

同样是双重否定，只是把“全部课程”换成了“计算机系学生选过的课程集合”：

- 内层：教师 t 没有讲授课程 c
- 中层：不存在“计算机系学生选过、而 t 没讲”的课程
- 外层：这样的教师就是答案

注意中层要限制 st.Sdept = 'CS'，否则会把“全部课程”当成全集，条件变严。

> **Tip** 第 8 题是第 7 题的变体，唯一的区别是“全集”的定义。题目说“计算机系学生所选全部课程”，全集就变成 𝜋_Cno(𝜎_Sdept='CS'(Student ⋈ SC))，而不是 𝜋_Cno(Course)。写双重否定时先把“全集”用子查询精确圈出来，再套 NOT EXISTS 模板。

> **知识点 第 3 章 · 嵌套查询与全称量词**
