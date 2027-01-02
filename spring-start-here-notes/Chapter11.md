# Chapter 11 — Consuming REST endpoints

## **11.0 Introduction**

### **11.0.1 从 Chapter 10 说起**

在 Chapter 10，我们学习了如何使用 Spring MVC 实现 REST endpoints。

例如，我们实现了一个 Payment Service，提供一个 REST endpoint：

```
@RestController
public class PaymentController {

    @PostMapping("/payment")
    public Payment makePayment(@RequestBody Payment payment) {
        // Process payment
        return payment;
    }
}
```

然后，我们可以通过 Postman 发送一个 HTTP request：

```
POST /payment HTTP/1.1
Content-Type: application/json

{
    "amount": 1000
}
```

Spring application 接收到 request，执行相应的 business logic，然后返回 HTTP response。

```mermaid
flowchart LR
    A["Postman"] -->|"HTTP Request"| B["Spring Application"]
    B -->|"HTTP Response"| A
```

到目前为止，我们所编写的 Spring application 一直扮演着 **Server** 的角色。

它负责等待其他 application 发来 request，然后处理并返回 response。

但是，现在我们换一个角度思考。

**如果今天需要发送 HTTP request 的是我们的 Spring application 呢？**

这就是 Chapter 11 要解决的问题。

------

### **11.0.2 为什么一个 Backend 需要调用另一个 Backend？**

在之前的学习中，我们经常看到这样的 architecture：

```mermaid
flowchart LR
    A["Frontend"] -->|"HTTP Request"| B["Backend"]
    B -->|"HTTP Response"| A
```

这很容易让人产生一种印象，Frontend 负责发送 request，而 Backend 负责接收 request。

但实际上，一个系统的 Backend 可以由多个独立的 application 组成。

就拿你的 PasarPixel FYP 来说，你的 Backend 就包含了多个 service。

```mermaid
flowchart TD
    A["React Frontend"] --> B["Kong API Gateway"]

    subgraph Backend
        B --> C["Auth Service"]
        B --> D["Main API Service"]
        B --> E["Notification Service"]
        B --> F["Blockchain Service"]

        D -->|"HTTP Request"| C
        D -->|"HTTP Request"| F
    end
```

假设现在 Main API Service 需要向 Auth Service 确认某个 user 的 role。

由于它们是两个独立运行的 application，Main API Service 无法像调用自己 application 内部的普通 Java method 那样，直接调用 Auth Service 内部的 method。

它们需要一种 communication mechanism。

其中一种方式就是通过 REST endpoints 进行 communication。

```mermaid
sequenceDiagram
    participant F as Frontend
    participant M as Main API Service
    participant A as Auth Service

    F->>M: Request protected resource
    M->>A: Request user role
    A-->>M: Return user role
    M-->>F: Return resource
```

观察这里的 Main API Service。

| Communication                   | Main API Service 的角色 |
| ------------------------------- | ----------------------- |
| Frontend → Main API Service     | Server                  |
| Main API Service → Auth Service | Client                  |

你会发现，同一个 Spring application 可以同时扮演 Client 和 Server 的角色。

**Client 和 Server 是根据一次 communication 中双方所扮演的角色来决定的。**

这也是作者在 Figure 11.1 想表达的核心思想。

------

### **11.0.3 什么是 Consuming REST endpoints？**

现在我们就可以理解为什么这一章叫作 **Consuming REST endpoints**。

在 software development 中，经常会遇到两个词：

- **Expose**：将自己的 functionality 通过 endpoint 开放给其他 application 使用。
- **Consume**：调用其他 application 提供的 endpoint，使用它所提供的 functionality。

例如：

```mermaid
flowchart LR
    A["Order Service<br/>Consumes REST endpoint"]
    B["Payment Service<br/>Exposes REST endpoint"]

    A -->|"POST /payment"| B
    B -->|"Payment result"| A
```

Payment Service 提供付款功能，而 Order Service 使用这个付款功能。

因此，Chapter 10 和 Chapter 11 实际上是在学习同一次 communication 的两个不同角度。

