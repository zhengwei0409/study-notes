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

```mermaid
flowchart TD
    A[CommentController]
    B[CommentService Proxy]
    C[LoggingAspect]
    D[Actual CommentService]

    A -->|Constructor Injection| B
    B -->|Execute Advice| C
    B -->|Delegate Method Call| D

```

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

## **6.2 Implementing aspects with Spring AOP**

在上一节 **6.1 How aspects work in Spring**，我们已经学习了 Spring AOP 的基本原理，尤其是 Spring 如何通过 Proxy 在 Method 执行前后加入额外的逻辑。

这一节，作者开始带我们真正实现 AOP。

整节可以分成四个部分。

| Section | 内容                                                         | 核心问题                                  |
| ------- | ------------------------------------------------------------ | ----------------------------------------- |
| 6.2.1   | Implementing a simple aspect                                 | 如何创建一个 Aspect？                     |
| 6.2.2   | Altering the intercepted method’s parameters and the returned value | Aspect 能不能修改 Method 的参数和返回值？ |
| 6.2.3   | Intercepting annotated methods                               | 如何只拦截指定的 Method？                 |
| 6.2.4   | Other advice annotations you can use                         | 除了 `@Around`，还有哪些选择？            |

学习完这一节，你也会开始理解为什么 Spring 只需要一个 `@Transactional` 就可以帮我们管理 Transaction。

------

### **6.2.0 为什么我们需要 Aspect？**

**从一个实际问题开始**

延续 Chapter 4 的例子，假设我们正在开发一个 Comment Management System。

系统提供以下功能：

- Publish Comment
- Delete Comment
- Edit Comment

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        System.out.println("Publishing comment");
    }

    public void deleteComment(Comment comment) {
        System.out.println("Deleting comment");
    }

    public void editComment(Comment comment) {
        System.out.println("Editing comment");
    }
}
```

现在，公司提出一个新的需求。

为了方便日后 Debug 和 Monitoring，每一个 Service Method 执行之前和之后，都需要记录 Log。

例如，当用户发布 Comment 时，希望看到：

```
Method will execute
Publishing comment
Method executed
```

你会怎么实现？

最直接的方法就是修改每一个 Method。

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        System.out.println("Method will execute");

        System.out.println("Publishing comment");

        System.out.println("Method executed");
    }

    public void deleteComment(Comment comment) {
        System.out.println("Method will execute");

        System.out.println("Deleting comment");

        System.out.println("Method executed");
    }

    public void editComment(Comment comment) {
        System.out.println("Method will execute");

        System.out.println("Editing comment");

        System.out.println("Method executed");
    }
}
```

虽然能够实现需求，但这里出现了几个问题。

**Problem 1 — Code Duplication**

假设系统有 100 个 Service，每一个 Service 有 20 个 Method。

那么我们就需要在 2,000 个 Method 中加入相同的 Logging Logic。

**Problem 2 — Maintainability**

假设公司突然要求每一条 Log 都需要包含：

- Execution Time
- Username
- Method Name
- Request ID

你可能需要重新修改大量 Method。

**Problem 3 — Single Responsibility Principle**

还记得 Chapter 4 学习的 Object Responsibilities 吗？

`CommentService` 的主要职责应该是处理 Comment 相关的 Business Logic。

现在它还需要负责 Logging。

未来可能还需要负责：

- Authentication
- Authorization
- Transaction Management
- Performance Monitoring
- Caching

最终 Business Logic 会被大量其他逻辑包围。

------

**Cross-cutting Concerns**

像 Logging 这种同时存在于多个 Module、Class 或 Method 的功能，我们称为 **Cross-cutting Concern**。

为什么叫 Cross-cutting？

因为它横跨了多个不同的业务功能。

```mermaid

flowchart TD
    L["Logging"]
    T["Transaction Management"]
    S["Security"]

    A["CommentService"]
    B["UserService"]
    C["OrderService"]

    L --> A
    L --> B
    L --> C

    T --> A
    T --> B
    T --> C

    S --> A
    S --> B
    S --> C

```

AOP 提供了一种解决方法。

我们可以将 Logging Logic 从各个 Service 中抽离出来，集中放在一个独立的 Class 中，然后告诉 Spring：

> 每当有人调用 Service 的 Method 时，帮我执行这些 Logging Logic。

这个独立的 Class 就可以成为一个 **Aspect**。

------

### **6.2.1 Implementing a simple aspect**

作者首先带我们实现一个最简单的 LoggingAspect。

目标是让原本的输出：

```
Publishing comment: Demo comment
```

变成：

```
Method will execute
Publishing comment: Demo comment
Method executed
```

同时保持 `CommentService` 的 Business Logic 不变。

**准备 Maven Dependencies**

书中使用以下两个 Dependencies。

```
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId>
    <version>5.2.8.RELEASE</version>
</dependency>

<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-aspects</artifactId>
    <version>5.2.8.RELEASE</version>
</dependency>
```

| Dependency       | 作用                                                         |
| ---------------- | ------------------------------------------------------------ |
| `spring-context` | 提供 Spring Context、IoC、DI 等功能，并间接引入 `spring-aop` |
| `spring-aspects` | 提供 Spring 的 AspectJ Aspects，并间接引入本例需要的 `aspectjweaver` |

这里使用的是书中的版本，方便对照原文。实际项目应根据自己的 Spring 版本选择相容的 Dependencies。

**Spring AOP 和 AspectJ 是什么关系？**

你可能会好奇，为什么学习 Spring AOP，却一直看到 AspectJ？

AspectJ 是 Java 生态中一个独立的 AOP Framework。

Spring AOP 借用了 AspectJ 的部分语法和工具，例如：

- `@Aspect`
- `@Around`
- `@Before`
- `@After`
- Pointcut Expression
- `ProceedingJoinPoint`

但是两者实现 AOP 的机制有所不同。

|              | Spring AOP       | AspectJ                                         |
| ------------ | ---------------- | ----------------------------------------------- |
| 核心机制     | Proxy            | Bytecode Weaving                                |
| 生效方式     | Runtime Proxy    | Compile-time、Post-compile 或 Load-time Weaving |
| 主要作用对象 | Spring Bean      | 可以包含普通 Java Object                        |
| 支持范围     | Method Execution | Method、Constructor、Field Access 等            |
| 配置复杂度   | 较低             | 通常较高                                        |

目前我们学习的是 **Spring AOP 使用 AspectJ Annotation Syntax，通过 Spring Proxy 实现 AOP**。

使用 AspectJ 的 Annotation 并不代表启动了 AspectJ Weaving。

------

**建立原本的 Application**

在加入 AOP 之前，我们先看看原本的 Application。

**Comment.java**

```
public class Comment {

    private String text;
    private String author;

    // Getters and Setters
}
```

**CommentService.java**

```
package services;

import java.util.logging.Logger;
import org.springframework.stereotype.Service;

@Service
public class CommentService {

    private static final Logger logger =
        Logger.getLogger(CommentService.class.getName());

    public void publishComment(Comment comment) {

        logger.info("Publishing comment: " + comment.getText());

    }
}
```

这里的 `Logger` 是 Java 提供的 Logging API。

你现阶段可以将它理解成一个功能更完整的 `System.out.println()`。

**ProjectConfig.java**

```
@Configuration
@ComponentScan(basePackages = "services")
public class ProjectConfig {

}
```

**Main.java**

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        var service =
            context.getBean(CommentService.class);

        Comment comment = new Comment();

        comment.setText("Demo comment");
        comment.setAuthor("Natasha");

        service.publishComment(comment);
    }
}
```

执行结果：

```
INFO: Publishing comment: Demo comment
```

到这里，所有内容都是我们在 Chapter 2–5 学习过的。

接下来正式加入 AOP。

------

**实现 Aspect 的四个步骤**

作者将实现 Aspect 的过程分成四个步骤。

```mermaid

flowchart TD
    A["Step 1<br/>Enable Spring AOP"]
    B["Step 2<br/>Create and register an Aspect"]
    C["Step 3<br/>Define Advice and Pointcut"]
    D["Step 4<br/>Implement Aspect Logic"]

    A --> B --> C --> D

```

------

**Step 1 — Enable the aspects mechanism**

首先，我们需要告诉 Spring 这个 Application 准备使用 AOP。

在 Configuration Class 加上：

```
@EnableAspectJAutoProxy
```

完整代码：

```
@Configuration
@ComponentScan(basePackages = "services")
@EnableAspectJAutoProxy
public class ProjectConfig {

}
```

**为什么叫 @EnableAspectJAutoProxy？**

我们可以将这个名字拆开理解。

| 部分    | 含义                            |
| ------- | ------------------------------- |
| Enable  | 启用某个功能                    |
| AspectJ | 支持 AspectJ 风格的 Aspect 定义 |
| Auto    | Spring 自动处理                 |
| Proxy   | 为符合条件的 Bean 创建 Proxy    |

组合起来就是：

> 启用 Spring 自动为符合 Aspect 条件的 Bean 创建 Proxy 的机制。

**Spring 内部做了什么？**

还记得 Chapter 5 学习的 Bean Life Cycle 吗？

Spring 创建 Bean 的过程中，可以通过 `BeanPostProcessor` 对 Bean 进行额外处理。

`@EnableAspectJAutoProxy` 会向 Spring 注册一个特殊的 Auto-proxy Creator，通常是：

```
AnnotationAwareAspectJAutoProxyCreator
```

它属于 `BeanPostProcessor` 体系。

你可以将其工作过程简化理解为：

```mermaid

flowchart TD
    A["Spring creates a Bean"]
    B["Dependency Injection and Initialization"]
    C["Auto-proxy Creator checks the Bean"]
    D{"Does any Advice apply?"}
    E["Create Proxy"]
    F["Expose original Bean"]
    G["Expose Proxy as Bean reference"]

    A --> B --> C --> D
    D -->|Yes| E --> G
    D -->|No| F

```

因此，当你执行：

```
context.getBean(CommentService.class);
```

如果 `CommentService` 符合 Aspect 的条件，在这个例子中，你取到的就是 Proxy。

Spring 会在后台保存 Proxy 与真正 Target Object 之间的关系。

------

**Step 2 — Create an Aspect and register it as a Bean**

接下来创建一个 Class，专门负责 Logging。

```
@Aspect
public class LoggingAspect {

}
```

`@Aspect` 告诉 Spring，这个 Class 定义了 Aspect。

但是这里有一个非常重要的细节。

**@Aspect 本身不会注册 Bean**

回顾之前学习的 Annotation。

| Annotation       | Component Scan 能否通过它注册 Bean？ |
| ---------------- | ------------------------------------ |
| `@Component`     | ✅                                    |
| `@Service`       | ✅                                    |
| `@Repository`    | ✅                                    |
| `@Controller`    | ✅                                    |
| `@Configuration` | ✅                                    |
| `@Aspect`        | ❌                                    |

因为 `@Aspect` 本身并不是 Spring Stereotype Annotation。

它主要负责描述这个 Class 是一个 Aspect。

所以我们仍然需要将它注册到 Spring Context 中。

有两种常见方法。

**方法一：使用 @Bean**

书中采用这种方法。

```
@Configuration
@ComponentScan(basePackages = "services")
@EnableAspectJAutoProxy
public class ProjectConfig {

    @Bean
    public LoggingAspect aspect() {
        return new LoggingAspect();
    }
}
```

**方法二：使用 @Component**

```
@Aspect
@Component
public class LoggingAspect {

}
```

同时确保 Spring 扫描对应的 Package。

```
@Configuration
@ComponentScan(basePackages = {"services", "aspects"})
@EnableAspectJAutoProxy
public class ProjectConfig {

}
```

这两个 Annotation 分别负责不同的事情。

```
@Aspect      // 告诉 Spring 这是一个 Aspect
@Component   // 将这个 Class 注册为 Spring Bean
public class LoggingAspect {

}
```

选择其中一种注册方法即可。

这也意味着 Aspect 本身可以使用 Dependency Injection，例如注入一个负责保存 Log 的 Repository。

------

**Step 3 — Define Advice and Pointcut**

现在我们需要告诉 Spring 两件事。

1. 哪些 Method 需要被拦截？
2. 什么时候执行 Logging Logic？

作者使用了以下代码。

```
@Aspect
public class LoggingAspect {

