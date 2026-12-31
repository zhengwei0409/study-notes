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

## 3.2 Multiplexing and Demultiplexing

在上一节 **3.1 Introduction and Transport-Layer Services**，我们学习了两个非常重要的概念：

| Layer           | Responsibility                   |
| --------------- | -------------------------------- |
| Network Layer   | Host-to-Host Communication       |
| Transport Layer | Process-to-Process Communication |

但是，我们还没有真正解释一个问题：

**Transport Layer 究竟是如何把 Host-to-Host Communication 扩展成 Process-to-Process Communication 的？**

答案就是这一节的两个核心概念：

- **Multiplexing**
- **Demultiplexing**

这也是 TCP 和 UDP 都必须提供的基本服务。

------

### 3.2.1 为什么我们需要 Multiplexing 和 Demultiplexing？

**1.1 从一个现实场景开始**

假设你现在正在使用 MacBook，同时运行以下 Applications：

- Chrome 正在浏览 YouTube
- Spotify 正在播放音乐
- WhatsApp 正在接收消息
- IntelliJ IDEA 正在下载 Maven dependencies

这些 Applications 都在使用 Internet。

```mermaid

flowchart TD
    A[Chrome] --> E[Transport Layer]
    B[Spotify] --> E
    C[WhatsApp] --> E
    D[IntelliJ IDEA] --> E

    E --> F[Network Layer]
    F --> G[Link Layer]
    G --> H[Physical Layer]
    H --> I[Internet]

```

假设你的 MacBook 的 IP address 是 `192.168.1.10`。

现在 YouTube、Spotify、WhatsApp 等 Server 都向你的 MacBook 发送数据。

问题来了。

当 Network Layer 收到一个 IP datagram 时，它知道：

> 这个数据是发送给 192.168.1.10 的，也就是这台 MacBook。

但是它怎么知道：

- 这个数据应该交给 Chrome？
- 还是 Spotify？
- 还是 WhatsApp？
- 还是 IntelliJ IDEA？

毕竟它们都运行在同一个 Host 上，使用相同的 IP address。

```mermaid

flowchart TD
    A[Incoming IP Datagram] --> B[Network Layer]
    B --> C{Transport Layer}

    C -->|?| D[Chrome]
    C -->|?| E[Spotify]
    C -->|?| F[WhatsApp]
    C -->|?| G[IntelliJ IDEA]

```

这就是我们需要解决的问题。

**IP address 能够帮助我们找到目标 Host，但是仅靠 IP address 无法确定数据应该交给哪个 Process。**

因此，我们还需要额外的识别机制。

------

### 3.2.2 什么是 Multiplexing 和 Demultiplexing？

我们先回到 Section 3.1.1 的 Household Analogy。

**2.1 回顾 Ann 和 Bill 的故事**

假设有两个家庭，每个家庭都有 12 个孩子。

两个家庭的孩子经常互相写信。

- Ann 负责自己家庭的信件。
- Bill 负责另一个家庭的信件。
- Postal Service 负责两个家庭之间的信件运输。

| Household Analogy  | Computer Networking    |
| ------------------ | ---------------------- |
| House              | Host                   |
| Children           | Processes              |
| House address      | IP address             |
| Letters            | Application messages   |
| Ann / Bill         | Transport Layer        |
| Postal Service     | Network Layer          |
| 信封上的收件人信息 | 用于识别 Socket 的信息 |

现在我们分别观察寄信和收信的过程。

**2.2 Multiplexing — Sender Side**

每天早上，Ann 会向自己的兄弟姐妹收集他们想要寄出去的信。

假设：

- Alice 写了一封信。
- Bob 写了一封信。
- David 写了一封信。

Ann 会：

1. 收集不同孩子的信件。
2. 确保每封信都有正确的寄件人和收件人信息。
3. 将这些信件交给 Postal Service。

```mermaid

flowchart TD
    A[Alice] -->|Letter A| D[Ann]
    B[Bob] -->|Letter B| D
    C[David] -->|Letter C| D

    D -->|Collected Letters| E[Postal Service]

```

这个过程就是 **Multiplexing**。

在 Computer Networking 中，Transport Layer 做着类似的工作。

它会：

1. 从不同的 Sockets 收集 Application data。
2. 为每份数据添加 Header。
3. 形成 Transport-Layer Segment。
4. 将 Segment 交给 Network Layer。

```mermaid

flowchart TD
    subgraph Application Layer
        A[Process A]
        B[Process B]
        C[Process C]
    end

    A --> D[Socket A]
    B --> E[Socket B]
    C --> F[Socket C]

    subgraph Transport Layer
        D --> G[Multiplexing]
        E --> G
        F --> G
        G --> H[Add Transport Headers]
    end

    H --> I[Network Layer]

```

*为什么叫 Multiplexing？*

Multiplexing 在 Communication Systems 中，指多个独立的数据来源共享某种传输资源。

这里，多个 Application Processes 可以共同使用底层的 Network Layer 服务。

需要注意，**Multiplexing 并不意味着把不同 Applications 的数据全部合并成一个 Segment。**

例如：

| Application | Transport Layer 产生的数据 |
| ----------- | -------------------------- |
| Chrome      | Segment A                  |
| Spotify     | Segment B                  |
| WhatsApp    | Segment C                  |

每个 Segment 都有自己的 Header，能够独立地被传输。

------

**2.3 Demultiplexing — Receiver Side**

现在来到 Bill 的家庭。

Postal Service 将一批信件送到 Bill 的家。

Bill 需要：

1. 查看每封信的收件人。
2. 判断这封信属于哪个孩子。
3. 将信件交给正确的孩子。

```mermaid

flowchart TD
    A[Postal Service] -->|Incoming Letters| B[Bill]

    B -->|Letter A| C[Alice]
    B -->|Letter B| D[Bob]
    B -->|Letter C| E[David]

```

这个过程就是 **Demultiplexing**。

在 Computer Networking 中，当 Transport Layer 从 Network Layer 收到 Segment 时，它需要：

1. 检查 Segment Header 和相关的 IP address 信息。
2. 找到对应的 Socket。
3. 将数据交给正确的 Socket。
4. 让对应的 Process 通过 Socket 读取数据。

```mermaid

flowchart TD
    A[Network Layer] --> B[Incoming Segments]

    subgraph Transport Layer
        B --> C[Demultiplexing]
        C --> D[Socket A]
        C --> E[Socket B]
        C --> F[Socket C]
    end

    subgraph Application Layer
        D --> G[Process A]
        E --> H[Process B]
        F --> I[Process C]
    end

```

`De-` 在这里表示反向操作。

所以 Demultiplexing 可以理解为 Multiplexing 的反向过程。

------

**2.4 两者的区别**

|          | Multiplexing          | Demultiplexing        |
| -------- | --------------------- | --------------------- |
| 发生位置 | Sender Side           | Receiver Side         |
| 数据方向 | Application → Network | Network → Application |
| 主要工作 | 收集数据，添加 Header | 检查 Header，分发数据 |
| 处理对象 | Multiple Sockets      | Incoming Segments     |
| 类比     | 收集信件              | 分发信件              |

现实中，每台 Host 通常既是 Sender，也是 Receiver，因此会同时执行这两种工作。

------

### 3.2.3 Transport Layer 如何识别不同的 Process？

现在我们已经知道 Transport Layer 要负责分发数据。

但是它具体如何知道应该分发给谁？

在回答这个问题之前，我们需要重新理解 Chapter 2 学过的 Socket。

**3.1 回顾 Socket**

还记得 Section 2.6 Socket Programming 吗？

当时我们使用 Python 创建 Socket：

```
clientSocket = socket(AF_INET, SOCK_DGRAM)
```

或者使用 Java：

```
DatagramSocket socket = new DatagramSocket();
```

我们之前将 Socket 比喻成一扇门。

```mermaid

flowchart TD
    subgraph Application Layer
        A[Application Process]
    end

    A <-->|Read / Write| B[Socket]

    subgraph Operating System
        B <--> C[Transport Layer]
        C <--> D[Network Layer]
    end

    D <--> E[Internet]

```

Process 通过 Socket：

- 发送数据给 Transport Layer。
- 从 Transport Layer 接收数据。

所以更加准确地说：

**Transport Layer 实际上是将数据交给 Socket，然后 Process 再通过 Socket 读取数据。**

这也是为什么书中特别强调 Socket。

因为一个 Process 可以拥有多个 Sockets。

例如，一个 Chrome Process 可以同时拥有多个 TCP connections。

```mermaid

flowchart TD
    A[Chrome Process]

    A --> B[Socket 1]
    A --> C[Socket 2]
    A --> D[Socket 3]

    B --> E[YouTube Server]
    C --> F[Google Server]
    D --> G[GitHub Server]

```

因此，我们真正需要解决的问题是：

> Transport Layer 如何识别每一个 Socket？

这就引出了 **Port Number**。

------

### 3.2.4 Port Number

**4.1 为什么需要 Port Number？**

假设 IP address 是一栋 Apartment 的地址。

那么 Port Number 就类似于 Apartment 里面的房间号码。

| Computer Networking | 现实世界       |
| ------------------- | -------------- |
| IP address          | Apartment 地址 |
| Port Number         | 房间号码       |
| Socket              | 房间的门       |
| Process             | 房间里面的人   |

例如：

| Application   | IP Address   | Local Port Number |
| ------------- | ------------ | ----------------- |
| Chrome        | 192.168.1.10 | 51001             |
| Spotify       | 192.168.1.10 | 51002             |
| WhatsApp      | 192.168.1.10 | 51003             |
| IntelliJ IDEA | 192.168.1.10 | 51004             |

以上 Port Number 为示例。

当数据到达：

```
192.168.1.10:51002
```

Transport Layer 就可以利用这些信息找到 Spotify 对应的 Socket。

当然，后面我们会看到，TCP 的识别机制更加复杂。

------

**4.2 Port Number 储存在哪里？**

还记得之前学习的 Encapsulation 吗？

当 Application Layer 将 Message 交给 Transport Layer 时，Transport Layer 会添加自己的 Header。

书中的 **Figure 3.3** 展示了以下结构。

![CleanShot 2026-12-23 at 10.21.44 AM](./assets/CleanShot%202026-12-23%20at%2010.21.44%20AM.png)

| 前 16 bits          | 后 16 bits              |
| ------------------- | ----------------------- |
| Source Port Number  | Destination Port Number |
| Other Header Fields | Other Header Fields     |
| Application Data    | Application Data        |

其中最重要的两个 Fields 是：

- **Source Port Number**：发送方使用的 Port。
- **Destination Port Number**：接收方使用的 Port。

而 IP address 则储存在 Network Layer 的 IP Header 中。

```mermaid

flowchart TD
    subgraph IP Datagram
        A["IP Header<br/>Source IP<br/>Destination IP"]

        subgraph Transport Layer Segment
            B["TCP / UDP Header<br/>Source Port<br/>Destination Port"]
            C[Application Data]
        end
    end

```

因此，Transport Layer 在进行 Demultiplexing 时，可以同时利用不同 Layer 提供的信息。

| Information             | 所在位置         |
| ----------------------- | ---------------- |
| Source IP address       | IP Header        |
| Destination IP address  | IP Header        |
| Source Port Number      | TCP / UDP Header |
| Destination Port Number | TCP / UDP Header |

------

**4.3 为什么 Port Number 最大是 65535？**

因为 Port Number 使用 **16 bits** 来表示。

每一个 bit 有两种可能性：

```
0 或 1
```

所以总共有：

\[ 2^{16}=65,536 \]

由于从 0 开始编号，因此范围为：

\[ 0 \sim 65535 \]

Port Number 通常分成以下三个范围。

| Range       | Name                    | 用途                            |
| ----------- | ----------------------- | ------------------------------- |
| 0–1023      | Well-Known Ports        | 常见的 Application Protocols    |
| 1024–49151  | Registered Ports        | 注册的 Services 和 Applications |
| 49152–65535 | Dynamic / Private Ports | 常用于临时分配                  |

常见的 Port Number：

| Protocol / Service          | Default Port |
| --------------------------- | ------------ |
| FTP Control                 | 21           |
| SSH                         | 22           |
| SMTP                        | 25           |
| DNS                         | 53           |
| HTTP                        | 80           |
| HTTPS                       | 443          |
| MySQL                       | 3306         |
| Spring Boot Embedded Tomcat | 8080         |

Port 0 有特殊用途，通常不会作为普通 Service 的固定 Port 使用。

------

**4.4 谁负责分配 Port Number？**

这里需要区分 Client 和 Server。

*Server Side*

Server 通常需要使用一个事先确定的 Port Number。

因为 Client 必须知道应该连接哪里。

例如你之前学习 Spring Boot 时：

```
server.port=8080
```

然后通过 Browser 访问：

```
http://localhost:8080/users
```

这里的 `8080` 就是 Server 使用的 Port Number。

在底层，Tomcat 会要求 Operating System 将它的 Listening Socket 绑定到指定的 Port。

这个操作称为 **bind()**。

例如 Chapter 2 的 Python 代码：

```
serverSocket.bind(('', 12000))
```

意思就是将这个 Socket 绑定到本地的 Port `12000`。

*Client Side*

Client 通常不需要自己指定 Port Number。

例如：

```
Socket socket = new Socket("example.com", 80);
```

你只指定了：

- Server 的 Hostname。
- Server 的 Port Number。

你并没有指定自己的 Port Number。

Operating System 会自动选择一个可用的 Local Port。

例如：

```
192.168.1.10:52341
```

这种临时分配的 Port 又称为 **Ephemeral Port**。

实际自动分配的范围由 Operating System 决定。

|           | Client             | Server                         |
| --------- | ------------------ | ------------------------------ |
| Port 分配 | 通常由 OS 自动分配 | 通常由 Developer 指定          |
| Port 特性 | 临时               | 相对固定                       |
| 示例      | 52341              | 80、443、8080                  |
| 原因      | 方便建立新的通信   | 让 Client 知道如何找到 Service |

------

### 3.2.5 Connectionless Multiplexing and Demultiplexing with UDP

现在我们终于可以进入 UDP 的实际工作机制。

**5.1 回顾 UDP**

UDP 的全名是：

**User Datagram Protocol**

它是一个 Connectionless Transport Protocol。

在发送数据之前，不需要建立 Connection。

假设有两个 Hosts：

|            | Host A       | Host B       |
| ---------- | ------------ | ------------ |
| IP address | 192.168.1.10 | 192.168.1.20 |
| UDP Port   | 19157        | 46428        |

这里使用书中 Figure 3.4 的 Port Number。

![CleanShot 2026-12-23 at 11.05.57 AM](./assets/CleanShot%202026-12-23%20at%2011.05.57%20AM.png)

Host A 想要发送一条 Message 给 Host B。

```
Hello
```

*Step 1：Application 将数据交给 Socket*

```
clientSocket.sendto(
    b"Hello",
    ("192.168.1.20", 46428)
)
```

Application 告诉 UDP：

- 我要发送什么数据。
- 我要发送给哪个 IP address。
- 我要发送给哪个 Port。

*Step 2：UDP 添加 Header*

UDP 会构建一个 UDP Segment。

| Field            | Value |
| ---------------- | ----- |
| Source Port      | 19157 |
| Destination Port | 46428 |
| Length           | ...   |
| Checksum         | ...   |
| Data             | Hello |

这个过程属于 Multiplexing 的一部分。

*Step 3：IP 添加自己的 Header*

| Field          | Value        |
| -------------- | ------------ |
| Source IP      | 192.168.1.10 |
| Destination IP | 192.168.1.20 |
| Protocol       | UDP          |
| Payload        | UDP Segment  |

随后数据经过 Network 发送到 Host B。

*Step 4：Host B 执行 Demultiplexing*

Host B 收到 IP Datagram。

Network Layer 发现里面使用的是 UDP，于是将 UDP Segment 交给 UDP。

UDP 检查 Destination Port：

```
46428
```

然后找到对应的 UDP Socket，将数据放入该 Socket 的 Receive Buffer，等待 Application 读取。

```mermaid

flowchart TD
    subgraph Host A
        A[Application] --> B[UDP Socket 19157]
        B --> C["UDP Segment<br/>Src Port: 19157<br/>Dst Port: 46428"]
        C --> D[IP]
    end

    D --> E[Internet]

    subgraph Host B
        E --> F[IP]
        F --> G[UDP Demultiplexing]
        G -->|Destination Port 46428| H[UDP Socket 46428]
        H --> I[Application]
    end

```

------

### 3.2.6 如果有 Destination Port，为什么还需要 Source Port？

这是书中特别提出的一个问题。

既然 Host B 只需要查看 Destination Port，就可以找到正确的 UDP Socket。

那么为什么还需要 Source Port？

答案很简单。

**Host B 需要知道如何回复 Host A。**

假设你收到一封信，信里面写着：

> Hello，收到后请回复我。

但是信封上没有寄件人的地址。

你应该回复到哪里？

Source Port 和 Source IP address 共同提供了 Return Address。

**6.1 Figure 3.4 — Port Number 的交换**

当 A 发送数据给 B：

| Field            | Value |
| ---------------- | ----- |
| Source IP        | A     |
| Source Port      | 19157 |
| Destination IP   | B     |
| Destination Port | 46428 |

当 B 使用同一个 Socket 回复 A：

| Field            | Value |
| ---------------- | ----- |
| Source IP        | B     |
| Source Port      | 46428 |
| Destination IP   | A     |
| Destination Port | 19157 |

```mermaid

sequenceDiagram
    participant A as Host A - Port 19157
    participant B as Host B - Port 46428

    A->>B: Hello (Src 19157, Dst 46428)
    B->>A: Hi (Src 46428, Dst 19157)

```

这就是为什么在 Chapter 2 的 UDP Server Programming 中，我们会写：

```
message, clientAddress = serverSocket.recvfrom(2048)
```

`clientAddress` 里面包含了 Client 的：

```
("192.168.1.10", 19157)
```

然后 Server 可以直接使用：

```
serverSocket.sendto(
    modifiedMessage,
    clientAddress
)
```

现在你应该能够理解，`clientAddress` 是从哪里来的了。

- IP address 来自 IP Header。
- Port Number 来自 UDP Header。

Operating System 将这些信息提取出来，再通过 Socket API 提供给 Application。

之前看起来很神奇的代码，实际上就是这些底层机制在工作。

------

### 3.2.7 UDP Socket 如何被识别？—— 2-Tuple

这是本节第一个非常重要的知识点。

书中介绍的普通、未连接的 UDP Socket，可以通过 **2-Tuple** 来识别。

\[ (\text{Destination IP},\ \text{Destination Port}) \]

Tuple 可以理解为一组有顺序的值。

2-Tuple 就代表使用两个值组成一个识别组合。

**7.1 假设有三个 Clients**

现在有三个不同的 Clients，同时发送 UDP Messages 给同一个 Server。

| Client | Source IP | Source Port | Destination IP | Destination Port |
| ------ | --------- | ----------- | -------------- | ---------------- |
| A      | 10.0.0.1  | 5001        | 10.0.0.100     | 12000            |
| B      | 10.0.0.2  | 6001        | 10.0.0.100     | 12000            |
| C      | 10.0.0.3  | 7001        | 10.0.0.100     | 12000            |

虽然它们的 Source IP 和 Source Port 都不同。

但是它们的 Destination 相同：

```
(10.0.0.100, 12000)
```

因此，这三个 UDP Segments 都会被交给 **同一个 UDP Socket**。

```mermaid

flowchart TD
    A["Client A<br/>10.0.0.1:5001"]
    B["Client B<br/>10.0.0.2:6001"]
    C["Client C<br/>10.0.0.3:7001"]

    subgraph Server
        D[UDP Demultiplexing]
        E["UDP Socket<br/>10.0.0.100:12000"]
        F[Server Process]

        D --> E
        E --> F
    end

    A --> D
    B --> D
    C --> D

```

这也解释了为什么 Chapter 2 的 UDP Server 只需要创建一个 Socket，就可以服务多个 Clients。

```
serverSocket = socket(AF_INET, SOCK_DGRAM)

serverSocket.bind(('', 12000))

while True:

    message, clientAddress = serverSocket.recvfrom(2048)

    modifiedMessage = message.upper()

    serverSocket.sendto(
        modifiedMessage,
        clientAddress
    )
```

整个过程中：

- 没有 `listen()`。
- 没有 `accept()`。
- 没有为每个 Client 创建新的 Socket。

所有 Clients 都可以通过同一个 UDP Socket 与 Server 通信。

*那么 Server 如何区分不同的 Client？*

通过每次 `recvfrom()` 返回的 `clientAddress`。

例如：

| 收到的数据   | clientAddress    |
| ------------ | ---------------- |
| Hello        | (10.0.0.1, 5001) |
| Good Morning | (10.0.0.2, 6001) |
| How are you? | (10.0.0.3, 7001) |

UDP 仍然保留每个 Datagram 的来源信息。

只是普通 UDP Demultiplexing 不需要使用这些来源信息来区分目标 Socket。

> 补充：实际 Operating System 还支持 Connected UDP Socket、Port Reuse 等机制，这些情况下 Socket Matching 可能涉及更多条件。本节先掌握教材的基本模型。

------

### 3.2.8 Connection-Oriented Multiplexing and Demultiplexing with TCP

接下来进入 TCP。

TCP 的情况比 UDP 更有意思。

**8.1 UDP 的机制用在 TCP 上会遇到什么问题？**

假设你开发了一个 Spring Boot Website。

```
server.port=8080
```

现在有三个 Users 同时访问你的 Website。

```mermaid

flowchart TD
    A[User A] --> D[Server Port 8080]
    B[User B] --> D
    C[User C] --> D

```

这三个 Users 都使用相同的：

- Destination IP address。
- Destination Port Number。

如果 TCP 也只使用 UDP 的 2-Tuple，那么所有数据都会进入同一个 Socket。

但是 TCP 是 Connection-Oriented Protocol。

每一条 TCP Connection 都需要独立维护自己的状态，例如：

- Sequence Numbers
- Acknowledgment Numbers
- Send Buffer
- Receive Buffer
- Retransmission State
- Flow Control State
- Congestion Control State

假设 User A 的数据丢失了，TCP 需要重新发送 User A 的数据。

这不应该影响到 User B 的 Sequence Number。

因此，TCP 必须能够区分每一条独立的 Connection。

这就需要更多的识别信息。

------

### 3.2.9 TCP Socket 如何被识别？—— 4-Tuple

对于已经建立的 TCP Connection，TCP 使用 **4-Tuple** 来识别对应的 Connection Socket。

\[ \begin{aligned} (&\text{Source IP Address},\\ &\text{Source Port Number},\\ &\text{Destination IP Address},\\ &\text{Destination Port Number}) \end{aligned} \]

与普通 UDP 相比，TCP 还需要考虑 Source IP 和 Source Port。

| Information      | UDP     | TCP Established Connection |
| ---------------- | ------- | -------------------------- |
| Source IP        | ❌       | ✅                          |
| Source Port      | ❌       | ✅                          |
| Destination IP   | ✅       | ✅                          |
| Destination Port | ✅       | ✅                          |
| Identification   | 2-Tuple | 4-Tuple                    |

这里的 ❌ 表示在教材的普通 UDP Socket Matching 模型中，无需使用该信息。UDP Segment 依然包含 Source Port。

------

**9.1 书中的 Figure 3.5**

![CleanShot 2026-12-23 at 12.54.05 PM](./assets/CleanShot%202026-12-23%20at%2012.54.05%20PM.png)

假设我们有三个 Hosts：

- Host A
- Host B（Web Server）
- Host C

Host A 向 Host B 建立一条 TCP Connection。

Host C 向 Host B 建立两条 TCP Connections。

三个 Connections 都访问同一个 Web Server 的 Port `80`。

| Connection   | Source IP | Source Port | Destination IP | Destination Port |
| ------------ | --------- | ----------- | -------------- | ---------------- |
| Connection 1 | A         | 26145       | B              | 80               |
| Connection 2 | C         | 26145       | B              | 80               |
| Connection 3 | C         | 7532        | B              | 80               |

```mermaid

flowchart TD
    subgraph Host A
        A[Socket 26145]
    end

    subgraph Host C
        B[Socket 26145]
        C[Socket 7532]
    end

    subgraph Host B - Web Server
        D[TCP Demultiplexing]

        D --> E["Socket 1<br/>A:26145 - B:80"]
        D --> F["Socket 2<br/>C:26145 - B:80"]
        D --> G["Socket 3<br/>C:7532 - B:80"]

        E --> H[Web Server Process]
        F --> H
        G --> H
    end

    A --> D
    B --> D
    C --> D

```

这里有两个非常值得注意的地方。

*问题一：为什么 Host A 和 Host C 可以使用相同的 Source Port？*

观察：

```
(A, 26145, B, 80)
(C, 26145, B, 80)
```

虽然 Source Port 相同，但是 Source IP 不同。

因此，TCP 可以区分它们。

而且每台 Host 都独立管理自己的 Port Numbers，不需要与其他 Hosts 协商。

*问题二：为什么 Host C 可以向同一个 Server 建立两条 Connections？*

观察：

```
(C, 26145, B, 80)
(C,  7532, B, 80)
```

虽然 Source IP 和 Destination 都相同，但是 Source Port 不同。

因此，TCP 仍然能够区分它们。

**只要 4-Tuple 中至少有一个值不同，就可以识别为不同的 TCP Connections。**

------

### 3.2.10 为什么 TCP Server 可以只使用一个 Port 服务成千上万个 Clients？

这是这一节最有实际价值的知识之一。

你可能曾经有过这样的疑问：

> 我的 Spring Boot Application 只使用 Port 8080，为什么可以同时让几千个人访问？

或者：

> 一个 Port 不是只能被一个 Application 使用吗？

要理解这个问题，我们需要重新回顾 Chapter 2.6.2 的 TCP Socket Programming。

**10.1 TCP Server 有两种不同角色的 Socket**

| Socket                              | Responsibility           |
| ----------------------------------- | ------------------------ |
| Listening Socket / Welcoming Socket | 等待新的 Connection      |
| Connection Socket                   | 与特定的 Client 交换数据 |

观察 Chapter 2 的 Python TCP Server：

```
serverSocket = socket(AF_INET, SOCK_STREAM)

serverSocket.bind(('', 12000))

serverSocket.listen(1)

while True:

    connectionSocket, addr = serverSocket.accept()

    sentence = connectionSocket.recv(1024)

    capitalizedSentence = sentence.upper()

    connectionSocket.send(capitalizedSentence)

    connectionSocket.close()
```

这里出现了两个不同的 Socket：

```
serverSocket
```

以及：

```
connectionSocket
```

它们有着完全不同的职责。

------

**10.2 Step 1：创建 Listening Socket**

```
serverSocket.bind(('', 12000))

serverSocket.listen(1)
```

Server 告诉 Operating System：

> 我准备在 Port 12000 接收新的 TCP Connections。

此时只有一个 Listening Socket。

```mermaid

flowchart TD
    A[TCP Server Process] --> B["Listening Socket<br/>Port 12000"]
    B --> C[Waiting for Connections]

```

**10.3 Step 2：Client A 建立 Connection**

Client A 发送 TCP Connection Request。

TCP 完成建立 Connection 所需的 Handshake 后，Operating System 可以将新的 Connection Socket 提供给 Application。

```
connectionSocket, addr = serverSocket.accept()
```

现在 Server 拥有两个 Sockets。

```mermaid

flowchart TD
    A[Server Process]

    A --> B["Listening Socket<br/>Port 12000"]
    A --> C["Connection Socket A<br/>Port 12000"]

    B --> D[Wait for New Connections]
    C <--> E[Client A]

```

注意，原来的 Listening Socket 仍然存在。

**10.4 Step 3：更多 Clients 建立 Connection**

如果 Server 使用能够并发处理 Connections 的实现，每接受一条新的 Connection，就会得到一个新的 Connection Socket。

```mermaid

flowchart TD
    A[Server Process]

    A --> B["Listening Socket<br/>Port 12000"]
    A --> C["Connection Socket A<br/>Port 12000"]
    A --> D["Connection Socket B<br/>Port 12000"]
    A --> E["Connection Socket C<br/>Port 12000"]

    B --> F[New Connections]
    C <--> G[Client A]
    D <--> H[Client B]
    E <--> I[Client C]

```

虽然它们都使用相同的 Server Port `12000`，但是每个 Connection Socket 都有不同的 4-Tuple。

| Socket              | Local Port | Remote IP | Remote Port |
| ------------------- | ---------- | --------- | ----------- |
| Listening Socket    | 12000      | 未指定    | 未指定      |
| Connection Socket A | 12000      | 10.0.0.1  | 5001        |
| Connection Socket B | 12000      | 10.0.0.2  | 6001        |
| Connection Socket C | 12000      | 10.0.0.3  | 7001        |

这就是一个 Server Port 可以同时支持大量 TCP Connections 的原因。

上面的 Python 示例本身是依次处理 Client 的。要同时处理多个 Clients，还需要使用 Thread、Event Loop 或其他并发机制。

------

**10.5 Operating System 如何判断应该交给哪个 Socket？**

当一个 TCP Segment 到达 Server 时，可以使用以下简化流程理解。

```mermaid

flowchart TD
    A[Incoming TCP Segment] --> B[Extract 4-Tuple]

    B --> C{Existing Connection?}

    C -->|Yes| D[Matching Connection Socket]
    D --> E[Process TCP Data]

    C -->|No| F{Valid New Connection Request?}

    F -->|Yes| G{Matching Listening Socket?}

    G -->|Yes| H[Establish TCP Connection]
    H --> I[New Connection Socket]

    F -->|No| J[Handle Unmatched Segment]
    G -->|No| J

```

这些 Socket Matching 工作通常由 Operating System 的 TCP implementation 完成。

作为 Application Developer，你不需要自己编写代码来检查每一个 TCP Segment 的 4-Tuple。

------

### 3.2.11 Web Servers and TCP

这是 Section 3.2 最后的部分，也是与你学习 Java Backend Development 非常相关的部分。

**11.1 一个 Connection 就需要一个 Process 吗？**

书中的 Figure 3.5 展示了一种 Server Architecture。

每当一个 Client 建立 Connection，Server 就创建一个新的 Process 来处理它。

```mermaid

flowchart TD
    A[Web Server]

    A --> B[Process 1]
    A --> C[Process 2]
    A --> D[Process 3]

    B --> E[Connection Socket 1]
    C --> F[Connection Socket 2]
    D --> G[Connection Socket 3]

    E <--> H[Client A]
    F <--> I[Client B]
    G <--> J[Client C]

```

这种方式称为 **Process-per-Connection**。

但是创建和维护大量 Processes 会消耗较多 System Resources。

所以 Server 也可以使用一个 Process 管理多个 Threads 和 Sockets。

```mermaid

flowchart TD
    subgraph Web Server Process
        A[Main Thread]

        A --> B[Worker Thread 1]
        A --> C[Worker Thread 2]
        A --> D[Worker Thread 3]

        B --> E[Connection Socket 1]
        C --> F[Connection Socket 2]
        D --> G[Connection Socket 3]
    end

    E <--> H[Client A]
    F <--> I[Client B]
    G <--> J[Client C]

```

这是一种 Thread-per-Connection 模型。

实际的现代 Server 也经常使用：

- Thread Pool
- Non-blocking I/O
- Event Loop
- Virtual Threads

因此，你需要记住：

**Process、Thread 和 Socket 之间没有必然的一对一关系。**

一个 Process 可以管理多个 Sockets，一个 Thread 也可以通过 Non-blocking I/O 管理多个 Connections。

------

**11.2 与 Spring Boot 和 Tomcat 的关系**

还记得你之前学习的 Spring Boot 吗？

```
@RestController
public class UserController {

    @GetMapping("/users")
    public String getUsers() {
        return "Hello";
    }
}
```

当 Client 访问：

```
http://localhost:8080/users
```

你只需要编写 Controller。

但是在底层，发生了很多事情。

```mermaid

flowchart TD
    A[Browser] --> B[IP Datagram]

    subgraph Operating System
        B --> C[Network Layer]
        C --> D[TCP Demultiplexing]
        D --> E[Connection Socket]
    end

    subgraph Java Application
        E --> F[Embedded Tomcat]
        F --> G[Parse HTTP Request]
        G --> H[DispatcherServlet]
        H --> I[UserController]
        I --> J["getUsers()"]
    end

```

这里有三个层次的识别机制：

| Information               | 谁负责处理      | 解决什么问题               |
| ------------------------- | --------------- | -------------------------- |
| IP address                | Network Layer   | 哪一台 Host？              |
| Port Number / TCP 4-Tuple | Transport Layer | 哪一个 Socket？            |
| HTTP Method + URL Path    | Spring MVC      | 哪一个 Controller Method？ |

例如：

```
http://192.168.1.20:8080/users
```

| 部分           | 用途                            |
| -------------- | ------------------------------- |
| `http`         | Application Protocol            |
| `192.168.1.20` | 找到目标 Host                   |
| `8080`         | 找到对应的 Server Service       |
| `/users`       | 找到对应的 Application Resource |

这也解释了你之前提到的一个感受，为什么刚开始学习 Programming 时，很多东西看起来像一个 Black Box。

因为当你编写 Spring Boot Application 时：

- Spring MVC 帮你处理 Request Mapping。
- Tomcat 帮你处理 HTTP 和 Socket I/O。
- Operating System 帮你处理 TCP、Multiplexing 和 Demultiplexing。
- Network Layer 帮你处理 IP Datagram Delivery。

你现在正在逐层理解这些 Framework 和 Operating System 背后究竟做了什么。

------

### 3.2.12 Persistent HTTP 和 Non-Persistent HTTP 的关系

书中最后还特别回顾了 Chapter 2 的 HTTP。

**12.1 Non-Persistent HTTP**

每一次 HTTP Request / Response 都使用一条新的 TCP Connection。

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: Establish TCP Connection 1
    C->>S: GET index.html
    S->>C: HTML
    Note over C,S: Close Connection 1

    C->>S: Establish TCP Connection 2
    C->>S: GET style.css
    S->>C: CSS
    Note over C,S: Close Connection 2

    C->>S: Establish TCP Connection 3
    C->>S: GET image.png
    S->>C: Image
    Note over C,S: Close Connection 3

```

这意味着 Server 需要频繁地：

- 建立 TCP Connection。
- 创建 Connection Socket。
- 维护 TCP Connection State。
- 关闭 Connection Socket。

这些操作都会产生额外的 Overhead。

------

**12.2 Persistent HTTP**

多个 HTTP Requests 可以共享同一条 TCP Connection。

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: Establish TCP Connection

    C->>S: GET index.html
    S->>C: HTML

    C->>S: GET style.css
    S->>C: CSS

    C->>S: GET image.png
    S->>C: Image

    Note over C,S: Close Connection

```

整个过程中可以重复使用同一个 Connection Socket。

|                                    | Non-Persistent HTTP | Persistent HTTP |
| ---------------------------------- | ------------------- | --------------- |
| HTTP Requests                      | 3                   | 3               |
| TCP Connections（此例）            | 3                   | 1               |
| Server Connection Sockets 创建次数 | 3                   | 1               |
| Handshake 次数                     | 3                   | 1               |
| Connection Management Overhead     | 较高                | 较低            |

现在你也能够从 Transport Layer 的角度理解，为什么 Persistent HTTP 可以提高 Performance。

------

### 3.2.13 UDP vs TCP Demultiplexing 总结

这是整个 Section 3.2 最重要的比较。

