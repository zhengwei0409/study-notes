# **About This Book — 导读**

这里我先按照书中 **“About this book”** 这一节（第 xvii–xx 页）来讲解。

这一部分还没有正式开始教授 Spring 的技术知识。作者主要解释这本书的教学目标、适合哪些读者、学习顺序，以及应该如何学习 Spring。

## **0.1 这本书的教学目标**

作者假设你已经具备基本的 Java 和 OOP 知识，但是完全不了解 Framework 和 Spring。

这本书不仅教你如何使用 Spring，还会解释 Spring 在背后是如何运作的（behind the scenes）。

这两者有很大的区别。

例如，你可能已经知道如何使用：

```
@Autowired
private UserService userService;
```

但是你不一定知道：

- Spring 如何获得 `UserService` 的 instance？
- 谁负责创建这个 instance？
- Spring 如何将这个 instance 赋值给 `userService`？
- 为什么我们不需要自己使用 `new`？
- 如果存在多个符合条件的 Bean，Spring 会怎么处理？

作者希望你不仅能够使用这些功能，还能够理解它们背后的机制。

这样，当程序出现 Bug 时，你就不需要盲目地修改代码，而是能够根据 Spring 的运行机制分析问题。

## **0.2 Who should read this book？**

作者明确说明，你只需要具备基本的 Java 和 OOP 知识，不需要拥有任何 Framework 的使用经验。

| 前置知识                | 是否需要       |
| ----------------------- | -------------- |
| Java SE                 | 需要           |
| Class、Object、Instance | 需要           |
| OOP                     | 需要           |
| Interface、Inheritance  | 需要基本理解   |
| Maven                   | 书中会介绍基础 |
| Jakarta EE              | 不需要提前学习 |
| Servlet                 | 不需要提前学习 |
| Spring Framework        | 不需要         |
| Spring Boot             | 不需要         |
| Spring MVC              | 不需要         |
| Hibernate               | 不需要提前学习 |

所以，你不需要先学习完整的 Jakarta EE、Servlet 或 Hibernate，才开始阅读这本书。

根据你目前已经学习过的 Java SE、Maven、Spring MVC 和 MyBatis，其实你的前置知识已经超过了作者对读者的基本要求。现在更重要的是将之前零散的知识重新组织成一个完整的知识体系。

## **0.3 How this book is organized: A roadmap**

整本书分为两个 Part，共 15 个 Chapter。

![CleanShot 2026-12-13 at 3.50.32 PM](./assets/CleanShot%202026-12-13%20at%203.50.32%20PM.png)

<img src="./assets/CleanShot%202026-12-13%20at%203.48.18%20PM.png" alt="CleanShot 2026-12-13 at 3.48.18 PM" style="zoom:80%;" />

### **0.3.1 Part 1 — Fundamentals**

这一部分主要学习 Spring 本身的核心运行机制，而不是立即开发一个 Web Application。

| Chapter | Topic                      | 主要解决的问题                                            |
| ------- | -------------------------- | --------------------------------------------------------- |
| 1       | Spring in the real world   | 为什么需要 Framework？                                    |
| 2       | Defining Beans             | 如何让 Spring 管理 Object？                               |
| 3       | Wiring Beans               | 如何让 Spring 建立 Object 之间的关系？                    |
| 4       | Using Abstractions         | 如何利用 Interface 和 DI 降低 Coupling？                  |
| 5       | Bean Scopes and Life Cycle | Spring 什么时候创建、复用和销毁 Object？                  |
| 6       | Spring AOP                 | Spring 如何在不修改原有 Business Logic 的情况下增加功能？ |

**Chapter 2–6 是整本书最重要的基础。**

因为后面学习的 Spring MVC、Spring Boot、Transaction 等功能，都依赖于这些核心机制。

例如，之后你会看到：

```
@Transactional
public void transferMoney() {
    // Business logic
}
```

表面上看，你只是添加了一个 Annotation。

但是 Spring 如何在 Method 执行之前开启 Transaction，在执行之后进行 Commit，或者在发生 Exception 时进行 Rollback？

这就涉及 Chapter 6 的 AOP。

如果你直接学习 Spring Boot，你可能只知道添加 `@Transactional` 就可以使用 Transaction，却不明白为什么。

