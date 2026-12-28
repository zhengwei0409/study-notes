# Chapter 3 — The Spring context: Wiring beans

## **3.0 Introduction**

📖 *Spring Start Here — Page 50–51（Before 3.1）*

这一章的 Introduction 其实是在回答一个非常自然的问题。

**我们已经学会了如何让 Spring 管理 Object，那么这些 Object 之间要如何互相使用呢？**

------

### **3.0.1 回顾 Chapter 2 — Defining beans**

在 Chapter 2，我们学习了 Spring context。

你可以把 Spring context 理解成 Application Memory 中一个由 Spring 管理 Object 的地方。

由于 Spring 遵循 **Inversion of Control (IoC)** 原则，我们需要告诉 Spring，哪些 Object 希望交给它管理。

我们学习了三种方式：

- 使用 `@Bean`
- 使用 Stereotype annotations，例如 `@Component`
- 使用 `registerBean()` programmatically

当一个 Object 交给 Spring 管理后，我们就称它为 **Bean**。

```mermaid
flowchart TB
    subgraph APP["Application Memory"]
        subgraph SC["Spring Context"]
            A["Person Bean"]
            B["Parrot Bean"]
            C["Car Bean"]
        end
        D["Other Java Object"]
        E["Other Java Object"]
    end

    style SC fill:#e8f5e9,stroke:#43a047
    style APP fill:#f8f9fa,stroke:#888
```

Spring 需要拥有这些 Object 的管理权，才能为它们提供额外的功能，例如 Dependency Injection、Transaction Management 和 AOP。

但是，目前我们还有一个问题没有解决。

**这些 Bean 虽然都存在于 Spring context 中，但它们之间还没有建立任何关系。**

------

### **3.0.2 为什么 Object 之间需要建立关系？**

我们先暂时忘记 Spring，回到最基本的 **Object-Oriented Programming (OOP)**。

假设我们有两个 Class。

**Parrot.java**

```
public class Parrot {

    public void speak() {
        System.out.println("Hello!");
    }

}
```

**Person.java**

```
public class Person {

    private Parrot parrot;

    public void playWithParrot() {
        parrot.speak();
    }

}
```

当 Person 想要和 Parrot 玩的时候，它会调用 Parrot 的 `speak()` method。

这里有一个重要的 OOP 概念，叫做 **Delegation**。

Person 不需要自己实现 Parrot 如何说话的逻辑，它将这个责任交给 Parrot。

```mermaid
flowchart LR
    A["Person"] -->|"调用 speak()"| B["Parrot"]
    B --> C["Hello!"]

    style A fill:#dbeafe,stroke:#3b82f6
    style B fill:#dcfce7,stroke:#22c55e
```

但是，Person 要调用 Parrot 的 method，必须先拥有一个指向 Parrot Object 的 **Reference**。

否则：

```
Person person = new Person();

person.playWithParrot();
```

就会出现：

```
NullPointerException
```

因为此时：

```
private Parrot parrot; // null
```

即使 Memory 中已经存在一个 Parrot Object，Person 也不会自动知道它的存在。

**Object 的存在和 Object 之间的关系，是两件不同的事情。**

------

### **3.0.3 Chapter 2 的做法有什么问题？**

在 Chapter 2，我们使用 `getBean()` 从 Spring context 获取 Bean。

例如：

```
var context =
    new AnnotationConfigApplicationContext(
        ProjectConfig.class
    );

Person person = context.getBean(Person.class);

Parrot parrot = context.getBean(Parrot.class);
```

现在我们成功获取了两个 Bean。

但是它们之间的关系仍然是这样的：

```mermaid
flowchart TB
    subgraph SC["Spring Context"]
        direction LR
        A["Person Bean<br/>parrot = null"]
        B["Parrot Bean<br/>name = Koko"]
    end

    M["main()"] -->|"getBean(Person.class)"| A
    M -->|"getBean(Parrot.class)"| B

    style SC fill:#f0fdf4,stroke:#16a34a
    style A fill:#fee2e2,stroke:#ef4444
    style B fill:#dcfce7,stroke:#22c55e
```

我们当然可以自己建立关系，假设 Person 提供了 Setter：

```
person.setParrot(parrot);
```

这样就解决了问题。

但你想象一下，一个真实的 Backend Application 可能有几百甚至几千个 Object。

```
userController.setUserService(userService);

userService.setUserRepository(userRepository);

userService.setEmailService(emailService);

orderController.setOrderService(orderService);

orderService.setPaymentService(paymentService);

orderService.setOrderRepository(orderRepository);
```

如果每一个 Object 之间的关系都需要我们自己获取、自己组装，那么随着 Application 越来越复杂，管理这些关系也会越来越麻烦。

既然 Spring 已经管理了这些 Object，为什么不让 Spring 顺便帮我们建立它们之间的关系呢？

这就是 Chapter 3 的核心。

------

### **3.0.4 什么是 Wiring beans？**

**Wiring beans 就是建立 Bean 之间的关系，让一个 Bean 获得另一个 Bean 的 Reference。**

为什么使用 Wiring 这个词？

你可以想象组装一台电脑。

即使你已经拥有 Motherboard、Power Supply 和各种设备，你仍然需要将它们连接起来，才能让它们一起工作。

Wiring 这个词就借用了这种连接的概念。

**Before Wiring**

```mermaid
flowchart LR
    subgraph SC["Spring Context"]
        A["Person Bean<br/>parrot = null"]
        B["Parrot Bean<br/>name = Koko"]
    end

    style SC fill:#f8fafc,stroke:#64748b
    style A fill:#fee2e2,stroke:#ef4444
    style B fill:#dcfce7,stroke:#22c55e
```

**After Wiring**

```mermaid
flowchart LR
    subgraph SC["Spring Context"]
        A["Person Bean<br/>parrot"] -->|"Reference"| B["Parrot Bean<br/>name = Koko"]
    end

    style SC fill:#f8fafc,stroke:#64748b
    style A fill:#dbeafe,stroke:#3b82f6
    style B fill:#dcfce7,stroke:#22c55e
```

现在 Person 就可以直接调用：

```
parrot.speak();
```

注意，这里的 Person 持有的是 Spring context 中那个 Parrot Object 的 Reference，并没有复制一个新的 Parrot Object。

------

### **3.0.5 什么是 Dependency 和 Dependency Injection？**

这是本章即将深入学习的两个重要概念。

**Dependency**

当一个 Object 需要另一个 Object 才能完成某项工作时，后者就是前者的 Dependency。

例如：

```
public class Person {

    private Parrot parrot;

}
```

在这个例子中：

- Person 依赖 Parrot。
- Parrot 是 Person 的 Dependency。

**Dependency Injection (DI)**

假设以前我们这样写：

```
public class Person {

    private Parrot parrot = new Parrot();

}
```

Person 自己负责创建它所需要的 Dependency。

而使用 Dependency Injection 后：

```
public class Person {

    private Parrot parrot;

    public Person(Parrot parrot) {
        this.parrot = parrot;
    }

}
```

Person 只需要声明自己需要什么，由外部提供这个 Dependency。

在 Spring Application 中，这个外部角色通常就是 Spring IoC Container。

```mermaid
flowchart TB
    S["Spring IoC Container"]

    S -->|"① 创建"| P["Parrot Bean"]
    S -->|"② 调用 Constructor 并传入 Parrot"| A["Person Bean"]

    A -->|"③ 持有 Reference"| P

    style S fill:#fef3c7,stroke:#d97706
    style A fill:#dbeafe,stroke:#3b82f6
    style P fill:#dcfce7,stroke:#22c55e
```

这也是为什么 Dependency Injection 是 IoC 原则的一种实现方式。

原本由 Person 自己控制的 Dependency 创建和获取过程，现在交给外部负责了。

------

### **3.0.6 联系你之前学习的 Spring Boot**

其实你之前已经使用过 Wiring beans 了。

还记得这样的代码吗？

```
@RestController
public class UserController {

    @Autowired
    private UserService userService;

}
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

}
@Repository
public class UserRepository {

}
```

Spring 会根据这些声明建立以下关系：

```mermaid
flowchart TB
    subgraph SC["Spring Context"]
        A["UserController Bean"]
        B["UserService Bean"]
        C["UserRepository Bean"]

        A -->|"userService Reference"| B
        B -->|"userRepository Reference"| C
    end

    D["HTTP Request"] --> A
    C --> E[("Database")]

    style SC fill:#f8fafc,stroke:#64748b
    style A fill:#dbeafe,stroke:#3b82f6
    style B fill:#dcfce7,stroke:#22c55e
    style C fill:#fef3c7,stroke:#d97706
```

这里其实包含了 Chapter 2 和 Chapter 3 的知识。

| Code              | 作用                              | 对应章节  |
| ----------------- | --------------------------------- | --------- |
| `@RestController` | 将 Controller 注册为 Bean         | Chapter 2 |
| `@Service`        | 将 Service 注册为 Bean            | Chapter 2 |
| `@Repository`     | 将 Repository 注册为 Bean         | Chapter 2 |
| `@Autowired`      | 让 Spring 注入所需要的 Dependency | Chapter 3 |

这也是为什么作者说，这一章的知识几乎会应用在每一个 Spring Application 中。

------

### **3.0.7 这一章将会学习什么？**

作者在 Introduction 中预告了三种建立 Bean 之间关系的方式。

| 方式                          | 实现方法                                                | 章节  |
| ----------------------------- | ------------------------------------------------------- | ----- |
| Wiring                        | 直接调用另一个 `@Bean` method                           | 3.1.1 |
| Auto-wiring                   | 通过 `@Bean` method parameter 让 Spring 提供 Dependency | 3.1.2 |
| Auto-wiring with `@Autowired` | 使用 `@Autowired` 实现 Dependency Injection             | 3.2   |

这里先了解它们的区别即可，后续作者会逐个深入解释。

另外，Dependency Injection 是一个更广泛的设计概念，Auto-wiring 则描述 Spring 自动寻找并提供合适的 Dependency 的行为。后两种方式都体现了 Dependency Injection。

作者也特别解释了为什么目前一直使用 Person 和 Parrot 这种看起来不太现实的例子。

他希望你可以把注意力集中在 Spring 的核心机制上，避免复杂的 Business Logic 干扰学习。

从 Chapter 4 开始，例子就会逐渐接近真实的 Production Code。

------

### **3.0.8 总结 — 整本书目前的学习路线**

```mermaid
flowchart TB
    A["Chapter 1<br/>IoC<br/>为什么要让 Spring 管理 Object？"]
    B["Chapter 2<br/>Defining Beans<br/>如何让 Spring 管理 Object？"]
    C["Chapter 3<br/>Wiring Beans<br/>如何让 Spring 管理 Object 之间的关系？"]
    D["Chapter 4<br/>Using Abstractions<br/>如何通过 Abstraction 降低 Coupling？"]

    A --> B --> C --> D

    style C fill:#dcfce7,stroke:#16a34a,stroke-width:3px
```

如果只记住这一段 Introduction 的一个核心思想，那就是：

> **Chapter 2 解决的是 Object 由谁管理的问题。Chapter 3 解决的是这些 Object 如何连接起来、互相协作的问题。**

而 Spring IoC Container 的重要价值之一，就是同时帮助我们管理 Object 以及它们之间的 Dependency。

## **3.1 Implementing relationships among beans defined in the configuration file**

在 Chapter 2，我们学习了如何将一个 object 交给 Spring 管理。

但是，在实际开发中，几乎没有任何一个 object 是完全独立工作的。一个 object 往往需要使用另一个 object 来完成自己的工作。

例如，你之前学习过的 Java Backend Architecture。

```mermaid

flowchart TD
    A[UserController] -->|需要使用| B[UserService]
    B -->|需要使用| C[UserRepository]
    C -->|访问| D[(Database)]

```

- `UserController` 需要使用 `UserService`。
- `UserService` 需要使用 `UserRepository`。

那么，即使我们已经将这三个 object 全部放入 Spring Context，**Spring 怎么知道它们之间应该存在什么关系？又应该如何建立这些关系？**

这就是 Chapter 3 要解决的问题。

------

### **3.1.0 Wiring Basics**

**从 Chapter 2 到 Chapter 3**

先回顾一下目前的学习路线。

| Chapter   | 学习内容         | 解决的问题                             |
| --------- | ---------------- | -------------------------------------- |
| Chapter 1 | Spring Ecosystem | 为什么需要 Spring？                    |
| Chapter 2 | Defining Beans   | 如何让 Spring 管理 object？            |
| Chapter 3 | Wiring Beans     | 如何让 Spring 管理的 object 互相协作？ |

在 Chapter 2，我们学过三种将 object 加入 Spring Context 的方式。

- 使用 `@Bean`
- 使用 Stereotype Annotations，例如 `@Component`
- Programmatically registering beans

在 Section 3.1，作者会先从 `@Bean` 开始，教我们如何建立 beans 之间的关系。

这里标题中的 **configuration file** 指的是我们之前学习过的、使用 `@Configuration` 标记的 Java class。

```
@Configuration
public class ProjectConfig {

}
```

这里的 configuration file 并不是指 `application.properties`。

------

**什么是 Relationship Between Objects？**

在进入 Spring 之前，我们先从最基本的 Java OOP 开始理解。

**作者的例子 — Person 和 Parrot**

假设我们有一个人叫 Ella，以及一只名叫 Koko 的鹦鹉。

现在我们希望表达一个关系。

> Ella 拥有一只名叫 Koko 的鹦鹉。

在 Java 中，我们应该如何表达这种关系？

**Parrot.java**

```
public class Parrot {

    private String name;

    // Getters and Setters

    @Override
    public String toString() {
        return "Parrot : " + name;
    }
}
```

**Person.java**

```
public class Person {

    private String name;

    private Parrot parrot;

    // Getters and Setters
}
```

注意这一行。

```
private Parrot parrot;
```

这在 OOP 中称为 **HAS-A Relationship**。

> A Person HAS-A Parrot.

一个 `Person` object 可以持有一个 `Parrot` object 的 reference。

```mermaid

classDiagram
    class Person {
        -String name
        -Parrot parrot
        +getParrot()
        +setParrot(Parrot parrot)
    }

    class Parrot {
        -String name
    }


```

但是，这里有一个非常重要的区别。

**声明一个 field，并不代表已经建立了两个 object instances 之间的关系。**

```
Person person = new Person();

System.out.println(person.getParrot());
```

输出：

```
null
```

因为你只是声明了 `Person` 可以持有一个 `Parrot` reference，还没有给它赋值。

**假设没有 Spring**

如果我们使用普通 Java，可以这样建立关系。

```
public static void main(String[] args) {

    Parrot parrot = new Parrot();
    parrot.setName("Koko");

    Person person = new Person();
    person.setName("Ella");

    // Establish the relationship
    person.setParrot(parrot);

}
```

执行之前：

