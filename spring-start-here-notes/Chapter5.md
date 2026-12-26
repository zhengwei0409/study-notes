# Chapter 5 — The Spring context: Bean scopes and life cycle

## **5.0 Introduction**

*Introduction（Page 99–100，before 5.1）*

在进入 Chapter 5 之前，我们先回顾一下过去几个 Chapter 到底学了什么，以及还有什么问题是我们一直忽略的。

### **5.0.1 我们目前对 Spring 了解多少？**

回想一下 Chapter 2 到 Chapter 4。

| Chapter   | 学习内容                   | 解决的问题                                 |
| --------- | -------------------------- | ------------------------------------------ |
| Chapter 2 | Defining beans             | 如何让 Spring 管理 object？                |
| Chapter 3 | Wiring beans               | 如何让 Spring 建立 object 之间的依赖关系？ |
| Chapter 4 | Using abstractions         | 如何降低 object 之间的 coupling？          |
| Chapter 5 | Bean scopes and life cycle | Spring 究竟如何管理这些 object？           |

还记得上一章的 Comment application 吗？

```
@Repository
public class DBCommentRepository implements CommentRepository {

    @Override
    public void storeComment(Comment comment) {
        // Store comment into database
    }
}
@Service
public class CommentService {

    private final CommentRepository commentRepository;

    public CommentService(CommentRepository commentRepository) {
        this.commentRepository = commentRepository;
    }
}
```

现在我们已经知道：

- `@Repository` 和 `@Service` 让 Spring 能够通过 component scanning 发现这些 class。
- Spring 负责创建它们的 instance。
- Spring 通过 Dependency Injection 建立它们之间的关系。
- 使用 interface 降低 coupling。

但是，有几个问题我们从来没有认真思考过。

**Spring 到底创建了多少个 object？什么时候创建？又会在什么时候销毁它们？**

这就是 Chapter 5 想要解决的问题。

------

### **5.0.2 一个我们一直忽略的问题**

让我们暂时忘掉 Spring，回到最普通的 Java。

假设你写了以下代码。

```
CommentService service1 = new CommentService(repository);
CommentService service2 = new CommentService(repository);

System.out.println(service1 == service2);
```

结果是什么？

```
false
```

因为每执行一次 `new`，Java 就会创建一个新的 object。

你完全控制：

- 什么时候创建 object。
- 创建多少个 object。
- 哪些地方共享同一个 object。

但是，当我们引入 Spring 之后呢？

```
var context =
    new AnnotationConfigApplicationContext(ProjectConfig.class);

CommentService service1 = context.getBean(CommentService.class);
CommentService service2 = context.getBean(CommentService.class);

System.out.println(service1 == service2);
```

这一次，结果是什么？

```
true
```

为什么？

明明我们执行了两次 `getBean()`，为什么得到的是同一个 object？

因为在 Spring 的默认行为下，Spring 会复用已经创建好的这个 bean instance。

```mermaid

flowchart TD
    A["第一次 getBean()"] --> C["Spring Context"]
    B["第二次 getBean()"] --> C
    C --> D["CommentService Instance #1"]
    D --> E["service1"]
    D --> F["service2"]

```

这里有一个非常重要的观念。

**`getBean()` 的意思是向 Spring 索取一个 bean，并不保证每次都会创建一个新的 object。**

至于 Spring 应该返回已经存在的 object，还是创建一个新的 object，就取决于这个 bean 的 **Scope**。

------

### **5.0.3 为什么我们需要不同的 Bean Scope？**

你可能会想，既然共享同一个 object 可以节省 memory，为什么我们还需要其他选择？

让我们想象一个真实的场景。

假设你正在开发一个类似 Facebook 的 application，用户可以在 Post 下发表 Comment。

你设计了一个 `CommentProcessor`，负责暂时保存以及处理用户提交的 Comment。

```
@Component
public class CommentProcessor {

    private Comment comment;

    public void setComment(Comment comment) {
        this.comment = comment;
    }

    public void processComment() {
        System.out.println(comment.getText());
    }
}
```

现在有两个用户几乎同时发表 Comment。

- Alice 发布 `"Hello everyone!"`
- Bob 发布 `"Good morning!"`

假设他们的操作共享同一个 `CommentProcessor` instance，而且执行顺序刚好如下。

| 时间 | Alice                      | Bob                      | `this.comment` 的内容 |
| ---- | -------------------------- | ------------------------ | --------------------- |
| T1   | `setComment(aliceComment)` |                          | Hello everyone!       |
| T2   |                            | `setComment(bobComment)` | Good morning!         |
| T3   | `processComment()`         |                          | Good morning!         |
| T4   |                            | `processComment()`       | Good morning!         |

发现问题了吗？

Alice 明明想处理自己的 `"Hello everyone!"`，最后却处理了 Bob 的 `"Good morning!"`。

因为两个人共享了同一个 object，而这个 object 内部保存着可以被修改的 state。

```mermaid

flowchart TD
    A["Alice"] --> C
    B["Bob"] --> C

    subgraph Spring Context
        C["CommentProcessor Instance #1"]
        C --> D["comment = Good morning!"]
    end

```

这就是 shared mutable state 可能带来的 concurrency problem。

如果我们能够让每次独立处理 Comment 的操作都向 Spring 获取一个新的 `CommentProcessor` instance 呢？

```mermaid

flowchart TD
    A["Alice"] --> C
    B["Bob"] --> D

    subgraph Spring Context
        C["CommentProcessor Instance #1"]
        D["CommentProcessor Instance #2"]
    end

    C --> E["Hello everyone!"]
    D --> F["Good morning!"]

```

这样它们就拥有各自独立的 state，不会互相覆盖。

当然，我们也可以重新设计这个 class，让 `processComment()` 直接接收 `Comment` parameter，避免将它保存在 instance field 中。

这里的重点是，**不同的 object 有不同的使用需求，Spring 必须提供不同的管理方式。**

这也是为什么作者提到，在真实的 production application 中，Spring 的 default behavior 有时候并不足够。

------

### **5.0.4 什么是 Bean Scope？**

先理解 Scope 这个单词。

Scope 本身有「范围」的意思。

其实你在学习 Java 的时候就已经接触过这个概念了。

例如 Variable Scope。

```
public void method() {

    int a = 10;

    if (true) {
        int b = 20;
    }

    System.out.println(a); // OK
    System.out.println(b); // Compilation error
}
```

Variable Scope 决定了一个 variable 在什么范围内可以被访问。

而在 Spring 中，Bean Scope 关注的是一个 bean instance 在什么范围内被共享和复用。

> **Bean Scope determines how Spring creates, shares, and manages bean instances.**

简单来说，当 Spring 收到一个获取 bean 的请求时，它需要知道应该：

- 返回已经存在的 instance？
- 创建一个新的 instance？
- 在特定范围内共享一个 instance？

这些规则就是 Bean Scope 所定义的。

**Spring 提供了哪些 Bean Scope？**

书中目前提到了五种。

| Bean Scope    | 管理方式                                                     | 学习章节  |
| ------------- | ------------------------------------------------------------ | --------- |
| `singleton`   | 同一个 Spring context 中，每个 bean definition 共享一个 instance | Chapter 5 |
| `prototype`   | 每次向 Spring 请求该 bean 时创建新的 instance                | Chapter 5 |
| `request`     | 每个 HTTP request 拥有自己的 instance                        | Chapter 9 |
| `session`     | 每个 HTTP session 拥有自己的 instance                        | Chapter 9 |
| `application` | 在同一个 ServletContext 中共享一个 instance                  | Chapter 9 |

目前你只需要关注前两个。

而且，**从 Chapter 2 到 Chapter 4，我们一直都在使用 `singleton`，因为它是 Spring 的 default bean scope。**

只是作者之前没有特别告诉你而已。

------

### **5.0.5 什么是 Bean Life Cycle？**

理解了 Spring 应该创建多少个 object 之后，还有另一个问题。

**这些 object 是什么时候被创建的？**

假设你运行以下代码。

```
var context =
    new AnnotationConfigApplicationContext(ProjectConfig.class);

System.out.println("Context created");

CommentService service =
    context.getBean(CommentService.class);

System.out.println("Bean retrieved");
```

而 `CommentService` 的 constructor 中有一行输出。

```
@Service
public class CommentService {

    public CommentService() {
        System.out.println("CommentService created");
    }
}
```

现在思考一下，哪一个才是正确的执行顺序？

**情况 A**

```
CommentService created
Context created
Bean retrieved
```

Spring 在初始化 context 的时候，就提前创建了 object。

**情况 B**

```
Context created
CommentService created
Bean retrieved
```

Spring 等到真正需要这个 object 的时候，才创建它。

实际上，这两种方式 Spring 都支持。

它们分别称为：

| 方式                | 含义                    |
| ------------------- | ----------------------- |
| Eager Instantiation | 提前创建 object         |
| Lazy Instantiation  | 等到需要时才创建 object |

对于普通的 singleton bean，Spring 默认采用 Eager Instantiation，因此上面的例子会出现情况 A。

那么，Life Cycle 又是什么意思呢？

一个 bean 从被创建，到完成初始化、被使用，最后结束其受管理的生命，这整个过程就称为 Bean Life Cycle。

以一个普通的 singleton bean 为例。

```mermaid

flowchart TD
    A["Instantiation<br/>创建 object"]
    B["Dependency Injection<br/>注入所需的 dependencies"]
    C["Initialization<br/>执行初始化工作"]
    D["Ready for Use<br/>提供给 application 使用"]
    E["Destruction<br/>执行清理工作"]

    A --> B --> C --> D --> E

```

这是一个简化的流程。使用 constructor injection 时，dependencies 会在创建 object 的过程中传入。

还记得 Chapter 2 学过的 `@PostConstruct` 吗？

```
@PostConstruct
public void init() {
    System.out.println("Bean initialized");
}
```

它其实就是 Bean Life Cycle 中的一个环节。

不同的 Scope 也会影响 Spring 对 Life Cycle 的管理程度。例如，对于 prototype bean，Spring 完成创建和初始化并交给调用者之后，通常就不再负责它的 destruction。

这些细节后面再深入理解。

------

### **5.0.6 Bean Scope 和 Bean Life Cycle 有什么区别？**

这两个概念很容易混淆，但你可以通过两个问题来区分它们。

|          | Bean Scope                  | Bean Life Cycle                            |
| -------- | --------------------------- | ------------------------------------------ |
| 核心问题 | 哪些地方共享同一个 object？ | 一个 object 从创建到结束经历了什么？       |
| 关注点   | Instance 的创建与复用规则   | Instance 在不同阶段发生的事情              |
| 例子     | Singleton、Prototype        | Instantiation、Initialization、Destruction |

而 Eager 和 Lazy 则进一步回答了什么时候开始创建这个 object。

------

### **5.0.7 为什么作者到了 Chapter 5 才讲这些？**

作者在 Introduction 中也特意解释了他的教学安排。

如果在 Chapter 2 第一次介绍 `@Bean` 的时候，就同时要求你理解 singleton、prototype、eager、lazy、life cycle、concurrency，你可能连如何使用 Spring 都还没学会，就已经被各种概念淹没了。

所以前面几个 Chapter，作者让我们先依赖 Spring 的 default behavior，专注于如何使用 Spring。

现在你已经掌握了基本的 syntax 和 Dependency Injection，才开始深入了解 Spring 在背后是如何工作的。

```mermaid

flowchart TD
    A["Chapter 2<br/>如何定义 Bean"]
    B["Chapter 3<br/>如何建立 Bean 之间的关系"]
    C["Chapter 4<br/>如何通过 Abstraction 降低 Coupling"]
    D["Chapter 5<br/>Spring 如何管理 Bean"]
    E["5.1 Singleton Scope"]
    F["5.2 Prototype Scope"]
    G["Eager Instantiation"]
    H["Lazy Instantiation"]

    A --> B --> C --> D
    D --> E
    D --> F
    E --> G
    E --> H

```

