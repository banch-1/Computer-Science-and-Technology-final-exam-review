# 《Java 程序设计（第 3 版）》第 4–10 章期末上机复习手册

适用：计算机科学与技术大二；Java 8 标准库兼容；Windows。所有题目均为自编，不代表教材原题、往年试题或真实考试评分规则。

## 使用说明

复习路线：先查范围表 → 每章阅读概念和语法 → 不看答案写例题 → 运行样例与边界 → 独立完成练习 → 综合题和模拟卷计时。

遇到陌生题目先按专题 E 关键词找到模板，再看相应章节的完整案例；报错按专题 D 从第一条错误定位。所有代码案例均配真实源码，运行以 JDK 8 为基线。

重点标记来自照片；【必会代码】及推荐训练强度则是助教建议。非老师标记不可视为必考预测。

## 1. 考试范围逐行核对表

已核对本地五张目录原图。章名圈字是复习提示，不是整章重点；未标记均保留。下表重点子节继承父节标记；页码看不到时如实注明。仅排除五个有明确独立划线的主题；5.8.4 不讲可能依赖已排除主题的教材案例，另练泛型、枚举、注解。

### 第 4 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| 4.1 | 面向对象基础 | 51 | ★★【常规】 | 未见明确标记 |
| 4.2 | 类和对象初探 | 52 | ★★【常规】 | 未见明确标记 |
| 4.3 | 定义类 | 53 | ★★【常规】 | 未见明确标记 |
| 4.3.1 | 定义成员变量 | 54 | ★★【常规】 | 未见明确标记 |
| 4.3.2 | 定义成员方法 | 54 | ★★【常规】 | 未见明确标记 |
| 4.3.3 | 方法重载 | 55 | ★★【常规】 | 未见明确标记 |
| 4.4 | 对象 | 56 | ★★【常规】 | 未见明确标记 |
| 4.4.1 | 实例化对象 | 56 | ★★【常规】 | 未见明确标记 |
| 4.4.2 | 初始化对象 | 57 | ★★【常规】 | 未见明确标记 |
| 4.4.3 | 使用对象 | 58 | ★★【常规】 | 未见明确标记 |
| 4.4.4 | 使用静态变量和方法 | 59 | ★★【常规】 | 未见明确标记 |
| 4.4.5 | 清除对象 | 61 | ×【不考】 | 独立斜划线 |
| 4.4.6 | 应用程序与命令行参数 | 62 | ×【不考】 | 独立斜划线 |
| 4.4.7 | 实用案例 | 63 | ？【标记存疑】 | 4.4.6 收笔碰到本行，保留 |
| 4.5 | 包 | 64 | ★★【常规】 | 未见明确标记 |
| 4.5.1 | 包的定义 | 65 | ★★【常规】 | 未见明确标记 |
| 4.5.2 | 包的引入 | 65 | ★★【常规】 | 未见明确标记 |
| 4.5.3 | 模块 | 66 | ×【不考】 | 独立斜划线 |
| 4.6 | 类及成员修饰符 | 67 | ★★【常规】 | 未见明确标记 |
| 4.7 | 类和对象实训任务 | 69 | ★★【常规】 | 未见明确标记 |

### 第 5 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| 5.1 | 继承使用初探 | 74 | ★★【常规】 | 未见明确标记 |
| 5.2 | 类的继承 | 75 | ★★【常规】 | 未见明确标记 |
| 5.2.1 | 继承的实现 | 75 | ★★【常规】 | 未见明确标记 |
| 5.2.2 | 继承与重写 | 77 | ★★【常规】 | 未见明确标记 |
| 5.2.3 | 继承与类型转换 | 79 | ★★【常规】 | 未见明确标记 |
| 5.2.4 | 实用案例 | 80 | ★★【常规】 | 未见明确标记 |
| 5.3 | 多态 | 81 | ★★【常规】 | 未见明确标记 |
| 5.3.1 | 多态性的概念 | 81 | ★★【常规】 | 未见明确标记 |
| 5.3.2 | 实用案例 | 83 | ★★【常规】 | 未见明确标记 |
| 5.4 | 抽象类与抽象方法 | 83 | ★★【常规】 | 未见明确标记 |
| 5.4.1 | 定义抽象类及实现抽象方法 | 83 | ★★【常规】 | 未见明确标记 |
| 5.4.2 | 实用案例 | 84 | ★★【常规】 | 5.5 勾的收笔，不是划除 |
| 5.5 | 接口 | 85 | ★★★【重点】 | 明显勾选 |
| 5.5.1 | 接口定义 | 85 | ★★★【重点】 | 继承接口节重点 |
| 5.5.2 | 接口实现 | 86 | ★★★【重点】 | 继承接口节重点 |
| 5.5.3 | 接口中的默认方法和静态方法 | 87 | ★★★【重点】 | 继承接口节重点 |
| 5.5.4 | Comparable 与 Comparator 接口 | 88 | ★★★【重点】 | 明显横线及交叠勾；保留 |
| 5.5.5 | 实用案例 | 90 | ？【标记存疑】 | 5.5.4 下方交叠笔迹，保留 |
| 5.6 | 内部类 | 92 | ★★【常规】 | 未见明确标记 |
| 5.6.1 | 成员内部类 | 92 | ★★【常规】 | 未见明确标记 |
| 5.6.2 | 局部内部类 | 92 | ★★【常规】 | 未见明确标记 |
| 5.6.3 | 静态内部类（嵌套类） | 93 | ★★【常规】 | 未见明确标记 |
| 5.6.4 | 匿名（内部）类 | 93 | ★★【常规】 | 未见明确标记 |
| 5.6.5 | 实用案例 | 94 | ★★【常规】 | 未见明确标记 |
| 5.7 | Lambda 表达式 | 95 | ★★【常规】 | 未见明确标记 |
| 5.7.1 | 初识作用 | 95 | ★★【常规】 | 未见明确标记 |
| 5.7.2 | Lambda 表达式定义 | 95 | ★★【常规】 | 未见明确标记 |
| 5.7.3 | 函数式接口 | 95 | ★★【常规】 | 未见明确标记 |
| 5.7.4 | 预定义函数式接口 | 97 | ★★【常规】 | 未见明确标记 |
| 5.7.5 | 双冒号运算 | 99 | ★★【常规】 | 未见明确标记 |
| 5.7.6 | 实用案例 | 100 | ★★【常规】 | 未见明确标记 |
| 5.8 | Java 类的高级特性 | 100 | ★★【常规】 | 未见明确标记 |
| 5.8.1 | 泛型 | 100 | ★★【常规】 | 未见明确标记 |
| 5.8.2 | Java 类加载机制 | 104 | ×【不考】 | 独立粗斜线 |
| 5.8.3 | Java 反射机制 | 104 | ×【不考】 | 独立粗斜线 |
| 5.8.4 | 实用案例 | 109 | ？【标记存疑】 | 多线尾部覆盖，案例主题未见；仅保留通用高级特性练习 |
| 5.8.5 | 枚举类型 | 112 | ★★【常规】 | 未见明确标记 |
| 5.8.6 | Java 注解 | 113 | ★★【常规】 | 未见明确标记 |
| 5.9 | 继承与高级特性实训任务 | 116 | ★★【常规】 | 未见明确标记 |

