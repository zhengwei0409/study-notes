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

## **9.2 Using the session scope in a Spring web app**

在上一节 9.1，我们学习了 `@RequestScope`，并且实现了一个简单的 login 功能。

现在，作者准备在原有的基础上，增加一个非常重要的功能。

**让 Web application 记住用户已经登录了。**

这听起来好像很简单，毕竟我们每天使用 Facebook、YouTube、Shopee 的时候，登录一次之后，就可以自由地浏览其他页面。

但是，如果我们从 HTTP 和 Java object 的角度思考，就会发现一个问题。

------

### **9.2.1 为什么我们需要 Session Scope？**

**回顾上一节的 Login 功能**

在 9.1，我们实现了一个 `LoginProcessor`。

```
@Component
@RequestScope
public class LoginProcessor {

    private String username;
    private String password;

    public boolean login() {
        return "natalie".equals(username)
            && "password".equals(password);
    }

    // Getters and setters
}
```

假设现在用户输入：

```
Username: natalie
Password: password
```

然后点击 Login button。

整个过程如下。

```mermaid
flowchart TD
    A["Browser 提交 Login Form"]
    B["POST /"]
    C["Spring 创建 LoginProcessor"]
    D["设置 username 和 password"]
    E["执行 login()"]
    F["Login successful"]
    G["返回 HTTP Response"]
    H["Request 结束"]
    I["LoginProcessor 生命周期结束"]

    A --> B --> C --> D --> E --> F --> G --> H --> I
```

到目前为止，一切都没有问题。

但是，现在假设用户成功登录之后，想要访问另一个页面。

```
GET /main
```

问题来了。

**Server 怎么知道这个用户刚才已经登录成功了？**

上一個 request 使用的 `LoginProcessor` 已经结束了它的生命周期。

它里面的 `username` 和 `password` 也不会自动保留给下一个 request 使用。

而且 HTTP 本身具有一个非常重要的特性。

**HTTP is stateless**

Stateless 的意思是 HTTP protocol 本身不会自动记住之前的 request 发生过什么事情。

例如：

```
POST /
```

用户提交 username 和 password，登录成功。

接下来：

```
GET /main
```

再接下来：

```
GET /profile
```

从 HTTP protocol 本身的角度来看，这三个 request 是相互独立的。

```mermaid
sequenceDiagram
    participant B as Browser
    participant S as Server

    B->>S: POST / (username, password)
    S-->>B: Login successful

    B->>S: GET /main
    Note right of S: Who are you?

    B->>S: GET /profile
    Note right of S: Have you logged in?
```

我们当然不希望用户每访问一个页面，都需要重新输入 username 和 password。

所以，现在我们有了一个新的需求。

> 我们需要一种机制，让 Server 能够在多个 HTTP requests 之间，保留属于同一个用户的信息。

这就是 HTTP Session 存在的原因。

------

### **9.2.2 什么是 HTTP Session？**

在理解 Spring 的 Session Scope 之前，我们需要先理解 HTTP Session。

Session 这个英文单词本身就有一段持续活动的意思。

例如，你今天去图书馆学习三个小时，可以称为一次 study session。

在 Web application 中，一个 HTTP Session 可以理解为：

**Client 与 Server 之间一段具有连续状态的交互过程。**

在这段期间，用户可以发送多个 HTTP requests，而 Server 可以保留属于这个 session 的数据。

例如，Natalie 登录 Shopee。

| 时间  | 用户操作     | HTTP Request   |
| ----- | ------------ | -------------- |
| 10:00 | 登录         | `POST /login`  |
| 10:01 | 浏览首页     | `GET /home`    |
| 10:03 | 搜索商品     | `GET /search`  |
| 10:05 | 添加商品     | `POST /cart`   |
| 10:08 | 查看购物车   | `GET /cart`    |
| 10:10 | 查看个人资料 | `GET /profile` |

虽然这里有六个不同的 HTTP requests，但它们可以属于同一个 HTTP Session。

```mermaid
flowchart TD
    subgraph S["HTTP Session A"]
        A["Request 1: Login"]
        B["Request 2: Home"]
        C["Request 3: Search"]
        D["Request 4: Add to Cart"]
        E["Request 5: View Cart"]
        F["Request 6: Profile"]

        A --> B --> C --> D --> E --> F
    end

    G["Session Data<br/>username = natalie"]

    A --> G
    B -.-> G
    C -.-> G
    D -.-> G
    E -.-> G
    F -.-> G
```

只要这个 session 仍然有效，后续的 requests 就可以继续访问之前保留下来的数据。

这里需要注意，**Session 和 Login 是两个不同的概念。**

用户还没有登录的时候，也可以拥有一个 HTTP Session。

例如，你还没有登录 Shopee，就已经把一些商品加入购物车。

------

### **9.2.3 Server 怎么知道哪些 Request 属于同一个 Session？**

你可能会想到一个问题。

既然 HTTP 是 stateless，那么 Server 怎么知道这次发送 request 的 Browser，就是刚才发送 request 的 Browser？

这里就需要用到我们之前学习过的两个东西。

- Session ID
- Cookie

我们以常见的 Spring Boot + Tomcat application 为例。

**第一次访问网站**

假设 Natalie 第一次访问网站。

```
GET /
```

当 application 需要创建一个 HTTP Session 时，Tomcat 会为这个 session 分配一个唯一的 Session ID。

假设是：

```
ABC123
```

Server 会维护这个 session 对应的数据。

| Session ID | Session Data    |
| ---------- | --------------- |
| ABC123     | username = null |

接着，Server 可以通过 HTTP Response Header，把 Session ID 交给 Browser。

```
HTTP/1.1 200 OK
Set-Cookie: JSESSIONID=ABC123; Path=/; HttpOnly
```

`JSESSIONID` 是 Java Servlet application 默认常用的 session cookie 名称。

Browser 收到之后，会保存这个 Cookie。

**用户登录**

现在 Natalie 输入 username 和 password。

Browser 会自动在符合 Cookie 发送条件的 request 中带上之前保存的 Cookie。

```
POST /
Cookie: JSESSIONID=ABC123

username=natalie&password=password
```

Server 收到之后，就可以通过 `ABC123` 找到对应的 HTTP Session。

登录成功之后，application 将 username 保存到这个 session 中。

| Session ID | Session Data       |
| ---------- | ------------------ |
| ABC123     | username = natalie |

**用户访问其他页面**

接下来 Natalie 访问：

```
GET /main
Cookie: JSESSIONID=ABC123
```

Server 再次通过 Session ID 找到对应的数据。

```
ABC123 → username = natalie
```

于是，Server 就知道这个 session 已经完成登录。

整个过程如下，为了方便理解，这里假设 Session ID 保持不变。

```mermaid
sequenceDiagram
    participant B as Browser
    participant T as Tomcat
    participant S as HTTP Session

    B->>T: GET /
    T->>S: Create Session ABC123
    T-->>B: Set-Cookie: JSESSIONID=ABC123

    B->>T: POST / + Cookie ABC123
    T->>S: Find Session ABC123
    T->>S: Store username = natalie
    T-->>B: Redirect to /main

    B->>T: GET /main + Cookie ABC123
    T->>S: Find Session ABC123
    S-->>T: username = natalie
    T-->>B: Welcome, natalie
```

所以，你可以这样理解它们之间的关系。

| 概念          | Responsibility                                   |
| ------------- | ------------------------------------------------ |
| Cookie        | 让 Browser 保存并自动携带相关信息                |
| Session ID    | 用来识别对应的 HTTP Session                      |
| HTTP Session  | 在 Server 端保留跨 request 的数据                |
| Session Scope | 让 Spring 根据 HTTP Session 管理 bean 的生命周期 |

现在我们已经理解了 HTTP Session，就可以正式进入这一节的核心内容了。

------

### **9.2.4 什么是 Session Scope？**

还记得 Chapter 5 学习的 Bean Scope 吗？

Bean Scope 决定了 Spring 在什么情况下创建新的 bean instance，以及什么时候复用已有的 instance。

我们目前已经学习过以下几种 scope。

| Bean Scope | Spring 如何管理 instance                                     |
| ---------- | ------------------------------------------------------------ |
| Singleton  | 每个 Spring container 中，每个 bean definition 默认共享一个 instance |
| Prototype  | 每次向 Spring 请求这个 bean 时，创建新的 instance            |
| Request    | 每个 HTTP request 使用自己的 instance                        |
| Session    | 每个 HTTP session 使用自己的 instance                        |

Session Scope 的核心规则非常简单。

> **对于同一个 session-scoped bean，同一个 HTTP Session 共享同一个 instance，不同的 HTTP Sessions 使用不同的 instances。**

在 Spring 中，只需要使用 `@SessionScope`。

```
@Service
@SessionScope
public class LoggedUserManagementService {

    private String username;

    // Getters and setters
}
```

这里有两个 annotation。

**`@Service`**

告诉 Spring 管理这个 class，使它成为一个 bean。

**`@SessionScope`**

告诉 Spring 这个 bean 的 scope 是 session。

Spring 会在某个 HTTP Session 第一次实际需要这个 bean 时创建对应的 instance，之后属于这个 session 的 requests 就可以重复使用它。

------

### **9.2.5 Request Scope 和 Session Scope 有什么区别？**

这是书中 Figure 9.8 和 Figure 9.9 想让你理解的重点。

我们使用书中的两位用户。

- Richard
- Daniella

假设 Richard 发送两个 requests，Daniella 发送一个 request。

**使用 Request Scope**

```
@Component
@RequestScope
public class LoginProcessor {
    // ...
}
```

每个使用这个 bean 的 HTTP request 都会获得自己的 instance。

