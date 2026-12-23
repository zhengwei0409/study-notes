# 3 Transport Layer

## 3.0 Chapter Overview

这一章的开篇主要是在告诉你：**为什么网络需要 Transport Layer，以及 Transport Layer 必须解决哪些核心问题。**

### 3.0.1 Transport Layer 在整个网络中的位置

在 Chapter 2，我们主要从 Application Layer 的角度学习网络，例如 HTTP、DNS 和 Socket Programming。

现在，我们往下一层走：

```
Application Layer     ← Chapter 2
        ↕
Transport Layer       ← Chapter 3
        ↕
Network Layer         ← Chapter 4 & 5
        ↕
Link Layer
        ↕
Physical Layer
```

Transport Layer 位于 Application Layer 和 Network Layer 之间，负责为不同 Host 上运行的 Application Process 提供通信服务。

例如，当你使用 Spring Boot 开发一个 Web Server 时，你只需要关心如何处理 HTTP Request，而 Transport Layer 则负责底层的数据传输。

但这种传输并不像表面看起来那么简单。

------

### 3.0.2 Transport Layer 要解决的三个核心问题

整个 Chapter 3 基本上围绕以下三个问题展开。

书中的 **Figure 3.1** 展示了 Logical Communication 和实际数据传输路径之间的区别。

![CleanShot 2026-12-19 at 2.30.19 PM](./assets/CleanShot%202026-12-19%20at%202.30.19%20PM.png)

从 Application 的角度看，两个 Transport Layer 仿佛直接相连，不需要知道中间经过哪些 Router。

![CleanShot 2026-12-19 at 2.30.05 PM](./assets/CleanShot%202026-12-19%20at%202.30.05%20PM.png)

**问题一：如何让不同电脑上的 Process 互相通信？**

假设你的电脑正在同时运行：

- Chrome
- WhatsApp
- Spotify

它们都在通过网络接收数据。

Network Layer 可以通过 IP Address 将数据送到你的电脑。但是，数据到达电脑之后，应该交给哪个 Application Process 呢？

```
                    你的电脑
               ┌──────────────────┐
               │ Chrome           │
               │ WhatsApp         │
               │ Spotify          │
               ├──────────────────┤
               │ Transport Layer  │
               ├──────────────────┤
网络 ─────────→ │ Network Layer    │
               └──────────────────┘
```

这就是 Transport Layer 的第一个职责。

| Layer           | 通信范围           |
| --------------- | ------------------ |
| Network Layer   | Host-to-Host       |
| Transport Layer | Process-to-Process |

Transport Layer 利用 Port Number 等信息，将收到的数据交给正确的 Socket。

这个机制将在 **3.2 Multiplexing and Demultiplexing** 中介绍。

------

**问题二：如何在不可靠的网络上实现可靠的通信？**

现实中的网络并不完美。

假设你的 Application 想发送三组数据：

```
Sender                         Receiver

Data 1 ──────────────────────→ Data 1

Data 2 ────────── ✕

Data 3 ──────────────────────→ Data 3
```

在传输过程中，Data 2 丢失了。

除此之外，网络还可能出现：

- Packet Loss
- Data Corruption
- Out-of-order Delivery
- Duplicate Delivery

如果你正在下载一个 Java JAR 文件，哪怕只有一小部分数据丢失，也可能导致整个文件无法正常使用。

那么，**如何在一个本身不可靠的网络上，建立可靠的通信服务？**

Transport Layer 可以通过一系列机制解决这些问题，例如：

- Checksum
- Sequence Number
- Acknowledgment (ACK)
- Retransmission
- Timeout

这就是 **Reliable Data Transfer**。

你将在 3.4 学习这些机制是如何一步一步设计出来的，然后在 3.5 学习 TCP 如何实际运用它们。

这也是 TCP 与 UDP 的主要区别之一：TCP 提供可靠、有序的数据传输，而 UDP 本身不提供这种保证。

------

**问题三：如何避免网络出现 Congestion？**

想象很多电脑同时向同一个 Router 发送数据。

```
Computer A ──┐
Computer B ──┤
Computer C ──┼──→ Router ──→ Internet
Computer D ──┤
Computer E ──┘
```

假设所有电脑总共以 500 Mbps 的速度发送数据，但 Router 的输出 Link 只能处理 100 Mbps。

那么便可能发生：

1. Packet 在 Router 中排队。
2. Queuing Delay 增加。
3. Buffer 被填满。
4. Packet 被丢弃。

这就是 **Network Congestion**。

如果每个 Sender 都不顾网络状况，拼命地发送数据，整个网络的通信效率反而可能下降。

因此，像 TCP 这样的 Transport Protocol 需要根据网络状况动态调整发送速度。

这就是 **Congestion Control**，将在 3.6 和 3.7 详细介绍。

------

### 3.0.3 这一章的教学方式

作者特意采用了一种很值得注意的教学方式：**先学习原理，再学习实际 Protocol 如何实现这些原理。**

| 原理与问题                       | 实际 Protocol                     |
| -------------------------------- | --------------------------------- |
| Process-to-Process Communication | UDP                               |
| Reliable Data Transfer           | TCP                               |
| Congestion Control               | TCP Congestion Control Algorithms |

作者不会一开始就让你背诵 TCP 的各种机制，而是先让你理解这些机制为什么需要存在，再解释它们是如何被设计出来的。

例如，学习 Retransmission 时，你不仅会知道 TCP 会重新发送丢失的数据，还会逐渐理解：

- Sender 怎么知道数据丢失了？
- 如果 ACK 也丢失了怎么办？
- 应该等待多久才重新发送？
- 如何避免 Receiver 重复处理数据？

这正是从 first principles 学习 Transport Layer 的过程。

### 3.0.4 与你之前学习的 Socket Programming 的关系

在 Chapter 2.6，你已经学习了 Application 如何通过 Socket 使用 TCP 和 UDP。

Chapter 2 教你的是：

> 如何使用 Transport Layer 提供的服务？

Chapter 3 教你的是：

> Transport Layer 在底层究竟是如何实现这些服务的？

就像你之前学习 Java Backend 时，使用 Spring Boot 可以轻松处理 HTTP Request，但学习 Tomcat 和 Servlet 之后，你才真正理解背后的运行机制。

这里也是一样的。Chapter 3 将帮助你打开 TCP 和 UDP 的 **Black Box**。

------

**一句话总结：** Transport Layer 不仅负责将数据交给正确的 Application Process，还可以通过不同的 Protocol，在不可靠且资源有限的网络上提供可靠、有序、高效的通信服务。

## 3.1 Introduction and Transport-Layer Services

这一节主要是在复习 Chapter 1 和 Chapter 2 中关于 **Transport Layer** 的知识，并进一步解释它在整个 network architecture 中扮演什么角色。

**1. Transport Layer 到底是做什么的？**

假设你在马来西亚使用 Browser，向位于美国的 Web Server 发送一个 HTTP Request。

从 Application Developer 的角度来看，事情很简单：

- Browser 发送 HTTP Request。
- Web Server 接收 HTTP Request。
- Web Server 返回 HTTP Response。

但实际上，这些数据需要经过许多 Router、ISP，以及不同类型的 Network Link，才能抵达目的地。

那么，难道 Application Developer 在发送数据时，需要知道这些数据经过了哪些 Router、使用哪条光纤吗？

