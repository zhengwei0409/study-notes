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

## **10.2 Implementing a REST endpoint**

在上一节 10.1，我们学习了为什么不同的 application 之间需要通过 REST services 来交换数据。

例如，你的 PasarPixel 项目中，React frontend 需要向 Spring Boot backend 获取商品资料。

Frontend 发送一个 HTTP request：

```
GET /products/1
```

Backend 返回商品的数据：

```
{
    "id": 1,
    "name": "3D Car Model",
    "price": 50
}
```

那么问题来了，**我们要如何使用 Spring 来实现一个能够接收 HTTP request，并返回数据的 REST endpoint？**

这就是这一节要解决的问题。

好消息是，Spring 在实现 REST endpoint 时，底层依然使用我们在 Chapter 7 和 Chapter 8 学过的 **Spring MVC mechanism**。

你已经掌握了其中大部分的知识。这一节主要是在原有的知识上，引入两个新的 annotation。

- `@ResponseBody`
- `@RestController`

我们一步一步来看为什么需要它们。

------

### **10.2.1 回顾之前的 Spring MVC Controller**

还记得我们在 Chapter 8 是如何实现一个 dynamic web page 的吗？

假设我们有以下的 Controller。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "hello";
    }
}
```

同时，我们在 `templates` 目录下有一个 `hello.html`。

```
<!DOCTYPE html>
<html>
<body>
    <h1>Hello!</h1>
</body>
</html>
```

当用户通过 browser 访问：

```
GET http://localhost:8080/hello
```

Spring MVC 会找到对应的 `hello()` method，并执行它。

```
return "hello";
```

这里有一个非常重要的问题。

**Spring 会把 `"hello"` 这个 String 直接发送给 browser 吗？**

不会。

在之前的 Spring MVC 使用方式中，Spring 会将这个 String 理解为一个 **view name**。

接着，Spring MVC 会通过 ViewResolver 找到对应的 View，再由 Thymeleaf 处理 HTML template，最后将生成的 HTML 发送给 browser。

```mermaid
flowchart TD
    A["Browser"] -->|"GET /hello"| B["DispatcherServlet"]
    B --> C["HelloController"]
    C --> D["hello()"]
    D -->|"return 'hello'"| E["View Name"]
    E --> F["ViewResolver"]
    F --> G["Thymeleaf View"]
    G --> H["Render hello.html"]
    H --> I["HTTP Response containing HTML"]
    I --> A
```

最终，browser 收到的是 HTML content。

```
<!DOCTYPE html>
<html>
<body>
    <h1>Hello!</h1>
</body>
</html>
```

这种设计非常适合我们之前学习的 server-side rendering。

因为当时的需求是由 backend 负责生成完整的 HTML 页面，再交给 browser 显示。

但是现在，我们的需求发生了变化。

------

### **10.2.2 如果我们只想返回数据呢？**

假设现在有一个 frontend developer，他正在使用 React 开发一个 web application。

他告诉你：

> 我已经使用 React 完成了页面的设计，你只需要提供一个 endpoint，让我能够获取 `"Hello!"` 这个数据。至于如何显示这个数据，由我的 frontend 负责。

那么我们还需要 Thymeleaf 吗？

还需要创建 `hello.html` 吗？

还需要让 ViewResolver 寻找对应的 View 吗？

都不需要了。

我们现在希望实现的行为非常简单。

```mermaid
sequenceDiagram
    participant Client
    participant Backend

    Client->>Backend: GET /hello
    Backend->>Backend: Execute hello()
    Backend-->>Client: Hello!
```

我们只需要将 Controller method 的 return value 放入 HTTP response body，然后发送给 client。

于是你可能会尝试这样写。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }
}
```

但是这里存在一个问题。

Spring MVC 依然会将 `"Hello!"` 理解为一个 view name，并尝试寻找对应的 View。在使用 Thymeleaf 的情况下，它可能会尝试寻找 `Hello!.html`，最终因为找不到对应的 template 而报错。

那么，我们要如何告诉 Spring：

> 这个 method 返回的 String 就是我要发送给 client 的数据，请直接将它放入 HTTP response body。

为了解决这个问题，Spring 提供了 `@ResponseBody`。

------

### **10.2.3 使用 `@ResponseBody` 返回数据**

对应书中的 **Listing 10.1，Project `sq-ch10-ex1`**。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    @ResponseBody
    public String hello() {
        return "Hello!";
    }
}
```

相比之前的代码，我们仅仅增加了一行。

```
@ResponseBody
```

但是它改变了 Spring MVC 处理 return value 的方式。

我们先分别理解这三个 annotation 的职责。

| Annotation              | 职责                                                         |
| ----------------------- | ------------------------------------------------------------ |
| `@Controller`           | 告诉 Spring 这是一个 Controller，并让它成为 Spring context 中的 bean |
| `@GetMapping("/hello")` | 告诉 Spring MVC，当收到 `GET /hello` 时，执行这个 method     |
| `@ResponseBody`         | 告诉 Spring MVC，将 method 的 return value 作为 HTTP response body 的内容 |

**为什么叫做 ResponseBody？**

这里我们需要稍微回顾一下 HTTP 的知识。

一个 HTTP response 主要由三个部分组成。

```
HTTP/1.1 200 OK
Content-Type: text/plain;charset=UTF-8
Content-Length: 6

Hello!
```

| 部分             | 内容                             | 用途                     |
| ---------------- | -------------------------------- | ------------------------ |
| Status line      | `HTTP/1.1 200 OK`                | 表示 request 的处理结果  |
| Response headers | `Content-Type`、`Content-Length` | 描述 response 的相关信息 |
| Response body    | `Hello!`                         | 实际发送给 client 的数据 |

注意 headers 和 body 之间有一个空行。

现在再回来看我们的代码。

```
@ResponseBody
public String hello() {
    return "Hello!";
}
```

这里的 `"Hello!"` 最终就会出现在 HTTP response 的 body 中。

```
HTTP/1.1 200 OK
Content-Type: text/plain;charset=UTF-8
Content-Length: 6

Hello!
```

这就是为什么这个 annotation 被命名为 `@ResponseBody`。

它的名字直接描述了 return value 最终应该被放在哪里。

------

**加入 `@ResponseBody` 后，Spring MVC 内部发生了什么？**

我们从头走一遍整个过程。

**Step 1：Client 发送 HTTP request**

```
GET /hello HTTP/1.1
Host: localhost:8080
```

**Step 2：Tomcat 接收 HTTP request**

Spring Boot 内置的 Tomcat 接收到这个 request，并将它交给 DispatcherServlet 处理。

**Step 3：DispatcherServlet 寻找对应的 Controller method**

Spring MVC 根据 HTTP method 和 path 找到：

```
@GetMapping("/hello")
```

因此决定执行 `hello()` method。

**Step 4：Controller method 执行并返回 String**

```
return "Hello!";
```

此时，Java method 已经执行完毕，并返回了一个 String object。

但是 HTTP response 还没有完成。

**Step 5：Spring MVC 处理 return value**

Spring MVC 发现这个 method 标记了：

```
@ResponseBody
```

因此，它知道这个 return value 应该被写入 HTTP response body。

在内部，Spring MVC 会使用合适的 `HttpMessageConverter` 来完成这项工作。

`HttpMessageConverter` 是 Spring 提供的一个 component，负责在 Java object 和 HTTP message body 之间进行转换。

在这个例子中，Spring 可以使用 `StringHttpMessageConverter` 将 Java String 写入 HTTP response body。

**Step 6：将 HTTP response 发送给 Client**

最终，client 收到：

```
HTTP/1.1 200 OK
Content-Type: text/plain;charset=UTF-8
Content-Length: 6

Hello!
```

整个过程如下。

```mermaid
flowchart TD
    A["Client"] -->|"GET /hello"| B["Tomcat"]
    B --> C["DispatcherServlet"]
    C --> D["Find matching Controller method"]
    D --> E["HelloController.hello()"]
    E -->|"return 'Hello!'"| F["Spring MVC processes return value"]
    F --> G["@ResponseBody"]
    G --> H["HttpMessageConverter"]
    H --> I["Write Hello! into response body"]
    I --> J["HTTP Response"]
    J --> A
```

你会发现，整个过程中已经不需要 ViewResolver、Thymeleaf 和 HTML template 了。

------

**有无 `@ResponseBody` 的区别**

这是这一节最值得理解的地方。

假设我们有两个 method，它们的 return value 完全相同。

**情况 A：没有 `@ResponseBody`**

```
@GetMapping("/hello")
public String hello() {
    return "hello";
}
```

Spring MVC 将 `"hello"` 理解为 view name。

**情况 B：拥有 `@ResponseBody`**

```
@GetMapping("/hello")
@ResponseBody
public String hello() {
    return "hello";
}
```

Spring MVC 将 `"hello"` 作为 response body 的内容。

我们可以将这两种处理方式放在同一张图中。

```mermaid
flowchart TD
    A["HTTP Request"] --> B["DispatcherServlet"]
    B --> C["Controller Method"]
    C --> D["Return String: hello"]
    D --> E{"Does @ResponseBody apply?"}

    E -->|"No"| F["Interpret as View Name"]
    F --> G["ViewResolver"]
    G --> H["Thymeleaf"]
    H --> I["HTML Content"]

    E -->|"Yes"| J["Interpret as Response Data"]
    J --> K["HttpMessageConverter"]
    K --> L["Plain Text: hello"]

    I --> M["HTTP Response"]
    L --> M
```

对于这里返回 String 的例子：

|                    | `@Controller`           | `@Controller` + `@ResponseBody` |
| ------------------ | ----------------------- | ------------------------------- |
| Return value       | `"hello"`               | `"hello"`                       |
| Spring 如何理解    | View name               | Response data                   |
| 使用 ViewResolver  | Yes                     | No                              |
| 使用 Thymeleaf     | Yes，假设使用 Thymeleaf | No                              |
| 需要 HTML template | Yes，假设使用 Thymeleaf | No                              |
| Response body      | Rendered HTML           | `hello`                         |

**Java method 返回的东西完全相同，区别在于 Spring MVC 如何解释和处理这个 return value。**

这也是为什么作者说，你之前学习的 Spring MVC 知识依然适用于 REST services。

------

### **10.2.4 当 REST endpoint 越来越多时**

到目前为止，我们已经成功实现了第一个 REST endpoint。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    @ResponseBody
    public String hello() {
        return "Hello!";
    }
}
```

现在假设我们希望增加另外一个 endpoint。

| Endpoint     | Response body |
| ------------ | ------------- |
| `GET /hello` | `Hello!`      |
| `GET /ciao`  | `Ciao!`       |

其中 Ciao 是 Italian 中常用的问候语。

按照刚刚学到的知识，我们可以这样实现。

对应书中的 **Listing 10.2**。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    @ResponseBody
    public String hello() {
        return "Hello!";
    }

    @GetMapping("/ciao")
    @ResponseBody
    public String ciao() {
        return "Ciao!";
    }
}
```

目前只有两个 method，看起来没有什么问题。

但假设我们正在开发一个真正的 backend application。

例如，一个 `ProductController`。

```
@Controller
public class ProductController {

    @GetMapping("/products")
    @ResponseBody
    public String getProducts() {
        return "All products";
    }

    @GetMapping("/products/{id}")
    @ResponseBody
    public String getProduct() {
        return "One product";
    }

    @PostMapping("/products")
    @ResponseBody
    public String createProduct() {
        return "Product created";
    }

    @PutMapping("/products/{id}")
    @ResponseBody
    public String updateProduct() {
        return "Product updated";
    }

