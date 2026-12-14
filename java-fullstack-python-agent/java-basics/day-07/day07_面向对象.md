---
typora-copy-images-to: "../../assets"
---

# day07_面向对象

```java
课前回顾:
  1.参数传递基本类型:传递的是值,不是变量本身
    参数传递引用类型:传递的是地址值
  2.方法的重载:方法名相同,参数列表不同(和参数名以及返回值无关)
  3.可变参数:
    a.格式:数据类型...变量名
    b.本质:数组
    c.注意:参数列表只能有一个可变参数,而且放到最后
  4.递归:方法内部自己调用自己
    a.注意:递归要有出口,否则会出现栈内存溢出现象
  5.面向对象:
    a.是什么:java的核心编程思想
    b.为啥用:为了减少代码量
    c.啥时候用:在一个类中想使用别的类中的成员
    d.怎么用:
      new对象,点
      类名直接点:类名直接点的成员在定义的时候带static关键字
  6.实体类的定义:
    属性(成员变量,字段)
    行为(成员方法): 不带static关键字的方法
  7.对象的使用:
    a.导包:
      如果两个类在同一个包下,不用导包
      如果两个类不在同一个包下,就需要导包
    b.创建对象:类名 对象名 = new 类名()
    c.用对象名点成员:对象名.成员名
        
今日重点:
  1.会使用匿名对象
  2.知道成员变量和局部变量的区别
  3.知道什么是封装
  4.知道private关键字的作用
  5.知道getxxx/setxxx方法的作用
  6.知道this关键字的作用
  7.知道构造方法的作用
  8.会快速编写一个标准的javabean类
```

# 第一章 类和对象

## 1.1 匿名对象 的使用

> ```java
> int i = 10
> int:具体的数据类型
> i:变量名
> 等号右边的:就是这变量具体的值
>     
> =============================
> Person p = new Person()
> 等号左边的Person:相当于int,就是一个数据类型
> p:变量名,对象名
> new Person():就是p的具体的值 -> 只不过这个值是一个对象而已
> ```

```java
1.匿名对象:没有名字的对象(说白了,只有new 对象(),没有等号左边的部分)
2.使用:
  new 类名().成员名
3.注意:
  如果涉及到赋值了,千万不要用匿名对象
4.使用场景:
  如果想简单调用一个方法,让这个方法简单执行一下子,可以考虑使用匿名对象去调用
```

```java
public class Person {
    String name;
    public void eat(){
        System.out.println("吃饭");
    }
}
```

```java
public class Demo01Object {
    public static void main(String[] args) {
        //原始方式new对象 -> 有名对象
        Person p1 = new Person();
        p1.name = "张三";
        System.out.println(p1.name);
        p1.eat();

        System.out.println("==================");

        //匿名对象
        new Person().eat();

        new Person().name = "李四";
        System.out.println(new Person().name);
    }
}
```

<img src="../../assets/image-20260117090736679-c82c9eb5e727.png" alt="image-20260117090736679" style="zoom:80%;" />

## 1.2 一个对象的内存图

```java
public class Phone {
    String brand;
    int price;

    public void call(){
        System.out.println("打电话");
    }
}
```

```java
public class Demo01Object {
    public static void main(String[] args) {
        Phone phone1 = new Phone();
        System.out.println(phone1);//地址值
        System.out.println(phone1.brand);//null
        System.out.println(phone1.price);//0
        phone1.brand = "华为";
        phone1.price = 8888;
        System.out.println(phone1.brand);//华为
        System.out.println(phone1.price);//8888
        phone1.call();
    }
}

```

<img src="../../assets/image-20260117092945313-dddebd30388c.png" alt="image-20260117092945313" style="zoom:80%;" />

## 1.3 两个对象的内存图

<img src="../../assets/image-20260117093923964-4329582afc92.png" alt="image-20260117093923964" style="zoom:80%;" />

> 我们new了两次对象,在堆内存中开辟了两个不同的空间,修改一个空间中的数据不会影响到另外一个空间的数据

