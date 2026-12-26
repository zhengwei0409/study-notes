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

## **6.1 How aspects work in Spring**

在 Chapter 2 到 Chapter 5，我们一直在学习 Spring 如何管理 Object。

- Chapter 2 — Spring 如何创建和管理 Bean。
- Chapter 3 — Spring 如何建立 Bean 之间的依赖关系。
- Chapter 4 — 如何通过 Abstraction 降低 Coupling。
- Chapter 5 — Spring 如何管理 Bean 的数量和 Life Cycle。

到了 Chapter 6，我们要进一步学习 Spring 的另一种能力。

**除了管理 Object，Spring 还可以介入 Object 的 Method Execution。**

甚至可以在你完全没有修改原本 Method 的情况下，改变它执行时的行为。

Spring 是怎么做到的？

这就是本节要解决的问题。

------

### **6.1.1 为什么需要 Aspect？**

让我们继续使用 Chapter 4 的 Comment Application。

假设你正在开发一个类似 Facebook 的 Application，用户可以发布、编辑和删除 Comment。

你写了以下的 Service。

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        // Publish the comment
    }

    public void editComment(Comment comment) {
        // Edit the comment
    }

    public void deleteComment(Comment comment) {
        // Delete the comment
    }
}
```

目前一切正常。

某一天，你的 Manager 告诉你：

> 最近有一些用户投诉他们的 Comment 莫名其妙被删除了。为了方便以后调查，我希望系统能够记录每一次 Comment 操作。

于是，你需要加入 Logging。

最直接的做法是什么？

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        System.out.println("Publishing comment");

        // Publish the comment

        System.out.println("Comment published");
    }

    public void editComment(Comment comment) {
        System.out.println("Editing comment");

        // Edit the comment

        System.out.println("Comment edited");
    }

    public void deleteComment(Comment comment) {
        System.out.println("Deleting comment");

        // Delete the comment

        System.out.println("Comment deleted");
    }
}
```

这样写有没有问题？

功能上没有问题，但是从 Software Design 的角度来看，开始出现一些问题了。

**Code Duplication**

假设你的 Application 以后越来越大。

```mermaid

flowchart TD
    A[Application] --> B[CommentService]
    A --> C[UserService]
    A --> D[PostService]
    A --> E[OrderService]

    B --> F[Logging]
    C --> G[Logging]
    D --> H[Logging]
    E --> I[Logging]

```

假设整个 Application 有 100 个 Service Method。

那么你可能需要在 100 个 Method 里面重复加入 Logging Logic。

如果有一天，公司决定改变 Logging 的格式，你又需要检查大量的 Method。

**Object Responsibility**

还记得 Chapter 4.3 学习的 Object Responsibilities 吗？

`CommentService` 原本的 Responsibility 是处理 Comment 相关的 Business Logic。

但是现在它还需要负责 Logging。

以后如果需求继续增加呢？

```
public void publishComment(Comment comment) {

    // Check user permission

    // Record execution start time

    // Write log

    // Begin transaction

    // Publish the comment

    // Commit transaction

    // Write log

    // Calculate execution time
}
```

你会发现，真正负责 Publish Comment 的代码可能只有几行。

其他代码都是为了支持这个 Business Logic 而存在的。

而且其他 Service 也可能需要这些功能。

这种横跨多个 Class、多个 Method 的共同需求，在 Software Engineering 中有一个专门的名称。

**Cross-cutting Concerns**

例如：

| Cross-cutting Concern  | 用途                      |
| ---------------------- | ------------------------- |
| Logging                | 记录系统执行情况          |
| Security               | 检查用户是否拥有权限      |
| Transaction Management | 管理 Database Transaction |
| Performance Monitoring | 测量 Method 的执行时间    |
| Caching                | 缓存执行结果              |

它们通常不会只属于某一个特定的 Business Service。

```mermaid

flowchart TD
    A[Logging] --> D[CommentService]
    A --> E[UserService]
    A --> F[OrderService]

    B[Security] --> D
    B --> E
    B --> F

    C[Transaction Management] --> D
    C --> E
    C --> F

```

于是，人们开始思考：

> 有没有一种方法，可以将这些共同的 Logic 独立出来，只需要编写一次，然后让 Framework 在适当的时候自动执行？

这就是 AOP 想要解决的核心问题。

------

### **6.1.2 什么是 AOP？**

