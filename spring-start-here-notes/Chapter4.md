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