## 1.4 两个对象指向同一片空间内存图

<img src="../../assets/image-20260117094713050-1b5c45ae3a57.png" alt="image-20260117094713050" style="zoom:80%;" />

> phone2是phone1给的,会将phone1的地址值给phone2,此时phone1和phone2地址值是一样的,操作同一个空间中的数据,所以修改一个对象的数据会影响另外一个对象

# 第二章 成员变量 member variable 和局部变 local variable量区别

```java
1.定义位置不同(掌握)
  a.成员变量:类中方法外
  b.局部变量:方法内或者形参位置
2.初始化值不同(掌握)
  a.成员变量:有默认值
  b.局部变量:没有默认值,必须手动赋值之后才能使用
3.作用范围不同(掌握)
  a.成员变量:作用于整个类
  b.局部变量:只作用于自己方法内部,其他方法不能直接使用    
4.内存位置不同(了解)
  a.成员变量:在堆中 -> 侧重于从哪里起作用(初始化)    
  b.局部变量:在栈中 -> 因为局部变量跟着方法走,方法在栈中,所以局部变量也在栈中    
5.生命周期不同(了解)
  a.成员变量:随着对象的创建而创建,随着对象的消失而消失
  b.局部变量:随着方法的执行而创建,随着方法的消失而消失    
```

```java
public class Person {
    //成员变量
    String name;

    public void eat() {
        System.out.println(name);
        //局部变量
        int i = 10;
        System.out.println(i);
    }

    public void show() {
        System.out.println(name);
        //System.out.println(i);i是eat方法中定义的,只作用于eat方法
    }
}

```

# 第三章 练习

```java
现在自己做
```

```java
1.定义一个类MyDate,代表生日,类中定义三个属性,分别为 year  month  day,并为三个属性赋值
```

```java

```

```java
2.定义一个公民类Citizen,类中定义三个属性,分别为cardId(String),name(String),MyDate(MyDate),并为三个属性赋值
    
  注意:如果属性为自定义的类型,赋值是需要new对象赋值,不然直接调用时会出现空指针异常 
       
```

```java

```

```java

```

# 第四章 封装

```java
1.面向对象三大特征: 封装   继承   多态
2.面向对象和三大特征的关系:
  面向对象思想是为了减少代码量,而封装,继承,多态就是从三个不同的方面来减少代码量
```

## 4.1 封装的介绍以及使用

```java
1.封装的概述:
  隐藏细节(不让外界随便调用),对外提供公共的接口(让外界通过这个公共接口间接使用封装起来的细节)
      
  我们可以通过公共的接口使用隐藏起来的细节,其实对于细节我们无需过多关注,我们只关注根据公共的接口就能让隐藏起来的细节运行起来,至于细节怎么实现的,我们不用关注
      
2.封装的体现:
  a.将一段代码放到一个方法中
  b.封装思想中有一个代表性的关键字:private(私有访问权限)
    被private修饰的成员只能在本类中直接使用,别的类中不能直接使用
      
3.使用:
  a.将一段代码放到一个方法中,封装的体现->之前大家写的方法都是封装的体现,今天不过多讲
  b.我们主要讲另外一种封装的体现:private关键字
      
4.用private修饰之后是隐藏细节,我们需要提供公共的接口,让外界通过这个公共的接口间接使用private的细节
  公共接口:
     getxxx():获取属性值
     setxxx():为属性赋值    
```

```java
 public class Person {
    //隐藏细节
    private String name;
    private int age;

    /**
     * 对外提供公共的接口
     */

    /**
     * 为私有化的name提供公共的接口
     * setName()和getName()
     */
    public void setName(String xingMing) {
        name = xingMing;
    }
    public String getName() {
        return name;
    }

    /**
     * 为私有化的age提供公共的接口
     * setAge()和getAge()
     */
    public void setAge(int nianLing) {
       /* if(nianLing < 0 || nianLing > 120) {
            System.out.println("你输入的年龄有误");
            return;
        }*/
        age = nianLing;
    }
    public int getAge() {
        return age;
    }
}

```

