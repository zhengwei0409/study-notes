---
typora-copy-images-to: "../../assets"
---

# day09_面向对象

```java
课前回顾:
  1.对象数组:存的是对象,获取出来的还是对象
  2.继承:
    a.格式: 子类 extends 父类
    b.成员访问特点:
      成员变量:看等号左边是谁,先调用谁中的成员变量;子类没有,找父类
      成员方法:看等号右边是谁,先调用谁中的方法,子类没有,找父类
    c.方法的重写:子类中有一个和父类方法名以及参数列表都一样的方法
      检测: @Override
      使用场景:对父类中的方法进行升级改造
    d.继承中构造方法的特点:创建子类对象时先初始化父类 -> 构造第一行默认有一个super(),调用父类无参构造
    e.super关键字:代表的是父类引用
      super():调用父类构造方法
      super.变量名:调用父类成员变量
      super.方法名:调用父类成员方法
    f.this关键字:代表的是当前对象,哪个对象调用的this所在的方法,this就代表哪个对象
      this():调用本类(其实是当前对象)构造
      this.变量名:调用本类(其实是当前对象)成员变量
      this.方法名:调用本类(其实是当前对象)方法
    g:继承特点:
      继承不能多继承,只能单继承
      继承能多层继承
      一个父类可以有多个子类
          
今日重点:
  1.会定义抽象类以及抽象方法
  2.会重写抽象方法,进行实现
  3.会定义接口以及实现类
  4.会实现接口
  5.会在接口中定义抽象方法以及实现抽象方法
  6.知道接口的特点
```

# 第一章 抽象

<img src="../../assets/image-20260120094930283-422ca80a9dd6.png" alt="image-20260120094930283" style="zoom:80%;" />

## 1.1 抽象的介绍

```java
1.抽象方法和抽象类的形成:
  抽取出来的方法无法做具体实现,需要延伸到子类中做具体是实现,就可以定义成抽象方法,抽象方法所在的类一定是抽象类

2.抽象类定义:abstract
   public abstract class 类名{}
3.抽象方法定义:
   修饰符 abstract 返回值类型 方法名(parameter);

4.使用:
   a.定义子类,继承抽象父类
   b.必须重写父类中所有抽象方法
   c.创建子类对象(抽象类不能new对象)
      调用重写方法

 5.问题:继承是为了少写重复代码,但是在
    继承的基础上加了抽象方法,还必须在
    子类中重写,那么继承还有意义吗?有
   
 6.抽象是一种"代码的设计理念",可以将
    抽象类看做是一类事物的"标准",只要是我的子类,都必须要遵守我的规范,拥有我的功能,怎么算遵守了?->重写
```

```java
public abstract class Animal {
    public abstract void eat();
    public abstract void drink();
}
```

```java
public class Dog extends Animal{
    @Override
    public void eat() {
        System.out.println("狗啃骨头");
    }

    @Override
    public void drink() {
        System.out.println("狗用舌头卷水喝");
    }
}

```

```java
public class Cat extends Animal{
    @Override
    public void eat() {
        System.out.println("猫吃鱼");
    }

    @Override
    public void drink() {
        System.out.println("猫用舌头舔水喝");
    }
}

```

```java
public class Test01 {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.eat();
        dog.drink();
        System.out.println("===============");
        Cat cat = new Cat();
        cat.eat();
        cat.drink();
    }
}

```

## 1.2 抽象的注意事项

```java
1.抽象类不能直接new对象,只能创建非抽象子类的对象
2.抽象类中,可以有构造方法,是供子类创建对象时,初始化父类中属性使用的
3.抽象类中可以有成员变量,构造,成员方法
4.抽象类中不一定非得有抽象方法,但是有抽象方法的类一定是抽象类
5.抽象类的子类,必须重写父类中的所有抽象方法,否则,编译无法通过.除非该子类也是抽象类
```

```java
public abstract class Employee {
    private String name;
    private int age;

    public Employee() {
    }

    public Employee(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public abstract void work();
}

```

