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



## **9.1 Using the request scope in a Spring web app**

在 Chapter 5，我们已经学习了两种 Spring bean scope。

- **Singleton scope** — Spring 为一个 bean definition 创建一个 instance，大家共同使用这个 instance。
- **Prototype scope** — 每当向 Spring 请求获取这个 bean 时，Spring 都会创建一个新的 instance。

当时我们讨论的主要是普通的 Java application。

但是，进入 Web application 的世界之后，我们开始面对一个新的情况。

**同一个 application，可能同时处理来自成千上万个用户的 HTTP request。**

有些数据只属于某一次 HTTP request，我们希望这些数据在这次 request 处理期间能够被使用，并且在 request 结束之后就不再需要保留。

这就是这一节要介绍的 **Request scope**。

不过，在正式了解它之前，我们先看看它究竟解决了什么问题。

------

### **9.1.1 为什么我们需要 Request scope？**

假设现在你要开发一个简单的 Login 功能。

用户打开一个网页，输入自己的 username 和 password，然后点击 Log in。

Browser 就会发送一个 HTTP POST request 给我们的 application。

```mermaid

flowchart TD
    A["User"]
    B["Browser<br/>Login Form"]
    C["HTTP POST Request<br/>username = natalie<br/>password = password"]
    D["LoginController"]
    E["LoginProcessor"]
    F{"Credentials valid?"}
    G["You are now logged in"]
    H["Login failed"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F -->|Yes| G
    F -->|No| H

```

我们决定把这个功能分成两个 class 来实现。

| Class             | Responsibility                              |
| ----------------- | ------------------------------------------- |
| `LoginController` | 接收 HTTP request，并决定返回什么内容给用户 |
| `LoginProcessor`  | 负责检查 username 和 password 是否正确      |

这里的 username 和 password，统称为 **credentials**，也就是用户用来证明自己身份的信息。

这种设计也符合我们在 Chapter 4 学习过的概念，让每个 object 专注于自己的 responsibility。

现在，我们先尝试实现 `LoginProcessor`。

```
@Component
public class LoginProcessor {

    private String username;
    private String password;

    public boolean login() {
        return "natalie".equals(username)
            && "password".equals(password);
    }

    // getters and setters
}
```

为了简化例子，作者直接在代码中写死了一组正确的 credentials。

| Username | Password |
| -------- | -------- |
| natalie  | password |

暂时不涉及 database，也不涉及真正的 authentication framework，我们先专注于 bean scope。

接着，`LoginController` 可以这样使用它。

```
loginProcessor.setUsername(username);
loginProcessor.setPassword(password);

boolean loggedIn = loginProcessor.login();
```

看起来非常合理，对吧？

如果只有一个用户使用这个 application，确实没有什么问题。

但是，如果两个用户同时尝试 login 呢？

------

### **9.1.2 使用 Singleton scope 会发生什么问题？**

回想一下 Chapter 5。

当我们只使用 `@Component`，没有特别指定 scope 时，Spring 默认会使用什么 scope？

答案是 **Singleton scope**。

```
@Component
public class LoginProcessor {
    // ...
}
```

这意味着 Spring 默认只会为这个 bean definition 创建一个 `LoginProcessor` instance。

无论有多少个用户发送 HTTP request，他们使用的都是同一个 instance。

```mermaid

flowchart TD
    A["User A<br/>natalie"]
    B["User B<br/>john"]

    C["HTTP Request A"]
    D["HTTP Request B"]

    E["LoginController<br/>Singleton"]

    F["LoginProcessor<br/>Singleton<br/><br/>username<br/>password"]

    A --> C
    B --> D

    C --> E
    D --> E

    E --> F

    style F fill:#ffcdd2,stroke:#c62828,color:#000

```

问题就出现在这两个 instance variable 上。

```
private String username;
private String password;
```

它们属于 object。

既然所有 request 共享同一个 object，那么它们自然也共享这两个 variable。

**让我们模拟一下实际发生的情况**

假设现在有两个用户。

| User   | Username | Password |
| ------ | -------- | -------- |
| User A | natalie  | password |
| User B | john     | 123456   |

User A 输入了正确的 credentials，User B 输入了错误的 credentials。

按照预期，User A 应该成功，User B 应该失败。

但是，Tomcat 可以使用不同的 thread 同时处理不同的 HTTP request。

这意味着一个 request 还没有执行完，另一个 request 就可能已经开始执行了。

**Step 1 — User A 发送 Login request**

执行下面两行代码。

```
loginProcessor.setUsername("natalie");
loginProcessor.setPassword("password");
```