```java
 public class Demo01Private {
    public static void main(String[] args) {
        Person p1 = new Person();
        //p1.name = "张三";
        //p1.age = -18;
        //System.out.println(p1.name);
        //System.out.println(p1.age);

        p1.setName("张三");
        p1.setAge(18);
        System.out.println(p1.getName()+"..."+p1.getAge());
    }
}
```

 <img src="../../assets/image-20260117104158860-22d4e644b796.png" alt="image-20260117104158860" style="zoom:80%;" />

> 一个类中如果有私有属性,get/set方法基本就是配套提供的

## 4.2 this的介绍

```java
1.注意:如果成员变量和局部变量重名时,我们遵循"就近原则",先使用局部变量
2.概述:代表的是当前对象(哪个对象调用的this所在的那个方法,this就代表哪个对象)
3.this的作用:可以区分重名的成员变量和局部变量 ->this.后面的就是成员的    
```

```java
public class Person {
    String name;
    public void speak(String name){
        System.out.println(this+"...............");
        System.out.println(this.name+"您好,我是"+name);
    }
}
```

```java
 public class Test01 {
    public static void main(String[] args) {
        Person person = new Person();
        System.out.println(person+"...");
        person.name = "哪吒";
        person.speak("李靖");

        System.out.println("================");
        Person person2 = new Person();
        System.out.println(person2+"...");
        person2.name = "沉香";
        person2.speak("刘彦昌");
    }
}

```

 <img src="../../assets/image-20260117112653450-d47f6ed56730.png" alt="image-20260117112653450" style="zoom:80%;" />

```java
public class Person {
    private String name;
    private int age;

    public void setName(String name) {
        this.name = name;
    }
    public String getName() {
        return name;
    }
    public void setAge(int age) {
        this.age = age;
    }
    public int getAge() {
        return age;
    }
}

```

```java
 public class Demo01Object {
    public static void main(String[] args) {
        Person p1 = new Person();
        p1.setName("张三");
        p1.setAge(18);
        System.out.println(p1.getName()+"..."+p1.getAge());
        System.out.println("==========================");
        Person p2 = new Person();
        p2.setName("李四");
        p2.setAge(19);
        System.out.println(p2.getName()+"..."+p2.getAge());
    }
}
```

 <img src="../../assets/image-20260117113109031-cac8f63a43d7.png" alt="image-20260117113109031" style="zoom:80%;" />

>  问题:属性如果没有被私有化,我们能不能提供get/set方法呢?
>
>  ​          可以,但是没有意义

## 4.3 构造方法_构造器

```java
 1.特点:
  a.方法名和类名一致
  b.构造方法没有返回值,连void都没有
  c.我们一new就相当于调用了构造方法
```

### 空参构造

```java
1.格式:
  public 类名(){
      
  }
2.作用:
  new对象,初始化对象的属性
3.特点:
  每个类中都默认有一个无参构造,即使不写,jvm也会默认提供一个
```

```java
public class Person {
    private String name;
    private int age;

    /**
     * 空参构造
     */
    public Person(){
        //System.out.println("空参构造");
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getName() {
        return name;
    }
    public void setAge(int age) {
        this.age = age;
    }
    public int getAge() {
        return age;
    }
}
```

```java
public class Demo01Object {
    public static void main(String[] args) {
        Person p1 = new Person();
    }
}
```

### 有参构造

```java
1.格式:
  public 类名(形参){
      为属性赋值
  }

2.作用:
  a.new对象
  b.为属性赋值
  
3.注意:
  如果写了有参构造,jvm将不再提供无参构造,所以建议无参的,有参的构造都写出来
```

```JAVA
public class Person {
    private String name;
    private int age;

    /**
     * 空参构造
     */
    public Person(){
        //System.out.println("空参构造");
    }

    /**
     * 带参构造
     */
    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }


    public void setName(String name) {
        this.name = name;
    }
    public String getName() {
        return name;
    }
    public void setAge(int age) {
        this.age = age;
    }
    public int getAge() {
        return age;
    }
}

```

