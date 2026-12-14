# Chapter 1 — Spring in the real world

## **1.0 Introduction**

**阅读范围：书本第 3–4 页，Section 1.1 之前的 Introduction。**

这一部分作者并没有直接教你如何编写 Spring 代码，而是希望你先建立对 Spring 的整体认识：**Spring 是什么、它为什么存在、它能够做什么，以及我们应该如何学习它。**

### **1.0.1 What is Spring?**

作者首先介绍 Spring 是 Java ecosystem 中的一个 **Application Framework**。

这里有三个概念需要理解：

| Term                  | 含义                                                         |
| --------------------- | ------------------------------------------------------------ |
| Ecosystem             | 围绕某项技术发展出来的一整套工具、Framework、Library 和开发资源 |
| Application           | 为了满足特定需求而开发的软件                                 |
| Application Framework | 提供基础结构和通用功能，让开发者能够在其基础上构建 Application 的软件 |

作者对 Application Framework 的核心定义包含两个部分：

- **Common software functionalities**：提供已经实现好的、不同 Application 都可能需要的功能。
- **Foundation structure**：提供构建 Application 的基础结构。

因此，Spring 不仅仅提供一些可以重复使用的代码，也提供了一套构建 Application 的方式。

### **1.0.2 为什么需要 Spring？**

假设一家公司要求你开发一个 Online Shopping Application。

如果你只使用 Java SE，你当然可以编写这个 Application 的许多功能。但是，你需要自行处理大量技术问题，例如：

- 如何接收和处理 HTTP Request？
- 如何连接 Database？
- 如何管理 Object 之间的关系？
- 如何实现 Authentication 和 Authorization？
- 如何处理 Transaction？
- 如何测试 Application？

这些问题并不是 Online Shopping Application 独有的。Banking Application、Food Delivery Application 和 Social Media Application 同样可能面对这些问题。

既然这些问题不断重复出现，为什么每一个开发者都要重新实现呢？

这就是 Application Framework 存在的意义。

![CleanShot 2026-12-13 at 4.33.22 PM](./assets/CleanShot%202026-12-13%20at%204.33.22%20PM.png)

![CleanShot 2026-12-13 at 4.33.37 PM](./assets/CleanShot%202026-12-13%20at%204.33.37%20PM.png)

Spring 提供许多已经实现好的功能，让你不需要每次都从零开始。当然，你仍然需要根据 Application 的需求进行 Configuration，并且编写自己的 Business Logic。

**Java 让你有能力开发 Application，而 Spring 让你能够更有效率、更有结构地开发 Application。**

以上是为了帮助理解而补充的例子，作者会在 Section 1.1 更深入地解释 Framework 存在的原因。

### **1.0.3 Spring 不只是用于 Backend Development**

很多初学者容易产生一个误解：

> Spring 是一个用来开发 Backend Web Application 的 Framework。

这个说法不完全错误，但限制了 Spring 的用途。

作者指出，Spring 可以应用在多种不同类型的 Application 中，例如：

| Application                    | Spring 的潜在用途                       |
| ------------------------------ | --------------------------------------- |
| Backend Application            | 处理 Request、管理数据和 Business Logic |
| Automation Testing Application | 管理测试所需要的各种 Component          |
| Desktop Application            | 管理 Object 及其 Dependency             |

Spring 的核心能力并不依赖于 Web Development。Web Development 只是 Spring 众多应用场景中非常常见的一种。

所以，本书不会一开始就教你如何编写 Controller，而是先介绍 Spring 本身的基础机制。

### **1.0.4 Spring 是不是只能使用 Java？**

作者特别提到，Spring 也可以与其他 JVM Languages 一起使用，例如 Kotlin。

要理解这一点，需要区分 Java 和 JVM。

![CleanShot 2026-12-13 at 4.34.04 PM](./assets/CleanShot%202026-12-13%20at%204.34.04%20PM.png)

Java 是一种 Programming Language，而 JVM 是执行 JVM Bytecode 的运行环境。

