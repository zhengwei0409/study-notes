---
typora-copy-images-to: "../../assets"
---

# day04._数组 array

```java
课前回顾:
  1.Scanner:键盘录入
    a.导包:import java.util.Scanner
    b.创建对象:Scanner 变量名 = new Scanner(System.in)
    c.调用方法:
      变量名.nextInt()录入整数
      变量名.next()录入字符串
  2.switch:
    a.格式:
      switch(变量名){
          case 目标值1:
              执行语句1;
              break;
          case 目标值2:
              执行语句2;
              break;
              ...
          default:
              执行语句n
              break;
      }
   b.执行流程:从上到下和case后面的目标值做匹配,匹配上哪个case就走哪个case对应的执行语句,break结束switch
             如果以上所有的case都没有匹配上,就走default对应的执行语句n
   c.没有break:会出现case的穿透性,从匹配上的case开始向下穿透执行,直到遇到break或者switch结束了为止
       
 3.if判断:
   a.格式:
     if(boolean表达式){
         执行语句
     }
   b.执行流程:先走if对应的boolean表达式,如果是true,就走if对应的执行语句,否则就不走
 4.if...else
   a.格式:
     if(boolean表达式){
         执行语句1
     }else{
         执行语句2
     }
   b.执行流程:
     先走if后面的boolean表达式判断,如果是true,就走if里面的执行语句1,否则就走else对应的执行语句2
 5.else...if
   a.格式:
     if(boolean表达式){
         执行语句1
     }else if(boolean表达式){
         执行语句2
     }...else{
         执行语句n
     }
   b.执行流程:
     从上到下挨个判断,哪个条件成立,就走哪个if对应的执行语句,如果以上所有的判断都不成立,就走else对应的执行语句n
 6.for循环:
   a.格式:
     for(初始化变量;比较;步进表达式){
         循环语句
     }
   b.执行流程:
     先初始化变量,比较,如果是true,就走循环语句,走步进表达式;再比较,如果还是true,继续循环,继续走步进表达式,再比较,直到比较为false,循环结束
   
 7.while循环:
   a.格式:
     初始化变量
     while(比较){
         循环语句
         步进表达式
     }
   b.执行流程:先初始化变量,比较,如果是true,就走循环语句,走步进表达式;再比较,如果还是true,继续循环,继续走步进表达式,再比较,直到比较为false,循环结束
       
 8.do...while
   a.格式:
     初始化变量
     do{
         循环语句
         步进表达式
     }while(比较);
   b.执行流程:
     先初始化变量,走循环语句,走步进表达式,比较,如果是true,继续循环,继续步进,再比较,直到比较为false,循环结束
         
 9.循环控制语句:
   break:结束循环
   continue:结束本次循环,进入下一次循环
 10.死循环:条件永远是true
 11.嵌套循环:
    先走外层循环,再走内层循环,内层循环就一直循环,直到内层循环结束,外层循环进入到下一次循环,直到外层循环都结束了整体结束
 12.Random随机数:
    a.导包:import java.util.Random
    b.创建对象:Random 变量名 = new Random()
    c.调用方法:
      变量名.nextInt(int bound) -> 在0-(bound-1)之间随机一个整数
          
今日重点:
  1.知道数组的作用
  2.知道数组的特点
  3.会定义数组,为数组存元素,取元素,遍历元素
```

# 第一章 数组的介绍以及定义

