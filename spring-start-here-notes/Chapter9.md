# Chapter 9 — Using the Spring web scopes

## **9.0 Introduction**

在 Chapter 5，我们学习了 Spring 如何管理 bean 的 life cycle，也认识了两种 bean scope，分别是 Singleton 和 Prototype。

后来，在 Chapter 7 和 Chapter 8，我们开始进入 web application 的世界，学习如何使用 Spring MVC 接收 HTTP request、处理用户提交的数据，以及返回 dynamic view。

这一章，作者将这两部分的知识结合起来。

我们会学习 Spring 如何根据 web application 本身的特点来管理 bean 的 life cycle。

为了让你理解为什么需要这些新的 bean scopes，作者会带我们逐步开发一个简单的 **login functionality**。

------

### **9.0.1 从我们熟悉的 Bean scopes 开始**

假设我们有一个 `UserService`。

```
@Component
public class UserService {

}
```

当 `ControllerA` 需要使用 `UserService` 时，Spring 会提供一个 instance 给它。

现在，`ControllerB` 也需要使用 `UserService`。

这时候，Spring 应该创建一个新的 instance，还是使用之前已经创建好的 instance？

这取决于我们为这个 bean 设置的 **scope**。

如果使用默认的 Singleton scope，两个 Controller 就会共享同一个 instance。

```mermaid
flowchart TD
    A[Controller A] --> C[UserService Instance #1]
    B[Controller B] --> C

    style C fill:#d4edda,stroke:#28a745,color:#000
```

如果我们将它修改成 Prototype scope：

```
@Component
@Scope("prototype")
public class UserService {

}
```

那么每当有 object 向 Spring 获取这个 bean 时，Spring 就会创建一个新的 instance。

```mermaid

flowchart TD
    A[Controller A] --> C[UserService Instance #1]
    B[Controller B] --> D[UserService Instance #2]

    style C fill:#d4edda,stroke:#28a745,color:#000
    style D fill:#dbeafe,stroke:#2563eb,color:#000

```

这些都是我们在 Chapter 5 已经学习过的内容。

无论是普通的 Spring application，还是 web application，我们都可以使用这两种 scope。

但是，web application 有一个特点。

它的运行过程涉及 HTTP request 和 HTTP session，而这些东西本身就拥有各自的 life cycle。

Spring 利用了这个特点，为我们提供了另外几种管理 bean 的方式。

让我们通过一个实际的例子来理解。

------

### **9.0.2 我们要开发一个 Login 功能**

假设现在你正在开发一个 shopping website。

用户打开网站之后，可以通过一个 login form 登录自己的 account。

```
<form action="/login" method="post">

    Username:
    <input type="text" name="username">

    Password:
    <input type="password" name="password">

    <button type="submit">Login</button>

</form>
```

根据我们在 Chapter 8 学习的知识，当用户填写 username 和 password，然后点击 Login 时，browser 就会发送一个 HTTP POST request 给 server。

```mermaid

sequenceDiagram
    participant U as User
    participant B as Browser
    participant S as Server

    U->>B: Enter username and password
    U->>B: Click Login
    B->>S: POST /login
    Note over S: Verify credentials
    S-->>B: Login successful

```

Server 收到 username 和 password 之后，就会验证这些信息是否正确。

这里的 username 和 password 合称为 **credentials**，也就是用户用来证明自己身份的信息。

现在，我们决定创建一个专门负责处理 login 的 object。

```
@Component
public class LoginProcessor {

    private String username;
    private String password;

    public boolean login() {
        // Verify credentials
    }

    // Getters and setters
}
```

这个 object 会暂时保存用户提交的 credentials，并负责执行 login logic。

到这里，一切看起来都很合理。

直到第二个用户出现。

------

### **9.0.3 第一个需求 — 每个 HTTP request 拥有独立的 Object**

假设 Alice 和 Bob 同时尝试 login。

| User  | Username | Password |
| ----- | -------- | -------- |
| Alice | alice    | 123456   |
| Bob   | bob      | 888888   |

由于我们没有特别指定 `LoginProcessor` 的 scope，因此 Spring 默认会使用 Singleton scope。

这意味着 Alice 和 Bob 会共享同一个 `LoginProcessor` instance。

```mermaid

flowchart TD
    A[Alice] --> C[HTTP Request 1]
    B[Bob] --> D[HTTP Request 2]

    C --> E["LoginProcessor Instance #1"]
    D --> E

    E --> F["username<br/>password"]

    style E fill:#f8d7da,stroke:#dc3545,color:#000
    style F fill:#f8d7da,stroke:#dc3545,color:#000

```

假设 Alice 的 HTTP request 先开始执行。

此时，`LoginProcessor` 内部的数据是：

```
username = "alice";
password = "123456";
```