**不需要。这正是 Transport Layer 提供的 abstraction。**

Transport Layer 让运行在不同 Host 上的 Application Process，能够像直接连接在一起一样进行通信。

**2. Logical Communication**

这是本节最重要的概念。

书中的 **Figure 3.1** 展示了 Logical Communication 和实际数据传输路径之间的区别。

你可以切换两种视角进行比较：

- **Logical Communication：** Application 所感受到的通信方式。
- **Actual Path：** 数据在现实网络中经过的传输路径。

之所以称为 **Logical**，是因为这种直接连接的关系存在于概念上，而不是物理上。

这也是 Layered Architecture 的核心设计思想：每一层通过提供 abstraction，让上一层不必关心底层的实现细节。

**3. Transport-Layer Protocol 在哪里运行？**

书中特别强调，Transport-Layer Protocol 是在 **End Systems** 中实现的，而不是在中间的 Router 中实现的。

| 设备        | 包含的 Layer                                    |
| ----------- | ----------------------------------------------- |
| Laptop      | Application、Transport、Network、Link、Physical |
| Web Server  | Application、Transport、Network、Link、Physical |
| 普通 Router | Network、Link、Physical                         |

普通 Router 的主要任务是将数据转发到下一站，而不是负责两个 Application Process 之间的通信。

因此，TCP 的可靠传输、重传等机制，主要由发送端和接收端共同完成，而不是由中间的 Router 完成。

> 这里讨论的是基本的 Router 转发模型。现实中的 NAT、Firewall 等设备也可能检查 Transport-Layer Header。

**4. Transport Layer 如何处理数据？**

假设 Application Layer 想发送一份数据。

**发送端（Sending Side）**

Transport Layer 会：

1. 接收 Application Layer 提供的数据。
2. 必要时将数据分成较小的 Data Chunk。
3. 为每个 Data Chunk 添加 Transport-Layer Header，形成 Segment。
4. 将 Segment 交给 Network Layer。
5. Network Layer 添加自己的 Header，形成 Datagram。

```
Application Layer
┌───────────────────────────┐
│    Application Data       │
└───────────────────────────┘
              ↓
Transport Layer
┌────────────┬──────────────┐
│ TCP Header │     Data     │  Segment
└────────────┴──────────────┘
              ↓
Network Layer
┌───────────┬────────────┬──────────────┐
│ IP Header │ TCP Header │     Data     │  Datagram
└───────────┴────────────┴──────────────┘
```

这个一层一层添加 Header 的过程，就是之前 Chapter 1 学过的 **Encapsulation**。

这里以 TCP 为例。TCP 实际上处理的是 Byte Stream，因此一个 Application Message 不一定对应一个 TCP Segment，也可能被拆分到多个 Segment 中。

**接收端（Receiving Side）**

接收端则执行相反的操作：

1. Network Layer 从 Datagram 中提取 Segment。
2. Transport Layer 处理 Segment。
3. 将处理好的 Application Data 提供给对应的 Application Process。

这个过程称为 **Decapsulation**。

**5. 不同的 Transport-Layer Protocol 提供不同的 Service**

Transport Layer 不是一个具体的 Protocol，而是 Network Architecture 中的一层。

这一层可以包含多个 Protocol，例如 TCP 和 UDP。

| Service                | TCP  | UDP  |
| ---------------------- | ---- | ---- |
| Connection-oriented    | Yes  | No   |
| Reliable Data Transfer | Yes  | No   |
| In-order Delivery      | Yes  | No   |
| Flow Control           | Yes  | No   |
| Congestion Control     | Yes  | No   |

不同的 Application 可以根据自己的需求选择不同的 Transport-Layer Protocol。

这也解释了为什么之前学习 Socket Programming 时，我们需要选择 TCP Socket 或 UDP Socket：**我们实际上是在选择 Application 所需要的 Transport-Layer Services。**

**Summary**

这一小节最重要的是理解：

- **Transport Layer** 为不同 Host 上的 Application Process 提供 Logical Communication。
- **Logical Communication** 隐藏了底层网络的复杂性。
- Transport-Layer Protocol 主要运行在 End Systems，而不是中间的 Router。
- Transport Layer 负责处理 Segment，并利用 Network Layer 传输数据。
- TCP 和 UDP 提供不同的 Transport-Layer Services。

下一节 **3.1.1 Relationship Between Transport and Network Layers** 将进一步回答一个非常关键的问题：既然 Network Layer 已经可以传输数据了，为什么我们还需要 Transport Layer？

### 3.1.1 Relationship Between Transport and Network Layers

在上一节，我们学习了 Transport Layer 提供 **logical communication between application processes**。

但是，你可能会有一个疑问：

> 既然 Network Layer 已经负责将数据从一台 computer 发送到另一台 computer，为什么我们还需要 Transport Layer？

这就是这一节想要解决的核心问题。

------

**1. Network Layer 和 Transport Layer 有什么区别？**

假设你的 MacBook 同时运行着三个 applications：

- Chrome
- Spotify
- WhatsApp

而另一台 Server 也同时运行着多个 applications。

```mermaid
flowchart TB
    subgraph A["Your MacBook — Host A"]
        direction TB
        A1[Chrome]
        A2[Spotify]
        A3[WhatsApp]
        AT[Transport Layer]
        AN[Network Layer]
        A1 --> AT
        A2 --> AT
        A3 --> AT
        AT --> AN
    end

    subgraph B["Server — Host B"]
        direction BT
        BN[Network Layer]
        BT[Transport Layer]
        B1[Web Server]
        B2[Music Service]
        B3[Chat Service]
        BN --> BT
        BT --> B1
        BT --> B2
        BT --> B3
    end

    AN -->|Internet| BN

    style AT fill:#dbeafe,stroke:#3b82f6,color:#111
    style BT fill:#dbeafe,stroke:#3b82f6,color:#111
    style AN fill:#dcfce7,stroke:#22c55e,color:#111
    style BN fill:#dcfce7,stroke:#22c55e,color:#111
```

假设 Chrome 发送一个 HTTP Request 给 Web Server。

Network Layer 可以帮助 Chrome 将数据送到正确的 Server。

但是，问题来了。

**当数据到达 Server 时，应该交给哪一个 application？**

- Web Server？
- Music Service？
- Chat Service？

仅仅知道目的地的 IP address 并不足够，因为它们都运行在同一台 Server 上。

这就是为什么我们需要 Transport Layer。

|               | Network Layer        | Transport Layer                      |
| ------------- | -------------------- | ------------------------------------ |
| Communication | Host-to-Host         | Process-to-Process                   |
| 负责什么      | 将数据送到正确的主机 | 将数据交给正确的 application process |
| Addressing    | IP address           | Port number 等信息                   |
| Protocol      | IP                   | TCP、UDP                             |
| Data unit     | Datagram             | Segment                              |

这里的 **Process** 可以简单理解为一个正在运行的 program instance。

所以，Transport Layer 在 Network Layer 所提供的服务之上，进一步实现了 Process-to-Process communication。

------

**2. 书中的 Household Analogy**

为了让你更容易理解，作者讲了一个关于两个家庭的故事。

**故事的背景**

在美国有两个家庭，一个住在 West Coast，另一个住在 East Coast。

每个家庭都有 12 个孩子，而且这两个家庭的孩子互相都是表兄弟姐妹。