| Feature                       | UDP                   | TCP                               |
| ----------------------------- | --------------------- | --------------------------------- |
| Communication Type            | Connectionless        | Connection-Oriented               |
| Socket Identification         | 2-Tuple               | 4-Tuple（Established Connection） |
| Destination IP                | ✅                     | ✅                                 |
| Destination Port              | ✅                     | ✅                                 |
| Source IP 用于区分 Socket     | ❌                     | ✅                                 |
| Source Port 用于区分 Socket   | ❌                     | ✅                                 |
| Connection Establishment      | 不需要                | 需要                              |
| Listening Socket              | 不需要                | Server 需要                       |
| `accept()`                    | 不需要                | Server 通常使用                   |
| 多个 Clients 访问相同 Service | 可以共享同一个 Socket | 每条 Connection 有自己的 Socket   |
| Connection State              | 无                    | 有                                |

*直观比较*

```mermaid

flowchart TD
    subgraph UDP
        A[Client A] --> D[UDP Socket]
        B[Client B] --> D
        C[Client C] --> D
        D --> E[Server Process]
    end

    subgraph TCP
        F[Client A] --> I[Connection Socket A]
        G[Client B] --> J[Connection Socket B]
        H[Client C] --> K[Connection Socket C]

        I --> L[Server Process]
        J --> L
        K --> L
    end

```

> **TCP Server 通常需要为每一条 Connection 创建一个独立的 Connection Socket，而 UDP Server 可以使用同一个 Socket 与多个 Clients 通信。**
>
> 记住，Socket 的数量取决于 Application 的设计和通信需求

------

### 3.2.14 检查你是否真正理解

**Question 1**

假设一个 UDP Server 运行在 Port `12000`。

现在有 100 个不同的 Clients 向它发送数据。

Server 最少需要多少个 UDP Sockets？

**Answer：1 个。**

因为这些 UDP Datagrams 拥有相同的 Destination IP 和 Destination Port，可以被交给同一个 UDP Socket。

------

**Question 2**

假设一个 TCP Server 运行在 Port `8080`。

现在有 100 个 Clients，每个 Client 都与 Server 建立了一条 TCP Connection，并且这些 Connections 全部保持开启。

Server 总共有多少个 Sockets？

**Answer：101 个。**

在标准的单一 Listening Socket 模型下：

- 1 个 Listening Socket。
- 100 个 Connection Sockets。

而且它们全部都可以使用相同的 Local Port `8080`。

------

**Question 3**

以下两条 TCP Connections 是否会发生冲突？

```
(192.168.1.10, 5000, 192.168.1.100, 80)

(192.168.1.20, 5000, 192.168.1.100, 80)
```

**Answer：不会。**

因为 Source IP address 不同，所以 4-Tuple 不同。

------

**Question 4**

假设你的 Spring Boot Application 已经运行在 TCP Port `8080`，你还能在同一台电脑上运行一个使用 UDP Port `8080` 的 Application 吗？

**Answer：可以。**

因为 TCP 和 UDP 拥有独立的 Port Number 空间。

Network Layer 可以根据 IP Header 中的 Protocol 信息，将收到的数据交给 TCP 或 UDP，再由各自的 Transport Protocol 执行 Demultiplexing。

------

### 3.2.15 整个 Section 3.2 的知识结构

```mermaid

flowchart TD
    A[Transport Layer] --> B[Process-to-Process Communication]

    B --> C[Multiplexing]
    B --> D[Demultiplexing]

    C --> E[Collect Data from Sockets]
    E --> F[Add Transport Header]
    F --> G[Pass Segments to Network Layer]

    D --> H[Identify Destination Socket]

    H --> I[UDP]
    H --> J[TCP]

    I --> K[2-Tuple]
    K --> L["Destination IP<br/>Destination Port"]

    J --> M[4-Tuple]
    M --> N["Source IP<br/>Source Port<br/>Destination IP<br/>Destination Port"]

    L --> O[Shared UDP Socket]
    N --> P[Individual Connection Sockets]

```

### 3.2.16 最后总结

如果你只记住这一节的五个核心概念，那么应该是：

1. **Multiplexing**：Sender 的 Transport Layer 从不同的 Sockets 收集数据，添加 Header，交给 Network Layer。
2. **Demultiplexing**：Receiver 的 Transport Layer 根据 Header 等信息，将数据分发给正确的 Socket。
3. **Port Number**：一个 16-bit 的数字，用于帮助 Transport Layer 识别通信端点。
4. **UDP 2-Tuple**：使用 Destination IP 和 Destination Port 来识别普通的 UDP Socket。
5. **TCP 4-Tuple**：使用 Source IP、Source Port、Destination IP 和 Destination Port 来识别已经建立的 TCP Connection Socket。

回到 Chapter 3 最开始的问题：

> 如果 Network Layer 已经能够将数据发送到另一台 Computer，为什么我们还需要 Transport Layer？

因为一台 Computer 可以同时运行许多 Processes，每个 Process 又可以拥有多个 Sockets。

**Network Layer 负责把数据送到正确的 Host，而 Transport Layer 通过 Multiplexing 和 Demultiplexing，让不同 Processes 能够共享 Network，并让数据抵达正确的 Socket。**

这就是 Transport Layer 最基本的价值。

即使是下一节 **3.3 Connectionless Transport: UDP** 中那个非常简单、没有 Reliable Data Transfer、没有 Congestion Control 的 UDP，也必须提供这项基本服务。

## 3.3 Connectionless Transport: UDP

还记得我们上一节 3.2 Multiplexing and Demultiplexing 学了什么吗？

我们已经知道了 Transport Layer 如何利用 Port Number 和 Socket，将数据交给正确的 Process。

现在，我们终于要正式进入 Internet 中两个非常重要的 Transport Layer Protocols。

- **UDP — User Datagram Protocol**
- **TCP — Transmission Control Protocol**

作者选择先介绍 UDP，因为它非常简单，甚至可以说是一个 Transport Layer Protocol 能够做到的最简单的样子。

这一节主要想回答 5 个问题。

1. 为什么我们需要 UDP？直接使用 IP 不可以吗？
2. 为什么 UDP 被称为 Connectionless？
3. 既然 TCP 更可靠，为什么还需要 UDP？
4. UDP 没有 Congestion Control 会有什么问题？
5. 使用 UDP 能不能实现 Reliable Data Transfer？

------

**1. 如果让你设计一个最简单的 Transport Layer Protocol**

作者一开始并没有直接介绍 UDP 的定义，而是让我们思考一个设计问题。

> 假设现在让你设计一个功能最少、最简单的 Transport Layer Protocol，你会怎么设计？

我们从第一性原理开始思考。

**1.1 什么都不做可以吗？**

假设现在有两台电脑，Host A 和 Host B。

我们已经有 IP 负责将数据从一台 Host 发送到另一台 Host。

那么 Transport Layer 可不可以什么都不做？

- Sender 直接把 Application 的 Message 交给 Network Layer。
- Receiver 直接把 Network Layer 收到的 Message 交给 Application。

```mermaid

flowchart TD
    A["Application Process"] --> B["Transport Layer"]
    B -->|"什么都不做"| C["Network Layer - IP"]
    C --> D["Internet"]
    D --> E["Network Layer - IP"]
    E --> F["Transport Layer"]
    F -->|"什么都不做"| G["Application Process"]

```

课本将这种假想的 Protocol 称为 **Vacuous Transport Protocol**。

Vacuous 在这里有「空的、没有实际功能的」意思。

乍看之下，好像没有问题。

但是，如果 Host B 同时运行多个 Application 呢？

```mermaid

flowchart TD
    A["Incoming IP Datagram"] --> B["Network Layer"]
    B --> C{"应该交给谁？"}
    C -.-> D["DNS Application"]
    C -.-> E["Video Call Application"]
    C -.-> F["Game Application"]

```

IP 知道数据应该到达哪一台 Host，但是它没有负责根据 Port Number 判断数据应该交给哪一个 Application Process。

这就是我们在 3.1.1 学过的区别。

| Layer           | Communication      |
| --------------- | ------------------ |
| Network Layer   | Host-to-Host       |
| Transport Layer | Process-to-Process |

所以，即使我们想设计一个最简单的 Transport Layer Protocol，它至少也需要提供上一节学过的功能。

- Multiplexing
- Demultiplexing

这就是 UDP 的设计出发点。

------

**2. UDP 究竟做了什么？**

UDP 定义在 **RFC 768**，发布于 1980 年。

它的设计非常简单。

在 IP 已经提供的服务之上，UDP 主要增加了两个功能。

| 功能                          | 作用                                               |
| ----------------------------- | -------------------------------------------------- |
| Multiplexing / Demultiplexing | 让数据能够交给正确的 Socket                        |
| Error Detection               | 利用 Checksum 检查数据是否可能在传输过程中发生错误 |

除此之外，UDP 几乎没有提供其他额外的传输保障。

所以作者说，当 Application Developer 选择 UDP 时，Application 几乎就是在直接与 IP 沟通。

**2.1 UDP 的发送过程**

假设你的电脑想发送一个 Message。

```
Hello
```

Application Layer 将这个 Message 交给 UDP。

UDP 会在 Message 前面加上一个 Header，其中包含 Source Port Number、Destination Port Number 等信息。

然后 UDP 将形成的 Segment 交给 IP。

IP 再将这个 Segment 封装成 IP Datagram。

```mermaid

flowchart TD
    A["Application Layer"] --> B["Message: Hello"]
    B --> C["Transport Layer - UDP"]
    C --> D["UDP Header + Hello"]
    D --> E["Network Layer - IP"]
    E --> F["IP Header + UDP Header + Hello"]
    F --> G["Link Layer"]
    G --> H["Physical Layer"]

```

这就是之前 Chapter 1 学过的 **Encapsulation**。

| Layer             | Data Unit | 内容                           |
| ----------------- | --------- | ------------------------------ |
| Application Layer | Message   | Hello                          |
| Transport Layer   | Segment   | UDP Header + Hello             |
| Network Layer     | Datagram  | IP Header + UDP Header + Hello |

**2.2 UDP 的接收过程**

当数据到达 Destination Host 后，就会进行相反的操作，即 Decapsulation。

```mermaid

flowchart TD
    A["Incoming IP Datagram"] --> B["IP 移除 IP Header"]
    B --> C["UDP Segment"]
    C --> D["UDP 检查 Checksum"]
    D --> E["读取 Destination Port Number"]
    E --> F["找到对应的 Socket"]
    F --> G["Application Process 收到 Hello"]

```

这里假设数据通过了 Checksum 检查，并且存在对应的 Socket。

你会发现，整个过程其实就是将之前学过的 Encapsulation 和 Demultiplexing 结合起来。

**2.3 UDP 保证数据一定会到达吗？**

不保证。

因为 IP 提供的是 **Best-Effort Delivery Service**，而 UDP 并没有在这个基础上增加 Reliable Data Transfer。

这意味着以下情况都有可能发生。

| 情况                  | 发送  | 接收    |
| --------------------- | ----- | ------- |
| Normal Delivery       | A B C | A B C   |
| Packet Loss           | A B C | A C     |
| Out-of-Order Delivery | A B C | B A C   |
| Duplicate Delivery    | A B C | A B B C |

UDP 本身不会自动帮你解决这些问题。

即使 UDP 具有 Checksum，也只是能够检测许多数据错误。检测到损坏的 Segment 时，通常会将它丢弃，UDP 不会自动要求 Sender 重新发送。

**Error Detection 和 Reliable Data Transfer 是两个不同的概念。**

------

**3. 为什么 UDP 被称为 Connectionless？**

Connectionless 是这一节标题中非常重要的一个词。

要理解它，我们先看看 TCP。

**3.1 TCP — Connection-Oriented**

假设 Client 想发送一个 Message 给 Server。

在一般的 TCP 通信过程中，双方需要先进行 Three-Way Handshake，建立 Connection，然后才开始传输 Application Data。

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: SYN
    S->>C: SYN + ACK
    C->>S: ACK

    Note over C,S: Connection Established

    C->>S: Application Data
    S->>C: ACK

```

现在不需要深入理解 SYN 和 ACK，之后的 3.5 会详细解释。

你只需要知道，TCP 在正式传输数据之前，双方需要先建立 Connection。

**3.2 UDP — Connectionless**

UDP 就简单很多了。

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: Application Data
    C->>S: Application Data
    C->>S: Application Data

```

没有 Three-Way Handshake。

没有预先建立 Connection。

只要知道 Destination IP Address 和 Destination Port Number，就可以直接发送数据。

这就是为什么 UDP 被称为 **Connectionless**。

生活中可以这样理解。

| TCP                | UDP                |
| ------------------ | ------------------ |
| 打电话             | 寄明信片           |
| 先拨打电话         | 写好收件地址       |
| 等待对方接听       | 直接寄出去         |
| 建立通话后开始交流 | 不需要事先联系对方 |

当然，这个比喻主要用来理解 Connection Establishment。

**3.3 Connectionless 是不是代表 Server 不需要 Socket？**

不是。

还记得你在 2.6.1 Socket Programming with UDP 学过的 Python 代码吗？

**UDP Server**

```
serverSocket = socket(AF_INET, SOCK_DGRAM)

serverSocket.bind(('', 12000))

while True:
    message, clientAddress = serverSocket.recvfrom(2048)
```

**UDP Client**

```
clientSocket = socket(AF_INET, SOCK_DGRAM)

clientSocket.sendto(message, (serverName, 12000))
```

你会发现 UDP Client 不需要先执行：

```
clientSocket.connect(...)
```

UDP Server 也不需要执行：

```
serverSocket.listen(...)
serverSocket.accept()
```

就可以进行通信。

而且，同一个 UDP Server Socket 可以接收来自多个 Client 的数据。

```mermaid

flowchart TD
    A["Client A - Port 50001"] --> D["UDP Socket - Port 12000"]
    B["Client B - Port 50002"] --> D
    C["Client C - Port 50003"] --> D
    D --> E["Server Process"]

```

这也连接到你上一节问的问题。

一个 UDP Application 可以创建多个 Socket，但它不需要为了每一个 Client 都创建一个新的 Connection Socket。

另外，UDP Socket 也可以调用 `connect()` 来指定默认的通信对象，但这不会产生 TCP 那样的 Three-Way Handshake。

------

**4. 现实例子 — DNS 为什么使用 UDP？**

作者接下来使用 DNS 作为例子。

假设你在 Browser 输入：

```
www.google.com
```

你的电脑需要知道对应的 IP Address。

假设本地没有 Cache，并且使用传统的 DNS over UDP，那么电脑会向 DNS Server 发送 DNS Query。

**4.1 正常情况**

假设：

- Client IP Address 为 `192.168.1.10`
- Client Port Number 为 `53000`
- DNS Server IP Address 为 `8.8.8.8`
- DNS Server Port Number 为 `53`

```mermaid

sequenceDiagram
    participant A as DNS Client
    participant B as Client UDP
    participant C as DNS Server UDP
    participant D as DNS Server Application

    A->>B: Query www.google.com
    B->>C: UDP Segment 53000 → 53
    C->>D: DNS Query
    D->>C: DNS Response
    C->>B: UDP Segment 53 → 53000
    B->>A: IP Address

```

整个过程不需要先建立 UDP Connection。

Client 直接提问，Server 直接回答。

注意这里的 DNS Response 是 DNS Protocol 定义的 Application Message，并不是 UDP 自动提供的 ACK。

**4.2 如果 DNS Query 丢失了怎么办？**

```mermaid

sequenceDiagram
    participant C as DNS Client
    participant S as DNS Server

    C-xS: DNS Query Lost

    Note over C: 等待 Response
    Note over C: Timeout

    C->>S: Resend DNS Query
    S->>C: DNS Response

```

如果 DNS Client 等待了一段时间，仍然没有收到 Response，它可以选择：

1. 重新发送 DNS Query。
2. 尝试向其他 DNS Server 查询。
3. 告诉调用它的 Application，查询失败。

这里有一个非常重要的细节。

**是谁负责决定重新发送？**

是 DNS Client，也就是 Application Layer。

UDP 本身并不知道 DNS Client 是否收到了想要的答案，也不会主动重新发送。

这体现了 UDP 的一个重要设计特点。

> UDP 将更多通信行为的决定权交给 Application Developer。

------

**5. 既然 TCP 更可靠，为什么还需要 UDP？**

这是整个 Introduction 最核心的问题。

假设你现在是一名 Software Engineer，有两个 Protocol 可以选择。

| Feature                | TCP  | UDP  |
| ---------------------- | ---- | ---- |
| Reliable Data Transfer | ✅    | ❌    |
| In-Order Delivery      | ✅    | ❌    |
| Retransmission         | ✅    | ❌    |
| Flow Control           | ✅    | ❌    |
| Congestion Control     | ✅    | ❌    |
| Error Detection        | ✅    | ✅    |

从这个表格来看，TCP 好像什么都比较好。

为什么还会有人选择 UDP？

因为每一个额外的功能，都可能带来额外的成本。

课本列出了四个主要原因。

**5.1 Finer Application-Level Control Over What Data Is Sent, and When**

**Application 可以更精细地控制发送什么数据，以及什么时候发送。**

假设你正在开发一个 Real-Time Video Conferencing Application。

Camera 每秒产生 30 个 Frame。

也就是说，大约每 33 ms 就有一个新的 Frame。

假设为了方便理解，每个 Frame 对应一个发送单位。

| 时间   | Camera 产生的数据 |
| ------ | ----------------- |
| 0 ms   | Frame 1           |
| 33 ms  | Frame 2           |
| 66 ms  | Frame 3           |
| 99 ms  | Frame 4           |
| 132 ms | Frame 5           |

现在 Frame 2 在传输过程中丢失了。

*如果使用 TCP*

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Frame 1
    S-xR: Frame 2 Lost
    S->>R: Frame 3
    S->>R: Frame 4
    S->>R: Frame 5

    Note over R: 等待缺失的数据

    S->>R: Retransmit Frame 2

    Note over R: Application 才能依序读取后续数据

```

虽然 Frame 3、4、5 对应的数据可能已经到达 Receiver，但是由于 TCP 提供 In-Order Byte Stream，Application 必须等待前面缺失的 Bytes 被补回来，才能读取后面的 Bytes。

这就是 **Head-of-Line Blocking** 的一个例子。

对于 File Transfer，这很好。

因为下载一个 ZIP File 时，你不希望中间的数据缺失。

但是对于 Video Call，情况就不一样了。

你可能更愿意跳过已经过时的画面，继续播放最新的画面。

*如果使用 UDP*

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Frame 1
    S-xR: Frame 2 Lost
    S->>R: Frame 3
    S->>R: Frame 4
    S->>R: Frame 5

    Note over R: Application 可以决定跳过 Frame 2

```

Application 可以自行决定：

- 忽略已经过时的数据。
- 只重新发送重要的数据。
- 降低 Video Resolution。
- 降低 Bitrate。
- 优先处理最新的 Frame。

当然，现实中的 Video Frame 可能被拆成多个 Packet，而且 Frame 之间可能存在 Encoding Dependency，这里是为了理解原理而简化。

*联系你之前做的 YOLO Video Processing Project*

你之前解决 Camera Preview 延迟时，使用了一个 One-Frame Queue。

当新的 Frame 到来时，如果旧的 Frame 还没有处理，就用新的 Frame 替换它。

为什么？

因为对于 Real-Time Camera Preview 来说，看到最新的画面比处理完每一张历史画面更重要。

这里的设计思路非常相似。

UDP 允许 Application 根据自己的需求决定如何处理过时或丢失的数据。

另外，TCP 的 Congestion Control 也可能限制发送速率，而 UDP 本身没有这项机制。不过，这不代表 Application 可以无限制发送，后面会解释。

------

**5.2 No Connection Establishment**

**UDP 不需要建立 Connection，因此可以省去 Connection Establishment Delay。**

假设 Client 和 Server 之间的 RTT 是 100 ms。

RTT 即 Round-Trip Time，代表数据从 Client 到 Server 再返回 Client 所需要的时间。

现在我们只想进行一次简单的 DNS Query。

*使用 TCP*

假设需要新建 TCP Connection，并且忽略其他处理时间。

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: SYN
    S->>C: SYN + ACK
    Note over C,S: 1 RTT = 100 ms
    C->>S: ACK + DNS Query
    S->>C: DNS Response
    Note over C,S: Another 1 RTT = 100 ms

```

总共大约需要：

\[ 1\ RTT+1\ RTT=200\ ms \]

*使用 UDP*

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server

    C->>S: DNS Query
    S->>C: DNS Response
    Note over C,S: 1 RTT = 100 ms
```

总共大约需要：

\[ 1\ RTT=100\ ms \]

| 操作                     | TCP    | UDP    |
| ------------------------ | ------ | ------ |
| Connection Establishment | 100 ms | 0 ms   |
| Query + Response         | 100 ms | 100 ms |
| Total                    | 200 ms | 100 ms |

对于只有一次简单 Request 和 Response 的 Application，这个差别很明显。

这也是传统 DNS 通常使用 UDP 的主要原因之一。

不过，如果 TCP Connection 已经建立并可以重复使用，就不需要每一次 Query 都支付这笔额外时间。因此不能简单地认为 UDP 永远比 TCP 快一倍。

------

**5.3 No Connection State**

**UDP 不需要像 TCP 一样为每一个 Connection 维护大量状态信息。**

这里我们需要先理解什么是 State。

State 可以理解为系统为了记住当前通信情况而保存的信息。

假设一个 TCP Server 正在和 Client A 通信。

它需要记住很多事情。

- 目前已经发送了多少 Bytes？
- 哪些数据还没有收到 ACK？
- 下一次应该发送哪个 Sequence Number？
- Receiver 还有多少 Buffer Space？
- 当前允许发送多少数据？
- 哪些数据可能需要 Retransmission？

因此，TCP 需要维护以下信息。

| Connection State              | 用途                           |
| ----------------------------- | ------------------------------ |
| Send Buffer                   | 保存等待发送或尚未被确认的数据 |
| Receive Buffer                | 保存已经接收的数据             |
| Sequence Number               | 追踪发送的数据位置             |
| Acknowledgment Number         | 追踪已经确认的数据             |
| Congestion Control Parameters | 控制发送速率                   |

而且，每一个 TCP Connection 都需要维护自己的 State。

```mermaid

flowchart TD
    S["TCP Server Process"] --> A["Connection Socket A"]
    S --> B["Connection Socket B"]
    S --> C["Connection Socket C"]

    A --> D["State for Client A"]
    B --> E["State for Client B"]
    C --> F["State for Client C"]

```

如果同时有 100,000 个 TCP Connection，Server 就需要维护大量 Connection State。

而 UDP 本身不需要为每个 Client 维护这些信息。

```mermaid

flowchart TD
    A["Client A"] --> D["UDP Server Socket"]
    B["Client B"] --> D
    C["Client C"] --> D
    D --> E["Server Process"]

```

所以对于像 DNS Server 这种需要处理大量独立、短小 Request 的 Application，UDP 可以减少维护 Connection 所需要的资源。

不过，**No Connection State 不代表 UDP 完全不使用 Memory。**

UDP Socket 仍然需要 Buffer 和其他 Operating System Resources。Application 也可以根据自己的需要维护 Client State。

例如，一个使用 UDP 的 Online Game Server 仍然需要记住每个玩家的位置、血量和游戏状态。

这些属于 Application State。

------

**5.4 Small Packet Header Overhead**

**UDP 的 Header 更小。**

| Protocol | Header Size   |
| -------- | ------------- |
| UDP      | 8 Bytes       |
| TCP      | 最少 20 Bytes |

TCP Header 之所以比较大，是因为它需要携带更多信息来支持 Reliable Data Transfer、Flow Control 等功能。

假设现在 Application 只想发送 20 Bytes 的数据。

| 内容                   | TCP      | UDP      |
| ---------------------- | -------- | -------- |
| Application Data       | 20 Bytes | 20 Bytes |
| Transport Layer Header | 20 Bytes | 8 Bytes  |
| Total Segment Size     | 40 Bytes | 28 Bytes |
| Header 占比            | 50%      | 28.57%   |

这里只计算 Transport Layer，忽略 IP Header 和其他 Layer 的 Overhead。

如果每秒发送 1,000 个这样的 Segment，使用 UDP 可以减少的 Transport Layer Header 数据量为：

\[ (20-8)\times 1000 = 12{,}000\,\text{Bytes/s} \]

对于需要频繁发送小型 Message 的 Application，这种差别就比较明显。

------

**6. 哪些 Application 使用 TCP 或 UDP？**

课本 Figure 3.6 介绍了不同 Application 使用的 Transport Protocol。

结合课本内容，可以整理成下面的表格。

| Application            | Application Layer Protocol | Transport Protocol     |
| ---------------------- | -------------------------- | ---------------------- |
| Email                  | SMTP                       | TCP                    |
| Remote Terminal Access | Telnet / SSH               | TCP                    |
| File Transfer          | FTP                        | TCP                    |
| Web                    | HTTP/1.1                   | TCP                    |
| Web                    | HTTP/2                     | TCP                    |
| Web                    | HTTP/3                     | QUIC over UDP          |
| Domain Name Resolution | DNS                        | UDP / TCP              |
| Network Management     | SNMP                       | 通常 UDP               |
| Internet Telephony     | RTP 等                     | 通常 UDP               |
| Video Conferencing     | WebRTC 等                  | 常用 UDP，也可使用 TCP |
| Stored Video Streaming | HTTP 等                    | TCP / QUIC over UDP    |

这里有几个值得特别理解的地方。

**6.1 为什么 SNMP 使用 UDP？**

SNMP 全称为 Simple Network Management Protocol。

假设你是一名 Network Administrator，负责管理一家公司的 Router 和 Switch。

你想知道：

- Router 是否正常运行？
- CPU Usage 是多少？
- Network Interface 有没有发生错误？
- 有多少 Packet 被丢弃？

SNMP 可以帮助你获取这些信息。

但是想象一下，如果整个 Network 已经非常 Congested，你才需要检查 Router 出了什么问题。

这时候，如果 Network Management Application 本身还需要建立复杂的 Connection，诊断可能会变得更加困难。

UDP 可以直接发送短小的 Management Message，减少额外的通信步骤。

当然，UDP Message 在 Network Congestion 时仍然可能丢失。

**6.2 为什么 Video Streaming 也可以使用 TCP？**

你可能会想，刚才不是说 Video 比较适合 UDP 吗？

这里需要区分两种情况。

|                             | Real-Time Video Conferencing | Stored Video Streaming |
| --------------------------- | ---------------------------- | ---------------------- |
| 例子                        | Google Meet、Zoom            | YouTube、Netflix       |
| 能否提前 Buffer             | 非常有限                     | 可以                   |
| 对 Delay 的敏感程度         | 非常高                       | 相对较低               |
| 是否可以等待 Retransmission | 时间有限                     | 通常可以               |
| 常见选择                    | UDP                          | TCP 或 QUIC over UDP   |

当你观看 YouTube 时，它可以提前下载接下来几秒的视频。

即使某个 Packet 丢失了，只要在播放到对应画面之前完成 Retransmission，你可能完全没有察觉。

但是 Video Call 不一样。

对方还没有说出下一句话，你根本无法提前下载未来的声音和画面。

这就是为什么同样属于 Multimedia Application，却可能选择不同的 Transport Protocol。

------

**7. UDP 没有 Congestion Control 会发生什么？**

作者接下来特别提醒，使用 UDP 必须非常小心。

因为 UDP 本身没有 Congestion Control。

**7.1 什么是 Congestion？**

假设现在有三个 Sender，它们都需要经过同一个 Router，且 Router 的 Outgoing Link Capacity 只有 100 Mbps。

每个 Sender 都以 50 Mbps 的速率发送数据。

```mermaid

flowchart TD
    A["Sender A - 50 Mbps"] --> R["Router"]
    B["Sender B - 50 Mbps"] --> R
    C["Sender C - 50 Mbps"] --> R
    R -->|"Capacity 100 Mbps"| D["Destination Network"]

```

总共进入 Router 的数据为：

\[ 50+50+50=150\ Mbps \]

但是 Router 每秒只能发送：

\[ 100\ Mbps \]

多出来的 50 Mbps 怎么办？

最初，Router 会将 Packet 暂时放进 Queue。

但是 Queue 的空间有限。

```mermaid

flowchart TD
    A["Incoming Rate > Outgoing Capacity"]
    A --> B["Packet 在 Queue 中累积"]
    B --> C["Queuing Delay 增加"]
    C --> D["Buffer 填满"]
    D --> E["Packet Loss"]

```

这就是 Network Congestion 的基本形成过程。

**7.2 TCP 会怎么做？**

TCP 有 Congestion Control。

当 TCP 检测到 Network 可能出现 Congestion 时，它会根据所使用的算法降低发送速率。

例如：

```
50 Mbps → 35 Mbps → 25 Mbps
```

这些数字只是示意，实际算法会在 3.7 学习。

**7.3 UDP 会怎么做？**

UDP 本身不会自动降低发送速率。

如果 Application 一直要求 UDP 以 50 Mbps 发送，它就不会因为自身具备某种 Congestion Control 机制而主动减速。

这会产生两个严重问题。

*问题一：UDP 自己也会受到影响*

如果所有人都不断发送大量数据，Router 会不断丢弃 Packet。

最终，即使 Sender 发送了大量数据，Receiver 实际收到的有效数据也可能非常少。

严重时，Network 可能出现 Congestion Collapse。

*问题二：UDP 可能挤压 TCP 的资源*

假设现在有两个 Application 共享一个 100 Mbps 的 Bottleneck Link。

- Application A 使用 TCP。
- Application B 使用 UDP，并且没有自行实现 Congestion Control。

以下是一个简化的示意。

| 阶段                  | TCP Sending Rate | UDP Sending Rate |
| --------------------- | ---------------- | ---------------- |
| 开始                  | 50 Mbps          | 50 Mbps          |
| UDP 增加发送量        | 50 Mbps          | 80 Mbps          |
| TCP 检测到 Congestion | 25 Mbps          | 80 Mbps          |
| TCP 进一步减速        | 15 Mbps          | 80 Mbps          |

TCP 因为检测到 Congestion 而退让，但 UDP Application 仍然持续发送大量数据。

结果就是 TCP 可能越来越难获得足够的 Network Resources。

课本将这种情况称为 **Crowding Out of TCP Sessions**。

因此：

> UDP 没有内置 Congestion Control，不代表使用 UDP 的 Application 就不需要 Congestion Control。

Application Developer 可以在 UDP 之上实现自己的 Congestion Control，例如根据 Network 情况动态调整 Video Bitrate。

------

**8. UDP 可以实现 Reliable Data Transfer 吗？**

**可以。**

这是作者在进入 3.3.1 之前，最后强调的一个重要概念。

UDP 本身没有提供 Reliable Data Transfer，但是我们可以在 UDP 之上实现它。

假设你现在是一名 Application Developer。

你想使用 UDP，同时又希望数据能够可靠地到达 Receiver。

你可以自己设计以下机制。

| Mechanism            | 作用                         |
| -------------------- | ---------------------------- |
| Sequence Number      | 标记数据的顺序，识别重复数据 |
| Acknowledgment (ACK) | 通知 Sender 数据已经收到     |
| Timer                | 判断是否等待太久             |
| Retransmission       | 重新发送可能丢失的数据       |
| Duplicate Detection  | 避免重复交付相同的数据       |

例如：

```mermaid

sequenceDiagram
    participant A as Sender Application
    participant B as Receiver Application

    A->>B: UDP Data 1
    B->>A: ACK 1

    A-xB: UDP Data 2 Lost

    Note over A: Timeout

    A->>B: Retransmit Data 2
    B->>A: ACK 2

    A->>B: UDP Data 3
    B->>A: ACK 3

```

整个过程中，底层的 UDP 没有发生任何改变。

是我们在 UDP 之上增加了额外的功能。

这也正是接下来 **3.4 Principles of Reliable Data Transfer** 将要详细研究的问题。

**8.1 现实中的例子 — QUIC**

还记得我们在 2.6.3 学过的 QUIC 吗？

QUIC 就是一个非常好的例子。

```mermaid

flowchart TD
    subgraph Traditional["HTTP/2"]
        A["HTTP/2"] --> B["TLS"]
        B --> C["TCP"]
        C --> D["IP"]
    end

    subgraph Modern["HTTP/3"]
        E["HTTP/3"] --> F["QUIC"]
        F --> G["UDP"]
        G --> H["IP"]
    end

```

虽然 QUIC 建立在 UDP 之上，但是 QUIC 自己提供了很多功能。

- Reliable Data Transfer
- Congestion Control
- Flow Control
- Connection Establishment
- Encryption
- Multiple Streams

所以，HTTP/3 使用 UDP，并不意味着访问网页时，丢失的文字和图片就不会被重新传输。

这些可靠性机制由 QUIC 提供。

按照课本的分层视角，QUIC 的机制实现在 UDP 之上，通常运行于 User Space。从功能上来说，QUIC 本身也是一个 Transport Protocol。

这也解释了为什么有人愿意使用 UDP，然后又重新实现一些 TCP 已经拥有的功能。

因为这样可以根据新的需求重新设计这些机制，获得更大的灵活性。

------

**9. 总结 — UDP 的设计哲学**

如果将这一节的所有内容串起来，可以得到下面这张图。

```mermaid

flowchart TD
    A["IP 提供 Host-to-Host Communication"]
    A --> B["需要 Process-to-Process Communication"]
    B --> C["增加 Multiplexing / Demultiplexing"]
    C --> D["增加 Error Detection"]
    D --> E["UDP"]

    E --> F["No Connection Establishment"]
    E --> G["No Connection State"]
    E --> H["Small Header"]
    E --> I["Finer Application-Level Control"]

    E --> J["缺少额外的传输保障"]
    J --> K["No Reliable Data Transfer"]
    J --> L["No Congestion Control"]

    K --> M["由上层按需实现"]
    L --> M
    M --> N["Example: QUIC"]

```

最后，用一张表格总结 UDP 和 TCP 的区别。

| Feature                       | UDP                                | TCP                           |
| ----------------------------- | ---------------------------------- | ----------------------------- |
| Full Name                     | User Datagram Protocol             | Transmission Control Protocol |
| Communication Model           | Connectionless                     | Connection-Oriented           |
| Handshake                     | No                                 | Yes                           |
| Multiplexing / Demultiplexing | Yes                                | Yes                           |
| Error Detection               | Yes                                | Yes                           |
| Reliable Data Transfer        | No                                 | Yes                           |
| In-Order Delivery             | No                                 | Yes                           |
| Automatic Retransmission      | No                                 | Yes                           |
| Flow Control                  | No                                 | Yes                           |
| Congestion Control            | No                                 | Yes                           |
| Per-Connection State          | No                                 | Yes                           |
| Header Size                   | 8 Bytes                            | 20–60 Bytes                   |
| Data Model                    | Message-Oriented                   | Byte Stream                   |
| 常见应用                      | DNS、SNMP、Real-Time Communication | HTTP/2、FTP、SMTP、SSH        |

**这一节最值得记住的思想是，UDP 的简单是一种刻意的设计选择。**

它只提供最基本的 Transport Layer 服务，让 Application Developer 根据自己的需求决定是否需要 Reliability、Retransmission、Congestion Control，以及应该如何实现这些机制。

而 TCP 则已经将这些常用的机制内置在 Protocol 中。

接下来的 **3.3.1 UDP Segment Structure**，我们就要打开那个只有 8 Bytes 的 UDP Header，看看它里面究竟存放了什么。