|               | Chapter 10                  | Chapter 11               |
| ------------- | --------------------------- | ------------------------ |
| 主题          | Implementing REST endpoints | Consuming REST endpoints |
| 角色          | Server                      | Client                   |
| HTTP request  | 接收                        | 发送                     |
| HTTP response | 返回                        | 接收                     |
| 核心问题      | 如何让别人调用我的功能？    | 如何调用别人的功能？     |

之前我们使用 Postman 来调用自己编写的 REST endpoint。

现在，我们需要学习如何让 Java code 自动完成 Postman 所做的事情。

------

### **11.0.4 Spring 提供了哪些方式？**

为了让 Spring application 能够调用其他 application 的 REST endpoints，作者将在这一章介绍三种方式。

| Section | Tool                   | 目前需要知道的内容                                          |
| ------- | ---------------------- | ----------------------------------------------------------- |
| 11.1    | Spring Cloud OpenFeign | 使用起来比较简单，作者在本书中推荐用于新项目                |
| 11.2    | RestTemplate           | 从 Spring 3 就存在的工具，在许多现有项目中都能遇到          |
| 11.3    | WebClient              | 使用另一种名为 Reactive Programming 的 programming approach |

目前你只需要知道，这三个工具都可以用来发送 HTTP request 和接收 HTTP response。

至于它们如何工作、有什么区别、什么时候应该使用哪一个，我们留到对应的 section 再讨论。

**为什么作者还要教 RestTemplate？**

作者特别提到了一个很现实的问题。

按照本书出版时的背景，RestTemplate 已经进入 maintenance mode。

那么，为什么我们还需要学习它？

因为现实世界中存在大量已经使用 RestTemplate 的 Spring application。

假设一家公司有一个已经运行了五年的系统，里面有几百处使用 RestTemplate 的代码，而且目前一切运作正常。

公司未必愿意花费大量时间和人力，仅仅为了换成一个更新的工具。

对于一名 Spring developer 来说，你除了需要开发新系统，也需要能够阅读、理解和维护现有系统。

这就是作者仍然安排一个 section 来教授 RestTemplate 的原因。

------

### **11.0.5 本章将使用什么 Example？**

为了学习这三种方式，作者设计了一个非常简单的 Payment scenario。

假设你正在开发一个允许用户付款的 application，而实际的付款操作由另一个独立的 Payment Service 负责。

因此，我们需要两个 Spring Boot projects。

```mermaid
flowchart LR
    A["Postman"]
    B["Your Application<br/>Server for Postman<br/>Client for Payment Service"]
    C["Payment Service"]

    A -->|"POST /payment"| B
    B -->|"POST /payment"| C
    C -->|"Payment result"| B
    B -->|"Payment result"| A
```

| Project          | Responsibility                        |
| ---------------- | ------------------------------------- |
| Your Application | 调用 Payment Service 的 REST endpoint |
| Payment Service  | 提供 REST endpoint，处理 payment      |

Payment Service 会在整个 Chapter 11 中重复使用。

而 Your Application 则会分别使用 OpenFeign、RestTemplate 和 WebClient 来实现相同的功能。

这样设计的好处是，每次学习新的工具时，我们都在解决同一个问题，可以将注意力集中在工具本身。

------

### **11.0.6 先准备 Payment Service**

在正式进入 11.1 之前，作者先使用 Chapter 10 学过的知识，实现一个供我们调用的 REST endpoint。

Project 名称为 `sq-ch11-payments`。

**Step 1 — 添加 dependency**

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

这个 dependency 我们已经很熟悉了，它让我们能够使用 Spring MVC 来实现 web application。

**Step 2 — 创建 Payment class**

```
public class Payment {

    private String id;
    private double amount;

    // Getters and setters
}
```

这个 class 用来表示一次 payment。

| Field    | Purpose            |
| -------- | ------------------ |
| `id`     | 识别这一次 payment |
| `amount` | 付款金额           |

当 Client 发送 payment request 时，只需要提供 `amount`，而 `id` 将由 Payment Service 生成。

**Step 3 — 实现 REST endpoint**

以下是书中 Listing 11.1 的主要代码。