    @Around("execution(* services.*.*(..))")
    public void log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        joinPoint.proceed();
    }
}
```

这一段是整节最重要的代码之一。

我们逐个部分拆解。

------

**理解 @Around**

```
@Around("execution(* services.*.*(..))")
```

这里包含两个重要概念。

| 部分                            | AOP Concept         | 作用                               |
| ------------------------------- | ------------------- | ---------------------------------- |
| `@Around`                       | Advice Type         | 什么时候以及以什么方式执行额外逻辑 |
| `execution(* services.*.*(..))` | Pointcut Expression | 哪些 Method 需要应用额外逻辑       |

回顾 6.1 的 Terminology。

| Term          | 含义                                         | 当前例子                         |
| ------------- | -------------------------------------------- | -------------------------------- |
| Aspect        | 集中管理某个 Cross-cutting Concern 的 Module | `LoggingAspect`                  |
| Advice        | 需要额外执行的逻辑                           | `log()` 中的逻辑                 |
| Join Point    | 可以应用 Advice 的执行点                     | 某一次 `publishComment()` 的执行 |
| Pointcut      | 用来筛选 Join Point 的条件                   | `execution(...)`                 |
| Target Object | 真正执行业务逻辑的 Object                    | 原本的 `CommentService`          |
| Proxy         | 负责拦截调用并执行 Advice 的 Object          | Spring 创建的 Proxy              |

------

**为什么叫 Around？**

Around 的意思是围绕某个东西。

假设原本的 Business Logic 是：

```
publishComment();
```

现在我们希望额外执行：

```
// Before
logger.info("Method will execute");

publishComment();

// After
logger.info("Method executed");
```

可以看到 Business Logic 被额外的逻辑包围起来。

这就是 Around Advice。

````mermaid

flowchart TD
    A["Caller"]
    B["Proxy"]

    subgraph C["Around Advice"]
        D["Before Logic"]
        E["Target Method"]
        F["After Logic"]
        D --> E --> F
    end

    G["Return to Caller"]

    A --> B --> D
    F --> G

````

`@Around` 是 Spring AOP 中控制能力最强的 Advice Type。

它可以：

- 在 Method 执行前运行逻辑。
- 在 Method 执行后运行逻辑。
- 读取和修改 Arguments。
- 读取和修改 Return Value。
- 处理 Exception。
- 决定是否执行 Target Method。
- 决定执行 Target Method 多少次。

这些能力主要来自接下来要学习的 `ProceedingJoinPoint`。

------

**理解 Pointcut Expression**

```
execution(* services.*.*(..))
```

第一次看到这种语法可能会觉得非常奇怪。

实际上，它就是一套用于匹配 Method 的规则。

类似于你使用 Wildcard 来寻找文件。

```
*.java
```

代表所有以 `.java` 结尾的文件。

Pointcut Expression 也有类似的概念。

**execution()**

`execution()` 是一种 Pointcut Designator。

它表示我们希望匹配符合指定条件的 Method Execution。

简化后的语法是：

```
execution(returnType package.className.methodName(parameters))
```

现在对照书中的例子。

```
execution(* services.*.*(..))
```

| 部分        | 含义                                          |
| ----------- | --------------------------------------------- |
| `execution` | 匹配 Method Execution                         |
| 第一个 `*`  | 任意 Return Type                              |
| `services`  | 名为 `services` 的 Package                    |
| 第二个 `*`  | 任意 Class                                    |
| 第三个 `*`  | 任意 Method Name                              |
| `(..)`      | 任意数量、任意类型的 Parameters，包括没有参数 |

组合起来就是：

> 匹配 `services` Package 下，任意 Class 中拥有任意 Return Type、任意名称和任意 Parameters 的 Method Execution。

当然，最终还需要符合 Spring Proxy 能够拦截的条件。

------

**举几个例子**

假设我们有以下几个 Class。

```
package services;

public class CommentService {

    public void publishComment(Comment comment) {}

    public void deleteComment(Comment comment) {}

    public String getComment() {
        return "Hello";
    }
}
package services;

public class UserService {

    public void login() {}

    public void logout() {}
}
package repositories;

public class CommentRepository {

    public void save() {}
}
```

使用：

```
@Around("execution(* services.*.*(..))")
```

匹配结果：

| Method                            | 是否匹配 |
| --------------------------------- | -------- |
| `CommentService.publishComment()` | ✅        |
| `CommentService.deleteComment()`  | ✅        |
| `CommentService.getComment()`     | ✅        |
| `UserService.login()`             | ✅        |
| `UserService.logout()`            | ✅        |
| `CommentRepository.save()`        | ❌        |

因为 `CommentRepository` 不在 `services` Package。

------

**常见的 Pointcut Expression**

**只拦截 CommentService**

```
@Around("execution(* services.CommentService.*(..))")
```

**只拦截 publishComment()**

```
@Around(
    "execution(* services.CommentService.publishComment(..))"
)
```

**只拦截 Return Type 为 String 的 Method**

```
@Around("execution(java.lang.String services.*.*(..))")
```

**只拦截以 get 开头的 Method**

```
@Around("execution(* services.*.get*(..))")
```

**只拦截没有 Parameter 的 Method**

```
@Around("execution(* services.*.*())")
```

**只拦截有一个 Parameter 的 Method**

```
@Around("execution(* services.*.*(*))")
```

**包括所有 Subpackage**

```
@Around("execution(* services..*.*(..))")
```

注意这里的区别。

| Expression          | 匹配范围                         |
| ------------------- | -------------------------------- |
| `services.*.*(..)`  | `services` 当前 Package          |
| `services..*.*(..)` | `services` 以及其所有 Subpackage |

例如：

```
services.CommentService
services.user.UserService
services.order.OrderService
```

第二种写法可以匹配以上全部三个 Class。

现阶段你不需要背完所有 Pointcut Expression，但需要学会读懂它。

------

**理解 ProceedingJoinPoint**

现在来到另外一个非常重要的概念。

```
public void log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    joinPoint.proceed();
}
```

你可能会有几个疑问。

- `ProceedingJoinPoint` 是什么？
- 谁创建了这个 Object？
- 为什么需要调用 `proceed()`？
- 为什么不能直接调用 `publishComment()`？

我们从 Spring 面对的问题开始理解。

**Spring 如何让同一个 Aspect 适用于不同 Method？**

假设我们的 LoggingAspect 需要拦截以下 Method。

```
commentService.publishComment(comment);
userService.login(username, password);
orderService.createOrder(order);
```

这些 Method 有不同的：

- Class
- Method Name
- Arguments
- Return Type

LoggingAspect 不应该写死任何一个 Method。

否则它就失去了通用性。

Spring 需要提供一个统一的 Object，让 Aspect 可以访问当前被拦截的 Method Execution，并决定如何继续执行。

这个 Object 就是 `ProceedingJoinPoint`。

------

**ProceedingJoinPoint 的命名**

| 部分       | 含义                 |
| ---------- | -------------------- |
| Join Point | 当前被拦截的执行点   |
| Proceeding | 允许继续执行当前调用 |

你可以将它理解成一个封装了当前 Method Invocation 信息，并且能够控制后续执行的 Object。

它由 Spring AOP 在执行 Around Advice 时提供。

```
public Object log(ProceedingJoinPoint joinPoint)
```

这里的 Parameter 并不是普通的 Bean Dependency Injection。Spring 会针对当前被拦截的调用提供对应的执行信息。

**常用 Methods**

| Method                     | 功能                              |
| -------------------------- | --------------------------------- |
| `getArgs()`                | 获取当前 Method 的 Arguments      |
| `getSignature()`           | 获取 Method Signature 信息        |
| `getSignature().getName()` | 获取 Method Name                  |
| `getTarget()`              | 获取 Target Object                |
| `getThis()`                | 在 Spring AOP 中获取 Proxy Object |
| `proceed()`                | 使用当前 Arguments 继续执行       |
| `proceed(Object[] args)`   | 使用指定 Arguments 继续执行       |

------

**joinPoint.proceed() 到底做了什么？**

```
joinPoint.proceed();
```

可以将它理解成：

> Spring，请继续执行当前被我拦截的调用。

假设 Main 执行：

```
service.publishComment(comment);
```

Spring Proxy 拦截之后进入：

```
@Around("execution(* services.*.*(..))")
public void log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    joinPoint.proceed();
}
```

在目前只有一个 Aspect 的例子中，`proceed()` 最终会调用：

```
commentService.publishComment(comment);
```

完整过程如下。

````mermaid

sequenceDiagram
    participant M as Main
    participant P as Spring Proxy
    participant A as LoggingAspect
    participant T as CommentService

    M->>P: publishComment(comment)
    P->>A: log(joinPoint)
    A->>A: Before Logic
    A->>T: joinPoint.proceed()
    T->>T: Execute Business Logic
    T-->>A: Return Result
    A->>A: After Logic
    A-->>P: Return Result
    P-->>M: Return Result

````

更准确地说，如果存在多个 Advice，`proceed()` 会继续执行剩余的 Advice Chain，最后才到达 Target Method。

这也是下一节 6.3 的内容。

------

**如果没有调用 proceed() 会怎么样？**

这是作者特别强调的重点。

```
@Around("execution(* services.*.*(..))")
public void log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Method will execute");

    // 没有调用 joinPoint.proceed()

    System.out.println("Method executed");
}
```

执行：

```
service.publishComment(comment);
```

输出：

```
Method will execute
Method executed
```

原本的：

```
Publishing comment: Demo comment
```

完全消失了。

因为 Around Advice 没有让调用继续执行。

````mermaid

flowchart TD
    A["Main calls publishComment"]
    B["Spring Proxy"]
    C["LoggingAspect"]
    D{"Call proceed()?"}
    E["Execute Target Method"]
    F["Skip Target Method"]
    G["Return to Caller"]

    A --> B --> C --> D
    D -->|Yes| E --> G
    D -->|No| F --> G

````

这个设计非常有用。

例如实现 Caching 时：

```
if (cache.containsKey(key)) {
    return cache.get(key);
}

Object result = joinPoint.proceed();

cache.put(key, result);

return result;
```

如果 Cache 已经有数据，就可以直接返回，避免再次执行原本的 Database Query。

同样，Around Advice 也允许多次调用 `proceed()`，这可以用来实现 Retry。

不过对于付款、创建订单等操作，重复执行可能造成重复的 Business Side Effects，因此需要非常谨慎。

------

**为什么需要 throws Throwable？**

```
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable
```

因为 `proceed()` 的 Method Declaration 是：

```
Object proceed() throws Throwable;
```

还记得 Java SE 中的 Exception Hierarchy 吗？

````mermaid

flowchart TD
    A["Throwable"]
    B["Exception"]
    C["Error"]
    D["RuntimeException"]
    E["IOException"]
    F["SQLException"]

    A --> B
    A --> C
    B --> D
    B --> E
    B --> F

````

Aspect 可能拦截任何符合条件的 Method。

有些 Method 可能抛出：

```
IOException
```

有些可能抛出：

```
SQLException
```

还有些可能抛出其他 Exception 或 Error。

由于 `proceed()` 需要适用于各种 Method，因此使用了 `Throwable`。

一般情况下，如果 Aspect 没有特殊的 Exception Handling 需求，可以直接将它继续向外抛出，让原本的 Caller 处理。

------

**Step 4 — Implement the Aspect Logic**

现在所有概念都准备好了，我们可以正式实现 LoggingAspect。

```
@Aspect
public class LoggingAspect {

    private static final Logger logger =
        Logger.getLogger(LoggingAspect.class.getName());

    @Around("execution(* services.*.*(..))")
    public void log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        logger.info("Method will execute");

        joinPoint.proceed();

        logger.info("Method executed");
    }
}
```

执行：

```
service.publishComment(comment);
```

输出：

```
INFO: Method will execute
INFO: Publishing comment: Demo comment
INFO: Method executed
```

注意每一条 Log 的来源。

| Output                           | 来源           |
| -------------------------------- | -------------- |
| Method will execute              | LoggingAspect  |
| Publishing comment: Demo comment | CommentService |
| Method executed                  | LoggingAspect  |

现在我们已经成功地在没有修改 `CommentService` 的情况下，为它加入了 Logging 功能。

这就是 AOP 的价值。

不过，书中目前的写法只适合这个返回 `void` 的简单示例。如果 Target Method 需要返回数据，我们就需要进一步修改 Aspect。

这正是下一小节要解决的问题。

------

### **6.2.2 Altering the intercepted method’s parameters and the returned value**

上一小节，我们只是简单地在 Method 执行前后加入 Logging。

但实际开发中，我们通常还希望知道：

- 哪个 Method 被调用？
- Caller 传入了什么 Arguments？
- Method 返回了什么 Result？
- Aspect 能否修改这些数据？

作者首先修改 `CommentService`，让它返回一个 String。

```
@Service
public class CommentService {

