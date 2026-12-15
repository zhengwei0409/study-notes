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

## **1.2 The Spring ecosystem**

这一节主要解决一个很重要的问题：**Spring、Spring Framework、Spring MVC、Spring Boot、Spring Data 这些技术到底是什么关系？为什么我们需要这么多不同的 Spring 技术？**

作者希望你在正式学习 Spring 之前，先建立一张完整的知识地图，知道每项技术存在的目的、负责解决的问题，以及它们之间的关系。

### **1.2.0 什么是 Spring ecosystem？**

在 Section 1.1 中，我们已经了解到，Framework 的存在是为了让开发者复用常见的软件功能，而不是每次开发 Application 都从零开始。

但是，一个真实的 Enterprise Application 通常需要处理很多不同的问题：

| Application 的需求                | 对应的技术         |
| --------------------------------- | ------------------ |
| 管理 Object 和 Object 之间的关系  | Spring Core        |
| 接收和处理 HTTP Request           | Spring MVC         |
| 连接 Database、管理 Transaction   | Spring Data Access |
| 简化 Database 操作                | Spring Data        |
| 处理登录和权限                    | Spring Security    |
| 简化 Application 的 Configuration | Spring Boot        |
| 进行软件测试                      | Spring Testing     |
| 开发 Distributed System           | Spring Cloud       |
| 大批量处理数据                    | Spring Batch       |

每个技术负责解决不同类型的问题，而且这些技术能够互相配合。

因此，Spring 不仅仅是一个 Framework，而是一个 **ecosystem of frameworks**。

![CleanShot 2026-12-15 at 10.22.25 AM](./assets/CleanShot%202026-12-15%20at%2010.22.25%20AM.png)

这里需要区分三个概念：

- **Spring Ecosystem**：整个 Spring 技术体系。
- **Spring Framework**：整个体系中提供基础软件能力的 Framework。
- **Spring Core**：Spring Framework 中最基础的机制。

原书 Figure 1.3（第 8 页）使用 Solar System 作为比喻：Spring Core 就像太阳，Spring MVC、Spring Data Access、Spring Testing 就像围绕太阳运行的行星。

没有 Spring Core 提供的基础机制，其他 Spring 功能就很难以统一的方式与你的 Application 整合。

### **1.2.1 Discovering Spring Core: The foundation of Spring**

Spring Core 是整个 Spring Framework 最重要的基础。它解决的不是如何开发 Web Application，也不是如何连接 Database，而是一个更根本的问题：

**Spring Framework 如何参与、管理和增强我们自己编写的 Java Code？**

为了解决这个问题，Spring Core 提供了几个重要的机制。

**Inversion of Control (IoC)**

这是理解整个 Spring Framework 的起点。

在学习 Java SE 时，我们通常自己决定：

- 什么时候创建 Object。
- 创建哪个 Class 的 Object。
- 如何建立 Object 之间的关系。
- 什么时候调用 Method。

例如：

```
public static void main(String[] args) {
    UserRepository repository = new UserRepository();

    UserService service = new UserService(repository);

    service.registerUser();
}
```

在这里，你的 Application Code 主动创建 Object、建立依赖关系并调用 Method。

但是，Spring 提供了另一种思路：为什么不把一部分控制权交给 Framework，让 Framework 根据我们提供的 Configuration 来管理这些事情？

这就是 **Inversion of Control (IoC)**。

![CleanShot 2026-12-15 at 10.22.50 AM](./assets/CleanShot%202026-12-15%20at%2010.22.50%20AM.png)

为什么叫 **Inversion**？

因为控制的方向发生了反转：

原本是 Application 主动使用 Dependency，现在 Framework 作为一个 Dependency，反过来负责管理 Application 的部分执行过程。

这不代表 Spring 控制你编写的每一行 Code，而是你主动把某些职责交给 Spring。

**IoC Container / Spring Context**

现在出现了一个问题：Spring 怎么知道哪些 Object 需要由它管理？

为此，Spring 提供了一个机制，叫作 **IoC Container**，书中也经常称它为 **Spring Context**。

你可以暂时把它想象成一个由 Spring 管理 Object 的空间。

![CleanShot 2026-12-15 at 10.23.37 AM](./assets/CleanShot%202026-12-15%20at%2010.23.37%20AM.png)

不在 Spring Context 中，不由 Spring Container 管理

Spring 可以通过这个 Container：

- 创建和管理 Object。
- 建立 Object 之间的依赖关系。
- 管理 Object 的 Lifecycle。
- 为 Object 提供额外的 Framework 功能。

例如，你之前接触过的 `@Component`、`@Service`、`@Autowired`，其实都与这个机制有关。

其中，**Dependency Injection (DI)** 是实现 IoC 的一种方式，负责将一个 Object 所需要的 Dependency 提供给它，而不是让它自己寻找或创建 Dependency。

这也是为什么作者安排 Chapter 2–5 专门讲解 Spring Context。它是后续绝大多数 Spring 功能的基础。

**Aspect-Oriented Programming (AOP)**

除了管理 Object，Spring 还能够介入 Method 的执行过程。

假设我们有三个 Method：

```
public void registerUser() {
    // Business Logic
}

public void deleteUser() {
    // Business Logic
}

public void updateUser() {
    // Business Logic
}
```

现在公司要求，每个 Method 执行前后都需要记录 Log。

传统的做法是在每个 Method 中编写 Logging Code：

```
public void registerUser() {
    logger.info("Method started");

    // Business Logic

    logger.info("Method completed");
}
```