### **5.0.8 Summary**

整个 Introduction 其实围绕着一个问题。

当我们使用 IoC，把创建和管理 object 的控制权交给 Spring 之后，**Spring 究竟是按照什么规则来管理这些 object 的？**

Chapter 5 将带我们回答三个问题。

1. **How many?** Spring 应该创建多少个 instance？
2. **When?** Spring 应该在什么时候创建 instance？
3. **How to choose?** 在真实的 application 中，我们应该如何选择合适的管理方式？

接下来的 **5.1 Using the singleton bean scope**，就会从我们过去一直在使用的 default behavior 开始讲解。

## **5.1 Using the singleton bean scope**

在 Chapter 2、3 和 4，我们已经学习了如何让 Spring 管理 object，以及如何让这些 object 互相合作。

但如果你仔细想一想，其实还有几个问题，我们一直没有讨论过。

假设你正在开发一个类似 Facebook 的社交平台，有以下三个 class。

- `CommentService` 负责处理评论相关的业务。
- `UserService` 负责处理用户相关的业务。
- `CommentRepository` 负责操作储存在 database 中的评论。

其中，`CommentService` 和 `UserService` 都需要使用 `CommentRepository`。

```mermaid

flowchart TD
    A[CommentService] --> C[CommentRepository]
    B[UserService] --> C
    C --> D[(Database)]

```

现在有几个很值得思考的问题。

1. Spring 会为这两个 Service 分别创建一个 `CommentRepository` 吗？
2. 如果有 1,000 个用户同时发表评论，Spring 会创建 1,000 个 `CommentService` 吗？
3. 如果所有用户共用同一个 `CommentService`，他们的数据不会互相干扰吗？
4. Spring 究竟在什么时候创建这些 object？Application 启动时，还是第一次使用时？

这就是整个 5.1 要解决的问题。

作者将它分成三个部分。

| Section                                       | 核心问题                       |
| --------------------------------------------- | ------------------------------ |
| 5.1.1 How singleton beans work                | Spring 如何创建和共享 object？ |
| 5.1.2 Singleton beans in real-world scenarios | 共享 object 会带来什么问题？   |
| 5.1.3 Using eager and lazy instantiation      | Spring 什么时候创建 object？   |

------

### **5.1.1 How singleton beans work**

**为什么需要 singleton？**

让我们暂时忘记 Spring，回到最普通的 Java 程序。

假设你有一个 `CommentRepository`。

```
public class CommentRepository {

    public void save(String comment) {
        // Save comment into database
    }
}
```

然后你有两个 Service。

```
public class CommentService {

    private CommentRepository repository =
        new CommentRepository();
}
public class UserService {

    private CommentRepository repository =
        new CommentRepository();
}
```

当你执行以下代码时：

```
CommentService cs = new CommentService();
UserService us = new UserService();
```

Memory 中会出现什么？

```mermaid

flowchart TD
    subgraph Heap
        A[CommentService] --> C[CommentRepository #1]
        B[UserService] --> D[CommentRepository #2]
    end

    C --> E[(Database)]
    D --> E

```

我们创建了两个不同的 `CommentRepository` instance。

但仔细想想，如果 `CommentRepository` 只是提供一些操作 database 的 method，本身没有储存某个特定用户的数据，那么我们真的需要两个 instance 吗？

其实没有必要。

我们完全可以这样写。

```
CommentRepository repository = new CommentRepository();

CommentService cs = new CommentService(repository);
UserService us = new UserService(repository);
```

现在两个 Service 共享同一个 `CommentRepository`。

```mermaid

flowchart TD
    subgraph Heap
        A[CommentService] --> C[CommentRepository #1]
        B[UserService] --> C
    end

    C --> D[(Database)]

```

这样做可以减少不必要的 object creation 和 memory consumption。

而当我们使用 Spring 时，就可以将这项管理工作交给 Spring。

这也是 Spring 默认采用的管理方式。

**Singleton Bean Scope。**

------

**什么是 Singleton Bean Scope？**

先理解 Scope 这个单词。

Scope 在这里描述的是 Spring 如何管理一个 bean 的 instance，包括什么时候复用已有的 instance，以及什么时候需要创建新的 instance。

对于 Singleton Bean Scope，你可以记住以下定义。

> 在同一个 Spring context 中，对于同一个 bean definition，Spring 只管理一个共享的 instance。每次请求这个 bean 时，都会获得指向同一个 instance 的 reference。

这里有三个非常重要的条件。

- 同一个 Spring context
- 同一个 bean definition
- 同一个 object instance

而且 **singleton 是 Spring 默认的 bean scope**。

这意味着，当你在之前的章节中使用以下 annotations 时，其实你已经一直在使用 singleton。

```
@Component
@Service
@Repository
@Controller
@Bean
```

只是之前我们没有特别讨论它。

例如：

```
@Service
public class CommentService {
}
```

在 scope 方面，等同于：

```
@Service
@Scope("singleton")
public class CommentService {
}
```

通常我们不需要特地写出 `@Scope("singleton")`。

------

**使用 @Bean 创建 singleton bean**

**对应书本 Figure 5.2、Listing 5.1 和 Listing 5.2，Project `sq-ch5-ex1`。**

我们来看看作者的第一个实验。

**Step 1 — 创建 CommentService**

```
public class CommentService {
}
```

一个非常普通的 Java class。

**Step 2 — 将 CommentService 加入 Spring context**

```
@Configuration
public class ProjectConfig {

    @Bean
    public CommentService commentService() {
        return new CommentService();
    }
}
```

回忆一下 Chapter 2。

默认情况下，使用 `@Bean` 时，method name 会成为 bean name。

因此 Spring 会管理一个这样的 bean。

| Property   | Value            |
| ---------- | ---------------- |
| Bean name  | `commentService` |
| Bean type  | `CommentService` |
| Bean scope | `singleton`      |

**Step 3 — 尝试获取两次**

```
public class Main {

    public static void main(String[] args) {

        var c = new AnnotationConfigApplicationContext(
            ProjectConfig.class
        );

        var cs1 = c.getBean(
            "commentService",
            CommentService.class
        );

        var cs2 = c.getBean(
            "commentService",
            CommentService.class
        );

        System.out.println(cs1 == cs2);
    }
}
```

先不要看答案。

你觉得会输出 `true` 还是 `false`？

答案是：

```
true
```

为什么？

因为 `cs1` 和 `cs2` 都指向同一个 object。

```mermaid

flowchart TD
    subgraph Main
        A[cs1]
        B[cs2]
    end

    subgraph Spring Context
        C["commentService<br/>CommentService instance #1"]
    end

    A --> C
    B --> C

```

这里需要回忆一个 Java SE 的知识。

当 `==` 用于比较两个 object reference 时，它检查的是两个 reference 是否指向同一个 object。

例如：

```
CommentService a = new CommentService();
CommentService b = new CommentService();

System.out.println(a == b); // false
```

而：

```
CommentService a = new CommentService();
CommentService b = a;

System.out.println(a == b); // true
```

Spring 的 singleton 行为就类似第二种情况。

即使你调用一万次 `getBean()`，只要请求的是同一个 singleton bean，获得的仍然是同一个 instance 的 reference。

------

**可是 @Bean method 里面明明写了 new，为什么没有创建两个 object？**

这是初学 Spring 时很容易产生的疑问。

```
@Bean
public CommentService commentService() {
    return new CommentService();
}
```

既然里面写了：

```
return new CommentService();
```

那么每次调用 `getBean()`，不应该都会执行一次 `new` 吗？

关键在于：

**调用 `getBean()` 和重新执行 `@Bean` method 是两件不同的事情。**

Spring 内部会保存已经创建好的 singleton instance。

为了方便理解，你可以暂时想象 Spring 内部有一个类似这样的 Map。

```
Map<String, Object> singletonObjects = new HashMap<>();
```

当 Spring 初始化 context 时，它会根据 bean definition 创建 object，然后保存起来。

简化后的逻辑类似：

```
CommentService service = new CommentService();

singletonObjects.put("commentService", service);
```

此时 Spring 内部的情况可以想象成：

| Bean name        | Object reference     |
| ---------------- | -------------------- |
| `commentService` | `CommentService@101` |

当你第一次调用：

```
var cs1 = c.getBean("commentService");
```

类似于：

```
var cs1 = singletonObjects.get("commentService");
```

第二次调用：

```
var cs2 = c.getBean("commentService");
```

类似于：

```
var cs2 = singletonObjects.get("commentService");
```

自然就会得到同一个 object。

```mermaid

flowchart TD
    A["getBean()"] --> B{Singleton instance<br/>already exists?}

    B -->|Yes| C[Return existing instance]
    B -->|No| D[Create instance]
    D --> E[Store instance]
    E --> C

```

这只是帮助你理解的简化模型。实际 Spring 内部还有 dependency resolution、bean initialization、thread synchronization 等机制。

不过，现在你只需要掌握一个核心概念：

**Spring 会记住已经创建好的 singleton bean。**

------

**Spring Singleton 和 Singleton Design Pattern 有什么区别？**

**对应书本 Figure 5.1。**

作者在这一节特别提醒，如果你以前学习过 Design Patterns，很可能会对 Spring 的 singleton 感到困惑。

因为这两个概念虽然都叫 Singleton，但它们对「唯一」的定义有所不同。

**Traditional Singleton Design Pattern**

假设你希望一个 class 在通常的 Java application 环境中只提供一个 instance。

你可能会这样写：

```
public class CommentService {

    private static final CommentService INSTANCE =
        new CommentService();

    private CommentService() {
    }

    public static CommentService getInstance() {
        return INSTANCE;
    }
}
```

注意这里的设计。

```
private CommentService() {
}
```

Constructor 是 private。

因此外部无法直接执行：

```
new CommentService(); // Compilation error
```

外部只能通过：

```
CommentService a = CommentService.getInstance();
CommentService b = CommentService.getInstance();

System.out.println(a == b); // true
```

在这种设计中，`CommentService` 自己负责控制 instance 的创建。

**Spring Singleton**

在 Spring 中，你不需要 private constructor，也不需要 static instance。

```
public class CommentService {
}
```

你甚至可以这样配置：

```
@Configuration
public class ProjectConfig {

    @Bean
    public CommentService commentService1() {
        return new CommentService();
    }

    @Bean
    public CommentService commentService2() {
        return new CommentService();
    }
}
```

这里有一个很有趣的问题。

两个 method 都返回 `CommentService`，而且两个 bean 都是 singleton。

那么 Spring context 中究竟有几个 `CommentService` instance？

答案是 **两个**。

```mermaid

flowchart TD
    subgraph Spring Context
        A[commentService1] --> C[CommentService instance #1]
        B[commentService2] --> D[CommentService instance #2]
    end

```

因为我们定义了两个不同的 bean。

| Bean name         | Bean type        | Instance | Scope     |
| ----------------- | ---------------- | -------- | --------- |
| `commentService1` | `CommentService` | Object A | singleton |
| `commentService2` | `CommentService` | Object B | singleton |

我们可以通过代码验证。

```
var a = c.getBean("commentService1");
var b = c.getBean("commentService1");

var x = c.getBean("commentService2");
var y = c.getBean("commentService2");

System.out.println(a == b); // true
System.out.println(x == y); // true
System.out.println(a == x); // false
```

每一个 bean 都有自己唯一的 instance。

但它们可以属于相同的 class。

**两者的区别**