AOP 的全名是 **Aspect-Oriented Programming**。

你之前学习 Java SE 的时候，已经接触过 OOP。

| Programming Paradigm              | 关注点                                          |
| --------------------------------- | ----------------------------------------------- |
| OOP — Object-Oriented Programming | 如何将系统的 Responsibility 分配给不同的 Object |
| AOP — Aspect-Oriented Programming | 如何将横跨多个 Object 的共同 Logic 独立管理     |

AOP 可以和 OOP 一起使用。

在我们的例子中，我们可以让 `CommentService` 继续专注于自己的 Business Logic。

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        // Publish the comment
    }

    public void editComment(Comment comment) {
        // Edit the comment
    }

    public void deleteComment(Comment comment) {
        // Delete the comment
    }
}
```

然后将 Logging Logic 单独放在一个 `LoggingAspect` 里面。

```
public class LoggingAspect {

    public void log() {
        System.out.println("A method is being called");
    }
}
```

这里暂时省略 Spring AOP 的配置和 Annotation，我们会在 Section 6.2 学习。

接下来，我们告诉 Spring：

> 每当有人调用 CommentService 的任何 Method 时，请先帮我执行 Logging Logic。

那么即使我们只是写：

```
commentService.publishComment(comment);
```

实际执行的过程也可以变成：

```mermaid

flowchart TD
    A["Call publishComment()"]
    B[Execute Logging Logic]
    C[Execute Business Logic]
    D[Return]

    A --> B
    B --> C
    C --> D

```

你不需要在 `publishComment()` 里面手动调用 Logging Method。

Spring 会负责将它们连接起来。

而这里独立管理 Logging 的部分，就是一个 **Aspect**。

------

### **6.1.3 Understanding Aspect Terminology**

这是书本 Figure 6.2 想要解释的内容。

![CleanShot 2026-12-26 at 2.29.17 PM](./assets/CleanShot%202026-12-26%20at%202.29.17%20PM.png)

学习 Spring AOP 时，你会经常看到以下几个 Technical Terms：

- Aspect
- Advice
- Pointcut
- Join Point
- Target Object

这些名称刚开始看起来可能比较抽象。

让我们使用同一个需求来理解它们。

> 每当有人调用 CommentService 的 publishComment() 时，在 Method 执行之前，记录一条 Log。

我们慢慢拆解这个需求。

------

**Aspect — What？**

首先，我们想要额外执行什么 Logic？

记录 Log。

```
System.out.println("Publishing a comment");
```

我们可以将这些与 Logging 有关的 Logic 集中管理在一个 Class 里面。

```
public class LoggingAspect {

    public void log() {
        System.out.println("Publishing a comment");
    }
}
```

这个负责 Logging Concern 的模块就是 Aspect。

一个 Aspect 可以包含多个 Advice 和相关的 Pointcut。

例如，未来你可能会有：

```
LoggingAspect
SecurityAspect
PerformanceAspect
```

每一个 Aspect 负责一个特定的 Concern。

按照本书现阶段的理解方式，可以先记住：

**Aspect 代表我们想要额外加入的功能。**

------

**Advice — When？**

现在我们已经知道要执行 Logging Logic。

但是还有一个问题。

我们应该在什么时候执行？

是在 `publishComment()` 执行之前？

还是执行之后？

又或者我们希望控制整个 Method 的执行过程？

例如：

```mermaid

flowchart TD
    A[Method Call]
    B[Before]
    C["publishComment()"]
    D[After]
    E[Return]

    A --> B
    B --> C
    C --> D
    D --> E

    style B fill:#dbeafe,stroke:#2563eb
    style D fill:#dbeafe,stroke:#2563eb