### 3.3.1 UDP Segment Structure

在上一节 3.3，我们了解到 UDP 是一个非常简单的 Transport Layer Protocol。

它没有 Connection Establishment，没有 Retransmission，也没有 Congestion Control。

那么，你有没有想过一个问题？

**当你的 Application 将一段数据交给 UDP 时，UDP 到底对这段数据做了什么？**

这一节，我们就来拆开一个 UDP segment，看看它里面究竟装了什么。

------

**1. 从一次 DNS Query 开始**

假设现在你打开 Chrome，在浏览器输入：

```
www.google.com
```

你的电脑需要知道 Google 的 IP address，于是准备向 DNS Server 发送一个 DNS Query（这里假设使用传统的 UDP DNS）。

假设这个 DNS Query 的大小是 32 bytes。

Application Layer 将这 32 bytes 的数据交给 UDP。

但如果 UDP 直接把这 32 bytes 交给 IP，就会出现几个问题。

当 DNS Server 收到这段数据时：

- 它怎么知道应该交给哪个 Process？
- 它怎么知道应该回复给哪个 Port？
- 它怎么知道这段数据有多长？
- 它怎么知道数据在传输过程中有没有损坏？

为了解决这些问题，UDP 在原本的数据前面加上了一小段额外的信息。

这段信息就叫作 **UDP Header**。

```mermaid

flowchart TD
    A["Application Layer<br/>DNS Query<br/>32 bytes"]
    B["Transport Layer<br/>添加 UDP Header<br/>8 bytes"]
    C["UDP Segment<br/>8 + 32 = 40 bytes"]
    D["Network Layer<br/>添加 IP Header"]
    E["IP Datagram"]

    A --> B --> C --> D --> E

```

还记得 Chapter 1 学过的 **Encapsulation** 吗？

这就是 Encapsulation 实际发生的过程。

------

**2. UDP Segment 长什么样子？**

现在来看课本第 173 页的 **Figure 3.7 — UDP segment structure**。

![CleanShot 2026-12-23 at 5.13.33 PM](./assets/CleanShot%202026-12-23%20at%205.13.33%20PM-8017236.png)

它的结构非常简单。

| 16 bits                | 16 bits                     |
| ---------------------- | --------------------------- |
| **Source Port Number** | **Destination Port Number** |
| **Length**             | **Checksum**                |
| Application Data       | Application Data            |
| ⋮                      | ⋮                           |

前两行是 UDP Header，下面则是一整块长度可变的 Application Data。

UDP Header 只有四个 Fields，每个 Field 占用 2 bytes。

| Field                   | Size        | 解决的问题                |
| ----------------------- | ----------- | ------------------------- |
| Source Port Number      | 2 bytes     | 应该回复到哪里？          |
| Destination Port Number | 2 bytes     | 应该交给谁？              |
| Length                  | 2 bytes     | 整个 UDP segment 有多长？ |
| Checksum                | 2 bytes     | 数据有没有损坏？          |
| **Total Header Size**   | **8 bytes** |                           |

因此，无论你发送的是 DNS Query、游戏角色的位置，还是语音数据，UDP Header 始终只有 **8 bytes**。

接下来，我们继续跟着刚才的 DNS Query，逐个理解这些 Fields。

------

**3. Source Port Number & Destination Port Number**

*为什么需要两个 Port Numbers？*

假设你的电脑正在运行以下 Applications：

- Chrome
- Discord
- Spotify

与此同时，DNS Server 也可能运行着多个 Services。

现在，你的电脑准备发送 DNS Query。

假设 Operating System 为这次 DNS 查询使用的 UDP socket 分配了 Port `52341`。

而 DNS Server 正在 Port `53` 上等待 DNS Query。

那么 UDP Header 就会填写：

| Field                   | Value |
| ----------------------- | ----- |
| Source Port Number      | 52341 |
| Destination Port Number | 53    |

```mermaid

sequenceDiagram
    participant C as Your Computer<br/>Port 52341
    participant S as DNS Server<br/>Port 53

    C->>S: DNS Query
    Note over C,S: Source Port = 52341<br/>Destination Port = 53

    S->>C: DNS Response
    Note over C,S: Source Port = 53<br/>Destination Port = 52341

```

注意，当 DNS Server 回复你的时候，两个 Port Numbers 的角色交换了。

*Destination Port Number*

当 DNS Query 到达 DNS Server 时，Operating System 查看 Destination Port Number。

发现是 `53`。

于是它找到对应的 UDP socket，将数据交给 DNS Process。

这就是上一节 3.2 学过的 **Demultiplexing**。

*Source Port Number*

DNS Server 处理完 Query 后，需要将结果回复给你的电脑。

但你的电脑也有很多 sockets。

它怎么知道应该回复给哪一个？

这时候，原本的 Source Port Number `52341` 就派上用场了。

DNS Server 将它作为 Response 的 Destination Port Number。

配合原本的 Source IP Address，就能够将 Response 发回去。

> 可以把 Destination Port 想象成收件人的房间号码，而 Source Port 就是寄件人的房间号码，方便对方回信。

*为什么 Port Number 是 2 bytes？*

因为：

\[ 2\ bytes = 16\ bits \]

16 bits 可以表示：

\[ 2^{16}=65,536 \]

因此 Port Number 的取值范围是：

\[ 0 \sim 65535 \]

这就是为什么你在 Spring Boot 中可以配置：

```
server.port=8080
```

却不能配置：

```
server.port=70000
```

因为 16 bits 根本无法表示 70000。TCP 的 Port Number 同样是 16 bits。

------

**4. Length**

现在，DNS Server 已经知道这段数据应该交给谁了。

接下来的问题是：

**这个 UDP segment 到底有多长？**

还记得刚才的例子吗？

- UDP Header = 8 bytes
- DNS Query = 32 bytes

所以：

\[ UDP\ Length = 8+32=40\ bytes \]

UDP 会将 `40` 写入 Length Field。

| Field                   | Value    |
| ----------------------- | -------- |
| Source Port Number      | 52341    |
| Destination Port Number | 53       |
| Length                  | 40       |
| Checksum                | 待计算   |
| Application Data        | 32 bytes |

这里有一个特别容易混淆的地方。

**Length 包含 UDP Header 和 Application Data，但不包含 IP Header。**

\[ \boxed{UDP\ Length=UDP\ Header+Application\ Data} \]

*既然 Header 永远是 8 bytes，为什么还需要 Length？*

因为 Application Data 的大小并不固定。

想象一下，你正在使用 Discord 和朋友聊天。

有时候发送的是一小段 Audio Data，有时候发送的是其他控制信息。

每个 UDP segment 携带的数据大小都可能不同。

| UDP Segment | Header  | Application Data | Length    |
| ----------- | ------- | ---------------- | --------- |
| Segment 1   | 8 bytes | 32 bytes         | 40 bytes  |
| Segment 2   | 8 bytes | 100 bytes        | 108 bytes |
| Segment 3   | 8 bytes | 500 bytes        | 508 bytes |
| Segment 4   | 8 bytes | 0 bytes          | 8 bytes   |

因此 Receiver 可以通过 Length Field 得知整个 UDP segment 的长度。

甚至可以反过来计算 Application Data 的大小。

\[ Application\ Data\ Size=Length-8 \]

举个例子，假设你收到一个 UDP segment，它的 Length Field 是 `208`。

那么真正交给 Application 的数据就是：

\[ 208-8=200\ bytes \]

------

**5. Checksum**

现在我们来到最后一个 Field，也是下一节 3.3.2 的主角。

想象一下，你的电脑发送了以下 Binary Data：

```
Original Data:
10110010
```

但是，在数据传输的过程中，由于某些物理层面的干扰，其中一个 bit 发生了变化。

```
Received Data:
10110011
```

最后一个 bit 从 `0` 变成了 `1`。

这叫作 **Bit Error**。

问题是，Receiver 从来没有看过原本的数据。

**既然 Receiver 不知道原本的数据长什么样子，它怎么知道收到的数据有没有损坏？**

这就是 Checksum 存在的原因。

*Checksum 的基本思想*

假设我要通过朋友传递三个数字给你。

```
10, 20, 30
```

为了让你能够检查这些数字有没有发生变化，我额外计算一个总和。

\[ 10+20+30=60 \]

然后一起发送给你。

```
Data     = 10, 20, 30
Checksum = 60
```

但是传递过程中，朋友不小心将 `20` 写成了 `25`。

你收到的是：

```
Data     = 10, 25, 30
Checksum = 60
```

于是你自己重新计算。

\[ 10+25+30=65 \]

你发现：

\[ 65\neq60 \]

虽然你不知道原本的数字是什么，但你知道这份数据出现了问题。

这就是 Checksum 的基本思想。

当然，真正的 UDP Checksum 使用的是 **One's Complement Arithmetic**，具体计算方式会在下一节学习。

*UDP 如何使用 Checksum？*

```mermaid

flowchart TD
    subgraph Sender
        A["Application Data"] --> B["计算 Checksum"]
        B --> C["将结果写入 UDP Header"]
    end

    C --> D["通过 Network 传输"]

    subgraph Receiver
        D --> E["验证 Checksum"]
        E --> F{"验证是否通过？"}
        F -->|Yes| G["交给对应的 Socket"]
        F -->|No| H["丢弃损坏的 Segment"]
    end

```

*等等，UDP 不是 Unreliable 的吗？*

你可能会产生一个疑问。

既然 UDP 能够检查数据有没有损坏，为什么我们还说 UDP 是 Unreliable Protocol？

因为 **Error Detection 和 Error Recovery 是两件不同的事情。**

假设你叫朋友帮你送一封信。

朋友发现这封信已经被雨水弄坏了，于是直接把它丢掉，也没有通知你重新寄一封。

他确实发现了问题，但没有解决问题。

UDP 也是类似的情况。

| Capability                   | UDP  |
| ---------------------------- | ---- |
| Error Detection              | ✅    |
| Automatic Retransmission     | ❌    |
| Acknowledgment               | ❌    |
| Guaranteed Delivery          | ❌    |
| Guaranteed In-order Delivery | ❌    |

而且 Checksum 也无法检测所有可能的错误。

所以即使拥有 Checksum，UDP 依然是 Unreliable Protocol。

> 课本还提到一个细节，UDP Checksum 的计算范围除了 UDP Header 和 Application Data，还包括部分来自 IP Header 的信息。这部分信息称为 Pseudo Header。

------

**6. Application Data**

最后，我们来看看 UDP segment 中真正要传输的内容。

也就是 **Application Data**，又称为 **Payload**。

不同的 Application 会交给 UDP 不同形式的数据。

| Application     | Application Data 可能包含 |
| --------------- | ------------------------- |
| DNS             | Query / Response Message  |
| Online Gaming   | Player Position           |
| Voice Call      | Encoded Audio Samples     |
| Video Streaming | Encoded Video Data        |
| QUIC            | QUIC Packet               |

有趣的是，UDP 完全不需要理解这些数据的含义。

它不需要知道：

- `www.google.com` 是一个 Domain Name。
- 某些 bytes 代表玩家的位置。
- 某些 bytes 代表一段声音。

对于 UDP 来说，这些都只是一串 bytes。

至于这些 bytes 应该如何解读，那是 Application Layer 的责任。

这也是为什么同一个 UDP Protocol 能够被如此多不同的 Applications 使用。

------

**7. 把整个过程串起来**

现在，我们终于可以完整地理解最开始的 DNS Query 了。

假设 DNS Query 使用以下信息：

| Field            | Value        |
| ---------------- | ------------ |
| Source IP        | 192.168.1.10 |
| Destination IP   | 8.8.8.8      |
| Source Port      | 52341        |
| Destination Port | 53           |
| DNS Query Size   | 32 bytes     |

经过 Encapsulation 后：

```mermaid

flowchart TD
    subgraph IP["IP Datagram"]
        A["IP Header<br/>Source IP: 192.168.1.10<br/>Destination IP: 8.8.8.8"]

        subgraph UDP["UDP Segment — 40 bytes"]
            B["UDP Header — 8 bytes<br/>Source Port: 52341<br/>Destination Port: 53<br/>Length: 40<br/>Checksum: xxxx"]
            C["Application Data — 32 bytes<br/>DNS Query: www.google.com"]
            B --- C
        end

        A --- B
    end

```

假设使用没有 Options 的 IPv4 Header，那么整个 IP Datagram 的大小就是：

\[ 20+8+32=60\ bytes \]

现在你应该能够理解各个 Layer 的分工了。

| Layer             | 负责解决的问题        |
| ----------------- | --------------------- |
| Application Layer | 我要发送什么内容？    |
| Transport Layer   | 应该交给哪个 Socket？ |
| Network Layer     | 应该送到哪一台 Host？ |

------

**8. 为什么 UDP Header 只有 8 bytes？**

回到上一节介绍的 UDP 设计理念。

UDP 希望在 IP 提供的服务之上，只增加少量必要的功能。

所以你会发现，UDP Header 里面没有：

- Sequence Number
- Acknowledgment Number
- Receive Window

因为 UDP 本身并不负责保证顺序、确认接收或者 Flow Control。

没有这些机制，自然也就不需要为这些机制预留 Header Fields。

|                          | UDP     | TCP      |
| ------------------------ | ------- | -------- |
| Minimum Header Size      | 8 bytes | 20 bytes |
| Header Size              | Fixed   | Variable |
| Connection Establishment | No      | Yes      |
| Reliable Data Transfer   | No      | Yes      |

现在你就可以从 UDP 的内部结构，理解为什么上一节说 UDP 是一个非常轻量的 Protocol。

**一个 Protocol 的 Header 结构，往往反映了这个 Protocol 想要提供什么服务。**

------

**9. Summary**

这一节其实只需要记住四个问题。

假设你收到一个 UDP segment。

| 你想知道什么？        | 查看哪个 Field？        |
| --------------------- | ----------------------- |
| 对方使用哪个 Port？   | Source Port Number      |
| 应该交给哪个 Socket？ | Destination Port Number |
| 整个 Segment 有多大？ | Length                  |
| 数据是否可能损坏？    | Checksum                |

每个 Field 都是 2 bytes，加起来就是 8 bytes。

\[ \boxed{UDP\ Segment=8\ bytes\ Header+Application\ Data} \]

------

下一节 **3.3.2 UDP Checksum**，我们将深入研究刚才留下的一个问题。

假设 Sender 和 Receiver 之间相隔几千公里，Receiver 从未见过原始数据。

那么，Sender 究竟是如何利用仅仅 **16 bits 的 Checksum**，让 Receiver 有能力检测一整段数据中发生的错误？

这就是下一节要解决的问题。

### 3.3.2 UDP Checksum

上一节 **3.3.1 UDP Segment Structure**，我们认识了 UDP header 里面的四个 fields。

| Field            | Size        | 作用                           |
| ---------------- | ----------- | ------------------------------ |
| Source Port      | 16 bits     | 谁发送的                       |
| Destination Port | 16 bits     | 应该交给哪个 socket            |
| Length           | 16 bits     | UDP segment 有多长             |
| **Checksum**     | **16 bits** | **数据在传输过程中有没有损坏** |

这一节，我们就来深入了解最后一个 field —— **Checksum**。

------

**1. 为什么我们需要 Checksum？**

想象一下，你正在玩一款 multiplayer online game。

你的角色目前有 100 HP，游戏服务器需要通过 UDP 把这个信息发送给你的电脑。

为了方便理解，假设 HP 使用 8 bits 来表示。

```
100 = 01100100
```

Server 发送了这个数据。

```mermaid

flowchart LR
    A["Game Server<br/>HP = 100"] --> B["Router A"]
    B --> C["Router B"]
    C --> D["Router C"]
    D --> E["Your Computer"]

```

但是，在传输过程中，由于某种原因，例如电磁干扰（noise），其中一个 bit 从 `0` 变成了 `1`。

```
Sender:    01100100  = 100
Receiver:  01101100  = 108
               ↑
          Bit flipped
```

你的电脑最终收到的是 108 HP。

问题来了。

**你的电脑怎么知道自己收到的数据是错误的？**

对于你的电脑来说，108 完全是一个合法的数字。它也没有看过 Server 原本发送的数据。

它根本没有办法直接判断。

这就是 Checksum 想要解决的问题。

> Sender 在发送数据之前，先根据数据计算出一个额外的数值，一起发送给 Receiver。Receiver 利用这个数值检查数据有没有发生变化。

这个额外的数值就叫作 **Checksum**。

------

**2. Checksum 的设计思想**

先不要急着看 binary，我们用平时熟悉的十进制来理解。

假设我想通过电话告诉你三个数字。

```
12
25
30
```

但是电话的信号很差，你有可能会听错。

于是，我决定在告诉你这三个数字之后，再告诉你它们的总和。

```
12 + 25 + 30 = 67
```

所以我会告诉你四个数字。

```
12, 25, 30, 67
```

其中最后一个数字就是用来检查的。

*情况一：你没有听错*

```
Received Data: 12, 25, 30
Checksum:      67

12 + 25 + 30 = 67

67 == 67  ✅
```

*情况二：你听错了一个数字*

你把 25 听成了 28。

```
Received Data: 12, 28, 30
Checksum:      67

12 + 28 + 30 = 70

70 != 67  ❌
```

虽然你不知道原本正确的数字是什么，但是你知道某个地方出了问题。

这就是 **Error Detection** 的基本思想。

UDP Checksum 背后的理念也是一样的，只不过电脑使用 binary，而且计算方式稍微特别一点。

------

**3. UDP 如何计算 Checksum？**

书中第 174 页有一句比较难理解的话：

> UDP at the sender side performs the 1s complement of the sum of all the 16-bit words in the segment, with any overflow encountered during the sum being wrapped around.

这句话其实描述了三个操作。

1. 将数据划分成多个 **16-bit words**。
2. 将所有 words 加起来，遇到 overflow 就进行 **Wraparound**。
3. 对最终结果进行 **1's Complement**。

我们一个一个来理解。

*3.1 什么是 16-bit word？*

这里的 word 和英文单词没有关系。

在这里，一个 word 代表一组 16 bits 的数据，也就是 2 bytes。

假设我们有以下 48 bits 的数据。

```
011001100110000001010101010101011000111100001100
```

UDP 会将它划分成三个 16-bit words。

```
Word 1: 0110011001100000

Word 2: 0101010101010101

Word 3: 1000111100001100
```

这就是书中使用的例子。

为什么是 16 bits？

因为 UDP 使用的是一种称为 **Internet Checksum** 的算法，其计算单位和最终结果都是 16 bits，刚好能够存放在 UDP header 的 Checksum field 里面。

------

*3.2 什么是 Wraparound？*

在学习 Wraparound 之前，我们先回忆一下 binary addition。

```
0 + 0 = 0

0 + 1 = 1

1 + 0 = 1

1 + 1 = 10
```

最后一种情况会产生 carry。

为了方便观察，我们暂时使用 4 bits 来计算。

```
    1011    (11)
  + 0110    (6)
  -------
   10001    (17)
```

问题来了。

我们只有 4 bits 的空间，但是现在的结果需要 5 bits 才能存放。

这种情况就叫作 **Overflow**。

```
   1 | 0001
   ↑     ↑
Overflow  4 bits
```

一般的固定长度 unsigned integer addition 可能会直接丢弃最左边的 `1`。

但是 UDP Checksum 的做法是将这个多出来的 `1` 加回到最右边。

```
    0001
  + 0001
  ------
    0010
```

所以最终结果是 `0010`。

这个操作就叫作 **Wraparound**，也称为 **End-around Carry**。

之所以叫 Wraparound，是因为你可以想象最左边多出来的 bit 绕了一圈，回到最右边重新参与计算。

如果加回来之后又产生 overflow，就继续重复这个过程。

------

*3.3 什么是 1's Complement？*

这个就非常简单了。

把所有的 `0` 变成 `1`，所有的 `1` 变成 `0`。

例如：

```
Original:          10110010

1's Complement:    01001101
```

在 Java 里面，你可以把它理解为 Bitwise NOT operator `~`，只保留需要的位数。

那么为什么 UDP 要特地进行这个操作呢？

我们先完成书中的计算，你就会明白这个设计的巧妙之处。

------

**4. Sender 如何计算 Checksum？（书中的例子）**

现在我们回到书中第 174 页的例子。

假设 Sender 有三个 16-bit words。

```
Word 1: 0110011001100000
Word 2: 0101010101010101
Word 3: 1000111100001100
```

*Step 1：将 Word 1 和 Word 2 相加*

```
    0110011001100000
  + 0101010101010101
  ------------------
    1011101110110101
```

目前没有 overflow，所以直接继续。

*Step 2：将结果与 Word 3 相加*

```
    1011101110110101
  + 1000111100001100
  ------------------
   10100101011000001
```

注意！

现在的结果有 17 bits。

```
  1 | 0100101011000001
  ↑
Overflow
```

所以我们需要进行 Wraparound。

```
    0100101011000001
  + 0000000000000001
  ------------------
    0100101011000010
```

这就是所有 words 相加之后的结果。

*Step 3：进行 1's Complement*

将所有 bits 翻转。

```
Sum:       0100101011000010
           ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
Checksum:  1011010100111101
```

最终得到：

**Checksum = `1011010100111101`**

*Step 4：将 Checksum 放进 UDP header*

Sender 把刚刚计算出来的结果放进 Checksum field，然后将整个 UDP segment 发送出去。

```mermaid

flowchart TD
    A["UDP Segment<br/>Checksum field = 0"]
    B["Divide into 16-bit words"]
    C["Add all words"]
    D{"Overflow?"}
    E["Wraparound"]
    F["1's Complement"]
    G["Store result in Checksum field"]
    H["Send UDP Segment"]

    A --> B --> C --> D
    D -->|Yes| E
    E --> D
    D -->|No| F
    F --> G --> H

```

这里暂时跟着课本简化计算范围，实际参与计算的数据我们稍后再讨论。

------

**5. Receiver 如何检查 Checksum？**

现在轮到 Receiver 了。

Receiver 收到了刚才的三个 words，以及 Sender 计算出来的 Checksum。

```
Word 1:    0110011001100000
Word 2:    0101010101010101
Word 3:    1000111100001100
Checksum:  1011010100111101
```

Receiver 的工作非常简单。

**将所有的 words，包括 Checksum，一起加起来，同样处理 Wraparound。**

我们已经知道前三个 words 相加的结果。

```
    0100101011000010    Sum
  + 1011010100111101    Checksum
  ------------------
    1111111111111111
```

结果全部都是 `1`！

这意味着 Checksum 检查通过了。

| 最终结果           | Receiver 的判断 |
| ------------------ | --------------- |
| `1111111111111111` | 没有检测到错误  |
| `1111111111111110` | 检测到错误      |
| `1111011111111111` | 检测到错误      |
| `0111111111111111` | 检测到错误      |

只要其中有任何一个 bit 是 `0`，就代表检测到了错误（假设启用了 Checksum）。

------

**6. 为什么需要 1's Complement？**

现在我们可以回答刚才的问题了。

假设计算出来的 Sum 是：

```
10110010
```

它的 1's Complement 是：

```
01001101
```

当你把它们加起来的时候：

```
    10110010
  + 01001101
  ----------
    11111111
```

你有没有发现一件事情？

每一个位置一定都是以下两种情况之一。

```
1 + 0 = 1
0 + 1 = 1
```

所以无论原本的 Sum 是什么，只要加上自己的 1's Complement，结果一定全部都是 `1`。

用数学表示就是：

\[ S+\overline{S}=2^{16}-1=65535 \]

这就是这个设计的巧妙之处。

Sender 事先计算出一个能够让总和变成全 `1` 的数值。Receiver 只需要将收到的所有内容加起来，然后检查是否全部为 `1`。

这样一来，Receiver 甚至可以直接将 Checksum field 当作普通的 16-bit word 一起参与计算。

------

**7. 如果传输过程中真的发生了错误呢？**

我们使用一个简化的 8-bit 例子。

*Sender*

```
    00110010    (50)
  + 00010100    (20)
  ----------
    01000110    (70)
```

进行 1's Complement。

```
Sum:       01000110
Checksum:  10111001
```

Sender 将数据发送出去。

但是在传输过程中，第一个数字发生了 bit flip。

```
Original:  00110010    (50)
Received:  00110011    (51)
                  ↑
              Bit flipped
```

*Receiver*

Receiver 将收到的数据和 Checksum 加起来。

```
    00110011    (51)
  + 00010100    (20)
  ----------
    01000111    (71)

    01000111
  + 10111001
  ----------
   100000000
```

进行 Wraparound。

```
    00000000
  + 00000001
  ----------
    00000001
```

最终结果：

```
Expected: 11111111
Actual:   00000001

❌ Error Detected
```

虽然 Receiver 不知道到底是哪一个 bit 出了问题，但是它知道这份数据已经损坏了。

------

**8. Checksum 能够检测到所有错误吗？**

这是一个非常重要的问题。

答案是 **不能**。

还记得刚才打电话的例子吗？

假设我发送以下数据。

```
12 + 25 + 30 = 67
```

但是你把两个数字都听错了。

```
13 + 24 + 30 = 67
```

第一个数字增加了 1，第二个数字减少了 1。

两个错误刚好互相抵消。

最终的 Checksum 仍然是正确的。

UDP Checksum 也存在相同的问题。

例如，使用简化的 4-bit 数据：

|              | Original   | Received   |
| ------------ | ---------- | ---------- |
| Word 1       | `0100` (4) | `0101` (5) |
| Word 2       | `0011` (3) | `0010` (2) |
| Sum          | `0111` (7) | `0111` (7) |
| Checksum     | `1000`     | `1000`     |
| Verification | `1111` ✅   | `1111` ✅   |

虽然两个 bits 已经发生了变化，但是 Receiver 完全没有发现。

因此，你需要区分以下两个概念。

- **Checksum failed** — 确定检测到了错误。
- **Checksum passed** — 没有检测到错误，但仍然有可能存在错误。

UDP Checksum 能够检测所有 single-bit errors，但某些 multiple-bit errors 可能逃过检查。

------

**9. Ethernet 已经有 Error Detection，为什么 UDP 还需要？**

这是书中接下来提出的一个非常值得思考的问题。

还记得 Chapter 1 学过的 Internet protocol stack 吗？

| Layer             | Protocol Example      |
| ----------------- | --------------------- |
| Application Layer | HTTP, DNS             |
| Transport Layer   | UDP                   |
| Network Layer     | IP                    |
| Link Layer        | Ethernet, Wi-Fi       |
| Physical Layer    | Physical transmission |

其实很多 Link Layer protocols，例如 Ethernet，本身就已经提供 Error Detection。

那么为什么 Transport Layer 还要再做一次？

难道不会重复工作吗？

我们来想象一次真实的数据传输过程。

```mermaid

flowchart LR
    A["Host A"] -->|"Link 1"| B["Router 1"]
    B -->|"Link 2"| C["Router 2"]
    C -->|"Link 3"| D["Host B"]

    A -.->|"UDP Checksum<br/>End-to-End"| D

```

Link Layer 通常只负责检查相邻两个设备之间的数据传输。

例如：

- Host A → Router 1
- Router 1 → Router 2
- Router 2 → Host B

UDP 则负责从最初的 Host A 一直到最终的 Host B。

这里存在两个问题。

*原因一：并非所有 Link 都提供 Error Detection*

Internet 是由大量不同的 networks 组成的。

你的数据在传输过程中，可能经过 Wi-Fi、Ethernet，以及其他不同的 Link Layer technologies。

```mermaid

flowchart LR
    A["Host A"] -->|"Error Checking ✅"| B["Router 1"]
    B -->|"No Error Checking ❌"| C["Router 2"]
    C -->|"Error Checking ✅"| D["Host B"]

```

假设中间的某一段 Link 没有提供 Error Detection，而且数据刚好在这里损坏了。

后面的 Link 即使提供 Error Detection，也可能只是准确地把已经损坏的数据传下去。

所以我们不能完全依赖 Link Layer。

*原因二：数据可能在 Router 内部损坏*

这个原因更加有意思。

假设所有的 Link 都提供 Error Detection，而且每一次传输都完全正确。

那么数据是否就一定安全了呢？

还是不一定。

还记得 Chapter 1 学过的 **Store-and-Forward Transmission** 吗？

Router 收到 packet 以后，可能需要暂时将它保存在 memory 或 buffer 里面，等待下一次传输。

想象以下情况。

```mermaid

flowchart TD
    A["Host A sends<br/>01100100"]
    B["Router receives<br/>01100100"]
    C["Link Layer Check<br/>Passed ✅"]
    D["Stored in Router Memory"]
    E["Memory Bit Error<br/>01101100"]
    F["New Link Layer Frame<br/>New Error Checking Value"]
    G["Host B receives<br/>01101100"]
    H["Link Layer Check<br/>Passed ✅"]
    I["UDP Checksum<br/>Failed ❌"]

    A --> B --> C --> D --> E --> F --> G --> H --> I

```

整个过程是这样的。

1. Router 正确收到 `01100100`，Link Layer 检查通过。
2. 数据暂时存储在 Router memory 里面。
3. Memory 发生 bit error，数据变成 `01101100`。
4. Router 准备发送数据，根据已经损坏的数据生成新的 Link Layer error checking value。
5. Host B 正确收到 Router 发出的 `01101100`，Link Layer 检查再次通过。
6. Host B 使用原始 Sender 计算的 UDP Checksum，终于发现数据发生了变化。

你会发现，每一段 Link 的传输都没有问题，但是最终收到的数据依然是错误的。

这就是为什么我们需要 **End-to-End Error Detection**。

------

**10. End-to-End Principle**

这里作者顺便介绍了一个在 Computer Networking 领域非常著名的设计原则。

**End-to-End Principle**

这个原则来自 Saltzer、Reed 和 Clark 在 1984 年发表的经典论文 *End-to-End Arguments in System Design*。

我们可以用一个寄快递的故事来理解。

假设你从 Kuala Lumpur 寄一台 MacBook 给 Penang 的朋友。

中间经过三个物流中心。

每个物流中心都会检查包裹，确保这一段运输没有出现问题。

但是即使每个物流中心都说检查通过，你的朋友收到包裹之后，还是需要亲自打开，确认 MacBook 有没有损坏。

因为只有最终的接收者，才能完成整个交付过程的检查。

对应到 Networking：

| 快递场景         | Networking                   |
| ---------------- | ---------------------------- |
| 寄件人           | Sender                       |
| 收件人           | Receiver                     |
| 物流中心         | Router                       |
| 每段运输的检查   | Link-by-Link Error Detection |
| 最终收件人的检查 | End-to-End Error Detection   |

End-to-End Principle 的核心思想是：

> 如果某项功能必须由通信两端才能完整实现，那么系统就应该在两端实现这项功能。

底层仍然可以提供类似的功能，例如尽早发现错误、减少不必要的传输，从而提高效率。

但系统不能仅仅因为底层已经提供了部分功能，就假设整个 End-to-End 的需求已经得到满足。

UDP Checksum 就是这个原则的一个典型例子。

------

**11. UDP Checksum 检测到错误之后会做什么？**

假设 Receiver 已经发现了数据损坏。

接下来呢？

它会要求 Sender 重新发送吗？

它会尝试修复错误的 bit 吗？

**UDP 本身都不会。**

按照书中的描述，一些 UDP implementations 会直接丢弃损坏的 segment，另一些 implementations 可能会将损坏的数据交给 Application，并附带警告。实际常见的系统通常会直接丢弃检查失败的 segment。

```mermaid

flowchart TD
    A["Receive UDP Segment"]
    B["Verify Checksum"]
    C{"All bits are 1?"}
    D["Deliver to Application"]
    E["Error Detected"]
    F["Discard Segment"]
    G["Deliver with Warning"]

    A --> B --> C
    C -->|Yes| D
    C -->|No| E
    E --> F
    E --> G

```

这里要认识三个不同的概念。

| Concept          | 解决的问题             | UDP 本身是否提供 |
| ---------------- | ---------------------- | ---------------- |
| Error Detection  | 数据有没有损坏？       | ✅                |
| Error Correction | 能不能修复损坏的数据？ | ❌                |
| Retransmission   | 能不能要求重新发送？   | ❌                |

这也解释了为什么 UDP 即使拥有 Checksum，仍然属于 **Unreliable Data Transfer**。

它有能力发现很多错误，却没有提供相应的恢复机制。

而且如果整个 UDP segment 在途中丢失了，Receiver 连 Checksum 都收不到，自然无法通过 Checksum 发现这次丢失。

------

**12. 补充：Checksum 到底检查哪些数据？**

在上一节 3.3.1 的结尾，作者其实提到了一个细节，但为了让读者先理解核心原理，暂时省略了。

真实的 UDP Checksum 计算范围包括：

| 部分             | 是否参与计算 |
| ---------------- | ------------ |
| IP Pseudo Header | ✅            |
| UDP Header       | ✅            |
| UDP Payload      | ✅            |

*什么是 Pseudo Header？*

Pseudo 有「虚拟的、模拟的」的意思。

UDP 会借用 IP header 里面的一些信息来参与 Checksum 计算。

以 IPv4 为例。

| Pseudo Header Field    | Size    |
| ---------------------- | ------- |
| Source IP Address      | 32 bits |
| Destination IP Address | 32 bits |
| Zero                   | 8 bits  |
| Protocol               | 8 bits  |
| UDP Length             | 16 bits |

为什么 UDP 还需要关心 IP Address？

想象一下，你寄了一份文件给 Alice。

文件内容完全正确，没有任何损坏，但是由于地址信息出现错误，文件最终被送到了 Bob 手上。

如果我们只检查文件内容，就可能无法发现这个问题。

因此，将 Source IP、Destination IP 等信息纳入 Checksum，也有助于检测错误投递。

之所以叫 Pseudo Header，是因为它只是为了计算 Checksum 而临时构造出来的，并不会作为额外的 UDP header 发送出去。

另外还有三个实现细节：

- Sender 计算 Checksum 时，先将 Checksum field 设置为 `0`。
- 如果数据长度是奇数个 bytes，就在计算时临时补上一个全 `0` 的 byte，凑成完整的 16-bit word。这个 padding 不会随 UDP segment 发送。
- 在 IPv4 中，UDP Checksum 可以关闭，而 IPv6 中通常必须使用 UDP Checksum。

这些细节现阶段理解即可，重点仍然是前面的计算原理。

------

**13. 总结与下一节的联系**

我们回顾一下整个 UDP Checksum 的工作流程。

```mermaid

flowchart TD
    subgraph Sender
        A["Prepare Data"]
        B["Divide into 16-bit Words"]
        C["Addition with Wraparound"]
        D["1's Complement"]
        E["Insert Checksum"]
        A --> B --> C --> D --> E
    end

    E --> F["Internet<br/>Possible Bit Errors"]

    subgraph Receiver
        G["Receive Segment"]
        H["Add All Words Including Checksum<br/>with Wraparound"]
        I{"Result = 0xFFFF?"}
        J["No Error Detected"]
        K["Error Detected"]
        G --> H --> I
        I -->|Yes| J
        I -->|No| K
    end

    F --> G

```

如果你只想记住这一节最重要的知识，记住以下四句话就足够了。

- **Sender** — 将所有 16-bit words 相加，处理 Wraparound，然后进行 1's Complement。
- **Receiver** — 将所有 words 连同 Checksum 一起相加，检查结果是否全部为 `1`。
- **End-to-End Principle** — 即使每一段 Link 都有 Error Detection，通信两端仍然需要进行检查。
- **Limitation** — Checksum 可以检测错误，但无法保证发现所有错误，也不负责恢复数据。

