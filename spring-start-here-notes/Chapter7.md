# Chapter 7 — Understanding Spring Boot and Spring MVC

## **7.1 What is a web app?**

从 Chapter 7 开始，我们正式进入这本书的第二个阶段。

回顾一下之前六个 Chapter，我们一直在学习 Spring 如何管理 Java objects，以及如何控制它们之间的关系。

| Chapter       | 学习内容                                 |
| ------------- | ---------------------------------------- |
| Chapter 1     | 为什么需要 Spring                        |
| Chapter 2     | 如何让 Spring 管理 objects               |
| Chapter 3     | 如何建立 beans 之间的关系                |
| Chapter 4     | 如何通过 abstractions 降低 coupling      |
| Chapter 5     | 如何管理 beans 的 scope 和 life cycle    |
| Chapter 6     | 如何通过 AOP 拦截 method execution       |
| **Chapter 7** | **如何使用 Spring 开发 Web Application** |

但是，在开始学习 Spring Boot 和 Spring MVC 之前，作者希望我们先理解一个更根本的问题。

**当用户在 browser 中点击一个按钮时，远在另一台电脑上的 Java program，是如何知道用户点击了这个按钮，并执行相应的 Java method 的？**

这就是整个 Section 7.1 想要建立的基础。

------

### **7.1.0 什么是 Web Application？**

在 1990s，如果你想使用一个 application，通常需要先把它安装在自己的电脑上。

例如，如果你想编辑一份 document，你需要安装 Microsoft Word。如果你想管理 email，你可能需要安装 Microsoft Outlook。

这些 application 我们称为 **Desktop Application**。

但随着 Internet 和 browser 的发展，越来越多的 application 可以直接通过 browser 使用。

| Desktop Application       | Web Application    |
| ------------------------- | ------------------ |
| Microsoft Word            | Google Docs        |
| Microsoft Excel           | Google Sheets      |
| Microsoft Outlook Desktop | Gmail              |
| Spotify Desktop           | Spotify Web Player |

你不再需要为每一个 application 单独安装一个 program。只需要打开 browser，输入 URL，就可以使用它们。

而且，你可以通过不同的设备访问同一个 application，例如 laptop、smartphone 和 tablet。

这就是作者在 Figure 7.1 想表达的变化。

![CleanShot 2026-12-29 at 10.11.24 AM](./assets/CleanShot%202026-12-29%20at%2010.11.24%20AM.png)

简单来说，按照作者在这一节给出的定义：

> **Web Application 就是用户能够通过 web browser 访问和使用的 application。**

那么，从 software developer 的角度来看，一个 Web Application 到底由什么组成？

------

### **7.1.1 A general overview of a web app**

**一个 Web Application 由两个主要部分组成**

假设我们现在想开发一个类似 Shopee 的 shopping application。

当用户打开 Shopee 时，他可以看到商品图片、商品名称、价格，以及 Add to Cart 按钮。

但是，你有没有想过这些商品的资料是从哪里来的？

难道 Shopee 把几百万件商品的资料全部储存在你的 laptop 里面吗？

当然不会。

这些资料通常储存在远端的 database 中。当你需要查看某些商品时，browser 会向 server 请求这些资料。

因此，我们可以把一个 Web Application 分成两个部分。

- **Client side（Frontend）**
- **Server side（Backend）**

**Client side — Frontend**

Client side 是用户直接接触和操作的部分。

在 Web Application 中，browser 是 web client，它负责运行和展示 frontend。

例如：

- 显示商品图片和价格。
- 接收用户输入的搜索关键词。
- 处理用户点击按钮的操作。
- 向 backend 发送 request。
- 接收 backend 的 response 并更新画面。

常见的 frontend technologies 包括 HTML、CSS 和 JavaScript。

**Server side — Backend**

Server side 负责接收 client 的 request，执行相应的 business logic，并返回 response。

例如：

- 根据关键词搜索商品。
- 检查商品是否还有库存。
- 计算订单总金额。
- 检查用户是否已经登录。
- 将订单储存到 database。

这也正是我们接下来使用 Spring 开发的部分。

------

**Frontend 和 Backend 如何合作？**

我们使用书中 Figure 7.2 的商品列表例子。

假设用户打开一个 shopping website，想查看所有商品。

```mermaid

sequenceDiagram
    actor User
    participant Browser as Browser (Frontend)
    participant Server as Server (Backend)
    participant DB as Database

    User->>Browser: 点击 Products
    Browser->>Server: Request 商品列表
    Server->>DB: 查询商品资料
    DB-->>Server: 返回商品资料
    Server->>Server: 执行 Business Logic
    Server-->>Browser: Response 商品列表
    Browser->>Browser: 准备并显示页面
    Browser-->>User: 展示商品

```

整个过程可以分成以下几个步骤。

**Step 1 — 用户执行一个操作**

用户点击 Products 按钮，希望查看商品列表。

**Step 2 — Browser 发送 Request**

Browser 向 backend 发送一个 request。

例如：

```
GET /products HTTP/1.1
Host: example.com
```

它所表达的意思就是：

> 请给我商品列表。

**Step 3 — Backend 执行 Business Logic**

Backend 接收到 request 后，可能需要执行类似这样的 Java code。

```
public List<Product> getProducts() {
    return productRepository.findAll();
}
```

这里的 `productRepository` 负责从 database 获取商品资料。

当然，backend 也可能需要进行其他操作，例如过滤已经下架的商品。

**Step 4 — Backend 返回 Response**

Backend 将处理好的结果返回给 browser。

**Step 5 — Browser 显示结果**

Browser 根据收到的 response，将商品展示给用户。

这就是一个 Web Application 最基本的工作模式。

**Request → Processing → Response**

需要注意的是，backend 不一定每次都需要访问 database。它也可能只进行计算，或者与其他 external services 通信。

------

**一个 Backend 可以同时服务多个 Client**

这是作者在 Figure 7.3 特别强调的地方。

我们在学习 Web Application 时，经常会画一个 client 和一个 server。

但在真实世界中，可能同时有几千甚至几万个用户正在使用同一个 Web Application。

```mermaid

flowchart TD
    A["User A<br/>Laptop"] -->|"查看商品"| D
    B["User B<br/>Smartphone"] -->|"提交订单"| D
    C["User C<br/>Tablet"] -->|"取消订单"| D

    D["Backend<br/>Spring Application"]

    D --> E[("Database")]

```

这三个用户可能在同一时间发送不同的 request，而 backend 需要能够 concurrently 处理这些 request。

为什么作者要特别强调这一点？

因为这会影响我们编写 Java code 的方式。

还记得 Chapter 5 学习的 Singleton bean 吗？

假设我们有一个这样的 bean。

```
@Service
public class OrderService {

    private String currentUser;

    public void placeOrder(String username) {
        this.currentUser = username;

        // 处理订单

        System.out.println(currentUser);
    }
}
```

由于 Spring 默认使用 singleton scope，在同一个 Spring context 中，这个 bean definition 通常只有一个 instance。

现在假设 Alice 和 Bob 同时下单。

| 时间 | Alice 的 Request | Bob 的 Request | currentUser |
| ---- | ---------------- | -------------- | ----------- |
| 1    | 设置为 Alice     |                | Alice       |
| 2    | 正在处理订单     |                | Alice       |
| 3    |                  | 设置为 Bob     | Bob         |
| 4    | 打印 currentUser |                | Bob         |

Alice 的 request 最后竟然打印出了 Bob。

这就是作者提到的 **Race Condition** 的一种可能情况。

我们可以把属于单次 request 的资料保留在 method 的 local variable 中。

```
@Service
public class OrderService {

    public void placeOrder(String username) {

        // 处理订单

        System.out.println(username);
    }
}
```

现在每一次 method invocation 都有自己的 `username` parameter。

这也解释了为什么之前 Chapter 5 提到，通常建议将 singleton bean 设计成 stateless。

到了 Web Application，你就开始看到这个建议背后的实际原因了。

------

### **7.1.2 Different fashions of implementing a web app with Spring**

这一小节的 **fashions** 可以理解为不同的实现方式。

前面我们知道 backend 会返回 response 给 frontend。

但是，有一个问题我们还没有讨论。

**Backend 到底应该返回什么东西给 browser？**

假设我们要在页面上展示以下商品。

| Product | Price    |
| ------- | -------- |
| iPhone  | RM 4,000 |
| MacBook | RM 6,000 |
| iPad    | RM 2,000 |

我们有两种主要的方式可以实现这个功能。

------

**Approach 1 — Backend provides the fully prepared view**

第一种方式是由 backend 准备好页面的内容和结构，然后交给 browser 显示。

这里先理解一个重要的 term。

**什么是 View？**

你可以暂时把 View 理解成用户最终看到的页面，以及资料在页面上的呈现方式。

例如，同样的商品资料，我们可以用 table 展示，也可以用一个个 product card 展示。

商品名称和价格属于 data，而如何组织和呈现这些 data 则属于 View 的职责。

**工作原理**

假设 browser 发送以下 request。

```
GET /products HTTP/1.1
```

Backend 从 database 获取商品资料后，直接准备好 HTML。

下面是简化后的 response body。

```
<html>
<body>

    <h1>Products</h1>

    <table>
        <tr>
            <td>iPhone</td>
            <td>RM 4000</td>
        </tr>
        <tr>
            <td>MacBook</td>
            <td>RM 6000</td>
        </tr>
        <tr>
            <td>iPad</td>
            <td>RM 2000</td>
        </tr>
    </table>

</body>
</html>
```

注意，backend 已经决定了几个事情。

它决定页面的标题是 Products，商品使用 table 展示，以及每一行应该包含什么内容。

Browser 收到 HTML 后，就可以解析并显示页面。

这就是书中的 Figure 7.4。

```mermaid

sequenceDiagram
    participant Browser
    participant Backend
    participant Database

    Browser->>Backend: GET /products
    Backend->>Database: 查询商品
    Database-->>Backend: Product Data

    Backend->>Backend: 准备 HTML View

    Backend-->>Browser: HTML
    Browser->>Browser: Render HTML

```

Backend 也可以提供 CSS、JavaScript、images 等资源。

这种方式通常称为 **Server-Side Rendering（SSR）**。

在 Spring 的世界中，我们之后会学习如何使用 Spring MVC 配合 Thymeleaf 来实现这种方式。

**这种方式没有 Frontend 吗？**

有。

这一点很容易产生误解。

用户依然通过 browser 与页面互动，也依然会使用 HTML、CSS，甚至 JavaScript。