|                                            | Singleton Design Pattern        | Spring Singleton                    |
| ------------------------------------------ | ------------------------------- | ----------------------------------- |
| 谁负责管理 instance？                      | Class 自己                      | Spring container                    |
| 如何取得 instance？                        | `getInstance()`                 | DI 或 `getBean()`                   |
| 是否需要 private constructor？             | 通常需要                        | 不需要                              |
| 唯一性的范围                               | 通常每个 ClassLoader 中的 class | 每个 container 中的 bean definition |
| 同一个 class 能否有多个受管理的 instance？ | 通常不允许                      | 可以                                |

这也解释了为什么 Chapter 3 会出现 `@Primary` 和 `@Qualifier`。

因为即使所有 bean 都是 singleton，Spring context 仍然可以拥有多个相同 type 的 bean。

**Singleton 并不代表一个 class 只能有一个 object。**

------

**使用 stereotype annotations 创建 singleton bean**

**对应书本 Figure 5.3、Figure 5.4 和 Listing 5.3，Project `sq-ch5-ex2`。**

前面的例子使用了 `@Bean`。

那么如果我们使用 Chapter 4 刚刚学过的 `@Service` 和 `@Repository`，结果会有什么不同吗？

我们回到最开始的评论系统。

**Step 1 — CommentRepository**

```
@Repository
public class CommentRepository {
}
```

**Step 2 — CommentService**

```
@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    public CommentRepository getCommentRepository() {
        return commentRepository;
    }
}
```

**Step 3 — UserService**

```
@Service
public class UserService {

    @Autowired
    private CommentRepository commentRepository;

    public CommentRepository getCommentRepository() {
        return commentRepository;
    }
}
```

**Step 4 — Configuration class**

```
@Configuration
@ComponentScan(basePackages = {
    "services",
    "repositories"
})
public class ProjectConfig {
}
```

当 Spring 执行 Component Scanning 时，会发现这三个 class，并注册三个 bean。

| Bean name           | Bean type           | Scope     |
| ------------------- | ------------------- | --------- |
| `commentService`    | `CommentService`    | singleton |
| `userService`       | `UserService`       | singleton |
| `commentRepository` | `CommentRepository` | singleton |

接下来 Spring 发现两个 Service 都需要 `CommentRepository`。

于是 Spring 将同一个 `CommentRepository` instance 的 reference 注入这两个 Service。

```mermaid

flowchart TD
    subgraph Spring Context
        A["CommentService<br/>commentRepository"]
        B["UserService<br/>commentRepository"]
        C["CommentRepository<br/>Instance #1"]

        A -->|Autowired| C
        B -->|Autowired| C
    end

```

**Step 5 — 验证**

```
public class Main {

    public static void main(String[] args) {

        var c = new AnnotationConfigApplicationContext(
            ProjectConfig.class
        );

        var s1 = c.getBean(CommentService.class);
        var s2 = c.getBean(UserService.class);

        boolean result =
            s1.getCommentRepository()
            ==
            s2.getCommentRepository();

        System.out.println(result);
    }
}
```

输出：

```
true
```

这说明无论是通过 `getBean()` 主动获取 bean，还是通过 `@Autowired` 让 Spring 自动注入 bean，singleton 的行为都是一样的。

还记得 Chapter 3 的 Dependency Injection 吗？

现在我们对它的理解可以更进一步了。

- Dependency Injection 决定 Spring 将哪个 dependency 提供给一个 object。
- Bean Scope 决定 Spring 提供已有的 instance，还是创建新的 instance。

这两个机制是一起工作的。

------

### **5.1.2 Singleton beans in real-world scenarios**

我认为这是整个 5.1 最重要的部分，尤其是你以后想成为 Java Backend Developer。

因为理解 singleton 的行为很简单，但如果不知道如何正确使用它，就很容易在实际开发中制造出非常难以发现的 bug。

**如果 1,000 个用户同时访问，会发生什么？**

假设你正在开发你的 PasarPixel 项目，不过这一次我们使用 Spring Boot 来实现 backend。

你有一个 `CommentService`，负责让 Buyer 在商品下面发表评论。

```
@Service
public class CommentService {

    public void publishComment(String comment) {
        // Save comment
    }
}
```

现在有三个用户同时发表评论。

| User    | Comment        |
| ------- | -------------- |
| Alice   | Great product! |
| Bob     | Very useful!   |
| Charlie | I love it!     |

在一个典型的 Spring MVC application 中，Tomcat 可以使用不同的 thread 来处理这些同时到来的 HTTP request。

```mermaid

flowchart TD
    A[Alice] --> T1[Thread 1]
    B[Bob] --> T2[Thread 2]
    C[Charlie] --> T3[Thread 3]

    T1 --> S[CommentService]
    T2 --> S
    T3 --> S

    S --> R[CommentRepository]
    R --> D[(Database)]

```

注意，虽然这里有三个用户、三个 request、三个 thread，但是只有一个 `CommentService` instance。

因为它是 singleton。

即使有 1,000 个用户同时访问，这个 singleton bean 仍然只有一个 instance。

那么问题来了。

**如果所有人都使用同一个 object，他们的数据不会互相覆盖吗？**

答案取决于你如何设计这个 class。

------

**一个非常危险的设计**

假设你这样实现 `CommentService`。

```
@Service
public class CommentService {

    private String currentComment;

    public void publishComment(String comment) {

        this.currentComment = comment;

        // Perform some business logic

        saveToDatabase(this.currentComment);
    }

    private void saveToDatabase(String comment) {
        System.out.println(comment);
    }
}
```

单独测试时，看起来完全没有问题。

```
service.publishComment("Great product!");
```

输出：

```
Great product!
```

再测试一次：

```
service.publishComment("Very useful!");
```

输出：

```
Very useful!
```

一切正常。

于是你将这个 application 部署到 production。

某一天，Alice 和 Bob 几乎同时提交了一条评论。

**第一步 — Alice 提交评论**

Thread 1 开始执行：

```
this.currentComment = "Great product!";
```

此时 object 的状态是：

```
currentComment = "Great product!";
```

但是在 Thread 1 执行 `saveToDatabase()` 之前，Thread 2 也开始执行了。

**第二步 — Bob 提交评论**

Thread 2 执行：

```
this.currentComment = "Very useful!";
```

因为两个 thread 使用的是同一个 `CommentService`，所以现在 object 的状态变成了：

```
currentComment = "Very useful!";
```

Alice 的评论已经被覆盖了。

**第三步 — Alice 继续执行**

Thread 1 继续执行：

```
saveToDatabase(this.currentComment);
```

但是此时 `currentComment` 已经是 Bob 的评论。

**第四步 — Bob 继续执行**

Thread 2 也执行：

```
saveToDatabase(this.currentComment);
```

最终可能出现以下结果。

| User  | Original comment | Saved comment |
| ----- | ---------------- | ------------- |
| Alice | Great product!   | Very useful!  |
| Bob   | Very useful!     | Very useful!  |

整个过程可以这样理解。

```mermaid

sequenceDiagram
    participant A as Thread 1 Alice
    participant S as CommentService
    participant B as Thread 2 Bob
    participant D as Database

    A->>S: currentComment = Great product!
    B->>S: currentComment = Very useful!

    Note over S: Alice's comment is overwritten

    A->>S: Read currentComment
    S-->>A: Very useful!
    A->>D: Save Very useful!

    B->>S: Read currentComment
    S-->>B: Very useful!
    B->>D: Save Very useful!

```

这就是作者在 Figure 5.5 中想要表达的问题。

**Race Condition。**

------

**什么是 Race Condition？**

当多个 thread 同时访问共享资源，其中至少一个 thread 修改该资源，而程序的正确性取决于这些操作的执行顺序时，就可能产生 Race Condition。

为什么它叫 Race？

你可以想象两个 thread 正在比赛，谁先执行某一个操作，会影响最终结果。

有时候 Alice 的操作先完成，一切正常。

有时候 Bob 在 Alice 执行到一半的时候修改了数据，结果就出错了。

更麻烦的是，这类 bug 经常具有以下特点。

- 自己在 IntelliJ 测试时正常。
- 用户比较少的时候正常。
- 用户访问量增加后偶尔出现错误。
- 重新执行相同操作却无法重现错误。

因为每次 thread 的执行顺序都可能不同。

这也是为什么 concurrency bug 通常比普通的逻辑错误更难 debug。

------

**如何解决这个问题？**

最简单的方法，就是不要将每一个 request 的数据保存在 singleton bean 的 instance field 中。

将刚才的代码修改成以下形式。

```
@Service
public class CommentService {

    public void publishComment(String comment) {

        // Perform some business logic

        saveToDatabase(comment);
    }

    private void saveToDatabase(String comment) {
        System.out.println(comment);
    }
}
```

我们只是删除了：

```
private String currentComment;
```

现在直接使用 method parameter。

为什么这样就解决了刚才的问题？

这就需要回忆 Java SE 中的 JVM Memory Structure。

**Instance field 和 Local variable 的区别**

当一个 object 被创建时，它的 instance fields 属于这个 object。

如果多个 thread 共享这个 object，那么它们也会访问同一份 instance fields。

但是每个 thread 都有自己的 JVM Stack，每次 method invocation 也会拥有自己的 Stack Frame，用来保存 method parameters 和 local variables 等信息。

```mermaid

flowchart TD
    subgraph T1[Thread 1 Stack]
        A["publishComment()<br/>comment = Great product!"]
    end

    subgraph T2[Thread 2 Stack]
        B["publishComment()<br/>comment = Very useful!"]
    end

    subgraph Heap
        C["CommentService<br/>Singleton instance"]
    end

    A --> C
    B --> C

```

虽然两个 thread 使用的是同一个 `CommentService` object，但它们各自拥有独立的 method invocation。

因此：

- Alice 有自己的 `comment` parameter。
- Bob 有自己的 `comment` parameter。
- 两者不会覆盖彼此的 parameter。

|                                   | Instance field | Local variable / Parameter |
| --------------------------------- | -------------- | -------------------------- |
| 属于谁？                          | Object         | Method invocation          |
| 在 singleton bean 中是否共享？    | 是             | 变量本身不共享             |
| 生命周期                          | 跟随 object    | 跟随 method invocation     |
| 适合保存当前 request 的临时数据？ | 通常不适合     | 适合                       |

需要注意，local variable 如果保存的是一个共享 mutable object 的 reference，仍然可能出现 concurrency 问题。独立的是变量本身。

------

**Mutable、Immutable 和 Stateless**

作者在这里特别强调：

> 尽量将 singleton bean 设计成 immutable，避免多个 thread 修改它的状态。

为了真正理解作者的意思，我们先认识三个概念。

**Mutable**

一个 object 创建之后，其内部状态仍然可以改变。

```
public class User {

    private String name;

    public void setName(String name) {
        this.name = name;
    }
}
User user = new User();

user.setName("Alice");
user.setName("Bob");
```

这个 object 是 mutable，因为它的状态可以修改。

**Immutable**

一个 object 创建完成之后，其状态无法再改变。

```
public final class User {

    private final String name;

    public User(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
```

例如 Java 中的 `String` 就是一个经典的 immutable class。

**Stateless**

Stateless 表示一个 object 不需要记住上一次业务操作的数据。

例如：

```
@Service
public class CalculatorService {

    public int add(int a, int b) {
        return a + b;
    }
}
```

你可以执行：

```
service.add(10, 20);
service.add(30, 40);
```

每一次计算都是独立的。

`CalculatorService` 不需要记住上一次是谁调用它，也不需要保存上一次的计算结果。

因此它非常适合成为 singleton bean。

在实际 Spring Backend 开发中，我们通常希望 Service 是 **Stateless** 的。

换句话说：