此时，`LoginProcessor` 的内部状态是：

```
username = "natalie";
password = "password";
```

但是，User A 的 thread 还没有来得及执行：

```
loginProcessor.login();
```

**Step 2 — User B 也发送 Login request**

User B 的 thread 开始执行。

```
loginProcessor.setUsername("john");
loginProcessor.setPassword("123456");
```

由于两个 request 使用的是同一个 `LoginProcessor` instance，现在它的内部状态变成了：

```
username = "john";
password = "123456";
```

User A 的数据被覆盖了。

**Step 3 — User A 继续执行**

现在 User A 的 thread 继续执行：

```
boolean loggedIn = loginProcessor.login();
```

但是 `login()` 读取到的 credentials 却是：

```
username = "john";
password = "123456";
```

最终返回：

```
false
```

明明 User A 输入了正确的 credentials，却 login 失败了。

整个过程如下。

```mermaid

sequenceDiagram
    participant A as Request A
    participant P as Shared LoginProcessor
    participant B as Request B

    A->>P: setUsername("natalie")
    A->>P: setPassword("password")

    Note over P: username = natalie<br/>password = password

    B->>P: setUsername("john")
    B->>P: setPassword("123456")

    Note over P: username = john<br/>password = 123456

    A->>P: login()
    P-->>A: false

    Note over A: Login failed!

```

这种程序执行结果受到多个 thread 执行顺序影响的问题，称为 **Race Condition**。

这就是为什么我们在 Chapter 5 学习 Singleton scope 时，作者一直强调，Singleton bean 应该尽量设计成 stateless。

所谓 **stateless**，就是这个 object 不需要通过自己的 instance variable 保存某个用户或某次操作特有的状态。

------

### **9.1.3 我们真正需要什么样的 Scope？**

现在我们已经知道问题在哪里了。

重新思考一下 Login 功能的需求。

我们希望：

1. 每一个 HTTP request 都拥有自己的 `LoginProcessor` instance。
2. 在同一个 HTTP request 的处理过程中，始终使用同一个 instance。
3. 不同 HTTP request 之间的数据互相隔离。
4. 当 HTTP request 结束之后，就不再需要这个 instance。

如果 Spring 能够根据 HTTP request 的开始和结束来管理 bean 的 life cycle，就能满足这些需求。

这就是 **Request scope** 的设计目的。

**什么是 Web scope？**

在继续之前，我们先明确两个概念之间的关系。

我们在 Chapter 5 学过，**Bean scope** 是 Spring 用来决定什么时候创建 bean instance、什么时候复用 instance，以及 instance 在什么范围内有效的规则。

在 Web application 中，Spring 提供了一些与 Web application 特有的概念相关联的 bean scope，例如 HTTP request 和 HTTP session。

这些 scope 统称为 **Web scopes**。

本章主要介绍其中三种。

```mermaid

flowchart TD
    A["Spring Bean Scopes"]

    B["General-purpose Scopes<br/>Chapter 5"]
    C["Web Scopes<br/>Chapter 9"]

    D["Singleton Scope"]
    E["Prototype Scope"]

    F["Request Scope<br/>9.1"]
    G["Session Scope<br/>9.2"]
    H["Application Scope<br/>9.3"]

    A --> B
    A --> C

    B --> D
    B --> E

    C --> F
    C --> G
    C --> H

    style F fill:#c8e6c9,stroke:#2e7d32,color:#000

```

所以，Web scope 是一个类别名称，而 Request scope 是属于这个类别的其中一种 bean scope。

当我们说一个 bean 是 **request-scoped bean**，意思就是这个 bean 使用了 Request scope。

**什么是 Request scope？**

Request scope 的规则非常简单。

> 对于每一个使用该 bean 的 HTTP request，Spring 都会提供一个独立的 bean instance。这个 instance 只在该 HTTP request 的处理期间有效。

回到刚才的例子。

如果 `LoginProcessor` 使用 Request scope，Spring 就会这样管理它。

```mermaid

flowchart TD
    A["User A<br/>natalie"]
    B["User B<br/>john"]

    C["HTTP Request A"]
    D["HTTP Request B"]

    E["LoginController<br/>Singleton"]

    F["LoginProcessor A<br/><br/>username = natalie<br/>password = password"]

    G["LoginProcessor B<br/><br/>username = john<br/>password = 123456"]

    A --> C
    B --> D

    C --> E
    D --> E

    E -->|Request A| F
    E -->|Request B| G

    style F fill:#c8e6c9,stroke:#2e7d32,color:#000
    style G fill:#bbdefb,stroke:#1565c0,color:#000

```