只是准备页面的主要工作由 backend 完成，frontend 和 backend 没有被拆分成两个独立的 application。

------

**Approach 2 — Frontend-Backend Separation**

现在我们考虑另一种方式。

假设 backend 只负责提供商品资料，让 frontend 自己决定应该如何展示这些商品。

那么，backend 就不需要为这次商品查询准备 HTML。

它可以直接返回 JSON。

```
[
    {
        "name": "iPhone",
        "price": 4000
    },
    {
        "name": "MacBook",
        "price": 6000
    },
    {
        "name": "iPad",
        "price": 2000
    }
]
```

观察一下这个 response。

它有没有告诉 browser：

- 页面标题是什么？
- 商品应该使用 table 还是 card？
- 商品应该横向排列还是纵向排列？
- 价格应该使用什么颜色？

全部都没有。

它只提供了商品资料。

那么，谁来决定如何展示这些资料？

**运行在 browser 里面的 Frontend Application。**

例如，使用 React、Vue 或 Angular 开发的 application。

**工作原理**

这里有一个作者特别提到、但很容易被忽略的细节。

Browser 一开始需要先取得 frontend application 的相关文件，之后才能运行这个 application，并向 backend 请求资料。

```mermaid

sequenceDiagram
    actor User
    participant Browser
    participant Web as Frontend Server
    participant API as Spring Backend
    participant DB as Database

    User->>Browser: 打开 Website
    Browser->>Web: 请求 Frontend Application
    Web-->>Browser: HTML, CSS, JavaScript

    Browser->>Browser: 运行 React Application

    Browser->>API: GET /api/products
    API->>DB: 查询商品
    DB-->>API: Product Data
    API-->>Browser: JSON

    Browser->>Browser: React 根据 JSON 构建页面
    Browser-->>User: 展示商品列表

```

这里为了方便理解，将 frontend 和 backend 的服务角色分开画。它们也可以部署在同一个 server 上。

Frontend application 收到 JSON 后，可能会执行类似这样的 React code。

```
function ProductList({ products }) {
    return (
        <div>
            {products.map(product => (
                <div key={product.name}>
                    <h2>{product.name}</h2>
                    <p>RM {product.price}</p>
                </div>
            ))}
        </div>
    );
}
```

你会发现，决定商品应该如何展示的 code，现在位于 frontend application 中。

这就是书中的 Figure 7.5。

其实，你自己的 FYP **PasarPixel** 使用的就是这种 architecture。

React 负责用户界面，而 backend services 负责处理 business logic，并通过 API 返回资料。

------

**两种方式的本质区别**

我们把两个 response 放在一起比较。

**Approach 1**

Backend 返回：

```
<h2>iPhone</h2>
<p>RM 4000</p>
```

**Approach 2**

Backend 返回：

```
{
    "name": "iPhone",
    "price": 4000
}
```

两者都提供了完全相同的商品资料。

区别在于，**由谁负责决定这些资料应该如何呈现给用户。**

|                            | Approach 1                      | Approach 2                  |
| -------------------------- | ------------------------------- | --------------------------- |
| Architecture               | 没有独立的 Frontend Application | Frontend-Backend Separation |
| Backend 返回的主要内容     | 准备好的 HTML View              | Raw data，例如 JSON、XML    |
| 谁负责准备 View            | Backend                         | Frontend Application        |
| Frontend technologies 例子 | HTML、CSS、JavaScript           | React、Vue、Angular         |
| Spring 实现例子            | Spring MVC + Thymeleaf          | Spring MVC + REST API       |
| Deployment                 | 通常一起管理                    | 可以独立管理                |
| 作者提到的常见场景         | 较小型的 application            | 较大型的 application        |

**为什么大型 Application 经常选择 Frontend-Backend Separation？**

假设一家公司有 20 位 developers。

其中 10 位负责 frontend，另外 10 位负责 backend。

双方可以先约定好 API，例如：

```
GET /api/products
```

以及 response 的结构。

```
{
    "name": "iPhone",
    "price": 4000
}
```

只要双方遵守这个约定，frontend team 就可以专注于设计页面，backend team 可以专注于 business logic 和 database。

以后如果 frontend team 想将商品从 table 改成 card，只要所需的资料没有改变，backend team 就不需要修改 API。

两个 application 也可以独立进行 deployment。

这是作者提到的 separation 带来的主要好处。

不过，两种方式在现实世界中都非常常见。Application 的规模也只是选择时的考虑因素之一。

------

### **7.1.3 Using a servlet container in web app development**

这一小节是我认为整个 Section 7.1 最重要的部分，因为它开始解释 Java Web Application 底层是如何运作的。

前面我们一直很自然地说：

> Browser 发送 request，Spring application 接收 request，然后执行 Java method。

但这里其实隐藏了一个很大的问题。

**Browser 发送的是 HTTP message，而我们写的是 Java code。这两个东西到底是如何连接起来的？**

------

**Browser 和 Server 使用 HTTP 通信**

你之前在学习 Computer Networking 时，已经接触过 HTTP。

HTTP 的全名是 Hypertext Transfer Protocol。

它规定了 client 和 server 应该如何交换 message，包括 request 和 response 的格式。

例如，browser 发送以下 HTTP request。

```
GET /products?id=1001 HTTP/1.1
Host: example.com
Accept: application/json
```

Server 可能返回以下 HTTP response。

```
HTTP/1.1 200 OK
Content-Type: application/json

{
    "name": "iPhone",
    "price": 4000
}
```

但是，假设我们现在只有一个普通的 Java class。

```
@Service
public class ProductService {

    public Product getProduct(int id) {
        return productRepository.findById(id);
    }
}
```

即使我们已经使用 `@Service`，让 Spring 管理这个 object，它也不会自动知道：

- 如何监听 network port。
- 如何接收 browser 传来的 bytes。
- 如何解析 HTTP request。
- 如何读取 HTTP headers 和 request parameters。
- 如何按照 HTTP 的格式返回 response。

Spring context 知道如何管理 bean，但仅仅拥有一个 Spring context，并不足以让 browser 访问你的 Java method。

我们需要有一个 component 负责处理 HTTP communication。

于是，Servlet Container 出现了。

------

**什么是 Servlet Container？**

作者使用了一个非常容易理解的比喻。

**Servlet Container 就像一个负责连接 HTTP message 和 Java application 的 translator。**

Browser 使用 HTTP communication。

Java application 使用 Java objects 和 methods。

Servlet Container 负责让这两者能够互相沟通。

其中一个非常常见的 Servlet Container 就是 **Apache Tomcat**，也是这本书使用的实现。

这就是书中 Figure 7.6 所展示的 architecture。

![CleanShot 2026-12-29 at 10.22.09 AM](./assets/CleanShot%202026-12-29%20at%2010.22.09%20AM.png)

```mermaid

flowchart TD
    A["Browser"]

    B["Tomcat<br/>Servlet Container"]

    C["Spring Application<br/>Java Objects and Methods"]

    A -->|"HTTP Request"| B
    B -->|"Java Request and Response Objects"| C

    C -->|"设置 Response 内容"| B
    B -->|"HTTP Response"| A

```

假设 browser 发送：

```
GET /products?id=1001 HTTP/1.1
Host: example.com
```

Tomcat 收到这个 HTTP request 后，会解析它，并提供 Java application 可以操作的 objects。

其中最重要的两个是：

| Java Object           | 用途                                           |
| --------------------- | ---------------------------------------------- |
| `HttpServletRequest`  | 让 Java code 读取 client 发送的 request 信息   |
| `HttpServletResponse` | 让 Java code 设置准备返回给 client 的 response |

原本我们需要面对的是这样的 HTTP message。

```
GET /products?id=1001 HTTP/1.1
```

现在，我们可以直接通过 Java method 获取资料。

```
request.getMethod();          // GET

request.getRequestURI();      // /products

request.getParameter("id");   // "1001"
```

如果我们想返回一些内容给 browser，也可以直接操作 Java object。

```
response.setStatus(200);

response.setContentType("text/plain");

response.getWriter().write("Hello World");
```

Tomcat 会负责将这些内容按照 HTTP 的格式发送回 browser。

所以，作为 Java developer，我们可以把注意力放在 application 的 business logic 上，而 HTTP communication 的底层细节由 Tomcat 负责。

------

**为什么叫 Servlet Container？**

这也是作者接下来主动提出的问题。

如果 Tomcat 负责处理 HTTP communication，为什么它不直接叫 HTTP Translator？

为什么名字里面会有 Servlet？

我们需要先理解什么是 Servlet。

**什么是 Servlet？**

Servlet 是一个由 Servlet Container 管理，并且能够直接与 Servlet Container 互动的 Java object。

当 Tomcat 收到 HTTP request 时，它需要知道应该调用哪一段 Java code 来处理这个 request。

Servlet 就是提供给 Tomcat 调用的入口。

我们先暂时不使用 Spring，看看一个传统的 Servlet 长什么样子。

下面是一个帮助理解书中机制的简化例子。

```
@WebServlet("/hello")
public class HelloServlet extends HttpServlet {

    @Override
    protected void doGet(
            HttpServletRequest request,
            HttpServletResponse response)
            throws IOException {

        response.getWriter().write("Hello World");
    }
}
```

我们逐个理解。

**`extends HttpServlet`**

```
public class HelloServlet extends HttpServlet
```

让我们的 class 成为一个能够处理 HTTP request 的 Servlet。

**`@WebServlet("/hello")`**

```
@WebServlet("/hello")
```

告诉 Servlet Container，这个 Servlet 负责处理 `/hello` 这个 URL path。

**`doGet()`**

```
protected void doGet(
        HttpServletRequest request,
        HttpServletResponse response)
```

负责处理 HTTP GET request。

这里的两个 parameters，正是前面介绍的 request 和 response objects。

**`response.getWriter().write()`**

```
response.getWriter().write("Hello World");
```

将我们希望返回给 browser 的内容写入 response。