```

如果你想记录用户准备发布 Comment 的行为，可以在 Method 执行之前记录。

如果你想记录 Comment 是否成功发布，就需要知道 Method 的执行结果。

Spring AOP 提供了几种不同的 Advice。

| Advice            | 执行时机                                                |
| ----------------- | ------------------------------------------------------- |
| `@Before`         | Method 执行之前                                         |
| `@After`          | Method 执行结束后，无论正常完成还是抛出 Exception       |
| `@AfterReturning` | Method 正常完成之后                                     |
| `@AfterThrowing`  | Method 抛出匹配的 Exception 之后                        |
| `@Around`         | 包围整个 Method Execution，可以控制是否以及何时继续执行 |

其中，`@Around` 的控制能力最强。

例如，你甚至可以在检查用户权限之后，决定是否允许原本的 Method 执行。

本书使用 **When** 来帮助你理解 Advice。严格来说，Advice 包含实际执行的 Logic，而 Advice Type 决定它在什么时候执行。

目前不需要记住所有 Annotation 的用法，先理解它们存在的原因。

------

**Pointcut — Which？**

现在我们已经知道：

- 我们想执行 Logging。
- 我们想在 Method 执行之前执行 Logging。

但是 Spring Application 里面可能有几千个 Method。

Spring 怎么知道哪些 Method 需要 Logging？

例如：

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        // ...
    }

    public void editComment(Comment comment) {
        // ...
    }

    public void deleteComment(Comment comment) {
        // ...
    }
}
```

假设目前我们只想针对 `publishComment()` 执行 Logging。

```mermaid

flowchart TD
    A[LoggingAspect] --> B{Pointcut}

    B -->|Match| C["publishComment()"]
    B -->|No Match| D["editComment()"]
    B -->|No Match| E["deleteComment()"]

    style C fill:#dcfce7,stroke:#16a34a

```

我们就需要提供一个条件，让 Spring 知道哪些 Method Execution 符合要求。

这个条件就叫做 **Pointcut**。

Pointcut 可以用来选择：

- 某一个特定的 Method。
- 某一个 Class 里面的所有 Method。
- 某一个 Package 里面符合条件的 Method。
- 拥有某个特定 Annotation 的 Method。

例如，未来你会看到这样的写法：

```
execution(* services.CommentService.publishComment(..))
```

这里表达的意思是匹配 `CommentService` 的 `publishComment()` Method Execution。

暂时不需要理解这个 Expression 的每一个 Symbol。

你只需要知道：

Pointcut 是 Spring 用来判断哪些 Method Execution 应该应用 Advice 的匹配规则。

------

**Join Point — 在哪里发生？**

Join Point 是初学 AOP 时比较容易混淆的概念，尤其容易和 Pointcut 混在一起。

我们先看一段代码。

```
commentService.publishComment(comment1);

commentService.publishComment(comment2);

commentService.deleteComment(comment3);
```

这里发生了三次 Method Execution。

假设这些调用都经过 Spring Proxy，那么每一次 Method Execution 都可以对应一个 Join Point。

```mermaid

flowchart TD
    A["publishComment(comment1)"]
    B["publishComment(comment2)"]
    C["deleteComment(comment3)"]

    A --> D[Join Point 1]
    B --> E[Join Point 2]
    C --> F[Join Point 3]

```

从广义的 AOP 来说，Join Point 代表程序执行过程中可以实施额外行为的位置。

某些 AOP 技术还支持 Constructor Execution、Field Access 等位置。

但是本书学习的 **Spring AOP 只支持 Method Execution Join Point**。

**Pointcut 和 Join Point 有什么区别？**

假设我们的 Pointcut 是：

> 匹配所有 publishComment() 的执行。

那么结果就是：

| Method Execution           | Join Point | Pointcut Match |
| -------------------------- | ---------- | -------------- |
| `publishComment(comment1)` | 是         | ✅              |
| `publishComment(comment2)` | 是         | ✅              |
| `deleteComment(comment3)`  | 是         | ❌              |

可以把它想象成你之前学习的 SQL。

```
SELECT *
FROM methods
WHERE method_name = 'publishComment';
```

为了帮助理解，我们可以这样类比：

- Join Point 就像可以被筛选的记录。
- Pointcut 就像 `WHERE` 条件。
- Advice 就是针对符合条件的位置所执行的动作。

所以即使某个 Join Point 没有匹配 Pointcut，它依然是 Join Point。

------

**Target Object — 对谁应用？**

回到原本的代码。

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        // Publish comment
    }
}
```

现在我们希望 Spring 在这个 Object 的 `publishComment()` 执行之前加入 Logging。

那么这个 `CommentService` 的实际 Instance 就是 **Target Object**。

因为它是我们希望应用 Aspect 的目标。

这里有一个非常重要的前提。

**使用 Spring AOP 时，Target Object 通常必须由 Spring Container 管理。**

也就是它需要成为一个 Spring Bean。

这也是为什么作者在这里重新提到 Chapter 2。

如果你直接这样写：

```
CommentService service = new CommentService();