但是，如果有 100 个 Method，我们就可能需要重复编写大量相似的 Code。

AOP 提供了另一种思路：将这些通用逻辑独立出来，让 Spring 在符合条件的 Method 执行时，自动加入这些逻辑。

![CleanShot 2026-12-15 at 10.24.14 AM](./assets/CleanShot%202026-12-15%20at%2010.24.14%20AM.png)

AOP 经常用于处理 Logging、Transaction Management、Security、Performance Monitoring 等横跨多个 Class 或 Method 的需求。

这些需求也称为 **Cross-cutting Concerns**。

Spring 能够实现这些功能，正是因为它可以通过 IoC Container 和相关的 Proxy 机制管理 Object，并拦截符合条件的 Method Call。

作者将在 Chapter 6 详细解释 AOP。

**Spring Expression Language (SpEL)**

SpEL 是 Spring 提供的一种 Expression Language，让我们能够在 Configuration 中描述一些动态的值或行为。

例如：

```
@Value("#{10 + 20}")
private int result;
```

Spring 会计算 Expression，并将 `30` 赋值给 `result`。

除了 IoC、AOP 和 SpEL，作者也提到其他基础能力：

| Feature                     | 用途                                      |
| --------------------------- | ----------------------------------------- |
| Resource Management         | 统一访问 File、Classpath 等 Resource      |
| Internationalization (i18n) | 支持不同语言和地区                        |
| Type Conversion             | 在不同 Data Type 之间进行转换             |
| SpEL                        | 动态计算 Expression、访问 Object 的属性等 |

这些都是 Spring 与 Application 整合时可以利用的基础工具。

### **1.2.2 Spring Data Access**

**为什么需要 Spring Data Access？**

Java Application 中的 Object 通常存在于 Memory 中。如果 Application 停止运行，这些 Object 所保存的数据通常也会消失。

因此，对于用户资料、订单、银行账户余额等需要长期保存的数据，我们必须进行 **Data Persistence**。

Java 本身已经提供了 JDBC，让 Java Application 可以通过 Database Driver 与 SQL Database 通信。

但是直接使用 JDBC，我们需要处理很多重复的操作，例如建立 Connection、创建 Statement、执行 SQL、处理 ResultSet、Exception 和释放 Resource。

Spring Data Access 就是为了简化这些操作。

作者主要介绍三个方面：

| Feature                | 用途                                    |
| ---------------------- | --------------------------------------- |
| JDBC Support           | 简化 JDBC 操作，例如使用 `JdbcTemplate` |
| ORM Integration        | 与 Hibernate 等 ORM Framework 整合      |
| Transaction Management | 管理 Transaction，维护 Data Consistency |

**什么是 ORM？**

ORM 的全称是 Object-Relational Mapping。

Java 使用 Object 表示数据，而 Relational Database 使用 Table 和 Row 表示数据。ORM 负责在这两种数据表示方式之间建立 Mapping。

![CleanShot 2026-12-15 at 10.24.50 AM](./assets/CleanShot%202026-12-15%20at%2010.24.50%20AM.png)

Spring Data Access 可以与 ORM Framework 整合，但它本身并不等于 Hibernate。

**什么是 Transaction Management？**

假设银行转账需要执行两个 SQL 操作：

```
UPDATE accounts
SET balance = balance - 100
WHERE id = 1;

UPDATE accounts
SET balance = balance + 100
WHERE id = 2;
```

如果第一个操作成功，但是第二个操作失败，那么 RM100 就可能凭空消失。

Transaction 可以确保这两个操作作为一个整体处理：

![CleanShot 2026-12-15 at 10.25.06 AM](./assets/CleanShot%202026-12-15%20at%2010.25.06%20AM.png)

Spring Data Access 提供管理这些操作的基础机制。作者将在 Chapter 12–14 详细讲解 Data Persistence。

### **1.2.3 Spring MVC**

Spring MVC 主要解决的问题是：**如何让 Java Application 接收、处理和响应 HTTP Request？**

假设你正在开发一个 Shopping Website，Frontend 需要获取商品信息：

```
GET /products/1
```

Spring MVC 可以帮助你将这个 HTTP Request 交给相应的 Java Method 处理，并将处理结果转换为 HTTP Response。

![CleanShot 2026-12-15 at 10.51.42 AM](./assets/CleanShot%202026-12-15%20at%2010.51.42%20AM.png)

例如：

```
@RestController
public class ProductController {

    @GetMapping("/products/1")
    public String getProduct() {
        return "MacBook Pro";
    }
}
```

我们只需要编写处理 Request 的 Method，而 Spring MVC 负责许多底层 Web 处理工作。

你之前学习的 `DispatcherServlet`、`@RequestMapping`、`@RequestBody`、`@ResponseBody` 等，都属于 Spring MVC 的知识。

Spring MVC 建立在 Servlet API 之上，通常运行于 Tomcat 等 Servlet Container 中。

作者将在 Chapter 7 开始详细解释这个部分。

需要注意，Spring 并不等于 Spring MVC。不开发 Web Application，也完全可以使用 Spring Core。

### **1.2.4 Spring Testing**

Spring Testing 提供一系列工具，帮助开发者测试 Spring Application。

作者在这里提到两种重要的 Testing。

![CleanShot 2026-12-15 at 10.52.06 AM](./assets/CleanShot%202026-12-15%20at%2010.52.06%20AM.png)