> `Servlet` 这个名字其实很有意思，它可以拆成两个部分来理解。
>
> **Servlet = Serve + -let**
>
> - `Serve` 表示提供服务。
> - `-let` 是 English 中的一个 diminutive suffix，表示小型的东西。
>
> 例如：
>
> | Word            | Meaning                |
> | --------------- | ---------------------- |
> | Book → Booklet  | 小册子                 |
> | Drop → Droplet  | 小水滴                 |
> | Pig → Piglet    | 小猪                   |
> | App → Applet    | 小型 application       |
> | Serve → Servlet | 提供服务的小型 program |
>
> ## 为什么 Java 要使用 Servlet 这个名字？
>
> 这就要回到 1990s Java 发展的历史了。
>
> 当时 Java 有一种叫作 **Applet** 的技术，允许开发者编写小型 Java program，在 browser 里面运行。
>
> 后来，Java 也需要一种能够在 server 上运行、处理 client request 的技术，于是就有了 **Servlet**，这个名字呼应了 Applet。
>
> |          | Applet                         | Servlet                        |
> | -------- | ------------------------------ | ------------------------------ |
> | 运行位置 | Client side                    | Server side                    |
> | 运行环境 | Browser 中的 Java runtime      | Servlet Container，例如 Tomcat |
> | 主要职责 | 提供 client-side functionality | 处理 request 并生成 response   |
>
> ## 为什么强调「小型」？
>
> 因为 Servlet 只负责整个 server 中的一部分工作。
>
> 例如，你可以有：
>
> - `LoginServlet` 负责登录。
> - `RegisterServlet` 负责注册。
> - `ProductServlet` 负责商品查询。
>
> Tomcat 则负责接收 HTTP request、管理 Servlet 的 life cycle，并将 request 交给对应的 Servlet。

------

**谁负责调用 Servlet 的 Method？**

假设用户在 browser 输入：

```
http://localhost:8080/hello
```

我们并没有在任何地方手动编写：

```
HelloServlet servlet = new HelloServlet();

servlet.doGet(request, response);
```

那么，谁来调用它？

答案就是 Tomcat。

```mermaid

sequenceDiagram
    participant Browser
    participant Tomcat
    participant Servlet as HelloServlet

    Browser->>Tomcat: GET /hello

    Tomcat->>Tomcat: 解析 HTTP Request
    Tomcat->>Tomcat: 准备 Request 和 Response Objects
    Tomcat->>Tomcat: 查找对应的 Servlet

    Tomcat->>Servlet: service(request, response)
    Servlet->>Servlet: doGet(request, response)
    Servlet->>Servlet: 写入 Hello World

    Servlet-->>Tomcat: Method execution 结束
    Tomcat-->>Browser: HTTP Response

```

严格来说，Tomcat 调用 Servlet 的 `service()` method，而 `HttpServlet` 的 `service()` 会根据 HTTP method 决定调用 `doGet()`、`doPost()` 等 method。

你有没有发现，这个设计和我们之前学习的 Spring 有一点相似？

我们负责定义 class 和编写 logic，而另一个 component 负责管理 object，并在适当的时候调用它。

这也是一种 Inversion of Control（IoC）。

------

**Servlet Container 和 Spring Context 有什么相似之处？**

之所以叫 Servlet **Container**，是因为 Tomcat 内部管理着多个 Servlet instances。

就像 Spring context 管理着多个 bean instances 一样。

这正是作者在这一节特意建立的联系。

|                        | Spring Context                       | Servlet Container               |
| ---------------------- | ------------------------------------ | ------------------------------- |
| 管理什么               | Spring beans                         | Servlet instances               |
| 管理 Object Life Cycle | 有                                   | 有                              |
| 管理的 Object 例子     | `ProductService`                     | `ProductServlet`                |
| 主要职责               | 管理 beans 和 dependencies           | 管理 Servlet 并处理 Web Request |
| 实现例子               | `AnnotationConfigApplicationContext` | Tomcat                          |

假设我们使用传统方式开发一个 shopping website。

我们可能需要准备多个 Servlet。

```
@WebServlet("/product")
public class ProductPageServlet extends HttpServlet {
    // ...
}

@WebServlet("/client")
public class ClientPageServlet extends HttpServlet {
    // ...
}

@WebServlet("/invoice")
public class InvoicePageServlet extends HttpServlet {
    // ...
}

@WebServlet("/payment")
public class PaymentPageServlet extends HttpServlet {
    // ...
}
```

Tomcat 会管理这些 Servlet，并记录它们对应的 URL mapping。

这就是书中的 Figure 7.7。

```mermaid

flowchart TD
    A["Browser"]

    subgraph Tomcat["Tomcat - Servlet Container"]
        B{"URL Mapping"}

        C["ProductPageServlet"]
        D["ClientPageServlet"]
        E["InvoicePageServlet"]
        F["PaymentPageServlet"]

        B -->|"/product"| C
        B -->|"/client"| D
        B -->|"/invoice"| E
        B -->|"/payment"| F
    end

    A -->|"HTTP Request"| B

```

当 request 到达 Tomcat 时，它会根据 URL mapping 找出对应的 Servlet。

| HTTP Request   | 被调用的 Servlet     |
| -------------- | -------------------- |
| `GET /product` | `ProductPageServlet` |
| `GET /client`  | `ClientPageServlet`  |
| `GET /invoice` | `InvoicePageServlet` |
| `GET /payment` | `PaymentPageServlet` |

这就是传统 Java Web Application 的一种典型开发方式。

------

**那么，Spring 又是如何使用 Servlet 的？**

现在假设我们的 application 越来越大，拥有几百个不同的 URL path。

如果按照刚才的设计，我们可能需要编写和配置大量的 Servlet。

而且每一个 Servlet 都需要处理 request、获取参数、调用 business logic，以及准备 response。

这些工作会产生大量重复的 code。

Spring MVC 对这个问题采取了另一种设计。

**Spring MVC 提供一个统一的 Servlet，作为进入 application 的主要入口。**

这个 Servlet 就是你之前接触过的 **DispatcherServlet**。

书中 Figure 7.8 在这里暂时将它称为 Spring app's servlet，后面才会进一步讨论它的内部机制。

![CleanShot 2026-12-29 at 1.20.58 PM](./assets/CleanShot%202026-12-29%20at%201.20.58%20PM.png)

**传统 Servlet 方式**

```mermaid

flowchart TD
    A["Browser"] --> B["Tomcat"]

    B -->|"/product"| C["ProductServlet"]
    B -->|"/client"| D["ClientServlet"]
    B -->|"/invoice"| E["InvoiceServlet"]
    B -->|"/payment"| F["PaymentServlet"]

```

**Spring MVC 方式**

```mermaid

flowchart TD
    A["Browser"] -->|"HTTP Request"| B["Tomcat"]

    B --> C["DispatcherServlet"]

    subgraph Spring["Spring Application"]
        C -->|"/product"| D["ProductController"]
        C -->|"/client"| E["ClientController"]
        C -->|"/invoice"| F["InvoiceController"]
        C -->|"/payment"| G["PaymentController"]
    end

```

现在，Tomcat 可以将交给 Spring MVC 处理的 request 统一传递给 DispatcherServlet。

再由 DispatcherServlet 协调 Spring MVC 内部的 components，找出应该执行的 Controller method。

所以我们平时才可以直接编写这样的 code。

```
@Controller
public class ProductController {

    @GetMapping("/product")
    @ResponseBody
    public String getProduct() {
        return "iPhone";
    }
}
```

我们不需要自己：

- `extends HttpServlet`
- Override `doGet()`
- 为每一个页面注册一个 Servlet
- 手动操作 `response.getWriter()`

这些工作已经由 Spring MVC 帮我们处理了。

但你要记住，**即使我们没有亲自编写 Servlet，Servlet 依然存在于 Spring MVC 的 architecture 里面。**

它就是连接 Tomcat 和 Spring MVC 的入口。

------

### **7.1.4 把整个过程连接起来**

现在让我们重新回答最开始的问题。

当用户在 browser 中点击一个按钮时，远端的 Java method 到底是如何被调用的？

假设用户请求：

```
GET /products
```

整个过程可以概括为：

```mermaid

sequenceDiagram
    actor User
    participant Browser
    participant Tomcat
    participant DS as DispatcherServlet
    participant Controller
    participant Service

    User->>Browser: 点击 Products

    Browser->>Tomcat: HTTP GET /products

    Tomcat->>Tomcat: 解析 HTTP Message
    Tomcat->>Tomcat: 准备 Java Objects

    Tomcat->>DS: service(request, response)

    DS->>Controller: 调用对应的 Method

    Controller->>Service: getProducts()

    Service->>Service: 执行 Business Logic

    Service-->>Controller: Product Data

    Controller-->>DS: 返回处理结果

    DS->>DS: 协调生成 Response

    DS-->>Tomcat: 完成 Response 处理

    Tomcat-->>Browser: HTTP Response

    Browser-->>User: 展示商品

```

每个 component 都有自己的 responsibility。

| Component         | Responsibility                                             |
| ----------------- | ---------------------------------------------------------- |
| Browser           | 接收用户操作，发送 request，显示结果                       |
| HTTP              | 规定 client 和 server 如何交换 message                     |
| Tomcat            | 处理 HTTP communication，管理 Servlet                      |
| Servlet           | 提供 Servlet Container 可以调用的 Java 入口                |
| DispatcherServlet | Spring MVC 提供的统一 Servlet，负责协调 request processing |
| Controller        | 处理对应的 application request                             |
| Service           | 执行 business logic                                        |

这里的 Controller 和 Service 是为了连接你之前学习过的知识。DispatcherServlet 如何找到对应的 Controller，以及如何准备 View，会在后续章节进一步学习。

------

### **7.1.5 为什么下一节要学习 Spring Boot？**

经过这一节，你会发现，即使只是想开发一个非常简单的 Java Web Application，我们也需要完成不少准备工作。

我们需要：

1. 准备一个 Servlet Container，例如 Tomcat。
2. 创建并配置 Spring context。
3. 准备 DispatcherServlet。
4. 将 DispatcherServlet 注册到 Tomcat。
5. 配置 URL mapping，让 Tomcat 知道哪些 request 应该交给 DispatcherServlet。

这些都是在真正开始编写 business logic 之前需要完成的工作。

而且，几乎每次创建一个新的 Spring Web Application，都需要重复类似的配置。

那么，有没有一种方法能够自动帮我们完成这些常见的配置？

这就是下一节 **7.2 The magic of Spring Boot** 要解决的问题。

------

### **7.1.6 Summary**

整个 Section 7.1 可以整理成以下这张图。

```mermaid

flowchart TD
    A["7.1 What is a Web App?"]

    A --> B["7.1.1 Architecture"]
    A --> C["7.1.2 Implementation Approaches"]
    A --> D["7.1.3 Servlet Container"]

    B --> B1["Frontend"]
    B --> B2["Backend"]
    B --> B3["Concurrent Requests"]

    C --> C1["Backend prepares View"]
    C --> C2["Frontend-Backend Separation"]

    C1 --> C3["HTML"]
    C2 --> C4["JSON / XML"]

    D --> D1["HTTP Communication"]
    D1 --> D2["Tomcat"]
    D2 --> D3["Servlet"]
    D3 --> D4["Spring MVC<br/>DispatcherServlet"]

```