现在，即使两个 request 同时执行，它们修改的也是不同的 object。

User A 修改的是 `LoginProcessor A`。

User B 修改的是 `LoginProcessor B`。

它们不会互相覆盖数据。

------

### **9.1.4 同一个用户发送多个 Request 呢？**

这里有一个非常重要的细节，也是书中 **Figure 9.2** 特别想表达的内容。

![CleanShot 2027-01-01 at 3.25.33 PM](./assets/CleanShot%202027-01-01%20at%203.25.33%20PM.png)

假设只有一个用户 Richard。

Richard 第一次输入错误的 password，接着再次尝试 login，这一次输入正确的 password。

虽然两次操作都来自同一个用户，但 Browser 发送了两个不同的 HTTP request。

```mermaid

flowchart TD
    A["Richard"]

    B["HTTP Request 1<br/>First login attempt"]
    C["HTTP Request 2<br/>Second login attempt"]

    D["LoginProcessor<br/>Instance A"]
    E["LoginProcessor<br/>Instance B"]

    F["Login failed"]
    G["Login successful"]

    A --> B
    A --> C

    B --> D
    C --> E

    D --> F
    E --> G

    style D fill:#ffecb3,stroke:#ff8f00,color:#000
    style E fill:#c8e6c9,stroke:#2e7d32,color:#000

```

Spring 依然会提供两个不同的 `LoginProcessor` instance。

为什么？

因为 Request scope 判断是否复用 instance 的依据是 **HTTP request**。

用户的身份并不会决定是否复用这个 instance。

| 情况                                    | 是否使用同一个 instance？ |
| --------------------------------------- | ------------------------- |
| 同一个用户，同一个 HTTP request         | ✅ Yes                     |
| 同一个用户，不同 HTTP request           | ❌ No                      |
| 不同用户，不同 HTTP request             | ❌ No                      |
| 同一个 Browser，连续提交两次 Login form | ❌ No                      |

你可以把它记成一句话。

**One HTTP request, one instance per request-scoped bean definition.**

------

### **9.1.5 如何在 Spring 中实现 Request scope？**

现在我们已经理解了它的设计目的，就可以开始看作者的实际代码了。

本节对应的项目是 `sq-ch9-ex1`。

作者使用了两个我们在 Chapter 8 已经学过的 dependency。

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>

<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-thymeleaf</artifactId>
</dependency>
```

这个 application 主要由三个部分组成。

| Component         | Responsibility                     |
| ----------------- | ---------------------------------- |
| `login.html`      | 提供 Login form，并显示 Login 结果 |
| `LoginController` | 处理 GET 和 POST request           |
| `LoginProcessor`  | 检查用户提交的 credentials         |

我们按照作者的顺序，一步一步实现。

------

### **9.1.6 Step 1 — 创建 Login Page**

*Listing 9.1*

首先，在 `src/main/resources/templates` 下创建 `login.html`。

```
<!DOCTYPE html>
<html lang="en" xmlns:th="http://www.thymeleaf.org">

<head>
    <meta charset="UTF-8">
    <title>Login</title>
</head>

<body>

    <form action="/" method="post">

        Username:
        <input type="text" name="username" />
        <br />

        Password:
        <input type="password" name="password" />
        <br />

        <button type="submit">Log in</button>

    </form>

    <p th:text="${message}"></p>

</body>
</html>
```

这些内容我们在 Chapter 8 已经学习过了，所以这里简单复习一下三个重要的地方。

**① Form 提交到哪里？**

```
<form action="/" method="post">
```

当用户点击 Log in 时，Browser 会发送：

```
POST /
```

**② 提交什么数据？**

```
<input type="text" name="username" />
<input type="password" name="password" />
```

假设用户输入了 `natalie` 和 `password`。

Browser 发送的 HTTP request 大致如下。

```
POST / HTTP/1.1
Host: localhost:8080
Content-Type: application/x-www-form-urlencoded

username=natalie&password=password
```

**③ 如何显示 Login 结果？**

```
<p th:text="${message}"></p>
```

Thymeleaf 会读取 Controller 放进 `Model` 的 `message` attribute，然后将它显示在网页上。

例如：

```
<p>You are now logged in.</p>
```

或者：

```
<p>Login failed!</p>
```

到目前为止，全部都是 Chapter 8 的知识。

------

### **9.1.7 Step 2 — 创建 LoginController**

*Listing 9.2 & 9.3*

现在我们需要一个 Controller 来处理两个不同的操作。

| HTTP Request | Purpose                |
| ------------ | ---------------------- |
| `GET /`      | 获取 Login page        |
| `POST /`     | 提交 Login credentials |

**处理 GET request**

```
@Controller
public class LoginController {

