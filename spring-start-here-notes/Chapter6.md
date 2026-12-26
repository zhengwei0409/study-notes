# Chapter 6 — Using aspects with Spring AOP

## **6.0 Introduction**

在进入 Chapter 6 之前，我们先回顾一下目前为止学过的 Spring。

从 Chapter 2 到 Chapter 5，我们一直在围绕着一个东西学习，那就是 **Spring Context**。

| Chapter   | 学习内容                                       |
| --------- | ---------------------------------------------- |
| Chapter 2 | 如何将 Object 交给 Spring 管理                 |
| Chapter 3 | 如何让 Spring 建立 Object 之间的依赖关系       |
| Chapter 4 | 如何通过 Interface 降低 Object 之间的 Coupling |
| Chapter 5 | 如何控制 Bean 的 Scope 和 Life Cycle           |
| Chapter 6 | 如何让 Spring 介入 Method 的执行过程           |

前面四个 Chapter 所使用的 Spring 核心能力，基本上都是 **Dependency Injection（DI）**。

而 Chapter 6，作者准备介绍 Spring 的另一个核心能力。

**Aspect-Oriented Programming（AOP）。**

不过，在学习 AOP 的定义和使用方式之前，我们需要先理解，它究竟是为了解决什么问题而出现的。

------

### **6.0.1 从 DI 到 AOP**

还记得我们之前学习的 IoC（Inversion of Control）吗？

假设我们有一个 `CommentService`，它需要使用 `CommentRepository`。

在没有 Spring 的情况下，我们可能会这样写。

```
public class CommentService {

    private CommentRepository repository =
            new CommentRepository();
}
```

`CommentService` 自己负责创建它所需要的 Dependency。

有了 Spring 之后：

```
@Service
public class CommentService {

    @Autowired
    private CommentRepository repository;
}
```

现在，Spring 负责创建 `CommentRepository`，并将它 Inject 到 `CommentService` 中。

原本由我们自己掌握的部分控制权，现在交给了 Spring。

这就是 IoC 的体现。

但是，你有没有想过一个问题？

既然 Spring 已经管理着这些 Object，那么当我们调用这些 Object 的 Method 时，**Spring 有没有可能也介入这些 Method 的执行过程？**

例如：

```
commentService.publishComment(comment);
```

我们希望 Spring 能够做到：

- 在 Method 执行之前，记录一条 Log。
- 在 Method 执行之后，再记录一条 Log。
- 如果 Method 执行失败，记录 Exception。

而且，我们希望不需要修改 `publishComment()` 本身的代码。

这就是 AOP 能够帮助我们实现的事情。

DI 和 AOP 都体现了 IoC 的思想。

```mermaid

flowchart TD
    A["IoC<br/>Inversion of Control"]

    A --> B["DI<br/>Dependency Injection"]
    A --> C["AOP<br/>Aspect-Oriented Programming"]

    B --> D["由 Spring 负责提供 Dependency"]
    C --> E["由 Spring 介入 Method 的执行过程"]

    D --> F["Chapter 2–5"]
    E --> G["Chapter 6"]

```

------

### **6.0.2 为什么我们需要 AOP？**

**一个很普通的需求**

假设你正在开发一个类似 Instagram 的 Application，负责实现用户发布 Comment 的功能。

你写出了以下代码。

```
@Service
public class CommentService {

    @Autowired
    private CommentRepository repository;

    @Autowired
    private CommentNotificationProxy notificationProxy;

    public void publishComment(Comment comment) {

        repository.storeComment(comment);

        notificationProxy.sendComment(comment);
    }
}
```

这个 Method 非常容易理解。

当用户发布 Comment 时：

1. 将 Comment 储存到 Database。
2. 发送 Notification。

这两件事情就是 `publishComment()` 的 **Business Logic**。

所谓 Business Logic，就是 Application 为了满足实际业务需求而需要执行的逻辑。

目前一切都很简单。

------

**直到你的 Team Leader 提出了一个新需求**

有一天，你的 Team Leader 告诉你：

> 最近有一些用户投诉，他们发布了 Comment，但是系统没有反应。我们需要加入 Logging，方便以后调查问题。

于是，你修改了代码。

