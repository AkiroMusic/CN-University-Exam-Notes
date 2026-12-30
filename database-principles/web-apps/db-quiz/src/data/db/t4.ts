import { C, F, M, S, T, TW, number } from '../h';

const LIKE_KNOW: [string, string] = [
  "LIKE 通配符",
  "`%` 匹配任意长度（可以是 0 个）的字符串；`_` 匹配任意**恰好一个**字符。要匹配 % 或 _ 本身，用 `ESCAPE` 指定转义字符，如 `LIKE 'DB\\_%' ESCAPE '\\'`。",
];

/** 第三章 关系数据库标准语言 SQL */
export default number([
  S(
    "下列关于SQL语言特点的说法不正确的是",
    [
      "SQL支持关系数据库的三级模式结构",
      "SQL功能强大，实现了数据定义、数据操纵、数据控制等功能",
      "SQL语言简洁，只用少量的动词就实现了核心功能",
      "SQL语言是一门独立的语言，不能嵌入到其他高级语言所写的程序中。",
    ],
    "D",
    {
      why: "SQL 的五个特点：综合统一；高度非过程化；面向集合的操作方式；以同一种语法结构提供多种使用方式；语言简洁、易学易用。D 违背了第四条——SQL 既是独立的语言，又是嵌入式语言。",
      opts: {
        A: "说法正确。外模式对应视图和部分基本表，模式对应基本表，内模式对应存储文件。",
        B: "说法正确。SQL 集数据定义（DDL）、数据操纵（DML）、数据控制（DCL）于一体，这就是「综合统一」。",
        C: "说法正确。核心功能只用 9 个动词：`SELECT`；`CREATE`、`DROP`、`ALTER`；`INSERT`、`UPDATE`、`DELETE`；`GRANT`、`REVOKE`。",
        D: "说法错误。SQL 有两种使用方式：自含式（在终端上直接交互使用）和嵌入式（嵌入到 C、Java 等宿主语言程序中），两种方式的语法结构基本一致。",
      },
      know: [
        ["SQL", "Structured Query Language，结构化查询语言。1974 年由 Boyce 和 Chamberlin 提出，是关系数据库的标准语言。"],
        ["高度非过程化", "只需说明「做什么」，不必说明「怎么做」，存取路径的选择由系统自动完成。"],
        ["面向集合", "操作对象和查询结果都是元组的集合，而不是一次一条记录。"],
      ],
    },
  ),

  S(
    "SQL语言具有（）的功能",
    ["关系规范化、数据操纵、数据控制", "数据定义、数据操纵、数据控制", "数据定义、关系规范化、数据控制", "数据定义、关系规范化、数据操纵"],
    "B",
    {
      why: "SQL 的功能分三大块：数据定义、数据操纵（含查询和更新）、数据控制。三个干扰项里都混进了「关系规范化」——那是数据库设计理论，由设计人员在设计阶段完成，不是 SQL 语言的功能。",
      opts: {
        A: "「关系规范化」不是 SQL 的功能，且缺少数据定义。",
        B: "三项都是 SQL 的功能。",
        C: "含「关系规范化」，且缺少数据操纵。",
        D: "含「关系规范化」，且缺少数据控制。",
      },
      know: [
        ["DDL", "Data Definition Language，数据定义语言：`CREATE`、`ALTER`、`DROP`。"],
        ["DML", "Data Manipulation Language，数据操纵语言：`INSERT`、`UPDATE`、`DELETE`，广义上也包含 `SELECT`。"],
        ["DQL", "Data Query Language，数据查询语言：`SELECT`。有的教材把它从 DML 中单列出来。"],
        ["DCL", "Data Control Language，数据控制语言：`GRANT`、`REVOKE`。"],
      ],
    },
  ),

  S(
    "SQL语言集数据查询、数据更新、数据定义和数据控制功能于一体，语句CREATE、DROP、ALTEP实现的功能是",
    ["数据查询", "数据更新", "数据定义", "数据控制"],
    "C",
    {
      why: "`CREATE`（创建）、`DROP`（删除）、`ALTER`（修改）操作的对象是模式、表、视图、索引这些数据库对象的**定义**，而不是表里的数据，所以属于数据定义。",
      opts: {
        A: "数据查询只有一个动词：`SELECT`。",
        B: "数据更新是对表中数据的增、删、改：`INSERT`、`DELETE`、`UPDATE`。",
        C: "`CREATE`、`DROP`、`ALTER` 定义、删除和修改数据库对象的结构。",
        D: "数据控制是权限管理：`GRANT`、`REVOKE`。",
      },
      know: [
        ["数据定义的对象", "模式 `SCHEMA`、基本表 `TABLE`、视图 `VIEW`、索引 `INDEX`。其中视图和索引通常没有直接的修改语句，要先删除再重建。"],
      ],
      tip: "题干中的 ALTEP 是 ALTER 的笔误。",
    },
  ),

  S("下列哪一个SQL命令不属于数据更新语句的命令", ["DELETE", "UPDATE", "SELECT", "INSERT"], "C", {
    why: "「数据更新」是增、删、改三种操作的总称，共同点是会改变数据库中的数据。`SELECT` 只读不写，属于数据查询。",
    opts: {
      A: "`DELETE FROM 表 [WHERE 条件]`：删除满足条件的元组，表结构保留。",
      B: "`UPDATE 表 SET 列 = 值 [WHERE 条件]`：修改已有元组的属性值。",
      C: "`SELECT` 只查询、不改变数据库状态，不属于更新。",
      D: "`INSERT INTO 表 [(列…)] VALUES (…)`：插入新元组，也可以插入子查询的结果。",
    },
    tip: "中文里「更新」容易只想到 `UPDATE`。记住：数据更新 = 插入 + 修改 + 删除。",
  }),

  M(
    "如题所述",
    ["GRANT", "CREATE", "REVOKE", "SELECT"],
    "AC",
    {
      why: "按选项和答案反推，这道题问的是「属于数据控制功能的 SQL 语句」。数据控制就是权限管理，对应的动词只有 `GRANT`（授权）和 `REVOKE`（回收权限）。",
      opts: {
        A: "`GRANT`：把对象上的操作权限授予用户，属于数据控制。",
        B: "`CREATE`：创建数据库对象，属于数据定义。",
        C: "`REVOKE`：把已经授出的权限收回，属于数据控制。",
        D: "`SELECT`：查询，属于数据查询。",
      },
      know: [
        ["9 个核心动词", "数据查询：`SELECT`；数据定义：`CREATE`、`DROP`、`ALTER`；数据操纵：`INSERT`、`UPDATE`、`DELETE`；数据控制：`GRANT`、`REVOKE`。"],
      ],
    },
    { note: "原平台题干缺失，只显示「如题所述」。结合选项与答案，本题应为：下列 SQL 语句中，属于数据控制功能的有哪些？（多选）" },
  ),

  S(
    "基于学生学课数据库：\n学生（学号，姓名，性别，出生日期，所在系）、课程（课程号、课程名、先修课程号），选课（学号、课程编号、成绩）基本表定义中，正确的是（）",
    [
      C(`CREATE TABLE S
(SNO CHAR(6),
 SN CHAR(10) NOT NULL,
 SEX CHAR(2) DEFAULT '男',
 SB DATE,
 SD CHAR(16),
 CHECK (SEX IN ('男','女')),
 PRIMARY KEY(SNO));`),
      C(`CREAT TABLE C
(CNO CHAR(6) PRIMAR KEY,
 CN CHAR(10) NOT NULL,
 PC CHAR(10),
 FOREIGN KEY(PC) REFERENCES C(CNO));`),
      C(`CREAT TABLE C
(CNO CHAR(6),
 CN CHAR(10) NOT NULL,
 PC CHAR(6) FOREIGN KEY,
 PRIMARY KEY(CNO));`),
      C(`CREAT TABLE SC
(SNO CHAR(6) PRIMARY KEY,
 CNO CHAR(6) PRIMARY KEY,
 GRADE DEC(4,1),
 FOREIGN KEY(SNO) REFERENCES S(SNO),
 FOREIGN KEY(CNO) REFERENCES S(CNO),
 CHECK(GRADE BETWEEN 0 AND 100));`),
    ],
    "A",
    {
      why: "逐条检查关键字拼写、主码定义、外码定义三处。只有 A 的关键字、列级约束和表级约束都写对了。",
      opts: {
        A: "`NOT NULL`、`DEFAULT` 是列级约束，`CHECK`、`PRIMARY KEY` 写成表级约束，语法完整正确。",
        B: "`CREAT` 少了 E，`PRIMAR KEY` 少了 Y，关键字拼错。另外外码 PC 是 `CHAR(10)`，与被参照的 CNO `CHAR(6)` 长度也不一致。",
        C: "`CREAT` 拼错。外码只写了 `FOREIGN KEY` 而没有 `REFERENCES 被参照表(列)`，没说明参照谁。",
        D: "`CREAT` 拼错。两个列各写一个 `PRIMARY KEY` 等于声明了两个主码，一张表只能有一个主码，复合主码必须用表级约束 `PRIMARY KEY (SNO, CNO)`。另外 `FOREIGN KEY(CNO) REFERENCES S(CNO)` 参照错了表，课程号应参照课程表 `C(CNO)`。",
      },
      know: [
        ["列级约束 / 表级约束", "列级约束紧跟在列定义后面，只涉及这一列；表级约束单独成行，可以涉及多个列。多属性主码、外码一般写成表级约束。"],
        ["外码定义", "`FOREIGN KEY (本表列) REFERENCES 被参照表(被参照列)`。课程表的先修课参照的是自己：`FOREIGN KEY (PC) REFERENCES C(CNO)`。"],
        ["DEC(4,1)", "即 `DECIMAL(p, s)`：共 4 位数字，其中小数点后 1 位，如 100.0。"],
      ],
    },
  ),

  S(
    ["对于下列语句，（）描述是正确的", C("ATLTER TABLE Product\nADD Year DATE DEFAULT '2020-01-01'")],
    ["向表Product中增加一个名为DATE的属性", "该属性有一个默认的值是‘2020-01-01’", "该属性的数据类型是字符串型", "该属性可以被指定主码"],
    "B",
    {
      why: "按 `ALTER TABLE 表名 ADD 列名 数据类型 [约束]` 的格式拆开看：表是 Product，新增的列名是 `Year`，数据类型是 `DATE`，`DEFAULT '2020-01-01'` 给它指定了默认值。",
      opts: {
        A: "新增属性的名字是 Year，DATE 是它的数据类型。",
        B: "`DEFAULT` 子句指定了默认值 2020-01-01。",
        C: "数据类型是日期型 `DATE`。加引号的 '2020-01-01' 只是日期常量的书写形式，不代表它是字符串型。",
        D: "给已有数据的表新增一列时，原有的每一行都会被填上同一个默认值，取值重复，不满足主码的唯一性，不能指定为主码。",
      },
      tip: "题干中的 ATLTER 是 ALTER 的笔误。",
    },
  ),

  S(
    ["创建基本表时，若有如下对属性的定义：", C("TeacherNO INT NOT NULL UNIQUE"), "下列（）描述是正确的"],
    ["每一个TeacherNO可以不唯一", "TeacherNO不能为空", "TeacherNO的值可以是‘T101’", "TeacherNO是主码"],
    "B",
    {
      why: "这条定义有三部分：数据类型 `INT`（整数）、`NOT NULL`（不能为空）、`UNIQUE`（取值唯一）。",
      opts: {
        A: "`UNIQUE` 要求取值唯一，「可以不唯一」说反了。",
        B: "`NOT NULL` 规定该列不能取空值。",
        C: "类型是 `INT`，'T101' 含字母、是字符串，存不进去。",
        D: "`NOT NULL` + `UNIQUE` 的效果和主码相似，但语句里并没有用 `PRIMARY KEY` 声明它。它只是一个非空且唯一的列，可以充当候选码，不能说它就是主码。",
      },
      know: [["PRIMARY KEY 与 NOT NULL UNIQUE", "一张表只能有一个 `PRIMARY KEY`，但可以有多个 `NOT NULL UNIQUE` 的列。前者是被选定的主码，后者相当于其他候选码。"]],
    },
  ),

  S("如果要修改表的结构，应该使用的SQL语句是（）", ["CHANGE TABLE", "UPDATE TABLE", "MODIFY TABLE", "ALTER TABLE"], "D", {
    why: "修改基本表结构（加列、删列、改列类型、增删约束）的语句是 `ALTER TABLE`。另外三个都不是 SQL 语句。",
    opts: {
      A: "SQL 没有 `CHANGE TABLE` 语句。MySQL 中 `CHANGE` 只是 `ALTER TABLE` 的一个子句，用来改列名。",
      B: "SQL 没有 `UPDATE TABLE` 语句。`UPDATE 表名 SET …` 修改的是表中的数据，不是结构。",
      C: "SQL 没有 `MODIFY TABLE` 语句。`MODIFY` 在 Oracle、MySQL 中是 `ALTER TABLE` 的子句，用来改列的类型。",
      D: "`ALTER TABLE` 是修改表结构的标准语句。",
    },
    know: [
      ["ALTER TABLE 的常用子句", "`ADD [COLUMN] 列名 类型 [约束]` 增加列；`ADD 表级约束` 增加约束；`DROP [COLUMN] 列名 [CASCADE | RESTRICT]` 删除列；`DROP CONSTRAINT 约束名` 删除约束；`ALTER COLUMN 列名 新类型` 修改列的类型。"],
    ],
  }),

  S(
    "在学生表S录入数据时，常常需要一遍又一遍的输入“男”到学生性别列，以下（）种方法可以简化该操作？",
    ["创建一个DEFAULT约束", "创建一个CHECK约束", "创建一个UNIQUE约束", "创建一个PRIMARY KEY 约束"],
    "A",
    {
      why: "需求是「不输入时自动填上某个值」，这正是默认值 `DEFAULT` 的作用：`SEX CHAR(2) DEFAULT '男'`。插入时不给性别赋值，系统自动填「男」。",
      opts: {
        A: "`DEFAULT` 为列指定默认值，省去重复录入。",
        B: "`CHECK` 只负责检查取值是否合法（如只能是男或女），不会自动填值。",
        C: "`UNIQUE` 要求取值不重复，而性别列恰恰大量重复，根本不能加。",
        D: "`PRIMARY KEY` 要求非空且唯一，用来标识元组，和自动填值无关，性别也不可能做主码。",
      },
    },
  ),

  S("SQL语言中，删除一个表使用的命令动词是（）", ["DELETE", "DROP", "REMOVE", "CLEAR"], "B", {
    why: "删除基本表用 `DROP TABLE 表名 [RESTRICT | CASCADE]`，表的定义、数据、索引都会被删除。",
    opts: {
      A: "`DELETE` 删除的是表中的元组。`DELETE FROM S` 把数据清空之后，表结构还在。",
      B: "`DROP` 删除的是对象本身，属于数据定义语句。",
      C: "`REMOVE` 不是 SQL 动词。",
      D: "`CLEAR` 不是 SQL 动词。",
    },
    know: [
      ["DROP / DELETE / TRUNCATE", "`DROP TABLE`：连结构带数据一起删（DDL）。`DELETE FROM`：按条件删行，可回滚，结构保留（DML）。`TRUNCATE TABLE`：快速清空全部行，结构保留（多数 DBMS 归为 DDL）。"],
      ["RESTRICT / CASCADE", "`RESTRICT`：表被其他对象（视图、外码等）引用时拒绝删除。`CASCADE`：连同依赖它的视图、触发器等一并删除。"],
    ],
  }),

  S(
    "学生关系模式S(Sno,Sname,Sex,Age),S的属性分别表示学生的学号、姓名、性别、年龄。若要在表S中删除属性“年龄”，可选用的SQL语句是（）",
    ["DELETE AGE from S", "ALTER TABLE S DROP COLUMN Age", "UPDATE S Age", "ALTER TABLE S(Age)"],
    "B",
    {
      why: "删除一个属性（列）是修改表的**结构**，要用 `ALTER TABLE`，并用 `DROP COLUMN` 子句指明删哪一列。",
      opts: {
        A: "`DELETE` 只能整行删除元组，语法是 `DELETE FROM 表 WHERE …`，不能用来删列。",
        B: "`ALTER TABLE S DROP COLUMN Age` 是删除列的标准写法。",
        C: "语法不完整。即使写成 `UPDATE S SET Age = NULL`，也只是把值置空，列仍然存在。",
        D: "只写了表名和列名，没有说明要做什么操作（`ADD`、`DROP` 还是 `ALTER COLUMN`），语法错误。",
      },
      tip: "分清操作对象：动「数据」用 `INSERT` / `UPDATE` / `DELETE`；动「结构」用 `CREATE` / `ALTER` / `DROP`。",
    },
  ),

  S(
    "如果要在一张管理职工工资的关系表中限制工资的输入范围，应使用（）约束",
    ["PRIMARY KEY", "FOREIGN KEY", "UNIQUE", "CHECK"],
    "D",
    {
      why: "限制取值范围属于用户定义的完整性，用 `CHECK` 约束实现，例如 `CHECK (工资 BETWEEN 2000 AND 50000)`。",
      opts: {
        A: "`PRIMARY KEY`：主码约束，保证非空且唯一（实体完整性）。",
        B: "`FOREIGN KEY`：外码约束，保证引用的值在被参照表中存在（参照完整性）。",
        C: "`UNIQUE`：唯一约束，保证取值不重复。",
        D: "`CHECK`：检查约束，规定取值必须满足的条件。",
      },
    },
  ),

  S(
    "在SQL查询语句中，若结果中需要显示一个关系表的所有属性，则可以用（）来简写。",
    ["星号（*）", "百分号（%）", "井号（#）", "下划线（_）"],
    "A",
    {
      why: "`SELECT * FROM 表名` 中的 `*` 代表该表的全部属性列，按表定义时的顺序显示。",
      opts: {
        A: "`*` 表示所有列。",
        B: "`%` 是 `LIKE` 中的通配符，匹配任意长度的字符串。",
        C: "`#` 在标准 SQL 中没有这种含义（SQL Server 中以 # 开头的表名表示临时表）。",
        D: "`_` 是 `LIKE` 中的通配符，匹配任意单个字符。",
      },
    },
  ),

  S(
    "SQL的查询语句中，重命名目标列的方式不包括（）",
    ["在重命名对象后用AS表示出新的名称", "在重命名对象后空格加新的名称", "在重命名对象前用等号表示，等号前表示新的名称", "在重命名后以括号形式表示新的名称"],
    "D",
    {
      why: "给目标列起别名有三种写法，没有用括号的写法——括号会被当成函数调用或表达式的一部分。",
      opts: {
        A: "`SELECT Sname AS 姓名`：标准写法。",
        B: "`SELECT Sname 姓名`：`AS` 可以省略，中间留空格即可。",
        C: "`SELECT 姓名 = Sname`：SQL Server（T-SQL）特有的写法，新名字写在等号前面。",
        D: "不存在这种语法。",
      },
    },
  ),

  S(
    "在关系表SC(SNO,CNO,GRADE)中有20行元组，下列哪个表达式的值可能不是20？（）",
    ["COUNT(*)", "COUNT(SNO)", "COUNT(CNO)", "COUNT(DISTINCT SNO)"],
    "D",
    {
      why: "关键在于两点：`COUNT(列名)` 不统计该列为 NULL 的行；`DISTINCT` 会先去重再计数。SC 的主码是 (SNO, CNO)，主属性不可能为空，所以 `COUNT(SNO)`、`COUNT(CNO)` 都等于行数 20。",
      opts: {
        A: "`COUNT(*)` 统计元组个数，20 行就是 20。",
        B: "SNO 是主属性，不会为 NULL，结果是 20。",
        C: "CNO 是主属性，不会为 NULL，结果是 20。",
        D: "先对 SNO 去重再计数，得到的是「有多少个不同的学生选了课」。一个学生选多门课只算一次，结果小于等于 20。",
      },
      tip: "如果选项里有 `COUNT(GRADE)`，它也可能不是 20，因为成绩允许为 NULL。",
    },
  ),

  S("SQL语言的一次查询的结果是一个（）", ["数据项", "记录", "元组", "集合"], "D", {
    why: "SQL 采用**面向集合**的操作方式：操作的对象是元组的集合，查询得到的结果也是元组的集合（一张表）。即使结果只有一行一列，概念上它仍然是只含一个元组的关系。",
    opts: {
      A: "数据项是最小的数据单位，即某一行某一列的一个值。",
      B: "记录是表中的一行。层次、网状等非关系模型才是「面向记录」的，一次只处理一条。",
      C: "元组就是关系里的一行，与「记录」同义。",
      D: "查询结果是元组的集合。",
    },
    know: [["游标", "Cursor。SQL 一次得到一个集合，而 C、Java 这类宿主语言一次只能处理一条记录。嵌入式 SQL 用游标来协调这两种方式：把集合逐条取出交给程序处理。"]],
  }),

  S("关系代数中的投影操作对应SELECT语句中的（）子句的功能", ["SELECT", "WHERE", "FROM", "GROUP BY"], "A", {
    why: "把 `SELECT A1, A2 FROM R, S WHERE F` 翻译成关系代数就是 π_{A1,A2}(σ_{F}(R × S))。投影 π 选列，对应 SELECT 子句；选择 σ 选行，对应 WHERE 子句；笛卡尔积对应 FROM 子句。",
    opts: {
      A: "SELECT 子句指定要输出哪些列，对应投影 π。",
      B: "WHERE 子句筛选满足条件的行，对应选择 σ。",
      C: "FROM 子句指定数据来源，多个表时对应笛卡尔积或连接。",
      D: "GROUP BY 是分组，基本的关系代数里没有对应运算。",
    },
    tip: "名字容易混：SQL 的 `SELECT` 对应的是关系代数的「投影」，而不是「选择」。另外 `SELECT` 默认不去重，关系代数的投影自动去重，要严格等价得写 `SELECT DISTINCT`。",
  }),

  S("可以在SQL查询时去掉重复元组的短语是（）", ["ORDER BY", "DESC", "GROUP BY", "DISTINCT"], "D", {
    why: "`SELECT DISTINCT 列 …` 会去掉结果中重复的行。与它相对的是 `ALL`（保留重复行），也是默认值。",
    opts: {
      A: "`ORDER BY`：对结果排序。",
      B: "`DESC`：Descending，降序，配合 `ORDER BY` 使用；默认是 `ASC`（Ascending，升序）。",
      C: "`GROUP BY`：按列值分组，每组产生一行，一般配合聚集函数使用。它的职责是分组，不是去重。",
      D: "`DISTINCT`：去掉重复元组。",
    },
  }),

  M(
    "某查询语句中有“%田_”语句，则查询结果不可能包含的是",
    ["张田", "陈李田", "田华", "田丽华"],
    "ABD",
    {
      why: "模式 `'%田_'` 的含义：前面任意多个字符（可以没有），然后是「田」，「田」的后面**恰好还有一个字符**。也就是「倒数第二个字是田」。",
      opts: {
        A: "「田」已经是最后一个字，后面没有字符可以匹配 `_`，不可能出现。",
        B: "按字面看，「田」同样在末尾，后面没有字符，也不可能匹配（见下方「答案存疑」）。",
        C: "`%` 匹配空串，「田」对上，`_` 匹配「华」。能匹配，可能出现。",
        D: "「田」后面有两个字，而 `_` 只能匹配一个；`%` 在「田」的前面，帮不上忙。不可能出现。",
      },
      dispute: "章节测试的标准答案是 A、D，即认为 B「陈李田」可以被查出来。但按 LIKE 的匹配规则，「陈李田」中「田」后面没有任何字符，无法匹配 `%田_`。推测选项 B 原本应是「陈田李」之类，录入时字序有误。本答题卡对「A、B、D」（按题面文字严格判断）和「A、D」（平台答案）都判对。",
      know: [LIKE_KNOW],
    },
    { alt: ["AD"] },
  ),

  S("下列聚合函数中，计算不忽略空值（NULL）的是", ["SUM(列名)", "MAX(列名)", "COUNT(*)", "AVG(列名)"], "C", {
    why: "聚集函数遇到 NULL 的处理规则：除了 `COUNT(*)` 之外，其余都跳过空值，只处理非空值。`COUNT(*)` 数的是「行」，不看任何一列的取值。",
    opts: {
      A: "`SUM(列名)`：求和，跳过 NULL。",
      B: "`MAX(列名)`：求最大值，跳过 NULL。",
      C: "`COUNT(*)`：统计元组个数，某行即使全是 NULL 也算一行。",
      D: "`AVG(列名)`：求平均值，分子和分母都只算非 NULL 的值。",
    },
    know: [
      ["聚集函数", "`COUNT(*)` 统计元组个数；`COUNT([DISTINCT | ALL] 列)` 统计一列中值的个数；`SUM` 求和；`AVG` 求平均；`MAX` / `MIN` 求最大 / 最小。"],
      ["使用位置", "聚集函数只能出现在 `SELECT` 子句和 `HAVING` 子句中，不能用在 `WHERE` 子句里。"],
    ],
    tip: "有 NULL 时，`AVG(成绩)` 不等于 `SUM(成绩) / COUNT(*)`，而等于 `SUM(成绩) / COUNT(成绩)`。",
  }),

  S("在SQL语言的SELECT语句中，用于对查询结果元组进行排序的是（）", ["GROUP BY", "DISTINCT", "ORDER BY", "WHERE"], "C", {
    why: "`ORDER BY 列 [ASC | DESC]` 对结果按一个或多个列排序，默认升序。",
    opts: {
      A: "`GROUP BY`：分组。",
      B: "`DISTINCT`：去重。",
      C: "`ORDER BY`：排序。",
      D: "`WHERE`：按条件筛选行。",
    },
    know: [
      ["SELECT 语句的一般格式", "`SELECT [ALL | DISTINCT] 目标列 FROM 表 [WHERE 条件] [GROUP BY 列 [HAVING 条件]] [ORDER BY 列 [ASC | DESC]]`"],
      ["逻辑执行顺序", "FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY。排序总是最后一步。"],
      ["WHERE 与 HAVING", "`WHERE` 作用于基本表或视图，筛选**元组**；`HAVING` 作用于分组，筛选**组**，可以使用聚集函数。"],
    ],
  }),

  S("若要找出在关系R的A属性上不为空的元组，则选择子句WHERE后应表达为", ["A<>NULL", "A<>’’", "A IS NOT NULL", "A NOT IS NULL"], "C", {
    why: "NULL 表示「不知道」，它不是一个值，不能用 `=`、`<>` 这些比较运算符来判断，必须用专门的谓词 `IS NULL` / `IS NOT NULL`。",
    opts: {
      A: "任何值与 NULL 做比较，结果都是 UNKNOWN（未知）。WHERE 只保留结果为 TRUE 的行，所以这样写一行也查不出来。",
      B: "空字符串 '' 是一个确定的值（长度为 0 的字符串），和 NULL 不是一回事。",
      C: "`IS NOT NULL` 是判断非空的正确写法。",
      D: "关键字顺序写反了，语法错误。",
    },
    know: [
      ["NULL 的三种含义", "①应该有值，但目前不知道；②不应该有值（不适用）；③由于某种原因不便填写。"],
      ["三值逻辑", "引入 NULL 后，逻辑值有 TRUE、FALSE、UNKNOWN 三种。WHERE 和 HAVING 只选出结果为 TRUE 的元组。"],
    ],
  }),

  S(
    "若要找出关系R中B属性值包含字符’h’的所有元组，选择子句的WHERE后应表达为",
    ["B LIKE ‘_h_’", "B LIKE ‘%h_’", "B LIKE ‘_h%’", "B LIKE ‘%h%’"],
    "D",
    {
      why: "「包含 h」意味着 h 的前后都可以有任意多个字符，也可以没有，所以前后都用 `%`。",
      opts: {
        A: "`'_h_'`：恰好 3 个字符，且中间是 h。",
        B: "`'%h_'`：倒数第二个字符是 h。",
        C: "`'_h%'`：第二个字符是 h。",
        D: "`'%h%'`：任意位置含有 h。",
      },
      know: [LIKE_KNOW],
    },
  ),

  S(
    "在关系R中，若要找出属性C的值为‘c1’或’c2‘，并且属性D的值大于10的所有元组，选择子句中的WHERE后应表达为",
    ["C=’C1’ OR C=’C2’ AND D>10", "（C=’C1’ OR C=’C2’ ）AND D>10", "D>10 AND C=’C1’ OR C=’C2’", "D>10 OR C=’C1’ AND C=’C2’"],
    "B",
    {
      why: "逻辑运算符的优先级是 NOT > AND > OR。题目要求「(C1 或 C2) 并且 D>10」，`OR` 的部分必须用括号括起来，否则 `AND` 会先结合。",
      opts: {
        A: "没有括号，等价于 `C='C1' OR (C='C2' AND D>10)`：C1 的行不受 D>10 限制。",
        B: "括号保证先算 OR，再与 D>10 做 AND。",
        C: "等价于 `(D>10 AND C='C1') OR C='C2'`：C2 的行不受 D>10 限制。",
        D: "等价于 `D>10 OR (C='C1' AND C='C2')`。括号里永远为假，实际只剩 D>10。",
      },
      tip: "更清楚的等价写法：`C IN ('C1', 'C2') AND D > 10`。",
    },
  ),

  S("在SQL 中，下列涉及空值的操作，不正确的是", ["AGE IS NULL", "AGE IS NOT NULL", "AGE=NULL", "NOT (AGE IS NULL)"], "C", {
    why: "判断空值只能用 `IS NULL` 和 `IS NOT NULL`，不能用等号。",
    opts: {
      A: "正确：判断 AGE 为空。",
      B: "正确：判断 AGE 不为空。",
      C: "不正确。多数 DBMS 不会报语法错，但 `AGE = NULL` 的结果永远是 UNKNOWN，什么也查不到。",
      D: "正确：先判断是否为空再取反，等价于 `AGE IS NOT NULL`。",
    },
  }),

  S("在SQL 中，与“NOT IN”等价的操作符是", ["<>ALL", "<>SOME", "=SOME", "=ALL"], "A", {
    why: [
      "`x NOT IN (集合)` 的意思是 x 不等于集合中的任何一个值，也就是和**所有**值都不相等，即 `x <> ALL (集合)`。",
      TW(
        [
          ["带 ANY / ALL 的谓词", "含义", "等价写法"],
          ["`= ANY`", "等于某一个值", "`IN`"],
          ["`<> ALL`", "与所有值都不相等", "`NOT IN`"],
          ["`> ANY`", "大于某一个值", "`> MIN(…)`"],
          ["`> ALL`", "大于所有值", "`> MAX(…)`"],
          ["`< ANY`", "小于某一个值", "`< MAX(…)`"],
          ["`< ALL`", "小于所有值", "`< MIN(…)`"],
        ],
        "ANY / ALL 与 IN、聚集函数的对应",
      ),
    ],
    opts: {
      A: "`<> ALL`：与所有值都不等，等价于 `NOT IN`。",
      B: "`<> SOME`：与其中某一个值不等即可。只要集合里有两个不同的值，这个条件几乎恒为真，不等价。",
      C: "`= SOME`：等于其中某个值，等价于 `IN`。",
      D: "`= ALL`：等于所有值，只有集合里的值全部相同才可能成立。",
    },
    know: [["SOME 与 ANY", "两者是同义词，可以互换。"]],
  }),

  S(
    "有一个关系：DEPT(DNO,DNAME),如果要找出倒数第三个字母为W，并且至少包含4个字母的DNAME,则查询条件子句应写成WHERE DNAME LIKE",
    ["`'__W_%'`", "`'%_W__'`", "`'_W__'`", "`'_W_%'`"],
    "B",
    {
      why: "两个条件：①W 是倒数第三个字符，所以 W 后面恰好有 2 个字符，写作 `W__`；②总长至少 4，W 及其后占了 3 位，所以 W 前面至少还要有 1 个字符，写作 `_`，再用 `%` 允许前面有更多字符。合起来是 `'%_W__'`。",
      opts: {
        A: "`'__W_%'`：W 是正数第三个字符，而不是倒数第三个。",
        B: "`'%_W__'`：W 后恰好两个字符，W 前至少一个字符，满足全部条件。",
        C: "`'_W__'`：长度被固定为恰好 4 个字符，漏掉了更长的名字。",
        D: "`'_W_%'`：W 是正数第二个字符，位置不对。",
      },
      know: [LIKE_KNOW],
    },
    { note: "原题选项中下划线之间的空格只是排版需要，这里已去掉。" },
  ),

  S("对模糊查找like ‘_a%’,能与之匹配的字符串是", ["‘alibaba’", "‘aaa’", "‘bbaa’", "‘bba’"], "B", {
    why: "`'_a%'` 的含义：第一个字符任意（必须有），**第二个字符是 a**，后面任意。只需检查每个选项的第二个字符。",
    opts: {
      A: "alibaba 的第二个字符是 l，不匹配。",
      B: "aaa 的第二个字符是 a，匹配。",
      C: "bbaa 的第二个字符是 b，不匹配。",
      D: "bba 的第二个字符是 b，不匹配。",
    },
    know: [LIKE_KNOW],
  }),

  S(
    [
      "已知成绩关系如果下表所示，",
      T([
        ["学号", "课程号", "分数"],
        ["S1", "C1", "80"],
        ["S1", "C2", "75"],
        ["S2", "C1", "NULL"],
        ["S2", "C2", "55"],
        ["S3", "C3", "90"],
      ]),
      "执行下面的SQL 语句：",
      C("SELECT COUNT(DISTINCT 学号)\nFROM 成绩\nWHERE 分数 > 60"),
      "查询结果是",
    ],
    ["1", "2", "3", "4"],
    "B",
    {
      why: [
        "按执行顺序走：先 WHERE 筛选，再去重，最后计数。",
        TW([
          ["行", "分数 > 60 ?", "是否保留"],
          ["S1, C1, 80", "TRUE", "保留"],
          ["S1, C2, 75", "TRUE", "保留"],
          ["S2, C1, NULL", "UNKNOWN", "丢弃"],
          ["S2, C2, 55", "FALSE", "丢弃"],
          ["S3, C3, 90", "TRUE", "保留"],
        ]),
        "保留下来的学号是 S1、S1、S3，`DISTINCT` 去重后剩 S1、S3，计数为 2。",
      ],
      opts: {
        A: "少数了一个，S1 和 S3 都满足条件。",
        B: "S1 和 S3 两个学生。",
        C: "忘了 `DISTINCT`，把 S1 的两行都算上了；或者误把 NULL 当成满足条件。",
        D: "没有依据，总共才 3 个学生。",
      },
      tip: "两个坑：`NULL > 60` 的结果是 UNKNOWN，不会被选中；`COUNT(DISTINCT …)` 要先去重。",
    },
  ),

  S(
    "若要求查找‘李’姓学生的学生号和姓名，正确的SQL语句是",
    [
      "`SELECT S#, SNAME FROM S WHERE SNAME = '李%'`",
      "`SELECT S#, SNAME FROM S WHERE SNAME LIKE '李%'`",
      "`SELECT S#, SNAME FROM S WHERE SNAME = '%李%'`",
      "`SELECT S#, SNAME FROM S WHERE SNAME LIKE '%李%'`",
    ],
    "B",
    {
      why: "「姓李」就是姓名以「李」开头，模式是 `'李%'`。通配符只有在 `LIKE` 谓词中才起作用。",
      opts: {
        A: "用 `=` 时 `%` 只是普通字符，这句是在找名字恰好叫「李%」的人。",
        B: "`LIKE '李%'`：以「李」开头，后面任意。",
        C: "同样错用了 `=`。",
        D: "`LIKE '%李%'`：名字里任意位置含「李」，像「张李明」也会被查出来，不符合「姓李」。",
      },
      know: [LIKE_KNOW, ["S#", "`#` 表示「编号」（number），是早期教材里常见的列名写法，S# 即学号。"]],
    },
  ),

  S("SELECT 语句查询条件中的谓词“=ANY”与（）等价", ["IN", "NOT IN", "BETWEEN", "NOT BETWEEN"], "A", {
    why: "`x = ANY (集合)` 的意思是 x 等于集合中的某一个值，这正是 `x IN (集合)` 的含义。",
    opts: {
      A: "`IN`：属于集合，等价于 `= ANY`。",
      B: "`NOT IN`：不属于集合，等价于 `<> ALL`。",
      C: "`BETWEEN a AND b`：取值在闭区间 [a, b] 内，是范围判断。",
      D: "`NOT BETWEEN a AND b`：取值在区间之外。",
    },
    tip: "和第 27 题配对记忆：`= ANY` ⇔ `IN`，`<> ALL` ⇔ `NOT IN`。",
  }),

  F(
    ["向EMP表增加一个phone列，其数据类型为11个字符型的SQL语句的是：", C("ALTER TABLE EMP ______________ char(11);")],
    [["ADD phone", "ADD COLUMN phone"]],
    {
      show: "ADD phone",
      why: "增加列用 `ALTER TABLE` 的 `ADD` 子句：`ALTER TABLE 表名 ADD [COLUMN] 新列名 数据类型 [完整性约束]`。完整语句是 `ALTER TABLE EMP ADD phone char(11);`。",
      know: [
        ["大小写", "SQL 的关键字和未加引号的标识符不区分大小写，`ADD phone`、`add PHONE`、`ADD PHONE` 是等价的，本答题卡判分时忽略大小写和空格。"],
        ["COLUMN 关键字", "标准 SQL、MySQL、PostgreSQL 中 `ADD COLUMN phone` 与 `ADD phone` 都可以；SQL Server 只能写 `ADD phone`。"],
        ["新增列的值", "不论表中原来是否有数据，新增的列一律为空值（除非指定了 `DEFAULT`）。"],
      ],
    },
  ),

  F("检索姓名属性中含有‘庆‘的条件表达式为：姓名LIKE_______", [["%庆%"]], {
    show: "'%庆%'",
    why: "「含有庆」表示「庆」可以出现在任意位置，前后各用一个 `%`：`姓名 LIKE '%庆%'`。",
    know: [
      LIKE_KNOW,
      ["判分说明", "字符串常量在 SQL 中用单引号括起来。本答题卡判分时忽略引号的全半角差异，写 '%庆%' 或 ‘%庆%’ 都判对。"],
    ],
  }),

  F("一致学生关系（学号，姓名，年龄，班级），要检索班级为空值的学生姓名，其SQL查询语句中WHERE子句的条件表达式是________", [["班级 IS NULL"]], {
    show: "班级 IS NULL",
    why: "判断空值必须用 `IS NULL`，不能写 `班级 = NULL`。完整语句：`SELECT 姓名 FROM 学生 WHERE 班级 IS NULL`。",
    know: [
      ["为什么不能用 =", "NULL 不是一个具体的值，任何与 NULL 的比较结果都是 UNKNOWN，而 WHERE 只保留结果为 TRUE 的行。"],
      ["判分说明", "`IS NULL` 不区分大小写，写 `is null` 同样判对。题干中的「一致」是「已知」的笔误。"],
    ],
  }),
]);
