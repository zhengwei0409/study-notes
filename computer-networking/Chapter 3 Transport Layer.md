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