他们非常喜欢互相写信。

每个星期，每一个孩子都会写一封信给另一个家庭的每一个孩子。

所以，每个家庭每个星期都会寄出：

\(12 \times 12 = 144 \text{ letters}\)

但是，如果每个孩子都需要自己跑去邮局寄信，那就非常麻烦。

于是，两个家庭分别安排了一个孩子负责处理信件。

- **Ann** 负责 West Coast 家庭。
- **Bill** 负责 East Coast 家庭。

他们的工作包括收集家里的信件、交给邮递员，以及收到信件后分发给正确的家庭成员。

```mermaid
flowchart TB
    subgraph W["West Coast House"]
        W1[Child A]
        W2[Child B]
        W3[Child C]
        W4[...]
        Ann[Ann]
        W1 --> Ann
        W2 --> Ann
        W3 --> Ann
        W4 --> Ann
    end

    Ann --> P1[Local Post Office]
    P1 --> P2[Mail Distribution Center]
    P2 --> P3[Local Post Office]
    P3 --> Bill

    subgraph E["East Coast House"]
        Bill[Bill]
        E1[Child D]
        E2[Child E]
        E3[Child F]
        E4[...]
        Bill --> E1
        Bill --> E2
        Bill --> E3
        Bill --> E4
    end

    style Ann fill:#dbeafe,stroke:#3b82f6,color:#111
    style Bill fill:#dbeafe,stroke:#3b82f6,color:#111
    style P1 fill:#dcfce7,stroke:#22c55e,color:#111
    style P2 fill:#dcfce7,stroke:#22c55e,color:#111
    style P3 fill:#dcfce7,stroke:#22c55e,color:#111
```

假设 Child A 想要寄信给 Child E。

整个过程如下：

1. Child A 写好信，并注明收件人。
2. Child A 将信交给 Ann。
3. Ann 将信交给 Postal Service。
4. Postal Service 将信送到 East Coast House。
5. Bill 收到信件。
6. Bill 根据收件人的名字，将信交给 Child E。

注意这里的分工。

Postal Service 负责的是 **House-to-House delivery**。

Ann 和 Bill 负责的是 **Person-to-Person delivery**，其中跨家庭的运输工作依赖 Postal Service 完成。

**对应到 Computer Networking**

| Household Analogy         | Computer Networking      |
| ------------------------- | ------------------------ |
| Houses                    | Hosts / End Systems      |
| Children                  | Application Processes    |
| Letters in envelopes      | Application Messages     |
| Ann and Bill              | Transport-Layer Protocol |
| Postal Service            | Network-Layer Protocol   |
| House address             | IP Address               |
| Recipient name            | Port Number（类比）      |
| Intermediate Mail Centers | Routers                  |

这就是作者想让你理解的区别。

------

**3. 为什么叫 Logical Communication？**

现在，假设你是 Child A。

从你的角度来看，你只需要写一封信给 Child E，然后交给 Ann，过了一段时间就会收到 Child E 的回复。

你不需要知道：

- Ann 什么时候将信交给邮递员。
- 信件经过了哪些邮局。
- 信件是通过飞机还是卡车运输。
- Bill 如何分发信件。

从你的角度来看，你就像在直接和 Child E 通信一样。

这就是 **Logical Communication**。

对应到 Computer Networking，也是一样的。

```mermaid
flowchart TB
    subgraph A["Host A"]
        A1[Application Process]
        A2[Transport Layer]
        A3[Network Layer]
        A1 --> A2 --> A3
    end

    subgraph Core["Network Core"]
        R1[Router 1] --> R2[Router 2] --> R3[Router 3]
    end

    subgraph B["Host B"]
        B3[Network Layer]
        B2[Transport Layer]
        B1[Application Process]
        B3 --> B2 --> B1
    end

    A3 --> R1
    R3 --> B3

    A2 <-.->|Process-to-Process Logical Communication| B2
    A3 <-.->|Host-to-Host Logical Communication| B3

    style A2 fill:#dbeafe,stroke:#3b82f6,color:#111
    style B2 fill:#dbeafe,stroke:#3b82f6,color:#111
    style A3 fill:#dcfce7,stroke:#22c55e,color:#111
    style B3 fill:#dcfce7,stroke:#22c55e,color:#111
```

虚线代表 Logical Communication，实线代表实际的数据传递过程（省略了 Link Layer 和 Physical Layer）。

还记得你之前学习的 Socket Programming 吗？

```
Socket socket = new Socket("example.com", 80);

OutputStream out = socket.getOutputStream();

out.write(data);
```

作为 Java Developer，你只需要告诉 Socket：

- 数据要发送给哪一个 Host。
- 数据要发送到哪一个 Port。
- 要发送什么数据。

你不需要亲自控制数据经过哪些 Routers。

这就是 Transport Layer 提供给 Application Layer 的 **Abstraction**。

------

**4. Transport Layer 运行在哪里？**

回到刚才的故事。

Ann 和 Bill 的所有工作，都发生在各自的家里。

Ann 不会亲自跑去中间的邮局帮忙分类信件，也不会驾驶卡车将信件运送到另一个城市。

同样的道理，Transport-Layer Protocols 主要运行在 **End Systems**。

| Device | Application | Transport | Network | Link | Physical |
| ------ | ----------- | --------- | ------- | ---- | -------- |
| Client | ✅           | ✅         | ✅       | ✅    | ✅        |
| Router |             |           | ✅       | ✅    | ✅        |
| Router |             |           | ✅       | ✅    | ✅        |
| Server | ✅           | ✅         | ✅       | ✅    | ✅        |

这是书中采用的基本 Internet architecture model。

Transport Layer 负责：

- 在 Sender 端，从 Application Process 接收数据，并交给 Network Layer。
- 在 Receiver 端，从 Network Layer 接收数据，并交给正确的 Application Process。

而数据在 Network Core 中如何移动、经过哪些 Routers，则由 Network Layer 负责。

普通 Router 在执行基本的 IP forwarding 时，不需要理解 TCP 或 UDP 的内容。

> 补充一点，现实中具有 NAT、Firewall 等功能的设备可能会检查甚至修改 Transport Layer Header。这里作者讨论的是基本的 Router forwarding model。

------

**5. 为什么需要不同的 Transport-Layer Protocols？**

作者接着延续了刚才的家庭故事。

有一天，Ann 和 Bill 去度假了。

于是，两个家庭分别安排了另外两个孩子代替他们。

- Susan
- Harvey

但是 Susan 和 Harvey 年纪比较小，做事情没有那么可靠。

他们可能：

- 没有那么频繁地收集信件。
- 偶尔弄丢信件。
- 甚至让家里的狗把信件咬烂了。

虽然底层使用的依然是同一个 Postal Service，但是家庭成员所获得的服务已经不同了。

这就引出了一个重要概念。

**Service Model**

**Service Model 描述一个 Layer 或 Protocol 向上层提供哪些服务，以及能够作出哪些保证。**

在 Internet 中，不同的 Transport-Layer Protocols 可以提供不同的 Service Models。

例如：

| Service                          | TCP  | UDP  |
| -------------------------------- | ---- | ---- |
| Process-to-Process Communication | ✅    | ✅    |
| Reliable Data Transfer           | ✅    | ❌    |
| In-order Delivery                | ✅    | ❌    |
| Connection-oriented              | ✅    | ❌    |
| Flow Control                     | ✅    | ❌    |
| Congestion Control               | ✅    | ❌    |
| Guaranteed Delay                 | ❌    | ❌    |
| Guaranteed Bandwidth             | ❌    | ❌    |