**Service 可以记住自己需要与哪些 dependency 合作，但不要记住刚才服务了哪一个用户。**

------

**为什么作者再次推荐 Constructor Injection？**

还记得 Chapter 3 中，作者一直推荐 Constructor Injection 吗？

现在你会发现，除了方便测试和明确 dependency 之外，它还有另外一个重要的优势。

让我们回到刚才的代码。

**Field Injection**

```
@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;
}
```

这里的 `commentRepository` 可以被重新赋值。

例如，在 class 内部可以执行：

```
this.commentRepository = new CommentRepository();
```

作者建议将它改成 Constructor Injection。

**Constructor Injection**

```
@Service
public class CommentService {

    private final CommentRepository commentRepository;

    public CommentService(
        CommentRepository commentRepository
    ) {
        this.commentRepository = commentRepository;
    }

    public CommentRepository getCommentRepository() {
        return commentRepository;
    }
}
```

注意这个 keyword。

```
final
```

当 constructor 执行完成之后，这个 field 就不能再被重新赋值。

```
this.commentRepository = new CommentRepository();
// Compilation error
```

因此，我们可以更加明确地表达这个 class 的设计意图。

`CommentService` 在创建时就确定了它的 dependency，之后一直使用这个 dependency。

不过有一个非常重要的细节。

**final 不代表整个 object 都是 immutable**

例如：

```
private final List<String> comments = new ArrayList<>();
```

你不能这样做：

```
comments = new ArrayList<>(); // Compilation error
```

但是仍然可以这样做：

```
comments.add("Hello"); // Allowed
```

`final` 限制的是 reference 的重新赋值，并没有阻止被引用的 object 修改内部状态。

因此，Constructor Injection 配合 `final` 有助于设计 immutable object，但不会自动保证整个 bean 是 thread-safe。

------

**哪些 object 适合成为 singleton bean？**

我们回到 PasarPixel 的例子。

假设你正在设计一个 Spring Backend。

| Class            | 适合成为 singleton bean？ | 原因                          |
| ---------------- | ------------------------- | ----------------------------- |
| `UserController` | ✅                         | 处理用户相关的 HTTP request   |
| `AssetService`   | ✅                         | 提供商品相关的业务逻辑        |
| `OrderService`   | ✅                         | 提供订单处理逻辑              |
| `UserRepository` | ✅                         | 提供 database 操作            |
| `EmailService`   | ✅                         | 提供发送 Email 的功能         |
| `User`           | ❌ 通常不适合              | 每个用户拥有不同的数据        |
| `Order`          | ❌ 通常不适合              | 每一份订单拥有不同的数据      |
| `Comment`        | ❌ 通常不适合              | 每一条评论都是独立的数据      |
| `LoginRequest`   | ❌ 通常不适合              | 每一个 request 拥有不同的数据 |

例如：

```
@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public void createOrder(String productId) {

        Order order = new Order(productId);

        orderRepository.save(order);
    }
}
```

这里有两个不同的生命周期。

- `OrderService` 由 Spring 管理，整个 application 运行期间可以重复使用。
- `Order` 在每次创建订单时产生，每一份订单都是独立的 object。

```mermaid

flowchart TD
    subgraph Spring Context
        A[OrderService] --> B[OrderRepository]
    end

    A -->|Request 1| C[Order #1]
    A -->|Request 2| D[Order #2]
    A -->|Request 3| E[Order #3]

```

这也呼应了作者在第 108 页特别提出的建议。

不是每一个 Java object 都需要交给 Spring 管理。

只有当你需要 Spring 提供的 DI、AOP、transaction management 等能力时，才有必要考虑将它注册为 bean。

你仍然可以正常使用 `new`。

------

**Singleton bean 一定不能是 mutable 吗？**

技术上是可以的。

例如，一个 application 需要统计某个功能总共被使用了多少次。

```
@Service
public class CounterService {

    private int count = 0;

    public void increment() {
        count++;
    }
}
```

这里的 `count` 是共享的 mutable state。

而且：

```
count++;
```

实际上涉及多个操作。

```
int temp = count;
temp = temp + 1;
count = temp;
```

假设两个 thread 同时执行。

| Step | Thread 1    | Thread 2    |
| ---- | ----------- | ----------- |
| 1    | Read 0      |             |
| 2    |             | Read 0      |
| 3    | Calculate 1 |             |
| 4    |             | Calculate 1 |
| 5    | Write 1     |             |
| 6    |             | Write 1     |

原本应该得到 `2`，最后却只得到 `1`。

可以使用 Java 提供的 concurrency mechanisms 来解决。

例如：

```
@Service
public class CounterService {

    private final AtomicInteger count =
        new AtomicInteger(0);

    public void increment() {
        count.incrementAndGet();
    }
}
```

也可以根据情况使用 `synchronized`、Lock 等机制。

不过这些设计增加了 complexity，某些 synchronization 方式还可能影响 performance。

所以作者的建议是，在一般的业务开发中，优先避免不必要的共享 mutable state。

请记住：

**Spring 保证 singleton bean 的 instance 被复用，但不会自动保证你的业务代码是 thread-safe。**

------

### **5.1.3 Using eager and lazy instantiation**

到目前为止，我们已经知道 Spring 会重复使用同一个 singleton instance。

但是还有一个问题没有解决。

Spring 究竟什么时候执行下面这一行？

```
new CommentService();
```

是在 application 启动时？

还是第一次有人需要 `CommentService` 时？

Spring 提供了两种方式。

- Eager Instantiation
- Lazy Instantiation

------

**Eager Instantiation**

Eager 的意思是迫不及待、积极主动。

Instantiation 指的是创建 object instance 的过程。

因此 Eager Instantiation 可以理解为提前将 object 准备好。

这也是 Spring `ApplicationContext` 对普通 singleton bean 的默认行为。

**对应书本 Project `sq-ch5-ex3`。**

让我们做一个简单的实验。

**Step 1 — 在 Constructor 中打印信息**

```
@Service
public class CommentService {

    public CommentService() {
        System.out.println(
            "CommentService instance created!"
        );
    }
}
```

每当一个 `CommentService` instance 被创建时，我们就会看到一条信息。

**Step 2 — Configuration class**

```
@Configuration
@ComponentScan(basePackages = "services")
public class ProjectConfig {
}
```

**Step 3 — 启动 Spring context**

```
public class Main {

    public static void main(String[] args) {

        System.out.println("Before context");

        var c = new AnnotationConfigApplicationContext(
            ProjectConfig.class
        );

        System.out.println("After context");
    }
}
```

注意，我们完全没有调用：

```
c.getBean(CommentService.class);
```

甚至没有任何地方使用 `CommentService`。

你觉得 constructor 会被执行吗？

输出：

```
Before context
CommentService instance created!
After context
```

它已经被创建了。

```mermaid

flowchart TD
    A[Application starts]
    B[Initialize Spring context]
    C[Discover CommentService]
    D[Create CommentService instance]
    E[Store singleton instance]
    F[Context ready]
    G[Application requests bean]
    H[Return existing instance]

    A --> B --> C --> D --> E --> F --> G --> H

```

即使整个 application 运行期间没有任何地方使用这个 bean，Spring 仍然会在初始化 context 时创建它。

这就是 Eager Instantiation。

------

**Lazy Instantiation**

Lazy 的意思是懒惰。

在计算机领域，Lazy 通常表示将某项工作延迟到真正需要的时候才执行。

你之前学习 MyBatis 的 Lazy Loading 时，其实已经接触过类似的设计思想。

现在我们只需要在刚才的 class 中增加一个 annotation。

```
@Lazy
```

**对应书本 Project `sq-ch5-ex4`。**

```
@Service
@Lazy
public class CommentService {

    public CommentService() {
        System.out.println(
            "CommentService instance created!"
        );
    }
}
```

再次执行刚才的 Main。

```
public class Main {

    public static void main(String[] args) {

        System.out.println("Before context");

        var c = new AnnotationConfigApplicationContext(
            ProjectConfig.class
        );

        System.out.println("After context");
    }
}
```

这一次输出：

```
Before context
After context
```

Constructor 没有被执行。

那么 Spring 是不是不知道 `CommentService` 的存在？

其实 Spring 已经知道了。

它已经通过 Component Scanning 发现并注册了这个 bean 的 definition，只是暂时还没有创建对应的 instance。

这里需要区分两个概念。

| Concept         | 含义                                           |
| --------------- | ---------------------------------------------- |
| Bean Definition | Spring 用来描述如何创建和管理 bean 的 metadata |
| Bean Instance   | 实际创建出来的 Java object                     |

你可以将 Bean Definition 想象成一份制作食物的 recipe，而 Bean Instance 就是按照 recipe 制作出来的食物。

拥有 recipe，并不代表食物已经做好了。

------

**第一次获取 Lazy Bean 时会发生什么？**

现在修改 Main。

```
public class Main {

    public static void main(String[] args) {

        var c = new AnnotationConfigApplicationContext(
            ProjectConfig.class
        );

        System.out.println("Before retrieving");

        var cs1 = c.getBean(CommentService.class);

        System.out.println("After retrieving");

        var cs2 = c.getBean(CommentService.class);

        System.out.println(cs1 == cs2);
    }
}
```

输出：

```
Before retrieving
CommentService instance created!
After retrieving
true
```

这次 Spring 在第一次调用 `getBean()` 时才创建 `CommentService`。

第二次调用时，直接返回已经创建好的 instance。

```mermaid

flowchart TD
    A[Application starts]
    B[Initialize Spring context]
    C[Register Bean Definition]
    D[Context ready]
    E[First getBean]
    F[Create CommentService instance]
    G[Store singleton instance]
    H[Second getBean]
    I[Return existing instance]

    A --> B --> C --> D --> E --> F --> G --> H --> I

```

这里千万不要混淆。

**Lazy singleton 仍然是 singleton。**

`@Lazy` 只改变创建 instance 的时间，并没有改变 instance 的共享方式。

------

**@Lazy 也可以搭配 @Bean 使用**

如果你使用的是 Configuration class，而不是 stereotype annotations，也可以这样写：

```
@Configuration
public class ProjectConfig {

    @Bean
    @Lazy
    public CommentService commentService() {
        return new CommentService();
    }
}
```

效果相同。

**一个额外需要注意的情况**

假设你有一个 Lazy bean。

```
@Repository
@Lazy
public class CommentRepository {
}
```

但是另一个默认 Eager 的 bean 在 constructor 中需要它。

```
@Service
public class CommentService {

    private final CommentRepository repository;

    public CommentService(
        CommentRepository repository
    ) {
        this.repository = repository;
    }
}
```

当 Spring 启动时，为了创建 `CommentService`，它必须先提供 `CommentRepository`。

因此，即使 `CommentRepository` 标记了 `@Lazy`，它仍然可能在启动时被创建。

因为此时已经有其他 bean 需要它了。

```mermaid

flowchart TD
    A[Context initialization]
    B[Create eager CommentService]
    C[Needs CommentRepository]
    D[Create lazy CommentRepository]
    E[Inject dependency]
    F[CommentService ready]

    A --> B --> C --> D --> E --> F

```

所以准确来说，Lazy Instantiation 是延迟到第一次真正需要该 bean 的时候，而这个时间点也有可能发生在 context initialization 期间。

------

**为什么 Spring 默认使用 Eager Instantiation？**

你可能会想：

既然 Lazy 可以避免创建没有被使用的 object，为什么不直接让所有 bean 都使用 Lazy？

我们通过一个实际场景来理解。

假设你正在开发一个电商平台，其中有以下几个 Service。

```
UserService
OrderService
PaymentService
EmailService
```

现在你的 `PaymentService` 在初始化时需要读取一个 API Key。

