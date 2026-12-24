# Chapter 4 — The Spring context: Using abstractions

## **4.0 Introduction**

在进入 Chapter 4 之前，我们先回顾一下前面学过的东西，因为这一章其实是建立在前面两章之上的。

| Chapter   | 我们解决的问题                                            |
| --------- | --------------------------------------------------------- |
| Chapter 2 | 如何让 Spring 帮我们创建和管理 objects？                  |
| Chapter 3 | 如何让 Spring 帮我们建立 objects 之间的关系？             |
| Chapter 4 | 如何设计这些关系，让 application 更容易修改、维护和测试？ |

从这一章开始，作者会逐渐带我们接近真实企业项目中的代码设计。

------

### **4.0.1 为什么我们需要学习 Abstraction？**

还记得 Chapter 3 的 `Person` 和 `Parrot` 吗？

```
@Component
public class Person {

    private final Parrot parrot;

    @Autowired
    public Person(Parrot parrot) {
        this.parrot = parrot;
    }
}
@Component
public class Parrot {

    public void sayHello() {
        System.out.println("Hello!");
    }
}
```

Spring 会负责创建这两个 objects，并且将 `Parrot` inject 到 `Person` 里面。

```mermaid

flowchart TD
    A["Spring Context"]
    B["Person Bean"]
    C["Parrot Bean"]

    A -->|Creates| B
    A -->|Creates| C
    C -->|Injected into| B

```

我们已经成功实现了 Dependency Injection（DI）。

那么，既然 Spring 已经能够帮我们处理 dependencies 了，为什么还需要学习 Abstraction？

让我们换一个更加现实的场景。

------

### **4.0.2 假设你是一名 Java Backend Developer**

你现在正在开发一个电商平台。

老板给了你一个 requirement：

> 当用户成功下单之后，系统需要发送一封 Email 通知用户。

由于你已经学会了 Chapter 3 的知识，所以你很自然地写出了以下代码。

**EmailService.java**

```
@Component
public class EmailService {

    public void send(String message) {
        System.out.println("Sending email: " + message);
    }
}
```

**OrderService.java**

```
@Component
public class OrderService {

    private final EmailService emailService;

    @Autowired
    public OrderService(EmailService emailService) {
        this.emailService = emailService;
    }

    public void placeOrder() {

        System.out.println("Order created");

        emailService.send("Order successful!");
    }
}
```

整个 application 的运行过程非常简单。

```mermaid

flowchart TD
    A["User places an order"]
    B["OrderService"]
    C["Create order"]
    D["EmailService"]
    E["Send email"]

    A --> B
    B --> C
    C --> D
    D --> E

```

代码正常运行，Spring 也成功完成了 DI。

你很满意地提交了代码。

**一个月之后……**

老板突然告诉你：

> 我们发现很多用户都不看 Email。以后下单成功之后，改成发送 SMS 吧。

于是，你创建了一个新的 class。

```
@Component
public class SmsService {

    public void send(String message) {
        System.out.println("Sending SMS: " + message);
    }
}
```

但是现在，你发现自己还需要修改 `OrderService`。

```
@Component
public class OrderService {

    private final SmsService smsService;

    @Autowired
    public OrderService(SmsService smsService) {
        this.smsService = smsService;
    }

    public void placeOrder() {

        System.out.println("Order created");

        smsService.send("Order successful!");
    }
}
```

目前看起来好像没有什么大问题。

毕竟只需要修改一个 class。

但是，假设你的公司已经发展了五年，整个 application 有几百个 classes，而其中很多 classes 都需要发送通知。

```mermaid

flowchart TD
    A["OrderService"] --> F["EmailService"]
    B["PaymentService"] --> F
    C["RegistrationService"] --> F
    D["RefundService"] --> F
    E["DeliveryService"] --> F

    style F fill:#f8cecc,stroke:#b85450,color:#000

```

现在老板要求所有通知都改成 SMS。

你可能需要逐个修改这些 classes。

更麻烦的是，每次修改都可能引入新的 bugs。

半年之后，老板又决定使用 WhatsApp。

难道我们又要重新修改一次？

这就是作者在 Chapter 4 开头想要解决的问题。

------

### **4.0.3 问题的根源 — Coupling**

让我们仔细观察这行代码。

```
private final EmailService emailService;
```

这里其实隐藏着一个设计决定。

`OrderService` 明确知道自己需要的是 `EmailService`。

但是仔细想想，`OrderService` 真正关心的是什么？

它真正关心的是：

> 我已经成功创建了订单，请帮我通知用户。

至于用户是通过 Email、SMS，还是 WhatsApp 收到通知，其实并不属于 `OrderService` 应该关心的事情。

可是我们目前的设计，让 `OrderService` 直接依赖了一个具体的 implementation。

```mermaid

flowchart LR
    A["OrderService"] -->|Depends on| B["EmailService"]

    style B fill:#f8cecc,stroke:#b85450,color:#000

```

这种情况就涉及一个非常重要的 Software Engineering 概念。

**Coupling 是什么？**

**Coupling 描述的是不同 software components 之间相互依赖的程度。**

如果一个 component 发生变化，经常导致其他 components 也必须跟着修改，我们就可以说它们之间存在比较强的 Coupling。

也就是 **Tight Coupling**。

你可能会好奇：

> 等一下，我们在 Chapter 3 不是已经使用了 Dependency Injection 吗？为什么还会有 Tight Coupling？

这是理解这一章非常重要的地方。

**没有使用 DI**

```
public class OrderService {

    private EmailService emailService =
        new EmailService();
}
```

`OrderService` 需要知道：

- 自己需要 `EmailService`。
- 如何创建 `EmailService`。

**使用 DI 之后**

```
public class OrderService {

    private final EmailService emailService;

    public OrderService(EmailService emailService) {
        this.emailService = emailService;
    }
}
```

现在 Spring 帮我们解决了 object creation 的问题。

但是 `OrderService` 仍然明确依赖 `EmailService` 这个具体的 class。

如果需要换成一个独立的 `SmsService`，我们依然需要修改代码。

**DI 已经减少了一部分 Coupling，但它不会自动消除对具体 implementation 的依赖。**

这就是为什么我们还需要 Abstraction。

------

### **4.0.4 Abstraction 如何解决这个问题？**

现在，让我们重新思考一下 `OrderService` 的需求。

它需要的到底是什么？

它需要一个能够发送通知的 object。

那么，我们可以使用 Java 中早就学过的 `interface` 来描述这个需求。

```
public interface NotificationService {

    void send(String message);
}
```

这个 `interface` 表达了一个非常简单的要求。

> 任何想要成为 NotificationService 的 object，都必须具备发送通知的能力。

至于如何发送，则交给具体的 implementation 决定。

**EmailService**

```
public class EmailService
        implements NotificationService {

    @Override
    public void send(String message) {
        System.out.println("Sending email: " + message);
    }
}
```

**SmsService**

```
public class SmsService
        implements NotificationService {

    @Override
    public void send(String message) {
        System.out.println("Sending SMS: " + message);
    }
}
```

接下来，我们修改 `OrderService`。

```
public class OrderService {

    private final NotificationService notificationService;

    public OrderService(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    public void placeOrder() {

        System.out.println("Order created");

        notificationService.send("Order successful!");
    }
}
```

注意这里最重要的变化。

```
// Before
private final EmailService emailService;

// After
private final NotificationService notificationService;
```

现在，`OrderService` 只依赖一个 Abstraction。

```mermaid

flowchart TD
    A["OrderService"]
    B["NotificationService (interface)"]
    C["EmailService"]
    D["SmsService"]
    E["WhatsAppService"]

    A -->|Depends on| B
    C -.->|Implements| B
    D -.->|Implements| B
    E -.->|Implements| B

    style B fill:#d5e8d4,stroke:#82b366,color:#000

```

假设明天老板要求使用 WhatsApp。

我们只需要增加一个符合相同 interface 的 implementation，并调整注入哪个 object。

只要原有的 contract 仍然满足需求，`OrderService` 就完全不需要修改。

这就是作者在 Introduction 第一段提到的：

> We often use abstractions to decouple implementations.

这里的 **Decouple** 就是降低 implementations 之间的直接依赖，让它们可以相对独立地发生变化。

------

### **4.0.5 为什么作者特别强调 Maintainability 和 Testability？**

作者在第一段特别提到了使用 Abstraction 的两个好处。

- Maintainability
- Testability

第一个好处，我们刚才已经体验到了。

**Maintainability**

当通知方式发生变化时，我们可以将修改范围集中在相关的 implementation 和 configuration 上。

负责创建订单的代码可以保持不变。

这意味着未来维护 application 的 developer，需要理解和修改的代码范围更小，引入 bugs 的风险也会降低。

但是第二个好处可能没有那么直观。

**Testability**

假设现在你需要测试 `OrderService`。

```
orderService.placeOrder();
```

如果你的 `EmailService` 真的连接了 Email Server，那么每次执行测试，都可能真的发送一封 Email。

假设你一天运行了 100 次测试。

难道你的邮箱就要收到 100 封 Email？

更麻烦的是，如果 Email Server 暂时无法连接，即使你的订单逻辑完全正确，测试也可能失败。

可是你今天明明只是想测试下单功能。

有了 Abstraction 之后，我们可以创建一个专门用于测试的 implementation。

```
public class FakeNotificationService
        implements NotificationService {

    @Override
    public void send(String message) {
        System.out.println("Fake notification: " + message);
    }
}
```

然后在测试时这样做。

```
NotificationService notificationService =
    new FakeNotificationService();

OrderService orderService =
    new OrderService(notificationService);

orderService.placeOrder();
```

整个过程不需要连接任何真实的 Email Server，也不需要启动 Spring。

```mermaid

flowchart TD
    A["OrderService"]
    B["NotificationService"]
    C["EmailService"]
    D["FakeNotificationService"]
    E["Real Email Server"]
    F["Simulated notification"]

    A --> B
    B -->|Production| C
    B -->|Testing| D
    C --> E
    D --> F

    style B fill:#d5e8d4,stroke:#82b366,color:#000
    style D fill:#dae8fc,stroke:#6c8ebf,color:#000

```

这就是为什么 Abstraction 能够让 application 更容易测试。

我们可以轻松地替换实际的 dependency，从而独立测试自己真正关心的逻辑。

------

### **4.0.6 那么，Spring 在这里扮演什么角色？**

你可能已经注意到了，刚才介绍 Abstraction 时，我甚至没有使用任何 Spring annotation。

这是刻意的。

因为 Abstraction 本身就是 Java 和 Object-Oriented Programming 中的概念，即使没有 Spring，我们依然可以使用它。

例如：

```
NotificationService notificationService =
    new EmailService();

OrderService orderService =
    new OrderService(notificationService);
```

Java 本身的 Polymorphism 就允许我们这样做。

但是，当我们把这个设计交给 Spring 时，就会出现一些新的问题。

```
@Component
public class OrderService {

    private final NotificationService notificationService;

    @Autowired
    public OrderService(NotificationService notificationService) {
        this.notificationService = notificationService;
    }
}
```

以前，我们要求 Spring inject 一个具体的 class。

```
@Autowired
public OrderService(EmailService emailService)
```

现在，我们却要求 Spring inject 一个 interface。

```
@Autowired
public OrderService(NotificationService notificationService)
```

可是我们在 Java SE 已经学过了，interface 无法被直接实例化。

```
// Compilation error
new NotificationService();
```

那么：

- Spring 如何知道应该创建和 inject 哪一个 object？
- 如果 Spring context 中有多个 implementations 呢？
- Chapter 3 学过的 `@Primary` 和 `@Qualifier` 是否仍然适用？

这些就是 Chapter 4 接下来要回答的问题。

------

### **4.0.7 作者会如何安排这一章？**

作者特意将学习过程分成两个阶段。

**4.1 Using interfaces to define contracts**

作者会暂时把 Spring 放在一边，先使用普通的 Java 来实现一个小型 application。

在这个过程中，我们会学习如何思考一个 object 应该承担什么 responsibility，以及如何使用 interface 来定义 contract，降低 objects 之间的 Coupling。

作者希望你先理解一个设计良好的 Java application 是如何构建出来的。

**4.2 Using dependency injection with abstractions**

接下来，作者会回到 4.1 已经完成的 application，在里面加入 Spring。

我们将观察 Spring 如何管理这些 objects，以及如何通过 DI 将不同的 implementations 连接起来。

```mermaid

flowchart TD
    A["Chapter 2<br>Managing Objects"]
    B["Chapter 3<br>Connecting Objects"]
    C["Chapter 4.1<br>Designing Objects with Abstractions"]
    D["Chapter 4.2<br>Combining Abstractions with Spring DI"]
    E["More realistic application design"]

    A --> B
    B --> C
    C --> D
    D --> E

    style C fill:#fff2cc,stroke:#d6b656,color:#000
    style D fill:#d5e8d4,stroke:#82b366,color:#000

```

这也是为什么作者在 Introduction 的最后提到，我们将越来越接近 **production-ready implementations**。