例如，Unit Testing 可以测试 `UserService` 的注册逻辑是否正确，而 Integration Testing 可以验证 `UserController`、`UserService` 和 `UserRepository` 整合后是否正常工作。

Spring Testing 可以帮助我们初始化测试所需的 Spring Context、使用 Spring-managed Beans，以及测试 Spring 相关的功能。

作者非常重视 Testing，认为它是成为成熟 Software Developer 的必要能力。

这部分将在 Chapter 15 详细讲解。

### **1.2.5 Projects from the Spring ecosystem**

前面介绍的 Spring Core、Spring MVC、Spring Data Access 和 Spring Testing 都属于 Spring Framework 的功能。

但是 Spring ecosystem 不只是 Spring Framework，还包括许多独立开发的 Projects。

这里的 Project 指的是有独立开发团队、功能定位和 Documentation 的技术项目。它们能够与 Spring Framework 整合，也能够在同一个 Application 中同时使用。

**Spring Data**

这里有两个非常容易混淆的名字：

**Spring Data Access ≠ Spring Data**

Spring Data Access 提供基础的 Database 操作能力，而 Spring Data 则提供更高层次的 Abstraction，让开发者使用更少的 Code 来操作不同类型的 Database。

例如，使用 Spring Data JPA，你可以定义：

```
public interface UserRepository
        extends JpaRepository<User, Long> {

    User findByUsername(String username);
}
```

在满足相关 Configuration 和 Entity Mapping 的情况下，Spring Data 可以为这个 Repository Interface 提供实现，并根据 Method Name 推导相应的 Query。

你不需要自己编写这个 Method 的 Implementation。

![CleanShot 2026-12-15 at 10.52.31 AM](./assets/CleanShot%202026-12-15%20at%2010.52.31%20AM.png)

以 Spring Data JPA 为例的简化 Abstraction Layers

Spring Data 并不只支持 SQL Database，它本身包含多个子项目：

| Project             | 用途                               |
| ------------------- | ---------------------------------- |
| Spring Data JDBC    | 使用 JDBC 相关机制进行 Persistence |
| Spring Data JPA     | 基于 JPA 进行 Persistence          |
| Spring Data MongoDB | 操作 MongoDB                       |
| Spring Data Redis   | 操作 Redis                         |

所以两者的区别可以总结为：

|          | Spring Data Access                                    | Spring Data                        |
| -------- | ----------------------------------------------------- | ---------------------------------- |
| 归属     | Spring Framework                                      | 独立 Spring Project                |
| 定位     | 基础 Data Access 能力                                 | High-level Data Access Abstraction |
| 代表功能 | JdbcTemplate、Transaction Management、ORM Integration | Repository、Query Derivation       |
| 目标     | 简化基础 Database 操作                                | 进一步减少 Persistence Code        |

作者将在 Chapter 14 详细介绍 Spring Data。

**Spring Boot**

Spring Boot 的核心设计理念是：

**Convention over Configuration**

要理解为什么需要 Spring Boot，首先要理解没有 Spring Boot 时存在什么问题。

Spring Framework 虽然提供了很多有用的功能，但 Developer 通常仍然需要负责各种 Configuration，例如：

- 添加所需的 Maven Dependencies。
- 配置 Spring Context。
- 配置 Spring MVC。
- 配置 Servlet Container。
- 配置 DataSource。
- 配置 JSON Conversion。

问题是，不同 Application 的大部分 Configuration 其实是相似的。

既然大部分人都使用相似的 Configuration，为什么不直接提供一套合理的 Default Configuration，让 Developer 只修改自己需要的部分？

这就是 Spring Boot 的设计思路。

![CleanShot 2026-12-15 at 10.52.56 AM](./assets/CleanShot%202026-12-15%20at%2010.52.56%20AM.png)

Spring Boot 主要通过 Starter Dependencies、Auto-configuration 和合理的默认设置来减少 Configuration 的复杂性。

当然，你仍然可以覆盖 Default Configuration，也需要提供 Database URL、Credentials 等 Application 特有的信息。

**Spring Boot 并不是 Spring Framework 的替代品。** 它是在 Spring Framework 的基础上，让我们更加方便地开发、配置和运行 Spring Application。

当你使用 Spring Boot 开发 Web Application 时，底层仍然可能使用 Spring Core、Spring MVC、Spring Data Access 等技术。

作者将在 Chapter 7 详细解释 Spring Boot。

**其他 Spring Projects**

| Project         | 解决的问题                                              |
| --------------- | ------------------------------------------------------- |
| Spring Security | Authentication、Authorization 和其他 Security 需求      |
| Spring Cloud    | Distributed System、Microservices 相关问题              |
| Spring Batch    | 大量数据的 Batch Processing，例如每天处理百万条交易记录 |

你并不需要学习或使用整个 Spring ecosystem。应该根据 Application 的需求选择对应的技术。

**Spring 的 Alternatives**

作者在本节最后还强调了一点：Spring 并不是唯一的解决方案。

因为 Spring 是一个庞大的 ecosystem，所以我们更应该比较具体功能的 Alternatives，而不是简单地比较整个 Spring。

| Spring 技术                    | Alternative                  |
| ------------------------------ | ---------------------------- |
| Spring IoC Container           | Google Guice、Jakarta EE CDI |
| Spring AOP 的部分功能          | Jakarta EE Interceptors      |
| Spring Security                | Apache Shiro                 |
| Spring MVC                     | Play Framework               |
| Spring-based Application Stack | Quarkus                      |