    @GetMapping("/")
    public String loginGet() {
        return "login.html";
    }
}
```

当用户在 Browser 输入 `http://localhost:8080` 时，Spring MVC 会调用 `loginGet()`。

接着 Thymeleaf render `login.html`，用户就可以看到 Login form。

**处理 POST request**

接着，我们添加另一个 method。

```
@PostMapping("/")
public String loginPost(
        @RequestParam String username,
        @RequestParam String password,
        Model model) {

    boolean loggedIn = false;

    if (loggedIn) {
        model.addAttribute(
            "message", "You are now logged in."
        );
    } else {
        model.addAttribute(
            "message", "Login failed!"
        );
    }

    return "login.html";
}
```

这里需要注意这一行。

```
boolean loggedIn = false;
```

为什么作者直接写死 `false`？

因为作者目前只想先实现 Controller 和 View 之间的交互，还没有实现真正的 Login logic。

稍后我们会用 `LoginProcessor` 的执行结果替换它。

目前整个流程是这样的。

```mermaid

flowchart TD
    A["Browser submits Login Form"]
    B["POST /"]
    C["DispatcherServlet"]
    D["LoginController.loginPost()"]
    E["Read username and password<br/>using @RequestParam"]
    F["boolean loggedIn = false"]
    G["Model<br/>message = Login failed!"]
    H["Thymeleaf<br/>login.html"]
    I["HTTP Response"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I

    style F fill:#ffecb3,stroke:#ff8f00,color:#000

```

------

### **9.1.8 Step 3 — 创建 Request-scoped LoginProcessor**

*Listing 9.4*

现在终于来到这一节的重点。

我们创建一个 `LoginProcessor` class，并且让 Spring 使用 Request scope 来管理它。

```
@Component
@RequestScope
public class LoginProcessor {

    private String username;
    private String password;

    public boolean login() {

        String username = this.getUsername();
        String password = this.getPassword();

        if ("natalie".equals(username)
                && "password".equals(password)) {
            return true;
        } else {
            return false;
        }
    }

    // getters and setters
}
```

这里唯一新增的概念就是 `@RequestScope`。

我们分别看看这两个 annotation 的作用。

**`@Component`**

```
@Component
```

告诉 Spring：

> 请将这个 class 注册为 Spring bean，并负责管理它。

这个 annotation 我们在前面的 Chapter 已经学习过了。

**`@RequestScope`**

```
@RequestScope
```

告诉 Spring：

> 请根据当前的 HTTP request 来决定应该使用哪个 bean instance。

它的完整 import 是：

```
import org.springframework.web.context.annotation.RequestScope;
```

两个 annotation 分别回答不同的问题。

| Annotation      | 回答的问题                                 |
| --------------- | ------------------------------------------ |
| `@Component`    | Spring 需要管理哪个 class？                |
| `@RequestScope` | Spring 应该如何管理这个 bean 的 instance？ |

这也和我们在 Chapter 5 学习 Prototype scope 时的做法非常相似。

```
// Singleton scope
@Component
public class LoginProcessor {
}
// Prototype scope
@Component
@Scope("prototype")
public class LoginProcessor {
}
// Request scope
@Component
@RequestScope
public class LoginProcessor {
}
```

你会发现，Spring 的设计很灵活。

同一个 class 的 business logic 可以保持不变，只需要改变它的 scope，Spring 就会改变管理这个 object 的方式。

------

### **9.1.9 Step 4 — 将 LoginProcessor 注入 LoginController**

书中 Listing 9.3 展示了尚未完成的 Controller，Listing 9.4 展示了 `LoginProcessor`，但没有完整列出两者连接后的代码。

这里我帮你把它们组合起来，方便理解整个执行过程。

```
@Controller
public class LoginController {

    private final LoginProcessor loginProcessor;

    public LoginController(LoginProcessor loginProcessor) {
        this.loginProcessor = loginProcessor;
    }

    @GetMapping("/")
    public String loginGet() {
        return "login.html";
    }

    @PostMapping("/")
    public String loginPost(
            @RequestParam String username,
            @RequestParam String password,
            Model model) {

        loginProcessor.setUsername(username);
        loginProcessor.setPassword(password);

        boolean loggedIn = loginProcessor.login();

        if (loggedIn) {
            model.addAttribute(
                "message", "You are now logged in."
            );
        } else {
            model.addAttribute(
                "message", "Login failed!"
            );
        }

        return "login.html";
    }
}
```