------

至此，我们已经学完了 **3.3 Connectionless Transport: UDP**。

不过，你有没有发现，我们其实还留下了几个没有解决的问题？

假设你现在要自己设计一个 Transport Layer protocol。

你已经从 UDP 学会了如何使用 Checksum 检测错误。

但是：

- 如果 Receiver 发现数据损坏了，该如何通知 Sender？
- 如果 Sender 发送的数据在途中直接消失了怎么办？
- 如果 Receiver 发出的确认消息也丢失了怎么办？
- 如果 Sender 重新发送，导致 Receiver 收到两份相同的数据怎么办？

这些问题，就是下一节 **3.4 Principles of Reliable Data Transfer** 要带我们一步一步解决的。

接下来，作者会带你从零开始设计一个能够可靠传输数据的 protocol。

## 3.4 Principles of Reliable Data Transfer

在上一节 **3.3.2 UDP Checksum**，我们学习了 UDP 如何利用 Checksum 检测数据在传输过程中有没有发生错误。

但是，仔细想一下，我们其实还有很多问题没有解决。

假设你正在通过 Internet 下载一个 1 GB 的电影，Server 将电影拆分成许多 packets 发送给你。

在传输过程中，可能发生以下情况：

- 某个 packet 的部分 bits 被改变了。
- 某个 packet 在 Router 中被丢弃了。
- 某个 packet 比其他 packets 更迟到达。
- 某个 packet 被重复接收了。

UDP Checksum 可以帮助我们检测部分错误，但接下来呢？

**发现数据损坏之后，谁负责恢复数据？如果整个 packet 消失了，连 Checksum 都没有收到，又该如何发现？**

这就是接下来 Section 3.4 要解决的核心问题。

> How can we provide reliable data transfer over an unreliable channel?
>
> 如何在一个不可靠的传输环境中，实现可靠的数据传输？

------

**1. 为什么需要学习 Reliable Data Transfer？**

你可能会觉得，既然 TCP 已经提供 Reliable Data Transfer，为什么作者不直接开始介绍 TCP？

因为 **Reliable Data Transfer 是整个 Computer Networking 中一个非常基础的问题**。

它出现在多个 layers。

| Layer             | Example | 需要解决的问题                             |
| ----------------- | ------- | ------------------------------------------ |
| Application Layer | QUIC    | 如何在 UDP 之上实现可靠传输                |
| Transport Layer   | TCP     | 如何在 IP 之上实现可靠传输                 |
| Link Layer        | Wi-Fi   | 如何在容易受到干扰的无线环境中实现可靠传输 |

虽然它们工作在不同的 layers，但是面对的核心问题非常相似。

假设你是一名 Protocol Designer，现在需要设计一个 protocol。

你需要思考：

- 如何知道数据有没有损坏？
- 如何知道数据有没有成功到达？
- 如何知道数据有没有丢失？
- 如果数据丢失了，应该怎么办？
- 如何避免重复交付数据？
- 如何保证数据的顺序正确？

这些都是非常通用的问题。

所以作者决定先暂时放下具体的 TCP implementation，带我们从零开始设计一个 Reliable Data Transfer Protocol。

等我们理解了这些原理，再去学习 TCP，就会知道它里面的各种机制为什么存在。

作者甚至认为，如果要列出整个 Computer Networking 最重要的十个基础问题，Reliable Data Transfer 有资格排在第一位。

------

**2. 什么是 Reliable Data Transfer？**

首先，我们必须定义什么叫作 **Reliable**。

假设 Sender 依次发送以下数据：

| Sending Order | Data |
| ------------- | ---- |
| 1             | A    |
| 2             | B    |
| 3             | C    |
| 4             | D    |
| 5             | E    |

那么 Receiver 最终交给 Application 的数据应该是什么？

当然是：

**A → B → C → D → E**

听起来非常简单，但是要做到这一点，需要满足几个条件。

**2.1 No corruption**

数据内容不能在传输过程中发生改变后，被当作正确数据交付。

假设 Sender 发送：

```
10110001
```

但是 Receiver 收到：

```
10100001
```

其中一个 bit 从 `1` 变成了 `0`。

这种情况称为 **Bit Corruption**。

即使只有一个 bit 发生改变，也可能导致：

- 图片损坏
- 程序无法执行
- 文件内容错误
- 数值发生改变

所以 Reliable Data Transfer 必须保证最终交付的数据内容和原本发送的数据一致。

**2.2 No loss**

所有发送的数据都必须成功交付。

例如：

| Sender | Receiver |
| ------ | -------- |
| A      | A        |
| B      | B        |
| C      | ❌        |
| D      | D        |
| E      | E        |

这里 C 消失了。

可能是某个 Router 的 Buffer 已经满了，因此直接丢弃了这个 packet。

Reliable Data Transfer Protocol 需要有办法发现并恢复这种情况。

**2.3 In-order delivery**

数据必须按照原本发送的顺序交付给 Upper Layer。

例如：

| Sending Order | Arrival Order |
| ------------- | ------------- |
| A             | A             |
| B             | C             |
| C             | B             |
| D             | E             |
| E             | D             |

虽然所有数据都到达了，而且内容也没有损坏，但是顺序错误了。

假设你发送的是：

```
HELLO
```

对方最终得到：

```
HLEOL
```

显然，这也不符合 Reliable Data Transfer 的要求。

同样，如果某份数据被重复交付，例如 `A B B C D E`，最终得到的数据也不再与原始数据一致。

**总结**

| Property              | Meaning                  |
| --------------------- | ------------------------ |
| No corruption         | 数据内容正确             |
| No loss               | 数据没有缺失             |
| In-order delivery     | 数据按照发送顺序交付     |
| No duplicate delivery | 相同的数据不会被重复交付 |

这就是一个 **Reliable Channel** 应该向 Upper Layer 提供的效果。

需要注意，Reliable 并不代表：

- 一定很快
- 一定没有 Delay
- 一定拥有足够的 Bandwidth
- 底层永远不会发生 Packet Loss
- 网络永久断开后仍然能够成功交付

Reliability 和 Performance 是两个不同的问题。

------

**3. Figure 3.8 — Service Model and Service Implementation**

这是整个 introduction 最重要的一张图。

![CleanShot 2026-12-26 at 4.05.02 PM](./assets/CleanShot%202026-12-26%20at%204.05.02%20PM.png)

作者通过 Figure 3.8(a) 和 Figure 3.8(b)，向我们展示两个不同的视角。

- **Service Model** — Upper Layer 看到了什么？
- **Service Implementation** — 这个服务实际上是如何实现的？

我们分别来看。

**3.1 Figure 3.8(a) — Service Model**

假设你是一名 Java Developer，正在开发一个文件传输应用程序。

你希望自己只需要负责发送数据和接收数据。

```mermaid

flowchart LR
    A["Sending Application"] -->|Data| B["Reliable Channel"]
    B -->|Data| C["Receiving Application"]

    style B fill:#dcfce7,stroke:#16a34a,color:#166534
```

在 Application 的视角中，中间存在一条 Reliable Channel。

你把数据交给这条 Channel，它就会负责将数据正确、完整、有序地交给另一端。

你不需要亲自处理：

- 哪个 packet 丢失了
- 哪个 bit 被改变了
- 哪份数据需要重新发送
- 哪份数据已经成功到达

这些复杂的问题都被隐藏起来了。

这种设计叫作 **Service Abstraction**。

*什么是 Abstraction？*

其实你在学习 Java 的时候，已经接触过类似的概念。

例如：

```
List<String> names = new ArrayList<>();

names.add("Alice");
names.add("Bob");
```

当你调用 `add()` 时，你只需要知道它能够将元素加入 List。

你不需要每次都考虑：

- Internal Array 是否已经满了？
- 是否需要创建更大的 Array？
- 原本的元素如何复制过去？
- 新元素应该放在哪个 Index？

这些工作由 `ArrayList` 的内部 implementation 负责。

Networking 也是一样的。

Upper Layer 只需要知道 Lower Layer 能够提供什么 Service，具体如何实现则由提供该 Service 的 protocol 负责。

------

**3.2 Figure 3.8(b) — Service Implementation**

现在，我们将刚才的 Reliable Channel 打开，看看里面究竟有什么。

```mermaid

flowchart TB
    subgraph Sender
        A["Sending Application"]
        B["Reliable Data Transfer Protocol<br/>Sender Side"]
        A -->|"rdt_send(data)"| B
    end

    subgraph Receiver
        D["Receiving Application"]
        E["Reliable Data Transfer Protocol<br/>Receiver Side"]
        E -->|"deliver_data(data)"| D
    end

    B -->|"udt_send(packet)"| C["Unreliable Channel"]
    C -->|"rdt_rcv(packet)"| E
    E -.->|"Control Packet"| C
    C -.->|"Control Packet"| B

    style B fill:#dcfce7,stroke:#16a34a,color:#166534
    style E fill:#dcfce7,stroke:#16a34a,color:#166534
    style C fill:#fee2e2,stroke:#dc2626,color:#991b1b

```

你会发现一个很有趣的事情。

**我们向 Application 提供的 Reliable Channel，其内部竟然存在一个 Unreliable Channel。**

真正的结构包含三个主要部分：

1. Sender Side 的 Reliable Data Transfer Protocol
2. Unreliable Channel
3. Receiver Side 的 Reliable Data Transfer Protocol

中间的 Channel 依然可能发生错误。

但是两端的 Protocol 会通过互相配合，处理这些错误，让 Upper Layer 最终获得可靠的传输效果。

这正是本节最核心的设计思想。

------

**4. 如何利用不可靠的环境实现可靠传输？**

我们先离开 Computer Networking，想象一个日常生活中的场景。

**一个不可靠的邮局**

假设你住在 Kuala Lumpur，你的朋友住在 Penang。

你需要寄一本拥有 100 页的书给他。

但是现在有一个奇怪的限制，你每次只能寄一页，而且只能使用一家非常不可靠的邮局。

这家邮局可能会：

- 弄丢信件
- 损坏信件
- 延迟送达
- 重复送达

你没有办法要求邮局改善它的服务。

那么，你还能不能保证朋友最终获得完整的书？

当然可以，只要你和朋友事先制定一套规则。

例如：

1. 每一页都写上页码。
2. 朋友收到之后检查内容是否完整。
3. 朋友通知你已经收到了哪一页。
4. 如果长时间没有收到回复，你就重新寄出。
5. 如果朋友收到重复的页码，就忽略多余的那一份。
6. 朋友按照页码整理所有页面。

只要信件最终能够成功往返，即使邮局本身依然不可靠，你们也可以完成可靠的数据传输。

这个例子里面，其实已经包含了接下来会学习的许多重要机制。

| 邮寄场景           | Networking Concept   |
| ------------------ | -------------------- |
| 书的每一页         | Packet               |
| 邮局               | Unreliable Channel   |
| 页码               | Sequence Number      |
| 检查内容有没有损坏 | Checksum             |
| 通知对方已经收到   | Acknowledgment (ACK) |
| 等待一段时间       | Timer                |
| 等待时间结束       | Timeout              |
| 重新寄出           | Retransmission       |
| 你们事先制定的规则 | Protocol             |

这些机制后面都会逐步介绍，现在先理解它们存在的原因即可。

这里最值得思考的是：

**邮局从头到尾都没有变得更加可靠，改变的是你和朋友之间的沟通方式。**

这也是 Computer Networking 中非常重要的设计思想。

------

**5. 为什么 Lower Layer 可以被看成一个 Unreliable Channel？**

在真实的 Internet 中，两台 Hosts 之间可能存在非常复杂的网络结构。

```mermaid

flowchart LR
    A["Sender"] --> B["Router 1"]
    B --> C["Router 2"]
    C --> D["Router 3"]
    D --> E["Receiver"]

```

实际上，中间还可能存在：

- Wi-Fi
- Ethernet
- Optical Fiber
- Switches
- Different ISPs
- 很多其他 Routers

如果我们现在设计 Reliable Data Transfer Protocol 时，还需要考虑每一个 Router 的具体行为、每一种 Physical Medium 的特性，那么问题就会变得非常复杂。

所以作者在这里进行了一个重要的简化。

将整个 Lower Layer 抽象成一个 **Unreliable Point-to-Point Channel**。

```mermaid

flowchart LR
    A["Sender Protocol"] --> B["Unreliable Point-to-Point Channel"]
    B --> C["Receiver Protocol"]

    style B fill:#fee2e2,stroke:#dc2626,color:#991b1b

```

Point-to-Point 在这里表示我们只关注两个通信端点之间的传输行为。

它不代表两台 Hosts 之间真的只有一条 Physical Link。

这个 Channel 内部可以是：

- 一条连接两个设备的 Physical Link
- 一个 Local Area Network
- 整个 Internet

对于现在的 Protocol Designer 来说，我们只关心：

- 输入一个 packet 之后会发生什么？
- Packet 有没有可能损坏？
- Packet 有没有可能消失？
- Packet 会不会改变顺序？

至于错误究竟发生在哪一台 Router，暂时不需要知道。

这样我们设计出来的原理，就可以应用在不同的网络环境和不同的 layers。

------

**6. 作者准备如何设计 Reliable Data Transfer Protocol？**

想象一下，如果作者一开始就让你设计一个能够处理所有网络问题的 Protocol，你很可能根本不知道应该从哪里开始。

所以作者采用了一种 **Incremental Approach**。

先从最简单的环境开始，然后逐渐增加问题的复杂度。

| Stage | Underlying Channel 的情况 | 需要思考的问题               |
| ----- | ------------------------- | ---------------------------- |
| 1     | 完全可靠                  | 最基本的发送和接收如何运作？ |
| 2     | 可能发生 Bit Corruption   | 如何检测和恢复损坏的数据？   |
| 3     | Control Packet 也可能损坏 | 如果对方的回复损坏了怎么办？ |
| 4     | 整个 Packet 可能丢失      | 如果一直没有收到回复怎么办？ |
| 5     | 网络存在较大的 Delay      | 如何提高传输效率？           |

后面你会逐渐接触到：

- `rdt1.0`
- `rdt2.0`
- `rdt2.1`
- `rdt2.2`
- `rdt3.0`
- Go-Back-N
- Selective Repeat

它们是作者为了帮助我们理解原理而逐步构建的 Protocol Models。

学习的时候，建议你不要急着记住每个版本的名字和规则。

每次学习一个新的版本时，先问自己三个问题：

1. 上一个版本存在什么问题？
2. 为什么原本的机制无法解决这个问题？
3. 新版本增加了什么机制来解决它？

这样你就能够理解整个 Protocol 的设计过程。

**一个非常重要的 Assumption**

作者在 introduction 中特别说明，在 Section 3.4 的讨论过程中，会采用以下假设：

> Underlying Channel 不会发生 Packet Reordering。

什么意思？

假设 Sender 发送：

```
A → B → C → D → E
```

以下情况是允许的。

```
A → B → C → D → E
```

或者 B 丢失：

```
A → C → D → E
```

或者 B 和 D 都丢失：

```
A → C → E
```

但是，以下情况暂时不会发生：

```
A → C → B → E → D
```

因为这里发生了 Packet Reordering。

注意，真实的 Internet 是可能发生 Packet Reordering 的。

作者暂时排除这种情况，是为了降低设计 Protocol 时的复杂度，让我们能够专注于 Bit Corruption 和 Packet Loss。

------

**7. Figure 3.8(b) 中的四个 Functions**

接下来是这一部分非常重要的内容。

你会在后面的章节中不断看到这四个 Functions。

```
rdt_send(data)
udt_send(packet)
rdt_rcv(packet)
deliver_data(data)
```

如果现在没有理解它们，到了 3.4.1 看 FSM 时就会非常容易混乱。

我们先理解两个缩写。

| Abbreviation | Full Name                |
| ------------ | ------------------------ |
| rdt          | Reliable Data Transfer   |
| udt          | Unreliable Data Transfer |
| rcv          | Receive                  |

这里的 Functions 是教材为了描述 Protocol 行为而定义的抽象接口，并不是真实的 Java API。

**7.1 `rdt_send(data)`**

**Upper Layer 希望发送数据时调用。**

假设你的 Application 想发送：

```
String message = "Hello";

rdt_send(message);
```

它的意思是：

> 我有一份数据需要可靠地发送给对方，请帮我处理。

调用关系：

```mermaid

flowchart TB
    A["Sending Application"] -->|"rdt_send(data)"| B["Sender RDT Protocol"]

```

此时数据只是从 Application 交给了本地的 RDT Protocol。

它还没有真正进入 Channel。

------

**7.2 `udt_send(packet)`**

**RDT Protocol 希望将一个 packet 发送到 Underlying Channel 时调用。**

RDT Protocol 收到了 Application 的数据之后，可能会加入一些额外的信息，例如：

- Checksum
- Sequence Number
- 其他 Control Information

然后组成一个 packet。

概念上可以写成：

```
Packet packet = makePacket(data);

udt_send(packet);
```

调用关系：

```mermaid

flowchart TB
    A["Sender RDT Protocol"] -->|"udt_send(packet)"| B["Unreliable Channel"]

    style B fill:#fee2e2,stroke:#dc2626,color:#991b1b

```

你可能会好奇：

**为什么明明要实现 Reliable Data Transfer，却要调用 `udt_send()`？**

因为 RDT Protocol 能够使用的底层服务本身就是不可靠的。

它必须利用这个不可靠的服务，通过额外的机制来实现可靠性。

就像刚才的例子一样，即使你制定了非常完善的寄信规则，你最终仍然需要把信交给那家不可靠的邮局。

------

**7.3 `rdt_rcv(packet)`**

**当一个 packet 从 Underlying Channel 到达时触发。**

```mermaid

flowchart BT
    A["Unreliable Channel"] -->|"rdt_rcv(packet)"| B["Receiver RDT Protocol"]

```

你可以把它理解成类似 Java 中的 Event Handler。

```
void rdt_rcv(Packet packet) {
    // Process the incoming packet
}
```

当 packet 到达之后，RDT Protocol 可能需要检查：

- Packet 有没有损坏？
- Packet 是不是重复的？
- Packet 是不是目前正在等待的？
- 是否需要发送回复？

具体需要执行哪些操作，取决于当前的 Protocol Design。

这里特别注意：

**收到一个 packet，不代表可以立刻把数据交给 Application。**

因为这个 packet 可能存在问题。

------

**7.4 `deliver_data(data)`**

**当 Receiver RDT Protocol 确认数据可以交付时调用。**

```mermaid

flowchart BT
    A["Receiver RDT Protocol"] -->|"deliver_data(data)"| B["Receiving Application"]

```

概念上：

```
void rdt_rcv(Packet packet) {
    if (isValidAndExpected(packet)) {
        String data = extractData(packet);

        deliver_data(data);
    }
}
```

这时候，Application 才真正获得对方发送的数据。

------

**7.5 完整的 Data Transfer Process**

假设 Sender 希望发送 `"Hello"`。

```mermaid

sequenceDiagram
    participant SA as Sending Application
    participant SR as Sender RDT
    participant UC as Unreliable Channel
    participant RR as Receiver RDT
    participant RA as Receiving Application

    SA->>SR: rdt_send("Hello")
    Note over SR: Create packet
    SR->>UC: udt_send(packet)
    UC->>RR: rdt_rcv(packet)
    Note over RR: Check packet and extract data
    RR->>RA: deliver_data("Hello")

```

这是一次成功传输的简化流程，暂时省略了 Control Packets。

整个过程可以总结为：

| Function             | 谁调用或触发？                | 作用                             |
| -------------------- | ----------------------------- | -------------------------------- |
| `rdt_send(data)`     | Sending Application           | 请求 RDT 发送数据                |
| `udt_send(packet)`   | RDT Protocol                  | 将 packet 交给底层 Channel       |
| `rdt_rcv(packet)`    | Lower Layer 的 packet arrival | 通知 RDT 有 packet 到达          |
| `deliver_data(data)` | Receiving RDT Protocol        | 将数据交给 Receiving Application |

*两组特别容易混淆的 Functions*

**第一组**

| Function     | Meaning                    |
| ------------ | -------------------------- |
| `rdt_send()` | Application 把数据交给 RDT |
| `udt_send()` | RDT 把 packet 交给 Channel |

**第二组**

| Function         | Meaning                         |
| ---------------- | ------------------------------- |
| `rdt_rcv()`      | RDT 收到 Channel 传来的 packet  |
| `deliver_data()` | Application 收到 RDT 交付的数据 |

记住两个区别：

- Send request 和实际向 Channel 发送，是两个不同的动作。
- Packet arrival 和 Data delivery，也是两个不同的动作。

------

**8. 为什么有时候使用 Data，有时候使用 Packet？**

你有没有注意到刚才四个 Functions 的 Parameters？

```
rdt_send(data);
udt_send(packet);

rdt_rcv(packet);
deliver_data(data);
```

为什么有两个使用 `data`，另外两个使用 `packet`？

因为它们代表不同阶段的数据。

假设 Application 想发送：

```
Hello
```

这是 Application Data。

RDT Protocol 可能需要加入一些额外的信息，形成以下结构。

| Header                       | Payload |
| ---------------------------- | ------- |
| Sequence Number、Checksum 等 | Hello   |

整个结构就叫作 Packet。

发送端进行 Encapsulation，接收端进行 Decapsulation。

```mermaid

flowchart TB
    A["Application Data<br/>Hello"]
    B["Packet<br/>Header + Hello"]
    C["Unreliable Channel"]
    D["Packet<br/>Header + Hello"]
    E["Application Data<br/>Hello"]

    A -->|"Encapsulation"| B
    B --> C
    C --> D
    D -->|"Decapsulation"| E

```

这也和我们在 Chapter 1 学习的 Encapsulation 概念联系起来了。

**为什么作者使用 Packet 而不是 Segment？**

之前学习 Transport Layer 时，我们一直使用 Segment 这个名称。

但是从 Section 3.4 开始，作者更多地使用 Packet。

原因是这里讨论的 Reliable Data Transfer Principles 可以应用到不同的 Layers。

| Layer             | 常用的 Protocol Data Unit 名称 |
| ----------------- | ------------------------------ |
| Application Layer | Message                        |
| Transport Layer   | Segment                        |
| Network Layer     | Datagram                       |
| Link Layer        | Frame                          |

因此，作者选择使用更加通用的名称 **Packet**，避免让我们误以为这些原理只能应用在 Transport Layer。

------

**9. Unidirectional Data Transfer**

最后，作者又做了一个重要的简化。

在接下来的讨论中，我们只考虑：

**Unidirectional Data Transfer**

也就是说，Application Data 只从一个方向传输。

例如，A 发送文件给 B。

```mermaid

flowchart LR
    A["Host A<br/>Sender"] -->|"Application Data"| B["Host B<br/>Receiver"]

```

暂时不考虑 A 和 B 同时互相发送 Application Data 的情况。

后者称为 **Bidirectional Data Transfer**，如果双方能够同时发送和接收，则称为 **Full-Duplex**。

但是，这里有一个非常容易误解的地方。

**Unidirectional Data Transfer 代表 Receiver 不需要发送 Packet 吗？**

答案是：**Receiver 仍然需要发送 Packet。**

回到刚才寄信的例子。

虽然只有你在寄书给朋友，但是朋友仍然需要回复你：

- 第 1 页已经收到了。
- 第 2 页已经收到了。
- 第 3 页损坏了，请重新发送。

这些回复就是 Control Information。

```mermaid

sequenceDiagram
    participant A as Sender
    participant B as Receiver

    A->>B: Data Packet 1
    B-->>A: ACK 1
    A->>B: Data Packet 2
    B-->>A: ACK 2
    A->>B: Data Packet 3
    B-->>A: ACK 3

```

因此，我们需要区分两种 Packets。

| Packet Type    | Purpose                     | Direction（本节模型）                  |
| -------------- | --------------------------- | -------------------------------------- |
| Data Packet    | 携带 Application Data       | Sender → Receiver                      |
| Control Packet | 协调 Reliable Data Transfer | 可双向传输，常见的是 Receiver → Sender |

这也解释了为什么 Sender 和 Receiver 两边都需要使用：

```
udt_send(packet);
```

因为 Receiver 也需要通过 Unreliable Channel 发送 Control Packets。

而 Sender 同样需要通过 `rdt_rcv()` 接收这些 Control Packets。

更有趣的问题是：

**既然 Control Packet 也经过 Unreliable Channel，那么 Control Packet 本身会不会损坏或者丢失？**

当然会。

这也是后面设计 Reliable Data Transfer Protocol 时必须解决的问题之一。

------

**10. Summary**

整个 3.4 introduction 可以浓缩成下面这张图。

```mermaid

flowchart TB
    A["Upper Layer requires<br/>Reliable Data Transfer"]

    B["Reliable Data Transfer Protocol"]

    C["Unreliable Channel"]

    D["Bit Corruption"]
    E["Packet Loss"]

    A -->|"Service Requirement"| B
    B -->|"Uses"| C

    C --> D
    C --> E

    style A fill:#dbeafe,stroke:#2563eb,color:#1e40af
    style B fill:#dcfce7,stroke:#16a34a,color:#166534
    style C fill:#fee2e2,stroke:#dc2626,color:#991b1b

```

这一节你需要掌握五个核心概念。

| Concept                      | Key Idea                                                    |
| ---------------------------- | ----------------------------------------------------------- |
| Reliable Data Transfer       | 保证数据正确、完整、有序且不重复地交付                      |
| Service Abstraction          | 向 Upper Layer 隐藏底层传输的复杂性                         |
| Unreliable Channel           | 底层可能发生 Bit Corruption 和 Packet Loss                  |
| Four Functions               | `rdt_send()`、`udt_send()`、`rdt_rcv()`、`deliver_data()`   |
| Unidirectional Data Transfer | Application Data 单向传输，但 Protocol Packets 可以双向传输 |

同时记住作者目前采用的两个重要假设：

- Underlying Channel 不会发生 Packet Reordering。
- Application Data 只进行 Unidirectional Data Transfer。

------

**11. 在进入 3.4.1 之前，思考一个问题**

假设现在由你来设计一个 Reliable Data Transfer Protocol。

你已经知道如何使用 Checksum 检测数据有没有损坏。

于是你设计了以下规则：

1. Sender 发送一个 Packet。
2. Receiver 使用 Checksum 检查 Packet。
3. 如果正确，Receiver 回复 `ACK`（Acknowledgment）。
4. 如果损坏，Receiver 回复 `NAK`（Negative Acknowledgment）。
5. Sender 收到 `NAK` 就重新发送。

看起来已经解决问题了，对吧？

但是现在发生了一件事。

```mermaid

sequenceDiagram
    participant A as Sender
    participant B as Receiver

    A->>B: Data Packet
    Note over B: Data received correctly
    B--xA: Corrupted ACK
    Note over A: What should I do now?

```

Receiver 已经成功收到数据，但是返回的 ACK 在途中损坏了。

现在 Sender 面临一个困境：

- 如果重新发送，Receiver 可能会收到重复的数据。
- 如果不重新发送，万一原本损坏的回复其实是 NAK，那么数据就会缺失。

**Sender 应该怎么做？**

这就是接下来 **3.4.1 Building a Reliable Data Transfer Protocol** 的精彩之处。

你会发现，每当我们解决一个问题，就会暴露出另一个之前没有考虑到的问题。而 Sequence Number、ACK、Timer、Retransmission 等机制，就是在解决这些问题的过程中逐渐被引入的。

### 3.4.1 Building a Reliable Data Transfer Protocol

这一节是整个 Chapter 3 非常重要的一节，也是理解后面 TCP 如何实现 Reliable Data Transfer 的基础。

在上一节 3.4 的 Introduction，我们已经知道一个问题。

底层的 Network Layer 提供的是 Unreliable Service，但是上层的 Application 却可能需要 Reliable Service。

那么，中间的 Transport Layer 究竟是如何做到这一点的？

**假设现在 TCP 还没有被发明，而你是一名 Network Engineer，你会如何从零开始设计一个 Reliable Data Transfer Protocol？**

这就是这一节要带我们做的事情。

作者会带着我们一步一步设计出五个版本的 Protocol，每一个版本都解决前一个版本存在的问题。

| Protocol | 面临的问题           | 引入的解决方法                     |
| -------- | -------------------- | ---------------------------------- |
| rdt1.0   | Channel 完全可靠     | 基本的发送与接收                   |
| rdt2.0   | Data packet 可能损坏 | Checksum、ACK、NAK、Retransmission |
| rdt2.1   | ACK / NAK 也可能损坏 | Sequence Number                    |
| rdt2.2   | 能不能不使用 NAK？   | Duplicate ACK                      |
| rdt3.0   | Packet 可能直接丢失  | Timer、Timeout                     |

这里的 `rdt` 就是 **Reliable Data Transfer** 的缩写。

这些版本是教材为了帮助我们理解 Protocol Design 而设计的教学模型，并不是 Internet 中实际使用的五个标准 Protocol。

------

**1. 开始之前，需要理解的几个概念**

**1.1 我们究竟要实现什么？**

假设 Sender 的 Application 依次发送了三个数据。

- A
- B
- C

即使底层 Network 出现各种问题，Receiver 的 Application 最终也应该按照顺序收到 A、B、C。

| Receiver 收到的数据 | 是否可靠 | 原因                  |
| ------------------- | -------- | --------------------- |
| A、B、C             | ✅        | 正确                  |
| A、C                | ❌        | Data Loss             |
| A、B、B、C          | ❌        | Duplicate Data        |
| A、C、B             | ❌        | Out-of-order Delivery |
| A、X、C             | ❌        | Data Corruption       |

我们的目标是让两个 Application 感觉它们之间存在一条完全可靠的 Channel。

即使下面实际上存在一条不可靠的 Channel。

```mermaid

flowchart TB
    A[Sending Application]
    B[rdt Sender]
    C[Unreliable Channel]
    D[rdt Receiver]
    E[Receiving Application]

    A -->|rdt_send| B
    B -->|udt_send| C
    C -->|rdt_rcv| D
    D -->|deliver_data| E

    D -.->|Feedback| C
    C -.->|Feedback| B

    style C fill:#FFCDD2,stroke:#C62828
    style B fill:#C8E6C9,stroke:#2E7D32
    style D fill:#C8E6C9,stroke:#2E7D32

```

这里我们沿用上一节 Figure 3.8 的设计。

**1.2 这一节的假设**

为了降低最开始的设计难度，作者做了两个重要的假设。

*假设一：Unidirectional Data Transfer*

Application Data 只会从 Sender 传输到 Receiver。

但是 Receiver 仍然可以发送 Control Packet 给 Sender，例如 ACK。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Application Data
    R-->>S: Control Packet
    S->>R: Application Data
    R-->>S: Control Packet

```

所以 Unidirectional Data Transfer 并不代表整个 Network 只能单向通信。

*假设二：Channel 不会发生 Packet Reordering*

这一节假设底层 Channel 不会改变 Packet 原本的发送顺序。

Packet 可以损坏，也可以丢失，但不会出现后发送的 Packet 超越先发送的 Packet 的情况。

这个假设对于后面理解为什么 Sequence Number 只需要 0 和 1 非常重要。

------

**1.3 需要认识的 Functions**

作者会使用一些类似 Programming Function 的方式描述 Protocol 的行为。

| Function                | 作用                                              |
| ----------------------- | ------------------------------------------------- |
| `rdt_send(data)`        | Application 要求 rdt 发送数据                     |
| `make_pkt(...)`         | 将 Data 和必要的 Header Information 封装成 Packet |
| `udt_send(packet)`      | 将 Packet 交给底层 Unreliable Channel             |
| `rdt_rcv(packet)`       | 底层有 Packet 到达 rdt                            |
| `extract(packet, data)` | 从 Packet 提取 Data                               |
| `deliver_data(data)`    | 将 Data 交给上层 Application                      |
| `corrupt(packet)`       | 检查 Packet 是否损坏                              |
| `notcorrupt(packet)`    | 检查 Packet 是否没有检测到损坏                    |
| `isACK(packet)`         | 判断是不是 ACK                                    |
| `isNAK(packet)`         | 判断是不是 NAK                                    |
| `start_timer()`         | 启动 Timer                                        |
| `stop_timer()`          | 停止 Timer                                        |

其中 `udt` 是 **Unreliable Data Transfer**。

你可以暂时将这些 Functions 理解为我们在设计一个 Java 程序时定义的不同 Method。

------

**2. 如何阅读书中的 FSM Diagram？**

在正式进入 rdt1.0 之前，我们需要先学会阅读书中的 Diagram。

因为从 Figure 3.9 开始，作者会大量使用一种叫作 **Finite-State Machine（FSM）** 的模型。

**2.1 什么是 Finite-State Machine？**

假设你正在设计一台自动售卖机。

它可能存在以下三个 State。

- Waiting for Money
- Waiting for Selection
- Dispensing Product

当某个 Event 发生时，它就会执行某些 Action，然后进入另一个 State。

```mermaid

stateDiagram-v2
    [*] --> WaitingForMoney

    WaitingForMoney --> WaitingForSelection: Insert Money
    WaitingForSelection --> DispensingProduct: Select Product
    DispensingProduct --> WaitingForMoney: Product Delivered

```

这就是 FSM 的基本思想。

**一个系统当前处于什么 State，以及发生了什么 Event，共同决定了它下一步应该做什么。**

如果用 Java 来理解，可能类似这样。

```
enum State {
    WAIT_FOR_DATA,
    WAIT_FOR_ACK
}
switch (currentState) {
    case WAIT_FOR_DATA -> {
        // 处理 Application 发送的数据
    }

    case WAIT_FOR_ACK -> {
        // 处理 Receiver 返回的 ACK
    }
}
```

Network Protocol 也非常适合使用 FSM 来描述。

因为同一个 Packet 在不同 State 下，可能需要完全不同的处理方式。

------

**2.2 书中的 FSM 符号**

书中每一条 Transition 都会使用类似下面的格式。

\[ \frac{\text{Event}}{\text{Action}} \]

上面代表发生了什么事情，下面代表需要执行什么操作。

例如：

\[ \frac{\text{rdt\_send(data)}}{ \begin{array}{c} \text{packet = make\_pkt(data)}\\ \text{udt\_send(packet)} \end{array}} \]

意思就是，当 Application 调用 `rdt_send(data)` 时，执行以下操作。

```
packet = make_pkt(data);
udt_send(packet);
```

此外还有几个符号需要认识。

| 符号                        | 意义                                 |
| --------------------------- | ------------------------------------ |
| Circle                      | State                                |
| Arrow                       | State Transition                     |
| Dashed arrow 指向某个 State | Initial State                        |
| 横线上方                    | Event                                |
| 横线下方                    | Action                               |
| Λ（Lambda）                 | 没有对应的 Event 或 Action           |
| Arrow 指回自己              | 执行完 Action 后，保持在原来的 State |

记住这些，你就能够阅读后面看似复杂的 FSM Diagram。

------

**3. rdt1.0 — Reliable Data Transfer over a Perfectly Reliable Channel**

**对应课本 Figure 3.9，Page 177。**

![CleanShot 2026-12-26 at 5.12.54 PM](./assets/CleanShot%202026-12-26%20at%205.12.54%20PM.png)

**3.1 假设我们生活在一个完美的世界**

现在假设底层 Channel 完全可靠。

- Packet 不会丢失。
- Packet 不会损坏。
- Packet 不会改变顺序。

那么，我们需要设计一个多复杂的 Protocol？

其实非常简单。

Sender 只需要发送，Receiver 只需要接收。

```mermaid