前面使用 `Person` 和 `Parrot` 的目的是让你理解 Spring 的运作机制。现在，作者准备让你学习如何将这些机制应用到真实的 Software Engineering 问题中。

------

### **4.0.8 总结**

如果这一小段 Introduction 只需要记住一件事情，我希望你记住下面这个区别。

| Concept              | 解决的问题                                                 |
| -------------------- | ---------------------------------------------------------- |
| Dependency Injection | 谁负责提供我需要的 object？                                |
| Abstraction          | 我应该依赖这个 object 的什么能力？                         |
| Spring Context       | 如何管理这些 objects，并将合适的 implementation 提供给我？ |

```
// Chapter 3
public OrderService(EmailService emailService)
```

`OrderService` 说：

> 请给我一个 EmailService。

```
// Chapter 4
public OrderService(NotificationService notificationService)
```

`OrderService` 说：

> 请给我一个能够发送通知的 object，具体使用什么方式发送，我并不关心。

**Chapter 3 教我们如何将 objects 连接起来，而 Chapter 4 开始教我们如何设计这些连接，让未来的变化更容易处理。**

## **4.1 Using interfaces to define contracts**

在 Chapter 2 和 Chapter 3，我们已经学会了如何让 Spring 创建 object、管理 object，以及通过 Dependency Injection (DI) 建立 object 之间的关系。

但是，还有一个更根本的问题。

**我们应该如何设计这些 object 之间的关系，才能让 application 在未来更容易被修改和维护？**

这就是 Chapter 4 想要解决的问题。

在这一节，作者特意暂时放下 Spring，回到最基础的 Java。因为即使没有 Spring，我们也应该懂得如何设计一个好的 application。

------

### **4.1.0 Interfaces and Contracts**

**为什么需要 Interface？**

**作者小时候的故事**

作者 Laurentiu Spilca 在书中分享了一个小时候的经历。

小时候，他的爸爸给了他一台旧的 Radio，让他可以拆开来玩。

当他准备拆开 Radio 时，他发现外壳被几颗螺丝固定住了。

于是他想了一下，跑去找爸爸。

> 👦：爸爸，可以给我一把刀吗？
>
> 👨：你要刀来做什么？
>
> 👦：我要把 Radio 的螺丝拧开。
>
> 👨：哦！那你应该用 Screwdriver，拿去吧。

这个故事看起来很普通，但其实隐藏着一个非常重要的 Software Design 思想。

假设爸爸没有多问一句，直接给他一把刀，他可能就会拿着一把不合适的工具去拧螺丝。

问题出在哪里？

他一开始就指定了一个具体的解决方案。

但实际上，他真正需要的是什么？

**一个能够拧开螺丝的工具。**

|                    | 请求                       |
| ------------------ | -------------------------- |
| 指定具体的解决方案 | 给我一把刀                 |
| 描述自己需要的能力 | 给我一个能够拧开螺丝的工具 |

当他只描述自己需要的能力时，爸爸就有了选择合适工具的自由。

在 Java 中，我们也希望 object 能够这样表达自己的需求。

这就是 Interface 的用途之一。

------

**什么是 Contract？**

先理解标题中的这个单词。

**Contract 表示双方共同遵守的约定。**

假设我们通过 Java 来还原刚才的故事。

```
public interface UnscrewingTool {

    void unscrew();

}
```

这个 Interface 声明了一种能力。

> 任何想成为 `UnscrewingTool` 的 object，都必须能够执行 `unscrew()`。

至于具体如何拧开螺丝，就交给不同的 implementation。

例如：

```
public class Screwdriver implements UnscrewingTool {

    @Override
    public void unscrew() {
        System.out.println("Using a screwdriver");
    }
}
public class ElectricScrewdriver implements UnscrewingTool {

    @Override
    public void unscrew() {
        System.out.println("Using an electric screwdriver");
    }
}
```

虽然两者的工作方式不同，但都遵守了同一个 Contract。

现在，小朋友可以这样设计：

```
public class Child {

    private final UnscrewingTool tool;

    public Child(UnscrewingTool tool) {
        this.tool = tool;
    }

    public void openRadio() {
        tool.unscrew();
    }
}
```

注意这一行：

```
private final UnscrewingTool tool;
```

`Child` 只知道自己需要一个能够拧开螺丝的工具。

至于爸爸给他什么工具，由爸爸决定。

```
Child child = new Child(new Screwdriver());

child.openRadio();
```

或者：

```
Child child = new Child(new ElectricScrewdriver());

child.openRadio();
```

两种方式都可以正常工作，而且 `Child` 的代码完全不需要修改。

这就是作者想表达的核心思想。

| 角色           | 关注的问题                |
| -------------- | ------------------------- |
| Interface      | **What** — 需要完成什么？ |
| Implementation | **How** — 具体如何完成？  |
| Consumer       | 使用这项能力              |

这里的 Consumer 指的是使用其他 object 所提供功能的 object，例如 `Child`。

**为什么叫 Contract？**

因为它让双方都知道自己可以期待什么。

对于 `Child`：

> 我知道你一定提供 `unscrew()`，所以我可以调用它。

对于 `Screwdriver`：

> 既然我声明自己 implements `UnscrewingTool`，我就必须提供这个 method。

Java compiler 会帮助我们检查这个约定的一部分。

例如：

```
public class Screwdriver implements UnscrewingTool {

}
```

这段代码无法通过 compilation，因为这个 concrete class 没有实现 `unscrew()`。

不过，Java compiler 只能检查 method 是否符合声明，无法保证 method 真的正确拧开了螺丝。实际的行为仍然需要开发者正确实现，并通过 testing 验证。

------

### **4.1.1 Using interfaces for decoupling implementations**

现在我们来理解这一节最重要的另一个概念。

**Decoupling。**

**从 Grab 的例子理解 Decoupling**

书中使用了 ride-sharing app 作为例子，我们可以直接想象 Grab。

假设你现在在 University of Malaya，准备去 Mid Valley。

你打开 Grab，输入目的地，然后点击 Book。

通常你不需要提前知道：

- 司机叫什么名字。
- 司机驾驶的是 Myvi 还是 Honda City。
- 司机会选择哪一条路线。

你只需要表达一个需求。

> 请把我从 UM 送到 Mid Valley。

只要某个司机能够满足这个需求，他就可以接单。

甚至作者开玩笑说，假如来接他的是一艘 Spaceship，只要能够准时到达，他也不介意。

这里的关系是：

```mermaid

flowchart TD
    A["Passenger"] -->|"Requests a trip"| B["Grab<br/>Interface"]
    B --> C["Driver A<br/>Myvi"]
    B --> D["Driver B<br/>Honda City"]
    B --> E["Driver C<br/>Toyota Vios"]

```

Passenger 不需要直接依赖某一位指定的 Driver。

即使 Driver A 今天没有工作，Driver B 也可以完成这项任务。

这种设计降低了双方对彼此具体细节的依赖。

我们称之为 **Loose Coupling**。

而降低这种依赖程度的过程，就叫做 **Decoupling**。

------

**书中的第一个 Programming Example**

**假设你正在开发一个物流系统**

现在，你是一名 Java Developer，正在为一家物流公司开发 application。

你的 Manager 给你一个需求：

> 每天早上，系统需要把所有等待配送的包裹资料打印出来，并且按照配送地址排序。

例如：

| Package ID | Destination  | Sender  |
| ---------- | ------------ | ------- |
| P001       | Penang       | David   |
| P002       | Johor        | Alice   |
| P003       | Kuala Lumpur | Charlie |

为了完成这个需求，你决定把工作分给两个 object。

| Class                    | Responsibility |
| ------------------------ | -------------- |
| `DeliveryDetailsPrinter` | 打印包裹资料   |
| `SorterByAddress`        | 根据地址排序   |

```mermaid

flowchart TD
    A["DeliveryDetailsPrinter<br/>printDetails()"]
    B["SorterByAddress<br/>sortDetails()"]

    A -->|"Uses"| B

```

你写出了以下代码。

```
public class SorterByAddress {

    public void sortDetails() {
        // Sort by delivery address
    }
}
public class DeliveryDetailsPrinter {

    private SorterByAddress sorter;

    public DeliveryDetailsPrinter(SorterByAddress sorter) {
        this.sorter = sorter;
    }

    public void printDetails() {
        sorter.sortDetails();

        // Print delivery details
    }
}
```

然后在 `main()` 中：

```
SorterByAddress sorter = new SorterByAddress();

DeliveryDetailsPrinter printer =
        new DeliveryDetailsPrinter(sorter);

printer.printDetails();
```

一切正常。

而且你甚至已经使用了 Chapter 3 学过的 Constructor Injection。

看起来设计得不错，对吧？

但几个月后，问题出现了。

------

**当需求发生改变**

有一天，你的 Manager 又来找你。

> 我们现在决定根据 Sender Name 排序，以后不按照地址排序了。

于是你创建了一个新的 class。

```
public class SorterByName {

    public void sortDetails() {
        // Sort by sender name
    }
}
```

然后尝试：

```
SorterByName sorter = new SorterByName();

DeliveryDetailsPrinter printer =
        new DeliveryDetailsPrinter(sorter);
```

结果出现 Compilation Error。

为什么？

因为 `DeliveryDetailsPrinter` 的 constructor 明确要求：

```
public DeliveryDetailsPrinter(SorterByAddress sorter)
```

它只接受 `SorterByAddress` 或其 subtype。

即使 `SorterByName` 也拥有完全一样的 `sortDetails()` method，Java 也不会因此认为它们是可以互相替换的 type。

你现在被迫修改 `DeliveryDetailsPrinter`。

```
public class DeliveryDetailsPrinter {

    private SorterByName sorter;

    public DeliveryDetailsPrinter(SorterByName sorter) {
        this.sorter = sorter;
    }

    public void printDetails() {
        sorter.sortDetails();

        // Print delivery details
    }
}
```

仔细想想，这里有一个很奇怪的地方。

**明明改变的是排序方式，为什么负责打印的 class 也需要修改？**

假设整个 application 有 50 个 class 都直接依赖 `SorterByAddress`，那么这次修改可能会影响到这 50 个 class。

这就是 **Tight Coupling** 带来的问题。

一个 implementation 的改变，会迫使其他使用它的 class 也跟着改变。

------

**如何使用 Interface 解决这个问题？**

现在让我们重新思考。

`DeliveryDetailsPrinter` 真正需要的是什么？

它真的需要一个 `SorterByAddress` 吗？

实际上，它只需要一个能够执行排序工作的 object。

至于按照地址排序、名字排序，还是其他方式排序，可以交给其他 object 决定。

就像作者小时候需要一个能够拧开螺丝的工具一样。

**Step 1 — 定义 Contract**

```
public interface Sorter {

    void sortDetails();

}
```

这个 Interface 表达了 `DeliveryDetailsPrinter` 所需要的能力。

**Step 2 — 提供不同的 Implementation**

```
public class SorterByAddress implements Sorter {

    @Override
    public void sortDetails() {
        // Sort by address
    }
}
public class SorterByName implements Sorter {

    @Override
    public void sortDetails() {
        // Sort by sender name
    }
}
```

**Step 3 — 让 Printer 依赖 Interface**

```
public class DeliveryDetailsPrinter {

    private Sorter sorter;

    public DeliveryDetailsPrinter(Sorter sorter) {
        this.sorter = sorter;
    }

    public void printDetails() {
        sorter.sortDetails();

        // Print delivery details
    }
}
```

整个设计最重要的改变其实只有两个地方。

```
- private SorterByAddress sorter;
+ private Sorter sorter;

- public DeliveryDetailsPrinter(SorterByAddress sorter)
+ public DeliveryDetailsPrinter(Sorter sorter)
```

现在 object 之间的关系就变成了书中 Figure 4.3 所展示的结构。

```mermaid

flowchart TD
    A["DeliveryDetailsPrinter<br/>printDetails()"]
    B["«interface»<br/>Sorter<br/>sortDetails()"]
    C["SorterByAddress"]
    D["SorterByName"]

    A -->|"Uses"| B
    C -.->|"Implements"| B
    D -.->|"Implements"| B

    style B fill:#fff2cc,stroke:#d6b656,color:#000

```

**Step 4 — 自由更换 Implementation**

今天需要按照地址排序：

```
Sorter sorter = new SorterByAddress();

DeliveryDetailsPrinter printer =
        new DeliveryDetailsPrinter(sorter);

printer.printDetails();
```

明天需要按照名字排序：

```
Sorter sorter = new SorterByName();

DeliveryDetailsPrinter printer =
        new DeliveryDetailsPrinter(sorter);

printer.printDetails();
```

未来甚至可以增加：

```
public class SorterByWeight implements Sorter {

    @Override
    public void sortDetails() {
        // Sort by weight
    }
}
Sorter sorter = new SorterByWeight();
```

整个过程中，`DeliveryDetailsPrinter` 一行代码都不需要修改。

这就是 Decoupling 的价值。

当然，前提是新的排序方式仍然符合原本的 Contract。如果未来排序需要额外的 input 或不同的 output，Contract 本身也可能需要重新设计。

------

**为什么 Interface 没有 Implementation，却可以调用 Method？**

