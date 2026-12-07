# **Chapter 2 — Application Layer**

## Chapter Overview

这一部分主要介绍为什么 Network Application 如此重要、为什么作者选择从 Application Layer 开始讲解 Computer Networking，以及整个 Chapter 2 将会学习什么。

### **1. 为什么我们需要 Computer Network？**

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

### **2. Network Applications 的发展**

作者介绍了不同时代出现的 Network Applications，以说明 Internet 的发展是由各种有用的 Application 推动的。

<img src="./assets/CleanShot%202026-12-05%20at%206.46.38%20PM@2x.png" alt="CleanShot 2026-12-05 at 6.46.38 PM@2x" style="zoom:50%;" />

作者还提到了一个词：**Killer Application**。

它指的是一个非常有吸引力、非常有用，甚至能够推动某项技术被广泛采用的 Application。例如，1990s 的 World Wide Web 就是 Internet 的 Killer Application。

作者并不是要求你记住这些历史，而是希望你理解：Network Applications 不断创新，是推动 Internet 发展的重要动力。

### **3. 为什么从 Application Layer 开始学习？**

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

### **4. Chapter 2 将会学习什么？**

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

### **5. What is the author trying to say?**

作者主要想传达三个思想：

- **Purpose：** Computer Network 的最终目的是支持 Network Applications。
- **Motivation：** 有用的 Network Applications 是推动 Internet 成功与发展的重要原因。
- **Learning Approach：** 从熟悉的 Application Layer 开始学习，更容易理解底层 Network Protocols 的设计目的。

你只需要记住：

**Network Applications are the reason why computer networks exist.**

## **2.1 Principles of Network Applications**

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

### **2.1.1 Network Application Architectures**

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

### **2.1.2 Processes Communicating**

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

### **2.1.3 Transport Services Available to Applications**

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

### **2.1.4 Transport Services Provided by the Internet**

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

### **2.1.5 Application-Layer Protocols**

## **1. 这一节在讲什么？**

在之前的章节中，我们已经了解到：

- 不同 End Systems 上的 Processes 可以通过网络互相通信。
- Processes 通过 Socket 发送和接收 Messages。
- TCP 和 UDP 等 Transport-Layer Protocols 为 Applications 提供数据传输服务。

但是，即使两个 Processes 能够互相发送数据，还有一个重要的问题：

**它们如何理解彼此发送的数据？**

例如，一个 Browser 向 Web Server 发送数据，Web Server 怎么知道 Browser 是想获取网页、提交表单，还是删除某个资源？

这就是 Application-Layer Protocol 要解决的问题。

## **2. What is an Application-Layer Protocol?**

**Application-Layer Protocol 是一套规则，定义了运行在不同 End Systems 上的 Application Processes 如何交换 Messages。**

你可以把它理解为两个 Applications 之间共同遵守的沟通规则。

<img src="./assets/CleanShot%202026-12-06%20at%205.56.17%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.56.17 PM@2x" style="zoom:50%;" />

例如，Browser 和 Web Server 都遵守 HTTP，因此即使它们由不同的公司、使用不同的 Programming Languages 开发，也能够互相通信。

## **3. Application-Layer Protocol 定义什么？**

这是这一节最重要的内容。作者指出，Application-Layer Protocol 主要定义四个方面。

### **3.1 Types of Messages**

定义双方可以交换哪些类型的 Messages。

以 HTTP 为例：

| Message Type     | 作用                      |
| ---------------- | ------------------------- |
| Request Message  | Client 向 Server 发出请求 |
| Response Message | Server 向 Client 返回结果 |

### **3.2 Syntax**

Syntax 指的是 Message 的结构和格式，包括有哪些 Fields，以及这些 Fields 如何分隔。

例如，一个 HTTP/1.1 Request：

```
GET /index.html HTTP/1.1
Host: example.com
```

HTTP 规定了这些信息应该按照什么格式排列，而不是让 Developer 随意编写。

### **3.3 Semantics**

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

### **3.4 Rules for Sending and Responding**

定义 Process 应该在什么时候、以什么方式发送 Messages，以及收到 Messages 后应该如何回应。

例如，Client 发送 HTTP Request，Server 处理 Request 后返回 HTTP Response。如果找不到请求的资源，Server 可以返回 `404 Not Found`。

因此，Protocol 不仅仅规定数据格式，也规定双方的通信行为。

## **4. Public Protocols vs Proprietary Protocols**

作者接下来介绍了两类 Application-Layer Protocols。

|           | Public Protocol          | Proprietary Protocol             |
| --------- | ------------------------ | -------------------------------- |
| 规则      | 公开                     | 由组织自行制定，可能不公开       |
| Developer | 可以参考公开规范进行开发 | 通常需要获得相关规范才能实现兼容 |
| 书中例子  | HTTP                     | Zoom 使用的部分 Protocols        |

### **什么是 RFC？**

RFC（Request for Comments）是一系列公开的技术文档，其中一些用于定义 Internet Protocols 的规范。

例如，HTTP 的规范通过 RFC 公开。

这意味着 Google 不需要知道 Apache Web Server 的内部代码，也能够开发一个与其通信的 Browser，只要双方都遵守兼容的 HTTP 规范即可。

这种不同系统能够互相协作的能力，称为 **Interoperability**。

## **5. Network Application vs Application-Layer Protocol**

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

## **6. Application-Layer Protocol vs Transport-Layer Protocol**

为了连接之前章节的知识，可以进一步理解两者的关系。

<img src="./assets/CleanShot%202026-12-06%20at%205.57.00%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.57.00 PM@2x" style="zoom:50%;" />

|          | Application-Layer Protocol           | Transport-Layer Protocol      |
| -------- | ------------------------------------ | ----------------------------- |
| 例子     | HTTP、SMTP、DNS                      | TCP、UDP                      |
| 关注点   | Applications 如何交换和理解 Messages | 如何在 Processes 之间传输数据 |
| 主要责任 | 定义 Message 的格式、含义和通信行为  | 提供数据传输服务              |

简单来说，HTTP 负责定义双方**怎么沟通、沟通的内容是什么意思**，而 TCP 负责提供可靠的数据传输服务。

这里使用 HTTP/1.1 和 TCP 作为辅助理解的例子，具体实现会在后面的章节介绍。

## **7. What is the author trying to say?**

作者想让你明白，能够传输数据并不代表两个 Applications 就能够有效地沟通。

Transport Layer 提供了数据传输的能力，但是 Applications 仍然需要共同遵守一套规则，才能正确理解彼此发送的 Messages，并执行相应的操作。

这套规则就是 Application-Layer Protocol。

## **8. What should you remember?**

- **Application-Layer Protocol** 定义不同 End Systems 上的 Application Processes 如何交换 Messages。
- 它定义四个方面：Message Types、Syntax、Semantics、Rules for Sending and Responding。
- Application-Layer Protocol 可以是 Public 或 Proprietary。
- Public Protocol 使不同 Developer 开发的软件能够实现 Interoperability。
- Application-Layer Protocol 只是 Network Application 的一个组成部分，而不是整个 Application。

**一句话总结：**

Application-Layer Protocol defines how application processes communicate with each other, including what messages they exchange, how the messages are structured, what they mean, and when they are sent.