但是，在 Alice 的 login logic 真正执行之前，Bob 的 HTTP request 也开始执行了。

由于使用的是同一个 object，Bob 提交的数据会覆盖原本的数据。

```
username = "bob";
password = "888888";
```

现在，当 Alice 的 request 继续执行 `login()` 时，使用的却可能是 Bob 的 credentials。

这就是之前在 Chapter 5 提到的，多个 thread 共享 mutable state 可能产生的问题。

显然，我们希望 Alice 和 Bob 各自拥有独立的 `LoginProcessor`。

而且，当 login 验证完成之后，我们也没有必要继续保存用户提交的 password。

换句话说，`LoginProcessor` 最理想的 life cycle，刚好就是一个 HTTP request 的 life cycle。

Spring 正好提供了这样的 scope。

**Request scope**

```
@Component
@RequestScope
public class LoginProcessor {

    private String username;
    private String password;

}
```

使用 Request scope 之后，Spring 会为每一个使用该 bean 的 HTTP request 提供一个独立的 instance。

```mermaid

flowchart TD
    subgraph R1["HTTP Request #1"]
        A[Alice] --> B["LoginProcessor #1<br/>username = alice<br/>password = 123456"]
        B --> C[Verify credentials]
        C --> D[Request ends]
    end

    subgraph R2["HTTP Request #2"]
        E[Bob] --> F["LoginProcessor #2<br/>username = bob<br/>password = 888888"]
        F --> G[Verify credentials]
        G --> H[Request ends]
    end

    style B fill:#d4edda,stroke:#28a745,color:#000
    style F fill:#dbeafe,stroke:#2563eb,color:#000

```

现在，两个用户的数据就不会互相影响了。

当各自的 HTTP request 结束时，对应的 bean life cycle 也随之结束。

**Request scope 和 Prototype scope 有什么区别？**

你可能会觉得它们很相似，因为两者都会创建新的 instance。

但它们创建新 instance 的依据有所不同。

假设在同一个 HTTP request 的处理过程中，我们向 Spring 获取同一个 bean 三次。

| 获取次数 | Prototype scope | Request scope |
| -------- | --------------- | ------------- |
| 第一次   | Instance #1     | Instance #1   |
| 第二次   | Instance #2     | Instance #1   |
| 第三次   | Instance #3     | Instance #1   |

Prototype scope 每次获取都会创建新的 instance。

Request scope 则会在同一个 HTTP request 内重复使用相同的 instance，直到下一个 HTTP request 到来并使用这个 bean 时，才会创建另一个 instance。

**Request scope 的管理依据是 HTTP request。**

------

### **9.0.4 第二个需求 — 让用户保持 Login 状态**

现在，我们已经成功实现了 login 验证。

Alice 输入正确的 username 和 password，server 验证成功，并告诉她：

> Login successful!

接着，Alice 想查看自己的购物订单，于是点击了 My Orders。

Browser 发送一个新的 HTTP request。

```
GET /orders
```

但是，刚才负责处理 login 的 `LoginProcessor` 是 request-scoped bean。

它的 life cycle 已经随着之前的 HTTP request 结束了。

```mermaid

sequenceDiagram
    participant B as Browser
    participant S as Server

    B->>S: POST /login
    Note over S: Create LoginProcessor
    Note over S: Verify credentials
    S-->>B: Login successful
    Note over S: LoginProcessor life cycle ends

    B->>S: GET /orders
    Note over S: Who is this user?

```

问题出现了。

**Server 怎么知道现在访问 `/orders` 的用户，就是刚才已经成功 login 的 Alice？**

我们当然不希望 Alice 每访问一个新的页面，都需要重新输入 username 和 password。

因此，我们需要将某些信息保留得更久一点。

这里有一个很重要的区别。

验证完成之后，我们已经不需要 Alice 的 password 了。

但是，我们仍然需要知道当前已经 login 的用户是 Alice。

| 数据               | 需要保留多久              |
| ------------------ | ------------------------- |
| Password           | 完成 login 验证即可       |
| Logged-in username | 在用户保持 login 状态期间 |

这两份数据拥有不同的 life cycle，因此我们可以交给不同的 object 来管理。

**引入 HTTP session**

还记得 HTTP session 吗？

HTTP 本身是 stateless 的，每一个 HTTP request 都是独立的。

为了让 server 能够识别来自同一个 client 的多个 HTTP request，我们可以使用 HTTP session。

通常，server 会通过 session ID 来识别 session，而 browser 会通过 cookie 携带这个 ID。

例如：

```mermaid

sequenceDiagram
    participant B as Browser
    participant S as Server

    B->>S: POST /login
    Note over S: Create HTTP Session
    Note over S: Store username = Alice
    S-->>B: Set-Cookie: JSESSIONID=ABC123

    B->>S: GET /orders
    Note over B,S: Cookie: JSESSIONID=ABC123
    Note over S: Find session ABC123
    S-->>B: Alice's Orders

    B->>S: GET /profile
    Note over B,S: Cookie: JSESSIONID=ABC123
    S-->>B: Alice's Profile

```