    @DeleteMapping("/products/{id}")
    @ResponseBody
    public String deleteProduct() {
        return "Product deleted";
    }
}
```

这里先忽略实际的 business logic，只关注 annotation。

你有没有发现，每一个 method 都需要重复写：

```
@ResponseBody
```

如果一个 Controller 有 20 个 REST endpoint，我们就需要重复写 20 次。

而且，如果某一次忘记添加，Spring MVC 就可能将返回的 String 当成 view name 处理。

既然我们已经知道这个 Controller 中的所有 method 都是用来返回数据的，那么有没有办法只声明一次？

有的。

------

### **10.2.5 使用 `@RestController`**

为了解决这个问题，Spring 提供了一个更加方便的 annotation。

```
@RestController
```

对应书中的 **Listing 10.3，Project `sq-ch10-ex2`**。

```
@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }

    @GetMapping("/ciao")
    public String ciao() {
        return "Ciao!";
    }
}
```

注意，我们做了两个修改。

1. 将 `@Controller` 替换为 `@RestController`。
2. 删除每一个 method 上的 `@ResponseBody`。

虽然代码变少了，但这两个 endpoint 的行为完全没有改变。

为什么？

因为 `@RestController` 本身就是两个 annotation 的组合。

```
@RestController = @Controller + @ResponseBody
```

**`@RestController` 是如何实现的？**

如果你在 IntelliJ 中按住 Command，然后点击 `@RestController` 进入它的定义，你会看到类似以下的代码。

这里省略了一些与当前学习无关的部分。

```
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Controller
@ResponseBody
public @interface RestController {

}
```

重点关注这两行。

```
@Controller
@ResponseBody
```

原来 Spring 在定义 `@RestController` 时，就已经将这两个 annotation 放在它的身上了。

这种设计称为 **Composed Annotation**，也就是通过组合已有的 annotation 来定义一个新的 annotation。

事实上，你之前已经接触过类似的设计。

例如：

```
@Component
public @interface Service {
    // ...
}
```

以及：

```
@Component
public @interface Controller {
    // ...
}
```

我们可以把它们之间的关系画出来。

```mermaid
flowchart TD
    A["@RestController"] -->|"Composed of"| B["@Controller"]
    A -->|"Composed of"| C["@ResponseBody"]

    B -->|"Meta-annotated with"| D["@Component"]

    D --> E["Register as a Spring Bean"]
    B --> F["Identify as an MVC Controller"]
    C --> G["Write return values into response body"]
```

因此，当你写：

```
@RestController
public class HelloController {
}
```

你同时告诉 Spring 三件事情。

第一，这个 class 应该被 Spring 管理，成为 Spring context 中的 bean。

第二，这是一个 Spring MVC Controller，可以定义处理 HTTP request 的 method。

第三，这个 Controller 中的 handler method 默认使用 `@ResponseBody` 的处理方式。

------

**以下三种写法有什么区别？**

**写法一：在每一个 method 上添加 `@ResponseBody`**

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    @ResponseBody
    public String hello() {
        return "Hello!";
    }

    @GetMapping("/ciao")
    @ResponseBody
    public String ciao() {
        return "Ciao!";
    }
}
```

**写法二：直接在 class 上添加 `@ResponseBody`**

```
@Controller
@ResponseBody
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }

    @GetMapping("/ciao")
    public String ciao() {
        return "Ciao!";
    }
}
```

**写法三：使用 `@RestController`**

```
@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }

    @GetMapping("/ciao")
    public String ciao() {
        return "Ciao!";
    }
}
```

对于这个例子，三种写法的执行结果完全相同。

| 写法                                         | `@ResponseBody` 生效范围 |
| -------------------------------------------- | ------------------------ |
| `@Controller` + method-level `@ResponseBody` | 指定的 method            |
| `@Controller` + class-level `@ResponseBody`  | 整个 Controller          |
| `@RestController`                            | 整个 Controller          |

如果你正在开发一个专门提供 REST API 的 backend application，通常会选择第三种写法。

代码更加简洁，同时其他 developer 也能够一眼看出这个 Controller 的用途。

------

**那么 `@Controller` 还有存在的必要吗？**

当然有。

假设一个 application 同时需要返回 HTML 页面和提供数据。

```
@Controller
public class ProductController {

    @GetMapping("/products")
    public String productsPage() {
        return "products";
    }

    @GetMapping("/api/products/count")
    @ResponseBody
    public String productCount() {
        return "100";
    }
}
```

当用户访问：

```
GET /products
```

Spring MVC 会寻找 `products.html` 并返回生成的 HTML 页面。

当用户访问：

```
GET /api/products/count
```

Spring MVC 会直接返回：

```
100
```

这种情况下，使用 `@Controller` 配合 method-level 的 `@ResponseBody` 就能够分别控制不同 method 的行为。

所以，你现在可以根据需求选择合适的 annotation。

| 需求                                | 使用方式                                     |
| ----------------------------------- | -------------------------------------------- |
| 返回 HTML View                      | `@Controller`                                |
| 某些 method 返回 View，某些返回数据 | `@Controller` + method-level `@ResponseBody` |
| 整个 Controller 提供 REST endpoints | `@RestController`                            |

------

### **10.2.6 REST endpoint 一定要返回 JSON 吗？**

这是初学 REST 时很容易产生的误解。

因为在实际开发中，我们经常看到 REST API 返回这样的数据：

```
{
    "message": "Hello!"
}
```

但是书中的例子却是：

```
@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }
}
```

它返回的 HTTP response 是：

```
HTTP/1.1 200 OK
Content-Type: text/plain;charset=UTF-8

Hello!
```

这里返回的是 plain text。

它依然可以是一个 REST endpoint。

`@RestController` 并没有规定所有的 return value 都必须转换成 JSON。

它主要决定的是，Spring MVC 应该将 return value 作为 response body 的内容来处理。

至于最终使用什么格式，则取决于 return value 的类型、可用的 `HttpMessageConverter` 以及 HTTP content negotiation 等因素。

例如，在常见的 Spring Boot Web 默认配置下：

| Java return value | 常见的 Response Content-Type |
| ----------------- | ---------------------------- |
| `String`          | `text/plain`                 |
| `Product` object  | `application/json`           |
| `List<Product>`   | `application/json`           |

至于 Spring 如何将一个 Java object 转换成 JSON，以及我们如何控制 HTTP response，作者会在下一节 10.3 详细介绍。

目前只需要记住：

**`@ResponseBody` 的职责是控制 return value 如何被使用，JSON 只是其中一种可能的数据格式。**

------

### **10.2.7 如何测试 REST endpoint？**

现在我们已经完成了以下代码。

```
@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }

    @GetMapping("/ciao")
    public String ciao() {
        return "Ciao!";
    }
}
```

接下来，我们要如何确定这两个 endpoint 能够正常工作？

以前学习 Thymeleaf 的时候，我们可以直接打开 browser，观察页面有没有正确显示。

现在我们主要关心的是 backend 有没有正确处理 HTTP request，以及返回预期的 HTTP response。

例如：

- Response status 是否正确？
- Response headers 是否正确？
- Response body 是否符合预期？

我们也不希望每写一个 backend endpoint，都需要先开发一个 frontend 才能测试。

因此，我们需要一个能够模拟 client、向 backend 发送 HTTP request 的工具。

书中介绍了两个非常常用的工具。

| Tool    | 操作方式                        |
| ------- | ------------------------------- |
| Postman | Graphical User Interface（GUI） |
| cURL    | Command Line Interface（CLI）   |

它们在这里扮演的角色与 frontend 类似。

```mermaid
flowchart TD
    A["React Frontend"] -->|"HTTP Request"| D["Spring Boot Backend"]
    B["Postman"] -->|"HTTP Request"| D
    C["cURL"] -->|"HTTP Request"| D

    D --> E["REST Controller"]
    E --> F["Business Logic"]
    F --> G["HTTP Response"]
```

对于 backend 来说，只要发送的 HTTP request 满足相同的条件，它并不要求这个 request 必须来自 React、Postman 或 cURL。

------

### **10.2.8 使用 Postman 测试 REST endpoint**

对应书中的 **Figure 10.3 和 Figure 10.4**。

首先，我们需要启动 Spring Boot application。

还记得 Chapter 7 学过的 embedded Tomcat 吗？

在没有修改默认配置的情况下，Spring Boot Web application 会启动一个监听 port `8080` 的 Tomcat。

因此，我们可以通过以下地址访问 application。

```
http://localhost:8080
```

其中：

| 部分        | 含义                   |
| ----------- | ---------------------- |
| `http`      | 使用的 protocol        |
| `localhost` | 当前这台 computer      |
| `8080`      | Tomcat 正在监听的 port |
| `/hello`    | 希望访问的 path        |

**发送 HTTP request**

打开 Postman 后：

1. 创建一个新的 HTTP request。
2. 选择 HTTP method 为 `GET`。
3. 输入 `http://localhost:8080/hello`。
4. 点击 `Send`。

Postman 就会向我们的 Spring Boot application 发送类似这样的 request。

```
GET /hello HTTP/1.1
Host: localhost:8080
Accept: */*
```

**查看 HTTP response**

如果我们的程序正常运行，Postman 会显示类似以下的结果。

**Status**

```
200 OK
```

**Headers**

```
Content-Type: text/plain;charset=UTF-8
Content-Length: 6
```

**Body**

```
Hello!
```

除此之外，Postman 还会显示 request 所花费的时间、传输的数据大小等信息。

然后，我们可以将 URL 修改为：

```
http://localhost:8080/ciao
```

再次点击 Send。

这次得到的 response body 应该是：

```
Ciao!
```

这就说明 Spring MVC 能够根据不同的 path，找到对应的 Controller method，并将其 return value 写入 HTTP response body。

**为什么不直接使用 browser 测试？**

对于书中的两个简单 GET endpoint，直接使用 browser 完全可以。

但是随着我们学习更多 REST API 的功能，我们可能需要：

- 发送 POST、PUT、DELETE request。
- 自定义 HTTP headers。
- 在 request body 中发送 JSON。
- 携带 authentication token。
- 检查完整的 HTTP response。

这些操作使用 Postman 会方便很多。

所以即使 frontend 还没有开发完成，backend developer 也可以独立测试自己的 API。

------

### **10.2.9 使用 cURL 测试 REST endpoint**

Postman 提供了一个方便操作的 GUI。

但是假设有一天，你通过 SSH 连接到一台 Linux server，上面只有 Terminal，没有 desktop GUI。

这种情况下，要如何发送 HTTP request？

我们就可以使用 cURL。

cURL 是一个能够通过 command line 进行数据传输的工具，支持包括 HTTP 在内的多种 protocol。

对于你使用的 macOS，一般可以直接打开 Terminal 使用 `curl` command。

**发送一个简单的 GET request**

```
curl http://localhost:8080/hello
```

执行结果：

```
Hello!
```

同样地：

```
curl http://localhost:8080/ciao
```

执行结果：

```
Ciao!
```

你可能会发现，我们并没有告诉 cURL 应该使用 GET 还是 POST。

为什么它知道应该发送 GET request？

因为在这种没有提供其他相关 options 的 HTTP request 中，cURL 默认使用 GET。

------

**使用 `-X` 指定 HTTP method**

如果希望明确指定 HTTP method，可以使用 `-X` option。

```
curl -X GET http://localhost:8080/hello
```

它和刚才的 command 在这个例子中效果相同。

```
curl http://localhost:8080/hello
```

以后如果我们需要测试其他 HTTP method，也可以这样写。

```
curl -X POST http://localhost:8080/products
curl -X PUT http://localhost:8080/products/1
curl -X DELETE http://localhost:8080/products/1
```

当然，前提是 backend 已经实现了这些 endpoint。

------

**使用 `-v` 查看完整的通信过程**

刚刚执行：

```
curl http://localhost:8080/hello
```

我们只能看到：

```
Hello!
```

但我们知道，一个 HTTP response 除了 body，还有 status 和 headers。

为什么没有显示出来？