```
public void publishComment(Comment comment) {

    logger.info("Starting publishComment");

    repository.storeComment(comment);

    notificationProxy.sendComment(comment);

    logger.info("Finished publishComment");
}
```

很好，现在我们能够知道这个 Method 什么时候开始执行，什么时候执行完成。

但过了几天，Team Leader 又提出了另一个需求。

> 我们也需要知道这个 Method 执行了多久，以及发生 Exception 时的详细信息。

于是，你再次修改代码。

```
public void publishComment(Comment comment) {

    logger.info("Starting publishComment");

    long start = System.nanoTime();

    try {

        repository.storeComment(comment);

        notificationProxy.sendComment(comment);

        logger.info("Comment published successfully");

    } catch (RuntimeException e) {

        logger.error("Failed to publish comment", e);

        throw e;

    } finally {

        long end = System.nanoTime();

        logger.info("Execution time: {} ns", end - start);
    }
}
```

现在，停下来观察一下这段代码。

如果你是一位刚加入公司的 Developer，想了解用户发布 Comment 时，系统究竟做了什么。

你真正关心的其实只有这两行：

```
repository.storeComment(comment);

notificationProxy.sendComment(comment);
```

但是，为了找到这两行 Business Logic，你需要阅读一大堆与 Logging、Execution Time 和 Exception 记录有关的代码。

原本只有两行的 Business Logic，现在被大量其他代码包围了。

这就是作者在 Figure 6.1 中想表达的问题。

![CleanShot 2026-12-26 at 11.47.00 AM](./assets/CleanShot%202026-12-26%20at%2011.47.00%20AM.png)

------

**当 Application 越来越大时**

如果整个 Application 只有一个 Method，那么这个问题其实还不严重。

但现实中的 Application 可能有几百甚至几千个 Method。

假设我们需要为以下所有 Method 添加相同的 Logging 功能。

```
publishComment()
deleteComment()
editComment()
publishPost()
deletePost()
registerUser()
loginUser()
createOrder()
cancelOrder()
```

你的代码可能会逐渐变成这样。

```
public void publishComment(Comment comment) {

    logger.info("Method started");

    repository.storeComment(comment);
    notificationProxy.sendComment(comment);

    logger.info("Method finished");
}
public void deleteComment(Comment comment) {

    logger.info("Method started");

    repository.deleteComment(comment);

    logger.info("Method finished");
}
public void editComment(Comment comment) {

    logger.info("Method started");

    repository.updateComment(comment);

    logger.info("Method finished");
}
```

现在出现了三个问题。

**Problem 1 — Code Duplication**

几乎每一个 Method 都需要重复相同的 Logging 代码。

**Problem 2 — Readability**

Developer 必须从大量的 Logging 代码中找出真正的 Business Logic。

**Problem 3 — Maintainability**

假设有一天，公司决定所有的 Log 都必须加入 Execution Time。

如果有 500 个 Method 使用了相同的 Logging 逻辑，你可能需要修改 500 个地方。

而且，你很难确保自己没有遗漏任何一个 Method。

于是，我们开始思考：

**有没有办法只编写一次 Logging 逻辑，然后让它自动应用到我们指定的 Method 上？**

这就是 AOP 的出发点。

------

### **6.0.3 什么是 Cross-cutting Concern？**

虽然作者在 Introduction 中还没有深入介绍这个术语，但理解它会帮助你明白为什么这项技术叫作 Aspect-Oriented Programming。

首先，我们需要理解 Concern 这个词。

在 Software Engineering 中，Concern 可以理解为一个 Application 需要处理的某一方面的职责。

例如：

| Concern                | 职责                           |
| ---------------------- | ------------------------------ |
| Comment Management     | 管理 Comment                   |
| User Management        | 管理 User                      |
| Order Management       | 管理 Order                     |
| Logging                | 记录系统运行情况               |
| Security               | 检查用户是否有权限             |
| Transaction Management | 维护相关 Database 操作的一致性 |

观察一下这些 Concern。

Comment Management 可以集中在 `CommentService`。

User Management 可以集中在 `UserService`。

Order Management 可以集中在 `OrderService`。

但是 Logging 呢？

它可能同时出现在这三个 Service 中。