你可能会对这段代码感到疑惑。

```
Sorter sorter = new SorterByAddress();

sorter.sortDetails();
```

明明 `Sorter` 里面只有：

```
void sortDetails();
```

根本没有 method body。

那么 Java 到底执行了什么？

这里涉及到你在 Java SE 学过的 **Polymorphism**。

```
Sorter sorter = new SorterByAddress();
```

我们可以将这行代码拆成两个部分理解。

| 部分                    | 含义              |
| ----------------------- | ----------------- |
| `Sorter`                | Reference Type    |
| `new SorterByAddress()` | 实际创建的 Object |

在 Compile Time，Java compiler 会检查：

> `Sorter` 是否声明了 `sortDetails()`？

有，所以允许调用。

在 Runtime，JVM 会根据实际 object 的 type，执行对应的 overridden method。

```mermaid

flowchart TD
    A["sorter.sortDetails()"]
    B["Compile Time<br/>Check Sorter interface"]
    C["Runtime<br/>Determine actual object"]
    D["SorterByAddress<br/>sortDetails()"]
    E["SorterByName<br/>sortDetails()"]

    A --> B
    B --> C
    C -->|"Object is SorterByAddress"| D
    C -->|"Object is SorterByName"| E

```

这种机制称为 Dynamic Method Dispatch。

其实你之前学习 Java Collections 时，就已经使用过完全相同的设计。

```
List<String> names = new ArrayList<>();
```

也可以写成：

```
List<String> names = new LinkedList<>();
```

只要后面的代码仅使用 `List` 所提供的 Contract：

```
names.add("Alice");
names.add("Bob");

System.out.println(names.get(0));
```

那么更换 implementation 时，这些代码就不需要修改。

现在你应该能够更深入地理解，为什么很多 Java Developer 喜欢这样声明：

```
Map<String, Integer> map = new HashMap<>();
```

------

### **4.1.2 The requirement of the scenario**

从这里开始，作者准备告别之前的 `Parrot` 和 `Person`，带你进入一个更加接近真实 Java Backend Development 的场景。

**假设你正在开发一个类似 Jira 的 Application**

想象一下你之前在 Motorola Solutions 实习时使用的 Jira。

你完成了一个 Bug Fix，然后在 Jira Ticket 下面留下一条 Comment。

> Fixed the camera preview flickering issue.

接着你点击 Publish。

对于 User 来说，这只是点击了一个按钮。

但在 Backend 的世界里，系统需要完成两件事情。

1. 将 Comment 保存到 Database。
2. 将 Comment 通过 Email 发送到指定的 Email Address。

```mermaid

flowchart TD
    A["User writes a comment"]
    B["Click Publish"]
    C["Store comment in Database"]
    D["Send Email Notification"]

    A --> B
    B --> C
    C --> D

```

这就是本节完整的 Business Requirement。

现在假设你是负责这个功能的 Backend Developer。

你会如何设计这些 class？

------

### **4.1.3 Implementing the requirement without using a framework**

**第一步，从 Requirement 找出 Responsibility**

很多初学者拿到这个需求后，可能会直接写出：

```
public class CommentService {

    public void publishComment(Comment comment) {

        // Connect to database

        // Execute SQL

        // Store comment

        // Connect to email server

        // Send email
    }
}
```

这样当然可以工作。

但仔细观察，你会发现这个 class 需要知道太多事情。

它需要知道如何建立 Database Connection、如何编写 SQL、如何连接 Email Server，以及如何组织整个发布流程。

假设以后需要更换 Database，它需要修改。

假设以后需要更换 Email Provider，它也需要修改。

假设以后发布 Comment 的 Business Logic 改变了，它还是需要修改。

因此，作者决定将整个功能拆分成三个主要的 Responsibility。

------

**Service — 负责 Business Logic**

```
CommentService
```

在真实的 Enterprise Application 中，我们通常将负责实现某个 Use Case 的 object 称为 Service。

那么，什么是 Use Case？

简单来说，就是 User 希望通过系统完成的一件事情。

例如：

- Login
- Place Order
- Publish Comment

在我们的例子里，Use Case 就是 Publish Comment。

因此我们创建：

```
public class CommentService {

    public void publishComment(Comment comment) {

    }
}
```

它负责决定整个工作的流程。

例如：

> 先保存 Comment，然后发送 Notification。

至于具体如何保存、如何发送，可以交给其他 object。

------

**Repository — 负责 Data Access**

```
CommentRepository
```

假设现在需要将 Comment 保存到 MySQL。

那么可能涉及类似的 SQL：

```
INSERT INTO comments (author, text)
VALUES ('Laurentiu', 'Demo comment');
```

这些与 Data Storage 有关的操作，可以交给 Repository。

在一些项目中，你也会看到类似的角色被称为 DAO。

DAO 的全称是 Data Access Object。

你之前学习 MyBatis 时接触过的 Mapper，也经常承担类似的 Data Access Responsibility。

在这个例子中，我们将保存 Comment 的工作交给：

```
CommentRepository
```

------

**Proxy — 负责与外部系统通信**

```
CommentNotificationProxy
```

现在 Comment 已经保存好了，接下来需要发送 Email。

但我们的 application 通常需要与外部 Email Service 通信才能完成这项工作。

例如：

```mermaid

flowchart LR
    A["CommentService"] --> B["CommentNotificationProxy"]
    B --> C["External Email Service"]

```

在这里，Proxy 可以理解为代表我们的 application 与外部系统通信的 object。

`CommentService` 只需要告诉它：

> 帮我发送这条 Comment 的 Notification。

Proxy 负责处理外部通信的具体细节。

这里的 Proxy 是作者给这个职责使用的命名方式，与后面 Spring AOP 中会遇到的 Dynamic Proxy 属于不同层面的概念。

------

**目前的 Class Design**

经过分析，我们得到了三个主要角色。

| Class                      | Responsibility              |
| -------------------------- | --------------------------- |
| `CommentService`           | 组织 Publish Comment 的流程 |
| `CommentRepository`        | 保存 Comment                |
| `CommentNotificationProxy` | 发送 Notification           |

对应书中的 Figure 4.5。

```mermaid

flowchart TD
    A["CommentService<br/>publishComment()"]
    B["CommentRepository<br/>storeComment()"]
    C["CommentNotificationProxy<br/>sendComment()"]

    A -->|"Uses"| B
    A -->|"Uses"| C

```

但是，先等一下。

我们刚才不是才学习了 Decoupling 吗？

如果 `CommentService` 直接依赖两个具体的 implementation，那么之前的问题又会出现。

------

**第二步，使用 Interface 实现 Decoupling**

想象一下，今天的需求是：

- 使用 MySQL 保存 Comment。
- 使用 Email 发送 Notification。

但是明年公司决定：

- 使用其他外部 Storage Service 保存 Comment。
- 使用 Slack 发送 Notification。

我们希望即使发生这种改变，`CommentService` 仍然可以继续工作。

因此，作者决定将下面两个角色设计成 Interface。

```
CommentRepository
CommentNotificationProxy
```

然后提供对应的 Implementation。

| Interface                  | Implementation                  |
| -------------------------- | ------------------------------- |
| `CommentRepository`        | `DBCommentRepository`           |
| `CommentNotificationProxy` | `EmailCommentNotificationProxy` |

最终就形成了书中非常重要的 Figure 4.6。

```mermaid

flowchart TD
    A["CommentService<br/>publishComment()"]

    B["«interface»<br/>CommentRepository<br/>storeComment()"]
    C["«interface»<br/>CommentNotificationProxy<br/>sendComment()"]

    D["DBCommentRepository"]
    E["EmailCommentNotificationProxy"]

    A -->|"Uses"| B
    A -->|"Uses"| C

    D -.->|"Implements"| B
    E -.->|"Implements"| C

    style A fill:#dae8fc,stroke:#6c8ebf,color:#000
    style B fill:#fff2cc,stroke:#d6b656,color:#000
    style C fill:#fff2cc,stroke:#d6b656,color:#000
    style D fill:#d5e8d4,stroke:#82b366,color:#000
    style E fill:#d5e8d4,stroke:#82b366,color:#000

```

建议你特别留意图中的箭头。

- `CommentService` **Uses** Interface。
- Concrete Class **Implements** Interface。

`CommentService` 的代码中完全不需要出现 `DBCommentRepository` 或 `EmailCommentNotificationProxy`。

这就是整个设计的关键。

------

**第三步，开始编写 Java Code**

作者创建了一个名为 `sq-ch4-ex1` 的普通 Maven Project。

目前不需要在 `pom.xml` 中添加任何 Spring Dependency。

整个 Project 可以按照 Responsibility 分成以下 packages。

| Package        | Java Files                                                   |
| -------------- | ------------------------------------------------------------ |
| `model`        | `Comment.java`                                               |
| `repositories` | `CommentRepository.java`、`DBCommentRepository.java`         |
| `proxies`      | `CommentNotificationProxy.java`、`EmailCommentNotificationProxy.java` |
| `services`     | `CommentService.java`                                        |
| `main`         | `Main.java`                                                  |

接下来，我们按照书中的顺序一步一步实现。

**Comment — Model**

首先，我们需要一种方式在 Java 中表示一条 Comment。

每一条 Comment 有两个属性：

- `author` — 谁写的？
- `text` — 写了什么？

```
public class Comment {

    private String author;
    private String text;

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
}
```

之后我们就可以创建一条 Comment。

```
Comment comment = new Comment();

comment.setAuthor("Laurentiu");
comment.setText("Demo comment");
```

这个 object 的主要职责就是表示和携带数据。

因此，我们将它称为 Model。

作者同时提到了一个你以后经常会看到的术语。

**POJO**

**Plain Old Java Object**

它指的是普通的 Java Object，无须为了某个特定 framework 而继承特殊的 class 或实现特殊的 interface。

这里的 `Comment` 就是一个典型的 POJO。

------

**CommentRepository — 定义保存数据的 Contract**

```
public interface CommentRepository {

    void storeComment(Comment comment);

}
```

这个 Interface 非常简单。

它只规定：

> 给你一个 Comment，你需要提供保存它的能力。

它没有规定：

- 必须使用 MySQL。
- 必须使用 MongoDB。
- 必须使用 JDBC。
- 必须使用 MyBatis。

这些都是 Implementation Details。

------

**DBCommentRepository — 实现保存数据的功能**

```
public class DBCommentRepository
        implements CommentRepository {

    @Override
    public void storeComment(Comment comment) {

        System.out.println(
            "Storing comment: " + comment.getText()
        );
    }
}
```

这里作者使用了 `System.out.println()` 来模拟将 Comment 保存到 Database 的动作。

因为这本书要到 Chapter 12 才正式介绍如何连接 Database。

所以目前看到：

```
System.out.println(...)
```

你可以在脑海中把它想象成真正执行了 SQL。

------

**CommentNotificationProxy — 定义发送 Notification 的 Contract**

```
public interface CommentNotificationProxy {

    void sendComment(Comment comment);

}
```

注意作者的命名。

为什么叫做：

```
sendComment()
```

而没有叫做：

```
sendEmail()
```

因为我们希望这个 Interface 能够表达一个更通用的需求。

未来即使使用 SMS、Slack 或其他通信方式，这个 Contract 仍然可能适用。

这也是设计 Abstraction 时需要注意的地方。

**Method 的命名也会影响你的 Abstraction 能否被重复使用。**

------

**EmailCommentNotificationProxy — 实现 Email Notification**

```
public class EmailCommentNotificationProxy
        implements CommentNotificationProxy {

    @Override
    public void sendComment(Comment comment) {

        System.out.println(
            "Sending notification for comment: "
            + comment.getText()
        );
    }
}
```

同样，这里只是模拟发送 Email，并没有真正连接 Email Server。

到目前为止，我们已经准备好了两个能够实际工作的 object。

接下来，需要有人负责组织它们的工作。

------

**CommentService — 整个 Application 的核心**

这是本节最值得仔细阅读的一段代码，对应书中的 Listing 4.6。

```
public class CommentService {

    private final CommentRepository commentRepository;

    private final CommentNotificationProxy
            commentNotificationProxy;

    public CommentService(
            CommentRepository commentRepository,
            CommentNotificationProxy commentNotificationProxy) {

        this.commentRepository = commentRepository;
        this.commentNotificationProxy = commentNotificationProxy;
    }

    public void publishComment(Comment comment) {

        commentRepository.storeComment(comment);

        commentNotificationProxy.sendComment(comment);
    }
}
```

我们分成三个部分来看。

**第一部分 — 声明 Dependencies**

```
private final CommentRepository commentRepository;

private final CommentNotificationProxy
        commentNotificationProxy;
```

`CommentService` 在这里告诉外界：

> 如果你希望我能够完成 Publish Comment，我需要两个 object。
>
> 一个能够保存 Comment。
>
> 另一个能够发送 Notification。

注意，这两个变量的 type 都是 Interface。

它并不知道最终会使用哪一个 Concrete Class。

这里的 `final` 表示这些 reference 在初始化之后不能重新赋值，并不代表它们所指向的 object 完全不能改变。

**第二部分 — Constructor Injection**