如果这一节只能记住三个核心概念，我希望你记住以下三个。

**第一，Web Application 的基本工作模式。**

Frontend 发送 request，backend 执行 business logic，并返回 response。一个 backend 可以同时处理多个 client 的 request。

**第二，Web Application 的两种主要实现方式。**

Backend 可以直接准备好 HTML View，也可以只返回 raw data，让独立的 frontend application 决定如何展示。

**第三，Servlet Container 存在的意义。**

Tomcat 负责处理 HTTP communication，并通过 Servlet 将 request 交给 Java application。Spring MVC 又提供了 DispatcherServlet，让我们可以专注于编写 Controller 和 business logic。

理解了这三点，你就具备了接下来学习 Spring Boot 和 Spring MVC 的基础。

## **7.2 The magic of Spring Boot**

在上一节 7.1，我们了解了一个 Web application 是如何运作的，以及为什么 Java Web application 需要 Servlet 和 Servlet Container。

这一节，作者要解决一个新的问题。

**既然一个 Spring Web application 需要这么多东西，为什么我们创建一个 Spring Boot project，只需要运行 `main()` method，就能够启动整个 Web application？**

甚至我们都没有亲自安装和配置 Tomcat。

这就是作者所说的 **The magic of Spring Boot**。

------

### **7.2.0 为什么需要 Spring Boot？**

**在 Spring Boot 出现之前**

回顾一下上一节学过的架构。

```mermaid

flowchart TD
    A["Browser"]
    B["Tomcat<br>Servlet Container"]
    C["Servlet"]
    D["Spring Application"]
    E["Business Logic"]

    A -->|HTTP Request| B
    B --> C
    C --> D
    D --> E

```

假设现在我们回到 Spring 3 的年代，你想开发一个 Spring Web application。

在开始编写真正的 Business Logic 之前，你需要先完成很多准备工作。

例如：

1. 创建一个 Maven project。
2. 添加 Spring 所需要的 dependencies。
3. 确保这些 dependencies 的版本互相兼容。
4. 配置 Servlet Container，例如 Tomcat。
5. 创建 Servlet instance。
6. 配置 Servlet mapping，让 Tomcat 知道应该将哪些 request 交给这个 Servlet。
7. 配置 Spring context。

完成这些工作之后，你才可以开始开发真正的业务功能。

作者在书中提到，当年他教 Spring 3 的时候，这部分是他和学生都最讨厌的部分。

为什么？

因为这些 configuration 有一个共同点。

**即使你开发的是完全不同的 application，很多 configuration 依然是一样的。**

例如你今天要开发三个不同的系统。

| Configuration  | E-commerce | Banking | Library |
| -------------- | ---------- | ------- | ------- |
| Spring context | ✅          | ✅       | ✅       |
| Tomcat         | ✅          | ✅       | ✅       |
| Servlet        | ✅          | ✅       | ✅       |
| Spring MVC     | ✅          | ✅       | ✅       |
| Business Logic | 不同       | 不同    | 不同    |

既然大部分 configuration 都是重复的，为什么不让一个工具自动帮我们完成呢？

这就是 Spring Boot 出现的主要原因。

**什么是 Spring Boot？**

Spring Boot 是 Spring ecosystem 中的一个 project，建立在 Spring Framework 之上，帮助开发者更快速地创建和配置 Spring application。

```mermaid

flowchart TD
    A["Your Application<br>Business Logic"]
    B["Spring Boot<br>Project setup & Autoconfiguration"]
    C["Spring Framework"]
    D["Spring Context"]
    E["Spring AOP"]
    F["Spring MVC"]

    A --> B
    B --> C
    C --> D
    C --> E
    C --> F

```

你之前在 Chapter 2–6 学习的知识依然有效。

- IoC
- Dependency Injection
- Spring context
- Bean scopes
- Spring AOP

Spring Boot 仍然使用这些机制，只是帮你处理了大量原本需要手动编写的 configuration。

尤其是在 Microservices 架构下，一个系统可能由十几个独立的 application 组成。如果每一个都需要手动配置，重复工作就会非常多。

------

**Spring Boot 的三大核心功能**

作者在这一节主要介绍三个功能。

| 功能                        | 解决的问题                               |
| --------------------------- | ---------------------------------------- |
| Simplified project creation | 如何快速创建一个 Spring project？        |
| Dependency starters         | 我需要添加哪些 dependencies？            |
| Autoconfiguration           | 添加 dependencies 后，应该如何配置它们？ |

这三个功能分别对应接下来的 7.2.1、7.2.2 和 7.2.3。

我们通过书中的第一个 Spring Boot project `sq-ch7-ex1` 来理解它们。

------

### **7.2.1 Using a project initialization service to create a Spring Boot project**

**什么是 Spring Initializr？**

回想一下之前几个 Chapter，我们创建 Spring project 的过程。

我们需要自己创建 Maven project，然后打开 `pom.xml`，手动添加类似这样的 dependency。

```
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId>
    <version>5.3.8</version>
</dependency>
```

然后自己创建 Main class、Configuration class 等等。

如果每天都需要创建新的 project，这些操作就会变得非常重复。

因此，Spring 提供了一个 Project Initialization Service，叫作 **Spring Initializr**。

你可以通过这个网站访问它。

https://start.spring.io

它的作用很简单，你告诉它你想创建怎样的 application，它就帮你生成一个已经具备基本 configuration 的 project。

这个初始结构也叫作 **Project Skeleton**。

就像人体的骨架已经准备好了，接下来由你填充具体的功能。

**创建第一个 Spring Boot project**

书中的 Figure 7.9–7.12 展示了整个创建过程。

![CleanShot 2026-12-29 at 1.51.42 PM](./assets/CleanShot%202026-12-29%20at%201.51.42%20PM.png)

```mermaid

flowchart TD
    A["访问 start.spring.io"]
    B["选择 Project Properties"]
    C["添加 Spring Web"]
    D["点击 Generate"]
    E["下载 ZIP"]
    F["解压并使用 IntelliJ 打开"]
    G["运行 main method"]

    A --> B --> C --> D --> E --> F --> G

```

![CleanShot 2026-12-29 at 1.53.45 PM](./assets/CleanShot%202026-12-29%20at%201.53.45%20PM.png)

书中的例子使用以下设置。

| Property     | Value         |
| ------------ | ------------- |
| Project      | Maven         |
| Language     | Java          |
| Spring Boot  | 2.3.4.RELEASE |
| Java         | 11            |
| Name         | sq-ch7-ex1    |
| Dependencies | Spring Web    |

![CleanShot 2026-12-29 at 1.54.17 PM](./assets/CleanShot%202026-12-29%20at%201.54.17%20PM.png)

注意，书中使用的是当时的版本。你现在实际练习时，可以选择 Spring Initializr 提供的稳定版本及其支持的 Java 版本。

这里最值得注意的是，我们只选择了一个 dependency。

**Spring Web。**

暂时记住这一点，后面会解释为什么只需要它。

------

**Spring Initializr 到底帮我们生成了什么？**

这是 7.2.1 最重要的部分，对应书中的 **Figure 7.13**。

![CleanShot 2026-12-29 at 1.54.59 PM](./assets/CleanShot%202026-12-29%20at%201.54.59%20PM.png)

当你解压下载的 project，并使用 IntelliJ 打开后，你会看到类似这样的结构。

```
sq-ch7-ex1
├── pom.xml
├── mvnw
├── mvnw.cmd
└── src
    ├── main
    │   ├── java
    │   │   └── com.example
    │   │       └── Main.java
    │   └── resources
    │       └── application.properties
    └── test
```

作者希望你重点关注五个东西。

1. Spring application's Main class
2. Spring Boot POM parent
3. Spring Boot Maven plugin
4. Dependencies
5. Application properties file

我们逐个来看。

------

**The application's Main class**

Spring Initializr 会自动生成一个 Main class。

```
@SpringBootApplication
public class Main {

    public static void main(String[] args) {
        SpringApplication.run(Main.class, args);
    }
}
```

你可以将它与你之前学习的 Spring application 对照一下。

**之前的 Spring application**

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

    }
}
```

之前我们需要自己创建 Spring context，并告诉 Spring 使用哪个 Configuration class。

**现在的 Spring Boot application**

```
@SpringBootApplication
public class Main {

    public static void main(String[] args) {

        SpringApplication.run(Main.class, args);

    }
}
```

你可能会产生两个疑问。

**`@SpringBootApplication` 是什么？**

它标记了 Spring Boot application 的主要 Configuration class，并启用包括 Component Scanning 和 Autoconfiguration 在内的功能。

**`SpringApplication.run()` 是什么？**

它是启动 Spring Boot application 的入口。

在这个 Web project 中，它会负责启动 Spring application，包括创建 Spring context、初始化相关 Beans，以及启动 Embedded Tomcat 等工作。

```mermaid

flowchart TD
    A["main()"]
    B["SpringApplication.run()"]
    C["创建 Spring context"]
    D["处理 Configuration 和 Autoconfiguration"]
    E["初始化 Beans 和 Web 相关组件"]
    F["启动 Embedded Tomcat"]
    G["Application Ready"]

    A --> B --> C --> D --> E --> F --> G

```

这是一个简化的启动过程，帮助你建立整体概念。

**之前学习的 Spring context 并没有消失，现在由 Spring Boot 帮你管理它的创建和启动过程。**

作者在这里也特别说明，目前不需要深入研究 `SpringApplication.run()` 和 `@SpringBootApplication` 的内部实现。

现阶段知道它们的职责就足够了。

------

**The Spring Boot Maven parent**

打开生成出来的 `pom.xml`，你会看到这样的代码。

```
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>2.3.4.RELEASE</version>
    <relativePath/>
</parent>
```

还记得之前学习 Maven 时的 **Inheritance** 和 **dependencyManagement** 吗？

现在终于可以看到它们在实际项目中的用途了。

**为什么需要这个 parent？**

假设一个 Web application 需要以下 dependencies。

| Dependency     | Version |
| -------------- | ------- |
| Spring Core    | ?       |
| Spring Context | ?       |
| Spring MVC     | ?       |
| Tomcat         | ?       |
| Jackson        | ?       |
| Spring AOP     | ?       |

如果你自己选择版本，你就需要确保这些版本能够相互配合。

例如，你选择了一个比较新的 Spring MVC，但是搭配了一个过旧的 Spring Core，就可能出现 compatibility problem。

Spring Boot 已经为你管理好了一组经过搭配的 dependency versions。

通过继承 `spring-boot-starter-parent`，你的 project 就能够使用这些版本管理信息。

```mermaid