Security 和 Transaction Management 也有类似的情况。

| Concern                | CommentService | UserService | OrderService |
| ---------------------- | -------------- | ----------- | ------------ |
| Comment Management     | ✅              |             |              |
| User Management        |                | ✅           |              |
| Order Management       |                |             | ✅            |
| Logging                | ✅              | ✅           | ✅            |
| Security               | ✅              | ✅           | ✅            |
| Transaction Management | ✅              | ✅           | ✅            |

你可以看到，Logging、Security 和 Transaction Management 横跨了多个不同的 Module。

这种职责就称为 **Cross-cutting Concern**。

之所以叫 Cross-cutting，是因为它横跨了原本按照业务划分出来的多个 Module。

而 AOP 提供了一种方式，让我们能够将这些分散在不同地方的职责集中起来管理。

------

### **6.0.4 什么是 Aspect？**

现在我们终于可以理解作者对 Aspect 的介绍了。

> Aspects are a way the framework intercepts method calls and possibly alters the execution of methods.

我们将这句话拆开来看。

**Intercept Method Calls**

Intercept 的意思是拦截。

假设原本你调用一个 Method。

```
commentService.publishComment(comment);
```

正常情况下，我们可以将执行过程理解为：

```mermaid

flowchart TD
    A["Caller"] --> B["publishComment()"]
    B --> C["Store Comment"]
    C --> D["Send Notification"]
    D --> E["Return to Caller"]

```

但是，使用 Spring AOP 之后，Spring 可以在 Method Call 的过程中介入。

```mermaid

flowchart TD
    A["Caller"] --> B["Spring AOP"]
    B --> C["Log: Method started"]

    C --> D["publishComment()"]

    subgraph Business["Business Logic"]
        D --> E["Store Comment"]
        E --> F["Send Notification"]
    end

    F --> G["Log: Method finished"]
    G --> H["Return to Caller"]

    style C fill:#fff2cc,stroke:#d6b656
    style G fill:#fff2cc,stroke:#d6b656

```

从 Caller 的角度来看，它依然只是调用了：

```
commentService.publishComment(comment);
```

但是，实际执行的逻辑已经增加了。

这里我们先理解执行效果。至于 Spring 究竟是如何拦截 Method Call 的，就是接下来 Section 6.1 要讨论的内容。

------

**Possibly Alters the Execution of Methods**

作者特地使用了 **possibly** 这个词。

因为 Aspect 可以单纯观察一个 Method 的执行过程，也可以真正改变它的执行行为。

例如，一个 Aspect 可以：

| 执行时机                 | 可以做的事情             |
| ------------------------ | ------------------------ |
| Method 执行之前          | 检查用户权限             |
| Method 正常完成之后      | 记录执行结果             |
| Method 抛出 Exception 时 | 记录错误信息             |
| Method 执行前后          | 计算 Execution Time      |
| Method 执行之前          | 修改传入的 Argument      |
| Method 执行之后          | 修改 Return Value        |
| 拦截 Method Call 时      | 决定是否允许 Method 执行 |

最后一个尤其重要。

假设用户想删除一个 Comment。

```
commentService.deleteComment(comment);
```

Spring 可以在 `deleteComment()` 真正执行之前，先检查用户是否有权限。

```mermaid

flowchart TD
    A["调用 deleteComment()"] --> B["Security Aspect"]
    B --> C{"用户是否有权限？"}

    C -->|Yes| D["执行 deleteComment()"]
    C -->|No| E["Throw Exception"]

    D --> F["删除 Comment"]

    style B fill:#fff2cc,stroke:#d6b656
    style E fill:#f8cecc,stroke:#b85450
    style F fill:#d5e8d4,stroke:#82b366

```

如果用户没有权限，`deleteComment()` 里面的代码甚至不会执行。

因此，Aspect 的能力远远超过了简单的 Logging。

------

### **6.0.5 Figure 6.1 到底想表达什么？**

书中的 Figure 6.1 描绘了 Jane 和 Count Dracula 之间的故事。

Jane 是一位 Programmer，她发现大量的 Logging 代码与 Business Logic 混在了一起，使得代码越来越难以理解。

Count Dracula 则向她展示了如何利用 Aspect，将 Logging 逻辑独立出来。

