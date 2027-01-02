# Chapter 10 — Implementing REST services

## **10.1 Using REST services to exchange data between apps**

在 Chapter 7 到 Chapter 9，我们已经学习了如何使用 Spring MVC 开发一个 Web Application。

我们知道如何接收 HTTP request，如何使用 Controller 处理 request，如何通过 Thymeleaf 生成动态 HTML 页面，以及如何使用不同的 Bean Scopes 管理数据。

但是，你有没有注意到，我们之前开发的 Web Application 都有一个共同点？

**Backend 同时负责处理业务逻辑和生成用户看到的页面。**

那么，如果我们使用 React 开发 Frontend，使用 Spring Boot 开发 Backend，情况又会是怎样的呢？

这就是 Chapter 10 开始要解决的问题。

------

### **10.1.1 为什么我们需要 REST services？**

**回顾之前的 Web Application**

假设我们正在开发一个购物网站，用户希望查看某个商品的信息。

在 Chapter 8 中，我们可能会这样实现。

```
@Controller
public class ProductController {

    @GetMapping("/product")
    public String product(Model model) {

        model.addAttribute("name", "iPhone 17");
        model.addAttribute("price", 3999);

        return "product.html";
    }
}
```

同时，我们需要准备一个 `product.html`。

```
<h1 th:text="${name}"></h1>
<p th:text="${price}"></p>
```

当用户访问 `/product` 时，Spring MVC 会通过 Thymeleaf 将数据填入 HTML template，最终返回完整的 HTML 页面。

```mermaid
flowchart TD
    A["Browser"] -->|"GET /product"| B["Spring Backend"]
    B --> C["ProductController"]
    C --> D["Model + View"]
    D --> E["Thymeleaf"]
    E -->|"Generated HTML"| A
```

Browser 最终收到的内容类似于：

```
<h1>iPhone 17</h1>
<p>3999</p>
```

Browser 只需要将 HTML 显示出来。

这种开发方式完全没有问题。

但是，现在我们增加一个新的需求。

------

**如果我们还有一个 Mobile App 呢？**

假设老板希望我们的购物平台同时支持：

- Website
- Android App
- iOS App

这三个 Application 都需要获取同一个商品的信息。

但是 Android App 和 iOS App 都有自己的 UI，它们并不需要 Spring 帮忙生成 HTML。

它们真正需要的只是商品数据。

```
{
    "name": "iPhone 17",
    "price": 3999
}
```

获得数据之后，每个 Application 都可以根据自己的 UI 设计决定如何显示商品。

```mermaid
flowchart TD
    A["Spring Backend"]
    A -->|"Product Data"| B["React Website"]
    A -->|"Product Data"| C["Android App"]
    A -->|"Product Data"| D["iOS App"]

    B --> E["Web UI"]
    C --> F["Android UI"]
    D --> G["iOS UI"]
```

这样一来，Backend 就可以专注于处理业务逻辑和提供数据，而不同的 Frontend 则负责自己的 UI。

但是，这里出现了一个问题。

React 使用 JavaScript，Android 可能使用 Kotlin，iOS 可能使用 Swift，而 Backend 使用 Java。

**这些使用不同 programming languages、运行在不同设备上的 Application，要如何互相调用功能和交换数据？**

一种非常常见的解决方案就是 REST services。

------

### **10.1.2 什么是 REST service？**

REST 的全名是 **Representational State Transfer**。

REST 是一种 architectural style，它描述了如何设计分布式系统之间的交互。

在这一节中，作者主要从实际用途出发，让你理解如何通过 HTTP 实现 Application 之间的通信。

我们先从你已经熟悉的 Java method 开始理解。

**在同一个 Java Application 中调用功能**

假设你有一个 `ProductService`。

```
@Service
public class ProductService {

    public Product getProduct() {
        return new Product("iPhone 17", 3999);
    }
}
```

如果另一个 Java object 想要获取商品信息，只需要调用：

```
Product product = productService.getProduct();
```

非常简单，因为它们运行在同一个 JVM 中，可以通过 object reference 调用 method。

但是，如果调用者是运行在用户手机上的 Android App 呢？

它无法直接获得 Server 中的 `productService` object reference，自然也无法直接调用这个 method。

所以，我们需要提供一个外部 Application 可以访问的入口。

例如：

```
GET https://example.com/product
```