flowchart TD
    A["spring-boot-starter-parent"]
    B["Dependency Version Management"]
    C["Spring Framework"]
    D["Tomcat"]
    E["Jackson"]
    F["Other Dependencies"]
    G["Your Project"]

    A --> B
    B --> C
    B --> D
    B --> E
    B --> F
    G -->|inherits| A

```

这就解释了为什么以前添加 dependency 时需要写 version。

```
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId>
    <version>5.3.8</version>
</dependency>
```

而现在可以直接写：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

你没有指定 version，Maven 依然知道应该使用哪一个版本。

因为相关的 version 已经由 Spring Boot 管理了。

这里要记住之前 Maven 学过的一个重要区别。

**管理一个 dependency 的版本，并不代表已经将这个 dependency 添加到 project。**

具体需要什么功能，仍然需要通过 `<dependencies>` 声明。

------

**The Spring Boot Maven plugin**

继续往 `pom.xml` 下面看，你会发现：

```
<build>
    <plugins>
        <plugin>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-maven-plugin</artifactId>
        </plugin>
    </plugins>
</build>
```

还记得 Maven Plugin 的作用吗？

Maven Plugin 负责在 Maven build 过程中执行特定任务。

例如：

| Plugin                   | 职责                                   |
| ------------------------ | -------------------------------------- |
| maven-compiler-plugin    | Compile Java source code               |
| maven-surefire-plugin    | 执行 Unit Tests                        |
| spring-boot-maven-plugin | 协助运行和打包 Spring Boot application |

其中一个很实用的功能，就是可以将 application 和它需要的 dependencies 打包成一个 Executable JAR。

例如执行：

```
mvn package
```

在这个 project 的默认 build configuration 下，你可以得到一个包含所需 dependencies 的 Executable JAR。

之后就可以通过类似这样的命令运行：

```
java -jar myapp.jar
```

由于这个 Web application 已经包含 Embedded Tomcat，因此不需要另外安装一个独立的 Tomcat 才能运行它。

------

**The Maven dependencies**

还记得刚刚在 Spring Initializr 选择的 Spring Web 吗？

它会在 `pom.xml` 中体现为：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

这里有两个值得注意的地方。

- 没有指定 `<version>`，因为 Spring Boot parent 已经管理了版本。
- Artifact ID 中出现了 `starter`。

这个 `starter` 是什么意思？

这就是下一节 7.2.2 的重点。

------

**The application.properties file**

在以下位置可以找到这个文件。

```
src/main/resources/application.properties
```

这个文件用于集中存放 application 运行时需要的 Configuration Properties。

在书中的第一个例子里，作者让我们保持这个文件为空。

即使它是空的，application 依然能够正常启动。

为什么？

因为 Spring Boot 已经提供了很多 Default Configuration。

举个简单的例子，假设 Tomcat 默认运行在 port 8080，但是你希望它运行在 port 9090。

你只需要在 `application.properties` 中写：

```
server.port=9090
```

重新启动 application，Tomcat 就会使用 port 9090。

你不需要自己创建 Tomcat instance，也不需要重新编写整套 Tomcat configuration。

这也是稍后 7.2.3 要介绍的设计思想。

------

### **7.2.2 Using dependency starters to simplify the dependency management**

**什么是 Dependency Starter？**

假设现在你想开发一个 Spring Web application。

我问你，你需要添加哪些 dependencies？

你可能会想到：

- Spring Context
- Spring Core
- Spring Web
- Spring MVC
- Spring AOP
- Tomcat
- Jackson

但接下来的问题是：

到底需要哪些？有没有遗漏？每个应该使用什么版本？

对于初学者来说，甚至可能根本不知道这些 dependencies 的存在。

Spring Boot 的开发者发现，开发者通常非常清楚自己想实现什么功能，但是未必清楚为了实现这个功能需要哪些 libraries。

例如：

> 我知道我要开发一个 Web application，但我不知道完整的 Web application 需要哪些 dependencies。

于是 Spring Boot 提出了 Dependency Starter。

**Dependency Starter 就是一组为了实现某种特定功能而组织起来的 dependencies。**

------

**Without Dependency Starters**

在没有 Starter 的情况下，你可能需要自己寻找和管理多个 dependencies。

```mermaid

flowchart TD
    A["Your Application"]

    A --> B["Spring Context"]
    A --> C["Spring MVC"]
    A --> D["Spring AOP"]
    A --> E["Tomcat"]
    A --> F["Jackson"]

```

你需要了解每一个 dependency 的用途，并处理它们之间的 compatibility。

**With Dependency Starters**

现在你只需要声明：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

```mermaid
flowchart TD
    A["Your Application"]
    B["spring-boot-starter-web"]

    A --> B

    B --> C["Spring MVC"]
    B --> D["Spring Context"]
    B --> E["Spring AOP"]
    B --> F["Tomcat"]
    B --> G["Jackson"]
```

这里展示的是简化后的 dependency relationship，部分 dependencies 是间接引入的。

你只需要告诉 Spring Boot：

> 我要 Web application 的功能。

相关的 dependencies 就会一起被引入。

这就是书中 Figure 7.14 想表达的概念。

![CleanShot 2026-12-29 at 2.05.58 PM](./assets/CleanShot%202026-12-29%20at%202.05.58%20PM.png)

作者在这里提出了一个非常重要的设计思想：

**从选择 Dependencies，转变为选择 Capabilities。**

Capability 可以理解为你希望 application 具备的功能。

| 我想要的 Capability  | 添加的 Starter                 |
| -------------------- | ------------------------------ |
| 开发 Web application | `spring-boot-starter-web`      |
| 使用 JDBC            | `spring-boot-starter-jdbc`     |
| 使用 Spring Data JPA | `spring-boot-starter-data-jpa` |
| 添加 Security 功能   | `spring-boot-starter-security` |
| 编写 Tests           | `spring-boot-starter-test`     |

你会发现它们通常遵循相同的命名方式。

```
spring-boot-starter-{capability}
```

------

**为什么只添加一个 Starter，却出现那么多 JAR？**

这是一个你已经具备知识去理解的问题。

还记得之前学习 Maven 时的 **Transitive Dependency** 吗？

假设：

```
A depends on B
B depends on C
```

当你在 A 中添加 B 时，Maven 也会自动引入 C。

Dependency Starter 就利用了这个机制。

以书中的 `spring-boot-starter-web` 为例，简化后的 Maven dependency tree 大致如下。

```
Your Application
└── spring-boot-starter-web
    ├── spring-boot-starter
    │   ├── spring-boot
    │   └── spring-boot-autoconfigure
    ├── spring-boot-starter-json
    │   └── Jackson
    ├── spring-boot-starter-tomcat
    │   └── Embedded Tomcat
    ├── spring-web
    └── spring-webmvc
        ├── spring-context
        └── spring-aop
```

所以即使你的 `pom.xml` 没有直接声明 `spring-context` 和 Tomcat，你依然可以在 IntelliJ 的 **External Libraries** 中找到它们。

现在，你之前学过的几个 Maven 概念就联系起来了。

| 机制                  | 负责什么                            |
| --------------------- | ----------------------------------- |
| Maven Inheritance     | 继承 Spring Boot parent 的配置      |
| dependencyManagement  | 管理 dependency versions            |
| Dependency Starter    | 组织实现特定功能所需的 dependencies |
| Transitive Dependency | 自动引入间接依赖的 libraries        |

到这里，Spring Boot 的一部分魔法已经可以用你之前学过的 Maven 知识解释了。

但是，还有一个问题没有解决。

**即使 Maven 帮我下载了 Tomcat，为什么 Tomcat 会自动启动？**

下载一个 library 和使用一个 library，明明是两件不同的事情。

这就来到本节最重要的部分。

------

### **7.2.3 Using autoconfiguration by convention based on dependencies**

**什么是 Autoconfiguration？**

现在，按照作者的指示，直接运行刚才创建的 project。

```
@SpringBootApplication
public class Main {

    public static void main(String[] args) {
        SpringApplication.run(Main.class, args);
    }
}
```

注意，到目前为止，我们甚至还没有亲自编写任何 Business Logic。

但是运行之后，你会在 Console 看到类似这样的内容。

```
Tomcat started on port(s): 8080 (http)
Started Main in 1.684 seconds
```

Tomcat 居然启动了！

可是我们什么时候做过以下事情？

```
Tomcat tomcat = new Tomcat();

tomcat.setPort(8080);

tomcat.start();
```

从来没有。

那么是谁完成这些工作的？

答案就是 **Spring Boot Autoconfiguration**。

Spring Boot 在启动过程中，会根据 application 中存在的 dependencies 以及其他相关条件，决定应该提供哪些 Default Configuration。

------

**Spring Boot 怎么知道我需要 Tomcat？**

让我们一步一步推理。

**Step 1：你添加了 Spring Web**

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

你表达了希望这个 application 具备 Web 功能。

**Step 2：Maven 引入相关 dependencies**

其中包括：

- Spring MVC
- Spring Web
- Embedded Tomcat

这些 libraries 现在已经存在于 application 的 Classpath 中。

Classpath 可以简单理解为 Java 在运行时寻找 Class 和其他资源的路径集合。

**Step 3：启动 Spring Boot**

```
SpringApplication.run(Main.class, args);
```

Spring Boot 发现当前 application 具备 Servlet Web application 所需的相关 Classes。

**Step 4：应用 Default Configuration**

在这个例子里，Spring Boot 会自动完成相关工作，包括配置 Embedded Tomcat 和 Spring MVC 所需要的基础组件。

**Step 5：启动 Tomcat**

Tomcat 开始监听默认的 port 8080，等待 HTTP request。

整个过程如下：

```mermaid

flowchart TD
    A["添加 spring-boot-starter-web"]
    B["Maven 引入相关 Dependencies"]
    C["Spring MVC 和 Tomcat<br>存在于 Classpath"]
    D["运行 SpringApplication.run()"]
    E["Spring Boot 检查相关条件"]
    F["应用 Web Autoconfiguration"]
    G["配置 Embedded Tomcat"]
    H["Tomcat 监听 Port 8080"]

    A --> B --> C --> D --> E --> F --> G --> H