我们可以通过代码来理解这幅图。

**Before using AOP**

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {

        logger.info("Starting publishComment");

        repository.storeComment(comment);

        notificationProxy.sendComment(comment);

        logger.info("Finished publishComment");
    }
}
```

`CommentService` 同时处理着两个职责。

- 发布 Comment。
- 记录 Method 的执行情况。

**After using AOP**

我们将 Logging 逻辑抽取出来，放入一个独立的 `LoggingAspect`。

**CommentService**

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {

        repository.storeComment(comment);

        notificationProxy.sendComment(comment);
    }
}
```

**LoggingAspect**

```
@Aspect
@Component
public class LoggingAspect {

    @Before("execution(* services.CommentService.publishComment(..))")
    public void logBefore() {

        logger.info("Starting publishComment");
    }

    @AfterReturning("execution(* services.CommentService.publishComment(..))")
    public void logAfter() {

        logger.info("Finished publishComment");
    }
}
```

这里省略了相关的 Dependency、Logger 和 Spring AOP Configuration，假设 `CommentService` 位于 `services` package。

目前你不需要记住 `@Aspect`、`@Before`、`@AfterReturning` 或者 `execution(...)` 的语法。作者会在后续章节详细介绍。

现在只需要观察代码结构的变化。

```mermaid

flowchart TD
    subgraph Before["Before AOP"]
        A["CommentService"]
        A --> B["Logging"]
        A --> C["Business Logic"]
        A --> D["Logging"]
    end

    subgraph After["After AOP"]
        E["CommentService"]
        F["LoggingAspect"]

        E --> G["Business Logic"]
        F --> H["Logging"]

        F -.->|Intercept Method Calls| E
    end

    Before --> After

    style B fill:#fff2cc,stroke:#d6b656
    style D fill:#fff2cc,stroke:#d6b656
    style H fill:#fff2cc,stroke:#d6b656
    style C fill:#d5e8d4,stroke:#82b366
    style G fill:#d5e8d4,stroke:#82b366

```

现在：

- `CommentService` 专注于 Business Logic。
- `LoggingAspect` 专注于 Logging。
- Spring 负责在适当的时机将两者结合起来执行。

这体现了 Software Engineering 中一个非常重要的设计原则。

**Separation of Concerns（SoC）。**

------

### **6.0.6 为什么不能直接创建一个 LoggingService？**

学习到这里，你可能会产生一个非常合理的问题。

我们在 Chapter 4 已经学过如何分离 Object 的职责了。

既然如此，为什么不直接创建一个 `LoggingService`，然后通过 DI 使用它？

```
@Service
public class LoggingService {

    public void logStart() {
        logger.info("Method started");
    }

    public void logEnd() {
        logger.info("Method finished");
    }
}
```

然后：

```
@Service
public class CommentService {

    @Autowired
    private LoggingService loggingService;

    public void publishComment(Comment comment) {

        loggingService.logStart();

        repository.storeComment(comment);

        notificationProxy.sendComment(comment);

        loggingService.logEnd();
    }
}
```

这样不也成功将 Logging 逻辑抽取出来了吗？

确实如此。

但是，还有一个问题没有解决。

**谁负责调用 LoggingService？**

依然是 `CommentService` 自己。

每一个需要 Logging 的 Method，都必须知道什么时候调用 `logStart()` 和 `logEnd()`。

如果有 500 个 Method，你仍然需要在这些 Method 中加入相应的调用。

而使用 AOP 后：

```
public void publishComment(Comment comment) {

    repository.storeComment(comment);

    notificationProxy.sendComment(comment);
}
```

`CommentService` 甚至不需要知道 `LoggingAspect` 的存在。

Spring 会根据我们定义的规则，决定在哪些 Method Call 上执行 Logging。

| 比较                                   | 普通 DI + LoggingService | Spring AOP |
| -------------------------------------- | ------------------------ | ---------- |
| Logging 逻辑能否集中管理               | ✅                        | ✅          |
| 需要手动调用 Logging Method            | 需要                     | 不需要     |
| Business Class 需要依赖 LoggingService | 需要                     | 不需要     |
| 可以集中指定哪些 Method 需要 Logging   | 需要另外设计             | 可以       |
| 谁负责触发 Logging                     | Business Class           | Spring AOP |