service.publishComment(comment);
```

Spring 并没有参与这个 Object 的创建和管理，也没有机会为这次调用应用 Spring AOP。

即使 Class 上面有 `@Service`，你自己 `new` 出来的这个 Instance 也不会因此自动获得 Spring AOP 的行为。

------

### **6.1.4 总结五个 Technical Terms**

现在重新阅读刚才的需求。

> 每当有人调用 CommentService 的 publishComment() 时，在 Method 执行之前，记录一条 Log。

你应该已经能够将它拆解成五个部分了。

| Terminology   | 要回答的问题               | Example                          |
| ------------- | -------------------------- | -------------------------------- |
| Aspect        | What concern?              | Logging                          |
| Advice        | What action and when?      | 在 Method 执行之前记录 Log       |
| Pointcut      | Which methods?             | 匹配 `publishComment()`          |
| Join Point    | Where can the logic apply? | 某一次具体的 Method Execution    |
| Target Object | Which object?              | 实际的 `CommentService` Instance |

```mermaid

flowchart TD
    A[LoggingAspect] --> B[Advice]
    A --> C[Pointcut]

    B --> D[Log before execution]
    C --> E["Match publishComment()"]

    D --> F["Execution of publishComment()"]
    E --> F

    F --> G[CommentService Instance]

    H[Join Point] -.-> F
    I[Target Object] -.-> G

```

不过，到目前为止，我们只是理解了应该告诉 Spring 什么。

我们还没有解决最重要的一个问题。

**Spring 究竟是如何介入一个普通 Java Method 的执行过程的？**

------

### **6.1.5 How does Spring intercept a Method Call?**

这是整个 Section 6.1 最重要的部分。

让我们先回到 Java SE。

假设你有以下代码：

```
public class CommentService {

    public void publishComment(Comment comment) {
        System.out.println("Publishing comment");
    }
}
```

然后在 Main Method 里面执行：

```
CommentService service = new CommentService();

service.publishComment(comment);
```

正常情况下，执行过程非常直接。

```mermaid

flowchart LR
    A[Main] -->|"publishComment()"| B[CommentService]
    B --> C[Business Logic]

```

`service` 这个 Reference 指向一个真正的 `CommentService` Object。

当你调用 `publishComment()` 时，Java 就会直接执行对应的 Method。

那么问题来了。

假设我们完全没有修改 `CommentService` 的 Source Code。

```
public void publishComment(Comment comment) {
    System.out.println("Publishing comment");
}
```

里面根本没有 LoggingAspect 的调用。

Spring 到底如何在它执行之前，偷偷加入其他 Logic？

答案就是：

**Proxy**

------

### **6.1.6 Understanding Proxy Object**

**什么是 Proxy？**

Proxy 可以理解成一个代表其他 Object 接收调用的 Object。

想象一下，你想直接联系一家公司的 CEO。

以前，你可以直接打电话给 CEO。

```mermaid

flowchart LR
    A[You] -->|Phone Call| B[CEO]

```

后来，CEO 聘请了一位 Secretary。

从此，你拨打同一个电话号码，却会先联系到 Secretary。

Secretary 可能会：

1. 记录你的名字。
2. 检查你是否有 Appointment。
3. 决定是否将电话转给 CEO。

```mermaid

flowchart TD
    A[You] --> B[Secretary]
    B --> C[Record caller information]
    C --> D{Has appointment?}

    D -->|Yes| E[CEO]
    D -->|No| F[Reject call]

```

CEO 依然负责原本的工作。

但是现在，所有经过 Secretary 的电话，都可以在到达 CEO 之前被额外处理。

这里的 Secretary 就扮演了 Proxy 的角色。

| 现实例子         | Spring AOP           |
| ---------------- | -------------------- |
| You              | Caller               |
| Secretary        | Proxy Object         |
| CEO              | Target Object        |
| 记录来电信息     | Logging Advice       |
| 检查 Appointment | Security Advice      |
| 将电话转给 CEO   | Delegate Method Call |

Spring AOP 使用了类似的设计。

这种设计也称为 **Proxy Design Pattern**。

------

**如果我们自己用 Java 实现 Proxy**

在学习 Spring 如何自动创建 Proxy 之前，我们先尝试使用纯 Java 模拟一次。

假设这是原本的 Class。

**Target Object**

```
public class CommentService {