因为 cURL 默认主要输出 response body。

如果我们想了解更多通信细节，可以使用 `-v`。

这里的 `v` 代表 **verbose**，意思是显示更加详细的信息。

```
curl -v http://localhost:8080/hello
```

我们可能会看到类似以下的输出，省略了部分无关信息。

```
* Trying ::1:8080...
* Connected to localhost (::1) port 8080

> GET /hello HTTP/1.1
> Host: localhost:8080
> User-Agent: curl/7.73.0
> Accept: */*
>

< HTTP/1.1 200
< Content-Type: text/plain;charset=UTF-8
< Content-Length: 6
<

Hello!
```

第一次看到这些内容时可能觉得有点复杂，但其实只需要先认识三个符号。

| 符号 | 含义                                     |
| ---- | ---------------------------------------- |
| `*`  | cURL 自己提供的连接及执行信息            |
| `>`  | Client 发送出去的 request 信息           |
| `<`  | Server 返回的 response status 和 headers |

我们将它拆开来看。

**第一部分：建立连接**

```
* Trying ::1:8080...
* Connected to localhost (::1) port 8080
```

表示 cURL 尝试连接 localhost 的 port 8080，并且成功建立连接。

这里的 `::1` 是 IPv6 的 loopback address，对应我们熟悉的 IPv4 `127.0.0.1`。

**第二部分：发送 HTTP request**

```
> GET /hello HTTP/1.1
> Host: localhost:8080
> User-Agent: curl/7.73.0
> Accept: */*
```

| 内容          | 含义                           |
| ------------- | ------------------------------ |
| `GET`         | 使用的 HTTP method             |
| `/hello`      | 请求的 path                    |
| `HTTP/1.1`    | HTTP version                   |
| `Host`        | 请求的目标 host                |
| `User-Agent`  | 发送 request 的 client 信息    |
| `Accept: */*` | Client 可以接受任意 media type |

**第三部分：接收 HTTP response**

```
< HTTP/1.1 200
< Content-Type: text/plain;charset=UTF-8
< Content-Length: 6
```

`200` 表示 request 成功。

`Content-Type` 告诉 client，此次返回的数据是 plain text，使用 UTF-8 encoding。

`Content-Length` 表示 response body 的大小为 6 bytes。

为什么是 6 bytes？

因为我们返回的是：

```
Hello!
```

这里的六个字符在 UTF-8 中各占一个 byte。

**第四部分：Response body**

```
Hello!
```

这就是我们在 Controller 中写的：

```
return "Hello!";
```

至此，我们已经能够从 Java code 一直追踪到最终的 HTTP response，理解整个数据传递过程。

------

### **10.2.10 将这一节与之前的知识连接起来**

学习到这里，我希望你能够意识到，Spring MVC 和 REST API 之间存在非常紧密的关系。

回顾一下我们从 Chapter 7 开始学习的内容。

- Chapter 7 学习 Spring MVC 如何接收 HTTP request，以及 DispatcherServlet 如何找到 Controller。
- Chapter 8 学习 Controller 如何配合 Model 和 View 生成 dynamic HTML page。
- Chapter 9 学习如何管理不同生命周期的 web-scoped bean。
- Chapter 10 开始学习如何让 Controller 直接返回数据，供其他 application 使用。

我们可以将它们整合到同一个 Spring MVC architecture 中。

```mermaid
flowchart TD
    A["Client"] -->|"HTTP Request"| B["Embedded Tomcat"]
    B --> C["DispatcherServlet"]
    C -->|"Look up handler"| D["HandlerMapping"]
    D -->|"Return handler"| C
    C -->|"Invoke handler"| E["Controller Method"]
    E --> F["Process Return Value"]

    F -->|"View rendering"| G["View Name"]
    F -->|"Write response body"| H["@ResponseBody"]

    G --> I["ViewResolver"]
    I --> J["Thymeleaf"]
    J --> K["HTML"]

    H --> L["HttpMessageConverter"]
    L --> M["Plain Text / JSON"]

    K --> N["HTTP Response"]
    M --> N
    N --> A
```

两种方式都使用 Spring MVC，都可以使用相同的 `@GetMapping`、`@PostMapping`、Dependency Injection 和 Service layer。

主要的区别发生在 Controller method 执行完毕之后，Spring MVC 应该如何处理它的 return value。

这也是为什么我们之前学习 Spring MVC 时花了那么多时间理解 DispatcherServlet 和 Controller。这些知识在开发 REST API 时依然非常重要。

------

### **10.2.11 总结**

这一节实际上围绕着三个问题展开。

**问题一：如何让 Controller 直接返回数据？**

使用 `@ResponseBody`。

```
@Controller
public class HelloController {

    @GetMapping("/hello")
    @ResponseBody
    public String hello() {
        return "Hello!";
    }
}
```

**问题二：如何避免每一个 method 都重复添加 `@ResponseBody`？**

使用 `@RestController`。

```
@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }
}
```

记住它们之间的关系。

```
@RestController = @Controller + @ResponseBody
```

**问题三：如何验证 REST endpoint 是否正常工作？**

使用 Postman 或 cURL。

```
curl -v http://localhost:8080/hello
```

------

### **10.2.12 思考题**

假设你在 Code Review 时看到一位 developer 写了以下代码。

```
@RestController
public class UserController {

    @GetMapping("/login")
    public String login() {
        return "login";
    }

    @GetMapping("/username")
    @ResponseBody
    public String username() {
        return "Alex";
    }
}
```

同时，项目中已经存在：

```
src/main/resources/templates/login.html
```

试着思考三个问题。

1. 当用户访问 `/login` 时，browser 会显示 `login.html` 的页面，还是只显示 `login` 这五个字符？为什么？
2. 如果删除 `username()` method 上的 `@ResponseBody`，执行结果会发生变化吗？
3. 如果希望 `/login` 返回 HTML 页面，而 `/username` 返回 plain text，最少需要修改哪一行代码？

如果你能够解释这三个问题，就代表你已经真正理解了这一节的核心知识。

## **10.3 Managing the HTTP response**

在上一节 10.2 中，我们已经学会了如何使用 `@RestController` 来实现一个 REST endpoint。

例如：

```
@RestController
public class HelloController {

    @GetMapping("/hello")
    public String hello() {
        return "Hello!";
    }
}
```

当 client 发送一个 HTTP request：

```
GET /hello HTTP/1.1
Host: localhost:8080
```

Server 就会返回一个 HTTP response。

```
HTTP/1.1 200 OK
Content-Type: text/plain

Hello!
```

但是，如果你仔细观察这里的 HTTP response，你会发现一件事情。

我们明明只写了：

```
return "Hello!";
```

那么：

- `200 OK` 是谁设置的？
- `Content-Type` 是谁设置的？
- 如果我想返回一个 Java object 呢？
- 如果我想自己决定 HTTP status 呢？
- 如果执行过程中发生 exception 呢？

这就是整个 10.3 想要解决的问题。

------

### **10.3.0 先理解我们到底要管理什么**

在学习 Spring 提供的解决方案之前，我们先回顾一下 HTTP response 的结构。

假设我们正在开发一个查询国家资料的 API。

Client 发送：

```
GET /france HTTP/1.1
Host: localhost:8080
```

Server 返回：

```
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 33

{"name":"France","population":67}
```

一个 HTTP response 主要包含三个部分。

| 部分    | 例子                                | 用途                                |
| ------- | ----------------------------------- | ----------------------------------- |
| Status  | `200 OK`                            | 告诉 client 这次 request 的处理结果 |
| Headers | `Content-Type: application/json`    | 提供有关 response 的额外信息        |
| Body    | `{"name":"France","population":67}` | 存放实际要传输的数据                |

目前在 10.2 中，我们主要控制了 Body，其他部分都交给 Spring 自动处理。

而在这一节，作者会逐步教我们如何控制整个 HTTP response。

```mermaid
flowchart TD
    A["10.3 Managing the HTTP response"]

    A --> B["10.3.1 Response Body"]
    A --> C["10.3.2 Status and Headers"]
    A --> D["10.3.3 Exception Handling"]

    B --> E["Java Object → JSON"]
    C --> F["ResponseEntity"]
    D --> G["@RestControllerAdvice"]
    D --> H["@ExceptionHandler"]
```

我们按照作者的顺序，一步一步来。

------

### **10.3.1 Sending objects as a response body**

**为什么需要返回 Object？**

在上一节，我们的 endpoint 返回的是一个简单的 String。

```
@GetMapping("/hello")
public String hello() {
    return "Hello!";
}
```

但我们在实际开发 backend 的时候，很少只需要返回一句话。

假设现在 frontend 需要显示一个国家的资料。

| Name   | Population (million) |
| ------ | -------------------- |
| France | 67                   |

我们当然可以这样写：

```
@GetMapping("/france")
public String france() {
    return "France,67";
}
```

这样做能够传输数据。

但是 frontend 收到：

```
France,67
```

它需要事先知道：

- 第一个值代表国家名称。
- 第二个值代表人口。
- 两个值之间使用逗号分隔。

如果未来我们再加入 capital、continent 等资料，双方都需要重新协调数据格式。

所以，我们希望能够传输一种具有明确结构的数据。

例如 JSON。

```
{
    "name": "France",
    "population": 67
}
```

这样 frontend 就能够通过属性名称取得对应的数据。

那么问题来了。

**我们在 Java 中操作的是 Object，HTTP response 中传输的却是 JSON。两者之间如何转换？**

------

**创建一个 Country object**

作者在项目 `sq-ch10-ex3` 中定义了一个 `Country` class。

```
public class Country {

    private String name;
    private int population;

    public static Country of(
            String name,
            int population) {

        Country country = new Country();

        country.setName(name);
        country.setPopulation(population);

        return country;
    }

    // Getters and setters
}
```

这里没有什么特别的，就是一个普通的 Java class。

不过你可能会注意到作者定义了一个 `of()` method。

```
public static Country of(
        String name,
        int population)
```

为什么要这样写？

原本我们创建一个 object 需要这样做：

```
Country country = new Country();

country.setName("France");
country.setPopulation(67);
```

现在可以直接写成：

```
Country country = Country.of("France", 67);
```

这种写法称为 **Static Factory Method**。

它只是为了方便创建 object，和 Spring 本身没有直接关系。

------

**什么是 DTO？**

作者在这里引入了一个以后你在 Java backend 开发中会经常遇到的术语。

**DTO — Data Transfer Object**

我们先从它的名字来理解。

- Data：数据
- Transfer：传输
- Object：对象

当我们定义一个 object，主要目的是用来承载不同 application 之间需要传输的数据，我们就可以称它为 DTO。

例如这个 `Country`：

```
public class Country {

    private String name;
    private int population;

    // Getters and setters
}
```

它的主要职责就是承载我们需要发送给 client 的国家资料。

因此，这里的 `Country` 就是一个 DTO。

假设在你的 PasarPixel 项目中，frontend 需要取得一个商品的资料，你也可以定义：

```
public class ProductDTO {

    private String name;
    private double price;
    private String description;

    // Getters and setters
}
```

它负责描述 backend 要传输给 frontend 的数据结构。

注意，DTO 是一种根据 object 的**职责**而给予的名称。

你不需要：

- 添加 `@DTO` annotation。
- 继承某个 Spring class。
- 实现某个 Spring interface。
- 将它注册为 Spring bean。

一个普通的 Java object 就可以是 DTO。

------

**如何将 Country object 返回给 client？**

现在我们已经有了 Country class。

接下来，作者创建一个 REST controller。

```
@RestController
public class CountryController {

    @GetMapping("/france")
    public Country france() {

        Country c = Country.of("France", 67);

        return c;
    }
}
```

注意这里的 return type。

之前是：

```
public String hello()
```

现在变成：

```
public Country france()
```