```mermaid
flowchart TD
    A["Richard"]
    B["Daniella"]

    A --> R1["HTTP Request 1"]
    A --> R2["HTTP Request 2"]
    B --> R3["HTTP Request 3"]

    R1 --> I1["LoginProcessor@001"]
    R2 --> I2["LoginProcessor@002"]
    R3 --> I3["LoginProcessor@003"]
```

即使 Richard 连续发送两次 request，Spring 仍然会为它们创建两个不同的 `LoginProcessor` instances。

| User     | Request   | Bean Instance        |
| -------- | --------- | -------------------- |
| Richard  | Request 1 | `LoginProcessor@001` |
| Richard  | Request 2 | `LoginProcessor@002` |
| Daniella | Request 3 | `LoginProcessor@003` |

总共三个 instances。

**使用 Session Scope**

```
@Service
@SessionScope
public class LoggedUserManagementService {
    // ...
}
```

现在假设 Richard 和 Daniella 分别拥有自己的 HTTP Session。

```mermaid
flowchart TD
    subgraph S1["HTTP Session A - Richard"]
        R1["HTTP Request 1"]
        R2["HTTP Request 2"]
        I1["LoggedUserManagementService@001<br/>username = Richard"]

        R1 --> I1
        R2 --> I1
    end

    subgraph S2["HTTP Session B - Daniella"]
        R3["HTTP Request 3"]
        I2["LoggedUserManagementService@002<br/>username = Daniella"]

        R3 --> I2
    end
```

Richard 的两个 requests 使用同一个 instance。

Daniella 则拥有自己的 instance。

| User     | Request   | Bean Instance                     |
| -------- | --------- | --------------------------------- |
| Richard  | Request 1 | `LoggedUserManagementService@001` |
| Richard  | Request 2 | `LoggedUserManagementService@001` |
| Daniella | Request 3 | `LoggedUserManagementService@002` |

总共两个 instances。

这意味着 Richard 在第一个 request 中保存的数据，可以在第二个 request 中继续使用。

同时，Daniella 也不会因为 Richard 修改了自己的 username 而受到影响。

**一个容易误解的地方**

Session Scope 的单位是 **HTTP Session**。

同一个现实中的用户也可以拥有多个 sessions。

例如，你同时使用以下设备登录同一个账号。

| 设备           | HTTP Session | Bean Instance |
| -------------- | ------------ | ------------- |
| MacBook Chrome | Session A    | Instance A    |
| MacBook Safari | Session B    | Instance B    |
| iPhone Safari  | Session C    | Instance C    |

即使三个设备登录的账号都是 `natalie`，它们仍然可以拥有三个独立的 `LoggedUserManagementService` instances。

而同一个 Chrome 中打开多个普通 tabs，通常会共享同一个 session cookie，因此也会共享同一个 session-scoped bean。

------

### **9.2.6 为什么不直接使用 Singleton？**

在继续阅读代码之前，我们先思考一个设计问题。

既然我们希望数据能够跨越多个 requests 保留下来，那么之前学习的 Singleton 不也可以做到吗？

假设我们这样写。

```
@Service
public class LoggedUserManagementService {

    private String username;

    // Getters and setters
}
```

因为没有指定 scope，所以它默认是 Singleton。

现在 Richard 登录。

```
loggedUserManagementService.setUsername("Richard");
```

此时：

```
username = Richard
```

接着 Daniella 登录。

```
loggedUserManagementService.setUsername("Daniella");
```

此时：

```
username = Daniella
```

现在 Richard 再次访问自己的主页。

```
loggedUserManagementService.getUsername();
```

他会得到什么？

```
Daniella
```

因为所有用户都在操作同一个 object。

```mermaid
flowchart TD
    A["Richard"] --> C
    B["Daniella"] --> C

    C["Singleton Bean<br/>LoggedUserManagementService<br/>username = Daniella"]

    C --> D["Richard 读取到 Daniella"]
    C --> E["Daniella 读取到 Daniella"]
```

这显然是一个严重的问题。

现在我们重新审视这三种 scope。

| Scope     | 能否跨 Request 保存数据 | 不同 Session 的数据是否独立 |
| --------- | ----------------------- | --------------------------- |
| Singleton | 可以                    | 否                          |
| Request   | 不可以                  | 是                          |
| Session   | 可以                    | 是                          |

这就是为什么 Session Scope 非常适合书中这个需求。

我们既希望数据能够跨越多个 requests，又希望不同 sessions 的数据彼此独立。

------

### **9.2.7 实现书中的 Login Application**

接下来，作者使用 `sq-ch9-ex2` 项目，在 9.1 的基础上继续扩展。

之前我们的 application 只能告诉用户登录是否成功。

现在我们希望实现完整一点的流程。

```mermaid
flowchart TD
    A["Login Page"]
    B["提交 username 和 password"]
    C{"Credentials 正确吗？"}
    D["显示 Login failed!"]
    E["保存 username 到 Session Bean"]
    F["Redirect 到 /main"]
    G["Welcome, natalie"]
    H["点击 Log out"]
    I["清除 username"]

    A --> B --> C
    C -->|No| D
    D --> A
    C -->|Yes| E
    E --> F --> G --> H --> I --> A
```

除此之外，我们还需要确保一件事情。

如果用户没有登录，直接在 Browser 输入：

```
http://localhost:8080/main
```

application 应该将他送回 Login Page。

我们一步一步实现。

------

### **9.2.8 Step 1 — 创建 Session-scoped Bean**

对应 Listing 9.5。

```
@Service
@SessionScope
public class LoggedUserManagementService {

    private String username;

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }
}
```

这个 class 非常简单，只有一个 attribute。

```
private String username;
```

为什么只需要 username？

因为在这个例子中，作者使用 username 来表示用户是否已经登录，以及登录的是谁。

| username    | 含义                                   |
| ----------- | -------------------------------------- |
| `null`      | 尚未登录                               |
| `"natalie"` | Natalie 已经登录                       |
| `"richard"` | Richard 已经登录，假设系统支持这个账号 |

因此，我们可以通过下面的代码判断用户是否已登录。

```
if (username == null) {
    // User has not logged in
}
```

这里还有一个值得注意的细节。

为什么没有保存 password？

因为 password 只在检查 credentials 的过程中需要使用。完成 authentication 后，就没有理由继续把它保存在这个 session bean 中。

这也引出了接下来两个 bean 的职责划分。

------

### **9.2.9 Step 2 — 修改 LoginProcessor**

对应 Listing 9.6。

作者保留了之前的 `LoginProcessor`，然后通过 Constructor Injection 注入刚才创建的 `LoggedUserManagementService`。

```
@Component
@RequestScope
public class LoginProcessor {

    private final LoggedUserManagementService
        loggedUserManagementService;

    private String username;
    private String password;

    public LoginProcessor(
        LoggedUserManagementService loggedUserManagementService
    ) {
        this.loggedUserManagementService =
            loggedUserManagementService;
    }

    public boolean login() {

        String username = this.getUsername();
        String password = this.getPassword();

        boolean loginResult = false;

        if ("natalie".equals(username)
                && "password".equals(password)) {

            loginResult = true;

            loggedUserManagementService
                .setUsername(username);
        }

        return loginResult;
    }

    // Getters and setters
}
```

相比 9.1，最重要的变化就是这一行。

```
loggedUserManagementService.setUsername(username);
```

当用户提供正确的 credentials 时，我们将 username 保存到 session-scoped bean 中。

**为什么 LoginProcessor 仍然是 Request Scope？**

这是这一段代码非常值得理解的地方。

注意现在 application 中有两个不同的 bean。

```
@RequestScope
public class LoginProcessor {

    private String username;
    private String password;
}
```

以及：

```
@SessionScope
public class LoggedUserManagementService {

    private String username;
}
```

你可能会觉得很奇怪。

为什么两个 class 都有 username？

因为虽然它们保存的值可能相同，但是它们代表不同含义的数据。

**LoginProcessor 中的 username**

代表用户这一次尝试登录时提交的 username。

这个 username 可能是正确的，也可能是错误的。

```
username = natalie
password = wrongPassword
```

此时我们还不能认为用户已经登录了。

**LoggedUserManagementService 中的 username**

代表已经通过 authentication 的用户。

只有 authentication 成功之后，我们才会将 username 保存进去。

```
if ("natalie".equals(username)
        && "password".equals(password)) {

    loggedUserManagementService.setUsername(username);
}
```

因此：

|                | LoginProcessor      | LoggedUserManagementService       |
| -------------- | ------------------- | --------------------------------- |
| Scope          | Request             | Session                           |
| Responsibility | 检查登录信息        | 记住已登录的用户                  |
| username       | 用户提交的 username | 已通过 authentication 的 username |
| password       | 需要                | 不需要                            |
| 生命周期       | 一次 HTTP request   | 一整个 HTTP session               |

**从 Object 生命周期观察**

假设 Natalie 成功登录。

在登录 request 处理期间，存在以下两个 objects。

```mermaid
flowchart TD
    subgraph S["HTTP Session"]
        subgraph R["POST / - HTTP Request"]
            A["LoginProcessor@001<br/>username = natalie<br/>password = password"]
        end

        B["LoggedUserManagementService@002<br/>username = natalie"]

        A -->|"setUsername()"| B
    end
```

当这个 request 结束之后：

```mermaid
flowchart TD
    subgraph S["HTTP Session 仍然有效"]
        A["LoginProcessor@001<br/>生命周期结束"]
        B["LoggedUserManagementService@002<br/>username = natalie"]

        C["GET /main"] --> B
        D["GET /profile"] --> B
        E["GET /settings"] --> B
    end

    style A fill:#eeeeee,stroke:#999999,color:#777777
```