```
@Service
public class PaymentService {

    public PaymentService() {

        String apiKey = System.getenv("PAYMENT_API_KEY");

        if (apiKey == null) {
            throw new IllegalStateException(
                "Missing payment API key"
            );
        }
    }
}
```

结果你在部署 application 时，忘记设置 API Key。

**Scenario A — Eager Instantiation**

Application 启动。

Spring 尝试创建 `PaymentService`，发现 API Key 不存在。

Application startup 失败。

```
Application startup failed
Missing payment API key
```

你马上就知道 configuration 有问题，可以立即修复。

**Scenario B — Lazy Instantiation**

假设没有其他 eager bean 在启动时要求这个 instance。

Application 成功启动。

```
Application started successfully
```

用户可以正常注册、登录、浏览商品、加入购物车。

直到几个小时后，第一个用户准备付款。

Spring 第一次尝试创建 `PaymentService`。

```
Missing payment API key
```

用户付款失败。

这时候你才发现原来 application 一开始就存在问题。

这就是 Eager Instantiation 的一个重要优势。

**Fail Fast。**

尽可能在 application 启动阶段就发现 bean creation 和 configuration 相关的问题。

此外，Eager Instantiation 提前完成了初始化工作，第一次业务请求通常不需要额外等待这些 bean 创建。

------

**那么什么时候应该使用 Lazy Instantiation？**

作者在书中分享了自己过去的工作经历。

他曾经参与开发一个非常庞大的 Monolithic Application。

这个 application 被部署在不同客户的环境中，但每个客户需要使用的功能并不完全相同。

我们可以想象成一个拥有以下功能的企业管理系统。

| Module              | Company A | Company B | Company C |
| ------------------- | --------- | --------- | --------- |
| Employee Management | ✅         | ✅         | ✅         |
| Payroll             | ✅         | ❌         | ✅         |
| Inventory           | ❌         | ✅         | ❌         |
| Accounting          | ✅         | ❌         | ❌         |
| Logistics           | ❌         | ✅         | ❌         |

如果所有 bean 都使用 Eager Instantiation，那么即使 Company A 永远不会使用 Logistics，Spring 仍然会创建相关的 bean。

假设整个系统拥有几千个 bean，其中还有一些需要加载大量数据到 memory。

这就可能造成不必要的 memory consumption。

因此，作者当时的团队使用 Lazy Instantiation，让 application 只创建真正需要的 bean。

不过作者也提到，回过头来看，如果能够将系统设计得更加 modular，或者根据实际需求拆分成不同的 services，也许可以从 architecture 层面解决这个问题。

------

**Eager vs Lazy Instantiation**

|                      | Eager Instantiation    | Lazy Instantiation   |
| -------------------- | ---------------------- | -------------------- |
| 创建时间             | Context initialization | 第一次需要时         |
| 默认行为             | ✅                      | ❌                    |
| Annotation           | 无需额外 annotation    | `@Lazy`              |
| Startup time         | 可能较长               | 可能较短             |
| Initial memory usage | 可能较高               | 可能较低             |
| First access         | 通常较快               | 可能需要等待初始化   |
| Bean creation error  | 通常在启动时发现       | 可能延迟到运行时发现 |
| Instance 数量        | 一个                   | 一个                 |

作者最终的建议是：

**大部分情况下，保留 Spring 默认的 Eager Instantiation。只有存在明确需求时，再考虑使用 Lazy Instantiation。**

------

### **5.1.4 将这一节与之前学习的知识连接起来**

现在再看一段你已经非常熟悉的 Spring 代码。

```
@Service
public class CommentService {

    private final CommentRepository repository;

    public CommentService(
        CommentRepository repository
    ) {
        this.repository = repository;
    }

    public void publishComment(String text) {

        Comment comment = new Comment(text);

        repository.save(comment);
    }
}
```

虽然只有短短几行，但其实已经涉及了前面很多章节的知识。

| Code                | Concept                           | Chapter   |
| ------------------- | --------------------------------- | --------- |
| `@Service`          | 注册 bean，表达业务职责           | Chapter 4 |
| `CommentRepository` | Dependency                        | Chapter 3 |
| Constructor         | Constructor Injection             | Chapter 3 |
| `final`             | 防止 dependency 被重新赋值        | Chapter 5 |
| 默认 singleton      | 多个组件共享同一个 instance       | Chapter 5 |
| 默认 eager          | Context 初始化时创建 instance     | Chapter 5 |
| `String text`       | 每次 method invocation 独立的数据 | Chapter 5 |
| `new Comment(text)` | 独立的业务数据 object             | Chapter 5 |

从 application 启动到用户发表评论，整个过程如下。

```mermaid

flowchart TD
    subgraph Startup
        A[Initialize Spring Context]
        B[Component Scanning]
        C[Register Bean Definitions]
        D[Create CommentRepository]
        E[Create CommentService]
        F[Constructor Injection]
        G[Application Ready]

        A --> B --> C --> D --> E --> F --> G
    end

    subgraph Runtime
        H[Alice Request]
        I[Bob Request]
        J[Shared CommentService]
        K[Comment Object A]
        L[Comment Object B]

        H --> J
        I --> J
        J --> K
        J --> L
    end

    G --> H
    G --> I

```

------

### **5.1.5 本节总结**

整个 5.1 其实围绕着三个核心问题。

```mermaid

flowchart TD
    A[Singleton Bean Scope]

    A --> B[How many instances?]
    A --> C[How to share safely?]
    A --> D[When to create?]

    B --> E[One per bean definition per container]

    C --> F[Prefer stateless design]
    C --> G[Avoid shared mutable state]

    D --> H[Eager - Default]
    D --> I[Lazy - @Lazy]

```

如果你只想记住这一节最重要的知识，那么记住以下五点。

1. **Singleton 是 Spring 默认的 Bean Scope。** 同一个 container 中，同一个 bean definition 共享一个 instance。
2. **同一个 class 可以拥有多个 singleton bean。** 每一个 bean definition 都可以有自己的 instance。
3. **Singleton bean 可能被多个 thread 同时使用。** Spring 不会自动保证业务代码的 thread safety。
4. **尽量让 Service 保持 stateless。** 使用 Constructor Injection 和 `final` 保存 dependency，将每次 request 的临时数据保存在 method parameter 和 local variable 中。
5. **Eager 和 Lazy 决定创建时间。** 两者都可以是 singleton。

------

学到这里，你可能会产生一个新的疑问。

如果某个 object 确实需要保存不断变化的状态，而且我们又希望 Spring 帮忙管理它，那么能不能让 Spring 每次提供 dependency 时，都创建一个全新的 instance？

这就是下一节 **5.2 Using the prototype bean scope** 要解决的问题。

## **5.2 Using the prototype bean scope**

在上一节 5.1，我们学习了 Spring 默认使用的 bean scope —— **singleton**。

我们也发现了 singleton 存在一个需要特别注意的问题。

当多个 thread 同时使用同一个 bean，而这个 bean 内部又存在 mutable attributes，就有可能发生 race condition。

那么，你可能会想到一个很自然的解决方案。

> 既然问题来自多个 thread 共享同一个 object，那为什么不让每个人都获得一个全新的 object 呢？

这就是这一节要学习的 **prototype bean scope**。

这一节主要分成两个部分。

| Section                                       | 学习内容                                                     |
| --------------------------------------------- | ------------------------------------------------------------ |
| 5.2.1 How prototype beans work                | Spring 如何创建和管理 prototype bean                         |
| 5.2.2 Prototype beans in real-world scenarios | 实际开发中什么时候应该使用 prototype，以及一个非常容易犯的错误 |

其中，**5.2.2 是这一节最值得理解的部分**，因为它把之前学过的 Dependency Injection、singleton、prototype 和 concurrency 全部联系起来了。

------

### **5.2.1 How prototype beans work**

**从 singleton 的运作方式开始理解**

假设我们有一个非常简单的 class。

```
public class CommentService {
}
```

然后通过 `@Bean` 将它注册到 Spring context。

```
@Configuration
public class ProjectConfig {

    @Bean
    public CommentService commentService() {
        return new CommentService();
    }
}
```

接下来，我们向 Spring 获取两次这个 bean。

```
var context = new AnnotationConfigApplicationContext(
    ProjectConfig.class
);

var cs1 = context.getBean(CommentService.class);
var cs2 = context.getBean(CommentService.class);

System.out.println(cs1 == cs2);
```

根据上一节所学，你应该已经知道结果了。

```
true
```

因为 Spring 默认使用 singleton scope。

```mermaid

flowchart TD
    subgraph SpringContext["Spring Context"]
        A["CommentService Instance #1"]
    end

    B["cs1"] --> A
    C["cs2"] --> A

```

虽然我们调用了两次 `getBean()`，但是 Spring 返回的是同一个 object 的 reference。

可以将它理解为 Spring 在说：

> 这个 object 我已经创建好了，你直接拿去使用就可以了。

无论你请求多少次，只要是同一个 Spring context 中的同一个 singleton bean definition，你获得的都是同一个 instance。

------

**如果使用 prototype 呢？**

现在，我们只需要在原本的代码中添加一个 annotation。

```
@Configuration
public class ProjectConfig {

    @Bean
    @Scope(BeanDefinition.SCOPE_PROTOTYPE)
    public CommentService commentService() {
        return new CommentService();
    }
}
```

其他代码完全不变。

```
var cs1 = context.getBean(CommentService.class);
var cs2 = context.getBean(CommentService.class);

System.out.println(cs1 == cs2);
```

这一次的结果是：

```
false
```

为什么？

因为我们已经告诉 Spring，这个 bean 的 scope 是 prototype。

**每当有人向 Spring 请求这个 bean 时，Spring 都会创建一个新的 instance。**

```mermaid

flowchart TD
    A["Spring Context<br/>CommentService Bean Definition"]

    A -->|"First getBean()"| B["CommentService Instance #1"]
    A -->|"Second getBean()"| C["CommentService Instance #2"]

    D["cs1"] --> B
    E["cs2"] --> C

```

即使是同一个 thread，连续调用两次 `getBean()`，也会获得两个不同的 object。

这就是 prototype 最核心的行为。

------

**为什么作者用 Coffee Plant 来解释 prototype？**

还记得作者之前一直使用 coffee bean 来代表 Spring bean 吗？

到了这一节的 Figure 5.6，作者特意换成了一棵 Coffee Plant。

这是一个很有意思的比喻。

想象你经营一家咖啡店。

**Singleton —— 已经准备好的一杯咖啡**

店里只有一杯已经准备好的咖啡。

- Alice 来拿咖啡，你把这杯给她。
- Bob 来拿咖啡，你也让他使用同一杯。
- Charlie 来拿咖啡，还是那一杯。

所有人共享同一个 object。

**Prototype —— 可以持续生产 coffee beans 的 Coffee Plant**

现在你拥有一棵 Coffee Plant。

每当有人需要 coffee bean，你就从树上取一颗新的给他。

- Alice 获得 Coffee Bean #1。
- Bob 获得 Coffee Bean #2。
- Charlie 获得 Coffee Bean #3。

所有 coffee beans 都来自同一棵树，但是它们是不同的个体。

在这个比喻中：

| 比喻                 | Spring               |
| -------------------- | -------------------- |
| Coffee Plant         | Bean Definition      |
| Coffee Bean          | Object Instance      |
| 请求 coffee bean     | `getBean()`          |
| 生产新的 coffee bean | Object Instantiation |

这也是为什么作者在书中强调，Spring 对 prototype bean 管理的重点是 object 的 type 及其创建方式。

要进一步理解这句话，我们需要稍微深入 Spring 的内部机制。

------

**Spring context 内部究竟发生了什么？**

之前我们经常说：