Java 并不是唯一能够编译成 JVM Bytecode 的 Programming Language。Kotlin 和 Groovy 也可以利用 JVM，并且与 Java Library 和 Framework 进行互操作。

因此，Spring 虽然属于 Java ecosystem，但并不局限于 Java Language。

不过，为了避免同时学习多种 Programming Language 所带来的复杂性，本书只使用 Java 作为教学语言。

### **1.0.5 这本书将教你什么？**

作者强调，这本书不仅仅是教你 Spring 的 Syntax，而是希望你能够将 Spring 应用在真实的 Software Development 中。

主要涉及以下技能：

| Skill                     | 实际用途                          |
| ------------------------- | --------------------------------- |
| Database Connectivity     | 连接 Database、读取和储存数据     |
| Application Communication | 让不同 Application 之间交换数据   |
| Application Security      | 理解如何保护 Application          |
| Software Testing          | 验证 Application 是否按照预期运行 |

### **1.0.6 Chapter 1 的学习路线**

作者将这一章安排成以下结构：

![CleanShot 2026-12-13 at 4.34.20 PM](./assets/CleanShot%202026-12-13%20at%204.34.20%20PM.png)

作者使用了一个有趣的比喻：如果你不了解工具的用途，你可能会拿 Hammer 去挖花园。

同样，知道如何使用 Spring，并不代表知道什么时候应该使用 Spring。

学习一项技术，不仅要学习 **How to use it**，还要学习 **Why to use it** 和 **When to use it**。

### **1.0.7 Learning Spring is not a linear learning process**

这是 Introduction 最后一段，也是我认为对初学者非常重要的一段。

作者指出，学习 Spring 并不总是一个 Linear Learning Process。

传统的学习过程可能是这样的：

![CleanShot 2026-12-13 at 4.34.36 PM](./assets/CleanShot%202026-12-13%20at%204.34.36%20PM.png)

但是 Spring 中的许多概念是互相关联的。

<img src="./assets/CleanShot%202026-12-13%20at%204.34.49%20PM.png" alt="CleanShot 2026-12-13 at 4.34.49 PM" style="zoom:80%;" />

不同概念之间存在联系。随着学习深入，你会逐渐理解它们如何共同运作。

例如，你第一次学习 Spring Context 的时候，可能不明白为什么 Spring 需要管理 Object。

当你学习 DI 时，你会理解管理 Object 的其中一个价值。

当你学习 AOP 时，你会进一步理解为什么 Spring 需要控制某些 Object 的 Method 调用。

当你学习 Spring MVC 时，你又会发现之前学习的基础机制是如何应用在真实的 Web Application 中。

作者将这个学习过程比喻成拼图（Puzzle）。刚开始，你只能看到一些独立的碎片。当你获得越来越多的碎片之后，才会逐渐看到完整的画面。

因此，不需要在第一次遇到某个概念时，就强迫自己理解它的所有 Internal Mechanisms。可以先建立初步认识，再通过后面的章节深化理解。

### **1.0.8 Key Takeaways**

读完 Introduction，你应该掌握以下五个重点：

- **Spring 是一个 Application Framework**，属于 Java ecosystem。
- **Framework 提供通用功能和基础结构**，减少从零开发 Application 的工作。
- **Spring 不局限于 Backend Web Application**，也可以应用在其他类型的软件中。
- **Spring 不局限于 Java Language**，也可以与其他 JVM Languages 配合使用。
- **学习 Spring 是一个逐步建立知识关联的过程**，而不是单纯记忆 Annotation 和 Syntax。

本书出版于 2021 年，因此 Introduction 中引用的 Spring 流行程度调查属于当时的背景资料，并非当前统计数据。以上讲解以原书 Introduction 为基础，示例和关系图则是为了辅助理解而补充的。

**这一部分最重要的一句话：**

Spring 的价值并不是让 Java 获得原本没有的编程能力，而是通过提供可重复使用的功能和基础结构，降低开发复杂 Application 的难度。