两者都可以使用相同的 Network-Layer Protocol，也就是 IP。

```mermaid
flowchart TB
    A[Application Layer]
    A --> TCP[TCP]
    A --> UDP[UDP]
    TCP --> IP[IP]
    UDP --> IP
    IP --> L[Link Layer]
    L --> P[Physical Layer]

    style TCP fill:#dbeafe,stroke:#3b82f6,color:#111
    style UDP fill:#dbeafe,stroke:#3b82f6,color:#111
    style IP fill:#dcfce7,stroke:#22c55e,color:#111
```

这也解释了为什么在 Chapter 2 学习 Socket Programming 时，Developer 可以选择创建 TCP Socket 或 UDP Socket。

因为不同的 applications 对服务有不同的需求。

注意，故事中的 Susan 和 Harvey 只是用来说明 Service Model 可以不同。UDP 本身是刻意采用较少机制的设计，并不会像故事中的孩子一样因为粗心而弄丢数据。

------

**6. Transport Layer 的能力会受到 Network Layer 限制吗？**

这是这一节后半部分非常重要的内容。

答案是：

**有些能力会受到限制，但有些能力可以通过 Transport Layer 自己的机制来实现。**

我们分别来看。

**6.1 Transport Layer 无法提供的保证**

假设你要求 Ann：

> 我今天寄出的这封信，必须在三天内送到我的表弟手中。

但是 Postal Service 告诉 Ann：

> 我们可能一天就送到，也可能需要五天，无法保证。

那么，即使 Ann 和 Bill 工作效率再高，他们能够保证三天内送达吗？

显然不能。

因为他们无法控制 Postal Service 的运输过程。

Computer Networking 也是一样的。

*Delay Guarantee*

假设某个 application 要求每一个 message 都必须在 50 ms 内送达。

但是 Network Layer 本身可能因为以下原因产生额外的 delay：

- Network Congestion
- Queuing Delay
- Propagation Delay
- Transmission Delay

如果 Network Layer 无法保证 Maximum Delay，Transport Layer 也无法凭空提供这个保证。

*Bandwidth Guarantee*

假设某个 application 要求至少 100 Mbps 的传输速度。

但是实际 Network Path 中存在一条只有 10 Mbps 的 Link。

```mermaid
flowchart LR
    A[Sender] -->|1 Gbps| R1[Router A]
    R1 -->|10 Mbps| R2[Router B]
    R2 -->|1 Gbps| B[Receiver]

    linkStyle 1 stroke:#ef4444,stroke-width:4px
```

还记得 Chapter 1 学习的 Bottleneck Link 吗？

即使两端都支持 1 Gbps，整个路径的 Throughput 依然受到中间 10 Mbps Link 的限制。

Transport Layer 无法凭空创造额外的 Bandwidth。

------

**6.2 Transport Layer 可以提供底层没有的服务**

现在来到一个非常有意思的问题。

既然 Transport Layer 依赖 Network Layer，那么：

> 如果 Network Layer 本身是不可靠的，Transport Layer 怎么可能提供可靠的数据传输？

这其实就是 Chapter 3 接下来要深入研究的核心问题之一。

*Example 1 — Reliable Data Transfer*

假设 Postal Service 有时候会弄丢信件。

Ann 和 Bill 可以自己设计一套规则：

1. Ann 给每一封信编号。
2. Bill 每收到一封信，就寄一封确认信给 Ann。
3. 如果 Ann 等了一段时间还没收到确认，就重新寄出。
4. 如果 Bill 收到重复编号的信，就丢弃重复的那一份。

即使 Postal Service 偶尔弄丢信件，他们依然可以提高通信的可靠性。

TCP 也使用类似的思想。

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Segment 1
    R-->>S: ACK

    S-xR: Segment 2 — Lost

    Note over S: Timeout

    S->>R: Retransmit Segment 2
    R-->>S: ACK

    S->>R: Segment 3
    R-->>S: ACK
```

这里涉及几个之后会学习的机制：

| Mechanism            | 作用                               |
| -------------------- | ---------------------------------- |
| Sequence Number      | 标识数据的位置，帮助处理顺序和重复 |
| Acknowledgment (ACK) | 确认数据已经收到                   |
| Timeout              | 等待超过一定时间仍未收到确认       |
| Retransmission       | 重新发送可能丢失的数据             |
| Checksum             | 检测部分数据损坏情况               |

通过这些机制，TCP 可以在 Unreliable IP Service 之上提供 Reliable Data Transfer。

当然，Reliable 并不意味着网络永久断开时，TCP 仍然一定能成功送达数据。无法继续传输时，TCP 最终可能向 application 报告错误。

*Example 2 — Confidentiality*

假设 Postal Service 无法保证运输过程中没有人偷看你的信件。

Ann 和 Bill 可以事先约定一种 Encryption 方法。

- Ann 在寄信之前对内容进行 Encryption。
- Postal Service 负责运输。
- Bill 收到之后进行 Decryption。

即使运输过程中有人看到信件，也无法轻易理解里面的内容。

这说明即使 Network Layer 无法提供 Confidentiality，上层依然可以通过 Encryption 提供这种服务。

现实中的例子包括：

- TLS over TCP，例如 HTTPS 使用 HTTP/1.1 或 HTTP/2 时。
- QUIC 内置的 Encryption 机制。

需要注意，TCP 和 UDP 本身都不提供 Encryption。

------

**7. 这一节真正想让你理解的设计思想**

我认为这一节最值得理解的地方，是 Computer Networking 中的 **Layering** 设计思想。

每一个 Layer 都可以：

1. 使用下层提供的服务。
2. 加入自己的处理机制。
3. 向上层提供更丰富的服务。

```mermaid
flowchart BT
    N["Network Layer<br/>Host-to-Host Communication"]
    T["Transport Layer<br/>Process-to-Process Communication<br/>Optional Reliability"]
    A["Application Layer<br/>HTTP, SMTP, DNS"]

    N -->|Provides services| T
    T -->|Provides services| A

    style N fill:#dcfce7,stroke:#22c55e,color:#111
    style T fill:#dbeafe,stroke:#3b82f6,color:#111
    style A fill:#fef3c7,stroke:#f59e0b,color:#111