`LoginProcessor` 已经不再需要了。

但是 `LoggedUserManagementService` 仍然存在。

这就是两个不同 Bean Scopes 配合工作的方式。

------

### **9.2.10 Step 3 — 创建 MainController**

对应 Listing 9.7。

现在用户成功登录之后，我们希望他能够访问一个新的页面。

```
http://localhost:8080/main
```

但是，这个页面只能让已经登录的用户访问。

因此，我们创建一个新的 Controller。

```
@Controller
public class MainController {

    private final LoggedUserManagementService
        loggedUserManagementService;

    public MainController(
        LoggedUserManagementService loggedUserManagementService
    ) {
        this.loggedUserManagementService =
            loggedUserManagementService;
    }

    @GetMapping("/main")
    public String home() {

        String username =
            loggedUserManagementService.getUsername();

        if (username == null) {
            return "redirect:/";
        }

        return "main.html";
    }
}
```

我们逐步分析。

**获取当前用户的 username**

```
String username =
    loggedUserManagementService.getUsername();
```

Spring 会让我们访问当前 HTTP Session 对应的 `LoggedUserManagementService` instance。

例如：

| 当前 Session | getUsername() |
| ------------ | ------------- |
| Session A    | `"natalie"`   |
| Session B    | `null`        |
| Session C    | `"richard"`   |

我们不需要自己写代码来查找 Session ID，也不需要自己维护一个 `Map` 来管理所有用户。

Spring 和 Servlet container 已经帮我们处理了这些工作。

**判断用户是否已登录**

```
if (username == null) {
    return "redirect:/";
}
```

如果 username 是 `null`，就说明按照这个 application 的规则，用户还没有登录。

因此，将用户 redirect 回 Login Page。

**返回 Main Page**

```
return "main.html";
```

如果 username 有值，说明用户已经登录，可以访问 Main Page。

整个判断过程如下。

```mermaid
flowchart TD
    A["GET /main"]
    B["MainController.home()"]
    C["取得当前 Session Bean"]
    D["getUsername()"]
    E{"username == null?"}
    F["redirect:/"]
    G["Login Page"]
    H["main.html"]
    I["Main Page"]

    A --> B --> C --> D --> E
    E -->|Yes| F --> G
    E -->|No| H --> I
```

------

### **9.2.11 理解 redirect 的作用**

在刚才的代码中，出现了两个不同类型的 return value。

```
return "main.html";
```

以及：

```
return "redirect:/";
```

它们有什么区别？

**return "main.html"**

```
return "main.html";
```

这代表告诉 Spring MVC 去寻找对应的 View，并且生成 HTML Response。

```mermaid
sequenceDiagram
    participant B as Browser
    participant C as MainController
    participant T as Thymeleaf

    B->>C: GET /main
    C->>T: main.html
    T-->>C: Generated HTML
    C-->>B: 200 OK + HTML
```

整个过程只有一个 HTTP request。

**return "redirect:/"**

```
return "redirect:/";
```

这代表告诉 Spring MVC，让 Browser 重新访问另一个 URL。

Browser 通常会收到类似这样的 Response。

```
HTTP/1.1 302 Found
Location: /
```

然后 Browser 自动发送一个新的 HTTP request。

```
GET /
```

```mermaid
sequenceDiagram
    participant B as Browser
    participant M as MainController
    participant L as LoginController

    B->>M: GET /main
    Note right of M: username == null
    M-->>B: 302 Redirect, Location: /
    B->>L: GET /
    L-->>B: 200 OK + Login Page
```

这里总共有两个 HTTP requests。

这也是为什么 Session Scope 在这个例子中如此重要。

**Redirect 会产生新的 HTTP request，但是仍然可以使用原来的 HTTP Session。**

------

### **9.2.12 一个重要问题 — Singleton Controller 如何使用 Session Bean？**

这里虽然作者没有重新深入解释，但是结合我们之前学习的 Spring Proxy，你应该能够发现一个问题。

观察这段代码。

```
@Controller
public class MainController {

    private final LoggedUserManagementService
        loggedUserManagementService;

    public MainController(
        LoggedUserManagementService loggedUserManagementService
    ) {
        this.loggedUserManagementService =
            loggedUserManagementService;
    }
}
```

`MainController` 没有指定 scope，所以默认是 Singleton。

而 `LoggedUserManagementService` 是 Session Scope。

这就产生了一个疑问。

> 如果 MainController 只有一个 instance，而且 Constructor Injection 在创建 Controller 时就已经完成，那么不同用户怎么可能使用不同的 LoggedUserManagementService instance？

甚至在 application 刚启动的时候，可能还没有任何用户访问网站，也还没有 HTTP Session。

Spring 要注入什么进去？

答案就是我们之前学习过的 **Proxy**。

**Spring 注入一个 Scoped Proxy**

当我们使用 `@SessionScope` 时，Spring 默认会使用 Scoped Proxy。

你可以把这个 Proxy 理解成一个负责寻找当前 session 对应 object 的中间人。

```mermaid
flowchart TD
    A["Richard Request"]
    B["Daniella Request"]

    A --> C["MainController<br/>Singleton"]
    B --> C

    C --> D["Scoped Proxy"]

    D -->|"Session A"| E["LoggedUserManagementService@001<br/>username = Richard"]
    D -->|"Session B"| F["LoggedUserManagementService@002<br/>username = Daniella"]
```

当 Controller 执行：

```
loggedUserManagementService.getUsername();
```

实际上，这个 method call 会先经过 Proxy。

Proxy 会根据当前 request 所属的 HTTP Session，找到正确的 target instance。

如果对应的 instance 还不存在，就由 Spring 创建。

因此：

- `MainController` 可以一直是同一个 instance。
- 注入 Controller 的 Proxy 也可以一直是同一个 instance。
- Proxy 背后实际调用的 target instance 可以根据 session 改变。

这也是 Chapter 6 学习 Proxy 之后，你可以进一步理解 Spring 内部机制的一个例子。

之前学习 Spring AOP 时，Proxy 可以在 method execution 前后加入额外的逻辑。

在这里，Proxy 则负责将 method call 转发给当前 scope 对应的 object。

------

### **9.2.13 Step 4 — 显示用户名并实现 Logout**

对应 Listing 9.8 至 Listing 9.10。

现在我们已经能够判断用户是否登录了。

接下来，我们希望 Main Page 显示：

> Welcome, natalie
>
> Log out

因此，我们在以下位置创建 `main.html`。

```
src/main/resources/templates/main.html
<!DOCTYPE html>
<html lang="en"
      xmlns:th="http://www.thymeleaf.org">

<head>
    <meta charset="UTF-8">
    <title>Welcome</title>
</head>

<body>

    <h1>
        Welcome, <span th:text="${username}"></span>
    </h1>

    <a href="/main?logout">Log out</a>

</body>
</html>
```

这里有两个重点。

**显示当前用户的 username**

```
<span th:text="${username}"></span>
```

这是在 Chapter 8 学习过的 Thymeleaf。

Thymeleaf 会从这里使用的 Model attribute 中获取 username，然后将它显示到 HTML 中。

所以 Controller 需要提供：

```
model.addAttribute("username", username);
```

假设 username 是 `natalie`，最终生成的 HTML 就会是：

```
<h1>
    Welcome, <span>natalie</span>
</h1>
```

注意这里有两个不同的数据存放位置。

|          | Session Bean         | Model                          |
| -------- | -------------------- | ------------------------------ |
| 用途     | 保存已登录用户的信息 | 将数据提供给 View              |
| 生命周期 | 可以跨多个 requests  | 在这里用于当前页面的 rendering |
| 操作     | `setUsername()`      | `addAttribute()`               |

因此，数据的流动过程是：

```mermaid
flowchart TD
    A["Session Bean<br/>username = natalie"]
    B["MainController"]
    C["Model<br/>username = natalie"]
    D["Thymeleaf"]
    E["HTML<br/>Welcome, natalie"]

    A -->|"getUsername()"| B
    B -->|"addAttribute()"| C
    C --> D --> E
```

**Log out Link**

```
<a href="/main?logout">Log out</a>
```

当用户点击这个 link 时，Browser 会发送：

```
GET /main?logout
```

这里的 `logout` 是一个 Request Parameter。

作者使用这个 parameter 来表示用户想要执行 Logout。

所以，我们需要修改 `MainController`。

------

### **9.2.14 修改 MainController 来处理 Logout**

对应 Listing 9.10。

```
@Controller
public class MainController {

    private final LoggedUserManagementService
        loggedUserManagementService;

    public MainController(
        LoggedUserManagementService loggedUserManagementService
    ) {
        this.loggedUserManagementService =
            loggedUserManagementService;
    }

    @GetMapping("/main")
    public String home(
        @RequestParam(required = false) String logout,
        Model model
    ) {

        if (logout != null) {
            loggedUserManagementService.setUsername(null);
        }

        String username =
            loggedUserManagementService.getUsername();

        if (username == null) {
            return "redirect:/";
        }

        model.addAttribute("username", username);

        return "main.html";
    }
}
```

我们逐步理解新增的代码。

**为什么 required = false？**

```
@RequestParam(required = false) String logout
```

因为现在 `/main` 可以有两种访问方式。

正常访问 Main Page：

```
GET /main
```

以及点击 Logout：

```
GET /main?logout
```

如果没有设置 `required = false`，那么 Spring MVC 默认会要求 request 必须提供这个 parameter。

这样用户正常访问 `/main` 时，就可能收到 `400 Bad Request`。

设置 `required = false` 之后：