## **1.1 Why should we use frameworks?**

这一节是整本书的出发点。作者并不急着教你如何使用 Spring，而是希望你先理解一个更根本的问题：

**既然 Java 本身已经是一门完整的 programming language，为什么我们还需要 Spring 这样的 Framework？**

要理解这个问题，我们需要从软件开发过程中遇到的问题出发。

### **1.1.1 What is an Application Framework?**

Application Framework 是一套已经实现的、可以重复使用的软件功能，同时为开发 Application 提供基础结构。

它并不是一个已经完成的 Application，而是提供了构建 Application 所需要的许多基础组件。

**作者的 IKEA 例子（Figure 1.1）**

假设你想制作一个衣柜，你有两种选择。

![CleanShot 2026-12-13 at 5.16.31 PM](./assets/CleanShot%202026-12-13%20at%205.16.31%20PM.png)

![CleanShot 2026-12-13 at 5.17.52 PM](./assets/CleanShot%202026-12-13%20at%205.17.52%20PM.png)

不过，作者的例子还有一个特别之处：Framework 并不是只提供制作衣柜所需要的零件，而是提供可以制作衣柜、桌子、椅子等各种家具的组件。

你不需要使用所有组件，只需要选择适合自己需求的部分。

| 家具制作         | Software Development         |
| ---------------- | ---------------------------- |
| 家具供应商       | Framework                    |
| 木板、螺丝、零件 | Reusable software components |
| 组装说明书       | Documentation                |
| 组装家具的人     | Developer                    |
| 最终完成的家具   | Application                  |

这也是为什么 Spring 提供了大量功能，但你不需要在每一个 Project 中使用所有功能。

**Framework 提供基础结构和现成的功能，而 Developer 决定如何利用这些功能实现自己的 Application。**

### **1.1.2 为什么会出现 Framework？**

Framework 并不是因为 Programming Language 的能力不足而出现的，而是为了提高 Software Development 的效率。

在软件开发的早期，许多 Application 都是从零开始开发的。随着软件行业的发展，Developer 逐渐发现，虽然不同的 Application 有不同的用途，但它们需要实现许多相同的基础功能。

例如，假设我们要开发三种完全不同的 Application：

![CleanShot 2026-12-13 at 5.19.06 PM](./assets/CleanShot%202026-12-13%20at%205.19.06%20PM.png)

作者列出了以下几种常见的功能：

| Functionality    | 作用                                                       |
| ---------------- | ---------------------------------------------------------- |
| Logging          | 记录系统运行信息、错误和警告，方便排查问题                 |
| Transactions     | 确保一组数据操作保持一致性，例如转账时不能只扣钱而没有到账 |
| Security         | 防止未经授权的访问以及常见的安全攻击                       |
| Data Transfer    | 让不同的 Application 之间交换数据                          |
| Data Persistence | 将数据持久保存在 Database 等存储系统中                     |
| Caching          | 保存经常使用的数据，减少重复查询或计算                     |
| Data Compression | 减少数据大小，降低传输或存储成本                           |

这些功能不是某一个 Application 独有的，而是许多 Application 共同需要的。

于是 Developer 开始思考：

为什么每开发一个新的 Application，都要重新实现这些已经被解决过的问题？

为什么不把这些通用功能独立出来，让所有 Developer 都可以重复使用？

这就是 Framework 出现的重要原因之一。

### **1.1.3 Business Logic vs. Plumbing**

这是本节最重要的概念之一。作者将 Application 中的代码区分为两大类。

**Business Logic**

Business Logic 是实现具体 Business Requirements 的代码。

简单来说，它决定了这个 Application **到底要做什么，以及必须遵守什么业务规则**。

例如：

| Application       | Business Logic                            |
| ----------------- | ----------------------------------------- |
| Banking           | 余额不足时不允许转账                      |
| E-commerce        | 购买满 RM200 享有 10% 折扣                |
| Food Delivery     | 根据配送距离计算运费                      |
| University System | 学生必须通过 prerequisite course 才能选课 |
| Ride-sharing      | 根据距离和时间计算车费                    |