```
public CommentService(
        CommentRepository commentRepository,
        CommentNotificationProxy commentNotificationProxy) {

    this.commentRepository = commentRepository;
    this.commentNotificationProxy = commentNotificationProxy;
}
```

这就是 Chapter 3 学过的 Constructor Injection。

`CommentService` 将创建 Dependencies 的工作交给外部。

外部负责创建合适的 object，然后通过 constructor 提供给它。

即使这里完全没有 Spring，也已经实现了 Dependency Injection。

**第三部分 — Business Logic**

```
public void publishComment(Comment comment) {

    commentRepository.storeComment(comment);

    commentNotificationProxy.sendComment(comment);
}
```

这是整个 Application 最重要的 Business Logic。

你会发现它非常容易阅读。

即使一个人完全不知道 MySQL 或 Email Server 如何工作，也能够理解这个 Use Case。

先保存 Comment，再发送 Notification。

所有具体的技术细节都被隐藏在各自的 implementation 中。

------

**Main — 将所有 Object 组合起来**

现在我们已经设计好了所有的 class。

但还有一个问题。

谁负责创建这些 object，并且把它们连接起来？

目前我们还没有使用 Spring，所以这个工作由 `Main` 来完成。

```
public class Main {

    public static void main(String[] args) {

        var commentRepository =
                new DBCommentRepository();

        var commentNotificationProxy =
                new EmailCommentNotificationProxy();

        var commentService =
                new CommentService(
                        commentRepository,
                        commentNotificationProxy
                );

        var comment = new Comment();

        comment.setAuthor("Laurentiu");
        comment.setText("Demo comment");

        commentService.publishComment(comment);
    }
}
```

如果你对 `var` 不太熟悉，这里：

```
var commentRepository = new DBCommentRepository();
```

等同于：

```
DBCommentRepository commentRepository =
        new DBCommentRepository();
```

Java compiler 会根据右边的 expression 推断变量的 type。

**程序运行时到底发生了什么？**

我们按照执行顺序来看。

**Step 1 — 创建 Dependencies**

```
var commentRepository =
        new DBCommentRepository();

var commentNotificationProxy =
        new EmailCommentNotificationProxy();
```

此时 Memory 中有两个 object。

它们分别具备保存 Comment 和发送 Email 的能力。

**Step 2 — 创建 CommentService 并注入 Dependencies**

```
var commentService =
        new CommentService(
                commentRepository,
                commentNotificationProxy
        );
```

这时，`CommentService` 内部的两个 reference 就指向了刚刚创建的 object。

```mermaid

flowchart TD
    A["CommentService Object"]

    B["commentRepository<br/>Reference Type: CommentRepository"]
    C["commentNotificationProxy<br/>Reference Type: CommentNotificationProxy"]

    D["DBCommentRepository Object"]
    E["EmailCommentNotificationProxy Object"]

    A --> B
    A --> C
    B -->|"References"| D
    C -->|"References"| E

```

这里要特别注意：

Memory 中实际创建的是 `DBCommentRepository` 和 `EmailCommentNotificationProxy`。

Interface 本身没有被实例化。

**Step 3 — 创建 User 提交的 Comment**

```
var comment = new Comment();

comment.setAuthor("Laurentiu");
comment.setText("Demo comment");
```

**Step 4 — 执行 Use Case**

```
commentService.publishComment(comment);
```

接着就会进入：

```
public void publishComment(Comment comment) {

    commentRepository.storeComment(comment);

    commentNotificationProxy.sendComment(comment);
}
```

通过 Polymorphism，JVM 会调用实际 object 对应的 method。

整个执行过程如下。

```mermaid

sequenceDiagram
    participant M as Main
    participant S as CommentService
    participant R as DBCommentRepository
    participant P as EmailCommentNotificationProxy

    M->>S: publishComment(comment)
    S->>R: storeComment(comment)
    R-->>S: Return
    S->>P: sendComment(comment)
    P-->>S: Return
    S-->>M: Return

```

最终 Console Output：

```
Storing comment: Demo comment
Sending notification for comment: Demo comment
```

------

**现在，我们来验证这个设计的价值**

假设一个月后，你的 Manager 告诉你：

> 公司已经决定，以后所有 Comment Notification 都通过 Slack 发送。

在目前的设计下，你需要修改多少代码？

**第一步，新增一个 Implementation**

```
public class SlackCommentNotificationProxy
        implements CommentNotificationProxy {

    @Override
    public void sendComment(Comment comment) {

        System.out.println(
            "Sending Slack notification: "
            + comment.getText()
        );
    }
}
```

**第二步，修改 Main 中创建 Object 的地方**

```
- var commentNotificationProxy =
-         new EmailCommentNotificationProxy();

+ var commentNotificationProxy =
+         new SlackCommentNotificationProxy();
```

完成。

让我们看看哪些 class 受到了影响。

| Class                           | 需要修改吗？ |
| ------------------------------- | ------------ |
| `Comment`                       | ❌            |
| `CommentService`                | ❌            |
| `CommentRepository`             | ❌            |
| `DBCommentRepository`           | ❌            |
| `CommentNotificationProxy`      | ❌            |
| `EmailCommentNotificationProxy` | ❌            |
| `SlackCommentNotificationProxy` | 新增         |
| `Main`                          | ✅            |

尤其是最重要的 Business Logic：

```
public void publishComment(Comment comment) {

    commentRepository.storeComment(comment);

    commentNotificationProxy.sendComment(comment);
}
```

完全不需要修改。

这就是为什么真实的 Java Backend Project 经常会使用 Interface 来定义 Dependencies。

不过，这并不意味着每一个 Class 都必须配备一个 Interface。是否需要 Interface，取决于我们是否有值得隔离的实现细节、变化需求或替换需求。

你也可以观察到，作者并没有为 `CommentService` 和 `Comment` 各自创建一个 Interface。

------

### **4.1.4 那么，Spring 在这里扮演什么角色？**

读到这里，你可能会产生一个疑问。

> 我们完全没有使用 Spring，就已经实现了 Dependency Injection 和 Decoupling。那为什么还需要 Spring？

让我们重新看看 `Main` 的这部分代码。

```
var commentRepository =
        new DBCommentRepository();

var commentNotificationProxy =
        new EmailCommentNotificationProxy();

var commentService =
        new CommentService(
                commentRepository,
                commentNotificationProxy
        );
```

目前只有三个需要组合的 object，所以手动创建非常简单。

但假设未来你的 application 中有几百个 Service、Repository 和 Proxy，而且它们之间又互相依赖。

那么，手动创建、管理和连接这些 object 就会变得越来越复杂。

这就是 Spring IoC Container 可以帮助我们的地方。

在下一节 4.2，作者会把我们刚刚实现的 Application 交给 Spring 来管理。

| 工作                | 4.1 Plain Java       | 4.2 Spring |
| ------------------- | -------------------- | ---------- |
| 创建 Dependencies   | `Main`               | Spring     |
| 创建 Service        | `Main`               | Spring     |
| 注入 Dependencies   | 手动传入 constructor | Spring DI  |
| 定义 Contract       | Interface            | Interface  |
| 实现 Business Logic | Developer            | Developer  |

这也说明了三个概念之间的关系。

| Concept              | 解决的问题                    |
| -------------------- | ----------------------------- |
| Interface            | 我需要什么能力？              |
| Dependency Injection | 谁将需要的 Object 提供给我？  |
| Spring IoC Container | 谁负责管理和组装这些 Object？ |

它们各自解决不同的问题，但可以很好地配合使用。

------

### **4.1.5 本节总结**

如果你以后忘记这一节的内容，只需要回想起作者小时候拆 Radio 的故事。

当你写：

```
private DBCommentRepository repository;
```

就像小朋友说：

> 爸爸，我需要一把刀。

当你写：

```
private CommentRepository repository;
```

就像小朋友说：

> 爸爸，我需要一个能够拧开螺丝的工具。

前者指定了解决方案，后者表达了自己需要的能力。

而当爸爸把 Screwdriver 递给小朋友时，这个动作就类似于 Dependency Injection。

**Interface 定义 What，Implementation 决定 How，Dependency Injection 将合适的 Implementation 提供给需要它的 Object。**

这就是整个 4.1 最值得记住的思想。

## **4.2 Using dependency injection with abstractions**

在学习这一节之前，我们先回顾一下前面学过的东西。

- **Chapter 3** — 我们学会了如何让 Spring 帮我们管理 object 之间的 dependency。
- **Section 4.1** — 我们学会了如何利用 interface 来降低不同 class 之间的 coupling。
- **Section 4.2** — 现在，我们要把这两个知识结合起来。

这一节其实想解决一个非常有趣的问题。

假设你有以下代码：

```
@Component
public class CommentService {

    private final CommentRepository commentRepository;

    public CommentService(CommentRepository commentRepository) {
        this.commentRepository = commentRepository;
    }
}
```

你告诉 Spring，你需要一个 `CommentRepository`。

但是，`CommentRepository` 是一个 interface！

我们在 Java SE 学过，interface 是不能直接 instantiate 的。

```
// Compilation error
new CommentRepository();
```

那么，**Spring 到底要去哪里找一个 object 来 inject 给你？**

这就是这一节的核心。

------

### **4.2.0 回顾一下 4.1 的 Application**

还记得上一节我们开发的 Comment Application 吗？

假设你正在开发一个类似 Facebook 的 application。

当一个用户在别人的 Post 下面留言时，系统需要做两件事情。

1. 将 Comment 储存到 Database。
2. 发送 Notification 给 Post 的主人。

我们在 4.1 已经设计好了以下架构。

```mermaid

flowchart TD
    A["CommentService"]
    B["CommentRepository<br/>&lt;&lt;interface&gt;&gt;"]
    C["CommentNotificationProxy<br/>&lt;&lt;interface&gt;&gt;"]
    D["DBCommentRepository"]
    E["EmailCommentNotificationProxy"]

    A -->|Uses| B
    A -->|Uses| C
    D -.->|Implements| B
    E -.->|Implements| C

```

每个 class 都有自己的责任。

| Class / Interface               | Responsibility                       |
| ------------------------------- | ------------------------------------ |
| `Comment`                       | 携带用户的留言内容                   |
| `CommentService`                | 负责整个发布 Comment 的流程          |
| `CommentRepository`             | 定义储存 Comment 的 contract         |
| `DBCommentRepository`           | 具体负责将 Comment 储存到 Database   |
| `CommentNotificationProxy`      | 定义发送 Notification 的 contract    |
| `EmailCommentNotificationProxy` | 具体负责通过 Email 发送 Notification |

在 4.1 中，我们还没有使用 Spring。

因此，我们需要自己在 `Main` 里面创建这些 object，并建立它们之间的关系。

```
public class Main {

    public static void main(String[] args) {

        var commentRepository =
            new DBCommentRepository();

        var commentNotificationProxy =
            new EmailCommentNotificationProxy();

        var commentService =
            new CommentService(
                commentRepository,
                commentNotificationProxy
            );

        var comment = new Comment();
        comment.setAuthor("Laurentiu");
        comment.setText("Demo comment");

        commentService.publishComment(comment);
    }
}
```

这段代码完全可以正常运行。

Output：

```
Storing comment: Demo comment
Sending notification for comment: Demo comment
```

但是，仔细观察一下 `Main`。

它除了执行 Application 的功能，还需要负责：

- 创建 `DBCommentRepository`。
- 创建 `EmailCommentNotificationProxy`。
- 创建 `CommentService`。
- 将前面两个 object inject 给 `CommentService`。

现在只有三个需要互相配合的 object，所以看起来没什么问题。

想象一下，当你的 Application 拥有 100 个 class，它们之间存在各种复杂的 dependency。

你就需要自己决定先创建谁、后创建谁、谁需要谁。

这时候，你应该会想起 Chapter 3。

**这些事情不就是 Spring 擅长做的吗？**

于是，我们决定将 4.1 的 Application 改造成一个使用 Spring 的 Application。

------

### **4.2.1 Deciding which objects should be part of the Spring context**

**是不是所有 Object 都应该交给 Spring 管理？**

这是作者在这一节首先提出的问题。

之前在 Chapter 2 和 Chapter 3，我们主要学习的是 syntax。

例如：

```
@Component
public class Parrot {
}
```

或者：

```
@Bean
public Parrot parrot() {
    return new Parrot();
}
```

我们已经知道如何将一个 object 加入 Spring context。

但是我们一直没有认真讨论一个问题。

**什么时候应该将一个 object 加入 Spring context？**

假设现在你刚学会 Spring，你可能会想，既然 Spring 可以帮我创建 object，那么我干脆在所有 class 上面都加上 `@Component`。

```
@Component
public class Comment {
}
@Component
public class CommentService {
}
@Component
public class DBCommentRepository {
}
@Component
public class EmailCommentNotificationProxy {
}
```

这样是不是最方便？

作者认为，我们应该先问自己一个问题。

> 这个 object 需要 Spring 提供的功能吗？

如果一个 object 根本不需要 Spring 提供的任何功能，那么将它交给 Spring 管理，只会增加不必要的复杂度。