当 Android App 向这个地址发送 HTTP request 时，Backend 就执行相应的 Java method，然后将结果通过 HTTP response 返回。

```mermaid
sequenceDiagram
    participant A as Android App
    participant B as Spring Controller
    participant C as ProductService

    A->>B: GET /product
    B->>C: getProduct()
    C-->>B: Product object
    B-->>A: HTTP Response with JSON
```

从 Android App 的角度来看，它只需要知道：

- 应该向哪个地址发送 request。
- 应该使用什么 HTTP method。
- 会收到什么格式的数据。

它甚至不需要知道 Backend 是使用 Java、Python 还是 C++ 实现的。

这就是 REST services 在这个场景中发挥的作用。

------

### **10.1.3 什么是 REST endpoint？**

书中有一个非常重要的概念，叫做 **endpoint**。

为什么叫 endpoint？

你可以将两个 Application 之间的通信想象成一条连接路径。Backend 在这条路径上提供了一个可以被访问的入口，这个入口就称为 endpoint。

在本书的 Spring MVC 示例中，我们可以通过两个主要信息来识别一个 endpoint。

> **Endpoint = HTTP Method + Path**

例如：

| HTTP Method | Path          | 功能                |
| ----------- | ------------- | ------------------- |
| GET         | `/products`   | 获取所有商品        |
| GET         | `/products/1` | 获取 ID 为 1 的商品 |
| POST        | `/products`   | 创建商品            |
| PUT         | `/products/1` | 更新商品            |
| DELETE      | `/products/1` | 删除商品            |

注意第一行和第三行。

```
GET /products
POST /products
```

虽然它们的 Path 完全相同，但是 HTTP Method 不同，因此对应不同的 endpoint。

这是不是非常熟悉？

因为在 Chapter 8，我们已经学习过：

```
@GetMapping("/products")
```

以及：

```
@PostMapping("/products")
```

**实际上，你已经掌握了实现 REST endpoint 的一部分知识。**

在 Spring MVC 中，一个 REST endpoint 仍然可以由一个 Controller method 来实现。

作者将这个 Controller method 也称为 **Controller action**。

**什么是 Web Service？**

还有一个经常出现的术语叫做 Web Service。

假设你的 Application 提供一个查询商品的功能。

当你通过 HTTP 这样的 Web protocol，让其他 Application 可以访问这个功能时，你就提供了一个 Web Service。

几个术语之间的关系可以这样理解。

| 术语              | 含义                                                |
| ----------------- | --------------------------------------------------- |
| REST              | 一种 architectural style                            |
| Web Service       | 通过 Web protocol 提供给其他 Application 使用的功能 |
| REST service      | 按照 REST 风格设计的 Web Service                    |
| Endpoint          | 外部 Application 可以访问的具体入口                 |
| Controller action | Spring 中负责处理对应 request 的 method             |

另外，REST 本身并没有规定必须使用 JSON。JSON 只是目前非常常用的数据交换格式。

------

### **10.1.4 REST services 可以用在哪里？**

对应书中的 **Figure 10.1（Page 225）**。

作者介绍了三种非常常见的使用场景。

**Mobile App 与 Backend 之间的通信**

例如，你打开手机里的购物 App。

Mobile App 需要从 Backend 获取商品列表，于是发送：

```
GET /products
```

Backend 返回：

```
[
    {
        "name": "iPhone 17",
        "price": 3999
    },
    {
        "name": "MacBook Air",
        "price": 4599
    }
]
```

Mobile App 收到数据后，使用自己的 UI 将商品显示出来。

**Web Frontend 与 Backend 之间的通信**

现代 Web Application 经常使用独立的 Frontend framework，例如：

- React
- Angular
- Vue.js

这些 Frontend Application 在 Browser 中执行 JavaScript，通过 REST endpoint 向 Backend 获取数据。

例如 React 中可能会执行：

```
const response = await fetch("/products");
const products = await response.json();
```

然后使用获得的数据生成 UI。

这其实就是你之前开发 PasarPixel 时已经接触过的 Frontend 和 Backend 分离的架构。

**Backend 与 Backend 之间的通信**

这是作者特别希望你注意的一点。

REST services 同样可以用于两个 Backend Application 之间的通信。

例如，一个购物平台拥有三个独立的 Backend services：

- Order Service
- Product Service
- Payment Service