sequenceDiagram
    participant A as Application A
    participant S as rdt Sender
    participant R as rdt Receiver
    participant B as Application B

    A->>S: rdt_send(Hello)
    Note over S: make_pkt(Hello)
    S->>R: Packet containing Hello
    Note over R: extract(packet, data)
    R->>B: deliver_data(Hello)

```

不需要确认，也不需要重发。

因为 Sender 已经知道发送出去的 Packet 一定能够正确到达。

**3.2 Sender 的 FSM**

Sender 只有一个 State。

**Wait for call from above**

这里的 above 指的是上层 Application。

```mermaid

stateDiagram-v2
    [*] --> WaitForData

    state "Wait for call from above" as WaitForData

    WaitForData --> WaitForData: rdt_send(data) / make_pkt and udt_send

```

对应的 Pseudocode：

```
void rdt_send(Data data) {
    Packet packet = make_pkt(data);
    udt_send(packet);
}
```

发送完成后，继续等待 Application 提供下一份 Data。

**3.3 Receiver 的 FSM**

Receiver 也只有一个 State。

**Wait for call from below**

这里的 below 指的是底层 Channel。

```mermaid

stateDiagram-v2
    [*] --> WaitForPacket

    state "Wait for call from below" as WaitForPacket

    WaitForPacket --> WaitForPacket: rdt_rcv(packet) / extract and deliver_data

```

对应的 Pseudocode：

```
void rdt_rcv(Packet packet) {
    Data data = extract(packet);
    deliver_data(data);
}
```

**3.4 rdt1.0 的问题**

现实世界中的 Channel 并不完美。

假设 Sender 发送了以下 Binary Data。

```
10110010
```

在传输过程中，由于 Noise 或其他干扰，其中一个 Bit 发生了变化。

```
10110011
```

Receiver 完全不知道 Data 已经发生变化，直接将错误的 Data 交给 Application。

rdt1.0 就失去了可靠性。

因此，我们需要升级到 rdt2.0。

------

**4. rdt2.0 — Reliable Data Transfer over a Channel with Bit Errors**

**对应课本 Figure 3.10，Page 179。**

![CleanShot 2026-12-26 at 5.19.18 PM](./assets/CleanShot%202026-12-26%20at%205.19.18%20PM.png)

现在我们放宽一个假设。

| Channel 特性      | rdt1.0 | rdt2.0 |
| ----------------- | ------ | ------ |
| Bit Error         | 不会   | 可能   |
| Packet Loss       | 不会   | 不会   |
| Packet Reordering | 不会   | 不会   |

现在的问题是 Packet 一定会到达，但是到达时里面的内容可能已经损坏。

我们应该怎么办？

**4.1 人类其实早就解决过类似的问题**

想象一下，你正在和朋友通电话。

你说：

> 我的电话号码是 012-3456789。

朋友听清楚了，回答：

> OK，收到了。

如果刚好有一辆 Motorcycle 经过，朋友没有听清楚。

他可能会说：

> 等一下，我刚才没有听清楚，可以再说一次吗？

然后你重新说一次电话号码。

这个看似普通的对话，其实已经包含了设计 Reliable Data Transfer Protocol 所需要的三个重要机制。

| 人类的行为           | Network Protocol  |
| -------------------- | ----------------- |
| 判断有没有听清楚     | Error Detection   |
| 告诉对方有没有听清楚 | Receiver Feedback |
| 没有听清楚就再说一次 | Retransmission    |

在 Computer Networking 中，基于这种机制设计的 Protocol 被称为 **Automatic Repeat reQuest（ARQ）Protocol**。

------

**4.2 Mechanism 1 — Error Detection**

Receiver 首先需要能够判断 Packet 有没有损坏。

还记得上一节 3.3.2 学过的 UDP Checksum 吗？

这里就可以使用类似的机制。

Sender 根据 Data 计算 Checksum，并将其一起放入 Packet。

| Checksum     | Data  |
| ------------ | ----- |
| 计算出来的值 | Hello |

Receiver 收到 Packet 后，执行 Checksum Verification。

如果检查失败，就知道 Packet 在传输过程中发生了错误。

这里需要注意，Checksum 存在无法检测某些错误组合的可能性 (**即使 Packet 在传输过程中发生了 Bit Error，Receiver 重新计算 Checksum 时，仍然有可能得到正确的结果。**)。在本节的教学模型中，我们先假设 Error Detection 能够识别需要处理的 Bit Error。

但是，即使 Receiver 知道 Packet 损坏了，还有一个问题。

**Sender 怎么知道？**

于是我们需要第二个机制。

------

**4.3 Mechanism 2 — Receiver Feedback**

Receiver 需要告诉 Sender 数据有没有正确收到。

因此，我们引入两种 Control Packet。

*ACK — Positive Acknowledgment*

意思是：

> 我已经正确收到这个 Packet 了，你可以继续发送下一个。

*NAK — Negative Acknowledgment*

意思是：

> 我收到这个 Packet，但是它已经损坏了，请重新发送。

有些资料也会写成 NACK。

| Feedback | 意义            | Sender 的行为       |
| -------- | --------------- | ------------------- |
| ACK      | Packet 正确收到 | 发送下一份 Data     |
| NAK      | Packet 损坏     | 重新发送当前 Packet |

------

**4.4 Mechanism 3 — Retransmission**

当 Sender 收到 NAK 时，就需要重新发送之前的 Packet。

这也意味着 Sender 不能在发送完成之后，马上删除之前的 Packet。

它必须暂时保存一份副本。

书中使用 `sndpkt` 这个 Variable 来保存它。

```
sndpkt = make_pkt(data, checksum);

udt_send(sndpkt);
```

如果收到 NAK：

```
udt_send(sndpkt);
```

注意这里重新发送的是原来的 Packet。

------

**4.5 rdt2.0 的完整运行过程**

*Scenario A — Packet 正常到达*

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet A
    Note over R: Checksum OK
    Note over R: Deliver A to Application
    R-->>S: ACK

    S->>R: Packet B
    Note over R: Checksum OK
    Note over R: Deliver B to Application
    R-->>S: ACK

```

*Scenario B — Packet 发生 Bit Error*

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet A
    Note over R: Corrupted Packet
    R-->>S: NAK

    Note over S: Retransmission
    S->>R: Packet A
    Note over R: Checksum OK
    Note over R: Deliver A to Application
    R-->>S: ACK

    S->>R: Packet B
    R-->>S: ACK

```

看起来问题已经解决了。

------

**4.6 rdt2.0 的 FSM**

*Sender*

现在 Sender 需要两个 State。

| State                    | 意义                       |
| ------------------------ | -------------------------- |
| Wait for call from above | 等待 Application 提供 Data |
| Wait for ACK or NAK      | 等待 Receiver 的 Feedback  |

```mermaid

stateDiagram-v2
    [*] --> WaitForData

    state "Wait for call from above" as WaitForData
    state "Wait for ACK or NAK" as WaitForFeedback

    WaitForData --> WaitForFeedback: rdt_send(data) / Create and send packet

    WaitForFeedback --> WaitForFeedback: Receive NAK / Retransmit packet

    WaitForFeedback --> WaitForData: Receive ACK

```

当 Sender 发送了一个 Packet 后，它必须进入 Wait for ACK or NAK。

在这个 State 下，它不能继续发送下一份新的 Application Data。

直到当前 Packet 被 ACK。

这种工作方式被称为 **Stop-and-Wait Protocol**。

*Receiver*

Receiver 仍然只需要一个 State。

```mermaid

stateDiagram-v2
    [*] --> WaitForPacket

    state "Wait for call from below" as WaitForPacket

    WaitForPacket --> WaitForPacket: Corrupted packet / Send NAK

    WaitForPacket --> WaitForPacket: Correct packet / Deliver data and send ACK

```

因为 Receiver 只需要检查每次到达的 Packet 是否正确。

------

**4.7 rdt2.0 存在一个致命问题**

现在请你思考一下。

我们假设 Channel 可能发生 Bit Error。

那么，为什么只有 Sender 发出的 Data Packet 会损坏？

**Receiver 发回来的 ACK 和 NAK 不也是 Packet 吗？**

它们同样需要经过不可靠的 Channel。

所以它们也可能损坏。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet A
    Note over R: Packet A received correctly
    Note over R: Deliver A to Application

    R-->>S: Corrupted ACK

    Note over S: Was that ACK or NAK?

```

Sender 收到了一个损坏的 Feedback。

它不知道刚刚收到的究竟是 ACK 还是 NAK。

这时应该怎么办？

------

**5. rdt2.1 — Handling Corrupted ACK and NAK**

**对应课本 Figure 3.11 和 Figure 3.12，Pages 181–182。**

![CleanShot 2026-12-26 at 5.31.19 PM](./assets/CleanShot%202026-12-26%20at%205.31.19%20PM.png)

![CleanShot 2026-12-26 at 5.31.41 PM](./assets/CleanShot%202026-12-26%20at%205.31.41%20PM.png)

**5.1 能不能给 ACK 和 NAK 也加上 Checksum？**

当然可以，而且我们确实需要这样做。

但是 Checksum 只能帮助 Sender 知道：

> 这个 Feedback 已经损坏了。

它无法直接告诉 Sender：

> 损坏之前究竟是 ACK 还是 NAK？

这就是 Error Detection 和恢复原始信息之间的区别。

书中讨论了几种可能的解决方法。

*Solution 1 — 要求 Receiver 重新发送 Feedback*

Sender 可以发送一个新的 Control Packet。

> 我没有看清楚你刚才发送的 ACK 或 NAK，请再发一次。

但是如果这个新的 Control Packet 又损坏了呢？

我们就需要更多的 Control Packet 和更复杂的处理逻辑。

*Solution 2 — 使用 Error Correction*

在 ACK 和 NAK 中加入足够的 Redundant Bits，让 Sender 可以检测并修复一定范围内的 Bit Error。

这是一个可行的方向，但是需要额外的 Overhead，而且仍然无法直接解决后面要讨论的 Packet Loss。

*Solution 3 — 直接重新发送 Data Packet*

如果 Feedback 损坏了，就假设 Receiver 没有正确收到 Data。

重新发送一次。

这个方法听起来最简单。

但是它又产生了一个新问题。

------

**5.2 Duplicate Packet Problem**

假设 Application 想要发送三个数据。

```
A, B, C
```

Sender 发送 A。

Receiver 正确收到 A，并交给 Application。

但是 ACK 在回来的途中损坏了。

Sender 决定重新发送 A。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver
    participant A as Application

    S->>R: Packet A
    R->>A: Deliver A

    R-->>S: Corrupted ACK

    Note over S: Retransmit A

    S->>R: Packet A
    R->>A: Deliver A again

    R-->>S: ACK

    S->>R: Packet B
    R->>A: Deliver B

```

结果 Application 收到：

```
A, A, B
```

出现了 Duplicate Data。

假设这个 Application 是一个银行系统，而 A 代表一条转账 RM100 的指令。

重复交付同一条指令，可能导致业务逻辑执行两次。

因此，Receiver 必须有能力区分：

- 这是一个新的 Packet。
- 这是之前 Packet 的 Retransmission。

------

**5.3 为什么不能直接比较 Data？**

你可能会想到一个很简单的方法。

Receiver 保存之前收到的 Data，然后与当前 Data 进行比较。

```
if (currentData.equals(previousData)) {
    // Ignore duplicate
}
```

但是，如果 Application 本来就想发送两次相同的内容呢？

例如你在 WhatsApp 发送：

```
Hello
Hello
```

这可能是两条独立的 Message。

它们的内容虽然完全一样，却都应该被交付。

因此，我们需要一个能够识别 Packet 身份的机制。

这就是 **Sequence Number**。

------

**5.4 引入 Sequence Number**

我们在 Packet Header 中加入一个新的 Field。

| Sequence Number | Checksum | Data |
| --------------- | -------- | ---- |
| 0               | ...      | A    |
| 1               | ...      | B    |
| 0               | ...      | C    |
| 1               | ...      | D    |

Sender 每次发送新的 Data 时，就切换 Sequence Number。

如果是 Retransmission，则保持原来的 Sequence Number。

| 发送行为     | Sequence Number | Data |
| ------------ | --------------- | ---- |
| 第一次发送 A | 0               | A    |
| 重新发送 A   | 0               | A    |
| 发送 B       | 1               | B    |
| 重新发送 B   | 1               | B    |
| 发送 C       | 0               | C    |

**新 Data 使用下一个 Sequence Number，Retransmission 保留原来的 Sequence Number。**

------

**5.5 Receiver 如何利用 Sequence Number？**

Receiver 需要记住一个信息。

> 我现在期待收到哪个 Sequence Number？

假设初始状态期待 Packet 0。

| Expected | Received | Receiver Action                | Next Expected |
| -------- | -------- | ------------------------------ | ------------- |
| 0        | 0        | Deliver Data、发送 ACK         | 1             |
| 1        | 0        | Duplicate，忽略 Data、发送 ACK | 1             |
| 1        | 1        | Deliver Data、发送 ACK         | 0             |
| 0        | 1        | Duplicate，忽略 Data、发送 ACK | 0             |

以上假设收到的 Packet 均通过了 Checksum。

如果 Packet 损坏，则发送 NAK，并保持原来的 Expected Sequence Number。

现在让我们重新模拟之前 ACK 损坏的情况。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver
    participant A as Application

    Note over R: Expect Packet 0

    S->>R: Packet 0 - A
    R->>A: Deliver A
    Note over R: Now expect Packet 1

    R-->>S: Corrupted ACK

    Note over S: Retransmit Packet 0

    S->>R: Packet 0 - A

    Note over R: Expected 1 but received 0
    Note over R: Duplicate - Do not deliver

    R-->>S: ACK

    S->>R: Packet 1 - B
    R->>A: Deliver B
    Note over R: Now expect Packet 0

    R-->>S: ACK

```

最终 Application 正确收到：

```
A, B
```

问题解决了。

------

**5.6 为什么收到 Duplicate Packet 还需要发送 ACK？**

这是一个非常重要的细节。

既然 Receiver 已经知道这个 Packet 是重复的，为什么不能直接丢弃，什么都不做？

因为 Sender 之所以会重新发送 Packet，很可能是因为之前的 ACK 损坏了。

如果 Receiver 什么都不做，Sender 就会一直等待 Feedback。

所以 Receiver 需要：

- 忽略重复的 Data，避免再次交给 Application。
- 重新发送 ACK，让 Sender 知道可以继续发送下一份 Data。

**Duplicate Packet 可以被接收多次，但其中的 Application Data 只能被交付一次。**

------

**5.7 为什么 Sequence Number 只需要 0 和 1？**

这是这一节最值得理解的问题之一。

为什么不用：

```
0, 1, 2, 3, 4, 5, 6 ...
```

反而使用：

```
0, 1, 0, 1, 0, 1 ...
```

原因在于我们现在使用的是 Stop-and-Wait Protocol。

Sender 每次只能有一个尚未被确认的 Data Packet。

假设 Receiver 刚刚正确收到了 Packet A。

那么在当前的 Channel 假设下，它下一次收到一个没有损坏的 Data Packet，只需要区分两种可能。

| 可能性          | 意义                |
| --------------- | ------------------- |
| Previous Packet | A 的 Retransmission |
| Next Packet     | 新的 B              |

它只需要区分两种身份。

而 1 Bit 就能够表示两种不同的状态。

\[ 2^1 = 2 \]

因此，只需要一个 1-bit Sequence Number。

| Data | Sequence Number |
| ---- | --------------- |
| A    | 0               |
| B    | 1               |
| C    | 0               |
| D    | 1               |
| E    | 0               |

当然，这个结论依赖于当前的 Stop-and-Wait 设计以及 Channel 不会发生 Packet Reordering 的假设。

如果允许同时发送多个尚未被确认的 Packet，就需要重新考虑 Sequence Number 的范围。

这也是下一节会讨论的内容。

------

**5.8 rdt2.1 的 FSM**

*Sender*

还记得 rdt2.0 有两个 State 吗？

现在因为需要分别处理 Sequence Number 0 和 1，所以变成四个 State。

```mermaid

stateDiagram-v2
    [*] --> WaitData0

    state "Wait for call 0 from above" as WaitData0
    state "Wait for ACK or NAK 0" as WaitAck0
    state "Wait for call 1 from above" as WaitData1
    state "Wait for ACK or NAK 1" as WaitAck1

    WaitData0 --> WaitAck0: Send Packet 0
    WaitAck0 --> WaitAck0: NAK or corrupted feedback / Resend 0
    WaitAck0 --> WaitData1: Valid ACK

    WaitData1 --> WaitAck1: Send Packet 1
    WaitAck1 --> WaitAck1: NAK or corrupted feedback / Resend 1
    WaitAck1 --> WaitData0: Valid ACK

```

其实你不需要死记 Figure 3.11。

它的上半部分和下半部分的逻辑是对称的，只是处理的 Sequence Number 不同。

*Receiver*

Receiver 现在需要两个 State。

```mermaid

stateDiagram-v2
    [*] --> Wait0

    state "Wait for 0 from below" as Wait0
    state "Wait for 1 from below" as Wait1

    Wait0 --> Wait0: Corrupted packet / Send NAK
    Wait0 --> Wait0: Valid Packet 1 / Send ACK
    Wait0 --> Wait1: Valid Packet 0 / Deliver and send ACK

    Wait1 --> Wait1: Corrupted packet / Send NAK
    Wait1 --> Wait1: Valid Packet 0 / Send ACK
    Wait1 --> Wait0: Valid Packet 1 / Deliver and send ACK

```

只有正确收到自己期待的 Packet 时，Receiver 才会改变 State。

------

**6. rdt2.2 — A NAK-Free Protocol**

**对应课本 Figure 3.13 和 Figure 3.14，Page 183。**

现在 rdt2.1 已经能够处理：

- Data Packet Corruption
- ACK Corruption
- NAK Corruption
- Duplicate Packet

但是作者又提出了一个有趣的问题。

**我们真的需要 NAK 吗？**

能不能只使用 ACK 来完成相同的工作？

------

**6.1 使用之前的 ACK 表达 NAK**

假设你正在向朋友口述一组电话号码，每次说一个数字。

你说：

> 第一个数字是 5。

朋友回答：

> 第一个数字 5，我收到了。

然后你说：

> 第二个数字是 8。

但是朋友没有听清楚。

他可以直接说：

> 第二个数字没有听清楚。

这相当于 NAK。

但他也可以说：

> 我目前只确认收到了第一个数字 5。

你同样能够理解，第二个数字需要重新说一次。

这就是 rdt2.2 的核心思想。

**Receiver 通过重复确认上一个正确收到的 Packet，来表达当前 Packet 没有被正确接收。**

这种重复发送的 ACK 被称为 **Duplicate ACK**。

------

**6.2 rdt2.1 与 rdt2.2 的区别**

*rdt2.1*

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    R-->>S: ACK

    S->>R: Packet 1 - Corrupted
    R-->>S: NAK

    S->>R: Packet 1
    R-->>S: ACK

```

*rdt2.2*

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    R-->>S: ACK 0

    S->>R: Packet 1 - Corrupted
    R-->>S: ACK 0

    Note over S: Duplicate ACK 0
    Note over S: Retransmit Packet 1

    S->>R: Packet 1
    R-->>S: ACK 1

```

在 rdt2.2 中，Sender 正在等待 ACK 1，却收到了 ACK 0。

于是 Sender 就会重新发送 Packet 1。

------

**6.3 一个很容易忽略的重要变化**

在 rdt2.1 中，Data Packet 已经有 Sequence Number，但是 ACK 只需要表达 ACK 或 NAK。

到了 rdt2.2，ACK 本身也必须明确指出它正在确认哪一个 Packet。

| Packet 类型 | rdt2.1                          | rdt2.2                          |
| ----------- | ------------------------------- | ------------------------------- |
| Data Packet | Sequence Number、Checksum、Data | Sequence Number、Checksum、Data |
| Feedback    | ACK 或 NAK，带 Checksum         | ACK 0 或 ACK 1，带 Checksum     |

否则 Sender 无法区分：

- Receiver 正在确认当前 Packet。
- Receiver 正在重复确认之前的 Packet。

所以在课本的 FSM 中，你会看到：

```
make_pkt(ACK, 0, checksum);
```

以及：

```
make_pkt(ACK, 1, checksum);
```

Sender 也需要检查：

```
isACK(rcvpkt, 0);
```

或者：

```
isACK(rcvpkt, 1);
```

------

**6.4 rdt2.2 的 Receiver Logic**

假设 Receiver 当前正在等待 Packet 1。

| 收到的 Packet    | Receiver Action          |
| ---------------- | ------------------------ |
| 正确的 Packet 1  | Deliver Data，发送 ACK 1 |
| 正确的 Packet 0  | Duplicate，发送 ACK 0    |
| Corrupted Packet | 发送 ACK 0               |

你会发现，后面两种情况采取了相同的 Feedback。

Receiver 只需要告诉 Sender，自己最后正确接收的是哪个 Packet。

如果一开始正在等待 Packet 0，却收到一个损坏的 Packet，那么 Receiver 会发送 ACK 1。这里可以把 ACK 1 理解为初始化时约定的上一个 ACK。

*Receiver FSM*

```mermaid

stateDiagram-v2
    [*] --> Wait0

    state "Wait for Packet 0" as Wait0
    state "Wait for Packet 1" as Wait1

    Wait0 --> Wait0: Corrupted or Packet 1 / Send ACK 1
    Wait0 --> Wait1: Valid Packet 0 / Deliver and send ACK 0

    Wait1 --> Wait1: Corrupted or Packet 0 / Send ACK 0
    Wait1 --> Wait0: Valid Packet 1 / Deliver and send ACK 1

```

*Sender FSM*

```mermaid

stateDiagram-v2
    [*] --> WaitData0

    state "Wait for Data 0" as WaitData0
    state "Wait for ACK 0" as WaitAck0
    state "Wait for Data 1" as WaitData1
    state "Wait for ACK 1" as WaitAck1

    WaitData0 --> WaitAck0: Send Packet 0
    WaitAck0 --> WaitAck0: Corrupted ACK or ACK 1 / Resend 0
    WaitAck0 --> WaitData1: Valid ACK 0

    WaitData1 --> WaitAck1: Send Packet 1
    WaitAck1 --> WaitAck1: Corrupted ACK or ACK 0 / Resend 1
    WaitAck1 --> WaitData0: Valid ACK 1

```

rdt2.2 使用一种 Feedback 类型，就能够实现 rdt2.1 的功能。

------

**6.5 rdt2.2 还有什么问题？**

到目前为止，我们始终有一个很强的假设。

Packet 即使损坏，也一定会到达。

但在真实的 Network 中，Packet 可能直接消失。

例如之前 Chapter 1 学过的 Router Buffer Overflow。

当 Router 的 Buffer 已经满了，新到达的 Packet 可能会被直接丢弃。

这时候会发生什么？

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S-xR: Packet 0 - Lost

    Note over S: Waiting for ACK 0
    Note over R: Waiting for Packet 0

```

Sender 正在等待 ACK。

Receiver 正在等待 Data Packet。

双方都在等待对方。

而且永远不会有新的 Event 发生来打破这个局面。

这就是 rdt3.0 要解决的问题。

------

**7. rdt3.0 — Reliable Data Transfer over a Lossy Channel with Bit Errors**

**对应课本 Figure 3.15 和 Figure 3.16，Pages 184–185。**

现在我们进一步放宽 Channel 的假设。

| Channel 特性      | rdt2.2 | rdt3.0 |
| ----------------- | ------ | ------ |
| Bit Error         | 可能   | 可能   |
| Data Packet Loss  | 不会   | 可能   |
| ACK Loss          | 不会   | 可能   |
| Packet Reordering | 不会   | 不会   |

我们需要解决两个问题。

1. Sender 如何知道 Packet 可能已经丢失？
2. 如果 Packet 丢失了，Sender 应该怎么办？

第二个问题其实已经解决了。

我们可以使用 Retransmission。

真正困难的是第一个问题。

------

**7.1 Sender 如何知道 Packet 丢失了？**

假设你通过 WhatsApp 发了一条 Message 给朋友。

> 明天要不要一起吃饭？

过了十分钟，对方没有回复。

你能确定是什么原因吗？

可能是：

- Message 没有成功送达。
- 对方已经收到，但是回复没有送达。
- 对方还没有看到 Message。
- Network 很慢。
- 对方已经回复，但是 Message 还在传输中。

你无法单凭没有收到回复，就确定究竟发生了什么。

Network Protocol 面临完全一样的问题。

**Sender 无法仅仅通过等待，准确区分 Packet Loss 和 Packet Delay。**

那么应该怎么办？

采用一个实际可行的方法。

等待一段合理的时间，如果仍然没有收到正确的 ACK，就重新发送。

于是我们引入了新的机制。

**Timer 和 Timeout。**

------

**7.2 Timer 如何工作？**

Sender 每次发送 Data Packet 时，同时启动一个 Timer。

如果在规定时间内收到正确的 ACK，就停止 Timer。

如果 Timer 到期仍然没有收到正确的 ACK，就重新发送 Packet，并重新启动 Timer。

```mermaid

flowchart TD
    A[Receive Application Data] --> B[Create Packet]
    B --> C[Send Packet]
    C --> D[Start Timer]
    D --> E[Wait for Event]

    E --> F{Event Type}

    F -->|Correct ACK| G[Stop Timer]
    G --> H[Ready for Next Data]
    H --> A

    F -->|Timeout| I[Retransmit Packet]
    I --> D

    F -->|Corrupted or Wrong ACK| E

    style G fill:#C8E6C9,stroke:#2E7D32
    style I fill:#FFCDD2,stroke:#C62828

```

从 Programming 的角度，可以将它理解为以下 Pseudocode。

*发送 Packet*

```
sndpkt = make_pkt(0, data, checksum);

udt_send(sndpkt);

start_timer();
```

*收到正确 ACK*

```
if (notcorrupt(rcvpkt) && isACK(rcvpkt, 0)) {
    stop_timer();

    // Ready to send Packet 1
}
```

*发生 Timeout*

```
void onTimeout() {
    udt_send(sndpkt);
    start_timer();
}
```

这里的 Timer 是由 Sender 负责管理的。

Receiver 不需要通过 Timer 定期发送 ACK。

------

**8. Figure 3.16 — rdt3.0 的四种运行情况**

这一张图非常重要。

如果你能够完全理解 Figure 3.16，基本上就能够掌握 rdt3.0 的核心逻辑。

![CleanShot 2026-12-26 at 8.16.00 PM](./assets/CleanShot%202026-12-26%20at%208.16.00%20PM.png)

书中的 Sequence Diagram 从上往下代表时间的流动。

我们逐个分析。

------

**8.1 Scenario A — No Loss**

所有 Packet 和 ACK 都正常到达。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0 - A
    Note over S: Start Timer
    Note over R: Deliver A
    R-->>S: ACK 0
    Note over S: Stop Timer

    S->>R: Packet 1 - B
    Note over S: Start Timer
    Note over R: Deliver B
    R-->>S: ACK 1
    Note over S: Stop Timer

    S->>R: Packet 0 - C
    Note over S: Start Timer
    Note over R: Deliver C
    R-->>S: ACK 0
    Note over S: Stop Timer

```

整个过程没有发生 Retransmission。

Application 收到 A、B、C。

------

**8.2 Scenario B — Packet Loss**

假设 Packet 1 在传输途中丢失。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0 - A
    Note over R: Deliver A
    R-->>S: ACK 0

    Note over S: Start Timer
    S-xR: Packet 1 - B Lost

    Note over R: Waiting for Packet 1

    Note over S: Timeout
    Note over S: Restart Timer

    S->>R: Packet 1 - B
    Note over R: Deliver B
    R-->>S: ACK 1

    Note over S: Stop Timer

```

整个过程：

1. Sender 发送 Packet 1 并启动 Timer。
2. Packet 1 在途中丢失。
3. Receiver 什么都没有收到，因此也不会发送 ACK。
4. Sender 的 Timer 到期。
5. Sender 重新发送 Packet 1。
6. Receiver 正确收到 Packet 1，交给 Application。
7. Receiver 返回 ACK 1。
8. Sender 停止 Timer。

在这个情况下，Timer 和 Retransmission 一起解决了 Packet Loss。

------

**8.3 Scenario C — ACK Loss**

现在假设 Data Packet 正确到达，但是 ACK 丢失了。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver
    participant A as Application

    Note over S: Start Timer

    S->>R: Packet 1 - B
    R->>A: Deliver B

    Note over R: Now expect Packet 0

    R--xS: ACK 1 Lost

    Note over S: Timeout
    Note over S: Restart Timer

    S->>R: Packet 1 - B

    Note over R: Duplicate Packet 1
    Note over R: Do not deliver again

    R-->>S: ACK 1

    Note over S: Stop Timer

```

注意，Sender 并不知道丢失的是 Data Packet 还是 ACK。

它只知道自己没有在期限内收到正确的 ACK。

因此，它采取相同的行为。

重新发送 Packet。

这时候之前 rdt2.1 引入的 Sequence Number 就发挥了作用。

Receiver 能够识别这是 Duplicate Packet，从而避免重复交付。

这也是为什么我们之前设计的机制仍然需要保留。

------

**8.4 Scenario D — Premature Timeout / Delayed ACK**

这是四种情况中最容易让人困惑的一种。

假设 Network 并没有丢失任何 Packet。

只是 Network 比平时慢了很多。

例如：

- Timeout Interval 为 100 ms。
- 实际收到 ACK 需要 150 ms。

那么，在第 100 ms 时，Sender 就会触发 Timeout。

虽然原来的 ACK 仍然在路上，Sender 已经重新发送了 Packet。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    Note over S: t = 0 ms
    S->>R: Packet 0 - A

    Note over R: Deliver A
    Note over R: Send ACK 0 - Delayed

    Note over S: t = 100 ms - Timeout
    S->>R: Retransmit Packet 0

    Note over R: Duplicate - Ignore Data

    R-->>S: Original ACK 0 arrives
    Note over S: t = 150 ms - Stop Timer

    S->>R: Packet 1 - B

    R-->>S: Duplicate ACK 0
    Note over S: Waiting for ACK 1 - Ignore ACK 0

    Note over R: Deliver B
    R-->>S: ACK 1

```

这里出现了两个问题。

*问题一：Receiver 收到了重复的 Packet*

Sequence Number 能够解决。

*问题二：Sender 收到了重复的 ACK*

ACK 中的 Sequence Number 同样能够解决。

Sender 当前正在等待 ACK 1，如果收到的是 ACK 0，就会忽略这个 ACK，继续等待。

所以即使发生了 Premature Timeout，数据仍然能够被正确交付。

只是产生了额外的 Retransmission，浪费了一部分 Network Resources。

------

**9. Timeout 应该设置多长？**

现在我们知道 Timer 可以帮助处理 Packet Loss。

但是 Timer 应该设置为多少？

10 ms？

100 ms？

1 second？

首先需要理解 **Round-Trip Time（RTT）**。

RTT 表示从 Sender 发出 Packet，到对应的 Feedback 返回 Sender 所经历的时间。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    Note over S: t = 0 ms
    S->>R: Data Packet
    Note over R: t = 40 ms
    R-->>S: ACK
    Note over S: t = 80 ms

```

这个例子中的 RTT 为：

\[ RTT = 80 - 0 = 80\text{ ms} \]

如果 Timeout Interval 设置成 50 ms，正常情况下也会发生 Timeout。

**9.1 Timeout 太短**

- 容易发生 Premature Timeout。
- 产生不必要的 Retransmission。
- 浪费 Bandwidth。
- 可能增加 Network Congestion。

**9.2 Timeout 太长**

- 真正发生 Packet Loss 时，需要等待很久。
- 降低 Data Transfer Efficiency。
- 增加 Application 感受到的 Delay。

| Timeout Interval | 实际 RTT    | 结果                |
| ---------------- | ----------- | ------------------- |
| 50 ms            | 80 ms       | Premature Timeout   |
| 100 ms           | 80 ms       | 正常                |
| 100 ms           | 150 ms      | Premature Timeout   |
| 5000 ms          | Packet Lost | 需要等待 5 秒才重发 |

问题在于，真实 Network 的 RTT 会不断变化。

所以如何根据 Network 的实际情况动态调整 Timeout Interval，是一个值得单独研究的问题。

后面 Section 3.5 会进一步讨论这个问题，目前先理解 Timer 存在的原因即可。

------

**10. rdt3.0 的 FSM**

**对应课本 Figure 3.15。**

![CleanShot 2026-12-26 at 8.23.27 PM](./assets/CleanShot%202026-12-26%20at%208.23.27%20PM.png)

我们只需要分析 Wait for ACK 0 这个 State。

因为 Wait for ACK 1 的逻辑完全对称。

| Event              | Action                             | Next State      |
| ------------------ | ---------------------------------- | --------------- |
| 收到正确的 ACK 0   | Stop Timer                         | Wait for call 1 |
| 收到 ACK 1         | Ignore                             | Wait for ACK 0  |
| 收到 Corrupted ACK | Ignore                             | Wait for ACK 0  |
| Timeout            | Retransmit Packet 0，Restart Timer | Wait for ACK 0  |

**10.1 为什么 rdt3.0 收到错误 ACK 时不立即重发？**

仔细观察课本，你会发现一个很容易被忽略的区别。

| Event            | rdt2.2          | rdt3.0               |
| ---------------- | --------------- | -------------------- |
| Correct ACK      | 继续发送        | 停止 Timer，继续发送 |
| Corrupted ACK    | 立即 Retransmit | Ignore               |
| Wrong ACK Number | 立即 Retransmit | Ignore               |
| Timeout          | 没有这个机制    | Retransmit           |

为什么会这样？

因为 rdt3.0 已经存在 Timer 机制，而且可能出现之前 Retransmission 产生的 Delayed Duplicate ACK。

例如 Sender 正在等待 ACK 1，却收到了 ACK 0。

这个 ACK 0 可能只是之前 Packet 0 所产生的延迟 Feedback。

立即重新发送 Packet 1 不一定有必要。

因此，在课本设计的 rdt3.0 中，Sender 可以继续等待正确的 ACK。

如果最终没有收到，Timer 自然会触发 Retransmission。

**10.2 为什么课本没有画出 rdt3.0 Receiver FSM？**

因为 rdt3.0 可以直接沿用 rdt2.2 Receiver 的逻辑。

Timer 主要改变的是 Sender 的行为。

Receiver 仍然只需要：

1. 检查 Checksum。
2. 检查 Sequence Number。
3. 正确且符合预期就 Deliver Data。
4. 返回对应的 ACK。
5. 如果发生 Corruption 或 Duplicate，就重复发送上一个 ACK。

Receiver 甚至不需要知道 Sender 是否刚刚发生过 Timeout。

------

**11. 为什么 rdt3.0 又叫 Alternating-Bit Protocol？**

因为它只使用一个 1-bit Sequence Number，并且在每次成功完成新 Data 的传输后，在 0 和 1 之间交替。

Alternating 就是交替的意思。

```mermaid

flowchart LR
    A[Packet 0] --> B[Packet 1]
    B --> C[Packet 0]
    C --> D[Packet 1]
    D --> E[Packet 0]

```

如果需要 Retransmission，就继续使用同一个 Bit。

例如：