### 第 6 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| 6.1 | 简介 | 121 | ★★【常规】 | 未见明确标记 |
| 6.2 | 字符串类 | 121 | ★★★【重点】 | 明显勾选 |
| 6.2.1 | String 类 | 122 | ★★★【重点】 | 继承字符串节重点 |
| 6.2.2 | StringBuffer 类 | 126 | ★★★【重点】 | 独立下划线 |
| 6.2.3 | 正则表达式 | 127 | ★★★【重点】 | 继承字符串节重点 |
| 6.2.4 | 实用案例：使用正则表达式检查 IP 地址 | 130 | ★★★【重点】 | 继承字符串节重点 |
| 6.3 | 数据类型包装器类 | 131 | ★★【常规】 | 未见明确标记 |
| 6.3.1 | 整型包装器类 | 131 | ★★【常规】 | 未见明确标记 |
| 6.3.2 | 实用案例：字符串和数字的相互转换 | 132 | ★★【常规】 | 未见明确标记 |
| 6.4 | System 类的使用 | 133 | ★★【常规】 | 未见明确标记 |
| 6.4.1 | 记录程序执行的时间 | 133 | ★★【常规】 | 未见明确标记 |
| 6.4.2 | 复制数组 | 133 | ★★【常规】 | 未见明确标记 |
| 6.5 | Math 和 Random 类的使用 | 134 | ★★【常规】 | 未见明确标记 |
| 6.5.1 | Math 类 | 134 | ★★【常规】 | 未见明确标记 |
| 6.5.2 | Random 类 | 135 | ★★【常规】 | 未见明确标记 |
| 6.5.3 | 实用案例：随机生成字符数组并排序 | 136 | ★★【常规】 | 未见明确标记 |
| 6.6 | 日期时间实用工具类 | 136 | ★★【常规】 | 未见明确标记 |
| 6.6.1 | Date 与 LocalDateTime 类 | 136 | ★★【常规】 | 未见明确标记 |
| 6.6.2 | 实用案例：日期的格式化 | 138 | ★★【常规】 | 6.7 勾尾，不判重点或不考 |
| 6.7 | Java 集合类 | 139 | ★★★【重点】 | 明显勾选 |
| 6.7.1 | 集合接口 | 139 | ★★★【重点】 | 继承集合节重点 |
| 6.7.2 | 实现 List 接口的类 | 141 | ★★★【重点】 | 继承集合节重点 |
| 6.7.3 | 实现 Set 接口的类 | 142 | ★★★【重点】 | 继承集合节重点 |
| 6.7.4 | 实现 Queue 接口的类 | 144 | ★★★【重点】 | 继承集合节重点 |
| 6.7.5 | 通过迭代接口访问集合类 | 145 | ★★★【重点】 | 继承集合节重点 |
| 6.7.6 | 映射接口 | 147 | ★★★【重点】 | 继承集合节重点 |
| 6.7.7 | 实现 Map 接口的类 | 148 | ★★★【重点】 | 继承集合节重点 |
| 6.7.8 | 比较与排序 | 151 | ★★★【重点】 | 继承集合节重点；旁注含“比较与排…”但未完整 |
| 6.7.9 | 实用案例：学生成绩检索和排序 | 153 | ★★★【重点】 | 继承集合节重点 |
| 6.8 | Stream 的使用 | 154 | ★★【常规】 | 未见明确标记 |
| 6.8.1 | 创建 Stream | 154 | ★★【常规】 | 未见明确标记 |
| 6.8.2 | 中间操作 | 155 | ★★【常规】 | 未见明确标记 |
| 6.8.3 | 终结操作 | 156 | ★★【常规】 | 未见明确标记 |
| 6.8.4 | 实用案例：使用 Stream 处理成绩 | 157 | ★★【常规】 | 未见明确标记 |
| 6.9 | 标准类实训任务 | 159 | ★★【常规】 | 未见明确标记 |

### 第 7 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| 7.1 | 为什么需要异常处理 | 165 | ★★【常规】 | 未见明确标记 |
| 7.2 | 异常概述 | 168 | ★★【常规】 | 未见明确标记 |
| 7.2.1 | 什么是异常 | 168 | ★★【常规】 | 未见明确标记 |
| 7.2.2 | 异常处理带来的好处 | 169 | ★★【常规】 | 未见明确标记 |
| 7.3 | 异常处理机制 | 171 | ★★【常规】 | 未见明确标记 |
| 7.3.1 | Java 的异常处理机制 | 171 | ★★【常规】 | 未见明确标记 |
| 7.3.2 | 异常类的类层次 | 173 | ★★【常规】 | 未见明确标记 |
| 7.3.3 | 异常的处理 | 176 | ★★【常规】 | 未见明确标记 |
| 7.3.4 | 实用案例：找出数据文件中的最大值 | 照片边缘 | ★★【常规】 | 未见明确标记 |
| 7.4 | 自定义异常类 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 7.5 | 异常处理实训任务 | 照片裁切 | ★★【常规】 | 未见明确标记 |

### 第 8 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| 8.1 | 流的作用 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 8.2 | 流的划分 | 照片裁切 | ★★★【重点】 | 括号起点 |
| 8.3 | 标准输入输出流 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.3.1 | 标准输入 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.3.2 | Scanner 类封装标准输入流 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.3.3 | 标准输出和格式化输出 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.3.4 | 实用案例：数据的格式化输出 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.4 | 字节流使用 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.4.1 | File 类 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.4.2 | 文件字节流 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.4.3 | 字节过滤流 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.4.4 | 实用案例：文件加密解密 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.5 | 字符流使用 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.5.1 | 字节流向字符流的转化 | 照片裁切 | ★★★【重点】 | 括号内 |
| 8.5.2 | 读写文本文件 | 照片裁切 | ★★★【重点】 | 括号弯曲收笔 |
| 8.5.3 | 实用案例：文本替换 | 照片裁切 | ？【标记存疑】 | 长尾经过，重点边界存疑 |
| 8.6 | 高级流处理 | 照片裁切 | ？【标记存疑】 | 长尾延至节名，保留 |
| 8.6.1 | Path 和 Files 的使用 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 8.6.2 | 使用通道和缓冲区读写文件 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 8.6.3 | 实用案例：文件夹的深度复制 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 8.7 | 串行化 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 8.7.1 | 串行化的概念 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 8.7.2 | 实用案例：串行化学生对象 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 8.8 | 输入输出处理实训任务 | 照片裁切 | ★★【常规】 | 未见明确标记 |