这也是为什么已经拥有 OOP 和 DI 的我们，仍然需要学习 AOP。

它进一步解决了 Cross-cutting Concern 的调用逻辑分散在不同 Method 中的问题。

------

### **6.0.7 为什么叫 Aspect-Oriented Programming？**

你之前已经学习过 OOP。

**Object-Oriented Programming。**

OOP 让我们围绕 Object 来组织代码。

例如：

```
UserService
CommentService
OrderService
PaymentService
```

每一个 Object 都拥有自己的职责。

但是，有一些职责天然就会横跨多个 Object。

例如 Logging。

AOP 允许我们从另一个角度组织这些代码，将某个横跨多个 Object 的关注点封装成一个独立的 Module，也就是 **Aspect**。

例如：

```
LoggingAspect
SecurityAspect
PerformanceAspect
```

|                    | OOP                         | AOP                                |
| ------------------ | --------------------------- | ---------------------------------- |
| Full Name          | Object-Oriented Programming | Aspect-Oriented Programming        |
| 组织代码的核心单位 | Object / Class              | Aspect                             |
| 关注的问题         | 如何划分 Object 的职责      | 如何集中管理 Cross-cutting Concern |
| Example            | CommentService              | LoggingAspect                      |

两者可以同时存在。

你依然使用 OOP 来设计 Application 的主要业务结构，再使用 AOP 处理适合独立管理的 Cross-cutting Concern。

------

### **6.0.8 With great power comes great responsibility!**

作者在 Introduction 中特地引用了 Spider-Man 里 Uncle Ben 的一句话。

> With great power comes great responsibility!

为什么作者突然提到 Spider-Man？

因为 AOP 虽然能够帮助我们提高代码的 Maintainability，但是如果使用不当，也可能让 Application 变得更加难以维护。

想象一下，你刚加入一家公司，接手了一个项目。

你看到以下代码：

```
public void createOrder(Order order) {

    orderRepository.save(order);
}
```

你认为这个 Method 只是将 Order 储存到 Database。

但是，当你实际运行时，你发现系统还会：

1. 扣除 Inventory。
2. 扣除用户余额。
3. 发送 Email。
4. 更新用户积分。

你重新阅读了 `createOrder()` 好几遍，完全找不到这些代码。

最后，你才发现之前的 Developer 将这些业务操作全部放进了不同的 Aspect。

```
InventoryAspect
PaymentAspect
EmailAspect
RewardPointAspect
```

这时候，虽然 `createOrder()` 看起来非常简洁，但是你已经无法通过阅读这个 Method 来理解整个下单过程。

原本应该清晰可见的 Business Logic 被隐藏起来了。

甚至当你修改一个 Method 的名称时，也可能意外影响某个 Aspect 的匹配规则。

这就是 AOP 的代价。

**代码变短，并不一定意味着代码变得更容易理解。**

一个实用的判断方法是问自己：

> 如果我想了解这个业务是如何运作的，这段逻辑是否应该直接出现在业务流程中？

例如下单功能：

| Logic                      | 建议放置的位置                      |
| -------------------------- | ----------------------------------- |
| 验证订单内容               | Business Logic                      |
| 计算订单价格               | Business Logic                      |
| 扣除 Inventory             | Business Logic 或明确调用的 Service |
| 储存订单                   | Business Logic                      |
| 记录 Method Execution Time | Aspect                              |
| 记录统一格式的 Log         | Aspect                              |
| 统一的 Method 权限检查     | 可以使用 Aspect                     |
| Transaction Management     | 可以使用 Aspect                     |

这并非绝对规则，但能够帮助你判断什么时候适合使用 AOP。

------

### **6.0.9 为什么 Spring Developer 必须理解 AOP？**

作者接着提到了另一个非常重要的原因。

即使你未来没有亲自编写过任何一个 Aspect，你也很可能已经在使用 AOP 所提供的能力。

因为 Spring 本身的很多重要功能都建立在 AOP 机制之上。

作者特别提到了两个例子。

**Transaction Management**

假设你正在开发一个银行转账系统。

Alice 要转 RM100 给 Bob。