与之前相比，主要发生了三个变化。

**① 使用 Constructor Injection**

```
private final LoginProcessor loginProcessor;

public LoginController(LoginProcessor loginProcessor) {
    this.loginProcessor = loginProcessor;
}
```

这就是 Chapter 3 学习过的 Dependency Injection。

Spring 负责提供 `LoginProcessor`。

**② 将用户提交的数据交给 LoginProcessor**

```
loginProcessor.setUsername(username);
loginProcessor.setPassword(password);
```

将当前 HTTP request 携带的 credentials 保存到当前 request 对应的 `LoginProcessor` instance 中。

**③ 执行真正的 Login logic**

原本的：

```
boolean loggedIn = false;
```

变成了：

```
boolean loggedIn = loginProcessor.login();
```

现在 Login 的结果取决于用户提交的 credentials。

------

### **9.1.10 完整的执行过程**

我们从用户打开网页开始，完整走一遍这个 application。

**Step 1 — 用户打开网页**

Browser 发送：

```
GET /
```

Spring MVC 调用：

```
loginGet();
```

返回 Login page。

由于这个 method 没有使用 `LoginProcessor`，所以 Spring 此时不需要创建真正的 `LoginProcessor` instance。

**Step 2 — 用户提交 Login form**

用户输入：

```
Username: natalie
Password: password
```

点击 Log in。

Browser 发送一个新的 HTTP POST request。

**Step 3 — Spring MVC 接收数据**

执行：

```
loginPost("natalie", "password", model);
```

**Step 4 — 使用 LoginProcessor**

执行：

```
loginProcessor.setUsername("natalie");
```

由于这是当前 request 第一次使用这个 request-scoped bean，Spring 创建一个新的 `LoginProcessor` instance。

我们把它叫作 Instance A。

接着执行：

```
loginProcessor.setPassword("password");
```

Spring 发现当前 request 已经有对应的 Instance A，因此继续使用它。

**Step 5 — 检查 Credentials**

```
boolean loggedIn = loginProcessor.login();
```

这里使用的仍然是 Instance A。

检查结果为：

```
true
```

**Step 6 — 返回结果**

Controller 将结果放进 Model。

```
model.addAttribute(
    "message", "You are now logged in."
);
```

Thymeleaf render HTML，Browser 收到 HTTP response。

**Step 7 — HTTP request 结束**

Spring 结束这个 request-scoped bean 的 life cycle。

如果没有其他 reference 指向 Instance A，它就可以被 JVM 的 Garbage Collector 回收。

注意，这并不代表 JVM 会在 request 结束的瞬间立即清除这块 memory。

完整过程如下。

```mermaid

sequenceDiagram
    participant B as Browser
    participant D as DispatcherServlet
    participant C as LoginController
    participant P as LoginProcessor A
    participant V as Thymeleaf

    B->>D: POST /
    D->>C: loginPost(username, password, model)

    Note over P: Spring creates Instance A<br/>on first use

    C->>P: setUsername("natalie")
    C->>P: setPassword("password")
    C->>P: login()

    P-->>C: true

    C->>C: model.addAttribute()
    C-->>D: login.html

    D->>V: Render view with Model
    V-->>D: HTML
    D-->>B: HTTP Response

    Note over P: Request ends<br/>Instance A is released

```

如果用户再点击一次 Log in，Spring 就会为新的 request 提供 Instance B。

------

### **9.1.11 等一下，LoginController 不是 Singleton 吗？**

这是我认为这一节最值得深入理解的地方。

虽然作者在 9.1 没有详细展开，但你已经学习过 Chapter 5 和 Chapter 6，所以现在有足够的基础理解这个机制。

看看这个代码。

```
@Controller
public class LoginController {

    private final LoginProcessor loginProcessor;

    public LoginController(LoginProcessor loginProcessor) {
        this.loginProcessor = loginProcessor;
    }
}
```

我们知道：

- `LoginController` 是 Singleton。
- `LoginProcessor` 是 Request-scoped。
- `LoginController` 的 constructor 通常只会执行一次。
- `loginProcessor` 甚至还是 `final` variable。

那么问题来了。

**如果 Spring 只执行一次 Constructor Injection，它怎么能够在每一个 HTTP request 中提供不同的 LoginProcessor instance？**

而且 application 刚启动、创建 `LoginController` 时，根本还没有任何 HTTP request。

Spring 要注入什么进去？

这个问题的答案其实和 Chapter 6 学习过的一个概念有关。

**Proxy。**