> Spring context 是一个存放 beans 的容器。

这个理解在刚开始学习 Spring 时非常有帮助。

但现在，我们可以让这个理解更加准确。

Spring 内部有两个重要的概念。

**Bean Definition**

Bean Definition 记录 Spring 应该如何创建和配置一个 bean。

例如：

| Property        | Value            |
| --------------- | ---------------- |
| Bean Name       | commentService   |
| Bean Type       | CommentService   |
| Scope           | prototype        |
| Creation Method | commentService() |
| Dependencies    | None             |

你可以把 Bean Definition 理解为一份 object 的制作说明书。

**Bean Instance**

Bean Instance 则是根据这份说明书，真正创建出来的 Java object。

```
new CommentService();
```

Bean Definition 和 Bean Instance 是两件不同的东西。

**对于 singleton**

Spring 保存 Bean Definition，并且在创建 instance 后，会将这个 instance 保存起来，以便后续重复使用。

**对于 prototype**

Spring 同样保存 Bean Definition，但是每次有人请求这个 bean 时，都会根据 Bean Definition 创建新的 instance。

Spring 不会像 singleton 那样缓存创建出来的 instance 供下一次请求复用。

```mermaid

flowchart TD
    A["getBean()"] --> B["Find Bean Definition"]
    B --> C{"Bean Scope?"}

    C -->|"singleton"| D{"Instance already exists?"}
    D -->|"Yes"| E["Return existing instance"]
    D -->|"No"| F["Create new instance"]
    F --> G["Cache instance"]
    G --> H["Return instance"]

    C -->|"prototype"| I["Create new instance"]
    I --> J["Return instance"]

```

如果我们使用简化版的 Java pseudocode 来模拟 Spring 的内部逻辑，大概会是这样：

```
public Object getBean(String name) {

    BeanDefinition definition = definitions.get(name);

    if (definition.isSingleton()) {

        if (!singletonCache.containsKey(name)) {

            Object bean = createBean(definition);

            singletonCache.put(name, bean);
        }

        return singletonCache.get(name);
    }

    if (definition.isPrototype()) {

        return createBean(definition);
    }

    throw new IllegalStateException();
}
```

当然，真正的 Spring 内部还需要处理 Dependency Injection、initialization、concurrency 等机制。

但是理解 scope 的核心逻辑，这段 pseudocode 就足够了。

------

**Prototype 和 Lazy Singleton 有什么区别？**

上一节 5.1.3，我们还学习了 `@Lazy`。

你可能会发现，prototype 和 lazy singleton 看起来非常相似。

它们都是等到有人需要时才创建 object。

那么它们有什么区别？

假设我们在程序中执行以下代码：

```
var context = new AnnotationConfigApplicationContext(
    ProjectConfig.class
);

var cs1 = context.getBean(CommentService.class);
var cs2 = context.getBean(CommentService.class);
var cs3 = context.getBean(CommentService.class);
```

假设没有其他 bean 提前依赖这个 bean，那么三种情况的执行过程如下。

| 执行阶段            | Eager Singleton | Lazy Singleton | Prototype     |
| ------------------- | --------------- | -------------- | ------------- |
| 创建 Spring context | 创建 #1         | 尚未创建       | 尚未创建      |
| 第一次 `getBean()`  | 返回 #1         | 创建并返回 #1  | 创建并返回 #1 |
| 第二次 `getBean()`  | 返回 #1         | 返回 #1        | 创建并返回 #2 |
| 第三次 `getBean()`  | 返回 #1         | 返回 #1        | 创建并返回 #3 |
| 总共创建的 object   | 1               | 1              | 3             |

所以，你可以通过两个问题区分它们。

- **`@Lazy`** 决定什么时候开始创建 bean。
- **`@Scope`** 决定在什么范围内复用 bean instance。

这两个概念需要分开理解。

------

**如何声明 prototype bean？**

书中介绍了两种方式，分别对应 Chapter 2 学过的两种 bean declaration 方法。

**方法一：使用 `@Bean`**

书中的项目 `sq-ch5-ex5`。

```
@Configuration
public class ProjectConfig {

    @Bean
    @Scope(BeanDefinition.SCOPE_PROTOTYPE)
    public CommentService commentService() {
        return new CommentService();
    }
}
```

这里出现了一个新的 annotation。

```
@Scope(BeanDefinition.SCOPE_PROTOTYPE)
```

`@Scope` 用来指定一个 bean 的 scope。

而 `BeanDefinition.SCOPE_PROTOTYPE` 是 Spring 提供的一个常量，其值为：

```
"prototype"
```

因此，下面两种写法效果相同。

```
@Scope(BeanDefinition.SCOPE_PROTOTYPE)
@Scope("prototype")
```

作者使用第一种写法的好处是，如果你拼错了常量名称，compiler 就能发现错误。

而使用 String literal 时：

```
@Scope("prototpye")
```

即使拼错了，Java compiler 也不知道这个 String 有问题。

------

**方法二：使用 stereotype annotations**

书中的项目 `sq-ch5-ex6`。

还记得 Chapter 4 学过的这些 annotations 吗？

```
@Component
@Service
@Repository
@Controller
```

我们同样可以配合 `@Scope` 使用。

这一次，我们将 `CommentRepository` 声明成 prototype bean。

```
@Repository
@Scope(BeanDefinition.SCOPE_PROTOTYPE)
public class CommentRepository {
}
```

然后创建两个 service，分别依赖这个 repository。

**CommentService**

```
@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    public CommentRepository getCommentRepository() {
        return commentRepository;
    }
}
```

**UserService**

```
@Service
public class UserService {

    @Autowired
    private CommentRepository commentRepository;

    public CommentRepository getCommentRepository() {
        return commentRepository;
    }
}
```

**ProjectConfig**

```
@Configuration
@ComponentScan(
    basePackages = {"services", "repositories"}
)
public class ProjectConfig {
}
```

现在，我们的 application 中有三个 bean definitions。

| Bean              | Scope     |
| ----------------- | --------- |
| CommentService    | singleton |
| UserService       | singleton |
| CommentRepository | prototype |

注意，只有 `CommentRepository` 被设置成 prototype。

另外两个 service 仍然使用默认的 singleton scope。

------

**当 prototype 遇到 Dependency Injection**

现在思考一个问题。

虽然我们没有主动调用：

```
context.getBean(CommentRepository.class);
```

但是两个 service 都使用了 `@Autowired`。

那么它们会获得同一个 CommentRepository instance 吗？

我们来看看 Spring 启动时发生的事情。

**Step 1：创建 CommentService**

Spring 发现 `CommentService` 需要一个 `CommentRepository`。

```
@Autowired
private CommentRepository commentRepository;
```

Spring 检查了 CommentRepository 的 Bean Definition，发现它是 prototype。

于是创建：

```
CommentRepository repository1 = new CommentRepository();
```

并将它注入 CommentService。

**Step 2：创建 UserService**

Spring 又发现 `UserService` 也需要 CommentRepository。

由于 CommentRepository 是 prototype，Spring 再次创建一个新的 instance。

```
CommentRepository repository2 = new CommentRepository();
```

并将它注入 UserService。

最终的关系如下。

```mermaid

flowchart TD
    A["CommentService<br/>Singleton"]
    B["UserService<br/>Singleton"]

    A -->|"@Autowired"| C["CommentRepository #1<br/>Prototype"]
    B -->|"@Autowired"| D["CommentRepository #2<br/>Prototype"]

```

我们可以通过书中的 Listing 5.6 验证这一点。

```
public class Main {

    public static void main(String[] args) {

        var context = new AnnotationConfigApplicationContext(
            ProjectConfig.class
        );

        var s1 = context.getBean(CommentService.class);
        var s2 = context.getBean(UserService.class);

        boolean result =
            s1.getCommentRepository()
            == s2.getCommentRepository();

        System.out.println(result);
    }
}
```

输出：

```
false
```

因为两个 service 分别持有不同的 CommentRepository instance。

这也说明了一个重要的概念。

**向 Spring 请求 bean 的方式包括主动调用 `getBean()`，也包括 Spring 在执行 Dependency Injection 时解析 dependency。**

但是这里隐藏着一个非常容易产生误解的地方，我们将在下一部分看到。

------

### **5.2.2 Prototype beans in real-world scenarios**

前面我们已经知道 prototype 如何运作了。

但是，作为一个 Java Backend Developer，你真正需要知道的是：

> 在什么情况下，我需要将一个 bean 设置成 prototype？

作者特别说明，在实际 application 中，你遇到 prototype bean 的频率会远低于 singleton bean。

让我们跟着书中的例子，一步一步看看 prototype 是如何解决实际问题的。

------

**从一个真实的业务需求开始**

假设你正在开发一个类似 PasarPixel 的 marketplace。

用户可以在购买资产后发表 comment。

当用户提交 comment 时，backend 需要完成以下工作。

1. 接收用户提交的 comment。
2. 处理 comment，例如移除多余的空格。
3. 验证 comment，例如检查是否包含不允许的内容。
4. 保存处理完成的 comment。

为了遵循 Chapter 4 学过的 object responsibilities，我们决定将处理 comment 的逻辑独立出来。

创建一个名为 `CommentProcessor` 的 class。

```
public class CommentProcessor {

    private Comment comment;

    public void setComment(Comment comment) {
        this.comment = comment;
    }

    public Comment getComment() {
        return this.comment;
    }

    public void processComment() {
        // Modify the comment
    }

    public void validateComment() {
        // Validate the comment
    }
}
```

这里我顺手修正了书中 Listing 5.7 的 `getComment()` return type，以及后续例子的 method parameters 不一致的问题。

现在我们可以在 CommentService 中使用它。

```
@Service
public class CommentService {

    public void sendComment(Comment c) {

        CommentProcessor p = new CommentProcessor();

        p.setComment(c);

        p.processComment();

        p.validateComment();

        c = p.getComment();

        // Further operations
    }
}
```

整个执行流程很简单。

```mermaid

flowchart TD
    A["sendComment(c)"] --> B["new CommentProcessor()"]
    B --> C["setComment(c)"]
    C --> D["processComment()"]
    D --> E["validateComment()"]
    E --> F["getComment()"]
    F --> G["Further operations"]

```

每次调用 `sendComment()`，都会创建一个新的 CommentProcessor。

这意味着每一次操作都有自己独立的工作空间。

------

**第一个问题：CommentProcessor 需要成为 Spring bean 吗？**

这是作者在这一节特别希望你养成的思考习惯。

目前我们的 CommentProcessor 没有任何 Spring annotation。

```
public class CommentProcessor {
    // ...
}
```

我们只是使用普通 Java 的方式创建它。

```
CommentProcessor p = new CommentProcessor();
```

这样有没有问题？

**完全没有问题。**

因为目前 CommentProcessor 并不需要 Spring 提供任何额外的能力。

它自己就可以完成所有工作。

还记得之前章节提过的一个原则吗？

> 只有当一个 object 需要 Spring 提供的某种能力时，我们才需要考虑将它交给 Spring 管理。

例如 Dependency Injection。

不要因为你正在使用 Spring 开发 application，就认为所有 class 都应该加上 `@Component`。

普通的 Java object 依然有它存在的价值。

------

**现在需求发生了变化**

假设产品经理提出一个新需求。

在验证 comment 时，需要查询 database，检查用户最近是否已经提交过完全相同的 comment，以避免重复留言。

于是 CommentProcessor 需要使用 CommentRepository。

```mermaid

flowchart LR
    A["CommentService"] --> B["CommentProcessor"]
    B --> C["CommentRepository"]
    C --> D[("Database")]
```

而 CommentRepository 已经是一个 Spring bean。

