# Java 程序设计 · 期末上机复习手册

《Java 程序设计（第 3 版）》第 4–10 章　 /　 Java 8　 /　 逐节教学详解版

<a id="toc"></a>
## 阅读与练习

第一次读代码，先跟着[字符分类统计](#start)写完一个小程序。已会输入和循环，可以直接选章节。

**怎么用**　先看本节知识点。接着学习“语法与用法”，其中每条说明独立解释调用形式、参数或返回结果，练习小片段时按需放入已有类或 main 方法；片段中省略的字段和对象请结合完整示例声明。最后运行完整程序、完成自测。章末跟做题有动手顺序和答案链接。

| 章节 | 本章要解决的问题 | 快速定位 |
|---|---|---|
| [第 4 章　类和对象](#ch4) | 如何把题干中的名词和动作变成字段与方法？ | [构造器](#sec4_4_2)　[访问权限](#sec4_6) |
| [第 5 章　继承与高级特性](#ch5) | 如何替换一种计算规则，又不动调用代码？ | [排序](#sec5_5_4)　[内部类](#sec5_6)　[Lambda](#sec5_7) |
| [第 6 章　标准类库](#ch6) | 如何处理文本、去重、计数并排序？ | [字符串](#sec6_2)　[集合](#sec6_7)　[Stream](#sec6_8) |
| [第 7 章　异常处理](#ch7) | 一行输入有错，怎样继续处理后面的数据？ | [执行流程](#sec7_3_1)　[自定义异常](#sec7_4) |
| [第 8 章　输入输出](#ch8) | 如何选流、判断结束并保存结果？ | [键盘](#sec8_3_2)　[字节](#sec8_4_2)　[文本](#sec8_5_2) |
| [第 9 章　多线程](#ch9) | 怎样让任务按要求完成而不丢失更新？ | [线程池](#sec9_3_4)　[同步](#sec9_5) |
| [第 10 章　GUI](#ch10) | 点击之后怎样更新界面和表格？ | [布局](#sec10_3)　[事件](#sec10_4)　[表格](#sec10_5_3) |

## 如何运行逐节示例

解压配套源码，进入 Java-Review 下的逐节源码文件夹，再进入 ch05。找到与 5.6.1 同号的 S5_6_1.java。在该目录的 PowerShell 中依次执行下列命令。

```text
javac -encoding UTF-8 -d . S5_6_1.java
java S5_6_1
```

应看到 301-2。把房间号 301 改为 302，重新编译运行。若仍显示原值，检查是否保存了文件、编译是否成功、运行目录是否正确。4.5.1 的启动类带包名，按该节说明执行。

**输入约定**　入门题需要输入一行文字。逐节示例中，8.3 和 8.3.1 需要键入 A 并回车，其他示例自带数据。逐节示例输出里的斜线分隔各行。第 7–10 章示例中的 throws Exception 允许未就地处理的异常交给调用方，考试指定捕获时按要求另写 catch。第 10 章大部分短例用模拟操作检查组件，完整窗口题另附人工验收步骤。

**复习范围**　[逐项查看目录标记](#range)。169 个编号中保留 164 个，笔迹存疑项照常讲解。例题为自编练习，重点标记取自目录照片，实训安排仅供复习。

## 练习与查阅

[按题型选模板](#quick)　 ·　 [专题 A–E](#topics)　 ·　 [综合训练](#comprehensive)　 ·　 [模拟卷一与卷二](#mock)

[章末答案](#answers)　 ·　 [模拟题答案](#mockanswers)　 ·　 [运行与排错](#debug)　 ·　 [冲刺计划](#sprint)　 ·　 [源码索引](#sources)


<a id="quick"></a>
## 按题型选模板

| 遇到什么题 | 用哪个模板 | 去哪一节 |
|---|---|---|
| 学生、商品、矩形对象 | private 字段 + 构造器 + 方法 | [4.3–4.4](#sec4_3) |
| 多种对象统一计算 | interface + implements + 多态 | [5.3–5.5](#sec5_3) |
| 一次性实现或绑定外部实例 | 匿名类 / outer.new Inner() | [5.6](#sec5_6) |
| 把比较规则写成函数 | Lambda / 方法引用 | [5.7](#sec5_7) |
| 字符串查改、切分 | equals / trim / split | [6.2](#sec6_2) |
| 循环拼接/反转 | StringBuffer.append / reverse | [6.2.2](#sec6_2_2) |
| 列表去重、频数 | List / Set / Map.getOrDefault | [6.7](#sec6_7) |
| 排序 | TreeMap / Comparator | [6.7.8](#sec6_7_8) |
| 无效数据、校验 | try/catch / throw / throws | [7.3–7.4](#sec7_3) |
| 读键盘/文本文件 | Scanner / BufferedReader | [8.3–8.5](#sec8_3) |
| 复制图片或二进制 | InputStream / OutputStream | [8.4.2](#sec8_4_2) |
| 双线程共享计数 | Runnable + synchronized + join | [9](#sec9_5) |
| 按钮、表格、树 | JFrame + JPanel + listener | [10.2–10.5](#sec10_2) |
| 报错不知道怎么改 | 从第一条错误定位 | [附录 C](#debug) |

**练习顺序：** 先看例题要求，自己写 5 分钟 → 对照模板 → 编译 → 核对正常及边界输入 → 做跟做题 → 隔天独立默写。每次编译用新目录或清理旧 class，避免误运行旧版本。

<a id="start"></a>
# 先读懂一段 Java · 字符分类统计

给你一行文字 `Aa3 !`，要求依次输出大写字母、小写字母、数字、普通空格、其他字符的个数。先把它当成五个格子，起初全写 0。每读一个字符，只能给其中一个格子加 1。

## 第一步　从空文件写到能运行

新建 `StringCount.java`。先只写下面几行，运行看到 5 就可以继续。后面的完整程序会替换这段代码，别在同一文件里再写一个同名类。

```java
public class StringCount {
    public static void main(String[] args) {
        String s = "Aa3 !";
        System.out.println(s.length());
    }
}
```

**外面一层**　class 表示定义类，StringCount 是类名，可以自己换，文件名要一起换。public 表示公开。第一对大括号包住整个类，缩进向右一层表示内容写在里面。

**里面一层**　main 是运行入口。public 让启动器能访问，static 让它无需先创建对象就能调用，void 表示方法结束时不交回一个值。String[] args 用于接收启动时提供的一组字符串，args 是变量名。这道题的数据稍后用键盘输入。

**先声明再使用**　`String s = "Aa3 !";` 左边 String 说明存文字，s 是自己取的名字。等号把右边的内容放进 s。双引号划定文字的范围，分号表示这一条语句到这里结束。

**从里面往外算**　`System.out.println(s.length());` 内层先执行 s.length() 得到整数 5，外层相当于 System.out.println(5)。System.out 是标准输出，println 打印后换行。两个右圆括号分别关掉两次调用。

## 第二步　换成键盘输入

把 `import java.util.Scanner;` 写在文件开头、类定义之前，让后面可以用 Scanner 这个短名字。在 main 里把给 s 固定赋值的那行替换为下面两行。

```java
Scanner in = new Scanner(System.in);
String s = in.nextLine();
```

**第一行**　Scanner 是读取工具的类型。左边的 in 是变量，改成 sc 也行。右边的 new 创建工具，括号里的 System.in 指标准输入。这里两个 in 恰好同名，System.in 里的 in 由 Java 定义，不能跟着改成 sc。

**第二行**　点号表示让前面的对象执行某个方法。nextLine() 读到本行结束，行内空格也保留。若用 next()，遇到空格就停，会漏掉后面的内容。这道题也不能先 trim()，否则两端空格会丢失。

## 第三步　把一行拆成一个个字符

```java
int n = s.length();
for (int i = 0; i < n; i++) {
    char ch = s.charAt(i);
    System.out.println(ch);
}
```

**看循环头**　int n 声明一个整数。for 的圆括号里有两个分号，把循环分成三段。int i = 0 只执行一次，i < n 在每轮开始前判断，i++ 在每轮结束后把 i 加 1。右圆括号后直接接大括号，别先写分号。

**重点读这一行**　`char ch = s.charAt(i);` 先看右边。s 是整行文字，charAt 是“取某一位字符”，i 是要取的位置。左边 char 说明只存一个字符，ch 是你起的名字。若 i 为 1，这行就相当于 `char ch = 'a';`。

| i | s.charAt(i) | 加 1 的计数器 | 大写、小写、数字、空格、其他 |
|---|---|---|---|
| 0 | 'A' | upper | 1 0 0 0 0 |
| 1 | 'a' | lower | 1 1 0 0 0 |
| 2 | '3' | digit | 1 1 1 0 0 |
| 3 | 普通空格 | space | 1 1 1 1 0 |
| 4 | '!' | other | 1 1 1 1 1 |

**停在哪里**　最后一轮 i 从 4 加到 5，5 < 5 为假，循环停止。把 < 写成 <= 会多取一个下标 5，造成越界。这里按 Java 的 char 计数，扩展表情等可能占两个 char。

**如果题目要求使用数组**　可以先写 `char[] c = new char[n];`，方括号说明 c 是字符数组，new char[n] 建 n 个位置。循环内写 `c[i] = s.charAt(i);` 就是把取出的字符放进第 i 格。也可直接用 `char[] c = s.toCharArray();`，随后用 c[i] 取值。字符串求长度写 s.length()，数组查长度写 c.length。

## 第四步　判断它属于哪一类

```java
if (ch >= 'A' && ch <= 'Z') {
    upper++;
} else if (ch == ' ') {
    space++;
} else {
    other++;
}
```

**先只分三类**　假设 upper、space、other 已经是初值为 0 的整数。这里先把大写、普通空格和其他分清。下方完整程序再加上小写和数字两种判断。

**两个条件**　>= 读作大于或等于，<= 读作小于或等于。&& 要左右同时成立。'B' 在 'A' 到 'Z' 之间，所以 upper++ 把大写计数加 1。Java 不能把这个判断连写成 `'A' <= ch <= 'Z'`。

**三个容易混的符号**　`ch == ' '` 用两个等号判断是否相等。单个等号是赋值。普通空格写成单引号中间一个空格，`'3'` 是字符，`"3"` 是字符串，`3` 是整数。数字字符范围要写 '0' 到 '9'。

**为什么只加一次**　if 命中就跳过后面整串 else if 和 else。若把各类写成几个并列的 if，最后的 else 只配最近的那个未配对的 if。输入 A 时可能先加大写，再因它不是空格又加其他，结果一个字符算了两次。

## 第五步　合起来运行，再自己改一处

计数器放在循环之前声明，才能跨轮保存。int 只需在同一条声明开头写一次，逗号分隔各变量。输出放在循环之后，保证整行只打印一次统计结果。

```java
import java.util.Scanner;

public class StringCount {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String s = in.nextLine();
        int n = s.length();
        int upper = 0, lower = 0, digit = 0, space = 0, other = 0;
        for (int i = 0; i < n; i++) {
            char ch = s.charAt(i);
            if (ch >= 'A' && ch <= 'Z') {
                upper++;
            } else if (ch >= 'a' && ch <= 'z') {
                lower++;
            } else if (ch >= '0' && ch <= '9') {
                digit++;
            } else if (ch == ' ') {
                space++;
            } else {
                other++;
            }
        }
        System.out.println(upper + " " + lower + " " + digit
                + " " + space + " " + other);
    }
}
```

进入配套源码的 Java-Review/start 文件夹，在该目录运行以下两条命令。第二条命令启动后输入一行文字，按回车。

```text
javac -encoding UTF-8 StringCount.java
java StringCount
```

**输入**　`Aa3 !`（3 和 ! 之间有一个空格）

**输出**　`1 1 1 1 1`

**读输出语句**　upper 后面的 `+ " "` 使结果变成带空格的文字，后续加号继续拼接。若直接写 upper + lower，两个整数先相加，就看不到两个独立的数量了。

**自己试**　输入 `AZa09  ?`，9 后面有两个普通空格。先用纸写五个数字，再运行一次程序，直接按回车测试空行。

**核对**　第一组得到 2 1 2 2 1，五项相加等于长度 8。空行时 n 为 0，循环一次也不执行，五项都是 0。若总数过大，先查 else 配对。若只剩最后一项，先查计数器是否写进循环里。

**接着学**　[类和对象](#sec4_1)　[字符串常用方法](#sec6_2_1)　[键盘输入](#sec8_3_2)

<a id="ch4"></a>
# 第 4 章 类和对象设计

从空文件定义类、构造对象，封装成绩并用方法计算状态；分清实例成员和静态成员；会编译带包的代码。

<a id="sec4_1"></a>
## 4.1 面向对象基础

**本节知识点**

**1.**　对象用字段保存状态，用方法表示可以执行的操作。

**2.**　private 把余额的修改限制在类的实现内部，调用者通过方法存款。

**3.**　void 方法执行动作，int 方法用 return 交回一个整数。

**语法与用法**

把一个银行账户看作对象时，需要分别描述它目前拥有什么数据，以及允许别人对它做哪些操作。类把这两部分放在一起，这就是面向对象设计的基本思路。

- `private int balance = 0;`　字段，保存当前账户的余额。每个账户对象都有自己的余额。

- `void save(int n)`　方法头，n 是存入金额。void 表示执行操作后不交回数据。

- `int getBalance()`　获取余额的方法，方法体必须返回 int，例如 return balance;。

- `account.save(100);`　在 account 这个账户上调用存款方法，100 是传进去的实参。

**示例**　S4_1.java

```java
public class S4_1 {
    static class Account {
        // 每个账户各有一份余额，初值为 0。
        private int balance;

        void save(int n) {
            if (n > 0) {
                // 只在金额为正时更新，等价于 balance = balance + n。
                balance += n;
            }
        }

        int get() {
            return balance;
        }
    }

    public static void main(String[] args) {
        Account a = new Account();
        a.save(8);
        a.save(-3);
        System.out.println(a.get());
    }
}
```

**输出**　`8`

第二次调用没有通过条件。试着删掉判断，余额会降到 5。

**自己试**　若初始余额为 0，先存 8 再存 2，第二次进方法时 n 和 balance 分别是多少？

**核对**　n 是 2，进入时 balance 是 8，执行后余额变成 10。

<a id="sec4_2"></a>
## 4.2 类和对象初探

**本节知识点**

**1.**　类描述同类对象的共同结构，变量里保存指向对象的引用。

**2.**　每次 new 都创建独立实例，给引用赋值只复制引用。

**3.**　点号左边选对象，右边选这个对象的字段或方法。

**语法与用法**

类像一张制作卡片的图纸，对象是按照图纸做出来的具体卡片。同一个类可以创建许多对象。

- `Card a;`　声明一个可以引用 Card 对象的变量，尚未创建对象。

- `Card a = new Card();`　new 调用 Card 的构造器创建对象，将引用赋给 a。

- `Card b = a;`　a 与 b 指向同一张卡。若 a.points = 10，读取 b.points 也是 10。

- `Card c = new Card();`　c 指向另一张卡，修改 a 时不会改变 c 的积分。

**示例**　S4_2.java

```java
public class S4_2 {
    public static void main(String[] args) {
        class Card {
            int points;
        }
        // 第一张卡交给 a。
        Card a = new Card();
        Card b = new Card();
        // 只改第一张卡，第二张卡的积分仍是 0。
        a.points = 9;
        System.out.println(a.points + " " + b.points);
    }
}
```

**输出**　`9 0`

改成 Card b = a 后两个变量指向同一张卡，两处读数都会是 9。

**自己试**　怎样再建一张独立的卡 c？

**核对**　Card c = new Card(); 写成 Card c = a; 会与 a 共用一张卡。

<a id="sec4_3"></a>
## 4.3 定义类

**本节知识点**

**1.**　类体由花括号划定，字段和方法都写在类体内。

**2.**　实例方法可以直接使用当前对象的字段，普通运算语句写在方法体中。

**3.**　公开顶层类与源文件同名，程序从 main 开始执行。

**语法与用法**

定义类时先确定对象的属性，再确定它需要完成的操作。类体中可以声明字段、构造器和方法，具体执行语句一般放在方法体内。

- `class Student { ... }`　Student 是类名，花括号中的内容属于这个类。类名通常采用大驼峰命名。

- `private String name;`　存储学生姓名的字段。可在同一类中被各个实例方法使用。

- `public String getName() { return name; }`　定义一个公开的取姓名方法，返回值类型是 String。

- `public static void main(String[] args)`　程序的入口方法。若外层类声明为 public class Main，文件应命名为 Main.java。

**示例**　S4_3.java

```java
public class S4_3 {
    static class Box {
        // 边长属于 Box 对象，创建时先赋为 3。
        int side = 3;

        int area() {
            // 方法的结果是 int，调用处得到 3 × 3。
            return side * side;
        }
    }

    public static void main(String[] args) {
        Box box = new Box();
        System.out.println(box.area());
    }
}
```

**输出**　`9`

先找 main，再跟进 area。这里的 Box 是辅助类型，也可以提到文件顶层并去掉 static。

**自己试**　边长是 5，如何把面积存起来？

**核对**　先写 box.side = 5; 再写 int ans = box.area(); 此时 ans 为 25。

<a id="sec4_3_1"></a>
### 4.3.1 定义成员变量

**本节知识点**

**1.**　字段声明由类型、名字和可选的初始值组成。

**2.**　未显式赋值的实例字段由系统初始化，数值为零、布尔为假、引用为 null。

**3.**　方法中的局部变量要先明确赋值才能读取。

**语法与用法**

成员变量是写在类体内的变量，用来保存对象的状态。局部变量写在方法或语句块内，只在相应作用域中使用。

- `int age;`　实例字段。没有显式赋值时初值为 0；boolean 字段默认 false，引用字段默认 null。

- `String name = "Li";`　声明字段并初始化，创建每个对象时都执行实例字段的初始化。

- `int total = 0;`　如果写在 main 内就是局部变量，应先赋值再读取。

- `this.age = age;`　左边指当前对象的字段，右边指名为 age 的形参或局部变量。

**示例**　S4_3_1.java

```java
public class S4_3_1 {
    public static void main(String[] args) {
        class Record {
            int id;
            boolean ok;
            // null 表示还没指向任何字符串。
            String name;
        }
        // 创建实例后，三个字段都有各自的默认值。
        Record r = new Record();
        System.out.println(r.id + " " + r.ok + " " + r.name);
    }
}
```

**输出**　`0 false null`

把 id 的声明移到 main 里并直接读取，编译器会提示变量可能未初始化。

**自己试**　怎样让每个新对象的 name 初始为 Li？

**核对**　把 String name; 改成 String name = "Li";，字符串要用双引号。

<a id="sec4_3_2"></a>
### 4.3.2 定义成员方法

**本节知识点**

**1.**　方法头说明结果类型、方法名和形参列表，方法体写实际操作。

**2.**　调用时按位置把实参的值传给形参，空括号表示不传参。

**3.**　带返回值的方法可放在表达式中，void 方法不能用来给变量赋值。

**语法与用法**

方法将一个可以重复执行的任务组织成一段代码。调用方法时传入需要的数据，执行完成后可以得到返回值。

- `public int add(int a, int b)`　public 是访问权限，int 是返回类型，add 是名字，a、b 是两个 int 形参。

- `return a + b;`　结束方法，将表达式计算结果交给调用者。

- `int result = obj.add(3, 5);`　调用时 a 得到 3、b 得到 5，若方法返回两数之和，result 得到 8。

- `public void show()`　无参数且无返回值。调用 obj.show(); 后继续执行下一条语句。

**示例**　S4_3_2.java

```java
public class S4_3_2 {
    public static void main(String[] args) {
        class Counter {
            int n;

            void add(int step) {
                // 调用 add(3) 时，step 收到 3，字段 n 变成 3。
                n += step;
            }

            int twice() {
                // 把两倍的结果交回调用处，n 本身不变。
                return n * 2;
            }
        }
        Counter c = new Counter();
        c.add(3);
        System.out.println(c.twice());
    }
}
```

**输出**　`6`

add 改变 n，twice 只计算结果。再调用一次 twice 仍是 6。

**自己试**　能写 int x = c.add(3); 吗？

**核对**　不能。add 的返回类型是 void。要先单独调用它，再调用有返回值的 twice。

<a id="sec4_3_3"></a>
### 4.3.3 方法重载

**本节知识点**

**1.**　重载允许同名方法接收不同的参数列表。

**2.**　参数个数、类型或类型排列要有区别，只改参数名或返回类型不够。

**3.**　编译器根据调用处提供的参数选择匹配版本。

**语法与用法**

当多个方法完成类似的任务，但接收数据的方式不同，可以使用同一个方法名称，让编译器根据调用时的参数选择。

- `int sum(int a, int b)`　两个 int 参数，例如 sum(2, 3) 匹配此版本。

- `double sum(double a, double b)`　两个 double 参数，例如 sum(2.5, 3.5) 匹配此版本。

- `int sum(int a, int b, int c)`　三个 int 是另一个有效重载。

- `double sum(int a, int b)`　若与第一条同时声明则编译失败，只有返回值类型不同无法区分调用。

**示例**　S4_3_3.java

```java
public class S4_3_3 {
    static int sum(int a, int b) {
        // 两个参数时用这一版。
        return a + b;
    }

    static int sum(int a, int b, int c) {
        // 先把前两个数交给上面的方法，再加第三个数。
        return sum(a, b) + c;
    }

    public static void main(String[] args) {
        System.out.println(sum(1, 2) + " " + sum(1, 2, 4));
    }
}
```

**输出**　`3 7`

第二次调用先进入三参数版本，再用两个参数调用前一个版本，不会无限递归。

**自己试**　sum(int a) 与 sum(double a) 能共存吗？

**核对**　可以，参数类型不同。若只把前者的返回类型改成 double，参数仍是 int，就不能靠返回类型重载。

<a id="sec4_4"></a>
## 4.4 对象

**本节知识点**

**1.**　声明引用、创建对象和调用方法是三个不同动作。

**2.**　null 可以赋给引用类型，在它上面调用实例方法会发生空指针异常。

**3.**　返回当前对象的方法允许连续点号调用。

**语法与用法**

使用对象的过程通常是声明引用变量、用 new 创建实例、再调用实例方法。引用也可以暂时不指向对象。

- `Lamp lamp = new Lamp();`　创建并保存具体 Lamp 对象。

- `lamp.turnOn();`　若 Lamp 定义了 turnOn 方法，这条语句会改变 lamp 对应对象的状态。

- `Lamp other = null;`　other 尚未引用对象，调用 other.turnOn() 会抛出 NullPointerException。

- `if (other != null) { other.turnOn(); }`　先检查对象是否存在，再调用方法。

**示例**　S4_4.java

```java
public class S4_4 {
    public static void main(String[] args) {
        StringBuilder text = null;
        // 双等号检查有无对象，单等号用于赋值。
        if (text == null) {
            text = new StringBuilder();
        }
        // 先追加字母，再把整数 8 追加到同一份内容末尾。
        text.append("J").append(8);
        System.out.println(text);
    }
}
```

**输出**　`J8`

去掉创建语句，第一次调用 append 就会抛出 NullPointerException。

**自己试**　空字符串 "" 和 null 能做一样的事吗？

**核对**　不能。空字符串有对象，能调用 length() 得到 0。null 上调用实例方法会报错。

<a id="sec4_4_1"></a>
### 4.4.1 实例化对象

**本节知识点**

**1.**　new 分配对象并调用匹配的构造器。

**2.**　两个变量可以指向同一个实例，修改对象时共享变化。

**3.**　引用之间的 == 比较对象身份，内容比较要看类怎样定义 equals。

**语法与用法**

实例化是把类定义变成一个真实对象的过程。new 一次就创建一个独立实例，引用变量的赋值不会复制整个对象。

- `Student s1 = new Student();`　创建第一个学生对象。

- `Student s2 = new Student();`　创建第二个学生对象，s1 == s2 为 false。

- `Student s3 = s1;`　复制引用，s1 == s3 为 true。

- `s1.equals(s2)`　比较方式取决于 Student 对 equals 的实现，未重写 Object.equals 时同样比较身份。

**示例**　S4_4_1.java

```java
public class S4_4_1 {
    public static void main(String[] args) {
        class Pen {
        }
        Pen a = new Pen();
        // 复制 a 的引用，没有再造一支笔。
        Pen b = a;
        // 又调用一次 new，所以 c 与 a 指向不同对象。
        Pen c = new Pen();
        System.out.println((a == b) + " " + (a == c));
    }
}
```

**输出**　`true false`

三条引用只对应两支笔。数对象时要数实际执行的 new。

**自己试**　执行 b = c; 后 a == b 是什么？

**核对**　false。改的是 b 保存的引用，a 仍指向第一支笔。

<a id="sec4_4_2"></a>
### 4.4.2 初始化对象

**本节知识点**

**1.**　构造器与类同名，不写返回类型，写上 void 就成了普通方法。

**2.**　只要类中声明了构造器，编译器就不会再补默认无参构造器。

**3.**　Java 8 中 this(...) 在构造器首句调用本类另一个构造器，this.字段选中当前实例。

**语法与用法**

构造器负责对象出生时的初始化。带参数的构造器能强制调用者提供必要数据，并将它们保存到字段。

- `Student(String name) { this.name = name; }`　构造器名称与类名一致，不声明返回类型。this.name 是成员字段。

- `Student() { this("Unknown"); }`　无参构造器将默认姓名交给带参构造器，Java 8 中 this(...) 必须放在首句。

- `new Student("Wang")`　创建一个姓名为 Wang 的学生对象。

- `new Student()`　仅当存在可访问的无参构造器时才能使用；声明带参构造器后不会自动补充无参版本。

**示例**　S4_4_2.java

```java
public class S4_4_2 {
    public static void main(String[] args) {
        class Bag {
            int n;

            Bag() {
                // 无参创建时转去调用 Bag(int n)，默认值取 2。
                this(2);
            }

            Bag(int n) {
                // 左边是对象字段，右边是形参。传入 7 就存下 7。
                this.n = n;
            }
        }
        System.out.println(new Bag().n + " " + new Bag(7).n);
    }
}
```

**输出**　`2 7`

如果只保留有参构造器，编译器不会额外补无参版本。写成 void Bag() 会变成普通方法。

**自己试**　写成 n = n; 会怎样？

**核对**　左右两边都指参数，字段没被赋值，仍是 0。必须用 this.n 指明字段。

<a id="sec4_4_3"></a>
### 4.4.3 使用对象

**本节知识点**

**1.**　Java 按值传参，传入对象时复制的是引用值。

**2.**　形参与实参可指向同一个可变对象，方法内对对象的修改能被外部观察到。

**3.**　给形参重新赋值只改变方法内这个变量的指向。

**语法与用法**

调用方法时，Java 总是把实参的值复制给形参。对象变量保存引用，所以传入对象后，方法可以通过自己的引用修改同一个对象。

- `void change(Student s) { s.name = "Li"; }`　假设 name 可访问，外部对象的姓名会被修改。

- `void reset(Student s) { s = new Student(); }`　只改变方法内 s 的指向，调用者的引用仍指向原学生。

- `void change(int n) { n = 99; }`　传入 int 时复制数值，外部变量不会改变。

**示例**　S4_4_3.java

```java
public class S4_4_3 {
    static void edit(StringBuilder b) {
        // 此刻 b 和 s 指向同一个对象，内容变成 AB。
        b.append("B");
        // 只有 b 改指向新对象，返回后 s 仍保存原来的引用。
        b = new StringBuilder("C");
    }

    public static void main(String[] args) {
        StringBuilder s = new StringBuilder("A");
        edit(s);
        System.out.println(s);
    }
}
```

**输出**　`AB`

第一行改变原对象，第二行只让形参 b 转向一个新对象。

**自己试**　如何把修改后的对象作为结果交回？

**核对**　将返回类型改成 StringBuilder，末尾写 return b;，调用处写 s = edit(s);。

<a id="sec4_4_4"></a>
### 4.4.4 使用静态变量和方法

**本节知识点**

**1.**　static 字段由同一类的实例共享，实例字段各自独立。

**2.**　静态方法可以用类名调用，访问实例数据需要先确定对象。

**3.**　前置自增先加一再取值，字段初始化表达式在创建实例时运行。

**语法与用法**

如果要统计所有学生对象的总数，应让这些对象共用一份计数器。static 修饰的字段属于类，普通字段属于实例。

- `static int count = 0;`　同一个类只共享一份 count。

- `Student() { count++; }`　每创建一个学生，所有实例共享的计数器增加 1。

- `Student.count`　得到当前已创建数量，无须先创建 Student 对象。

- `static int getCount() { return count; }`　静态方法通常用类名调用；其中不能直接访问某个学生独有的 name 字段。

**示例**　S4_4_4.java

```java
public class S4_4_4 {
    static class Ticket {
        // 总数只保留一份，所有票共用。
        static int total;
        // 每创建一张票就增加总数，并把新值保存为这张票的编号。
        int id = ++total;

        static int count() {
            return total;
        }
    }

    public static void main(String[] args) {
        Ticket a = new Ticket();
        Ticket b = new Ticket();
        System.out.println(a.id + " " + b.id + " " + Ticket.count());
    }
}
```

**输出**　`1 2 2`

把 ++total 改成 total++，编号就从 0 开始，最终总数依旧是 2。

**自己试**　再创建一张 Ticket，第一张票的 id 会变吗？

**核对**　不会。新票的 id 为 3，total 变成 3，第一张票的 id 仍是 1。

<a id="sec4_4_7"></a>
### 4.4.7 实用案例 · 及格判断 【标记存疑，保留】

**本节知识点**

**1.**　构造器把外部输入存进字段，实例方法再读取它。

**2.**　关系运算产生 boolean 值，可以直接 return。

**3.**　比较符号决定边界是否包含在内，临界值和前一位都应测试。

**语法与用法**

先把及格线转成一个明确的判断条件，再通过对象方法对成绩进行判定。注意 60 分本身也属于及格。

- `Student(int score) { this.score = score; }`　把传入的成绩保存在该对象的字段。

- `boolean passed() { return score >= 60; }`　条件表达式结果直接作为布尔值返回。

- `if (s.passed())`　当返回 true 时执行 if 分支。例如 59 为假，60 为真。

**示例**　S4_4_7.java

```java
public class S4_4_7 {
    public static void main(String[] args) {
        class Score {
            int n;

            Score(int n) {
                this.n = n;
            }

            boolean pass() {
                // 60 也合格，所以等号不能少。
                return n >= 60;
            }
        }
        // 先用 59 检查不及格，再用 60 检查恰好及格。
        for (int n : new int[] {59, 60}) {
            System.out.println(new Score(n).pass());
        }
    }
}
```

**输出**　`false / true`

若用大于号，恰好 60 的人就会被误判。下方完整题再加入姓名和合法范围检查。

**自己试**　若合法且及格必须同时满足不超过 100，怎么改？

**核对**　return n >= 60 && n <= 100; 两边的比较都成立才返回 true。

**完整实操　StudentDemo [CH04-01]**

**题目：** 输入姓名（无空格）和整数成绩，范围 0–100，输出姓名、成绩、是否及格及成功创建人数；非法成绩输出 INVALID。

样例 1：输入
```text
Li 80
```
预期输出
```text
Li 80 PASS
count=1
```

样例 2：输入
```text
Li 101
```
预期输出
```text
INVALID
```

样例 3：输入
```text
Li 0
```
预期输出
```text
Li 0 FAIL
count=1
```

**拆解：** 先让 Student 保存姓名和成绩；构造器统一校验；用 isPass() 返回布尔值；main 负责输入输出。

- 文件：[ch04/StudentDemo.java](ch04/StudentDemo.java)；工作目录：`ch04`；入口：`StudentDemo`。
- 编译：`javac -encoding UTF-8 -d . StudentDemo.java`；运行：`java StudentDemo`。

```java
import java.util.Scanner;

class Student {
    private final String name;
    private int score;
    private static int count;

    Student(String name, int score) {
        if (score < 0 || score > 100) {
            throw new IllegalArgumentException();
        }

        // 保存姓名，另一个字段单独保存成绩。
        this.name = name;
        this.score = score;
        count++;
    }

    // 把合格标准写在学生类里，调用者只需要读取结果。
    boolean isPass() {
        return score >= 60;
    }

    String summary() {
        return name + " " + score + " " + (isPass() ? "PASS" : "FAIL");
    }

    static int getCount() {
        return count;
    }
}
public class StudentDemo {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        if (!in.hasNext()) {
            System.out.println("INVALID");
            return;
        }
        String name = in.next();
        if (!in.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int score = in.nextInt();
        if (score < 0 || score > 100) {
            System.out.println("INVALID");
            return;
        }
        Student s = new Student(name, score);
        System.out.println(s.summary());
        System.out.println("count=" + Student.getCount());
    }
}
```

**关键代码为什么这样写：** private 防止外部直接破坏分数，this.score 指向字段；静态 count 在所有实例之间共享，验证通过后才自增。

**常见错误及修正：** 把构造器写成 void Student 会变成普通方法；用 Student.count 访问 private 字段会报错，通过 getCount()；忘记 new 会导致引用未初始化。

<a id="sec4_5"></a>
## 4.5 包

**本节知识点**

**1.**　包把相关类放进同一命名空间，允许不同包使用同名类。

**2.**　完整类名由包名、点号和类名组成。

**3.**　同名类同时出现时用完整类名区分，构造器接收的参数也要匹配。

**语法与用法**

包用于组织 Java 类，同时避免类名重复。例如学校的 Student 与比赛的 Student 可以分别放在不同包下。

- `package school;`　声明当前文件的类型属于 school 包，通常对应 school 文件夹。

- `school.Student`　类的全限定名，如果另一个包也有 Student，可以用全限定名区分。

- `new school.Student()`　从其他包中创建公开可访问的 school.Student，构造器也须可访问。

**示例**　S4_5.java

```java
public class S4_5 {
    public static void main(String[] args) {
        // 0L 是 long 类型的毫秒数。
        java.util.Date d = new java.util.Date(0L);
        // 先取出同一时刻的毫秒值，再创建另一个包的日期对象。
        java.sql.Date sql = new java.sql.Date(d.getTime());
        System.out.println(sql.getTime());
    }
}
```

**输出**　`0`

两个类都叫 Date。若同时用星号导入两个包并只写 Date，编译器无法确定指哪一个。

**自己试**　如果已经 import java.util.Date，怎么写短一点？

**核对**　Date d = new Date(0L);。另一种同名类仍写 java.sql.Date。

<a id="sec4_5_1"></a>
### 4.5.1 包的定义

**本节知识点**

**1.**　package 声明位于 import 和类型声明之前，包名通常使用小写。

**2.**　编译时用 -d 指定输出根目录，生成的类文件按包分层。

**3.**　启动时从包的上层目录运行，入口要包含包名。

**语法与用法**

使用包时，源文件中的 package、编译输出目录和运行时的完整类名要对应。

- `package school;`　必须放在 import 和类型声明之前。

- `javac -encoding UTF-8 -d . school/PackageExample.java`　在包的上层目录执行，将类文件输出到对应包目录。

- `java school.PackageExample`　运行有 package school 的主类，要带上包名，不加 .class。

**示例**　S4_5_1.java

```java
// 这一行决定类的完整名称。
package school;

// 启动时把包名放在这个类名前面。
public class S4_5_1 {
    public static void main(String[] args) {
        System.out.println("school");
    }
}
```

**输出**　`school`

编译后检查 school 目录中的 class 文件。从它的上一级启动，类名带包名。

**自己试**　如果改成 package exam.a;，运行命令如何写？

**核对**　在输出根目录执行 java exam.a.S4_5_1。包名用点连接，结尾不写 .class。

<a id="sec4_5_2"></a>
### 4.5.2 包的引入

**本节知识点**

**1.**　import 允许在当前文件用短类名，写在包声明之后、类声明之前。

**2.**　java.lang 与同包的可见类型可直接使用，星号导入不包含子包。

**3.**　导入只解决名字查找，使用集合前还要创建实例。

**语法与用法**

import 让代码中可以直接写类的简短名称。它并不会创建对象，也不会引入该包下所有子包。

- `import java.util.Scanner;`　之后可以写 Scanner，而不必重复写 java.util.Scanner。

- `import java.util.*;`　让 java.util 下可见的类型可用短名，不能因此省略 java.util.concurrent.ThreadPoolExecutor 的导入。

- `Scanner in = new Scanner(System.in);`　导入完成后仍需 new 创建实际的输入对象。

- `String s = "java";`　String 属于 java.lang，自动导入。

**示例**　S4_5_2.java

```java
// 下文可以直接写 ArrayList。
import java.util.ArrayList;

public class S4_5_2 {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        // 先添加一个名字，随后才能从下标 0 读取。
        names.add("Lin");
        System.out.println(names.get(0));
    }
}
```

**输出**　`Lin`

去掉 import 后可将两处 ArrayList 都写成 java.util.ArrayList。导入类不会创建对象。

**自己试**　读取控制台需要怎样引入 Scanner？

**核对**　在类定义之前写 import java.util.Scanner;。同一个包中的类也可以分别导入。

**完整实操　PackageExample [CH04-02]**

练习包：从 ch04 目录编译、运行下方带 package 的类。

- 文件：[ch04/school/PackageExample.java](ch04/school/PackageExample.java)；工作目录：`ch04`；入口：`school.PackageExample`。
- 编译：`javac -encoding UTF-8 -d . school\PackageExample.java`；运行：`java school.PackageExample`。

```java
// 包声明决定启动时要使用的完整类名。
package school;

public class PackageExample {
    public static void main(String[] args) {
        System.out.println("package OK");
    }
}
```

样例 1：输入
```text
（空行）
```
预期输出
```text
package OK
```

<a id="sec4_6"></a>
## 4.6 类及成员修饰符

**本节知识点**

**1.**　public 对外公开，private 限定在声明它的顶层类及其嵌套范围内。

**2.**　省略访问修饰符时同包可见，protected 还允许符合条件的跨包子类访问。

**3.**　final 类不能被继承，final 方法不能被重写，final 引用只能赋值一次。

**语法与用法**

访问修饰符控制代码能从哪里使用类及其成员。设计对象时，通常将内部数据声明为 private，并提供 public 方法完成必要操作。

- `public int getAge()`　只要所属类型可访问，其他包也可调用该公开方法。

- `protected int score;`　同包可访问，跨包子类可按继承规则访问；跨包子类不能随意通过父类对象访问。

- `int count;`　没有访问修饰符，属于包级访问，同包代码可以访问。

- `private String name;`　限制在声明它的顶层类及相关嵌套范围内访问。

- `final class A / final void f()`　分别禁止继承类和重写方法。final int x = 1; 禁止再次给 x 赋值。

**示例**　S4_6.java

```java
public class S4_6 {
    static final class Note {
        // 字段不能改指向另一个缓冲区。
        private final StringBuilder s = new StringBuilder();

        public void add(String v) {
            // 仍然可以修改原有缓冲区的内容。
            s.append(v);
        }

        public String read() {
            return s.toString();
        }
    }

    public static void main(String[] args) {
        Note n = new Note();
        n.add("OK");
        System.out.println(n.read());
    }
}
```

**输出**　`OK`

final 固定的是引用，仍能修改对象内部内容。顶层普通类的访问权限只能选 public 或包访问。

**自己试**　把字段改为全类共用的常量上限 100，怎样声明？

**核对**　private static final int LIMIT = 100;。大写是常量的命名习惯。

| 修饰符 | 同类 | 同包 | 外包子类 | 其他 |
|---|---|---|---|---|
| private | 是 | 否 | 否 | 否 |
| 缺省 | 是 | 是 | 否 | 否 |
| protected | 是 | 是 | 有限制 | 否 |
| public | 是 | 是 | 是 | 是 |

<a id="sec4_7"></a>
## 4.7 类和对象实训任务

**本节知识点**

**1.**　从题干区分长久保存的对象属性和每次调用才提供的参数。

**2.**　构造器负责建立初值，计算方法通过 return 给出结果。

**3.**　金额统一单位后再运算，乘法要留意整数范围。

**语法与用法**

做对象题时，先从题目找出对象名词和每个对象需要长期保存的属性，再从动作整理出方法。不要把全部运算都堆在 main 中。

- `private int price;`　对象字段，例如商品单价。

- `Product(int price)`　构造器接收初值并保存。

- `int total(int quantity) { return price * quantity; }`　数量是本次计算的参数，结果为总价。若单价 20、数量 3，返回 60。

- `Product p = new Product(20);`　main 只负责准备对象、读入数据和调用计算方法。

**示例**　S4_7.java

```java
public class S4_7 {
    public static void main(String[] args) {
        class Item {
            private int price;

            Item(int price) {
                // 把单价按分保存，当作这件商品的属性。
                this.price = price;
            }

            int cost(int qty) {
                // 数量仅本次购买有效，150 分乘 3 得 450 分。
                return price * qty;
            }
        }
        Item pen = new Item(150);
        System.out.println(pen.cost(3));
    }
}
```

**输出**　`450`

自己加一个无参 cost()，委托给 cost(1)。再测数量 0，应返回 0。

**自己试**　如何算两支笔加五支笔的金额？

**核对**　int sum = pen.cost(2) + pen.cost(5); 两次调用复用同一个对象。

## 易混概念对照

| 概念 | 关键区别 |
|---|---|
| 构造器 / 普通方法 | 构造器无返回类型；普通方法有返回类型或 void |
| 实例 / static | 用对象调用实例方法；类名调用静态方法 |
| 字段 / 局部变量 | 字段有默认值；局部变量读前须赋值 |

## 跟做和独立练习（自编，先不看附录）

### 4-A 跟做题：StudentGrade [CH04-03]
改为输出等级：90–100 A，60–89 B，0–59 C；越界输出 INVALID。输入一个整数。

**动手顺序**　先读入一个整数，排除 0～100 以外的值。再写 grade()，先判断 90 分，再判断 60 分。用 59、60、89、90 检查分界。　[对照完整代码](#ans4a)

样例 1：输入
```text
90
```
预期输出
```text
A
```

样例 2：输入
```text
59
```
预期输出
```text
C
```

样例 3：输入
```text
-1
```
预期输出
```text
INVALID
```

### 4-B 独立题：RectangleDemo [CH04-04]
从空文件写 RectangleDemo 类，private 宽高（正整数且不超过 10000），构造器、area()、perimeter()。输入宽高，输出面积和周长，非法输出 INVALID。

[对照完整代码](#ans4b)

样例 1：输入
```text
3 4
```
预期输出
```text
12 14
```

样例 2：输入
```text
0 4
```
预期输出
```text
INVALID
```

**章末自查**　构造器为什么没有返回类型？把同一对象赋给两个变量后，改一个会发生什么？

- [ ] 已独立完成两道题并核对边界结果。

[返回目录](#toc)

<a id="ch5"></a>
# 第 5 章 Java 继承与高级特性

会继承并重写方法；会用父类引用和接口统一处理不同对象；懂抽象类与内部类。

<a id="sec5_1"></a>
## 5.1 继承使用初探

**本节知识点**

**1.**　继承表示子类是一种父类，类名后用 extends 指定父类。

**2.**　子类可复用继承到的可见方法，构造器不会被继承。

**3.**　创建子类实例后，点号可以调用在父类中定义的实例方法。

**语法与用法**

继承可以用来描述“某种对象属于另一种对象”的关系，例如 Cat 是 Animal。公共功能可以定义在父类，子类补充自己的特点。

- `class Cat extends Animal { ... }`　extends 后面是直接父类，Cat 可以使用从 Animal 继承到的可访问成员。

- `Cat c = new Cat();`　创建的是 Cat 对象，其中包含其父类部分。

- `c.eat();`　Animal 若有可访问的 eat 方法，即使 Cat 没有重复写也可调用。

- `c.meow();`　若 Cat 另行定义 meow，则可以调用自己的方法。

**示例**　S5_1.java

```java
public class S5_1 {
    public static void main(String[] args) {
        class Person {
            String hello() {
                return "Hi";
            }
        }

        // Student 自己没有声明 hello，沿继承关系查找。
        class Student extends Person {
        }
        Student s = new Student();
        // 这里会执行 Person 中的 hello。
        System.out.println(s.hello());
    }
}
```

**输出**　`Hi`

Student 没写 hello，查找会沿父类向上进行。构造器不会随方法一起继承。

**自己试**　让 Cat 继承 Pet，最短怎样写？

**核对**　class Cat extends Pet {}。如果反过来写，就变成所有宠物都是猫。

<a id="sec5_2"></a>
## 5.2 类的继承

**本节知识点**

**1.**　一个普通类只能有一个直接父类，但可以形成多层继承。

**2.**　未显式指定父类的普通类默认继承 Object。

**3.**　子类可以在继承来的功能上增加自己的方法。

**语法与用法**

一个普通 Java 类只能直接继承一个类；它仍然可以通过父类形成多层继承。所有普通类最终都属于 Object 的继承体系。

- `class B extends A`　B 的直接父类是 A。

- `class C extends B`　C 可以访问 B 从 A 继承来的可见成员。

- `class A {}`　省略 extends 时，普通类 A 默认直接继承 Object。

- `new C().toString()`　可以调用继承自 Object 或被子类重写的方法。

**示例**　S5_2.java

```java
public class S5_2 {
    public static void main(String[] args) {
        class A {
            int base() {
                return 2;
            }
        }

        class B extends A {
            int plus() {
                // 沿父类找到 base，得到 2 后再加 1。
                return base() + 1;
            }
        }

        // C 可以使用从 B 继承到的 plus。
        class C extends B {
        }
        System.out.println(new C().plus());
    }
}
```

**输出**　`3`

从 C 找到 B 的 plus，再从 B 找到 A 的 base。父类私有字段通过父类提供的方法访问。

**自己试**　把 C 改成直接继承 A，new C().plus() 还能编译吗？

**核对**　不能。plus 在 B 中，新的继承路径经过 A 却没有经过 B。

<a id="sec5_2_1"></a>
### 5.2.1 继承的实现

**本节知识点**

**1.**　子类构造之前要完成父类部分的初始化。

**2.**　Java 8 中 super(...) 显式调用父类构造器时必须是构造器首句。

**3.**　若省略显式调用且没有 this(...)，编译器会尝试 super()，父类需有可访问的无参构造器。

**语法与用法**

构造子类实例时，需要先完成父类的初始化。父类如果要求提供姓名等数据，子类构造器就要把数据传递过去。

- `Person(String name)`　假设父类只有这个带参构造器。

- `Student(String name) { super(name); }`　调用父类构造器。Java 8 中 super(...) 必须是构造器的第一条语句。

- `Student() { super("Li"); }`　无参子类构造器也可以显式提供父类所需的数据。

- `Student() {}`　若父类没有可访问的无参构造器，此处隐含 super() 无法匹配，编译失败。

**示例**　S5_2_1.java

```java
public class S5_2_1 {
    public static void main(String[] args) {
        class Person {
            // 姓名由父类保存，子类不能直接访问该私有字段。
            private String name;

            Person(String n) {
                name = n;
            }

            String name() {
                return name;
            }
        }

        class Student extends Person {
            Student(String n) {
                // 把姓名交给父类的有参构造器，父类没有无参版本。
                super(n);
            }
        }
        System.out.println(new Student("Li").name());
    }
}
```

**输出**　`Li`

父类只有有参构造器，子类若删去 super(n) 就无法编译。

**自己试**　子类不接收姓名，一律叫 Li，怎么写？

**核对**　Student() { super("Li"); }，创建时改成 new Student()。

<a id="sec5_2_2"></a>
### 5.2.2 继承与重写

**本节知识点**

**1.**　重写要求实例方法的方法名与参数列表匹配，返回类型相同或满足协变要求。

**2.**　子类不能缩小访问权限或扩大可抛出的受检异常范围。

**3.**　@Override 帮助编译检查，super.方法名可复用父类实现。

**语法与用法**

重写是子类重新实现父类规定的方法，用于改变同一个操作在子类对象上的行为。重载发生在参数列表不同的方法之间。

- `@Override public void speak()`　如果父类具有同名、同参数的 public void speak()，子类即可重写。注解会检查方法是否匹配。

- `super.speak();`　在子类方法内调用父类版本，可以先保留已有操作，再增加新的操作。

- `protected void speak()`　父类方法若为 public，则缩小访问权限会编译失败。

- `public void speak(int times)`　参数列表不同，属于重载；不会替换原来的无参方法。

**示例**　S5_2_2.java

```java
public class S5_2_2 {
    public static void main(String[] args) {
        class Base {
            public String tag() {
                return "A";
            }
        }

        class Sub extends Base {
            // 若把 tag 的参数写错，编译器会在这里提示。
            @Override
            public String tag() {
                // 父类先给出 A，子类再拼接 B。
                return super.tag() + "B";
            }
        }
        System.out.println(new Sub().tag());
    }
}
```

**输出**　`AB`

super.tag() 复用父类版本。若改成 this.tag()，会反复调用自身。

**自己试**　super() 和 super.tag() 哪个用来初始化父类？

**核对**　super() 调父类构造器，super.tag() 调父类的普通方法。

<a id="sec5_2_3"></a>
### 5.2.3 继承与类型转换

**本节知识点**

**1.**　向上转型把子类对象交给父类引用，通常自动完成。

**2.**　向下转型只改变引用的静态类型，实际对象必须兼容。

**3.**　instanceof 先检查对象类型，强制转换不匹配会抛出 ClassCastException。

**语法与用法**

变量的声明类型决定编译器允许哪些调用，对象的实际类型决定转型能否成功以及重写的方法执行哪一版。

- `Animal a = new Cat();`　向上转型，Cat 引用可以自动赋给 Animal 类型变量。

- `if (a instanceof Cat)`　实际对象属于 Cat 或其子类时返回 true。a 为 null 时为 false。

- `Cat c = (Cat) a;`　显式向下转型成功后可以调用 Cat 专有方法，原来的对象没有改变。

- `Cat c = (Cat) new Dog();`　若 Dog 与 Cat 是不兼容的兄弟类型，直接转换会编译失败；若经 Animal 引用向下转型则可能抛出 ClassCastException。

**示例**　S5_2_3.java

```java
public class S5_2_3 {
    public static void main(String[] args) {
        class Pet {
        }

        class Cat extends Pet {
            String meow() {
                return "M";
            }
        }
        // 变量按 Pet 声明，实际对象是 Cat。
        Pet p = new Cat();
        if (p instanceof Cat) {
            // 通过检查后再转回 Cat，才能用猫特有的 meow。
            Cat c = (Cat)p;
            System.out.println(c.meow());
        }
    }
}
```

**输出**　`M`

把右侧改成 new Pet() 后条件为假。直接强转会出现 ClassCastException。null 做 instanceof 判断也为假。

**自己试**　为什么不能直接写 p.meow()？

**核对**　编译器先看 p 声明成了什么，Pet 没有 meow。通过检查再用 Cat 引用调用。

<a id="sec5_2_4"></a>
### 5.2.4 实用案例 · 底薪与奖金

**本节知识点**

**1.**　共同计费规则写在父类，差异部分由子类重写。

**2.**　构造器保存每个对象不同的奖金，父类方法提供底薪。

**3.**　在重写方法中用 super 调用上一层，避免直接调用自身造成无限递归。

**语法与用法**

工资题可将底薪计算放进父类，把奖金规则放进子类。这样修改子类的规则时不必重复实现底薪计算。

- `class BonusEmployee extends Employee`　奖金员工继承普通员工的共同属性与方法。

- `super(base);`　子类构造器把底薪交给父类初始化，再保存自己的奖金。

- `return super.salary() + bonus;`　调用上一层的工资方法并增加奖金。底薪 2000、奖金 300 时得到 2300。

- `Employee e = new BonusEmployee(...);`　由实际对象决定调用重写后的 salary()。

**示例**　S5_2_4.java

```java
public class S5_2_4 {
    public static void main(String[] args) {
        class Staff {
            int pay() {
                return 3000;
            }
        }

        class Sales extends Staff {
            int bonus;

            Sales(int b) {
                // 把本次创建销售员时传入的奖金保存下来。
                bonus = b;
            }

            @Override
            int pay() {
                // 先取得底薪 3000，再加这个人的奖金。
                return super.pay() + bonus;
            }
        }
        System.out.println(new Sales(500).pay());
    }
}
```

**输出**　`3500`

改成奖金 0 后应与父类相同。若只返回 bonus 就漏了底薪。

**自己试**　若另加固定补贴 200，应改哪一处？

**核对**　把返回式改为 return super.pay() + bonus + 200;，父类不用改。

<a id="sec5_3"></a>
## 5.3 多态

**本节知识点**

**1.**　父类引用或接口引用可以接收多种具体对象。

**2.**　编译时根据变量的声明类型判断能调用哪些成员。

**3.**　重写过的实例方法在运行时由实际对象决定执行哪一版。

**语法与用法**

多态让不同类型的对象遵守同一个父类型规定的操作。调用处只关心这个操作，具体实现由对象决定。

- `Animal a = new Cat();`　用父类引用接收子类对象，编译器按 Animal 检查方法是否存在。

- `a.speak();`　若 Cat 重写了 speak，实际调用 Cat 的版本。

- `Animal b = new Dog();`　同一个变量类型可对应另一种实际对象。

- `a.meow();`　若 Animal 没有声明 meow，即使实际对象是 Cat 也不能直接通过 a 调用。

**示例**　S5_3.java

```java
public class S5_3 {
    public static void main(String[] args) {
        class Animal {
            String sound() {
                return "?";
            }
        }

        class Dog extends Animal {
            @Override
            String sound() {
                return "woof";
            }
        }
        // 左边决定能调用 sound，右边决定实际创建哪种动物。
        Animal a = new Dog();
        // 调用的是 Dog 的实现，打印 woof。
        System.out.println(a.sound());
    }
}
```

**输出**　`woof`

若 Dog 另有 fetch 方法，直接写 a.fetch() 仍不能编译，因为 Animal 没声明它。

**自己试**　若右侧改成 new Animal()，会调用哪一版？

**核对**　调用 Animal.sound()，得到问号。

<a id="sec5_3_1"></a>
### 5.3.1 多态性的概念

**本节知识点**

**1.**　子类声明同名字段会隐藏父类字段，两份字段可以同时存在。

**2.**　读取字段看引用的声明类型，调用重写的实例方法看对象的实际类型。

**3.**　静态方法按声明类型确定，不参与实例方法的动态分派。

**语法与用法**

方法动态分派只针对可重写的实例方法。字段和静态方法按声明类型决定，阅读程序时要分开判断。

- `Parent p = new Child();`　p 的声明类型为 Parent，实际对象类型为 Child。

- `p.value`　若父子类各有同名字段，按 Parent 找字段。

- `p.show()`　若 Child 重写了公开实例方法 show，则执行 Child.show。

- `Parent.info() / Child.info()`　若两类各有同名静态方法，按调用的类确定版本。

**示例**　S5_3_1.java

```java
public class S5_3_1 {
    public static void main(String[] args) {
        class A {
            int x = 1;

            int get() {
                return x;
            }
        }

        class B extends A {
            // 这是 B 自己的字段，A 中的 x 仍为 1。
            int x = 2;

            @Override
            int get() {
                return x;
            }
        }
        A ref = new B();
        // ref.x 读 A 的字段，ref.get() 进入 B 的方法。
        System.out.println(ref.x + " " + ref.get());
    }
}
```

**输出**　`1 2`

第一个表达式取 A 的字段，第二个调用 B 的 get。去掉 B 的重写后结果变为 1 1。

**自己试**　如何直接读取 B 的 x？

**核对**　已确认 ref 指向 B 时，可写 ((B) ref).x。外层括号让转换先完成。

<a id="sec5_3_2"></a>
### 5.3.2 实用案例 · 混合计费

**本节知识点**

**1.**　父类类型的数组可以存放父类和子类实例。

**2.**　增强 for 循环每轮取出一个元素，变量类型统一。

**3.**　多态调用把不同的计费规则留在具体类内，循环只负责汇总。

**语法与用法**

混合计费题可以让不同的计费类继承同一个计费父类。汇总时只需遍历父类数组并调用同一个方法。

- `Pay[] items = {new FixedPay(), new HourlyPay()};`　假设两种对象都属于 Pay，可以放在一个数组内。

- `for (Pay item : items)`　每轮从数组取得一个父类型引用。

- `total += item.fee();`　实际对象决定 fee 的计算规则，例如分别返回 100 和 60，则总计 160。

**示例**　S5_3_2.java

```java
public class S5_3_2 {
    public static void main(String[] args) {
        class Ride {
            int fare() {
                return 2;
            }
        }

        class Express extends Ride {
            int fare() {
                return 5;
            }
        }
        // 三个位置中第二个实际装的是 Express。
        Ride[] trips = {new Ride(), new Express(), new Ride()};
        int total = 0;
        for (Ride t : trips) {
            // 依次调用实际对象的 fare，累计 2、5、2。
            total += t.fare();
        }
        System.out.println(total);
    }
}
```

**输出**　`9`

三次调用依次得到 2、5、2。增添一趟 Express，结果应为 14。

**自己试**　把这段换为下标循环，访问车费怎么写？

**核对**　for (int i = 0; i < trips.length; i++) total += trips[i].fare();

<a id="sec5_4"></a>
## 5.4 抽象类与抽象方法

**本节知识点**

**1.**　abstract 类不能直接创建实例，可以定义字段、构造器和普通方法。

**2.**　抽象方法只声明方法头，以分号结束，没有方法体。

**3.**　具体子类要实现继承来的全部抽象方法，父类引用可接收具体实例。

**语法与用法**

抽象类适合描述有共同属性和公共逻辑、但具体行为尚未确定的一组类。例如所有形状都有面积，圆和矩形的算法不同。

- `abstract class Shape { ... }`　声明抽象类，不能直接 new Shape()。

- `abstract double area();`　抽象方法声明返回 double，无方法体。

- `class Square extends Shape`　具体子类必须完成全部尚未实现的抽象方法。

- `Shape s = new Square();`　可以通过抽象父类引用保存具体子类对象并调用 s.area()。

**示例**　S5_4.java

```java
public class S5_4 {
    public static void main(String[] args) {
        abstract class Shape {
            // 只约定求面积要交回一个整数。
            abstract int area();
        }

        class Square extends Shape {
            @Override
            int area() {
                return 4;
            }
        }
        // 实际创建的是已实现 area 的 Square。
        Shape s = new Square();
        System.out.println(s.area());
    }
}
```

**输出**　`4`

把 Square 的 area 删除后，Square 也必须标为 abstract，随即不能再 new。

**自己试**　abstract int area() {} 可以吗？

**核对**　不可以。抽象方法不能带方法体，哪怕是空的大括号。

<a id="sec5_4_1"></a>
### 5.4.1 定义抽象类及实现抽象方法

**本节知识点**

**1.**　抽象父类的构造器负责初始化共有字段。

**2.**　没有无参父类构造器时，子类要明确传入所需参数。

**3.**　子类实现抽象方法时须匹配参数与返回类型。

**语法与用法**

抽象类虽然不能直接创建实例，但仍可以定义构造器，用来为将来的具体子类对象初始化公共数据。

- `abstract class Shape { String name; Shape(String n) { name = n; } }`　抽象类可以保存姓名或标签等字段。

- `abstract double area();`　子类必须提供相同签名的实现。

- `Square(String n) { super(n); }`　调用抽象父类的构造器。

- `@Override double area() { return 4.0; }`　假设边长为 2，具体实现返回 4.0。

**示例**　S5_4_1.java

```java
public class S5_4_1 {
    public static void main(String[] args) {
        abstract class Product {
            int price;

            Product(int p) {
                price = p;
            }

            abstract int bill(int n);
        }

        class Book extends Product {
            Book() {
                // 让父类先把单价设为 20。
                super(20);
            }

            @Override
            int bill(int n) {
                // 拿继承来的单价乘本次传入的数量。
                return price * n;
            }
        }
        System.out.println(new Book().bill(3));
    }
}
```

**输出**　`60`

bill 的参数是数量。若改成无参 bill()，会新增一个重载，原抽象方法仍然缺失。

**自己试**　要把单价改成由调用者传入，构造器怎么写？

**核对**　Book(int p) { super(p); }，再用 new Book(20)。

<a id="sec5_4_2"></a>
### 5.4.2 实用案例 · 折扣标签

**本节知识点**

**1.**　抽象类可把固定步骤写成普通方法，把变化步骤留给子类。

**2.**　父类普通方法内调用抽象方法时依然发生动态分派。

**3.**　两个整数相除会舍去小数部分，拼接文字前应先算出数值。

**语法与用法**

折扣题中，每种商品都需要生成价格标签，但折扣计算不同。让父类整理共同的输出流程，子类只提供差异部分。

- `abstract int discountedPrice();`　声明子类需要提供的计算步骤。

- `String label() { return "价格=" + discountedPrice(); }`　普通方法调用抽象方法，当实际对象已知时执行对应子类计算。

- `return price * 8 / 10;`　整数价格乘 8 再除以 10，适用于题目约定舍弃不足单位的场景。

- `new DiscountItem(...).label()`　创建具体对象并使用父类定义的统一标签格式。

**示例**　S5_4_2.java

```java
public class S5_4_2 {
    public static void main(String[] args) {
        abstract class Sale {
            abstract int cost(int n);

            String label(int n) {
                // 拼标签时会调用当前对象的 cost。
                return "pay=" + cost(n);
            }
        }

        class Half extends Sale {
            int cost(int n) {
                // 半价计算使用整数除法，奇数金额的小数部分会被舍去。
                return n / 2;
            }
        }
        System.out.println(new Half().label(80));
    }
}
```

**输出**　`pay=40`

调用顺序为 label、cost、字符串拼接。整数除法遇到 81 会舍去小数部分。

**自己试**　换成原价不打折的子类，需修改 label 吗？

**核对**　不用。写 class Full extends Sale { int cost(int n) { return n; } } 即可。

<a id="sec5_5"></a>
## 5.5 接口 【重点】

**本节知识点**

**1.**　接口定义调用方可以依赖的一组操作，类用 implements 实现。

**2.**　接口中没有方法体的普通方法隐含 public abstract，实现时必须公开。

**3.**　形参可以声明为接口类型，调用者传入任一兼容实现。

**语法与用法**

接口规定对象应该提供哪些操作。不同的类即使没有共同的直接父类，也可以实现同一个接口，让调用者以统一方式使用。

- `interface Pay { int pay(); }`　接口声明一个无参、返回 int 的抽象操作，隐含 public abstract。

- `class Worker implements Pay`　实现接口使用 implements，类仍可继承其他父类。

- `public int pay() { return 100; }`　实现方法必须 public，参数及返回类型要符合接口。

- `Pay p = new Worker();`　接口引用接收实现对象，p.pay() 得到 100。

**示例**　S5_5.java

```java
public class S5_5 {
    interface Pay {
        // 只约定结果类型，具体金额由实现类提供。
        int amount();
    }

    static int twice(Pay x) {
        // 运行时由传进来的 Job 提供 30，随后乘 2。
        return x.amount() * 2;
    }

    public static void main(String[] args) {
        class Job implements Pay {
            public int amount() {
                return 30;
            }
        }
        System.out.println(twice(new Job()));
    }
}
```

**输出**　`60`

twice 只依赖 amount。把另一份工作写成第二个实现类，调用处仍然可以使用 twice。

**自己试**　如果只拿到 int 型工资 30，能直接调用 twice(30) 吗？

**核对**　不能。形参需要 Pay 类型的对象，整数不满足这个约定。

<a id="sec5_5_1"></a>
### 5.5.1 接口定义 【重点】

**本节知识点**

**1.**　接口字段默认是 public static final，声明时提供初值。

**2.**　接口可以继承一个或多个接口，关键字使用 extends。

**3.**　子接口保留父接口的约定并能增加新方法，常量可用接口名访问。

**语法与用法**

接口中的常量和方法具有统一约束。接口可以继承多个接口，因此能够组合不同的能力要求。

- `interface Config { int LIMIT = 100; }`　LIMIT 隐含 public static final，必须初始化且不能再赋值。

- `interface Print { void print(); }`　print 隐含公开抽象方法。

- `interface Task extends Print, Save`　Task 接口继承 Print 和 Save 的方法声明。

- `Config.LIMIT`　用接口名访问共享常量，结果为 100。

**示例**　S5_5_1.java

```java
public class S5_5_1 {
    interface Rule {
        // 统一规定合格线，使用方不能再次赋值。
        int PASS = 60;

        boolean ok(int score);
    }

    // 实现 NamedRule 时，还要实现 Rule 的 ok 方法。
    interface NamedRule extends Rule {
        String name();
    }

    public static void main(String[] args) {
        System.out.println(NamedRule.PASS);
    }
}
```

**输出**　`60`

接口名可读取常量，不能执行 PASS++。实现 NamedRule 时要同时提供 ok 和 name。

**自己试**　怎样调用这条规则判断 70 分？

**核对**　先取得一个实现了 Rule 的对象 r，再写 boolean b = r.ok(70);。不能把接口名当成这个对象。

<a id="sec5_5_2"></a>
### 5.5.2 接口实现 【重点】

**本节知识点**

**1.**　同一个类可用逗号分隔实现多个接口。

**2.**　实现类要提供所有必要的公开方法，不同接口视角可使用的操作不同。

**3.**　把同一对象交给两个接口变量时，操作的是同一份实例数据。

**语法与用法**

一个类可以同时遵守多份接口约定。使用不同的接口引用观察同一个对象时，只能访问对应接口公开的操作。

- `class Machine implements Print, Save`　用逗号分隔两个接口。

- `public void print() / public void save()`　若接口含这两个抽象方法，具体类必须实现二者。

- `Machine m = new Machine(); Print p = m; Save s = m;`　p、s 引用同一个对象。

- `p.print(); s.save();`　Print 视角只能看到 Print 声明的操作（以及可用的 Object 方法），Save 视角同理。

**示例**　S5_5_2.java

```java
public class S5_5_2 {
    interface Read {
        int get();
    }

    interface Reset {
        void clear();
    }

    // Meter 同时提供读取和清零能力。
    static class Meter implements Read, Reset {
        int n = 9;

        public int get() {
            return n;
        }

        public void clear() {
            // 清零后，通过读取接口看到的数值也会改变。
            n = 0;
        }
    }

    public static void main(String[] args) {
        Meter m = new Meter();
        Read r = m;
        m.clear();
        System.out.println(r.get());
    }
}
```

**输出**　`0`

r 和 m 指向同一个对象。改成 r.clear() 会编译失败，因为 Read 没有 clear。

**自己试**　怎样用接口引用执行清零？

**核对**　Reset action = m; 然后 action.clear();。m 与 action 操作的是同一个表。

**完整实操　InterfaceMini [CH05-02]**

接口练习：同一个对象实现 Named 和 Printable 两种能力；补全实现方法的 public。

- 文件：[ch05/InterfaceMini.java](ch05/InterfaceMini.java)；工作目录：`ch05`；入口：`InterfaceMini`。
- 编译：`javac -encoding UTF-8 -d . InterfaceMini.java`；运行：`java InterfaceMini`。

```java
public class InterfaceMini {
    interface Named {
        String name();
    }

    interface Printable {
        void print();
    }

    // 对照接口要求补齐实现方法。
    static class Card implements Named, Printable {
        public String name() {
            return "Ada";
        }

        public void print() {
            System.out.println(name());
        }
    }

    public static void main(String[] args) {
        Card c = new Card();
        Named n = c;
        Printable p = c;
        System.out.println(n.name());
        p.print();
    }
}
```

样例 1：输入
```text
（空行）
```
预期输出
```text
Ada
Ada
```

<a id="sec5_5_3"></a>
### 5.5.3 接口中的默认方法和静态方法 【重点】

**本节知识点**

**1.**　default 方法有方法体，实例可直接调用或由实现类覆盖。

**2.**　接口静态方法用声明它的接口名调用，不由实现类继承。

**3.**　无继承关系的两个接口提供同签名默认方法时，实现类必须明确解决冲突。

**语法与用法**

Java 8 允许接口提供具有方法体的默认方法和静态方法。已有实现类可以直接继承默认行为，需要时再覆盖。

- `default int fee() { return 0; }`　实例默认方法，未覆盖时实现对象调用 fee 得到 0。

- `static int limit() { return 100; }`　接口静态方法，应使用接口名调用，例如 Pay.limit()。

- `public int fee() { return 20; }`　实现类可覆盖默认方法。

- `A.super.fee()`　在实现类中显式使用直接父接口 A 的默认实现，用于处理两个无继承关系的接口同名默认方法冲突。

**示例**　S5_5_3.java

```java
public class S5_5_3 {
    interface A {
        default int v() {
            return 2;
        }

        static int twice(int x) {
            return x * 2;
        }
    }

    interface B {
        default int v() {
            return 3;
        }
    }

    // 两个接口都提供 v，C 要自己选用哪一版。
    static class C implements A, B {
        public int v() {
            // 分别指定 A 与 B 的默认实现，再把两个返回值相加。
            return A.super.v() + B.super.v();
        }
    }

    public static void main(String[] args) {
        System.out.println(A.twice(new C().v()));
    }
}
```

**输出**　`10`

A.super.v() 指定采用 A 的默认实现。先得到 2 + 3，再把 5 翻倍。

**自己试**　想只用 A 的规则，覆盖方法如何写？

**核对**　public int v() { return A.super.v(); }。仍要显式解决两个默认方法的冲突。

<a id="sec5_5_4"></a>
### 5.5.4 Comparable 与 Comparator 接口 【重点】

**本节知识点**

**1.**　`Comparable<T>` 在类内定义自然顺序，用 this 与 compareTo 的一个参数比较。

**2.**　`Comparator<T>` 独立定义排序规则，compare 接收两个待比较的对象。

**3.**　返回负数表示左边在前，零表示排序等价，正数表示右边在前。主条件相同再比较次条件。

**语法与用法**

排序需要确定两个对象谁在前面。Comparable 适合定义一种默认排序规则，Comparator 适合在排序时提供可替换规则。

- `class Student implements Comparable<Student>`　类实现自然顺序接口，必须提供 public int compareTo(Student other)。

- `Integer.compare(this.score, other.score)`　分数小的返回负数，升序排列。把两侧实参颠倒即可降序；避免直接相减造成溢出。

- `Comparator<Student> c = (a, b) -> Integer.compare(b.score, a.score);`　定义按分数降序的外部比较器。

- `Arrays.sort(students, c)`　对象数组按 c 原地排序；若为 List，可用 students.sort(c)。

- `int r = Integer.compare(b.score, a.score);`　若 r != 0 就返回 r，否则返回 a.name.compareTo(b.name)，实现先按成绩降序、同分按姓名升序。

**示例**　S5_5_4.java

```java
import java.util.Arrays;
import java.util.Comparator;

public class S5_5_4 {
    static class Stu implements Comparable<Stu> {
        int id;
        int score;

        Stu(int i, int s) {
            id = i;
            score = s;
        }

        public int compareTo(Stu b) {
            // 自然顺序按学号从小到大，避免用减法导致溢出。
            return Integer.compare(id, b.id);
        }
    }

    static class Rank implements Comparator<Stu> {
        public int compare(Stu a, Stu b) {
            // 把高分放前面，分数相同时才需要看学号。
            int r = Integer.compare(b.score, a.score);
            if (r != 0) {
                return r;
            }
            return Integer.compare(a.id, b.id);
        }
    }

    public static void main(String[] args) {
        Stu[] a = {new Stu(2, 90), new Stu(1, 70), new Stu(3, 90)};
        Arrays.sort(a);
        System.out.println(a[0].id);
        Arrays.sort(a, new Rank());
        for (Stu s : a) {
            System.out.println(s.id);
        }
    }
}
```

**输出**　`1 / 2 / 3 / 1`

第一次只输出自然排序的首位 1。第二次按分数降序，同分 2 和 3 由学号决定。交换主比较的两个操作数即可反转方向，直接相减可能溢出。

**自己试**　两人同为 90 分，a 的学号 3，b 的学号 2，哪一个在前？

**核对**　主条件返回 0，继续算 Integer.compare(3, 2)，为正，b 排前面。主条件不为 0 才能直接返回。

| 比较 | Comparable<T> | Comparator<T> |
|---|---|---|
| 定义位置 | 类本身 implements | 独立对象或 Lambda |
| 方法 | int compareTo(T other) | int compare(T a,T b) |
| 适用 | 自然顺序 | 多种临时排序 |
| 调用 | Collections.sort(list) | list.sort(cmp) |

**完整实操　SortStudents（ch05） [CH05-05]**

**任务**　先按学号升序，再按成绩降序、同分学号升序。

**从零实现：** 定义 Student 实现 Comparable，compareTo 只比较学号；再建立 List，调用 Collections.sort；第二次用 Comparator 比较学生分数，主条件相等才比较学号。

**边界和验收：** 同分应输出 01 在 03 前；使用 Integer.compare 防止直接相减可能溢出。

**文件：** `ch05/SortStudents.java`，在该目录执行 `javac -encoding UTF-8 SortStudents.java`，再执行 `java SortStudents`。

输入：
```text
（无输入）
```
输出：
```text
[01:90, 02:70, 03:90]
[01:90, 03:90, 02:70]
```

```java
import java.util.*;

public class SortStudents {
    static class Student implements Comparable<Student> {
        final String id;
        final int score;

        Student(String id, int score) {
            this.id = id;
            this.score = score;
        }

        public int compareTo(Student s) {
            return id.compareTo(s.id);
        }

        public String toString() {
            return id + ":" + score;
        }
    }

    public static void main(String[] args) {
        List<Student> list = new ArrayList<>();
        list.add(new Student("03", 90));
        list.add(new Student("01", 90));
        list.add(new Student("02", 70));
        // 主条件相同再比较次条件，保证结果顺序确定。
        Collections.sort(list);
        System.out.println(list);
        list.sort((a, b) -> {
            int c = Integer.compare(b.score, a.score);
            return c != 0 ? c : a.id.compareTo(b.id);
        });
        System.out.println(list);
    }
}
```

<a id="sec5_5_5"></a>
### 5.5.5 实用案例 · 姓名排序 【标记存疑，保留】

**本节知识点**

**1.**　Arrays.sort 可为对象数组接收专门的比较器，排序直接修改原数组。

**2.**　匿名类在调用处实现 compare，两个形参代表当前比较的元素。

**3.**　先比较字符串长度，等长时再用 compareTo 对照字符顺序。

**语法与用法**

姓名排序的要求可能是先按长度，再按字典序。需要用比较器表达这两个条件，避免只实现其中一个。

- `String[] names = {"Bob", "Li", "Ada"};`　准备待排序的对象数组。

- `Integer.compare(a.length(), b.length())`　先比较字符串长度，短名字排在前面。

- `a.compareTo(b)`　当长度相等时按自然字符顺序比较。

- `Arrays.sort(names, comparator)`　传入实现了两个条件的 Comparator<String>，结果为 Li、Ada、Bob。

**示例**　S5_5_5.java

```java
import java.util.Arrays;
import java.util.Comparator;

public class S5_5_5 {
    public static void main(String[] args) {
        String[] a = {"Bo", "Li", "An", "Z"};
        Arrays.sort(a, new Comparator<String>() {
            public int compare(String x, String y) {
                // 比较的是字符序列长度，先把短名字放前面。
                int r = Integer.compare(x.length(), y.length());
                // 只有 r 为 0 才按名字本身决定先后。
                return r != 0 ? r : x.compareTo(y);
            }
        });
        System.out.println(Arrays.toString(a));
    }
}
```

**输出**　`[Z, An, Bo, Li]`

若只比较长度，等长项的相对次序会保留。放到 TreeSet 中时比较为 0 的元素会被当作相同元素。

**自己试**　不用问号和冒号怎么写？

**核对**　if (r != 0) return r; 然后另写 return x.compareTo(y);。

**完整实操　PayDemo [CH05-01]**

**题目：** 输入 F 或 H 和非负整数 n（≤10000）；固定工资 F 为 n，小时工资 H 为 n*20。通过 Payable 引用统一计算；其他输入 INVALID。

样例 1：输入
```text
H 3
```
预期输出
```text
60
```

样例 2：输入
```text
F 0
```
预期输出
```text
0
```

样例 3：输入
```text
X 2
```
预期输出
```text
INVALID
```

**拆解：** 定义接口 pay；抽象 Worker 负责保存 amount；子类实现接口；入口根据类型创建对象，再统一调用 pay。

- 文件：[ch05/PayDemo.java](ch05/PayDemo.java)；工作目录：`ch05`；入口：`PayDemo`。
- 编译：`javac -encoding UTF-8 -d . PayDemo.java`；运行：`java PayDemo`。

```java
import java.util.Scanner;

interface Payable {
    int pay();
}
abstract class Worker implements Payable {
    protected final int amount;

    Worker(int amount) {
        this.amount = amount;
    }
}

// 把共同属性交给父类，各子类提供自己的计费方式。
class Fixed extends Worker {
    Fixed(int n) {
        super(n);
    }

    @Override
    public int pay() {
        return amount;
    }
}
class Hourly extends Worker {
    Hourly(int n) {
        super(n);
    }

    @Override
    public int pay() {
        return amount * 20;
    }
}
public class PayDemo {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        if (!in.hasNext()) {
            System.out.println("INVALID");
            return;
        }
        String t = in.next();
        if (!in.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int n = in.nextInt();
        if (n < 0 || n > 10000) {
            System.out.println("INVALID");
            return;
        }
        Payable p;
        if (t.equals("F")) {
            p = new Fixed(n);
        } else if (t.equals("H")) {
            p = new Hourly(n);
        } else {
            System.out.println("INVALID");
            return;
        }
        System.out.println(p.pay());
    }
}
```

**关键代码为什么这样写：** Worker 实现接口但保持抽象，子类必须给出实现；@Override 检查方法签名；Payable p 的运行时对象决定 pay 的实现。

**常见错误及修正：** 实现方法缺少 public 会降低访问权限；误写 pay(int n) 会变成重载；直接 new Worker 不合法。

<a id="sec5_6"></a>
## 5.6 内部类

**本节知识点**

**1.**　先看声明位置。类体中声明的是成员类，方法体中有名字的是局部类，创建表达式中可定义匿名类。

**2.**　非静态成员内部类绑定一个外部实例，可直接读它的实例成员。

**3.**　静态嵌套类不自动持有外部实例。比较两种类的创建方式时重点看 new 的位置。

**语法与用法**

在一个类的内部还可以声明其他类，这样能让辅助类型与它所服务的类型放在一起。声明位置和 static 决定创建方式以及可访问的数据。

- `class Outer { class Inner {} }`　非静态成员内部类，须绑定某个 Outer 实例。

- `void test() { class Local {} }`　局部类，名字只在该方法的作用域中可见。

- `class Outer { static class Nested {} }`　静态嵌套类，不须外部实例。

- `new Runnable() { public void run() {} }`　匿名类，在创建表达式内直接实现接口。

**示例**　S5_6.java

```java
public class S5_6 {
    static class School {
        String name = "East";

        class Card {
            String text() {
                return name;
            }
        }

        static class Rule {
            int limit() {
                return 3;
            }
        }
    }

    public static void main(String[] args) {
        School s = new School();
        // 先确定学校 s，再为这所学校创建一张卡。
        School.Card card = s.new Card();
        // Rule 带 static，直接用完整类型名构造。
        School.Rule rule = new School.Rule();
        System.out.println(card.text() + " " + rule.limit());
    }
}
```

**输出**　`East 3`

卡属于某所学校，要先拿到 s。规则不依赖学校实例，直接用类型名构造。这里最外层 static class School 只是让示例能从 main 独立运行。

**自己试**　如何判断 new 应该放在点号前还是后？

**核对**　看内部类声明是否带 static。成员内部类写 s.new Card()，静态嵌套类写 new School.Rule()。

<a id="sec5_6_1"></a>
### 5.6.1 成员内部类

**本节知识点**

**1.**　成员内部类的类型名由外部类名和内部类名组成，创建时还要提供具体的外部对象。

**2.**　内部类能读取外部对象的私有成员，绑定的对象在创建时确定。

**3.**　遇到同名字段，this 指当前内部对象，外部类名.this 指关联的外部对象。

**语法与用法**

例如教室有编号、座位有座位号。将 Seat 声明在 Room 类中，可以使每一个座位对象知道自己属于哪一间教室，并直接使用关联教室的数据。

- `class Room { class Seat { ... } }`　在 Room 类体中声明非静态成员内部类 Seat。它与 Room 的普通实例成员一样，需要关联一个 Room 对象。

- `Room room = new Room(301);`　先创建外部对象，构造参数 301 表示教室号。

- `Room.Seat seat = room.new Seat();`　类型写外部类名.内部类名，new 之前是具体外部对象 room。该座位固定关联 301 教室。

- `this.id / Room.this.id`　如果两层各有 id，前者取当前座位的 id，后者明确取关联 Room 的 id；即使 Room.id 是 private，Seat 也可以访问。

- `new Room.Seat()`　在外部类的静态上下文中直接这样创建非静态内部类会编译失败，因为没有提供 Room 实例。

**示例**　S5_6_1.java

```java
public class S5_6_1 {
    static class Room {
        private int id;

        Room(int n) {
            id = n;
        }

        class Seat {
            int id = 2;

            String code() {
                // 前一个 id 取房间号 301，后一个取座位号 2，中间拼入连字符。
                return Room.this.id + "-" + this.id;
            }
        }
    }

    public static void main(String[] args) {
        Room r = new Room(301);
        // 把新座位绑定到房间 r，以后读取的就是这间房的编号。
        Room.Seat seat = r.new Seat();
        System.out.println(seat.code());
    }
}
```

**输出**　`301-2`

Room.this.id 取房间号，this.id 取座位号。再创建房间 302，通过新房间创建座位，原座位仍然属于 301。

**自己试**　若改成 return this.id + "-" + id; 会显示什么？

**核对**　2-2。两个 id 都会先找到 Seat 自己的字段。要找房间号，必须指明 Room.this。

<a id="sec5_6_2"></a>
### 5.6.2 局部内部类

**本节知识点**

**1.**　局部类声明在方法或语句块中，名字只在声明后的所在作用域可用。

**2.**　它可以捕获方法参数和局部变量，要求这些变量是 final 或赋值后不再改变。

**3.**　调用局部类的方法仍需具体对象，可用临时对象完成一次调用。

**语法与用法**

只在一个方法中使用的辅助类型可以直接声明在方法内，不会影响类的其他部分。它还可以读取方法中保持不变的局部变量。

- `void show(int n) { class Local { int value() { return n; } } ... }`　局部类 Local 在方法体中声明，其方法可以访问参数 n。

- `Local obj = new Local();`　只能在声明所在的作用域内创建对象。

- `obj.value()`　使用捕获的 n；例如 show(8) 时返回 8。

- `n++;`　如果方法还重新给 n 赋值，则 n 不再是事实上 final，Local 中捕获它会编译失败。

**示例**　S5_6_2.java

```java
public class S5_6_2 {
    static String result(int score) {
        int line = 60;

        // 这个类只在 result 内用，读取传入的分数和本地合格线。
        class Judge {
            String check() {
                return score >= line ? "PASS" : "FAIL";
            }
        }
        // 先创建判定对象，再调用 check，将判定结果交回。
        return new Judge().check();
    }

    public static void main(String[] args) {
        System.out.println(result(59));
        System.out.println(result(60));
    }
}
```

**输出**　`FAIL / PASS`

Judge 只在 result 的块里可见。试着在 return 前写 line++，编译器会拒绝捕获这个变量。想换及格线时可把它改为形参。

**自己试**　能把 new Judge() 移到 main 里吗？

**核对**　不能。出了 result 的大括号，Judge 名字就不可见。main 应调用 result(分数)。

<a id="sec5_6_3"></a>
### 5.6.3 静态内部类（嵌套类）

**本节知识点**

**1.**　static 嵌套类按外部类的成员管理，但构造它时不需要外部对象。

**2.**　它可以直接使用外部类的静态成员，读某个实例的数据要显式提供实例。

**3.**　区分创建检查器所需的构造参数和执行检查时的方法参数。

**语法与用法**

若辅助类只是与外部类有关联，但每个对象不需要携带某个具体外部实例，可声明为 static。它也经常用于工具类、比较器和数据持有类。

- `class Outer { static class Helper { ... } }`　Helper 是静态嵌套类，声明位置在 Outer 类体中。

- `Outer.Helper h = new Outer.Helper();`　直接通过完整类型名创建，无须先 new Outer。

- `Outer.count`　若 count 是外部类的静态字段，Helper 可直接访问它。

- `Outer o = new Outer(); o.value`　若需要某个外部实例的 value，应明确取得对象后再访问。

**示例**　S5_6_3.java

```java
public class S5_6_3 {
    static class Exam {
        static int line = 60;
        int score = 75;

        static class Checker {
            boolean pass(Exam e) {
                // score 来自传入的试卷 e，line 是所有试卷共用的合格线。
                return e.score >= line;
            }
        }
    }

    public static void main(String[] args) {
        // 这里只创建检查器，调用 pass 时再给出具体试卷。
        Exam.Checker c = new Exam.Checker();
        System.out.println(c.pass(new Exam()));
    }
}
```

**输出**　`true`

创建 Checker 时没有 Exam 实例。执行 pass 时才把试卷交给它。将 e.score 改成 score 会缺少访问目标。

**自己试**　能把 c.pass(new Exam()) 写成 c.pass() 吗？

**核对**　不能。构造 Checker 不需要试卷，但 pass 方法明确声明需要一个 Exam 参数。

<a id="sec5_6_4"></a>
### 5.6.4 匿名（内部）类

**本节知识点**

**1.**　匿名类在 new 表达式后写类体，没有可供后续使用的独立类名。

**2.**　用接口作目标时要实现规定的方法，方法参数和结果类型必须匹配。

**3.**　创建对象与调用方法是两个时刻，类体后的分号结束整个赋值语句。

**语法与用法**

匿名类适合在使用某个接口或抽象类时临时给出实现。例如只写一次的排序规则，可以在创建比较器时直接写好。

- `Runnable r = new Runnable() { public void run() { ... } };`　new 后面写目标接口，在花括号内声明其抽象方法的实现。结尾分号不可漏。

- `r.run();`　真正调用匿名对象的 run 方法，创建时并不会自动执行方法体。

- `new Comparator<Integer>() { public int compare(Integer a, Integer b) { return Integer.compare(a, b); } }`　创建一个临时的整数升序比较器。

- `new SomeClass(...) { ... }`　也可以继承某个非 final 类，圆括号内是父类构造器参数，匿名类不能声明有名字的构造器。

**示例**　S5_6_4.java

```java
public class S5_6_4 {
    interface Action {
        int run(int n);
    }

    public static void main(String[] args) {
        int bonus = 5;
        // 花括号内写的是接口的实现，创建后交给变量 a。
        Action a = new Action() {
            @Override
            public int run(int n) {
                // 调用 run(98) 时先加 5，再取 100 和 103 中较小的数。
                return Math.min(100, n + bonus);
            }
        };
        System.out.println(a.run(98));
    }
}
```

**输出**　`100`

创建时只保存加分规则，调用 run 才真的计算。把 bonus 改为 1 后结果为 99。实现方法漏写 public 会降低访问权限。

**自己试**　为什么最后是 }; 而方法末尾是 }？

**核对**　方法的右括号结束方法体，第二个右括号结束匿名类，分号结束最外面的赋值语句。

<a id="sec5_6_5"></a>
### 5.6.5 实用案例 · 班级筛选

**本节知识点**

**1.**　成员内部类适合使用某个具体对象的配置，匿名比较器适合一次性的排序任务。

**2.**　对象数组配合 Comparator 可以定制顺序，基本类型数组不能传入该比较器。

**3.**　排序与筛选分开，增强 for 负责遍历，判定方法决定哪些元素通过。

**语法与用法**

筛选班级成绩和排序是两个不同操作。先建立负责判定的对象，再排序并按条件输出，有利于独立调整规则。

- `class ClassRoom { class Rule { ... } }`　内部判定类可读取具体班级的及格线等属性。

- `ClassRoom.Rule rule = room.new Rule();`　创建绑定该班级的规则对象。

- `Arrays.sort(students, comparator)`　学生对象数组可交给匿名比较器排序。

- `if (rule.accept(s))`　假设 accept 返回 boolean，只在判定结果为真时处理该学生。

**示例**　S5_6_5.java

```java
import java.util.Arrays;
import java.util.Comparator;

public class S5_6_5 {
    static class Group {
        int line = 75;

        class Judge {
            boolean ok(int n) {
                return n >= line;
            }
        }
    }

    public static void main(String[] args) {
        Group g = new Group();
        // 合格线保存在 g 中，Judge 读取的就是这里的 75。
        Group.Judge judge = g.new Judge();
        Integer[] a = {74, 90, 75};
        Arrays.sort(a, new Comparator<Integer>() {
            public int compare(Integer x, Integer y) {
                return Integer.compare(y, x);
            }
        });
        for (int n : a) {
            // 判断为真才进入输出语句，低于合格线的元素会被跳过。
            if (judge.ok(n)) {
                System.out.println(n);
            }
        }
    }
}
```

**输出**　`90 / 75`

先排序得到 90、75、74，再检查每个分数。把 g.line 改为 90，原来的 judge 就会按新及格线筛选，只打印 90。

**自己试**　如果改成 g.line = 85;，要重新创建 judge 吗？

**核对**　不用。judge 仍绑定同一个 g，下次 ok 就会读取新值。

| 使用场景 | 声明位置 | 如何得到对象 |
|---|---|---|
| 每张座位卡属于特定房间 | 外部类内，非静态 | Room.Seat s = r.new Seat() |
| 某次计算临时用到 | 方法块内 | 在块内 new Judge() |
| 规则与外部实例无关 | 外部类内，static 修饰 | new Exam.Checker() |
| 仅实现一次回调 | new 表达式后给出类体 | new Action() { 实现方法 } |

**自己写一遍**　把班级的及格线改成构造参数，创建两个班级，分别用 60 和 75 判断 70。预期第一班通过、第二班未通过。若结果总相同，检查是否把 line 写成了 static。

<a id="sec5_7"></a>
## 5.7 Lambda 表达式

**本节知识点**

**1.**　Lambda 需要一个目标函数式接口，接口中唯一的抽象操作决定输入及结果类型。

**2.**　箭头左边声明形参，右边写结果表达式或执行语句。变量名可以换，用途由接口决定。

**3.**　定义 Lambda 只保存执行规则，调用接口方法时才把实参代入。

**语法与用法**

Lambda 是 Java 8 中用来实现函数式接口的表达式，适合把一段操作作为参数交给其他方法。阅读箭头时，应先知道目标接口要实现哪个方法，再分析形参和返回值。

- `(a, b) -> a + b`　左边是两个形参，右边是计算表达式。

- `x -> x >= 60`　一个形参，右侧是 boolean 判断。

- `() -> System.out.println("Ready")`　无形参，执行输出操作。

- `IntBinaryOperator add = (a, b) -> a + b;`　赋值给目标接口后，add.applyAsInt(3, 5) 返回 8。

**示例**　S5_7.java

```java
public class S5_7 {
    interface Calc {
        // 两个 int 形参，一个 int 结果，这是下方表达式必须满足的约定。
        int apply(int x, int y);
    }

    public static void main(String[] args) {
        // 把加法规则命名为 plus，此时还没有数字参与计算。
        Calc plus = (x, y) -> x + y;
        // 实参 7 和 3 依次交给 x 和 y，结果为 10。
        System.out.println(plus.apply(7, 3));
    }
}
```

**输出**　`10`

apply 要两个 int 并返回 int，所以箭头左边有两个参数，右边提供一个整数。把加号换成减号，调用处不用改，输出变成 4。

**自己试**　改成求乘积，先自己写一行。

**核对**　Calc times = (a, b) -> a * b; 随后 times.apply(7, 3) 得 21。参数名能改，接口里的 apply 不能随意改成 times。

<a id="sec5_7_1"></a>
### 5.7.1 初识作用

**本节知识点**

**1.**　Runnable 的抽象方法 run 没有参数，也不返回值。

**2.**　匿名实现类要写方法声明，Lambda 用空圆括号对应无参方法。

**3.**　调用的先后由执行语句决定，普通 run 调用本身不会另开线程。

**语法与用法**

如果某个接口只需要实现一个抽象方法，以前需要写匿名类的方法声明。Lambda 可以把注意力集中在这段具体操作上。

- `Runnable r = new Runnable() { public void run() { System.out.println("Ready"); } };`　传统匿名类实现，Runnable.run 没有参数和返回值。

- `Runnable r = () -> System.out.println("Ready");`　等效任务采用 Lambda，空括号对应无参数。

- `r.run();`　直接运行任务，输出 Ready，仍在当前线程执行。

- `new Thread(r).start();`　若需要新线程才创建 Thread，并调用 start。

**示例**　S5_7_1.java

```java
public class S5_7_1 {
    public static void main(String[] args) {
        // 匿名类完整写出 run 的公开方法体。
        Runnable a = new Runnable() {
            public void run() {
                System.out.println("A");
            }
        };
        // 同样的接口也可以只写动作，空括号仍要保留。
        Runnable b = () -> System.out.println("B");
        // 先执行 b，接着才执行先定义的 a。
        b.run();
        a.run();
    }
}
```

**输出**　`B / A`

run 无参数也无返回值，因此空括号必须写。先调用 b，所以先看到 B。直接调用 run 在当前线程执行。

**自己试**　怎样在同一次调用中打印两行？

**核对**　Runnable r = () -> { System.out.println(1); System.out.println(2); }; 再执行 r.run();。

<a id="sec5_7_2"></a>
### 5.7.2 Lambda 表达式定义

**本节知识点**

**1.**　无参数写空括号，单个推断类型的形参可省括号，多个形参要放在同一对括号内。

**2.**　同一参数表的类型要全部显式写出或全部交给编译器推断。

**3.**　表达式体自动给出值，带花括号且需要结果时每条正常结束的路径都要返回值。

**语法与用法**

Lambda 可以有零个、一个或多个参数，方法的参数类型和返回类型由目标接口约定。语句块写法适合需要先判断再计算的场合。

- `() -> 10`　无参数，表达式结果为 10，适合 Supplier<Integer>。

- `x -> x * 2`　一个推断类型的参数，可省略括号，如 IntUnaryOperator f。f.applyAsInt(4) 为 8。

- `(int a, int b) -> a + b`　多个显式类型参数须写在括号内，不能一半有类型、一半省略类型。

- `(a, b) -> { int sum = a + b; return sum; }`　块状表达式需要明确 return 来符合有返回值的目标接口。

**示例**　S5_7_2.java

```java
import java.util.function.IntBinaryOperator;
import java.util.function.IntSupplier;
import java.util.function.IntUnaryOperator;

public class S5_7_2 {
    public static void main(String[] args) {
        // 不接收参数，每次调用得到整数 0。
        IntSupplier zero = () -> 0;
        // 接收一个整数，表达式的结果直接作为返回值。
        IntUnaryOperator twice = x -> x * 2;
        // 两个输入，方法体有分支，所以用花括号与 return。
        IntBinaryOperator max = (int a,  int b) -> {
            if (a > b) {
                return a;
            }
            return b;
        };
        System.out.println(max.applyAsInt(twice.applyAsInt(3), zero.getAsInt()));
    }
}
```

**输出**　`6`

从内向外读，先得到 6 和 0，再取较大值。写 x -> { x * 2; } 无法返回结果，应改为 x -> x * 2 或 x -> { return x * 2; }。

**自己试**　怎样写一个让整数加 1 的 Lambda？

**核对**　IntUnaryOperator inc = x -> x + 1; 调用 inc.applyAsInt(4) 得 5。

<a id="sec5_7_3"></a>
### 5.7.3 函数式接口

**本节知识点**

**1.**　函数式接口只保留一个需要实现的抽象操作，默认方法、静态方法不计入。

**2.**　@FunctionalInterface 让编译器检查约束，不加也可满足函数式接口条件。

**3.**　Lambda 捕获外部局部变量时，变量必须显式或事实上为 final。

**语法与用法**

函数式接口只有一个需要实现的抽象操作，因此编译器能确定 Lambda 要实现的是哪个方法。它仍可以有默认方法或静态方法。

- `@FunctionalInterface interface Pass { boolean test(int n); }`　注解要求编译器检查接口是否满足条件，test 的参数为 int、返回 boolean。

- `Pass p = n -> n >= 60;`　参数类型由 test 推断，p.test(70) 为 true。

- `default String name() { return "及格线"; }`　若加到 Pass 中，默认方法不增加抽象操作数量。

- `int line = 60; Pass q = n -> n >= line;`　捕获局部变量 line。此后若修改 line，将导致捕获条件不满足而编译失败。

**示例**　S5_7_3.java

```java
public class S5_7_3 {
    @FunctionalInterface
    interface Pass {
        // 这里要求返回真假值，不能只算一个整数。
        boolean test(int score);

        default String label(int n) {
            return test(n) ? "Y" : "N";
        }
    }

    public static void main(String[] args) {
        int line = 60;
        // n 对应 test 的形参，line 来自外层且赋值后未改动。
        Pass p = n -> n >= line;
        // 进入默认方法后会再调用上面的判断规则。
        System.out.println(p.label(59) + p.label(60));
    }
}
```

**输出**　`NY`

label 调用 test，真正判断由 Lambda 完成。若向接口再加一个不同的抽象方法，注解和 Lambda 都会报错。

**自己试**　若把箭头后改成 n + 1，能通过编译吗？

**核对**　不行。n + 1 产生 int，而 test 要求 boolean。改成 n + 1 >= line 才是判断。

<a id="sec5_7_4"></a>
### 5.7.4 预定义函数式接口

**本节知识点**

**1.**　`Supplier<T>` 用 get 提供一个值，不需要输入。`Consumer<T>` 用 accept 接收值并执行动作。

**2.**　`Function<T,R>` 的 apply 把输入 T 转换成结果 R，可前后接不同类型。

**3.**　`Predicate<T>` 的 test 只回答真假。串联多个接口时先核对上一步结果和下一步输入。

**语法与用法**

Java 8 的 java.util.function 包已经定义了许多常用函数式接口。先看操作是否需要输入、是否需要输出，再选接口，避免每次手写接口。

- `Supplier<String> s = () -> "80";`　无参数，返回 T。调用 s.get() 得到字符串 "80"。

- `Consumer<String> c = x -> System.out.println(x);`　接收 T，无返回值。调用 c.accept("80") 输出 80。

- `Function<String, Integer> f = x -> Integer.parseInt(x);`　第一种类型是输入，第二种是返回值。f.apply("80") 得到 Integer 值 80。

- `Predicate<Integer> p = x -> x >= 60;`　接收 T，返回 boolean。p.test(80) 得 true。

- `f.andThen(g) / p.and(q)`　组合函数时 g 接收 f 的输出；组合判断时两个 Predicate 都为 true 才通过。

**示例**　S5_7_4.java

```java
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class S5_7_4 {
    public static void main(String[] args) {
        // 先准备一份带首尾空格的分数字符串。
        Supplier<String> source = () -> " 82 ";
        // 先去空格，再把数字文字转成整数。
        Function<String, Integer> parse = s -> Integer.parseInt(s.trim());
        // 达到 60 就返回 true，决定是否交给输出动作。
        Predicate<Integer> pass = n -> n >= 60;
        // 只负责显示，不需要接收返回值。
        Consumer<Integer> show = n -> System.out.println("PASS " + n);
        int score = parse.apply(source.get());
        if (pass.test(score)) {
            show.accept(score);
        }
    }
}
```

**输出**　`PASS 82`

按 get、apply、test、accept 跟踪。输入换成 59 后不会打印。若要给未通过者也输出结果，在 if 后补 else 分支。

**自己试**　想接收字符串，返回它的长度，用哪个接口？

**核对**　Function<String, Integer> len = s -> s.length(); 然后 int n = len.apply("Java"); 得 4。

| 想做什么 | 接口 | 调用 | 等价写法 |
|---|---|---|---|
| 产生字符串 | Supplier<String> | get() | () -> "82" |
| 字符串转整数 | Function<String,Integer> | apply(s) | Integer::parseInt |
| 判断及格 | Predicate<Integer> | test(n) | n -> n >= 60 |
| 打印一次 | Consumer<Integer> | accept(n) | System.out::println |

<a id="sec5_7_5"></a>
### 5.7.5 双冒号运算

**本节知识点**

**1.**　方法引用把已经存在的方法作为实现交给函数式接口，双冒号后不写调用括号。

**2.**　类名引用静态方法时参数全部传入方法，指定对象时由这个对象执行实例方法。

**3.**　类名引用实例方法时第一个输入充当接收对象，类名后接两个冒号和 new 表示引用构造器。

**语法与用法**

如果 Lambda 只是将输入交给已经存在的方法，方法引用可以简化表达。使用 :: 时不立即调用方法，而是将方法用作目标接口的实现。

- `Function<String, Integer> f = Integer::parseInt;`　静态方法引用，相当于 x -> Integer.parseInt(x)，f.apply("42") 返回 42。

- `Consumer<String> c = System.out::println;`　绑定具体对象的实例方法，相当于 x -> System.out.println(x)。

- `Function<String, Integer> len = String::length;`　未绑定实例方法，传入的第一个对象充当接收者，len.apply("Java") 为 4。

- `Supplier<ArrayList<String>> s = ArrayList::new;`　引用无参构造器，s.get() 时才创建 ArrayList。

- `Integer::parseInt("42")`　错误写法，:: 后面应只有方法名或 new。

**示例**　S5_7_5.java

```java
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Supplier;

public class S5_7_5 {
    public static void main(String[] args) {
        // 相当于把字符串 s 传给 Integer.parseInt(s)。
        Function<String, Integer> parse = Integer::parseInt;
        // 接收对象已确定，等拿到数字再打印。
        Consumer<Integer> print = System.out::println;
        // 传入的字符串本身就是调用 length 的对象。
        Function<String, Integer> length = String::length;
        // 调用 get 时才创建新的缓冲区。
        Supplier<StringBuilder> make = StringBuilder::new;
        StringBuilder b = make.get();
        b.append("42");
        print.accept(parse.apply(b.toString()));
        print.accept(length.apply(b.toString()));
    }
}
```

**输出**　`42 / 2`

String::length 等价于 s -> s.length()。System.out::println 等价于 n -> System.out.println(n)。若编译器提示参数不匹配，先还原成带参数的 Lambda。

**自己试**　String::length 和 "abc".length() 的区别是什么？

**核对**　前者等待以后给它一个字符串，后者立刻算出整数 3。

<a id="sec5_7_6"></a>
### 5.7.6 实用案例 · 清理并排序成绩

**本节知识点**

**1.**　removeIf 接收判断规则，结果为真表示删除该项。

**2.**　sort 需要能比较两个元素的规则，交换比较次序可实现降序。

**3.**　forEach 对剩余元素逐个执行动作。增删前确认列表可以修改长度。

**语法与用法**

清理成绩时先删除不合法的数据，再排序。Lambda 可以把删除条件和排序条件分别交给 List 的方法。

- `scores.removeIf(n -> n < 0 || n > 100)`　遍历并删除不合法元素，返回是否有元素被删除。

- `scores.sort((a, b) -> Integer.compare(b, a))`　按数字从大到小排序，直接改动原 List。

- `scores.forEach(System.out::println)`　按当前列表顺序输出每项。

- `Arrays.asList(...)`　得到固定大小的列表，若需要 removeIf，应先复制到 new ArrayList<>(...)。

**示例**　S5_7_6.java

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.function.Predicate;

public class S5_7_6 {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(Arrays.asList(60, -1, 98, 101, 60));
        Predicate<Integer> invalid = x -> x < 0 || x > 100;
        // 删除负分和超过 100 的值，保留两个 60。
        a.removeIf(invalid);
        // 比较时先放 y，使大分数排到前面。
        a.sort((x, y) -> Integer.compare(y, x));
        // 按排好后的顺序输出，重复分数仍会出现。
        a.forEach(System.out::println);
    }
}
```

**输出**　`98 / 60 / 60`

先删掉 -1 和 101，再排序。若删去外层 new ArrayList，Arrays.asList 返回的定长列表不支持这次删除。试改成只保留及格成绩，并加入 59 验证。

**自己试**　删除不及格以及超过满分的项，怎样写？

**核对**　a.removeIf(x -> x < 60 || x > 100); 真表示应删除，所以别写成 x >= 60。

**自己写一遍**　将按分数降序的匿名比较器改成 Lambda，然后改成 Comparator.reverseOrder()。三次输入 75、90、75，都应输出 90、75、75。若题目明确要求编写实现类，保留类与 compare 方法。

<a id="sec5_8"></a>
## 5.8 Java 类的高级特性

**本节知识点**

**1.**　枚举限制合法状态的范围，泛型限制容器内能保存的类型。

**2.**　列表下标从零开始，add 先增加元素，set 才能替换已有位置。

**3.**　读回元素时保留具体类型，编译器能检查不合法的写入。

**语法与用法**

高级类特性帮助我们写更通用、类型更明确的程序。泛型限制数据类型，枚举限制允许的固定取值，注解为编译器或框架提供信息。

- `List<String> names = new ArrayList<>();`　限定存放字符串，减少错误强制转换。

- `enum Level { A, B, C }`　定义只能从这些常量中取值的枚举类型。

- `@Override`　检查方法是否正确重写父类或接口方法。

- `@SuppressWarnings("unchecked")`　只抑制指定警告，不会消除代码实际的类型不安全问题。

**示例**　S5_8.java

```java
import java.util.ArrayList;
import java.util.List;

public class S5_8 {
    enum State {
        WAIT,
        DONE;
    }

    public static void main(String[] args) {
        // 列表每项只能存 State 类型的状态或 null。
        List<State> tasks = new ArrayList<>();
        tasks.add(State.WAIT);
        // 第一项从等待改为完成，列表长度不变。
        tasks.set(0, State.DONE);
        System.out.println(tasks.get(0));
    }
}
```

**输出**　`DONE`

tasks.add("DONE") 传入的是字符串，与 State 不是同一种类型，编译时就会被拦下。

**自己试**　若删去 add，直接 set(0, ...) 会怎样？

**核对**　列表还没有第 0 项，会出现下标越界。

<a id="sec5_8_1"></a>
### 5.8.1 泛型

**本节知识点**

**1.**　类型参数 T 在类声明处定义，字段、形参、方法结果可复用同一类型。

**2.**　泛型方法在返回类型之前单独声明类型参数，静态方法不能直接借用类的 T。

**3.**　泛型实参使用引用类型，整数使用 Integer，构造时可用空尖括号推断。

**语法与用法**

泛型允许类或方法在定义时使用类型参数，使用时再确定实际类型，例如同一个 Box 可保存 String 或 Integer。

- `class Box<T> { T value; }`　T 是类型参数，类体可以用它声明字段、参数和返回类型。

- `Box<String> b = new Box<>();`　创建 Box<String>，此处 T 为 String。b.value = "Java" 合法，赋整数不合法。

- `static <T> T identity(T x) { return x; }`　泛型方法的类型参数写在返回类型前。

- `List<? extends Number> nums`　可读取为 Number 的某类列表，通常不能向其中加入具体 Number 子类实例。

- `Box<int>`　错误，泛型参数必须是引用类型，使用 Box<Integer>。

**示例**　S5_8_1.java

```java
import java.util.Arrays;
import java.util.List;

public class S5_8_1 {
    static class Box<T> {
        // T 是待确定的类型，创建 Box 时再决定。
        private T value;

        Box(T v) {
            value = v;
        }

        T get() {
            return value;
        }
    }

    // 这个 T 由方法自己声明，与上面 Box 的 T 彼此独立。
    static <T>T first(List<T> a) {
        return a.get(0);
    }

    public static void main(String[] args) {
        // 把 T 确定为 Integer，取回时不必再强制转换。
        Box<Integer> b = new Box<>(8);
        System.out.println(b.get() + first(Arrays.asList(2, 5)));
    }
}
```

**输出**　`10`

get 返回 Integer，运算时自动拆箱。List<Integer> 不能直接赋给 List<Number>。仅读数值可接收 List<? extends Number>。

**自己试**　把字符串装进 Box 再取出来怎样写？

**核对**　Box<String> b = new Box<>("Li"); String s = b.get();。尖括号里不能写 int，要用 Integer。

<a id="sec5_8_4"></a>
### 5.8.4 实用案例 · 泛型成绩册 【标记存疑，保留】

**本节知识点**

**1.**　`List<Integer>` 不能直接赋给 `List<Number>`，泛型参数默认不随继承关系变化。

**2.**　上界通配符表示某一种未知的 Number 子类型，读取时可统一看成 Number。

**3.**　具体元素类型未知时不能随意写入数值，求和可通过 doubleValue 统一转换。

**语法与用法**

泛型成绩册将“保存某种成绩数据”和“对数据执行某个规则”分开。可通过 T 限定成绩册存储的实际类型。

- `class GradeBook<T> { List<T> grades = new ArrayList<>(); }`　字段保存该类型的列表。

- `void add(T grade) { grades.add(grade); }`　只能加入和本成绩册类型匹配的数据。

- `GradeBook<Integer> book = new GradeBook<>();`　创建整型成绩册，book.add(85) 可用。

- `T get(int i)`　按下标取出成绩，调用方不必手工强制转换为 Integer。

**示例**　S5_8_4.java

```java
import java.util.Arrays;
import java.util.List;

public class S5_8_4 {
    // 同一方法可以接收存整数或存小数的列表。
    static double sum(List<? extends Number> a) {
        double total = 0;
        for (Number x : a) {
            // 用共同的数值转换方法取出小数，再加入总和。
            total += x.doubleValue();
        }
        return total;
    }

    public static void main(String[] args) {
        System.out.println(sum(Arrays.asList(3, 5)));
        System.out.println(sum(Arrays.asList(2.5, 3.0)));
    }
}
```

**输出**　`8.0 / 5.5`

方法无法确定列表的具体元素类型，不能随意 add(1)。若任务只要求向容器写入整数，可考虑 List<? super Integer>。

**自己试**　可以把 List<String> 交给 sum 吗？

**核对**　不能。字符串没有继承 Number，哪怕里面只有数字字符。

<a id="sec5_8_5"></a>
### 5.8.5 枚举类型

**本节知识点**

**1.**　enum 把一组有限的常量定义成独立类型，常量可将参数传给枚举构造器。

**2.**　valueOf 按完全一致的常量名查找，大小写不同会失败。

**3.**　switch 的 case 直接写枚举常量名，break 结束当前分支。

**语法与用法**

枚举适合表示固定的取值集合，如星期、成绩档位或工作状态。比用任意字符串保存状态更容易把输入错误挡在类型边界。

- `enum Level { A, B, C }`　定义 3 个固定的枚举常量。

- `Level x = Level.A;`　将 A 常量赋给枚举变量。

- `Level.valueOf("B")`　根据名称查找，返回 Level.B；找不到时抛出 IllegalArgumentException。

- `Level.values()`　返回全部常量的数组，可供增强 for 遍历。

- `switch (x) { case A: ... }`　在 switch 中使用枚举时，case 写常量名。

**示例**　S5_8_5.java

```java
public class S5_8_5 {
    enum Grade {
        PASS(60),
        // 创建 GOOD 时把 80 交给枚举构造器。
        GOOD(80);
        final int line;

        Grade(int n) {
            line = n;
        }
    }

    public static void main(String[] args) {
        // 把名称转回枚举值，随后按该值匹配分支。
        Grade g = Grade.valueOf("GOOD");
        switch (g) {
            case GOOD:
                System.out.println(g.line);
                break;

            default:
                System.out.println(60);
        }
    }
}
```

**输出**　`80`

改成小写 good 会抛出 IllegalArgumentException。常量列表后还有成员时要用分号结束列表。

**自己试**　如何新增及格线 90 的 EXCELLENT？

**核对**　把常量列表末尾改成 GOOD(80), EXCELLENT(90);。若需要单独处理，再补 case EXCELLENT 分支。

<a id="sec5_8_6"></a>
### 5.8.6 Java 注解

**本节知识点**

**1.**　注解用 @ 标注类或成员，提供给编译器和工具的附加信息。

**2.**　@Override 用于核对方法是否真正覆盖或实现了上层声明。

**3.**　@Deprecated 标出不再建议使用的成员，已有代码仍可能调用它。

**语法与用法**

注解是附着在类、方法等程序元素上的额外信息。某些注解会触发编译检查，某些可以在运行时由反射读取。

- `@Override`　检查方法确实覆盖父类或接口的声明。

- `@Deprecated`　标明某个 API 已不建议使用，调用者可能收到编译警告。

- `@interface Note { String value(); }`　声明一个自定义注解类型，value 是注解元素。

- `@Note("复习")`　为 value 提供字符串值。若希望运行时反射获取，还需用 @Retention(RetentionPolicy.RUNTIME)。

**示例**　S5_8_6.java

```java
public class S5_8_6 {
    static class Card {
        // 旧方法仍在类中，新代码应优先使用替代方法。
        @Deprecated
        String oldName() {
            return "old";
        }

        // 方法必须与 Object 中无参的 toString 匹配。
        @Override
        public String toString() {
            return "Card";
        }
    }

    public static void main(String[] args) {
        System.out.println(new Card());
    }
}
```

**输出**　`Card`

println 调用对象的 toString。把方法拼成 tostring 并保留 @Override，会在编译阶段发现大小写错误。

**自己试**　为何写成 toString(int n) 就会报错？

**核对**　多了一个参数以后不再匹配 Object 的无参方法，@Override 会指出这一点。

**完整实操　AdvancedMini（ch05） [CH05-06]**

**任务**　用泛型保存字符串，调用内部类、Lambda、方法引用、枚举、@Override。

**从零实现：** 先定义 Box<T>，创建 Box<String>；创建外部实例后 new Inner；定义 Predicate 的 test 和 Function 的 apply。方法引用 String::length 相当于 s->s.length()。

**边界和验收：** Box<Integer> 不接受字符串；成员内部类要求外部对象，Nested 不要求。

**文件：** `ch05/AdvancedMini.java`，在该目录执行 `javac -encoding UTF-8 AdvancedMini.java`，再执行 `java AdvancedMini`。

输入：
```text
（无输入）
```
输出：
```text
Java 4
10 20
anonymous
PASS
```

```java
import java.util.function.*;

public class AdvancedMini {
    // 用有限个常量表示允许的状态。
    enum Level {
        PASS,
        FAIL;
    }

    static class Box<T> {
        private T value;

        Box(T v) {
            value = v;
        }

        T get() {
            return value;
        }
    }
    private int base = 10;

    class Inner {
        int value() {
            return base;
        }
    }

    static class Nested {
        int value() {
            return 20;
        }
    }

    public static void main(String[] args) {
        AdvancedMini outer = new AdvancedMini();
        Box<String> box = new Box<>("Java");
        Predicate<Integer> pass = x -> x >= 60;
        Function<String, Integer> length = String::length;
        Runnable action = new Runnable() {
            @Override
            public void run() {
                System.out.println("anonymous");
            }
        };
        Level level = pass.test(80) ? Level.PASS : Level.FAIL;
        System.out.println(box.get() + " " + length.apply(box.get()));
        System.out.println(outer.new Inner().value() + " " + new Nested().value());
        action.run();
        System.out.println(level);
    }
}
```

<a id="sec5_9"></a>
## 5.9 继承与高级特性实训任务

**本节知识点**

**1.**　用枚举表达有限结果比随手拼写状态文字更容易检查。

**2.**　对象数组可传入逆序比较器，让高分排在前面。

**3.**　函数式接口明确输入是整数、输出是等级，条件表达式的两个结果必须能转换为目标类型。

**语法与用法**

继承、接口和多态的综合题通常先定义契约，再写多种具体类，最后统一处理。排序和过滤则在数据集合上单独完成。

- `interface Pay { int pay(); }`　提取统一的工资或费用计算方法。

- `class A implements Pay / class B implements Pay`　分别实现不同规则。

- `List<Pay> items = new ArrayList<>();`　统一存储各种实现对象。

- `for (Pay p : items) { total += p.pay(); }`　按实际对象的算法求结果并累计；用至少两种类型的样例核对。

**示例**　S5_9.java

```java
import java.util.Arrays;
import java.util.Comparator;
import java.util.function.Function;

public class S5_9 {
    enum Level {
        PASS,
        FAIL;
    }

    public static void main(String[] args) {
        Integer[] a = {59, 80, 60};
        // 先改变数组内的分数顺序，不改变每个分数本身。
        Arrays.sort(a, Comparator.reverseOrder());
        // 条件成立选 PASS，否则选 FAIL，两者都是 Level。
        Function<Integer, Level> grade = n -> n >= 60 ? Level.PASS : Level.FAIL;
        for (int n : a) {
            System.out.println(n + " " + grade.apply(n));
        }
    }
}
```

**输出**　`80 PASS / 60 PASS / 59 FAIL`

改成优秀、及格和不及格三档，分别验证 59、60、79、80。先独立写判断，再接上排序。

**自己试**　能把 Level.FAIL 换成 "FAIL" 吗？

**核对**　不能。双引号产生 String，接口规定两条分支都必须交回 Level。

## 易混概念对照

| 重载 | 重写 |
|---|---|
| 同名不同参数；编译期选定 | 父子类同签名；运行时实例方法动态绑定 |
| 抽象类 | 接口 |
| 可有实例字段和构造器；单继承 | 描述能力；可多实现；实现方法 public |

## 跟做和独立练习（自编，先不看附录）

### 5-A 跟做题：BonusDemo [CH05-03]
输入类型和整数 n（0～10000）。F 输出 n，H 输出 n × 20，B 输出 n × 30。非法输入输出 INVALID。独立文件中定义接口及三个实现类。

**动手顺序**　先声明 Pay 接口，再分别写三种 pay()。在 main 中按类型创建对象，最后统一调用 pay()。用同一个 n 比较三种结果。　[对照完整代码](#ans5a)

样例 1：输入
```text
B 2
```
预期输出
```text
60
```

样例 2：输入
```text
X 1
```
预期输出
```text
INVALID
```

样例 3：输入
```text
H 0
```
预期输出
```text
0
```

### 5-B 独立题：ShapeDemo [CH05-04]
接口 Area 定义 double area()；矩形和圆实现。输入 R 宽 高或 C 半径（正实数），输出面积两位小数（PI 用 Math.PI）；非法输入 INVALID。

[对照完整代码](#ans5b)

样例 1：输入
```text
R 2 3
```
预期输出
```text
6.00
```

样例 2：输入
```text
C 1
```
预期输出
```text
3.14
```

样例 3：输入
```text
C 0
```
预期输出
```text
INVALID
```

**章末自查**　不看示例写出成员类和静态嵌套类的两种创建语句。再把匿名比较器改成 Lambda。

- [ ] 已独立完成两道题并核对边界结果。

[返回目录](#toc)

<a id="ch6"></a>
# 第 6 章 Java 标准类库

能清洗字符串、拼接文本、统计词频、集合去重与排序，能用日期、数学及包装类 API。

<a id="sec6_1"></a>
## 6.1 简介

**本节知识点**

**1.**　类库按包组织，java.lang 中的 String 与 Math 可直接使用。

**2.**　实例方法从具体对象取数据，静态方法用类名调用。

**3.**　读方法时先确定输入和返回类型，再决定怎样保存结果。

**语法与用法**

Java 类库预先实现了许多通用功能，使用时主要解决三个问题：类属于哪个包、方法需要哪些参数、调用后返回什么数据。

- `import java.util.ArrayList;`　导入集合类。

- `Math.abs(-7)`　静态方法，用类名调用，返回整数 7。

- `"Java".length()`　实例方法，从这个字符串对象取得长度 4。

- `int n = "Java".length();`　将返回的整数保存下来，供后续循环或判断使用。

**示例**　S6_1.java

```java
public class S6_1 {
    public static void main(String[] args) {
        String s = "java";
        // 计算字符串长度，结果是整数 4。
        int n = s.length();
        // 取 4 与 3 中较大的值，不必创建 Math 对象。
        System.out.println(Math.max(n, 3));
    }
}
```

**输出**　`4`

length() 从字符串对象取得 4，Math.max 接收两个 int。数组取长度写 a.length，没有括号。

**自己试**　如何得到末尾字符的位置？

**核对**　写 s.length() - 1，非空时才有末尾字符。

<a id="sec6_2"></a>
## 6.2 字符串类 【重点】

**本节知识点**

**1.**　String 表示不可变文字，拼接、替换均需使用返回值。

**2.**　StringBuffer 保存可变字符序列，能够在同一对象上追加、插入和删除。

**3.**　固定文字优先用 String，循环修改可用缓冲区，结束后再转成 String。

**语法与用法**

String、StringBuffer 是两种常用的字符串表示。String 的内容一旦构造就不能改变，修改方法返回新的 String；StringBuffer 中的字符序列可以原地修改。

- `String s = "Java";`　保存固定字符串。

- `s = s + "8";`　产生新的字符串并让 s 指向它，旧字符串内容不变。

- `StringBuffer b = new StringBuffer("Java");`　创建可以修改的缓冲区。

- `b.append("8");`　修改 b 的字符序列；b.toString() 得到字符串 "Java8"。

**示例**　S6_2.java

```java
public class S6_2 {
    public static void main(String[] args) {
        String s = "A";
        // 返回新串 AB，但这行没有把它赋回 s。
        s.concat("B");
        StringBuffer b = new StringBuffer("A");
        // 直接改变 b 的内容，所以最后能看到 AB。
        b.append("B");
        System.out.println(s + " " + b);
    }
}
```

**输出**　`A AB`

写 s = s.concat("B") 后，两边都显示 AB。忽略返回值是 String 题常见失分点。

**自己试**　让 s 也变为 AB 怎么写？

**核对**　s = s.concat("B");

<a id="sec6_2_1"></a>
### 6.2.1 String 类 【重点】

**本节知识点**

**1.**　length() 返回 UTF-16 代码单元数，charAt(i) 按从 0 开始的下标取一个 char。

**2.**　indexOf 找不到时返回 -1。substring 的起点包含在内，终点不包含在内，省略终点就取到末尾。

**3.**　trim 处理首尾空白，equals 比较文字内容，== 对引用比较对象身份。

**语法与用法**

String 的实例方法都作用于调用它的字符串。下标从 0 开始，很多方法返回新字符串或数值，需要根据返回类型接收。下面统一以 s = "Java" 为例。

- `int length()`　s.length() 为 4；最后一个合法下标为 3。

- `char charAt(int index)`　s.charAt(1) 得到字符 'a'；s.charAt(4) 越界。

- `int indexOf(String str)`　s.indexOf("a") 返回第一个匹配的下标 1，s.indexOf("z") 返回 -1。lastIndexOf("a") 返回 3。

- `String substring(int beginIndex, int endIndex)`　s.substring(1, 3) 得到 "av"，下标 1 包含、3 不包含；s.substring(2) 得 "va"。

- `boolean equals(Object another)`　s.equals("Java") 得 true；equalsIgnoreCase("java") 也为 true。比较内容不要依赖 ==。

- `String trim() / toLowerCase()`　" Java ".trim() 得 "Java"，s.toLowerCase(Locale.ROOT) 得 "java"，原对象内容不变。

- `String replace(CharSequence target, CharSequence replacement)`　s.replace("a", "o") 得 "Jovo"；使用返回值才能保存修改结果。

**示例**　S6_2_1.java

```java
public class S6_2_1 {
    public static void main(String[] args) {
        String s = " Li:90 ".trim();
        // 去掉首尾空格后，L 在 0、i 在 1、冒号在 2。
        int k = s.indexOf(':');
        if (k >= 0) {
            // 取下标 0 和 1 的字符，停在冒号之前。
            String name = s.substring(0, k);
            // 跳过冒号，从下标 3 一直取到末尾，分数仍是字符串。
            String score = s.substring(k + 1);
            System.out.println(name.equals("Li") + " " + score + " " + name.charAt(0));
        }
    }
}
```

**输出**　`true 90 L`

冒号下标为 2，substring(0,2) 只取 L 和 i。找不到时 k 为 -1，必须先判断。可再测空姓名，调用 charAt 前要检查 isEmpty()。

**自己试**　把 "Li:90" 改成 "Wu:8"，分数仍从哪儿取？

**核对**　s.substring(k + 1) 得到字符串 "8"。要加分先转成整数。

<a id="sec6_2_2"></a>
### 6.2.2 StringBuffer 类 【重点】

**本节知识点**

**1.**　append 追加到末尾，insert 按下标插到原字符之前。

**2.**　delete 与 replace 都按左闭右开区间修改，之前的操作会改变后续下标。

**3.**　reverse 改变字符顺序，toString 取得当前文字内容。

**语法与用法**

StringBuffer 适合一边计算一边增删字符，返回值通常是当前缓冲区本身。下面每行用法都从新的 StringBuffer("Java") 开始理解。

- `append("8")`　在末尾追加，得到 Java8。也可传 int 或 char。

- `insert(1, "X")`　在原下标 1 的字符前插入，得到 JXava。

- `delete(1, 3)`　删除下标 1、2，得到 Ja；end 位置不删除。

- `replace(1, 3, "OO")`　替换下标 1、2，得到 JOOa。

- `reverse()`　将当前字符序列倒序，得到 avaJ。

- `toString()`　返回当前内容的 String；length() 返回当前长度，capacity() 返回可用缓冲容量。

**示例**　S6_2_2.java

```java
public class S6_2_2 {
    public static void main(String[] args) {
        StringBuffer b = new StringBuffer("ac");
        // 先把 ac 变成 abc，再在末尾追加感叹号。
        b.insert(1, "b").append("!");
        // 去掉下标 3 的感叹号，终点 4 不参与删除。
        b.delete(3, 4);
        b.replace(0, 1, "A");
        System.out.println(b.reverse().toString());
    }
}
```

**输出**　`cbA`

依次得到 abc!、abc、Abc、cbA。每次修改后下标可能改变。清空可用 setLength(0)，长度与容量不能混用。

**自己试**　只删除第一个字符怎么写？

**核对**　b.delete(0, 1);

**完整实操　BufferMini [CH06-02]**

StringBuffer 动手：输入一行，反转它并输出长度；空行长度 0。再把 append 改为 insert。

- 文件：[ch06/BufferMini.java](ch06/BufferMini.java)；工作目录：`ch06`；入口：`BufferMini`。
- 编译：`javac -encoding UTF-8 -d . BufferMini.java`；运行：`java BufferMini`。

```java
import java.util.Scanner;

public class BufferMini {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        // 用可变缓冲区保存连续修改的结果。
        StringBuffer b = new StringBuffer(in.hasNextLine() ? in.nextLine() : "");
        System.out.println(b.reverse().toString());
        System.out.println(b.length());
    }
}
```

样例 1：输入
```text
abc
```
预期输出
```text
cba
3
```

样例 2：输入
```text
（空行）
```
预期输出（第一行为空，第二行是 0）
```text

0
```

<a id="sec6_2_3"></a>
### 6.2.3 正则表达式 【重点】

**本节知识点**

**1.**　Java 先解释字符串的转义，正则引擎再解释模式。匹配普通句点时要先转义。

**2.**　字符组表示一位候选字符，{2} 限定恰好两次，+ 代表至少一次。

**3.**　matches 检查整串，split 按模式切分，replaceAll 替换全部匹配片段。

**语法与用法**

正则表达式用于定义文字的匹配规则，例如数字、指定长度、空白或重复情况。Java 字符串中的反斜杠先经过编译器处理，所以正则中的反斜杠在源码往往写两次。

- `[A-Z] / [0-9]`　字符组匹配一个候选字符；"A".matches("[A-Z]") 为 true。

- `[0-9]{2} / [0-9]+`　分别匹配两位数字、一位及以上数字；"12".matches("[0-9]{2}") 为 true。

- `\\d / \\s+`　源码字符串中 "\\d" 表示一个数字匹配，"\\s+" 表示连续空白。

- `s.matches(regex)`　返回整串是否符合模式，例如 "123".matches("[0-9]+") 为 true。

- `"a b  c".split("\\s+")`　返回 String[] {"a","b","c"}；默认 split 会丢弃尾部空串。

- `"a1b2".replaceAll("[0-9]", "*")`　返回 "a*b*"；若要替换普通文字直接用 replace。

**示例**　S6_2_3.java

```java
public class S6_2_3 {
    public static void main(String[] args) {
        String s = "A12.B03.";
        // 字符串里的两个反斜杠传给正则后只剩一个，负数保留末尾空串。
        String[] a = s.split("\\.", -1);
        System.out.println(a.length);
        // 要求首位是大写字母，后面紧跟两位数字。
        System.out.println(a[0].matches("[A-Z]\\d{2}"));
        // 连续数字合并成一个匹配片段，每段替换为一个星号。
        System.out.println(s.replaceAll("\\d+", "*"));
    }
}
```

**输出**　`3 / true / A*.B*.`

split 的第二个参数 -1 保留末尾空字段。replaceAll 按正则找目标，若只想替换字面文本用 replace。

**自己试**　末尾那个点后面没有字，a[2] 是什么？

**核对**　空串 ""，它也占一个数组位置。

<a id="sec6_2_4"></a>
### 6.2.4 实用案例：使用正则表达式检查 IP 地址 【重点】

**本节知识点**

**1.**　检查 IPv4 时要同时验证段数、每段的写法和数值范围。

**2.**　保留空段才能发现连续分隔符或尾部缺失，数组长度用 length 字段读取。

**3.**　本题允许单独的 0，拒绝多位数的前导零，转换前把长度限制在三位以内。

**语法与用法**

IPv4 文字通常由四段十进制数字构成，每段为 0 到 255。此题还约定多位数字不能以 0 开头，因此不能仅检查字符是否是数字。

- `String[] parts = ip.split("\\.", -1);`　点号用正则转义，-1 保留末尾空段。输入 "1.2.3." 得到四段，最后一段为空。

- `parts.length == 4`　必须恰有四段。

- `part.matches("0|[1-9][0-9]{0,2}")`　允许单独的零或 1～3 位无前导零整数。

- `int n = Integer.parseInt(part);`　通过格式校验后才转换。

- `n <= 255`　检查每段上限；"256.1.2.3" 不合法。

**示例**　S6_2_4.java

```java
public class S6_2_4 {
    static boolean ok(String ip) {
        String[] a = ip.split("\\.", -1);
        // 段数不是 4 就立即结束整个方法。
        if (a.length != 4) {
            return false;
        }
        for (String s : a) {
            // 竖线两侧任选其一，单个 0 或非零开头的一至三位数。
            if (!s.matches("0|[1-9][0-9]{0,2}")) {
                return false;
            }
            // 格式合格才转整数，256 即使是三位数也会被拒绝。
            if (Integer.parseInt(s) > 255) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(ok("0.1.2.255"));
        System.out.println(ok("1.2.3.256"));
        System.out.println(ok("1.2.3."));
    }
}
```

**输出**　`true / false / false`

本题约定拒绝 01。再测连续两个点、空字符串和负数，均应返回 false。

**自己试**　为什么 return true 要在循环后？

**核对**　写在循环内会在第一段合格时提前结束，漏掉后面三段。

**完整实操　StringIP（ch06） [CH06-05]**

**任务：** 6.2：校验 IPv4，每段 0–255、多位数不允许前导零，随后反转字符串。

**从零实现：** 先定义一段的正则，利用 \. 匹配字面点号，重复三段；matches 匹配整个字符串。StringBuffer.reverse 原地改缓冲区。

**边界和验收：** 256 超范围；空输入非法；只用 \d{1,3} 不够，因为允许 999。

**文件：** `ch06/StringIP.java`，在该目录执行 `javac -encoding UTF-8 StringIP.java`，再执行 `java StringIP`。

输入：
```text
192.168.1.1
```
输出：
```text
VALID
1.1.861.291
```
输入：
```text
256.0.0.1
```
输出：
```text
INVALID
1.0.0.652
```
输入：
```text
（无输入）
```
输出：
```text
INVALID
```

```java
import java.util.Scanner;

public class StringIP {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String ip = in.hasNextLine() ? in.nextLine().trim() : "";
        // 把 0 到 255 拆成不同区间，再用相同规则检查四段地址。
        String octet = "(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])";
        boolean ok = ip.matches(octet + "(\\." + octet + "){3}");
        System.out.println(ok ? "VALID" : "INVALID");
        System.out.println(new StringBuffer(ip).reverse());
    }
}
```

<a id="sec6_3"></a>
## 6.3 数据类型包装器类

**本节知识点**

**1.**　基本类型直接存值，包装类让这些值能用于要求对象的场合。

**2.**　int 转 Integer 称为装箱，反向取出基本值称为拆箱。

**3.**　泛型类型参数要写包装类，值为 null 的包装对象不能自动拆箱。

**语法与用法**

基本类型用于保存简单数值，包装类把它们表现为可作为对象使用的值。集合和泛型只能使用引用类型，因此需要 Integer 等包装类。

- `Integer n = 42;`　自动装箱，编译器进行基本值到包装对象的转换。

- `int x = n;`　自动拆箱，得到 int 42。

- `List<Integer> nums = new ArrayList<>();`　可以存放整型包装对象；nums.add(5) 可自动装箱。

- `Integer n = null; int x = n;`　null 不代表 0，自动拆箱会抛出 NullPointerException。

**示例**　S6_3.java

```java
import java.util.ArrayList;
import java.util.List;

public class S6_3 {
    public static void main(String[] args) {
        // 编译器把整数 8 包成 Integer。
        Integer n = 8;
        int m = n;
        List<Integer> scores = new ArrayList<>();
        scores.add(m);
        // 取出 Integer 后先拆箱，再执行整数加法。
        System.out.println(scores.get(0) + 2);
    }
}
```

**输出**　`10`

把 n 改成 null，执行 int m = n 时就会抛出异常，还没走到集合操作。

**自己试**　能写 List<int> 吗？

**核对**　不能，写 List<Integer>。

<a id="sec6_3_1"></a>
### 6.3.1 整型包装器类

**本节知识点**

**1.**　valueOf 返回包装对象，parseInt 返回基本类型 int。

**2.**　比较两个 Integer 的数值可用 equals，不能依赖对象缓存和双等号。

**3.**　compare 按小于、等于、大于分别给出负数、零、正数。

**语法与用法**

Integer 除了包装 int，还提供数字字符串的转换、数值比较和取值范围等静态方法。选择方法时看需要的结果是基本类型还是对象。

- `int parseInt(String s)`　Integer.parseInt("42") 返回 int 42，非法格式抛出 NumberFormatException。

- `Integer valueOf(String s)`　Integer.valueOf("42") 返回 Integer 对象。

- `int intValue()`　若 n 是 Integer，n.intValue() 得到 int 基本值。

- `Integer.compare(3, 5)`　返回负数，比较两个 int；相等返回 0，前者较大返回正数。

- `Integer.MAX_VALUE / MIN_VALUE`　int 的最大最小值；Integer 对象数值比较使用 equals。

**示例**　S6_3_1.java

```java
public class S6_3_1 {
    public static void main(String[] args) {
        Integer a = Integer.valueOf("200");
        Integer b = Integer.valueOf("200");
        // 两个对象保存的数值都是 200。
        System.out.println(a.equals(b));
        // 左边的 200 较大，比较结果为正。
        System.out.println(Integer.compare(a, 199) > 0);
    }
}
```

**输出**　`true / true`

即使某些小整数的引用相同，也别用 == 判断两个 Integer 的数值是否相等。

**自己试**　相等时 compare 返回什么？

**核对**　整数 0，判断要写 == 0。

<a id="sec6_3_2"></a>
### 6.3.2 实用案例：字符串和数字的相互转换

**本节知识点**

**1.**　转换前先去掉首尾多余空白，非法数字会引发 NumberFormatException。

**2.**　parseInt 默认按十进制解释，也可用第二个参数指定进制。

**3.**　String.valueOf 把数值转为文字，加号遇到字符串会改做拼接。

**语法与用法**

输入通常先得到文字，数学计算前需要解析成数字。计算结果用于显示或拼接时，可以转回文字。

- `int n = Integer.parseInt(" 42 ".trim());`　去掉首尾空白后解析得到 42。

- `Integer.parseInt("101", 2)`　按二进制解析得到十进制 5。

- `double d = Double.parseDouble("2.5");`　解析浮点数 2.5。

- `String s = String.valueOf(42);`　将数值变成字符串 "42"。

- `"" + 2 + 3 / "" + (2 + 3)`　分别得到 "23" 与 "5"，注意运算顺序。

**示例**　S6_3_2.java

```java
public class S6_3_2 {
    public static void main(String[] args) {
        String s = " 007 ";
        // 去掉空格后把 007 按十进制读成 7。
        int n = Integer.parseInt(s.trim());
        // 先加到 8，再转成文字，后面拼 0 得到 80。
        String next = String.valueOf(n + 1);
        System.out.println(next + "0");
        // 按二进制计算，结果是 4 加 1。
        System.out.println(Integer.parseInt("101", 2));
    }
}
```

**输出**　`80 / 5`

第一行先算出 8，随后拼接字符 0。第二行按二进制解释。空串和越界整数都可能导致 NumberFormatException。

**自己试**　为什么 next + "0" 得到 80？

**核对**　next 是字符串 "8"，加号做拼接。

<a id="sec6_4"></a>
## 6.4 System 类的使用

**本节知识点**

**1.**　System.in 提供标准输入，System.out 与 System.err 分别用于普通输出和错误输出。

**2.**　print 保持当前位置，println 打印后另起一行。

**3.**　lineSeparator 返回当前系统采用的换行符。

**语法与用法**

System 是 java.lang 中的系统工具类。它提供标准输入、输出及一些静态系统操作，无需创建 System 实例。

- `System.in`　当前标准输入流，Scanner 可包装它读取键盘输入。

- `System.out.print("A")`　在当前位置输出 A，不自动换行。

- `System.out.println("B")`　输出 B 后换行；接着上例输出形成 AB。

- `System.err.println("ERROR")`　打印错误信息到标准错误流。System.lineSeparator() 返回系统换行字符串。

**示例**　S6_4.java

```java
public class S6_4 {
    public static void main(String[] args) {
        // 在两个字母中间插入一次换行。
        String two = "A" + System.lineSeparator() + "B";
        // 文字内部已有换行，print 本身不再额外换行。
        System.out.print(two);
    }
}
```

**输出**　`A / B`

print 不会再加换行，println 会。题目按行判分时，先看字符串本身是否已带换行。

**自己试**　如何在 B 后也换行？

**核对**　改成 System.out.println(two);

<a id="sec6_4_1"></a>
### 6.4.1 记录程序执行的时间

**本节知识点**

**1.**　nanoTime 适合测量两个时刻之间的间隔，不能当作日历时间。

**2.**　时间读数用 long 保存，结束读数减开始读数得到纳秒差。

**3.**　测量范围由两次读数的位置决定，循环初始化只执行一次。

**语法与用法**

测量程序耗时应在待测代码前后各读取一次计时值，再作差。避免直接用某个计时值当作日期。

- `long start = System.nanoTime();`　记下测量开始的读数，单位为纳秒。

- `long elapsed = System.nanoTime() - start;`　差值是过去的纳秒数。

- `double ms = elapsed / 1_000_000.0;`　换算为毫秒并保留小数。

- `System.currentTimeMillis()`　返回自 1970-01-01T00:00:00Z 起的毫秒数；适合记录时间点，测耗时优先 nanoTime。

**示例**　S6_4_1.java

```java
public class S6_4_1 {
    public static void main(String[] args) {
        // 在运算前先读一次时钟。
        long start = System.nanoTime();
        int sum = 0;
        for (int i = 1; i <= 100; i++) {
            sum += i;
        }
        // 第二次读数减去第一次，得到这段运算经过的时间。
        long elapsed = System.nanoTime() - start;
        System.out.println(sum + " " + (elapsed >= 0));
    }
}
```

**输出**　`5050 true`

若要显示毫秒，计算 elapsed / 1000000.0。单次运行会受预热和调度影响，所以示例只检查差值的符号。

**自己试**　想累计 1 到 99 要改哪里？

**核对**　将 i <= 100 改为 i < 100。

<a id="sec6_4_2"></a>
### 6.4.2 复制数组

**本节知识点**

**1.**　arraycopy 的五个参数依次是源数组、源起点、目标数组、目标起点和元素个数。

**2.**　起点从 0 计算，两侧起点加个数都不能超过各自长度。

**3.**　复制覆盖现有位置，不会自动扩容。对象数组复制的是引用值。

**语法与用法**

System.arraycopy 可以把数组中的连续元素复制到另一数组指定位置。目标数组必须已经存在且有足够空间。

- `System.arraycopy(src, from, dest, to, count)`　依次是源数组、源起点、目标数组、目标起点和元素数。

- `int[] src = {1,2,3,4}; int[] dest = new int[4];`　准备源数组及初值全为 0 的目标数组。

- `System.arraycopy(src, 1, dest, 0, 2);`　复制 2、3 到目标下标 0、1，结果 [2,3,0,0]。

- `System.arraycopy(src, 3, dest, 0, 2);`　源起点加长度越界，会抛出异常。对象数组复制的是引用而非对象本身。

**示例**　S6_4_2.java

```java
import java.util.Arrays;

public class S6_4_2 {
    public static void main(String[] args) {
        int[] src = {2, 4, 6, 8};
        // 先准备四个位置，初始值全为 0。
        int[] dst = new int[4];
        // 从源的下标 1 取 4 和 6，写到目标的下标 2 和 3。
        System.arraycopy(src, 1, dst, 2, 2);
        System.out.println(Arrays.toString(dst));
    }
}
```

**输出**　`[0, 0, 4, 6]`

从下标 1 连取两项，写入下标 2、3。若最后一个参数改成 3，目标数组就放不下了。对象数组只复制引用。

**自己试**　从 dst[3] 开始还可放几个？

**核对**　只能放 1 个，合法下标到 3 为止。

<a id="sec6_5"></a>
## 6.5 Math 和 Random 类的使用

**本节知识点**

**1.**　Math 提供静态数值运算，Random 对象保存随机序列的状态。

**2.**　固定种子并保持相同的调用顺序，可重现练习结果。

**3.**　nextInt(bound) 取 0 到上界之前的整数，上界必须为正。

**语法与用法**

Math 是数值计算工具类，Random 是维护伪随机序列的对象。计算公式使用 Math 的静态方法，需要随机选择时使用 Random。

- `Math.max(8, 5)`　返回 8；Math.min(8, 5) 返回 5。

- `Math.sqrt(9)`　返回 double 3.0。

- `Random r = new Random(7);`　使用固定种子 7 创建生成器，相同种子及调用序列可复现。

- `r.nextInt(10)`　生成 0～9 内一个整数，传入的上界 10 不包含在结果中。

**示例**　S6_5.java

```java
import java.util.Random;

public class S6_5 {
    public static void main(String[] args) {
        // 1 是种子，用于固定本次练习的随机序列。
        Random r = new Random(1);
        int x = r.nextInt(10);
        // 先求差，再取非负的距离。
        System.out.println(x + " " + Math.abs(x - 8));
    }
}
```

**输出**　`5 3`

固定种子便于复现。连续调用同一对象会继续取数，循环中每次用同一种子重新构造会反复取到首项。

**自己试**　若 x 是 5，第二个结果是多少？

**核对**　3。

<a id="sec6_5_1"></a>
### 6.5.1 Math 类

**本节知识点**

**1.**　floor 向负无穷取整，ceil 向正无穷取整，负数时尤其要注意方向。

**2.**　round 取最近整数，恰在中点时取较大的整数。

**3.**　pow 计算乘方，sqrt 开平方，嵌套调用先算内层。

**语法与用法**

Math 常用于取整、求绝对值、计算最大值和乘方。floor、ceil 在负数场景尤其容易混淆。

- `Math.abs(-8)`　一般返回绝对值 8；int 最小值溢出是特殊情况。

- `Math.floor(-2.3)`　返回 -3.0，沿数轴向负无穷方向取整。

- `Math.ceil(-2.3)`　返回 -2.0，向正无穷方向取整。

- `Math.round(2.5) / Math.round(-2.5)`　分别为 3L 和 -2L，中点向较大值取整。

- `Math.pow(2, 3) / Math.sqrt(16)`　分别返回 8.0 和 4.0。

**示例**　S6_5_1.java

```java
public class S6_5_1 {
    public static void main(String[] args) {
        // 负 1.5 两侧的整数分别是负 2 和负 1。
        System.out.println(Math.floor(-1.5) + " " + Math.ceil(-1.5));
        System.out.println(Math.round(-1.5));
        // 先算两个平方，9 加 16 得 25，再开平方。
        System.out.println(Math.sqrt(Math.pow(3, 2) + Math.pow(4, 2)));
    }
}
```

**输出**　`-2.0 -1.0 / -1 / 5.0`

直接强转 int 会朝零截断。Java 中 ^ 表示按位异或，求平方可直接 x * x。

**自己试**　如何算 16 的平方根？

**核对**　Math.sqrt(16) 返回 4.0。

<a id="sec6_5_2"></a>
### 6.5.2 Random 类

**本节知识点**

**1.**　一次创建生成器，重复用同一对象取数。

**2.**　闭区间内整数的个数等于上界减下界再加一。

**3.**　先取从零开始的偏移量，再加下界可平移取值范围。

**语法与用法**

随机数题最重要的是先确认范围端点是否包含。nextInt(bound) 的结果从 0 开始，可以用加法将整个区间平移到题目需要的范围。

- `Random r = new Random();`　创建一个随机数生成器，循环中反复调用它。

- `r.nextInt(6) + 1`　产生 1～6 的骰子点数。

- `r.nextInt(91 - 60 + 1) + 60`　产生闭区间 [60,91] 内的整数。通用形式是 nextInt(max-min+1)+min。

- `r.nextDouble()`　得到大于等于 0.0 且小于 1.0 的 double。

**示例**　S6_5_2.java

```java
import java.util.Random;

public class S6_5_2 {
    public static void main(String[] args) {
        // 重复这组练习时可得到相同的第一次取值。
        Random r = new Random(1);
        // 偏移量为 0 到 5，加 1 后得到 1 到 6。
        int die = 1 + r.nextInt(6);
        System.out.println(die);
    }
}
```

**输出**　`4`

六面骰子的最小值是 1，最大值是 6。若只写 nextInt(6)，会出现 0 且永远取不到 6。

**自己试**　10 到 15 都能取到怎么写？

**核对**　10 + r.nextInt(6)。

<a id="sec6_5_3"></a>
### 6.5.3 实用案例：随机生成字符数组并排序

**本节知识点**

**1.**　char 参与整数加法后通常得到 int，赋回字符需要明确转换。

**2.**　连续英文字母可以用起始字符加随机偏移生成。

**3.**　Arrays.sort 原地重排数组，new String 可以取得排序前后的文字。

**语法与用法**

英文字母编码连续，可以先随机选取字母相对起点的偏移量，再把结果存入 char 数组，然后使用标准库排序。

- `char c = (char) ('A' + r.nextInt(26));`　生成 A 到 Z；char 与 int 运算后得到 int，强制转回 char。

- `char[] letters = new char[5];`　准备保存五个字符的数组。

- `Arrays.sort(letters);`　按字符值从小到大原地排序。

- `String result = new String(letters);`　把排序后的字符数组转换成文字以便输出。

**示例**　S6_5_3.java

```java
import java.util.Arrays;
import java.util.Random;

public class S6_5_3 {
    public static void main(String[] args) {
        Random r = new Random(1);
        // 创建四个字符位置，最后一个位置的下标为 3。
        char[] a = new char[4];
        for (int i = 0; i < a.length; i++) {
            // 先完成整个加法，偏移量为 2 时得到小写 c。
            a[i] = (char)('a' + r.nextInt(26));
        }
        System.out.println(new String(a));
        // 直接修改原数组，随后构造的字符串按新顺序排列。
        Arrays.sort(a);
        System.out.println(new String(a));
    }
}
```

**输出**　`rahj / ahjr`

先打印再排序，否则看不到原始顺序。若只要大写字母，换成起点 'A'。

**自己试**　偏移量为 2 会写入什么？

**核对**　'c'，因为偏移量 0 对应 'a'。

<a id="sec6_6"></a>
## 6.6 日期时间实用工具类

**本节知识点**

**1.**　LocalDate 只表示年月日，不含时分秒和时区。

**2.**　of 按年、月、日创建有效日期，月份从 1 开始。

**3.**　日期对象不可变，plusDays 会处理闰年和跨月并返回新日期。

**语法与用法**

日期工具用于处理日历上的年月日、时间点及时间加减。Java 8 的 LocalDate 适合生日、考试日期等不含小时和时区的数据。

- `LocalDate d = LocalDate.of(2024, 2, 28);`　创建日期，月份从 1 到 12。

- `d.plusDays(1)`　返回 2024-02-29，自动处理闰年；d 仍为原日期。

- `d.getYear() / d.getMonthValue() / d.getDayOfMonth()`　分别返回 2024、2、28。

- `d.isBefore(LocalDate.of(2024,3,1))`　按日期先后比较，结果为 true。

**示例**　S6_6.java

```java
import java.time.LocalDate;

public class S6_6 {
    public static void main(String[] args) {
        // 2024 是闰年，二月有 29 天。
        LocalDate d = LocalDate.of(2024, 2, 28);
        // 新日期只用来打印，原变量 d 仍指向 28 日。
        System.out.println(d.plusDays(1));
        System.out.println(d);
    }
}
```

**输出**　`2024-02-29 / 2024-02-28`

原对象仍是 28 日。要保留新日期，应写 d = d.plusDays(1)。

**自己试**　怎样让 d 也前进一天？

**核对**　d = d.plusDays(1);

<a id="sec6_6_1"></a>
### 6.6.1 Date 与 LocalDateTime 类

**本节知识点**

**1.**　Date 表示时间点，构造参数可使用自纪元起的毫秒数。

**2.**　Instant 保留时间线上的位置，转换为本地时间需要时区或偏移量。

**3.**　LocalDateTime 保存当地日期和时间，本身不保存时区。

**语法与用法**

Date、Instant 表示时间线上的一个时间点，LocalDateTime 表示当地钟表上的年月日时分秒。将时间点变为本地日期时必须确定时区。

- `Date d = new Date(0);`　纪元起点，d.getTime() 返回 0 毫秒。

- `Instant t = d.toInstant();`　转换为 Java 8 的时间点类型。

- `LocalDateTime dt = LocalDateTime.of(2024, 6, 1, 8, 30);`　创建当地 2024 年 6 月 1 日 8:30 的时间。

- `LocalDateTime.ofInstant(t, ZoneOffset.UTC)`　按 UTC 将时间点转为当地时间，纪元起点得到 1970-01-01T00:00。

**示例**　S6_6_1.java

```java
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.Date;

public class S6_6_1 {
    public static void main(String[] args) {
        // 0L 是 1970 年元旦 UTC 零点对应的毫秒数。
        Date d = new Date(0L);
        // 同一时间点按东八区显示为当天 08:00。
        LocalDateTime t = LocalDateTime.ofInstant(d.toInstant(), ZoneOffset.ofHours(8));
        System.out.println(t);
    }
}
```

**输出**　`1970-01-01T08:00`

把偏移改成 ZoneOffset.UTC，小时变成 00。不要把系统默认时区当作题目给定时区。

**自己试**　把 8 换成 0 后几点？

**核对**　同一天 00:00。

<a id="sec6_6_2"></a>
### 6.6.2 实用案例：日期的格式化

**本节知识点**

**1.**　DateTimeFormatter 用模式限定文字的排列，MM 是月、mm 是分钟、HH 是 24 小时制小时。

**2.**　parse 将文字还原为时间对象，format 把时间按规则转回字符串。

**3.**　加减时间会自动处理进位，必须使用返回的新对象。

**语法与用法**

格式化把日期对象转为人容易阅读的文字，解析执行反向操作。模式字母的大小写有意义。

- `DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");`　yyyy 年、MM 月、dd 日、HH 小时、mm 分钟。

- `LocalDateTime.parse("2024-06-01 08:30", fmt)`　按指定格式解析字符串为日期时间。

- `time.format(fmt)`　得到和模式一致的字符串。

- `time.plusMinutes(90).format(fmt)`　若原时间 08:30，输出 10:00；加法返回新日期时间。

**示例**　S6_6_2.java

```java
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class S6_6_2 {
    public static void main(String[] args) {
        // 先约定年月日和小时分钟的格式。
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("uuuu/MM/dd HH:mm");
        LocalDateTime t = LocalDateTime.parse("2026/12/31 23:55", fmt);
        // 23:55 往后十分钟跨过年末，再按原格式输出。
        System.out.println(t.plusMinutes(10).format(fmt));
    }
}
```

**输出**　`2027/01/01 00:05`

跨年时也由库处理。若要严格拒绝无效日期，可给 fmt 加 withResolverStyle(ResolverStyle.STRICT)。

**自己试**　月份能写成 mm 吗？

**核对**　不能，小写 mm 对应分钟。

<a id="sec6_7"></a>
## 6.7 Java 集合类 【重点】

**本节知识点**

**1.**　List 按位置保存并允许重复，Set 限制重复，Queue 组织待处理元素。

**2.**　Map 保存键与值的对应关系，不继承 Collection。

**3.**　用接口声明变量，再根据去重、顺序与检索需求选择具体实现。

**语法与用法**

集合用于管理数量可能变化的数据。选择集合类型时先考虑是否需要下标、是否允许重复、是否要按顺序处理，以及是否通过键快速找值。

- `List<String> list = new ArrayList<>();`　按位置存储，允许重复，可以 list.get(0)。

- `Set<String> set = new HashSet<>();`　同一元素只保留一份。

- `Queue<String> q = new ArrayDeque<>();`　从队尾增加、队首取出，适合先进先出。

- `Map<String, Integer> map = new HashMap<>();`　以姓名等键查找分数或次数，不属于 Collection 接口。

**示例**　S6_7.java

```java
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public class S6_7 {
    public static void main(String[] args) {
        // 列表中的 Li 出现两次，仍占两个位置。
        List<String> names = Arrays.asList("Li", "An", "Li");
        // 复制到集合时只留下第一次出现的 Li，原列表不变。
        Set<String> distinct = new LinkedHashSet<>(names);
        System.out.println(names.size() + " " + distinct.size());
    }
}
```

**输出**　`3 2`

名单有三条记录，只有两个不同姓名。若要数每人出现几次，用 Map 存姓名和次数。

**自己试**　三个名字全相同，两个 size() 各是多少？

**核对**　列表是 3，集合是 1。

<a id="sec6_7_1"></a>
### 6.7.1 集合接口 【重点】

**本节知识点**

**1.**　Collection 规定添加、删除、查找、遍历和计数等共同操作。

**2.**　contains 查询是否存在，remove(Object) 删除一个匹配项。

**3.**　按接口类型能看到的方法决定重载选择，size() 统计当前元素数。

**语法与用法**

Collection 定义 List、Set、Queue 共享的基本操作。调用方法时要看变量声明的接口中有哪些方法。

- `boolean add(E e)`　添加元素，例如 c.add("A")；返回集合是否改变。

- `boolean contains(Object o)`　检查是否有匹配项，c.contains("A") 返回 true 或 false。

- `boolean remove(Object o)`　删除一个匹配元素，例如 c.remove("A")。

- `int size() / boolean isEmpty()`　取得元素数量或检查是否为空。

- `void clear()`　移除全部元素；之后 size() 为 0。

**示例**　S6_7_1.java

```java
import java.util.ArrayList;
import java.util.Collection;

public class S6_7_1 {
    public static void main(String[] args) {
        Collection<Integer> a = new ArrayList<>();
        a.add(3);
        a.add(3);
        // 有任意一个 3 就返回 true。
        System.out.println(a.contains(3));
        // 声明类型是 Collection，这里按值移除一个 3。
        a.remove(3);
        System.out.println(a.size());
    }
}
```

**输出**　`true / 1`

Collection 只有按对象删除的 remove，所以这里删除一个值 3。换成 List<Integer> 声明后要留意下标重载。

**自己试**　连续加两次 3，再删一次还剩几项？

**核对**　剩一项。

<a id="sec6_7_2"></a>
### 6.7.2 实现 List 接口的类 【重点】

**本节知识点**

**1.**　List 支持下标访问，ArrayList 基于可扩容数组，LinkedList 基于链表。

**2.**　get 取值，set 替换已有项，add 插入新项。删除后后续位置向前移动。

**3.**　整数列表中 remove(int) 按下标删除，remove(Object) 按值删除。

**语法与用法**

List 是有顺序、可重复的序列。ArrayList 适合常用的下标检索，LinkedList 还实现了双端队列操作。以下用初始 list = ["A","B","C"] 说明各方法，每项独立。

- `list.get(1)`　返回 "B"，不会删除。下标从 0 开始。

- `list.add("D") / list.add(1,"D")`　分别追加 D 得 A,B,C,D；在 1 号位置插入 D 得 A,D,B,C。

- `list.set(1,"D")`　替换 B 并返回旧值 "B"；长度不变。

- `list.remove(1)`　按下标删除 B 并返回 B，剩下 A,C。

- `list.remove("B")`　按值删除首次出现的 B，返回是否删除成功。对 List<Integer> 按值删 1 应用 remove(Integer.valueOf(1))。

- `list.size()`　返回当前列表长度，遍历条件 i < list.size()。

**示例**　S6_7_2.java

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class S6_7_2 {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(Arrays.asList(7, 0, 7));
        // 先删下标 0 的 7，此时列表变为 0、7。
        a.remove(0);
        // 把 0 包装成对象，改为删除值为 0 的项。
        a.remove(Integer.valueOf(0));
        a.set(0, 9);
        System.out.println(a);
    }
}
```

**输出**　`[9]`

第一次删下标 0 的 7，第二次删值为 0 的元素，最后剩下的 7 被替换成 9。

**自己试**　要按值删掉第一个 7 怎么写？

**核对**　a.remove(Integer.valueOf(7));

<a id="sec6_7_3"></a>
### 6.7.3 实现 Set 接口的类 【重点】

**本节知识点**

**1.**　Set 的 add 在成功加入新元素时返回 true，遇到重复项返回 false。

**2.**　HashSet 不保证遍历顺序，LinkedHashSet 保持首次插入顺序。

**3.**　TreeSet 按自然顺序或比较器排列，比较结果为零的元素视为重复。

**语法与用法**

Set 用于去重。其 add、remove、contains 方法与集合接口一致，但是不同实现对输出顺序的承诺不同。

- `Set<String> s = new HashSet<>();`　散列集合，不应依赖遍历顺序。

- `s.add("A") / s.add("A")`　首次添加返回 true，第二次返回 false，size() 仍为 1。

- `new LinkedHashSet<>(list)`　按 list 首次出现的顺序去重，例如 B,A,B 得 B,A。

- `new TreeSet<>(list)`　按自然顺序去重，例如 B,A,B 得 A,B。若比较器把两项比较为 0，也会将它们当成重复。

**示例**　S6_7_3.java

```java
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.TreeSet;

public class S6_7_3 {
    public static void main(String[] args) {
        Set<String> s = new LinkedHashSet<>();
        s.add("B");
        s.add("A");
        // B 已经存在，这次加入失败，也不会把它挪到末尾。
        System.out.println(s.add("B"));
        System.out.println(s);
        // 新建有序集合，原集合仍保持插入顺序。
        System.out.println(new TreeSet<>(s));
    }
}
```

**输出**　`false / [B, A] / [A, B]`

第二次加入 B 返回 false。若题目要求按出现顺序去重，不能依赖 HashSet 恰好打印的顺序。

**自己试**　重复添加 B 会让它移到最后吗？

**核对**　不会，仍在 A 前面。

<a id="sec6_7_4"></a>
### 6.7.4 实现 Queue 接口的类 【重点】

**本节知识点**

**1.**　普通先进先出队列从队尾加入，从队首读取或移除。

**2.**　offer 尝试加入，peek 只查看，poll 取出并删除。

**3.**　peek 和 poll 在空队列上返回 null，ArrayDeque 本身不接受 null 元素。

**语法与用法**

队列通常用于按到达先后处理任务。以 q = new ArrayDeque<String>() 作为先进先出队列为例。

- `q.offer("A"); q.offer("B");`　依次入队，队首 A、队尾 B。offer 返回是否成功。

- `q.peek()`　查看队首 A，队列仍为 A,B。

- `q.poll()`　取得并删除队首 A，剩余 B。

- `q.isEmpty()`　检查是否还有待处理元素。空队列 peek 和 poll 返回 null；element 和 remove 则抛异常。PriorityQueue 的顺序按优先级决定。

**示例**　S6_7_4.java

```java
import java.util.ArrayDeque;
import java.util.Queue;

public class S6_7_4 {
    public static void main(String[] args) {
        Queue<String> q = new ArrayDeque<>();
        // 先到的 A 排在队首。
        q.offer("A");
        q.offer("B");
        // 先看 A，再依次取走 A 和 B，队列变空。
        System.out.println(q.peek() + " " + q.poll() + " " + q.poll());
        System.out.println(q.poll());
    }
}
```

**输出**　`A A B / null`

peek 没移除 A。空队列时 remove() 会抛异常。ArrayDeque 不允许存 null。

**自己试**　空时再 poll 会怎样？

**核对**　这个队列返回 null。

<a id="sec6_7_5"></a>
### 6.7.5 通过迭代接口访问集合类 【重点】

**本节知识点**

**1.**　iterator 返回遍历对象，hasNext 负责判断，next 才取值并前进。

**2.**　迭代器支持删除时，remove 删除最近一次 next 返回的元素。

**3.**　遍历时通过迭代器删除，避免同时直接改变原列表结构。

**语法与用法**

Iterator 是集合提供的逐项访问工具。它维护当前遍历位置，可用循环不断取下一项，支持删除时还可以安全地移除当前项。

- `Iterator<String> it = list.iterator();`　取得列表对应的迭代器。

- `while (it.hasNext())`　判断后面是否还有一个元素。

- `String s = it.next();`　取得下一项并推进位置，没有下一项时会抛出 NoSuchElementException。

- `if (s.isEmpty()) { it.remove(); }`　移除最近一次 next 返回的元素，同一次 next 后不能连续 remove。避免遍历中直接 list.remove(s)。

**示例**　S6_7_5.java

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Iterator;
import java.util.List;

public class S6_7_5 {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(Arrays.asList(45, 59, 80));
        Iterator<Integer> it = a.iterator();
        while (it.hasNext()) {
            // 每轮只取一次，把当前分数存进 x。
            int x = it.next();
            if (x < 60) {
                // 删除刚取到的不及格分数，下一轮继续向后读。
                it.remove();
            }
        }
        System.out.println(a);
    }
}
```

**输出**　`[80]`

相邻两项都能正确删除。一次 next 后最多调用一次 remove。增强 for 内直接 a.remove 可能触发并发修改异常。

**自己试**　同一轮想打印 x，还需要再调 next 吗？

**核对**　不用，直接打印 x，否则会多走一步。

<a id="sec6_7_6"></a>
### 6.7.6 映射接口 【重点】

**本节知识点**

**1.**　`Map<K,V>` 中键不重复，不同键可以对应相同的值。

**2.**　put 新建或覆盖记录，getOrDefault 在缺少键时提供默认值但不写入。

**3.**　entrySet 给出键值对集合，可用 getKey 和 getValue 同时读取两部分。

**语法与用法**

Map 存储键值对，例如学号映射成绩、单词映射出现次数。键只能对应一个当前值，值可以重复。以下用 Map<String,Integer> m = new HashMap<>() 说明。

- `m.put("Li", 80)`　加入键 Li 和值 80，返回旧值；原来没有键则返回 null。

- `m.put("Li", 90)`　用 90 覆盖旧值 80，返回 80，记录数仍为 1。

- `m.get("Li") / m.get("Wang")`　分别得到 90、null。m.getOrDefault("Wang",0) 得 0，但不会写入记录。

- `m.containsKey("Li")`　检查键是否存在；containsValue(90) 检查是否存在某个对应值。

- `m.remove("Li")`　删除键对应的记录，返回删除前的值。

- `m.keySet() / m.values() / m.entrySet()`　分别得到键、值和键值对的视图；键值对可调用 getKey() 和 getValue()。

**示例**　S6_7_6.java

```java
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.Map;

public class S6_7_6 {
    public static void main(String[] args) {
        Map<String, Integer> m = new LinkedHashMap<>();
        for (String s : Arrays.asList("a", "b", "a")) {
            // 第一次读到 a 时取默认值 0，加一再写回。
            m.put(s, m.getOrDefault(s, 0) + 1);
        }
        // 循环变量 e 代表一条记录，分别取出单词和对应次数。
        for (Map.Entry<String, Integer> e : m.entrySet()) {
            System.out.println(e.getKey() + "=" + e.getValue());
        }
    }
}
```

**输出**　`a=2 / b=1`

手算第一个 a 为 0+1，第二个 a 为 1+1。若每次都 put(s,1)，旧次数会被覆盖。

**自己试**　只调用 getOrDefault 会自动新增记录吗？

**核对**　不会，写入靠 put。

<a id="sec6_7_7"></a>
### 6.7.7 实现 Map 接口的类 【重点】

**本节知识点**

**1.**　HashMap 不承诺顺序，LinkedHashMap 默认按键首次插入顺序，TreeMap 按键排序。

**2.**　同一键再次 put 会替换它的值，并把旧值作为调用结果返回。

**3.**　按键排序和按值排序要分开处理，需要按值排序时可先转成列表。

**语法与用法**

HashMap 是一般查询、计数的常用选择，LinkedHashMap 可保持插入顺序，TreeMap 可按键有序遍历。选择时根据题目的顺序要求确定。

- `Map<String,Integer> a = new HashMap<>();`　不保证键的遍历顺序。

- `Map<String,Integer> b = new LinkedHashMap<>();`　按首次插入键的顺序遍历。

- `Map<String,Integer> c = new TreeMap<>();`　默认按字符串键自然排序，先放 B 后放 A，遍历仍为 A、B。

- `new ArrayList<>(a.entrySet())`　将键值对复制到列表，再按 value 排序。TreeMap 的默认顺序由 key 决定，不能直接用于按值排序。

**示例**　S6_7_7.java

```java
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;

public class S6_7_7 {
    public static void main(String[] args) {
        Map<String, Integer> m = new LinkedHashMap<>();
        m.put("B", 90);
        m.put("A", 95);
        // 本次打印的是被替换掉的 90，表里已保存 80。
        System.out.println(m.put("B", 80));
        System.out.println(m);
        // 新表按键名排列，A 在 B 之前。
        System.out.println(new TreeMap<>(m));
    }
}
```

**输出**　`90 / {B=80, A=95} / {A=95, B=80}`

覆盖 B 时返回 90，位置没有变。TreeMap 先显示 A，因为比较的是键。

**自己试**　新键第一次 put 返回什么？

**核对**　返回 null。

**完整实操　WordCount [CH06-01]**

**题目：** 输入一行英文单词，以空白分隔，不区分大小写；按字典序输出 word=count（每行一项），空行输出 EMPTY。

样例 1：输入
```text
Cat dog CAT
```
预期输出
```text
cat=2
dog=1
```

样例 2：输入
```text
   
```
预期输出
```text
EMPTY
```

样例 3：输入
```text
z  a z
```
预期输出
```text
a=1
z=2
```

**拆解：** 读取整行→trim、转小写→空行提前结束→split→TreeMap 统计→遍历键值。

- 文件：[ch06/WordCount.java](ch06/WordCount.java)；工作目录：`ch06`；入口：`WordCount`。
- 编译：`javac -encoding UTF-8 -d . WordCount.java`；运行：`java WordCount`。

```java
import java.util.*;

public class WordCount {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String line = in.hasNextLine() ? in.nextLine().trim().toLowerCase(
                Locale.ROOT) : "";
        if (line.isEmpty()) {
            System.out.println("EMPTY");
            return;
        }

        // 一个单词作为键，对应的整数保存出现次数。
        Map<String, Integer> freq = new TreeMap<>();
        for (String word : line.split("\\s+")) {
            freq.put(word, freq.getOrDefault(word, 0) + 1);
        }
        for (Map.Entry<String, Integer> e : freq.entrySet()) {
            System.out.println(e.getKey() + "=" + e.getValue());
        }
    }
}
```

**关键代码为什么这样写：** 使用 Locale.ROOT 保证大小写规则稳定；TreeMap 自然排序；getOrDefault 避免第一次出现时 null 拆箱。

**常见错误及修正：** s.split(" ") 无法正确处理连续空白；== 会比较引用；HashMap 遍历顺序不确定；忘记接收 trim 返回值。

<a id="sec6_7_8"></a>
### 6.7.8 比较与排序 【重点】

**本节知识点**

**1.**　comparingInt 指定用哪个整数作为排序依据，reversed 反转当前比较器。

**2.**　thenComparing 仅在前面的比较结果相等时启用。

**3.**　链式调用的先后决定反转范围，列表 sort 会修改当前列表。

**语法与用法**

Comparator 是集合排序的关键。首先确定主排序字段和方向，再决定相同情况下的次排序规则。以下假设 Student 有 getScore 与 getName 方法。

- `Comparator.comparingInt(Student::getScore)`　提取每个对象的 int 成绩，默认升序。

- `Comparator.comparingInt(Student::getScore).reversed()`　成绩降序。

- `Comparator.comparingInt(Student::getScore).reversed().thenComparing(Student::getName)`　先成绩降序，同分姓名升序。

- `list.sort(comparator)`　修改原 List，等价用途还可用 Collections.sort(list, comparator)。

- `comparison.reversed()`　反转整个现有比较器。如果放在 thenComparing 之后，主次顺序都会反转。

**示例**　S6_7_8.java

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class S6_7_8 {
    public static void main(String[] args) {
        List<String> a = new ArrayList<>(Arrays.asList("Li", "Amy", "An"));
        // 先按长度降序，长度相同的名字再按自然顺序排列。
        Comparator<String> c = Comparator.comparingInt(String::length).reversed()
                .thenComparing(Comparator.naturalOrder());
        // 把刚定义的比较器用于这个列表，结果保留在 a 中。
        a.sort(c);
        System.out.println(a);
    }
}
```

**输出**　`[Amy, An, Li]`

先长度降序，再字典序升序。若把 reversed 移到整条链的最后，同长度的 Li 会排在 An 前。int[] 不能直接传比较器。

**自己试**　Li 和 An 等长，谁靠前？

**核对**　An，首字母 A 排在 L 前。

**考场判断**　题目说“实现 Comparable”就写 compareTo。若要求“不修改学生类”，另写 Comparator。若要求使用 Lambda，把 compare 的两个参数和返回表达式保留下来。三种写法都要用同分、不同学号的样例检验。

<a id="sec6_7_9"></a>
### 6.7.9 实用案例：学生成绩检索和排序 【重点】

**本节知识点**

**1.**　键值表适合按学号找分数，缺失学号可约定默认值。

**2.**　keySet 得到学号集合，复制成列表后才能独立调整次序。

**3.**　比较两人时先按分数降序，再按学号升序，避免依赖散列表的遍历顺序。

**语法与用法**

成绩检索靠 Map 按学号取值，排名则需要根据成绩大小比较。把键复制到列表就能使用 sort，同时仍可通过 Map 查到原成绩。

- `Map<String,Integer> scores = new HashMap<>();`　学号为键，成绩为值，scores.put("01", 90) 添加一条。

- `scores.getOrDefault("01", -1)`　找学号 01 的成绩，缺失时约定 -1。

- `List<String> ids = new ArrayList<>(scores.keySet());`　将学号放到可排序列表。

- `Integer.compare(scores.get(b), scores.get(a))`　比较两项成绩并实现降序，相同再比较学号 a.compareTo(b)。

**示例**　S6_7_9.java

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class S6_7_9 {
    public static void main(String[] args) {
        Map<Integer, Integer> scores = new HashMap<>();
        scores.put(3, 90);
        scores.put(1, 90);
        scores.put(2, 75);
        System.out.println(scores.getOrDefault(4, -1));
        // 只取学号作为待排序元素，分数仍从表中查。
        List<Integer> ids = new ArrayList<>(scores.keySet());
        ids.sort((a, b) -> {
            // 先比较分数，参数顺序为 b、a，因此高分排前面。
            int r = Integer.compare(scores.get(b), scores.get(a));
            // 分数相同才比较学号，学号较小的排在前面。
            return r != 0 ? r : Integer.compare(a, b);
        });
        System.out.println(ids);
    }
}
```

**输出**　`-1 / [1, 3, 2]`

学号 4 未录入。本题以 -1 表示缺失。学号 1 和 3 同分都要留下，不能直接让成绩充当唯一键。

**自己试**　学号 3 和 1 同为 90 分，谁在前？

**核对**　学号 1。

<a id="sec6_8"></a>
## 6.8 Stream 的使用

**本节知识点**

**1.**　Stream 描述一串处理步骤，本身不负责长期存储数据。

**2.**　filter 接收真假判断，满足条件的元素才进入下一步。

**3.**　终结操作触发计算，同一个流不能重复消费，原集合仍可另建新流。

**语法与用法**

Stream 用来描述数据经过哪些加工步骤，例如先筛出及格成绩，再排序和统计。它不用于保存数据，通常从集合或数组创建。

- `scores.stream()`　从 List 创建对象流。

- `.filter(x -> x >= 60)`　留下条件为 true 的元素。

- `.sorted()`　将留下的元素按自然顺序排列。

- `.collect(Collectors.toList())`　执行整个流水线，将结果放到新 List；原集合不因这些操作被修改。

- `stream.count()`　终结操作，消耗当前流；要再处理数据须重新创建 stream。

**示例**　S6_8.java

```java
import java.util.Arrays;
import java.util.List;

public class S6_8 {
    public static void main(String[] args) {
        // 原数据有三个分数，其中两个达到合格线。
        List<Integer> a = Arrays.asList(59, 60, 80);
        // 依次筛选和计数，count 的结果类型为 long。
        long n = a.stream().filter(x -> x >= 60).count();
        System.out.println(n + " " + a.size());
    }
}
```

**输出**　`2 3`

流里剩两项，原列表仍有三项。看到“统计”先确定终结操作，再回头决定如何筛选。

**自己试**　只统计超过 60 的有几个？

**核对**　把 >= 改成 >，只剩 1 个。

<a id="sec6_8_1"></a>
### 6.8.1 创建 Stream

**本节知识点**

**1.**　集合可调用 stream，数组可交给 Arrays.stream，若干值可交给 Stream.of。

**2.**　int 数组用 Arrays.stream 得到 IntStream，可直接求和。

**3.**　Stream.of 收到整个 int 数组时会把它作为一个对象元素。

**语法与用法**

Stream 有多种创建方式，取决于现有数据是若干值、集合还是数组。基本类型数组有专门的流类型。

- `Stream.of("A", "B", "C")`　创建三个 String 元素的 Stream<String>。

- `list.stream()`　从集合取得顺序流。

- `Arrays.stream(new int[]{1,2,3})`　得到 IntStream，调用 sum() 返回 6。

- `Stream.of(new int[]{1,2,3})`　得到只含一个 int[] 元素的对象流，count() 是 1。

**示例**　S6_8_1.java

```java
import java.util.Arrays;
import java.util.stream.Stream;

public class S6_8_1 {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        // 展开为 1、2、3 三个整数，求和为 6。
        System.out.println(Arrays.stream(a).sum());
        // 传入的是一个数组对象，所以对象个数是 1。
        System.out.println(Stream.of(a).count());
    }
}
```

**输出**　`6 / 1`

Stream.of(a) 把整个 int[] 视为一个对象。若想对每个数字操作，用 Arrays.stream(a)。

**自己试**　a 为空 int 数组时，两个结果是什么？

**核对**　sum 是 0，Stream.of(a).count() 仍是 1。

<a id="sec6_8_2"></a>
### 6.8.2 中间操作

**本节知识点**

**1.**　map 改变每项的内容，filter 决定每项是否留下。

**2.**　distinct 按相等性去重，sorted 排序，limit 限制输出项数。

**3.**　中间操作惰性执行，顺序影响结果，collect 将结果装入新容器。

**语法与用法**

中间操作描述流的转换，通常要等终结操作才真正处理。顺序很重要，例如先去重再取前两项，与先取前两项再去重可能不同。

- `filter(x -> x >= 60)`　对每个元素做真假判断，保留通过的元素。

- `map(x -> x * 2)`　每个元素转换为新值，输入 2 得 4。

- `distinct()`　按相等规则去重。

- `sorted() / sorted(Comparator.reverseOrder())`　默认升序或按比较器降序。

- `limit(2) / skip(2)`　分别只留下前两项、跳过前两项。

- `collect(Collectors.toList())`　终结操作，将前面处理的结果收集成列表。

**示例**　S6_8_2.java

```java
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class S6_8_2 {
    public static void main(String[] args) {
        // 两个 b 的首尾空格不同，先统一形式再去重。
        Stream<String> s = Stream.of(" b ", "a", "b", "");
        // 依次去空白、删空串、去重、排序，最多收集两项。
        List<String> out = s.map(String::trim).filter(x -> !x.isEmpty()).distinct()
                .sorted().limit(2).collect(Collectors.toList());
        System.out.println(out);
    }
}
```

**输出**　`[a, b]`

先去空格再去重，两个 b 才能合并。把 limit 放在最前面会改变实际参与计算的数据。

**自己试**　为什么 trim 放在去重前？

**核对**　让 " b " 与 "b" 先变成同样的文字，才能合为一项。

<a id="sec6_8_3"></a>
### 6.8.3 终结操作

**本节知识点**

**1.**　reduce 用起始值和合并规则把多项合成一个结果。

**2.**　max 和 min 在空流上可能没有结果，Optional 表示这种可能性。

**3.**　orElse 指定缺省值，重新计算时从原集合另建流。

**语法与用法**

终结操作结束流的处理并交回结果，可能是数量、总和、最大值或集合。如果结果可能不存在，标准库会使用 Optional 等类型表示。

- `Stream.of(1,2,3).count()`　返回 long 3。

- `Stream.of(1,2,3).reduce(0,(a,b)->a+b)`　从初值 0 累加，得到 6。

- `Stream.of(1,2,3).max(Integer::compareTo)`　返回 Optional<Integer>，存在的值为 3。

- `optional.orElse(0)`　有值返回该值，没有值返回 0。

- `list.stream().forEach(System.out::println)`　执行输出操作，无返回值。

**示例**　S6_8_3.java

```java
import java.util.Arrays;
import java.util.List;

public class S6_8_3 {
    public static void main(String[] args) {
        List<Integer> a = Arrays.asList(2, 3, 4);
        // 以 0 为起点，累加中间值依次为 2、5、9。
        System.out.println(a.stream().reduce(0, Integer::sum));
        // 没有大于 9 的元素，最大值为空，使用约定的负一。
        System.out.println(a.stream().filter(x -> x > 9).max(Integer::compare)
                .orElse(-1));
    }
}
```

**输出**　`9 / -1`

求和从 0 开始。第二次通过 a.stream() 重新取流，筛选后没有元素，所以返回 -1。

**自己试**　空流从 0 开始累加得到多少？

**核对**　0，没有元素触发加法。

<a id="sec6_8_4"></a>
### 6.8.4 实用案例：使用 Stream 处理成绩

**本节知识点**

**1.**　先过滤非法成绩，统计的分母只包含有效数据。

**2.**　mapToInt 转成基本类型流，summaryStatistics 同时统计数量、和、最值与平均数。

**3.**　先检查有效个数，避免把无数据误解成平均分为零。

**语法与用法**

处理成绩前应剔除超出范围的无效值，再根据有效记录统计人数、总分、平均分和最高最低分。

- `scores.stream().filter(x -> x >= 0 && x <= 100)`　只让合法成绩进入统计。

- `mapToInt(Integer::intValue)`　将 Integer 对象流变为 IntStream。

- `summaryStatistics()`　取得 IntSummaryStatistics，可一次获取多项统计结果。

- `stat.getCount() / getSum() / getAverage()`　人数、总分、平均分；若有效记录为空，先输出题目要求的空数据提示。

- `stat.getMin() / getMax()`　有效数据非空时取得最小最大分。

**示例**　S6_8_4.java

```java
import java.util.IntSummaryStatistics;
import java.util.stream.Stream;

public class S6_8_4 {
    public static void main(String[] args) {
        // 排除负数与超满分值，只有 60 和 90 参与统计。
        IntSummaryStatistics st = Stream.of(60, 90, -1, 101).filter(x -> x >= 0 && x <=
                100).mapToInt(Integer::intValue).summaryStatistics();
        // 没有合法分数就输出 EMPTY，不显示误导性的均值。
        if (st.getCount() == 0) {
            System.out.println("EMPTY");
        } else {
            System.out.println(st.getCount() + " " + st.getAverage());
        }
    }
}
```

**输出**　`2 75.0`

有效总分是 150，分母只能是 2。把输入改成 -1 和 101，验证输出 EMPTY。

**自己试**　若全是 -1，打印什么？

**核对**　计数为 0，进入 if，打印 EMPTY。

**完整实操　LibraryMini（ch06） [CH06-06]**

**任务：** 6.3–6.8：数组复制、数值转换、日期格式、Queue 与 Stream。

**从零实现：** 先 System.arraycopy，再排序；用指定日期构造 LocalDateTime；Queue 先进先出；stream 每次新建，filter 筛选，collect 收集，mapToInt 后 sum。

**边界和验收：** 空队列 poll 返回 null；流执行终结操作后不能二次使用。

**文件：** `ch06/LibraryMini.java`，在该目录执行 `javac -encoding UTF-8 LibraryMini.java`，再执行 `java LibraryMini`。

输入：
```text
（无输入）
```
输出：
```text
[1, 2, 3]
7 42
2026-12-21 08:30
A B
[80, 90]
220
```

```java
import java.util.*;
import java.time.*;
import java.time.format.*;
import java.util.stream.*;

public class LibraryMini {
    public static void main(String[] args) {
        int[] a = {3, 1, 2};
        int[] b = new int[3];
        System.arraycopy(a, 0, b, 0, a.length);
        Arrays.sort(b);
        System.out.println(Arrays.toString(b));
        System.out.println(Math.max(4, 7) + " " + Integer.parseInt("42"));
        LocalDateTime t = LocalDateTime.of(2026, 12, 21, 8, 30);
        System.out.println(t.format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));
        Queue<String> q = new LinkedList<>();
        q.offer("A");
        q.offer("B");
        System.out.println(q.poll() + " " + q.peek());
        List<Integer> scores = Arrays.asList(90, 50, 80);
        // 从原集合建立处理流程，后续操作按顺序执行。
        System.out.println(scores.stream().filter(x -> x >= 60).sorted().collect(
                Collectors.toList()));
        System.out.println(scores.stream().mapToInt(x -> x).sum());
    }
}
```

<a id="sec6_9"></a>
## 6.9 标准类实训任务

**本节知识点**

**1.**　先统一大小写并去掉首尾空白，再按一段连续空白切词。

**2.**　merge 对新键写初值，对旧键调用合并规则后更新。

**3.**　TreeMap 决定输出时的键顺序，空行要在切词之前排除。

**语法与用法**

词频统计综合使用字符串处理和 Map。先规范输入，再逐词更新次数，最后按要求排序或输出。

- `line.trim().toLowerCase(Locale.ROOT)`　统一首尾空白和大小写，例如 " JAVA " 得 "java"。

- `if (line.isEmpty())`　空行直接处理，避免 split 产生无意义的空词。

- `String[] words = line.split("\\s+");`　按连续空白分词。

- `map.merge(word, 1, Integer::sum)`　键缺失时保存 1，已有值时加 1。也可用 put(word, getOrDefault(word,0)+1)。

- `new TreeMap<String,Integer>()`　按单词自然顺序保存统计，遍历 entrySet() 输出。

**示例**　S6_9.java

```java
import java.util.Locale;
import java.util.Map;
import java.util.TreeMap;

public class S6_9 {
    public static void main(String[] args) {
        // 让 Cat 和 CAT 使用同一个键 cat。
        String line = " Cat  dog CAT ".trim().toLowerCase(Locale.ROOT);
        Map<String, Integer> m = new TreeMap<>();
        if (!line.isEmpty()) {
            for (String w : line.split("\\s+")) {
                // 首次记 1，以后每次把已有次数与 1 相加。
                m.merge(w, 1, Integer::sum);
            }
        }
        System.out.println(m);
    }
}
```

**输出**　`{cat=2, dog=1}`

首次出现时 merge 写入 1，此后把旧值与 1 相加。若改为按次数降序输出，把 entrySet 拷进列表后排序。

**自己试**　Cat 与 CAT 最后占几个键？

**核对**　一个，统一小写后都是 cat，次数是 2。

## 易混概念对照

| 需求 | API |
|---|---|
| 查内容、替换 | String.equals / replace |
| 多次拼接 | StringBuffer.append / toString |
| 可重复、有顺序 | ArrayList |
| 去重 | HashSet/TreeSet |
| 计数 | Map.getOrDefault + put |
| 排序 | Collections.sort / Comparator |

## 跟做和独立练习（自编，先不看附录）

### 6-A 跟做题：WordRank [CH06-03]
词频改成按次数降序，同频按字典序。空行 EMPTY。

**动手顺序**　整行转小写并去掉首尾空白，处理空行后按空白分词。用 Map 计数，再把键值对放入 List 排序。用 b a b a c 检查同频顺序。　[对照完整代码](#ans6a)

样例 1：输入
```text
b a b c a b
```
预期输出
```text
b=3
a=2
c=1
```

样例 2：输入
```text
（空行）
```
预期输出
```text
EMPTY
```

### 6-B 独立题：UniqueWords [CH06-04]
读一行以空白分隔的单词，区分大小写，按首次出现顺序去重，用 StringBuffer 输出逗号分隔字符串；空行 EMPTY。

[对照完整代码](#ans6b)

样例 1：输入
```text
b a b c a
```
预期输出
```text
b,a,c
```

样例 2：输入
```text
  
```
预期输出
```text
EMPTY
```

**章末自查**　用三行单词测试大小写、重复和空行。口述 Map 的键、值和输出顺序。

- [ ] 已独立完成两道题并核对边界结果。

[返回目录](#toc)

<a id="ch7"></a>
# 第 7 章 异常处理

能判断异常属于哪类；用 try/catch/finally 或 throws 处理；定义并抛出自定义异常；定位堆栈。

<a id="sec7_1"></a>
## 7.1 为什么需要异常处理

**本节知识点**

**1.**　异常会打断当前语句后的正常执行路径，未处理时会向调用方传播。

**2.**　可预先判断的边界条件用 if 检查，整数除零会引发 ArithmeticException。

**3.**　continue 跳过当前一轮，break 结束整个循环，return 离开当前方法。

**语法与用法**

异常表示程序在正常执行中遇到的问题，例如输入格式不对、数组越界、文件不存在。合理检查和异常处理能使程序有机会提示错误并继续。

- `if (b != 0) { int q = a / b; }`　对于已知的除零条件，可先判断再运算。

- `int n = Integer.parseInt("abc");`　不合法的数字转换会抛出 NumberFormatException。

- `try { ... } catch (NumberFormatException e) { ... }`　将可能失败的转换包住，捕获对应类型后处理。

- `continue;`　若在循环中遇到无效数据，只结束本轮，仍处理下一轮。

**示例**　S7_1.java

```java
public class S7_1 {
    public static void main(String[] args) throws Exception {
        for (int n : new int[] {2, 0, 5}) {
            // 先检查除数，防止执行整数除零。
            if (n == 0) {
                System.out.println("SKIP");
                // 跳过下面的除法，下一轮仍会处理 5。
                continue;
            }
            System.out.println(10 / n);
        }
    }
}
```

**输出**　`5 / SKIP / 2`

去掉判断后第二轮会抛 ArithmeticException，第三项无法处理。浮点数除以零的行为不同。

**自己试**　换成 break 还会处理 5 吗？

**核对**　不会，break 结束整个循环。

<a id="sec7_2"></a>
## 7.2 异常概述

**本节知识点**

**1.**　异常对象保存问题的类型和说明，new 创建对象，throw 抛出对象。

**2.**　try 包住可能失败的部分，catch 的形参声明能接收的异常类型。

**3.**　捕获后用 getMessage 取得说明，程序可从处理块后继续。

**语法与用法**

Java 用异常类的对象描述失败。方法可以自己发现问题并抛出异常，也可以捕获其他方法抛出的异常后作出处理。

- `new IllegalArgumentException("分数越界")`　创建异常对象，文字表示问题原因。

- `throw new IllegalArgumentException("分数越界");`　立即抛出该异常，当前正常语句流程被打断。

- `catch (IllegalArgumentException e)`　当 try 中抛出匹配的异常时，用变量 e 接收异常对象。

- `e.getMessage()`　取得创建异常时提供的说明，例如 分数越界。

**示例**　S7_2.java

```java
public class S7_2 {
    public static void main(String[] args) throws Exception {
        try {
            // 把输入问题封装成异常，正常路径到这里中断。
            throw new IllegalArgumentException("bad score");
        } catch (IllegalArgumentException e) {
            // e 指向刚捕获的对象，取回构造时传入的文字。
            System.out.println(e.getMessage());
        }
    }
}
```

**输出**　`bad score`

抛出后控制转移到匹配的 catch。异常对象的类型决定哪个处理块能接住它。

**自己试**　把 e 改为 err，打印处怎么改？

**核对**　同步改成 err.getMessage()。

<a id="sec7_2_1"></a>
### 7.2.1 什么是异常

**本节知识点**

**1.**　方法可以正常返回，也可以因抛出异常提前结束。

**2.**　表达式中的方法调用先求值，失败后外层运算和后续语句可能都不会执行。

**3.**　异常沿调用关系寻找匹配的处理器，处理完不会跳回原失败行。

**语法与用法**

方法抛出异常后，控制流会离开出错位置，沿方法调用关系寻找可以处理该异常的 catch。如果处理成功，执行从 catch 后继续。

- `int f() { return Integer.parseInt("x"); }`　转换失败，f 不能正常返回 int。

- `int n = f() + 1;`　f 抛出异常后本次加法不会执行，n 也不会得到结果。

- `try { int n = f(); } catch (NumberFormatException e) { ... }`　catch 可在调用方处理。

- `System.out.println("end");`　如果放在整个 try-catch 后，异常已处理且无其他退出语句时仍可执行。

**示例**　S7_2_1.java

```java
public class S7_2_1 {
    static int check(int x) {
        if (x < 0) {
            // 负数走异常路径，下面的 return 只会交回合法值。
            throw new IllegalArgumentException("NEG");
        }
        return x;
    }

    public static void main(String[] args) throws Exception {
        try {
            // 调用没有正常返回，本行和下一行的打印都不会完成。
            System.out.println(check(-1));
            System.out.println("OK");
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

**输出**　`NEG`

check 在返回前失败，外层 println 还没有收到参数。把 -1 改成 0，依次输出 0、OK。

**自己试**　传入 0 呢？

**核对**　0 < 0 为假，方法返回 0，然后还会打印 OK。

<a id="sec7_2_2"></a>
### 7.2.2 异常处理带来的好处

**本节知识点**

**1.**　处理范围由 try 的位置决定，单条数据出错时可只放弃这一条。

**2.**　累加变量应放在循环外，转换成功之后才更新它。

**3.**　异常类型应与失败原因对应，数字格式错误可单独捕获。

**语法与用法**

批量成绩处理中，如果只希望跳过出错的成绩，就应让每次循环单独处理异常。整个循环外只有一个 try 时，遇到第一条坏数据就可能提前退出循环。

- `int sum = 0;`　在循环之前声明累加器，后续有效数据可以持续更新它。

- `for (String word : words)`　依次处理每个输入项。

- `try { sum += Integer.parseInt(word); } catch (NumberFormatException e) { ... }`　转换成功才累加；错误只进入当前轮的 catch。

- `输入 10 x 20`　最终 sum 为 30，并可对 x 产生单独的错误提示。

**示例**　S7_2_2.java

```java
public class S7_2_2 {
    public static void main(String[] args) throws Exception {
        int sum = 0;
        for (String s : new String[] {"3", "x", "5"}) {
            try {
                // 先转成整数，读到 x 时右边失败，sum 保留原值。
                sum += Integer.parseInt(s);
            } catch (NumberFormatException e) {
                // 当前项处理结束后继续下一轮，5 仍会计入总和。
                System.out.println("skip " + s);
            }
        }
        System.out.println(sum);
    }
}
```

**输出**　`skip x / 8`

若把 try 放在整个循环外，遇到 x 就离开循环，后面的 5 不会参与求和。

**自己试**　若把 sum 初始化放到循环体内呢？

**核对**　每轮会重置为 0，且循环外也看不到这个局部变量。

<a id="sec7_3"></a>
## 7.3 异常处理机制

**本节知识点**

**1.**　多个 catch 自上而下匹配，具体类型应放在更宽泛的父类型之前。

**2.**　一次抛出只进入首个匹配的处理块，未匹配则继续向外传播。

**3.**　finally 用于收尾，正常完成或异常离开时通常都会执行。

**语法与用法**

try、catch、finally 分别负责尝试执行、处理异常和离开前的清理。捕获类型决定哪些异常由本段代码负责处理。

- `try { ... }`　包含可能抛出异常的语句。

- `catch (NumberFormatException e) { ... }`　只处理此类型及其子类。

- `catch (Exception e) { ... }`　更宽泛的父类捕获，应放在具体异常之后，否则后者不可达。

- `finally { ... }`　用于清理资源，正常完成、return 或异常离开时通常都执行；不应在这里再 return。

**示例**　S7_3.java

```java
public class S7_3 {
    public static void main(String[] args) throws Exception {
        try {
            // 小数点不符合整数格式，进入第一个匹配的 catch。
            Integer.parseInt("4.5");
        } catch (NumberFormatException e) {
            System.out.println("NUMBER");
        } catch (RuntimeException e) {
            System.out.println("OTHER");
        // 无论转换成功还是异常已被处理，都会打印 END。
        } finally {
            System.out.println("END");
        }
    }
}
```

**输出**　`NUMBER / END`

把两个 catch 对调，较宽的类型会先接住全部目标异常，后面的分支因此无法通过编译。

**自己试**　能把 RuntimeException 写在前面吗？

**核对**　这里不能，它已经能接住后面的子类异常，会让后一个 catch 无法到达。

<a id="sec7_3_1"></a>
### 7.3.1 Java 的异常处理机制

**本节知识点**

**1.**　return 先求出返回表达式的值，再执行离开前的 finally。

**2.**　已求出的基本类型结果不随局部变量后续修改而变化。

**3.**　finally 内再次 return 或抛出新异常会覆盖之前的退出结果，应避免这样写。

**语法与用法**

遇到 try 中的 return 时，Java 先计算要返回的值，执行 finally 后才真正返回。如果 finally 又 return 或抛出异常，会改变原本的离开结果。

- `int n = 1; try { return n; } finally { n = 2; }`　基本类型返回值已确定为 1，修改局部变量 n 不改变它。

- `try { return 1; } finally { return 2; }`　最后返回 2，但这种写法会遮盖原返回结果，应避免。

- `finally { resource.close(); }`　传统清理写法，若使用支持自动关闭的资源，更推荐 try-with-resources。

**示例**　S7_3_1.java

```java
public class S7_3_1 {
    static int f() {
        int n = 2;
        try {
            // 此时待返回的整数已确定为 2。
            return n;
        } finally {
            // 收尾时把本地 n 改到 3，先打印 3，再由调用者打印 2。
            n++;
            System.out.println(n);
        }
    }

    public static void main(String[] args) throws Exception {
        System.out.println(f());
    }
}
```

**输出**　`3 / 2`

返回值已经保存为 2。finally 里局部变量变为 3，打印后仍把保存的 2 交给 main。

**自己试**　若改为 return n + 5，外层打印几？

**核对**　7，表达式在 n 自增之前计算。

<a id="sec7_3_2"></a>
### 7.3.2 异常类的类层次

**本节知识点**

**1.**　Throwable 分为 Error 和 Exception 等分支，普通业务处理通常针对 Exception。

**2.**　RuntimeException 及其子类属于非受检异常，IOException 属于受检异常。

**3.**　instanceof 根据实际对象判断类型关系，引用为 null 时结果为假。

**语法与用法**

所有异常对象从 Throwable 继承。Error 通常表示严重环境问题；Exception 中包含程序可处理的各种异常。Java 将异常按是否要求编译期处理分为受检与非受检。

- `IOException / FileNotFoundException`　受检异常，文件读写方法可能声明它们，调用方需要捕获或继续声明。

- `RuntimeException / NumberFormatException`　非受检异常，不要求显式 throws，但可捕获。

- `Error / OutOfMemoryError`　通常不作为一般业务错误进行恢复。

- `e instanceof IOException`　判断异常对象的实际类型是否属于 IOException 分支。

**示例**　S7_3_2.java

```java
import java.io.IOException;

public class S7_3_2 {
    public static void main(String[] args) throws Exception {
        // 声明类型较宽，实际对象是数字格式异常。
        Exception a = new NumberFormatException();
        // 输入输出异常和运行时异常属于不同分支。
        Exception b = new IOException();
        System.out.println(a instanceof RuntimeException);
        System.out.println(b instanceof RuntimeException);
    }
}
```

**输出**　`true / false`

解析失败适合提示重输。文件打开失败还要检查路径和访问条件。不要用一个空的 catch 吞掉所有错误。

**自己试**　变量值为 null 时结果是什么？

**核对**　false。

<a id="sec7_3_3"></a>
### 7.3.3 异常的处理

**本节知识点**

**1.**　受检异常必须捕获或通过方法头的 throws 向外声明。

**2.**　throw 后接要抛出的对象，throws 后接异常类型，可用逗号列出多种。

**3.**　try 圆括号可声明自动关闭的资源，退出时按创建的逆序关闭。

**语法与用法**

throw 用于在程序内部主动报告问题，throws 放在方法签名上声明可能传给调用者的异常。自动关闭资源可以通过 try 后的圆括号完成。

- `void read() throws IOException`　方法没有在内部完全处理该受检异常，允许向调用方传播。

- `throw new IOException("empty");`　创建具体异常对象并抛出。

- `catch (IOException e)`　调用方捕获并显示 e.getMessage() 等信息。

- `try (BufferedReader br = ...) { ... }`　资源实现 AutoCloseable 时，正常或异常离开时自动调用 close。

- `try (...) { ... } catch (IOException | SecurityException e)`　多重捕获可复用处理逻辑；各选项不能存在父子继承关系。

**示例**　S7_3_3.java

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.StringReader;

public class S7_3_3 {
    // 正常返回一行文字，读取失败由调用者决定怎样处理。
    static String read(String s) throws IOException {
        try (BufferedReader r = new BufferedReader(new StringReader(s))) {
            String line = r.readLine();
            if (line == null) {
                // 空输入没有第一行，主动抛出附带 EMPTY 的异常。
                throw new IOException("EMPTY");
            }
            return line;
        }
    }

    public static void main(String[] args) throws Exception {
        try {
            System.out.println(read(""));
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

**输出**　`EMPTY`

空输入第一次读取就返回 null。即使执行 throw，读入器仍会被关闭。可把输入换成只含换行的文本，对照空行和空文件。

**自己试**　哪个词后面接 new 和对象？

**核对**　throw。throws 后面写可能抛出的异常类型。

<a id="sec7_3_4"></a>
### 7.3.4 实用案例：找出数据文件中的最大值

**本节知识点**

**1.**　逐行读取用 null 判断文件结束，空行仍是一行数据。

**2.**　用可为 null 的包装类型表示尚未得到最大值，能正确处理全负数。

**3.**　内层处理单行的格式错误，外层负责文件资源，循环结束还要区分没有有效数据的情况。

**语法与用法**

找文件最大值时，不能默认 0 为最大值，否则全是负数时会出错。文件读取的错误和单行数字转换错误也应分开处理。

- `Integer max = null;`　null 表示还未处理任何有效成绩。

- `while ((line = br.readLine()) != null)`　每次取一行，null 表示已读到文件末尾。

- `int n = Integer.parseInt(line.trim());`　在循环内的 try 中解析当前行。

- `if (max == null || n > max) { max = n; }`　第一项直接保存，此后只保留更大的数。

- `catch (NumberFormatException e)`　只处理本行格式错误；外层 catch(IOException e) 处理文件错误。

**示例**　S7_3_4.java

```java
import java.io.BufferedReader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;

public class S7_3_4 {
    public static void main(String[] args) throws Exception {
        Path p = Files.createTempFile("scores", ".txt");
        Files.write(p, Arrays.asList("-8", "bad", "-3"), StandardCharsets.UTF_8);
        // 开始时没有候选数，若写成 0 会误判全负数。
        Integer max = null;
        try (BufferedReader r = Files.newBufferedReader(p, StandardCharsets.UTF_8)) {
            String line;
            while ((line = r.readLine()) != null) {
                try {
                    int n = Integer.parseInt(line.trim());
                    // 第一次直接保存，之后只在新值更大时更新。
                    if (max == null || n > max) {
                        max = n;
                    }
                } catch (NumberFormatException e) {
                    continue;
                }
            }
        }
        System.out.println(max == null ? "EMPTY" : max.toString());
        Files.deleteIfExists(p);
    }
}
```

**输出**　`-3`

两次更新为 -8、-3，bad 被跳过。改成全是坏行时应输出 EMPTY，文件本身打不开则让 IOException 向上传递。

**自己试**　为什么不能从最大值 0 起步？

**核对**　若合法数据全为负数，0 会压过所有实际数据。

<a id="sec7_4"></a>
## 7.4 自定义异常类

**本节知识点**

**1.**　业务错误可定义独立异常类，继承 Exception 后属于受检异常。

**2.**　构造器调用 super 保存说明，捕获方可用 getMessage 读取。

**3.**　校验方法负责判断和抛出，调用方负责决定显示或恢复方式。

**语法与用法**

标准异常不能准确描述业务要求时，可以创建自定义异常，例如成绩不在允许范围。异常名称与信息能让调用者更容易区分错误原因。

- `class BadScoreException extends Exception`　自定义受检异常类型。若继承 RuntimeException 则属于非受检。

- `BadScoreException(String message) { super(message); }`　构造器把说明交给父类保存。

- `void check(int n) throws BadScoreException`　校验方法声明可能的受检异常。

- `if (n < 0 || n > 100) { throw new BadScoreException("越界"); }`　满足非法条件时主动抛出。

- `catch (BadScoreException e)`　处理该业务异常，例如输出 e.getMessage()。

**示例**　S7_4.java

```java
public class S7_4 {
    static class ScoreException extends Exception {
        ScoreException(String msg) {
            // 把错误原因交给父类保存。
            super(msg);
        }
    }

    static void check(int n) throws ScoreException {
        if (n < 0 || n > 100) {
            // 小于零或大于满分，只要满足一项就越界。
            throw new ScoreException("RANGE");
        }
    }

    public static void main(String[] args) throws Exception {
        try {
            check(101);
            System.out.println("OK");
        } catch (ScoreException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

**输出**　`RANGE`

0 和 100 都合法。若把判断换成 <= 或 >=，就会误伤边界值。

**自己试**　如何让 catch 中读到 LOW？

**核对**　抛出 new ScoreException("LOW")，再由 e.getMessage() 读取。

**完整实操　ScoreCheck [CH07-01]**

**题目：** 读一行成绩，整数且 0–100 输出 OK 分数；非整数输出 FORMAT；越界抛自定义受检异常并输出 RANGE；最后输出 END。

样例 1：输入
```text
85
```
预期输出
```text
OK 85
END
```

样例 2：输入
```text
abc
```
预期输出
```text
FORMAT
END
```

样例 3：输入
```text
101
```
预期输出
```text
RANGE
END
```

**拆解：** parseInt 处理格式，check 方法检查范围并声明 throws；main 分别捕获两类；finally 输出 END。

- 文件：[ch07/ScoreCheck.java](ch07/ScoreCheck.java)；工作目录：`ch07`；入口：`ScoreCheck`。
- 编译：`javac -encoding UTF-8 -d . ScoreCheck.java`；运行：`java ScoreCheck`。

```java
import java.util.Scanner;

class ScoreException extends Exception {
    ScoreException(String message) {
        super(message);
    }
}
public class ScoreCheck {
    static int check(int score) throws ScoreException {
        if (score < 0 || score > 100) {
            // 发现不符合要求的输入时交给外层处理。
            throw new ScoreException("RANGE");
        }
        return score;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        try {
            int s = check(Integer.parseInt(in.hasNextLine() ? in.nextLine()
                    .trim() : ""));
            System.out.println("OK " + s);
        } catch (NumberFormatException e) {
            System.out.println("FORMAT");
        } catch (ScoreException e) {
            System.out.println(e.getMessage());
        } finally {
            System.out.println("END");
        }
    }
}
```

**关键代码为什么这样写：** 格式与业务错误分离；catch ScoreException 不会误处理格式问题；finally 无论常规返回或捕获异常都执行。

**常见错误及修正：** 把 catch(Exception) 放在具体 catch 前将导致不可达；throw ScoreException 少了 new；漏写 throws 会编译失败。

<a id="sec7_5"></a>
## 7.5 异常处理实训任务

**本节知识点**

**1.**　数字格式和数值范围是不同的检查层次，应先转换再判断范围。

**2.**　NumberFormatException 是 IllegalArgumentException 的子类，捕获顺序不能颠倒。

**3.**　处理多项输入时每项独立进入 try，使单次失败不影响剩余数据。

**语法与用法**

综合异常题先区分几种失败原因，再决定分别如何输出并继续。把解析、范围校验和汇总分成独立步骤。

- `Integer.parseInt(text)`　先解析；字符串为 x 时抛出 NumberFormatException。

- `if (n < 0 || n > 100)`　解析成功后判断范围；如需异常处理，可抛出自定义异常。

- `catch (NumberFormatException e)`　数字格式错误时输出 FORMAT。

- `catch (IllegalArgumentException e)`　若用此异常表示范围错误，应放在 NumberFormatException 之后。

- `for (String text : words)`　将每项的 try-catch 放在循环里，保证后续合法项仍能处理。

**示例**　S7_5.java

```java
public class S7_5 {
    public static void main(String[] args) throws Exception {
        for (String s : new String[] {"90", "X", "101"}) {
            try {
                // 读到 X 时在转换阶段失败，进入格式错误分支。
                int x = Integer.parseInt(s);
                if (x < 0 || x > 100) {
                    // 101 可以转为整数，但超出分数范围，进入另一分支。
                    throw new IllegalArgumentException();
                }
                System.out.println(x);
            } catch (NumberFormatException e) {
                System.out.println("FORMAT");
            } catch (IllegalArgumentException e) {
                System.out.println("RANGE");
            }
        }
    }
}
```

**输出**　`90 / FORMAT / RANGE`

增加两个计数器分别记录两类错误。输入全合法时，两项统计都应为 0。

**自己试**　输入 "100" 走哪一条？

**核对**　转换成功且没有越界，直接打印 100。

## 易混概念对照

| throw | throws |
|---|---|
| 方法体内抛异常对象 | 方法声明中列异常类型 |
| 受检异常 | 非受检异常 |
| 如 IOException；捕获或声明 | 如 NPE；可选捕获，重点修复根因 |

## 跟做和独立练习（自编，先不看附录）

### 7-A 跟做题：BatchScore [CH07-02]
输入一行空白分隔的若干成绩，逐个检查；合法输出 OK 分数，格式错误 FORMAT，越界 RANGE；错误不能终止后续。空行无输出。

**动手顺序**　把 try 放在循环里，每次只转换一个成绩。转换成功后再判范围。输入 70 x 101 60，检查最后的 60 是否仍被处理。　[对照完整代码](#ans7a)

样例 1：输入
```text
80 x 120 0
```
预期输出
```text
OK 80
FORMAT
RANGE
OK 0
```

样例 2：输入
```text
-1 100
```
预期输出
```text
RANGE
OK 100
```

### 7-B 独立题：DivideCheck [CH07-03]
读一行两个整数，以空白分隔；输出整数商；除数零输出 ZERO，输入格式错误输出 FORMAT。自定义受检 ZeroException。

[对照完整代码](#ans7b)

样例 1：输入
```text
7 2
```
预期输出
```text
3
```

样例 2：输入
```text
5 0
```
预期输出
```text
ZERO
```

样例 3：输入
```text
a 3
```
预期输出
```text
FORMAT
```

**章末自查**　把一次转换分别放进循环里和循环外，判断遇到坏行后还会不会继续。

- [ ] 已独立完成两道题并核对边界结果。

[返回目录](#toc)

<a id="ch8"></a>
# 第 8 章 输入输出处理

能选择字节流或字符流；从键盘读取、使用标准输出；按相对路径读取 UTF-8 文件，统计并写文件；会复制二进制文件。

<a id="sec8_1"></a>
## 8.1 流的作用

**本节知识点**

**1.**　流按顺序传送数据，输入和输出以正在运行的程序为参照。

**2.**　InputStream 按字节读，单次 read 用 int 接收 0 到 255 或结束标记 -1。

**3.**　读取会推进位置，判断末尾时不能把数据字节 0 当成结束标记。

**语法与用法**

流是程序与数据来源或目的地之间的一条顺序通道。例如读取文件，就像从管道一端不断取出数据，读取位置会随着操作向前移动。

- `InputStream in`　代表一个字节输入流，例如 FileInputStream。

- `int b = in.read();`　读取一个字节，用 int 保存 0～255 的值，末尾返回 -1。

- `while ((b = in.read()) != -1)`　每轮先读取，再判断是否已到末尾。0 是正常字节。

- `out.write(b)`　将数据写到字节输出流，通常与读取循环配合。

**示例**　S8_1.java

```java
import java.io.ByteArrayInputStream;
import java.io.InputStream;

public class S8_1 {
    public static void main(String[] args) throws Exception {
        // 将两个字节放在内存里，当作输入来源。
        InputStream in = new ByteArrayInputStream(new byte[] {65, 66});
        // 每调用一次取下一个字节，第三次已经没有数据。
        System.out.println(in.read());
        System.out.println(in.read());
        System.out.println(in.read());
    }
}
```

**输出**　`65 / 66 / -1`

第三次返回结束标志。不要在判断和打印时分别调用 read()，否则一次循环会消耗两项。

**自己试**　为什么第三次得到 -1？

**核对**　数组只有 65 和 66 两项，前两次已读完。

<a id="sec8_2"></a>
## 8.2 流的划分 【重点】

**本节知识点**

**1.**　按方向分为输入流与输出流，按处理单位分为字节流与字符流。

**2.**　字节流适合任意二进制数据，Reader 和 Writer 适合有编码的文本。

**3.**　编码把文字变成字节，解码按同一字符集还原文字，字节数与字符数可能不同。

**语法与用法**

选择输入输出类时先看两个维度：数据方向是读或写，处理单位是字节或字符。文件复制通常使用字节流，文本处理通常使用字符流。

- `InputStream / OutputStream`　字节输入和输出的基类，适合图片、压缩包等任意二进制文件。

- `Reader / Writer`　字符输入和输出基类，适合已经按字符集解码的文本。

- `new InputStreamReader(in, StandardCharsets.UTF_8)`　将字节输入流包装成按 UTF-8 解码的字符流。

- `new OutputStreamWriter(out, StandardCharsets.UTF_8)`　将输出字符编码成 UTF-8 字节。文字必须按匹配的字符集解码。

**示例**　S8_2.java

```java
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;

public class S8_2 {
    public static void main(String[] args) throws Exception {
        // 汉字“中”按 UTF-8 编码后占三个字节。
        byte[] data = "中".getBytes(StandardCharsets.UTF_8);
        InputStream in = new ByteArrayInputStream(data);
        // 让转换流将这三个字节解码成一个汉字。
        Reader r = new InputStreamReader(in, StandardCharsets.UTF_8);
        System.out.println(data.length);
        System.out.println((char)r.read());
        r.close();
    }
}
```

**输出**　`3 / 中`

本例 UTF-8 中一个“中”占三个字节。底层读的是字节，包装后一次 read 得到这个汉字对应的字符值。

**自己试**　为什么一个“中”会对应 3？

**核对**　它按 UTF-8 编码占三个字节。

<a id="sec8_3"></a>
## 8.3 标准输入输出流 【重点】

**本节知识点**

**1.**　System.in 接收输入字节，System.out 和 System.err 提供输出。

**2.**　将字节输入交给 InputStreamReader 解码，再加 BufferedReader 可逐行读取。

**3.**　readLine 去掉行尾换行符，读到空行返回空串，读到末尾才返回 null。

**语法与用法**

标准输入输出流由 System 提供。键盘输入最初是字节，因此可使用 Scanner 或字符读取器将其转成需要的数据类型。

- `System.in`　输入流对象，读取键盘或被重定向的输入。

- `System.out / System.err`　分别用于普通输出、错误输出。

- `BufferedReader br = new BufferedReader(new InputStreamReader(System.in));`　将字节解码成字符，并增加整行读取功能。使用特定编码时可传入字符集。

- `String line = br.readLine();`　读取一整行，去掉换行符；空白行返回 ""，输入结束返回 null。

**示例**　S8_3.java　键入 A 后回车

```java
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

public class S8_3 {
    public static void main(String[] args) throws Exception {
        // 从内向外读，先接键盘字节，再解码，最后提供读行功能。
        BufferedReader r = new BufferedReader(new InputStreamReader(System.in,
                StandardCharsets.UTF_8));
        String s = r.readLine();
        // 先确认有这一行，直接按回车得到的空串也能通过。
        if (s != null) {
            System.out.println("got=" + s);
        }
    }
}
```

**输出**　`got=A`

运行时输入 A 再按回车。示例按 UTF-8 解码，实际终端编码应一致。同一个标准输入尽量只用一套读取器。

**自己试**　直接按回车会读到 null 吗？

**核对**　会读到空字符串 ""，仍然读到了一行。

<a id="sec8_3_1"></a>
### 8.3.1 标准输入 【重点】

**本节知识点**

**1.**　System.in.read 一次取一个字节，返回 int，调用时要考虑读写异常。

**2.**　先排除 -1 再转为 char，避免把结束标志当字符。

**3.**　数字字符的编码值与其数值不同，多字节文字要用字符解码器。

**语法与用法**

直接使用 System.in.read() 适合观察输入的原始字节编码。它返回 int 的原因是需要额外保留 -1 作为输入结束标志。

- `int n = System.in.read();`　键入 A 时读取字节值 65。可能产生 IOException。

- `if (n != -1)`　判断是否成功读取；输入字符 '0' 对应字节 48，不等于结束标志。

- `char c = (char) n;`　对于 ASCII 字节 65，转换得到字符 'A'。

- `c - '0'`　若 c 是 '7'，表达式为整数 7。汉字等多字节文字应使用 Scanner 或 Reader 解码。

**示例**　S8_3_1.java　键入 A 后回车

```java
public class S8_3_1 {
    public static void main(String[] args) throws Exception {
        // 按下大写 A 后读到的是字节值 65。
        int b = System.in.read();
        if (b != -1) {
            // 强制转成字符后才按字母 A 显示。
            System.out.println(b + " " + (char)b);
        }
    }
}
```

**输出**　`65 A`

键盘输入 A 后按回车。输入 7 得到的是字符编码 55，不是整数 7。读取多字节文字应先解码。

**自己试**　键入数字字符 1，会直接得到整数 1 吗？

**核对**　不会，常见编码下读到字节值 49，转成字符才显示 1。

<a id="sec8_3_2"></a>
### 8.3.2 Scanner 类封装标准输入流 【重点】

**本节知识点**

**1.**　Scanner 默认按空白切分，next 读一项，nextInt 读取整数，nextLine 读本行剩余内容。

**2.**　先读数字再读整行时要确认数字后面是否还有本行内容，不能无条件多读一行。

**3.**　输入可能缺失时用 hasNextLine 或 hasNextInt 先检查，格式不符也要处理。

**语法与用法**

Scanner 最常用于上机考试读入整数、浮点数、单词或整行。默认以连续空白作为分隔符。选择 next 和 nextLine 时应根据题目输入格式来定。

- `Scanner in = new Scanner(System.in);`　创建读取标准输入的对象，需要 import java.util.Scanner。

- `int n = in.nextInt(); / double x = in.nextDouble();`　读取下一项整数或小数。格式不符时抛出 InputMismatchException。

- `String word = in.next();`　读取一个非空白词，输入 "hello world" 首次返回 hello。

- `String line = in.nextLine();`　读当前行剩余内容，包括空格，且移动到下一行。输入 "hello world" 时直接调用得到整行。

- `in.nextInt(); in.nextLine();`　读完整数后消费该行剩余文字，只有确认后续数据在新行时才这样做。

- `in.hasNextInt() / in.hasNextLine()`　在读取前判断是否存在匹配项，避免输入不足或格式不符。

**示例**　S8_3_2.java

```java
import java.util.Scanner;

public class S8_3_2 {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner("2\nLi Ming\n");
        // 取出整数 2，位置仍在第一行的换行符之前。
        int n = sc.nextInt();
        // 本题第一行只有数字，读完剩余空内容并越过换行。
        sc.nextLine();
        // 这一次才取到完整姓名，保留中间的空格。
        String name = sc.nextLine();
        System.out.println(n + " " + name);
    }
}
```

**输出**　`2 Li Ming`

模拟输入换成 System.in 就能从键盘读。若姓名与数字在同一行，则应直接 nextLine().trim()，多读一次会丢掉姓名。

**自己试**　删掉单独的 sc.nextLine() 后 name 是什么？

**核对**　是空串，因为数字后面马上就是换行。

**完整实操　ConsoleMini [CH08-02]**

标准输入练习：读整数 n 后读一整行姓名，输出 n:姓名。输入格式为两行。

- 文件：[ch08/ConsoleMini.java](ch08/ConsoleMini.java)；工作目录：`ch08`；入口：`ConsoleMini`。
- 编译：`javac -encoding UTF-8 -d . ConsoleMini.java`；运行：`java ConsoleMini`。

```java
import java.util.Scanner;

public class ConsoleMini {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        if (!in.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int n = in.nextInt();
        if (in.hasNextLine()) {
            // 按整行读取，保留行内的分隔空格。
            in.nextLine();
        }
        String name = in.hasNextLine() ? in.nextLine() : "";
        System.out.println(n + ":" + name);
    }
}
```

样例 1：输入
```text
3
Ada Lovelace
```
预期输出
```text
3:Ada Lovelace
```

样例 2：输入
```text
0

```
预期输出
```text
0:
```

测试文件（UTF-8，均在 ch08/data）：`scores.txt`、`empty.txt`、`bytes.txt`。运行时位于 ch08，输入示例路径 data/scores.txt；输出文件 report.txt / copied.bin 由程序产生。

<a id="sec8_3_3"></a>
### 8.3.3 标准输出和格式化输出 【重点】

**本节知识点**

**1.**　printf 按顺序将实参与格式项配对，%s 对应文字，%d 对应整数，%f 对应浮点数。

**2.**　宽度表示至少占几格，前导 0 用于补零，精度控制小数位数。

**3.**　%% 打印百分号，%n 按系统换行，两者都不消耗额外的数值参数。

**语法与用法**

print、println 直接输出数据，printf 可以控制数字的小数位数、字段宽度和对齐方式。格式串中每个需要参数的格式项按出现顺序对应一个实参。

- `System.out.printf("%d%n", 7);`　%d 输出十进制整数，%n 换行，结果为 7。

- `System.out.printf("%.2f%n", 3.14159);`　%f 输出浮点数，.2 保留两位小数，结果 3.14。

- `System.out.printf("%5d", 12);`　至少占 5 个字符位置，默认右对齐，数字前有 3 个空格。

- `System.out.printf("%05d", 12);`　前导 0 补至宽度 5，得到 00012。

- `System.out.printf("%-8s", "Java");`　至少宽 8、左对齐，Java 后补空格。

- `System.out.printf("完成 %d%%", 90);`　%% 输出百分号，只需要一个整数实参；固定小数点可传 Locale.US。

**示例**　S8_3_3.java

```java
import java.util.Locale;

public class S8_3_3 {
    public static void main(String[] args) throws Exception {
        // 依次填入名字、编号和成绩，地区参数固定小数点格式。
        // 7 补成 007，92.5 显示成 92.50，最后再接百分号与换行。
        System.out.printf(Locale.ROOT, "%s %03d %.2f%%%n", "Li", 7, 92.5);
    }
}
```

**输出**　`Li 007 92.50%`

%03d 总宽至少三位，左边补零。%f 要传浮点值，传 int 会出现格式转换异常。

**自己试**　把 %03d 改成 %04d 呢？

**核对**　7 显示为 0007。

<a id="sec8_3_4"></a>
### 8.3.4 实用案例：数据的格式化输出 【重点】

**本节知识点**

**1.**　两个整数相除会先做整数除法，若要保留小数须让至少一个操作数为浮点数。

**2.**　格式宽度默认右对齐，减号标志切换为左对齐。

**3.**　浮点数的字段宽度包含小数点和符号，指定精度只影响显示值。

**语法与用法**

数据格式化题通常先计算正确数值，再按照题目要求显示为对齐的列。字段宽度是最小占用宽度，不会把过长数据截断。

- `double avg = (double) sum / count;`　强制让除法含浮点运算，例如 5 除以 2 得 2.5。count 为 0 要提前处理。

- `System.out.printf("%-10s%6d%8.2f%n", name, count, avg);`　name 左对齐宽 10，整数宽 6，浮点宽 8 且保留两位小数。

- `String.format("%.2f", avg)`　返回格式化字符串，可在文件中复用。

- `double x = 5 / 2;`　此时先进行整数除法再转 double，所以 x 为 2.0。

**示例**　S8_3_4.java

```java
import java.util.Locale;

public class S8_3_4 {
    public static void main(String[] args) throws Exception {
        int total = 175;
        // 除以 2.0 保留小数，结果为 87.5。
        double avg = total / 2.0;
        // 姓名左对齐，分数右对齐，方括号用来观察补了几格。
        System.out.printf(Locale.ROOT, "[%-6s][%6.2f]%n", "Li", avg);
    }
}
```

**输出**　`[Li····][·87.50]`（每个中点代表一个空格）

第一个方括号里有四个尾空格，第二个有一个前导空格。若写 175 / 2，结果会先被截断到 87。

**自己试**　87.50 前面补几个空格？

**核对**　它占五格，宽度六格，所以前面补一个空格。

<a id="sec8_4"></a>
## 8.4 字节流使用 【重点】

**本节知识点**

**1.**　InputStream 与 OutputStream 处理原始字节，不进行文本解码。

**2.**　read 返回的整数能区分真实字节 255 和结束标记 -1。

**3.**　write 写入低八位，复制二进制内容后可逐项比较数组验证结果。

**语法与用法**

字节流按原始字节读写，适合二进制文件复制及底层数据传输。每次读到多少字节，就应写出多少字节。

- `int read()`　返回一个字节的无符号整数值，末尾返回 -1。

- `int read(byte[] b)`　尝试读取一批字节到 b，返回有效字节数。

- `void write(int b)`　将 b 的低八位写入流。

- `void write(byte[] b, int off, int len)`　从数组下标 off 开始写 len 个字节。

- `void close()`　关闭流并释放资源，宜用 try-with-resources 管理。

**示例**　S8_4.java

```java
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.Arrays;

public class S8_4 {
    public static void main(String[] args) throws Exception {
        // 保留低八位，放到 byte 数组中表现为有符号的负一。
        byte[] bytes = {0, 1, (byte) 255};
        InputStream in = new ByteArrayInputStream(bytes);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        int b;
        // 读取时同一字节返回 255，只有真正到末尾才返回负一。
        while ((b = in.read()) != -1) {
            out.write(b);
        }
        System.out.println(Arrays.equals(bytes, out.toByteArray()));
    }
}
```

**输出**　`true`

0 也是有效字节。若误用 b > 0 作为循环条件，第一项就会使复制提前结束。

**自己试**　数据中的 255 会提前终止吗？

**核对**　不会，read 返回的 255 和结束标志 -1 不同。

<a id="sec8_4_1"></a>
### 8.4.1 File 类 【重点】

**本节知识点**

**1.**　File 表示文件或目录的路径，创建对象不等于创建磁盘内容。

**2.**　exists 检查存在性，isFile 和 isDirectory 判断路径指向的种类。

**3.**　mkdir 创建单层目录，mkdirs 还可创建缺失的上级，返回值表示本次是否创建成功。

**语法与用法**

File 类描述文件或目录的路径，new File 只创建 Java 对象，并不会真的创建磁盘文件。常用于检查文件是否存在、获取大小和建立目录。

- `File f = new File("data", "scores.txt");`　表示 data/scores.txt 路径。相对路径以当前工作目录为起点。

- `f.exists() / f.isFile() / f.isDirectory()`　分别检查存在、普通文件或目录。

- `f.getName() / f.getAbsolutePath()`　取得末尾文件名或绝对路径。

- `f.length()`　普通文件的长度，单位为字节，返回 long。

- `new File("data/output").mkdirs()`　按需建立多层目录；返回值表示本次创建是否成功，已有目录时可能为 false。

- `f.createNewFile()`　路径不存在时尝试创建空文件，返回 boolean，可能抛 IOException。

**示例**　S8_4_1.java

```java
import java.io.File;
import java.nio.file.Files;

public class S8_4_1 {
    public static void main(String[] args) throws Exception {
        File root = Files.createTempDirectory("lab").toFile();
        // 把根目录和子路径组合起来，磁盘上暂时还没有这两级。
        File sub = new File(root, "a/b");
        System.out.println(sub.exists());
        // 实际创建所需目录，再检查最终路径的类型。
        System.out.println(sub.mkdirs());
        System.out.println(sub.isDirectory());
    }
}
```

**输出**　`false / true / true`

相对路径相对于进程工作目录。遇到找不到文件，先用 getAbsolutePath 查看程序真正访问的位置。

**自己试**　已有这个目录时 mkdirs 返回什么？

**核对**　false，因为这次没有新建目录。

<a id="sec8_4_2"></a>
### 8.4.2 文件字节流 【重点】

**本节知识点**

**1.**　文件输入流从源读，文件输出流向目标写，打开默认输出流可能截断已有文件。

**2.**　read(buf) 返回本轮有效字节数，最后一轮可能装不满缓冲区。

**3.**　write(buf,0,n) 只写有效范围，文件流放进 try 资源声明可自动关闭。

**语法与用法**

文件字节流将输入文件或输出文件与程序连接。复制文件时反复读取缓冲区，直到 read 返回 -1；最后一次读取常常小于整个缓冲区。

- `FileInputStream in = new FileInputStream("a.bin");`　打开源文件用于读取；找不到文件会抛异常。

- `FileOutputStream out = new FileOutputStream("b.bin");`　打开输出文件，默认覆盖已有内容。传入第二参数 true 则追加。

- `byte[] buf = new byte[1024];`　准备 1024 字节的缓冲区，通常在循环外创建一次。

- `int n = in.read(buf);`　返回有效字节数。若文件仅剩 3 字节，则 n 为 3，不是 1024；末尾为 -1。

- `out.write(buf, 0, n);`　从下标 0 写本轮 n 个字节，避免将缓冲区残留数据写进去。

- `try (InputStream in = ...; OutputStream out = ...)`　同时声明输入输出流，离开时逆序关闭。源与目标不能是同一路径。

**示例**　S8_4_2.java

```java
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;

public class S8_4_2 {
    public static void main(String[] args) throws Exception {
        Path a = Files.createTempFile("src", ".bin");
        Path b = Files.createTempFile("dst", ".bin");
        Files.write(a, new byte[] {10, 20, 30});
        try (InputStream in = new FileInputStream(a.toFile());
            OutputStream out = new FileOutputStream(b.toFile())) {
            // 缓冲区只能容纳两个字节，三个字节要分批复制。
            byte[] buf = new byte[2];
            int n;
            while ((n = in.read(buf)) != -1) {
                // 最后一轮只剩一个字节，不能把旧的第二格一起写回。
                out.write(buf, 0, n);
            }
        }
        System.out.println(Arrays.toString(Files.readAllBytes(b)));
    }
}
```

**输出**　`[10, 20, 30]`

最后一轮只读到 30。若无条件写整个 buf，就会把上轮剩余的 20 也写进去。真实复制要保证源和目标不是同一文件。

**自己试**　把 n 换成 buf.length 有什么问题？

**核对**　最后一轮可能多写旧数据，使复制品变长。

**再测三个长度**　保持缓冲区长度为 2，分别复制 0、2、3 字节。目标文件长度必须分别为 0、2、3，内容也须逐项相同。

<a id="sec8_4_3"></a>
### 8.4.3 字节过滤流 【重点】

**本节知识点**

**1.**　过滤流包装已有流，内层决定数据来源或去向，外层增加功能。

**2.**　缓冲流减少底层调用次数，输出时要正确刷新或关闭。

**3.**　数据流按类型读写，读取的类型和顺序必须与写入时完全对应。

**语法与用法**

过滤流是在已有流的外层增加能力的流。例如缓冲流减少底层读写次数，数据流提供直接读写 Java 基本类型的功能。

- `new BufferedInputStream(new FileInputStream("a.bin"))`　内层连接文件，外层负责缓冲输入。

- `new BufferedOutputStream(new FileOutputStream("b.bin"))`　在内存中集中写入一些数据，必要时 flush，关闭时刷新。

- `DataOutputStream out = new DataOutputStream(...)`　提供 writeInt(123)、writeDouble(2.5) 等方法。

- `DataInputStream in = new DataInputStream(...)`　若先写 int 后写 double，就必须先 readInt() 后 readDouble()。

- `out.writeUTF("Java") / in.readUTF()`　配套使用的字符串二进制编码方法，不等同于直接写普通 UTF-8 文本文件。

**示例**　S8_4_3.java

```java
import java.io.BufferedInputStream;
import java.io.BufferedOutputStream;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;

public class S8_4_3 {
    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        try (DataOutputStream out = new DataOutputStream(new BufferedOutputStream(
                bytes))) {
            // 先用四个字节写整数，再写带长度信息的字符串。
            out.writeInt(7);
            out.writeUTF("Li");
        }
        DataInputStream in = new DataInputStream(new BufferedInputStream(
                new ByteArrayInputStream(bytes.toByteArray())));
        // 按原顺序先读整数，再用 readUTF 读名字。
        System.out.println(in.readInt() + " " + in.readUTF());
        in.close();
    }
}
```

**输出**　`7 Li`

先写 int 再写 UTF 字符串，就先 readInt 再 readUTF。数据文件要用配套读取方法，不能直接按普通文本读。

**自己试**　先写名字再写分数，先读哪个？

**核对**　先 readUTF() 读名字，再 readInt() 读分数。

<a id="sec8_4_4"></a>
### 8.4.4 实用案例：文件加密解密 【重点】

**本节知识点**

**1.**　Files.readAllBytes 与 Files.write 适用于示例中的小文件，处理结果保存在字节数组中。

**2.**　标准库 Cipher 用 init 指定操作模式及所需参数，doFinal 交回本次结果。

**3.**　本节只演示同次运行中的文件往返，最后比较恢复内容与原数组是否一致。

**语法与用法**

文件加解密的教学案例应理解数据是字节序列，以及加密、解密操作需要一致的算法和必要参数。此处使用标准库演示往返恢复；实际安全设计需要完整的密钥与随机数管理。

- `byte[] raw = Files.readAllBytes(path);`　将小文件内容读入字节数组。

- `Cipher cipher = Cipher.getInstance(transformation);`　根据指定变换创建密码操作对象，变换字符串要求准确。

- `cipher.init(Cipher.ENCRYPT_MODE, key, params);`　设置为加密模式，key 是密钥，params 为该变换需要的参数。

- `byte[] encoded = cipher.doFinal(raw);`　处理完整输入，返回加密后的字节。

- `cipher.init(Cipher.DECRYPT_MODE, key, params);`　对同一份加密数据使用匹配的参数进行解密。

- `Arrays.equals(raw, decoded)`　检查恢复数据是否与源文件完全相同。

**示例**　S8_4_4.java

```java
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import javax.crypto.Cipher;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;

public class S8_4_4 {
    public static void main(String[] args) throws Exception {
        Path p = Files.createTempFile("demo", ".bin");
        byte[] original = {1, 2, 3};
        Files.write(p, original);
        KeyGenerator gen = KeyGenerator.getInstance("AES");
        gen.init(128);
        SecretKey key = gen.generateKey();
        Cipher enc = Cipher.getInstance("AES/GCM/NoPadding");
        enc.init(Cipher.ENCRYPT_MODE, key);
        // 取出文件字节交给已初始化的标准库对象。
        byte[] data = enc.doFinal(Files.readAllBytes(p));
        Path target = Files.createTempFile("enc", ".bin");
        Files.write(target, data);
        Cipher dec = Cipher.getInstance("AES/GCM/NoPadding");
        // 读取端使用对应的密钥和这一次操作的算法参数。
        dec.init(Cipher.DECRYPT_MODE, key, enc.getParameters());
        byte[] back = dec.doFinal(Files.readAllBytes(target));
        System.out.println(Arrays.equals(original, back));
    }
}
```

**输出**　`true`

只比较恢复内容。每次运行密文可能不同。密钥与参数仅保存在本次进程中，这个例子只用新建的临时文件演示往返。

**自己试**　doFinal 返回的结果用什么类型接？

**核对**　本例用 byte[]，即字节数组。

<a id="sec8_5"></a>
## 8.5 字符流使用 【重点】

**本节知识点**

**1.**　Reader 与 Writer 面向字符，适合文本，不能保证任意二进制数据原样往返。

**2.**　Reader.read 用 int 表示单个字符值或 -1，判断结束后再使用值。

**3.**　Writer.write(int) 写字符值，写数字的十进制文字要先转成字符串。

**语法与用法**

字符流用于按字符处理文字。与字节流一样要循环检查结束标志，但字符流关心字符编码，不适合保证任意二进制文件逐字节复制。

- `int read()`　读取一个 UTF-16 代码单元，返回 0～65535 的 int，末尾为 -1。

- `int read(char[] cbuf)`　读取到字符数组，返回实际读取数量。

- `void write(String s)`　将字符串内容写到字符输出流。

- `void write(int c)`　写指定字符值，例如 write(65) 写 A；若想输出十进制 65，应 write("65")。

**示例**　S8_5.java

```java
import java.io.StringReader;
import java.io.StringWriter;

public class S8_5 {
    public static void main(String[] args) throws Exception {
        StringReader r = new StringReader("A中");
        // 用内存里的字符缓冲区接收结果。
        StringWriter w = new StringWriter();
        int ch;
        while ((ch = r.read()) != -1) {
            w.write(ch);
        }
        // 65 对应字母 A，若想原样显示两位数字应写字符串。
        w.write(65);
        System.out.println(w.toString());
    }
}
```

**输出**　`A中A`

write(65) 写出字符 A。若要显示数字 65，写 w.write(String.valueOf(65))。

**自己试**　想写两个数字字符 65 怎么写？

**核对**　w.write("65");

<a id="sec8_5_1"></a>
### 8.5.1 字节流向字符流的转化 【重点】

**本节知识点**

**1.**　OutputStreamWriter 把程序里的字符编码后交给字节输出流。

**2.**　InputStreamReader 按指定编码将输入字节转换成字符。

**3.**　两端编码保持一致，读取底层缓冲内容前先完成写入与刷新。

**语法与用法**

程序中的文字由字符表示，而文件和键盘传输的是字节。需要一层转换流负责根据指定字符集在两种表示间转换。

- `Reader r = new InputStreamReader(in, StandardCharsets.UTF_8);`　读取底层输入字节并按 UTF-8 解码。

- `Writer w = new OutputStreamWriter(out, StandardCharsets.UTF_8);`　接收字符并编码为 UTF-8 字节。

- `w.write("中文");`　写入文字；UTF-8 下通常对应六个字节。

- `w.flush() / w.close()`　刷新缓冲并完成输出。若写、读两端编码不一致，读回内容可能错误。

**示例**　S8_5_1.java

```java
import java.io.BufferedReader;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.io.Writer;
import java.nio.charset.StandardCharsets;

public class S8_5_1 {
    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        // 把字符按 UTF-8 编码后送入 buf。
        try (Writer w = new OutputStreamWriter(buf, StandardCharsets.UTF_8)) {
            w.write("中文");
        }
        InputStream in = new ByteArrayInputStream(buf.toByteArray());
        // 用同一编码解读字节，再交给外层逐行读取。
        try (BufferedReader r = new BufferedReader(new InputStreamReader(in,
                StandardCharsets.UTF_8))) {
            System.out.println(r.readLine());
        }
    }
}
```

**输出**　`中文`

能读到文件却显示乱码时，先检查源文件实际编码，再检查读入编码和终端显示编码。

**自己试**　两个转换器各负责什么方向？

**核对**　Writer 把字符变成字节，Reader 把字节还原为字符。

<a id="sec8_5_2"></a>
### 8.5.2 读写文本文件 【重点】

**本节知识点**

**1.**　BufferedWriter 的 write 不自动换行，newLine 写入系统换行符。

**2.**　BufferedReader 的 readLine 返回去掉换行符的文字，空串与 null 的含义不同。

**3.**　循环中一次读取、一次判断，离开资源块后才重新打开文件检查结果。

**语法与用法**

BufferedReader 提供整行读取，BufferedWriter 提供高效的字符写入和换行。文本题往往按行统计或生成结果，优先熟悉这两个类。

- `Files.newBufferedReader(Paths.get("in.txt"), StandardCharsets.UTF_8)`　以 UTF-8 打开文本读取器。

- `String line = br.readLine();`　返回去掉行末换行符的文字，输入结束才返回 null。

- `while ((line = br.readLine()) != null)`　逐行处理，空行也会进入循环。

- `Files.newBufferedWriter(Paths.get("out.txt"), StandardCharsets.UTF_8)`　创建写入器，默认创建或截断目标文件。

- `bw.write("result"); bw.newLine();`　先写文字，再写系统换行；write 不自动换行。

- `try (BufferedWriter bw = ...) { ... }`　离开块后自动刷新与关闭。

**示例**　S8_5_2.java

```java
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class S8_5_2 {
    public static void main(String[] args) throws Exception {
        Path p = Files.createTempFile("lines", ".txt");
        try (BufferedWriter w = Files.newBufferedWriter(p, StandardCharsets.UTF_8)) {
            w.write("A");
            // 连续换行两次，A 和 B 之间会留下一行空行。
            w.newLine();
            w.newLine();
            w.write("B");
        }
        try (BufferedReader r = Files.newBufferedReader(p, StandardCharsets.UTF_8)) {
            String line;
            // 空行仍进入循环，打印出来只有一对方括号。
            while ((line = r.readLine()) != null) {
                System.out.println("[" + line + "]");
            }
        }
    }
}
```

**输出**　`[A] / [] / [B]`

第二行仍被计入。默认写入会截断旧文件，要追加时给 newBufferedWriter 加 StandardOpenOption.CREATE 和 StandardOpenOption.APPEND。

**自己试**　打印时为何能看到 []？

**核对**　读到空串时，左右两个方括号之间没有内容。

**完整实操　FileSum [CH08-01]**

**题目：** 在 ch08 目录输入文件路径的一行（如 data/scores.txt）；每非空行一个 0–100 的整数；输出有效 count、sum 和坏行 bad；文件打不开输出 IO_ERROR。

样例 1：输入
```text
data/scores.txt
```
预期输出
```text
count=3 sum=180 bad=2
```

样例 2：输入
```text
data/empty.txt
```
预期输出
```text
count=0 sum=0 bad=0
```

样例 3：输入
```text
data/missing.txt
```
预期输出
```text
IO_ERROR
```

**拆解：** Path 解析相对路径，BufferedReader UTF-8 逐行读；空行跳过，格式/范围错误计 bad，合法累加。

- 文件：[ch08/FileSum.java](ch08/FileSum.java)；工作目录：`ch08`；入口：`FileSum`。
- 编译：`javac -encoding UTF-8 -d . FileSum.java`；运行：`java FileSum`。

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.Scanner;

public class FileSum {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        if (!in.hasNextLine()) {
            System.out.println("IO_ERROR");
            return;
        }
        int count = 0;
        int bad = 0;
        long sum = 0;
        try (BufferedReader br = Files.newBufferedReader(Paths.get(in.nextLine()),
                StandardCharsets.UTF_8)) {
            String line;
            // 把读取和结束判断写在同一次循环条件内。
            while ((line = br.readLine()) != null) {
                line = line.trim();
                if (line.isEmpty()) {
                    continue;
                }
                try {
                    int s = Integer.parseInt(line);
                    if (s < 0 || s > 100) {
                        bad++;
                        continue;
                    }
                    count++;
                    sum += s;
                } catch (NumberFormatException e) {
                    bad++;
                }
            }
            System.out.println("count=" + count + " sum=" + sum + " bad=" + bad);
        } catch (IOException | InvalidPathException e) {
            System.out.println("IO_ERROR");
        }
    }
}
```

**关键代码为什么这样写：** 读的是 UTF-8 字符而不是原始字节；try-with-resources 即使中途异常也关闭流；catch 只包住每行转换，使坏行不影响后续。

**常见错误及修正：** readLine()!=null 与 !="" 混淆；文件路径从运行目录出发；未使用实际 n 写字节会复制多余数据。

<a id="sec8_5_3"></a>
### 8.5.3 实用案例：文本替换 【标记存疑，保留】

**本节知识点**

**1.**　文字替换需要先解码再处理，最后按目标字符集编码写出。

**2.**　replace 按普通文字匹配，replaceAll 的第一个参数是正则表达式。

**3.**　String 的替换产生新串，保留源文件可将结果写到不同路径。

**语法与用法**

替换文本需要先将源文件读取为文字，对每行或整个字符串进行替换，再写到目标文件。替换方式取决于题目使用普通文本还是模式。

- `String s = "a.b.a";`　假设这是一行已经解码的文字。

- `s.replace(".", "-")`　按普通字符序列替换，得到 "a-b-a"。

- `s.replaceAll("[a-z]", "X")`　按正则替换全部匹配，得到 "X.X.X"。

- `bw.write(s.replace(oldText,newText)); bw.newLine();`　将替换后的行写入输出文本，原 s 不发生改变。

**示例**　S8_5_3.java

```java
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class S8_5_3 {
    public static void main(String[] args) throws Exception {
        Path a = Files.createTempFile("before", ".txt");
        Path b = Files.createTempFile("after", ".txt");
        Files.write(a, "a.b.c".getBytes(StandardCharsets.UTF_8));
        // 将从文件读出的字节还原为 a.b.c。
        String text = new String(Files.readAllBytes(a), StandardCharsets.UTF_8);
        // 点号在 replace 中按普通字符处理，两个点都会变成短横线。
        Files.write(b, text.replace(".", "-").getBytes(StandardCharsets.UTF_8));
        System.out.println(new String(Files.readAllBytes(b), StandardCharsets.UTF_8));
    }
}
```

**输出**　`a-b-c`

点号在 replace 中就是点号。改成 replaceAll(".", "-") 会让其他普通字符也被替换。

**自己试**　要把点去掉怎么改？

**核对**　text.replace(".", "")，第二项为空串。

**完整实操　TextReplace（ch08） [CH08-05]**

**任务：** 8.5.3：把 data/replace.txt 中所有 Java 替换为 JAVA，同时写入 data/replaced.txt。

**从零实现：** 以 ch08 为工作目录，先准备 UTF-8 测试文件；try-with-resources 同时打开 reader/writer；每读一行替换，写回时补换行。

**边界和验收：** 输入文件不改动；输出文件每次覆盖。文件缺失显示 MISSING。

**文件：** `ch08/TextReplace.java`，在该目录执行 `javac -encoding UTF-8 TextReplace.java`，再执行 `java TextReplace`。

输入：
```text
（无输入）
```
输出：
```text
JAVA 8
Learning JAVA
```

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;

public class TextReplace {
    public static void main(String[] args) throws IOException {
        // 先得到替换后的新内容，再写入目标。
        Path input = Paths.get("data/replace.txt");
        Path output = Paths.get("data/replaced.txt");
        try (BufferedReader r = Files.newBufferedReader(input, StandardCharsets.UTF_8);
            BufferedWriter w = Files.newBufferedWriter(output,
                    StandardCharsets.UTF_8)) {
            String line;
            while ((line = r.readLine()) != null) {
                String result = line.replace("Java", "JAVA");
                w.write(result);
                w.newLine();
                System.out.println(result);
            }
        } catch (NoSuchFileException ex) {
            System.out.println("MISSING");
        }
    }
}
```

<a id="sec8_6"></a>
## 8.6 高级流处理 【标记存疑，保留】

**本节知识点**

**1.**　Path 用于表示路径，Files 的静态方法执行实际文件操作。

**2.**　resolve 组合目录与相对名称，getFileName 取得最后一段。

**3.**　size 按字节返回文件长度，不能把它当作文本的字符数。

**语法与用法**

Java NIO 的 Path 与 Files 为路径管理和文件操作提供了简洁的 API。Path 表示磁盘位置，Files 中的静态方法执行实际读取、写入或复制。

- `Path p = Paths.get("data", "scores.txt");`　用路径各部分创建位置描述。

- `Path q = p.getParent().resolve("out.txt");`　在 data 目录下构造 out.txt 路径。

- `p.getFileName()`　取得末尾名称 scores.txt，返回 Path。

- `Files.exists(p) / Files.size(p)`　检查文件存在以及字节长度。

**示例**　S8_6.java

```java
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class S8_6 {
    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("work");
        // 把文件名接到临时目录之后，此时只得到路径。
        Path f = dir.resolve("a.txt");
        // 写入三个 ASCII 字母，UTF-8 编码下正好三个字节。
        Files.write(f, "abc".getBytes(StandardCharsets.UTF_8));
        System.out.println(f.getFileName() + " " + Files.size(f));
    }
}
```

**输出**　`a.txt 3`

size 按字节计算。若把内容换成一个汉字，UTF-8 下也可能占三个字节。

**自己试**　若按 UTF-8 只写入“中文”，大小是多少？

**核对**　两个常用汉字共 6 字节。

<a id="sec8_6_1"></a>
### 8.6.1 Path 和 Files 的使用

**本节知识点**

**1.**　Paths.get 可按多段名称构造路径，路径分隔符由系统处理。

**2.**　resolve 从起点向下拼接，relativize 计算从一条路径走到另一条的相对路径。

**3.**　createDirectories 创建所需各级目录，getNameCount 统计名称段数。

**语法与用法**

Path 还可以进行路径拼接及相对路径计算，Files 提供目录创建、复制和一次性读写等操作。

- `Paths.get("data", "in.txt")`　构造 data/in.txt，无须手写操作系统路径分隔符。

- `Paths.get("data").resolve("in.txt")`　在父路径下拼接相对路径，效果相同。

- `Paths.get("data").relativize(Paths.get("data","sub","a.txt"))`　计算相对路径 sub/a.txt。

- `Files.createDirectories(Paths.get("data","sub"))`　建立所有缺失的目录。

- `Files.copy(src, dst, StandardCopyOption.REPLACE_EXISTING)`　复制文件，明确指定是否覆盖已有目标。

**示例**　S8_6_1.java

```java
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class S8_6_1 {
    public static void main(String[] args) throws Exception {
        Path root = Files.createTempDirectory("root");
        // 把 src 和 math 两层接在 root 后面。
        Path a = root.resolve(Paths.get("src", "math"));
        Files.createDirectories(a);
        // 从 root 出发还需经过两段，最后一段是 math。
        Path rel = root.relativize(a);
        System.out.println(rel.getNameCount() + " " + rel.getFileName());
    }
}
```

**输出**　`2 math`

相对部分包含 src 和 math。resolve 遇到绝对路径会直接采用它，所以追加前要看子路径是否相对。

**自己试**　再加一级 test，名称数是多少？

**核对**　3，最后一层变成 test。

<a id="sec8_6_2"></a>
### 8.6.2 使用通道和缓冲区读写文件

**本节知识点**

**1.**　通道在文件和缓冲区间传输字节，position 是当前位置，limit 是可用边界。

**2.**　flip 把已写区域切换为可读区域，clear 重置位置供重新填充。

**3.**　一次读写可能只完成部分内容，取一个 int 前必须至少剩下四字节。

**语法与用法**

NIO 通道把文件与 ByteBuffer 连接起来。缓冲区有 capacity（容量）、position（当前位置）和 limit（可用上界），读写切换时要正确管理它们。

- `ByteBuffer b = ByteBuffer.allocate(8);`　创建容量 8 的缓冲区，初始 position=0、limit=8。

- `b.putInt(123);`　写入四字节，position 前进至 4。

- `b.flip();`　把 limit 改成原 position 4，再将 position 置零，切换到读取模式。

- `b.getInt()`　从 position 取四字节并前进，得到 123。应先确认 b.remaining() >= 4。

- `b.clear();`　将 position 置零、limit 恢复容量，准备再次填充；不会真正清空底层字节。

- `channel.read(b) / channel.write(b)`　读文件到缓冲区或将缓冲区写到文件。写入可能只进行一部分，要根据 hasRemaining() 循环写。

**示例**　S8_6_2.java

```java
import java.nio.ByteBuffer;
import java.nio.channels.FileChannel;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;

public class S8_6_2 {
    public static void main(String[] args) throws Exception {
        Path p = Files.createTempFile("num", ".bin");
        ByteBuffer b = ByteBuffer.allocate(4);
        // 写入四字节后位置移到末尾，接着 flip 回到起点。
        b.putInt(123);
        b.flip();
        try (FileChannel ch = FileChannel.open(p, StandardOpenOption.WRITE)) {
            while (b.hasRemaining()) {
                ch.write(b);
            }
        }
        // 重置位置以便读回文件，它不会擦除整个数组。
        b.clear();
        try (FileChannel ch = FileChannel.open(p, StandardOpenOption.READ)) {
            while (b.hasRemaining() && ch.read(b) != -1) {
            }
        }
        b.flip();
        if (b.remaining() >= 4) {
            // 确认读满四字节才把它们解释成整数。
            System.out.println(b.getInt());
        }
    }
}
```

**输出**　`123`

第一次 flip 让通道取走缓冲中的四个字节，第二次 flip 让 getInt 从缓冲区起点读取。clear 不会擦除旧字节。

**自己试**　为什么判断 remaining() >= 4？

**核对**　读取一个 int 需要完整的四字节。

<a id="sec8_6_3"></a>
### 8.6.3 实用案例：文件夹的深度复制

**本节知识点**

**1.**　递归复制时先区分目录和普通文件，遇到文件就是递归的终点。

**2.**　每进入一级都在目标创建同层目录，使用子项末尾名称构造对应目标。

**3.**　示例跳过符号链接，目录流用完后应关闭，目标目录应放在源目录之外。

**语法与用法**

深度复制目录需要逐层遍历，对每个子目录重复相同的复制过程，对普通文件直接复制。必须避免目标放在源目录内导致重复递归。

- `Files.isDirectory(src, LinkOption.NOFOLLOW_LINKS)`　判断当前路径是否为实际目录；示例不跟随符号链接。

- `Files.createDirectories(dst)`　为此层建立目标目录。

- `try (DirectoryStream<Path> children = Files.newDirectoryStream(src))`　遍历当前目录的直接子项，并在结束时关闭目录流。

- `copy(child, dst.resolve(child.getFileName()))`　递归处理子项，目标位置沿用源子项末尾名称。

- `Files.copy(src, dst, StandardCopyOption.REPLACE_EXISTING)`　普通文件情况，进行复制并结束该分支。

**示例**　S8_6_3.java

```java
import java.io.IOException;
import java.nio.file.DirectoryStream;
import java.nio.file.Files;
import java.nio.file.Path;

public class S8_6_3 {
    static void copy(Path from, Path to) throws IOException {
        // 遇到链接直接返回，避免沿着链接反复进入其他目录。
        if (Files.isSymbolicLink(from)) {
            return;
        }
        if (Files.isDirectory(from)) {
            Files.createDirectories(to);
            try (DirectoryStream<Path> ds = Files.newDirectoryStream(from)) {
                for (Path child : ds) {
                    // 当前子项成为下一层的源，目标只附加它的名字。
                    copy(child, to.resolve(child.getFileName()));
                }
            }
        } else {
            Files.copy(from, to);
        }
    }

    public static void main(String[] args) throws Exception {
        Path a = Files.createTempDirectory("from");
        Path b = Files.createTempDirectory("to");
        Files.createDirectories(a.resolve("sub"));
        Files.write(a.resolve("sub/a.txt"), new byte[] {7});
        copy(a, b);
        System.out.println(Files.size(b.resolve("sub/a.txt")));
    }
}
```

**输出**　`1`

目标不能放到源目录内部，否则遍历可能不断进入新建的目标。本例默认遇到已有同名文件就报错，避免直接覆盖。

**自己试**　为什么要写 getFileName()？

**核对**　只把当前这一层名称附加到目标，避免把整段源路径再拼进去。

<a id="sec8_7"></a>
## 8.7 串行化

**本节知识点**

**1.**　序列化把支持保存的对象状态写成字节，反序列化从这些字节恢复对象。

**2.**　对象流需要底层字节流，writeObject 可写入实现 Serializable 的对象。

**3.**　写出的内容包含流头和类型信息，不能用字符串长度推断字节数。

**语法与用法**

序列化把对象的可保存状态变成字节，以便保存或传递，反序列化则根据这些信息恢复对象。普通字符输出不能直接保存对象字段的结构。

- `class Student implements Serializable`　标记学生对象支持 Java 序列化，通常需要导入 java.io.Serializable。

- `ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("a.dat"));`　文件流负责写字节，对象流负责组织对象数据。

- `out.writeObject(student)`　序列化学生对象。

- `ObjectInputStream in = new ObjectInputStream(new FileInputStream("a.dat"));`　打开对象输入流。

- `Object obj = in.readObject();`　恢复对象，可能产生 IOException、ClassNotFoundException。只读取可信来源的数据。

**示例**　S8_7.java

```java
import java.io.ByteArrayOutputStream;
import java.io.ObjectOutputStream;

public class S8_7 {
    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        // b 接收原始字节，外层提供按对象写入的方法。
        try (ObjectOutputStream out = new ObjectOutputStream(b)) {
            // 把整个字符串对象交给对象流保存。
            out.writeObject("Java");
        }
        System.out.println(b.size() > 0);
    }
}
```

**输出**　`true`

这里写入了对象格式信息。读取时要使用对象输入流，只读取自己生成的可信数据。

**自己试**　size() 一定等于字符数 4 吗？

**核对**　不一定，这里还写了流头和字符串的类型、长度等信息。

<a id="sec8_7_1"></a>
### 8.7.1 串行化的概念

**本节知识点**

**1.**　Serializable 是标记接口，serialVersionUID 用于检查类版本兼容性。

**2.**　默认序列化保存普通实例字段，不保存 static 字段，transient 可排除临时状态。

**3.**　readObject 返回 Object，确认类型后再转换。只读取来源可信的数据。

**语法与用法**

默认 Java 对象序列化主要保存可序列化对象的实例状态。类版本兼容性和字段修饰符会影响读取结果。

- `private static final long serialVersionUID = 1L;`　给可序列化类声明固定的版本标识，用于检查兼容性。

- `String name; int score;`　普通实例字段通常随对象保存，其引用到的对象也须支持相应序列化。

- `transient String password;`　默认序列化忽略该字段，读回时通常是默认值 null。

- `static int count;`　类共享字段不属于某个对象的默认序列化状态。

- `if (obj instanceof Student) { Student s = (Student) obj; }`　确认读出的对象类型后再向下转型。

**示例**　S8_7_1.java

```java
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

public class S8_7_1 {
    static class Card implements Serializable {
        private static final long serialVersionUID = 1L;
        int id = 8;
        // 这个字段跳过默认保存，读回时取整数默认值 0。
        transient int temp = 9;
    }

    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        try (ObjectOutputStream o = new ObjectOutputStream(b)) {
            o.writeObject(new Card());
        }
        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(b
                .toByteArray()))) {
            // 示例读回刚写出的 Card，普通字段 id 仍然是 8。
            Card c = (Card)in.readObject();
            System.out.println(c.id + " " + c.temp);
        }
    }
}
```

**输出**　`8 0`

temp 没有写入，读回后是 int 的默认值 0。readObject 的静态返回类型是 Object，取回自定义类时需要转换。

**自己试**　若改成 transient String temp，默认值是什么？

**核对**　null。

<a id="sec8_7_2"></a>
### 8.7.2 实用案例：串行化学生对象

**本节知识点**

**1.**　对象写到文件时由对象输出流负责序列化，文件流负责持久保存。

**2.**　读取前先关闭写入端，读回结果先按 Object 接收。

**3.**　instanceof 检查对象实际类型后再访问专有字段，检查不能代替对输入来源的限制。

**语法与用法**

保存学生对象时先完成输出和关闭，再打开输入流读取同一文件。写和读使用匹配的对象类型，并在处理异常时保证流关闭。

- `out.writeObject(new Student("Li", 90));`　将学生的姓名和成绩等状态写入对象流。

- `try (ObjectOutputStream out = ...) { ... }`　自动关闭输出流，使后续读取获得完整文件。

- `Object value = in.readObject();`　按 Object 接收恢复出的对象。

- `Student s = (Student) value;`　确认类型后转为 Student，随后调用 s.getName() 等方法。

- `catch (IOException | ClassNotFoundException e)`　处理读写或恢复类型失败。

**示例**　S8_7_2.java

```java
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.nio.file.Files;
import java.nio.file.Path;

public class S8_7_2 {
    static class Student implements Serializable {
        private static final long serialVersionUID = 1L;
        String name = "Li";
        int score = 80;
    }

    public static void main(String[] args) throws Exception {
        Path p = Files.createTempFile("stu", ".dat");
        try (ObjectOutputStream out = new ObjectOutputStream(Files.newOutputStream(
                p))) {
            // 保存的是新建学生对象的状态。
            out.writeObject(new Student());
        }
        try (ObjectInputStream in = new ObjectInputStream(Files.newInputStream(p))) {
            Object obj = in.readObject();
            if (obj instanceof Student) {
                // 已确认对象类型，转换后才可以读取姓名和分数。
                Student s = (Student)obj;
                System.out.println(s.name + " " + s.score);
            }
        }
    }
}
```

**输出**　`Li 80`

对象中若新增普通引用字段，它引用的对象也要支持串行化，或把该字段标成 transient。

**自己试**　能直接写 obj.score 吗？

**核对**　不能，编译器在 Object 上找不到这个字段。

**完整实操　BinaryAndObject（ch08） [CH08-06]**

**任务：** 8.6.2、8.7：通道缓冲区保存整数，再保存并恢复 Student 对象。

**从零实现：** 确保 data 文件夹存在；allocate 后 putInt，flip 转读模式；通道写完关闭。Serializable 对象交给 ObjectOutputStream；仅反串行化自己生成的文件。

**边界和验收：** 缓冲区忘记 flip 会读不到刚写的数据。每次覆盖 number.bin/student.bin；文件为二进制而非文本。

**文件：** `ch08/BinaryAndObject.java`，在该目录执行 `javac -encoding UTF-8 BinaryAndObject.java`，再执行 `java BinaryAndObject`。

输入：
```text
（无输入）
```
输出：
```text
42
Lin 90
```

```java
import java.io.*;
import java.nio.*;
import java.nio.channels.*;
import java.nio.file.*;

public class BinaryAndObject {
    static class Student implements Serializable {
        private static final long serialVersionUID = 1L;
        String name;
        int score;

        Student(String n, int s) {
            name = n;
            score = s;
        }
    }

    public static void main(String[] args) throws Exception {
        Path p = Paths.get("data/number.bin");
        try (FileChannel ch = FileChannel.open(p, StandardOpenOption.CREATE,
                StandardOpenOption.WRITE, StandardOpenOption.TRUNCATE_EXISTING)) {
            ByteBuffer b = ByteBuffer.allocate(4);
            b.putInt(42);
            b.flip();
            while (b.hasRemaining()) {
                ch.write(b);
            }
        }
        try (FileChannel ch = FileChannel.open(p, StandardOpenOption.READ)) {
            ByteBuffer b = ByteBuffer.allocate(4);
            while (b.hasRemaining() && ch.read(b) != -1) {
            }
            b.flip();
            System.out.println(b.getInt());
        }
        File f = new File("data/student.bin");
        try (ObjectOutputStream o = new ObjectOutputStream(new FileOutputStream(f))) {
            // 对象的状态通过对象流写到下层字节流。
            o.writeObject(new Student("Lin", 90));
        }
        try (ObjectInputStream i = new ObjectInputStream(new FileInputStream(f))) {
            Student s = (Student)i.readObject();
            System.out.println(s.name + " " + s.score);
        }
    }
}
```

<a id="sec8_8"></a>
## 8.8 输入输出处理实训任务

**本节知识点**

**1.**　小型文本可用 readAllLines 一次读入，按行循环处理，较大文件宜逐行读取。

**2.**　先去空格，再验证数字形式和取值范围，筛选合格后才更新统计量。

**3.**　将计算结果转为文字写入目标文件，再读回来核对。

**语法与用法**

文件统计题要明确输入格式、非法行处理和输出格式。通常读取一行、校验一行、累计一行，最后统一写出统计结果。

- `List<String> lines = Files.readAllLines(path, StandardCharsets.UTF_8);`　适合小文件，得到全部行。文件很大用 BufferedReader 循环。

- `String text = line.trim();`　去掉首尾空白；若题目要求忽略空行，应先检查 isEmpty。

- `int n = Integer.parseInt(text);`　格式错误在本轮处理。范围 0～100 的数据还要判边界。

- `sum += n; count++;`　仅合法成绩更新统计。

- `Files.write(outPath, Arrays.asList(result), StandardCharsets.UTF_8)`　按文本行写出结果并可重新读回核对。

**示例**　S8_8.java

```java
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;

public class S8_8 {
    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("report");
        Path src = dir.resolve("in.txt");
        Path dst = dir.resolve("out.txt");
        Files.write(src, Arrays.asList("60", "x", " 90 ", "101"),
                StandardCharsets.UTF_8);
        int total = 0;
        for (String s : Files.readAllLines(src, StandardCharsets.UTF_8)) {
            // 只保留一至三位数字，字母 x 会跳过这一轮。
            if (!s.trim().matches("[0-9]{1,3}")) {
                continue;
            }
            int n = Integer.parseInt(s.trim());
            // 101 通过了格式检查，仍需用数值上限排除。
            if (n <= 100) {
                total += n;
            }
        }
        Files.write(dst, Arrays.asList("sum=" + total), StandardCharsets.UTF_8);
        System.out.println(Files.readAllLines(dst, StandardCharsets.UTF_8).get(0));
    }
}
```

**输出**　`sum=150`

只计算 60 与 90。自行增加合法人数和平均分，先处理人数为 0 的情况，再做浮点除法。

**自己试**　101 在哪一步被排除？

**核对**　它有三位数字，格式合格，在数值上限判断时被排除。

## 易混概念对照

| 场景 | 类 | 结束标志 |
|---|---|---|
| 图片/压缩包 | InputStream/OutputStream | read()==-1 |
| UTF-8 文本 | Reader/Writer | read()==-1 |
| 按行读文本 | BufferedReader | readLine()==null |
| 键盘整数 | Scanner | hasNextInt() |

## 跟做和独立练习（自编，先不看附录）

### 8-A 跟做题：FileReport [CH08-03]
同样读取成绩文件，合法成绩求和及坏行计数，把结果写到 data/report.txt（覆盖），并打印同样一行。

**动手顺序**　先准备 data 目录，按行读取 UTF-8 文件并跳过空行。分别累计有效人数、总分和坏行数。把同一条结果写入报告并打印。　[对照完整代码](#ans8a)

样例 1：输入
```text
data/scores.txt
```
预期输出
```text
count=3 sum=180 bad=2
```

样例 2：输入
```text
data/missing.txt
```
预期输出
```text
IO_ERROR
```

### 8-B 独立题：ByteCopy [CH08-04]
输入源文件路径，复制到 data/copied.bin，输出 BYTES=实际复制字节数；不存在输出 IO_ERROR；禁止源路径与目标相同。使用 FileInputStream/FileOutputStream。

[对照完整代码](#ans8b)

样例 1：输入
```text
data/bytes.txt
```
预期输出
```text
BYTES=5
```

样例 2：输入
```text
data/empty.txt
```
预期输出
```text
BYTES=0
```

样例 3：输入
```text
data/missing.txt
```
预期输出
```text
IO_ERROR
```

**章末自查**　先复制一个空文件，再读含空行的文本。说出两种结束标志。

- [ ] 已独立完成两道题并核对边界结果。

[返回目录](#toc)

<a id="ch9"></a>
# 第 9 章 Java 多线程

会用 Thread/Runnable 创建线程，用 join 等待，理解生命周期、调度以及共享数据竞态；可用 synchronized 保证计数正确。

<a id="sec9_1"></a>
## 9.1 为什么使用多线程

**本节知识点**

**1.**　线程可让多个独立任务并发推进，执行先后通常不确定。

**2.**　start 发起新线程，join 让当前线程等待指定线程结束。

**3.**　并行计算时分开存放中间结果，汇总前确保所有写入已经完成。

**语法与用法**

多线程允许同一程序中的多个任务并发推进，例如分别计算奇数之和和偶数之和。程序需要考虑任务完成时间以及共享数据的一致性。

- `Thread t1 = new Thread(task1);`　将一个 Runnable 任务交给线程对象。

- `t1.start(); t2.start();`　启动两个任务，输出顺序通常随调度变化。

- `t1.join(); t2.join();`　让当前线程等待两者运行结束。

- `total = oddSum + evenSum;`　确保工作线程完成后再读取各自产生的结果。

**示例**　S9_1.java

```java
public class S9_1 {
    public static void main(String[] args) throws Exception {
        int[] result = new int[2];
        // 让第一个任务把 2 加 3 的结果写进第一个位置。
        Thread a = new Thread(() -> result[0] = 2 + 3);
        Thread b = new Thread(() -> result[1] = 4 + 5);
        a.start();
        b.start();
        // 两个任务都已启动，逐个等到结束再读数组。
        a.join();
        b.join();
        System.out.println(result[0] + result[1]);
    }
}
```

**输出**　`14`

先启动两个任务再等待。若启动 a 后立即等待 a，结束后才启动 b，两个工作任务就不能重叠执行。

**自己试**　为什么两个 start 要写在两次等待之前？

**核对**　这样两个任务都有机会并行执行。

<a id="sec9_2"></a>
## 9.2 线程的概念

**本节知识点**

**1.**　进程拥有运行资源，同一进程中的线程共享部分数据，各有执行栈。

**2.**　Runnable 描述任务，Thread 是执行任务的线程对象，二者可以分开创建。

**3.**　currentThread 返回当前执行线程，getName 可读出它的名称。

**语法与用法**

进程是运行中的程序及其资源，线程是进程内的一条执行路径。同一进程的多个线程可以共享对象和字段，但各自的方法执行栈不同。

- `Runnable task = () -> System.out.println(Thread.currentThread().getName());`　定义要在线程中执行的任务。

- `Thread t = new Thread(task, "worker");`　线程对象保存任务以及名称 worker。

- `t.start();`　发起新线程，当前线程继续执行。

- `Thread.currentThread()`　得到正在执行这条代码的线程，getName() 返回其名称。

**示例**　S9_2.java

```java
public class S9_2 {
    public static void main(String[] args) throws Exception {
        // 这条规则等到执行时才查询当前线程名。
        Runnable who = () -> System.out.println(Thread.currentThread().getName());
        // 把任务和名称交给同一个新线程。
        Thread t = new Thread(who, "worker");
        t.start();
        t.join();
    }
}
```

**输出**　`worker`

线程名只是标识。两个线程即使同名也是两个实例，不能用名字判断是否共享同一把锁。

**自己试**　把 "worker" 换为 "calc"，需要改 who 吗？

**核对**　不用，任务读取的是实际执行线程的名字。

<a id="sec9_3"></a>
## 9.3 线程的创建

**本节知识点**

**1.**　创建 Thread 对象时可以交给它一个 Runnable 任务。

**2.**　直接调用 run 由当前线程执行，调用 start 才请求启动新的执行线程。

**3.**　同一个 Thread 只能启动一次，等待结束可以调用 join。

**语法与用法**

创建线程时需要定义任务并启动线程。run 包含任务代码，start 请求 JVM 安排真正的新线程执行它。

- `Thread t = new Thread(() -> System.out.println("work"));`　创建线程，还没有开始执行。

- `t.start();`　新线程运行 run 方法。Thread 对象只能成功 start 一次。

- `t.run();`　只是普通方法调用，在调用者线程执行。

- `t.join();`　当前线程等待 t 结束，可能抛 InterruptedException。

**示例**　S9_3.java

```java
public class S9_3 {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> System.out.println(Thread.currentThread()
                .getName()), "job");
        // 主线程像调用普通方法一样执行任务。
        t.run();
        // 这次由名为 job 的新线程执行同一段任务。
        t.start();
        t.join();
    }
}
```

**输出**　`main / job`

在命令行运行时，第一次只是 main 调用普通方法，第二次由 job 执行。直接调用 run 不会消耗启动机会。

**自己试**　同一对象可以连续 start 两次吗？

**核对**　不能，再次启动会抛出 IllegalThreadStateException。

<a id="sec9_3_1"></a>
### 9.3.1 继承 Thread 创建线程

**本节知识点**

**1.**　继承 Thread 后重写公开、无参、无返回值的 run 方法。

**2.**　子类构造器通过 super 把名字交给父类保存。

**3.**　创建子类实例后调用 start，系统在新线程中调用 run。

**语法与用法**

继承 Thread 是定义线程的一种方式。子类重写 run 方法，将该线程负责的操作写在其中，main 创建实例后负责启动。

- `class Worker extends Thread`　继承 Thread 类。

- `Worker(String name) { super(name); }`　将线程名交给父类构造器。

- `@Override public void run() { ... }`　公开、无参、无返回值，写线程执行的实际任务。

- `Worker w = new Worker("worker"); w.start();`　创建并启动新线程。

**示例**　S9_3_1.java

```java
public class S9_3_1 {
    public static void main(String[] args) throws Exception {
        class Worker extends Thread {
            Worker(String name) {
                // 父类负责保存本次传入的线程名。
                super(name);
            }

            @Override
            public void run() {
                System.out.println(getName() + " done");
            }
        }
        Worker w = new Worker("T1");
        // 系统会调用上面覆盖的 run 方法。
        w.start();
        w.join();
    }
}
```

**输出**　`T1 done`

如果误写 run(int n)，启动时不会调用它。加上 @Override 可提前发现签名错误。

**自己试**　写成 run(int n) 会怎样？

**核对**　它是另一个方法，不能覆盖无参的 run，加上 @Override 会报错。

<a id="sec9_3_2"></a>
### 9.3.2 实现接口 Runnable 创建线程

**本节知识点**

**1.**　实现 Runnable 只需提供 public void run()，任务类仍可继承其他类。

**2.**　同一任务对象可以交给多个不同线程，各自调用 start。

**3.**　多个线程会共享任务对象的实例字段，修改共享状态时须考虑同步。

**语法与用法**

Runnable 将任务逻辑与线程对象分开。同一个任务类可以交给不同的 Thread 执行，也可以留出类本身的继承位置。

- `class Task implements Runnable`　实现 Runnable 接口。

- `@Override public void run() { ... }`　写具体工作，例如循环计算。

- `Task task = new Task(); Thread t = new Thread(task);`　把任务对象交给线程。

- `new Thread(task).start();`　若多个线程都使用同一个 task，则其成员字段共享，不能无保护地同时更新它们。

**示例**　S9_3_2.java

```java
public class S9_3_2 {
    public static void main(String[] args) throws Exception {
        class Job implements Runnable {
            public void run() {
                System.out.println("work");
            }
        }
        // 这里只创建一份任务对象。
        Runnable job = new Job();
        Thread a = new Thread(job);
        // 第二条线程也拿到同一个 job，两个线程分别执行一次。
        Thread b = new Thread(job);
        a.start();
        b.start();
        a.join();
        b.join();
    }
}
```

**输出**　`work / work`

输出两次说明两条线程都执行了任务，无法仅从内容判断哪条先执行。可给线程命名观察。

**自己试**　应该对 job 还是 a 调用 start？

**核对**　对线程 a 调用，Runnable 接口只规定 run。

**完整实操　ThreadMini [CH09-02]**

观察 start 与 join：输出 A 与 B 顺序可能变化，但 END 一定最后。

- 文件：[ch09/ThreadMini.java](ch09/ThreadMini.java)；工作目录：`ch09`；入口：`ThreadMini`。
- 编译：`javac -encoding UTF-8 -d . ThreadMini.java`；运行：`java ThreadMini`。

```java
public class ThreadMini {
    public static void main(String[] args) throws InterruptedException {
        Thread a = new Thread(() -> System.out.println("A"));
        Thread b = new Thread(() -> System.out.println("B"));
        a.start();
        b.start();
        // 等待工作线程完成后再执行主线程的收尾操作。
        a.join();
        b.join();
        System.out.println("END");
    }
}
```

预期：A 与 B 各出现一行（顺序可变），最后一行固定 END。

<a id="sec9_3_3"></a>
### 9.3.3 使用 Timer 创建线程

**本节知识点**

**1.**　Timer 负责调度，TimerTask 的 run 描述到时执行的操作。

**2.**　schedule 的延迟参数用毫秒表示，一次调度和周期调度的参数不同。

**3.**　CountDownLatch 可协调任务完成时间，计时器使用后要 cancel。

**语法与用法**

Timer 能让任务在延迟一段时间或每隔一段时间执行。Timer 本身负责调度，TimerTask 的 run 方法定义到时的动作。

- `Timer timer = new Timer();`　创建计时器，默认存在后台执行任务的线程。

- `TimerTask task = new TimerTask() { public void run() { ... } };`　定义定时任务。

- `timer.schedule(task, 1000);`　延迟约 1000 毫秒执行一次。

- `timer.schedule(task, 1000, 500);`　延迟约 1 秒后，每隔约 500 毫秒重复执行；这里应使用尚未安排的新任务对象。

- `timer.cancel();`　取消计时器的后续任务并释放其线程。

**示例**　S9_3_3.java

```java
import java.util.Timer;
import java.util.TimerTask;
import java.util.concurrent.CountDownLatch;

public class S9_3_3 {
    public static void main(String[] args) throws Exception {
        Timer timer = new Timer();
        CountDownLatch done = new CountDownLatch(1);
        try {
            // 任务体写在匿名类中，末尾的 10 指延迟毫秒数。
            timer.schedule(new TimerTask() {
                public void run() {
                    System.out.println("tick");
                    // 把计数从 1 减到 0，等待中的主线程可以继续。
                    done.countDown();
                }
            }, 10);
            done.await();
        } finally {
            timer.cancel();
        }
    }
}
```

**输出**　`tick`

主线程在 await 等待，任务调用 countDown 后才取消计时器。若安排后立刻 cancel，任务可能还没执行。

**自己试**　这里的 10 表示重复十次吗？

**核对**　表示延迟约 10 毫秒后安排执行，这个重载只安排一次。

<a id="sec9_3_4"></a>
### 9.3.4 实用案例：使用线程池创建线程

**本节知识点**

**1.**　线程池可复用工作线程，固定线程池限制同时工作的线程数。

**2.**　submit 提交有返回值的任务时得到 Future，get 在必要时等待结果。

**3.**　任务提交完要关闭线程池，finally 可保证清理代码执行。

**语法与用法**

线程池管理一批可复用的执行线程。短小任务很多时，可提交任务由池安排执行，而不用每个任务都创建一个新 Thread。

- `ExecutorService pool = Executors.newFixedThreadPool(3);`　最多由三个工作线程同时处理任务。

- `Future<Integer> f = pool.submit(() -> 3 + 5);`　提交有返回值的 Callable 任务，先获得 Future。

- `int result = f.get();`　等待计算完成并取回 8，处理 InterruptedException 和 ExecutionException。

- `pool.shutdown();`　不再接受新任务，已提交任务继续执行；建议放到 finally 中。

- `pool.execute(runnable)`　提交无返回值任务。

**示例**　S9_3_4.java

```java
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class S9_3_4 {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            // 这里保存以后取得整数结果的凭据，任务计算 2 乘 3。
            Future<Integer> a = pool.submit(() -> 2 * 3);
            Future<Integer> b = pool.submit(() -> 4 * 5);
            // 分别取到两个任务的数值后再相加。
            System.out.println(a.get() + b.get());
        } finally {
            // 不再接收新任务，已提交的任务仍可完成。
            pool.shutdown();
        }
    }
}
```

**输出**　`26`

先提交两个任务再取结果。若任务失败，get 会把失败报告给调用者。忘记关闭池可能导致程序迟迟不退出。

**自己试**　能直接写 a + b 吗？

**核对**　不能，先取结果，写 a.get() + b.get()。

<a id="sec9_4"></a>
## 9.4 线程的生命周期及调度

**本节知识点**

**1.**　线程可能处于新建、可运行、阻塞、等待、限时等待和终止六种状态。

**2.**　start 使新线程进入可运行状态，run 结束后线程终止。

**3.**　状态查询只是某一刻的观察值，不能靠一次查询控制执行先后。

**语法与用法**

Java 用 Thread.State 枚举描述线程的六种状态。状态会随执行进度和资源等待动态改变，因此一次查询只能说明观察时刻的状态。

- `Thread.State.NEW`　线程已创建但尚未 start。

- `RUNNABLE`　可运行或正被调度执行。Java 状态中不单分运行与就绪。

- `BLOCKED`　等待获取 synchronized 监视器锁。

- `WAITING / TIMED_WAITING`　分别等待无固定期限或有固定期限的条件，例如 join、sleep 等。

- `TERMINATED`　run 已正常或异常结束。调用 t.getState() 可查询当前状态。

**示例**　S9_4.java

```java
public class S9_4 {
    public static void main(String[] args) throws Exception {
        // 空任务也要经历从创建到结束的过程。
        Thread t = new Thread(() -> {
        });
        System.out.println(t.getState());
        t.start();
        // 正常等到线程结束后再查询，状态就确定为 TERMINATED。
        t.join();
        System.out.println(t.getState());
    }
}
```

**输出**　`NEW / TERMINATED`

刚 start 就查询时，短任务可能已经完成。RUNNABLE 同时涵盖有资格执行和正在执行。

**自己试**　为什么最后一次读取放在 join 之后？

**核对**　确保正常返回时目标线程已经结束。

<a id="sec9_4_1"></a>
### 9.4.1 线程生命周期

**本节知识点**

**1.**　isAlive 在启动后到终止前为真，线程等待时也可能存活。

**2.**　await 等待计数降为零，countDown 负责递减计数。

**3.**　先释放等待条件再 join，顺序颠倒可能导致双方互相等待。

**语法与用法**

生命周期练习常使用 CountDownLatch 控制任务何时继续。它保存一个计数，等待者在计数未归零时等待。

- `Thread t = new Thread(task); t.isAlive()`　启动前返回 false。

- `CountDownLatch gate = new CountDownLatch(1);`　设置初始计数为 1。

- `gate.await();`　线程等待计数变为 0，不需要轮询。

- `gate.countDown();`　计数递减，归零时释放等待者。

- `t.join();`　在释放 gate 后等待 t 结束，结束后 isAlive() 为 false。

**示例**　S9_4_1.java

```java
import java.util.concurrent.CountDownLatch;

public class S9_4_1 {
    public static void main(String[] args) throws Exception {
        CountDownLatch gate = new CountDownLatch(1);
        Thread t = new Thread(() -> {
            try {
                // 工作线程停在这里等待主线程放行。
                gate.await();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        t.start();
        System.out.println(t.isAlive());
        // 主线程让计数变成零，工作线程可以完成。
        gate.countDown();
        t.join();
        System.out.println(t.isAlive());
    }
}
```

**输出**　`true / false`

门闩未放行时线程无法结束。放行并等待结束后再检查，结果稳定为 false。

**自己试**　若把 join 写在 countDown 前面会怎样？

**核对**　主线程等子线程结束，子线程等主线程放行，双方会一直等下去。

<a id="sec9_4_2"></a>
### 9.4.2 线程调度和优先级

**本节知识点**

**1.**　线程优先级取值为 1 到 10，可使用 Thread 定义的常量。

**2.**　优先级只提供调度提示，不能用它保证输出次序。

**3.**　要让第二项必定晚于第一项，可等第一条线程结束后再启动第二条。

**语法与用法**

优先级是给线程调度器的建议，各平台对它的实现可能不同。不能把设置高优先级当成控制某个线程一定先执行的手段。

- `t.setPriority(Thread.MIN_PRIORITY)`　设置优先级为 1。

- `Thread.NORM_PRIORITY / Thread.MAX_PRIORITY`　分别为 5、10。

- `t.getPriority()`　读取当前设置的优先级。

- `t1.start(); t1.join(); t2.start();`　如果题目需要保证 t2 在 t1 完成之后开始，用等待机制明确顺序。

**示例**　S9_4_2.java

```java
public class S9_4_2 {
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> System.out.println("A"));
        Thread b = new Thread(() -> System.out.println("B"));
        // A 的优先级较低，仍不影响后面明确写出的等待顺序。
        a.setPriority(Thread.MIN_PRIORITY);
        b.setPriority(Thread.MAX_PRIORITY);
        a.start();
        // 等 A 完成后才启动 B，所以一定先看到 A。
        a.join();
        b.start();
        b.join();
    }
}
```

**输出**　`A / B`

B 优先级更高也会后输出，因为直到 A 结束后才启动。sleep 只暂停当前线程，而且不会释放已持有的监视器。

**自己试**　同时启动时能只靠高优先级保证先输出吗？

**核对**　不能，调度顺序没有这样的保证。

<a id="sec9_4_3"></a>
### 9.4.3 线程的终止

**本节知识点**

**1.**　sleep 暂停当前执行线程，参数以毫秒计，不会主动释放已持有的监视器。

**2.**　interrupt 发出请求，睡眠或等待中的线程可能收到 InterruptedException。

**3.**　捕获中断异常后应决定结束任务或恢复中断标志，避免无声忽略。

**语法与用法**

线程可以在任务正常完成时结束，也可以通过中断请求让任务主动退出。中断是一种协作机制，程序要合理处理被中断的情况。

- `Thread.sleep(500);`　使当前线程暂停约 500 毫秒，可能抛 InterruptedException。不会释放其持有的 synchronized 锁。

- `t.interrupt();`　请求目标线程处理其中断。若正在 sleep 或 join 等等待，可能立即收到 InterruptedException。

- `catch (InterruptedException e) { Thread.currentThread().interrupt(); }`　若当前层无法完整处理中断，可恢复标志，供上层判断。

- `return;`　当任务已收到退出请求且资源已清理时，可从 run 返回结束线程。

**示例**　S9_4_3.java

```java
public class S9_4_3 {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> {
            try {
                // 计划休眠一分钟，收到中断请求时可提前离开。
                Thread.sleep(60000);
            } catch (InterruptedException e) {
                // 抛出异常后标志已清除，重新设置它再退出任务。
                Thread.currentThread().interrupt();
                System.out.println("stop");
            }
        });
        t.start();
        t.interrupt();
        t.join();
    }
}
```

**输出**　`stop`

即使请求在进入 sleep 前到达，sleep 也会检测到标志。捕获后不要无条件重进原来的无限循环。

**自己试**　若想休眠半秒传多少？

**核对**　500。

<a id="sec9_4_4"></a>
### 9.4.4 实用案例：周期性检测中断结束线程

**本节知识点**

**1.**　运行中的任务需要主动检查中断，interrupt 不会强制停止任意循环。

**2.**　isInterrupted 查询目标线程的标志且不清除，Thread.interrupted 查询并清除当前线程标志。

**3.**　循环条件前的叹号表示未收到中断才继续，退出后可集中清理。

**语法与用法**

不停循环的线程不会因为调用 interrupt 就自动停止。任务需要在循环边界检查中断状态，发现请求后结束任务。

- `while (!Thread.currentThread().isInterrupted())`　当前线程未被中断时继续工作。

- `t.interrupt();`　主线程请求工作线程停止。

- `Thread.currentThread().isInterrupted()`　读取当前线程中断状态，不会清除它。

- `Thread.interrupted()`　读取并清除当前线程的中断状态，使用时注意不同含义。

- `t.join();`　发送请求后等待线程完成清理并退出。

**示例**　S9_4_4.java

```java
public class S9_4_4 {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> {
            long n = 0;
            // 每轮开头都查看当前线程是否收到停止请求。
            while (!Thread.currentThread().isInterrupted()) {
                n++;
            }
            System.out.println("exit");
        });
        t.start();
        // 主线程发出请求，工作线程下次判断时退出。
        t.interrupt();
        t.join();
    }
}
```

**输出**　`exit`

循环次数取决于调度，不要把某个固定次数当预期结果。只用 exit 核对线程已配合终止。

**自己试**　若去掉 ! 会怎样？

**核对**　初始没有被中断时条件为假，循环一次也不做。

**完整实操　TimerInterrupt（ch09） [CH09-06]**

**任务：** 9.3.3、9.4.3–9.4.4：Timer 安排一次任务；中断一个等待的线程。

**从零实现：** TimerTask.run 定义任务，schedule 指定毫秒延迟；完成后 cancel。Thread.sleep 被 interrupt 打断，catch 后结束 run，主线程 join。

**边界和验收：** 中断是协作信号而不是直接杀死线程；不要使用已废弃 stop。

**文件：** `ch09/TimerInterrupt.java`，在该目录执行 `javac -encoding UTF-8 TimerInterrupt.java`，再执行 `java TimerInterrupt`。

输入：
```text
（无输入）
```
输出：
```text
TICK
STOP
END
```

```java
import java.util.Timer;
import java.util.TimerTask;
import java.util.concurrent.CountDownLatch;

public class TimerInterrupt {
    public static void main(String[] args) throws InterruptedException {
        CountDownLatch done = new CountDownLatch(1);
        Timer timer = new Timer();
        timer.schedule(new TimerTask() {
            public void run() {
                System.out.println("TICK");
                done.countDown();
            }
        }, 50);
        done.await();
        timer.cancel();
        Thread t = new Thread(() -> {
            try {
                Thread.sleep(10000);
            } catch (InterruptedException e) {
                System.out.println("STOP");
                return;
            }
        });
        t.start();
        // 发出中断请求，正在工作的线程负责响应。
        t.interrupt();
        t.join();
        System.out.println("END");
    }
}
```

<a id="sec9_5"></a>
## 9.5 多线程互斥与同步

**本节知识点**

**1.**　自增包含读取、运算、写回，多线程交错执行可能丢失更新。

**2.**　synchronized 静态方法锁住对应的类对象，实例同步方法锁住当前实例。

**3.**　共享写入必须由同一把锁保护，join 用于等任务完成，作用不同。

**语法与用法**

多个线程同时更新同一变量时，结果可能受到交错执行影响。比如 value++ 包含读取、加一和写回，两个线程可能读取相同的旧值。

- `synchronized void add() { value++; }`　对同一个对象调用此实例方法时，同一时刻只有一个线程进入持有该对象监视器的区域。

- `synchronized (lock) { value++; }`　用指定 lock 对象作为监视器，保护花括号中的操作。

- `static synchronized void add()`　获取该类对应 Class 对象的监视器，常用于保护静态共享状态。

- `t.join();`　保证 t 完成后再读取结果，不会自动保护线程运行期间的复合更新操作。

**示例**　S9_5.java

```java
public class S9_5 {
    static int n;

    // 所有线程都要取得同一个类对象的锁才能进入。
    static synchronized void add() {
        n++;
    }

    public static void main(String[] args) throws Exception {
        Runnable job = () -> {
            // 每条线程调用一千次，两条完成后共增加两千次。
            for (int i = 0; i < 1000; i++) {
                add();
            }
        };
        Thread a = new Thread(job);
        Thread b = new Thread(job);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(n);
    }
}
```

**输出**　`2000`

静态同步方法锁住对应的 Class 对象。join 处理何时读取结果，锁处理更新时会不会互相覆盖。

**自己试**　两条线程各调用 1000 次，初值为 0，最后是多少？

**核对**　都完成后是 2000。

<a id="sec9_5_1"></a>
### 9.5.1 线程的互斥

**本节知识点**

**1.**　临界区是必须互斥执行的共享操作，锁要使用同一个稳定对象。

**2.**　检查库存和扣减库存必须在同一同步块中，不能只锁其中一步。

**3.**　退出 synchronized 块自动释放监视器，即使因异常退出也一样。

**语法与用法**

临界区是访问共享状态并需要保持一致性的代码。售票的检查剩余票数和扣减必须在同一把锁内执行，否则可能超卖。

- `private final Object lock = new Object();`　建立一个稳定的共享锁对象。多个线程操作同一售票实例时必须使用同一把锁。

- `synchronized (lock) { ... }`　进入块前获得锁，退出块（包括因异常退出）时释放锁。

- `if (tickets > 0) { tickets--; }`　检查及扣减应一起放在同步块内。

- `return false;`　没有余票时返回结果让工作线程结束，避免无限空循环。

**示例**　S9_5_1.java

```java
public class S9_5_1 {
    static class Stock {
        private int left = 1;
        private final Object lock = new Object();

        void sell() {
            // 先获得库存对象内部共用的锁，才可判断余量。
            synchronized (lock) {
                if (left > 0) {
                    // 检查与扣减没有分开，另一线程不能在两步之间插入。
                    left--;
                }
            }
        }
    }

    public static void main(String[] args) throws Exception {
        Stock s = new Stock();
        Thread a = new Thread(s::sell);
        Thread b = new Thread(s::sell);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(s.left);
    }
}
```

**输出**　`0`

只剩一件时，后进入的线程看到 0 就跳过。若每次调用都 new Object 作为锁，两个线程就无法互斥。

**自己试**　若每次进入前都新建不同的锁呢？

**核对**　两个线程可能同时通过检查，无法保护同一份库存。

**完整实操　CounterDemo [CH09-01]**

**题目：** 输入非负整数 n（≤100000）；启动两个共享 Counter 的线程，每个加 n 次，等待结束后输出总数 2n。非法 INVALID。

样例 1：输入
```text
10000
```
预期输出
```text
20000
```

样例 2：输入
```text
0
```
预期输出
```text
0
```

样例 3：输入
```text
-1
```
预期输出
```text
INVALID
```

**拆解：** Counter 内封装 value，inc 加同步；两个 Runnable 共享同一个对象；先 start 两个，再分别 join，最后读值。

- 文件：[ch09/CounterDemo.java](ch09/CounterDemo.java)；工作目录：`ch09`；入口：`CounterDemo`。
- 编译：`javac -encoding UTF-8 -d . CounterDemo.java`；运行：`java CounterDemo`。

```java
import java.util.Scanner;

public class CounterDemo {
    static class Counter {
        private int value;

        // 同一时刻只有一个获得该锁的线程能够更新计数。
        synchronized void inc() {
            value++;
        }

        synchronized int get() {
            return value;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner s = new Scanner(System.in);
        if (!s.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int n = s.nextInt();
        if (n < 0 || n > 100000) {
            System.out.println("INVALID");
            return;
        }
        Counter c = new Counter();
        Runnable task = () -> {
            for (int i = 0; i < n; i++) {
                c.inc();
            }
        };
        Thread a = new Thread(task);
        Thread b = new Thread(task);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(c.get());
    }
}
```

**关键代码为什么这样写：** 两个线程必须锁同一个 Counter；join 后最终结果一定 2n，线程先后顺序不保证；未同步的 count++ 可能丢失更新。

**常见错误及修正：** new 两个 Counter 会分别计数；t.run() 不启动线程；没 join 可能提前打印；重复 start 会抛 IllegalThreadStateException。

<a id="sec9_5_2"></a>
### 9.5.2 线程的同步

**本节知识点**

**1.**　wait 与 notifyAll 必须在持有相同对象的监视器时调用。

**2.**　wait 暂时释放监视器，收到通知后需要重新获得它才能继续。

**3.**　用 while 反复检查条件，通知只表示可以重新检查，不保证条件仍满足。

**语法与用法**

互斥防止同时修改，同步协作则让线程按照条件等待和唤醒。例如生产者准备好数据之后，通知消费者读取。二者必须围绕同一共享条件和监视器合作。

- `synchronized (lock) { while (!ready) { lock.wait(); } }`　等待条件成立。wait 释放当前持有的 lock，唤醒后重新获取锁再继续判断。

- `synchronized (lock) { ready = true; lock.notifyAll(); }`　先在同一把锁内改变条件，再通知等待者。

- `lock.notify()`　唤醒一个等待同一监视器的线程，不能选择特定线程；notifyAll 唤醒全部等待者让它们重新竞争。

- `Thread.sleep(100)`　仅让当前线程暂时休眠，不释放已有监视器。不能代替 wait。

**示例**　S9_5_2.java

```java
public class S9_5_2 {
    static class Box {
        boolean ready;

        synchronized void put() {
            ready = true;
            // 先将状态改为就绪，再通知等待者。
            notifyAll();
        }

        synchronized void take() throws InterruptedException {
            // 未就绪就等待，醒来重新检查，确认可取后再往下执行。
            while (!ready) {
                wait();
            }
            ready = false;
            System.out.println("taken");
        }
    }

    public static void main(String[] args) throws Exception {
        Box box = new Box();
        Thread t = new Thread(() -> {
            try {
                box.take();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });
        t.start();
        box.put();
        t.join();
    }
}
```

**输出**　`taken`

若生产者先执行，ready 已为真，消费者就不等待。若消费者先执行，会释放锁等待生产者通知。

**自己试**　若 put 先执行会丢掉这次数据吗？

**核对**　本例不会，ready 已为真，take 进入后跳过等待。

<a id="sec9_5_3"></a>
### 9.5.3 实用案例：使用显式锁实现多线程互斥

**本节知识点**

**1.**　Lock 定义显式互斥操作，ReentrantLock 是常用实现类。

**2.**　成功调用 lock 之后立即进入 try，在 finally 中调用 unlock。

**3.**　多条执行路径应使用同一个锁，每次成功取得后都要对应一次释放。

**语法与用法**

ReentrantLock 提供手动加锁、解锁的方式，适合需要显式管理互斥的操作。最基本写法要保证成功加锁后任何路径都能解锁。

- `Lock lock = new ReentrantLock();`　创建多个线程共享的锁对象，通常作为 final 字段。

- `lock.lock();`　申请锁，取得锁后才能进入临界区。

- `try { value++; } finally { lock.unlock(); }`　不论操作是否异常，finally 都释放本次成功取得的锁。

- `lock.tryLock()`　尝试获取锁，返回 true 才应进入临界区并在离开时释放。不要在获取失败时 unlock。

**示例**　S9_5_3.java

```java
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class S9_5_3 {
    static final Lock lock = new ReentrantLock();
    static int n;

    static void add() {
        // 点号左边是锁对象，右边是获取锁的方法。
        lock.lock();
        try {
            n++;
        } finally {
            // 即使更新过程中发生异常也能释放锁。
            lock.unlock();
        }
    }

    public static void main(String[] args) throws Exception {
        Thread a = new Thread(S9_5_3::add);
        Thread b = new Thread(S9_5_3::add);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(n);
    }
}
```

**输出**　`2`

锁对象不能在 add 内临时创建。若去掉 finally，异常路径可能一直持有锁，其他线程就会卡住。

**自己试**　能在 try 里 n++ 后直接写 unlock 代替 finally 吗？

**核对**　若中途抛异常，后面的解锁可能被跳过。

**完整实操　PoolLockDemo（ch09） [CH09-05]**

**任务：** 9.3.4、9.5.3：用线程池同时执行两个任务，显式锁保护计数。

**从零实现：** 创建共享 Counter，再创建固定两个工作线程的池；submit 两个任务，Future.get 等待完成；lock 和 unlock 用 try-finally 配对；关闭线程池。

**边界和验收：** 线程调度顺序不固定，最终必须 2000，且程序应自行退出。

**文件：** `ch09/PoolLockDemo.java`，在该目录执行 `javac -encoding UTF-8 PoolLockDemo.java`，再执行 `java PoolLockDemo`。

输入：
```text
（无输入）
```
输出：
```text
2000
```

```java
import java.util.concurrent.*;
import java.util.concurrent.locks.*;

public class PoolLockDemo {
    static class Counter {
        int count;
        final Lock lock = new ReentrantLock();

        void add() {
            lock.lock();
            try {
                count++;
            } finally {
                // 在收尾分支中释放锁，避免后续任务一直等待。
                lock.unlock();
            }
        }
    }

    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        Counter c = new Counter();
        try {
            Future<?> a = pool.submit(() -> {
                for (int i = 0; i < 1000; i++) {
                    c.add();
                }
            });
            Future<?> b = pool.submit(() -> {
                for (int i = 0; i < 1000; i++) {
                    c.add();
                }
            });
            a.get();
            b.get();
            System.out.println(c.count);
        } finally {
            pool.shutdown();
        }
    }
}
```

<a id="sec9_6"></a>
## 9.6 多线程实训任务

**本节知识点**

**1.**　共享余票与销量属于同一份状态，需放在同一次同步操作中更新。

**2.**　布尔方法可在判断条件时完成操作，返回假就停止循环。

**3.**　多个线程都结束后核对余票非负、销量加余票等于初始数量。

**语法与用法**

售票、余额或共享累加题首先要找出哪些状态属于同一个共享对象，然后把所有互相关联的检查与更新放在同一临界区中。

- `Counter c = new Counter();`　在创建多个工作线程之前创建共享实例，而非每个线程各自 new。

- `synchronized boolean sell()`　同步方法内部完成判断、扣减和记录销量，返回成功或失败。

- `while (c.sell()) { ... }`　每个工作线程反复尝试，直到没有可售票。

- `t1.join(); t2.join();`　全部任务完成后打印统计，核对 sold + remaining 等于初始票数。

**示例**　S9_6.java

```java
public class S9_6 {
    static int left = 5;
    static int sold;

    static synchronized boolean sell() {
        if (left == 0) {
            return false;
        }
        // 成功售出一张票，余票减一，下一句销量加一。
        left--;
        sold++;
        return true;
    }

    public static void main(String[] args) throws Exception {
        Runnable r = () -> {
            // 每次判断已经卖一次，无票时返回 false 并结束。
            while (sell()) {
            }
        };
        Thread a = new Thread(r);
        Thread b = new Thread(r);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(sold + " " + left);
    }
}
```

**输出**　`5 0`

检查 sold + left 始终等于初始票数。再试 0 张、1 张和三个售票线程，不能要求每个窗口都一定卖到票。

**自己试**　循环体空着，卖票动作发生在哪里？

**核对**　发生在每次求条件值时调用的 sell 方法里。

## 易混概念对照

| 方法 | 作用 |
|---|---|
| start() | 新线程执行 run |
| run() | 普通调用，不启动新线程 |
| sleep(ms) | 当前线程休眠，不释放锁 |
| join() | 等目标线程结束 |
| wait() | 在持有监视器时等待并释放该锁 |

## 跟做和独立练习（自编，先不看附录）

### 9-A 跟做题：ThreeCounter [CH09-03]
改为三个线程，每个执行 n 次加 2；结果 6n，n 为 0～100000 的整数，非法输入输出 INVALID。

**动手顺序**　先在循环外创建一个计数器，把加 2 放进同步方法。启动三个线程，再逐一 join。先用 n = 1 验证结果为 6。　[对照完整代码](#ans9a)

样例 1：输入
```text
100
```
预期输出
```text
600
```

样例 2：输入
```text
0
```
预期输出
```text
0
```

### 9-B 独立题：TicketDemo [CH09-04]
输入 0–1000 张票，两个售票线程每次售一张，售完结束；输出 sold=初始票数 left=0，不超售。

[对照完整代码](#ans9b)

样例 1：输入
```text
20
```
预期输出
```text
sold=20 left=0
```

样例 2：输入
```text
0
```
预期输出
```text
sold=0 left=0
```

**章末自查**　把票数换成 1，让三个线程竞争，检查总销量、余票和结束条件。

- [ ] 已独立完成两道题并核对边界结果。

[返回目录](#toc)

<a id="ch10"></a>
# 第 10 章 GUI 程序设计

能从 main 创建 Swing 窗口；会用面板、组件、布局和监听器；构建 JTree 和 JTable 并响应选择；会区别 Swing 与 AWT。

<a id="sec10_1"></a>
## 10.1 为什么学习 GUI 程序设计

**本节知识点**

**1.**　图形界面由组件展示状态，事件决定何时执行处理代码。

**2.**　按钮是事件源，监听器在注册后等待触发，标签用于展示结果。

**3.**　setText 写入显示文字，getText 读取当前文字，doClick 可模拟点击。

**语法与用法**

图形界面程序通常由控件、布局和事件三部分组成。先创建窗口、按钮等组件，再指定组件放在哪里，最后规定点击按钮时执行什么动作。

- `JButton button = new JButton("计算");`　创建显示“计算”文字的按钮，尚未放入窗口。

- `JLabel label = new JLabel("等待");`　创建显示结果的标签。

- `button.addActionListener(e -> label.setText("完成"));`　登记响应动作，按钮点击后将标签文字改为“完成”。

- `button.doClick();`　程序模拟一次点击，随后 label.getText() 应得到 完成。

**示例**　S10_1.java

```java
import javax.swing.JButton;
import javax.swing.JLabel;
import javax.swing.SwingUtilities;

public class S10_1 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JButton button = new JButton("OK");
            JLabel result = new JLabel("wait");
            // 这里登记点击后的动作，注册时还没有改标签。
            button.addActionListener(e -> result.setText("done"));
            System.out.println(result.getText());
            // 模拟一次点击，标签内容从 wait 变成 done。
            button.doClick();
            System.out.println(result.getText());
        });
    }
}
```

**输出**　`wait / done`

创建监听器时标签仍是 wait，点击后才变成 done。短例在控制台核对组件状态，完整窗口见后续实操。

**自己试**　若删去 doClick，两次打印分别是什么？

**核对**　都是 wait，登记动作时没有改文字。

<a id="sec10_2"></a>
## 10.2 基于 Swing 的简单界面设计

**本节知识点**

**1.**　JFrame 是顶层窗口，JPanel 用来组合组件，控件需要加入容器才能显示。

**2.**　先设置内容和关闭方式，再用 pack 计算尺寸，最后设为可见。

**3.**　窗口的显示需要图形环境，无显示环境仍可检查轻量组件的结构。

**语法与用法**

Swing 用 JFrame 表示顶层窗口，用 JPanel 等容器组合普通组件。组件必须加入可见容器的层级中，用户才能在窗口内看到它们。

- `JFrame f = new JFrame("练习");`　创建标题为练习的窗口。

- `f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);`　指定用户关闭窗口时结束这个独立练习程序。

- `JPanel panel = new JPanel(); panel.add(new JButton("OK"));`　创建面板并添加按钮。

- `f.add(panel); f.pack();`　把面板加入窗口，根据组件首选大小计算窗体尺寸。

- `f.setVisible(true);`　最后显示窗口；如果只创建对象但没有显示，则看不到界面。

**示例**　S10_2.java

```java
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

public class S10_2 {
    static void show(JPanel p) {
        JFrame f = new JFrame("Demo");
        f.setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);
        // 把已经放好控件的面板作为窗口主体。
        f.setContentPane(p);
        // 按面板与控件的首选尺寸决定窗口大小。
        f.pack();
        f.setVisible(true);
    }

    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel p = new JPanel();
            p.add(new JLabel("Name"));
            p.add(new JTextField(8));
            System.out.println(p.getComponentCount());
            if (!java.awt.GraphicsEnvironment.isHeadless()) {
                show(p);
            }
        });
    }
}
```

**输出**　`2`

桌面运行会看到标签和输入框。pack 根据首选大小安排窗口，放到 add 之后调用。关闭窗口后再运行下一题。

**自己试**　JTextField(8) 限制只能写八个字吗？

**核对**　8 指首选显示列数，输入长度可以超过它。

<a id="sec10_2_1"></a>
### 10.2.1 Swing 简介

**本节知识点**

**1.**　Swing 大多数组件应在事件分派线程中创建和更新。

**2.**　invokeLater 提交任务后立即返回，invokeAndWait 会等待任务完成。

**3.**　事件分派线程不应再次调用 invokeAndWait，也应避免执行耗时操作。

**语法与用法**

Swing 有专门的事件分派线程（EDT），负责响应鼠标、键盘事件和刷新组件。为了减少并发修改问题，创建及更新大多数 Swing 控件应在此线程上完成。

- `SwingUtilities.invokeLater(() -> createGUI());`　将界面创建任务放到事件队列中，当前线程不等待结果。

- `SwingUtilities.invokeAndWait(() -> createGUI());`　将任务交给 EDT 并等待完成，只能从非 EDT 线程调用。

- `SwingUtilities.isEventDispatchThread()`　查询当前执行代码是否位于 EDT。

- `button.addActionListener(e -> ... )`　正常按钮事件回调由 EDT 执行，避免在里面直接进行长时间的耗时计算。

**示例**　S10_2_1.java

```java
import javax.swing.JLabel;
import javax.swing.SwingUtilities;

public class S10_2_1 {
    public static void main(String[] args) throws Exception {
        // 从主线程把创建标签的工作提交到界面线程。
        SwingUtilities.invokeAndWait(() -> {
            JLabel label = new JLabel("OK");
            // 检查本行所在线程，正常情况下得到 true。
            System.out.println(SwingUtilities.isEventDispatchThread());
            System.out.println(label.getText());
        });
    }
}
```

**输出**　`true / OK`

打印 true 表示组件在事件分派线程中操作。若按钮事件里长时间 sleep，重绘和其他点击也会被阻塞。

**自己试**　要读取标签文字用哪一句？

**核对**　label.getText()。

<a id="sec10_2_2"></a>
### 10.2.2 Swing 的类层次结构

**本节知识点**

**1.**　Component 表示可显示的组件，Container 在此基础上还能容纳子组件。

**2.**　add 建立父子关系，getParent 取得当前直接父容器。

**3.**　setEnabled 控制是否可交互，与显示、移除组件是不同操作。

**语法与用法**

窗口和容器都能组织组件，容器本身也可以作为其他容器的子组件。例如 JFrame 里可以有 JPanel，JPanel 里可再放按钮和文字框。

- `Component c = new JButton("OK");`　按钮是可显示的组件。

- `Container panel = new JPanel(); panel.add(c);`　面板是容器，可以存放其他组件。

- `c.getParent()`　返回直接容纳它的容器，例如 panel。

- `panel.getComponentCount()`　统计其直接子组件数。

- `c.setEnabled(false);`　禁止用户与按钮交互；setVisible(false) 则控制能否看到它，两者用途不同。

**示例**　S10_2_2.java

```java
import java.awt.Component;
import java.awt.Container;
import javax.swing.JButton;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_2_2 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            Container host = new JPanel();
            Component child = new JButton("Save");
            // 加入后 child 的直接父容器就是 host。
            host.add(child);
            // 按钮仍在面板里，只是暂时不能使用。
            child.setEnabled(false);
            System.out.println(child.getParent() == host);
            System.out.println(child.isEnabled());
        });
    }
}
```

**输出**　`true / false`

父容器关系由 add 建立。若要调用按钮独有的 doClick，需要 JButton 类型的引用。

**自己试**　如何重新启用？

**核对**　child.setEnabled(true);

<a id="sec10_2_3"></a>
### 10.2.3 常见 GUI 组件

**本节知识点**

**1.**　JTextField 保存单行文字，JLabel 显示结果，二者均可读写文本。

**2.**　JCheckBox 的选中状态是布尔值，可作为 if 的条件。

**3.**　JComboBox 选项下标从零开始，选中下标和选中内容要分别读取。

**语法与用法**

常见控件的选择取决于如何输入或显示数据。按钮触发动作，文本框接收文字，标签显示结果，复选框表示真假，下拉列表选择一项。

- `JTextField input = new JTextField(12);`　创建单行文本输入框，12 表示首选列宽。input.getText() 返回 String，setText("80") 可修改。

- `JLabel label = new JLabel("结果");`　用于显示文字，label.setText("90") 刷新内容。

- `JButton btn = new JButton("计算");`　创建按钮，addActionListener 注册点击处理。

- `JCheckBox check = new JCheckBox("及格");`　check.isSelected() 得到是否勾选的 boolean；setSelected(true) 可设置选中。

- `JComboBox<String> box = new JComboBox<>(new String[]{"A","B"});`　下拉列表，getSelectedItem() 取得选项内容，getSelectedIndex() 返回下标，未选中为 -1。

**示例**　S10_2_3.java

```java
import javax.swing.JCheckBox;
import javax.swing.JComboBox;
import javax.swing.JLabel;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

public class S10_2_3 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JTextField name = new JTextField(" Li ");
            JCheckBox ok = new JCheckBox("pass", true);
            JComboBox<String> box = new JComboBox<>(new String[] {"A", "B"});
            // 选择第二个选项 B。
            box.setSelectedIndex(1);
            JLabel result = new JLabel();
            // 勾选时把姓名去掉首尾空格，再与所选项拼到一起。
            if (ok.isSelected()) {
                result.setText(name.getText().trim() + box.getSelectedItem());
            }
            System.out.println(result.getText());
        });
    }
}
```

**输出**　`LiB`

下标 1 选中第二项。输入框的列数只影响首选宽度，无法限制可输入的字符数量。

**自己试**　改为 setSelectedIndex(0) 后得到什么？

**核对**　在勾选状态下得到 LiA。

<a id="sec10_2_4"></a>
### 10.2.4 基于 AWT 的 GUI 程序

**本节知识点**

**1.**　AWT 常用 Frame、Panel 和 Button 组织界面，类名与 Swing 对应组件不同。

**2.**　EventQueue 可把创建窗口的任务交给界面线程。

**3.**　WindowAdapter 提供空实现，只需覆盖关心的事件，关闭时用 dispose 释放窗口资源。

**语法与用法**

AWT 是较早的 Java 界面工具包，Swing 很多功能建立在 AWT 基础之上。使用 AWT 时窗口和普通控件分别使用 Frame、Panel、Button 等类。

- `Frame f = new Frame("AWT");`　创建 AWT 窗口，需要 import java.awt.*。

- `Panel p = new Panel(); p.add(new Button("OK"));`　创建面板并添加按钮。

- `f.addWindowListener(new WindowAdapter() { public void windowClosing(WindowEvent e) { f.dispose(); } });`　登记关闭事件，将窗口资源释放。

- `EventQueue.invokeLater(() -> createGUI());`　在 AWT 事件线程执行创建过程。

- `f.setSize(300,200); f.setVisible(true);`　设置像素尺寸再显示。

**示例**　S10_2_4.java

```java
import java.awt.Button;
import java.awt.FlowLayout;
import java.awt.Frame;
import java.awt.Panel;
import java.awt.event.WindowAdapter;
import java.awt.event.WindowEvent;

public class S10_2_4 {
    public static void main(String[] args) throws Exception {
        Panel p = new Panel(new FlowLayout());
        System.out.println(p.getComponentCount());
        if (!java.awt.GraphicsEnvironment.isHeadless()) {
            java.awt.EventQueue.invokeLater(() -> {
                Frame f = new Frame("AWT");
                p.add(new Button("OK"));
                f.add(p);
                // 把下面的适配器登记为窗口事件的接收者。
                f.addWindowListener(new WindowAdapter() {
                    @Override
                    public void windowClosing(WindowEvent e) {
                        // 用户发出关闭请求时释放这个窗口。
                        f.dispose();
                    }
                });
                f.pack();
                f.setVisible(true);
            });
        }
    }
}
```

**输出**　`0`

控制台先显示空面板的组件数。桌面运行时随后会看到 OK 按钮，点击窗口关闭图标释放窗口。

**自己试**　为什么方法名不能随便改？

**核对**　要覆盖适配器已有的 windowClosing，改名后不会按这个事件调用。

<a id="sec10_3"></a>
## 10.3 界面布局

**本节知识点**

**1.**　布局管理器决定容器如何给直接子组件分配位置与空间。

**2.**　嵌套面板可让不同区域各自使用一种布局。

**3.**　getComponentCount 只统计直接子组件，内层组件要向对应面板查询。

**语法与用法**

布局管理器负责在容器里计算组件的位置与大小，能够适应窗口尺寸和控件首选尺寸。复杂界面可将多个 JPanel 按区域组合。

- `panel.setLayout(new FlowLayout());`　按顺序逐行放置组件。

- `panel.setLayout(new BorderLayout());`　将容器分为五个区域，add 时指定约束。

- `panel.setLayout(new GridLayout(2, 3));`　等尺寸网格布局。

- `panel.add(childPanel);`　可以在子面板内使用另一种布局；父布局只管理直接子组件。

**示例**　S10_3.java

```java
import java.awt.BorderLayout;
import javax.swing.JButton;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_3 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            // 外层按区域分配空间。
            JPanel outer = new JPanel(new BorderLayout());
            JPanel buttons = new JPanel();
            buttons.add(new JButton("A"));
            buttons.add(new JButton("B"));
            // 两个按钮先组成一个面板，外层底部只收到这一个面板。
            outer.add(buttons, BorderLayout.SOUTH);
            System.out.println(outer.getComponentCount() + " " + buttons
                    .getComponentCount());
        });
    }
}
```

**输出**　`1 2`

外层只有一个子面板，两个按钮在内层。想让两个按钮同时位于南区，应把整个面板加到南区。

**自己试**　要把两个按钮一起放到顶部怎么改？

**核对**　把 SOUTH 改成 NORTH。

<a id="sec10_3_1"></a>
### 10.3.1 无布局管理器布局

**本节知识点**

**1.**　将布局设为 null 后由程序负责设置每个控件的位置和大小。

**2.**　setBounds 的参数依次是横坐标、纵坐标、宽和高，坐标相对父组件左上角。

**3.**　绝对位置不会随窗口尺寸自动调整，字体或缩放变化可能造成遮挡。

**语法与用法**

把容器的布局管理器设为 null 后，程序员要自己提供每个控件的位置和尺寸。适合理解坐标，但窗口缩放时不会自动调整。

- `panel.setLayout(null);`　关闭自动布局。

- `button.setBounds(20, 30, 100, 40);`　相对于父面板左上角，横坐标 20、纵坐标 30、宽 100、高 40。

- `panel.add(button);`　把控件放入容器。

- `button.setLocation(40, 30) / button.setSize(120, 40)`　分别修改坐标或尺寸；若使用自动布局，布局管理器可能重新安排这些值。

**示例**　S10_3_1.java

```java
import javax.swing.JButton;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_3_1 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            // 这个面板不会替按钮安排位置。
            JPanel p = new JPanel(null);
            JButton b = new JButton("OK");
            // 左上角向右 20、向下 10，按钮宽 80、高 30。
            b.setBounds(20, 10, 80, 30);
            p.add(b);
            System.out.println(b.getX() + " " + b.getWidth());
        });
    }
}
```

**输出**　`20 80`

无布局时忘记设置大小可能导致按钮不可见。缩放窗口后坐标不会自动适配，固定坐标题再采用这种方法。

**自己试**　只把按钮右移 5 像素呢？

**核对**　改成 b.setBounds(25, 10, 80, 30);

<a id="sec10_3_2"></a>
### 10.3.2 FlowLayout

**本节知识点**

**1.**　FlowLayout 按加入顺序逐行放置组件，空间不足时换行。

**2.**　构造参数可指定对齐方式、水平间隔和垂直间隔。

**3.**　组件的首选尺寸与容器可用宽度共同决定一行可以摆放几个。

**语法与用法**

FlowLayout 像在一行文字中依次放控件，一行空间不足时换下一行。JPanel 的默认布局通常就是 FlowLayout。

- `new FlowLayout()`　默认居中，使用默认水平和垂直间隔。

- `new FlowLayout(FlowLayout.LEFT, 10, 5)`　左对齐，水平间隔 10 像素、垂直间隔 5 像素。

- `panel.add(a); panel.add(b);`　依次加入两个控件，按加入顺序摆放。

- `FlowLayout.CENTER / RIGHT`　分别使每行组件居中、靠右。

**示例**　S10_3_2.java

```java
import java.awt.Dimension;
import java.awt.FlowLayout;
import javax.swing.JButton;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_3_2 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            // 每行从左边开始摆，水平间距为 5，垂直间距为 8。
            JPanel p = new JPanel(new FlowLayout(FlowLayout.LEFT, 5, 8));
            p.setSize(120, 100);
            for (int i = 0; i < 2; i++) {
                JButton b = new JButton("OK");
                b.setPreferredSize(new Dimension(70, 25));
                p.add(b);
            }
            // 宽 120 容不下两个宽 70 的按钮，第二个会换行。
            p.doLayout();
            System.out.println(p.getComponent(1).getY() > p.getComponent(0).getY());
        });
    }
}
```

**输出**　`true`

两个按钮合计需要 140 像素，容器只有 120 像素。把宽度改成 200，再运行就会得到 false。

**自己试**　getComponent(1) 取哪一个？

**核对**　第二个，组件下标从 0 开始。

<a id="sec10_3_3"></a>
### 10.3.3 BorderLayout

**本节知识点**

**1.**　BorderLayout 将空间划分为上、下、左、右和中央区域。

**2.**　上下区域主要使用首选高度，左右区域主要使用首选宽度，中央获得剩余空间。

**3.**　同一区域要放多个组件时应先把它们装到同一面板中。

**语法与用法**

BorderLayout 将容器分为北、南、东、西和中央，适合工具栏、侧栏、正文和状态栏布局。中央会占用其他区域之外的剩余空间。

- `f.setLayout(new BorderLayout());`　设置边界布局。

- `f.add(top, BorderLayout.NORTH);`　顶部区域；底部使用 BorderLayout.SOUTH。

- `f.add(side, BorderLayout.WEST);`　左侧区域，右侧使用 EAST。

- `f.add(content, BorderLayout.CENTER);`　正文放在中央。省略约束默认中央。

- `JPanel top = new JPanel(new FlowLayout());`　如果顶部需要多个按钮，先加到这个面板，再将整个 top 加到 NORTH。

**示例**　S10_3_3.java

```java
import java.awt.BorderLayout;
import java.awt.Dimension;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_3_3 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel p = new JPanel(new BorderLayout());
            JLabel top = new JLabel("Title");
            top.setPreferredSize(new Dimension(100, 20));
            // 标题占顶部，使用指定的首选高度 20。
            p.add(top, BorderLayout.NORTH);
            JPanel center = new JPanel();
            p.add(center, BorderLayout.CENTER);
            p.setSize(200, 120);
            p.doLayout();
            // 总高度 120 扣去顶部 20，中央剩 100。
            System.out.println(center.getHeight());
        });
    }
}
```

**输出**　`100`

顶部占 20，高度余下 100。相同区域连续添加时，布局管理器只会按最后登记的组件安排该区域。

**自己试**　总高改为 150 呢？

**核对**　中间区域高 130。

<a id="sec10_3_4"></a>
### 10.3.4 GridLayout

**本节知识点**

**1.**　GridLayout 将区域均分成大小相同的格子，按加入顺序放置。

**2.**　行数为零时由列数和控件数量推算行数，行列数不能同时为零。

**3.**　计算单格尺寸要先扣掉间隔和边框占用的空间，再按行列数平分。

**语法与用法**

GridLayout 把容器按行列均分成相同大小的格子。常用于计算器按键、规则表格状按钮排列。

- `new GridLayout(2, 3)`　按两行三列布局；加入六个按钮时依次填满两行。

- `new GridLayout(2, 3, 5, 5)`　额外指定水平和垂直间隔各为 5。

- `new GridLayout(0, 3)`　列数为 3，行数根据控件数量推算。

- `panel.add(a); panel.add(b);`　按加入次序填入格子；元素首选尺寸不同也分得相同大小。

**示例**　S10_3_4.java

```java
import java.awt.Component;
import java.awt.GridLayout;
import javax.swing.JButton;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_3_4 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            // 固定两列，四个按钮正好占两行。
            JPanel p = new JPanel(new GridLayout(0, 2, 4, 2));
            for (int i = 0; i < 4; i++) {
                p.add(new JButton("" + i));
            }
            p.setSize(204, 82);
            p.doLayout();
            // 下标 3 是第四个按钮，宽为 100，高为 40。
            Component c = p.getComponent(3);
            System.out.println(c.getWidth() + " " + c.getHeight());
        });
    }
}
```

**输出**　`100 40`

水平方向减去 4 再除以 2，竖直方向减去 2 再除以 2。行列不能同时设为 0。

**自己试**　第三个按钮在什么位置？

**核对**　从左到右排列时在第二行第一列，对应下标 2。

**完整实操　LayoutMini [CH10-02]**

观察 GridLayout：窗口内 2×2 四个按钮；单击任意按钮将其文字改为 Clicked。改变窗口尺寸仍保持等宽等高。

- 文件：[ch10/LayoutMini.java](ch10/LayoutMini.java)；工作目录：`ch10`；入口：`LayoutMini`。
- 编译：`javac -encoding UTF-8 -d . LayoutMini.java`；运行：`java LayoutMini`。

```java
import javax.swing.*;
import java.awt.*;

public class LayoutMini {
    static void create() {
        JFrame f = new JFrame("Grid");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        // 按行列分配等大的格子。
        f.setLayout(new GridLayout(2, 2, 5, 5));
        for (int i = 1; i <= 4; i++) {
            JButton b = new JButton("B" + i);
            b.addActionListener(e -> b.setText("Clicked"));
            f.add(b);
        }
        f.setSize(320, 200);
        f.setVisible(true);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(LayoutMini::create);
    }
}
```

界面验收（需桌面环境）：
1. 点击 B2，文字变为 Clicked。
2. 调整窗口大小，四格等大小。

<a id="sec10_3_5"></a>
### 10.3.5 利用可视化工具进行布局

**本节知识点**

**1.**　读可视化工具生成的代码时先找父容器和 setLayout，再按 add 的顺序还原层级。

**2.**　后续需要读写的组件要保留引用，静态说明标签可直接创建后加入。

**3.**　文本框的列数提示首选宽度，不等于能输入的最大字符数。

**语法与用法**

GUI 设计工具可以生成一段初始化代码，但仍需要能够读懂其容器、布局和成员引用。考试中遇到生成代码可从 setLayout 和 add 开始分析。

- `private JTextField input;`　若后续事件处理需要读取 input，应保留它的引用。

- `input = new JTextField(10);`　为文本框创建对象，参数 10 提示首选列宽，不是输入上限。

- `panel.setLayout(new FlowLayout());`　确认当前父容器怎样排列组件。

- `panel.add(new JLabel("分数")); panel.add(input);`　标签先加入，再加入文本框；点击事件需要读 input 时使用 input.getText()。

**示例**　S10_3_5.java

```java
import java.awt.GridLayout;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

public class S10_3_5 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel form = new JPanel();
            // 表单一行两格，标签和输入框各占一格。
            form.setLayout(new GridLayout(1, 2));
            JTextField nameField = new JTextField(10);
            form.add(new JLabel("Name"));
            // 保存好输入框变量，以后能用它读取用户输入。
            form.add(nameField);
            System.out.println(nameField.getParent() == form);
            System.out.println(nameField.getColumns());
        });
    }
}
```

**输出**　`true / 10`

若预览中输入框跑到其他区域，先看组件树的父节点。没有设计器时也能按这几行手写相同布局。

**自己试**　把输入框和标签改为上下排列呢？

**核对**　用 new GridLayout(2, 1)。

<a id="sec10_3_6"></a>
### 10.3.6 实用案例：布局复杂界面

**本节知识点**

**1.**　复杂界面可先切分顶部工具栏、正文和状态栏，再逐区安排子布局。

**2.**　FlowLayout 适合同排控件，BorderLayout 让正文随窗口伸缩。

**3.**　可滚动内容先交给 JScrollPane，再将滚动面板加入父容器。

**语法与用法**

复杂界面应先划分大区域，再分别选择每个区域的内部布局。这样不会因为一个布局管理器被迫处理所有组件。

- `JPanel root = new JPanel(new BorderLayout());`　创建总面板，负责顶部、中央和底部。

- `JPanel tools = new JPanel(new FlowLayout());`　顶部工具栏可放若干按钮。

- `root.add(tools, BorderLayout.NORTH);`　工具栏放在顶部。

- `root.add(new JScrollPane(table), BorderLayout.CENTER);`　正文表格装进滚动面板，再放中央。

- `root.add(status, BorderLayout.SOUTH);`　底部显示状态消息。

**示例**　S10_3_6.java

```java
import java.awt.BorderLayout;
import java.awt.FlowLayout;
import javax.swing.JButton;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.JScrollPane;
import javax.swing.JTextArea;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

public class S10_3_6 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel root = new JPanel(new BorderLayout());
            JPanel bar = new JPanel(new FlowLayout(FlowLayout.LEFT));
            bar.add(new JTextField(10));
            bar.add(new JButton("Find"));
            // 顶栏内部自己排列输入框和查找按钮。
            root.add(bar, BorderLayout.NORTH);
            // 把多行文本区装进滚动面板，整体放在中央。
            root.add(new JScrollPane(new JTextArea(4, 18)), BorderLayout.CENTER);
            root.add(new JLabel("Ready"), BorderLayout.SOUTH);
            System.out.println(root.getComponentCount() + " " + bar
                    .getComponentCount());
        });
    }
}
```

**输出**　`3 2`

外层三个区域，顶栏两个控件。把 root 交给前面窗口例子的 show 方法，就能观察缩放效果。

**自己试**　需要以后修改文本区，怎样保留它？

**核对**　先写 JTextArea area = new JTextArea(4, 18); 再把 area 传给 JScrollPane。

<a id="sec10_4"></a>
## 10.4 响应用户事件

**本节知识点**

**1.**　事件源发出事件，事件对象携带现场信息，监听器定义响应代码。

**2.**　addActionListener 完成注册，发生动作后才执行回调。

**3.**　getSource 返回事件来源，使用对象身份比较可以区分多个按钮。

**语法与用法**

事件处理把用户的操作与程序中的响应逻辑连接起来。按钮等组件是事件源，点击时产生事件对象，监听器接受这个对象后执行预先登记的代码。

- `JButton btn = new JButton("确定");`　事件源。

- `btn.addActionListener(e -> label.setText("OK"));`　注册动作监听器，e 是 ActionEvent 对象。

- `e.getSource()`　取得产生事件的组件，可用 e.getSource() == btn 区分按钮。

- `btn.doClick();`　模拟按钮点击并触发已经登记的监听器，标签发生变化。

**示例**　S10_4.java

```java
import javax.swing.JButton;
import javax.swing.SwingUtilities;

public class S10_4 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JButton b = new JButton("Go");
            // e 代表这一次点击，比较事件来源是否正是 b。
            b.addActionListener(e -> System.out.println(e.getSource() == b));
            // 模拟动作，触发已登记的监听器。
            b.doClick();
        });
    }
}
```

**输出**　`true`

getSource 返回事件源。多个按钮共享监听器时，可以据此判断哪个按钮触发了操作。

**自己试**　如何区分两个共用处理器的按钮？

**核对**　分别将 e.getSource() 与两个按钮引用比较。

<a id="sec10_4_1"></a>
### 10.4.1 事件处理的基本过程

**本节知识点**

**1.**　界面程序要分清初始化时刻与用户触发事件的时刻。

**2.**　监听器内依次读取当前文本、校验、转换、计算和显示。

**3.**　文本框读出的是字符串，数值计算前需解析，写回标签前还要转回文字。

**语法与用法**

加法或成绩计算窗口的关键是区分初始化和点击后的动作。创建窗口时准备组件，监听器执行时才读取当时的输入。

- `JTextField field = new JTextField(8);`　初始化文本输入框。

- `button.addActionListener(e -> { ... });`　点击回调，读取、校验、计算、显示的代码放在块内。

- `String text = field.getText().trim();`　读取用户当前输入并去首尾空白。

- `int n = Integer.parseInt(text);`　转换为整数；catch(NumberFormatException e) 可在输入非法时提示。

- `label.setText(String.valueOf(n * n));`　计算平方并将结果转成文字显示。

**示例**　S10_4_1.java

```java
import javax.swing.JButton;
import javax.swing.JLabel;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

public class S10_4_1 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JTextField t = new JTextField("2");
            JLabel result = new JLabel();
            JButton b = new JButton("Double");
            b.addActionListener(e -> {
                // 按钮点击时才读取输入框，读到的是后来设置的 7。
                int n = Integer.parseInt(t.getText().trim());
                // 先把数字翻倍，再转换为文字 14 交给标签。
                result.setText(String.valueOf(n * 2));
            });
            t.setText("7");
            b.doClick();
            System.out.println(result.getText());
        });
    }
}
```

**输出**　`14`

若在注册之前就把文本保存为 2，结果会一直是 4。真实输入还要在回调内捕获转换异常。

**自己试**　为什么计算用 7 而没有用初始的 2？

**核对**　点击前 t.setText("7") 已经改了内容，监听器在点击时才读。

<a id="sec10_4_2"></a>
### 10.4.2 常用事件与事件监听器类

**本节知识点**

**1.**　动作事件常用 ActionListener，选项状态变化常用 ItemListener。

**2.**　同一监听器可以登记到多个按钮，通过事件来源或命令区分操作。

**3.**　动作命令可显式设置，复选框状态则用 isSelected 查询。

**语法与用法**

不同控件的事件类型不一样。按钮动作使用 ActionListener，复选框和组合选择的改变常用 ItemListener。一个监听器还可以服务多个事件源。

- `ActionListener listener = e -> { ... };`　动作回调接口，抽象方法 actionPerformed(ActionEvent e)。

- `a.addActionListener(listener); b.addActionListener(listener);`　让两个按钮共享回调。

- `a.setActionCommand("ADD"); e.getActionCommand()`　设置和读取自定义动作命令，可用于区分操作。

- `check.addItemListener(e -> label.setText(String.valueOf(check.isSelected())));`　当复选框状态变化时显示选中情况。

- `e.getStateChange()`　在 ItemListener 中可区分 ItemEvent.SELECTED 和 DESELECTED。

**示例**　S10_4_2.java

```java
import java.awt.event.ActionListener;
import javax.swing.JButton;
import javax.swing.JCheckBox;
import javax.swing.SwingUtilities;

public class S10_4_2 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JButton a = new JButton("A");
            JButton b = new JButton("B");
            // 先把处理规则保存为对象，两个按钮都可以使用。
            ActionListener listener = e -> System.out.println(e.getActionCommand());
            a.addActionListener(listener);
            b.addActionListener(listener);
            JCheckBox c = new JCheckBox("OK");
            // 复选框选中状态改变时读取新的真假值。
            c.addItemListener(e -> System.out.println(c.isSelected()));
            b.doClick();
            c.setSelected(true);
        });
    }
}
```

**输出**　`B / true`

按钮默认动作命令取自按钮文字。复选框从未选变成已选才产生本次状态变化。

**自己试**　传 listener 时为什么没有小括号？

**核对**　它是保存监听器的变量，这里把对象交给按钮。

<a id="sec10_4_3"></a>
### 10.4.3 键盘与鼠标事件

**本节知识点**

**1.**　MouseEvent 提供鼠标位置，KeyEvent 提供键码和字符等信息。

**2.**　适配器允许只实现需要的回调，监听器仍需登记到目标组件。

**3.**　键盘事件需要焦点，设置可获取焦点与实际获得焦点不同。

**语法与用法**

鼠标事件携带坐标、按键等信息，键盘事件携带键码或输入字符。事件适配器可避免实现大量空方法，但仍需要把它注册到正确的组件上。

- `panel.addMouseListener(new MouseAdapter() { ... });`　登记普通鼠标按下、释放、点击等事件。

- `public void mousePressed(MouseEvent e)`　重写鼠标按下时的动作。e.getX()、e.getY() 是相对于事件源的坐标。

- `component.addKeyListener(new KeyAdapter() { ... });`　登记键盘事件；组件需要键盘焦点。

- `public void keyPressed(KeyEvent e)`　读取 e.getKeyCode()，例如与 KeyEvent.VK_ENTER 比较。

- `component.setFocusable(true); component.requestFocusInWindow();`　允许获取焦点并在窗口可见后尝试取得焦点；请求不一定成功。

**示例**　S10_4_3.java

```java
import java.awt.event.KeyAdapter;
import java.awt.event.KeyEvent;
import java.awt.event.MouseAdapter;
import java.awt.event.MouseEvent;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_4_3 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel p = new JPanel();
            p.setFocusable(true);
            MouseAdapter m = new MouseAdapter() {
                // 鼠标按下时，横坐标相对事件来源组件计算。
                public void mousePressed(MouseEvent e) {
                    System.out.println(e.getX());
                }
            };
            KeyAdapter k = new KeyAdapter() {
                public void keyPressed(KeyEvent e) {
                    // 把收到的键码与 Esc 对应的常量比较。
                    System.out.println(e.getKeyCode() == KeyEvent.VK_ESCAPE);
                }
            };
            p.addMouseListener(m);
            p.addKeyListener(k);
            m.mousePressed(new MouseEvent(p, MouseEvent.MOUSE_PRESSED, 0, 0, 8, 9, 1,
                    false));
            k.keyPressed(new KeyEvent(p, KeyEvent.KEY_PRESSED, 0, 0,
                    KeyEvent.VK_ESCAPE, ' '));
        });
    }
}
```

**输出**　`8 / true`

坐标相对于事件源。实际窗口先显示再 requestFocusInWindow。直接调用回调只能验证处理逻辑，不能验证焦点是否送达。

**自己试**　真实键盘操作还要注意什么？

**核对**　面板要能接收焦点，而且按键时已实际获得焦点。

<a id="sec10_4_4"></a>
### 10.4.4 实用案例：用鼠标绘图

**本节知识点**

**1.**　拖动事件使用鼠标移动监听器，坐标点应保存在组件状态中。

**2.**　repaint 请求稍后重绘，真正的绘图代码写在 paintComponent 中。

**3.**　先调用父类绘制背景，再遍历保存的点，窗口被遮挡后也能按数据重画。

**语法与用法**

拖动绘图时，鼠标移动负责收集坐标，绘图方法负责根据已有坐标数据重新画图。不能只在单次点击里画线，否则窗口覆盖后可能丢失画面。

- `List<Point> points = new ArrayList<>();`　保存拖动过程中的全部点。

- `panel.addMouseMotionListener(new MouseMotionAdapter() { ... });`　监听鼠标移动或拖动。

- `public void mouseDragged(MouseEvent e)`　记录 e.getPoint()，并调用 repaint() 请求重绘。

- `@Override protected void paintComponent(Graphics g)`　在自定义 JPanel 内重写绘制方法，先 super.paintComponent(g) 清理背景。

- `g.drawLine(a.x, a.y, b.x, b.y)`　连接相邻的两个点，遍历已保存的数据即可恢复整个图形。

**示例**　S10_4_4.java

```java
import java.awt.Graphics;
import java.awt.Point;
import java.awt.event.MouseEvent;
import java.awt.event.MouseMotionAdapter;
import java.util.ArrayList;
import java.util.List;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_4_4 {
    static class Pad extends JPanel {
        List<Point> dots = new ArrayList<>();

        Pad() {
            addMouseMotionListener(new MouseMotionAdapter() {
                public void mouseDragged(MouseEvent e) {
                    // 把本次拖动位置存起来，避免刷新时丢失轨迹。
                    dots.add(e.getPoint());
                    repaint();
                }
            });
        }

        @Override
        protected void paintComponent(Graphics g) {
            // 先清理背景，再重新画出已保存的所有点。
            super.paintComponent(g);
            for (Point p : dots) {
                // 前两项是左上角坐标，宽高同为 4，画出小圆点。
                g.fillOval(p.x, p.y, 4, 4);
            }
        }
    }

    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            Pad p = new Pad();
            MouseEvent event = new MouseEvent(p, MouseEvent.MOUSE_DRAGGED, 0, 0, 5, 6,
                    0, false);
            p.dispatchEvent(event);
            System.out.println(p.dots.size());
        });
    }
}
```

**输出**　`1`

模拟拖动留下一个点。完整窗口练习中拖出图形后遮挡再恢复，图形应仍在。只用 getGraphics 临时画点会在重绘后消失。

**自己试**　只保留 repaint 而不把点放进 dots 呢？

**核对**　重画时找不到新点，新的轨迹不会显示。

**完整实操　DrawPanel（ch10） [CH10-05]**

**任务：** 10.4.3–10.4.4：窗口布局 [中央画板]；拖动鼠标画点，ESC 清空。

**从零实现：** 继承 JPanel，保存坐标；注册鼠标拖动和键盘监听；paintComponent 统一重绘，repaint 请求刷新；JFrame 在 EDT 创建。

**边界和验收：** 点击画板获得键盘焦点；拖动显示点迹，按 ESC 消失；关闭窗口退出。

**文件：** `ch10/DrawPanel.java`，在该目录执行 `javac -encoding UTF-8 DrawPanel.java`，再执行 `java DrawPanel`。


```java
import javax.swing.*;
import java.awt.*;
import java.awt.event.*;
import java.util.ArrayList;

public class DrawPanel extends JPanel {
    private final ArrayList<Point> points = new ArrayList<>();

    DrawPanel() {
        addMouseMotionListener(new MouseMotionAdapter() {
            public void mouseDragged(MouseEvent e) {
                points.add(e.getPoint());
                repaint();
            }
        });
        setFocusable(true);
        addKeyListener(new KeyAdapter() {
            public void keyPressed(KeyEvent e) {
                if (e.getKeyCode() == KeyEvent.VK_ESCAPE) {
                    points.clear();
                    repaint();
                }
            }
        });
        addMouseListener(new MouseAdapter() {
            public void mousePressed(MouseEvent e) {
                requestFocusInWindow();
            }
        });
    }

    // 重绘时依据已保存的数据恢复画面。
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);
        for (Point p : points) {
            g.fillOval(p.x, p.y, 5, 5);
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Draw / ESC clear");
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            f.add(new DrawPanel());
            f.setSize(400, 300);
            f.setVisible(true);
        });
    }
}
```

<a id="sec10_5"></a>
## 10.5 高级组件 JTree 和 JTable

**本节知识点**

**1.**　JTree 展示父子层级，JTable 展示由行和列组织的二维数据。

**2.**　模型保存数据，视图负责呈现，读取树根与读取表格列数使用不同接口。

**3.**　两个组件都可放入滚动面板，表格放入后能显示列标题。

**语法与用法**

JTree 用于显示像文件夹一样的多层父子关系，JTable 用于显示行列组合的数据。组件负责显示，它们的数据模型负责保存内容及修改通知。

- `DefaultMutableTreeNode root = new DefaultMutableTreeNode("课程");`　创建树的根节点。

- `JTree tree = new JTree(root);`　用根节点构造树控件。

- `DefaultTableModel model = new DefaultTableModel(new String[]{"姓名","成绩"}, 0);`　创建列名明确、初始空表的模型。

- `JTable table = new JTable(model);`　用模型构造表格。

- `new JScrollPane(tree) / new JScrollPane(table)`　让内容可以滚动，JTable 放入后还能显示表头。

**示例**　S10_5.java

```java
import java.awt.GridLayout;
import javax.swing.JPanel;
import javax.swing.JScrollPane;
import javax.swing.JTable;
import javax.swing.JTree;
import javax.swing.SwingUtilities;
import javax.swing.tree.DefaultMutableTreeNode;

public class S10_5 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            // 先用一个根节点建立层级。
            JTree tree = new JTree(new DefaultMutableTreeNode("Class"));
            // 参数依次是行数和列数，这里为两行三列。
            JTable table = new JTable(2, 3);
            JPanel p = new JPanel(new GridLayout(1, 2));
            p.add(new JScrollPane(tree));
            p.add(new JScrollPane(table));
            System.out.println(tree.getModel().getRoot() + " " + table
                    .getColumnCount());
        });
    }
}
```

**输出**　`Class 3`

树只有一个根节点，表有两行三列。显示表头时通常把 JTable 放入滚动面板。

**自己试**　如何建立三行五列的空表？

**核对**　new JTable(3, 5)。

<a id="sec10_5_1"></a>
### 10.5.1 JTree 组件

**本节知识点**

**1.**　树节点通过 add 形成父子关系，根节点用来构造整棵树。

**2.**　行号对应当前可见行，展开与折叠都会改变可见行和位置。

**3.**　选择监听器可读取所选路径的末尾节点，清除选择时要处理 null。

**语法与用法**

JTree 将节点之间的层级关系显示成可以展开或折叠的结构。选中的树路径能够指出从根到目标节点的完整层级。

- `DefaultMutableTreeNode root = new DefaultMutableTreeNode("Java");`　根节点。

- `root.add(new DefaultMutableTreeNode("集合"));`　加入一个直接子节点。

- `JTree tree = new JTree(root);`　生成树，tree.getModel().getRoot() 取得根数据。

- `tree.getSelectionPath()`　返回选中的 TreePath，未选中时返回 null。

- `path.getLastPathComponent()`　返回选中路径末尾的实际节点。

- `tree.expandRow(0) / tree.collapseRow(0)`　展开或折叠可见首行；可见行号会随展开状态发生变化。

**示例**　S10_5_1.java

```java
import javax.swing.JTree;
import javax.swing.SwingUtilities;
import javax.swing.tree.DefaultMutableTreeNode;

public class S10_5_1 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            DefaultMutableTreeNode root = new DefaultMutableTreeNode("CS");
            // 把 Java 挂到 CS 根节点之下。
            root.add(new DefaultMutableTreeNode("Java"));
            JTree tree = new JTree(root);
            tree.addTreeSelectionListener(e -> {
                Object n = tree.getLastSelectedPathComponent();
                if (n != null) {
                    System.out.println(n);
                }
            });
            // 展开第零行的根节点，第一行才会显示它的孩子。
            tree.expandRow(0);
            tree.setSelectionRow(1);
        });
    }
}
```

**输出**　`Java`

第 0 行是根，展开后第 1 行才是孩子。动态增加节点时可使用 DefaultTreeModel.insertNodeInto，让视图得到通知。

**自己试**　为什么选中下标 1 才打印 Java？

**核对**　根节点占第 0 行，展开后它的第一个孩子在第 1 行。

<a id="sec10_5_2"></a>
### 10.5.2 JTable 组件

**本节知识点**

**1.**　二维对象数组的外层是行，内层是该行各列的数据，列名另用一维数组。

**2.**　JTable 行列下标均从零开始，getValueAt 先传行再传列。

**3.**　setValueAt 先传新值再传行列，修改后可读取对应单元格验证。

**语法与用法**

JTable 中的数据按行列访问，行从 0 开始，列也从 0 开始。对于成绩表，第一列通常是姓名，第二列是分数。

- `Object[][] data = {{"Li", 80}, {"Wang", 90}};`　两行两列数据，可以混合不同对象类型，整数自动装箱。

- `String[] columns = {"姓名", "成绩"};`　每列标题。

- `JTable table = new JTable(data, columns);`　创建表格并显示数据，getRowCount() 为 2。

- `table.getValueAt(1, 0)`　读第 2 行第 1 列，得到 "Wang"，返回 Object。

- `table.setValueAt(95, 1, 1);`　设置第 2 行第 2 列值为 95。

**示例**　S10_5_2.java

```java
import javax.swing.JTable;
import javax.swing.SwingUtilities;

public class S10_5_2 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            Object[][] rows = {{"Li", 80}, {"An", 75}};
            String[] cols = {"Name", "Score"};
            // rows 给出两名学生，cols 给出姓名和分数两列。
            JTable t = new JTable(rows, cols);
            // 把第二行第二列改为 90，也就是 An 的分数。
            t.setValueAt(90, 1, 1);
            System.out.println(t.getValueAt(1, 0) + " " + t.getValueAt(1, 1));
        });
    }
}
```

**输出**　`An 90`

改的是第二行第二列。默认模型允许编辑，若分数来自可编辑单元格，先核对实际类型再转换。

**自己试**　怎样把 Li 的分数改成 95？

**核对**　t.setValueAt(95, 0, 1);

<a id="sec10_5_3"></a>
### 10.5.3 实用案例：动态表格

**本节知识点**

**1.**　DefaultTableModel 提供 addRow 和 removeRow，改变模型后表格随之更新。

**2.**　getSelectedRow 未选中时返回 -1，先检查再删除。

**3.**　排序或过滤会改变视图顺序，操作模型前要把视图行号转为模型行号。

**语法与用法**

动态表格需要添加或删除记录时，通过可变模型更新数据，表格会接收变化通知。删除选中行前要检查选择是否合法。

- `DefaultTableModel model = new DefaultTableModel(new String[]{"姓名","成绩"},0);`　初始行数为零的可变模型。

- `JTable table = new JTable(model);`　表格使用此模型。

- `model.addRow(new Object[]{"Li", 90});`　追加一行，表格自动更新。

- `int row = table.getSelectedRow();`　取得当前选中的视图行号，没有选择返回 -1。

- `if (row >= 0) { model.removeRow(table.convertRowIndexToModel(row)); }`　将选中视图行号转为模型行号后删除。即使表格支持排序也能删对记录。

**示例**　S10_5_3.java

```java
import javax.swing.JTable;
import javax.swing.SwingUtilities;
import javax.swing.table.DefaultTableModel;

public class S10_5_3 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            DefaultTableModel m = new DefaultTableModel(new Object[] {"Name"}, 0);
            JTable t = new JTable(m);
            m.addRow(new Object[] {"Li"});
            m.addRow(new Object[] {"An"});
            t.setRowSelectionInterval(0, 0);
            // 读取界面上选中的行，第一行的下标是 0。
            int row = t.getSelectedRow();
            if (row >= 0) {
                // 先换算到实际数据行，再让模型删除对应记录。
                m.removeRow(t.convertRowIndexToModel(row));
            }
            System.out.println(m.getRowCount() + " " + m.getValueAt(0, 0));
        });
    }
}
```

**输出**　`1 An`

去掉选中行的语句后，条件不成立，表中保留两行。多行删除应先转换成模型下标，再按从大到小的顺序删除。

**自己试**　能把 >= 改成 > 吗？

**核对**　不能，第 0 行是有效行，改后第一行删不掉。

**完整实操　ScoreGUI [CH10-01]**

**题目：** 窗口含姓名、分数输入框、添加按钮、状态标签和 JTable。合法姓名非空、整数分数0–100，点击添加后新增一行并显示 OK；非法显示 INVALID 且不新增。

界面验收（需桌面环境）：
1. 输入 Ada 和 80，点击 Add，表中新增 Ada、80，状态 OK。
2. 输入空姓名或 101，点击 Add，状态 INVALID，行数不变。
3. 关闭窗口，应退出程序。

**拆解：** EDT 中创建 JFrame，表单 FlowLayout，中间 JScrollPane/JTable，底部状态；ActionListener 读取文本并校验，再 addRow。

- 文件：[ch10/ScoreGUI.java](ch10/ScoreGUI.java)；工作目录：`ch10`；入口：`ScoreGUI`。
- 编译：`javac -encoding UTF-8 -d . ScoreGUI.java`；运行：`java ScoreGUI`。

```java
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;

public class ScoreGUI {
    static void create() {
        JFrame f = new JFrame("Score");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        JTextField name = new JTextField(8);
        JTextField score = new JTextField(5);
        JButton add = new JButton("Add");
        JLabel status = new JLabel("Ready");
        JPanel top = new JPanel(new FlowLayout());
        top.add(new JLabel("Name"));
        top.add(name);
        top.add(new JLabel("Score"));
        top.add(score);
        top.add(add);
        DefaultTableModel model = new DefaultTableModel(new String[] {"Name", "Score"},
                0) {
            @Override
            public boolean isCellEditable(int row, int col) {
                return false;
            }
        };
        // 设置按钮触发时要执行的操作。
        add.addActionListener(e -> {
            try {
                String n = name.getText().trim();
                int s = Integer.parseInt(score.getText().trim());
                if (n.isEmpty() || s < 0 || s > 100) {
                    status.setText("INVALID");
                    return;
                }
                model.addRow(new Object[] {n, s});
                status.setText("OK");
            } catch (NumberFormatException ex) {
                status.setText("INVALID");
            }
        });
        f.add(top, BorderLayout.NORTH);
        f.add(new JScrollPane(new JTable(model)), BorderLayout.CENTER);
        f.add(status, BorderLayout.SOUTH);
        f.setSize(460, 300);
        f.setLocationRelativeTo(null);
        f.setVisible(true);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(ScoreGUI::create);
    }
}
```

**关键代码为什么这样写：** DefaultTableModel 管理行数据；尝试 parseInt 并捕获 NumberFormatException；setDefaultCloseOperation 保证关闭窗口退出。

**常见错误及修正：** 组件被覆盖通常是 BorderLayout 同一区加入两次；忘记 addActionListener 导致按钮没反应；直接调用监听器而非注册；JTable 不放 JScrollPane 时表头可能不显示。

<a id="sec10_6"></a>
## 10.6 GUI 程序设计实训任务

**本节知识点**

**1.**　把输入框、按钮、数据模型与表格分别创建，再由按钮事件串联。

**2.**　读入文本后检查整数格式与合法范围，错误输入不能改变已有表格数据。

**3.**　addRow 接收代表一行的对象数组，各值按列顺序排列。

**语法与用法**

成绩登记窗口综合文本输入、按钮事件和表格模型。核心是先验证用户数据，只有有效记录才允许更改模型。

- `JTextField nameField = new JTextField(10); JTextField scoreField = new JTextField(6);`　分别准备姓名和成绩输入。

- `DefaultTableModel model = new DefaultTableModel(new String[]{"姓名","成绩"},0);`　创建数据模型并交给 JTable。

- `addButton.addActionListener(e -> { ... });`　点击时读取输入，而非初始化时读取。

- `int score = Integer.parseInt(scoreField.getText().trim());`　捕获格式错误，随后检查 score 是否在 0～100。

- `model.addRow(new Object[]{name, score});`　通过全部校验后才增加一行；失败时 label.setText("INVALID") 反馈，不改变已有数据。

**示例**　S10_6.java

```java
import javax.swing.JButton;
import javax.swing.JTable;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;
import javax.swing.table.DefaultTableModel;

public class S10_6 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JTextField input = new JTextField("80");
            JButton add = new JButton("Add");
            DefaultTableModel m = new DefaultTableModel(new Object[] {"Score"}, 0);
            JTable table = new JTable(m);
            add.addActionListener(e -> {
                try {
                    // 点击时读取并解析当前分数，文字格式不合格就进入 catch。
                    int n = Integer.parseInt(input.getText().trim());
                    if (n < 0 || n > 100) {
                        throw new NumberFormatException();
                    }
                    // 范围也合格才添加一行，第二次输入 101 会被拦住。
                    m.addRow(new Object[] {n});
                } catch (NumberFormatException ex) {
                    System.out.println("INVALID");
                }
            });
            add.doClick();
            input.setText("101");
            add.doClick();
            System.out.println(table.getRowCount());
        });
    }
}
```

**输出**　`INVALID / 1`

第一次点击加入 80，第二次因越界拒绝。自行把 INVALID 改成标签提示，再加一个删除按钮，验证空表、未选中、正常删除三种情况。

**自己试**　要同时显示姓名和分数呢？

**核对**　先为模型设置两列，再用 m.addRow(new Object[]{"Li", n});

## 易混概念对照

| 布局 | 适合场景 |
|---|---|
| FlowLayout | 一排按钮 |
| BorderLayout | 顶部工具栏、中间内容、底部状态 |
| GridLayout | 表单、计算器 |
| null | 手动坐标；不推荐通用界面 |

## 跟做和独立练习（自编，先不看附录）

### 10-A 跟做题：DeleteGUI [CH10-03]
成绩表增加 Delete 按钮，选中行后删除并显示 DELETED；未选择显示 NO SELECTION。初始两行 Ada/80、Bob/90。

**动手顺序**　先建表格模型并加入两行，再注册按钮监听器。取出选中行号，小于 0 时只提示，选中时修改模型。连续点击两次检查无选中状态。　[对照完整代码](#ans10a)

界面验收（需桌面环境）：
1. 选择 Ada 行点击 Delete，Ada 消失且状态 DELETED。
2. 不选择任何行点击 Delete，显示 NO SELECTION。

### 10-B 独立题：TreeGUI [CH10-04]
JTree 显示 Courses 根，Java、Math 两个子节点；点击节点后底部标签显示所选节点名；无选择 Ready。

[对照完整代码](#ans10b)

界面验收（需桌面环境）：
1. 展开 Courses，看到 Java 和 Math。
2. 点击 Java 显示 Java，点击 Math 显示 Math。

**章末自查**　依次测试空输入、重复点击、未选行删除、调整窗口大小，观察表格与状态标签。

- [ ] 已独立完成两道题并核对边界结果。

[返回目录](#toc)

<a id="topics"></a>
# 专题 A：29 个必会代码模板

以下为语法片段，不是每段均可独立运行；需要按说明放进类、main 或相应方法。对应可运行案例见索引。

## T01 Java基本结构

Main.java 与 public 类同名

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("OK");
    }
}
```

## T02 Scanner键盘输入

import java.util.Scanner; nextInt 与 nextLine 混用先清行尾

```java
Scanner in = new Scanner(System.in);
int n = in.nextInt();
in.nextLine();  // 消耗数字所在行的剩余内容。
String line = in.nextLine();
```

## T03 格式化输出

import java.util.Locale; 替换变量

```java
System.out.printf(Locale.US, "%-10s %.2f%n", name, score);
```

## T04 标准类

按题添字段和访问器

```java
class Student {
    private String name;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
```

## T05 构造方法

位于 Student 类中，不写返回类型

```java
Student() {
    this("Unknown");
}

Student(String name) {
    this.name = name;
}
```

## T06 创建和调用对象

构造器与参数匹配

```java
Student s = new Student("Lin");
System.out.println(s.getName());
```

## T07 继承与重写

父类定义 speak，访问权限不缩小

```java
class Dog extends Animal {
    @Override
    public void speak() {
        System.out.println("Woof");
    }
}
```

## T08 抽象类

抽象类不可直接 new

```java
abstract class Shape {
    abstract double area();
}

class Square extends Shape {
    @Override
    double area() {
        return 4;  // 本例固定边长为 2。
    }
}
```

## T09 接口

实现方法 public

```java
interface Pay {
    int pay();
}

class Worker implements Pay {
    @Override
    public int pay() {
        return 100;
    }
}
```

## T10 多态

编译类型 Pay，运行类型 Worker

```java
Pay p = new Worker();
System.out.println(p.pay());
```

## T11 自定义对象排序

假设 score 和 id 都是 int，成绩降序、同分学号升序。若 id 是字符串，次条件改用 a.id.compareTo(b.id)。

```java
list.sort((a, b) -> {
    int result = Integer.compare(b.score, a.score);
    if (result != 0) {
        return result;
    }
    // 分数相同，按编号从小到大排。
    return Integer.compare(a.id, b.id);
});
```

## T12 字符串

返回新字符串

```java
String s = " Java ";
s = s.trim().toLowerCase(Locale.ROOT);
String[] a = s.split("\\s+");
```

## T13 ArrayList

import java.util.*，下标合法

```java
List<String> a = new ArrayList<>();
a.add("x");
a.set(0, "y");
String v = a.get(0);
a.remove(0);
```

## T14 Set去重

保持首次顺序

```java
Set<String> s = new LinkedHashSet<>();
s.add("A");
s.add("A");
System.out.println(s.size());  // 1，重复元素只保留一次。
```

## T15 Map统计

words 为单词数组

```java
Map<String, Integer> m = new TreeMap<>();
for (String word : words) {
    int count = m.getOrDefault(word, 0);
    m.put(word, count + 1);
}
```

## T16 集合遍历

遍历 Map 用 entrySet，遍历时删除列表元素见 6.7.5 的 Iterator.remove()。

```java
for (Map.Entry<String, Integer> entry : m.entrySet()) {
    System.out.println(entry.getKey() + ":" + entry.getValue());
}
```

## T17 Lambda

import java.util.function.Predicate

```java
Predicate<Integer> p = x -> x >= 60;
System.out.println(p.test(80));
```

## T18 Stream

import java.util.stream.Collectors; 每次新建流

```java
List<Integer> res = list.stream()
        .filter(x -> x >= 60)
        .sorted()
        .collect(Collectors.toList());
```

## T19 try-catch

s 为待解析字符串

```java
try {
    int n = Integer.parseInt(s);
} catch (NumberFormatException e) {
    System.out.println("INVALID");
}
```

## T20 自定义异常

方法声明 throws BadScore，校验时 throw new BadScore("invalid")

```java
class BadScore extends Exception {
    BadScore(String message) {
        super(message);
    }
}
```

## T21 文本读取

分别导入 java.io.*、java.nio.file.* 和 java.nio.charset.StandardCharsets。下面三例要捕获 IOException 或在方法头声明 throws IOException。

```java
Path path = Paths.get("a.txt");
try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8)) {
    String line;
    while ((line = reader.readLine()) != null) {
        System.out.println(line);
    }
}
```

## T22 文本写入

默认覆盖；追加用 CREATE,APPEND

```java
Path path = Paths.get("out.txt");
try (BufferedWriter writer = Files.newBufferedWriter(path, StandardCharsets.UTF_8)) {
    writer.write("OK");
    writer.newLine();
}
```

## T23 文件复制

处理 IOException

```java
try (InputStream in = new FileInputStream("a.bin");
     OutputStream out = new FileOutputStream("b.bin")) {
    byte[] buffer = new byte[1024];
    int n;
    while ((n = in.read(buffer)) != -1) {
        // 最后一批数据可能不足 1024 字节。
        out.write(buffer, 0, n);
    }
}
```

## T24 创建线程

方法声明 throws InterruptedException

```java
Thread t = new Thread(() -> System.out.println("work"));
t.start();
t.join();  // 等工作线程结束，再继续执行。
```

## T25 线程同步

多个线程共享同一实例

```java
class Counter {
    private int n;

    synchronized void add() {
        n++;
    }

    synchronized int get() {
        return n;
    }
}
```

## T26 Swing窗口

import javax.swing.*

```java
SwingUtilities.invokeLater(() -> {
    JFrame f = new JFrame("Demo");
    f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    f.setSize(400, 300);
    f.setVisible(true);
});
```

## T27 按钮事件

btn/label 先定义

```java
btn.addActionListener(e -> {
    label.setText("OK");
});
```

## T28 读输入框

事件处理内

```java
try {
    String text = field.getText().trim();
    int x = Integer.parseInt(text);
    label.setText(String.valueOf(x));
} catch (NumberFormatException e) {
    label.setText("INVALID");
}
```

## T29 JTable

import javax.swing.table.DefaultTableModel; 删除前检查选中行

```java
String[] columns = {"Name", "Score"};
DefaultTableModel model = new DefaultTableModel(columns, 0);
JTable t = new JTable(model);
model.addRow(new Object[]{"Lin", 90});
```

# 专题 B：API 速查

示例中的 list、q、m、stream 等为已初始化变量；涉及文件或线程的受检异常需处理。

## String

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| length() | 无 | int | 字符长度 | "abc".length() → 3 |
| charAt(int) | 下标 | char | 指定字符 | "abc".charAt(1) → b |
| equals(Object) | 对象 | boolean | 内容相等 | "a".equals("A") → false |
| substring(int,int) | 起、止 | String | 截取左闭右开 | "abc".substring(0,2) → ab |
| indexOf(String) | 目标 | int | 查找首次位置 | "abc".indexOf("b") → 1 |
| replace(CharSequence,CharSequence) | 旧、新 | String | 字面替换 | "aba".replace("a","x") → xbx |
| trim() | 无 | String | 移除两端基本空白 | " a ".trim() → a |
| split(String) | 正则 | String[] | 切分 | "a b".split(" ") → [a,b] |
| matches(String) | 正则 | boolean | 整串匹配 | "12".matches("\\d+") → true |
| valueOf(int) | 整数 | String | 转字符串 | String.valueOf(9) → "9" |

## StringBuffer

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| append(Object) | 追加值 | StringBuffer | 拼接 | new StringBuffer("a").append(1) → a1 |
| insert(int,String) | 位置、串 | StringBuffer | 插入 | new StringBuffer("ab").insert(1,"x") → axb |
| delete(int,int) | 起止 | StringBuffer | 删除 | new StringBuffer("abc").delete(1,2) → ac |
| reverse() | 无 | StringBuffer | 反转 | new StringBuffer("ab").reverse() → ba |

## Integer

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| parseInt(String) | 数字串 | int | 解析 | Integer.parseInt("42") → 42 |

## Double

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| parseDouble(String) | 数字串 | double | 解析 | Double.parseDouble("2.5") → 2.5 |

## Math

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| max(int,int) | 两值 | int | 最大 | Math.max(2,5) → 5 |
| sqrt(double) | 数值 | double | 平方根 | Math.sqrt(9) → 3.0 |

## Random

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| nextInt(int) | 正上界 | int | 随机整数 | new Random().nextInt(10) → 0到9 |

## LocalDateTime

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| of(... ) | 年月日时分 | LocalDateTime | 构造 | LocalDateTime.of(2026,12,21,8,0) |
| format(DateTimeFormatter) | 格式器 | String | 格式化 | t.format(DateTimeFormatter.ofPattern("yyyy-MM-dd")) |

## List

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| add(E) | 元素 | boolean | 追加 | list.add("A") → true |
| get(int) | 下标 | E | 取元素 | list.get(0) → A |
| set(int,E) | 下标、值 | E | 替换并返回旧值 | list.set(0,"B") → A |
| remove(int) | 下标 | E | 删除 | list.remove(0) → B |

## Set

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| add(E) | 元素 | boolean | 新增 | set.add("A") 两次，true/false |
| contains(Object) | 查询值 | boolean | 判断存在 | set.contains("A") → true |

## Queue

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| offer(E) | 值 | boolean | 入队 | q.offer("A") → true |
| poll() | 无 | E | 移除首项 | q.poll() → A，空为null |

## Map

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| put(K,V) | 键、值 | V | 增改 | m.put("a",1) → null若新键 |
| getOrDefault(K,V) | 键、缺省 | V | 读取 | m.getOrDefault("x",0) → 0 |
| entrySet() | 无 | Set<Entry> | 遍历条目 | for(Map.Entry<String,Integer> e:m.entrySet()) |

## Stream

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| filter(Predicate) | 条件 | Stream<T> | 筛选 | stream.filter(x->x>=60) |
| map(Function) | 映射 | Stream<R> | 转换 | stream.map(String::length) |
| sorted(Comparator) | 比较器 | Stream<T> | 排序 | stream.sorted(Comparator.reverseOrder()) |
| collect(Collector) | 收集器 | R | 收集 | stream.collect(Collectors.toList()) |

## Files

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| newBufferedReader(Path,Charset) | 路径、编码 | BufferedReader | 文本读 | Files.newBufferedReader(p,StandardCharsets.UTF_8) |
| copy(Path,Path,CopyOption...) | 源、目标、选项 | Path | 复制 | Files.copy(a,b,StandardCopyOption.REPLACE_EXISTING) |

## BufferedReader

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| readLine() | 无 | String | 读取行 | r.readLine() → null代表EOF |

## BufferedWriter

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| write(String) | 文本 | void | 写字符 | w.write("OK") |

## Thread

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| start() | 无 | void | 启动 | t.start() |
| join() | 无 | void | 等待完成 | t.join() |
| sleep(long) | 毫秒 | void | 当前线程暂停 | Thread.sleep(100) |
| interrupt() | 无 | void | 请求中断 | t.interrupt() |

## JFrame

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| setVisible(boolean) | 开关 | void | 窗口显示 | frame.setVisible(true) |

## JButton

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| addActionListener(ActionListener) | 监听器 | void | 注册 | btn.addActionListener(e->label.setText("OK")) |

## JTextField

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| getText() | 无 | String | 读文本 | field.getText() |

## DefaultTableModel

| 方法 | 参数 | 返回 | 功能 | 示例和结果 |
|---|---|---|---|---|
| addRow(Object[]) | 行数据 | void | 增加行 | model.addRow(new Object[]{"Lin",90}) |
| removeRow(int) | 模型行号 | void | 删除行 | model.removeRow(0) |

# 专题 C：易混知识点

| 对比 | 核心区别 | 片段 |
|---|---|---|
| 类/对象 | 蓝图 / new 后的实例 | Student s=new Student() |
| 成员/局部变量 | 字段有默认值 / 局部先赋值 | int x; // 局部不能直接读取 |
| static/实例 | 全类共享 / 每个对象各有 | Counter.total / c.value |
| 重载/重写 | 不同参数 / 子类同签名 | f(int),f(String) / @Override |
| 抽象类/接口 | 单继承、可字段构造 / 多实现能力 | extends Shape / implements Pay |
| this/super | 当前对象 / 父类构造或成员 | this.x=x; super(x); |
| ==/equals | 引用相同 / 内容相等 | "a".equals(new String("a")) |
| String/StringBuffer | 不可变 / 可变 | s=s.replace("a","b");buf.append("a") |
| 数组/集合 | 固定长 / 可变大小 | a.length / list.size() |
| List/Set/Map | 有序可重复 / 去重 / 键值 | add/add/put |
| Comparable/Comparator | 自然 / 外部规则 | compareTo/compare |
| Collection/Collections | 接口 / 工具类 | Collection<String> c / Collections.sort(list) |
| throw/throws | 抛一个对象 / 声明可能异常 | throw new IOException(); / throws IOException |
| 字节/字符流 | 原始字节 / 解码字符 | InputStream / Reader |
| 输入/输出流 | 读 / 写 | read/write |
| start/run | 新线程 / 普通方法 | t.start(); / t.run(); |
| Thread/Runnable | 线程实体 / 任务 | new Thread(task) |
| sleep/join | 当前线程暂休 / 等目标完成 | Thread.sleep(100);t.join(); |
| synchronized/Lock | 自动释放监视器 / 手工锁 | synchronized(c){} / lock.lock() |
| Flow/Border/Grid | 按顺序 / 五区 / 等格 | new FlowLayout();new BorderLayout();new GridLayout(2,2); |
| 匿名类/Lambda | 可多方法与自有this / 单抽象方法、外层this | new Runnable(){public void run(){}} / ()->{} |

# 专题 D：30 类报错排查

先确定是编译、运行异常、逻辑还是输出格式错误；从第一条编译错误或堆栈首个本类行号着手。下列均为局部错误示例，不要直接运行整行。

## D01 cannot find symbol

**含义：** 找不到符号。**错误：** `System.out.println(x); // x未声明`。**修正：** `int x=1;System.out.println(x);`。**排查：** 核对大小写、声明作用域和 import。

## D02 incompatible types

**含义：** 类型不兼容。**错误：** `int n="1";`。**修正：** `int n=Integer.parseInt("1");`。**排查：** 查返回类型、实参类型。

## D03 non-static variable cannot be referenced from a static context

**含义：** 静态上下文访问实例字段。**错误：** `main 中直接读 name`。**修正：** `Student s=new Student();s.getName();`。**排查：** new 对象再访问。

## D04 class X is public, should be declared in a file named X.java

**含义：** 公开类文件名不符。**错误：** `Y.java 中 public class X`。**修正：** `保存为 X.java`。**排查：** 检查扩展名和大小写。

## D05 constructor cannot be applied

**含义：** 构造器参数错误。**错误：** `new Student() 但只有有参构造`。**修正：** `new Student("Lin")`。**排查：** 查构造声明。

## D06 does not override abstract method

**含义：** 没有实现抽象方法。**错误：** `implements Pay 但无 pay()`。**修正：** `public int pay(){return 1;}`。**排查：** 查签名与 public。

## D07 attempting to assign weaker access privileges

**含义：** 访问级别降低。**错误：** `int pay(){return 1;}`。**修正：** `public int pay(){return 1;}`。**排查：** 接口实现必须 public。

## D08 unreported exception

**含义：** 受检异常未处理。**错误：** `new FileReader("x");`。**修正：** `try(FileReader r=new FileReader("x")){}catch(IOException e){}`。**排查：** catch 或 throws。

## D09 exception has already been caught

**含义：** catch 顺序错误。**错误：** `catch(Exception e){}catch(IOException e){}`。**修正：** `catch(IOException e){}catch(Exception e){}`。**排查：** 从具体到一般。

## D10 Could not find or load main class

**含义：** 找不到入口。**错误：** `java ch04/StudentDemo.java`。**修正：** `cd ch04 后 java StudentDemo`。**排查：** 检查 class 根目录、包名。

## D11 NullPointerException

**含义：** null 引用。**错误：** `String s=null;s.length();`。**修正：** `if(s!=null)s.length();`。**排查：** 查堆栈首个本类行号和对象。

## D12 ArrayIndexOutOfBoundsException

**含义：** 数组越界。**错误：** `a[a.length]`。**修正：** `a[a.length-1]（非空时）`。**排查：** 检查循环 i<length。

## D13 StringIndexOutOfBoundsException

**含义：** 字符串越界。**错误：** `s.charAt(s.length())`。**修正：** `s.charAt(s.length()-1)（非空时）`。**排查：** 检查 length 与空串。

## D14 NumberFormatException

**含义：** 格式无法转数字。**错误：** `Integer.parseInt("abc")`。**修正：** `try{Integer.parseInt(s.trim());}catch(NumberFormatException e){}`。**排查：** 检查空白、字母和范围。

## D15 InputMismatchException

**含义：** Scanner输入类型错误。**错误：** `in.nextInt() 遇 abc`。**修正：** `if(in.hasNextInt())in.nextInt();else in.next();`。**排查：** 坏 token 要消费。

## D16 ArithmeticException

**含义：** 整型除零。**错误：** `int x=1/0;`。**修正：** `if(b!=0)System.out.println(a/b);`。**排查：** 检查除数（整型）。

## D17 ClassCastException

**含义：** 不安全向下转型。**错误：** `Dog d=(Dog)animal; //实际是 Cat`。**修正：** `if(animal instanceof Dog){Dog d=(Dog)animal;}`。**排查：** 查真实类型。

## D18 FileNotFoundException

**含义：** 文件无法打开。**错误：** `new FileInputStream("missing")`。**修正：** `检查 Files.exists(p) 或 catch IOException`。**排查：** Get-Location 与文件名。

## D19 IOException

**含义：** 读写失败。**错误：** `已关闭的流 read()`。**修正：** `try(InputStream in=new FileInputStream("a")){in.read();}`。**排查：** 检查资源生命周期。

## D20 ConcurrentModificationException

**含义：** 遍历时结构修改。**错误：** `for(String s:list)list.remove(s);`。**修正：** `Iterator<String> it=list.iterator();while(it.hasNext()){it.next();it.remove();}`。**排查：** 用迭代器删除。

## D21 NoSuchElementException

**含义：** 输入或队列无元素。**错误：** `in.next() 在EOF`。**修正：** `if(in.hasNext())in.next();`。**排查：** 检查输入是否足够。

## D22 IllegalThreadStateException

**含义：** 线程重复start。**错误：** `t.start();t.start();`。**修正：** `Thread u=new Thread(task);u.start();`。**排查：** 每个 Thread 仅启动一次。

## D23 IllegalMonitorStateException

**含义：** 未持有监视器wait。**错误：** `lock.wait();`。**修正：** `synchronized(lock){lock.wait();}`。**排查：** 持同一锁且 while 守条件。

## D24 IllegalStateException

**含义：** Stream重复终结。**错误：** `s.count();s.count();`。**修正：** `list.stream().count();list.stream().count();`。**排查：** 每次创建新流。

## D25 乱码

**含义：** 编码不一致。**错误：** `new FileReader("utf8.txt")`。**修正：** `Files.newBufferedReader(p,StandardCharsets.UTF_8)`。**排查：** 确认文件实际 UTF-8。

## D26 文件路径错误

**含义：** 工作目录不同。**错误：** `Paths.get("data/a.txt") 但在其他目录`。**修正：** `System.out.println(p.toAbsolutePath());`。**排查：** 配置 working directory。

## D27 窗口空白

**含义：** 组件未添加或窗口未显示。**错误：** `new JFrame();`。**修正：** `f.add(panel);f.setSize(400,300);f.setVisible(true);`。**排查：** 检查布局与窗口状态。

## D28 按钮没有反应

**含义：** 监听未注册。**错误：** `new JButton("Add");`。**修正：** `btn.addActionListener(e->label.setText("OK"));`。**排查：** 打断点确认触发。

## D29 共享计数错误

**含义：** 竞争条件。**错误：** `count++; //多个线程无锁`。**修正：** `synchronized void inc(){count++;}`。**排查：** 共享同一实例并 join。

## D30 输出格式错误

**含义：** 多余字符或精度。**错误：** `System.out.println(3.0); //要求3.00`。**修正：** `System.out.printf(Locale.US,"%.2f%n",3.0);`。**排查：** 逐字符对照样例。

# 专题 E：题目关键词检索

| 题目词 | 推荐类或方法 | 教材节 | 模板 |
|---|---|---|---|
| 学生、商品类 | 构造器/封装 | 4.3–4.6 | T04–06 |
| 多类型统一行为 | 接口与多态 | 5.3–5.5 | T07–10 |
| 同分按学号 | Comparator 多级排序 | 5.5.4、6.7.8 | T11 |
| 内部类与外部实例 | 外部对象.new 内部类() | 5.6.1 | S5_6_1 |
| 匿名类改写与双冒号 | 函数式接口与方法引用 | 5.7 | T17 |
| 截取/反转/回文 | String/StringBuffer | 6.2 | T12 |
| 验证格式 | matches 正则 | 6.2.3 | T12 |
| 去重且保留顺序 | LinkedHashSet | 6.7.3 | T14 |
| 按键统计频数 | HashMap/TreeMap | 6.7.6–7 | T15–16 |
| 按条件筛选及求均值 | Stream | 6.8 | T18 |
| 异常数据不退出 | try-catch | 7.3 | T19–20 |
| 取键盘整数和姓名 | Scanner | 8.3 | T02 |
| 逐行读取 UTF-8 | BufferedReader | 8.5 | T21 |
| 写报告 | BufferedWriter | 8.5 | T22 |
| 复制二进制 | FileInputStream | 8.4 | T23 |
| 同步售票 | Runnable/synchronized | 9.3、9.5 | T24–25 |
| 固定任务数 | ExecutorService | 9.3.4 | PoolLockDemo |
| 点击计算 | ActionListener | 10.4 | T26–28 |
| 动态表格 | DefaultTableModel | 10.5 | T29 |

<a id="comprehensive"></a>
# 综合上机训练（六题）

先读题独立写，不看后面的参考实现。输入保证格式正确时仍须判断合法值。

## C1 StudentManager [COMPREHENSIVE-01]

综合1（4、6章，25分钟）：命令格式固定为 ADD 学号 姓名 成绩、DEL 学号、FIND 学号、LIST、END。学号为字符串，ADD 覆盖同号，成绩 0–100；输入格式保证正确。

验收与变式：空列表、删除不存在、重复 ADD、非法分数不覆盖。变式：拒绝重复学号并加 UPDATE。

## C2 StudentRanking [COMPREHENSIVE-02]

综合2（4、5、6章，25分钟）：输入 n 及 n 个学号和整型成绩（格式正确，非负 n）。忽略越界成绩，按分数降序、学号升序输出，最后求有效平均。

验收与变式：同分、空数据、全非法；变式：额外输出排名和及格率。

## C3 TextStats [COMPREHENSIVE-03]

综合3（6、7、8章，30分钟）：输入相对路径，统计按空白分隔的单词（大小写不敏感）和所有行数，同时输出到 report.txt。

验收与变式：words.txt 内容 Cat dog、空行、CAT；不存在文件显示 IO_ERROR。变式：按频数降序输出。

## C4 AreaShapes [COMPREHENSIVE-04]

综合4（4、5、6章，25分钟）：输入 n 条 C 半径或 R 宽 高（格式正确、有限数），忽略非正尺寸，计算各形状面积和合计。

验收与变式：非法尺寸、空列表，输出保留两位。变式：增加 Triangle，主循环不变。

## C5 TicketSystem [COMPREHENSIVE-05]

综合5（4、6、9章，25分钟）：三销售窗口共享 n 张票，检查票号唯一且不超售。

验收与变式：n=0 或高并发也必须数量正确。变式：记录每窗口售出数量，总和必须等于 n。

## C6 StudentTable [COMPREHENSIVE-06]

综合6（4、7、10章，30分钟）：图形化成绩录入；布局上方姓名/成绩/Add/Delete，中间表格，下方消息；添加合法记录，选行删除。

验收与变式：输入 Lin、85 点击 Add 显示行；abc 或 101 显示 INVALID；未选行 Delete 显示 SELECT ROW；选中行后删除。变式：增加总人数标签。

# 综合题参考答案

### StudentManager（Comprehensive） [COMPREHENSIVE-01]

**任务：** 综合1（4、6章，25分钟）：命令格式固定为 ADD 学号 姓名 成绩、DEL 学号、FIND 学号、LIST、END。学号为字符串，ADD 覆盖同号，成绩 0–100；输入格式保证正确。

**从零实现：** Student 对象保存三字段；TreeMap 保证学号字典序；循环读取指令并分支；ADD 校验再 put；DEL 返回旧值；FIND 判断 null；LIST 遍历 values。

**边界和验收：** 空列表、删除不存在、重复 ADD、非法分数不覆盖。变式：拒绝重复学号并加 UPDATE。

**文件：** `Comprehensive/StudentManager.java`，在该目录执行 `javac -encoding UTF-8 StudentManager.java`，再执行 `java StudentManager`。

输入：
```text
ADD 2 Lin 70
ADD 1 Chen 90
FIND 1
DEL 2
LIST
END
```
输出：
```text
1 Chen 90
OK
1 Chen 90
```
输入：
```text
LIST
DEL 1
END
```
输出：
```text
EMPTY
MISSING
```

```java
import java.util.*;

public class StudentManager {
    static class Student {
        final String id;
        String name;
        int score;

        Student(String i, String n, int s) {
            id = i;
            name = n;
            score = s;
        }

        public String toString() {
            return id + " " + name + " " + score;
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Map<String, Student> students = new TreeMap<>();
        while (in.hasNext()) {
            String op = in.next();
            // 先检查结束指令，避免继续读取本行不存在的参数。
            if (op.equals("END")) {
                break;
            }
            if (op.equals("ADD")) {
                String id = in.next();
                String name = in.next();
                int score = in.nextInt();
                if (score < 0 || score > 100) {
                    System.out.println("INVALID");
                    continue;
                }
                students.put(id, new Student(id, name, score));
            } else if (op.equals("DEL")) {
                System.out.println(students.remove(in.next()) ==
                        null ? "MISSING" : "OK");
            } else if (op.equals("FIND")) {
                Student s = students.get(in.next());
                System.out.println(s == null ? "MISSING" : s);
            } else if (op.equals("LIST")) {
                for (Student s : students.values()) {
                    System.out.println(s);
                }
                if (students.isEmpty()) {
                    System.out.println("EMPTY");
                }
            }
        }
    }
}
```

### StudentRanking（Comprehensive） [COMPREHENSIVE-02]

**任务：** 综合2（4、5、6章，25分钟）：输入 n 及 n 个学号和整型成绩（格式正确，非负 n）。忽略越界成绩，按分数降序、学号升序输出，最后求有效平均。

**从零实现：** 定义数据类；逐条收集合法数据；Comparator 先比分数再比学号；Stream mapToInt、average，空集合 orElse(0)。

**边界和验收：** 同分、空数据、全非法；变式：额外输出排名和及格率。

**文件：** `Comprehensive/StudentRanking.java`，在该目录执行 `javac -encoding UTF-8 StudentRanking.java`，再执行 `java StudentRanking`。

输入：
```text
4 B 90 A 90 C 50 X 110
```
输出：
```text
A 90
B 90
C 50
average=76.67
```
输入：
```text
0
```
输出：
```text
average=0.00
```

```java
import java.util.*;

public class StudentRanking {
    static class Student {
        String id;
        int score;

        Student(String i, int s) {
            id = i;
            score = s;
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        List<Student> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String id = in.next();
            int score = in.nextInt();
            if (score >= 0 && score <= 100) {
                list.add(new Student(id, score));
            }
        }

        // 先收集合法记录，再统一应用比较规则。
        list.sort((a, b) -> {
            int c = Integer.compare(b.score, a.score);
            return c != 0 ? c : a.id.compareTo(b.id);
        });
        for (Student s : list) {
            System.out.println(s.id + " " + s.score);
        }
        double avg = list.stream().mapToInt(s -> s.score).average().orElse(0);
        System.out.printf(Locale.US, "average=%.2f%n", avg);
    }
}
```

### TextStats（Comprehensive） [COMPREHENSIVE-03]

**任务：** 综合3（6、7、8章，30分钟）：输入相对路径，统计按空白分隔的单词（大小写不敏感）和所有行数，同时输出到 report.txt。

**从零实现：** BufferedReader 循环逐行，计行包括空行；切词后 TreeMap 计数；PrintWriter 写相同结果，try-with-resources 关闭；IOException 处理失败。

**边界和验收：** words.txt 内容 Cat dog、空行、CAT；不存在文件显示 IO_ERROR。变式：按频数降序输出。

**文件：** `Comprehensive/TextStats.java`，在该目录执行 `javac -encoding UTF-8 TextStats.java`，再执行 `java TextStats`。

输入：
```text
words.txt
```
输出：
```text
cat=2
dog=1
lines=3
```
输入：
```text
missing.txt
```
输出：
```text
IO_ERROR
```

```java
import java.io.*;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

public class TextStats {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String file = in.nextLine();
        Map<String, Integer> counts = new TreeMap<>();
        int lines = 0;
        try (BufferedReader r = Files.newBufferedReader(Paths.get(file),
                StandardCharsets.UTF_8)) {
            String line;
            // 每次只处理当前一行，空行不参与后续切词。
            while ((line = r.readLine()) != null) {
                lines++;
                line = line.trim().toLowerCase(Locale.ROOT);
                if (line.isEmpty()) {
                    continue;
                }
                for (String w : line.split("\\s+")) {
                    counts.put(w, counts.getOrDefault(w, 0) + 1);
                }
            }
            try (PrintWriter w = new PrintWriter(Files.newBufferedWriter(Paths.get(
                    "report.txt"), StandardCharsets.UTF_8))) {
                for (Map.Entry<String, Integer> e : counts.entrySet()) {
                    String s = e.getKey() + "=" + e.getValue();
                    w.println(s);
                    System.out.println(s);
                }
                w.println("lines=" + lines);
                System.out.println("lines=" + lines);
            }
        } catch (IOException ex) {
            System.out.println("IO_ERROR");
        }
    }
}
```

### AreaShapes（Comprehensive） [COMPREHENSIVE-04]

**任务：** 综合4（4、5、6章，25分钟）：输入 n 条 C 半径或 R 宽 高（格式正确、有限数），忽略非正尺寸，计算各形状面积和合计。

**从零实现：** Measurable 定义 area；Shape 作为抽象父类；子类实现方法；Shape 引用集合储存不同对象；多态循环累加。

**边界和验收：** 非法尺寸、空列表，输出保留两位。变式：增加 Triangle，主循环不变。

**文件：** `Comprehensive/AreaShapes.java`，在该目录执行 `javac -encoding UTF-8 AreaShapes.java`，再执行 `java AreaShapes`。

输入：
```text
2 C 1 R 2 3
```
输出：
```text
C 3.14
R 6.00
total=9.14
```
输入：
```text
1 R 0 2
```
输出：
```text
total=0.00
```

```java
import java.util.*;

public class AreaShapes {
    interface Measurable {
        double area();
    }

    // 共同状态与抽象操作放在父类，各子类负责实现自己的面积计算。
    static abstract class Shape implements Measurable {
        abstract String label();
    }

    static class Circle extends Shape {
        double r;

        Circle(double r) {
            this.r = r;
        }

        public double area() {
            return Math.PI * r * r;
        }

        String label() {
            return "C";
        }
    }

    static class Rect extends Shape {
        double w;
        double h;

        Rect(double w, double h) {
            this.w = w;
            this.h = h;
        }

        public double area() {
            return w * h;
        }

        String label() {
            return "R";
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in).useLocale(Locale.US);
        int n = in.nextInt();
        List<Shape> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            String type = in.next();
            double a = in.nextDouble();
            if (type.equals("C")) {
                if (a > 0) {
                    list.add(new Circle(a));
                }
            } else {
                double b = in.nextDouble();
                if (a > 0 && b > 0) {
                    list.add(new Rect(a, b));
                }
            }
        }
        double sum = 0;
        for (Shape s : list) {
            double a = s.area();
            sum += a;
            System.out.printf(Locale.US, "%s %.2f%n", s.label(), a);
        }
        System.out.printf(Locale.US, "total=%.2f%n", sum);
    }
}
```

### TicketSystem（Comprehensive） [COMPREHENSIVE-05]

**任务：** 综合5（4、6、9章，25分钟）：三销售窗口共享 n 张票，检查票号唯一且不超售。

**从零实现：** 用一个 Office 实例保存下一票号与 Set；检查、领票、记录必须在一个同步方法中；三线程共享 Runnable，join 等待后检验 sold。

**边界和验收：** n=0 或高并发也必须数量正确。变式：记录每窗口售出数量，总和必须等于 n。

**文件：** `Comprehensive/TicketSystem.java`，在该目录执行 `javac -encoding UTF-8 TicketSystem.java`，再执行 `java TicketSystem`。

输入：
```text
100
```
输出：
```text
sold=100
remaining=0
```
输入：
```text
0
```
输出：
```text
sold=0
remaining=0
```
输入：
```text
-1
```
输出：
```text
INVALID
```

```java
import java.util.*;

public class TicketSystem {
    static class Office {
        int next = 1;
        int capacity;
        Set<Integer> sold = new TreeSet<>();

        Office(int n) {
            capacity = n;
        }

        synchronized boolean sell() {
            // 所有票号已分完，结束本次售票尝试。
            if (next > capacity) {
                return false;
            }
            sold.add(next++);
            return true;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        if (n < 0 || n > 10000) {
            System.out.println("INVALID");
            return;
        }
        Office office = new Office(n);
        Runnable sale = () -> {
            while (office.sell()) {
            }
        };
        Thread a = new Thread(sale);
        Thread b = new Thread(sale);
        Thread c = new Thread(sale);
        a.start();
        b.start();
        c.start();
        a.join();
        b.join();
        c.join();
        System.out.println("sold=" + office.sold.size());
        System.out.println("remaining=" + (n - office.sold.size()));
    }
}
```

### StudentTable（Comprehensive） [COMPREHENSIVE-06]

**任务：** 综合6（4、7、10章，30分钟）：图形化成绩录入；布局上方姓名/成绩/Add/Delete，中间表格，下方消息；添加合法记录，选行删除。

**从零实现：** 创建 DefaultTableModel 与 JTable；顶部 FlowLayout；注册 Add 监听读取并校验字段，addRow；Delete 获取选择行并转换索引，removeRow；最后显示。

**边界和验收：** 输入 Lin、85 点击 Add 显示行；abc 或 101 显示 INVALID；未选行 Delete 显示 SELECT ROW；选中行后删除。变式：增加总人数标签。

**文件：** `Comprehensive/StudentTable.java`，在该目录执行 `javac -encoding UTF-8 StudentTable.java`，再执行 `java StudentTable`。


```java
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;

public class StudentTable {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Student table");
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            JTextField name = new JTextField(8);
            JTextField score = new JTextField(5);
            JButton add = new JButton("Add");
            JButton del = new JButton("Delete");
            JLabel msg = new JLabel("Ready");
            DefaultTableModel model = new DefaultTableModel(new String[] {"Name",
                    "Score"}, 0);
            JTable table = new JTable(model);
            table.setDefaultEditor(Object.class, null);
            JPanel top = new JPanel();
            top.add(name);
            top.add(score);
            top.add(add);
            top.add(del);
            // 点击时再读取输入，检查通过后才修改模型。
            add.addActionListener(e -> {
                try {
                    String n = name.getText().trim();
                    int s = Integer.parseInt(score.getText().trim());
                    if (n.isEmpty() || s < 0 || s > 100) {
                        throw new NumberFormatException();
                    }
                    model.addRow(new Object[] {n, s});
                    msg.setText("OK");
                } catch (NumberFormatException ex) {
                    msg.setText("INVALID");
                }
            });
            del.addActionListener(e -> {
                int row = table.getSelectedRow();
                if (row < 0) {
                    msg.setText("SELECT ROW");
                    return;
                }
                model.removeRow(table.convertRowIndexToModel(row));
                msg.setText("DELETED");
            });
            f.add(top, BorderLayout.NORTH);
            f.add(new JScrollPane(table), BorderLayout.CENTER);
            f.add(msg, BorderLayout.SOUTH);
            f.setSize(480, 300);
            f.setVisible(true);
        });
    }
}
```


<a id="mock"></a>
# 模拟卷一：基础巩固（100 分，120 分钟）
原创模拟，非真实试题。另留 20 分钟预读与检查；先完成基础题和可以稳定得分的部分。每题独立，无跨题依赖。工作目录 mock。

## M1 MockBasic [MOCK-01]
基础题（25 分/25 分钟）：第一行输入非负人数 n（≤100），接下来 n 行为姓名和成绩（姓名无空格、成绩整数，保证格式正确）；定义接口 Result 显示状态，Student 实现接口，成绩 0–100 合法，非法忽略。以姓名小写作为键，重复姓名保留最后一次合法成绩，按姓名升序输出 name:score:PASS/FAIL。空集合 EMPTY。

样例 1：输入
```text
4
Ada 80
Bob 50
ADA 90
X 110
```
预期输出
```text
ada:90:PASS
bob:50:FAIL
```

样例 2：输入
```text
0
```
预期输出
```text
EMPTY
```

**评分点：** 接口 5；类封装 5；字符串规范化 4；Map 去重与排序 6；输出和边界 5。

## M2 MockFile [MOCK-02]
综合题（40 分/40 分钟）：从标准输入读相对路径，UTF-8 文件每非空行格式 姓名,成绩；姓名非空，成绩整数 0–100。逐行校验，抛自定义 BadRecord；坏行计数，不影响后续。按姓名字典序统计每人的有效条数和分数合计；输出 name count sum，最后 bad=N；不存在输出 IO_ERROR。重名累加，区分大小写。

样例 1：输入
```text
data/grades.csv
```
预期输出
```text
Ada 2 170
Bob 1 50
bad=3
```

样例 2：输入
```text
data/empty.csv
```
预期输出
```text
bad=0
```

样例 3：输入
```text
data/missing.csv
```
预期输出
```text
IO_ERROR
```

**评分点：** 打开关闭文件 8；解析和校验 10；自定义异常和逐行处理 7；集合累计 8；排序格式与边界 7。

## M3 MockThread [MOCK-03]
多线程短题（15 分/15 分钟）：输入整数 n（0–10000），两个线程共享一个累加器，线程各加 1 共 n 次，主线程等两者结束后输出 total=2n。非法 INVALID。

样例 1：输入
```text
1000
```
预期输出
```text
total=2000
```

样例 2：输入
```text
0
```
预期输出
```text
total=0
```

样例 3：输入
```text
-2
```
预期输出
```text
INVALID
```

**评分点：** 线程创建 4；共享实例和同步 6；start、join 3；边界 2。

## M4 MockGUI [MOCK-04]
Swing 短题（20 分/20 分钟）：窗口含整数输入框、Square 按钮和结果标签。输入绝对值≤10000 的整数，点击输出平方；非整数或超范围显示 INVALID。窗口关闭退出。

界面验收（需桌面环境）：
1. 输入 7，点击 Square，标签 49。
2. 输入 -3，点击后显示 9。
3. 输入 abc 或 10001，显示 INVALID；关闭窗口退出。

**评分点：** 组件布局 6；注册监听器 5；计算校验 6；EDT 和关闭 3。

# 模拟卷二：综合提高（100分，120分钟）

原创练习，非真实考试预测。四题共110分钟，另10分钟审题和检查；单题独立。不得使用第三方库。

## M2-1 ExamRank [MOCKEXAM2-01]

30分/35分钟：输入 n、n 组学号和成绩，格式保证正确，0≤n≤100；无效分数忽略，同号取最后合法成绩；按成绩降序、同分学号升序。

验收：重复/同分/空数据。

输入（或路径）：
```text
5 C 80 A 90 B 90 C 95 X 101
```
输出：
```text
C 95
A 90
B 90
```

输入（或路径）：
```text
0
```
输出：
```text
EMPTY
```

## M2-2 ExamFile [MOCKEXAM2-02]

30分/35分钟：键盘输入文件名，UTF-8 文件每行一个整数成绩，忽略空行；合法 0–100，其他行计 bad；输出最大成绩或 EMPTY，文件打不开 IO_ERROR。

验收：测试文件 numbers.txt、empty.txt；不存在文件。

输入（或路径）：
```text
numbers.txt
```
输出：
```text
max=90
bad=2
```

输入（或路径）：
```text
empty.txt
```
输出：
```text
max=EMPTY
bad=0
```

输入（或路径）：
```text
no.txt
```
输出：
```text
IO_ERROR
```

## M2-3 ExamThreads [MOCKEXAM2-03]

20分/20分钟：输入 0–100000 的整数 n，一个线程累加奇数，一个累加偶数，必须共享同一累加器，等待完成输出 1..n 之和。

验收：n=100 输出5050，n=0输出0，负值 INVALID。

输入（或路径）：
```text
100
```
输出：
```text
5050
```

输入（或路径）：
```text
0
```
输出：
```text
0
```

输入（或路径）：
```text
-1
```
输出：
```text
INVALID
```

## M2-4 ExamCalc [MOCKEXAM2-04]

20分/20分钟：Swing 两个整型输入框、Add 按钮、结果标签，按下后显示和；任一非整数显示 INVALID。

验收：1 与 2 显示3；abc 与 2 显示INVALID；最大 int 加1不溢出；关闭退出。


<a id="answers"></a>
# 附录 A 跟做与独立练习参考答案
先独立写，再查看提示。实现不唯一，只要满足验收标准即可。

<a id="ans4a"></a>
## 4-A StudentGrade [CH04-03]
**提示：** 把等级规则放进对象的 grade()，从高分往低分判断。

- 文件：[ch04/StudentGrade.java](ch04/StudentGrade.java)；工作目录：`ch04`；入口：`StudentGrade`。
- 编译：`javac -encoding UTF-8 -d . StudentGrade.java`；运行：`java StudentGrade`。

```java
import java.util.Scanner;

public class StudentGrade {
    private final int score;

    StudentGrade(int score) {
        // 把这名学生的分数保存在对象中。
        this.score = score;
    }

    String grade() {
        // 先判断最高档，恰好 90 分也属于 A。
        if (score >= 90) {
            return "A";
        } else if (score >= 60) {
            return "B";
        } else {
            return "C";
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        // 先判断输入类型，避免直接读取非整数。
        if (!in.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int score = in.nextInt();
        if (score < 0 || score > 100) {
            System.out.println("INVALID");
            return;
        }

        // 通过范围检查后再创建对象，等级由对象自己计算。
        StudentGrade student = new StudentGrade(score);
        System.out.println(student.grade());
    }
}
```


<a id="ans4b"></a>
## 4-B RectangleDemo [CH04-04]
**提示：** 先校验，再 new；面积 w*h，周长 2*(w+h)。

- 文件：[ch04/RectangleDemo.java](ch04/RectangleDemo.java)；工作目录：`ch04`；入口：`RectangleDemo`。
- 编译：`javac -encoding UTF-8 -d . RectangleDemo.java`；运行：`java RectangleDemo`。

```java
import java.util.Scanner;

public class RectangleDemo {
    private final int w;
    private final int h;

    RectangleDemo(int w, int h) {
        // 保存这一个矩形的宽和高。
        this.w = w;
        this.h = h;
    }

    int area() {
        // 面积取两边乘积。
        return w * h;
    }

    int perimeter() {
        return 2 * (w + h);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        if (!in.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int w = in.nextInt();
        if (!in.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int h = in.nextInt();
        // 任一条边不合法就提前退出。
        if (w <= 0 || h <= 0 || w > 10000 || h > 10000) {
            System.out.println("INVALID");
            return;
        }
        RectangleDemo r = new RectangleDemo(w, h);
        System.out.println(r.area() + " " + r.perimeter());
    }
}
```


<a id="ans5a"></a>
## 5-A BonusDemo [CH05-03]
**提示：** 将工资算法拆成三个实现，main 选择后只调用一次 pay。

- 文件：[ch05/BonusDemo.java](ch05/BonusDemo.java)；工作目录：`ch05`；入口：`BonusDemo`。
- 编译：`javac -encoding UTF-8 -d . BonusDemo.java`；运行：`java BonusDemo`。

```java
import java.util.Scanner;

public class BonusDemo {
    // 三种计费方式只需对外提供同一个求值方法。
    interface Pay {
        int pay();
    }

    static class Fixed implements Pay {
        int n;

        Fixed(int n) {
            this.n = n;
        }

        @Override
        public int pay() {
            return n;
        }
    }

    static class Hourly implements Pay {
        int n;

        Hourly(int n) {
            this.n = n;
        }

        @Override
        public int pay() {
            // 计时类型按每单位 20 计算。
            return n * 20;
        }
    }

    static class Bonus implements Pay {
        int n;

        Bonus(int n) {
            this.n = n;
        }

        @Override
        public int pay() {
            return n * 30;
        }
    }

    public static void main(String[] args) {
        Scanner s = new Scanner(System.in);
        if (!s.hasNext()) {
            System.out.println("INVALID");
            return;
        }
        String type = s.next();
        if (!s.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int n = s.nextInt();
        // 用接口变量接住不同的实现对象。
        Pay p;
        if (n < 0 || n > 10000) {
            System.out.println("INVALID");
            return;
        }
        if (type.equals("F")) {
            p = new Fixed(n);
        } else if (type.equals("H")) {
            p = new Hourly(n);
        } else if (type.equals("B")) {
            p = new Bonus(n);
        } else {
            System.out.println("INVALID");
            return;
        }

        // 具体执行哪个 pay，由上面创建的实际对象决定。
        System.out.println(p.pay());
    }
}
```


<a id="ans5b"></a>
## 5-B ShapeDemo [CH05-04]
**提示：** 接口引用 Area a；两个实现分别保存尺寸，printf(Locale.US, "%.2f%n",...)。

- 文件：[ch05/ShapeDemo.java](ch05/ShapeDemo.java)；工作目录：`ch05`；入口：`ShapeDemo`。
- 编译：`javac -encoding UTF-8 -d . ShapeDemo.java`；运行：`java ShapeDemo`。

```java
import java.util.*;

public class ShapeDemo {
    // 调用者只关心面积，不需要知道图形如何计算。
    interface Area {
        double area();
    }

    static class Rect implements Area {
        double w;
        double h;

        Rect(double w, double h) {
            this.w = w;
            this.h = h;
        }

        @Override
        public double area() {
            return w * h;
        }
    }

    static class Circle implements Area {
        double r;

        Circle(double r) {
            this.r = r;
        }

        @Override
        public double area() {
            // 圆面积等于圆周率乘半径的平方。
            return Math.PI * r * r;
        }
    }

    public static void main(String[] args) {
        Scanner s = new Scanner(System.in).useLocale(Locale.US);
        if (!s.hasNext()) {
            System.out.println("INVALID");
            return;
        }
        String t = s.next();
        if (!s.hasNextDouble()) {
            System.out.println("INVALID");
            return;
        }
        double x = s.nextDouble();
        Area a;
        // 除正数条件外，还要排除无穷大和非数。
        if (!(x > 0) || !Double.isFinite(x)) {
            System.out.println("INVALID");
            return;
        }
        if (t.equals("C")) {
            a = new Circle(x);
        } else if (t.equals("R") && s.hasNextDouble()) {
            double y = s.nextDouble();
            if (!(y > 0) || !Double.isFinite(y)) {
                System.out.println("INVALID");
                return;
            }
            a = new Rect(x, y);
        } else {
            System.out.println("INVALID");
            return;
        }

        // 在调用处统一保留两位小数。
        System.out.printf(Locale.US, "%.2f%n", a.area());
    }
}
```


<a id="ans6a"></a>
## 6-A WordRank [CH06-03]
**提示：** 把 entrySet 放入 ArrayList，Comparator 先比较频次再比较键。

- 文件：[ch06/WordRank.java](ch06/WordRank.java)；工作目录：`ch06`；入口：`WordRank`。
- 编译：`javac -encoding UTF-8 -d . WordRank.java`；运行：`java WordRank`。

```java
import java.util.*;

public class WordRank {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String line = "";
        if (in.hasNextLine()) {
            line = in.nextLine().trim().toLowerCase(Locale.ROOT);
        }

        // 空行要单独处理，否则会把空串当成一个单词。
        if (line.isEmpty()) {
            System.out.println("EMPTY");
            return;
        }
        Map<String, Integer> m = new HashMap<>();
        for (String w : line.split("\\s+")) {
            // 第一次出现按 0 计，再把次数加一写回。
            int count = m.getOrDefault(w, 0);
            m.put(w, count + 1);
        }

        // 将一条条键值对复制成可排序的列表。
        List<Map.Entry<String, Integer>> rows = new ArrayList<>(m.entrySet());
        rows.sort((a, b) -> {
            // 词频高的在前，同频再按单词的自然顺序。
            int c = Integer.compare(b.getValue(), a.getValue());
            if (c != 0) {
                return c;
            }
            return a.getKey().compareTo(b.getKey());
        });
        for (Map.Entry<String, Integer> e : rows) {
            // 按排好的顺序逐行输出单词及其次数。
            System.out.println(e.getKey() + "=" + e.getValue());
        }
    }
}
```


<a id="ans6b"></a>
## 6-B UniqueWords [CH06-04]
**提示：** LinkedHashSet 保留首次插入顺序；分隔符在已有内容时追加。

- 文件：[ch06/UniqueWords.java](ch06/UniqueWords.java)；工作目录：`ch06`；入口：`UniqueWords`。
- 编译：`javac -encoding UTF-8 -d . UniqueWords.java`；运行：`java UniqueWords`。

```java
import java.util.*;

public class UniqueWords {
    public static void main(String[] args) {
        Scanner s = new Scanner(System.in);
        String line = "";
        if (s.hasNextLine()) {
            line = s.nextLine().trim();
        }
        if (line.isEmpty()) {
            System.out.println("EMPTY");
            return;
        }

        // 去重时仍要保留单词第一次出现的顺序。
        Set<String> unique = new LinkedHashSet<>(Arrays.asList(line.split("\\s+")));
        StringBuffer b = new StringBuffer();
        for (String w : unique) {
            // 从第二项开始才补逗号，末尾无需再删除分隔符。
            if (b.length() > 0) {
                b.append(',');
            }
            b.append(w);
        }
        System.out.println(b.toString());
    }
}
```


<a id="ans7a"></a>
## 7-A BatchScore [CH07-02]
**提示：** try/catch 放入循环体；每个 token 独立处理。

- 文件：[ch07/BatchScore.java](ch07/BatchScore.java)；工作目录：`ch07`；入口：`BatchScore`。
- 编译：`javac -encoding UTF-8 -d . BatchScore.java`；运行：`java BatchScore`。

```java
import java.util.Scanner;

public class BatchScore {
    // 单独定义分数越界异常，以便和格式错误区分。
    static class RangeException extends Exception {
    }

    static int check(int x) throws RangeException {
        if (x < 0 || x > 100) {
            // 数值已经解析成功，这里只负责检查范围。
            throw new RangeException();
        }
        return x;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String line = "";
        if (in.hasNextLine()) {
            line = in.nextLine().trim();
        }
        if (line.isEmpty()) {
            return;
        }

        // 每个词独立处理，失败不会丢掉后续输入。
        for (String t : line.split("\\s+")) {
            try {
                // 先转整数，再调用 check，两个阶段可能抛出不同异常。
                int score = Integer.parseInt(t);
                int valid = check(score);
                System.out.println("OK " + valid);
            } catch (NumberFormatException e) {
                System.out.println("FORMAT");
            } catch (RangeException e) {
                System.out.println("RANGE");
            }
        }
    }
}
```


<a id="ans7b"></a>
## 7-B DivideCheck [CH07-03]
**提示：** 检查 token 数和 parseInt；divide 抛 ZeroException。

- 文件：[ch07/DivideCheck.java](ch07/DivideCheck.java)；工作目录：`ch07`；入口：`DivideCheck`。
- 编译：`javac -encoding UTF-8 -d . DivideCheck.java`；运行：`java DivideCheck`。

```java
import java.util.Scanner;

public class DivideCheck {
    static class ZeroException extends Exception {
    }

    static int divide(int a, int b) throws ZeroException {
        // 除法前先检查分母，避免触发系统的算术异常。
        if (b == 0) {
            throw new ZeroException();
        }
        return a / b;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String line = "";
        if (in.hasNextLine()) {
            line = in.nextLine().trim();
        }
        String[] p = line.split("\\s+");
        try {
            // 必须恰有两个输入项，少一个或多一个都视为格式错误。
            if (p.length != 2) {
                throw new NumberFormatException();
            }
            int left = Integer.parseInt(p[0]);
            int right = Integer.parseInt(p[1]);
            System.out.println(divide(left, right));
        } catch (NumberFormatException e) {
            System.out.println("FORMAT");
        } catch (ZeroException e) {
            // 只在分母为零时进入这个处理分支。
            System.out.println("ZERO");
        }
    }
}
```


<a id="ans8a"></a>
## 8-A FileReport [CH08-03]
**提示：** 先读完关闭 reader，后开 writer；输入无效不创建报告。

- 文件：[ch08/FileReport.java](ch08/FileReport.java)；工作目录：`ch08`；入口：`FileReport`。
- 编译：`javac -encoding UTF-8 -d . FileReport.java`；运行：`java FileReport`。

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.Scanner;

public class FileReport {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        if (!in.hasNextLine()) {
            System.out.println("IO_ERROR");
            return;
        }
        int count = 0;
        int bad = 0;
        long sum = 0;
        try {
            Path inputPath = Paths.get(in.nextLine());
            // 按 UTF-8 逐行读取，退出资源块自动关闭文件。
            try (BufferedReader br = Files.newBufferedReader(inputPath,
                    StandardCharsets.UTF_8)) {
                String s;
                while ((s = br.readLine()) != null) {
                    s = s.trim();
                    // 题目要求跳过空白行，因此不增加错误数。
                    if (s.isEmpty()) {
                        continue;
                    }
                    try {
                        // 一行只尝试一次转换，非整数由下面的 catch 计为坏数据。
                        int x = Integer.parseInt(s);
                        if (x < 0 || x > 100) {
                            bad++;
                        } else {
                            count++;
                            sum += x;
                        }
                    } catch (NumberFormatException e) {
                        bad++;
                    }
                }
            }
            String result = "count=" + count + " sum=" + sum + " bad=" + bad;
            Path report = Paths.get("data/report.txt");
            // 统计结束后再打开报告文件，写入与控制台相同的结果。
            try (BufferedWriter w = Files.newBufferedWriter(report,
                    StandardCharsets.UTF_8)) {
                w.write(result);
                w.newLine();
            }
            System.out.println(result);
        } catch (IOException | InvalidPathException e) {
            System.out.println("IO_ERROR");
        }
    }
}
```


<a id="ans8b"></a>
## 8-B ByteCopy [CH08-04]
**提示：** Files.isSameFile 防止同一现有文件；每次写 buf[0,n)，累计实际字节数。

- 文件：[ch08/ByteCopy.java](ch08/ByteCopy.java)；工作目录：`ch08`；入口：`ByteCopy`。
- 编译：`javac -encoding UTF-8 -d . ByteCopy.java`；运行：`java ByteCopy`。

```java
import java.io.*;
import java.nio.file.*;
import java.util.Scanner;

public class ByteCopy {
    public static void main(String[] args) {
        Scanner s = new Scanner(System.in);
        if (!s.hasNextLine()) {
            System.out.println("IO_ERROR");
            return;
        }
        try {
            Path a = Paths.get(s.nextLine());
            Path b = Paths.get("data/copied.bin");
            // 先检查是否为同一文件，避免输出流截断源文件。
            if (Files.exists(b) && Files.isSameFile(a, b)) {
                System.out.println("IO_ERROR");
                return;
            }
            long total = 0;
            try (InputStream in = new FileInputStream(a.toFile());
                OutputStream out = new FileOutputStream(b.toFile())) {
                // 重复使用同一块缓冲区，减少读写次数。
                byte[] buf = new byte[4096];
                int n;
                while ((n = in.read(buf)) != -1) {
                    // 只复制本轮实际读到的 n 个字节，最后一轮也适用。
                    out.write(buf, 0, n);
                    total += n;
                }
            }
            System.out.println("BYTES=" + total);
        } catch (IOException | InvalidPathException e) {
            System.out.println("IO_ERROR");
        }
    }
}
```


<a id="ans9a"></a>
## 9-A ThreeCounter [CH09-03]
**提示：** 用 Thread[] 存线程，先全部 start 再 join；加 2 也需要同步。

- 文件：[ch09/ThreeCounter.java](ch09/ThreeCounter.java)；工作目录：`ch09`；入口：`ThreeCounter`。
- 编译：`javac -encoding UTF-8 -d . ThreeCounter.java`；运行：`java ThreeCounter`。

```java
import java.util.Scanner;

public class ThreeCounter {
    static class Counter {
        private int value;

        // 三条线程共用同一个计数器，更新时需要互斥。
        synchronized void add() {
            value += 2;
        }

        synchronized int get() {
            return value;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner s = new Scanner(System.in);
        if (!s.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int n = s.nextInt();
        if (n < 0 || n > 100000) {
            System.out.println("INVALID");
            return;
        }

        // 计数器必须在创建线程的循环外初始化。
        Counter c = new Counter();
        Thread[] ts = new Thread[3];
        for (int i = 0; i < ts.length; i++) {
            ts[i] = new Thread(() -> {
                // 每条线程都重复 n 次，每次累加 2。
                for (int j = 0; j < n; j++) {
                    c.add();
                }
            });
            ts[i].start();
        }
        for (Thread t : ts) {
            // 逐个等待三个任务完成，最后结果应为 6 乘 n。
            t.join();
        }
        System.out.println(c.get());
    }
}
```


<a id="ans9b"></a>
## 9-B TicketDemo [CH09-04]
**提示：** synchronized sale() 里先判断余票再减；两个线程共享 TicketOffice，主线程 join。

- 文件：[ch09/TicketDemo.java](ch09/TicketDemo.java)；工作目录：`ch09`；入口：`TicketDemo`。
- 编译：`javac -encoding UTF-8 -d . TicketDemo.java`；运行：`java TicketDemo`。

```java
import java.util.Scanner;

public class TicketDemo {
    static class Office {
        private int left;
        private int sold;

        Office(int n) {
            left = n;
        }

        // 把判断库存和修改销量放在同一把锁内。
        synchronized boolean sale() {
            // 没有余票就返回 false，让调用方退出循环。
            if (left == 0) {
                return false;
            }
            left--;
            sold++;
            return true;
        }

        synchronized String summary() {
            return "sold=" + sold + " left=" + left;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner s = new Scanner(System.in);
        if (!s.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int n = s.nextInt();
        if (n < 0 || n > 1000) {
            System.out.println("INVALID");
            return;
        }

        // 两个售票线程必须共享这个售票处。
        Office o = new Office(n);
        Runnable task = () -> {
            // 每判断一次条件都尝试卖一张票。
            while (o.sale()) {
                // 售出一张后继续尝试，直到余票为零。
            }
        };
        Thread a = new Thread(task);
        Thread b = new Thread(task);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(o.summary());
    }
}
```


<a id="ans10a"></a>
## 10-A DeleteGUI [CH10-03]
**提示：** table.getSelectedRow 返回视图索引；无排序时和模型一致，转换后 model.removeRow。

- 文件：[ch10/DeleteGUI.java](ch10/DeleteGUI.java)；工作目录：`ch10`；入口：`DeleteGUI`。
- 编译：`javac -encoding UTF-8 -d . DeleteGUI.java`；运行：`java DeleteGUI`。

```java
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;

public class DeleteGUI {
    static void create() {
        JFrame f = new JFrame("Delete");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        Object[][] rows = {
            {"Ada", 80},
            {"Bob", 90}
        };
        String[] columns = {"Name", "Score"};

        DefaultTableModel m = new DefaultTableModel(rows, columns) {
            // 表格只允许删除行，不允许直接改格子里的值。
            @Override
            public boolean isCellEditable(int r, int c) {
                return false;
            }
        };
        JTable table = new JTable(m);
        JButton del = new JButton("Delete");
        JLabel status = new JLabel("Ready");
        del.addActionListener(e -> {
            // 在点击按钮时读取当前选择，未选中会得到负一。
            int r = table.getSelectedRow();
            if (r < 0) {
                status.setText("NO SELECTION");
            } else {
                // 先把视图行号换成模型行号，避免排序后误删。
                int modelRow = table.convertRowIndexToModel(r);
                m.removeRow(modelRow);
                status.setText("DELETED");
            }
        });
        f.add(new JScrollPane(table), BorderLayout.CENTER);
        f.add(del, BorderLayout.NORTH);
        f.add(status, BorderLayout.SOUTH);
        f.setSize(360, 260);
        f.setVisible(true);
    }

    public static void main(String[] args) {
        // 将界面创建工作提交到事件分派线程。
        SwingUtilities.invokeLater(DeleteGUI::create);
    }
}
```


<a id="ans10b"></a>
## 10-B TreeGUI [CH10-04]
**提示：** DefaultMutableTreeNode 构造树；TreeSelectionListener 从 getLastSelectedPathComponent 取节点。

- 文件：[ch10/TreeGUI.java](ch10/TreeGUI.java)；工作目录：`ch10`；入口：`TreeGUI`。
- 编译：`javac -encoding UTF-8 -d . TreeGUI.java`；运行：`java TreeGUI`。

```java
import javax.swing.*;
import javax.swing.tree.DefaultMutableTreeNode;
import java.awt.*;

public class TreeGUI {
    static void create() {
        JFrame f = new JFrame("Courses");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        DefaultMutableTreeNode root = new DefaultMutableTreeNode("Courses");
        // 把两个课程节点依次挂在同一个根节点下。
        root.add(new DefaultMutableTreeNode("Java"));
        root.add(new DefaultMutableTreeNode("Math"));
        JTree tree = new JTree(root);
        JLabel status = new JLabel("Ready");
        // 只在选择发生变化时更新底部状态。
        tree.addTreeSelectionListener(e -> {
            // 选择被清除时节点可能为空，需要给出默认文字。
            Object n = tree.getLastSelectedPathComponent();
            if (n == null) {
                status.setText("Ready");
            } else {
                status.setText(n.toString());
            }
        });
        f.add(new JScrollPane(tree), BorderLayout.CENTER);
        f.add(status, BorderLayout.SOUTH);
        f.setSize(300, 240);
        f.setVisible(true);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(TreeGUI::create);
    }
}
```


<a id="mockanswers"></a>
# 附录 B 模拟题参考答案

## M1 MockBasic [MOCK-01]
**分步评分：** 接口 5；类封装 5；字符串规范化 4；Map 去重与排序 6；输出和边界 5。

- 文件：[mock/MockBasic.java](mock/MockBasic.java)；工作目录：`mock`；入口：`MockBasic`。
- 编译：`javac -encoding UTF-8 -d . MockBasic.java`；运行：`java MockBasic`。

```java
import java.util.*;

public class MockBasic {
    interface Result {
        String status();
    }

    // 学生类必须实现接口约定的操作。
    static class Student implements Result {
        private final int score;

        Student(int score) {
            this.score = score;
        }

        public String status() {
            return score >= 60 ? "PASS" : "FAIL";
        }

        int score() {
            return score;
        }
    }

    public static void main(String[] args) {
        Scanner s = new Scanner(System.in);
        int n = s.nextInt();
        Map<String, Student> m = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            String name = s.next().toLowerCase(Locale.ROOT);
            int x = s.nextInt();
            if (x >= 0 && x <= 100) {
                m.put(name, new Student(x));
            }
        }
        if (m.isEmpty()) {
            System.out.println("EMPTY");
        }
        for (Map.Entry<String, Student> e : m.entrySet()) {
            Student st = e.getValue();
            System.out.println(e.getKey() + ":" + st.score() + ":" + st.status());
        }
    }
}
```


## M2 MockFile [MOCK-02]
**分步评分：** 打开关闭文件 8；解析和校验 10；自定义异常和逐行处理 7；集合累计 8；排序格式与边界 7。

- 文件：[mock/MockFile.java](mock/MockFile.java)；工作目录：`mock`；入口：`MockFile`。
- 编译：`javac -encoding UTF-8 -d . MockFile.java`；运行：`java MockFile`。

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class MockFile {
    // 用独立的异常类型标记不符合要求的记录。
    static class BadRecord extends Exception {
    }

    static class Stats {
        int count;
        long sum;

        void add(int score) {
            count++;
            sum += score;
        }
    }

    static void add(String line, Map<String, Stats> map) throws BadRecord {
        String[] p = line.split(",", -1);
        if (p.length != 2 || p[0].trim().isEmpty()) {
            throw new BadRecord();
        }
        int score;
        try {
            score = Integer.parseInt(p[1].trim());
        } catch (NumberFormatException e) {
            throw new BadRecord();
        }
        if (score < 0 || score > 100) {
            throw new BadRecord();
        }
        String name = p[0].trim();
        Stats st = map.get(name);
        if (st == null) {
            st = new Stats();
            map.put(name, st);
        }
        st.add(score);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Map<String, Stats> map = new TreeMap<>();
        if (!in.hasNextLine()) {
            System.out.println("IO_ERROR");
            return;
        }
        int bad = 0;
        try (BufferedReader br = Files.newBufferedReader(Paths.get(in.nextLine()),
                StandardCharsets.UTF_8)) {
            String line;
            while ((line = br.readLine()) != null) {
                if (line.trim().isEmpty()) {
                    continue;
                }
                try {
                    add(line, map);
                } catch (BadRecord e) {
                    bad++;
                }
            }
            for (Map.Entry<String, Stats> e : map.entrySet()) {
                Stats st = e.getValue();
                System.out.println(e.getKey() + " " + st.count + " " + st.sum);
            }
            System.out.println("bad=" + bad);
        } catch (IOException | InvalidPathException e) {
            System.out.println("IO_ERROR");
        }
    }
}
```


## M3 MockThread [MOCK-03]
**分步评分：** 线程创建 4；共享实例和同步 6；start、join 3；边界 2。

- 文件：[mock/MockThread.java](mock/MockThread.java)；工作目录：`mock`；入口：`MockThread`。
- 编译：`javac -encoding UTF-8 -d . MockThread.java`；运行：`java MockThread`。

```java
import java.util.Scanner;

public class MockThread {
    static class Acc {
        private int v;

        synchronized void add() {
            v++;
        }

        synchronized int get() {
            return v;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner s = new Scanner(System.in);
        if (!s.hasNextInt()) {
            System.out.println("INVALID");
            return;
        }
        int n = s.nextInt();
        if (n < 0 || n > 10000) {
            System.out.println("INVALID");
            return;
        }
        Acc acc = new Acc();
        Runnable task = () -> {
            for (int i = 0; i < n; i++) {
                acc.add();
            }
        };
        // 把同一份任务交给两个独立线程。
        Thread a = new Thread(task);
        Thread b = new Thread(task);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("total=" + acc.get());
    }
}
```


## M4 MockGUI [MOCK-04]
**分步评分：** 组件布局 6；注册监听器 5；计算校验 6；EDT 和关闭 3。

- 文件：[mock/MockGUI.java](mock/MockGUI.java)；工作目录：`mock`；入口：`MockGUI`。
- 编译：`javac -encoding UTF-8 -d . MockGUI.java`；运行：`java MockGUI`。

```java
import javax.swing.*;
import java.awt.*;

public class MockGUI {
    static void create() {
        JFrame f = new JFrame("Square");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        JTextField field = new JTextField(10);
        JButton b = new JButton("Square");
        JLabel label = new JLabel("Ready");
        JPanel p = new JPanel(new FlowLayout());
        p.add(field);
        p.add(b);
        p.add(label);
        // 输入与计算放在点击事件中，使用当前输入框的内容。
        b.addActionListener(e -> {
            try {
                int n = Integer.parseInt(field.getText().trim());
                label.setText(n < -10000 || n > 10000 ? "INVALID" : String.valueOf(
                        n * n));
            } catch (NumberFormatException ex) {
                label.setText("INVALID");
            }
        });
        f.add(p);
        f.pack();
        f.setLocationRelativeTo(null);
        f.setVisible(true);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(MockGUI::create);
    }
}
```


# 模拟卷二参考答案

### ExamRank（MockExam2） [MOCKEXAM2-01]

**任务：** 30分/35分钟：输入 n、n 组学号和成绩，格式保证正确，0≤n≤100；无效分数忽略，同号取最后合法成绩；按成绩降序、同分学号升序。

**从零实现：** Map 去重，entrySet 转 List，Comparator 两级比较，打印或 EMPTY。评分：读取4、校验5、去重7、排序10、输出边界4。

**边界和验收：** 重复/同分/空数据。

**文件：** `MockExam2/ExamRank.java`，在该目录执行 `javac -encoding UTF-8 ExamRank.java`，再执行 `java ExamRank`。

输入：
```text
5 C 80 A 90 B 90 C 95 X 101
```
输出：
```text
C 95
A 90
B 90
```
输入：
```text
0
```
输出：
```text
EMPTY
```

```java
import java.util.*;

public class ExamRank {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Map<String, Integer> m = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String id = in.next();
            int s = in.nextInt();
            if (s >= 0 && s <= 100) {
                m.put(id, s);
            }
        }
        List<Map.Entry<String, Integer>> a = new ArrayList<>(m.entrySet());
        // 把记录转为可排序的列表后，再比较两个条目。
        a.sort((x, y) -> {
            int c = Integer.compare(y.getValue(), x.getValue());
            return c != 0 ? c : x.getKey().compareTo(y.getKey());
        });
        for (Map.Entry<String, Integer> e : a) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
        if (a.isEmpty()) {
            System.out.println("EMPTY");
        }
    }
}
```

### ExamFile（MockExam2） [MOCKEXAM2-02]

**任务：** 30分/35分钟：键盘输入文件名，UTF-8 文件每行一个整数成绩，忽略空行；合法 0–100，其他行计 bad；输出最大成绩或 EMPTY，文件打不开 IO_ERROR。

**从零实现：** 异常类及 parse，主循环逐行校验、统计最大值、格式输出。评分：流7、异常与边界8、循环 8、结果7。

**边界和验收：** 测试文件 numbers.txt、empty.txt；不存在文件。

**文件：** `MockExam2/ExamFile.java`，在该目录执行 `javac -encoding UTF-8 ExamFile.java`，再执行 `java ExamFile`。

输入：
```text
numbers.txt
```
输出：
```text
max=90
bad=2
```
输入：
```text
empty.txt
```
输出：
```text
max=EMPTY
bad=0
```
输入：
```text
no.txt
```
输出：
```text
IO_ERROR
```

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

public class ExamFile {
    static class InvalidLine extends Exception {
    }

    static int parse(String s) throws InvalidLine {
        try {
            int n = Integer.parseInt(s.trim());
            if (n < 0 || n > 100) {
                throw new InvalidLine();
            }
            return n;
        } catch (NumberFormatException ex) {
            throw new InvalidLine();
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int max = -1;
        int bad = 0;
        int count = 0;
        try (BufferedReader r = Files.newBufferedReader(Paths.get(in.nextLine()),
                StandardCharsets.UTF_8)) {
            String line;
            // 先检查文件结束标志，再开始处理本行。
            while ((line = r.readLine()) != null) {
                if (line.trim().isEmpty()) {
                    continue;
                }
                try {
                    int n = parse(line);
                    max = Math.max(max, n);
                    count++;
                } catch (InvalidLine ex) {
                    bad++;
                }
            }
            System.out.println("max=" + (count == 0 ? "EMPTY" : max));
            System.out.println("bad=" + bad);
        } catch (IOException ex) {
            System.out.println("IO_ERROR");
        }
    }
}
```

### ExamThreads（MockExam2） [MOCKEXAM2-03]

**任务：** 20分/20分钟：输入 0–100000 的整数 n，一个线程累加奇数，一个累加偶数，必须共享同一累加器，等待完成输出 1..n 之和。

**从零实现：** 共享总和用 long，两循环按步长2；同步 add 防止丢更新；join 后输出。评分：共享对象4、任务6、同步6、等待边界4。

**边界和验收：** n=100 输出5050，n=0输出0，负值 INVALID。

**文件：** `MockExam2/ExamThreads.java`，在该目录执行 `javac -encoding UTF-8 ExamThreads.java`，再执行 `java ExamThreads`。

输入：
```text
100
```
输出：
```text
5050
```
输入：
```text
0
```
输出：
```text
0
```
输入：
```text
-1
```
输出：
```text
INVALID
```

```java
import java.util.*;

public class ExamThreads {
    static class Sum {
        long total;

        synchronized void add(int x) {
            total += x;
        }
    }

    public static void main(String[] args) throws InterruptedException {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        if (n < 0 || n > 100000) {
            System.out.println("INVALID");
            return;
        }
        Sum sum = new Sum();
        Thread odd = new Thread(() -> {
            // 从 1 开始每次增加 2，只累加奇数。
            for (int i = 1; i <= n; i += 2) {
                sum.add(i);
            }
        });
        Thread even = new Thread(() -> {
            for (int i = 2; i <= n; i += 2) {
                sum.add(i);
            }
        });
        odd.start();
        even.start();
        odd.join();
        even.join();
        System.out.println(sum.total);
    }
}
```

### ExamCalc（MockExam2） [MOCKEXAM2-04]

**任务：** 20分/20分钟：Swing 两个整型输入框、Add 按钮、结果标签，按下后显示和；任一非整数显示 INVALID。

**从零实现：** 新建 JFrame，FlowLayout 添加组件，监听按钮，parseInt，转 long 相加，catch 更新 label。评分：窗口组件6、布局4、监听4、校验计算6。

**边界和验收：** 1 与 2 显示3；abc 与 2 显示INVALID；最大 int 加1不溢出；关闭退出。

**文件：** `MockExam2/ExamCalc.java`，在该目录执行 `javac -encoding UTF-8 ExamCalc.java`，再执行 `java ExamCalc`。


```java
import javax.swing.*;
import java.awt.*;

public class ExamCalc {
    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            JFrame f = new JFrame("Sum");
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            JTextField a = new JTextField(6);
            JTextField b = new JTextField(6);
            JButton btn = new JButton("Add");
            JLabel label = new JLabel("Ready");
            JPanel p = new JPanel(new FlowLayout());
            p.add(a);
            p.add(b);
            p.add(btn);
            p.add(label);
            // 用户每点一次按钮，就按当前输入重新计算一次。
            btn.addActionListener(e -> {
                try {
                    int x = Integer.parseInt(a.getText().trim());
                    int y = Integer.parseInt(b.getText().trim());
                    label.setText(String.valueOf((long)x + y));
                } catch (NumberFormatException ex) {
                    label.setText("INVALID");
                }
            });
            f.add(p);
            f.setSize(460, 120);
            f.setVisible(true);
        });
    }
}
```


<a id="debug"></a>
# 附录 C 编译运行、报错排查与练习流程

## C.1 Windows javac/java

1. PowerShell 运行 `java -version` 和 `javac -version`；确保同一 JDK，考试以机房为准。找不到时检查安装及 PATH，或者使用 JDK bin 下的 exe 全路径。
2. 在当前章节目录新建 UTF-8 的 .java 文件。文件名与 public 类严格一致。例 `StudentDemo.java`，不要变成 StudentDemo.java.txt。入口 `public static void main(String[] args)` 是固定写法。
3. 输入 `javac -encoding UTF-8 -d . StudentDemo.java`。无错误通常没有输出。然后 `java StudentDemo`（不加 .java 或 .class）。包示例从 ch04 输入 `javac -encoding UTF-8 -d . school\PackageExample.java` 后 `java school.PackageExample`。
4. 运行文件题前使用 `Get-Location` 确认当前目录；`Get-ChildItem data` 检查测试文件是否存在。路径用正斜杠即可。GUI 打开窗口后按验收步骤操作，关闭窗口。
5. 若实际 JDK 版本高于 8，可用 `javac --release 8 -encoding UTF-8 -d . 文件名.java` 验证 Java 8 API（Java 8 本身没有 --release）。

## C.2 IDE 等价步骤

IntelliJ IDEA / Eclipse 通用：新建普通 Java 项目，Project SDK / JRE 选择考试 JDK。源码目录内新建 Java 类，类名、包名与文件一致，把完整示例粘贴进去。不要把所有例题无区别放进同一个类。运行 main（IDEA 左侧绿色三角 / Eclipse Run As → Java Application）。Run/Debug Configuration 的 Working directory 设置成对应 ch08 或 mock；测试数据放 data 子文件夹。编码设 UTF-8。在 Run 控制台输入样例；GUI 从桌面窗口操作。编译错误可在 Problems/Build 面板跳到对应行。

## C.3 常见错误按优先级定位

| 报错/现象 | 优先检查 | 修复 |
|---|---|---|
| class X is public, should be declared in a file named X.java | 文件名 | 改成 X.java |
| cannot find symbol | 拼写、变量作用域、缺 import | 核对大小写，补 import 或调整声明 |
| incompatible types | 源/目标类型、方法参数 | 对照签名；不是所有类型都能强转 |
| non-static variable ... from static context | main 直接用实例字段 | new 对象再调用 |
| constructor ... cannot be applied | 构造器实参 | 类型数量匹配，super 写在首行 |
| does not override abstract method | 接口或抽象方法签名 | 完全匹配并用 public / @Override |
| unreported exception | 受检异常 | catch 或方法声明 throws |
| Could not find or load main class | 目录和包名 | 站到 class 根目录，java 全限定类名 |
| NullPointerException | 引用是否为 null | 在使用前创建/检查，Map 用 getOrDefault |
| NumberFormatException | 输入不可解析 | trim、parseInt 后 catch |
| ArrayIndexOutOfBoundsException | 数组下标 | 0 ≤ i < length |
| NoSuchElementException | 输入不足 | 用 hasNext / hasNextLine 检查 |
| 文件不存在 | 运行工作目录 | Get-Location、相对路径、文件名 |
| 乱码 | 编码 | 源文件及数据 UTF-8；流显式指定 UTF-8 |
| 多线程偶尔结果不对 | 共享读写、等待 | 同一对象锁、join |
| GUI 按钮无效 | listener 与布局 | 注册 ActionListener，窗口 setVisible |

**排错示范（不要只背报错）：** 把 StudentDemo 的 main 中 Student 改为 student，编译应因找不到类型报错，修正大小写。把 PayDemo 的 pay 实现去掉 public，编译应提示权限不足；恢复 public。把 WordCount 统计语句改成 `freq.put(word,freq.get(word)+1)`，首次出现会因 null 拆箱失败；恢复 getOrDefault。把 CounterDemo 的 synchronized 去掉，多次运行可能观察到丢失更新；不能凭一次结果正确证明线程安全。

## C.4 交付检查
- 范围：第 4–10 章均提供核心讲解、例题、两道练习及答案；不考主题未设教学或评分题。
- 标记歧义：见末尾范围核对表；待核实内容不作为模拟卷单独评分点。
- 验证结果详见配套源码中的 TEST_REPORT.txt；可用 python verify.py 复测。

<a id="sprint"></a>
# 考前冲刺与提交检查

## 三天计划
1. 第一天（4–6章）：手写 Student、接口、多态、Comparable/Comparator；WordCount、StringIP、SortStudents 各独立完成一次；最后默写 Map 计数和排序。
2. 第二天（7–8章）：写 ScoreCheck、FileSum、ByteCopy、TextReplace；逐个用不存在、空文件和坏数据测试。花 30 分钟复习 Scanner 混用及编码。
3. 第三天（9–10章）：CounterDemo、PoolLockDemo、ScoreGUI、StudentTable；做一套120分钟模拟，按评分点检查，再重做失分题。

## 一天计划
上午 4–6章（类、接口、字符串、集合、排序各写一次）；下午 7–8章（异常、文本与字节文件）；晚间 9–10章（线程同步、按钮与表格），最后 30 分钟按 D 模块排错。每个案例先限时自己写。

## 最后两小时
00–20 分钟：默写类、构造、接口、多态。20–45：字符串、Map、排序。45–70：Scanner、try、文本及字节流模板。70–90：共享对象、start/join、Lock。90–110：JFrame/布局/按钮/JTable。110–120：读检查清单并确认机房运行方式。

## 提交前
- 文件名与 public 类名一致，编译无错误；从正确工作目录用 java 类名运行。
- 样例、空输入、边界值和非法数据至少测一次；检查大小写、空格和行尾。
- 文件编码 UTF-8；路径相对，数据文件随题提交；资源关闭。
- 同分排序检查第二条件；Map 重复键按题处理。
- 线程均启动、共享锁一致、等待完成、线程池关闭；GUI 关闭策略、监听与异常提示正确。
- 只提交题目要求内容，不交 IDE 缓存、旧 class 或测试输出。

<a id="sources"></a>
# 源码双向索引

**学习参考**　讲解结构参考菜鸟教程 Java 教程（https://www.runoob.com/java/java-tutorial.html），按教材第 4–10 章和 Java 8 重新编写；示例与参数说明围绕本手册的考试范围。标准库详细签名可查 Oracle Java SE 8 API（https://docs.oracle.com/javase/8/docs/api/）。

逐节源码按编号命名，例如 5.6.1 对应逐节源码/ch05/S5_6_1.java。下表列出另外 50 个完整案例、练习和试题程序。所有案例独立编译。编号按章/目录生成，正文标题使用相同文件名，可 Ctrl+F 检索。

| 案例编号 | 路径 | 入口 |
|---|---|---|
| CH04-01 | ch04/StudentDemo.java | StudentDemo |
| CH04-02 | ch04/school/PackageExample.java | school.PackageExample |
| CH04-03 | ch04/StudentGrade.java | StudentGrade |
| CH04-04 | ch04/RectangleDemo.java | RectangleDemo |
| CH05-01 | ch05/PayDemo.java | PayDemo |
| CH05-02 | ch05/InterfaceMini.java | InterfaceMini |
| CH05-03 | ch05/BonusDemo.java | BonusDemo |
| CH05-04 | ch05/ShapeDemo.java | ShapeDemo |
| CH06-01 | ch06/WordCount.java | WordCount |
| CH06-02 | ch06/BufferMini.java | BufferMini |
| CH06-03 | ch06/WordRank.java | WordRank |
| CH06-04 | ch06/UniqueWords.java | UniqueWords |
| CH07-01 | ch07/ScoreCheck.java | ScoreCheck |
| CH07-02 | ch07/BatchScore.java | BatchScore |
| CH07-03 | ch07/DivideCheck.java | DivideCheck |
| CH08-01 | ch08/FileSum.java | FileSum |
| CH08-02 | ch08/ConsoleMini.java | ConsoleMini |
| CH08-03 | ch08/FileReport.java | FileReport |
| CH08-04 | ch08/ByteCopy.java | ByteCopy |
| CH09-01 | ch09/CounterDemo.java | CounterDemo |
| CH09-02 | ch09/ThreadMini.java | ThreadMini |
| CH09-03 | ch09/ThreeCounter.java | ThreeCounter |
| CH09-04 | ch09/TicketDemo.java | TicketDemo |
| CH10-01 | ch10/ScoreGUI.java | ScoreGUI |
| CH10-02 | ch10/LayoutMini.java | LayoutMini |
| CH10-03 | ch10/DeleteGUI.java | DeleteGUI |
| CH10-04 | ch10/TreeGUI.java | TreeGUI |
| MOCK-01 | mock/MockBasic.java | MockBasic |
| MOCK-02 | mock/MockFile.java | MockFile |
| MOCK-03 | mock/MockThread.java | MockThread |
| MOCK-04 | mock/MockGUI.java | MockGUI |
| CH05-05 | ch05/SortStudents.java | SortStudents |
| CH05-06 | ch05/AdvancedMini.java | AdvancedMini |
| CH06-05 | ch06/StringIP.java | StringIP |
| CH06-06 | ch06/LibraryMini.java | LibraryMini |
| CH08-05 | ch08/TextReplace.java | TextReplace |
| CH08-06 | ch08/BinaryAndObject.java | BinaryAndObject |
| CH09-05 | ch09/PoolLockDemo.java | PoolLockDemo |
| CH09-06 | ch09/TimerInterrupt.java | TimerInterrupt |
| CH10-05 | ch10/DrawPanel.java | DrawPanel |
| COMPREHENSIVE-01 | Comprehensive/StudentManager.java | StudentManager |
| COMPREHENSIVE-02 | Comprehensive/StudentRanking.java | StudentRanking |
| COMPREHENSIVE-03 | Comprehensive/TextStats.java | TextStats |
| COMPREHENSIVE-04 | Comprehensive/AreaShapes.java | AreaShapes |
| COMPREHENSIVE-05 | Comprehensive/TicketSystem.java | TicketSystem |
| COMPREHENSIVE-06 | Comprehensive/StudentTable.java | StudentTable |
| MOCKEXAM2-01 | MockExam2/ExamRank.java | ExamRank |
| MOCKEXAM2-02 | MockExam2/ExamFile.java | ExamFile |
| MOCKEXAM2-03 | MockExam2/ExamThreads.java | ExamThreads |
| MOCKEXAM2-04 | MockExam2/ExamCalc.java | ExamCalc |

<a id="range"></a>
# 考试范围核对表

已核对本地五张目录原图。章名圈字是复习提示，不是整章重点；未标记均保留。下表重点子节继承父节标记；页码看不到时如实注明。仅排除五个有明确独立划线的主题；5.8.4 的原题不详，保留同节泛型案例。点击表中编号可直达正文。

## 第 4 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| [4.1](#sec4_1) | 面向对象基础 | 51 | ★★【常规】 | 未见明确标记 |
| [4.2](#sec4_2) | 类和对象初探 | 52 | ★★【常规】 | 未见明确标记 |
| [4.3](#sec4_3) | 定义类 | 53 | ★★【常规】 | 未见明确标记 |
| [4.3.1](#sec4_3_1) | 定义成员变量 | 54 | ★★【常规】 | 未见明确标记 |
| [4.3.2](#sec4_3_2) | 定义成员方法 | 54 | ★★【常规】 | 未见明确标记 |
| [4.3.3](#sec4_3_3) | 方法重载 | 55 | ★★【常规】 | 未见明确标记 |
| [4.4](#sec4_4) | 对象 | 56 | ★★【常规】 | 未见明确标记 |
| [4.4.1](#sec4_4_1) | 实例化对象 | 56 | ★★【常规】 | 未见明确标记 |
| [4.4.2](#sec4_4_2) | 初始化对象 | 57 | ★★【常规】 | 未见明确标记 |
| [4.4.3](#sec4_4_3) | 使用对象 | 58 | ★★【常规】 | 未见明确标记 |
| [4.4.4](#sec4_4_4) | 使用静态变量和方法 | 59 | ★★【常规】 | 未见明确标记 |
| 4.4.5 | 清除对象 | 61 | ×【不考】 | 独立斜划线 |
| 4.4.6 | 应用程序与命令行参数 | 62 | ×【不考】 | 独立斜划线 |
| [4.4.7](#sec4_4_7) | 实用案例 | 63 | ？【标记存疑】 | 4.4.6 收笔碰到本行，保留 |
| [4.5](#sec4_5) | 包 | 64 | ★★【常规】 | 未见明确标记 |
| [4.5.1](#sec4_5_1) | 包的定义 | 65 | ★★【常规】 | 未见明确标记 |
| [4.5.2](#sec4_5_2) | 包的引入 | 65 | ★★【常规】 | 未见明确标记 |
| 4.5.3 | 模块 | 66 | ×【不考】 | 独立斜划线 |
| [4.6](#sec4_6) | 类及成员修饰符 | 67 | ★★【常规】 | 未见明确标记 |
| [4.7](#sec4_7) | 类和对象实训任务 | 69 | ★★【常规】 | 未见明确标记 |

## 第 5 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| [5.1](#sec5_1) | 继承使用初探 | 74 | ★★【常规】 | 未见明确标记 |
| [5.2](#sec5_2) | 类的继承 | 75 | ★★【常规】 | 未见明确标记 |
| [5.2.1](#sec5_2_1) | 继承的实现 | 75 | ★★【常规】 | 未见明确标记 |
| [5.2.2](#sec5_2_2) | 继承与重写 | 77 | ★★【常规】 | 未见明确标记 |
| [5.2.3](#sec5_2_3) | 继承与类型转换 | 79 | ★★【常规】 | 未见明确标记 |
| [5.2.4](#sec5_2_4) | 实用案例 | 80 | ★★【常规】 | 未见明确标记 |
| [5.3](#sec5_3) | 多态 | 81 | ★★【常规】 | 未见明确标记 |
| [5.3.1](#sec5_3_1) | 多态性的概念 | 81 | ★★【常规】 | 未见明确标记 |
| [5.3.2](#sec5_3_2) | 实用案例 | 83 | ★★【常规】 | 未见明确标记 |
| [5.4](#sec5_4) | 抽象类与抽象方法 | 83 | ★★【常规】 | 未见明确标记 |
| [5.4.1](#sec5_4_1) | 定义抽象类及实现抽象方法 | 83 | ★★【常规】 | 未见明确标记 |
| [5.4.2](#sec5_4_2) | 实用案例 | 84 | ★★【常规】 | 5.5 勾的收笔，不是划除 |
| [5.5](#sec5_5) | 接口 | 85 | ★★★【重点】 | 明显勾选 |
| [5.5.1](#sec5_5_1) | 接口定义 | 85 | ★★★【重点】 | 继承接口节重点 |
| [5.5.2](#sec5_5_2) | 接口实现 | 86 | ★★★【重点】 | 继承接口节重点 |
| [5.5.3](#sec5_5_3) | 接口中的默认方法和静态方法 | 87 | ★★★【重点】 | 继承接口节重点 |
| [5.5.4](#sec5_5_4) | Comparable 与 Comparator 接口 | 88 | ★★★【重点】 | 明显横线及交叠勾；保留 |
| [5.5.5](#sec5_5_5) | 实用案例 | 90 | ？【标记存疑】 | 下方笔迹有交叠，保留 |
| [5.6](#sec5_6) | 内部类 | 92 | ★★【常规】 | 未见明确标记 |
| [5.6.1](#sec5_6_1) | 成员内部类 | 92 | ★★【常规】 | 未见明确标记 |
| [5.6.2](#sec5_6_2) | 局部内部类 | 92 | ★★【常规】 | 未见明确标记 |
| [5.6.3](#sec5_6_3) | 静态内部类（嵌套类） | 93 | ★★【常规】 | 未见明确标记 |
| [5.6.4](#sec5_6_4) | 匿名（内部）类 | 93 | ★★【常规】 | 未见明确标记 |
| [5.6.5](#sec5_6_5) | 实用案例 | 94 | ★★【常规】 | 未见明确标记 |
| [5.7](#sec5_7) | Lambda 表达式 | 95 | ★★【常规】 | 未见明确标记 |
| [5.7.1](#sec5_7_1) | 初识作用 | 95 | ★★【常规】 | 未见明确标记 |
| [5.7.2](#sec5_7_2) | Lambda 表达式定义 | 95 | ★★【常规】 | 未见明确标记 |
| [5.7.3](#sec5_7_3) | 函数式接口 | 95 | ★★【常规】 | 未见明确标记 |
| [5.7.4](#sec5_7_4) | 预定义函数式接口 | 97 | ★★【常规】 | 未见明确标记 |
| [5.7.5](#sec5_7_5) | 双冒号运算 | 99 | ★★【常规】 | 未见明确标记 |
| [5.7.6](#sec5_7_6) | 实用案例 | 100 | ★★【常规】 | 未见明确标记 |
| [5.8](#sec5_8) | Java 类的高级特性 | 100 | ★★【常规】 | 未见明确标记 |
| [5.8.1](#sec5_8_1) | 泛型 | 100 | ★★【常规】 | 未见明确标记 |
| 5.8.2 | Java 类加载机制 | 104 | ×【不考】 | 独立粗斜线 |
| 5.8.3 | Java 反射机制 | 104 | ×【不考】 | 独立粗斜线 |
| [5.8.4](#sec5_8_4) | 实用案例 | 109 | ？【标记存疑】 | 多线尾部覆盖，案例主题未见；仅保留通用高级特性练习 |
| [5.8.5](#sec5_8_5) | 枚举类型 | 112 | ★★【常规】 | 未见明确标记 |
| [5.8.6](#sec5_8_6) | Java 注解 | 113 | ★★【常规】 | 未见明确标记 |
| [5.9](#sec5_9) | 继承与高级特性实训任务 | 116 | ★★【常规】 | 未见明确标记 |

## 第 6 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| [6.1](#sec6_1) | 简介 | 121 | ★★【常规】 | 未见明确标记 |
| [6.2](#sec6_2) | 字符串类 | 121 | ★★★【重点】 | 明显勾选 |
| [6.2.1](#sec6_2_1) | String 类 | 122 | ★★★【重点】 | 继承字符串节重点 |
| [6.2.2](#sec6_2_2) | StringBuffer 类 | 126 | ★★★【重点】 | 独立下划线 |
| [6.2.3](#sec6_2_3) | 正则表达式 | 127 | ★★★【重点】 | 继承字符串节重点 |
| [6.2.4](#sec6_2_4) | 实用案例：使用正则表达式检查 IP 地址 | 130 | ★★★【重点】 | 继承字符串节重点 |
| [6.3](#sec6_3) | 数据类型包装器类 | 131 | ★★【常规】 | 未见明确标记 |
| [6.3.1](#sec6_3_1) | 整型包装器类 | 131 | ★★【常规】 | 未见明确标记 |
| [6.3.2](#sec6_3_2) | 实用案例：字符串和数字的相互转换 | 132 | ★★【常规】 | 未见明确标记 |
| [6.4](#sec6_4) | System 类的使用 | 133 | ★★【常规】 | 未见明确标记 |
| [6.4.1](#sec6_4_1) | 记录程序执行的时间 | 133 | ★★【常规】 | 未见明确标记 |
| [6.4.2](#sec6_4_2) | 复制数组 | 133 | ★★【常规】 | 未见明确标记 |
| [6.5](#sec6_5) | Math 和 Random 类的使用 | 134 | ★★【常规】 | 未见明确标记 |
| [6.5.1](#sec6_5_1) | Math 类 | 134 | ★★【常规】 | 未见明确标记 |
| [6.5.2](#sec6_5_2) | Random 类 | 135 | ★★【常规】 | 未见明确标记 |
| [6.5.3](#sec6_5_3) | 实用案例：随机生成字符数组并排序 | 136 | ★★【常规】 | 未见明确标记 |
| [6.6](#sec6_6) | 日期时间实用工具类 | 136 | ★★【常规】 | 未见明确标记 |
| [6.6.1](#sec6_6_1) | Date 与 LocalDateTime 类 | 136 | ★★【常规】 | 未见明确标记 |
| [6.6.2](#sec6_6_2) | 实用案例：日期的格式化 | 138 | ★★【常规】 | 6.7 勾尾，不判重点或不考 |
| [6.7](#sec6_7) | Java 集合类 | 139 | ★★★【重点】 | 明显勾选 |
| [6.7.1](#sec6_7_1) | 集合接口 | 139 | ★★★【重点】 | 继承集合节重点 |
| [6.7.2](#sec6_7_2) | 实现 List 接口的类 | 141 | ★★★【重点】 | 继承集合节重点 |
| [6.7.3](#sec6_7_3) | 实现 Set 接口的类 | 142 | ★★★【重点】 | 继承集合节重点 |
| [6.7.4](#sec6_7_4) | 实现 Queue 接口的类 | 144 | ★★★【重点】 | 继承集合节重点 |
| [6.7.5](#sec6_7_5) | 通过迭代接口访问集合类 | 145 | ★★★【重点】 | 继承集合节重点 |
| [6.7.6](#sec6_7_6) | 映射接口 | 147 | ★★★【重点】 | 继承集合节重点 |
| [6.7.7](#sec6_7_7) | 实现 Map 接口的类 | 148 | ★★★【重点】 | 继承集合节重点 |
| [6.7.8](#sec6_7_8) | 比较与排序 | 151 | ★★★【重点】 | 继承集合节重点；旁注含“比较与排…”但未完整 |
| [6.7.9](#sec6_7_9) | 实用案例：学生成绩检索和排序 | 153 | ★★★【重点】 | 继承集合节重点 |
| [6.8](#sec6_8) | Stream 的使用 | 154 | ★★【常规】 | 未见明确标记 |
| [6.8.1](#sec6_8_1) | 创建 Stream | 154 | ★★【常规】 | 未见明确标记 |
| [6.8.2](#sec6_8_2) | 中间操作 | 155 | ★★【常规】 | 未见明确标记 |
| [6.8.3](#sec6_8_3) | 终结操作 | 156 | ★★【常规】 | 未见明确标记 |
| [6.8.4](#sec6_8_4) | 实用案例：使用 Stream 处理成绩 | 157 | ★★【常规】 | 未见明确标记 |
| [6.9](#sec6_9) | 标准类实训任务 | 159 | ★★【常规】 | 未见明确标记 |

## 第 7 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| [7.1](#sec7_1) | 为什么需要异常处理 | 165 | ★★【常规】 | 未见明确标记 |
| [7.2](#sec7_2) | 异常概述 | 168 | ★★【常规】 | 未见明确标记 |
| [7.2.1](#sec7_2_1) | 什么是异常 | 168 | ★★【常规】 | 未见明确标记 |
| [7.2.2](#sec7_2_2) | 异常处理带来的好处 | 169 | ★★【常规】 | 未见明确标记 |
| [7.3](#sec7_3) | 异常处理机制 | 171 | ★★【常规】 | 未见明确标记 |
| [7.3.1](#sec7_3_1) | Java 的异常处理机制 | 171 | ★★【常规】 | 未见明确标记 |
| [7.3.2](#sec7_3_2) | 异常类的类层次 | 173 | ★★【常规】 | 未见明确标记 |
| [7.3.3](#sec7_3_3) | 异常的处理 | 176 | ★★【常规】 | 未见明确标记 |
| [7.3.4](#sec7_3_4) | 实用案例：找出数据文件中的最大值 | 照片边缘 | ★★【常规】 | 未见明确标记 |
| [7.4](#sec7_4) | 自定义异常类 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [7.5](#sec7_5) | 异常处理实训任务 | 照片裁切 | ★★【常规】 | 未见明确标记 |

## 第 8 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| [8.1](#sec8_1) | 流的作用 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [8.2](#sec8_2) | 流的划分 | 照片裁切 | ★★★【重点】 | 括号起点 |
| [8.3](#sec8_3) | 标准输入输出流 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.3.1](#sec8_3_1) | 标准输入 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.3.2](#sec8_3_2) | Scanner 类封装标准输入流 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.3.3](#sec8_3_3) | 标准输出和格式化输出 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.3.4](#sec8_3_4) | 实用案例：数据的格式化输出 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.4](#sec8_4) | 字节流使用 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.4.1](#sec8_4_1) | File 类 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.4.2](#sec8_4_2) | 文件字节流 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.4.3](#sec8_4_3) | 字节过滤流 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.4.4](#sec8_4_4) | 实用案例：文件加密解密 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.5](#sec8_5) | 字符流使用 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.5.1](#sec8_5_1) | 字节流向字符流的转化 | 照片裁切 | ★★★【重点】 | 括号内 |
| [8.5.2](#sec8_5_2) | 读写文本文件 | 照片裁切 | ★★★【重点】 | 括号弯曲收笔 |
| [8.5.3](#sec8_5_3) | 实用案例：文本替换 | 照片裁切 | ？【标记存疑】 | 长尾经过，重点边界存疑 |
| [8.6](#sec8_6) | 高级流处理 | 照片裁切 | ？【标记存疑】 | 长尾延至节名，保留 |
| [8.6.1](#sec8_6_1) | Path 和 Files 的使用 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [8.6.2](#sec8_6_2) | 使用通道和缓冲区读写文件 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [8.6.3](#sec8_6_3) | 实用案例：文件夹的深度复制 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [8.7](#sec8_7) | 串行化 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [8.7.1](#sec8_7_1) | 串行化的概念 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [8.7.2](#sec8_7_2) | 实用案例：串行化学生对象 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [8.8](#sec8_8) | 输入输出处理实训任务 | 照片裁切 | ★★【常规】 | 未见明确标记 |

## 第 9 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| [9.1](#sec9_1) | 为什么使用多线程 | 211 | ★★【常规】 | 未见明确标记 |
| [9.2](#sec9_2) | 线程的概念 | 211 | ★★【常规】 | 未见明确标记 |
| [9.3](#sec9_3) | 线程的创建 | 212 | ★★【常规】 | 未见明确标记 |
| [9.3.1](#sec9_3_1) | 继承 Thread 创建线程 | 212 | ★★【常规】 | 未见明确标记 |
| [9.3.2](#sec9_3_2) | 实现接口 Runnable 创建线程 | 213 | ★★【常规】 | 未见明确标记 |
| [9.3.3](#sec9_3_3) | 使用 Timer 创建线程 | 214 | ★★【常规】 | 未见明确标记 |
| [9.3.4](#sec9_3_4) | 实用案例：使用线程池创建线程 | 216 | ★★【常规】 | 未见明确标记 |
| [9.4](#sec9_4) | 线程的生命周期及调度 | 219 | ★★【常规】 | 未见明确标记 |
| [9.4.1](#sec9_4_1) | 线程生命周期 | 219 | ★★【常规】 | 未见明确标记 |
| [9.4.2](#sec9_4_2) | 线程调度和优先级 | 219 | ★★【常规】 | 未见明确标记 |
| [9.4.3](#sec9_4_3) | 线程的终止 | 221 | ★★【常规】 | 未见明确标记 |
| [9.4.4](#sec9_4_4) | 实用案例：周期性检测中断结束线程 | 222 | ★★【常规】 | 未见明确标记 |
| [9.5](#sec9_5) | 多线程互斥与同步 | 223 | ★★【常规】 | 未见明确标记 |
| [9.5.1](#sec9_5_1) | 线程的互斥 | 223 | ★★【常规】 | 未见明确标记 |
| [9.5.2](#sec9_5_2) | 线程的同步 | 226 | ★★【常规】 | 未见明确标记 |
| [9.5.3](#sec9_5_3) | 实用案例：使用显式锁实现多线程互斥 | 229 | ★★【常规】 | 未见明确标记 |
| [9.6](#sec9_6) | 多线程实训任务 | 230 | ★★【常规】 | 未见明确标记 |

## 第 10 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| [10.1](#sec10_1) | 为什么学习 GUI 程序设计 | 235 | ★★【常规】 | 未见明确标记 |
| [10.2](#sec10_2) | 基于 Swing 的简单界面设计 | 236 | ★★【常规】 | 未见明确标记 |
| [10.2.1](#sec10_2_1) | Swing 简介 | 236 | ★★【常规】 | 未见明确标记 |
| [10.2.2](#sec10_2_2) | Swing 的类层次结构 | 237 | ★★【常规】 | 未见明确标记 |
| [10.2.3](#sec10_2_3) | 常见 GUI 组件 | 238 | ★★【常规】 | 未见明确标记 |
| [10.2.4](#sec10_2_4) | 基于 AWT 的 GUI 程序 | 240 | ★★【常规】 | 未见明确标记 |
| [10.3](#sec10_3) | 界面布局 | 241 | ★★【常规】 | 未见明确标记 |
| [10.3.1](#sec10_3_1) | 无布局管理器布局 | 242 | ★★【常规】 | 未见明确标记 |
| [10.3.2](#sec10_3_2) | FlowLayout | 243 | ★★【常规】 | 未见明确标记 |
| [10.3.3](#sec10_3_3) | BorderLayout | 243 | ★★【常规】 | 未见明确标记 |
| [10.3.4](#sec10_3_4) | GridLayout | 244 | ★★【常规】 | 未见明确标记 |
| [10.3.5](#sec10_3_5) | 利用可视化工具进行布局 | 245 | ★★【常规】 | 未见明确标记 |
| [10.3.6](#sec10_3_6) | 实用案例：布局复杂界面 | 248 | ★★【常规】 | 未见明确标记 |
| [10.4](#sec10_4) | 响应用户事件 | 250 | ★★【常规】 | 未见明确标记 |
| [10.4.1](#sec10_4_1) | 事件处理的基本过程 | 250 | ★★【常规】 | 未见明确标记 |
| [10.4.2](#sec10_4_2) | 常用事件与事件监听器类 | 252 | ★★【常规】 | 未见明确标记 |
| [10.4.3](#sec10_4_3) | 键盘与鼠标事件 | 254 | ★★【常规】 | 未见明确标记 |
| [10.4.4](#sec10_4_4) | 实用案例：用鼠标绘图 | 256 | ★★【常规】 | 未见明确标记 |
| [10.5](#sec10_5) | 高级组件 JTree 和 JTable | 258 | ★★【常规】 | 未见明确标记 |
| [10.5.1](#sec10_5_1) | JTree 组件 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [10.5.2](#sec10_5_2) | JTable 组件 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [10.5.3](#sec10_5_3) | 实用案例：动态表格 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| [10.6](#sec10_6) | GUI 程序设计实训任务 | 照片裁切 | ★★【常规】 | 未见明确标记 |

**待确认事项：** 4.4.7、5.5.5、5.8.4、8.5.3、8.6 的笔画边界；第 6 章 P158 旁注尾部不可见。上述内容不擅自删除，复习排序按集合重点强化。第 7–8 章与第 10 章末部分页码被照片裁切。