### 第 9 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| 9.1 | 为什么使用多线程 | 211 | ★★【常规】 | 未见明确标记 |
| 9.2 | 线程的概念 | 211 | ★★【常规】 | 未见明确标记 |
| 9.3 | 线程的创建 | 212 | ★★【常规】 | 未见明确标记 |
| 9.3.1 | 继承 Thread 创建线程 | 212 | ★★【常规】 | 未见明确标记 |
| 9.3.2 | 实现接口 Runnable 创建线程 | 213 | ★★【常规】 | 未见明确标记 |
| 9.3.3 | 使用 Timer 创建线程 | 214 | ★★【常规】 | 未见明确标记 |
| 9.3.4 | 实用案例：使用线程池创建线程 | 216 | ★★【常规】 | 未见明确标记 |
| 9.4 | 线程的生命周期及调度 | 219 | ★★【常规】 | 未见明确标记 |
| 9.4.1 | 线程生命周期 | 219 | ★★【常规】 | 未见明确标记 |
| 9.4.2 | 线程调度和优先级 | 219 | ★★【常规】 | 未见明确标记 |
| 9.4.3 | 线程的终止 | 221 | ★★【常规】 | 未见明确标记 |
| 9.4.4 | 实用案例：周期性检测中断结束线程 | 222 | ★★【常规】 | 未见明确标记 |
| 9.5 | 多线程互斥与同步 | 223 | ★★【常规】 | 未见明确标记 |
| 9.5.1 | 线程的互斥 | 223 | ★★【常规】 | 未见明确标记 |
| 9.5.2 | 线程的同步 | 226 | ★★【常规】 | 未见明确标记 |
| 9.5.3 | 实用案例：使用显式锁实现多线程互斥 | 229 | ★★【常规】 | 未见明确标记 |
| 9.6 | 多线程实训任务 | 230 | ★★【常规】 | 未见明确标记 |

### 第 10 章范围

| 编号 | 知识点 | 教材页码 | 等级 | 判断依据 |
|---|---|---|---|---|
| 10.1 | 为什么学习 GUI 程序设计 | 235 | ★★【常规】 | 未见明确标记 |
| 10.2 | 基于 Swing 的简单界面设计 | 236 | ★★【常规】 | 未见明确标记 |
| 10.2.1 | Swing 简介 | 236 | ★★【常规】 | 未见明确标记 |
| 10.2.2 | Swing 的类层次结构 | 237 | ★★【常规】 | 未见明确标记 |
| 10.2.3 | 常见 GUI 组件 | 238 | ★★【常规】 | 未见明确标记 |
| 10.2.4 | 基于 AWT 的 GUI 程序 | 240 | ★★【常规】 | 未见明确标记 |
| 10.3 | 界面布局 | 241 | ★★【常规】 | 未见明确标记 |
| 10.3.1 | 无布局管理器布局 | 242 | ★★【常规】 | 未见明确标记 |
| 10.3.2 | FlowLayout | 243 | ★★【常规】 | 未见明确标记 |
| 10.3.3 | BorderLayout | 243 | ★★【常规】 | 未见明确标记 |
| 10.3.4 | GridLayout | 244 | ★★【常规】 | 未见明确标记 |
| 10.3.5 | 利用可视化工具进行布局 | 245 | ★★【常规】 | 未见明确标记 |
| 10.3.6 | 实用案例：布局复杂界面 | 248 | ★★【常规】 | 未见明确标记 |
| 10.4 | 响应用户事件 | 250 | ★★【常规】 | 未见明确标记 |
| 10.4.1 | 事件处理的基本过程 | 250 | ★★【常规】 | 未见明确标记 |
| 10.4.2 | 常用事件与事件监听器类 | 252 | ★★【常规】 | 未见明确标记 |
| 10.4.3 | 键盘与鼠标事件 | 254 | ★★【常规】 | 未见明确标记 |
| 10.4.4 | 实用案例：用鼠标绘图 | 256 | ★★【常规】 | 未见明确标记 |
| 10.5 | 高级组件 JTree 和 JTable | 258 | ★★【常规】 | 未见明确标记 |
| 10.5.1 | JTree 组件 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 10.5.2 | JTable 组件 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 10.5.3 | 实用案例：动态表格 | 照片裁切 | ★★【常规】 | 未见明确标记 |
| 10.6 | GUI 程序设计实训任务 | 照片裁切 | ★★【常规】 | 未见明确标记 |

**待确认事项：** 4.4.7、5.5.5、5.8.4、8.5.3、8.6 的笔画边界；第 6 章 P158 旁注尾部不可见。上述内容不擅自删除，复习排序按集合重点强化。第 7–8 章与第 10 章末部分页码被照片裁切。

<a id="toc"></a>
## 2. 可跳转目录