当用户创建订单时，Order Service 可能需要向 Product Service 查询商品信息，然后向 Payment Service 发起付款请求。

```mermaid
sequenceDiagram
    participant U as Frontend
    participant O as Order Service
    participant P as Product Service
    participant M as Payment Service

    U->>O: POST /orders
    O->>P: GET /products/1
    P-->>O: Product data
    O->>M: POST /payments
    M-->>O: Payment result
    O-->>U: Order result
```

这里有一个值得理解的地方。

**Client 和 Server 是一次通信中的角色。**

当 Frontend 调用 Order Service 时：

- Frontend 是 Client。
- Order Service 是 Server。

当 Order Service 调用 Product Service 时：

- Order Service 是 Client。
- Product Service 是 Server。

所以，同一个 Backend Application 可以在不同的通信过程中同时扮演 Client 和 Server。

------

### **10.1.5 Spring MVC 如何支持 REST services？**

这是 Section 10.1 最核心的部分。

当你第一次学习 REST 时，你可能会以为 Spring 需要另外一套机制来处理 REST request。

实际上，Spring 继续使用我们在 Chapter 7 学过的 Spring MVC 机制。

我们先回顾原本的执行流程。

**之前的 Spring MVC 执行流程**

假设我们有以下 Controller。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "hello";
    }
}
```

当 Browser 发送：

```
GET /hello
```

整个过程如下。

```mermaid
flowchart TD
    A["Client"] -->|"1. HTTP Request"| B["Tomcat"]
    B -->|"2. Forward request"| C["DispatcherServlet"]

    C -->|"3. Find controller method"| D["HandlerMapping"]
    D -->|"4. Return handler"| C

    C -->|"5. Execute method"| E["Controller"]
    E -->|"6. Return view name"| C

    C -->|"7. Resolve view"| F["ViewResolver"]
    F -->|"8. Return View"| C

    C -->|"9. Render View"| G["Thymeleaf"]
    G -->|"10. Generated HTML"| B
    B -->|"11. HTTP Response"| A

    style F fill:#ffe6cc,stroke:#d79b00,color:#000
    style G fill:#ffe6cc,stroke:#d79b00,color:#000
```

其中最重要的是这一行：

```
return "hello";
```

Spring MVC 会将 `"hello"` 理解为一个 **View Name**。

因此，它需要通过 ViewResolver 找到对应的 View，再生成 HTML 页面。

最终 Client 收到的可能是：

```
<html>
    <body>
        <h1>Hello World</h1>
    </body>
</html>
```

------

**如果我们只想返回数据呢？**

现在假设我们的需求发生了变化。

我们希望 Client 收到的内容就是：

```
hello
```

我们不需要 HTML template，不需要 Thymeleaf，也不需要寻找对应的 View。

那么，我们需要告诉 Spring MVC：

> 请将这个 method 的 return value 直接作为 HTTP response body 的内容。

为了让你提前看懂这个变化，我们先借用一下下一节会正式介绍的 `@ResponseBody`。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    @ResponseBody
    public String hello() {
        return "hello";
    }
}
```

我们只增加了一行：

```
@ResponseBody
```

现在 Spring MVC 就知道，`"hello"` 是要发送给 Client 的实际数据。

执行流程也随之发生变化。

**REST endpoint 的执行流程**

对应书中的 **Figure 10.2（Page 226）**。

```mermaid
flowchart TD
    A["Client"] -->|"1. HTTP Request"| B["Tomcat"]
    B -->|"2. Forward request"| C["DispatcherServlet"]

    C -->|"3. Find controller method"| D["HandlerMapping"]
    D -->|"4. Return handler"| C

    C -->|"5. Execute method"| E["Controller"]
    E -->|"6. Return data"| C

    C -->|"7. Write response body"| B
    B -->|"8. HTTP Response"| A

    style E fill:#d5e8d4,stroke:#82b366,color:#000
    style C fill:#dae8fc,stroke:#6c8ebf,color:#000
```

我们按照书中的步骤走一次。

**Step 1 — Client 发送 HTTP request**

```
GET /hello
```

**Step 2 — Tomcat 接收 request**

Tomcat 接收 HTTP request，并将它交给 Spring MVC 的 DispatcherServlet。

**Step 3 — DispatcherServlet 寻找对应的 Controller method**