然后直接：

```
return c;
```

我们没有手动编写任何 JSON，也没有调用任何转换 JSON 的 method。

但是当 client 发送：

```
GET /france
```

它却能够收到：

```
{
    "name": "France",
    "population": 67
}
```

为什么？

因为 Spring MVC 帮我们完成了转换。

------

**Spring 内部是如何将 Object 转换成 JSON 的？**

这里可以联系回我们之前学过的 Spring MVC architecture。

你还记得 `DispatcherServlet` 吗？

它负责接收 HTTP request，并协调 Spring MVC 中的其他 components 来完成 request 的处理。

现在我们来看看这一次的完整过程。

```mermaid
sequenceDiagram
    participant C as Client
    participant D as DispatcherServlet
    participant R as CountryController
    participant M as HttpMessageConverter
    participant J as Jackson

    C->>D: GET /france
    D->>R: france()
    R->>R: Country.of("France", 67)
    R-->>D: Country object
    D->>M: Write response body
    M->>J: Serialize Country object
    J-->>M: JSON data
    M-->>D: Response body written
    D-->>C: HTTP Response with JSON
```

这是简化后的内部流程，省略了部分 Spring MVC components。

我们重点理解其中两个角色。

**HttpMessageConverter**

Spring MVC 提供了一个叫作 `HttpMessageConverter` 的 interface。

它的职责是负责 Java object 与 HTTP message body 之间的转换。

不同的数据类型可以由不同的 converter 负责。

例如：

| Java return type | 常见 Converter                        | Response body |
| ---------------- | ------------------------------------- | ------------- |
| `String`         | `StringHttpMessageConverter`          | Plain text    |
| `Country`        | `MappingJackson2HttpMessageConverter` | JSON          |
| `List<Country>`  | `MappingJackson2HttpMessageConverter` | JSON array    |

这里使用的是书中对应的 Spring 技术栈。

**Jackson**

Jackson 是一个 Java library，负责处理 Java object 与 JSON 之间的转换。

在书中的 Spring Boot 项目中，使用 `spring-boot-starter-web` 时，默认就已经包含了 Jackson 相关的 dependencies。

所以我们不需要自己编写 JSON 转换逻辑。

Java 中的 object：

```
Country c = Country.of("France", 67);
```

经过 Jackson 处理后，变成：

```
{
    "name": "France",
    "population": 67
}
```

这个过程有一个专业名称。

**Serialization**

也就是将 object 转换成适合储存或传输的数据格式。

反方向则称为 **Deserialization**。

```mermaid
flowchart TD
    A["Java Object"]
    B["JSON"]

    A -->|"Serialization"| B
    B -->|"Deserialization"| A
```

目前 10.3 主要学习的是 Serialization。

下一节 10.4 学习如何接收 request body 时，我们就会遇到 Deserialization。

**一个容易产生的误解**

当我们写：

```
return c;
```

并不意味着 Java object 本身通过网络跑到了 client 的 memory 中。

实际过程是：

1. Server 在自己的 JVM 中创建 Country object。
2. Jackson 读取 object 的属性并生成 JSON。
3. Server 通过 HTTP 将 JSON 数据发送出去。
4. Client 根据自己的需要解析 JSON。

这也是为什么一个使用 Java 编写的 backend，可以和一个使用 JavaScript 编写的 frontend 沟通。

双方只需要理解共同约定的数据格式，例如 JSON。

------

**如果我想返回多个 Object 呢？**

假设现在 frontend 需要取得所有国家的资料。

作者在同一个 controller 中加入了另外一个 endpoint。

```
@RestController
public class CountryController {

    @GetMapping("/all")
    public List<Country> countries() {

        Country c1 = Country.of("France", 67);
        Country c2 = Country.of("Spain", 47);

        return List.of(c1, c2);
    }
}
```

这次我们返回的是：

```
List<Country>
```

当 client 发送：

```
GET /all
```

收到的 response body 就会是：

```
[
    {
        "name": "France",
        "population": 67
    },
    {
        "name": "Spain",
        "population": 47
    }
]
```

Jackson 会自动将 Java collection 转换为 JSON array。

所以我们现在已经可以返回不同结构的数据了。

| Controller return type | Response body        |
| ---------------------- | -------------------- |
| `String`               | `Hello!`             |
| `Country`              | `{ ... }`            |
| `List<Country>`        | `[{ ... }, { ... }]` |

到这里，我们已经解决了第一个问题。

**如何控制 HTTP response body？**

直接从 `@RestController` 的 method 返回我们希望发送的数据即可。

但是我们还没有控制 HTTP status 和 headers。

------

### **10.3.2 Setting the response status and headers**

**为什么需要自己设置 HTTP status？**

回到刚才的例子。

```
@GetMapping("/france")
public Country france() {

    Country c = Country.of("France", 67);

    return c;
}
```

当这个 method 成功执行，Spring 默认会返回：

```
HTTP/1.1 200 OK
Content-Type: application/json

{
    "name": "France",
    "population": 67
}
```

通常情况下，Spring 会根据 request 的处理情况，自动设置一些常见的 HTTP status。

例如：

| HTTP status                 | 含义                            |
| --------------------------- | ------------------------------- |
| `200 OK`                    | Request 成功处理                |
| `404 Not Found`             | 找不到请求的 resource           |
| `500 Internal Server Error` | Server 发生未妥善处理的内部错误 |

但是 Spring 并不了解我们所有的 business logic。

举个例子。

假设我们正在开发三个不同的 endpoints。

| Endpoint          | 处理结果                     | 希望返回的 status |
| ----------------- | ---------------------------- | ----------------- |
| `GET /products/1` | 成功找到商品                 | `200 OK`          |
| `POST /products`  | 成功创建商品                 | `201 Created`     |
| `POST /reports`   | 已接受报告生成任务，稍后完成 | `202 Accepted`    |

虽然三个 controller method 都成功执行了，但是我们希望它们返回不同的 HTTP status。

Spring 无法单纯通过 method 有没有成功执行，就判断我们希望表达哪一种 business result。

所以我们需要一种方式，主动告诉 Spring 应该返回什么 HTTP status。

------

**引入 ResponseEntity**

Spring 提供了一个叫作 `ResponseEntity` 的 class。

```
ResponseEntity<T>
```

你可以将它理解为一个用来描述完整 HTTP response 的 Java object。

它允许我们同时指定：

- HTTP status
- HTTP headers
- HTTP body

为了方便理解，假设我们自己设计一个类似的 class，它的概念大致会是这样。

```
public class ResponseEntity<T> {

    private HttpStatus status;

    private HttpHeaders headers;

    private T body;
}
```

这是简化后的概念代码，并非 Spring 的实际源码。

这里的 `T` 就是你在 Java SE 学过的 Generics。

它代表 response body 的数据类型。

例如：

| Return type                     | Body 的数据类型 |
| ------------------------------- | --------------- |
| `ResponseEntity<String>`        | String          |
| `ResponseEntity<Country>`       | Country         |
| `ResponseEntity<List<Country>>` | List of Country |
| `ResponseEntity<Void>`          | 不需要 body     |

所以当你看到：

```
ResponseEntity<Country>
```

你可以理解成：

> 我要返回一个 HTTP response，而这个 response 的 body 包含一个 Country object 所表示的数据。

------

**使用 ResponseEntity**

作者在项目 `sq-ch10-ex4` 中修改了之前的代码。

```
@RestController
public class CountryController {

    @GetMapping("/france")
    public ResponseEntity<Country> france() {

        Country c = Country.of("France", 67);

        return ResponseEntity
                .status(HttpStatus.ACCEPTED)
                .header("continent", "Europe")
                .header("capital", "Paris")
                .header("favorite_food", "cheese and wine")
                .body(c);
    }
}
```

第一次看到这段代码可能会觉得有点长。

我们逐行来看。

**第一步：指定 HTTP status**

```
ResponseEntity
    .status(HttpStatus.ACCEPTED)
```

`HttpStatus` 是 Spring 提供的 enum，包含许多 HTTP status。

例如：

```
HttpStatus.OK                     // 200
HttpStatus.CREATED                // 201
HttpStatus.ACCEPTED               // 202
HttpStatus.BAD_REQUEST            // 400
HttpStatus.NOT_FOUND              // 404
HttpStatus.INTERNAL_SERVER_ERROR  // 500
```

所以：

```
.status(HttpStatus.ACCEPTED)
```

就是告诉 Spring：

```
HTTP/1.1 202 Accepted
```

这里有一点值得注意。

作者选择 `202 Accepted` 主要是为了展示如何修改 HTTP status。

在实际开发中，查询 France 的资料已经完成，通常使用 `200 OK` 更合理。`202 Accepted` 通常表示 server 已经接受 request，但处理尚未完成。

------

**第二步：添加 HTTP headers**

```
.header("continent", "Europe")
.header("capital", "Paris")
.header("favorite_food", "cheese and wine")
```

每一次调用 `.header()` 都是在添加 HTTP header。

例如：

```
.header("capital", "Paris")
```

对应：

```
capital: Paris
```

所以这三行最终会添加：

```
continent: Europe
capital: Paris
favorite_food: cheese and wine
```

作者这里同样是为了演示如何添加 custom headers。

实际设计 API 时，像 capital、continent 这种属于国家本身的资料，通常更适合放在 response body。

Headers 一般用来提供与 response 有关的额外信息，例如：

```
Content-Type: application/json
Cache-Control: no-cache
```

------

**第三步：指定 HTTP body**

```
.body(c);
```

这里指定我们要发送的实际数据。

Spring 仍然会通过之前介绍的 `HttpMessageConverter` 和 Jackson 将 Country object 转换成 JSON。

------

**最终得到的 HTTP response**

现在把整段代码放在一起。

```
return ResponseEntity
        .status(HttpStatus.ACCEPTED)
        .header("continent", "Europe")
        .header("capital", "Paris")
        .header("favorite_food", "cheese and wine")
        .body(c);
```

Client 最终收到的 HTTP response 大致如下。

```
HTTP/1.1 202 Accepted
Content-Type: application/json
continent: Europe
capital: Paris
favorite_food: cheese and wine

{
    "name": "France",
    "population": 67
}
```

你会发现 Java code 和 HTTP response 之间有非常直接的对应关系。

```mermaid
flowchart TD
    A["ResponseEntity"]

    A --> B[".status(...)"]
    A --> C[".header(...)"]
    A --> D[".body(c)"]

    B --> E["202 Accepted"]
    C --> F["capital: Paris"]
    D --> G["HttpMessageConverter"]

    G --> J["Jackson"]
    J --> H["JSON Body"]
```

如果你使用 Postman 测试，就可以在不同的位置查看这些信息。

- Status 区域查看 `202 Accepted`。
- Headers tab 查看添加的三个 headers。
- Body tab 查看 JSON 数据。

------

**为什么可以一直使用 `.xxx()`？**

你可能会好奇这个 Java syntax。

```
ResponseEntity
    .status(HttpStatus.ACCEPTED)
    .header("capital", "Paris")
    .body(c);
```

为什么调用一个 method 之后，还可以继续调用另一个 method？

这种写法称为 **Method Chaining**，这里结合了 Builder Pattern。

我们可以将它拆开来理解。

```
ResponseEntity.BodyBuilder builder =
        ResponseEntity.status(HttpStatus.ACCEPTED);
```

`status()` 会先返回一个 builder，让我们继续配置 response。

接着：

```
builder.header("capital", "Paris");
```

最后：

```
ResponseEntity<Country> response =
        builder.body(c);
```

然后：

```
return response;
```

所以原本那一连串的 method calls，本质上就是逐步构建一个 ResponseEntity object。

`.body(c)` 在这里完成构建，并返回最终的 `ResponseEntity<Country>`。

------

**直接返回 Object 和 ResponseEntity 有什么区别？**