    private static final Logger logger =
        Logger.getLogger(CommentService.class.getName());

    public String publishComment(Comment comment) {

        logger.info("Publishing comment: " + comment.getText());

        return "SUCCESS";
    }
}
```

Main 也进行相应修改。

```
String result = service.publishComment(comment);

System.out.println(result);
```

------

**如何获取 Method Name 和 Arguments？**

通过 `ProceedingJoinPoint`。

```
String methodName =
    joinPoint.getSignature().getName();
```

假设当前调用的是：

```
service.publishComment(comment);
```

那么：

```
methodName = "publishComment";
```

获取 Arguments：

```
Object[] arguments = joinPoint.getArgs();
```

为什么是 `Object[]`？

因为 Aspect 事先不知道 Target Method 有多少个 Parameters，也不知道 Parameter 的类型。

例如：

```
login("Alex", "123456");
```

对应的 Arguments 可以理解为：

```
Object[] arguments = {
    "Alex",
    "123456"
};
```

又例如：

```
createOrder(1001, 29.90, true);
```

对应的 Arguments 可以理解为：

```
Object[] arguments = {
    1001,
    29.90,
    true
};
```

通过 `Object[]`，Spring 可以统一表示这些不同类型、不同数量的 Arguments。

------

**如何获取 Return Value？**

之前我们只是执行：

```
joinPoint.proceed();
```

实际上，它还有返回值。

```
Object result = joinPoint.proceed();
```

假设 Target Method 是：

```
public String publishComment(Comment comment) {
    return "SUCCESS";
}
```

那么：

```
Object result = joinPoint.proceed();
```

执行之后：

```
result = "SUCCESS";
```

所以我们可以在 Aspect 中检查并记录这个 Result。

------

**完整的 LoggingAspect**

```
@Aspect
public class LoggingAspect {

    private static final Logger logger =
        Logger.getLogger(LoggingAspect.class.getName());

    @Around("execution(* services.*.*(..))")
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        String methodName =
            joinPoint.getSignature().getName();

        String arguments =
            Arrays.toString(joinPoint.getArgs());

        logger.info(
            "Method " + methodName
            + " with parameters " + arguments
            + " will execute"
        );

        Object result = joinPoint.proceed();

        logger.info(
            "Method executed and returned " + result
        );

        return result;
    }
}
```

假设 `Comment` 已经 Override `toString()`，执行结果类似：

```
INFO: Method publishComment with parameters
      [Comment{text='Demo comment', author='Natasha'}]
      will execute

INFO: Publishing comment: Demo comment

INFO: Method executed and returned SUCCESS

INFO: SUCCESS
```

这里有一个非常重要的细节。

```
return result;
```

为什么必须写这一行？

------

**为什么 Aspect 需要 Return Result？**

回忆 Proxy 的工作原理。

```
String result = service.publishComment(comment);
```

Main 实际上调用的是 Proxy。

在存在 Around Advice 的情况下，Target Method 的返回值需要经过 Advice 才能回到 Caller。

````mermaid

sequenceDiagram
    participant M as Main
    participant P as Proxy
    participant A as LoggingAspect
    participant T as CommentService

    M->>P: publishComment(comment)
    P->>A: log(joinPoint)
    A->>T: proceed()
    T-->>A: "SUCCESS"
    A-->>P: return result
    P-->>M: "SUCCESS"

````

如果你写成：

```
Object result = joinPoint.proceed();

return null;
```

即使 Target Method 返回了 `"SUCCESS"`，最终 Main 收到的仍然是 `null`。

所以你可以把以下两行理解为 Around Advice 最基本的职责。

```
Object result = joinPoint.proceed();

return result;
```

第一行负责继续执行原本的调用。

第二行负责将执行结果传递回去。

**为什么 Advice Return Type 使用 Object？**

因为不同的 Target Method 可能返回不同类型。

| Target Method Return Type | `proceed()` 得到的结果 |
| ------------------------- | ---------------------- |
| `String`                  | String Object          |
| `User`                    | User Object            |
| `List<Comment>`           | List Object            |
| `int`                     | Integer Object         |
| `boolean`                 | Boolean Object         |
| `void`                    | `null`                 |

使用 `Object` 可以让同一个 Around Advice 适用于这些不同的 Method。

但是最终返回给 Caller 的值必须与 Target Method 原本声明的 Return Type 相容，否则可能出现 `ClassCastException` 等 Runtime Error。

------

**Aspect 可以修改 Arguments 和 Return Value**

接下来作者做了一个很有意思的实验。

原本 Main 传入：

```
comment.setText("Demo comment");
```

Target Method 原本返回：

```
return "SUCCESS";
```

但是作者要让：

- Target Method 收到 `"Some other text!"`
- Main 收到 `"FAILED"`

整个过程中，Main 和 Target Method 都不需要知道 Aspect 修改了数据。

------

**修改 Arguments**

原本我们使用：

```
joinPoint.proceed();
```

代表使用当前的 Arguments 继续执行。

但是 `proceed()` 还有另一个 Overloaded Method。

```
joinPoint.proceed(Object[] args);
```

我们可以传入新的 Arguments。

```
Comment newComment = new Comment();

newComment.setText("Some other text!");

Object[] newArguments = {newComment};

Object result = joinPoint.proceed(newArguments);
```

这样 Target Method 收到的就是新的 `Comment` Object。

------

**修改 Return Value**

```
Object result = joinPoint.proceed(newArguments);

return "FAILED";
```

即使：

```
result = "SUCCESS";
```

Aspect 仍然可以选择返回其他值。

------

**完整示例**

```
@Aspect
public class LoggingAspect {

    private static final Logger logger =
        Logger.getLogger(LoggingAspect.class.getName());

    @Around(
        "execution(* services.CommentService.publishComment(..))"
    )
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        logger.info(
            "Original arguments: "
            + Arrays.toString(joinPoint.getArgs())
        );

        Comment newComment = new Comment();

        newComment.setText("Some other text!");

        Object[] newArguments = {newComment};

        Object result =
            joinPoint.proceed(newArguments);

        logger.info(
            "Original return value: " + result
        );

        return "FAILED";
    }
}
```

这里我将 Pointcut 缩小到 `publishComment()`，因为这个 Aspect 假设 Target Method 接收一个 `Comment`，并返回 String。如果应用到其他 Signature 的 Method，就可能发生错误。

执行结果：

```
Original arguments: [Comment{text='Demo comment', author='Natasha'}]

Publishing comment: Some other text!

Original return value: SUCCESS

FAILED
```

**数据是如何流动的？**

````mermaid

sequenceDiagram
    participant M as Main
    participant A as Proxy + Aspect
    participant T as CommentService

    M->>A: "Demo comment"
    A->>A: Replace Arguments
    A->>T: "Some other text!"
    T->>T: Publish Comment
    T-->>A: "SUCCESS"
    A->>A: Replace Return Value
    A-->>M: "FAILED"

````

| 位置                 | 实际数据             |
| -------------------- | -------------------- |
| Main 传入            | `"Demo comment"`     |
| Aspect 接收到        | `"Demo comment"`     |
| Target Method 接收到 | `"Some other text!"` |
| Target Method 返回   | `"SUCCESS"`          |
| Main 最终接收到      | `"FAILED"`           |

------

**作者为什么要展示这个例子？**

作者希望你理解 Aspect 拥有多大的控制能力，同时也提醒我们它可能带来的问题。

假设未来你在 Debug 一个 Application。

你打开 `CommentService`，看到：

```
public String publishComment(Comment comment) {
    return "SUCCESS";
}
```

但是运行之后却得到：

```
FAILED
```

你可能会非常疑惑。

因为从 `CommentService` 本身的代码完全看不出原因。

这就是 AOP 的一个潜在缺点。

**AOP 可以降低 Code Duplication，但也可能让实际的 Execution Flow 变得不明显。**

因此应该谨慎使用 Aspect，尤其是涉及改变 Business Logic 的行为。

**比较适合使用 AOP 的场景**

| 场景                   | Aspect 的职责                 |
| ---------------------- | ----------------------------- |
| Logging                | 记录 Method Execution         |
| Performance Monitoring | 计算执行时间                  |
| Transaction Management | 管理 Commit 和 Rollback       |
| Authorization          | 检查访问权限                  |
| Caching                | 避免重复计算或 Database Query |
| Auditing               | 记录重要操作                  |

通常应该尽量避免将核心 Business Rules 隐藏在 Aspect 中。

另外，实际项目进行 Logging 时，也应该避免直接记录 Password、Token 等敏感 Arguments。

------

### **6.2.3 Intercepting annotated methods**

目前我们通过 Pointcut Expression 来选择需要被拦截的 Method。

```
@Around("execution(* services.*.*(..))")
```

但现在出现了一个新需求。

假设我们有以下三个 Method。

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {}

    public void deleteComment(Comment comment) {}

    public void editComment(Comment comment) {}
}
```

我们只想记录删除 Comment 的操作。

因为删除属于重要操作，需要保留 Audit Log。

你当然可以这样写：

```
@Around(
    "execution(* services.CommentService.deleteComment(..))"
)
```

但是如果系统中有几十个不同的 Method 都需要 Logging，而且它们分布在不同的 Package 和 Class 呢？

难道我们要不断修改 Pointcut Expression 吗？

作者提出了另一种更加灵活的方法。

**使用 Custom Annotation 来标记需要被拦截的 Method。**

例如：

```
@ToLog
public void deleteComment(Comment comment) {

}
```

Spring 只需要寻找带有 `@ToLog` 的 Method，然后为它应用 LoggingAspect。

------

**Step 1 — 创建 Custom Annotation**

```
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface ToLog {

}
```

这是 Java SE 提供的功能。

Spring 只是利用了 Java Annotation 所提供的 Metadata。

我们逐行理解。

**@interface**

```
public @interface ToLog {

}
```

Java 使用 `@interface` 来定义一个 Annotation Type。

例如：

```
public @interface ToLog {}
```

定义之后就可以这样使用：

```
@ToLog
public void deleteComment() {

}
```

由于这个 Annotation 没有任何 Attribute，它也被称为 Marker Annotation。

它的作用是标记某个 Method 具有特定的意义。

------

**@Retention**

```
@Retention(RetentionPolicy.RUNTIME)
```

Retention 决定 Annotation 会被保留到什么时候。

Java 提供三种 Retention Policy。

| Retention Policy | Source Code | .class File | Runtime Reflection |
| ---------------- | ----------- | ----------- | ------------------ |
| `SOURCE`         | ✅           | ❌           | ❌                  |
| `CLASS`          | ✅           | ✅           | ❌                  |
| `RUNTIME`        | ✅           | ✅           | ✅                  |

例如：

```
@Override
```

主要是给 Compiler 使用，所以它采用 `SOURCE`。

而我们的 `@ToLog` 需要在 Application 运行时被 Spring 识别，所以需要：

```
@Retention(RetentionPolicy.RUNTIME)
```

如果没有指定 `@Retention`，默认是 `CLASS`，Spring 在 Runtime 就无法通过一般的 Reflection 获取这个 Annotation。

------

**@Target**

```
@Target(ElementType.METHOD)
```

决定这个 Annotation 可以用在哪里。

| ElementType   | 可以标记的位置      |
| ------------- | ------------------- |
| `TYPE`        | Class、Interface 等 |
| `METHOD`      | Method              |
| `FIELD`       | Field               |
| `PARAMETER`   | Parameter           |
| `CONSTRUCTOR` | Constructor         |

由于我们只想标记 Method，所以选择：

```
@Target(ElementType.METHOD)
```

这样下面的写法是合法的。

```
@ToLog
public void deleteComment() {

}
```

但下面的写法会产生 Compile Error。

```
@ToLog
public class CommentService {

}
```

------

**Step 2 — 标记需要 Logging 的 Method**

```
@Service
public class CommentService {

    public void publishComment(Comment comment) {
        System.out.println("Publishing comment");
    }

    @ToLog
    public void deleteComment(Comment comment) {
        System.out.println("Deleting comment");
    }

    public void editComment(Comment comment) {
        System.out.println("Editing comment");
    }
}
```

目前只有 `deleteComment()` 被标记。

但你需要注意：