DispatcherServlet 通过 HandlerMapping，根据 HTTP Method 和 Path 找到：

```
@GetMapping("/hello")
```

**Step 4 — 执行 Controller method**

```
public String hello() {
    return "hello";
}
```

Method 执行完成，返回 `"hello"`。

**Step 5 — 将 return value 写入 HTTP response body**

由于存在 `@ResponseBody`，Spring MVC 跳过寻找和渲染 View 的过程。

它将返回值写入 HTTP response body，必要时会先进行格式转换。

**Step 6 — Client 收到 HTTP response**

```
HTTP/1.1 200 OK
Content-Type: text/plain

hello
```

整个过程结束。

你会发现，之前学习的大部分 Spring MVC 知识仍然有效。

最大的变化就是 **ViewResolver 不再参与这次 request 的处理。**

------

### **10.1.6 两种 Spring MVC 使用方式的区别**

我们将两段代码放在一起观察。

**返回 View**

```
@GetMapping("/hello")
public String hello() {
    return "hello";
}
```

Spring 将 `"hello"` 理解为 View Name。

**返回 Data**

```
@GetMapping("/hello")
@ResponseBody
public String hello() {
    return "hello";
}
```

Spring 将 `"hello"` 理解为 HTTP response body 的内容。

虽然两个 method 的 return type 和 return value 完全相同，但是 Spring 对返回值的解释发生了变化。

```mermaid
flowchart TD
    A["HTTP Request"] --> B["Tomcat"]
    B --> C["DispatcherServlet"]
    C --> D["Controller Method"]
    D --> E["return hello"]

    E --> F{"Does @ResponseBody apply?"}

    F -->|"No"| G["Interpret as View Name"]
    G --> H["ViewResolver"]
    H --> I["Render HTML"]

    F -->|"Yes"| J["Interpret as Response Data"]
    J --> K["Write Response Body"]

    I --> L["HTTP Response"]
    K --> L

    style H fill:#ffe6cc,stroke:#d79b00,color:#000
    style I fill:#ffe6cc,stroke:#d79b00,color:#000
    style J fill:#d5e8d4,stroke:#82b366,color:#000
    style K fill:#d5e8d4,stroke:#82b366,color:#000
```

上图以普通 `@Controller` 返回 `String` 的例子为前提。

| Component         | 返回 View   | REST endpoint |
| ----------------- | ----------- | ------------- |
| Tomcat            | ✅           | ✅             |
| DispatcherServlet | ✅           | ✅             |
| HandlerMapping    | ✅           | ✅             |
| Controller        | ✅           | ✅             |
| ViewResolver      | ✅           | ❌             |
| Thymeleaf         | ✅ 本书示例  | ❌             |
| Response Body     | 生成的 HTML | 返回的数据    |

所以，学习 REST services 的时候，你不需要重新学习一遍 Spring MVC。

你只需要理解 Spring MVC 可以用不同的方式处理 Controller 的 return value。

------

### **10.1.7 使用 REST services 时可能遇到的问题**

在 Page 227，作者特别提醒我们，即使 REST services 很容易实现，也需要考虑 Application 之间通信可能出现的问题。

为什么作者要特别强调这一点？

让我们回到最开始的例子。

```
Product product = productService.getProduct();
```

当你调用同一个 JVM 内的普通 Java method 时，你通常不需要考虑网络问题。

但是，当你通过 REST endpoint 调用另一个 Application 时：

```
GET http://product-service/products/1
```

这个操作涉及 Network、另一个 Application，以及对方的计算资源。

因此，多了许多可能失败的环节。

作者列出了四种主要问题。

**Controller method 执行时间过长**

假设 Client 最多愿意等待 10 秒。

但是 Backend 需要 30 秒才能完成数据处理。

```mermaid
sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: HTTP Request
    Note over S: Start processing
    Note over C: Wait for 10 seconds
    Note over C: Timeout
    Note over S: Finish after 30 seconds
    S--xC: Response arrives too late
```

Client 等待超过指定时间后，就可能发生 **Timeout**。

值得注意的是，Client 发生 Timeout 时，Server 可能仍然在执行任务。

**一次传输的数据量过大**

假设一个 endpoint 一次返回 100 万条商品记录。

```
GET /products
```

这可能需要大量时间去读取、处理和传输数据，最终导致 Timeout。