**Spring 注入了一个 Proxy**

当我们使用 `@RequestScope` 时，Spring 默认会为这个 bean 创建一个特殊的 Proxy，称为 **Scoped Proxy**。

Spring 将这个 Proxy 注入 Singleton Controller。

```mermaid

flowchart TD
    A["LoginController<br/>Singleton"]

    B["LoginProcessor Proxy<br/>Shared reference"]

    C["LoginProcessor A<br/>Request A"]

    D["LoginProcessor B<br/>Request B"]

    E["LoginProcessor C<br/>Request C"]

    A -->|"Constructor Injection"| B

    B -->|"During Request A"| C
    B -->|"During Request B"| D
    B -->|"During Request C"| E

    style B fill:#fff9c4,stroke:#f9a825,color:#000
    style C fill:#c8e6c9,stroke:#2e7d32,color:#000
    style D fill:#bbdefb,stroke:#1565c0,color:#000
    style E fill:#e1bee7,stroke:#7b1fa2,color:#000

```

Controller 中保存的 `loginProcessor` reference 一直指向同一个 Proxy。

每当调用 Proxy 的 method 时，Proxy 就会根据当前正在处理的 HTTP request，找到对应的真正 `LoginProcessor` instance，并将 method call 转交给它。

**Request A 执行时**

```
loginProcessor.setUsername("natalie");
```

Proxy 会确认当前正在处理 Request A。

如果 Request A 还没有对应的 instance，Spring 就创建 Instance A，然后执行：

```
instanceA.setUsername("natalie");
```

**Request B 执行时**

```
loginProcessor.setUsername("john");
```

虽然 Controller 中使用的是同一个 reference，但 Proxy 发现当前正在处理 Request B。

因此，最终执行的是：

```
instanceB.setUsername("john");
```

这也解释了为什么 `final` 不会造成问题。

```
private final LoginProcessor loginProcessor;
```

这个 reference 从头到尾都没有改变。

改变的是 Proxy 在不同 request 中选择的 target object。

**与 Chapter 6 的联系**

你还记得 Spring AOP 中的 Proxy 吗？

当时 Spring 使用 Proxy，在调用真正的 method 前后执行一些额外的 logic。

这里 Spring 同样利用了 Proxy 的间接调用能力，只是目的有所不同。

|          | AOP Proxy                        | Scoped Proxy                          |
| -------- | -------------------------------- | ------------------------------------- |
| 学习章节 | Chapter 6                        | Chapter 9                             |
| 主要目的 | 执行 Aspect logic                | 找到当前 scope 对应的 target instance |
| 共同原理 | 通过 Proxy 间接调用真正的 object | 通过 Proxy 间接调用真正的 object      |

这也是为什么理解 Proxy 很重要。Spring 在多个不同的功能中都会使用这个设计。

------

### **9.1.12 为什么 LoginController 可以继续使用 Singleton scope？**

作者在 Page 207 特别提到了这一点。

既然 `LoginController` 也会处理不同用户的数据，为什么我们不直接给它加上 `@RequestScope`？

看看它的代码。

```
@PostMapping("/")
public String loginPost(
        @RequestParam String username,
        @RequestParam String password,
        Model model) {

    loginProcessor.setUsername(username);
    loginProcessor.setPassword(password);

    boolean loggedIn = loginProcessor.login();

    // ...
}
```

这里的：

```
String username
String password
Model model
boolean loggedIn
```

都是 method parameter 或 local variable。

每次 method invocation 都有自己独立的 parameter 和 local variable。

即使两个 thread 同时调用同一个 object 的同一个 method，它们依然有各自的 method execution stack。

```mermaid

flowchart TD
    A["LoginController<br/>Single Instance"]

    B["Thread A<br/>loginPost()"]

    C["Thread B<br/>loginPost()"]

    D["Method Parameters and Local Variables<br/><br/>username = natalie<br/>password = password<br/>loggedIn = true"]

    E["Method Parameters and Local Variables<br/><br/>username = john<br/>password = 123456<br/>loggedIn = false"]

    A --> B
    A --> C

    B --> D
    C --> E

    style D fill:#c8e6c9,stroke:#2e7d32,color:#000
    style E fill:#bbdefb,stroke:#1565c0,color:#000

```

但是，如果你把代码改成这样：

```
@Controller
public class LoginController {

    private String username;
    private String password;

    @PostMapping("/")
    public String loginPost(
            @RequestParam String username,
            @RequestParam String password,
            Model model) {

        this.username = username;
        this.password = password;

        // ...
    }
}
```

问题就出现了。