```mermaid

flowchart LR
    subgraph Heap
        A["Person Object<br/>name = Ella<br/>parrot = null"]
        B["Parrot Object<br/>name = Koko"]
    end

```

执行这一行之后：

```
person.setParrot(parrot);
```



```mermaid
flowchart LR
    subgraph Heap
        A["Person Object<br/>name = Ella<br/>parrot"]
        B["Parrot Object<br/>name = Koko"]

        A -->|reference| B
    end

```

现在，Ella 就拥有了 Koko。

从 Java 的角度来说，建立两个 object 之间的这种关系，本质上就是：

**让一个 object 持有另一个 object 的 reference。**

Spring 也是基于这个基本原理工作的。

------

**将两个 Objects 加入 Spring Context**

对应书中的 `sq-ch3-ex1`。

现在我们使用 Chapter 2 学过的 `@Bean`，将 Ella 和 Koko 交给 Spring 管理。

**定义 Beans**

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot() {

        Parrot p = new Parrot();
        p.setName("Koko");

        return p;
    }

    @Bean
    public Person person() {

        Person p = new Person();
        p.setName("Ella");

        return p;
    }
}
```

**创建 Spring Context**

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        Person person = context.getBean(Person.class);

        Parrot parrot = context.getBean(Parrot.class);

        System.out.println(
            "Person's name: " + person.getName()
        );

        System.out.println(
            "Parrot's name: " + parrot.getName()
        );

        System.out.println(
            "Person's parrot: " + person.getParrot()
        );
    }
}
```

输出：

```
Person's name: Ella
Parrot's name: Koko
Person's parrot: null
```

**为什么是 null？**

现在 Spring Context 中确实存在两个 beans。

```mermaid

flowchart TB
    subgraph SC["Spring Context"]
        A["Person Bean<br/>name = Ella<br/>parrot = null"]
        B["Parrot Bean<br/>name = Koko"]
    end

```

但是，我们从来没有告诉 Spring，这两个 beans 之间应该存在什么关系。

虽然 `Person` 里面声明了：

```
private Parrot parrot;
```

Spring 也不会仅仅因为看到这个 field，就自动给它赋值。

想象一下，如果 Spring Context 中存在以下三只鹦鹉。

- Koko
- Miki
- Riki

Spring 怎么知道 Ella 应该拥有哪一只？

甚至 Ella 可能根本不想养鹦鹉。

因此，我们需要明确地定义 beans 之间的关系。

作者将这个过程称为 **Wiring Beans**。

------

**为什么叫 Wiring？**

Wire 在英文中有电线、连接线的意思。

想象一下你正在组装一台 Desktop Computer。

你已经准备好了：

- Motherboard
- Power Supply
- GPU
- SSD

即使所有零件都放进了机箱，它们也无法直接协同工作。

你还需要将它们连接起来。

Spring 中也有类似的概念。

| 现实中的 Computer | Spring                     |
| ----------------- | -------------------------- |
| Component         | Bean                       |
| 将零件放入机箱    | Register beans             |
| 使用电线连接零件  | Wiring beans               |
| 零件互相协作      | Objects 调用彼此的 methods |

所以，Wiring Beans 就是建立 beans 之间的连接，让一个 bean 能够使用另一个 bean。

在 Section 3.1，作者介绍了两种方式。

```mermaid

flowchart TD
    A[Establish Relationships Between Beans]

    A --> B[3.1.1 Wiring]
    A --> C[3.1.2 Auto-wiring]

    B --> D[Direct Method Call]
    C --> E[Method Parameter]

    D --> F["p.setParrot(parrot())"]
    E --> G["p.setParrot(parrot)"]

```

------

### **3.1.1 Wiring the beans using a direct method call between the @Bean methods**

对应书中的 `sq-ch3-ex2`。

第一种方法非常直观。

既然 `parrot()` method 可以返回一个 `Parrot` object，那么我们直接在 `person()` method 中调用它就可以了。

**Implementation**

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot() {

        Parrot p = new Parrot();
        p.setName("Koko");

        return p;
    }

    @Bean
    public Person person() {

        Person p = new Person();
        p.setName("Ella");

        // Establish the relationship
        p.setParrot(parrot());

        return p;
    }
}
```

我们只增加了一行代码。

```
p.setParrot(parrot());
```

拆开来看，相当于：

```
Parrot parrot = parrot();

p.setParrot(parrot);
```

现在再次执行之前的 `main()`。

输出：

```
Person's name: Ella
Parrot's name: Koko
Person's parrot: Parrot : Koko
```

Spring Context 中的关系就变成了：

```mermaid

flowchart LR
    subgraph SC["Spring Context"]
        A["Person Bean<br/>name = Ella<br/>parrot"]
        B["Parrot Bean<br/>name = Koko"]

        A -->|reference| B
    end

```

成功建立了关系。

但是，如果你仔细阅读这段代码，应该会发现一个非常奇怪的问题。

------

**难道不会创建两个 Parrot objects 吗？**

这是整个 Section 3.1.1 最值得理解的地方。

重新观察这段代码。

```
@Bean
public Parrot parrot() {

    Parrot p = new Parrot();
    p.setName("Koko");

    return p;
}
```

每一次执行这个 method body，都会执行：

```
new Parrot();
```

而根据我们之前学习的知识：

1. Spring 初始化 Context 时，需要调用 `parrot()` 创建 Parrot Bean。
2. Spring 创建 Person Bean 时，又会执行 `p.setParrot(parrot())`。

那么，`parrot()` 岂不是被调用了两次？

按照普通 Java 的逻辑，我们可能会认为最终结果是这样的。

```mermaid

flowchart TB
    subgraph SC["Spring Context"]
        A["Parrot Object #1<br/>name = Koko"]
        B["Person Object<br/>name = Ella"]
    end

    C["Parrot Object #2<br/>name = Koko"]

    B -->|reference| C

```

虽然两只鹦鹉的名字都叫 Koko，但它们是两个不同的 objects。

这就会产生一个问题。

Ella 拥有的 Koko 和 Spring Context 管理的 Koko 可能是不同的 object。

**然而，在书中的默认配置下，实际上只会创建一个 Parrot object。**

为什么？

------

**Spring 在背后做了什么？**

关键就在于：

```
@Configuration
```

以及：

```
@Bean
```

默认情况下，Spring 会对 `@Configuration` class 进行增强（enhancement），使它能够 intercept 某些 method calls。

也就是说，当你执行：

```
p.setParrot(parrot());
```

Spring 有机会在真正执行 `parrot()` method body 之前，介入这个调用。

它会先检查对应的 bean 是否已经存在。

```mermaid

flowchart TD
    A["person() calls parrot()"]

    A --> B[Spring intercepts the call]

    B --> C{Parrot Bean already exists?}

    C -->|Yes| D[Return existing Parrot Bean]

    C -->|No| E["Execute parrot() method body"]

    E --> F[Create Parrot Object]

    F --> G[Register and manage the bean]

    G --> H[Return Parrot Bean]

    D --> I["p.setParrot(...)"]
    H --> I

```

假设 Koko 已经被创建了，那么 Spring 会直接返回现有的 Koko。

原本的：

```
Parrot p = new Parrot();
```

就不会再次执行。

这也意味着，你不需要依赖两个 `@Bean` methods 在源代码中的排列顺序。

------

**更深入理解 — Spring 是如何 Intercept Method Calls 的？**

> 这一部分是额外补充。作者在这里暂时没有深入解释，因为后面的 Chapter 6 才会进一步讨论 method interception。

你可能会觉得奇怪。

明明我写的是普通 Java method call，Spring 怎么有能力介入？

```
parrot();
```

Spring Framework 在这种情况下使用了一种叫 **CGLIB** 的技术。

它能够在 runtime 动态生成一个 subclass。

假设我们原本写的是：

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot() {

        Parrot p = new Parrot();
        p.setName("Koko");

        return p;
    }

    @Bean
    public Person person() {

        Person p = new Person();
        p.setName("Ella");
        p.setParrot(parrot());

        return p;
    }
}
```

Spring 会在 runtime 生成一个类似下面这样的 subclass。

以下是帮助理解的 pseudocode，省略了 Spring 内部处理 bean creation 的细节。

```
class EnhancedProjectConfig extends ProjectConfig {

    @Override
    public Parrot parrot() {

        if (Spring正在创建这个Bean) {

            return super.parrot();

        } else {

            return 从Spring容器获取ParrotBean();
        }
    }
}

```

```mermaid
classDiagram
    class ProjectConfig {
        +parrot() Parrot
        +person() Person
    }

    class EnhancedProjectConfig {
        +parrot() Parrot
        +person() Person
    }

    ProjectConfig <|-- EnhancedProjectConfig
```



还记得 Java OOP 中的 **Polymorphism** 吗？

当一个 superclass 中的 instance method 调用另一个可以被 override 的 instance method 时，Java 会根据实际 object 的类型决定执行哪个 implementation。

所以，当 Spring 使用增强后的 `ProjectConfig` object 时：

```
p.setParrot(parrot());
```

就可以进入 Spring 增强过的 `parrot()` method。

这样，Spring 就有机会控制整个过程。

这其实是你之前学习过的 Java Inheritance、Method Overriding 和 Polymorphism 在 Framework 中的实际应用。

------

**如何证明真的只创建了一只 Parrot？**

作者使用了一个非常简单的实验。

在 `Parrot` 的 constructor 中加入一行输出。

```
public class Parrot {

    private String name;

    public Parrot() {

        System.out.println("Parrot created");
    }

    // Getters and Setters

    @Override
    public String toString() {
        return "Parrot : " + name;
    }
}
```

再次运行程序。

```
Parrot created
Person's name: Ella
Parrot's name: Koko
Person's parrot: Parrot : Koko
```

`Parrot created` 只出现一次。

说明 constructor 只执行了一次。

我们还可以使用一个更加直接的方法来验证。

```
Person person = context.getBean(Person.class);

Parrot parrot = context.getBean(Parrot.class);

System.out.println(
    person.getParrot() == parrot
);
```

输出：

```
true
```

这里使用 `==` 是有原因的。

对于 Java objects，`==` 比较的是两个 references 是否指向同一个 object。

我们需要验证的是 **Object Identity**。

即使两只鹦鹉都叫 Koko，也不代表它们是同一只鹦鹉。

------

**任何情况下都只会创建一个 Object 吗？**

不一定。

这里需要补充两个重要条件。

**Condition 1 — Singleton Scope**

Spring Bean 默认使用 `singleton` scope。

意味着在同一个 Spring Container 中，对于同一个 bean definition，Spring 通常只维护一个共享 instance。

如果你使用：

```
@Bean
@Scope("prototype")
public Parrot parrot() {

    return new Parrot();
}
```

每次向 Spring 请求这个 bean 时，就会创建新的 instance。

作者会在 Chapter 5 深入讲解 Bean Scopes。

**Condition 2 — Configuration Method Proxying**

默认情况下：

```
@Configuration
```

相当于：

```
@Configuration(proxyBeanMethods = true)
```

如果你显式关闭它：

```
@Configuration(proxyBeanMethods = false)
public class ProjectConfig {

    @Bean
    public Parrot parrot() {
        return new Parrot();
    }

    @Bean
    public Person person() {

        Person p = new Person();

        p.setParrot(parrot());

        return p;
    }
}
```

此时 `person()` 内部对 `parrot()` 的直接调用就是普通 Java method call。

它会再次执行：

```
new Parrot();
```

于是：

```
person.getParrot() == context.getBean(Parrot.class)
```

结果会是：

```
false
```

同样地，如果你自己手动创建 configuration object：

```
ProjectConfig config = new ProjectConfig();
```

这个 object 也没有经过 Spring 的增强。

所以，不要形成一个错误的理解，认为只要 method 上面有 `@Bean`，Java 就一定会自动复用它的 return value。

是 Spring 提供了这种管理机制。

------

### **3.1.2 Wiring the beans using the @Bean annotated method's parameters**

对应书中的 `sq-ch3-ex3`。

接下来，作者介绍第二种方式，也是非常重要的 **Auto-wiring**。

**换一种思考方式**

第一种方法中，我们自己明确地调用：

```
p.setParrot(parrot());
```

这意味着我们知道应该从哪个 method 获取 Parrot。

但是，既然 Spring Context 已经管理着这些 objects，为什么还需要我们自己去调用对应的 method 呢？

我们能不能直接告诉 Spring：

> 我需要一个 Parrot，至于如何找到它，就交给你处理。

这就是第二种方法的思路。

**Implementation**

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot() {

        Parrot p = new Parrot();
        p.setName("Koko");

        return p;
    }

    @Bean
    public Person person(Parrot parrot) {

        Person p = new Person();
        p.setName("Ella");

        p.setParrot(parrot);

        return p;
    }
}
```

仔细比较两种写法。

**Approach 1 — Direct Method Call**

```
@Bean
public Person person() {

    Person p = new Person();

    p.setName("Ella");

    p.setParrot(parrot());

    return p;
}
```

**Approach 2 — Method Parameter**

```
@Bean
public Person person(Parrot parrot) {

    Person p = new Person();

    p.setName("Ella");

    p.setParrot(parrot);

    return p;
}
```

注意这两个地方。

```
public Person person(Parrot parrot)
```

以及：

```
p.setParrot(parrot);
```

这里的 `parrot` 已经是一个 parameter 了。

我们没有调用 `parrot()` method，也没有自己创建 `Parrot` object。

那么，这个 parameter 的 argument 到底是谁传进来的？

**Spring。**

------

**Spring 如何知道应该传入什么？**

先思考普通 Java 中的 method invocation。

假设你定义了：

```
public void printName(String name) {

    System.out.println(name);
}
```

那么谁负责提供 `name`？

当然是调用这个 method 的 caller。

```
printName("Ella");
```

现在回到 Spring。

```
@Bean
public Person person(Parrot parrot)
```

谁负责调用这个 method？

Spring。

既然 Spring 是 caller，它自然也可以负责提供 argument。

Spring 会读取 method 的 parameter type，发现：

```
Parrot parrot
```

于是它知道，想要创建 `Person` Bean，就必须先获得一个 `Parrot` Bean。

接着，它会在 Spring Context 中寻找符合条件的 bean。

```mermaid

sequenceDiagram
    participant S as Spring Container
    participant C as ProjectConfig
    participant P as Person

    S->>S: Discover person(Parrot parrot)
    S->>S: Resolve dependency of type Parrot

    S->>C: parrot()
    C-->>S: Return Koko

    S->>C: person(Koko)

    C->>P: new Person()
    C->>P: setName("Ella")
    C->>P: setParrot(Koko)

    C-->>S: Return Ella

```

上图假设 Koko 尚未创建。如果已经存在，Spring 就可以直接使用现有的 bean。

为了方便理解，可以把 Spring 的工作想象成以下 pseudocode。

```
// Spring resolves the dependency
Parrot dependency = context.getBean(Parrot.class);