```JAVA
public class Demo01Object {
    public static void main(String[] args) {
        Person p1 = new Person();
        p1.setName("张三");
        p1.setAge(18);
        System.out.println(p1.getName()+"..."+p1.getAge());
        System.out.println("===================");
        //利用有参构造创建对象并为属性赋值
        Person p2 = new Person("涛哥", 18);
        System.out.println(p2.getName()+"..."+p2.getAge());
    }
}

```

 <img src="../../assets/image-20260117141056407-4c0a61cb499e.png" alt="image-20260117141056407" style="zoom:80%;" />

>  问题:有参构造既可以new对象,还可以为属性赋值,那么有了有参构造,我们能不能不写setxxx方法了呢?
>
>  ```java
>  建议将set也写上:
>    如果我们要单独修改一个属性的值,我们没有必要重新new对象,我们直接利用这个对象的set方法就可以单独为属性改值
>  ```
>
>  ```java
>  public class Demo02Object {
>      public static void main(String[] args) {
>          Person p1 = new Person("张三", 18);
>          System.out.println(p1.getName()+"..."+p1.getAge());
>          p1.setAge(19);
>          System.out.println(p1.getName()+"..."+p1.getAge());
>      }
>  }
>  ```
>

## 4.4 标准JavaBean

JavaBean` 是 Java语言编写类的一种标准规范。符合`JavaBean` 的类，要求： 

（1）类必须是具体的(非抽象)和公共的，public class 类名

（2）并且具有无参数的构造方法

（3）成员变量私有化，并提供用来操作成员变量的`set` 和`get` 方法。  

> com.atguigu.controller -> 存放和页面打交道的类
>
> com.atguigu.service -> 存放业务类
>
> com.atguigu.dao -> 存放和数据库打交道的类
>
> com.atguigu.pojo/entity -> 存放的都是javabean类
>
> com.atguigu.utils -> 存放的都是工具类

POJO = Plain Old Java Object

编写符合`JavaBean` 规范的类，以学生类为例，标准代码如下：

```java
public class Student {
    private int sid;
    private String name;

    public Student() {
    }

    public Student(int sid, String name) {
        this.sid = sid;
        this.name = name;
    }

    public int getSid() {
        return sid;
    }