| Request             | logout 的值 |
| ------------------- | ----------- |
| `/main`             | `null`      |
| `/main?logout`      | `""`        |
| `/main?logout=true` | `"true"`    |

所以作者可以直接判断：

```
if (logout != null)
```

只要这个 parameter 存在，就执行 Logout。

**如何执行 Logout？**

```
if (logout != null) {
    loggedUserManagementService.setUsername(null);
}
```

还记得我们之前定义的规则吗？

```
username != null → 已登录
username == null → 未登录
```

既然如此，只需要将 username 设置为 `null`，application 就会将这个用户视为尚未登录。

**Logout 之前**

```
LoggedUserManagementService@001

username = "natalie"
```

**Logout 之后**

```
LoggedUserManagementService@001

username = null
```

接下来继续执行：

```
String username =
    loggedUserManagementService.getUsername();

if (username == null) {
    return "redirect:/";
}
```

因为 username 已经是 `null`，所以用户会被 redirect 回 Login Page。

这里有一个细节。

**书中的 Logout 只是清除了 username，并没有销毁整个 HTTP Session。**

原来的 session-scoped bean 仍然可能存在，只是它已经不再保存登录用户的 username 了。

------

### **9.2.15 Step 5 — 修改 LoginController**

对应 Listing 9.11。

最后，我们需要让用户成功登录之后，自动跳转到 Main Page。

```
@Controller
public class LoginController {

    private final LoginProcessor loginProcessor;

    public LoginController(LoginProcessor loginProcessor) {
        this.loginProcessor = loginProcessor;
    }

    @PostMapping("/")
    public String loginPost(
        @RequestParam String username,
        @RequestParam String password,
        Model model
    ) {

        loginProcessor.setUsername(username);
        loginProcessor.setPassword(password);

        boolean loggedIn = loginProcessor.login();

        if (loggedIn) {
            return "redirect:/main";
        }

        model.addAttribute("message", "Login failed!");

        return "login.html";
    }
}
```

最重要的变化就是：

```
if (loggedIn) {
    return "redirect:/main";
}
```

如果登录成功，Browser 会重新发送：

```
GET /main
```

虽然原本的 POST request 已经结束，但是 username 已经被保存在 session-scoped bean 中。

所以新的 GET request 仍然能够取得 username。

如果登录失败：

```
model.addAttribute("message", "Login failed!");

return "login.html";
```

就直接重新显示 Login Page 和错误信息。

------

### **9.2.16 完整走一次 Application 的执行过程**

现在我们将所有代码联系起来。

这是整节最重要的部分。

假设用户第一次访问网站，然后成功登录，刷新页面，最后 Logout。

**Request 1 — 访问 Login Page**

```
GET /
```

Spring MVC 返回 `login.html`。

此时用户还没有登录。

```
username = null
```

**Request 2 — 提交 Login Form**

```
POST /

username=natalie
password=password
```

`LoginController` 收到 request。

```
loginProcessor.setUsername(username);
loginProcessor.setPassword(password);

boolean loggedIn = loginProcessor.login();
```

Spring 为这个 request 创建对应的 `LoginProcessor` instance。

```
LoginProcessor@001

username = natalie
password = password
```

`login()` 检查 credentials。

```
if ("natalie".equals(username)
        && "password".equals(password)) {

    loginResult = true;
    loggedUserManagementService.setUsername(username);
}
```

于是 session-scoped bean 保存了 username。

```
LoggedUserManagementService@002

username = natalie
```

接下来：

```
return "redirect:/main";
```

POST request 结束。

| Object                            | 状态         |
| --------------------------------- | ------------ |
| `LoginProcessor@001`              | 生命周期结束 |
| `LoggedUserManagementService@002` | 继续存在     |

**Request 3 — 访问 Main Page**

Browser 根据 redirect 发送新的 request。

```
GET /main
```

`MainController` 执行：

```
String username =
    loggedUserManagementService.getUsername();
```

取得之前保存的数据。

```
username = natalie
```

因此：

```
if (username == null) {
    return "redirect:/";
}
```

这个条件不成立。

继续执行：

```
model.addAttribute("username", username);

return "main.html";
```

Browser 显示：

> **Welcome, natalie**
>
> Log out

**Request 4 — 用户刷新页面**

```
GET /main
```

又是一个新的 HTTP request。

但是，因为仍然属于同一个 HTTP Session，所以 Spring 仍然使用：

```
LoggedUserManagementService@002

username = natalie
```

用户依然能够看到：

> **Welcome, natalie**

这就是为什么刷新页面之后不需要重新登录。

**Request 5 — 用户点击 Logout**

```
GET /main?logout
```

执行：

```
loggedUserManagementService.setUsername(null);
```

现在：

```
LoggedUserManagementService@002

username = null
```

接下来：

```
return "redirect:/";
```

Browser 再发送 `GET /`，用户回到 Login Page。

**完整 Sequence Diagram**

```mermaid
sequenceDiagram
    participant B as Browser
    participant L as LoginController
    participant P as LoginProcessor (Request Scope)
    participant S as User Service (Session Scope)
    participant M as MainController

    B->>L: GET /
    L-->>B: Login Page

    B->>L: POST / (username, password)
    L->>P: login()
    Note over P: Verify credentials
    P->>S: setUsername("natalie")
    P-->>L: true
    L-->>B: Redirect /main

    Note over P: POST ends and LoginProcessor is released
    Note over S: Username persists across requests in this HTTP session

    B->>M: GET /main
    M->>S: getUsername()
    S-->>M: natalie
    M-->>B: Welcome, natalie

    B->>M: GET /main (Refresh)
    M->>S: getUsername()
    S-->>M: natalie
    M-->>B: Welcome, natalie

    B->>M: GET /main?logout
    M->>S: setUsername(null)
    Note over S: Username cleared, HTTP session continues
    M->>S: getUsername()
    S-->>M: null
    M-->>B: Redirect /

    B->>L: GET /
    L-->>B: Login Page
```

------

### **9.2.17 Session-scoped Bean 什么时候被销毁？**

Request-scoped bean 的生命周期非常容易理解。

Request 结束，它的生命周期就结束了。

那么 Session-scoped bean 呢？

它的生命周期取决于对应的 HTTP Session。

常见的结束方式有以下几种。

**Session Timeout**

假设 application 设定 session 在连续 30 分钟没有活动之后过期。

```
10:00  Login
10:05  View Profile
10:10  View Products
10:40  Session Timeout
```

HTTP Session 过期之后，对应的 session-scoped bean 生命周期也随之结束。

用户再次访问网站时，通常需要重新登录。

**主动结束 Session**

Application 可以通过 Servlet API 主动使 session 失效。

```
session.invalidate();
```

这会结束整个 HTTP Session，同时结束与它关联的 session-scoped beans 的生命周期。

**Application 停止或重启**

如果 session 数据只保存在 application 的 memory 中，而且没有额外的持久化机制，那么 application 重启后，原来的 session 数据也可能丢失。

另外，关闭 Browser 并不保证 Server 立即销毁 HTTP Session。

因为 Server 通常无法马上知道用户是否已经关闭了 Browser。

------

### **9.2.18 使用 Session Scope 时需要注意的问题**

作者在第 211 页专门列出了一张表格，讨论 Session Scope 在 production application 中需要考虑的问题。

这一部分非常重要，因为它解释了为什么我们不能随意地将所有数据都放进 Session Scope。

**Memory Consumption**

Session-scoped bean 的生命周期比 request-scoped bean 长。

假设一个 request 只需要 100 milliseconds 就可以处理完成，而一个 HTTP Session 可以持续 30 分钟甚至几个小时。

这意味着 session-scoped bean 会占用 memory 更长的时间。

假设每个 session 保存 1 MB 的数据。

| Active Sessions | Session Data Memory |
| --------------- | ------------------- |
| 100             | 100 MB              |
| 1,000           | 1 GB                |
| 10,000          | 10 GB               |
| 100,000         | 100 GB              |

以上是简化估算，尚未计算额外的 object 和管理开销。

所以作者建议，不要在 session 中保存过多的数据。

例如：

```
@SessionScope
@Service
public class UserSession {

    private Long userId;
    private String username;
}
```

这种少量数据相对容易管理。

但是如果你保存：

```
@SessionScope
@Service
public class UserSession {

    private List<Order> orderHistory;
    private List<Product> allProducts;
    private List<Image> images;
}
```

随着用户数量增加，就可能产生很大的 memory 压力。

作者也特别强调，不要在 session bean 中保存 password、private key 等敏感信息。

------

**Multithreading 和 Race Condition**

在学习 Request Scope 时，我们知道每个 request 都有自己的 bean instance。

但是 Session Scope 有一个不同的特点。

**同一个 session 可以同时发送多个 HTTP requests。**

例如，用户在同一个 Browser 打开两个 tabs，同时操作购物车。

假设购物车有以下代码。

```
@Service
@SessionScope
public class ShoppingCart {

    private int quantity = 5;

    public void addProduct() {
        quantity++;
    }
}
```

现在两个 tabs 同时发送 request。

```mermaid
flowchart TD
    A["Browser Tab A"] --> C["Request A - Thread 1"]
    B["Browser Tab B"] --> D["Request B - Thread 2"]

    C --> E["ShoppingCart@001<br/>quantity = 5"]
    D --> E
```

你可能认为执行两次 `quantity++` 之后，结果一定是 7。

但是 `quantity++` 实际上涉及几个步骤。

1. 读取当前 quantity。
2. 将读取到的值加 1。
3. 将结果写回 quantity。

假设两个 Threads 的执行顺序如下。