- [第 4 章](#ch4)
- [第 5 章](#ch5)
- [第 6 章](#ch6)
- [第 7 章](#ch7)
- [第 8 章](#ch8)
- [第 9 章](#ch9)
- [第 10 章](#ch10)
- [专题 A–E](#topics)
- [综合训练](#comprehensive)
- [模拟卷一与卷二](#mock)
- [练习答案](#answers)
- [排错与运行](#debug)
- [冲刺计划](#sprint)
- [源码索引](#sources)

## 3. 一页速查

| 遇到什么题 | 用哪个模板 | 去哪一节 |
|---|---|---|
| 学生、商品、矩形对象 | private 字段 + 构造器 + 方法 | [4.3–4.4](#ch4) |
| 多种对象统一计算 | interface + implements + 多态 | [5.3–5.5](#ch5) |
| 字符串查改、切分 | equals / trim / split | [6.2](#ch6) |
| 循环拼接/反转 | StringBuffer.append / reverse | [6.2.2](#ch6) |
| 列表去重、频数 | List / Set / Map.getOrDefault | [6.7](#ch6) |
| 排序 | TreeMap / Comparator | [6.7.8](#ch6) |
| 无效数据、校验 | try/catch / throw / throws | [7.3–7.4](#ch7) |
| 读键盘/文本文件 | Scanner / BufferedReader | [8.3–8.5](#ch8) |
| 复制图片或二进制 | InputStream / OutputStream | [8.5](#ch8) |
| 双线程共享计数 | Runnable + synchronized + join | [9](#ch9) |
| 按钮、表格、树 | JFrame + JPanel + listener | [10.2–10.5](#ch10) |
| 报错不知道怎么改 | 从第一条错误定位 | [附录 C](#debug) |

**练习顺序：** 先看例题要求，自己写 5 分钟 → 对照模板 → 编译 → 核对正常及边界输入 → 做跟做题 → 隔天独立默写。每次编译用新目录或清理旧 class，避免误运行旧版本。

**基本运行方式（PowerShell）**：进入手册旁的对应章节目录，例如 `cd ch04`。执行 `javac -encoding UTF-8 -d . StudentDemo.java`，成功后 `java StudentDemo`；在控制台输入样例后回车。示例不依赖第三方库。入口类就是文件名（包示例另注明）。IDE 使用方法和报错定位见附录 C。每个示例的源码都在对应目录，也可复制手册里的完整代码。


<a id="ch4"></a>
# 第 4 章 类和对象设计

## 本章要会写什么
从空文件定义类、构造对象，封装成绩并用方法计算状态；分清实例成员和静态成员；会编译带包的代码。

## 概念和速查模板
下列短代码均为语法片段，需放入合适的类或方法后编译；不是独立 .java 文件。

### 4.1 面向对象基础与 4.2 类和对象初探
把数据和处理数据的操作放进对象。类是蓝图，对象是具体实例。封装保护内部状态；抽象只暴露必要操作。

```java
class Student { private int score; }
```

### 4.3 定义类
类体可有字段、构造器、普通方法；public 类名必须与文件名相同，一文件最多一个 public 顶层类。

```java
public class Main { public static void main(String[] args) {} }
```

### 4.3.1–4.3.3 成员变量、成员方法、方法重载
实例字段属于每个对象，局部变量必须先赋值；成员方法访问字段。返回值类型必须和 return 匹配。方法重载是同名不同参数列表，不能仅靠返回类型区分。

```java
private int score;
public int getScore() { return score; }
```

### 4.4.1–4.4.4、4.4.7 对象及实用案例
new 分配并初始化对象，引用变量保存对象引用。构造器与类同名、无返回类型；this.score 区分字段和形参。声明构造器后不会再自动生成无参构造器。引用赋值不是复制对象，null 不能调用实例方法。

```java
Student s = new Student(80);
Student alias = s; // 指向同一个对象
```

### 4.5 包（4.5.1–4.5.2）
package 放在 import 前；包名对应目录；import 只简化类名。java.lang 自动导入。编译和执行应站在包根目录。

```java
package school;
import java.util.Scanner;
```

### 4.6 类及成员修饰符
public 全部可见，private 仅本类，默认同包，protected 同包或跨包子类条件访问。static 属于类，没有 this；final 变量只赋值一次（引用指向不变不等于对象不可变）。

```java
private static int count;
public static int getCount() { return count; }
```

### 4.3.3 方法重载与 4.4.1–4.4.4 对象设计

**通俗理解：** 对象好比一张学生卡，构造器填写初始信息，方法负责修改或查询。字段 private，调用者通过 public 方法访问。无参构造可写 Student(){this("Unknown",0);}；this(...) 必须是构造器首句。重载由编译器依据参数类型与数量选择。

| 修饰符 | 同类 | 同包 | 外包子类 | 其他 |
|---|---|---|---|---|
| private | 是 | 否 | 否 | 否 |
| 缺省 | 是 | 是 | 否 | 否 |
| protected | 是 | 是 | 有限制 | 否 |
| public | 是 | 是 | 是 | 是 |

static 是全类共享的，不需要 new；final 字段只能赋值一次，引用 final 不等于对象不可变。抽取类的步骤：列名词→字段→动作→方法→构造→main 验证。4.7 实训：修改 StudentDemo 增加学号并按要求输出，参考 StudentManager。

### 易混概念对照
| 概念 | 关键区别 |
|---|---|
| 构造器 / 普通方法 | 构造器无返回类型；普通方法有返回类型或 void |
| 实例 / static | 用对象调用实例方法；类名调用静态方法 |
| 字段 / 局部变量 | 字段有默认值；局部变量读前须赋值 |

## 完整例题（自编）
### StudentDemo [CH04-01]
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

### 补充动手例题：PackageExample [CH04-02]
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

## 章末自查
- [ ] 不看答案完成本章例题和独立题。
- [ ] 能说出本章核心类/API、输入边界与输出要求。
- [ ] 能解释例题中的关键代码与常见错误，先故意制造一次错误再修复。
- [ ] 已分别验证普通与非法/边界情况（GUI 按点击验收）。
[返回目录](#toc)

<a id="ch5"></a>
# 第 5 章 Java 继承与高级特性

## 本章要会写什么
会继承并重写方法；会用父类引用和接口统一处理不同对象；懂抽象类与内部类。

## 概念和速查模板
下列短代码均为语法片段，需放入合适的类或方法后编译；不是独立 .java 文件。

### 5.1 继承使用初探
继承代表 is-a，例如 Dog 是 Animal。复用共同字段与行为，不要为共享几行代码强行使用继承。

```java
class Dog extends Animal {}
```

### 5.2 继承的实现
Java 类单继承。super 调用父类构造器必须在子类构造器首行；父类 private 字段不能直接访问。重写要求签名相同、返回类型兼容、访问权限不能缩小。

```java
class Dog extends Animal { Dog(String n){super(n);} @Override public void speak(){System.out.println("woof");} }
```

### 5.3 多态
父类/接口引用指向子类实例；运行时动态绑定实例方法，字段和 static 方法不适用。向下转型前用 instanceof。

```java
Animal a = new Dog("Bob");
a.speak();
if (a instanceof Dog) { Dog d=(Dog)a; }
```

### 5.4 抽象类与抽象方法
抽象类可有构造器、普通方法和字段，但不能直接 new；非抽象子类必须实现未实现的抽象方法。

```java
abstract class Shape { abstract double area(); }
```

### 5.5 接口【重点】
接口描述能力，可以实现多个接口；接口方法默认 public abstract（Java 8 还允许 default/static）；实现方法必须 public。常量默认 public static final。接口变量能指向实现对象。

```java
interface Payable { int pay(); }
class Job implements Payable { public int pay(){return 10;} }
```

### 5.6 内部类；5.7 Lambda 表达式
内部类可以访问外部对象成员；静态嵌套类不依赖外部实例。匿名内部类适合一次性实现接口。Object 的 toString/equals/hashCode 常用于输出和比较；泛型约束集合元素类型。

```java
class Outer { class Inner {} static class Nested {} }
Runnable r = new Runnable(){public void run(){System.out.println("OK");}};
```

### 5.8.1 泛型、5.8.5 枚举、5.8.6 注解
泛型在编译期约束类型；枚举是有限选项集合；注解是给编译器或工具的元数据（如 @Override），不需要研究运行时反射。

```java
Object o = "abc";
System.out.println(o.toString());
```

### 5.5.1–5.5.5 接口与双排序【重点】

接口是约定：实现者必须提供 public 实例方法。一个类只能 extends 一个父类，但可 implements 多个接口。Java 8 的 default 可给出默认实现，static 方法只能通过接口名调用。若两个接口有同签名 default，类须重写消解冲突。

| 比较 | Comparable<T> | Comparator<T> |
|---|---|---|
| 定义位置 | 类本身 implements | 独立对象或 Lambda |
| 方法 | int compareTo(T other) | int compare(T a,T b) |
| 适用 | 自然顺序 | 多种临时排序 |
| 调用 | Collections.sort(list) | list.sort(cmp) |

返回负、零、正意味着前、相等、后，而非简单真假。降序应交换比较参数。多条件：先算主条件，非零直接返回，否则算次条件。TreeSet/TreeMap 用比较结果为0判等，注意不要把不同 ID 的同分学生误去重。

### 5.6.1–5.6.5 内部类
成员内部类：outer.new Inner()；局部内部类定义在方法体内，只在该作用域使用；静态嵌套类：new Outer.Nested()；匿名内部类：new Runnable(){public void run(){...}}，不能声明显式构造器。内部类可用外部实例字段；局部/匿名类捕获的局部变量必须 final 或事实上未改动。

### 5.7.1–5.7.6 Lambda、函数式接口和双冒号
Lambda 表示单个抽象方法的实现，例如 (x,y)->x+y。语法由目标接口决定参数与返回类型。Predicate<T>.test(T) 返回 boolean；Function<T,R>.apply(T) 返回 R；Consumer<T>.accept(T) 无返回；Supplier<T>.get() 无参数。String::length 相当于 s->s.length()；System.out::println 相当于 x->System.out.println(x)。

### 5.8.1、5.8.5–5.8.6 泛型、枚举和注解
List<String> 在编译期避免错误类型；泛型参数不能是基本类型，使用 Integer。enum Level {PASS,FAIL} 是有限常量；switch 可按枚举分支。@Override 让编译器检查是否真重写；@Deprecated 说明 API 不推荐；@SuppressWarnings 应仅用于确认无误的特定警告。5.9 实训：使用 AdvancedMini、SortStudents，改变分数后验证多条件排序。

### 易混概念对照
| 重载 | 重写 |
|---|---|
| 同名不同参数；编译期选定 | 父子类同签名；运行时实例方法动态绑定 |
| 抽象类 | 接口 |
| 可有实例字段和构造器；单继承 | 描述能力；可多实现；实现方法 public |

## 完整例题（自编）
### PayDemo [CH05-01]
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

### 补充动手例题：InterfaceMini [CH05-02]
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

## 本章强化实操

### SortStudents（ch05） [CH05-05]

**任务：** 5.5.4 / 6.7.8：先按学号升序，再按成绩降序、同分学号升序。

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

### AdvancedMini（ch05） [CH05-06]

**任务：** 5.6–5.8：用泛型保存字符串，调用内部类、Lambda、方法引用、枚举、@Override。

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

## 章末自查
- [ ] 不看答案完成本章例题和独立题。
- [ ] 能说出本章核心类/API、输入边界与输出要求。
- [ ] 能解释例题中的关键代码与常见错误，先故意制造一次错误再修复。
- [ ] 已分别验证普通与非法/边界情况（GUI 按点击验收）。
[返回目录](#toc)

<a id="ch6"></a>
# 第 6 章 Java 标准类库

## 本章要会写什么
能清洗字符串、拼接文本、统计词频、集合去重与排序，能用日期、数学及包装类 API。

## 概念和速查模板
下列短代码均为语法片段，需放入合适的类或方法后编译；不是独立 .java 文件。

### 6.1 简介
类库是现成可复用类。import java.util.* 导入该包类型，不包含子包；使用前查构造器、参数和返回值。

```java
import java.util.*;
```

### 6.2 字符串类【重点】
String 不可变，trim/replace/substring 返回新对象；equals 比较内容，== 比较引用。索引从 0 开始，substring(a,b) 左闭右开。split 参数是正则，空白用 \\s+。

```java
String s=" AbC ".trim().toLowerCase(java.util.Locale.ROOT);
boolean ok=s.equals("abc");
String[] words=s.split("\\s+");
```

### 6.2.2 StringBuffer【重点】
可变字符序列：append/insert/delete/reverse 会修改本身；toString 转成 String。StringBuffer 的单个方法同步；StringBuilder 通常适合单线程拼接。

```java
StringBuffer b=new StringBuffer("ab");
b.append(3).insert(0,"[").append("]");
String result=b.toString();
```

### 6.3 包装器类；6.4 System 类
包装类 Integer.parseInt 将字符串转换为 int，错误抛 NumberFormatException；自动装拆箱。System.currentTimeMillis 取毫秒时间，nanoTime 用于测耗时，差值不是日期。

```java
int x=Integer.parseInt("42");
long start=System.nanoTime(); /* 操作 */
long ns=System.nanoTime()-start;
```

### 6.5 Math 类 Random 类的使用
Math.abs/max/min/sqrt/pow；Random.nextInt(bound) 范围 0 到 bound-1。固定种子可重复测试；不保证每次无种子结果相同。

```java
Random r=new Random(1);
int dice=r.nextInt(6)+1;
```

### 6.6 日期时间实用工具类
常用日期和格式：Java 8 的 LocalDate、DateTimeFormatter 用于日期；旧 Date/Calendar 仍常见；格式 yyyy-MM-dd。

```java
java.time.LocalDate d=java.time.LocalDate.parse("2026-12-21");
System.out.println(d.plusDays(1));
```

### 6.7 Java 集合类【重点】
List 有序可重复；Set 去重；Map 键值映射。ArrayList 随机访问方便；LinkedList 两端操作；HashSet/HashMap 不保证遍历顺序；TreeSet/TreeMap 按自然顺序或比较器；LinkedHashMap 保留插入顺序。遍历用 for-each 或 Iterator，遍历时结构性删除用 Iterator.remove。

```java
List<String> list=new ArrayList<>();
list.add("a");
Set<String> unique=new HashSet<>(list);
Map<String,Integer> m=new TreeMap<>();
m.put("a",m.getOrDefault("a",0)+1);
for(Map.Entry<String,Integer> e:m.entrySet()){System.out.println(e.getKey()+":"+e.getValue());}
```

### 6.7.8 比较与排序【重点】
Comparable 定义自然顺序；Comparator 定制排序。Collections.sort 排序 List；比较整数用 Integer.compare 避免减法溢出。按分数降序同分姓名升序。

```java
list.sort(Comparator.naturalOrder());
Comparator<Integer> desc=(a,b)->Integer.compare(b,a);
```

### 6.8 Stream 的使用
把字符串处理、集合统计和格式化输出组合。先考虑空数据、重复键、顺序要求，再选择容器。

```java
String line="a a b";
Map<String,Integer> freq=new TreeMap<>();
for(String w:line.split("\\s+")) freq.put(w,freq.getOrDefault(w,0)+1);
```

### 6.2.1、6.2.3–6.2.4 字符串与正则【重点】
String 内容不可变，s.replace() 返回新字符串；别忘接收。equals 比内容；== 比引用。substring(begin,end) 左闭右开。正则的 matches 匹配整个串，find 只找局部；Java 字符串中反斜杠要双写。IP 验证必须限制每段 0–255，以 StringIP 为例。StringBuffer 可追加、insert、delete、reverse；toString 得到结果。考试练：逆序、回文及频次。

### 6.3–6.6 包装器、System、数学与日期
Integer.valueOf("42") 返回包装对象，parseInt 返回 int，String.valueOf(42) 返回字符串。自动装箱/拆箱可能产生 null 异常；比较 Integer 内容用 equals。System.currentTimeMillis() 前后相减测近似毫秒，短耗时可 nanoTime 差值；arraycopy 源、起点、目标、起点、长度。Math.abs/max/sqrt/pow/round 常用；Random r=new Random(1) 固定种子可复现，nextInt(26) 为 0–25，加 'a' 并转 char 生成字母。Date 表示时间点，LocalDateTime 无时区；用 DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")，M 是月、m 是分钟。

### 6.7.1–6.7.9 集合【重点】
Collection 是容器接口，Collections 是静态工具类；Map 不继承 Collection。ArrayList 随机访问快；LinkedList 也实现 Queue。HashSet 去重无固定顺序、TreeSet 比较排序、LinkedHashSet 保留插入顺序。Queue offer 入队、poll 出队、peek 看队首（空返回 null）；Iterator.hasNext/next 遍历，要删除请用 iterator.remove() 而非原集合。Map 的键唯一，put 返回旧值，getOrDefault 不写入，entrySet 同时遍历键值。TreeMap 方便按键排序。6.7.8 比较与排序及 6.7.9 成绩检索看 SortStudents 与 StudentRanking。

### 6.8.1–6.8.4 Stream
从 list.stream() 或 Arrays.stream 创建；filter 保留符合条件元素；map 映射；sorted 排序；distinct 去重（按 equals/hashCode）；中间操作惰性，终结操作 collect/count/forEach/reduce 才执行。一次流只能终结一次。在集合成绩中用 mapToInt(Student::getScore)，average().orElse(0) 处理空集合。6.9 实训：LibraryMini 改为筛出 80 以上并统计数量。

### 易混概念对照
| 需求 | API |
|---|---|
| 查内容、替换 | String.equals / replace |
| 多次拼接 | StringBuffer.append / toString |
| 可重复、有顺序 | ArrayList |
| 去重 | HashSet/TreeSet |
| 计数 | Map.getOrDefault + put |
| 排序 | Collections.sort / Comparator |

## 完整例题（自编）
### WordCount [CH06-01]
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

### 补充动手例题：BufferMini [CH06-02]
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

## 本章强化实操

### StringIP（ch06） [CH06-05]

**任务：** 6.2：校验 IPv4，每段 0–255、不允许非零多位前导零，随后反转字符串。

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

### LibraryMini（ch06） [CH06-06]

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

## 章末自查
- [ ] 不看答案完成本章例题和独立题。
- [ ] 能说出本章核心类/API、输入边界与输出要求。
- [ ] 能解释例题中的关键代码与常见错误，先故意制造一次错误再修复。
- [ ] 已分别验证普通与非法/边界情况（GUI 按点击验收）。
[返回目录](#toc)

<a id="ch7"></a>
# 第 7 章 异常处理

## 本章要会写什么
能判断异常属于哪类；用 try/catch/finally 或 throws 处理；定义并抛出自定义异常；定位堆栈。

## 概念和速查模板
下列短代码均为语法片段，需放入合适的类或方法后编译；不是独立 .java 文件。

### 7.1 为什么需要异常处理
异常是在运行中打断正常流程的对象。Error 通常是 JVM 或系统严重问题；Exception 中 RuntimeException 多为程序错误（非受检），IOException 等受检异常编译时必须捕获或声明。

```java
int n=Integer.parseInt("123"); // 非法数字会抛 NumberFormatException
```

### 7.2 异常概述
NullPointerException 是空引用；ArrayIndexOutOfBoundsException 是数组越界；ArithmeticException 是整数除零；NumberFormatException 是非法转换；IOException 是 I/O 失败。

```java
String s=null; // s.length() 会抛异常，不要直接执行
```

### 7.3 异常处理机制
try 包可能失败的代码；catch 从具体到一般；finally 一般用于清理（进程强制退出例外）；throw 主动抛对象，throws 声明可能传播的异常。try-with-resources 自动关闭资源。

```java
try { int n=Integer.parseInt("x"); }
catch(NumberFormatException e){System.out.println("INVALID");}
finally {System.out.println("END");}
```

### 7.4 自定义异常类
extends Exception 创建受检异常；构造器用 super(message) 保存原因；业务校验时 throw new。调用方选择捕获或向上声明。

```java
class ScoreException extends Exception { ScoreException(String m){super(m);} }
// 在方法签名添加 throws ScoreException
```

### 7.5 异常处理实例
只捕获你能处理的异常，别用空 catch 吞掉错误。看报错类型、信息和第一个指向自己源码的行号；复现最小输入。

```java
catch (NumberFormatException e) { System.out.println("not an integer"); }
```

### 7.3.1–7.3.4 执行流程及最大值案例
异常抛出后，本 try 中剩余语句跳过 → 按从上到下寻找匹配 catch → 执行 finally（通常）→ 继续；若没有匹配则向调用者传播。Throwable 分 Error、Exception；IOException 等受检异常必须处理或声明，RuntimeException 子类通常由输入/逻辑错误导致。catch 子类在父类前。最大值初始不能随意设0（若所有数为负）；使用首个合法值或明确空状态。7.4 自定义类 extends Exception，构造器传 super(message)；throw new XxxException(...) 实际抛出，throws 在方法签名声明。7.5 实训：ExamFile。

### 易混概念对照
| throw | throws |
|---|---|
| 方法体内抛异常对象 | 方法声明中列异常类型 |
| 受检异常 | 非受检异常 |
| 如 IOException；捕获或声明 | 如 NPE；可选捕获，重点修复根因 |

## 完整例题（自编）
### ScoreCheck [CH07-01]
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

## 章末自查
- [ ] 不看答案完成本章例题和独立题。
- [ ] 能说出本章核心类/API、输入边界与输出要求。
- [ ] 能解释例题中的关键代码与常见错误，先故意制造一次错误再修复。
- [ ] 已分别验证普通与非法/边界情况（GUI 按点击验收）。
[返回目录](#toc)

<a id="ch8"></a>
# 第 8 章 输入输出处理

## 本章要会写什么
能选择字节流或字符流；从键盘读取、使用标准输出；按相对路径读取 UTF-8 文件，统计并写文件；会复制二进制文件。

## 概念和速查模板
下列短代码均为语法片段，需放入合适的类或方法后编译；不是独立 .java 文件。

### 8.1 流的作用
流是数据从输入源流入程序或从程序流出到目的地的通道。输入输出以程序为参照。文件本身不是流。

```java
InputStream input; // 仅声明，实际需要打开流
```

### 8.2 流的分类【重点】
按方向分输入/输出，按数据单位分字节/字符，按作用分节点流和处理流。文本需编码解码，图片等二进制应使用字节流。

```java
InputStream in=new FileInputStream("source.bin");
Reader r=new InputStreamReader(in,StandardCharsets.UTF_8);
```

### 8.3 标准输入输出流【重点】
System.in 是字节输入；Scanner 或 BufferedReader 包装后读键盘；System.out/System.err 是 PrintStream。nextInt 读 token，nextLine 读整行，混用时注意残留换行。

```java
Scanner s=new Scanner(System.in);
int n=s.nextInt(); s.nextLine();
String line=s.nextLine();
```

### 8.4 字节流使用【重点】
File/Path 表示路径，不自动读取内容；exists、isFile 检查状态，Files.newBufferedReader/Writer 直接按编码打开文本。路径相对当前工作目录而不是 java 文件位置。资源用 try-with-resources 清理。

```java
Path p=Paths.get("data","scores.txt");
try(BufferedReader br=Files.newBufferedReader(p,StandardCharsets.UTF_8)){System.out.println(br.readLine());}
```

### 8.5 字符流使用【重点】
FileInputStream/FileOutputStream 读写原始字节；read 返回 -1 表示结束，数组读取返回实际数量；Reader/Writer 读写字符；BufferedReader.readLine 返回 null 表示结束，空串是空行。UTF-8 转换用 InputStreamReader/OutputStreamWriter。

```java
byte[] buf=new byte[4096];
int n; while((n=in.read(buf))!=-1) out.write(buf,0,n);
// 字符流：while((line=br.readLine())!=null) {...}
```

### 8.5.3 文本替换；8.6 高级流处理（优先级存疑）
DataInputStream/DataOutputStream 成对读写基本类型，顺序与类型必须一致。对象流涉及 Serializable；本章目录确认包含，练习对象读写，避免读取不可信序列化数据。

```java
// 语法片段：out.writeInt(10); int x=in.readInt();
```

### 8.7 串行化；8.8 实训
缓冲能减少底层 I/O 次数。flush 把缓冲数据推给底层流，close 同时释放资源；文件覆盖与追加需区分。

```java
try(BufferedWriter w=Files.newBufferedWriter(Paths.get("out.txt"),StandardCharsets.UTF_8)){w.write("OK");w.newLine();}
```

### 8.3.1–8.3.4 标准输入输出【重点】
System.in 是字节流，Scanner 包装后按 token 解析；next() 读 token，nextInt() 读整数但不消费行尾，nextLine() 读剩余行。混用时额外 nextLine() 消费行尾，或全部读行再 parseInt。System.out.printf("%-10s %6.2f%n", name, score) 表示左对齐10列、浮点宽6保留2位、平台换行。

### 8.4.1–8.4.4 字节流与过滤流【重点】
File 表示路径，不代表打开文件。exists/isFile/isDirectory/mkdirs 检查目录；FileInputStream 读原始字节，OutputStream 写，循环 read(buffer) 返回实际 n，必须 write(buffer,0,n)。BufferedInputStream 提速；DataOutputStream.writeInt 和 DataInputStream.readInt 需要同顺序与类型。文件加密解密教材案例可练字节异或：int key=23; out.write(b^key); 同一 key 再异或恢复，仅为教学可逆变换，不是安全加密。

### 8.5.1–8.5.3 字符流【8.5.1–2重点】
InputStreamReader 将字节按 Charset 解码为字符，OutputStreamWriter 编码。UTF-8 必须读写一致。readLine 返回不含换行的行，null 表示 EOF；空行返回 ""，不能当结束。FileWriter 默认本机编码；优先使用 Files.newBufferedWriter(path,StandardCharsets.UTF_8)；加 StandardOpenOption.APPEND 追加。try-with-resources 即使异常也关闭资源。

### 8.6.1–8.6.3 Path、Files、通道、递归复制
Paths.get("data","a.txt") 组合路径，toAbsolutePath 查看实际位置；Files.exists、isDirectory、createDirectories、copy。深度复制：先遍历源目录（如 Files.walkFileTree），目标路径为 target.resolve(source.relativize(p))；目录先创建，文件用 Files.copy；不要把目标放进源目录。FileChannel 配合 ByteBuffer：put→flip→write；读入后 flip 再 get，重复利用 clear。8.7 串行化：Serializable 是标记接口；serialVersionUID 保持版本兼容；transient 不保存字段。对象反串行化只用于可信自建文件。8.8 实训：TextStats，BinaryAndObject。

### 易混概念对照
| 场景 | 类 | 结束标志 |
|---|---|---|
| 图片/压缩包 | InputStream/OutputStream | read()==-1 |
| UTF-8 文本 | Reader/Writer | read()==-1 |
| 按行读文本 | BufferedReader | readLine()==null |
| 键盘整数 | Scanner | hasNextInt() |

## 完整例题（自编）
### FileSum [CH08-01]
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

### 补充动手例题：ConsoleMini [CH08-02]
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

## 本章强化实操

### TextReplace（ch08） [CH08-05]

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

### BinaryAndObject（ch08） [CH08-06]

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

## 章末自查
- [ ] 不看答案完成本章例题和独立题。
- [ ] 能说出本章核心类/API、输入边界与输出要求。
- [ ] 能解释例题中的关键代码与常见错误，先故意制造一次错误再修复。
- [ ] 已分别验证普通与非法/边界情况（GUI 按点击验收）。
[返回目录](#toc)

<a id="ch9"></a>
# 第 9 章 Java 多线程

## 本章要会写什么
会用 Thread/Runnable 创建线程，用 join 等待，理解生命周期、调度以及共享数据竞态；可用 synchronized 保证计数正确。

## 概念和速查模板
下列短代码均为语法片段，需放入合适的类或方法后编译；不是独立 .java 文件。

### 9.1 为什么使用多线程；9.2 线程的概念
进程是资源单位，线程是执行路径；并发指交替推进，并行指同时执行。共享堆中对象，线程各有栈。

```java
Thread t=new Thread(() -> System.out.println("work"));
```

### 9.3 线程的创建
继承 Thread 重写 run；或实现 Runnable 并传给 Thread。start 创建执行线程，直接 run 仅调用普通方法；同一 Thread 只能 start 一次。

```java
Thread t=new Thread(new Runnable(){public void run(){System.out.println("work");}});
t.start();
```

### 9.4 线程的生命周期及调度
NEW→RUNNABLE→TERMINATED，中间可能 BLOCKED、WAITING、TIMED_WAITING；sleep 让当前线程暂时休眠不释放已持有锁，join 等待目标线程结束；优先级仅提示，不能保证顺序；InterruptedException 应传播或恢复中断标记。

```java
t.start();
t.join(); // 所在方法声明 throws InterruptedException
```

### 9.5 多线程互斥与同步
count++ 是读改写，非原子操作；synchronized 锁同一对象，使共享状态互斥更新，并保证可见性。实例同步方法锁 this，静态同步方法锁类对象。wait/notifyAll 必须持有同一监视器，wait 释放监视器，通常使用 while 检查条件。

```java
class Counter { private int value; synchronized void inc(){value++;} synchronized int get(){return value;} }
```

### 9.6 多线程实训任务
避免多个锁循环等待导致死锁；固定加锁顺序。线程输出顺序通常不确定；测试应核对最终不变量而非偶然顺序。

```java
synchronized(lock){ /* 共享状态的短操作 */ }
```

### 9.3.1–9.3.4 创建线程的四种写法
Thread 子类重写 run() 后 start；Runnable 分离任务与线程对象，适合共享数据；Timer 用 TimerTask.run 和 schedule(task,delay,period)，任务结束 cancel；ExecutorService 用 Executors.newFixedThreadPool(n)、submit(Runnable)、Future.get、shutdown。不要在同一线程上重复 start。先启动再 join。

### 9.4.1–9.4.4 状态和终止
NEW → RUNNABLE → TERMINATED；等待监视器 BLOCKED，Object.wait 或无期限 join 为 WAITING，sleep 或定时等待 TIMED_WAITING。优先级 1–10 只是提示。interrupt 是请求，中断 sleep 会抛 InterruptedException；计算循环定期检查 isInterrupted()，退出 run 后才真正终止。TimerInterrupt 可观察 TICK→STOP→END。

### 9.5.1–9.5.3 互斥、同步与显式锁
互斥保护临界区，同步协调先后（join / wait-notify）。count++ 实际读→计算→写；两个线程若读同一旧值就丢一次更新。两线程共享相同 lock 对象才生效。ReentrantLock.lock 后在 finally unlock；wait 必须在持有对象监视器时调用，while 检查条件避免误唤醒。9.6 实训用 TicketSystem 和 PoolLockDemo，反复检查售票数、程序退出，不严格判定各窗口顺序。

### 易混概念对照
| 方法 | 作用 |
|---|---|
| start() | 新线程执行 run |
| run() | 普通调用，不启动新线程 |
| sleep(ms) | 当前线程休眠，不释放锁 |
| join() | 等目标线程结束 |
| wait() | 在持有监视器时等待并释放该锁 |

## 完整例题（自编）
### CounterDemo [CH09-01]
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

### 补充动手例题：ThreadMini [CH09-02]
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

## 本章强化实操

### PoolLockDemo（ch09） [CH09-05]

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

### TimerInterrupt（ch09） [CH09-06]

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

## 章末自查
- [ ] 不看答案完成本章例题和独立题。
- [ ] 能说出本章核心类/API、输入边界与输出要求。
- [ ] 能解释例题中的关键代码与常见错误，先故意制造一次错误再修复。
- [ ] 已分别验证普通与非法/边界情况（GUI 按点击验收）。
[返回目录](#toc)

<a id="ch10"></a>
# 第 10 章 GUI 程序设计

## 本章要会写什么
能从 main 创建 Swing 窗口；会用面板、组件、布局和监听器；构建 JTree 和 JTable 并响应选择；会区别 Swing 与 AWT。

## 概念和速查模板
下列短代码均为语法片段，需放入合适的类或方法后编译；不是独立 .java 文件。

### 10.1 为什么学习 GUI 程序设计
图形界面以事件驱动交互，不是顺序读取控制台；用户点击、按键触发监听器。

### 10.2 基于 Swing 的简单界面设计（10.2.1–10.2.4）
Swing 顶层 JFrame，内容 JPanel；JLabel 显示，JTextField 输入，JButton 按钮，JCheckBox/JRadioButton 选择，JComboBox 下拉、JTextArea 多行。AWT 的 Frame、Button、TextField 是另一套组件；Swing 主要用轻量组件，JFrame 仍依赖原生窗口。

```java
JFrame f=new JFrame("Demo");
f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
f.add(new JLabel("Hello")); f.pack(); f.setVisible(true);
```

### 10.3 界面布局（10.3.1–10.3.6）
null 布局靠 setBounds 像素定位，不适应缩放；FlowLayout 从左到右自动换行；BorderLayout 北南东西中五区；GridLayout 等大小网格。可视化工具也会生成这些布局代码，考试优先手写。

```java
JPanel p=new JPanel(new GridLayout(2,2,5,5));
p.add(new JLabel("Name")); p.add(new JTextField(10));
f.add(p,BorderLayout.CENTER);
```

### 10.4 响应应用用户事件（10.4.1–10.4.4）
事件源产生事件，监听器被回调。ActionListener 点击/回车；ItemListener 选项改变；MouseAdapter/KeyAdapter 按需重写；键盘需焦点。Swing 组件应在 EDT 创建或更新；耗时工作移出 EDT。

```java
button.addActionListener(e -> label.setText(field.getText()));
field.addKeyListener(new java.awt.event.KeyAdapter(){public void keyPressed(java.awt.event.KeyEvent e){System.out.println(e.getKeyCode());}});
```

### 10.5 高级组件 JTree 和 JTable（10.5.1–10.5.3）
JTree 显示层级节点，用 DefaultMutableTreeNode 建树、TreeSelectionListener 处理路径选择。JTable 显示行列，使用 DefaultTableModel 管理数据，JScrollPane 显示滚动条与表头。getSelectedRow() 无选择返回 -1。

```java
DefaultMutableTreeNode root=new DefaultMutableTreeNode("Root");
root.add(new DefaultMutableTreeNode("Child"));
JTree tree=new JTree(root);
JTable table=new JTable(new Object[][]{{"Ada",90}},new String[]{"Name","Score"});
```

### 10.6 GUI 程序设计实训练习
将窗口创建、组件布局和事件回调分成方法。先搭界面，后补校验和模型更新。注意 Swing 的 setVisible(true) 放最后。

```java
SwingUtilities.invokeLater(() -> create()); // create 是自行定义的静态方法
```

### 10.2.1–10.2.4 Swing 与 AWT
JFrame 顶层窗口不能当普通子组件；JPanel 是常用容器。JLabel 显示信息；JButton 触发动作；JTextField 单行、JTextArea 多行；JCheckBox 可多选；JRadioButton 结合 ButtonGroup 实现互斥；JComboBox 选择一项；JScrollPane 包装可滚动组件。AWT 使用 Frame/Button 和 WindowAdapter，Swing 使用 JFrame/JButton 等轻量组件；两套不要随意混用。

### 10.3.1–10.3.6 布局与可视化工具
setLayout(null) 时必须为每项 setBounds(x,y,w,h)，窗口缩放不自动调整；FlowLayout 从左向右；BorderLayout 有五区，同区放多个先包 JPanel；GridLayout 等格排列。嵌套容器即可完成复杂界面。可视化工具（IDE GUI Designer）先拖容器再选择布局、组件及变量名，最后写事件；本复习以手写为准，不依赖插件。

### 10.4.1–10.4.4 事件流程
用户操作→事件对象→已注册监听器→更新模型/界面。按钮 addActionListener；鼠标 MouseAdapter/MouseMotionAdapter；键盘 KeyAdapter 需要焦点，requestFocusInWindow。重绘覆写 paintComponent 并调用 super，由 repaint 请求绘制，不宜保存 Graphics 引用。

### 10.5.1–10.5.3 树和表
DefaultMutableTreeNode 建父子节点，JTree 展开/选择节点。JTable 只是展示；DefaultTableModel 保存数据，addRow/removeRow，getSelectedRow=-1 表示未选；有排序时 convertRowIndexToModel 后删模型行。装入 JScrollPane。窗口创建和界面修改放在事件分派线程 EDT，耗时操作不能阻塞 EDT。10.6 实训：StudentTable。

### 易混概念对照
| 布局 | 适合场景 |
|---|---|
| FlowLayout | 一排按钮 |
| BorderLayout | 顶部工具栏、中间内容、底部状态 |
| GridLayout | 表单、计算器 |
| null | 手动坐标；不推荐通用界面 |

## 完整例题（自编）
### ScoreGUI [CH10-01]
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

### 补充动手例题：LayoutMini [CH10-02]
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

## 本章强化实操

### DrawPanel（ch10） [CH10-05]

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

## 章末自查
- [ ] 不看答案完成本章例题和独立题。
- [ ] 能说出本章核心类/API、输入边界与输出要求。
- [ ] 能解释例题中的关键代码与常见错误，先故意制造一次错误再修复。
- [ ] 已分别验证普通与非法/边界情况（GUI 按点击验收）。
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

同分时 id 升序，需类定义与 list

```java
list.sort((a,b)->{int c=Integer.compare(b.score,a.score);return c!=0?c:a.id.compareTo(b.id);});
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

删除用 Iterator.remove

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

import java.io.*; java.nio.file.*; java.nio.charset.StandardCharsets; 处理 IOException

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
- 标记歧义：见首页逐行核对表；待核实内容不作为模拟卷单独评分点。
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

所有案例独立编译。编号按章/目录生成，正文标题使用相同文件名，可 Ctrl+F 检索。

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