这些是原书列举的 Alternatives，并非最新的市场排名。

作为 Software Developer，需要理解每项技术解决什么问题，而不是因为 Spring 流行就认为所有场景都必须使用 Spring。

### **1.2.6 将所有知识连接起来**

假设我们现在开发一个 E-commerce Backend Application。

以下就是不同 Spring 技术如何共同工作：

<img src="./assets/CleanShot%202026-12-15%20at%2010.53.22%20AM.png" alt="CleanShot 2026-12-15 at 10.53.22 AM" style="zoom:80%;" />

你负责实现 E-commerce 特有的 Business Logic，例如计算订单价格、判断库存、处理折扣等。

Spring ecosystem 则帮助你完成许多不同 Application 都需要的通用功能。

这正好呼应 Section 1.1 中作者介绍 Framework 存在的意义。

### **1.2.7 这本书的学习路线**

现在你应该能够理解，为什么作者不是一开始就教 Spring Boot，而是先教 Spring Context。

<img src="./assets/CleanShot%202026-12-15%20at%2010.53.43%20AM.png" alt="CleanShot 2026-12-15 at 10.53.43 AM" style="zoom:80%;" />

这也是 Fundamental-first 的学习方式：先理解底层机制，再学习建立在这些机制上的高级功能，而不是只记住如何使用 Annotation。

### **1.2.8 Key Takeaways**

| Technology         | 一句话记忆                                      |
| ------------------ | ----------------------------------------------- |
| Spring Ecosystem   | 整个 Spring 技术体系                            |
| Spring Framework   | 提供基础的 Application Framework 能力           |
| Spring Core        | 让 Spring 能够管理和增强 Application            |
| IoC                | 将部分控制权交给 Framework                      |
| DI                 | 由外部提供 Object 所需的 Dependency             |
| AOP                | 在 Method 执行过程中加入额外逻辑                |
| Spring MVC         | 处理 Web 和 HTTP Request                        |
| Spring Data Access | 提供基础 Database 操作和 Transaction Management |
| Spring Data        | 提供更高层次的 Persistence Abstraction          |
| Spring Boot        | 简化 Spring Application 的 Configuration        |
| Spring Testing     | 帮助测试 Spring Application                     |

**这一节最重要的知识不是记住所有 Spring Project 的名字，而是理解整个 Spring ecosystem 是如何建立在 Spring Core 的基础机制之上的。**

目前不需要掌握 AOP、ORM、Transaction 或 Auto-configuration 的内部实现，但需要知道它们为什么存在。后面的章节会逐步将这些知识连接起来。

## **1.3 Spring in real-world scenarios**

这一节主要想解决一个常见的误解：**Spring 并不是专门用来开发 Web Backend 的 Framework。**

很多人在学习 Java 时，会接触到 Spring Boot、Spring MVC、REST API 和 MySQL，因此很自然地认为 Spring 就是一个 Web Framework。

但实际上，Spring 的本质是一个 **Application Framework**，它提供的是不同类型的 Application 都可能需要的通用能力。Web Development 只是其中一个应用场景。

作者在这一节介绍了四种使用场景：

![CleanShot 2026-12-15 at 11.11.50 AM](./assets/CleanShot%202026-12-15%20at%2011.11.50%20AM.png)

这里最重要的是理解：不同类型的 Application 虽然用途不同，但是它们在技术层面可能面对相同的问题。

### **1.3.1 Using Spring in the development of a backend app**

**什么是 Backend Application？**

假设我们要开发一个 Online Banking System。

用户可以通过 Mobile App 或 Browser：

- 查看银行账户余额。
- 转账给其他用户。
- 查看 Transaction History。
- 支付账单。

但是，Mobile App 本身并不负责真正修改银行账户的数据。它只是提供用户操作的 Interface，并将用户的请求发送给 Backend。

<img src="./assets/CleanShot%202026-12-15%20at%2011.12.16%20AM.png" alt="CleanShot 2026-12-15 at 11.12.16 AM" style="zoom:80%;" />

Backend 才是真正负责处理 Business Logic、管理数据以及与其他系统通信的地方。

**为什么 Backend 需要 Spring？**

假设用户要从 Account A 转账 RM100 给 Account B。

看起来只是一个简单的转账功能，但 Backend 实际上需要处理很多事情：

| 需要处理的问题                | 对应的技术概念 |
| ----------------------------- | -------------- |
| 接收用户的转账请求            | REST API       |
| 确认用户的身份                | Authentication |
| 检查用户有没有转账权限        | Authorization  |
| 检查账户余额是否充足          | Business Logic |
| 读取及修改账户余额            | Data Access    |
| 确保扣款和收款同时成功或失败  | Transaction    |
| 通知其他系统转账成功          | Messaging      |
| 管理不同 Class 之间的依赖关系 | IoC / DI       |

如果只使用 Java SE，你就需要自行实现或整合许多底层机制。

但是这些问题并不只存在于 Banking System。E-commerce System、Hospital Management System 和 Food Delivery System 也可能面对相同的问题。

这就是 Spring 存在的价值：**将不同 Application 共同需要的技术能力封装起来，让 Developer 更专注于 Business Logic。**

**Spring Ecosystem 如何帮助 Backend Development？**

书中的 Figure 1.6 展示了不同 Spring Project 如何共同组成一个 Backend Application。

![CleanShot 2026-12-15 at 11.17.14 AM](./assets/CleanShot%202026-12-15%20at%2011.17.14%20AM.png)