```
public void transferMoney() {

    accountRepository.withdraw("Alice", 100);

    accountRepository.deposit("Bob", 100);
}
```

正常情况下：

| Account | Before | After |
| ------- | ------ | ----- |
| Alice   | RM500  | RM400 |
| Bob     | RM200  | RM300 |

但是，假设 Alice 成功扣款之后，第二个 Database 操作发生了 Exception。

| Account | Before | After |
| ------- | ------ | ----- |
| Alice   | RM500  | RM400 |
| Bob     | RM200  | RM200 |

RM100 消失了。

因此，我们需要使用 Database Transaction，让这两个操作作为一个整体执行。

在 Spring 中，我们通常可以这样写：

```
@Transactional
public void transferMoney() {

    accountRepository.withdraw("Alice", 100);

    accountRepository.deposit("Bob", 100);
}
```

在正确配置 Spring Transaction Management，并通过 Spring Proxy 调用这个 Method 的情况下，Spring 可以自动管理 Transaction。

简化后的执行过程如下。

```mermaid

flowchart TD
    A["调用 transferMoney()"]
    B["Spring 开启 Transaction"]
    C["Alice 扣除 RM100"]
    D["Bob 增加 RM100"]
    E{"执行结果"}
    F["Commit"]
    G["Rollback"]

    A --> B
    B --> C
    C --> D
    D --> E

    E -->|Success| F
    E -->|RuntimeException| G

    style B fill:#fff2cc,stroke:#d6b656
    style F fill:#d5e8d4,stroke:#82b366
    style G fill:#f8cecc,stroke:#b85450

```

你有没有发现？

这个执行过程和我们刚才介绍的 Logging 非常相似。

- Method 之前，开启 Transaction。
- Method 正常完成之后，Commit。
- Method 抛出符合 Rollback 条件的 Exception 时，Rollback。

这些额外的逻辑都可以通过 AOP 机制实现。

Spring 默认通常会对 `RuntimeException` 和 `Error` 执行 Rollback，Checked Exception 则需要根据配置判断。

作者会在 Chapter 13 详细讲解这个部分。

------

**Security**

假设你正在开发一个 Admin Panel，只有 Admin 可以删除 User。

未来学习 Spring Security 时，你可能会遇到这样的代码。

```
@PreAuthorize("hasRole('ADMIN')")
public void deleteUser(Long id) {

    userRepository.deleteById(id);
}
```

当有人调用 `deleteUser()` 时，Spring Security 的 Method Security 可以通过 AOP 机制，在 Method 真正执行之前检查用户权限。

如果用户拥有 Admin 权限，就继续执行。

如果没有，就拒绝这次 Method Call。

你不需要在每一个 Method 中重复编写相同的权限检查代码。

这也是作者为什么希望你现在就学习 AOP。

因为未来当你遇到 `@Transactional` 没有生效，或者 Method Security 没有执行的情况时，如果你理解 AOP 的运作机制，就更容易找到问题的原因。

------

### **6.0.10 Chapter 6 接下来会学习什么？**

作者将这一章分成了三个主要部分。

| Section | 内容                       | 要解决的问题                                      |
| ------- | -------------------------- | ------------------------------------------------- |
| 6.1     | How aspects work in Spring | Spring 究竟如何拦截 Method Call？                 |
| 6.2     | Implementing aspects       | 如何自己编写一个 Aspect？                         |
| 6.3     | The aspect execution chain | 如果多个 Aspect 同时拦截同一个 Method，谁先执行？ |

目前我们理解了为什么需要 AOP。

但是，还有一个非常关键的问题没有回答。

假设我们写了：

```
@Autowired
private CommentService commentService;
```

然后调用：

```
commentService.publishComment(comment);
```

根据我们之前学习的 Java SE 知识，这应该只是一个非常普通的 Method Call。

Java 会根据 Object Reference 找到对应的 Object，然后执行它的 Method。

那么，Spring 究竟是如何介入这个过程的？

难道 Spring 修改了我们编写的 Java Class？

还是说，Spring Inject 给我们的 Object，其实和我们想象中的 Object 有所不同？

这就是下一节 **6.1 How aspects work in Spring** 要揭晓的核心机制 —— **Proxy**。