```java
public class Teacher extends Employee{
    public Teacher() {
    }

    public Teacher(String name, int age) {
        super(name, age);
    }

    @Override
    public void work() {
        System.out.println("涛哥在台上叭叭叭讲课");
    }
}

```

```java
public class Test01 {
    public static void main(String[] args) {
        Teacher t1 = new Teacher("涛哥", 14);
        System.out.println(t1.getName()+"..."+t1.getAge());
        t1.work();
    }
}

```

# 第二章 综合案例_作业

```java
某IT公司有多名员工，按照员工负责的工作不同，进行了部门的划分（研发部、维护部）。
研发部(Developer)根据所需研发的内容不同，又分为 JavaEE工程师 、Android工程师 ；
维护部(Maintainer)根据所需维护的内容不同，又分为 网络维护工程师(Network) 、硬件维护工程师(Hardware) 。

公司的每名员工都有他们自己的员工编号、姓名，并要做他们所负责的工作。

工作内容:
- JavaEE工程师： 员工号为xxx的 xxx员工，正在研发电商网站
- Android工程师：员工号为xxx的 xxx员工，正在研发电商的手机客户端软件
- 网络维护工程师：员工号为xxx的 xxx员工，正在检查网络是否畅通
- 硬件维护工程师：员工号为xxx的 xxx员工，正在修复电脑主板

请根据描述，完成员工体系中所有类的定义，并指定类之间的继承关系。进行XX工程师类的对象创建，完成工作方法的调用。
```

## 2.1 利用set赋值

```java

```

```java

```

```java

```

```java

```

## 2.2 利用构造赋值

```java

```

```java

```

```java

```

```java

```

# 第三章 接口

## 3.1 接口的介绍

<img src="../../assets/image-20260120112300450-1314b7b99c29.png" alt="image-20260120112300450" style="zoom:80%;" />

## 3.2 接口的定义以及使用

```java
1.接口:是一种标准,规范
2.接口定义:interface
   public interface 接口名{}
3.实现类定义:implements
   public class 实现类 implements 接口{}
4.接口中的成员:
   a.jdk8之前:
     抽象方法:public abstract 返回值类型 方法名(形参) -> 即使不写public abstract,默认也有
     成员变量:public static final 数据类型 变量名 = 值 -> 即使不写public static final 默认也有
   b.jdk8开始:
     默认方法 （default method）:
          public default 返回值类型 方法名(形参){
                    方法体 （method body）
                    return 结果
          }
     静态方法:
          public static 返回值类型 方法名(形参){
                  方法体
                  return 结果
          }
     c.jdk9开始:
        私有方法 -> 将public改成private
```

```java
使用:
  1.定义接口
  2.定义实现类,实现接口
  3.重写接口中的所有抽象方法
  4.创建实现类对象(接口不能new对象)
  5.调用重写方法
```

```java
public interface USB {
    public abstract void open();
    public abstract void close();
}

```

```java
public class Mouse implements USB{
    @Override
    public void open() {
        System.out.println("鼠标打开");
    }

    @Override
    public void close() {
        System.out.println("鼠标关闭");
    }
}
```

```java
public class Test01 {
    public static void main(String[] args) {
        Mouse m = new Mouse();
        m.open();
        m.close();
    }
}

```

## 3.3 接口中的成员

### 抽象方法

```java
1.格式:
  public abstract 返回值类型 方法名(形参);
2.注意:
  即使不写public abstract 默认也有
3.使用:
  通过实现类重写去使用
```

```java
public interface USB {
    public abstract void open();
    void close();
}
```

```java
public class Mouse implements USB{
    @Override
    public void open() {
        System.out.println("鼠标打开");
    }

    @Override
    public void close() {
        System.out.println("鼠标关闭");
    }

}
```

```java
public class Test01 {
    public static void main(String[] args) {
        Mouse m = new Mouse();
        m.open();
        m.close();
    }
}
```

### 默认方法