// Spring provides the argument
Person person = config.person(dependency);
```

这些操作由 Spring 在内部完成。

最终结果与第一种方法相同。

```
Person's name: Ella
Parrot's name: Koko
Person's parrot: Parrot : Koko
```

------

**Spring 会自动执行 setParrot() 吗？**

这里很容易产生误解。

观察下面的代码。

```
@Bean
public Person person(Parrot parrot) {

    Person p = new Person();

    p.setName("Ella");

    p.setParrot(parrot);

    return p;
}
```

在这个例子中，Spring 和 developer 各自有不同的责任。

| 操作                      | 谁负责？                         |
| ------------------------- | -------------------------------- |
| 寻找适合的 Parrot Bean    | Spring                           |
| 必要时创建 Parrot Bean    | Spring 调用对应的 factory method |
| 将 Parrot 传入 `person()` | Spring                           |
| `new Person()`            | Developer 编写的代码             |
| `p.setName("Ella")`       | Developer 编写的代码             |
| `p.setParrot(parrot)`     | Developer 编写的代码             |
| 管理返回的 Person Bean    | Spring                           |

如果你这样写：

```
@Bean
public Person person(Parrot parrot) {

    Person p = new Person();

    p.setName("Ella");

    return p;
}
```

即使 Spring 已经成功提供了 `Parrot` argument：

```
person.getParrot()
```

仍然会返回：

```
null
```

因为你没有将 parameter 保存到 `Person` object 的 field 中。

**在这个例子里，Spring 自动完成的是 method parameter 的 dependency resolution 和 injection。**

------

### **3.1.3 什么是 Dependency Injection（DI）？**

到了这里，作者正式引入了 Spring 中最重要的概念之一。

**Dependency Injection，简称 DI。**

我们将这个词拆开来理解。

**什么是 Dependency？**

如果 Object A 需要使用 Object B 来完成某项工作，那么 Object B 就是 Object A 的 dependency。

例如：

```
public class UserService {

    private UserRepository userRepository;

    public User findUser(Long id) {

        return userRepository.findById(id);
    }
}
```

`UserService` 想要查询用户，就需要使用 `UserRepository`。

所以：

- `UserService` depends on `UserRepository`。
- `UserRepository` 是 `UserService` 的 dependency。

```mermaid

flowchart LR
    A[UserService] -->|depends on| B[UserRepository]

```

书中的例子也类似。

```mermaid

flowchart LR
    A[Person] -->|depends on| B[Parrot]

```

这里的 Dependency 与我们之前学习 Maven 时的 Dependency，在概念上是相通的。

| Maven Dependency                    | Object Dependency                 |
| ----------------------------------- | --------------------------------- |
| 一个 Project 需要使用另一个 Library | 一个 Object 需要使用另一个 Object |
| 例如 Spring Framework               | 例如 UserRepository               |
| Maven 帮助获取和管理 Library        | Spring 帮助获取和管理 Object      |

两者发生在不同的层面。

------

**什么是 Injection？**

想象一下，你有一个 `UserService`。

**自己创建 Dependency**

```
public class UserService {

    private UserRepository userRepository =
        new UserRepository();
}
```

在这种设计中，`UserService` 自己负责创建它所需要的 dependency。

**由外部提供 Dependency**

```
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {

        this.userRepository = userRepository;
    }
}
```

现在，`UserService` 只需要声明自己需要什么。

由外部负责提供。

```
UserRepository repository = new UserRepository();

UserService service = new UserService(repository);
```

把一个 object 所需要的 dependency 从外部提供给它，这个过程就称为 **Injection**。

因此：

> Dependency Injection 是一种由外部负责提供 object 所需要的 dependencies 的技术。

注意，即使完全没有使用 Spring，也可以实现 DI。

Spring 的价值在于，它可以自动化很多 dependency 创建、寻找、提供以及 lifecycle management 的工作。

------

**回到书中的例子**

```
@Bean
public Person person(Parrot parrot) {

    Person p = new Person();

    p.setName("Ella");

    p.setParrot(parrot);

    return p;
}
```

这里可以观察到两个层次。

1. Spring 将 `Parrot` Bean inject 到 `person()` method 的 parameter。
2. 我们通过 `setParrot()` 将 dependency 提供给 `Person` object。

```mermaid

flowchart TD
    A[Spring Container]

    B["Parrot Bean<br/>Koko"]

    C["person(Parrot parrot)"]

    D["Person Object<br/>Ella"]

    A -->|Manages| B
    B -->|Parameter Injection| C
    C -->|"setParrot(parrot)"| D

```

------

### **3.1.4 DI 和 IoC 有什么关系？**

还记得 Chapter 1 提到的 **Inversion of Control（IoC）** 吗？

现在你终于看到一个实际的例子了。

**Traditional Programming**

```
public class UserService {

    private UserRepository repository =
        new UserRepository();
}
```

在这种情况下，`UserService` 自己决定：

- 什么时候创建 `UserRepository`。
- 如何创建 `UserRepository`。
- 使用哪一个 implementation。

控制权掌握在 `UserService` 自己手中。

```mermaid

flowchart LR
    A[UserService] -->|Creates and uses| B[UserRepository]

```

**Using Spring**

```
@Bean
public UserRepository userRepository() {

    return new UserRepository();
}

@Bean
public UserService userService(
    UserRepository repository
) {

    return new UserService(repository);
}
```

现在，Spring 根据我们提供的 configuration，负责协调 object 的创建以及 dependencies 的提供。

```mermaid

flowchart TD
    A[Spring Container]

    B[UserRepository]
    C[UserService]

    A -->|Creates and manages| B
    A -->|Creates and manages| C

    B -->|Injected into| C

```

控制权发生了转移，这就是 Inversion of Control。

**IoC vs DI**

|                 | IoC                            | DI                                 |
| --------------- | ------------------------------ | ---------------------------------- |
| Full Name       | Inversion of Control           | Dependency Injection               |
| 性质            | Design Principle               | Technique                          |
| 关注的问题      | 谁掌握控制权？                 | Dependency 如何被提供？            |
| Spring 中的体现 | Spring 控制 beans 的创建和管理 | Spring 将所需的 beans 提供给使用者 |

两者的关系是：

**DI 是实现 IoC 的一种方式。**

IoC 的范围比 DI 更广。

例如，你之前学习过的 Spring MVC：

```
@GetMapping("/users")
public List<User> getUsers() {

    return userService.findAll();
}
```

你没有自己调用 `getUsers()`。

当 HTTP Request 到来时，Spring MVC 会负责调用它。

这也是 IoC 的体现，涉及的是 method invocation 的控制权。

------

### **3.1.5 两种 Wiring 方式有什么区别？**

| 比较                                                         | Direct Method Call                      | Method Parameter           |
| ------------------------------------------------------------ | --------------------------------------- | -------------------------- |
| 书中的名称                                                   | Wiring                                  | Auto-wiring                |
| 写法                                                         | `parrot()`                              | `Parrot parrot`            |
| Dependency 来源                                              | 显式调用指定的 method                   | Spring 自动寻找合适的 bean |
| 是否需要知道对应的 factory method                            | 需要                                    | 不需要                     |
| 能否直接使用 `@Component` 注册的 dependency                  | 无法通过该方式直接调用其 factory method | 可以                       |
| 是否依赖 `proxyBeanMethods = true` 来保证直接调用经过 Spring | 是                                      | 否                         |
| Flexibility                                                  | 相对较低                                | 相对较高                   |

作者提到，第二种方式更加灵活。

为什么？

假设有一天，我们决定将 `Parrot` 改为使用 `@Component`。

```
@Component
public class Parrot {

    private String name = "Koko";
}
```

并且已经配置好 Component Scanning。

现在不再需要：

```
@Bean
public Parrot parrot() {

    return new Parrot();
}
```

那么第一种方法：

```
p.setParrot(parrot());
```

就无法继续使用了，因为 `parrot()` method 已经不存在。

但是第二种方法：

```
@Bean
public Person person(Parrot parrot) {

    Person p = new Person();

    p.setName("Ella");

    p.setParrot(parrot);

    return p;
}
```

完全不需要修改。

只要 Spring Context 中存在符合条件的 `Parrot` Bean，Spring 就可以提供它。

因此在实际开发中，我会优先推荐 Method Parameter 的写法。

------

### **3.1.6 那么，如果 Spring Context 中有多个 Parrot Beans 呢？**

你可能已经想到这个问题了。

```
@Bean
public Parrot parrot1() {

    Parrot p = new Parrot();
    p.setName("Koko");

    return p;
}

@Bean
public Parrot parrot2() {

    Parrot p = new Parrot();
    p.setName("Miki");

    return p;
}

@Bean
public Person person(Parrot parrot) {

    Person p = new Person();

    p.setParrot(parrot);

    return p;
}
```

```mermaid
flowchart TD
    A["person(Parrot parrot)"]

    A --> B{Which Parrot Bean?}

    B -.-> C["parrot1<br/>Koko"]
    B -.-> D["parrot2<br/>Miki"]
```



此时 Spring 发现有两个符合 type 的 candidates。

如果没有其他信息帮助它决定使用哪一个，就会出现：

```
NoUniqueBeanDefinitionException
```

反过来，如果 Spring Context 中完全没有符合要求的 `Parrot` Bean，也会导致 required dependency 无法被满足。

后面的 Section 3.4 会讨论如何解决多个 candidates 的问题，包括：

- `@Primary`
- `@Qualifier`
- Parameter name matching

目前先理解 Spring 为什么会遇到这个问题就够了。

------

### **3.1.7 总结**

整个 Section 3.1 最重要的是理解以下五个概念。

| Concept              | 含义                                       |
| -------------------- | ------------------------------------------ |
| Bean                 | 由 Spring 管理的 object                    |
| Dependency           | 一个 object 所需要使用的另一个 object      |
| Wiring               | 建立 beans 之间的关系                      |
| Auto-wiring          | Spring 自动寻找并提供符合要求的 dependency |
| Dependency Injection | 从外部提供所需要的 dependency              |
| Inversion of Control | 将某部分控制权交给外部，例如 Framework     |

**目前整本书的知识结构**

```mermaid

flowchart TD
    A[Spring Framework]

    A --> B[IoC Principle]

    B --> C[Spring IoC Container]

    C --> D[Chapter 2<br/>Defining Beans]
    C --> E[Chapter 3<br/>Wiring Beans]

    D --> F["@Bean"]
    D --> G["@Component"]
    D --> H[Programmatic Registration]

    E --> I[3.1 Configuration Class]
    E --> J["3.2 @Autowired"]

    I --> K[3.1.1 Direct Method Call]
    I --> L[3.1.2 Method Parameter]

    L --> M[Dependency Injection]
    J --> M

```

最后，我希望你能够真正理解下面这段代码。

```
@Bean
public Person person(Parrot parrot) {

    Person p = new Person();

    p.setName("Ella");

    p.setParrot(parrot);

    return p;
}
```

当你看到它时，你应该能够在脑海中还原 Spring 背后的工作。

1. Spring 发现需要创建一个 `Person` Bean。
2. Spring 检查 `person()` method 的 parameters。
3. Spring 发现需要一个 `Parrot` Bean。
4. Spring 寻找符合条件的 bean，必要时创建它。
5. Spring 将该 bean 作为 argument 传入 `person()`。
6. 我们编写的代码建立两个 objects 之间的 reference。
7. Spring 接管返回的 `Person` object 并管理它。

**Chapter 2 让 Spring 知道你的应用程序中有哪些 objects，Chapter 3 则进一步让 Spring 知道这些 objects 应该如何协作。**

这也是 Spring IoC Container 最核心的能力之一。

## **3.2 Using the @Autowired annotation to inject beans**

在上一节 **3.1 Implementing relationships among beans defined in the configuration file**，我们学习了如何在 Spring context 中建立两个 beans 之间的关系。

这一节，作者将介绍另一种更加常见的方式 —— `@Autowired`。

这也是你以后阅读 Spring Boot 项目源码时，经常会遇到的知识。

------

### **3.2.0 @Autowired Basics**

**为什么需要 @Autowired？**

**回顾上一节的做法**

还记得作者一直使用的例子吗？

- 一个叫 Ella 的 `Person`
- 一只叫 Koko 的 `Parrot`
- Ella 拥有 Koko

在 Java 中，我们通过一个 object 持有另一个 object 的 reference 来表达这种关系。

```
public class Person {

    private String name;
    private Parrot parrot;

    // getters and setters
}
```

上一节，我们可以通过以下方式建立它们之间的关系。

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }

    @Bean
    public Person person(Parrot parrot) {
        Person p = new Person();
        p.setName("Ella");
        p.setParrot(parrot);
        return p;
    }
}
```

注意这一行：

```
p.setParrot(parrot);
```

虽然 Spring 已经自动帮我们提供了 `Parrot` bean，但是我们仍然需要在 `ProjectConfig` 中编写建立关系的逻辑。

```mermaid

flowchart TD
    A[ProjectConfig] --> B["parrot()"]
    A --> C["person(Parrot parrot)"]

    B --> D["Parrot bean<br/>Koko"]
    C --> E["Person bean<br/>Ella"]

    E -->|"p.setParrot(parrot)"| D

```

现在，假设你的 application 逐渐变大，拥有几十甚至几百个 classes。

例如：

- `UserController` 依赖 `UserService`
- `UserService` 依赖 `UserRepository`
- `OrderService` 依赖 `PaymentService`
- `PaymentService` 依赖 `PaymentRepository`

如果全部使用上一节的方式来管理，我们就需要在 configuration classes 中编写大量建立关系的代码。

而且，当你打开 `Person.java` 时，你可能还需要跳转到 `ProjectConfig.java`，才能知道它的 dependency 是如何被提供的。

于是，一个很自然的想法出现了：

> 既然 Person 自己知道它需要一个 Parrot，为什么不能直接在 Person class 里面告诉 Spring，让 Spring 自动帮它找到并提供 Parrot 呢？

这就是 `@Autowired` 所解决的问题。

------

**什么是 @Autowired？**

我们先从它的命名理解。

| 单词      | 含义                   |
| --------- | ---------------------- |
| Auto      | 自动                   |
| Wire      | 将不同的东西连接起来   |
| Autowired | 由 Spring 自动建立连接 |

还记得 Chapter 3 的标题吗？

**The Spring context: Wiring beans**

这里的 Wiring 可以想象成我们在组装电脑时，将不同的零件通过电线连接起来，让它们能够互相协作。

在 Java 中，object 之间的连接通常就是通过 object reference 实现的。

`@Autowired` 告诉 Spring：

> 这里需要一个 dependency，请从 Spring context 中找到合适的 bean，并将它提供给我。

例如：

```
@Component
public class Person {

    @Autowired
    private Parrot parrot;
}
```

Spring 看到这段代码，就知道：