这是这一小节最重要的地方。

**方式一：直接返回 Object**

```
@GetMapping("/france")
public Country france() {

    return Country.of("France", 67);
}
```

我们主要指定 body，其他部分使用默认处理方式。

**方式二：返回 ResponseEntity**

```
@GetMapping("/france")
public ResponseEntity<Country> france() {

    Country c = Country.of("France", 67);

    return ResponseEntity
            .status(HttpStatus.OK)
            .body(c);
}
```

我们可以明确指定整个 response 的内容。

上面的代码也可以简写成：

```
return ResponseEntity.ok(c);
```

这两种方式在这个例子中产生的 HTTP response 是一样的。

| 功能                              | `Country` | `ResponseEntity<Country>` |
| --------------------------------- | --------- | ------------------------- |
| 设置 body                         | ✅         | ✅                         |
| 自动转换 JSON                     | ✅         | ✅                         |
| 通过 return value 设置 status     | ❌         | ✅                         |
| 通过 return value 设置 headers    | ❌         | ✅                         |
| 根据不同执行结果动态构建 response | 有限      | ✅                         |

还有一个非常重要的细节。

当你返回：

```
ResponseEntity<Country>
```

Client 收到的 JSON **不会是**：

```
{
    "status": 200,
    "headers": {},
    "body": {
        "name": "France",
        "population": 67
    }
}
```

Spring MVC 认识 `ResponseEntity` 这个特殊的 return type，会分别读取它的 status、headers 和 body，并将它们放在 HTTP response 对应的位置。

只有其中的 body 才会在这个例子中转换成 JSON。

------

### **10.3.3 Managing exceptions at the endpoint level**

到目前为止，我们的例子都有一个共同特点。

所有的操作都成功执行了。

但是现实中的 application 并没有这么理想。

假设我们正在开发一个 payment system。

用户拥有 RM50，但是他尝试支付 RM100。

显然，我们无法完成这次 payment。

那么 backend 应该如何通知 frontend？

这就是本节最后一个需要解决的问题。

------

**定义 Business Exception**

作者首先定义了一个 custom exception。

```
public class NotEnoughMoneyException
        extends RuntimeException {

}
```

这个 exception 用来表示余额不足。

接下来，作者定义一个 `PaymentService`。

```
@Service
public class PaymentService {

    public PaymentDetails processPayment() {

        throw new NotEnoughMoneyException();
    }
}
```

你可能会觉得奇怪。

为什么这个 method 什么都没做，就直接 throw exception？

因为作者现在想要演示的是如何处理 exception，所以故意让每一次 payment 都失败。

这样我们就不需要先实现完整的 payment system。

如果是实际的 business logic，可能会类似这样：

```
if (balance < paymentAmount) {
    throw new NotEnoughMoneyException();
}
```

目前我们只需要知道，调用：

```
paymentService.processPayment();
```

可能有两种结果。

```mermaid
flowchart TD
    A["processPayment()"]
    B{"Enough money?"}

    A --> B

    B -->|Yes| C["Return PaymentDetails"]
    B -->|No| D["Throw NotEnoughMoneyException"]
```

------

**定义成功和失败时返回的数据**

当 payment 成功时，我们希望告诉 client 支付了多少钱。

所以作者定义：

```
public class PaymentDetails {

    private double amount;

    // Getters and setters
}
```

假设成功支付 RM100，response body 可以是：

```
{
    "amount": 100.0
}
```

但是当 payment 失败时，我们希望告诉 client 失败的原因。

因此，作者又定义了另外一个 class。

```
public class ErrorDetails {

    private String message;

    // Getters and setters
}
```

失败时返回：

```
{
    "message": "Not enough money to make the payment."
}
```

这里的 `PaymentDetails` 和 `ErrorDetails` 都承担着 DTO 的职责。

现在我们已经明确了 API 的需求。

| 情况           | HTTP status       | Response body 类型 |
| -------------- | ----------------- | ------------------ |
| Payment 被接受 | `202 Accepted`    | `PaymentDetails`   |
| 余额不足       | `400 Bad Request` | `ErrorDetails`     |

这里采用的是书中的 HTTP status 设计。

接下来的问题就是，如何使用 Java code 实现这两种不同的 HTTP response？

------

### **10.3.4 第一种解决方案：在 Controller 使用 try-catch**

既然我们在 Java SE 中已经学过 exception handling，那么最自然的想法就是使用 `try-catch`。

作者首先展示了这种方式。

```
@RestController
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(
            PaymentService paymentService) {

        this.paymentService = paymentService;
    }

    @PostMapping("/payment")
    public ResponseEntity<?> makePayment() {

        try {

            PaymentDetails paymentDetails =
                    paymentService.processPayment();

            return ResponseEntity
                    .status(HttpStatus.ACCEPTED)
                    .body(paymentDetails);

        } catch (NotEnoughMoneyException e) {

            ErrorDetails errorDetails =
                    new ErrorDetails();

            errorDetails.setMessage(
                    "Not enough money to make the payment."
            );

            return ResponseEntity
                    .badRequest()
                    .body(errorDetails);
        }
    }
}
```

这里的 constructor injection 你应该已经很熟悉了，我们直接关注 `makePayment()`。

------

**如果 Payment 成功**

首先执行：

```
PaymentDetails paymentDetails =
        paymentService.processPayment();
```

假设没有发生 exception，并成功取得 PaymentDetails object。

接下来就会执行：

```
return ResponseEntity
        .status(HttpStatus.ACCEPTED)
        .body(paymentDetails);
```

Client 收到：

```
HTTP/1.1 202 Accepted
Content-Type: application/json

{
    "amount": 100.0
}
```

------

**如果 Payment 失败**

假设执行：

```
paymentService.processPayment();
```

的时候发生：

```
throw new NotEnoughMoneyException();
```

Java 就会跳到对应的 catch block。

```
catch (NotEnoughMoneyException e) {

    ErrorDetails errorDetails =
            new ErrorDetails();

    errorDetails.setMessage(
            "Not enough money to make the payment."
    );

    return ResponseEntity
            .badRequest()
            .body(errorDetails);
}
```

这里的：

```
ResponseEntity.badRequest()
```

相当于：

```
ResponseEntity.status(HttpStatus.BAD_REQUEST)
```

所以 client 会收到：

```
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
    "message": "Not enough money to make the payment."
}
```

由于作者的 PaymentService 故意每一次都 throw exception，所以运行书中的项目时，你会一直得到这个 `400 Bad Request` response。

------

**为什么 Return Type 是 `ResponseEntity<?>`？**

这也是一个值得理解的 Java Generics 问题。

观察这个 method 的声明：

```
public ResponseEntity<?> makePayment()
```

为什么这里使用 `?`？

因为这个 method 可能返回两种不同的类型。

成功时：

```
ResponseEntity<PaymentDetails>
```

失败时：

```
ResponseEntity<ErrorDetails>
```

如果我们将 method 定义为：

```
public ResponseEntity<PaymentDetails> makePayment()
```

那么 catch block 返回的：

```
ResponseEntity<ErrorDetails>
```

就会产生 compilation error。

因此作者使用了 Java Generics 中的 **Unbounded Wildcard**。

```
ResponseEntity<?>
```

表示这里可以接受不同 body 类型的 ResponseEntity。

```mermaid
flowchart TD
    A["ResponseEntity&lt;?&gt;"]

    A --> B["Success"]
    A --> C["Failure"]

    B --> D["ResponseEntity&lt;PaymentDetails&gt;"]
    C --> E["ResponseEntity&lt;ErrorDetails&gt;"]

    D --> F["202 Accepted"]
    E --> G["400 Bad Request"]
```

到这里，我们已经成功解决了 exception handling 的问题。

但是作者并没有停下来，因为这个设计还有一个问题。

------

**当 Controller 越来越多时，会发生什么？**

假设我们现在的 application 有三个 endpoints。

```
@PostMapping("/payment")
public ResponseEntity<?> makePayment() {
    try {
        // Process payment
    } catch (NotEnoughMoneyException e) {
        // Return error response
    }
}
@PostMapping("/transfer")
public ResponseEntity<?> transferMoney() {
    try {
        // Transfer money
    } catch (NotEnoughMoneyException e) {
        // Return error response
    }
}
@PostMapping("/withdraw")
public ResponseEntity<?> withdrawMoney() {
    try {
        // Withdraw money
    } catch (NotEnoughMoneyException e) {
        // Return error response
    }
}
```

你有没有发现，我们正在不断重复同一段 exception handling logic？

```
catch (NotEnoughMoneyException e) {

    ErrorDetails errorDetails =
            new ErrorDetails();

    errorDetails.setMessage(
            "Not enough money to make the payment."
    );

    return ResponseEntity
            .badRequest()
            .body(errorDetails);
}
```

假设未来有 30 个 endpoints 都可能发生余额不足的情况。

那么我们可能需要重复编写 30 次类似的代码。

如果某一天我们想修改 error response 的格式，也可能需要修改 30 个地方。

除此之外，controller method 现在同时承担了两种职责：

1. 处理正常的 request flow。
2. 决定发生 exception 时如何构建 HTTP response。

这就让我们的代码变得越来越难以维护。

自然地，我们会想到：

**能不能将 exception handling logic 抽离出来，统一放在一个地方管理？**

Spring 提供了这样的解决方案。

------

### **10.3.5 第二种解决方案：REST Controller Advice**

**先将 Controller 简化**

作者首先将原本的 `try-catch` 移除。

```
@RestController
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(
            PaymentService paymentService) {

        this.paymentService = paymentService;
    }

    @PostMapping("/payment")
    public ResponseEntity<PaymentDetails> makePayment() {

        PaymentDetails paymentDetails =
                paymentService.processPayment();

        return ResponseEntity
                .status(HttpStatus.ACCEPTED)
                .body(paymentDetails);
    }
}
```

现在代码清晰了很多。

Controller 只需要关心正常情况下应该做什么。

而且，因为它现在只负责返回 `PaymentDetails`，所以 return type 也可以从：

```
ResponseEntity<?>
```

变回：

```
ResponseEntity<PaymentDetails>
```

但是，如果发生了 exception 怎么办？

这就需要引入一个新的 component。

------

**创建 ExceptionControllerAdvice**

```
@RestControllerAdvice
public class ExceptionControllerAdvice {

    @ExceptionHandler(NotEnoughMoneyException.class)
    public ResponseEntity<ErrorDetails>
            exceptionNotEnoughMoneyHandler() {

        ErrorDetails errorDetails =
                new ErrorDetails();

        errorDetails.setMessage(
                "Not enough money to make the payment."
        );

        return ResponseEntity
                .badRequest()
                .body(errorDetails);
    }
}
```

你会发现，原本 catch block 中的代码，基本上只是被移动到了另外一个 class。

真正让这一切能够运作的是两个新的 annotations。

```
@RestControllerAdvice
```

以及：

```
@ExceptionHandler
```

我们分别理解它们。

------

**什么是 @RestControllerAdvice？**

```
@RestControllerAdvice
public class ExceptionControllerAdvice {
}
```

这个 annotation 告诉 Spring MVC，这个 class 提供可以应用于多个 controllers 的共用处理逻辑。

在本节中，它的职责就是集中处理 controller 执行过程中抛出的 exceptions。

你可以将它理解为我们为多个 REST controllers 设置了一个统一的 exception handling component。

事实上：

```
@RestControllerAdvice
```

组合了：

```
@ControllerAdvice
@ResponseBody
```

这和你上一节学过的 `@RestController` 非常相似。

| Annotation              | 组合                                  |
| ----------------------- | ------------------------------------- |
| `@RestController`       | `@Controller` + `@ResponseBody`       |
| `@RestControllerAdvice` | `@ControllerAdvice` + `@ResponseBody` |