```

你也可以联系自己之前学习的 Java Backend。

Spring MVC 使用 Servlet API 提供的能力，并在上面加入 Request Mapping、Parameter Binding 等机制，让 Developer 能够使用更方便的方式开发 Web Application。

Computer Networking 也有类似的设计思想。

底层提供基础能力，上层利用这些能力解决更多的问题。

但是，上层仍然受到某些底层资源的限制。

------

**8. Summary Notes**

这一节需要掌握四个核心知识点。

| Concept         | Key Idea                                                     |
| --------------- | ------------------------------------------------------------ |
| Network Layer   | Provides logical communication between hosts.                |
| Transport Layer | Provides logical communication between processes running on different hosts. |
| Location        | Transport-layer protocols operate in end systems.            |
| Service Model   | Different transport protocols can offer different services over the same network layer. |

以及 Transport Layer 和 Network Layer 之间的能力关系：

| Service                      | 当 Network Layer 不提供时，Transport Layer 能否自行实现？ |
| ---------------------------- | --------------------------------------------------------- |
| Reliable Data Transfer       | ✅                                                         |
| In-order Delivery            | ✅                                                         |
| Confidentiality              | ✅                                                         |
| Guaranteed Maximum Delay     | ❌                                                         |
| Guaranteed Minimum Bandwidth | ❌                                                         |

**一句话记住这一节：**

Network Layer 负责把信送到正确的房子，Transport Layer 负责把信交给房子里正确的人，并且可以通过额外的机制提供更丰富的通信服务。

### 3.1.2 Overview of the Transport Layer in the Internet

> 《Computer Networking: A Top-Down Approach》9th Edition，Page 162–163

在上一节 **3.1.1 Relationship Between Transport and Network Layers**，我们已经理解了两个 Layer 之间的关系。

- **Network Layer** 负责 Host-to-Host Communication。
- **Transport Layer** 负责 Process-to-Process Communication。

上一节主要讲的是概念，这一节作者开始带我们看看，在真实的 Internet 中，这些概念是如何实现的。

这一节主要回答四个问题。

1. Internet 提供了哪些 Transport Layer Protocol？
2. 底层的 IP 能够提供什么服务？
3. UDP 和 TCP 在 IP 的基础上增加了什么服务？
4. 为什么 TCP 可以在一个 Unreliable 的 Network Layer 上提供 Reliable Data Transfer？

------

**1. Internet 提供的两个 Transport Layer Protocol**

还记得我们在 Chapter 2 学习 Socket Programming 时，创建 Socket 需要选择使用什么 Protocol 吗？

例如 Python 中。

```
# UDP
clientSocket = socket(AF_INET, SOCK_DGRAM)

# TCP
clientSocket = socket(AF_INET, SOCK_STREAM)
```

当时我们已经接触了两个 Protocol。

|             | UDP                    | TCP                           |
| ----------- | ---------------------- | ----------------------------- |
| Full Name   | User Datagram Protocol | Transmission Control Protocol |
| Connection  | Connectionless         | Connection-oriented           |
| Reliability | Unreliable             | Reliable                      |
| Socket Type | SOCK_DGRAM             | SOCK_STREAM                   |

从整个 Internet Protocol Stack 来看，它们的位置如下。

```mermaid

flowchart TD
    A["Application Layer<br/>HTTP, SMTP, DNS, etc."]

    A --> B["TCP"]
    A --> C["UDP"]

    subgraph Transport["Transport Layer"]
        B
        C
    end

    B --> D["Network Layer<br/>IP"]
    C --> D

    D --> E["Link Layer"]
    E --> F["Physical Layer"]

```

Application Developer 在设计 Network Application 时，需要决定使用哪一种 Transport Protocol。

当然，你作为 Java Backend Developer，平时开发 Spring Boot Application，通常不需要自己手动创建 Socket，因为 Tomcat 等组件已经帮你处理了这些工作。

但底层依然存在这些 Protocol。

例如使用 HTTP/1.1 的 Spring Boot Application。

```mermaid

flowchart TD
    A["Spring Boot Application"]
    B["Embedded Tomcat"]
    C["HTTP/1.1"]
    D["TCP Socket"]
    E["TCP"]
    F["IP"]

    A --> B --> C --> D --> E --> F

```

另外，你之前在 2.6.3 学过的 QUIC，是建立在 UDP 之上的 Transport Protocol，它自己实现了 Reliability、Congestion Control 等机制。这里作者先集中讨论传统的 TCP 和 UDP。

------

**2. Terminology — 为什么有时叫 Segment，有时叫 Datagram？**

作者在这里特意花了一段解释 Terminology，因为不同资料使用的名称可能会让初学者感到混乱。

还记得 Chapter 1 的 Encapsulation 吗？

```mermaid

flowchart TD
    A["Application Layer<br/>Message"]
    B["Transport Layer<br/>Segment"]
    C["Network Layer<br/>Datagram"]
    D["Link Layer<br/>Frame"]
    E["Physical Layer<br/>Bits"]

    A -->|"Add Transport Header"| B
    B -->|"Add IP Header"| C
    C -->|"Add Link Header"| D
    D --> E

```

但如果你去阅读 RFC 或其他 Networking 资料，你可能会看到以下用法。

| Layer / Protocol  | 常见名称 | 本书使用的名称 |
| ----------------- | -------- | -------------- |
| Application Layer | Message  | Message        |
| TCP               | Segment  | Segment        |
| UDP               | Datagram | Segment        |
| IP                | Datagram | Datagram       |
| Link Layer        | Frame    | Frame          |

问题就在于，UDP 和 IP 都可能使用 **Datagram** 这个名称。

为了避免混淆，作者决定在本书中统一使用以下名称。

- **Segment** — TCP 和 UDP 的 Packet。
- **Datagram** — IP 的 Packet。

所以以后你在其他资料看到 UDP Datagram 时，不需要觉得奇怪，它就是本书所说的 UDP Segment。

------

**3. 在理解 TCP 和 UDP 之前，先理解 IP**

这是这一节非常重要的部分。

因为 TCP 和 UDP 都需要依赖底层的 IP 来传输数据，所以我们必须先知道 IP 能够做什么，以及它不能够做什么。

**3.1 什么是 IP？**

**IP（Internet Protocol）** 是 Internet 的 Network Layer Protocol。

它负责提供两个 Host 之间的 Logical Communication。

假设你的 MacBook 想发送数据给一台 Server。

```mermaid

flowchart LR
    A["MacBook<br/>Host A"]
    B["Router 1"]
    C["Router 2"]
    D["Router 3"]
    E["Server<br/>Host B"]

    A --> B --> C --> D --> E

    A -.->|"Logical Communication"| E

```

IP 负责利用 IP Address，让 Datagram 能够经过不同的 Router，尝试到达 Destination Host。

但是，这里有一个非常重要的问题。

**IP 能不能保证数据一定会到达？**

答案是不能。

------

**3.2 Best-Effort Delivery Service**

IP 提供的 Service Model 叫作 **Best-Effort Delivery Service**。

你可以想象有一家非常特别的快递公司。

你把包裹交给它，它告诉你：

> 我会尽力帮你送到目的地，但是我不能保证包裹一定到达，也不能保证送达顺序，更不能保证里面的东西完全没有损坏。

这就是 IP 所提供的服务。

书中强调了三个 IP 无法提供的保证。

*① No Delivery Guarantee*

IP 无法保证每一个 Segment 都能够到达 Destination Host。

例如发送方发送三个 Segment。

```mermaid

sequenceDiagram
    participant A as Sender
    participant R as Router
    participant B as Receiver

    A->>R: Segment 1
    R->>B: Segment 1

    A->>R: Segment 2
    Note over R: Buffer Full<br/>Segment 2 Dropped

    A->>R: Segment 3
    R->>B: Segment 3

```

| Sender    | Receiver  |
| --------- | --------- |
| Segment 1 | Segment 1 |
| Segment 2 | ❌         |
| Segment 3 | Segment 3 |

还记得 Chapter 1 学过的 Packet Loss 吗？

当 Router 的 Buffer 已经满了，新到达的 Packet 就可能被丢弃。

IP 本身不会负责重新发送这个 Packet。

------

*② No Order Guarantee*

即使所有 Segment 都成功到达，IP 也无法保证它们按照发送顺序到达。

例如不同的 Datagram 可能经过不同的路径，遇到不同程度的 Queuing Delay。

```mermaid