1. `Person` 需要一个 dependency。
2. 这个 dependency 的 type 是 `Parrot`。
3. 从 Spring context 中寻找合适的 `Parrot` bean。
4. 将该 bean 的 reference 赋值给 `parrot` field。

```mermaid

flowchart TD
    subgraph SpringContext["Spring Context"]
        P["Person bean<br/>name = Ella<br/>parrot = ?"]
        K["Parrot bean<br/>name = Koko"]

        P -->|"@Autowired<br/>Inject reference"| K
    end

```

最终，Ella 就拥有了 Koko。

整个过程属于我们之前学习过的 **Dependency Injection (DI)**。

**@Component 和 @Autowired 有什么区别？**

这是初学者很容易混淆的地方。

```
@Component
public class Person {

    @Autowired
    private Parrot parrot;
}
```

这两个 annotations 有完全不同的职责。

| Annotation       | 职责                                                         |
| ---------------- | ------------------------------------------------------------ |
| `@Component`     | 告诉 Spring 这个 class 是 component scanning 的候选对象，可以注册为 bean |
| `@Autowired`     | 告诉 Spring 这个位置需要一个 dependency                      |
| `@ComponentScan` | 告诉 Spring 应该去哪些 packages 寻找 components              |
| `@Bean`          | 告诉 Spring 通过这个 method 获取并管理一个 bean              |

你可以这样记忆：

- `@Component` — 我希望被 Spring 管理。
- `@Autowired` — 我需要 Spring 提供其他 bean。

**一个负责声明 bean，另一个负责声明 dependency。**

------

**@Autowired 的三种使用方式**

作者在这一节介绍了三种方式。

| Section | 方式                  | Annotation 放置的位置 |
| ------- | --------------------- | --------------------- |
| 3.2.1   | Field Injection       | Field                 |
| 3.2.2   | Constructor Injection | Constructor           |
| 3.2.3   | Setter Injection      | Setter method         |

这三种方式的最终目的完全一样，都是让 Spring 将 `Parrot` bean 的 reference 提供给 `Person`。

最大的区别在于：

**Spring 在什么时候，以及通过什么方式，将 dependency 交给 object。**

------

### **3.2.1 Using @Autowired to inject the values through the class fields**

**Field Injection**

这是三种方式中代码最少、最容易理解的一种。

对应书中的项目 `sq-ch3-ex4`。

**Step 1 — 定义 Parrot class**

```
@Component
public class Parrot {

    private String name = "Koko";

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    @Override
    public String toString() {
        return "Parrot : " + name;
    }
}
```

这里作者使用了上一章学习的 stereotype annotation `@Component`。

当 Spring 扫描到这个 class，就会注册相应的 bean definition，并在创建 bean 时实例化 `Parrot`。

注意这里已经直接给 `name` 设置了初始值：

```
private String name = "Koko";
```

因此，我们不需要像上一节一样，在 `ProjectConfig` 中调用 `setName()`。

**Step 2 — 定义 Person class**

```
@Component
public class Person {

    private String name = "Ella";

    @Autowired
    private Parrot parrot;

    public String getName() {
        return name;
    }

    public Parrot getParrot() {
        return parrot;
    }
}
```

整段代码最重要的地方就是：

```
@Autowired
private Parrot parrot;
```

我们没有写：

```
private Parrot parrot = new Parrot();
```

也没有手动调用：

```
person.setParrot(parrot);
```

甚至连 `setParrot()` method 都不需要提供。

Spring 会自动完成赋值。

这就是为什么它叫 **Field Injection**，因为 Spring 直接将 dependency 注入 object 的 field。

**Step 3 — 定义 ProjectConfig**

```
@Configuration
@ComponentScan(basePackages = "beans")
public class ProjectConfig {
}
```

假设我们的项目结构如下：

```
src/main/java
├── beans
│   ├── Person.java
│   └── Parrot.java
├── config
│   └── ProjectConfig.java
└── main
    └── Main.java
```

`@ComponentScan` 告诉 Spring 去 `beans` package 中寻找 components。

Spring 会发现：

```
@Component
public class Person
```

以及：

```
@Component
public class Parrot
```

因此，这两个 classes 都会被注册为 beans。

注意现在的 `ProjectConfig` 有多简单。

我们甚至不需要在里面定义任何 `@Bean` method。

**Step 4 — 启动 Spring context**

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        Person p = context.getBean(Person.class);

        System.out.println("Person's name: " + p.getName());

        System.out.println("Person's parrot: " + p.getParrot());
    }
}
```

Output：

```
Person's name: Ella
Person's parrot: Parrot : Koko
```

这说明 Spring 成功建立了两个 beans 之间的关系。

------

**Under the hood — Spring 到底做了什么？**

我认为这是这一节最值得理解的部分。

因为如果只记住 `@Autowired` 的用法，Spring 对你来说仍然是一个 black box。

让我们暂时站在 Spring 的角度思考。

当执行：

```
var context =
    new AnnotationConfigApplicationContext(ProjectConfig.class);
```

Spring 大致会经历以下过程。

```mermaid

flowchart TD
    A["Create ApplicationContext"] --> B["Read ProjectConfig"]
    B --> C["Process @ComponentScan"]
    C --> D["Register Person and Parrot bean definitions"]
    D --> E["Create Person instance"]
    E --> F["Process @Autowired field"]
    F --> G["Resolve dependency by type: Parrot"]
    G --> H{"Parrot bean already created?"}
    H -->|Yes| I["Get existing bean"]
    H -->|No| J["Create Parrot bean"]
    I --> K["Inject Parrot reference into Person"]
    J --> K
    K --> L["Complete Person initialization"]

```

这是其中一种可能的创建顺序，Spring 也可能先创建 `Parrot`。

我们用普通 Java 代码模拟一下 Spring 所做的事情。

**第一步：创建 object**

```
Person person = new Person();
Parrot parrot = new Parrot();
```

此时，两个 objects 已经存在，但是还没有建立关系。

| Object | Field  | Value    |
| ------ | ------ | -------- |
| Person | name   | `"Ella"` |
| Person | parrot | `null`   |
| Parrot | name   | `"Koko"` |

**第二步：发现 @Autowired**

Spring 检查 `Person` class，发现：

```
@Autowired
private Parrot parrot;
```

Spring 根据 field 的 type，寻找符合条件的 bean。

在这个例子中，只有一个 `Parrot` bean，因此 Spring 可以直接选中它。

**第三步：将 reference 赋值给 field**

逻辑上相当于：

```
person.parrot = parrot;
```

但是，等一下。

**`parrot` 明明是 private，Spring 为什么可以直接访问它？**

这就涉及 Java 的另一个重要机制。

**Java Reflection**

Java Reflection 允许程序在 runtime 检查 class 的结构，例如：

- 有哪些 fields
- 有哪些 methods
- 有哪些 constructors
- 有哪些 annotations
- Field 的 type 是什么

在访问权限允许的情况下，还可以直接操作 private fields。

Spring 的 Field Injection 可以简化理解为下面的代码：

```
Person person = new Person();
Parrot parrot = new Parrot();

// 获取 Person 的 parrot field
Field field = Person.class.getDeclaredField("parrot");

// 允许访问 private field
field.setAccessible(true);

// 将 parrot object 的 reference 赋值进去
field.set(person, parrot);
```

当然，Spring 内部真正的实现更加复杂。

其中一个负责处理 `@Autowired` 的核心 class 叫做：

```
AutowiredAnnotationBeanPostProcessor
```

它会参与 bean 的创建过程，处理 constructor、field 和 method 上的 `@Autowired`。

所以，annotation 本身并不会执行任何赋值操作。

**Annotation 是 metadata，Spring 读取这些 metadata，然后执行相应的逻辑。**

这也是理解各种 Java framework 的一个重要思维方式。

------

**Spring 注入的是同一个 object 吗？**

是的，在这个例子中，Spring 默认使用 singleton scope。

我们可以通过以下代码验证：

```
Person person = context.getBean(Person.class);

Parrot parrot = context.getBean(Parrot.class);

System.out.println(person.getParrot() == parrot);
```

Output：

```
true
```

这里我们使用 `==`，因为我们想检查两个 references 是否指向同一个 object。

```mermaid

flowchart TD
    subgraph Context["Spring Context"]
        A["Person bean<br/>name = Ella"] 
        B["Parrot bean<br/>name = Koko"]
        A -->|"parrot reference"| B
    end

    C["context.getBean(Parrot.class)"] --> B
    D["person.getParrot()"] --> B

```

Spring 没有复制一份新的 Koko 给 Ella。

它只是将同一个 object 的 reference 提供给 Ella。

------

**为什么作者不推荐在 production code 使用 Field Injection？**

Field Injection 看起来非常简洁。

```
@Autowired
private Parrot parrot;
```

为什么作者反而不推荐呢？

因为随着项目规模扩大，我们需要考虑的不只有代码长度，还有：

- Maintainability
- Testability
- Object 的初始化状态
- Dependency 是否容易被识别
- Dependency 是否可以被意外修改

作者主要提出了两个问题。

**问题一：无法正常使用 final field**

假设我们希望 `Person` 在创建完成之后，不能再更换它所持有的 `Parrot` reference。

于是我们尝试：

```
@Component
public class Person {

    @Autowired
    private final Parrot parrot;
}
```

这段代码无法通过 compilation。

为什么？

因为 Java 要求一个没有初始值的 instance `final` field，必须在 constructor 正常执行结束之前完成赋值。

但是 Field Injection 的执行顺序却是：

```mermaid

flowchart TD
    A["Allocate Person object"]
    A --> B["Execute Person constructor"]
    B --> C["Constructor finishes"]
    C --> D["Spring processes @Autowired"]
    D --> E["Assign Parrot reference"]

```

Spring 准备进行 Field Injection 时，constructor 已经执行完毕了。

而 Java compiler 在 compilation 阶段就已经发现 `final` field 没有被正确初始化，因此直接拒绝编译。

这里涉及两个不同阶段：

| 阶段         | 发生的事情                                      |
| ------------ | ----------------------------------------------- |
| Compile time | Java compiler 检查 `final` field 是否正确初始化 |
| Runtime      | Spring 通过 Reflection 执行 Field Injection     |

Spring 的 Runtime 行为无法解决 Java compiler 在 Compile time 发现的问题。

------

**问题二：不方便进行 Unit Testing**

假设我们现在不启动 Spring，只想测试 `Person` class 本身。

```
Person person = new Person();

System.out.println(person.getParrot());
```

Output：

```
null
```

为什么？

因为这个 object 是我们自己通过 `new` 创建的。

Spring 并没有参与它的创建，也没有为它处理 `@Autowired`。

假设 `Person` 有下面这个 method：

```
public void introduceParrot() {
    System.out.println(parrot.getName());
}
```

现在执行：

```
Person person = new Person();

person.introduceParrot();
```

就会出现：

```
NullPointerException
```

如果我们想手动提供 dependency：

```
Parrot parrot = new Parrot();

Person person = new Person();
person.parrot = parrot;
```

又因为 `parrot` 是 private，无法直接赋值。

我们可能需要：

- 额外提供 setter。
- 使用 Reflection。
- 使用 testing framework 帮忙注入。
- 启动 Spring context。

这些都会增加测试的复杂度。

**更深层的问题：Hidden Dependencies**

观察下面的代码：

```
Person person = new Person();
```

从这行代码来看，你会认为创建一个 `Person` 不需要任何其他 object。

实际上，`Person` 的某些行为却依赖 `Parrot`。

这种 dependency 被隐藏在 class 内部，调用者很容易忽略它。

这也是 Field Injection 在大型项目中的一个设计缺点。

------

### **3.2.2 Using @Autowired to inject the values through the constructor**

**Constructor Injection ⭐**

这是作者最推荐的方式，也是你以后编写 Java backend 项目时，应该优先掌握的方式。

对应书中的项目 `sq-ch3-ex5`。

**为什么想到使用 Constructor？**

我们先回到 Java 最基本的知识。

Constructor 原本是用来做什么的？

它的其中一个重要职责，就是在 object 创建时，完成必要的初始化工作。

例如：

```
public class Person {