| Transmission | Data | Sequence Number | Result   |
| ------------ | ---- | --------------- | -------- |
| 1            | A    | 0               | Success  |
| 2            | B    | 1               | Lost     |
| 3            | B    | 1               | Success  |
| 4            | C    | 0               | ACK Lost |
| 5            | C    | 0               | Success  |
| 6            | D    | 1               | Success  |

因此，rdt3.0 也被称为 **Alternating-Bit Protocol（ABP）**。

------

**12. 将五个版本串联起来**

现在回头看，你会发现整节课其实是一个非常有逻辑的设计过程。

```mermaid

flowchart TD
    A[rdt1.0<br/>Perfectly Reliable Channel]

    B{What if Data Packet<br/>is corrupted?}

    C[rdt2.0<br/>Checksum + ACK + NAK<br/>+ Retransmission]

    D{What if ACK or NAK<br/>is corrupted?}

    E[rdt2.1<br/>Sequence Number]

    F{Can we eliminate NAK?}

    G[rdt2.2<br/>Numbered ACK<br/>+ Duplicate ACK]

    H{What if Packet<br/>is lost?}

    I[rdt3.0<br/>Timer + Timeout]

    A --> B --> C --> D --> E --> F --> G --> H --> I

    style A fill:#E3F2FD,stroke:#1565C0
    style C fill:#E3F2FD,stroke:#1565C0
    style E fill:#E3F2FD,stroke:#1565C0
    style G fill:#E3F2FD,stroke:#1565C0
    style I fill:#C8E6C9,stroke:#2E7D32

```

**12.1 Protocol Comparison**

| Mechanism                  | rdt1.0 | rdt2.0 | rdt2.1 | rdt2.2 | rdt3.0 |
| -------------------------- | ------ | ------ | ------ | ------ | ------ |
| Checksum                   | ❌      | ✅      | ✅      | ✅      | ✅      |
| ACK                        | ❌      | ✅      | ✅      | ✅      | ✅      |
| NAK                        | ❌      | ✅      | ✅      | ❌      | ❌      |
| Retransmission             | ❌      | ✅      | ✅      | ✅      | ✅      |
| Data Sequence Number       | ❌      | ❌      | ✅      | ✅      | ✅      |
| Numbered ACK               | ❌      | ❌      | ❌      | ✅      | ✅      |
| Timer                      | ❌      | ❌      | ❌      | ❌      | ✅      |
| Handle Data Corruption     | ❌      | ✅      | ✅      | ✅      | ✅      |
| Handle Feedback Corruption | ❌      | ❌      | ✅      | ✅      | ✅      |
| Handle Packet Loss         | ❌      | ❌      | ❌      | ❌      | ✅      |
| Stop-and-Wait              | ❌      | ✅      | ✅      | ✅      | ✅      |

**12.2 每一个 Mechanism 究竟解决什么问题？**

这张表是我最建议你记住的。

| Mechanism           | 它所解决的问题                                 |
| ------------------- | ---------------------------------------------- |
| **Checksum**        | 我收到的 Packet 有没有损坏？                   |
| **ACK**             | 对方有没有正确收到我的 Packet？                |
| **NAK**             | 对方有没有发现 Packet 损坏？                   |
| **Sequence Number** | 这是新的 Packet，还是之前的 Duplicate Packet？ |
| **Numbered ACK**    | 对方正在确认哪一个 Packet？                    |
| **Retransmission**  | 如何恢复损坏或丢失的数据？                     |
| **Timer**           | 如果对方一直没有回复，我应该等多久？           |
| **Timeout**         | 等待时间已经结束，需要采取恢复操作             |
| **Stop-and-Wait**   | 如何限制尚未被确认的 Packet 数量？             |

------

**13. 既然 rdt3.0 已经可靠了，为什么还需要下一节？**

现在我们已经设计出一个能够在 Bit Error 和 Packet Loss 环境下实现 Reliable Data Transfer 的 Protocol。

在本节假设成立、错误能够被检测，而且 Network 最终能够成功传递 Packet 和 ACK 的情况下，rdt3.0 可以正确工作。

但是它存在一个非常严重的性能问题。

**Stop-and-Wait。**

假设你拥有一条速度非常快的 Network。

- Bandwidth = 1 Gbps
- Packet Size = 1,000 Bytes
- RTT = 30 ms

发送一个 Packet 所需要的 Transmission Delay 为：

\[ d_{trans} = \frac{L}{R} = \frac{1000 \times 8\,\text{bits}}{10^9\,\text{bits/s}} = 8 \times 10^{-6}\,\text{s} = 0.008\,\text{ms} \]

也就是说，Sender 只需要花费 0.008 ms 就能够将整个 Packet 放到 Link 上。

但是接下来，它需要等待大约 30 ms 才能够继续发送下一份 Data。

假设忽略 ACK 的 Transmission Delay，Sender Utilization 为：

\[ U_{sender} = \frac{L/R}{RTT+L/R} = \frac{0.008}{30+0.008} \approx 0.000267 \]

转换成 Percentage：

\[ \boxed{U_{sender}\approx0.0267\%} \]

意味着超过 99.97% 的时间，Sender 都没有在发送新的 Data。

明明拥有 1 Gbps 的 Network，却只能实现大约 267 Kbps 的有效 Data Transfer Rate。

这实在太浪费了。

所以接下来一个非常自然的问题就是：

> 为什么我一定要等 Packet 0 的 ACK 回来之后，才能发送 Packet 1？
> 我能不能在等待 ACK 的同时，继续发送 Packet 1、Packet 2、Packet 3？

这就引出了下一节 **3.4.2 Pipelined Reliable Data Transfer Protocols**。

3.4.1 解决的是 **Reliability**，接下来我们还要进一步解决 **Efficiency**。



### 3.4.2 Pipelined Reliable Data Transfer Protocols

在上一节 **3.4.1 Building a Reliable Data Transfer Protocol**，我们花了很长的时间，从 rdt1.0 一步一步发展到 rdt3.0。

我们终于设计出了一个能够在不可靠的 channel 上实现 Reliable Data Transfer 的 protocol。

但是，作者现在要告诉你一个坏消息。

**虽然 rdt3.0 能够正确地工作，但是它的 performance 非常差。**

差到什么程度？

假设你花了很多钱购买一个 **1 Gbps** 的 Internet connection，结果使用 rdt3.0 传输数据时，你实际得到的 throughput 只有 **267 kbps**。

连 1 Mbps 都不到。

而且，这还是在完全没有 packet loss、没有 bit error 的理想情况下。

为什么会这样？

这就是这一节要解决的问题。

------

**1. 回顾 rdt3.0**

我们先回顾一下上一节所学的内容。

| Protocol | 新增的机制                         | 解决的问题                                 |
| -------- | ---------------------------------- | ------------------------------------------ |
| rdt1.0   | 基本的发送与接收                   | 假设 channel 完全可靠                      |
| rdt2.0   | Checksum、ACK、NAK、Retransmission | Bit error                                  |
| rdt2.1   | Sequence number                    | ACK/NAK corruption 导致的 duplicate packet |
| rdt2.2   | Duplicate ACK                      | 消除对 NAK 的依赖                          |
| rdt3.0   | Timer、Timeout                     | Packet loss 和 ACK loss                    |

到了 rdt3.0，我们已经拥有了以下机制。

- Checksum
- Sequence number
- ACK
- Timer
- Retransmission

它们共同保证了 Reliable Data Transfer。

但是，rdt3.0 有一个非常重要的特点。

**每发送一个 packet，sender 都必须等待对应的 ACK 回来，才能发送下一个 packet。**

这种运作方式叫作 **Stop-and-Wait Protocol**。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    Note over S: Waiting for ACK
    R-->>S: ACK 0

    S->>R: Packet 1
    Note over S: Waiting for ACK
    R-->>S: ACK 1

    S->>R: Packet 0
    Note over S: Waiting for ACK
    R-->>S: ACK 0

```

注意，在等待 ACK 的过程中，即使 sender 还有大量的数据需要发送，它也不能发送下一个 packet。

这就是整个 performance 问题的根源。

------

**2. 为什么 Stop-and-Wait 的 performance 这么差？**

**2.1 从一个生活例子开始**

想象你经营一家 Shopee 商店。

你的仓库位于 Kuala Lumpur，顾客住在 Penang。

假设：

- 每包装并寄出一个包裹只需要 1 分钟。
- 包裹送到顾客手上需要 1 天。
- 顾客的收货确认寄回给你也需要 1 天。
- 你有 1,000 个包裹需要寄出。

但是，你的公司制定了一个规定。

> 每寄出一个包裹，必须等顾客确认收到后，才能寄出下一个包裹。

那么你的工作情况会变成这样。

| 时间    | 做什么                  |
| ------- | ----------------------- |
| Day 1   | 花 1 分钟寄出第一个包裹 |
| Day 1–3 | 等待确认                |
| Day 3   | 花 1 分钟寄出第二个包裹 |
| Day 3–5 | 等待确认                |
| Day 5   | 花 1 分钟寄出第三个包裹 |
| Day 5–7 | 等待确认                |

明明你的仓库每分钟就可以寄出一个包裹，结果却要大约两天才能寄出一个。

现在，如果老板购买了一台更先进的机器，让你只需要 **1 秒钟** 就能寄出一个包裹。

你的整体效率会显著提升吗？

几乎不会。

因为你依然需要等待两天。

这就是 rdt3.0 面对的问题。

| 生活例子               | Computer Networking                |
| ---------------------- | ---------------------------------- |
| 仓库                   | Sender                             |
| 顾客                   | Receiver                           |
| 包裹                   | Packet                             |
| 收货确认               | ACK                                |
| 寄出包裹所需时间       | Transmission delay                 |
| 包裹在路上所需时间     | Propagation delay                  |
| 等待收货确认           | Waiting for ACK                    |
| 每分钟能够寄出多少包裹 | Transmission rate 所决定的发送能力 |

接下来，我们看看作者如何通过数学证明这个问题。

------

**3. 教材的例子（Figure 3.17）**

![CleanShot 2026-12-27 at 9.52.52 AM](./assets/CleanShot%202026-12-27%20at%209.52.52%20AM.png)

假设有两台 computers，分别位于美国的 West Coast 和 East Coast。

它们之间通过一个高速 channel 连接。

作者给出了以下条件。

| Parameter                          | Symbol    | Value       |
| ---------------------------------- | --------- | ----------- |
| Transmission rate                  | \(R\)     | 1 Gbps      |
| Packet size（包括 header 和 data） | \(L\)     | 1,000 bytes |
| Round-Trip Time                    | \(RTT\)   | 30 ms       |
| One-way propagation delay          | \(RTT/2\) | 15 ms       |

为了简化计算，我们先假设：

- 没有 packet loss。
- 没有 bit error。
- 忽略 processing delay。
- 忽略 queuing delay。
- ACK 非常小，可以忽略它的 transmission delay。
- Receiver 收到完整的 packet 后立即发送 ACK。

换句话说，这是一个非常理想的环境。

**3.1 回顾 Transmission Delay 和 Propagation Delay**

在 Chapter 1，我们已经学习过这两个概念。理解它们的区别对于这一节非常重要。

*Transmission Delay*

Sender 需要花多少时间，才能将整个 packet 的所有 bits 放入 link？

公式为：

\[ d_{trans}=\frac{L}{R} \]

它取决于：

- Packet size
- Transmission rate

*Propagation Delay*

一个 bit 进入 link 后，需要花多少时间才能到达另一端？

公式为：

\[ d_{prop}=\frac{d}{s} \]

其中：

- \(d\) 是距离。
- \(s\) 是 signal 的 propagation speed。

你可以把它想象成高速公路。

- Transmission delay 是所有汽车进入高速公路所需要的时间。
- Propagation delay 是一辆汽车从高速公路起点开到终点所需要的时间。

即使所有汽车都已经进入高速公路，也不代表它们已经到达目的地。

同样的道理，**sender 完成发送一个 packet 时，receiver 可能连第一个 bit 都还没收到。**

------

**4. 发送一个 Packet 需要多久？**

已知：

$$
\begin{aligned}
R &= 1\,\mathrm{Gbps} = 10^9\,\mathrm{bits/sec} \\
L &= 1{,}000\,\mathrm{bytes} = 8{,}000\,\mathrm{bits}
\end{aligned}
$$

代入 transmission delay 的公式：

$$
\begin{aligned}
d_{\mathrm{trans}} &= \frac{L}{R} \\
&= \frac{8{,}000}{10^9} \\
&= 0.000008\,\mathrm{seconds} \\
&= \boxed{8\,\mu\mathrm{s}}
\end{aligned}
$$

也就是：

$$
\boxed{0.008\,\mathrm{ms}}
$$

这里注意时间单位。

| Unit               | Seconds    |
| ------------------ | ---------- |
| 1 second           | 1 s        |
| 1 millisecond (ms) | 0.001 s    |
| 1 microsecond (μs) | 0.000001 s |

这意味着，在一个 1 Gbps 的 link 上，sender 只需要 **8 microseconds** 就能够将一个 1,000 bytes 的 packet 完整地放入 link。

非常快。

但是接下来呢？

它必须等待 ACK。

------

**5. Stop-and-Wait 的完整时间线（Figure 3.18a）**

让我们一步一步追踪整个过程。

![CleanShot 2026-12-27 at 9.56.21 AM](./assets/CleanShot%202026-12-27%20at%209.56.21%20AM.png)

**Step 1 — Sender 开始发送**

\[ t=0\ ms \]

Sender 开始将 Packet 0 的第一个 bit 放入 link。

**Step 2 — Sender 完成发送**

\[ t=0.008\ ms \]

Packet 0 的最后一个 bit 进入 link。

此时 sender 已经完成了发送工作。

但是，由于使用 Stop-and-Wait，它必须停止发送新数据，等待 ACK。

**Step 3 — Receiver 收到完整的 Packet**

由于 one-way propagation delay 是 15 ms，因此最后一个 bit 到达 receiver 的时间为：

$$
\begin{aligned}
t &= \frac{L}{R} + \frac{RTT}{2} \\
&= (0.008 + 15)\,\mathrm{ms} \\
&= \boxed{15.008\,\mathrm{ms}}
\end{aligned}
$$

Receiver 检查 packet，发现没有问题，立即发送 ACK 0。

**Step 4 — Sender 收到 ACK**

ACK 也需要经过 15 ms 的 propagation delay 才能回到 sender。

$$
\begin{aligned}
t &= (15.008 + 15)\,\mathrm{ms} \\
&= \boxed{30.008\,\mathrm{ms}}
\end{aligned}
$$

现在，sender 终于可以发送下一个 packet 了。

````mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    Note over S: t = 0 ms<br/>Start sending Packet 0
    S->>R: First bit of Packet 0
    Note over S: t = 0.008 ms<br/>Finish sending Packet 0
    S->>R: Last bit of Packet 0
    Note over R: t = 15.008 ms<br/>Complete packet received
    R-->>S: ACK 0
    Note over S: t = 30.008 ms<br/>ACK received
    S->>R: Packet 1

````

上面的 diagram 用来表示事件顺序，时间间距没有按照实际比例绘制。

我们整理一下。

| Time      | Event                                  |
| --------- | -------------------------------------- |
| 0 ms      | Sender 开始发送 Packet 0               |
| 0.008 ms  | Sender 完成发送 Packet 0               |
| 15 ms     | Receiver 收到第一个 bit                |
| 15.008 ms | Receiver 收到最后一个 bit，并发送 ACK  |
| 30.008 ms | Sender 收到 ACK，允许发送下一个 packet |

现在你应该发现问题了。

整个 cycle 花费了 **30.008 ms**，但是 sender 真正用来发送数据的时间只有 **0.008 ms**。

剩下的 30 ms 都在等待。

------

**6. Sender Utilization**

为了衡量这个问题，作者引入了一个概念，叫作 **Sender Utilization**，用 \(U_{sender}\) 表示。

它衡量的是：

> 在一段时间内，sender 有多少比例的时间真正忙着将 bits 发送到 channel 中？

例如，一个员工每天上班 8 小时，其中只有 2 小时在工作，其余 6 小时都在等待客户回复。

那么他的 utilization 就是：

\[ U=\frac{2}{8}=25\% \]

同样的道理：

\[ U_{sender} = \frac{\text{Time spent transmitting}} {\text{Total time}} \]

对于 Stop-and-Wait：

- 真正发送数据的时间是 \(L/R\)。
- 等待 ACK 的时间是 \(RTT\)。
- 整个 cycle 的时间是 \(RTT+L/R\)。

因此得到教材中的公式。

\[ \boxed{ U_{sender}= \frac{L/R}{RTT+L/R} } \]

代入刚才的例子：

$$
\begin{aligned}
U_{\mathrm{sender}} &= \frac{0.008}{30 + 0.008} \\
&= \frac{0.008}{30.008} \\
&\approx 0.00027
\end{aligned}
$$

转换成百分比：

\[ \boxed{U_{sender}\approx0.027\%} \]

意味着：

| 状态      | 时间占比 |
| --------- | -------- |
| 🟢 Sending | 0.027%   |
| 🔴 Waiting | 99.973%  |

Sender 有超过 99.97% 的时间都在等待 ACK。

这就是为什么作者认为 rdt3.0 的 performance 非常差。

这里的 waiting 指的是 sender 无法继续发送新的 data packet。之前发送的 bits 仍然可能正在 channel 中传播。

------

**7. 为什么 1 Gbps 最后只得到 267 kbps？**

接下来，作者从另一个角度来看这个问题，也就是 **Throughput**。

**7.1 Transmission Rate vs Throughput**

| Concept            | Meaning                                  |
| ------------------ | ---------------------------------------- |
| Transmission rate  | Link 在持续发送时，每秒可以传输多少 bits |
| Throughput         | 实际平均每秒成功传输了多少 bits          |
| Sender utilization | Sender 有多少比例的时间正在发送 bits     |

在这个例子中，每经过 30.008 ms，sender 只能发送一个 1,000 bytes 的 packet。

因此：

$$
\begin{aligned}
\text{Throughput} &= \frac{\text{Amount of data transferred}}{\text{Time taken}} \\
&= \frac{8{,}000\,\mathrm{bits}}{0.030008\,\mathrm{seconds}} \\
&\approx 266{,}596\,\mathrm{bits/sec} \\
&\approx \boxed{267\,\mathrm{kbps}}
\end{aligned}
$$

也可以通过 Sender Utilization 来计算。

$$
\begin{aligned}
\text{Throughput} &= U_{\mathrm{sender}} \times R \\
&\approx 0.0002666 \times 10^9\,\mathrm{bits/sec} \\
&\approx 267\,\mathrm{kbps}
\end{aligned}
$$

这里按照教材的计算方式，包含了 packet header。如果只计算 application data，实际的 goodput 还会更低。

对比一下：

| Metric                 | Value      |
| ---------------------- | ---------- |
| Link transmission rate | 1,000 Mbps |
| Actual throughput      | 0.267 Mbps |
| Sender utilization     | 0.027%     |

你购买了 1 Gbps 的 link，结果却只发挥了这么一点能力。

而且我们甚至还没有考虑现实世界中的 processing delay、queuing delay、packet loss 等因素。

这也说明了一个非常重要的 Computer Networking 概念。

**Network protocol 的设计可以直接限制底层 hardware 所能发挥的 performance。**

------

**8. 为什么升级到更快的 Internet 也解决不了问题？**

这是一个值得深入思考的问题。

假设我们将刚才的 link 从 1 Gbps 升级到 10 Gbps，同时保持 packet size 和 RTT 不变。

那么 transmission delay 就会变成：

\[ \frac{8,000}{10^{10}}=0.0008\ ms \]

但是 RTT 依然是 30 ms。

我们看看不同 transmission rate 的结果。

| Transmission rate | Transmission delay | Sender utilization | Throughput  |
| ----------------- | ------------------ | ------------------ | ----------- |
| 1 Mbps            | 8 ms               | 21.05%             | 210.53 kbps |
| 10 Mbps           | 0.8 ms             | 2.60%              | 259.74 kbps |
| 100 Mbps          | 0.08 ms            | 0.266%             | 265.96 kbps |
| 1 Gbps            | 0.008 ms           | 0.0267%            | 266.60 kbps |
| 10 Gbps           | 0.0008 ms          | 0.00267%           | 266.66 kbps |

你会发现一个非常有趣的现象。

**Transmission rate 越高，Stop-and-Wait 的 sender utilization 反而越低。**

因为发送一个 packet 所需的时间越来越短，但是等待 ACK 的时间几乎没有改变。

从数学上来看：

\[ Throughput=\frac{L}{RTT+L/R} \]

当 \(R\) 越来越大时：

\[ \frac{L}{R}\rightarrow0 \]

因此：

$$
\begin{aligned}
\text{Throughput} &\rightarrow \frac{L}{RTT} \\
&= \frac{8{,}000}{0.03}\,\mathrm{bits/sec} \\
&\approx 266.67\,\mathrm{kbps}
\end{aligned}
$$

即使你拥有无限大的 transmission rate，在这个固定 packet size 和 RTT 的 Stop-and-Wait 模型下，throughput 依然无法突破约 267 kbps。

所以，我们必须改变 protocol 的运作方式。

------

**9. 解决方案 — Pipelining**

回到刚才 Shopee 仓库的例子。

既然寄出一个包裹只需要 1 分钟，为什么一定要等待顾客确认收到第一个包裹后，才能寄出第二个包裹？

我们完全可以这样做。

| Time     | Action         |
| -------- | -------------- |
| 10:00 AM | 寄出 Package 1 |
| 10:01 AM | 寄出 Package 2 |
| 10:02 AM | 寄出 Package 3 |
| 10:03 AM | 寄出 Package 4 |
| 10:04 AM | 寄出 Package 5 |

虽然 Package 1 仍然在前往 Penang 的途中，我们已经可以继续寄出其他包裹。

之后每个顾客的确认陆续回来，我们再根据确认记录判断哪些包裹已经成功送达。

Computer Networking 也可以使用同样的思路。

**允许 sender 在收到前面 packet 的 ACK 之前，继续发送多个 packets。**

这种技术就叫作 **Pipelining**。

**9.1 Stop-and-Wait vs Pipelining**

*Stop-and-Wait*

````mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    R-->>S: ACK 0

    S->>R: Packet 1
    R-->>S: ACK 1

    S->>R: Packet 2
    R-->>S: ACK 2

````

每发送一个 packet，就必须等待一次 ACK。

*Pipelining*

````mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    S->>R: Packet 1
    S->>R: Packet 2

    R-->>S: ACK 0
    S->>R: Packet 3

    R-->>S: ACK 1
    S->>R: Packet 4

    R-->>S: ACK 2
    S->>R: Packet 5

````

现在，sender 不需要等待 ACK 0 就能发送 Packet 1 和 Packet 2。

当 ACK 0 回来时，又可以继续发送 Packet 3。

这里有两个容易产生的误解。

*误解一：Pipelining 不需要 ACK 了？*

仍然需要。

ACK 依然负责告诉 sender 哪些 packets 已经成功到达。

Pipelining 改变的是 sender **什么时候必须停下来等待 ACK**。

*误解二：Pipelining 是同时发送多个 Packets？*

在这里讨论的单一 link 模型中，packets 依然是一个接一个地进入 link。

例如：

| Time     | Sender 正在发送 |
| -------- | --------------- |
| 0–8 μs   | Packet 0        |
| 8–16 μs  | Packet 1        |
| 16–24 μs | Packet 2        |
| 24–32 μs | Packet 3        |

它们的 transmission 依次进行，但是它们的 propagation 可以在时间上重叠。

因此，channel 中可以同时存在多个正在传播的 packets。

这就是 Pipelining 的核心思想。

------

**10. 为什么叫作 Pipelining？**

作者在这一节特别解释了这个名字的由来。

想象一条很长的水管（Pipe）。

如果每次只允许一滴水进入水管，必须等这滴水从另一端出来，才能放入下一滴水。

那么即使水管非常粗，能够输送大量的水，它的实际效率也会非常低。

更合理的做法是持续地将水注入水管，让水管里面充满正在移动的水。

Computer Networking 也是一样。

| 水管                   | Computer Networking        |
| ---------------------- | -------------------------- |
| Pipe                   | Communication channel      |
| 水滴                   | Packet                     |
| 水管的输送能力         | Transmission rate          |
| 水滴经过水管所需的时间 | Propagation delay          |
| 多滴水同时在水管内移动 | Multiple packets in flight |

这些正在传输途中的 packets 可以想象成填充了一条 pipeline。

因此，这种技术被称为 **Pipelining**。

这里也需要认识两个常见的 technical terms。

| Term               | Meaning                                                      |
| ------------------ | ------------------------------------------------------------ |
| In-flight packet   | 在传输过程中，通常从 sender 的角度指已经发送但尚未获得确认的 packet |
| Outstanding packet | 已经发送，但 sender 仍未收到相应确认的 packet                |

注意，outstanding packet 可能已经到达 receiver，只是 ACK 还没有回来。

------

**11. Pipelining 能够提升多少 Performance？**

**11.1 允许连续发送三个 Packets（Figure 3.18b）**

教材接下来假设 sender 可以在等待 ACK 之前连续发送三个 packets。

我们继续使用之前的条件。

- \(R=1\ Gbps\)
- \(L=8,000\ bits\)
- \(RTT=30\ ms\)
- \(L/R=0.008\ ms\)

现在时间线变成：

| Time      | Event                                |
| --------- | ------------------------------------ |
| 0 ms      | 开始发送 Packet 0                    |
| 0.008 ms  | 完成 Packet 0，开始发送 Packet 1     |
| 0.016 ms  | 完成 Packet 1，开始发送 Packet 2     |
| 0.024 ms  | 完成 Packet 2，开始等待              |
| 15.008 ms | Receiver 收到完整的 Packet 0         |
| 15.016 ms | Receiver 收到完整的 Packet 1         |
| 15.024 ms | Receiver 收到完整的 Packet 2         |
| 30.008 ms | Sender 收到 ACK 0，可以发送 Packet 3 |
| 30.016 ms | Sender 收到 ACK 1，可以发送 Packet 4 |
| 30.024 ms | Sender 收到 ACK 2，可以发送 Packet 5 |

在第一个 ACK 回来之前，sender 一共工作了：

\[ 3\times0.008=0.024\ ms \]

因此：

$$
\begin{aligned}
U_{\mathrm{sender}} &= \frac{3L/R}{RTT + L/R} \\
&= \frac{3 \times 0.008}{30.008} \\
&\approx 0.0008 \\
&\approx \boxed{0.08\%}
\end{aligned}
$$

Throughput 则是：

\[ Throughput\approx800\ kbps \]

| Metric                      | Stop-and-Wait | Pipelining (3 packets) |
| --------------------------- | ------------- | ---------------------- |
| Maximum outstanding packets | 1             | 3                      |
| Sending time                | 0.008 ms      | 0.024 ms               |
| First ACK arrival           | 30.008 ms     | 30.008 ms              |
| Sender utilization          | 0.0267%       | 0.0800%                |
| Throughput                  | 267 kbps      | 800 kbps               |

Performance 提升了约 **3 倍**。

我们没有升级任何 hardware，也没有改变 propagation speed，仅仅改变了 protocol 的规则。

**11.2 为什么分母不是 RTT + 3L/R？**

你可能会有这个疑问。

既然我们发送了三个 packets，为什么公式是：

\[ \frac{3L/R}{RTT+L/R} \]

而不是：

\[ \frac{3L/R}{RTT+3L/R} \]

原因是，第一个 packet 在发送完成后就已经独立地向 receiver 传播了。

它不需要等待后面的两个 packets 发送完成。

| Packet   | 完成发送时间 | ACK 回来时间 |
| -------- | ------------ | ------------ |
| Packet 0 | 0.008 ms     | 30.008 ms    |
| Packet 1 | 0.016 ms     | 30.016 ms    |
| Packet 2 | 0.024 ms     | 30.024 ms    |

只要 ACK 0 回来，sender 就可以继续发送 Packet 3。

它不需要等待三个 ACK 全部回来。

因此，我们计算的是从开始发送 Packet 0，到可以再次开始发送 Packet 3 的这一段时间。

------

**12. 如果允许发送更多的 Packets 呢？**

这是根据教材例子进一步推导的内容，可以帮助你理解下一节的 Window Size。

假设我们允许 sender 最多拥有 \(N\) 个尚未获得确认的 packets。

那么，在没有 packet loss、持续有数据可发送、RTT 固定等理想条件下：

\[ \boxed{ U_{sender} = \min\left(1,\frac{N\times L/R}{RTT+L/R}\right) } \]

为什么要有 \(\min(1,\dots)\)？

因为 utilization 最大只能是 100%。

Sender 不可能在一秒钟内工作两秒钟。

让我们继续使用刚才的例子。

| Maximum outstanding packets (\(N\)) | Sender utilization | Throughput  |
| ----------------------------------- | ------------------ | ----------- |
| 1                                   | 0.027%             | 0.267 Mbps  |
| 3                                   | 0.080%             | 0.800 Mbps  |
| 10                                  | 0.267%             | 2.666 Mbps  |
| 100                                 | 2.666%             | 26.66 Mbps  |
| 500                                 | 13.33%             | 133.30 Mbps |
| 1,000                               | 26.66%             | 266.60 Mbps |
| 2,000                               | 53.32%             | 533.19 Mbps |
| 3,000                               | 79.98%             | 799.79 Mbps |
| 3,751                               | 100%               | 1 Gbps      |

你可以看到，只要允许足够多的 packets 同时处于 outstanding 状态，就有可能充分利用整个 link 的 transmission capacity。

**12.1 需要多少 Packets 才能达到 100% Utilization？**

我们希望：

\[ U_{sender}=1 \]

因此需要：

\[ \frac{N\times L/R}{RTT+L/R}\geq1 \]

整理：

$$
\begin{aligned}
N &\geq \frac{RTT + L/R}{L/R} \\
N &\geq 1 + \frac{RTT \times R}{L}
\end{aligned}
$$

代入：

$$
\begin{aligned}
N &\geq 1 + \frac{0.03 \times 10^9}{8{,}000} \\
N &\geq 1 + 3{,}750 \\
&\boxed{N \geq 3{,}751}
\end{aligned}
$$

为什么是 3,751？

因为发送 3,751 个 packets 刚好需要：

\[ 3,751\times0.008=30.008\ ms \]

此时，第一个 ACK 刚好回来。

Sender 发送完第 3,751 个 packet 后，可以立即发送第 3,752 个 packet。

完全不需要停下来等待。

这就是理想情况下 Pipelining 想要达到的效果。

------

**13. Pipelining 带来的新问题**

到目前为止，Pipelining 看起来非常简单。

只需要修改 rdt3.0，让它可以连续发送多个 packets 就可以了。

真的这么简单吗？

回想一下，上一节我们为了保证 Reliable Data Transfer，已经处理了很多复杂的情况。

- Packet corruption
- ACK corruption
- Packet loss
- ACK loss
- Duplicate packet
- Premature timeout

现在多个 packets 同时处于 outstanding 状态，这些问题会变得更加复杂。

作者在这一节最后提出了三个重要的设计问题。

------

**13.1 必须扩大 Sequence Number 的范围**

还记得为什么 rdt3.0 只需要 1-bit sequence number 吗？

因为它最多只有一个尚未获得确认的 packet。

所以只需要两个 sequence numbers：

\[ 0,\ 1 \]

Receiver 就能够区分当前期待的 packet 和上一次收到的 duplicate packet。

发送顺序可以是：

| Data | Sequence Number |
| ---- | --------------- |
| A    | 0               |
| B    | 1               |
| C    | 0               |
| D    | 1               |
| E    | 0               |

但是，如果使用 Pipelining，允许 sender 连续发送四个 packets，仍然使用 1-bit sequence number，会发生什么事情？

| Packet   | Data | Sequence Number |
| -------- | ---- | --------------- |
| Packet A | A    | 0               |
| Packet B | B    | 1               |
| Packet C | C    | 0               |
| Packet D | D    | 1               |

现在假设 sender 收到一个 ACK 0。

它代表什么？

- Packet A 已经成功到达？
- Packet C 已经成功到达？
- 还是之前某个 packet 的延迟 ACK？

Sender 很难正确区分。

因此，我们需要更大的 Sequence Number Space。

例如使用 3 bits：

\[ 2^3=8 \]

可以表示：

\[ 0,1,2,3,4,5,6,7 \]

| Packet   | Data | Sequence Number |
| -------- | ---- | --------------- |
| Packet A | A    | 0               |
| Packet B | B    | 1               |
| Packet C | C    | 2               |
| Packet D | D    | 3               |

现在就能够区分这些 outstanding packets。

不过，sequence number 并不需要无限增长。它可以循环使用，具体需要多大的范围，取决于后面采用的 protocol 以及 window size。

------

**13.2 Sender 和 Receiver 可能需要更大的 Buffer**

*什么是 Buffer？*

Buffer 是一块用来暂时存放数据的 memory。

*为什么 Sender 需要 Buffer？*

在 rdt3.0 中，sender 只需要保存当前正在等待 ACK 的一个 packet。

如果发生 timeout，就拿出这个 packet 重新发送。

但是在 Pipelining 中，假设 sender 已经连续发送五个 packets。

| Packet   | Status          | 是否需要保留 |
| -------- | --------------- | ------------ |
| Packet 0 | Acknowledged    | ❌            |
| Packet 1 | Acknowledged    | ❌            |
| Packet 2 | Waiting for ACK | ✅            |
| Packet 3 | Waiting for ACK | ✅            |
| Packet 4 | Waiting for ACK | ✅            |

如果 Packet 2 丢失，sender 必须能够重新发送 Packet 2。

所以 sender 不能在发送完 packet 后立即将它从 memory 中删除。

**Sender 至少需要保存所有已经发送但尚未获得确认的 packets，以便进行 retransmission。**

*为什么 Receiver 也可能需要 Buffer？*

假设 sender 连续发送以下五个 packets。

````mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    S->>R: Packet 1
    S--xR: Packet 2 lost
    S->>R: Packet 3
    S->>R: Packet 4

    Note over R: Packet 2 is missing
    Note over R: What should we do with Packets 3 and 4?

````

Receiver 收到的顺序为：

\[ 0,\ 1,\ 3,\ 4 \]

但是 application 期待的顺序为：

\[ 0,\ 1,\ 2,\ 3,\ 4 \]

Packet 3 和 Packet 4 虽然都正确到达，但是 Packet 2 还没有到达。

这种情况称为 **Out-of-Order Arrival**。

现在 receiver 有两个选择。

**Option A：丢弃 Packet 3 和 Packet 4**

等待 sender 重新发送 Packet 2、3 和 4。

优点是 receiver 的设计比较简单。

缺点是已经正确收到的 packets 也需要重新传输。

**Option B：暂时保存 Packet 3 和 Packet 4**

等待 Packet 2 到达后，再按照正确顺序将 Packet 2、3 和 4 的 data 交给 application。

优点是可以减少不必要的 retransmission。

缺点是 receiver 需要额外的 buffer 和更复杂的管理逻辑。

这两个选择，正好引出了下一部分。

------

**13.3 必须重新设计 Error Recovery Mechanism**

在 Stop-and-Wait 中，如果发生 timeout，sender 知道应该重新发送哪一个 packet。

因为只有一个 outstanding packet。

但是在 Pipelining 中，假设已经发送了五个 packets，其中 Packet 2 丢失。

应该怎么办？

- 只重新发送 Packet 2？
- 还是从 Packet 2 开始，将后面的 packets 全部重新发送？
- 已经正确到达的 packets 是否应该保存？
- 每一个 packet 都需要自己的 timer 吗？
- 每一个 packet 都需要独立的 ACK 吗？

不同的设计决定，最终形成了两种经典的 Pipelined Reliable Data Transfer Protocols。

1. **Go-Back-N (GBN)**
2. **Selective Repeat (SR)**

这也是接下来两个小节的主题。

------

**14. Go-Back-N vs Selective Repeat**

这里先简单了解它们的设计思想。具体的 FSM、timer、ACK 和 window 运作机制会在下一节详细学习。

假设 sender 发送 Packet 0 到 Packet 4，其中 Packet 2 丢失。

**14.1 Go-Back-N（GBN）**

教材中的 GBN receiver 只接受下一个符合预期顺序的 packet。

因此 Packet 3 和 Packet 4 即使正确到达，也会被丢弃。

````mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    R-->>S: ACK 0
    S->>R: Packet 1
    R-->>S: ACK 1

    S--xR: Packet 2 lost

    S->>R: Packet 3
    Note over R: Discard Packet 3
    R-->>S: ACK 1

    S->>R: Packet 4
    Note over R: Discard Packet 4
    R-->>S: ACK 1

    Note over S: Timeout for Packet 2

    S->>R: Retransmit Packet 2
    S->>R: Retransmit Packet 3
    S->>R: Retransmit Packet 4

````

发生 timeout 后，sender 从最早还没有获得确认的 packet 开始，重新发送所有 outstanding packets。

在这个例子中，需要重新发送：

\[ \boxed{2,\ 3,\ 4} \]

**14.2 Selective Repeat（SR）**

SR receiver 可以暂时保存正确到达但 out-of-order 的 packets。

````mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: Packet 0
    R-->>S: ACK 0
    S->>R: Packet 1
    R-->>S: ACK 1

    S--xR: Packet 2 lost

    S->>R: Packet 3
    Note over R: Buffer Packet 3
    R-->>S: ACK 3

    S->>R: Packet 4
    Note over R: Buffer Packet 4
    R-->>S: ACK 4

    Note over S: Timeout for Packet 2

    S->>R: Retransmit Packet 2
    R-->>S: ACK 2

    Note over R: Deliver data from Packets 2, 3, 4 in order

````

在这个例子中，Packet 3 和 Packet 4 已经获得确认，因此只需要重新发送：

\[ \boxed{2} \]

**14.3 简单比较**

| Feature                     | Go-Back-N                           | Selective Repeat                 |
| --------------------------- | ----------------------------------- | -------------------------------- |
| Pipelining                  | ✅                                   | ✅                                |
| Reliable Data Transfer      | ✅                                   | ✅                                |
| Out-of-order packets        | Discard                             | Buffer（在接收 window 内）       |
| ACK mechanism               | Cumulative ACK                      | Individual ACK                   |
| Timer                       | 一个，针对最早的 outstanding packet | 每个 outstanding packet 分别计时 |
| Retransmission              | 所有 outstanding packets            | 发生 timeout 的对应 packet       |
| Receiver buffer requirement | 较低                                | 较高                             |
| Implementation complexity   | 较低                                | 较高                             |

你会发现，这又是 Computer Science 中经常出现的 **Trade-off**。

GBN 使用比较简单的管理机制，但可能浪费 transmission capacity。

SR 需要更多 memory 和管理逻辑，但可以减少不必要的 retransmission。

------

**15. 整个 3.4 的知识发展路线**

学习到这里，你可以回头看看作者整个章节的安排。

````mermaid

flowchart TD
    A["rdt1.0<br/>Perfectly Reliable Channel"]
    B["rdt2.0<br/>Checksum, ACK, NAK"]
    C["rdt2.1<br/>Sequence Number"]
    D["rdt2.2<br/>Duplicate ACK"]
    E["rdt3.0<br/>Timer and Timeout"]
    F["Stop-and-Wait<br/>Poor Sender Utilization"]
    G["Pipelining<br/>Multiple Outstanding Packets"]
    H["Go-Back-N"]
    I["Selective Repeat"]

    A -->|Bit Error| B
    B -->|Corrupted ACK or NAK| C
    C -->|Remove NAK| D
    D -->|Packet Loss| E
    E --> F
    F -->|Improve Performance| G
    G --> H
    G --> I

````

每一个新的机制，都是为了解决之前设计中存在的某个具体问题。

| Section                                          | 核心问题                                           |
| ------------------------------------------------ | -------------------------------------------------- |
| 3.4.1 Building a Reliable Data Transfer Protocol | 如何保证可靠性？                                   |
| 3.4.2 Pipelined Reliable Data Transfer Protocols | 如何在保持可靠性的同时提高 performance？           |
| 3.4.3 Go-Back-N                                  | 如何使用较简单的机制管理多个 outstanding packets？ |
| 3.4.4 Selective Repeat                           | 如何减少不必要的 retransmission？                  |

------

**16. Summary**

这一节最重要的是掌握以下五个知识点。

*① Stop-and-Wait 的问题*

每发送一个 packet 就必须等待 ACK，导致大量的时间被浪费在等待上。

尤其是当 RTT 很大、transmission rate 很高的时候。

*② Sender Utilization*

Stop-and-Wait 的公式：

\[ \boxed{ U_{sender}=\frac{L/R}{RTT+L/R} } \]

*③ Pipelining*

允许 sender 在收到之前 packets 的 ACK 前，继续发送新的 packets。

理想情况下：

\[ \boxed{ U_{sender} = \min\left(1,\frac{N\times L/R}{RTT+L/R}\right) } \]

*④ Pipelining 带来的三个设计问题*

- 更大的 Sequence Number Space。
- 更多的 Buffer。
- 更复杂的 Error Recovery Mechanism。

*⑤ 两种经典解决方案*

- Go-Back-N（GBN）
- Selective Repeat（SR）

### 3.4.3 Go-Back-N (GBN)

还记得上一节 **3.4.2 Pipelined Reliable Data Transfer Protocols** 吗？

我们发现 `rdt3.0` 虽然已经能够实现 Reliable Data Transfer，但是它有一个非常严重的性能问题。

每次 Sender 发送一个 packet 后，都必须等待 Receiver 返回 ACK，才能继续发送下一个 packet。

如果 Sender 只需要 8 microseconds 就能发送一个 packet，却需要等待大约 30 milliseconds 才能收到 ACK，那么绝大部分时间，Sender 都处于等待状态。

为了解决这个问题，我们引入了 **Pipelining**。

允许 Sender 在等待 ACK 的过程中，继续发送其他 packets。

这样可以大幅提高 Sender utilization。

但是上一节我们只是提出了这个想法，还没有真正设计出一个能够支持 Pipelining 的 Reliable Data Transfer Protocol。

现在，我们就尝试自己设计一个。

------

**1. Sender 可以连续发送多少个 Packets？**

假设现在 Sender 有大量数据需要发送，我们允许它使用 Pipelining。

```
Sender                         Receiver
   │                               │
   │──────── Packet 0 ────────────►│
   │──────── Packet 1 ────────────►│
   │──────── Packet 2 ────────────►│
   │──────── Packet 3 ────────────►│
   │──────── Packet 4 ────────────►│
   │──────── Packet 5 ────────────►│
   │──────── Packet 6 ────────────►│
   │             ...               │