例如，一个 Shopping App 的 Business Logic 可能是：

```
public double calculatePrice(double price) {
    if (price >= 200) {
        return price * 0.9;
    }

    return price;
}
```

这里的 10% 折扣是公司制定的 Business Rule，而不是 Java 或 Spring 制定的。

因此，这部分代码通常需要 Developer 根据实际 Business Requirements 自己实现。

**Plumbing**

Plumbing 原本指建筑物中的水管系统。在 Software Development 中，作者使用这个词来形容支撑 Application 运行的基础技术代码。

例如，一个 Banking App 除了需要实现转账规则，还需要处理 Database Connection、Logging、Transaction Management、Security、Exception Handling 等。

这些功能虽然不是 Application 的核心业务，但没有它们，Application 就很难可靠地运行。

**The Iceberg Analogy（Figure 1.2）**

作者使用 Iceberg 来解释两者之间的关系。

<img src="./assets/CleanShot%202026-12-13%20at%205.19.33%20PM.png" alt="CleanShot 2026-12-13 at 5.19.33 PM" style="zoom:50%;" />

用户通常只能看到 Iceberg 露出水面的部分，也就是 Business Logic 执行后的结果。

例如，用户在 Shopping App 中点击 **Place Order**，然后看到订单成功。

但是在用户看不见的地方，系统可能已经进行了身份验证、库存检查、Database 操作、Transaction Management、Logging 等工作。

一个 Enterprise Application 中，支撑业务运行的代码可能远比 Business Logic 本身庞大。

而 Framework 的重要价值，就是让我们重复使用这些底层实现，而不是每次重新开发。

### **1.1.4 Use Case 是什么？**

作者在这一节还介绍了 Use Case 这个术语。

**Use Case 描述用户使用 Application 想要完成的某个目标。**

例如：

| Application  | Use Case           |
| ------------ | ------------------ |
| Grab         | Request a ride     |
| Foodpanda    | Order food         |
| Instagram    | Publish a post     |
| Banking App  | Transfer money     |
| Shopping App | Purchase a product |

不同的 Application 拥有不同的 Use Cases，因此需要不同的 Business Logic。

但是它们的底层技术需求却可能非常相似。

Grab 和 Foodpanda 的业务不同，但它们都需要保存数据、处理 HTTP Request、验证用户身份，以及记录系统错误。

这就是为什么同一个 Spring Framework 可以被用于完全不同的行业。

### **1.1.5 使用 Framework 的三个主要好处**

作者明确提出了三个重要的优势。

**Save time and money**

Developer 不需要重复实现已经存在的功能。

假设一家 Software Company 要开发多个 Application，每个 Application 都需要 Transaction Management。

<img src="./assets/CleanShot%202026-12-13%20at%205.20.13%20PM.png" alt="CleanShot 2026-12-13 at 5.20.13 PM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-13%20at%205.20.24%20PM.png" alt="CleanShot 2026-12-13 at 5.20.24 PM" style="zoom:80%;" />

多个 Project 使用同一套成熟的技术实现。

这不仅减少了开发成本，也减少了后续测试和维护所需要的时间。

**Fewer bugs**

一个成熟且被广泛使用的 Framework，通常已经经过许多 Developer 的使用、测试和改进。

如果你自己实现 Transaction Management，你需要自己考虑各种 Exception、Database Connection、Rollback 和其他 Edge Cases。

成熟的 Framework 已经处理了许多这类问题。

当然，这不代表 Framework 没有 Bug，也不代表使用 Framework 就不会产生 Bug，而是减少了重复实现通用功能时引入 Bug 的机会。

**Community support**

假设你自己开发了一套 Framework，而整个世界只有你和你的同事使用它。

当你遇到问题时，你只能自己研究 Source Code，或者询问少数了解这套代码的人。

但是，如果你使用 Spring，便可以利用大量已有的 Documentation、GitHub Issues、Stack Overflow 讨论和其他 Developer 的经验。