```

现在你应该能够区分 Dependency Starter 和 Autoconfiguration 了。

|              | Dependency Starter            | Autoconfiguration                      |
| ------------ | ----------------------------- | -------------------------------------- |
| 解决的问题   | 需要哪些 libraries？          | 如何配置这些 libraries？               |
| 主要发生时间 | Maven 解析 dependencies 时    | Application 启动时                     |
| 举例         | 引入 Tomcat                   | 配置并启动 Tomcat                      |
| 主要机制     | Maven Transitive Dependencies | Spring Boot 根据条件提供 Configuration |

两者互相配合，才让我们能够用这么少的代码启动一个 Web application。

------

**Convention over Configuration**

这是作者在 7.2.3 中最希望你理解的一个 Software Design Principle。

**什么是 Convention？**

Convention 指的是大家普遍采用的一种做法。

例如，对于书中的 Spring Boot Web application：

| Configuration               | Convention             |
| --------------------------- | ---------------------- |
| Servlet Container           | Tomcat                 |
| HTTP Port                   | 8080                   |
| Configuration file          | application.properties |
| Configuration file location | src/main/resources     |

既然很多开发者都使用类似的配置，那么 Spring Boot 就可以直接提供一套合理的默认值。

开发者只需要修改那些不符合自己需求的部分。

这就是 **Convention over Configuration**。

**举一个具体的例子**

假设我们需要创建三个 Web application。

| Application   | Servlet Container | Port |
| ------------- | ----------------- | ---- |
| Application A | Tomcat            | 8080 |
| Application B | Tomcat            | 8081 |
| Application C | Tomcat            | 9090 |

Spring Boot 已经提供以下默认选择。

- Servlet Container 使用 Tomcat。
- Port 使用 8080。

那么三个 application 分别需要多少 configuration？

**Application A**

```
application.properties
# Empty
```

完全不需要额外配置。

**Application B**

```
server.port=8081
```

**Application C**

```
server.port=9090
```

你只需要告诉 Spring Boot 哪些地方需要不同的设置。

```mermaid

flowchart TD
    A["Spring Boot 启动"]
    B{"是否指定 server.port？"}
    C["使用默认值 8080"]
    D["使用开发者指定的 Port"]
    E["启动 Tomcat"]

    A --> B
    B -->|No| C
    B -->|Yes| D
    C --> E
    D --> E

```

这就是 Convention over Configuration 带来的好处。

**常见需求使用默认配置，特殊需求由开发者自行调整。**

Spring Boot 并没有限制你必须使用某一种 configuration，它只是让最常见的情况变得简单。

------

### **7.2.4 把整个 7.2 串起来**

现在我们从头到尾重新看一次，为什么只需要几行 Java code 就能够启动一个 Web application。

```mermaid

flowchart TD
    A["Developer<br>我想创建一个 Web Application"]

    subgraph S1["7.2.1 Project Initialization"]
        B["Spring Initializr"]
        C["生成 Maven Project"]
        D["Main Class / pom.xml / application.properties"]
    end

    subgraph S2["7.2.2 Dependency Starters"]
        E["spring-boot-starter-web"]
        F["Maven 解析 Dependencies"]
        G["Spring MVC / Tomcat / Spring Context"]
    end

    subgraph S3["7.2.3 Autoconfiguration"]
        H["SpringApplication.run()"]
        I["根据 Dependencies 应用默认配置"]
        J["启动 Embedded Tomcat"]
    end

    K["Application Ready<br>localhost:8080"]

    A --> B --> C --> D
    D --> E --> F --> G
    G --> H --> I --> J
    J --> K

```

你可以将整个过程理解为三个阶段。

| 阶段                  | Spring Boot 帮你做的事情            |
| --------------------- | ----------------------------------- |
| Project Creation      | 帮你准备好 Project Skeleton         |
| Dependency Management | 帮你组织需要的 libraries 和管理版本 |
| Application Startup   | 帮你配置和启动相关组件              |

这三件事情就是本节标题 **The magic of Spring Boot** 所指的内容。

------

### **7.2.5 现在我们已经有一个完整的 Web application 了吗？**

还没有。

这是 7.2 和 7.3 之间非常重要的衔接。

虽然现在我们已经能够启动 Tomcat，但是我们还没有定义任何自己的 Web page。

如果你现在访问：

```
http://localhost:8080/home
```

在这个空白 project 中，你会得到 `404 Not Found`。

因为 Tomcat 已经能够接收 HTTP request，但是我们还没有告诉 Spring，当用户访问 `/home` 时应该执行什么代码、返回什么内容。

| 已经完成                | 尚未完成              |
| ----------------------- | --------------------- |
| ✅ 创建 Spring context   | ❌ 编写 HTML page      |
| ✅ 引入 Spring MVC       | ❌ 编写 Controller     |
| ✅ 配置 Servlet 基础设施 | ❌ 定义 URL mapping    |
| ✅ 启动 Tomcat           | ❌ 编写 Business Logic |
| ✅ 监听 HTTP request     | ❌ 提供自己的 Web page |

Spring Boot 已经帮我们准备好了运行 Web application 所需要的基础环境。

接下来的 **7.3 Implementing a web app with Spring MVC**，我们就要利用这个环境，真正实现第一个用户能够通过 Browser 访问的 Web page。

## **7.3 Implementing a web app with Spring MVC**

在上一节 **7.2 The magic of Spring Boot**，我们学习了 Spring Boot 如何通过 Dependency Starters 和 Autoconfiguration 简化项目的配置。

现在，我们已经拥有一个能够启动的 Spring Boot application，甚至 Tomcat 也已经运行在 port 8080 上了。

但是，如果现在有人问你：

> 当用户访问 `http://localhost:8080/home` 时，应该显示什么内容？

目前我们的 application 还不知道应该如何回答这个问题，因为我们还没有实现任何 web page，也没有定义如何处理这个 request。

所以，这一节我们终于要开始实现第一个 web page。

不过，作者真正想教你的，是 **Spring MVC 在背后如何处理一个 HTTP request，以及各个 component 之间如何合作。**

这也是整个 Chapter 7 最重要的部分之一。

------

### **7.3.1 实现我们的第一个 Web Page**

作者继续使用上一节创建的 `sq-ch7-ex1` 项目。

我们的目标非常简单。

当用户在 browser 输入：

```
http://localhost:8080/home
```

Browser 就会显示：

> **Welcome!**

为了实现这个功能，我们只需要做两件事情。

1. 创建一个 HTML document，定义用户应该看到什么内容。
2. 创建一个 Controller，定义什么 HTTP request 应该对应这个 HTML document。

其余的工作，Spring Boot 已经帮我们配置好了。

**Step 1 — Creating an HTML document**

首先，在 Maven project 里面创建一个 `home.html`。

文件的位置如下：

```
src/
└── main/
    ├── java/
    │   └── ...
    └── resources/
        └── static/
            └── home.html
```

**Listing 7.1 — The content of the HTML file**

```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Home Page</title>
</head>
<body>
    <h1>Welcome!</h1>
</body>
</html>
```

这是一个非常普通的 HTML document，里面只有一个 heading。

这里有两个值得理解的地方。

**为什么放在 `resources/static`？**

还记得上一节介绍的 **Convention over Configuration** 吗？

Spring Boot 已经有一些预设的 convention，其中一个就是在 `resources/static` 等默认位置寻找 static resources。

例如：

```
resources/
└── static/
    ├── home.html
    ├── about.html
    ├── style.css
    ├── script.js
    └── logo.png
```

因此，你不需要额外写 configuration 告诉 Spring Boot 去哪里寻找这些 static resources。

这就是上一节所学的 Autoconfiguration 在实际项目中的体现。

**为什么叫 Static Web Page？**

因为这个 HTML document 的内容是固定的。

无论谁访问这个页面，Server 返回的 HTML 内容都是一样的。

| User  | Displayed content |
| ----- | ----------------- |
| Alice | Welcome!          |
| Bob   | Welcome!          |
| John  | Welcome!          |

假设我们希望根据不同用户显示不同内容。

| User  | Displayed content |
| ----- | ----------------- |
| Alice | Welcome, Alice!   |
| Bob   | Welcome, Bob!     |
| John  | Welcome, John!    |

这时候我们就需要 **Dynamic Web Page**。

作者会在 Chapter 8 才介绍如何实现这样的功能。目前我们先专注于整个 HTTP request 的处理过程。

------

**Step 2 — Creating a Controller**

现在我们已经拥有一个 HTML document。

但是，我们希望用户访问的是 `/home`，应该如何让 Spring 知道收到这个 request 时，需要返回 `home.html` 呢？

这就是 Controller 的工作。

**Listing 7.2 — The definition of the controller class**

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home() {
        return "home.html";
    }
}
```

虽然只有几行代码，但这里面涉及了我们之前学习过的很多知识。

我们逐行理解。

------

### **7.3.2 Understanding the Controller**

**什么是 Controller？**

作者将 Controller 定义为一个 web application component，里面包含了一些专门用来处理特定 HTTP request 的 method。

这些 method 通常也被称为 **Action**。

例如，假设我们正在开发一个购物网站。

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home() {
        return "home.html";
    }

    @RequestMapping("/products")
    public String products() {
        return "products.html";
    }

    @RequestMapping("/cart")
    public String cart() {
        return "cart.html";
    }
}
```

现在我们建立了以下关系。

| Request path | Controller action | View            |
| ------------ | ----------------- | --------------- |
| `/home`      | `home()`          | `home.html`     |
| `/products`  | `products()`      | `products.html` |
| `/cart`      | `cart()`          | `cart.html`     |

Controller 负责决定收到某一个 request 后，application 应该执行什么操作，以及最终使用哪个 View。

当然，目前这些 method 只是简单地返回一个 HTML 文件名称。以后它们还可以调用 Service、处理数据等。

------

**`@Controller` 是什么？**

```
@Controller
public class MainController {
}
```

还记得 Chapter 4.3 学过的 **Stereotype Annotations** 吗？

当时我们学习了 Spring 如何通过不同的 annotation 表达一个 object 的 responsibility。

| Annotation    | Responsibility            |
| ------------- | ------------------------- |
| `@Component`  | General-purpose component |
| `@Service`    | Business logic            |
| `@Repository` | Data access               |
| `@Controller` | Handling web requests     |

`@Controller` 同样也是一个 Stereotype Annotation。

它本身包含了 `@Component`。

简化来看：

```
@Component
public @interface Controller {
    // ...
}
```

因此，当 Spring 执行 Component Scanning 时，发现了 `MainController`，就会创建这个 class 的 instance，并将它作为一个 Bean 放入 Spring Context。