```java
1.概述:数组是一个容器,本身属于引用类型
2.作用:
  一次存多个数据
3.特点:
  a.定长(定义数组的时候长度为多少,后续不能更改)
  b.既能存储基本类型,也能存储引用类型的数据
4.定义:
  a.动态初始化 Dynamic Initialization:
    数据类型[] 数组名 = new 数据类型[数组长度] -> 常用 
    数据类型 数组名[] = new 数据类型[数组长度] -> 常用 
        
    等号左边的数据类型: 规定数组中元素的类型
    []:代表数组
    数组名:见名知意
    new:创建数组
    new后面的数据类型:要和等号左边的数据类型一致
    [数组长度]:给数组规定长度,最多能存多少个数据
        
  b.静态初始化 Static Initialization:
    数据类型[] 数组名 = new 数据类型[]{元素1,元素2...} ->不常用
    数据类型 数组名[] = new 数据类型[]{元素1,元素2...} ->不常用  
  c.简化静态初始化 implified Static Initialization:
    数据类型[] 数组名 = {元素1,元素2...} -> 静态初始化中最常用的格式
   
 注意：
	- 声明 variable 并初始化 array 时，可以省略 new int[]。
	- 单独赋值、return 或作为 method argument 时，必须使用 new int[]{...} 来直接创建并初始化 array。
  - 使用 new 创建一维 array 时，要么指定 length，要么提供 Array Initializer，不能两者同时指定，也不能两者都不指定。
  
```

> | Syntax                             | 合法？ | 结果              |
> | ---------------------------------- | ------ | ----------------- |
> | `int[] arr = {1, 2, 3};`           | ✅      | `[1,2,3]`         |
> | `int[] arr = new int[]{1, 2, 3};`  | ✅      | `[1,2,3]`         |
> | `int[] arr = new int[5];`          | ✅      | `[0,0,0,0,0]`     |
> | `int[] arr = new int[5]{1, 2, 3};` | ❌      | Compilation Error |
> | `int[] arr = new int[];`           | ❌      | Compilation Error |
> | `int[] arr = new int[]{};`         | ✅      | Empty array       |

```java
public class Demo01Array {
    public static void main(String[] args) {
        //动态初始化
        int[] arr1 = new int[3];
        String[] arr2 = new String[3];
        
        //静态初始化
        int[] arr3 = {1,2,3,4,5};
        String[] arr4 = {"努尔哈赤","皇太极","顺治","康熙","雍正","乾隆","嘉庆","道光","咸丰","同治","光绪","宣统"};
    }
}
```

> 将8种基本数据类型的数组定义一遍 -> 动态 初始化 以及 静态初始化

# 第二章 操作数组

## 2.1 获取数组的长度

```java
1.格式:
  数组名.length
2.注意:
  数组中的length,不是一个方法,而是数组中的一个属性
```

```java
public class Demo02Array {
    public static void main(String[] args) {
        int[] arr = {2,21,23,341,4,4,3,3,5,65,67,7,7};
        System.out.println(arr.length);
    }
}
```

## 2.2 索引 Index

```java
1.概述:元素在数组中的位置(编号,下标)
2.特点:
  a.从0开始的,最大索引是 数组的长度-1(数组名.length-1)
  b.索引是唯一的  
3.注意:
  我们操作元素,都是根据索引来操作的 -> 存,取
```

<img src="../../assets/image-20260113095029357-b7380e124528.png" alt="image-20260113095029357" style="zoom:80%;" />

## 2.3 存储元素

```java
1.格式:
  数组名[索引值] = 元素 -> 将元素存储到数组的指定索引位置上
```

```java
public class Demo03Array {
    public static void main(String[] args) {
        int[] arr = new int[3];
        //存元素
        arr[0] = 100;
        arr[1] = 200;
        arr[2] = 300;
        //arr[3] = 400;
        System.out.println(arr[0]);
        System.out.println(arr[1]);
        System.out.println(arr[2]);
    }
}
```

## 2.4 获取元素

```java
 1.格式:
   数组名[索引值]
 2.注意:
   a.数组不能直接输出数组名,因为直接输出数组名会输出数组在内存中的地址值
 3.地址值:
   引用类型数据在内存中保存的唯一编号,我们可以通过这个唯一编号,在内存中找到这个数据
```

```java
public class Demo04Array {
    public static void main(String[] args) {
        int[] arr = new int[3];
        arr[0] = 100;
        arr[1] = 200;
        arr[2] = 300;
        System.out.println(arr);//[I@776ec8df
        System.out.println(arr[0]);
        System.out.println(arr[1]);
        System.out.println(arr[2]);
    }
}

```