| Step | Thread 1   | Thread 2   | 实际 quantity |
| ---- | ---------- | ---------- | ------------- |
| 1    | 读取 5     |            | 5             |
| 2    |            | 读取 5     | 5             |
| 3    | 计算 5 + 1 |            | 5             |
| 4    |            | 计算 5 + 1 | 5             |
| 5    | 写入 6     |            | 6             |
| 6    |            | 写入 6     | 6             |

最终结果是：

```
Expected: 7
Actual:   6
```

这就是 Race Condition 的一个例子。

所以，即使一个 session-scoped bean 只属于一个 session，也不代表它一定是 thread-safe 的。

作者建议在设计时尽量避免这种并发修改共享数据的情况，确实有需要时才考虑 synchronization。

------

**Stateful Application 与多个 Server 的问题**

作者提出的第三个问题，在未来你学习 Backend System Design 的时候会非常有用。

假设刚开始，我们的 application 只有一个 Server。

```mermaid
flowchart TD
    A["Browser"] --> B["Spring Boot Server"]

    B --> C["Session ABC123<br/>username = natalie"]
```

所有 requests 都发送给同一个 Server，因此可以正常取得 session 数据。

但是，随着用户数量越来越多，一个 Server 已经不足以处理所有 requests。

于是，我们启动两个 Spring Boot application instances，并使用 Load Balancer 分配 requests。

Load Balancer 的作用就是将收到的 requests 分配给不同的 Servers。

```mermaid
flowchart TD
    A["Browser"]
    B["Load Balancer"]

    A --> B

    B -->|"POST /"| C["Server A"]
    B -->|"GET /main"| D["Server B"]

    C --> E["Session ABC123<br/>username = natalie"]
    D --> F["找不到对应的 Session Data"]
```

假设登录 request 被发送到 Server A。

Server A 在自己的 memory 中保存：

```
Session ABC123
username = natalie
```

但是，下一次访问 `/main` 的 request 被分配到 Server B。

虽然 Browser 携带了同一个 Session ID，但是 Server B 的 memory 中没有这份数据。

于是 Server B 可能认为用户还没有登录。

这就是作者所说的 Stateful 问题。

**什么是 Stateful？**

State 指的是 application 需要保留的状态或数据。

当后续 request 的处理依赖于之前保存在某个 Server 中的状态时，这个设计就具有 Stateful 的特点。

作者建议，在决定使用 Session Scope 之前，可以考虑是否将需要共享的数据保存在 Database 等独立的数据存储中，从而减少对某个 application instance 的依赖。

```mermaid
flowchart TD
    A["Browser"] --> B["Load Balancer"]

    B --> C["Server A"]
    B --> D["Server B"]

    C --> E[("Shared Database")]
    D --> E
```

这样，不同 Servers 就有机会访问同一份数据。

当然，application 仍然需要一种机制来识别当前用户以及找到正确的数据。

现阶段你只需要理解为什么将数据保存在单个 Server 的 memory 中，会影响 application 将来的扩展能力。

------

### **9.2.19 实际 Production System 会使用 Session Scope 吗？**

结合你上一节提出的问题，这里也值得说明一下。

HTTP Session 在实际 production application 中仍然是一个非常重要的机制。

不过，开发人员不一定会像书中这样，自己创建一个 `@SessionScope` bean 来管理登录状态。

尤其是在使用 Spring Security 的 application 中，通常会交给 Spring Security 管理 authentication 和相关的登录状态。

书中的以下代码：

```
if ("natalie".equals(username)
        && "password".equals(password)) {

    loggedUserManagementService.setUsername(username);
}
```

以及：

```
if (username == null) {
    return "redirect:/";
}
```

都是为了让你能够直接看到登录状态是如何被保存和检查的。

实际 production system 也不应该直接照搬书中使用 GET 执行 Logout、hardcoded password，以及仅检查 username 的做法。

那么学习这一节对未来学习 Spring Security 有没有帮助？

**非常有帮助。**

因为现在你已经能够回答几个重要的问题。

- 为什么用户登录一次之后，可以继续访问其他页面？
- 为什么 HTTP 是 stateless，却仍然能够维持登录状态？
- 为什么不同用户不会共享同一份登录信息？
- 为什么 Session Timeout 之后用户可能需要重新登录？
- 为什么多个 Server 会让 Session 管理变得困难？

未来学习 Spring Security 时，你就能理解它正在帮你解决哪些问题。

至于 `@SessionScope` 这个 annotation 本身，你不一定需要经常使用，但它背后的 HTTP Session 与 object lifecycle 非常值得掌握。

------

### **9.2.20 总结**

到目前为止，我们已经学习了两种 Spring Web Scopes。

它们之间最本质的区别是数据需要存活多久。

|                   | Request Scope    | Session Scope                 |
| ----------------- | ---------------- | ----------------------------- |
| Annotation        | `@RequestScope`  | `@SessionScope`               |
| Instance 创建单位 | HTTP Request     | HTTP Session                  |
| 生命周期          | 一次 Request     | 整个 Session                  |
| 跨 Request 共享   | 不可以           | 可以                          |
| 不同 Session 共享 | 不可以           | 不可以                        |
| Concurrent Access | 通常较少         | 有可能                        |
| 书中的例子        | `LoginProcessor` | `LoggedUserManagementService` |
| 适合保存          | 当前提交的信息   | 需要跨页面保留的信息          |

最后，我们从整个 application 的角度，再看一次各个 class 的关系。

```mermaid
flowchart TD
    A["Browser"]

    A -->|"POST /"| B["LoginController<br/>Singleton"]
    A -->|"GET /main"| C["MainController<br/>Singleton"]

    B --> D["LoginProcessor<br/>Request Scope"]

    D -->|"Authentication 成功后<br/>setUsername()"| E["LoggedUserManagementService<br/>Session Scope"]

    C -->|"getUsername()"| E

    C --> F["Model"]
    F --> G["main.html"]
```

你可以用以下三个问题来记住目前学习过的这些 scope。

**Singleton**

> 这个 object 是否可以让整个 application 的所有用户共同使用？

**Request Scope**

> 这个 object 是否只在处理当前 HTTP request 的过程中需要存在？

**Session Scope**

> 这个 object 是否需要在同一个 HTTP Session 的多个 requests 之间持续存在？

而下一节 9.3，作者将介绍最后一种 Web Scope —— **Application Scope**，它允许不同 HTTP Sessions 之间共享同一个 bean instance。

## **9.3 Using the application scope in a Spring web app**

在前面两个 section，我们已经学习了两种不同的 web scope。

- **Request scope** — 让一个 bean 的生命周期跟随一个 HTTP request。
- **Session scope** — 让一个 bean 的生命周期跟随一个 HTTP session。

现在，我们来到 Chapter 9 的最后一种 web scope —— **Application scope**。

这一节的内容比较简单，因为它和我们在 Chapter 5 学过的 singleton scope 非常相似。

不过，这一节还有一个很重要的学习目的，就是理解为什么作者不建议在 production application 中使用 application scope，以及它可能带来的问题。

------

### **9.3.1 为什么我们需要 Application scope？**

让我们继续使用 9.1 和 9.2 所开发的 Login Application。

目前，我们的 application 已经可以做到以下事情。

- 用户可以输入 username 和 password。
- Application 可以验证用户的 credentials。
- Login 成功后，application 可以记住当前登录的用户。
- 用户可以 logout。

假设现在我们要增加一个新的功能。

**我们希望记录整个 application 从启动到现在，总共发生过多少次 login attempt。**

例如：

| 时间    | User     | Action             | Total Login Attempts |
| ------- | -------- | ------------------ | -------------------- |
| 9:00 AM | Richard  | Login successfully | 1                    |
| 9:05 AM | Richard  | Login failed       | 2                    |
| 9:10 AM | Daniella | Login successfully | 3                    |
| 9:15 AM | Natalie  | Login successfully | 4                    |
| 9:20 AM | Richard  | Login successfully | 5                    |

无论是哪一个用户尝试 login，无论成功还是失败，我们都需要将同一个 counter 加一。

那么问题来了。

**我们应该将这个 counter 存放在哪里？**

**可以使用 Request scope 吗？**

假设我们这样实现。

```
@Service
@RequestScope
public class LoginCountService {

    private int count;

    public void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}
```

当 Richard 第一次尝试 login 时，Spring 创建一个新的 `LoginCountService` instance。

```
count = 0;
count++;
```

现在 `count` 等于 1。

但是，当这个 HTTP request 结束后，这个 bean 的生命周期也结束了。

当 Richard 再次尝试 login 时，Spring 又会创建一个新的 instance。

```
count = 0;
count++;
```

结果又是 1。

```mermaid
flowchart TD
    A[Richard - Request 1] --> B[LoginCountService Instance 1]
    B --> C[count = 1]
    C --> D[Request ends - Bean destroyed]

    E[Richard - Request 2] --> F[LoginCountService Instance 2]
    F --> G[count = 1]
    G --> H[Request ends - Bean destroyed]
```

由于每一个 HTTP request 都拥有自己的 instance，我们无法累积之前的 count。

因此，Request scope 无法满足这个需求。

**可以使用 Session scope 吗？**

既然 Request scope 的生命周期太短，那么我们尝试使用 Session scope。

```
@Service
@SessionScope
public class LoginCountService {

    private int count;

    public void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}
```

现在，同一个 session 发出的多个 HTTP request 可以共享同一个 instance。

Richard 连续尝试 login 三次，他的 counter 将会等于 3。

但是，当 Daniella 使用另一个 session 尝试 login 时，Spring 会为她创建另一个 `LoginCountService` instance。