```java
1.格式:
  public default 返回值类型 方法名(形参){
      方法体
      return 结果    
  }
2.使用:
  a.定义实现类,实现接口/
  b.默认方法可重写可不重写
  c.创建实现类对象,调用默认方法
```

```java
public interface USB {
    //默认方法
    public default void methodDef(){
        System.out.println("接口中的默认方法");
    }
}
```

```java
public class Mouse implements  USB{
    @Override
    public void methodDef(){
        System.out.println("重写的接口中的默认方法");
    }
}

```

```java
public class Test01 {
    public static void main(String[] args) {
        Mouse mouse = new Mouse();
        mouse.methodDef();
    }
}
```

### 静态方法

```java
1.格式:
  public static 返回值类型 方法名(形参){
      方法体
      return 结果
  }
2.使用:
  接口名直接调用
注意： 静态方法不能被重写
```

```java
public interface USB {
    //静态方法
    public static void methodSta(){
        System.out.println("接口中的静态方法");
    }
}

```

```java
public class Test01 {
    public static void main(String[] args) {
        USB.methodSta();
    }
}
```

> 默认方法和静态方法的使用有啥意义:
>
> 将来我们开发都是面向接口编程-->都是先定义一个接口,这个接口相当于是"功能的大集合",接口中定义的都是我们要实现的功能,然后在具体的实现类中实现,但是如果我们要临时加一个小功能,这个小功能不需要几行代码,此时我们就没必要在接口中定义抽象方法了,再去实现类中实现了,所以我们就可以在接口中直接定义默认方法或者静态方法,在接口中直接实现了就完事了!

### 成员变量

```java
1.格式:
  public static final 数据类型 变量名 = 值
2.注意:
  a.即使不写public static final,默认也有
  b.习惯上我们将static final修饰的变量名写成大写
  c.成员变量需要自己手动赋值
3.使用:
  接口名直接调用
```

```java
public interface USB {
    public static final int NUM = 10;
    int NUM2 = 20;
}

```

```java
public class Test01 {
    public static void main(String[] args) {
        System.out.println(USB.NUM);
        System.out.println(USB.NUM2);
    }
}
```

### 私有方法 （没什么用，了解即可）

```java
1.格式:
  将public改成private
2. 私有的东西重写不了
```

```java
public interface USB {
    private void method(){
        System.out.println("接口中的私有方法");
    }
    
/*    public static void methodSta(){
        method();
    }*/

    public default void methodDef(){
        method();
    }
}
```

```java
public class Mouse implements  USB{

}
```

```java
public class Test01 {
    public static void main(String[] args) {
        Mouse mouse = new Mouse();
        mouse.methodDef();
    }
}

```

> 特殊语法:   接口名.super.方法名()
>
> 
>
> public class 实现类  implements 接口A,接口B{
>
> ​     @override
>
> ​     public void method(){
>
> ​         接口名.super.方法名()   // 调用哪一个接口的默认方法
>
> ​      }
>
> }
>
> public interface 接口A{
>
> ​    default void method(){
>
> ​     }
>
> }
>
> public interface 接口B{
>
> ​    default void method(){
>
> ​     }
>
> }

## 3.4 接口的特点

```java
1.接口一个多继承-> 一个接口可以继承一个或者多个接口
  public interface 接口A extends 接口B,接口C{}
2.接口可以多实现-> 一个实现类可以同时实现一个或者多个接口
  public class 实现类 implements 接口A,接口B{}
3.一个子类可以继承一个父类的同时实现一个或者多个接口
  public class Zi extends Fu implements 接口A,接口B{}
```