flowchart LR
    A["Sender"]
    B["Router A<br/>Heavy Traffic"]
    C["Router B<br/>Light Traffic"]
    D["Receiver"]

    A -->|"Segment 1"| B
    B -->|"100 ms"| D

    A -->|"Segment 2"| C
    C -->|"20 ms"| D

```

最终可能出现这样的情况。

| Sending Order | Arrival Order |
| ------------- | ------------- |
| Segment 1     | Segment 2     |
| Segment 2     | Segment 3     |
| Segment 3     | Segment 1     |

IP 不负责将这些 Segment 重新排列。

------

*③ No Data Integrity Guarantee*

IP 也无法保证 Segment 中的数据完全没有发生改变。

例如因为传输过程中出现 Bit Error。

发送的数据：

```
10110001
```

接收到的数据：

```
10110011
```

其中一个 Bit 发生了变化。

虽然底层的 Link Layer 通常也有自己的 Error Detection 机制，但 IP 并不提供 End-to-End 的 Payload Integrity Guarantee。

补充一点，IPv4 虽然有 Header Checksum，但它只检查 IPv4 Header，并不检查里面整个 Segment 的内容。IPv6 则没有 IP Header Checksum。

------

**3.3 为什么 IP 被称为 Unreliable？**

因为它不提供以上保证。

| Service                  | IP   |
| ------------------------ | ---- |
| Host-to-Host Delivery    | ✅    |
| Guaranteed Delivery      | ❌    |
| In-Order Delivery        | ❌    |
| Data Integrity Guarantee | ❌    |
| Delay Guarantee          | ❌    |
| Bandwidth Guarantee      | ❌    |
| Automatic Retransmission | ❌    |

这里一定要正确理解 **Unreliable** 这个词。

Unreliable 描述的是 Protocol 所提供的保证。

即使你的 Network 在实际运行中成功传输了 99.999% 的 Packet，只要 Protocol 没有承诺可靠交付，它依然属于 Unreliable Service。

------

**4. 既然已经有 IP，为什么还需要 UDP 和 TCP？**

假设你现在的 MacBook 同时运行着以下 Application。

- Chrome 正在下载文件。
- Spotify 正在播放音乐。
- Zoom 正在进行 Video Call。
- IntelliJ IDEA 正在下载 Maven Dependency。

这些 Application 都在使用同一台电脑的网络。

现在，一个 Datagram 从 Internet 到达你的 MacBook。

IP 知道这个 Datagram 应该送到你的 MacBook。

**但是，应该交给哪一个 Application？**

这就是 IP 无法单独解决的问题。

IP Address 可以帮助我们找到 Destination Host，但我们还需要额外的信息找到对应的 Socket。

这就是 Transport Layer 最基本的存在意义。

------

**5. UDP 和 TCP 共同提供的两项基本服务**

根据本书，UDP 和 TCP 都在 IP 的基础上提供了两项最基本的服务。

1. **Process-to-Process Data Delivery**
2. **Error Checking**

**5.1 Process-to-Process Data Delivery**

还记得上一节 Ann 和 Bill 帮兄弟姐妹收发信件的故事吗？

| Household Analogy | Computer Networking  |
| ----------------- | -------------------- |
| House             | Host                 |
| Children          | Processes            |
| House Address     | IP Address           |
| Child's Name      | 类似 Port Number     |
| Ann / Bill        | Transport Layer      |
| Postal Service    | Network Layer        |
| Letters           | Application Messages |

邮局负责把信件送到正确的家庭，Bill 则负责将信件分发给正确的兄弟姐妹。

在 Computer Networking 中，也是类似的逻辑。

```mermaid

flowchart TD
    A["Incoming IP Datagram"]

    A --> B["Network Layer<br/>IP"]

    B --> C["Transport Layer<br/>TCP / UDP"]

    C --> D["Socket A<br/>Port 50001"]
    C --> E["Socket B<br/>Port 50002"]
    C --> F["Socket C<br/>Port 50003"]

    D --> G["Chrome"]
    E --> H["Spotify"]
    F --> I["Zoom"]

```

上面的 Port Number 只是示例。

Transport Layer 会根据 Segment Header 中的信息，例如 Port Number，将数据交给正确的 Socket，Application Process 再从 Socket 读取数据。

整个机制涉及两个重要概念。

*Multiplexing*

发生在 Sending Side。

Transport Layer 从多个 Socket 收集数据，为数据添加相应的 Header，形成 Segment，然后交给 Network Layer。

*Demultiplexing*

发生在 Receiving Side。

Transport Layer 收到 Segment 后，根据 Header 中的信息，判断应该将数据交给哪个 Socket。

```mermaid

flowchart TD
    A["Process A"]
    B["Process B"]
    C["Process C"]

    A --> D["Multiplexing"]
    B --> D
    C --> D

    D --> E["IP Network"]

    E --> F["Demultiplexing"]

    F --> G["Process X"]
    F --> H["Process Y"]
    F --> I["Process Z"]

```

|                | Multiplexing           | Demultiplexing          |
| -------------- | ---------------------- | ----------------------- |
| Location       | Sender                 | Receiver                |
| Direction      | Many to One            | One to Many             |
| Responsibility | 收集不同 Socket 的数据 | 分发数据给对应的 Socket |

下一节 3.2 会详细解释这个机制，包括 TCP 和 UDP 如何使用不同的信息识别 Socket。

------

**5.2 Error Checking**

IP 无法保证数据在传输过程中完全没有损坏。

因此，UDP 和 TCP 都在自己的 Segment Header 中提供了一个用于 Error Detection 的 Field。

它叫作 **Checksum**。

我们先简单理解它的工作原理。

假设发送方想发送以下三个数字。

```
10, 20, 30
```

发送方先计算总和。

```
10 + 20 + 30 = 60
```

然后将数据和计算结果一起发送。

| Data       | Checksum |
| ---------- | -------- |
| 10, 20, 30 | 60       |

假设传输过程中，20 意外变成了 25。

接收方收到以下内容。

| Data       | Checksum |
| ---------- | -------- |
| 10, 25, 30 | 60       |

接收方重新计算。

```
10 + 25 + 30 = 65

65 != 60
```

于是它就知道数据出现了问题。

```mermaid

flowchart TD
    A["Sender Data"]
    B["Calculate Checksum"]
    C["Send Data + Checksum"]
    D["Receiver Recalculates Checksum"]
    E{"Checksum Valid?"}
    F["Accept Data"]
    G["Error Detected"]

    A --> B --> C --> D --> E
    E -->|Yes| F
    E -->|No| G

```

当然，真正的 Internet Checksum 使用的是 16-bit One's Complement Arithmetic，这里只是用简单加法帮助你理解原理。Section 3.3 会详细解释。

而且 Checksum 也无法检测所有可能的错误。

*一个非常重要的区别*

**Error Detection ≠ Error Recovery**

- Error Detection 可以帮助你发现数据损坏。
- Error Recovery 可以帮助你恢复正确的数据。

UDP 提供 Error Detection，但没有内建的 Retransmission 机制。

TCP 则能够通过其他机制恢复丢失或损坏的数据。

这也是为什么 UDP 明明有 Checksum，却仍然属于 Unreliable Protocol。

------

**6. UDP — 提供最基本的 Transport Layer Services**

现在我们终于可以真正理解 UDP 的设计了。

UDP 在 IP 的基础上主要增加了刚刚提到的两项服务。

```mermaid