**Annotation 本身只是 Metadata，它不会自动执行任何 Logging Logic。**

我们还需要告诉 Spring 应该如何处理它。

------

**Step 3 — 使用 @annotation() Pointcut**

之前的写法是：

```
@Around("execution(* services.*.*(..))")
```

现在改成：

```
@Around("@annotation(ToLog)")
```

书中使用的是简短名称。实际项目中，如果 `ToLog` 位于其他 Package，使用 Fully Qualified Class Name 会更加明确。

例如 `ToLog` 位于 `annotations` Package。

```
@Aspect
@Component
public class LoggingAspect {

    @Around("@annotation(annotations.ToLog)")
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        String methodName =
            joinPoint.getSignature().getName();

        System.out.println(
            "Before executing " + methodName
        );

        Object result = joinPoint.proceed();

        System.out.println(
            "After executing " + methodName
        );

        return result;
    }
}
```

这里的：

```
@annotation(annotations.ToLog)
```

表示匹配拥有 `@ToLog` Annotation 的 Method Execution。

------

**执行结果**

Main：

```
service.publishComment(comment);

service.deleteComment(comment);

service.editComment(comment);
```

输出：

```
Publishing comment

Before executing deleteComment
Deleting comment
After executing deleteComment

Editing comment
```

只有 `deleteComment()` 执行了 LoggingAspect。

````mermaid

flowchart TD
    A["Method Invocation"]
    B["Spring Proxy"]
    C{"Has @ToLog?"}
    D["LoggingAspect"]
    E["Target Method"]
    F["Return Result"]

    A --> B --> C
    C -->|Yes| D
    C -->|No| E
    D -->|proceed| E
    E --> F

````

上图简化了 Advice 的返回过程，重点是 Spring 如何选择需要应用 Aspect 的 Method。

------

**execution() vs @annotation()**

|                     | `execution()`               | `@annotation()`          |
| ------------------- | --------------------------- | ------------------------ |
| 匹配依据            | Method Signature 和所属位置 | Method 上的 Annotation   |
| 是否需要标记 Method | 不需要                      | 需要                     |
| 适合场景            | 大范围、统一规则            | 指定的 Method            |
| 例子                | 所有 Service 都要 Logging   | 只有重要操作需要 Logging |

两者也可以组合使用。

```
@Around(
    "execution(* services..*.*(..))"
    + " && @annotation(annotations.ToLog)"
)
```

表示必须同时满足两个条件：

- 位于 `services` 或其 Subpackage。
- Method 拥有 `@ToLog`。

------

**现在你应该能够理解 @Transactional 了**

回想一下以前可能看过的 Spring Code。

```
@Service
public class OrderService {

    @Transactional
    public void createOrder() {

        orderRepository.save();

        stockRepository.reduceStock();
    }
}
```

为什么只需要加入一个 Annotation，Spring 就能够管理 Transaction？

因为 Spring 可以利用类似的 Proxy 和 Interceptor 机制，在 Method 执行前后管理 Transaction。

下面是简化后的概念代码。

````
public Object manageTransaction(
        ProceedingJoinPoint joinPoint)
        throws Throwable {

    beginTransaction();

    try {

        Object result = joinPoint.proceed();

        commitTransaction();

        return result;

    } catch (Throwable e) {

        rollbackTransaction();

        throw e;
    }
}
````

```mermaid
flowchart TD
    A["Call createOrder()"]
    B["Spring Proxy"]
    C["Begin Transaction"]
    D["Execute createOrder()"]
    E{"Rollback required?"}
    F["Rollback"]
    G["Commit"]
    H["Propagate Exception"]
    I["Return Result"]

    A --> B --> C --> D --> E
    E -->|Yes| F --> H
    E -->|No exception| G --> I
```

实际的 Spring Transaction Management 使用 `TransactionInterceptor`，还需要考虑 Transaction Propagation、Rollback Rules 等。

例如默认情况下，`RuntimeException` 和 `Error` 通常会触发 Rollback，而 Checked Exception 默认不会。

这里主要是帮助你建立 AOP 与 `@Transactional` 之间的联系。

以后你学习以下功能时，也会发现类似的设计思想。

| Annotation       | 额外功能               |
| ---------------- | ---------------------- |
| `@Transactional` | Transaction Management |
| `@Cacheable`     | Caching                |
| `@Async`         | Asynchronous Execution |
| `@PreAuthorize`  | Authorization          |

------

### **6.2.4 Other advice annotations you can use**

到目前为止，我们一直使用：

```
@Around
```

因为它给予我们非常完整的控制能力。

但有时候我们根本不需要这么大的控制权。

例如，我只希望在 Method 执行前打印一条 Log。

如果使用 `@Around`：

```
@Around("execution(* services.*.*(..))")
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Method will execute");

    return joinPoint.proceed();
}
```

我需要手动调用 `proceed()`，还需要负责返回 Result。

万一忘记了其中一个步骤，就可能影响原本的 Application Behavior。

所以 Spring 还提供了另外四种 Advice Type。

| Annotation        | 执行时机                                |
| ----------------- | --------------------------------------- |
| `@Before`         | Target Method 执行之前                  |
| `@AfterReturning` | Target Method 正常返回之后              |
| `@AfterThrowing`  | Target Method 抛出匹配的 Exception 之后 |
| `@After`          | 无论正常返回还是抛出 Exception          |
| `@Around`         | 包围整个 Method Execution               |

作者建议，当功能需求允许时，优先使用能够完成任务、控制范围最小的 Advice Type。

------

**@Before**

在 Target Method 执行之前运行。

```
@Before("execution(* services.*.*(..))")
public void logBefore() {

    System.out.println("Method will execute");
}
```

Target Method：

```
public void publishComment(Comment comment) {

    System.out.println("Publishing comment");
}
```

输出：

```
Method will execute
Publishing comment
```

注意这里不需要：

```
joinPoint.proceed();
```

Spring 会负责继续执行后续调用。

如果需要获取 Method 信息，可以使用 `JoinPoint`。

```
@Before("execution(* services.*.*(..))")
public void logBefore(JoinPoint joinPoint) {

    String methodName =
        joinPoint.getSignature().getName();

    System.out.println("Executing " + methodName);
}
```

`@Before` 也可以通过抛出 Exception 阻止后续执行，但不能像 `@Around` 那样直接选择跳过 Method 并提供一个替代的正常返回值。

------

**@AfterReturning**

在 Target Method 正常完成之后运行。

这是书中最后一个主要的代码示例。

```
@AfterReturning(
    value = "@annotation(annotations.ToLog)",
    returning = "returnedValue"
)
public void log(Object returnedValue) {

    System.out.println(
        "Method returned " + returnedValue
    );
}
```

Target Method：

```
@ToLog
public String publishComment(Comment comment) {

    System.out.println("Publishing comment");

    return "SUCCESS";
}
```

输出：

```
Publishing comment
Method returned SUCCESS
```

**returning 是什么？**

```
returning = "returnedValue"
```

告诉 Spring，将 Target Method 的 Return Value 绑定到 Advice 中名为 `returnedValue` 的 Parameter。

```
public void log(Object returnedValue)
```

两者名称需要对应。

```
@AfterReturning(
    value = "execution(* services.*.*(..))",
    returning = "result"
)
public void log(Object result) {

}
```

如果你只想知道 Method 成功执行，无需获取 Return Value，也可以简写为：

```
@AfterReturning("execution(* services.*.*(..))")
public void logSuccess() {

    System.out.println("Method completed successfully");
}
```

**能否修改 Return Value？**

`@AfterReturning` 无法通过自己的 Return Statement 替换 Target Method 返回给 Caller 的值。

如果 Result 是一个 Mutable Object，你可以修改该 Object 内部的状态，但如果希望完全替换 Return Value，就应该使用 `@Around`。

另外，`@AfterReturning` 中的 Returning 指的是正常返回。

即使 Target Method 返回：

```
return "FAILED";
```

只要没有抛出 Exception，`@AfterReturning` 仍然会执行。

Spring 并不知道 `"FAILED"` 在你的 Business Logic 中代表失败。

------

**@AfterThrowing**

只有当 Method 抛出匹配的 Exception 时才执行。

```
@AfterThrowing(
    value = "execution(* services.*.*(..))",
    throwing = "exception"
)
public void logError(Throwable exception) {

    System.out.println(
        "Error: " + exception.getMessage()
    );
}
```

Target Method：

```
public void publishComment(Comment comment) {

    throw new RuntimeException("Invalid comment");
}
```

输出：

```
Error: Invalid comment
```

之后 Exception 仍然会继续传播给 Caller。

`@AfterThrowing` 适合用于：

- Error Logging
- Error Monitoring
- Failure Notification

它不会自动吞掉原本的 Exception。

如果 Target Method 在内部已经 Catch 了 Exception，并正常返回，那么 `@AfterThrowing` 也不会被触发。

------

**@After**

无论 Method 正常完成还是抛出 Exception，都会执行。

```
@After("execution(* services.*.*(..))")
public void logAfter() {

    System.out.println("Method execution finished");
}
```

可以将它理解成 Java SE 中的 `finally`。

```
try {

    targetMethod();

} finally {

    System.out.println("Method execution finished");
}
```

**正常执行**

```
Publishing comment
Method execution finished
```

**发生 Exception**

```
Method execution finished
Exception: Invalid comment
```

典型用途包括 Cleanup 和结束记录等操作。

------

**@Around**

最后回到我们已经学习过的 `@Around`。

```
@Around("execution(* services.*.*(..))")
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Before");

    try {

        Object result = joinPoint.proceed();

        System.out.println("After Returning");

        return result;

    } catch (Throwable e) {

        System.out.println("After Throwing");

        throw e;

    } finally {

        System.out.println("After");
    }
}
```

通过这一段代码，你可以理解其他四种 Advice 的执行时机。

| Java Code 所处位置       | 对应 Advice       |
| ------------------------ | ----------------- |
| `proceed()` 之前         | `@Before`         |
| `proceed()` 正常返回之后 | `@AfterReturning` |
| `catch`                  | `@AfterThrowing`  |
| `finally`                | `@After`          |
| 整体控制过程             | `@Around`         |

这也解释了为什么 `@Around` 是功能最强大的 Advice Type。

------

### **6.2.5 JoinPoint vs ProceedingJoinPoint**

你可能已经注意到，前面有时候使用：

```
JoinPoint
```

有时候使用：

```
ProceedingJoinPoint
```

它们其实存在 Inheritance Relationship。

```
public interface ProceedingJoinPoint
        extends JoinPoint {

    Object proceed() throws Throwable;

    Object proceed(Object[] args) throws Throwable;
}
```

简化理解：

````mermaid

flowchart TD
    A["JoinPoint"]
    B["ProceedingJoinPoint"]
    C["getArgs()"]
    D["getSignature()"]
    E["getTarget()"]
    F["proceed()"]
    G["proceed(Object[] args)"]

    A --> C
    A --> D
    A --> E
    B -->|extends| A
    B --> F
    B --> G

````

| 功能                      | JoinPoint | ProceedingJoinPoint |
| ------------------------- | --------- | ------------------- |
| 获取 Method Name          | ✅         | ✅                   |
| 获取 Arguments            | ✅         | ✅                   |
| 获取 Target Object        | ✅         | ✅                   |
| 获取 Proxy Object         | ✅         | ✅                   |
| 调用 `proceed()`          | ❌         | ✅                   |
| 替换 Arguments 后继续执行 | ❌         | ✅                   |
| 控制是否继续执行          | ❌         | ✅                   |

所以：

```
@Before(...)
public void before(JoinPoint joinPoint)
```

而：

```
@Around(...)
public Object around(ProceedingJoinPoint joinPoint)
```

只有 Around Advice 需要承担继续执行调用的责任。

------

### **6.2.6 五种 Advice 的执行流程**

假设在同一个 Aspect 中，我们为同一个 Method 配置了这五种 Advice，每种各一个。

在书中使用的 Spring 5.2.8 下，可以这样理解它们的嵌套顺序。

````mermaid

flowchart TD
    A["Caller"]
    B["@Around - Before proceed()"]
    C["@Before"]
    D["Target Method"]
    E{"Normal Return?"}
    F["@AfterReturning"]
    G["@AfterThrowing"]
    H["@After"]
    I["@Around - Normal Return"]
    J["@Around - Exception Handling"]
    K["Return Result"]
    L["Propagate Exception"]

    A --> B --> C --> D --> E
    E -->|Yes| F --> H
    E -->|No| G --> H
    H -->|Normal path| I --> K
    H -->|Exception path| J --> L