只要这些 HTTP request 属于同一个有效的 HTTP session，server 就能够通过 session 找回之前保存的信息。

既然 HTTP session 本身已经能够跨越多个 HTTP request，那么我们就可以让 Spring 管理一个与 HTTP session 拥有相同 life cycle 的 bean。

这就是第二种 web scope。

**Session scope**

```
@Component
@SessionScope
public class LoggedUserManagementService {

    private String username;

    // Getter and setter
}
```

当 Alice 成功 login 时，我们将她的 username 保存在这个 object 里面。

之后，即使 Alice 发送多个不同的 HTTP request，只要它们属于同一个 session，Spring 就会让它们使用同一个 `LoggedUserManagementService` instance。

```mermaid

flowchart TD
    subgraph S1["Alice's HTTP Session"]
        A1[POST /login] --> A4
        A2[GET /orders] --> A4
        A3[GET /profile] --> A4

        A4["LoggedUserManagementService #1<br/>username = Alice"]
    end

    subgraph S2["Bob's HTTP Session"]
        B1[POST /login] --> B4
        B2[GET /orders] --> B4
        B3[GET /profile] --> B4

        B4["LoggedUserManagementService #2<br/>username = Bob"]
    end

    style A4 fill:#d4edda,stroke:#28a745,color:#000
    style B4 fill:#dbeafe,stroke:#2563eb,color:#000

```

Alice 和 Bob 分别拥有自己的 session，因此也拥有各自独立的 bean instance。

当 HTTP session 过期或者被主动 invalidated 时，对应的 session-scoped bean 的 life cycle 也会结束。

现在，我们已经可以让用户保持 login 状态了。

------

### **9.0.5 第三个需求 — 统计整个网站的 Login 次数**

目前，我们的 application 已经能够验证用户身份，并且记住已经 login 的用户。

假设现在网站的 administrator 想增加一个简单的功能。

他希望知道，自从 application 启动以来，整个网站一共收到了多少次 login request。

例如：

| 事件                 | Total login attempts |
| -------------------- | -------------------- |
| Alice 尝试 login     | 1                    |
| Bob 尝试 login       | 2                    |
| Tom 尝试 login       | 3                    |
| Alice 再次尝试 login | 4                    |
| Bob 再次尝试 login   | 5                    |

这里统计的是所有 login attempts，包括失败的尝试。

为了实现这个功能，我们可以创建一个负责记录次数的 object。

```
public class LoginCountService {

    private int count = 0;

}
```

每收到一个 login request，就将 `count` 增加一次。

现在，让我们尝试使用刚才学习的 scope 来管理这个 object。

**如果使用 Request scope**

```mermaid

flowchart TD
    A[Login Request #1] --> D["Counter #1<br/>count = 1"]
    B[Login Request #2] --> E["Counter #2<br/>count = 1"]
    C[Login Request #3] --> F["Counter #3<br/>count = 1"]

```

每一个 HTTP request 都会获得一个全新的 counter。

因此，之前的数字无法累积起来。

**如果使用 Session scope**

```mermaid

flowchart TD
    A[Alice's Session] --> D["Counter #1<br/>count = 2"]
    B[Bob's Session] --> E["Counter #2<br/>count = 2"]
    C[Tom's Session] --> F["Counter #3<br/>count = 1"]

```

现在，counter 已经能够跨越多个 HTTP request 了。

但是，每一个 session 都拥有自己的 counter。

我们想要的是整个网站共享的一个 counter，无论哪个用户尝试 login，都应该增加同一个数字。

因此，我们需要将这个 object 的 scope 再扩大一些。

**Application scope**

```
@Component
@ApplicationScope
public class LoginCountService {

    private int count = 0;

}
```

使用 Application scope 之后，整个 web application 会共享同一个 bean instance。

```mermaid

flowchart TD
    subgraph APP["Web Application"]
        A["Alice's Session<br/>2 attempts"] --> D
        B["Bob's Session<br/>2 attempts"] --> D
        C["Tom's Session<br/>1 attempt"] --> D

        D["LoginCountService #1<br/>count = 5"]
    end

    style D fill:#fef3c7,stroke:#d97706,color:#000

```

即使 Alice 退出 login，她的 HTTP session 结束了，这个 counter 仍然存在。

即使 Bob 关闭 browser，这个 counter 也不会因此消失。

只要 web application 仍然运行，这个 bean 就可以继续存在。

当然，由于这是一个共享的 mutable object，实际实现时还需要考虑 thread safety。这部分我们留到后面的 section 再讨论。

------