```mermaid

flowchart TD
    A["Component Scanning"] --> B["发现 @Controller"]
    B --> C["创建 MainController instance"]
    C --> D["Spring Context"]

    subgraph Context["Spring Context"]
        D --> E["MainController Bean"]
        D --> F["其他 Beans"]
    end

```

这意味着我们不需要自己写：

```
MainController controller = new MainController();
```

Spring 会负责管理它。

而且，因为 Controller 也是一个 Spring Bean，所以我们之前学过的 Dependency Injection 同样适用于 Controller。

例如：

```
@Controller
public class MainController {

    private final ProductService productService;

    public MainController(ProductService productService) {
        this.productService = productService;
    }
}
```

是不是开始发现，之前学习的 Spring Context、Bean 和 Dependency Injection，现在全部联系起来了？

------

**`@RequestMapping` 是什么？**

```
@RequestMapping("/home")
public String home() {
    return "home.html";
}
```

我们先理解这个 annotation 的名字。

- **Request** 指客户端发送过来的 HTTP request。
- **Mapping** 指建立两者之间的对应关系。

所以，`@RequestMapping` 的作用就是建立 HTTP request 与 Java method 之间的对应关系。

在这个例子中：

```
@RequestMapping("/home")
```

相当于告诉 Spring：

> 当收到符合 `/home` 这个 path 的 HTTP request 时，请执行下面这个 method。

你可以暂时想象 Spring 在 application 启动时，根据这些 annotation 建立了一张表。

| Request path | Java method                 |
| ------------ | --------------------------- |
| `/home`      | `MainController.home()`     |
| `/products`  | `MainController.products()` |
| `/cart`      | `MainController.cart()`     |

当 request 到达时，Spring 就可以根据这张表寻找应该执行的 method。

**Method 的名字必须叫 `home()` 吗？**

不需要。

例如：

```
@RequestMapping("/home")
public String displayWelcomePage() {
    return "home.html";
}
```

甚至：

```
@RequestMapping("/home")
public String abc() {
    return "home.html";
}
```

两者都可以正常工作。

因为决定哪个 request 对应哪个 method 的是 `@RequestMapping` 所提供的信息。

Java method 的名字可以由开发者自己决定。

书中也特别提醒，目前为了方便理解，作者只考虑 request path。实际上，Spring 还可以根据 HTTP method，例如 GET、POST，来寻找对应的 Controller action。

这部分会在 Chapter 8 详细介绍。

------

**为什么 return 的是一个 String？**

这可能是初学 Spring MVC 时最容易感到奇怪的地方。

```
public String home() {
    return "home.html";
}
```

我们明明希望 Browser 显示：

> Welcome!

但是 Java method 返回的却是：

```
"home.html"
```

为什么 Browser 不会直接显示 `home.html` 这几个字？

关键在于，**到底是谁调用了这个 Java method？**

Browser 并没有直接调用我们的 `home()` method。

调用这个 method 的是 Spring MVC。

因此，`return "home.html"` 返回的 String 会先交给 Spring MVC。

在这个 `@Controller` 的例子中，Spring MVC 会将这个 String 理解为一个 **View Name**。

```mermaid

flowchart TD
    A["Spring MVC"] -->|"调用 home()"| B["MainController"]
    B -->|"return home.html"| C["Spring MVC 收到 View Name"]
    C --> D["寻找对应的 View"]
    D --> E["取得 HTML Content"]
    E --> F["HTTP Response"]
    F --> G["Browser 显示 Welcome!"]

```

所以这里要区分三个东西。

| 内容                | 意义                                 |
| ------------------- | ------------------------------------ |
| `/home`             | Browser 请求的 path                  |
| `home.html`         | Controller 返回的 View Name          |
| `<h1>Welcome!</h1>` | Browser 最终收到的 HTML 内容的一部分 |

它们之间具有对应关系，但并不需要拥有相同的名字。

例如：

```
@RequestMapping("/hello")
public String showPage() {
    return "home.html";
}
```

现在用户需要访问：

```
http://localhost:8080/hello
```

最终看到的依然是 `home.html` 里面的内容。

这也体现了 Controller 的价值。用户访问的 URL 和实际使用的 View 可以分别决定。

------

### **7.3.3 Running the Application**

现在我们启动 Spring Boot application。

Console 会出现类似这样的 log：

```
Tomcat started on port(s): 8080 (http)
with context path ''
```

这表示 Tomcat 已经启动，并且正在监听 port 8080。

现在打开 Browser，输入：

```
http://localhost:8080/home
```

作者在 Figure 7.16 中特别解释了这个 URL 的每一个部分。

![CleanShot 2026-12-30 at 2.18.53 PM](./assets/CleanShot%202026-12-30%20at%202.18.53%20PM.png)

| Part        | Meaning                                        |
| ----------- | ---------------------------------------------- |
| `http://`   | 使用 HTTP protocol 进行通信                    |
| `localhost` | Server 运行在当前这台电脑上                    |
| `8080`      | Tomcat 正在监听的 port                         |
| `/home`     | 我们通过 `@RequestMapping` 定义的 request path |

最终，Browser 就会显示：

> **Welcome!**

**如果只访问 `http://localhost:8080` 呢？**

这实际上是在访问：

```
http://localhost:8080/
```

Request path 是 `/`。

但是我们定义的是：

```
@RequestMapping("/home")
```

在书中的项目里，我们没有为 `/` 定义任何对应的 Controller action，也没有提供默认首页。

因此就会得到：

```
404 Not Found
```

这说明 Tomcat 已经成功收到了 request，只是 application 找不到对应的 resource。

------

### **7.3.4 How Spring MVC Works Behind the Scenes**

接下来就是整个 7.3 最重要的内容。

虽然我们只写了一个 HTML document 和一个 Java class，但你有没有想过：

- 谁负责接收 Browser 发来的 HTTP request？
- 谁知道应该执行 `home()`？
- 谁真正调用了 `home()`？
- 谁把 `"home.html"` 变成 HTML content？
- 谁负责将 HTML content 发送回 Browser？

我们完全没有写这些代码。

那么，这些事情是谁完成的？

答案就在书中的 **Figure 7.18 — The Spring MVC architecture**。

![CleanShot 2026-12-30 at 2.19.56 PM](./assets/CleanShot%202026-12-30%20at%202.19.56%20PM.png)

**Spring MVC Architecture**

下面是根据书中 Figure 7.18 整理的流程图。

```mermaid

sequenceDiagram
    participant B as Browser
    participant T as Tomcat
    participant D as DispatcherServlet
    participant H as HandlerMapping
    participant C as Controller
    participant V as ViewResolver

    B->>T: 1. HTTP Request /home
    T->>D: 2. 交给 DispatcherServlet

    D->>H: 3. 应该调用哪个 method?
    H-->>D: MainController.home()

    D->>C: 4. 调用 home()
    C-->>D: return home.html

    D->>V: 5. 寻找对应的 View
    V-->>D: View

    Note over D: Render View

    D-->>T: 6. HTTP Response
    T-->>B: HTML Content

    Note over B: 7. 显示 Welcome!

```

在这个过程中，一共有五个主要的 Backend components。

| Component         | Responsibility                            |
| ----------------- | ----------------------------------------- |
| Tomcat            | 接收 HTTP request 和发送 HTTP response    |
| DispatcherServlet | 协调整个 request 的处理过程               |
| HandlerMapping    | 寻找对应的 Controller action              |
| Controller        | 执行 application logic，决定使用哪个 View |
| ViewResolver      | 根据 View Name 寻找对应的 View            |

我们一步一步来看为什么需要这些 component。

------

### **7.3.5 Step-by-step Understanding the Request Flow**

**Step 1 — Browser sends an HTTP request**

当用户在 Browser 输入：

```
http://localhost:8080/home
```

Browser 就会向 Server 发送一个 HTTP request。

简化后的内容大概如下：

```
GET /home HTTP/1.1
Host: localhost:8080
```

Browser 只知道自己想要访问 `/home` 这个 resource。

它完全不知道 Backend 使用了 Java、Spring Boot，甚至不知道 `MainController` 的存在。

------

**Step 2 — Tomcat receives the HTTP request**

还记得 7.1.3 学过的 Servlet Container 吗？

Tomcat 是一个 Servlet Container。

它负责处理 HTTP 通信相关的工作，让 Java application 不需要自己实现底层的网络通信。

```mermaid

flowchart TD
    A["Browser"] -->|"HTTP Request"| B["Tomcat"]
    B -->|"调用 Servlet"| C["DispatcherServlet"]

    subgraph Spring["Spring MVC"]
        C
    end

```

Tomcat 收到 HTTP request 后，需要找到对应的 Servlet 来处理这个 request。

在 Spring MVC application 里面，Spring Boot 已经帮我们配置好了一个非常重要的 Servlet。

它叫做：

**DispatcherServlet**

------

**Step 3 — DispatcherServlet receives the request**

要理解 Spring MVC，就一定要理解 DispatcherServlet。

我们先从它的名字开始。

Dispatcher 来自动词 Dispatch，具有分配、派送工作的意思。

所以 DispatcherServlet 就是一个负责将 request 分配给适当 component 的 Servlet。

它是 Spring MVC 的统一入口，也是整个 request 处理过程的协调者。

**为什么需要 DispatcherServlet？**

假设我们没有 Spring MVC，直接使用 Servlet 来开发一个网站。

我们可能会写很多不同的 Servlet。

```mermaid

flowchart TD
    A["Browser"] --> B["Tomcat"]
    B -->|"/home"| C["HomeServlet"]
    B -->|"/products"| D["ProductServlet"]
    B -->|"/cart"| E["CartServlet"]
    B -->|"/login"| F["LoginServlet"]

```

每个 Servlet 分别处理不同的 request。

随着 application 越来越大，我们可能会在很多 Servlet 里面重复编写类似的 request 处理逻辑。

Spring MVC 使用了另一种设计。

先让一个统一的 Servlet 接收 request，再由它协调后续的处理工作。

```mermaid

flowchart TD
    A["Browser"] --> B["Tomcat"]
    B --> C["DispatcherServlet"]

    C -->|"/home"| D["HomeController"]
    C -->|"/products"| E["ProductController"]
    C -->|"/cart"| F["CartController"]
    C -->|"/login"| G["LoginController"]

    style C fill:#dbeafe,stroke:#2563eb,stroke-width:3px

```

这种设计被称为 **Front Controller Design Pattern**。

因为它位于其他 Controller 的前面，作为一个统一的入口。