```mermaid
flowchart TD
    subgraph S1[Richard - Session A]
        A[Request 1] --> D[LoginCountService A]
        B[Request 2] --> D
        C[Request 3] --> D
        D --> E[count = 3]
    end

    subgraph S2[Daniella - Session B]
        F[Request 1] --> H[LoginCountService B]
        G[Request 2] --> H
        H --> I[count = 2]
    end
```

我们得到的是：

| Session  | Count |
| -------- | ----- |
| Richard  | 3     |
| Daniella | 2     |

但是我们真正想要的结果是一个所有用户共享的 counter，其值为 5。

因此，Session scope 也无法满足这个需求。

**我们需要一个所有用户都能共享的 bean**

现在，我们可以明确这个 bean 需要具备什么特性了。

1. HTTP request 结束后，bean 依然存在。
2. HTTP session 结束后，bean 依然存在。
3. 不同用户发出的 HTTP request 都可以访问同一个 bean。
4. 只要这个 web application 仍然运行，bean 就可以继续保存之前的状态。

这就是 **Application scope** 所提供的行为。

------

### **9.3.2 什么是 Application scope？**

Application scope 是 Spring 提供的一种 web scope。

当我们将一个 bean 定义为 application-scoped bean 时，Spring 会让同一个 web application 中的所有 HTTP request 共享这个 bean 的同一个 instance。

无论这些 HTTP request 来自哪个用户、哪个 browser、哪个 session。

```mermaid
flowchart TD
    A[Richard] --> B[HTTP Request 1]
    A --> C[HTTP Request 2]

    D[Daniella] --> E[HTTP Request 3]
    D --> F[HTTP Request 4]

    G[Natalie] --> H[HTTP Request 5]

    subgraph APP[Spring Web Application]
        I[LoginCountService Instance]
        I --> J[count = 5]
    end

    B --> I
    C --> I
    E --> I
    F --> I
    H --> I
```

这实际上就是书中 **Figure 9.14** 想要表达的概念。

你可以将这个 bean 想象成放在公司入口的一台计数器。

无论哪一个员工进入公司，大家都会使用同一台计数器。

员工离开公司，并不会导致计数器消失。

只有当整个 application 结束运行时，这个 application-scoped bean 的生命周期才会结束。

**如何定义一个 Application-scoped bean？**

非常简单，只需要使用一个新的 annotation。

```
@ApplicationScope
```

例如书中的 Listing 9.12。

```
@Service
@ApplicationScope
public class LoginCountService {

    private int count;

    public void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}
```

这里有两个 annotation，各自承担不同的责任。

| Annotation          | Responsibility                                               |
| ------------------- | ------------------------------------------------------------ |
| `@Service`          | 告诉 Spring 将这个 class 注册为 bean，并表达它承担 service 的职责 |
| `@ApplicationScope` | 告诉 Spring 如何管理这个 bean 的生命周期和共享范围           |

由于 Java 的 `int` instance variable 默认值为 0，因此第一次使用这个 bean 时，`count` 的初始值为 0。

此后，每一次调用：

```
loginCountService.increment();
```

都会修改同一个 instance 中的 `count`。

------

### **9.3.3 将 Application scope 整合到 Login Application**

接下来，我们看看作者如何将这个功能加入之前的 Login Application。

书中对应的 example project 是 `sq-ch9-ex3`。

**回顾目前的 Application Architecture**

在 9.1 和 9.2，我们已经创建了几个不同的 component。

| Class                         | Scope     | Responsibility              |
| ----------------------------- | --------- | --------------------------- |
| `LoginController`             | Singleton | 接收 login request          |
| `LoginProcessor`              | Request   | 处理当前的 login attempt    |
| `LoggedUserManagementService` | Session   | 记住当前 session 登录的用户 |
| `MainController`              | Singleton | 处理 main page request      |

现在我们增加一个新的 component。

| Class               | Scope       | Responsibility                |
| ------------------- | ----------- | ----------------------------- |
| `LoginCountService` | Application | 记录所有用户的 login attempts |

注意，这里开始出现一个很有意思的现象。

**同一个 application 中，不同 bean 可以拥有完全不同的生命周期，并且它们依然可以互相合作。**

**将 LoginCountService 注入 LoginProcessor**

我们应该在哪里增加 login count 呢？

每当用户提交 login form 时，`LoginProcessor` 都会负责处理这一次的 login attempt。

因此，我们可以让 `LoginProcessor` 调用 `LoginCountService`。

书中的 Listing 9.13 如下，省略了 getter 和 setter。

```
@Component
@RequestScope
public class LoginProcessor {

    private final LoggedUserManagementService loggedUserManagementService;

    private final LoginCountService loginCountService;

    private String username;
    private String password;

    public LoginProcessor(
            LoggedUserManagementService loggedUserManagementService,
            LoginCountService loginCountService) {

        this.loggedUserManagementService = loggedUserManagementService;
        this.loginCountService = loginCountService;
    }

    public boolean login() {

        loginCountService.increment();

        String username = this.getUsername();
        String password = this.getPassword();

        boolean loginResult = false;

        if ("natalie".equals(username)
                && "password".equals(password)) {

            loginResult = true;

            loggedUserManagementService.setUsername(username);
        }

        return loginResult;
    }
}
```

我们一步一步来看。

**Step 1 — 使用 Constructor Injection**

```
public LoginProcessor(
        LoggedUserManagementService loggedUserManagementService,
        LoginCountService loginCountService) {

    this.loggedUserManagementService = loggedUserManagementService;
    this.loginCountService = loginCountService;
}
```

这里使用了我们在 Chapter 3 学过的 Dependency Injection。

Spring 将两个 dependency 注入 `LoginProcessor`。

```mermaid
flowchart TD
    A["LoginProcessor<br/>@RequestScope"]

    A -->|Dependency| B["LoggedUserManagementService<br/>@SessionScope"]

    A -->|Dependency| C["LoginCountService<br/>@ApplicationScope"]

    B --> D[Current session username]
    C --> E[Total login attempts]
```

虽然每一个 HTTP request 都会获得自己的 `LoginProcessor`，但是：

- 同一个 session 中的这些 `LoginProcessor` 会访问同一个 `LoggedUserManagementService` instance。
- 所有 session 中的这些 `LoginProcessor` 都会访问同一个 `LoginCountService` instance。

Spring 负责根据不同的 scope 找到对应的 instance。

**Step 2 — 增加 Login Count**

```
loginCountService.increment();
```

每当 `login()` 被调用时，第一件事情就是增加 counter。

这里我希望你注意一下，这行代码被放在了什么位置。

```
public boolean login() {

    loginCountService.increment();

    // Validate credentials

    if (...) {
        ...
    }
}
```

为什么作者将它放在 `if` statement 的外面，而且是在验证 credentials 之前？

因为作者希望记录的是 **login attempts**。

以下两种情况都应该被记录。

| Username | Password | Result  | Count |
| -------- | -------- | ------- | ----- |
| natalie  | 123456   | Failed  | 1     |
| natalie  | abcdef   | Failed  | 2     |
| natalie  | password | Success | 3     |

如果我们将它移动到 `if` statement 里面：

```
if ("natalie".equals(username)
        && "password".equals(password)) {

    loginCountService.increment();

    loginResult = true;

    loggedUserManagementService.setUsername(username);
}
```

那么这个 counter 的含义就变成了 successful login count。

相同的代码，只是放置的位置不同，就改变了整个 business logic 的含义。

**Step 3 — 记录成功登录的用户**

```
loggedUserManagementService.setUsername(username);
```

这个部分和 9.2 一样。

只有当用户成功 login 时，我们才需要将 username 保存到当前 session 所对应的 bean 中。

到这里，我们已经同时使用了三种 web scope。

------

### **9.3.4 三种 Web Scope 如何一起工作？**

我认为这是整个 Chapter 9 最值得理解的部分。

让我们模拟一个实际运行的过程。

假设现在有两个用户，分别使用不同的 browser session 访问我们的 application。

为了方便理解，假设 application 支持 Richard 和 Daniella 两个账号。书中的实际代码只接受 natalie。

**Step 1 — Richard 第一次尝试 Login**

Richard 输入错误的 password。

```
POST /

username=Richard
password=wrongpassword
```

此时：

- `LoginProcessor` 负责处理这一次提交的数据。
- `LoginCountService` 将 count 增加到 1。
- Credentials 验证失败，当前 session 没有保存登录用户。

| Bean                                  | State              |
| ------------------------------------- | ------------------ |
| LoginProcessor A                      | username = Richard |
| Richard's LoggedUserManagementService | username = null    |
| LoginCountService                     | count = 1          |

当 HTTP request 结束后，`LoginProcessor A` 的生命周期结束。

但是 `count` 依然是 1。

**Step 2 — Richard 再次尝试 Login**

这一次，Richard 输入正确的 password。

```
POST /

username=Richard
password=correctpassword
```

Spring 为这次 request 创建一个新的 `LoginProcessor`。

由于这是同一个 session，因此 Richard 仍然使用自己原来的 session-scoped bean（如果之前尚未实际创建，则在首次访问时创建）。

| Bean                                  | State              |
| ------------------------------------- | ------------------ |
| LoginProcessor B                      | username = Richard |
| Richard's LoggedUserManagementService | username = Richard |
| LoginCountService                     | count = 2          |

Richard 成功 login。

**Step 3 — Daniella 尝试 Login**

现在另一个用户 Daniella 也成功 login。

由于 Daniella 拥有不同的 session，因此她会有自己的 `LoggedUserManagementService`。

但是她使用的 `LoginCountService` 和 Richard 完全相同。

| Bean                                   | State               |
| -------------------------------------- | ------------------- |
| LoginProcessor C                       | username = Daniella |
| Richard's LoggedUserManagementService  | username = Richard  |
| Daniella's LoggedUserManagementService | username = Daniella |
| LoginCountService                      | count = 3           |