### **9.0.6 从整体上理解这三种 Web scopes**

现在，让我们暂时放下 Java annotation，从整个 web application 的角度来看它们之间的关系。

一个 web application 可以同时拥有多个 HTTP session，而每个 HTTP session 又可以包含多个 HTTP request。

```mermaid

flowchart TD
    APP["Web Application<br/>Application Scope"]

    APP --> S1["Alice's Session<br/>Session Scope"]
    APP --> S2["Bob's Session<br/>Session Scope"]

    S1 --> R1["Request #1<br/>Request Scope"]
    S1 --> R2["Request #2<br/>Request Scope"]

    S2 --> R3["Request #3<br/>Request Scope"]
    S2 --> R4["Request #4<br/>Request Scope"]

    style APP fill:#fef3c7,stroke:#d97706,color:#000
    style S1 fill:#dbeafe,stroke:#2563eb,color:#000
    style S2 fill:#dbeafe,stroke:#2563eb,color:#000
    style R1 fill:#d4edda,stroke:#28a745,color:#000
    style R2 fill:#d4edda,stroke:#28a745,color:#000
    style R3 fill:#d4edda,stroke:#28a745,color:#000
    style R4 fill:#d4edda,stroke:#28a745,color:#000

```

假设上图中的每一个 HTTP request 都使用了这三种 bean。

那么在整个过程中，Spring 总共会创建：

| Bean scope        | Instance 数量 | Life cycle           |
| ----------------- | ------------- | -------------------- |
| Request scope     | 4             | 一个 HTTP request    |
| Session scope     | 2             | 一个 HTTP session    |
| Application scope | 1             | 一个 web application |

你可以看到，随着 scope 的扩大，能够共享同一个 instance 的范围也越来越大。

**Application scope 和 Singleton scope 是一样的吗？**

它们确实非常相似，而且在我们目前开发的简单 Spring Boot application 中，表现通常也很接近。

不过，它们定义共享范围的依据有所不同。

| Scope       | 共享范围                            |
| ----------- | ----------------------------------- |
| Singleton   | Spring `ApplicationContext`         |
| Application | Web application 的 `ServletContext` |

一个 web application 可以拥有多个 Spring `ApplicationContext`，而这些 context 可以共享同一个 `ServletContext`。

现阶段先知道这个区别就足够了。

------

### **9.0.7 Figure 9.1 — 作者接下来的教学安排**

书中第 200 页的 Figure 9.1，其实就是将我们刚才讨论的 login application 拆分成三个阶段来实现。

```mermaid

flowchart TD
    A["Step 1 — Section 9.1<br/>Implement the login logic"]
    B["Request Scope<br/>暂时保存 credentials"]

    C["Step 2 — Section 9.2<br/>Keep the logged-in user details"]
    D["Session Scope<br/>保存已登录用户的信息"]

    E["Step 3 — Section 9.3<br/>Count the login requests"]
    F["Application Scope<br/>记录所有用户的 login 次数"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F

    style B fill:#d4edda,stroke:#28a745,color:#000
    style D fill:#dbeafe,stroke:#2563eb,color:#000
    style F fill:#fef3c7,stroke:#d97706,color:#000

```

作者会在同一个 application 的基础上逐渐增加功能，每增加一个需求，就自然地引入一种新的 web scope。

在这个过程中，我们还会学习如何让 browser 从一个页面 redirect 到另一个页面。

------

### **9.0.8 总结**

结合 Chapter 5 和 Chapter 9 的 introduction，我们目前已经认识了五种 bean scope。

| Bean scope  | Annotation            | Instance 的管理依据                               |
| ----------- | --------------------- | ------------------------------------------------- |
| Singleton   | `@Scope("singleton")` | 每个 Spring context 中的每个 bean definition 一个 |
| Prototype   | `@Scope("prototype")` | 每次向 Spring 获取 bean                           |
| Request     | `@RequestScope`       | 每个 HTTP request 一个                            |
| Session     | `@SessionScope`       | 每个 HTTP session 一个                            |
| Application | `@ApplicationScope`   | 每个 ServletContext 一个                          |

不过，我认为这一段 introduction 最值得理解的是作者为什么选择 login functionality 作为例子。

因为在这样一个简单的功能里面，恰好存在三份需要保留不同时间的数据。

| 数据                 | 需求                       | 适合的 Scope |
| -------------------- | -------------------------- | ------------ |
| Credentials          | 验证完成之后就不再需要     | Request      |
| Logged-in username   | 用户浏览其他页面时仍然需要 | Session      |
| Total login attempts | 所有用户共同使用，持续累积 | Application  |

**当你在设计一个 bean 时，可以先思考这个 object 所保存的数据应该被谁共享、需要保留多久。**

理解了数据本身的需求，选择合适的 bean scope 就会变成一件很自然的事情。