<img src="./assets/CleanShot%202026-12-15%20at%2011.12.42%20AM.png" alt="CleanShot 2026-12-15 at 11.12.42 AM" style="zoom:67%;" />

| Spring Component / Project                       | 主要职责                                                     |
| ------------------------------------------------ | ------------------------------------------------------------ |
| **Spring IoC Container**                         | 管理 Object Instances 及其依赖关系，并整合 Spring 提供的其他功能 |
| **Spring MVC / Spring WebFlux**                  | 提供其他 Application 可以调用的 REST Endpoints               |
| **Spring Security**                              | 处理 Authentication 和 Authorization                         |
| **Spring Data**                                  | 简化 SQL 和 NoSQL Database 的访问                            |
| **Spring Integration / Spring for Apache Kafka** | 帮助不同系统交换 Message                                     |
| **Spring Boot**                                  | 简化 Configuration，减少需要手动编写的代码                   |

注意，这些工具不是必须全部使用的。你可以根据项目需求选择需要的部分，这也是 Spring 的 Modular Design 所带来的好处。

**什么是 Message Broker？**

书中 Figure 1.5 提到了 Message Broker、Queue 和 Topic，这些可能是你目前还不熟悉的概念。

![CleanShot 2026-12-15 at 11.15.33 AM](./assets/CleanShot%202026-12-15%20at%2011.15.33%20AM.png)

假设转账成功后，还需要发送 Email 通知用户。

最直接的方法是让 Banking Backend 调用 Email Service，并等待它完成。

另一种方式是让 Banking Backend 将一条 `TransferCompleted` Message 发送给 Message Broker，再由 Email Service 接收并处理。

![CleanShot 2026-12-15 at 11.14.08 AM](./assets/CleanShot%202026-12-15%20at%2011.14.08%20AM.png)

Message Broker 就像不同 Application 之间的中间站，负责接收和传递 Message。RabbitMQ 和 Apache Kafka 是这类 Messaging System 的例子。

Queue 通常用于让 Consumer 分担 Message 的处理工作，而 Topic 通常用于让不同的 Subscriber 接收自己订阅的 Message。具体行为取决于所使用的技术。

你现在不需要深入学习它们，只需要知道：真实的 Backend 不只是接收 HTTP Request 和连接 Database，还可能需要与许多其他系统合作。

### **1.3.2 Using Spring in an automation test app**

**什么是 Automation Testing？**

假设一个 E-commerce System 已经开发了以下功能：Login、Register、Search Product、Add to Cart、Checkout 和 Refund。

当 Developer 修改 Checkout 的代码时，有可能意外破坏原本正常运行的其他功能。

这种现象叫作 **Regression**，也就是修改代码后，原本正常的功能出现了问题。

如果每次修改代码，都需要安排人员手动测试整个系统，那么随着系统越来越复杂，Testing 的成本也会越来越高。

因此，我们可以开发另一个 Application，专门负责自动测试原本的 Application。

<img src="./assets/CleanShot%202026-12-15%20at%2011.14.26%20AM.png" alt="CleanShot 2026-12-15 at 11.14.26 AM" style="zoom:67%;" />

Testing App 是一个独立的 Application，它的职责是验证另一个 Application 的行为。

**如何在现实项目中运行 Automation Testing？**

书中的 Figure 1.7 介绍了 Git 与 Jenkins 的配合方式。

<img src="./assets/CleanShot%202026-12-15%20at%2011.26.15%20AM.png" alt="CleanShot 2026-12-15 at 11.26.15 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-15%20at%2011.14.45%20AM.png" alt="CleanShot 2026-12-15 at 11.14.45 AM" style="zoom:87%;" />

Jenkins 是一种 Continuous Integration（CI）Tool，可以自动执行原本需要 Developer 手动完成的工作，例如 Build、Testing 和报告结果。这样 Developer 就能更早发现代码修改所引入的问题。

**为什么 Testing App 本身也需要 Spring？**

这是这一小节最重要的地方。

Testing App 不一定只是几个简单的 Test Methods。当被测试的系统非常复杂时，Testing App 本身也可能变成一个复杂的软件系统。

例如，要验证银行转账功能，Testing App 可能需要：

| Testing App 的任务                     | 可以使用的技术       |
| -------------------------------------- | -------------------- |
| 模拟用户在 Browser 上的操作            | Selenium             |
| 编写和组织 Test Scenarios              | Cucumber / Gauge     |
| 调用 Backend 的 REST API               | Spring REST Client   |
| 查询 Database，确认转账结果正确        | Spring Data          |
| 模拟其他系统的 HTTP Requests           | Spring MVC           |
| 发送 Message 来模拟系统行为            | Spring Integration   |
| 管理 Testing Components 之间的依赖关系 | Spring IoC Container |

书中 Figure 1.8 就是为了说明这些可能性。

这里还涉及一个概念：**Mocking**。

假设你需要测试付款功能，但是第三方 Payment Service 在 Testing Environment 中不可用，你可以创建一个模拟的 Payment Service，让它返回预先设定的结果，例如付款成功、余额不足或者 Service Timeout，从而测试系统面对不同情况时的行为。

注意，Spring 并不是用来取代 Selenium、Cucumber 等 Testing Framework。它们可以互相配合，因为它们解决的是不同的问题。

- Selenium 负责如何模拟 Browser 操作。
- Spring 负责如何更容易地构建和管理整个 Testing App。

### **1.3.3 Using Spring for the development of a desktop app**