````

这里假设各个 Advice 本身都没有另外抛出 Exception，且 Around Advice 正常调用一次 `proceed()`，并保留原本的结果或 Exception。

如果涉及多个 Aspect，执行顺序还需要考虑下一节的 Aspect Execution Chain 和 `@Order`。

------

**五种 Advice 完整比较**

| 功能                  | @Before | @AfterReturning | @AfterThrowing | @After | @Around |
| --------------------- | ------- | --------------- | -------------- | ------ | ------- |
| 执行前运行            | ✅       | ❌               | ❌              | ❌      | ✅       |
| 正常返回后运行        | ❌       | ✅               | ❌              | ✅      | ✅       |
| 抛出 Exception 后运行 | ❌       | ❌               | ✅              | ✅      | ✅       |
| 获取 Return Value     | ❌       | ✅               | ❌              | ❌      | ✅       |
| 获取抛出的 Exception  | ❌       | ❌               | ✅              | ❌      | ✅       |
| 替换调用 Arguments    | ❌       | ❌               | ❌              | ❌      | ✅       |
| 替换 Return Value     | ❌       | ❌               | ❌              | ❌      | ✅       |
| 手动调用 `proceed()`  | ❌       | ❌               | ❌              | ❌      | ✅       |

------

### **6.2.7 实际开发例子：计算 Method Execution Time**

现在假设你正在开发一个 Java Backend Application。

某天你发现 API Response 很慢，希望知道每个 Service Method 花费了多少时间。

你应该选择哪一种 Advice？

答案是 `@Around`。

因为我们需要在 Method 执行前记录开始时间，执行后记录结束时间。

```
@Aspect
@Component
public class PerformanceAspect {

    @Around("execution(* services..*.*(..))")
    public Object measureTime(
            ProceedingJoinPoint joinPoint)
            throws Throwable {

        long start = System.nanoTime();

        try {

            return joinPoint.proceed();

        } finally {

            long end = System.nanoTime();

            double durationMs =
                (end - start) / 1_000_000.0;

            String methodName =
                joinPoint.getSignature().toShortString();

            System.out.printf(
                "%s took %.2f ms%n",
                methodName,
                durationMs
            );
        }
    }
}
```

假设执行：

```
userService.login();

orderService.createOrder();

commentService.publishComment(comment);
```

可能得到以下输出：

```
UserService.login() took 12.35 ms

OrderService.createOrder() took 253.62 ms

CommentService.publishComment(..) took 8.21 ms
```

**为什么这里使用 try-finally？**

如果写成：

```
long start = System.nanoTime();

Object result = joinPoint.proceed();

long end = System.nanoTime();

return result;
```

一旦 Target Method 抛出 Exception，后面的时间记录就不会执行。

使用 `finally` 可以让我们在正常完成和发生 Exception 时都记录执行时间，同时保留原本的 Return Value 和 Exception。

这是一个非常典型的 AOP Application。

------

### **6.2.8 使用 Spring AOP 时容易犯的错误**

这部分是对书中内容的补充，也是之后使用 Spring Boot 时非常容易遇到的问题。

**忘记注册 Aspect Bean**

错误：

```
@Aspect
public class LoggingAspect {

}
```

如果没有其他注册方式，Spring Context 中就不会存在这个 Aspect Bean。

正确：

```
@Aspect
@Component
public class LoggingAspect {

}
```

并确保 Component Scan 能够扫描到它。

------

**自己使用 new 创建 Target Object**

```
CommentService service = new CommentService();

service.publishComment(comment);
```

这种情况下，Object 没有经过 Spring 的 Bean Management 和 Proxy 创建过程。

因此 Spring AOP 不会生效。

应该通过 Spring 获取：

```
CommentService service =
    context.getBean(CommentService.class);
```

或者使用 Constructor Injection。

------

**忘记调用 proceed()**

```
@Around("execution(* services.*.*(..))")
public Object log(ProceedingJoinPoint joinPoint) {

    System.out.println("Logging");

    return null;
}
```

Target Method 根本不会被执行。

------

**忘记返回原本的 Result**

```
@Around("execution(* services.*.*(..))")
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    joinPoint.proceed();

    return null;
}
```

Target Method 虽然执行了，但是原本的 Return Value 被丢弃了。

通常应该写成：

```
Object result = joinPoint.proceed();

return result;
```

------

**Self-invocation**

这是非常重要的一个问题，尤其是在以后学习 `@Transactional` 时。

```
@Service
public class CommentService {

    public void processComment() {

        this.deleteComment();
    }

    @ToLog
    public void deleteComment() {

        System.out.println("Deleting comment");
    }
}
```

假设外部调用：

```
service.processComment();
```

`deleteComment()` 的 LoggingAspect 会执行吗？

**在普通 Spring Proxy-based AOP 中，不会。**

因为：

```
this.deleteComment();
```

是 Target Object 内部直接调用自己的 Method，没有重新经过 Spring Proxy。

````mermaid

flowchart TD
    A["External Caller"]
    B["Spring Proxy"]
    C["processComment()"]
    D["this.deleteComment()"]
    E["LoggingAspect"]

    A --> B
    B --> C
    C -->|Direct internal call| D
    B -.->|External call to deleteComment| E
    E --> D

````

如果直接从外部调用：

```
service.deleteComment();
```

就会经过 Proxy，Aspect 才有机会生效。

这也是为什么理解 6.1 的 Proxy 原理非常重要。

------

### **6.2.9 总结**

**整节的知识结构**

````mermaid

flowchart TD
    A["6.2 Implementing Aspects with Spring AOP"]

    A --> B["6.2.1 Simple Aspect"]
    A --> C["6.2.2 Arguments and Return Value"]
    A --> D["6.2.3 Annotated Methods"]
    A --> E["6.2.4 Advice Types"]

    B --> B1["@EnableAspectJAutoProxy"]
    B1 --> B2["@Aspect + Bean Registration"]
    B2 --> B3["Advice + Pointcut"]
    B3 --> B4["proceed()"]

    C --> C1["getArgs()"]
    C1 --> C2["proceed(newArguments)"]
    C2 --> C3["Return Result"]

    D --> D1["Custom Annotation"]
    D1 --> D2["@Retention and @Target"]
    D2 --> D3["@annotation()"]

    E --> E1["@Before"]
    E --> E2["@AfterReturning"]
    E --> E3["@AfterThrowing"]
    E --> E4["@After"]
    E --> E5["@Around"]

````

**最重要的一段代码**

如果这一节只能记住一段代码，我希望你记住以下这段，并且理解每一行存在的原因。

```
@Aspect
@Component
public class LoggingAspect {

    @Around("execution(* services..*.*(..))")
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        // Before Logic

        Object result = joinPoint.proceed();

        // After Returning Logic

        return result;
    }
}
```

| Code                      | 解决的问题                                   |
| ------------------------- | -------------------------------------------- |
| `@EnableAspectJAutoProxy` | 如何在本例的 Spring Configuration 启用 AOP？ |
| `@Aspect`                 | 哪个 Class 定义了 Aspect？                   |
| `@Component`              | 如何让 Spring 管理这个 Aspect？              |
| `@Around`                 | 什么时候以及如何执行额外逻辑？               |
| `execution(...)`          | 哪些 Method 需要被拦截？                     |
| `ProceedingJoinPoint`     | 如何访问和控制当前 Method Invocation？       |
| `proceed()`               | 如何继续执行原本的调用？                     |
| `return result`           | 如何将结果传递回 Caller？                    |
| `throws Throwable`        | 如何保留原本的 Exception Propagation？       |

**与前面 Chapter 的联系**

学到这里，你应该能够慢慢看到 Spring 各个功能之间的关系。

| Chapter   | 学习的概念                  | 在 AOP 中的作用                                   |
| --------- | --------------------------- | ------------------------------------------------- |
| Chapter 2 | Spring Context、Bean        | Spring 必须能够管理相关 Object                    |
| Chapter 3 | Dependency Injection        | Spring 可以将 Proxy 注入其他 Bean                 |
| Chapter 4 | Abstraction、Responsibility | 将 Cross-cutting Concern 从 Business Logic 中抽离 |
| Chapter 5 | Bean Life Cycle             | Spring 可以在 Bean 创建过程中生成 Proxy           |
| Chapter 6 | AOP                         | Spring 可以控制经过 Proxy 的 Method Invocation    |

**IoC 让 Spring 管理 Object 的创建，DI 让 Spring 管理 Object 之间的依赖关系，而 AOP 进一步让 Spring 能够介入 Object 的 Method Execution。**

这三个概念结合起来，就是 Spring Framework 许多高级功能的基础。

## **6.3 The aspect execution chain**

在 6.1 和 6.2，我们已经学习了 Spring AOP 的基本工作原理，以及如何使用 `@Aspect`、`@Around`、`@Before` 等 annotation 来实现 aspect。

但是，之前的例子都有一个共同点，就是只有**一个 aspect intercept 一个 method**。

在真实的 enterprise application 中，一个 method 往往需要同时被多个 aspect intercept。

那么问题就来了：

- 多个 aspect 同时 intercept 一个 method，谁先执行？
- 执行顺序会影响程序的结果吗？
- Spring 如何决定执行顺序？
- 我们能不能自己控制执行顺序？
- 当存在多个 aspect 时，`joinPoint.proceed()` 到底调用了谁？

这就是 Section 6.3 要解决的问题。

------

### **6.3.1 为什么会需要多个 aspect？**

假设你正在开发 PasarPixel 的 backend，里面有一个发布商品的 method。

```
@Service
public class ProductService {

    public void publishProduct(Product product) {
        productRepository.save(product);
    }
}
```

随着系统越来越复杂，你可能需要增加以下功能。

| Functionality          | Responsibility                   |
| ---------------------- | -------------------------------- |
| Logging                | 记录谁调用了这个 method          |
| Security               | 检查用户是否有权限发布商品       |
| Transaction Management | 确保 database operation 的完整性 |
| Performance Monitoring | 计算 method 的执行时间           |
| Business Logic         | 将商品保存到 database            |

如果全部写在一起，代码可能变成这样：

```
public void publishProduct(Product product) {

    // Logging
    logger.info("Publishing product");

    // Security
    checkPermission();

    // Performance Monitoring
    long start = System.currentTimeMillis();

    // Transaction Management
    beginTransaction();

    // Business Logic
    productRepository.save(product);

    // Transaction Management
    commitTransaction();

    // Performance Monitoring
    long end = System.currentTimeMillis();

    logger.info("Execution time: " + (end - start));
}
```

这里为了方便理解，省略了 exception handling 和 rollback。

你会发现，真正属于 `publishProduct()` 的 Business Logic 只有一行。

```
productRepository.save(product);
```

其他都是我们在 6.1 学习过的 **Cross-cutting Concerns**。

因此，我们可以利用 Spring AOP 将这些不同的 responsibility 分离出来。

```mermaid
flowchart TD
    A[LoggingAspect] --> E[ProductService]
    B[SecurityAspect] --> E
    C[TransactionAspect] --> E
    D[PerformanceAspect] --> E

    E --> F["publishProduct()"]
```

现在，每一个 aspect 都有自己的 responsibility。

但是，这些 aspect 都需要 intercept 同一个 method。

Spring 应该如何安排它们的执行顺序呢？

------

### **6.3.2 什么是 Aspect Execution Chain？**

我们先回顾一下 6.1 学习过的 Spring AOP 工作原理。

**只有一个 aspect 的情况**

假设我们只有一个 `LoggingAspect`。

```mermaid
sequenceDiagram
    participant M as Main
    participant P as Proxy
    participant L as LoggingAspect
    participant C as CommentService

    M->>P: publishComment()
    P->>L: log()
    L->>L: Before logic
    L->>C: proceed()
    C-->>L: SUCCESS
    L->>L: After logic
    L-->>P: SUCCESS
    P-->>M: SUCCESS
```

对应的代码：

```
@Around("@annotation(ToLog)")
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Before");

    Object result = joinPoint.proceed();

    System.out.println("After");

    return result;
}
```

在这个例子中，因为只有一个 aspect，所以当我们调用：

```
joinPoint.proceed();
```

接下来就会执行真正的 `publishComment()`。

因此，你之前可能形成了这样的理解：

> `proceed()` 就是调用原本被 intercept 的 method。

这个理解在之前的例子中是成立的，但还不够完整。