### **0.3.2 Part 2 — Implementation**

当你理解 Spring 的基础机制之后，作者才开始教你如何利用这些机制开发实际的 Application。

| Chapter | Topic                      | 主要学习内容                                         |
| ------- | -------------------------- | ---------------------------------------------------- |
| 7       | Spring Boot and Spring MVC | Web Application 的运行机制、Auto-configuration       |
| 8       | Implementing Web Apps      | Dynamic View、HTTP Request、GET、POST                |
| 9       | Spring Web Scopes          | Request Scope、Session Scope、Application Scope      |
| 10      | Implementing REST Services | REST API、Request Body、Response、Exception Handling |
| 11      | Consuming REST Endpoints   | OpenFeign、RestTemplate、WebClient                   |
| 12      | Data Sources               | DataSource、JdbcTemplate、Database Connection        |
| 13      | Transactions               | Transaction 的原理与 Spring Transaction Management   |
| 14      | Spring Data                | 更高层次的 Data Persistence                          |
| 15      | Testing                    | Unit Testing、Integration Testing                    |

这就是作者在第 xviii–xix 页提供的学习路线：先理解 Spring 的基础，再学习如何使用 Spring 解决实际的软件开发问题。

## **0.4 为什么作者不直接从 Spring Boot 开始？**

这是我认为这本书在教学设计上非常重要的地方。

现在很多 Spring Boot Tutorial 的学习路线是：

![CleanShot 2026-12-13 at 3.49.21 PM](./assets/CleanShot%202026-12-13%20at%203.49.21%20PM-7148166.png)

Spring Boot 帮助开发者自动完成大量 Configuration，但这种便利性也隐藏了许多底层机制。

对于已经理解 Spring Framework 的开发者，这是一件好事；对于初学者，却可能让很多事情看起来像是 Magic。

你知道代码可以运行，却不知道为什么可以运行。

这本书采取的是 **Foundation-first Approach**：先理解机制，再理解如何利用机制开发软件。

## **0.5 About the code**

作者提供了大约 70 个 Example Projects，每个 Project 都使用 Maven，并且作者使用 IntelliJ IDEA 进行开发。

作者建议读者一边阅读，一边亲自实现 Example Project，之后再与作者提供的 Source Code 进行比较。

## **0.6 阅读这本书时需要注意的版本问题**

你上传的是 2021 年出版的 First Edition，书中的 Example Projects 主要使用 Java 11 和 Spring Framework 5.x。

因此，之后可能会遇到一些旧的 API、Dependency Version 和 Package Name。

例如：

| 书中的旧写法       | 较新的 Spring 6 环境 |
| ------------------ | -------------------- |
| `javax.annotation` | `jakarta.annotation` |
| `javax.servlet`    | `jakarta.servlet`    |
| Java 11            | 最低 Java 17         |
| Spring Framework 5 | Spring Framework 6   |

这些是版本差异，不代表书中介绍的核心设计思想已经过时。

后续陪读时，我会区分书中原本的内容与补充知识，并在遇到重要的版本差异时单独解释，而不是直接把书中的写法替换掉。

## **0.7 这本书能够让你学到什么程度？**

作者也明确说明，Spring 是一个庞大的 Ecosystem，不可能通过一本书学完所有内容。

这本书的目标是建立一个扎实的 Spring Foundation，让你能够继续学习更复杂的技术。

![CleanShot 2026-12-13 at 3.49.49 PM](./assets/CleanShot%202026-12-13%20at%203.49.49%20PM.png)

## **0.8 Key Takeaway**

对于你的情况，我建议按照作者安排的 Chapter 顺序阅读，即使某些知识你之前已经学习过，也不要急着跳过。

我们之后的陪读会着重于：

- **What** — 这个技术是什么？
- **Why** — 为什么需要这个技术？它解决了什么问题？
- **How** — 它背后的运行机制是什么？
- **When** — 什么情况下应该使用它？
- **Trade-offs** — 它有什么优势、缺点和限制？

我们的学习目标不是仅仅做到 *knowing how to use Spring*，而是做到 **understanding how Spring works**。

降低的是理解知识的难度，而不是知识本身的深度。