    public void publishComment(Comment comment) {
        System.out.println("Publishing comment");
    }
}
```

现在我们额外创建一个 Class。

**Proxy Object**

```
public class CommentServiceProxy extends CommentService {

    private final CommentService target;

    public CommentServiceProxy(CommentService target) {
        this.target = target;
    }

    @Override
    public void publishComment(Comment comment) {

        System.out.println("Before publishing");

        target.publishComment(comment);

        System.out.println("After publishing");
    }
}
```

注意这一行：

```
target.publishComment(comment);
```

Proxy 持有真正的 `CommentService` Object 的 Reference。

它可以先执行一些额外的 Logic，然后才将调用交给真正的 Object。

现在我们来使用它。

```
public static void main(String[] args) {

    CommentService target = new CommentService();

    CommentService service =
        new CommentServiceProxy(target);

    service.publishComment(new Comment());
}
```

Output：

```
Before publishing
Publishing comment
After publishing
```

有没有发现一些很有趣的事情？

我们明明只调用了：

```
service.publishComment(new Comment());
```

但是却执行了三行输出。

而且我们从头到尾都没有修改原本 `CommentService` 的代码。

**为什么可以做到？**

因为 Java 的 **Polymorphism**。

```
CommentService service =
    new CommentServiceProxy(target);
```

| 项目               | Type                  |
| ------------------ | --------------------- |
| Reference Type     | `CommentService`      |
| Actual Object Type | `CommentServiceProxy` |

由于 `CommentServiceProxy` Override 了 `publishComment()`，Java 在 Runtime 会执行 Proxy 对应的 Method Implementation。

完整过程如下：

```mermaid

sequenceDiagram
    participant M as Main
    participant P as CommentServiceProxy
    participant T as CommentService

    M->>P: publishComment(comment)

    P->>P: Before Logging

    P->>T: publishComment(comment)

    T->>T: Business Logic

    T-->>P: Return

    P->>P: After Logging

    P-->>M: Return

```

这就是理解 Spring AOP 的关键。

上面的代码是为了展示原理而编写的简化版本。Spring 实际上会自动生成 Proxy，并通过内部的 Interceptor Chain 来执行相关 Advice。

你不需要手动为每一个 Service 编写 Proxy Class。

------

### **6.1.7 How Spring creates a Proxy**

现在我们回到 Spring。

假设我们使用书本 Figure 6.3 中的方式创建 Bean。

```
@Configuration
public class ProjectConfig {

    @Bean
    public CommentService commentService() {
        return new CommentService();
    }
}
```

然后：

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        var service =
            context.getBean(CommentService.class);

        System.out.println(service.getClass());
    }
}
```

**没有应用 Aspect 的情况**

按照之前 Chapter 2 学习的知识，Spring 会创建一个 `CommentService` Instance。

当你调用：

```
context.getBean(CommentService.class);
```

Spring 会返回这个 Object 的 Reference。

```mermaid

flowchart TD
    A[Main]

    subgraph C[Spring Context]
        B[CommentService Object]
    end

    A -->|"getBean()"| C
    C -->|Return reference| D[service]
    D -->|Points to| B

```

如果没有其他 Proxy 机制介入，输出通常是：

```
class services.CommentService
```

这完全符合我们之前学习的知识。

------

**应用 Aspect 的情况**

现在假设我们已经启用了 Spring AOP，并且定义了一个匹配 `CommentService` 的 Aspect。

Spring 在创建这个 Bean 的过程中，会发现：

> 这个 Bean 的某些 Method 需要应用额外的 Advice，因此我需要为它创建一个 Proxy。

Spring 仍然会创建真正的 `CommentService` Object。

但是它还会额外创建一个 Proxy Object。

```mermaid

flowchart TD
    A[Create CommentService Bean]
    B{Requires AOP Proxy?}
    C[Expose Original Object]
    D[Create Proxy Object]
    E[Proxy holds Target Reference]
    F[Expose Proxy Object]

    A --> B
    B -->|No| C
    B -->|Yes| D
    D --> E
    E --> F

```

现在当你调用：

```
var service = context.getBean(CommentService.class);
```

你获得的 Reference 就会指向 Proxy Object。