```

看起来很好，Sender 不再需要一直等待了。

但是我们马上遇到第一个问题。

**Sender 可以无限制地发送 packets 吗？**

想象一下，如果 Sender 发送数据的速度远远超过 Receiver 处理数据的速度，会发生什么？

Receiver 的 buffer 最终可能会被填满。

即使 Receiver 有足够的处理能力，中间的 Network 也未必能够承受这么多流量。

除此之外，还记得为什么 Sender 需要保存已经发送的 packet 吗？

因为如果 packet 丢失了，Sender 需要进行 retransmission。如果允许无限发送尚未被确认的 packets，Sender 自己也可能需要大量 memory 来保存它们。

因此，我们决定加入第一条规则。

> **Rule 1：Sender 同时最多只能拥有 N 个 unacknowledged packets。**

这里的 unacknowledged packets 指的是已经发送出去，但是 Sender 尚未收到相应确认的 packets。

为了方便理解，接下来我们整节都使用同一个例子。

假设：

\[ N=4 \]

那么 Sender 最多可以连续发送四个 packets，而不需要等待任何 ACK。

```
Sender                         Receiver
   │                               │
   │──────── Packet 0 ────────────►│
   │──────── Packet 1 ────────────►│
   │──────── Packet 2 ────────────►│
   │──────── Packet 3 ────────────►│
   │                               │
   │          Waiting...           │
```

此时已经有四个 unacknowledged packets。

Sender 必须暂停发送新的 packet。

那么，它需要等到什么时候？

------

**2. Sender 什么时候可以继续发送？**

假设现在 Receiver 成功收到了 Packet 0，于是返回 ACK0。

```
Sender                         Receiver
   │                               │
   │──────── Packet 0 ────────────►│
   │──────── Packet 1 ────────────►│
   │──────── Packet 2 ────────────►│
   │──────── Packet 3 ────────────►│
   │                               │
   │◄───────── ACK0 ───────────────│
   │                               │
```

现在 Sender 知道 Packet 0 已经成功抵达。

那么目前还有多少个 unacknowledged packets？

三个。

分别是 Packet 1、2 和 3。

既然我们允许最多四个 unacknowledged packets，那么现在就可以再发送一个 Packet 4。

```
Sender                         Receiver
   │                               │
   │◄───────── ACK0 ───────────────│
   │                               │
   │──────── Packet 4 ────────────►│
   │                               │
```

接下来，如果 Sender 收到了 ACK1 呢？

同样的道理，现在又腾出了一个位置，可以发送 Packet 5。

我们把整个过程整理一下。

| Event         | 当前 unacknowledged packets | 数量 |
| ------------- | --------------------------- | ---- |
| Send Packet 0 | 0                           | 1    |
| Send Packet 1 | 0, 1                        | 2    |
| Send Packet 2 | 0, 1, 2                     | 3    |
| Send Packet 3 | 0, 1, 2, 3                  | 4    |
| Receive ACK0  | 1, 2, 3                     | 3    |
| Send Packet 4 | 1, 2, 3, 4                  | 4    |
| Receive ACK1  | 2, 3, 4                     | 3    |
| Send Packet 5 | 2, 3, 4, 5                  | 4    |

有没有注意到一个规律？

最开始，Sender 可以发送的范围是 Packet 0 到 Packet 3。

收到 ACK0 后，范围变成 Packet 1 到 Packet 4。

收到 ACK1 后，范围又变成 Packet 2 到 Packet 5。

我们可以把这个范围想象成一个固定大小的 Window。

|            | 0    | 1    | 2    | 3    | 4    | 5    | 6    | 7    |
| ---------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Initially  | 🟦    | 🟦    | 🟦    | 🟦    |      |      |      |      |
| After ACK0 | ✅    | 🟦    | 🟦    | 🟦    | 🟦    |      |      |      |
| After ACK1 | ✅    | ✅    | 🟦    | 🟦    | 🟦    | 🟦    |      |      |
| After ACK2 | ✅    | ✅    | ✅    | 🟦    | 🟦    | 🟦    | 🟦    |      |
| After ACK3 | ✅    | ✅    | ✅    | ✅    | 🟦    | 🟦    | 🟦    | 🟦    |

🟦 代表目前 Window 覆盖的范围。

随着 ACK 不断抵达，这个 Window 就不断向右移动。

因此，我们给这个机制取了一个名字。

**Sliding Window**

而刚才我们定义的 N，就叫作 **Window Size**。

这也是为什么 GBN 属于一种 Sliding Window Protocol。

到这里，我们已经解决了两个问题：

- Sender 可以同时发送多少个尚未被确认的 packets？
- Sender 什么时候可以继续发送新的 packets？

如果所有 packets 都能够正常抵达，目前的设计就可以很好地运行。

但是，我们还没有考虑 packet loss。

------

**3. 如果中间有一个 Packet 丢失了呢？**

我们继续使用刚才的例子，N = 4。

Sender 连续发送 Packet 0、1、2、3。

但是这一次，Packet 2 在传输过程中丢失了。

```
Sender                         Receiver
   │                               │
   │──────── Packet 0 ────────────►│ ✅
   │──────── Packet 1 ────────────►│ ✅
   │──────── Packet 2 ────❌       │
   │──────── Packet 3 ────────────►│ ❓
   │                               │
```

现在我们暂时站在 Receiver 的角度思考。

Receiver 成功收到 Packet 0 和 Packet 1。

按照顺序，接下来应该收到 Packet 2。

但是实际抵达的却是 Packet 3。

而且 Packet 3 的 checksum 完全正确，其内容没有任何损坏。

Receiver 应该怎么办？

首先，我们不能直接将 Packet 3 的数据交给 upper layer。

为什么？

假设 Sender 原本想发送的内容是：

| Packet   | Data       |
| -------- | ---------- |
| Packet 0 | I          |
| Packet 1 | love       |
| Packet 2 | computer   |
| Packet 3 | networking |

原本正确的数据是：

> I love computer networking

如果 Receiver 直接将 Packet 3 交给 upper layer，就会变成：

> I love networking

即使 Packet 2 之后重新抵达，也可能变成：

> I love networking computer

数据的顺序已经错误了。

而我们之前在 Section 3.4 学习过，Reliable Data Transfer 需要保证数据按照原本的顺序交付。

因此，现在有两个合理的选择。

*选择 A：暂时保存 Packet 3*

Receiver 可以先把 Packet 3 放进 buffer。

等到 Packet 2 重新抵达后，再按照正确的顺序交给 upper layer。

这个方法没有问题，但是 Receiver 需要额外的 memory，也需要管理那些提前抵达的 packets。

*选择 B：直接丢弃 Packet 3*

Receiver 可以选择一个更简单的做法。

既然我现在正在等待 Packet 2，那么除了 Packet 2 以外，其他 packets 我都不接受。

等 Sender 之后重新发送就可以了。

书中介绍的 GBN 采用了选择 B。

因此，我们加入第二条规则。

> **Rule 2：Receiver 只接受正确且按照顺序抵达的 packet，所有 out-of-order packets 都会被丢弃。**

这样设计之后，Receiver 其实只需要记住一件事情。

**我现在正在等待哪一个 packet？**

我们可以使用一个变量记录它。

```
int expectedseqnum = 0;
```

这个名字就是 Expected Sequence Number。

看看它是如何变化的。

| Received packet | expectedseqnum | Action  | 更新后 |
| --------------- | -------------- | ------- | ------ |
| Packet 0        | 0              | Accept  | 1      |
| Packet 1        | 1              | Accept  | 2      |
| Packet 2        | 2              | Lost    | 2      |
| Packet 3        | 2              | Discard | 2      |
| Packet 4        | 2              | Discard | 2      |
| Packet 5        | 2              | Discard | 2      |

无论 Packet 3、4、5 有没有损坏，Receiver 都会丢弃它们。

因为它始终在等待 Packet 2。

现在我们已经决定了 Receiver 如何处理 out-of-order packets。

但是还有一个问题。

Receiver 丢弃 Packet 3 后，应该回复什么 ACK？

------

**4. Receiver 应该如何发送 ACK？**

让我们先思考目前 Receiver 的状态。

它已经正确收到了 Packet 0 和 Packet 1。

Packet 2 没有抵达。

Packet 3 虽然抵达了，但是已经被丢弃。

因此，如果 Receiver 想告诉 Sender 自己目前的接收进度，它可以说：

> 我目前已经按照正确的顺序收到了 Packet 1 为止，后面的数据我还不能确认。

我们可以用一个很简单的 ACK 来表达这句话。

```
ACK1
```

如果接下来 Packet 4 抵达呢？

由于 Packet 2 还是没有抵达，Receiver 的进度没有发生任何变化。

因此它再次发送 ACK1。

Packet 5 抵达时也一样。

| Received packet | Action  | Response |
| --------------- | ------- | -------- |
| Packet 0        | Accept  | ACK0     |
| Packet 1        | Accept  | ACK1     |
| Packet 2        | Lost    | —        |
| Packet 3        | Discard | ACK1     |
| Packet 4        | Discard | ACK1     |
| Packet 5        | Discard | ACK1     |

仔细观察，你会发现这里的 ACK 有一个非常有用的性质。

假设 Receiver 发送了 ACK5。

根据刚才制定的 Rule 2，Receiver 必须先接受 Packet 0，才能接受 Packet 1。

必须先接受 Packet 1，才能接受 Packet 2。

以此类推。

所以，既然 Receiver 已经能够发送 ACK5，就可以推断出 Packet 0、1、2、3、4、5 全部都已经成功被接收。

这意味着一个 ACK 就可以同时确认多个 packets。

这种设计叫作 **Cumulative Acknowledgment**。

> **Rule 3：ACK n 表示 Receiver 已经正确且按照顺序收到了所有截至 Packet n 的 packets，包括 Packet n 本身。**

例如：

| ACK  | 确认的 Packets |
| ---- | -------------- |
| ACK0 | 0              |
| ACK1 | 0, 1           |
| ACK2 | 0, 1, 2        |
| ACK3 | 0, 1, 2, 3     |
| ACK4 | 0, 1, 2, 3, 4  |

**这个设计有什么好处？**

假设这一次所有 packets 都正确抵达了，但是 ACK1 在回来的路上丢失了。

```
Sender                         Receiver
   │                               │
   │──────── Packet 0 ────────────►│
   │──────── Packet 1 ────────────►│
   │──────── Packet 2 ────────────►│
   │                               │
   │◄───────── ACK0 ───────────────│
   │            ❌──── ACK1 ───────│
   │◄───────── ACK2 ───────────────│
   │                               │
```

Sender 没有收到 ACK1。

它需要重新发送 Packet 1 吗？

不需要。

因为它后来收到了 ACK2，而 ACK2 本身就已经包含了 Packet 1 的确认信息。

所以即使某些 ACK 丢失，只要后续的 Cumulative ACK 及时抵达，Sender 仍然能够知道之前的 packets 已经被成功接收。

这也意味着 Sliding Window 有时可以一次向前移动多个位置。

------

**5. Sender 如何发现 Packet 丢失？**

现在回到我们原本的例子。

Packet 2 丢失了。

我们已经知道 Receiver 会怎么做，但是 Sender 又怎么知道 Packet 2 丢失了呢？

让我们从 Sender 的角度重新观察整个过程。

```
Sender                         Receiver
   │                               │
   │──────── Packet 0 ────────────►│ Accept
   │──────── Packet 1 ────────────►│ Accept
   │──────── Packet 2 ────❌       │
   │──────── Packet 3 ────────────►│ Discard
   │                               │
   │◄───────── ACK0 ───────────────│
   │──────── Packet 4 ────────────►│ Discard
   │                               │
   │◄───────── ACK1 ───────────────│
   │──────── Packet 5 ────────────►│ Discard
   │                               │
   │◄───────── ACK1 ───────────────│
   │◄───────── ACK1 ───────────────│
   │◄───────── ACK1 ───────────────│
   │                               │
```

Sender 收到 ACK0 和 ACK1 后，分别发送了 Packet 4 和 Packet 5。

现在它的 Window 是：

| Packet | 0    | 1    | 2    | 3    | 4    | 5    | 6    | 7    |
| ------ | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Status | ✅    | ✅    | 🟨    | 🟨    | 🟨    | 🟨    | ⬜    | ⬜    |

🟨 代表已经发送但尚未被确认。

虽然 Sender 不断收到 ACK1，但 ACK1 只能确认 Packet 0 和 Packet 1。

这些重复的 ACK 称为 **Duplicate ACKs**。

它们无法让 Window 继续向前移动。

现在 Window 已经满了，Sender 无法发送 Packet 6。

如果我们没有其他机制，整个传输过程就会永远停在这里。

还记得我们在 `rdt3.0` 中是如何解决 packet loss 的吗？

我们使用了 **Timer**。

如果 Sender 等待了足够长的时间，仍然没有收到需要的 ACK，就进行 retransmission。

我们可以继续使用这个机制。

但是现在有一个新问题。

------

**6. 我们需要多少个 Timer？**

在 `rdt3.0` 中，这个问题很简单，因为每次只有一个 unacknowledged packet。

但是现在我们同时有四个。

| Packet   | Status         |
| -------- | -------------- |
| Packet 2 | Unacknowledged |
| Packet 3 | Unacknowledged |
| Packet 4 | Unacknowledged |
| Packet 5 | Unacknowledged |

我们需要为每一个 packet 创建一个独立的 timer 吗？

在回答这个问题之前，我们先思考，如果 Packet 2 发生 timeout，Sender 应该重新发送哪些 packets。

**6.1 只重新发送 Packet 2 可以吗？**

假设 Sender 只重新发送 Packet 2。

```
Sender                         Receiver
   │                               │
   │──── Retransmit Packet 2 ─────►│ Accept
   │                               │
   │◄───────── ACK2 ───────────────│
   │                               │
```

很好，Packet 2 成功抵达了。

但是 Packet 3、4、5 呢？

还记得 Rule 2 吗？

Receiver 之前已经将它们全部丢弃了。

因此，即使 Packet 2 成功恢复，Sender 仍然需要重新发送 Packet 3、4、5。

既然如此，我们可以设计一个简单的恢复机制。

当 Packet 2 发生 timeout 时，直接回到 Packet 2，从那里开始重新发送所有尚未被确认的 packets。

```
Sender                         Receiver
   │                               │
   │       Timeout                 │
   │                               │
   │──── Retransmit Packet 2 ─────►│ Accept
   │──── Retransmit Packet 3 ─────►│ Accept
   │──── Retransmit Packet 4 ─────►│ Accept
   │──── Retransmit Packet 5 ─────►│ Accept
   │                               │
   │◄───────── ACK2 ───────────────│
   │◄───────── ACK3 ───────────────│
   │◄───────── ACK4 ───────────────│
   │◄───────── ACK5 ───────────────│
   │                               │
```

现在所有数据都成功抵达了。

这就是我们的第四条规则。

> **Rule 4：当 timeout 发生时，Sender 从最早尚未被确认的 packet 开始，重新发送所有已经发送但尚未被确认的 packets。**

这也是为什么这个 Protocol 叫作：

**Go-Back-N**

Sender 原本已经发送到了 Packet 5。

但是发生 timeout 后，它必须 Go Back 到 Packet 2，再重新发送后面的 packets。

这里的 N 是 Window size，因此一次最多重新发送 N 个 packets。实际数量取决于当时还有多少个 unacknowledged packets。

------

**6.2 所以我们只需要一个 Timer**

现在再回到刚才的问题。

既然每次发生 timeout，我们都会从最早尚未被确认的 packet 开始重新发送，那么还有必要独立监控每一个 packet 吗？

没有必要。

我们只需要监控最早尚未被确认的那个 packet 就可以了。

也就是书中所说的：

**Oldest unacknowledged packet**

因此，我们加入第五条规则。

> **Rule 5：GBN Sender 只使用一个 Timer，用来监控最早尚未被确认的 packet。**

让我们看看这个 timer 是如何工作的。

| Event         | Unacknowledged packets | Timer                  |
| ------------- | ---------------------- | ---------------------- |
| Send Packet 0 | 0                      | Start for Packet 0     |
| Send Packet 1 | 0, 1                   | 继续监控 Packet 0      |
| Send Packet 2 | 0, 1, 2                | 继续监控 Packet 0      |
| Send Packet 3 | 0, 1, 2, 3             | 继续监控 Packet 0      |
| Receive ACK0  | 1, 2, 3                | Restart for Packet 1   |
| Send Packet 4 | 1, 2, 3, 4             | 继续监控 Packet 1      |
| Receive ACK1  | 2, 3, 4                | Restart for Packet 2   |
| Send Packet 5 | 2, 3, 4, 5             | 继续监控 Packet 2      |
| Timeout       | 2, 3, 4, 5             | Restart and retransmit |
| Receive ACK2  | 3, 4, 5                | Restart for Packet 3   |
| Receive ACK3  | 4, 5                   | Restart for Packet 4   |
| Receive ACK4  | 5                      | Restart for Packet 5   |
| Receive ACK5  | None                   | Stop                   |

当所有 packets 都被确认之后，就没有任何 packet 需要监控了，因此 timer 可以停止。

------

**7. 把整个 GBN 放在一起（Figure 3.22）**

到这里，我们实际上已经设计出了一个完整的 GBN Protocol。

先停下来整理一下目前制定的五条规则。

| Rule | Design                                        |
| ---- | --------------------------------------------- |
| 1    | Sender 最多允许 N 个 unacknowledged packets   |
| 2    | Receiver 只接受正确且 in-order 的 packet      |
| 3    | Receiver 使用 Cumulative ACK                  |
| 4    | Timeout 时重新发送所有 unacknowledged packets |
| 5    | Sender 只使用一个 Timer                       |

现在再来看书中第 192 页的 Figure 3.22，应该就容易理解很多了。

![CleanShot 2026-12-31 at 11.42.20 AM](./assets/CleanShot%202026-12-31%20at%2011.42.20%20AM.png)

这张图展示的正是我们刚才一直使用的例子。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    Note over S: Window = [0,1,2,3]
    Note over R: Expecting Packet 0

    S->>R: Packet 0
    S->>R: Packet 1
    S-xR: Packet 2 (Lost)
    S->>R: Packet 3

    R-->>S: ACK0
    Note over S: Window = [1,2,3,4]
    S->>R: Packet 4

    R-->>S: ACK1
    Note over S: Window = [2,3,4,5]
    S->>R: Packet 5

    Note over R: Expecting Packet 2
    Note over R: Discard Packet 3
    R-->>S: ACK1
    Note over R: Discard Packet 4
    R-->>S: ACK1
    Note over R: Discard Packet 5
    R-->>S: ACK1

    Note over S: Window cannot move
    Note over S: Timeout for Packet 2

    rect rgb(255,235,220)
        S->>R: Retransmit Packet 2
        S->>R: Retransmit Packet 3
        S->>R: Retransmit Packet 4
        S->>R: Retransmit Packet 5
    end

    R-->>S: ACK2
    R-->>S: ACK3
    R-->>S: ACK4
    R-->>S: ACK5

    Note over S: Stop timer
    Note over R: Expecting Packet 6

```

你可以特别观察这里的因果关系。

因为 Receiver 丢弃 out-of-order packets，所以 Sender 在 timeout 后必须重新发送后面的 packets。

因为 Sender 会一起重新发送所有 unacknowledged packets，所以只需要一个 timer。

因为 Receiver 只按顺序接受 packets，所以它可以使用 Cumulative ACK。

这些机制其实是互相配合的。

------

**8. 如果我们想用程序实现 GBN 呢？**

现在我们已经理解了整个 Protocol 的运行方式。

接下来才需要考虑，如何使用变量和程序来实现刚才的规则。

这也是书中 Figure 3.19、3.20 和 3.21 所描述的内容。

**8.1 Sender 需要记住什么？**

回到 Packet 2 丢失后的状态。

| Packet | 0    | 1    | 2    | 3    | 4    | 5    | 6    | 7    |
| ------ | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Status | ✅    | ✅    | 🟨    | 🟨    | 🟨    | 🟨    | ⬜    | ⬜    |

假设现在发生 timeout。

如果你是负责实现 Sender 的 programmer，你需要知道两件事情。

第一，我应该从哪里开始重新发送？

答案是 Packet 2。

第二，我之前已经发送到哪里？

答案是 Packet 5，所以下一个新的 packet 是 Packet 6。

因此，我们可以使用两个变量来记录这些信息。

```
int base = 2;
int nextseqnum = 6;
```

*base*

代表最早尚未被确认的 packet 的 sequence number。

它也是 Window 的起点，因此叫作 `base`。

*nextseqnum*

代表下一个即将发送的新 packet 的 sequence number。

现在我们知道：

```
base = 2;
nextseqnum = 6;
N = 4;
```

那么 timeout 的逻辑就非常容易写了。

```
for (int i = base; i < nextseqnum; i++) {
    udt_send(sndpkt[i]);
}
```

这个 loop 会重新发送：

```
sndpkt[2]
sndpkt[3]
sndpkt[4]
sndpkt[5]
```

这正是我们刚才讨论的 GBN 行为。

------

**8.2 如何判断 Window 有没有空位？**

既然我们已经有了 `base` 和 `nextseqnum`，那么计算目前有多少个 unacknowledged packets 就非常简单了。

\[ \text{Unacknowledged packets}=nextseqnum-base \]

例如：

\[ 6-2=4 \]

由于 N = 4，所以 Window 已满。

如果现在收到了 ACK2，代表 Packet 2 也已经被确认。

因此：

```
base = 3;
nextseqnum = 6;
```

目前还有：

\[ 6-3=3 \]

个 unacknowledged packets。

所以还可以再发送一个新的 packet。

将这个判断写成代码：

```
if (nextseqnum - base < N) {
    // Window has available space
}
```

稍微移动一下数学公式的位置，就得到了书中使用的条件。

```
if (nextseqnum < base + N) {
    // Window has available space
}
```

现在你应该知道这个条件是怎么来的了。

------

**8.3 理解 Figure 3.19**

现在我们可以完整理解书中第 188 页的 Figure 3.19。

假设：

```
base = 3;
nextseqnum = 6;
N = 4;
```

| Sequence number | 0    | 1    | 2    | 3    | 4    | 5    | 6    | 7    | 8    | 9    |
| --------------- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| Status          | 🟩    | 🟩    | 🟩    | 🟨    | 🟨    | 🟨    | 🟦    | ⬜    | ⬜    | ⬜    |

- 🟩 已经发送并且被确认。
- 🟨 已经发送但尚未被确认。
- 🟦 尚未发送，但是现在可以发送。
- ⬜ 暂时不允许发送。

从这里自然就可以得到书中的四个区间。

| Range                        | Example | Meaning                     |
| ---------------------------- | ------- | --------------------------- |
| `[0, base - 1]`              | 0 ~ 2   | 🟩 Sent and acknowledged     |
| `[base, nextseqnum - 1]`     | 3 ~ 5   | 🟨 Sent but not acknowledged |
| `[nextseqnum, base + N - 1]` | 6       | 🟦 Usable, not yet sent      |
| `≥ base + N`                 | 7 以后  | ⬜ Not usable yet            |

其中，黄色和蓝色共同构成当前的 Window。

Window 的起点是 `base`，大小是 N，所以终点自然就是：

\[ base+N-1 \]

代入：

\[ 3+4-1=6 \]

因此当前 Window 的范围就是 Packet 3 到 Packet 6。

------

**9. 理解 GBN 的 FSM**

**9.1 为什么叫 Extended FSM？**

之前我们学习 `rdt3.0` 时，Sender 有不同的 states。

例如：

- Wait for call 0 from above
- Wait for ACK 0
- Wait for call 1 from above
- Wait for ACK 1

但是现在 GBN 可以同时管理多个 packets。

如果我们为每一种可能的 Window 状态都创建一个独立的 state，整个 FSM 就会变得非常复杂。

因此，作者允许 FSM 使用变量、数学运算和条件判断来记录和管理状态。

例如：

```
base
nextseqnum
expectedseqnum
```

这就是为什么书中将它称为 **Extended Finite State Machine**。

**9.2 GBN Sender（Figure 3.20）**

Sender 基本上就是不断等待以下三种 events。

```mermaid

flowchart TD
    A["Wait for Event"]

    A --> B["Upper layer 调用 rdt_send()"]
    A --> C["收到有效 ACK"]
    A --> D["Timeout"]

    B --> E{"Window 有空位？"}
    E -->|Yes| F["创建、保存并发送 Packet"]
    E -->|No| G["暂时拒绝新数据"]

    C --> H["更新 base"]
    H --> I{"还有 unacknowledged packets？"}
    I -->|Yes| J["Restart timer"]
    I -->|No| K["Stop timer"]

    D --> L["Restart timer"]
    L --> M["重新发送所有 unacknowledged packets"]

```

下面使用接近 Java 的 pseudocode 来理解书中的 FSM，暂时忽略 sequence number 循环。

*Event 1：Upper layer 要发送数据*

```
void rdt_send(Data data) {

    if (nextseqnum < base + N) {

        sndpkt[nextseqnum] =
            make_pkt(nextseqnum, data, checksum);

        udt_send(sndpkt[nextseqnum]);

        if (base == nextseqnum) {
            start_timer();
        }

        nextseqnum++;

    } else {
        refuse_data(data);
    }
}
```

这里大部分代码我们已经理解了。

唯一需要特别注意的是：

```
if (base == nextseqnum) {
    start_timer();
}
```

为什么只有这个条件成立时才启动 timer？

因为在 `nextseqnum++` 之前，如果 `base == nextseqnum`，代表本次发送之前没有任何 unacknowledged packets。

现在发送的是第一个需要被监控的 packet，所以必须启动 timer。

之后继续发送其他 packets 时，timer 已经在运行了，无须重新启动。

如果 Window 已满，书中的简化实现会将数据退回给 upper layer。实际实现也可以先将数据存放在 buffer 中，等待空位出现。

*Event 2：收到 ACK*

```
if (notcorrupt(rcvpkt)) {

    base = getacknum(rcvpkt) + 1;

    if (base == nextseqnum) {
        stop_timer();
    } else {
        start_timer();
    }
}
```

为什么 `base` 要加 1？

因为 ACK3 代表 Packet 3 和之前的 packets 都已经被确认。

所以下一个尚未被确认的 packet 就是 Packet 4。

```
base = 3 + 1;
```

如果更新后 `base == nextseqnum`，代表已经没有 unacknowledged packets，可以停止 timer。

否则就重新启动 timer，继续等待剩余的 ACK。

*Event 3：Timeout*

```
void timeout() {

    start_timer();

    for (int i = base; i < nextseqnum; i++) {
        udt_send(sndpkt[i]);
    }
}
```

这一段就是 Go-Back-N 的核心恢复机制。

从 `base` 开始，一直重新发送到 `nextseqnum - 1`。

------

**9.3 GBN Receiver（Figure 3.21）**

相比之下，Receiver 的实现简单很多。

它只需要检查两个条件。

```
if (notcorrupt(rcvpkt)
    && has_seqnum(rcvpkt, expectedseqnum)) {

    Data data = extract(rcvpkt);

    deliver_data(data);

    sndpkt = make_ack(expectedseqnum);

    udt_send(sndpkt);

    expectedseqnum++;

} else {

    udt_send(sndpkt);
}
```

如果收到的 packet 没有损坏，而且 sequence number 正好是自己正在等待的，就接受数据、交给 upper layer、返回 ACK，然后等待下一个 packet。

其他情况则直接丢弃，并且重新发送上一次的 ACK。Receiver 在初始化时也会准备一个初始 ACK。

```mermaid

flowchart TD
    A["收到 Packet"] --> B{"Packet 是否 corrupted？"}

    B -->|Yes| C["Discard Packet"]
    B -->|No| D{"Sequence number 等于 expectedseqnum？"}

    D -->|No| C
    D -->|Yes| E["Extract data"]

    C --> F["重新发送上一次的 ACK"]

    E --> G["Deliver data to upper layer"]
    G --> H["发送新的 ACK"]
    H --> I["expectedseqnum++"]

```

因此，书中介绍的 GBN 也是一个 **ACK-based, NAK-free Protocol**。

它不需要发送 NAK 来要求 Sender 重新发送数据，Sender 会通过 timeout 启动恢复过程。

------

**10. Sequence Number 用完了怎么办？**