flowchart BT
    A["IP<br/>Host-to-Host Delivery"]
    B["Multiplexing and Demultiplexing"]
    C["Error Checking"]
    D["UDP"]

    A --> B --> C --> D

```

你可以简单地记成：

**UDP ≈ IP + Process-to-Process Delivery + Error Checking**

UDP 的设计非常简单。

当 Application 将数据交给 UDP 时，UDP 添加自己的 Header，然后将 Segment 交给 IP。

它不会主动负责以下事情。

- 建立 TCP 式的 Connection。
- 确认对方是否成功收到数据。
- 自动重新发送丢失的数据。
- 重新排列乱序到达的数据。
- 根据 Receiver 的处理能力调整发送速度。
- 根据 Network Congestion 调整发送速度。

假设使用 UDP 发送三个 Message。

```mermaid

sequenceDiagram
    participant A as Sender
    participant B as Receiver

    A->>B: Message 1
    A--xB: Message 2
    A->>B: Message 3

    Note over A: No automatic retransmission
    Note over B: Receives Message 1 and 3

```

即使 Message 2 丢失，UDP 也不会自动重新发送。

如果 Application 需要恢复这个 Message，就需要由 Application 或建立在 UDP 上的其他 Protocol 自己实现。

这也是为什么 QUIC 可以使用 UDP，同时提供 Reliable Data Transfer。

------

**7. TCP — 如何在 Unreliable 的 IP 上实现 Reliability？**

这是本节最值得思考的地方。

我们已经知道 TCP 依赖 IP。

但是 IP 会丢失数据、打乱顺序、损坏数据。

那么 TCP 是怎么提供 Reliable Data Transfer 的？

答案是，**TCP 在通信双方的 End Systems 中实现了一套额外的机制，用来发现和处理传输过程中出现的问题。**

**7.1 Reliable Data Transfer**

我们继续使用寄信的例子。

假设你需要寄一本 100 页的书给朋友，但是快递公司规定，每次只能寄一页，而且可能会丢失信件。

你会怎么设计一个可靠的寄送方式？

很自然地，你可能会想到以下方法。

*① Sequence Numbers*

给每一页编号。

```
Page 1
Page 2
Page 3
Page 4
Page 5
```

假设朋友收到的顺序是：

```
1, 3, 4, 5
```

他就能知道 Page 2 丢失了。

如果收到的顺序是：

```
3, 1, 2, 5, 4
```

他也可以根据编号重新排列。

这就是 Sequence Number 的基本思想。

实际的 TCP 使用 Byte Number 来标识数据的位置，而不是简单地为每个 Segment 编号。

*② Acknowledgments（ACK）*

你要求朋友每收到一些数据，就回复一封确认信。

例如：

> 我已经完整收到了前 3 页，接下来需要第 4 页。

这样发送方就知道哪些数据已经成功到达。

TCP 的 Cumulative ACK 也采用类似的思想，ACK Number 通常表示接收方接下来期待的 Byte Number。

*③ Timers*

但是，如果信件丢失了，或者确认信本身丢失了怎么办？

你不能永远等待下去。

因此，你设置一个 Timer。

如果等待了一段时间，仍然没有收到相应的 ACK，就考虑重新发送。

*④ Retransmission*

当 TCP 判断某些数据可能丢失时，就会重新发送相关的数据。

把以上机制结合起来。

```mermaid

sequenceDiagram
    participant A as Sender
    participant B as Receiver

    A->>B: Bytes 1-100
    B-->>A: ACK 101

    A--xB: Bytes 101-200
    A->>B: Bytes 201-300

    B-->>A: ACK 101

    Note over A: Timeout

    A->>B: Retransmit Bytes 101-200
    B-->>A: ACK 301

    Note over B: Bytes 1-300 received in order

```

在这个例子中，即使 Bytes 101–200 丢失了，TCP 仍然能够通过额外的机制恢复数据，并按照正确顺序交给 Application。

这就是 TCP 如何在 Unreliable Network 上提供 Reliable Data Transfer 的基本思想。

当然，如果 Network 长时间中断，TCP 最终也可能报告 Connection Failure。Reliability 并不意味着任何情况下都一定能成功传输。

------

**7.2 Flow Control**

假设现在有一台非常强大的 Server 和一台处理能力比较慢的 Client。

- Server 每秒能够发送 100 MB。
- Client Application 每秒只能读取 10 MB。

如果 Server 一直以 100 MB/s 发送，会发生什么？

```mermaid

flowchart TD
    A["Sender<br/>100 MB/s"]
    B["Receiver Buffer"]
    C["Receiving Application<br/>10 MB/s"]
    D["Buffer Becomes Full"]

    A --> B
    B --> C
    B -.-> D

```

Receiver 的 Buffer 会逐渐被填满。

为了避免这种情况，TCP 提供了 **Flow Control**。

Receiver 会告诉 Sender 自己目前还有多少可用的 Buffer Space。

Sender 根据这个信息限制尚未被确认的数据量。

这个机制涉及一个重要概念，叫作 **Receive Window（rwnd）**。

你可以将其理解为 Receiver 告诉 Sender：

> 我这里暂时还有 5 MB 的空间，你先不要一次发太多过来。

Flow Control 的主要目的就是避免 Sender 压垮 Receiver。

------

**7.3 Congestion Control**

现在考虑另一个问题。

假设 Sender 和 Receiver 都非常强大。

- Sender 可以发送 100 Mbps。
- Receiver 可以接收 100 Mbps。
- 但是中间某一条 Link 只有 10 Mbps。

```mermaid

flowchart LR
    A["Sender<br/>100 Mbps"]
    B["Router A"]
    C["Router B"]
    D["Receiver<br/>100 Mbps"]

    A -->|"100 Mbps"| B
    B -->|"10 Mbps Bottleneck"| C
    C -->|"100 Mbps"| D

```

即使 Receiver 完全有能力接收数据，中间的 Network 也可能承受不了。

更何况，在真实的 Internet 中，可能有成千上万个 Connection 同时竞争同一条 Link。

如果每个人都疯狂地发送数据，就可能导致：

- Queuing Delay 增加。
- Router Buffer 被填满。
- Packet Loss 增加。
- Retransmission 增加。
- Network Congestion 进一步恶化。

因此，TCP 提供了 **Congestion Control**。

它会根据 Network 的状态，例如 Packet Loss、RTT 变化或 ECN 等信号，调整发送行为。

这个机制涉及另一个重要概念，叫作 **Congestion Window（cwnd）**。

作者在这里特别强调，Congestion Control 对整个 Internet 都有好处。

因为每一个 TCP Sender 都需要适当地限制自己发送的数据量，从而减少对共享 Network 的压力。

相比之下，UDP 本身没有内建的 Congestion Control。使用 UDP 的 Application 或上层 Protocol 需要自行负责合理地控制发送速度。

------

**8. Flow Control vs Congestion Control**

这两个概念非常容易混淆，建议你现在就建立正确的理解。

|          | Flow Control          | Congestion Control     |
| -------- | --------------------- | ---------------------- |
| 保护对象 | Receiver              | Network                |
| 问题来源 | Receiver 处理速度太慢 | Network 承载能力不足   |
| 关注什么 | Receiver Buffer Space | Network Congestion     |
| 相关变量 | rwnd                  | cwnd                   |
| 核心问题 | 对方接收得过来吗？    | 中间的网络承受得了吗？ |

```mermaid