作者建议尽量避免在一次普通 REST call 中传输超过几 MB 的数据。

这是设计上的经验建议，并非 REST protocol 存在固定的大小限制。

**Concurrent requests 过多**

假设平时只有 100 个用户同时访问你的系统。

但是到了促销日，突然有 100,000 个用户同时访问同一个 endpoint。

```mermaid
flowchart TD
    A["User 1"] --> E["REST Endpoint"]
    B["User 2"] --> E
    C["User 3"] --> E
    D["99,997 more users"] --> E

    E --> F["Limited Server Resources"]
    F --> G["Slow Response"]
    F --> H["Timeout"]
    F --> I["Application Failure"]

    style F fill:#ffe6cc,stroke:#d79b00,color:#000
    style I fill:#f8cecc,stroke:#b85450,color:#000
```

Server 的 CPU、Memory、Threads 和 Database Connections 都是有限的。

当同时到来的 request 超过系统的处理能力时，就可能导致整个 Application 出现问题。

**Network 并不完全可靠**

这是四个问题中，我认为最值得你现在理解的一个。

假设你正在开发一个付款系统。

Order Service 向 Payment Service 发送付款请求。

```mermaid
sequenceDiagram
    participant O as Order Service
    participant P as Payment Service

    O->>P: Pay RM100
    Note over P: RM100 deducted successfully
    P--xO: Payment success response lost
    Note over O: Timeout
    Note over O: Did payment succeed?
```

这里发生了什么？

1. Order Service 请求扣除 RM100。
2. Payment Service 成功扣除了 RM100。
3. Payment Service 返回成功的 HTTP response。
4. Network 出现问题，Response 丢失。
5. Order Service 发生 Timeout。

现在，Order Service 面临一个问题。

**用户到底有没有付款成功？**

如果它直接重新发送付款请求，用户就有可能被重复扣款。

如果它将订单标记为付款失败，用户又可能已经付了钱，却没有获得商品。

此时两个 Application 内部的数据可能出现不一致。

| Application     | 记录的状态         |
| --------------- | ------------------ |
| Order Service   | Payment Pending    |
| Payment Service | Payment Successful |

这就是作者提到的 **Data Inconsistency**。

这里你需要记住一个非常重要的观念：

> 没有收到成功的 HTTP response，并不代表对方没有成功执行操作。

作者在这里并没有深入讨论如何解决这些问题，因为它们涉及更复杂的 Software Architecture 知识，超出了本书的范围。

现阶段，理解为什么这些问题会发生就足够了。

------

### **10.1.8 本节总结**

Section 10.1 主要希望你建立三个认识。

**第一，为什么需要 REST services？**

不同的 Application 需要互相调用功能、交换数据。通过 HTTP 暴露 REST endpoints，可以让运行在不同设备、使用不同 programming languages 的 Application 进行通信。

**第二，Spring 如何实现 REST services？**

Spring 继续使用原本的 Spring MVC 机制。Controller method 依然通过 HTTP Method 和 Path 进行 mapping，只是 Spring MVC 会将返回的数据写入 HTTP response body，跳过 ViewResolver 和 View rendering。

**第三，为什么 REST call 需要额外考虑失败情况？**

因为 Application 之间的通信依赖 Network，而且每个 Application 都拥有有限的计算资源。即使业务逻辑完全正确，通信仍然可能失败。

------

最后，把这一章和之前学过的知识连接起来。

```mermaid
flowchart TD
    A["Chapter 7<br/>Spring MVC Architecture"]
    A --> B["Chapter 8<br/>HTTP Methods and Dynamic Views"]
    B --> C["Chapter 9<br/>Web Scopes"]
    C --> D["Chapter 10<br/>REST Services"]

    D --> E["10.1<br/>How REST works"]
    E --> F["10.2<br/>Implement REST Endpoints"]
    F --> G["10.3<br/>Manage HTTP Response"]
    G --> H["10.4<br/>Use HTTP Request Body"]

    style E fill:#d5e8d4,stroke:#82b366,color:#000
```

Chapter 7 到 Chapter 9，你学习了如何让 Spring MVC 生成页面给用户查看。

从 Chapter 10 开始，你将学习如何让 Spring MVC 提供数据和功能给其他 Application 使用。

这也是你未来作为 Java Backend Developer 最经常接触的工作之一。