> 当一个类实现多个接口时,如果接口中的抽象方法有重名且参数一样的,只需要重写一次
>
> ```java
> public interface InterfaceA {
>     public abstract void method();
>     public abstract void method2();
> }
> ```
>
> ```java
> public interface InterfaceB {
>     public abstract void method();
>     public abstract void method2(int num);
> }
> 
> ```
>
> ```java
> public class InterfaceImpl implements InterfaceA, InterfaceB{
> 
>     @Override
>     public void method() {
>         System.out.println("重写的默认方法");
>     }
> 
>     @Override
>     public void method2(int num) {
>         System.out.println("重写的有参的method02");
>     }
> 
>     @Override
>     public void method2() {
>         System.out.println("重写的无参的method02");
>     }
> }
> 
> ```
>
> 当一个类实现多个接口时,如果默认方法有重名的,参数一样,默认方法必须要重写一次
>
> ```java
> public interface InterfaceA {
>     public abstract void method();
>     public abstract void method2();
>     
>     public default void methodDef(){
>         System.out.println("接口A中的默认方法");
>     }
> }
> 
> ```
>
> ```java
> public interface InterfaceB {
>     public abstract void method();
>     public abstract void method2(int num);
> 
>     public default void methodDef(){
>         System.out.println("接口B中的默认方法");
>     }
> }
> ```
>
> ```java
> public class InterfaceImpl implements InterfaceA, InterfaceB{
> 
>     @Override
>     public void method() {
>         System.out.println("重写的默认方法");
>     }
> 
>     @Override
>     public void method2(int num) {
>         System.out.println("重写的有参的method02");
>     }
> 
>     @Override
>     public void method2() {
>         System.out.println("重写的无参的method02");
>     }
> 
>     @Override
>     public void methodDef() {
>         System.out.println("重写的默认方法");
>     }
> }
> 
> ```

## 3.5 接口和抽象类的区别

```java
相同点:
  a.都位于继承的顶端,用于被其他类实现或者继承
  b.都不能new
  c.都包含抽象方法,其子类都必须重写这些抽象方法

不同点:
  a.抽象类:一般作为父类使用,可以有成员变量,构造,成员方法,抽象方法等
  b.接口:成员单一,一般抽取接口,抽取的都是方法,是功能的大集合
  c.类不能多继承,接口可以
```

<img src="../../assets/image-20260120154108647-c90f4feb637c.png" alt="image-20260120154108647" style="zoom:80%;" />

# 第四章 final关键字

这一章主要讲解 `final` 的五种使用方式：Class、Method、Member Variable、Local Variable 和 Object Reference。

不过，在学习这五种用法之前，我们应该先理解：**为什么 Java 需要设计** `final` **这个 Keyword？它究竟解决了什么问题？**

## 4.1 为什么需要 `final`？

在 Java 中，默认情况下，很多东西都是允许改变的。

例如：

```
int age = 18;
age = 20;
age = 30;
```

Variable 可以被重新赋值。

```
public class Animal {
    public void eat() {
        System.out.println("Eating");
    }
}
```

Class 可以被继承，Method 可以被 Override。

这些设计给了程序员很大的灵活性，但是有时候，我们并不希望这种灵活性存在。

例如，PI 的值不应该在程序运行过程中被意外修改，某个核心 Method 不应该被 Subclass 改写，某个 Class 的设计也可能不允许其他 Class 继承。

因此，Java 提供了 `final`，让程序员能够明确表达某种限制，并由 Compiler 强制执行，而不是依靠其他程序员自觉遵守。

`final` **的核心设计思想，就是限制某些东西被进一步改变。**

![CleanShot 2026-12-14 at 11.00.32 AM](../../assets/CleanShot%202026-12-14%20at%2011.00.32%20AM.png)

虽然课件将 `final` 分成五种使用方式，但从 Java 的语法角度来看，其实可以归纳为三类：Class、Method 和 Variable。Member Variable、Local Variable 和 Object Reference 都属于 Variable，只是使用场景不同。

## 4.2 `final` 修饰 Class

**被** `final` **修饰的 Class 不允许被继承。**

**普通 Class**

```
public class Animal {
}
public class Dog extends Animal {
}
```

这是合法的，因为普通 Class 默认允许 Inheritance（假设没有其他限制）。

**`final` Class**

```
public final class Animal {
}
public class Dog extends Animal { // Compilation Error
}
```

<img src="../../assets/CleanShot%202026-12-14%20at%2011.00.56%20AM.png" alt="CleanShot 2026-12-14 at 11.00.56 AM" style="zoom:67%;" />