因此，advice 中的 exception handler 也能够直接返回需要写入 HTTP response body 的数据。

------

**什么是 @ExceptionHandler？**

现在 Spring 已经知道这个 class 提供共用处理逻辑。

但是，Spring 怎么知道发生哪一种 exception 时，应该执行哪一个 method？

这就是 `@ExceptionHandler` 的职责。

```
@ExceptionHandler(NotEnoughMoneyException.class)
```

这行 annotation 在告诉 Spring MVC：

> 当 controller 执行过程中抛出 NotEnoughMoneyException，而且没有在原来的执行路径中被处理时，就可以使用这个 method 来处理它。

例如：

```
@ExceptionHandler(NotEnoughMoneyException.class)
public ResponseEntity<ErrorDetails> handle() {

    // Build error response
}
```

这里 method 的名字并不重要。

你可以叫它：

```
handle()
```

也可以叫：

```
handleNotEnoughMoney()
```

Spring 主要根据 annotation 声明的 exception 类型来匹配对应的 handler。

你可以联系之前学过的 request mapping 来理解。

```
@GetMapping("/france")
```

建立 URL、HTTP method 与 controller method 之间的对应关系。

```
@ExceptionHandler(NotEnoughMoneyException.class)
```

建立 exception type 与 handler method 之间的对应关系。

| Annotation          | 根据什么寻找 method？    |
| ------------------- | ------------------------ |
| `@GetMapping`       | HTTP GET request 和 URL  |
| `@PostMapping`      | HTTP POST request 和 URL |
| `@ExceptionHandler` | Exception type           |

------

### **10.3.6 Spring 内部是怎样处理 Exception 的？**

这是我认为本节最值得理解的部分。

现在我们的代码中已经完全没有 `try-catch` 了。

```
@PostMapping("/payment")
public ResponseEntity<PaymentDetails> makePayment() {

    PaymentDetails paymentDetails =
            paymentService.processPayment();

    return ResponseEntity
            .status(HttpStatus.ACCEPTED)
            .body(paymentDetails);
}
```

那么究竟是谁捕获了 exception？

还记得 `DispatcherServlet` 吗？

Controller method 是由 Spring MVC 负责调用的。

当 controller method 抛出一个没有被处理的 exception 时，这个 exception 就会沿着 Java method call stack 向上传递，回到 Spring MVC 的处理流程。

Spring MVC 有专门的 exception resolution mechanism，负责寻找合适的 exception handler。

我们用完整流程来看。

**正常情况下**

```mermaid
sequenceDiagram
    participant C as Client
    participant D as DispatcherServlet
    participant P as PaymentController
    participant S as PaymentService

    C->>D: POST /payment
    D->>P: makePayment()
    P->>S: processPayment()

    S-->>P: PaymentDetails
    P-->>D: ResponseEntity with 202

    D-->>C: 202 Accepted + JSON
```

正常情况下：

1. Client 发送 HTTP request。
2. Spring MVC 调用 `makePayment()`。
3. Controller 调用 `processPayment()`。
4. Service 返回 `PaymentDetails`。
5. Controller 构建 ResponseEntity。
6. Spring MVC 将 HTTP response 发送给 client。

整个过程都不需要执行 exception handler。

------

**发生 Exception 的情况下**

```mermaid
sequenceDiagram
    participant C as Client
    participant D as DispatcherServlet
    participant P as PaymentController
    participant S as PaymentService
    participant A as ExceptionControllerAdvice

    C->>D: POST /payment
    D->>P: makePayment()
    P->>S: processPayment()

    S-->>P: Throw NotEnoughMoneyException
    P-->>D: Exception propagates

    D->>D: Find matching exception handler
    D->>A: exceptionNotEnoughMoneyHandler()

    A-->>D: ResponseEntity with 400
    D-->>C: 400 Bad Request + JSON
```

我们一步一步来看。

**Step 1：Controller 调用 Service**

```
PaymentDetails paymentDetails =
        paymentService.processPayment();
```

**Step 2：Service 抛出 Exception**

```
throw new NotEnoughMoneyException();
```

**Step 3：Exception 向上传递**

因为 PaymentController 没有使用 `try-catch`，所以当前 method 的正常执行流程会中断。

下面这段代码不会被执行。

```
return ResponseEntity
        .status(HttpStatus.ACCEPTED)
        .body(paymentDetails);
```

Exception 会继续向上传递给 Spring MVC。

**Step 4：Spring MVC 寻找匹配的 Handler**

Spring MVC 发现我们已经定义了：

```
@ExceptionHandler(NotEnoughMoneyException.class)
```

于是调用对应的 exception handler method。

**Step 5：Handler 构建 Error Response**

```
return ResponseEntity
        .badRequest()
        .body(errorDetails);
```

**Step 6：Spring MVC 返回 HTTP Response**

```
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
    "message": "Not enough money to make the payment."
}
```

整个过程完成。

这里有一个非常重要的理解。

**Exception handler 接管了这一次 HTTP response 的构建工作。**

它处理完 exception 后，不会再回到 `makePayment()` 原本发生 exception 的位置继续执行。

------

### **10.3.7 Exception Handler 能取得原本的 Exception Object 吗？**

作者在 10.3.3 最后还有一个补充说明。

有时候我们需要读取 exception 本身携带的信息。

例如：

```
public class NotEnoughMoneyException
        extends RuntimeException {

    public NotEnoughMoneyException(String message) {
        super(message);
    }
}
```

抛出 exception 时：

```
throw new NotEnoughMoneyException(
        "Insufficient account balance."
);
```

那么如何在 exception handler 中取得这个 message？

我们只需要在 method parameter 中声明对应的 exception 类型。

```
@ExceptionHandler(NotEnoughMoneyException.class)
public ResponseEntity<ErrorDetails> handle(
        NotEnoughMoneyException e) {

    ErrorDetails errorDetails = new ErrorDetails();

    errorDetails.setMessage(e.getMessage());

    return ResponseEntity
            .badRequest()
            .body(errorDetails);
}
```

Spring MVC 会自动将发生的 exception object 传入这个 method。

所以我们就能够使用：

```
e.getMessage();
```

取得其中的信息。

这和原本 Java 的：

```
catch (NotEnoughMoneyException e)
```

非常相似。

实际开发时，要确保返回给 client 的 message 是适合公开的 business message，避免直接暴露内部错误细节。

------

### **10.3.8 为什么 Controller Advice 能改善代码设计？**

这里可以联系回 Chapter 4 学过的 **Separation of Responsibilities**。

每一个 object 应该拥有清晰的职责。

现在我们的 application 可以分成三个主要角色。

```mermaid
flowchart TD
    A["Client"]
    B["Spring MVC"]
    C["PaymentController"]
    D["PaymentService"]
    E["ExceptionControllerAdvice"]
    F["Success Response"]
    G["Error Response"]

    A -->|"HTTP Request"| B
    B --> C
    C --> D

    D -->|"PaymentDetails"| C
    C -->|"Success ResponseEntity"| B

    D -->|"Exception propagates via Controller"| B
    B -->|"Resolve Exception"| E
    E -->|"Error ResponseEntity"| B

    B -->|"202 Accepted"| F
    B -->|"400 Bad Request"| G

    F --> A
    G --> A
```

| Component                   | Responsibility                                       |
| --------------------------- | ---------------------------------------------------- |
| `PaymentService`            | 执行 payment business logic，判断余额是否足够        |
| `PaymentController`         | 接收 HTTP request，调用 service，构建正常的 response |
| `ExceptionControllerAdvice` | 将特定 exception 转换成适当的 HTTP error response    |

`PaymentService` 只需要知道余额不足时应该：

```
throw new NotEnoughMoneyException();
```

它不需要知道 HTTP status 应该是 `400`，也不需要知道 frontend 需要什么 JSON 格式。

而 `ExceptionControllerAdvice` 则负责决定：

```
NotEnoughMoneyException → 400 Bad Request
```

未来如果我们想修改 error response 的格式，就可以集中修改对应的 handler。

另外，虽然这里也出现了 Advice 这个名称，但它和 Chapter 6 学习的 Spring AOP Advice 在实现机制上有所区别。这里依靠的是 Spring MVC 的 exception handling mechanism，不需要我们创建 `@Aspect` 或编写 pointcut。

------

### **10.3.9 整个 10.3 的知识总结**

回顾这一节，其实作者是在不断增加需求，然后引入相应的解决方案。

**第一阶段：返回简单文字**

```
@GetMapping("/hello")
public String hello() {
    return "Hello!";
}
```

我们能够返回简单的 String。

**第二阶段：返回结构化数据**

```
@GetMapping("/france")
public Country france() {
    return Country.of("France", 67);
}
```

Spring MVC 使用 Jackson 等 components 自动完成 JSON serialization。

**第三阶段：控制整个 HTTP response**

```
@GetMapping("/france")
public ResponseEntity<Country> france() {

    Country c = Country.of("France", 67);

    return ResponseEntity
            .status(HttpStatus.OK)
            .header("capital", "Paris")
            .body(c);
}
```

使用 `ResponseEntity` 控制 status、headers 和 body。

**第四阶段：统一管理异常情况**

```
@RestControllerAdvice
public class ExceptionControllerAdvice {

    @ExceptionHandler(NotEnoughMoneyException.class)
    public ResponseEntity<String> handle() {

        return ResponseEntity
                .badRequest()
                .body("Not enough money.");
    }
}
```

将 exception handling logic 从 controller 中抽离出来，统一管理。

------

**本节核心概念**

| 概念                    | 解决什么问题？                                    |
| ----------------------- | ------------------------------------------------- |
| DTO                     | 定义应用之间需要传输的数据结构                    |
| Serialization           | 如何将 Java object 转换成可传输的数据格式         |
| Jackson                 | 如何实现 Java object 与 JSON 之间的转换           |
| `HttpMessageConverter`  | 如何在 Spring MVC 中处理 HTTP message body 的转换 |
| `ResponseEntity<T>`     | 如何控制完整的 HTTP response                      |
| `HttpStatus`            | 如何表示不同的 HTTP status                        |
| `@RestControllerAdvice` | 如何集中管理多个 controllers 的共用处理逻辑       |
| `@ExceptionHandler`     | 如何指定某种 exception 对应的处理方法             |

最后，如果你只记住这一节的一条主线，那就是：

**Controller 可以通过返回 Java object 来决定 client 收到什么数据，通过 ResponseEntity 决定 client 收到怎样的 HTTP response，再通过 @RestControllerAdvice 和 @ExceptionHandler 决定发生 exception 时 client 收到怎样的 HTTP response。**

到目前为止，我们已经学会了如何将数据从 server 发送给 client。

下一节 **10.4 Using a request body to get data from the client**，作者就会开始介绍反方向的数据传输，也就是如何将 client 发送过来的 JSON 转换成 Java object。

## **10.4 Using a request body to get data from the client**

在上一节 10.3，我们学习了如何通过 `ResponseEntity` 控制 HTTP response，包括 HTTP status、response headers 和 response body。

现在我们反过来思考一个问题。

假设你正在开发一个银行系统，用户在手机上输入转账金额 RM1000，然后点击 Confirm。

这时候，手机上的 application 应该如何将这笔转账的数据发送给 backend？而 Spring 又是如何接收这些数据的？

这就是 10.4 要解决的问题。

------

### **10.4.1 回顾之前学习过的数据传递方式**

在 Chapter 8，我们已经学习了两种从 client 获取数据的方式。

**Request Parameters**

假设 client 发送以下 HTTP request。

```
GET /products?name=iphone&price=3000 HTTP/1.1
```

我们可以使用 `@RequestParam` 获取数据。

```
@GetMapping("/products")
public String getProducts(
        @RequestParam String name,
        @RequestParam double price) {

    return name + " " + price;
}
```

