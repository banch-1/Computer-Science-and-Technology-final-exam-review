# Java 程序设计 · 期末上机复习手册

《Java 程序设计（第 3 版）》第 4–10 章　 /　 Java 8　 /　 语法精讲版

<a id="toc"></a>
## 阅读与练习

第一次读代码，先跟着[字符分类统计](#start)写完一个小程序。已会输入和循环，可以直接选章节。

**怎么看每一节**　“写法”里的中文是占位提示，写程序时换成具体内容。“读这句”摘自下面的示例，按编号读完解释再看完整程序。先猜输出，运行后读节末解释，最后只改一个条件，检查结果是否如你所想。重点题与完整实操紧跟在对应小节后。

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

**写法**　`class 类名 { 数据类型 字段名; 返回类型 方法名(参数) { 操作 } }`

**读这句**　`void save(int n) { if (n > 0) balance += n; }`

**第1步**　void 表示做完就结束，不交回数值。save 是自己起的方法名，int n 让调用方给一个整数。

**第2步**　执行 a.save(8) 时，n 暂时等于 8。先算 n > 0，成立才执行 balance += n，它在这里等价于 balance = balance + n。

**用在哪里**　拿到“账户存款”题，先找状态（余额），再找允许的动作（存款）。把状态写成 private 字段，外部通过方法改变它，校验规则就只写一次。

**示例**　S4_1.java

```java
public class S4_1 {
    static class Account {
        private int balance;
        void save(int n) { if (n > 0) balance += n; }
        int get() { return balance; }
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

**写法**　`类名 变量名 = new 类名();`

**读这句**　`Card a = new Card(), b = new Card();`

**第1步**　左侧 Card 规定 a 能指向哪类对象。右侧 new 创建一张卡，Card() 调用它的无参构造器。等号把这张卡的引用存进 a。逗号后省略相同的类型，再给 b 新建另一张卡。

**第2步**　a.points 中的点号读作“这张卡的”。a 和 b 是变量名，改名时所有使用处一起改。

**用在哪里**　class 定义一类对象的共同结构。每执行一次 new 都会创建一个新实例，变量名是访问这个实例的入口。

**示例**　S4_2.java

```java
public class S4_2 {
    public static void main(String[] args) {
        class Card { int points; }
        Card a = new Card(), b = new Card();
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

**写法**　`class 类名 { 字段声明; 方法定义 }`

**读这句**　`int area() { return side * side; }`

**第1步**　这行放在 Box 的大括号内。area 前的 int 说明调用结束会得到整数。空括号表示不需要传入数据。

**第2步**　方法体从左花括号开始，return 计算并交回结果。类定义和方法定义的右花括号后不用加分号，方法调用语句要加。

**用在哪里**　类体放字段、构造器和方法。把运行语句放进方法体。一个源文件最多一个 public 顶层类，文件名与它同名，辅助类可以放在类体内。

**示例**　S4_3.java

```java
public class S4_3 {
    static class Box {
        int side = 3;
        int area() { return side * side; }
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

**写法**　`访问修饰符 类型 字段名 = 初始值;`

**读这句**　`int id; boolean ok; String name;`

**第1步**　这里连写了三条声明，每个分号结束一条。int 存整数，boolean 只能取 true 或 false，String 存字符串引用。

**第2步**　字段放在类里、方法外。初始化部分可以省去。没写访问修饰符时采用包访问权限。

**用在哪里**　字段写成“修饰符 类型 名称 = 初值”。未显式初始化的实例字段会有默认值，整数为 0、布尔为 false、引用为 null。局部变量读之前必须明确赋值。

**示例**　S4_3_1.java

```java
public class S4_3_1 {
    public static void main(String[] args) {
        class Record { int id; boolean ok; String name; }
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

**写法**　`返回类型 方法名(参数类型 形参名) { 方法体 }`

**读这句**　`void add(int step) { n += step; }`

**第1步**　定义时写 int step 表示“等别人给我一个整数”。调用 c.add(3) 时只写值，不能再写 int。

**第2步**　要交回结果就把 void 换成结果类型并写 return 表达式;。调用 int x = c.twice(); 后，x 保存返回值，不会自动打印。

**用在哪里**　方法头依次给出返回类型、方法名和形参。void 方法执行动作，有返回值的方法用 return 交回结果。调用时把实参的值交给形参。

**示例**　S4_3_2.java

```java
public class S4_3_2 {
    public static void main(String[] args) {
        class Counter {
            int n;
            void add(int step) { n += step; }
            int twice() { return n * 2; }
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

**写法**　`同名方法(类型甲 参数)　与　同名方法(类型甲 参数, 类型乙 参数)`

**读这句**　`return sum(a,b) + c;`

**第1步**　逗号分开各个实参。sum(a,b) 只有两个实参，编译器会选接收两个整数的方法。拿到返回值后再加 c。

**第2步**　定义时每个参数都要有类型，例如 int a, int b。调用时写 sum(1,2)。形参改名不会产生不同签名。

**用在哪里**　同一类里，方法名相同、参数个数或类型序列不同就能重载。编译器按实参的静态类型选择版本。只改返回类型或形参名字会造成重复定义。

**示例**　S4_3_3.java

```java
public class S4_3_3 {
    static int sum(int a, int b) { return a + b; }
    static int sum(int a, int b, int c) { return sum(a,b) + c; }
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

**写法**　`引用类型 变量 = null;　if (变量 == null) 变量 = new 类型();`

**读这句**　`if (text == null) text = new StringBuilder();`

**第1步**　声明变量只是留出一个位置。null 表示现在没有对象。== 检查是否相等，单个 = 才是赋值。

**第2步**　if 后的圆括号里必须产生真假值。没有大括号时只控制紧跟的一条语句，初学时建议显式加上大括号。

**用在哪里**　声明引用、构造实例、调用方法是三个动作。变量可以暂时为 null，这时还没有可操作的对象。

**示例**　S4_4.java

```java
public class S4_4 {
    public static void main(String[] args) {
        StringBuilder text = null;
        if (text == null) text = new StringBuilder();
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

**写法**　`类型 引用名 = new 类型(构造参数);`

**读这句**　`Pen b = a, c = new Pen();`

**第1步**　这条声明等价于 Pen b = a; 和 Pen c = new Pen();。第一句复制引用，第二句重新构造。

**第2步**　比较时先给每个 new 产生的对象编号。a 与 b 都记 1，c 记 2，引用之间的 == 比这两个编号是否相同。

**用在哪里**　类型名后写变量名。new 后面的类名与实参决定调用哪个构造器。用 == 比较两个引用，可以判断它们是否指向同一对象。

**示例**　S4_4_1.java

```java
public class S4_4_1 {
    public static void main(String[] args) {
        class Pen {}
        Pen a = new Pen();
        Pen b = a, c = new Pen();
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

**写法**　`类名(类型 参数名) { this.字段名 = 参数名; }`

**读这句**　`Bag(int n) { this.n = n; }`

**第1步**　构造器名字和类名完全相同，前面不写 void。运行 new Bag(7) 时，括号中的 n 接到 7。

**第2步**　this 指当前正在构造的包。左边 this.n 是要保存的字段，右边 n 是临时收到的参数。this(2) 带括号，表示调用本类另一构造器。

**用在哪里**　构造器与类同名且不写返回类型。this.n 指当前对象的字段，n 指同名形参。Java 8 中 this(...) 必须写在构造器首行，委托给另一个构造器。

**示例**　S4_4_2.java

```java
public class S4_4_2 {
    public static void main(String[] args) {
        class Bag {
            int n;
            Bag() { this(2); }
            Bag(int n) { this.n = n; }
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

**写法**　`对象.方法(实参);　或　类型 变量 = 对象.方法(实参);`

**读这句**　`static void edit(StringBuilder b)`

**第1步**　static 让 main 可以直接调用 edit(s)。括号里的 StringBuilder 是要接收的类型，b 是方法内部使用的名字。

**第2步**　调用时先让 b 和 s 指向同一个对象。b.append 改对象内部，b = new ... 改变量指向。这是两种不同的操作。

**用在哪里**　用“对象.方法(实参)”发送操作请求。Java 按值传参，传引用时复制的是引用值。通过副本修改对象可见，给副本重新赋值不改变调用方变量。

**示例**　S4_4_3.java

```java
public class S4_4_3 {
    static void edit(StringBuilder b) {
        b.append("B");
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

**写法**　`static 类型 共享字段;　static 返回类型 方法名() { 方法体 }`

**读这句**　`int id = ++total;`

**第1步**　total 在类中只存一份，id 每张票各有一份。前置 ++ 先把 total 加 1，再把新值赋给这一张票的 id。

**第2步**　读取共享计数写 Ticket.count()。访问某张票的编号写 a.id。静态方法没有当前票，不能直接读取 id。

**用在哪里**　static 字段由同一类的对象共享，实例字段各自保存。静态方法通过类名调用，没有 this，读取实例字段要先取得对象。

**示例**　S4_4_4.java

```java
public class S4_4_4 {
    static class Ticket {
        static int total;
        int id = ++total;
        static int count() { return total; }
    }
    public static void main(String[] args) {
        Ticket a = new Ticket(), b = new Ticket();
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

**写法**　`boolean 方法名() { return 条件表达式; }`

**读这句**　`boolean pass() { return n >= 60; }`

**第1步**　boolean 指结果为真或假。>= 是一个运算符，含义是“大于或等于”。不必再写 if 把比较结果转一次。

**第2步**　new Score(n).pass() 可拆成 Score s = new Score(n); 和 boolean ok = s.pass();。先创建对象，再问它是否及格。

**用在哪里**　案例练习按“构造时录入，方法里判定，调用处输出”组织。把及格线写在一个方法里，才能同时检验多个对象的边界。

**示例**　S4_4_7.java

```java
public class S4_4_7 {
    public static void main(String[] args) {
        class Score {
            int n;
            Score(int n) { this.n = n; }
            boolean pass() { return n >= 60; }
        }
        for (int n : new int[]{59, 60}) System.out.println(new Score(n).pass());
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . StudentDemo.java`；运行：`java StudentDemo`。

```java
import java.util.Scanner;
class Student {
    private final String name;
    private int score;
    private static int count;
    Student(String name, int score) {
        if (score < 0 || score > 100) throw new IllegalArgumentException();
        this.name = name; this.score = score; count++;
    }
    boolean isPass() { return score >= 60; }
    String summary() { return name+" "+score+" "+(isPass()?"PASS":"FAIL"); }
    static int getCount() { return count; }
}
public class StudentDemo {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        if (!in.hasNext()) { System.out.println("INVALID"); return; }
        String name = in.next();
        if (!in.hasNextInt()) { System.out.println("INVALID"); return; }
        int score = in.nextInt();
        if (score < 0 || score > 100) { System.out.println("INVALID"); return; }
        Student s = new Student(name, score);
        System.out.println(s.summary());
        System.out.println("count="+Student.getCount());
    }
}
```

**关键代码为什么这样写：** private 防止外部直接破坏分数，this.score 指向字段；静态 count 在所有实例之间共享，验证通过后才自增。

**常见错误及修正：** 把构造器写成 void Student 会变成普通方法；用 Student.count 访问 private 字段会报错，通过 getCount()；忘记 new 会导致引用未初始化。

<a id="sec4_5"></a>
## 4.5 包

**写法**　`包名.类名 变量名 = new 包名.类名(实参);`

**读这句**　`java.util.Date d = new java.util.Date(0L);`

**第1步**　java.util 是包，Date 是类。完整名称可以放在类型出现的位置。0L 的 L 表示 long 型整数。

**第2步**　d.getTime() 中的点号则表示通过对象调用方法。先算出毫秒数，再交给另一个构造器。

**用在哪里**　包把同名类分开。完整类名由“包名.类名”组成。写全名就能同时使用两个同名类型，常见例子是两种 Date。

**示例**　S4_5.java

```java
public class S4_5 {
    public static void main(String[] args) {
        java.util.Date d = new java.util.Date(0L);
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

**写法**　`package 包名;`

**读这句**　`package school;`

**第1步**　写在源文件最前面，前面可有注释，后面依次放 import 和类定义。school 是自取的包名，通常小写。

**第2步**　文件名仍写 S4_5_1.java。编译参数 -d . 中的点表示从当前目录开始建包目录，启动时要写包名加类名。

**用在哪里**　package 写在所有 import 和类声明之前，目录通常与包名各段对应。在源文件所在目录执行 javac -d . S4_5_1.java，再用 java school.S4_5_1 启动。

**示例**　S4_5_1.java

```java
package school;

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

**写法**　`import 包名.类名;`

**读这句**　`import java.util.ArrayList;`

**第1步**　import 和末尾分号照写，后面换成所需类的完整名。它写在类外，不能塞进 main。

**第2步**　ArrayList<String> 表示这个列表保存字符串，等号右侧的 <> 让编译器从左侧推断元素类型。names.get(0) 取第一项。

**用在哪里**　import 写在包声明后、类定义前，作用是允许写简单类名。java.lang 自动导入。星号导入只覆盖当前包，不包含子包。

**示例**　S4_5_2.java

```java
import java.util.ArrayList;

public class S4_5_2 {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . school\PackageExample.java`；运行：`java school.PackageExample`。

```java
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

**写法**　`访问修饰符 final 类型 变量名 = 初值;`

**读这句**　`private final StringBuilder s = new StringBuilder();`

**第1步**　private 管谁能访问，final 管这个变量能否重新赋值，StringBuilder 说明类型，s 是变量名。修饰符放在类型之前。

**第2步**　s.append("OK") 会改变对象内容，但没有给 s 重新赋值。public String read() 允许外部通过方法读取字符串。

**用在哪里**　private 将访问限制在本顶层类及其嵌套范围内，省略访问修饰符时同包可见，protected 还允许外包子类按继承规则访问，public 对外开放。final 变量只能赋值一次，final 方法不能重写，final 类不能被继承。

**示例**　S4_6.java

```java
public class S4_6 {
    static final class Note {
        private final StringBuilder s = new StringBuilder();
        public void add(String v) { s.append(v); }
        public String read() { return s.toString(); }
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

**写法**　`构造器接收固定数据，实例方法接收每次变化的数据`

**读这句**　`int cost(int qty) { return price * qty; }`

**第1步**　price 在构造器里保存，以后多次调用都能读到。qty 在 cost 被调用时才收到，每次调用可以不同。

**第2步**　把 pen.cost(3) 读成“请笔这个对象按数量 3 计算价格”。先代入 price，再代入 qty，最后把乘积交还给调用者。

**用在哪里**　练习写一个商品类，构造器接收单价，成员方法接收数量。用整数分为单位，先算总价再决定如何显示。

**示例**　S4_7.java

```java
public class S4_7 {
    public static void main(String[] args) {
        class Item {
            private int price;
            Item(int price) { this.price = price; }
            int cost(int qty) { return price * qty; }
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
从空文件写 Rectangle 类，private 宽高（正整数且不超过 10000），构造器、area()、perimeter()。输入宽高，输出面积和周长，非法输出 INVALID。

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

**写法**　`class 子类名 extends 父类名 { 新增的成员 }`

**读这句**　`class Student extends Person {}`

**第1步**　extends 左边写你要新建的类型，右边写已有类型。读作“Student 是一种 Person”。两端都写类名，不加 new 或圆括号。

**第2步**　空花括号表示暂时没有新增成员。调用 s.hello() 时先在 Student 中找，再去 Person 找可继承的同名方法。

**用在哪里**　当学生也是一种人，可以用 extends 让子类复用父类的行为。若学生只是拥有一张卡，把卡写成字段更合适。

**示例**　S5_1.java

```java
public class S5_1 {
    public static void main(String[] args) {
        class Person { String hello() { return "Hi"; } }
        class Student extends Person {}
        Student s = new Student();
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

**写法**　`class 子类 extends 父类 { 返回类型 新方法() { ... } }`

**读这句**　`class B extends A { int plus() { return base() + 1; } }`

**第1步**　B 继承 A，plus 是 B 新增的方法。base() 省略了 this.，会在当前对象上调用继承来的方法。

**第2步**　再声明 C extends B 后，C 的实例也能访问这两个方法。extends 后只能写一个直接父类。

**用在哪里**　一个类只能直接继承一个父类，可以继续形成多级继承。子类可增加新方法，继承来的可见方法仍可直接调用。

**示例**　S5_2.java

```java
public class S5_2 {
    public static void main(String[] args) {
        class A { int base() { return 2; } }
        class B extends A { int plus() { return base() + 1; } }
        class C extends B {}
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

**写法**　`子类名(类型 参数) { super(传给父类的值); }`

**读这句**　`Student(String n) { super(n); }`

**第1步**　构造子类也要初始化其中的父类部分。super(n) 选择父类能接收字符串的构造器，必须放在 Java 8 子类构造器的第一句。

**第2步**　new Student("Li") 先把 Li 给子类的 n，再由 super 传给 Person 的参数，最后保存进父类字段。

**用在哪里**　用 super(实参) 选择父类构造器。Java 8 中它必须是构造器首句。若没写 this(...) 或 super(...)，编译器会尝试插入 super()。

**示例**　S5_2_1.java

```java
public class S5_2_1 {
    public static void main(String[] args) {
        class Person {
            private String name;
            Person(String n) { name = n; }
            String name() { return name; }
        }
        class Student extends Person {
            Student(String n) { super(n); }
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

**写法**　`@Override public 返回类型 原方法名(相同参数列表) { 新方法体 }`

**读这句**　`return super.tag() + "B";`

**第1步**　@Override 放在方法声明前，请编译器检查签名。重写时方法名和参数类型要对上，访问范围不能缩小。

**第2步**　super 后面跟点号表示在父类版本上调用方法。tag() 先得到字符串 A，+ 再把 B 接到尾部。

**用在哪里**　重写要保持方法名与参数列表一致，返回类型相同或协变，访问权限不能收窄，受检异常不能放宽。@Override 让编译器检查签名。

**示例**　S5_2_2.java

```java
public class S5_2_2 {
    public static void main(String[] args) {
        class Base { public String tag() { return "A"; } }
        class Sub extends Base {
            @Override public String tag() { return super.tag() + "B"; }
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

**写法**　`父类名 变量 = new 子类名();　子类名 新变量 = (子类名) 变量;`

**读这句**　`Cat c = (Cat) p;`

**第1步**　左侧 Cat c 声明新引用。右侧括号里的 Cat 说明按猫的类型看待 p 指向的对象。p 自己的声明类型没变。

**第2步**　要先判断 p instanceof Cat。成立后，c 才能安全调用只有猫才有的 meow 方法。

**用在哪里**　子类引用可自动向上转型。反过来要先用 instanceof 确认真实类型，再用 (子类名) 取回子类独有操作。强转不会把对象变成另一种类型。

**示例**　S5_2_3.java

```java
public class S5_2_3 {
    public static void main(String[] args) {
        class Pet {}
        class Cat extends Pet { String meow() { return "M"; } }
        Pet p = new Cat();
        if (p instanceof Cat) {
            Cat c = (Cat) p;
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

**写法**　`return super.父类方法名() + 子类字段;`

**读这句**　`return super.pay() + bonus;`

**第1步**　return 后面可以放一整个算式。先调用父类的 pay 得到底薪，再取当前销售员的 bonus，最后把两个整数相加。

**第2步**　Sales(int b) 是构造器，只存奖金。pay() 是普通方法，每次调用时才计算工资。

**用在哪里**　工资题可把底薪放在父类，子类只写奖金规则。构造器负责传初始值，覆盖方法负责决定计算方式。

**示例**　S5_2_4.java

```java
public class S5_2_4 {
    public static void main(String[] args) {
        class Staff { int pay() { return 3000; } }
        class Sales extends Staff {
            int bonus;
            Sales(int b) { bonus = b; }
            @Override int pay() { return super.pay() + bonus; }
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

**写法**　`父类名 引用名 = new 子类名();　引用名.方法名();`

**读这句**　`Animal a = new Dog();`

**第1步**　左侧 Animal 决定编译时允许写哪些调用，右侧 Dog 决定执行重写方法时用谁的实现。

**第2步**　a.sound() 先检查 Animal 有无 sound，再走 Dog 的方法体。变量名 a 可以改，方法名必须与声明一致。

**用在哪里**　父类变量可以保存子类实例。编译时看声明类型是否提供该方法，运行时按实际对象选择重写的实例方法。

**示例**　S5_3.java

```java
public class S5_3 {
    public static void main(String[] args) {
        class Animal { String sound() { return "?"; } }
        class Dog extends Animal {
            @Override String sound() { return "woof"; }
        }
        Animal a = new Dog();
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

**写法**　`引用.字段名　与　引用.方法名()`

**读这句**　`A ref = new B();`

**第1步**　看到点号后有无括号，是区分读字段与调用方法的第一步。ref.x 没有括号，按声明的 A 找字段。

**第2步**　ref.get() 带括号，要运行方法。B 重写了 get，因此读到 B 中的 x。

**用在哪里**　字段按引用的声明类型选择，重写的实例方法按对象类型选择。静态方法用类名调用，避免把隐藏当作动态绑定。

**示例**　S5_3_1.java

```java
public class S5_3_1 {
    public static void main(String[] args) {
        class A { int x = 1; int get() { return x; } }
        class B extends A {
            int x = 2;
            @Override int get() { return x; }
        }
        A ref = new B();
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

**写法**　`for (元素类型 临时变量 : 数组名) { 使用临时变量 }`

**读这句**　`for (Ride t : trips) total += t.fare();`

**第1步**　冒号右边是整组数据，左边 t 每轮只代表其中一个对象。读作“对 trips 里的每趟车 t”。

**第2步**　每轮先得到当前车费 t.fare()，再把它加到 total。循环结束后 total 仍可用，t 的作用范围已经结束。

**用在哪里**　批量处理不同对象时，把它们装入父类数组，在循环里调用共同方法。新增类型只需实现相应规则。

**示例**　S5_3_2.java

```java
public class S5_3_2 {
    public static void main(String[] args) {
        class Ride { int fare() { return 2; } }
        class Express extends Ride { int fare() { return 5; } }
        Ride[] trips = {new Ride(), new Express(), new Ride()};
        int total = 0;
        for (Ride t : trips) total += t.fare();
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

**写法**　`abstract class 类名 { abstract 返回类型 方法名(); }`

**读这句**　`abstract class Shape { abstract int area(); }`

**第1步**　第一个 abstract 修饰类，表示不能直接 new Shape()。第二个修饰方法，只约定调用后应得到 int。

**第2步**　area() 后是分号，因为这里暂时没有算法。实现时去掉 abstract，用大括号包住 return 和计算。

**用在哪里**　abstract class 可以有字段、构造器和普通方法，也能留下抽象方法。抽象方法没有方法体，声明末尾写分号。抽象类不能直接实例化。

**示例**　S5_4.java

```java
public class S5_4 {
    public static void main(String[] args) {
        abstract class Shape { abstract int area(); }
        class Square extends Shape {
            @Override int area() { return 4; }
        }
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

**写法**　`class 具体类 extends 抽象类 { @Override 返回类型 方法名(参数) { ... } }`

**读这句**　`Book() { super(20); }`

**第1步**　Book() 负责把单价 20 交给父类。父类虽然不能直接 new，构造器仍能在创建 Book 时运行。

**第2步**　bill(int n) 才是要实现的抽象方法。名称、参数类型必须对应；n 是数量，可在实现中换名。

**用在哪里**　抽象父类构造器能统一初始化公共字段。具体子类先用 super 传值，再实现所有继承来的抽象方法。

**示例**　S5_4_1.java

```java
public class S5_4_1 {
    public static void main(String[] args) {
        abstract class Product {
            int price;
            Product(int p) { price = p; }
            abstract int bill(int n);
        }
        class Book extends Product {
            Book() { super(20); }
            @Override int bill(int n) { return price * n; }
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

**写法**　`返回类型 普通方法(参数) { return 表达式中调用抽象方法; }`

**读这句**　`String label(int n) { return "pay=" + cost(n); }`

**第1步**　label 写明要返回 String，n 接收原价。cost(n) 是父类预留的计算位置，有具体对象后就能运行。

**第2步**　new Half().label(80) 先进入 label，再调用 Half.cost(80)，得到 40 后拼成文本。

**用在哪里**　把固定流程放进普通方法，把变化的那一步留给抽象方法。下例始终打印同一格式的标签，由子类决定打折金额。

**示例**　S5_4_2.java

```java
public class S5_4_2 {
    public static void main(String[] args) {
        abstract class Sale {
            abstract int cost(int n);
            String label(int n) { return "pay=" + cost(n); }
        }
        class Half extends Sale { int cost(int n) { return n / 2; } }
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

**写法**　`interface 接口名 { 返回类型 方法名(参数); }`

**读这句**　`static int twice(Pay x) { return x.amount() * 2; }`

**第1步**　先看 Pay 的约定。int amount(); 的意思是不要参数、交回一个整数。接口也可以像 String 那样用作变量或参数的类型。

**第2步**　Pay x 表示接收实现 Pay 的对象。调用 twice(new Job()) 后，x 指向 Job，x.amount() 执行 Job 写的算法。

**用在哪里**　interface 描述一项能力。把形参写成接口类型，调用方就能传入不同实现。类先写 extends 再写 implements，多个接口用逗号隔开。

**示例**　S5_5.java

```java
public class S5_5 {
    interface Pay { int amount(); }
    static int twice(Pay x) { return x.amount() * 2; }
    public static void main(String[] args) {
        class Job implements Pay {
            public int amount() { return 30; }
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

**写法**　`interface 子接口 extends 父接口 { 返回类型 方法名(参数); }`

**读这句**　`boolean ok(int score);`

**第1步**　boolean 是结果类型，ok 是约定的方法名，int score 要求传一个整数。分号结束这一项约定。

**第2步**　接口里的 int PASS = 60; 自动带 public static final。子接口 extends 之后，要同时满足它自己的约定和父接口的约定。

**用在哪里**　接口中的常量隐含 public static final，须给初值。没有方法体的普通实例方法隐含 public abstract。子接口通过 extends 扩展父接口。

**示例**　S5_5_1.java

```java
public class S5_5_1 {
    interface Rule {
        int PASS = 60;
        boolean ok(int score);
    }
    interface NamedRule extends Rule { String name(); }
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

**写法**　`class 类名 implements 接口一, 接口二 { public 返回类型 方法名() { ... } }`

**读这句**　`static class Meter implements Read, Reset`

**第1步**　implements 读成“兑现这些接口的要求”。逗号分隔接口，类只写一次 implements。这里的 static 表示 Meter 嵌套在示例类中，可独立创建。

**第2步**　Read 要求 int get()，Reset 要求 void clear()。实现时都写 public。把对象交给 Read 变量后，只能通过它使用读取能力。

**用在哪里**　非抽象实现类须给出所有未实现的抽象方法，记得写 public。接口变量只暴露该接口可见的操作。

**示例**　S5_5_2.java

```java
public class S5_5_2 {
    interface Read { int get(); }
    interface Reset { void clear(); }
    static class Meter implements Read, Reset {
        int n = 9;
        public int get() { return n; }
        public void clear() { n = 0; }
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . InterfaceMini.java`；运行：`java InterfaceMini`。

```java
public class InterfaceMini {
    interface Named { String name(); }
    interface Printable { void print(); }
    static class Card implements Named, Printable {
        public String name(){return "Ada";}
        public void print(){System.out.println(name());}
    }
    public static void main(String[] args){
        Card c=new Card(); Named n=c; Printable p=c;
        System.out.println(n.name());p.print();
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

**写法**　`default 返回类型 方法名() { ... }　static 返回类型 方法名() { ... }`

**读这句**　`return A.super.v() + B.super.v();`

**第1步**　default 写在接口方法返回类型前，表示给实现类一份可沿用的方法体。static 表示用接口名调用，例子写 A.twice(5)。

**第2步**　两个直接父接口都有 v。A.super.v() 指定 A 的默认版本，B.super.v() 指定 B 的版本，这里把两个结果相加。

**用在哪里**　default 方法有方法体，由实例调用并允许重写。static 方法通过接口名调用。两个无继承关系的接口提供同签名默认方法时，实现类须明确解决冲突。

**示例**　S5_5_3.java

```java
public class S5_5_3 {
    interface A {
        default int v() { return 2; }
        static int twice(int x) { return x * 2; }
    }
    interface B { default int v() { return 3; } }
    static class C implements A, B {
        public int v() { return A.super.v() + B.super.v(); }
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

**写法**　`class 学生类 implements Comparable<学生类> { public int compareTo(学生类 other) { ... } }`

**读这句**　`public int compare(Stu a, Stu b)`

**第1步**　Comparable<Stu> 写在 Stu 自己的声明上。compareTo 只有一个显式参数，左边是 this，右边是传来的学生。自然排序写 Arrays.sort(a)。

**第2步**　另写 class Rank implements Comparator<Stu> 后，比较器本身不是学生，所以 compare 必须明确接收 a 和 b 两名学生。调用 Arrays.sort(a, new Rank()) 指定规则。

**第3步**　返回负数代表第一个排前面。a 为 90 分、b 为 70 分时，降序用 Integer.compare(b.score, a.score)，即比较 70 和 90，返回负数，90 在前。

**用在哪里**　题目指定自然顺序时，让类实现 Comparable<T>，写 compareTo(T other)。若要求临时排序，创建 Comparator<T>，写 compare(T a,T b)。返回负数意味着左边排前面，零表示本轮并列，正数排后面。

**示例**　S5_5_4.java

```java
import java.util.Arrays;
import java.util.Comparator;

public class S5_5_4 {
    static class Stu implements Comparable<Stu> {
        int id, score;
        Stu(int i, int s) { id = i; score = s; }
        public int compareTo(Stu b) { return Integer.compare(id, b.id); }
    }
    static class Rank implements Comparator<Stu> {
        public int compare(Stu a, Stu b) {
            int r = Integer.compare(b.score, a.score);
            if (r != 0) return r;
            return Integer.compare(a.id, b.id);
        }
    }
    public static void main(String[] args) {
        Stu[] a = {new Stu(2,90), new Stu(1,70), new Stu(3,90)};
        Arrays.sort(a);
        System.out.println(a[0].id);
        Arrays.sort(a, new Rank());
        for (Stu s : a) System.out.println(s.id);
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
        final String id; final int score;
        Student(String id,int score){this.id=id;this.score=score;}
        public int compareTo(Student s){return id.compareTo(s.id);}
        public String toString(){return id+":"+score;}
    }
    public static void main(String[] args){
        List<Student> list=new ArrayList<>();
        list.add(new Student("03",90));
        list.add(new Student("01",90));
        list.add(new Student("02",70));
        Collections.sort(list); // 自然顺序
        System.out.println(list);
        list.sort((a,b)->{
            int c=Integer.compare(b.score,a.score);
            return c!=0?c:a.id.compareTo(b.id);
        });
        System.out.println(list);
    }
}
```

<a id="sec5_5_5"></a>
### 5.5.5 实用案例 · 姓名排序 【标记存疑，保留】

**写法**　`Arrays.sort(数组名, new Comparator<元素类型>() { public int compare(类型 x, 类型 y) { ... } });`

**读这句**　`return r != 0 ? r : x.compareTo(y);`

**第1步**　sort 的第一个实参是数组，第二个实参是当场创建的比较器。末尾的 } 结束匿名类，) 结束 sort 调用，分号结束语句。

**第2步**　条件 ? 值甲 : 值乙 表示条件成立取甲，否则取乙。这里先比较长度，只有等长才执行字符串字典序比较。

**用在哪里**　比较器也可写成匿名对象。按姓名长度升序，等长再按字典序升序。先保存主比较结果，只有主条件为零才比较第二项。

**示例**　S5_5_5.java

```java
import java.util.Arrays;
import java.util.Comparator;

public class S5_5_5 {
    public static void main(String[] args) {
        String[] a = {"Bo", "Li", "An", "Z"};
        Arrays.sort(a, new Comparator<String>() {
            public int compare(String x, String y) {
                int r = Integer.compare(x.length(), y.length());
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . PayDemo.java`；运行：`java PayDemo`。

```java
import java.util.Scanner;
interface Payable { int pay(); }
abstract class Worker implements Payable {
    protected final int amount;
    Worker(int amount){this.amount=amount;}
}
class Fixed extends Worker {
    Fixed(int n){super(n);}
    @Override public int pay(){return amount;}
}
class Hourly extends Worker {
    Hourly(int n){super(n);}
    @Override public int pay(){return amount*20;}
}
public class PayDemo {
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        if(!in.hasNext()){System.out.println("INVALID");return;}
        String t=in.next();
        if(!in.hasNextInt()){System.out.println("INVALID");return;}
        int n=in.nextInt();
        if(n<0||n>10000){System.out.println("INVALID");return;}
        Payable p;
        if(t.equals("F")) p=new Fixed(n);
        else if(t.equals("H")) p=new Hourly(n);
        else {System.out.println("INVALID");return;}
        System.out.println(p.pay());
    }
}
```

**关键代码为什么这样写：** Worker 实现接口但保持抽象，子类必须给出实现；@Override 检查方法签名；Payable p 的运行时对象决定 pay 的实现。

**常见错误及修正：** 实现方法缺少 public 会降低访问权限；误写 pay(int n) 会变成重载；直接 new Worker 不合法。

<a id="sec5_6"></a>
## 5.6 内部类

**写法**　`外部类.成员类 变量 = 外部对象.new 成员类();`

**读这句**　`School.Card card = s.new Card();`

**第1步**　先区分 School 和 s。School 是类型名，s 是已经创建的某所学校。左边写完整类型 School.Card，右边写这张卡属于谁。

**第2步**　若声明前有 static，创建方式改为 new School.Rule()。这里先写 new 再写类型名，不再需要学校对象。

**用在哪里**　读内部类先看声明放在哪儿。写在另一类的类体里是成员类，写在方法块内是局部类，紧跟 new 表达式并当场给出类体是匿名类。再看是否有 static，它决定是否需要绑定外部对象。

**示例**　S5_6.java

```java
public class S5_6 {
    static class School {
        String name = "East";
        class Card { String text() { return name; } }
        static class Rule { int limit() { return 3; } }
    }
    public static void main(String[] args) {
        School s = new School();
        School.Card card = s.new Card();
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

**写法**　`外部类.this.外部字段　与　this.当前字段`

**读这句**　`return Room.this.id + "-" + this.id;`

**第1步**　先写 Room r = new Room(301);，再写 Room.Seat seat = r.new Seat();。第二步把这个座位与 r 绑定。

**第2步**　执行 seat.code() 时，当前 this 是座位，所以 this.id 得 2。Room.this 指绑定的房间 r，所以 Room.this.id 得 301。

**第3步**　中间 "-" 有双引号，表示一段文字。301 加上这段文字先得到 "301-"，再接上 2 得到 "301-2"。

**用在哪里**　非静态成员内部类和外部对象绑定。声明变量写 Outer.Inner，创建对象写 outer.new Inner()。内部类可直接读外部私有成员。发生同名遮蔽时，用 Outer.this 找到外部实例。

**示例**　S5_6_1.java

```java
public class S5_6_1 {
    static class Room {
        private int id;
        Room(int n) { id = n; }
        class Seat {
            int id = 2;
            String code() { return Room.this.id + "-" + this.id; }
        }
    }
    public static void main(String[] args) {
        Room r = new Room(301);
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

**写法**　`返回类型 方法名(参数) { class 局部类名 { ... }　局部类名 变量 = new 局部类名(); }`

**读这句**　`return new Judge().check();`

**第1步**　先看花括号。Judge 定义在 result 的方法体里，只有该块后面的代码能使用这个名字。

**第2步**　把一行拆成 Judge j = new Judge(); 和 return j.check();。check 可以读取外层的 score 与 line，因为它们赋值后没有被修改。

**用在哪里**　把只在某个方法里用的小类声明在该方法内，在声明之后创建对象。局部类能读取所在方法的形参和局部变量，前提是这些变量为 final 或赋值后没有再次改变。

**示例**　S5_6_2.java

```java
public class S5_6_2 {
    static String result(int score) {
        int line = 60;
        class Judge {
            String check() { return score >= line ? "PASS" : "FAIL"; }
        }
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

**写法**　`static class 嵌套类名 { ... }　外部类.嵌套类 变量 = new 外部类.嵌套类();`

**读这句**　`Exam.Checker c = new Exam.Checker();`

**第1步**　static 写在 Checker 的 class 前，表示创建它时不用先指定哪张试卷。Exam.Checker 是类型全名。

**第2步**　pass(Exam e) 则要求调用时交一张试卷。c.pass(new Exam()) 中先创建试卷，再让 e 指向它。e.score 是该卷分数，line 为全类共用。

**用在哪里**　静态嵌套类用 static class 声明，创建时写 new Outer.Nested()。它可以直接读外部类的静态字段。若需要某个对象的实例字段，要显式传入那个对象。

**示例**　S5_6_3.java

```java
public class S5_6_3 {
    static class Exam {
        static int line = 60;
        int score = 75;
        static class Checker {
            boolean pass(Exam e) { return e.score >= line; }
        }
    }
    public static void main(String[] args) {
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

**写法**　`接口名 变量 = new 接口名() { public 返回类型 方法名(形参) { 方法体 } };`

**读这句**　`Action a = new Action() {`

**第1步**　从外到内分两层。外层是给变量 a 赋值，末尾必须有分号。内层的大括号定义一个没起名字的实现类，里面写接口要求的 run。

**第2步**　new Action() 后接类体才有实现。先完成定义并创建对象，后来执行 a.run(98) 时才把 98 交给 n。

**用在哪里**　只用一次的实现可以写成 new 接口名() { 方法实现 }。花括号中是一个新类的类体，末尾分号结束赋值。匿名类没有名字，不能显式声明构造器，this 指向匿名对象。

**示例**　S5_6_4.java

```java
public class S5_6_4 {
    interface Action { int run(int n); }
    public static void main(String[] args) {
        int bonus = 5;
        Action a = new Action() {
            @Override public int run(int n) {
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

**写法**　`外部类.内部类 变量 = 对象.new 内部类();　数组排序后逐个判断`

**读这句**　`Group.Judge judge = g.new Judge();`

**第1步**　定义 Judge 时没给它传入 75。g.new 使它可以通过绑定的 g 访问 line。

**第2步**　Arrays.sort 接收数组和匿名比较器。compare(Integer x, Integer y) 中参数是包装类型，因为数组元素是 Integer。

**第3步**　for (int n : a) 每次取一个分数，if (judge.ok(n)) 只让合格者进入打印语句。

**用在哪里**　把“班级自己的及格线”和“本次排序规则”分开。成员内部类读取所在班级的及格线，匿名比较器负责把高分放前面。

**示例**　S5_6_5.java

```java
import java.util.Arrays;
import java.util.Comparator;

public class S5_6_5 {
    static class Group {
        int line = 75;
        class Judge { boolean ok(int n) { return n >= line; } }
    }
    public static void main(String[] args) {
        Group g = new Group();
        Group.Judge judge = g.new Judge();
        Integer[] a = {74, 90, 75};
        Arrays.sort(a, new Comparator<Integer>() {
            public int compare(Integer x, Integer y) {
                return Integer.compare(y, x);
            }
        });
        for (int n : a) if (judge.ok(n)) System.out.println(n);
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

**写法**　`函数式接口类型 变量名 = (参数一, 参数二) -> 表达式;`

**读这句**　`Calc plus = (x, y) -> x + y;`

**第1步**　先找到接口唯一要实现的方法 int apply(int x, int y)。它要求两个整数作输入，一个整数作结果。

**第2步**　等号左边 Calc 是接口类型，plus 是自取的变量名。右边 (x, y) 对应两个输入，箭头 -> 后面是收到输入后要做的运算。

**第3步**　定义这一行不会计算。运行 plus.apply(7, 3) 时 x 得 7，y 得 3，x + y 得 10，整个调用就可以当成整数 10 使用。

**用在哪里**　Lambda 为一个函数式接口提供实现。先读等号左侧接口的唯一抽象方法，再写“参数 -> 表达式或代码块”。左边决定输入类型和返回类型，箭头右边在方法被调用时执行。

**示例**　S5_7.java

```java
public class S5_7 {
    interface Calc { int apply(int x, int y); }
    public static void main(String[] args) {
        Calc plus = (x, y) -> x + y;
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

**写法**　`Runnable 变量 = () -> 执行动作;　变量.run();`

**读这句**　`Runnable b = () -> System.out.println("B");`

**第1步**　从 public void run() 的签名看，空括号说明没有输入，void 说明不需要交回结果。把空括号移到箭头左边，把打印动作移到右边。

**第2步**　变量 b 保存这个动作，调用 b.run() 才打印。没有参数时仍保留 ()，它与方法名后的空括号对应。

**用在哪里**　从匿名类改写时，保留抽象方法的参数和方法体，去掉类名、方法名和能推断的类型。Lambda 不引入新的 this，匿名类的 this 指匿名对象。

**示例**　S5_7_1.java

```java
public class S5_7_1 {
    public static void main(String[] args) {
        Runnable a = new Runnable() {
            public void run() { System.out.println("A"); }
        };
        Runnable b = () -> System.out.println("B");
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

**写法**　`零参 () -> 值　单参 x -> 值　双参 (x, y) -> { return 值; }`

**读这句**　`IntUnaryOperator twice = x -> x * 2;`

**第1步**　IntUnaryOperator 表示输入一个 int，返回一个 int。只有一个且未显式写类型的参数时，括号可省。twice.applyAsInt(3) 让 x 等于 3。

**第2步**　表达式体直接给答案。换成代码块后，写 x -> { return x * 2; }。return 后的分号属于块内，右花括号后的分号属于赋值。

**用在哪里**　零参数写 ()，单个推断类型的参数可省括号，多个参数必须加括号。若显式写类型就全部写全。表达式体自动给出值，带大括号的有返回值方法要在各正常分支写 return。

**示例**　S5_7_2.java

```java
import java.util.function.IntBinaryOperator;
import java.util.function.IntSupplier;
import java.util.function.IntUnaryOperator;

public class S5_7_2 {
    public static void main(String[] args) {
        IntSupplier zero = () -> 0;
        IntUnaryOperator twice = x -> x * 2;
        IntBinaryOperator max = (int a, int b) -> {
            if (a > b) return a;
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

**写法**　`@FunctionalInterface　interface 接口名 { 返回类型 方法名(参数); }`

**读这句**　`Pass p = n -> n >= line;`

**第1步**　先找没方法体的 boolean test(int score)。label 有 default 和方法体，不用再为它写 Lambda。

**第2步**　n 对应 test 的参数，>= 产生 boolean，恰好与返回类型一致。p.label(59) 进入默认方法，其内部再调用 test(59)。

**用在哪里**　函数式接口只有一个需要实现的抽象方法。default 和 static 方法不计入。@FunctionalInterface 可省略，写上后编译器会检查。Lambda 捕获的局部变量同样必须保持有效 final。

**示例**　S5_7_3.java

```java
public class S5_7_3 {
    @FunctionalInterface
    interface Pass {
        boolean test(int score);
        default String label(int n) { return test(n) ? "Y" : "N"; }
    }
    public static void main(String[] args) {
        int line = 60;
        Pass p = n -> n >= line;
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

**写法**　`Supplier<T> 无输入得 T　Function<T,R> 输入 T 得 R　Predicate<T> 输入 T 得真假　Consumer<T> 只执行动作`

**读这句**　`Function<String, Integer> parse = s -> Integer.parseInt(s.trim());`

**第1步**　尖括号中第一个 String 是输入类型，第二个 Integer 是返回类型。parse 是变量名，s 是这一次收到的字符串。

**第2步**　source.get() 先给出带空格的文本。parse.apply(...) 用 trim 去空格，parseInt 把字符 8、2 变成整数 82。

**第3步**　pass.test(82) 得 true，show.accept(82) 才打印。get、apply、test、accept 是四个接口规定的方法，不能随意换用。

**用在哪里**　java.util.function 的四个接口按输入输出选择。Supplier<T> 无参取值，Function<T,R> 把 T 转成 R，Predicate<T> 判断真假，Consumer<T> 接收值执行动作。尖括号放引用类型。

**示例**　S5_7_4.java

```java
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.Supplier;

public class S5_7_4 {
    public static void main(String[] args) {
        Supplier<String> source = () -> " 82 ";
        Function<String, Integer> parse = s -> Integer.parseInt(s.trim());
        Predicate<Integer> pass = n -> n >= 60;
        Consumer<Integer> show = n -> System.out.println("PASS " + n);
        int score = parse.apply(source.get());
        if (pass.test(score)) show.accept(score);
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

**写法**　`类名::静态方法　对象::实例方法　类名::实例方法　类名::new`

**读这句**　`Function<String, Integer> length = String::length;`

**第1步**　先还原成 s -> s.length()。左侧类型说将收到一个 String，Java 就让这个输入对象充当调用 length() 的对象。

**第2步**　Integer::parseInt 还原成 s -> Integer.parseInt(s)，这里输入放到括号里。System.out::println 已经有对象，等输入交给 println。

**第3步**　StringBuilder::new 还原成 () -> new StringBuilder()。双冒号之后只写名字，不加调用括号。

**用在哪里**　方法引用用双冒号把现有方法交给目标接口，右边不加调用括号。静态方法接收全部实参，已绑定对象的方法已有接收者，类名引用实例方法时第一个实参充当接收者，构造器引用写 类名::new。

**示例**　S5_7_5.java

```java
import java.util.function.Consumer;
import java.util.function.Function;
import java.util.function.Supplier;

public class S5_7_5 {
    public static void main(String[] args) {
        Function<String, Integer> parse = Integer::parseInt;
        Consumer<Integer> print = System.out::println;
        Function<String, Integer> length = String::length;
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

**写法**　`列表.removeIf(判定条件);　列表.sort(比较规则);　列表.forEach(逐项动作);`

**读这句**　`a.sort((x, y) -> Integer.compare(y, x));`

**第1步**　外层括号是 sort 接收参数的位置。里面 (x,y) 是比较器的两个输入，由排序过程挑出，不需要你手动传下标。

**第2步**　看每个调用需要的结果。removeIf 要真假，真就删除。sort 要整数，用正负决定顺序。forEach 只做动作，不收返回值。

**用在哪里**　同一组数据里先用 Predicate 删除无效成绩，再用 Comparator 按降序排序，最后用方法引用逐个输出。removeIf 在条件为真时删除元素。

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
        a.removeIf(invalid);
        a.sort((x, y) -> Integer.compare(y, x));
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

**写法**　`List<枚举名> 变量 = new ArrayList<>();`

**读这句**　`tasks.set(0, State.DONE);`

**第1步**　List<State> 声明每个位置只能放 State。第一个参数 0 是位置，第二个参数 State.DONE 是写入该位置的新值。

**第2步**　State.DONE 用点号访问枚举常量，不加双引号。先 add 创建第一项，才能用 set 替换它。

**用在哪里**　让类型表达数据的限制。用枚举限定状态，用泛型集合指定可装的元素，再用编译器检查错误赋值。

**示例**　S5_8.java

```java
import java.util.ArrayList;
import java.util.List;

public class S5_8 {
    enum State { WAIT, DONE }
    public static void main(String[] args) {
        List<State> tasks = new ArrayList<>();
        tasks.add(State.WAIT);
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

**写法**　`class 类名<T> { T 字段; T 方法名() { return 字段; } }`

**读这句**　`static <T> T first(List<T> a)`

**第1步**　类名后的 <T> 给类型取一个临时名字。Box<Integer> 就是一次把盒子里的 T 换成 Integer，Box<String> 又是另一次选择。

**第2步**　方法声明中第一个 <T> 声明本方法使用类型参数，后面的 T 是返回类型，List<T> 表示接收同类型元素组成的列表。

**用在哪里**　类名后写 <T> 声明类型参数，创建对象时填实际类型。泛型方法把 <T> 写在返回类型前。基本类型要换成包装类型，如 int 对应 Integer。

**示例**　S5_8_1.java

```java
import java.util.Arrays;
import java.util.List;

public class S5_8_1 {
    static class Box<T> {
        private T value;
        Box(T v) { value = v; }
        T get() { return value; }
    }
    static <T> T first(List<T> a) { return a.get(0); }
    public static void main(String[] args) {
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

**写法**　`List<? extends 上界类型> 参数名`

**读这句**　`static double sum(List<? extends Number> a)`

**第1步**　问号表示具体元素类型暂时未知，extends Number 约定它至少可以作为 Number 读取。可以传 List<Integer>，也可以传 List<Double>。

**第2步**　for (Number x : a) 每次拿到一个数，x.doubleValue() 把它转成 double，才能用同一套浮点加法累计。

**用在哪里**　目录只显示“实用案例”，这里自编泛型成绩册。用 <? extends Number> 接受多种数值列表，按 Number 读取并转成 double，避免为整数和小数各写一遍。

**示例**　S5_8_4.java

```java
import java.util.Arrays;
import java.util.List;

public class S5_8_4 {
    static double sum(List<? extends Number> a) {
        double total = 0;
        for (Number x : a) total += x.doubleValue();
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

**写法**　`enum 枚举名 { 常量一(值), 常量二(值); 字段与构造器 }`

**读这句**　`PASS(60), GOOD(80);`

**第1步**　用逗号分隔两个枚举常量。括号里 60 和 80 会分别交给 Grade(int n)，再存入各自的 line。

**第2步**　Grade.valueOf("GOOD") 把常量名转成枚举值。switch(g) 已知类型，case 后只写 GOOD，break 退出分支结构。

**用在哪里**　enum 把合法取值列在一起。常量带参数时要定义字段和构造器。values() 可遍历，valueOf 按常量名精确匹配，switch 的 case 只写常量名。

**示例**　S5_8_5.java

```java
public class S5_8_5 {
    enum Grade {
        PASS(60), GOOD(80);
        final int line;
        Grade(int n) { line = n; }
    }
    public static void main(String[] args) {
        Grade g = Grade.valueOf("GOOD");
        switch (g) {
            case GOOD: System.out.println(g.line); break;
            default: System.out.println(60);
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

**写法**　`@注解名　被修饰的类或方法声明`

**读这句**　`@Override public String toString() { return "Card"; }`

**第1步**　@Override 紧贴它检查的方法，本身不用加分号。public 是访问权限，String 是结果类型，toString 是继承来的方法名。

**第2步**　空括号表示不需要实参。打印对象时会调用这个方法，所以你看到的是自定义文字。

**用在哪里**　注解写在它修饰的声明前。@Override 检查重写，@Deprecated 标记旧接口，@SuppressWarnings 只在确认原因后局部抑制指定警告。

**示例**　S5_8_6.java

```java
public class S5_8_6 {
    static class Card {
        @Deprecated String oldName() { return "old"; }
        @Override public String toString() { return "Card"; }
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
    enum Level { PASS, FAIL }
    static class Box<T> {
        private T value;
        Box(T v){value=v;}
        T get(){return value;}
    }
    private int base=10;
    class Inner { int value(){return base;} }
    static class Nested { int value(){return 20;} }
    public static void main(String[] args){
        AdvancedMini outer=new AdvancedMini();
        Box<String> box=new Box<>("Java");
        Predicate<Integer> pass=x->x>=60;
        Function<String,Integer> length=String::length;
        Runnable action=new Runnable(){
            @Override public void run(){System.out.println("anonymous");}
        };
        Level level=pass.test(80)?Level.PASS:Level.FAIL;
        System.out.println(box.get()+" "+length.apply(box.get()));
        System.out.println(outer.new Inner().value()+" "+new Nested().value());
        action.run();
        System.out.println(level);
    }
}
```

<a id="sec5_9"></a>
## 5.9 继承与高级特性实训任务

**写法**　`Function<输入类型, 输出类型> 规则名 = 参数 -> 条件 ? 值甲 : 值乙;`

**读这句**　`Function<Integer, Level> grade = n -> n >= 60 ? Level.PASS : Level.FAIL;`

**第1步**　先看类型，输入是 Integer，输出要是 Level。箭头右边先做 n >= 60 的判断，真时选问号后面的枚举值，假时选冒号后面的枚举值。

**第2步**　grade.apply(59) 返回 Level.FAIL，打印时才把它拼到分数后。

**用在哪里**　综合练习给成绩排序并贴标签。先用比较器确定顺序，再把“分数转等级”的规则放入函数式接口，便于单独更换。

**示例**　S5_9.java

```java
import java.util.Arrays;
import java.util.Comparator;
import java.util.function.Function;

public class S5_9 {
    enum Level { PASS, FAIL }
    public static void main(String[] args) {
        Integer[] a = {59, 80, 60};
        Arrays.sort(a, Comparator.reverseOrder());
        Function<Integer, Level> grade = n -> n >= 60 ? Level.PASS : Level.FAIL;
        for (int n : a) System.out.println(n + " " + grade.apply(n));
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
增加 B 类工资，n*30，维持 F、H 与校验规则。独立文件中定义接口及三个实现类。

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

**写法**　`结果类型 名字 = 对象.方法名(实参);`

**读这句**　`int n = s.length();`

**第1步**　从等号右边读。点号左边的 s 是字符串，length 后的空括号表示调用时不用给参数。结果 4 交给整数 n。

**第2步**　Math.max(n, 3) 用类名直接调用，逗号分开要比较的两个数。

**用在哪里**　查标准库时先看方法属于哪个类，再看它是否带 static，最后核对参数和返回类型。静态方法用类名调用，实例方法要先有对象。

**示例**　S6_1.java

```java
public class S6_1 {
    public static void main(String[] args) {
        String s = "java";
        int n = s.length();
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

**写法**　`字符串 = 字符串.concat(要接的文字);`

**读这句**　`s.concat("B");`

**第1步**　concat 把两个字符串连起来并返回新串。这里没有变量接住 "AB"，原变量 s 依然指向 "A"。

**第2步**　b.append("B") 会修改 b 里的内容，所以即使没有等号也能看到变化。

**用在哪里**　文本内容固定时用 String，反复修改时可用 StringBuffer。前者的修改操作返回字符串，后者能在同一缓冲区里改内容。

**示例**　S6_2.java

```java
public class S6_2 {
    public static void main(String[] args) {
        String s = "A";
        s.concat("B");
        StringBuffer b = new StringBuffer("A");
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

**写法**　`String 结果 = 原串.substring(起点, 终点);`

**读这句**　`String name = s.substring(0, k);`

**第1步**　trim() 去掉两端空格后得到 "Li:90"。indexOf(':') 找冒号的位置 k，L 在 0，i 在 1，冒号在 2。找不到会给 -1，所以先判断 k >= 0。

**第2步**　substring(0, 2) 从第 0 位取到第 2 位之前。只传 k + 1 就从 3 取到末尾。charAt(0) 取一个字符，equals("Li") 比较文字内容。

**用在哪里**　先 trim 去掉两端普通空白，再用 indexOf 找分隔符，最后 substring 截取左闭右开的区间。equals 比内容，== 比引用。charAt 下标从 0 到 length()-1。

**示例**　S6_2_1.java

```java
public class S6_2_1 {
    public static void main(String[] args) {
        String s = " Li:90 ".trim();
        int k = s.indexOf(':');
        if (k >= 0) {
            String name = s.substring(0, k);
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

**写法**　`缓冲区.insert(位置, 内容).append(尾部内容);`

**读这句**　`b.insert(1, "b").append("!");`

**第1步**　insert 在下标 1 原来的 c 前插入 b，返回同一个缓冲区，所以可以继续点 append，得到 abc!。

**第2步**　delete(3, 4) 删下标 3。replace(0, 1, "A") 改第一个字符。reverse 翻转，toString 把结果转成字符串。

**用在哪里**　StringBuffer 的 append 在末尾追加，insert 在指定下标前插入，delete 和 replace 都按左闭右开处理，reverse 原地反转，最后用 toString 取字符串。

**示例**　S6_2_2.java

```java
public class S6_2_2 {
    public static void main(String[] args) {
        StringBuffer b = new StringBuffer("ac");
        b.insert(1, "b").append("!");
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . BufferMini.java`；运行：`java BufferMini`。

```java
import java.util.Scanner;
public class BufferMini {
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        StringBuffer b=new StringBuffer(in.hasNextLine()?in.nextLine():"");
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

**写法**　`String[] 结果 = 原串.split(分隔规则, 限制值);`

**读这句**　`String[] a = s.split("\\.", -1);`

**第1步**　方括号表示字符串数组。Java 先把两个反斜杠读成一个，正则里的 \. 才表示普通句点。-1 保留末尾空串。

**第2步**　matches 要求整串匹配，[A-Z] 是一位大写字母，\d{2} 是两位数字。replaceAll 用第二个参数替换每一段匹配内容，+ 表示至少一次。

**用在哪里**　matches 要求整串匹配。正则中 [0-9] 表示一位数字，{2,3} 表示重复 2 至 3 次。点号默认可匹配任意普通字符，字面点要转义，Java 字符串中反斜杠再写一遍。

**示例**　S6_2_3.java

```java
public class S6_2_3 {
    public static void main(String[] args) {
        String s = "A12.B03.";
        String[] a = s.split("\\.", -1);
        System.out.println(a.length);
        System.out.println(a[0].matches("[A-Z]\\d{2}"));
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

**写法**　`if (!条件) return false;`

**读这句**　`if (a.length != 4) return false;`

**第1步**　!= 读作“不等于”。return 立即结束整个 ok 方法。for (String s : a) 每轮从 a 取一个字符串叫 s。

**第2步**　! 把真假反过来。正则中竖线表示二选一，允许单个 0 或非零开头的至多三位数。通过格式检查才能安全转成整数并检查上限。

**用在哪里**　校验 IPv4 先按字面点号拆成四段。每段允许单个 0，或非零开头的 1 至 3 位数字。先通过格式检查再转整数，最后检查不超过 255。

**示例**　S6_2_4.java

```java
public class S6_2_4 {
    static boolean ok(String ip) {
        String[] a = ip.split("\\.", -1);
        if (a.length != 4) return false;
        for (String s : a) {
            if (!s.matches("0|[1-9][0-9]{0,2}")) return false;
            if (Integer.parseInt(s) > 255) return false;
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
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        String ip=in.hasNextLine()?in.nextLine().trim():"";
        String octet="(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])";
        boolean ok=ip.matches(octet+"(\\."+octet+"){3}");
        System.out.println(ok?"VALID":"INVALID");
        System.out.println(new StringBuffer(ip).reverse());
    }
}
```

<a id="sec6_3"></a>
## 6.3 数据类型包装器类

**写法**　`List<包装类> 名字 = new ArrayList<>();`

**读这句**　`List<Integer> scores = new ArrayList<>();`

**第1步**　尖括号限定列表里能装的对象类型。int 是基本类型，写在这里要用包装类 Integer。右边的空尖括号由编译器推断。

**第2步**　add(m) 把 int 包成 Integer，get(0) 取第一项，参与加法时自动转回 int。

**用在哪里**　集合的类型参数要用包装类。基本值存入包装变量叫装箱，从包装对象取回基本值叫拆箱。拆箱前尤其要防 null。

**示例**　S6_3.java

```java
import java.util.ArrayList;
import java.util.List;

public class S6_3 {
    public static void main(String[] args) {
        Integer n = 8;
        int m = n;
        List<Integer> scores = new ArrayList<>();
        scores.add(m);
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

**写法**　`包装类 变量 = 包装类.valueOf(文字);`

**读这句**　`Integer a = Integer.valueOf("200");`

**第1步**　valueOf 是类方法，括号里的 "200" 是文字，返回保存 200 的 Integer 对象。

**第2步**　a.equals(b) 比数值内容。Integer.compare(a, 199) 得到正数、零或负数，分别表示左边大、相等或小。

**用在哪里**　Integer.parseInt 返回 int，valueOf 返回 Integer。包装对象判断数值相等用 equals，排序用 Integer.compare，它只承诺负、零或正。

**示例**　S6_3_1.java

```java
public class S6_3_1 {
    public static void main(String[] args) {
        Integer a = Integer.valueOf("200");
        Integer b = Integer.valueOf("200");
        System.out.println(a.equals(b));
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

**写法**　`int 变量 = Integer.parseInt(字符串, 进制);`

**读这句**　`int n = Integer.parseInt(s.trim());`

**第1步**　内层 trim() 先得到 "007"，外层没写进制就按十进制读成 7。String.valueOf(n + 1) 先算出 8 再变成文字。

**第2步**　parseInt("101", 2) 的第二项指定二进制，结果是 4 + 0 + 1。

**用在哪里**　读入数字文本先去空格，再调用 parseInt 或 Double.parseDouble。数字变回字符串用 String.valueOf。需要保留前导零的学号应保留原始字符串。

**示例**　S6_3_2.java

```java
public class S6_3_2 {
    public static void main(String[] args) {
        String s = " 007 ";
        int n = Integer.parseInt(s.trim());
        String next = String.valueOf(n + 1);
        System.out.println(next + "0");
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

**写法**　`System.out.print(要输出的表达式);`

**读这句**　`System.out.print(two);`

**第1步**　System 是类，out 是它提供的标准输出对象，print 把括号里的值输出。

**第2步**　lineSeparator() 返回系统换行符。加号把 A、换行符、B 拼好以后再一次输出。

**用在哪里**　System 提供标准输入、输出和环境信息。out 是 PrintStream 对象，通过点号继续调用其方法。lineSeparator() 返回当前平台的换行符。

**示例**　S6_4.java

```java
public class S6_4 {
    public static void main(String[] args) {
        String two = "A" + System.lineSeparator() + "B";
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

**写法**　`long 用时 = 结束读数 - 开始读数;`

**读这句**　`long elapsed = System.nanoTime() - start;`

**第1步**　long 能保存比 int 范围更大的整数。先调用一次 nanoTime() 存为 start，循环完成后再读一次，相减得到纳秒差。

**第2步**　循环头的三段依次是初始化、每轮前的判断、每轮结束的更新。sum += i 把当前 i 累加进去。

**用在哪里**　测一段代码耗时，在前后分别读 System.nanoTime() 再求差，单位是纳秒。取当前时间戳可用 currentTimeMillis()。不要把两者混算。

**示例**　S6_4_1.java

```java
public class S6_4_1 {
    public static void main(String[] args) {
        long start = System.nanoTime();
        int sum = 0;
        for (int i = 1; i <= 100; i++) sum += i;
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

**写法**　`System.arraycopy(源, 源起点, 目标, 目标起点, 个数);`

**读这句**　`System.arraycopy(src, 1, dst, 2, 2);`

**第1步**　从 src[1] 读两个数 4、6。第一个放进 dst[2]，第二个进 dst[3]。

**第2步**　new int[4] 建了四个初值为 0 的位置，没写到的位置仍为 0。Arrays.toString 才把各元素排成可读文字。

**用在哪里**　System.arraycopy 的五个参数依次是源数组、源起点、目标数组、目标起点和元素个数。目标空间必须事先分配，两个区间都不能越界。

**示例**　S6_4_2.java

```java
import java.util.Arrays;

public class S6_4_2 {
    public static void main(String[] args) {
        int[] src = {2, 4, 6, 8};
        int[] dst = new int[4];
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

**写法**　`Random 名字 = new Random(种子);`

**读这句**　`Random r = new Random(1);`

**第1步**　new 后的 Random(1) 调用构造器，1 用于确定随机序列。把生成器存到 r，后面每次取数复用它。

**第2步**　r.nextInt(10) 给出 0 到 9 的整数。Math.abs(x - 8) 先做减法再取绝对值。

**用在哪里**　Math 适合直接调用静态计算方法。Random 保存随机序列的状态，要先构造对象。把生成与计算分成两步，更容易检查取值范围。

**示例**　S6_5.java

```java
import java.util.Random;

public class S6_5 {
    public static void main(String[] args) {
        Random r = new Random(1);
        int x = r.nextInt(10);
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

**写法**　`Math.方法名(数值或表达式)`

**读这句**　`Math.round(-1.5)`

**第1步**　floor 向更小的整数靠，ceil 向更大的整数靠，round 遇到正好一半取较大的整数，因此 -1.5 得到 -1。

**第2步**　pow(3, 2) 表示 3 的平方。嵌套时先算两次 pow，再相加，最后 sqrt 开平方。

**用在哪里**　abs 取绝对值，max 和 min 选极值，sqrt 求平方根，pow 求幂。floor 向下取整，ceil 向上取整，round 取最近整数，恰在中点时朝正无穷方向。

**示例**　S6_5_1.java

```java
public class S6_5_1 {
    public static void main(String[] args) {
        System.out.println(Math.floor(-1.5) + " " + Math.ceil(-1.5));
        System.out.println(Math.round(-1.5));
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

**写法**　`下界 + 生成器.nextInt(上界 - 下界 + 1)`

**读这句**　`int die = 1 + r.nextInt(6);`

**第1步**　nextInt 的参数是可以取的整数个数，必须大于 0。6 对应 0 到 5。

**第2步**　左侧再加 1，把两端一起移成 1 到 6。

**用在哪里**　nextInt(bound) 生成从 0 到 bound 之前的整数，bound 必须为正。小范围闭区间 [lo, hi] 可用 lo + nextInt(hi - lo + 1)。

**示例**　S6_5_2.java

```java
import java.util.Random;

public class S6_5_2 {
    public static void main(String[] args) {
        Random r = new Random(1);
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

**写法**　`字符数组[下标] = (char) (起始字符 + 偏移量);`

**读这句**　`a[i] = (char) ('a' + r.nextInt(26));`

**第1步**　单引号里的 'a' 参加加法后结果是 int。(char) 把整个和转回字符，内层括号不能丢。

**第2步**　a[i] 表示本轮要填的格子。new String(a) 把所有字符拼成串，Arrays.sort(a) 直接重排原数组。

**用在哪里**　用字符起点加随机偏移生成字母。char 和 int 相加结果是 int，放回字符数组要显式强转。Arrays.sort 原地按字符编码升序排列。

**示例**　S6_5_3.java

```java
import java.util.Arrays;
import java.util.Random;

public class S6_5_3 {
    public static void main(String[] args) {
        Random r = new Random(1);
        char[] a = new char[4];
        for (int i = 0; i < a.length; i++) {
            a[i] = (char) ('a' + r.nextInt(26));
        }
        System.out.println(new String(a));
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

**写法**　`LocalDate 日期名 = LocalDate.of(年, 月, 日);`

**读这句**　`LocalDate d = LocalDate.of(2024, 2, 28);`

**第1步**　of 用三个整数创建日期，月份从 1 起。plusDays(1) 从这个日期推后一天，结果是新日期。

**第2步**　直接打印返回值会看到 2 月 29 日。要以后继续使用新日期，需要把结果赋回变量。

**用在哪里**　日期和时间要区分“某一天”“某个本地时刻”和“时间线上的瞬间”。只算日期用 LocalDate，日期加时分秒用 LocalDateTime。加减操作返回新值。

**示例**　S6_6.java

```java
import java.time.LocalDate;

public class S6_6 {
    public static void main(String[] args) {
        LocalDate d = LocalDate.of(2024, 2, 28);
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

**写法**　`LocalDateTime.ofInstant(时间点, 时区或偏移量)`

**读这句**　`Date d = new Date(0L);`

**第1步**　0L 末尾的 L 表示 long。这里的 0 是相对 UTC 1970 年元旦零点的毫秒数。

**第2步**　d.toInstant() 保留时间点，ZoneOffset.ofHours(8) 指定东八区偏移。ofInstant 把两者合成当地日期和时间。

**用在哪里**　Date 可用毫秒时间戳创建，LocalDateTime 自身不带时区。从 Date 转到本地时间时要明确时区，先转为 Instant，再调用 ofInstant。

**示例**　S6_6_1.java

```java
import java.time.LocalDateTime;
import java.time.ZoneOffset;
import java.util.Date;

public class S6_6_1 {
    public static void main(String[] args) {
        Date d = new Date(0L);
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

**写法**　`LocalDateTime.parse(时间文字, 格式器)`

**读这句**　`LocalDateTime t = LocalDateTime.parse("2026/12/31 23:55", fmt);`

**第1步**　ofPattern 先说明文字的排列。uuuu 是年，MM 是月，dd 是日，HH 是 24 小时制的小时，mm 是分钟。

**第2步**　parse 把文字变成时间对象。plusMinutes(10) 返回新时间，format(fmt) 用同一规则转回文字。

**用在哪里**　DateTimeFormatter.ofPattern 定义格式。parse 把文本变成日期时间，format 再变回文本。MM 是月份，mm 是分钟，HH 是 24 小时制。

**示例**　S6_6_2.java

```java
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class S6_6_2 {
    public static void main(String[] args) {
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("uuuu/MM/dd HH:mm");
        LocalDateTime t = LocalDateTime.parse("2026/12/31 23:55", fmt);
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

**写法**　`Set<类型> 名字 = new LinkedHashSet<>(已有集合);`

**读这句**　`Set<String> distinct = new LinkedHashSet<>(names);`

**第1步**　List 按位置存，允许重复。把 names 传入 LinkedHashSet 的构造器，会按首次出现的顺序保留每种名字一份。

**第2步**　size() 是方法，拿到集合当前的元素数。原列表仍有重复项。

**用在哪里**　看题干决定容器。保留顺序和重复项用 List，判断是否出现用 Set，排队用 Queue，键到值的对应关系用 Map。Map 独立于 Collection。

**示例**　S6_7.java

```java
import java.util.Arrays;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public class S6_7 {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Li", "An", "Li");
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

**写法**　`Collection<类型> 名字 = new ArrayList<>();`

**读这句**　`Collection<Integer> a = new ArrayList<>();`

**第1步**　左边决定能调用哪些方法，右边创建真正存数据的列表。add 放入一项，contains 返回是否存在。

**第2步**　这里变量声明为 Collection，remove(3) 对应 remove(Object)，按值删除一个 3。

**用在哪里**　Collection<E> 规定 add、remove、contains、size 等共同方法。变量写接口类型可替换实现，能直接调用的方法由左侧类型决定。

**示例**　S6_7_1.java

```java
import java.util.ArrayList;
import java.util.Collection;

public class S6_7_1 {
    public static void main(String[] args) {
        Collection<Integer> a = new ArrayList<>();
        a.add(3);
        a.add(3);
        System.out.println(a.contains(3));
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

**写法**　`列表.remove(下标); 或 列表.remove(对象);`

**读这句**　`a.remove(Integer.valueOf(0));`

**第1步**　List 有两种同名方法。传 int 的 0 会删除第一项 7，列表变成 [0, 7]。

**第2步**　valueOf(0) 把参数变成 Integer，按值删掉 0。set(0, 9) 再把剩下的第一项改成 9。

**用在哪里**　ArrayList 适合按下标读写，LinkedList 也提供双端操作。get 读取，set 替换，add(i,e) 插入。List<Integer> 的 remove(int) 按位置删除，remove(Object) 按值删除。

**示例**　S6_7_2.java

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class S6_7_2 {
    public static void main(String[] args) {
        List<Integer> a = new ArrayList<>(Arrays.asList(7, 0, 7));
        a.remove(0);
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

**写法**　`boolean 是否新增 = 集合.add(元素);`

**读这句**　`s.add("B")`

**第1步**　add 除了尝试放元素，还会交回真假值。第一次放 B 得到 true，已经有 B 时再放就得到 false。

**第2步**　LinkedHashSet 按首次插入顺序遍历。new TreeSet<>(s) 把元素放到另一个按大小排序的集合。

**用在哪里**　HashSet 按 hashCode 和 equals 去重，不保证迭代顺序。LinkedHashSet 保留首次插入顺序，TreeSet 按比较规则有序。自定义对象若重写 equals，通常也要一致地重写 hashCode。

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
        System.out.println(s.add("B"));
        System.out.println(s);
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

**写法**　`Queue<类型> 名字 = new ArrayDeque<>();`

**读这句**　`q.offer("A");`

**第1步**　offer 加到队尾，peek 只看队首，poll 取出并移除队首。

**第2步**　表达式从左到右求值，先看到 A，再取走 A，接着取走 B。此时队列已空。

**用在哪里**　用 ArrayDeque 实现先进先出。offer 从尾部放入，peek 查看队首，poll 取出并移除队首。空队列调用后两者返回 null。优先队列按优先级取出。

**示例**　S6_7_4.java

```java
import java.util.ArrayDeque;
import java.util.Queue;

public class S6_7_4 {
    public static void main(String[] args) {
        Queue<String> q = new ArrayDeque<>();
        q.offer("A");
        q.offer("B");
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

**写法**　`while (迭代器.hasNext()) { 类型 x = 迭代器.next(); }`

**读这句**　`int x = it.next();`

**第1步**　iterator() 给出一个逐项读取的对象。while 每轮先问 hasNext() 还有没有下一项，next() 才真正取出并前进。

**第2步**　if (x < 60) 成立时 it.remove() 删除刚读到的项。一次 next 之后至多删一次。

**用在哪里**　先用 iterator() 获取迭代器，再循环判断 hasNext()，每轮用一次 next() 取值。遍历期间要删除当前元素时，用支持删除的迭代器自身的 remove()。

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
            int x = it.next();
            if (x < 60) it.remove();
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

**写法**　`表.put(键, 表.getOrDefault(键, 0) + 1);`

**读这句**　`m.put(s, m.getOrDefault(s, 0) + 1);`

**第1步**　Map 的两个类型依次是键和对应的值。第一次遇到 "a" 读出默认值 0，加一后 put 写入 1，第二次读出 1 再写入 2。

**第2步**　entrySet() 取出所有键值对。增强 for 的冒号左边声明本轮的一对 e，getKey 和 getValue 分别取两部分。

**用在哪里**　Map<K,V> 一个键对应一个值。put 写入并返回旧值，get 查值，containsKey 判断键是否存在，getOrDefault 在缺少该键时提供默认值。

**示例**　S6_7_6.java

```java
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.Map;

public class S6_7_6 {
    public static void main(String[] args) {
        Map<String, Integer> m = new LinkedHashMap<>();
        for (String s : Arrays.asList("a", "b", "a")) {
            m.put(s, m.getOrDefault(s, 0) + 1);
        }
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

**写法**　`值类型 旧值 = 表.put(键, 新值);`

**读这句**　`m.put("B", 80)`

**第1步**　同一键只能对应一个值。把 80 写到 B 名下时，原先的 90 会作为方法结果返回。

**第2步**　打印 put 的结果看到旧值，随后打印 m 看到新值。TreeMap 默认按键排序。

**用在哪里**　HashMap 适合一般查找，LinkedHashMap 默认按键首次插入顺序遍历，TreeMap 默认按键的自然顺序排列。按值排序要另外取出条目比较。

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
        System.out.println(m.put("B", 80));
        System.out.println(m);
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . WordCount.java`；运行：`java WordCount`。

```java
import java.util.*;
public class WordCount {
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        String line=in.hasNextLine()?in.nextLine().trim().toLowerCase(Locale.ROOT):"";
        if(line.isEmpty()){System.out.println("EMPTY");return;}
        Map<String,Integer> freq=new TreeMap<>();
        for(String word:line.split("\\s+"))
            freq.put(word,freq.getOrDefault(word,0)+1);
        for(Map.Entry<String,Integer> e:freq.entrySet())
            System.out.println(e.getKey()+"="+e.getValue());
    }
}
```

**关键代码为什么这样写：** 使用 Locale.ROOT 保证大小写规则稳定；TreeMap 自然排序；getOrDefault 避免第一次出现时 null 拆箱。

**常见错误及修正：** s.split(" ") 无法正确处理连续空白；== 会比较引用；HashMap 遍历顺序不确定；忘记接收 trim 返回值。

<a id="sec6_7_8"></a>
### 6.7.8 比较与排序 【重点】

**写法**　`Comparator.comparingInt(取数规则).reversed().thenComparing(次规则)`

**读这句**　`Comparator.comparingInt(String::length)`

**第1步**　String::length 是方法引用，可读成对每个字符串 s 调用 s.length()。comparingInt 按得到的整数比较，reversed 反转成长度降序。

**第2步**　thenComparing 只在等长时生效，这里按字符串自然顺序排。sort(c) 把规则用到原列表。

**用在哪里**　原始类型数组升序用 Arrays.sort。对象数组可传 Comparator，列表可用 list.sort。多条件比较先写主关键字，接着用 thenComparing 加次关键字。reversed 放在哪里决定反转哪部分。

**示例**　S6_7_8.java

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

public class S6_7_8 {
    public static void main(String[] args) {
        List<String> a = new ArrayList<>(Arrays.asList("Li", "Amy", "An"));
        Comparator<String> c = Comparator.comparingInt(String::length)
            .reversed().thenComparing(Comparator.naturalOrder());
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

**写法**　`列表.sort((甲, 乙) -> { 比较过程; return 比较结果; });`

**读这句**　`return r != 0 ? r : Integer.compare(a, b);`

**第1步**　a、b 是两个学号。先把 b 的分数放在 compare 的前面，使高分学号靠前。返回负数表示 a 排在 b 前。

**第2步**　问号前是条件。分数不同时直接用 r，相同时执行冒号后的学号比较，按升序排。

**用在哪里**　用学号做键支持按号查成绩。需要按成绩输出时，复制学号列表，按映射值降序，再按学号升序。比较过程中不要改变成绩表。

**示例**　S6_7_9.java

```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class S6_7_9 {
    public static void main(String[] args) {
        Map<Integer, Integer> scores = new HashMap<>();
        scores.put(3, 90); scores.put(1, 90); scores.put(2, 75);
        System.out.println(scores.getOrDefault(4, -1));
        List<Integer> ids = new ArrayList<>(scores.keySet());
        ids.sort((a, b) -> {
            int r = Integer.compare(scores.get(b), scores.get(a));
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

**写法**　`集合.stream().filter(元素 -> 保留条件).count()`

**读这句**　`long n = a.stream().filter(x -> x >= 60).count();`

**第1步**　stream() 让元素依次接受处理。箭头左边给当前元素起名 x，右边判断是否保留。

**第2步**　59 被跳过，60 和 80 留下。count() 统计留下的个数，返回类型是 long。

**用在哪里**　Stream 把数据来源、处理步骤和最终结果连在一起。先从集合取得流，按条件筛选，最后计数。普通筛选不会删除原列表中的元素。

**示例**　S6_8.java

```java
import java.util.Arrays;
import java.util.List;

public class S6_8 {
    public static void main(String[] args) {
        List<Integer> a = Arrays.asList(59, 60, 80);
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

**写法**　`Arrays.stream(整数数组).sum()`

**读这句**　`Arrays.stream(a).sum()`

**第1步**　Arrays.stream 把 int[] 展开成一个个 int，sum() 累加这些数。

**第2步**　Stream.of(a) 这里把整个 int[] 当成一个对象，所以 count 数到一个。

**用在哪里**　集合用 stream()，对象或数值数组用 Arrays.stream，零散对象可用 Stream.of。int[] 用 Arrays.stream 得到 IntStream，可以直接 sum。

**示例**　S6_8_1.java

```java
import java.util.Arrays;
import java.util.stream.Stream;

public class S6_8_1 {
    public static void main(String[] args) {
        int[] a = {1, 2, 3};
        System.out.println(Arrays.stream(a).sum());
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

**写法**　`流.map(转换).filter(判断).distinct().sorted().limit(个数)`

**读这句**　`s.map(String::trim).filter(x -> !x.isEmpty())`

**第1步**　map 把每项换成 trim 后的结果。isEmpty() 问是否为空，前面的 ! 取反，因此保留有文字的项。

**第2步**　distinct 去重，sorted 排序，limit(2) 最多取两项，collect(Collectors.toList()) 把它们装进列表。

**用在哪里**　filter 保留条件为真的元素，map 把元素转换为新值，distinct 去重，sorted 排序，limit 限制数量。中间操作通常延迟到终结时才执行。

**示例**　S6_8_2.java

```java
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

public class S6_8_2 {
    public static void main(String[] args) {
        Stream<String> s = Stream.of(" b ", "a", "b", "");
        List<String> out = s.map(String::trim).filter(x -> !x.isEmpty())
            .distinct().sorted().limit(2).collect(Collectors.toList());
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

**写法**　`流.reduce(起始值, 合并规则)`

**读这句**　`a.stream().reduce(0, Integer::sum)`

**第1步**　从 0 出发，Integer::sum 等价于 (总数, 当前项) -> 总数 + 当前项。依次得到 2、5、9。

**第2步**　max 可能没有结果，所以先返回一个能表示“空”的对象，orElse(-1) 指定为空时用 -1。

**用在哪里**　count、collect、reduce、forEach 都会消费流。一个流执行终结操作后不能再次使用。max 或 average 在空流上可能没有结果，用 orElse 约定缺省值。

**示例**　S6_8_3.java

```java
import java.util.Arrays;
import java.util.List;

public class S6_8_3 {
    public static void main(String[] args) {
        List<Integer> a = Arrays.asList(2, 3, 4);
        System.out.println(a.stream().reduce(0, Integer::sum));
        System.out.println(a.stream().filter(x -> x > 9).max(Integer::compare).orElse(-1));
    }
}
```

**输出**　`9 / -1`

求和从 0 开始。第二次通过 a.stream() 重新取流，筛选后没有元素，所以返回 -1。

**自己试**　空流从 0 开始累加得到多少？

**核对**　0，没有元素触发加法。

<a id="sec6_8_4"></a>
### 6.8.4 实用案例：使用 Stream 处理成绩

**写法**　`流.mapToInt(转整数的规则).summaryStatistics()`

**读这句**　`.filter(x -> x >= 0 && x <= 100)`

**第1步**　&& 表示左右都要成立，0 和 100 本身也合格。行首的点表示接上行继续调用，整条语句最后才写分号。

**第2步**　mapToInt 把 Integer 拆成 int，summaryStatistics 一次统计多项信息，先用 getCount 检查有没有有效分数，再取平均。

**用在哪里**　处理成绩时，先过滤非法值，再用 mapToInt 进入数值流。summaryStatistics 一次遍历得到人数、总分、极值和均值。空数据先判断人数。

**示例**　S6_8_4.java

```java
import java.util.IntSummaryStatistics;
import java.util.stream.Stream;

public class S6_8_4 {
    public static void main(String[] args) {
        IntSummaryStatistics st = Stream.of(60, 90, -1, 101)
            .filter(x -> x >= 0 && x <= 100)
            .mapToInt(Integer::intValue).summaryStatistics();
        if (st.getCount() == 0) System.out.println("EMPTY");
        else System.out.println(st.getCount() + " " + st.getAverage());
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
    public static void main(String[] args){
        int[] a={3,1,2},b=new int[3];
        System.arraycopy(a,0,b,0,a.length);
        Arrays.sort(b);
        System.out.println(Arrays.toString(b));
        System.out.println(Math.max(4,7)+" "+Integer.parseInt("42"));
        LocalDateTime t=LocalDateTime.of(2026,12,21,8,30);
        System.out.println(t.format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));
        Queue<String> q=new LinkedList<>();
        q.offer("A");q.offer("B");
        System.out.println(q.poll()+" "+q.peek());
        List<Integer> scores=Arrays.asList(90,50,80);
        System.out.println(scores.stream().filter(x->x>=60)
            .sorted().collect(Collectors.toList()));
        System.out.println(scores.stream().mapToInt(x->x).sum());
    }
}
```

<a id="sec6_9"></a>
## 6.9 标准类实训任务

**写法**　`表.merge(键, 首次值, 合并规则);`

**读这句**　`m.merge(w, 1, Integer::sum);`

**第1步**　先把整行去掉首尾空格、统一小写。split("\\s+") 按一段连续空白切词，循环每次让 w 指向一个词。

**第2步**　没见过 w 就记 1，见过则把旧值和 1 传给 sum，相加后写回。TreeMap 决定按单词顺序显示。

**用在哪里**　给定空白分隔的单词，统一大小写，统计不同词的频数并按键升序打印。先检查空串，避免把空文本计作一个词。

**示例**　S6_9.java

```java
import java.util.Locale;
import java.util.Map;
import java.util.TreeMap;

public class S6_9 {
    public static void main(String[] args) {
        String line = " Cat  dog CAT ".trim().toLowerCase(Locale.ROOT);
        Map<String, Integer> m = new TreeMap<>();
        if (!line.isEmpty()) {
            for (String w : line.split("\\s+")) m.merge(w, 1, Integer::sum);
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

**写法**　`for (类型 变量 : 数组) { if (条件) continue; 本轮操作; }`

**读这句**　`for (int n : new int[]{2, 0, 5}) {`

**第1步**　new int[]{...} 当场创建一个整数数组。冒号右边是整组数据，左边的 n 依次代表 2、0、5。

**第2步**　n == 0 问当前值是否为零。continue 跳过本轮剩余语句，直接去取下一个数，从而避开除以零。

**用在哪里**　整数除法遇到零会中断当前流程。可预先判断的条件优先用 if 处理，只有在一段操作可能失败且要统一恢复时才引入 try 和 catch。

**示例**　S7_1.java

```java
public class S7_1 {
    public static void main(String[] args) throws Exception {
        for (int n : new int[]{2, 0, 5}) {
            if (n == 0) {
                System.out.println("SKIP");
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

**写法**　`try { 可能出错的语句 } catch (异常类型 变量名) { 处理语句 }`

**读这句**　`throw new IllegalArgumentException("bad score");`

**第1步**　new 创建一个带提示文字的异常对象。throw 把它抛出，当前正常执行过程被打断。

**第2步**　catch 的括号声明能接住的类型，e 是接住后的名字。e.getMessage() 读出刚才传入的文字。

**用在哪里**　异常是对象。throw 抛出一个异常实例，catch 的形参接住匹配的实例。getMessage() 取创建时附带的说明。

**示例**　S7_2.java

```java
public class S7_2 {
    public static void main(String[] args) throws Exception {
        try {
            throw new IllegalArgumentException("bad score");
        } catch (IllegalArgumentException e) {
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

**写法**　`if (非法条件) throw new 异常类(说明);`

**读这句**　`if (x < 0) throw new IllegalArgumentException("NEG");`

**第1步**　调用 check(-1) 时，-1 传给形参 x。判断成立，执行 throw，就走不到下面的 return x。

**第2步**　外层打印要先等 check 算出值。异常使这次打印和同一 try 里后续的 OK 都被跳过，直接进入匹配的 catch。

**用在哪里**　方法可以在发现不合法参数时立即 throw。若本方法未捕获，异常会沿调用链向上传递，正常的返回语句不会执行。

**示例**　S7_2_1.java

```java
public class S7_2_1 {
    static int check(int x) {
        if (x < 0) throw new IllegalArgumentException("NEG");
        return x;
    }
    public static void main(String[] args) throws Exception {
        try {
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

**写法**　`for (类型 变量 : 数据) { try { 转换 } catch (异常类型 e) { 处理 } }`

**读这句**　`sum += Integer.parseInt(s);`

**第1步**　先执行右侧转换，成功后才把结果加到 sum。读到 "x" 时转换失败，本次加法没有发生。

**第2步**　try 写在循环内部，所以处理完异常仍能进入下一轮。sum 写在循环外，前一轮的 3 会保留。

**用在哪里**　批处理想让某条坏记录不影响后续记录，就把 try 放到循环里面，捕获范围只包住可能失败的转换。

**示例**　S7_2_2.java

```java
public class S7_2_2 {
    public static void main(String[] args) throws Exception {
        int sum = 0;
        for (String s : new String[]{"3", "x", "5"}) {
            try {
                sum += Integer.parseInt(s);
            } catch (NumberFormatException e) {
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

**写法**　`try { 操作 } catch (具体异常 e) { 处理 } finally { 收尾 }`

**读这句**　`Integer.parseInt("4.5");`

**第1步**　parseInt 只接收整数格式，遇到小数点抛出 NumberFormatException。多个 catch 从上到下找第一个匹配项。

**第2步**　finally 跟在最后一个 catch 以后。本例中无论转换成功还是被捕获，都会执行 END 那一行。

**用在哪里**　try 放可能失败的代码，catch 处理匹配的错误，finally 做收尾。多个 catch 从具体类型排到一般类型，一次异常只进入第一个匹配块。

**示例**　S7_3.java

```java
public class S7_3 {
    public static void main(String[] args) throws Exception {
        try {
            Integer.parseInt("4.5");
        } catch (NumberFormatException e) {
            System.out.println("NUMBER");
        } catch (RuntimeException e) {
            System.out.println("OTHER");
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

**写法**　`try { return 表达式; } finally { 收尾操作; }`

**读这句**　`return n;`

**第1步**　return 先计算要交回的整数 2。方法离开前执行 finally，n++ 把局部变量加到 3，并在里面打印 3。

**第2步**　收尾结束才把先前算好的 2 交给调用者，外层 println 再打印 2。

**用在哪里**　执行 return 时先计算返回值，再执行 finally，最后才把返回值交给调用者。避免在 finally 中 return，否则会覆盖原返回值，甚至掩盖异常。

**示例**　S7_3_1.java

```java
public class S7_3_1 {
    static int f() {
        int n = 2;
        try {
            return n;
        } finally {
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

**写法**　`引用变量 instanceof 类型名`

**读这句**　`a instanceof RuntimeException`

**第1步**　instanceof 是一个运算符，右边直接写类型名，不加引号或构造括号。结果是 true 或 false。

**第2步**　虽然左边声明为 Exception，实际创建的 NumberFormatException 属于 RuntimeException 的子类，IOException 则不属于。

**用在哪里**　Throwable 下常见两支是 Error 与 Exception。RuntimeException 及其子类属于非受检异常。IOException 等受检异常必须捕获或在方法签名中声明。

**示例**　S7_3_2.java

```java
import java.io.IOException;

public class S7_3_2 {
    public static void main(String[] args) throws Exception {
        Exception a = new NumberFormatException();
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

**写法**　`返回类型 方法名(参数) throws 异常类型 { 方法体 }`

**读这句**　`static String read(String s) throws IOException {`

**第1步**　read 接收一个 String，正常结束交回 String。throws 放在参数列表后，提醒调用者处理或继续声明 IOException。

**第2步**　try 后圆括号里声明要自动关闭的资源。读到 null 才用 throw new IOException("EMPTY") 实际抛出异常。

**用在哪里**　throws 写在方法形参列表后，声明可能向上传递的异常。throw 写在方法体内，抛出具体对象。可自动关闭的资源放在 try 的圆括号中，离开时按声明的逆序关闭。

**示例**　S7_3_3.java

```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.StringReader;

public class S7_3_3 {
    static String read(String s) throws IOException {
        try (BufferedReader r = new BufferedReader(new StringReader(s))) {
            String line = r.readLine();
            if (line == null) throw new IOException("EMPTY");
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

**写法**　`while ((行变量 = 读取器.readLine()) != null) { 处理本行 }`

**读这句**　`while ((line = r.readLine()) != null) {`

**第1步**　内层等号把一行文字存进 line，外层再把这次读到的值与 null 比较。只有读到末尾才退出。

**第2步**　max 起初用 null 表示还没拿到整数。两个竖线表示“或”，左边成立就不再算右边，所以首次不会把 null 当数字比较。

**用在哪里**　从文件逐行找最大值。外层管理文件资源，内层处理坏行，第一次遇到有效数字才初始化 max。全负数时初值 0 会造成错误。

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
        Files.write(p, Arrays.asList("-8","bad","-3"), StandardCharsets.UTF_8);
        Integer max = null;
        try (BufferedReader r = Files.newBufferedReader(p, StandardCharsets.UTF_8)) {
            String line;
            while ((line = r.readLine()) != null) {
                try {
                    int n = Integer.parseInt(line.trim());
                    if (max == null || n > max) max = n;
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

**写法**　`class 自定义异常 extends Exception { 类名(String msg) { super(msg); } }`

**读这句**　`ScoreException(String msg) { super(msg); }`

**第1步**　extends Exception 让新类成为受检异常。与类同名且没有返回类型的是构造器，msg 接收提示文字。

**第2步**　super(msg) 把文字交给父类构造器。check 在参数表后用 throws 声明异常，发生越界时再用 throw 抛出对象。

**用在哪里**　自定义受检异常继承 Exception，构造器调用 super(message)。校验方法声明 throws，调用方选择捕获或继续上抛。

**示例**　S7_4.java

```java
public class S7_4 {
    static class ScoreException extends Exception {
        ScoreException(String msg) { super(msg); }
    }
    static void check(int n) throws ScoreException {
        if (n < 0 || n > 100) throw new ScoreException("RANGE");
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . ScoreCheck.java`；运行：`java ScoreCheck`。

```java
import java.util.Scanner;
class ScoreException extends Exception {
    ScoreException(String message){super(message);}
}
public class ScoreCheck {
    static int check(int score) throws ScoreException {
        if(score<0||score>100)throw new ScoreException("RANGE");
        return score;
    }
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        try {
            int s=check(Integer.parseInt(in.hasNextLine()?in.nextLine().trim():""));
            System.out.println("OK "+s);
        } catch(NumberFormatException e){System.out.println("FORMAT");}
        catch(ScoreException e){System.out.println(e.getMessage());}
        finally{System.out.println("END");}
    }
}
```

**关键代码为什么这样写：** 格式与业务错误分离；catch ScoreException 不会误处理格式问题；finally 无论常规返回或捕获异常都执行。

**常见错误及修正：** 把 catch(Exception) 放在具体 catch 前将导致不可达；throw ScoreException 少了 new；漏写 throws 会编译失败。

<a id="sec7_5"></a>
## 7.5 异常处理实训任务

**写法**　`try { 转换; 范围判断; } catch (格式异常 e) { 处理 } catch (参数异常 e) { 处理 }`

**读这句**　`int x = Integer.parseInt(s);`

**第1步**　先把 s 转成整数，"X" 会直接进入第一个 catch。只有转换成功才会检查上下界。

**第2步**　范围条件里两个竖线表示满足任何一侧就算越界。101 能转成整数，但大于 100，于是进入第二个 catch。

**用在哪里**　逐项区分格式错误、范围错误和有效成绩。NumberFormatException 本身继承 IllegalArgumentException，因此要先处理更具体的数字格式错误。

**示例**　S7_5.java

```java
public class S7_5 {
    public static void main(String[] args) throws Exception {
        for (String s : new String[]{"90","X","101"}) {
            try {
                int x = Integer.parseInt(s);
                if (x < 0 || x > 100) throw new IllegalArgumentException();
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

**写法**　`int 结果 = 输入流.read();`

**读这句**　`in.read()`

**第1步**　InputStream 代表按字节读取的入口。new ByteArrayInputStream 把一组已有字节作为数据来源。

**第2步**　每调一次 read() 就取下一个字节，正常返回 0 到 255 的整数，读到末尾返回 -1。

**用在哪里**　从程序角度看，输入流把数据读进来，输出流把数据送出去。源和目的地可以是内存、文件或控制台。读一次，位置就往前移动。

**示例**　S8_1.java

```java
import java.io.ByteArrayInputStream;
import java.io.InputStream;

public class S8_1 {
    public static void main(String[] args) throws Exception {
        InputStream in = new ByteArrayInputStream(new byte[]{65, 66});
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

**写法**　`Reader 名字 = new InputStreamReader(字节流, 字符集);`

**读这句**　`Reader r = new InputStreamReader(in, StandardCharsets.UTF_8);`

**第1步**　getBytes 先按指定编码把文字变成字节。InputStreamReader 按相同编码把输入字节还原成字符。

**第2步**　r.read() 返回 int，已知读到了字符时用 (char) 显示它。data.length 数的是编码后的字节。

**用在哪里**　按方向看输入和输出，按单位看字节和字符，按作用看直接连接数据源的流和包装其他流的处理流。二进制复制保留字节，读文字要先按编码解码。

**示例**　S8_2.java

```java
import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;

public class S8_2 {
    public static void main(String[] args) throws Exception {
        byte[] data = "中".getBytes(StandardCharsets.UTF_8);
        InputStream in = new ByteArrayInputStream(data);
        Reader r = new InputStreamReader(in, StandardCharsets.UTF_8);
        System.out.println(data.length);
        System.out.println((char) r.read());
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

**写法**　`String 行变量 = 读取器.readLine();`

**读这句**　`String s = r.readLine();`

**第1步**　从内向外看，System.in 接收键盘字节，InputStreamReader 将它解码，BufferedReader 提供按行读取的方法。

**第2步**　readLine() 返回一行文字，去掉行末换行符。先判断 s != null，再使用本行文字。

**用在哪里**　System.in 是标准字节输入，System.out 是正常输出，System.err 常用于诊断。若按行处理，把标准输入包在字符转换流和缓冲读取器里。

**示例**　S8_3.java　键入 A 后回车

```java
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

public class S8_3 {
    public static void main(String[] args) throws Exception {
        BufferedReader r = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        String s = r.readLine();
        if (s != null) System.out.println("got=" + s);
    }
}
```

**输出**　`got=A`

运行时输入 A 再按回车。示例按 UTF-8 解码，实际终端编码应一致。同一个标准输入尽量只用一套读取器。

**自己试**　直接按回车会读到 null 吗？

**核对**　会读到空字符串 ""，仍然读到了一行。

<a id="sec8_3_1"></a>
### 8.3.1 标准输入 【重点】

**写法**　`int 变量 = System.in.read();`

**读这句**　`int b = System.in.read();`

**第1步**　System.in 是标准输入流，read() 只取一个字节。输入大写 A 时 b 为 65。

**第2步**　先确认 b != -1，再用 (char) b 让这个值以字符形式显示。多字节文字要交给字符读取器解码。

**用在哪里**　System.in.read() 读一个字节，结果用 int 接住，取值 0 至 255 或结束标志 -1。输入 ASCII 字符时可以先判断结束再转换为 char。

**示例**　S8_3_1.java　键入 A 后回车

```java
public class S8_3_1 {
    public static void main(String[] args) throws Exception {
        int b = System.in.read();
        if (b != -1) System.out.println(b + " " + (char) b);
    }
}
```

**输出**　`65 A`

键盘输入 A 后按回车。输入 7 得到的是字符编码 55，不是整数 7。读取多字节文字应先解码。

**自己试**　键入数字字符 1，会直接得到整数 1 吗？

**核对**　不会，常见编码下读到字节值 49，转成字符才显示 1。

<a id="sec8_3_2"></a>
### 8.3.2 Scanner 类封装标准输入流 【重点】

**写法**　`扫描器.nextInt(); 扫描器.nextLine();`

**读这句**　`String name = sc.nextLine();`

**第1步**　字符串中的 \n 表示一次换行。nextInt() 取出数字 2，读取位置停在它后面。

**第2步**　第一次 nextLine() 读完这一行剩余的空内容并越过换行。第二次才拿到整行 Li Ming，中间的空格也保留。

**用在哪里**　Scanner 的 next 和 nextInt 按分隔符取一个词或数，nextLine 取当前行剩余内容并越过换行。读完整数后若下一整行才是姓名，先消耗第一行余下部分。

**示例**　S8_3_2.java

```java
import java.util.Scanner;

public class S8_3_2 {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner("2\nLi Ming\n");
        int n = sc.nextInt();
        sc.nextLine();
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . ConsoleMini.java`；运行：`java ConsoleMini`。

```java
import java.util.Scanner;
public class ConsoleMini {
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        if(!in.hasNextInt()){System.out.println("INVALID");return;}
        int n=in.nextInt();if(in.hasNextLine())in.nextLine();
        String name=in.hasNextLine()?in.nextLine():"";
        System.out.println(n+":"+name);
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

**写法**　`System.out.printf(地区, 格式字符串, 值1, 值2, ...);`

**读这句**　`System.out.printf(Locale.ROOT, "%s %03d %.2f%%%n", "Li", 7, 92.5);`

**第1步**　按从左到右配对。%s 接文字 Li，%03d 接整数 7，宽度不足 3 时在左边补 0 得到 007。

**第2步**　%.2f 将 92.5 显示为 92.50。%% 输出一个百分号，%n 换行，它们都不用再给参数。Locale.ROOT 让小数点格式固定。

**用在哪里**　printf 按占位符顺序匹配实参。%d 对应整数，%s 输出文本，%.2f 保留两位小数，%n 换行，%% 输出百分号。Locale.ROOT 可固定小数点。

**示例**　S8_3_3.java

```java
import java.util.Locale;

public class S8_3_3 {
    public static void main(String[] args) throws Exception {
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

**写法**　`%[-][最小宽度][.小数位数]转换符`

**读这句**　`double avg = total / 2.0;`

**第1步**　2.0 让除法保留小数，结果为 87.5。写成整数除以整数会先截掉小数部分。

**第2步**　格式里的 %-6s 让文字在 6 格内左对齐，%6.2f 让小数右对齐并保留两位。格式串中实际写出的方括号会照样打印。

**用在哪里**　对齐成绩单时，%-6s 让文本在宽度 6 内左对齐，%6.2f 让带两位小数的结果右对齐。用竖线标出边界来检查空格。

**示例**　S8_3_4.java

```java
import java.util.Locale;

public class S8_3_4 {
    public static void main(String[] args) throws Exception {
        int total = 175;
        double avg = total / 2.0;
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

**写法**　`while ((变量 = 字节流.read()) != -1) 输出流.write(变量);`

**读这句**　`while ((b = in.read()) != -1) out.write(b);`

**第1步**　内层赋值把本次读取的整数存在 b，外层判断是否到末尾。没有花括号时，循环只管紧随其后的一条语句。

**第2步**　write(b) 写入低八位。toByteArray 取出累积的字节，Arrays.equals 逐项比较。

**用在哪里**　字节流读单字节时用 int 保存，批量读则保存返回的有效长度。输出流 write(int) 写入低八位。用内存流可以先验证复制逻辑。

**示例**　S8_4.java

```java
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.Arrays;

public class S8_4 {
    public static void main(String[] args) throws Exception {
        byte[] bytes = {0, 1, (byte) 255};
        InputStream in = new ByteArrayInputStream(bytes);
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        int b;
        while ((b = in.read()) != -1) out.write(b);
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

**写法**　`File 子路径 = new File(父路径, 子路径文字);`

**读这句**　`File sub = new File(root, "a/b");`

**第1步**　root 给出起点，第二个参数说明下级目录。new File 先在内存里表示这条路径，磁盘上的目录还没创建。

**第2步**　exists 查看是否存在，mkdirs 尝试连同缺失的上级一起创建，isDirectory 检查是不是目录。

**用在哪里**　File 表示路径。new File 本身不会创建文件。exists 判断是否存在，isFile 和 isDirectory 区分文件与目录，mkdirs 可连同缺失的父目录一起创建。

**示例**　S8_4_1.java

```java
import java.io.File;
import java.nio.file.Files;

public class S8_4_1 {
    public static void main(String[] args) throws Exception {
        File root = Files.createTempDirectory("lab").toFile();
        File sub = new File(root, "a/b");
        System.out.println(sub.exists());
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

**写法**　`输出流.write(缓冲数组, 起点, 本轮读到的数量);`

**读这句**　`out.write(buf, 0, n);`

**第1步**　in.read(buf) 尽量把数据放进数组并返回本次实际读入的个数 n。0 是从数组第一个位置开始写。

**第2步**　三字节用两格数组复制，若第一轮读 2，第二轮就只剩 1。最后一次只写 buf[0]，不把上轮残留的 buf[1] 带过去。

**用在哪里**　FileInputStream 从文件读字节，FileOutputStream 默认覆盖目标。read(buf) 返回本轮实际读到的长度 n，必须写 write(buf,0,n)。下面故意用两字节缓冲复制三个字节。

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
        Files.write(a, new byte[]{10,20,30});
        try (InputStream in = new FileInputStream(a.toFile());
             OutputStream out = new FileOutputStream(b.toFile())) {
            byte[] buf = new byte[2];
            int n;
            while ((n = in.read(buf)) != -1) {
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

**写法**　`输出流.writeInt(整数); 输出流.writeUTF(字符串);`

**读这句**　`out.writeInt(7);`

**第1步**　最内层 bytes 接收字节，中间 BufferedOutputStream 暂存，外层 DataOutputStream 提供按类型写的方法。关闭时会把缓冲里的内容送出去。

**第2步**　writeInt 用四个字节写整数，writeUTF 再写带长度信息的文字。读取时按相同顺序调用 readInt 和 readUTF。

**用在哪里**　缓冲流减少底层读写次数，数据流按基本类型编码。把数据流套在缓冲流外，写入后先 flush 或关闭，再按相同顺序和类型读回。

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
        try (DataOutputStream out = new DataOutputStream(new BufferedOutputStream(bytes))) {
            out.writeInt(7);
            out.writeUTF("Li");
        }
        DataInputStream in = new DataInputStream(
            new BufferedInputStream(new ByteArrayInputStream(bytes.toByteArray())));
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

**写法**　`对象.init(模式, 密钥, 参数);`

**读这句**　`dec.init(Cipher.DECRYPT_MODE, key, enc.getParameters());`

**第1步**　init 设置当前对象的工作方式。第一个参数指定解密，第二个传入原来的密钥，第三个取回加密时使用的算法参数。

**第2步**　先算 Files.readAllBytes 的结果，再把字节交给 doFinal 完成本次处理。Arrays.equals 用于验证两份字节内容相同。

**用在哪里**　做文件加密与解密练习时，把文件读写与转换分开。这里用 Java 标准库生成一次性密钥，加密短文件，再用同一密钥和本次参数解密，最终逐字节核对。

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
        byte[] data = enc.doFinal(Files.readAllBytes(p));
        Path target = Files.createTempFile("enc", ".bin");
        Files.write(target, data);
        Cipher dec = Cipher.getInstance("AES/GCM/NoPadding");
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

**写法**　`字符输出流.write(字符值);`

**读这句**　`w.write(65);`

**第1步**　StringReader 从字符串逐字符读取，StringWriter 在内存里积累字符。用 int 接收读取结果，可以先判断 -1。

**第2步**　传整数 65 给字符写入方法时，写入对应字符 A。最后用 w.toString() 取出整段内容。

**用在哪里**　Reader 和 Writer 以字符为单位操作。read() 返回 int，先判断 -1，再转换为 char。写字符串可直接 write(String)，写整数则会把它当作字符值。

**示例**　S8_5.java

```java
import java.io.StringReader;
import java.io.StringWriter;

public class S8_5 {
    public static void main(String[] args) throws Exception {
        StringReader r = new StringReader("A中");
        StringWriter w = new StringWriter();
        int ch;
        while ((ch = r.read()) != -1) w.write(ch);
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

**写法**　`Writer 变量 = new OutputStreamWriter(字节输出流, 编码);`

**读这句**　`w.write("中文");`

**第1步**　OutputStreamWriter 按指定编码把字符写成字节，内部的 buf 保存结果。离开 try 后会关闭写入器并送出剩余数据。

**第2步**　再用 InputStreamReader 按相同编码读取，外套 BufferedReader 才能调用 readLine。

**用在哪里**　InputStreamReader 把字节解码成字符，OutputStreamWriter 把字符编码成字节。两端显式指定相同字符集，写入后关闭或刷新再读。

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
        try (Writer w = new OutputStreamWriter(buf, StandardCharsets.UTF_8)) {
            w.write("中文");
        }
        InputStream in = new ByteArrayInputStream(buf.toByteArray());
        try (BufferedReader r = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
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

**写法**　`写入器.write(文字); 写入器.newLine();`

**读这句**　`w.write("A"); w.newLine();`

**第1步**　write 默认只写参数里的文字。newLine 单独写一个换行，连续写两个换行就在 A 和 B 之间留下空行。

**第2步**　readLine 去掉行尾换行。空行返回 ""，只有读不到下一行才返回 null。

**用在哪里**　Files.newBufferedWriter 按指定字符集打开写入器。newLine 写平台换行。readLine 读取一行且去掉行结束符，空行返回空串，只有 null 才表示读完。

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
            w.write("A"); w.newLine();
            w.newLine(); w.write("B");
        }
        try (BufferedReader r = Files.newBufferedReader(p, StandardCharsets.UTF_8)) {
            String line;
            while ((line = r.readLine()) != null) System.out.println("[" + line + "]");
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . FileSum.java`；运行：`java FileSum`。

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.Scanner;
public class FileSum {
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        if(!in.hasNextLine()){System.out.println("IO_ERROR");return;}
        int count=0,bad=0;long sum=0;
        try(BufferedReader br=Files.newBufferedReader(Paths.get(in.nextLine()),StandardCharsets.UTF_8)){
            String line;
            while((line=br.readLine())!=null){
                line=line.trim();if(line.isEmpty())continue;
                try{
                    int s=Integer.parseInt(line);
                    if(s<0||s>100){bad++;continue;}
                    count++;sum+=s;
                }catch(NumberFormatException e){bad++;}
            }
            System.out.println("count="+count+" sum="+sum+" bad="+bad);
        }catch(IOException|InvalidPathException e){System.out.println("IO_ERROR");}
    }
}
```

**关键代码为什么这样写：** 读的是 UTF-8 字符而不是原始字节；try-with-resources 即使中途异常也关闭流；catch 只包住每行转换，使坏行不影响后续。

**常见错误及修正：** readLine()!=null 与 !="" 混淆；文件路径从运行目录出发；未使用实际 n 写字节会复制多余数据。

<a id="sec8_5_3"></a>
### 8.5.3 实用案例：文本替换 【标记存疑，保留】

**写法**　`字符串.replace(原文字, 新文字)`

**读这句**　`text.replace(".", "-")`

**第1步**　先把文件的字节按 UTF-8 读成 String。replace 的两个参数是要查找和替换成的普通文字，点号在这里按字面匹配。

**第2步**　replace 返回新字符串，接着调用 getBytes 编码，最后 Files.write 把结果写入目标。

**用在哪里**　文本替换先读源文件，再写另一个目标文件。replace 按字面匹配，replaceAll 接受正则。处理小文件可整体读写，逐行处理大文件时要另行处理换行。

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
        String text = new String(Files.readAllBytes(a), StandardCharsets.UTF_8);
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
        Path input=Paths.get("data/replace.txt");
        Path output=Paths.get("data/replaced.txt");
        try(BufferedReader r=Files.newBufferedReader(input,StandardCharsets.UTF_8);
            BufferedWriter w=Files.newBufferedWriter(output,StandardCharsets.UTF_8)){
            String line;
            while((line=r.readLine())!=null){
                String result=line.replace("Java","JAVA");
                w.write(result);w.newLine();
                System.out.println(result);
            }
        } catch(NoSuchFileException ex){System.out.println("MISSING");}
    }
}
```

<a id="sec8_6"></a>
## 8.6 高级流处理 【标记存疑，保留】

**写法**　`Path 新路径 = 目录.resolve(文件名);`

**读这句**　`Path f = dir.resolve("a.txt");`

**第1步**　dir 是已有目录的路径。resolve 把相对名称 a.txt 接上去，返回新的 Path，这一步还没写文件。

**第2步**　Files.write 接受路径和数据，getFileName 取末尾名称，Files.size 按字节计数。

**用在哪里**　Path 描述路径，Files 完成创建、复制和查询。通道则可以配合缓冲区控制读写位置。根据题目是否要操作目录、整份文件或局部数据选工具。

**示例**　S8_6.java

```java
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class S8_6 {
    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("work");
        Path f = dir.resolve("a.txt");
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

**写法**　`Path 相对路径 = 起点.relativize(终点);`

**读这句**　`Path rel = root.relativize(a);`

**第1步**　Paths.get("src", "math") 按两层名称建路径。resolve 从 root 向下拼接，createDirectories 创建所需目录。

**第2步**　relativize 问从 root 到 a 还要经过哪些名称。getNameCount 数层数，getFileName 只取最后一层。

**用在哪里**　Paths.get 拼出 Path，resolve 连接子路径，relativize 求相对路径，createDirectories 补齐缺失目录。要复制到另一棵目录时，保留相对部分。

**示例**　S8_6_1.java

```java
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

public class S8_6_1 {
    public static void main(String[] args) throws Exception {
        Path root = Files.createTempDirectory("root");
        Path a = root.resolve(Paths.get("src", "math"));
        Files.createDirectories(a);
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

**写法**　`缓冲区.putInt(整数); 缓冲区.flip();`

**读这句**　`while (b.hasRemaining()) ch.write(b);`

**第1步**　allocate(4) 申请四字节。putInt 写入后位置到末尾，flip 把已写部分设为可读区域并回到开头。

**第2步**　ch.write 从缓冲区取数据送往文件。clear 重置位置以便接收文件数据，读回后再 flip 才可以 getInt。

**用在哪里**　ByteBuffer 用 position 记录当前位置，limit 限定可读写边界。放入数据后 flip 切换到读出模式。clear 重置位置以便重新填充。通道单次读写可能只完成一部分。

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
        b.putInt(123);
        b.flip();
        try (FileChannel ch = FileChannel.open(p, StandardOpenOption.WRITE)) {
            while (b.hasRemaining()) ch.write(b);
        }
        b.clear();
        try (FileChannel ch = FileChannel.open(p, StandardOpenOption.READ)) {
            while (b.hasRemaining() && ch.read(b) != -1) {}
        }
        b.flip();
        if (b.remaining() >= 4) System.out.println(b.getInt());
    }
}
```

**输出**　`123`

第一次 flip 让通道取走缓冲中的四个字节，第二次 flip 让 getInt 从缓冲区起点读取。clear 不会擦除旧字节。

**自己试**　为什么判断 remaining() >= 4？

**核对**　读取一个 int 需要完整的四字节。

<a id="sec8_6_3"></a>
### 8.6.3 实用案例：文件夹的深度复制

**写法**　`for (Path 子项 : 目录流) 递归方法(子项, 对应目标);`

**读这句**　`for (Path child : ds) copy(child, to.resolve(child.getFileName()));`

**第1步**　冒号右边的 ds 提供当前目录的直接子项。每次把一个子项叫作 child，先取它的末尾名称，再接到目标目录。

**第2步**　copy 在自己内部再次调用自己，遇到目录就继续向下，遇到文件就直接复制并结束该次调用。

**用在哪里**　递归复制时先区分目录和普通文件。目录先创建，再枚举每个孩子，把文件名追加到目标路径。普通文件交给 Files.copy。本例使用两个独立临时目录，跳过符号链接。

**示例**　S8_6_3.java

```java
import java.io.IOException;
import java.nio.file.DirectoryStream;
import java.nio.file.Files;
import java.nio.file.Path;

public class S8_6_3 {
    static void copy(Path from, Path to) throws IOException {
        if (Files.isSymbolicLink(from)) return;
        if (Files.isDirectory(from)) {
            Files.createDirectories(to);
            try (DirectoryStream<Path> ds = Files.newDirectoryStream(from)) {
                for (Path child : ds) copy(child, to.resolve(child.getFileName()));
            }
        } else {
            Files.copy(from, to);
        }
    }
    public static void main(String[] args) throws Exception {
        Path a = Files.createTempDirectory("from");
        Path b = Files.createTempDirectory("to");
        Files.createDirectories(a.resolve("sub"));
        Files.write(a.resolve("sub/a.txt"), new byte[]{7});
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

**写法**　`对象输出流.writeObject(对象);`

**读这句**　`out.writeObject("Java");`

**第1步**　把字节流 b 交给 ObjectOutputStream，得到能写对象的 out。String 是可以序列化的类型。

**第2步**　writeObject 把对象编码后写入底层流，b.size() 统计写出的字节总数，包含对象流的格式信息。

**用在哪里**　串行化把对象状态写成字节。让类实现 Serializable，再把 ObjectOutputStream 套在字节输出流外。writeObject 能保存对象及可达的可串行化成员。

**示例**　S8_7.java

```java
import java.io.ByteArrayOutputStream;
import java.io.ObjectOutputStream;

public class S8_7 {
    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        try (ObjectOutputStream out = new ObjectOutputStream(b)) {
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

**写法**　`class 类名 implements Serializable { transient 类型 字段名; }`

**读这句**　`transient int temp = 9;`

**第1步**　implements 表明类实现接口，Serializable 是标记接口，无须额外实现方法。serialVersionUID 用于标识版本。

**第2步**　transient 放在类型前，默认序列化跳过这个实例字段。恢复对象时 temp 取 int 的默认值 0，原来的 9 没有写入。

**用在哪里**　Serializable 是标记接口，无需实现方法。serialVersionUID 标识类的串行化版本。默认机制不保存 static 字段和 transient 实例字段。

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
        transient int temp = 9;
    }
    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        try (ObjectOutputStream o = new ObjectOutputStream(b)) {
            o.writeObject(new Card());
        }
        try (ObjectInputStream in = new ObjectInputStream(
            new ByteArrayInputStream(b.toByteArray()))) {
            Card c = (Card) in.readObject();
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

**写法**　`if (对象 instanceof 类型) { 类型 名字 = (类型) 对象; }`

**读这句**　`Student s = (Student) obj;`

**第1步**　readObject 的声明返回类型是 Object。先用 instanceof 确认实际读回的是 Student，再用括号中的 Student 做类型转换。

**第2步**　变量 s 的类型明确后，就能写 s.name 和 s.score。这里读取的是示例自己刚刚写出的文件。

**用在哪里**　写学生对象到文件时，输出流关闭后再打开输入流。用 instanceof 核对读回的类型，再访问字段。只对本例自己写出的文件做恢复。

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
        try (ObjectOutputStream out = new ObjectOutputStream(Files.newOutputStream(p))) {
            out.writeObject(new Student());
        }
        try (ObjectInputStream in = new ObjectInputStream(Files.newInputStream(p))) {
            Object obj = in.readObject();
            if (obj instanceof Student) {
                Student s = (Student) obj;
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
        private static final long serialVersionUID=1L;
        String name; int score;
        Student(String n,int s){name=n;score=s;}
    }
    public static void main(String[] args) throws Exception {
        Path p=Paths.get("data/number.bin");
        try(FileChannel ch=FileChannel.open(p,StandardOpenOption.CREATE,
                StandardOpenOption.WRITE,StandardOpenOption.TRUNCATE_EXISTING)){
            ByteBuffer b=ByteBuffer.allocate(4);
            b.putInt(42);b.flip();
            while(b.hasRemaining())ch.write(b);
        }
        try(FileChannel ch=FileChannel.open(p,StandardOpenOption.READ)){
            ByteBuffer b=ByteBuffer.allocate(4);
            while(b.hasRemaining()&&ch.read(b)!=-1){}
            b.flip();System.out.println(b.getInt());
        }
        File f=new File("data/student.bin");
        try(ObjectOutputStream o=new ObjectOutputStream(new FileOutputStream(f))){
            o.writeObject(new Student("Lin",90));
        }
        try(ObjectInputStream i=new ObjectInputStream(new FileInputStream(f))){
            Student s=(Student)i.readObject();
            System.out.println(s.name+" "+s.score);
        }
    }
}
```

<a id="sec8_8"></a>
## 8.8 输入输出处理实训任务

**写法**　`for (String 本行 : Files.readAllLines(路径, 字符集)) { 处理本行 }`

**读这句**　`if (!s.trim().matches("[0-9]{1,3}")) continue;`

**第1步**　每轮先去掉两端空格。[0-9] 表示一位数字，{1,3} 表示重复一到三次。! 使格式不符的行直接跳到下一轮。

**第2步**　通过格式检查后才 parseInt。再用 <= 100 筛掉过大的数，total += n 累加有效分数。

**用在哪里**　实训从文本读成绩，只累计合法分数并写出结果文件。先处理空白与格式，再检查范围，最后在循环外一次写入。

**示例**　S8_8.java

```java
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;

public class S8_8 {
    public static void main(String[] args) throws Exception {
        Path dir = Files.createTempDirectory("report");
        Path src = dir.resolve("in.txt"), dst = dir.resolve("out.txt");
        Files.write(src, Arrays.asList("60", "x", " 90 ", "101"), StandardCharsets.UTF_8);
        int total = 0;
        for (String s : Files.readAllLines(src, StandardCharsets.UTF_8)) {
            if (!s.trim().matches("[0-9]{1,3}")) continue;
            int n = Integer.parseInt(s.trim());
            if (n <= 100) total += n;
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

**写法**　`Thread 变量 = new Thread(() -> 要做的事);`

**读这句**　`Thread a = new Thread(() -> result[0] = 2 + 3);`

**第1步**　最外层括号是构造器的参数表。箭头左边的 () 表示任务不接收参数，右边指定任务开始时把 5 写到数组第一个位置。

**第2步**　start 发起执行，主线程调用 a.join() 等 a 结束，两次等待都返回后才读取数组求和。

**用在哪里**　多个任务可以交给不同线程推进。主线程需要结果时用 join 等待工作线程结束，避免把“已经启动”误认为“已经算完”。

**示例**　S9_1.java

```java
public class S9_1 {
    public static void main(String[] args) throws Exception {
        int[] result = new int[2];
        Thread a = new Thread(() -> result[0] = 2 + 3);
        Thread b = new Thread(() -> result[1] = 4 + 5);
        a.start(); b.start();
        a.join(); b.join();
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

**写法**　`new Thread(任务对象, 线程名字)`

**读这句**　`Thread t = new Thread(who, "worker");`

**第1步**　Runnable 表示可以执行的任务，who 是任务变量。第二个实参是给线程起的名字，可以自己换。

**第2步**　任务执行时 currentThread() 返回正在执行它的线程，再接 getName() 取名字。

**用在哪里**　线程是执行路径。Thread.currentThread() 取得正在执行这段代码的线程，getName() 返回它的名字。多个线程可以共享对象，但各自有独立的方法调用栈。

**示例**　S9_2.java

```java
public class S9_2 {
    public static void main(String[] args) throws Exception {
        Runnable who = () -> System.out.println(Thread.currentThread().getName());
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

**写法**　`线程对象.start(); 线程对象.join();`

**读这句**　`t.run();`

**第1步**　直接写 t.run() 和调用普通方法一样，调用者执行方法体。随后写 t.start() 才启动新线程，由它执行同一段任务。

**第2步**　join() 让调用者等到 t 结束。括号里没写时长，表示这里没有指定等待上限。

**用在哪里**　把任务和线程分开看。run 描述该做什么，start 才启动一条新执行路径。一个 Thread 对象只能 start 一次，重复调用会抛 IllegalThreadStateException。

**示例**　S9_3.java

```java
public class S9_3 {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> System.out.println(Thread.currentThread().getName()), "job");
        t.run();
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

**写法**　`class 子类 extends Thread { public void run() { 任务 } }`

**读这句**　`Worker(String name) { super(name); }`

**第1步**　Worker 继承 Thread。构造器的参数 name 接住 "T1"，super(name) 调用父类构造器设置线程名。

**第2步**　重写的 run 必须是 public、无返回值且没有参数。调用 w.start() 后系统会让新线程执行这个方法。

**用在哪里**　继承 Thread 时重写 public void run()，再构造子类实例并 start。run 中通过 this 或直接调用 getName 访问当前线程对象的属性。

**示例**　S9_3_1.java

```java
public class S9_3_1 {
    public static void main(String[] args) throws Exception {
        class Worker extends Thread {
            Worker(String name) { super(name); }
            @Override public void run() { System.out.println(getName() + " done"); }
        }
        Worker w = new Worker("T1");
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

**写法**　`class 任务类 implements Runnable { public void run() { 任务 } }`

**读这句**　`Runnable job = new Job();`

**第1步**　implements 表示按接口要求实现方法。Job 把具体工作写进 run，再用 new Job() 创建一份任务。

**第2步**　new Thread(job) 把任务交给线程。这里创建两个 Thread，但两次传入的 job 指向同一个对象。

**用在哪里**　实现 Runnable 后把任务对象传给 Thread 构造器。同一个任务可以交给多个线程，若任务有可变字段，需额外考虑共享访问。

**示例**　S9_3_2.java

```java
public class S9_3_2 {
    public static void main(String[] args) throws Exception {
        class Job implements Runnable {
            public void run() { System.out.println("work"); }
        }
        Runnable job = new Job();
        Thread a = new Thread(job), b = new Thread(job);
        a.start(); b.start();
        a.join(); b.join();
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . ThreadMini.java`；运行：`java ThreadMini`。

```java
public class ThreadMini {
    public static void main(String[] args)throws InterruptedException{
        Thread a=new Thread(()->System.out.println("A"));
        Thread b=new Thread(()->System.out.println("B"));
        a.start();b.start();a.join();b.join();System.out.println("END");
    }
}
```

预期：A 与 B 各出现一行（顺序可变），最后一行固定 END。

<a id="sec9_3_3"></a>
### 9.3.3 使用 Timer 创建线程

**写法**　`定时器.schedule(new TimerTask() { public void run() { 任务 } }, 延迟毫秒);`

**读这句**　`CountDownLatch done = new CountDownLatch(1);`

**第1步**　schedule 的第一个参数是现场写出的任务对象。闭花括号结束匿名类，逗号后的 10 是延迟毫秒数。

**第2步**　done 初值为 1。任务执行 countDown 后减到 0，主线程的 await 可以结束，finally 中 cancel 关闭定时器。

**用在哪里**　Timer 负责调度，TimerTask 的 run 写任务内容。schedule(task,delay) 延迟执行一次，再加 period 参数可重复执行，单位都是毫秒。使用后记得 cancel。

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
            timer.schedule(new TimerTask() {
                public void run() {
                    System.out.println("tick");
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

**写法**　`Future<结果类型> 变量 = 线程池.submit(() -> 表达式);`

**读这句**　`Future<Integer> a = pool.submit(() -> 2 * 3);`

**第1步**　submit 把任务交给线程池，箭头右边的乘法是要交回的结果。Future<Integer> 表示将来可以从中取得一个整数。

**第2步**　a.get() 取到 6，若尚未算好就等待。最后 shutdown 停止接收新任务。

**用在哪里**　线程池复用工作线程。execute 只提交任务，submit 可返回 Future。get 等到结果可用，shutdown 停止接收新任务并允许已提交任务完成。

**示例**　S9_3_4.java

```java
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class S9_3_4 {
    public static void main(String[] args) throws Exception {
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            Future<Integer> a = pool.submit(() -> 2 * 3);
            Future<Integer> b = pool.submit(() -> 4 * 5);
            System.out.println(a.get() + b.get());
        } finally {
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

**写法**　`Thread 变量 = new Thread(() -> { 任务体 });`

**读这句**　`Thread t = new Thread(() -> {});`

**第1步**　() 表示不接收参数，{} 是空任务体。创建对象后尚未启动，getState() 读到 NEW。

**第2步**　启动并等待它结束后，再读状态得到 TERMINATED。任务很短，紧跟 start 读取时未必还能看到运行状态。

**用在哪里**　线程有 NEW、RUNNABLE、BLOCKED、WAITING、TIMED_WAITING、TERMINATED 六种状态。getState 只反映采样瞬间。考试中用 start 前和 join 后的状态最容易验证。

**示例**　S9_4.java

```java
public class S9_4 {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> {});
        System.out.println(t.getState());
        t.start();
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

**写法**　`计数器.await(); 计数器.countDown();`

**读这句**　`try { gate.await(); }`

**第1步**　await 在计数非零时等待，可能被中断，所以用 try 和 catch 处理。主线程用 countDown 把 1 减到 0，等待的线程可以继续。

**第2步**　isAlive() 问是否已启动且还没终止，等待中的线程仍然存活。

**用在哪里**　竞争 synchronized 监视器可能进入 BLOCKED。不限时等待可进入 WAITING，sleep 或限时等待可进入 TIMED_WAITING。判断线程是否仍在运行期用 isAlive。

**示例**　S9_4_1.java

```java
import java.util.concurrent.CountDownLatch;

public class S9_4_1 {
    public static void main(String[] args) throws Exception {
        CountDownLatch gate = new CountDownLatch(1);
        Thread t = new Thread(() -> {
            try { gate.await(); }
            catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });
        t.start();
        System.out.println(t.isAlive());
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

**写法**　`线程.setPriority(优先级常量);`

**读这句**　`a.setPriority(Thread.MIN_PRIORITY);`

**第1步**　点号左侧 a 是被设置的线程。Thread.MIN_PRIORITY 是类提供的最低优先级常量，MAX_PRIORITY 是最高值。

**第2步**　这里先启动 a 并等它结束，然后才启动 b，顺序由调用位置保证。

**用在哪里**　普通线程优先级范围为 1 至 10，用 setPriority 设置。优先级只是调度提示，不能保证先后。若 B 必须在 A 结束后启动，就用 join 表达依赖。

**示例**　S9_4_2.java

```java
public class S9_4_2 {
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(() -> System.out.println("A"));
        Thread b = new Thread(() -> System.out.println("B"));
        a.setPriority(Thread.MIN_PRIORITY);
        b.setPriority(Thread.MAX_PRIORITY);
        a.start(); a.join();
        b.start(); b.join();
    }
}
```

**输出**　`A / B`

B 优先级更高也会后输出，因为直到 A 结束后才启动。sleep 只暂停当前线程，而且不会释放已持有的监视器。

**自己试**　同时启动时能只靠高优先级保证先输出吗？

**核对**　不能，调度顺序没有这样的保证。

<a id="sec9_4_3"></a>
### 9.4.3 线程的终止

**写法**　`try { Thread.sleep(毫秒数); } catch (InterruptedException e) { 响应中断 }`

**读这句**　`Thread.sleep(60000);`

**第1步**　sleep 是静态方法，让执行到此处的线程暂停，60000 毫秒为一分钟。其他线程调用 t.interrupt() 可以发出中断请求。

**第2步**　睡眠因中断抛出异常时中断标志被清除。catch 内重新设置当前线程的标志，然后任务走到末尾。

**用在哪里**　interrupt 发出协作停止请求。阻塞中的 sleep、join 或 wait 可能抛 InterruptedException 并清除中断状态。捕获后可以恢复标志并退出任务。

**示例**　S9_4_3.java

```java
public class S9_4_3 {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> {
            try {
                Thread.sleep(60000);
            } catch (InterruptedException e) {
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

**写法**　`while (!线程.isInterrupted()) { 继续工作 }`

**读这句**　`while (!Thread.currentThread().isInterrupted()) {`

**第1步**　先取得当前线程，再查询中断标志。前面的 ! 表示取反，因此没有中断请求时才继续循环。

**第2步**　主线程执行 t.interrupt() 后，下一次判断就可以退出。任务自己检查条件并结束。

**用在哪里**　计算密集型任务不会自动停下，要在循环中主动检查中断。isInterrupted 只查看标志，Thread.interrupted() 查看并清除当前线程的标志。

**示例**　S9_4_4.java

```java
public class S9_4_4 {
    public static void main(String[] args) throws Exception {
        Thread t = new Thread(() -> {
            long n = 0;
            while (!Thread.currentThread().isInterrupted()) {
                n++;
            }
            System.out.println("exit");
        });
        t.start();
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
        CountDownLatch done=new CountDownLatch(1);
        Timer timer=new Timer();
        timer.schedule(new TimerTask(){
            public void run(){System.out.println("TICK");done.countDown();}
        },50);
        done.await();timer.cancel();
        Thread t=new Thread(()->{
            try{Thread.sleep(10000);}
            catch(InterruptedException e){System.out.println("STOP");return;}
        });
        t.start();t.interrupt();t.join();
        System.out.println("END");
    }
}
```

<a id="sec9_5"></a>
## 9.5 多线程互斥与同步

**写法**　`static synchronized void 方法名() { 共享操作 }`

**读这句**　`static synchronized void add() { n++; }`

**第1步**　static 让方法属于类，synchronized 要求线程先取得这个类对应的锁才能进方法，void 表示无返回值。

**第2步**　n++ 包含读、加一、写回。两条线程调用同一个加锁方法，避免同时读到相同旧值再互相覆盖。

**用在哪里**　多个线程读写同一变量时，n++ 中的读、加、写可能交错。把整个更新放在同一个锁保护下，最后用 join 等待。仅把 n 改为 volatile 无法让复合操作自动成为原子操作。

**示例**　S9_5.java

```java
public class S9_5 {
    static int n;
    static synchronized void add() { n++; }
    public static void main(String[] args) throws Exception {
        Runnable job = () -> {
            for (int i = 0; i < 1000; i++) add();
        };
        Thread a = new Thread(job), b = new Thread(job);
        a.start(); b.start();
        a.join(); b.join();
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

**写法**　`synchronized (同一个锁对象) { 检查; 修改; }`

**读这句**　`synchronized (lock) {`

**第1步**　括号里放线程要共同使用的对象。进入花括号前取得锁，离开时自动释放。

**第2步**　两次 s::sell 都表示调用同一份库存的 sell。检查 left > 0 和执行 left-- 要一起放在锁内。

**用在哪里**　实例同步方法锁住 this，synchronized(lock) 锁住括号内对象。检查库存和扣减必须在同一临界区内，所有售票线程要使用同一锁对象。

**示例**　S9_5_1.java

```java
public class S9_5_1 {
    static class Stock {
        private int left = 1;
        private final Object lock = new Object();
        void sell() {
            synchronized (lock) {
                if (left > 0) left--;
            }
        }
    }
    public static void main(String[] args) throws Exception {
        Stock s = new Stock();
        Thread a = new Thread(s::sell), b = new Thread(s::sell);
        a.start(); b.start();
        a.join(); b.join();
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . CounterDemo.java`；运行：`java CounterDemo`。

```java
import java.util.Scanner;
public class CounterDemo {
    static class Counter {
        private int value;
        synchronized void inc(){value++;}
        synchronized int get(){return value;}
    }
    public static void main(String[] args)throws InterruptedException{
        Scanner s=new Scanner(System.in);
        if(!s.hasNextInt()){System.out.println("INVALID");return;}
        int n=s.nextInt();
        if(n<0||n>100000){System.out.println("INVALID");return;}
        Counter c=new Counter();
        Runnable task=()->{for(int i=0;i<n;i++)c.inc();};
        Thread a=new Thread(task),b=new Thread(task);
        a.start();b.start();a.join();b.join();
        System.out.println(c.get());
    }
}
```

**关键代码为什么这样写：** 两个线程必须锁同一个 Counter；join 后最终结果一定 2n，线程先后顺序不保证；未同步的 count++ 可能丢失更新。

**常见错误及修正：** new 两个 Counter 会分别计数；t.run() 不启动线程；没 join 可能提前打印；重复 start 会抛 IllegalThreadStateException。

<a id="sec9_5_2"></a>
### 9.5.2 线程的同步

**写法**　`while (!条件) wait();`

**读这句**　`while (!ready) wait();`

**第1步**　同步实例方法先取得当前对象的锁。ready 为假时，wait 使线程释放这把锁并等待，让 put 可以进来。

**第2步**　put 将 ready 设为真再 notifyAll。等待者重新取得锁后仍要回到 while 检查，因为条件可能又变了。

**用在哪里**　wait 和 notifyAll 必须由持有同一监视器的线程调用。wait 释放该监视器，醒来后还要重新获得它。用 while 检查条件，防止醒来时条件仍不满足。

**示例**　S9_5_2.java

```java
public class S9_5_2 {
    static class Box {
        boolean ready;
        synchronized void put() { ready = true; notifyAll(); }
        synchronized void take() throws InterruptedException {
            while (!ready) wait();
            ready = false;
            System.out.println("taken");
        }
    }
    public static void main(String[] args) throws Exception {
        Box box = new Box();
        Thread t = new Thread(() -> {
            try { box.take(); }
            catch (InterruptedException e) { Thread.currentThread().interrupt(); }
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

**写法**　`锁.lock(); try { 共享操作 } finally { 锁.unlock(); }`

**读这句**　`finally { lock.unlock(); }`

**第1步**　左侧 lock 是变量名，lock() 是上锁方法，两个同名单词中间用点号连接。取得锁后立即进入 try。

**第2步**　finally 在离开时执行 unlock，即使中途出错也会释放锁，让其他线程有机会进入。

**用在哪里**　显式锁先 lock，再进入 try，最后在 finally 中 unlock。共享状态的所有修改要走同一把锁，异常或提前返回时也必须释放。

**示例**　S9_5_3.java

```java
import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class S9_5_3 {
    static final Lock lock = new ReentrantLock();
    static int n;
    static void add() {
        lock.lock();
        try { n++; }
        finally { lock.unlock(); }
    }
    public static void main(String[] args) throws Exception {
        Thread a = new Thread(S9_5_3::add);
        Thread b = new Thread(S9_5_3::add);
        a.start(); b.start();
        a.join(); b.join();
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
        final Lock lock=new ReentrantLock();
        void add(){
            lock.lock();
            try{count++;}finally{lock.unlock();}
        }
    }
    public static void main(String[] args) throws Exception {
        ExecutorService pool=Executors.newFixedThreadPool(2);
        Counter c=new Counter();
        try{
            Future<?> a=pool.submit(()->{for(int i=0;i<1000;i++)c.add();});
            Future<?> b=pool.submit(()->{for(int i=0;i<1000;i++)c.add();});
            a.get();b.get();
            System.out.println(c.count);
        } finally{pool.shutdown();}
    }
}
```

<a id="sec9_6"></a>
## 9.6 多线程实训任务

**写法**　`while (返回布尔值的方法()) { 循环体 }`

**读这句**　`Runnable r = () -> { while (sell()) {} };`

**第1步**　外层箭头定义任务。每轮判断都先执行一次 sell，方法内部同步检查库存、扣减余量并增加销量。

**第2步**　返回 true 才进入空循环体，随后继续判断。返回 false 就结束。最后一个分号结束给 r 赋值的整条语句。

**用在哪里**　售票实训要把“检查是否有票、扣一张、记一张销量”作为一次同步操作。返回 boolean 让两个工作线程在售罄时退出。

**示例**　S9_6.java

```java
public class S9_6 {
    static int left = 5, sold;
    static synchronized boolean sell() {
        if (left == 0) return false;
        left--; sold++;
        return true;
    }
    public static void main(String[] args) throws Exception {
        Runnable r = () -> { while (sell()) {} };
        Thread a = new Thread(r), b = new Thread(r);
        a.start(); b.start();
        a.join(); b.join();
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
改为三个线程，每个执行 n 次加 2；结果 6n，n 范围同例题。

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

**写法**　`按钮.addActionListener(事件 -> 点击后做的事);`

**读这句**　`button.addActionListener(e -> result.setText("done"));`

**第1步**　button 是按钮，addActionListener 给它登记点击后的动作。e 是点击事件的名字，即使这一次用不到它也要留一个参数。

**第2步**　箭头右侧等点击时才执行。setText 改标签，getText 读标签。doClick() 用程序模拟一次点击。

**用在哪里**　GUI 程序先建立组件、注册监听器，再让事件触发计算。Swing 组件通常在事件分派线程上操作。本章短例用 invokeAndWait 等界面操作完成，doClick 模拟用户点一次按钮。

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
            button.addActionListener(e -> result.setText("done"));
            System.out.println(result.getText());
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

**写法**　`窗口.setContentPane(面板); 窗口.pack(); 窗口.setVisible(true);`

**读这句**　`f.setContentPane(p);`

**第1步**　new JFrame("Demo") 建立带标题的窗口。p.add 把控件装在面板里，setContentPane 把这个面板设为窗口内容。

**第2步**　pack 根据组件计算窗口尺寸，setVisible(true) 才让窗口可见。无图形环境时本例跳过显示。

**用在哪里**　Swing 窗口常按“创建 JFrame、设置关闭方式、安装内容面板、pack、显示”组织。下面先拼好内容面板，再用 show 方法打开窗口。无显示环境只核对组件数量。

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
        f.setContentPane(p);
        f.pack();
        f.setVisible(true);
    }
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel p = new JPanel();
            p.add(new JLabel("Name"));
            p.add(new JTextField(8));
            System.out.println(p.getComponentCount());
            if (!java.awt.GraphicsEnvironment.isHeadless()) show(p);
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

**写法**　`SwingUtilities.invokeAndWait(() -> { 界面操作 });`

**读这句**　`SwingUtilities.isEventDispatchThread()`

**第1步**　SwingUtilities 是工具类，isEventDispatchThread() 查询当前是否在处理界面事件的专用线程上，结果为布尔值。

**第2步**　外层 invokeAndWait 把花括号中的任务交到该线程，调用方等任务结束再继续。new JLabel("OK") 设置标签的初始文字。

**用在哪里**　SwingUtilities.invokeLater 将任务排到事件分派线程，调用者不用等它完成。invokeAndWait 会等待，不能在事件分派线程里再次调用。耗时读写应移出界面回调。

**示例**　S10_2_1.java

```java
import javax.swing.JLabel;
import javax.swing.SwingUtilities;

public class S10_2_1 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JLabel label = new JLabel("OK");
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

**写法**　`容器.add(子组件); 子组件.setEnabled(布尔值);`

**读这句**　`child.setEnabled(false);`

**第1步**　host 是容器，add(child) 把子组件放进去。child 虽按 Component 声明，实际创建的是按钮。

**第2步**　false 禁用操作，按钮仍留在原容器里。getParent() == host 用双等号确认是否为同一对象。

**用在哪里**　组件共同基类是 Component，能容纳其他组件的类为 Container。JPanel、JButton 等属于 JComponent 分支，顶层 JFrame 属于窗口分支。用父类型变量可统一做可见性等操作。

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
            host.add(child);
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

**写法**　`if (复选框.isSelected()) 标签.setText(内容);`

**读这句**　`box.setSelectedIndex(1);`

**第1步**　构造 JComboBox 时传入字符串数组，第一项下标 0，所以这里选到 B。getSelectedItem() 取出选中的内容。

**第2步**　isSelected() 返回真假，勾选后才读取输入框，trim 去掉两端空格，再用 + 拼接所选内容。

**用在哪里**　文本框用 getText 读字符串，复选框用 isSelected 取布尔值，下拉框用 getSelectedItem 取选中项。标签或文本区用 setText 更新。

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
            JComboBox<String> box = new JComboBox<>(new String[]{"A","B"});
            box.setSelectedIndex(1);
            JLabel result = new JLabel();
            if (ok.isSelected()) result.setText(name.getText().trim() + box.getSelectedItem());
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

**写法**　`窗口.addWindowListener(new WindowAdapter() { 重写窗口事件方法 });`

**读这句**　`public void windowClosing(WindowEvent e) { f.dispose(); }`

**第1步**　new WindowAdapter() 后接花括号表示现场定义一个子类，只覆盖需要的关闭事件方法。WindowEvent 是事件类型，e 接收此次事件。

**第2步**　窗口收到关闭请求时执行 f.dispose() 释放窗口资源。结尾的 }); 依次关闭匿名类、方法调用和整条语句。

**用在哪里**　AWT 使用 Frame、Panel 和 Button。窗口关闭事件可由 WindowAdapter 只重写 windowClosing，在回调里调用 dispose。示例由 AWT 事件队列安排创建窗口。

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
                f.addWindowListener(new WindowAdapter() {
                    @Override public void windowClosing(WindowEvent e) { f.dispose(); }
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

**写法**　`外面板.add(里面板, 区域常量);`

**读这句**　`outer.add(buttons, BorderLayout.SOUTH);`

**第1步**　buttons 先用两次 add 收下两个按钮。外层使用 BorderLayout，第二个参数 SOUTH 指定底部。

**第2步**　外层只直接收下一个面板。getComponentCount 数当前容器的直接子项，不会继续数里面的按钮。

**用在哪里**　布局管理器根据父容器可用空间安排子组件。JPanel 默认 FlowLayout，JFrame 内容面板常用 BorderLayout。容器嵌套能把大区域拆成独立的小区域。

**示例**　S10_3.java

```java
import java.awt.BorderLayout;
import javax.swing.JButton;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_3 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel outer = new JPanel(new BorderLayout());
            JPanel buttons = new JPanel();
            buttons.add(new JButton("A"));
            buttons.add(new JButton("B"));
            outer.add(buttons, BorderLayout.SOUTH);
            System.out.println(outer.getComponentCount() + " " + buttons.getComponentCount());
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

**写法**　`组件.setBounds(横坐标, 纵坐标, 宽度, 高度);`

**读这句**　`b.setBounds(20, 10, 80, 30);`

**第1步**　new JPanel(null) 关闭自动布局。坐标从父容器左上角量起，向右 20，向下 10，确定按钮左上角。

**第2步**　最后两个参数给出宽 80、高 30。getX 取第一个值，getWidth 取第三个值。

**用在哪里**　setLayout(null) 关闭自动布局。每个组件都要用 setBounds(x,y,width,height) 指定左上角坐标和宽高。坐标相对于父容器，向右为正 x，向下为正 y。

**示例**　S10_3_1.java

```java
import javax.swing.JButton;
import javax.swing.JPanel;
import javax.swing.SwingUtilities;

public class S10_3_1 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JPanel p = new JPanel(null);
            JButton b = new JButton("OK");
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

**写法**　`new FlowLayout(对齐方式, 水平间距, 垂直间距)`

**读这句**　`new FlowLayout(FlowLayout.LEFT, 5, 8)`

**第1步**　LEFT 指每一行靠左放。5 是水平方向的间隔，8 是垂直方向的间隔，外层 JPanel 使用这个布局。

**第2步**　两个按钮各希望宽 70，父容器宽 120，一行放不下。doLayout 执行排列后，第二个按钮的纵坐标增大。

**用在哪里**　FlowLayout 按添加顺序排列组件，宽度不足时换行。构造器三个参数依次是对齐方式、水平间距、垂直间距。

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
            JPanel p = new JPanel(new FlowLayout(FlowLayout.LEFT, 5, 8));
            p.setSize(120, 100);
            for (int i = 0; i < 2; i++) {
                JButton b = new JButton("OK");
                b.setPreferredSize(new Dimension(70, 25));
                p.add(b);
            }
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

**写法**　`容器.add(组件, BorderLayout.区域常量);`

**读这句**　`p.add(top, BorderLayout.NORTH);`

**第1步**　第二个参数告诉布局把 top 放在上方。setPreferredSize 传入宽和高，顶部区域优先使用给出的高度。

**第2步**　CENTER 接收中间面板并占剩余区域。总高 120，本例没有边框和间隔，减掉顶部 20 还剩 100。

**用在哪里**　BorderLayout 将空间分成 NORTH、SOUTH、EAST、WEST、CENTER。add 的第二个参数指出区域，省略时默认放入中央。中央获得其余空间。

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
            p.add(top, BorderLayout.NORTH);
            JPanel center = new JPanel();
            p.add(center, BorderLayout.CENTER);
            p.setSize(200, 120); p.doLayout();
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

**写法**　`new GridLayout(行数, 列数, 水平间隔, 垂直间隔)`

**读这句**　`new GridLayout(0, 2, 4, 2)`

**第1步**　行数写 0 表示按列数和组件数自动计算。四个按钮分两列，正好两行，每格大小相同。

**第2步**　总宽 204 先扣掉一道宽 4 的间隔再平分。总高 82 扣掉一道高 2 的间隔再平分。

**用在哪里**　GridLayout(rows,cols,hgap,vgap) 生成等尺寸格子，按添加顺序放入。固定行数非零时列数按实际组件数重新计算。要固定两列可写 0 行、2 列。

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
            JPanel p = new JPanel(new GridLayout(0, 2, 4, 2));
            for (int i = 0; i < 4; i++) p.add(new JButton("" + i));
            p.setSize(204, 82); p.doLayout();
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . LayoutMini.java`；运行：`java LayoutMini`。

```java
import javax.swing.*;
import java.awt.*;
public class LayoutMini {
    static void create(){
        JFrame f=new JFrame("Grid");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);f.setLayout(new GridLayout(2,2,5,5));
        for(int i=1;i<=4;i++){JButton b=new JButton("B"+i);b.addActionListener(e->b.setText("Clicked"));f.add(b);}
        f.setSize(320,200);f.setVisible(true);
    }
    public static void main(String[] args){SwingUtilities.invokeLater(LayoutMini::create);}
}
```

界面验收（需桌面环境）：
1. 点击 B2，文字变为 Clicked。
2. 调整窗口大小，四格等大小。

<a id="sec10_3_5"></a>
### 10.3.5 利用可视化工具进行布局

**写法**　`容器.setLayout(new 布局类(参数));`

**读这句**　`form.setLayout(new GridLayout(1, 2));`

**第1步**　new GridLayout(1, 2) 先创建一行两列的布局对象，外层 setLayout 将它交给已有面板。

**第2步**　先 add 标签再 add 输入框，按顺序填格。nameField 保存输入框引用，之后可以用它读取内容。

**用在哪里**　可视化设计时先选父面板的布局，再拖入标签和输入框，设置列数、文本和变量名。切回源码检查创建顺序、父容器和约束。以下是两列姓名表单应有的等价代码。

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
            form.setLayout(new GridLayout(1, 2));
            JTextField nameField = new JTextField(10);
            form.add(new JLabel("Name"));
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

**写法**　`new JScrollPane(要滚动显示的组件)`

**读这句**　`root.add(new JScrollPane(new JTextArea(4, 18)), BorderLayout.CENTER);`

**第1步**　从最里面开始读。先创建首选为 4 行 18 列的文本区，再用滚动面板包住它，最后加入中央区域。

**第2步**　顶部工具栏单独用 FlowLayout 排列输入框和按钮。外层只负责顶、中、底三个区域。

**用在哪里**　复杂界面先画分区。顶栏放搜索框和按钮，中间放可滚动文本区，底部放结果标签。顶栏单独使用流式布局，最外层使用边界布局。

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
            root.add(bar, BorderLayout.NORTH);
            root.add(new JScrollPane(new JTextArea(4, 18)), BorderLayout.CENTER);
            root.add(new JLabel("Ready"), BorderLayout.SOUTH);
            System.out.println(root.getComponentCount() + " " + bar.getComponentCount());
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

**写法**　`按钮.addActionListener(e -> 对事件做处理);`

**读这句**　`e.getSource() == b`

**第1步**　e 是动作事件，getSource() 返回触发事件的对象，== 在这里检查两个引用是否指向同一个按钮。

**第2步**　addActionListener 只登记处理方式，随后 b.doClick() 模拟点击，处理方法才收到 e。

**用在哪里**　事件处理有三个角色。按钮是事件源，点击会生成事件对象，监听器负责执行回调。注册动作只建立关联，事件到来时才执行回调体。

**示例**　S10_4.java

```java
import javax.swing.JButton;
import javax.swing.SwingUtilities;

public class S10_4 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JButton b = new JButton("Go");
            b.addActionListener(e -> System.out.println(e.getSource() == b));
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

**写法**　`按钮.addActionListener(e -> { 读取输入; 计算; 更新显示; });`

**读这句**　`int n = Integer.parseInt(t.getText().trim());`

**第1步**　点击时才用 getText 读取输入框的当前内容。trim 去掉两端空格，parseInt 将数字文字变为整数 n。

**第2步**　箭头后有多条语句，用花括号包住。乘二后用 String.valueOf 转成字符串，交给标签的 setText。

**用在哪里**　按钮事件的典型顺序是读取输入、转换类型、计算、写回标签。把 getText 放在回调里，才能拿到点击瞬间的最新内容。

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
                int n = Integer.parseInt(t.getText().trim());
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

**写法**　`ActionListener 名字 = 事件 -> 动作;`

**读这句**　`a.addActionListener(listener);`

**第1步**　先把箭头表达式保存为 ActionListener 类型的变量。再把同一个变量分别传给两个按钮，事件到来时由 getActionCommand 区分命令。

**第2步**　复选框的选中变化用 addItemListener，isSelected 读取变化后的状态。

**用在哪里**　按钮点击或文本框按回车可用 ActionListener，复选状态变化可用 ItemListener。一个监听器能注册到多个事件源，监听方法名要与事件类型匹配。

**示例**　S10_4_2.java

```java
import java.awt.event.ActionListener;
import javax.swing.JButton;
import javax.swing.JCheckBox;
import javax.swing.SwingUtilities;

public class S10_4_2 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            JButton a = new JButton("A"), b = new JButton("B");
            ActionListener listener = e -> System.out.println(e.getActionCommand());
            a.addActionListener(listener); b.addActionListener(listener);
            JCheckBox c = new JCheckBox("OK");
            c.addItemListener(e -> System.out.println(c.isSelected()));
            b.doClick(); c.setSelected(true);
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

**写法**　`new 适配器类() { public void 回调名(事件类型 e) { 处理 } }`

**读这句**　`p.addMouseListener(m);`

**第1步**　MouseAdapter 和 KeyAdapter 提供了默认方法，分别重写 mousePressed 与 keyPressed。用 addMouseListener 和 addKeyListener 把两个对象登记到面板。

**第2步**　鼠标事件用 getX 取得横坐标，键盘事件用 getKeyCode 与 VK_ESCAPE 比较。示例直接传入模拟事件。

**用在哪里**　鼠标按下用 MouseAdapter 的 mousePressed，键盘按下用 KeyAdapter 的 keyPressed。键盘事件需要组件可获得焦点并实际持有焦点。这里直接调用回调，用构造的事件检查逻辑。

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
                public void mousePressed(MouseEvent e) { System.out.println(e.getX()); }
            };
            KeyAdapter k = new KeyAdapter() {
                public void keyPressed(KeyEvent e) { System.out.println(e.getKeyCode() == KeyEvent.VK_ESCAPE); }
            };
            p.addMouseListener(m); p.addKeyListener(k);
            m.mousePressed(new MouseEvent(p, MouseEvent.MOUSE_PRESSED, 0, 0, 8, 9, 1, false));
            k.keyPressed(new KeyEvent(p, KeyEvent.KEY_PRESSED, 0, 0, KeyEvent.VK_ESCAPE, ' '));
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

**写法**　`protected void paintComponent(Graphics g) { super.paintComponent(g); 绘图; }`

**读这句**　`for (Point p : dots) g.fillOval(p.x, p.y, 4, 4);`

**第1步**　拖动时先用 getPoint 取坐标，add 保存，再用 repaint 请求重绘。绘图方法里先让父类画好背景。

**第2步**　冒号左侧 p 每次取一个保存的点。fillOval 前两项指定外接矩形左上角，后两项是宽高，宽高相同得到圆点。

**用在哪里**　绘图时把鼠标位置保存成数据，改变数据后调用 repaint。重写 paintComponent，先调用父类清理背景，再根据已保存的数据重画。拖动要注册鼠标移动监听器。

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
                    dots.add(e.getPoint());
                    repaint();
                }
            });
        }
        @Override protected void paintComponent(Graphics g) {
            super.paintComponent(g);
            for (Point p : dots) g.fillOval(p.x, p.y, 4, 4);
        }
    }
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            Pad p = new Pad();
            MouseEvent event = new MouseEvent(p, MouseEvent.MOUSE_DRAGGED, 0, 0, 5, 6, 0, false);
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
    private final ArrayList<Point> points=new ArrayList<>();
    DrawPanel(){
        addMouseMotionListener(new MouseMotionAdapter(){
            public void mouseDragged(MouseEvent e){
                points.add(e.getPoint());repaint();
            }
        });
        setFocusable(true);
        addKeyListener(new KeyAdapter(){
            public void keyPressed(KeyEvent e){
                if(e.getKeyCode()==KeyEvent.VK_ESCAPE){points.clear();repaint();}
            }
        });
        addMouseListener(new MouseAdapter(){
            public void mousePressed(MouseEvent e){requestFocusInWindow();}
        });
    }
    protected void paintComponent(Graphics g){
        super.paintComponent(g);
        for(Point p:points)g.fillOval(p.x,p.y,5,5);
    }
    public static void main(String[] args){
        SwingUtilities.invokeLater(()->{
            JFrame f=new JFrame("Draw / ESC clear");
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            f.add(new DrawPanel());f.setSize(400,300);f.setVisible(true);
        });
    }
}
```

<a id="sec10_5"></a>
## 10.5 高级组件 JTree 和 JTable

**写法**　`JTable 变量 = new JTable(行数, 列数);`

**读这句**　`JTable table = new JTable(2, 3);`

**第1步**　两个整数依次是初始行数和列数。JTree 则以一个根节点创建树，getModel().getRoot() 先取数据模型再取根。

**第2步**　两个控件各自交给 JScrollPane，再放进左右两格。getColumnCount() 读取列的数量。

**用在哪里**　树表达父子关系，表表达行列记录。先建立数据模型，再交给组件显示。内容较大时把组件包进 JScrollPane，放到对应面板。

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
            JTree tree = new JTree(new DefaultMutableTreeNode("Class"));
            JTable table = new JTable(2, 3);
            JPanel p = new JPanel(new GridLayout(1, 2));
            p.add(new JScrollPane(tree));
            p.add(new JScrollPane(table));
            System.out.println(tree.getModel().getRoot() + " " + table.getColumnCount());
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

**写法**　`父节点.add(new DefaultMutableTreeNode(子节点文字));`

**读这句**　`root.add(new DefaultMutableTreeNode("Java"));`

**第1步**　先创建名为 Java 的节点，再用 add 把它挂到 CS 下面。用根节点构造 JTree 就得到这层父子关系。

**第2步**　expandRow(0) 展开根，setSelectionRow(1) 选中下一行。事件处理器取出当前选中的节点，先判断是否为 null。

**用在哪里**　用 DefaultMutableTreeNode 创建节点，父节点调用 add 添加孩子，再把根交给 JTree。选择发生变化时，通过 getLastSelectedPathComponent 取得当前节点并检查 null。

**示例**　S10_5_1.java

```java
import javax.swing.JTree;
import javax.swing.SwingUtilities;
import javax.swing.tree.DefaultMutableTreeNode;

public class S10_5_1 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            DefaultMutableTreeNode root = new DefaultMutableTreeNode("CS");
            root.add(new DefaultMutableTreeNode("Java"));
            JTree tree = new JTree(root);
            tree.addTreeSelectionListener(e -> {
                Object n = tree.getLastSelectedPathComponent();
                if (n != null) System.out.println(n);
            });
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

**写法**　`表.setValueAt(新值, 行下标, 列下标);`

**读这句**　`t.setValueAt(90, 1, 1);`

**第1步**　Object[][] 中每组内层花括号是一行，String[] 保存列名。行和列分别从 0 开始数。

**第2步**　两个 1 指第二行第二列，即 An 的分数。getValueAt 读取时只传行和列。

**用在哪里**　JTable 显示二维数据，行列下标都从 0 开始。getValueAt(row,column) 返回 Object，setValueAt(value,row,column) 把新值放在第一个参数。

**示例**　S10_5_2.java

```java
import javax.swing.JTable;
import javax.swing.SwingUtilities;

public class S10_5_2 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            Object[][] rows = {{"Li", 80}, {"An", 75}};
            String[] cols = {"Name", "Score"};
            JTable t = new JTable(rows, cols);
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

**写法**　`模型.removeRow(表.convertRowIndexToModel(选中行));`

**读这句**　`if (row >= 0) m.removeRow(t.convertRowIndexToModel(row));`

**第1步**　getSelectedRow 返回界面选中行，未选时为 -1。先用 row >= 0 判断是否能删除。

**第2步**　按从内到外的顺序，把界面行号换成数据模型的行号，再从 m 删除。表格排序后这两个行号可能不同。

**用在哪里**　动态增删行用 DefaultTableModel。addRow 接收一行数据，removeRow 接收模型下标。getSelectedRow 在未选中时返回 -1，启用排序后还要把视图行号转换成模型行号。

**示例**　S10_5_3.java

```java
import javax.swing.JTable;
import javax.swing.SwingUtilities;
import javax.swing.table.DefaultTableModel;

public class S10_5_3 {
    public static void main(String[] args) throws Exception {
        SwingUtilities.invokeAndWait(() -> {
            DefaultTableModel m = new DefaultTableModel(new Object[]{"Name"}, 0);
            JTable t = new JTable(m);
            m.addRow(new Object[]{"Li"});
            m.addRow(new Object[]{"An"});
            t.setRowSelectionInterval(0, 0);
            int row = t.getSelectedRow();
            if (row >= 0) m.removeRow(t.convertRowIndexToModel(row));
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
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . ScoreGUI.java`；运行：`java ScoreGUI`。

```java
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
public class ScoreGUI {
    static void create(){
        JFrame f=new JFrame("Score");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        JTextField name=new JTextField(8),score=new JTextField(5);
        JButton add=new JButton("Add");JLabel status=new JLabel("Ready");
        JPanel top=new JPanel(new FlowLayout());
        top.add(new JLabel("Name"));top.add(name);top.add(new JLabel("Score"));top.add(score);top.add(add);
        DefaultTableModel model=new DefaultTableModel(new String[]{"Name","Score"},0){
            @Override public boolean isCellEditable(int row,int col){return false;}
        };
        add.addActionListener(e->{
            try{
                String n=name.getText().trim();int s=Integer.parseInt(score.getText().trim());
                if(n.isEmpty()||s<0||s>100){status.setText("INVALID");return;}
                model.addRow(new Object[]{n,s});status.setText("OK");
            }catch(NumberFormatException ex){status.setText("INVALID");}
        });
        f.add(top,BorderLayout.NORTH);
        f.add(new JScrollPane(new JTable(model)),BorderLayout.CENTER);
        f.add(status,BorderLayout.SOUTH);f.setSize(460,300);f.setLocationRelativeTo(null);f.setVisible(true);
    }
    public static void main(String[] args){SwingUtilities.invokeLater(ScoreGUI::create);}
}
```

**关键代码为什么这样写：** DefaultTableModel 管理行数据；尝试 parseInt 并捕获 NumberFormatException；setDefaultCloseOperation 保证关闭窗口退出。

**常见错误及修正：** 组件被覆盖通常是 BorderLayout 同一区加入两次；忘记 addActionListener 导致按钮没反应；直接调用监听器而非注册；JTable 不放 JScrollPane 时表头可能不显示。

<a id="sec10_6"></a>
## 10.6 GUI 程序设计实训任务

**写法**　`模型.addRow(new Object[]{一行中各列的值});`

**读这句**　`m.addRow(new Object[]{n});`

**第1步**　new Object[]{n} 建一个只有一项的对象数组。整数 n 自动包装成 Integer，外层 addRow 把数组当一整行加进去。

**第2步**　点击时先转整数，再判断范围。非法输入在到达 addRow 之前就进入 catch，所以第二次点击不会增加行数。

**用在哪里**　综合练习用输入框录入分数，监听器内先校验，再写模型并反馈状态。非法输入不能改变表中已有记录。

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
            DefaultTableModel m = new DefaultTableModel(new Object[]{"Score"}, 0);
            JTable table = new JTable(m);
            add.addActionListener(e -> {
                try {
                    int n = Integer.parseInt(input.getText().trim());
                    if (n < 0 || n > 100) throw new NumberFormatException();
                    m.addRow(new Object[]{n});
                } catch (NumberFormatException ex) {
                    System.out.println("INVALID");
                }
            });
            add.doClick(); input.setText("101"); add.doClick();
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

界面验收（需桌面环境）：
1. 选择 Ada 行点击 Delete，Ada 消失且状态 DELETED。
2. 不选择任何行点击 Delete，显示 NO SELECTION。

### 10-B 独立题：TreeGUI [CH10-04]
JTree 显示 Courses 根，Java、Math 两个子节点；点击节点后底部标签显示所选节点名；无选择 Ready。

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
public class Main { public static void main(String[] args) { System.out.println("OK"); } }
```

## T02 Scanner键盘输入

import java.util.Scanner; nextInt 与 nextLine 混用先清行尾

```java
Scanner in=new Scanner(System.in); int n=in.nextInt(); in.nextLine(); String line=in.nextLine();
```

## T03 格式化输出

import java.util.Locale; 替换变量

```java
System.out.printf(Locale.US,"%-10s %.2f%n",name,score);
```

## T04 标准类

按题添字段和访问器

```java
class Student { private String name; public String getName(){return name;} public void setName(String n){name=n;} }
```

## T05 构造方法

位于 Student 类中，不写返回类型

```java
Student(){this("Unknown");} Student(String name){this.name=name;}
```

## T06 创建和调用对象

构造器与参数匹配

```java
Student s=new Student("Lin"); System.out.println(s.getName());
```

## T07 继承与重写

父类定义 speak，访问权限不缩小

```java
class Dog extends Animal { @Override public void speak(){System.out.println("Woof");} }
```

## T08 抽象类

抽象类不可直接 new

```java
abstract class Shape { abstract double area(); } class Square extends Shape { double area(){return 4;} }
```

## T09 接口

实现方法 public

```java
interface Pay { int pay(); } class Worker implements Pay { public int pay(){return 100;} }
```

## T10 多态

编译类型 Pay，运行类型 Worker

```java
Pay p=new Worker(); System.out.println(p.pay());
```

## T11 自定义对象排序

假设 score 和 id 都是 int，成绩降序、同分学号升序。若 id 是字符串，次条件改用 a.id.compareTo(b.id)。

```java
list.sort((a, b) -> {
    int c = Integer.compare(b.score, a.score);
    return c != 0 ? c : Integer.compare(a.id, b.id);
});
```

## T12 字符串

返回新字符串

```java
String s=" Java "; s=s.trim().toLowerCase(Locale.ROOT); String[] a=s.split("\\s+");
```

## T13 ArrayList

import java.util.*，下标合法

```java
List<String> a=new ArrayList<>();a.add("x");a.set(0,"y");String v=a.get(0);a.remove(0);
```

## T14 Set去重

保持首次顺序

```java
Set<String> s=new LinkedHashSet<>();s.add("A");s.add("A");System.out.println(s.size());
```

## T15 Map统计

words 为单词数组

```java
Map<String,Integer> m=new TreeMap<>();for(String w:words)m.put(w,m.getOrDefault(w,0)+1);
```

## T16 集合遍历

遍历 Map 用 entrySet，遍历时删除列表元素见 6.7.5 的 Iterator.remove()。

```java
for(Map.Entry<String,Integer> e:m.entrySet())System.out.println(e.getKey()+":"+e.getValue());
```

## T17 Lambda

import java.util.function.Predicate

```java
Predicate<Integer> p=x->x>=60; System.out.println(p.test(80));
```

## T18 Stream

import java.util.stream.Collectors; 每次新建流

```java
List<Integer> res=list.stream().filter(x->x>=60).sorted().collect(Collectors.toList());
```

## T19 try-catch

s 为待解析字符串

```java
try { int n=Integer.parseInt(s); } catch(NumberFormatException e){System.out.println("INVALID");}
```

## T20 自定义异常

方法声明 throws BadScore，校验时 throw new BadScore("invalid")

```java
class BadScore extends Exception { BadScore(String s){super(s);} }
```

## T21 文本读取

分别导入 java.io.*、java.nio.file.* 和 java.nio.charset.StandardCharsets。下面三例要捕获 IOException 或在方法头声明 throws IOException。

```java
try(BufferedReader r=Files.newBufferedReader(Paths.get("a.txt"),StandardCharsets.UTF_8)){String line;while((line=r.readLine())!=null)System.out.println(line);}
```

## T22 文本写入

默认覆盖；追加用 CREATE,APPEND

```java
try(BufferedWriter w=Files.newBufferedWriter(Paths.get("out.txt"),StandardCharsets.UTF_8)){w.write("OK");w.newLine();}
```

## T23 文件复制

处理 IOException

```java
try(InputStream i=new FileInputStream("a.bin");OutputStream o=new FileOutputStream("b.bin")){byte[] b=new byte[1024];int n;while((n=i.read(b))!=-1)o.write(b,0,n);}
```

## T24 创建线程

方法声明 throws InterruptedException

```java
Thread t=new Thread(()->System.out.println("work"));t.start();t.join();
```

## T25 线程同步

多个线程共享同一实例

```java
class Counter { private int n; synchronized void add(){n++;} synchronized int get(){return n;} }
```

## T26 Swing窗口

import javax.swing.*

```java
SwingUtilities.invokeLater(()->{JFrame f=new JFrame("Demo");f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);f.setSize(400,300);f.setVisible(true);});
```

## T27 按钮事件

btn/label 先定义

```java
btn.addActionListener(e->label.setText("OK"));
```

## T28 读输入框

事件处理内

```java
try{int x=Integer.parseInt(field.getText().trim());label.setText(String.valueOf(x));}catch(NumberFormatException e){label.setText("INVALID");}
```

## T29 JTable

import javax.swing.table.DefaultTableModel; 删除前检查选中行

```java
DefaultTableModel model=new DefaultTableModel(new String[]{"Name","Score"},0);JTable t=new JTable(model);model.addRow(new Object[]{"Lin",90});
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
        final String id; String name; int score;
        Student(String i,String n,int s){id=i;name=n;score=s;}
        public String toString(){return id+" "+name+" "+score;}
    }
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        Map<String,Student> students=new TreeMap<>();
        while(in.hasNext()){
            String op=in.next();
            if(op.equals("END"))break;
            if(op.equals("ADD")){
                String id=in.next(),name=in.next();int score=in.nextInt();
                if(score<0||score>100){System.out.println("INVALID");continue;}
                students.put(id,new Student(id,name,score));
            } else if(op.equals("DEL")){
                System.out.println(students.remove(in.next())==null?"MISSING":"OK");
            } else if(op.equals("FIND")){
                Student s=students.get(in.next());
                System.out.println(s==null?"MISSING":s);
            } else if(op.equals("LIST")){
                for(Student s:students.values())System.out.println(s);
                if(students.isEmpty())System.out.println("EMPTY");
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
        String id; int score;
        Student(String i,int s){id=i;score=s;}
    }
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        int n=in.nextInt();
        List<Student> list=new ArrayList<>();
        for(int i=0;i<n;i++){
            String id=in.next();int score=in.nextInt();
            if(score>=0&&score<=100)list.add(new Student(id,score));
        }
        list.sort((a,b)->{
            int c=Integer.compare(b.score,a.score);
            return c!=0?c:a.id.compareTo(b.id);
        });
        for(Student s:list)System.out.println(s.id+" "+s.score);
        double avg=list.stream().mapToInt(s->s.score).average().orElse(0);
        System.out.printf(Locale.US,"average=%.2f%n",avg);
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
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        String file=in.nextLine();
        Map<String,Integer> counts=new TreeMap<>();
        int lines=0;
        try(BufferedReader r=Files.newBufferedReader(Paths.get(file),StandardCharsets.UTF_8)){
            String line;
            while((line=r.readLine())!=null){
                lines++;line=line.trim().toLowerCase(Locale.ROOT);
                if(line.isEmpty())continue;
                for(String w:line.split("\\s+"))
                    counts.put(w,counts.getOrDefault(w,0)+1);
            }
            try(PrintWriter w=new PrintWriter(Files.newBufferedWriter(
                    Paths.get("report.txt"),StandardCharsets.UTF_8))){
                for(Map.Entry<String,Integer> e:counts.entrySet()){
                    String s=e.getKey()+"="+e.getValue();
                    w.println(s);System.out.println(s);
                }
                w.println("lines="+lines);System.out.println("lines="+lines);
            }
        }catch(IOException ex){System.out.println("IO_ERROR");}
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
    interface Measurable { double area(); }
    abstract static class Shape implements Measurable {
        abstract String label();
    }
    static class Circle extends Shape {
        double r;Circle(double r){this.r=r;}
        public double area(){return Math.PI*r*r;}
        String label(){return "C";}
    }
    static class Rect extends Shape {
        double w,h;Rect(double w,double h){this.w=w;this.h=h;}
        public double area(){return w*h;}
        String label(){return "R";}
    }
    public static void main(String[] args){
        Scanner in=new Scanner(System.in).useLocale(Locale.US);
        int n=in.nextInt();List<Shape> list=new ArrayList<>();
        for(int i=0;i<n;i++){
            String type=in.next();double a=in.nextDouble();
            if(type.equals("C")){if(a>0)list.add(new Circle(a));}
            else {double b=in.nextDouble();if(a>0&&b>0)list.add(new Rect(a,b));}
        }
        double sum=0;
        for(Shape s:list){double a=s.area();sum+=a;
            System.out.printf(Locale.US,"%s %.2f%n",s.label(),a);}
        System.out.printf(Locale.US,"total=%.2f%n",sum);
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
        int next=1,capacity;
        Set<Integer> sold=new TreeSet<>();
        Office(int n){capacity=n;}
        synchronized boolean sell(){
            if(next>capacity)return false;
            sold.add(next++);
            return true;
        }
    }
    public static void main(String[] args) throws InterruptedException {
        Scanner in=new Scanner(System.in);int n=in.nextInt();
        if(n<0||n>10000){System.out.println("INVALID");return;}
        Office office=new Office(n);
        Runnable sale=()->{while(office.sell()){}};
        Thread a=new Thread(sale),b=new Thread(sale),c=new Thread(sale);
        a.start();b.start();c.start();a.join();b.join();c.join();
        System.out.println("sold="+office.sold.size());
        System.out.println("remaining="+(n-office.sold.size()));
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
    public static void main(String[] args){
        SwingUtilities.invokeLater(()->{
            JFrame f=new JFrame("Student table");
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            JTextField name=new JTextField(8),score=new JTextField(5);
            JButton add=new JButton("Add"),del=new JButton("Delete");
            JLabel msg=new JLabel("Ready");
            DefaultTableModel model=new DefaultTableModel(
                new String[]{"Name","Score"},0);
            JTable table=new JTable(model);
            table.setDefaultEditor(Object.class,null);
            JPanel top=new JPanel();
            top.add(name);top.add(score);top.add(add);top.add(del);
            add.addActionListener(e->{
                try {
                    String n=name.getText().trim();
                    int s=Integer.parseInt(score.getText().trim());
                    if(n.isEmpty()||s<0||s>100)throw new NumberFormatException();
                    model.addRow(new Object[]{n,s});msg.setText("OK");
                }catch(NumberFormatException ex){msg.setText("INVALID");}
            });
            del.addActionListener(e->{
                int row=table.getSelectedRow();
                if(row<0){msg.setText("SELECT ROW");return;}
                model.removeRow(table.convertRowIndexToModel(row));
                msg.setText("DELETED");
            });
            f.add(top,BorderLayout.NORTH);
            f.add(new JScrollPane(table),BorderLayout.CENTER);
            f.add(msg,BorderLayout.SOUTH);f.setSize(480,300);f.setVisible(true);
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

## 4-A StudentGrade [CH04-03]
**提示：** 把等级规则放进对象的 grade()，从高分往低分判断。

- 文件：[ch04/StudentGrade.java](ch04/StudentGrade.java)；工作目录：`ch04`；入口：`StudentGrade`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . StudentGrade.java`；运行：`java StudentGrade`。

```java
import java.util.Scanner;
public class StudentGrade {
    private final int score;
    StudentGrade(int score) { this.score=score; }
    String grade() { return score>=90?"A":score>=60?"B":"C"; }
    public static void main(String[] args) {
        Scanner in=new Scanner(System.in);
        if(!in.hasNextInt()){System.out.println("INVALID");return;}
        int s=in.nextInt();
        System.out.println(s<0||s>100?"INVALID":new StudentGrade(s).grade());
    }
}
```


## 4-B RectangleDemo [CH04-04]
**提示：** 先校验，再 new；面积 w*h，周长 2*(w+h)。

- 文件：[ch04/RectangleDemo.java](ch04/RectangleDemo.java)；工作目录：`ch04`；入口：`RectangleDemo`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . RectangleDemo.java`；运行：`java RectangleDemo`。

```java
import java.util.Scanner;
public class RectangleDemo {
    private final int w,h;
    RectangleDemo(int w,int h){this.w=w;this.h=h;}
    int area(){return w*h;}
    int perimeter(){return 2*(w+h);}
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        if(!in.hasNextInt()){System.out.println("INVALID");return;}
        int w=in.nextInt();
        if(!in.hasNextInt()){System.out.println("INVALID");return;}
        int h=in.nextInt();
        if(w<=0||h<=0||w>10000||h>10000){System.out.println("INVALID");return;}
        RectangleDemo r=new RectangleDemo(w,h);
        System.out.println(r.area()+" "+r.perimeter());
    }
}
```


## 5-A BonusDemo [CH05-03]
**提示：** 将工资算法拆成三个实现，main 选择后只调用一次 pay。

- 文件：[ch05/BonusDemo.java](ch05/BonusDemo.java)；工作目录：`ch05`；入口：`BonusDemo`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . BonusDemo.java`；运行：`java BonusDemo`。

```java
import java.util.Scanner;
public class BonusDemo {
    interface Pay { int pay(); }
    static class Fixed implements Pay {int n; Fixed(int n){this.n=n;} public int pay(){return n;}}
    static class Hourly implements Pay {int n; Hourly(int n){this.n=n;} public int pay(){return n*20;}}
    static class Bonus implements Pay {int n; Bonus(int n){this.n=n;} public int pay(){return n*30;}}
    public static void main(String[] args){
        Scanner s=new Scanner(System.in);
        if(!s.hasNext()){System.out.println("INVALID");return;}
        String t=s.next();
        if(!s.hasNextInt()){System.out.println("INVALID");return;}
        int n=s.nextInt(); Pay p;
        if(n<0||n>10000){System.out.println("INVALID");return;}
        if(t.equals("F"))p=new Fixed(n);
        else if(t.equals("H"))p=new Hourly(n);
        else if(t.equals("B"))p=new Bonus(n);
        else {System.out.println("INVALID");return;}
        System.out.println(p.pay());
    }
}
```


## 5-B ShapeDemo [CH05-04]
**提示：** 接口引用 Area a；两个实现分别保存尺寸，printf(Locale.US, "%.2f%n",...)。

- 文件：[ch05/ShapeDemo.java](ch05/ShapeDemo.java)；工作目录：`ch05`；入口：`ShapeDemo`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . ShapeDemo.java`；运行：`java ShapeDemo`。

```java
import java.util.*;
public class ShapeDemo {
    interface Area{double area();}
    static class Rect implements Area{double w,h;Rect(double w,double h){this.w=w;this.h=h;}public double area(){return w*h;}}
    static class Circle implements Area{double r;Circle(double r){this.r=r;}public double area(){return Math.PI*r*r;}}
    public static void main(String[] args){
        Scanner s=new Scanner(System.in).useLocale(Locale.US);
        if(!s.hasNext()){System.out.println("INVALID");return;}
        String t=s.next();
        if(!s.hasNextDouble()){System.out.println("INVALID");return;}
        double x=s.nextDouble();Area a;
        if(!(x>0)||!Double.isFinite(x)){System.out.println("INVALID");return;}
        if(t.equals("C"))a=new Circle(x);
        else if(t.equals("R")&&s.hasNextDouble()){double y=s.nextDouble();if(!(y>0)||!Double.isFinite(y)){System.out.println("INVALID");return;}a=new Rect(x,y);}
        else{System.out.println("INVALID");return;}
        System.out.printf(Locale.US,"%.2f%n",a.area());
    }
}
```


## 6-A WordRank [CH06-03]
**提示：** 把 entrySet 放入 ArrayList，Comparator 先比较频次再比较键。

- 文件：[ch06/WordRank.java](ch06/WordRank.java)；工作目录：`ch06`；入口：`WordRank`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . WordRank.java`；运行：`java WordRank`。

```java
import java.util.*;
public class WordRank {
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        String line=in.hasNextLine()?in.nextLine().trim().toLowerCase(Locale.ROOT):"";
        if(line.isEmpty()){System.out.println("EMPTY");return;}
        Map<String,Integer> m=new HashMap<>();
        for(String w:line.split("\\s+"))m.put(w,m.getOrDefault(w,0)+1);
        List<Map.Entry<String,Integer>> rows=new ArrayList<>(m.entrySet());
        rows.sort((a,b)->{int c=Integer.compare(b.getValue(),a.getValue());return c!=0?c:a.getKey().compareTo(b.getKey());});
        for(Map.Entry<String,Integer> e:rows)System.out.println(e.getKey()+"="+e.getValue());
    }
}
```


## 6-B UniqueWords [CH06-04]
**提示：** LinkedHashSet 保留首次插入顺序；分隔符在已有内容时追加。

- 文件：[ch06/UniqueWords.java](ch06/UniqueWords.java)；工作目录：`ch06`；入口：`UniqueWords`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . UniqueWords.java`；运行：`java UniqueWords`。

```java
import java.util.*;
public class UniqueWords {
    public static void main(String[] args){
        Scanner s=new Scanner(System.in);
        String line=s.hasNextLine()?s.nextLine().trim():"";
        if(line.isEmpty()){System.out.println("EMPTY");return;}
        Set<String> unique=new LinkedHashSet<>(Arrays.asList(line.split("\\s+")));
        StringBuffer b=new StringBuffer();
        for(String w:unique){if(b.length()>0)b.append(',');b.append(w);}
        System.out.println(b.toString());
    }
}
```


## 7-A BatchScore [CH07-02]
**提示：** try/catch 放入循环体；每个 token 独立处理。

- 文件：[ch07/BatchScore.java](ch07/BatchScore.java)；工作目录：`ch07`；入口：`BatchScore`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . BatchScore.java`；运行：`java BatchScore`。

```java
import java.util.Scanner;
public class BatchScore {
    static class RangeException extends Exception {}
    static int check(int x)throws RangeException{if(x<0||x>100)throw new RangeException();return x;}
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        String line=in.hasNextLine()?in.nextLine().trim():"";
        if(line.isEmpty())return;
        for(String t:line.split("\\s+")){
            try{System.out.println("OK "+check(Integer.parseInt(t)));}
            catch(NumberFormatException e){System.out.println("FORMAT");}
            catch(RangeException e){System.out.println("RANGE");}
        }
    }
}
```


## 7-B DivideCheck [CH07-03]
**提示：** 检查 token 数和 parseInt；divide 抛 ZeroException。

- 文件：[ch07/DivideCheck.java](ch07/DivideCheck.java)；工作目录：`ch07`；入口：`DivideCheck`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . DivideCheck.java`；运行：`java DivideCheck`。

```java
import java.util.Scanner;
public class DivideCheck {
    static class ZeroException extends Exception {}
    static int divide(int a,int b)throws ZeroException{if(b==0)throw new ZeroException();return a/b;}
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        String line=in.hasNextLine()?in.nextLine().trim():"";
        String[] p=line.split("\\s+");
        try{
            if(p.length!=2)throw new NumberFormatException();
            System.out.println(divide(Integer.parseInt(p[0]),Integer.parseInt(p[1])));
        }catch(NumberFormatException e){System.out.println("FORMAT");}
        catch(ZeroException e){System.out.println("ZERO");}
    }
}
```


## 8-A FileReport [CH08-03]
**提示：** 先读完关闭 reader，后开 writer；输入无效不创建报告。

- 文件：[ch08/FileReport.java](ch08/FileReport.java)；工作目录：`ch08`；入口：`FileReport`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . FileReport.java`；运行：`java FileReport`。

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.Scanner;
public class FileReport {
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        if(!in.hasNextLine()){System.out.println("IO_ERROR");return;}
        int count=0,bad=0;long sum=0;
        try{
            try(BufferedReader br=Files.newBufferedReader(Paths.get(in.nextLine()),StandardCharsets.UTF_8)){
                String s;while((s=br.readLine())!=null){
                    s=s.trim();if(s.isEmpty())continue;
                    try{int x=Integer.parseInt(s);if(x<0||x>100)bad++;else{count++;sum+=x;}}
                    catch(NumberFormatException e){bad++;}
                }
            }
            String result="count="+count+" sum="+sum+" bad="+bad;
            try(BufferedWriter w=Files.newBufferedWriter(Paths.get("data/report.txt"),StandardCharsets.UTF_8)){w.write(result);w.newLine();}
            System.out.println(result);
        }catch(IOException|InvalidPathException e){System.out.println("IO_ERROR");}
    }
}
```


## 8-B ByteCopy [CH08-04]
**提示：** Files.isSameFile 防止同一现有文件；每次写 buf[0,n)，累计实际字节数。

- 文件：[ch08/ByteCopy.java](ch08/ByteCopy.java)；工作目录：`ch08`；入口：`ByteCopy`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . ByteCopy.java`；运行：`java ByteCopy`。

```java
import java.io.*;
import java.nio.file.*;
import java.util.Scanner;
public class ByteCopy {
    public static void main(String[] args){
        Scanner s=new Scanner(System.in);
        if(!s.hasNextLine()){System.out.println("IO_ERROR");return;}
        try{
            Path a=Paths.get(s.nextLine()),b=Paths.get("data/copied.bin");
            if(Files.exists(b)&&Files.isSameFile(a,b)){System.out.println("IO_ERROR");return;}
            long total=0;
            try(InputStream in=new FileInputStream(a.toFile());OutputStream out=new FileOutputStream(b.toFile())){
                byte[] buf=new byte[4096];int n;
                while((n=in.read(buf))!=-1){out.write(buf,0,n);total+=n;}
            }
            System.out.println("BYTES="+total);
        }catch(IOException|InvalidPathException e){System.out.println("IO_ERROR");}
    }
}
```


## 9-A ThreeCounter [CH09-03]
**提示：** 用 Thread[] 存线程，先全部 start 再 join；加 2 也需要同步。

- 文件：[ch09/ThreeCounter.java](ch09/ThreeCounter.java)；工作目录：`ch09`；入口：`ThreeCounter`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . ThreeCounter.java`；运行：`java ThreeCounter`。

```java
import java.util.Scanner;
public class ThreeCounter {
    static class Counter{private int value; synchronized void add(){value+=2;} synchronized int get(){return value;}}
    public static void main(String[] args)throws InterruptedException{
        Scanner s=new Scanner(System.in);
        if(!s.hasNextInt()){System.out.println("INVALID");return;}
        int n=s.nextInt();if(n<0||n>100000){System.out.println("INVALID");return;}
        Counter c=new Counter();Thread[] ts=new Thread[3];
        for(int i=0;i<ts.length;i++){ts[i]=new Thread(()->{for(int j=0;j<n;j++)c.add();});ts[i].start();}
        for(Thread t:ts)t.join();
        System.out.println(c.get());
    }
}
```


## 9-B TicketDemo [CH09-04]
**提示：** synchronized sale() 里先判断余票再减；两个线程共享 TicketOffice，主线程 join。

- 文件：[ch09/TicketDemo.java](ch09/TicketDemo.java)；工作目录：`ch09`；入口：`TicketDemo`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . TicketDemo.java`；运行：`java TicketDemo`。

```java
import java.util.Scanner;
public class TicketDemo {
    static class Office{
        private int left,sold;
        Office(int n){left=n;}
        synchronized boolean sale(){if(left==0)return false;left--;sold++;return true;}
        synchronized String summary(){return "sold="+sold+" left="+left;}
    }
    public static void main(String[] args)throws InterruptedException{
        Scanner s=new Scanner(System.in);
        if(!s.hasNextInt()){System.out.println("INVALID");return;}
        int n=s.nextInt();if(n<0||n>1000){System.out.println("INVALID");return;}
        Office o=new Office(n);Runnable task=()->{while(o.sale()){}};
        Thread a=new Thread(task),b=new Thread(task);
        a.start();b.start();a.join();b.join();System.out.println(o.summary());
    }
}
```


## 10-A DeleteGUI [CH10-03]
**提示：** table.getSelectedRow 返回视图索引；无排序时和模型一致，转换后 model.removeRow。

- 文件：[ch10/DeleteGUI.java](ch10/DeleteGUI.java)；工作目录：`ch10`；入口：`DeleteGUI`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . DeleteGUI.java`；运行：`java DeleteGUI`。

```java
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
public class DeleteGUI {
    static void create(){
        JFrame f=new JFrame("Delete");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        DefaultTableModel m=new DefaultTableModel(new Object[][]{{"Ada",80},{"Bob",90}},new String[]{"Name","Score"}){public boolean isCellEditable(int r,int c){return false;}};
        JTable table=new JTable(m);JButton del=new JButton("Delete");JLabel status=new JLabel("Ready");
        del.addActionListener(e->{int r=table.getSelectedRow();if(r<0)status.setText("NO SELECTION");else{m.removeRow(table.convertRowIndexToModel(r));status.setText("DELETED");}});
        f.add(new JScrollPane(table),BorderLayout.CENTER);f.add(del,BorderLayout.NORTH);f.add(status,BorderLayout.SOUTH);
        f.setSize(360,260);f.setVisible(true);
    }
    public static void main(String[] args){SwingUtilities.invokeLater(DeleteGUI::create);}
}
```


## 10-B TreeGUI [CH10-04]
**提示：** DefaultMutableTreeNode 构造树；TreeSelectionListener 从 getLastSelectedPathComponent 取节点。

- 文件：[ch10/TreeGUI.java](ch10/TreeGUI.java)；工作目录：`ch10`；入口：`TreeGUI`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . TreeGUI.java`；运行：`java TreeGUI`。

```java
import javax.swing.*;
import javax.swing.tree.DefaultMutableTreeNode;
import java.awt.*;
public class TreeGUI {
    static void create(){
        JFrame f=new JFrame("Courses");
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        DefaultMutableTreeNode root=new DefaultMutableTreeNode("Courses");
        root.add(new DefaultMutableTreeNode("Java"));root.add(new DefaultMutableTreeNode("Math"));
        JTree tree=new JTree(root);JLabel status=new JLabel("Ready");
        tree.addTreeSelectionListener(e->{Object n=tree.getLastSelectedPathComponent();status.setText(n==null?"Ready":n.toString());});
        f.add(new JScrollPane(tree),BorderLayout.CENTER);f.add(status,BorderLayout.SOUTH);f.setSize(300,240);f.setVisible(true);
    }
    public static void main(String[] args){SwingUtilities.invokeLater(TreeGUI::create);}
}
```


<a id="mockanswers"></a>
# 附录 B 模拟题参考答案

## M1 MockBasic [MOCK-01]
**分步评分：** 接口 5；类封装 5；字符串规范化 4；Map 去重与排序 6；输出和边界 5。

- 文件：[mock/MockBasic.java](mock/MockBasic.java)；工作目录：`mock`；入口：`MockBasic`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . MockBasic.java`；运行：`java MockBasic`。

```java
import java.util.*;
public class MockBasic {
    interface Result{String status();}
    static class Student implements Result{
        private final int score;
        Student(int score){this.score=score;}
        public String status(){return score>=60?"PASS":"FAIL";}
        int score(){return score;}
    }
    public static void main(String[] args){
        Scanner s=new Scanner(System.in);
        int n=s.nextInt();
        Map<String,Student> m=new TreeMap<>();
        for(int i=0;i<n;i++){
            String name=s.next().toLowerCase(Locale.ROOT);int x=s.nextInt();
            if(x>=0&&x<=100)m.put(name,new Student(x));
        }
        if(m.isEmpty())System.out.println("EMPTY");
        for(Map.Entry<String,Student> e:m.entrySet()){
            Student st=e.getValue();
            System.out.println(e.getKey()+":"+st.score()+":"+st.status());
        }
    }
}
```


## M2 MockFile [MOCK-02]
**分步评分：** 打开关闭文件 8；解析和校验 10；自定义异常和逐行处理 7；集合累计 8；排序格式与边界 7。

- 文件：[mock/MockFile.java](mock/MockFile.java)；工作目录：`mock`；入口：`MockFile`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . MockFile.java`；运行：`java MockFile`。

```java
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
public class MockFile {
    static class BadRecord extends Exception {}
    static class Stats{int count;long sum;void add(int score){count++;sum+=score;}}
    static void add(String line,Map<String,Stats> map)throws BadRecord{
        String[] p=line.split(",",-1);
        if(p.length!=2||p[0].trim().isEmpty())throw new BadRecord();
        int score;
        try{score=Integer.parseInt(p[1].trim());}catch(NumberFormatException e){throw new BadRecord();}
        if(score<0||score>100)throw new BadRecord();
        String name=p[0].trim();
        Stats st=map.get(name);
        if(st==null){st=new Stats();map.put(name,st);}
        st.add(score);
    }
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);Map<String,Stats> map=new TreeMap<>();
        if(!in.hasNextLine()){System.out.println("IO_ERROR");return;}
        int bad=0;
        try(BufferedReader br=Files.newBufferedReader(Paths.get(in.nextLine()),StandardCharsets.UTF_8)){
            String line;
            while((line=br.readLine())!=null){
                if(line.trim().isEmpty())continue;
                try{add(line,map);}catch(BadRecord e){bad++;}
            }
            for(Map.Entry<String,Stats> e:map.entrySet()){
                Stats st=e.getValue();System.out.println(e.getKey()+" "+st.count+" "+st.sum);
            }
            System.out.println("bad="+bad);
        }catch(IOException|InvalidPathException e){System.out.println("IO_ERROR");}
    }
}
```


## M3 MockThread [MOCK-03]
**分步评分：** 线程创建 4；共享实例和同步 6；start、join 3；边界 2。

- 文件：[mock/MockThread.java](mock/MockThread.java)；工作目录：`mock`；入口：`MockThread`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . MockThread.java`；运行：`java MockThread`。

```java
import java.util.Scanner;
public class MockThread {
    static class Acc{private int v;synchronized void add(){v++;}synchronized int get(){return v;}}
    public static void main(String[] args)throws InterruptedException{
        Scanner s=new Scanner(System.in);
        if(!s.hasNextInt()){System.out.println("INVALID");return;}
        int n=s.nextInt();if(n<0||n>10000){System.out.println("INVALID");return;}
        Acc acc=new Acc();Runnable task=()->{for(int i=0;i<n;i++)acc.add();};
        Thread a=new Thread(task),b=new Thread(task);
        a.start();b.start();a.join();b.join();System.out.println("total="+acc.get());
    }
}
```


## M4 MockGUI [MOCK-04]
**分步评分：** 组件布局 6；注册监听器 5；计算校验 6；EDT 和关闭 3。

- 文件：[mock/MockGUI.java](mock/MockGUI.java)；工作目录：`mock`；入口：`MockGUI`。
- import：完整源码顶部已列出所需导入（无 import 时无需额外类库）。
- 编译：`javac -encoding UTF-8 -d . MockGUI.java`；运行：`java MockGUI`。

```java
import javax.swing.*;
import java.awt.*;
public class MockGUI {
    static void create(){
        JFrame f=new JFrame("Square");f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        JTextField field=new JTextField(10);JButton b=new JButton("Square");JLabel label=new JLabel("Ready");
        JPanel p=new JPanel(new FlowLayout());p.add(field);p.add(b);p.add(label);
        b.addActionListener(e->{try{int n=Integer.parseInt(field.getText().trim());label.setText(n<-10000||n>10000?"INVALID":String.valueOf(n*n));}catch(NumberFormatException ex){label.setText("INVALID");}});
        f.add(p);f.pack();f.setLocationRelativeTo(null);f.setVisible(true);
    }
    public static void main(String[] args){SwingUtilities.invokeLater(MockGUI::create);}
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
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);int n=in.nextInt();
        Map<String,Integer> m=new HashMap<>();
        for(int i=0;i<n;i++){
            String id=in.next();int s=in.nextInt();
            if(s>=0&&s<=100)m.put(id,s);
        }
        List<Map.Entry<String,Integer>> a=new ArrayList<>(m.entrySet());
        a.sort((x,y)->{
            int c=Integer.compare(y.getValue(),x.getValue());
            return c!=0?c:x.getKey().compareTo(y.getKey());
        });
        for(Map.Entry<String,Integer> e:a)
            System.out.println(e.getKey()+" "+e.getValue());
        if(a.isEmpty())System.out.println("EMPTY");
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
    static class InvalidLine extends Exception {}
    static int parse(String s) throws InvalidLine {
        try{
            int n=Integer.parseInt(s.trim());
            if(n<0||n>100)throw new InvalidLine();
            return n;
        }catch(NumberFormatException ex){throw new InvalidLine();}
    }
    public static void main(String[] args){
        Scanner in=new Scanner(System.in);
        int max=-1,bad=0,count=0;
        try(BufferedReader r=Files.newBufferedReader(
                Paths.get(in.nextLine()),StandardCharsets.UTF_8)){
            String line;
            while((line=r.readLine())!=null){
                if(line.trim().isEmpty())continue;
                try{int n=parse(line);max=Math.max(max,n);count++;}
                catch(InvalidLine ex){bad++;}
            }
            System.out.println("max="+(count==0?"EMPTY":max));
            System.out.println("bad="+bad);
        }catch(IOException ex){System.out.println("IO_ERROR");}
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
        synchronized void add(int x){total+=x;}
    }
    public static void main(String[] args) throws InterruptedException{
        Scanner in=new Scanner(System.in);int n=in.nextInt();
        if(n<0||n>100000){System.out.println("INVALID");return;}
        Sum sum=new Sum();
        Thread odd=new Thread(()->{for(int i=1;i<=n;i+=2)sum.add(i);});
        Thread even=new Thread(()->{for(int i=2;i<=n;i+=2)sum.add(i);});
        odd.start();even.start();odd.join();even.join();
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
    public static void main(String[] args){
        SwingUtilities.invokeLater(()->{
            JFrame f=new JFrame("Sum");
            f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
            JTextField a=new JTextField(6),b=new JTextField(6);
            JButton btn=new JButton("Add");JLabel label=new JLabel("Ready");
            JPanel p=new JPanel(new FlowLayout());
            p.add(a);p.add(b);p.add(btn);p.add(label);
            btn.addActionListener(e->{
                try{
                    int x=Integer.parseInt(a.getText().trim());
                    int y=Integer.parseInt(b.getText().trim());
                    label.setText(String.valueOf((long)x+y));
                }catch(NumberFormatException ex){label.setText("INVALID");}
            });
            f.add(p);f.setSize(460,120);f.setVisible(true);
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