目前我们所使用的 Spring 功能主要是 Dependency Injection（DI）。

因此，在这个例子中，我们可以通过两个问题来判断。

- 这个 object 是否需要 Spring inject 其他 dependency 给它？
- 这个 object 本身是否需要被 Spring inject 给其他 object？

只要符合其中一个条件，就有理由将它加入 Spring context。

------

**逐个分析我们的 Object**

**① CommentService**

```
public class CommentService {

    private final CommentRepository commentRepository;

    private final CommentNotificationProxy
        commentNotificationProxy;
}
```

`CommentService` 需要两个 dependency。

它需要有人帮它储存 Comment，也需要有人帮它发送 Notification。

我们希望 Spring 自动提供这两个 dependency。

所以它应该成为一个 Spring bean。

```
@Component
public class CommentService {
    // ...
}
```

**② DBCommentRepository**

```
public class DBCommentRepository
        implements CommentRepository {

    @Override
    public void storeComment(Comment comment) {

        System.out.println(
            "Storing comment: " + comment.getText()
        );
    }
}
```

虽然它目前没有任何需要被 inject 的 dependency，但是它本身是 `CommentService` 的 dependency。

如果 Spring 要将它 inject 给 `CommentService`，Spring 就需要知道它的存在。

所以它也应该成为一个 Spring bean。

```
@Component
public class DBCommentRepository
        implements CommentRepository {
    // ...
}
```

**③ EmailCommentNotificationProxy**

同样的道理，它也是 `CommentService` 的 dependency。

```
@Component
public class EmailCommentNotificationProxy
        implements CommentNotificationProxy {
    // ...
}
```

它也应该成为一个 Spring bean。

**④ Comment**

现在来到最值得思考的一个 class。

```
public class Comment {

    private String author;

    private String text;

    // Getters and setters
}
```

它应该成为一个 Spring bean 吗？

先想象一下真实的使用场景。

早上 9 点，Alice 留言。

```
Comment comment1 = new Comment();

comment1.setAuthor("Alice");
comment1.setText("Good morning!");
```

早上 10 点，Bob 留言。

```
Comment comment2 = new Comment();

comment2.setAuthor("Bob");
comment2.setText("Hello everyone!");
```

下午 3 点，Charlie 留言。

```
Comment comment3 = new Comment();

comment3.setAuthor("Charlie");
comment3.setText("Nice post!");
```

每当一个用户提交新的留言，我们就需要一个对应的 `Comment` object。

这些 object 只是用来携带不同的数据。

它们不需要 Spring 帮忙 inject dependency，也不需要作为固定的 dependency 被 inject 给其他 bean。

因此，我们完全可以继续使用：

```
var comment = new Comment();
```

不需要 `@Component`。

而且，Spring 默认会使用 singleton scope。如果你将这个包含可修改数据的 `Comment` 注册为普通 singleton bean，并让不同用户共用它，就可能发生用户的数据互相覆盖的问题。

关于 singleton scope，下一章会详细介绍。

------

**为什么 Comment 不算是 CommentService 的 Dependency？**

你可能会产生一个疑问。

明明 `CommentService` 也使用了 `Comment` 啊？

```
public void publishComment(Comment comment) {

    commentRepository.storeComment(comment);

    commentNotificationProxy.sendComment(comment);
}
```

为什么 `CommentRepository` 需要交给 Spring 管理，而 `Comment` 却不需要？

这里需要区分两种不同的关系。

想象你正在一家餐厅工作。

厨师每天工作都需要一把菜刀和一个锅。

但是每次接到的订单都不一样。

第一位顾客点 Fried Rice，第二位顾客点 Fried Noodles。

菜刀和锅是厨师执行工作所需要的工具，可以提前准备好。

订单则是每次工作时才传入的数据。

对应到我们的代码：

| 餐厅         | Java Application           |
| ------------ | -------------------------- |
| 厨师         | `CommentService`           |
| 菜刀         | `CommentRepository`        |
| 锅           | `CommentNotificationProxy` |
| 每一张订单   | `Comment`                  |
| 准备工具的人 | Spring                     |

再看一次代码。

```
public class CommentService {

    // 执行工作需要的工具
    private final CommentRepository commentRepository;

    private final CommentNotificationProxy
        commentNotificationProxy;

    public CommentService(
            CommentRepository commentRepository,
            CommentNotificationProxy commentNotificationProxy) {

        this.commentRepository = commentRepository;
        this.commentNotificationProxy = commentNotificationProxy;
    }

    // 每次工作时传进来的数据
    public void publishComment(Comment comment) {

        commentRepository.storeComment(comment);

        commentNotificationProxy.sendComment(comment);
    }
}
```

这里的区别就很明显了。

|                        | CommentRepository     | Comment         |
| ---------------------- | --------------------- | --------------- |
| 用途                   | 提供功能              | 携带数据        |
| 什么时候提供           | 创建 Service 时       | 调用 method 时  |
| 如何提供               | Constructor Injection | Method Argument |
| 本例需要 Spring 管理吗 | ✅                     | ❌               |

严格来说，从 Java class 之间的关系来看，`CommentService` 也依赖 `Comment` 这个 type。

但是从本节 DI 的角度来看，`Comment` 是每次调用时提供的数据，无需由 Spring context 提供。

**最终决定**

| Object                          | Spring bean | 原因                        |
| ------------------------------- | ----------- | --------------------------- |
| `CommentService`                | ✅           | 需要被 inject dependency    |
| `DBCommentRepository`           | ✅           | 需要被 inject 给其他 object |
| `EmailCommentNotificationProxy` | ✅           | 需要被 inject 给其他 object |
| `Comment`                       | ❌           | 只是携带每次调用的数据      |

记住，这个判断方式针对的是目前只使用 DI 的例子。以后学习 AOP、Transaction Management 等功能时，还会有其他理由让 Spring 管理 object。

------

**将 Application 改造成 Spring Application**

现在我们已经决定好哪些 object 需要交给 Spring 管理了。

接下来正式修改代码。

对应书中的 **sq-ch4-ex2**。

**Step 1 — 保留原来的 Interface**

**CommentRepository.java**

```
public interface CommentRepository {

    void storeComment(Comment comment);
}
```

**CommentNotificationProxy.java**

```
public interface CommentNotificationProxy {

    void sendComment(Comment comment);
}
```

注意，这两个 interface 都没有加上 `@Component`。

为什么？

因为 interface 只是定义 contract。

Spring 在普通的 Component Scanning 过程中，需要找到可以创建 instance 的 concrete class。

因此，我们需要将 `@Component` 放在 implementation class 上。

------

**Step 2 — 将 Implementation 注册为 Bean**

**DBCommentRepository.java**

```
@Component
public class DBCommentRepository
        implements CommentRepository {

    @Override
    public void storeComment(Comment comment) {

        System.out.println(
            "Storing comment: " + comment.getText()
        );
    }
}
```

**EmailCommentNotificationProxy.java**

```
@Component
public class EmailCommentNotificationProxy
        implements CommentNotificationProxy {

    @Override
    public void sendComment(Comment comment) {

        System.out.println(
            "Sending notification for comment: "
            + comment.getText()
        );
    }
}
```

目前作者使用 `System.out.println()` 来模拟真正的 Database 操作和 Email 发送，让我们可以专注于 DI。

------

**Step 3 — 将 CommentService 注册为 Bean**

```
@Component
public class CommentService {

    private final CommentRepository commentRepository;

    private final CommentNotificationProxy
        commentNotificationProxy;

    public CommentService(
            CommentRepository commentRepository,
            CommentNotificationProxy commentNotificationProxy) {

        this.commentRepository = commentRepository;
        this.commentNotificationProxy = commentNotificationProxy;
    }

    public void publishComment(Comment comment) {

        commentRepository.storeComment(comment);

        commentNotificationProxy.sendComment(comment);
    }
}
```

你会发现，相比 4.1，这个 class 几乎没有改变。

我们只是加上了 `@Component`。

而且，由于这个 class 只有一个 constructor，所以可以省略 `@Autowired`。

现在请特别注意这两个 constructor parameter。

```
CommentRepository commentRepository
CommentNotificationProxy commentNotificationProxy
```

两个都是 interface。

我们完全没有告诉 Spring：

```
DBCommentRepository
```

或者：

```
EmailCommentNotificationProxy
```

那么 Spring 怎么知道应该 inject 谁？

------

**Spring 如何 Inject 一个 Interface？**

这是整个 Section 4.2 最重要的知识点。

其实，如果你理解 Java SE 的 Polymorphism，这件事情就非常容易理解了。

**回忆 Java Polymorphism**

你应该非常熟悉以下代码。

```
List<String> list = new ArrayList<>();
```

这里：

- `List` 是 interface。
- `ArrayList` 是 implementation class。

虽然我们不能这样写：

```
List<String> list = new List<>();
```

但是我们可以这样写：

```
List<String> list = new ArrayList<>();
```

也可以这样写：

```
List<String> list = new LinkedList<>();
```

因为 `ArrayList` 和 `LinkedList` 都实现了 `List` interface。

同样的道理：

```
CommentRepository repository =
    new DBCommentRepository();
```

这是完全合法的 Java 代码。

因为：

```
DBCommentRepository implements CommentRepository
```

Spring 正是利用了这个 Java 本身就拥有的特性。

------

**从 Spring 的视角看整个过程**

当 Spring 启动后，它通过 Component Scanning 找到了三个 class。

| Bean Name                       | Bean Class                      |
| ------------------------------- | ------------------------------- |
| `dbCommentRepository`           | `DBCommentRepository`           |
| `emailCommentNotificationProxy` | `EmailCommentNotificationProxy` |
| `commentService`                | `CommentService`                |

接下来，假设 Spring 正准备创建 `CommentService`。

它发现这个 constructor：

```
public CommentService(
        CommentRepository commentRepository,
        CommentNotificationProxy commentNotificationProxy) {
    // ...
}
```

Spring 开始思考：

> 我要创建 CommentService，但是它需要一个 CommentRepository。我的 context 里面有没有符合这个 type 的 bean？

于是它检查注册的 bean。

| Bean Class                      | 是否符合 CommentRepository |
| ------------------------------- | -------------------------- |
| `DBCommentRepository`           | ✅                          |
| `EmailCommentNotificationProxy` | ❌                          |
| `CommentService`                | ❌                          |

找到了！

因为 `DBCommentRepository` implements `CommentRepository`。

接下来，Spring 又发现还需要一个 `CommentNotificationProxy`。

| Bean Class                      | 是否符合 CommentNotificationProxy |
| ------------------------------- | --------------------------------- |
| `DBCommentRepository`           | ❌                                 |
| `EmailCommentNotificationProxy` | ✅                                 |
| `CommentService`                | ❌                                 |

也找到了！

于是，Spring 就可以使用这两个 bean 来创建 `CommentService`。

整个过程可以理解为：

```mermaid

flowchart TD
    A["Spring 准备创建 CommentService"]
    B["检查 Constructor Parameters"]
    C["需要 CommentRepository"]
    D["需要 CommentNotificationProxy"]
    E["找到 DBCommentRepository"]
    F["找到 EmailCommentNotificationProxy"]
    G["通过 Constructor Injection<br/>创建 CommentService"]
    H["CommentService Bean 创建完成"]

    A --> B
    B --> C
    B --> D
    C --> E
    D --> F
    E --> G
    F --> G
    G --> H

```

如果我们用普通 Java 代码来模拟 Spring 所做的工作，大概就是这样：

```
CommentRepository repository =
    new DBCommentRepository();

CommentNotificationProxy notification =
    new EmailCommentNotificationProxy();

CommentService service =
    new CommentService(repository, notification);
```

当然，Spring 内部还有更复杂的 bean 创建和管理机制，这里只是模拟最终效果。

**Spring 并没有 instantiate interface。它找到实现该 interface 的 bean，然后将这个 bean 的 reference inject 进去。**

这句话一定要理解。

------

**配置 Component Scanning**

接下来，我们需要告诉 Spring 去哪里寻找这些 `@Component`。

作者在 Listing 4.11 中使用以下配置。

```
@Configuration
@ComponentScan(
    basePackages = {
        "proxies",
        "services",
        "repositories"
    }
)
public class ProjectConfiguration {
}
```

假设我们的 Project Structure 如下：

```
src/main/java
├── config
│   └── ProjectConfiguration.java
├── model
│   └── Comment.java
├── proxies
│   ├── CommentNotificationProxy.java
│   └── EmailCommentNotificationProxy.java
├── repositories
│   ├── CommentRepository.java
│   └── DBCommentRepository.java
├── services
│   └── CommentService.java
└── main
    └── Main.java
```

Spring 就会去以下三个 package 寻找符合条件的 component。

```
"proxies"
"services"
"repositories"
```

你会发现，作者没有扫描 `model` package。

因为里面的 `Comment` 不需要成为 Spring bean。

**补充：basePackages vs basePackageClasses**

作者在第 89 页还特别提到另一种写法。

```
@ComponentScan(
    basePackageClasses = {
        CommentService.class,
        DBCommentRepository.class,
        EmailCommentNotificationProxy.class
    }
)
```