flowchart LR
    A["Sender"]
    B["Network<br/>Routers and Links"]
    C["Receiver"]

    A --> B --> C

    D["Congestion Control"]
    E["Flow Control"]

    D -.->|"Protect"| B
    E -.->|"Protect"| C

```

举个生活中的例子。

假设你经营一家仓库，每天需要用货车运送货物给另一家仓库。

- **Flow Control** 关心对方仓库还有没有空间存放货物。
- **Congestion Control** 关心高速公路是不是已经严重堵车。

这两个问题是独立存在的，因此 TCP 两个机制都需要。

------

**9. IP vs UDP vs TCP**

现在我们可以将这一节的所有内容整理起来。

| Service                       | IP   | UDP     | TCP     |
| ----------------------------- | ---- | ------- | ------- |
| Host-to-Host Delivery         | ✅    | 依赖 IP | 依赖 IP |
| Process-to-Process Delivery   | ❌    | ✅       | ✅       |
| Multiplexing / Demultiplexing | ❌¹   | ✅       | ✅       |
| End-to-End Error Checking     | ❌    | ✅²      | ✅       |
| Reliable Data Transfer        | ❌    | ❌       | ✅       |
| In-Order Delivery             | ❌    | ❌       | ✅       |
| Retransmission                | ❌    | ❌       | ✅       |
| Connection-oriented           | ❌    | ❌       | ✅       |
| Flow Control                  | ❌    | ❌       | ✅       |
| Congestion Control            | ❌    | ❌       | ✅       |
| Guaranteed Delay              | ❌    | ❌       | ❌       |
| Guaranteed Bandwidth          | ❌    | ❌       | ❌       |

¹ 这里特指 Transport Layer 的 Socket / Process Multiplexing 和 Demultiplexing。

² UDP Checksum 在 IPv4 中可以省略，在 IPv6 中通常是强制性的。

从 Service 的角度，可以这样理解它们之间的关系。

```mermaid

flowchart TD
    A["IP<br/>Best-Effort Host-to-Host Delivery"]

    A --> B["Transport Layer Basic Services<br/>Process-to-Process Delivery<br/>Error Checking"]

    B --> C["UDP<br/>Connectionless and Unreliable"]

    B --> D["TCP Additional Services"]

    D --> E["Reliable Data Transfer"]
    D --> F["Flow Control"]
    D --> G["Congestion Control"]

    E --> H["TCP<br/>Connection-oriented and Reliable"]
    F --> H
    G --> H

```

注意，TCP 和 UDP 是同一层的 Protocol，TCP 并没有建立在 UDP 之上。上图表达的是它们提供的 Service 之间的关系。

------

**10. 为什么不直接让 IP 提供 Reliability？**

学到这里，你可能会产生一个很自然的问题。

既然 TCP 需要花这么多功夫来解决 IP 的问题，为什么当初设计 Internet 的时候，不直接让 IP 提供 Reliable Data Transfer？

这涉及 Internet Architecture 中一个非常重要的设计思想，叫作 **End-to-End Principle**。

我们可以从三个角度理解。

*① 不同 Application 有不同的需求*

假设你正在下载一个 ZIP 文件。

即使只丢失了一小部分数据，也可能导致整个 ZIP 文件无法正常解压。

但是，如果你正在进行实时 Video Call，一帧画面丢失了，等到一秒后才重新发送过来，可能已经没有播放价值。

不同 Application 对 Reliability 和 Delay 有不同的取舍。

*② 保持 Network Core 相对简单*

如果每一个 Router 都需要为每一个 Connection 长期维护传输状态、记录 ACK、管理 Retransmission，Network Core 的复杂度和资源需求就会增加。

让 End Systems 负责这些工作，可以让 Network Core 专注于 Datagram Forwarding。

*③ End Systems 才能最终确认数据是否成功到达*

即使中间每一段 Link 都提供了可靠传输，也无法完全排除其他位置发生错误的可能性。

通信双方仍然需要进行 End-to-End 的检查。

因此，Internet 的设计允许不同的 Transport Protocol 在共同的 IP Service 之上，实现不同的功能。

这也与上一节 3.1.1 的一个重要结论相呼应。

**上层 Protocol 可以通过额外的机制，在底层没有提供某些服务的情况下，实现这些服务。**

例如：

- IP 没有 Reliability，TCP 可以通过 Retransmission 实现 Reliability。
- IP 没有 Confidentiality，TLS 可以通过 Encryption 提供 Confidentiality。

但是这种能力也有限制。

如果底层 Network 只能提供 10 Mbps 的传输能力，TCP 无法凭空保证 100 Mbps 的 Throughput，也无法保证所有数据都在 10 ms 内到达。

------

**11. 接下来 Chapter 3 会学习什么？**

作者在这一节的最后，其实已经告诉了我们整个 Chapter 3 的学习路线。

他采用的教学方式是先学习通用原理，再学习 TCP 如何具体实现这些原理。

```mermaid

flowchart TD
    A["3.1 Introduction and Transport-Layer Services"]

    A --> B["3.2 Multiplexing and Demultiplexing"]

    B --> C["3.3 Connectionless Transport - UDP"]

    C --> D["3.4 Principles of Reliable Data Transfer"]

    D --> E["3.5 Connection-Oriented Transport - TCP"]

    E --> F["3.6 Principles of Congestion Control"]

    F --> G["3.7 TCP Congestion Control"]

```

| Section | 要解决的核心问题                                          |
| ------- | --------------------------------------------------------- |
| 3.1     | Transport Layer 为什么存在？                              |
| 3.2     | 如何将收到的数据交给正确的 Socket？                       |
| 3.3     | 最基本的 Transport Protocol 如何工作？                    |
| 3.4     | 如何在 Unreliable Channel 上实现 Reliable Data Transfer？ |
| 3.5     | TCP 如何具体实现 Reliability 和 Flow Control？            |
| 3.6     | 为什么会发生 Network Congestion？如何解决？               |
| 3.7     | TCP 如何具体实现 Congestion Control？                     |

所以目前你不需要完全掌握 Sequence Number、ACK、Timer、rwnd、cwnd 的内部算法。后面作者会逐步展开。

------

**12. 总结**

这一节最重要的是建立下面三个认识。

*IP — 负责找到正确的 Host*

提供 Best-Effort Host-to-Host Delivery，但不保证数据一定到达、顺序正确或内容完整。

*UDP — 负责进一步找到正确的 Process*

在 IP 的基础上增加：

- Multiplexing and Demultiplexing
- Error Checking

*TCP — 进一步提供可靠的传输服务*

除了上述两项基本服务，还提供：

- Connection Management
- Reliable Data Transfer
- Flow Control
- Congestion Control

**如果说 Chapter 2 教会你如何使用 Socket，那么 Chapter 3 就是在打开 Socket 背后的黑盒，让你理解当程序调用 `send()` 和 `recv()` 时，Operating System 中的 Transport Layer 究竟为你做了多少工作。**

