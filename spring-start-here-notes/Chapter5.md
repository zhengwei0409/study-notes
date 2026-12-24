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