目前为止，为了方便理解，我们一直假设 sequence number 可以无限增加。

```
0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ...
```

但是还记得 packet header 吗？

每一个 field 都需要占用一定数量的 bits。

Sequence number 也一样，它能够使用的 bits 是有限的。

假设我们分配 3 bits 给 sequence number。

那么：

| Binary | Decimal |
| ------ | ------- |
| 000    | 0       |
| 001    | 1       |
| 010    | 2       |
| 011    | 3       |
| 100    | 4       |
| 101    | 5       |
| 110    | 6       |
| 111    | 7       |

最多只能表示到 7。

那么发送完 Packet 7 后怎么办？

回到 0，重新使用这些 sequence numbers。

```
0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 0 → 1 → ...
```

在 Java 中，可以通过 `%` operator 实现。

```
nextseqnum = (nextseqnum + 1) % 8;
```

这就是书中提到的 **Modulo Arithmetic**。

如果我们有 \(k\) bits，那么就有 \(2^k\) 个不同的 sequence numbers。

取值范围是：

\[ [0,2^k-1] \]

所以 sequence number space 可以想象成一个 ring，走到最后一个数字之后，就会重新回到第一个数字。

实际实现 GBN 时，前面介绍的 Window 和 sequence number 计算也必须考虑这种循环。

------

**11. GBN 存在什么问题？**

最后，我们重新审视一下自己设计出来的 Protocol。

在刚才的例子中：

| Packet   | 第一次是否成功抵达 | 是否需要重新发送 |
| -------- | ------------------ | ---------------- |
| Packet 2 | ❌                  | Yes              |
| Packet 3 | ✅                  | Yes              |
| Packet 4 | ✅                  | Yes              |
| Packet 5 | ✅                  | Yes              |

实际上只有一个 packet 丢失，但是我们却重新发送了四个 packets。

如果 N = 1,000 呢？

假设第一个 packet 丢失，后面的 999 个 packets 全部成功抵达。

由于 Receiver 只接受 in-order packets，这 999 个 packets 都会被丢弃。

最终 Sender 可能需要重新发送全部 1,000 个 packets。

这显然会造成大量 bandwidth 浪费。

还记得我们在第 3 部分设计 Receiver 时，曾经讨论过两个选择吗？

当时我们选择了直接丢弃 out-of-order packets，因为这样可以让 Receiver 的实现更加简单。

现在我们看到了这个设计所付出的代价。

那么，如果我们回到当时的另一个选择呢？

让 Receiver 暂时保存那些正确抵达的 out-of-order packets，并且告诉 Sender 哪些 packets 已经成功抵达。

这样，当 Packet 2 丢失时，Sender 就有机会只重新发送 Packet 2。

这正是下一节 **3.4.4 Selective Repeat (SR)** 将要探索的设计。

------

**12. Summary**

回顾整个 Section 3.4 的发展过程。

| Protocol   | 需要解决的问题                                  | 引入的机制                                               |
| ---------- | ----------------------------------------------- | -------------------------------------------------------- |
| rdt1.0     | 在可靠的 channel 上传输数据                     | Basic data transfer                                      |
| rdt2.0     | Bit errors                                      | Checksum, ACK, NAK                                       |
| rdt2.1     | ACK 和 NAK 也可能损坏                           | Sequence number                                          |
| rdt2.2     | 如何移除 NAK                                    | Duplicate ACK                                            |
| rdt3.0     | Packet loss                                     | Timer, Retransmission                                    |
| Pipelining | Stop-and-Wait 的 utilization 太低               | Multiple in-flight packets                               |
| **GBN**    | 如何在 Pipelining 下实现 Reliable Data Transfer | Sliding Window, Cumulative ACK, Go-Back-N retransmission |

GBN 最值得记住的是它的设计逻辑。

**Sender** 可以在 Window 允许的范围内连续发送多个 packets，并且保留尚未被确认的 packets。

**Receiver** 只关心自己正在等待的下一个 packet，通过 Cumulative ACK 告诉 Sender 目前的接收进度。

**当发生 Timeout**，Sender 就回到最早尚未被确认的 packet，重新发送所有尚未被确认的 packets。

这三个行为配合起来，就实现了一个支持 Pipelining 的 Reliable Data Transfer Protocol。

### 3.4.4 Selective Repeat (SR)

上一节我们学习了 Go-Back-N (GBN)，它通过允许 sender 连续发送多个 packets，解决了 Stop-and-Wait 等待 ACK 时浪费时间的问题。

但是，GBN 仍然存在一个很明显的效率问题。

这一节，我们就从这个问题开始，一步一步看看 Selective Repeat (SR) 是如何被设计出来的。

------

**1. GBN 存在什么问题？**

假设现在有一个 sender 和一个 receiver，window size 为 4。

Sender 准备发送 6 个 packets。

```
pkt0  pkt1  pkt2  pkt3  pkt4  pkt5
```

在传输过程中，只有 pkt2 丢失了。

根据上一节学习的 GBN，整个过程会是这样的。

| Sender 发送 | Receiver 的行为            | 返回 |
| ----------- | -------------------------- | ---- |
| pkt0        | 正确收到，交给 upper layer | ACK0 |
| pkt1        | 正确收到，交给 upper layer | ACK1 |
| pkt2        | ❌ 丢失                     | —    |
| pkt3        | 丢弃，正在等待 pkt2        | ACK1 |
| pkt4        | 丢弃，正在等待 pkt2        | ACK1 |
| pkt5        | 丢弃，正在等待 pkt2        | ACK1 |

当 pkt2 的 timer 发生 timeout 时，sender 必须重新发送：

```
pkt2  pkt3  pkt4  pkt5
```

你有没有发现一个问题？

明明只有 pkt2 丢失了，但是我们却需要重新发送 4 个 packets。

而 pkt3、pkt4、pkt5 其实之前都已经成功到达 receiver，只是因为它们没有按照顺序到达，所以被丢弃了。

如果 window size 非常大呢？

假设 window size 是 1,000，第一个 packet 就丢失了，那么 sender 可能需要重新发送 1,000 个 packets。

这就是书中提到的问题，尤其当 window size 和 bandwidth-delay product 都很大时，pipeline 里面可以同时存在大量 packets。一个 packet 的丢失就可能导致大量不必要的 retransmissions。

书中举了一个很有意思的例子。

想象一下，我正在念一篇文章给你听，你负责把它写下来。

我念了 1,000 个单词，但是其中一个单词你没有听清楚。

采用 GBN 的方式，你可能需要让我从那个单词开始，把后面的内容全部重新念一遍。

你自然会想到：

> 既然后面的单词我都听清楚了，为什么不能先把它们记下来，然后只让你重复我没有听清楚的那个单词？

这就是 Selective Repeat 的核心思想。

**只重新发送那些需要重新发送的 packets。**

这也是它为什么叫 Selective Repeat。

- **Selective**：有选择性地。
- **Repeat**：重新发送。

不过，要实现这个看起来很简单的想法，我们需要对 GBN 做一些改变。

------

**2. 第一个改变：Receiver 必须保留 out-of-order packets**

我们回到刚才的例子。

Sender 发送：

```
pkt0  pkt1  pkt2  pkt3  pkt4  pkt5
```

其中 pkt2 丢失。

Receiver 收到 pkt0 和 pkt1 后，可以正常交给 upper layer。

接下来，它收到了 pkt3。

在 GBN 中，receiver 会直接丢弃 pkt3。

但是在 SR 中，我们希望将来只需要重新发送 pkt2，因此 receiver 必须先把 pkt3 保存起来。

这个暂时保存 packets 的地方就叫作 **buffer**。

假设接下来 pkt4 和 pkt5 也到达了。

此时 receiver 的情况如下。

| Packet | 状态                 |
| ------ | -------------------- |
| pkt0   | ✅ 已交给 upper layer |
| pkt1   | ✅ 已交给 upper layer |
| pkt2   | ❌ 尚未收到           |
| pkt3   | 📦 保存在 buffer      |
| pkt4   | 📦 保存在 buffer      |
| pkt5   | 📦 保存在 buffer      |

这里你可能会有一个疑问。

**既然 pkt3 已经正确收到了，为什么不能直接交给 upper layer？**

因为我们现在设计的 reliable data transfer protocol 需要保证数据按照原本的顺序交付。

假设原本发送的是一句话。

| Packet | Data       |
| ------ | ---------- |
| pkt0   | I          |
| pkt1   | want       |
| pkt2   | to         |
| pkt3   | learn      |
| pkt4   | computer   |
| pkt5   | networking |

如果收到什么就直接交给 upper layer，那么 upper layer 可能会得到：

> I want learn computer networking to

原本的数据顺序就被破坏了。

因此，receiver 可以先接收这些 out-of-order packets，但是必须等到缺少的 packet 到达后，才能按照正确顺序交给 upper layer。

当 pkt2 终于到达时，receiver 就可以一次性交付：

```
pkt2 → pkt3 → pkt4 → pkt5
```

所以，这里我们需要区分两个动作。

| 动作    | 含义                                      |
| ------- | ----------------------------------------- |
| Receive | Receiver 成功收到 packet                  |
| Deliver | Receiver 将 packet 的数据交给 upper layer |

在 SR 中，**一个 packet 可以已经被 received，但是还没有被 delivered。**

这是理解 SR 非常重要的一点。

------

**3. 第二个改变：Receiver 必须使用 Individual ACK**

现在 receiver 已经能够保存 out-of-order packets 了。

但是还有一个问题。

**Sender 怎么知道哪些 packets 已经被 receiver 保存了？**

回忆一下，GBN 使用的是 Cumulative ACK。

假设 receiver 返回 ACK5，它代表：

> pkt5 以及它之前的所有 packets 都已经正确收到了。

但是现在我们的情况是：

```
pkt0  pkt1  pkt2  pkt3  pkt4  pkt5
 ✅    ✅    ❌    ✅    ✅    ✅
```

如果 receiver 按照 GBN 的规则返回 ACK5，那么 sender 就会误以为 pkt2 也已经成功到达了。

如果 receiver 一直返回 ACK1，那么 sender 又无法知道 pkt3、pkt4 和 pkt5 是否已经成功到达。

因此，我们必须改变 ACK 的含义。

SR 使用 **Individual ACK**。

每一个 ACK 只负责确认对应的那个 packet。

| ACK  | GBN 中的含义   | SR 中的含义 |
| ---- | -------------- | ----------- |
| ACK0 | pkt0 已收到    | pkt0 已收到 |
| ACK1 | pkt0～1 已收到 | pkt1 已收到 |
| ACK3 | pkt0～3 已收到 | pkt3 已收到 |
| ACK4 | pkt0～4 已收到 | pkt4 已收到 |
| ACK5 | pkt0～5 已收到 | pkt5 已收到 |

现在，当 receiver 收到 pkt3，即使 pkt2 还没有到达，它仍然可以放心地返回 ACK3。

因此，整个接收过程变成：

| 收到的 Packet | Receiver 的行为 | 返回 |
| ------------- | --------------- | ---- |
| pkt0          | Deliver         | ACK0 |
| pkt1          | Deliver         | ACK1 |
| pkt2          | ❌ 丢失          | —    |
| pkt3          | Buffer          | ACK3 |
| pkt4          | Buffer          | ACK4 |
| pkt5          | Buffer          | ACK5 |

假设这些 ACK 都成功返回，那么 sender 就会知道：

| Packet | Sender 记录的状态 |
| ------ | ----------------- |
| pkt0   | ✅ ACKed           |
| pkt1   | ✅ ACKed           |
| pkt2   | ⏳ Not ACKed       |
| pkt3   | ✅ ACKed           |
| pkt4   | ✅ ACKed           |
| pkt5   | ✅ ACKed           |

现在 sender 已经能够分辨哪些 packets 得到了确认，哪些还没有。

但是还有一个问题需要解决。

Sender 应该在什么时候重新发送 pkt2？

------

**4. 第三个改变：每个 Packet 都需要独立的 Timer**

回忆一下 GBN。

GBN 只需要一个 timer，负责最早发送但尚未被 ACK 的 packet。

当 timer 发生 timeout，sender 就重新发送所有已经发送但尚未被 ACK 的 packets。

但是在 SR 中，每一个 packet 的确认状态都是独立的。

例如：

| Packet | ACK 状态    | Timer   |
| ------ | ----------- | ------- |
| pkt0   | ✅ ACKed     | Stopped |
| pkt1   | ✅ ACKed     | Stopped |
| pkt2   | ⏳ Not ACKed | Running |
| pkt3   | ✅ ACKed     | Stopped |
| pkt4   | ✅ ACKed     | Stopped |
| pkt5   | ✅ ACKed     | Stopped |

我们希望只有 pkt2 发生 timeout 时，才重新发送 pkt2。

因此，SR 在逻辑上为每个尚未被 ACK 的 packet 维护一个独立的 timer。

整个过程如下。

1. Sender 发送一个 packet，同时启动对应的 timer。
2. 如果收到对应的 ACK，就停止该 timer。
3. 如果某个 timer 发生 timeout，就只重新发送对应的 packet，并重新启动它的 timer。

所以在我们的例子中，当 pkt2 发生 timeout 时：

**GBN 需要重新发送：**

```
pkt2  pkt3  pkt4  pkt5
```

**SR 只需要重新发送：**

```
pkt2
```

当然，timeout 并不一定代表 packet 真的丢失了，也有可能是对应的 ACK 丢失了。这个情况我们稍后会讨论。

到这里，其实你已经理解 SR 最核心的设计了。

为了实现有选择性的 retransmission，我们引入了三个改变。

| 改变                        | 为什么需要？                                    |
| --------------------------- | ----------------------------------------------- |
| Buffer out-of-order packets | 避免丢弃已经成功到达的 packets                  |
| Individual ACK              | 让 sender 知道具体哪些 packets 已经到达         |
| Individual Timer            | 让 sender 可以独立判断哪些 packets 需要重新发送 |

接下来，我们再看看这些机制如何与 Sliding Window 配合。

------

**5. SR Sender Window**

对应书中的 Figure 3.23 和 Figure 3.24。

SR 仍然保留了上一节学习的 Sliding Window 机制，用来限制 sender 可以发送的范围。

我们继续使用 window size `N = 4`。

为了方便观察，下面使用这些符号。

- 🟩 已经收到 ACK
- 🟨 已经发送，正在等待 ACK
- ⬜ 可以发送，但尚未发送
- ⬛ 暂时不能发送

粗体数字代表当前 window 内的 sequence numbers。

**Step 1：初始状态**

| Sequence number | **0** | **1** | **2** | **3** | 4    | 5    | 6    | 7    |
| --------------- | ----- | ----- | ----- | ----- | ---- | ---- | ---- | ---- |
| 状态            | ⬜     | ⬜     | ⬜     | ⬜     | ⬛    | ⬛    | ⬛    | ⬛    |

此时：

```
send_base = 0
nextseqnum = 0
```

这里的两个变量与 GBN 很相似。

- `send_base`：当前 sender window 的左边界，指向最早尚未被 ACK 的 sequence number。
- `nextseqnum`：下一个准备发送的新 packet 的 sequence number。

Sender 当前可以发送 pkt0～pkt3。

**Step 2：Sender 连续发送 4 个 packets**

| Sequence number | **0** | **1** | **2** | **3** | 4    | 5    | 6    | 7    |
| --------------- | ----- | ----- | ----- | ----- | ---- | ---- | ---- | ---- |
| 状态            | 🟨     | 🟨     | 🟨     | 🟨     | ⬛    | ⬛    | ⬛    | ⬛    |

```
send_base = 0
nextseqnum = 4
```

Window 已经满了。

此时 sender 必须等待 ACK，才能继续发送新的 packets。

假设 pkt2 在传输过程中丢失了。

**Step 3：Sender 收到 ACK0**

| Sequence number | 0    | **1** | **2** | **3** | **4** | 5    | 6    | 7    |
| --------------- | ---- | ----- | ----- | ----- | ----- | ---- | ---- | ---- |
| 状态            | 🟩    | 🟨     | 🟨     | 🟨     | ⬜     | ⬛    | ⬛    | ⬛    |

```
send_base = 1
nextseqnum = 4
```

由于 pkt0 已经被 ACK，window 可以向右移动一个位置。

现在 sender 可以发送 pkt4。

**Step 4：Sender 收到 ACK1，并继续发送 pkt4 和 pkt5**

| Sequence number | 0    | 1    | **2** | **3** | **4** | **5** | 6    | 7    |
| --------------- | ---- | ---- | ----- | ----- | ----- | ----- | ---- | ---- |
| 状态            | 🟩    | 🟩    | 🟨     | 🟨     | 🟨     | 🟨     | ⬛    | ⬛    |

```
send_base = 2
nextseqnum = 6
```

到目前为止，整个过程与 GBN 非常相似。

接下来才是关键。

**Step 5：Sender 收到 ACK3、ACK4 和 ACK5**

由于 pkt2 丢失了，sender 没有收到 ACK2。

但是其他 packets 都成功到达了 receiver。

| Sequence number | 0    | 1    | **2** | **3** | **4** | **5** | 6    | 7    |
| --------------- | ---- | ---- | ----- | ----- | ----- | ----- | ---- | ---- |
| 状态            | 🟩    | 🟩    | 🟨     | 🟩     | 🟩     | 🟩     | ⬛    | ⬛    |

```
send_base = 2
nextseqnum = 6
```

注意这个地方。

虽然 sender 已经收到了 ACK3、ACK4 和 ACK5，但是 window 仍然没有移动。

为什么？

因为 window 最左边的 pkt2 还没有被 ACK。

SR 会记录 pkt3、pkt4、pkt5 已经被 ACK，但是 `send_base` 仍然必须停留在 2。

你可能会问：

> 现在只剩下一个 packet 没有被 ACK，为什么不能继续发送 pkt6？

因为 window size 限制的是 sender 当前可以使用的连续 sequence number 范围。

当前 window 是：

```
[2, 3, 4, 5]
```

pkt6 仍然在 window 外面。

而且此时 receiver 也可能正在等待 pkt2，它的 buffer 已经保存了 pkt3、pkt4 和 pkt5。如果 sender 可以无限制地继续发送，那么 receiver 就需要无限大的 buffer。

因此，前面的缺口必须先被填补，window 才能继续向前移动。

**Step 6：pkt2 发生 timeout**

Sender 只重新发送 pkt2。

Receiver 成功收到 pkt2 后，返回 ACK2。

此时 sender 的记录变成：

| Sequence number | 0    | 1    | 2    | 3    | 4    | 5    | **6** | **7** | **8** | **9** |
| --------------- | ---- | ---- | ---- | ---- | ---- | ---- | ----- | ----- | ----- | ----- |
| 状态            | 🟩    | 🟩    | 🟩    | 🟩    | 🟩    | 🟩    | ⬜     | ⬜     | ⬜     | ⬜     |

```
send_base = 6
nextseqnum = 6
```

为什么 `send_base` 直接从 2 跳到了 6？

因为 pkt3、pkt4、pkt5 早就已经被 ACK 了，只是之前一直被 pkt2 卡住。

现在 pkt2 也被 ACK 了，sender 就可以直接跳过所有连续已经被 ACK 的 packets。

这就是 SR Sender Window 的移动规则。

> 每次收到 ACK 时，先记录对应的 packet 已经被 ACK。如果 window 最左边的 packet 已经被 ACK，就将 window 向右移动，直到遇到第一个尚未被 ACK 的 sequence number。

------

**6. SR Receiver Window**

对应书中的 Figure 3.23 和 Figure 3.25。

![CleanShot 2026-12-31 at 5.29.56 PM](./assets/CleanShot%202026-12-31%20at%205.29.56%20PM.png)

在上一节的 GBN 中，receiver 非常简单。

它只需要记录一个变量：

```
expectedseqnum
```

因为它只接受下一个期望收到的 packet，其他 out-of-order packets 全部丢弃。

但是现在 SR 允许 receiver 保存 out-of-order packets。

那么就出现了一个新的问题。

**Receiver 应该接受多远以后的 packet？**

假设 receiver 正在等待 pkt2。

如果收到了 pkt3，可以保存。

如果收到了 pkt4，也可以保存。

但是如果收到了 pkt100000 呢？

难道也要为它准备 buffer 吗？

显然，我们需要限制 receiver 可以接受的范围。

因此，SR receiver 也拥有自己的 window。

它的左边界叫作 `rcv_base`，代表当前等待按顺序交付的第一个 sequence number。

假设 `N = 4`。

**Step 1：初始状态**

| Sequence number | **0** | **1** | **2** | **3** | 4    | 5    | 6    | 7    |
| --------------- | ----- | ----- | ----- | ----- | ---- | ---- | ---- | ---- |
| 状态            | ⬜     | ⬜     | ⬜     | ⬜     | ⬛    | ⬛    | ⬛    | ⬛    |

```
rcv_base = 0
```

Receiver 当前可以接受 pkt0～pkt3。

**Step 2：收到 pkt0 和 pkt1**

Receiver 将它们交给 upper layer，并分别返回 ACK0 和 ACK1。

| Sequence number | 0    | 1    | **2** | **3** | **4** | **5** | 6    | 7    |
| --------------- | ---- | ---- | ----- | ----- | ----- | ----- | ---- | ---- |
| 状态            | ✅    | ✅    | ⬜     | ⬜     | ⬜     | ⬜     | ⬛    | ⬛    |

```
rcv_base = 2
```

现在 receiver 可以接受 pkt2～pkt5。

**Step 3：pkt2 丢失，但是收到 pkt3、pkt4 和 pkt5**

| Sequence number | 0    | 1    | **2** | **3** | **4** | **5** | 6    | 7    |
| --------------- | ---- | ---- | ----- | ----- | ----- | ----- | ---- | ---- |
| 状态            | ✅    | ✅    | ❌     | 📦     | 📦     | 📦     | ⬛    | ⬛    |

```
rcv_base = 2
```

Receiver 分别返回 ACK3、ACK4 和 ACK5，并把这三个 packets 保存到 buffer 中。

但是 receiver window 不会移动。

因为 pkt2 还没有到达，receiver 无法将后面的数据按顺序交给 upper layer。

**Step 4：重新发送的 pkt2 到达**

现在 receiver 已经拥有：

```
pkt2  pkt3  pkt4  pkt5
```

它就可以一次性按照顺序将这四个 packets 的数据交给 upper layer，并返回 ACK2。

Receiver window 随之移动。

| Sequence number | 0    | 1    | 2    | 3    | 4    | 5    | **6** | **7** | **8** | **9** |
| --------------- | ---- | ---- | ---- | ---- | ---- | ---- | ----- | ----- | ----- | ----- |
| 状态            | ✅    | ✅    | ✅    | ✅    | ✅    | ✅    | ⬜     | ⬜     | ⬜     | ⬜     |

```
rcv_base = 6
```

你会发现，sender window 和 receiver window 的移动逻辑非常相似，但是它们等待的东西不同。

|                          | Sender Window           | Receiver Window               |
| ------------------------ | ----------------------- | ----------------------------- |
| 左边界                   | `send_base`             | `rcv_base`                    |
| 等待什么？               | ACK                     | Packet                        |
| 什么时候移动？           | 左边界的 packet 被 ACK  | 左边界的 packet 被正确收到    |
| 可以一次移动多个位置吗？ | 可以                    | 可以                          |
| 需要记录什么？           | 哪些 packets 已经被 ACK | 哪些 packets 已经被收到和保存 |

------

**7. 完整的 SR 传输过程**

对应书中的 **Figure 3.26 — SR operation，Page 194**。

现在我们已经理解了每个机制，可以把它们全部组合起来了。

假设 window size 为 4，pkt2 在传输过程中丢失。

![CleanShot 2026-12-31 at 5.32.51 PM](./assets/CleanShot%202026-12-31%20at%205.32.51%20PM.png)

为了方便阅读，这张图简化了 packets 和 ACK 在网络中同时传输的时间关系。实际 sender 可以连续发送多个 packets，无须等待每一个 ACK 返回。

整个过程中，最值得注意的是：

- pkt3、pkt4、pkt5 都只发送了一次。
- Receiver 收到它们时立即返回对应的 ACK。
- Receiver 暂时保存它们，等待 pkt2。
- Sender 只重新发送 pkt2。
- pkt2 到达后，receiver 一次性交付四个 packets。

这就是 SR 如何减少不必要的 retransmissions。

------

**8. 如果丢失的是 ACK 呢？**

这是书中 Page 195 特别强调的一个问题。

到目前为止，我们一直假设 pkt2 丢失了。

现在我们改变一下情况。

假设所有 packets 都成功到达，但是 ACK2 在返回的过程中丢失了。

| Packet | Receiver   | ACK 返回 Sender |
| ------ | ---------- | --------------- |
| pkt0   | ✅ Received | ✅ ACK0          |
| pkt1   | ✅ Received | ✅ ACK1          |
| pkt2   | ✅ Received | ❌ ACK2 lost     |
| pkt3   | ✅ Received | ✅ ACK3          |
| pkt4   | ✅ Received | ✅ ACK4          |
| pkt5   | ✅ Received | ✅ ACK5          |

此时，从 receiver 的角度来看，所有 packets 都已经成功收到，并且交给了 upper layer。

因此：

```
rcv_base = 6
```

但是从 sender 的角度来看，它仍然没有收到 ACK2。

因此：

```
send_base = 2
```

现在两个 window 的位置完全不同。

*Sender 的视角*

| Sequence number | 0    | 1    | **2** | **3** | **4** | **5** | 6    | 7    | 8    | 9    |
| --------------- | ---- | ---- | ----- | ----- | ----- | ----- | ---- | ---- | ---- | ---- |
| 状态            | 🟩    | 🟩    | 🟨     | 🟩     | 🟩     | 🟩     | ⬛    | ⬛    | ⬛    | ⬛    |

*Receiver 的视角*

| Sequence number | 0    | 1    | 2    | 3    | 4    | 5    | **6** | **7** | **8** | **9** |
| --------------- | ---- | ---- | ---- | ---- | ---- | ---- | ----- | ----- | ----- | ----- |
| 状态            | ✅    | ✅    | ✅    | ✅    | ✅    | ✅    | ⬜     | ⬜     | ⬜     | ⬜     |

这就是书中想要强调的一个重要概念。

**Sender 和 receiver 对于哪些 packets 已经成功到达，可能拥有不同的认知。**

Receiver 知道自己已经收到 pkt2。

但是 sender 并不知道，因为 ACK2 丢失了。

那么接下来会发生什么？

当 pkt2 的 timer 发生 timeout 时，sender 会重新发送 pkt2。

然而，对于 receiver 来说，pkt2 已经在它当前的 window 之外了。

```
Current receiver window = [6, 7, 8, 9]
```

Receiver 应该怎么处理这个重复的 pkt2？

**能不能直接忽略它？**

假设 receiver 直接忽略。

那么整个过程就会变成：

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: pkt2
    R--xS: ACK2 lost

    Note over S: Timeout
    S->>R: Retransmit pkt2
    Note over R: Ignore duplicate pkt2

    Note over S: Timeout again
    S->>R: Retransmit pkt2
    Note over R: Ignore duplicate pkt2

    Note over S: Timeout again
    S->>R: Retransmit pkt2

```

Sender 永远收不到 ACK2。

它的 window 永远无法向前移动。

因此，即使 receiver 之前已经收到并交付了 pkt2，它仍然需要再次返回 ACK2。

这个动作叫作 **Reacknowledgment**。

```mermaid

sequenceDiagram
    participant S as Sender
    participant R as Receiver

    S->>R: pkt2
    R--xS: ACK2 lost

    Note over S: Timeout
    S->>R: Retransmit pkt2

    Note over R: Already delivered
    R-->>S: ACK2 again

    Note over S: Window moves forward

```

注意，receiver 只需要再次发送 ACK2，不可以再次将 pkt2 的数据交给 upper layer，否则 upper layer 就会收到重复的数据。

------

**9. SR Receiver 的三种处理规则**

现在我们已经知道为什么需要这些规则，就可以理解书中 Figure 3.25 的正式描述了。

假设：

```
rcv_base = 6
N = 4
```

那么我们可以将 sequence numbers 分成三个区域。

| 区域            | Sequence numbers  | 处理方式             |
| --------------- | ----------------- | -------------------- |
| Previous Window | 2、3、4、5        | 再次发送对应的 ACK   |
| Current Window  | 6、7、8、9        | 接收并发送对应的 ACK |
| 其他范围        | 例如 0、1、10、11 | Ignore               |

这里暂时假设 sequence numbers 还没有循环使用。

**Case 1：Packet 在 Current Window 内**

书中的数学表达为：

\[ [rcv\_base,\ rcv\_base+N-1] \]

代入我们的例子：

\[ [6,\ 6+4-1]=[6,9] \]

如果收到的是正确的 pkt6、pkt7、pkt8 或 pkt9：

- 返回对应的 ACK。
- 如果之前没有收到过，就保存该 packet。
- 如果它正好是 `rcv_base`，就将所有从这里开始连续收到的 packets 按顺序交给 upper layer，并移动 window。

例如，现在收到 pkt8，就先保存并返回 ACK8。

**Case 2：Packet 在 Previous Window 内**

书中的数学表达为：

\[ [rcv\_base-N,\ rcv\_base-1] \]

代入我们的例子：

\[ [6-4,\ 6-1]=[2,5] \]

如果收到的是 pkt2、pkt3、pkt4 或 pkt5，就再次返回对应的 ACK。

因为很可能是之前的 ACK 丢失了，导致 sender 重新发送。

这些 packets 已经交付过了，所以不需要再次交付。

至于为什么只需要往前考虑 `N` 个位置，是因为 sender window 最多只有 `N` 个位置。在正常的 SR 运作下，receiver 即使已经收完 sender 当前整个 window 的 packets，而 sender 一个 ACK 都没收到，两者的左边界最多也就相差 `N`。

**Case 3：其他情况**

直接 Ignore。

例如，当前 receiver window 是 `[6,9]`，却收到了 pkt12，它就不属于当前能够接受的范围。

------

**10. 最后一个问题：Packet Reordering**

在这一节的最后，作者重新审视了我们从 3.4 开始一直使用的一个假设。

之前我们设计 reliable data transfer protocols 时，假设 underlying channel 可以：

- Corrupt packets
- Lose packets

但是我们一直假设 channel 本身不会改变 packets 的传输顺序。

你可能会觉得奇怪。

前面不是一直在讨论 out-of-order packets 吗？

这里其实存在两种不同的情况。

*情况一：Packet Loss*

Sender 发送：

```
0 → 1 → 2 → 3 → 4
```

Receiver 收到：

```
0 → 1 → 3 → 4
```

pkt2 丢失，因此 pkt3 和 pkt4 提前出现在 receiver 正在等待的位置之后。

其他成功到达的 packets 之间，原本的顺序并没有改变。

*情况二：Packet Reordering*

Sender 发送：

```
0 → 1 → 2 → 3 → 4
```

Receiver 收到：

```
0 → 1 → 3 → 4 → 2
```

这次没有任何 packet 丢失。

只是 pkt2 在 network 中经历了更长的 delay，导致后面发送的 packets 反而先到达。

这就是 Packet Reordering。

在真实的 network 中，这种情况是可能发生的。

对于 SR 来说，普通的 Packet Reordering 并不难处理，因为 receiver 本来就支持 buffering out-of-order packets。

但是它会引出另一个更麻烦的问题。

**如果旧的 Packet 在很久之后才出现呢？**

还记得之前学习过的 sequence number 吗？

由于 packet header 中用来保存 sequence number 的 bits 是有限的，因此 sequence numbers 最终需要重复使用。

假设我们使用 3 bits 表示 sequence number。

那么一共有：

\[ 2^3=8 \]

个不同的 sequence numbers。

它们会循环使用。

```
0 → 1 → 2 → 3 → 4 → 5 → 6 → 7
↑                           ↓
0 ←─────────────────────────┘
```

假设第一轮发送的 pkt0 因为某些原因，在 network 中停留了很长时间。

Sender 因为 timeout，重新发送了 pkt0，而重新发送的副本成功到达了。

之后传输正常进行，直到 sequence number 再次循环到 0。

此时，之前那个迟迟没有到达的旧 pkt0 突然出现了。

Receiver 就可能面临一个问题：

> 这个 pkt0 到底是上一轮的旧数据，还是这一轮的新数据？

因为它们拥有相同的 sequence number。

书中提到，实际解决这个问题的一种方法是引入 **Maximum Packet Lifetime** 的概念。

假设一个 packet 在 network 中最多只能存活一定的时间。

那么在重新使用某个 sequence number 之前，就需要确保之前使用该 sequence number 的旧 packets 已经不可能继续存在于 network 中。

这样才能避免旧数据被误认为新数据。

------

**11. GBN vs. SR**

现在我们已经学完了两种 Pipelined Reliable Data Transfer Protocols，可以完整地比较它们了。

| 特性                          | Go-Back-N (GBN)                  | Selective Repeat (SR)                  |
| ----------------------------- | -------------------------------- | -------------------------------------- |
| Pipelining                    | 支持                             | 支持                                   |
| Sender window size            | N                                | N                                      |
| Receiver window size          | 1                                | N                                      |
| ACK                           | Cumulative ACK                   | Individual ACK                         |
| Timer                         | 一个                             | 每个 outstanding packet 一个逻辑 timer |
| Out-of-order packets          | 丢弃                             | 保存在 buffer                          |
| Timeout                       | 重新发送所有 outstanding packets | 只重新发送对应的 packet                |
| Receiver memory requirement   | 较低                             | 较高                                   |
| 实现复杂度                    | 较低                             | 较高                                   |
| 出现 packet loss 时的传输效率 | 通常较低                         | 通常较高                               |

SR 通过增加 sender 和 receiver 需要维护的状态，以及 receiver 所需的 buffer 空间，减少了不必要的 retransmissions。

这也是一个很典型的设计取舍（Trade-off）。

------

**12. 回顾整个 3.4 的发展过程**

从 3.4.1 一路学到这里，其实我们一直在尝试解决同一个问题。

**如何在一个不可靠的 channel 上实现可靠的数据传输？**

每当我们发现现有设计存在一个问题，就引入一个新的机制来解决它。

| Protocol   | 遇到的问题                           | 引入的解决机制                           |
| ---------- | ------------------------------------ | ---------------------------------------- |
| rdt1.0     | 假设 channel 完全可靠                | 基本的发送与接收                         |
| rdt2.0     | Packet 可能发生 bit errors           | Checksum、ACK、NAK                       |
| rdt2.1     | ACK 和 NAK 也可能损坏                | Sequence number                          |
| rdt2.2     | 希望只使用 ACK                       | Duplicate ACK                            |
| rdt3.0     | Packet 和 ACK 可能丢失               | Timer、Timeout、Retransmission           |
| Pipelining | Stop-and-Wait 效率太低               | 同时发送多个 packets                     |
| GBN        | 如何管理多个 outstanding packets     | Sliding Window、Cumulative ACK           |
| SR         | GBN 产生大量不必要的 retransmissions | Individual ACK、Individual Timer、Buffer |

如果你想记住 GBN 和 SR 的本质区别，可以回到最开始听写文章的例子。

**GBN：**

> 第三个单词我没有听清楚，你从第三个单词开始重新念吧。

**SR：**

> 第三个单词我没有听清楚，但是后面的我都已经记下来了。你只需要重新念第三个单词就可以了。

而这一整节所学习的 Individual ACK、Timer、Buffer 和 Receiver Window，都是为了让第二种做法能够真正实现。