<img src="../../assets/image-20260113102428005-2d6535acfb65.png" alt="image-20260113102428005" style="zoom:80%;" />

> arr1[0] = arr2[1] -> 将arr2这个数组的1索引上的元素取出来放到arr1这个数组的0索引上

## 2.5 遍历数组

> `.fori` 在 Windows / Mac 都是输入数组名后按 `Tab` 展开。来源：[JetBrains Postfix completion](https://www.jetbrains.com/help/idea/postfix-code-completion.html)。

```java
1.概述:挨个将数组中的元素获取出来
2.快捷键:
  Windows / Mac: 数组名.fori -> Tab 展开
```

```java
public class Demo05Array {
    public static void main(String[] args) {
        int[] arr = {1,2,3,4,5};
        for (int i = 0; i < arr.length; i++) {
            System.out.println(arr[i]);
        }
    }
}
```

## 2.6 操作数组时容易出现的问题

### 数组索引越界异常_ArrayIndexOutOfBoundsException

```java
1.出现的原因:操作的索引超出了数组的索引范围
```

```java
public class Demo06Array {
    public static void main(String[] args) {
        int[] arr = new int[3];
        arr[0] = 100;
        arr[1] = 200;
        arr[2] = 300;
        System.out.println(arr[0]);
        System.out.println(arr[1]);
        System.out.println(arr[2]);
        //System.out.println(arr[3]);
        //System.out.println(arr[-1]);
    }
}
```

<img src="../../assets/image-20260113105144572-542e1d560b24.png" alt="image-20260113105144572" style="zoom:80%;" />

### 空指针异常_NullPointerException

```java
1.出现的原因:如果一个引用类型为null,再操作这个引用类型数据,就会出现空指针异常
```

```java
public class Demo07Array {
    public static void main(String[] args) {
        int[] arr = new int[3];
        System.out.println(arr.length);//3
        arr = null;
        System.out.println(arr.length);//空指针异常 NullPointerException
    }
}
```

<img src="../../assets/image-20260113110130045-6c076b0c9aec.png" alt="image-20260113110130045" style="zoom:80%;" />

> 以上两个问题,不需要练习,只需要知道以上两个问题出现的原因即可
>

## 2.7 静态初始化和动态初始化区别

```java
1.动态初始化:定义的时候只指定了元素类型以及长度,但是还没有存具体的值(但是有默认值)
           整数默认值 0
           小数默认值 0.0
           字符默认值 '\u0000' (空白字符,转成int值也是0)
           布尔默认值 false
           引用类型默认值 null
    
           当我们只只知道元素类型以及存储的元素个数,但是不知道后续具体存啥,我们就可以用动态初始化定义数组
    
2.静态初始化:定义的时候直接存了具体的值,我们可以根据存的数据个数来确定数组长度
           当我们定义的时候知道存啥,就可以使用静态初始化了
```

# 第三章 数组练习

## 3.1 练习

```java
获取数组最大值
步骤:
  1.定义数组,随意存点数据
  2.定义一个变量max,用于接收两个元素之间的较大值
  3.遍历数组,将每一个元素获取出来
  4.判断,如果max小于遍历出来的元素,证明遍历出来的元素大,就将大的给max
  5.输出max
```

```java
public class Demo01GetMax {
    public static void main(String[] args) {
        //1.定义数组,随意存点数据
        int[] arr = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};
        //2.定义一个变量max,用于接收两个元素之间的较大值
        int max = arr[0];
        //3.遍历数组,将每一个元素获取出来
        for (int i = 1; i < arr.length; i++) {
        //4.判断,如果max小于遍历出来的元素,证明遍历出来的元素大,就将大的给max
            if (max<arr[i]){
                max = arr[i];
            }
        }
        //5.输出max
        System.out.println(max);
    }
}
```

<img src="../../assets/image-20260113113253919-612545d57194.png" alt="image-20260113113253919" style="zoom:80%;" />

## 3.2 练习

```java
随机产生10个[0,100]之间整数，统计既是3又是5，但不是7的倍数的个数
步骤:
  1.创建长度为10的数组以及Random对象以及统计的count变量
  2.产生10个随机数放到数组中
  3.遍历数组,在遍历的过程中判断,符合条件的count++
  4.输出count    
```

```java
public class Demo02Count {
    public static void main(String[] args) {
        //1.创建长度为10的数组以及Random对象以及统计的count变量
        int[] arr = new int[10];
        Random rd = new Random();
        int count = 0;
        //2.产生10个随机数放到数组中
        for (int i = 0; i < arr.length; i++) {
            arr[i] = rd.nextInt(101);
        }
        //3.遍历数组,在遍历的过程中判断,符合条件的count++
        for (int i = 0; i < arr.length; i++) {
            if (arr[i]%3==0 && arr[i]%5==0 && arr[i]%7!=0){
                count++;
            }
        }
        //4.输出count层
        System.out.println(count);
    }
}
```

## 3.3 练习

```java
用一个数组存储本组学员的姓名，从键盘输入，并遍历显示
```

```java
自己写
```

## 3.4 练习

```java
需求:
  1.定义一个数组 int[] arr = {1,2,3,4}
  2.遍历数组,输出元素按照[1,2,3,4]
```

```java
public class Demo03Print {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4};
        System.out.print("[");
        for (int i = 0; i < arr.length; i++) {
            if (i == arr.length - 1) {
                System.out.print(arr[i] + "]");
            } else {
                System.out.print(arr[i] + ",");
            }
        }
    }
}
```

> 利用字符串拼接的方式拼成[1,2,3,4]
>
> ```java
> public class Demo03Print {
>     public static void main(String[] args) {
>         int[] arr = {1, 2, 3, 4};
>         /*System.out.print("[");
>         for (int i = 0; i < arr.length; i++) {
>             if (i == arr.length - 1) {
>                 System.out.print(arr[i] + "]");
>             } else {
>                 System.out.print(arr[i] + ",");
>             }
>         }*/
>         //定义一个String
>         String str = "[";
>         for (int i = 0; i < arr.length; i++) {
>             if (i==arr.length-1){
>                 str += arr[i] + "]";
>             }else{
>                 str += arr[i] + ",";
>             }
>         }
>         System.out.println(str);
>     }
> }
> 
> ```
>
> <img src="../../assets/image-20260113141225199-4fa0468cdd68.png" alt="image-20260113141225199" style="zoom:80%;" />

## 3.5 练习

```java
键盘录入一个整数,找出整数在数组中存储的索引位置
```

```java
public class Demo04Search {
    public static void main(String[] args) {
        int[] arr = {11,22,33,44,55,66};
        Scanner sc = new Scanner(System.in);
        int data = sc.nextInt();
        //遍历数组,用data和每一个遍历出来的元素进行比较
        for (int i = 0; i < arr.length; i++) {
            if (data==arr[i]){
                System.out.println(i);
            }
        }
    }
}

```

```java
问题升级:如果找不到输出-1
```

```java
public class Demo04Search {
    public static void main(String[] args) {
        int[] arr = {11,22,33,44,55,66};
        Scanner sc = new Scanner(System.in);
        int data = sc.nextInt();

        //定义一个标记,表示数组中是否有这个数据
        int flag = 0;

        //遍历数组,用data和每一个遍历出来的元素进行比较
        for (int i = 0; i < arr.length; i++) {
            if (data==arr[i]){
                System.out.println(i);
                flag++;
            }
        }
        
        /*
           循环之后,如果flag还是0,证明在循环的过程中if语句就没有执行过
           if没有执行过,证明数组中没有我们想要找的元素
         */
        if (flag==0){
            System.out.println(-1);
        }
    }
}
```

# 第四章 **JVM Runtime Data Areas（运行时内存区域）**

这一章主要讲的是 **Java Memory Model 中的 JVM Runtime Data Areas（运行时内存区域），以及 Array 在内存中是如何存储和操作的。**

不过，严格来说，JVM Runtime Data Areas 和 Java Memory Model（JMM）是两个不同的概念。这里主要学习的是前者，JMM 则主要涉及多线程之间的内存可见性、原子性和执行顺序。

要真正理解这一章，你需要解决以下几个问题：

- Java 程序运行时，数据存在哪里？
- 为什么需要 Heap 和 Stack？
- `new` 关键字在内存中做了什么？
- 为什么两个 Array 变量有时候互不影响，有时候却会互相影响？

## 4.1 为什么 JVM 需要划分内存？

假设我们有以下 Java 程序：

```
public class Test {
    public static void main(String[] args) {
        int a = 10;
        int[] arr = new int[3];
    }
}
```

当程序运行时，JVM 需要保存很多不同类型的信息，例如：

- `Test` Class 的结构信息。
- `main()` Method 的执行状态。
- Local Variable `a` 的值。
- `arr` 所引用的 Array Object。
- 当前 Thread 执行到了哪一条指令。

这些数据具有不同的生命周期和用途。如果所有数据都采用相同的管理方式，内存分配、Method 调用、Thread 管理以及垃圾回收都会变得更加困难。

因此，JVM 在逻辑上将运行时内存划分成不同的区域，每个区域负责不同的事情。

## 4.2 JVM 的五大内存区域

<img src="../../assets/CleanShot%202026-12-14%20at%201.32.40%20PM.png" alt="CleanShot 2026-12-14 at 1.32.40 PM" style="zoom:87%;" />

| 内存区域            | 主要用途                        | 是否共享 |
| ------------------- | ------------------------------- | -------- |
| Heap                | 存储 Objects 和 Arrays          | 是       |
| JVM Stack           | 管理 Java Method 的执行         | 否       |
| Method Area         | 保存 Class 结构及 Method 等信息 | 是       |
| Native Method Stack | 支持 Native Method 的执行       | 否       |
| PC Register         | 记录当前执行的 JVM 指令位置     | 否       |

**Heap**

Heap 主要用于存储运行时创建的 Objects 和 Arrays。

例如：

```
new Student();
new String("Hello");
new int[3];
```

从 JVM 的逻辑内存模型来看，这些 Objects 都是在 Heap 中分配的。

Heap 中的 Objects 不会因为某个 Method 执行结束就立即被删除，因为其他 Method 或 Thread 可能仍然需要使用它们。

当一个 Object 不再能够通过 GC Roots 被访问时，它就有资格被 Garbage Collector（GC）回收。

**Heap 中的默认值**

当你创建 Array 或 Object 时，Java 会自动初始化 Array Elements 和 Instance Fields。

| Data Type                      | Default Value |
| ------------------------------ | ------------- |
| `byte`, `short`, `int`, `long` | `0`           |
| `float`, `double`              | `0.0`         |
| `char`                         | `'\u0000'`    |
| `boolean`                      | `false`       |
| Reference Type                 | `null`        |

例如：

```
int[] arr = new int[3];
```

虽然没有手动赋值，但是 Array 中的三个 Elements 都会被初始化为 `0`。

需要注意，**Local Variable 不享有这种自动默认值机制。**

```
int a;
System.out.println(a); // Compilation Error
```

**JVM Stack**

Stack 主要负责管理 Method 的执行过程。

每当一个 Java Method 被调用时，JVM 就会为这个 Method 创建一个 **Stack Frame**，并将它放入当前 Thread 的 JVM Stack 中。

例如：

```
public static void main(String[] args) {
    int a = 10;
    int result = add(a, 20);
}

public static int add(int x, int y) {
    int sum = x + y;
    return sum;
}
```

![CleanShot 2026-12-14 at 1.33.46 PM](../../assets/CleanShot%202026-12-14%20at%201.33.46%20PM.png)

为什么叫 Stack？因为 Method 的调用与结束遵循 **LIFO（Last In, First Out）** 的规律。

最后被调用的 Method，通常最先执行结束。

一个 Stack Frame 主要包含：

- **Local Variable Table**：保存 Parameters 和 Local Variables。
- **Operand Stack**：保存计算过程中的临时数据。
- **Dynamic Linking**：支持运行时解析 Method、Field 等引用。
- **Method Return Information**：支持 Method 执行结束后返回调用者。

当 Method 执行结束，它对应的 Stack Frame 就会被移除。

**Method Area**

Method Area 主要保存 JVM 加载 Class 后所需要的结构信息。

例如：

```
public class Student {

    private String name;
    private int age;

    public void study() {
        System.out.println("Studying");
    }
}
```

JVM 加载 `Student.class` 后，需要知道：

- Class 的名称。
- 有哪些 Fields。
- 有哪些 Methods。
- 每个 Method 的 Bytecode。
- Runtime Constant Pool。
- Class 的继承关系等信息。

为什么需要单独保存这些信息？

假设我们创建了 1,000 个 `Student` Objects，没有必要让每个 Object 都保存一份完整的 `study()` Method 代码。

它们可以共享同一份 Class 和 Method 相关信息。

<img src="../../assets/CleanShot%202026-12-14%20at%201.34.53%20PM.png" alt="CleanShot 2026-12-14 at 1.34.53 PM" style="zoom:80%;" />

另外，Method Area 是 JVM Specification 定义的逻辑概念，而 Metaspace 是 HotSpot JVM 从 Java 8 开始用于存储 Class Metadata 的一种具体实现机制。两者不能完全画上等号。

**Native Method Stack**

Java 并不是所有功能都完全使用 Java 代码实现的。

有些功能需要与 Operating System 或底层硬件交互，因此 Java 可以通过 JNI（Java Native Interface）调用使用 C、C++ 等语言实现的 Native Method。

例如：

```
public native int hashCode();
```

这里的 `native` 表示这个 Method 的实现不是普通的 Java Method Body。

Native Method Stack 就是用来支持这些 Native Methods 的执行。

图片中提到 Native Method 都由 C 编写，并且因为 C 没有开源，所以看不到源码，这个说法并不准确。Native Method 可以由多种语言实现，而且 OpenJDK 中许多 Native Method 的实现都是开源的。

**PC Register**

PC 是 Program Counter 的缩写。

一个 Java 程序可以同时运行多个 Threads。CPU 可能先执行 Thread A，再切换到 Thread B，随后重新执行 Thread A。

那么 Thread A 如何知道自己之前执行到了哪里？

PC Register 就用于记录当前 Thread 执行的 JVM 指令的位置（执行 Native Method 时，其值在 JVM Specification 中未定义）。

![CleanShot 2026-12-14 at 1.35.10 PM](../../assets/CleanShot%202026-12-14%20at%201.35.10%20PM.png)

因为每个 Thread 的执行进度不同，所以每个 Thread 都需要独立的 PC Register。

注意，JVM 的 PC Register 是 JVM 层面的逻辑概念，不等同于 CPU 的物理 Register。

## 4.3 Java 程序是如何进入内存的？

图片中的第一张流程图描述的是从 Java Source Code 到程序执行的整个过程。

```
public class Test {
    public static void main(String[] args) {
        int[] arr = new int[3];
    }
}
```

<img src="../../assets/CleanShot%202026-12-14%20at%201.35.28%20PM.png" alt="CleanShot 2026-12-14 at 1.35.28 PM" style="zoom:80%;" />

整个过程可以分为四个阶段：

| 阶段              | 发生了什么                                                   |
| ----------------- | ------------------------------------------------------------ |
| Compilation       | `javac` 将 `.java` 编译为 `.class`                           |
| Class Loading     | JVM 加载 Class，建立相关的 Class 信息                        |
| Method Invocation | 调用 `main()`，创建 Stack Frame                              |
| Object Allocation | 执行 `new int[3]`，在 Heap 中创建 Array，并将 Reference 赋值给 `arr` |

这里最重要的是理解最后一个阶段。

## 4.4 Array 的内存分配

**一个 Array 的内存结构**

首先看这行代码：

```
int[] arr = new int[3];
```

不要把它理解成一个整体，而是拆成三个部分：

![CleanShot 2026-12-14 at 1.35.44 PM](../../assets/CleanShot%202026-12-14%20at%201.35.44%20PM.png)

`arr` 本身并不是 Array Object，它是一个 **Reference Variable**，用于引用 Array Object。

真正的 Array Object 是通过 `new int[3]` 创建的。

所以，当我们执行：

```
arr[2] = 100;
```

实际上发生了三件事：

1. 从 Local Variable `arr` 获取 Reference。
2. 通过 Reference 找到对应的 Array Object。
3. 修改该 Array Object 中 Index 为 `2` 的 Element。

`arr` 保存的 Reference 并没有发生改变，改变的是 Heap 中 Array Object 的内容。

**两个独立 Array 的内存结构**

假设我们执行以下代码：

```
int[] arr = new int[3];
arr[2] = 100;

int[] arr2 = new int[3];
arr2[2] = 200;

System.out.println(arr[2]);  // 100
System.out.println(arr2[2]); // 200
```

这里有两个 `new`，所以创建了两个独立的 Array Objects。

<img src="../../assets/CleanShot%202026-12-14%20at%201.36.20%20PM.png" alt="CleanShot 2026-12-14 at 1.36.20 PM" style="zoom:80%;" />

两个 Reference Variables，两个 Array Objects

虽然两个 Array 的 Data Type 和 Length 完全一样，但是它们仍然是两个不同的 Objects。

因此：

```
arr[2] = 100;
```

只会修改 Array A，不会影响 Array B。

这就像你买了两台完全相同型号的手机。即使型号一样，在其中一台手机上删除照片，也不会直接删除另一台手机的照片。

**两个 Reference Variables 指向同一个 Array**

现在看第三种情况：

```
int[] arr = new int[3];
arr[2] = 100;

int[] arr2 = arr;
arr2[2] = 200;

System.out.println(arr[2]);  // 200
System.out.println(arr2[2]); // 200
```

这里最大的区别是：

```
int[] arr2 = arr;
```

我们没有使用 `new`，因此没有创建新的 Array Object。

这行代码只是将 `arr` 中保存的 Reference 复制给 `arr2`。

<img src="../../assets/CleanShot%202026-12-14%20at%201.36.40%20PM.png" alt="CleanShot 2026-12-14 at 1.36.40 PM" style="zoom:80%;" />

无论你通过 `arr` 还是 `arr2` 修改 Array，最终操作的都是同一个 Array Object。

这种现象在 Programming 中称为 **Aliasing**，即多个 References 引用同一个 Object。

## 4.5 理解 Primitive Type 和 Reference Type 的区别

这是理解上一节的核心知识。

**Primitive Type 的赋值**

```
int a = 10;
int b = a;

b = 20;

System.out.println(a); // 10
System.out.println(b); // 20
```

<img src="../../assets/CleanShot%202026-12-14%20at%201.37.00%20PM.png" alt="CleanShot 2026-12-14 at 1.37.00 PM" style="zoom:67%;" />

复制的是 Primitive Value

因为 `b = a` 复制的是整数值 `10`，所以之后修改 `b` 不会影响 `a`。

**Reference Type 的赋值**

```
int[] a = {10};
int[] b = a;

b[0] = 20;

System.out.println(a[0]); // 20
System.out.println(b[0]); // 20
```

<img src="../../assets/CleanShot%202026-12-14%20at%201.37.16%20PM.png" alt="CleanShot 2026-12-14 at 1.37.16 PM" style="zoom:67%;" />

复制的是 Reference，而不是 Object

其实 Java 的赋值规则一直都是一致的：**Assignment 会复制右边表达式的值。**

区别只是在于这个值究竟是 Primitive Value，还是 Reference Value。

| 对比                | Primitive Type  | Reference Type           |
| ------------------- | --------------- | ------------------------ |
| 示例                | `int a = 10`    | `int[] arr = new int[3]` |
| 变量保存的内容      | Primitive Value | Reference Value          |
| Assignment 复制什么 | Primitive Value | Reference Value          |
| 是否复制 Object     | 不涉及          | 否                       |
| 是否可能共享 Object | 否              | 是                       |

这也是为什么 Java 被称为 **Pass by Value**，即使传递的是 Object Reference，复制的仍然是 Reference Value。

## 4.6 修改 Object 和修改 Reference 的区别

这是一个非常容易混淆，但非常重要的知识点。

**修改 Object**

```
int[] arr = {100};
int[] arr2 = arr;

arr2[0] = 200;
```

结果：

```
arr[0];  // 200
arr2[0]; // 200
```

因为两个变量引用同一个 Object。

**修改 Reference**

```
int[] arr = {100};
int[] arr2 = arr;

arr2 = new int[]{200};
```

结果：

```
arr[0];  // 100
arr2[0]; // 200
```

<img src="../../assets/CleanShot%202026-12-14%20at%201.37.38%20PM.png" alt="CleanShot 2026-12-14 at 1.37.38 PM" style="zoom:67%;" />

<img src="../../assets/CleanShot%202026-12-14%20at%201.37.50%20PM.png" alt="CleanShot 2026-12-14 at 1.37.50 PM" style="zoom:67%;" />

请特别注意这两种操作的区别：

```
arr2[0] = 200;          // 修改 Object 的内容

arr2 = new int[]{200};  // 修改变量保存的 Reference
```

前者改变 Heap 中的 Object，后者改变变量所引用的 Object。

## 4.7 如果真的想复制一个 Array 呢？

如果你希望 `arr2` 拥有与 `arr` 相同的内容，但是修改 `arr2` 不会影响 `arr`，那么需要创建一个新的 Array Object，并复制其 Elements。

例如使用 `clone()`：

```
int[] arr = {10, 20, 30};

int[] arr2 = arr.clone();

arr2[0] = 100;

System.out.println(arr[0]);  // 10
System.out.println(arr2[0]); // 100
```

也可以使用：

```
int[] arr2 = Arrays.copyOf(arr, arr.length);
```

不过，对于存储其他 Objects 的 Array，例如 `Student[]`，这两种方法都是 **Shallow Copy**。它们会创建新的 Array Object，但其中的 Elements 仍可能引用相同的 `Student` Objects。

## 4.8 Summary

<img src="../../assets/CleanShot%202026-12-14%20at%201.38.12%20PM.png" alt="CleanShot 2026-12-14 at 1.38.12 PM" style="zoom:80%;" />

这一章最重要的不是背诵 JVM 的五大内存区域，而是建立以下思维方式：

**Variable、Reference 和 Object 是三个不同的概念。Reference Variable 保存的是 Reference，而不是 Object 本身。复制 Reference 并不会复制 Object。**

掌握了这个概念之后，后续学习 OOP、`final`、Pass by Value、Shallow Copy、Deep Copy、Garbage Collection，甚至 LeetCode 中的 Linked List、Tree 和 Graph，都会容易很多，因为它们都建立在同样的 Reference 机制之上。

# 第五章 数组复杂操作_数组扩容

```java
1.定义一个数组,存储1,2,3,将其扩容到长度为5
```

```java
public class Demo04Array {
    public static void main(String[] args) {
        int[] arr1 = {1,2,3};
        int[] arr2 = new int[5];

        //将arr1中的元素放到arr2中
        for (int i = 0; i < arr1.length; i++) {
            arr2[i] = arr1[i];
        }

        //将arr2的地址值给arr1
        arr1 = arr2;

        for (int i = 0; i < arr1.length; i++) {
            System.out.println(arr1[i]);
        }
    }
}
```

<img src="../../assets/image-20260113162438223-53ec794c2c44.png" alt="image-20260113162438223" style="zoom:80%;" />