------

**当存在多个 aspect 时**

现在假设我们有两个 aspect。

| Aspect           | Responsibility         |
| ---------------- | ---------------------- |
| `LoggingAspect`  | 记录 method 的执行情况 |
| `SecurityAspect` | 检查调用者是否拥有权限 |

它们同时 intercept `publishComment()`。

假设 Spring 安排的执行顺序是：

1. `LoggingAspect`
2. `SecurityAspect`
3. `CommentService`

那么整个执行过程就会变成：

```mermaid
sequenceDiagram
    participant M as Main
    participant P as Proxy
    participant L as LoggingAspect
    participant S as SecurityAspect
    participant C as CommentService

    M->>P: publishComment()
    P->>L: log()

    L->>L: Logging Before
    L->>S: proceed()

    S->>S: Security Before
    S->>C: proceed()

    C->>C: Business Logic
    C-->>S: SUCCESS

    S->>S: Security After
    S-->>L: SUCCESS

    L->>L: Logging After
    L-->>P: SUCCESS

    P-->>M: SUCCESS
```

这种多个 aspect 按照一定顺序，逐个将 execution 传递下去的结构，就叫作 **Aspect Execution Chain**。

之所以叫作 Chain，是因为每一个 aspect 都可以将 execution 传递给下一个环节。

------

### **6.3.3 重新理解 joinPoint.proceed()**

**这是我认为整个 6.3 最重要的知识点。**

当我们调用：

```
joinPoint.proceed();
```

它更准确的意思是：

> 继续执行当前 Aspect Execution Chain 中的下一个环节。

下一个环节可能是：

- 下一个 aspect 的 advice。
- 真正被 intercept 的 method。

```mermaid
flowchart TD
    A["joinPoint.proceed()"]
    B{"还有下一个匹配的 interceptor 吗？"}
    C[执行下一个 interceptor]
    D[执行 Target Method]

    A --> B
    B -->|Yes| C
    B -->|No| D
```

假设存在三个 `@Around` aspect。

```mermaid
flowchart TD
    A[LoggingAspect]
    B[SecurityAspect]
    C[PerformanceAspect]
    D["publishComment()"]

    A -->|"proceed()"| B
    B -->|"proceed()"| C
    C -->|"proceed()"| D
```

虽然三个 aspect 都调用了相同的 `proceed()`，但是它们接下来执行的对象却不同。

| 调用 `proceed()` 的位置 | 接下来执行        |
| ----------------------- | ----------------- |
| LoggingAspect           | SecurityAspect    |
| SecurityAspect          | PerformanceAspect |
| PerformanceAspect       | publishComment()  |

这也是为什么 Spring 使用 `proceed` 这个名字。

英文的 proceed 有继续进行、继续往下执行的意思。

它表达的是继续当前 execution 的语义。

------

### **6.3.4 为什么 Aspect Execution Order 很重要？**

对应书中的 **Figure 6.14，Page 145**。

作者在这里提出了一个非常实际的问题。

假设我们的 application 有以下两个要求：

- `SecurityAspect` 负责阻止没有权限的用户发表评论。
- `LoggingAspect` 负责记录所有发表评论的尝试，包括没有权限的用户。

现在有两种可能的排列方式。

------

**Case 1 — SecurityAspect 先执行**

```mermaid
flowchart TD
    A[Main]
    B[SecurityAspect]
    C{Has Permission?}
    D[LoggingAspect]
    E["publishComment()"]
    F[Access Denied]

    A --> B
    B --> C
    C -->|Yes| D
    C -->|No| F
    D --> E
```

假设 `SecurityAspect` 的代码如下：

```
@Around("@annotation(ToLog)")
public Object secure(ProceedingJoinPoint joinPoint)
        throws Throwable {

    if (!hasPermission()) {
        throw new SecurityException("Access denied");
    }

    return joinPoint.proceed();
}
```

**当用户有权限时**

执行顺序如下：

1. SecurityAspect
2. LoggingAspect
3. publishComment()

一切正常。

**当用户没有权限时**

程序执行到：

```
throw new SecurityException("Access denied");
```

便会抛出 exception。

由于没有执行：

```
joinPoint.proceed();
```

后面的 `LoggingAspect` 和 `publishComment()` 都不会执行。

这就产生了一个问题。

**有人尝试执行没有权限的操作，但是 LoggingAspect 完全不知道这件事情发生过。**

如果我们需要记录所有未经授权的访问尝试，这个执行顺序就不符合需求。

------

**Case 2 — LoggingAspect 先执行**

现在我们交换两个 aspect 的位置。

```mermaid
flowchart TD
    A[Main]
    B[LoggingAspect]
    C[SecurityAspect]
    D{Has Permission?}
    E["publishComment()"]
    F[Access Denied]

    A --> B
    B --> C
    C --> D
    D -->|Yes| E
    D -->|No| F
```

这一次，即使用户没有权限，`LoggingAspect` 也已经开始执行了。

执行过程：

1. LoggingAspect 记录有人尝试发表评论。
2. SecurityAspect 检查权限。
3. SecurityAspect 发现用户没有权限。
4. SecurityAspect 抛出 exception。
5. publishComment() 不会执行。
6. Exception 传回 LoggingAspect。

这样我们就有机会记录这次失败的访问。

**两种顺序的比较**

| 情况                                       | Security 先执行 | Logging 先执行 |
| ------------------------------------------ | --------------- | -------------- |
| 有权限的调用被记录                         | ✅               | ✅              |
| 没有权限的调用尝试被记录                   | ❌               | ✅              |
| 有权限的用户可以发表评论                   | ✅               | ✅              |
| 没有权限的用户可以发表评论                 | ❌               | ❌              |
| Logging 可以捕获 Security 抛出的 exception | ❌               | ✅              |

你会发现，我们甚至没有修改任何 Business Logic，仅仅改变 aspect 的顺序，就改变了 application 的行为。

这就是为什么 Aspect Execution Order 非常重要。

至于哪一种顺序更好，则取决于 application requirements。如果只希望记录通过权限检查的调用，Security 先执行也完全合理。

------

### **6.3.5 实现多个 aspect — sq-ch6-ex6**

对应书中的 Page 146–148，Listing 6.12–6.15。

作者接下来通过一个实际的 Spring project 演示 Aspect Execution Chain。

这个 project 的结构可以理解为：

```
src/main/java
├── annotations
│   └── ToLog.java
├── aspects
│   ├── LoggingAspect.java
│   └── SecurityAspect.java
├── config
│   └── ProjectConfig.java
├── model
│   └── Comment.java
├── services
│   └── CommentService.java
└── main
    └── Main.java
```

我们逐个来看。

**定义 Custom Annotation**

沿用 6.2 学习过的 `@ToLog`。

```
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
public @interface ToLog {
}
```

它的作用是标记哪些 method 需要被 intercept。

| Annotation                            | Meaning                            |
| ------------------------------------- | ---------------------------------- |
| `@Retention(RetentionPolicy.RUNTIME)` | 允许在 runtime 读取这个 annotation |
| `@Target(ElementType.METHOD)`         | 限制 annotation 只能用于 method    |

需要记住，`@ToLog` 本身没有执行任何 Logging Logic。

它只是一个标记，供 pointcut 匹配。

------

**CommentService**

对应 Listing 6.14。

```
@Service
public class CommentService {

    private Logger logger =
        Logger.getLogger(CommentService.class.getName());

    @ToLog
    public String publishComment(Comment comment) {

        logger.info("Publishing comment:" + comment.getText());

        return "SUCCESS";
    }
}
```

这个 method 的工作非常简单：

1. 打印 comment 内容。
2. 返回 `"SUCCESS"`。

注意 `@ToLog`。

```
@ToLog
public String publishComment(Comment comment)
```

等一下两个 aspect 都会通过这个 annotation 找到同一个 method。

------

**LoggingAspect**

对应 Listing 6.12。

```
@Aspect
public class LoggingAspect {

    private Logger logger =
        Logger.getLogger(LoggingAspect.class.getName());

    @Around("@annotation(ToLog)")
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        logger.info(
            "Logging Aspect: Calling the intercepted method"
        );

        Object returnedValue = joinPoint.proceed();

        logger.info(
            "Logging Aspect: Method executed and returned "
            + returnedValue
        );

        return returnedValue;
    }
}
```

我们可以将它分成三个部分。

**Part 1 — Before Logic**

```
logger.info(
    "Logging Aspect: Calling the intercepted method"
);
```

记录即将开始的调用。

**Part 2 — Proceed**

```
Object returnedValue = joinPoint.proceed();
```

将 execution 传递给下一个环节，并等待它返回结果。

**Part 3 — After Logic**

```
logger.info(
    "Logging Aspect: Method executed and returned "
    + returnedValue
);

return returnedValue;
```

记录返回结果，并将结果继续返回给上一层。

这里的 After Logic 在正常返回时才会执行。

------

**SecurityAspect**

对应 Listing 6.13。

```
@Aspect
public class SecurityAspect {

    private Logger logger =
        Logger.getLogger(SecurityAspect.class.getName());

    @Around("@annotation(ToLog)")
    public Object secure(ProceedingJoinPoint joinPoint)
            throws Throwable {

        logger.info(
            "Security Aspect: Calling the intercepted method"
        );

        Object returnedValue = joinPoint.proceed();

        logger.info(
            "Security Aspect: Method executed and returned "
            + returnedValue
        );

        return returnedValue;
    }
}
```

你可能会觉得奇怪。

为什么 `SecurityAspect` 和 `LoggingAspect` 的代码几乎完全相同？真正的 Security Logic 在哪里？

因为作者在这里故意省略了真正的权限检查。

这一节主要是为了让你观察 Aspect Execution Chain 的执行顺序，所以作者只使用 `logger.info()` 来表示程序执行到了哪里。

**重点观察两个 aspect 的 Pointcut**

LoggingAspect：

```
@Around("@annotation(ToLog)")
```

SecurityAspect：

```
@Around("@annotation(ToLog)")
```

它们使用了完全相同的 pointcut expression。

而我们的 method 刚好拥有：

```
@ToLog
public String publishComment(Comment comment)
```

因此两个 aspect 都会匹配这个 method。

```mermaid
flowchart TD
    A[LoggingAspect]
    B[SecurityAspect]

    C["@annotation(ToLog)"]
    D["@annotation(ToLog)"]

    E["@ToLog"]
    F["publishComment()"]

    A --> C
    B --> D

    C -->|Matches| E
    D -->|Matches| E

    E --> F
```

这里也说明了一点：

**一个 method 可以匹配多个 pointcut，一个 annotation 也可以被多个 aspect 使用。**

当然，在实际开发中，你也可以分别使用 `@ToLog` 和 `@Secured` 等不同的 annotation。只要两个 pointcut 都匹配同一个 method，就可能形成同一条 execution chain。

------

**ProjectConfig**

对应 Listing 6.15。

```
@Configuration
@ComponentScan(basePackages = "services")
@EnableAspectJAutoProxy
public class ProjectConfig {

    @Bean
    public LoggingAspect loggingAspect() {
        return new LoggingAspect();
    }

    @Bean
    public SecurityAspect securityAspect() {
        return new SecurityAspect();
    }
}
```

这里都是之前几个 Chapter 学习过的知识。

| Annotation                | Responsibility                              |
| ------------------------- | ------------------------------------------- |
| `@Configuration`          | 声明这是一个 configuration class            |
| `@ComponentScan`          | 寻找 services package 下的 Spring component |
| `@EnableAspectJAutoProxy` | 启用 Spring AOP 的自动 proxy 机制           |
| `@Bean`                   | 将两个 aspect 注册到 Spring context         |

需要特别注意：

```
@Aspect
```

本身并不会自动将这个 class 注册为 Spring bean。

所以作者使用 `@Bean` 注册这两个 aspect。

当然，你也可以使用之前学习过的 stereotype annotation：

```
@Aspect
@Component
public class LoggingAspect {
}
```

前提是 `@ComponentScan` 包含对应的 package。

------

**Main**

为了串联整个例子，我们可以使用以下 Main。

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        CommentService service =
            context.getBean(CommentService.class);

        Comment comment = new Comment();

        comment.setText("Demo comment");

        service.publishComment(comment);

        context.close();
    }
}
```

还记得 6.1 的知识吗？

```
CommentService service =
    context.getBean(CommentService.class);