整个过程可以用下面这张图来理解。

```mermaid
flowchart TD

    subgraph R[Richard - Session A]
        A["LoginProcessor A<br/>Failed, session username unchanged"]
        B[LoginProcessor B]
        C["LoggedUserManagementService A<br/>username = Richard"]

        B -->|Success: setUsername| C
    end

    subgraph D[Daniella - Session B]
        E[LoginProcessor C]
        F["LoggedUserManagementService B<br/>username = Daniella"]

        E -->|Success: setUsername| F
    end

    subgraph APP[Application Scope]
        G["LoginCountService<br/>count = 3"]
    end

    A -->|increment| G
    B -->|increment| G
    E -->|increment| G
```

图中展示的是三次 request 的历史过程，各个 `LoginProcessor` 会在对应的 request 结束后销毁。

**Step 4 — Richard Logout**

当 Richard 点击 logout 时，书中的代码会执行：

```
loggedUserManagementService.setUsername(null);
```

现在 application 的状态变成：

| Bean                                   | State               |
| -------------------------------------- | ------------------- |
| Richard's LoggedUserManagementService  | username = null     |
| Daniella's LoggedUserManagementService | username = Daniella |
| LoginCountService                      | count = 3           |

Richard logout 不会影响 Daniella 的登录状态，也不会影响全局的 login count。

这就是不同 scope 所提供的数据共享范围。

------

### **9.3.5 如何将 Login Count 显示在 Main Page？**

现在我们已经可以记录 login attempts 了。

接下来的问题就是如何将这个数字显示给用户。

这里会重新用到我们在 Chapter 7 和 Chapter 8 学过的 Spring MVC 知识。

**从 Controller 获取 Count**

书中的 Listing 9.14。

```
@Controller
public class MainController {

    // Dependencies omitted

    @GetMapping("/main")
    public String home(
            @RequestParam(required = false) String logout,
            Model model) {

        if (logout != null) {
            loggedUserManagementService.setUsername(null);
        }

        String username =
                loggedUserManagementService.getUsername();

        int count = loginCountService.getCount();

        if (username == null) {
            return "redirect:/";
        }

        model.addAttribute("username", username);
        model.addAttribute("loginCount", count);

        return "main.html";
    }
}
```

这一次新增的部分是：

```
int count = loginCountService.getCount();
```

从 application-scoped bean 中读取当前 login count。

然后：

```
model.addAttribute("loginCount", count);
```

通过 `Model` 将这个值传递给 view。

注意这两行代码。

```
String username =
        loggedUserManagementService.getUsername();

int count = loginCountService.getCount();
```

虽然它们位于同一个 controller method 中，但它们的数据来自不同的 scope。

| Data       | Source            | Sharing      |
| ---------- | ----------------- | ------------ |
| username   | Session scope     | 当前 session |
| loginCount | Application scope | 所有 session |

因此，两个不同的用户可以看到不同的 username，但是在读取时刻相同的情况下，他们看到的 login count 是一样的。

**使用 Thymeleaf 显示 Count**

书中的 Listing 9.15。

```
<!DOCTYPE html>
<html lang="en" xmlns:th="http://www.thymeleaf.org">

<head>
    <meta charset="UTF-8">
    <title>Login</title>
</head>

<body>

    <h1>
        Welcome, <span th:text="${username}"></span>!
    </h1>

    <h2>
        Your login number is
        <span th:text="${loginCount}"></span>
    </h2>

    <a href="/main?logout">Log out</a>

</body>
</html>
```

假设 Richard 和 Daniella 都在第三次 login attempt 之后访问或刷新 main page。

Richard 看到的页面：

> **Welcome, Richard!**
>
> **Your login number is 3**
>
> Log out

Daniella 看到的页面：

> **Welcome, Daniella!**
>
> **Your login number is 3**
>
> Log out

这里有一个容易误解的地方。

如果之后又有其他用户尝试 login，导致 count 增加到 4，Richard 已经打开的 HTML 页面并不会自动更新。

因为 Thymeleaf 是在 server 处理 request 时生成 HTML 的。

Richard 需要再次发送 HTTP request，例如 refresh 页面，才能获得最新的 count。

整个数据流如下。

```mermaid
flowchart TD
    A[Browser] -->|GET /main| B[MainController]

    B -->|getUsername| C[Session-scoped Bean]
    B -->|getCount| D[Application-scoped Bean]

    C --> E["username = Richard"]
    D --> F["loginCount = 3"]

    E --> G[Model]
    F --> G

    G --> H[Thymeleaf]
    H --> I[Generated HTML]
    I --> J[Browser displays page]
```

------

### **9.3.6 Application scope 和 Singleton scope 有什么区别？**

读到这里，你可能已经有一个疑问了。

> 在 Chapter 5 学习 singleton scope 的时候，Spring 也是只创建一个 instance，然后所有需要它的 component 都共享这个 instance。
>
> 那为什么我们还需要 Application scope？

这是一个非常合理的问题。

假设我直接移除 `@ApplicationScope`。

```
@Service
public class LoginCountService {

    private int count;

    public void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}
```

由于 Spring 默认使用 singleton scope，这个 bean 就变成了 singleton bean。

那么我们的 Login Application 还能正常计算 login attempts 吗？

**可以。在本书目前使用的 application architecture 中，两者表现出来的行为几乎一样。**

要理解它们真正的区别，我们需要先认识两个名字非常相似的东西。

**ApplicationContext 和 ServletContext**

**ApplicationContext**

这是我们在 Chapter 2 就已经认识的 Spring container。

它负责管理 Spring beans、dependencies 和 bean life cycle。

例如以前我们手动创建的：

```
var context =
    new AnnotationConfigApplicationContext(
        ProjectConfig.class
    );
```

**ServletContext**

当 Tomcat 运行一个 web application 时，会为这个 web application 提供一个 `ServletContext`。

你可以将它理解为整个 web application 共享的一个运行环境对象。

它可以保存属于整个 web application 的数据。

```mermaid
flowchart TD
    A[Tomcat] --> B[Web Application]

    B --> C[ServletContext]

    C --> D[Spring ApplicationContext]
    D --> E[Singleton Bean]

    C --> F[Application-scoped Bean]
```

现在我们就能理解两者的区别了。

- **Singleton scope** 的共享范围由 Spring `ApplicationContext` 决定。
- **Application scope** 的共享范围由 `ServletContext` 决定。

更准确地说，singleton 是每个 Spring container 中，每个 bean definition 对应一个 instance。Application scope 则是每个 `ServletContext` 中，每个对应的 bean name 共享一个 instance。

**什么时候会出现区别？**

假设一个 web application 内部存在两个 Spring `ApplicationContext`。

这种 architecture 是允许存在的，目前你只需要知道这个可能性。

```mermaid
flowchart TD

    subgraph WEB[Web Application - ServletContext]

        subgraph C1[Spring ApplicationContext A]
            A[Singleton Bean A]
        end

        subgraph C2[Spring ApplicationContext B]
            B[Singleton Bean B]
        end

        C[Application-scoped Bean]

        A --> C
        B --> C

    end
```

如果两个 Spring container 各自注册了相同的 singleton bean definition，它们可以分别创建自己的 singleton instance。

但是对于同一个 application-scoped bean name，它们可以通过共同的 `ServletContext` 共享同一个 instance。

|                               | Singleton scope       | Application scope   |
| ----------------------------- | --------------------- | ------------------- |
| Annotation                    | `@Scope("singleton")` | `@ApplicationScope` |
| Default scope                 | Yes                   | No                  |
| 共享范围                      | ApplicationContext    | ServletContext      |
| 普通非 Web Spring application | 可以使用              | 不适用              |
| Spring web application        | 可以使用              | 可以使用            |
| 不同 HTTP request 共享        | Yes                   | Yes                 |
| 不同 HTTP session 共享        | Yes                   | Yes                 |
| 可能存在 concurrency problem  | Yes                   | Yes                 |

书中对于同一个 type 只能存在一个 application-scoped instance 的说法做了简化。实际 Spring 是根据 bean name 区分的，因此同一个 Java class 也可以注册为多个不同名称的 application-scoped bean。

对于目前学习的 Spring Boot application，通常只有一个主要的 `ApplicationContext`，所以你很难在这个例子中观察到两者的区别。

------

### **9.3.7 为什么作者不建议在 Production Application 中使用 Application scope？**

这是这一节最重要的部分之一。

作者甚至在介绍 Application scope 之前，就已经表达了他不建议大家在 production application 中使用它。

为什么呢？

我们需要回到 Chapter 5 学过的一个概念。

**Mutable state 和 concurrency problem。**

**问题一 — Concurrency Problem**

让我们重新观察作者提供的代码。

```
@Service
@ApplicationScope
public class LoginCountService {

    private int count;

    public void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}
```

这段代码看起来非常简单。

但是它存在一个问题。

假设 Richard 和 Daniella 恰好在同一时间尝试 login。

Tomcat 可以使用不同的 thread 同时处理这两个 HTTP request。

```mermaid
flowchart TD
    A[Richard] --> B[Thread A]
    C[Daniella] --> D[Thread B]

    B -->|increment| E[LoginCountService]
    D -->|increment| E

    E --> F[count = 10]
```

假设当前：

```
count = 10;
```

两个 thread 分别执行一次：

```
count++;
```

理论上，我们期望最终结果为 12。

但是实际结果有可能是 11。

为什么？

因为虽然 `count++` 看起来只有一行 Java code，但是它实际上包含三个逻辑操作。

