# **Foreword — Spring Start Here**

**阅读范围：书本第 xi–xii 页（PDF 第 13–14 页）**

这篇 Foreword（序言）不是由本书作者 Laurenţiu Spilcă 撰写，而是由 Victor Rentea 撰写。他是一名 Java Champion、Trainer 和 Consultant，在撰写这篇 Foreword 时，已经拥有 15 年使用 Spring 开发应用程序的经验。

![CleanShot 2026-12-13 at 3.21.56 PM](./assets/CleanShot%202026-12-13%20at%203.21.56%20PM.png)

整篇 Foreword 主要想告诉读者三个事情：

- 为什么 Spring 会诞生，以及为什么它如此成功？
- 为什么 Spring 虽然流行，却很难学习？
- 为什么这本书适合作为学习 Spring 的起点？

## **0.1 Spring 的诞生与历史背景**

原文首先提到，Spring 在 2000 年代初期诞生，最初是作为 EJB 的替代方案。

要理解这句话，我们需要先了解当时的 Java ecosystem。

### **0.1.1 什么是 EJB？**

EJB（Enterprise JavaBeans）是早期 Java Enterprise 应用程序使用的一种标准组件技术。

当开发者使用 Java 开发银行系统、电商系统、企业管理系统时，除了 Business Logic，还需要处理很多共同的问题，例如：

- Transaction Management
- Security
- Object Lifecycle Management
- Remote Communication
- Concurrency

EJB 的目的就是让开发者不需要从零开始实现这些功能。

但是，早期的 EJB 存在一些问题，例如开发方式复杂、配置繁琐、依赖特定的 Application Server，以及测试不方便。

开发者开始思考：

**为什么我只是想实现一个简单的 Business Logic，却需要遵循这么多复杂的技术规则？**

Spring 就是在这样的背景下诞生的。

### **0.1.2 为什么 Spring 能够成功？**

Victor Rentea 认为 Spring 成功主要有三个原因。

| 原因                             | 解释                                         |
| -------------------------------- | -------------------------------------------- |
| Simplicity of programming model  | 开发方式更加简单，可以使用普通的 Java Object |
| Variety of features              | 提供大量开发应用程序所需要的功能             |
| Third-party library integrations | 能够方便地整合其他 Library 和 Framework      |

Spring 的设计思路并不是要求开发者重新发明所有技术，而是提供一套机制，将不同技术整合起来，降低开发复杂度。

随着时间发展，Spring 从一个相对简单的 Framework，逐渐发展成庞大的 ecosystem。

![CleanShot 2026-12-13 at 3.20.34 PM](./assets/CleanShot%202026-12-13%20at%203.20.34%20PM.png)

### **0.1.3 Java EE 和 Jakarta EE 又是什么关系？**

Foreword 也提到 Oracle 停止了 Java EE 8 后续的直接发展，并由社区通过 Jakarta EE 继续维护和发展。

你可以暂时这样理解：

| 名称             | 含义                                                         |
| ---------------- | ------------------------------------------------------------ |
| Java SE          | Java 的基础平台                                              |
| Java EE          | 在 Java SE 基础上，为企业应用开发提供的一系列标准和 API      |
| Jakarta EE       | Java EE 移交给 Eclipse Foundation 后继续发展的平台           |
| EJB              | Java EE / Jakarta EE 中的一项组件技术                        |
| Spring Framework | 独立发展的 Application Framework，能够使用部分 Java EE / Jakarta EE 的标准和 API |
| Spring Boot      | 简化 Spring 应用程序开发与配置的项目                         |

需要注意，Spring 与 Jakarta EE 并不是完全互相排斥的技术。Spring 也会使用 Jakarta EE 中的一些 API，例如 Servlet API。

这些历史背景是为了帮助你理解 Spring 的设计动机，不需要现在就深入学习 EJB 或整个 Jakarta EE。

## **0.2 为什么 Java Developer 必须学习 Spring？**

Foreword 提到，根据当时的调查，超过一半的 Java 应用程序使用 Spring。

Victor Rentea 也根据自己为数百家公司提供培训的经验指出，他接触的开发团队几乎都在使用 Spring。

这里真正重要的概念是 **Existing Codebase**。

当你进入一家公司成为 Java Developer 时，你通常并不是从零开始开发一个全新的系统，而是接触一个已经运行了几年的系统。

你的工作可能包括：

- 阅读现有的代码。
- 修复 Bug。
- 实现新的 Business Requirements。
- 重构现有代码。
- 编写和维护 Test。
- 理解其他 Developer 的设计决策。

因此，学习 Spring 不仅是为了开发自己的应用程序，也是为了有能力理解和维护别人开发的应用程序。

**注意：** 本书出版于 2021 年，超过一半的使用比例是当时的调查结果，不应直接视为 2026 年的最新统计数据。

## **0.3 为什么 Spring 很难学习？**

Victor Rentea 指出了三种传统学习资源的问题。

| 学习资源                  | 存在的问题                                                   |
| ------------------------- | ------------------------------------------------------------ |
| Official Documentation    | 内容长达数千页，包含大量特定场景的技术细节，不适合直接作为入门教材 |
| Online Videos & Tutorials | 往往难以让学习者真正投入并理解知识                           |
| Technical Books           | 部分书籍花费大量篇幅讨论实际开发中不常遇到的内容             |