两种方式都是用来指定需要扫描的 package。

|                | `basePackages`      | `basePackageClasses`   |
| -------------- | ------------------- | ---------------------- |
| 指定方式       | String              | Class reference        |
| 例子           | `"services"`        | `CommentService.class` |
| Type-safe      | ❌                   | ✅                      |
| Package 重命名 | 可能忘记修改 String | IDE 更容易自动处理     |

注意，`basePackageClasses` 会扫描指定 class 所在的 package 及其 subpackage，所以每个 package 只需要选择一个有代表性的 class 即可。

------

**最后修改 Main**

现在我们终于可以启动 Spring Application 了。

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfiguration.class
            );

        var comment = new Comment();

        comment.setAuthor("Laurentiu");
        comment.setText("Demo comment");

        var commentService =
            context.getBean(CommentService.class);

        commentService.publishComment(comment);
    }
}
```

运行结果：

```
Storing comment: Demo comment
Sending notification for comment: Demo comment
```

和之前完全一样。

但是 Application 背后的运作方式已经发生了变化。

**Before Spring — Section 4.1**

```
var commentRepository =
    new DBCommentRepository();

var commentNotificationProxy =
    new EmailCommentNotificationProxy();

var commentService =
    new CommentService(
        commentRepository,
        commentNotificationProxy
    );
```

**After Spring — Section 4.2**

```
var commentService =
    context.getBean(CommentService.class);
```

现在 `Main` 不需要关心 `CommentService` 有多少个 dependency，也不需要知道它们具体是什么 implementation。

它只需要向 Spring 请求一个准备好的 `CommentService`。

这就是 Chapter 3 学过的 **Inversion of Control（IoC）** 在实际 Application 中的体现。

------

**其他 Dependency Injection 方式也支持 Abstraction 吗？**

在第 90–91 页，作者还特别说明，Chapter 3 学过的其他 DI 方式同样支持 interface。

**Constructor Injection**

就是刚才使用的方式。

```
@Component
public class CommentService {

    private final CommentRepository repository;

    public CommentService(CommentRepository repository) {
        this.repository = repository;
    }
}
```

**Field Injection**

对应书中的 `sq-ch4-ex3`。

```
@Component
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private CommentNotificationProxy
        commentNotificationProxy;
}
```

**Setter Injection**

```
@Component
public class CommentService {

    private CommentRepository repository;

    @Autowired
    public void setRepository(
            CommentRepository repository) {

        this.repository = repository;
    }
}
```

**使用 @Bean**

对应书中的 `sq-ch4-ex4`。

```
@Configuration
public class ProjectConfiguration {

    @Bean
    public CommentRepository commentRepository() {
        return new DBCommentRepository();
    }

    @Bean
    public CommentNotificationProxy commentNotificationProxy() {
        return new EmailCommentNotificationProxy();
    }

    @Bean
    public CommentService commentService(
            CommentRepository commentRepository,
            CommentNotificationProxy commentNotificationProxy) {

        return new CommentService(
            commentRepository,
            commentNotificationProxy
        );
    }
}
```

在这个版本中，我们可以移除之前的 `@Component` 和 `@ComponentScan`，因为我们已经手动通过 `@Bean` 注册这些 bean。

无论使用哪一种 DI 方式，Spring 都能够根据 interface type 寻找合适的 implementation bean。

对于一般的必需 dependency，建议优先使用 Constructor Injection。

------

### **4.2.2 Choosing what to auto-wire from multiple implementations of an abstraction**

**当一个 Interface 有多个 Implementation 时会发生什么？**

让我们继续刚才的故事。

你的 Comment Application 已经成功上线了。

目前每当有人留言，系统就会发送一封 Email。

某一天，你的老板找到你：

> 很多用户根本不会及时查看 Email。我们能不能增加手机 Push Notification 的功能？

你心想，幸好当初在 4.1 使用了 interface 来设计这个 Application。

现在只需要增加一个新的 implementation。

```
@Component
public class CommentPushNotificationProxy
        implements CommentNotificationProxy {

    @Override
    public void sendComment(Comment comment) {

        System.out.println(
            "Sending push notification for comment: "
            + comment.getText()
        );
    }
}
```

现在我们拥有两个 implementation。

```mermaid

flowchart TD
    A["CommentService"]
    B["CommentNotificationProxy<br/>&lt;&lt;interface&gt;&gt;"]
    C["EmailCommentNotificationProxy"]
    D["CommentPushNotificationProxy"]

    A -->|Uses| B
    C -.->|Implements| B
    D -.->|Implements| B

```

你没有修改 `CommentService` 的任何代码。

```
public CommentService(
        CommentRepository commentRepository,
        CommentNotificationProxy commentNotificationProxy) {

    this.commentRepository = commentRepository;
    this.commentNotificationProxy = commentNotificationProxy;
}
```

然后你非常开心地点击 Run。

结果 Application 启动失败了。

```
NoUniqueBeanDefinitionException:

No qualifying bean of type
'proxies.CommentNotificationProxy' available:

expected single matching bean but found 2:

commentPushNotificationProxy,
emailCommentNotificationProxy
```

为什么？

让我们再次站在 Spring 的角度思考。

Spring 需要寻找一个 `CommentNotificationProxy`。

| Bean Class                      | 是否符合 CommentNotificationProxy |
| ------------------------------- | --------------------------------- |
| `DBCommentRepository`           | ❌                                 |
| `EmailCommentNotificationProxy` | ✅                                 |
| `CommentPushNotificationProxy`  | ✅                                 |

现在有两个符合条件的 bean。

Spring 知道这两个 object 都可以完成工作，但是它不知道你的业务需求究竟是发送 Email 还是 Push Notification。

而你的 constructor 只要求一个 object。

```
CommentNotificationProxy commentNotificationProxy
```

因此，在本例没有其他选择依据的情况下，Spring 无法决定应该 inject 哪一个。

这其实就是我们在 **Section 3.4 Choosing from multiple beans** 学过的问题。

解决方法也是一样的。

- `@Primary`
- `@Qualifier`

------

**Solution 1 — 使用 @Primary**

对应书中的 `sq-ch4-ex5`。

假设老板告诉你：

> 从今天开始，系统默认使用 Push Notification。

那么我们就可以在 `CommentPushNotificationProxy` 上面加上 `@Primary`。

```
@Component
@Primary
public class CommentPushNotificationProxy
        implements CommentNotificationProxy {

    @Override
    public void sendComment(Comment comment) {

        System.out.println(
            "Sending push notification for comment: "
            + comment.getText()
        );
    }
}
```

而原本的 Email implementation 保持不变。

```
@Component
public class EmailCommentNotificationProxy
        implements CommentNotificationProxy {

    // ...
}
```

`CommentService` 也完全不需要修改。

```
public CommentService(
        CommentRepository commentRepository,
        CommentNotificationProxy commentNotificationProxy) {

    this.commentRepository = commentRepository;
    this.commentNotificationProxy = commentNotificationProxy;
}
```

现在 Spring 再次寻找 dependency。

```mermaid

flowchart TD
    A["需要 CommentNotificationProxy"]
    B["EmailCommentNotificationProxy"]
    C["CommentPushNotificationProxy<br/>@Primary"]
    D["Inject into CommentService"]

    A --> B
    A --> C
    C --> D

    style C fill:#d4edda,stroke:#28a745,color:#155724

```

运行结果：

```
Storing comment: Demo comment
Sending push notification for comment: Demo comment
```

成功了！

`@Primary` 相当于告诉 Spring：

> 当有多个符合条件的 bean，而使用方没有特别指定时，优先选择我。

注意，另一个 Email bean 依然存在于 Spring context 中。

`@Primary` 只是影响选择的优先级。

**作者提到的一个实际应用场景**

假设你使用一个 Third-party Library。

这个 Library 已经提供了一个 interface 和默认的 implementation。

但是它提供的 implementation 无法满足你的需求。

于是你自己写了一个新的 implementation。

```
@Component
@Primary
public class MyCustomImplementation
        implements SomeInterface {

    // 自己的实现
}
```

这样，在两个 implementation 都注册为 bean 的情况下，你就可以让 Spring 优先使用自己编写的 implementation，同时保留 Library 原有的代码。

这就是书中 Figure 4.10 想表达的场景。

------

**Solution 2 — 使用 @Qualifier**

对应书中的 `sq-ch4-ex6`。

过了几天，老板又来找你。

这一次，他告诉你：

> 用户收到新留言时，我们使用 Push Notification。但是用户需要重置密码时，我们还是希望发送 Email。

现在你的系统里面有两个 Service。

| Service          | 需要的 Notification |
| ---------------- | ------------------- |
| `CommentService` | Push Notification   |
| `AnotherService` | Email Notification  |

两个 Service 都依赖同一个 interface。

```
CommentNotificationProxy
```

如果单纯使用 `@Primary`，两个没有额外指定的 Service 都会获得相同的默认 implementation。

我们需要更精确地控制每个 Service 获得哪一个 bean。

这时候就需要 `@Qualifier`。

**Step 1 — 给不同的 Implementation 加上标签**

**Push Notification**

```
@Component
@Qualifier("PUSH")
public class CommentPushNotificationProxy
        implements CommentNotificationProxy {

    // ...
}
```

**Email Notification**

```
@Component
@Qualifier("EMAIL")
public class EmailCommentNotificationProxy
        implements CommentNotificationProxy {

    // ...
}
```

现在 Spring 就可以通过这些 qualifier 来区分两个 bean。

| Bean Class                      | Qualifier |
| ------------------------------- | --------- |
| `CommentPushNotificationProxy`  | `"PUSH"`  |
| `EmailCommentNotificationProxy` | `"EMAIL"` |

**Step 2 — 在需要 Injection 的地方指定 Qualifier**

**CommentService**

```
@Component
public class CommentService {

    private final CommentRepository commentRepository;

    private final CommentNotificationProxy
        commentNotificationProxy;

    public CommentService(
            CommentRepository commentRepository,
            @Qualifier("PUSH")
            CommentNotificationProxy commentNotificationProxy) {

        this.commentRepository = commentRepository;

        this.commentNotificationProxy =
            commentNotificationProxy;
    }
}
```

重点看这一行：

```
@Qualifier("PUSH")
CommentNotificationProxy commentNotificationProxy
```

它的意思是：

> Spring，我需要一个符合 CommentNotificationProxy type，并且拥有 PUSH 标签的 bean。

**AnotherService**

```
@Component
public class AnotherService {

    private final CommentNotificationProxy notification;

    public AnotherService(
            @Qualifier("EMAIL")
            CommentNotificationProxy notification) {

        this.notification = notification;
    }
}
```

它告诉 Spring：

> 我也需要一个 CommentNotificationProxy，但是我要 EMAIL 的那一个。

最终关系就像书中的 Figure 4.11。

```mermaid

flowchart TD
    A["CommentService"]
    B["AnotherService"]
    C["CommentPushNotificationProxy<br/>@Qualifier(PUSH)"]
    D["EmailCommentNotificationProxy<br/>@Qualifier(EMAIL)"]
    E["CommentNotificationProxy<br/>&lt;&lt;interface&gt;&gt;"]

    A -->|"@Qualifier(PUSH)"| C
    B -->|"@Qualifier(EMAIL)"| D
    C -.->|Implements| E
    D -.->|Implements| E

```

两个 Service 依然只需要依赖 interface，却可以获得不同的 implementation。

这就是 Abstraction 配合 Dependency Injection 带来的灵活性。

**一个容易混淆的小细节**

书中使用 `@Qualifier` 来区分不同的 implementation。

严格来说，Qualifier 和 Bean Name 是两个不同的概念。

```
@Component
@Qualifier("PUSH")
public class CommentPushNotificationProxy {
}
```

这里默认的 Bean Name 依然是：

```
commentPushNotificationProxy
```

而 `"PUSH"` 是额外提供的 Qualifier。

如果你想直接指定 Bean Name，也可以写：

```
@Component("PUSH")
public class CommentPushNotificationProxy {
}
```

Spring 也支持通过匹配 Bean Name 来满足 `@Qualifier("PUSH")`。

在目前的例子中，两种写法都能达到想要的效果，但背后的概念有所区别。

------

### **4.2.3 @Primary vs @Qualifier**

你可以将它们想象成一家餐厅的点餐系统。

餐厅提供两种饮料：

- Coffee
- Tea

餐厅规定，如果顾客没有特别指定，就提供 Coffee。

这就是 `@Primary`。

```
@Component
@Primary
public class Coffee implements Drink {
}
```

但是某一位顾客明确要求 Tea。

这就是 `@Qualifier`。

```
public Customer(@Qualifier("TEA") Drink drink) {
    this.drink = drink;
}
```

即使 Coffee 是默认选项，明确要求 Tea 的顾客仍然会获得 Tea。

|          | `@Primary`                        | `@Qualifier`                    |
| -------- | --------------------------------- | ------------------------------- |
| 作用     | 指定默认选择                      | 指定符合特定条件的选择          |
| 使用位置 | Bean 定义处                       | Bean 定义处或 Injection Point   |
| 适合场景 | 大多数地方使用相同 implementation | 不同地方需要不同 implementation |
| 记忆方式 | Default                           | Specific                        |

两者也可以同时使用。

Spring 会先根据 `@Qualifier` 缩小符合条件的候选范围，再在需要时考虑 `@Primary`。

------

### **4.2.4 Abstraction 和 DI 到底各自解决了什么问题？**

学到这里，我希望你能够区分这两个概念，因为它们经常一起出现，很容易让人误以为它们是同一件事情。

让我们观察代码是如何一步一步演变的。

**Version 1 — 直接创建 Concrete Class**

```
public class CommentService {