    private final Parrot parrot;

    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

如果我们要创建 `Person`，就必须提供一个参数。

```
Parrot parrot = new Parrot();

Person person = new Person(parrot);
```

既然 constructor 本来就可以接收 dependency，那么为什么不直接让 Spring 调用 constructor 时提供 dependency 呢？

这就是 Constructor Injection 的基本思想。

------

**修改 Person class**

```
@Component
public class Person {

    private String name = "Ella";

    private final Parrot parrot;

    @Autowired
    public Person(Parrot parrot) {
        this.parrot = parrot;
    }

    public String getName() {
        return name;
    }

    public Parrot getParrot() {
        return parrot;
    }
}
```

注意 `@Autowired` 的位置发生了变化。

之前是：

```
@Autowired
private Parrot parrot;
```

现在是：

```
@Autowired
public Person(Parrot parrot) {
    this.parrot = parrot;
}
```

这里是在告诉 Spring：

> 当你需要创建 Person bean 时，请使用这个 constructor，并帮我提供它所需要的参数。

其他 classes 完全不需要修改。

包括：

- `Parrot.java`
- `ProjectConfig.java`
- `Main.java`

最终的 Output 也完全相同。

```
Person's name: Ella
Person's parrot: Parrot : Koko
```

------

**Under the hood — Constructor Injection 的执行过程**

当 Spring 准备创建 `Person` 时，它发现 constructor 需要一个 `Parrot`。

```
public Person(Parrot parrot)
```

因此，它必须先取得一个合适的 `Parrot` bean，才能调用这个 constructor。

```mermaid

flowchart TD
    A["Spring needs to create Person bean"]
    A --> B["Inspect Person constructor"]
    B --> C["Discover required parameter: Parrot"]
    C --> D["Resolve Parrot bean"]
    D --> E["Call new Person(parrot)"]
    E --> F["this.parrot = parrot"]
    F --> G["Person instance created with dependency"]

```

用普通 Java 代码模拟：

```
Parrot parrot = new Parrot();

Person person = new Person(parrot);
```

是不是非常熟悉？

这就是普通 Java 的 object 初始化方式。

Spring 帮我们负责寻找、创建和提供这些 dependencies。

而赋值操作：

```
this.parrot = parrot;
```

仍然由我们自己编写的 constructor 完成。

------

**Field Injection 和 Constructor Injection 的本质区别**

这是你一定要理解的地方。

**Field Injection**

```
Person person = new Person();

// Object 已经创建完成
// Spring 随后进行 Field Injection
field.set(person, parrot);
```

**Constructor Injection**

```
// 先取得 dependency
Parrot parrot = ...;

// 创建 object 的同时提供 dependency
Person person = new Person(parrot);

```

```mermaid
flowchart TD
    subgraph Field["Field Injection"]
        A1["Create Person"] --> A2["Constructor finishes"]
        A2 --> A3["parrot is null"]
        A3 --> A4["Inject Parrot"]
        A4 --> A5["Dependency available"]
    end
```

```mermaid
flowchart TD

    subgraph Constructor["Constructor Injection"]
        B1["Resolve Parrot"] --> B2["Call Person constructor"]
        B2 --> B3["Assign Parrot"]
        B3 --> B4["Constructor finishes"]
        B4 --> B5["Dependency available"]
    end
```



|                                     | Field Injection    | Constructor Injection      |
| ----------------------------------- | ------------------ | -------------------------- |
| Dependency 提供时间                 | Constructor 执行后 | Constructor 执行时         |
| 谁负责 field 赋值                   | Spring             | Constructor 内的 Java 代码 |
| Constructor 内能否使用该 dependency | 通常不能           | 可以                       |
| 支持 `final` field                  | ❌                  | ✅                          |
| 手动创建 object                     | 较麻烦             | 容易                       |

这也会产生一个很实际的问题。

**Field Injection**

```
@Component
public class Person {

    @Autowired
    private Parrot parrot;

    public Person() {
        System.out.println(parrot);
    }
}
```

Output：

```
null
```

因为 Spring 还没有执行 Field Injection。

**Constructor Injection**

```
@Component
public class Person {

    private final Parrot parrot;

    @Autowired
    public Person(Parrot parrot) {

        this.parrot = parrot;

        System.out.println(this.parrot);
    }
}
```

Output：

```
Parrot : Koko
```

因为 Spring 在调用 constructor 时，就已经提供了 dependency。

------

**为什么推荐 Constructor Injection？**

**可以使用 final**

```
private final Parrot parrot;
```

在 constructor 中赋值：

```
public Person(Parrot parrot) {
    this.parrot = parrot;
}
```

之后就不能再通过普通 Java 代码重新赋值。

```
public void changeParrot(Parrot anotherParrot) {

    this.parrot = anotherParrot; // Compilation Error
}
```

这可以防止 dependency 被意外替换。

不过，你需要注意一个 Java 基础知识。

**`final` reference 并不代表 object 本身是 immutable。**

例如：

```
this.parrot = new Parrot(); // ❌
```

但是：

```
this.parrot.setName("Miki"); // ✅
```

`final` 限制的是 reference 的重新赋值，object 内部的状态仍然可能被修改。

------

**更容易进行 Unit Testing**

假设我们想测试 `Person`。

```
Parrot parrot = new Parrot();

parrot.setName("Test Parrot");

Person person = new Person(parrot);

System.out.println(person.getParrot().getName());
```

Output：

```
Test Parrot
```

整个过程：

- 不需要启动 Spring context。
- 不需要 Reflection。
- 不需要额外提供 setter。
- 可以自由决定传入哪个 dependency。

以后当你学习 Mockito 时，也可以直接传入 mock object。

```
Parrot mockParrot = mock(Parrot.class);

Person person = new Person(mockParrot);
```

这让我们可以独立测试某一个 class 的行为。

------

**Dependency 更加明确**

比较下面两个 constructors。

**Field Injection**

```
public Person() {
}
```

**Constructor Injection**

```
public Person(Parrot parrot) {
    this.parrot = parrot;
}
```

直接阅读第二个 constructor，你就能知道：

> 创建 Person 需要提供一个 Parrot。

在一个大型项目中，这一点非常重要。

例如：

```
public OrderService(
    OrderRepository orderRepository,
    PaymentService paymentService,
    InventoryService inventoryService
) {
    this.orderRepository = orderRepository;
    this.paymentService = paymentService;
    this.inventoryService = inventoryService;
}
```

你甚至不需要阅读整个 class，就可以知道 `OrderService` 依赖哪些 components。

如果某一天你发现一个 constructor 需要十几个 dependencies，这也可能提醒你，这个 class 承担了过多的职责。

------

**可以在创建 object 时检查 dependency**

Constructor Injection 还允许我们在初始化时对 dependency 进行检查。

```
public Person(Parrot parrot) {
    this.parrot = Objects.requireNonNull(parrot);
}
```

如果有人手动执行：

```
Person person = new Person(null);
```

就会立即出现异常。

这是一种 **Fail Fast** 的设计思想。

尽早发现错误，避免一个缺少必要 dependency 的 object 在程序中继续运行。

注意，单独使用 Constructor Injection 并不能阻止调用者显式传入 `null`，因此这里使用了 `Objects.requireNonNull()`。

------

**为什么有些 Spring 项目没有写 @Autowired？**

书中第 65 页有一个非常重要的 Note。

从 **Spring 4.3** 开始，如果一个 class 只有一个 constructor，那么可以省略 `@Autowired`。

例如：

```
@Component
public class Person {

    private final Parrot parrot;

    @Autowired
    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

可以简化为：

```
@Component
public class Person {

    private final Parrot parrot;

    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

两者在这个例子中的效果完全一样。

**为什么可以省略？**

假设你是 Spring。

现在你需要创建一个 `Person` object，而这个 class 只有一个 constructor：

```
public Person(Parrot parrot)
```

你还有其他 constructor 可以选择吗？

没有。

既然只有一个选择，Spring 就可以自动使用这个 constructor，并解析它所需要的 dependencies。

因此，`@Autowired` 可以省略。

**如果有多个 constructors 呢？**

```
@Component
public class Person {

    private Parrot parrot;

    public Person() {
    }

    @Autowired
    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

此时，`@Autowired` 明确告诉 Spring 应该使用第二个 constructor。

如果在这个例子中移除 `@Autowired`，Spring 通常会使用 no-argument constructor，导致 `parrot` 没有被注入。

所以你可以先记住：

- 只有一个 constructor，可以省略 `@Autowired`。
- 有多个 constructors，建议明确指定希望 Spring 使用的 constructor。

------

### **3.2.3 Using dependency injection through the setter**

**Setter Injection**

这是第三种方式。

对应书中的项目 `sq-ch3-ex6`。

```
@Component
public class Person {

    private String name = "Ella";

    private Parrot parrot;

    @Autowired
    public void setParrot(Parrot parrot) {
        this.parrot = parrot;
    }

    public String getName() {
        return name;
    }

    public Parrot getParrot() {
        return parrot;
    }
}
```

这一次，`@Autowired` 被放在 setter method 上。

```
@Autowired
public void setParrot(Parrot parrot) {
    this.parrot = parrot;
}
```

Spring 会在创建 `Person` object 之后，自动调用这个 method，并提供合适的 `Parrot` bean 作为参数。

逻辑上相当于：

```
Parrot parrot = new Parrot();

Person person = new Person();

person.setParrot(parrot);

```

```mermaid
flowchart TD
    A["Create Person instance"]
    A --> B["Constructor finishes"]
    B --> C["Discover @Autowired setter"]
    C --> D["Resolve Parrot bean"]
    D --> E["Call person.setParrot(parrot)"]
    E --> F["this.parrot = parrot"]
    F --> G["Dependency available"]
```

最终 Output 依然相同：

```
Person's name: Ella
Person's parrot: Parrot : Koko
```

**Setter Injection 有什么缺点？**

**缺点一：无法正常使用 final**

因为 setter 是在 constructor 执行完成之后才调用的。

```
private final Parrot parrot;

public void setParrot(Parrot parrot) {
    this.parrot = parrot; // Compilation Error
}
```

**缺点二：Dependency 可能被替换**

```
Person person = context.getBean(Person.class);

person.setParrot(new Parrot());
```

如果 setter 是 public，其他代码就可以随时替换这个 dependency。

**缺点三：可能出现初始化不完整的 object**

```
Person person = new Person();

// 此时 parrot 仍然是 null

person.setParrot(parrot);
```

调用者需要记得在创建 object 之后，再调用 setter。

如果忘记了，就可能产生错误。

不过，相比 Field Injection，Setter Injection 至少允许我们在 Unit Testing 时直接调用 setter 来提供 dependency。

**Setter Injection 什么时候有用？**

虽然作者不推荐将它作为默认方案，但它仍然有合理的使用场景，例如 optional dependency。

假设一个 `Person` 可以没有 `Parrot`。

```
@Component
public class Person {

    private Parrot parrot;