Desktop Application 是直接运行在用户电脑上的 Application，例如 IntelliJ IDEA、Microsoft Word 或其他本地软件。

很多初学者认为使用 Spring 就必须启动 Tomcat，然后通过 Browser 访问 Application。

实际上，这并不是必要条件。

假设我们开发一个 Java Desktop Inventory Management System：

<img src="./assets/CleanShot%202026-12-15%20at%2011.27.31%20AM.png" alt="CleanShot 2026-12-15 at 11.27.31 AM" style="zoom:67%;" />

这个 Application 同样存在很多 Object Instances，例如 `ProductService`、`InventoryService` 和 `ReportService`。

这些 Object 之间也存在 Dependency，因此也可以使用 Spring IoC Container 和 Dependency Injection 来管理它们。

除了 Object Management，作者还提到了 Spring 可以帮助 Desktop Application 实现：

- **Remote Calls**：与 Backend 或其他 Application 通信。
- **Caching**：暂时保存经常使用的数据，减少重复计算或数据读取。
- **Maintainability**：通过更好的 Object Management，使代码更容易维护。

所以，你完全可以使用 JavaFX 开发 GUI，再使用 Spring 管理内部的 Business Logic。

**使用 Spring 不等于使用 Spring MVC，也不等于必须开发 Web Application。**

### **1.3.4 Using Spring in mobile apps**

作者在这里介绍了一个叫作 **Spring for Android** 的 Project。

假设我们开发一个 Android Banking App，它需要从 Backend 获取账户余额。

![CleanShot 2026-12-15 at 11.28.16 AM](./assets/CleanShot%202026-12-15%20at%2011.28.16%20AM.png)

按照书中的介绍，Spring for Android 提供了两种主要能力：

| 功能                   | 作用                                          |
| ---------------------- | --------------------------------------------- |
| REST Client            | 让 Android App 更容易调用 Backend 的 REST API |
| Authentication Support | 帮助 Android App 访问受到保护的 API           |

**版本补充：** 这本书出版于 2021 年。目前 Spring 官方已经将 Spring for Android 列为 Attic Project，也就是不再活跃维护的旧 Project。因此，了解这个历史应用场景即可，不需要专门学习它。

### **1.3.5 为什么 Spring 可以用于不同类型的 Application？**

这是整节内容背后最值得理解的设计思想。

因为 Spring 采用了 **Modular Design**。

Spring 并不是一个只能整体使用的庞大 Framework，而是由许多可以根据需求选择的 Component 和 Project 组成。

<img src="./assets/CleanShot%202026-12-15%20at%2011.28.43%20AM.png" alt="CleanShot 2026-12-15 at 11.28.43 AM" style="zoom:67%;" />

不同 Application 可以按需选择 Spring Ecosystem 中的不同能力，并非每种 Application 都使用全部 Component。

例如，一个 Desktop Application 不需要处理 HTTP Requests，那么它就不需要 Spring MVC。

但它仍然可以使用 Spring IoC Container。

这种设计使 Spring 不会被限制在某一种 Application Architecture 中。

### **1.3.6 Summary Notes**

| Application            | 使用 Spring 的主要目的                                       |
| ---------------------- | ------------------------------------------------------------ |
| Backend Application    | REST API、Security、Data Persistence、Messaging、Object Management |
| Automation Testing App | 自动验证系统行为、Database 验证、模拟系统通信                |
| Desktop Application    | Object Management、Dependency Injection、Caching、Remote Calls |
| Mobile Application     | 历史上曾用于 REST Client 和 Authentication Support           |

**Key Takeaways**

- Spring 是一个通用的 Application Framework，而不只是 Web Framework。
- Spring Ecosystem 中的不同 Project 解决不同的技术问题。
- Spring Core 提供基础能力，而 Spring MVC、Spring Data、Spring Security 等提供特定领域的能力。
- Spring 可以与其他 Framework 一起使用，不一定要取代它们。
- Developer 应该根据 Application 的实际需求选择 Framework，而不是因为 Spring 流行就使用所有 Spring Component。

**用一句话记住这一节：Spring 的价值不在于帮助你开发网站，而在于帮助你解决 Application Development 中重复出现的技术问题。**

## **1.4 When not to use frameworks**

*Spring Start Here — Chapter 1, Page 17–19*

在 Section 1.1，作者解释了为什么我们需要使用 Framework：减少重复开发、降低 Bug 出现的概率、提高开发效率，以及利用已有的开发者社区。

但是，这一节作者想强调一个重要的 Software Engineering 思维：

**Framework 的存在是为了降低 Application 的复杂度。如果使用 Framework 反而增加了复杂度，那么就失去了使用它的意义。**

作者举了一个很形象的例子：用电锯切面包。电锯虽然功能强大，也确实有能力切面包，但是普通的刀反而更适合完成这个任务。

作者提出了四种不一定适合使用 Framework 的情况。

### **1.4.1 You need to have a small footprint**

**什么是 Footprint？**

在这一节中，Footprint 特指 Application 的文件所占用的 Storage Space，包括自己的程序文件以及需要一起部署的 Dependencies。

假设我们开发一个简单的 Java Application，以下是一个假设性的例子：

<img src="./assets/CleanShot%202026-12-14%20at%208.16.37%20PM.png" alt="CleanShot 2026-12-14 at 8.16.37 PM" style="zoom:80%;" />