**为什么要禁止 Inheritance？**

因为 Class 的设计者可能希望保护原本的行为，避免 Subclass 通过 Method Overriding 改变其设计保证。

一个非常经典的例子就是 Java 的 `String`。

```
public final class String {
    // ...
}
```

假设 `String` 允许被继承，那么其他程序员就可能创建自己的 Subclass，并 Override 某些 Method，破坏其他代码对 `String` 行为的预期。

因此，`String` 被设计为 `final` Class。

Java 中常见的 `final` Class 还有 `Integer`、`Double`、`Boolean` 和 `Math`。

**注意：** `final` Class 仍然可以创建 Object（只要 Constructor 可访问），也可以继承其他 Class、实现 Interface。它只是不能拥有 Subclass。

## 4.3 `final` 修饰 Method

被 `final` 修饰的 Method 不允许被 Override。

**普通 Method**

```
public class Animal {

    public void eat() {
        System.out.println("Animal is eating");
    }
}
public class Dog extends Animal {

    @Override
    public void eat() {
        System.out.println("Dog is eating");
    }
}
```

Subclass 可以通过 Overriding 改变 Superclass 的 Method 实现。

**`final` Method**

```
public class Animal {

    public final void eat() {
        System.out.println("Animal is eating");
    }
}
public class Dog extends Animal {

    @Override
    public void eat() { // Compilation Error
        System.out.println("Dog is eating");
    }
}
```

但是，`Dog` 仍然可以继承并调用 `eat()`。

```
Dog dog = new Dog();
dog.eat(); // Animal is eating
```

**`final` Class vs `final` Method**

![CleanShot 2026-12-14 at 11.01.32 AM](../../assets/CleanShot%202026-12-14%20at%2011.01.32%20AM.png)

**为什么 `final` 和 `abstract` 不能一起使用？**

```
public abstract final void eat(); // Compilation Error
```

因为两者的设计目的互相矛盾。

| Keyword    | 设计目的                             |
| ---------- | ------------------------------------ |
| `abstract` | 要求 Subclass 提供 Method 的具体实现 |
| `final`    | 禁止 Subclass Override Method        |

一个要求你实现，另一个禁止你 Override，自然不能同时存在。

同样的道理，Class 也不能同时被声明为 `abstract` 和 `final`。

**`final` Method 可以被 Overload 吗？**

可以。这是课件之外值得补充的一个知识点。

```
public final void eat() {
    System.out.println("Eating");
}

public void eat(String food) {
    System.out.println(food);
}
```

因为 Overloading 是定义不同 Parameter List 的 Method，而不是修改原本的 Method 实现。

`final` 禁止的是 Overriding，而不是 Overloading。

## 4.4 `final` 修饰 Member Variable

被 `final` 修饰的 Member Variable 只能被赋值一次。

```
public class Person {

    public final String name = "Tom";

}
```

之后不能再重新赋值：

```
Person p = new Person();

p.name = "Jack"; // Compilation Error
```

课件将这种 Variable 描述为相当于 Constant。更准确地说，它是不能被重新赋值的 Variable，但不一定是 Compile-time Constant。

**必须在声明时赋值吗？**

不一定。我们也可以在 Constructor 中进行第一次赋值。

```
public class Person {

    private final String name;

    public Person(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
```

使用：

```
Person p1 = new Person("Tom");
Person p2 = new Person("Jack");
```

![CleanShot 2026-12-14 at 11.02.04 AM](../../assets/CleanShot%202026-12-14%20at%2011.02.04%20AM.png)

这说明 `final` 并不是要求所有 Object 的 Field Value 都相同，而是要求**每个 Object 的这个 Field 只能被赋值一次。**

如果 Class 有多个 Constructor，那么每条正常完成初始化的 Constructor 路径，都必须保证该 `final` Field 已经被赋值。

**`static final` 是什么？**

你在实际开发中会经常看到：

```
public static final int MAX_RETRY = 3;
```

这里实际上组合了两个不同的 Keyword：