    private final DBCommentRepository repository =
        new DBCommentRepository();
}
```

这里 `CommentService` 同时决定了两件事情。

- 使用哪一种 implementation。
- 如何创建这个 implementation。

如果以后要更换 Database implementation，就需要修改 `CommentService`。

------

**Version 2 — 使用 Abstraction**

```
public class CommentService {

    private final CommentRepository repository =
        new DBCommentRepository();
}
```

现在 variable 使用 interface type。

但是，`CommentService` 依然需要知道 `DBCommentRepository` 的存在，因为它自己创建了这个 object。

------

**Version 3 — Abstraction + Dependency Injection**

```
public class CommentService {

    private final CommentRepository repository;

    public CommentService(CommentRepository repository) {
        this.repository = repository;
    }
}
```

现在 `CommentService` 完全不需要知道具体的 implementation。

外部可以这样提供 dependency：

```
new CommentService(new DBCommentRepository());
```

未来也可以这样：

```
new CommentService(new FileCommentRepository());
```

甚至在 Unit Testing 时：

```
new CommentService(new FakeCommentRepository());
```

`CommentService` 本身不需要修改。

这就是 4.1 已经实现的设计。

------

**Version 4 — Abstraction + Dependency Injection + Spring**

```
@Component
public class CommentService {

    private final CommentRepository repository;

    public CommentService(CommentRepository repository) {
        this.repository = repository;
    }
}
@Component
public class DBCommentRepository
        implements CommentRepository {

    // ...
}
```

现在连创建 object 和建立 dependency 的工作，也交给 Spring 来处理了。

这就是 4.2 完成的事情。

| Concept                 | 解决的问题                              |
| ----------------------- | --------------------------------------- |
| Interface / Abstraction | 我需要什么功能？                        |
| Implementation          | 这个功能具体如何实现？                  |
| Dependency Injection    | 谁负责将需要的 object 提供给我？        |
| Spring IoC Container    | 谁负责自动创建、管理和组装这些 object？ |
| `@Primary`              | 有多个选择时，默认使用谁？              |
| `@Qualifier`            | 在这个地方，具体需要谁？                |

------

### **4.2.5 整个 Section 4.2 总结**

```mermaid

flowchart TD
    A["Dependency Injection with Abstractions"]

    A --> B["4.2.1<br/>Deciding which objects should be beans"]
    A --> C["4.2.2<br/>Multiple implementations"]

    B --> D["需要 Spring 管理"]
    B --> E["普通 Data Object"]

    D --> F["@Component 或 @Bean"]
    E --> G["直接使用 new"]

    F --> H["根据 Interface Type 寻找 Bean"]

    C --> I["@Primary<br/>默认选择"]
    C --> J["@Qualifier<br/>具体选择"]

```

如果这一节只能记住三件事情，我希望你记住以下三件。

**第一，并非所有 Object 都需要成为 Spring bean。**

像 `Comment` 这种只负责携带数据的 object，通常可以自己创建。

**第二，Spring 支持通过 Interface 进行 Dependency Injection。**

```
public CommentService(CommentRepository repository)
```

Spring 会寻找符合这个 interface type 的 implementation bean，并将它的 reference inject 进去。

**第三，当多个 Bean 符合同一个 Interface 时，可以使用 `@Primary` 或 `@Qualifier` 来帮助 Spring 选择。**

最后，你应该能够理解，为什么在真实的 Java Backend Project 中，经常会看到这样的代码：

```
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
```

即使 `UserRepository` 是一个 interface，Spring 依然可以为它提供合适的 implementation bean。

至于为什么这里使用 `@Service`，而我们目前一直使用 `@Component`，正好就是下一节 **4.3 Focusing on object responsibilities with stereotype annotations** 要讨论的内容。

## **4.3 Focusing on object responsibilities with stereotype annotations**

这一节很短，只有两页（Page 96–97），但是它回答了一个你以后阅读 Spring 项目时一定会遇到的问题。

为什么有时候我们使用 `@Component`，有时候使用 `@Service`，有时候又使用 `@Repository`？

它们之间到底有什么区别？

我们从上一节的例子继续。

------

### **4.3.1 回顾一下我们目前的设计**

还记得 Chapter 4 一开始，我们需要开发一个允许用户发布 Comment 的功能吗？

假设你正在使用 Instagram，在朋友的照片下面留了一条 Comment。

当你点击 Publish 的时候，Backend 需要完成两件事情。

1. 将你的 Comment 保存到 Database。
2. 通知你的朋友有人在他的照片下面留言。

在 Section 4.1 和 4.2，我们已经将这些工作分配给不同的 Object。

```mermaid

flowchart TD
    A["CommentService<br/>publishComment()"]

    B["CommentRepository<br/>&lt;&lt;interface&gt;&gt;"]
    C["CommentNotificationProxy<br/>&lt;&lt;interface&gt;&gt;"]

    D["DBCommentRepository"]
    E["EmailCommentNotificationProxy"]

    F[("Database")]
    G["Email Server"]

    A -->|"Uses"| B
    A -->|"Uses"| C

    D -.->|"Implements"| B
    E -.->|"Implements"| C

    D --> F
    E --> G

```

我们也已经学习了如何使用 Dependency Injection，让 Spring 帮我们建立这些 Object 之间的关系。

当时我们的代码大概是这样的。

**CommentService**

```
@Component
public class CommentService {

    private final CommentRepository commentRepository;
    private final CommentNotificationProxy commentNotificationProxy;

    public CommentService(
            CommentRepository commentRepository,
            CommentNotificationProxy commentNotificationProxy) {

        this.commentRepository = commentRepository;
        this.commentNotificationProxy = commentNotificationProxy;
    }

    public void publishComment(Comment comment) {
        commentRepository.storeComment(comment);
        commentNotificationProxy.sendComment(comment);
    }
}
```

**DBCommentRepository**

```
@Component
public class DBCommentRepository implements CommentRepository {

    @Override
    public void storeComment(Comment comment) {
        System.out.println("Storing comment: " + comment.getText());
    }
}
```

**EmailCommentNotificationProxy**

```
@Component
public class EmailCommentNotificationProxy
        implements CommentNotificationProxy {

    @Override
    public void sendComment(Comment comment) {
        System.out.println("Sending email: " + comment.getText());
    }
}
```

目前为止，这些代码完全可以正常运行。

Spring 可以找到这三个 Class，创建相应的 Bean，并完成 Dependency Injection。

**但是，如果你仔细观察，你会发现这三个 Class 明明负责完全不同的工作，却使用了相同的 `@Component`。**

这就是本节的出发点。

------

### **4.3.2 为什么只有 @Component 还不够？**

想象一下，你刚刚加入一家拥有 1,000 名员工的公司。

公司里的每个人都佩戴着员工证。

但是所有员工证上面都只写着：

> Employee

你知道他们都是这家公司的员工，但是你不知道谁是 Software Engineer，谁是 HR，谁是 Accountant。

假设现在你的电脑坏了，你应该找谁？

你可能需要一个一个去询问他们负责什么工作。

如果公司将员工证改成这样呢？

| Name  | Position          |
| ----- | ----------------- |
| Alex  | Software Engineer |
| John  | Accountant        |
| Alice | HR                |
| David | IT Support        |

现在你马上就知道应该找 David。

实际上，他们仍然都是 Employee，只是我们进一步标明了每个人的工作职责。

Spring 也是同样的道理。

之前我们写：

```
@Component
public class CommentService {
}
```

`@Component` 告诉我们，这个 Class 是一个由 Spring 管理的 Component。

但是单独看这个 Annotation，我们无法知道它在整个 Application 中负责什么工作。

当然，我们还可以通过 Class Name 和 Method 来判断。

但是在一个拥有几百甚至几千个 Class 的项目中，如果能够通过统一的 Annotation 直接表达 Object 的 Responsibility，就可以让整个项目更容易阅读和理解。

因此，Spring 提供了更加具体的 Annotation。

```
@Service
@Repository
```

它们和 `@Component` 一样，都属于 **Stereotype Annotations**。

------

### **4.3.3 什么是 Stereotype Annotation？**

我们先理解一下为什么 Spring 使用 **Stereotype** 这个单词。

在日常英语中，Stereotype 经常用来表示人们对某一类人或事物的固定印象。

而在 Software Engineering 中，Stereotype 可以用来标识一个元素在系统中所扮演的角色。

例如，当我们看到：

```
@Service
public class CommentService {
}
```

即使我们还没有阅读里面的代码，也已经可以预期这个 Class 应该负责 Business Logic。

当我们看到：

```
@Repository
public class DBCommentRepository {
}
```

我们可以预期这个 Class 应该负责 Data Persistence。

所以在 Spring 中，Stereotype Annotation 可以帮助我们表达两件事情：

- 这个 Class 的 Object 应该由 Spring 管理。
- 这个 Object 在 Application 中扮演什么角色。

目前我们认识了三个 Stereotype Annotations。

```mermaid

flowchart TD
    A["@Component<br/>Generic Component"]

    B["@Service<br/>Business Logic"]
    C["@Repository<br/>Data Persistence"]

    A --> B
    A --> C
```

其中，`@Service` 和 `@Repository` 都是更加具体的 `@Component`。

接下来我们分别理解它们。

------

### **4.3.4 @Service — 负责实现 Use Case**

书中提到了一个很重要的概念：

> The services are the objects with the responsibility of implementing the use cases.

这里我们需要先理解什么是 **Use Case**。

**什么是 Use Case？**

假设你正在开发 Instagram。

从用户的角度来看，他可以使用这个 Application 完成很多事情。

- Publish a comment
- Delete a comment
- Like a post
- Follow a user

每一个用户希望通过系统完成的目标，都可以构成一个 Use Case。

现在我们专注于其中一个。

**Publish a comment**

用户只需要点击一个按钮，但是 Backend 可能需要执行很多操作。

假设未来我们的需求增加了。

```mermaid

flowchart TD
    A["User clicks Publish"]
    B["Check whether user is allowed to comment"]
    C["Check comment content"]
    D["Store comment"]
    E["Send notification"]
    F["Return result"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F

```

那么问题来了。

谁来负责决定这些操作的执行顺序？

谁来决定用户是否允许发布 Comment？

谁来决定保存 Comment 之后是否需要发送 Notification？

这就是 Service 的 Responsibility。

**使用 @Service**

因此，作者将原本的：

```
@Component
public class CommentService {
}
```

修改成：

```
@Service
public class CommentService {
}
```

完整代码如下。

```
@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final CommentNotificationProxy commentNotificationProxy;

    public CommentService(
            CommentRepository commentRepository,
            CommentNotificationProxy commentNotificationProxy) {

        this.commentRepository = commentRepository;
        this.commentNotificationProxy = commentNotificationProxy;
    }

    public void publishComment(Comment comment) {

        commentRepository.storeComment(comment);

        commentNotificationProxy.sendComment(comment);
    }
}
```

注意这个 Method。

```
public void publishComment(Comment comment) {

    commentRepository.storeComment(comment);

    commentNotificationProxy.sendComment(comment);
}
```

它知道发布一条 Comment 需要完成哪些事情，以及按照什么顺序完成。

但是它不需要知道：

- 如何建立 Database Connection。
- 如何编写 SQL。
- 如何连接 Email Server。
- 如何使用 SMTP 发送 Email。

这些具体的技术细节由其他 Object 负责。

这也是为什么 Service 经常被称为负责 **Business Logic** 的地方。

假设明天你的老板告诉你：

> 用户不允许发布超过 500 个字符的 Comment。

那么你可以在 Service 中加入这条 Business Rule。

```
public void publishComment(Comment comment) {

    if (comment.getText().length() > 500) {
        throw new IllegalArgumentException("Comment too long");
    }

    commentRepository.storeComment(comment);

    commentNotificationProxy.sendComment(comment);
}
```

这条规则属于你的 Application 如何运作的规定，因此放在 Service 中非常合理。

**Service 负责决定一个业务目标应该如何完成。**

------

### **4.3.5 @Repository — 负责 Data Persistence**

现在 `CommentService` 已经决定要保存 Comment 了。

```
commentRepository.storeComment(comment);
```

但是谁来真正负责保存？

这就是 Repository 的工作。

**什么是 Data Persistence？**

还记得你之前学习 Java SE 的时候，我们可以将 Object 存放在 ArrayList 中吗？

```
List<Comment> comments = new ArrayList<>();