```
@Repository
public class CommentRepository {

    public boolean exists(Comment comment) {
        // Query database
        return false;
    }
}
```

这里进入了一个新的例子，CommentRepository 使用默认的 singleton scope。

我们希望 Spring 自动将它注入 CommentProcessor。

```
public class CommentProcessor {

    @Autowired
    private CommentRepository commentRepository;

    private Comment comment;

    public void validateComment() {

        if (commentRepository.exists(comment)) {
            throw new IllegalArgumentException(
                "Duplicate comment"
            );
        }
    }
}
```

但是，如果我们仍然这样创建 object：

```
CommentProcessor p = new CommentProcessor();
```

会发生什么？

```
commentRepository == null
```

当执行：

```
commentRepository.exists(comment);
```

就会出现：

```
NullPointerException
```

**为什么 `@Autowired` 没有生效？**

因为这个 CommentProcessor instance 是我们自己通过 `new` 创建的。

Spring 没有参与这个 object 的创建和配置过程，自然也没有机会为它执行 Dependency Injection。

所以，如果我们希望 Spring 自动为 CommentProcessor 注入 dependency，就可以将它注册成 Spring bean。

```
@Component
public class CommentProcessor {

    @Autowired
    private CommentRepository commentRepository;

    private Comment comment;

    // ...
}
```

看起来问题解决了。

但是，我们刚刚引入了另一个更危险的问题。

------

**如果 CommentProcessor 是 singleton，会发生什么？**

注意下面这个 attribute。

```
private Comment comment;
```

它保存了当前正在处理的 comment。

而且每一次调用：

```
p.setComment(c);
```

都会改变这个 attribute。

因此 CommentProcessor 是一个 **stateful、mutable object**。

现在假设两个用户同时提交 comment。

| User  | Comment                |
| ----- | ---------------------- |
| Alice | This asset is amazing! |
| Bob   | I want a refund!       |

Backend 分别使用两个 thread 来处理他们的 request。

- Thread T1 负责 Alice。
- Thread T2 负责 Bob。

如果 CommentProcessor 是 singleton，它们就会共享同一个 CommentProcessor。

```mermaid

flowchart TD
    A["Alice<br/>Thread T1"] --> C
    B["Bob<br/>Thread T2"] --> C

    C["CommentProcessor<br/>Singleton"]

    C --> D["private Comment comment"]

```

接下来，可能发生以下执行顺序。

| Time | Thread T1（Alice）         | Thread T2（Bob）         | `p.comment` |
| ---- | -------------------------- | ------------------------ | ----------- |
| 1    | `setComment(aliceComment)` |                          | Alice       |
| 2    | `processComment()`         |                          | Alice       |
| 3    |                            | `setComment(bobComment)` | Bob         |
| 4    | `validateComment()`        |                          | Bob         |
| 5    | `getComment()`             |                          | Bob         |
| 6    |                            | `processComment()`       | Bob         |

发现问题了吗？

Alice 的 thread 明明正在处理 Alice 的 comment，但是执行到一半时，Bob 的 thread 把共享的 attribute 覆盖掉了。

最后 Alice 的 thread 竟然拿到了 Bob 的 comment。

这就是上一节 5.1.2 讨论过的 **race condition**。

更麻烦的是，这种 bug 在你一个人使用 Postman 测试时，可能完全不会出现。

直到 application 上线，多个用户同时操作，才偶尔发生，而且很难复现。

------

**使用 prototype 解决这个问题**

现在，我们已经明确了三个需求。

- CommentProcessor 需要 Spring 提供 Dependency Injection。
- CommentProcessor 内部保存着会发生变化的 state。
- 每一次 `sendComment()` 都需要独立的 CommentProcessor instance。

这正是 prototype 可以发挥作用的场景。

```
@Component
@Scope(BeanDefinition.SCOPE_PROTOTYPE)
public class CommentProcessor {

    @Autowired
    private CommentRepository commentRepository;

    private Comment comment;

    public void setComment(Comment comment) {
        this.comment = comment;
    }

    public Comment getComment() {
        return comment;
    }

    public void processComment() {
        // Process comment
    }

    public void validateComment() {
        // Validate comment
    }
}
```

现在 Spring 可以为每次获取的 CommentProcessor 创建新的 instance，同时完成 Dependency Injection。

我们希望得到这样的关系：

```mermaid

flowchart TD
    A["Alice<br/>Thread T1"] --> B["CommentProcessor #1"]
    C["Bob<br/>Thread T2"] --> D["CommentProcessor #2"]

    B --> E["comment = Alice"]
    D --> F["comment = Bob"]

    B --> G["CommentRepository<br/>Singleton"]
    D --> G

```

两个 CommentProcessor 各自保存自己的 comment，同时可以共享同一个 stateless CommentRepository。

这样 Alice 修改自己的 comment 时，就不会覆盖 Bob 的 comment。

但是，还有最后一个问题。

**我们应该如何在 CommentService 中获取这个 prototype bean？**

这也是整节最容易出错的地方。

------

### **5.2.3 最重要的陷阱：Injecting a prototype into a singleton**

假设你根据 Chapter 3 学过的 Dependency Injection，很自然地写出了以下代码。

```
@Service
public class CommentService {

    @Autowired
    private CommentProcessor p;

    public void sendComment(Comment c) {

        p.setComment(c);

        p.processComment();

        p.validateComment();

        c = p.getComment();
    }
}
```

而 CommentProcessor 已经声明成 prototype。

```
@Component
@Scope("prototype")
public class CommentProcessor {
    // ...
}
```

先停下来思考一下。

假设调用三次：

```
service.sendComment(comment1);
service.sendComment(comment2);
service.sendComment(comment3);
```

Spring 会创建多少个 CommentProcessor instance？

A. 1 个

B. 3 个

C. 每一个 thread 创建 1 个

答案是 **A，只有 1 个**。

为什么？

我们明明已经声明了 prototype！

------

**回到 Dependency Injection 发生的时间点**

我们之前学习 `@Autowired` 时，Spring 会在什么时候执行 Dependency Injection？

答案是创建和配置 bean 的过程中。

现在 CommentService 是 singleton。

```
@Service
public class CommentService {
```

因此 Spring 在创建这个 singleton bean 时，大致执行以下步骤。

**Application 启动阶段**

**Step 1** — 创建 CommentService。

```
CommentService service = new CommentService();
```

**Step 2** — 发现 CommentService 需要 CommentProcessor。

```
@Autowired
private CommentProcessor p;
```

**Step 3** — 向 Spring 请求 CommentProcessor。

由于它是 prototype，Spring 创建一个新的 instance。

```
CommentProcessor processor = new CommentProcessor();
```

Spring 同时为这个 processor 完成它所需要的 Dependency Injection。

**Step 4** — 将 CommentProcessor 注入 CommentService。

概念上相当于：

```
service.p = processor;
```

**Step 5** — Spring 保存创建完成的 singleton CommentService。

到此为止，Dependency Injection 已经完成了。

```mermaid

flowchart TD
    A["Application Startup"]
    A --> B["Create CommentService"]
    B --> C["Resolve @Autowired dependency"]
    C --> D["Create CommentProcessor #1"]
    D --> E["Inject into CommentService"]
    E --> F["Cache CommentService Singleton"]

    F --> G["sendComment(Alice)"]
    F --> H["sendComment(Bob)"]
    F --> I["sendComment(Charlie)"]

    G --> J["CommentProcessor #1"]
    H --> J
    I --> J

```

之后，无论调用多少次：

```
service.sendComment(c);
```

都只是在执行一个普通的 Java method。

Spring 不会因为你调用了这个 method，就重新执行一次 `@Autowired`。

所以：

```
private CommentProcessor p;
```

一直保存着最初注入的那个 object reference。

------

**Prototype 的真正含义**

这里一定要区分两个行为。

| 行为                                                | 是否创建新的 prototype instance |
| --------------------------------------------------- | ------------------------------- |
| 调用 `context.getBean(CommentProcessor.class)`      | ✅                               |
| Spring 为另一个 bean 解析并直接注入该 dependency    | ✅                               |
| 调用 `p.processComment()`                           | ❌                               |
| 调用 `p.validateComment()`                          | ❌                               |
| 再次调用 `service.sendComment()`，没有重新获取 bean | ❌                               |
| 另一个 thread 使用已经注入的 `p`                    | ❌                               |

请记住这一句话：

> **Prototype 是每次向 Spring 请求 bean 时创建新的 instance，而调用已有 object 的 method 并不会触发这个行为。**

它也没有自动为每个 thread 创建一个 instance 的机制。

这就是为什么前面的配置虽然使用了 prototype，仍然可能出现 race condition。

CommentProcessor 的 scope 依然是 prototype，只是这个 singleton CommentService 长期持有并重复使用了其中一个 instance。

------

### **5.2.4 正确做法：在 method 内部获取 prototype bean**

书中的 Listing 5.9 提出的解决方式是注入 `ApplicationContext`。

```
@Service
public class CommentService {

    @Autowired
    private ApplicationContext context;

    public void sendComment(Comment c) {

        CommentProcessor p =
            context.getBean(CommentProcessor.class);

        p.setComment(c);

        p.processComment();

        p.validateComment();

        c = p.getComment();

        // Further operations
    }
}
```

注意这行代码的位置。

```
CommentProcessor p =
    context.getBean(CommentProcessor.class);
```

它位于 `sendComment()` method 内部。

这意味着每一次执行 `sendComment()`，都会重新向 Spring 请求一次 CommentProcessor。

**第一次调用**

```
service.sendComment(aliceComment);
```

Spring 创建：

```
CommentProcessor #1
```

**第二次调用**

```
service.sendComment(bobComment);
```

Spring 创建：

```
CommentProcessor #2
```

**第三次调用**

```
service.sendComment(charlieComment);
```

Spring 创建：

```
CommentProcessor #3
```

整个过程如下：

```mermaid

sequenceDiagram
    participant A as Alice
    participant B as Bob
    participant S as CommentService
    participant C as Spring Context

    A->>S: sendComment(aliceComment)
    S->>C: getBean(CommentProcessor.class)
    C-->>S: CommentProcessor #1
    S->>S: Process Alice's comment using #1

    B->>S: sendComment(bobComment)
    S->>C: getBean(CommentProcessor.class)
    C-->>S: CommentProcessor #2
    S->>S: Process Bob's comment using #2

```

即使 CommentService 本身仍然是 singleton，也没有关系。

因为：

```
CommentProcessor p
```

现在是一个 local variable。

每一次 method invocation 都拥有独立的 local variable，并且通过 `getBean()` 获得独立的 CommentProcessor instance。

这两个条件结合起来，才解决了这个例子中的共享 state 问题。

------

**两种写法的直接比较**

**❌ 无法实现每次调用获得新 instance 的写法**

```
@Service
public class CommentService {

    @Autowired
    private CommentProcessor p;

    public void sendComment(Comment c) {
        p.setComment(c);
        p.processComment();
    }
}
```

**✅ 每次调用获得新 instance 的写法**

```
@Service
public class CommentService {

    @Autowired
    private ApplicationContext context;

    public void sendComment(Comment c) {

        CommentProcessor p =
            context.getBean(CommentProcessor.class);

        p.setComment(c);
        p.processComment();
    }
}
```

|                           | 直接注入 CommentProcessor | 通过 ApplicationContext 获取 |
| ------------------------- | ------------------------- | ---------------------------- |
| CommentService scope      | singleton                 | singleton                    |
| CommentProcessor scope    | prototype                 | prototype                    |
| 获取 processor 的时间     | 创建 CommentService 时    | 每次执行 sendComment() 时    |
| 获取 processor 的次数     | 1 次                      | 每次调用 1 次                |
| 调用 100 次 sendComment() | 1 个 processor            | 100 个 processor             |
| 是否共享 processor        | 是                        | 否                           |