Spring 会自动将 URL 中的数据赋值给对应的 method parameters。

```
name = "iphone";
price = 3000;
```

**Path Variables**

假设 client 想获取 ID 为 10 的 product。

```
GET /products/10 HTTP/1.1
```

我们可以使用 `@PathVariable`。

```
@GetMapping("/products/{id}")
public String getProduct(@PathVariable int id) {

    return "Product ID: " + id;
}
```

Spring 同样会自动获取数据。

```
id = 10;
```

由于 REST endpoints 和之前学习的 web pages 都建立在同一个 Spring MVC mechanism 上，因此之前学习的 `@RequestParam` 和 `@PathVariable` 依然可以使用。

但是，现在我们遇到了一个新的需求。

------

### **10.4.2 为什么我们需要 Request Body？**

假设我们正在开发一个用户注册功能。

用户需要提交以下资料。

```
{
    "username": "zhengwei",
    "email": "zhengwei@example.com",
    "age": 22,
    "phone": "0123456789",
    "address": "Kuala Lumpur",
    "country": "Malaysia"
}
```

如果我们继续使用 URL 中的 request parameters，那么 URL 就会变成这样。

```
POST /register?username=zhengwei&email=zhengwei@example.com&age=22&phone=0123456789&address=Kuala%20Lumpur&country=Malaysia
```

虽然技术上可以实现，但是随着数据越来越多，URL 会变得越来越长。

如果我们还需要发送 nested objects 呢？

```
{
    "username": "zhengwei",
    "address": {
        "city": "Kuala Lumpur",
        "postcode": "50000",
        "country": "Malaysia"
    },
    "interests": [
        "Java",
        "Spring",
        "Networking"
    ]
}
```

这时候，使用 URL 来表达这些数据就会非常麻烦。

好在 HTTP 本身已经提供了一个可以携带数据的地方。

这个地方就叫作 **Request Body**。

书中的作者建议，当需要发送的数据超过 50–100 个 characters 时，就可以考虑使用 request body。

这是作者的个人建议，并非 HTTP 的强制规定。实际开发中，即使只有一个 field，也完全可以使用 request body。

------

### **10.4.3 Request Body 到底在哪里？**

我们先暂时离开 Spring，回到 HTTP 本身。

假设 client 需要向 server 发送一笔金额为 1000 的 payment。

一个简化的 HTTP request 如下。

```
POST /payment HTTP/1.1
Host: localhost:8080
Content-Type: application/json
Content-Length: 16

{"amount": 1000}
```

我们可以将这个 HTTP request 拆分成三个部分来理解。

| 部分            | 内容                                | 作用                        |
| --------------- | ----------------------------------- | --------------------------- |
| Request Line    | `POST /payment HTTP/1.1`            | 告诉 server 要执行什么操作  |
| Request Headers | `Content-Type: application/json` 等 | 描述这个 request 的相关信息 |
| Request Body    | `{"amount": 1000}`                  | 携带实际需要发送的数据      |

注意，headers 和 body 之间有一个空行，用来区分这两个部分。

```mermaid
flowchart TD
    A["HTTP/1.1 Request"]
    A --> B["Request Line"]
    A --> C["Request Headers"]
    A --> D["Request Body"]

    B --> E["POST /payment HTTP/1.1"]
    C --> F["Content-Type: application/json"]
    D --> G["JSON payment data"]

    style D fill:#d5f5e3,stroke:#27ae60,color:#000
    style G fill:#d5f5e3,stroke:#27ae60,color:#000
```

这里有一个非常重要的 header。

```
Content-Type: application/json
```

它告诉 server：

> 我发送给你的 request body 使用 JSON 格式，请按照 JSON 的方式来理解这些数据。

HTTP request body 本身可以携带不同格式的数据。

| Content-Type                        | Body 中的数据          |
| ----------------------------------- | ---------------------- |
| `application/json`                  | JSON                   |
| `application/xml`                   | XML                    |
| `text/plain`                        | Plain text             |
| `application/x-www-form-urlencoded` | Form data              |
| `multipart/form-data`               | Files 和其他 form data |

在这一节中，我们主要关注 JSON。

------

### **10.4.4 Spring 如何获取 Request Body？**

现在回到书中的例子，project `sq-ch10-ex7`。

假设我们要实现一个 REST endpoint。

| 项目            | 内容                       |
| --------------- | -------------------------- |
| HTTP method     | POST                       |
| Path            | `/payment`                 |
| Request body    | Payment details            |
| 功能            | 将收到的金额打印到 console |
| Response status | 202 Accepted               |
| Response body   | 收到的 payment details     |

我们一步一步实现它。

**Step 1：定义一个 Java class**

首先，我们需要一个 Java object 来储存 client 发送过来的数据。

为了方便理解，我们可以将 `PaymentDetails` 简化成以下形式。

```
public class PaymentDetails {

    private double amount;

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }
}
```

假设 client 发送以下 JSON。

```
{
    "amount": 1000
}
```

我们希望 Spring 最终能够帮我们得到一个 Java object，其效果相当于执行了以下代码。

```
PaymentDetails paymentDetails = new PaymentDetails();

paymentDetails.setAmount(1000);
```

这样，我们就可以在 Java 中直接操作这些数据。

```
paymentDetails.getAmount();
```

现在的问题是，如何让 Spring 帮我们完成这个过程？

**Step 2：使用 `@RequestBody`**

我们先实现一个最简单的 controller。

```
@RestController
public class PaymentController {

    @PostMapping("/payment")
    public void makePayment(
            @RequestBody PaymentDetails paymentDetails) {

        System.out.println(paymentDetails.getAmount());
    }
}
```

这一节最重要的就是这一行。

```
@RequestBody PaymentDetails paymentDetails
```

我们将它拆开来看。

| 部分             | 作用                                      |
| ---------------- | ----------------------------------------- |
| `@RequestBody`   | 告诉 Spring 从 HTTP request body 获取数据 |
| `PaymentDetails` | 告诉 Spring 要将数据转换成什么 Java type  |
| `paymentDetails` | 接收转换完成的 Java object 的 parameter   |

换句话说，当我们写下：

```
@RequestBody PaymentDetails paymentDetails
```

我们实际上是在告诉 Spring：

> 请读取 HTTP request body 中的数据，将它转换成一个 PaymentDetails object，然后作为 argument 传递给我的 method。

我们自己不需要手动读取 HTTP request，也不需要手动解析 JSON。

Spring 会帮我们完成。

------

### **10.4.5 Spring 内部是如何完成这个转换的？**

这里值得深入理解一下，因为它和上一节学习的 response body 有非常密切的关系。

假设 client 发送：

```
POST /payment HTTP/1.1
Content-Type: application/json

{
    "amount": 1000
}
```

Spring 需要经过以下几个步骤。

**Step 1：找到对应的 Controller Method**

HTTP request 到达 Tomcat，经过 `DispatcherServlet`，Spring MVC 找到对应的 controller method。

```
@PostMapping("/payment")
public void makePayment(
        @RequestBody PaymentDetails paymentDetails)
```

但是 Spring 现在还不能直接调用这个 method。

为什么？

因为调用一个 Java method 时，我们必须先准备好它所需要的 arguments。

```
makePayment(???);
```

这个 method 需要一个 `PaymentDetails` object，而目前收到的是 JSON 数据。

因此 Spring 需要先进行转换。

**Step 2：检查 `@RequestBody`**

Spring MVC 发现这个 parameter 使用了：

```
@RequestBody
```

于是它知道需要从 HTTP request body 中获取数据。

接下来，Spring 有两个重要信息。

| 信息                             | 来源                             |
| -------------------------------- | -------------------------------- |
| 输入的数据格式是 JSON            | `Content-Type: application/json` |
| 目标 Java type 是 PaymentDetails | Method parameter 的 type         |

有了这两个信息，Spring 就可以选择合适的 `HttpMessageConverter`。

**Step 3：将 JSON 转换成 Java Object**

还记得之前学习过的 `HttpMessageConverter` 吗？

它负责在 HTTP message body 和 Java object 之间进行转换。

在书中使用的 Spring Boot 环境下，处理 JSON 的 converter 是 `MappingJackson2HttpMessageConverter`，它会使用 Jackson 来完成实际的 JSON 转换。

Jackson 是一个 Java library，主要负责处理 JSON 和 Java object 之间的转换。

它读取以下 JSON。

```
{
    "amount": 1000
}
```

然后根据 `PaymentDetails` 的定义，完成相当于以下操作的工作。

```
PaymentDetails paymentDetails = new PaymentDetails();

paymentDetails.setAmount(1000);
```

这个将 JSON 转换成 Java object 的过程叫作 **Deserialization**。

**Step 4：调用 Controller Method**

现在 Spring 已经准备好了所需要的 argument。

于是它终于可以调用：

```
makePayment(paymentDetails);
```

进入我们的 method 后：

```
System.out.println(paymentDetails.getAmount());
```

Console 就会打印：

```
1000.0
```

整个过程如下。

```mermaid
flowchart TD
    A["Client"]
    B["HTTP POST /payment"]
    C["Tomcat"]
    D["DispatcherServlet"]
    E["找到 makePayment method"]
    F["发现 @RequestBody"]
    G["HttpMessageConverter"]
    H["Jackson"]
    I["PaymentDetails object"]
    J["调用 makePayment(paymentDetails)"]
    K["打印 amount"]

    A --> B --> C --> D --> E --> F
    F --> G --> H
    H -->|"Deserialization"| I
    I --> J --> K

    style F fill:#fcf3cf,stroke:#d4ac0d,color:#000
    style G fill:#d6eaf8,stroke:#2980b9,color:#000
    style H fill:#d6eaf8,stroke:#2980b9,color:#000
    style I fill:#d5f5e3,stroke:#27ae60,color:#000
```

**一个非常重要的理解是，在你的 controller method 开始执行之前，Spring 就已经完成了 JSON 的转换。**

因此你在 controller 内部操作的已经是一个普通的 Java object。

------

### **10.4.6 理解书中的完整代码（Listing 10.11）**

现在我们已经理解了 `@RequestBody`，就可以来看书中第 242 页的完整例子了。

```
@RestController
public class PaymentController {

    private static Logger logger =
        Logger.getLogger(PaymentController.class.getName());

    @PostMapping("/payment")
    public ResponseEntity<PaymentDetails> makePayment(
            @RequestBody PaymentDetails paymentDetails) {

        logger.info("Received payment " +
                paymentDetails.getAmount());

        return ResponseEntity
                .status(HttpStatus.ACCEPTED)
                .body(paymentDetails);
    }
}
```

其实这段代码结合了 Chapter 10 目前所学习的几个知识点。

**`@RestController`**

```
@RestController
public class PaymentController
```

在 10.2 中，我们学习过：

```
@RestController
```

相当于组合了：

```
@Controller
@ResponseBody
```

表示这是一个 controller，并且它的 handler methods 默认直接向 response body 返回数据。

**`@PostMapping`**

```
@PostMapping("/payment")
```

表示这个 method 负责处理：

```
POST /payment
```

**`@RequestBody`**

```
@RequestBody PaymentDetails paymentDetails
```

将 client 发送的 JSON 数据转换成 `PaymentDetails` object。

**Logger**

```
logger.info("Received payment " +
        paymentDetails.getAmount());
```

将接收到的金额记录在 server 的 console 中。

例如：

```
INFO: Received payment 1000.0
```

这个例子主要是为了演示如何接收数据，所以没有真正执行转账操作。

**`ResponseEntity`**

```
return ResponseEntity
        .status(HttpStatus.ACCEPTED)
        .body(paymentDetails);
```

这是我们在 10.3 学习过的内容。

我们在这里设置了两个东西。

