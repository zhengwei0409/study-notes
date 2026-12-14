# **Preface（前言）**

**阅读范围：**《Spring Start Here》xiii–xiv 页（PDF 第 15–16 页）。

在 Preface 中，作者 Laurențiu Spilcă 并没有开始讲解 Spring 的技术知识，而是解释了三个重要问题：

- 为什么他要写这本书？
- 为什么初学者应该尽早学习 Spring？
- 为什么现代 Software Development 的学习方式需要改变？

## **0.1 Spring 不应该是有经验的 Developer 才学习的技术**

作者从 2009 年开始担任 Java Trainer，教过数千名不同经验水平的 Developer，包括大学生和大型企业中有多年工作经验的 Developer。

通过多年的教学经验，他发现 Spring 应该是 Java Developer 在学习初期就接触的技术。

原文：

> Apps today are no longer implemented with vanilla languages—almost everything relies on frameworks.

这里的 **vanilla languages** 指的是不使用额外 Framework，主要依靠 Programming Language 本身及其 Standard Library 进行开发。

例如，假设你要开发一个 Java Backend Application：

| 功能              | Vanilla Java 开发方式                | 使用 Framework                |
| ----------------- | ------------------------------------ | ----------------------------- |
| 管理 Object       | 自己创建和管理                       | Spring IoC Container          |
| 处理 HTTP Request | 自己实现相关处理机制，或使用底层 API | Spring MVC                    |
| 操作 Database     | JDBC                                 | Spring Data                   |
| 管理 Transaction  | 手动控制                             | Spring Transaction Management |

这个表格是我补充的例子，帮助你理解作者的意思。

现代 Software Development 并不是单纯地使用 Programming Language 编写所有功能，而是利用已经存在的 Framework，再结合自己的代码完成 Application。

因此，作者认为学习 Spring 不应该等到你成为有经验的 Java Developer 之后才开始。

## **0.2 为什么作者决定写这本书？**

在作者开始写这本书之前，市面上其实已经存在大量 Spring 学习资源，例如 Books、Tutorials、Articles 和 Videos。

但是，他的学生依然反映这些学习材料很难理解。

作者发现，问题并不是这些资源的质量不好，而是它们通常假设读者已经具备一定的 Software Development Experience。

例如，一个 Spring Tutorial 可能一开始就告诉你：

```
@RestController
public class UserController {

    @Autowired
    private UserService userService;
}
```

然后直接解释如何实现一个 REST API。

但是，初学者可能会产生很多疑问：

- 为什么不需要使用 `new` 创建 `UserService`？
- 谁负责创建这些 Object？
- `@Autowired` 背后发生了什么？
- Spring 如何知道哪个 Method 应该被执行？
- 为什么添加一个 Annotation 就能实现某种功能？

如果学习材料假设你已经知道这些概念，你可能可以跟着 Tutorial 写出能够运行的 Application，却不知道它为什么能够运行。

这就是作者想解决的问题。

**他希望写一本只要求读者具备基本 Java 知识，就能够系统地学习 Spring 的书。** 不需要先成为有经验的 Developer，也不需要有使用其他 Framework 的经验。

## **0.3 Technology 改变了，学习方式也应该改变**

这是整个 Preface 中最值得思考的部分。

作者认为，以前的 Software Development 学习方式，与现在应该采用的学习方式有所不同。

### **0.3.1 传统学习方式：Linear Learning**

![CleanShot 2026-12-13 at 3.29.45 PM](./assets/CleanShot%202026-12-13%20at%203.29.45%20PM.png)

这种学习方式认为，你应该先掌握 Programming Language 的大量知识，然后才开始学习 Framework。

在过去，Application 相对没有现在那么依赖 Framework，因此一个人即使只掌握 Programming Language，也可能找到 Developer 的工作。

但是作者认为，在现代 Software Development 中，花大量时间提前掌握一门 Programming Language 的所有细节，已经不是快速获得实际开发能力的理想方式。

### **0.3.2 现代学习方式：Tree-like Learning**

作者建议，当你掌握 Programming Language 的 Fundamentals，并且能够熟练运用基本知识之后，就应该开始学习 Application Framework。

![CleanShot 2026-12-13 at 3.29.57 PM](./assets/CleanShot%202026-12-13%20at%203.29.57%20PM.png)

学习不再是一条直线，而是像一棵树一样，不断发展出新的知识分支。

例如：

当你学习 Spring MVC 时，你可能会发现自己需要进一步理解 HTTP。当你学习 Spring Data 时，你可能需要进一步理解 SQL、JDBC 和 Transaction。当你学习 Spring Security 时，你又会接触 Authentication 和 Authorization。

你不需要提前学完所有相关知识，才允许自己开始学习 Spring。你可以在学习 Spring 的过程中，根据实际需要深入学习其他知识。

**这也不意味着 Java Fundamentals 不重要，而是你不需要在开始学习 Framework 之前穷尽 Java 的所有知识。**

## **0.4 这本书采用什么教学方式？**

作者设计这本书时，采用了循序渐进的学习方式，将两种内容结合起来：

![CleanShot 2026-12-13 at 3.30.25 PM](./assets/CleanShot%202026-12-13%20at%203.30.25%20PM.png)

作者希望读者不仅能够快速建立 Spring 的基础知识，也能够利用这些基础继续学习更复杂的技术。

这也解释了为什么书名叫作：

**Spring Start Here — Learn What You Need and Learn It Well**

它强调的不是一次性学完 Spring 的所有功能，而是先掌握真正重要的知识，并且把这些知识理解透彻。

## **0.5 这对你目前的学习有什么启发？**

你之前已经学习过 Java SE、Maven、Spring MVC、MyBatis 和一些 Spring Boot 的知识，但是你觉得这些知识比较零散，缺乏一个完整的学习体系。

这本书的教学理念正好适合你目前的情况。

你不需要重新从 Java SE 开始，也不需要先完整学习 Jakarta EE，才开始阅读这本书。

接下来应该做的是建立一个完整的 Mental Model，理解 Spring 各项技术之间的关系，以及它们为什么能够一起工作。

例如，理解 IoC、DI、Spring Context 和 AOP 之后，你之前学习过的 Spring MVC、Spring Boot 等知识也会逐渐连接起来。

## **0.6 Key Takeaways**

| 核心观点                              | 含义                                           |
| ------------------------------------- | ---------------------------------------------- |
| Framework-first after fundamentals    | 掌握 Java Fundamentals 后就可以开始学习 Spring |
| Minimal foundational knowledge        | 不需要拥有丰富的开发经验才能学习 Framework     |
| Linear → Tree-like Learning           | 从单一线性学习转向多分支学习                   |
| Theory + Practice                     | 不仅要知道怎么使用，还要理解为什么             |
| Learn what you need and learn it well | 优先掌握核心知识，并深入理解                   |

我认为整个 Preface 最重要的启发是：

**学习的顺序不应该由技术知识的完整性决定，而应该由知识之间的依赖关系和实际需求决定。**

不需要学完所有东西才开始，但对于那些真正重要的基础知识，一定要理解透彻。

