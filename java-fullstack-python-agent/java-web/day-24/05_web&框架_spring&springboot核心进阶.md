---
typora-copy-images-to: "../../assets"
---

# 05 Web&框架：Spring & Spring Boot 核心进阶

## 1. Spring 进阶：AOP & 声明式事务

### 1.1 AOP 面向切面编程思维

AOP 是一种 Programming Paradigm，主要目的是：

**将多个 Method 中重复出现的公共功能独立出来，并在不修改原有 Business Logic 的情况下，自动执行这些公共功能。**

要理解 AOP，首先要理解它为什么会出现，而不是直接学习它的 Annotation。

#### 1.1.1 AOP 主要解决什么问题？

**① Without AOP**

假设我们正在开发一个 Shopping System，其中有三个 Service：

- `UserService`：管理用户。
- `OrderService`：管理订单。
- `PaymentService`：处理付款。

现在，公司要求每个 Service Method 在执行前后都必须记录 Log。

```
public class UserService {

    public void saveUser() {
        System.out.println("Method started");

        // Business Logic
        userMapper.insert(user);

        System.out.println("Method finished");
    }

    public void deleteUser() {
        System.out.println("Method started");

        // Business Logic
        userMapper.deleteById(id);

        System.out.println("Method finished");
    }
}
```

你会发现，每个 Method 都包含两种不同的 Logic。

| Logic          | 作用                   |
| -------------- | ---------------------- |
| Business Logic | 新增用户、删除用户     |
| Logging Logic  | 记录 Method 的执行情况 |

如果整个 Project 有 100 个 Method，我们就需要重复编写 100 次 Logging Logic。如果以后需要修改 Log Format，又需要修改这 100 个 Method。

这会导致 Code Duplication、Coupling 和较高的维护成本。

**② With AOP**

我们可以把 Logging Logic 独立出来，交给 Spring AOP 自动执行。

原来的 `UserService` 就可以简化成：

```
public class UserService {

    public void saveUser() {
        userMapper.insert(user);
    }

    public void deleteUser() {
        userMapper.deleteById(id);
    }
}
```

![AOP 如何减少重复 Logging？](../../assets/redrawn/aop-shared-logging.png)

Logging 只是其中一个例子。AOP 还经常用于：

| 公共功能               | 用途                    |
| ---------------------- | ----------------------- |
| Logging                | 记录 Method 的执行情况  |
| Authorization          | 检查用户是否拥有权限    |
| Transaction Management | 管理 Commit 和 Rollback |
| Performance Monitoring | 统计 Method 的执行时间  |
| Caching                | 检查和更新 Cache        |

这些功能并不是不重要，而是它们不属于某个 Method 独有的核心职责。

**③ 为什么叫 Aspect-Oriented Programming？**

先理解两个术语：

- **Core Concern**：某个 Module 的核心职责，例如创建订单、处理付款。
- **Cross-Cutting Concern**：横跨多个 Module 的共同需求，例如 Logging。

![Aspect 为什么叫“切面”？](../../assets/redrawn/aspect-crosses-business-modules.png)

这些公共需求就像一个横向的平面，穿过不同的 Business Module。

我们将处理这些公共需求的 Logic 封装成独立的 **Aspect**。

因此：

| OOP                                      | AOP                                  |
| ---------------------------------------- | ------------------------------------ |
| Object-Oriented Programming              | Aspect-Oriented Programming          |
| 围绕 Object 和 Class 组织代码            | 围绕 Cross-Cutting Concerns 组织代码 |
| 关注不同 Object 的职责                   | 关注多个 Object 共同需要的功能       |
| Encapsulation、Inheritance、Polymorphism | Aspect、Advice、Pointcut             |

**AOP 不是用来取代 OOP，而是补充 OOP。**

#### 1.1.2 AOP 底层依赖的技术

现在有一个问题：我们没有在 `saveUser()` 中编写 Logging Logic，Spring 是如何在执行它之前和之后自动打印 Log 的？

答案是 **Proxy Pattern**。

**① Proxy Pattern**

Proxy Pattern 是 23 种 GoF Design Patterns 之一，属于 Structural Design Pattern。

> **什么是 Design Pattern？**
>
> 在 Software Development 中，Developer 经常遇到一些重复出现的设计问题。
>
> 例如：
>
> - 如何确保一个 Class 只有一个 Instance？
> - 如何让两个不兼容的 Interface 一起工作？
> - 如何在不修改原有 Class 的情况下增加功能？
> - 如何降低不同 Class 之间的 Coupling？
>
> 经过多年的开发经验，人们总结出了一些可重复使用的解决方案，这些解决方案就叫 **Design Patterns**。
>
> Design Pattern 不是 Library、Framework 或具体的代码，而是一种经过实践验证的代码设计方案。
>
> **什么是 GoF Design Patterns？**
>
> GoF 是 **Gang of Four** 的缩写，指四位 Software Engineering 领域的作者。
>
> 他们在 1994 年出版了一本非常经典的书：
>
> <img src="https://images.openai.com/static-rsc-4/9OH3k3tVTPPF3Tr7ppSib_oyLOZtABcV2Lyr9vMGnPvbB76xesb9NmHldie8vXuLkgyr4mB4Rh991pUwt6xlKFbE6vyAiaxeJtBtFzBzqaGh_CzLdtZokW2UCsojpTjpcV9EeBJlywiHdB8PWE0kmpBIKNsxI3j2PHvvJY-G1PJ84aSxxsSOvwBHAiCL7WkA?purpose=fullsize" alt="Addison-Wesley Professional Computing Design Patterns: Elements of Reusable Object-Oriented Software, (Hardcover) - Walmart.com" style="zoom:50%;" />
>
> **Design Patterns: Elements of Reusable Object-Oriented Software**
>
> 这本书总结了 23 种常见的 Object-Oriented Design Patterns，后来被广泛称为 GoF Design Patterns。
>
> 他们将这 23 种 Design Patterns 分为三个类别：
>
> ![GoF Design Patterns 的三组](../../assets/redrawn/gof-pattern-groups.png)

Proxy 就是一个中间人，负责代替你与真正的 Object 交互。

例如，你想出租房子：

- Target：房东，真正提供房子的人。
- Proxy：房产中介，负责寻找租客、检查身份、安排签合同。
- Client：租客。

租客不需要直接联系房东，而是通过中介完成相关操作。

在 Java 中也是一样。

<img src="../../assets/redrawn/proxy-intermediary-analogy.png" alt="Proxy 像一个代办中介" style="zoom:47%;" />

<img src="../../assets/img004-1748047077240-6-6d7a687902f7.png" alt="./images" style="zoom:67%;" />

使用代理后：

<img src="../../assets/img005-e54648591547.png" alt="./images" style="zoom:67%;" />



**② Static Proxy**

Static Proxy 指的是由 Developer 手动编写 Proxy Class。

**Step 1：定义 Interface**

```
public interface UserService {
    void saveUser();
}
```

**Step 2：编写 Target Class**

```
public class UserServiceImpl implements UserService {

    @Override
    public void saveUser() {
        System.out.println("Saving user...");
    }
}
```

**Step 3：编写 Proxy Class**

```
public class UserServiceProxy implements UserService {

    private UserService target = new UserServiceImpl();

    @Override
    public void saveUser() {

        System.out.println("Before method");

        target.saveUser();

        System.out.println("After method");
    }
}
```

**Step 4：调用 Proxy Object**

```
UserService service = new UserServiceProxy();

service.saveUser();
```

Output：

```
Before method
Saving user...
After method
```

你会发现，我们没有修改 `UserServiceImpl`，但成功为它增加了 Logging 功能。

**为什么叫 Static Proxy？**

因为 `UserServiceProxy` 这个 Class 是我们提前手动编写好的，而不是在 Runtime 自动生成的。

它的问题是，如果还有 `OrderService`、`PaymentService` 等其他 Interface 需要同样的 Logging 功能，我们通常又需要编写其他 Proxy Class，导致重复代码再次出现。

因此，我们需要 Dynamic Proxy。

**③ Dynamic Proxy**

Dynamic Proxy 的核心思想是：

**不需要 Developer 手动编写 Proxy Class，而是通过程序在 Runtime 自动生成 Proxy Class。**

Developer 主要负责定义需要增加的 Logic。

Java 中常见的两种 Dynamic Proxy 技术是 JDK Dynamic Proxy 和 CGLIB Dynamic Proxy。

**JDK Dynamic Proxy**

JDK Dynamic Proxy 基于 Interface 工作。

<img src="../../assets/redrawn/jdk-dynamic-proxy-dispatch.png" alt="JDK Dynamic Proxy 调用链" style="zoom:47%;" />

假设我们已经有 `UserService` 和 `UserServiceImpl`，现在可以通过 JDK 提供的 `Proxy.newProxyInstance()` 创建 Proxy Object。

```
UserService target = new UserServiceImpl();

UserService proxy = (UserService) Proxy.newProxyInstance(
    target.getClass().getClassLoader(),
    target.getClass().getInterfaces(),
    (proxyObj, method, args) -> {

        System.out.println("Before method");

        Object result = method.invoke(target, args);

        System.out.println("After method");

        return result;
    }
);

proxy.saveUser();
```

最重要的是第三个 Parameter：

```
(proxyObj, method, args) -> {
    // Additional Logic
}
```

这是一个 Lambda Expression，用来提供 `InvocationHandler` 这个 Functional Interface 的 Implementation。

| Parameter  | 含义                             |
| ---------- | -------------------------------- |
| `proxyObj` | 生成的 Proxy Object              |
| `method`   | 当前被调用的 Method              |
| `args`     | 调用该 Method 时传入的 Arguments |

其中：

```
method.invoke(target, args);
```

使用 Java Reflection 执行真正的 Target Method。

这种写法的好处是，我们不需要提前知道被调用的是 `saveUser()`、`deleteUser()` 还是其他 Method，通用的 Logging Logic 都可以复用。

**CGLIB Dynamic Proxy**

如果 Target Class 没有实现任何 Interface，怎么办？

CGLIB 可以通过 Inheritance 生成 Proxy Class。

<img src="../../assets/redrawn/cglib-subclass-interception.png" alt="CGLIB 用 Subclass 做 Proxy" style="zoom:50%;" />

你可以把 CGLIB 自动生成的 Class 想象成类似下面的代码：

```
public class UserServiceProxy extends UserService {

    @Override
    public void saveUser() {

        System.out.println("Before method");

        super.saveUser();

        System.out.println("After method");
    }
}
```

这只是帮助理解的示意代码，实际的 CGLIB 实现更加复杂。

**④ 三种 Proxy 对比**

| 特性             | Static Proxy | JDK Dynamic Proxy            | CGLIB Dynamic Proxy             |
| ---------------- | ------------ | ---------------------------- | ------------------------------- |
| Proxy Class      | 手动编写     | 自动生成                     | 自动生成                        |
| 生成时间         | 提前编写     | Runtime                      | Runtime                         |
| 实现方式         | 手动实现     | Interface                    | Inheritance                     |
| 必须有 Interface | 不一定       | Yes                          | No                              |
| 核心 API         | —            | `Proxy`、`InvocationHandler` | `Enhancer`、`MethodInterceptor` |

补充：CGLIB 依赖 Inheritance，因此无法代理 `final` Class，也无法通过 Override 增强 `final` Method。

#### 1.1.3 AOP 核心术语

AOP 有几个经常出现的术语。先理解它们的作用，再学习 Annotation 会容易很多。

假设我们有以下三个 Class：

```
public class UserService {
    public void saveUser() { ... }
    public void deleteUser() { ... }
}

public class OrderService {
    public void createOrder() { ... }
    public void cancelOrder() { ... }
}

public class ProductService {
    public void addProduct() { ... }
    public void deleteProduct() { ... }
}
```

现在，我们有一个需求：

**每次执行** `UserService` **和** `OrderService` **的 Method 之前，都自动打印一条 Log。**

我们将通过这个需求理解所有 AOP Terminology。

**Concern**

Concern 在这里表示程序需要关注或处理的某件事情。

例如，一个 Shopping System 需要关注：

- 用户管理
- 订单管理
- Logging
- Security
- Transaction Management

这些都是不同的 Concerns。

其中又可以分为两种：

| 类型                  | 含义                       | Example            |
| --------------------- | -------------------------- | ------------------ |
| Core Concern          | 某个 Module 的核心职责     | 创建订单、删除用户 |
| Cross-Cutting Concern | 多个 Module 共同需要的功能 | Logging、Security  |

为什么叫 **Cross-Cutting Concern**？

因为 Logging 并不只属于 `UserService`，它横跨多个不同的 Service。

<img src="../../assets/redrawn/cross-cutting-concern-examples.png" alt="什么是 Cross-Cutting Concern？" style="zoom:50%;" />

AOP 就是专门帮助我们分离和管理 Cross-Cutting Concerns 的编程思想。

**Join Point**

**Join Point 是程序执行过程中，可以加入额外 Logic 的位置。**

在 Spring AOP 中，Join Point 指的是 Method Execution。

假设以下 Methods 都可以被 Spring AOP 拦截：

<img src="../../assets/redrawn/spring-aop-join-point-examples.png" alt="Join Point 是可能被增强的执行点" style="zoom:50%;" />

为什么叫 Join Point？

可以理解为 Business Logic 和 Additional Logic 能够结合的执行位置。

注意，Join Point 并不代表我们已经添加了额外的 Logic，它只是一个可以应用额外 Logic 的位置。

**Pointcut**

刚才我们有六个可以被增强的 Methods。

但是，我们只想为 `UserService` 和 `OrderService` 添加 Logging，而不想增强 `ProductService`。

因此，我们需要一个筛选规则，决定哪些 Join Points 应该被选中。

**这个筛选规则就叫 Pointcut。**

<img src="../../assets/redrawn/pointcut-matching-services.png" alt="Pointcut 如何筛选 Join Points？" style="zoom:50%;" />

在 Spring AOP 中，可以使用 Pointcut Expression 来描述这个规则。

例如：

```
execution(* com.example.service.UserService.*(..))
```

这表示选择 `UserService` 中的所有符合条件的 Methods。

现在不需要理解这个 Expression 的具体语法，只需要知道它是一个筛选规则。

**Join Point 是可以选择的位置，Pointcut 是选择这些位置的规则。**

**Advice**

现在，我们已经知道哪些 Methods 需要被增强。

接下来的问题是：

- 要为这些 Methods 增加什么 Logic？
- 应该在什么时候执行这些 Logic？

这就是 Advice 负责的事情。

例如：

```
public void printLog() {
    System.out.println("Method started");
}
```

这是我们想要增加的 Logging Logic。

然后，我们可以使用 `@Before` 指定在 Target Method 执行之前运行这个 Logic。

```
@Before("...")
public void printLog() {
    System.out.println("Method started");
}
```

这个 `printLog()` 就是一个 **Advice Method**。

Advice 在普通 English 中表示建议，但在 AOP 中是一个专有术语，表示在特定执行位置应用的额外行为。

Spring AOP 提供五种 Advice：

![Spring AOP 的五种 Advice](../../assets/redrawn/spring-aop-five-advice-types.png)

| Advice            | 什么时候执行                      |
| ----------------- | --------------------------------- |
| `@Before`         | Method 执行之前                   |
| `@AfterReturning` | Method 正常返回之后               |
| `@AfterThrowing`  | Method 抛出 Exception 之后        |
| `@After`          | Method 结束之后，无论正常还是异常 |
| `@Around`         | 包围整个 Method Execution         |

可以借助已经学过的 `try...catch...finally` 来理解它们的执行位置：

```
try {
    // @Before

    target.method();

    // @AfterReturning

} catch (Throwable e) {

    // @AfterThrowing
    throw e;

} finally {

    // @After
}
```

而 `@Around` 可以包围整个过程。

| Term                  | 简单解释                                                     |
| --------------------- | ------------------------------------------------------------ |
| Cross-Cutting Concern | 多个 Method 共同需要的功能，例如 Logging                     |
| Advice                | 实际要增加的 Logic，以及它的执行时机                         |
| Join Point            | 可以应用 Advice 的执行位置；Spring AOP 中是 Method Execution |
| Pointcut              | 决定哪些 Join Points 会被选中的规则                          |
| Aspect                | 将 Pointcut 和 Advice 组织在一起的 Module                    |
| Target                | 真正执行 Business Logic 的 Object                            |
| Proxy                 | 包含额外行为、负责间接调用 Target 的 Object                  |
| Weaving               | 将 Aspect 应用到 Target 的过程                               |

特别注意 **Join Point 和 Pointcut 的区别**：

假设系统有 100 个可以被增强的 Method Execution，而我们只想为 20 个 Service Method 添加 Logging。

这 100 个可选的执行位置是潜在的 Join Points，而负责选出那 20 个位置的规则就是 Pointcut。

**AOP、Dynamic Proxy 和 Spring AOP 的关系**

![Join Point、Pointcut 和 Advice 怎么配合？](../../assets/redrawn/join-point-pointcut-advice.png)

AOP 本身不是一个 Framework，而是一种编程思想。Spring AOP 才是实现这种思想的 Framework。

另外，**AspectJ** 也是一个 AOP Framework。Spring AOP 借用了 AspectJ 的 Annotation 和 Pointcut Expression，但两者的底层实现机制并不完全相同。

<img src="../../assets/aopimg006-1716953659294-ce5531f23013.png" style="zoom:67%;" />



#### 1.1.4 AOP 快速体验

**① 加入依赖**

在 IoC 测试工程环境的基础上，额外再增加下面依赖：

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aop</artifactId>
</dependency>
```

**② 准备被代理的目标资源**

接口

```java
public interface Calculator {
    
    int add(int i, int j);
    
    int sub(int i, int j);
    
    int mul(int i, int j);
    
    int div(int i, int j);
}
```

纯净的实现类

在 Spring 下工作，所有的一切都必须放在 IoC 容器中。现在接口的实现类是 AOP 要代理的目标类，所以它也必须放入 IoC 容器。

```java
@Component
public class CalculatorPureImpl implements Calculator {
    
    @Override
    public int add(int i, int j) {
    
        int result = i + j;
    
        System.out.println("方法内部 result = " + result);
    
        return result;
    }
    
    @Override
    public int sub(int i, int j) {
    
        int result = i - j;
    
        System.out.println("方法内部 result = " + result);
    
        return result;
    }
    
    @Override
    public int mul(int i, int j) {
    
        int result = i * j;
    
        System.out.println("方法内部 result = " + result);
    
        return result;
    }
    
    @Override
    public int div(int i, int j) {
    
        int result = i / j;
    
        System.out.println("方法内部 result = " + result);
    
        return result;
    }
}
```

**③ 创建切面类**

```java
// @Aspect表示这个类是一个切面类
@Aspect
// @Component注解保证这个切面类能够放入 IoC 容器
@Component
public class LogAspect {
        
    // @Before注解：声明当前方法是前置通知方法
    // value属性：指定切入点表达式，由切入点表达式控制当前通知方法要作用在哪一个目标方法上
    @Before(value = "execution(public int com.atguigu.aop.api.Calculator.add(int,int))")
    public void printLogBeforeCore() {
        System.out.println("[AOP前置通知] 方法开始了");
    }
    
    @AfterReturning(value = "execution(public int com.atguigu.aop.api.Calculator.add(int,int))")
    public void printLogAfterSuccess() {
        System.out.println("[AOP返回通知] 方法成功返回了");
    }
    
    @AfterThrowing(value = "execution(public int com.atguigu.aop.api.Calculator.add(int,int))")
    public void printLogAfterException() {
        System.out.println("[AOP异常通知] 方法抛异常了");
    }
    
    @After(value = "execution(public int com.atguigu.aop.api.Calculator.add(int,int))")
    public void printLogFinallyEnd() {
        System.out.println("[AOP后置通知] 方法最终结束了");
    }
    
}
```

or

```
@Aspect
@Component
public class LogAspect {

    @Before("execution(* com.example.Calculator.add(..))")
    public void printLogBefore() {

        System.out.println("Method started");
    }

    @AfterReturning("execution(* com.example.Calculator.add(..))")
    public void printLogAfter() {

        System.out.println("Method returned successfully");
    }
}
```

其中：

```
execution(* com.example.Calculator.add(..))
```

就是 Pointcut Expression，告诉 Spring 这些 Advice 应该应用到哪个 Method。

**④ 测试**

```java
@SpringBootTest
public class AOPTest {
    
    @Autowired
    private Calculator calculator;
    
    @Test
    public void testAnnotationAOP() {
    
        int add = calculator.add(10, 2);
        System.out.println("方法外部 add = " + add);
    
    }
    
}
```

打印效果如下：

> [AOP前置通知] 方法开始了
> 方法内部 result = 12
> [AOP返回通知] 方法成功返回了
> [AOP后置通知] 方法最终结束了
> 方法外部 add = 12

**Spring 在底层做了什么？**

最关键的是这一行：

```
@Autowired
private Calculator calculator;
```

对于这个符合 Pointcut 条件的 Bean，Spring 注入的是经过增强的 Proxy Object，而不是直接注入原始的 Target Object。

<img src="../../assets/redrawn/spring-injects-calculator-proxy.png" alt="@Autowired 注入的是哪个 Calculator？" style="zoom:67%;" />

这就是为什么我们没有在 `CalculatorPureImpl` 中编写 Logging Logic，Logging 却依然能够执行。

**Spring Boot 默认使用哪种 Proxy？**

Spring Boot 2.0+ 默认使用 CGLIB Proxy。如果希望优先使用 JDK Dynamic Proxy，可以设置：

```
spring.aop.proxy-target-class=false
```

前提是 Target 提供了合适的 Interface。

#### 1.1.5 AOP 细节技术

**如何获取 Target Method 的信息？**

假设我们不只是想打印 `Method started`，还想知道哪个 Method 被执行，以及传入了什么 Arguments。

可以使用 `JoinPoint`。

```
@Before("execution(* com.example.Calculator.*(..))")
public void before(JoinPoint joinPoint) {

    String name = joinPoint.getSignature().getName();

    Object[] args = joinPoint.getArgs();

    System.out.println("Method: " + name);
    System.out.println("Args: " + Arrays.toString(args));
}
```

当执行：

```
calculator.add(10, 2);
```

Output：

```
Method: add
Args: [10, 2]
```

Spring 会自动将 `JoinPoint` Object 传入 Advice Method。

其他常见的信息获取方式：

| 需要的信息    | 获取方式                              |
| ------------- | ------------------------------------- |
| Method Name   | `joinPoint.getSignature().getName()`  |
| Arguments     | `joinPoint.getArgs()`                 |
| Target Object | `joinPoint.getTarget()`               |
| Return Value  | `@AfterReturning` 的 `returning` 属性 |
| Exception     | `@AfterThrowing` 的 `throwing` 属性   |

**例如，获取 Return Value**

```
@AfterReturning(
    value = "execution(* com.example.Calculator.*(..))",
    returning = "result"
)
public void afterReturning(Object result) {
    System.out.println("Result: " + result);
}
```

`returning = "result"` 对应 Method Parameter 中的 `result`。Spring 会自动将 Target Method 的 Return Value 传入这个 Parameter。

<img src="../../assets/img026-8d51675bd11c.png" alt="images" style="zoom:67%;" />

**例如，获取 Exception Value**

<img src="../../assets/img027-e6499df0cb2c.png" alt="images" style="zoom:67%;" />

在异常通知中，通过@AfterThrowing注解的throwing属性获取目标方法抛出的异常对象

```java
// @AfterThrowing注解标记异常通知方法
// 在异常通知中获取目标方法抛出的异常分两步：
// 第一步：在@AfterThrowing注解中声明一个throwing属性设定形参名称
// 第二步：使用throwing属性指定的名称在通知方法声明形参，Spring会将目标方法抛出的异常对象从这里传给我们
@AfterThrowing(
        value = "execution(public int com.atguigu.aop.api.Calculator.add(int,int))",
        throwing = "targetMethodException"
)
public void printLogAfterCoreException(JoinPoint joinPoint, Throwable targetMethodException) {
    
    String methodName = joinPoint.getSignature().getName();
    
    System.out.println("[AOP异常通知] "+methodName+"方法抛异常了，异常类型是：" + targetMethodException.getClass().getName());
}
```

打印效果局部如下：

> [AOP异常通知] div方法抛异常了，异常类型是：java.lang.ArithmeticException
>
> java.lang.ArithmeticException: / by zero
>
> at com.atguigu.aop.imp.CalculatorPureImpl.div(CalculatorPureImpl.java:42)
> at sun.reflect.NativeMethodAccessorImpl.invoke0(Native Method)
> at sun.reflect.NativeMethodAccessorImpl.invoke(NativeMethodAccessorImpl.java:62)
> at sun.reflect.DelegatingMethodAccessorImpl.invoke(DelegatingMethodAccessorImpl.java:43)
> at java.lang.reflect.Method.invoke(Method.java:498)
> at org.springframework.aop.support.AopUtils.invokeJoinpointUsingReflection(AopUtils.java:344)

**Pointcut Expression**

Pointcut Expression 的作用是告诉 Spring 哪些 Method 需要应用 Advice。

<img src="../../assets/img028-3bf18cd22d54.png" alt="images" style="zoom:80%;" />

<img src="../../assets/redrawn/pointcut-expression-breakdown.png" alt="读懂 execution() Pointcut" style="zoom:60%;" />

不一定要指定所有信息，也可以使用 Wildcard。

| Wildcard             | 含义                            |
| -------------------- | ------------------------------- |
| `*`                  | 匹配任意名称或类型              |
| `..`（Package 中）   | 任意数量的 Package 层级         |
| `..`（Parameter 中） | 任意数量、任意类型的 Parameters |

常见例子：

```
execution(* com.example.Calculator.add(..))
```

匹配 `Calculator` 的所有 `add` Methods。

```
execution(* com.example.Calculator.*(..))
```

匹配 `Calculator` 的所有 Methods。

```
execution(* com.example.service..*.*(..))
```

匹配 `service` Package 及其 Subpackages 中的所有 Methods。

<img src="../../assets/apoimg011-1716953835995-32ada3884e62.png" style="zoom: 50%;" />

**使用 `@Pointcut` 复用 Expression**

如果多个 Advice 使用相同的 Pointcut Expression，就没有必要重复编写。

```
@Aspect
@Component
public class LogAspect {

    @Pointcut("execution(* com.example.service..*.*(..))")
    public void serviceMethods() {}

    @Before("serviceMethods()")
    public void before() {
        System.out.println("Method started");
    }

