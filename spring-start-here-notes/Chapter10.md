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