```mermaid

flowchart TD
    A[Main]

    subgraph C[Spring Context]
        B[CommentService Proxy]
        D[Actual CommentService]
        E[LoggingAspect]

        B -->|Delegate| D
        B -->|Apply Advice| E
    end

    A -->|"getBean()"| C
    A -->|service reference| B

    style B fill:#fef3c7,stroke:#d97706
    style D fill:#dcfce7,stroke:#16a34a

```

此时如果再次执行：

```
System.out.println(service.getClass());
```

按照书本的例子，你可能会看到类似的结果：

```
class services.CommentService$$EnhancerBySpringCGLIB$$12491022
```

在一些较新的 Spring Version 中，也可能看到类似：

```
class services.CommentService$$SpringCGLIB$$0
```

为什么 Class Name 这么奇怪？

因为这个 Class 是 Spring 在 Runtime 动态生成的 Proxy Class。

它并没有出现在你自己编写的 Source Code 里面。

![CleanShot 2026-12-26 at 3.05.08 PM](./assets/CleanShot%202026-12-26%20at%203.05.08%20PM.png)

------

**什么是 CGLIB？**

书本 Figure 6.3 的 Output 出现了 `CGLIB`。

CGLIB 的全名是 **Code Generation Library**。

Spring 可以利用 CGLIB 在 Runtime 动态生成一个 Subclass，并通过 Override 可以被 Override 的 Method 来实现 Proxy。

概念上类似我们刚才手动编写的：

```
public class CommentServiceProxy extends CommentService {

    @Override
    public void publishComment(Comment comment) {
        // Apply advice and delegate
    }
}
```

实际上 Spring AOP 主要支持两种 Proxy Mechanism。

|                    | JDK Dynamic Proxy                  | CGLIB Proxy                                                  |
| ------------------ | ---------------------------------- | ------------------------------------------------------------ |
| 实现方式           | Implement Interface                | Extend Class                                                 |
| 是否需要 Interface | 需要                               | 不需要                                                       |
| 主要依赖           | Java Reflection API                | Runtime Subclass Generation                                  |
| 主要限制           | 通过 Proxy Interface 暴露的 Method | 无法 Override `final`、`private` Method，也无法 Extend `final` Class |

具体使用哪一种取决于 Target Class 和 Spring 的配置。

这部分属于额外补充，目前只需要理解 Spring 能够在 Runtime 自动创建 Proxy。

------

### **6.1.8 什么是 Weaving？**

作者在 Page 124 提到了一个新的 Technical Term。

**Weaving**

为什么使用这个名字？

Weaving 这个英文单词原本有编织的意思，就像将不同的线编织在一起，形成一块布。

在 AOP 里面，我们原本有两份相互独立的 Logic。

第一份是 Business Logic。

```
public void publishComment(Comment comment) {
    // Publish comment
}
```

第二份是 Aspect Logic。

```
public void log() {
    // Record log
}
```

两份代码原本是分开的。

但是当 Application 运行时，我们希望它们能够一起工作。

```mermaid

flowchart TD
    A[Business Logic] --> C[Weaving]
    B[Aspect Logic] --> C

    C --> D[Proxy Object]

    D --> E[Before Advice]
    E --> F[Business Logic]
    F --> G[After Advice]

```

**将 Aspect 与 Target Object 结合起来，使额外行为能够生效的过程，就叫做 Weaving。**

在更广泛的 AOP 技术中，Weaving 可以发生在不同阶段。

| Weaving Type         | 发生阶段               |
| -------------------- | ---------------------- |
| Compile-time Weaving | Compile Source Code 时 |
| Load-time Weaving    | JVM 加载 Class 时      |
| Runtime Weaving      | Application 运行时     |

本章学习的 Spring AOP 使用 Runtime Proxy 的方式实现 Weaving。

这也意味着它通常无须直接修改原本 Target Class 的 Bytecode。

------

### **6.1.9 通过 Dependency Injection 也会获得 Proxy 吗？**

答案是会。

这是作者特别强调的一个细节。

之前我们都是通过以下方式获得 Bean。

```
var service = context.getBean(CommentService.class);
```

但在实际的 Spring Application 中，我们更经常使用 Constructor Injection。

```
@Controller
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    public void publish(Comment comment) {
        commentService.publishComment(comment);
    }
}
```

假设 `CommentService` 已经应用了 Aspect，并使用可以赋值给 `CommentService` 的 Proxy。

那么 Spring 注入给 `CommentController` 的同样是 Proxy Object。

