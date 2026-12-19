# 2 Application Layer

## 2.0 Chapter Overview

这一部分主要介绍为什么 Network Application 如此重要、为什么作者选择从 Application Layer 开始讲解 Computer Networking，以及整个 Chapter 2 将会学习什么。

### 2.0.1 为什么我们需要 Computer Network？

作者开头使用了一个法语词语 **raisons d’être**，意思是「存在的理由」。

作者想表达的是：

**Network Applications 是 Computer Network 存在的理由。**

想象一下，如果世界上没有以下功能：

- 发送 Email
- 浏览 Website
- 使用 WhatsApp 聊天
- 观看 YouTube 和 Netflix
- 玩 Online Games
- 进行 Online Payment

那么，我们为什么需要建立如此庞大的 Internet Infrastructure？

Router、Switch、Optical Fiber 和各种 Network Protocol 的存在，最终都是为了支持这些 Network Applications。

<img src="./assets/CleanShot%202026-12-05%20at%206.46.10%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.46.10 PM@2x" style="zoom:50%;" />

换句话说，用户真正需要的并不是 Router 或 TCP，而是它们所支持的功能和服务。

### 2.0.2 Network Applications 的发展

作者介绍了不同时代出现的 Network Applications，以说明 Internet 的发展是由各种有用的 Application 推动的。

<img src="./assets/CleanShot%202026-12-05%20at%206.46.38%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.46.38 PM@2x" style="zoom:50%;" />

作者还提到了一个词：**Killer Application**。

它指的是一个非常有吸引力、非常有用，甚至能够推动某项技术被广泛采用的 Application。例如，1990s 的 World Wide Web 就是 Internet 的 Killer Application。

作者并不是要求你记住这些历史，而是希望你理解：Network Applications 不断创新，是推动 Internet 发展的重要动力。

### 2.0.3 为什么从 Application Layer 开始学习？

回顾 Chapter 1 学过的 Internet Five-Layer Model：

<img src="./assets/redrawn/internet-five-layer-stack.png" alt="Internet 的五层架构" style="zoom:50%;" />

作者认为 Application Layer 是最适合初学者开始学习的地方，因为我们已经熟悉很多 Network Applications。

例如，当你使用 Browser 访问 Website 时，你可能会产生以下问题：

- Browser 如何向 Web Server 请求网页？
- Browser 和 Web Server 遵守什么通信规则？
- Web Server 如何返回数据？
- 数据如何通过 Internet 到达 Browser？

前面几个问题涉及 Application Layer，进一步深入就会涉及下面的其他 Layer。

**先理解 Application 需要什么服务，再学习底层如何提供这些服务。**

这就是这本书采用 Top-Down Approach 的原因。

### 2.0.4 Chapter 2 将会学习什么？

作者将这一章的学习内容分为三个主要部分。

**Part 1 — Fundamental Concepts**

学习 Network Application 的基本概念。

| Terminology       | 简单解释                                          |
| ----------------- | ------------------------------------------------- |
| Client            | 主动请求服务的程序                                |
| Server            | 提供服务的程序                                    |
| Process           | 正在运行的程序                                    |
| Transport Service | Transport Layer 提供给 Application 的数据传输服务 |
| Socket Interface  | Application 使用网络通信服务的接口                |

**Part 2 — Real-world Network Applications**

通过实际例子理解 Network Applications 和相关 Protocols 如何运作。

| Section | Topic                   | 学习内容                                    |
| ------- | ----------------------- | ------------------------------------------- |
| 2.2     | Web and HTTP            | Browser 如何与 Web Server 通信              |
| 2.3     | Electronic Mail         | Email 如何发送和接收                        |
| 2.4     | DNS                     | 如何将 Domain Name 转换成 IP Address 等信息 |
| 2.5     | Video Streaming and CDN | YouTube、Netflix 如何传输视频               |

**Part 3 — Network Application Development**

在理解理论之后，作者会介绍如何通过 Socket Programming，使用 Python 开发简单的 Network Application，让不同设备上的程序能够互相通信。

<img src="./assets/CleanShot%202026-12-05%20at%206.47.43%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.47.43 PM@2x" style="zoom:50%;" />

最终，你不仅会理解别人开发的 Network Application 是如何工作的，也会学习如何自己开发一个。

### 2.0.5 What is the author trying to say?

作者主要想传达三个思想：

- **Purpose：** Computer Network 的最终目的是支持 Network Applications。
- **Motivation：** 有用的 Network Applications 是推动 Internet 成功与发展的重要原因。
- **Learning Approach：** 从熟悉的 Application Layer 开始学习，更容易理解底层 Network Protocols 的设计目的。

你只需要记住：

**Network Applications are the reason why computer networks exist.**

## 2.1 Principles of Network Applications

**1. What is this section about?**

这一部分主要介绍 **Network Application 是如何被开发出来的，以及它的 Software 应该运行在哪里。**

作者希望你从一个 Software Developer 的角度思考：

假设你想开发一个类似 WhatsApp、Netflix 或 Google 的 Network Application，你需要做什么？是否需要编写 Router 的 Software？是否需要改变 Internet 的内部结构？

答案是：你主要需要编写运行在不同 End Systems 上、能够通过 Network 相互通信的 Programs。

这就是 Network Application Development 的核心。

**2. What is a Network Application?**

Network Application 是一种通过 Network，让运行在不同 End Systems 上的 Programs 相互交换数据，从而实现特定功能的 Application。

这里先回顾两个概念：

- **End System（Host）**：连接到 Network，并且可以运行 Application 的设备，例如 Laptop、Smartphone 和 Server。
- **Network Core**：由 Routers、Link-layer Switches 和 Communication Links 等组成，主要负责传输数据。

**Example 1: Web Application**

假设你使用 Chrome 访问一个 Website。

<img src="./assets/redrawn/application-layer-http-request-response.png" style="zoom:50%;" alt="Browser 向 Web Server 发送 HTTP Request，Server 返回 HTTP Response" />

实际上，有两个不同的 Programs 正在运行：

| Program             | 运行在哪里    | 负责什么                    |
| ------------------- | ------------- | --------------------------- |
| Web Browser Program | 你的 Computer | 发送 Request、显示 Web Page |
| Web Server Program  | Server Host   | 接收 Request、返回 Web Page |

这两个 Programs 通过 Internet 相互通信，共同实现了 Web Application。

**Example 2: Netflix**

同样的道理，Netflix 也涉及不同的 Programs。

<img src="./assets/CleanShot%202026-12-05%20at%206.55.05%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.55.05 PM@2x" style="zoom:50%;" />

手机上的 Netflix App 负责提供操作界面和播放视频，而 Netflix Server Program 负责处理 Request、提供 Video Data。

所以，一个 Network Application 并不一定只是一个 Program，而是可以由多个运行在不同 End Systems 上的 Programs 共同组成。

**3. Do we need to program Routers and Switches?**

这是作者在这一部分最想强调的概念。

假设你要开发一个新的 Messaging Application，你可能会认为自己需要编写：

- Smartphone Software
- Server Software
- Router Software
- Switch Software

实际上，你不需要为了开发这个 Application 而修改 Network Core 的 Software。

因为 Internet 已经提供了传输数据的基础设施。

<img src="./assets/CleanShot%202026-12-05%20at%206.55.23%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.55.23 PM@2x" style="zoom:50%;" />

课本第 75 页的 **Figure 2.1** 就是在说明这种设计。

<img src="./assets/CleanShot%202026-12-05%20at%206.56.01%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.56.01 PM@2x" style="zoom:50%;" />

Application Programs 运行在 End Systems 的 Application Layer，而传统 Network Core Devices 主要在较低的 Layers 工作。

| Device            | 最高 Layer（基本模型） |
| ----------------- | ---------------------- |
| End System        | Application Layer      |
| Router            | Network Layer          |
| Link-layer Switch | Link Layer             |

例如，当你通过 WhatsApp 发送一条 Message 时，中间的 Routers 不需要理解这条 Message 的业务含义，也不需要安装 WhatsApp。它们主要负责将 Packets 转发到目的地。

**Application 负责实现业务功能，Network 负责提供通信服务。**

**4. What is the author trying to say?**

作者想强调 Internet 的一个非常重要的设计优势：

**将 Application Software 与 Network Core 分离，可以让 Network Applications 更容易被开发和部署。**

假设 Internet 不是这样设计的，每次有人开发一个新的 Application，都必须更新全世界的 Routers 和 Switches，那么开发和发布一个 Application 就会非常困难。

但现在，Developer 可以直接利用现有的 Internet Infrastructure，使用 Java、C 或 Python 等 Programming Languages 开发新的 Network Application，而不需要修改 Internet 的内部结构。

以 Spring Boot Web Application 为例：

<img src="./assets/CleanShot%202026-12-05%20at%206.56.39%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.56.39 PM@2x" style="zoom:50%;" />

你只需要开发 Frontend 和 Backend，让它们通过 Internet 通信，而不需要为中间的 Routers 编写新的 Software。

这也是为什么 Internet 上能够快速出现大量不同的 Network Applications。

**5. What should you remember?**

| Key Concept                     | What you should remember                                     |
| ------------------------------- | ------------------------------------------------------------ |
| Network Application             | 由通过 Network 相互通信的 Programs 实现                      |
| Network Application Development | 编写运行在不同 End Systems 上的 Programs                     |
| End System                      | 运行 Application Software 的设备                             |
| Network Core                    | 主要负责数据传输，而不是 Application Logic                   |
| Design Advantage                | 开发新的 Application 不需要修改 Network Core，因此可以快速开发和部署 |

**One-sentence summary**

> The core of network application development is writing programs that run on different end systems and communicate with each other over the network.

简单来说，开发 Network Application 的本质，就是**让不同设备上的 Programs 利用现有的 Network 进行通信，从而共同实现某种功能。**

### 2.1.1 Network Application Architectures

**1. What is this section about?**

这一节主要介绍：**当我们开发一个 Network Application 时，应该如何组织不同设备上的程序，以及这些程序应该如何互相通信。**

假设你想开发一个 File Sharing Application，让不同用户能够通过 Internet 分享文件。

在开始写代码之前，你需要考虑：

- 用户应该从哪里获取文件？
- 是否需要一个中央 Server？
- 用户之间是否可以直接交换文件？
- 当用户数量越来越多时，系统应该如何处理？

这些都是 Network Application Architecture 需要解决的问题。

作者介绍了两种主要的 Architecture：

- Client-Server Architecture
- Peer-to-Peer (P2P) Architecture

**2. Application Architecture vs. Network Architecture**

在介绍这两种 Architecture 之前，作者特别强调不要混淆这两个概念。

<img src="./assets/CleanShot%202026-12-05%20at%207.16.05%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.16.05 PM@2x" style="zoom:50%;" />

|                        | Network Architecture             | Application Architecture                        |
| ---------------------- | -------------------------------- | ----------------------------------------------- |
| 含义                   | 网络本身如何组织及提供服务       | Application 如何组织不同 End Systems 之间的通信 |
| 由谁决定               | 已有的网络设计与标准             | Application Developer                           |
| 例子                   | Five-Layer Internet Architecture | Client-Server、P2P                              |
| 开发者是否需要重新设计 | 通常不需要                       | 需要                                            |

简单来说，Internet 已经为你提供了数据传输的基础设施。作为 Application Developer，你不需要重新设计 Internet，而是需要决定你的 Application **如何利用 Internet 进行通信**。

**3. Client-Server Architecture**

**3.1 什么是 Client 和 Server？**

- **Client**：向其他程序请求服务或数据的一方。
- **Server**：接收 Request、处理 Request，并提供服务或数据的一方。

例如，当你使用 Browser 访问一个网站时，Browser 就是 Client，提供网站内容的 Web Server 就是 Server。

**3.2 如何运作？**

<img src="./assets/CleanShot%202026-12-05%20at%207.16.24%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.16.24 PM@2x" style="zoom:50%;" />

假设你使用一个购物网站：

1. Client 向 Server 发送 Request，要求获取商品资料。
2. Server 接收并处理 Request。
3. Server 将商品资料返回给 Client。
4. Client 显示商品资料。

**3.3 主要特征**

| 特征                                     | 解释                                   |
| ---------------------------------------- | -------------------------------------- |
| Always-on Server                         | Server 持续运行，随时准备提供服务      |
| Fixed, well-known IP Address             | Client 有一个已知的地址可以联系 Server |
| Centralized                              | 服务主要由 Server 提供                 |
| No direct Client-to-Client communication | Client 之间不直接通信                  |

常见例子包括 Web、E-mail、Video Streaming 和 Social Media。

**3.4 如果 Client 太多怎么办？**

假设一个 Server 无法处理数百万个用户的 Request，那么服务提供商就可以使用大量 Server 共同提供服务。

**Data Center** 是一个容纳大量 Server 和网络设备的设施。

<img src="./assets/CleanShot%202026-12-05%20at%207.16.45%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.16.45 PM@2x" style="zoom:50%;" />

例如，Google、Netflix 和 Amazon 都可以通过大量 Server 为用户提供服务。

不过，维护 Data Center 需要承担硬件、电力、维护以及 Bandwidth 等成本。

**4. Peer-to-Peer (P2P) Architecture**

**4.1 什么是 Peer？**

**Peer** 是参与 Application 的用户设备，它既可以向其他设备请求资源，也可以向其他设备提供资源。

在 P2P Architecture 中，Application 很少依赖或者完全不依赖 Dedicated Server，主要由 Peer 之间直接通信。

**4.2 如何运作？**

<img src="./assets/CleanShot%202026-12-05%20at%207.17.11%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.17.11 PM@2x" style="zoom:50%;" />

作者使用 BitTorrent 作为例子。

假设你想下载一个 1 GB 的文件：

在 Client-Server Architecture 中，你通常从 Server 下载整个文件。

而在 BitTorrent 中，你可以从多个 Peer 下载不同部分的文件，同时将自己已经下载的部分分享给其他 Peer。

<img src="./assets/CleanShot%202026-12-05%20at%207.17.26%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.17.26 PM@2x" style="zoom:50%;" />

因此，你既是服务的使用者，也是服务的提供者。

**4.3 P2P 最大的优势：Self-Scalability**

**Scalability** 指的是当用户数量或工作量增加时，系统扩展处理能力的能力。

**Self-Scalability** 则是指随着新 Peer 加入，系统本身也获得了更多潜在的服务能力。

<img src="./assets/CleanShot%202026-12-05%20at%207.18.01%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.18.01 PM@2x" style="zoom:50%;" />

这就是作者特别强调 P2P Architecture 的原因。

新用户不只是消耗资源，也能够贡献资源。

**4.4 P2P 的缺点**

虽然 P2P 可以减少 Server Infrastructure 和 Bandwidth 成本，但是由于它具有高度 Decentralized 的结构，因此面临三个主要问题：

| 问题        | 原因                                    |
| ----------- | --------------------------------------- |
| Security    | Peer 由不同用户控制，较难统一管理和信任 |
| Performance | 不同 Peer 的网络速度和处理能力不同      |
| Reliability | Peer 可能随时关闭电脑或者断开网络       |

由于这些挑战，作者指出，大多数现代 Network Applications 仍然采用 Client-Server Architecture。

**5. Client-Server vs. P2P Architecture**

以下对应原书 Page 77 的 Figure 2.2，书中的图片主要展示两种 Architecture 在通信对象上的区别。

<img src="./assets/CleanShot%202026-12-05%20at%207.19.09%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.19.09 PM@2x" style="zoom:50%;" />

| 特征                | Client-Server                | P2P                     |
| ------------------- | ---------------------------- | ----------------------- |
| Structure           | Centralized                  | Decentralized           |
| Dedicated Server    | 需要                         | 很少或不需要            |
| 通信方式            | Client 与 Server             | Peer 与 Peer            |
| Always-on           | Server 通常持续在线          | Peer 可以随时上线或下线 |
| Scalability         | 需要主动扩展 Server          | 具有 Self-Scalability   |
| Infrastructure Cost | 通常较高                     | 通常较低                |
| 管理难度            | 相对容易                     | 相对困难                |
| Examples            | Web、E-mail、Video Streaming | BitTorrent              |

**6. What is the author trying to say?**

作者真正想传达的是：**在开发 Network Application 之前，首先应该决定 Application Architecture，而不是直接开始写代码。**

Internet 已经提供了通信的基础设施，但不同设备应该如何分工、谁负责提供服务、谁与谁通信，则是 Application Developer 需要决定的事情。

不同的 Architecture 会直接影响 Application 的 Cost、Scalability、Security、Performance 和 Reliability。

**7. What should you remember?**

- **Application Architecture**：决定 Application 如何组织不同 End Systems 之间的通信。
- **Network Architecture**：为 Application 提供底层的网络服务。
- **Client-Server Architecture**：Client 请求服务，Server 提供服务。
- **P2P Architecture**：Peer 既使用服务，也提供服务。
- **Self-Scalability**：P2P 的重要优势，新 Peer 在增加 Workload 的同时也能增加 Service Capacity。
- 大多数 Network Applications 采用 Client-Server Architecture，因为 P2P 在 Security、Performance 和 Reliability 方面面临更多挑战。

**一句话记忆：Client-Server 是由 Server 为用户提供服务，而 P2P 是由参与的用户设备互相提供服务。**

### 2.1.2 Processes Communicating

**1. 这一节在讲什么？**

在上一节 2.1.1 Network Application Architectures 中，作者介绍了两种常见的 Network Application Architecture：Client-Server Architecture 和 Peer-to-Peer (P2P) Architecture。

这一节，作者进一步提出一个更基本的问题：

**运行在不同电脑上的 Application，究竟是如何通过 Network 互相沟通的？**

为了回答这个问题，作者介绍了四个核心概念：

- Process
- Client and Server Processes
- Socket
- IP Address and Port Number

本节的重点不是研究数据如何经过 Router，而是从 Application Developer 的角度，理解 Application 如何使用 Network 来发送和接收数据。

**2. Process 是什么？**

首先，我们需要区分 Program 和 Process。

| 概念              | 解释                                        |
| ----------------- | ------------------------------------------- |
| Program           | 存储在电脑中，可以被执行的一组指令          |
| Process           | 一个正在运行的 Program                      |
| Host / End System | 运行 Process 的设备，例如电脑、手机、Server |

例如，你编写了一个 Java Program。当它还没有运行时，它只是一个 Program。当你执行它时，Operating System 就会创建一个 Process 来运行它。

<img src="./assets/CleanShot%202026-12-05%20at%207.53.27%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.53.27 PM@2x" style="zoom:50%;" />

作者强调，在 Computer Networking 中，严格来说，真正进行沟通的不是 Program，也不只是两台电脑，而是运行在电脑上的 **Processes**。

**2.1 同一台电脑与不同电脑上的 Process Communication**

<img src="./assets/CleanShot%202026-12-05%20at%207.53.47%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.53.47 PM@2x" style="zoom:50%;" />

这本书主要研究第二种情况，即不同 Host 上的 Processes 如何通过 Network 交换 Messages。

**3. Client and Server Processes**

当两个 Processes 进行沟通时，作者通常将它们分别称为 Client Process 和 Server Process。

| Process        | 定义                                           |
| -------------- | ---------------------------------------------- |
| Client Process | 主动发起 Communication 的 Process              |
| Server Process | 等待其他 Process 发起 Communication 的 Process |

例如，当你使用 Browser 访问一个网站：

<img src="./assets/CleanShot%202026-12-05%20at%207.54.11%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.54.11 PM@2x" style="zoom:50%;" />

Browser 主动向 Web Server 发送 Request，而 Web Server 一直等待 Request 的到来。

**需要注意：** Client 和 Server 的区别不是设备的性能、大小，也不是谁发送数据、谁接收数据，而是谁首先发起 Communication。

因此，Client 和 Server 本质上是 Processes 在一次 Communication Session 中扮演的角色。

**4. Socket 是什么？（本节最重要的概念）**

**4.1 为什么需要 Socket？**

假设你编写了一个 Java Application，希望将一条 Message 发送给另一台电脑上的 Application。

这时，你面临一个问题：

你的 Application 知道自己想发送什么数据，但是它应该如何将数据交给 Network？

难道每个 Application Developer 都需要自己编写 TCP、IP、Packet Forwarding 等功能吗？

显然不需要。因此，Operating System 提供了一个 Software Interface，称为 **Socket**。

Socket 允许 Process 使用底层的 Network Services 来发送和接收数据。

**4.2 作者使用的比喻**

作者将 Process 比喻成一间房子，将 Socket 比喻成房子的门。

<img src="./assets/CleanShot%202026-12-05%20at%207.54.37%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.54.37 PM@2x" style="zoom:50%;" />

当 Process A 想要发送一条 Message：

1. Process A 将 Message 交给自己的 Socket。
2. 底层的 Network Infrastructure 负责传输 Message。
3. Message 到达目的地。
4. Process B 通过自己的 Socket 接收 Message。

Process A 不需要亲自负责整个传输过程，只需要通过 Socket 使用 Network Services。

**4.3 Socket 位于哪一层？**

根据书中的 Figure 2.3（第 79 页），Socket 是 Application Layer 和 Transport Layer 之间的 Interface。

<img src="./assets/CleanShot%202026-12-05%20at%207.55.01%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.55.01 PM@2x" style="zoom:50%;" />

<img src="./assets/CleanShot%202026-12-05%20at%207.55.39%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.55.39 PM@2x" style="zoom:50%;" />

Socket 也被称为 Application 和 Network 之间的 **Application Programming Interface (API)**。

Application Developer 可以控制 Socket 上方的 Application Logic，但对 Socket 下方的 Transport Layer 只有有限的控制，例如选择 TCP 或 UDP，以及配置部分 Transport Layer Parameters。

至于底层如何传输数据，则主要由底层 Protocol 和 Operating System 负责。

**5. Addressing Processes**

**5.1 为什么只有 IP Address 还不够？**

假设 Process A 想要发送 Message 给另一台电脑。

首先，它必须知道目的地在哪里，因此需要 **IP Address**。

但是，一台电脑可能同时运行很多 Network Applications，例如 Web Server、Mail Server 和其他 Backend Applications。

即使 Message 成功到达那台电脑，Operating System 又如何知道应该将它交给哪一个 Process？

这就是为什么还需要 **Port Number**。

**5.2 IP Address 和 Port Number**

| 概念        | 作用                  | 生活中的类比 |
| ----------- | --------------------- | ------------ |
| IP Address  | 定位目的地 Host       | 公寓地址     |
| Port Number | 帮助定位目的地 Socket | 公寓房间号码 |

<img src="./assets/CleanShot%202026-12-05%20at%207.56.04%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.56.04 PM@2x" style="zoom:50%;" />

书中列举了两个 Well-known Port Numbers：

| Protocol | Default Port |
| -------- | ------------ |
| HTTP     | 80           |
| SMTP     | 25           |

补充一个实际开发中的例子，当你运行 Spring Boot Application，并访问：

```
http://localhost:8080/users
```

其中：

- `localhost`：当前电脑的 Hostname。
- `8080`：Spring Boot Application 使用的 Port Number。
- `/users`：Application 内部的资源路径。

这也解释了为什么一台电脑可以同时运行多个 Backend Applications。

补充说明：原书在这里将 IP Address 描述为 32-bit，实际上这是指 IPv4；IPv6 则使用 128-bit。本节暂时不需要深入研究其结构。

**6. 作者真正想表达什么？**

作者想建立一个非常重要的 Computer Networking Mental Model：

**Network 的作用，是为运行在不同 Hosts 上的 Processes 提供 Communication Services。**

<img src="./assets/CleanShot%202026-12-05%20at%207.56.35%20PM@2x.png" alt="CleanShot 2026-12-05 at 7.56.35 PM@2x" style="zoom:50%;" />

**7. What should you remember?**

| Terminology           | 必须记住的知识点                                          |
| --------------------- | --------------------------------------------------------- |
| Process               | 一个正在运行的 Program                                    |
| Process Communication | 不同 Hosts 上的 Processes 通过交换 Messages 进行沟通      |
| Client Process        | 主动发起 Communication 的 Process                         |
| Server Process        | 等待 Communication 的 Process                             |
| Socket                | Process 发送和接收 Network Messages 的 Software Interface |
| IP Address            | 帮助定位目的地 Host                                       |
| Port Number           | 帮助定位目的地 Socket                                     |

**一句话总结：**

不同 Hosts 上的 Processes，通过 Socket 发送和接收 Messages，并利用 IP Address 和 Port Number 来定位接收方。

理解这一节之后，下一节 2.1.3 Transport Services Available to Applications 就会进一步讨论：既然 Application 通过 Socket 使用 Transport Layer，那么 Transport Layer 究竟能够为 Application 提供哪些 Services？

### 2.1.3 Transport Services Available to Applications

**1. 这一节在讲什么？**

这一节主要讨论一个问题：

**当我们开发一个 Network Application 时，我们希望 Transport Layer 为我们的 Application 提供什么服务？**

不同的 Application 对数据传输有不同的需求。

例如：

- Banking Application：不能接受任何交易数据丢失。
- Video Call：可以接受少量数据丢失，但是不能接受太长的 Delay。
- File Download：必须完整收到文件，但是慢一点也没关系。
- Online Gaming：玩家的操作必须尽快传达到 Server。

因此，我们需要根据 Application 的需求，选择合适的 Transport Layer Protocol。

**2. 什么是 Transport Service？**

首先，回顾上一节提到的 Socket。

Socket 是 Application Process 与 Transport Layer Protocol 之间的 Interface。

<img src="./assets/CleanShot%202026-12-06%20at%209.05.10%20AM@2x.png" alt="CleanShot 2026-12-06 at 9.05.10 AM@2x" style="zoom:50%;" />

Application 不需要亲自处理数据在 Network 中如何传输，而是将数据交给 Transport Layer Protocol。

Transport Service 指的就是 **Transport Layer Protocol 能够为 Application 提供的数据传输服务及其保证。**

作者将这些可能提供的服务分为四个方面：

<img src="./assets/CleanShot%202026-12-06%20at%209.05.31%20AM@2x.png" alt="CleanShot 2026-12-06 at 9.05.31 AM@2x" style="zoom:50%;" />

下面逐一理解这四种服务。

**3. Reliable Data Transfer**

Reliable Data Transfer 指的是 Transport Layer Protocol 能够保证发送的数据正确、完整地到达 Receiving Process。

为什么需要这个服务？

因为在 Network 中，Packet 可能由于 Router 的 Buffer 已满或者数据损坏而被丢弃。

<img src="./assets/CleanShot%202026-12-06%20at%209.05.55%20AM@2x.png" alt="CleanShot 2026-12-06 at 9.05.55 AM@2x" style="zoom:50%;" />

假设你正在下载一个 PDF 文件，如果其中一部分数据丢失，整个 PDF 文件可能无法正常打开。因此，Transport Protocol 需要提供相应的机制来恢复丢失的数据，例如 Retransmission。

但是，并不是所有 Application 都需要 Reliable Data Transfer。

**Loss-Tolerant Applications**

Loss-Tolerant Applications 指的是能够容忍一定程度 Data Loss 的 Application。

例如，在 Video Call 中，如果少量 Audio 或 Video 数据丢失，你可能只是听不到某个字，或者画面短暂出现异常，但整个通话仍然可以继续。

| Application         | 能否接受 Data Loss？ |
| ------------------- | -------------------- |
| File Download       | 不能                 |
| Email               | 不能                 |
| Banking Application | 不能                 |
| Video Call          | 可以接受少量         |
| Real-time Audio     | 可以接受少量         |

**重点：** 不同 Application 对数据完整性的要求不同。

**4. Throughput**

Throughput 指的是 Sender 实际能够将数据传输给 Receiver 的速率，通常使用 bps 表示。

由于 Network Resources 会被多个 Application 共享，因此 Available Throughput 并不是固定的，而是可能随着时间变化。

作者提出一个可能的 Transport Service：**Guaranteed Throughput**。

例如，Application 可以要求 Transport Protocol 保证至少提供 32 kbps 的 Throughput。

**Bandwidth-Sensitive Applications**

Bandwidth-Sensitive Applications 指的是对 Throughput 有特定要求的 Application。

假设一个 Voice Call Application 每秒产生 32 kilobits 的 Audio 数据。

<img src="./assets/CleanShot%202026-12-06%20at%209.06.16%20AM@2x.png" alt="CleanShot 2026-12-06 at 9.06.16 AM@2x" style="zoom:50%;" />

这类 Application 通常需要足够的 Throughput 才能正常工作。

例如 Voice Call、Video Call 和 Video Streaming。部分 Multimedia Applications 也能够通过 Adaptive Coding，根据 Available Throughput 调整 Audio 或 Video 的 Encoding Rate。

**Elastic Applications**

Elastic Applications 指的是没有严格的最低 Throughput 要求，可以利用当前可用的 Throughput 完成任务的 Application。

例如，你正在下载一个 100 MB 的文件：

| Available Throughput | Download Time |
| -------------------- | ------------- |
| 100 Mbps             | 8 秒          |
| 10 Mbps              | 80 秒         |
| 1 Mbps               | 800 秒        |

简化计算，忽略 Protocol Overhead。

无论 Throughput 是多少，文件最终都可以完成下载，只是需要的时间不同。

因此，File Download、Email 和 Web Transfer 都属于 Elastic Applications。

**重点：** Bandwidth-Sensitive Applications 需要满足特定的 Throughput，而 Elastic Applications 可以适应不同的 Throughput。

**5. Timing**

Timing 指的是 Transport Layer Protocol 能否保证数据在指定时间内到达 Receiver。

例如，一种可能的 Timing Guarantee 是保证每个 Bit 在 100 ms 内到达 Receiving Socket。

为什么这个服务重要？

假设你正在玩一个 Multiplayer Game，当你按下攻击按钮时，Application 需要将你的操作发送给 Server。

<img src="./assets/CleanShot%202026-12-06%20at%209.06.40%20AM@2x.png" alt="CleanShot 2026-12-06 at 9.06.40 AM@2x" style="zoom:50%;" />

对于 Real-time Applications，数据太迟到达，即使数据本身正确，也可能已经失去价值。

| Application        | 对 Timing 的要求 |
| ------------------ | ---------------- |
| Online Gaming      | 高               |
| Video Conferencing | 高               |
| Internet Telephony | 高               |
| Email              | 低               |
| File Download      | 低               |

**Throughput vs. Timing**

不要混淆这两个概念。

|          | Throughput           | Timing                   |
| -------- | -------------------- | ------------------------ |
| 关注点   | 每秒能传输多少数据   | 数据多久才能到达         |
| 常见单位 | bps、Mbps            | ms、seconds              |
| 类比     | 每小时能运送多少货物 | 一件货物需要多久才能到达 |

High Throughput 不一定意味着 Low Delay。

**6. Security**

Security 指的是 Transport Protocol 可以为 Application 提供的安全服务。

假设你需要通过 Internet 发送密码。如果直接发送原始数据，其他人可能在传输过程中获取这些数据。

<img src="./assets/CleanShot%202026-12-06%20at%209.07.04%20AM@2x.png" alt="CleanShot 2026-12-06 at 9.07.04 AM@2x" style="zoom:50%;" />

作者提到了三种 Security Services：

| Security Service         | 作用                     |
| ------------------------ | ------------------------ |
| Confidentiality          | 防止未经授权的人读取数据 |
| Data Integrity           | 检测数据是否被篡改       |
| End-Point Authentication | 验证通信对象的身份       |

这些内容会在 Chapter 8 进一步讲解。

**7. 作者真正想表达什么？**

作者并不是要你现在学习如何实现这些 Transport Services，而是希望你站在 **Application Developer** 的角度思考：

当我开发一个 Application 时，我究竟需要怎样的数据传输服务？

<img src="./assets/CleanShot%202026-12-06%20at%209.07.24%20AM@2x.png" alt="CleanShot 2026-12-06 at 9.07.24 AM@2x" style="zoom:50%;" />

作者在下一节的 Figure 2.4（书本第 82 页）也通过不同 Application 的需求来展示这个概念。

以下是该表格的简化版本：

| Application          | Data Loss     | Throughput          | Time-Sensitive |
| -------------------- | ------------- | ------------------- | -------------- |
| File Download        | No Loss       | Elastic             | No             |
| Email                | No Loss       | Elastic             | No             |
| Web Documents        | No Loss       | Elastic             | No             |
| Video Conferencing   | Loss-Tolerant | Bandwidth-Sensitive | Yes            |
| Video Streaming      | Loss-Tolerant | Bandwidth-Sensitive | Yes            |
| Interactive Games    | Loss-Tolerant | 有特定需求          | Yes            |
| Smartphone Messaging | No Loss       | Elastic             | Yes and No     |

**特别注意：** 这一节讨论的是 Transport Protocol 理论上可以提供哪些服务，并不意味着 Internet 中的 Transport Protocol 都能够提供这些保证。

至于 TCP 和 UDP 实际提供哪些服务，则是 2.1.4 Transport Services Provided by the Internet 的内容。

**8. What should you remember?**

阅读完这一节，你需要记住以下核心概念：

| Concept                         | Definition                          |
| ------------------------------- | ----------------------------------- |
| Reliable Data Transfer          | 保证数据正确、完整地到达            |
| Throughput                      | 每秒实际能够传输的数据量            |
| Timing Guarantee                | 保证数据在指定时间内到达            |
| Security                        | 为数据传输提供安全保障              |
| Loss-Tolerant Application       | 可以接受一定程度 Data Loss          |
| Bandwidth-Sensitive Application | 对 Throughput 有特定要求            |
| Elastic Application             | 可以适应不同的 Available Throughput |

最重要的一句话：

**Different applications have different transport service requirements. Application developers should choose a transport-layer protocol that best matches their application's needs.**

不同 Application 有不同的传输需求，Developer 应该根据这些需求选择合适的 Transport Layer Protocol，而不是认为所有 Application 都应该使用同一种 Protocol。

### 2.1.4 Transport Services Provided by the Internet

**1. What is this section about?**

在上一节 **2.1.3 Transport Services Available to Applications**，作者介绍了一个 Network Application 可能需要的四种 Transport Services：

| Transport Service      | 含义                           |
| ---------------------- | ------------------------------ |
| Reliable Data Transfer | 数据能够完整、正确地到达目的地 |
| Throughput             | 每秒能够成功传输多少数据       |
| Timing                 | 数据能否在指定时间内到达       |
| Security               | 数据传输过程是否安全           |

上一节讨论的是一个理想的 Computer Network **可以提供什么服务**。

而这一节讨论的是：现实中的 Internet **实际上提供了什么服务？**

为此，作者介绍了两个最基本的 Transport Layer Protocols：

- **TCP — Transmission Control Protocol**
- **UDP — User Datagram Protocol**

两者都负责在不同设备上的 Processes 之间传输数据，但是提供的服务不同。

**2. 为什么 Application 需要 TCP 或 UDP？**

假设你正在开发一个 Chat Application，你需要将用户发送的 Message 传输到另一台电脑。

作为 Application Developer，你不需要自己控制 Router、处理底层信号或者实现所有的数据传输机制。

你可以通过 Socket，使用 Transport Layer 提供的服务。

<img src="./assets/CleanShot%202026-12-06%20at%204.57.26%20PM@2x.png" alt="CleanShot 2026-12-06 at 4.57.26 PM@2x" style="zoom:50%;" />

你可以将 TCP 和 UDP 理解为两种不同的快递服务：它们都负责运送数据，但提供不同的保障。Application Developer 根据自己的需求选择合适的 Transport Protocol。

**3. TCP Services**

TCP 提供两种主要的服务：Connection-Oriented Service 和 Reliable Data Transfer Service。此外，它也提供 Congestion Control。

**3.1 Connection-Oriented Service**

在正式传输 Application Data 之前，TCP 要求 Client 和 Server 先建立一个 TCP Connection。

建立 Connection 的过程称为 **Handshaking**，目的是让双方做好接收数据的准备。

<img src="./assets/CleanShot%202026-12-06%20at%204.57.45%20PM@2x.png" alt="CleanShot 2026-12-06 at 4.57.45 PM@2x" style="zoom:50%;" />

这个 TCP Connection 具有以下特点：

- **Logical Connection**：不是建立一条专属的物理线路，而是双方维护共同的通信状态。
- **Full-Duplex Connection**：双方可以同时发送和接收数据。
- 通信结束后，需要关闭 Connection。

目前不需要记住 Handshaking 的具体实现，Chapter 3 会详细介绍。

**3.2 Reliable Data Transfer Service**

TCP 负责确保成功传输的数据完整、正确，并且按照原本的顺序交给接收方的 Application。

假设 Sender 发送的数据被分成了 A、B、C 三部分，但是 B 在传输过程中丢失。

<img src="./assets/CleanShot%202026-12-06%20at%204.58.06%20PM@2x.png" alt="CleanShot 2026-12-06 at 4.58.06 PM@2x" style="zoom:50%;" />

TCP 会处理丢失的数据，通过 Retransmission 等机制，最终按照正确顺序交付数据。

因此，Application 不需要自己处理：

- Missing Data
- Duplicate Data
- Out-of-Order Data

例如，下载 PDF 时，你不能接受其中一部分数据丢失，所以 Reliable Data Transfer 非常重要。

注意：TCP 提供的是 Reliable Byte Stream，并不代表网络断开后仍然一定能够完成传输。

**3.3 Congestion Control**

Congestion 指的是网络中的数据太多，超过了网络能够处理的能力。

TCP 在检测到网络 Congestion 时，会主动调整发送速率，避免进一步加剧 Congestion。

<img src="./assets/CleanShot%202026-12-06%20at%204.58.24%20PM@2x.png" alt="CleanShot 2026-12-06 at 4.58.24 PM@2x" style="zoom:50%;" />

TCP 也会尝试让不同的 TCP Connections 公平地共享网络资源。

**4. UDP Services**

UDP 是一个 Lightweight Transport Protocol，只提供最基本的数据传输服务。

**4.1 Connectionless Service**

UDP 不需要在发送数据之前建立 Connection，也不需要进行 Handshaking。

Application 可以直接发送数据。

<img src="./assets/cleanshot/cleanshot-2026-12-06-at-4.58.44-pm@2x.png" alt="CleanShot 2026-12-06 at 4.58.44 PM@2x" style="zoom:50%;" />

**4.2 Unreliable Data Transfer Service**

UDP 不保证数据一定能够到达 Receiver，也不保证数据按照原本的顺序到达。

<img src="./assets/CleanShot%202026-12-06%20at%204.59.04%20PM@2x.png" alt="CleanShot 2026-12-06 at 4.59.04 PM@2x" style="zoom:50%;" />

如果 Application 需要 Reliable Data Transfer，就需要自行实现相关机制，或者使用建立在 UDP 之上的其他 Protocol。

**4.3 No Congestion Control**

UDP 本身没有 Congestion Control 机制。因此，即使网络发生 Congestion，UDP 本身也不会主动限制发送速率。

但是，这并不意味着 UDP 的数据一定能够更快到达目的地，因为网络的实际传输能力仍然有限。

**4.4 为什么有人要使用 UDP？**

既然 TCP 更可靠，为什么不全部使用 TCP？

假设你正在进行 Video Call，某一小段 Audio Data 丢失了。

如果等待旧的 Audio Data 重新传输，你可能会听到明显的停顿。相比之下，忽略少量丢失的数据，继续播放最新的 Audio Data，可能会带来更好的体验。

这就是为什么某些 Real-Time Applications 更倾向于使用 UDP。

**不同的 Application 对数据传输有不同的要求，并不是所有 Application 都必须追求数据的完整性。**

**5. Securing TCP — TLS**

作者特别强调：**TCP 的 Reliable Data Transfer 并不代表 Security。**

TCP 和 UDP 本身都不提供 Encryption。

例如，如果 Application 直接通过 TCP 发送 Password，那么在没有其他安全机制的情况下，数据可能被第三方读取。

为了解决这个问题，Internet 引入了 **TLS（Transport Layer Security）**。

TLS 主要提供：

- **Encryption**：防止第三方读取数据内容。
- **Data Integrity**：检测数据是否被修改。
- **End-Point Authentication**：验证通信对方的身份。

<img src="./assets/CleanShot%202026-12-06%20at%204.59.31%20PM@2x.png" alt="CleanShot 2026-12-06 at 4.59.31 PM@2x" style="zoom:50%;" />

需要注意，按照本节的分层方式，TLS 并不是与 TCP、UDP 同一级别的第三种 Transport Protocol，而是可以建立在 TCP 之上的安全增强机制。

例如，你熟悉的 HTTPS，在使用 TCP 的情况下，可以理解为：

```
HTTP
  ↓
TLS
  ↓
TCP
  ↓
IP
```

HTTP 负责定义 Application 如何交换 Message，TLS 负责保护数据，TCP 负责可靠地传输数据。

**6. Services Not Provided by Internet Transport Protocols**

这是本节另一个非常重要的知识点。

回顾前面提到的四种 Transport Services：

| Service                | TCP             | UDP        |
| ---------------------- | --------------- | ---------- |
| Reliable Data Transfer | 提供            | 不提供     |
| Throughput Guarantee   | 不提供          | 不提供     |
| Timing Guarantee       | 不提供          | 不提供     |
| Security               | 需要 TLS 等机制 | 本身不提供 |

**6.1 No Throughput Guarantee**

TCP 和 UDP 都不保证 Application 能够获得某个最低的数据传输速率。

例如，一个 Video Streaming Application 需要 5 Mbps 才能够流畅播放。

即使使用 TCP 或 UDP，实际 Throughput 也可能只有 2 Mbps。

**6.2 No Timing Guarantee**

TCP 和 UDP 都不保证数据能够在指定时间内到达。

例如，一个 Online Game 希望数据能够在 50 ms 内到达 Server，但是实际可能需要 300 ms。

因此，**Reliable Data Transfer 不等于 Fast Data Transfer。**

尽管 Internet 不提供这些保障，Real-Time Applications 仍然可以通过合理的设计来适应网络环境，例如降低 Video Quality 或者使用 Buffering。

**7. 不同 Application 如何选择 Transport Protocol？**

书中的 Figure 2.4（Page 82）展示了不同 Application 的传输需求，而 Figure 2.5（Page 85）展示了它们使用的 Protocol。

<img src="./assets/CleanShot%202026-12-06%20at%205.00.59%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.00.59 PM@2x" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-06%20at%205.01.14%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.01.14 PM@2x" style="zoom:80%;" />

对于 File Transfer，完整性比实时性更加重要；对于 Video Conferencing，实时性则可能比少量数据的完整性更加重要。

补充说明：表格主要按照本节的例子整理。现代 Web 也可以使用 HTTP/3 + QUIC，而 QUIC 建立在 UDP 之上，作者会在 Section 2.2.7 进一步介绍。

**8. TCP vs UDP — Summary**

| Feature                | TCP                           | UDP                    |
| ---------------------- | ----------------------------- | ---------------------- |
| Full Name              | Transmission Control Protocol | User Datagram Protocol |
| Connection             | Connection-Oriented           | Connectionless         |
| Handshaking            | Yes                           | No                     |
| Reliable Data Transfer | Yes                           | No                     |
| Ordered Delivery       | Yes                           | No Guarantee           |
| Retransmission         | Yes                           | No                     |
| Congestion Control     | Yes                           | No                     |
| Throughput Guarantee   | No                            | No                     |
| Timing Guarantee       | No                            | No                     |
| Built-in Encryption    | No                            | No                     |
| Overhead               | Generally Higher              | Generally Lower        |

**9. What is the author trying to say?**

作者并不是要你现在就理解 TCP 和 UDP 的内部实现，而是希望你站在 **Application Developer** 的角度，理解 Transport Layer 可以为 Application 提供什么服务。

Application Developer 应该先分析 Application 的需求，再选择能够满足这些需求的 Transport Protocol，而不是认为 TCP 一定比 UDP 好。

**10. What should you remember?**

这一节最重要的是以下五点：

1. **TCP** 提供 Connection-Oriented Service、Reliable Data Transfer 和 Congestion Control。
2. **UDP** 提供 Connectionless、Unreliable Data Transfer，本身没有 Congestion Control。
3. TCP 和 UDP 都不提供 Throughput Guarantee 或 Timing Guarantee。
4. TCP 和 UDP 本身都不提供 Encryption，可以通过 TLS 等机制获得 Security。
5. 不同 Application 根据自身的需求选择不同的 Transport Protocol。

至于 TCP 如何实现 Retransmission、Handshaking、Congestion Control，以及 QUIC 如何在 UDP 之上提供可靠传输，目前只需要知道这些机制的作用，Chapter 3 才会深入研究它们的实现。

### 2.1.5 Application-Layer Protocols

**1. 这一节在讲什么？**

在之前的章节中，我们已经了解到：

- 不同 End Systems 上的 Processes 可以通过网络互相通信。
- Processes 通过 Socket 发送和接收 Messages。
- TCP 和 UDP 等 Transport-Layer Protocols 为 Applications 提供数据传输服务。

但是，即使两个 Processes 能够互相发送数据，还有一个重要的问题：

**它们如何理解彼此发送的数据？**

例如，一个 Browser 向 Web Server 发送数据，Web Server 怎么知道 Browser 是想获取网页、提交表单，还是删除某个资源？

这就是 Application-Layer Protocol 要解决的问题。

**2. What is an Application-Layer Protocol?**

**Application-Layer Protocol 是一套规则，定义了运行在不同 End Systems 上的 Application Processes 如何交换 Messages。**

你可以把它理解为两个 Applications 之间共同遵守的沟通规则。

<img src="./assets/CleanShot%202026-12-06%20at%205.56.17%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.56.17 PM@2x" style="zoom:50%;" />

例如，Browser 和 Web Server 都遵守 HTTP，因此即使它们由不同的公司、使用不同的 Programming Languages 开发，也能够互相通信。

**3. Application-Layer Protocol 定义什么？**

这是这一节最重要的内容。作者指出，Application-Layer Protocol 主要定义四个方面。

**3.1 Types of Messages**

定义双方可以交换哪些类型的 Messages。

以 HTTP 为例：

| Message Type     | 作用                      |
| ---------------- | ------------------------- |
| Request Message  | Client 向 Server 发出请求 |
| Response Message | Server 向 Client 返回结果 |

**3.2 Syntax**

Syntax 指的是 Message 的结构和格式，包括有哪些 Fields，以及这些 Fields 如何分隔。

例如，一个 HTTP/1.1 Request：

```
GET /index.html HTTP/1.1
Host: example.com
```

HTTP 规定了这些信息应该按照什么格式排列，而不是让 Developer 随意编写。

**3.3 Semantics**

Semantics 指的是 Message 中各个 Fields 所代表的含义。

以上面的 HTTP Request 为例：

| Field         | Meaning                  |
| ------------- | ------------------------ |
| `GET`         | 获取指定资源             |
| `/index.html` | 想要获取的资源路径       |
| `HTTP/1.1`    | 使用的 HTTP Version      |
| `Host`        | 目标资源所属的 Host 信息 |

注意 Syntax 和 Semantics 的区别：

- **Syntax：** 数据应该怎么写？
- **Semantics：** 写出来的数据是什么意思？

**3.4 Rules for Sending and Responding**

定义 Process 应该在什么时候、以什么方式发送 Messages，以及收到 Messages 后应该如何回应。

例如，Client 发送 HTTP Request，Server 处理 Request 后返回 HTTP Response。如果找不到请求的资源，Server 可以返回 `404 Not Found`。

因此，Protocol 不仅仅规定数据格式，也规定双方的通信行为。

**4. Public Protocols vs Proprietary Protocols**

作者接下来介绍了两类 Application-Layer Protocols。

|           | Public Protocol          | Proprietary Protocol             |
| --------- | ------------------------ | -------------------------------- |
| 规则      | 公开                     | 由组织自行制定，可能不公开       |
| Developer | 可以参考公开规范进行开发 | 通常需要获得相关规范才能实现兼容 |
| 书中例子  | HTTP                     | Zoom 使用的部分 Protocols        |

**什么是 RFC？**

RFC（Request for Comments）是一系列公开的技术文档，其中一些用于定义 Internet Protocols 的规范。

例如，HTTP 的规范通过 RFC 公开。

这意味着 Google 不需要知道 Apache Web Server 的内部代码，也能够开发一个与其通信的 Browser，只要双方都遵守兼容的 HTTP 规范即可。

这种不同系统能够互相协作的能力，称为 **Interoperability**。

**5. Network Application vs Application-Layer Protocol**

这是作者特别强调的另一个重要概念：

**Application-Layer Protocol 只是 Network Application 的其中一个组成部分，并不是整个 Application。**

以 Web Application 为例：

<img src="./assets/CleanShot%202026-12-06%20at%205.56.40%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.56.40 PM@2x" style="zoom:50%;" />

这些组件各自承担不同的责任。

HTTP 只负责定义 Browser 和 Web Server 之间的通信规则，并不负责整个 Application 的功能。

作者也使用 Netflix 作为另一个例子：

| Component      | 作用                        |
| -------------- | --------------------------- |
| Netflix App    | 提供用户操作界面            |
| Video Server   | 储存和传输 Video            |
| Billing Server | 管理付款和订阅              |
| DASH Protocol  | 支持 Video Streaming 的通信 |

DASH 只是 Netflix Application 的其中一个组成部分，就像 HTTP 只是 Web Application 的其中一个组成部分。

**6. Application-Layer Protocol vs Transport-Layer Protocol**

为了连接之前章节的知识，可以进一步理解两者的关系。

<img src="./assets/CleanShot%202026-12-06%20at%205.57.00%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.57.00 PM@2x" style="zoom:50%;" />

|          | Application-Layer Protocol           | Transport-Layer Protocol      |
| -------- | ------------------------------------ | ----------------------------- |
| 例子     | HTTP、SMTP、DNS                      | TCP、UDP                      |
| 关注点   | Applications 如何交换和理解 Messages | 如何在 Processes 之间传输数据 |
| 主要责任 | 定义 Message 的格式、含义和通信行为  | 提供数据传输服务              |

简单来说，HTTP 负责定义双方**怎么沟通、沟通的内容是什么意思**，而 TCP 负责提供可靠的数据传输服务。

这里使用 HTTP/1.1 和 TCP 作为辅助理解的例子，具体实现会在后面的章节介绍。

**7. What is the author trying to say?**

作者想让你明白，能够传输数据并不代表两个 Applications 就能够有效地沟通。

Transport Layer 提供了数据传输的能力，但是 Applications 仍然需要共同遵守一套规则，才能正确理解彼此发送的 Messages，并执行相应的操作。

这套规则就是 Application-Layer Protocol。

**8. What should you remember?**

- **Application-Layer Protocol** 定义不同 End Systems 上的 Application Processes 如何交换 Messages。
- 它定义四个方面：Message Types、Syntax、Semantics、Rules for Sending and Responding。
- Application-Layer Protocol 可以是 Public 或 Proprietary。
- Public Protocol 使不同 Developer 开发的软件能够实现 Interoperability。
- Application-Layer Protocol 只是 Network Application 的一个组成部分，而不是整个 Application。

**一句话总结：**

Application-Layer Protocol defines how application processes communicate with each other, including what messages they exchange, how the messages are structured, what they mean, and when they are sent.

Section **2.1.6 Network Applications Covered in This Book** serves as a transition and roadmap for the rest of Chapter 2, shifting from general application-layer principles to four real-world Internet applications.

### 2.1.6 Network Applications Covered in This Book

Rather than listing every existing app, the section introduces the four specific applications examined in detail across Sections 2.2 through 2.5 and explains why each was chosen:

- **The Web (Section 2.2):** Selected for its massive popularity and because its application-layer protocol, HTTP, is straightforward and easy to understand as a starting point.
- **Electronic Mail (Section 2.3):** Included as the Internet's first "killer application" and as a step up in complexity because it relies on multiple application-layer protocols rather than just one.
- **Directory Service / DNS (Section 2.4):** Included to show an application that users invoke indirectly through other apps (like the Web or email), illustrating how core network functionality—translating network names into network addresses—is built at the application layer.
- **Video Streaming (Section 2.5):** Included to examine on-demand streaming and how stored video is distributed over Content Distribution Networks (CDNs).

**What the Author Is Trying to Say**

New Internet applications are created every day, so covering them in an encyclopedic, exhaustive way is neither practical nor effective. Instead, the authors deliberately narrow the focus to a small group of pervasive, foundational applications. Each application demonstrates a distinct way protocols operate in practice—progressing from a simple single-protocol model (HTTP), to multi-protocol coordination (email), to behind-the-scenes infrastructure (DNS), and finally to large-scale distributed delivery (video streaming and CDNs).

> 你可以把任何一个 Protocol 理解成以下四个部分：
>
> \[ \boxed{ \begin{aligned} \text{Protocol} =\;&\text{Message Types}\\ &+\text{Syntax}\\ &+\text{Semantics}\\ &+\text{Communication Rules} \end{aligned} } \]
>
> **Message Format 决定双方怎么说，Semantics 决定说的是什么意思，Communication Rules 决定什么时候说、说完之后应该做什么。**
>
> 而 Handshake 就属于 Communication Rules 的一部分。这个理解不仅适用于 Application Layer，也适用于其他 Network Layers 中的 Protocol。

## 2.2 The Web and HTTP

在正式拆解技术细节之前，教材在 **2.2 The Web and HTTP** 开头（位于 **2.2.1 Overview of HTTP** 之前）放了一段非常简短的引言。这段引言之所以存在，是为了先回答一个最根本的动机问题：**为什么我们要把 `the Web` 和 `HTTP` 放在所有 `network applications` 的第一位来学习？** 在上一节 **2.1.6** 中，作者刚提到 `the Web` 极其普及且它的 `protocol` 相对简单易懂；而 2.2 的这段引言，正是用一段简短的历史对比，让你直观感受到 `the Web` 究竟是如何把原本局限于象牙塔里的 `Internet` 推向全世界的。

**先认识这段引言里的核心术语**

在正式读懂这段历史之前，我们先逐一认识里面会用到的几个基础概念，避免后面的阅读出现障碍：

- `**Internet**`：一个将全球数十亿台计算设备相互连接起来的庞大计算机网络。
- `**host**`**（也称为 `end system`）**：任何连接到 `Internet` 上的计算设备，比如你的个人电脑、智能手机，或者用来存放网页的 `server`。你在自己面前操作的设备通常叫做 `local host`，而网络另一端、远在别处的设备叫做 `remote host`。
- `**network application**`**（简称 `application`）**：运行在不同 `end systems` 上的软件程序，它们通过网络互相交换数据来为用户提供服务。
- `**data network**`：任何用来在设备之间传输数字数据的通信网络。在 1990 年代之前，世界上同时存在很多相互竞争的 `data networks`，`Internet` 当时只是其中之一。
- `**World Wide Web**`**（常简称为 `the Web`）**：一个运行在 `Internet` 之上的 `client-server` `application`，允许用户按需从 `Web servers` 获取并浏览文档。初学者最容易混淆的一点是：`**the Web**` **并不等于 `Internet`**——`Internet` 是底层的网络基础设施，而 `the Web` 只是跑在这个基础设施上的众多 `applications` 之一。
- `**application-layer protocol**` 与 `**HTTP**`**（`HyperText Transfer Protocol`）**：`protocol` 是通信双方共同遵守的一套规则，规定了消息的格式、交换顺序以及收到消息后的动作；而 `HTTP` 就是专门服务于 `the Web` 的 `application-layer protocol`，用来规定 `Web browser` 和 `Web server` 之间如何交换消息。

**引言的核心内容：1990 年代前后的历史转折**

这段引言用强烈的“前后对比”，交代了 `Internet` 发展史上最关键的一次跃迁：

**1. 1990 年代初期之前：学术圈的“小众工具”**

- **使用人群非常有限**：当时使用 `Internet` 的主要是研究人员（researchers）、学者（academics）和大学生（university students）。在学术界和研究机构之外，`Internet` 几乎无人知晓。
- **应用场景比较单一**：当时人们用 `Internet` 主要只做四件事——登录到 `remote hosts`、在 `local hosts` 和 `remote hosts` 之间双向传输文件、收发新闻，以及收发 `electronic mail`。
- **历史地位不高**：尽管这些早期的 `applications` 非常实用（并且至今仍在被使用），但当时的 `Internet` 仅仅是众多 `data networks` 中的普通一员，远没有今天一统天下的地位。

**2. 1990 年代初期：`World Wide Web` 的横空出世**

- **引爆大众视野**：1990 年代初期，一个重量级的新 `application` 诞生了，这就是 `World Wide Web`（由 `Tim Berners-Lee` 于 1989 至 1991 年间在 `CERN` 发明，同时诞生了初版的 `HTML`、`HTTP`、`Web server` 和 `browser`）。它是第一个真正吸引普通公众目光的 `Internet` `application`。
- **改变人类交互方式**：`the Web` 极大地改变了人们在工作环境内外的互动方式。
- **确立 `Internet` 的霸主地位**：正是因为 `the Web` 的巨大吸引力，`Internet` 从原本“众多 `data networks` 中的一个”，一跃成为了几乎“唯一的数据网络”（essentially the one and only `data network`）。

**用一个具体例子理解概念之间的关系**

你可以把 1990 年代前后的变化，想象成“实验室专用仪器”变成“家家户户的日用品”。在 1980 年代末，普通人根本不需要去登录另一所大学的 `remote host` 传文件，所以他们对 `Internet` 毫无概念。但到了 1990 年代中期，随着图形化 `Web browsers`（比如早期的 `Netscape`）的普及，普通人只需要点击网页，背后的 `HTTP` 就会自动帮他们向 `Web server` 取回页面，上网一下子变成了人人都能上手的日常体验。

把这几个概念串起来，你会看到一条非常清晰的因果链：

1. **基础设施与上层应用互相成就**：`Internet` 提供了连接全球 `hosts` 的底层通信能力，让 `the Web` 得以运行；而反过来，`the Web` 的爆发又让全世界的企业和家庭纷纷接入 `Internet`，彻底淘汰了其他竞争性的 `data networks`。
2. **承上启下的章节桥梁**：这段引言承接了 **2.1.6**（解释为什么先讲 `the Web`），用历史事实证明了 `the Web` 的影响力，然后自然地把我们带入下一节 **2.2.1 Overview of HTTP**，去看看支撑这个现象级应用的幕后功臣——`HTTP` 到底是如何工作的。

### 2.2.1 Overview of HTTP

**HTTP** (HyperText Transfer Protocol) 是 Web 的 Application Layer protocol，定义了 Web client（如 browser）如何向 Web server 请求 Web pages，以及 server 如何将 Web pages 传输给 client。

![CleanShot 2026-12-07 at 5.49.32 PM](./assets/CleanShot%202026-12-07%20at%205.49.32%20PM.png)

**1. Client-Server Model**

HTTP 由运行在不同 end systems 上的两个程序实现：

- **Client program**（如 Chrome、Safari 等 browser）：负责发起 HTTP request 并展示收到的 Web objects。
- **Server program**（如 Apache、Nginx）：负责存储 Web objects，接收 request 并返回 HTTP response。

**2. Web Page、Objects 与 URL**

- 一个 **Web page** 由多个 **objects** 组成（例如 HTML file、JPEG image、JavaScript file、audio clip 等）。
- 通常由一个 **base HTML file** 引用其他多个 objects。
- 每个 object 通过 **URL** (Uniform Resource Locator) 唯一寻址，包含两部分：
  - **hostname**：存放该 object 的 server 地址（如 `www.someSchool.edu`）。
  - **path name**：object 在 server 上的路径（如 `/someDepartment/picture.gif`）。

**3. 基于 TCP 的底层传输**

- HTTP 使用 **TCP** 作为其底层 Transport Layer protocol（默认 port 80）。
- **通信流程**：HTTP client 先向 server 发起 TCP connection；连接建立后，双方通过各自的 **socket interface** 发送和接收 HTTP messages。
- **分层解耦**：由于 TCP 提供 reliable data transfer service，HTTP 无需关心数据丢包、乱序或底层网络细节，只需把 message 交给 socket 即可。

**4. Stateless Protocol**

- HTTP 是 **stateless** 的：server 不会保存任何关于 client 的历史状态信息。
- 即使同一个 client 在几秒内连续两次请求同一个 object，server 也会将其视为全新请求，再次发送该 object（如需维持状态，则要依赖后续章节的 Cookies 机制）。


### 2.2.2 Non-Persistent and Persistent Connections

**当 Client 和 Server 需要进行多次 HTTP Request 和 HTTP Response 时，应该每次建立新的 TCP Connection，还是重复使用同一个 TCP Connection？**

这两种设计方式分别称为：

- Non-Persistent Connection
- Persistent Connection

作者希望通过这个例子，让你理解不同的 Connection Management 方式如何影响网络的性能和资源消耗。

**1. Background：为什么需要 TCP Connection？**

首先，我们需要理解 HTTP 和 TCP 之间的关系。

HTTP 是 Application Layer Protocol，负责定义 Client 和 Server 如何交换 Request 和 Response。

TCP 是 Transport Layer Protocol，负责为 HTTP 提供可靠的数据传输服务。

<img src="./assets/CleanShot%202026-12-07%20at%207.28.04%20PM.png" alt="CleanShot 2026-12-07 at 7.28.04 PM" style="zoom:50%;" />

在 HTTP/1.0、HTTP/1.1 和 HTTP/2 中，Client 通常需要先与 Server 建立 TCP Connection，然后才能交换 HTTP Message。

你可以暂时把 TCP Connection 理解为 Client 和 Server 之间一个可以传输数据的逻辑通道。

但是，完成一次 HTTP Request 和 Response 之后，这个通道应该关闭还是保留？

这就是本节讨论的问题。

**2. 为什么一个 Web Page 需要多个 HTTP Requests？**

假设你访问一个网站：

```
http://example.com/index.html
```

这个 Web Page 包含：

<img src="./assets/CleanShot%202026-12-07%20at%207.28.41%20PM.png" alt="CleanShot 2026-12-07 at 7.28.41 PM" style="zoom:80%;" />

在 Computer Networking 中，HTML file、JPEG image、CSS file、JavaScript file 等可以被称为 **Object**。

Browser 首先请求 `index.html`，收到之后解析 HTML，发现里面引用了其他 Objects，例如：

```
<img src="img1.jpg">
<img src="img2.jpg">
<img src="img3.jpg">
```

然后 Browser 再发送 HTTP Requests 获取这些 Images。

因此，虽然你只点击了一次 Web Page，但 Browser 实际上可能需要发送很多次 HTTP Requests。

在课本的例子中，Browser 一共需要发送 11 个 HTTP Requests，并假设所有 Objects 都位于同一个 Server。

那么，这 11 个 Requests 应该使用 11 个 TCP Connections，还是只使用 1 个？

**3. Non-Persistent Connection**

**3.1 What is it?**

**Non-Persistent Connection 是指每一对 HTTP Request 和 HTTP Response 使用一个独立的 TCP Connection。**

Server 发送完 Response 后，就会关闭该 TCP Connection。如果 Client 需要获取另一个 Object，就必须重新建立 TCP Connection。

<img src="./assets/CleanShot%202026-12-07%20at%207.29.27%20PM.png" alt="CleanShot 2026-12-07 at 7.29.27 PM" style="zoom:80%;" />

**3.2 How does it work?**

以刚才的 Web Page 为例：

1. Browser 与 Server 建立 TCP Connection。
2. Browser 发送 HTTP Request，请求 `index.html`。
3. Server 发送 HTTP Response，包含 HTML file。
4. TCP Connection 在数据可靠传输完成后关闭。
5. Browser 解析 HTML，发现 10 个 JPEG images。
6. 对每个 Image 重复上述建立 Connection、发送 Request、接收 Response、关闭 Connection 的过程。

最终：

| Object     | TCP Connection |
| ---------- | -------------- |
| index.html | Connection 1   |
| img1.jpg   | Connection 2   |
| img2.jpg   | Connection 3   |
| ...        | ...            |
| img10.jpg  | Connection 11  |

**11 Objects = 11 TCP Connections。**

注意，Browser 可以并行建立多个 Non-Persistent Connections，不一定需要逐个等待。

**4. RTT (Round-Trip Time)**

在解释 Non-Persistent Connection 的缺点之前，作者先介绍了一个重要概念：RTT。

**RTT (Round-Trip Time)** 是指一个小 Packet 从 Client 到达 Server，再从 Server 返回 Client 所需要的时间。

<img src="./assets/CleanShot%202026-12-07%20at%207.29.57%20PM.png" alt="CleanShot 2026-12-07 at 7.29.57 PM" style="zoom:80%;" />

RTT 包括在 Chapter 1 学过的 Propagation Delay、Queuing Delay 和 Processing Delay。

**4.1 为什么 Non-Persistent Connection 需要 2 RTTs？**

因为获取一个 Object 需要经历两个阶段。

**第一个 RTT：建立 TCP Connection**

TCP 在传输数据之前，需要通过 Three-Way Handshake 建立 Connection。

**第二个 RTT：发送 HTTP Request 并开始接收 HTTP Response**

Client 发送 HTTP Request，Server 收到后返回所请求的 Object。

课本的 Figure 2.7（第 91 页）就是在解释这个过程。

<img src="./assets/CleanShot%202026-12-07%20at%207.30.45%20PM.png" alt="CleanShot 2026-12-07 at 7.30.45 PM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-07%20at%207.31.32%20PM.png" alt="CleanShot 2026-12-07 at 7.31.32 PM" style="zoom:67%;" />

因此，获取一个 Object 的 Response Time 大约为：

\[ \boxed{T=2RTT+T_{\text{transmission}}} \]

假设：

- RTT = 100 ms
- File Transmission Time = 20 ms

那么：

\[ T=2(100)+20=220\text{ ms} \]

仅仅建立 TCP Connection 就已经消耗了 100 ms。

**4.2 Disadvantages of Non-Persistent Connections**

作者指出两个主要缺点：

**① Higher Latency**

每次获取新的 Object，都需要重新进行 TCP Handshake，造成额外的等待时间。

**② Higher Resource Consumption**

每一个 TCP Connection 都需要 Client 和 Server 分配 TCP Buffers，并维护相关的 TCP Variables。

当 Server 同时服务大量 Clients 时，频繁创建和关闭 Connections 会增加 Server 的负担。

**5. Persistent Connection**

**5.1 What is it?**

**Persistent Connection 是指 Server 发送完 HTTP Response 后，不立即关闭 TCP Connection，而是保留该 Connection，让后续的 HTTP Requests 和 Responses 可以重复使用它。**

<img src="./assets/CleanShot%202026-12-07%20at%207.32.45%20PM.png" alt="CleanShot 2026-12-07 at 7.32.45 PM" style="zoom:80%;" />

多个 HTTP Requests 和 Responses 共用同一个 TCP Connection。

现在，获取刚才的 Web Page 时，只需要建立一次 TCP Connection。

| Object     | TCP Connection |
| ---------- | -------------- |
| index.html | Connection 1   |
| img1.jpg   | Connection 1   |
| img2.jpg   | Connection 1   |
| ...        | ...            |
| img10.jpg  | Connection 1   |

**11 Objects 可以只使用 1 个 TCP Connection。**

甚至同一个 Server 上的多个 Web Pages，也可以通过这个 TCP Connection 进行传输。

**5.2 Advantages of Persistent Connections**

由于不需要每次重新建立 TCP Connection，因此可以：

- 减少 TCP Handshake 次数。
- 减少 Latency。
- 减少 Client 和 Server 的资源消耗。

**5.3 Connection 会一直保持吗？**

不会。

如果一段时间内没有新的 HTTP Requests，Server 通常会自动关闭该 TCP Connection。

这个等待时间称为 **Timeout Interval**，通常是可以配置的。

Persistent 的意思是 Connection 可以被重复使用，而不是 Connection 永远不会关闭。

**6. Pipelining**

作者还介绍了一个进一步提高效率的方法：Pipelining。

即使使用 Persistent Connection，Client 仍然可以选择等待上一个 Response 完成后，才发送下一个 Request。

但是，这样做依然会产生等待时间。

**Pipelining 允许 Client 不需要等待之前的 HTTP Response，就可以连续发送多个 HTTP Requests。**

![CleanShot 2026-12-07 at 7.33.45 PM](./assets/CleanShot%202026-12-07%20at%207.33.45%20PM.png)

注意，Persistent Connection 和 Pipelining 是两个不同的概念。

Persistent Connection 解决的是**是否需要重新建立 Connection** 的问题，而 Pipelining 解决的是**是否需要等待上一个 Response 才能发送下一个 Request** 的问题。

补充：HTTP/2 使用的是更先进的 Multiplexing，而不是传统的 HTTP/1.1 Pipelining。这将在 Section 2.2.6 进一步介绍。

**7. Performance Comparison**

下面通过一个简化的例子，看看重复建立 TCP Connection 会产生多少额外的 Latency。

<img src="./assets/CleanShot%202026-12-07%20at%207.35.05%20PM.png" alt="CleanShot 2026-12-07 at 7.35.05 PM" style="zoom:80%;" />

对于依次获取 N 个 Objects 的情况：

Non-Persistent Connection：

\[ T=N(2RTT+T_{trans}) \]

Persistent Connection（Without Pipelining）：

\[ T=RTT+N(RTT+T_{trans}) \]

你会发现，Persistent Connection 节省的主要是重复建立 TCP Connection 的时间。

**8. Non-Persistent vs Persistent Connections**

| Feature              | Non-Persistent       | Persistent                        |
| -------------------- | -------------------- | --------------------------------- |
| TCP Connection       | 每个 Object 建立一个 | 多个 Objects 共用一个             |
| Connection Reuse     | No                   | Yes                               |
| TCP Handshake        | 每次重新进行         | 建立 Connection 时进行            |
| Latency              | 较高                 | 通常较低                          |
| Resource Consumption | 较高                 | 通常较低                          |
| Connection Closure   | 完成 Response 后关闭 | 可以继续保留，直到 Timeout 等情况 |
| HTTP Version         | HTTP/1.0 默认方式    | HTTP/1.1 默认方式、HTTP/2         |

**9. Persistent Connection vs Stateless HTTP**

这是一个很容易混淆的概念，也是本节之外值得补充的知识。

之前我们学过 HTTP 是一个 Stateless Protocol。那么为什么 HTTP 又可以使用 Persistent Connection 呢？

因为它们描述的是不同的事情。

| Concept               | 关注的问题                                                  |
| --------------------- | ----------------------------------------------------------- |
| Persistent Connection | TCP Connection 是否保留？                                   |
| Stateless HTTP        | HTTP Protocol 本身是否要求 Server 记住之前的 Request 状态？ |

Persistent Connection 保留的是 Transport Layer 的 Connection，并不代表 HTTP 自动记住用户的登录状态。

所以，HTTP 可以同时是 Stateless Protocol，并使用 Persistent Connection。这两者并不矛盾。

**10. What should you remember?**

这一节最重要的是掌握以下五点：

- **Non-Persistent Connection**：每一对 HTTP Request 和 Response 使用独立的 TCP Connection。
- **Persistent Connection**：多个 HTTP Requests 和 Responses 可以共用同一个 TCP Connection。
- **RTT**：一个小 Packet 在 Client 和 Server 之间往返所需要的时间。
- **Non-Persistent Response Time**：获取单个 Object 大约需要 2 RTTs + File Transmission Time。
- **Pipelining**：允许 Client 不等待之前的 Response，就连续发送多个 Requests。

**作者真正想传达的核心思想：** 建立 TCP Connection 是有成本的。如果应用程序需要频繁交换数据，重复使用已经建立的 Connection，可以避免不必要的网络通信和资源消耗，从而提高 Application Performance。

### 2.2.3 HTTP Message Format

**1. What is this section about?**

在上一节 2.2.2，作者介绍了 HTTP 如何利用 TCP connection 在 Client 和 Server 之间传输数据。

但是，还有一个问题没有解决：

**Client 和 Server 之间传输的 HTTP Message，到底长什么样？**

例如，当你在 Browser 输入：

```
http://www.example.com/index.html
```

Browser 如何告诉 Server 它需要哪个 HTML file？Server 又如何告诉 Browser 请求是否成功，以及返回的数据是什么类型？

这就是 HTTP Message Format 要解决的问题。

<img src="./assets/CleanShot%202026-12-08%20at%2011.07.54%20AM.png" alt="CleanShot 2026-12-08 at 11.07.54 AM" style="zoom:80%;" />

HTTP 定义了两种 Message：

- **HTTP Request Message**：Client 发送给 Server，说明自己想要什么。
- **HTTP Response Message**：Server 返回给 Client，说明处理结果，并提供相应的数据。

本节主要使用 HTTP/1.1 的 text-based format 来解释这两种 Message。

**2. Why do we need a Message Format?**

从 First Principles 来思考。

假设我们已经建立了 TCP connection，Browser 可以向 Server 发送数据。

如果 Browser 随意发送：

```
Please give me index.html
```

Server 应该如何理解这句话？如果另一个 Browser 使用不同的表达方式呢？

TCP 负责可靠地传输 bytes，但它并不知道这些 bytes 在 Application Layer 代表什么。

因此，我们需要一套标准，规定：

| 需要解决的问题          | HTTP 的设计  |
| ----------------------- | ------------ |
| Client 想执行什么操作？ | HTTP Method  |
| Client 想访问哪个资源？ | URL          |
| 使用哪个 HTTP version？ | HTTP Version |
| 有什么额外要求？        | Header       |
| 需要传输什么数据？      | Entity Body  |
| 请求是否成功？          | Status Code  |

这就是为什么 HTTP 不仅定义通信的行为，也必须定义 Message 的结构。

**TCP 解决如何可靠地传输数据的问题，而 HTTP 解决如何表达和理解这些数据的问题。**

**3. HTTP Request Message**

**3.1 Example**

以下是根据书中的例子简化的 HTTP Request：

```
GET /somedir/page.html HTTP/1.1
Host: www.someschool.edu
Connection: close
User-Agent: Mozilla/5.0
Accept-Language: fr
```

不要把它当成 Programming Language。它只是遵循 HTTP 规则组织的 text，Server 可以按照规定解析这些内容。

**3.2 General Format**

书中的 Figure 2.8（Page 93）展示了 HTTP Request Message 的标准结构。

![CleanShot 2026-12-08 at 1.13.09 PM](./assets/CleanShot%202026-12-08%20at%201.13.09%20PM.png)

![CleanShot 2026-12-08 at 1.13.30 PM](./assets/CleanShot%202026-12-08%20at%201.13.30%20PM.png)

HTTP Request Message 由 Request Line、Header Lines、Blank Line 和可选的 Entity Body 组成。

**3.3 Request Line**

Request Line 是 HTTP Request 的第一行。

```
GET /somedir/page.html HTTP/1.1
```

它包含三个 fields：

| Field   | Example              | Meaning               |
| ------- | -------------------- | --------------------- |
| Method  | `GET`                | 想执行什么操作        |
| URL     | `/somedir/page.html` | 想访问哪个资源        |
| Version | `HTTP/1.1`           | 使用哪个 HTTP version |

Server 读取这一行，就能够知道 Client 的主要意图。

*HTTP Method*

为什么需要不同的 HTTP Method？

因为 Client 不仅需要从 Server 获取数据，有时还需要提交、修改或删除数据。

| Method   | Purpose                    |
| -------- | -------------------------- |
| `GET`    | 获取资源                   |
| `POST`   | 提交数据，让 Server 处理   |
| `HEAD`   | 类似 GET，但不返回资源内容 |
| `PUT`    | 上传或替换指定资源         |
| `DELETE` | 删除指定资源               |

例如：

```
GET /users/10 HTTP/1.1
```

表示获取 ID 为 10 的 user。

```
DELETE /users/10 HTTP/1.1
```

表示请求删除 ID 为 10 的 user。

虽然 URL 相同，但是 Method 不同，表达的操作也不同。

**3.4 Header Lines**

Request Line 已经告诉 Server 主要的操作，那么为什么还需要 Header？

因为 Server 还需要知道一些额外的信息，例如 Client 的身份信息、语言偏好、数据类型以及 connection 的处理方式。

这些辅助信息可以理解为 **Metadata（描述其他数据的信息）**。

书中介绍了以下几个 Request Header：

| Header                     | Meaning                             |
| -------------------------- | ----------------------------------- |
| `Host: www.someschool.edu` | 请求的是哪个 Host 上的资源          |
| `Connection: close`        | 返回 Response 后关闭 TCP connection |
| `User-Agent: Mozilla/5.0`  | 提供 Client software 的信息         |
| `Accept-Language: fr`      | 优先希望获得法语版本的资源          |

*为什么有 TCP connection 了，还需要 Host Header？*

TCP connection 可以帮助 Client 连接到指定的 IP address 和 port。

但是，同一个 Server、同一个 IP address 可以提供多个不同的网站。

<img src="./assets/CleanShot%202026-12-08%20at%201.14.20%20PM.png" alt="CleanShot 2026-12-08 at 1.14.20 PM" style="zoom:80%;" />

Host Header 可以帮助 Server 判断 Client 想访问哪个网站。书中也特别强调，Host Header 对 Web Proxy Cache 非常重要，后面的 2.2.5 会进一步解释。

**3.5 Blank Line**

Header Lines 和 Entity Body 之间存在一个空行。

为什么需要这个空行？

因为 Header 的数量并不固定，Server 需要一种方式判断 Header 在哪里结束，以及 Body 从哪里开始。

HTTP/1.1 使用 CRLF 来表示一行的结束：

| Symbol | Full Name                   | Character |
| ------ | --------------------------- | --------- |
| CR     | Carriage Return             | `\r`      |
| LF     | Line Feed                   | `\n`      |
| CRLF   | Carriage Return + Line Feed | `\r\n`    |

连续两个 CRLF，即 `\r\n\r\n`，表示 Header 部分结束。

这是为了让程序能够准确地解析 HTTP Message，而不仅仅是为了让人类阅读起来更方便。

**3.6 Entity Body**

Entity Body（也经常简称 Body）用于携带实际传输的数据。

例如，用户填写一个 Registration Form，需要将 username 和 email 发送给 Server。

```
POST /register HTTP/1.1
Host: www.example.com
Content-Type: application/json
Content-Length: 44

{"username":"Alex","email":"a@example.com"}
```

这里的 JSON 就是 Entity Body。

书中特别比较了 GET 和 POST 如何携带 Form Data。

![CleanShot 2026-12-08 at 1.14.46 PM](./assets/CleanShot%202026-12-08%20at%201.14.46%20PM.png)

一般情况下，GET 不携带 Body，而 POST 可以通过 Body 携带数据。不过，是否携带 Body 并不是区分 GET 和 POST 的根本标准，它们的 Method semantics 才是。

**4. HTTP Response Message**

Server 接收到 HTTP Request，处理请求之后，就会返回 HTTP Response。

**4.1 Example**

根据书中的 Response 示例：

```
HTTP/1.1 200 OK
Connection: close
Date: Mon, 21 Oct 2024 18:58:21 GMT
Server: Apache/2.2.3 (CentOS)
Last-Modified: Sun, 20 Oct 2024 13:20:46 GMT
Content-Length: 6821
Content-Type: text/html

<html>
    ...
</html>
```

**4.2 General Format**

书中的 Figure 2.9（Page 94）展示了 HTTP Response Message 的结构。

![CleanShot 2026-12-08 at 1.15.04 PM](./assets/CleanShot%202026-12-08%20at%201.15.04%20PM.png)

![CleanShot 2026-12-08 at 1.15.16 PM](./assets/CleanShot%202026-12-08%20at%201.15.16%20PM.png)

你会发现，HTTP Response 和 HTTP Request 的结构非常相似，主要区别在于第一行。

**4.3 Status Line**

```
HTTP/1.1 200 OK
```

Status Line 包含三个 fields：

| Field         | Example    | Meaning                   |
| ------------- | ---------- | ------------------------- |
| Version       | `HTTP/1.1` | HTTP version              |
| Status Code   | `200`      | 请求的处理结果            |
| Reason Phrase | `OK`       | 对 Status Code 的文字描述 |

为什么需要 Status Code？

因为 Client 需要根据 Server 的处理结果决定下一步的行为，而不仅仅是接收数据。

书中介绍了以下几个 Status Code：

| Status Code                    | Meaning                              |
| ------------------------------ | ------------------------------------ |
| 200 OK                         | 请求成功                             |
| 301 Moved Permanently          | 资源已经永久移动到新的 URL           |
| 400 Bad Request                | Server 无法正确理解 Request          |
| 404 Not Found                  | 找不到请求的资源                     |
| 505 HTTP Version Not Supported | Server 不支持请求使用的 HTTP version |

补充理解：Status Code 可以进一步分为五大类。

![CleanShot 2026-12-08 at 1.15.41 PM](./assets/CleanShot%202026-12-08%20at%201.15.41%20PM.png)

**4.4 Header Lines**

Response Header 用于向 Client 提供有关 Response 和返回资源的额外信息。

| Header           | Purpose                       |
| ---------------- | ----------------------------- |
| `Connection`     | 如何处理 TCP connection       |
| `Date`           | Response 生成的时间           |
| `Server`         | Server software 的信息        |
| `Last-Modified`  | 资源最后被修改的时间          |
| `Content-Length` | Body 的 byte 数量（在本例中） |
| `Content-Type`   | Body 的数据类型               |

其中有两个 Header 特别重要。

*Content-Type*

Server 可以返回各种不同类型的数据，但是 Browser 如何知道应该怎样处理它们？

这就是 `Content-Type` 的作用。

![CleanShot 2026-12-08 at 1.15.55 PM](./assets/CleanShot%202026-12-08%20at%201.15.55%20PM.png)

作者特别强调：资源的类型是通过 `Content-Type` 正式声明的，而不是通过 file extension 来决定的。

*Content-Length*

```
Content-Length: 6821
```

表示这个例子中的 Response Body 有 6821 bytes。

为什么需要这个信息？

因为 TCP 提供的是连续的 byte stream，尤其是在 Persistent Connection 中，接收方不能单纯依靠 connection 关闭来判断一个 Message 是否已经结束。

`Content-Length` 是 HTTP/1.1 用来确定 Body 边界的方式之一。

**4.5 Entity Body**

Entity Body 包含 Server 实际返回的数据，例如 HTML、JSON、Image 或 Video。

假设 Browser 请求的是一个 HTML file，那么 Body 就可能是：

```
<html>
    <body>
        <h1>Hello World</h1>
    </body>
</html>
```

Browser 接收到 HTTP Response 后，会根据 Header 和 Body 的内容进行相应的处理。

**5. HTTP Request vs HTTP Response**

![CleanShot 2026-12-08 at 1.16.11 PM](./assets/CleanShot%202026-12-08%20at%201.16.11%20PM.png)

**6. Try it yourself**

书中最后建议使用 `curl` 来观察真实的 HTTP Request 和 HTTP Response。

你可以在 MacBook 的 Terminal 执行书中的命令：

```
curl -v http://gaia.cs.umass.edu/kurose_ross/index.php
```

`-v` 代表 Verbose Mode，可以显示详细的通信信息。

在输出中，`>` 表示发送的 Request，`<` 表示接收的 Response。

你也可以使用 Browser 的 Developer Tools → Network，选择其中一个 Request，观察 Headers、Payload 和 Response。

**Execution Result（示意输出）**

```
> GET / HTTP/1.1
> Host: example.com
> User-Agent: curl/8.7.1
> Accept: */*
>
< HTTP/1.1 200 OK
< Content-Type: text/html
< Content-Length: 1256
<
<!DOCTYPE html>
<html>
...
</html>
```

**7. What is the author trying to tell you?**

作者并不是要求你记住所有 HTTP Header，而是希望你理解，**Application-Layer Protocol 不仅规定通信双方应该做什么，也规定它们交换的信息应该如何组织。**

HTTP Message 就是 Browser 和 Web Server 之间共同遵守的通信格式。

**8. What should you remember?**

- HTTP 有两种 Message：Request Message 和 Response Message。
- Request Line 包含 Method、URL 和 Version。
- Status Line 包含 Version、Status Code 和 Reason Phrase。
- Header 用于携带 Metadata。
- Blank Line 用于分隔 Header 和 Body。
- Entity Body 用于携带实际数据。
- `Content-Type` 描述数据类型，`Content-Length` 可以描述数据的 byte 数量。
- HTTP/1.1 使用 text-based Message Format，而 HTTP/2 和 HTTP/3 使用不同的 binary encoding 机制，后面的章节会介绍。

**最核心的理解：HTTP 定义数据的表达方式和通信规则，TCP 则为 HTTP/1.1 提供可靠的数据传输服务。**



### 2.2.4 User-Server Interaction: Cookies

**1. What is this section about?**

这一节（教材第 95–97 页）主要讨论一个 Web 中非常 fundamental 的问题：

**HTTP 是一个 Stateless Protocol，但是为什么网站能够记住用户？**

例如：

- 为什么登录 Gmail 后，切换页面不需要重新登录？
- 为什么在 Amazon 加入购物车的商品，第二天仍然存在？
- 为什么网站能够根据你过去的浏览记录推荐商品？
- 为什么关闭 Browser 后，再次打开网站可能仍然处于登录状态？

这些功能都可以通过 Cookies 实现。

作者希望通过这一节，让你理解如何在 Stateless HTTP 之上建立一个具有 State 的 User Session。

**2. Why do we need Cookies?**

**2.1 HTTP is a Stateless Protocol**

在前面的章节，作者提到 HTTP 是一个 Stateless Protocol。

这里的 **State** 指的是过去交互中产生、并且可能影响未来交互的信息。

HTTP 本身不要求 Server 记住 Client 之前发送过的 Request。每一个 HTTP Request 都可以被独立处理。

假设没有任何额外的用户识别机制，你访问一个购物网站：

![CleanShot 2026-12-08 at 2.09.51 PM](./assets/CleanShot%202026-12-08%20at%202.09.51%20PM.png)

虽然你在第一个 Request 已经成功登录，但是当你发送第三个 Request 时，Server 无法仅凭这个 Request 判断你就是刚才登录成功的用户。

**2.2 为什么 HTTP 要设计成 Stateless？**

因为 Stateless 的设计能够简化 Server。

如果 HTTP 本身要求 Server 保存所有 Client 的交互历史，那么 Server 就需要管理大量 State，并处理连接中断、State 恢复以及资源清理等问题。

Stateless 的设计让 Server 更容易独立处理大量 Request。

但是，这就产生了一个矛盾：

| HTTP 的设计          | Web Application 的需求    |
| -------------------- | ------------------------- |
| Request 可以独立处理 | 需要关联多个 Request      |
| 不要求记住用户       | 需要维持登录状态          |
| 不要求保存交互历史   | 需要保存购物车            |
| Stateless            | 需要 Stateful Interaction |

因此，我们需要一种机制，在保留 HTTP Stateless 特性的同时，让 Web Application 能够识别用户。

**Cookies 就是解决这个问题的机制之一。**

**3. What is a Cookie?**

Cookie 是一小段由 Browser 保存的数据。它通常由 Server 设置，并在后续符合条件的 HTTP Request 中由 Browser 自动发送给 Server。

你可以把 Cookie 理解成一张会员卡。

![CleanShot 2026-12-08 at 2.10.11 PM](./assets/CleanShot%202026-12-08%20at%202.10.11%20PM.png)

你第一次到商店时，商店给你一张会员卡，编号为 `1678`。

以后每次进入商店，你只需要出示会员卡，商店就可以根据编号查询你的资料。

你不需要每一次都重新介绍自己。

Cookie 的基本设计思想也是如此。

**4. The Four Components of Cookie Technology**

作者指出，Cookie Technology 由四个部分组成。

| Component           | Function                               |
| ------------------- | -------------------------------------- |
| `Set-Cookie` Header | Server 告诉 Browser 保存 Cookie        |
| `Cookie` Header     | Browser 将 Cookie 发送给 Server        |
| Cookie File         | Browser 在 Client 端管理和保存 Cookie  |
| Back-end Database   | Server 保存与 Cookie ID 关联的用户信息 |

注意，前两个是 HTTP Header，第三个属于 Client 端，第四个属于 Server 端。

这四个部分共同构成教材所介绍的 Cookie 使用机制。

**5. How do Cookies work?**

教材第 96 页的 **Figure 2.10 — Keeping user state with cookies** 使用 Susan 访问 Amazon 的例子来解释整个过程。

![CleanShot 2026-12-08 at 2.10.34 PM](./assets/CleanShot%202026-12-08%20at%202.10.34%20PM.png)

**Step 1: User visits the website for the first time**

Susan 第一次访问 Amazon。

Browser 发送一个普通的 HTTP Request：

```
GET /home HTTP/1.1
Host: amazon.com
```

Server 为 Susan 生成一个唯一的 ID，例如 `1678`，并在 Back-end Database 创建一条记录。

| User ID | Shopping Cart | Browsing History |
| ------- | ------------- | ---------------- |
| 1678    | Empty         | /home            |

然后 Server 返回 HTTP Response：

```
HTTP/1.1 200 OK
Set-Cookie: user_id=1678
```

`Set-Cookie` 是一个 HTTP Response Header，用来告诉 Browser 保存指定的 Cookie。

**Step 2: Browser stores the Cookie**

Browser 收到 Response 后，发现其中包含 `Set-Cookie` Header，于是自动保存 Cookie。

假设 Susan 之前也访问过 eBay，那么 Browser 中可能保存着：

| Website    | Cookie         |
| ---------- | -------------- |
| ebay.com   | `user_id=8734` |
| amazon.com | `user_id=1678` |

Browser 会管理不同 Website 的 Cookies，而不是将所有 Cookies 随意发送给任何 Website。

**Step 3: Browser sends the Cookie in subsequent requests**

当 Susan 点击 Amazon 的商品页面时，Browser 自动附带相应的 Cookie：

```
GET /products HTTP/1.1
Host: amazon.com
Cookie: user_id=1678
```

Server 收到 Request 后：

```
读取 Cookie
     ↓
获得 User ID: 1678
     ↓
查询 Back-end Database
     ↓
获取对应的 User State
     ↓
处理 Request
```

现在 Server 就知道这个 Request 与之前编号为 `1678` 的访问者有关。

**Step 4: User returns one week later**

假设一个星期后，Susan 再次访问 Amazon。

只要 Cookie 没有过期或被删除，Browser 就可以继续发送：

```
GET /home HTTP/1.1
Host: amazon.com
Cookie: user_id=1678
```

Server 仍然可以根据 `1678` 找到之前保存的信息，即使之前的 TCP Connection 早已关闭。

这就是为什么网站能够跨越不同的 HTTP Request，甚至不同的访问时间，识别同一个 Browser。

**6. What are Cookies used for?**

教材主要介绍以下用途：

| Use case            | Explanation                            |
| ------------------- | -------------------------------------- |
| User Identification | 识别之前访问过网站的用户               |
| Authentication      | 维持用户的登录状态                     |
| Shopping Cart       | 保存用户准备购买的商品                 |
| Personalization     | 根据用户之前的行为提供个性化内容       |
| User Tracking       | 记录用户访问过哪些页面、访问顺序和时间 |

这里有一个重要的概念：**识别用户不一定代表知道用户的真实身份。**

即使 Susan 没有注册账号，Amazon 也可以知道编号为 `1678` 的访问者浏览过哪些商品。

当 Susan 注册账号并提供个人资料之后，Server 就有可能将之前的 Browsing History 与她的真实身份关联起来。

这也是作者在本节最后提到的 Privacy 问题。

**7. Cookies and Sessions**

这是整节最重要的设计思想：

**Cookies can be used to create a user session layer on top of stateless HTTP.**

HTTP 本身依然是 Stateless 的。我们没有改变 HTTP 的基本设计，而是利用 Cookies 在 Application 层建立能够关联多个 Request 的机制。

**8. Privacy Concerns**

作者最后强调，Cookies 虽然改善了 User Experience，但也带来了 Privacy 问题。

Website 可以利用 Cookies 记录用户的浏览行为，并将这些行为与用户提供的个人资料关联起来。

例如，网站可能知道你浏览过什么商品、访问过哪些页面、什么时候访问，以及你对什么内容感兴趣。

这些信息可以用于个性化推荐，也可能被分享或出售给 Third Party。

所以 Cookies 本身并不是一种恶意技术，关键在于网站如何使用它们收集的信息。

**9. What should you remember?**

| Key Concept       | What to remember                                    |
| ----------------- | --------------------------------------------------- |
| Stateless HTTP    | HTTP 本身不要求保存过去的交互状态                   |
| Cookie            | Browser 保存并在符合条件的 Request 中发送的小段数据 |
| `Set-Cookie`      | Server → Browser                                    |
| `Cookie`          | Browser → Server                                    |
| Back-end Database | 可以保存与 Cookie ID 关联的 User State              |
| User Session      | 将多个独立的 HTTP Request 关联起来                  |
| Privacy           | Cookies 可以被用于 User Tracking                    |

**本节最核心的 takeaway：**

Cookies 不会把 HTTP 变成 Stateful Protocol，而是让 Web Application 能够在 Stateless HTTP 之上实现 Stateful Interaction。

理解这一点，你就理解了为什么 Cookies 存在，以及现代 Web Application 如何记住用户。

### 2.2.5 Browser Caching

这一节主要讨论一个问题：

**如果 Browser 之前已经从 Web Server 下载过某个资源，为什么下一次访问时还需要重新下载？**

作者通过 Browser Caching 介绍如何减少 HTTP Request 带来的 Network Delay，同时解决一个新的问题：如何确保本地保存的资源仍然是最新版本。

本节主要涉及三个核心概念：

- Browser Cache
- `Cache-Control`
- Conditional GET（`If-Modified-Since` 和 `304 Not Modified`）

**1. Why do we need Browser Caching?**

回顾 2.2.2 Non-Persistent and Persistent Connections。

对于一个需要新建 TCP Connection 的 HTTP Request，在忽略文件传输时间的情况下：

- 建立 TCP Connection 需要 1 RTT。
- 发送 HTTP Request 并收到 HTTP Response 需要 1 RTT。

RTT（Round-Trip Time）指的是一个小型 Packet 从 Client 到达 Server，再返回 Client 所需要的时间。

因此，传统 Non-Persistent HTTP 至少需要 2 RTT 才能开始收到所请求的资源。

但是，作者提出了一个很有意思的问题：我们能不能将获取资源所需要的 Network Delay 降低到 0？

答案是可以。**不是让网络传输变得无限快，而是直接避免不必要的网络传输。**

这就是 Browser Caching 的设计思想。

**2. What is Browser Caching?**

**Browser Caching** 是 Browser 将之前从 Web Server 获取的 Web Objects 保存在本地，以便之后重复使用的一种机制。

保存这些资源的空间称为 **Browser Cache**。

例如，假设你访问一个网站，该网站包含以下资源：

| Web Object   | Size   |
| ------------ | ------ |
| `index.html` | 20 KB  |
| `style.css`  | 50 KB  |
| `app.js`     | 200 KB |
| `logo.png`   | 500 KB |
| Total        | 770 KB |

**第一次访问网站**

![CleanShot 2026-12-08 at 2.40.56 PM](./assets/CleanShot%202026-12-08%20at%202.40.56%20PM.png)

**第二次访问网站**

假设所有资源仍然有效。

![CleanShot 2026-12-08 at 2.44.03 PM](./assets/CleanShot%202026-12-08%20at%202.44.03%20PM.png)

这样做有三个好处：

- 减少 user-perceived response time。
- 减少 Network Traffic 和 Bandwidth Consumption。
- 减少 Web Server 的负担。

这也解释了为什么很多网站第二次打开时，比第一次打开更快。

**3. The Problem with Browser Caching**

Browser Caching 虽然提高了效率，却引入了一个新的问题：**Cache Freshness**。

假设你第一次访问网站时下载了 `logo.png`。

![CleanShot 2026-12-08 at 2.44.19 PM](./assets/CleanShot%202026-12-08%20at%202.44.19%20PM.png)

第二天，网站开发者更新了 `logo.png`，但是你的 Browser Cache 仍然保存着旧版本。

如果 Browser 永远使用 Cache，你就永远看不到新的 Logo。

这样的旧资源称为 **Stale Cache**。

因此，HTTP 必须提供一种机制，让 Browser 知道什么时候可以直接使用 Cache，什么时候需要联系 Server。

作者在这里介绍了两种机制：`Cache-Control` 和 `Conditional GET`。

**4. Cache-Control**

`Cache-Control` 是一个 HTTP Header。本节主要讨论它在 HTTP Response 中的用途，即让 Server 告诉 Browser 应该如何管理 Cache。

**4.1 `max-age`**

假设 Server 返回：

```
HTTP/1.1 200 OK
Content-Type: image/png
Cache-Control: max-age=3600
```

`max-age=3600` 表示这个 Response 在 3600 秒（1 小时）内可以被视为 Fresh。

![CleanShot 2026-12-08 at 2.44.38 PM](./assets/CleanShot%202026-12-08%20at%202.44.38%20PM.png)

在这一个小时内，Browser 通常不需要发送新的 HTTP Request 就可以使用该资源。

一个小时后，Cache 成为 Stale，Browser 通常需要联系 Server 进行验证。

注意：过期不代表资源一定发生了改变，也不代表 Browser 必须立即删除它。

**4.2 `no-store`**

```
HTTP/1.1 200 OK
Cache-Control: no-store
```

这表示 Server 不允许 Browser 将这个 HTTP Response 存入 Cache。

下一次需要该资源时，Browser 必须重新发送 HTTP Request。

例如，包含敏感信息的 Response 可能会使用这个设置。

以上两种 Directive 对应课本第 98 页的 Cache-Control 内容。

**5. Conditional GET**

**5.1 为什么需要 Conditional GET？**

假设一个 5 MB 的图片已经超过了 `max-age`，但是 Server 实际上没有修改这张图片。

如果 Browser 重新下载完整的 5 MB 图片，就会浪费 Bandwidth。

因此，与其直接要求 Server 重新发送文件，不如先问 Server：

**这个文件有没有改变？如果没有，我就继续使用本地的版本。**

这就是 Conditional GET 的设计思想。

它本质上仍然是一个 HTTP GET，只不过附带了一个条件。

**5.2 `If-Modified-Since`**

课本使用 `kiwi.jpg` 作为例子。

假设 Browser 已经拥有该图片的旧版本，于是发送：

```
GET /fruit/kiwi.jpg HTTP/1.1
Host: www.exotiquecuisine.com
If-Modified-Since: Fri, 13 Sep 2024 09:23:24 GMT
```

`If-Modified-Since` 表达的意思是：只有在资源于指定时间之后发生修改时，才需要返回完整资源。

Server 收到 Request 后，有两种处理结果。

**5.3 两种可能的 Response**

![CleanShot 2026-12-08 at 2.44.58 PM](./assets/CleanShot%202026-12-08%20at%202.44.58%20PM.png)

![CleanShot 2026-12-08 at 2.45.12 PM](./assets/CleanShot%202026-12-08%20at%202.45.12%20PM.png)

**情况一：资源没有改变**

```
HTTP/1.1 304 Not Modified
```

Response 中没有 Response Body。Browser 继续使用已有的 Cache。

**情况二：资源已经改变**

```
HTTP/1.1 200 OK
Content-Type: image/jpeg

[New Image Data]
```

Server 返回完整的新资源，Browser 更新 Cache。

这里需要注意一个细节：课本将 `If-Modified-Since` 的时间简化描述为资源进入 Cache 的时间；实际 HTTP 实现中通常使用之前 Response 提供的 `Last-Modified` 时间。

**6. Complete Browser Caching Workflow**

<img src="./assets/CleanShot%202026-12-08%20at%202.45.37%20PM.png" alt="CleanShot 2026-12-08 at 2.45.37 PM" style="zoom:80%;" />

这是根据本节内容整理的简化 Workflow，假设已有 Cache 可以通过 `If-Modified-Since` 进行验证。

**7. Normal GET vs Conditional GET vs Fresh Cache**

|                       | Normal GET | Conditional GET（未修改） | Fresh Cache     |
| --------------------- | ---------- | ------------------------- | --------------- |
| 发送 HTTP Request     | Yes        | Yes                       | No              |
| Server 返回完整资源   | Yes        | No                        | No              |
| HTTP Status Code      | `200`      | `304`                     | 无新的 Response |
| Network Delay         | 有         | 有                        | 无              |
| Bandwidth Consumption | 较高       | 较低                      | 无网络传输      |

**Conditional GET 和直接使用 Fresh Cache 是不同的。** Conditional GET 仍然需要与 Server 通信，因此仍然会产生 Network Delay，只是避免了重新传输完整资源。

**8. What should you remember?**

| Terminology         | Meaning                             |
| ------------------- | ----------------------------------- |
| Browser Caching     | 在本地保存并重复使用 Web Objects    |
| Browser Cache       | 保存 Web Objects 的本地空间         |
| Fresh Cache         | 仍然可以直接使用的 Cache            |
| Stale Cache         | 已过期、可能需要重新验证的 Cache    |
| `Cache-Control`     | 指定 Cache 的管理规则               |
| `max-age`           | 指定 Response 可以保持 Fresh 的时间 |
| `no-store`          | 禁止保存 Response                   |
| Conditional GET     | 带有条件的 HTTP GET                 |
| `If-Modified-Since` | 根据资源修改时间进行验证            |
| `304 Not Modified`  | 资源没有改变，可以继续使用 Cache    |

**9. What is the author trying to teach you?**

这一节不仅仅是在介绍几个 HTTP Headers，更是在介绍 Computer Science 中一个非常重要的设计思想：

**用 Storage 换取 Performance。**

我们使用额外的本地 Storage 保存之前获取的数据，从而减少未来重复获取数据的成本。但与此同时，我们也必须解决数据是否仍然有效的问题。

这种设计思想不仅存在于 Browser Caching，也广泛存在于 CPU Cache、Database Caching、Redis 和 CDN 中。

它们都在解决同一个基本问题：既然已经获取过数据，为什么还要付出同样的成本再获取一次？

### 2.2.6 HTTP/2

**1. What is this section about?**

这一节主要解释 **为什么 HTTP/1.1 已经能够正常工作，我们却还需要设计 HTTP/2？**

HTTP/1.1 在 1997 年正式标准化，而 HTTP/2 在 2015 年正式标准化。随着 Web Application 越来越复杂，一个 Web Page 所包含的图片、视频、CSS、JavaScript 等资源越来越多，HTTP/1.1 的传输方式逐渐成为性能瓶颈。

HTTP/2 的主要设计目标是：

- Request and Response Multiplexing
- 减少 Head-of-Line (HOL) Blocking
- Request Prioritization
- Server Push
- HTTP Header Compression

最重要的是，**HTTP/2 并没有改变 HTTP 的基本语义，而是重新设计了 HTTP Message 的格式和传输方式。**

**2. Why do we need HTTP/2?**

**2.1 回顾 HTTP/1.1**

在 Section 2.2.2，我们已经学习过 HTTP Connection 的演变。

| Version  | Connection 机制                                              |
| -------- | ------------------------------------------------------------ |
| HTTP/1.0 | 默认每个 Object 使用独立的 TCP Connection                    |
| HTTP/1.1 | 默认使用 Persistent TCP Connection                           |
| HTTP/2   | 使用 Multiplexing，让多个 Request 和 Response 共享 TCP Connection |

HTTP/1.1 引入 Persistent Connection，意味着 Browser 不再需要为每一个 Object 重新建立 TCP Connection。

假设一个 Web Page 包含以下资源：

![CleanShot 2026-12-08 at 3.56.03 PM](./assets/CleanShot%202026-12-08%20at%203.56.03%20PM.png)

在 HTTP/1.1 中，这些 Object 可以通过同一个 Persistent TCP Connection 传输。

这样虽然减少了建立 TCP Connection 的开销，却产生了另一个问题。

**2.2 Head-of-Line (HOL) Blocking**

假设 Browser 已经获得 `index.html`，接下来请求其他四个 Object，而 Server 按照请求顺序返回 Response。

![CleanShot 2026-12-08 at 3.56.22 PM](./assets/CleanShot%202026-12-08%20at%203.56.22%20PM.png)

问题在于：

即使 `style.css` 只有 10 KB，它仍然需要等待 10 MB 的 Video 传输完成，才能获得完整的 Response。

这种排在最前面的任务阻碍后面任务的现象，就叫作 **Head-of-Line Blocking（HOL Blocking）**。

- Head of Line：排在队伍最前面的 Object。
- Blocking：阻碍后面的 Object。

对于用户而言，这意味着即使网页上的某些资源非常小，也可能需要等待很长时间才能显示。

**2.3 HTTP/1.1 的解决办法**

Browser 开发者想到一个解决办法：既然一个 TCP Connection 会产生阻塞，那就建立多个 TCP Connection。

![CleanShot 2026-12-08 at 3.56.39 PM](./assets/CleanShot%202026-12-08%20at%203.56.39%20PM.png)

这样 CSS、JavaScript 和图片就不需要等待 Video 完成传输。

> **HTTP/1.1 使用多个 TCP Connection，不就变回 HTTP/1.0 了吗？**
>
> 看起来很相似，但实际上有一个本质区别：**TCP Connection 能不能被重复使用。**
>
> **HTTP/1.0 — Non-Persistent Connection**
>
> 默认情况下，每传输一个 Object，就建立一个新的 TCP Connection，传输完成后关闭。
>
> ![CleanShot 2026-12-08 at 4.03.51 PM](./assets/CleanShot%202026-12-08%20at%204.03.51%20PM.png)
>
> **HTTP/1.1 — Multiple Persistent Connections**
>
> HTTP/1.1 可以同时建立多个 TCP Connection，但每一个 TCP Connection 都可以重复使用。
>
> ![CleanShot 2026-12-08 at 4.04.11 PM](./assets/CleanShot%202026-12-08%20at%204.04.11%20PM.png)

但是，这种解决办法又带来了两个问题：

**Problem 1 — Server Resource Consumption**

每一个 TCP Connection 都需要 Server 维护 Socket、Buffer 和 Connection State。Connection 越多，Server 需要消耗的资源就越多。

**Problem 2 — Bandwidth Fairness**

TCP Congestion Control 大致倾向于让共享同一个 Bottleneck Link 的 TCP Connection 获得相近的 Bandwidth。

假设两个 Browser 共享一个 70 Mbps 的 Bottleneck Link：

<img src="./assets/CleanShot%202026-12-08%20at%203.56.54%20PM.png" alt="CleanShot 2026-12-08 at 3.56.54 PM" style="zoom:80%;" />

Browser A 通过建立更多 TCP Connection，获得了更多 Bandwidth。实际 Bandwidth 分配不一定完全平均，但这就是作者想说明的问题。

因此，HTTP/2 希望做到：

**尽可能使用一个 TCP Connection，同时避免不同 HTTP Response 之间的 HOL Blocking。**

**3. HTTP/2 Framing**

这是整节内容中**最重要的设计**。

HTTP/2 的设计者提出一个想法：为什么一定要传输完一个完整的 HTTP Response，才能传输下一个 HTTP Response？

能不能将每个 HTTP Message 拆成许多小部分，然后交替传输？

**3.1 What is a Frame?**

Frame 是 HTTP/2 中用于通信的基本单位。

HTTP/2 会通过一个称为 **Binary Framing Sublayer** 的机制，将 HTTP Message 拆分成多个 Frame。

![CleanShot 2026-12-08 at 3.57.17 PM](./assets/CleanShot%202026-12-08%20at%203.57.17%20PM.png)

简单来说，HTTP/2 不再以完整的 HTTP Message 作为交替传输的单位，而是以更小的 Frame 作为单位。

> HTTP/2 Framing 和 TCP Segmentation 是两个不同 Layer 的操作。
>
> ![CleanShot 2026-12-08 at 4.05.06 PM](./assets/CleanShot%202026-12-08%20at%204.05.06%20PM.png)

**3.2 What is Multiplexing?**

Multiplexing 指的是让多个 HTTP Request 和 Response 共享同一个 TCP Connection，并且允许它们的 Frame 交替传输（Interleaving）。

假设有三个 Object：

| Object     | Frames                 |
| ---------- | ---------------------- |
| Video      | V1、V2、V3、V4、V5、V6 |
| CSS        | C1、C2                 |
| JavaScript | J1、J2                 |

以下是两种传输方式的区别。

![CleanShot 2026-12-08 at 3.57.47 PM](./assets/CleanShot%202026-12-08%20at%203.57.47%20PM.png)

- **HTTP/1.1：** Video 完成，CSS 和 JavaScript 还没开始传输。
- **HTTP/2：** CSS 和 JavaScript 已经完成，Video 仍在传输。

虽然总共传输的数据量基本相同，但是 Browser 可以更早处理较小的 Object，从而减少 User-Perceived Latency。

**3.3 书本中的例子**

在 Page 100，作者假设一个 Web Page 包含：

- 1 个大型 Video：1,000 Frames。
- 8 个小型 Object：每个 2 Frames。

比较所有小型 Object 完成传输所需要的时间：

![CleanShot 2026-12-08 at 4.00.00 PM](./assets/CleanShot%202026-12-08%20at%204.00.00%20PM.png)

这就是作者强调 Framing 是 HTTP/2 最重要改进的原因。

**3.4 Browser 怎么知道 Frame 属于哪个 Object？**

补充一个书本没有详细展开的概念：**Stream**。

在 HTTP/2 中，一个 Stream 是 TCP Connection 内部独立的逻辑通信通道。每个 Stream 拥有自己的 Stream ID。

![CleanShot 2026-12-08 at 4.00.22 PM](./assets/CleanShot%202026-12-08%20at%204.00.22%20PM.png)

当 Browser 收到 Frame 时，它可以根据 Stream ID 判断这个 Frame 属于哪个 Stream，并重新组装成原来的 HTTP Message。

因此，即使不同 Object 的 Frame 混合传输，也不会混淆。

**4. Binary Protocol**

HTTP/1.1 是 Text-based Protocol，而 HTTP/2 使用 Binary Protocol。

例如，HTTP/1.1 Request 可以直接用人类可阅读的文字表示：

```
GET /index.html HTTP/1.1
Host: example.com
Accept: text/html
```

HTTP/2 则使用具有明确结构的 Binary Frame 传输这些信息。

![CleanShot 2026-12-08 at 4.00.44 PM](./assets/CleanShot%202026-12-08%20at%204.00.44%20PM.png)

为什么采用 Binary Protocol？

因为固定的结构更方便程序读取和解析，可以减少部分传输开销，也不容易产生 Parsing Error。

注意：HTTP/1.1 最终也是以 Bits 传输的。这里 Text-based 和 Binary 的区别在于 **Protocol Encoding Format**，而不是数据是否由 0 和 1 组成。

上面的 Frame Structure 是为了帮助理解而补充的细节。

**5. Response Message Prioritization**

有了 Multiplexing 后，又产生了一个新的问题：如果多个 Stream 都有 Frame 等待传输，Server 应该优先发送哪一个？

例如，CSS 通常比网页底部的视频更早被 Browser 需要。

![CleanShot 2026-12-08 at 4.01.05 PM](./assets/CleanShot%202026-12-08%20at%204.01.05%20PM.png)

按照书本介绍的原始 HTTP/2 Prioritization 设计，Client 可以：

- 指定 Weight，范围为 1–256。
- 指定不同 Stream 之间的 Dependency。

Server 可以根据这些信息安排 Frame 的传输顺序和资源分配，从而让重要资源更早到达 Browser。

**6. Server Push**

传统 HTTP 采用 Request-Response Model，即 Client 主动请求，Server 才返回对应资源。

但是 Server 在返回 HTML 时，有时已经知道 Browser 接下来需要哪些 Object。

例如：

```
<link rel="stylesheet" href="style.css">
<script src="script.js"></script>
```

既然 Server 已经知道 Browser 需要 CSS 和 JavaScript，为什么还要等待 Browser 发出 Request？

这就是 Server Push 的设计动机。

![CleanShot 2026-12-08 at 4.01.22 PM](./assets/CleanShot%202026-12-08%20at%204.01.22%20PM.png)

Server Push 的核心思想是主动发送 Client 可能需要的资源，从而减少额外的 Latency。

**7. Header Compression**

多个 HTTP Request 经常包含大量重复的 Header，例如：

```
Host: example.com
User-Agent: Mozilla/5.0
Accept: */*
Cookie: sessionId=abc123
```

每次都完整发送这些重复信息，会浪费 Bandwidth。

HTTP/2 使用 **HPACK** 来压缩 HTTP Headers，减少需要传输的数据量。

书本只将 Header Compression 列为设计目标，没有详细介绍 HPACK 的内部机制，目前不需要深入学习。

**8. HTTP/1.1 vs HTTP/2**

| Feature                    | HTTP/1.1                        | HTTP/2         |
| -------------------------- | ------------------------------- | -------------- |
| Application-Layer Protocol | HTTP                            | HTTP           |
| Transport-Layer Protocol   | TCP                             | TCP            |
| Connection                 | Persistent                      | Persistent     |
| Parallel TCP Connections   | 经常使用多个                    | 尽可能使用一个 |
| Encoding                   | Text-based                      | Binary         |
| Multiplexing               | 不支持 Frame-level Multiplexing | 支持           |
| HTTP-level HOL Blocking    | 存在                            | 大幅缓解       |
| Request Prioritization     | 无内置机制                      | 支持           |
| Server Push                | 不支持                          | 支持           |
| Header Compression         | 无内置机制                      | HPACK          |
| HTTP Methods               | GET、POST 等                    | 不变           |
| Status Codes               | 200、404 等                     | 不变           |

这里按照教材介绍的 HTTP/2 原始设计进行比较。实际现代实现中的 Prioritization 和 Server Push 支持情况可能有所不同。

**9. Does HTTP/2 completely solve HOL Blocking?**

并没有。

HTTP/2 解决的主要是 **Application-Layer HOL Blocking**。

由于 HTTP/2 仍然建立在 TCP 之上，而 TCP 必须按顺序交付数据，如果发生 Packet Loss，同一个 TCP Connection 内的多个 Stream 仍然可能受到影响。

![CleanShot 2026-12-08 at 4.02.04 PM](./assets/CleanShot%202026-12-08%20at%204.02.04%20PM.png)

这也是下一节 **2.2.7 HTTP/3 and QUIC** 所要进一步解决的问题。

**10. What is the author trying to say?**

作者真正想传达的不只是 HTTP/2 增加了哪些 Feature，而是让你理解 Network Protocol 如何随着 Application 的需求不断演变。

![CleanShot 2026-12-08 at 4.02.21 PM](./assets/CleanShot%202026-12-08%20at%204.02.21%20PM.png)

每一代 HTTP 都在尝试解决上一代所留下的问题。

**11. What should you remember?**

学习完这一节，你应该掌握以下六个核心知识点：

1. **Motivation** — HTTP/1.1 存在 HOL Blocking 和使用多个 TCP Connection 所带来的问题。
2. **Framing** — HTTP/2 将 HTTP Message 拆分成较小的 Frame。
3. **Multiplexing** — 多个 Stream 的 Frame 可以在同一个 TCP Connection 上交替传输。
4. **Binary Encoding** — 使用结构化的 Binary Format，提高 Parsing Efficiency。
5. **Additional Features** — Request Prioritization、Server Push、Header Compression。
6. **Limitation** — HTTP/2 仍然使用 TCP，因此 TCP-level HOL Blocking 依然存在。

**一句话总结：**

HTTP/2 没有重新定义 HTTP Request 和 Response 的含义，而是通过 Binary Framing 和 Multiplexing，重新设计了它们的传输方式，让多个 HTTP Message 可以更高效地共享同一个 TCP Connection。

### 2.2.7 HTTP/3 and QUIC

这一节（课本第 101–105 页）主要讲解 HTTP 的进一步演化，以及为什么 HTTP/3 放弃了长期以来使用的 TCP，转而使用建立在 UDP 之上的 QUIC。

作者希望你理解的并不只是 HTTP/3 增加了什么功能，而是：

**当 Application Layer 的优化遇到 Transport Layer 的设计限制时，我们为什么需要重新设计底层的通信协议？**

**1. Background：为什么需要 HTTP/3？**

首先回顾 HTTP 的演化过程：

| Version  | 主要改进                                             | 底层协议      |
| -------- | ---------------------------------------------------- | ------------- |
| HTTP/1.0 | 基本的 Request-Response 机制                         | TCP           |
| HTTP/1.1 | Persistent Connection                                | TCP           |
| HTTP/2   | Binary Framing、Multiplexing                         | TCP           |
| HTTP/3   | 更快的 Connection Establishment、Independent Streams | QUIC over UDP |

你会发现，HTTP/1.0 到 HTTP/2 虽然经历了许多改进，但始终依赖 TCP。

HTTP/2 已经能够在同一个 TCP Connection 中交错传输多个 HTTP Response。

但是，随着 Web Application 越来越复杂，TCP 本身的某些设计开始限制 HTTP 的性能。

主要有两个问题：

- 建立安全连接需要额外的 Handshake，造成 Latency。
- Packet Loss 会导致 TCP-level Head-of-Line Blocking（HOL Blocking）。

HTTP/3 的诞生，就是为了进一步解决这些问题。

**2. What is QUIC?**

QUIC 最初由 Google 开发，课本使用的名称是 **Quick UDP Internet Connections**，并于 2021 年通过 RFC 9000 标准化。

QUIC 是一个建立在 UDP 之上的 Transport Protocol，旨在提供可靠、安全、低延迟的数据传输服务。

**2.1 HTTP/3、QUIC 和 UDP 的关系**

课本 Figure 2.11 展示了传统 HTTP 与 HTTP/3 的 Protocol Stack 区别。

![CleanShot 2026-12-08 at 4.57.08 PM](./assets/CleanShot%202026-12-08%20at%204.57.08%20PM.png)

![CleanShot 2026-12-08 at 4.57.25 PM](./assets/CleanShot%202026-12-08%20at%204.57.25%20PM.png)

这里每个 Protocol 都有自己的职责：

| Protocol | Responsibility                                     |
| -------- | -------------------------------------------------- |
| HTTP     | 定义 Client 和 Server 如何交换 Request 和 Response |
| TLS      | 提供 Encryption 和 Authentication                  |
| TCP      | 提供可靠、有序的数据传输                           |
| UDP      | 提供基本的数据传输，不保证数据送达                 |
| QUIC     | 在 UDP 之上实现可靠传输、安全性以及其他高级功能    |

**2.2 UDP 不是不可靠的吗？为什么 HTTP/3 使用 UDP？**

这是作者在这一节提出的一个重要问题。

HTTP 需要 Reliable Data Transfer，因为一个 HTML、CSS 或 JavaScript 文件如果缺少部分数据，就可能无法正常使用。

但是 UDP 本身不提供：

- Reliable Data Transfer
- Connection Establishment
- Congestion Control
- In-order Delivery

那么怎么办？

**既然 UDP 没有提供这些功能，我们就可以在 UDP 之上自己实现这些功能，并且采用不同于 TCP 的设计。**

这就是 QUIC 的核心设计思想。

![CleanShot 2026-12-08 at 4.58.15 PM](./assets/CleanShot%202026-12-08%20at%204.58.15%20PM.png)

所以，HTTP/3 使用 UDP，并不意味着 HTTP/3 是不可靠的。

Reliable Data Transfer 的职责从 TCP 转移到了 QUIC。

**2.3 QUIC 属于哪一个 Layer？**

课本特别区分了两个角度：

| Perspective           | QUIC                                          |
| --------------------- | --------------------------------------------- |
| Protocol Stack        | 建立在 UDP 之上的 Application Layer Sub-layer |
| Application Developer | 一个提供 Transport Layer Services 的 Protocol |

当 Developer 使用 QUIC Socket 时，QUIC 内部会使用 UDP Socket 来传输数据。

```
Application
     ↓
QUIC Socket
     ↓
QUIC Implementation
     ↓
UDP Socket
     ↓
Network
```

因此，Developer 不需要自己处理底层 UDP 的不可靠性。

**3. Why a New Transport Protocol?**

作者主要介绍了 QUIC 解决的两个问题。

**3.1 Problem 1：Double Handshake**

在了解这个问题之前，需要先认识三个 Terminology。

| Terminology | Meaning                                                      |
| ----------- | ------------------------------------------------------------ |
| Handshake   | Client 和 Server 在正式通信前交换信息，完成必要的准备工作    |
| TLS         | Transport Layer Security，负责建立安全通信                   |
| RTT         | Round-Trip Time，即数据从 Client 到 Server 再返回所需要的时间 |

*HTTP/2 的做法*

假设 Browser 想访问一个 HTTPS Website。

它首先需要建立 TCP Connection，然后执行 TLS Handshake，最后才能正常发送 HTTP Request。

*HTTP/3 的做法*

QUIC 将 Connection Establishment 和 TLS 1.3 Handshake 整合在一起，不需要两个独立的 Handshake 阶段。

![CleanShot 2026-12-08 at 4.58.48 PM](./assets/CleanShot%202026-12-08%20at%204.58.48%20PM.png)

对于之前已经连接过的 Server，QUIC 还可以使用保存的 Session 和 Encryption Parameters，实现 **0-RTT**，在符合条件时无需等待完整的 Handshake 就能发送早期数据。

这也是 QUIC 名称中 Quick 的设计含义之一。

**3.2 Problem 2：Head-of-Line Blocking (HOL Blocking)**

这是本节最值得理解的部分。

假设 Browser 需要向 Server 获取三个 Web Objects：

```
A = image.jpg
B = style.css
C = script.js
```

*HTTP/1.1*

假设使用单个 Connection 并按顺序返回 Response。如果 `image.jpg` 很大，那么后面的小文件就需要等待。

![CleanShot 2026-12-08 at 4.59.22 PM](./assets/CleanShot%202026-12-08%20at%204.59.22%20PM.png)

这就是 HTTP-level HOL Blocking。

*HTTP/2*

HTTP/2 将每个 HTTP Message 拆分成多个 Frame，然后通过 Multiplexing 交错发送。

![CleanShot 2026-12-08 at 4.59.36 PM](./assets/CleanShot%202026-12-08%20at%204.59.36%20PM.png)

这样就解决了前面的问题。

**但是，HTTP/2 的底层仍然是 TCP。**

TCP 提供的是一个 Reliable and Ordered Byte Stream。这意味着，即使后面的数据已经到达 Receiver，只要前面有数据缺失，TCP 就不能把缺失位置之后的数据交付给 Application。

假设 A1 所在的 TCP Packet 丢失，即使 B1 和 C1 已经成功到达，也可能需要等待 A1 对应的数据被 Retransmit。

*HTTP/3*

QUIC 不要求所有 Stream 共享同一个交付顺序，而是分别管理每个 Stream 的 Reliable Data Transfer。

因此，A Stream 的数据丢失，不需要阻止 B 和 C Stream 的数据交付。

下面可以模拟 Packet Loss，观察两者的区别。

![CleanShot 2026-12-08 at 4.59.54 PM](./assets/CleanShot%202026-12-08%20at%204.59.54%20PM.png)

这就是 QUIC 的 **Independent Streams**。

注意，QUIC 并没有消除 Packet Loss，而是避免某个 Stream 的 Packet Loss 直接阻塞其他独立 Stream 的数据交付。

**4. QUIC Services**

作者接下来从 Application Developer 的角度，介绍 QUIC 能提供哪些服务。

**4.1 Similarities with TCP**

虽然 QUIC 建立在 UDP 之上，但它提供的服务实际上更接近 TCP。

| Service                | Explanation                                        |
| ---------------------- | -------------------------------------------------- |
| Connection-oriented    | Client 和 Server 需要建立逻辑上的 Connection       |
| Reliable Data Transfer | 检测数据丢失，并通过 Retransmission 恢复数据       |
| Flow Control           | 避免 Sender 发送数据过快，超出 Receiver 的处理能力 |
| Congestion Control     | 避免发送过多数据导致 Network Congestion            |

**4.2 Additional Services**

除了以上功能，QUIC 还提供四个重要服务。

**① Built-in Encryption**

QUIC 内置 TLS 1.3，默认提供安全通信，不需要额外叠加独立的 TLS Protocol Layer。

**② Independent Data Streams**

一个 QUIC Connection 可以包含多个独立 Stream，减少 HOL Blocking 带来的影响。

**③ 0-RTT Handshake**

再次连接之前访问过的 Server 时，在符合条件的情况下，可以立即发送早期数据，减少 Latency。

**④ Connection Migration**

即使 Client 的 IP Address 发生变化，也有机会维持原来的 QUIC Connection。

例如，你正在使用手机观看 Video，随后离开家里，从 Wi-Fi 切换到 5G。

![CleanShot 2026-12-08 at 5.00.26 PM](./assets/CleanShot%202026-12-08%20at%205.00.26%20PM.png)

传统 TCP Connection 依赖 Source IP、Destination IP、Source Port 和 Destination Port 来识别 Connection。

而 QUIC 使用 Connection ID 来识别 Connection，因此可以支持 Connection Migration。

这对于经常切换网络的 Mobile Devices 特别有帮助。

**5. TCP vs UDP vs QUIC**

将三者放在一起比较，就更容易理解 QUIC 的定位。

| Feature                | UDP  | TCP  | QUIC       |
| ---------------------- | ---- | ---- | ---------- |
| Connection-oriented    | No   | Yes  | Yes        |
| Reliable Data Transfer | No   | Yes  | Yes        |
| In-order Delivery      | No   | Yes  | Per Stream |
| Flow Control           | No   | Yes  | Yes        |
| Congestion Control     | No   | Yes  | Yes        |
| Built-in Encryption    | No   | No   | Yes        |
| Independent Streams    | No   | No   | Yes        |
| 0-RTT Resumption       | N/A  | —    | Yes        |
| Connection Migration   | N/A  | No   | Yes        |

从这个表格可以看出，QUIC 并不是简单地选择 UDP 来代替 TCP，而是利用 UDP 作为基础，重新设计了一套更适合现代 Application 的 Transport Services。

**6. HTTP/3: Running the Web over QUIC**

现在理解了 QUIC，再回来看 HTTP/3 就很简单了。

HTTP/3 于 2022 年通过 RFC 9114 标准化。相比 HTTP/2，它最重要的架构变化就是使用 Persistent QUIC Connection 代替 Persistent TCP Connection。

![CleanShot 2026-12-08 at 5.00.46 PM](./assets/CleanShot%202026-12-08%20at%205.00.46%20PM.png)

HTTP/3 仍然保留我们熟悉的 HTTP Semantics，例如：

`GET`、`POST`、`PUT`、`DELETE`、Status Code、Header、Request 和 Response。

改变的主要是这些 HTTP Message 如何被编码和传输，而不是它们所表达的业务含义。

因此，作为 Backend Developer，你不需要因为 HTTP/3 而重新学习如何设计 REST API。

**7. What is the author trying to say?**

作者希望通过 HTTP 的演化，让你理解一个重要的 Computer Networking Design Principle：

**上层 Application 的性能，不仅取决于 Application Layer Protocol 本身，也取决于下层提供的 Transport Services。**

![CleanShot 2026-12-08 at 5.01.06 PM](./assets/CleanShot%202026-12-08%20at%205.01.06%20PM.png)

**8. What should you remember?**

| Key Concept          | What to remember                                   |
| -------------------- | -------------------------------------------------- |
| HTTP/3               | Runs over QUIC instead of TCP                      |
| QUIC                 | A secure, reliable transport protocol built on UDP |
| Reliability          | 由 QUIC 提供，而不是 UDP                           |
| Fast Handshake       | 整合 Connection Establishment 和 TLS 1.3           |
| Independent Streams  | 解决 TCP-level cross-stream HOL Blocking           |
| 0-RTT                | 减少再次连接时的等待时间                           |
| Connection Migration | 支持网络切换时维持 Connection                      |

**一句话总结：**

HTTP/3 通过使用建立在 UDP 之上的 QUIC，在保留 Reliable Data Transfer 的同时，解决传统 TCP 在安全连接建立和多 Stream 数据传输方面的局限。

补充阅读说明：课本对 Protocol Layer 和 HTTP Message Format 的描述有所简化；QUIC 在功能上属于 Transport Protocol，而 HTTP/3 的实际 Framing 和 Encoding 也与 HTTP/2 存在区别。上面的传输示例为辅助理解而简化，具体的 Reliable Data Transfer、Congestion Control 和 TLS 实现原理，可以留到 Chapter 3 和 Chapter 8 再深入学习。

> The core semantics of HTTP, such as methods, URLs, status codes, and the request-response model, remain largely unchanged across HTTP versions. The major differences lie in how HTTP messages are encoded, framed, and transmitted using the underlying transport protocols.

## 2.3 Electronic Mail in the Internet

这一节的主要目的不是马上介绍 SMTP 的具体工作机制，而是先建立对整个 **Internet E-mail System Architecture** 的认识：当你在 Gmail 点击 Send 时，Email 究竟经过了哪些系统，最终才到达对方的 Inbox？

**1. Background — 为什么需要 Electronic Mail System？**

Electronic Mail 是 Internet 最早期的 Application 之一。在 Internet 发展的初期，它曾经是最受欢迎的 Application，甚至比 Web 更早出现。

要理解它的设计，我们可以先思考一个基本问题。

假设 Alice 想发送一封 Email 给 Bob，最直接的设计似乎是：

![CleanShot 2026-12-10 at 10.05.18 AM](./assets/CleanShot%202026-12-10%20at%2010.05.18%20AM.png)

但是这样的设计存在几个问题：

- 如果 Bob 的电脑关机了怎么办？
- 如果 Bob 没有 Internet Connection 怎么办？
- 如果 Alice 发送失败，谁负责重新发送？
- 如果 Bob 想在不同的设备上阅读同一封 Email，Email 应该存在哪里？

因此，我们需要一个中间系统，负责接收、储存和转发 Email，而不是让两个人的电脑直接进行通信。

这就是 **Mail Server** 存在的意义。

Email 的一个重要设计思想是 **Asynchronous Communication**：Sender 和 Recipient 不需要同时在线，也能够完成通信。

**2. Three Major Components**

书中指出，Internet E-mail System 主要由三个部分组成：

| Component       | 主要职责                            |
| --------------- | ----------------------------------- |
| **User Agent**  | 让用户编写、发送、阅读和管理 Email  |
| **Mail Server** | 储存、接收和转发 Email              |
| **SMTP**        | 定义 Mail Server 之间如何传输 Email |

这三个部分共同构成整个 E-mail System。书中的 Figure 2.12 展示了多个 Mail Server 如何通过 SMTP 互相通信，以及每个 Mail Server 如何为多个 User Agent 提供服务。

<img src="./assets/CleanShot%202026-12-10%20at%2010.05.39%20AM.png" alt="CleanShot 2026-12-10 at 10.05.39 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-10%20at%2010.07.33%20AM.png" alt="CleanShot 2026-12-10 at 10.07.33 AM" style="zoom:80%;" />

接下来分别理解这三个部分。

**3. User Agent**

**什么是 User Agent？**

User Agent 是代表用户与 E-mail System 进行交互的 Software。

你平时使用的 Email Application，本质上就是一种 User Agent。

<img src="./assets/CleanShot%202026-12-10%20at%2010.07.52%20AM.png" alt="CleanShot 2026-12-10 at 10.07.52 AM" style="zoom:80%;" />

User Agent 提供以下功能：

| Function | 作用           |
| -------- | -------------- |
| Compose  | 编写新的 Email |
| Read     | 阅读 Email     |
| Reply    | 回复 Email     |
| Forward  | 转发 Email     |
| Save     | 保存 Email     |

**为什么叫 User Agent？**

从字面上理解：

- User：使用系统的人。
- Agent：代表某个人执行任务的 Software。

当你点击 Send 时，你不需要自己建立 Network Connection，也不需要手动执行 Protocol。User Agent 会代表你完成相关操作。

**User Agent 使用什么 Protocol？**

这里可以联系到前面学习的 Section 2.2 — HTTP。

当你通过 Browser 使用 Gmail 时，你实际上是在使用一个 HTTP-based User Agent。

![CleanShot 2026-12-10 at 10.08.07 AM](./assets/CleanShot%202026-12-10%20at%2010.08.07%20AM.png)

也就是说，你可以通过 HTTP（实际通常是 HTTPS）将 Email 提交给 Gmail 的服务，并从中获取 Email。

但是，Gmail 的 Mail Server 与其他 Mail Server 之间的 Email 传输，主要使用 SMTP。

**不要以为整个 Email 发送和接收过程都使用 SMTP。** 不同的通信阶段可以使用不同的 Application-Layer Protocol。

**4. Mail Server**

书中强调：

**Mail Server 是 E-mail Infrastructure 的核心。**

User Agent 主要负责用户交互，而 Mail Server 则负责背后真正的 Email 管理和传输工作。

每个 Mail Server 有两个非常重要的逻辑组成部分：

<img src="./assets/CleanShot%202026-12-10%20at%2010.08.23%20AM.png" alt="CleanShot 2026-12-10 at 10.08.23 AM" style="zoom:80%;" />

**4.1 Mailbox**

Mailbox 是 Mail Server 上属于某个用户的逻辑储存空间，用来管理和保存发送给该用户的 Email。

例如，一个 Gmail Mail Server 可以为多个用户管理各自的 Mailbox：

```
Mail Server
│
├── Alice's Mailbox
│   ├── Email 1
│   └── Email 2
│
├── David's Mailbox
│   └── Email 1
│
└── John's Mailbox
    ├── Email 1
    ├── Email 2
    └── Email 3
```

这里展示的是逻辑结构，并不代表 Mail Server 实际上一定使用这样的 File System Structure。

当别人发送 Email 给你时，Email 会被储存在你的 Mail Server 中。因此，即使你的手机关机了，也不影响 Mail Server 接收 Email。

当你打开 Gmail 时，User Agent 再从 Mail Server 获取 Email。

当然，Mail Server 不能让任何人随意访问你的 Mailbox，所以还需要进行 **Authentication**，确认访问者的身份，例如验证 Username 和 Password。

**4.2 Outgoing Message Queue**

Outgoing Message Queue 是用来暂时储存尚待发送的 Email 的地方。

为什么需要 Queue？

假设 Alice 已经点击 Send，但是 Bob 的 Mail Server 暂时无法访问。

如果没有 Queue，Email 可能直接发送失败，Alice 就必须自己重新发送。

有了 Queue，Alice 的 Mail Server 可以暂时保存 Email，并在之后自动尝试重新发送。

<img src="./assets/CleanShot%202026-12-10%20at%2010.08.43%20AM.png" alt="CleanShot 2026-12-10 at 10.08.43 AM" style="zoom:80%;" />

按照书中的描述：

- Mail Server 通常会每隔大约 30 分钟尝试重新发送。
- 如果经过几天仍然无法发送成功，Mail Server 会从 Queue 中移除该 Email。
- Mail Server 会发送一封通知给 Alice，告诉她 Email 无法成功送达。

这里的 30 分钟是书中提供的典型例子，并不是所有 Mail Server 都必须遵守的固定时间。

这也是为什么有时候发送 Email 失败，你不会马上收到 Delivery Failure Notification，而是过一段时间才收到。

**Mailbox vs. Outgoing Message Queue**

|            | Mailbox            | Outgoing Message Queue |
| ---------- | ------------------ | ---------------------- |
| 储存内容   | 已接收的 Email     | 等待发送的 Email       |
| 储存目的   | 等待用户阅读和管理 | 等待传输               |
| 储存时间   | 可以长期保存       | 通常是暂时的           |
| 主要使用者 | User Agent         | Mail Server            |

**5. SMTP — Simple Mail Transfer Protocol**

假设 Gmail 和 Outlook 都有自己的 Mail Server，并且它们由不同的公司开发，使用不同的 Programming Language、Database 和内部 Architecture。

那么，Gmail 的 Mail Server 怎样才能知道如何把 Email 发送给 Outlook 的 Mail Server？

它们需要一套共同遵守的通信规则。

这就是 **SMTP（Simple Mail Transfer Protocol）**。

SMTP 是 Internet E-mail 最主要的 Application-Layer Protocol，负责在 Mail Server 之间传输 Email，并使用 TCP 提供的 Reliable Data Transfer Service。

<img src="./assets/CleanShot%202026-12-10%20at%2010.09.00%20AM.png" alt="CleanShot 2026-12-10 at 10.09.00 AM" style="zoom:80%;" />

这也体现了之前学习的 Protocol Layering：

| Layer             | Protocol | 职责                        |
| ----------------- | -------- | --------------------------- |
| Application Layer | SMTP     | 定义如何交换 Email          |
| Transport Layer   | TCP      | 提供 Reliable Data Transfer |
| Network Layer     | IP       | 将 Packet 传输到目标 Host   |

SMTP 负责定义通信规则，而 TCP 负责提供可靠的数据传输服务。SMTP 本身不需要重新实现 TCP 已经提供的功能。

**SMTP Client 和 SMTP Server**

这里有一个非常重要、但容易混淆的概念。

书中指出，每个 Mail Server 都同时运行：

- SMTP Client
- SMTP Server

为什么一个 Server 里面还会有 Client？

因为 **Client 和 Server 是通信过程中所扮演的角色，而不是一台电脑永远固定的身份。**

<img src="./assets/CleanShot%202026-12-10%20at%2010.09.17%20AM.png" alt="CleanShot 2026-12-10 at 10.09.17 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-10%20at%2010.09.30%20AM.png" alt="CleanShot 2026-12-10 at 10.09.30 AM" style="zoom:80%;" />

这与 Section 2.1.2 Processes Communicating 中学习的概念是一致的：主动发起通信的 Process 扮演 Client，而等待通信请求的 Process 扮演 Server。

所以不要把 SMTP Client 直接理解成 Gmail App。这里讨论的 SMTP Client 是运行在发送方 Mail Server 上的 Software。

**6. Putting Everything Together**

现在，我们把所有知识连接起来。

假设 Alice 使用 Gmail，Bob 使用 Outlook。Alice 想发送一封 Email 给 Bob。

<img src="./assets/CleanShot%202026-12-10%20at%2010.10.57%20AM.png" alt="CleanShot 2026-12-10 at 10.10.57 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-10%20at%2010.11.11%20AM.png" alt="CleanShot 2026-12-10 at 10.11.11 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-10%20at%2010.11.22%20AM.png" alt="CleanShot 2026-12-10 at 10.11.22 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-10%20at%2010.11.35%20AM.png" alt="CleanShot 2026-12-10 at 10.11.35 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-10%20at%2010.12.00%20AM.png" alt="CleanShot 2026-12-10 at 10.12.00 AM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-10%20at%2010.12.12%20AM.png" alt="CleanShot 2026-12-10 at 10.12.12 AM" style="zoom:80%;" />

点击 Next，可以逐步观察整个 Email 的传输过程。

这里最值得注意的是：

当 Email 到达 Bob 的 Mailbox 时，Mail Server 之间的传输就已经完成了。Bob 什么时候打开 Email，是另一个独立的过程。

这种先储存、再转发或获取的设计，也体现了 **Store-and-Forward** 的思想。

**7. Summary**

| Key Concept                | 核心理解                                                 |
| -------------------------- | -------------------------------------------------------- |
| User Agent                 | 代表用户与 E-mail System 交互的 Software                 |
| Mail Server                | E-mail Infrastructure 的核心                             |
| Mailbox                    | 储存属于某个用户的已接收 Email                           |
| Outgoing Message Queue     | 暂时储存等待发送的 Email                                 |
| SMTP                       | Mail Server 之间传输 Email 的 Application-Layer Protocol |
| TCP                        | 为 SMTP 提供 Reliable Data Transfer                      |
| SMTP Client                | 主动发送 Email 的一方                                    |
| SMTP Server                | 接收 Email 的一方                                        |
| Authentication             | 验证访问 Mailbox 的用户身份                              |
| Asynchronous Communication | Sender 和 Recipient 不需要同时在线                       |

**8. 接下来将学习什么？**

完成 Introduction 之后，书中会分别深入研究三个问题：

| Section                     | 要解决的问题                               |
| --------------------------- | ------------------------------------------ |
| 2.3.1 SMTP                  | Mail Server 之间具体如何通信？             |
| 2.3.2 Mail Message Formats  | Email Message 的内部格式是什么？           |
| 2.3.3 Mail Access Protocols | User Agent 如何从 Mail Server 获取 Email？ |

目前最重要的是理解整个 Architecture，而不是记忆 SMTP 的 Commands。

**User Agent 负责用户交互，Mail Server 负责储存与转发，而 SMTP 负责制定 Mail Server 之间的通信规则。**

以上以书中 Page 105–106 的 Introduction 为基础；Gmail、Outlook 的具体场景、设计动机和简化流程图是辅助理解的例子，尚未展开 Section 2.3.1 的内容。

### 2.3.1 SMTP — Simple Mail Transfer Protocol

这一节的核心是理解：**当你按下 Email 的 Send 按钮之后，这封 Email 究竟是如何从你的电脑传送到另一个人的 mailbox 的？**

就像 HTTP 定义了 Browser 和 Web Server 之间如何交换信息一样，SMTP 定义了 Mail Server 之间如何交换 Email。

**1. 为什么我们需要 SMTP？**

假设 Alice 想发送一封 Email 给 Bob：

- Alice：`alice@gmail.com`
- Bob：`bob@outlook.com`

Alice 使用 Google 的 Email service，而 Bob 使用 Microsoft 的 Email service。

问题来了：Google 和 Microsoft 是两家不同的公司，它们使用不同的 software、hardware、database，甚至不同的 programming language。

那么，Google 的 Mail Server 应该如何告诉 Microsoft 的 Mail Server：

- 这封 Email 是谁发送的？
- 这封 Email 要发送给谁？
- Email 的内容是什么？
- Email 的内容是否已经传输完毕？
- 对方是否成功接收？

因此，我们需要一套双方都能理解的 communication rules。

这套规则就是 **SMTP（Simple Mail Transfer Protocol）**。

SMTP 是一个 Application Layer Protocol，目前教材引用的标准是 RFC 5321。

<img src="./assets/CleanShot%202026-12-10%20at%203.40.09%20PM.png" alt="CleanShot 2026-12-10 at 3.40.09 PM" style="zoom:80%;" />

只要双方遵守 SMTP 的规则，不同公司的 Mail Server 就能够互相传送 Email。

**2. Email System 的 Architecture**

在学习 SMTP 之前，我们需要认识教材 Figure 2.12 中的三个主要 components。

<img src="./assets/CleanShot%202026-12-10%20at%203.40.24%20PM.png" alt="CleanShot 2026-12-10 at 3.40.24 PM" style="zoom:80%;" />

**Mail Server 内部的两个重要概念**

Mail Server 中有两种不同用途的储存空间：Outgoing Message Queue 和 User Mailbox。

<img src="./assets/CleanShot%202026-12-10%20at%203.40.44%20PM.png" alt="CleanShot 2026-12-10 at 3.40.44 PM" style="zoom:80%;" />

注意，Mailbox 并不一定存在你的手机或者电脑里面，而是由 Mail Server 管理。

这就是为什么即使你的电脑关机，别人依然可以发送 Email 给你。

这里有一个非常重要的概念：

**Email 是 asynchronous communication。**

Alice 和 Bob 不需要同时 Online，因为 Mail Server 会负责储存和传递 Email。Sender 的发送行为和 Recipient 的阅读行为是分开的。

**如果 Bob 的 Mail Server Down 了呢？**

Alice 的 Mail Server 不会立即丢弃 Email，而是继续将它保存在 Message Queue，之后再尝试发送。

教材举例说明，Mail Server 可能每隔 30 分钟重新尝试一次。如果连续几天都无法成功发送，Mail Server 就会移除这封 Email，并通知 Alice 发送失败。

这种机制体现了 Store-and-Forward 的思想：先储存，再寻找机会发送。

**是否需要经过其他 Mail Server？**

教材指出，在基本的 SMTP model 中，两个 Mail Server 通常直接建立 TCP Connection，而不需要经过其他 Mail Server。

<img src="./assets/CleanShot%202026-12-10%20at%203.41.49%20PM.png" alt="CleanShot 2026-12-10 at 3.41.49 PM" style="zoom:80%;" />

这里的 Direct Connection 并不是指两个 Server 之间有一条专属的 physical cable。

数据依然可能经过许多 Router，只是从 Application Layer 的角度来看，是两个 Mail Server 直接通信。

实际部署中也可以存在 SMTP Relay 等中间 Mail Server，教材这里使用的是基本模型。

**3. SMTP Client 和 SMTP Server**

之前学习 HTTP 时：

- Browser 是 HTTP Client。
- Web Server 是 HTTP Server。

但是 SMTP 有一个有趣的地方：**同一个 Mail Server 可以同时具备 SMTP Client 和 SMTP Server 的功能。**

<img src="./assets/CleanShot%202026-12-10%20at%203.42.27%20PM.png" alt="CleanShot 2026-12-10 at 3.42.27 PM" style="zoom:80%;" />

当 Gmail 发送 Email 给 Outlook：

- Gmail Mail Server 扮演 SMTP Client。
- Outlook Mail Server 扮演 SMTP Server。

当 Outlook 回复 Gmail 时，双方的角色就反过来了。

所以，Client 和 Server 并不一定代表某种特定的机器，而是代表它们在一次 communication 中所扮演的 **role**。

**4. SMTP 为什么使用 TCP？**

SMTP 属于 Application Layer，但是它本身并不负责底层数据的可靠传输，而是使用 Transport Layer 提供的服务。

![CleanShot 2026-12-10 at 3.42.56 PM](./assets/CleanShot%202026-12-10%20at%203.42.56%20PM.png)

为什么选择 TCP，而不是 UDP？

假设你发送一封 Email：

> Please transfer RM 1000.

如果部分数据在传输过程中丢失，变成：

> Please transfer RM 100.

那就会产生严重的问题。

Email 可以接受一定程度的 Delay，但是不能随意丢失内容。

因此 SMTP 使用 TCP 提供的：

- Reliable Data Transfer
- Error Detection
- Retransmission
- In-order Delivery
- Flow Control
- Congestion Control

SMTP 不需要自己重新实现这些机制，这就是 Layered Architecture 的好处：每个 Layer 可以利用下面的 Layer 所提供的服务。

不过，TCP 的可靠传输并不保证 Email 最终一定进入对方的 Inbox，更不代表对方已经阅读。SMTP 仍然需要自己的 Reply Code 来判断 Mail Server 是否接受了 Email。

**5. SMTP 的内部通信过程**

这是整个 Section 2.3.1 最重要的部分。

两个 Mail Server 不是一建立 Connection 就直接发送 Email 内容，而是先进行一系列有规则的对话。

整个过程可以分成四个阶段：

![CleanShot 2026-12-10 at 3.43.19 PM](./assets/CleanShot%202026-12-10%20at%203.43.19%20PM.png)

**Stage 1：TCP Connection Establishment**

SMTP Client 首先连接 SMTP Server 的 **port 25**。

<img src="./assets/CleanShot%202026-12-10%20at%203.43.32%20PM.png" alt="CleanShot 2026-12-10 at 3.43.32 PM" style="zoom:80%;" />

这就是 TCP Three-way Handshake。它负责建立 TCP Connection。

但是建立 TCP Connection 只是代表双方现在拥有一个可以传输数据的 channel，还没有告诉对方要传输什么 Email。

所以接下来需要 SMTP Handshaking。

**TCP Handshaking 和 SMTP Handshaking 是两个不同 Layer 的行为，不要混淆。**

**Stage 2：SMTP Handshaking**

假设：

- Sender Mail Server：`crepes.fr`
- Recipient Mail Server：`hamburger.edu`
- Sender：`alice@crepes.fr`
- Recipient：`bob@hamburger.edu`

以下是根据教材示例整理的 SMTP 对话。

<img src="./assets/CleanShot%202026-12-10%20at%203.43.54%20PM.png" alt="CleanShot 2026-12-10 at 3.43.54 PM" style="zoom:80%;" />

你可以把它想象成邮局工作人员之间的对话：先介绍自己，然后说明这封信是谁寄的，要寄给谁。

这些并不是自然语言对话，而是 SMTP 所定义的标准 Commands。

**Stage 3：Message Transfer**

当 SMTP Client 和 SMTP Server 完成 Handshaking 后，Client 才开始发送真正的 Email 内容。

<img src="./assets/CleanShot%202026-12-10%20at%203.44.16%20PM.png" alt="CleanShot 2026-12-10 at 3.44.16 PM" style="zoom:80%;" />

这里有一个值得思考的设计问题。

**为什么 SMTP 需要一个单独的** `.` **来表示 Email 内容结束？**

因为 TCP 提供的是一个连续的 Byte Stream，它本身并不知道 Application Layer Message 的边界在哪里。

假设 Server 收到了：

```
Hello Bob!
```

Server 怎么知道这就是全部内容，而不是还有下一句话正在传输？

因此 SMTP 定义了一个特殊的 End-of-Message Sequence：

```
<CRLF>.<CRLF>
```

其中：

| Term   | Meaning         | Representation |
| ------ | --------------- | -------------- |
| CR     | Carriage Return | `\r`           |
| LF     | Line Feed       | `\n`           |
| CRLF   | 一次 Line Break | `\r\n`         |
| Period | 一个 `.` 字符   | `.`            |

也就是：

```
\r\n.\r\n
```

当 SMTP Server 在 DATA 阶段收到这个 Sequence，就知道当前 Email 的内容已经传输完成。

补充一个有趣的细节：如果 Email 正文真的包含一行 `.` 怎么办？SMTP 使用一种叫做 Dot-stuffing 的机制，在传输时为以 `.` 开头的内容行增加一个 `.`，接收方再移除它，从而避免正文被误判为结束标记。

**Stage 4：Connection Termination**

当所有 Email 都已经发送完成：

<img src="./assets/CleanShot%202026-12-10%20at%203.44.42%20PM.png" alt="CleanShot 2026-12-10 at 3.44.42 PM" style="zoom:80%;" />

随后 TCP Connection 被关闭。

**SMTP Commands 和 Reply Codes 总结**

| Command     | 用途                         |
| ----------- | ---------------------------- |
| `HELO`      | 介绍 SMTP Client 的 Hostname |
| `MAIL FROM` | 指定 Sender Address          |
| `RCPT TO`   | 指定 Recipient Address       |
| `DATA`      | 请求开始传送 Email 内容      |
| `.`         | 标记 Email 内容结束          |
| `QUIT`      | 结束 SMTP Session            |

Server 则使用 Reply Codes 来告诉 Client 操作的结果。

| Reply Code | Meaning                             |
| ---------- | ----------------------------------- |
| `220`      | Service ready                       |
| `250`      | Requested action completed          |
| `354`      | Ready to receive message data       |
| `221`      | Closing transmission channel        |
| `4xx`      | Temporary failure，可以稍后重试     |
| `5xx`      | Permanent failure，通常不能原样重试 |

你会发现，这种使用数字 Status Code 来表示结果的设计，与 HTTP 非常相似。

**6. SMTP 使用 Persistent Connection**

假设 Gmail 的 Mail Server 有三封 Email 要发送给 Outlook 的 Mail Server。

是否需要建立三次 TCP Connection？

答案是不需要。

教材明确指出，SMTP 使用 **Persistent Connection**，允许多封 Email 共用同一个 TCP Connection。

<img src="./assets/CleanShot%202026-12-10%20at%203.45.33%20PM.png" alt="CleanShot 2026-12-10 at 3.45.33 PM" style="zoom:80%;" />

每发送一封新的 Email，Client 会重新执行：

```
MAIL FROM
RCPT TO
DATA
...
.
```

但是不需要重新执行 TCP Handshake。当所有 Email 都发送完毕之后，才发送 `QUIT`。

这样可以减少重复建立 Connection 的 overhead。

**7. SMTP 的历史局限：7-bit ASCII**

教材特别强调 SMTP 是一个 Legacy Technology。

SMTP 的早期 RFC 发布于 1982 年，比 HTTP 更早。

在那个年代，Email 主要用于传送简单的文字，没有今天大量的图片、视频、PDF 和各种 Attachment。

因此，传统 SMTP 被设计为传输 **7-bit ASCII**。

**什么是 7-bit ASCII？**

Computer 只能处理 Binary Data，所以我们需要一套规则来表示文字。

ASCII 就是其中一种 Character Encoding。

例如：

| Character | Decimal | 7-bit Binary |
| --------- | ------- | ------------ |
| A         | 65      | `1000001`    |
| B         | 66      | `1000010`    |
| C         | 67      | `1000011`    |
| a         | 97      | `1100001`    |

7 bits 一共能够表示：

\[ 2^7=128 \]

也就是 128 种不同的数值，可以用来表示常用的 English Characters、Numbers、Symbols 和 Control Characters。

但这无法直接表示任意 Binary Data，例如 JPEG、MP4、PDF。

**为什么今天依然可以通过 Email 发送图片？**

因为我们可以先将 Binary Data 转换成 ASCII-compatible Text，再通过传统 SMTP 传输。

常见的方式就是 **Base64 Encoding**，它通常配合 MIME 使用。

<img src="./assets/CleanShot%202026-12-10%20at%203.45.59%20PM.png" alt="CleanShot 2026-12-10 at 3.45.59 PM" style="zoom:80%;" />

不过，这种转换也有代价。Base64 通常会让数据大小增加约 33%，还没有计算其他 Message Header 和换行的 overhead。

HTTP 就没有传统 SMTP 的这个限制，它可以直接传输 Binary Data。

这里也需要区分教材的基础 SMTP model 和现代 SMTP：现代 SMTP 可以通过 `8BITMIME`、`SMTPUTF8`、`BINARYMIME` 等 Extensions 支持更多的数据形式，不是所有现代 SMTP 传输都严格限制在 7-bit ASCII。

**8. SMTP 是 Push Protocol，而不是 Pull Protocol**

这是理解 SMTP 和 HTTP 区别的关键。

![CleanShot 2026-12-10 at 3.46.33 PM](./assets/CleanShot%202026-12-10%20at%203.46.33%20PM.png)

SMTP 的主要任务是将 Email 从 Sender Mail Server **push** 到 Recipient Mail Server。

HTTP GET 则通常是 Browser 从 Web Server **pull** 所需要的 resource。

当然，HTTP 并不只能获取数据，例如 HTTP POST 也可以上传数据。这里比较的是两者典型的使用模式。

**那么 Bob 如何阅读 Email？**

既然 SMTP 是 Push Protocol，它就不是专门用来从 Mailbox 获取 Email 的 Protocol。

因此 Email System 需要其他 Protocol 来负责这一部分，例如：

- HTTP：Web-based Email，例如 Gmail。
- IMAP：获取和同步 Mailbox 中的 Email。

![CleanShot 2026-12-10 at 3.46.51 PM](./assets/CleanShot%202026-12-10%20at%203.46.51%20PM.png)

这部分会在 Section 2.3.3 Mail Access Protocols 进一步介绍。

**9. SMTP vs HTTP**

| Feature               | SMTP                          | HTTP                                   |
| --------------------- | ----------------------------- | -------------------------------------- |
| Full Name             | Simple Mail Transfer Protocol | Hypertext Transfer Protocol            |
| Layer                 | Application Layer             | Application Layer                      |
| Purpose               | 传输 Email                    | 交换 Web Resources                     |
| Paradigm              | Push                          | GET 通常为 Pull                        |
| Transport Protocol    | TCP                           | TCP / QUIC                             |
| Default Port          | 25（Server-to-Server）        | 80（HTTP）                             |
| Persistent Connection | Yes                           | HTTP/1.1 默认支持                      |
| Message Format        | 基础 SMTP 使用 ASCII          | 支持 Binary Data                       |
| Commands / Methods    | `HELO`, `DATA`, `QUIT`        | `GET`, `POST`, `PUT`                   |
| Reply Codes           | `220`, `250`, `354`           | `200`, `404`, `500`                    |
| Message Boundary      | DATA 使用 `CRLF.CRLF`         | 取决于 HTTP Version 和 Message Framing |

这两个 Protocol 虽然解决不同的问题，但都体现出 Application Layer Protocol 的共同设计思想：定义 Message Format、Message Order，以及收到 Message 后应该采取的 Action。

**10. 实际观察 SMTP**

教材建议使用 Telnet 直接与 SMTP Server 进行通信。

```
telnet serverName 25
```

Telnet 在这里的用途是建立 TCP Connection，让我们能够手动输入 SMTP Commands，并观察 Server 的 Reply。

你甚至可以在支持这种测试的 Mail Server 上手动执行：

```
HELO crepes.fr
MAIL FROM:<alice@crepes.fr>
RCPT TO:<bob@hamburger.edu>
DATA
Hello Bob!
.
QUIT
```

这能够帮助你理解一个重要概念：**Protocol 本质上是一套 communication rules，而不是某个特定的 Software。**

无论你使用 Java、Python、C++，还是手动通过 Telnet 发送这些 Commands，只要遵守 SMTP 的规则，对方就能够理解。

不过，现代公共 Mail Server 通常具有 Authentication、TLS 和 Anti-spam 限制，因此教材中的 Telnet 示例不一定能够直接在 Gmail 等公共 Mail Server 上运行。

**11. Summary Notes**

**SMTP (Simple Mail Transfer Protocol)**

- SMTP 是 Internet Email System 的主要 Application Layer Protocol，由 RFC 5321 定义。
- 主要负责将 Email 从 Sender Mail Server 传输到 Recipient Mail Server。
- 使用 TCP 提供 Reliable Data Transfer，Server-to-Server 通常使用 port 25。
- Mail Server 同时具备 SMTP Client 和 SMTP Server 的功能。
- SMTP 的通信包括 Handshaking、Message Transfer 和 Connection Termination。
- SMTP 使用 `CRLF.CRLF` 标记 DATA 阶段的 Message 结束。
- SMTP 使用 Persistent Connection，允许多个 Email 共用一个 TCP Connection。
- 传统 SMTP 使用 7-bit ASCII，因此 Binary Data 通常需要通过 Base64 等 Encoding 处理。
- SMTP 是 Push Protocol，而 HTTP GET 通常是 Pull。
- SMTP 不负责从 Recipient Mailbox 获取 Email。

以上以教材 Section 2.3.1 为主，额外补充了 Dot-stuffing、Base64 Overhead、现代 SMTP Extensions 和 TCP Three-way Handshake，帮助理解教材背后的机制。

**最重要的不是背诵 SMTP Commands，而是理解 Email System 为什么将 Message Submission、Message Transfer、Message Storage 和 Message Retrieval 分开处理。** 这种 Separation of Concerns 的设计，使不同 Email Service 能够互相通信，同时让 Sender 和 Recipient 不必同时 Online。

### 2.3.2 Mail Message Formats

上一节 **2.3.1 SMTP** 讲的是两个 Mail Servers 之间如何传输 Email，而这一节讲的是另一个问题：

**被传输的 Email 本身，究竟是什么格式？**

这两个概念是不同的：

- **SMTP**：规定如何传输 Email。
- **Mail Message Format**：规定 Email 本身的数据如何组织，以及每个部分代表什么。

可以理解为，SMTP 负责送信，而 Mail Message Format 规定信应该怎么写。

**1. 为什么 Email 需要统一的 Format？**

假设 Alice 想发送一封 Email 给 Bob，内容是：

```
Hi Bob,
Are you free tomorrow?
```

但是，单单有这些文字是不够的。接收方的程序还需要知道：

- 谁发送了这封 Email？
- 这封 Email 是写给谁的？
- Email 的主题是什么？
- 从哪里开始才是真正的正文？

人类可以根据上下文理解这些信息，但计算机需要按照明确的规则来识别它们。

而且，不同的 Email 系统，例如 Gmail、Outlook，都有各自的内部实现。如果每个系统都自行设计 Email Format，那么它们就很难互相交换和解析 Email。

因此，需要一个统一的标准。

书中介绍的这个标准就是 **RFC 5322 — Internet Message Format**。它定义了 Email 的结构、Header 的格式，以及各个 Header Field 的含义。

**2. Email Message 的基本结构**

一封 Email 主要由两个部分组成：

- **Message Header**：描述这封 Email 的相关信息。
- **Message Body**：发送者真正想传达的内容。

两者之间通过一个 **Blank Line** 分隔。

<img src="./assets/CleanShot%202026-12-10%20at%204.18.12%20PM.png" alt="CleanShot 2026-12-10 at 4.18.12 PM" style="zoom:80%;" />

**2.1 Message Header**

Message Header 存储的是关于这封 Email 的信息，而不是 Email 的实际正文。

这种描述其他数据的数据，也称为 **Metadata（Data about data）**。

与之前学过的 HTTP Header 类似，每一个普通的 Header Line 都采用以下格式：

```
Keyword: Value
```

例如：

```
From: alice@crepes.fr
```

其中：

- `From` 是 Keyword。
- `:` 是 Separator。
- `alice@crepes.fr` 是 Value。

常见的 Header Fields：

| Header Field | 用途                        |
| ------------ | --------------------------- |
| `From`       | Email 的作者                |
| `To`         | Email 的主要接收者          |
| `Subject`    | Email 的主题                |
| `Date`       | Email 的创建时间            |
| `Cc`         | 需要收到 Email 副本的人     |
| `Bcc`        | 不公开其地址的接收者        |
| `Reply-To`   | 回复 Email 时应使用的地址   |
| `Message-ID` | 用来识别一封 Email 的标识符 |

书中主要介绍 `From`、`To` 和 `Subject`，其余是帮助你理解实际 Email 系统的补充内容。

**2.2 Message Body**

Message Body 就是 Email 的实际内容，也就是你在 Gmail 中输入的正文。

例如：

```
Hi Bob,

Are you free tomorrow?

Best regards,
Alice
```

书中描述的基本 Message Body 使用 ASCII 表示。

现代 Email 还可以支持 HTML、中文、图片、PDF、Video 和其他 Attachment。这主要通过 **MIME (Multipurpose Internet Mail Extensions)** 等扩展机制实现，不过本节没有深入介绍这些机制。

**3. 为什么 Header 和 Body 之间需要 Blank Line？**

这是一个关于 **Parsing** 的问题。

Parsing 指的是计算机按照特定规则读取数据，并识别数据中不同部分的过程。

假设计算机收到以下内容：

```
From: alice@crepes.fr
To: bob@hamburger.edu
Subject: Meeting Tomorrow
Hi Bob,
Are you free tomorrow?
```

计算机需要判断，哪里是 Header 的结束位置，哪里是 Body 的开始位置。

因此，RFC 5322 规定使用 Blank Line 作为分界线。

**什么是 CRLF？**

CRLF 由两个特殊的 ASCII Control Characters 组成。

| Character | Full Name                   | 表示方式 |
| --------- | --------------------------- | -------- |
| CR        | Carriage Return             | `\r`     |
| LF        | Line Feed                   | `\n`     |
| CRLF      | Carriage Return + Line Feed | `\r\n`   |

在 Email Message 中，每一行通常通过 CRLF 结束。

实际传输的数据可以表示为：

![CleanShot 2026-12-10 at 4.18.38 PM](./assets/CleanShot%202026-12-10%20at%204.18.38%20PM.png)

所以，当计算机遇到连续两个 CRLF：

```
\r\n\r\n
```

就知道 Message Header 已经结束，接下来的内容属于 Message Body。

这个设计其实和 **HTTP/1.1 Message Format** 非常相似。

**4. SMTP Commands vs. Message Headers**

**这是整节课最重要、也最容易混淆的知识点。**

在上一节 SMTP 中，我们已经学过：

```
MAIL FROM:<alice@crepes.fr>
RCPT TO:<bob@hamburger.edu>
```

但是现在，在 Mail Message Format 中，我们又看到了：

```
From: alice@crepes.fr
To: bob@hamburger.edu
```

为什么需要两套 `From` 和 `To`？它们不是重复了吗？

实际上，它们有完全不同的职责。

![CleanShot 2026-12-10 at 4.18.56 PM](./assets/CleanShot%202026-12-10%20at%204.18.56%20PM.png)

你可以把它想象成现实生活中的信封和信纸。

**SMTP Envelope 就像信封。** 邮递员根据信封上的地址，决定应该把信送到哪里。

**Message Header 就像信纸顶部的信息。** 收信人打开信封后，可以看到这封信是谁写的、写给谁，以及它的主题。

|                     | SMTP Commands  | Message Headers         |
| ------------------- | -------------- | ----------------------- |
| Sender              | `MAIL FROM`    | `From:`                 |
| Recipient           | `RCPT TO`      | `To:`                   |
| 主要用途            | 控制传输和投递 | 描述 Email 本身         |
| 谁使用              | Mail Server    | Mail Server、User Agent |
| 所属标准            | RFC 5321       | RFC 5322                |
| 属于 Email 本身吗？ | 否             | 是                      |

这正是书中特别强调的区别：SMTP Commands 属于 SMTP 的交互过程，而 Message Headers 属于被传输的 Email 本身。

**5. 将 SMTP 和 Mail Message Format 结合起来**

现在，我们把上一节和这一节的知识连接起来。

假设 Alice 要发送 Email 给 Bob，以下是一个简化的完整 SMTP Conversation。

![CleanShot 2026-12-10 at 4.19.20 PM](./assets/CleanShot%202026-12-10%20at%204.19.20%20PM.png)

注意，在 SMTP Client 发送 `DATA`，并收到 Server 的 `354` Response 之后，才开始传输真正的 Email Message。

也就是说：

- `DATA` 之前主要在进行 SMTP 的交互，包括指定 Sender 和 Recipient。
- `DATA` 被接受之后，才传输 Message Header 和 Message Body。
- 单独一行的 `.` 告诉 SMTP Server 数据传输已经结束，它不属于 Email Message 本身。

**6. 为什么 SMTP Envelope 和 Message Header 要分开设计？**

这种设计实际上体现了 Computer Science 中的一个重要原则：**Separation of Concerns**。

将 Email 的传输逻辑与 Email 本身的内容分开，可以让两者独立处理。

**以 Bcc 为例**

假设 Alice 想发送 Email 给 Bob，同时偷偷发送一份副本给 Charlie，不希望 Bob 知道。

SMTP Envelope 可以是：

```
MAIL FROM:<alice@example.com>
RCPT TO:<bob@example.com>
RCPT TO:<charlie@example.com>
```

但是被传输的 Email Message 可以是：

```
From: alice@example.com
To: bob@example.com
Subject: Meeting Tomorrow

Hi Bob, are you free tomorrow?
```

![CleanShot 2026-12-10 at 4.19.43 PM](./assets/CleanShot%202026-12-10%20at%204.19.43%20PM.png)

**7. 与 HTTP Message Format 的联系**

如果你还记得 Section 2.2.3 HTTP Message Format，你会发现两者有很多相似之处。

![CleanShot 2026-12-10 at 4.20.42 PM](./assets/CleanShot%202026-12-10%20at%204.20.42%20PM.png)

两者都采用了类似的设计思想：

- Header 描述数据的相关信息。
- Body 存放实际内容。
- 使用 Blank Line 分隔 Header 和 Body。
- 使用标准化的 `Keyword: Value` 结构，方便不同系统进行 Parsing。

以后学习其他 Application Layer Protocols 时，你还会经常遇到这种设计。

**8. 教材中的一个不够严谨之处**

书中第 109 页提到，`From` 和 `To` 都是 Required Header Fields，而 `Subject` 是 Optional Header Field。

不过，我额外查阅了 RFC 5322 Section 3.6，严格来说：

| Header Field | RFC 5322 |
| ------------ | -------- |
| `From`       | Required |
| `Date`       | Required |
| `To`         | Optional |
| `Subject`    | Optional |

因此，教材在这里进行了简化。实际的 Email 不一定需要 `To` Header，例如只通过 Bcc 发送的 Email。

**9. Summary**

| Concept        | Description                     |
| -------------- | ------------------------------- |
| SMTP           | 定义如何传输 Email              |
| RFC 5322       | 定义 Email 本身的 Format        |
| Message Header | 存储 Email 的 Metadata          |
| Message Body   | 存储 Email 的实际内容           |
| CRLF           | `\r\n`，用于表示换行            |
| Blank Line     | 分隔 Header 和 Body             |
| SMTP Envelope  | 提供实际传输和投递所需的地址    |
| MIME           | 扩展 Email 对不同内容类型的支持 |

这一节最需要记住的是：

**SMTP defines how an email is transferred, whereas RFC 5322 defines how an email message is structured.**

SMTP 是传输规则，Mail Message Format 是数据结构。两者相互配合，但并不是同一个东西。

### 2.3.3 Mail Access Protocols

这一节主要解决 Electronic Mail 系统中的最后一个问题：

**当 SMTP 已经成功将 Email 发送到接收者的 Mail Server 后，接收者如何从 Mail Server 获取和管理自己的 Email？**

在上一节学习 SMTP 时，我们主要关注 Email 如何从发送者传送到接收者的 Mail Server。但是，Email 到达 Mail Server，并不代表它已经到达接收者的手机或电脑。

这是两个不同的过程：

- **Mail Transfer**：将 Email 传送到目标 Mail Server。
- **Mail Access**：让用户获取和管理存放在 Mail Server 上的 Email。

课本第 110–111 页主要介绍为什么需要 Mail Access Protocol，以及 HTTP 和 IMAP 如何解决这个问题。

**1. 首先理解整个 Email Architecture**

假设 Alice 使用 Gmail 发送一封 Email 给使用 Outlook 的 Bob。

<img src="./assets/CleanShot%202026-12-10%20at%205.55.29%20PM.png" alt="CleanShot 2026-12-10 at 5.55.29 PM" style="zoom:80%;" />

![CleanShot 2026-12-10 at 5.55.53 PM](./assets/CleanShot%202026-12-10%20at%205.55.53%20PM.png)

整个过程分为三个阶段：

| 阶段         | 通信双方                                 | Protocol     |
| ------------ | ---------------------------------------- | ------------ |
| ① 提交 Email | Alice's User Agent → Alice's Mail Server | SMTP 或 HTTP |
| ② 传送 Email | Alice's Mail Server → Bob's Mail Server  | SMTP         |
| ③ 获取 Email | Bob's User Agent ↔ Bob's Mail Server     | HTTP 或 IMAP |

其中：

- **User Agent**：用户用来编写、阅读和管理 Email 的软件，例如 Gmail、Apple Mail、Microsoft Outlook。
- **Mail Server**：负责接收、储存和传送 Email 的 Server。
- **Mailbox**：Mail Server 中用来存放特定用户 Email 的逻辑储存空间。
- **Message Queue**：暂时存放等待发送的 Email。

这一节的重点就是第三个阶段，但课本也先解释了为什么前两个阶段需要这样设计。

**2. 为什么 Mail Server 不直接运行在用户的电脑上？**

这是课本提出的第一个 Architecture Design 问题。

既然 Bob 最终需要在自己的电脑上阅读 Email，为什么不直接让 Alice 的 Mail Server 将 Email 发送到 Bob 的电脑呢？

**方案 A：直接发送到 Bob 的电脑**

<img src="./assets/CleanShot%202026-12-10%20at%206.00.13%20PM.png" alt="CleanShot 2026-12-10 at 6.00.13 PM" style="zoom:80%;" />

假设 Alice 在凌晨 3 点发送 Email 给 Bob，但是 Bob 已经关掉电脑睡觉了。

此时 Bob 的电脑无法接收 SMTP Connection，因此 Email 无法成功送达。

如果采用这种设计，Bob 就必须：

- 24 小时保持电脑开启。
- 24 小时连接 Internet。
- 持续运行 Mail Server。

对于普通用户来说，这是不实际的。

**方案 B：使用 Always-on Shared Mail Server**

<img src="./assets/CleanShot%202026-12-10%20at%206.00.32%20PM.png" alt="CleanShot 2026-12-10 at 6.00.32 PM" style="zoom:80%;" />

解决方法是将 Mail Server 和用户的个人设备分离。

即使 Bob 的电脑已经关机，Bob 的 Mail Server 仍然可以接收并储存 Email。等到第二天 Bob 起床打开 Gmail 或 Outlook，才从 Mail Server 获取 Email。

这就是为什么我们关闭手机后，仍然能够收到别人发送的 Email。

**这种设计让发送者和接收者不需要同时在线。**

**3. 为什么 Sender 也需要自己的 Mail Server？**

你可能会想到另一个问题：既然 Bob 的 Mail Server 是 Always-on 的，为什么 Alice 不直接将 Email 发送到 Bob 的 Mail Server？

<img src="./assets/CleanShot%202026-12-10%20at%206.00.54%20PM.png" alt="CleanShot 2026-12-10 at 6.00.54 PM" style="zoom:80%;" />

理论上是可以的，但是存在一个问题：Bob 的 Mail Server 也可能暂时发生故障，例如 Server Maintenance 或 Network Failure。

如果 Alice 直接发送，而 Bob 的 Mail Server 无法连接，那么 Alice 的 User Agent 就需要自己负责储存 Email 和重新尝试发送。

因此，Email Architecture 通常采用以下设计：

<img src="./assets/CleanShot%202026-12-10%20at%206.01.12%20PM.png" alt="CleanShot 2026-12-10 at 6.01.12 PM" style="zoom:80%;" />

Alice 先将 Email 提交给自己的 Mail Server。

如果 Bob 的 Mail Server 暂时无法连接，Alice 的 Mail Server 就会把 Email 保存在 **Message Queue** 中，并在之后重新尝试发送。

![CleanShot 2026-12-10 at 6.01.29 PM](./assets/CleanShot%202026-12-10%20at%206.01.29%20PM.png)

这样一来，即使 Alice 在发送之后关掉电脑，她的 Mail Server 仍然可以继续尝试发送。

这种先储存、之后再转发的设计也称为 **Store-and-Forward**。

它提高了整个 Email 系统的 Reliability。

**4. 为什么不能使用 SMTP 获取 Email？**

现在 Email 已经成功存放在 Bob 的 Mail Server。

Bob 打开电脑，想要读取 Email。那么为什么不继续使用 SMTP？

因为 **SMTP 是一个 Push Protocol，而获取 Email 是一个 Pull Operation。**

**Push Protocol vs Pull Protocol**

<img src="./assets/CleanShot%202026-12-10%20at%206.01.47%20PM.png" alt="CleanShot 2026-12-10 at 6.01.47 PM" style="zoom:80%;" />

**Push** 的逻辑是：我有一封 Email，我要发送给你。

**Pull** 的逻辑是：你的 Server 上有我的 Email，请把它提供给我。

注意，Push 和 Pull 的区别并不是数据移动的方向，而是**哪一方主动发起数据传输**。

SMTP 并没有提供让 Bob 查询 Inbox、读取指定 Email、管理 Folder 等操作的机制。

因此，我们需要 Mail Access Protocol。

**5. 两种主要的 Mail Access 方式**

课本介绍了两种常见的方式：

**5.1 HTTP (Hypertext Transfer Protocol)**

当你使用 Browser 打开 Gmail，或者使用 Gmail App 时，可以通过 HTTP（实际通常使用 HTTPS）访问 Email。

<img src="./assets/CleanShot%202026-12-10%20at%206.02.06%20PM.png" alt="CleanShot 2026-12-10 at 6.02.06 PM" style="zoom:80%;" />

基本工作原理与你之前学习的 Web Application 类似：

1. Bob 打开 Gmail。
2. User Agent 发送 HTTP Request。
3. Server 从 Bob 的 Mailbox 获取 Email。
4. Server 通过 HTTP Response 返回数据。
5. User Agent 将 Email 显示在屏幕上。

因此，这种 Mail Server Architecture 需要提供两种 Interface：

| Interface      | 用途                          |
| -------------- | ----------------------------- |
| SMTP Interface | 与其他 Mail Server 传送 Email |
| HTTP Interface | 让用户访问和管理 Email        |

这也解释了为什么 Gmail 明明是一个 Email Application，却仍然使用 HTTP。

HTTP 并不只是用来获取 HTML 页面，它也可以用来传输应用程序需要的数据。

**5.2 IMAP (Internet Mail Access Protocol)**

HTTP 是一个通用的 Application-layer Protocol，而 **IMAP 是专门为访问和管理 Mailbox 而设计的 Application-layer Protocol。**

例如，你可以使用 Apple Mail 或 Microsoft Outlook 连接支持 IMAP 的 Mail Server。

<img src="./assets/CleanShot%202026-12-10%20at%206.02.38%20PM.png" alt="CleanShot 2026-12-10 at 6.02.38 PM" style="zoom:80%;" />

IMAP 不只是让你下载 Email，它还允许你远程管理 Mail Server 上的 Email，例如：

- Retrieve Email
- Create Folder
- Move Email between Folders
- Delete Email
- Mark Email as Read or Important
- Synchronize Email across Devices

**为什么 Server-side Storage 很重要？**

假设你同时使用手机、MacBook 和 Desktop 来查看同一个 Email Account。

当你在手机上阅读一封 Email，IMAP 可以通知 Mail Server 更新该 Email 的 Read Status。

之后，你在 MacBook 上打开 Mail Client，获取到的也是更新后的状态。

这是因为 Mailbox 的共享状态主要维护在 Mail Server 上，而不是各个设备独立管理。

HTTP-based Mail Access 也可以实现类似的功能。

**6. HTTP vs IMAP vs SMTP**

| 特性                           | SMTP                          | IMAP                          | HTTP                        |
| ------------------------------ | ----------------------------- | ----------------------------- | --------------------------- |
| Full Name                      | Simple Mail Transfer Protocol | Internet Mail Access Protocol | Hypertext Transfer Protocol |
| 主要目的                       | 传送 Email                    | 访问和管理 Email              | 通用的数据请求与传输        |
| 专门为 Email 设计              | Yes                           | Yes                           | No                          |
| Communication Model            | Push                          | 主要为 Pull，也支持更新通知   | Request-Response            |
| Server-to-Server Mail Transfer | Yes                           | No                            | 通常 No                     |
| Retrieve Email                 | No                            | Yes                           | Yes，通过 Email Service     |
| Manage Mailbox                 | No                            | Yes                           | Yes，通过 Email Service     |
| 使用场景                       | Mail Delivery                 | Apple Mail 等 Mail Client     | Gmail Web 等                |

这里有一个重要区别：

**IMAP 本身定义了如何读取 Email、操作 Folder 和修改 Email 状态；HTTP 本身并没有定义这些 Email-specific Operations。**

使用 HTTP 时，这些操作需要由 Gmail 等 Email Service 自己的 Application Logic 和 API 来实现。

这与你学习的 Spring Boot Backend 很相似：HTTP 提供 Request 和 Response 的通信机制，而具体的 Business Logic 由 Backend 实现。

**7. 补充知识：什么是 POP3？**

这一部分不是第 9 版 Section 2.3.3 的主要内容，但在学习 Email Protocol 时经常会遇到。

POP3 (Post Office Protocol Version 3) 也是一种 Mail Access Protocol。

它与 IMAP 最主要的区别在于设计理念。

<img src="./assets/CleanShot%202026-12-10%20at%206.04.08%20PM.png" alt="CleanShot 2026-12-10 at 6.04.08 PM" style="zoom:80%;" />

| 特性                        | POP3           | IMAP                            |
| --------------------------- | -------------- | ------------------------------- |
| 主要设计理念                | Download       | Remote Access & Synchronization |
| Server 上保留 Email         | 可配置         | 通常保留                        |
| Folder Synchronization      | 不支持完整同步 | 支持                            |
| Read Status Synchronization | 不支持完整同步 | 支持                            |
| 多设备使用                  | 较不方便       | 更适合                          |

POP3 并不意味着下载后一定删除 Server 上的 Email，这取决于 Mail Client 的设置。

**8. Summary Notes**

**Mail Access Protocols**

- Email 首先通过 SMTP 传送到 Recipient's Mail Server，并储存在 Recipient's Mailbox。
- 使用 Always-on Shared Mail Server，使发送者和接收者不需要同时在线。
- Sender's Mail Server 使用 Message Queue 处理暂时无法送达的 Email，并进行 Retry。
- SMTP 是 Push Protocol，不能用于从 Mailbox 获取 Email。
- HTTP 用于 Web-based Email Access。
- IMAP 专门用于远程访问、管理和同步 Mailbox。
- HTTP 和 IMAP 都允许用户管理储存在 Mail Server 上的 Email。

最重要的是记住整个 Email Architecture：

![CleanShot 2026-12-10 at 6.04.28 PM](./assets/CleanShot%202026-12-10%20at%206.04.28%20PM.png)

**SMTP 解决的是 Email 如何送达，Mail Access Protocol 解决的是 Email 送达以后，用户如何访问它。**

## 2.4 DNS — The Internet’s Directory Service

这一节的 introduction（课本第 111 页）并没有马上解释 DNS 的工作原理，而是先引导我们思考一个更 fundamental 的问题：

**为什么 Internet 上的 Host 已经拥有 Hostname，却还需要 IP Address？为什么我们需要 DNS 来连接这两种 Identifier？**

理解这个问题，就能够理解 DNS 被设计出来的原因。

**1. 从人类社会的 Identifier 开始**

作者首先使用人类社会作为类比。

在现实生活中，同一个人可以通过不同的 Identifier 来识别。

例如：

| Identifier             | Example        |
| ---------------------- | -------------- |
| Name                   | John Tan       |
| Identity Card Number   | 040815-XX-XXXX |
| Driving License Number | 某个驾照编号   |

虽然这些 Identifier 都可以用于识别同一个人，但在不同的场景下，我们会倾向于使用不同的 Identifier。

<img src="./assets/CleanShot%202026-12-11%20at%2010.02.40%20AM.png" alt="CleanShot 2026-12-11 at 10.02.40 AM" style="zoom:80%;" />

例如，当你认识一个新朋友时，你会问他的名字，而不是他的 Identity Card Number。

但是对于政府的 Database System，使用固定格式的 Identity Card Number 通常比使用 Name 更方便，因为 Name 可能重复，而且长度不固定。

这就带出了一个重要的设计思想：

**同一个 Entity 可以拥有不同的 Identifier，以满足不同使用者的需求。**

Internet 也是采用类似的思想。

**2. Internet Host 的两种 Identifier**

首先回顾一下 Chapter 1 的概念：Host（也称为 End System）是连接到 Internet 并运行 Application 的设备，例如 Laptop、Smartphone、Web Server 和 Mail Server。

在 Internet 中，作者介绍了两种用于识别 Host 的 Identifier：

<img src="./assets/CleanShot%202026-12-11%20at%2010.02.56%20AM.png" alt="CleanShot 2026-12-11 at 10.02.56 AM" style="zoom:80%;" />

**2.1 Hostname**

Hostname 是用于识别 Host 的一种名称。

书中给出的例子包括：

- `www.facebook.com`
- `www.google.com`
- `gaia.cs.umass.edu`

Hostname 最大的优点就是 **Mnemonic**，也就是容易让人记忆。

例如，你每天想使用 Google，你只需要记住 `www.google.com`，而不需要记住一串数字。

但是，从 Router 的角度来看，Hostname 并不是一个理想的 Identifier。

**2.2 Hostname 存在的两个问题**

**Problem 1：缺乏 Network Location Information**

假设 Router 收到了一个 Packet，它需要将这个 Packet 发送给：

```
www.google.com
```

Router 应该往哪个方向 Forward 这个 Packet？应该经过哪个 Network？

单凭这个 Hostname，Router 并不能知道。

作者使用了 `www.eurecom.fr` 作为例子。虽然 `.fr` 是 France 的 Country Code，但它最多提供一点关于地理位置的线索，并不能告诉 Router 这个 Host 实际连接在哪一个 Network，甚至不能保证 Server 就位于 France。

**Problem 2：Variable-length Alphanumeric Characters**

Hostname 由长度不固定的字母、数字等字符组成。

<img src="./assets/CleanShot%202026-12-11%20at%2010.03.15%20AM.png" alt="CleanShot 2026-12-11 at 10.03.15 AM" style="zoom:80%;" />

Router 需要高速处理大量的 Packets。如果直接使用这种长度不固定、缺乏 Network Location Information 的 Identifier 来进行 Forwarding，就会增加处理的复杂性。

因此，Internet 使用另一种更适合 Router 处理的 Identifier：**IP Address**。

**3. IP Address**

书中给出了以下 IP Address：

```
121.7.106.83
```

IP Address 有两个非常重要的特点：

- Fixed-length
- Hierarchical Structure

这两个特点正是它适合 Router 使用的原因。

**3.1 Fixed-length Structure**

书中这里介绍的是 IPv4 Address。

一个 IPv4 Address 由 4 Bytes 组成，每个 Byte 有 8 Bits，因此总共有 32 Bits。

<img src="./assets/CleanShot%202026-12-11%20at%2010.03.49%20AM.png" alt="CleanShot 2026-12-11 at 10.03.49 AM" style="zoom:80%;" />

由于每个 Byte 有 8 Bits，因此能够表示的范围是：

\[ 0 \text{ to } 2^8-1=255 \]

这就是为什么 IPv4 Address 中，每个由 `.` 分隔的数字都必须在 0 到 255 之间。

例如，`192.168.1.300` 就不是一个有效的 IPv4 Address。

不论一个 IPv4 Address 看起来有多少个数字，它在 Binary Representation 中始终是 32 Bits。

| IPv4 Address      | Binary Length |
| ----------------- | ------------- |
| `8.8.8.8`         | 32 Bits       |
| `121.7.106.83`    | 32 Bits       |
| `192.168.100.200` | 32 Bits       |

这种固定长度的结构方便 Router 进行高速处理。

补充：书中此处使用 IPv4 来介绍 IP Address。IPv6 则使用 128 Bits，并不是所有 IP Address 都只有 4 Bytes。

**3.2 Hierarchical Structure**

这是整个 introduction 中最值得理解的概念。

Hierarchical Structure 的意思是：一个 Identifier 可以按照不同层级，逐渐缩小我们寻找目标的范围。

作者使用 Postal Address 作为类比。

假设你要寄一封信到以下地址：

<img src="./assets/CleanShot%202026-12-11%20at%2010.04.06%20AM.png" alt="CleanShot 2026-12-11 at 10.04.06 AM" style="zoom:80%;" />

邮递员不需要一开始就知道 No.12 在哪里，而是可以按照不同的层级逐渐接近目的地。

<img src="./assets/CleanShot%202026-12-11%20at%2010.04.21%20AM.png" alt="CleanShot 2026-12-11 at 10.04.21 AM" style="zoom:80%;" />

IP Address 也是采用类似的思想。

Internet 本身是一个 **Network of Networks**，也就是由许多不同的 Networks 组成的巨大 Network。

因此，Router 不需要知道全世界每一台 Host 的具体位置。它可以根据 Destination IP Address 的 Network Prefix，判断应该将 Packet Forward 到哪个方向。

<img src="./assets/CleanShot%202026-12-11%20at%2010.04.37%20AM.png" alt="CleanShot 2026-12-11 at 10.04.37 AM" style="zoom:80%;" />

随着 Network Prefix 包含越来越多的 Bits，我们能够识别越来越具体的 Network 范围。

这就是为什么 IP Address 不只是一个普通的 Identifier，它还携带了用于 Routing 的信息。

**注意：** IP Address 的层级指的是 Network Topology，而不是实际地理位置。每个 Byte 也不一定代表一个层级，真正的 Network 边界由 Network Prefix 决定。这个部分会在 Chapter 4 详细学习。

**4. Hostname vs IP Address**

现在我们可以理解为什么 Internet 同时需要这两种 Identifier。

| 特点                              | Hostname            | IPv4 Address            |
| --------------------------------- | ------------------- | ----------------------- |
| Example                           | `www.google.com`    | `121.7.106.83`          |
| 主要优势                          | 容易记忆            | 方便 Routing            |
| 人类容易使用                      | Yes                 | 相对困难                |
| Length                            | Variable-length     | Fixed-length，32 Bits   |
| Structure                         | Hierarchical Naming | Hierarchical Addressing |
| 提供 Network Location Information | 很少                | Yes                     |
| Router 用于 IP Forwarding         | No                  | Yes                     |

两种 Identifier 都有自己的价值，所以我们没有必要淘汰其中一种。

真正需要解决的是：如何让两种 Identifier 互相配合？

**5. 为什么需要 DNS？**

假设你打开 Browser，输入：

```
https://www.example.com
```

你知道自己想访问哪个 Website，但是底层的 Network 通信需要 Destination IP Address。

因此，我们需要一个能够根据 Hostname 查询对应 IP Address 的 Service。

这就是 **DNS（Domain Name System）** 存在的主要原因。

<img src="./assets/CleanShot%202026-12-11%20at%2010.04.55%20AM.png" alt="CleanShot 2026-12-11 at 10.04.55 AM" style="zoom:80%;" />

DNS 让人类继续使用容易记忆的 Hostname，同时让底层 Network 继续使用适合 Routing 的 IP Address。

这也是为什么作者将这一节命名为 **The Internet’s Directory Service**。

Directory Service 就像手机里的 Contacts。你记住朋友的名字，Contacts 帮你找到电话号码，而真正拨打电话时使用的是电话号码，而不是名字。

同样，DNS 负责查询对应的 IP Address，而不是负责将你的 HTTP Request 传送到 Web Server。

**6. 从 Software Engineering 的角度理解**

其实，这里也体现了一个很重要的 Software Engineering Design Principle：**Abstraction 和 Separation of Concerns**。

<img src="./assets/CleanShot%202026-12-11%20at%2010.05.10%20AM.png" alt="CleanShot 2026-12-11 at 10.05.10 AM" style="zoom:80%;" />

例如，假设你开发了一个 Spring Boot Application，并部署到一个 Server 上。后来你更换了 Server：

|                  | Hostname          | IP Address   |
| ---------------- | ----------------- | ------------ |
| Before Migration | `api.example.com` | `192.0.2.10` |
| After Migration  | `api.example.com` | `192.0.2.20` |

你可以更新 DNS Mapping，而使用你的 API 的 Client 通常不需要修改 URL。在旧的 DNS Cache 失效后，Client 就可以查询到新的 IP Address。

这意味着 Application 不必与某个固定的 IP Address 紧密绑定。这种 Separation 带来了更好的 Flexibility 和 Maintainability。

这是我补充的实际开发例子，帮助你理解课本 introduction 背后的设计价值。

**7. Summary Notes**

**DNS — The Internet’s Directory Service**

Internet Hosts can be identified using two types of identifiers:

| Identifier | Characteristics                                              |
| ---------- | ------------------------------------------------------------ |
| Hostname   | Mnemonic, human-friendly, variable-length, provides little network location information. |
| IP Address | Fixed-length, hierarchical, suitable for routing and packet forwarding. |

**Why DNS is needed:**

Humans prefer hostnames because they are easier to remember, while routers prefer IP addresses because of their fixed-length and hierarchical structure. DNS bridges these two different requirements by resolving hostnames to IP addresses.

**Key takeaway：** DNS 的存在不是因为 IP Address 无法使用，而是因为人类和 Network Infrastructure 对 Identifier 有不同的需求。

### 2.4.1 Services Provided by DNS

这一节主要讲解 DNS（Domain Name System）为什么存在、它解决了什么问题，以及除了将 hostname 转换成 IP address 之外，它还提供哪些重要的服务。

**1. Why do we need DNS?**

**1.1 Hostname vs. IP address**

在 Internet 中，我们可以使用两种方式来识别一个 host（连接到网络的 end system）。

<img src="./assets/CleanShot%202026-12-11%20at%203.11.15%20PM.png" alt="CleanShot 2026-12-11 at 3.11.15 PM" style="zoom:80%;" />

人类喜欢使用有意义的文字，例如 `www.google.com`，因为我们比较容易记住这些名字。

但是 Router 在 Internet 中转发 packet 时，依据的是 destination IP address，而不是 hostname。

为什么 Router 更适合使用 IP address？

- **Fixed length：** IPv4 address 固定为 32 bits，IPv6 address 固定为 128 bits，方便进行统一处理。
- **Hierarchical structure：** IP address 具有层级结构，Router 可以通过 address prefix 判断应该把 packet 转发到哪个网络。
- **Efficient forwarding：** Router 不需要储存每一个网站的 hostname，只需要根据 IP address 和 forwarding table 转发 packet。

这就产生了一个矛盾：

<img src="./assets/CleanShot%202026-12-11%20at%203.11.37%20PM.png" alt="CleanShot 2026-12-11 at 3.11.37 PM" style="zoom:80%;" />

因此，我们需要一个 Directory Service，在人类容易记忆的 hostname 与网络使用的 IP address 之间建立 mapping。

这就是 DNS 最基本的存在意义。

**DNS 的主要任务是将 hostname 转换成 IP address，从而解决人类命名方式与网络寻址方式之间的差异。**

**2. What exactly is DNS?**

DNS 全称是 **Domain Name System**。

书中强调，DNS 不只是一个 Protocol，而是由两个部分组成的 System。

**2.1 A Distributed Database**

DNS 本身是一个 Distributed Database，储存在大量具有层级关系的 DNS Server 中。

你可以暂时把它想象成一张巨大的 mapping table：

| Hostname         | IP address |
| ---------------- | ---------- |
| www.example.com  | 192.0.2.10 |
| api.example.com  | 192.0.2.20 |
| shop.example.com | 192.0.2.30 |
| mail.example.com | 192.0.2.40 |

但实际上，这张 table 并不是储存在某一台管理整个 Internet 的 Server 中，而是分布在世界各地的 DNS Server 中。

<img src="./assets/CleanShot%202026-12-11%20at%203.12.01%20PM.png" alt="CleanShot 2026-12-11 at 3.12.01 PM" style="zoom:80%;" />

这种结构称为 Distributed Hierarchical Database。

至于为什么 DNS 必须采用 Distributed Architecture，以及不同 DNS Server 如何合作，会在 **2.4.2 Overview of How DNS Works** 详细解释。

**2.2 An Application-Layer Protocol**

有了 Database 还不够，我们还需要一套规则，让 Computer 知道如何向 DNS Server 查询资料。

例如，Computer 想要知道 `www.example.com` 的 IP address：

<img src="./assets/CleanShot%202026-12-11%20at%203.12.43%20PM.png" alt="CleanShot 2026-12-11 at 3.12.43 PM" style="zoom:80%;" />

DNS Protocol 定义了 DNS Client 和 DNS Server 应该如何交换 messages，包括 Query 和 Reply 的格式以及处理方式。

| Property              | Description                           |
| --------------------- | ------------------------------------- |
| Full name             | Domain Name System                    |
| Layer                 | Application Layer                     |
| Architecture          | Client-Server                         |
| Transport Protocol    | 通常使用 UDP，也支持 TCP              |
| Standard Port         | 53                                    |
| DNS Server Software   | BIND（Berkeley Internet Name Domain） |
| Fundamental Standards | RFC 1034、RFC 1035                    |

书中主要以 UDP port 53 来介绍 DNS 的基本运作方式。补充一点：实际 DNS 也支持 TCP，例如 UDP response 被截断时，可以使用 TCP 重新查询。

所以，理解 DNS 时应该区分两个概念：

- **DNS Database**：负责储存资料。
- **DNS Protocol**：负责查询和交换资料。

两者共同组成 DNS。

**3. How DNS works with HTTP**

在前面的 Section 2.2，我们学习了 HTTP。但是当 Browser 想要发送 HTTP Request 时，它首先需要知道 Web Server 的 IP address。

假设你在 Browser 输入：

![CleanShot 2026-12-11 at 3.13.00 PM](./assets/CleanShot%202026-12-11%20at%203.13.00%20PM.png)

Browser 知道你要访问哪个 hostname，以及你要获取哪个 resource，但是它还不知道 Web Server 的 IP address。

因此，它需要先使用 DNS。

<img src="./assets/CleanShot%202026-12-11%20at%203.13.29%20PM.png" alt="CleanShot 2026-12-11 at 3.13.29 PM" style="zoom:80%;" />

Next 

这里有一个非常重要的概念：

**DNS Server 并不负责返回网页，也不会代替 Browser 发送 HTTP Request。它只负责提供 Browser 所需要的地址等资料。**

Browser 获得 IP address 后，就可以与 Web Server 进行通信。

**DNS introduces additional delay**

由于 Browser 通常需要先完成 DNS Lookup，才能与目标 Web Server 建立新的 connection，所以 DNS 会带来额外的 delay。

例如，假设以下耗时：

<img src="./assets/CleanShot%202026-12-11%20at%203.13.51%20PM.png" alt="CleanShot 2026-12-11 at 3.13.51 PM" style="zoom:80%;" />

为了减少这种 delay，DNS 使用 **Caching**。

如果附近的 DNS Server 已经查询过某个 hostname，就可以暂时保存其 mapping。下一次有人查询相同的 hostname 时，可以直接使用尚未过期的结果。

这不仅减少 DNS Lookup 的 delay，也减少 Internet 中的 DNS traffic。

**4. Four services provided by DNS**

很多人认为 DNS 只有一个功能，就是把 hostname 转换成 IP address。

实际上，书中介绍了四种重要的服务。

<img src="./assets/CleanShot%202026-12-11%20at%203.14.09%20PM.png" alt="CleanShot 2026-12-11 at 3.14.09 PM" style="zoom:80%;" />

接下来逐一理解每个服务背后的设计动机。

**4.1 Hostname-to-IP Address Translation**

这是 DNS 最基本的功能。

例如：

<img src="./assets/CleanShot%202026-12-11%20at%203.14.22%20PM.png" alt="CleanShot 2026-12-11 at 3.14.22 PM" style="zoom:77%;" />

这种过程也称为 **Name Resolution**。

在 DNS Database 中，通常使用以下两种 DNS Record 储存这种 mapping：

| Record Type | Function                |
| ----------- | ----------------------- |
| A Record    | Hostname → IPv4 address |
| AAAA Record | Hostname → IPv6 address |

这种设计还有一个很重要的好处：将 hostname 和实际 Server 的 IP address 分离。

假设你部署了一个网站：

|            | Before          | After           |
| ---------- | --------------- | --------------- |
| Hostname   | www.example.com | www.example.com |
| IP address | 192.0.2.10      | 192.0.2.20      |
| Server     | Old Server      | New Server      |

如果你更换了 Server，只需要更新 DNS Record。等旧的 Cache 过期并完成重新查询后，用户就可以通过原本的 hostname 访问新的 Server。

用户不需要记住新的 IP address。

从 Software Engineering 的角度来看，这也是一种 **Abstraction 和 Indirection**：用户依赖的是相对稳定的名字，而不是可能改变的底层实现位置。

**4.2 Host Aliasing**

*What problem does it solve?*

在一个大型企业中，Server 的 hostname 可能非常复杂。

例如书中使用的例子：

```
relay1.west-coast.enterprise.com
```

这种命名方式可以帮助公司的管理员识别 Server 的用途、编号和位置。

但是对于普通用户而言，这个 hostname 太长了，不方便记忆。

因此 DNS 允许一个 host 拥有一个或多个更简单的名字。

*Canonical hostname vs. Alias hostname*

| Term               | Example                          | Meaning                      |
| ------------------ | -------------------------------- | ---------------------------- |
| Canonical hostname | relay1.west-coast.enterprise.com | 被 Alias 指向的正式 hostname |
| Alias hostname     | enterprise.com                   | 比较容易记忆的替代名字       |
| Alias hostname     | www.enterprise.com               | 另一个替代名字               |

Canonical 在 Computer Science 中通常表示一种正式、标准的形式，而 Alias 表示同一个对象的另一个名字。

<img src="./assets/CleanShot%202026-12-11%20at%203.14.47%20PM.png" alt="CleanShot 2026-12-11 at 3.14.47 PM" style="zoom:80%;" />

DNS 可以帮助 Application 找到 Alias hostname 对应的 Canonical hostname，并进一步获得 IP address。

一般的 Host Aliasing 可以通过 **CNAME Record（Canonical Name Record）** 实现。

需要注意的是，书中的例子是为了说明 Aliasing 的概念。在标准 DNS 中，像 `enterprise.com` 这样的 Zone Apex 通常不能直接设置普通 CNAME Record，因为它还需要其他必要的 DNS Record。

*Why is Host Aliasing useful?*

假设公司内部调整了 Server 的部署方式，原本的 Server 名字不再适用，公司可以修改 Alias 指向的目标，而用户依然使用原来的 `www.enterprise.com`。

所以 Host Aliasing 不只是让 hostname 更好记，也让系统的内部结构更容易改变，而不影响用户使用的名字。

**4.3 Mail Server Aliasing**

这个服务与之前学习的 **SMTP（Simple Mail Transfer Protocol）** 密切相关。

*What problem does it solve?*

假设 Bob 的 Email address 是：

```
bob@yahoo.com
```

其中：

<img src="./assets/CleanShot%202026-12-11%20at%203.15.35%20PM.png" alt="CleanShot 2026-12-11 at 3.15.35 PM" style="zoom:80%;" />

但是负责接收 Yahoo Email 的 Mail Server，其实际 hostname 可能是：

```
relay1.west-coast.yahoo.com
```

我们当然不希望 Bob 的 Email address 变成：

```
bob@relay1.west-coast.yahoo.com
```

因此，我们需要一种方式，让 Mail Server 能够通过简单的 domain name 找到真正负责接收邮件的 Mail Server。

这就是 **Mail Server Aliasing**。

*How does it work?*

DNS 提供一种特殊的 Record，称为 **MX Record（Mail Exchange Record）**。

<img src="./assets/CleanShot%202026-12-11%20at%203.15.56%20PM.png" alt="CleanShot 2026-12-11 at 3.15.56 PM" style="zoom:80%;" />

发送邮件的 Mail Server 会通过 MX Record 找到接收邮件的 Mail Server hostname，再查询其 IP address，最后通过 SMTP 发送邮件。

*Why is MX Record necessary?*

假设一家公司拥有 `enterprise.com`，并且同时提供 Website 和 Email 服务。

它可以让这两种服务使用相同的 domain name，却由不同的 Server 负责。

<img src="./assets/CleanShot%202026-12-11%20at%203.17.42%20PM.png" alt="CleanShot 2026-12-11 at 3.17.42 PM" style="zoom:80%;" />

虽然 Website 和 Email address 使用相同的 domain name，但 DNS 可以根据 Query 的 Record Type 提供不同的结果。

这也说明了 DNS Database 并不只储存 hostname 和 IP address，还储存不同类型的服务信息。

**4.4 Load Distribution**

这是 DNS 在大型 Distributed System 中一个非常重要的应用。

*What problem does it solve?*

假设你经营一个非常受欢迎的网站，每天有数百万用户访问。

如果所有用户都访问同一台 Server，会发生什么？

<img src="./assets/CleanShot%202026-12-11%20at%203.17.58%20PM.png" alt="CleanShot 2026-12-11 at 3.17.58 PM" style="zoom:80%;" />

Server 的 CPU、Memory、Network Bandwidth 都是有限的。当用户数量超过 Server 的处理能力时，Response Time 会增加，甚至可能导致服务无法使用。

一种解决方案就是部署多台 Server，让它们提供相同的网站服务。

这种方式称为 **Server Replication**。

但是又产生了一个新问题：所有用户都输入相同的 hostname，那么如何让不同用户连接到不同的 Server？

DNS 可以帮助解决这个问题。

*One hostname, multiple IP addresses*

假设我们有三台提供相同网站服务的 Server。

| Hostname        | IP address | Server   |
| --------------- | ---------- | -------- |
| www.example.com | 192.0.2.10 | Server A |
| www.example.com | 192.0.2.20 | Server B |
| www.example.com | 192.0.2.30 | Server C |

注意，同一个 hostname 可以对应多个 IP address。

DNS 可以在收到 Query 后，返回整组 IP address，并轮流改变它们的排列顺序。

这种方式通常称为 **DNS Round Robin** 或 **DNS Rotation**。

*Is DNS Load Distribution the same as a Load Balancer?*

不完全一样。这里补充一个实际 Backend Architecture 中很重要的区别。

<img src="./assets/CleanShot%202026-12-11%20at%203.18.31%20PM.png" alt="CleanShot 2026-12-11 at 3.18.31 PM" style="zoom:80%;" />

| Feature                       | DNS Round Robin       | Proxy-based Load Balancer |
| ----------------------------- | --------------------- | ------------------------- |
| Distribution Level            | DNS Resolution        | Request 或 Connection     |
| 实际流量经过它吗？            | No                    | Yes                       |
| 能否根据实时负载选择 Server？ | 基础 Round Robin 不能 | 可以                      |
| 是否受 DNS Caching 影响？     | Yes                   | Backend 分配通常不受影响  |
| Server Health Check           | 基础机制没有          | 通常支持                  |

DNS Round Robin 虽然简单、容易扩展，但是不能保证每台 Server 获得完全相同数量的请求，也不能保证选择负载最低的 Server。

书中也提到，像 Akamai 这样的 Content Distribution 公司使用更加复杂的 DNS 机制来分配流量。这与之后的 **CDN（Content Distribution Network）** 有关。

**5. Why is DNS an Application-Layer Protocol?**

这是本节最后一个非常值得理解的设计理念。

你可能会觉得奇怪：

DNS 负责处理 IP address，而 IP address 属于 Network Layer，那么为什么 DNS 属于 Application Layer 呢？

因为一个 Protocol 属于哪一层，并不是由它所处理的资料决定的，而是由它的运行方式、所依赖的服务以及它承担的职责决定的。

<img src="./assets/CleanShot%202026-12-11%20at%203.18.47%20PM.png" alt="CleanShot 2026-12-11 at 3.18.47 PM" style="zoom:80%;" />

DNS 属于 Application Layer，原因有两个：

1. DNS 使用 Client-Server Paradigm，在不同的 end systems 之间交换 DNS Query 和 DNS Reply。
2. DNS 依赖底层的 Transport Protocol（例如 UDP）传输自己的 messages。

但是 DNS 与 HTTP 和 SMTP 又有一个很大的区别。

| Protocol | Purpose                                                  |
| -------- | -------------------------------------------------------- |
| HTTP     | 为 Web Application 提供资源交换服务                      |
| SMTP     | 为 Email Application 提供邮件传输服务                    |
| DNS      | 为其他 Application 和 Internet Software 提供名称查询服务 |

用户通常直接使用 Web Application 或 Email Application，却很少直接与 DNS 交互。

DNS 通常在幕后工作，为其他 Application 提供基础服务。

**A fundamental Internet design philosophy**

书中特别强调，Internet Architecture 的一个重要设计理念是：

**Much of the complexity is located at the edges of the network.**

也就是说，许多复杂的功能都由位于 Network Edge 的 end systems 实现，而不是全部放进 Network Core 的 Router 中。

DNS 就是很好的例子。

Router 不需要理解 `www.example.com` 代表什么网站，也不需要负责管理世界上所有的 hostname。

DNS Client 和 DNS Server 在 Network Edge 完成 Name Resolution，而 Router 继续专注于 packet forwarding。

这种职责分离让 Internet 更容易扩展，也允许 DNS 独立演进，而不需要改变所有 Router 的基本工作方式。

**6. Practical example for a Java Backend Developer**

假设你开发了一个 Spring Boot Application，并将它部署到 Cloud Server：

```
Server IP: 192.0.2.10
Spring Boot Port: 8080
```

一开始，你的 Frontend 可能需要通过以下 URL 调用 Backend API：

```
http://192.0.2.10:8080/api/users
```

但是这种 URL 不方便记忆，而且如果未来更换 Server，IP address 可能会改变。

因此，你可以配置 DNS：

```
api.example.com → 192.0.2.10
```

再通过配置了 HTTPS 的 Reverse Proxy 对外提供服务：

```
https://api.example.com/api/users
```

<img src="./assets/CleanShot%202026-12-11%20at%203.19.36%20PM.png" alt="CleanShot 2026-12-11 at 3.19.36 PM" style="zoom:80%;" />

这里每个 Component 都有不同的职责：

| Component   | Responsibility                                         |
| ----------- | ------------------------------------------------------ |
| DNS         | 找到 Server 的 IP address                              |
| TCP/IP      | 建立通信并传输数据                                     |
| HTTPS       | 定义并保护 Client 与 Server 之间的 Request 和 Response |
| Nginx       | 接收并转发 Request                                     |
| Spring Boot | 执行 Business Logic                                    |
| Database    | 储存和查询业务数据                                     |

需要注意，DNS 不负责处理 URL 的 Path，例如 `/api/users`，也不负责决定普通 HTTP URL 使用哪个 Port。这些都由其他 Component 或 Protocol 负责。

这个 Backend Deployment 例子是课本之外的补充，目的是将 DNS 和你学习的 Java Backend Development 联系起来。

**7. Try it yourself**

你可以在 MacBook 的 Terminal 中使用 `dig` 命令来观察真实的 DNS 查询结果。

**查询 IPv4 address：**

```
dig google.com A
```

**查询 IPv6 address：**

```
dig google.com AAAA
```

**查询 Mail Server：**

```
dig gmail.com MX
```

**查询 CNAME：**

```
dig www.github.com CNAME
```

如果只想查看简洁的查询结果，可以添加 `+short`：

```
dig google.com A +short
```

你可能会发现一个 hostname 对应多个 IP address，这正好可以帮助你理解 DNS 如何支持 Server Replication 和 Load Distribution。

**8. Summary Notes**

**DNS — Domain Name System**

DNS 是一个 Distributed Hierarchical Database，同时也是一个 Application-Layer Protocol，为 Internet Application 提供 Directory Service。

| Service                    | Function                                    | DNS Record        |
| -------------------------- | ------------------------------------------- | ----------------- |
| Hostname-to-IP Translation | 找到 hostname 对应的 IP address             | A / AAAA          |
| Host Aliasing              | 允许使用更简单的 hostname 指向目标 hostname | CNAME             |
| Mail Server Aliasing       | 找到负责接收 Email 的 Mail Server           | MX                |
| Load Distribution          | 将流量分配到多台 Replicated Server          | Multiple A / AAAA |

**Key Concepts**

- DNS 使用 Client-Server Paradigm。
- DNS 通常使用 UDP port 53，也支持 TCP。
- DNS 为 HTTP、SMTP 等 Application-Layer Protocol 提供支持。
- DNS Caching 可以减少 DNS Lookup Delay 和 Network Traffic。
- DNS 将用户使用的名字与底层 Server 地址分离。
- DNS 体现了 Internet 将许多复杂功能放在 Network Edge 的设计理念。

这一节最核心的思想是：**DNS 不只是一个 hostname-to-IP translator，而是 Internet 的 Distributed Naming Infrastructure。它让 Application 可以依赖相对稳定的逻辑名称，而不需要直接依赖底层 Server 的物理部署和 IP address。**

以上按照课本第 112–113 页的内容与顺序讲解，额外补充了 DNS Record、Load Balancer 对比和 Backend Deployment 的实际应用。

下一节 **2.4.2 Overview of How DNS Works** 将进一步解释这些 DNS Server 如何在没有单一 Centralized Database 的情况下，共同完成全球范围的 DNS Resolution。

### 2.4.2 Overview of How DNS Works

上一节 2.4.1 介绍了 DNS 提供什么服务，而这一节开始深入 DNS 的内部机制：**整个 Internet 的 DNS 系统究竟是如何设计的，以及不同的 DNS Server 如何合作，找到一个 hostname 对应的 IP address。**

这一节实际上涉及几个非常重要的 System Design 概念：Distributed Database、Scalability、Hierarchy、Delegation 和 Caching。这些概念不仅适用于 DNS，也广泛应用于现代 Backend System。

**1. 从最基本的问题开始：DNS 是如何被使用的？**

假设你打开 Browser，输入：

```
https://www.amazon.com/products
```

你知道 Amazon 的 hostname 是 `www.amazon.com`，但是在 IP 层，计算机需要使用 IP address 来指定数据的目的地。

因此，在没有现成的 IP address 或可复用的连接时，Browser 需要先获得 hostname 对应的 IP address。

<img src="./assets/CleanShot%202026-12-12%20at%205.07.13%20PM.png" alt="CleanShot 2026-12-12 at 5.07.13 PM" style="zoom:80%;" />

整个过程可以分为：

1. Browser 调用 DNS Client，要求查询 hostname。
2. DNS Client 发送 DNS Query。
3. DNS 系统寻找对应的 IP address。
4. DNS Client 收到 DNS Reply。
5. IP address 被交给 Browser。
6. Browser 使用这个 IP address 与 Web Server 通信。

教材将 DNS 描述为一个 **Black Box**。

对于 Browser 来说，它不需要知道 DNS 内部有多少 Server、如何寻找 IP address、如何储存数据。它只需要提供 hostname，然后获得 IP address。

这其实也是 Software Engineering 中的 Abstraction 思想。

**2. 为什么不直接使用一个 DNS Server？**

假设你是 DNS 的设计者。在设计 DNS 时，最直观的做法可能是建立一个巨大的 Database，储存全世界所有 hostname 和 IP address 的 mapping。

<img src="./assets/CleanShot%202026-12-12%20at%205.07.55%20PM.png" alt="CleanShot 2026-12-12 at 5.07.55 PM" style="zoom:80%;" />

全世界的计算机都向这个 DNS Server 查询 IP address。

这种设计称为 **Centralized Architecture**。

虽然设计非常简单，但教材指出，它存在四个严重的问题。

**2.1 Single Point of Failure (SPOF)**

如果唯一的 DNS Server crash，那么所有依赖它进行新 DNS Lookup 的用户都会受到影响。

即使 Amazon、Google、Facebook 的 Web Server 都正常运行，用户也可能无法找到它们的 IP address。

**2.2 Traffic Volume**

全世界有数十亿用户，每天产生大量 DNS Query。

如果所有 Query 都发送给同一个 DNS Server，那么这个 Server 将承担极大的 Network Traffic 和 Processing Load，最终形成 Bottleneck。

**2.3 Distant Centralized Database**

假设唯一的 DNS Server 位于 New York，而你在 Malaysia。

即使你只是想访问一个 Malaysia 本地的网站，也可能需要先向 New York 发送 DNS Query。

这会产生不必要的 Network Delay，特别是 Propagation Delay。

**2.4 Maintenance**

每天都有新的 hostname 被创建、旧的 hostname 被删除，以及 IP address 被修改。

如果只有一个 Database，所有组织的 DNS 数据都需要集中维护。Database 会非常庞大，而且管理起来非常复杂。

**核心问题：Scalability**

| 问题                    | 造成的影响    |
| ----------------------- | ------------- |
| Single Point of Failure | Reliability   |
| Traffic Volume          | Performance   |
| Distant Database        | Latency       |
| Maintenance             | Manageability |

Centralized DNS 最大的问题就是无法很好地 Scale。

因此，DNS 从设计上就是一个 **Distributed System**，而不是一个集中储存所有数据的 Server。

以上就是教材第 114 页提出 Distributed DNS 的设计动机。

**3. A Distributed, Hierarchical Database**

为了解决 Scalability 问题，DNS 采用了两个非常重要的设计思想：

- **Distributed**：将 DNS records 分散储存在世界各地的 DNS Server，而不是全部放在同一个 Server。
- **Hierarchical**：将 DNS Server 按照不同的管理范围组织成一个 Hierarchy。

但是，这里出现了一个新的问题：既然数据分散储存在不同的 Server，那么我们怎么知道应该去哪个 Server 查找呢？

这就是 Hierarchy 存在的原因。

**3.1 DNS Hierarchy**

以下是教材 Figure 2.15（Page 115）的结构：

<img src="./assets/CleanShot%202026-12-12%20at%205.08.27%20PM.png" alt="CleanShot 2026-12-12 at 5.08.27 PM" style="zoom:80%;" />

DNS Hierarchy 主要由三类 DNS Server 组成：

| DNS Server               | 主要职责                                    |
| ------------------------ | ------------------------------------------- |
| Root DNS Server          | 知道应该去哪个 TLD Server                   |
| TLD DNS Server           | 知道应该去哪个负责特定 domain 的 DNS Server |
| Authoritative DNS Server | 管理其负责范围内的 DNS records              |

除此之外，还有一个非常重要的 Local DNS Server，不过它严格来说并不属于这个 Hierarchy。

**3.2 为什么 Domain Name 要这样命名？**

观察以下 hostname：

<img src="./assets/CleanShot%202026-12-12%20at%205.09.15%20PM.png" alt="CleanShot 2026-12-12 at 5.09.15 PM" style="zoom:80%;" />

完整的 DNS name 实际上可以写成 `www.amazon.com.`，最后面的 `.` 代表 Root，日常使用时通常省略。

DNS name 从右往左表示越来越具体的管理范围。

```
.                     Root
└── com               Top-Level Domain
    └── amazon       Second-Level Domain
        ├── www
        ├── mail
        └── api
```

你可以把它想象成 File System 中的 Directory Tree：

```
/com/amazon/www
```

这种命名方式让 DNS 可以根据 hostname 的结构，逐步缩小寻找范围，而不需要搜索整个 Internet 的 Database。

这种将管理权交给下一级的设计思想称为 **Delegation**。

**4. 四种 DNS Server 的职责**

**4.1 Root DNS Server**

Root DNS Server 位于 DNS Hierarchy 的最高层。

它并不储存全世界所有网站的 IP address，而是知道不同 TLD 应该由哪些 DNS Server 负责。

假设我们询问 Root DNS Server：

> `www.amazon.com` 的 IP address 是什么？

Root DNS Server 会检查 `.com`，然后告诉我们应该去哪个 `.com` TLD Server 查询。

![CleanShot 2026-12-12 at 5.09.39 PM](./assets/CleanShot%202026-12-12%20at%205.09.39%20PM.png)

这里有一个常见误解：全世界是不是只有 13 台 Root DNS Server？

并不是。根据教材 Figure 2.16 的 2024 年数据：

![CleanShot 2026-12-12 at 5.10.02 PM](./assets/CleanShot%202026-12-12%20at%205.10.02%20PM.png)

![CleanShot 2026-12-12 at 5.10.16 PM](./assets/CleanShot%202026-12-12%20at%205.10.16%20PM.png)

这 13 个 Root Server identity 由 12 个组织管理，并通过 IANA (Internet Assigned Numbers Authority) 协调。

补充理解：Root Server 可以通过 Anycast 等技术，让多个地理位置不同的 Server Instance 使用相同的 IP address，从而分散 Traffic、降低 Latency，并提高 Availability。

**4.2 Top-Level Domain (TLD) Server**

TLD 是 Domain Name 中最右侧的非 Root 部分。

例如：

| Domain Name   | TLD    |
| ------------- | ------ |
| amazon.com    | `.com` |
| wikipedia.org | `.org` |
| nyu.edu       | `.edu` |
| example.net   | `.net` |
| example.my    | `.my`  |
| example.jp    | `.jp`  |

不同的 TLD 有各自负责的 DNS Infrastructure。

例如，教材提到 `.com` 的 TLD Servers 由 Verisign 管理，`.edu` 的 TLD Servers 由 Educause 管理。

TLD Server 的主要工作是告诉查询者，应该去哪个 Server 继续查询特定 domain。

![CleanShot 2026-12-12 at 5.10.45 PM](./assets/CleanShot%202026-12-12%20at%205.10.45%20PM.png)

注意，`.com` TLD Server 通常不会储存 `www.amazon.com` 的最终 IP address。

它主要储存的是 Delegation 信息。

**4.3 Authoritative DNS Server**

Authoritative 的意思是：对于某个管理范围，它拥有正式的、可信的 DNS records。

例如，负责 `amazon.com` 的 Authoritative DNS Server 可能管理以下 records：

| Hostname        | IP address（假设） |
| --------------- | ------------------ |
| www.amazon.com  | 192.0.2.10         |
| api.amazon.com  | 192.0.2.20         |
| mail.amazon.com | 192.0.2.30         |

![CleanShot 2026-12-12 at 5.11.10 PM](./assets/CleanShot%202026-12-12%20at%205.11.10%20PM.png)

一个 Organization 可以自己运行 Authoritative DNS Server，也可以使用第三方 DNS Hosting Provider。

从 System Design 的角度来看，这种设计让每个 Organization 可以独立管理自己的 DNS records，而不需要让 Root DNS Server 管理全世界所有网站的 IP address。

**4.4 Local DNS Server**

这是与你的 Computer 最直接相关的 DNS Server。

Local DNS Server 通常也称为：

- Default Name Server
- DNS Resolver
- Recursive Resolver（提供 Recursive Resolution 时）

前面介绍的 Root、TLD、Authoritative DNS Server 主要负责组织和提供 DNS 信息。

而 **Local DNS Server 负责帮助 Client 寻找这些信息。**

<img src="./assets/CleanShot%202026-12-12%20at%205.11.28%20PM.png" alt="CleanShot 2026-12-12 at 5.11.28 PM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-12%20at%205.16.34%20PM.png" alt="CleanShot 2026-12-12 at 5.16.34 PM" style="zoom:80%;" />

你的 Computer 通常不需要亲自向 Root DNS Server、TLD DNS Server 和 Authoritative DNS Server 逐个查询。

它只需要将任务交给 Local DNS Server。

*那么，Computer 怎么知道 Local DNS Server 的 IP address？*

当你的 Computer 连接到 WiFi 或其他 Network 时，通常会通过 DHCP (Dynamic Host Configuration Protocol) 获得 Network Configuration，其中包括 DNS Server 的 IP address。

你也可以手动配置 DNS Server，例如：

| DNS Provider      | DNS Server IP address |
| ----------------- | --------------------- |
| Google Public DNS | `8.8.8.8`             |
| Cloudflare DNS    | `1.1.1.1`             |
| Quad9             | `9.9.9.9`             |

这里的 `8.8.8.8` 并不是 Root DNS Server，而是提供 Recursive DNS Resolution 服务的 DNS Server。

另外，Local DNS Server 的 Local 并不意味着它一定运行在你的 Computer 或 Router 上，它也可以是远程的公共 DNS Resolver。

**5. 完整的 DNS Lookup Process**

理解了每个 DNS Server 的职责后，我们就可以把它们连接起来了。

教材 Figure 2.17 使用以下例子：

| Role                     | Hostname            |
| ------------------------ | ------------------- |
| Requesting Host          | `cse.nyu.edu`       |
| Local DNS Server         | `dns.nyu.edu`       |
| Target Host              | `gaia.cs.umass.edu` |
| Authoritative DNS Server | `dns.umass.edu`     |

假设所有相关 Cache 都是空的。

<img src="./assets/CleanShot%202026-12-12%20at%205.15.23%20PM.png" alt="CleanShot 2026-12-12 at 5.15.23 PM" style="zoom:80%;" />

整个过程总共发送了 **8 条 DNS Messages**。

| Message | Sender → Receiver     | 内容                   |
| ------- | --------------------- | ---------------------- |
| 1       | Host → Local          | Query                  |
| 2       | Local → Root          | Query                  |
| 3       | Root → Local          | TLD referral           |
| 4       | Local → TLD           | Query                  |
| 5       | TLD → Local           | Authoritative referral |
| 6       | Local → Authoritative | Query                  |
| 7       | Authoritative → Local | IP address             |
| 8       | Local → Host          | IP address             |

也就是 4 条 Query Messages 和 4 条 Reply Messages。

**5.1 DNS Hierarchy 一定只有三层吗？**

不一定。教材在 Page 117–118 特别提到了这种情况。

假设 University of Massachusetts 将 Computer Science Department 的 DNS 管理权交给另一个 DNS Server：

<img src="./assets/CleanShot%202026-12-12%20at%205.15.45%20PM.png" alt="CleanShot 2026-12-12 at 5.15.45 PM" style="zoom:80%;" />

在这种情况下，`dns.umass.edu` 并不会直接返回最终的 IP address，而是告诉 Local DNS Server 去查询 `dns.cs.umass.edu`。

因此，会额外产生一组 Query 和 Reply，总共 **10 条 DNS Messages**。

这体现了 DNS 的 Delegation 机制：一个 Organization 可以进一步将不同 Subdomain 的管理权交给不同 Department。

**6. Recursive Query vs Iterative Query**

这是本节非常重要、也很容易混淆的两个概念。

它们的区别并不在于 Query 的目标是什么，而在于：

**收到 Query 的 Server，需要承担多少查找责任？**

**6.1 Recursive Query**

Recursive Query 的含义是：请你帮我找到最终的答案，而不是告诉我下一步该去哪里找。

例如，你去图书馆找一本书，告诉工作人员书名。工作人员负责到不同的部门查询，找到书之后交给你。

你只需要等待最终结果。

教材 Figure 2.18 展示了一种所有 Query 都采用 Recursive Query 的情况。

<img src="./assets/CleanShot%202026-12-12%20at%205.17.09%20PM.png" alt="CleanShot 2026-12-12 at 5.17.09 PM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-12%20at%205.18.16%20PM.png" alt="CleanShot 2026-12-12 at 5.18.16 PM" style="zoom:80%;" />

Root DNS Server 在这个模型中需要主动向 TLD Server 发出 Query，并等待结果。

不过，这并不是 Internet 中常见的完整 DNS Resolution 模式。

**6.2 Iterative Query**

Iterative Query 的含义是：请告诉我你所知道的信息。如果你不知道最终答案，就告诉我应该去哪里继续寻找。

比如你去图书馆找书：

图书馆工作人员告诉你去 Computer Science Department，Computer Science Department 又告诉你去 Networking Section，最后你自己找到那本书。

每个工作人员只需要提供自己知道的信息，而不需要负责整个寻找过程。

![CleanShot 2026-12-12 at 5.18.40 PM](./assets/CleanShot%202026-12-12%20at%205.18.40%20PM.png)

**6.3 两者的区别**

|                  | Recursive Query      | Iterative Query       |
| ---------------- | -------------------- | --------------------- |
| 请求含义         | 帮我找到最终答案     | 告诉我你知道的信息    |
| 谁负责继续查询？ | 接收 Query 的 Server | 发出 Query 的一方     |
| Response         | 最终答案或查询失败   | 答案、Referral 或错误 |
| 接收方的查找负担 | 较高                 | 较低                  |

**6.4 现实中的 DNS 使用哪一种？**

实际上，两种方式通常结合使用。这就是教材 Figure 2.17 想表达的内容。

![CleanShot 2026-12-12 at 5.19.35 PM](./assets/CleanShot%202026-12-12%20at%205.19.35%20PM.png)

Computer 使用 Recursive Query 是因为它希望将复杂的查找工作交给 Local DNS Server。

Local DNS Server 使用 Iterative Queries，则让 Root 和 TLD Server 不必承担整个查找过程。

这样就能将查找负担分散到大量的 Local DNS Server，而不是集中在 DNS Hierarchy 的高层。

这又回到了 DNS 最初的设计目标：**Scalability。**

**7. DNS Caching**

前面提到，每一次完整的 DNS Lookup 可能需要 8 条甚至 10 条 DNS Messages。

假设每个人每次访问 Google 都必须重新执行整个过程，那么 DNS 系统仍然需要处理大量 Traffic。

有没有办法避免重复工作？

答案就是 DNS Caching。

**7.1 DNS Caching 的工作原理**

假设 User A 第一次查询 `cnn.com`。

Local DNS Server 完成查询之后，除了返回 IP address 给 User A，还会将获得的 DNS records 暂时储存在自己的 Cache 中。

当 User B 也查询 `cnn.com` 时，Local DNS Server 就不需要再重新查询整个 Hierarchy。

<img src="./assets/CleanShot%202026-12-12%20at%205.20.08%20PM.png" alt="CleanShot 2026-12-12 at 5.20.08 PM" style="zoom:80%;" />

DNS Caching 带来两个主要好处：

- 降低 DNS Resolution Latency。
- 减少整个 Internet 中的 DNS Traffic。

特别重要的是，User A 和 User B 不需要使用同一台 Computer，只要它们使用同一个具有有效 Cache 的 DNS Resolver，就有机会共享查询结果。

**7.2 DNS Cache 不只是储存网站的 IP address**

很多初学者认为 DNS Cache 只储存以下信息：

```
www.amazon.com → IP address
```

实际上，Local DNS Server 也可以 Cache 查询过程中获得的其他信息。

例如：

| Cached Information                     | 可以跳过什么？     |
| -------------------------------------- | ------------------ |
| `.com` TLD Server 信息                 | Root DNS Server    |
| `amazon.com` Authoritative Server 信息 | Root 和 TLD Server |
| `www.amazon.com` IP address            | 整个上游查询过程   |

假设 Local DNS Server 之前查询过 `www.amazon.com`，但现在需要查询 `api.amazon.com`。

虽然它不知道 `api.amazon.com` 的 IP address，但可能已经知道负责 `amazon.com` 的 Authoritative DNS Server。

因此可以直接向该 Server 查询。

这就是为什么教材指出，现实中绝大多数 DNS Lookup 都不需要访问 Root DNS Server。

**7.3 为什么 DNS Cache 不能永久保存？**

假设 Amazon 更换了 Server：

```
旧 IP address：192.0.2.10
新 IP address：192.0.2.20
```

如果 Local DNS Server 永远保存旧的 IP address，那么用户可能永远无法访问新的 Server。

因此，DNS records 需要有一个有效期，称为 **TTL (Time To Live)**。

这里的 TTL 由 DNS record 的设置决定，并没有固定的统一时间。教材在下一节 2.4.3 会正式介绍 TTL 这个 field。

**7.4 DNS Caching 的 Trade-off**

|                           | Short TTL | Long TTL |
| ------------------------- | --------- | -------- |
| DNS Query 数量            | 较多      | 较少     |
| DNS Server Load           | 较高      | 较低     |
| Cache Hit 的机会          | 较低      | 较高     |
| IP address 更新的生效速度 | 较快      | 较慢     |
| Stale Data 的风险         | 较低      | 较高     |

这也是 Distributed System 中经典的 Performance 与 Data Freshness 之间的 Trade-off。

**8. DNS 使用什么 Protocol？**

教材在本节开头介绍了传统的 DNS 通信方式。

| Property                | Details                      |
| ----------------------- | ---------------------------- |
| Layer                   | Application Layer            |
| Transport Protocol      | 通常是 UDP，也支持 TCP       |
| Traditional Server Port | 53                           |
| Communication Model     | Query and Reply              |
| Architecture            | Distributed and Hierarchical |

**为什么 DNS 通常使用 UDP？**

因为传统 DNS Query 和 Reply 通常比较小，而且 DNS 主要采用简单的 Request-Response 模式。

如果使用 UDP，就不需要先进行 TCP Three-Way Handshake，从而降低查询的额外 Latency。

但 UDP 并不保证 Delivery，因此 DNS Client 或 Resolver 需要处理 Timeout 和 Retry 等情况。

**9. Practical Example：在 MacBook 上观察 DNS**

你可以打开 Terminal，使用 `dig` 命令观察 DNS 的实际工作过程。

**普通 DNS Lookup**

```
dig www.amazon.com
```

这个命令可以让你看到 DNS Reply 中的 Answer、TTL、Query Time，以及使用的 DNS Server 等信息。

**指定 DNS Resolver**

```
dig @8.8.8.8 www.amazon.com
```

这里明确要求使用 Google Public DNS。

**观察 DNS Hierarchy**

```
dig +trace www.amazon.com
```

这个命令会尝试从 Root 开始执行 Iterative Queries，让你观察 Root、TLD 和 Authoritative DNS Server 之间的 Delegation 过程。

这与教材 Figure 2.17 所介绍的机制密切相关，不过 `dig +trace` 是由 `dig` 自己执行逐级查询。

这部分是为了帮助你将教材知识与实际操作联系起来而增加的练习。

**10. Summary Notes**

<img src="./assets/CleanShot%202026-12-12%20at%205.21.21%20PM.png" alt="CleanShot 2026-12-12 at 5.21.21 PM" style="zoom:80%;" />

逻辑流程图：Cache Miss 时，Resolver 使用 Iterative Queries 寻找答案，而不是要求所有上游 Server 依次执行 Recursive Query。

| Concept                  | Key Takeaway                                        |
| ------------------------ | --------------------------------------------------- |
| Centralized DNS          | 存在 Scalability、SPOF、Latency 和 Maintenance 问题 |
| Distributed DNS          | 将 DNS records 分散储存在不同 Server                |
| Hierarchical DNS         | 按照 Domain Name 的结构组织管理范围                 |
| Delegation               | 将某个 Domain 的管理权交给其他 DNS Server           |
| Root DNS Server          | 提供 TLD Server 信息                                |
| TLD DNS Server           | 提供进一步的 Delegation 信息                        |
| Authoritative DNS Server | 管理正式的 DNS records                              |
| Local DNS Server         | 帮助 Client 执行 DNS Resolution                     |
| Recursive Query          | 要求对方负责获得最终结果                            |
| Iterative Query          | 要求对方提供已知答案或下一步信息                    |
| DNS Caching              | 避免重复查询，降低 Latency 和 Traffic               |
| TTL                      | 控制 Cache 的有效期                                 |

**11. 本节最重要的设计思想**

不要只是记住 DNS Lookup 的 8 个步骤。

你真正应该理解的是，DNS 如何通过三种设计解决一个全球规模的问题：

**Distribution** — 没有任何单一 Server 需要储存全世界所有 DNS records。

**Hierarchy & Delegation** — 即使数据分散在不同 Server，我们仍然可以有组织地找到负责该数据的 Server。

**Caching** — 已经完成的查询结果可以被重复利用，不必每次都从头开始寻找。

这三个设计思想在现代 Distributed System、Microservices、Service Discovery、CDN 和 Backend Architecture 中同样重要。

下一节 **2.4.3 DNS Records and Messages** 将继续解释这些 DNS Server 究竟储存什么数据，以及它们如何使用 A、NS、CNAME、MX 等不同的 Record Type 实现上述查询过程。

### 2.4.3 DNS Records and Messages

这一节是建立在前面 **2.4.1 Services Provided by DNS** 和 **2.4.2 Overview of How DNS Works** 的基础上的。

之前我们学习了 DNS 的 Hierarchical Architecture，以及 Local DNS Server 如何通过 Root DNS Server、TLD Server 和 Authoritative DNS Server 找到目标的 IP address。

但还有几个问题没有解决：

- DNS Server 到底储存了什么资料？
- 为什么 TLD Server 不知道目标网站的 IP address，却知道应该去问哪一个 DNS Server？
- DNS Server 之间发送的 Message 长什么样？
- 当我们购买一个新的 domain name 时，资料是如何进入 DNS Database 的？

这就是 Section 2.4.3 要解决的问题。

按照课本第 119–124 页的内容，我们可以将这一节分为四个部分：

| 内容                                | 核心问题             |
| ----------------------------------- | -------------------- |
| DNS Resource Records                | DNS 如何储存资料？   |
| DNS Messages                        | DNS 如何交换资料？   |
| Inserting Records into DNS Database | DNS 资料从哪里来？   |
| DNS Vulnerabilities                 | DNS 有哪些安全问题？ |

**1. DNS Resource Records (RRs)**

**1.1 为什么需要 DNS Records？**

首先，回想一下 DNS 的本质。

DNS 不只是一个 Protocol，它同时也是一个 **Distributed Database**。

假设世界上所有的 DNS 资料都储存在一张巨大的 table 中，它可能长这样：

| Name             | Value            | Type  | TTL   |
| ---------------- | ---------------- | ----- | ----- |
| www.example.com  | 192.0.2.10       | A     | 3600  |
| example.com      | dns.example.com  | NS    | 86400 |
| dns.example.com  | 192.0.2.20       | A     | 86400 |
| shop.example.com | www.example.com  | CNAME | 3600  |
| example.com      | mail.example.com | MX    | 3600  |

当然，实际的 DNS 并不是一张集中储存的 table，而是将资料分散在世界各地的 DNS Server 中。

其中，每一笔资料就叫作一个 **Resource Record (RR)**，也就是我们平时说的 DNS Record。

**1.2 Resource Record 的结构**

课本使用一个 four-tuple 来表示 Resource Record：

![CleanShot 2026-12-12 at 8.25.33 PM](./assets/CleanShot%202026-12-12%20at%208.25.33%20PM.png)

| Field | 含义                                              |
| ----- | ------------------------------------------------- |
| Name  | 这笔资料所对应的名称                              |
| Value | 这个名称所对应的资料                              |
| Type  | 决定 Name 和 Value 应该如何被理解                 |
| TTL   | Time To Live，决定这笔资料可以在 Cache 中保留多久 |

例如：

```
(www.example.com, 192.0.2.10, A, 3600)
```

它表示 `www.example.com` 对应的 IPv4 address 是 `192.0.2.10`，这笔资料可以被 Cache 3600 seconds。

**最重要的是，Name 和 Value 的含义并不是固定的，而是由 Type 决定的。**

这也是为什么 DNS 不只是一个 hostname-to-IP address mapping system。

**1.3 TTL（Time To Live）**

为什么 DNS Record 需要 TTL？

假设你经营一个网站，最初的网站 IP address 是 `192.0.2.10`，后来你更换了 Server，新的 IP address 是 `192.0.2.30`。

如果 Local DNS Server 永久保存旧的 IP address，那么用户就可能永远尝试连接旧的 Server。

TTL 就是为了解决这个问题。

TTL 的设计实际上是一种 Trade-off：

|                             | Short TTL | Long TTL |
| --------------------------- | --------- | -------- |
| DNS Query 数量              | 较多      | 较少     |
| Cache Hit Rate              | 较低      | 较高     |
| DNS Server Load             | 较高      | 较低     |
| IP address 变更后的更新速度 | 较快      | 较慢     |

注意，TTL 并不代表 domain name 的有效期，也不代表网站能够运行多久。它控制的是 DNS Record 在 Cache 中可以被使用多久。

**2. Types of DNS Records**

课本主要介绍了四种 DNS Records：

| Type  | Full Name      | Mapping                                    |
| ----- | -------------- | ------------------------------------------ |
| A     | Address        | Hostname → IPv4 address                    |
| NS    | Name Server    | Domain → Authoritative DNS Server hostname |
| CNAME | Canonical Name | Alias hostname → Canonical hostname        |
| MX    | Mail Exchange  | Domain → Mail Server hostname              |

不要单纯背诵这四个 Type。我们应该理解的是：**它们分别是为了解决什么问题而存在的？**

**2.1 A Record**

*要解决的问题*

人类比较容易记住 hostname，例如 `www.example.com`。

但是，当计算机通过 Internet 发送 IP packet 时，需要知道目标的 IP address。

因此，我们需要一个 Record 建立 hostname 与 IPv4 address 之间的关系。

<img src="./assets/CleanShot%202026-12-12%20at%208.26.05%20PM.png" alt="CleanShot 2026-12-12 at 8.26.05 PM" style="zoom:80%;" />

Record：

```
(www.example.com, 192.0.2.10, A, 3600)
```

当 DNS Client 询问 `www.example.com` 的 A Record 时，DNS Server 就可以返回相应的 IPv4 address。

一个 hostname 也可以拥有多个 A Records：

```
(www.example.com, 192.0.2.10, A, 3600)
(www.example.com, 192.0.2.11, A, 3600)
(www.example.com, 192.0.2.12, A, 3600)
```

这样，一个网站就可以对应多台 Web Server，有助于实现 Load Distribution。

补充知识：A Record 对应 IPv4 address，而 IPv6 address 使用 AAAA Record。这不是本节课本重点介绍的四种 Record 之一。

**2.2 NS Record**

NS Record 是理解整个 DNS Hierarchy 非常重要的一部分。

*要解决的问题*

假设 Local DNS Server 向 `.com` TLD Server 询问：

> What is the IP address of www.example.com?

但是 `.com` TLD Server 并不负责储存所有 `.com` 网站的 IP address。

如果它不储存这些 IP address，它又怎么知道应该去问谁？

答案就是 **NS Record**。

<img src="./assets/CleanShot%202026-12-12%20at%208.26.21%20PM.png" alt="CleanShot 2026-12-12 at 8.26.21 PM" style="zoom:80%;" />

Record：

```
(example.com, dns.example.com, NS, 86400)
```

它表示：如果你想知道 `example.com` 这个 domain 下的资料，可以去询问 `dns.example.com`。

*但是，这里出现了一个新的问题*

NS Record 返回的是 Authoritative DNS Server 的 hostname，而不是 IP address。

Local DNS Server 知道了 `dns.example.com`，却还不知道如何连接它。

难道要再进行一次 DNS Query，去寻找 `dns.example.com` 的 IP address？

如果这个 hostname 本身就在 `example.com` 里面，就可能出现循环依赖。

因此，Parent DNS Server 还可以提供相应的 A Record。

![CleanShot 2026-12-12 at 8.26.34 PM](./assets/CleanShot%202026-12-12%20at%208.26.34%20PM.png)

在这个例子中，Parent DNS Server 提供的 A Record 也称为 **Glue Record**（补充术语）。

它解决了如何找到下一层 DNS Server 的问题。

所以：

- A Record 告诉你目标的 IP address。
- NS Record 告诉你应该去询问哪一个 Authoritative DNS Server。

这两种 Record 的配合，就是 Hierarchical DNS Resolution 能够运作的重要原因。

**2.3 CNAME Record**

CNAME stands for Canonical Name。

首先理解两个概念：

**Canonical hostname** 是一个 Host 所使用的正式名称，而 **Alias hostname** 是为了方便使用而设置的另一个名称。

假设一家公司有一个 Web Server，它的 Canonical hostname 是：

```
server01.web.mycompany.com
```

但这个名字太长了，公司希望用户只需要输入：

```
www.mycompany.com
```

这时，就可以使用 CNAME Record。

![CleanShot 2026-12-12 at 8.27.02 PM](./assets/CleanShot%202026-12-12%20at%208.27.02%20PM.png)

对应的 DNS Records：

```
(www.mycompany.com, server01.web.mycompany.com, CNAME, 3600)

(server01.web.mycompany.com, 192.0.2.10, A, 3600)
```

*为什么不直接使用 A Record？*

其实可以，但是 CNAME 提供了一层 Indirection。

假设三个 hostname 都指向同一个 Server：

```
www.mycompany.com
shop.mycompany.com
portal.mycompany.com
```

如果全部使用 A Record，当 Server 的 IP address 改变时，就需要修改三个 A Records。

如果全部使用 CNAME 指向同一个 Canonical hostname，那么只需要修改 Canonical hostname 对应的 A Record。

![CleanShot 2026-12-12 at 8.27.18 PM](./assets/CleanShot%202026-12-12%20at%208.27.18%20PM.png)

这种设计降低了 hostname 与 IP address 之间的 Coupling。

代价是可能需要额外的 DNS Lookup，不过 DNS Server 可以通过 Cache 或在 Reply 中附带相关 Record 来减少查询。

另外，CNAME 并不是 HTTP Redirect，它发生在 DNS Resolution 阶段，并不会直接改变 Browser 的 URL。

**2.4 MX Record**

MX stands for Mail Exchange。

*要解决的问题*

假设你拥有一个 domain：

```
mycompany.com
```

你希望它同时支持网站和 Email：

```
https://mycompany.com

alice@mycompany.com
```

但是 Web Server 和 Mail Server 可能是两台完全不同的 Server。

那么，其他 Mail Server 怎么知道应该将 Email 发送到哪里？

这就是 MX Record 存在的原因。

![CleanShot 2026-12-12 at 8.27.33 PM](./assets/CleanShot%202026-12-12%20at%208.27.33%20PM.png)

DNS Records：

```
(mycompany.com, 192.0.2.10, A, 3600)

(mycompany.com, mail.mycompany.com, MX, 3600)

(mail.mycompany.com, 192.0.2.50, A, 3600)
```

当 Browser 想访问网站时，它可以查询 A Record。

当 Mail Server 想发送 Email 到 `alice@mycompany.com` 时，它会查询 MX Record，找到负责接收该 domain 的 Email 的 Mail Server，再获得该 Server 的 IP address。

这解释了为什么同一个 domain name 可以同时用于 Web 和 Email。

补充一点：实际的 MX Record 还包含 Preference，用于表示多个 Mail Server 之间的优先顺序，数值越小优先级越高。课本为了讲解基本原理，简化了这部分。

**2.5 四种 DNS Records 总结**

| Record | Name           | Value                | 解决的问题                   |
| ------ | -------------- | -------------------- | ---------------------------- |
| A      | Hostname       | IPv4 address         | 如何找到目标 Host？          |
| NS     | Domain         | DNS Server hostname  | 应该向谁查询？               |
| CNAME  | Alias hostname | Canonical hostname   | 如何给 Host 设置另一个名称？ |
| MX     | Domain         | Mail Server hostname | Email 应该发送到哪里？       |

课本第 119–120 页介绍这些 Record 的目的，就是让我们明白 DNS Database 储存的不只是 IP address，而是多种不同性质的 Mapping。

**3. DNS Messages**

前面我们学习了 DNS Server 储存的资料。

现在要学习的是：这些资料如何在不同的 DNS Server 和 Client 之间传输？

回想之前学习的 HTTP：

- HTTP Client 发送 HTTP Request。
- HTTP Server 返回 HTTP Response。

DNS 也有类似的机制，它有两种基本 Message：

<img src="./assets/CleanShot%202026-12-12%20at%208.28.00%20PM.png" alt="CleanShot 2026-12-12 at 8.28.00 PM" style="zoom:80%;" />

与 HTTP 不同的是，DNS Query 和 DNS Reply 使用相同的 Message Format。

DNS Message 主要使用 Binary Format，而不是像 HTTP/1.1 那样使用人类容易阅读的 Text Format。

**3.1 DNS Message Format**

以下是根据课本第 121 页 Figure 2.19 重新绘制的 DNS Message 结构。

<img src="./assets/CleanShot%202026-12-12%20at%208.28.15%20PM.png" alt="CleanShot 2026-12-12 at 8.28.15 PM" style="zoom:80%;" />

![CleanShot 2026-12-12 at 8.28.34 PM](./assets/CleanShot%202026-12-12%20at%208.28.34%20PM.png)

整个 DNS Message 由五个部分组成：

| Section    | 用途                             |
| ---------- | -------------------------------- |
| Header     | 控制资料、Message Identification |
| Question   | 想查询什么资料？                 |
| Answer     | 查询的结果是什么？               |
| Authority  | 哪些 DNS Server 负责相关资料？   |
| Additional | 还有哪些资料可以帮助完成查询？   |

接下来逐个理解。

**3.2 Header Section**

Header 固定为 12 bytes。

*A. Identification（16 bits）*

假设你的 Computer 几乎同时发送了三个 DNS Queries：

```
Query 1: www.google.com
Query 2: www.youtube.com
Query 3: www.github.com
```

DNS Replies 不一定会按照发送 Query 的顺序回来。

那么，Computer 如何知道哪一个 Reply 对应哪一个 Query？

DNS 使用 Identification，也称为 Transaction ID。

![CleanShot 2026-12-12 at 8.29.02 PM](./assets/CleanShot%202026-12-12%20at%208.29.02%20PM.png)

即使 Reply 的返回顺序不同，Client 仍然可以利用 Identification 匹配对应的 Query。

DNS Server 在返回 Reply 时，会将 Query 的 Identification 复制到 Reply 中。

因为 Identification 是 16 bits，所以它有：

\[ 2^{16}=65,536 \]

种可能的数值。

*B. Flags（16 bits）*

Flag 是一种用来表示状态或控制行为的 Field。其中一个 bit 可以表示两个状态：0 或 1。

课本重点介绍以下四种 Flags：

| Flag | Full Name            | 作用                                        |
| ---- | -------------------- | ------------------------------------------- |
| QR   | Query/Response       | 0 = Query，1 = Reply                        |
| AA   | Authoritative Answer | 回答是否来自相关的 Authoritative DNS Server |
| RD   | Recursion Desired    | Client 是否希望 Server 代替自己完成查询     |
| RA   | Recursion Available  | Server 是否支持 Recursive Query             |

其中 RD 和 RA 与上一节学习的 Recursive Query 密切相关。

例如，你的 Computer 向 Local DNS Server 发送 Query，并设置 `RD = 1`，意思是希望 Local DNS Server 帮你找到最终答案，而不只是告诉你下一步应该询问谁。

Local DNS Server 可以通过 Reply 中的 `RA = 1` 表示它支持 Recursion。

*C. Number-of Fields*

Header 还有四个用于记录数量的 Field。

```
QDCOUNT = Number of questions
ANCOUNT = Number of answer RRs
NSCOUNT = Number of authority RRs
ARCOUNT = Number of additional RRs
```

为什么需要记录数量？

因为 DNS Message 的后四个 Section 都可以包含不同数量的资料。接收方需要根据这些数量和每笔资料的编码格式来解析 Message。

Header 的六个 Field 各占 16 bits，因此：

\[ 6\times16=96\text{ bits}=12\text{ bytes} \]

**3.3 Question Section**

Question Section 告诉 DNS Server：Client 想查询什么资料？

例如：

```
Name: www.example.com
Type: A
```

意思是：我想知道 `www.example.com` 的 IPv4 address。

如果是：

```
Name: example.com
Type: MX
```

意思则是：我想知道 `example.com` 对应的 Mail Server。

所以，即使 Name 一样，使用不同的 Type 进行查询，也可以获得完全不同的资料。

**3.4 Answer Section**

Answer Section 储存回答 Query 的 Resource Records。

例如 Client 发送：

```
Question:
    Name: www.example.com
    Type: A
```

DNS Server 返回：

```
Answer:
    (www.example.com, 192.0.2.10, A, 3600)
    (www.example.com, 192.0.2.11, A, 3600)
```

一个 DNS Reply 可以包含多个 Resource Records，因为同一个 hostname 可以对应多个 IP addresses。

**3.5 Authority Section**

Authority Section 提供有关 Authoritative DNS Server 的资料。

例如，当你询问 `.com` TLD Server 时，它可能不知道 `www.example.com` 的 IP address。

但是它可以返回：

```
Authority:
    (example.com, dns.example.com, NS, 86400)
```

相当于告诉你：我不能直接回答你的问题，但是这个 DNS Server 负责相关的资料，你可以去询问它。

**3.6 Additional Section**

Additional Section 用来提供额外的、有帮助的资料。

假设 Client 查询 `example.com` 的 MX Record。

DNS Server 返回：

```
Answer:
    (example.com, mail.example.com, MX, 3600)

Additional:
    (mail.example.com, 192.0.2.50, A, 3600)
```

Answer Section 告诉 Client Mail Server 的 hostname。

Additional Section 则直接提供该 Mail Server 的 IP address。

这样，Client 就可能不需要再发送另一个 DNS Query。

**Additional Section 的设计可以减少不必要的 Network Communication 和 DNS Lookup Latency。**

以上是课本第 120–121 页对 DNS Message 各个 Section 的解释。

**3.7 完整 DNS Message 模拟**

你可以切换以下不同的 Query Type，观察 DNS Reply 中的各个 Section 如何改变。

<img src="./assets/CleanShot%202026-12-12%20at%208.29.46%20PM.png" alt="CleanShot 2026-12-12 at 8.29.46 PM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-12%20at%208.30.04%20PM.png" alt="CleanShot 2026-12-12 at 8.30.04 PM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-12%20at%208.30.21%20PM.png" alt="CleanShot 2026-12-12 at 8.30.21 PM" style="zoom:80%;" />

<img src="./assets/CleanShot%202026-12-12%20at%208.30.34%20PM.png" alt="CleanShot 2026-12-12 at 8.30.34 PM" style="zoom:80%;" />

注意：**DNS Record 和 DNS Message 是两个不同的概念。**

DNS Record 是资料本身，而 DNS Message 是在 Network 中传输这些资料所使用的格式。

就像 Database 中的一笔 User Record，与 REST API 返回的 HTTP Response，并不是同一个东西。

**4. Inserting Records into the DNS Database**

到目前为止，我们一直在讨论如何从 DNS Database 获取资料。

但是，你有没有想过：

当你完成一个 Spring Boot 项目，将它 Deploy 到 Internet 上，并购买一个 domain name 时，全世界的 DNS Server 怎么知道你的网站存在？

课本使用了一个名为 **Network Utopia** 的 Startup Company 来解释这个过程。

**4.1 Step 1 — Register a domain name**

假设你想创建一个网站：

```
www.networkutopia.com
```

首先，你需要通过 Registrar 注册：

```
networkutopia.com
```

Registrar 是负责提供 domain name 注册服务的机构。

它负责检查 domain name 是否已经被注册，并协调相关的注册资料进入 DNS System。

这里涉及三个容易混淆的角色：

| Role                     | 职责                                                         |
| ------------------------ | ------------------------------------------------------------ |
| ICANN                    | 协调全球 domain name system，并负责 Registrar accreditation 等工作 |
| Registrar                | 提供 domain name 注册服务                                    |
| Authoritative DNS Server | 储存你的 domain 对应的 DNS Records                           |

**4.2 Step 2 — Configure Authoritative DNS Servers**

假设你有两个 Authoritative DNS Servers：

| Server                 | IP address    |
| ---------------------- | ------------- |
| dns1.networkutopia.com | 212.212.212.1 |
| dns2.networkutopia.com | 212.212.212.2 |

为什么需要两个？

如果第一个 DNS Server 无法正常工作，还有另一个 DNS Server 可以提供查询服务，从而提高 Availability。

Registrar 会协调将相应的 NS Records 和 A Records 注册到 `.com` Parent DNS System。

```
(networkutopia.com, dns1.networkutopia.com, NS)
(networkutopia.com, dns2.networkutopia.com, NS)

(dns1.networkutopia.com, 212.212.212.1, A)
(dns2.networkutopia.com, 212.212.212.2, A)
```

现在，全世界的 DNS Resolver 都有机会通过 DNS Hierarchy 找到你的 Authoritative DNS Server。

**4.3 Step 3 — Insert your own DNS Records**

接下来，你需要在自己的 Authoritative DNS Server 中配置网站和 Email 对应的资料。

例如：

```
(www.networkutopia.com, 212.212.71.4, A)

(networkutopia.com, mail.networkutopia.com, MX)

(mail.networkutopia.com, 192.0.2.50, A)
```

整个 DNS Database 中的资料分布如下：

![CleanShot 2026-12-12 at 8.30.59 PM](./assets/CleanShot%202026-12-12%20at%208.30.59%20PM.png)

你应该注意到，`.com` TLD Server 并不需要知道你的 Web Server 的 IP address。

因此，当你的 Web Server 更换 IP address 时，通常只需要修改 Authoritative DNS Server 中相应的 A Record，而不需要修改 `.com` TLD Server 或 Root DNS Server 中的资料。

**这体现了 DNS 的 Distributed Architecture 和 Delegation 设计。**

课本还提到，早期 DNS Server 的资料主要通过静态 Configuration File 管理，后来 DNS Protocol 加入了 UPDATE 功能，允许通过 DNS Messages 动态增加或删除资料。

**5. Putting Everything Together**

现在，将 Section 2.4.1、2.4.2 和 2.4.3 的知识结合起来。

假设课本中的 Alice 想访问：

```
http://www.networkutopia.com
```

并假设所有相关 Cache 都是空的，Local DNS Server 使用 Iterative Query 查询其他 DNS Server。

<img src="./assets/CleanShot%202026-12-12%20at%208.31.38%20PM.png" alt="CleanShot 2026-12-12 at 8.31.38 PM" style="zoom:80%;" />

获得 IP address 以后，DNS 的任务就完成了。

接下来才进入之前学习的 HTTP Communication。

<img src="./assets/CleanShot%202026-12-12%20at%208.31.58%20PM.png" alt="CleanShot 2026-12-12 at 8.31.58 PM" style="zoom:80%;" />

这就是为什么 DNS 和 HTTP 虽然都是 Application Layer Protocol，但它们解决的是完全不同的问题。

DNS 负责寻找相关的网络地址，HTTP 负责获取和交换 Web Resources。

**6. DNS Vulnerabilities**

课本第 122–123 页还有一个 Focus on Security，介绍 DNS 面对的安全问题。

由于许多 Internet Applications 都依赖 DNS，如果 DNS 无法正常工作，即使 Web Server 本身没有发生故障，用户也可能无法通过 hostname 访问网站。

**6.1 DDoS Attack**

DDoS stands for Distributed Denial of Service。

大量设备同时向 DNS Server 发送流量，导致 DNS Server 或相关 Network Infrastructure 不堪负荷，无法正常处理合法用户的 Query。

攻击 DNS Infrastructure 可能影响大量依赖它的网站。

课本也解释了为什么 DNS Caching 能够在一定程度上减轻 Root DNS Server 故障所带来的影响：许多 Local DNS Server 已经 Cache 了 TLD Server 的相关资料，因此不需要每次都访问 Root DNS Server。

**6.2 Man-in-the-Middle Attack**

攻击者拦截 DNS Query，并向 Client 提供错误的 DNS Reply。

**6.3 DNS Cache Poisoning**

DNS Cache Poisoning 的问题是，攻击者让 DNS Server 接受错误的 Resource Record，并将它储存在 Cache 中。

![CleanShot 2026-12-12 at 8.32.14 PM](./assets/CleanShot%202026-12-12%20at%208.32.14%20PM-7078761.png)

由于 Local DNS Server 的 Cache 可以被许多用户共享，一笔错误的 DNS Record 可能影响多个 Client。

**6.4 DNSSEC**

DNSSEC stands for DNS Security Extensions。

它通过 Digital Signature 等机制，使 DNS Resolver 能够验证 DNS 资料的真实性和完整性。

需要注意的是，DNSSEC 并不负责加密 DNS Query，也不是专门用来防止 DDoS Attack 的机制。它主要解决 DNS 资料是否可信的问题。

**7. Hands-on Practice**

你不需要自己建立 DNS Server 才能观察 DNS Records。

你可以直接打开 MacBook 的 Terminal，使用课本介绍的 `nslookup`。

**查询 A Record：**

```
nslookup -type=A google.com
```

**查询 NS Record：**

```
nslookup -type=NS google.com
```

**查询 CNAME Record：**

```
nslookup -type=CNAME www.github.com
```

**查询 MX Record：**

```
nslookup -type=MX google.com
```

你也可以使用 `dig`，它能够更清楚地展示 DNS Message 的不同 Section。

```
dig google.com A
dig google.com NS
dig google.com MX
```

你可以尝试将 `dig` 的输出与课本 Figure 2.19 对照，观察 Header、Flags、Question Section、Answer Section、Authority Section 和 Additional Section。

这是理解 DNS Message 非常有效的方法，而不是单纯背诵 Message Format。

**8. Key Takeaways**

如果你只记住几个核心概念，应该是以下这些：

| Concept         | 核心理解                                          |
| --------------- | ------------------------------------------------- |
| DNS             | Distributed Database + Application Layer Protocol |
| Resource Record | DNS Database 中的一笔资料                         |
| A               | Hostname → IPv4 address                           |
| NS              | Domain → Authoritative DNS Server hostname        |
| CNAME           | Alias hostname → Canonical hostname               |
| MX              | Domain → Mail Server hostname                     |
| TTL             | 控制 Cache 的有效时间                             |
| DNS Message     | 用于查询和传输 DNS Records                        |
| Registrar       | 提供 domain name 注册服务                         |
| DNSSEC          | 验证 DNS 资料的真实性与完整性                     |

整节课最值得理解的设计思想是 **Delegation、Indirection 和 Caching**。

DNS 不要求任何一台 Server 知道全世界所有 hostname 的 IP address。每一层只需要知道自己负责的资料，以及应该将查询引导到哪里。

正是这种设计，使 DNS 能够扩展到整个 Internet，而不需要一个巨大的 Centralized Database。

## 2.5 Video Streaming and Content Distribution Networks

By many estimates, streaming video—including Netflix, YouTube, AppleTV, Amazon Prime, and so on—account for more than 65% of global Internet traffic [Sandvine 2024] and nearly 75% of mobile network traffic [Ericsson 2024].

This section we will provide an overview of how popular video streaming services are implemented in today’s Internet.

### 2.5.1 Internet Video

这一节主要不是讲 YouTube 或 Netflix 如何实现 Video Streaming，而是先让你理解 **Video 本身有什么特性，以及这些特性为什么会给 Computer Network 带来挑战。**

理解这一节之后，你就能够更自然地理解接下来的 HTTP Streaming、DASH 和 Content Distribution Network (CDN)。

**1. Streaming Stored Video**

首先，书中讨论的是 **Streaming Stored Video**，也就是事先录制好、储存在 Server 上，用户可以随时请求观看的 Video。

例如 Netflix 的电影、YouTube 的教学视频、TikTok 的短视频。

<img src="./assets/CleanShot%202026-12-13%20at%2010.06.56%20AM.png" alt="CleanShot 2026-12-13 at 10.06.56 AM" style="zoom:80%;" />

Server 储存事先录制好的 Video，Client 请求并接收 Video Data。

这里有两个重要的词：

- **Stored**：Video 已经录制完成，并储存在 Server 上。
- **Streaming**：Client 不需要等整个 Video 下载完成，就可以一边接收、一边播放。

这类服务也称为 Video on Demand (VOD)，因为用户可以自行决定什么时候观看。

注意，这一节主要讨论 prerecorded video，而不是 Live Streaming 或 Zoom 之类的 Video Conferencing。

**2. 从第一性原理理解：Video 到底是什么？**

在讨论如何通过 Internet 传输 Video 之前，我们首先要理解 Computer 是如何表示 Video 的。

**2.1 Video = Sequence of Images**

Video 本质上是一系列连续显示的 Images，每一张 Image 称为一个 **Frame**。

<img src="./assets/CleanShot%202026-12-13%20at%2010.07.23%20AM.png" alt="CleanShot 2026-12-13 at 10.07.23 AM" style="zoom:80%;" />

快速连续显示不同的 Frame，人眼就会感受到物体正在移动。

假设一个 Video 是 30 FPS（Frames Per Second），意味着：

| Video Duration | Number of Frames |
| -------------- | ---------------- |
| 1 second       | 30               |
| 10 seconds     | 300              |
| 1 minute       | 1,800            |
| 1 hour         | 108,000          |

所以，一个小时的 30 FPS Video，实际上包含了 108,000 张 Frame。

**2.2 Image = Array of Pixels**

那么，一张 Image 又是如何储存在 Computer 里面的？

一张 Digital Image 由许多 **Pixels** 组成。每一个 Pixel 使用 bits 来表示它的颜色和亮度（Luminance）。

<img src="./assets/CleanShot%202026-12-13%20at%2010.07.40%20AM.png" alt="CleanShot 2026-12-13 at 10.07.40 AM" style="zoom:80%;" />

以常见的 24-bit RGB 表示方式为例，一个 Pixel 使用 24 bits 来记录颜色。

例如，一张 1080p Image 的 Resolution 是：

\[ 1920 \times 1080 \]

意味着它包含：

\[ 2,073,600\text{ pixels} \]

因此，你可以建立以下知识关系：

<img src="./assets/CleanShot%202026-12-13%20at%2010.07.55%20AM.png" alt="CleanShot 2026-12-13 at 10.07.55 AM" style="zoom:80%;" />

这就是为什么 Video 可以通过 Computer Network 传输。对于 Network 而言，Video 最终也是大量的 bits。

**3. The Problem: Video Requires Too Much Data**

现在假设我们有一个未经 Compression 的 Video：

| Property       | Value       |
| -------------- | ----------- |
| Resolution     | 1920 × 1080 |
| Frame Rate     | 30 FPS      |
| Bits per Pixel | 24 bits     |
| Duration       | 1 hour      |

一张 Frame 所需要的数据量：

\[ 1920\times1080\times24 \]

\[ =49,766,400\text{ bits} \]

每秒需要显示 30 张 Frame：

\[ 49,766,400\times30 \]

\[ \approx1,493\text{ Mbps} \]

<img src="./assets/CleanShot%202026-12-13%20at%2010.08.13%20AM.png" alt="CleanShot 2026-12-13 at 10.08.13 AM" style="zoom:80%;" />

以上计算只考虑 Video Data，不包含 Audio 和其他额外数据。

想象一下，如果 YouTube 上每一个小时的 Video 都需要 672 GB：

Server 需要极大的 Storage，用户需要非常快的 Internet Connection，而 ISP 也需要承担庞大的 Network Traffic。

这显然不适合大规模的 Internet Video Streaming。

因此，我们需要 **Video Compression**。

**4. Video Compression**

Video Compression 的主要目的是减少表示 Video 所需要的 bits。

为什么 Video 可以被 Compress？因为 Video 中存在大量的重复信息。

为了帮助理解书中的 Compression 概念，这里补充两个基本原理。

**4.1 Spatial Redundancy**

同一张 Frame 内部存在许多相似的信息。

<img src="./assets/CleanShot%202026-12-13%20at%2010.08.34%20AM.png" alt="CleanShot 2026-12-13 at 10.08.34 AM" style="zoom:80%;" />

例如，一张蓝天的照片可能包含几十万个非常相似的蓝色 Pixels。

我们不一定需要独立、完整地储存每个 Pixel 的信息，可以利用它们之间的相似性来减少数据量。

这就是 Spatial Redundancy。

**4.2 Temporal Redundancy**

连续的 Frame 之间也存在大量重复信息。

<img src="./assets/CleanShot%202026-12-13%20at%2010.08.50%20AM.png" alt="CleanShot 2026-12-13 at 10.08.50 AM" style="zoom:80%;" />

背景基本保持不变，只有汽车的位置发生变化。

假设你拍摄一辆正在移动的汽车，连续两张 Frame 之间，天空、道路和山可能都没有改变。

那么为什么要重复储存整个背景呢？

我们可以利用之前的 Frame 作为 Reference，再记录移动和变化的信息。

实际的 Video Compression Algorithm，例如 H.264、H.265 和 AV1，会使用更复杂的技术实现类似的目标，而不只是简单记录不同的 Pixels。

**5. Bit Rate 与 Video Quality 的 Trade-off**

**Bit Rate 指的是每秒播放内容所对应的数据量。** 单位通常是 bits per second（bps）。

例如，一个 Video 的 Bit Rate 是 3 Mbps，意味着平均每播放一秒，就需要消耗 3 million bits 的 Video Data。

书中特别强调 Video Compression 可以在 Video Quality 和 Bit Rate 之间进行 Trade-off。

在其他条件相近的情况下：

- Higher Bit Rate → 保留更多信息 → 通常有更好的 Video Quality。
- Lower Bit Rate → 保留较少信息 → 通常有较低的 Video Quality。

书中给出的典型 Internet Video Bit Rate 范围是 100 kbps 至 25 Mbps。

需要注意，Bit Rate 和 Resolution 不是同一个概念。两个 Video 即使都是 1080p，也可以拥有不同的 Bit Rate 和 Video Quality。Compression Algorithm 的效率同样会影响最终的 Quality。

**6. 最重要的 Networking Requirement：Throughput**

这是这一节从 Computer Networking 角度来看最重要的知识点。

书中指出，对于 Video Streaming，最重要的 Performance Metric 是 **Average End-to-End Throughput**。

先区分两个很容易混淆的概念：

| Concept            | Meaning                                     |
| ------------------ | ------------------------------------------- |
| Video Bit Rate     | 播放 Video 每秒平均需要消耗多少 bits        |
| Network Throughput | Client 每秒实际能够从 Network 接收多少 bits |

一个是 Video 对数据的**需求速度**，另一个是 Network 提供数据的**实际速度**。

假设我们正在观看一个 3 Mbps 的 Video。

**情况 A：Throughput > Bit Rate**

Network 每秒提供 5 Mb，而 Video Player 每秒只需要消耗 3 Mb。

<img src="./assets/CleanShot%202026-12-13%20at%2010.09.27%20AM.png" alt="CleanShot 2026-12-13 at 10.09.27 AM" style="zoom:80%;" />

多出来的数据可以暂时存放在 Client Buffer，供之后播放使用。

因此，在这个简化模型中，Video 可以顺畅播放。

**情况 B：Throughput < Bit Rate**

Network 每秒只能提供 1 Mb，但 Video Player 每秒需要消耗 3 Mb。

<img src="./assets/CleanShot%202026-12-13%20at%2010.09.42%20AM.png" alt="CleanShot 2026-12-13 at 10.09.42 AM" style="zoom:80%;" />

Client Buffer 中已经储存的数据会越来越少。

当 Buffer 中没有足够的数据时，Video Player 就无法继续播放，用户就会看到 Loading。

因此，书中给出的核心条件是：

\[ \boxed{\text{Average Throughput}\geq\text{Video Bit Rate}} \]

这是持续播放的基本长期条件，但并不保证完全不会卡顿，因为现实中的 Throughput 会不断变化，Buffer 的容量也是有限的。

短暂的 Network Slowdown 不一定会造成卡顿，只要之前已经储存了足够多的 Video Data。

**7. Multiple Versions of the Same Video**

现在我们面临另一个问题。

假设你是 YouTube 的开发者，你应该使用什么 Bit Rate 来储存 Video？

如果所有 Video 都使用高 Bit Rate，Internet Connection 比较慢的用户就无法顺畅观看。

如果所有 Video 都使用低 Bit Rate，拥有高速 Internet Connection 的用户也只能观看低质量的 Video。

两种方案都不好。

因此，书中提出可以将同一个 Video Compress 成多个不同 Bit Rate 的版本。书中的例子分别是 300 kbps、1 Mbps 和 3 Mbps。

<img src="./assets/CleanShot%202026-12-13%20at%2010.10.07%20AM.png" alt="CleanShot 2026-12-13 at 10.10.07 AM" style="zoom:80%;" />

同一个 Video 提供不同 Bit Rate 的版本，让不同 Network 条件的用户选择合适的版本。画面差异仅作示意。

这样做的好处是，每个用户可以根据自己当前的 Available Bandwidth 选择合适的 Video Version。

但是，还有一个问题：

**如果同一个用户在观看 Video 的过程中，Network Throughput 不断变化呢？**

例如，你正在乘坐火车观看 YouTube：

一开始 Network 很好，可以观看高质量的 Video。进入隧道后，Network 变差。离开隧道后，Network 又恢复正常。

难道每一次都要重新选择并加载整个 Video 吗？

这就是下一节 **2.5.2 HTTP Streaming and DASH** 所要解决的问题。

**8. Summary Notes**

| Concept                | Explanation                           |
| ---------------------- | ------------------------------------- |
| Streaming Stored Video | 一边接收、一边播放事先录制好的 Video  |
| Frame                  | Video 中的一张 Image                  |
| Pixel                  | Digital Image 的基本组成单位          |
| Frame Rate             | 每秒显示多少张 Frame                  |
| Video Compression      | 减少表示 Video 所需要的数据量         |
| Bit Rate               | 每秒 Video 内容对应的 bits 数量       |
| Throughput             | Network 实际传输数据的速度            |
| Client Buffer          | 暂时储存已经接收但尚未播放的数据      |
| Multiple Encodings     | 同一个 Video 拥有不同 Bit Rate 的版本 |

**9. Key Takeaway**

这一节的整体逻辑可以总结为：

![CleanShot 2026-12-13 at 10.10.25 AM](./assets/CleanShot%202026-12-13%20at%2010.10.25%20AM.png)

最值得记住的是：**Video Streaming 的核心挑战，不只是如何将 Video 从 Server 传输到 Client，而是如何在有限且不断变化的 Network Throughput 下，尽可能维持高质量、连续的 Video Playback。**

### 2.5.2 HTTP Streaming and DASH

这一节主要解释一个我们每天都在使用，但很少思考背后原理的技术：**Internet Video Streaming**。

例如，当你在 YouTube 上观看视频时：

- 为什么不需要下载完整的视频，就可以开始观看？
- 为什么网络突然变慢时，视频会自动从 1080p 降到 480p？
- 为什么网络暂时断开，视频有时还能继续播放几秒？
- 为什么普通的 HTTP 就能够实现 Video Streaming？

这些现象背后的核心就是 **HTTP Streaming、Buffering 和 DASH**。

本节对应教材第 125–126 页。我会按照教材的知识顺序，从最初的问题出发，解释这些技术为什么存在，以及它们如何工作。

**1. 基础知识：Video Bitrate**

在理解 Streaming 之前，需要先理解上一节 2.5.1 提到的 Video Bitrate。

一个 Video 本质上是大量连续显示的图片，每一张图片称为一个 **Frame**。

例如，一个 30 FPS 的视频，每秒钟就会显示 30 个 Frames。计算机需要将这些画面编码成 binary data，并通过 Video Compression 减少数据量。

**Video Bitrate 指的是编码后，每秒视频内容所包含的数据量。**

假设我们将同一个视频编码成四个不同的版本：

| Video Quality | Video Bitrate（假设） | 10 秒视频的数据量 |
| ------------- | --------------------- | ----------------- |
| 360p          | 0.3 Mbps              | 0.375 MB          |
| 480p          | 1 Mbps                | 1.25 MB           |
| 720p          | 3 Mbps                | 3.75 MB           |
| 1080p         | 6 Mbps                | 7.5 MB            |

通常，在其他编码条件相近的情况下，越高的 Bitrate 可以保留越多画面细节，但也需要传输更多数据。

这里需要区分两个非常重要的概念：

| Concept            | Meaning                        |
| ------------------ | ------------------------------ |
| Video Bitrate      | 播放每秒视频平均需要多少数据   |
| Network Throughput | 网络每秒实际上能够传输多少数据 |

假设你正在观看一个 Bitrate 为 6 Mbps 的视频，但你的 Network Throughput 只有 2 Mbps。

这意味着视频消耗数据的速度比下载数据的速度更快。如果这种情况持续下去，视频最终就会卡住。

因此，对于持续播放固定 Bitrate 的视频来说，长期的平均 Network Throughput 至少需要达到 Video Bitrate。

这也是理解 DASH 的基础。

**2. HTTP Streaming**

**2.1 为什么需要 Streaming？**

假设你想观看一个大小为 3 GB、时长为一小时的电影。

最直接的方法就是使用普通的 HTTP 下载整个文件，然后再播放。

<img src="./assets/CleanShot%202026-12-13%20at%201.29.24%20PM.png" alt="CleanShot 2026-12-13 at 1.29.24 PM" style="zoom:80%;" />

Traditional Download 的问题是，用户可能需要等待很长时间才能开始观看。

但我们真的需要整部电影的数据，才能播放电影的第一秒吗？

当然不需要。我们只需要电影开头的那一部分数据，就可以开始播放。

剩下的部分可以在观看过程中继续下载。

**这就是 Streaming 的基本思想：一边接收数据，一边使用已经接收到的数据。**

**2.2 HTTP Streaming 如何工作？**

教材所描述的基础 HTTP Streaming，并不需要一种全新的 Network Protocol。它仍然使用之前 2.2 学习过的 HTTP。

假设 Server 上存储了一个普通的视频文件：

```
https://example.com/videos/movie.mp4
```

整个过程如下：

<img src="./assets/CleanShot%202026-12-13%20at%201.29.41%20PM.png" alt="CleanShot 2026-12-13 at 1.29.41 PM" style="zoom:80%;" />

具体来说：

1. Client 与 HTTP Server 建立 TCP Connection。
2. Client 发送 HTTP GET Request，请求视频文件。
3. Server 通过 HTTP Response 传输视频数据，尽可能快地发送。
4. Client 将收到的数据存入 Application Buffer。
5. 当 Buffer 中的数据达到一定的 Threshold，Client 就开始播放视频。
6. Client 一边从 Buffer 获取 Frames、进行 Decompression 并显示画面，一边继续接收后续的视频数据。

这里的关键是：**Server 传输视频的速度和 Client 播放视频的速度是相互独立的。**

Server 不一定每秒只发送一秒的视频内容。如果网络足够快，它完全可以在一秒钟内发送十秒钟的视频内容。

教材这里采用的是基于 TCP 的经典 HTTP Streaming 模型。

**3. Application Buffer**

**3.1 什么是 Buffer？**

Buffer 是一块用于暂时存储数据的空间。

在 Video Streaming 中，Application Buffer 用于存放已经下载、但还没有播放的视频数据。

<img src="./assets/CleanShot%202026-12-13%20at%201.30.04%20PM.png" alt="CleanShot 2026-12-13 at 1.30.04 PM" style="zoom:80%;" />

你可以将 Buffer 想象成一个水桶：

- Server 不断往水桶里加水。
- Video Player 不断从水桶里取水。
- 即使 Server 暂时停止加水，只要水桶里还有水，Player 就可以继续工作。

这就是为什么你的网络突然断开时，YouTube 有时仍然能够继续播放几秒钟。

**3.2 YouTube 的 Progress Bar**

![CleanShot 2026-12-13 at 1.30.19 PM](./assets/CleanShot%202026-12-13%20at%201.30.19%20PM.png)

假设你正在观看第 3 分钟的视频，而 Buffer 中已经存储了接下来 30 秒的视频。

那么即使网络突然断开，你仍然可以继续观看这 30 秒。

但是，当 Buffer 中的数据全部被消耗后，视频就必须暂停，等待新的数据到达。这种现象称为 **Rebuffering（或 Playback Stall）**。

**3.3 Network Throughput 如何影响 Buffer？**

只需要记住这三个情况：

| Condition               | Result                    |
| ----------------------- | ------------------------- |
| Throughput > Bitrate    | Buffer 增加               |
| Throughput = Bitrate    | Buffer 保持稳定           |
| Throughput 小于 Bitrate | Buffer 减少，最终可能卡顿 |

**4. Traditional HTTP Streaming 的问题**

教材指出，基础 HTTP Streaming 有一个非常重要的缺陷：**所有 Clients 接收到的是相同的 Video Encoding。**

假设 Server 只存储了一个 1080p、6 Mbps 的视频。

<img src="./assets/CleanShot%202026-12-13%20at%201.30.48%20PM.png" alt="CleanShot 2026-12-13 at 1.30.48 PM" style="zoom:80%;" />

不同用户的网络速度是不一样的。

而且，即使是同一个用户，他的网络速度也可能一直变化。

例如，你在家里使用 WiFi 观看视频，之后离开家，切换到 Mobile Network，再进入电梯。

你的 Network Throughput 可能从 50 Mbps 下降到 2 Mbps，甚至暂时变为 0 Mbps。

如果 Server 始终提供相同的 6 Mbps 视频，那么网络较差的用户就会不断遇到 Rebuffering。

那如果 Server 只提供低 Bitrate 的视频呢？

虽然网络较差的用户可以流畅观看，但拥有高速网络的用户也只能观看低质量的视频，无法充分利用自己的网络能力。

所以我们真正需要的不是一个固定的视频质量，而是一个**可以根据当前网络状况动态改变的视频质量**。

这就是 DASH 被开发出来的原因。

**5. DASH — Dynamic Adaptive Streaming over HTTP**

首先理解它为什么叫这个名字。

| Word      | Meaning                            |
| --------- | ---------------------------------- |
| Dynamic   | 在播放过程中可以不断改变           |
| Adaptive  | 根据网络状况和 Buffer 状态进行调整 |
| Streaming | 一边下载，一边播放                 |
| over HTTP | 使用 HTTP 传输视频数据             |

DASH 的核心思想是：

**Server 提前准备同一个视频的多个 Bitrate 版本，Client 根据当前网络状况，动态选择接下来要下载哪个版本的视频片段。**

为了实现这一点，需要两个重要的设计。

**5.1 Design 1：Multiple Video Encodings**

Server 不再只存储一个版本的视频，而是提前将同一个视频编码成多个版本。

![CleanShot 2026-12-13 at 1.31.12 PM](./assets/CleanShot%202026-12-13%20at%201.31.12%20PM.png)

相同的视频内容，不同的 Encoding 和 Bitrate。

注意，这些不是四个不同内容的视频，而是同一个视频的四个不同质量版本。

例如，电影在第 10 秒出现同一个场景，无论选择 360p 还是 1080p，看到的内容都是一样的，只是画面质量不同。

**5.2 Design 2：Video Chunks**

仅仅存储多个版本还不够。

如果 Client 一开始选择了 1080p，之后网络突然变慢，难道要重新下载整个 480p 视频吗？

显然不合理。

因此，DASH 允许 Client 将视频视为多个短时间长度的 **Chunks**，每个 Chunk 通常对应几秒钟的视频内容。

假设每个 Chunk 对应 4 秒的视频。

<img src="./assets/CleanShot%202026-12-13%20at%201.31.36%20PM.png" alt="CleanShot 2026-12-13 at 1.31.36 PM" style="zoom:80%;" />

同一列的 Chunks 对应相同的播放时间，但具有不同的 Bitrate。

现在，Client 不需要一次决定整部视频的质量。

它只需要决定：

**接下来的 4 秒视频，我应该下载哪个质量的 Chunk？**

这让 Client 可以在视频播放过程中不断切换质量，而不需要重新下载已经播放的部分。

**6. DASH 如何动态调整视频质量？**

假设你打开一个视频，网络速度在观看过程中不断变化。

<img src="./assets/CleanShot%202026-12-13%20at%201.31.54%20PM.png" alt="CleanShot 2026-12-13 at 1.31.54 PM" style="zoom:80%;" />

| Chunk   | Network Throughput | Client 选择 |
| ------- | ------------------ | ----------- |
| Chunk 1 | 8.5 Mbps           | 1080p       |
| Chunk 2 | 4 Mbps             | 720p        |
| Chunk 3 | 1.5 Mbps           | 480p        |
| Chunk 4 | 4 Mbps             | 720p        |
| Chunk 5 | 8.5 Mbps           | 1080p       |

虽然这五个 Chunks 的画面质量不同，但它们对应的是连续的视频内容，所以 Player 仍然能够正常播放。

这就是为什么你观看 YouTube 时，画面可能突然变模糊，过了一段时间又重新变清晰，但视频内容并没有中断。

DASH 的设计理念是：**在网络条件有限时，适当牺牲画面质量，以尽可能维持连续播放。**

**7. Manifest File**

现在出现了另一个问题。

Client 怎么知道 Server 上有哪些视频版本？怎么知道每个版本的 Bitrate？又怎么知道应该请求哪个 URL？

答案就是 **Manifest File**。

Manifest File 相当于一份视频资源目录，告诉 Client 有哪些资源可以下载。

按照教材中的模型，Manifest File 包含不同视频版本的 URL 以及对应的 Bitrate。

例如：

| Version | Bitrate  | URL                |
| ------- | -------- | ------------------ |
| 360p    | 300 kbps | `/movie/360p.mp4`  |
| 480p    | 1 Mbps   | `/movie/480p.mp4`  |
| 720p    | 3 Mbps   | `/movie/720p.mp4`  |
| 1080p   | 6 Mbps   | `/movie/1080p.mp4` |

Manifest File 本身并不是视频，而是描述视频资源的 **Metadata**。

Metadata 就是用来描述其他数据的数据。

在实际的 MPEG-DASH 中，Manifest 通常被称为 **MPD（Media Presentation Description）**。教材这一节主要关注 Manifest 的作用，没有深入讨论 MPD 的文件格式。

**7.1 Client 如何请求 Chunk？**

教材描述的方法是：Client 在 HTTP GET Request 中指定 URL 和 Byte Range。

例如：

```
GET /movie/1080p.mp4 HTTP/1.1
Host: example.com
Range: bytes=0-2999999
```

这里的 `Range` 表示 Client 只请求这个文件的特定部分，而不是整个文件。

如果 Server 支持 Byte Range Request，可以返回：

```
HTTP/1.1 206 Partial Content
Content-Range: bytes 0-2999999/2700000000
Content-Type: video/mp4
```

假设接下来网络变差，Client 就可以请求 480p 版本中对应下一段播放时间的 Byte Range。

需要注意，Byte Range 是根据视频的组织结构和索引来确定的，不能随意截取一些 Bytes 就认为它们是一个可播放的 Chunk。

以上 HTTP Message 是为了帮助你连接之前学习的 HTTP 知识而补充的示例。在实际实现中，DASH 也可以将 Chunks 存储成独立文件，并直接请求各自的 URL，而不一定使用 Byte Range。

**8. Rate Determination Algorithm**

这是 DASH 最重要的决策部分。

Client 需要运行一个 **Rate Determination Algorithm**，实际应用中也常称为 **Adaptive Bitrate (ABR) Algorithm**。

它负责决定下一次应该下载哪个 Bitrate 版本的 Chunk。

根据教材，Client 主要考虑两个因素：

![CleanShot 2026-12-13 at 1.32.19 PM](./assets/CleanShot%202026-12-13%20at%201.32.19%20PM.png)

**8.1 为什么需要测量 Throughput？**

假设 Client 下载一个大小为 12 Mbits 的 Chunk，花费了 2 秒钟。

那么测量到的平均 Throughput 就是：

\[ \text{Throughput}=\frac{12\text{ Mbits}}{2\text{ s}} =6\text{ Mbps} \]

Client 可以利用这个信息，估计下一个 Chunk 的下载速度。

但这个测量结果只是对近期网络状况的观察，并不保证下一次下载仍然有 6 Mbps 的速度。

**8.2 为什么还需要考虑 Buffer？**

只考虑 Network Throughput 是不够的，因为网络速度可能随时改变。

假设有两个 Clients，它们目前测量到的 Throughput 都是 5 Mbps。

![CleanShot 2026-12-13 at 1.32.33 PM](./assets/CleanShot%202026-12-13%20at%201.32.33%20PM.png)

虽然两个 Clients 的网络速度一样，但是它们面临的风险完全不同。

Client A 可以比较积极地选择高 Bitrate 的 Chunk，而 Client B 可能更适合暂时选择低 Bitrate 的 Chunk，快速补充 Buffer。

| Throughput | Buffer | 可能的策略                          |
| ---------- | ------ | ----------------------------------- |
| High       | High   | 选择更高 Bitrate                    |
| High       | Low    | 谨慎提高 Bitrate，优先恢复 Buffer   |
| Low        | High   | 可以利用 Buffer 应对短暂波动        |
| Low        | Low    | 降低 Bitrate，减少 Rebuffering 风险 |

这不是 DASH 强制规定的具体 Algorithm，而是帮助理解其决策逻辑的示例。教材没有规定一个固定的 Rate Determination Algorithm。

**9. Complete DASH Workflow**

现在将这一节所有知识连接起来。

<img src="./assets/CleanShot%202026-12-13%20at%201.32.51%20PM.png" alt="CleanShot 2026-12-13 at 1.32.51 PM" style="zoom:80%;" />

Client 重复进行测量、选择和下载，直到视频播放结束。

整个过程最值得注意的地方是：**决定视频质量的是 Client，而不是 Server。**

Server 负责准备不同版本的视频、提供 Manifest File，以及响应 HTTP Requests。

Client 则负责测量下载速度、管理 Buffer、运行 Rate Determination Algorithm、选择下一个 Chunk，并播放视频。

这是一个重要的架构设计：将 Adaptation Logic 放在 Client 端，因为 Client 最了解自己的网络下载情况和 Buffer 状态。

**10. Traditional HTTP Streaming vs DASH**

| Feature                      | Traditional HTTP Streaming | DASH            |
| ---------------------------- | -------------------------- | --------------- |
| Protocol                     | HTTP                       | HTTP            |
| Video Encoding               | 单一版本（教材基础模型）   | 多个版本        |
| Download Method              | 请求视频文件               | 逐个请求 Chunks |
| Video Quality                | 固定                       | 动态调整        |
| Application Buffer           | 有                         | 有              |
| Manifest File                | 不需要 DASH Manifest       | 有              |
| Rate Determination Algorithm | 不需要                     | 有              |
| Adapt to Network Changes     | 能力有限                   | 支持            |
| Server Storage Requirement   | 相对较低                   | 相对较高        |
| Client Complexity            | 较低                       | 较高            |

DASH 并没有取代 HTTP。

它是在 HTTP 的基础上，增加 Multiple Encodings、Chunks、Manifest File 和 Adaptive Bitrate Logic，从而实现更灵活的视频传输。

这样设计的一个好处是，可以继续利用现有的 HTTP Server、HTTP Caching 和 CDN Infrastructure，而不需要为 Video Streaming 完全重新设计一套 Network Infrastructure。

**11. Summary Notes**

![CleanShot 2026-12-13 at 1.33.15 PM](./assets/CleanShot%202026-12-13%20at%201.33.15%20PM.png)

**12. 与下一节 CDN 的关系**

DASH 解决的是：**当网络速度发生变化时，应该传输哪个质量的视频？**

但是，假设全球数百万用户同时观看视频，而所有视频都存储在美国的同一个 Server 上，即使使用 DASH，仍然会面临 Network Congestion、Throughput 不足以及 Server 负载等问题。

所以，下一节 **2.5.3 Content Distribution Networks (CDNs)** 将进一步解决另一个问题：应该从哪个 Server 向用户传输视频？

DASH 负责适应网络状况，CDN 负责改善内容分发的基础设施。两者配合，构成大规模 Video Streaming 的重要基础。

### 2.5.3 Content Distribution Networks (CDNs)

这一节主要解决一个非常现实的 Computer Networking 问题：

**为什么 YouTube、Netflix 能够同时向全球数百万用户提供高清视频，而且不需要每个用户都连接到同一个 Data Center？**

前面 2.5.2 学习的 HTTP Streaming 和 DASH，解决的是如何根据用户的网络状况动态调整视频质量。

而这一节的 CDN，则是从另一个角度解决问题：**应该从哪里向用户传输视频？**

这两个技术是相互配合的。

**1. Why do we need a CDN?**

**1.1 最原始的设计**

假设你现在要开发一个类似 YouTube 的平台。

最容易想到的做法是，在美国建立一个大型 Data Center，把所有视频存放在那里，然后让全世界的用户连接到这个 Data Center。

<img src="./assets/CleanShot%202026-12-15%20at%206.25.22%20PM.png" alt="CleanShot 2026-12-15 at 6.25.22 PM" style="zoom:67%;" />

这个设计在用户数量比较少的时候是可行的。但是，当用户数量达到数百万甚至数亿时，就会出现教材提到的三个主要问题。

**1.2 Problem 1: Low Throughput**

假设你在 Malaysia 观看一个存放在美国 Server 的视频。

视频数据需要经过许多不同的 ISP、Router 和 Communication Link，才能到达你的电脑。

<img src="./assets/CleanShot%202026-12-15%20at%206.25.38%20PM.png" alt="CleanShot 2026-12-15 at 6.25.38 PM" style="zoom:67%;" />

回忆 Chapter 1 学过的 Bottleneck Link。

整个传输路径的 Throughput 受到其中最慢的 Link 所限制。在这个简化的例子中：

\[ Throughput=\min(100,3,100)=3\ Mbps \]

但是，播放视频每秒需要消耗 8 Mbps 的数据，而你每秒只能收到 3 Mbps 的数据。

当 Video Buffer 中的数据耗尽时，视频就会暂停，等待更多数据到达。

这就是你平时看视频遇到的 Freezing 或 Buffering。

传输路径越长，经过的 Link 越多，就越可能遇到 Bottleneck Link 或 Network Congestion。

**1.3 Problem 2: Wasted Network Bandwidth**

假设有 10,000 个 Malaysia 用户想观看同一个 100 MB 的视频。

如果所有用户都从美国的 Data Center 获取视频：

\[ 100\ MB \times 10,000=1\ TB \]

相同的视频数据可能需要重复经过同一条国际 Communication Link 10,000 次。

<img src="./assets/CleanShot%202026-12-15%20at%206.25.56%20PM.png" alt="CleanShot 2026-12-15 at 6.25.56 PM" style="zoom:67%;" />

为什么不直接在 Malaysia 存放一份视频，然后让 Malaysia 的用户从当地 Server 获取呢？

这样不仅能够减少国际 Network Traffic，还能够减少 Content Provider 支付给 ISP 的数据传输成本。

**1.4 Problem 3: Single Point of Failure**

如果所有视频都存放在同一个 Data Center，那么一旦这个 Data Center 发生停电、系统故障或者网络连接中断，全球用户都可能无法观看视频。

这就是所谓的 **Single Point of Failure (SPOF)**。

如果把视频分布在不同地区的 Server，那么其中一个地区发生故障时，系统就有机会让用户连接到其他可用的 Server。

以上三个问题，正是教材引入 CDN 的原因。

**2. What is a CDN?**

**Content Distribution Network (CDN)** 是一个由多个分布在不同地理位置的 Server 组成的系统。

它主要负责三件事：在不同地区部署 Server、保存 Content 的副本，以及把用户的 Request 分配给能够提供良好体验的 Server。

<img src="./assets/CleanShot%202026-12-15%20at%206.26.15%20PM.png" alt="CleanShot 2026-12-15 at 6.26.15 PM" style="zoom:67%;" />

先认识几个之后会经常遇到的 Technical Terms。

| Term             | 含义                                                 |
| ---------------- | ---------------------------------------------------- |
| Origin Server    | 存放原始 Content 的 Server                           |
| Edge Server      | 部署在比较靠近用户的位置、负责提供 Content 的 Server |
| Server Cluster   | 一组共同提供服务的 Server                            |
| Replication      | 将相同的数据复制到不同的 Server                      |
| Cache            | 保存 Content 副本的存储空间                          |
| Content Provider | 提供 Content 的公司，例如 Netflix                    |
| CDN Provider     | 提供 CDN 服务的公司，例如 Akamai                     |

**2.1 Types of CDN**

教材将 CDN 分成两种：

![CleanShot 2026-12-15 at 6.26.31 PM](./assets/CleanShot%202026-12-15%20at%206.26.31%20PM.png)

两者的基本原理相同，主要区别在于谁拥有和管理 Infrastructure。

**3. CDN Server Placement Strategies**

现在我们知道要把 Server 分布在不同的地方。

但是，又产生了一个 Engineering Design 问题：

**究竟应该把这些 CDN Server 放在哪里？**

教材介绍了两种设计思路：Enter Deep 和 Bring Home。

**3.1 Enter Deep**

Enter Deep 的核心思想是：尽可能深入 Access ISP 的 Network，把 Server 放到非常靠近用户的位置。

ISP 就是提供 Internet Access 的公司，例如 Unifi 或 Maxis。

<img src="./assets/CleanShot%202026-12-15%20at%206.27.04%20PM.png" alt="CleanShot 2026-12-15 at 6.27.04 PM" style="zoom:67%;" />

Enter Deep：CDN Cluster 位于 Access ISP 内部

例如，假设 Akamai 将 CDN Server 分别部署在 Unifi、Maxis 和其他 ISP 的 Network 内部。

那么 Unifi 用户观看视频时，视频数据甚至可以不离开 Unifi 的 Network。

这样做的好处是：

- 更低的 Latency。
- 更少的 Router 和 Communication Link。
- 通常能够获得更好的 Throughput。
- 减少跨 ISP 的 Network Traffic。

缺点是 Server Cluster 数量非常多，而且分布广泛，导致 Maintenance 和 Management 更加复杂。

为什么叫 Enter Deep？因为它深入 ISP 的 Network，而不仅仅是在外部连接 ISP。

**3.2 Bring Home**

Bring Home 采用另一种思路：

不需要深入每一个 Access ISP，而是在少数重要地点建立大型 Server Cluster，通常部署在 IXP。

**Internet Exchange Point (IXP)** 是一个允许不同 Network 直接互相连接和交换 Network Traffic 的地点。你可以把它理解为不同 ISP 共同使用的交通枢纽。

<img src="./assets/CleanShot%202026-12-15%20at%206.27.23%20PM.png" alt="CleanShot 2026-12-15 at 6.27.23 PM" style="zoom:67%;" />

Bring Home：多个 Access ISP 连接至同一个大型 CDN Cluster

这样只需要管理少数大型 Server Cluster，就可以为多个 ISP 提供 Content。

为什么叫 Bring Home？可以理解为不是 CDN 主动进入每一个 ISP，而是让不同 ISP 连接到 CDN 的集中部署地点。

**3.3 Enter Deep vs. Bring Home**

|                  | Enter Deep      | Bring Home   |
| ---------------- | --------------- | ------------ |
| Server Placement | Access ISP 内部 | 通常位于 IXP |
| Cluster 数量     | 多              | 少           |
| Cluster 规模     | 相对较小        | 相对较大     |
| Network Distance | 通常较短        | 可能较长     |
| Latency          | 通常较低        | 可能较高     |
| Throughput       | 通常较好        | 可能较低     |
| Maintenance      | 复杂            | 相对简单     |
| 教材代表案例     | Akamai          | Limelight    |

这里体现了 Computer Science 中非常常见的 **Trade-off**：为了获得更好的 Performance，可能需要接受更高的 Management Complexity。

**4. CDN Operation — How does CDN work?**

这是这一节最重要的部分。

假设全球已经部署了许多 CDN Server，现在还有一个问题：

当你访问一个视频 URL 时，你的 Browser 怎么知道应该连接哪一个 CDN Server？

答案是利用之前 2.4 学过的 **DNS**。

**4.1 Recall: DNS**

DNS 的基本作用是把 Hostname 转换成 IP Address。

例如：

![CleanShot 2026-12-15 at 6.27.45 PM](./assets/CleanShot%202026-12-15%20at%206.27.45%20PM.png)

但是 DNS 并不一定要对所有用户返回相同的 IP Address。

CDN 正是利用这个特点，让不同用户连接不同的 Server。

**4.2 DNS Redirection**

教材 Figure 2.20（第 128 页）使用了两个虚构的公司作为例子：

| Company   | Responsibility                 |
| --------- | ------------------------------ |
| NetCinema | Content Provider，提供视频网站 |
| KingCDN   | Third-party CDN，负责传输视频  |

假设 NetCinema 有一个视频，其 URL 是：

```
http://video.netcinema.com/6Y7B23V
```

其中：

- `video.netcinema.com` 是 Hostname。
- `/6Y7B23V` 是该视频的 Resource Path。

下面按照教材的六个步骤理解整个过程。

<img src="./assets/CleanShot%202026-12-15%20at%206.28.01%20PM.png" alt="CleanShot 2026-12-15 at 6.28.01 PM" style="zoom:67%;" />

在 Step 3 中，返回另一个 Hostname 的过程可以通过之前学过的 **CNAME Record** 实现。

例如：

```
video.netcinema.com
        ↓ CNAME
a1105.kingcdn.com
        ↓ A Record
203.0.113.10
```

最关键的是 Step 4。真正决定用户连接哪个 CDN Server 的，是 KingCDN 的 DNS Infrastructure。

**4.3 Does DNS transfer the video?**

不会。

一定要区分以下三个角色：

| Component            | 负责什么？                        |
| -------------------- | --------------------------------- |
| NetCinema Web Server | 提供网站和视频链接                |
| DNS Server           | 帮助 Client 找到合适的 CDN Server |
| CDN Content Server   | 真正传输视频数据                  |

DNS 只负责帮助 Client 找到目的地，并不负责传输实际的视频。

获得 IP Address 之后，Client 就直接向 CDN Content Server 发送 HTTP Request。

整个 DNS Redirection 过程通常对用户是 Transparent 的，也就是说，用户不需要知道背后究竟是哪一台 Server 在提供视频。

**5. Cluster Selection Strategies**

现在我们知道 CDN 可以利用 DNS 将用户分配给不同的 Server Cluster。

但是如何决定哪个 Cluster 最合适呢？

这个决定机制就叫做 **Cluster Selection Strategy**。

**5.1 Geographically Closest Cluster**

最简单的方法，就是选择地理位置最接近用户的 Cluster。

例如，假设你位于 Malaysia：

| CDN Cluster | 假设距离  | Selection |
| ----------- | --------- | --------- |
| Malaysia    | 50 km     | Selected  |
| Singapore   | 350 km    |           |
| Japan       | 5,000 km  |           |
| USA         | 15,000 km |           |

CDN 可以通过 Geo-location Database，根据 LDNS 的 IP Address 推测其地理位置。

这种方法简单，但存在三个问题。

**第一，Geographical Distance 不等于 Network Distance。**

<img src="./assets/CleanShot%202026-12-15%20at%206.28.31%20PM.png" alt="CleanShot 2026-12-15 at 6.28.31 PM" style="zoom:67%;" />

地理位置较远的 Server，可能反而拥有更好的 Network Path。

**第二，LDNS 的位置不一定等于用户的位置。**

教材描述的 DNS-based Strategy，CDN 通常看到的是 LDNS 的 IP Address，而不是 Client 的 IP Address。如果 Client 使用一个位于远方的 DNS Resolver，就可能导致 CDN 选错地区。

**第三，没有考虑实时的 Network Congestion。**

距离最近的 Cluster 如果正处于 Network Congestion 状态，可能还不如距离较远但网络畅通的 Cluster。

**5.2 Real-time Measurement**

为了改善上述问题，CDN 可以定期测量 Network Performance，例如向各地的 LDNS 发送 Probe Messages。

Probe 就是用来测试 Network 状况的 Message，例如 Ping。

实际上，CDN 可以考虑 Delay、Packet Loss、Available Bandwidth 等因素，而不是单纯依赖地理距离。

不过这种方法也有局限：有些 LDNS 被设置为不回应这些 Probe Messages。

教材没有规定一种统一的 Cluster Selection Algorithm，不同 CDN Provider 可以采用自己的 Proprietary Strategy。

**6. CDN Caching**

另一个非常重要的问题：

假设 YouTube 有数亿个视频，难道每一个 CDN Cluster 都要保存所有视频吗？

显然没有必要，因为这样会消耗大量 Storage Space，同时也会产生巨大的 Network Traffic。

而且，不同国家的用户对视频的需求也不同。

因此，CDN Cluster 通常只存储一部分 Content，并根据需求更新 Cache 中的内容。

教材介绍了两种 Caching Strategy。

**6.1 Push Strategy**

Push Strategy 是指 CDN 在用户发出 Request 之前，主动将 Content 复制到各地的 Cache。

<img src="./assets/CleanShot%202026-12-15%20at%206.28.59%20PM.png" alt="CleanShot 2026-12-15 at 6.28.59 PM" style="zoom:67%;" />

在用户观看视频之前，Content 就已经准备好了。

例如 Netflix 预计明天有一部新电影会非常受欢迎，于是提前把这部电影复制到不同地区的 CDN Cache。

当用户观看时，电影已经在附近的 CDN Server 上了。

优点是用户第一次 Request 就可以直接获取视频。缺点是 CDN 必须预测用户需求，如果预测错误，可能浪费 Storage 和 Bandwidth。

**6.2 Pull Strategy**

Pull Strategy 则是等用户真正 Request 某个 Content 时，才在需要的情况下获取和缓存它。

这里需要认识两个概念：

**Cache Hit**：Cache 已经存在用户需要的 Content。

**Cache Miss**：Cache 没有用户需要的 Content，需要从其他 Server 获取。

<img src="./assets/CleanShot%202026-12-15%20at%206.29.14%20PM.png" alt="CleanShot 2026-12-15 at 6.29.14 PM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-15%20at%206.29.29%20PM.png" alt="CleanShot 2026-12-15 at 6.29.29 PM" style="zoom:67%;" />

注意，发生 Cache Miss 时，CDN 不一定要等到整个视频下载完成之后才开始传输给用户。

它可以在收到视频开头的数据之后，就开始 Streaming，同时继续获取剩余的视频数据，从而减少用户的等待时间。

如果 Cache 的 Storage 已经满了，CDN 就需要移除一些不常被 Request 的 Content，为新的 Content 腾出空间。这属于 Cache Replacement 问题。

**6.3 Push vs. Pull**

|                | Push Strategy              | Pull Strategy                  |
| -------------- | -------------------------- | ------------------------------ |
| 复制时机       | 用户 Request 之前          | 用户 Request 时发生 Cache Miss |
| 驱动因素       | 预测需求                   | 实际需求                       |
| 第一次 Request | 通常较快                   | 可能需要额外等待               |
| Storage 使用   | 可能保存不受欢迎的 Content | 根据实际需求缓存               |
| 教材代表案例   | Netflix                    | YouTube                        |

根据教材，Akamai 则结合了 Push 和 Pull 两种 Strategy。

**7. Case Studies**

这一节的最后还包含两个实际案例。

**7.1 Akamai: Living on the Edge**

Akamai 是从 1990 年代末开始发展 CDN 的先驱之一。

根据教材引用的 2023 年底数据：

<img src="./assets/CleanShot%202026-12-15%20at%206.29.51%20PM.png" alt="CleanShot 2026-12-15 at 6.29.51 PM" style="zoom:80%;" />

Akamai 的核心技术可以归纳为两个部分：

**Content Replication and Placement Algorithm**：决定哪些 Content 需要复制、需要多少副本，以及这些副本应该放在哪里。

**Redirection Service**：决定用户应该连接到哪一个拥有所需 Content、并且能够提供良好服务的 Server。

这也使 Akamai 能够应对 Flash Crowd，即在短时间内突然出现大量用户 Request 同一个 Content 的情况。

**7.2 Google's Data Center and Network Infrastructure**

Google 同时使用大型 Data Center 和靠近用户的 Network Edge Site。

<img src="./assets/CleanShot%202026-12-15%20at%206.30.04%20PM.png" alt="CleanShot 2026-12-15 at 6.30.04 PM" style="zoom:67%;" />

并不是所有 Content 都适合提前复制到各地的 Cache。

例如 YouTube 视频可以被许多用户重复观看，因此适合 Caching。

但是 Gmail 邮件和 Google Search Results 通常涉及个人数据或者实时计算，因此教材将这类 Dynamic Content 主要交给大型 Data Center 处理。

Google 还拥有自己的 Private Global Network，称为 B4，用于连接不同 Data Center。B4 的具体管理机制会在 Chapter 5 学习，现在只需要知道它的用途，不需要深入研究。

这里的重点是：**同一个 Application 的不同 Content，可以由不同的 Server 提供。**

**8. CDN vs. DASH vs. HTTP vs. DNS**

学到这里，可能会发现有许多不同的技术共同参与了 Video Streaming。

但是它们并不冲突，因为它们各自解决不同的问题。

| Technology   | 解决的问题                          |
| ------------ | ----------------------------------- |
| CDN          | 应该从哪个 Server 获取视频？        |
| DNS          | 如何获得该 Server 的 IP Address？   |
| HTTP         | 如何向 Server 请求视频数据？        |
| DASH         | 应该请求哪个 Bitrate 的视频 Chunk？ |
| Video Buffer | 如何减少播放过程中出现的中断？      |

<img src="./assets/CleanShot%202026-12-15%20at%206.30.22%20PM.png" alt="CleanShot 2026-12-15 at 6.30.22 PM" style="zoom:80%;" />

CDN 负责改善 Content Delivery 的 Network 条件，而 DASH 负责适应不断变化的 Network 条件。

**9. Summary Notes**

| Concept            | Key Takeaway                                             |
| ------------------ | -------------------------------------------------------- |
| CDN                | 将 Content 分布到不同地区，靠近用户提供服务              |
| Single Data Center | 存在 Bottleneck、重复传输和 Single Point of Failure 问题 |
| Private CDN        | Content Provider 自己拥有 CDN                            |
| Third-party CDN    | 使用其他公司提供的 CDN 服务                              |
| Enter Deep         | 深入 Access ISP 部署 Server                              |
| Bring Home         | 在少数地点集中部署大型 Cluster                           |
| DNS Redirection    | 利用 DNS 将 Client 分配给合适的 CDN Server               |
| Cluster Selection  | 根据地理位置或 Network Performance 选择 Cluster          |
| Push Strategy      | 提前复制 Content                                         |
| Pull Strategy      | 根据实际 Request 获取并缓存 Content                      |
| Cache Hit          | Cache 中存在所需 Content                                 |
| Cache Miss         | Cache 中不存在所需 Content                               |

最后，从 First Principles 的角度来看，CDN 最核心的设计思想其实非常简单：

**既然无法消除长距离 Network Transmission 带来的所有问题，那就改变 Content 存放的位置，让数据更靠近需要它的用户。**

这也是 Distributed Systems 中非常重要的一种设计思维：通过 Replication、Caching 和 Geographical Distribution，以额外的 Storage 和 Management Complexity 换取更好的 Performance、Scalability 和 Availability。

### 2.5.4 Case Studies: Netflix and YouTube

这一节是 Section 2.5 Video Streaming and Content Distribution Networks 的最后一部分（教材第 131–134 页）。

前面几节，我们学习了 Internet Video、HTTP Streaming、DASH 和 CDN。现在，作者通过 Netflix 和 YouTube 两个真实案例，帮助你理解这些技术如何组合起来，构成一个能够服务全球数亿用户的 Video Streaming System。

这节最值得学习的地方是：**Netflix 和 YouTube 面对相似的问题，却采用了不同的 System Design。**

**1. Background：它们需要解决什么问题？**

假设你现在要开发一个类似 Netflix 的平台。

最简单的设计是在美国建立一个 Server，把所有电影存放在里面，然后让全世界的用户通过 HTTP 下载视频。

<img src="./assets/CleanShot%202026-12-15%20at%208.19.11%20PM.png" alt="CleanShot 2026-12-15 at 8.19.11 PM" style="zoom:67%;" />

Centralized Architecture：所有用户从同一个 Server 获取视频。

但是，这个设计会产生几个问题：

- **High Latency**：距离 Server 越远，数据传输通常需要越长时间。
- **Network Congestion**：大量视频数据需要经过许多共享的 Network Links。
- **Server Overload**：一个 Server 难以同时服务数百万用户。
- **High Network Cost**：大量数据需要重复进行跨地区传输。
- **Variable Throughput**：每个用户的网络速度不同，而且会不断变化。

为了解决这些问题，Netflix 和 YouTube 都采用了两个重要的技术思想：

| 技术                            | 解决的问题                    |
| ------------------------------- | ----------------------------- |
| CDN                             | 从哪里获取视频？              |
| Adaptive Streaming（例如 DASH） | 应该获取哪个 Bitrate 的视频？ |

一个负责选择合适的内容来源，另一个负责根据网络状况调整视频质量。

**2. Case Study 1: Netflix**

**2.1 Netflix Architecture**

Netflix 的整体 Video Streaming Architecture 分为两个主要部分：

- Amazon Web Services (AWS)
- Netflix Open Connect（Netflix 自己的 Private CDN）

这里有一个很有意思的设计：**Netflix 使用 AWS 处理业务逻辑和视频处理，却使用自己的 CDN 传输视频给用户。**

以下是教材 Figure 2.21（第 132 页）的简化示意图。

<img src="./assets/CleanShot%202026-12-15%20at%208.19.50%20PM.png" alt="CleanShot 2026-12-15 at 8.19.50 PM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-15%20at%208.19.30%20PM.png" alt="CleanShot 2026-12-15 at 8.19.30 PM" style="zoom:67%;" />

AWS 负责准备内容和协调服务，Open Connect 负责传输实际的视频数据。

**2.2 Amazon Cloud (AWS) 的职责**

AWS 是 Amazon 提供的 Cloud Computing 服务。Netflix 可以使用 Amazon 的 Computing、Storage 和其他基础设施，而不必自行建立所有 Data Centers。

根据教材，Netflix 在 Amazon Cloud 中执行两类工作。

**第一类：Application Backend**

例如 User Registration、Login、Billing、Movie Catalogue、Search 和 Recommendation System。

这些功能主要处理用户信息和业务逻辑。

**第二类：Video Preparation**

在一部电影能够被用户观看之前，需要经历三个阶段。

![CleanShot 2026-12-15 at 8.20.43 PM](./assets/CleanShot%202026-12-15%20at%208.20.43%20PM.png)

其中，Content Processing 非常重要，因为不同用户使用不同的设备，而且拥有不同的网络速度。

例如，同一部电影可能被准备成以下版本（数字仅用于说明）：

| Version | Resolution | Bitrate  |
| ------- | ---------- | -------- |
| A       | 360p       | 0.5 Mbps |
| B       | 720p       | 2 Mbps   |
| C       | 1080p      | 5 Mbps   |
| D       | 4K         | 15 Mbps  |

为什么要提前准备这些版本？

因为如果等到用户点击 Play 时才开始转换视频，每一个用户的播放请求都可能需要大量 Computing Resources。

提前处理意味着 Netflix 可以把已经准备好的视频直接发送给用户。

这也是 DASH 能够实现 Adaptive Streaming 的基础。

**2.3 Netflix Open Connect**

Netflix 在 2007 年推出 Video Streaming Service 时，使用了三家 Third-party CDN Providers。

后来，Netflix 建立了自己的 Private CDN，称为 **Open Connect**。

它主要将 CDN Servers 安装在两种地方：

**① Internet Exchange Point (IXP)**

<img src="./assets/CleanShot%202026-12-15%20at%208.21.08%20PM.png" alt="CleanShot 2026-12-15 at 8.21.08 PM" style="zoom:67%;" />

IXP 是多个不同 Network 互相连接、交换 Network Traffic 的地方。部署在 IXP 的 Netflix Server 可以服务多个 ISP 的用户。

**② Residential ISP**

<img src="./assets/CleanShot%202026-12-15%20at%208.21.22%20PM.png" alt="CleanShot 2026-12-15 at 8.21.22 PM" style="zoom:67%;" />

直接将 Netflix CDN Server 安装在 ISP 自己的 Network 内部，进一步缩短视频数据需要经过的 Network Path。

ISP 就是为你提供 Internet Access 的公司，例如 Unifi、Maxis 和 TIME。

假设你的 ISP 内部安装了 Netflix Open Connect Server，而且这个 Server 存有你想看的电影，那么你的电影数据就可以从 ISP 内部传送给你，不需要每次都从海外下载。

这样对三方都有好处：Netflix 降低传输成本，ISP 减少外部 Network Traffic，用户也更容易获得稳定的播放体验。

**2.4 Push Caching**

这是本节的一个重点。

CDN Server 需要存储视频，但问题是：

**什么时候应该将视频放进 CDN Server？**

Netflix 采用 **Push Caching**，即主动提前将视频分发至 CDN Servers，而不是等用户请求才获取。

例如，假设 Netflix 预测明天有很多人观看一部新电影。

**凌晨 3:00 — Off-peak Hours**

用户较少，Network Traffic 较低

<img src="./assets/CleanShot%202026-12-15%20at%208.21.45%20PM.png" alt="CleanShot 2026-12-15 at 8.21.45 PM" style="zoom:67%;" />

**晚上 8:00 — Peak Hours**

大量用户开始观看电影

<img src="./assets/CleanShot%202026-12-15%20at%208.22.01%20PM.png" alt="CleanShot 2026-12-15 at 8.22.01 PM" style="zoom:67%;" />

视频在需求出现之前就已经准备好。

不过，CDN Server 的 Storage 并不是无限的。

Netflix 的大型 IXP Server Racks 可能存放整个 Video Library，而容量较小的 CDN Locations 则只存放比较热门的视频。Netflix 每天判断哪些视频比较热门，并在 Off-peak Hours 分发这些内容。

Push Caching 的核心思想是：

**预测未来的需求，在 Network Traffic 较低时提前准备内容，而不是在需求出现时才处理。**

**2.5 当你点击 Netflix 的 Play Button 时，发生了什么？**

现在把前面的知识全部连接起来。

<img src="./assets/CleanShot%202026-12-15%20at%208.22.49%20PM.png" alt="CleanShot 2026-12-15 at 8.22.49 PM" style="zoom:67%;" />

Netflix Video Streaming 的简化 Sequence Diagram

**Step 1：Select a Movie**

你的 Client 向运行在 AWS 上的 Netflix Backend 发送播放请求。

**Step 2：CDN Server Selection**

Netflix Backend 找出哪些 CDN Servers 存有这部电影，并从中选择合适的 Server。

根据教材，通常优先选择用户 ISP 内部存有该电影的 CDN Server，否则通常选择附近 IXP 的 CDN Server。

**Step 3：Return IP Address and Manifest File**

Backend 返回两个重要的信息：

| Information           | Purpose                                             |
| --------------------- | --------------------------------------------------- |
| CDN Server IP Address | 告诉 Client 应该连接哪个 Server                     |
| Manifest File         | 告诉 Client 有哪些视频版本，以及获取这些版本的 URLs |

Manifest File 可以理解为一份视频资源的目录。

它本身不是电影，而是告诉 Client 可以去哪里获取不同版本的视频。

**Step 4：Request Video Chunks**

Client 不需要一次下载整部电影，而是通过 HTTP GET Request，使用 Byte-range Header 请求视频中的一部分。

下面是一个概念性的 HTTP Request 示例：

```
GET /movie-720p.mp4 HTTP/1.1
Host: cdn.example.com
Range: bytes=0-999999
```

`Range` 表示 Client 只要求获取指定范围内的 Bytes，而不是整个文件。

根据教材，Netflix 使用的 Chunk 大约包含 4 秒钟的视频内容。

**Step 5：Adaptive Streaming**

Client 一边下载 Chunk，一边测量实际的 Throughput，并通过 Rate-determination Algorithm 决定下一个 Chunk 应该使用哪个 Bitrate。

*Adaptive Streaming 示例*

<img src="./assets/CleanShot%202026-12-15%20at%208.23.48%20PM.png" alt="CleanShot 2026-12-15 at 8.23.48 PM" style="zoom:67%;" />

每个 Chunk 可以选择不同的视频质量，不需要重新下载整部电影。

这就是为什么你观看 Netflix 时，有时候画面会突然变模糊，然后又恢复清晰。

系统宁愿暂时降低 Video Quality，也尽量避免 Playback Stall（视频因为没有足够的数据而停止播放）。

**3. Case Study 2: YouTube**

YouTube 于 2005 年 4 月推出，并于 2006 年 11 月被 Google 收购。

与 Netflix 类似，YouTube 也使用自己的 Private CDN，并将 Server Clusters 部署在许多 IXP 和 ISP Locations，同时也可以直接从 Google Data Centers 提供视频。

但是，两者在 CDN Design 上存在重要的区别。

**3.1 Video Upload and Processing**

Netflix 的视频主要来自电影制作公司等内容提供者，而 YouTube 的视频可以由大量普通用户上传。

当你上传一个视频到 YouTube 时，基本流程如下：

![CleanShot 2026-12-15 at 8.24.14 PM](./assets/CleanShot%202026-12-15%20at%208.24.14%20PM.png)

YouTube 会将收到的视频转换成适合 YouTube 播放的 Format，并创建多个不同 Bitrate 的版本。这些 Processing 工作在 Google Data Centers 内完成。

这也解释了为什么你刚刚上传一个 4K Video 时，有时只能先观看低 Resolution 的版本。更高质量的版本可能还在 Processing。

**3.2 Pull Caching**

与 Netflix 不同，教材介绍的 YouTube CDN 采用 **Pull Caching**。

Pull Caching 的核心思想是：当有用户请求某个尚未存放在 Cache Server 中的内容时，才从其他内容来源获取并缓存该内容。

**第一次请求视频 — Cache Miss**

<img src="./assets/CleanShot%202026-12-15%20at%208.24.36%20PM.png" alt="CleanShot 2026-12-15 at 8.24.36 PM" style="zoom:67%;" />

CDN Server 没有该视频，需要从上游内容来源获取。

**之后的请求 — Cache Hit**

<img src="./assets/CleanShot%202026-12-15%20at%208.24.55%20PM.png" alt="CleanShot 2026-12-15 at 8.24.55 PM" style="zoom:67%;" />

只要视频仍在 Cache 中，就可以直接提供给其他用户。

*为什么 YouTube 更适合 Pull Caching？*

从 System Design 的角度理解：

YouTube 每天都会收到大量新视频，其中有些视频会获得数百万次观看，有些可能永远只有几次观看。

如果 YouTube 把每一个新视频都提前复制到全球所有 CDN Servers，就可能造成大量 Storage 和 Network Resources 的浪费。

Pull Caching 允许内容根据实际需求进入 Cache，而不是完全依靠提前预测。

当然，这是一种设计上的解释，并不意味着 Push Caching 无法用于 YouTube，或者 Pull Caching 无法用于 Netflix。

**3.3 DNS Redirection**

另一个重要区别是 YouTube 如何为 Client 选择 CDN Server。

教材指出，YouTube 使用 **DNS Redirect**。

我们之前学习 DNS 时，知道 DNS 可以将 Domain Name 转换成 IP Address。

但 DNS 并不一定每次都返回同一个 IP Address。它也可以根据用户的位置、Network Conditions 和 Server Load，返回不同 CDN Server 的 IP Address。

<img src="./assets/CleanShot%202026-12-15%20at%208.25.15%20PM.png" alt="CleanShot 2026-12-15 at 8.25.15 PM" style="zoom:67%;" />

Google 通常倾向于选择 RTT 最低的 Cluster。

**RTT（Round-Trip Time）** 是一个消息从 Client 发送到 Server，再收到相应回复所需要的时间。

但是，RTT 最低的 Server 不一定永远是最好的选择。

假设有以下三个 CDN Clusters：

*Cluster Selection 模拟*

![CleanShot 2026-12-15 at 8.25.55 PM](./assets/CleanShot%202026-12-15%20at%208.25.55%20PM.png)

Cluster A 的 Load 过高。虽然 Cluster B 的 RTT 较高，但选择它有助于分散请求，减轻 Cluster A 的压力。

教学模拟，并非 Google 实际使用的 Cluster-selection Algorithm。

这种将请求分散到不同 Servers 的思想称为 **Load Balancing**。

这里要理解的是，Server Selection 并不是单纯寻找地理距离最近的 Server，而是需要考虑整体服务表现。

**4. Netflix vs. YouTube**

这是整节最重要的对比。

| Feature              | Netflix                         | YouTube                |
| -------------------- | ------------------------------- | ---------------------- |
| CDN                  | Private CDN                     | Private CDN            |
| CDN Name / Owner     | Open Connect                    | Google                 |
| Video Processing     | Amazon Cloud                    | Google Data Centers    |
| Content Source       | 电影制作公司等内容提供者        | 大量用户上传           |
| Server Location      | IXP、ISP                        | IXP、ISP、Data Centers |
| Caching Strategy     | **Push Caching**                | **Pull Caching**       |
| Cache Population     | 提前主动分发                    | 根据实际请求获取       |
| CDN Server Selection | **Application-level Selection** | **DNS Redirect**       |
| Video Delivery       | HTTP Streaming                  | HTTP Streaming         |
| Multiple Bitrates    | Yes                             | Yes                    |

**4.1 Push Caching vs. Pull Caching**

![CleanShot 2026-12-15 at 8.26.23 PM](./assets/CleanShot%202026-12-15%20at%208.26.23%20PM.png)

两种设计并没有绝对的好坏。

Push Caching 依赖对未来需求的预测，Pull Caching 则依赖实际发生的需求。

**4.2 Direct Server Selection vs. DNS Redirect**

**Netflix — Backend 决定 CDN Server**

<img src="./assets/CleanShot%202026-12-15%20at%208.26.41%20PM.png" alt="CleanShot 2026-12-15 at 8.26.41 PM" style="zoom:67%;" />

Netflix Backend 直接返回所选 CDN Server 的 IP Address 和 Manifest File，因此不需要通过 DNS Redirect 来进行这次 CDN Server Selection。

**YouTube — DNS System 协助选择 CDN Server**

<img src="./assets/CleanShot%202026-12-15%20at%208.26.53%20PM.png" alt="CleanShot 2026-12-15 at 8.26.53 PM" style="zoom:67%;" />

DNS System 返回合适的 CDN Cluster 对应的 IP Address，Client 再连接该 Cluster 获取视频。

注意，Netflix 不需要 DNS Redirect 来完成这里的 Server Selection，并不代表 Netflix 完全不使用 DNS。这是两个不同的概念。

**5. Big Picture：这一节真正想教你的是什么？**

作者并不只是想让你了解 Netflix 和 YouTube。

而是希望通过这两个案例，让你看到前面学习的 Computer Networking Concepts 是如何共同工作的。

![CleanShot 2026-12-15 at 8.27.21 PM](./assets/CleanShot%202026-12-15%20at%208.27.21%20PM.png)

这些技术并不是互相独立的，它们分别解决一个大型 Network Application 中的不同问题。

**6. Summary Notes**

| Key Term           | Meaning                                         |
| ------------------ | ----------------------------------------------- |
| Open Connect       | Netflix 自己建立的 Private CDN                  |
| Content Ingestion  | 接收原始视频内容                                |
| Content Processing | 创建不同 Format 和 Bitrate 的视频版本           |
| Push Caching       | 提前主动将内容分发到 CDN Servers                |
| Pull Caching       | 在 Cache Miss 发生时获取内容                    |
| Off-peak Hours     | Network Traffic 较低的时段                      |
| Manifest File      | 描述可获取的视频版本及其 URLs                   |
| Byte-range Request | 通过 HTTP 请求文件中特定范围的 Bytes            |
| DNS Redirect       | 利用 DNS Resolution 将 Client 指向合适的 Server |
| Load Balancing     | 将请求分散到多个 Servers                        |
| Adaptive Streaming | 动态调整所请求的视频 Bitrate                    |

**最需要记住的四个知识点：**

Netflix 使用 AWS 处理 Application Backend 和 Video Processing，使用 Open Connect 传输视频。

Netflix 使用 Push Caching，YouTube 在教材描述的架构中使用 Pull Caching。

Netflix Backend 直接选择 CDN Server，而 YouTube 使用 DNS Redirect。

两者都通过 HTTP Streaming 和分布式 CDN 来实现大规模的视频分发。

以上以第 9 版教材 Section 2.5.4 为依据。教学中的 Bitrate、时间、RTT 和 Load 数值均为帮助理解而设计的示例；由于两家公司的内部实现属于 Proprietary Technology，教材描述的架构不应被理解为其所有现行系统的完整实现细节。

## 2.6 Socket Programming: Creating Network Applications

在开始之前，我们先回顾一下 Chapter 2 到目前为止学过的内容。

| Section | 内容                               | 主要解决的问题                                               |
| ------- | ---------------------------------- | ------------------------------------------------------------ |
| 2.1     | Principles of Network Applications | Network Application 的基本运作原理是什么？                   |
| 2.2     | The Web and HTTP                   | Browser 和 Web Server 如何交换数据？                         |
| 2.3     | Electronic Mail                    | Email 如何发送和接收？                                       |
| 2.4     | DNS                                | 如何从 Domain Name 找到 IP Address？                         |
| 2.5     | Video Streaming and CDN            | 如何高效地传输 Video？                                       |
| **2.6** | **Socket Programming**             | **我们如何自己编写一个能够通过 Internet 通信的 Application？** |

之前我们一直站在一个使用者和观察者的角度，了解各种 Network Application 是如何运作的。

现在，作者希望我们站在 **Software Developer** 的角度思考。

假设今天你想开发一个类似 WhatsApp 的聊天软件，你应该如何编写程序，让两台不同的 Computer 能够互相发送 Message？

这就是这一节要解决的问题。

------

**1. Network Application 的本质**

作者首先让我们回忆 Section 2.1 的内容。

一个典型的 Client-Server Network Application 由两个 Program 组成。

- **Client Program**：运行在用户的 Computer 上。
- **Server Program**：运行在提供服务的 Computer 上。

例如，当你使用 Google Chrome 浏览一个网站时。

![image-20261217102214302](./assets/image-20261217102214302.png)

虽然这两个 Program 运行在不同的 Computer 上，但它们共同组成了一个 Network Application。

**1.1 Program 和 Process 的区别**

这里作者特意使用了两个不同的词，Program 和 Process。

我们需要分清楚它们。

| Program                    | Process                         |
| -------------------------- | ------------------------------- |
| 一组编写好的 Instructions  | 正在执行的 Program              |
| 静态存在                   | 动态运行                        |
| 例如硬盘里的 `.jar` 文件   | 例如正在运行的 Java Application |
| 可以在没有执行的情况下存在 | 执行期间才存在                  |

例如，你编写了两个 Java Program。

- `Client.java`
- `Server.java`

当你分别运行它们时，就会产生对应的 Process。

<img src="./assets/image-20261217102234270.png" alt="image-20261217102234270" style="zoom:67%;" />

严格来说，真正通过 Network 进行通信的是 **Process**。

那么问题来了。

两个运行在不同 Computer 上的 Process，究竟是通过什么东西进行通信的？

答案就是 **Socket**。

------

**2. 什么是 Socket？**

这是整个 Section 2.6 最重要的概念。

我们先从一个你熟悉的 Java 场景开始理解。

假设你想将一段文字写入一个 File。

```
FileWriter writer = new FileWriter("hello.txt");

writer.write("Hello World");
```

作为 Developer，你需要自己控制硬盘如何旋转、如何寻找储存位置、如何将数据写入硬盘吗？

不需要。

Operating System 已经提供了这些功能，而 Java 提供了方便我们使用这些功能的 API。

同样的道理，当你想将数据发送到另一台 Computer 时，你也不需要自己处理所有底层的 Network Communication 细节。

Operating System 提供了 **Socket** 让你使用。

**2.1 Socket 就像 Process 的一扇门**

回忆 Section 2.1 中作者使用的比喻。

- Process 就像一间屋子。
- Socket 就像屋子的门。
- Message 就像需要寄送的包裹。
- Transport Layer 就像负责运输包裹的物流系统。

<img src="./assets/image-20261217102304944.png" alt="image-20261217102304944" style="zoom:47%;" />

当 Client 想发送 Message 时：

1. Client Process 将数据写入自己的 Socket。
2. Operating System 使用相应的 Transport Protocol 处理数据。
3. 数据通过 Network 传输到对方的 Computer。
4. 对方的 Operating System 将收到的数据交给相应的 Socket。
5. Server Process 从自己的 Socket 读取数据。

Server 也可以通过类似的方式发送数据回来。

所以，Socket 可以理解为：

> **Process 用来发送和接收 Network Data 的 Communication Endpoint。**

而 Socket API 就是 Developer 用来操作 Socket 的一组接口。

*什么是 Socket Programming？*

简单来说，就是通过编写程序来创建和操作 Socket，实现不同 Process 之间的 Network Communication。

因此，作为 Application Developer，你主要负责：

- 编写 Client Program。
- 编写 Server Program。
- 决定双方交换什么数据。
- 决定双方收到数据后如何处理。

至于数据如何经过不同的 Router、如何通过 Network 到达目的地等底层工作，通常由已有的 Network Infrastructure 和 Operating System 负责。

------

**3. Two Types of Network Applications**

接下来，作者将 Network Application 分成两种类型。

1. Open Network Application
2. Proprietary Network Application

这种分类的依据是 **Application-Layer Protocol 的规则是否公开**。[DOKUMEN.PUB](https://dokumen.pub/computer-networking-a-top-down-approach-9.html?utm_source=chatgpt.com)

在理解这两个概念之前，我们需要先思考一个问题。

**3.1 为什么有了 Socket 还需要 Protocol？**

假设你负责开发 Client，而你的朋友负责开发 Server。

你成功地通过 Socket 发送了以下数据。

```
100
```

你的朋友也成功接收到了 `100`。

但是，`100` 究竟是什么意思？

- 用户的年龄？
- 商品的价格？
- 用户的 ID？
- 某种操作指令？
- 某种错误代码？

Server 根本不知道。

虽然双方已经成功传输了数据，但双方未必能够理解数据的含义。

因此，你们必须事先约定一些规则，例如：

| Client 发送的 Message | Server 应该执行的操作 |
| --------------------- | --------------------- |
| `LOGIN alice`         | 处理用户登录          |
| `GET_USER 100`        | 查询 ID 为 100 的用户 |
| `DELETE_USER 100`     | 删除 ID 为 100 的用户 |
| `LOGOUT`              | 处理用户登出          |

除此之外，还需要约定：

- Message 的格式是什么？
- 每个字段代表什么？
- 谁应该先发送 Message？
- 收到 Message 后应该执行什么操作？
- 应该返回什么 Response？

这些规则共同构成了 **Application-Layer Protocol**。

所以，一定要分清楚以下两个概念。

| 概念                       | 解决的问题                               |
| -------------------------- | ---------------------------------------- |
| Socket                     | 如何发送和接收数据？                     |
| Application-Layer Protocol | 发送什么数据？如何理解和处理收到的数据？ |

------

**3.2 Open Network Application**

所谓 Open Network Application，就是它所使用的 Application-Layer Protocol 的规则是公开的。

任何 Developer 都可以阅读这些规则，并根据规则编写自己的 Program。

例如：

- HTTP
- SMTP
- DNS
- IMAP

这些 Protocol 都有公开的标准文档。

*什么是 RFC？*

RFC 的全称是 **Request for Comments**。

你可以将 RFC 理解为一系列公开的技术文档，其中一部分用于定义 Internet Protocol 的标准。

例如，HTTP 的相关 RFC 会规定：

- HTTP Request 应该使用什么格式。
- HTTP Response 应该使用什么格式。
- `GET` 和 `POST` 分别代表什么。
- `200` 和 `404` 分别代表什么。
- Server 收到某种 Request 后应该如何响应。

当然，并非所有 RFC 都属于 Internet Standard。

*为什么需要公开 Protocol？*

假设有两位互不认识的 Developer。

- Developer A 负责开发 Browser。
- Developer B 负责开发 Web Server。

他们没有见过面，也没有看过对方的 Source Code。

那么他们开发出来的软件如何互相通信？

因为他们都遵守了相同的 HTTP Standard。

<img src="./assets/image-20261217102400253.png" alt="image-20261217102400253" style="zoom:47%;" />

只要双方正确实现了相同的 Protocol，就能够互相通信。

这就是书中提到的 **Interoperability**。

*什么是 Interoperability？*

由不同 Developer、不同公司，甚至使用不同 Programming Language 开发的软件，仍然能够互相通信并正确协作的能力。

例如：

| Client           | Server            | 能否通信？ |
| ---------------- | ----------------- | ---------- |
| Google Chrome    | Apache            | ✅          |
| Safari           | Nginx             | ✅          |
| Firefox          | Tomcat            | ✅          |
| Java HTTP Client | Python Web Server | ✅          |

前提是双方支持相互兼容的 HTTP 规则。

*Open Protocol 和 Open Source 有什么区别？*

这里很容易产生误解。

| Open Protocol        | Open Source                                                  |
| -------------------- | ------------------------------------------------------------ |
| 公开通信规则         | 公开 Source Code，并通过相应 License 授予使用、修改和分发等权利 |
| 你知道如何与它通信   | 你可以研究它内部如何实现                                     |
| 关注软件之间如何协作 | 关注软件本身如何实现                                         |

一个软件完全可以使用 Open Protocol，同时保持自己的 Source Code 不公开。

------

**3.3 Proprietary Network Application**

Proprietary 在这里表示某个公司或团队自行拥有和控制的。

对于 Proprietary Network Application，Developer 自己设计 Application-Layer Protocol，并且没有将完整的通信规则公开。

假设你和朋友决定开发一个聊天软件，叫做 MyChat。

你们自己设计了以下 Protocol。

| Message        | Meaning      |
| -------------- | ------------ |
| `01|Alice`     | Login        |
| `02|Bob|Hello` | Send Message |
| `03|Bob`       | Add Friend   |
| `04`           | Logout       |

只有你们团队知道这些规则。

<img src="./assets/image-20261217102427114.png" alt="image-20261217102427114" style="zoom:50%;" />

因为你们同时控制 Client 和 Server，所以你们可以自由决定通信规则。

但是，其他 Developer 在不知道这些规则的情况下，就很难开发能够与你们的 Server 正确通信的 Client。

这也是为什么作者强调，Proprietary Network Application 通常由同一个 Development Team 负责开发双方。

*两者的区别*

| 特征             | Open Network Application         | Proprietary Network Application |
| ---------------- | -------------------------------- | ------------------------------- |
| Protocol 规则    | 公开                             | 未公开                          |
| 规则由谁决定     | 公开的 Standard 或 Specification | 自己的 Development Team         |
| Client 和 Server | 可以由不同团队独立开发           | 通常由同一团队控制              |
| Interoperability | 较容易实现                       | 较难实现                        |
| 自由修改通信规则 | 受到兼容性和 Standard 的约束     | 自由度较高                      |

*联系你之前学过的 Spring Boot*

假设你编写了一个 Login API。

```
@PostMapping("/auth/login")
public Result login(@RequestBody LoginDto dto) {
    return userService.login(dto);
}
```

Frontend 发送：

```
POST /auth/login HTTP/1.1
Content-Type: application/json
{
    "username": "alice",
    "password": "123456"
}
```

这里其实存在不同层次的规则。

| 规则                              | 由谁决定？    |
| --------------------------------- | ------------- |
| HTTP Request 的结构               | HTTP Standard |
| POST 的基本含义                   | HTTP Standard |
| JSON 的语法                       | JSON Standard |
| `/auth/login` 这个路径            | 你自己        |
| `username` 和 `password` 这些字段 | 你自己        |
| 返回的 Result 格式                | 你自己        |

这说明，现实世界中的 Application 可以同时使用 Open Protocol 和自己设计的私有通信规则。

即使你的 Application 使用 HTTP，也不代表其他 Developer 自动知道如何使用你的 Login API。

------

**4. Choosing Between TCP and UDP**

当我们准备开发一个 Network Application 时，其中一个很早就需要做出的决定是：

**应该使用 TCP 还是 UDP？**

我们先回忆一下之前学过的 Internet Protocol Stack。

<img src="./assets/image-20261217102449272.png" alt="image-20261217102449272" style="zoom:50%;" />

TCP 和 UDP 都属于 Transport Layer。

它们提供不同的 Transport Service，因此我们需要根据 Application 的需求进行选择。

**4.1 TCP — Transmission Control Protocol**

作者使用了两个重要的描述。

- Connection-oriented
- Reliable byte-stream

*Connection-oriented*

在正式传输 Application Data 之前，TCP 需要先建立 Connection。

你可以想象成打电话。

1. 你拨打对方的电话号码。
2. 对方接听。
3. 双方开始交流。
4. 交流结束后挂断电话。

*Reliable*

假设 Client 发送了三部分数据。

```
A  B  C
```

但是由于 Network 的问题，B 在传输过程中丢失了。

TCP 会尝试进行 Retransmission，并负责按正确顺序提供数据给接收方。

Application 最终会按顺序读取到数据，或者在 Connection 无法继续维持时遇到错误。

*Byte-stream*

这是一个容易被忽略的重要概念。

假设 Client 分两次写入数据。

```
write("Hello");
write("World");
```

Server 可能分两次读取到：

```
Hello
World
```

也可能一次读取到：

```
HelloWorld
```

甚至可能分成：

```
Hel
loWor
ld
```

TCP 保证 Byte 的顺序，但不会保留每一次 `write()` 的 Message Boundary。

因此，Application-Layer Protocol 需要自己定义如何区分不同的 Message。

例如使用换行符，或者在 Message 前面注明长度。

------

**4.2 UDP — User Datagram Protocol**

作者同样强调了几个特征。

- Connectionless
- Independent packets
- No delivery guarantees

*Connectionless*

发送数据之前，不需要先进行类似 TCP 的 Connection Establishment。

就像寄信一样，写上地址便可以寄出。

*Independent packets*

每一个 Datagram 都是独立的。

假设你分别发送：

```
Datagram 1: Hello
Datagram 2: World
```

UDP 会保留每个 Datagram 的 Boundary。

*No delivery guarantees*

假设你发送了三个 Datagram。

```
A  B  C
```

接收方可能收到：

| 收到的数据 | 情况         |
| ---------- | ------------ |
| A B C      | 正常收到     |
| A C        | B 丢失       |
| B A C      | 顺序发生变化 |
| A B B C    | 出现重复     |
| 什么都没有 | 全部丢失     |

UDP 本身不会负责解决这些问题。如果 Application 需要这些保证，就必须由更上层的机制提供。

**4.3 TCP vs UDP**

| 特征                  | TCP                     | UDP                              |
| --------------------- | ----------------------- | -------------------------------- |
| Connection            | Connection-oriented     | Connectionless                   |
| Reliable Delivery     | ✅                       | ❌                                |
| In-order Delivery     | ✅                       | ❌                                |
| Data Model            | Byte-stream             | Datagram                         |
| 保留 Message Boundary | ❌                       | ✅                                |
| Retransmission        | ✅                       | ❌                                |
| 典型应用              | HTTP/1.1、HTTP/2、Email | DNS 查询、部分实时语音和游戏通信 |

作者在这里主要是复习 Section 2.1 所介绍的 Transport Service，为后面的 Socket Programming 做准备。[DOKUMEN.PUB](https://dokumen.pub/computer-networking-a-top-down-approach-9.html?utm_source=chatgpt.com)

至于 TCP 如何保证 Reliable Delivery、如何发现数据丢失、如何进行 Retransmission，这些都是 Chapter 3 的重点。

现在你只需要理解它们分别提供什么服务，以及这些服务会如何影响 Application 的设计。

------

**5. Choosing a Port Number**

除了选择 TCP 或 UDP，Developer 还需要考虑 Port Number。

**5.1 为什么需要 Port Number？**

假设一台 Computer 同时运行着以下服务：

- Web Server
- Email Server
- DNS Server
- 你自己开发的 MyChat Server

它们都使用同一个 IP Address。

那么当数据到达这台 Computer 时，Operating System 应该将数据交给哪一个服务？

这就是 Port Number 发挥作用的地方。

<img src="./assets/image-20261217102521334.png" alt="image-20261217102521334" style="zoom:57%;" />

你可以暂时这样理解。

| 概念        | 作用                          | 生活中的比喻 |
| ----------- | ----------------------------- | ------------ |
| IP Address  | 找到目标 Host                 | 公寓地址     |
| Port Number | 帮助找到目标服务对应的 Socket | 房间号码     |
| Socket      | Process 收发数据的 Endpoint   | 房间的门     |

更准确地说，Operating System 还会结合 Transport Protocol 等信息来识别 Socket，具体机制将在 Chapter 3 学习。

**5.2 什么是 Well-known Port Number？**

有些常见的 Protocol 已经拥有约定俗成的 Port Number。

| Protocol    | Default Port Number |
| ----------- | ------------------- |
| FTP Control | 21                  |
| SSH         | 22                  |
| SMTP        | 25                  |
| DNS         | 53                  |
| HTTP        | 80                  |
| HTTPS       | 443                 |

为什么需要这些统一的 Port Number？

例如，当你输入：

```
http://example.com
```

你并没有告诉 Browser 应该连接 Server 的哪一个 Port。

但是 Browser 知道 HTTP 默认使用 TCP Port 80。

因此可以自动找到相应的服务。[rfc-editor.org](https://www.rfc-editor.org/rfc/rfc9110.pdf?utm_source=chatgpt.com#page=25)

如果所有 Web Server 都使用不同的 Port，而且没有任何约定，那么用户每次访问网站都可能需要额外提供 Port Number。

**5.3 作者希望 Developer 注意什么？**

*情况一：实现已经存在的 Standard Protocol*

一般应该使用该 Protocol 约定的服务 Port。

例如，你正在开发一个普通的 HTTP Server，可以使用 Port 80。

*情况二：开发自己的 Proprietary Application*

应该避免占用已经分配给其他常见服务的 Well-known Port Number。

例如，你开发 MyChat Server，可以选择一个合适且未被占用的 Port。

```
192.168.1.10:55000
```

同时，你的 Client 必须知道 Server 使用哪个 Port。

这也解释了为什么之前你学习 Spring Boot 时，经常会看到：

```
server.port=8080
```

然后通过以下地址访问：

```
http://localhost:8080
```

因为你明确告诉 Browser，这个 HTTP Server 使用的是 Port 8080。

**Default Port 并不意味着只能使用这个 Port。** HTTP 可以在其他 Port 上运行，只要 Client 知道应该连接哪里。[rfc-editor.org](https://www.rfc-editor.org/rfc/rfc9205.html?utm_source=chatgpt.com)

另外，Client 自己也需要 Port Number，通常由 Operating System 自动分配一个临时的 Ephemeral Port。

------

**6. Why Python?**

引言的最后，作者解释了为什么接下来选择 Python 3 来演示 Socket Programming。

主要有三个原因。

- Python 的 Code 比较简短。
- Socket 的核心操作比较直观。
- 初学者可以专注于 Networking Concept，减少 Programming Syntax 带来的干扰。

实际上，你也可以使用：

- Java
- C
- C++
- Python

来进行 Socket Programming。

作者也特别提到，已经学习过 Java、C 或 C++ 的读者，应该能够看懂接下来的 Python Example。书籍的 [Companion Website](https://gaia.cs.umass.edu/kurose_ross/programming.php?utm_source=chatgpt.com) 也提供了 Java 相关的 Programming Exercises。[DOKUMEN.PUB](https://dokumen.pub/computer-networking-a-top-down-approach-9.html?utm_source=chatgpt.com)

考虑到你已经学过 Java SE，接下来阅读这些 Python Code 时，不需要特意先去学习完整的 Python。

重点是理解每一行 Code 在 Networking 层面做了什么。

------

**7. Summary**

整个 2.6 Introduction 其实围绕着五个核心问题。

| Question                             | Answer                                        |
| ------------------------------------ | --------------------------------------------- |
| 谁在进行 Network Communication？     | Client Process 和 Server Process              |
| 通过什么接口进行通信？               | Socket                                        |
| 双方如何理解交换的数据？             | Application-Layer Protocol                    |
| 数据通过什么方式传输？               | TCP 或 UDP                                    |
| 如何找到目标 Computer 上的相应服务？ | IP Address、Transport Protocol 和 Port Number |

把它们串联起来：

<img src="./assets/image-20261217102645929.png" alt="image-20261217102645929" style="zoom:50%;" />

**这一节最重要的是建立一个完整的 Mental Model。**

Application-Layer Protocol 决定双方如何交流、Socket 提供收发数据的接口、TCP 或 UDP 提供不同的数据传输服务。

接下来的 **2.6.1 Socket Programming with UDP**，作者就会开始将这些概念转化成真正能够运行的 Code。



### 2.6.1 Socket Programming with UDP

上一节 2.6 的 Introduction，我们学习了什么是 Socket，以及如何通过 Socket 让两个不同的 Process 进行通信。

这一节，作者终于要带我们**真正编写一个能够通过 Internet 进行通信的 Application**。

虽然你已经学习过 Java，但这本书使用 Python 来演示 Socket Programming，因为 Python 的语法比较简单，可以让我们专注于 Computer Networking 的原理。

即使你没有学过 Python，也没有关系，我会逐行解释。

------

**1. 回顾 Socket 是什么**

假设现在有两台 Computer，分别运行着两个 Program。

- Computer A 运行 Client Program。
- Computer B 运行 Server Program。

当 Program 运行起来时，我们称之为 Process。

现在的问题是，两个运行在不同 Computer 上的 Process，要如何交换数据？

它们需要通过 **Socket**。

```mermaid
flowchart TB
    subgraph A["Client Host"]
        A1["Client Process"]
        A2["Socket"]
        A3["Transport Layer — UDP"]
        A4["Network Layer — IP"]
        A1 <--> A2
        A2 <--> A3
        A3 <--> A4
    end

    subgraph B["Server Host"]
        B1["Server Process"]
        B2["Socket"]
        B3["Transport Layer — UDP"]
        B4["Network Layer — IP"]
        B1 <--> B2
        B2 <--> B3
        B3 <--> B4
    end

    A4 <-->|Internet| B4

    style A2 fill:#f9d976,color:#000
    style B2 fill:#f9d976,color:#000

```

还记得作者之前使用的比喻吗？

- Process 就像一个房间。
- Socket 就像房间的门。
- Transport Layer 负责将数据从一个房间的门送到另一个房间的门。

作为 Application Developer，我们主要负责：

1. 创建 Socket。
2. 将数据写入 Socket。
3. 从 Socket 读取数据。
4. 处理接收到的数据。

至于数据如何经过 Router、如何传输、如何找到目的地，这些工作主要由 Operating System 和底层 Networking Protocol 负责。

这也是为什么我们不需要自己实现整个 Internet，便可以开发 Network Application。

------

**2. 使用 UDP 之前，需要理解它的特性**

**2.1 UDP 是 Connectionless Protocol**

UDP 的全名是 **User Datagram Protocol**。

它最重要的特点之一就是 Connectionless。

什么意思？

我们可以通过寄信和打电话来理解。

*TCP 就像打电话*

在开始正式交谈之前，需要先建立 Connection。

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: SYN
    S->>C: SYN + ACK
    C->>S: ACK
    Note over C,S: Connection Established
    C->>S: Hello
    S->>C: HELLO

```

这个建立 Connection 的过程称为 Three-way Handshake，我们之后会在 Chapter 3 详细学习。

*UDP 就像寄信*

你不需要提前通知收件人，也不需要等待对方同意，就可以直接寄出一封信。

```mermaid

sequenceDiagram
    participant C as Client
    participant S as Server
    C->>S: hello
    S->>C: HELLO
    C->>S: good morning
    S->>C: GOOD MORNING

```

没有建立 Connection 的过程。

Client 可以直接发送数据。

每一次发送的数据都是一个独立的 **Datagram**。

> Datagram 可以理解为一个独立的数据包，携带着数据以及传输所需要的信息。

------

**2.2 UDP 不保证 Reliable Data Transfer**

假设 Client 连续发送三个 Datagram。

<img src="./assets/image-20261219101127035.png" alt="image-20261219101127035" style="zoom:57%;" />

Server 最终可能只收到：

- Datagram 3
- Datagram 1

而且顺序发生了变化。

UDP 本身不保证：

| 特性                   | UDP 是否保证 |
| ---------------------- | ------------ |
| 数据一定到达           | ❌            |
| 数据按照发送顺序到达   | ❌            |
| 数据不会重复到达       | ❌            |
| 数据丢失后自动重新发送 | ❌            |
| 保留 Message Boundary  | ✅            |

最后一个 Message Boundary 是什么意思？

假设 Client 分两次发送：

```
sendto(b"Hello", address)
sendto(b"World", address)
```

如果两个 Datagram 都成功到达，而且接收空间足够，Server 就需要分两次接收，每次得到一个独立的 Message。

UDP 会保留每次发送的 Message Boundary。

相比之下，TCP 提供的是 Byte Stream，一次发送的数据可能需要分多次读取，多次发送的数据也可能通过一次读取获得。

------

**3. UDP 如何知道要把数据发送到哪里？**

这是本节非常重要的概念。

既然 UDP 没有提前建立 Connection，那么当 Client 将数据交给 Socket 时，它如何知道要发送给谁？

答案很简单。

**每次发送 Datagram 时，都需要有 Destination Address。**

就像你每次寄信，都需要在信封上写收件人的地址。

而在 Computer Networking 中，Destination Address 主要由两个部分组成。

- Destination IP Address
- Destination Port Number

**3.1 为什么需要 IP Address？**

假设 Internet 上存在许多不同的 Host。

| Host       | IP Address   |
| ---------- | ------------ |
| Computer A | 192.168.1.10 |
| Computer B | 192.168.1.20 |
| Computer C | 192.168.1.30 |

IP Address 帮助我们找到目标 Host。

但是，仅仅找到 Host 就足够了吗？

还不够。

**3.2 为什么还需要 Port Number？**

因为同一台 Computer 可以同时运行许多不同的 Network Application。

<img src="./assets/image-20261219101206965.png" alt="image-20261219101206965" style="zoom:50%;" />

Operating System 需要知道应该将数据交给哪个 Socket，进而让对应的 Process 读取。

这就是 Port Number 的作用。

你可以这样理解：

| Computer Networking | 现实生活中的比喻 |
| ------------------- | ---------------- |
| IP Address          | 一栋公寓的地址   |
| Port Number         | 公寓里的房间号码 |
| Socket              | 房间的门         |
| Process             | 房间里的人       |
| Datagram            | 信件             |

因此，在本节的 UDP Application 中，我们可以通过下面两个信息来指定目标。

```
("192.168.1.20", 12000)
```

其中：

- `192.168.1.20` 指定目标 Host。
- `12000` 指定目标 UDP Socket。

------

**4. Server 如何知道应该回复给谁？**

这可能是你阅读这一节时容易忽略的问题。

Client 知道 Server 的 IP Address 和 Port Number，所以它可以发送数据给 Server。

但是 Server 并不知道哪个 Client 会发送数据给它。

那么 Server 要如何回复？

**4.1 Datagram 也携带 Source Address**

假设现在有以下两个 Host。

|             | Client       | Server       |
| ----------- | ------------ | ------------ |
| IP Address  | 192.168.1.10 | 192.168.1.20 |
| Port Number | 54321        | 12000        |

Client 发送 `"hello"` 给 Server。

从整体来看，传输的数据会包含以下信息。

| Field                   | Value        |
| ----------------------- | ------------ |
| Source IP Address       | 192.168.1.10 |
| Source Port Number      | 54321        |
| Destination IP Address  | 192.168.1.20 |
| Destination Port Number | 12000        |
| Application Data        | hello        |

严格来说，这些信息分别位于不同 Layer 的 Header 中。

<img src="./assets/image-20261219101236140.png" alt="image-20261219101236140" style="zoom:50%;" />

当 Server 收到数据时，它也可以获得发送者的 Source IP Address 和 Source Port Number。

接下来，只需要将这两个信息作为回复的 Destination Address 即可。

<img src="./assets/image-20261219101303156.png" alt="image-20261219101303156" style="zoom:50%;" />

这就像你收到一封信后，可以根据对方写在信封上的回邮地址回复他。

*这些 Source Address 是谁填写的？*

一般情况下，Operating System 会负责处理。

Application Developer 不需要手动构造 IP Header 和 UDP Header，也不需要将自己的 IP Address 写进 Message 内容中。

稍后你就会在代码中看到这一点。

------

**5. 这本书要我们实现什么 Application？**

为了让我们理解 Socket Programming，作者设计了一个非常简单的 Client-Server Application。

它的功能只有一个。

**Client 输入一句英文，Server 将它转换成大写，然后发送回 Client。** [studylib.net](https://studylib.net/doc/28387326/computer-networking-a-top-down-approach--james-kurose---z...?utm_source=chatgpt.com)

例如：

```
Input lowercase sentence: hello world
HELLO WORLD
```

整个 Application 的工作流程如下。

<img src="./assets/image-20261219101324363.png" alt="image-20261219101324363" style="zoom:57%;" />

你可能会想，这么简单的功能，为什么需要通过 Network 来完成？

Client 自己调用 `.upper()` 不就可以了吗？

当然可以。

作者刻意选择这么简单的功能，是为了让我们将注意力集中在两个 Process 如何通信，而无需花时间理解复杂的 Business Logic。

实际上，你可以将转换大写的功能替换成：

- 查询 Database。
- 验证 Username 和 Password。
- 获取天气信息。
- 调用 AI Model。

基本的通信思路仍然相似。

------

**6. 整个 UDP Socket Programming 流程**

在阅读代码之前，我们先理解整个流程。

这是书中 UDP Client 和 UDP Server 通信流程的重新绘制版本。

<img src="./assets/image-20261219101351131.png" alt="image-20261219101351131" style="zoom:33%;" />

注意两个重要的区别。

1. Server 需要使用 `bind()` 指定自己的 Port Number。
2. Server 会不断等待新的 Message，而 Client 收到回复后便结束运行。

接下来，我们逐行阅读代码。

------

**7. UDPClient.py**

下面是与书中逻辑一致的 Python 3 示例。我将 Server Address 设置为 `127.0.0.1`，方便你在自己的 MacBook 上直接运行。

```
from socket import *

serverName = '127.0.0.1'
serverPort = 12000

clientSocket = socket(AF_INET, SOCK_DGRAM)

message = input('Input lowercase sentence: ')

clientSocket.sendto(message.encode(), (serverName, serverPort))

modifiedMessage, serverAddress = clientSocket.recvfrom(2048)

print(modifiedMessage.decode())

clientSocket.close()
```

不要急着记住这些代码。

我们先理解每一行解决了什么问题。

**7.1 Import Socket Module**

```
from socket import *
```

Python 提供了一个叫作 `socket` 的 Module，里面包含了进行 Network Programming 所需要的 Function、Class 和 Constant。

`*` 表示引入该 Module 公开提供的名称。

类似于 Java 中的：

```
import java.net.*;
```

通过这个 Module，我们可以使用 Python 与 Operating System 提供的 Socket API 进行交互。

<img src="./assets/image-20261219101415645.png" alt="image-20261219101415645" style="zoom:50%;" />

所以 Python 帮助我们调用底层的 Networking 功能。

------

**7.2 指定 Server Address**

```
serverName = '127.0.0.1'
serverPort = 12000
```

这两行告诉 Client，应该将数据发送到哪里。

*serverName*

可以填写 Server 的 IP Address。

```
serverName = '192.168.1.20'
```

也可以填写 Hostname。

```
serverName = 'example.com'
```

如果填写的是 Hostname，系统会进行 Name Resolution，通常会使用 DNS 来获得对应的 IP Address。

这就联系到了之前 2.4 DNS 所学习的内容。

*为什么这里使用 127.0.0.1？*

`127.0.0.1` 是一个 Loopback Address，代表当前这台 Computer 自己。

如果 Client 和 Server 都运行在你的 MacBook 上，就可以使用它。

<img src="./assets/image-20261219101433016.png" alt="image-20261219101433016" style="zoom:50%;" />

数据仍然会经过 Operating System 的 Networking 功能，只是不需要离开你的 Computer。

*serverPort*

```
serverPort = 12000
```

这里的 `12000` 是作者自行选择的 Port Number。

并没有什么特殊含义。

你也可以使用 `15000` 或其他可用的 Port Number，只要 Client 和 Server 使用相同的 Server Port Number 即可。

------

**7.3 创建 UDP Socket**

```
clientSocket = socket(AF_INET, SOCK_DGRAM)
```

这是整个 Program 最重要的代码之一。

它要求 Operating System 创建一个 Socket，并返回一个 Python Socket Object，让我们之后可以操作它。

这里有两个 Parameter。

```
socket(AF_INET, SOCK_DGRAM)
```

*第一个 Parameter — AF_INET*

`AF` 代表 Address Family。

它决定这个 Socket 使用哪一种 Address Family。

| Constant   | 用途                                    |
| ---------- | --------------------------------------- |
| `AF_INET`  | IPv4                                    |
| `AF_INET6` | IPv6                                    |
| `AF_UNIX`  | 同一台 Computer 内的 Unix Domain Socket |

所以：

```
AF_INET
```

表示我们准备使用 IPv4 Address 进行通信。

例如 `192.168.1.20`。

*第二个 Parameter — SOCK_DGRAM*

它决定 Socket 的 Type。

| Constant      | Socket Type     | 常用 Protocol |
| ------------- | --------------- | ------------- |
| `SOCK_DGRAM`  | Datagram Socket | UDP           |
| `SOCK_STREAM` | Stream Socket   | TCP           |

`DGRAM` 是 Datagram 的缩写。

所以：

```
socket(AF_INET, SOCK_DGRAM)
```

在这里意味着：

> 请帮我创建一个使用 IPv4 和 UDP 进行通信的 Socket。

而下一节学习 TCP 时，你会看到：

```
socket(AF_INET, SOCK_STREAM)
```

*创建 Socket 时，Client 已经联系 Server 了吗？*

**还没有。**

仔细观察：

```
clientSocket = socket(AF_INET, SOCK_DGRAM)
```

这里甚至没有传入 Server 的 IP Address 和 Port Number。

目前只是创建了一个本地的通信接口，还没有发送任何数据。

------

**7.4 为什么 Client 不需要指定自己的 Port Number？**

你可能已经注意到了。

我们只指定了：

```
serverPort = 12000
```

却没有指定：

```
clientPort = ???
```

难道 Client 不需要 Port Number 吗？

当然需要，否则 Server 如何回复？

只是 Client 可以让 Operating System 自动分配一个可用的 Port Number。

这种临时使用的 Port 通常称为 **Ephemeral Port**。

在这个例子中，Operating System 通常会在第一次执行 `sendto()` 时自动分配。

假设分配到了 `54321`。

|                      | Client           | Server                |
| -------------------- | ---------------- | --------------------- |
| Port Number          | 54321            | 12000                 |
| 由谁决定             | Operating System | Application Developer |
| 是否需要提前告诉对方 | 不需要           | Client 需要提前知道   |

为什么 Server 通常要使用固定的 Port，而 Client 不需要？

因为一开始是 Client 主动寻找 Server。

如果 Server 每次启动都随机选择一个 Port，Client 就不知道应该发送到哪里，除非还有其他机制帮助它发现这个 Port。

而 Server 可以从收到的 Datagram 中获得 Client 的 Address。

------

**7.5 获取 User Input**

```
message = input('Input lowercase sentence: ')
```

这一行比较简单。

程序会等待 User 输入内容。

假设输入：

```
hello world
```

那么：

```
message = "hello world"
```

此时 `message` 的 Data Type 是 `str`，也就是 String。

------

**7.6 发送 Message**

```
clientSocket.sendto(message.encode(), (serverName, serverPort))
```

这一行我们可以拆成两个部分来理解。

```
data = message.encode()

destination = (serverName, serverPort)

clientSocket.sendto(data, destination)
```

*为什么需要 encode()？*

因为 Socket 发送的是 Bytes，而我们目前拥有的是 String。

Computer Network 并不直接理解人类所使用的文字。

我们需要先将文字转换成 Bytes。

这个过程称为 Encoding。

例如：

```
message = "Hi"

data = message.encode()
```

Python 默认使用 UTF-8。

| Character | Decimal | Binary   |
| --------- | ------- | -------- |
| H         | 72      | 01001000 |
| i         | 105     | 01101001 |

<img src="./assets/image-20261219101456621.png" alt="image-20261219101456621" style="zoom:50%;" />

在 Python 中，你会看到：

```
"hello world"     # str

b"hello world"    # bytes
```

前面的 `b` 表示这是一个 Bytes Object。

*为什么需要 (serverName, serverPort)？*

```
(serverName, serverPort)
```

在 Python 中，这叫作 Tuple。

它将多个值组合在一起。

这里相当于：

```
('127.0.0.1', 12000)
```

代表 Destination Address。

所以整行代码：

```
clientSocket.sendto(
    b"hello world",
    ('127.0.0.1', 12000)
)
```

可以理解成：

> 通过 clientSocket，将 hello world 这些 Bytes 发送到 IP Address 为 127.0.0.1、Port Number 为 12000 的 UDP Socket。

*sendto() 成功是否代表 Server 已经收到？*

不代表。

它通常只代表本地 Operating System 已经成功接受了这次发送请求。

由于 UDP 不保证 Reliable Data Transfer，数据仍然可能在途中丢失。

------

**7.7 等待 Server 的回复**

```
modifiedMessage, serverAddress = clientSocket.recvfrom(2048)
```

`recvfrom` 是 Receive From 的缩写。

它负责从 Socket 中读取一个 Datagram，并获得发送者的 Address。

这个 Function 会返回两个值。

| Variable          | 内容                               |
| ----------------- | ---------------------------------- |
| `modifiedMessage` | 接收到的 Bytes                     |
| `serverAddress`   | 发送者的 IP Address 和 Port Number |

假设 Server 回复了 `"HELLO WORLD"`。

那么结果可能是：

```
modifiedMessage = b"HELLO WORLD"

serverAddress = ('127.0.0.1', 12000)
```

Python 允许我们一次将多个返回值分别赋值给不同的 Variable。

*2048 是什么意思？*

```
recvfrom(2048)
```

`2048` 表示这次最多读取 2048 Bytes 的 Application Data。

也就是 2 KiB。

它不是表示：

- 必须等待收到 2048 Bytes 才返回。
- 只能接收 2048 个 Character。
- UDP 最大只能发送 2048 Bytes。

假设收到的数据只有 11 Bytes，那么它就会直接返回这 11 Bytes。

如果收到的 Datagram 超过指定的 Buffer Size，在 macOS、Linux 等常见环境中，超出的部分通常会被截断并丢弃。

不能通过下一次 `recvfrom()` 继续读取同一个 Datagram 剩余的数据。

这也与之前提到的 Message Boundary 有关。

*如果 Server 还没有回复呢？*

默认情况下，`recvfrom()` 是一个 **Blocking Operation**。

这意味着程序会暂停在这一行，等待数据到达。

```
print("Before")

data, address = clientSocket.recvfrom(2048)

print("After")
```

如果一直没有收到任何数据，你只会看到：

```
Before
```

程序不会继续执行下一行，除非收到数据或发生错误。

这里也引出了一个问题。

如果 UDP Datagram 丢失了怎么办？

这个简单的 Client 可能会一直等待下去。

实际开发时，可以设置 Timeout。

```
clientSocket.settimeout(5)
```

表示最多等待 5 秒，超过时间便抛出 Timeout Exception，让 Application 决定是否重新发送。

UDP 本身不会自动帮你重新发送。

------

**7.8 将 Bytes 转换回 String**

```
print(modifiedMessage.decode())
```

之前发送时，我们使用了：

```
message.encode()
```

现在接收到 Bytes，需要将它转换回 String。

![image-20261219101523629](./assets/image-20261219101523629.png)

记住：

| Method     | 转换方向       |
| ---------- | -------------- |
| `encode()` | String → Bytes |
| `decode()` | Bytes → String |

发送方和接收方需要使用兼容的 Character Encoding，才能正确还原文字。

最终，Client 会显示：

```
HELLO WORLD
```

------

**7.9 关闭 Socket**

```
clientSocket.close()
```

由于 Client 已经完成了工作，可以释放 Socket 所占用的系统资源。

注意，因为 UDP 没有建立 Transport Layer Connection，所以这里不需要像 TCP 那样执行 Connection Termination Handshake。

------

**8. UDPServer.py**

理解了 Client 之后，Server 就容易很多了。

```
from socket import *

serverPort = 12000

serverSocket = socket(AF_INET, SOCK_DGRAM)

serverSocket.bind(('', serverPort))

print('The server is ready to receive')

while True:
    message, clientAddress = serverSocket.recvfrom(2048)

    modifiedMessage = message.decode().upper()

    serverSocket.sendto(modifiedMessage.encode(), clientAddress)
```

**8.1 创建 Server Socket**

```
serverPort = 12000

serverSocket = socket(AF_INET, SOCK_DGRAM)
```

和 Client 一模一样。

你有没有发现，Client 和 Server 创建 Socket 使用的其实是同一个 Function？

```
# Client
clientSocket = socket(AF_INET, SOCK_DGRAM)

# Server
serverSocket = socket(AF_INET, SOCK_DGRAM)
```

这说明，UDP Socket 本身没有严格区分 Client 和 Server。

Client 和 Server 是 Application 所扮演的角色。

- 主动发出 Request 的一方是 Client。
- 等待并处理 Request 的一方是 Server。

双方使用的 UDP Socket 都可以发送和接收数据。

------

**8.2 Bind Socket**

```
serverSocket.bind(('', serverPort))
```

这是 Server 和 Client 之间第一个重要区别。

*什么是 bind()？*

Bind 这个英文单词本身就有绑定的意思。

这里是将 Socket 和一个 Local Address 联系起来。

```
serverSocket.bind(('', 12000))
```

可以理解成告诉 Operating System：

> 请将这个 Socket 绑定到本机的 UDP Port 12000，以后发送到这个 Port 的相应 Datagram，就交给这个 Socket。

<img src="./assets/image-20261219101546400.png" alt="image-20261219101546400" style="zoom:50%;" />

*为什么第一个 Parameter 是空字符串？*

```
('', 12000)
```

这里的空字符串表示绑定本机所有可用的 IPv4 Interface Address，相当于：

```
('0.0.0.0', 12000)
```

假设你的 Computer 有多个 Network Interface。

| Network Interface | IP Address   |
| ----------------- | ------------ |
| Wi-Fi             | 192.168.1.20 |
| Ethernet          | 192.168.2.20 |
| Loopback          | 127.0.0.1    |

如果使用：

```
serverSocket.bind(('', 12000))
```

这些本地 IPv4 Address 上发往 UDP Port 12000 的数据都有机会被该 Socket 接收，实际仍取决于 Firewall 等设置。

如果只使用：

```
serverSocket.bind(('127.0.0.1', 12000))
```

那么只有本机才能通过这个 Loopback Address 访问它。

这也是为什么你在学习 Backend Development 时，有时候会看到：

```
127.0.0.1:8080
```

有时候会看到：

```
0.0.0.0:8080
```

两者的 Bind 范围不同。

------

**8.3 为什么 Server 使用 while True？**

```
while True:
```

在 Python 中，这代表 Infinite Loop。

相当于 Java：

```
while (true) {
    // ...
}
```

因为 Server 通常需要持续提供服务。

假设没有这个 Loop：

1. Client A 发送 Message。
2. Server 接收 Message。
3. Server 回复 Client A。
4. Server Program 结束。
5. Client B 发送 Message 时，已经没有 Server 可以处理了。

因此，Server 需要不断重复以下过程。

<img src="./assets/image-20261219101613985.png" alt="image-20261219101613985" style="zoom:50%;" />

你可能还会有一个疑问。

*Infinite Loop 不会一直消耗 CPU 吗？*

在这个例子中，通常不会。

因为 Loop 的第一行是：

```
serverSocket.recvfrom(2048)
```

这是 Blocking Operation。

当没有数据到达时，Operating System 可以让这个 Thread 暂停执行，直到有数据到来，再让它继续工作。

所以它不需要持续占用 CPU 检查有没有新的 Message。

------

**8.4 接收 Client 的 Message 和 Address**

```
message, clientAddress = serverSocket.recvfrom(2048)
```

假设 Client 的信息如下。

```
clientIP = '192.168.1.10'
clientPort = 54321
```

Client 发送：

```
hello world
```

那么 Server 执行完 `recvfrom()` 之后，可能得到：

```
message = b'hello world'

clientAddress = ('192.168.1.10', 54321)
```

现在你应该能够理解，为什么 `recvfrom()` 需要返回两个值。

因为 Server 除了需要知道 Client 发送了什么，也需要知道 Client 是谁、应该将结果发送到哪里。

**没有提前建立 Connection，Server 仍然可以通过收到的 Datagram 获得回复所需要的 Address。**

------

**8.5 处理 Message**

```
modifiedMessage = message.decode().upper()
```

我们可以将它拆成两行。

```
text = message.decode()

modifiedMessage = text.upper()
```

整个过程如下：

| Step       | Value            | Data Type |
| ---------- | ---------------- | --------- |
| 收到数据   | `b'hello world'` | bytes     |
| `decode()` | `'hello world'`  | str       |
| `upper()`  | `'HELLO WORLD'`  | str       |

其中 `.upper()` 是 Python 提供的 String Method，用来将英文字母转换成大写。

这一行就是整个 Application 的 Business Logic。

------

**8.6 将处理结果发送回 Client**

```
serverSocket.sendto(modifiedMessage.encode(), clientAddress)
```

假设：

```
modifiedMessage = 'HELLO WORLD'

clientAddress = ('192.168.1.10', 54321)
```

那么这一行就相当于：

```
serverSocket.sendto(
    b'HELLO WORLD',
    ('192.168.1.10', 54321)
)
```

这里使用的 `clientAddress` 就是刚才 `recvfrom()` 获得的 Address。

```
message, clientAddress = serverSocket.recvfrom(2048)

modifiedMessage = message.decode().upper()

serverSocket.sendto(modifiedMessage.encode(), clientAddress)
```

这三行代码几乎就是整个 UDP Server 的核心。

1. Receive。
2. Process。
3. Reply。

完成之后，Server 回到 Loop 的开始，等待下一个 Datagram。

------

**9. 一个 UDP Server 可以服务多个 Client 吗？**

可以，而且这是理解 UDP Socket 非常重要的一点。

假设有三个不同的 Client，同时向同一个 Server 发送数据。

<img src="./assets/image-20261219101640530.png" alt="image-20261219101640530" style="zoom:50%;" />

Server 只需要一个 UDP Socket，就可以接收来自不同 Client 的 Datagram。

每次调用：

```
message, clientAddress = serverSocket.recvfrom(2048)
```

都会获得当前这个 Datagram 对应的发送者 Address。

例如：

| 第几次 recvfrom() | message    | clientAddress             |
| ----------------- | ---------- | ------------------------- |
| 1                 | `b'hello'` | `('192.168.1.10', 54321)` |
| 2                 | `b'apple'` | `('192.168.1.11', 52100)` |
| 3                 | `b'java'`  | `('192.168.1.12', 49000)` |

因此，Server 可以知道每一次应该回复给谁。

不过要注意，这个例子的 Server 仍然是逐个处理 Message 的。能够服务多个 Client，并不代表它正在 Parallel Processing。

下一节学习 TCP Socket Programming 时，你会发现 TCP Server 管理 Socket 的方式有所不同。

------

**10. 如何在自己的 MacBook 上运行？**

如果你想亲自验证，可以创建两个 Python 文件。

```
UDPClient.py
UDPServer.py
```

使用上面的代码即可。

*Step 1：先启动 Server*

打开第一个 Terminal。

```
python3 UDPServer.py
```

你会看到：

```
The server is ready to receive
```

此时程序正在等待：

```
serverSocket.recvfrom(2048)
```

*Step 2：启动 Client*

打开第二个 Terminal。

```
python3 UDPClient.py
```

输入：

```
Input lowercase sentence: hello world
```

你将会看到：

```
HELLO WORLD
```

*Step 3：再次运行 Client*

```
python3 UDPClient.py
Input lowercase sentence: computer networking
COMPUTER NETWORKING
```

你会发现 Server 并没有结束，因为它一直运行在 `while True` 中。

*Step 4：观察 Client Address*

我建议你在 Server 加入一行代码。

```
while True:
    message, clientAddress = serverSocket.recvfrom(2048)

    print("Received from:", clientAddress)

    modifiedMessage = message.decode().upper()

    serverSocket.sendto(modifiedMessage.encode(), clientAddress)
```

每次重新运行 Client，你可能会观察到：

```
Received from: ('127.0.0.1', 54321)
Received from: ('127.0.0.1', 54382)
Received from: ('127.0.0.1', 54403)
```

你会亲眼看到 Operating System 如何为不同的 Client Socket 自动分配 Ephemeral Port。

------

**11. 这一节真正需要掌握什么？**

你不需要刻意背诵 Python Syntax，尤其是你未来主要从事 Java Backend Development。

你需要掌握的是这些 Socket API 背后的概念。

**11.1 核心 Socket API**

| API          | 作用                                   |
| ------------ | -------------------------------------- |
| `socket()`   | 创建 Socket                            |
| `bind()`     | 将 Socket 绑定到 Local Address 和 Port |
| `sendto()`   | 将数据发送到指定的 Destination Address |
| `recvfrom()` | 接收数据，同时获得发送者的 Address     |
| `close()`    | 关闭 Socket，释放资源                  |
| `encode()`   | String 转换成 Bytes                    |
| `decode()`   | Bytes 转换成 String                    |

**11.2 Client 和 Server 的区别**

|                          | UDP Client     | UDP Server   |
| ------------------------ | -------------- | ------------ |
| 创建 Socket              | ✅              | ✅            |
| Explicit bind()          | 本例不需要     | 本例需要     |
| Port Number              | OS 自动分配    | 提前指定     |
| 主动发送第一条 Message   | ✅              | ❌            |
| 需要提前知道对方 Address | ✅              | ❌            |
| 接收数据                 | `recvfrom()`   | `recvfrom()` |
| 发送数据                 | `sendto()`     | `sendto()`   |
| 建立 Connection          | 不需要         | 不需要       |
| 生命周期                 | 完成任务后结束 | 持续运行     |

**11.3 与 Java 的联系**

未来你使用 Java 学习 Socket Programming 时，也会遇到完全相同的概念。

| Python                        | Java                                        |
| ----------------------------- | ------------------------------------------- |
| `socket(AF_INET, SOCK_DGRAM)` | `new DatagramSocket()`                      |
| `bind(('', 12000))`           | `new DatagramSocket(12000)` 指定绑定的 Port |
| `sendto()`                    | `DatagramSocket.send()`                     |
| `recvfrom()`                  | `DatagramSocket.receive()`                  |
| `encode()`                    | `String.getBytes(StandardCharsets.UTF_8)`   |
| `decode()`                    | `new String(bytes, StandardCharsets.UTF_8)` |
| `close()`                     | `close()`                                   |

Programming Language 可以不同，但底层的 Networking 原理是一样的。

------

**12. 最后总结**

如果这一节只记住一个核心思想，那就是：

**UDP Communication 就像两个陌生人通过寄信进行交流。**

发送之前，双方不需要建立 Connection。每一封信都有自己的 Destination Address，收件人也可以根据 Source Address 回复寄件人。

但是，UDP 不保证信件一定送达，也不保证送达顺序。

从 Programmer 的角度来看，整个过程可以浓缩为：

```
# Client
sendto(message, serverAddress)
response, address = recvfrom(2048)
# Server
message, clientAddress = recvfrom(2048)
response = process(message)
sendto(response, clientAddress)
```

理解了为什么需要 Address、为什么 Server 需要 `bind()`、为什么 `recvfrom()` 会返回两个值，以及为什么 UDP 不需要建立 Connection，你就已经掌握了 2.6.1 的核心内容。

### 2.6.2 Socket Programming with TCP

上一节我们学习了如何使用 UDP 在 Client 和 Server 之间传输数据。这一节使用相同的应用场景，但是把 Transport Layer Protocol 从 UDP 换成 TCP。

这两者在 Socket Programming 上最大的区别是：

- ****UDP：**** 不需要建立 Connection，可以直接发送数据。
- ****TCP：**** 必须先建立 Connection，然后才能通过这个 Connection 交换数据。

而这个区别，会直接影响 Client 和 Server 创建及使用 Socket 的方式。

**1. TCP 与 UDP 的通信方式**

![Visual diagram](./assets/visual-001-7646828.png)

可以把它们想象成：

- ****UDP 像寄信：**** 每次寄信都需要指定收件人的地址，不需要事先联系对方。
- ****TCP 像打电话：**** 必须先拨通电话，建立联系，之后双方才能持续交流。

这里的 TCP Connection 并不是一条真正的物理线路，而是 Client 和 Server 的 Operating System 共同维护的一种逻辑连接状态。

**2. 为什么 TCP Server 需要两种 Socket？**

这是这一节最重要的概念。

TCP Server 使用两种不同用途的 Socket：

- ****Welcoming Socket（Listening Socket）****：负责等待新的 Connection。
- ****Connection Socket****：负责与某一个 Client 交换数据。

![Image](./assets/visual-002-7646828.png)

**为什么要设计成这样？**

想象你走进一家银行。

- 银行的柜台负责接待新顾客，相当于 Welcoming Socket。
- 接待完成后，银行安排工作人员专门处理你的业务，相当于 Connection Socket。
- 柜台可以继续接待其他顾客，不需要一直被你占用。

同样，TCP Server 可以通过同一个 Welcoming Socket 接受多个 Client 的 Connection。

![Image](./assets/visual-003-7646828.png)

*一个 Welcoming Socket 可以对应多个 Connection Socket。*

因此，Welcoming Socket 不负责传输应用数据，真正负责 `send()` 和 `recv()` 的是相应的 Connection Socket。

**3. TCP Client 和 Server 的完整通信过程**

![Image](./assets/visual-004-7646828.png)

整个过程可以分为四个阶段：

1. ****Server 准备好****：创建 Welcoming Socket，等待 Client。
2. ****建立 Connection****：Client 发起 Connection，TCP 在底层执行 Three-way Handshake。
3. ****交换数据****：Client 和 Server 通过 Socket 发送和接收 Bytes。
4. ****关闭 Connection****：通信完成后，双方关闭对应的 Socket。

值得注意的是，Three-way Handshake 由 Operating System 的 TCP 实现负责处理。Application Developer 不需要自己编写 SYN、SYN-ACK 和 ACK 的逻辑。

**4. TCPClient.py**

延续上一节的例子：Client 发送一段小写文字，Server 将文字转换成大写，再返回给 Client。

Python

```
from socket import *

host = "localhost"
port = 12000

client = socket(AF_INET, SOCK_STREAM)

client.connect((host, port))

message = input("Enter a sentence: ")

client.sendall(message.encode())

response = client.recv(1024)

print("From Server:", response.decode())

client.close()
```

逐行理解其中的重要代码。

**4.1 创建 TCP Socket**

Python

```
client = socket(AF_INET, SOCK_STREAM)
```

Socket 的两个参数分别决定了：

| 参数          | 含义                                   |
| ------------- | -------------------------------------- |
| `AF_INET`     | 使用 IPv4                              |
| `SOCK_STREAM` | 使用 Stream Socket，在这里就是 TCP     |
| `SOCK_DGRAM`  | 使用 Datagram Socket，在上一节就是 UDP |

TCP 被称为 Stream Socket，是因为 TCP 将数据视为连续的 ****Byte Stream****，而不是独立的 Message。

**4.2 建立 Connection**

Python

```
client.connect((host, port))
```

告诉 Operating System：

> 我要与这个 Host 上 Port 12000 对应的 Server 建立 TCP Connection。

Operating System 会负责：

- 为 Client 分配本地 Port（如果尚未绑定）。
- 发起 Three-way Handshake。
- 建立并维护 Connection 状态。

默认的 Blocking Mode 下，`connect()` 成功返回后，Client 就可以开始发送数据。

**4.3 发送数据**

Python

```
client.sendall(message.encode())
```

假设用户输入 `hello`：

Python

```
message = "hello"
message.encode()  # b'hello'
```

`encode()` 将 String 转换为 Bytes，因为 Socket 传输的是 Bytes。

与 UDP 不同，这里不需要再次指定 Server 的 IP Address 和 Port，因为 `connect()` 已经确定了通信对象。

Python

```
# UDP
client.sendto(data, (host, port))

# TCP
client.sendall(data)
```

教材可能使用 `send()`。这里改用 `sendall()`，因为 `send()` 不一定发送完所有 Bytes，而 `sendall()` 会尝试发送剩余的数据，直到全部提交给 Socket，或者发生异常。

**4.4 接收数据**

Python

```
response = client.recv(1024)
```

表示从 Socket 中读取****最多 1024 Bytes**** 的数据。

如果暂时没有数据，而且 Connection 仍然保持打开，在默认 Blocking Mode 下，程序会等待数据到达。

**4.5 关闭 Socket**

Python

```
client.close()
```

释放 Client Socket 对应的资源，并启动 TCP Connection 的关闭过程。

**5. TCPServer.py**

Python

```
from socket import *

port = 12000

server = socket(AF_INET, SOCK_STREAM)

server.bind(("", port))

server.listen(1)

print("Server is ready")

while True:
    connection, address = server.accept()

    message = connection.recv(1024).decode()

    result = message.upper()

    connection.sendall(result.encode())

    connection.close()
```

**5.1 `bind()`：绑定 Port**

Python

```
server.bind(("", port))
```

将 Server Socket 绑定到 Port 12000。

这里的空 String `""` 表示接受通过本机所有 IPv4 Network Interface 到达该 Port 的 Connection。

这样 Operating System 才知道，当有 Client 想连接 Port 12000 时，应该将 Connection 交给哪个 Listening Socket。

**5.2 `listen()`：开始监听**

Python

```
server.listen(1)
```

这一步将 Socket 设置为 Listening Socket，也就是教材所说的 Welcoming Socket。

参数 `1` 是 Backlog，表示等待 Application 接受的 Connection 队列大小的设置值，具体行为由 Operating System 决定。

****它并不表示 Server 最多只能服务一个 Client。****

**5.3 `accept()`：接受 Connection**

Python

```
connection, address = server.accept()
```

这是 TCP Server 中最重要的一行。

`accept()` 默认会等待，直到有可以接受的 Connection，然后返回两个值：

| 返回值       | 含义                                   |
| ------------ | -------------------------------------- |
| `connection` | 与这个 Client 对应的 Connection Socket |
| `address`    | Client 的 IP Address 和 Port           |

![Visual diagram](./assets/visual-005-7646828.png)

之后，与 Client 进行数据交换时，需要使用 `connection`，而不是 `server`。

Python

```
connection.recv(1024)
connection.sendall(data)
```

**5.4 处理 Client 发送的数据**

Python

```
message = connection.recv(1024).decode()
result = message.upper()
connection.sendall(result.encode())
```

整个数据转换过程如下：

![Visual diagram](./assets/visual-006-7646828.png)

**5.5 关闭 Connection，而不是关闭 Server**

Python

```
connection.close()
```

这里关闭的只是当前 Client 对应的 Connection Socket。

Welcoming Socket 仍然保持打开。

由于外面有一个 `while True`，Server 会回到 `accept()`，等待下一个 Client。

不过，这个例子是 ****Sequential Server****，一次只能在 Application 中处理一个 Client。实际的 Web Server 通常使用 Multithreading、Multiprocessing 或 Asynchronous I/O 来同时处理多个 Client。

**6. 如何区分多个 TCP Connection？**

你可能会有一个疑问：

如果所有 Client 都连接 Server 的 Port 12000，那么 Server 怎么知道收到的数据属于哪个 Client？

TCP 使用 ****4-Tuple**** 来识别不同的 Connection：

- Source IP Address
- Source Port
- Destination IP Address
- Destination Port

例如：

| Connection | Client IP    | Client Port | Server IP     | Server Port |
| ---------- | ------------ | ----------- | ------------- | ----------- |
| A          | 192.168.1.10 | 50001       | 192.168.1.100 | 12000       |
| B          | 192.168.1.11 | 50002       | 192.168.1.100 | 12000       |
| C          | 192.168.1.10 | 50003       | 192.168.1.100 | 12000       |

即使 Server Port 完全相同，只要整个 4-Tuple 不同，Operating System 就可以区分这些 Connection，并将数据交给正确的 Connection Socket。

因此，****多个 Connection Socket 可以共享相同的 Server Port。****

**7. TCP 提供 Byte Stream，而不是 Message**

这是 TCP 和 UDP 另一个非常重要的区别。

假设 Client 执行：

Python

```
client.sendall(b"hello")
client.sendall(b"world")
```

TCP 并不保证 Server 的两次 `recv()` 分别收到 `hello` 和 `world`。

以下三种接收情况都有可能：

![Visual diagram](./assets/visual-007-7646828.png)

TCP 提供可靠、有序的 Byte Stream，但不保留 Application 的 Message Boundary。

因此，Application Layer Protocol 必须自己定义如何判断一条 Message 是否完整，例如：

- 使用固定长度的 Message。
- 使用 `\n` 等 Delimiter 标记 Message 的结束。
- 在 Message Header 中记录数据长度，例如 HTTP 的 `Content-Length`。

这也是为什么上面的教材式代码适合演示基本 Socket Programming，但实际项目不能假设调用一次 `recv(1024)` 就一定能收到一条完整的 Message。

**8. UDP vs TCP Socket Programming**

| 特征             | UDP                 | TCP                                   |
| ---------------- | ------------------- | ------------------------------------- |
| Socket 类型      | `SOCK_DGRAM`        | `SOCK_STREAM`                         |
| Connection       | 不需要              | 需要                                  |
| Client 建立连接  | 不需要              | `connect()`                           |
| Server 监听      | 不需要 `listen()`   | `listen()`                            |
| Server 接受连接  | 不需要 `accept()`   | `accept()`                            |
| 发送数据         | `sendto()`          | `send()` / `sendall()`                |
| 接收数据         | `recvfrom()`        | `recv()`                              |
| Server Socket    | 通常共享一个 Socket | Welcoming Socket + Connection Sockets |
| 数据形式         | Datagram            | Byte Stream                           |
| Message Boundary | 保留                | 不保留                                |
| 可靠性           | 不保证              | 可靠、有序传输，失败时可能报错        |

**9. 与 Java Backend Development 的关系**

Python 中的这些底层概念，在 Java 中也有对应的实现。

| Python            | Java                                   |
| ----------------- | -------------------------------------- |
| Welcoming Socket  | `ServerSocket`                         |
| Connection Socket | `Socket`                               |
| `accept()`        | `ServerSocket.accept()`                |
| `sendall()`       | `OutputStream.write()`（对应写入操作） |
| `recv()`          | `InputStream.read()`                   |
| `close()`         | `close()`                              |

你之前学习的 Spring Boot 和 Tomcat，底层也涉及这些概念。

![Visual diagram](./assets/visual-008-7646828.png)

当你使用 Spring Boot 开发 REST API 时，不需要手动编写 Socket Programming 的代码，因为 Tomcat 已经帮你处理了大部分底层网络通信工作。

这也是 Framework 和中间软件的价值所在：把底层复杂性封装起来，让 Developer 专注于 Business Logic。

**10. 核心总结**

这一节最需要理解的四个概念：

- TCP 是 Connection-oriented Protocol，必须先建立 Connection。
- Welcoming Socket 负责接受新的 Connection，Connection Socket 负责实际的数据交换。
- TCP Connection 使用 4-Tuple 来区分不同的通信对象。
- TCP 提供可靠、有序的 Byte Stream，而不是独立的 Message。

理解这四点，比记住 Socket Programming 的代码语法更重要。



### 2.6.3 Socket Programming with QUIC

**1. 先回顾 TCP 和 UDP**

前面两节，我们学习了如何通过 Socket API 使用 Transport Layer 提供的服务。

- ****UDP Socket Programming****：直接发送数据，不需要提前建立 Connection，但不保证数据可靠到达。
- ****TCP Socket Programming****：先建立 Connection，然后通过 Connection 可靠、有序地传输数据。
- ****QUIC Socket Programming****：在 UDP 的基础上实现更丰富的 Transport Layer 服务，并通过 QUIC API 提供给 Application 使用。

![Visual diagram](./assets/visual-001.png)

注意，QUIC 并不是绕过 UDP，而是建立在 UDP 之上，为 Application 提供更加完善的服务。

**2. QUIC 如何建立 Connection？**

教材以 Browser 使用 HTTP/3 向 Web Server 请求网页为例。

在 HTTP/2 中，通常需要完成两个 Handshake：

1. TCP Handshake：建立 Connection。
2. TLS Handshake：建立安全通信所需要的 Encryption 和 Authentication 机制。

TLS 是一种提供安全通信的 Protocol，HTTPS 就需要它来保护传输的数据。

但是，这两个 Handshake 通常需要依次进行。

![Image](./assets/visual-002.png)

*简化示意图：QUIC 将 Connection 和 TLS 1.3 的建立过程结合起来，从而减少等待时间。*

QUIC 将 TLS 1.3 Handshake 整合到 QUIC Handshake 中，使 Connection 和 Encryption 的建立可以同时进行。

因此，Client 可以更快地开始发送 Application Data。

**3. UDP 是 Connectionless，为什么 QUIC 却是 Connection-oriented？**

这是本节非常重要的概念。

UDP 本身不会维护 Connection State，但这不代表建立在 UDP 上面的 Protocol 也不能维护 Connection State。

QUIC 自己负责维护这些信息，例如：

- Connection ID
- Encryption Keys
- Stream State
- 已经发送和接收的数据
- 数据是否需要重新发送

![Visual diagram](./assets/visual-003.png)

所以：

- UDP 是 Connectionless。
- QUIC 是 Connection-oriented。
- 两者并不矛盾，因为它们各自负责不同层次的工作。

QUIC Connection 也可以被多个 HTTP Request 重复使用，不需要每次请求都重新建立 Connection。

**4. QUIC Stream 是什么？**

假设 Browser 请求一个网页，而这个网页包含三个 Resource：

- `index.html`
- `style.css`
- `banner.png`

QUIC 可以在同一个 Connection 中建立多个独立的 Stream 来传输这些 Resource。

![Image](./assets/visual-004.png)

*多个独立的 Stream 共享同一个 QUIC Connection，这种机制称为 Stream Multiplexing。*

这里需要区分两个概念：

| 概念          | 作用                              |
| ------------- | --------------------------------- |
| Connection ID | 识别 QUIC Connection              |
| Stream ID     | 识别该 Connection 中的某个 Stream |

Connection 就像一条公路，而 Stream 就像公路上的不同车道。

不同 Stream 的数据可以交错传输，不需要等到整个 HTML 传输完成才开始传输 CSS。

**为什么要使用多个 Stream？**

因为 QUIC 在每个 Stream 内独立提供可靠、有序的数据传输。

假设 HTML 的部分数据丢失，CSS 和 Image 并不会仅仅因为 HTML 的数据丢失而必须等待。

![Visual diagram](./assets/visual-005.png)

这解决了 TCP 层面跨 Stream 的 ****Head-of-Line Blocking（HOL Blocking）**** 问题。

不过，如果一个丢失的 Packet 同时包含多个 Stream 的数据，这些 Stream 都可能受到影响。

**5. Application Developer 如何使用 QUIC API？**

这才是本节 Socket Programming 的核心。

假设你正在开发支持 HTTP/3 的 Web Server，你不需要自己编写：

- Encryption
- Stream Multiplexing
- Packet Loss Detection
- Retransmission
- Congestion Control

因为这些功能已经由 QUIC Library 内部实现。

你只需要通过 QUIC API 操作 Connection 和 Stream。

下面是用于理解流程的 Pseudocode，并非某个具体 Library 的真实 API：

```python
Run
```

```
connection = quic.connect(server_address)

stream = connection.open_stream()

stream.send(http_request)

response = stream.receive()

connection.close()
```

QUIC Library 接收到你的数据之后，会负责后续工作。

![Visual diagram](./assets/visual-006.png)

对于 HTTP/3 Developer 而言，他直接使用的是 QUIC API，而不是 UDP Socket API。

至于底层的 UDP Socket，则由 QUIC Library 管理。

另外，教材用不同 Stream 对应不同 Resource 来帮助理解；实际 HTTP/3 中，每个普通 HTTP Request 及其对应的 Response 通常使用同一个 Bidirectional Stream。

**6. Stream Prioritization**

不同 Resource 对网页的重要程度也不同。

例如，Browser 通常需要尽早获得 HTML，才能知道网页的基本结构以及还需要请求哪些 Resource。

因此，HTTP/3 可以通过 Priority 信息和发送调度机制，优先传输更重要的数据。

![Visual diagram](./assets/visual-007.png)

这里的 Priority 只是一个例子，并不是 HTTP/3 规定所有网页都必须按照这个顺序发送。

**7. TCP、UDP 和 QUIC 对比**

| 特性                   | UDP            | TCP            | QUIC         |
| ---------------------- | -------------- | -------------- | ------------ |
| Connection-oriented    | ❌              | ✅              | ✅            |
| Reliable Data Transfer | ❌              | ✅              | ✅            |
| In-order Delivery      | ❌              | ✅              | ✅ Per Stream |
| 内置 Encryption        | ❌              | ❌              | ✅            |
| Independent Streams    | ❌              | ❌              | ✅            |
| Congestion Control     | ❌              | ✅              | ✅            |
| Developer 使用的接口   | UDP Socket API | TCP Socket API | QUIC API     |

**8. 与实际 Software Development 的关系**

作为 Java Backend Developer，你通常不会直接编写 TCP、UDP 或 QUIC Socket Programming。

例如，当你在 Spring Boot 中编写：

```
@GetMapping("/hello")
public String hello() {
    return "Hello World";
}
```

你只负责 Application Logic。底层的 HTTP Processing 和 Network Communication 由 Web Server 及相关 Library 负责。

这也解释了为什么我们刚开始学习 Web Development 时，完全不了解 Socket Programming，也能够开发网络应用。

****并不是 Socket Programming 不存在，而是它已经被 Library 和 Framework 封装起来了。****

**本节总结**

这节教材最想让你理解的是 ****Abstraction****。

QUIC 利用 UDP 传输数据，但是自己实现 Connection Management、Encryption、Reliable Data Transfer 等功能，再通过 QUIC API 将这些服务提供给 Application。

因此，从 HTTP/3 Developer 的角度来看，QUIC 就是他直接使用的 Transport Protocol，底层如何利用 UDP 完成通信，则属于 QUIC 的内部实现细节。

## 2.7 Summary

这一节是对整个 **Chapter 2: Application Layer** 的总结，同时也为接下来学习 Chapter 3: Transport Layer 做铺垫。

作者主要希望你建立以下几个重要的认知。

### 2.7.1 理解 Network Application 的基本结构

在这一章开始之前，你可能知道如何使用 Browser、Email、YouTube 等应用程序，却不知道这些程序是如何通过 Internet 互相通信的。

现在，我们已经知道，大多数 Network Application 都涉及：

- 运行在不同 End System 上的 Process。
- 用于规定双方如何通信的 Application-layer Protocol。
- 用于发送和接收数据的 Socket。
- 由 Transport Layer 提供的数据传输服务。

例如，当你使用 Browser 访问一个网站：

```
Browser (Client)                Web Server
       │                            │
       │       HTTP Request         │
       ├───────────────────────────►│
       │       HTTP Response        │
       │◄───────────────────────────┤
```

这就是典型的 **Client-Server Architecture**。

我们也学习了不同的 Application-layer Protocol 及其用途：

| Protocol | 主要用途                                  |
| -------- | ----------------------------------------- |
| HTTP     | 获取 Web Resources、发送 API Request      |
| SMTP     | 发送和传递 Email                          |
| IMAP     | 访问和管理 Email                          |
| DNS      | 查询 Domain Name 对应的 IP Address 等信息 |
| DASH     | 根据网络状况进行 Adaptive Video Streaming |

此外，我们还学习了 CDN 如何通过分布在不同地理位置的 Server，更高效地向大量用户提供 Video Content。

### 2.7.2 真正理解什么是 Protocol

在 Chapter 1 中，作者已经介绍过 Protocol 的定义。但当时这个概念可能比较抽象。

经过 Chapter 2 的学习，你应该能够更具体地理解：一个 Protocol 主要规定三个方面。

| 方面           | 以 HTTP 为例                              |
| -------------- | ----------------------------------------- |
| Message Format | Request 和 Response 应该如何组织          |
| Message Order  | Client 发送 Request，Server 返回 Response |
| Actions        | Server 收到 Request 后应该如何处理        |

例如：

```
GET /index.html HTTP/1.1
Host: example.com
```

Server 可能返回：

```
HTTP/1.1 200 OK
Content-Type: text/html
```

Browser 和 Server 的开发者不需要认识彼此，甚至可以使用完全不同的 Programming Language 开发程序。只要双方遵守相同的 Protocol，就能够互相通信。

**Protocol 的核心价值，就是让独立开发的系统能够互相理解和协作。**

这也是整个 Internet 能够运作的重要基础。

### 2.7.3 理解 Application Layer 与 Transport Layer 的关系

这是这一章非常重要的知识点。

Application Layer 负责决定：

> 要发送什么信息，以及双方应该如何理解和处理这些信息。

Transport Layer 负责提供：

> 如何将这些信息从一个 Process 传输到另一个 Process 的服务。

两者通过 Socket API 或其他 Transport API 连接起来。

```
 Application Layer
 ┌──────────────────────────┐
 │ HTTP / SMTP / DNS        │
 └────────────┬─────────────┘
              │
         Transport API
              │
 ┌────────────▼─────────────┐
 │ TCP / UDP / QUIC         │
 └──────────────────────────┘
 Transport Layer
```

这也是为什么我们在 Section 2.6 学习 Socket Programming。

通过 Socket Programming，我们能够理解 Application 如何真正使用 Transport Layer 提供的服务。

例如，你之前学习的 Spring Boot：

```
你的 Controller
       ↓
Spring MVC
       ↓
Tomcat
       ↓
Socket API
       ↓
TCP
```

虽然平时开发 Java Backend 时，你很少需要直接进行 Socket Programming，但是底层的 Server 和 Library 已经替你完成了这些工作。

原本看起来像 Black Box 的网络通信，现在已经可以逐渐理解它的内部结构了。

### 2.7.4 我们知道了 Transport Layer 提供什么，但还不知道它如何实现

这是作者在这一节特别强调的地方。

在 Chapter 2 中，我们已经学习了 TCP、UDP 和 QUIC 提供的服务。

例如，我们知道 TCP：

- 提供 Reliable Data Transfer。
- 保证数据按照顺序交付。
- 是 Connection-oriented 的。
- 提供 Flow Control 和 Congestion Control。

但是，我们还没有真正回答：

- TCP 如何知道数据丢失了？
- TCP 如何保证数据按照顺序到达？
- TCP 如何重新发送丢失的数据？
- TCP 如何避免发送速度超过 Receiver 的处理能力？
- TCP 如何判断 Network 是否发生 Congestion？

这些问题正是 **Chapter 3: Transport Layer** 将要解决的。

| Chapter 2                      | Chapter 3                          |
| ------------------------------ | ---------------------------------- |
| Transport Layer 提供什么服务？ | Transport Layer 如何实现这些服务？ |
| 如何使用 TCP 和 UDP？          | TCP 和 UDP 内部如何工作？          |
| Application Developer 的视角   | Transport Protocol 的设计者视角    |

### 2.7.5 为什么这本书叫 Top-Down Approach？

到这里，你应该也能更加理解这本书的教学顺序。

```
Application Layer    ← Chapter 2，已完成
        ↓
Transport Layer      ← Chapter 3，接下来学习
        ↓
Network Layer
        ↓
Link Layer
        ↓
Physical Layer
```

作者先让我们理解自己熟悉的 Application，再逐层深入，研究底层是如何支持这些 Application 的。

这种学习方式的好处是，当你学习底层机制时，你已经知道它们存在的目的，以及它们试图解决什么问题。

------

### 2.7.6 核心总结

如果整个 Chapter 2 只记住一句话，我希望你记住：

**Network Application 通过 Application-layer Protocol 规定通信规则，并通过 Transport API 使用 Transport Layer 提供的服务，实现不同 End System 上的 Process 之间的通信。**

接下来，我们将深入这个原本被当作 Black Box 使用的 Transport Layer，学习它究竟是如何工作的。



## 2.8 Paul Mockapetris：一个改变 Internet 的人

今天，你打开 Chrome，在地址栏输入 `google.com`，几乎瞬间就能进入 Google。

但你有没有想过，计算机是怎么知道 `google.com` 对应哪一台服务器的？又是谁发明了这个机制？

这个人就是 Paul Mockapetris，**DNS（Domain Name System）的发明者**，同时也是 SMTP 的第一个 implementation 的编写者。

有趣的是，他最初甚至不是学 Computer Science 的。

### 2.8.1 故事从一名 Physics 学生开始

Paul 高中时参加了 MIT 的一个暑期 programming 课程，在那里第一次接触 Computer。

后来，他进入 MIT 主修 Physics。但由于需要赚钱维持生活，他找了一份初级 programming 工作，成为 Nicholas Negroponte 创立的 Architecture Machine Group 的第一名员工。

当时的 Computer 非常昂贵，研究团队只有几台别人捐赠的 minicomputer，以及一个昂贵的 hard disk。

他们面临一个问题：

**既然买不起更多硬件，能不能让几台 Computer 共享同一批资源？**

于是，他们把几台 Computer 连接起来，让它们共享 hard disk、I/O devices 和 File System，并开发了一个叫 MagicOS 的 Operating System。

原本只是为了节省资源，解决工作中的实际问题，没想到他们做出来的东西竟然属于当时非常前沿的 Computing Research。

Paul 后来也参与过 Virtual Machine 的研究，以及火箭飞行控制程序的开发。

最终，在导师的鼓励下，他决定离开 Physics，正式走向 Computer Science。

### 2.8.2 在 Cloud Computing 出现之前，他们已经在做类似的事情

Paul 后来前往 UC Irvine 攻读 PhD，加入 Dave Farber 领导的 Distributed Computing System（DCS）项目。

他们通过 ring LAN 将多台 Computer 连接起来，让不同 Computer 上的 process 通过发送 message 来相互协作。

```
Computer A ───── Computer B
     │                │
Computer D ───── Computer C
```

用今天的眼光来看，这已经具有 Distributed Computing 的基本思想。

一台 Computer 不需要独立完成所有工作，多台 Computer 可以共同合作。

当然，这还不是现代意义上的 Cloud Computing，但已经具备了一些相似的思想。

这段经历非常重要，因为它让 Paul 学会了：

- 如何设计 Distributed System
- 如何让不同 Computer 相互合作
- 如何通过 name 找到不同的 process
- 如何实现 Loose Coupling，让系统中的各个部分不必过度依赖彼此

这些经验，后来都成为他设计 DNS 的基础。

### 2.8.3 一个越来越难管理的文件

1982 年，Paul 完成 PhD，正式加入 USC Information Sciences Institute（ISI）。

当时，他主要研究 Email 和 TCP Performance，但他对这些工作并不是特别满意。

有一天，他的老板 Jon Postel 建议他研究一个正在变得越来越严重的问题：**如何管理 Network 中的命名？**

当时还没有 DNS。

早期 Internet 使用一个叫 `HOSTS.TXT` 的文件记录 Hostname 和 IP Address 之间的关系。

例如：

```
computer-a    192.0.2.1
computer-b    192.0.2.2
computer-c    192.0.2.3
```

这个文件由 SRI 集中维护，其他 Computer 获取这个文件，就可以知道不同 Hostname 对应的 IP Address。

在 Internet 只有少量 Computer 的时候，这种方式完全可以正常工作。

但随着 Internet 不断扩大，问题出现了。

- 每当有新的 Host 加入，就需要更新文件。
- 不同 Computer 需要不断获取最新版本。
- 越来越多的 Hostname 需要协调和管理。
- 所有组织都依赖一个中央管理者。

**这种设计无法很好地 Scale。**

Paul 接到的任务，就是寻找一种能够解决这个问题的设计。

### 2.8.4 DNS 的诞生

Paul 并不只是想把 `HOSTS.TXT` 换成另一个 Database。

他想建立的是一个能够随着 Internet 一起成长的系统。

于是，他结合之前开发 MagicOS 和 DCS 的经验，以及其他研究人员的建议，设计了 DNS。

他的核心思想是：**不要让一个组织管理整个 Internet 的名字，而是把管理责任分配给不同的组织。**

例如：

```
                 Root
               /      \
            .com      .edu
           /    \        \
     google.com  amazon.com  mit.edu
```

Google 可以管理自己的 Domain。

Amazon 可以管理自己的 Domain。

MIT 也可以管理自己的 Domain。

虽然背后由不同组织分别管理，但对于用户而言，它看起来仍然是一个统一的系统。

这就是 DNS 的重要设计思想之一：**Distributed Database + Hierarchical Namespace**。

Paul 还刻意把 DNS 设计得具有 Extensibility。

它不只是用来寻找 IP Address，还可以支持其他类型的信息，例如 Email Routing 所需要的 MX Record。

另外，通过设置多个 Redundant DNS Servers，即使其中一个 Server 出现问题，系统也有机会继续正常运行。

1983 年，最早的 DNS RFC 正式发布。

### 2.8.5 发明一个技术容易，让全世界使用它才困难

但写完 specification，并不代表大家就会使用 DNS。

当时有很多人对 DNS 持怀疑态度，因为原来的 `HOSTS.TXT` 已经能够工作。

为了推动 DNS 的普及，Paul 编写了第一个 DNS implementation，叫作 **Jeeves**，用于早期的 Root DNS Servers。

UC Berkeley 随后开发了 BIND，让 DNS 能够在 UNIX 系统上运行。Jon Postel 也制定了从 `HOSTS.TXT` 迁移到 DNS 的计划。

迁移过程中，他们甚至需要重新思考 Email 的运行方式。

假设 Email Server 暂时无法通过 DNS 找到收件人的 Mail Server，应该怎么办？

总不能直接丢掉 Email 吧？

因此，Email Server 需要先把 Email 保存在 Queue 中，等 DNS 恢复后再尝试发送。

你会发现，**一个基础 Infrastructure 的改变，可能会影响许多建立在它上面的 Application。**

DNS 最终成功，并不只是因为 Paul 的设计优秀，也是因为整个 Internet Community 共同推动了它。

### 2.8.6 DNS 的发展超出了他的想象

Paul 最初有一个理想：未来每个人都可以拥有自己的 Domain Name，就像拥有自己的 Digital Identity 一样。

但随着 Internet 从研究机构扩展到大学、企业，再扩展到全世界，Domain Name 逐渐成为一种商业资源。

Domain Name Registration 开始收费，大型科技公司和政府也开始影响 DNS 的发展方向。

多年后，Paul 重新投入 DNS 研究，这一次关注的是 Cybersecurity。

例如，当用户尝试访问一个已知的 Malicious Domain 时，DNS Server 可以阻止该 Domain 的正常解析，从而保护用户。

但同样的技术，也可能被用于 Internet Censorship。

这让他意识到，一个技术问题发展到最后，往往也会成为商业、社会和政治问题。

### 2.8.7 他给学生的建议

Interview 的最后，Paul 分享了几条人生经验。

**第一，永远保持探索。**

不要只学习自己专业范围内的东西。

**第二，很多机会出现在不同学科的交叉点。**

例如 Biology + Computing。Computer Science 的价值，很多时候体现在它能够解决其他领域的问题。

**第三，不要盲目相信 Conventional Wisdom。**

曾经很多人认为 Cable TV 的环境噪声太大，不适合传输 Data。但 Paul 相信硬件性能的提升和 Digital Signal Processing 能够解决这个问题，因此选择参与相关创业项目。

**第四，也是他认为最重要的一点：寻找优秀的 Mentors。**

能够启发你的导师，有时候比单纯学习某项技术更加重要。

------

### 2.8.8 我认为这个故事最值得你学习的地方

Paul 并不是先学习 DNS，然后发明 DNS 的。

他的知识积累过程是这样的：

```
Programming
     ↓
Operating System
     ↓
Resource Sharing
     ↓
Distributed Computing
     ↓
理解 Internet 面临的问题
     ↓
设计 DNS
```

这其实与你现在学习 Computer Networking 的方式非常契合。

作为未来的 Java Backend Developer，你当然可以不理解 DNS、TCP 和 Socket Programming，就使用 Spring Boot 开发 Application。

但当你理解这些底层机制之后，你获得的不仅是使用 Framework 的能力，更是**理解系统为什么这样设计，以及当现有设计无法解决问题时，如何设计新的解决方案的能力。**

这正是 Paul Mockapetris 的故事所体现的 Engineering Mindset。

*以上根据教材第 155–157 页的 Interview 进行故事化讲解，其中的示例是为了帮助理解而补充的。*