| Keyword        | 作用                               |
| -------------- | ---------------------------------- |
| `static`       | 属于 Class，而不是某个 Object      |
| `final`        | 不允许重新赋值                     |
| `static final` | Class 共享一个不能重新赋值的 Field |

例如：

```
public class Config {

    public static final int MAX_RETRY = 3;

    public static final int TIMEOUT = 5000;

    public static final String APP_NAME = "MyApp";
}
```

不需要创建 Object 就能使用：

```
System.out.println(Config.MAX_RETRY);
```

Java 的 Naming Convention 通常使用 `UPPER_SNAKE_CASE` 为 Constant 命名。

## 4.5 `final` 修饰 Local Variable

Local Variable 指的是在 Method、Block 或 Parameter 中声明的 Variable。

```
public static void main(String[] args) {

    final int i = 10;

    i = 20; // Compilation Error
}
```

同样，不允许第二次赋值。

但是允许延迟第一次赋值：

```
final int x;

x = 100; // 合法：第一次赋值

System.out.println(x);

x = 200; // Compilation Error
```

甚至可以根据不同的条件进行初始化：

```
final int discount;

if (isMember) {
    discount = 20;
} else {
    discount = 10;
}

System.out.println(discount);
```

虽然代码中出现了两条 Assignment Statement，但是每次执行时只会进入其中一个分支，所以是合法的。

Compiler 会检查每条可能的执行路径，确保 Variable 在被读取之前已经赋值，而且不会被重复赋值。

这个机制称为 **Definite Assignment Analysis**，是课件中初始化规则背后的原理。

**不同 `final` Variable 的初始化规则**

课件中的总结如下：

| Variable 类型    | 必须在声明时初始化？ | 可以初始化的位置                                     |
| ---------------- | -------------------- | ---------------------------------------------------- |
| Local `final`    | 否                   | 声明时或之后、使用前                                 |
| Instance `final` | 否                   | Declaration、Instance Initializer Block、Constructor |
| `static final`   | 否                   | Declaration、Static Initializer Block                |

它们的共同规则都是：必须完成初始化，并且不能重新赋值。

## 4.6 `final` 修饰 Object Reference

**这是整章最容易产生误解，也是最值得理解的部分。**

课件指出，使用 `final` 后，Object 的 Reference 不可以改变，但是 Object 内部的 Field Value 仍然可以改变。

day09_面向对象.md



例如：

```
final Student s1 = new Student(1, "Tom");

s1.setName("Jack");           // 合法

s1 = new Student(2, "Amy");   // Compilation Error
```

为什么会这样？

**从 Memory 的角度理解**

首先需要理解，下面这行代码实际上涉及两个不同的东西。

```
Student s1 = new Student(1, "Tom");
```

`s1` 是 Reference Variable，而 `new Student(1, "Tom")` 创建了一个 Object。

![CleanShot 2026-12-14 at 11.02.31 AM](../../assets/CleanShot%202026-12-14%20at%2011.02.31%20AM.png)

当我们加入 `final`：

```
final Student s1 = new Student(1, "Tom");
```

Java 锁定的是 `s1` 这个 Reference Variable，而不是 Heap 中的整个 Object。

**`final` 修饰 Array**

Array 同样属于 Reference Type，所以遵守相同规则。

```
final int[] arr = {1, 2, 3};

arr[0] = 100;               // 合法

arr = new int[]{4, 5, 6};   // Compilation Error
```

![CleanShot 2026-12-14 at 11.03.08 AM](../../assets/CleanShot%202026-12-14%20at%2011.03.08%20AM.png)

Array Reference 不能改变，但 Array Element 可以改变。

同样的规则也适用于 `ArrayList`、`HashMap` 等 Mutable Object。

```
final List<String> list = new ArrayList<>();

list.add("Tom");    // 合法
list.add("Jack");   // 合法
list.clear();       // 合法

list = new ArrayList<>(); // Compilation Error
```

## 4.7 `final` 和 Immutability 的区别