````
flowchart TD
    A[CommentController]
    B[CommentService Proxy]
    C[LoggingAspect]
    D[Actual CommentService]

    A -->|Constructor Injection| B
    B -->|Execute Advice| C
    B -->|Delegate Method Call| D

````

从 `CommentController` 的角度来看，它完全不需要知道 Proxy 的存在。

它依然正常调用：

```
commentService.publishComment(comment);
```

这也是 AOP 很有价值的地方。

你可以将额外的功能加入 Application，同时让原本的 Business Code 保持简单。

------

### **6.1.10 Method Execution with and without Aspect（Figure 6.4）**

这是本节最后一张 Figure，也是整节知识的整合。

![CleanShot 2026-12-26 at 3.09.55 PM](./assets/CleanShot%202026-12-26%20at%203.09.55%20PM.png)

**Without Aspect**

````
commentService.publishComment(comment);
````

```mermaid
sequenceDiagram
    participant C as Caller
    participant S as CommentService

    C->>S: publishComment(comment)
    S->>S: Execute Business Logic
    S-->>C: Return
```

Caller 直接调用 Target Object。

**With Aspect**

```
commentService.publishComment(comment);
```

注意，Caller 的代码完全一样。

但是内部的执行过程发生了变化。

````mermaid

sequenceDiagram
    participant C as Caller
    participant P as Proxy
    participant A as LoggingAspect
    participant S as CommentService

    C->>P: publishComment(comment)

    P->>A: Execute Before Advice
    A-->>P: Return

    P->>S: publishComment(comment)
    S->>S: Execute Business Logic
    S-->>P: Return

    P->>A: Execute After Advice
    A-->>P: Return

    P-->>C: Return

````

在这个例子中：

1. Caller 调用 `publishComment()`。
2. Proxy 接收到 Method Call。
3. Proxy 执行匹配的 Before Advice。
4. Proxy 将调用交给真正的 `CommentService`。
5. `CommentService` 执行 Business Logic。
6. Method 执行结束后，Proxy 执行 After Advice。
7. Proxy 将控制权交还给 Caller。

如果使用 `@Around`，Advice 甚至可以决定跳过第 4 步，不执行原本的 Method。

这也解释了为什么作者使用 **Intercept** 这个词。

Proxy 可以在 Method Call 到达 Target Object 之前接管这次调用。

------

### **6.1.11 一个非常重要的实际问题 — Self-invocation**

这部分是我根据本节原理额外补充的内容。

如果你真正理解了 Proxy 的工作方式，你就能够理解一个未来在 Spring Development 中非常常见的 Bug。

假设有以下代码：

```
@Service
public class CommentService {

    public void processComment(Comment comment) {

        publishComment(comment);
    }

    public void publishComment(Comment comment) {

        System.out.println("Publishing comment");
    }
}
```

我们配置了一个 LoggingAspect，只针对 `publishComment()` 生效。

现在考虑以下两种情况。

**Situation A**

````
commentService.publishComment(comment);
````

```mermaid
flowchart TD
    A[Caller] --> B[Proxy]
    B --> C[Logging Advice]
    C --> D["Target.publishComment()"]
```

Output：

```
Logging...
Publishing comment
```

一切正常。

**Situation B**

```
commentService.processComment(comment);
```

由于 `processComment()` 内部也调用了 `publishComment()`，你可能会认为 Logging 同样会执行。

但是在普通的 Spring Proxy-based AOP 中，结果可能让你意外。

Output：

```
Publishing comment
```

Logging 没有执行。

为什么？

因为以下代码：

```
public void processComment(Comment comment) {

    publishComment(comment);
}
```

实际上相当于：

```
public void processComment(Comment comment) {

    this.publishComment(comment);
}
```

此时的 `this` 指向正在执行 Business Logic 的 Target Object。

它直接调用自己的 Method，整个调用没有再次经过 Proxy。

````mermaid

flowchart TD
    A[Caller] --> B[Proxy]

    subgraph T[Target Object]
        C["processComment()"]
        D["this.publishComment()"]

        C -->|Direct internal call| D
    end

    B --> C

    E[LoggingAspect]

    B -.->|Only intercepts matching calls| E

````

这种 Object 内部调用自身 Method 的情况称为 **Self-invocation**。