```

这里获得的是经过 Spring AOP 处理的 proxy。

所以当你调用：

```
service.publishComment(comment);
```

execution 会先进入 proxy，然后由 proxy 启动对应的 interceptor chain。

------

### **6.3.6 分析实际执行过程**

对应书中的 **Figure 6.15，Page 148**。

作者第一次运行程序时，获得了以下输出。为了方便阅读，我省略了 timestamp 等信息。

```
Logging Aspect: Calling the intercepted method
Security Aspect: Calling the intercepted method
Publishing comment:Demo comment
Security Aspect: Method executed and returned SUCCESS
Logging Aspect: Method executed and returned SUCCESS
```

仔细观察，你会发现执行顺序具有对称性。

```
Logging Before
    Security Before
        Business Logic
    Security After
Logging After
```

为什么会这样？

为什么先执行 Logging Before，却是最后才执行 Logging After？

要理解这个问题，我们需要回到 Java SE 学习过的 Method Call Stack。

------

**Step 1 — Main 调用 publishComment()**

```
service.publishComment(comment);
```

Proxy 收到调用，并找到与这个 method 匹配的 advice。

假设这一次 Spring 安排 LoggingAspect 先执行。

------

**Step 2 — 进入 LoggingAspect**

```
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    logger.info("Logging Before");  // 执行

    Object result = joinPoint.proceed(); // 等待

    logger.info("Logging After");

    return result;
}
```

Console：

```
Logging Before
```

接下来执行：

```
Object result = joinPoint.proceed();
```

由于还有下一个 aspect，所以 execution 进入 `SecurityAspect`。

此时 `log()` 还没有执行完毕，它正在等待 `proceed()` 返回结果。

------

**Step 3 — 进入 SecurityAspect**

```
public Object secure(ProceedingJoinPoint joinPoint)
        throws Throwable {

    logger.info("Security Before"); // 执行

    Object result = joinPoint.proceed(); // 等待

    logger.info("Security After");

    return result;
}
```

Console：

```
Logging Before
Security Before
```

接下来又遇到了：

```
joinPoint.proceed();
```

这一次，已经没有其他匹配的 aspect 了。

因此 Spring 开始调用真正的 `publishComment()`。

------

**Step 4 — 执行真正的 Business Logic**

```
public String publishComment(Comment comment) {

    logger.info("Publishing comment:" + comment.getText());

    return "SUCCESS";
}
```

Console：

```
Logging Before
Security Before
Publishing comment:Demo comment
```

接着执行：

```
return "SUCCESS";
```

这里有一个非常重要的问题。

`"SUCCESS"` 会直接返回给 Main 吗？

不会。

因为刚刚调用它的是 `SecurityAspect` 所在的下一层 execution，所以结果会先返回到 `SecurityAspect`。

------

**Step 5 — 返回 SecurityAspect**

之前暂停的位置：

```
Object result = joinPoint.proceed();
```

现在相当于：

```
Object result = "SUCCESS";
```

继续执行剩下的代码。

```
logger.info("Security After");

return result;
```

Console：

```
Logging Before
Security Before
Publishing comment:Demo comment
Security After
```

然后 SecurityAspect 将 `"SUCCESS"` 返回给 LoggingAspect。

------

**Step 6 — 返回 LoggingAspect**

同样地：

```
Object result = joinPoint.proceed();
```

现在获得：

```
Object result = "SUCCESS";
```

继续执行：

```
logger.info("Logging After");

return result;
```

最终 Console：

```
Logging Before
Security Before
Publishing comment:Demo comment
Security After
Logging After
```

最后结果通过 Proxy 返回给 Main。

------

### **6.3.7 从 Java Method Call Stack 理解执行顺序**

其实你完全可以暂时忘记 Spring AOP，使用最普通的 Java method call 来理解这个机制。

假设我们手动编写以下代码来模拟刚才的执行过程。

```
public static void main(String[] args) {
    logging();
}
public static String logging() {

    System.out.println("Logging Before");

    String result = security();

    System.out.println("Logging After");

    return result;
}
public static String security() {

    System.out.println("Security Before");

    String result = publishComment();

    System.out.println("Security After");

    return result;
}
public static String publishComment() {

    System.out.println("Publishing comment");

    return "SUCCESS";
}
```

你应该很容易预测它的输出：

```
Logging Before
Security Before
Publishing comment
Security After
Logging After
```

执行过程完全一样。

```mermaid
flowchart TD
    A["main()"]
    B[Logging Before]
    C[Security Before]
    D["publishComment()"]
    E[Security After]
    F[Logging After]
    G["Return to main()"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
```

这就是 Java Method Call Stack 的 **LIFO（Last In, First Out）** 特性。

最后进入的 method 会最先完成并返回。

Spring AOP 帮我们自动建立了这种调用关系，所以 `LoggingAspect` 不需要知道 `SecurityAspect` 的存在。

它只需要调用：

```
joinPoint.proceed();
```

Spring 会负责找到接下来应该执行的环节。

这种设计也实现了 aspect 之间的 Loose Coupling。

------

### **6.3.8 Spring 如何决定 Aspect Execution Order？**

现在我们回到作者最初提出的问题。

为什么刚才是 LoggingAspect 先执行，而不是 SecurityAspect？

是否因为在 `ProjectConfig` 中，LoggingAspect 的 `@Bean` 写在前面？

```
@Bean
public LoggingAspect loggingAspect() {
    return new LoggingAspect();
}

@Bean
public SecurityAspect securityAspect() {
    return new SecurityAspect();
}
```

答案是：

**在没有明确指定 order 的情况下，Spring 不保证这两个 aspect 之间的执行顺序。**

不要依赖以下因素来决定执行顺序：

- Class name 的 alphabetical order。
- `@Bean` method 的声明顺序。
- Java file 的创建顺序。
- Component scanning 顺序。
- 上一次运行观察到的结果。

即使你连续运行 100 次，LoggingAspect 都先执行，也不代表 Spring 保证它永远先执行。

没有保证也不意味着每次都会随机排列。

如果你的 Business Requirements 依赖某个特定的执行顺序，你就应该明确指定它。

这时候就需要使用 `@Order`。

------

### **6.3.9 使用 @Order 控制执行顺序 — sq-ch6-ex7**

对应书中的 Page 148–149。

Spring 提供了一个 annotation：

```
import org.springframework.core.annotation.Order;
```

使用方式：

```
@Order(int value)
```

这里的数字代表相对 priority。

**数字越小，priority 越高，进入 execution chain 的时间越早。**

| Annotation    | 进入顺序 |
| ------------- | -------- |
| `@Order(-1)`  | 第一个   |
| `@Order(0)`   | 第二个   |
| `@Order(1)`   | 第三个   |
| `@Order(2)`   | 第四个   |
| `@Order(100)` | 第五个   |

数字不需要从 1 开始，也不需要连续。

例如：

```
@Order(10)
@Order(20)
@Order(30)
```

同样可以正常工作。

------

**修改 SecurityAspect**

作者希望这次 SecurityAspect 先执行。

```
@Aspect
@Order(1)
public class SecurityAspect {

    @Around("@annotation(ToLog)")
    public Object secure(ProceedingJoinPoint joinPoint)
            throws Throwable {

        System.out.println("Security Before");

        Object result = joinPoint.proceed();

        System.out.println("Security After");

        return result;
    }
}
```

**修改 LoggingAspect**

```
@Aspect
@Order(2)
public class LoggingAspect {

    @Around("@annotation(ToLog)")
    public Object log(ProceedingJoinPoint joinPoint)
            throws Throwable {

        System.out.println("Logging Before");

        Object result = joinPoint.proceed();

        System.out.println("Logging After");

        return result;
    }
}
```

现在 Spring 可以明确知道：

| Aspect         | Order | Priority |
| -------------- | ----- | -------- |
| SecurityAspect | 1     | Higher   |
| LoggingAspect  | 2     | Lower    |

因此 SecurityAspect 先执行。

------

**修改后的 Execution Chain**

对应书中的 **Figure 6.16，Page 149**。

```mermaid
sequenceDiagram
    participant M as Main
    participant P as Proxy
    participant S as SecurityAspect
    participant L as LoggingAspect
    participant C as CommentService

    M->>P: publishComment()
    P->>S: secure()

    S->>S: Security Before
    S->>L: proceed()

    L->>L: Logging Before
    L->>C: proceed()

    C->>C: Publish comment
    C-->>L: SUCCESS

    L->>L: Logging After
    L-->>S: SUCCESS

    S->>S: Security After
    S-->>P: SUCCESS
    P-->>M: SUCCESS
```

输出结果：

```
Security Before
Logging Before
Publishing comment
Logging After
Security After
```

比较修改前和修改后的执行顺序：

| Step | 修改前（作者观察到的顺序） | 修改后（使用 @Order） |
| ---- | -------------------------- | --------------------- |
| 1    | Logging Before             | Security Before       |
| 2    | Security Before            | Logging Before        |
| 3    | Business Logic             | Business Logic        |
| 4    | Security After             | Logging After         |
| 5    | Logging After              | Security After        |

注意，作者在这里将 SecurityAspect 放在前面，是为了演示如何反转执行顺序。如果希望记录所有被拒绝的调用，应该让 LoggingAspect 拥有更高的 priority。

------

### **6.3.10 深入理解 @Order 的真正含义**

很多初学者可能会误以为：

```
@Order(1)
```

代表整个 aspect 执行完毕后，才开始执行：

```
@Order(2)
```

如果是这样，输出就应该是：

```
Security Before
Security After
Logging Before
Logging After
Business Logic
```

但实际上并不会这样。

对于这里的 `@Around` advice，你可以将它想象成一层一层包裹着 Business Logic。

```mermaid
flowchart TD
    subgraph A["SecurityAspect — Order 1"]
        A1[Security Before]

        subgraph B["LoggingAspect — Order 2"]
            B1[Logging Before]

            subgraph C["PerformanceAspect — Order 3"]
                C1[Performance Before]
                D[Business Logic]
                C2[Performance After]

                C1 --> D
                D --> C2
            end

            B2[Logging After]

            B1 --> C1
            C2 --> B2
        end

        A2[Security After]

        A1 --> B1
        B2 --> A2
    end
```

假设有三个 aspect：

```
@Order(1)
SecurityAspect
@Order(2)
LoggingAspect
@Order(3)
PerformanceAspect
```

那么实际执行顺序就是：

```
Security Before                Order 1
    Logging Before             Order 2
        Performance Before     Order 3

            Business Logic

        Performance After      Order 3
    Logging After              Order 2
Security After                 Order 1
```

因此可以记住以下规则：

| Direction | Execution Order |
| --------- | --------------- |
| 进入时    | 1 → 2 → 3       |
| 返回时    | 3 → 2 → 1       |

**Priority 越高，越早进入，越晚退出。**

也就是：

> First In, Last Out.

------

### **6.3.11 Spring 内部是如何实现这条 Chain 的？**

这部分是书本之外的补充，帮助你从 implementation 的角度理解 Spring AOP。

你可能会好奇，为什么每一个 aspect 都只是调用：

```
joinPoint.proceed();
```

Spring 却知道应该调用谁？

**Spring 建立 Interceptor Chain**

当 Spring 创建 AOP proxy，并为某个 method 解析出匹配的 advice 时，可以将它的结果想象成一个有顺序的 List。

```
List<MethodInterceptor> interceptors = List.of(
    securityInterceptor,
    loggingInterceptor,
    performanceInterceptor
);
```

这里的 `MethodInterceptor` 是 Spring AOP 所使用的底层接口之一。

Spring 会将相关的 advice 组织成可以被依次调用的 interceptor。

所以从底层来看：

| 我们编写的内容    | Spring 内部执行机制             |
| ----------------- | ------------------------------- |
| `@Aspect`         | 定义 aspect                     |
| `@Around`         | 定义 advice                     |
| Pointcut          | 判断哪些 method 需要应用 advice |
| `@Order`          | 决定相对 priority               |
| Interceptor Chain | 组织匹配的 interceptor          |
| `proceed()`       | 继续执行 chain                  |

通常一个 proxy 就可以管理多个 interceptor，并不需要每增加一个 aspect 就创建一层独立的 proxy。

**proceed() 的简化实现**

Spring 内部有一个重要的 class，叫作：

```
ReflectiveMethodInvocation
```

我们可以用以下简化版代码理解它的工作方式。

```
class MethodInvocation {

    private List<MethodInterceptor> interceptors;

    private int currentIndex = -1;

    public Object proceed() throws Throwable {

        if (currentIndex == interceptors.size() - 1) {
            return invokeTargetMethod();
        }

        currentIndex++;

        MethodInterceptor next =
            interceptors.get(currentIndex);

        return next.invoke(this);
    }
}
```

这是教学用的简化实现，省略了 Spring 实际处理 dynamic method matching、invocation cloning 等细节。

假设 List 中存在以下内容：

| Index | Interceptor |
| ----- | ----------- |
| 0     | Security    |
| 1     | Logging     |
| 2     | Performance |

初始状态：

```
currentIndex = -1;
```

第一次进入 chain：

```
currentIndex = 0;
```

执行 Security。

Security 调用 `proceed()`，继续到：

```
currentIndex = 1;
```

执行 Logging。

Logging 调用 `proceed()`，继续到：

```
currentIndex = 2;
```

执行 Performance。

Performance 再调用 `proceed()`，发现已经没有下一个 interceptor，于是：

```
return invokeTargetMethod();
```

最终执行真正的 Business Logic。

这也是为什么你不需要显式编写：

```
securityAspect.secure();
loggingAspect.log();
performanceAspect.measure();
```

Spring 已经负责组织这些调用关系。

这种设计与 Software Design Pattern 中的 **Chain of Responsibility Pattern** 非常相似。

每个环节可以决定是否继续传递 execution。

------

### **6.3.12 如果某一个 aspect 没有调用 proceed() 会怎样？**

这也是理解 Aspect Execution Chain 非常重要的一部分。

假设有以下顺序：

```
LoggingAspect       @Order(1)
SecurityAspect      @Order(2)
PerformanceAspect   @Order(3)
```

现在 SecurityAspect 的实现如下：

```
@Around("@annotation(ToLog)")
public Object secure(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Checking permission");

    if (!hasPermission()) {
        return "ACCESS DENIED";
    }

    return joinPoint.proceed();
}
```

当用户没有权限时：

```mermaid
sequenceDiagram
    participant M as Main
    participant X as Proxy
    participant L as LoggingAspect
    participant S as SecurityAspect
    participant P as PerformanceAspect
    participant C as CommentService

    M->>X: publishComment()
    X->>L: log()
    L->>L: Logging Before
    L->>S: proceed()
    S->>S: Check Permission

    alt Permission Granted
        S->>P: proceed()
        P->>C: proceed()
        C-->>P: SUCCESS
        P-->>S: SUCCESS
        S-->>L: SUCCESS
    else Permission Denied
        S-->>L: ACCESS DENIED
    end

    L->>L: Logging After
    L-->>X: Return result
    X-->>M: Return result
```

执行结果：

```
Logging Before
Checking permission
Logging After
```

以下内容全部不会执行：

- PerformanceAspect
- publishComment()

但是 LoggingAspect 的 After Logic 仍然会执行，因为 SecurityAspect 正常返回了一个 String。

```
return "ACCESS DENIED";
```

这个行为通常称为 **Short-circuiting**。

也就是在 chain 中途提前结束后续 execution。

这里能返回 String，是因为原本的 `publishComment()` 返回类型就是 String。在实际开发中，返回值必须与原本 method 的 return type 兼容。

------

### **6.3.13 如果某一个 aspect 抛出 Exception 呢？**

这也是书中例子值得进一步思考的地方。

假设 SecurityAspect 使用：

```
if (!hasPermission()) {
    throw new SecurityException("Access denied");
}
```

而 LoggingAspect 仍然是：

```
@Around("@annotation(ToLog)")
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Logging Before");

    Object result = joinPoint.proceed();

    System.out.println("Logging After");

    return result;
}
```

当 SecurityAspect 抛出 exception 时，输出只有：

```
Logging Before
```

为什么没有 Logging After？

因为：

```
Object result = joinPoint.proceed();
```

在等待结果时收到了 exception，当前 method 的正常执行流程被中断了。

就像普通 Java method call 一样。

如果我们希望无论成功还是失败都能记录日志，就需要使用之前在 Java SE 学习过的 `try-catch-finally`。

```
@Around("@annotation(ToLog)")
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    System.out.println("Method started");

    try {

        Object result = joinPoint.proceed();

        System.out.println("Method succeeded");

        return result;

    } catch (Throwable e) {

        System.out.println("Method failed: " + e.getMessage());

        throw e;

    } finally {

        System.out.println("Method finished");
    }
}
```

现在，成功时：

```
Method started
Method succeeded
Method finished
```

失败时：

```
Method started
Method failed: Access denied
Method finished
```

这也可以帮助你联系 6.2 学习过的不同 advice。

| Annotation        | 执行时机                                                     |
| ----------------- | ------------------------------------------------------------ |
| `@Before`         | 进入匹配的执行环节时                                         |
| `@AfterReturning` | 正常返回时                                                   |
| `@AfterThrowing`  | 抛出匹配的 exception 时                                      |
| `@After`          | 正常返回或抛出 exception 时，类似 finally                    |
| `@Around`         | 可以自行控制前后逻辑、exception handling 和是否继续 execution |

只有已经进入的相关环节，才有机会观察到内部的返回结果或 exception。

------

### **6.3.14 实际开发中，为什么 Order 如此重要？**

除了书中的 Logging 和 Security，我们再看一个实际 Java backend 非常常见的例子。

**Performance Monitoring 和 Transaction Management**

假设我们想计算一个 database operation 的执行时间。

**Case A — PerformanceAspect 在外层**

```
Start Timer
    Begin Transaction
        Execute SQL
    Commit Transaction