```
@RestController
public class PaymentsController {

    private static Logger logger =
        Logger.getLogger(PaymentsController.class.getName());

    @PostMapping("/payment")
    public ResponseEntity<Payment> createPayment(
            @RequestHeader String requestId,
            @RequestBody Payment payment) {

        logger.info("Received request with ID " + requestId
                + " ;Payment Amount: " + payment.getAmount());

        payment.setId(UUID.randomUUID().toString());

        return ResponseEntity
                .status(HttpStatus.OK)
                .header("requestId", requestId)
                .body(payment);
    }
}
```

这里用到的 Spring MVC 知识，我们在 Chapter 10 已经学过了。

我们简单走一次执行过程。

**① Client 发送 HTTP request**

```
POST /payment HTTP/1.1
Host: localhost:8080
Content-Type: application/json
requestId: abc-123

{
    "amount": 1000
}
```

注意，这一次 Client 需要提供两样东西。

- Request Header 中的 `requestId`
- Request Body 中的 payment data

**② Spring MVC 获取数据**

```
@RequestHeader String requestId,
@RequestBody Payment payment
```

Spring MVC 会帮助我们将 HTTP request 中的数据转换成 method parameters。

此时，可以想象成：

```
requestId = "abc-123";

payment.id = null;
payment.amount = 1000.0;
```

**③ Payment Service 生成 Payment ID**

```
payment.setId(UUID.randomUUID().toString());
```

作者在这里使用随机生成的 ID 来模拟一次成功的 payment。

为了让 example 保持简单，这里没有真正执行银行转账或者其他付款操作。

**④ 返回 HTTP response**

```
return ResponseEntity
        .status(HttpStatus.OK)
        .header("requestId", requestId)
        .body(payment);
```

Client 最终会收到类似这样的 HTTP response：

```
HTTP/1.1 200 OK
Content-Type: application/json
requestId: abc-123

{
    "id": "211499ab-1234-4567-8901-abcdef123456",
    "amount": 1000.0
}
```

这里注意区分两个 ID。

|                | `requestId`           | `payment.id`     |
| -------------- | --------------------- | ---------------- |
| 用途           | 识别一次 HTTP request | 识别一次 payment |
| 由谁生成       | 调用方                | Payment Service  |
| 在本例中的位置 | HTTP Header           | HTTP Body        |

至此，我们就已经准备好了一个可以被其他 application 调用的 REST endpoint。

启动这个 project 后，Tomcat 默认会运行在 port `8080`。

```
POST http://localhost:8080/payment
```

现在我们已经可以通过 Postman 或 cURL 来调用它了。

------

### **11.0.7 接下来我们要解决什么问题？**

目前，我们已经完成了下面图中的 Payment Service。

```mermaid
flowchart TD
    A["Postman"]
    B["Your Spring Application<br/>Server for Postman<br/>Client for Payment Service"]
    C["Payment Service<br/>localhost:8080"]

    A -->|"POST /payment"| B
    B -->|"如何使用 Java 发送 HTTP Request？"| C
    C -->|"如何接收 HTTP Response？"| B
    B -->|"Return result"| A

    style B fill:#fff2cc,stroke:#d6b656,color:#000
    style C fill:#d5e8d4,stroke:#82b366,color:#000
```

绿色部分是我们已经掌握的 Chapter 10 知识。

黄色部分就是 Chapter 11 的学习重点，特别是它如何主动调用 Payment Service。

接下来，我们将学习如何在 Spring application 中完成以下操作：

1. 构建 HTTP request。
2. 指定目标 URL 和 HTTP method。
3. 添加 Request Header 和 Request Body。
4. 将 request 发送给另一个 application。
5. 接收 HTTP response，并将返回的数据转换成 Java object。

而 11.1 将从第一种实现方式 **Spring Cloud OpenFeign** 开始。

------

### **11.0.8 总结**

整个 Chapter 11 的动机可以浓缩成一句话：

**Chapter 10 教我们如何编写一个可以被其他 application 调用的 Spring application，而 Chapter 11 教我们如何编写一个能够主动调用其他 application 的 Spring application。**

理解这一点，就已经足够进入 11.1 了。