未来，当你学习 `@Transactional`、`@Cacheable` 或 `@Async` 时，可能会遇到类似的问题。

所以一定要记住：

> **Spring AOP 能够介入一次 Method Call 的关键，在于这次调用是否经过 Spring 创建的 Proxy。**

仅仅成为 Spring Bean，还不足以保证每一次 Method Execution 都会执行 Advice。

------

### **6.1.12 为什么学习 Aspect 如此重要？**

你可能会觉得：

> 我以后做 Java Backend Developer，应该很少需要自己编写 LoggingAspect 吧？

确实，你未必经常需要自己编写 Aspect。

但是你会经常使用建立在这种机制之上的 Spring 功能。

例如未来 Chapter 13 将会学习的 Transaction Management。

假设你正在开发一个 Banking Application。

```
@Transactional
public void transferMoney() {

    withdrawMoney();

    depositMoney();
}
```

你只加入了一个 `@Transactional`。

但是在常见的 Spring Proxy-based Transaction Management 中，Spring 可以自动帮你完成类似以下的工作。

````mermaid

flowchart TD
    A["Call transferMoney()"]
    B[Transaction Proxy]
    C[Begin Transaction]
    D["withdrawMoney()"]
    E["depositMoney()"]
    F{Successful?}

    G[Commit]
    H[Rollback]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F

    F -->|Yes| G
    F -->|Rollback required| H

````

这里简化了 Exception Handling 和 Rollback Rules，后续 Chapter 13 会进一步学习。

你可以发现，这和我们刚才学习的 LoggingAspect 基本上是同一个设计思路。

只是额外执行的 Logic 从 Logging 变成了 Transaction Management。

这也是为什么作者认为，即使你未来不经常亲自编写 Aspect，也应该理解它的工作原理。

否则，当某一天 `@Transactional` 没有按照预期生效时，你可能完全不知道应该从哪里开始 Debug。

------

### **6.1.13 Chapter 6.1 Summary**

整节内容可以分成两个层面。

**第一层：我们想要定义什么？**

| Concept       | 核心理解                         |
| ------------- | -------------------------------- |
| Aspect        | 独立管理的 Cross-cutting Concern |
| Advice        | 额外执行的 Logic 及其执行时机    |
| Pointcut      | 选择哪些 Method Execution        |
| Join Point    | 可以应用 Advice 的程序执行位置   |
| Target Object | 被应用 Aspect 的实际 Object      |

**第二层：Spring 如何实现？**

| Concept         | 核心理解                                                  |
| --------------- | --------------------------------------------------------- |
| Proxy           | 接收 Method Call 并协调 Advice 和 Target Object 的 Object |
| Weaving         | 将 Aspect 与 Target Object 结合的过程                     |
| Delegation      | Proxy 将调用交给真正的 Target Object                      |
| Self-invocation | Object 内部直接调用自身 Method，绕过 Proxy                |

最后，用一张图将整节内容串联起来。

````mermaid

flowchart TD
    A[Spring creates Bean]
    B{Matching Aspect?}

    A --> B

    B -->|No| C[Original Object]
    B -->|Yes| D[Create Proxy]

    D --> E[Expose Proxy as Bean]

    E --> F[getBean or DI]
    F --> G[Caller invokes Method]

    G --> H[Proxy intercepts call]
    H --> I{Pointcut matches?}

    I -->|Yes| J[Apply Advice]
    I -->|No| K[Target Method]

    J -->|Proceed| K
    J -->|Skip if Around Advice| L[Return]

    K --> M[Apply applicable After Advice]
    M --> L

````

如果这一节只能记住一件事情，我希望你记住下面这段代码。

```
CommentService service =
    context.getBean(CommentService.class);
```

经过前面几个 Chapter 的学习，你可能一直认为 `service` 指向的就是真正的 `CommentService` Instance。

但是从 Chapter 6 开始，你需要更新这个认知。

**Spring 交给你的 Bean Reference，有可能指向一个 Proxy Object。**

正因为 Spring 能够控制你获得什么 Object，它也就能够进一步控制你通过这个 Object 调用 Method 时所发生的事情。

这就是 Spring AOP 最核心的工作原理。

接下来的 **6.2 Implementing aspects with Spring AOP**，我们才会开始学习如何使用 `@Aspect`、`@Around`、`@EnableAspectJAutoProxy` 等 Annotation，将今天理解的这些概念真正实现出来。