当你在 Maven 的 `pom.xml` 中加入一个 Dependency 时，这个 Dependency 本身可能又依赖其他 Dependencies（Transitive Dependencies）。

因此，即使你只写了几十行 Java Code，最终需要部署的 Application 也可能相当大。

**为什么 Footprint 很重要？**

作者特别提到了 Container 和 Serverless Function。

首先，你可以暂时将 Container 理解为一个相对独立的运行环境，里面包含运行 Application 所需要的文件和环境。

<img src="./assets/CleanShot%202026-12-14%20at%208.17.41%20PM.png" alt="CleanShot 2026-12-14 at 8.17.41 PM" style="zoom:80%;" />

Container 的一个重要设计理念是 **Disposable**，也就是可以快速地被创建、销毁和重新创建。

假设一个网站突然有大量用户访问，系统可能需要创建更多 Container 来处理 Requests。如果 Application 很大，下载、部署和初始化 Application 的成本就可能更高。

**什么是 Serverless Function？**

Serverless Function 是一种通常负责执行特定任务的小型 Application，由 Cloud Provider 管理其底层运行环境。

例如：

- 用户上传图片后，自动压缩图片。
- 收到订单后，发送 Email。
- 将 CSV 文件转换成 JSON。
- 自动生成 PDF。

Serverless 并不是没有 Server，而是 Developer 不需要直接管理 Server。

如果你的 Application 只是接收两个数字，然后返回它们的总和，你可能根本不需要 Spring Framework。使用 Java SE 就能够很好地完成任务。

尤其当 Serverless Function 需要从尚未初始化的运行环境开始执行时，会出现一种叫作 **Cold Start** 的情况。过多的 Dependencies 和复杂的初始化过程可能增加等待时间。

当然，这不代表使用 Container 或 Serverless Function 就不能使用 Spring。作者强调的是：当 Application 很小，而且对 Footprint 和 Startup Time 有严格要求时，需要考虑 Framework 带来的额外成本。

### **1.4.2 Security needs dictate custom code**

某些特殊的 Security Requirements 可能限制 Developer 使用 Open Source Framework，要求团队自己编写 Custom Code。

例如，某些涉及国防、政府机密的系统。

**为什么 Open Source Framework 可能成为一个问题？**

Spring 是 Open Source Framework，这意味着任何人都可以查看它的 Source Code。

这有两个方面：

![CleanShot 2026-12-14 at 8.18.03 PM](./assets/CleanShot%202026-12-14%20at%208.18.03%20PM.png)

某些具有特殊保密要求的组织，希望尽可能控制整个系统的 Implementation，因此可能选择自行开发部分功能，而不依赖 Third-party Framework。

但是，这里有一个非常重要的区别：

**Custom Code 并不代表更加安全，Open Source 也不代表不安全。**

实际上，对于大多数普通 Application，使用成熟、经过大量测试并持续维护的 Framework，通常比自己从零实现 Security Mechanism 更合理。

自己编写 Authentication、Authorization 或 Cryptography 等功能，如果缺乏足够的专业知识，反而可能引入更多 Vulnerabilities。

作者也解释了这个看似矛盾的地方：特殊项目可能愿意投入大量时间和资金去开发、检查和维护自己的 Implementation，但对于一般项目，使用成熟的 Framework 通常更加经济。

### **1.4.3 Abundant existing customizations make a framework impractical**

当你需要对 Framework 进行大量 Customization，才能满足 Application 的需求时，这个 Framework 可能并不适合你的 Application。

**为什么会发生这种情况？**

Framework 通常是根据大量 Application 的共同需求而设计的。

它提供一套通用的 Implementation，并允许 Developer 根据自己的需求进行 Customization。

但是，并不是所有 Application 都符合 Framework 的设计假设。

<img src="./assets/CleanShot%202026-12-14%20at%208.18.23%20PM.png" alt="CleanShot 2026-12-14 at 8.18.23 PM" style="zoom:80%;" />

**举个例子**

假设你选择一个 Framework 来处理 Database Operations。

但是你的 Application 有非常特殊的 Database Architecture，导致你必须不断：

- Override Framework 的默认行为。
- 编写大量 Custom Configuration。
- 禁用 Framework 原本提供的功能。
- 编写 Adapter 让自己的 Code 与 Framework 兼容。
- 解决 Framework 所带来的限制。

最后，你不但需要编写 Business Logic，还需要编写大量 Code 来解决 Framework 与 Application 之间的不匹配。

假设开发成本如下（仅为教学示例）：

| 工作内容            | 不使用 Framework | 使用 Framework |
| ------------------- | ---------------- | -------------- |
| 功能 Implementation | 100 行           | 30 行          |
| Customization       | 0 行             | 80 行          |
| Integration         | 0 行             | 50 行          |
| 总计                | 100 行           | 160 行         |

原本使用 Framework 是为了减少开发工作量，结果反而增加了工作量。

这种情况也可能形成 **Accidental Complexity**：复杂度并非来自 Business Requirements 本身，而是来自我们选择的技术和 Implementation 方式。

作者建议，遇到这种情况应该寻找其他更合适的 Framework，或者考虑不使用 Framework。

当然，Customization 本身并不是坏事。真正的问题是 Customization 的成本是否已经超过 Framework 带来的价值。

### **1.4.4 You won't benefit from switching to a framework**

如果已经存在一个正常运行的 Application，而且引入新的 Framework 并不能带来实际的改善，那么就没有必要为了使用新技术而修改它。

这在 Software Engineering 中是很常见的问题。