例如，很多 Spring Boot Tutorial 一开始就教你：

```
@SpringBootApplication
public class Application {
    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }
}
```

然后马上教你：

```
@RestController
public class UserController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello World";
    }
}
```

你成功运行了程序，但是你可能不知道：

- 为什么加上 `@RestController`，这个 Class 就能处理 HTTP Request？
- 谁创建了 `UserController` Object？
- 谁调用了 `hello()`？
- 为什么不需要自己使用 `new`？
- Tomcat 是什么时候启动的？
- Spring Framework 和 Spring Boot 分别做了什么？

你知道了 **How to use it**，却不知道 **How it works**。

这也是你之前学习 Spring Boot、Spring MVC 和 MyBatis 时，感觉知识不够系统化的原因之一：你接触了许多功能，但它们之间的底层关系还没有完全建立起来。

## **0.4 这本书有什么特别之处？**

Victor Rentea 认为这本书的优势不在于它包含最多的知识，而在于它选择了最重要的知识，并且按照合理的顺序介绍。

### **0.4.1 Learn what you need and learn it well**

这也是本书的副标题。

它的意思不是只学习简单的知识，而是：

**优先学习真正重要的知识，并且深入理解这些知识。**

Spring ecosystem 非常庞大，你不可能在开始工作之前掌握所有内容。

与其浅层学习几十种 Spring 技术，不如先真正理解 Spring 的核心机制。

### **0.4.2 Progressive Learning**

Victor Rentea 特别欣赏这本书逐步揭示复杂概念，并在后面的章节重复应用这些概念的教学方式。

从本书的目录就可以看出这种设计：

![CleanShot 2026-12-13 at 3.21.10 PM](./assets/CleanShot%202026-12-13%20at%203.21.10%20PM.png)

作者不会一开始就要求你开发完整的 Web Application，而是先让你理解 Spring 的基础机制，然后利用这些机制开发越来越复杂的应用程序。

### **0.4.3 Understanding what happens under the hood**

Foreword 有一个值得注意的表达：

> In an ecosystem dominated by Spring Boot, I find it very useful to sneak a peek under the hood.

这里的 **under the hood** 原本指打开汽车的引擎盖，看看内部的 Engine 如何运作。

在 Programming 中，它指的是理解技术背后的内部机制，而不只是学习如何使用它。

例如：

| 只知道如何使用           | 理解 under the hood                              |
| ------------------------ | ------------------------------------------------ |
| 使用 `@Autowired`        | 理解 Dependency Injection 如何发生               |
| 使用 `@Transactional`    | 理解 Spring AOP 如何实现 Transaction Management  |
| 使用 `@RestController`   | 理解 HTTP Request 如何被分发给 Controller        |
| 使用 Spring Boot Starter | 理解 Dependency Management 和 Auto-configuration |

这也是为什么即使现在有 Spring Boot，学习 Spring Framework 本身仍然非常有价值。

Spring Boot 隐藏了许多配置细节，但并不代表这些机制消失了。

### **0.4.4 同时关注 Legacy 和 Modern Technology**

本书不仅帮助读者理解较早的 Spring 项目，还会介绍一些在本书出版时较新的技术。

| 技术                  | 简单理解                                      |
| --------------------- | --------------------------------------------- |
| Legacy Spring Project | 较早开发、仍然需要维护的 Spring 项目          |
| Feign Client          | 简化不同 Application 之间的 HTTP 调用         |
| Reactive Programming  | 一种能够处理异步数据流的 Programming Paradigm |

作为 Java Developer，你不仅可能参与新的项目，也可能需要维护 Legacy System。因此，理解不同阶段的技术设计是有价值的。

这些技术目前不需要深入理解，后续章节会逐步介绍相关内容。

## **0.5 不要只阅读，要动手实验**

Foreword 最后建议，当你遇到复杂的概念时，不要犹豫，应该动手编写和运行代码。

我认为对于学习 Framework，特别有效的方式是：

![CleanShot 2026-12-13 at 3.21.26 PM](./assets/CleanShot%202026-12-13%20at%203.21.26%20PM.png)

这种方法比单纯复制代码或者背诵 Annotation 更容易建立长期的理解。

## **0.6 Key Takeaways**

整篇 Foreword 最重要的内容可以总结为：

- Spring 最初是为了降低 Java Enterprise 应用程序的开发复杂度而诞生的。
- Spring 的价值在于简单的 Programming Model、丰富的功能以及强大的 Integration 能力。
- 学习 Spring 的困难不只是知识量大，也在于学习资源缺乏合理的知识顺序。
- 应该先理解 Spring Framework 的核心机制，再学习 Spring Boot 提供的便利功能。
- 学习目标不只是让代码能够运行，而是理解代码为什么能够运行。

以上是对 Foreword 两页内容的讲解，其中 EJB、Jakarta EE、代码示例和学习方法是我为了帮助你理解原文而补充的背景知识，并非原文逐句翻译。

结合你已经完成 Java SE，但希望重新系统化学习 Spring 的情况，这本书的教学顺序很适合你。你不需要先完整学习 Jakarta EE 才开始阅读。

**这本书的核心学习理念：Simplify the learning process, not the knowledge.** 让学习过程变得简单，而不是把重要的知识简化掉。