| Method                         | 作用                                        |
| ------------------------------ | ------------------------------------------- |
| `.status(HttpStatus.ACCEPTED)` | 设置 HTTP status 为 202                     |
| `.body(paymentDetails)`        | 将 PaymentDetails object 放入 response body |

`202 Accepted` 表示 server 已经接受这个 request，但相关处理可能尚未完成。

最终 client 会收到类似以下的 HTTP response。

```
HTTP/1.1 202 Accepted
Content-Type: application/json

{
    "amount": 1000
}
```

你可能会发现一个有趣的现象。

Client 发送了一个 JSON，最后 server 又返回了一个 JSON。

但是在整个 controller method 中，我们完全没有写任何处理 JSON 的代码。

这是因为 Spring 帮我们完成了两个方向的转换。

------

### **10.4.7 将 10.3 和 10.4 联系起来理解**

这是我认为这一节最值得你建立起来的整体概念。

我们先将书中的代码简化一下。

```
@PostMapping("/payment")
public ResponseEntity<PaymentDetails> makePayment(
        @RequestBody PaymentDetails paymentDetails) {

    return ResponseEntity
            .status(HttpStatus.ACCEPTED)
            .body(paymentDetails);
}
```

整个过程中发生了两次数据转换。

**第一次转换：接收 Request**

```
{
    "amount": 1000
}
```

转换成 Java object。

```
PaymentDetails paymentDetails
```

这个过程叫作 **Deserialization**。

**第二次转换：返回 Response**

```
.body(paymentDetails)
```

Java object 又被转换成 JSON。

```
{
    "amount": 1000
}
```

这个过程叫作 **Serialization**。

```mermaid
flowchart TD
    A["Client"]
    B["HTTP Request Body — JSON"]
    C["Read JSON<br/>HttpMessageConverter + Jackson"]
    D["PaymentDetails Java Object"]
    E["Controller Method"]
    F["PaymentDetails Java Object"]
    G["Write JSON<br/>HttpMessageConverter + Jackson"]
    H["HTTP Response Body — JSON"]
    I["Client"]

    A --> B
    B --> C
    C -->|"Deserialization"| D
    D -->|"@RequestBody"| E
    E -->|"ResponseEntity.body()"| F
    F --> G
    G -->|"Serialization"| H
    H --> I

    style B fill:#d6eaf8,stroke:#2980b9,color:#000
    style D fill:#d5f5e3,stroke:#27ae60,color:#000
    style E fill:#fcf3cf,stroke:#d4ac0d,color:#000
    style F fill:#d5f5e3,stroke:#27ae60,color:#000
    style H fill:#d6eaf8,stroke:#2980b9,color:#000
```

|              | Deserialization        | Serialization                      |
| ------------ | ---------------------- | ---------------------------------- |
| 方向         | Client → Server        | Server → Client                    |
| 转换         | JSON → Java object     | Java object → JSON                 |
| 相关机制     | `@RequestBody`         | `@ResponseBody` / `ResponseEntity` |
| 主要组件     | `HttpMessageConverter` | `HttpMessageConverter`             |
| JSON library | Jackson                | Jackson                            |

这也解释了为什么 Spring 将这个组件命名为 `HttpMessageConverter`。

无论是 HTTP request 还是 HTTP response，都属于 HTTP message，它可以负责两个方向的转换。

------

### **10.4.8 如果 Client 发送错误的数据会怎么样？**

假设我们的 Java class 定义如下。

```
public class PaymentDetails {

    private double amount;

    // getters and setters
}
```

正常情况下，client 应该发送：

```
{
    "amount": 1000
}
```

但是假设 client 发送了以下数据。

```
{
    "amount": "Hello World"
}
```

Spring 尝试将 `"Hello World"` 转换成 `double`，但这个转换显然无法完成。

在默认情况下，Spring MVC 会返回：

```
HTTP/1.1 400 Bad Request
```

同样，如果 client 发送的 JSON 格式本身有错误，例如缺少一个逗号：

```
{
    "amount": 1000
    "currency": "MYR"
}
```

也会导致转换失败。

```mermaid
flowchart TD
    A["收到 HTTP Request"]
    B["读取 Request Body"]
    C["尝试 Deserialization"]
    D{"转换成功？"}
    E["调用 Controller Method"]
    F["400 Bad Request"]

    A --> B --> C --> D
    D -->|"Yes"| E
    D -->|"No"| F

    style E fill:#d5f5e3,stroke:#27ae60,color:#000
    style F fill:#fadbd8,stroke:#c0392b,color:#000
```

这里有两个值得注意的细节。

**Controller method 会执行吗？**

假设我们在 method 的第一行添加一条打印语句。

```
@PostMapping("/payment")
public void makePayment(
        @RequestBody PaymentDetails paymentDetails) {

    System.out.println("Method executed!");
}
```

如果 JSON 转换失败，这行代码会不会执行？

**不会。**

因为 Spring 在准备 method arguments 的阶段就已经失败了。

这也是为什么有时候你在 IntelliJ 的 controller method 内设置了 breakpoint，但是发送 request 后，程序直接返回 400，完全没有进入 breakpoint。

**数据转换成功是否代表数据一定合理？**

假设 client 发送：

```
{
    "amount": -1000
}
```

Spring 会返回 400 吗？

单凭 `@RequestBody`，不会。

因为 `-1000` 完全可以转换成 `double`。

虽然这可能违反 payment 的业务规则，但 Jackson 并不知道转账金额必须大于零。

`@RequestBody` 负责读取和转换数据。至于数据是否符合业务要求，还需要额外的 validation。

------

### **10.4.9 如何使用 Postman 测试？**

对应书中的 Figure 10.11，第 243 页。

启动 Spring Boot application 后，打开 Postman。

**Step 1：设置 HTTP method 和 URL**

```
POST http://localhost:8080/payment
```

**Step 2：设置 Request Body**

依次选择：

- `Body`
- `raw`
- `JSON`

然后输入：

```
{
    "amount": 1000
}
```

当你选择 JSON 时，Postman 通常会自动添加：

```
Content-Type: application/json
```

**Step 3：点击 Send**

你应该可以在 IntelliJ console 看到类似以下的内容。

```
INFO: Received payment 1000.0
```

同时，Postman 会显示：

```
202 Accepted
{
    "amount": 1000
}
```

你也可以直接在 Mac 的 Terminal 中使用 cURL 测试。

```
curl -v -X POST http://localhost:8080/payment \
  -H "Content-Type: application/json" \
  -d '{"amount": 1000}'
```

| 参数      | 作用                          |
| --------- | ----------------------------- |
| `-v`      | 显示详细的 HTTP communication |
| `-X POST` | 指定 HTTP method              |
| `-H`      | 添加 HTTP header              |
| `-d`      | 指定 request body 中的数据    |

------

### **10.4.10 HTTP GET 可以使用 Request Body 吗？**

书中第 244 页特别讨论了这个问题。

我们平时看见的 GET request 通常是这样的。

```
GET /products?category=phone HTTP/1.1
```

而 POST request 通常是这样的。

```
POST /products HTTP/1.1
Content-Type: application/json

{
    "name": "iPhone",
    "price": 3000
}
```

因此很多初学者会自然地认为，GET 一定不能携带 request body。

实际上，HTTP message 的结构允许 GET 携带 body。

不过，这里需要补充一下书中出版之后的 HTTP specification。

目前的 RFC 9110 Section 9.3.1 明确说明，GET request body 没有普遍定义的 semantics，部分 implementation 可能会拒绝它。除非已经确认 server 明确支持特定用途，否则 client 不应该发送带有 body 的 GET request。[rfc-editor.org](https://www.rfc-editor.org/rfc/rfc9110.html?utm_source=chatgpt.com)

所以，在日常 backend development 中，你可以遵循以下习惯。

| HTTP Method | 是否通常使用 Request Body |
| ----------- | ------------------------- |
| GET         | ❌                         |
| POST        | ✅                         |
| PUT         | ✅                         |
| PATCH       | ✅                         |
| DELETE      | 通常不使用                |

现阶段，你只需要记住，设计普通的 GET endpoint 时，使用 request parameters 或 path variables 即可。

------

### **10.4.11 总结：三种从 Client 获取数据的方式**

学完这一节，你已经掌握了 Spring MVC 中三种非常常见的获取数据方式。

假设我们正在开发一个电商系统。

**`@PathVariable` —— 操作哪一个资源？**

```
GET /products/100
@GetMapping("/products/{id}")
public Product getProduct(@PathVariable int id) {
    // ...
}
```

获取 ID 为 100 的 product。

**`@RequestParam` —— 有什么查询条件？**

```
GET /products?category=phone&page=2
@GetMapping("/products")
public List<Product> getProducts(
        @RequestParam String category,
        @RequestParam int page) {
    // ...
}
```

查询 category 为 phone 的第二页 products。

**`@RequestBody` —— 需要提交什么数据？**

```
POST /products
Content-Type: application/json

{
    "name": "iPhone",
    "price": 3000,
    "stock": 100
}
@PostMapping("/products")
public Product createProduct(
        @RequestBody Product product) {
    // ...
}
```

提交一个新 product 的完整资料。

| Annotation      | 数据来源                      | 常见用途                         |
| --------------- | ----------------------------- | -------------------------------- |
| `@PathVariable` | URL path                      | Resource identification          |
| `@RequestParam` | Query string、form parameters | Filtering、searching、pagination |
| `@RequestBody`  | HTTP request body             | 提交结构化数据                   |

这三种 annotation 也可以同时出现在一个 controller method 中。

例如：

```
PUT /users/10?notify=true
Content-Type: application/json

{
    "username": "zhengwei",
    "age": 22
}
@PutMapping("/users/{id}")
public void updateUser(
        @PathVariable int id,
        @RequestParam boolean notify,
        @RequestBody User user) {

    // Update user
}
```

Spring 会分别从三个不同的地方获取数据。

```
id = 10;
notify = true;
user.getUsername(); // "zhengwei"
user.getAge();      // 22
```

------

### **10.4.12 Chapter 10 的整体知识结构**

至此，我们已经完成 Chapter 10 — Implementing REST services。

回头来看，这四个小节其实都在逐步解决同一个问题。

```mermaid
flowchart TD
    A["Chapter 10<br/>Implementing REST Services"]

    A --> B["10.1 为什么需要 REST Services？"]
    B --> C["让不同 Applications 交换数据"]

    C --> D["10.2 如何建立 REST Endpoint？"]
    D --> E["@RestController<br/>@ResponseBody"]

    E --> F["10.3 如何控制 HTTP Response？"]
    F --> G["ResponseEntity<br/>Status / Headers / Body"]
    F --> H["@RestControllerAdvice<br/>@ExceptionHandler"]

    G --> I["10.4 如何接收 Client 的数据？"]
    H --> I

    I --> J["@RequestBody"]

    style A fill:#d6eaf8,stroke:#2980b9,color:#000
    style J fill:#d5f5e3,stroke:#27ae60,color:#000
```

如果这一章只能让你记住一段代码，我会选择下面这一段。

```
@RestController
public class PaymentController {

    @PostMapping("/payment")
    public ResponseEntity<PaymentDetails> makePayment(
            @RequestBody PaymentDetails paymentDetails) {

        // Business logic

        return ResponseEntity
                .status(HttpStatus.ACCEPTED)
                .body(paymentDetails);
    }
}
```

当你能够看到这段代码，就在脑海中想象出一个 HTTP request 如何进入 Spring、JSON 如何变成 Java object、controller 如何处理数据，以及 Java object 如何再次变成 HTTP response body，那么你就已经掌握了这一章最核心的知识。

接下来 Chapter 11 — **Consuming REST endpoints** 会将我们的视角从 server 转移到 client。

Chapter 10 学习的是如何让别人调用我们提供的 REST endpoint。

Chapter 11 将会学习如何在自己的 Spring application 中调用别人提供的 REST endpoint。