下面是课件之外的进一步延伸，这个区别在实际 Java 开发中非常重要。

很多初学者会认为：

```
final Student student = new Student();
```

就代表这个 Student Object 是 Immutable 的。

实际上不是。

| Concept          | 含义                                  |
| ---------------- | ------------------------------------- |
| `final` Variable | Variable 不能被重新赋值               |
| Immutable Object | Object 创建之后，其状态不能被改变     |
| Mutable Object   | Object 创建之后，其状态仍然可以被改变 |

这两个概念处于不同的层面。

例如，我们可以尝试设计一个 Immutable Class：

```
public final class Student {

    private final int id;
    private final String name;

    public Student(int id, String name) {
        this.id = id;
        this.name = name;
    }

    public int getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}
```

这里的设计包括：

- `final class`：禁止 Subclass 破坏原本的设计。
- `private`：禁止外部直接访问 Field。
- `final` Field：初始化之后不能重新赋值。
- 不提供 Setter：不允许外部修改 Object 的状态。

由于这里的 Field 是 `int` 和 Immutable 的 `String`，因此这种设计可以保证 Object 的 Immutability。

如果 Field 是 Array 或 `ArrayList` 等 Mutable Object，就还需要额外的保护，例如 Defensive Copy，单靠 `final` 是不够的。

## 4.8 实际 Java Backend 开发中的 `final`

一个非常常见的场景是 Spring Framework 中的 Constructor Injection。

```
@Service
public class UserService {

    private final UserMapper userMapper;

    public UserService(UserMapper userMapper) {
        this.userMapper = userMapper;
    }

    public User getUserById(Integer id) {
        return userMapper.selectById(id);
    }
}
```

为什么这里要使用 `final`？

因为 `UserService` 的 Dependency 在创建时就应该被确定下来，之后通常不应该被意外替换。

![CleanShot 2026-12-14 at 11.03.29 AM](../../assets/CleanShot%202026-12-14%20at%2011.03.29%20AM.png)

Dependency 在初始化时注入，之后 Reference 保持不变。

这能够提高代码的可预测性，减少意外修改，并明确表达 Class 的设计意图。不过，`final` 本身并不负责 Dependency Injection，也不会使 `UserMapper` 自动变成 Immutable Object。

## 4.9 知识点总结

| 使用位置         | 示例                        | 限制                     |
| ---------------- | --------------------------- | ------------------------ |
| Class            | `final class Animal`        | 不能被继承               |
| Method           | `final void eat()`          | 不能被 Override          |
| Member Variable  | `final int id`              | 不能重新赋值             |
| Local Variable   | `final int x = 10`          | 不能重新赋值             |
| Object Reference | `final Student s`           | 不能指向其他 Object      |
| Array Reference  | `final int[] arr`           | 不能指向其他 Array       |
| Static Field     | `static final int MAX = 10` | Class 共享且不能重新赋值 |



**最终，你不需要死记硬背五种用法。** 只需要理解 `final` 修饰的究竟是什么：修饰 Class 就限制 Inheritance，修饰 Method 就限制 Overriding，修饰 Variable 就限制 Reassignment。

尤其要记住：

`final` **Reference ≠ Immutable Object。**

# 第五章 权限修饰符

```java
1.概述:在java中,有四种权限修饰符
  public:公共的访问权限,被public修饰的在哪里都能使用
  protected:受保护的
  默认:成员变量和方法前面的权限修饰符啥也不用,不写
  private:私有的,只能在本类中使用
```

|                | public | protected | 默认 | private |
| -------------- | ------ | --------- | ---- | ------- |
| 同类           | yes    | yes       | yes  | yes     |
| 同包不同类     | yes    | yes       | yes  | no      |
| 不同包子父类   | yes    | yes       | no   | no      |
| 不同包非子父类 | yes    | no        | no   | no      |

```java
将来四种权限修饰符使用方式:
  1.属性:private修饰 -> 封装思想
  2.构造:public修饰 -> 便于创建对象(工具类除外)
  3.方法:public修饰 -> 便于调用
```