Stop Timer
```

假设：

| Operation          | Time   |
| ------------------ | ------ |
| Begin Transaction  | 10 ms  |
| Execute SQL        | 100 ms |
| Commit Transaction | 20 ms  |

最终测量时间：

```
130 ms
```

**Case B — TransactionAspect 在外层**

```
Begin Transaction
    Start Timer
        Execute SQL
    Stop Timer
Commit Transaction
```

最终测量时间：

```
100 ms
```

同样的代码、同样的 database operation，仅仅改变 aspect order，测量出来的结果就不一样了。

| Order                     | 测量范围                             |
| ------------------------- | ------------------------------------ |
| Performance → Transaction | 包含 Transaction 的开销              |
| Transaction → Performance | 只包含内部 Business Logic 的执行时间 |

这也是你将来学习 Spring 的 `@Transactional`、Caching、Retry 和 Spring Security 时需要注意的问题。

------

### **6.3.15 常见疑问**

**Q1：如果两个 aspect 的 @Order 相同呢？**

```
@Order(1)
public class LoggingAspect {
}
@Order(1)
public class SecurityAspect {
}
```

Spring 不保证这两个 aspect 之间的相对执行顺序。

如果顺序很重要，就应该给它们不同的数值。

------

**Q2：如果没有指定 @Order 呢？**

在一般的 aspect ordering 中，没有指定 order、也没有通过其他机制提供 priority 的 aspect，默认具有：

```
Ordered.LOWEST_PRECEDENCE
```

其数值为：

```
Integer.MAX_VALUE
```

所以，如果一个 aspect 使用 `@Order(1)`，另一个没有指定 order，通常前者会先进入。

如果两个都没有指定，就不要依赖它们之间的相对顺序。

------

**Q3：@Order 会影响 Spring Bean 的创建顺序吗？**

不会因为这里的 `@Order` 就决定 bean 的初始化顺序。

这两个概念需要区分。

| Concept              | Responsibility                                 |
| -------------------- | ---------------------------------------------- |
| `@Order`             | 在这里控制 aspect 的 execution priority        |
| `@DependsOn`         | 声明 bean 初始化时对其他 bean 的依赖           |
| Dependency Injection | 建立 bean 之间所需要的 dependency relationship |

`@Order(1)` 并不代表这个 bean 一定是 Spring context 中第一个创建的 bean。

------

**Q4：只有 @Around 才会形成 Execution Chain 吗？**

不是。

`@Before`、`@After`、`@AfterReturning`、`@AfterThrowing` 等 advice 同样可以参与 Spring AOP 的 interceptor chain。

区别在于 `@Around` 将是否继续执行的控制权交给了 developer。

你可以主动调用：

```
joinPoint.proceed();
```

也可以选择不调用。

其他 advice 的继续执行机制主要由 Spring 内部管理。

------

**Q5：如果调用两次 proceed() 呢？**

```
@Around("@annotation(ToLog)")
public Object log(ProceedingJoinPoint joinPoint)
        throws Throwable {

    joinPoint.proceed();

    return joinPoint.proceed();
}
```

在 Spring AOP 的 `@Around` advice 中，这可能导致后续的 execution chain 和 Target Method 被执行两次。

例如：

```
publishComment();
```

可能发布两次 comment。

```
createOrder();
```

可能创建两个订单。

这也是为什么使用 `@Around` 时需要特别小心。

在某些场景下，多次调用 `proceed()` 是有意为之的，例如 Retry Logic，但必须考虑重复执行产生的影响。

------

### **6.3.16 Chapter 6 整体知识关系**

到这里，你已经完成了 Chapter 6 的三个主要 Section。

```mermaid
flowchart TD
    A[Chapter 6 Spring AOP]

    A --> B[6.1 How aspects work]
    A --> C[6.2 Implementing aspects]
    A --> D[6.3 Aspect execution chain]

    B --> B1[Cross-cutting Concerns]
    B --> B2[Proxy]
    B --> B3[Target Object]

    C --> C1[Aspect and Advice]
    C --> C2[Pointcut and Join Point]
    C --> C3[Advice Types]

    D --> D1[Multiple Aspects]
    D --> D2["proceed()"]
    D --> D3["@Order"]
    D --> D4[Execution Order]
```

| Section | 核心问题                                                     |
| ------- | ------------------------------------------------------------ |
| 6.1     | 为什么需要 AOP？Spring 如何 intercept method？               |
| 6.2     | 如何自己编写 aspect？如何选择需要 intercept 的 method？      |
| 6.3     | 当多个 aspect 同时 intercept 一个 method 时，如何协调它们的执行？ |

------

### **6.3.17 总结**

这一节最需要记住的是以下五点。

1. **Aspect Execution Chain** — 多个 aspect 可以同时 intercept 同一个 method，并形成有顺序的 execution chain。
2. **`proceed()`** — 继续执行 chain 中的下一个环节，可能是下一个 interceptor，也可能是真正的 Target Method。
3. **`@Order`** — 控制不同 aspect 的相对 execution priority，数字越小，priority 越高。
4. **Execution Direction** — 对于嵌套的 `@Around` advice，越早进入的 aspect，越晚退出。
5. **Short-circuiting** — 如果某个 `@Around` advice 没有调用 `proceed()`，后续的 chain 就不会执行。

------

### **6.3.18 小练习 — 检查你是否真正理解**

假设存在以下三个 aspect。

**Aspect A**

```
@Aspect
@Order(2)
public class AspectA {

    @Around("@annotation(ToLog)")
    public Object execute(ProceedingJoinPoint jp)
            throws Throwable {

        System.out.println("A1");

        Object result = jp.proceed();

        System.out.println("A2");

        return result;
    }
}
```

**Aspect B**

```
@Aspect
@Order(1)
public class AspectB {

    @Around("@annotation(ToLog)")
    public Object execute(ProceedingJoinPoint jp)
            throws Throwable {

        System.out.println("B1");

        Object result = jp.proceed();

        System.out.println("B2");

        return result;
    }
}
```

**Aspect C**

```
@Aspect
@Order(3)
public class AspectC {

    @Around("@annotation(ToLog)")
    public Object execute(ProceedingJoinPoint jp)
            throws Throwable {

        System.out.println("C1");

        Object result = jp.proceed();

        System.out.println("C2");

        return result;
    }
}
```

**Target Method**

```
@ToLog
public String hello() {

    System.out.println("Hello");

    return "SUCCESS";
}
```

假设所有 aspect 都已经注册为 Spring bean，并且通过 Spring proxy 调用 `hello()`。

**Question 1：** Console 的输出顺序是什么？

**Question 2：** 如果将 Aspect A 中的：

```
Object result = jp.proceed();
```

替换成：

```
Object result = "BLOCKED";
```

那么 Console 又会输出什么？Main 最终会收到什么 return value？

**Question 3：** 如果 Aspect C 在调用 `proceed()` 之前抛出 `RuntimeException`，那么 A2、B2 和 C2 还会执行吗？为什么？

如果你能够在不运行代码的情况下回答这三个问题，并解释背后的原因，那么你就真正掌握了 6.3 的核心机制。