例如，一个团队看到某个 Framework 非常流行，就想把原本的系统全部迁移过去。但是，流行程度并不是进行 Migration 的充分理由。

真正应该考虑的是：

| 评估维度               | Migration 能否带来改善？     |
| ---------------------- | ---------------------------- |
| Maintainability        | Code 是否更容易维护？        |
| Performance            | Application 是否运行得更快？ |
| Security               | 系统是否更加安全？           |
| Development Efficiency | 开发新功能是否更加容易？     |
| Cost                   | 是否降低长期开发和维护成本？ |
| Risk                   | 是否可能破坏现有功能？       |

如果没有明显的收益，Migration 可能只是浪费时间和资金，甚至引入新的 Bug。

**作者的真实经历：An avoidable mistake**

这个故事在书本 Page 19，非常值得理解。

作者曾经参与开发一个 Backend Application，使用 JDBC 直接连接 Oracle Database。

当时，团队的 JDBC Code 非常冗长，难以维护，因此希望改善 Code Quality。

团队有两个选择：

![CleanShot 2026-12-14 at 8.18.57 PM](./assets/CleanShot%202026-12-14%20at%208.18.57%20PM.png)

为了理解为什么作者选择 JdbcTemplate，我们先了解这三种技术之间的区别。以下 Code 是我补充的简化示例，并非书中的原始 Code。

**A. Raw JDBC**

使用 JDBC 时，Developer 通常需要自己处理 Database Connection、SQL Statement、ResultSet 和 Resource Management。

```
String sql = "SELECT name FROM users WHERE id = ?";

try (Connection conn = dataSource.getConnection();
     PreparedStatement stmt = conn.prepareStatement(sql)) {

    stmt.setInt(1, 1);

    try (ResultSet rs = stmt.executeQuery()) {
        if (rs.next()) {
            System.out.println(rs.getString("name"));
        }
    }
}
```

仅仅是执行一个简单的 SQL Query，就需要编写不少 Code。

如果 Application 有几百个 Database Operations，就会出现大量重复的 Boilerplate Code。

**B. JdbcTemplate**

JdbcTemplate 是 Spring 提供的工具，可以帮助 Developer 减少 JDBC 的 Boilerplate Code。

```
String sql = "SELECT name FROM users WHERE id = ?";

String name = jdbcTemplate.queryForObject(
    sql, String.class, 1
);
```

Developer 仍然编写 SQL，但是 JdbcTemplate 帮助处理许多底层工作，例如获取 Connection、执行 Statement、释放 Resources 和转换 Exception。

也就是说，原本的开发思维并没有发生根本改变。

**C. Hibernate**

Hibernate 是一个 ORM（Object-Relational Mapping）Framework。

ORM 的核心思想是建立 Java Object 与 Database Table 之间的映射，让 Developer 能够通过操作 Object 来完成许多 Database Operations。

例如：

```
User user = entityManager.find(User.class, 1);

System.out.println(user.getName());
```

Hibernate 在 Java Object 与 Relational Database 之间建立 Mapping。

Hibernate 虽然能够减少很多 Code，但是它也引入了新的概念和机制，例如 Entity Mapping、Persistence Context、Lazy Loading 和 Object Life Cycle。

因此，从 JDBC 迁移到 Hibernate，并不只是换一个 Dependency，而是改变了整个 Data Persistence 的开发方式。

**最后发生了什么？**

团队中的一些 Developer 坚持使用 Hibernate，因为当时 Hibernate 非常流行。

幸运的是，他们没有立即修改整个 Production Application，而是先开发了一个 **Proof of Concept（PoC）**。

PoC 是一个小规模的实验性 Implementation，用来验证某个技术方案是否可行，避免在尚未确认方案价值之前投入大量资源。

1. 原本使用 Raw JDBC，Code 冗长且难以维护。
2. 团队决定尝试使用 Hibernate。
3. 花费数个月的时间和大量开发精力。
4. 最终决定放弃 Hibernate 方案。
5. 改用 JdbcTemplate，成功减少大量 Code，并提高 Maintainability。

作者并不是说 Hibernate 不好，而是 Hibernate 并不适合这个特定的 Migration Scenario。

团队原本的问题只是 JDBC Code 太冗长，并不需要彻底改变 Data Persistence 的 Implementation 方式。

### **1.4.5 这一节的核心思想：Trade-off**

在 Software Engineering 中，几乎每一个技术选择都存在 Trade-off，也就是获得某些好处的同时，需要承担相应的成本。

![CleanShot 2026-12-14 at 8.19.29 PM](./assets/CleanShot%202026-12-14%20at%208.19.29%20PM.png)

一个优秀的 Software Engineer 不仅需要知道如何使用某个 Framework，还需要知道为什么使用它，以及什么时候不应该使用它。

### **1.4.6 Summary Notes**

| Scenario                      | Reason to avoid a Framework              |
| ----------------------------- | ---------------------------------------- |
| Small Footprint               | 减少 Application Size 和 Startup Cost    |
| Special Security Requirements | 满足特殊的 Security 和 Dependency 限制   |
| Excessive Customization       | Framework 增加的复杂度超过它解决的复杂度 |
| No Migration Benefits         | 避免不必要的开发成本和 Migration Risk    |

**这一节最值得记住的不是四种情况，而是背后的 Engineering Principle：**

不要根据技术的流行程度来选择技术，而应该根据实际的问题来选择技术。Framework 是解决问题的工具，而不是开发 Application 的最终目的。