因为现在 username 和 password 成为了 Singleton object 的 instance variable，所有 request 都可以修改它们。

| Variable 类型                            | 在这个例子中是否共享    |
| ---------------------------------------- | ----------------------- |
| Method parameter                         | 不共享                  |
| Local variable                           | 不共享                  |
| Singleton bean 的 instance variable      | 共享                    |
| Request-scoped bean 的 instance variable | 不同 request 之间不共享 |

所以决定一个 bean 应该使用什么 scope 时，我们需要考虑的是：

**这个 object 保存了什么数据？这些数据应该被谁共享？应该存在多久？**

------

### **9.1.13 为什么不直接使用 Prototype scope？**

你可能还会想到 Chapter 5 学过的 Prototype scope。

Prototype scope 同样可以让 Spring 创建多个 instance，为什么还需要 Request scope？

因为它们决定创建 instance 的时机不同。

**Prototype scope**

每次向 Spring 请求获取这个 bean 时，都提供一个新的 instance。

假设在同一个 HTTP request 里面，分别向 Spring 获取三次 Prototype bean。

```
var a = context.getBean(LoginProcessor.class);
var b = context.getBean(LoginProcessor.class);
var c = context.getBean(LoginProcessor.class);
```

得到的是三个不同的 instance。

```
a == b; // false
b == c; // false
```

**Request scope**

在同一个 HTTP request 内，无论通过多少次调用访问这个 request-scoped bean，所使用的实际 target instance 都是同一个。

只有进入另一个 HTTP request 时，才会使用新的 target instance。

```mermaid

flowchart TD
    A["HTTP Request A"]

    B["Prototype Scope"]
    C["Request Scope"]

    D["Lookup 1 → Instance 1"]
    E["Lookup 2 → Instance 2"]
    F["Lookup 3 → Instance 3"]

    G["First access"]
    H["Second access"]
    I["Third access"]

    J["Same Target Instance A"]

    A --> B
    A --> C

    B --> D
    B --> E
    B --> F

    C --> G
    C --> H
    C --> I

    G --> J
    H --> J
    I --> J

    style J fill:#c8e6c9,stroke:#2e7d32,color:#000

```

还有一个 Chapter 5 已经提过的问题。

如果你直接将普通 Prototype bean 通过 Constructor Injection 注入 Singleton bean，Spring 在创建 Singleton 时只会执行一次 injection。这个 Singleton 之后就会一直持有当初注入的 Prototype instance。

而 `@RequestScope` 默认提供的 Scoped Proxy，正好能够让 Singleton bean 在不同的 HTTP request 中使用不同的 target instance。

------

### **9.1.14 使用 Request scope 时需要注意什么？**

作者在 Page 202 专门使用了一个 table 来说明 Request scope 的特点和使用建议。

主要有两个方面。

**避免昂贵的初始化操作**

假设一个 application 每秒接收 1,000 个 HTTP request，而且每个 request 都需要使用某个 request-scoped bean。

那么 Spring 每秒就需要创建大约 1,000 个这样的 target instance。

创建普通的 Java object 通常不是很大的问题，因为这些 object 的 life cycle 很短。

但是，如果你这样写：

```
@Component
@RequestScope
public class LoginProcessor {

    public LoginProcessor() {
        loadDataFromDatabase();
        callExternalAPI();
    }
}
```

问题就来了。

每一次创建 instance，都要访问 database 和 external API。

同样，也应该避免在 `@PostConstruct` 中执行不必要的昂贵操作。

```
@PostConstruct
public void init() {
    loadLargeAmountOfData();
}
```

因为 `@PostConstruct` 会在每个新 instance 初始化时执行。

作者希望你记住的是，**创建 Request-scoped bean 的成本会随着使用它的 request 数量增加而不断累积。**

因此，尽量让它的初始化过程保持轻量。

**通常不需要额外的 Synchronization**

刚才 Singleton 的例子中发生 Race Condition，是因为多个 thread 同时修改同一个 object 的状态。

但是在本节普通的同步 Spring MVC request 处理模式下，不同 request 拥有各自独立的 instance。

因此，我们通常没有必要这样写：

```
public synchronized void setUsername(String username) {
    this.username = username;
}
```

普通的 setter 就足够了。

```
public void setUsername(String username) {
    this.username = username;
}
```

Request scope 已经为不同 request 提供了数据隔离。

当然，如果你主动让多个 thread 在同一个 request 内共享这个 object，就仍然需要考虑 thread safety。

------

### **9.1.15 实际开发中，LoginProcessor 一定需要 Request scope 吗？**