    @After("serviceMethods()")
    public void after() {
        System.out.println("Method finished");
    }
}
```

注意：

```
public void serviceMethods() {}
```

这个 Method 没有任何 Business Logic。它只是用来为 Pointcut Expression 提供一个可以被引用的名称。

以后只需要修改一处 Expression，两个 Advice 的适用范围就会一起改变。



**`@Around` Advice**

`@Around` 是功能最灵活的 Advice，因为它可以控制 Target Method 什么时候执行，甚至决定是否执行。

**语法要点**

- 使用@Around注解声明环绕通知
- 使用ProceedingJoinPoint参数获取目标方法细节
- 通过调用ProceedingJoinPoint的proceed()方法调用目标方法
- 环绕通知方法内部通常使用 try...catch...finally 结构编写代码
- 环绕通知一定要记得把目标方法的返回值返回

例如，我们希望统计所有 Service Method 的执行时间：

```
@Around("execution(* com.example.service..*.*(..))")
public Object measureTime(
        ProceedingJoinPoint joinPoint) throws Throwable {

    long start = System.currentTimeMillis();

    try {
        return joinPoint.proceed();
    } finally {
        long end = System.currentTimeMillis();

        System.out.println("Execution time: "
                + (end - start) + " ms");
    }
}
```

最重要的一行：

```
joinPoint.proceed();
```

它负责继续执行后续的 Advice Chain，最终执行 Target Method。

如果不调用 `proceed()`，后续的 Target Method 通常就不会执行。

<img src="../../assets/redrawn/around-advice-proceed-chain.png" alt="@Around 中 proceed() 的作用" style="zoom:57%;" />

**Aspect Priority**

如果一个 Method 同时被两个 Aspect 增强，哪个 Aspect 先执行？

可以使用 `@Order` 指定 Priority。

<img src="../../assets/img012-725a1819ed52.png" alt="images" style="zoom:50%;" />

```
@Aspect
@Component
@Order(1)
public class LogAspect {
    // ...
}
```

```
@Aspect
@Component
@Order(2)
public class TransactionAspect {
    // ...
}
```

**数字越小，Priority 越高，Aspect 越靠外层。**

![较小的 @Order 在外层](../../assets/redrawn/ordered-aspects-entry-exit.png)

这种执行顺序类似于 Spring MVC 中多个 Interceptor 的嵌套执行顺序。

#### 1.1.6 本节总结

| Concept       | 必须理解的内容                    |
| ------------- | --------------------------------- |
| AOP           | 将公共功能与 Business Logic 分离  |
| Proxy Pattern | 通过中间 Object 间接调用 Target   |
| Static Proxy  | 手动编写 Proxy Class              |
| Dynamic Proxy | 在 Runtime 自动生成 Proxy Class   |
| Spring AOP    | 封装 Dynamic Proxy，简化 AOP 开发 |
| Aspect        | 组织 Pointcut 和 Advice 的 Module |
| Pointcut      | 哪些 Methods 需要增强             |
| Advice        | 增加什么 Logic、什么时候执行      |
| Join Point    | 可以被增强的执行位置              |
| `@Around`     | 控制整个 Method Execution         |

**现阶段最重要的是建立以下理解：**

Spring IoC 负责管理 Object，Spring AOP 可以为符合条件的 Spring Bean 创建 Proxy Object。当我们通过 DI 获得这些 Bean 并调用 Method 时，Proxy Object 就能够在执行 Business Logic 的同时，自动执行我们定义的 Advice。

以后学习 `@Transactional` 时，你就会发现 Spring 的 Declarative Transaction Management 正是利用类似的 AOP 机制实现的。



### 1.2 案例12： 实现业务方法访问时间统计

#### 1.2.1 统计案例说明

#### 1.2.2  表和实体类准备

表结构：

```sql
-- 方法访问统计表
CREATE TABLE IF NOT EXISTS sys_method_stat (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键ID',
    method_name VARCHAR(100) NOT NULL COMMENT '方法名（如login、saveUser）',
    visit_count INT NOT NULL DEFAULT 0 COMMENT '访问次数',
    total_time BIGINT NOT NULL DEFAULT 0 COMMENT '总耗时（毫秒）',
    avg_time DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '平均耗时（毫秒）',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    PRIMARY KEY (id),
    UNIQUE KEY uk_method_name (method_name) COMMENT '方法名唯一'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='方法访问统计表';
```

实体类:

```java
/**
 * 方法访问统计实体
 */
@Data
@TableName("sys_method_stat")
public class SysMethodStat {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String methodName; // 方法名
    private Integer visitCount; // 访问次数
    private Long totalTime; // 总耗时（毫秒）
    private BigDecimal avgTime; // 平均耗时（毫秒）
    private Date updateTime; // 更新时间
}
```

#### 1.2.3 mapper&service方法定义

**SysMethodStatMapper.java**

```java
package com.example.aopdemo.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.example.aopdemo.entity.SysMethodStat;

/**
 * 方法统计Mapper
 */
@Mapper
public interface SysMethodStatMapper extends BaseMapper<SysMethodStat> {
}
```

**SysMethodStatService.java（接口）**

```java
package com.example.aopdemo.service;
/**
 * 方法统计Service接口
 */
public interface SysMethodStatService extends IService<SysMethodStat> {
    // 根据方法名查询统计数据
    SysMethodStat getByMethodName(String methodName);

    // 更新方法统计数据
    void updateStat(String methodName, long costTime);

    // 查询全部统计列表（按访问次数降序、平均耗时降序）
    List<SysMethodStat> listAllStat();
}
```

**SysMethodStatServiceImpl.java（实现类）**

```java
package com.example.aopdemo.service.impl;
/**
 * 方法统计Service实现
 */
@Service
public class SysMethodStatServiceImpl extends ServiceImpl<SysMethodStatMapper, SysMethodStat> implements SysMethodStatService {

    @Override
    public SysMethodStat getByMethodName(String methodName) {
        LambdaQueryWrapper<SysMethodStat> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(SysMethodStat::getMethodName, methodName);
        return this.getOne(wrapper);
    }

    @Override
    public void updateStat(String methodName, long costTime) {
        // 查询该方法的统计记录
        SysMethodStat stat = this.getByMethodName(methodName);

        if (stat == null) {
            // 无记录：新增
            stat = new SysMethodStat();
            stat.setMethodName(methodName);
            stat.setVisitCount(1);
            stat.setTotalTime(costTime);
            stat.setAvgTime(new BigDecimal(costTime).setScale(2, RoundingMode.HALF_UP));
            this.save(stat);
        } else {
            // 有记录：更新
            stat.setVisitCount(stat.getVisitCount() + 1);
            stat.setTotalTime(stat.getTotalTime() + costTime);
            // 计算平均耗时
            BigDecimal avg = new BigDecimal(stat.getTotalTime())
                    .divide(new BigDecimal(stat.getVisitCount()), 2, RoundingMode.HALF_UP);
            stat.setAvgTime(avg);
            this.updateById(stat);
        }
    }

    @Override
    public List<SysMethodStat> listAllStat() {
        LambdaQueryWrapper<SysMethodStat> wrapper = new LambdaQueryWrapper<>();
        // 排序：访问次数降序 → 平均耗时降序
        wrapper.orderByDesc(SysMethodStat::getVisitCount)
               .orderByDesc(SysMethodStat::getAvgTime);
        return this.list(wrapper);
    }
}
```

#### 1.2.4 定义AOP切面方法

引入aop依赖。

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aop</artifactId>
</dependency>
```

切面类：

```java
package com.example.aopdemo.aop;
/**
 * UserService方法访问统计切面
 */
@Aspect
@Component
public class UserServiceStatAspect {

    @Autowired
    private SysMethodStatService statService;

    // 定义切入点：切入SysMethodStatService的所有方法。注意包名别写错。目标类包名哦。
    @Pointcut("execution(* com.example.aopdemo.service.UserService.*(..))")
    public void userServicePointcut() {}

    // 环绕通知：统计方法耗时并更新数据库
    @Around("userServicePointcut()")
    public Object statMethodTime(ProceedingJoinPoint joinPoint) throws Throwable {
        // 获取方法名
        String methodName = joinPoint.getSignature().getName();
        // 记录开始时间
        long startTime = System.currentTimeMillis();
        // 执行目标方法
        Object result = joinPoint.proceed();
        // 计算耗时
        long costTime = System.currentTimeMillis() - startTime;
        // 更新统计数据
        statService.updateStat(methodName, costTime);
        // 返回结果
        return result;
    }
}
```

#### 1.2.5 定义Controller层方法

```java 
/**
 * 方法统计查询Controller
 */
@RestController
@RequestMapping("/stat")
public class MethodStatController {

    @Autowired
    private SysMethodStatService statService;

    // 根据方法名查询
    @GetMapping("/method")
    public Result getStatByMethod(String methodName) {
        SysMethodStat stat = statService.getByMethodName(methodName);
        if (stat == null) {
            return Result.fail("该方法暂无统计数据");
        }
        return Result.success("查询成功", stat);
    }

    // 查询全部统计列表
    @GetMapping("/all-list")
    public Result getAllMethodStatList() {
        List<SysMethodStat> statList = statService.listAllStat();
        if (statList.isEmpty()) {
            return Result.success("暂无方法访问统计数据", statList);
        }
        return Result.success("查询全部方法统计数据成功，共" + statList.size() + "条", statList);
    }
}
```

#### 1.2.6 定义访问页面

前端页面（stat.html）

放在 `src/main/resources/static/` 目录下：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>UserService方法访问统计</title>
    <style>
        table {width: 80%; margin: 20px auto; border-collapse: collapse;}
        th, td {border: 1px solid #ccc; padding: 10px; text-align: center;}
        th {background-color: #f5f5f5;}
        .title {text-align: center; margin-top: 20px; font-size: 20px; font-weight: bold;}
    </style>
</head>
<body>
    <div class="title">UserService方法访问统计</div>
    <table>
        <thead>
            <tr>
                <th>方法名</th>
                <th>访问次数</th>
                <th>总耗时(毫秒)</th>
                <th>平均耗时(毫秒)</th>
                <th>最后更新时间</th>
            </tr>
        </thead>
        <tbody id="statTable">
            <!-- 数据由JS动态填充 -->
        </tbody>
    </table>

    <script src="https://cdn.bootcdn.net/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
    <script>
        // 页面加载后查询统计数据
        $(function() {
            $.get("/stat/all-list", function(res) {
                if (res.code === 200) {
                    let html = "";
                    res.data.forEach(item => {
                        html += `<tr>
                            <td>${item.methodName}</td>
                            <td>${item.visitCount}</td>
                            <td>${item.totalTime}</td>
                            <td>${item.avgTime}</td>
                            <td>${formatTime(item.updateTime)}</td>
                        </tr>`;
                    });
                    $("#statTable").html(html);
                } else {
                    $("#statTable").html(`<tr><td colspan="5">${res.message}</td></tr>`);
                }
            });
        });

        // 时间格式化
        function formatTime(timeStr) {
            if (!timeStr) return "";
            let date = new Date(timeStr);
            return date.toLocaleString();
        }
    </script>
</body>
</html>
```

### 1.3 Declarative Transaction Management（声明式事务）

作者主要想教你：**如何利用 Spring 自动管理 Database Transaction，而不需要自己编写开启、提交和回滚 Transaction 的代码。**

这一节也是前面 Spring AOP 知识的一个实际应用。

#### 1.3.1 什么是 Transaction？

**Transaction** 是指将一组 Database Operations 作为一个整体执行，确保这些操作要么全部成功，要么全部撤销。

例如，A 转账 RM100 给 B。

假设两人的初始余额都是 RM500，需要执行两个 Database Operations：

```
accountMapper.deductBalance("A", 100);
accountMapper.addBalance("B", 100);
```

如果第一个操作成功，但第二个操作失败，怎么办？

![转账为什么需要 Transaction？](../../assets/redrawn/transaction-transfer-atomicity.png)

这里需要认识三个基本术语：

| Terminology       | 含义                                      |
| ----------------- | ----------------------------------------- |
| Begin Transaction | 开始一个 Transaction                      |
| Commit            | 确认并保存 Transaction 中的修改           |
| Rollback          | 撤销当前 Transaction 中尚未 Commit 的修改 |

Transaction 的这种「全部成功或全部撤销」的特性称为 **Atomicity**。

#### 1.3.2 两种 Transaction Management 方式

作者首先介绍了两种管理 Transaction 的方式。

**Programmatic Transaction Management**

Programmatic 的意思是通过编写程序代码，明确控制每一个执行步骤。

例如，使用 JDBC 手动管理 Transaction（以下是简化示例）：

```
try {
    connection.setAutoCommit(false);

    // Business Logic
    deductBalance("A", 100);
    addBalance("B", 100);

    connection.commit();

} catch (Exception e) {
    connection.rollback();
    throw e;
}
```

这里假设两个 Database Operations 都使用同一个 JDBC Connection。

你需要自己负责：

- 开启 Transaction。
- 执行 Business Logic。
- 成功时 Commit。
- 失败时 Rollback。

如果有 100 个 Service Methods 需要 Transaction，你可能需要重复编写大量类似的代码。

**Declarative Transaction Management**

Declarative 的意思是：**你只需要声明你想要什么，而不需要亲自编写实现它的步骤。**

使用 Spring：

```
@Transactional
public void transferMoney() {
    accountMapper.deductBalance("A", 100);
    accountMapper.addBalance("B", 100);
}
```

通过 `@Transactional` 告诉 Spring：

这个 Method 需要 Transaction Management，请帮我处理。

Spring 就会负责相关的 Transaction Management。

<img src="../../assets/redrawn/declarative-transaction-proxy.png" alt="@Transactional 由谁执行？" style="zoom:50%;" />

这里的 **Proxy** 是 Spring 创建的一个中间 Object，它负责拦截 Method Call，在真正执行 Method 的前后添加额外功能。这就是之前学习的 AOP 的应用。

**两种方式的区别**

|                      | Programmatic           | Declarative                |
| -------------------- | ---------------------- | -------------------------- |
| 谁管理 Transaction？ | Developer              | Spring                     |
| 如何使用？           | 手动编写代码           | Annotation / Configuration |
| 重复代码             | 多                     | 少                         |
| Business Logic       | 混合 Transaction Logic | 相对独立                   |
| 常规开发推荐         | 较少使用               | 优先使用                   |

**作者想表达的是：让 Spring 负责 Transaction Management，让 Developer 专注于 Business Logic。**

#### 1.3.3 `@Transactional` Annotation

`@Transactional` 是 Spring Framework 提供的 Annotation，用来声明某个 Class 或 Method 应该使用 Transaction Management。

```
import org.springframework.transaction.annotation.Transactional;
```

**Annotation 的位置**

**方式一：放在 Method 上**

```
@Service
public class UserService {

    @Transactional
    public void saveUser() {
        // ...
    }

    public void getUser() {
        // ...
    }
}
```

只有 `saveUser()` 声明了 Transaction Management。

**方式二：放在 Class 上**

```
@Service
@Transactional
public class UserService {

    public void saveUser() {
        // ...
    }

    public void deleteUser() {
        // ...
    }

    public void updateUser() {
        // ...
    }
}
```

Class 中符合 Spring Proxy 拦截条件的 Methods 默认应用该 Transaction Configuration。

如果 Class 和 Method 都有 `@Transactional`，**Method-level Configuration 优先于 Class-level Configuration。**

对于初学者，建议先将 `@Transactional` 放在 Service 的 `public` Method 上。

**`@Transactional` 的五个核心 Attributes**

作者接下来介绍了五种控制 Transaction 行为的 Attributes。

**① `readOnly`**

Read-only 表示这个 Transaction 主要用于读取数据，而不是修改数据。

```
@Transactional(readOnly = true)
public User getUser(Long id) {
    return userMapper.selectById(id);
}
```

它告诉 Spring 和 Database，这个 Transaction 只需要进行查询，因此可以在支持的情况下进行优化。

默认值：

```
readOnly = false
```

注意：`readOnly = true` 并不保证所有 Database 都会禁止 `INSERT`、`UPDATE`、`DELETE`，它主要是一种优化提示。

**② `timeout`**

Timeout 指一个操作允许执行的最长时间。

```
@Transactional(timeout = 5)
public void createOrder() {
    // ...
}
```

表示将 Transaction 的 Timeout 设置为 5 秒，避免 Transaction 长时间占用 Database Resources。

超时被检测到时，Transaction 通常会失败并 Rollback，但它并不是一个保证在第 5 秒强制停止 Java Method 的 Timer。

**③ `rollbackFor` 和 `noRollbackFor`**

这两个 Attributes 用来控制：**发生什么类型的 Exception 时应该 Rollback。**

Java 中常见的 Exception 类型：

| 类型                | 示例                                          |
| ------------------- | --------------------------------------------- |
| Unchecked Exception | `NullPointerException`、`ArithmeticException` |
| Checked Exception   | `IOException`、`SQLException`                 |
| Error               | `OutOfMemoryError`                            |

Spring 默认的 Rollback 规则：

| 抛出的类型                  | 默认 Rollback？ |
| --------------------------- | --------------- |
| `RuntimeException` 及其子类 | 是              |
| `Error` 及其子类            | 是              |
| Checked Exception           | 否              |

如果希望所有 `Exception` 类型都能触发 Rollback，可以写：

```
@Transactional(rollbackFor = Exception.class)
public void createOrder() throws Exception {
    // ...
}
```

如果希望某种 Exception 不触发 Rollback：

```
@Transactional(noRollbackFor = ArithmeticException.class)
public void createOrder() {
    // ...
}
```

实际开发中，你会经常看到：

```
@Transactional(rollbackFor = Exception.class)
```

**④ `isolation`**

当多个 Transactions 同时执行时，它们可能读取或修改相同的数据。

**Isolation Level** 用来控制不同 Transactions 之间的数据可见性，以及它们之间可以产生什么程度的相互影响。

例如：

```
@Transactional(isolation = Isolation.READ_COMMITTED)
public void createOrder() {
    // ...
}
```

| Isolation Level    | 简单理解                                                     |
| ------------------ | ------------------------------------------------------------ |
| `READ_UNCOMMITTED` | 可以读取其他 Transaction 尚未 Commit 的数据                  |
| `READ_COMMITTED`   | 只能读取其他 Transaction 已经 Commit 的数据                  |
| `REPEATABLE_READ`  | 同一个 Transaction 重复读取同一条记录时，避免读取到其他 Transaction 修改后的不同值 |
| `SERIALIZABLE`     | 执行效果相当于 Transactions 依次执行                         |
| `DEFAULT`          | 使用 Database 默认的 Isolation Level                         |

现阶段只需要理解它的用途，不需要深入研究每种 Isolation Level 的实现机制。

**⑤ `propagation`**

Propagation 的原意是传播、传递。

**Transaction Propagation** 指的是：当一个拥有 Transaction 的 Method 调用另一个需要 Transaction 的 Method 时，应该如何处理它们之间的 Transaction 关系。

例如：

```
@Transactional
public void methodA() {
    serviceB.methodB();
}
@Transactional
public void methodB() {
    // Database Operations
}
```

问题来了：`methodB()` 应该使用 `methodA()` 已经存在的 Transaction，还是创建一个新的 Transaction？

这就是下一小节要解决的问题。

#### 1.3.4 Transaction Propagation

这是作者在这一节重点讲解的部分。

作者通过创建订单和保存订单日志的案例，介绍两种常见的 Propagation Behaviors：`REQUIRED` 和 `REQUIRES_NEW`。

**`Propagation.REQUIRED`**

这是 Spring 的默认 Propagation Behavior。

它的规则是：

- 如果已经存在 Transaction，就加入它。
- 如果不存在 Transaction，就创建一个新的 Transaction。

例如：

```
@Service
public class OrderService {

    @Autowired
    private OrderLogService orderLogService;

    @Transactional
    public void createOrder() {
        orderMapper.insertOrder();

        orderLogService.recordLog();

        throw new RuntimeException("Order failed");
    }
}
@Service
public class OrderLogService {

    @Transactional(propagation = Propagation.REQUIRED)
    public void recordLog() {
        logMapper.insertLog();
    }
}
```

<img src="../../assets/redrawn/propagation-required-shared.png" alt="REQUIRED 加入已有事务" style="zoom:50%;" />

最终结果：

| Database Operation | 结果     |
| ------------------ | -------- |
| 创建订单           | Rollback |
| 保存日志           | Rollback |

因为两个 Methods 共用同一个 Transaction，所以外层 Transaction 回滚时，两个操作都会被撤销。

**`Propagation.REQUIRES_NEW`**

它的规则是：无论当前是否已经存在 Transaction，都创建一个新的、独立的 Transaction。

如果已经存在一个外层 Transaction，Spring 会暂时挂起它，执行新的 Transaction，结束后再恢复外层 Transaction。

我们只需要修改刚才的 `recordLog()`：

```
@Transactional(propagation = Propagation.REQUIRES_NEW)
public void recordLog() {
    logMapper.insertLog();
}
```

<img src="../../assets/redrawn/propagation-requires-new-independent.png" alt="REQUIRES_NEW 使用独立事务" style="zoom:50%;" />

最终结果：

| Database Operation | 结果     |
| ------------------ | -------- |
| 创建订单           | Rollback |
| 保存日志           | Commit   |

即使创建订单失败，已经 Commit 的日志依然存在，因为两个 Methods 使用的是独立的 Transactions。

这对于记录操作日志、错误日志非常有用。

**两种 Propagation Behavior 的对比**

| 特性               | `REQUIRED`         | `REQUIRES_NEW`               |
| ------------------ | ------------------ | ---------------------------- |
| 已存在 Transaction | 加入               | 新建独立 Transaction         |
| 不存在 Transaction | 新建               | 新建                         |
| 是否默认           | Yes                | No                           |
| 外层 Rollback      | 内层一起 Rollback  | 内层已 Commit 的数据不受影响 |
| 适用场景           | 转账、下单、扣库存 | 独立操作日志、错误日志       |

#### 1.3.5 使用 `@Transactional` 的注意事项

以下是对原文的补充，也是实际开发中容易遇到的问题。

**Object 必须由 Spring 管理**

因为默认的 Declarative Transaction Management 依赖 Spring Proxy。

```
// 错误：自己创建 Object
OrderService service = new OrderService();
// 正确：由 Spring 注入 Bean
@Autowired
private OrderService orderService;
```

**不要随意吞掉 Exception**

例如：

```
@Transactional
public void transferMoney() {
    try {
        accountMapper.deductBalance("A", 100);
        accountMapper.addBalance("B", 100);
    } catch (Exception e) {
        System.out.println("Transfer failed");
    }
}
```

因为 Exception 被 `catch` 之后没有重新抛出，Spring 可能认为 Method 正常执行完成，从而 Commit Transaction。

通常应该让需要触发 Rollback 的 Exception 继续向外抛出。

**Self-invocation 问题**

Self-invocation 指同一个 Object 内部的 Method 调用另一个 Method。

```
@Service
public class OrderService {

    public void methodA() {
        methodB();
    }

    @Transactional
    public void methodB() {
        // Database Operations
    }
}
```

由于 `methodA()` 直接调用 `methodB()`，没有经过 Spring Proxy，因此 `methodB()` 上的 `@Transactional` 在默认 Proxy-based 模式下不会生效。

这也是为什么原文的案例将 `OrderService` 和 `OrderLogService` 放在两个不同的 Classes 中。

#### 1.3.6 本节总结

<img src="../../assets/redrawn/transaction-management-summary.png" alt="Spring Transaction 复习" style="zoom:50%;" />

**与 Spring AOP 的关系**

<img src="../../assets/redrawn/transaction-self-invocation-aop.png" alt="Transaction Management 和 AOP" style="zoom:50%;" />

`@Transactional` **是一个非常典型的 Spring AOP 应用：通过 Proxy 在 Business Logic 执行前后自动添加 Transaction Logic。**



## 2. Spring Boot 核心功能进阶

### 2.1 Spring Boot 回顾

**这一节在讲什么？**

在前面的章节中，你已经使用 Spring Boot 整合了 Spring MVC、MyBatis、IoC、DI、AOP 等技术。

但是，你可能只是知道如何使用 Spring Boot，还没有完全理解为什么 Spring Boot 能够让开发变得如此简单。

因此，作者在正式介绍 Spring Boot 的进阶功能之前，先带你回顾 Spring Boot 的定位、项目结构以及它是如何帮助我们简化开发的。

#### 2.1.1 Spring Boot 和 Spring Framework 的关系

**为什么需要 Spring Boot？**

Spring Framework 本身已经提供了很多开发 Java Application 所需要的功能。

| 核心功能                          | 简单解释                                               |
| --------------------------------- | ------------------------------------------------------ |
| IoC (Inversion of Control)        | 将 Object 的创建和管理交给 Spring                      |
| DI (Dependency Injection)         | Spring 自动提供某个 Object 所需要的其他 Object         |
| AOP (Aspect-Oriented Programming) | 将 Logging 等公共逻辑独立出来，自动应用到指定 Method   |
| Transaction Management            | 管理 Database 操作，确保一组操作能够一起成功或一起撤销 |
| Bean Lifecycle Management         | 管理由 Spring 管理的 Object 从创建到销毁的过程         |

但是，在没有 Spring Boot 的情况下，开发者通常需要手动引入 Dependencies、编写大量 Configuration，并整合不同的 Framework。

Spring Boot 就是为了解决这些问题而出现的。

![Spring Boot 与 Spring Framework](../../assets/redrawn/spring-framework-and-boot.png)

**Spring Boot 并不是用来取代 Spring Framework，而是让 Spring Framework 更容易使用。**

**什么是 Convention over Configuration？**

原文提到的「约定大于配置」就是 **Convention over Configuration**。

它是一种设计思想：Framework 提前提供一套合理的默认设置，开发者只有在需要改变默认行为时，才需要自己编写 Configuration。

例如，Spring Boot Web Application 默认使用 Port `8080`。如果你接受默认设置，就不需要编写任何 Configuration。

如果你想修改 Port，才需要在 `application.properties` 中写：

```
server.port=9090
```

这就是 Spring Boot 简化开发的核心思想。

#### 2.1.2 Spring Boot 项目结构

作者接下来想让你理解，一个 Spring Boot Project 为什么只需要少量代码和 Configuration 就能够运行。

假设你创建了以下 Spring Boot Project：

<img src="../../assets/redrawn/spring-boot-project-parts.png" alt="Spring Boot 项目的三部分" style="zoom:50%;" />

这里作者主要介绍三个部分。

**① Dependency Structure**

Dependency 指的是你的 Project 需要使用的外部 Library 或 Framework。

Spring Boot 主要通过 **Parent POM + Starter** 简化 Dependency Management。

**Parent POM**

```
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.0.5</version>
    <relativePath/>
</parent>
```

Parent POM 就是一个可以被其他 Maven Project 继承的 `pom.xml`。

通过继承 Spring Boot 官方提供的 Parent POM，你的 Project 可以直接使用它预设好的 Dependency Versions 和 Maven Configuration。

**Starter**

Starter 是针对某种开发需求，预先组织好的一组 Dependencies。

例如，你想开发 Web Application，只需要引入：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

Maven 就会自动引入 Spring MVC、Tomcat、Jackson 等相关 Dependencies。

| Starter                    | 用途                    |
| -------------------------- | ----------------------- |
| `spring-boot-starter-web`  | 开发 Web Application    |
| `spring-boot-starter-jdbc` | 使用 JDBC 操作 Database |
| `spring-boot-starter-test` | 编写和运行 Tests        |

**② Main Application Class**

Main Application Class 是 Spring Boot Application 的启动入口。

```
@SpringBootApplication
public class DemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

为什么只需要这么几行代码，就能够启动整个 Application？

关键在于 `@SpringBootApplication` 和 `SpringApplication.run()`。

`@SpringBootApplication` 是一个 **Composite Annotation**，也就是将多个 Annotation 的功能组合在一起的 Annotation。

![SpringApplication.run() 做了什么？](../../assets/redrawn/spring-application-run.png)

| Annotation                 | 作用                                                         |
| -------------------------- | ------------------------------------------------------------ |
| `@SpringBootConfiguration` | 告诉 Spring，这是一个 Configuration Class，可以提供 Spring 所需要的配置 |
| `@EnableAutoConfiguration` | 根据 Project 中已有的 Dependencies 和配置，自动配置需要的 Beans |
| `@ComponentScan`           | 搜索带有 `@Controller`、`@Service`、`@Component` 等 Annotation 的 Classes，并将它们注册到 IoC Container |

其中，**Auto-configuration** 指的是 Spring Boot 根据当前 Project 的情况，自动完成原本需要开发者手动完成的 Configuration。

而 `SpringApplication.run()` 则真正启动整个 Application，包括创建 IoC Container、加载 Beans，以及在 Web Application 中启动 Embedded Tomcat。

**③ resources 目录**

`resources` 用于存放 Java Source Code 以外的资源文件。

| 文件或目录               | 用途                                                         |
| ------------------------ | ------------------------------------------------------------ |
| `application.properties` | 配置 Port、Database、Logging 等                              |
| `application.yaml`       | 与 `application.properties` 用途相同，但格式不同             |
| `static/`                | 存放可以直接返回给 Browser 的 HTML、CSS、JavaScript、Image 等 |
| `templates/`             | 存放需要经过 Thymeleaf 等 Template Engine 处理的页面文件     |

这些文件和目录的命名也是 Convention over Configuration 的体现。Spring Boot 已经知道默认应该去哪里寻找这些资源。

<img src="../../assets/image-20250607093020174-ecf1001d44f8.png" alt="image-20250607093020174.png" style="zoom:87%;" />

#### 2.1.3 Component Scanning Range

**什么是 Component Scanning？**

Component Scanning 是 Spring 搜索指定 Java Package，寻找可以注册到 IoC Container 的 Classes 的过程。

例如：

```
@Service
public class UserService {
}
```

仅仅写上 `@Service` 并不代表 Spring 一定能够发现这个 Class。它还必须被 Spring 扫描到，或者通过其他方式注册。

**默认扫描范围**

Spring Boot 默认扫描 **Main Application Class 所在的 Package 以及所有 Subpackages**。

![Component Scan 的默认范围](../../assets/redrawn/default-component-scan-scope.png)



<img src="../../assets/image-20250607092526081-55b7bb7b965b.png" alt="image-20250607092526081.png" style="zoom:97%;" />

这就是为什么我们通常将 Main Application Class 放在 Project 的 Root Package。

**自定义扫描范围**

如果你希望 Spring 也扫描 `com.example.utils`，可以使用：

```
@SpringBootApplication
@ComponentScan({
    "com.example.demo",
    "com.example.utils"
})
public class DemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

**注意：** 如果你手动使用 `@ComponentScan` 指定扫描范围，它会覆盖原本由 `@SpringBootApplication` 提供的默认 Component Scanning 范围。因此，你需要把原来的 Package 也写进去。



#### 2.1.4 Dependency Management

这一部分主要解释一个你之前可能已经注意到的问题：

**为什么 Spring Boot 的 Dependencies 通常不需要写** `version`**？**

例如：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

Maven 是怎么知道应该下载哪个 Version 的？

答案是 Maven 的 POM Inheritance 和 `dependencyManagement`。

**POM Inheritance Structure**

![Maven 如何知道 Dependency 的版本？](../../assets/redrawn/spring-boot-dependency-management.png)

最上面的 `spring-boot-dependencies` 已经定义了大量常用 Dependencies 的 Versions。

例如，简化后的内容如下：

```
<properties>
    <spring-web.version>6.0.7</spring-web.version>
</properties>

<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-web</artifactId>
            <version>${spring-web.version}</version>
        </dependency>
    </dependencies>
</dependencyManagement>
```

因为你的 Project 间接继承了这些配置，所以引入受管理的 Dependency 时，可以省略 `version`。

这里需要记住 Maven 中两个概念的区别：

| Maven Tag              | 作用                                                         |
| ---------------------- | ------------------------------------------------------------ |
| `dependencies`         | 真正引入 Dependencies                                        |
| `dependencyManagement` | 管理 Dependencies 的 Versions 等信息，本身不会引入 Dependency |

**可以使用自己指定的 Version 吗？**

可以。对于通过 Property 管理的 Version，你可以在自己的 `pom.xml` 中覆盖它。

例如：

```
<properties>
    <mysql.version>8.0.33</mysql.version>
</properties>
```

不过，通常建议使用 Spring Boot 提供的默认 Versions，因为这些 Versions 是按照兼容性进行管理的。

#### 2.1.5 Starter

这一部分是整个回顾中最值得理解的部分。

**为什么需要 Starter？**

假设你想在没有 Spring Boot 的情况下开发一个 Web Application。

你可能需要手动引入 Spring MVC、Tomcat、Jackson 等 Dependencies，寻找兼容的 Versions，并配置各种基础 Components。

Spring Boot 将这些工作大幅简化。

![Starter 背后的三个机制](../../assets/redrawn/starter-three-mechanisms.png)

**Starter 背后的三个机制**

这三个机制容易混淆，需要分别理解。

| 机制                  | 负责什么                            | 谁负责                         |
| --------------------- | ----------------------------------- | ------------------------------ |
| Transitive Dependency | 自动引入相关 Dependencies           | Maven                          |
| Dependency Management | 管理兼容的 Dependency Versions      | Maven + Spring Boot Parent POM |
| Auto-configuration    | 自动配置 Application 所需要的 Beans | Spring Boot                    |

**Starter 本身主要负责聚合 Dependencies，而真正执行自动配置的是 Spring Boot 的 Auto-configuration 机制。**

**引入 Web Starter 后发生了什么？**

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

![Web Starter 让常用组件就位](../../assets/redrawn/mvc-dispatch-and-json.png)

其中：

- **DispatcherServlet**：Spring MVC 中负责接收和分配 HTTP Requests 的核心 Servlet。
- **JSON Message Converter**：负责 Java Object 与 JSON 数据之间的转换。
- **Embedded Tomcat**：直接集成在 Application 中的 Tomcat，不需要另外安装和部署。
- **Static Resource Handling**：处理 HTML、CSS、Image 等静态文件的访问。

因此，你只需要编写业务代码：

```
@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello Spring Boot!";
    }
}
```

就能够直接访问 `http://localhost:8080/hello`。

**Starter 命名规则**

| 类型                | 命名格式                  | 例子                          |
| ------------------- | ------------------------- | ----------------------------- |
| Official Starter    | `spring-boot-starter-xxx` | `spring-boot-starter-web`     |
| Third-party Starter | `xxx-spring-boot-starter` | `mybatis-spring-boot-starter` |

通过命名规则，通常可以快速判断一个 Starter 是否由 Spring Boot 官方提供。

#### 2.1.6 本节总结

以下是这一节最重要的复习笔记。

| 概念                          | 核心记忆                                                     |
| ----------------------------- | ------------------------------------------------------------ |
| Spring Framework              | 提供 IoC、DI、AOP 等核心功能                                 |
| Spring Boot                   | 简化 Spring Application 的开发、配置与启动                   |
| Convention over Configuration | 优先使用合理的默认配置，有特殊需求才自行修改                 |
| Parent POM                    | 提供 Dependency Version Management 和默认 Maven Configuration |
| Starter                       | 聚合特定开发场景所需要的 Dependencies                        |
| Auto-configuration            | 根据 Dependencies 和其他条件自动完成 Configuration           |
| `@SpringBootApplication`      | 组合三个核心 Annotation                                      |
| `SpringApplication.run()`     | 启动 Spring Application                                      |
| Component Scanning            | 默认扫描 Main Application Class 所在 Package 及其 Subpackages |
| `resources`                   | 存放 Configuration Files、Static Resources 和 Templates      |

**Spring Boot 如何简化开发？**

Spring Boot 之所以能够让你只写一个 Controller 就启动整个 Web Application，并不是因为 Spring MVC、Tomcat 和其他 Components 不再需要配置。

**而是因为 Spring Boot 已经替你完成了大量原本需要手动完成的配置工作。**

这一节的目的就是为后面深入学习 Spring Boot 的 Auto-configuration 机制打好基础。你现在最需要理解的是它为什么能简化开发，而不需要立即掌握其内部 Source Code。

### 2.2 YAML 格式配置文件

**这一节主要讲什么？**

之前我们学习 Spring Boot 时，一直使用 `application.properties` 来配置项目，例如 Tomcat 的 Port、MySQL 的连接信息、MyBatis 的配置等。

这一节，作者想介绍另一种编写 Configuration File 的方式：**YAML**。

Spring Boot 支持以下两种常见的 Configuration File：

| 文件名                   | 使用的格式 |
| ------------------------ | ---------- |
| `application.properties` | Properties |
| `application.yml`        | YAML       |
| `application.yaml`       | YAML       |

它们的主要作用相同，只是编写数据的方式不同。

作者希望你能够看懂和编写 YAML，而不是背诵所有语法规则。

#### 2.2.1 YAML 是什么？

**YAML（YAML Ain't Markup Language）是一种用于表示和存储结构化数据的文本格式。**

原文将 YAML 称为一种 Data Serialization Format。

**什么是 Data Serialization？**

Data Serialization 指的是将程序中的数据转换成一种可以存储或传输的格式。

例如，我们有一个 Java Object：

```
class Server {
    String host = "localhost";
    int port = 8080;
    boolean enabled = true;
}
```

这些数据可以使用不同的格式来表示。

![YAML 和 JSON 能表示同一组数据](../../assets/redrawn/yaml-json-equivalent-values.png)

JSON 和 YAML 都能够表示相同的数据，只是 Syntax 不同。

YAML 不是 Programming Language，它不负责执行程序逻辑，而是负责描述数据。

YAML 也不是 Spring Boot 独有的技术，其他 Programming Language 和 Framework 同样可以使用 YAML。

**为什么 Spring Boot 支持 YAML？**

假设我们之前的 `application.properties` 是这样的：

```
server.port=8080
server.servlet.context-path=/demo

spring.datasource.username=root
spring.datasource.password=123456
spring.datasource.url=jdbc:mysql://localhost:3306/demo

mybatis.configuration.map-underscore-to-camel-case=true
```

使用 `application.yml` 可以写成：

```
server:
  port: 8080
  servlet:
    context-path: /demo

spring:
  datasource:
    username: root
    password: "123456"
    url: jdbc:mysql://localhost:3306/demo

mybatis:
  configuration:
    map-underscore-to-camel-case: true
```

两个 Configuration File 表达的是相同的配置。

YAML 的优势在于：

- 不需要重复编写 `spring.datasource` 等名称。
- 通过 Indentation（行首的空格）表示数据之间的层级关系。
- 当配置项越来越多时，更容易阅读和管理。
- 更方便表示 List 和复杂的数据结构。

**YAML 的主要优势是 Readability，而不是提供更多 Spring Boot 功能。**

#### 2.2.2 YAML 基本语法

**① Key-Value Pair**

Key-Value Pair 指的是通过一个名称来对应一个值，类似 Java 中的 `Map`。

```
name: John
age: 22
enabled: true
```

| Key       | Value  | Data Type |
| --------- | ------ | --------- |
| `name`    | `John` | String    |
| `age`     | `22`   | Integer   |
| `enabled` | `true` | Boolean   |

通常使用 `: ` 分隔 Key 和 Value。

```
name: John   # 正确
name:John    # 不是预期的 Key-Value Pair
```

**② Mapping & Nested Structure**

Mapping 指的是由多个 Key-Value Pair 组成的数据结构。

Nested Structure 指的是一个数据结构里面包含另一个数据结构。

例如：

```
database:
  type: mysql
  credentials:
    username: root
    password: secret
  options:
    timeout: 3000
    retries: 3
```

YAML 使用 Indentation 来确定哪个 Key 属于哪个层级。

如果将上面的内容转换成 Properties 格式，就是：

```
database.type=mysql
database.credentials.username=root
database.credentials.password=secret
database.options.timeout=3000
database.options.retries=3
```

**注意：** Indentation 必须使用 Space，不能使用 Tab。通常每增加一个层级，就增加两个 Space。

**③ List**

List 用来表示一组有顺序的数据，类似 Java 中的 `List` 或 Array。

YAML 使用 `-` 表示 List 中的每一个 Element。

```
libraries:
  - spring-boot
  - hibernate
  - junit
```

相当于 JSON 中的：

```
{
  "libraries": [
    "spring-boot",
    "hibernate",
    "junit"
  ]
}
```

也可以将它理解为类似以下 Java 数据结构：

```
List<String> libraries = List.of(
    "spring-boot",
    "hibernate",
    "junit"
);
```

**④ Multiline String**

Multiline String 指的是一个包含多行文字的 String。

YAML 可以使用 `|` 来表示保留换行的 Multiline String。

```
description: |
  This is a Spring Boot project.
  It uses MyBatis.
  It connects to MySQL.
```

这里的 `description` 是一个 String，而不是包含三个 Element 的 List。

**⑤ Comment**

YAML 使用 `#` 编写 Comment。

```
# Configure Tomcat port
server:
  port: 8080
```

YAML 不直接支持 Block Comment。如果需要多行 Comment，每一行都需要加上 `#`。

**⑥ Data Types**

YAML 支持多种 Data Type。

| YAML 示例                         | Data Type             |
| --------------------------------- | --------------------- |
| `name: John`                      | String                |
| `age: 22`                         | Integer               |
| `price: 19.99`                    | Floating-point Number |
| `enabled: true`                   | Boolean               |
| `value: null`                     | Null                  |
| `roles: [admin, user]`            | List                  |
| `user:` 下包含多个 Key-Value Pair | Mapping               |

以上六项就是原文介绍的 YAML 基本语法。我额外使用了 Java、JSON 和 Properties 进行对照，方便你理解。

#### 2.2.3 Spring Boot 如何使用 YAML？

作为补充，你还需要理解 YAML 与 Spring Boot 之间的关系。

假设你的项目结构是：

```
my-project/
├── pom.xml
└── src/
    └── main/
        ├── java/
        └── resources/
            └── application.yml
```

你在 `application.yml` 中编写：

```
server:
  port: 9090
```

当你执行 `SpringApplication.run()` 时：

![server.port 如何影响启动？](../../assets/redrawn/spring-boot-yaml-port-loading.png)

Spring Boot 能够理解：

```
server:
  port: 9090
```

和：

```
server.port=9090
```

表示相同的配置。

因此，从 `application.properties` 换成 `application.yml`，并不需要修改你的 Java 业务代码。

#### 2.2.4 本节总结

| 知识点               | 需要记住的内容                          |
| -------------------- | --------------------------------------- |
| YAML                 | 一种用于表示结构化数据的文本格式        |
| 文件名               | `application.yml` 或 `application.yaml` |
| 核心优势             | 可读性强，方便管理复杂配置              |
| Key-Value Pair       | 使用 `key: value`                       |
| Nested Structure     | 使用 Indentation 表示层级               |
| List                 | 使用 `-` 表示 Element                   |
| Multiline String     | 使用 `\|` 保留换行                      |
| Comment              | 使用 `#`                                |
| Indentation          | 使用 Space，不使用 Tab                  |
| 与 Properties 的关系 | 可以表达相同的 Spring Boot 配置         |

**这一节最重要的不是记住 YAML 的所有语法，而是能够在 YAML 和 Properties 两种格式之间自由转换。**

例如，当你在 Spring Boot Documentation 中看到：

```
spring.datasource.username=root
```

你应该能够自然地将它写成：

```
spring:
  datasource:
    username: root
```

掌握这个转换逻辑，就已经掌握了这一节最重要的内容。



### 2.3 多环境隔离

这一节主要介绍 **Spring Boot 如何让同一个 Application 在不同的运行环境中，自动使用不同的 Configuration，而不需要每次手动修改配置参数。**

作者想解决的是实际企业开发中非常常见的 Configuration Management 问题。

#### 2.3.1 什么是 Environment？

在 Software Development 中，Environment 指的是 Application 运行的环境，包括运行的机器、Database、Network、Configuration 等。

一个 Application 通常会有三种 Environment：

| Environment             | 简称   | 用途                         |
| ----------------------- | ------ | ---------------------------- |
| Development Environment | `dev`  | Developer 编写代码、开发功能 |
| Testing Environment     | `test` | Tester 验证功能、寻找 Bug    |
| Production Environment  | `prod` | 正式上线，供真实用户使用     |

例如，一家电商公司正在开发 Shopping Application。Developer 在开发环境中编写新功能，Tester 在测试环境中验证功能，而真实顾客使用的是 Production Environment 中的 Application。

这些 Environment 可以运行相同的 Source Code，但是使用不同的 Configuration。

#### 2.3.2 为什么需要 Environment Isolation？

假设你的 Spring Boot Application 在三个 Environment 中需要使用以下 Configuration：

| Configuration | dev        | test        | prod        |
| ------------- | ---------- | ----------- | ----------- |
| Server Port   | 10000      | 20000       | 30000       |
| Database      | `shop_dev` | `shop_test` | `shop_prod` |
| Log Level     | DEBUG      | DEBUG       | INFO        |

其中 Log Level 决定程序输出多少运行信息，例如 `DEBUG` 可以输出更多细节，方便 Developer 排查问题。

**Without Environment Isolation**

如果只有一个 `application.yml`：

```
server:
  port: 10000

spring:
  datasource:
    url: jdbc:mysql://localhost:3306/shop_dev
```

每次将 Application 部署到不同的 Environment，都需要手动修改这个文件。

这样做不仅麻烦，而且容易出错。例如，Developer 不小心连接到 Production Database，在测试删除功能时删除了真实用户的数据。

**With Environment Isolation**

Spring Boot 允许你为不同的 Environment 创建不同的 Configuration File，并在启动 Application 时选择使用哪一套 Configuration。

![一份代码，多套 Environment Config](../../assets/redrawn/environment-profile-isolation.png)

**Source Code 不需要改变，只需要切换 Configuration。**

这就是作者所说的多环境隔离。

#### 2.3.3 什么是 Spring Profile？

在 Spring 中，**Profile 是一个用于区分不同运行场景的名称，可以用来决定哪些 Configuration 和 Beans 应该生效。**

例如，`dev`、`test`、`prod` 都可以是 Profile 的名称。

这些名称并不是 Spring Boot 强制规定的，你也可以使用 `local`、`staging`、`online` 等名称。

#### 2.3.4 创建 Profile 配置文件

Spring Boot 有一个固定的命名规则（Naming Convention）：

```
application-{profile}.yml
```

也支持 `.properties` 格式。

根据教材中的例子，我们可以在 `resources` 中创建以下文件：

```
src/main/resources/
├── application.yml
├── application-dev.yml
├── application-test.yml
└── application-prod.yml
application-dev.yml
server:
  port: 10000
application-test.yml
server:
  port: 20000
application-prod.yml
server:
  port: 30000
```

这样，我们就准备好了三套不同的 Configuration。

但是 Spring Boot 怎么知道应该使用哪一个文件？

#### 2.3.5 如何激活 Profile？

Activate a Profile 的意思就是告诉 Spring Boot：当前应该使用哪一个 Profile 对应的 Configuration。

作者介绍了两种方法。

**① 通过 `application.yml` 激活**

在 `application.yml` 中编写：

```
spring:
  application:
    name: module44-SpringBoot-Usage
  profiles:
    active: dev
```

其中：

| Property                  | 作用                    |
| ------------------------- | ----------------------- |
| `spring.application.name` | 设置 Application 的名称 |
| `spring.profiles.active`  | 指定当前激活的 Profile  |

当 Spring Boot 启动时，它会读取 `application.yml`，发现 `active: dev`，然后加载 `application-dev.yml`。

**② 通过 Command-line Argument 激活**

Command-line Argument 指的是启动程序时，通过 Terminal 传递给程序的额外参数。

假设你已经将 Spring Boot Application 打包成一个可执行的 JAR File。

启动 Testing Environment：

```
java -jar module44-SpringBoot-Usage.jar --spring.profiles.active=test
```

启动 Production Environment：

```
java -jar module44-SpringBoot-Usage.jar --spring.profiles.active=prod
```

这样就不需要修改 `application.yml`，甚至不需要重新打包 JAR File。

**两种激活方式的优先级**

假设 `application.yml` 中设置了：

```
spring:
  profiles:
    active: dev
```

但是启动时使用：

```
java -jar app.jar --spring.profiles.active=prod
```

最终激活的是 `prod`。

因为在教材介绍的这两种方式中：

**Command-line Argument >** `application.yml`

Command-line Argument 的优先级更高。

#### 2.3.6 配置加载与覆盖顺序

**会。** Spring Boot 不是在两个文件之间二选一，而是将通用 Configuration 和 Profile-specific Configuration 一起加载。

例如：

`application.yml`：

```
spring:
  application:
    name: shopping-app
  profiles:
    active: dev

server:
  port: 8080
```

`application-dev.yml`：

```
server:
  port: 10000
```

![激活 dev 后，哪个 port 生效？](../../assets/redrawn/profile-overrides-common-port.png)

如果两个文件中存在相同的 Property，在上述例子中，Profile-specific Configuration 会覆盖 Common Configuration。

因此，作者建议：

| File                   | 应该存放什么                          |
| ---------------------- | ------------------------------------- |
| `application.yml`      | 所有 Environment 共享的 Configuration |
| `application-dev.yml`  | Development 专属 Configuration        |
| `application-test.yml` | Testing 专属 Configuration            |
| `application-prod.yml` | Production 专属 Configuration         |

这样就不需要在三个文件中重复编写相同的 Configuration。

#### 2.3.7 本节总结

这一节最重要的是以下五点：

- **Environment Isolation**：同一套 Source Code，根据不同的运行环境使用不同的 Configuration。
- **Profile**：用于区分不同运行场景的名称，例如 `dev`、`test`、`prod`。
- **Naming Convention**：`application-{profile}.yml`。
- **Profile Activation**：通过 `spring.profiles.active` 指定使用哪个 Profile。
- **Configuration Priority**：Profile-specific Configuration 可以覆盖通用 Configuration；Command-line Argument 可以覆盖主文件中的 Profile 设置。

补充一点：Profile 本身只是 Configuration Selection Mechanism，并不会自动创建或隔离 Database、Server 等资源，这些资源仍然需要你自行配置。

**整节课的核心思想：**

Write once, configure differently, deploy anywhere.

同一套 Application，不修改 Source Code，通过切换 Profile，使其适应不同的 Deployment Environment。



### 2.4 项目打包&部署

**这一节在讲什么？**

之前开发 Spring Boot Application 时，我们都是在 IntelliJ IDEA 中点击 `main()` Method 旁边的 Run 按钮来启动整个项目。

但是，当你完成一个项目，需要将它放到 Cloud Server 上运行，让其他用户通过 Internet 访问时，你不可能每次都在 Server 上打开 IntelliJ IDEA 来启动项目。

因此，我们需要学习两个概念：

| Terminology    | 解释                                                         |
| -------------- | ------------------------------------------------------------ |
| Build          | 将 Source Code 转换成可以运行或交付的软件的整个过程          |
| Packaging      | 将编译后的代码、Resource Files 等打包成一个文件，例如 `.jar` |
| Deployment     | 将 Application 放到目标运行环境中，配置并启动它              |
| Executable JAR | 可以直接通过 `java -jar` 启动的 JAR 文件                     |

这一节的核心目的就是教你：**如何将 Spring Boot Project 打包成一个可以独立启动的 JAR 文件，然后放到 Server 上运行。**

![为什么需要 Executable JAR？](../../assets/redrawn/plain-jar-vs-boot-jar.png)

#### 2.4.1 为什么需要 Spring Boot Maven Plugin？

**普通 Maven Packaging 的问题**

你之前已经学过，可以使用 Maven 的以下命令打包 Java Project：

```
mvn clean package
```

但是，普通的 Maven JAR 通常只包含项目自身编译后的 `.class` 文件和 Resource Files，并不会自动将所有需要的 Dependencies 打包进去。

例如，你的 Spring Boot Project 使用了：

- Spring Framework
- Spring MVC
- MyBatis
- MySQL Driver
- Tomcat
- Jackson

这些都是 Application 运行时可能需要的 Dependencies。

如果只将自己编写的代码打包起来，其他电脑可能无法正常运行这个 Application，因为缺少必要的 Dependencies。

**Spring Boot Maven Plugin**

**Maven Plugin** 是用于扩展 Maven 功能的工具。Maven 负责管理整个 Build Process，而具体的工作由不同的 Plugins 完成。

Spring Boot 提供了一个专门的 Maven Plugin：

```
spring-boot-maven-plugin
```

它的其中一个核心功能是将普通 JAR 重新打包（Repackage），生成包含运行所需 Dependencies 和启动机制的 Executable JAR。

![Executable JAR 里面有什么？](../../assets/redrawn/boot-executable-jar-layout.png)

其中：

- **Embedded Tomcat**：作为 Dependency 包含在 Application 中，可以随着 Spring Boot Application 一起启动的 Tomcat。
- **Spring Boot Launcher**：负责加载 JAR 中的代码和 Dependencies，并调用 Application 的 `main()` Method 的启动机制。

因此，你不需要在 Server 上另外安装 Tomcat。

这种包含 Application 自身代码和 Dependencies 的 JAR，也经常被称为 **Fat JAR**。

#### 2.4.2 如何打包 Executable JAR？

**① 配置 Spring Boot Maven Plugin**

在 `pom.xml` 中添加：

```
<build>
    <plugins>
        <plugin>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-maven-plugin</artifactId>
        </plugin>
    </plugins>
</build>
```

| Tag         | 作用                              |
| ----------- | --------------------------------- |
| `<build>`   | 配置项目的 Build Process          |
| `<plugins>` | 声明 Build Process 使用的 Plugins |
| `<plugin>`  | 声明一个具体的 Maven Plugin       |

注意，这不是写在 `<dependencies>` 里面，因为它是帮助 Maven 构建 Application 的工具，而不是供业务代码使用的 Library。

这里沿用课程中继承 `spring-boot-starter-parent` 的配置方式，它已经预先配置了 `repackage` 的执行逻辑。

**② 执行 Maven Packaging**

在 `pom.xml` 所在的目录执行：

```
mvn clean package
```

| Command   | 作用                         |
| --------- | ---------------------------- |
| `clean`   | 删除之前生成的 `target` 目录 |
| `package` | 编译、执行 Tests，并打包项目 |

整个过程可以简化理解为：

![从 Maven 构建到可运行 JAR](../../assets/redrawn/maven-clean-package-repackage.png)

你也可以直接在 IntelliJ IDEA 的 Maven 面板中，通过 `Lifecycle` 执行 `clean` 和 `package`。

**③ 查看 Packaging Result**

完成后，课程示例的 `target` 目录中会出现两个 JAR 文件：

```
target/
├── my-app.jar
└── my-app.jar.original
```

作者给出的文件大小示例：

![target 里的两份 JAR](../../assets/redrawn/jar-and-original-outputs.png)

| 文件            | 内容                                        | 用途                      |
| --------------- | ------------------------------------------- | ------------------------- |
| `.jar`          | 项目代码、Resources、Dependencies、Launcher | 用于 Deployment           |
| `.jar.original` | Repackage 之前的普通 JAR                    | 保留原始 Packaging Result |

为什么文件大小相差这么多？因为 Spring Boot Plugin 将 Application 运行所需的大量 Dependencies 也打包了进去。

**进行 Deployment 时，你需要的是** `.jar`**，而不是** `.jar.original`**。**

#### 2.4.3 如何部署并启动 JAR？

假设你已经租用了一台 Cloud Server，并且 Server 已安装兼容版本的 Java。

你只需要将 `my-app.jar` 上传到 Server，然后执行：

```
java -jar my-app.jar
```

其中：

| 部分         | 含义                                |
| ------------ | ----------------------------------- |
| `java`       | 启动 Java Application 的命令        |
| `-jar`       | 告诉 Java 从指定的 JAR 文件启动程序 |
| `my-app.jar` | 需要启动的 JAR 文件                 |

执行之后，Spring Boot 会初始化 ApplicationContext（负责管理 Spring Beans 的运行环境），启动 Embedded Tomcat，并加载 Application 的各种配置。

假设 Server 的 IP Address 为 `203.0.113.10`，Tomcat 使用 Port `8080`，那么在网络访问已正确配置的情况下，用户就可以通过类似以下的 URL 访问你的 API：

```
http://203.0.113.10:8080/user/list
```

不需要另外安装 IntelliJ IDEA、Maven 或 Tomcat。不过，如果 Application 依赖 MySQL 等外部服务，仍然需要确保这些服务可用。

另外，作者提到这种命令默认是 **Foreground Execution**，也就是 Application 在当前 Terminal 中运行。关闭 Terminal 通常会导致 Application 停止。

#### 2.4.4 如何在启动时传递参数？

**设置 Java System Property**

作者最后提到了 `-Dprofile`。

**System Property** 是 Java 程序运行时可以读取的一种配置参数，可以通过 `-D` 设置。

建议采用以下标准命令格式：

```
java -Dprofile=prod -jar my-app.jar
```

在 Java Code 中可以读取：

```
String profile = System.getProperty("profile");

System.out.println(profile);
```

Output：

```
prod
```

**激活 Spring Boot Profile**

不过，需要区分作者这里的自定义 System Property 和上一节学习的 **Spring Boot Profile**（用于选择不同运行环境的配置）。

如果你的目的是激活 `application-prod.yml`，应该使用：

```
java -jar my-app.jar --spring.profiles.active=prod
```

或者：

```
java -Dspring.profiles.active=prod -jar my-app.jar
```

单独设置 `-Dprofile=prod` 并不会自动激活 Spring Boot 的 `prod` Profile，除非你另外编写了相应的处理逻辑。这是原文需要特别区分的地方。

#### 2.4.5 本节总结

| 知识点             | 需要记住的内容                                  |
| ------------------ | ----------------------------------------------- |
| Packaging          | 将项目打包成可交付的文件                        |
| Deployment         | 将 Application 放到目标环境中运行               |
| Maven Plugin       | `spring-boot-maven-plugin`                      |
| Packaging Command  | `mvn clean package`                             |
| Output Directory   | `target/`                                       |
| Executable JAR     | 包含项目代码、运行所需 Dependencies 和 Launcher |
| `.jar.original`    | Repackage 之前的普通 JAR                        |
| Startup Command    | `java -jar my-app.jar`                          |
| Profile Activation | `--spring.profiles.active=prod`                 |

**作者真正想表达的是：Spring Boot 不仅简化了 Application 的开发和配置，也简化了 Application 的 Packaging 和 Deployment。**

传统 Java Web Project 通常需要将 WAR 文件部署到外部 Tomcat，而使用 Spring Boot 的 Executable JAR 方式，可以直接在具备兼容 Java 运行环境的 Server 上启动 Application。

### 2.5 项目监控 Actuator

**这一节在讲什么？**

之前学习 Spring Boot、Spring MVC 和 MyBatis，主要是学习如何**开发一个 Application**。

但是，当 Application 开发完成并部署到 Server 之后，还有一个非常重要的问题：

**我们如何知道 Application 正在正常运行？**

假设你开发了一个 Shopping Application，并部署到 Server 上，24 小时运行。你可能需要知道：

- Application 是否还在正常运行？
- MySQL 是否连接正常？
- CPU 和 Memory 使用率是多少？
- HTTP Request 的处理速度是否越来越慢？
- Spring IoC Container 中有哪些 Bean？
- Application 内部是否出现异常？

你不可能一直坐在电脑前，通过 IntelliJ IDEA 检查程序。

因此，Spring Boot 提供了一个专门用于获取 Application 运行状态和管理信息的 Module，叫作 **Spring Boot Actuator**。

#### 2.5.1 Observability 基础概念

**什么是 Observability？**

**Observability** 是指通过 Application 对外提供的运行信息，了解和分析 Application 内部运行状态的能力。

例如，你不需要直接查看 Application 的 Source Code，也可以通过它提供的数据，判断 Application 是否出现问题。

Observability 主要包含三个方面：

![Observability 的三个观察角度](../../assets/redrawn/observability-three-pillars.png)

**① Metrics**

Metrics 是用来表示系统运行状态的**数值数据**。

例如，以下是一个假设的 Application 在运行时产生的 Metrics：

<img src="../../assets/redrawn/runtime-metric-examples.png" alt="Metrics 可以告诉我们什么？" style="zoom:50%;" />

通过 Metrics，你可以发现 Application 是否消耗太多资源，或者性能是否出现下降。

**② Logging**

Logging 是指在 Application 运行过程中，记录发生的事件。

例如：

```
10:00:01 INFO  Application started
10:01:03 INFO  User login successful
10:02:15 WARN  Response time too high
10:03:20 ERROR Database connection failed
```

当 Application 出现问题时，Developer 可以通过 Logs 调查发生了什么事情。

**③ Tracing**

Tracing 是指追踪一个 Request 在系统内部经过的处理过程，特别是跨多个 Service 的调用过程。

例如，用户发送一个购买商品的 Request：

<img src="../../assets/redrawn/request-tracing-chain.png" alt="Tracing 如何跟踪一次购买？" style="zoom:50%;" />

**三者的区别**

| 概念    | 回答的问题                        |
| ------- | --------------------------------- |
| Metrics | 系统现在运行得怎么样？            |
| Logging | 系统发生了什么事情？              |
| Tracing | 一个 Request 经历了什么处理过程？ |

#### 2.5.2 Spring Boot Actuator 快速入门

**什么是 Spring Boot Actuator？**

**Spring Boot Actuator 是 Spring Boot 提供的一个 Module，用于监控和管理正在运行的 Application，并对外提供 Application 的内部运行信息。**

例如，你不需要自己编写 Controller 来检查 Database 是否连接正常。Actuator 已经提供了相关功能。

![Actuator 的 Endpoint 有什么用？](../../assets/redrawn/actuator-endpoint-health.png)

**什么是 Endpoint？**

在 Web Development 中，**Endpoint 是客户端可以访问，以获取信息或执行特定操作的 API 入口。**

例如，之前你自己编写过：

```
@GetMapping("/users")
public List<User> getUsers() {
    return userService.getUsers();
}
```

`GET /users` 就是一个 Endpoint，用于获取用户信息。

Actuator 也提供了许多预先实现好的 Endpoint：

| Endpoint            | 用途                                   |
| ------------------- | -------------------------------------- |
| `/actuator/health`  | 获取 Application 的健康状态            |
| `/actuator/beans`   | 获取 Spring Bean 的信息                |
| `/actuator/metrics` | 获取 Application 的 Metrics            |
| `/actuator/env`     | 获取 Application 的 Configuration 信息 |

区别在于，这些 Endpoint 不需要你自己编写 Controller。

**如何使用 Actuator？**

**① 添加 Dependency**

在 `pom.xml` 中添加：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

和之前学习的 `spring-boot-starter-web` 一样，这是一个 Starter。

Spring Boot 会通过 Auto-configuration 自动配置 Actuator 的相关 Component。

**② 配置 Endpoint**

在 `application.properties` 中添加以下配置：

```
management.endpoints.web.exposure.include=*
management.server.port=8081
management.endpoints.web.base-path=/monitor
```

这是原文提供的配置示例。

​	![image-20250607163814077](../../assets/image-20250607163814077-5f24def426b4.png)

分别解释这三个 Configuration：

**①** `management.endpoints.web.exposure.include=*`

Exposure 在这里是指允许外部通过 HTTP 访问某个 Endpoint。

`*` 表示将所有可用且已启用的 Actuator Endpoint 对外开放。

**②** `management.server.port=8081`

指定 Actuator Endpoint 使用的 Port。

假设你的 Application 使用 Port 8080，那么现在就有：

![应用和 Actuator 使用不同端口](../../assets/redrawn/actuator-management-port-split.png)

如果不配置 `management.server.port`，Actuator 默认与 Application 使用相同的 Port。

**③** `management.endpoints.web.base-path=/monitor`

Base Path 是所有 Actuator Web Endpoint 共用的 URL 前缀。

默认值为 `/actuator`，这里将它修改为 `/monitor`。

| 默认路径            | 修改后的路径       |
| ------------------- | ------------------ |
| `/actuator/health`  | `/monitor/health`  |
| `/actuator/beans`   | `/monitor/beans`   |
| `/actuator/metrics` | `/monitor/metrics` |

**③ 启动 Application 并访问 Endpoint**

启动 Spring Boot Application，然后在 Browser 中访问：

```
http://localhost:8081/monitor
```

可以查看可用的 Actuator Web Endpoint。

例如，访问：

```
http://localhost:8081/monitor/health
```

可能得到以下 JSON Response：

```
{
    "status": "UP"
}
```

`UP` 表示已纳入检查的 Component 整体处于正常状态。如果某个 Health Check 失败，例如 Database 连接失败，则整体状态可能变成 `DOWN`。

#### 2.5.3 核心 Actuator Endpoints

作者将 Endpoint 分成三类。

**① Basic Information Endpoints**

主要用于了解 Application 的内部结构和 Configuration。

| Endpoint      | 作用                                                |
| ------------- | --------------------------------------------------- |
| `/beans`      | 查看 Spring IoC Container 中的 Bean 及其依赖关系    |
| `/env`        | 查看 Environment Variable 和 Configuration Property |
| `/info`       | 查看自定义的 Application 信息，例如 Version         |
| `/conditions` | 查看 Auto-configuration 的条件匹配结果              |

例如，如果你想知道 Spring Boot 为什么没有自动创建某个 Bean，可以通过 `/conditions` 帮助排查。

**② Runtime Status Endpoints**

主要用于了解 Application 正在运行时的状态。

| Endpoint      | 作用                                               |
| ------------- | -------------------------------------------------- |
| `/health`     | 检查 Application 的健康状态                        |
| `/metrics`    | 查看 CPU、Memory、HTTP Request 等数值数据          |
| `/threaddump` | 获取当前 Thread 的状态和执行信息                   |
| `/heapdump`   | 获取 JVM Heap 的内存快照文件，用于分析 Memory 问题 |

这里最重要的是 `/health` 和 `/metrics`。

例如，访问：

```
GET /monitor/metrics/jvm.memory.used
```

可以获取 JVM Memory Usage 的相关数据。

**③ Management and Extended Endpoints**

这些 Endpoint 提供额外的管理和诊断功能。

| Endpoint          | 作用                                                    |
| ----------------- | ------------------------------------------------------- |
| `/loggers`        | 查看或动态修改 Logging Level                            |
| `/scheduledtasks` | 查看已经注册的 Scheduled Task，即按照指定时间执行的任务 |
| `/shutdown`       | 关闭 Application，需要额外启用                          |
| `/prometheus`     | 以 Prometheus 支持的格式提供 Metrics                    |

**什么是 Prometheus 和 Grafana？**

原文提到了这两个工具，可以先简单认识它们：

- **Prometheus**：负责定期收集、存储和查询 Metrics。
- **Grafana**：负责将 Metrics 转换成容易阅读的 Chart 和 Dashboard。

<img src="../../assets/redrawn/grafana-metrics-dashboard.png" alt="Grafana Dashboard 示意" style="zoom:50%;" />

<img src="https://images.openai.com/static-rsc-4/M_ToRX6QA78MLO_kyrfdI4SIe8NR4aUG5hlmBadNQI1Ng5jTvzVSlDeBKJLb5DNT36eaDIctuxvdpRrT-6ZtXFZIeCy_QS7gTmByJjhP4ChAHqtkiigCdiJaWFCuRyPziOf0tT3nVbabzYVfJT_GT3Tp6RHn4vE0zdDxxH-ol6a1Bji5ORzhJcLCkV7DcTys?purpose=fullsize" alt="Carlos Olson — Senior Platform Engineer" style="zoom:50%;" />

Grafana Monitoring Dashboard 示例

Actuator 负责提供运行信息，而 Prometheus 和 Grafana 负责进一步收集、存储和展示这些信息。

现阶段不需要学习如何搭建整套 Monitoring System，知道它们之间的关系即可。

#### 2.5.4 本节总结

作者主要想让你建立一个新的 Software Development 思维：

**一个 Application 不只是需要能够正常运行，还需要能够被监控、诊断和管理。**

之前学习的 Framework 主要解决功能开发的问题，而 Actuator 解决的是 Application 运行之后的监控和管理问题。

| Technology           | Responsibility                 |
| -------------------- | ------------------------------ |
| Spring MVC           | 处理 HTTP Request 和 Response  |
| Spring IoC           | 管理 Bean                      |
| MyBatis              | 操作 Database                  |
| Spring AOP           | 统一处理 Cross-Cutting Concern |
| Spring Boot Actuator | 监控和管理 Application         |

这个章节属于**了解和会使用即可**的内容，不需要刻意背诵所有 Endpoint 和 Configuration。重点是理解为什么需要 Actuator，以及它在 Spring Boot Application 中承担什么职责。

### 2.6 Spring Boot 整合 Logging System

**这一节主要讲什么？**

这一节主要介绍如何在 Spring Boot 项目中，使用专业的 **Logging System** 来代替 `System.out.println()`，记录和管理程序运行过程中产生的信息。

作者想让你理解四件事：

- 为什么实际项目不应该大量使用 `System.out.println()`。
- 什么是 Logging Framework，以及它解决了什么问题。
- SLF4J 和 Logback 是什么，以及它们之间的关系。
- 如何在 Spring Boot 中使用和配置 Logging System。

#### 2.6.1 为什么不推荐使用 `System.out.println()`？

**① 什么是 Log 和 Logging？**

**Log** 是程序在运行过程中记录的信息，而 **Logging** 是记录这些信息的过程。

例如，一个 Shopping Application 在运行过程中可能产生以下 Log：

```
15:30:01 INFO  Application started
15:30:05 INFO  User logged in successfully
15:30:08 INFO  Order created successfully
15:30:10 WARN  Product stock is low
15:30:12 ERROR Database connection failed
```

这些信息主要是给 Developer 和系统维护人员看的，而不是给用户看的。

假设用户投诉支付失败，Developer 就可以查看 Log，了解当时系统发生了什么，以及失败的原因。

**② `System.out.println()` 的局限**

以前学习 Java 时，我们经常这样做：

```
System.out.println("User logged in");
System.out.println("Order created");
System.out.println("Database connection failed");
```

但是在大型项目中，这种方式存在以下问题：

| 问题             | 解释                                                         |
| ---------------- | ------------------------------------------------------------ |
| Performance      | 大量 Console 输出涉及 I/O 操作，可能影响程序运行效率         |
| 无法统一管理     | 如果项目有 1,000 个 `println()`，很难统一关闭其中不需要的信息 |
| 无法区分重要程度 | 普通信息和严重错误都使用相同的方法输出                       |
| 输出位置不灵活   | 默认输出到 Standard Output，缺少方便的 File 和 Database 输出管理 |
| 格式不统一       | 不同 Developer 可能使用不同的输出格式，导致后续分析困难      |

其中，**I/O（Input/Output）** 指的是程序与外部设备或系统交换数据的操作，例如读取文件、写入文件、网络通信和 Console 输出。

作者也希望你使用 Debugger 来检查变量和程序执行过程，而不是所有问题都依靠 `println()`。

#### 2.6.2 Logging Framework 解决了什么问题？

**Logging Framework** 是专门负责记录、过滤、格式化和输出 Log 的 Library。

使用 Logging Framework 后，我们可以这样写：

```
log.debug("Checking user information");
log.info("User logged in successfully");
log.warn("Product stock is low");
log.error("Database connection failed");
```

Logging Framework 主要提供四种能力：

![Logging Framework 的四类能力](../../assets/redrawn/logging-framework-functions.png)

| 功能           | 作用                   |
| -------------- | ---------------------- |
| Log Level      | 区分不同信息的重要程度 |
| Filtering      | 决定哪些 Log 需要输出  |
| Formatting     | 统一 Log 的显示格式    |
| Output Control | 决定 Log 输出到哪里    |

核心好处是：**你可以通过修改 Configuration File，统一管理整个 Application 的 Logging 行为，而不需要逐个修改 Java Code。**

#### 2.6.3 Logging System 的技术演变

这一部分是为了让你理解为什么 Java 有这么多 Logging Library，以及为什么现在经常使用 SLF4J + Logback。

**① 历史背景**

| 技术                           | 作用                              |
| ------------------------------ | --------------------------------- |
| Log4j                          | 早期流行的 Java Logging Framework |
| JUL（java.util.logging）       | JDK 自带的 Logging Library        |
| JCL（Jakarta Commons Logging） | 提供统一的 Logging API            |
| SLF4J                          | 提供统一的 Logging API            |
| Logback                        | 负责实际执行 Logging              |
| Log4j2                         | 重新设计的 Logging Framework      |

你不需要记住它们的历史年份和作者，重点是理解 **Logging Facade 和 Logging Implementation 的区别**。

**② 什么是 Logging Facade？**

假设 Java 生态中存在三个 Logging Framework：

- Logback
- Log4j2
- JUL

每一个 Framework 都可能提供不同的 API。

如果你的 Java Code 直接依赖 Logback，将来想更换成 Log4j2，就可能需要修改大量 Java Code。

因此，我们需要一个统一的 API，让 Application 不需要直接依赖具体的 Logging Framework。

这种统一的 API 层就称为 **Logging Facade**。

**SLF4J（Simple Logging Facade for Java）** 就是其中一种 Logging Facade。

**③ 什么是 Logging Implementation？**

Logging Implementation 是真正负责处理 Log 的 Library，包括判断是否输出、格式化信息、写入文件等。

Logback 和 Log4j2 都可以作为 SLF4J 的 Logging Implementation。

![SLF4J 与 Logging Implementation](../../assets/redrawn/slf4j-facade-and-provider.png)

你可以将它类比成之前学过的 Java Interface 和 Implementation Class：

| 类型    | 类比                            |
| ------- | ------------------------------- |
| SLF4J   | Interface，定义如何使用 Logging |
| Logback | Implementation，负责实际执行    |
| Log4j2  | 另一种 Implementation           |

**SLF4J 负责告诉你怎么调用，Logback 负责实际完成工作。**

**④ Spring Boot 默认使用什么？**

在通常的 Spring Boot Web 项目中：

```
spring-boot-starter-web
    └── spring-boot-starter
          └── spring-boot-starter-logging
                ├── Logback
                └── 其他 Logging Dependencies
```

通过 Maven 的 Transitive Dependencies，相关 Library 已经被自动引入。

因此，默认情况下，你不需要手动导入 SLF4J 和 Logback，也不需要从零配置 Logging System。

#### 2.6.4 Logging 快速入门

**① Log Level 是什么？**

**Log Level** 是用来表示一条 Log 的详细程度或严重程度的分类。

Logback 提供五个标准 Log Level：

| Level   | 用途                | 示例                  |
| ------- | ------------------- | --------------------- |
| `TRACE` | 非常详细的运行信息  | 进入某个 Method       |
| `DEBUG` | 帮助 Developer 调试 | SQL Statement、变量值 |
| `INFO`  | 正常的重要运行事件  | Application 启动成功  |
| `WARN`  | 潜在问题            | 库存不足              |
| `ERROR` | 已经发生的错误      | Database 连接失败     |

它们的顺序为：

```
TRACE < DEBUG < INFO < WARN < ERROR
```

当你设置一个 Log Level 时，系统只会输出该 Level 以及比它更高的 Level。

<img src="../../assets/redrawn/logging-level-threshold.png" alt="Log Level 如何过滤？" style="zoom:50%;" />

在实际开发中，Development Environment 可以使用 `DEBUG` 查看更多细节，而 Production Environment 通常使用 `INFO` 或 `WARN`，减少不必要的输出。

**② 什么是 Logger？**

**Logger** 是一个负责接收 Logging 请求的 Object。

我们通过调用它的 Method 来记录不同 Level 的信息。

首先创建一个 Logger：

```
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class UserService {

    private static final Logger log =
            LoggerFactory.getLogger(UserService.class);

    public void login() {
        log.info("User logged in");
    }
}
```

这里涉及三个重要概念：

| 代码                           | 解释                                                 |
| ------------------------------ | ---------------------------------------------------- |
| `Logger`                       | SLF4J 提供的 Interface                               |
| `LoggerFactory`                | 用于获取 Logger Object 的 Class                      |
| `getLogger(UserService.class)` | 获取以 `UserService` 的完整 Class Name 命名的 Logger |
| `log`                          | 用来调用 Logging Methods 的变量                      |

为什么要传入 `UserService.class`？

因为 Logger 需要一个名称，方便识别 Log 来自哪个 Class，也方便针对不同 Package 或 Class 设置 Log Level。

例如：

```
INFO com.example.service.UserService - User logged in
```

**③ 使用 Lombok 的 `@Slf4j` 简化代码**

每一个 Class 都手动声明 Logger 会产生重复代码。

Lombok 提供了 `@Slf4j` Annotation，帮助我们自动生成 Logger。

首先引入 Lombok Dependency：

```
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
</dependency>
```

然后：

```
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class UserService {

    public void login() {
        log.info("User logged in");
    }
}
```

你可能会问：`log` 这个变量从哪里来的？

实际上，Lombok 会在 Compile Time 帮你生成相当于以下代码的 Field：

```
private static final Logger log =
        LoggerFactory.getLogger(UserService.class);
```

![@Slf4j 自动生成什么？](../../assets/redrawn/lombok-slf4j-logger-field.png)

注意：`@Slf4j` 来自 **Lombok**，不是 Spring Boot，也不是 SLF4J 本身。它的作用只是简化 Logger 的声明。

#### 2.6.5 配置 Spring Boot Logging

**① 如何配置 Log Level？**

在 Spring Boot 中，可以直接通过 `application.properties` 配置。

**设置全局 Log Level：**

```
logging.level.root=INFO
```

`root` 表示最顶层的 Logger，其他没有单独设置 Level 的 Logger 会继承相应上级 Logger 的 Level。

**设置特定 Package 的 Log Level：**

```
logging.level.root=WARN

logging.level.com.example.myapp=DEBUG

logging.level.org.springframework.web=INFO
```

这意味着不同 Package 可以拥有不同的 Log Level。

<img src="../../assets/redrawn/package-specific-log-levels.png" alt="每个 Package 可以用不同 Log Level" style="zoom:50%;" />

这样，你可以查看自己项目的详细调试信息，同时减少其他 Framework 产生的大量 Log。

**② 如何配置 Log 的格式？**

**Log Pattern** 是用来定义一条 Log 应该以什么格式输出的规则。

例如：

```
logging.pattern.console=%d{HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n
```

输出示例：

<img src="../../assets/redrawn/spring-console-log-pattern.png" alt="Console Log 的格式由哪些字段组成？" style="zoom:50%;" />

这里需要注意，教材使用 `logging.pattern.level` 来演示完整格式，但如果要修改整个 Console Log 的格式，应该使用 `logging.pattern.console`；`logging.pattern.level` 主要用于定义 Level 部分的格式。

> 
> Spring Boot 提供了不同的 Configuration Properties，让你控制 Log 的不同部分。
>
> 首先，假设 Spring Boot 输出了这样一条 Log：
>
> ```
> 15:30:01 INFO [main] com.example.UserService - User logged in
> ```
>
> **`logging.pattern.level`**
>
> 它只负责控制 **Log Level 这一部分的显示格式**，而不是整条 Log 的格式。
>
> 例如，在 `application.properties` 中配置：
>
> ```
> logging.pattern.level=[%level]
> ```
>
> 原本的输出：
>
> 15:30:01 **INFO** [main] com.example.UserService - User logged in
>
> 修改后的输出：
>
> 15:30:01 **[INFO]** [main] com.example.UserService - User logged in
>
> 你会发现，只有 `INFO` 变成了 `[INFO]`，其他部分保持不变。
>
> **`logging.pattern.console`**
>
> 它负责控制**整条 Console Log 的输出格式**。
>
> 例如：
>
> ```
> logging.pattern.console=%level - %msg%n
> ```
>
> 这里：
>
> - `%level`：Log Level。
> - `%msg`：Log Message。
> - `%n`：换行。
>
> 输出就会变成：
>
> **INFO** - User logged in
>
> 因为你没有指定 Date、Thread Name 和 Logger Name，所以它们都不会显示。
>
> **`logging.pattern.file`**
>
> 它与 `logging.pattern.console` 类似，但负责控制写入 Log File 时的输出格式，而不是 Console 的输出格式。
>
> **为什么说教材的写法不合适？**
>
> 教材使用的是：
>
> ```
> logging.pattern.level="%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n"
> ```
>
> 但是，这一整串 Pattern 实际上是在描述整条 Log 的格式，而不只是 Log Level 的格式。
>
> 如果使用 `logging.pattern.level`，在 Spring Boot 默认的 Log Pattern 中，这一整串内容会被放进原本显示 `INFO` 的位置，可能导致信息重复和格式混乱。
>
> 因此，应该改成：
>
> ```
> logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n
> ```

**③ 什么是 `logback-spring.xml`？**

`logback-spring.xml` 是 Spring Boot 支持的 Logback Configuration File，可以用于更复杂的 Logging 配置。

这里需要先认识几个术语：

| 术语        | 作用                                      |
| ----------- | ----------------------------------------- |
| Appender    | 决定 Log 输出到哪里，例如 Console 或 File |
| Encoder     | 决定 Log 的输出格式                       |
| Root Logger | 最顶层的 Logger                           |
| Additivity  | 控制 Log Event 是否继续传递给上级 Logger  |

教材提供两种配置方式：

| Configuration File       | 适用场景                                    |
| ------------------------ | ------------------------------------------- |
| `application.properties` | 简单的 Log Level、格式等配置                |
| `logback-spring.xml`     | 多个输出位置、复杂过滤规则、File 管理等配置 |

教材中的 XML 是局部示例，其中引用的 `STDOUT` 和 `FILE` Appender 还需要在完整配置中定义。

现阶段，你先掌握 `application.properties` 就足够了。

#### 2.6.6 Logging 执行流程

假设你的代码中有：

```
@Slf4j
@Service
public class UserService {

    public void login() {
        log.debug("Checking user information");
        log.info("User logged in successfully");
    }
}
```

配置为：

```
logging.level.root=INFO
```

整个过程如下：

![一条 Logging 调用的执行流程](../../assets/redrawn/spring-boot-logging-pipeline.png)

#### 2.6.7 本节总结

这一节真正需要掌握的是以下内容：

| 概念                      | 必须记住的内容                        |
| ------------------------- | ------------------------------------- |
| Logging                   | 记录程序运行过程中发生的事情          |
| Logging Framework         | 统一管理 Log 的 Level、格式和输出位置 |
| SLF4J                     | Logging Facade，提供统一 API          |
| Logback                   | Logging Implementation，实际处理 Log  |
| Spring Boot               | 默认整合 SLF4J + Logback              |
| Logger                    | 用于记录 Log 的 Object                |
| `@Slf4j`                  | Lombok 自动生成 Logger Field          |
| Log Level                 | TRACE → DEBUG → INFO → WARN → ERROR   |
| `logging.level.root`      | 配置全局默认 Log Level                |
| `logging.level.<package>` | 配置特定 Package 的 Log Level         |

实际开发中，你最常使用的就是：

```
@Slf4j
@Service
public class UserService {

    public void getUser(Long id) {
        log.debug("Querying user with id: {}", id);
        log.info("User query completed");
    }
}
logging.level.root=INFO
logging.level.com.example=DEBUG
```

补充：`log.debug()` 中的 `{}` 是 Placeholder，SLF4J 会使用后面的 Argument 填充它。实际项目中也应避免记录 Password、Token 等敏感信息。

**作者最终想传达的思想：Logging 不只是为了打印信息，而是为了让整个 Application 的运行过程可以被观察、记录、管理和分析。**

​      

### 2.7 Spring Boot Auto-configuration

**这一节在讲什么？**

这个章节主要解释 **Spring Boot 是如何实现 Auto-configuration 的**，也就是为什么我们只需要引入一个 Starter，再写几行配置，就可以直接使用 Spring MVC、MyBatis 等 Framework，而不需要手动进行大量配置。

作者按照以下顺序解释这个机制：

| Section                  | 主要内容                                           |
| ------------------------ | -------------------------------------------------- |
| 2.7.1 `@Conditional`     | 如何决定哪些 Bean 应该被注册                       |
| 2.7.2 `@Import`          | 如何将其他 Class 导入 Spring IoC Container         |
| 2.7.3 Auto-configuration | Spring Boot 如何利用上述机制实现自动配置           |
| 2.7.4 Custom Starter     | 如何自己实现一个支持 Auto-configuration 的 Starter |

前两个 Section 是基础知识，第三个 Section 才是本章节的核心，第四个 Section 则通过实践帮助你理解整个机制。

**为什么需要 Auto-configuration？**

**① Without Spring Boot**

在学习 Spring Framework 时，你已经知道，许多功能都依赖 Spring IoC Container 中的 Bean。

例如，要让 Spring MVC 正常工作，需要许多不同的 Component：

| Component              | 作用                                     |
| ---------------------- | ---------------------------------------- |
| `DispatcherServlet`    | 接收并分发 HTTP Request                  |
| `HandlerMapping`       | 找到处理 Request 的 Controller Method    |
| `HandlerAdapter`       | 调用对应的 Controller Method             |
| `HttpMessageConverter` | 负责 Java Object 与 HTTP Body 之间的转换 |

在没有 Spring Boot 的情况下，开发者通常需要通过 XML 或 Java Configuration 手动完成许多 Component 的配置和注册。

**② With Spring Boot**

现在，我们只需要在 `pom.xml` 中引入：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

然后启动 Application，就可以直接使用 Spring MVC。

![Auto-configuration 的输入是什么？](../../assets/redrawn/boot-auto-configuration-inputs.png)

**Auto-configuration 的本质：Spring Boot 根据项目中的 Dependencies、Configuration 和运行环境，自动注册及配置 Application 所需要的 Bean。**

那么，Spring Boot 是如何知道应该注册哪些 Bean 的？这就需要下面两个 Annotation。

#### 2.7.1 `@Conditional`

**什么是 `@Conditional`？**

Conditional 的意思是某个行为只有在指定条件成立时才会发生。

在 Spring Framework 中，`@Conditional` 是一个 Annotation，用来控制某个 Bean 是否应该被注册到 IoC Container。

例如，我们希望某个 Bean 只在 Windows 系统中存在：

![@Conditional 让 Bean 按需注册](../../assets/redrawn/conditional-bean-registration.png)

**如何使用 `@Conditional`？**

**Step 1：定义判断条件**

Spring Framework 提供了一个 `Condition` Interface。

它包含一个 `matches()` Method，让开发者编写自己的判断逻辑。

```
public class WindowsCondition implements Condition {

    @Override
    public boolean matches(
        ConditionContext context,
        AnnotatedTypeMetadata metadata
    ) {
        String os = context.getEnvironment()
                           .getProperty("os.name");

        return os != null &&
               os.toUpperCase().contains("WINDOWS");
    }
}
```

这里的 Terminology：

| Terminology             | 解释                                            |
| ----------------------- | ----------------------------------------------- |
| `Condition`             | 用来定义判断条件的 Interface                    |
| `ConditionContext`      | 提供当前运行环境、Container 等相关信息          |
| `AnnotatedTypeMetadata` | 提供被 Annotation 标记的 Class 或 Method 的信息 |
| `matches()`             | 判断条件是否成立，返回 `boolean`                |

**Step 2：将条件应用到 Component**

```
@Component
@Conditional(WindowsCondition.class)
public class TigerComp {
}
```

Spring 在处理这个 Class 时，会调用 `WindowsCondition` 的 `matches()` Method。

如果 Application 运行在 Windows，条件成立，`TigerComp` 可以成为 Bean。如果运行在 macOS，条件不成立，就不会注册这个 Bean。

**Spring Boot 提供的 Conditional Annotations**

由于许多判断条件非常常见，Spring Boot 已经预先实现了一系列 Annotation，让我们不需要自己实现 `Condition` Interface。

在学习这些 Annotation 之前，需要理解一个词：

**Classpath** 是 Java Application 用来查找 Class 和 Resource 的位置范围，包括项目自身编译后的 Class 和引入的 Dependency JAR。

| Annotation                     | 注册条件                             |
| ------------------------------ | ------------------------------------ |
| `@ConditionalOnClass`          | Classpath 中存在指定 Class           |
| `@ConditionalOnBean`           | IoC Container 中存在指定 Bean        |
| `@ConditionalOnMissingBean`    | IoC Container 中不存在指定 Bean      |
| `@ConditionalOnProperty`       | 指定 Configuration Property 满足要求 |
| `@ConditionalOnWebApplication` | 当前 Application 是 Web Application  |

例如：

```
@Bean
@ConditionalOnMissingBean
public UserService userService() {
    return new UserService();
}
```

意思是：

如果 IoC Container 中还没有 `UserService` Bean，就创建并注册一个；如果开发者已经提供了自己的 `UserService` Bean，就不使用这个默认实现。

这也是 Spring Boot 能够提供默认配置，同时允许开发者自定义配置的重要原因。

**注意：**多个 Conditional Annotations 同时存在时，需要全部满足条件（AND）。Class Level 的条件不成立时，整个 Configuration Class 会被跳过。

#### 2.7.2 `@Import`

**为什么需要 `@Import`？**

之前我们学习过，可以通过 `@Component` 和 `@ComponentScan` 让 Spring 发现并注册 Bean。

但这种方式有一个限制：**对应的 Class 必须在 Component Scan 的范围内。**

例如：

![如何加载扫描范围外的配置？](../../assets/redrawn/import-vs-component-scan.png)

Spring Boot 官方编写的 Configuration Classes 位于其他 Package 中。

那么，如何让 Spring 处理这些 Class？

答案就是 `@Import`。

**`@Import` 基础用法**

`@Import` 是 Spring Framework 提供的 Annotation，用于显式导入 Class，让 Spring 处理并注册相关 Bean，而不需要依赖 Component Scan。

假设有两个普通的 Class：

```
public class UserBean {
}
public class OrderBean {
}
```

它们没有 `@Component` Annotation。

我们可以编写：

```
@Configuration
@Import({UserBean.class, OrderBean.class})
public class ImportConfig {
}
```

这里的 `@Configuration` 表示这个 Class 包含 Spring 的 Configuration。

当 Spring 处理 `ImportConfig` 时，就会根据 `@Import` 注册这两个 Class。

![@Import 可以显式注册两个类](../../assets/redrawn/import-registers-classes.png)

因此，即使没有 `@Component`，这两个 Class 仍然可以被注册。

**什么是 `ImportSelector`？**

前面的 `@Import` 存在一个限制：我们需要提前写好要导入哪些 Class。

```
@Import({UserBean.class, OrderBean.class})
```

如果我们希望通过 Java Code 决定要导入哪些 Class 呢？

Spring 提供了一个叫作 `ImportSelector` 的 Interface。

Selector 在这里表示负责选择哪些 Class 应该被导入。

```
public class MyImportSelector implements ImportSelector {

    @Override
    public String[] selectImports(AnnotationMetadata metadata) {
        return new String[]{
            "com.example.bean.UserBean",
            "com.example.bean.OrderBean"
        };
    }
}
```

`selectImports()` 返回的是 Fully Qualified Class Names，也就是包含完整 Package Name 的 Class Name。

然后：

```
@Configuration
@Import(MyImportSelector.class)
public class ImportConfig {
}
```

Spring 发现 `MyImportSelector` 实现了 `ImportSelector` Interface，就会调用它的 `selectImports()`，再根据返回的 Class Names 导入对应的 Class。

![ImportSelector 怎么选择配置类？](../../assets/redrawn/import-selector-chooses-classes.png)

这样，我们就可以通过读取文件、判断条件等方式，动态决定需要导入哪些 Class。

**Spring Boot 的 Auto-configuration 正是利用类似的机制批量导入官方编写的 Configuration Classes。**

> 注意： 
>
> 使用 `@Import` 的 class 必须能够被 Spring 发现并处理

#### 2.7.3 Auto-configuration 的完整原理（重点）

现在你已经理解了两个基础机制：

| 机制                         | 解决的问题                      |
| ---------------------------- | ------------------------------- |
| `@Import` / `ImportSelector` | 如何导入 Class？                |
| `@Conditional`               | 哪些 Class 或 Bean 应该被注册？ |

Spring Boot 将这两个机制结合起来，实现 Auto-configuration。

**什么是 Auto-configuration Class？**

Auto-configuration Class 本质上是 Framework 开发者提前编写好的 Configuration Class，用来注册和配置某个功能所需要的 Bean。

例如，以下是 Spring Boot 中一些真实的 Auto-configuration Classes：

| Auto-configuration Class                   | 负责的功能          |
| ------------------------------------------ | ------------------- |
| `WebMvcAutoConfiguration`                  | Spring MVC          |
| `DataSourceAutoConfiguration`              | Database DataSource |
| `DispatcherServletAutoConfiguration`       | DispatcherServlet   |
| `JacksonAutoConfiguration`                 | JSON 转换           |
| `ServletWebServerFactoryAutoConfiguration` | Servlet Web Server  |

这些 Class 已经由 Spring Boot 官方开发者编写好了，我们不需要重新编写。

**① 引入 Starter**

**Starter** 本质上是一个预先组织好的 Dependency 集合，利用 Maven 的 Transitive Dependencies 引入相关 Library。

当我们引入 `spring-boot-starter-web`：

<img src="../../assets/redrawn/starter-web-classpath-autoconfigure.png" alt="从 Starter 到候选 Auto-configuration" style="zoom:50%;" />

其中最重要的是 `spring-boot-autoconfigure`。

这个 JAR 包含大量 Spring Boot 官方编写的 Auto-configuration Classes。

但是，引入这些 Class 并不代表它们会自动成为 Bean，因为它们不在默认 Component Scan 的范围内。

**② 启动类使用 `@SpringBootApplication`**

我们每次编写 Spring Boot Application，都会使用：

```
@SpringBootApplication
public class MainApplication {

    public static void main(String[] args) {
        SpringApplication.run(MainApplication.class, args);
    }
}
```

实际上，`@SpringBootApplication` 是一个 Composite Annotation，也就是将多个 Annotation 组合在一起的 Annotation。

<img src="../../assets/redrawn/spring-boot-application-composite.png" alt="@SpringBootApplication 组合了什么？" style="zoom:67%;" />

| Annotation                 | 作用                                                         |
| -------------------------- | ------------------------------------------------------------ |
| `@SpringBootConfiguration` | 表示当前 Class 是 Configuration Class，可以定义 `@Bean` Method |
| `@ComponentScan`           | 扫描主启动类所在 Package 及其子 Package                      |
| `@EnableAutoConfiguration` | 启用 Spring Boot 的 Auto-configuration 机制                  |

其中，`@EnableAutoConfiguration` 就是本章节最重要的 Annotation。

**③ 通过 `@EnableAutoConfiguration` 导入 Configuration Classes**

查看 `@EnableAutoConfiguration` 的简化 Source Code：

```
@AutoConfigurationPackage
@Import(AutoConfigurationImportSelector.class)
public @interface EnableAutoConfiguration {
    // ...
}
```

你应该已经能够理解这段代码。

`AutoConfigurationImportSelector` 就是 Spring Boot 用来选择并导入 Auto-configuration Classes 的 Class。

但它从哪里知道应该导入哪些 Class 呢？

在 Spring Boot 3.x 中，它会读取以下文件：

```
META-INF/spring/
└── org.springframework.boot.autoconfigure.AutoConfiguration.imports
```

这个文件位于 `spring-boot-autoconfigure` 等 JAR 中，里面记录了需要考虑导入的 Auto-configuration Classes。

文件内容类似：

```
org.springframework.boot.autoconfigure.web.servlet.WebMvcAutoConfiguration
org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration
org.springframework.boot.autoconfigure.jackson.JacksonAutoConfiguration
...
```

这个文件可以理解成一份 **Auto-configuration Class 名单**。

![AutoConfiguration.imports 提供候选名单](../../assets/redrawn/auto-configuration-imports-list.png)

教材中提到了 142 个 Auto-configuration Classes。这个数量取决于 Spring Boot Version，不需要记住具体数字。

**④ 通过 `@Conditional` 按需配置**

现在又有一个问题。

假设 Spring Boot 提供了 Web、Database、Redis、Jackson 等大量 Auto-configuration Classes，但是我的项目只需要 Web 功能。

难道所有功能都会被配置吗？

**不会。Spring Boot 使用 Conditional Annotations 判断哪些 Configuration 应该生效。**

例如，假设有以下简化的 Auto-configuration Class：

```
@AutoConfiguration
@ConditionalOnClass(DispatcherServlet.class)
@ConditionalOnWebApplication
public class WebMvcAutoConfiguration {

    @Bean
    public MyWebComponent myWebComponent() {
        return new MyWebComponent();
    }
}
```

这里 Spring 会检查 Classpath 中是否存在 `DispatcherServlet`，以及当前 Application 是否为 Web Application。

只有符合条件，这个 Configuration 才会生效。

这就是为什么 Spring Boot 不需要开发者手动告诉它要配置哪些 Framework。

它可以通过预先定义好的条件进行判断。

**⑤ 注册 Bean 并绑定 Configuration Properties**

你之前已经学习过 `@ConfigurationProperties`，它可以将 Configuration File 中的属性值绑定到 Java Object。

Spring Boot 的 Auto-configuration 也大量使用这个机制。

例如，我们在 `application.properties` 中编写：

```
server.port=9090
```

为什么 Tomcat 就会在 Port 9090 启动？

这是因为 Spring Boot 提供了一个 `ServerProperties` Class。

以下是简化后的示意代码：

```
@ConfigurationProperties(prefix = "server")
public class ServerProperties {

    private Integer port;

    // Getter and Setter
}
```

当 Spring Boot 读取 Configuration File 后，会将 `server.port` 的值绑定到 `ServerProperties` Object 中。

但是，`@ConfigurationProperties` 本身主要负责声明绑定规则，还需要让 Spring 注册和处理这个 Class。

>  使用 `@ConfigurationProperties` 的 class 必须被注册为 Spring Bean，Spring Boot 才会对它进行 Property Binding。(see @ConfigurationProperties for more details)

这时可以使用 `@EnableConfigurationProperties`：

```
@EnableConfigurationProperties(ServerProperties.class)
```

这个 Annotation 会启用并注册指定的 Configuration Properties Bean。

最终，Spring Boot 的 Web Server 配置机制会使用这些属性来配置 Tomcat。

![配置值怎样传到 Web Server？](../../assets/redrawn/server-properties-to-web-server.png)

这就是为什么修改 `application.properties` 就可以改变 Framework 的运行行为，而不需要修改 Framework 的 Source Code。

#### 2.7.4 Custom Starter（了解即可）

作者在这个 Section 中，通过一个计算年龄的 Starter，让你从 Framework Developer 的角度理解 Auto-configuration。

假设我们想开发一个 Starter，让其他 Developer 只需要引入 Dependency，然后配置：

```
atguigu.birthday=2020-10-25 23:14:26
```

就可以直接使用：

```
@Autowired
private AgeService ageService;
```

而不需要自己创建和配置 `AgeService` Bean。

**Starter 的三个核心类**

| Class                  | 职责                             |
| ---------------------- | -------------------------------- |
| `AgeProperties`        | 接收 Configuration File 中的生日 |
| `AgeService`           | 提供计算年龄的功能               |
| `AgeAutoConfiguration` | 负责注册和配置上述 Bean          |

`AgeProperties`：

```
@ConfigurationProperties(prefix = "atguigu")
public class AgeProperties {

    private String birthday;

    // Getter and Setter
}
```

`AgeService`：

```
public class AgeService {

    private final String birthday;

    public AgeService(String birthday) {
        this.birthday = birthday;
    }

    // 计算年龄的方法
}
```

`AgeAutoConfiguration`：

```java
@Configuration
@ConditionalOnClass(AgeService.class)
@EnableConfigurationProperties(AgeProperties.class)
public class AgeAutoConfiguration {
	
		// Constructor Injection
    private final AgeProperties ageProperties;

    public AgeAutoConfiguration(
        AgeProperties ageProperties
    ) {
        this.ageProperties = ageProperties;
    }

    @Bean
    @ConditionalOnMissingBean
    public AgeService ageService() {
        return new AgeService(
            ageProperties.getBirthday()
        );
    }
}
```

> **`AgeService` 就类似于 Tomcat、Spring MVC 的原有 Class？**
>
> **对，完全可以这样理解。**
>
> `AgeService` 本身是一个普通的 Java Class，负责提供计算年龄的功能。它本身并不负责 Spring 的 Configuration。
>
> 而 `AgeAutoConfiguration` 负责将 `AgeService` 与 Spring IoC Container 整合起来，包括创建 Object、提供 Configuration Properties，以及注册 Bean。
>
> Spring Boot 官方的 Auto-configuration 也是采用这个思想。
>
> | 原有的功能或 Class                    | 对应的 Auto-configuration Class            |
> | ------------------------------------- | ------------------------------------------ |
> | `AgeService`（自定义功能）            | `AgeAutoConfiguration`                     |
> | `DispatcherServlet`                   | `DispatcherServletAutoConfiguration`       |
> | Spring MVC                            | `WebMvcAutoConfiguration`                  |
> | Embedded Tomcat 等 Servlet Web Server | `ServletWebServerFactoryAutoConfiguration` |
> | Jackson                               | `JacksonAutoConfiguration`                 |
> | Database DataSource                   | `DataSourceAutoConfiguration`              |
>
> **理解它们之间的关系**
>
> ![Custom Starter 由哪几部分组成？](../../assets/redrawn/custom-starter-components.png)
>
> **最重要的理解**
>
> Spring Boot 内部确实有大量已经编写好的 `xxxAutoConfiguration` Classes。
>
> 它们的主要职责不是实现 Framework 本身的功能，而是：
>
> - 判断当前 Application 是否需要该功能。
> - 创建和注册所需要的 Bean。
> - 读取用户提供的 Configuration Properties。
> - 将原有的 Framework 或 Library 与 Spring Application 整合起来。
>
> **Spring Boot 的 Auto-configuration，本质上就是 Framework Developer 提前帮我们写好了原本需要我们自己编写的 Configuration Code。**
>
> 教材之所以让你实现 `AgeAutoConfiguration`，就是为了让你亲自体验 Spring Boot 官方开发者是如何实现 Auto-configuration 的。

**如何让 Spring Boot 发现这个 Configuration？**

创建以下文件：

```
src/main/resources/
└── META-INF/
    └── spring/
        └── org.springframework.boot.autoconfigure.AutoConfiguration.imports
```

在文件中写入：

```
com.atguigu.starter.config.AgeAutoConfiguration
```

> **记住：我们不是修改 Spring Boot 官方的** `AutoConfiguration.imports`**，而是在自己的 JAR 中提供另一份名单，以扩展 Spring Boot 的 Auto-configuration 能力。**

然后将 Starter 打包为 JAR，并安装到 Maven Repository。

其他 Spring Boot Project 引入这个 Starter 后，就可以利用 Auto-configuration 机制自动配置 `AgeService`。

![如何让 Boot 发现自定义 Auto-config？](../../assets/redrawn/custom-starter-imports-resource.png)

这与 Spring Boot 官方提供的 Starter 使用的是相同的基本思想。

#### 2.7.5 本节总结

**Auto-configuration 流程总览**

![Auto-configuration 流程总览](../../assets/redrawn/auto-configuration-overview.png)

**必须掌握的 Terminology**

| Terminology                      | 核心作用                                        |
| -------------------------------- | ----------------------------------------------- |
| Starter                          | 引入某个功能所需的 Dependencies                 |
| Auto-configuration Class         | 提前编写好的 Configuration，负责注册及配置 Bean |
| `@Conditional`                   | 控制 Bean 是否应该被注册                        |
| `@Import`                        | 显式导入 Class                                  |
| `ImportSelector`                 | 动态选择要导入的 Class                          |
| `@EnableAutoConfiguration`       | 启用 Auto-configuration                         |
| `AutoConfiguration.imports`      | 记录候选 Auto-configuration Classes             |
| `@ConfigurationProperties`       | 将 Configuration Properties 绑定到 Java Object  |
| `@EnableConfigurationProperties` | 启用并注册指定的 Configuration Properties Bean  |

**最重要的三个区别**

<img src="../../assets/redrawn/starter-autoconfig-condition-differences.png" alt="三个容易混淆的概念" style="zoom:50%;" />

**不需要刻意背诵的内容**

现阶段，你不需要背诵所有 Auto-configuration Class Names、`AutoConfigurationImportSelector` 的完整 Source Code、Configuration Class 的具体数量，以及 Custom Starter 的全部开发步骤。

理解背后的机制比记住 Source Code 更重要。

**Auto-configuration 与 Spring Framework 的关系**

Spring Boot 并没有取代 Spring Framework 的 Configuration 机制。

**Spring Boot 只是利用 Spring Framework 已经提供的 IoC、**`@Bean`**、**`@Import`**、**`@Conditional` **等机制，提前替 Developer 编写好了大量 Configuration。**

因此，所谓 Auto-configuration，并不是没有 Configuration，而是 Configuration 已经由 Framework Developer 提前写好，并根据当前 Application 的情况选择性地生效。

这也是 Spring Boot 能够简化 Spring Framework 开发的核心原因。

![img](../../assets/1679970508234-3c6b8ecc-6372-4eb5-8c67-563054d1a72d-359130e680d9.png)



## 3. 框架阶段核心原理讲解

### 3.1 Spring Bean Scope（Spring 组件作用域）

**这一节在讲什么？**

之前我们已经学习了如何使用 `@Component`、`@Service`、`@Controller`、`@Bean` 等 Annotation，让 Spring IoC Container 创建和管理 Object。

但是，这里有几个问题：

- Spring 会为一个 Bean 创建多少个 Object？
- 每次从 Spring IoC Container 获取 Bean 时，得到的是同一个 Object，还是新的 Object？
- Spring 在什么时候创建这些 Object？

这一节主要介绍如何通过 **Bean Scope** 来控制这些行为。

**基础 Terminology**

| Terminology | 含义                                                |
| ----------- | --------------------------------------------------- |
| Bean        | 由 Spring IoC Container 管理的 Java Object          |
| Instance    | 根据 Class 创建出来的具体 Object                    |
| Bean Scope  | 决定 Spring 如何创建和共享某个 Bean Instance 的规则 |
| Singleton   | 同一个 Bean 在同一个 Container 中共享一个 Instance  |
| Prototype   | 每次向 Container 获取该 Bean 时，创建新的 Instance  |

**Bean Scope 主要决定 Spring 应该重复使用已有的 Object，还是创建新的 Object。**

#### 3.1.1 Spring 默认创建多少个 Bean Instance？

假设我们有以下 Component：

```
@Component
public class UserService {
}
```

假设 `ioc` 是已经启动的 Spring IoC Container。

我们尝试获取两次 `UserService` Bean：

```
UserService service1 = ioc.getBean(UserService.class);
UserService service2 = ioc.getBean(UserService.class);

System.out.println(service1 == service2);
```

输出：

```
true
```

为什么？

因为 Spring 默认使用 **Singleton Scope**。两次获取 Bean，Spring 都返回同一个 Object 的 Reference。

![两次 getBean() 返回同一个引用](../../assets/redrawn/same-singleton-two-references.png)

注意，`service1` 和 `service2` 是两个不同的 Variable，但是它们指向同一个 Object。

这就是 Spring 默认的行为。

#### 3.1.2 使用 `@Scope` 控制 Bean Scope

`@Scope` 是 Spring 提供的 Annotation，用来告诉 Spring 某个 Bean 应该使用什么 Scope。

作者在这里主要介绍两种 Scope：`singleton` 和 `prototype`。

**① Singleton Scope**

```
@Component
@Scope("singleton")
public class UserService {
}
```

无论调用多少次 `getBean()`，Spring 都会返回同一个 Object。

```
UserService s1 = ioc.getBean(UserService.class);
UserService s2 = ioc.getBean(UserService.class);
UserService s3 = ioc.getBean(UserService.class);

System.out.println(s1 == s2); // true
System.out.println(s2 == s3); // true
```

因为 `singleton` 是默认值，所以通常不需要显式编写 `@Scope("singleton")`。

**② Prototype Scope**

如果我们希望每次获取 Bean 时，Spring 都创建一个新的 Object：

```
@Component
@Scope("prototype")
public class UserService {
}
```

现在再次执行：

```
UserService s1 = ioc.getBean(UserService.class);
UserService s2 = ioc.getBean(UserService.class);
UserService s3 = ioc.getBean(UserService.class);

System.out.println(s1 == s2); // false
System.out.println(s2 == s3); // false
```

因为 Spring 创建了三个不同的 Object。

<img src="../../assets/redrawn/prototype-three-independent-beans.png" alt="Prototype Scope 不共享实例" style="zoom:50%;" />

**`@Scope` 可以写在哪里？**

可以写在 Component Class 上：

```
@Component
@Scope("prototype")
public class UserService {
}
```

也可以写在 `@Bean` Method 上：

```
@Configuration
public class AppConfig {

    @Bean
    @Scope("prototype")
    public UserService userService() {
        return new UserService();
    }
}
```

两种方式都可以指定 Bean Scope。

#### 3.1.3 Bean 的创建时机

除了创建多少个 Object，作者还希望你理解 Spring **什么时候创建 Object**。

**① Singleton（Eager Initialization）**

**Eager Initialization** 指的是提前创建 Object，而不是等到真正需要使用时才创建。

```
@Component
@Scope("singleton")
public class UserService {

    public UserService() {
        System.out.println("UserService created");
    }
}
```

假设执行以下代码：

```
ApplicationContext ioc =
    new AnnotationConfigApplicationContext(AppConfig.class);

UserService s1 = ioc.getBean(UserService.class);
UserService s2 = ioc.getBean(UserService.class);
```

<img src="../../assets/redrawn/singleton-instantiation-timing.png" alt="默认 Singleton 什么时候创建？" style="zoom:50%;" />

Spring 默认在 Container 初始化时就创建 Singleton Bean，即使你还没有调用 `getBean()`。

因此，Constructor 默认只执行一次。

**② Prototype（Lazy Creation）**

**Lazy Creation** 指的是当 Object 被需要时，才创建它。

```
@Component
@Scope("prototype")
public class UserService {

    public UserService() {
        System.out.println("UserService created");
    }
}
```

执行相同的测试代码：

<img src="../../assets/redrawn/prototype-instantiation-timing.png" alt="Prototype 什么时候创建？" style="zoom:50%;" />

每次调用 `getBean()`，Spring 都会创建一个新的 Object，因此调用两次，Constructor 就执行两次。

**补充说明：**教材这里描述的是默认情况下的行为。实际上，Singleton Bean 可以通过 `@Lazy` 延迟创建，而 Prototype Bean 如果在 Container 启动期间被其他 Bean 依赖，也可能在启动期间被创建。

#### 3.1.4 为什么 Spring 默认使用 Singleton？

假设我们有三个 Controller，它们都需要 `UserService`。

![三个 Controllers 可以共享一个 Service](../../assets/redrawn/singleton-shared-by-three-controllers.png)

通常，`UserService` 只是提供一些 Business Logic，例如 `login()`、`saveUser()`、`deleteUser()`。

没有必要为每个 Controller 创建一个新的 `UserService` Object。共享同一个 Object 可以减少不必要的 Object Creation 和 Memory Consumption。

因此，实际开发中的 `Controller`、`Service`、`Repository` 通常都使用默认的 Singleton Scope。

**Stateless vs Stateful**

这是教材之外值得了解的实际开发知识。

- **Stateless**：Object 不保存不同用户或不同 Request 的独立状态。
- **Stateful**：Object 内部保存会随着使用而改变的状态。

例如，以下 Singleton Service 的设计存在问题：

```
@Service
public class UserService {

    private String currentUsername;

    public void login(String username) {
        this.currentUsername = username;
    }
}
```

因为所有用户共享同一个 `UserService` Object，用户 A 保存的 `currentUsername` 可能被用户 B 覆盖。

通常应该使用 Method Parameter 和 Local Variable 来处理每个 Request 的独立数据。

**Singleton Bean 本身不保证 Thread Safety。**

#### 3.1.5 本节总结

**Singleton vs Prototype**

| 特性              | Singleton                           | Prototype                |
| ----------------- | ----------------------------------- | ------------------------ |
| 配置              | `@Scope("singleton")`               | `@Scope("prototype")`    |
| 是否默认          | Yes                                 | No                       |
| Object 数量       | 每个 Bean 在同一个 Container 中一个 | 每次获取时创建一个       |
| 默认创建时机      | Container 初始化时                  | 被需要时                 |
| 多次 `getBean()`  | 返回相同 Object                     | 返回不同 Object          |
| 是否共享 Instance | Yes                                 | No                       |
| 常见用途          | Controller、Service、Repository     | 需要独立 Instance 的场景 |

**复习要点**

<img src="../../assets/redrawn/singleton-and-prototype-review.png" alt="Bean Scope 决定共享方式" style="zoom:55%;" />

作者这一节最想传达的是：**Spring 不只是负责创建 Object，还允许我们通过 Bean Scope 控制 Object 的创建与共享策略。**

### 3.2 Spring 组件生命周期（Bean Lifecycle）

**这一节主要讲什么？**

之前我们学习了 IoC 和 DI，知道 Spring IoC Container 可以帮助我们创建 Java Object，并自动提供这些 Object 所需要的 Dependencies。

但是，Spring 到底是如何管理这些 Object 的？

这一节主要解释：

- Spring 如何发现、创建和初始化一个 Bean。
- 一个 Bean 在什么时候可以被使用，以及什么时候被销毁。
- Developer 如何在 Bean 的不同阶段加入自己的代码。
- Spring 如何利用这些机制实现 AOP、Transaction Management 等功能。

**作者希望你从「知道如何使用 Spring」进一步理解「Spring 内部是如何管理 Bean 的」。**

#### 3.2.1 Bean Lifecycle 基础概念

| Terminology          | 简单解释                                            |
| -------------------- | --------------------------------------------------- |
| Bean                 | 由 Spring IoC Container 管理的 Java Object          |
| Lifecycle            | 一个 Object 从创建、使用到结束的整个过程            |
| BeanDefinition       | 记录如何创建和配置 Bean 的信息                      |
| Instantiation        | 根据 Class 创建实际的 Object                        |
| Dependency Injection | 为 Object 提供它所依赖的其他 Object                 |
| Initialization       | Object 创建后，执行额外的准备工作，使其能够正常使用 |
| Destruction          | Bean 结束使用时，执行必要的清理工作                 |

特别注意：**Instantiation 和 Initialization 是两个不同的概念。**

例如，你购买了一台电脑：

- Instantiation：电脑已经制造出来了。
- Initialization：安装 OS、安装 Software、完成各种设置。
- Ready to Use：电脑可以正常使用了。
- Destruction：停止使用，并进行必要的清理。

Spring Bean 也经历类似的过程。

#### 3.2.2 Bean Lifecycle 的完整过程

<img src="../../assets/redrawn/spring-bean-lifecycle-overview.png" alt="Bean Lifecycle 的六个阶段" style="zoom:50%;" />

![1708393029821](../../assets/1708393029821-b20afaa5198f.png)

这是作者介绍的六个核心阶段。

**① Load `BeanDefinition`**

假设你编写了以下代码：

```
@Service
public class UserService {

    @Autowired
    private UserDao userDao;

    @Value("${app.name}")
    private String appName;
}
```

Spring 发现这个 Class 后，会注册一个 `BeanDefinition`。

**BeanDefinition 可以理解成一份创建 Bean 的说明书。** 它可以记录以下信息：

| 信息                | Example                           |
| ------------------- | --------------------------------- |
| Bean Class          | `UserService`                     |
| Bean Name           | `userService`（注册时关联的名称） |
| Scope               | `singleton`                       |
| Lazy Initialization | `false`                           |
| Custom Init Method  | 如果有配置，则记录                |

注意：`BeanDefinition` 不是实际的 `UserService` Object，而是描述如何创建和管理它的信息。

![BeanDefinition 什么时候变成 Object？](../../assets/redrawn/bean-definition-to-instance.png)

**② Instantiation**

Spring 根据 `BeanDefinition` 创建实际的 Object。

你可以简单理解为 Spring 帮你执行：

```
UserService userService = new UserService();
```

Spring 通常会利用 Reflection 完成这项工作。

**Reflection** 是 Java 提供的一种机制，允许程序在 Runtime 获取 Class 的信息、创建 Object、调用 Method 等。

此时 Object 已经存在，但是对于前面的 Field Injection 例子：

```
userDao = null;
appName = null;
```

Spring 还没有为这些 Field 注入值。

**③ Property Population**

Spring 开始为 Object 提供所需要的 Dependencies 和配置值。

例如：

```
@Autowired
private UserDao userDao;

@Value("${app.name}")
private String appName;
```

假设 `application.properties` 中有：

```
app.name=MyApplication
```

Spring 会完成类似以下的操作（示意代码）：

```
userService.userDao = userDaoBean;
userService.appName = "MyApplication";
```

现在，`UserService` 已经获得它所需要的 Dependencies 和配置值。

这里需要注意：上述两个阶段分开的例子针对 Field Injection 或 Setter Injection。如果使用 Constructor Injection，Constructor 所需要的 Dependencies 会在 Instantiation 时提供。

**④ Initialization**

Object 已经创建，Dependencies 也已经注入，但有时候我们还需要执行一些额外的准备工作。

例如，某个 Service 需要在正式使用之前加载配置、准备 Cache 或检查资源是否可用。

Spring 提供了 `@PostConstruct` Annotation，让你指定一个 Method，在 Dependency Injection 完成后自动执行。

```
@Service
public class UserService {

    @Autowired
    private UserDao userDao;

    @PostConstruct
    public void init() {
        System.out.println("Preparing UserService...");
    }
}
```

你不需要手动调用 `init()`，Spring 会自动调用。

**为什么不直接在 Constructor 中执行这些工作？**

因为使用 Field Injection 时，Constructor 执行期间 Dependencies 可能还没有被注入。

```
@Service
public class UserService {

    @Autowired
    private UserDao userDao;

    public UserService() {
        System.out.println(userDao); // null
    }

    @PostConstruct
    public void init() {
        System.out.println(userDao); // 已经注入
    }
}
```

作者介绍了三种指定 Initialization Method 的方式：

| 方式                         | Spring 自动调用        |
| ---------------------------- | ---------------------- |
| `@PostConstruct`             | 被标记的 Method        |
| `InitializingBean` Interface | `afterPropertiesSet()` |
| `@Bean(initMethod = "init")` | 指定名称的 Method      |

如果三种方式都配置了不同的 Method，正常执行顺序为：

<img src="../../assets/redrawn/initialization-callback-order.png" alt="Initialization Callbacks 的顺序" style="zoom:50%;" />

实际开发中，通常使用 `@PostConstruct` 即可。

**⑤ Ready to Use**

Bean 完成 Initialization 后，就可以正常提供功能了。

例如，其他 Bean 可以通过 `@Autowired` 获取它：

```
@RestController
public class UserController {

    @Autowired
    private UserService userService;
}
```

也可以通过 Container 获取它：

```
UserService service = context.getBean(UserService.class);
```

对于默认的非 Lazy Singleton Bean，Spring 通常已经在 Container 启动时完成创建和 Initialization，而不是等到调用 `getBean()` 时才创建。

**⑥ Destruction**

当 Spring IoC Container 正常关闭时，Spring 会执行 Singleton Bean 的 Destruction Method。

例如，某个 Bean 持有 Database Connection、File 或其他需要释放的 Resource。

你可以使用 `@PreDestroy` 指定清理工作：

```
@Component
public class MyBean {

    @PreDestroy
    public void cleanup() {
        System.out.println("Releasing resources...");
    }
}
```

作者同样介绍了三种方式：

| 方式                               | Spring 自动调用   |
| ---------------------------------- | ----------------- |
| `@PreDestroy`                      | 被标记的 Method   |
| `DisposableBean` Interface         | `destroy()`       |
| `@Bean(destroyMethod = "cleanup")` | 指定名称的 Method |

正常执行顺序：

<img src="../../assets/redrawn/destruction-callback-order.png" alt="Destruction Callbacks 的顺序" style="zoom:50%;" />

需要注意：

- `singleton`：Spring 负责完整的 Lifecycle Management。
- `prototype`：Spring 负责创建、注入和 Initialization，但不负责自动调用其 Destruction Method。

这里的 Destruction 也不意味着 Spring 直接删除 Java Object，而是执行清理工作。Object 的内存回收仍然由 JVM 的 Garbage Collector 负责。

#### 3.2.3 自定义 Initialization 和 Destruction 方法

作者通过 `MyBean` 演示如何使用这两个 Annotation。下面在原例子的基础上加入 Constructor，方便观察执行顺序。

**MyBean.java**

```
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Component;

@Component
public class MyBean {

    public MyBean() {
        System.out.println("1. Constructor");
    }

    @PostConstruct
    public void start() {
        System.out.println("2. Initialization");
    }

    @PreDestroy
    public void end() {
        System.out.println("4. Destruction");
    }
}
```

**LifecycleConfig.java**

```
@Configuration
@ComponentScan("com.atguigu.lifecycle")
public class LifecycleConfig {
}
```

**TestLifecycle.java**

```
public class TestLifecycle {

    public static void main(String[] args) {

        AnnotationConfigApplicationContext context =
            new AnnotationConfigApplicationContext(
                LifecycleConfig.class
            );

        MyBean bean = context.getBean(MyBean.class);

        System.out.println("3. Using Bean");

        context.close();
    }
}
```

预期 Output：

1. Constructor
2. Initialization
3. Using Bean
4. Destruction

核心是：`start()` 和 `end()` 都是你自己编写的 Method，但是由 Spring 在特定时间自动调用。

这种由 Framework 在特定事件或阶段自动调用的 Method，称为 **Callback Method**。

#### 3.2.4 Lifecycle Extension Interfaces

这是这一节最重要的进阶知识。

**什么是 Extension Interface？**

Spring 已经规定了 Bean 的创建流程，但是它也允许 Developer 在这个流程中的特定阶段插入自己的逻辑。

这些允许 Developer 加入自定义逻辑的位置，称为 **Extension Points**。

这一节主要介绍两个 Interface：

- `BeanFactoryPostProcessor`
- `BeanPostProcessor`

它们的名称很相似，但是处理的东西完全不同。

**`BeanFactoryPostProcessor`**

**作用：在实际 Bean 被创建之前，修改 BeanDefinition。**

回想一下，`BeanDefinition` 是创建 Bean 的说明书。

`BeanFactoryPostProcessor` 允许你在 Spring 根据说明书创建 Object 之前，修改说明书的内容。

<img src="../../assets/redrawn/bean-factory-post-processor-timing.png" alt="BeanFactoryPostProcessor 在哪一步工作？" style="zoom:50%;" />

例如，假设我们有一个 Bean：

```
@Component
public class Goods {

    private Integer saasId;

    public void setSaasId(Integer saasId) {
        this.saasId = saasId;
    }
}
```

接着编写自己的 `BeanFactoryPostProcessor`：

```
@Component
public class MyBeanFactoryPostProcessor
        implements BeanFactoryPostProcessor {

    @Override
    public void postProcessBeanFactory(
            ConfigurableListableBeanFactory beanFactory) {

        BeanDefinition goodsDef =
            beanFactory.getBeanDefinition("goods");

        goodsDef.getPropertyValues()
                .addPropertyValue("saasId", 1);
    }
}
```

这里的代码不是直接修改 `Goods` Object，而是修改 `Goods` 的 `BeanDefinition`。

之后 Spring 创建并配置 `Goods` Bean 时，就会根据修改后的 `BeanDefinition` 设置 `saasId`。

这就是 `BeanFactoryPostProcessor` 的核心用途：**在 Object 创建之前，动态修改其创建和配置规则。**

**`BeanPostProcessor`**

**作用：在 Bean Initialization 前后，对实际的 Bean Object 进行处理。**

与前面的 `BeanFactoryPostProcessor` 不同，此时 Object 已经被创建了。

`BeanPostProcessor` 提供两个主要的 Callback Method：

```
@Component
public class MyBeanPostProcessor
        implements BeanPostProcessor {

    @Override
    public Object postProcessBeforeInitialization(
            Object bean, String beanName) {

        System.out.println("Before: " + beanName);

        return bean;
    }

    @Override
    public Object postProcessAfterInitialization(
            Object bean, String beanName) {

        System.out.println("After: " + beanName);

        return bean;
    }
}
```

理解 Method 中的两个 Parameter：

| Parameter         | 含义                            |
| ----------------- | ------------------------------- |
| `Object bean`     | Spring 正在处理的 Bean Object   |
| `String beanName` | 这个 Bean 在 Container 中的名称 |

为什么这两个 Method 都需要返回 `Object`？

因为 Spring 允许你返回原本的 Bean，也允许你返回经过处理或包装后的 Object。

```
return bean;
```

表示继续使用原本的 Bean。

而这个机制正是 Spring AOP 的重要实现基础。

<img src="../../assets/1708401424614-0febdc3af97b.png" alt="1708401424614" style="zoom:100%;" />

**`BeanPostProcessor` 和 AOP 的关系**

之前学习过，AOP 可以在不修改原本业务代码的情况下，加入 Logging、Transaction Management 等额外功能。

**Proxy Object** 是一个代替原本 Object 接收 Method Call，并可以在调用原本 Method 前后执行额外逻辑的 Object。

Spring 可以利用 `BeanPostProcessor`，在 Bean Initialization 后为需要 AOP 的 Bean 创建 Proxy Object。

<img src="../../assets/redrawn/bean-post-processor-aop-proxy.png" alt="BeanPostProcessor 如何接入 AOP？" style="zoom:50%;" />

所以，当你通过 `@Autowired` 获取某个使用了 AOP 的 `UserService` 时，实际获得的可能是 Proxy Object，而不是原本的 Object。

这就是作者为什么要你学习 Bean Lifecycle：它能够帮助你理解 Spring 其他核心功能的实现原理。

**两个 PostProcessor 的区别**

|          | `BeanFactoryPostProcessor` | `BeanPostProcessor`   |
| -------- | -------------------------- | --------------------- |
| 处理对象 | `BeanDefinition`           | Bean Object           |
| 执行时间 | Instantiation 之前         | Initialization 前后   |
| 主要目的 | 修改创建和配置规则         | 修改、包装或增强 Bean |
| 应用场景 | Dynamic Configuration      | AOP Proxy             |
| 简单理解 | 修改说明书                 | 处理实际产品          |

**其他 Extension Interfaces**

作者还介绍了两个 Interface：

| Interface                 | 作用                                        |
| ------------------------- | ------------------------------------------- |
| `BeanNameAware`           | 让 Bean 获取自己在 Container 中的名称       |
| `ApplicationContextAware` | 让 Bean 获取管理自己的 `ApplicationContext` |

为什么名称中有 **Aware**？因为 Aware 表示让 Bean 知道原本不知道的 Container 信息。

例如：

```
@Component
public class MyBean implements BeanNameAware {

    @Override
    public void setBeanName(String name) {
        System.out.println(name);
    }
}
```

Spring 会自动调用 `setBeanName()`，将 Bean Name 传进去。

#### 3.2.5 本节总结

**Bean Lifecycle 流程图（含 Extension Points）**

把这一节介绍的知识全部结合起来，可以得到以下简化流程：

<img src="../../assets/redrawn/bean-lifecycle-extension-points.png" alt="Bean Lifecycle 与 Extension Points" style="zoom:50%;" />

这个流程图是基于原文扩展的简化模型，不包含 Spring 内部所有特殊处理流程。你现在不需要背诵每一个步骤。

**复习要点**

复习时，重点记住以下内容即可。

| 核心知识                   | 必须记住的内容                               |
| -------------------------- | -------------------------------------------- |
| Bean Lifecycle             | Spring 管理 Bean 从创建到清理的整个过程      |
| BeanDefinition             | 描述如何创建和配置 Bean 的信息               |
| Instantiation              | 创建实际的 Object                            |
| Property Population        | 注入 Dependencies 和配置值                   |
| Initialization             | 执行额外的准备工作                           |
| `@PostConstruct`           | Dependency Injection 完成后自动执行          |
| `@PreDestroy`              | Bean 被 Container 销毁前自动执行             |
| `BeanFactoryPostProcessor` | 创建 Bean 前修改 BeanDefinition              |
| `BeanPostProcessor`        | Initialization 前后处理 Bean Object          |
| AOP                        | 通常利用 BeanPostProcessor 创建 Proxy Object |

**最重要的理解：Spring 不仅仅是帮你** `new` **Object，而是接管整个 Bean Lifecycle，并允许你在不同阶段加入自定义逻辑。**

这也是为什么 Spring 能够在你没有手动实现相关逻辑的情况下，提供 DI、AOP 和 Transaction Management 等功能。

### 3.3 Spring Component Circular Dependency

**这一节在讲什么？**

之前我们学习了 Spring IoC Container 如何创建、管理 Bean，以及如何通过 Dependency Injection（DI）自动为 Bean 提供它所需要的其他 Objects。

这一节，作者想进一步探讨一个问题：

**如果两个 Bean 互相依赖对方，Spring 应该先创建哪一个 Bean？**

作者主要想让你理解三个方面：

- 什么是 Circular Dependency，以及为什么它会造成问题。
- Spring 如何通过 Three-Level Cache Mechanism（三级缓存机制）解决这个问题。
- 在什么情况下，Spring 无法解决 Circular Dependency。

#### 3.3.1 Circular Dependency 的成因与 Injection 方式

**什么是 Dependency？**

当一个 Object 需要另外一个 Object 来完成自己的工作时，我们就说它依赖另外一个 Object。

例如：

```
@Service
public class UserService {

    @Autowired
    private UserDao userDao;
}
```

这里，`UserService` 需要 `UserDao`，因此 `UserDao` 就是 `UserService` 的 Dependency。

正常的 Dependency Relationship 如下：

![正常的 Dependency Relationship](../../assets/redrawn/linear-bean-dependencies.png)

Spring 可以先创建 DAO，再创建 Service，最后创建 Controller，没有任何问题。

**什么是 Circular Dependency？**

Circular Dependency 指的是多个 Objects 的 Dependency Relationship 形成了一个循环。

例如：

```
@Component
public class A {

    @Autowired
    private B b;
}
@Component
public class B {

    @Autowired
    private A a;
}
```

<img src="../../assets/redrawn/circular-dependency-a-and-b.png" alt="为什么 A 与 B 会形成循环？" style="zoom:50%;" />

现在问题来了：

Spring 想完成 A 的创建，但是 A 需要 B；于是 Spring 去创建 B，但是 B 又需要 A，而 A 还没有创建完成。

这就是 Circular Dependency 产生的根本原因。

Circular Dependency 也不一定只有两个 Bean，例如 `A → B → C → A` 同样属于 Circular Dependency。

**Injection 方式如何影响循环依赖？**

要理解这个问题，你必须先区分两个概念。

| Terminology          | 含义                                                         |
| -------------------- | ------------------------------------------------------------ |
| Instantiation        | 通过 Constructor 创建 Java Object                            |
| Dependency Injection | 将 Object 所需要的其他 Objects 提供给它                      |
| Initialization       | 完成 Dependency Injection 后，执行相关初始化逻辑，例如 `@PostConstruct` |

**一个 Object 已经存在，不代表它已经完成 Initialization。**

这是理解整个章节最重要的基础。

**① Constructor Injection**

Constructor Injection 指的是通过 Constructor 接收 Dependency。

```
@Component
public class A {

    private B b;

    public A(B b) {
        this.b = b;
    }
}
@Component
public class B {

    private A a;

    public B(A a) {
        this.a = a;
    }
}
```

Spring 必须先获得 B Object，才能调用 A 的 Constructor。但是 Spring 又必须先获得 A Object，才能调用 B 的 Constructor。

<img src="../../assets/redrawn/constructor-injection-cycle.png" alt="双方都用 Constructor Injection 时" style="zoom:50%;" />

因此，对于这种双方都直接使用 Constructor Injection 的情况，Spring 无法通过正常的 Bean 创建流程解决 Circular Dependency。

**② Field Injection 与 Setter Injection**

Field Injection 指的是 Spring 在 Object 创建之后，直接为它的 Field 提供 Dependency。

```
@Component
public class A {

    @Autowired
    private B b;
}
@Component
public class B {

    @Autowired
    private A a;
}
```

这一次，Spring 可以把创建 Object 和 Dependency Injection 分成两个步骤。

为了方便理解，假设 Spring 手动执行以下 Java Code：

```
A a = new A();
B b = new B();

a.b = b;
b.a = a;
```

这里是简化的 Pseudocode，用来表达原理，并不是 Spring 的实际 Source Code，也省略了 `private` Field 的访问限制。

你会发现，Spring 可以先创建两个 Object，再让它们互相持有对方的 Reference。

此时就有机会解决 Circular Dependency。

Setter Injection 也是同样的道理，因为它也是在 Object 创建之后才提供 Dependency。

**关键区别：**

| Injection Type        | Object 创建时是否必须获得 Dependency？ |
| --------------------- | -------------------------------------- |
| Constructor Injection | 是                                     |
| Field Injection       | 否                                     |
| Setter Injection      | 否                                     |

#### 3.3.2 Spring Three-Level Cache Mechanism

**基础 Terminology**

在理解这个 Mechanism 之前，需要知道以下概念。

| Terminology     | 含义                                                         |
| --------------- | ------------------------------------------------------------ |
| `BeanFactory`   | Spring IoC Container 的基础 Interface，提供 Bean 获取和管理等能力 |
| Singleton Bean  | 同一个 Spring Container 中，同一个 Bean Definition 通常只对应一个 Object |
| Cache           | 暂时保存数据或 Object Reference，方便之后直接获取            |
| Early Reference | 指向一个已经创建、但还没有完成整个 Initialization 过程的 Bean 的 Reference |
| ObjectFactory   | 可以在需要时提供 Object Reference 的 Factory                 |

Spring 通过提前提供 Early Reference，让其他 Bean 不需要等待当前 Bean 完全创建完成，就能获得它的 Reference。

**什么是 Three-Level Cache？**

Spring 内部使用三个不同的 Map 来管理处于不同创建阶段的 Singleton Bean。

<img src="../../assets/redrawn/spring-three-singleton-caches.png" alt="Spring 的三级 Singleton Cache" style="zoom:50%;" />

注意，L3 保存的不是 Bean 本身，而是一个可以提供 Early Reference 的 Factory。

**Three-Level Cache 如何处理 A ↔ B？**

假设 A 依赖 B，B 依赖 A，并且两者都使用 Field Injection。

下面是作者所描述的完整过程，可以点击不同 Step 查看三个 Cache 的变化。

<img src="../../assets/redrawn/circular-dependency-early-a.png" alt="A 与 B 第一步：提前暴露 A" style="zoom:50%;" />

<img src="../../assets/redrawn/circular-dependency-finish-b-and-a.png" alt="A 与 B 第二步：完成两个 Bean" style="zoom:50%;" />

<img src="../../assets/cd55f3d3521e71d826f8a6b0-efcd5e2d75f0.png" alt="CleanShot 2026-12-03 at 8.31.49 PM@2x" style="zoom:50%;" />

<img src="../../assets/23c6a160ba2b7f89ef553e18-b66ae356d5e0.png" alt="CleanShot 2026-12-03 at 8.37.51 PM@2x" style="zoom:50%;" />

<img src="../../assets/42af9affd359b0073ad687a1-d874cc938e0e.png" alt="CleanShot 2026-12-03 at 8.38.05 PM@2x" style="zoom:50%;" />

最终，A 和 B 都成功完成 Initialization，并且互相持有对方的 Reference。

整个机制最重要的思想就是：**Spring 不需要等待一个 Bean 完全初始化，才将它的 Reference 提供给另一个 Bean。**

**为什么需要 L3？**

这是一个很自然的问题，也是原文没有进一步解释的地方。

如果只是普通的 Circular Dependency，不涉及 AOP，理论上两级 Cache 就能够满足基本需求。

但是，你之前学习过 AOP。Spring 可能需要为 Bean 创建 Proxy Object，也就是一个负责执行额外逻辑（例如 Transaction Management）的 Object。

L3 中的 ObjectFactory 让 Spring 可以在需要提供 Early Reference 时，决定返回原始 Object，还是经过 AOP 处理的 Proxy Object。

而 L2 则保存已经获得的 Early Reference，避免重复生成。

> **当 Circular Dependency 发生时，Spring 可以提前创建 Proxy Object，而不需要等到 Initialization 完成。**

#### 3.3.3 Spring 处理循环依赖的限制与实践

**Spring 能解决所有 Circular Dependency 吗？** 不能。

| 情况                                 | Three-Level Cache 能否解决？ |
| ------------------------------------ | ---------------------------- |
| Singleton + Field Injection          | 可以                         |
| Singleton + Setter Injection         | 可以                         |
| 双方都直接使用 Constructor Injection | 不可以                       |
| Prototype Bean 之间互相依赖          | 不可以                       |

Prototype Bean 指的是每次向 Spring Container 请求该 Bean 时，通常都会创建一个新的 Object，与 Singleton Bean 不同。

**Spring Boot 的默认设置**

此外，从 Spring Boot 2.6 开始，Spring Boot 默认禁止 Circular Dependency。如果你想允许 Spring 尝试解决它，需要在 `application.properties` 中配置：

```
spring.main.allow-circular-references=true
```

**通过 Refactoring 消除循环依赖**

应该尽量避免 Circular Dependency，而不是依赖 Spring 的 Cache 来解决。

例如，原本的设计：

<img src="../../assets/f4267c72c6852f7edbf0db2e-bbfecab46f13.png" alt="CleanShot 2026-12-03 at 8.38.45 PM@2x" style="zoom:50%;" />

例如，可以创建一个独立的 `CheckoutService` 来协调 `OrderService` 和 `PaymentService`，让两者不再互相依赖。

这种调整代码结构、改善代码设计的过程称为 Refactoring。

#### 3.3.4 本节总结

复习的时候，你只需要掌握以下内容：

| Question                                            | Answer                                                       |
| --------------------------------------------------- | ------------------------------------------------------------ |
| 什么是 Circular Dependency？                        | 多个 Bean 的 Dependency Relationship 形成循环。              |
| Spring 如何解决？                                   | 提前提供尚未完成 Initialization 的 Bean 的 Early Reference。 |
| L1 Cache 保存什么？                                 | 完成 Initialization 的 Bean。                                |
| L2 Cache 保存什么？                                 | 已经获得的 Early Reference。                                 |
| L3 Cache 保存什么？                                 | 能够提供 Early Reference 的 ObjectFactory。                  |
| 为什么双方直接使用 Constructor Injection 无法解决？ | 因为两个 Object 都无法先完成 Instantiation。                 |
| 实际开发应该如何处理？                              | 尽量通过 Refactoring 消除 Circular Dependency。              |

**作者最想传达的思想：**

Spring 创建 Bean 并不是一个不可分割的操作，而是包含 Instantiation、Dependency Injection 和 Initialization 等不同阶段的过程。

正是因为这些阶段可以分开执行，Spring 才能够通过 Three-Level Cache 提前提供 Early Reference，解决部分 Circular Dependency 问题。

现阶段，你只需要理解这个 Mechanism 的设计思想和执行流程，不需要背诵 Spring 的底层 Source Code。



### 3.4 AOP 原理和应用场景

**这一节主要讲什么？**

之前的章节已经介绍了如何使用 AOP，而这一节主要是进一步解释 **Spring AOP 在底层是如何实现的，以及它与 Bean Lifecycle 有什么关系。**

作者希望你理解三个问题：

- AOP 为什么能够在不修改原有 Method 的情况下增加额外功能？
- Spring 在什么时候创建 Proxy Object？
- AOP 在实际开发中有哪些应用场景？

这一节最重要的知识点是 **AOP、Dynamic Proxy、Bean Lifecycle 三者之间的关系。**

#### 3.4.1 AOP 核心概念

**什么是 AOP？**

AOP（Aspect-Oriented Programming）是一种编程思想，目的是将多个业务 Method 共同需要的功能抽取出来，统一管理，而不需要在每个 Method 中重复编写。

例如，我们有三个 Service：

![CleanShot 2026-12-03 at 9.24.47 PM@2x](../../assets/9bbcc444ff4efcf613bd86e4-e2d5e660f42c.png)

使用 AOP 后，每个 Service 只需要专注于自己的 Business Logic，而 Logging 则由 Spring AOP 统一处理。

**AOP 核心 Terminology**

假设我们想让 `UserService` 中的所有 Method 在执行前打印 Log。

| Terminology    | 简单解释                                                     | 例子                           |
| -------------- | ------------------------------------------------------------ | ------------------------------ |
| **Join Point** | 可以被增加额外功能的 Method 执行点                           | `saveUser()`、`deleteUser()`   |
| **Pointcut**   | 指定哪些 Method 需要被增强的匹配规则                         | 匹配 UserService 的所有 Method |
| **Advice**     | 要增加的具体功能，以及什么时候执行                           | 在 Method 执行前打印 Log       |
| **Aspect**     | 将 Pointcut 和 Advice 组织在一起的 Module，通常表现为一个 Class | `LogAspect`                    |

例如：

```
@Aspect
@Component
public class LogAspect {

    @Before("execution(* com.example.service.UserService.*(..))")
    public void printLog() {
        System.out.println("Method started");
    }
}
```

这段代码中：

- `@Aspect`：声明这是一个 Aspect Class。
- `@Component`：让 Spring 发现并注册这个 Class。
- `execution(...)`：Pointcut，指定哪些 Method 需要增强。
- `printLog()`：Advice Method，定义额外执行的功能。
- `@Before`：指定 Advice 在目标 Method 执行前运行。

记住：**Pointcut 决定在哪里执行，Advice 决定执行什么以及何时执行，Aspect 将它们组织在一起。**

#### 3.4.2 Spring AOP 实现原理

这是整个章节最重要的部分。

**什么是 Proxy Object？**

Proxy Object 是一个代替原始 Object 接收 Method Call 的 Object。

假设你有一个普通的 Class：

```
@Service
public class UserService {

    public void saveUser() {
        System.out.println("Saving user");
    }
}
```

正常情况下，Controller 直接调用 `UserService`。

![CleanShot 2026-12-03 at 9.25.35 PM@2x](../../assets/2dd01d30f69fcf2da047d98c-3601a4b2e58a.png)

使用 AOP 后，Spring 会创建一个 Proxy Object。当 Controller 调用 `saveUser()` 时，实际上是先调用 Proxy Object 的 Method，再由它调用原始 Object 的 Method。

Proxy Object 的行为可以简单理解为：

```
public void saveUser() {

    // Additional Logic
    System.out.println("Method started");

    // Original Business Logic
    target.saveUser();

    // Additional Logic
    System.out.println("Method finished");
}
```

这里的 `target` 指的是原始的 `UserService` Object。

注意：以上是为了理解原理而编写的简化示意代码，并不是 Spring 实际生成的 Proxy Class。

**什么是 Dynamic Proxy？**

Dynamic Proxy 是指程序在 Runtime 根据需要生成 Proxy Class 和 Proxy Object 的技术，而不需要 Developer 手动编写每一个 Proxy Class。

Spring AOP 主要使用两种 Dynamic Proxy 技术：

|                    | JDK Dynamic Proxy        | CGLIB Proxy    |
| ------------------ | ------------------------ | -------------- |
| 实现方式           | 实现 Interface           | 继承原始 Class |
| 是否需要 Interface | 需要                     | 不需要         |
| 原理               | Interface Implementation | Inheritance    |

![CleanShot 2026-12-03 at 9.25.57 PM@2x](../../assets/1c782df3e11a50c8e963a194-11c8d8f11aaf.png)

教材这里描述的是 Spring Framework 的一般代理选择机制。需要注意，你目前使用的 **Spring Boot 2.0+ 默认优先使用 CGLIB**，即使目标 Class 实现了 Interface。这一点教材前面的 1.1.4 也有说明。

**什么是 `BeanPostProcessor`？**

你之前学习过 Bean Lifecycle，也就是一个 Bean 从创建、初始化、使用到销毁所经历的整个过程。

`BeanPostProcessor` 是 Spring 提供的一个 Interface，允许 Spring 或 Developer 在 Bean 的初始化前后对 Bean 进行额外处理。

它有两个主要 Method：

| Method                              | 执行时机      |
| ----------------------------------- | ------------- |
| `postProcessBeforeInitialization()` | Bean 初始化前 |
| `postProcessAfterInitialization()`  | Bean 初始化后 |

**Spring AOP 正是利用这种机制，在通常情况下于 Bean 初始化完成后，为需要增强的 Bean 创建 Proxy Object。**

**Spring AOP 与 Bean Lifecycle 的关系**

假设 Spring 发现了 `UserService` 和 `LogAspect`，并且 `LogAspect` 的 Pointcut 匹配了 `UserService`。

整个过程可以简化为：

![CleanShot 2026-12-03 at 9.26.35 PM@2x](../../assets/9e599dd73f56ca81d7ba4031-89f317516c34.png)

因此，当你在 Controller 中编写：

```
@Autowired
private UserService userService;
```

如果 `UserService` 需要 AOP 增强，那么 Spring 注入的通常不是原始的 `UserService` Object，而是它的 **Proxy Object**。

当你执行：

```
userService.saveUser();
```

Proxy Object 就可以自动执行 Advice 和原始 Method。

这就是为什么你不需要修改 `saveUser()` 的代码，却能够为它增加 Logging、Transaction Management 等功能。

> 注意： 
>
> **Spring AOP 所谓的「替换原始 Bean」，并不是销毁原始 Object，而是将 IoC Container 对外暴露的 Bean Reference 从 Target Object 改为 Proxy Object。**
>
> 原始 Target Object 仍然存在，负责执行 Business Logic；Proxy Object 负责拦截 Method Call、执行 Advice，以及调用 Target Object。
>
> 假设有以下 Class：
>
> ```
> @Service
> public class UserService {
> 
>     public void saveUser() {
>         System.out.println("Saving user");
>     }
> }
> ```
>
> 当 Spring 检查到 `UserService` 需要 AOP 增强时，过程如下：
>
> ![CleanShot 2026-12-03 at 9.36.47 PM@2x](../../assets/09d0dabb7b1c5259a80731fd-696639083ba9.png)

#### 3.4.3 AOP 典型应用场景

**Logging**

假设你想记录所有 Service Method 的执行时间、Arguments 和 Return Value。

**ProceedingJoinPoint** 是一个 Interface，它允许 `@Around` Advice 获取当前 Method 的信息，并通过 `proceed()` 继续执行被拦截的 Method。

```
@Aspect
@Component
public class LogAspect {

    @Around("execution(* com.example.service.*.*(..))")
    public Object logAround(ProceedingJoinPoint joinPoint)
            throws Throwable {

        long start = System.currentTimeMillis();

        Object[] args = joinPoint.getArgs();
        System.out.println(Arrays.toString(args));

        Object result = joinPoint.proceed();

        long end = System.currentTimeMillis();

        System.out.println("Result: " + result);
        System.out.println("Time: " + (end - start) + "ms");

        return result;
    }
}
```

![CleanShot 2026-12-03 at 9.27.20 PM@2x](../../assets/728d2ab6e8d33a94b94cbdae-50b42ca59bbe.png)

这样就不需要在每一个 Service Method 中手动编写 Logging Code。

**Declarative Transaction Management**

**Transaction** 是将多个 Database Operations 作为一个整体执行，确保它们一起成功，或者在失败时撤销相关修改。

例如银行转账：

```
@Transactional
public void transfer() {
    deductBalance();
    addBalance();
}
```

`@Transactional` 背后使用了 Spring AOP。

![CleanShot 2026-12-03 at 9.27.45 PM@2x](../../assets/30703d0eb9522f42c3d92eb6-acdea0c7bada.png)

你只需要声明 `@Transactional`，Spring 就会负责 Transaction Management，不需要手动编写 `commit()` 和 `rollback()`。

**Authorization**

Authorization 是检查用户是否有权限执行某项操作。

例如，只有 Admin 才可以删除用户。

```
@NeedAuth
public void deleteUser() {
    // Delete user
}
```

这里的 `@NeedAuth` 是教材示例中的 Custom Annotation，并不是 Spring 内置的 Annotation。

我们可以使用 AOP，在带有该 Annotation 的 Method 执行前自动检查权限。

```
@Before("@annotation(NeedAuth)")
public void checkAuth() {
    if (!hasPermission()) {
        throw new NoAuthException("Access denied");
    }
}
```

这样就不需要在每一个受保护的 Method 中重复编写权限检查代码。

**Exception Handling**

Exception Handling 是处理程序执行过程中出现的 Exception。

可以使用 `@AfterThrowing`，在目标 Method 抛出 Exception 时自动执行一些公共操作。

例如：

```
@AfterThrowing(
    pointcut = "execution(* com.example.service.*.*(..))",
    throwing = "e"
)
public void handleException(Exception e) {
    System.out.println(e.getMessage());
}
```

适合用于统一记录 Exception Log、发送 Alert、记录错误信息等。

注意：`@AfterThrowing` 本身不会阻止 Exception 继续传播，也不会直接生成 HTTP Response。

#### 3.4.4 本节总结

**Spring IoC 与 AOP 的关系**

作者并不是单纯想介绍 AOP 的 Annotation，而是想让你理解 Spring 如何利用 IoC Container 的对象管理能力来实现 AOP。

![CleanShot 2026-12-03 at 9.28.23 PM@2x](../../assets/799a92d3f27a8c2ed9bc9c65-fa3b0579c212.png)

这也解释了为什么之前的章节一直强调：要使用 Spring AOP，就应该让相关 Object 由 Spring IoC Container 管理，而不是自己直接使用 `new` 创建并调用。

**复习要点**

| 知识点           | 需要记住的内容                                               |
| ---------------- | ------------------------------------------------------------ |
| AOP              | 在不修改原始 Business Logic 的情况下增加公共功能             |
| Aspect           | Pointcut 和 Advice 的组合                                    |
| Pointcut         | 决定哪些 Method 需要增强                                     |
| Advice           | 决定增加什么功能以及何时执行                                 |
| Join Point       | 可以被增强的 Method 执行点                                   |
| 底层技术         | JDK Dynamic Proxy、CGLIB Proxy                               |
| Proxy 创建时机   | 通常在 `postProcessAfterInitialization()` 阶段               |
| DI 注入的 Object | 对于需要 AOP 增强的 Bean，通常注入的是 Proxy Object          |
| 应用场景         | Logging、Transaction Management、Authorization、Exception Handling、Performance Monitoring |

**整节课最重要的一句话：**

Spring AOP 通过 `BeanPostProcessor` 在 Bean Lifecycle 中为符合条件的 Bean 创建 Proxy Object，使得其他 Object 在调用其 Method 时，可以自动执行额外功能，而不需要修改原始 Business Logic。

<img src="../../assets/image-20251222141203645-75ab04d05d51.png" alt="image-20251222141203645" style="zoom: 80%;" />

### 3.5 Spring Declarative Transaction 失效场景

#### 3.5.1 本节概述

这一节主要讲的是：**为什么有时候我们明明使用了** `@Transactional`**，Spring 却没有按照预期管理 Transaction？**

例如，在创建订单时，我们需要进行两个 Database Operations：

```
@Transactional
public void createOrder() {
    insertOrder();
    deductStock();
}
```

我们希望这两个 Operations 要么全部成功，要么全部失败。如果 `deductStock()` 执行失败，之前的 `insertOrder()` 也应该被撤销。

但是，在某些情况下，即使写了 `@Transactional`，Spring 也可能没有开启 Transaction，或者开启了 Transaction，却没有执行 Rollback。

作者主要想让你理解这些情况发生的原因，以及如何避免它们。

#### 3.5.2 核心概念与实现原理

| Terminology             | 含义                                                         |
| ----------------------- | ------------------------------------------------------------ |
| Transaction             | 将多个 Database Operations 当作一个整体执行                  |
| Commit                  | 确认并保存 Transaction 中的修改                              |
| Rollback                | 撤销 Transaction 中尚未 Commit 的修改                        |
| Declarative Transaction | 通过 `@Transactional` 等配置，让 Spring 自动管理 Transaction |
| Transaction Manager     | Spring 中负责协调 Transaction 开启、Commit 和 Rollback 的 Component |
| Proxy Object            | Spring 创建的一个中间 Object，可以在原本的 Method 执行前后加入额外逻辑 |
| Target Object           | 真正包含 Business Logic 的原始 Object                        |

**Spring 如何实现 `@Transactional`？**

`@Transactional` 本身只是一个 Annotation，它不会直接执行任何 Transaction Logic。

Spring 默认通过 **AOP（Aspect-Oriented Programming）** 实现这个功能。具体来说，Spring 创建一个 Proxy Object，在调用目标 Method 时自动加入 Transaction Management Logic。

<img src="../../assets/CleanShot%202026-12-04%20at%207.53.42%20PM@2x.png" alt="CleanShot 2026-12-04 at 7.53.42 PM@2x" style="zoom:50%;" />

你可以把 Spring 的 Transaction Proxy Logic 简单理解成以下伪代码：

```
public void createOrder() {
    beginTransaction();

    try {
        target.createOrder();
        commit();
    } catch (RuntimeException | Error e) {
        rollback();
        throw e;
    }
}
```

真正的 Spring 实现更加复杂，但基本思想就是这样。

**理解这个机制后，你就能理解为什么** `@Transactional` **会失效。**

因为 Transaction Logic 并不在你编写的 Business Method 里面，而是由 Spring Proxy 在外部提供的。

#### 3.5.3 典型的 Transaction 失效场景

**1. 在 `private` Method 上使用 `@Transactional`**

**错误示例：**

```
@Service
public class OrderService {

    @Transactional
    private void createOrder() {
        insertOrder();
        deductStock();
    }
}
```

为什么会失效？

Spring 的 Transaction Management 依赖 Proxy Object，而 `private` Method 无法被 Spring AOP Proxy 拦截。

例如，CGLIB Proxy 通过 Inheritance 和 Method Overriding 实现功能，但是 Java 不允许 Override `private` Method。

**解决方案：** 使用 `public`。

```
@Transactional
public void createOrder() {
    insertOrder();
    deductStock();
}
```

**教材修正：** 原文说所有非 `public` Method 都会失效，这并不完全准确。从 Spring Framework 6.0 开始，CGLIB Proxy 默认也支持 `protected` 和 package-private Method。但作为初学者，统一使用 `public` 是比较稳妥的做法。

**2. 同一个 Class 内部调用（Self-invocation）**

这是非常常见，也是最需要理解的场景。

**Self-invocation** 指的是一个 Object 内部的 Method 调用自己的另一个 Method。

```
@Service
public class OrderService {

    public void outerMethod() {
        this.innerMethod();
    }

    @Transactional
    public void innerMethod() {
        insertOrder();
        deductStock();
    }
}
```

假设 Controller 调用了：

```
orderService.outerMethod();
```

实际执行过程：

<img src="../../assets/CleanShot%202026-12-04%20at%207.54.30%20PM@2x.png" alt="CleanShot 2026-12-04 at 7.54.30 PM@2x" style="zoom:50%;" />

虽然 `innerMethod()` 有 `@Transactional`，但是它是被 Target Object 直接调用的，而不是通过 Proxy Object 调用。

因此，Spring 不会为 `innerMethod()` 自动开启 Transaction。

**解决方案：** 将 `innerMethod()` 提取到另一个 Service。

```
@Service
public class OrderService {

    @Autowired
    private OrderTransactionService transactionService;

    public void outerMethod() {
        transactionService.innerMethod();
    }
}
@Service
public class OrderTransactionService {

    @Transactional
    public void innerMethod() {
        insertOrder();
        deductStock();
    }
}
```

现在调用 `innerMethod()` 时，就会经过 Spring 提供的 Proxy Object。

原文还提到 Self-injection 和 `AopContext` 两种解决方案，但拆分 Service 通常更容易理解和维护。

**注意：** 如果 `outerMethod()` 本身已经开启了 Transaction，那么 `innerMethod()` 仍然可以在现有 Transaction 中执行，只是它自己的 `@Transactional` 配置不会因为 Self-invocation 而生效。

**3. Exception 被捕获但没有重新抛出**

**错误示例：**

```
@Transactional
public void createOrder() {
    try {
        insertOrder();

        int a = 1 / 0;

    } catch (Exception e) {
        System.out.println(e.getMessage());
    }
}
```

这里发生了 `ArithmeticException`，但你通过 `try-catch` 捕获了它，并且没有继续 `throw`。

![CleanShot 2026-12-04 at 7.55.00 PM@2x](../../assets/CleanShot%202026-12-04%20at%207.55.00%20PM@2x.png)

Spring Proxy 看到的是 Method 正常执行完毕，因此在没有其他 Rollback 标记的情况下，会执行 Commit。

**解决方案：** 捕获 Exception 后重新抛出。

```
@Transactional
public void createOrder() {
    try {
        insertOrder();
        int a = 1 / 0;

    } catch (Exception e) {
        throw new RuntimeException(e);
    }
}
```

如果你不需要额外处理 Exception，甚至不需要写 `try-catch`，直接让 Exception 向外抛出即可。

**4. 抛出 Checked Exception，但没有配置 `rollbackFor`**

首先，回顾 Java 中的 Exception 分类。

![CleanShot 2026-12-04 at 7.55.39 PM@2x](../../assets/CleanShot%202026-12-04%20at%207.55.39%20PM@2x.png)

| 类型                | 含义                                               | 例子                                          |
| ------------------- | -------------------------------------------------- | --------------------------------------------- |
| Checked Exception   | Compiler 要求使用 `try-catch` 处理或 `throws` 声明 | `IOException`、`SQLException`                 |
| Unchecked Exception | Compiler 不强制要求处理                            | `NullPointerException`、`ArithmeticException` |

问题在于，`@Transactional` 默认只会因为 `RuntimeException` 和 `Error` 执行 Rollback。

例如：

```
@Transactional
public void createOrder() throws Exception {

    insertOrder();

    throw new Exception("Order creation failed");
}
```

虽然 Method 抛出了 Exception，但它是 Checked Exception，因此默认不会触发 Rollback。

**解决方案：**

```
@Transactional(rollbackFor = Exception.class)
public void createOrder() throws Exception {

    insertOrder();

    throw new Exception("Order creation failed");
}
```

`rollbackFor` 用来告诉 Spring：哪些 Exception 类型应该触发 Rollback。

这里的 `Exception.class` 包括 Checked Exception 和 RuntimeException。

**5. Transaction Propagation 配置错误**

**Transaction Propagation** 指的是：当一个 Method 被调用时，它应该如何处理已经存在的 Transaction。

例如，Method A 已经开启了 Transaction，然后调用 Method B，那么 Method B 应该加入已有的 Transaction，还是创建自己的 Transaction？

这由 Propagation 决定。

| Propagation        | 已有 Transaction       | 没有 Transaction |
| ------------------ | ---------------------- | ---------------- |
| `REQUIRED`（默认） | 加入                   | 创建新的         |
| `SUPPORTS`         | 加入                   | 不创建           |
| `NOT_SUPPORTED`    | 暂停已有的 Transaction | 不创建           |
| `REQUIRES_NEW`     | 暂停已有的，创建新的   | 创建新的         |

错误示例：

```
@Transactional(
    propagation = Propagation.NOT_SUPPORTED
)
public void createOrder() {
    insertOrder();
    deductStock();
}
```

虽然使用了 `@Transactional`，但你实际上告诉 Spring 不要在 Transaction 中执行这个 Method。

**解决方案：** 如果没有特殊业务需求，使用默认的 `REQUIRED` 即可。

```
@Transactional
public void createOrder() {
    insertOrder();
    deductStock();
}
```

严格来说，这不是 Spring 的 Transaction 功能失效，而是 Spring 正确执行了你指定的规则，只是结果不符合你的业务预期。

**6. Object 没有被 Spring 管理**

你之前学过，**Spring Bean 就是由 Spring IoC Container 管理的 Object。**

例如：

```
@Service
public class OrderService {

    @Transactional
    public void createOrder() {
        insertOrder();
        deductStock();
    }
}
```

但是调用时，你自己创建了一个 Object：

```
OrderService service = new OrderService();

service.createOrder();
```

这样 Transaction 不会生效。

![CleanShot 2026-12-04 at 7.56.15 PM@2x](../../assets/CleanShot%202026-12-04%20at%207.56.15%20PM@2x.png)

**解决方案：** 从 Spring IoC Container 获取 Object，例如使用 Dependency Injection。

```
@RestController
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/order")
    public void createOrder() {
        orderService.createOrder();
    }
}
```

即使 Class 有 `@Service`，你自己通过 `new` 创建出来的 Object 也不会自动成为 Spring Bean。

这也是为什么 Spring IoC 不仅仅是为了减少手动创建 Object 的代码，它还是 Spring AOP 和 Declarative Transaction 的重要基础。

**7. Multithreading 场景**

**Thread** 是程序中的一个执行单位。一个 Java Program 可以同时拥有多个 Thread，各自执行不同的任务。

**ThreadLocal** 是 Java 提供的一种机制，让每个 Thread 拥有自己独立的数据。

在普通 JDBC / MyBatis Application 中，Spring 使用 ThreadLocal 相关机制，将 Transaction Resource（例如 Database Connection）与当前 Thread 关联起来。

例如：

```
@Transactional
public void createOrder() {

    insertOrder();

    new Thread(() -> {
        insertOrderItem();
    }).start();
}
```

![CleanShot 2026-12-04 at 7.56.43 PM@2x](../../assets/CleanShot%202026-12-04%20at%207.56.43%20PM@2x.png)

假设 Thread A 发生 Exception 并执行 Rollback，Thread B 已经完成并 Commit 的 Database Operations 不会因此被撤销。

**解决方案：** 如果两个 Operations 必须一起成功或失败，应该将它们放在同一个 Thread 和 Transaction 中。如果必须使用多个 Thread，则需要另外设计 Transaction Management，例如分别开启 Transaction，但这并不能保证两个 Transaction 一起 Rollback。

**8. Database Storage Engine 不支持 Transaction**

这是作者在解决方案表格中额外提到的场景。

**Storage Engine** 是 MySQL 内部负责实际存储和管理 Table 数据的 Component。

| MySQL Storage Engine | 支持 Transaction |
| -------------------- | ---------------- |
| InnoDB               | Yes              |
| MyISAM               | No               |

如果 Database Table 本身不支持 Transaction，那么即使 Spring 调用了 Rollback，相关数据修改也无法被撤销。

因此，应该使用支持 Transaction 的 Storage Engine，例如 InnoDB。

#### 3.5.4 本节总结

**What is the author trying to say?**

作者并不是单纯想让你背诵八种失效场景，而是希望你从底层原理理解 Transaction 为什么会失效。

可以将这些场景归纳为三类：

<img src="../../assets/CleanShot%202026-12-04%20at%207.57.12%20PM@2x.png" alt="CleanShot 2026-12-04 at 7.57.12 PM@2x" style="zoom:50%;" />

前两类是教材强调的核心原因，第三类是为了方便理解而额外归纳出来的。

**What should I remember?**

| 失效场景              | 解决方案                              |
| --------------------- | ------------------------------------- |
| `private` Method      | 使用 `public`                         |
| Self-invocation       | 拆分到另一个 Service                  |
| Exception 被吞掉      | 重新抛出 Exception                    |
| Checked Exception     | `rollbackFor = Exception.class`       |
| Propagation 错误      | 根据业务选择，通常使用 `REQUIRED`     |
| 手动 `new` Object     | 使用 Spring Bean                      |
| Multithreading        | 注意不同 Thread 的 Transaction 独立性 |
| Storage Engine 不支持 | 使用 InnoDB                           |

日常开发中，一个常见的写法是：

```
@Service
public class OrderService {

    @Transactional(rollbackFor = Exception.class)
    public void createOrder() {
        // Business Logic
    }
}
```

通过 Dependency Injection 获取这个 Service，并从外部调用该 Method。

**最重要的是记住这一句话：**

`@Transactional` 只是一个 Annotation，真正负责 Transaction Management 的是 Spring Proxy 和 Transaction Manager。写了 Annotation，并不代表 Transaction 一定会生效。



### 3.6 Spring 中涉及的设计模式

#### 3.6.1 本节概述

这一节主要介绍 **Spring Framework 在底层是如何利用不同的 Design Patterns 来实现其功能的**。

之前我们学习了 IoC、DI、Bean Lifecycle、AOP、Transaction Management 等功能。而这一节则进一步解释：Spring 在设计这些功能时，采用了哪些 Software Engineering 中经典的解决方案。

作者希望你从「知道如何使用 Spring」进一步发展到「理解 Spring 为什么这样设计」。

#### 3.6.2 什么是 Design Pattern？

**Design Pattern 是针对软件开发中反复出现的问题，总结出来的一种可复用的设计方案。**

它不是 Programming Language 的语法，也不是某个 Library，而是一种组织代码、设计 Class 以及安排 Object 之间关系的方法。

例如：

| 软件开发中遇到的问题               | 对应的 Design Pattern   |
| ---------------------------------- | ----------------------- |
| 如何避免重复创建 Object？          | Singleton Pattern       |
| 如何统一管理 Object 的创建？       | Factory Pattern         |
| 如何不修改原有代码就添加额外功能？ | Proxy Pattern           |
| 如何复用具有相同执行流程的代码？   | Template Method Pattern |

Spring 大量使用这些 Design Patterns，主要是为了实现两个设计目标：

- **High Cohesion**：每个 Class 专注于自己的职责。
- **Low Coupling**：减少不同 Class 之间不必要的依赖，让代码更容易修改、维护和扩展。

#### 3.6.3 八种核心 Design Patterns

以下按照教材的 3.6.1 顺序解释，每种 Pattern 都从它要解决的问题开始。

**1. Singleton Pattern**

**核心思想：只创建一个 Object，让多个地方共享使用。**

假设 `UserController` 和 `OrderController` 都需要使用 `UserService`。

如果每个 Controller 都自己执行 `new UserService()`，就会产生多个 Object。

而使用 Singleton Pattern：

<img src="../../assets/CleanShot%202026-12-04%20at%208.38.53%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.38.53 PM@2x" style="zoom:50%;" />

**Spring 中如何使用？**

Spring Bean 默认的 Scope（决定 Bean 如何创建和共享的规则）就是 `singleton`。

```
@Service
public class UserService {
}
```

当两个 Controller 注入这个 Bean 时，它们默认获得的是同一个 Object。

Spring 内部通过 `DefaultSingletonBeanRegistry` 管理 Singleton Bean，并通过缓存保存已经创建的 Object。

**需要记住：** Spring Singleton 是每个 IoC Container 中、每个 Bean Definition 对应一个共享实例，并不是整个 JVM 中一个 Class 只能存在一个 Object。

**2. Factory Pattern**

**核心思想：将 Object 的创建过程交给专门负责创建 Object 的组件，而不是由使用者自己创建。**

这个负责创建或提供 Object 的组件就叫 Factory。

例如，原本你需要自己创建 Object：

```
UserService service = new UserServiceImpl();
```

使用 Factory 的思想后：

```
UserService service = factory.getUserService();
```

你不再需要关心 Object 是如何创建的，只需要获取并使用它。

<img src="../../assets/CleanShot%202026-12-04%20at%208.39.24%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.39.24 PM@2x" style="zoom:50%;" />

**Spring 中如何使用？**

| Component            | 作用                                                         |
| -------------------- | ------------------------------------------------------------ |
| `BeanFactory`        | 提供统一获取 Bean 的 API                                     |
| `FactoryBean`        | 允许开发者自定义复杂 Bean 的创建过程                         |
| `ApplicationContext` | 在 `BeanFactory` 的基础上提供更多功能，例如 Event Publishing |

例如：

```
UserService service = context.getBean(UserService.class);
```

你只负责获取 Bean，Spring 负责创建和管理 Bean。

**3. Proxy Pattern**

**Proxy 是一个代替真实 Object 接收 Method Call 的中间 Object。**

假设 `UserService` 有一个 `saveUser()` Method，现在你希望执行这个 Method 时自动处理 Transaction，但又不想修改原来的 Business Logic。

这时就可以使用 Proxy Pattern。

<img src="../../assets/CleanShot%202026-12-04%20at%208.39.50%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.39.50 PM@2x" style="zoom:50%;" />

其中，Target Object 指真正负责执行 Business Logic 的 Object，而 Proxy Object 负责在调用它的前后执行额外逻辑。

**Spring 中如何使用？**

```
@Service
public class UserService {

    @Transactional
    public void saveUser() {
        // Business Logic
    }
}
```

Spring 可以创建 Proxy Object，自动处理 Transaction。

Spring AOP 主要使用两种 Dynamic Proxy 技术：

| 技术                | 实现方式                      |
| ------------------- | ----------------------------- |
| JDK Dynamic Proxy   | 通过实现 Interface 创建 Proxy |
| CGLIB Dynamic Proxy | 通过继承 Class 创建 Proxy     |

Dynamic Proxy 指的是程序运行期间自动生成 Proxy Class，而不是由开发者手动编写。

**需要记住：** Proxy Pattern 是 Spring AOP 和 `@Transactional` 的重要底层实现机制。

**4. Template Method Pattern**

**核心思想：将固定的执行流程预先定义好，只让开发者提供其中会变化的部分。**

例如，使用 JDBC 操作 Database 时，每次都需要经历类似的流程：

<img src="../../assets/CleanShot%202026-12-04%20at%208.40.20%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.40.20 PM@2x" style="zoom:50%;" />

既然大部分步骤都是固定的，为什么每次都要重新编写？

我们可以把固定流程封装起来，只提供每次不同的部分。

**Spring 中如何使用？**

Spring 提供了：

| Component       | 封装的操作         |
| --------------- | ------------------ |
| `JdbcTemplate`  | JDBC Database 操作 |
| `RestTemplate`  | HTTP Request 操作  |
| `RedisTemplate` | Redis 操作         |

例如：

```
jdbcTemplate.update(
    "DELETE FROM user WHERE id = ?", 1
);
```

你只需要提供 SQL 和 Parameter，`JdbcTemplate` 负责处理 Connection、Statement、Resource Release 等重复操作。

严格来说，传统 Template Method Pattern 通过 Inheritance 让 Subclass 实现可变步骤，而 `JdbcTemplate` 主要通过 Callback（由调用者提供、交给 Framework 在适当时机执行的逻辑）实现类似的设计思想。

**需要记住：** 固定流程由 Framework 负责，可变逻辑由开发者提供，从而减少重复代码。

**5. Observer Pattern**

**核心思想：当某个 Event 发生时，自动通知所有对这个 Event 感兴趣的 Object。**

这里先理解三个术语：

- **Event**：已经发生的某件事情，例如订单创建成功。
- **Publisher**：负责发布 Event 的组件。
- **Listener / Observer**：负责监听 Event，并在 Event 发生时执行相应逻辑的组件。

例如，电商系统创建订单后，需要发送 Email、发送 Notification 和增加会员积分。

<img src="../../assets/CleanShot%202026-12-04%20at%208.40.49%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.40.49 PM@2x" style="zoom:50%;" />

`OrderService` 不需要直接调用这三个 Service，只需要发布 Event。

以后增加新的 Listener，也不一定需要修改 `OrderService`。

**Spring 中如何使用？**

| Component                   | 作用                         |
| --------------------------- | ---------------------------- |
| `ApplicationEvent`          | 表示 Event                   |
| `ApplicationEventPublisher` | 发布 Event                   |
| `ApplicationListener`       | 监听 Event                   |
| `@EventListener`            | 标记负责监听 Event 的 Method |

教材还提到了 `ContextRefreshedEvent`，它表示 Spring ApplicationContext 完成初始化或刷新时发布的 Event。

**需要记住：** Observer Pattern 让一个 Event 可以触发多个独立的操作，而不需要 Publisher 直接依赖每个 Listener。

**6. Adapter Pattern**

**Adapter 是一个负责协调不同 Interface，使原本不兼容的组件可以共同工作的组件。**

就像不同国家的插座具有不同规格，你可以通过 Travel Adapter 使用原本不兼容的插头。

**Spring 中如何使用？**

Spring MVC 支持不同类型的 Handler。

Handler 指实际负责处理 HTTP Request 的组件，例如 Controller Method。

但是不同类型的 Handler 可能具有不同的调用方式，`DispatcherServlet` 不应该自己处理所有这些差异。

因此，Spring MVC 使用 `HandlerAdapter`。

<img src="../../assets/CleanShot%202026-12-04%20at%208.41.14%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.41.14 PM@2x" style="zoom:50%;" />

`DispatcherServlet` 只需要通过统一的 `HandlerAdapter` Interface 来执行不同类型的 Handler。

Spring AOP 也使用 `MethodBeforeAdviceAdapter` 等 Adapter 来兼容不同类型的增强逻辑。

**需要记住：** Adapter Pattern 解决的是不同 Interface 之间的兼容问题。

**7. Decorator Pattern**

**核心思想：通过包装一个已有的 Object，为它增加额外功能，而不需要修改原来的 Class。**

例如，假设原本有一个 Notification Object，只能发送 Email。

你可以通过一层层包装，让它支持更多功能。

<img src="../../assets/CleanShot%202026-12-04%20at%208.41.40%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.41.40 PM@2x" style="zoom:50%;" />

**Spring 中如何使用？**

教材列出了两个例子：

| Component                   | 作用                                                    |
| --------------------------- | ------------------------------------------------------- |
| `BeanWrapper`               | 包装 Bean，提供 Property Access、Type Conversion 等能力 |
| `HttpServletRequestWrapper` | 包装 HTTP Request，允许扩展或修改其行为                 |

其中 `HttpServletRequestWrapper` 实际上属于 Servlet API，而不是 Spring 独有的 Class。

**Decorator 和 Proxy 有什么区别？**

两者都可以包装 Object，但是主要目的不同。

| Pattern           | 主要目的                     |
| ----------------- | ---------------------------- |
| Proxy Pattern     | 间接访问或控制 Target Object |
| Decorator Pattern | 为 Object 增加可以组合的功能 |

**8. Strategy Pattern**

**Strategy 指完成某项任务的具体方法。**

Strategy Pattern 的核心思想是：为同一个任务提供多种实现方式，并根据需求选择使用哪一种。

例如，电商系统支持多种 Payment Method。

```
public interface PaymentStrategy {
    void pay(double amount);
}
```

然后提供不同的 Implementation Class。

<img src="../../assets/CleanShot%202026-12-04%20at%208.42.06%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.42.06 PM@2x" style="zoom:50%;" />

不同的 Payment Method 都提供 `pay()`，但是内部实现不同。

```
PaymentStrategy strategy = new TngPayment();

strategy.pay(100);
```

如果想改变 Payment Method，只需要更换对应的 Strategy Object。

**Spring 中如何使用？**

例如 Spring 的 `Resource` Interface，用于以统一方式访问不同来源的 Resource。

| Implementation Class | Resource 来源 |
| -------------------- | ------------- |
| `FileSystemResource` | File System   |
| `ClassPathResource`  | Classpath     |
| `UrlResource`        | URL           |

教材也将 `TransactionDefinition` 中的 Transaction Propagation、Isolation Level 等配置视为 Strategy 思想的应用。

**需要记住：** Strategy Pattern 将不同的实现方式独立封装，使它们能够灵活替换。

#### 3.6.4 本节总结

**八种 Design Patterns 总结**

| Design Pattern  | 核心思想                  | Spring 中的应用       |
| --------------- | ------------------------- | --------------------- |
| **Singleton**   | 共享同一个 Object         | Singleton Bean        |
| **Factory**     | 统一创建和获取 Object     | `BeanFactory`         |
| **Proxy**       | 间接访问并增强 Object     | AOP、`@Transactional` |
| Template Method | 复用固定执行流程          | `JdbcTemplate`        |
| Observer        | Event 发生后通知 Listener | `ApplicationListener` |
| Adapter         | 兼容不同 Interface        | `HandlerAdapter`      |
| Decorator       | 包装 Object 并增加功能    | `BeanWrapper`         |
| Strategy        | 灵活替换不同实现方式      | `Resource`            |

**现阶段最应该掌握的三种 Pattern**

<img src="../../assets/CleanShot%202026-12-04%20at%208.42.34%20PM@2x.png" alt="CleanShot 2026-12-04 at 8.42.34 PM@2x" style="zoom:50%;" />

这也是教材 3.6.2 特别强调的三种 Pattern。另外，同一个 Spring 功能可以同时使用多种 Design Patterns，并不是每个功能只对应一种 Pattern。

现阶段不需要背诵每种 Pattern 的完整 Implementation，也不需要深入 `DefaultSingletonBeanRegistry` 等 Source Code。教材中的部分 Pattern 分类属于广义的设计思想对应关系，不一定严格符合经典 Design Pattern 的定义。

**真正重要的是，能够理解每种 Design Pattern 解决了什么问题、为什么需要它，以及 Spring 在什么地方使用了它。**

### 3.7 Spring MVC 核心组件和调用流程

#### 3.7.1 本节概述

之前学习 Spring MVC 时，你已经知道如何使用 `@RestController`、`@GetMapping`、`@RequestBody`、`@ResponseBody` 等 Annotation 来开发 REST API。

例如：

```
@RestController
public class UserController {

    @GetMapping("/user")
    public String getUser() {
        return "John";
    }
}
```

当 Client 发送：

```
GET /user
```

Spring MVC 会自动执行 `getUser()`，并返回 `"John"`。

但是，你有没有想过：

- Spring MVC 怎么知道 `/user` 对应 `getUser()`？
- 谁负责调用 `getUser()`？
- 谁负责解析 HTTP Request 中的 Parameter？
- 谁负责将 Java Object 转换成 JSON？
- Interceptor 和 Exception Handler 是什么时候执行的？

**这一节就是要解释 Spring MVC 在背后如何完成整个 HTTP Request → HTTP Response 的过程。**

作者希望你从「会使用 Spring MVC」进一步到「理解 Spring MVC 的内部工作原理」。

#### 3.7.2 核心术语

在学习整个流程之前，先理解几个基本概念。

**1. Handler 是什么？**

Handler 泛指负责处理某个 Request 的程序。

例如：

```
@GetMapping("/user")
public String getUser() {
    return "John";
}
```

这里的 `getUser()` 就是负责处理 `GET /user` 的 Handler Method。

为什么不直接称为 Controller Method？

因为 Spring MVC 不仅支持 Controller Method，也支持其他类型的 Request Handler。因此，Handler 是一个更加通用的名称。

**2. Mapping 是什么？**

Mapping 指的是建立两个事物之间的对应关系。

例如：

| HTTP Request   | Handler Method |
| -------------- | -------------- |
| `GET /user`    | `getUser()`    |
| `POST /user`   | `saveUser()`   |
| `DELETE /user` | `deleteUser()` |
| `POST /login`  | `login()`      |

建立这种对应关系的机制，就称为 Request Mapping。

**3. Adapter 是什么？**

Adapter 是一种让不同类型的对象能够通过统一方式被使用的 Design Pattern。

假设 Spring MVC 支持多种 Handler，而不同 Handler 有不同的调用方式。

Spring MVC 可以通过 Adapter 来屏蔽这些差异，而不需要让主要负责调度的程序了解每一种 Handler 的具体调用方式。

**4. Model 和 View 是什么？**

这两个概念来自 MVC Design Pattern。

- **Model**：提供给页面展示的数据。
- **View**：负责将数据展示出来的部分，例如 JSP、Thymeleaf Template。
- **Rendering**：将数据与 Template 结合，生成最终页面的过程。

<img src="../../assets/CleanShot%202026-12-04%20at%209.24.11%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.24.11 PM@2x" style="zoom:50%;" />

#### 3.7.3 Spring MVC 核心组件

Component 在这里指 Spring MVC 内部负责某项特定工作的组成部分。

Spring MVC 并不是由一个 Class 完成所有工作，而是由多个 Components 分工合作。

**1. DispatcherServlet**

**Dispatcher** 的意思是负责分配、调度工作的程序。

`DispatcherServlet` 是 Spring MVC 的核心入口，本身也是一个 Servlet，由 Tomcat 管理和运行。

<img src="../../assets/CleanShot%202026-12-04%20at%209.24.35%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.24.35 PM@2x" style="zoom:50%;" />

它的主要职责是接收进入 Spring MVC 的 Request，并协调其他 Components 完成 Request Processing。

这种设计称为 **Front Controller Pattern**，即让请求通过一个统一的入口进行处理。

**DispatcherServlet 是总指挥，而不是独自完成所有工作的程序。**

**2. HandlerMapping**

`HandlerMapping` 负责根据 HTTP Request 找到对应的 Handler。

假设你有以下代码：

```
@GetMapping("/user")
public String getUser() {
    return "John";
}

@PostMapping("/login")
public String login() {
    return "Login successful";
}
```

Application 启动时，Spring MVC 会识别这些 Mapping 信息。

可以简单理解为内部建立了这样一张表：

| HTTP Method | URL      | Handler     |
| ----------- | -------- | ----------- |
| GET         | `/user`  | `getUser()` |
| POST        | `/login` | `login()`   |

当 `DispatcherServlet` 收到 `GET /user` 时，它会询问 `HandlerMapping`：

> 哪一个 Handler 可以处理这个 Request？

`HandlerMapping` 找到对应的 Handler 后，会返回一个 `HandlerExecutionChain`。

**HandlerExecutionChain** 是一个包含目标 Handler 以及相关 Interceptors 的对象。

<img src="../../assets/CleanShot%202026-12-04%20at%209.25.02%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.25.02 PM@2x" style="zoom:50%;" />

**记住：HandlerMapping 负责找 Handler，而不负责执行 Handler。**

**3. HandlerAdapter**

`HandlerAdapter` 负责以适当的方式执行 Handler。

为什么 `DispatcherServlet` 不直接调用 Handler？

因为不同类型的 Handler 有不同的执行方式。而且，即使都是 Controller Method，它们的 Parameter 和 Return Type 也可能完全不同。

例如：

```
@GetMapping("/user")
public User getUser(@RequestParam Long id) {
    // ...
}
@PostMapping("/user")
public Result saveUser(@RequestBody User user) {
    // ...
}
@GetMapping("/session")
public String getSession(HttpSession session) {
    // ...
}
```

执行这些 Method 前，需要完成不同的准备工作：

| Parameter                | 需要完成的工作                    |
| ------------------------ | --------------------------------- |
| `@RequestParam Long id`  | 获取 Request Parameter 并转换类型 |
| `@RequestBody User user` | 将 JSON 转换成 Java Object        |
| `HttpSession session`    | 获取对应的 Session Object         |

`HandlerAdapter` 会协调相关的内部 Components 完成这些工作，然后调用目标 Method，并处理其 Return Value。

在日常使用 Annotation 的 Spring MVC 开发中，主要使用的 Implementation Class 是：

```
RequestMappingHandlerAdapter
```

**记住：HandlerMapping 负责找，HandlerAdapter 负责执行。**

**4. Handler（Controller）**

Handler 就是我们自己编写的、真正处理 Request 的程序。

例如：

```
@RestController
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/user/{id}")
    public User getUser(@PathVariable Long id) {
        return userService.getUserById(id);
    }
}
```

Handler 被调用后，就进入我们之前学习的 Layered Architecture。

<img src="../../assets/CleanShot%202026-12-04%20at%209.25.52%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.25.52 PM@2x" style="zoom:50%;" />

需要注意，Controller 应该主要负责 Request 和 Response 的处理，核心 Business Logic 通常放在 Service 中。

**5. ModelAndView**

`ModelAndView` 是 Spring MVC 提供的一个 Class，用于同时封装：

- Model：页面需要的数据。
- View Name：需要展示哪个页面。

例如：

```
@Controller
public class UserController {

    @GetMapping("/profile")
    public ModelAndView profile() {

        ModelAndView mv = new ModelAndView();

        mv.addObject("username", "John");
        mv.setViewName("profile");

        return mv;
    }
}
```

这个 Method 返回的 `ModelAndView` 可以理解为：

<img src="../../assets/CleanShot%202026-12-04%20at%209.26.13%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.26.13 PM@2x" style="zoom:50%;" />

它告诉 Spring MVC：使用 `profile` 页面来展示 `username` 这个数据。

**6. ViewResolver**

Resolve 在编程中通常指根据已有的信息，找到对应的实际对象或资源。

`ViewResolver` 负责将逻辑上的 View Name 转换成实际的 View Object。

例如，Controller 返回：

```
mv.setViewName("profile");
```

但 `"profile"` 只是一个名字，并不是实际的 HTML 页面。

<img src="../../assets/CleanShot%202026-12-04%20at%209.26.32%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.26.32 PM@2x" style="zoom:50%;" />

之后，Spring MVC 使用这个 View Object 进行 Rendering，生成最终的 HTML。

**记住：ViewResolver 负责找到 View，不负责查找 Controller。**

**7. HandlerInterceptor**

这个就是之前学习过的 Interceptor。

它允许我们在正常的 Request Processing Flow 中插入额外的逻辑，例如 Login Checking、Logging、Permission Checking。

它有三个主要的 Method：

<img src="../../assets/CleanShot%202026-12-04%20at%209.26.52%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.26.52 PM@2x" style="zoom:50%;" />

例如，如果 `preHandle()` 检测到用户没有登录并返回 `false`，Spring MVC 就不会继续执行目标 Handler。

**8. HandlerExceptionResolver**

ExceptionResolver 在 Spring MVC 中对应的正式 Interface 名称是 `HandlerExceptionResolver`。

它负责处理 Request Processing 过程中出现的 Exception。

例如：

```
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ArithmeticException.class)
    public String handleException(ArithmeticException e) {
        return "Calculation error";
    }
}
```

当 Controller 抛出 `ArithmeticException` 时，Spring MVC 可以通过相应的 `HandlerExceptionResolver` 找到并执行 `handleException()`。

这也是之前学习的 `@ExceptionHandler` 和 `@ControllerAdvice` 背后的处理机制。

以上就是原文介绍的八个核心 Components。

#### 3.7.4 Spring MVC 核心调用流程

现在已经知道每个 Component 的职责，就可以把它们连接起来了。

这里需要区分两种场景，因为它们的 Response Processing 不完全相同。

**场景一：传统 Spring MVC（返回 HTML 页面）**

例如 Spring MVC + Thymeleaf。

<img src="../../assets/CleanShot%202026-12-04%20at%209.28.00%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.28.00 PM@2x" style="zoom:50%;" />

![](../../assets/image-iog0utdh-17663856035828-0c467ae7eb90.png)

假设 Client 发送：

```
GET /profile
```

整个过程可以分为十个步骤：

| Step | 执行者            | 执行内容                                     |
| ---- | ----------------- | -------------------------------------------- |
| 1    | DispatcherServlet | 接收 Request                                 |
| 2    | DispatcherServlet | 请求 HandlerMapping 查找 Handler             |
| 3    | HandlerMapping    | 返回 HandlerExecutionChain                   |
| 4    | DispatcherServlet | 选择并调用 HandlerAdapter                    |
| 5    | HandlerAdapter    | 解析参数并执行 Controller Method             |
| 6    | Handler           | 返回处理结果                                 |
| 7    | HandlerAdapter    | 将 ModelAndView 返回给 DispatcherServlet     |
| 8    | DispatcherServlet | 调用 ViewResolver                            |
| 9    | ViewResolver      | 返回实际的 View Object                       |
| 10   | DispatcherServlet | 通过 View 进行 Rendering，返回 HTML Response |

这就是原文重点介绍的十步调用流程。

**场景二：RESTful API（返回 JSON）**

这个场景对于目前常见的 Vue / React + Spring Boot 开发更加重要。

例如：

```
@RestController
public class UserController {

    @GetMapping("/user/{id}")
    public User getUser(@PathVariable Long id) {
        return new User(id, "John");
    }
}
```

Client 发送：

```
GET /user/1
```

但是这一次，我们不需要返回 HTML 页面，而是需要返回 JSON。

这里会涉及另外两个内部 Components：

**RequestResponseBodyMethodProcessor**

负责处理 `@RequestBody` 和 `@ResponseBody`，包括读取 Request Body 和处理需要写入 Response Body 的 Return Value。

**HttpMessageConverter**

负责在 HTTP Message Body 与 Java Object 之间进行转换。例如，使用 Jackson 将 Java Object 转换成 JSON。

<img src="../../assets/CleanShot%202026-12-04%20at%209.29.42%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.29.42 PM@2x" style="zoom:50%;" />

由于使用了 `@RestController`（包含 `@ResponseBody`），Spring MVC 会直接处理 Return Value 并写入 Response Body，而不需要进行 View Resolution 和 View Rendering。

| Component                | 传统 MVC | RESTful API |
| ------------------------ | -------- | ----------- |
| DispatcherServlet        | ✓        | ✓           |
| HandlerMapping           | ✓        | ✓           |
| HandlerAdapter           | ✓        | ✓           |
| Handler                  | ✓        | ✓           |
| ModelAndView             | 通常使用 | 通常不需要  |
| ViewResolver             | ✓        | 不需要      |
| View Rendering           | ✓        | 不需要      |
| HttpMessageConverter     | 按需使用 | ✓           |
| HandlerInterceptor       | 按需使用 | 按需使用    |
| HandlerExceptionResolver | 按需使用 | 按需使用    |

原文也特别强调了 RESTful API、Interceptor 和 Exception Handling 这三个特殊场景。

#### 3.7.5 组件分工与设计思路

理论上，我们可以编写一个巨大的 `DispatcherServlet`，让它完成所有工作，包括查找 Controller、解析 Parameter、执行 Method、处理 Exception、转换 JSON。

但是这样会导致代码难以维护和扩展。

Spring MVC 通过 **Separation of Concerns (SoC)**，将不同职责拆分给不同 Components。

| 工作           | 负责的 Component         |
| -------------- | ------------------------ |
| 调度           | DispatcherServlet        |
| 查找           | HandlerMapping           |
| 执行           | HandlerAdapter           |
| 处理 Request   | Handler                  |
| 封装页面数据   | ModelAndView             |
| 查找页面       | ViewResolver             |
| 拦截           | HandlerInterceptor       |
| 处理 Exception | HandlerExceptionResolver |
| 数据格式转换   | HttpMessageConverter     |

这样就实现了 High Cohesion、Low Coupling，也允许 Developer 根据需求自定义或替换相应的 Components。

这才是作者介绍 Spring MVC 内部结构真正想表达的设计思想。

#### 3.7.6 本节总结

现阶段不需要记住所有 Components 的 Source Code，也不需要背诵每一个内部 Method。优先记住以下内容。

**① 最重要的四个 Components**

| Component           | 记忆方式     |
| ------------------- | ------------ |
| `DispatcherServlet` | 总指挥       |
| `HandlerMapping`    | 找 Method    |
| `HandlerAdapter`    | 执行 Method  |
| `Handler`           | 处理 Request |

**② 两种 Response Processing 方式**

<img src="../../assets/CleanShot%202026-12-04%20at%209.30.30%20PM@2x.png" alt="CleanShot 2026-12-04 at 9.30.30 PM@2x" style="zoom:50%;" />

**③ Spring MVC 与 Tomcat 的关系**

Tomcat 负责接收 HTTP Request，并提供 Servlet 的运行环境；Spring MVC 通过 `DispatcherServlet` 实现具体的 Request Processing。

**④ Spring MVC 与 Spring Boot 的关系**

这些核心 Components 都属于 Spring MVC。Spring Boot 主要负责帮助我们自动配置和初始化这些 Components，因此不需要我们手动创建和配置它们。

**一句话总结：**

Spring MVC 是一个以 `DispatcherServlet` 为核心，通过多个 Components 分工合作，将 HTTP Request 映射到 Controller Method，并将处理结果转换成 HTTP Response 的 Web Framework。