两段代码中 `@Scope` 的设置完全相同。

真正产生差异的是 **什么时候向 Spring 请求这个 bean**。

------

**实际开发中的另一种写法：ObjectProvider**

> 这一部分是书本之外的补充，帮助你理解实际 Spring 项目中可能遇到的写法。

书中使用 `ApplicationContext` 来获取 prototype bean，能够非常清楚地展示它的运作原理。

不过，仔细想一下 Chapter 4 学习的 loose coupling。

```
@Autowired
private ApplicationContext context;
```

CommentService 现在可以通过 ApplicationContext 获取整个 Spring context 中的各种 bean。

但实际上，它只需要 CommentProcessor。

Spring 提供了一个更专门的 interface，叫作 `ObjectProvider<T>`。

```
@Service
public class CommentService {

    private final ObjectProvider<CommentProcessor> provider;

    public CommentService(
        ObjectProvider<CommentProcessor> provider
    ) {
        this.provider = provider;
    }

    public void sendComment(Comment c) {

        CommentProcessor p = provider.getObject();

        p.setComment(c);

        p.processComment();

        p.validateComment();

        c = p.getComment();
    }
}
```

你可以把 `ObjectProvider<CommentProcessor>` 想象成一个专门负责提供 CommentProcessor 的供应商。

Spring 在创建 CommentService 时，只需要注入一次这个 provider。

之后，每当你调用：

```
provider.getObject();
```

provider 就会按照 CommentProcessor 的 scope，从 Spring 获取对应的 instance。

由于 CommentProcessor 是 prototype，因此每次都会获得新的 instance。

```mermaid

flowchart TD
    A["CommentService<br/>Singleton"]
    A -->|"Inject once"| B["ObjectProvider&lt;CommentProcessor&gt;"]

    B -->|"getObject()"| C["CommentProcessor #1"]
    B -->|"getObject()"| D["CommentProcessor #2"]
    B -->|"getObject()"| E["CommentProcessor #3"]

```

需要注意，`ObjectProvider` 本身不会强制创建新的 object。

如果 CommentProcessor 是 singleton，那么重复调用 `getObject()` 仍然会获得同一个 instance。

最终决定 instance 是否被复用的，依然是 bean scope。

------

### **5.2.5 为什么作者倾向于避免使用 prototype？**

在第 119 页，作者分享了自己的实际开发经验。

他通常会尽量避免使用 prototype bean，也倾向于减少 mutable object 的使用。

你可能会好奇，既然 prototype 能够解决前面的 concurrency 问题，为什么还要避免它？

我们重新看看问题的源头。

```
@Component
@Scope("prototype")
public class CommentProcessor {

    private Comment comment;

    public void setComment(Comment comment) {
        this.comment = comment;
    }

    public void processComment() {
        // Process this.comment
    }

    public void validateComment() {
        // Validate this.comment
    }
}
```

为什么 CommentProcessor 需要保存当前正在处理的 comment？

我们能不能直接将 comment 当成 method parameter？

当然可以。

**重新设计 CommentProcessor**

```
@Component
public class CommentProcessor {

    private final CommentRepository repository;

    public CommentProcessor(CommentRepository repository) {
        this.repository = repository;
    }

    public Comment processComment(Comment comment) {

        // Process comment

        return comment;
    }

    public void validateComment(Comment comment) {

        if (repository.exists(comment)) {
            throw new IllegalArgumentException(
                "Duplicate comment"
            );
        }
    }
}
```

**重新设计 CommentService**

```
@Service
public class CommentService {

    private final CommentProcessor processor;

    public CommentService(CommentProcessor processor) {
        this.processor = processor;
    }

    public void sendComment(Comment c) {

        c = processor.processComment(c);

        processor.validateComment(c);

        // Further operations
    }
}
```

现在 CommentProcessor 内部已经没有：

```
private Comment comment;
```

每个用户的 comment 都通过 method parameter 传入。

```mermaid

flowchart TD
    A["Alice<br/>Thread T1"] -->|"processComment(aliceComment)"| C
    B["Bob<br/>Thread T2"] -->|"processComment(bobComment)"| C

    C["CommentProcessor<br/>Stateless Singleton"]

    C --> D["CommentRepository<br/>Singleton"]

```

假设每次传入的 Comment 都相互独立，而且 repository 支持并发使用，那么多个 thread 就可以安全地共享这个 CommentProcessor。

现在我们获得了以下好处：

- 不需要 `@Scope("prototype")`。
- 不需要 `ApplicationContext`。
- 不需要 `ObjectProvider`。
- 不需要每次都创建新的 CommentProcessor。
- 更容易理解 object 之间的关系和测试代码。

这也是为什么你以后在阅读大量 Spring Boot 项目时，经常会看到 `@Service`、`@Repository`，却很少看到 `@Scope("prototype")`。

大部分业务逻辑都可以设计成 stateless。

------

**那么 prototype 还有存在的必要吗？**

有的。

作者分享了自己曾经参与过的一个项目。

当时他们需要为一个已经存在多年的 application 引入 Spring。

这个旧 application 中有大量 mutable objects，很多 class 都采用类似下面的设计。

```
processor.setData(data);

processor.process();

processor.validate();

processor.getResult();
```

如果要将这些 class 全部重新设计成 stateless，可能需要修改大量代码，而且时间和成本都不允许。

因此，他们选择先使用 prototype scope，让这些 mutable objects 可以获得 Spring 提供的能力，同时保持每次操作之间的独立性。

之后再逐步进行 refactoring。

这也是软件工程中非常现实的一件事。

有时候你知道更理想的设计是什么，但是现有的时间、预算和代码规模，并不允许你一次性完成所有改造。

Prototype 就为这种情况提供了一种可行的解决方案。

------

### **5.2.6 关于 Prototype Life Cycle 的一个重要补充**

由于这一章的标题是 **Bean scopes and life cycle**，还有一个值得提前知道的区别。

Spring 对 singleton 和 prototype 的 life cycle 管理程度有所不同。

对于 singleton，Spring 通常会负责：

```mermaid

flowchart TD
    A["Instantiation"] --> B["Dependency Injection"]
    B --> C["Initialization<br/>@PostConstruct"]
    C --> D["Bean ready for use"]
    D --> E["Spring Context closes"]
    E --> F["Destruction<br/>@PreDestroy"]

```

对于 prototype：

```mermaid

flowchart TD
    A["Bean requested"] --> B["Instantiation"]
    B --> C["Dependency Injection"]
    C --> D["Initialization<br/>@PostConstruct"]
    D --> E["Return instance to caller"]
    E --> F["Caller manages subsequent usage and cleanup"]

```

Spring 创建 prototype instance，完成 Dependency Injection 和 initialization，然后将它交给调用者。

之后，Spring 默认不会继续跟踪这个 instance，也不会自动为它执行 destruction callbacks，例如 `@PreDestroy`。

因此，如果 prototype instance 持有需要手动释放的 resource，调用者需要负责相应的 cleanup。

普通 Java object 占用的 memory 仍然由 JVM 的 Garbage Collector 在符合条件时回收。

------

### **5.2.7 Singleton vs Prototype 完整总结**

结合书中第 119 页的 Table 5.1，以及本节讨论的内容。

| 特性                               | Singleton                                    | Prototype                |
| ---------------------------------- | -------------------------------------------- | ------------------------ |
| 是否为默认 scope                   | 是                                           | 否                       |
| Annotation                         | `@Scope("singleton")`，通常省略              | `@Scope("prototype")`    |
| Instance 数量                      | 每个 context 中每个 bean definition 通常一个 | 每次请求创建一个         |
| 创建时间                           | 默认 eager，可配置 lazy                      | 每次请求时               |
| 重复调用 `getBean()`               | 相同 instance                                | 不同 instance            |
| Spring 是否缓存 instance 供复用    | 是                                           | 否                       |
| 是否支持 Dependency Injection      | 是                                           | 是                       |
| 是否执行 initialization callbacks  | 是                                           | 是                       |
| 是否自动执行 destruction callbacks | 是，正常关闭 context 时                      | 默认不会                 |
| 适合的 object                      | Stateless object                             | 需要独立 state 的 object |
| Thread-safe                        | 不自动保证                                   | 不自动保证               |
| 实际开发使用频率                   | 非常常见                                     | 相对少见                 |

------

### **5.2.8 以后开发时应该如何选择？**

当你准备创建一个 class 时，可以按照下面的思路来判断。

```mermaid

flowchart TD
    A["Design a class"] --> B{"Does it need Spring capabilities?"}

    B -->|"No"| C["Plain Java Object<br/>new"]
    B -->|"Yes"| D{"Does it store mutable state<br/>for individual operations?"}

    D -->|"No"| E["Singleton Bean"]

    D -->|"Yes"| F{"Can it be redesigned<br/>as stateless?"}

    F -->|"Yes"| G["Use method parameters<br/>and local variables"]
    G --> E

    F -->|"No"| H{"Does each operation need<br/>a fresh instance?"}

    H -->|"Yes"| I["Prototype Bean"]
    I --> J["Request inside operation<br/>getBean() or ObjectProvider"]

    H -->|"No"| K["Evaluate other scopes<br/>or synchronization"]

```

------

### **5.2.9 练习：你真的理解 prototype 了吗？**

这道题建议你先自己思考，不需要打开 IntelliJ。

```
@Component
@Scope("prototype")
public class Engine {
}
@Service
public class Car {

    @Autowired
    private Engine engine;

    public Engine getEngine() {
        return engine;
    }
}
var car1 = context.getBean(Car.class);
var car2 = context.getBean(Car.class);

var engine1 = context.getBean(Engine.class);
var engine2 = context.getBean(Engine.class);

System.out.println(car1 == car2);

System.out.println(engine1 == engine2);

System.out.println(
    car1.getEngine() == car2.getEngine()
);

System.out.println(
    car1.getEngine() == engine1
);
```

四个输出分别是什么？

思考一下再往下看。

------

**答案**

```
true
false
true
false
```

最终的 object 关系如下。

```mermaid

flowchart TD
    A["car1"] --> C["Car #1<br/>Singleton"]
    B["car2"] --> C

    C -->|"@Autowired"| D["Engine #1<br/>Prototype"]

    E["engine1"] --> F["Engine #2<br/>Prototype"]
    G["engine2"] --> H["Engine #3<br/>Prototype"]

```

| Expression                             | Result  | 原因                                                     |
| -------------------------------------- | ------- | -------------------------------------------------------- |
| `car1 == car2`                         | `true`  | Car 是 singleton                                         |
| `engine1 == engine2`                   | `false` | 两次独立请求 prototype                                   |
| `car1.getEngine() == car2.getEngine()` | `true`  | 同一个 Car 持有同一个已注入的 Engine                     |
| `car1.getEngine() == engine1`          | `false` | Dependency Injection 和手动 `getBean()` 是两次不同的请求 |

如果你能理解为什么第三个结果是 `true`，就说明你已经掌握了这一节最关键的知识点。

------

### **5.2.10 本节最值得记住的三句话**

**① Singleton**

Spring 创建一个 instance，并在之后的请求中重复使用它。

**② Prototype**

每次向 Spring 请求这个 bean，Spring 都会创建一个新的 instance。

**③ Singleton 直接注入 Prototype**

Dependency Injection 通常只在创建 singleton 时执行一次。如果每次业务操作都需要新的 prototype instance，就需要在每次操作时重新向 Spring 获取它。

而作为未来的 Java Backend Developer，我更希望你逐渐养成一个设计习惯：

**优先考虑能否将业务逻辑设计成 stateless，再决定是否真的需要 prototype scope。**