    public void setSid(int sid) {
        this.sid = sid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
```

> 通用快捷键:
>
> Windows：`Alt+Insert`；Mac：`Command+N ⌘N`。
>
> Windows 笔记本若 Insert 在 Fn 层，可能需要 `Fn+Alt+Insert`；Mac 使用上面的 `⌘N`。
>
> 先把光标放到类的代码内部，再打开 Code → Generate，选择 Constructor、Getter 或 Setter。Mac 默认 Keymap 对应 `⌘N`。来源：[JetBrains Generate](https://www.jetbrains.com/help/idea/generating-code.html)、[macOS Keymap](https://www.jetbrains.com/help/idea/reference-keymap-mac-default.html)。
>
> <img src="../../assets/1753518579737-a37846fdd1fe.png" alt="1753518579737" style="zoom:80%;" />

> 1.无参构造
>
> <img src="../../assets/1753518625332-7e8d95be033a.png" alt="1753518625332" style="zoom:80%;" />
>
> 2.有参构造
>
> <img src="../../assets/1753518677071-8ff5b920fc4e.png" alt="1753518677071" style="zoom:80%;" />
>
> 3.get/set方法
>
> <img src="../../assets/1753518749546-7bef24a707e2.png" alt="1753518749546" style="zoom:80%;" />
>
> 
>
> 
>

```java
public class Test01 {
    public static void main(String[] args) {
        Student s1 = new Student();
        s1.setSid(1);
        s1.setName("张三");
        System.out.println(s1.getSid()+"..."+s1.getName());

        System.out.println("==================");
        Student s2 = new Student(2, "李四");
        System.out.println(s2.getSid()+"..."+s2.getName());
    }
}
```

```java
小结:
  1.知道private的作用嘛?私有之后别的类不能直接调
  2.知道get/set方法的作用嘛?赋值取值
  3.知道this关键字的作用吗?区分重名的成员变量和局部变量,this后面的就是成员的
  4.知道无参构造作用嘛?new对象
  5.知道有参构造作用嘛?new对象的同时为属性赋值
  6.知道如何快速生成一个标准javabean嘛?
```

> 烧烤:一措再措
>
> 火锅:阳坊
>
> 螺蛳粉:肥姨妈
>
> 烤肉:嘿大福自助烤肉
>
> 配眼镜:潘家园北京眼镜城

# 第五章 static关键字

这一章主要讲解 `static` 如何修饰 Field 和 Method，以及使用 `static` 之后，Class 与 Object 之间的关系会发生什么变化。

理解 `static` 的核心，其实不是记住语法，而是理解一个问题：

**一个 Field 或 Method，究竟应该属于某一个 Object，还是属于整个 Class？**

- 非 `static`：属于 Object（Instance-level）。
- `static`：属于 Class（Class-level）。

这是整个 `static` 机制的设计基础。

## 5.1 为什么 Java 需要 `static`？

**从没有 `static` 的情况开始**

假设我们正在开发一个学生管理系统。

```
public class Student {
    int id;
    String name;
    String classRoom;
}
```

接着创建三个 Student Object：

```
Student s1 = new Student();
s1.id = 1;
s1.name = "Tom";
s1.classRoom = "Room 6";

Student s2 = new Student();
s2.id = 2;
s2.name = "Jack";
s2.classRoom = "Room 6";

Student s3 = new Student();
s3.id = 3;
s3.name = "Alice";
s3.classRoom = "Room 6";
```

此时，每个 Object 都拥有自己独立的 Field。

<img src="../../assets/CleanShot%202026-12-14%20at%2012.41.05%20PM.png" alt="CleanShot 2026-12-14 at 12.41.05 PM" style="zoom:80%;" />

这样设计对于 `id` 和 `name` 来说很合理，因为每个学生都有不同的 ID 和名字。

但是，假设系统中的所有学生永远使用同一个教室，那么每个 Object 都保存一个 `classRoom` 就没有必要了。

而且，如果所有学生需要更换教室：

```
s1.classRoom = "Room 7";
s2.classRoom = "Room 7";
s3.classRoom = "Room 7";
```

假如有 1000 个学生，就需要修改 1000 个 Object 中的 Field。

这就引出了一个设计需求：能不能让所有 Student Object 共享同一个 Field？

这就是 `static` 的其中一个用途。

**使用 `static` 解决问题**

```
public class Student {
    int id;
    String name;
    static String classRoom;
}
```

我们只需要给 `classRoom` 加上 `static`，它就从 Instance Variable 变成了 Class Variable。

<img src="../../assets/CleanShot%202026-12-14%20at%2012.41.32%20PM.png" alt="CleanShot 2026-12-14 at 12.41.32 PM" style="zoom:67%;" />

现在只需要修改一次：

```
Student.classRoom = "Room 7";
```

所有 Student Object 访问 `classRoom` 时，都会得到 `"Room 7"`。

这不是 Java 在背后帮你逐个修改 Object，而是因为**从一开始就只有一份共享的** `classRoom` **Field。**

## 5.2 `static` 的基本使用

`static` 可以修饰 Field 和 Method。本章主要讨论这两种情况。

**Static Variable**

```
public class Student {
    int id;                  // Instance Variable
    String name;             // Instance Variable
    static String classRoom; // Static Variable
}
```

访问方式：

```
// Instance Variable：通过 Object 访问
Student s1 = new Student();
s1.name = "Tom";

// Static Variable：通过 Class Name 访问
Student.classRoom = "Room 6";
```

其实 Java 也允许这样写：

```
s1.classRoom = "Room 7";
```

但是不推荐，因为这种写法容易让其他程序员误以为 `classRoom` 属于 `s1`，实际上它属于 `Student` Class。

**Static Method**

除了 Field，Method 也可以属于整个 Class。

例如，我们需要一个计算两个数字之和的功能。

如果没有 `static`：

```
public class Calculator {
    public int add(int a, int b) {
        return a + b;
    }
}
```

调用时必须创建或取得一个 Object：

```
Calculator calculator = new Calculator();

int result = calculator.add(10, 20);
```

但仔细想想，计算 `10 + 20` 为什么需要一个 Calculator Object？

这个 Method 不依赖任何 Object 的数据，只需要传入两个数字就能完成计算。

因此，我们可以将它设计成 Static Method：

```
public class Calculator {
    public static int add(int a, int b) {
        return a + b;
    }
}
```

现在就可以直接调用：

```
int result = Calculator.add(10, 20);
```

这也解释了为什么之前学习的 Java API 中，有些 Method 不需要 `new` 就可以使用。

```
Math.max(10, 20);

Arrays.sort(arr);

Integer.parseInt("123");

System.arraycopy(src, 0, dest, 0, 5);
```

因为这些都是 Static Method。

## 5.3 `static` 的四大特点

你的笔记中列出了四个特点。

| 特点                    | 背后的含义                                              |
| ----------------------- | ------------------------------------------------------- |
| 属于 Class              | 不属于某个特定 Object                                   |
| 随着 Class Loading 产生 | 不需要等待 Object 创建                                  |
| 可以优先于 Object 存在  | 不使用 `new` 也能访问                                   |
| 所有 Object 共享        | 同一个 Class 的所有 Instance 访问同一份 Static Variable |

严格来说，Class Loading、Linking 和 Initialization 是不同的阶段，笔记中的第二点是一种简化描述，后面会进一步解释。

## 5.4 `static` Member 的访问特点

这是本章最重要、也最容易混淆的部分。

你的笔记列出了四种访问关系。

| 从哪里访问      | Static Member | Instance Member |
| --------------- | ------------- | --------------- |
| Static Method   | 可以直接访问  | 不可以直接访问  |
| Instance Method | 可以直接访问  | 可以直接访问    |

以上指的是同一个 Class 中的直接访问，并且满足 Access Modifier 的限制。

但我不建议死记这个表格。只要理解 `this` 的存在，就能推导出所有规则。

**Instance Method 为什么可以访问 Instance Variable？**

```
public class Student {

    String name;

    public void showName() {
        System.out.println(name);
    }
}
```

假设有两个 Object：

```
Student s1 = new Student();
s1.name = "Tom";

Student s2 = new Student();
s2.name = "Jack";

s1.showName(); // Tom
s2.showName(); // Jack
```

问题来了：两个 Object 调用的是同一个 Method，为什么它知道应该打印哪个 `name`？

因为 Instance Method 拥有一个隐含的 Reference：`this`。

实际上：

```
public void showName() {
    System.out.println(name);
}
```

在这个例子中等价于：

```
public void showName() {
    System.out.println(this.name);
}
```

<img src="../../assets/CleanShot%202026-12-14%20at%2012.42.14%20PM.png" alt="CleanShot 2026-12-14 at 12.42.14 PM" style="zoom:67%;" />

this 决定了 Method 正在操作哪一个 Object

所以 Instance Method 知道应该访问哪一个 Object 的 Field。

**Static Method 为什么不能直接访问 Instance Variable？**

现在我们给 `showName()` 加上 `static`。

```
public class Student {

    String name;

    public static void showName() {
        System.out.println(name); // Compilation Error
    }
}
```

假设我们调用：

```
Student.showName();
```

Java 应该打印谁的名字？

是 Tom？Jack？还是 Alice？甚至有可能一个 Student Object 都还没有创建。

<img src="../../assets/CleanShot%202026-12-14%20at%2012.42.30%20PM.png" alt="CleanShot 2026-12-14 at 12.42.30 PM" style="zoom:67%;" />

这就是根本原因：

**Static Method 不属于任何特定 Object，因此没有** `this`**，也就不知道应该访问哪一个 Object 的 Instance Member。**

如果真的需要访问，只要明确提供 Object 就可以了。

方式一：创建 Object。

```
public static void showName() {
    Student s = new Student();
    s.name = "Tom";

    System.out.println(s.name);
}
```

方式二：通过 Parameter 接收已经存在的 Object。

```
public static void showName(Student s) {
    System.out.println(s.name);
}
Student s1 = new Student();
s1.name = "Tom";

Student.showName(s1); // Tom
```

所以，准确来说，并不是 Static Method 不能访问 Instance Member，而是**不能在没有指定 Object 的情况下直接访问。**

**为什么 Instance Method 可以访问 Static Variable？**

```
public class Student {

    String name;
    static String classRoom = "Room 6";

    public void showInfo() {
        System.out.println(name);
        System.out.println(classRoom);
    }
}
```

因为 `classRoom` 不需要任何 Object 就已经可以访问，所以 Instance Method 当然也可以访问它。

在这个例子中，完整的理解方式是：

```
public void showInfo() {
    System.out.println(this.name);
    System.out.println(Student.classRoom);
}
```

**完整代码总结**

```
public class Student {

    String name = "Tom";
    static String classRoom = "Room 6";

    public static void method1() {

        // 正确：static 访问 static
        System.out.println(classRoom);

        // 错误：没有指定 Object
        // System.out.println(name);

        // 错误：没有 this
        // method2();
    }

    public void method2() {

        // 正确：instance 访问 static
        System.out.println(classRoom);

        // 正确：instance 访问 instance
        System.out.println(name);

        // 正确：instance 调用 static method
        method1();
    }
}
```

记住一句话就够了：

**Instance Method 有** `this`**，Static Method 没有** `this`**。**

## 5.5 为什么 `main()` Method 是 `static`？

这是前面知识的一个很好应用。

从学习 Java 的第一天开始，你就一直在写：

```
public static void main(String[] args) {

}
```

在你笔记使用的 Java 17 中，传统程序入口 `main()` 必须使用 `static`。

当 Java Launcher 启动程序时，需要调用入口 Method。但此时不需要先创建入口 Class 的 Object。

由于 `main()` 是 Static Method，因此可以直接调用它。

可以概念性地理解为：

```
Main.main(args);
```

这也是为什么以下代码会报错：

```
public class Main {

    public void hello() {
        System.out.println("Hello");
    }

    public static void main(String[] args) {

        hello(); // Compilation Error
    }
}
```

而下面就没有问题：

```
public class Main {

    public static void hello() {
        System.out.println("Hello");
    }

    public static void main(String[] args) {

        hello(); // OK
    }
}
```

以前我们定义的 Method 几乎都带有 `static`，其实就是为了能够在 Static Method `main()` 中直接调用它们。

## 5.6 `static` 的使用场景

你的笔记重点介绍了 Utility Class。

**Utility Class**

假设你正在开发一个大型系统，里面有很多地方需要计算 Array 中所有元素的总和。

与其让每一个 Class 都重复实现这个功能，不如将它封装到一个通用的 Utility Class 中。

```
public class ArrayTools {

    // 防止外部代码创建 ArrayTools Object
    private ArrayTools() {}

    public static int getSum(int[] arr) {

        int sum = 0;

        for (int i = 0; i < arr.length; i++) {
            sum += arr[i];
        }

        return sum;
    }
}
```

其他 Class 可以直接使用：

```
int[] arr = {10, 20, 30, 40, 50};

int result = ArrayTools.getSum(arr);

System.out.println(result); // 150
```

**为什么 Constructor 要使用 `private`？**

因为 Utility Class 的功能不需要 Object。

下面这种行为没有必要：

```
ArrayTools tools = new ArrayTools();
```

既然没有创建 Object 的需求，那么直接通过 `private Constructor` 禁止外部创建即可。

这也是 `Math`、`Arrays`、`Collections` 等 Utility Class 所采用的设计方式。

**为什么不把所有 Member 都定义成 `static`？**

笔记主要从 Memory 占用的角度解释这个问题。不过，从 Software Design 的角度来看，还有一个更根本的原因：**不是所有数据都应该被共享。**

假设银行系统这样设计：

```
public class BankAccount {

    static double balance;
}
```

然后：

```
BankAccount account1 = new BankAccount();
BankAccount account2 = new BankAccount();

account1.balance = 1000;
account2.balance = 5000;

System.out.println(account1.balance);
```

你可能以为会输出 `1000`，实际上却输出 `5000`。

因为所有 BankAccount Object 都在共享同一个 `balance`。

决定是否使用 `static` 时，不应该只考虑它是否方便调用，而是应该考虑这个 Member 在逻辑上应该属于 Class 还是 Object。

**其他常见使用场景（补充知识）**

除了 Utility Class，`static` 还有很多重要用途。

| 使用场景                    | Example             |
| --------------------------- | ------------------- |
| Utility Method              | `Math.max()`        |
| Constant                    | `Math.PI`           |
| Shared Variable             | `Student.classRoom` |
| Object Counter              | `Student.count`     |
| Static Factory Method       | `LocalDate.now()`   |
| Static Initialization Block | `static { ... }`    |
| Static Nested Class         | `static class Node` |

例如，统计总共创建了多少个 Student Object：

```
public class Student {

    String name;
    static int count = 0;

    public Student(String name) {
        this.name = name;
        count++;
    }
}
Student s1 = new Student("Tom");
Student s2 = new Student("Jack");
Student s3 = new Student("Alice");

System.out.println(Student.count); // 3
```

这里的 `count` 记录所有 Student Object 的累计创建次数，而不是某一个 Student Object 自己的数据，因此适合使用 `static`。

不过，在 Multithreading 环境中，`count++` 本身并不是 Thread-safe 的。这个问题在后续学习 Multithreading 时会遇到。

## 5.7 Static Variable 的 Memory 原理

![Screenshot 2026-10-31 at 4.56.16 PM](../../assets/screenshot-2026-10-31-at-4-56-16-pm-ecdc6d864c43.png)

## 5.8 `static` 和 `final` 的区别

`static` 并不代表数据不能改变。

```
static int count = 0;

count = 10; // OK
count = 20; // OK
```

`static` 负责的是归属问题，`final` 负责的是限制重新赋值的问题。

| 定义                      | 含义                           |
| ------------------------- | ------------------------------ |
| `int x`                   | 每个 Object 独立，可以重新赋值 |
| `static int x`            | Class 共享，可以重新赋值       |
| `final int x = 10`        | 每个 Object 独立，不能重新赋值 |
| `static final int X = 10` | Class 共享，不能重新赋值       |

例如：

```
public class Config {

    public static final int MAX_RETRY = 3;
}
System.out.println(Config.MAX_RETRY);
```

这就是 Java 中常见的 Constant 定义方式。

## 5.9 Summary

|                        | Static Member               | Instance Member               |
| ---------------------- | --------------------------- | ----------------------------- |
| 归属                   | Class                       | Object                        |
| Field 数量             | 每个已加载的 Class 一份     | 每个 Object 一份              |
| 是否需要 Object        | 不需要                      | 需要                          |
| 推荐访问方式           | `ClassName.member`          | `object.member`               |
| Method 中是否有 `this` | 没有                        | 有                            |
| 生命周期               | 与 Class 有关               | 与 Object 有关                |
| 典型用途               | Shared Data、Utility Method | Object State、Object Behavior |

以后在设计 Class 时，你只需要问自己两个问题：

**对于 Field：** 这份数据应该由所有 Object 共享，还是每个 Object 独立拥有？

**对于 Method：** 这个功能是否需要依赖某一个特定 Object 的状态？

如果属于整个 Class，可以考虑 `static`；如果属于某一个 Object，就应该使用 Instance Member。

这才是 `static` 在 OOP 中最核心的设计思想。

> 注意： 
>
> 在 **Java 中，不存在 Static Local Variable**。
>
> `static` 可以修饰 Field、Method、Nested Class，也可以用于 Static Initialization Block，但是不能修饰 Local Variable。