你遇到的问题，很可能已经有其他人研究过。

因此，选择 Framework 不仅仅是选择一套代码，也是在选择一个 Community 和 Ecosystem。

### **1.1.6 从 Java SE 到 Spring 的真实案例**

在本节最后，作者分享了自己的工作经历：**A Story of Transition**。

他曾经负责一个大型 Java System，这个 System 最初完全使用 Java SE 从零开发。

随着多年的功能增加，整个 System 变得非常复杂，最终逐渐演变为一种被称为 **Big Ball of Mud** 的 Software Architecture。

<img src="./assets/CleanShot%202026-12-13%20at%205.21.11%20PM.png" alt="CleanShot 2026-12-13 at 5.21.11 PM" style="zoom:60%;" />

Big Ball of Mud 指的是缺乏清晰结构、不同组件之间的关系混乱、难以理解和维护的 Software System。

后来，团队决定重新整理 Architecture，并考虑使用 Spring 或 Java EE（现在的 Jakarta EE）。

他们最终选择 Spring，因为当时团队认为 Spring 更轻量、更容易实现和维护。

迁移的过程并不容易，但是最终取得了显著的成果：

<img src="./assets/CleanShot%202026-12-13%20at%205.21.32%20PM.png" alt="CleanShot 2026-12-13 at 5.21.32 PM" style="zoom:80%;" />

原本需要团队自己实现和维护的大量功能，可以交由 Framework 提供。

这个经历让作者真正认识到 Framework 对 Software Development 的影响。

作者还特别指出，选择 Framework 与 Software Design 和 Software Architecture 密切相关，而不仅仅是为了减少代码。

### **1.1.7 从 Java SE 到 Spring，思维方式有什么变化？**

为了帮助你连接已经学过的 Java SE 知识，我补充一个本节原文之外的例子。

假设我们要实现银行转账功能。

**Without Spring：**

```
public void transfer() {
    // 获取 Database Connection
    // 开启 Transaction
    // 执行扣款
    // 执行收款
    // 成功则 Commit
    // 失败则 Rollback
    // 关闭 Database Connection
}
```

**With Spring：**

```
@Transactional
public void transfer() {
    withdraw();
    deposit();
}
```

在正确配置 Spring Transaction Management，并通过 Spring 管理的对象调用该方法时，Spring 可以负责 Transaction 的开启、Commit 和符合规则的 Rollback。

Developer 可以更专注于转账的 Business Logic。

这里最重要的不是 `@Transactional` 这个 Annotation 的语法，而是背后的思想：

**代码并没有凭空消失，而是原本由你实现的技术功能，现在由 Framework 提供和管理。**

至于 Spring 如何做到这些事情，我们将在后面的 IoC、DI、AOP 和 Transactions 中逐渐理解。

### **1.1.8 Summary Notes**

| Concept               | Key Takeaway                                      |
| --------------------- | ------------------------------------------------- |
| Application Framework | 提供构建 Application 的基础结构和可重复使用的功能 |
| Business Logic        | 实现具体 Business Requirements 和业务规则         |
| Plumbing              | 支撑 Application 运行的基础技术实现               |
| Use Case              | 用户使用 Application 想要完成的目标               |
| Code Reusability      | 重复使用已有的实现，而不是重复开发                |
| Framework Benefits    | 节省时间和成本、减少 Bug、获得 Community Support  |

这一节你最需要记住的思想是：

> Different applications have different business logic, but they often share the same technical requirements.

不同的 Application 有不同的 Business Logic，但通常拥有许多相同的技术需求。

**学习 Java，是学习如何编写软件；学习 Spring，是学习如何利用成熟的基础设施，更高效地构建软件。**

不过，Framework 如何将自己的功能整合到我们的 Java Code 中？为什么添加一个 Annotation，Spring 就能够帮助我们完成许多操作？

这正是下一节 **1.2 The Spring ecosystem** 开始要解决的问题。