comments.add(comment);
```

这样确实可以保存 Comment。

但是，如果你关闭 Application 再重新启动呢？

之前存放在 Memory 中的 Comment 就消失了。

这显然不是 Instagram 希望看到的结果。

因此，我们需要将数据保存到能够在 Application 停止运行后仍然保留数据的地方，例如 Database。

这就是 **Data Persistence** 所关注的问题。

而负责管理这些数据的 Object，我们通常称为 Repository。

**使用 @Repository**

因此，作者将原本的：

```
@Component
public class DBCommentRepository implements CommentRepository {
}
```

修改成：

```
@Repository
public class DBCommentRepository implements CommentRepository {

    @Override
    public void storeComment(Comment comment) {

        System.out.println(
            "Storing comment: " + comment.getText()
        );
    }
}
```

书中为了让我们专注于 Spring Context，暂时使用 `System.out.println()` 模拟 Database 操作。

在真实项目中，这里可能会使用你之前学习过的 JDBC、MyBatis 或 JPA。

例如，假设使用 Spring 的 `JdbcTemplate`，代码可能是这样的：

```
@Repository
public class DBCommentRepository implements CommentRepository {

    private final JdbcTemplate jdbcTemplate;

    public DBCommentRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void storeComment(Comment comment) {

        String sql = """
            INSERT INTO comments (author, text)
            VALUES (?, ?)
            """;

        jdbcTemplate.update(
            sql,
            comment.getAuthor(),
            comment.getText()
        );
    }
}
```

你现在不需要特地学习 `JdbcTemplate`，只需要观察 SQL 出现在哪里。

它出现在 Repository 中。

假设有一天，你需要修改 Database Table 的名称。

```
INSERT INTO comments
```

变成：

```
INSERT INTO user_comments
```

你只需要修改 Repository 中相应的 SQL。

`CommentService` 仍然可以保持原样。

```
commentRepository.storeComment(comment);
```

这也呼应了 Section 4.1 学习的 Decoupling 和 Abstraction。

**Repository 负责数据如何被保存、读取、修改和删除。**

------

### **4.3.6 那么 CommentNotificationProxy 应该使用什么？**

现在我们已经有了：

```
@Service
public class CommentService {
}
```

以及：

```
@Repository
public class DBCommentRepository {
}
```

那负责发送 Email 的 `EmailCommentNotificationProxy` 呢？

你可能会猜测 Spring 是不是也提供了一个这样的 Annotation。

```
@Proxy
public class EmailCommentNotificationProxy {
}
```

实际上，Spring 并没有为这里这种 Proxy Responsibility 提供专门的 Stereotype Annotation。

因此，我们继续使用通用的 `@Component`。

```
@Component
public class EmailCommentNotificationProxy
        implements CommentNotificationProxy {

    @Override
    public void sendComment(Comment comment) {

        System.out.println(
            "Sending email: " + comment.getText()
        );
    }
}
```

这也是为什么即使 Spring 已经提供了 `@Service` 和 `@Repository`，我们仍然需要 `@Component`。

当一个 Object 需要由 Spring 管理，但是没有合适的专用 Stereotype Annotation 时，就可以使用 `@Component`。

------

### **4.3.7 理解书中的 Figure 4.12**

现在我们重新看一下整个 Application 的设计。

```mermaid

flowchart TD
    A["@Service<br/>CommentService<br/>publishComment()"]

    B["&lt;&lt;interface&gt;&gt;<br/>CommentRepository<br/>storeComment()"]

    C["&lt;&lt;interface&gt;&gt;<br/>CommentNotificationProxy<br/>sendComment()"]

    D["@Repository<br/>DBCommentRepository"]

    E["@Component<br/>EmailCommentNotificationProxy"]

    A -->|"Uses"| B
    A -->|"Uses"| C

    D -.->|"Implements"| B
    E -.->|"Implements"| C

    style A fill:#dbeafe,stroke:#2563eb,color:#000
    style D fill:#dcfce7,stroke:#16a34a,color:#000
    style E fill:#fef3c7,stroke:#d97706,color:#000

```

| Class                           | Annotation    | Responsibility               |
| ------------------------------- | ------------- | ---------------------------- |
| `CommentService`                | `@Service`    | 决定发布 Comment 的完整流程  |
| `DBCommentRepository`           | `@Repository` | 负责与 Database 交互         |
| `EmailCommentNotificationProxy` | `@Component`  | 负责与外部 Email System 交互 |

这里还有一个非常值得注意的细节。

**为什么两个 Interface 都没有 Annotation？**

```
public interface CommentRepository {

    void storeComment(Comment comment);
}
public interface CommentNotificationProxy {

    void sendComment(Comment comment);
}
```

因为 Interface 在这里负责定义 Contract。

Spring 需要创建 Object，而普通 Java Interface 本身无法直接被 Instantiate。

你无法这样做：

```
new CommentRepository(); // Compilation error
```

但是你可以这样做：

```
new DBCommentRepository();
```

因此，在本章使用的 Component Scanning 机制中，我们将 Stereotype Annotation 放在具体的 Implementation Class 上。

```
@Repository
public class DBCommentRepository implements CommentRepository {
}
```

之后 Spring 仍然可以通过 Interface Type 完成 Dependency Injection。

这正是 Section 4.2 教给我们的知识。

> 将来你学习 Spring Data JPA 或 MyBatis 时，可能会看到 Framework 直接为 Interface 创建 Proxy Object。那涉及额外的注册机制，与本章普通的 Component Scanning 有所区别。

------

### **4.3.8 Spring 内部是如何识别 @Service 和 @Repository 的？**

这一部分是我额外补充的，帮助你理解背后的原理。

你可能会有一个疑问。

在 Chapter 2，我们学习了 Spring 通过 `@ComponentScan` 寻找被 `@Component` 标记的 Class。

```
@Configuration
@ComponentScan(basePackages = "com.example")
public class ProjectConfig {
}
```

但是现在我们已经将 `@Component` 删除了。

```
@Service
public class CommentService {
}
```

为什么 Spring 仍然能够找到它？

答案就在 `@Service` 自己的 Source Code 中。

**看看 @Service 的定义**

如果你在 IntelliJ IDEA 中按住 `Command` 并点击 `@Service`，你会看到类似下面的代码。

```
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Component
public @interface Service {

    @AliasFor(annotation = Component.class)
    String value() default "";
}
```

注意这一行。

```
@Component
public @interface Service
```

原来，**`@Service` 自己也被 `@Component` 标记了。**

同样的，我们看看 `@Repository`。

```
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
@Documented
@Component
public @interface Repository {

    @AliasFor(annotation = Component.class)
    String value() default "";
}
```

它同样被 `@Component` 标记了。

**Meta-Annotation**

当一个 Annotation 被用来标记另一个 Annotation 时，我们称它为 **Meta-Annotation**。

```mermaid

flowchart BT
    A["CommentService"]
    B["@Service"]
    C["@Component"]

    D["DBCommentRepository"]
    E["@Repository"]

    A -->|"Annotated with"| B
    B -->|"Annotated with"| C

    D -->|"Annotated with"| E
    E -->|"Annotated with"| C

```

Spring 在进行 Component Scanning 的时候，也会检查这种 Meta-Annotation 关系。

所以当 Spring 遇到：

```
@Service
public class CommentService {
}
```

它能够发现 `@Service` 上面存在 `@Component`，于是将这个 Class 识别为 Component 候选，并注册相应的 Bean Definition。

这就是为什么你不需要同时写：

```
@Component
@Service
public class CommentService {
}
```

只需要写：

```
@Service
public class CommentService {
}
```

就足够了。

------

### **4.3.9 它们真的只有名称上的区别吗？**

这是一个面试中也经常出现的问题。

假设我故意将代码写成这样：

```
@Repository
public class CommentService {
}
@Service
public class DBCommentRepository {
}
```

Application 还能不能正常运行？

**在本章的例子中，可以。**

Spring 仍然可以识别这些 Class，并创建相应的 Bean。

Spring 不会因为你在 `@Repository` 中编写了 Business Logic，就自动阻止你。

Annotation 本身也不会替你检查 Class 的设计是否合理。

但是，这样写会误导其他 Developer，让他们错误理解这些 Class 的 Responsibility。

另外，在真实项目中，`@Repository` 还存在一个额外的重要用途。

**Exception Translation**

假设你使用不同的 Data Access 技术。

- JDBC
- Hibernate
- JPA

它们可能抛出不同类型的 Exception。

Spring 提供了一套统一的 `DataAccessException` Hierarchy，让 Application 可以使用较为统一的方式处理 Data Access 相关的问题。

在配置了相应的 Exception Translation 机制后，`@Repository` 可以作为识别需要进行这种处理的 Class 的标记。

例如：

```mermaid

flowchart TD
    A["Persistence Technology Exception"]
    B["@Repository Bean"]
    C["Spring Exception Translation"]
    D["DataAccessException hierarchy"]

    A --> B
    B --> C
    C --> D

```

目前你只需要知道存在这个额外功能即可，等以后学习 Data Access 时再深入理解。

| 特性                                            | `@Component` | `@Service` | `@Repository` |
| ----------------------------------------------- | ------------ | ---------- | ------------- |
| 可以被 Component Scan 发现                      | ✅            | ✅          | ✅             |
| 可以注册为 Spring Bean                          | ✅            | ✅          | ✅             |
| 支持 Dependency Injection                       | ✅            | ✅          | ✅             |
| 明确标记 Business Logic Responsibility          | ❌            | ✅          | ❌             |
| 明确标记 Data Persistence Responsibility        | ❌            | ❌          | ✅             |
| 可作为 Persistence Exception Translation 的标记 | ❌            | ❌          | ✅             |

------

### **4.3.10 如何在真实项目中选择 Annotation？**

以后当你创建一个 Class 的时候，可以按照下面的思路判断。

```mermaid

flowchart TD
    A["Do I want Spring to manage this object?"]

    A -->|"No"| B["No stereotype annotation needed"]
    A -->|"Yes"| C{"What is its responsibility?"}

    C -->|"Implement Use Cases"| D["@Service"]
    C -->|"Manage Data Persistence"| E["@Repository"]
    C -->|"No specific stereotype fits"| F["@Component"]

    style D fill:#dbeafe,stroke:#2563eb,color:#000
    style E fill:#dcfce7,stroke:#16a34a,color:#000
    style F fill:#fef3c7,stroke:#d97706,color:#000

```

例如，我们扩展一下目前的 Instagram 项目。

| Class                    | Annotation    |
| ------------------------ | ------------- |
| `CommentService`         | `@Service`    |
| `UserService`            | `@Service`    |
| `OrderService`           | `@Service`    |
| `DBCommentRepository`    | `@Repository` |
| `DBUserRepository`       | `@Repository` |
| `EmailNotificationProxy` | `@Component`  |
| `SmsNotificationProxy`   | `@Component`  |
| `Comment`                | 不需要        |
| `User`                   | 不需要        |

最后两个 `Comment` 和 `User` 是 Model，负责表示 Application 所处理的数据。

通常每当用户发布一条新的 Comment，我们就创建一个新的 Comment Object。

```
Comment comment = new Comment();

comment.setAuthor("Alex");
comment.setText("Hello!");
```

它们无需像 Service 那样作为 Spring Bean 进行管理。

------

### **4.3.11 将整个 Chapter 4 串联起来**

其实 Chapter 4 的三个 Section 存在非常清晰的递进关系。

```mermaid

flowchart TD
    A["4.1 Using interfaces to define contracts"]
    B["Define what each object must do"]
    C["4.2 Using dependency injection with abstractions"]
    D["Let Spring provide the implementation"]
    E["4.3 Focusing on object responsibilities"]
    F["Explicitly identify each object's role"]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F

```

**Section 4.1 — 定义 Contract**

```
public interface CommentRepository {

    void storeComment(Comment comment);
}
```

让不同的 Implementation 遵守相同的 Contract，降低 Coupling。

**Section 4.2 — 注入 Implementation**

```
public CommentService(CommentRepository repository) {
    this.repository = repository;
}
```

让 Spring 寻找符合 Interface Type 的 Bean，并完成 Dependency Injection。

**Section 4.3 — 明确 Responsibility**

```
@Service
public class CommentService {
}
@Repository
public class DBCommentRepository implements CommentRepository {
}
```

让阅读代码的 Developer 能够快速理解每一个 Object 在 Application 中扮演的角色。

------

### **4.3.12 总结**

如果你只想记住这一节最重要的知识，可以记住下面三个问题。

| Annotation    | 它表达的意思                                 |
| ------------- | -------------------------------------------- |
| `@Component`  | 我是一个需要由 Spring 管理的 Component。     |
| `@Service`    | 我负责实现 Application 的 Use Case。         |
| `@Repository` | 我负责管理 Application 的 Data Persistence。 |

三者都可以让 Spring 创建和管理 Bean。

而 `@Service` 和 `@Repository` 本身也都被 `@Component` 标记，这就是为什么它们能够被 Component Scanning 发现。

**Chapter 4 真正希望培养你的能力，是如何运用 Java 的 Abstraction、Spring 的 Dependency Injection，以及清晰的 Object Responsibility，设计一个容易理解、容易修改、容易扩展的 Application。**