现在我们可以将工作分开。

- DispatcherServlet 负责通用的 request 处理流程。
- 我们编写的 Controller 负责具体的 application logic。

这也是为什么作者将 DispatcherServlet 称为 **Front Controller**。

但是，现在 DispatcherServlet 面临一个问题。

> 我收到了一个 `/home` request，但是 application 里面有这么多个 Controller，我应该调用哪一个 method？

这时候就需要下一个 component。

------

**Step 4 — HandlerMapping finds the Controller action**

这个 component 叫做 **HandlerMapping**。

先理解它的名字。

- **Handler** 是负责处理 request 的对象或 method。
- **Mapping** 是 request 与 Handler 之间的对应关系。

在目前的例子里，Handler 就是我们的 Controller action。

```
@RequestMapping("/home")
public String home() {
    return "home.html";
}
```

在 application 启动时，Spring MVC 会检查 Controller 中的 mapping annotation，并记录相应的对应关系。

你可以将它理解成一张查询表。

| Request path | Handler                        |
| ------------ | ------------------------------ |
| `/home`      | `MainController.home()`        |
| `/products`  | `ProductController.products()` |
| `/cart`      | `CartController.cart()`        |

当 DispatcherServlet 收到 `/home` 时，就会向 HandlerMapping 查询。

```mermaid

sequenceDiagram
    participant D as DispatcherServlet
    participant H as HandlerMapping

    D->>H: 谁负责处理 /home?
    Note over H: 查找已经注册的 Mapping
    H-->>D: MainController.home()

```

现在 DispatcherServlet 就知道应该调用哪个 method 了。

注意，HandlerMapping 的主要责任是**寻找 Handler**。找到以后，它会将结果交回 DispatcherServlet。

如果没有任何合适的 Handler 或 resource 可以处理这个 request，那么最终就会得到 `404 Not Found`。

------

**Step 5 — DispatcherServlet calls the Controller action**

现在 DispatcherServlet 已经知道应该执行：

```
MainController.home()
```

于是它安排调用这个 method。

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home() {
        return "home.html";
    }
}
```

Method 执行完成后，将 `"home.html"` 返回给 DispatcherServlet。

```mermaid

sequenceDiagram
    participant D as DispatcherServlet
    participant C as MainController

    D->>C: 调用 home()
    Note over C: 执行 Controller action
    C-->>D: "home.html"

```

这里其实又体现了之前 Chapter 2 学过的 **Inversion of Control (IoC)**。

你编写了一个 method：

```
public String home()
```

但是你从来没有在自己的代码里面主动调用它。

你只是通过 annotation 告诉 Spring，在什么情况下应该调用它。

至于什么时候调用、如何调用，则由 Framework 控制。

------

**Step 6 — ViewResolver finds the View**

现在 DispatcherServlet 拿到了 Controller 返回的结果。

```
"home.html"
```

但是一个新的问题出现了。

> 我现在只有 View Name，应该去哪里寻找真正的 View？如何得到最后要发送给 Browser 的内容？

这时候就需要 **ViewResolver**。

**什么是 View？**

View 是负责呈现数据的部分。

在目前这个例子中，最终用于显示页面的是 `home.html`。

```
<body>
    <h1>Welcome!</h1>
</body>
```

**什么是 ViewResolver？**

Resolver 来自动词 Resolve，在这里表示根据一个名称找到对应的实际对象。

ViewResolver 的工作就是根据 Controller 返回的 View Name，找到对应的 View。

```mermaid

sequenceDiagram
    participant D as DispatcherServlet
    participant V as ViewResolver

    D->>V: 帮我解析 home.html
    V-->>D: 对应的 View
    Note over D: 安排 View Rendering

```

按照书中目前的抽象层次，你可以将整个过程理解为：

```mermaid

flowchart TD
    A["Controller"] -->|"返回 View Name"| B["home.html"]
    B --> C["ViewResolver"]
    C --> D["View"]
    D -->|"Rendering"| E["HTML Content"]

```

严格来说，ViewResolver 负责解析 View Name，实际的内容生成或资源交付由后续的 View rendering 过程完成。书中暂时简化了这些内部细节。

**为什么需要独立的 ViewResolver？**

因为 Controller 只需要知道自己想要使用哪个 View。

它不需要负责：

- HTML 文件存放在哪里。
- 如何读取文件。
- 如何处理页面中的动态数据。
- 如何生成最终的 HTML content。

这些工作可以交给其他专门的 component。

这其实又回到了 Chapter 4 一直强调的 **Separation of Responsibilities**。

------

**Step 7 — Returning the HTTP response**

当 View rendering 完成后，HTML content 就会通过 Tomcat 返回给 Browser。

简化后的 HTTP response 大概如下：

```
HTTP/1.1 200 OK
Content-Type: text/html

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Home Page</title>
</head>
<body>
    <h1>Welcome!</h1>
</body>
</html>
```

Browser 收到 HTTP response 后，解析其中的 HTML，并将结果显示在屏幕上。

> **Welcome!**

到这里，一个完整的 HTTP Request-Response Cycle 就结束了。

------

### **7.3.6 Why Is It Called MVC?**

理解了整个过程以后，我们就可以回头理解 Spring MVC 这个名字。

MVC 代表：

- **M — Model**
- **V — View**
- **C — Controller**

它是一种将不同 responsibility 分开的设计方式。

**Model**

Model 代表需要提供给 View 的数据。

例如，在一个购物网站里面，你可能需要显示：

```
String username = "Alice";
double totalPrice = 150.00;
int cartItems = 3;
```

这些用于显示页面的数据可以放入 Model。

不过，由于目前我们的页面只有固定的 `Welcome!`，所以暂时不需要显式提供 Model 数据。

**View**

View 负责呈现数据。

在这个例子中，就是：

```
<h1>Welcome!</h1>
```

**Controller**

Controller 负责处理 request，并决定需要提供什么数据、使用哪个 View。

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home() {
        return "home.html";
    }
}
```

如果以后我们需要实现一个显示用户名字的页面，三者之间的关系就会更加明显。

```mermaid

flowchart TD
    A["HTTP Request"] --> B["Controller"]

    B -->|"准备数据"| C["Model<br/>username = Alice"]
    B -->|"选择页面"| D["View<br/>Welcome, username!"]

    C --> E["View Rendering"]
    D --> E

    E --> F["Welcome, Alice!"]
    F --> G["HTTP Response"]

```

这也是为什么作者安排 Chapter 8 才开始介绍 Dynamic View。到时候你就会更清楚地看到 Model 在 MVC 中扮演的角色。

------

### **7.3.7 一个容易混淆的问题**

**Tomcat、DispatcherServlet 和 Controller 有什么区别？**

这三个 component 看起来都在处理 request，但它们处理的是不同层次的工作。

你可以想象一家餐厅。

| Component         | 餐厅中的角色             | Responsibility               |
| ----------------- | ------------------------ | ---------------------------- |
| Browser           | 顾客                     | 提出要求                     |
| Tomcat            | 接待员                   | 接收顾客的要求，交给餐厅内部 |
| DispatcherServlet | 餐厅经理                 | 协调整个处理过程             |
| HandlerMapping    | 分工表                   | 查询应该由哪位厨师负责       |
| Controller        | 厨师                     | 处理具体要求，决定提供什么   |
| ViewResolver      | 查找餐具与摆盘方案的人员 | 找到对应的呈现方式           |
| View              | 摆盘方式                 | 将结果呈现给顾客             |

尤其要记住：

**Tomcat 懂得如何处理 HTTP 通信，DispatcherServlet 懂得如何协调 Spring MVC，而你编写的 Controller 懂得你的 application 应该做什么。**

------

### **7.3.8 What Do We Actually Need to Implement?**

回到书中的 Figure 7.18，你会发现作者特意使用不同的颜色来标记 Controller。

这是有原因的。

因为在整个 Spring MVC architecture 中，大部分 infrastructure 都已经由 Spring Boot 帮我们配置好了。

| Component         | Provided or configured by |
| ----------------- | ------------------------- |
| Tomcat            | Spring Boot               |
| DispatcherServlet | Spring Boot + Spring MVC  |
| HandlerMapping    | Spring Boot + Spring MVC  |
| ViewResolver      | Spring Boot + Spring MVC  |
| Controller        | **Developer**             |
| HTML document     | **Developer**             |

所以我们只需要写：

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home() {
        return "home.html";
    }
}
```

以及：

```
<h1>Welcome!</h1>
```

就能够完成整个 HTTP Request-Response Cycle。

这就是 7.2 的 **The magic of Spring Boot** 和 7.3 的 **Spring MVC** 之间的联系。

Spring MVC 提供处理 web request 的 architecture 和 components，而 Spring Boot 帮我们自动配置这些 components。

------

### **7.3.9 Summary — 整个 7.3 最应该记住的东西**

如果这一节只能记住一张图，我建议你记住下面这张。

```mermaid

flowchart TD
    A["Browser"] -->|"1. HTTP Request /home"| B["Tomcat"]
    B -->|"2. 交给 Servlet"| C["DispatcherServlet"]

    C -->|"3. 查询 Handler"| D["HandlerMapping"]
    D -->|"MainController.home()"| C

    C -->|"4. 调用 home()"| E["Controller"]
    E -->|"返回 View Name"| C

    C -->|"5. 解析 View Name"| F["ViewResolver"]
    F -->|"返回 View"| C

    C -->|"6. Render View"| G["HTML Content"]
    G --> H["Tomcat"]
    H -->|"7. HTTP Response"| I["Browser 显示 Welcome!"]

    style C fill:#dbeafe,stroke:#2563eb,stroke-width:3px
    style E fill:#dcfce7,stroke:#16a34a,stroke-width:3px

```

整个过程其实可以归纳为三个核心问题。

| Question                        | Component      |
| ------------------------------- | -------------- |
| 这个 request 应该交给谁处理？   | HandlerMapping |
| 收到这个 request 后应该做什么？ | Controller     |
| 应该使用哪个 View 来呈现结果？  | ViewResolver   |

而 **DispatcherServlet 负责协调这三个问题的解决过程**。

作者在 Chapter 7 的最后也特别提醒读者，不要急着学习更多 annotation 或者更复杂的功能。

因为接下来的 Chapter 8，无论是 Dynamic View、Request Parameters、GET、POST，都是建立在这个 Spring MVC request flow 的基础之上。

只要你真正理解了 Figure 7.18，后面学习的每个新功能，你就能够知道它被加入到了整个流程的哪个位置，以及它为什么需要存在。