    @Autowired(required = false)
    public void setParrot(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

如果 Spring context 中存在合适的 `Parrot` bean，Spring 就调用 setter。

如果不存在，Spring 可以跳过这个 setter，`parrot` 保持原来的值。

注意，Setter Injection 本身不会自动让 dependency 变成 optional。

默认情况下：

```
@Autowired
```

相当于：

```
@Autowired(required = true)
```

通常可以按照以下原则来选择：

| Dependency                    | 建议使用                  |
| ----------------------------- | ------------------------- |
| Required dependency           | Constructor Injection     |
| Optional dependency           | 可以考虑 Setter Injection |
| 需要后续重新配置的 dependency | 可以考虑 Setter Injection |

------

### **3.2.4 三种 Injection 方式完整对比**

**代码对比**

**Field Injection**

```
@Component
public class Person {

    @Autowired
    private Parrot parrot;
}
```

**Constructor Injection ⭐**

```
@Component
public class Person {

    private final Parrot parrot;

    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

**Setter Injection**

```
@Component
public class Person {

    private Parrot parrot;

    @Autowired
    public void setParrot(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

**机制对比**

| 特性                    | Field                 | Constructor      | Setter        |
| ----------------------- | --------------------- | ---------------- | ------------- |
| Injection 位置          | Field                 | Constructor      | Setter        |
| Injection 时间          | Object 创建后         | Object 创建时    | Object 创建后 |
| 支持 `final`            | ❌                     | ✅                | ❌             |
| Dependency 明确程度     | 较低                  | 高               | 中等          |
| 手动提供 dependency     | 较困难                | 容易             | 容易          |
| Unit Testing            | 较困难                | 容易             | 较容易        |
| 代码简洁程度            | 高                    | 中等             | 中等          |
| 防止意外替换 dependency | 较弱                  | 强，配合 `final` | 较弱          |
| 作者推荐程度            | 不推荐用于 production | 最推荐           | 较少使用      |

------

### **3.2.5 联系实际的 Spring Boot 项目**

你之前学习 Spring Boot 时，应该经常看到这样的代码。

```
@RestController
public class UserController {

    @Autowired
    private UserService userService;
}
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;
}
@Repository
public class UserRepository {
}
```

现在你应该能够理解它们背后的工作原理了。

`@RestController`、`@Service` 和 `@Repository` 都可以通过 component scanning 被 Spring 发现。

Spring 创建这些 beans，然后通过 `@Autowired` 建立它们之间的关系。

```mermaid

flowchart TD
    subgraph Context["Spring ApplicationContext"]
        A["UserController bean<br/>@RestController"]
        B["UserService bean<br/>@Service"]
        C["UserRepository bean<br/>@Repository"]

        A -->|"Dependency Injection"| B
        B -->|"Dependency Injection"| C
    end

    D["HTTP Request"] --> A
    C --> E[("Database")]

```

按照这一节作者推荐的方式，我们可以将它改写为 Constructor Injection。

```
@RestController
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }
}
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
@Repository
public class UserRepository {
}
```

你会发现，整个项目甚至没有出现任何一个 `@Autowired`。

但是 Dependency Injection 依然正常工作。

Spring 在创建这些 objects 时，逻辑上相当于执行：

```
UserRepository userRepository = new UserRepository();

UserService userService =
    new UserService(userRepository);

UserController userController =
    new UserController(userService);
```

这就是 Spring 一直以来在背后帮你完成的事情。

------

### **3.2.6 进一步理解：Spring 如何知道应该注入哪一个 bean？**

当 Spring 看到：

```
@Autowired
private Parrot parrot;
```

它首先根据什么寻找 bean？

主要是 **Type**。

这里的 type 是：

```
Parrot
```

在暂时不考虑 `@Primary`、`@Qualifier` 等其他选择条件的情况下，会出现三种情况。

| Spring context 中符合条件的 bean 数量 | 结果                                                         |
| ------------------------------------- | ------------------------------------------------------------ |
| 0                                     | 默认情况下出现 `NoSuchBeanDefinitionException`，通常被包装在 `UnsatisfiedDependencyException` 中 |
| 1                                     | 成功注入                                                     |
| 多个                                  | Spring 尝试进一步选择，如果仍无法确定则出现 `NoUniqueBeanDefinitionException` |

例如：

```
@Bean
public Parrot parrot1() {
    return new Parrot("Koko");
}

@Bean
public Parrot parrot2() {
    return new Parrot("Miki");
}
```

假设我们已经为 `Parrot` 提供接收 name 的 constructor。

现在：

```
@Autowired
private Parrot parrot;
```

Spring 就面临一个问题。

究竟应该提供 Koko 还是 Miki？

这也是为什么后面我们需要学习 `@Primary` 和 `@Qualifier`。

作者会在 Section 3.4 进一步讨论这个问题。

------

### **3.2.7 这一节和前面章节的知识关系**

让我们回顾一下作者到目前为止的教学路线。

```mermaid

flowchart TD
    A["Chapter 2<br/>Spring Context"]
    A --> B["How to register beans?"]

    B --> C["@Bean"]
    B --> D["@Component + @ComponentScan"]
    B --> E["Programmatic registration"]

    C --> F["Chapter 3<br/>Wiring beans"]
    D --> F
    E --> F

    F --> G["3.1 Configuration class"]
    F --> H["3.2 @Autowired"]

    G --> I["Calling @Bean methods"]
    G --> J["@Bean method parameters"]

    H --> K["Field Injection"]
    H --> L["Constructor Injection"]
    H --> M["Setter Injection"]

```

Chapter 2 解决的问题是：

> 如何让 Spring 创建和管理 objects？

Chapter 3 解决的问题是：

> 当这些 objects 需要互相协作时，如何让 Spring 帮它们建立关系？

而 Section 3.1 和 3.2 的主要区别是：

|                        | Section 3.1                             | Section 3.2                                |
| ---------------------- | --------------------------------------- | ------------------------------------------ |
| 在哪里描述关系         | Configuration class                     | 需要 dependency 的 class 内部              |
| 主要使用方式           | `@Bean` methods                         | `@Autowired`                               |
| 是否需要修改目标 class | 通常不需要                              | 需要能够修改相应源码或使用已有 constructor |
| 适合场景               | Third-party library、需要自定义创建逻辑 | 自己编写的 application components          |

这两种方式也可以混合使用。例如通过 `@Bean` 注册一个 third-party object，再通过 Constructor Injection 将它提供给自己的 `Service`。

------

### **3.2.8 Summary — 这一节你真正需要记住的知识**

`@Autowired` 的核心作用是让 Spring 自动解析并提供 dependency。

三种方式可以分别理解为：

```
// Field Injection
// Spring 创建 object，然后直接赋值给 field
field.set(person, parrot);
// Constructor Injection
// Spring 创建 object 时传入 dependency
new Person(parrot);
// Setter Injection
// Spring 创建 object 后调用 setter
person.setParrot(parrot);
```

以后你自己编写 Spring Boot 项目时，建议默认使用以下形式：

```
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
```

最后，希望你能够建立一个重要的认知：

**Dependency Injection 本身并不是 Spring 独有的技术。**

即使完全没有 Spring，我们也可以这样做：

```
Parrot parrot = new Parrot();

Person person = new Person(parrot);
```

这已经是 Dependency Injection 了。

因为 `Person` 所需要的 dependency 是由外部提供的。

Spring 的价值在于，它将原本需要开发者手动完成的 object 创建、dependency 解析、object 之间的连接以及 lifecycle 管理等工作自动化了。

这也正是 **Inversion of Control (IoC)** 在这里的具体体现。

## **3.3 Dealing with circular dependencies**

在上一节 **3.2 Using the @Autowired annotation to inject beans**，我们学习了如何让 Spring 自动帮我们建立 objects 之间的关系，也就是 Dependency Injection (DI)。

但是，当我们把创建 objects 的工作交给 Spring 后，有一种情况会让 Spring 陷入困境。

这就是本节要讨论的 **Circular Dependency（循环依赖）**。

------

### **3.3.1 先从最基本的 Java 开始理解**

暂时忘记 Spring、`@Autowired` 和 IoC Container。

假设我们有两个 classes，分别是 `Person` 和 `Parrot`。

```
public class Parrot {

    private String name = "Koko";

}
public class Person {

    private final Parrot parrot;

    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

现在我们想创建一个 `Person` object。

```
public static void main(String[] args) {

    Parrot parrot = new Parrot();

    Person person = new Person(parrot);

}
```

非常简单。

因为 `Person` 的 constructor 需要一个 `Parrot` object，所以我们先创建 `Parrot`，然后才创建 `Person`。

```mermaid

flowchart TD
    A["new Parrot()"]
    B["Parrot object"]
    C["new Person(parrot)"]
    D["Person object"]

    A --> B
    B --> C
    C --> D

```

这里存在一个很重要的概念。

**Dependency 决定了 object 的创建顺序。**

| Object | Dependency | Creation Order |
| ------ | ---------- | -------------- |
| Parrot | 无         | 1              |
| Person | Parrot     | 2              |

------

### **3.3.2 如果 Parrot 也需要 Person 呢？**

现在我们增加一个需求。

- `Person` 需要知道自己养了哪一只 `Parrot`。
- `Parrot` 也需要知道自己的主人是哪一个 `Person`。

于是我们修改代码。

**Person.java**

```
public class Person {

    private final Parrot parrot;

    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

**Parrot.java**

```
public class Parrot {

    private final Person person;

    public Parrot(Person person) {
        this.person = person;
    }
}
```

看起来非常符合现实世界的逻辑，对吧？

但是，现在请尝试在 `main()` 里面创建这两个 objects。

**尝试一：先创建 Person**

```
public static void main(String[] args) {

    Person person = new Person(???);

}
```

我们需要传入一个 `Parrot` object。

但是 `Parrot` 还没有创建。

好吧，那我们先创建 `Parrot`。

**尝试二：先创建 Parrot**

```
public static void main(String[] args) {

    Parrot parrot = new Parrot(???);

}
```

我们需要传入一个 `Person` object。

但是 `Person` 也还没有创建！

**问题出现了**

```mermaid

flowchart LR
    A["Person"]
    B["Parrot"]

    A -->|"需要 Parrot 才能创建"| B
    B -->|"需要 Person 才能创建"| A

```

| 想创建的 Object | 必须先拥有 | 目前状态 |
| --------------- | ---------- | -------- |
| Person          | Parrot     | 尚未创建 |
| Parrot          | Person     | 尚未创建 |

这就像经典的先有鸡还是先有蛋的问题。

在要求两个 constructor 都必须获得有效 dependency 的情况下，我们找不到一个合法的创建顺序。

这就是 **Circular Dependency**。

你会发现，即使完全没有使用 Spring，这个问题依然存在。

它本身就是一个 Object-Oriented Design 问题。

------

### **3.3.3 当我们把这个问题交给 Spring**

回到书本第 66–67 页，作者使用了 `sq-ch3-ex7` 这个项目来演示。

**Person.java**

```
@Component
public class Person {

    private final Parrot parrot;

    @Autowired
    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

**Parrot.java**

```
@Component
public class Parrot {

    private String name = "Koko";

    private final Person person;

    @Autowired
    public Parrot(Person person) {
        this.person = person;
    }
}
```

我们先复习一下这些 annotations 的作用。

| Annotation   | 作用                                                         |
| ------------ | ------------------------------------------------------------ |
| `@Component` | 让 Spring 通过 Component Scanning 发现这个 class，并将它注册为 bean definition |
| `@Autowired` | 告诉 Spring 使用这个 constructor，并提供它所需要的 dependencies |

现在我们启动 Spring Context。

```
var context =
    new AnnotationConfigApplicationContext(
        ProjectConfig.class
    );
```

接下来会发生什么事情？

------

### **3.3.4 Spring 内部发生了什么？**

这里对应书本的 **Figure 3.11**。

我们站在 Spring 的角度，一步一步看看整个过程。

**Step 1：发现两个 beans**

Spring 通过 Component Scanning 发现了两个 classes。

| Bean Name | Class  | Instance |
| --------- | ------ | -------- |
| person    | Person | 尚未创建 |
| parrot    | Parrot | 尚未创建 |

注意，Spring 已经知道应该创建哪些 beans，但此时不代表它已经创建了对应的 objects。

这也是 **Bean Definition** 和 **Bean Instance** 的区别。

- **Bean Definition**：描述如何创建 bean 的 metadata。
- **Bean Instance**：实际创建出来的 Java object。

**Step 2：Spring 尝试创建 Parrot**

Spring 检查 `Parrot` 的 constructor。

```
@Autowired
public Parrot(Person person) {
    this.person = person;
}
```

Spring 发现：

> 我需要一个 Person bean，才能调用这个 constructor。

于是 Spring 暂时放下 `Parrot`，先去获取 `Person`。

**Step 3：Spring 尝试创建 Person**

Spring 检查 `Person` 的 constructor。

```
@Autowired
public Person(Parrot parrot) {
    this.parrot = parrot;
}
```

Spring 又发现：

> 我需要一个 Parrot bean，才能调用这个 constructor。

于是 Spring 回去获取 `Parrot`。

**Step 4：Spring 发现 Circular Dependency**

但是 `Parrot` 正处于创建过程中，而且它的 constructor 甚至还没有被调用。

Spring 无法提供这个 object。

```mermaid

sequenceDiagram
    participant S as Spring Container
    participant P as Parrot
    participant H as Person

    S->>P: 准备创建 Parrot
    Note over S,P: Constructor 需要 Person

    S->>H: 准备创建 Person
    Note over S,H: Constructor 需要 Parrot

    S->>P: 再次请求 Parrot
    Note over S,P: Parrot 正在创建中，尚无 instance

    S->>S: 检测到 Circular Dependency
    S->>S: Throw Exception

```

整个过程中，bean 的状态可以理解为：

| Step | Parrot     | Person     |
| ---- | ---------- | ---------- |
| 1    | 尚未创建   | 尚未创建   |
| 2    | 创建中     | 尚未创建   |
| 3    | 创建中     | 创建中     |
| 4    | ❌ 无法继续 | ❌ 无法继续 |

作者在这里使用了 **Deadlock** 这个词来描述这种互相等待的困境。

严格来说，这里属于 object creation 逻辑上的僵局，不需要涉及 Java Multithreading 中的 Thread Deadlock。Spring 会检测到问题并抛出 exception。

![CleanShot 2026-12-19 at 8.48.33 PM](./assets/CleanShot%202026-12-19%20at%208.48.33%20PM.png)

------

### **3.3.5 Spring 会抛出什么 Exception？**

书本中展示了以下 exception。

```
Caused by:
org.springframework.beans.factory.BeanCurrentlyInCreationException:
Error creating bean with name 'parrot':
Requested bean is currently in creation:
Is there an unresolvable circular reference?
```

我们逐句理解。

| Exception Message                              | 含义                                     |
| ---------------------------------------------- | ---------------------------------------- |
| `BeanCurrentlyInCreationException`             | 请求的 bean 正在创建过程中               |
| `Error creating bean with name 'parrot'`       | 创建 `parrot` bean 时出现问题            |
| `Requested bean is currently in creation`      | Spring 再次请求了一个尚未完成创建的 bean |
| `Is there an unresolvable circular reference?` | 是否存在无法解决的 Circular Dependency？ |

以后当你在实际开发中看到这个 exception，就应该检查相关 beans 之间的 dependency 关系。

尤其是 constructor 中注入了哪些 beans。

------

### **3.3.6 Circular Dependency 一定只涉及两个 beans 吗？**

当然不一定。

这也是为什么作者说，几乎每个 Spring Developer 都曾经不小心制造过 Circular Dependency。

因为在真实项目中，它可能隐藏得非常深。

**Direct Circular Dependency**

```mermaid

flowchart LR
    A["UserService"]
    B["OrderService"]

    A --> B
    B --> A

```

**Indirect Circular Dependency**

```mermaid

flowchart TD
    A["UserService"]
    B["OrderService"]
    C["PaymentService"]
    D["NotificationService"]

    A --> B
    B --> C
    C --> D
    D --> A

```

假设你正在开发一个 E-Commerce System。

| Service             | 需要的 Dependency   | 原因             |
| ------------------- | ------------------- | ---------------- |
| UserService         | OrderService        | 查询用户的订单   |
| OrderService        | PaymentService      | 处理付款         |
| PaymentService      | NotificationService | 发送付款成功通知 |
| NotificationService | UserService         | 获取用户的 Email |

每一个需求单独看起来都很合理。

但是放在一起就形成了一个循环。

这也是为什么一个 developer 可能在完全没有意识到的情况下引入 Circular Dependency。

------

### **3.3.7 如何解决 Circular Dependency？**

作者在这一节给出的核心建议是 **Redesign your classes**。

重新思考每个 class 的职责，以及它是否真的需要依赖另一个 class。

**方法一：移除不必要的 Dependency**

回到书本的例子。

我们可以思考一个问题。

> Parrot 在被创建的那一刻，就一定需要知道自己的主人是谁吗？

现实中，一只鹦鹉可以先出生，之后才被某个人领养。

那么它的创建就不需要依赖 `Person`。

```
@Component
public class Parrot {

    private String name = "Koko";

}
@Component
public class Person {

    private final Parrot parrot;

    @Autowired
    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

现在 dependency 变成了单向。

```mermaid

flowchart LR
    A["Person"] -->|"depends on"| B["Parrot"]

```

Spring 可以先创建 `Parrot`，然后创建 `Person`。

问题解决。

当然，这种方案的前提是业务允许移除反向 reference。

**方法二：将共同的业务逻辑提取到第三个 Class**

这是实际 Backend Development 中非常值得掌握的一种解决方式。

假设我们有以下设计。

```mermaid

flowchart LR
    A["UserService"]
    B["OrderService"]

    A -->|"查询用户订单"| B
    B -->|"查询用户资料"| A

```

我们可以将查询用户资料的逻辑独立出来，放到 `UserQueryService`。

``` mermaid

flowchart TD
    A["UserService"]
    B["OrderService"]
    C["UserQueryService"]
    D["UserRepository"]

    A --> B
    A --> C
    B --> C
    C --> D

```

现在每个 class 的职责更加清晰。

| Class            | Responsibility   |
| ---------------- | ---------------- |
| UserService      | 处理用户相关业务 |
| OrderService     | 处理订单相关业务 |
| UserQueryService | 负责查询用户资料 |
| UserRepository   | 访问 Database    |

Spring 也可以找到合法的创建顺序。

1. UserRepository
2. UserQueryService
3. OrderService
4. UserService

这个过程叫做 **Refactoring**。

它也体现了 Software Engineering 中的 **Single Responsibility Principle (SRP)** 和 **Low Coupling**。

------

### **3.3.8 延伸知识：为什么 Constructor Injection 更容易暴露这个问题？**

还记得上一节介绍的三种 Dependency Injection 吗？

- Field Injection
- Constructor Injection
- Setter Injection

它们之间有一个非常重要的区别，即 dependency 在什么时候被注入。

**Constructor Injection**

```
@Component
public class Person {

    private final Parrot parrot;

    @Autowired
    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

Spring 必须先取得 dependency，才能创建 object。

```mermaid

flowchart TD
    A["获取 Dependency"]
    B["调用 Constructor"]
    C["获得 Object Instance"]

    A --> B --> C

```

**Field Injection**

```
@Component
public class Person {

    @Autowired
    private Parrot parrot;

}
```

在这个例子中，Spring 可以先创建 object，再通过 Reflection 注入 dependency。

```mermaid

flowchart TD
    A["调用无参数 Constructor"]
    B["获得 Object Instance"]
    C["通过 Reflection 注入 Dependency"]

    A --> B --> C

```

因此，从机制上来说，Spring Framework 在允许 Circular References 的配置下，可以通过提前暴露尚未完成初始化的 singleton instance，解决某些 Field Injection 或 Setter Injection 形成的循环。

概念上类似下面这段 Java 代码。

```
Person person = new Person();

Parrot parrot = new Parrot();

person.setParrot(parrot);

parrot.setPerson(person);
```

两个 objects 都已经存在了，所以可以互相引用。

| Injection Type        | 何时提供 Dependency | 能否处理双方使用该方式形成的循环 |
| --------------------- | ------------------- | -------------------------------- |
| Constructor Injection | 创建 object 时      | ❌ 无法直接解决                   |
| Field Injection       | 创建 object 后      | ⚠️ 特定条件下可以                 |
| Setter Injection      | 创建 object 后      | ⚠️ 特定条件下可以                 |

不过，Spring Boot 从 2.6 开始默认禁止 Circular References。

而且，即使技术上可以绕过这个问题，也不代表这个设计是合理的。

**这也是推荐使用 Constructor Injection 的原因之一。它能够让你更早发现 class design 中隐藏的问题。**

------

### **3.3.9 从 Computer Science 的角度理解**

如果你还记得 Data Structures and Algorithms 中的 Graph，其实这里的原理非常熟悉。

Spring 管理的 beans 可以看成一个 **Directed Graph**。

- **Vertex / Node**：每一个 bean。
- **Directed Edge**：一个 bean 对另一个 bean 的 dependency。
- **Cycle**：Circular Dependency。

一个没有循环的 Directed Graph 叫做 **Directed Acyclic Graph (DAG)**。

```mermaid

flowchart TD
    A["UserController"]
    B["UserService"]
    C["UserRepository"]
    D["EmailService"]
    E["DataSource"]

    A --> B
    B --> C
    B --> D
    C --> E

```

对于这种 graph，我们可以利用 **Topological Sorting** 的思想找到一个合法的创建顺序。

由于这里的箭头表示「依赖谁」，所以创建时需要按照反向的 topological order 进行。

而当 graph 中存在 cycle，就无法找到一个让所有 dependencies 都先于使用者创建的顺序。

这正是书本中 Constructor Circular Dependency 的本质。

这里用 Topological Sorting 来解释原理，并不意味着 Spring 内部一定会先对所有 beans 执行一次 Topological Sorting。

------

### **3.3.10 本节总结**

| Concept              | Explanation                                          |
| -------------------- | ---------------------------------------------------- |
| Circular Dependency  | 多个 beans 的 dependencies 形成循环                  |
| Root Cause           | 每个 object 的创建都需要另一个尚未创建的 object      |
| Exception            | `BeanCurrentlyInCreationException`                   |
| Direct Cycle         | A → B → A                                            |
| Indirect Cycle       | A → B → C → A                                        |
| Recommended Solution | Redesign classes，消除循环                           |
| Related DSA          | Directed Graph、Cycle Detection、Topological Sorting |

**我希望你从这一节真正理解的一件事**

Spring 的 IoC Container 帮我们承担了创建 objects、管理 objects 和注入 dependencies 的工作。

但是，**设计 objects 之间的关系，依然是 developer 的责任。**

Spring 可以自动完成一个合理的设计，却无法替我们决定一个不合理的设计应该如何修改。

以后当你使用 Constructor Injection 时，可以在脑海中问自己一个问题：

> 如果现在完全移除 Spring，让我自己在 `main()` 里面使用 `new` 创建所有 objects，我能够找到一个合理的创建顺序吗？

如果找不到，就应该检查是否存在 Circular Dependency。



## **3.4 Choosing from multiple beans in the Spring context**

在前面的 3.1 和 3.2，我们学习了如何让 Spring 自动建立不同 beans 之间的关系，也就是 **Dependency Injection (DI)**。

但是，之前所有的例子都有一个比较理想的条件。

Spring context 里面只有一只 Parrot。

现在，作者开始引入一个新的问题。

> 如果 Spring context 里面有多只 Parrot，Spring 怎么知道 Person 想要的是哪一只？

这就是 Chapter 3 最后一节要解决的问题。

------

### **3.4.1 问题的起源**

先回顾一下之前的代码。

```
@Component
public class Person {

    private final Parrot parrot;

    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
```

假设 Spring context 里面只有一个 `Parrot` bean。

```mermaid

flowchart LR
    subgraph Context["Spring Context"]
        A["Person<br/>Ella"]
        B["Parrot<br/>Koko"]

        A -->|"depends on"| B
    end

```

当 Spring 创建 `Person` bean 时，会发现它的 constructor 需要一个 `Parrot` 类型的 object。

Spring 就会在自己的 context 里面寻找 `Parrot` 类型的 bean。

刚好只有一个，直接 inject 进去就可以了。

整个过程没有任何歧义。

但是，如果有两个呢？

```mermaid

flowchart LR
    subgraph Context["Spring Context"]
        A["Person<br/>Ella"]
        B["Parrot<br/>Koko"]
        C["Parrot<br/>Miki"]

        A -.->|"Which one?"| B
        A -.->|"Which one?"| C
    end

```

两个 object 都满足 `Parrot` 这个 type requirement。

Spring 应该选择 Koko 还是 Miki？

Spring 无法仅凭 type 知道你的意图。

这时候就需要我们提供更多信息。

------

### **3.4.2 创建多个相同 type 的 beans**

我们来看书中的例子 `sq-ch3-ex8`（Listing 3.6）。

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot1() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }

    @Bean
    public Parrot parrot2() {
        Parrot p = new Parrot();
        p.setName("Miki");
        return p;
    }

    @Bean
    public Person person(Parrot parrot2) {
        Person p = new Person();
        p.setName("Ella");
        p.setParrot(parrot2);
        return p;
    }
}
```

这里我们定义了三个 beans。

| Bean Name | Bean Type | Object 内部的 name |
| --------- | --------- | ------------------ |
| `parrot1` | Parrot    | Koko               |
| `parrot2` | Parrot    | Miki               |
| `person`  | Person    | Ella               |

**Bean Name 和 Object 的 name 是两回事**

这里非常容易混淆。

```
@Bean
public Parrot parrot1() {
    Parrot p = new Parrot();
    p.setName("Koko");
    return p;
}
```

这里实际上存在两个不同用途的名字。

- `parrot1` 是 Spring 用来识别这个 bean 的名字。
- `Koko` 是这个 Java object 内部的一个普通 field value。

还记得 Chapter 2 学过的吗？

默认情况下，使用 `@Bean` 创建的 bean，其 Bean Name 就是 method name。

你可以暂时把 Spring context 想象成一个 `Map<String, Object>`。

```
// 仅用于理解概念，并非 Spring 的实际源码

Map<String, Object> context = new HashMap<>();

context.put("parrot1", kokoObject);
context.put("parrot2", mikiObject);
context.put("person", ellaObject);
```

Spring 通过 Bean Name 来区分不同的 beans，即使它们拥有相同的 type。

Spring 在进行一般的 Dependency Injection 时，也不会检查你的 `getName()` 返回了什么。

------

### **3.4.3 Solution 1 — 使用 Parameter Name**

回到刚才的代码。

```
@Bean
public Person person(Parrot parrot2) {
    Person p = new Person();
    p.setName("Ella");
    p.setParrot(parrot2);
    return p;
}
```

注意这个 method parameter。

```
Parrot parrot2
```

它提供了两项信息。

| 部分      | 含义           |
| --------- | -------------- |
| `Parrot`  | Parameter Type |
| `parrot2` | Parameter Name |

在没有其他优先选择条件的情况下，Spring 可以利用这两项信息来决定应该 inject 哪一个 bean。

**Spring 内部的选择过程**

**Step 1 — 根据 Type 寻找 candidates**

Spring 发现需要一个 `Parrot`。

| Bean Name | Type   | 是否符合 |
| --------- | ------ | -------- |
| parrot1   | Parrot | ✅        |
| parrot2   | Parrot | ✅        |
| person    | Person | ❌        |

发现两个符合条件的 beans。

目前还无法做出决定。

**Step 2 — 根据 Parameter Name 消除歧义**

Spring 发现 parameter 的名字叫作 `parrot2`。

| Bean Name | Parameter Name | 是否匹配 |
| --------- | -------------- | -------- |
| parrot1   | parrot2        | ❌        |
| parrot2   | parrot2        | ✅        |

成功找到唯一匹配的 bean。

**Step 3 — Inject 该 bean**

Spring 将 `parrot2` 所对应的 object reference 传递给 `person()` method。

从概念上来说，相当于 Spring 帮你执行了下面的操作。

```
Parrot selected = context.getBean("parrot2", Parrot.class);

Person person = person(selected);
```

最终关系如下。

```mermaid

flowchart LR
    subgraph Context["Spring Context"]
        A["person<br/>Person<br/>Ella"]
        B["parrot1<br/>Parrot<br/>Koko"]
        C["parrot2<br/>Parrot<br/>Miki"]

        A -->|"parrot reference"| C
    end

```

运行结果与你书中 Figure 3.12 一致。

![CleanShot 2026-12-19 at 9.07.00 PM](./assets/CleanShot%202026-12-19%20at%209.07.00%20PM.png)

```
Person's name: Ella
Person's parrot: Parrot : Miki
```

**如果我们改变 Parameter Name 呢？**

```
@Bean
public Person person(Parrot parrot1) {
    Person p = new Person();
    p.setName("Ella");
    p.setParrot(parrot1);
    return p;
}
```

现在输出就会变成：

```
Person's name: Ella
Person's parrot: Parrot : Koko
```

仅仅改变一个 Parameter Name，就改变了 application 的行为。

这里其实已经埋下了一个潜在的问题，后面会讨论。

> **新版 Spring 注意事项**
>
> 从 Spring Framework 6.1 开始，如果希望 Spring 在 runtime 读取 Java method 或 constructor 的 Parameter Name，需要在 compilation 时启用 `-parameters`。否则，即使代码中的 Parameter Name 正确，Spring 也可能无法使用它进行匹配。[docs.spring.io](https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-qualifiers.html?utm_source=chatgpt.com)

------

### **3.4.4 如果 Parameter Name 也无法匹配呢？**

假设我们将代码修改成这样。

```
@Bean
public Person person(Parrot parrot) {
    Person p = new Person();
    p.setName("Ella");
    p.setParrot(parrot);
    return p;
}
```

现在 Spring 得到的信息是：

- Type 为 `Parrot`
- Parameter Name 为 `parrot`

但是 Spring context 里面只有：

| Bean Name | Type   | Type 匹配 | Name 匹配 |
| --------- | ------ | --------- | --------- |
| parrot1   | Parrot | ✅         | ❌         |
| parrot2   | Parrot | ✅         | ❌         |

假设没有其他 annotation 帮助 Spring 做决定，它就会抛出 exception。

```
NoUniqueBeanDefinitionException:

No qualifying bean of type 'Parrot' available:
expected single matching bean but found 2:
parrot1,parrot2
```

这个 exception 的名字其实已经告诉你问题所在。

- `No` — 没有
- `Unique` — 唯一的
- `BeanDefinition` — Bean Definition

Spring 找到了符合要求的 beans，但是无法确定唯一的选择。

在 application startup 时，你也可能看到外层的 `UnsatisfiedDependencyException`，而真正的原因是里面的 `NoUniqueBeanDefinitionException`。

**为什么 Spring 不直接选择第一个？**

假设 Spring 自动选择第一个符合条件的 bean。

今天 application 使用 Koko，一切正常。

明天另一个 developer 修改了 configuration，改变了 beans 的注册顺序，application 可能突然开始使用 Miki。

代码没有 compilation error，application 也能启动，但是实际行为已经改变了。

这种 bug 很难发现。

因此，当 Spring 无法确定唯一选择时，它会直接报告错误，让 developer 明确表达自己的意图。

------

### **3.4.5 Solution 2 — 使用 `@Primary`**

还记得 Chapter 2 学过的 `@Primary` 吗？

现在你应该能够更深入地理解它的用途了。

```
@Configuration
public class ProjectConfig {

    @Bean
    @Primary
    public Parrot parrot1() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }

    @Bean
    public Parrot parrot2() {
        Parrot p = new Parrot();
        p.setName("Miki");
        return p;
    }

    @Bean
    public Person person(Parrot parrot) {
        Person p = new Person();
        p.setName("Ella");
        p.setParrot(parrot);
        return p;
    }
}
```

这里我们在 `parrot1` 上添加了 `@Primary`。

```
@Bean
@Primary
public Parrot parrot1()
```

`Primary` 在英文中有主要的、首选的意思。

你可以理解为告诉 Spring：

> 当你需要 inject 一个 Parrot，而且有多个符合条件的 beans 时，默认优先选择我。

```mermaid

flowchart TD
    A["Person needs a Parrot"]
    B["Find beans by type"]
    C["parrot1<br/>Koko<br/>@Primary"]
    D["parrot2<br/>Miki"]
    E["Inject Koko"]

    A --> B
    B --> C
    B --> D
    C -->|"Preferred candidate"| E

```

运行结果：

```
Person's name: Ella
Person's parrot: Parrot : Koko
```

**`@Primary` 的局限性**

假设现在我们有三个人。

- Ella 想要 Koko。
- John 想要 Koko。
- Alex 想要 Miki。

如果只依靠 `@Primary`，三个普通的 injection points 都会默认得到 Koko。

```mermaid

flowchart LR
    A["Ella"]
    B["John"]
    C["Alex"]

    D["Koko<br/>@Primary"]
    E["Miki"]

    A --> D
    B --> D
    C --> D

```

那么，我们应该如何让 Alex 单独选择 Miki 呢？

这就引出了本节最重要的新 annotation。

------

### **3.4.6 Solution 3 — 使用 `@Qualifier` ⭐**

**为什么叫 Qualifier？**

英文中的 `qualify` 有限定、使某个事物符合特定条件的意思。

举一个日常生活的例子。

你去餐厅告诉服务员：

> I want a coffee.

服务员发现餐厅里面有很多种 coffee。

- Americano
- Latte
- Cappuccino

仅仅提供 `Coffee` 这个 type，还不足以确定你想要什么。

于是你补充：

> I want a **Latte**.

这里的 Latte 就起到了进一步限定选择范围的作用。

Spring 中的 `@Qualifier` 也是类似的概念。

它为 Dependency Injection 提供额外的筛选条件。

**书中的代码（Listing 3.7）**

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot1() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }

    @Bean
    public Parrot parrot2() {
        Parrot p = new Parrot();
        p.setName("Miki");
        return p;
    }

    @Bean
    public Person person(
            @Qualifier("parrot2") Parrot parrot) {

        Person p = new Person();
        p.setName("Ella");
        p.setParrot(parrot);
        return p;
    }
}
```

重点看这一行。

```
@Qualifier("parrot2") Parrot parrot
```

现在我们明确告诉 Spring 两项要求。

- 我需要一个 `Parrot` 类型的 bean。
- 这个 bean 需要符合 `parrot2` 这个 qualifier。

在当前例子中，Spring 可以使用 Bean Name 来匹配 qualifier。

| Bean Name | Type 匹配 | Qualifier 匹配 | 最终选择 |
| --------- | --------- | -------------- | -------- |
| parrot1   | ✅         | ❌              | ❌        |
| parrot2   | ✅         | ✅              | ✅        |

因此，Spring 会 inject Miki。

```
Person's name: Ella
Person's parrot: Parrot : Miki
```

即使我们修改 Parameter Name，也不会影响结果。

```
@Qualifier("parrot2") Parrot parrot
@Qualifier("parrot2") Parrot pet
@Qualifier("parrot2") Parrot myFavouriteParrot
```

以上三种写法都会 inject Miki。

**`@Qualifier` 本质上是一个 filter**

这是一个值得深入理解的地方。

很多初学者会认为：

> `@Autowired` 根据 type 寻找，`@Qualifier` 根据 name 寻找。

在书中的简单例子里，这样理解可以得到正确结果，但从 Spring 的设计机制来看，还不够完整。

`@Qualifier` 可以进一步筛选符合 type 的 candidates，而且 qualifier 的值也可以与 Bean Name 不同。

例如：

```
@Bean
@Qualifier("friendly")
public Parrot parrot1() {
    Parrot p = new Parrot();
    p.setName("Koko");
    return p;
}

@Bean
@Qualifier("quiet")
public Parrot parrot2() {
    Parrot p = new Parrot();
    p.setName("Miki");
    return p;
}
```

现在我们可以这样写。

```
@Bean
public Person person(
        @Qualifier("friendly") Parrot parrot) {

    Person p = new Person();
    p.setName("Ella");
    p.setParrot(parrot);
    return p;
}
```

Spring 依然会选择 Koko。

虽然 Spring context 里面并没有任何一个叫作 `friendly` 的 bean。

| Bean Name | Type   | Qualifier | Object Name |
| --------- | ------ | --------- | ----------- |
| parrot1   | Parrot | friendly  | Koko        |
| parrot2   | Parrot | quiet     | Miki        |

这就是为什么这个 annotation 叫作 `@Qualifier`。

它表达的是额外的筛选条件。Bean Name 只是其中一种匹配方式。

------

### **3.4.7 为什么作者更加推荐 `@Qualifier`？**

书中第 69–70 页，作者特别讨论了这个问题。

我们比较下面两段代码。

**Approach A — 依赖 Parameter Name**

```
@Bean
public Person person(Parrot parrot2) {
    Person p = new Person();
    p.setParrot(parrot2);
    return p;
}
```

**Approach B — 明确使用 `@Qualifier`**

```
@Bean
public Person person(
        @Qualifier("parrot2") Parrot parrot) {

    Person p = new Person();
    p.setParrot(parrot);
    return p;
}
```

两种写法在目前的 configuration 下都能正常运行。

但是想象一下，半年之后，另一名 developer 加入了你的 team。

他看到了这段代码。

```
public Person person(Parrot parrot2)
```

他觉得 `parrot2` 这个 variable name 不够清楚，决定使用 IntelliJ IDEA 的 Refactor → Rename 功能。

改成：

```
public Person person(Parrot pet)
```

在普通 Java programming 中，这种修改通常不会改变程序的行为。

但是在这里，Spring 依赖 Parameter Name 来决定 inject 哪一个 bean。

结果 application 突然无法启动了。

更危险的情况是，他将名字改成 `parrot1`，application 依然正常启动，却 inject 了错误的 object。

而使用 `@Qualifier`：

```
public Person person(
        @Qualifier("parrot2") Parrot pet)
```

无论怎样修改 Parameter Name，选择 Miki 的意图都清晰可见。

| 比较                         | Parameter Name | `@Qualifier` |
| ---------------------------- | -------------- | ------------ |
| 代码长度                     | 较短           | 稍长         |
| 选择意图                     | 隐含           | 明确         |
| Rename Parameter 的安全性    | 较低           | 较高         |
| 依赖 Parameter Name metadata | 是             | 否           |
| 作者推荐                     | ❌              | ✅            |

当然，如果你修改了 Bean Name，却忘记同步修改 `@Qualifier("parrot2")`，仍然可能出错。

作者推荐它的主要原因是 **readability 和 maintainability**。

这也是一个很好的 Code Review 思维。

------

### **3.4.8 在 `@Autowired` 中选择多个 beans**

接下来，作者从 `@Bean` method parameter injection，转向之前 Chapter 3.2 学过的 Constructor Injection。

对应书中的 `sq-ch3-ex9` 和 `sq-ch3-ex10`。

**定义 Parrot class**

```
public class Parrot {

    private String name;

    // getters, setters, toString()
}
```

注意，这里没有 `@Component`。

因为我们打算通过 `@Bean` 手动定义两个不同的 `Parrot` beans。

**定义 Configuration Class**

```
@Configuration
@ComponentScan(basePackages = "beans")
public class ProjectConfig {

    @Bean
    public Parrot parrot1() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }

    @Bean
    public Parrot parrot2() {
        Parrot p = new Parrot();
        p.setName("Miki");
        return p;
    }
}
```

这里的 `@ComponentScan` 是为了让 Spring 能够找到接下来使用 `@Component` 定义的 `Person` class。

**定义 Person class**

```
@Component
public class Person {

    private String name = "Ella";

    private final Parrot parrot;

    public Person(Parrot parrot2) {
        this.parrot = parrot2;
    }

    // getters and setters
}
```

还记得为什么这里没有 `@Autowired` 吗？

因为这个 class 只有一个 constructor，Spring 可以自动使用它进行 Dependency Injection。

这里同样利用了 Constructor Parameter Name 来选择 `parrot2`。

注意这两个名字的区别。

```
private final Parrot parrot; // Field Name

public Person(Parrot parrot2) { // Parameter Name
    this.parrot = parrot2;
}
```

由于这里使用的是 Constructor Injection，Spring 在这个例子中关注的是 constructor parameter 的名字 `parrot2`。

即使 field 叫作 `parrot`，也不会影响这个选择。

**改用 `@Qualifier`**

作者最后将 Person 修改成下面这样。

```
@Component
public class Person {

    private String name = "Ella";

    private final Parrot parrot;

    public Person(
            @Qualifier("parrot2") Parrot parrot) {

        this.parrot = parrot;
    }

    // getters and setters
}
```

现在执行 main method。

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        Person p = context.getBean(Person.class);

        System.out.println(
            "Person's name: " + p.getName()
        );

        System.out.println(
            "Person's parrot: " + p.getParrot()
        );
    }
}
```

输出：

```
Person's name: Ella
Person's parrot: Parrot : Miki
```

这就是书中 Figure 3.13 所展示的关系。

![CleanShot 2026-12-19 at 9.16.54 PM](./assets/CleanShot%202026-12-19%20at%209.16.54%20PM.png)

------

### **3.4.9 `@Qualifier` 可以放在哪里？**

结合之前的知识，`@Qualifier` 可以配合多种 Dependency Injection 方式使用。

**Field Injection**

```
@Component
public class Person {

    @Autowired
    @Qualifier("parrot2")
    private Parrot parrot;
}
```

**Constructor Injection（推荐）**

```
@Component
public class Person {

    private final Parrot parrot;

    public Person(
            @Qualifier("parrot2") Parrot parrot) {

        this.parrot = parrot;
    }
}
```

**Setter Injection**

```
@Component
public class Person {

    private Parrot parrot;

    @Autowired
    public void setParrot(
            @Qualifier("parrot2") Parrot parrot) {

        this.parrot = parrot;
    }
}
```

**`@Bean` Method Parameter Injection**

```
@Bean
public Person person(
        @Qualifier("parrot2") Parrot parrot) {

    Person p = new Person();
    p.setParrot(parrot);
    return p;
}
```

它们使用不同的方式建立 dependency，但选择 bean 的基本逻辑是相通的。

------

### **3.4.10 `@Primary` 和 `@Qualifier` 谁的优先级更高？**

这是书中没有详细展开，但是非常值得理解的问题。

假设我们同时使用这两个 annotations。

```
@Bean
@Primary
public Parrot parrot1() {
    Parrot p = new Parrot();
    p.setName("Koko");
    return p;
}

@Bean
public Parrot parrot2() {
    Parrot p = new Parrot();
    p.setName("Miki");
    return p;
}
```

现在有以下几种情况。

**Case 1 — 没有指定任何条件**

```
public Person(Parrot parrot)
```

结果为 **Koko**。

因为 `parrot1` 拥有 `@Primary`。

**Case 2 — Parameter Name 为 parrot2**

```
public Person(Parrot parrot2)
```

结果仍然是 **Koko**。

因为 `@Primary` 优先于普通的 Parameter Name fallback。

这也是阅读书中第 68 页时需要注意的地方。作者列举的是不同的使用场景，不能直接将列举顺序当成 Spring 内部完整的优先级。

**Case 3 — 明确指定 `@Qualifier`**

```
public Person(
        @Qualifier("parrot2") Parrot parrot)
```

结果为 **Miki**。

因为 `@Qualifier` 已经将 `parrot1` 排除在符合条件的 candidates 之外。

即使 `parrot1` 拥有 `@Primary`，它也没有资格参与接下来的选择。

**总结比较**

| Injection Point                       | 没有 `@Primary` | `parrot1` 是 `@Primary` |
| ------------------------------------- | --------------- | ----------------------- |
| `Parrot parrot`                       | ❌ Exception     | Koko                    |
| `Parrot parrot1`                      | Koko            | Koko                    |
| `Parrot parrot2`                      | Miki            | Koko                    |
| `@Qualifier("parrot1") Parrot parrot` | Koko            | Koko                    |
| `@Qualifier("parrot2") Parrot parrot` | Miki            | Miki                    |
| `@Qualifier("parrot3") Parrot parrot` | ❌ Exception     | ❌ Exception             |

以上假设 Spring 可以读取 Parameter Name，并且没有其他特殊的 candidate selection configuration。

------

### **3.4.11 Spring 如何选择一个 bean？完整思路**

结合本节学到的知识，我们可以整理出下面的 decision diagram。

这里针对的是普通、required、single-bean Dependency Injection，省略了其他高级机制。

```mermaid

flowchart TD
    A["Spring needs to inject a dependency"]
    B["Find candidates by type"]
    C{"@Qualifier present?"}
    D["Filter candidates by qualifier"]
    E{"How many candidates remain?"}
    F["No matching bean exception"]
    G["Inject the matching bean"]
    H{"Exactly one @Primary?"}
    I["Inject the primary bean"]
    J{"Multiple @Primary beans?"}
    K{"Injection point name matches?"}
    L["Inject the matching bean"]
    M["NoUniqueBeanDefinitionException"]

    A --> B
    B --> C
    C -->|"Yes"| D
    C -->|"No"| E
    D --> E

    E -->|"0"| F
    E -->|"1"| G
    E -->|"More than 1"| H

    H -->|"Yes"| I
    H -->|"No"| J

    J -->|"Yes"| M
    J -->|"No"| K

    K -->|"Yes"| L
    K -->|"No"| M

```

可以用以下顺序来记忆本节涉及的机制。

1. **Type** — 找到符合类型的 beans。
2. **`@Qualifier`** — 进一步缩小 candidates 范围。
3. **`@Primary`** — 从剩余 candidates 中选择默认首选。
4. **Parameter Name / Field Name** — 仍然存在歧义时尝试通过名字匹配。
5. **Exception** — 无法确定唯一选择。

------

### **3.4.12 实际 Java Backend Development 中有什么用途？**

你可能会觉得，为什么一个 application 要创建两只不同的 Parrot？

真实项目中其实非常常见，尤其是当我们使用 Java interface 的时候。

假设你正在开发一个 E-commerce System，需要支持不同的 Payment Methods。

**Step 1 — 定义 Interface**

```
public interface PaymentService {

    void pay(double amount);
}
```

**Step 2 — 定义不同的 Implementations**

```
@Service
@Primary
public class CreditCardPaymentService
        implements PaymentService {

    @Override
    public void pay(double amount) {
        System.out.println("Pay by Credit Card");
    }
}
@Service
public class PayPalPaymentService
        implements PaymentService {

    @Override
    public void pay(double amount) {
        System.out.println("Pay by PayPal");
    }
}
@Service
public class TouchNGoPaymentService
        implements PaymentService {

    @Override
    public void pay(double amount) {
        System.out.println("Pay by TNG");
    }
}
```

Spring context 里面现在拥有三个可以赋值给 `PaymentService` 的 beans。

| Bean Name                | Implemented Interface |
| ------------------------ | --------------------- |
| creditCardPaymentService | PaymentService        |
| payPalPaymentService     | PaymentService        |
| touchNGoPaymentService   | PaymentService        |

**Step 3 — 使用默认 PaymentService**

```
@Service
public class OrderService {

    private final PaymentService paymentService;

    public OrderService(PaymentService paymentService) {
        this.paymentService = paymentService;
    }
}
```

因为 Credit Card 拥有 `@Primary`，Spring 会默认 inject `CreditCardPaymentService`。

**Step 4 — 某个 Service 明确要求使用 TNG**

```
@Service
public class TngPromotionService {

    private final PaymentService paymentService;

    public TngPromotionService(
            @Qualifier("touchNGoPaymentService")
            PaymentService paymentService) {

        this.paymentService = paymentService;
    }
}
```

现在两个 Services 虽然都依赖 `PaymentService`，但是实际得到的 implementation 不同。

```mermaid

flowchart TD
    subgraph Consumers["Business Services"]
        A["OrderService"]
        B["TngPromotionService"]
    end

    subgraph Context["PaymentService Beans"]
        C["CreditCardPaymentService<br/>@Primary"]
        D["PayPalPaymentService"]
        E["TouchNGoPaymentService"]
    end

    A -->|"Default selection"| C
    B -->|"@Qualifier"| E

```

这里还有一个重要的区别。

`@Qualifier` 通常是在 Spring 创建 bean 时决定 dependency。

如果你希望用户每次 checkout 时，可以自行选择 Credit Card、PayPal 或 TNG，那么就需要在 runtime 根据用户的选择决定使用哪个 service，例如 inject `Map<String, PaymentService>` 再实现选择逻辑。

单独使用固定的 `@Qualifier` 无法满足这种动态需求。

而这也自然地连接到了下一章 **Chapter 4 — The Spring context: Using abstractions**。

------

### **3.4.13 Chapter 3 总结**

读完这一节，我们就完成了整个 Chapter 3。

回头看一下作者是如何一步一步建立你的知识体系的。

| Section | 核心问题                                 | 学习内容                            |
| ------- | ---------------------------------------- | ----------------------------------- |
| 3.1     | 如何让两个 beans 建立关系？              | Wiring、Method Parameter Injection  |
| 3.2     | 如何让 Spring 自动 inject dependencies？ | `@Autowired`、Constructor Injection |
| 3.3     | 如果两个 beans 互相依赖怎么办？          | Circular Dependencies               |
| 3.4     | 如果存在多个符合条件的 beans 怎么办？    | `@Primary`、`@Qualifier`            |

**本节最重要的三个 annotations**

| Annotation   | 职责                        | 用人话理解                            |
| ------------ | --------------------------- | ------------------------------------- |
| `@Autowired` | Dependency Injection        | Spring，请帮我提供需要的 dependency。 |
| `@Primary`   | Default candidate selection | 如果有多个选择，默认优先选择我。      |
| `@Qualifier` | Candidate filtering         | 我需要符合这个特定条件的 bean。       |

**Chapter 2 教你如何让 Spring 管理 objects，Chapter 3 教你如何让 Spring 管理 objects 之间的关系。**

当你理解了这两件事情，你就已经掌握了 Spring IoC Container 最核心的基础机制。

```mermaid
flowchart LR
    A["Chapter 3<br/>Wiring Beans"]

    A --> B["Core Concepts"]
    A --> C["3.1 Wiring with @Bean"]
    A --> D["3.2 Wiring with @Autowired"]
    A --> E["3.3 Circular Dependencies"]
    A --> F["3.4 Choosing from<br/>Multiple Beans"]

    B --> B1["Inversion of Control — IoC"]
    B --> B2["Dependency Injection — DI"]
    B --> B3["HAS-A Relationship"]

    C --> C1["Direct Method Call"]
    C --> C2["Method Parameter Injection"]

    D --> D1["Field Injection"]
    D --> D2["Constructor Injection ⭐"]
    D --> D3["Setter Injection"]

    E --> E1["Mutual Dependency"]
    E --> E2["BeanCurrentlyInCreationException"]
    E --> E3["Refactor Class Design"]

    F --> F1["@Primary — Default Bean"]
    F --> F2["Name Matching — Match Bean Name"]
    F --> F3["@Qualifier — Explicit Selection"]
```