这是一个值得你作为未来 Java Backend Developer 思考的问题。

作者之所以使用 Request scope，是因为他的设计需要将 username 和 password 保存在 `LoginProcessor` 的 instance variable 中。

```
@Component
@RequestScope
public class LoginProcessor {

    private String username;
    private String password;

    public boolean login() {
        // ...
    }
}
```

但假设我们改变一下设计。

```
@Service
public class LoginProcessor {

    public boolean login(String username, String password) {

        return "natalie".equals(username)
            && "password".equals(password);
    }
}
```

Controller 直接调用：

```
boolean loggedIn =
    loginProcessor.login(username, password);
```

此时，`LoginProcessor` 已经不需要通过 instance variable 保存 credentials 了。

每次调用 `login()` 都有自己独立的 method parameter。

因此，这个 `LoginProcessor` 完全可以使用默认的 Singleton scope。

这两种设计都能满足这个简单例子的需求。

作者选择第一种设计，是为了让你学习如何让 Spring 管理只属于某一次 HTTP request 的状态。

在真正的 production application 中，作者也建议使用 **Spring Security** 来实现 authentication 和 authorization。本节写死 credentials 的方式仅用于教学。

------

### **9.1.16 Request scope 的局限性**

现在，我们的 Login 功能已经能够正确判断用户提交的 credentials。

但是，还有一个问题没有解决。

假设 Natalie 成功 login 了。

Browser 收到：

```
You are now logged in.
```

接着，Natalie 点击 Profile 页面。

Browser 发送：

```
GET /profile
```

这是一个全新的 HTTP request。

之前负责 Login 的 `LoginProcessor` instance 已经结束了它的 life cycle。

```mermaid

flowchart TD
    A["Natalie"]
    B["POST /<br/>Login Request"]
    C["LoginProcessor A"]
    D["Login successful"]
    E["Request ends<br/>Instance A released"]
    F["GET /profile<br/>New Request"]
    G["How does the application<br/>remember Natalie?"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G

    style E fill:#ffcdd2,stroke:#c62828,color:#000
    style G fill:#fff9c4,stroke:#f9a825,color:#000

```

那么 application 怎么知道 Natalie 刚才已经 login 成功了？

我们显然需要一种能够让数据跨越多个 HTTP request，同时又能够区分不同用户的机制。

这就是下一节 **9.2 Using the session scope in a Spring web app** 要解决的问题。

------

### **9.1.17 总结**

到目前为止，我们已经学习了三种 bean scope。

| 特点                            | Singleton                      | Prototype                | Request                     |
| ------------------------------- | ------------------------------ | ------------------------ | --------------------------- |
| Annotation                      | 默认                           | `@Scope("prototype")`    | `@RequestScope`             |
| 创建时机                        | 默认在 Spring context 初始化时 | 每次向 Spring 请求获取时 | 每个 request 第一次需要它时 |
| Instance 数量                   | 每个 bean definition 一个      | 每次获取一个新的         | 每个使用它的 request 一个   |
| 同一个 request 内是否复用       | Yes                            | 每次独立获取都会创建新的 | Yes                         |
| 不同 request 之间是否共享       | Yes                            | 取决于获取和持有方式     | No                          |
| 适合保存 request-specific state | 不适合                         | 需要自行管理使用范围     | 适合                        |
| Life cycle                      | 跟随 Spring context            | 创建后主要由使用者负责   | 跟随 HTTP request           |

这一节最重要的其实是理解下面三个概念之间的关系。

```mermaid

flowchart TD
    A["HTTP Request arrives"]

    B["Singleton LoginController"]

    C["Scoped Proxy"]

    D{"Does this request already<br/>have a LoginProcessor?"}

    E["Create a new instance"]

    F["Reuse the existing instance"]

    G["Execute business logic"]

    H["HTTP Request ends"]

    I["Release the request-scoped instance"]

    A --> B
    B --> C
    C --> D

    D -->|No| E
    D -->|Yes| F

    E --> G
    F --> G

    G --> H
    H --> I

    style B fill:#bbdefb,stroke:#1565c0,color:#000
    style C fill:#fff9c4,stroke:#f9a825,color:#000
    style E fill:#c8e6c9,stroke:#2e7d32,color:#000
    style F fill:#c8e6c9,stroke:#2e7d32,color:#000

```

**Request scope 的本质，就是让一个 bean instance 的 life cycle 与一次 HTTP request 绑定在一起。**

同一个 request 内可以复用这个 instance，不同 request 之间拥有独立的 instance。当 request 结束时，这个 instance 的使命也就结束了。