```
int temp = count;   // Read
temp = temp + 1;    // Modify
count = temp;       // Write
```

假设两个 thread 的执行顺序如下。

| Step | Thread A         | Thread B         | Shared count |
| ---- | ---------------- | ---------------- | ------------ |
| 1    | Read 10          |                  | 10           |
| 2    |                  | Read 10          | 10           |
| 3    | Calculate 10 + 1 |                  | 10           |
| 4    |                  | Calculate 10 + 1 | 10           |
| 5    | Write 11         |                  | 11           |
| 6    |                  | Write 11         | 11           |

两个 thread 都完成了自己的工作。

但是其中一次 increment 被覆盖了。

最终：

```
count = 11;
```

这种情况称为 **Race Condition**，这里具体发生的是 **Lost Update**。

这个问题和 Chapter 5 中 singleton bean 所面对的问题完全一样。

原因在于多个 thread 正在同时修改同一个 shared mutable state。

**能不能解决这个问题？**

可以。例如使用 Java 提供的 `AtomicInteger`。

```
@Service
@ApplicationScope
public class LoginCountService {

    private final AtomicInteger count =
            new AtomicInteger(0);

    public void increment() {
        count.incrementAndGet();
    }

    public int getCount() {
        return count.get();
    }
}
```

`AtomicInteger` 可以保证这里的 increment operation 具有 atomicity，避免刚才的 Lost Update。

这是对书中例子的一个小补充。目前你只需要理解它解决了多个 thread 同时增加 counter 的问题。

但是，即使我们解决了 concurrency problem，仍然存在其他限制。

**问题二 — Application Restart 导致数据丢失**

假设我们的 application 已经运行了一个月。

```
count = 125000;
```

现在 developer 修复了一个 bug，需要重新启动 application。

当原来的 application 停止时，原本的 application-scoped bean 也会被销毁。

新的 application 启动后，重新创建的 `LoginCountService` 中：

```
count = 0;
```

之前一个月所累积的数据全部消失了。

因为这些数据一直保存在 memory 中。

```mermaid
flowchart TD
    A[Application Running] --> B[count = 125000]

    B --> C[Application Shutdown]

    C --> D[Bean Destroyed]

    D --> E[Application Restart]

    E --> F[New LoginCountService]

    F --> G[count = 0]
```

如果我们的需求只是记录本次 application 启动后的 login attempts，这个行为是合理的。

但是，如果 business requirement 是记录系统历史上所有的 login attempts，那么这种设计就不合适了。

**问题三 — 多个 Application Instance 无法共享数据**

这是书中没有展开，但是对于你未来学习 Java backend 非常值得理解的一点。

假设未来我们的 application 拥有大量用户，一台 server 已经无法处理所有 HTTP request。

于是我们同时运行三个 Spring Boot application instance，通过 Load Balancer 分配 request。

```mermaid
flowchart TD
    A[Users] --> B[Load Balancer]

    B --> C[Spring Boot Instance 1]
    B --> D[Spring Boot Instance 2]
    B --> E[Spring Boot Instance 3]

    C --> F[count = 100]
    D --> G[count = 150]
    E --> H[count = 200]
```

每一个 application instance 都有自己的 memory、自己的 `ServletContext` 和自己的 application-scoped bean。

因此，每一个 instance 都有自己的 counter。

整个系统实际上已经发生了 450 次 login attempts，但是没有任何一个 instance 的 counter 是 450。

这也说明了一个很重要的概念。

**Application scope 中的 Application，指的是当前运行的这个 web application instance。**

它的共享范围不会自动延伸到其他 server 或其他运行中的 application instance。

------

### **9.3.8 那么在 Production Application 中应该怎么做？**

作者建议使用 **Persistence Layer**，例如 Database。

这个部分将在 Chapter 11 中学习。

我们先简单理解它的设计思想。

```mermaid
flowchart TD
    A[Users] --> B[Load Balancer]

    B --> C[Spring Boot Instance 1]
    B --> D[Spring Boot Instance 2]
    B --> E[Spring Boot Instance 3]

    C --> F[(Database)]
    D --> F
    E --> F

    F --> G[Total Login Attempts = 450]
```

现在所有 application instance 都访问同一个 Database。

我们可以让 Database 负责执行 atomic update。

例如：

```
UPDATE login_statistics
SET login_count = login_count + 1
WHERE id = 1;
```

在支持相应 concurrency control 的常见 relational database 中，这种写法可以避免前面演示的 Lost Update。

同时，application restart 也不会导致 Database 中的记录消失。

至于 Spring 如何访问 Database、如何执行 SQL，我们会在 Chapter 11 详细学习。

**如果 Application-scoped bean 不保存 Mutable State 呢？**

这也是作者在本节提到的另一个观点。

为了避免 concurrency problem，我们可以尽量让 application-scoped bean 保持 immutable 或 stateless。

例如：

```
@Service
@ApplicationScope
public class PriceService {

    public double calculatePrice(
            double price,
            int quantity) {

        return price * quantity;
    }
}
```

这个 class 没有保存任何 mutable instance variable。

每一次 method execution 都只使用自己的 parameters。

因此，不同的 thread 调用这个 method 时，不会互相修改共享的数据。

但是这样一来，我们也可以直接使用默认的 singleton scope。

```
@Service
public class PriceService {

    public double calculatePrice(
            double price,
            int quantity) {

        return price * quantity;
    }
}
```

在当前的 application architecture 中，结果一样，而且定义更加简单。

这就是作者不太推荐 Application scope 的原因。

- 如果要保存重要的 shared mutable state，通常应该考虑 Database 等专门管理数据的组件。
- 如果 bean 是 stateless 或 immutable，默认的 singleton scope 通常已经足够。

Application scope 仍然有它的用途，例如保存只属于当前 web application、允许在 restart 后重建的共享数据。但在一般的 Spring Boot business application 中，很少需要特意使用它。

------

### **9.3.9 总结整个 Chapter 9 — Spring Web Scopes**

现在我们已经学完了 Chapter 9 的三种 web scope。

让我们将它们放在一起比较。

|                                    | Request scope   | Session scope               | Application scope    |
| ---------------------------------- | --------------- | --------------------------- | -------------------- |
| Annotation                         | `@RequestScope` | `@SessionScope`             | `@ApplicationScope`  |
| 生命周期                           | HTTP request    | HTTP session                | Web application      |
| 同一个 session 的不同 request 共享 | No              | Yes                         | Yes                  |
| 不同 session 共享                  | No              | No                          | Yes                  |
| Request 结束后仍然存在             | No              | Yes                         | Yes                  |
| Session 结束后仍然存在             | No              | No                          | Yes                  |
| Application restart 后仍然存在     | No              | No                          | No                   |
| 书中 Example                       | LoginProcessor  | LoggedUserManagementService | LoginCountService    |
| 保存的数据                         | Credentials     | Logged-in username          | Total login attempts |

**从时间的角度理解三种 Scope**

假设一个 web application 从早上 8 点运行到晚上 8 点。

Richard 在早上 9 点建立 session，并在早上 10 点结束 session。

在这段时间内，他发送了三个 HTTP request。

| 时间  | Event              | Request Bean | Session Bean | Application Bean |
| ----- | ------------------ | ------------ | ------------ | ---------------- |
| 8:00  | Application starts | —            | —            | 可用             |
| 9:00  | Request 1          | A            | S1           | APP              |
| 9:01  | Request 1 ends     | —            | S1           | APP              |
| 9:15  | Request 2          | B            | S1           | APP              |
| 9:16  | Request 2 ends     | —            | S1           | APP              |
| 9:30  | Request 3          | C            | S1           | APP              |
| 9:31  | Request 3 ends     | —            | S1           | APP              |
| 10:00 | Session ends       | —            | —            | APP              |
| 20:00 | Application stops  | —            | —            | —                |

这里展示的是 scope 的有效范围，实际 scoped bean 的 instance 可以在第一次被访问时才创建。

**从数据的角度理解三种 Scope**

```mermaid
flowchart TD
    A[What data do we need to store?]

    A --> B[Data for one HTTP request]
    A --> C[Data for one HTTP session]
    A --> D["Data shared within one web application"]

    B --> E["@RequestScope"]
    C --> F["@SessionScope"]
    D --> G["@ApplicationScope"]

    E --> H[Login credentials]
    F --> I[Logged-in username]
    G --> J[Total login attempts]
```

------

### **9.3.10 这一章真正希望你学会什么？**

我认为 Chapter 9 最重要的学习目标，是培养你在设计 application 时思考数据生命周期的能力。

以后当你准备在一个 Spring bean 中声明一个 instance variable 时，例如：

```
private String username;
```

你应该先问自己三个问题。

1. **Who owns this data?** 这个数据属于谁？
2. **Who should share this data?** 哪些 request 或用户应该共享这个数据？
3. **How long should this data live?** 这个数据应该存在多久？

假设你错误地写成：

```
@Service
@ApplicationScope
public class LoggedUserManagementService {

    private String username;

    // Getter and Setter
}
```

Richard login 后：

```
username = "Richard";
```

Daniella login 后：

```
username = "Daniella";
```

此时 Richard 再次访问 main page，可能会看到：

> **Welcome, Daniella!**

因为他们正在共享同一个 `username`。

这已经是一个严重的用户数据隔离问题。

即使这个变量只有一行代码，即使整个 application 可以正常 compile、正常启动、正常运行，错误的 bean scope 依然可能导致严重的设计问题。

**选择一个 bean 的 scope，本质上就是决定这个 bean 的 instance 由谁共享，以及它应该存活多久。**

这就是贯穿 Chapter 5 和 Chapter 9 的核心思想。
