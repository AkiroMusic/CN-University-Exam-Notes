# Java Final Review — 157 Questions, Deduplicated

> **Source:** *Java Final Exam — 157-Question Compilation*. The source contains 157 records: 117 single-choice, 7 multiple-choice, 13 true/false, and 20 fill-in-the-blank items.
>
> **Clean-up rules:** When the same question appears under several numbers, it is kept once and all original numbers are listed. Empty or repeated records are not counted twice. The source only provides question summaries and answers, not full option text, so no question stems have been invented here. After merging, the set contains **106 single-choice + 7 multiple-choice + 13 true/false + 11 fill-in-the-blank questions — 137 distinct questions in total** (20 duplicate records removed).
>
> **Legend:** ⚠ marks an item where the original paper is flawed, missing options, or ambiguous as a single-choice question. See “Errata and Ambiguous Items” at the end. A/B/C/D refer to the original paper's options.

## Contents

1. [Single-choice questions (106)](#1-single-choice-questions-106)
   - [1. Java language and runtime](#11-java-language-and-runtime)
   - [2. Basic syntax, operators, and control flow](#12-basic-syntax-operators-and-control-flow)
   - [3. Arrays and strings](#13-arrays-and-strings)
   - [4. Classes and objects](#14-classes-and-objects)
   - [5. Inheritance, interfaces, and polymorphism](#15-inheritance-interfaces-and-polymorphism)
   - [6. Exception handling](#16-exception-handling)
   - [7. Collections, IO, and common classes](#17-collections-io-and-common-classes)
   - [8. Threads and concurrency](#18-threads-and-concurrency)
2. [Multiple-choice questions (7)](#2-multiple-choice-questions-7)
3. [True/False questions (13)](#3-truefalse-questions-13)
4. [Fill-in-the-blank questions (11)](#4-fill-in-the-blank-questions-11)
5. [Duplicate-question merge table](#5-duplicate-question-merge-table)
6. [Errata and ambiguous items](#6-errata-and-ambiguous-items)

---

## 1. Single-choice questions (106)

### 1.1 Java language and runtime

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S01 | File type that runs on the Java Virtual Machine | **D. .class** | 1 |
| S02 | Required order of `package`, `import`, and `class` in one source file | **A. package → import → class** | 17 |
| S03 | `java.io.File` belongs to which category | **D. Non-stream class** | 19 |
| S04 | Given `public class Interesting{...}`, which option cannot be inserted on line 1 | **D. `public class MyClass{ }`** | 34 |
| S05 | What kind of language is Java | **C. High-level language** | 63 |
| S06 | Role of `java.exe` | **B. Java interpreter** | 64 |
| S07 | Extension of a Java source file | **B. .java** | 76 |
| S08 | Extensions of source and compiled files | **B. .java and .class** | 83 |
| S09 | Character set used by Java | **D. Unicode** | 85 |
| S10 | Statement that makes package `ch4` visible | **A. `import ch4.*;`** (the original `ch4.;` is a typo) | 92 |
| S11 | Legal identifier | **A. `fieldname`** | 93 |

### 1.2 Basic syntax, operators, and control flow

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S12 | Result of `int x=2; x>0?x+1:5` | **C. 3** | 3 |
| S13 | Which is not a Java primitive type | **B. Boolean** (the primitive is lowercase `boolean`) | 22 |
| S14 | Return type of `return (short)x/y2;` (`y2` is likely `y*y` or `y*2`) | **D. double** ⚠ | 25 |
| S15 | Which cannot be used as an access modifier | **C. static** | 29 |
| S16 | About the `return` statement | **C. A method can contain multiple return statements** | 30 |
| S17 | Which statement is correct | **A. One program can consist of multiple source files** | 32 |
| S18 | `parseInt("1024")` vs. `valueOf("1024").intValue()` | **D. Both a and b are integer variables with equal values** | 33, 126 |
| S19 | Result of `count=1; for(i=1;i<=5;i++) count+=i;` | **D. 16** | 35 |
| S20 | Complex boolean expression (`x=20, y=30`) | **B. false** | 37 |
| S21 | Range of x that prints "second" | **D. `x<=0 && x>-3`** | 38 |
| S22 | Result of `int a=-2; a>>>3` | **No correct option in the original paper** ⚠ (true value 536870911; with `a>>3` it would be -1) | 77 |
| S23 | Which is an illegal identifier | **All four options are legal in the original paper** ⚠ | 82 |
| S24 | Which statement is illegal | **B. `float f = 45.0;`** (missing the `f` suffix) | 84 |
| S25 | Correct declaration of `main` | **B. `public static void main(String args[])`** | 87 |
| S26 | Correct parameter of `main` | **B. `String args[]`** | 88 |
| S27 | Result of `x=-3, y=-10; y%x` | **A. -1** | 90 |
| S28 | Result of `x=1,y=2,z=3; y+=z--/++x` | **A. 3** ⚠ (if the variables are `double`, the result is 3.5) | 94 |
| S29 | Statements about `for` and `while` | **No correct answer in the original paper** ⚠ (option D, “the loop body cannot be empty”, is false) | 96, 114 |
| S30 | About selection structures | **B. if can omit else** | 112 |
| S31 | Difference between `while` and `do…while` | **D. do…while tests after the body, so it runs at least once** | 113 |
| S32 | Meaning of `void` | **A. The method returns no value** | 116 |
| S33 | About `main` | **C. A class can have no main() method** | 118 |
| S34 | Which is not a commenting principle | **D. Comment every statement** | 119 |
| S35 | Output of `static int i; println(i)` | **D. 0** | 121 |
| S36 | Results of `100%3` and `100%3.0` | **B. 1, 1.0** | 122 |

### 1.3 Arrays and strings

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S37 | `a[2][1]` for `int a[3][2]={{123,345,334},{1,2},{3,4}};` | **D. 4** ⚠ (the initializer conflicts with the `[3][2]` declaration, but the answer is unaffected) | 4 |
| S38 | `byte[] x={11,22,33,-66};`, 0≤k≤3: which reference is invalid | **C. `x[k+5]`** | 21 |
| S39 | `static int arr[]=new int[5]; println(arr[0])` | **C. Prints zero** | 24 |
| S40 | Correct description of arrays | **A. Arrays are objects, and different element types have different array classes** | 45 |
| S41 | Correct statement about arrays | **D. An array's size is fixed at creation and cannot change** | 49 |
| S42 | Create a two-dimensional array whose length is 3 | **B. `new int[3][]`** | 69 |
| S43 | Invalid reference for `int[] a=new int[3]` | **C. `a[3]`** | 78 |
| S44 | `s="abcdefg"`: print every second character | **A. aceg** | 120 |
| S45 | Correct statement about `String` | **A. String objects are immutable** | 131 |
| S46 | Which String operation statement is wrong | **D. String concatenation is more efficient than StringBuilder** | 136 |

### 1.4 Classes and objects

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S47 | Correct class definition | **D. `public class Car{}`** | 8 |
| S48 | Which constructor is called by `new Test(true)` | **C. Constructor 3** | 9 |
| S49 | Purpose of a constructor | **D. Initialize member variables** | 14 |
| S50 | Method header for a no-argument, no-return method called by class name | **A. `static void method()`** | 15, 95, 111 |
| S51 | Which statement is correct | **C. An attribute can be a primitive variable or an object** | 31 |
| S52 | How to write `fly()` when implementing `Action` | **D. `public void fly(){}`** | 41 |
| S53 | Wrong statement about mixing modifiers | **D. A static method can directly access non-static attributes** | 46 |
| S54 | Correct class declaration | **D. `public abstract class Car{}`** | 47 |
| S55 | Wrong statement about `this` | **C** ⚠ (the option is actually correct; ambiguous question) | 53 |
| S56 | Wrong statement about `super` | **D. super can only be used in a subclass constructor** | 54 |
| S57 | Correct statement about `super`/`this` | **A. super can access the superclass constructor** | 58 |
| S58 | Access modifier with the narrowest visibility | **A. private** | 73 |
| S59 | Relationship between class and object | **A. A class is an abstraction of objects** | 81 |
| S60 | Member visible only inside its own class: which modifier | **C. private** | 86 |
| S61 | Correct statement about constructors | **A. A class can have multiple constructors** | 89 |
| S62 | Legal abstract class definition | **C. `abstract class Animal{abstract void growl();}`** | 91 |
| S63 | Memory occupied by object members | **B. Members live in different memory areas; static members share one copy** | 97, 117 |
| S64 | When a constructor is called | **A. When an object is created** | 99 |
| S65 | About constructors | **C. A constructor has the same name as its class** | 102 |
| S66 | About `this` and `super` | **C. They cannot be used in main()** | 103 |
| S67 | About `super` | **C. It refers to the parent class of the current object** | 104 |
| S68 | Modifier unrelated to access control | **D. final** | 115 |
| S69 | Which constructor statement is wrong | **All four options are correct in the original paper** ⚠ | 130 |
| S70 | Wrong statement about access modifiers | **B. protected is accessible only within the same package** | 137 |

### 1.5 Inheritance, interfaces, and polymorphism

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S71 | Statement about abstract methods | **C. A method without a body** | 18, 100 |
| S72 | Statement about inheritance | **A. A class allows only single inheritance** | 20 |
| S73 | Two methods with the same name but different parameters: this feature is | **Overloading** (original Q23/Q123 chose C, Q79 chose D — the option order differed between copies) | 23, 79, 123 |
| S74 | Statement about inheritance | **B. Non-private attributes and methods are inherited** | 27, 101 |
| S75 | Only modifier allowed when declaring an interface | **D. public** | 40 |
| S76 | Basic features of object orientation | **A. Inheritance, encapsulation, abstraction, polymorphism** | 50 |
| S77 | Wrong statement about interfaces | **C. Interface variables are private by default** | 52 |
| S78 | Wrong statement about `final` | **C. A final variable can be modified after initialization** | 55 |
| S79 | Correct statement about interfaces and abstract classes | **B. An abstract class can have constructors; an interface cannot** | 60 |
| S80 | Relationship between overriding and overloading | **A. Overriding occurs between parent and child classes; overloading within one class** | 98, 105 |
| S81 | About interfaces | **A. Implementing an interface requires implementing all its methods** ⚠ (Java 8+ default methods need not be implemented) | 106 |
| S82 | Output of Parent/Child `printall()` | **A. parent child child** | 124 |
| S83 | Inheritance and implementation | **A. A class can implement multiple interfaces, and an interface can extend multiple interfaces** | 127 |
| S84 | Correct statement about class inheritance | **C. A subclass can inherit static methods from its superclass** ⚠ (B is also valid; ambiguous single-choice) | 133 |
| S85 | Wrong statement about overloading/overriding | **C. Both require the @Override annotation** | 134 |
| S86 | Wrong statement about `static` | **D. Each instance gets its own copy of a static variable** | 138 |
| S87 | Correct statement about polymorphism | **D. Parent and child objects can be used through the same reference type** ⚠ (A is also valid; ambiguous single-choice) | 139 |
| S88 | Correct statement about abstract classes | **A. An abstract class cannot be instantiated but can have constructors** | 140 |

### 1.6 Exception handling

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S89 | Superclass of all exception classes | **B. java.lang.Throwable** | 26 |
| S90 | Keyword/clause used to throw an exception | **throw** (Q39 chose B, Q129 chose A) | 39, 129 |
| S91 | Wrong statement about try-catch | **D. catch can only catch exception types thrown inside the try block** | 56 |
| S92 | Correct statement about try-catch-finally | **A. finally always executes** ⚠ (it is skipped by `System.exit()` or a JVM crash) | 59 |
| S93 | Which is not an exception-handling keyword | **B. break** | 80 |
| S94 | What an exception represents | **A. An unexpected situation during program execution** | 107 |
| S95 | How to handle a statement that may throw | **A. try/catch or throws** | 108 |

### 1.7 Collections, IO, and common classes

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S96 | Correct way to construct an ArrayList instance | **B. `List myList = new ArrayList()`** | 16 |
| S97 | Class used to read data from a file | **A. FileInputStream** | 28 |
| S98 | Contents after running `FileOutputStream("test.txt",true)` three times | **D. ABCDEABCDEABCDE** | 36 |
| S99 | List {5,3,1} after `add(6); add(0,4); remove(1);` | **B. [4,3,1,6]** (`remove(1)` removes index 1, i.e. 5) | 48 |
| S100 | Thread-safe collection class | **D. CopyOnWriteArrayList** | 51 |
| S101 | Correct statement about HashMap | **A. It allows null keys and null values** | 57 |
| S102 | Wrong statement about ArrayList | **A. ArrayList is thread-safe** | 61 |
| S103 | Difference between character and byte streams | **D. The number of bytes read/written per operation differs** | 109 |
| S104 | Which is not a byte stream | **D. InputStreamReader** | 110 |

### 1.8 Threads and concurrency

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| S105 | Correct statement about threads | **A. Extend Thread or implement Runnable** | 132 |
| S106 | Correct statement about threads and processes | **B. A thread is a unit of execution; a process is a unit of resource allocation** | 135 |

---

## 2. Multiple-choice questions (7)

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| M01 | Legal identifiers | **A, D** (`Hello_World`, `username123`) | 5 |
| M02 | Two major categories of data types | **A, D** (primitive types, reference types) | 6 |
| M03 | Correct ways to change class variable `a` to 100 | **A, B, C** (`TestA.a`, `testA1.a`, `testA2.a` all work) | 10 |
| M04 | Correct statements about constructors | **A, C** (must have the class name; cannot return a value) | 11 |
| M05 | **Wrong** statements about `final` | **A, C** | 42 |
| M06 | Differences between `abstract class` and `interface` | **A, B, D** | 43 |
| M07 | Two mechanisms of polymorphism | **A, B** (overriding, overloading) | 44 |

## 3. True/False questions (13)

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| T01 | The JVM provides cross-platform execution | **True** | 2 |
| T02 | Identifiers are case-insensitive | **False** | 7 |
| T03 | A private member cannot be accessed directly from outside its class | **True** | 12 |
| T04 | If no constructor is declared, the compiler creates a no-argument constructor | **True** | 13 |
| T05 | JRE includes the class library, JVM, and development tools | **False** (development tools belong to the JDK) | 65 |
| T06 | A package groups classes with related functionality | **True** | 66 |
| T07 | `java.util` contains utility and collection classes | **True** | 67 |
| T08 | Java, like C, is a procedure-oriented language | **False** | 68 |
| T09 | `0xC5` is a hexadecimal number | **True** | 70 |
| T10 | `continue` is used only in loops and exits the loop | **False** (`continue` ends the current iteration, not the loop) | 71 |
| T11 | `-5%3` equals 2 | **False** (it equals -2) | 72 |
| T12 | A constructor cannot be declared private | **False** (it can, e.g. in the singleton pattern) | 74 |
| T13 | A static member can be accessed through the class name or an object | **True** | 75 |

## 4. Fill-in-the-blank questions (11)

| ID | Question summary | Answer | Original Q |
|---|---|---|---|
| F01 | Value of temp after `long temp=(int)3.9; temp%=2;` | **1** | 62 |
| F02 | switch fall-through with initial `num = 2`: output | **5** | 125 |
| F03 | Value of `(-3)%2` | **-1** | 128 |
| F04 | Sum of squares of even array elements: fill `if(______)` | **`num % 2 == 0`** | 141, 142, 150 |
| F05 | Catch a non-integer input exception: `catch(______ e)` | **InputMismatchException** | 143, 151 |
| F06 | Sum of a de-duplicated List | **15** | 144, 152 |
| F07 | switch fall-through with `value=2`: output | **TwoThree** | 145, 153 |
| F08 | To print "Vehicle is driving.", the blank should be | **`super.drive()`** | 146, 154 |
| F09 | Constructor-call order output along an inheritance chain | **Grandparent (newline) ParentClass** | 147, 155 |
| F10 | Abstract class declaration: `public ____ void makeSound();` | **abstract** | 148, 156 |
| F11 | To print "Child: 102", fill the constructor chain | **`this("msg", 102);`** (or `this("msg", value+2)`) | 149, 157 |

---

## 5. Duplicate-question merge table

The following original numbers refer to the same question; the cleaned set keeps one entry for each group:

| Duplicate numbers | Merged as | Note |
|---|---|---|
| 15, 95, 111 | S50 | Appears three times, answer A each time |
| 18, 100 | S71 | Definition of an abstract method |
| 23, 79, 123 | S73 | Method overloading |
| 27, 101 | S74 | Inheriting non-private members |
| 33, 126 | S18 | parseInt / valueOf |
| 39, 129 | S90 | The `throw` keyword |
| 96, 114 | S29 | for / while statements (no correct answer) |
| 97, 117 | S63 | Member memory layout |
| 98, 105 | S80 | Overriding vs. overloading |
| 141, 142, 150 | F04 | Same fill-in item three times |
| 143, 151 | F05 | Duplicate fill-in |
| 144, 152 | F06 | Duplicate fill-in |
| 145, 153 | F07 | Duplicate fill-in |
| 146, 154 | F08 | Duplicate fill-in |
| 147, 155 | F09 | Duplicate fill-in |
| 148, 156 | F10 | Duplicate fill-in |
| 149, 157 | F11 | Duplicate fill-in |

> Count: 157 source records − 20 duplicate records = 137 distinct questions (106 + 7 + 13 + 11).

## 6. Errata and ambiguous items

The problems below originate in the **original paper** (misprints, missing options, or ambiguous single-choice design), not in the answer key. In an exam, answer according to the intended concept; for review, know why the published answer may not match the literal wording.

### 6.1 No correct answer or invalid options

- **Q77:** `int a=-2; a>>>3`. The unsigned right shift gives `0x1FFFFFFF` = 536870911, which is not among the options {0, 3, 8, -1}. If the intended operator was `a>>3` (signed shift), the result is **-1**, option D. The stem and options do not match; likely a transcription error.
- **Q82:** The question asks for an illegal identifier, but `$persons`, `twoNum`, `_myVar`, and `point` are **all legal** (`$` and `_` may start an identifier). There is no correct answer.
- **Q96 / Q114:** Option D says “the loop body cannot be empty”, which is false — Java allows an empty loop body (e.g. `for(int i=0;i<10;i++);`). Options A, B, and C are also wrong, so none of the four is correct.
- **Q130:** The question asks which constructor statement is wrong, but A (same name as the class), B (no return type), C (can be overloaded), and D (the compiler can generate a default constructor) are **all correct**. There is no valid “wrong” option.

### 6.2 Stem typos that do not change the answer

- **Q4:** The initializer `{{123,345,334},{1,2},{3,4}}` has inconsistent row lengths and conflicts with `int a[3][2]` (it would not compile). With a normal `int a[3][2]` initializer, `a[2][1]` is row 3, column 2, so the answer is **D. 4**.
- **Q25:** `y2` in `return (short)x/y2;` is likely a typo for `y*y` or `y*2`. Java's numeric promotion makes the result at least `double`, so the return type is **D. double**; the answer is unaffected.
- **Q92:** The original `import ch4.;` is a typo for `import ch4.*;`; answer A.

### 6.3 Ambiguous single-choice items (choose the textbook-intended option)

- **Q53:** The question asks for the wrong statement about `this`, but C (“this can only be used in non-static methods”) is actually **correct** — `this` cannot be used in a static context. The question is ambiguous without the full option set.
- **Q94:** `x=1,y=2,z=3; y+=z--/++x`. With `int` variables: after `++x`, x=2; `z--` yields 3 and leaves z=2; `3/2` is integer division = 1; y = 2+1 = **3**. The original options include both 3 and 3.5, which suggests the variables may be `double` (then 1.5, y=3.5). The declared types are missing from the summary.
- **Q133:** C (“a subclass can inherit static methods”) is correct; B (“a subclass cannot access private members of its superclass”) is also true, so the single-choice item is ambiguous. Exam convention selects **C**.
- **Q139:** A (“different objects implement the same method differently”) is the more standard definition of polymorphism; D (“parent and child objects can be used through the same reference type”) is also true. Exam convention selects **D**.

### 6.4 Nuances worth knowing; published answers retained

- **Q34:** A source file can contain only one public class, and its name must match the file name, so `public class MyClass{}` cannot be inserted; answer **D** is correct.
- **Q59:** A (“the finally block always executes”) is treated as correct in standard exams; strictly, it is skipped by `System.exit()` or a JVM crash. The exam answer is **A**.
- **Q106:** A (“implementing an interface requires implementing every method”) reflects pre-Java 8 rules; Java 8+ interfaces may contain `default`/`static` methods that implementers need not implement. In this question's context, the answer is **A**.
- **Q109:** Option D (“the number of bytes read/written per operation differs”) is loosely worded, but it is the closest of the four (character streams work in characters, byte streams in bytes). Answer **D**.

---

> **Study tip:** Work through the 106 single-choice items by topic first; learn the ⚠ items together with their errata. Multiple-choice and true/false items test concept discrimination. All 11 fill-in items are code-output or keyword blanks — run them in an IDE to verify.
