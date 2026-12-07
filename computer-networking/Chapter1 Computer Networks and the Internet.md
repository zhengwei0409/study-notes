---
typora-copy-images-to: "./assets"
---

# Chapter 1: Computer Networks and the Internet

## 1.1 What Is the Internet?

There are a couple of ways to answer this question. One way is to describe the nuts and bolts of the Internet, that is, the basic hardware and software components that make up the Internet. The other way is to describe the Internet in terms of a networking infrastructure that provides services to distributed applications.

### **1.1.1 A Nuts-and-Bolts Description**

**1. 什么是 A Nuts-and-Bolts Description？**

**Nuts and Bolts** 原本指螺母和螺栓，但在英文中，它也是一种常见的表达方式，代表一个系统的基本组成部分和实际运作细节。

<img src="https://themechanicalengineering.com/wp-content/uploads/2021/06/Difference-between-Nuts-and-Bolts.jpg" alt="Difference Between Nuts and Bolts Explained in detail [Notes & PDF]" style="zoom:50%;" />

因此，这一节主要回答三个问题：

- Internet 是由什么组成的？
- 这些组成部分如何连接起来？
- Data 如何从一台设备传输到另一台设备？

作者从 Hardware 和 Software 的角度介绍 Internet，而不是从用户使用 Internet 的角度介绍。

**2. Internet 是什么？**

**Internet 是一个连接全球数十亿台 Computing Devices 的巨大 Computer Network。**

但是，Internet 并不是一个由单一公司建立和管理的 Network，而是由许多不同的 Network 互相连接而形成的。

因此，我们也可以称 Internet 为 **A Network of Networks**。

![家庭、校园与服务商网络互连形成 Internet](./assets/redrawn/internet-network-of-networks.png)

**3. Hosts / End Systems**

所有连接到 Internet、作为通信起点或终点的 Computing Devices，都可以称为 **Host** 或 **End System**。

<img src="./assets/redrawn/host-examples.png" alt="Host 或 End System 的六种设备例子" style="zoom:50%;" />

为什么叫 End System？

因为它们通常是 Network Communication 的起点或终点。

例如，当你使用 Laptop 访问一个 Website：

- 你的 Laptop 是发送 Request 的 End System。
- Website 的 Server 是接收 Request 的 End System。

**Host = End System**，在这本书中，这两个术语可以互换使用。

**4. Communication Links**

End Systems 需要通过某种方式连接起来，才能传输 Data。

**Communication Link 是连接 Network Devices 并允许 Data 在它们之间传输的通道。**

不同的 Communication Links 可以使用不同的 Physical Media。

| Physical Media | 如何传输 Data           |
| -------------- | ----------------------- |
| Copper Wire    | 电信号                  |
| Coaxial Cable  | 电信号                  |
| Optical Fiber  | 光信号                  |
| Radio Spectrum | 无线电波，例如 WiFi、5G |

**Transmission Rate**

不同的 Communication Links 拥有不同的 Transmission Rate。

**Transmission Rate 指一个 Communication Link 每秒能够传输多少 bits。**

通常使用 bits per second（bps）表示。

例如，100 Mbps 表示该 Link 每秒能够传输 100 million bits。

**5. Packets**

假设你想通过 Internet 发送一张照片。

你的设备通常不会直接将整张照片作为一个巨大单位发送出去，而是将 Data 分成多个较小的部分，并为每个部分添加 Header。

这些小单位称为 **Packets**。

![Packet 包含 Header 和实际数据 Payload](./assets/redrawn/packet-header-and-payload.png)

Header 包含帮助 Network 传输和处理 Packet 的额外信息，例如目的地地址。

当这些 Packets 到达 Destination End System 后，接收方可以将它们重新组合成原本的 Data。

这个过程可以简单理解为：

**Segmentation → Transmission → Reassembly**

**6. Packet Switches**

现在有了 Packets，也有了 Communication Links。

但是，Internet 中存在大量不同的 Communication Links，那么一个 Packet 应该往哪个方向走？

这就是 Packet Switch 的作用。

**Packet Switch 是一种接收 Packet，并将其转发到适当的 Outgoing Communication Link 的 Network Device。**

![Packet Switch 从输入 Link 接收数据并选择一个输出 Link](./assets/redrawn/packet-switch-outgoing-link.png)

Internet 中最主要的两种 Packet Switches：

<img src="./assets/redrawn/router-vs-link-layer-switch.png" alt="Router 连接不同网络，Link-Layer Switch 通常连接同一 LAN 的设备" style="zoom:50%;" />

**什么是 Route / Path？**

一个 Packet 从发送方到接收方所经过的一系列 Communication Links 和 Packet Switches，称为 **Route 或 Path**。

<img src="./assets/redrawn/source-to-destination-route.png" alt="从 Source 经两台 Router 到 Destination 的 Route" style="zoom:67%;" />

| Computer Network   | Transportation Network |
| ------------------ | ---------------------- |
| End System         | 工厂或仓库             |
| Data               | 货物                   |
| Packet             | 装载货物的卡车         |
| Communication Link | 道路                   |
| Packet Switch      | 交通路口               |
| Route / Path       | 行驶路线               |

**7. ISP (Internet Service Provider)**

你的电脑并不是直接连接到世界上所有的 Servers。

你需要通过 ISP 来访问 Internet。

**ISP 是提供 Internet Access 的服务提供者。**

例如，Malaysia 的 Unifi、Maxis 和 TIME。

每个 ISP 本身都拥有或运营由 Routers、Packet Switches 和 Communication Links 等组成的 Network。

但是，如果每个 ISP 的 Network 都是独立的，那么使用 Unifi 的用户就无法与使用其他 ISP 的用户通信。

因此，**不同 ISP 的 Networks 也必须互相连接。**

<img src="./assets/redrawn/interconnected-isp-networks.png" alt="不同 ISP 互连后，两个独立网络中的用户可以交换数据" style="zoom:67%;" />

每个 ISP 可以独立管理自己的 Network，但它们通过互相连接以及遵守共同的 Protocols，使全球设备能够互相通信。

这就是为什么 Internet 被称为 **A Network of Networks**。

**8. Protocols**

即使所有 Devices 都已经连接起来，它们仍然需要遵守共同的通信规则，才能理解彼此发送的 Data。

**Protocol 是控制 Devices 如何发送、接收和处理信息的一套规则。**

就像两个人需要使用彼此能够理解的语言才能沟通一样。

Internet 中常见的 Protocols：

| Protocol                             | 主要作用                                       |
| ------------------------------------ | ---------------------------------------------- |
| IP (Internet Protocol)               | 定义 IP Packet 的格式，并支持跨 Network 的传输 |
| TCP (Transmission Control Protocol)  | 提供可靠、有序的 Data Transmission             |
| HTTP (Hypertext Transfer Protocol)   | 用于 Web Client 和 Web Server 之间的通信       |
| SMTP (Simple Mail Transfer Protocol) | 用于发送 Email                                 |

Internet 的主要 Protocols 统称为 **TCP/IP**。

**9. Internet Standards**

不同公司可以生产不同的 Devices，也可以开发不同的 Networking Software。

但是，为什么 Apple 的设备可以与 Microsoft 的设备通信？

因为它们遵守共同的 Standards。

| Term                                   | 含义                                                         |
| -------------------------------------- | ------------------------------------------------------------ |
| IETF (Internet Engineering Task Force) | 负责制定 Internet Standards 的组织                           |
| RFC (Request for Comments)             | 记录 Protocol 和其他 Internet 技术规范的文件，并非每份 RFC 都是正式 Standard |
| IEEE                                   | 制定包括 Ethernet、WiFi 在内的技术 Standards 的组织          |

这些 Standards 让不同公司开发的 Hardware 和 Software 能够互相协作，这种能力称为 **Interoperability**。

**10. 完整例子：访问一个 Website**

假设你在家使用 Laptop 访问一个 Website。

<img src="./assets/redrawn/website-request-path.png" alt="Browser 的请求经 Home Router、ISP 与其他网络到达 Web Server" style="zoom:60%;" />

整个通信过程中的 Devices 都需要遵守相应的 Protocols。

### **1.1.2 A Services Description**

在上一节 **1.1.1 A Nuts-and-Bolts Description**，我们从 Internet 的组成结构来理解 Internet，例如 Router、Packet Switch、Communication Link、End System 等。

这一节则从另一个角度理解 Internet：

**Internet 是一个为 Application 提供 Communication Services 的 Infrastructure。**

也就是说，这一节关注的不是 Internet 由什么组成，而是 Internet 能够为 Application 做什么。

**1. Internet as an Infrastructure**

首先，什么是 Infrastructure？

Infrastructure 是指支撑其他系统或活动运行的基础设施。

例如，道路、桥梁和高速公路组成了 Transportation Infrastructure，让人们能够从一个地方移动到另一个地方。

类似地，Internet 由 Router、Communication Link 等组成，为 Application 提供传输 Data 的能力。

<img src="./assets/redrawn/transport-vs-internet-infrastructure.png" alt="交通基础设施运送旅客或货物，Internet 基础设施运送数据" style="zoom:50%;" />

例如，WhatsApp、YouTube、Google Chrome 都可以利用 Internet 来发送和接收 Data，而不需要自己建立一套全球 Network。

**2. 什么是 Distributed Application？**

**Distributed Application 是指涉及多个 End System，并且这些 End System 之间需要交换 Data 的 Application。**

你的手机运行 YouTube App，而 YouTube Server 运行 Server Program。两个 Program 通过 Internet 交换 Data。

这里需要注意：

| Component               | Responsibility                       |
| ----------------------- | ------------------------------------ |
| End System              | 运行 Application Program             |
| Router / Packet Switch  | 转发 Packet                          |
| Internet Infrastructure | 支持不同 End System 之间的 Data 传输 |

Router 不负责运行 YouTube Application 的业务逻辑，它主要负责将 Packet 转发至目的地。

这也是为什么书中强调 Internet Application 运行在 End System，而不是 Network Core 中的 Packet Switch。

**3. 什么是 Socket Interface？**

假设你想使用 Java 开发一个 Chat Application。

你已经编写了两个 Program，分别运行在 Computer A 和 Computer B。

现在的问题是：

**Computer A 上的 Program 应该如何要求 Internet 将 Data 发送给 Computer B 上的 Program？**

答案就是 **Socket Interface**。

Socket Interface 是 Application Program 用来请求 Network Communication 的 Interface。它定义了 Program 应该如何使用 Internet 提供的 Communication Services。

![程序通过 Socket Interface 使用 Internet 传输服务](./assets/redrawn/socket-interface-between-applications.png)

通过 Socket Interface，Developer 不需要亲自控制每一个 Router，也不需要决定 Data 应该经过哪些 Communication Link。

Program 通过 Socket Interface 请求发送 Data，底层 Network System 负责执行传输。

**书中的例子：Postal Service**

假设 Alice 想寄一封信给 Bob。

Alice 不能直接把信丢出窗外，然后期待邮局自动将信送给 Bob。

她必须遵守邮局的规定，例如填写地址、使用信封、贴上邮票，再将信放入邮箱。

![Alice 通过邮箱和邮政服务把信交给 Bob](./assets/redrawn/postal-service-analogy.png)

| Postal Service        | Computer Networking     |
| --------------------- | ----------------------- |
| Alice                 | Sending Program         |
| Bob                   | Receiving Program       |
| Letter                | Data                    |
| 寄信的规定            | Socket Interface        |
| Postal Infrastructure | Internet Infrastructure |

Socket Interface 就类似于寄信时必须遵循的规则，让 Application 知道如何使用 Internet 传输 Data。

**4. Internet 提供不同的 Services**

邮局可以提供不同的 Services，例如普通邮寄、Express Delivery 和签收确认。

类似地，Internet 也为 Application 提供不同的 Communication Services。Developer 可以根据 Application 的需求进行选择。

| Service | 特点                                                         |
| ------- | ------------------------------------------------------------ |
| TCP     | 提供 Reliable Data Transfer，确保 Data 可靠且按顺序交付，或者报告连接失败 |
| UDP     | 不保证 Data 一定到达，也不保证到达顺序，机制更加简单         |

例如，File Transfer 通常需要可靠地传输所有 Data，而实时 Online Gaming 的部分 Data 即使丢失，也不一定需要重新发送。

TCP 和 UDP 的具体工作原理将在后续章节详细学习，目前只需要理解 Internet 提供不同的 Communication Services。

**5. Summary**

这一节的重点是让你从两个不同的角度理解 Internet。

|          | Nuts-and-Bolts Description         | Services Description                                         |
| -------- | ---------------------------------- | ------------------------------------------------------------ |
| 关注点   | Internet 由什么组成？              | Internet 能提供什么？                                        |
| 角度     | Hardware & Software                | Application Developer                                        |
| 核心概念 | Router、Packet、Communication Link | Distributed Application、Socket Interface、Communication Services |

**一句话总结：**

Internet 是一个为 Distributed Application 提供 Communication Services 的 Infrastructure，而 Application Program 可以通过 Socket Interface 使用这些 Services，实现不同 End System 之间的 Data 交换。

### **1.1.3 What Is a Protocol?**

**1. 什么是 Protocol？**

**Protocol 是一套预先定义好的规则，用来规定两个或多个 entities 应该如何进行 communication。**

在 Computer Networking 中，仅仅把两台 computer 连接起来是不够的。它们还必须知道：

- 应该发送什么样的 Message？
- 应该以什么顺序发送 Message？
- 收到 Message 后应该做什么？
- 如果对方没有回应，应该怎么办？

这些规则就是 Protocol。

**2. Human Protocol**

其实，我们人类每天都在使用 Protocol，只是平时没有意识到。

**Example 1：向陌生人询问时间**

假设你想向一个陌生人询问现在几点。

![Figure 1.2. A human protocol and a computer network protocol](./assets/textbook/figure-1-2-protocols.png)

整个 Communication 遵循着一套规则：

1. 你先说 Hi。
2. 对方回应 Hi，表示愿意与你交流。
3. 你询问时间。
4. 对方告诉你时间。

但是，如果对方有不同的回应，你也会采取不同的 Action。

| 对方的 Response       | 你的 Action        |
| --------------------- | ------------------ |
| Hi!                   | 继续询问时间       |
| Don't bother me!      | 停止交流           |
| I don't speak English | 尝试其他语言或放弃 |
| No response           | 等待一段时间后放弃 |

这里的 Message、Message 的顺序以及对应的 Action，共同组成了一个 Human Protocol。

**Example 2：在课堂上提问**

课本还举了一个例子：

老师询问有没有问题，你举手，老师允许你发言，你才开始提问，最后老师回答你的问题。

这也是一种 Human Protocol，因为大家都遵循一套共同理解的交流规则。

**3. Network Protocol**

Network Protocol 和 Human Protocol 的概念基本相同。

唯一主要的区别是，进行 Communication 的不再是人类，而是设备中的 Hardware 或 Software components，例如 Computer、Smartphone、Router 中负责 Communication 的 components。

**Example：Browser 向 Web Server 请求网页**

假设你在 Chrome 输入一个 URL，并按下 Enter。

| Step | 发生的事情                                     |
| ---- | ---------------------------------------------- |
| 1    | Client 向 Server 请求建立 TCP Connection。     |
| 2    | Server 回应 Client，双方完成 Connection 建立。 |
| 3    | Client 发送 HTTP GET Request，请求指定的网页。 |
| 4    | Server 返回 HTTP Response，包含网页内容。      |

Client 和 Server 并不需要临时决定如何交流，因为 TCP 和 HTTP 已经定义好了相关规则。

**4. Protocol 定义了什么？**

这是整个 Section 最重要的知识点。

根据课本的正式定义，Protocol 主要规定三个方面：

<img src="./assets/redrawn/protocol-rules.png" alt="Protocol 定义 Message Format、交换顺序和收到事件后的动作" style="zoom:67%;" />

**5. Protocol 是 Software 吗？**

为了避免之后学习时产生混淆，需要区分这两个概念。

**Protocol 本身是一套规则，而不是 Software。**

Software 或 Hardware 可以实现（Implement）这些规则。

例如：

| 名称          | 是什么                            |
| ------------- | --------------------------------- |
| HTTP          | Protocol                          |
| TCP           | Protocol                          |
| Chrome        | 实现 HTTP 的 Software             |
| Apache Tomcat | 实现 HTTP 等 Protocol 的 Software |

Chrome 和 Tomcat 是由不同的人开发的 Software，但是由于它们遵循相同的 HTTP Protocol，因此能够互相 Communication。

**6. 为什么 Internet 有这么多 Protocol？**

因为不同的 Communication Task 需要不同的规则。

| Protocol           | 主要用途                                  |
| ------------------ | ----------------------------------------- |
| HTTP               | 交换 Web Resources                        |
| TCP                | 提供可靠、有序的 Data Transfer            |
| IP                 | 将 Packet 传送至目的地                    |
| DNS                | 查询 Domain Name 对应的 IP Address        |
| SMTP               | 发送 Email                                |
| WiFi (IEEE 802.11) | 规定无线 Network Communication 的相关规则 |

这些 Protocol 并不是互相替代的，而是可以共同合作，完成不同的 Communication Task。

**Summary**

**Protocol = Format + Order + Actions**

Protocol 是一套 Communication Rules，规定：

- **Format：** Message 长什么样子。
- **Order：** Message 按什么顺序交换。
- **Actions：** 发生某个 Event 时应该做什么。

进行 Communication 的双方必须遵循兼容的 Protocol，才能正确理解彼此的 Message 并完成任务。

整本 *Computer Networking: A Top-Down Approach* 的核心，其实就是学习各种 Network Protocol，理解它们解决什么问题、为什么需要它们，以及它们如何运作。

## **1.2 The Network Edge**

这一节开始深入介绍 Internet 的组成部分。作者首先从我们日常生活中最熟悉的设备开始讲解，例如 Computer、Smartphone 和 Server，然后才进入 Internet 内部的运作机制。

以下是书本第 9–10 页的内容，包括 **Data Centers and Cloud Computing**，不涉及 1.2.1 Access Networks。

**1. 什么是 Network Edge？**

我们可以把 Internet 的整体结构简单地分成两个部分：

![Network Edge 产生和接收数据，Network Core 在网络间转发数据](./assets/redrawn/network-edge-vs-core.png)

| 部分             | 主要作用                |
| ---------------- | ----------------------- |
| **Network Edge** | 产生、接收和使用 Data   |
| **Network Core** | 在不同设备之间传输 Data |

例如，当你使用 Laptop 访问一个 Website：

- 你的 Laptop 属于 Network Edge。
- 提供 Website 的 Server 也属于 Network Edge。
- 中间负责转发 Packets 的 Routers 和 Communication Links 构成 Network Core 的主要部分。

这里的 **Edge** 指的是网络结构上的位置，而不是地理位置。

**2. 什么是 End System？**

连接到 Internet、作为网络通信起点或终点的设备，被称为 **End System**。

**为什么叫 End System？**

因为它们位于一次网络通信的两端。

![End System A 经网络把数据传给 End System B](./assets/redrawn/end-system-interaction.png)

**3. 什么是 Host？**

**Host 和 End System 在这本书中是同一个概念。**

为什么叫 Host？

因为这些设备会 **host（运行）Application Programs**。

| Host        | 运行的 Application Program |
| ----------- | -------------------------- |
| Laptop      | Chrome、Safari             |
| Smartphone  | WhatsApp、Instagram        |
| Server      | Web Server Program         |
| Mail Server | Email Server Program       |

所以，不要以为只有 Server 才能被称为 Host。你的 Laptop 和 Smartphone 也是 Host。

书本明确说明，接下来会交替使用这两个术语：

**Host = End System**

**4. Client 和 Server**

Host 通常可以进一步分成两个类别：Client 和 Server。

|          | Client             | Server              |
| -------- | ------------------ | ------------------- |
| 主要作用 | 请求服务           | 提供服务            |
| 常见设备 | Laptop、Smartphone | 性能较强的 Computer |
| 例子     | Browser            | Web Server          |

例如，你使用 Chrome 观看 YouTube：

Chrome 作为 Client 请求 Video，而 YouTube Server 负责提供 Video。

需要注意的是，Client 和 Server 本质上是根据**它们承担的角色**来区分的，而不是根据 Hardware 来区分。一台普通 Laptop 也可以运行 Server Program，充当 Server。

**5. 什么是 Data Center？**

想象一下，每天有大量用户使用 Google、Amazon 和其他 Internet Applications。

一台 Server 显然无法处理所有用户的 Request。因此，这些公司会使用大量 Server 来共同提供服务。

**Data Center 是一个集中放置大量 Server 和 Networking Equipment 的设施。**

![Data Center 包含多组 Racks，每个 Rack 安装多台 Servers](./assets/redrawn/data-center-rack-server.png)

它们之间的关系是：

**Data Center** (包含大量 Racks) -> **Rack **(安装多台 Servers) ->  **Server** (CPU + Memory + Storage)

**6. Data Center 的三个主要用途**

书本第 10 页以 Amazon 为例，介绍了 Data Center 的三个主要用途。

| 用途                               | 例子                                                         |
| ---------------------------------- | ------------------------------------------------------------ |
| **Providing Application Services** | 为 Amazon 用户提供商品页面、购物服务等                       |
| **Large-scale Computing**          | 使用大量 Servers 共同处理 Amazon 内部的 Data Processing Tasks |
| **Cloud Computing**                | 将 Computing Resources 提供给其他公司使用                    |

**7. 什么是 Cloud Computing？**

假设你开发了一个 Spring Boot Web Application，现在希望其他人能够通过 Internet 使用它。

你有两种选择：

![自行部署 Spring Boot 和使用 Cloud Provider 的责任分工](./assets/redrawn/self-hosting-vs-cloud.png)

第二种方式就是 Cloud Computing 的一种典型应用。

常见的 Cloud Providers 包括 Amazon Web Services (AWS)、Microsoft Azure、Google Cloud 和 Alibaba Cloud。

书本也以 Airbnb 为例，说明公司可以使用 AWS 来运行自己的 Web Services，而不必自己建设和管理 Data Center。

**Cloud 并不是一个虚拟、没有实体的地方。它背后仍然是真实的 Data Centers、Servers 和 Computer Networks。**

**Summary**

这一节最重要的思想是：

**Internet 的主要目的是让不同的 End Systems 相互通信。Application Programs 运行在 End Systems 上，而 Network Core 负责在它们之间传输 Data。**

### **1.2.1 Access Networks**

这一节主要想回答一个问题：**我们的电脑、手机等设备，到底是如何连接到 Internet 的？**

例如，当你在家使用 MacBook 观看 YouTube 时，你的 MacBook 并没有直接连接到 YouTube Server。那么，中间是通过什么设备和技术建立连接的呢？

![设备经 Access Network 接到 ISP 的第一台 Router](./assets/redrawn/device-to-edge-router.png)

如果把 Internet 想象成一个庞大的道路系统：

| Networking Term | 生活中的类比             |
| --------------- | ------------------------ |
| End System      | 你的家                   |
| Access Network  | 从你家通往主要道路的路   |
| Edge Router     | 进入主要道路的第一个路口 |
| Network Core    | 大型道路及高速公路系统   |
| Packet          | 在道路上行驶的汽车       |

不同的 Access Network 使用不同的技术来传输数据。

书本将这一节分为三个主要部分：

- Home Access
- Ethernet and WiFi
- Wide-Area Wireless Access

**2. Home Access**

Home Access 主要讨论 ISP（Internet Service Provider）如何将 Internet 连接提供给你的家。

例如，在 Malaysia，我们可以向 Unifi、Maxis 或其他 ISP 购买 Internet Plan。

书本介绍了五种 Home Access Technology。

**2.1 DSL（Digital Subscriber Line）**

DSL 是一种利用**已有的传统 Telephone Line 来传输 Internet Data** 的技术。

它的好处是不需要重新铺设一整套 Cable，因为许多家庭原本就有 Telephone Line。

![DSL 用 Splitter 让一条电话线同时承载语音和网络数据](./assets/redrawn/dsl-splitter-overview.png)

**DSL 如何工作？**

![Figure 1.5. DSL Internet access](./assets/textbook/figure-1-5-dsl.png)

这里有两个重要的设备：

- **DSL Modem**：位于你家，将 Digital Data 转换成适合 Telephone Line 传输的 Signal，也能进行反向转换。
- **DSLAM（Digital Subscriber Line Access Multiplexer）**：位于 ISP 的 Central Office，负责处理来自许多家庭的 Signal，并将 Data 送入 Internet。

**为什么同一条 Telephone Line 可以同时打电话和上网？**

因为 DSL 使用不同的 Frequency Range 来传输不同类型的 Signal。

![DSL 中语音、上传和下载占用不同的 Frequency Bands](./assets/redrawn/dsl-frequency-bands.png)

| Channel    | 用途          |
| ---------- | ------------- |
| Telephone  | 打电话        |
| Upstream   | Upload Data   |
| Downstream | Download Data |

这种利用不同 Frequency Range 共享同一条 Communication Link 的技术，称为 **Frequency-Division Multiplexing（FDM）**。

DSL 的 Download Speed 通常比 Upload Speed 快，因此称为 **Asymmetric Access**。

DSL 的主要限制是距离：你的家距离 ISP Central Office 越远，能够达到的 Transmission Rate 通常越低。

**2.2 Cable Internet Access**

DSL 利用已有的 Telephone Infrastructure，而 Cable Internet Access 则利用已有的 **Cable Television Infrastructure** 来提供 Internet Access。

Cable Internet Access 通常使用两种 Cable：

- Optical Fiber
- Coaxial Cable

这种混合设计称为 **HFC（Hybrid Fiber Coax）**。

![Figure 1.6. A hybrid fiber-coaxial access network](./assets/textbook/figure-1-6-hfc.png)

这里有两个设备，功能与 DSL 中的设备相似。

| DSL       | Cable Internet                         |
| --------- | -------------------------------------- |
| DSL Modem | Cable Modem                            |
| DSLAM     | CMTS（Cable Modem Termination System） |

**Cable Internet 最重要的特点：Shared Medium**

同一个社区的多个家庭会共享 Communication Link 的 Transmission Capacity。

例如，假设多个家庭共享一条 1000 Mbps 的 Link，并且每个正在下载的家庭平均分配 Transmission Capacity, about 200Mbps per family if there are 5 family. 

**2.3 FTTH（Fiber to the Home）**

FTTH 顾名思义，就是将 **Optical Fiber 直接铺设到用户的家中**。

Optical Fiber 利用 Light Signal 来传输 Data，可以提供非常高的 Transmission Rate。

书本介绍了三种 Optical Distribution Architecture：

| Architecture                   | 基本原理                                               |
| ------------------------------ | ------------------------------------------------------ |
| Direct Fiber                   | 每个家庭拥有独立连接至 Central Office 的 Optical Fiber |
| AON（Active Optical Network）  | 利用 Powered Switching Equipment 分配连接              |
| PON（Passive Optical Network） | 利用不需要供电的 Optical Splitter 分配连接             |

书本主要解释 PON。

![PON 的 Optical Splitter 让多个家庭共享到 ISP 的一段光纤](./assets/redrawn/passive-optical-network-sharing.png)

![Figure 1.7. FTTH Internet access](./assets/textbook/figure-1-7-ftth.png)

需要注意的是，FTTH 不代表从你家到 ISP 的整条 Optical Fiber 都是你独享的。在 PON Architecture 中，部分 Optical Fiber 也是由多个家庭共享的。

**2.4 FWI（Fixed Wireless Internet）**

FWI 不需要 ISP 铺设 Cable 到你的家，而是通过 **Wireless Signal** 将 Internet Connection 提供给你的家。

![Insight Into Fixed Wireless Access — Pros and Cons Revealed - Cables Unlimited Inc.](https://images.openai.com/static-rsc-4/qVSm0EUQI9sGCvc5-rcKoCqRXrSgRs3RvE7QxsNTe1srx48fNuV4BOxvVrr1AggplwJOtEHWZGemGwCbmw7qtPHWyisRVBE1EPXHsKNc6jGgtwCgcMnP_sXFnNScn9KO91_QmkKPfGsnncnyjWxjTORRl3AYBwCKMCwyTZgXxqXAda5FYGbqDZmpZUdcq3Hc?purpose=fullsize)

例如，5G Home Broadband。

为什么叫 Fixed Wireless？

- **Fixed**：Internet Access 主要提供给固定地点，例如你的家。
- **Wireless**：Base Station 与你家之间不需要 Cable，而是通过 Radio Signal 传输 Data。

因此，它可以减少铺设 Cable 的成本。

**2.5 LEO Satellite Internet**

LEO（Low Earth Orbit）Satellite Internet 利用距离地球相对较近的 Satellite 来提供 Internet Access。

例如 Starlink。

<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1LsZrfsStfij8I8etYgjT8k0HDvjgP3M80myoXkw1KYgUBl3r2vOAZrc&s=10" alt="Thunder Match Brings Starlink Satellite Internet to Malaysia" style="zoom:50%;" />

其基本通信路径可以简化为：

![LEO 卫星 Internet 从用户终端经卫星和地面站接入 Internet](./assets/redrawn/leo-satellite-internet-path.png)

主要适用于偏远地区，因为这些地方可能没有 DSL、Cable 或 FTTH Infrastructure。

相比传统 Geostationary Satellite，LEO Satellite 距离地球更近，因此 Signal 的 Propagation Delay 更低，也就是 Signal 在空间中传播所需要的时间更短。

**3. Ethernet and WiFi**

前面主要讨论 ISP 如何将 Internet Connection 提供给家庭。

现在，我们讨论家庭、公司和大学内部的设备如何连接到 Network。

首先需要认识 **LAN（Local Area Network）**。

LAN 是在一个有限地理范围内连接多个设备的 Network，例如一个家庭、办公室或学校建筑内的 Network。

Ethernet 和 WiFi 是两种常见的 LAN Technology。

**3.1 Ethernet**

<img src="https://images.openai.com/static-rsc-4/lKOtwQLM8fRTopunFwn7xxcR0ZDKGGut0WoVO4G993ZKAeuiCugoxykrT2COle37inrRjq6qXDaKqa6SWkcYRqRsjNOd-4uqz3zwDM-PnQptFloteIzqeIM-QhrA5JHUpySrQGGmq4rpx0xAGS0lc_3NgJ2mQq0vDT6D8xkv4vq16RlFn4u2lCwqTEb8t76b?purpose=fullsize" alt="red network cable connected to witch" style="zoom:10%;" />

Ethernet 是一种常见的 Wired LAN Technology。

设备通常使用 Twisted-Pair Copper Wire 连接到 Ethernet Switch。

![有线 LAN 中 Laptop 和 Desktop 通过 Ethernet Switch 互连](./assets/redrawn/wired-ethernet-lan.png)

Ethernet Switch 的作用是连接多个设备，并将 Data 转发到适当的设备或 Router。

书本指出，设备与 Ethernet Switch 之间的 Transmission Rate 可以从 100 Mbps 到数十 Gbps。

**3.2 WiFi**

WiFi 是一种 Wireless LAN（WLAN）Technology，基于 IEEE 802.11 Standards。

与 Ethernet 不同，WiFi 不需要设备通过 Cable 连接到 Switch，而是通过 Wireless Signal 连接到 **Wireless Access Point（AP）**。

![WiFi 设备通过无线信号接到 Wireless Access Point](./assets/redrawn/wifi-access-point.png)

**3.3 你家里的 Network 是如何组成的？**

这是这一节非常值得理解的部分。

假设你家使用 FTTH，并且你使用 MacBook 连接 WiFi。

![Figure 1.9. A typical home network](./assets/textbook/figure-1-9-home-network.png)

你家里的 WiFi Router 通常将三个功能整合在同一台设备中。

| Component             | 作用                                    |
| --------------------- | --------------------------------------- |
| Wireless Access Point | 让手机、Laptop 通过 WiFi 连接           |
| Ethernet Switch       | 让设备通过 Ethernet Cable 连接          |
| Router                | 将 Home Network 与其他 Network 连接起来 |

书本的 Figure 1.9 展示的正是类似的 Home Network。

**一个容易混淆的地方：WiFi 不等于 Internet。**

WiFi 只是让你的设备通过 Wireless Signal 连接到 Local Network 的技术。

假如 ISP 的 Optical Fiber 断了，你的 MacBook 仍然可以连接家里的 WiFi，甚至可以访问同一个 LAN 内的其他设备，但是无法访问 Internet。

**4. Wide-Area Wireless Access：4G and 5G**

<img src="https://images.openai.com/static-rsc-4/wvolMAuR4aZ3WVJYZLpvN1AA-T_ChUJ7GB0mYUNGQMA4T4JO59IKXYoWJXyG-dLKSNvIUJ8UsoQTFDBV71Zf2vB8n54JKZv9ZUwdALfU9Rhpf3xNIUXkvaIh_ZkCbDzo2syzOd8ScjV9BsLDWEMGWAA8PYJviARi42Q8PjwHccxaFVQWU1jv-_5g5yLOy4K7?purpose=fullsize" alt="5g tower." style="zoom:13%;" />

当你离开家，在外面使用手机的 Mobile Data 时，你使用的就是 Wide-Area Wireless Access。

手机通过 Radio Signal 与 Cellular Network Provider 的 Base Station 进行通信。

![手机经 Base Station 和 Mobile Core 接入 Internet](./assets/redrawn/mobile-data-4g-5g.png)

与 WiFi 相比，4G 和 5G 的主要区别在于覆盖范围和 Mobility。

|              | WiFi               | 4G / 5G                                  |
| ------------ | ------------------ | ---------------------------------------- |
| Network Type | Wireless LAN       | Wide-Area Wireless Network               |
| 连接对象     | Access Point       | Cellular Base Station                    |
| 覆盖范围     | 通常数十米         | 可达数公里甚至数十公里，视技术和环境而定 |
| Mobility     | 局部范围移动       | 支持大范围移动                           |
| 使用场景     | 家庭、学校、办公室 | 户外、汽车、旅行                         |

因此，即使你坐在行驶中的汽车里，也可以通过 Cellular Network 使用 Internet。

**Access Network 解决的是设备如何进入 Network 的问题，而 Network Core 解决的是 Data 如何在不同 Network 之间传输，最终到达 Destination 的问题。**

### **1.2.2 Physical Media**

这一节（课本第 16–19 页）主要回答一个非常基础的问题：

**Computer 之间到底是通过什么东西来传输 Data 的？**

上一节 1.2.1 Access Networks 介绍了 DSL、FTTH、Ethernet、WiFi、4G 和 5G 等网络接入技术。

这一节则进一步介绍这些技术背后用来传输 Signal 的 Physical Media。

**1. What is Physical Media?**

我们知道，Computer 中的所有 Data，不管是文字、图片、视频还是 HTTP Request，最终都可以表示为 Bits（0 和 1）。

例如：

```
10110010
```

但是，0 和 1 只是抽象的数字。我们不能直接把数字送到另一台 Computer。

因此，Computer 必须使用现实世界中的 Signal 来表示这些 Bits：

- Electrical Signal：利用电信号传输。
- Optical Signal：利用光信号传输。
- Radio Signal：利用无线电波传输。

**Physical Medium 就是让这些 Signal 从一个设备传播到另一个设备的实际途径或材料。**

Medium 是单数，Media 是复数。

![Physical Medium 是信号在两个设备之间传播的介质](./assets/redrawn/signal-and-physical-medium.png)

而且，Data 在传输过程中不一定使用同一种 Physical Medium。

例如，你使用手机访问一个 Website, 同一个 Bit 在不同设备之间可以通过不同的 Physical Media 反复传输。

**2. Two Categories of Physical Media**

课本将 Physical Media 分为两大类。

![Guided Media 沿线缆传播，Unguided Media 在空间中传播](./assets/redrawn/guided-vs-unguided-media.png)

为什么使用 Guided 这个词？因为 Signal 的传播受到实体材料的引导，而 Unguided Media 不需要这样的实体线缆。

![铜线传电信号、光纤传光信号、空间传无线电波](./assets/redrawn/physical-media-and-signals.png)

接下来，课本分别介绍这五种 Physical Media。

**3. Guided Media**

**3.1 Twisted-Pair Copper Wire**

Twisted-Pair Copper Wire 由两根带有绝缘层的 Copper Wire 互相缠绕而成。

- **Twisted**：互相缠绕。
- **Pair**：两根为一组。
- **Copper Wire**：使用铜制成的电线。

**为什么要 Twisted？**

当多根电线靠得很近时，它们产生的 Electromagnetic Signal 可能互相干扰，影响 Data 的传输。

将两根电线互相缠绕，可以减少这种 Electrical Interference。

![Twisted Pair Cable Applications: Use Cases Guide](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT32CQ0JLzL9PRcWeTXvABcsImd-GbPbNbkSufzRSpdUzbthsUU0beeMg&s=10)

**特点**

| 属性       | 说明                               |
| ---------- | ---------------------------------- |
| Signal     | Electrical Signal                  |
| Cost       | 相对便宜                           |
| Data Rate  | 10 Mbps – 10 Gbps                  |
| 常见用途   | Ethernet、DSL、Telephone Network   |
| Limitation | 传输距离和 Electrical Interference |

**3.2 Coaxial Cable**

<img src="https://www.amphenolrf.com/getattachment/2b8b4836-6fbc-4047-8925-530846e442d2/coaxial_cable.jpg" alt="Coaxial Cable Guide | Amphenol RF" style="zoom:67%;" />

Coaxial Cable 使用两个 Copper Conductors，但是它们不像 Twisted Pair 那样互相缠绕，而是一个包围着另一个。

为什么叫 Coaxial？

- Co：共同。
- Axial：与中心轴有关。

两个 Conductors 共用同一条中心轴，因此叫 Coaxial Cable。

这种结构能够减少外部 Signal 的干扰，并支持较高的 Data Rate。

**常见用途**

传统 Cable TV、Cable Internet Access，以及上一节提到的 HFC（Hybrid Fiber Coax）。

Coaxial Cable 还可以作为 Shared Medium，即多个设备共用同一条 Cable 进行通信。

**3.3 Fiber Optics**

<img src="https://cdn.britannica.com/18/85418-004-BDAE4770/Light-ray-fibre.jpg" alt="Fiber optics | Definition, Inventors, & Facts | Britannica" style="zoom:150%;" />

Fiber Optics 与前面两种最大的区别是：

**它使用 Light Signal，而不是 Electrical Signal 来传输 Data。**

Optical Fiber 是一种非常细、可以让光在内部传播的材料。

你可以简单地想象：

- 发出光代表 1。
- 不发出光代表 0。

这只是帮助理解的简化例子，实际的 Encoding 方式可能更加复杂。

**为什么 Fiber Optics 这么受欢迎？**

- **High Data Rate**：可以达到数十甚至数百 Gbps。
- **Low Signal Attenuation**：Signal 经过长距离传播后，强度下降得比较少。
- **Immune to Electromagnetic Interference**：不会受到一般电磁干扰的影响。
- **Hard to Tap**：相对难以被偷偷接入并截取 Signal。

**常见用途**

FTTH（Fiber to the Home）、Internet Backbone、Submarine Cable，以及长距离网络通信。

它的缺点是 Optical Transmitter、Receiver 等设备的成本可能较高。

**4. Unguided Media**

**4.1 Terrestrial Radio Channels**

Terrestrial 的意思是与地球或地面有关。

Terrestrial Radio Channels 使用 Radio Waves 在地面环境中进行 Wireless Communication，不需要在发送方与接收方之间安装 Cable。

课本根据通信距离将它分为三种：

<img src="./assets/redrawn/terrestrial-radio-ranges.png" alt="地面无线通信可覆盖近距离、局部范围和广域" style="zoom:60%;" />

**Radio Signal 面临的问题**

因为 Radio Signal 是在开放环境中传播的，所以容易受到环境影响。

![路径损耗、遮挡、反射和干扰会改变接收到的无线信号](./assets/redrawn/radio-propagation-challenges.png)

**4.2 Satellite Radio Channels**

Satellite Communication 同样使用 Radio Signal，但利用太空中的 Satellite 来转发 Signal。

基本过程：

<img src="./assets/redrawn/satellite-uplink-and-downlink.png" alt="地面发送站通过 Uplink 把信号送到卫星，卫星通过 Downlink 转发" style="zoom:60%;" />

Satellite 接收来自 Ground Station 的 Signal，重新生成 Signal，然后通过另一个 Frequency Band 将它发送出去。

课本介绍两种 Satellite。

![GEO 卫星轨道较高，LEO 卫星轨道较低、单程传播延迟较短](./assets/redrawn/geo-vs-leo-satellites.png)

Propagation Delay 指的是 Signal 从发送方传播到接收方所需要的时间。

Satellite 距离地球越远，Signal 就需要更长的时间到达目的地。

Satellite Internet 特别适合难以铺设 Cable 的偏远地区。

**5. Comparison of Physical Media**

| Physical Medium          | Signal     | Category | 常见用途                |
| ------------------------ | ---------- | -------- | ----------------------- |
| Twisted-Pair Copper Wire | Electrical | Guided   | Ethernet、DSL           |
| Coaxial Cable            | Electrical | Guided   | Cable TV、HFC           |
| Fiber Optics             | Optical    | Guided   | FTTH、Internet Backbone |
| Terrestrial Radio        | Radio      | Unguided | Bluetooth、WiFi、5G     |
| Satellite Radio          | Radio      | Unguided | Satellite Internet      |

课本还提到一个实际的 Cost 问题：Cable 本身的价格可能不贵，真正昂贵的是安装 Cable 所需要的人力和施工成本。因此，有些建筑会在建设时提前安装多种 Cable，避免未来重新施工。



## 1.3 The Network Core

Having examined the Internet’s edge, let us now delve more deeply inside the network core—the mesh of packet switches and links that interconnects the Internet’s end systems. Figure 1.10 highlights the network core with thick,
shaded lines.

![Figure 1.10. The network core](./assets/textbook/figure-1-10-network-core.png)

### **1.3.1 Packet Switching**

在上一节 **Network Edge**，我们学习了 End Systems（例如电脑、手机、Server）如何连接到 Internet。

现在来到 **Network Core**，我们要了解一个更重要的问题：

**当一台电脑想要发送数据给另一台电脑时，Internet 内部是如何传输这些数据的？**

这就涉及 Packet Switching，也是现代 Internet 最基础的工作机制之一。

本节（课本第 19–23 页）主要介绍以下概念：

- Packet Switching
- Store-and-Forward Transmission
- Queuing Delay and Packet Loss
- Forwarding Table and Routing Protocol

**1. 什么是 Packet Switching？**

假设你的电脑想要发送一张图片给朋友的电脑。

Internet 通常不会把整张大图片作为一个整体进行传输，而是将数据拆分成许多较小的单位，称为 **Packet**，再通过网络逐个传输。

![发送方把一张图片分成 Packets，经过网络后由接收方重组](./assets/redrawn/splitting-and-reassembling-packets.png)

每个 Packet 会经过多个 Communication Links 和 Packet Switches，最终到达 Destination End System。

Packet Switch 主要有两种：

| Packet Switch     | 作用                                         |
| ----------------- | -------------------------------------------- |
| Router            | 通常负责不同 Network 之间的 Packet 转发      |
| Link-layer Switch | 通常负责 Local Area Network 内的 Packet 转发 |

**Packet Switching 就是将数据拆分成多个 Packet，并通过 Packet Switches 逐个转发到目的地的一种网络传输方式。**

**为什么叫 Packet Switching？**

理解这个词的命名：

- **Packet**：一个小的数据单位，可以理解为一个装有数据的包裹。
- **Switching**：将收到的 Packet 从一个 Incoming Link 转发到适当的 Outgoing Link。

![Packet 是转发的单位，Switching 是选择输出链路并发送的动作](./assets/redrawn/packet-and-switching.png)

所以，Switching 主要指的是网络设备如何转发 Packet，而不只是拆分数据这个动作。

**2. Transmission Rate**

在学习 Packet Switching 的工作过程之前，需要先理解 Transmission Rate。

**Transmission Rate 是一个 Communication Link 每秒能够传输多少 bits。**

例如，一个 Link 的 Transmission Rate 是 100 Mbps，意味着它每秒可以传输 100 million bits。

假设：

- \(L\) = Packet 的大小（bits）
- \(R\) = Link 的 Transmission Rate（bits/sec）

那么：

\[ \boxed{d_{trans}=\frac{L}{R}} \]

这个时间称为 **Transmission Delay**。

例如，一个 Packet 有 1,000 bits，而 Link 每秒可以传输 500 bits。

\[ d_{trans}=\frac{1000}{500}=2\text{ seconds} \]

也就是说，需要 2 秒才能将这个 Packet 的所有 bits 送入 Link。

注意，这里计算的不是 bits 在 Link 上移动所需要的时间。那是另一个概念，称为 Propagation Delay，课本会在 Section 1.4 详细介绍。

> ![Transmission Delay 测量注入整包的时长，Propagation Delay 测量一个 bit 的传播时长](./assets/redrawn/transmission-vs-propagation.png)
>
> ![8 bits 以 2 bits/s 发送，最后一个 bit 在第 6 秒收到](./assets/redrawn/transmission-propagation-timeline.png)
>
> Computer A 不需要等所有 bits 都进入 Wire，第一个 bit 才开始传播。第一个 bit 一旦进入 Wire，就已经开始向 Computer B 传播了。
>
> \[ Total\ Delay=d_{trans}+d_{prop} \]
>
> \[ =4+2=6\ seconds \]

**3. Store-and-Forward Transmission**

这是本节最重要的概念之一。

**Store-and-Forward Transmission 是指 Packet Switch 必须完整接收一个 Packet，才能开始将该 Packet 转发到下一个 Link。**

为什么叫这个名字？

- **Store**：先将收到的 bits 暂时储存在 Buffer 中。
- **Forward**：收到完整的 Packet 后，再进行转发。

特别注意：Router 只需要等待**一个完整的 Packet**，而不是等待整张图片或整个 File 都接收完成。

![Figure 1.11. Store-and-forward packet switching](./assets/textbook/figure-1-11-store-and-forward.png)

**3.1 发送一个 Packet 需要多久？**

假设 Source 和 Destination 之间有一个 Router，每个 Link 的 Transmission Rate 都是 \(R\)。

![Store-and-Forward 的两个相同速率链路总发送时间是 2L/R](./assets/redrawn/one-packet-two-links.png)

Source 需要 \(L/R\) 秒将整个 Packet 发送给 Router。

Router 收到完整的 Packet 后，还需要 \(L/R\) 秒将它发送给 Destination。

因此：

\[ d_{end-to-end}=\frac{L}{R}+\frac{L}{R} \]

\[ \boxed{d_{end-to-end}=\frac{2L}{R}} \]

如果整个传输路径包含 \(N\) 个 Links，那么：

\[ \boxed{d_{end-to-end}=N\frac{L}{R}} \]

这是课本的 Equation 1.1。

这里假设所有 Links 的 Transmission Rate 相同，并忽略 Processing Delay、Queuing Delay 和 Propagation Delay。

**3.2 如果发送多个 Packets 呢？**

假设 Source 需要发送 3 个 Packets，每个 Packet 在一个 Link 上的 Transmission Delay 为 1 秒。

![三包在两段链路流水传送，每段每包 1 秒，第四秒全部送达](./assets/redrawn/three-packet-pipelining.png)

你会发现，Router 在发送 Packet 1 的同时，Source 已经可以发送 Packet 2。

这就是 **Pipelining**，多个 Packet 可以同时在不同的 Links 上进行传输。

所以，总时间不是 6 秒，而是 4 秒。

**4. Queuing Delay and Packet Loss**

前面的例子假设网络中没有其他用户。但现实中，可能有成千上万的用户同时发送 Packets。

这就会导致两个问题。

**4.1 Queuing Delay**

假设 Host A 和 Host B 同时发送大量 Packets 给 Host E。

![Figure 1.12. Packet switching](./assets/textbook/figure-1-12-packet-switching.png)

Router 接收 Packet 的速度可能超过它发送 Packet 的速度。

怎么办？

Router 会将暂时无法发送的 Packets 储存在 **Output Buffer** 中，让它们排队等待传输。

Output Buffer 也称为 Output Queue，是 Router 中用于暂时存放等待发送的 Packets 的存储空间。

**Queuing Delay 就是一个 Packet 在 Queue 中等待被发送所花费的时间。**

这就像 Supermarket 的收银柜台：

顾客来得越快，收银员处理得越慢，队伍就会越长，等待时间也就越长。

这种网络拥堵的情况称为 **Network Congestion**。

**4.2 Packet Loss**

Output Buffer 的容量并不是无限的。

如果 Queue 已经满了，但仍然有新的 Packet 到达，就可能有 Packet 被丢弃。

![当 Output Buffer 已满，新 Packet 可能因没有空位被丢弃](./assets/redrawn/full-output-buffer.png)

这种情况称为 **Packet Loss**。

根据 Router 的处理策略，被丢弃的可能是新到达的 Packet，也可能是原本在 Queue 中的 Packet。

因此，Packet Switching 并不保证每一个 Packet 都能够成功到达 Destination。

**5. Forwarding Tables and Routing Protocols**

现在还有一个重要的问题：

**Router 通常连接着多个 Links，它怎么知道应该将 Packet 发送到哪一个 Link？**

**5.1 Forwarding Table**

每个 Packet 的 Header 中包含 Destination IP Address。

Router 内部有一个称为 **Forwarding Table** 的数据结构，用来记录不同的 Destination Address 应该通过哪一个 Outgoing Link 进行转发。

例如：

![转发表把 192.168.2.15 匹配到 192.168.2.0/24 并使用 Link 2](./assets/redrawn/forwarding-table-lookup.png)

当 Router 收到 Destination IP 为 `192.168.2.15` 的 Packet 时，它会检查 Forwarding Table，找到匹配的 Destination Network，然后通过 Link 2 转发。

这个过程称为 **Forwarding**。

目前不需要理解 `/24` 的具体含义，只需要知道 Router 可以根据 IP Address 的一部分来决定转发方向。

**5.2 Routing Protocol**

那么，Forwarding Table 中的内容是谁决定的呢？难道需要人为地配置 Internet 上所有的 Routers？

Internet 使用 Routing Protocols 来自动确定网络路径，并帮助建立和更新 Forwarding Tables。

例如，Routing Protocol 可以计算到达某个 Destination 的适当路径，然后根据计算结果配置 Forwarding Table。

**5.3 Routing vs Forwarding**

这两个词很容易混淆。

![Routing 计算整段路径，Forwarding 在当前 Router 执行下一跳选择](./assets/redrawn/routing-vs-forwarding.png)

|          | Routing              | Forwarding         |
| -------- | -------------------- | ------------------ |
| 目的     | 决定传输路径         | 执行 Packet 转发   |
| 考虑范围 | 整个 Network 的路径  | 当前 Router        |
| 生活类比 | Google Maps 规划路线 | 到达路口时选择转向 |

简单来说，**Routing 负责决定怎么走，Forwarding 负责实际执行。**

### **1.3.2 Circuit Switching**

这一节主要讨论一个问题：**当多个 End Systems 需要通过同一个 Network 传输数据时，应该如何分配 Network Resources？**

有两种基本方式：

- **Packet Switching**：有数据需要发送时，才使用 Network Resources。
- **Circuit Switching**：在发送数据之前，先预留 Network Resources。

Internet 主要采用 Packet Switching，而传统 Telephone Network 则是 Circuit Switching 的典型例子。

> 你在 Section 1.3.1 学到的定义完全正确。
>
> **Packet Switching 是将数据拆分成多个 Packet，并通过 Packet Switches（Routers / Switches）逐个转发到目的地的一种网络传输方式。**
>
> 而「有数据需要发送时，才使用 Network Resources」并不是另一个定义，而是在描述 Packet Switching **如何分配 Network Resources**。
>
> 两者是在描述同一种技术的不同方面：
>
> | 角度                   | Packet Switching               |
> | ---------------------- | ------------------------------ |
> | 如何传输数据？         | 将数据拆分成 Packets，逐个转发 |
> | 如何分配资源？         | 不提前预留，按实际需求使用     |
> | 如果 Link 正在被使用？ | Packet 进入 Queue 等待         |
>
> Circuit Switching 则采用另一种设计：先预留一部分 Link 的 Transmission Capacity，再开始传输数据。
>
> 所以，你不需要修改之前学到的 Packet Switching 定义。

**1. 我们到底在讨论哪个场景？**

假设有四台 Computer，它们分别连接到 Switch 1，并且都想要发送数据给 Switch 2 后面的 Server。

![CleanShot 2026-12-01 at 1.57.26 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-1.57.26-pm@2x.png)

注意中间蓝色的 Physical Link。

虽然四台 Computer 分别通过不同的 Cable 连接到 Switch 1，但是它们的数据最终都需要经过同一个 Physical Link。

假设这个 Link 的 Transmission Rate 是 1 Mbps，也就是每秒最多可以传输 1,000,000 bits。

现在问题来了：

**四台 Computer 应该如何共享这个 1 Mbps 的 Transmission Capacity？**

这才是这一节讨论 Circuit Switching 和 Packet Switching 的出发点。

**2. Packet Switching 如何共享这个 Link？**

在 Packet Switching 中，Switch 不会提前为每台 Computer 保留固定的 Transmission Capacity。

哪一台 Computer 有 Packet 需要发送，就让它使用 Link；如果 Link 正在传输其他 Packet，就进入 Queue 等待。

假如只有 Computer A 有数据需要发送，那么 Computer A 的 Packets 就可以使用整个 1 Mbps。

如果 Computer B 突然也有 Packet 需要发送，那么 B 的 Packets 就需要与 A 的 Packets 共享这个 Link。

这就是 **On-demand Resource Allocation**。

**3. What is Circuit Switching?**

**Circuit Switching 是一种在通信开始之前，先建立专属的 End-to-End Connection，并在整个通信过程中保留一定 Transmission Capacity 的数据传输方式。**

这个专属的 Connection 就称为 **Circuit**。

**生活中的例子**

书中使用了 Restaurant Reservation 的例子。

![CleanShot 2026-12-01 at 2.00.40 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.00.40-pm@2x.png)

Circuit Switching 的核心思想就是 **Resource Reservation（提前保留资源）**。

**4. Circuit Switching 如何共享这个 Link？**

Circuit Switching 的做法不同。

假设 Network 将这个 1 Mbps Link 平均分成四个 Circuits，并分别分配给四个 Connections。

![CleanShot 2026-12-01 at 2.01.49 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.01.49-pm@2x.png)

每个 Connection 获得：

\[ \frac{1,000,000}{4}=250,000\text{ bps} \]

也就是 250 kbps。

即使 Computer B、C、D 都没有发送数据，Computer A 仍然只能使用自己的 250 kbps，因为其他资源已经被预留给其他 Connections。

**5. 如何将一个 Physical Link 划分成多个 Circuits？**

这就是 Multiplexing 的作用。书中介绍了 FDM 和 TDM 两种方式。

**5.1 Frequency-Division Multiplexing (FDM)**

FDM 是让不同 Connections 使用不同的 Frequency Bands 来同时传输数据。

![CleanShot 2026-12-01 at 2.02.50 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.02.50-pm@2x.png)

就像 FM Radio，不同 Radio Stations 使用不同的 Frequency，但是它们可以同时广播。

**5.2 Time-Division Multiplexing (TDM)**

> Device A get time 1, then after the time 1 slot end, device A stop sending, and device B turns

是的。更准确地说，是 A 的数据停止占用这个 Shared Link，然后轮到 B 的数据使用这个 Link。

假设我们将每一秒划分成四个 Time Slots：

![CleanShot 2026-12-01 at 2.03.31 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.03.31-pm@2x.png)

<img src="./assets/cleanshot/cleanshot-2026-12-01-at-2.03.59-pm@2x.png" alt="CleanShot 2026-12-01 at 2.03.59 PM@2x" style="zoom:50%;" />

<img src="./assets/cleanshot/cleanshot-2026-12-01-at-2.04.19-pm@2x.png" alt="CleanShot 2026-12-01 at 2.04.19 PM@2x" style="zoom:50%;" />

这里我们需要认识两个新词：

- **Time Slot**：分配给某个 Connection 使用的一小段时间。
- **Frame**：由多个 Time Slots 组成的一个完整周期。

需要注意的是，Computer A 本身可能仍然在向 Switch 1 发送数据。我们这里讨论的是 Switch 1 与 Switch 2 之间的 Shared Link，轮流使用的是这个 Link。

实际的 Time Slot 通常非常短，这里使用 0.25 seconds 只是为了方便理解。

![CleanShot 2026-12-01 at 2.05.27 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.05.27-pm@2x.png)

**6. 如何理解 TDM 的 Calculation？**

**6.1 先看一个最简单的例子**

假设：

- Physical Link Transmission Rate = 1 Mbps
- 每个 Frame = 1 second
- 每个 Frame 有 4 个 Time Slots
- 每个 Time Slot = 0.25 seconds

Computer A 在自己的 Time Slot 内，可以使用完整的 1 Mbps。

但是，它每秒只能使用这个 Link 0.25 seconds。

![CleanShot 2026-12-01 at 2.05.58 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.05.58-pm@2x.png)

所以，Computer A 每秒可以发送的数据量为：

\[ 1,000,000\times 0.25=250,000\text{ bits} \]

虽然 Computer A 在发送时使用的是 1 Mbps，但是因为它只能使用四分之一的时间，所以平均下来就是 250 kbps。

这就是为什么我们可以直接使用：

\[ \boxed{R_{\text{circuit}}=\frac{R_{\text{link}}}{N}} \]

其中 \(N\) 是平均划分的 Time Slots 数量。

**6.2 回到书中的 Calculation**

书中第 26 页的例子：

| Parameter                       | Value        |
| ------------------------------- | ------------ |
| File Size                       | 640,000 bits |
| Physical Link Transmission Rate | 1.536 Mbps   |
| Time Slots per Frame            | 24           |
| Circuit Establishment Time      | 500 ms       |

**Step 1：计算每个 Circuit 的 Transmission Rate**

首先将 1.536 Mbps 转换成 bps。

\[ 1.536\text{ Mbps}=1,536,000\text{ bps} \]

因为每个 Frame 有 24 个 Time Slots，而我们的 Connection 只拥有其中一个。

\[ R_{\text{circuit}}=\frac{1,536,000}{24} \]

\[ =64,000\text{ bps}=64\text{ kbps} \]

也就是说，我们每秒平均可以发送 64,000 bits。

**Step 2：计算发送整个 File 需要多少时间**

File 有 640,000 bits，每秒可以发送 64,000 bits。

\[ T=\frac{640,000}{64,000}=10\text{ seconds} \]

**Step 3：加上建立 Circuit 的时间**

因为 Circuit Switching 必须先建立 Circuit 才可以发送数据，所以还需要加上 500 ms（0.5 seconds）。

![CleanShot 2026-12-01 at 2.06.31 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.06.31-pm@2x.png)

| Symbol                 | Full Name                  | 含义                                    | Unit    |
| ---------------------- | -------------------------- | --------------------------------------- | ------- |
| \(L\)                  | Length                     | 需要传输的数据大小                      | bits    |
| \(R\)                  | Transmission Rate          | 每秒可以传输多少 bits                   | bps     |
| \(N\)                  | Number                     | 划分的 Time Slots 数量                  | 无      |
| \(T\)                  | Time                       | 所需要的时间                            | seconds |
| \(R_{\text{link}}\)    | Link Transmission Rate     | 整个 Physical Link 的 Transmission Rate | bps     |
| \(R_{\text{circuit}}\) | Circuit Transmission Rate  | 单个 Circuit 的 Transmission Rate       | bps     |
| \(T_{\text{setup}}\)   | Circuit Establishment Time | 建立 Circuit 所需要的时间               | seconds |
| \(T_{\text{total}}\)   | Total Time                 | 整个过程所需要的时间                    | seconds |

**6.3 Formula**

**① 计算单个 Circuit 的 Transmission Rate**

\[ R_{\text{circuit}}=\frac{R_{\text{link}}}{N} \]

整个 Link 的 Transmission Rate 除以 Time Slots 的数量（假设平均划分，每个 Circuit 获得一个 Slot）。

**② 计算 Data Transmission Time**

\[ T_{\text{transmission}}=\frac{L}{R_{\text{circuit}}} \]

数据大小除以每秒可以传输的数据量。

**③ 计算 Total Time**

\[ T_{\text{total}}=T_{\text{setup}}+T_{\text{transmission}} \]

**6.4 Combined Formula**

将以上三个 Formula 合并：

\[ \boxed{T_{\text{total}}=T_{\text{setup}}+\frac{L\times N}{R_{\text{link}}}} \]

这里忽略 Propagation Delay。

**注意：** 这些 Symbols 是为了方便解释而选用的，并不是固定标准。例如在 Section 1.3.1 中，\(N\) 代表 Number of Links，而在这里，\(N\) 代表 Number of Time Slots。因此，需要根据 Formula 的 Context 判断 Symbol 的含义。

**7. Circuit Switching 和 Packet Switching 的本质区别**

假设四个 Connections 已经建立，但是只有 A 有数据需要发送。

![CleanShot 2026-12-01 at 2.07.21 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.07.21-pm@2x.png)

这就是为什么 Packet Switching 通常具有更高的 Resource Utilization。

|                    | Circuit Switching                 | Packet Switching   |
| ------------------ | --------------------------------- | ------------------ |
| 何时分配资源？     | 通信之前                          | 需要传输 Packet 时 |
| 资源是否专属？     | Yes                               | No                 |
| Transmission Rate  | 有保证                            | 没有固定保证       |
| 其他用户闲置时     | 不能使用其预留资源                | 可以使用空闲资源   |
| Network Congestion | 建立 Circuit 后不需要竞争预留资源 | 可能需要排队       |

**最重要的理解：** Circuit Switching 和 Packet Switching 不仅是两种传输数据的方式，也是两种共享 Network Resources 的方式。FDM 和 TDM 则是实现资源划分的技术。

### **1.3.3 A Network of Networks**

**1. 这一节在讲什么？**

这一节主要解释 **Internet 的整体结构（Internet Structure）**，以及世界各地的 Network 是如何连接在一起的。

在之前的章节中，我们已经了解到：

- **Network Edge**：由 End Systems 组成，例如 Smartphone、Laptop 和 Server。
- **Access Network**：负责将 End System 接入 Network。
- **Network Core**：通过 Routers 和 Communication Links 传输 Packets。

但是，还有一个问题没有解决：

**世界上有这么多不同的 ISP，它们是如何连接在一起，让任何两个 End Systems 都能够互相通信的？**

这就是本节要解决的问题。

**2. 为什么 Internet 被称为 A Network of Networks？**

假设你使用 Unifi，而你的朋友使用 Maxis。

![CleanShot 2026-12-01 at 2.51.42 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.51.42-pm@2x.png)

Unifi 和 Maxis 都拥有自己的 Network，每个 Network 内部都有自己的 Routers、Communication Links 和用户。

如果这两个 Networks 完全独立，你就无法与使用另一个 ISP 的朋友通信。

因此，不仅 End Systems 需要连接到 ISP，**ISP 本身也需要连接到其他 ISP。**

当大量独立的 Networks 互相连接起来，就形成了 Internet。这就是为什么 Internet 被称为 **A Network of Networks**。

**3. 作者如何解释 Internet Structure？**

为了让读者容易理解，作者设计了五种 Network Structures，从最简单的设计逐渐发展到现实中的 Internet。

**3.1 Network Structure 1 — Single Global Transit ISP**

首先，假设我们让所有 Access ISPs 直接互相连接。

![CleanShot 2026-12-01 at 2.52.11 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.52.11-pm@2x.png)

这种设计的问题是：世界上有数十万个 Access ISPs，每个 ISP 都要建立大量的 Communication Links，成本非常高。

所以，作者提出第一个解决方案：建立一个 **Global Transit ISP**，让所有 Access ISPs 都连接到它。

![CleanShot 2026-12-01 at 2.52.30 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.52.30-pm@2x.png)

这样，Access ISP 不需要自己连接世界上所有的 ISP，只需要付钱给 Global Transit ISP，让它提供全球连接服务。

这就产生了 **Customer-Provider Relationship**：

- Access ISP = Customer
- Global Transit ISP = Provider

**3.2 Network Structure 2 — Multiple Global Transit ISPs**

如果经营 Global Transit ISP 可以赚钱，其他公司自然也会进入市场竞争。

于是，世界上出现了多个 Global Transit ISPs。

![CleanShot 2026-12-01 at 2.52.50 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.52.50-pm@2x.png)

Access ISPs 现在可以根据价格和服务质量选择不同的 Provider。

不过，这些 Global Transit ISPs 自己也必须互相连接，否则连接到不同 Provider 的用户仍然无法通信。

**3.3 Network Structure 3 — Multi-tier Hierarchy**

现实中，没有任何一个 Global Transit ISP 能够在世界上每一个城市建立自己的 Network。

所以，需要引入 **Regional ISP**，负责连接某个地区内的 Access ISPs。

![CleanShot 2026-12-01 at 2.53.12 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.53.12-pm@2x.png)

现在形成了多个层级：

| ISP 类型     | 主要职责                                     |
| ------------ | -------------------------------------------- |
| Access ISP   | 为个人、家庭、学校和公司提供 Internet Access |
| Regional ISP | 连接某个地区内的多个 ISP                     |
| Tier-1 ISP   | 提供大规模的全球 Network Connectivity        |

通常，Access ISP 付钱给 Regional ISP，而 Regional ISP 再付钱给 Tier-1 ISP。Tier-1 ISP 位于这个 Hierarchy 的最上层，不需要购买上游 Transit 来获得全球连接。

当然，现实中并不一定只有三个层级。

**3.4 Network Structure 4 — 更接近现实的 Internet**

作者在 Network Structure 3 的基础上，加入了四个重要的概念。

**① Point of Presence (PoP)**

PoP 是 Provider ISP 设置的一个连接地点，里面有一个或多个 Routers，供 Customer ISP 接入它的 Network。

![CleanShot 2026-12-01 at 2.53.35 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.53.35-pm@2x.png)

你可以将 PoP 理解为进入另一个 ISP Network 的入口。

**② Multi-homing**

Multi-homing 指一个 ISP 同时连接两个或更多的 Provider ISPs。

![CleanShot 2026-12-01 at 2.53.53 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.53.53-pm@2x.png)

这样做的好处是，如果一个 Provider ISP 发生故障，还可以通过另一个 Provider ISP 连接 Internet，从而提高 Reliability。

**③ Peering**

假设两个 ISP 经常互相传输数据。

如果每次传输都必须经过上层 Provider ISP，就可能产生不必要的费用。

因此，这两个 ISP 可以直接连接彼此的 Networks，这种做法叫作 **Peering**。

![CleanShot 2026-12-01 at 2.54.09 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.54.09-pm@2x.png)

**④ Internet Exchange Point (IXP)**

IXP 是一个让多个 ISP 聚集在一起进行 Peering 的地方，通常拥有自己的 Switches。

![CleanShot 2026-12-01 at 2.54.24 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.54.24-pm@2x.png)

这样，多个 ISP 就不需要分别建立大量独立的 Communication Links，而是可以通过共同的 IXP 交换 Traffic。

**注意：Peering 是一种连接关系，而 IXP 是实现 Peering 的一种基础设施。**

**3.5 Network Structure 5 — Content Provider Networks**

这是作者用来描述现代 Internet 的最终模型。

像 Google 这样的大型 Content Provider，每天都需要向世界各地的用户传输大量数据。

如果所有 Traffic 都依赖上层 ISP，就需要支付大量费用，而且 Google 对数据传输过程的控制能力也比较有限。

因此，Google 建立了自己的全球 Private Network，将世界各地的 Data Centers 连接起来，并尽可能直接连接 Lower-tier ISPs。

![CleanShot 2026-12-01 at 2.54.43 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.54.43-pm@2x.png)

这样做可以减少支付给 Upper-tier ISPs 的费用，同时让 Google 更好地控制自己的服务如何传输给用户。

但是，这不代表 Google 完全不需要 Tier-1 ISPs，因为部分 Access ISPs 仍然需要通过 Tier-1 ISPs 才能到达。

书中的 **Figure 1.15（第31页）** 展示了 Google 的全球 Network，包括跨越不同大洲的 Submarine Cables。而 **Figure 1.16（第32页）** 则展示了不同类型的 ISP、IXP 和 Content Provider Networks 如何共同组成 Internet。

![CleanShot 2026-12-01 at 2.55.16 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.55.16-pm@2x.png)

![CleanShot 2026-12-01 at 2.55.29 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.55.29-pm@2x.png)

**4. 作者真正想表达什么？**

作者并不是要你背诵五种 Network Structures，而是希望通过逐步增加不同的设计，让你理解为什么现实中的 Internet 会如此复杂。

| Network Structure | 解决的问题                                         |
| ----------------- | -------------------------------------------------- |
| Structure 1       | 如何降低连接所有 Access ISPs 的成本？              |
| Structure 2       | 如何让 Global Transit Providers 之间产生竞争？     |
| Structure 3       | 如何解决不同地区的 Network Coverage 问题？         |
| Structure 4       | 如何提高 Reliability、减少费用和直接交换 Traffic？ |
| Structure 5       | 如何让大型 Content Providers 更好地控制数据传输？  |

作者还特别强调，Internet Structure 的发展不只是受到技术和 Performance 的影响，也受到 **Economics 和 National Policy** 的影响。

**5. What should you remember?（复习笔记）**

以下是这一节最值得记住的概念：

| Term                           | Definition                                                   |
| ------------------------------ | ------------------------------------------------------------ |
| **A Network of Networks**      | 由大量独立且互相连接的 Networks 组成的 Internet              |
| Access ISP                     | 为 End Systems 提供 Internet Access                          |
| Regional ISP                   | 连接某个地区内的多个 ISP                                     |
| Tier-1 ISP                     | 位于 ISP Hierarchy 最上层的大规模 ISP                        |
| Customer-Provider Relationship | Customer ISP 付费给 Provider ISP，以获得更广泛的 Connectivity |
| PoP                            | Customer ISP 接入 Provider ISP 的连接地点                    |
| Multi-homing                   | 同时连接多个 Provider ISPs，提高 Reliability                 |
| Peering                        | 不同 Networks 直接连接并交换 Traffic                         |
| IXP                            | 让多个 Networks 进行 Peering 的共同基础设施                  |
| Content Provider Network       | Content Provider 自己建立的 Network，用于传输自身服务的 Traffic |

**6. 一句话总结**

**The Internet is not a single network, but a network of interconnected networks.**

Internet 并不是一个单独的 Network，而是由不同的 ISPs 和 Content Provider Networks 互相连接而形成的全球性 Network。

这一节不需要记住具体有多少个 ISP、IXP 或 Google Data Centers。重点是理解这些 Network **为什么需要互相连接、如何连接，以及这样连接有什么好处**。

> 你家里的 Laptop、Smartphone 等 End Systems 通过 WiFi 连接到 Home Router，Home Network 再通过 Fiber Optic Cable 等方式连接到 Access ISP，例如 Unifi、Maxis 和 TIME。
>
> 不过，在现实中，**一家 ISP 不一定只属于一个 Tier，它可以同时承担 Access ISP 和 Regional ISP 的角色。**
>
> **1. Malaysia 的 ISP Hierarchy**
>
> | ISP Level    | 真实例子                                       | 主要职责                                   |
> | ------------ | ---------------------------------------------- | ------------------------------------------ |
> | Access ISP   | Unifi、Maxis、TIME、CelcomDigi                 | 为家庭和个人提供 Internet Access           |
> | Regional ISP | TM Global、TIME Wholesale、Singtel             | 为其他 ISP 提供国内及区域性的 Connectivity |
> | Tier-1 ISP   | NTT、Tata Communications、Arelion、Lumen、AT&T | 提供全球 Internet Connectivity             |
>
> 其中，TM Global 本身就是亚洲大型 Regional ISP 之一。
>
> **2. Regional ISP 到底是什么？**
>
> 以 Telekom Malaysia (TM) 为例，它拥有两种不同类型的业务：
>
> | 业务      | Customer       | 提供的服务                    |
> | --------- | -------------- | ----------------------------- |
> | Unifi     | 普通家庭、个人 | Internet Access               |
> | TM Global | 其他 ISP、企业 | IP Transit、国际 Connectivity |
>
> 你每个月付钱给 Unifi 来获得 Internet Access，而其他 ISP 也可以付钱给 TM Global，让自己的 Network 能够连接世界各地的 Networks。
>
> 这种服务称为 **IP Transit**。
>
> **3. Tier-1 ISP 又是什么？**
>
> 以下是几个真实的 Tier-1 ISP：
>
> | Tier-1 ISP          | 所属国家或起源 |
> | ------------------- | -------------- |
> | NTT                 | Japan          |
> | Tata Communications | India          |
> | Arelion             | Sweden         |
> | Lumen               | USA            |
> | AT&T                | USA            |
>
> 这些公司的 Network 覆盖多个国家和大洲。
>
> Tier-1 ISP 最重要的特征不是公司规模大，而是：
>
> **不需要向任何上游 ISP 购买 IP Transit，就能够通过自身 Network 和 Settlement-free Peering 到达整个 Internet。**
>
> **4. Access ISP 一定要经过 Regional ISP 吗？**
>
> 不一定。例如，根据公开的 BGP Routing Data，Maxis 就拥有连接 NTT 和 Tata Communications 的 Upstream Connections。
>
> 所以，以下结构都是可能的：
>
> ![CleanShot 2026-12-01 at 2.58.21 PM@2x](./assets/cleanshot/cleanshot-2026-12-01-at-2.58.21-pm@2x.png)
>
> 顺便一提，Malaysia 也有自己的 IXP，叫作 [Malaysia Internet Exchange (MyIX)](https://myix.my/?utm_source=chatgpt.com)。Maxis、TM 和 TIME 都参与其中。

## **1.4 Delay, Loss, and Throughput in Packet-Switched Networks**

*Page 32 — Introduction, before Section 1.4.1*

**1. What is this part about?**

在前面的 Section 1.1 至 1.3，我们主要学习了 Internet 的组成结构，以及数据如何通过 Packet Switching 从一个 End System 传送到另一个 End System。

从 Section 1.4 开始，作者不再只是关注**数据如何传送，而是开始关注数据传送的表现（Network Performance）。**

例如：

- 数据需要多久才能到达目的地？
- 数据在传送过程中会不会丢失？
- 每秒能够成功传送多少数据？

这三个问题分别对应 Delay、Loss 和 Throughput。

**2. What is the author trying to say?**

**2.1 Ideal Network vs. Real Network**

作者首先让我们想象一个完美的 Internet。

在理想情况下，我们希望能够在任意两个 End Systems 之间，立即传送任意数量的数据，而且不会丢失任何数据。

然而，由于现实世界的物理限制和有限的 Network Resources，这是不可能实现的。

| Characteristics | Ideal Network         | Real Network     |
| --------------- | --------------------- | ---------------- |
| Delay           | 0 秒，立即到达        | 需要时间         |
| Packet Loss     | 所有 Packets 成功到达 | Packets 可能丢失 |
| Throughput      | 无限                  | 有限             |

**2.2 Three fundamental problems**

![CleanShot 2026-12-02 at 12.53.23 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.53.23-am@2x.png)

**2.3 Why are these problems important?**

作者想表达一个更深层的观点：

虽然 Delay、Packet Loss 和有限的 Throughput 是 Computer Networks 的缺点，但正是因为这些问题的存在，我们才需要研究和设计各种 Networking Protocols、Algorithms 和 Technologies。

例如，如何减少 Delay、如何处理丢失的 Packets，以及如何提高 Throughput，都是 Computer Networking 的重要研究方向。

因此，接下来的 Section 1.4 将开始研究这些问题是如何产生的，以及如何通过数学方式衡量它们。

**3. What should you remember?**

| Term            | Key Question                  | Desired Performance |
| --------------- | ----------------------------- | ------------------- |
| **Delay**       | 数据需要多久才能到达？        | 越低越好            |
| **Packet Loss** | 有多少 Packets 没有成功到达？ | 越低越好            |
| **Throughput**  | 每秒实际成功传送多少数据？    | 越高越好            |

**Core takeaway:** Computer Networks 的任务不仅是将数据从 Source 传送到 Destination，还需要考虑传送的速度、可靠性和数据传送能力。

这一小段只是 Section 1.4 的 Introduction，目的是让你理解为什么需要学习这三个概念。目前不需要记忆任何公式。

### **1.4.1 Overview of Delay in Packet-Switched Networks**

**1. 这一节在讲什么？**

上一节介绍了 Packet Switching，也就是数据被分成多个 Packet，然后经过一系列 Router 和 Communication Link，最终到达 Destination。

但是，Packet 并不能瞬间到达 Destination。

例如，为什么玩 Online Game 时会有 Lag？为什么 Video Call 有时候会出现声音延迟？为什么网络繁忙时，网页加载会变慢？

这一节就是要解释：**一个 Packet 在网络中传输时，为什么会产生 Delay，以及这些 Delay 来自哪里。**

作者将 Delay 分为四种：

- Processing Delay
- Queuing Delay
- Transmission Delay
- Propagation Delay

这四种 Delay 共同组成 Nodal Delay。

**2. 理解 Packet 在 Router 中的旅程**

假设一个 Packet 需要经过以下路径：

![CleanShot 2026-12-02 at 10.10.25 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-10.10.25-am@2x.png)

我们现在只关注 Router A 到 Router B 这一段过程。

当 Packet 到达 Router A 后，Router A 需要检查 Packet、安排它排队、发送它，最后 Packet 的 Bits 通过 Link 到达 Router B。

![CleanShot 2026-12-02 at 10.10.47 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-10.10.47-am@2x.png)

![CleanShot 2026-12-02 at 10.12.07 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-10.12.07-am@2x.png)

**3. Four Types of Delay**

**3.1 Processing Delay**

**Router 检查和处理 Packet 所需要的时间。**

当 Packet 到达 Router A 时，Router 并不知道应该直接把它送往哪里，因此需要读取 Packet 的 Header。

Header 是 Packet 中包含控制信息的部分，例如 Destination IP Address。

Router 需要检查 Header、决定使用哪一个 Outbound Link（向外发送数据的 Link），以及可能检查数据是否存在 Bit-level Error。

完成这些工作所花费的时间，就是 Processing Delay。

通常为 Microseconds 或更短。

**3.2 Queuing Delay**

**Packet 等待被发送所需要的时间。**

Router 同时可能收到来自许多不同设备的 Packet。如果多个 Packet 都需要使用同一个 Outbound Link，它们就可能需要排队。

Router 会使用 Buffer（一块临时储存 Packet 的 Memory）来保存等待发送的 Packet。

![CleanShot 2026-12-02 at 10.11.16 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-10.11.16-am@2x.png)

假设你的 Packet 是 P4，那么它需要等待前面的 Packet 被发送完毕。

- 网络空闲：Queuing Delay 可以为 0。
- 网络繁忙：Queuing Delay 增加。
- 网络严重拥堵：Packet 可能需要等待很长时间。

这也是为什么同一个网络，有时候很快，有时候却很慢。

Processing Delay 和 Queuing Delay 都发生在 Packet 开始被发送到 Outbound Link 之前。

**3.3 Transmission Delay**

**将一个 Packet 的所有 Bits 送入 Link 所需要的时间。**

假设一个 Packet 包含 8,000 Bits，而 Router 每秒可以向 Link 发送 1,000,000 Bits。

Router 不可能在同一瞬间将所有 Bits 发送出去，而是需要按照一定的 Transmission Rate 进行发送。

公式：

\[ \boxed{d_{trans}=\frac{L}{R}} \]

其中：

| Symbol        | Meaning                       |
| ------------- | ----------------------------- |
| \(L\)         | Packet Size（bits）           |
| \(R\)         | Transmission Rate（bits/sec） |
| \(d_{trans}\) | Transmission Delay（seconds） |

例如：

\[ d_{trans}=\frac{8000}{1000000}=8\ ms \]

也就是说，Router 需要 8 ms 才能将整个 Packet 的所有 Bits 送入 Link。

**注意：此时最后一个 Bit 只是刚刚进入 Link，并不代表整个 Packet 已经到达 Router B。**

**3.4 Propagation Delay**

**一个 Bit 从 Link 的起点移动到终点所需要的时间。**

当 Bit 被送入 Link 后，它会以电信号、光信号等形式传播到另一端。

这个传播过程也需要时间。

公式：

\[ \boxed{d_{prop}=\frac{d}{s}} \]

| Symbol       | Meaning                         |
| ------------ | ------------------------------- |
| \(d\)        | Link 的物理长度（meters）       |
| \(s\)        | Propagation Speed（meters/sec） |
| \(d_{prop}\) | Propagation Delay（seconds）    |

假设两个 Router 之间的距离为 1,000 km，Propagation Speed 为 \(2\times10^8\) m/s。

\[ d_{prop}=\frac{1000000}{2\times10^8}=5\ ms \]

这意味着每一个 Bit 从 Router A 传播到 Router B，都需要 5 ms。

Propagation Speed 取决于 Physical Medium，例如 Fiber Optic Cable 或 Copper Wire，通常接近光速。

**4. Transmission Delay vs Propagation Delay**

这是作者在这一节中特别强调的区别，也是初学者最容易混淆的地方。

作者在 Figure 1.18 使用了一个 Caravan Analogy，也就是收费站和车队的例子。

![CleanShot 2026-12-02 at 10.13.06 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-10.13.06-am@2x.png)

![CleanShot 2026-12-02 at 10.13.40 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-10.13.40-am@2x.png)

在这个比喻中：

| 现实世界             | Computer Networking |
| -------------------- | ------------------- |
| 一辆车               | Bit                 |
| 整个车队             | Packet              |
| 收费站               | Router              |
| 高速公路             | Link                |
| 收费站放行车辆的速率 | Transmission Rate   |
| 汽车行驶速度         | Propagation Speed   |

注意，第一辆车不需要等待最后一辆车通过收费站才开始行驶。同样，Packet 的第一个 Bit 可以在其他 Bits 还未被发送完之前，就已经开始传播。

**两者的本质区别**

|                        | Transmission Delay | Propagation Delay  |
| ---------------------- | ------------------ | ------------------ |
| 关注什么？             | 将数据送入 Link    | 数据在 Link 中移动 |
| 公式                   | \(L/R\)            | \(d/s\)            |
| Packet 越大            | 增加               | 不变               |
| Transmission Rate 越高 | 减少               | 不变               |
| 距离越远               | 不变               | 增加               |

因此，即使你的 Internet Plan 从 100 Mbps 升级到 1 Gbps，也不代表 Propagation Delay 会减少。

**5. Total Nodal Delay**

Nodal Delay 是一个 Packet 在某个 Node 的处理、排队、发送以及传播到下一个 Node 所花费的总时间。

\[ \boxed{d_{nodal}=d_{proc}+d_{queue}+d_{trans}+d_{prop}} \]

举一个简单的例子：

![CleanShot 2026-12-02 at 10.14.32 AM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-10.14.32-am@2x.png)

如果 Packet 经过多个 Router，这些 Nodal Delays 就会不断累积。

不过，四种 Delay 并不是永远占据相同的比例。例如，长距离的 Satellite Link 可能主要受到 Propagation Delay 的影响，而低 Transmission Rate 的 Link 则可能主要受到 Transmission Delay 的影响。

**6. 作者真正想表达什么？**

作者想让你建立一个分析 Network Performance 的基本思维：

**网络慢，并不一定是因为 Internet Speed 不够快。**

不同的 Delay 有不同的产生原因，也需要不同的解决方法。

| 问题                   | 对应的 Delay       |
| ---------------------- | ------------------ |
| Router 处理能力不足    | Processing Delay   |
| Network Congestion     | Queuing Delay      |
| Transmission Rate 太低 | Transmission Delay |
| Server 距离太远        | Propagation Delay  |

只有理解 Delay 的来源，才能判断网络为什么慢，以及应该如何改善它。

**7. What should you remember?**

复习时，只需要掌握以下核心知识。

| Delay              | 核心定义                     | 记忆关键词 |
| ------------------ | ---------------------------- | ---------- |
| Processing Delay   | 处理 Packet 的时间           | 检查       |
| Queuing Delay      | 等待发送的时间               | 排队       |
| Transmission Delay | 将所有 Bits 送入 Link 的时间 | 发送       |
| Propagation Delay  | Bit 在 Link 中传播的时间     | 移动       |

三个必须记住的公式：

\[ d_{trans}=\frac{L}{R} \]

\[ d_{prop}=\frac{d}{s} \]

\[ d_{nodal}=d_{proc}+d_{queue}+d_{trans}+d_{prop} \]

**最重要的是理解 Transmission 和 Propagation 的区别，而不是单纯背诵公式。** Transmission 关注多久才能把数据全部送出去，Propagation 关注数据送出去后多久才能到达另一端。

### **1.4.2 Queuing Delay and Packet Loss**

**1. 这一节在讲什么？**

在上一节（1.4.1），我们学习了构成 Nodal Delay 的四种 Delay：

\[ d_{nodal}=d_{proc}+d_{queue}+d_{trans}+d_{prop} \]

这一节，作者专门深入探讨其中最复杂、最难预测的 **Queuing Delay**，以及它与 **Packet Loss** 之间的关系。

作者主要想让你理解三个问题：

- 为什么不同的 Packet 会经历不同的 Queuing Delay？
- 什么因素决定 Queuing Delay 的大小？
- 为什么 Network Congestion 会导致 Packet Loss？

**2. Queuing Delay 为什么不固定？**

首先回顾一下，Queuing Delay 是一个 Packet 在 Queue 中等待被发送到 Outgoing Link 的时间。

假设有 5 个 Packet 同时到达 Router，而 Router 每发送一个 Packet 需要 1 ms。

![CleanShot 2026-12-02 at 12.44.19 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.44.19-pm@2x.png)

| Packet | Queuing Delay | 原因                 |
| ------ | ------------- | -------------------- |
| P1     | 0 ms          | 可以立即发送         |
| P2     | 1 ms          | 等待 P1              |
| P3     | 2 ms          | 等待前面 2 个 Packet |
| P4     | 3 ms          | 等待前面 3 个 Packet |
| P5     | 4 ms          | 等待前面 4 个 Packet |

虽然这些 Packet 的大小相同、经过相同的 Router 和 Link，但是它们经历的 Queuing Delay 却不同。

因此，Queuing Delay 通常需要通过 Statistical Measures 来描述，例如 Average Queuing Delay、Variance of Queuing Delay，以及 Delay 超过某个数值的概率。

**3. Traffic Intensity**

为了理解 Network 到底有多拥挤，作者引入了一个非常重要的概念：**Traffic Intensity**。

Traffic Intensity 用来衡量进入 Queue 的数据量与 Link 的发送能力之间的关系。

**3.1 Traffic Intensity 的计算公式**

\[ \boxed{\text{Traffic Intensity}=\frac{La}{R}} \]

| Symbol | 含义                              | Unit        |
| ------ | --------------------------------- | ----------- |
| \(L\)  | 每个 Packet 的大小                | bits        |
| \(a\)  | 每秒平均到达 Queue 的 Packet 数量 | packets/sec |
| \(R\)  | Link 的 Transmission Rate         | bits/sec    |
| \(La\) | 每秒平均到达 Queue 的数据量       | bits/sec    |

简单来说：

\[ \text{Traffic Intensity}=\frac{\text{数据进入的速率}}{\text{Link 发送数据的速率}} \]

**3.2 举个例子**

假设 Router 的 Outgoing Link 每秒可以发送 10,000 bits，而每个 Packet 的大小为 1,000 bits。

这意味着 Link 每秒可以发送 10 个 Packet。

![CleanShot 2026-12-02 at 12.44.59 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.44.59-pm@2x.png)

**3.3 Traffic Intensity 的三种情况**

| Traffic Intensity | 意义                 | 结果                   |
| ----------------- | -------------------- | ---------------------- |
| \(La/R < 1\)      | 进入速率小于发送能力 | Queue 通常可以逐渐清空 |
| \(La/R = 1\)      | 进入速率等于发送能力 | 没有多余的发送能力     |
| \(La/R > 1\)      | 进入速率大于发送能力 | Queue 会持续积累       |

作者提出了 Traffic Engineering 的一个基本原则：

**不要让 Traffic Intensity 大于 1。**

实际上，为了应对不稳定的 Traffic，最好还要留有一定的余量。

**4. Traffic Intensity 小于或等于 1，就不会有 Queuing Delay 吗？**

不一定。

作者想强调，除了平均 Arrival Rate，**Packet 到达的方式也很重要。**

假设 Link 每秒能够发送 1 个 Packet。

![CleanShot 2026-12-02 at 12.45.28 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.45.28-pm@2x.png)

两个 Scenario 的平均 Arrival Rate 都是 1 packet/sec，Traffic Intensity 也都是 1。

但是它们的 Queuing Delay 不一样。

现实中的 Network Traffic 通常是 Random Arrival，即 Packet 不会按照固定的时间间隔到达。

所以，**仅凭 Traffic Intensity 无法准确计算 Queuing Delay。**

**5. Traffic Intensity 与 Average Queuing Delay 的关系**

![CleanShot 2026-12-02 at 12.45.50 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.45.50-pm@2x.png)

![CleanShot 2026-12-02 at 12.46.06 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.46.06-pm@2x.png)

当 Traffic Intensity 接近 0 时，Link 大部分时间都是空闲的，所以 Packet 几乎不需要等待。

但是，当 Traffic Intensity 接近 1 时，Link 已经非常繁忙。即使 Traffic 只是稍微增加，也可能导致 Queuing Delay 大幅增加。

注意，这不是 Linear Relationship。

你可以想象一条已经非常拥挤的 Highway，只要多一些汽车进入，就可能产生严重的交通堵塞。

Network 也是同样的道理。

**6. Packet Loss**

前面作者为了简化分析，假设 Queue 拥有无限的容量。

但现实中，Router 的 Buffer（用于临时储存等待发送的 Packet 的空间）是有限的。

当 Packet 到达 Router 时，如果 Buffer 已经满了，Router 就可能不得不丢弃 Packet。这就是 **Packet Loss**。

![CleanShot 2026-12-02 at 12.46.43 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.46.43-pm@2x.png)

从 Sender 和 Receiver 的角度来看，就是 Sender 明明已经发送了 Packet，但是 Receiver 永远没有收到这个 Packet。

随着 Traffic Intensity 增加，Packet Loss 的概率也通常会增加。

后续章节会介绍如何通过 Retransmission 重新发送丢失的 Packet，从而实现 Reliable Data Transfer。

**7. 作者真正想表达什么？**

作者希望你理解，Network 的传输能力和储存能力都是有限的。当多个 Packet 竞争相同的 Network Resources 时，就可能出现以下情况：

![CleanShot 2026-12-02 at 12.47.01 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-12.47.01-pm@2x.png)

这也是为什么后续我们需要学习 Congestion Control，即如何控制数据发送速率，避免 Network 过度拥挤。

**8. What should you remember?**

| Concept                  | 你需要记住的内容                                             |
| ------------------------ | ------------------------------------------------------------ |
| Queuing Delay            | Packet 在 Queue 中等待被发送的时间。                         |
| Traffic Intensity        | \(La/R\)，衡量进入速率与发送能力的关系。                     |
| Traffic Intensity > 1    | 持续进入的数据超过 Link 的发送能力，导致 Queue 不断积累。    |
| Traffic Intensity 接近 1 | 在 Random Arrival 的情况下，Average Queuing Delay 会急剧增加。 |
| Bursty Arrival           | 即使平均进入速率不超过发送能力，也可能产生 Queuing Delay。   |
| Packet Loss              | Buffer 容量有限，当 Buffer 满时，Packet 可能被丢弃。         |

**一句话总结：** 当 Packet 到达的速度超过 Link 及时发送它们的能力时，Packet 就需要排队等待；如果连等待的空间都没有了，就会发生 Packet Loss。

### **1.4.3 End-to-End Delay**

**1. 这一节在讲什么？**

在 1.4.1 中，作者介绍了一个 Packet 在经过单个 Router 时，会经历的四种 Delay。

但是，在现实的 Internet 中，一个 Packet 通常需要经过多个 Router，才能到达 Destination。

因此，这一节主要回答三个问题：

- 一个 Packet 从 Source 到 Destination，总共需要多少时间？
- 如何测量现实网络中的 Delay？
- 除了之前介绍的四种 Delay，还有哪些额外的 Delay？

**2. What is End-to-End Delay?**

**End-to-End Delay** 指一个 Packet 从 Source 开始发送，到 Destination 完整接收到该 Packet 所需要的总时间。

![CleanShot 2026-12-02 at 1.48.49 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-1.48.49-pm@2x.png)

每经过一个 Link，Packet 都会累积新的 Delay。整条路径上的 Delay 加起来，就是 End-to-End Delay。

先简单回顾之前学习的四种 Delay：

| Delay              | 含义                                           |
| ------------------ | ---------------------------------------------- |
| Processing Delay   | 检查 Packet 并决定往哪里发送所需的时间         |
| Queuing Delay      | 等待前面的 Packet 发送完毕所需的时间           |
| Transmission Delay | 将整个 Packet 的所有 bits 放入 Link 所需的时间 |
| Propagation Delay  | 信号从 Link 的一端移动到另一端所需的时间       |

之前学习的 Nodal Delay 是：

\[ d_{nodal}=d_{proc}+d_{queue}+d_{trans}+d_{prop} \]

而 End-to-End Delay 就是整条路径上所有相关 Nodal Delay 的总和。

**2.1 End-to-End Delay 的计算公式**

为了简化计算，作者假设：

- Source 和 Destination 之间有 \(N-1\) 个 Router，因此有 \(N\) 个 Link。
- Network 没有 Congestion，因此忽略 Queuing Delay。
- 每一段路径的 Processing Delay、Transmission Delay 和 Propagation Delay 都相同。

因此，作者给出了 Equation 1.2：

\[ \boxed{d_{end-end}=N(d_{proc}+d_{trans}+d_{prop})} \]

其中：

\[ d_{trans}=\frac{L}{R} \]

- \(N\)：Link 的数量
- \(L\)：Packet Size（bits）
- \(R\)：Transmission Rate（bits/sec）

**注意：N 是 Link 的数量，而不是 Router 的数量。**

**2.2 举个例子**

假设有两个 Router、三个 Link，每段路径的 Delay 如下：

| Delay              | Time   |
| ------------------ | ------ |
| Processing Delay   | 0.1 ms |
| Queuing Delay      | 0 ms   |
| Transmission Delay | 1 ms   |
| Propagation Delay  | 2 ms   |
| Total Nodal Delay  | 3.1 ms |

![CleanShot 2026-12-02 at 1.49.17 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-1.49.17-pm@2x.png)

在现实中，每个 Router 和 Link 的 Delay 不一定相同，而且可能存在 Queuing Delay。因此，更通用的计算方式是将每段路径实际产生的四种 Delay 分别加起来。

**3. Traceroute**

之前我们只是通过数学公式计算 Delay。那么，在现实的 Internet 中，我们如何知道 Packet 经过了哪些 Router，以及经历了多少 Delay？

作者介绍了一个叫 **Traceroute** 的工具。

Traceroute 是一个 Network Diagnostic Tool，用于查看：

- 从 Source 到 Destination 经过哪些 Router。
- 这些 Router 的 IP Address。
- Source 与每个 Router 之间的 Round-Trip Time（RTT）。

**3.1 What is Round-Trip Time (RTT)?**

RTT 指从 Source 发送一个 Packet，到收到对应的 Reply 所经历的时间。

![CleanShot 2026-12-02 at 1.49.43 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-1.49.43-pm@2x.png)

| Concept          | 含义               |
| ---------------- | ------------------ |
| End-to-End Delay | 单程所需的时间     |
| Round-Trip Time  | 一来一回所需的时间 |

**3.2 How does Traceroute work?**

Traceroute 会发送一些特殊的 Packet，并为它们设置一个数字。这个数字在 IP 中称为 **Time to Live (TTL)**。

每经过一个 Router，该数字就会减 1。当数字变成 0 时，Router 就停止转发该 Packet，并向 Source 返回一个 Message。

![CleanShot 2026-12-02 at 1.53.26 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-1.53.26-pm@2x.png)

通过不断增加 TTL，Traceroute 就可以逐步发现沿途的 Router，并记录收到 Reply 所需的时间。书中的 Traceroute 对每个位置进行三次测量。

> 这里有一个重要的区别：
>
> - **ICMP Time Exceeded**：中途的 Router 告诉 Source，Packet 的 TTL 已经耗尽。
> - **Destination Reply**：Destination 返回特定类型的 Reply，让 Traceroute 知道已经到达终点。
>
> 所以，Traceroute 不需要提前知道有多少个 Hop。它会不断增加 TTL，直到收到代表到达 Destination 的 Reply，或者达到预设的 Maximum Hop Limit（常见默认值为 30）。
>
> 注意：
>
> 在 Packet-Switched Network 中，即使 Source 和 Destination 相同，不同的 Packet 也不一定经过相同的 Route。
>
> <img src="./assets/cleanshot/cleanshot-2026-12-02-at-1.55.43-pm@2x.png" alt="CleanShot 2026-12-02 at 1.55.43 PM@2x" style="zoom:50%;" />
>
> Traceroute 可能会推断出：
>
> ![CleanShot 2026-12-02 at 1.54.55 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-1.54.55-pm@2x.png)
>
> 这条推断出来的 Route，甚至可能不是真实存在的完整 Route。
>
> 因此，也有一种改进版的工具叫 **Paris Traceroute**，专门减少这类测量问题。

**3.3 如何理解 Traceroute 的结果？**

你可以在 MacBook 的 Terminal 中运行：

```
traceroute google.com
```

假设得到以下结果（教学示例）：

| Hop  | IP Address   | RTT 1 | RTT 2 | RTT 3 |
| ---- | ------------ | ----- | ----- | ----- |
| 1    | 192.168.1.1  | 1 ms  | 2 ms  | 1 ms  |
| 2    | 10.0.0.1     | 5 ms  | 6 ms  | 5 ms  |
| 3    | 203.0.113.1  | 12 ms | 10 ms | 11 ms |
| 4    | 198.51.100.1 | 80 ms | 78 ms | 79 ms |
| 5    | 198.51.100.2 | 75 ms | 76 ms | 77 ms |

Hop 表示沿途经过的第几个网络节点。

作者希望你注意两个现象：

**现象一：RTT 不一定越来越大。**

例如 Hop 5 的 RTT 比 Hop 4 更小。这是因为每次测量使用不同的 Packet，而 Queuing Delay 会不断变化。

**现象二：RTT 可能突然大幅增加。**

在实际例子中，Router 7 到 Router 8 的 RTT 从几毫秒增加到约 78 ms。这是因为两者之间存在横跨 Atlantic Ocean 的 Fiber-Optic Link，产生了较大的 Propagation Delay。

```bash
1 gw-vlan-2451.cs.umass.edu (128.119.245.1) 1.899 ms 3.266 ms 3.280 ms
2 j-cs-gw-int-10-240.cs.umass.edu (10.119.240.254) 1.296 ms 1.276 ms 1.245 ms
3 n5-rt-1-1-xe-2-1-0.gw.umass.edu (128.119.3.33) 2.237 ms 2.217 ms 2.187 ms
4 core1-rt-et-5-2-0.gw.umass.edu (128.119.0.9) 0.351 ms 0.392 ms 0.380 ms
5 border1-rt-et-5-0-0.gw.umass.edu (192.80.83.102) 0.345 ms 0.345 ms 0.344 ms
6 nox300gw1-umass-re.nox.org (192.5.89.101) 3.260 ms 0.416 ms 3.127 ms
7 nox300gw1-umass-re.nox.org (192.5.89.101) 3.165 ms 7.326 ms 7.311 ms
8 198.71.45.237 (198.71.45.237) 77.826 ms 77.246 ms 77.744 ms
9 renater-lb1-gw.mx1.par.fr.geant.net (62.40.124.70) 79.357 ms 77.729 79.152 ms
10 193.51.180.109 (193.51.180.109) 78.379 ms 79.936 80.042 ms
11 * 193.51.180.109 (193.51.180.109) 80.640 ms *
12 * 195.221.127.182 (195.221.127.182) 78.408 ms *
13 195.221.127.182 (195.221.127.182) 80.686 ms 80.796 ms 78.434 ms
14 r-upmc1.reseau.jussieu.fr (134.157.254.10) 78.399 ms * 81.353 ms
```

另外，Traceroute 中的 `*` 表示在等待时间内没有收到对应的 Reply，不一定意味着该 Router 无法正常转发普通 Packet。

**4. End System, Application, and Other Delays**

作者最后提醒我们：现实中并不只有之前介绍的四种 Delay。

还有一些 Delay 会发生在 End System 或 Application 中。

**4.1 Shared Medium Delay**

例如，多个设备共同使用同一个 WiFi Network。

由于大家共享同一个无线传输资源，你的设备可能需要等待合适的时机才能发送 Packet，因此产生额外的 Delay。

![CleanShot 2026-12-02 at 1.57.12 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-1.57.12-pm@2x.png)

**4.2 Media Packetization Delay**

例如，当你使用 Zoom 进行 Video Call 时，Application 需要先收集并编码声音和画面，再将这些数据组成 Packet，才能发送到 Internet。

<img src="./assets/cleanshot/cleanshot-2026-12-02-at-1.52.17-pm@2x.png" alt="CleanShot 2026-12-02 at 1.52.17 PM@2x" style="zoom:60%;" />

在 Packet 发送之前，等待收集并填充数据所产生的 Delay，就是 Media Packetization Delay。

|          | Media Packetization Delay    | Processing Delay           |
| -------- | ---------------------------- | -------------------------- |
| 发生时间 | 形成 Packet 的过程中         | 处理已有的 Packet 时       |
| 主要原因 | 等待足够的数据组成 Packet    | 执行 Packet 相关的处理操作 |
| 例子     | 等待收集 20 ms 的 Audio Data | 检查 Header                |

**5. What is the author trying to say?**

作者想让你将观察 Network Delay 的角度，从单个 Router 扩展到整条 Network Path。

之前我们关注的是一个 Router 如何产生 Delay，现在我们关注的是一个 Packet 在整个旅程中如何累积 Delay。

同时，作者通过 Traceroute 告诉你，这些 Delay 不仅仅是理论上的数学概念，也是可以在现实网络中观察和测量的。

**6. What should you remember?**

| Concept                  | Key takeaway                                                 |
| ------------------------ | ------------------------------------------------------------ |
| Nodal Delay              | 单个 Node 及其 Outgoing Link 产生的 Delay                    |
| End-to-End Delay         | 从 Source 到 Destination 累积的总 Delay                      |
| End-to-End Delay Formula | \(N(d_{proc}+d_{trans}+d_{prop})\)，假设每段 Delay 相同且忽略 Queuing Delay |
| Traceroute               | 查看 Packet 经过的 Router，并测量 RTT                        |
| RTT                      | Packet 发送到收到 Reply 所需的时间                           |
| Variable Delay           | Queuing Delay 会随 Network Congestion 改变                   |
| Additional Delays        | End System 和 Application 也可能产生 Delay                   |

**这一节最重要的理解：**

一个 Packet 从 Source 到 Destination 并不是瞬间完成的。它每经过一个 Router 和 Link，都会累积 Delay，而这些 Delay 加起来，就是 End-to-End Delay。



### **1.4.4 Throughput in Computer Networks**

**1. 这一节在讲什么？**

前面几个小节，作者介绍了 Computer Network 中的 Delay 和 Packet Loss。而这一节介绍第三个重要的 Network Performance 指标：**Throughput**。

| 指标        | 衡量什么                         |
| ----------- | -------------------------------- |
| Delay       | 数据需要多久才能到达目的地？     |
| Packet Loss | 有多少 Packet 在传输过程中丢失？ |
| Throughput  | 每秒实际能够成功传送多少数据？   |

这一节主要想解决一个问题：当我们从 Server 下载文件时，究竟是什么决定了我们的实际下载速度？

**2. 什么是 Throughput？**

**Throughput 是 Receiver 在单位时间内实际接收到的数据量**，通常以 bits per second（bps）作为单位。

例如，你正在从 Server 下载一个大型 Video File。

假设你的 Computer 每秒收到 20 Megabits 的数据，那么你的 Throughput 就是 20 Mbps。

作者将 Throughput 分为两种：

**2.1 Instantaneous Throughput**

某一时刻的实际数据接收速率。

例如，你在下载文件时，看到下载速度不断变化：

![CleanShot 2026-12-02 at 2.19.46 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-2.19.46-pm@2x.png)

**2.2 Average Throughput**

整个数据传输过程中，平均每秒接收到的数据量。

\[ \text{Average Throughput}=\frac{F}{T} \]

其中：

- \(F\)：文件大小（bits）。
- \(T\)：接收完整文件所花费的时间（seconds）。

例如，一个 800 Megabits 的文件花费了 10 秒下载：

\[ \frac{800}{10}=80\text{ Mbps} \]

那么 Average Throughput 就是 80 Mbps。

**3. 什么决定了 Throughput？**

这是这一节最重要的部分。

首先，需要理解两个 Terminology：

| Terminology       | 含义                            |
| ----------------- | ------------------------------- |
| Transmission Rate | 一个 Link 每秒能够传输多少 bits |
| Bottleneck Link   | 限制整个数据传输速率的 Link     |

**3.1 当 Network 只有两个 Links**

假设 Server 正在向 Client 传输一个大型文件。

![CleanShot 2026-12-02 at 2.20.29 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-2.20.29-pm@2x.png)

虽然 Server 每秒能够发送 2 Megabits 的数据，但是 Router 每秒只能通过第二个 Link 传送 1 Megabit 的数据给 Client。

所以 Client 每秒最多只能收到 1 Megabit。

因此：

\[ \text{Throughput}=\min(R_s,R_c) \]

这里的第二个 Link 就是 **Bottleneck Link**。

你可以把数据想象成水，而 Link 就是水管。即使前面的水管非常粗，只要后面有一条很细的水管，整个系统的水流量就会受到限制。

**3.2 当 Network 有多个 Links**

同样的原理也适用于多个 Links。

![CleanShot 2026-12-02 at 2.20.47 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-2.20.47-pm@2x.png)

即使其他 Links 的 Transmission Rate 非常高，整个传输过程的 Throughput 仍然受到 10 Mbps 的 Link 限制。

因此，在没有其他 Network Traffic 干扰的理想情况下：

\[ \boxed{\text{Throughput}\approx\min(R_1,R_2,\ldots,R_N)} \]

**4. 如何计算 File Transfer Time？**

当我们知道 Throughput 后，就可以估算下载一个大型文件需要多长时间。

\[ \text{Transfer Time}\approx\frac{F}{\text{Throughput}} \]

书中的例子：

| Parameter     | Value       |
| ------------- | ----------- |
| MP3 File Size | 32 Megabits |
| Server Link   | 2 Mbps      |
| Client Link   | 1 Mbps      |
| Throughput    | 1 Mbps      |

所以：

\[ T\approx\frac{32}{1}=32\text{ seconds} \]

注意，这只是一个估算值，因为它没有完整考虑 Store-and-Forward Transmission、Processing Delay 以及 Protocol 带来的影响。

**5. 在现实的 Internet 中，Bottleneck 通常在哪里？**

**5.1 Access Network**

回顾之前学习过的两个概念：

- **Access Network：** 将 End System 连接到 Internet 的 Network。
- **Network Core：** Internet 内部由大量高速 Routers 和 Links 组成的 Network。

![CleanShot 2026-12-02 at 2.21.23 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-2.21.23-pm@2x.png)

![CleanShot 2026-12-02 at 2.21.36 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-2.21.36-pm@2x.png)

作者在 Figure 1.21(a) 中解释，Internet 的 Network Core 通常拥有高速 Links，因此限制 Throughput 的往往是 Server 或 Client 的 Access Network。

例如，你家里的 Internet Plan 是 100 Mbps，即使 Network Core 支持非常高的 Transmission Rate，你的下载速度也不会因此超过自己 Access Link 的容量。

> **ISP 可以 "控制 " Throughput 来提供不同的 Internet Plan** by Rate Limiting (限制每秒允许传输的数据量）

**6. Throughput 也受到其他 Network Traffic 的影响**

前面的例子都有一个假设：整个 Network 只有你一个人在传输数据。

但现实中，很多人会同时使用同一个 Link。

作者在 Figure 1.21(b) 中举了一个例子：10 个 Clients 同时从 10 个 Servers 下载文件，并且共享 Network Core 中的一个 Link。

![CleanShot 2026-12-02 at 2.22.33 PM@2x](./assets/cleanshot/cleanshot-2026-12-02-at-2.22.33-pm@2x.png)

虽然 Shared Link 的 Transmission Rate 是 5 Mbps，比每个 Client 的 1 Mbps 更高，但是因为有 10 个 Downloads 同时使用它，每个 Download 只能分到 500 kbps。

> 这并不是说每个 Packet 以 500 kbps 进行传输，而是：
>
> - **每个 Packet 正在传输时：** 5 Mbps。
> - **每个 Download 长时间平均下来：** 500 kbps（假设平均分享）。

因此，Shared Link 反而成为了 Bottleneck Link。

这说明，**Bottleneck Link 不一定是 Transmission Rate 最低的 Link，也可能是被太多 Data Flows 共享的 Link。**

**7. Delay 和 Throughput，哪个比较重要？**

不同的 Application 有不同的需求。

| Application         | Low Delay  | High Throughput      |
| ------------------- | ---------- | -------------------- |
| Voice Call          | 非常重要   | 达到所需速率即可     |
| Video Conference    | 非常重要   | 需要足够且稳定的速率 |
| Large File Download | 相对不重要 | 非常重要             |

例如，进行 Video Call 时，你希望对方说话后能够立即听到声音。而下载一个大型文件时，你更关心整个文件多久能够下载完成。

因此，High Throughput 并不代表 Low Delay。

**8. What is the author trying to say?**

作者真正想传达的是：一个 Computer Network 的实际数据传输能力，不是由某一条 Link 的 Transmission Rate 单独决定的，而是取决于：

- 整个 End-to-End Path 上所有 Links 的 Transmission Rate。
- 其他 Data Flows 对 Network Resources 的占用。

即使 Network 中存在非常高速的 Links，也不代表整个 Network 的 Throughput 就一定很高。

**9. What should you remember?**

| Concept                  | Key Takeaway                                       |
| ------------------------ | -------------------------------------------------- |
| Throughput               | 单位时间内实际接收到的数据量                       |
| Instantaneous Throughput | 某一时刻的 Throughput                              |
| Average Throughput       | \(F/T\)                                            |
| Bottleneck Link          | 限制 End-to-End Throughput 的 Link                 |
| End-to-End Throughput    | 无其他 Traffic 时，约等于 \(\min(R_1,\ldots,R_N)\) |
| File Transfer Time       | 约等于 \(F/\text{Throughput}\)                     |
| Shared Link              | 其他 Data Flows 可能降低你的 Throughput            |

**最重要的一句话：Throughput 取决于整个传输路径中最受限制的部分，而不是最快的部分。**



## **1.5 Protocol Layers and Their Service Models**

**1. What is this part about?**

这部分主要提出一个问题：**Internet 是一个极其复杂的系统，我们应该如何组织、设计和理解它？**

在之前的章节中，我们已经了解到 Internet 由许多不同的组成部分构成：

| Component            | 作用                                          |
| -------------------- | --------------------------------------------- |
| Network Applications | 提供用户需要的功能，例如 Web Browsing、Email  |
| Network Protocols    | 定义设备之间如何进行通信                      |
| End Systems          | 发送和接收数据的设备，例如 Laptop、Server     |
| Packet Switches      | 负责转发 Packet，例如 Router                  |
| Physical Media       | 用于传输数据，例如 Optical Fiber、Copper Wire |

这些 Components 各自有不同的功能，却需要互相配合，才能让整个 Internet 正常运作。

因此，作者开始思考：有没有一种结构，能够帮助我们组织这个复杂的系统，并且让我们更容易理解它？

**2. What is the author trying to say?**

作者想引出一个非常重要的设计思想：**Layered Architecture**。

Layered Architecture 的基本思想是，将一个复杂的系统划分为多个 Layers，每个 Layer 负责特定的功能，并且与其他 Layers 互相配合。

![CleanShot 2026-12-03 at 12.21.48 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-12.21.48-pm@2x.png)

举一个额外的例子：在 Software Development 中，我们可以将一个复杂的 Backend Application 划分为 Controller Layer、Service Layer 和 DAO Layer。

这样，我们不需要一次理解整个系统，而是可以分别理解每个 Layer 的功能，以及它们之间如何配合。

Computer Networking 也采用类似的设计思想。

**3. What does the section title mean?**

| Terminology          | 简单理解                                                   |
| -------------------- | ---------------------------------------------------------- |
| Protocol             | 通信双方必须遵守的规则                                     |
| Protocol Layers      | 将不同功能的 Protocol 组织到不同的 Layers 中               |
| Service Model        | 一个 Layer 向上一个 Layer 提供什么功能，以及提供怎样的保证 |
| Network Architecture | 整个 Network 如何被组织，以及各个部分如何互相配合          |

这些概念会在接下来的 1.5.1 中正式展开。

### **1.5.1 Layered Architecture**

**1. 这一节在讲什么？**

在前面的章节中，作者介绍了 Internet 的各种组成部分，包括 End System、Router、Packet、Communication Link 和各种 Protocol。

但是，Internet 是一个非常复杂的系统。我们应该如何组织这些不同的功能，让整个系统更容易设计、理解和维护？

答案就是 **Layered Architecture**。

Layered Architecture 是一种系统设计方式：将一个复杂的系统划分成多个 Layer，每个 Layer 负责特定的任务，并且不同的 Layer 相互合作，完成整个系统的功能。

这一节也介绍了 Internet 的 Five-Layer Protocol Stack，这是整本书的知识框架。

**2. Understanding Layered Architecture**

**2.1 作者使用的例子：Airline System**

假设你要搭飞机去另一个国家，你需要经历多个不同的环节。

作者在 Figure 1.22 和 Figure 1.23（书本第 44 页）中，将整个 Airline System 划分成不同的 Layer。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-1.53.02-pm@2x.png" alt="CleanShot 2026-12-03 at 1.53.02 PM@2x" style="zoom:50%;" />

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-1.49.59-pm@2x.png" alt="CleanShot 2026-12-03 at 1.49.59 PM@2x" style="zoom:50%;" />

每个 Layer 都有自己的 Responsibility：

| Layer                  | Responsibility       |
| ---------------------- | -------------------- |
| Ticketing Layer        | 处理机票             |
| Baggage Layer          | 处理行李             |
| Gate Layer             | 安排乘客登机和下飞机 |
| Takeoff/Landing Layer  | 负责飞机起飞和降落   |
| Airplane Routing Layer | 负责飞机的飞行路线   |

每个 Layer 不需要自己完成所有事情，只需要做好自己的工作，并使用下一个 Layer 提供的 Service。

例如，Gate Layer 负责安排乘客登机，但不需要知道飞机如何起飞、如何飞行。这些事情由下面的 Layer 负责。

**2.2 每个 Layer 如何工作？**

这是作者想表达的一个非常重要的概念。

每个 Layer 通过两种方式提供 Service：

- 执行自己负责的任务。
- 使用直接位于自己下方的 Layer 所提供的 Service。

![CleanShot 2026-12-03 at 1.50.20 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-1.50.20-pm@2x.png)

这种设计意味着，上面的 Layer 不需要了解下面的 Layer 是如何实现功能的，只需要知道它能够提供什么 Service。

**3. 为什么要使用 Layered Architecture？**

**3.1 Reduce Complexity**

将一个复杂的系统拆分成多个较小的部分，让我们可以专注于理解其中一个部分，而不需要同时理解整个系统。

**3.2 Modularity**

Modularity 指的是将系统划分成具有明确 Responsibility、相对独立的部分。

假设 Airline 改变了登机方式：

| Before         | After          |
| -------------- | -------------- |
| 按座位号码登机 | 按乘客身高登机 |

虽然 Gate Layer 的 Implementation 改变了，但它提供的 Service 依然是安排乘客登机。

因此，其他 Layer 不需要跟着改变。

作者特别强调，需要区分两个概念：

| Terminology    | Meaning                  |
| -------------- | ------------------------ |
| Service        | 能够提供什么功能（What） |
| Implementation | 如何实现这个功能（How）  |

**只要一个 Layer 提供和依赖的 Service 保持不变，就可以修改它内部的 Implementation，而不需要修改其他 Layer。**

这使得复杂系统更容易维护和升级。

**4. Protocol Layering**

现在，作者将 Layered Architecture 的概念应用到 Computer Networking。

**Protocol Layering** 就是将 Network Protocol，以及实现这些 Protocol 的 Hardware 和 Software，组织到不同的 Layer 中。

回顾一下，Protocol 是通信双方必须遵守的规则，例如发送什么格式的数据、收到数据后应该执行什么操作。

不同的 Protocol 负责不同的通信任务，因此被安排在不同的 Layer 中。

这里还有两个重要的 Terminology：

| Terminology    | Meaning                                  |
| -------------- | ---------------------------------------- |
| Service Model  | 一个 Layer 向上一个 Layer 提供的 Service |
| Protocol Stack | 不同 Layer 中的 Protocol 所组成的整体    |

**Protocol Layering 的缺点**

作者也指出，Layered Architecture 并不是完美的设计。

- **Duplicated Functionality：** 不同的 Layer 可能重复实现相同的功能，例如 Error Recovery。
- **Layer Dependency：** 某个 Layer 可能需要另一个 Layer 内部的信息，破坏了原本希望各个 Layer 相互独立的设计原则。

**5. Internet Five-Layer Protocol Stack**

这是本节最重要的知识点之一。作者在 Figure 1.24 中介绍了 Internet 的 Five-Layer Protocol Stack。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-1.53.27-pm@2x.png" alt="CleanShot 2026-12-03 at 1.53.27 PM@2x" style="zoom:=60%;" />

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-1.50.47-pm@2x.png" alt="CleanShot 2026-12-03 at 1.50.47 PM@2x" style="zoom:50%;" />

接下来，我们逐个理解这些 Layer。

**5.1 Application Layer**

**Responsibility：负责 Network Application 之间如何交换信息。**

例如，当 Browser 想向 Web Server 请求一个网页时，它可以使用 HTTP。

常见的 Protocol：

| Protocol | Function                                |
| -------- | --------------------------------------- |
| HTTP     | 请求和传输 Web Resource                 |
| SMTP     | 传输 Email                              |
| DNS      | 将 Domain Name 对应到 IP Address 等信息 |

Application Layer 的数据单位称为 **Message**。

**5.2 Transport Layer**

**Responsibility：负责将 Message 从一个 Application 传输到另一个 Application。**

Application Layer 负责定义通信的内容和规则，但它会使用 Transport Layer 提供的数据传输 Service。

主要有两个 Protocol：

| Feature            | TCP                 | UDP            |
| ------------------ | ------------------- | -------------- |
| Connection         | Connection-oriented | Connectionless |
| Reliable Delivery  | Yes                 | No             |
| Flow Control       | Yes                 | No             |
| Congestion Control | Yes                 | No             |

简单来说，TCP 会处理数据丢失、重新传输等问题，UDP 则提供更简单的数据传输 Service，不保证数据成功抵达。

Transport Layer 的数据单位称为 **Segment**（按照本书的命名方式）。

**5.3 Network Layer**

**Responsibility：负责将数据从 Source Host 传输到 Destination Host。**

例如，你的电脑需要发送数据到另一个国家的 Server，中间可能需要经过许多 Router.

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-1.51.15-pm@2x.png" alt="CleanShot 2026-12-03 at 1.51.15 PM@2x" style="zoom:50%;" />

Network Layer 负责跨越这些不同的 Network，将数据送往目的地。

主要的 Protocol 包括 IP 和各种 Routing Protocol。

Network Layer 的数据单位称为 **Datagram**。

**5.4 Link Layer**

**Responsibility：负责将数据从一个 Node 传输到下一个相邻的 Node。**

Node 在这里可以是 Host 或 Router。

Network Layer 负责整个旅程，而 Link Layer 负责旅程中的每一小段。

![CleanShot 2026-12-03 at 1.51.33 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-1.51.33-pm@2x.png)

注意，同一个 Datagram 在传输过程中，可以经过使用不同 Link Layer Protocol 的 Link。

常见的 Protocol 包括 Ethernet、WiFi 和 DOCSIS。

Link Layer 的数据单位称为 **Frame**。

**5.5 Physical Layer**

**Responsibility：负责将 individual bits 从一个 Node 实际传输到下一个 Node。**

计算机中的数据最终都是由 `0` 和 `1` 组成的，但是这些 `0` 和 `1` 如何在现实世界中移动？

不同的 Physical Media 会使用不同的方式来表示和传输 bits。

| Physical Media | 传输方式          |
| -------------- | ----------------- |
| Copper Wire    | Electrical Signal |
| Optical Fiber  | Optical Signal    |
| Wireless       | Radio Wave        |

Physical Layer 的数据单位是 **Bit**。

以上五个 Layer 的功能和数据单位来自本节第 46–48 页。

**6. 如何一起工作？**

为了帮助你理解，我使用一个简化的 Web Request 作为补充例子。

假设你的 Browser 使用 HTTP over TCP 向 Web Server 请求一个网页。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-1.52.01-pm@2x.png" alt="CleanShot 2026-12-03 at 1.52.01 PM@2x" style="zoom:50%;" />

发送时：

1. **Application Layer：** 使用 HTTP 生成 HTTP Request。
2. **Transport Layer：** 使用 TCP 提供 Reliable Data Transfer。
3. **Network Layer：** 使用 IP 将数据送往 Server Host。
4. **Link Layer：** 将数据传输到路径中的下一个 Node。
5. **Physical Layer：** 将 bits 表示为 Signal 并传输出去。

数据经过网络抵达 Server 后，再由下往上处理，最终交给 Server 的 Application。

**7. What is the author trying to say?**

作者并不是要你现在就掌握所有 Network Protocol 的具体 Implementation。

他真正想让你理解的是：

**Computer Network 虽然非常复杂，但它并不是一个混乱的系统。它具有明确的 Layered Architecture，每个 Layer 负责解决不同的通信问题，并通过使用下方 Layer 的 Service 来完成自己的任务。**

这也是为什么这本书叫作 *Computer Networking: A Top-Down Approach*。

整本书大致按照 Protocol Stack 从上往下进行讲解：先理解 Application Layer，再逐渐理解下面的 Layer 如何为它提供 Service。

**8. What should I remember?**

以下是这一节最值得记住的内容，可以作为复习笔记。

| Layer       | Responsibility             | Protocol                 | Data Unit |
| ----------- | -------------------------- | ------------------------ | --------- |
| Application | Application 通信           | HTTP, DNS, SMTP          | Message   |
| Transport   | Application-to-Application | TCP, UDP                 | Segment   |
| Network     | Host-to-Host               | IP                       | Datagram  |
| Link        | Node-to-Adjacent-Node      | Ethernet, WiFi           | Frame     |
| Physical    | 实际传输 bits              | Physical-layer Protocols | Bit       |

除此之外，需要记住四个核心概念：

- **Layered Architecture：** 将复杂系统划分成多个各司其职的 Layer。
- **Service Model：** 一个 Layer 向上方 Layer 提供什么 Service。
- **Protocol Stack：** 不同 Layer 中的 Protocol 所组成的整体。
- **Modularity：** 在 Service 保持不变的情况下，可以独立修改 Implementation。

现阶段，你不需要深入理解 TCP、UDP、IP 或 Ethernet 的具体工作原理。只需要清楚每个 Layer 为什么存在、负责什么，以及它们之间的关系。后面的章节会逐一深入介绍。

### **1.5.2 Encapsulation**

**1. What is this section about?**

上一节 1.5.1 Layered Architecture 介绍了 Internet 的 Five-Layer Protocol Stack，以及每个 Layer 的职责。

这一节则进一步解释：

**当一个 Application 想要发送数据给另一台 Computer 时，数据是如何经过不同的 Layer，被包装、传输，最后恢复成原始数据的？**

作者主要想介绍三个概念：

- Encapsulation
- De-encapsulation
- 不同 Network Device 所实现的 Protocol Layer

**2. What is Encapsulation?**

假设你的 Computer 想要发送一条 Message 给 Server：

```
Hello World
```

但是 Network 不能单纯地发送 `Hello World`，因为它还需要知道：

- 要发送给哪一台 Computer？
- 要交给哪一个 Application？
- 下一站应该发送给哪个 Network Device？
- 数据在传输过程中是否出现错误？

因此，每一个 Layer 都会根据自己的职责，为数据添加额外的信息。

这些额外的信息称为 **Header**。

**Encapsulation 就是一个 Layer 接收来自上一个 Layer 的数据，添加自己的 Header，再将它交给下一个 Layer 的过程。**

**3. How does Encapsulation work?**

![CleanShot 2026-12-03 at 2.43.51 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-2.43.51-pm@2x.png)

**Step 1 — Application Layer**

Application 产生想要发送的数据。

例如：

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.44.13-pm@2x.png" alt="CleanShot 2026-12-03 at 2.44.13 PM@2x" style="zoom:50%;" />

这个 Layer，数据称为 **Message**。

**Step 2 — Transport Layer**

Transport Layer 接收到 Message，然后添加 Transport Header。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.44.28-pm@2x.png" alt="CleanShot 2026-12-03 at 2.44.28 PM@2x" style="zoom:50%;" />

假设使用 TCP，Header 可以包含 Source Port、Destination Port、Checksum 等信息。

例如，Destination Port 可以帮助接收方将数据交给正确的 Application。

整个数据现在称为 **Segment**。

**Step 3 — Network Layer**

Network Layer 接收到整个 Segment，然后添加 IP Header。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.44.47-pm@2x.png" alt="CleanShot 2026-12-03 at 2.44.47 PM@2x" style="zoom:50%;" />

IP Header 包含 Source IP Address 和 Destination IP Address 等信息。

这些信息可以帮助 Router 将数据送往目标 Host。

整个数据现在称为 **Datagram**。

**Step 4 — Link Layer**

Link Layer 接收到整个 Datagram，然后添加自己的 Header。

假设这里使用 Ethernet：

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.45.06-pm@2x.png" alt="CleanShot 2026-12-03 at 2.45.06 PM@2x" style="zoom:50%;" />

thernet Header 包含 Source MAC Address 和 Destination MAC Address 等信息，用于将数据送往当前 Link 上的目标 Network Device。

整个数据现在称为 **Frame**。

**Step 5 — Physical Layer**

Physical Layer 负责将 Frame 中的 Bits 转换成可以在 Physical Medium 上传输的信号，例如电信号、光信号或无线信号。

到这里，数据才真正通过 Physical Medium 传输。

*以上使用 TCP 和 Ethernet 作为补充教学示例，并简化了 Header、Trailer 和数据分割等细节。*

**4. What are Header and Payload?**

这是作者在这一节特别强调的概念。

每个 Layer 的 Packet 通常包含两部分：

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.45.33-pm@2x.png" alt="CleanShot 2026-12-03 at 2.45.33 PM@2x" style="zoom:50%;" />

需要特别注意的是，**Payload 是一个相对的概念。** 不同 Layer 所看到的 Payload 是不同的。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.45.52-pm@2x.png" alt="CleanShot 2026-12-03 at 2.45.52 PM@2x" style="zoom:50%;" />

例如，对于 Network Layer 而言，整个 TCP Segment 都是它的 Payload，而不仅仅是 `Hello World`。

**5. What is De-encapsulation?**

当数据到达 Receiving Host 时，会进行相反的操作，称为 **De-encapsulation**。

每个 Layer 读取并移除属于自己的 Header，然后将剩余的数据交给上一个 Layer。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.46.33-pm@2x.png" alt="CleanShot 2026-12-03 at 2.46.33 PM@2x" style="zoom:67%;" />

**6. Does every Network Device have all five Layers?**

不是。这是 Figure 1.25 想表达的另一个重要概念。

![CleanShot 2026-12-03 at 2.47.22 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-2.47.22-pm@2x.png)

| Network Device    | 实现的 Layers | 原因                                                    |
| ----------------- | ------------- | ------------------------------------------------------- |
| Host              | Layer 1–5     | 需要产生、发送、接收和使用数据                          |
| Router            | Layer 1–3     | 需要读取 IP Header 来决定如何 Forward Packet            |
| Link-layer Switch | Layer 1–2     | 根据 Link Layer 的信息，例如 MAC Address，Forward Frame |

这是一般的 Network Device 分工模型。

**那么，当数据经过 Router 时会发生什么？**

![CleanShot 2026-12-03 at 2.47.38 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-2.47.38-pm@2x.png)

Router 通常不需要将数据拆解到 Application Layer，因为它的主要职责是 Forward Packet，而不是使用 Application 的数据。

这也就是为什么作者说 Internet 的大部分复杂功能集中在 Network Edge，也就是 End Systems。

**7. Analogy — 寄信**

作者使用了公司不同 Branch Office 之间寄送信件的例子来解释 Encapsulation。

<img src="./assets/cleanshot/cleanshot-2026-12-03-at-2.47.59-pm@2x.png" alt="CleanShot 2026-12-03 at 2.47.59 PM@2x" style="zoom:50%;" />

假设 Alice 想寄一封信给另一个 Branch Office 的 Bob。

首先，Alice 将信放入公司内部的信封，并写上 Bob 的名字和 Department。

然后，公司将整个内部信封放入另一个邮寄信封，并写上目标 Branch Office 的地址。

当信件到达目标 Branch Office 后，工作人员打开外部信封，将内部信封交给 Bob。最后，Bob 打开内部信封，取出原始信件。

这就是 Encapsulation 和 De-encapsulation 的基本思想。

**8. What should you remember?**

**① Encapsulation vs De-encapsulation**

|      | Encapsulation    | De-encapsulation   |
| ---- | ---------------- | ------------------ |
| 方向 | Top → Bottom     | Bottom → Top       |
| 操作 | 添加 Header      | 处理并移除 Header  |
| 目的 | 准备数据进行传输 | 恢复并交付原始数据 |

**② 不同 Layer 的数据名称**

| Layer             | Data Unit |
| ----------------- | --------- |
| Application Layer | Message   |
| Transport Layer   | Segment   |
| Network Layer     | Datagram  |
| Link Layer        | Frame     |
| Physical Layer    | Bits      |

**③ 不同 Device 实现的 Layers**

Host 实现五个 Layers，Router 通常实现底部三个 Layers，而 Link-layer Switch 通常实现底部两个 Layers。

**④ Encapsulation 不一定是一对一**

作者在本节最后也提醒，一个较大的 Message 可能被分成多个 Segments，而一个 Segment 也可能被分成多个 Datagrams，接收方需要进行重新组合。

目前只需要知道这个可能性，不需要深入学习具体机制。

**Summary**

作者想让你建立一个重要的 Networking Mental Model：

**Application 产生的数据并不是直接在 Internet 上传输的，而是由不同的 Protocol Layer 逐步添加各自所需要的控制信息。每个 Layer 利用这些信息完成自己的职责，最终让原始数据到达正确的 Application。**

这就是 Encapsulation 存在的意义，也是不同 Protocol Layer 能够协同工作的基础。

> 注意：
>
> 在 1.3.1 Packet Switching 中，作者告诉我们，一个较大的 Message 会被分成较小的 Packets，再通过 Network 传输。
>
> 而在 1.5.2 Encapsulation 中，作者进一步解释这些 Packets 是如何通过不同 Layer 形成的。
>
> **Example — 发送一张 Picture**
>
> 假设 Application 想要发送一张 4,000 bytes 的 Picture，并使用 TCP。
>
> 为了方便理解，假设 TCP 每次最多携带 1,000 bytes 的 Application Data。
>
> ![CleanShot 2026-12-03 at 2.50.19 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-2.50.19-pm@2x.png)
>
> **Segmentation vs Fragmentation vs Encapsulation**
>
> 这里其实涉及三个不同的概念。
>
> ![CleanShot 2026-12-03 at 2.52.03 PM@2x](./assets/cleanshot/cleanshot-2026-12-03-at-2.52.03-pm@2x.png)
>
> **Packet 是一个比较通用的术语。** 当我们不特别区分 Protocol Layer 时，可以用 Packet 来泛指在 Network 中传输的数据单位。

## **1.6 Networks Under Attack**

1\. Introduction

1\. What is this part about?

这一部分主要介绍为什么 **Network Security** 在 Computer Networking 中非常重要。

在前面的章节，作者解释了 Internet 的组成、数据如何传输，以及如何衡量 Network Performance。

但是，这些讨论主要集中在 Network 如何正常运作。现在，作者希望我们从另一个角度思考：

**如果有人故意破坏 Network 的正常运作，会发生什么？**

2\. What is the author trying to say?

2.1 Internet has become mission-critical

**Mission-critical** 指的是一个系统对于个人或组织的正常运作非常重要，一旦系统无法使用，就会造成严重影响。

例如：

| Organization | 对 Internet 的依赖            |
| ------------ | ----------------------------- |
| Banks        | Online Banking、资金转账      |
| Companies    | Business Operations、员工沟通 |
| Universities | Online Learning、学生管理     |
| Government   | 公共服务                      |
| Individuals  | 社交、工作、购物、娱乐        |

随着越来越多的设备连接到 Internet，我们对 Internet 的依赖也越来越大。

因此，Internet 的安全问题不再只是技术问题，也会影响现实生活。

2.2 The dark side of the Internet

Internet 为我们提供了很多便利，但同时也给了 Attacker 进行恶意活动的机会。

作者提到三个主要的问题：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.28.07-am@2x.png" alt="CleanShot 2026-12-04 at 10.28.07 AM@2x" style="zoom:50%;" />

2.3 What is Network Security?

**Network Security** 是一个研究如何保护 Computer Networks 免受恶意攻击的领域。

根据作者的解释，它主要关注三个方面：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.28.26-am@2x.png" alt="CleanShot 2026-12-04 at 10.28.26 AM@2x" style="zoom:50%;" />

作者特别强调第三点：与其等到 Network 被攻击之后才想办法解决，不如从一开始就设计一个能够抵抗这些攻击的 Network Architecture。

2.4 What is the purpose of this section?

由于我们目前还没有深入学习各种 Network Protocols，因此作者暂时不会详细解释攻击与防御的技术原理。

这一节只是希望我们先了解三个问题：

- What can go wrong?
- How are computer networks vulnerable?
- What are the common types of network attacks?

先认识问题，再学习解决问题的方法。更深入的 Network Security 知识将在后续章节，尤其是 Chapter 8 中学习。

2\. Malware

2.1 什么是 Malware？

**Malware（Malicious Software）** 是指为了破坏设备、窃取资料或进行其他恶意活动而设计的软件。

我们将设备连接到 Internet，是为了接收和发送数据。但是，Internet 不仅可以传输正常的数据，也可以传输具有恶意目的的程序。

当 Malware 感染你的 Host（例如电脑或手机）后，它可能：

- 删除你的文件。
- 窃取你的密码和个人资料。
- 记录你的键盘输入。
- 在你不知情的情况下控制你的电脑。
- 利用你的电脑攻击其他设备。

2.2 什么是 Self-replicating Malware？

Self-replicating Malware 是能够自行复制和传播的 Malware。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.29.28-am@2x.png" alt="CleanShot 2026-12-04 at 10.29.28 AM@2x" style="zoom:50%;" />

例如，一台电脑受到感染后，Malware 会尝试通过 Internet 感染其他电脑，而新感染的电脑又继续感染更多电脑。

感染数量可能呈现 Exponential Growth（例如 1 → 2 → 4 → 8 → 16）。

2.3 什么是 Botnet？

当大量受到感染的设备被同一个 Attacker 远程控制时，这些设备组成的 Network 就叫作 **Botnet**。

- Bot：一台被 Attacker 控制的设备，也称为 Zombie。
- Botnet：大量 Bot 组成的 Network。

即使你的电脑表面上正常运行，它也可能已经成为 Botnet 的一部分，并在后台发送 Spam Email 或攻击其他 Server。

3\. Denial-of-Service (DoS) Attack

3.1 什么是 DoS Attack？

DoS Attack 的目的是让正常用户无法使用某个 Network、Host 或 Service。

假设一个 Website 的 Server 每秒能够处理 100 个 Request。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.29.53-am@2x.png" alt="CleanShot 2026-12-04 at 10.29.53 AM@2x" style="zoom:50%;" />

当 Server 无法负担大量 Request 时，正常用户可能无法访问 Website。

注意：DoS Attack 不一定是为了窃取资料，它的主要目的是**阻止正常用户使用服务**。

3.2 三种 DoS Attack

书中介绍了三种主要类型：

| Attack               | 运作原理                                                     |
| -------------------- | ------------------------------------------------------------ |
| Vulnerability Attack | 利用 Software 或 Operating System 的缺陷，使 Service 停止运行。 |
| Bandwidth Flooding   | 发送大量 Packet，占满 Communication Link 的传输容量。        |
| Connection Flooding  | 建立大量 TCP Connection，耗尽 Server 的资源，使其无法接受正常 Connection。 |

三者的目的相同，但攻击的对象不同：Software 的缺陷、Network 的传输容量，以及 Server 的 Connection 资源。

Bandwidth Flooding 也与之前 Section 1.4.2 学习的概念有关。当 Packet 的到达速率持续超过 Link 的传输速率时，就会产生 Congestion、Queuing Delay 和 Packet Loss。

3.3 什么是 Distributed Denial-of-Service (DDoS)？

普通的 DoS Attack 可以来自单一设备，而 DDoS Attack 则来自多个分散的设备。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.30.15-am@2x.png" alt="CleanShot 2026-12-04 at 10.30.15 AM@2x" style="zoom:50%;" />

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.30.37-am@2x.png" alt="CleanShot 2026-12-04 at 10.30.37 AM@2x" style="zoom:50%;" />

Attacker 可以利用前面提到的 Botnet，让大量受到感染的设备同时攻击同一个 Server。

为什么 DDoS 更难防御？

因为 Attack Traffic 来自许多不同的设备，而不是单一来源，因此更难识别和阻止。

|                 | DoS            | DDoS           |
| --------------- | -------------- | -------------- |
| Attack Source   | 可以是单一设备 | 多台分散的设备 |
| Attack Capacity | 通常较低       | 通常较高       |
| 防御难度        | 相对较低       | 相对较高       |

4\. Packet Sniffing

4.1 什么是 Packet Sniffing？

Packet Sniffing 是指捕获并记录 Network 中传输的 Packet。

用于捕获 Packet 的 Software 或设备称为 **Packet Sniffer**。

![CleanShot 2026-12-04 at 10.31.31 AM@2x](./assets/cleanshot/cleanshot-2026-12-04-at-10.31.31-am@2x.png)

例如，你通过 Network 发送 Login Request，如果数据没有受到 Encryption 保护，Attacker 在捕获 Packet 后，就可能读取其中的 Username 和 Password。

Packet Sniffing 可以发生在 Wireless Network，也可以发生在 Wired Network。

它难以被发现，因为它属于 **Passive Attack**：Attacker 可以只接收和记录 Packet，而不主动发送 Packet。

4.2 Packet Sniffing 一定是恶意的吗？

不是。

例如 Wireshark 就是一种 Packet Sniffer，Software Engineer 和 Network Engineer 可以使用它来分析 Network Traffic、Debug Protocol 和排查 Network 问题。

工具本身并没有恶意，关键在于使用目的和是否获得授权。

4.3 如何防御？

主要方法是 Cryptography，特别是 Encryption。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.31.53-am@2x.png" alt="CleanShot 2026-12-04 at 10.31.53 AM@2x" style="zoom:50%;" />

Encryption 并不是阻止别人捕获 Packet，而是让未经授权的人即使捕获了数据，也无法轻易理解其内容。

5\. IP Spoofing

5.1 什么是 IP Spoofing？

Spoofing 指的是伪造身份或信息。

**IP Spoofing 是指伪造 Packet 中的 Source IP Address，使 Packet 看起来像是由另一台 Host 发送的。**

回顾 Section 1.5.2 Encapsulation，一个 IP Datagram 的 Header 包含 Source IP Address 和 Destination IP Address。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.32.15-am@2x.png" alt="CleanShot 2026-12-04 at 10.32.15 AM@2x" style="zoom:50%;" />

这就像有人寄信给你，却在信封上填写了其他人的寄件地址。

如果 Receiver 直接相信 Source IP Address，就可能错误地认为 Packet 来自可信任的设备。

5.2 如何防御？

需要使用 **End-point Authentication**。

Authentication 是验证身份的过程，End-point Authentication 的目的是确认正在与你通信的一方，确实是它声称的那一方。

你需要记住：Source IP Address 本身并不是可靠的身份认证证明。

6\. 为什么 Internet 本身存在这么多安全问题？

这是这一节最后非常重要的部分。

早期的 Internet 是基于一个假设设计的：连接到 Network 的用户彼此信任。

因此，早期 Internet Architecture 的设计更关注如何让设备之间进行通信，而不是如何防止恶意用户。

| 早期 Internet 的假设   | 现代 Internet 的现实     |
| ---------------------- | ------------------------ |
| 用户互相信任           | 用户可能互不信任         |
| 大家正常发送 Packet    | 有人故意发送恶意 Packet  |
| 用户声明的身份可以相信 | 身份可能被伪造           |
| Network 用于正常通信   | Network 也可能被用于攻击 |

随着 Internet 不断扩大，原本的信任假设已经不再适用。因此，我们需要额外的 Security Mechanism 来保护通信过程。

computer-networking-a-top-down-approach-9_compress (1).pdf



7\. 作者真正想表达什么？

作者不是要你现在就掌握所有 Attack 和防御技术，而是希望你建立一种 **Security Mindset**。

当你以后学习任何 Network Protocol 时，不仅要思考：

“这个 Protocol 是如何正常运作的？”

还要思考：

“如果有人故意不遵守规则，或者利用这些规则进行攻击，会发生什么？我们应该如何防御？”

一个设计良好的 Network 不应该只在所有用户都诚实的情况下正常工作，还应该考虑存在恶意用户时的安全问题。

8\. What should I remember?

| Key Terminology          | 必须记住的概念                             |
| ------------------------ | ------------------------------------------ |
| Malware                  | 具有恶意目的的软件。                       |
| Self-replicating Malware | 能够自行复制和传播的 Malware。             |
| Botnet                   | 大量被 Attacker 控制的设备组成的 Network。 |
| DoS                      | 使正常用户无法使用 Service。               |
| DDoS                     | 利用多个分散的设备进行 DoS Attack。        |
| Packet Sniffing          | 捕获并记录传输中的 Packet。                |
| IP Spoofing              | 伪造 Packet 的 Source IP Address。         |
| Encryption               | 防止未经授权的人理解数据内容。             |
| End-point Authentication | 验证通信对象的真实身份。                   |

**整节最重要的一句话：**

Internet 最初是基于用户互相信任的假设设计的，但现代 Internet 中的用户并不一定可信任，因此 Network Security 必须成为 Network Architecture 和 Protocol Design 的重要组成部分。

现阶段，你只需要理解这些 Attack 的目的、基本原理以及它们为什么能够发生，不需要深入学习具体的攻击和防御实现。Chapter 8 — Security in Computer Networks 会进一步讲解。



## 1.7 History of Computer Networking and the Internet

Sections 1.1 through 1.6 presented an overview of the technology of computer networking and the Internet. You should know enough now to impress your family and friends! However, if you really want to be a big hit at the next cock-
tail party, you should sprinkle your discourse with tidbits (to casually add small, interesting pieces of information, facts, or gossip into your conversation or writing to make it more engaging) about the fascinating history of the Internet [Segaller 1998].

### **1.7.1 The Development of Packet Switching: 1961–1972**

**1. 这一节在讲什么？**

这一节主要介绍现代 Internet 的起源，以及 Packet Switching 是如何被发明，并逐渐从一个理论概念发展成真实的 Computer Network。

作者主要围绕三个问题展开：

- 为什么当时需要发明 Packet Switching？
- 哪些研究人员为 Packet Switching 奠定了基础？
- Packet Switching 是如何促成 ARPAnet（现代 Internet 的前身）诞生的？

**2. 历史背景：为什么需要 Packet Switching？**

在 1960 年代初期，世界上最主要的通信网络是 Telephone Network。当时的 Telephone Network 主要使用 Circuit Switching。

回顾一下之前 Section 1.3 学习的两个概念：

- **Circuit Switching**：在通信开始之前，为双方预留固定的网络资源，直到通信结束。
- **Packet Switching**：将数据分成多个 Packet，按照实际需求使用共享的网络资源。

Circuit Switching 适合当时的 Telephone Network，因为语音通信通常需要持续、稳定的数据传输。

但是，随着 Computer 的发展，人们开始希望将不同地理位置的 Computer 连接起来，让用户能够远程使用其他 Computer 的计算资源。

问题在于，Computer 产生的 Network Traffic 与传统语音通信不同。

**什么是 Bursty Traffic？**

Bursty Traffic 指的是数据并不是持续产生的，而是在某些时间段突然产生大量数据，然后进入一段没有数据传输的时间。

例如，你通过自己的 Computer 远程操作另一台 Computer：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.53.26-am@2x.png" alt="CleanShot 2026-12-04 at 10.53.26 AM@2x" style="zoom:50%;" />

如果使用 Circuit Switching，即使你正在思考、等待，完全没有传输数据，网络仍然需要为你保留资源。

这就造成了资源浪费。

而 Packet Switching 允许其他用户在你没有发送数据的时候使用这些资源。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.53.44-am@2x.png" alt="CleanShot 2026-12-04 at 10.53.44 AM@2x" style="zoom:50%;" />

**这就是发明 Packet Switching 的主要动机：让网络资源的使用更加有效率，尤其是针对 Computer 产生的 Bursty Traffic。**

**3. Packet Switching 的诞生与发展**

**3.1 1961–1967：理论研究阶段**

当时世界上有三个研究团队，在彼此不知道对方研究的情况下，独立发展 Packet Switching 的相关技术。

| 研究机构                           | 研究人员                         | 主要贡献                                                     |
| ---------------------------------- | -------------------------------- | ------------------------------------------------------------ |
| MIT                                | Leonard Kleinrock                | 使用 Queuing Theory，从数学角度证明 Packet Switching 适合 Bursty Traffic。 |
| RAND Institute                     | Paul Baran                       | 研究如何使用 Packet Switching 实现可靠、安全的军事语音通信。 |
| National Physical Laboratory (NPL) | Donald Davies、Roger Scantlebury | 独立研究和发展 Packet Switching 的设计理念。                 |

这里的 **Queuing Theory** 是研究等待、排队以及资源分配的数学理论。例如，研究多个 Packet 同时到达 Router 时，需要等待多久才能被发送。

这三个研究团队的成果共同奠定了现代 Internet 的技术基础。

**3.2 1967–1969：ARPAnet 的诞生**

有了理论之后，研究人员开始尝试建立一个真正的 Packet-Switched Network。

美国的 Advanced Research Projects Agency（ARPA）推动了这项研究。

1967 年，Lawrence Roberts 提出了 ARPAnet 的整体建设计划。

**ARPAnet 是什么？**

ARPAnet 是早期使用 Packet Switching 技术的 Computer Network，也是现代公共 Internet 的直接前身。

1969 年底，ARPAnet 已经连接了四个研究机构。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.54.11-am@2x.png" alt="CleanShot 2026-12-04 at 10.54.11 AM@2x" style="zoom:50%;" />

研究人员第一次尝试从 UCLA 远程登录 SRI 的 Computer 时，系统甚至发生了 Crash。

虽然第一次尝试并不顺利，但这是 Computer Networking 发展的重要里程碑。

**3.3 1972：Protocol 和 Network Application 的出现**

到了 1972 年，ARPAnet 已经发展到大约 15 个 Node，并由 Robert Kahn 进行第一次公开展示。

这个时期出现了两个重要成果。

**① Network-Control Protocol (NCP)**

NCP 是 ARPAnet 的第一个 Host-to-Host Protocol。

虽然 Computer 已经通过 Network 连接起来，但它们仍然需要一套共同遵守的规则，才能互相交换数据。

NCP 就是当时提供这些通信规则的 Protocol。

**② E-mail**

有了 End-to-End Protocol 之后，开发人员就可以在 Network 的基础上开发 Network Application。

根据本书的叙述，Ray Tomlinson 在 1972 年编写了第一个 E-mail Program。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.54.41-am@2x.png" alt="CleanShot 2026-12-04 at 10.54.41 AM@2x" style="zoom:50%;" />

你可以看到，早期的 Computer Network 已经开始形成我们今天熟悉的模式：底层 Network 提供数据传输能力，Protocol 定义通信规则，而 Application 利用这些能力提供实际功能。

**4. 整个发展过程（Timeline）**

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.54.58-am@2x.png" alt="CleanShot 2026-12-04 at 10.54.58 AM@2x" style="zoom:50%;" />

**5. 作者真正想表达什么？**

作者并不只是想让你了解 Internet 的历史，而是希望你理解一种技术是如何诞生的。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-10.55.16-am@2x.png" alt="CleanShot 2026-12-04 at 10.55.16 AM@2x" style="zoom:50%;" />

现代 Internet 并不是一次性被发明出来的，而是研究人员不断发现问题、提出理论、实现技术和开发 Application 的结果。

**6. What should you remember?**

作为初学者，我认为你不需要刻意背诵所有研究人员的名字和年份。理解以下几个重点就足够了。

| Key Concept       | What to Remember                                          |
| ----------------- | --------------------------------------------------------- |
| Circuit Switching | 传统 Telephone Network 使用的通信方式，提前预留网络资源。 |
| Bursty Traffic    | Computer 的数据传输通常是不连续的。                       |
| Packet Switching  | 按照实际需求共享网络资源，更适合 Bursty Traffic。         |
| ARPAnet           | 现代 Internet 的直接前身，1969 年底拥有四个 Node。        |
| NCP               | ARPAnet 的第一个 Host-to-Host Protocol。                  |
| E-mail            | 早期 Network Application 的重要例子。                     |

**一句话总结：**

Packet Switching was developed to efficiently support bursty computer traffic, leading to the creation of ARPAnet, the predecessor of today's Internet.

本节最重要的不是记住历史，而是理解 **为什么现代 Internet 采用 Packet Switching，以及它最初是为了解决什么问题。**

### **1.7.2 Proprietary Networks and Internetworking: 1972–1980**

**1. 这一节在讲什么？**

这一节主要讲述 **Internet 如何从多个独立的 Computer Networks，逐渐发展成一个 Network of Networks，以及 TCP、UDP、IP 和 Ethernet 是如何诞生的。**

在上一节 1.7.1，研究人员主要解决的是：

> 如何让不同的 Computers 连接起来并交换数据？

而在这一节，研究人员面对的是一个新的问题：

> 如果世界上已经存在许多不同的 Networks，如何让这些 Networks 互相连接并交换数据？

这两个问题的区别非常重要。前者是建立 Computer Network，后者是实现 **Internetworking**。

**2. 什么是 Proprietary Networks？**

在 1970 年代初期，ARPAnet 是一个独立且封闭的 Network。

如果你想与 ARPAnet 中的 Computer 通信，你也必须接入 ARPAnet。

随着 Computer Networking 的发展，不同的公司、大学和研究机构开始建立自己的 Networks。

书中提到了以下例子：

| Network                  | 用途或特点                            |
| ------------------------ | ------------------------------------- |
| ARPAnet                  | 早期的 Packet-Switched Network        |
| ALOHANet                 | 使用无线信号连接 Hawaii 的大学        |
| Telenet                  | 基于 ARPAnet 技术的商业 Network       |
| Cyclades                 | France 开发的 Packet-Switched Network |
| Tymnet                   | 提供 Time-sharing 服务                |
| IBM SNA                  | IBM 开发的 Network Architecture       |
| Packet-radio Network     | 使用无线信号传输 Packets              |
| Packet-satellite Network | 使用 Satellite 传输 Packets           |

这些 Networks 各自发展，拥有自己的设计和通信规则。Proprietary Networks 通常指由特定组织开发或控制、采用自身技术或规则的 Networks。不过，上述独立 Networks 并不一定全部属于商业 Proprietary Networks。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.09.26-pm@2x.png" alt="CleanShot 2026-12-04 at 12.09.26 PM@2x" style="zoom:50%;" />

这就产生了一个问题：如果 ARPAnet 中的 Computer 想与 ALOHANet 中的 Computer 通信，该怎么办？

这就是 Internetworking 要解决的问题。

**3. 什么是 Internetworking？**

**Internetworking** 指将多个独立的 Networks 连接起来，使不同 Networks 中的 Computers 能够互相通信。

1974 年，Vinton Cerf 和 Robert Kahn 在 DARPA 的支持下，进行了这方面的开创性研究。

他们的目标并不是建立一个巨大的 Network 来取代所有现有的 Networks，而是设计一套共同的通信规则，让不同的 Networks 可以互相连接。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.10.02-pm@2x.png" alt="CleanShot 2026-12-04 at 12.10.02 PM@2x" style="zoom:50%;" />

这也解释了为什么我们在 Section 1.3.3 学到：

**Internet is a Network of Networks.**

Internet 本身是由大量独立但互相连接的 Networks 组成的。

**4. TCP、UDP 和 IP 是如何诞生的？**

这是本节最重要的技术内容。

**4.1 最初的 TCP**

最早期的 TCP 和今天的 TCP 不一样。

当时的 TCP 同时负责两种工作：

- **Reliable Data Transfer**：确保数据完整且按照正确顺序到达，必要时重新发送丢失的数据。
- **Forwarding**：让 Packets 经过不同的 Networks，到达目的地。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.10.30-pm@2x.png" alt="CleanShot 2026-12-04 at 12.10.30 PM@2x" style="zoom:50%;" />

但是，研究人员后来发现，并不是所有 Applications 都需要 Reliable Data Transfer。

**4.2 为什么需要 UDP？**

假设你正在进行一个 Voice Call。

你的声音被分成多个 Packets 发送给对方。

如果其中一个 Packet 丢失了，有两种处理方式：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.10.52-pm@2x.png" alt="CleanShot 2026-12-04 at 12.10.52 PM@2x" style="zoom:50%;" />

对于 Voice Call，迟到的数据可能已经没有意义了。

因此，研究人员意识到，有些 Applications 需要一种不强制提供 Reliable Data Transfer 和 Flow Control 的 Transport Service。

这促成了 UDP 的诞生。

**4.3 最终分成 TCP、UDP 和 IP**

研究人员将 Forwarding 的职责从早期的 TCP 中分离出来，交给 IP，同时开发了 UDP。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.11.13-pm@2x.png" alt="CleanShot 2026-12-04 at 12.11.13 PM@2x" style="zoom:50%;" />

| Protocol | 主要职责                                          |
| -------- | ------------------------------------------------- |
| TCP      | 提供 Reliable、In-order Data Transfer             |
| UDP      | 提供不保证可靠到达及顺序的 Data Transfer          |
| IP       | 负责 Packet Addressing 和跨 Network 的 Forwarding |

TCP 和 UDP 都可以使用 IP 提供的服务。

到了 1970 年代末，这三个重要的 Internet Protocols 在概念上已经基本成形。

**5. ALOHA 和 Ethernet 的诞生**

与此同时，其他研究人员正在解决另一个问题：

**如何让多台 Computers 共享同一个 Communication Medium？**

**5.1 ALOHA Protocol**

Norman Abramson 开发了 ALOHANet，让位于 Hawaii 不同岛屿的设备可以通过 Radio Frequency 进行通信。

但是，如果多个 Computers 同时使用同一个 Radio Frequency 发送数据，信号就可能互相干扰，产生 Collision。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.11.59-pm@2x.png" alt="CleanShot 2026-12-04 at 12.11.59 PM@2x" style="zoom:50%;" />

ALOHA Protocol 就是为了处理这类共享通信资源的问题而开发的。

它是第一个 **Multiple-access Protocol**。

Multiple-access Protocol 指的是管理多个设备如何共享同一个 Communication Medium 的一套规则。

**5.2 Ethernet**

Robert Metcalfe 和 David Boggs 受到 ALOHA Protocol 的启发，进一步开发了 Ethernet Protocol。

不同的是：

|                      | ALOHA                      | Early Ethernet             |
| -------------------- | -------------------------- | -------------------------- |
| Communication Medium | Wireless Radio             | Shared Cable               |
| 主要目的             | 让多个远程设备共享无线信号 | 让多个本地设备共享有线连接 |

Ethernet 最初的设计目的是连接多台 Computers、Printers 和 Shared Disks。

它也为今天的 LAN（Local Area Network）奠定了基础。

**6. 作者真正想表达什么？**

作者想让你理解，1972–1980 年是 Computer Networking 历史上的一个重要转折点。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.18.45-pm@2x.png" alt="CleanShot 2026-12-04 at 12.18.45 PM@2x" style="zoom:50%;" />

作者也通过 TCP 的演变，让我们看到一个重要的设计思想：不同的 Applications 有不同的需求，因此应该将不同的通信职责交给不同的 Protocols。

**7. What should you remember?**

作为初学者，你不需要刻意背诵所有历史人物、Network 名称和年份。重点掌握以下内容：

| Concept                   | What you should remember                      |
| ------------------------- | --------------------------------------------- |
| Proprietary Networks      | 早期不同组织各自开发的 Networks               |
| Internetworking           | 将多个独立的 Networks 互相连接                |
| Vinton Cerf & Robert Kahn | Internetworking 的先驱                        |
| Early TCP                 | 同时负责 Reliable Data Transfer 和 Forwarding |
| TCP                       | 提供可靠的数据传输                            |
| UDP                       | 提供不保证可靠性的数据传输                    |
| IP                        | 负责跨 Network 的 Packet Forwarding           |
| ALOHA                     | 第一个 Multiple-access Protocol               |
| Ethernet                  | 受到 ALOHA 启发，为现代 LAN 奠定基础          |

**一句话总结：**

1972–1980 年，Computer Networking 从连接 Computers 发展到连接 Networks，并形成了现代 Internet 最核心的 Protocols：TCP、UDP 和 IP。

### **1.7.3 A Proliferation of Networks: 1980–1990**

**1. What is this section about?**

**Proliferation** 的意思是大量出现、迅速增长。

这一节主要介绍 1980–1990 年期间，Computer Networks 如何从小规模的实验性研究项目，逐渐发展成连接大量大学、研究机构和用户的大型网络。

在这个时期，现代 Internet 的几个重要技术也逐渐成熟，包括 TCP/IP、Congestion Control 和 DNS。

**2. What is the author trying to say?**

**① Computer Networks 开始迅速增长**

根据课本：

![CleanShot 2026-12-04 at 12.32.35 PM@2x](./assets/cleanshot/cleanshot-2026-12-04-at-12.32.35-pm@2x.png)

短短十年间，Computer Networking 的规模发生了巨大的变化。

其中一个主要原因是越来越多的大学和研究机构希望通过 Network 交换信息和共享资源。

**② 大量新的 Networks 出现**

当时出现了几个重要的 Networks：

| Network | 建立的目的                                                   |
| ------- | ------------------------------------------------------------ |
| ARPAnet | 早期的研究性 Network                                         |
| BITNET  | 让不同大学之间发送 Email 和传输 Files                        |
| CSNET   | 让无法使用 ARPAnet 的大学研究人员也能够进行网络通信          |
| NSFNET  | 让研究人员访问 Supercomputers，后来成为连接 Regional Networks 的主要 Backbone |

其中，**NSFNET** 特别重要。

什么是 Backbone？

Backbone 是一个大型 Network 中负责连接多个较小 Networks，并承担大量数据传输的主要部分。你可以把它想象成连接不同城市的高速公路。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.32.57-pm@2x.png" alt="CleanShot 2026-12-04 at 12.32.57 PM@2x" style="zoom:50%;" />

NSFNET 于 1986 年建立，Backbone 的传输速度从最初的 56 kbps 提升到 1980s 末期的 1.5 Mbps。

这就是现代 Internet 中 **Network of Networks** 的概念逐渐形成的过程。

**③ 现代 Internet 的核心技术逐渐成熟**

这个时期有三个非常重要的技术发展。

**A. TCP/IP 成为 Standard Protocol（1983）**

ARPAnet 原本使用 NCP 作为 Host 之间通信的 Protocol。

1983 年 1 月 1 日，ARPAnet 正式采用 TCP/IP 来取代 NCP，所有 Hosts 都必须切换到 TCP/IP。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.33.22-pm@2x.png" alt="CleanShot 2026-12-04 at 12.33.22 PM@2x" style="zoom:50%;" />

这种要求所有系统在指定日期一起切换的事件，被称为 **Flag Day**。

这也是为什么 TCP/IP 成为了现代 Internet 的核心基础。

**B. TCP Congestion Control（1980s 末期）**

随着越来越多的 Hosts 连接到 Internet，产生的 Network Traffic 也越来越多。

如果太多 Hosts 同时发送数据，就可能超过 Network 的处理能力，造成 Congestion、Queuing Delay 和 Packet Loss。

因此，研究人员为 TCP 增加了 Congestion Control 机制，让发送方能够根据 Network 的状况调整数据发送速度。

**C. DNS（Domain Name System）**

随着 Internet 的扩大，人们越来越难以记住大量 Hosts 的 IP Addresses。

因此，DNS 被开发出来，让人们能够使用容易记住的 Domain Name，而不需要直接记住 IP Address。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.33.40-pm@2x.png" alt="CleanShot 2026-12-04 at 12.33.40 PM@2x" style="zoom:50%;" />

TCP/IP、Congestion Control 和 DNS 都是现代 Internet 至今仍然使用的重要技术。

**④ France 的 Minitel Project**

与此同时，美国并不是唯一发展 Computer Networking 的国家。

France 在 1980s 初期推出了 Minitel Project，目标是让普通家庭也能够使用网络服务。

Minitel 使用 X.25 Protocol Suite，而不是 TCP/IP。

1984 年，French Government 开始向有需求的家庭免费提供 Minitel Terminal，让用户可以使用各种网络服务，例如查询电话号码、Home Banking 和 Research Databases。

到了 1990s 中期，Minitel 提供了超过 20,000 种服务。

作者提到 Minitel，是为了说明：**在现代 Internet 普及之前，其他国家已经开始尝试将 Computer Networking 带入普通人的日常生活。**

**3. What should you remember?**

| Key Point             | What you should remember                    |
| --------------------- | ------------------------------------------- |
| Network Proliferation | 1980s 是 Computer Networks 快速增长的时期   |
| NSFNET                | 成为连接 Regional Networks 的主要 Backbone  |
| TCP/IP                | 1983 年 1 月 1 日正式取代 ARPAnet 的 NCP    |
| Congestion Control    | 让 TCP 能够根据 Network 状况调整发送速度    |
| DNS                   | 将 Domain Name 对应到 IP Address            |
| Minitel               | France 早期将网络服务带入普通家庭的成功项目 |

**4. Big Picture**

把前面几个章节的历史连接起来：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-12.34.02-pm@2x.png" alt="CleanShot 2026-12-04 at 12.34.02 PM@2x" style="zoom:50%;" />

**这一节最重要的 takeaway：** 1980s 是 Internet 从小规模实验性 Network 走向大型互联体系的关键时期，同时也为 1990s 的 Internet 大规模普及奠定了技术基础。

不需要刻意背诵每一个 Network 的名字或传输速度，重点是理解整个历史发展过程，以及 TCP/IP、DNS 和 Congestion Control 出现的背景。

### **1.7.4 The Internet Explosion: The 1990s**

**1. 这一节在讲什么？**

这一节主要讲述 **Internet 如何在 1990s 从一个主要用于学术研究的网络，发展成为全球普通人和企业广泛使用的商业网络。**

在之前的章节中，我们已经知道：

- 1960s–1970s：Packet Switching 和 ARPAnet 的诞生。
- 1970s–1980s：不同的 Computer Networks 开始互相连接。
- 1980s–1990s：TCP/IP、DNS 等基础技术逐渐成熟。
- **1990s：Internet 开始大规模普及和商业化。**

而推动 Internet 大规模普及的最重要因素，就是 **World Wide Web（WWW）的诞生**。

**2. Internet 的商业化（Commercialization）**

早期的 Internet 主要服务于大学、政府机构和研究人员，而不是普通消费者和商业公司。

1990s 发生了几个重要事件：

| 时间 | 事件                                                         |
| ---- | ------------------------------------------------------------ |
| 1990 | ARPAnet 停止运行                                             |
| 1991 | NSFNET 取消对商业用途的限制                                  |
| 1995 | NSFNET 停止运行，Commercial ISPs 接管 Internet Backbone Traffic |

这里需要理解两个术语：

**Internet Backbone：** 负责连接不同 Networks、承载大量远距离数据传输的核心网络。

**Commercial ISP（Internet Service Provider）：** 通过提供 Internet Connectivity 来经营业务的公司，例如今天的 Unifi 和 Maxis。

这些事件代表 Internet 逐渐从以政府和学术机构为主导，转向由商业公司提供网络服务的模式。企业可以利用 Internet 开展业务，普通人也可以购买 Internet Access。

**3. World Wide Web 的诞生**

这是整节内容中最重要的部分。

**3.1 为什么有了 Internet，还需要 Web？**

在 Web 出现之前，Internet 已经能够让不同的 Computers 互相传输数据，例如发送 E-mail 和传输 Files。

但是，对于普通人来说，使用 Internet 并不容易，也缺乏方便的信息浏览方式。

1989–1991 年，Tim Berners-Lee 在 CERN 发明了 World Wide Web，让人们可以通过 Browser 访问不同 Computers 上的信息，并通过 Hyperlinks 在不同 Web Pages 之间跳转。

**Internet 和 Web 并不是同一个东西。**

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.28.30-pm@2x.png" alt="CleanShot 2026-12-04 at 2.28.30 PM@2x" style="zoom:50%;" />

可以把 Internet 想象成公路系统，而 Web 是利用公路系统提供的一种服务。

**3.2 Web 的四个核心组成部分**

Tim Berners-Lee 和他的同事开发了 Web 的四个核心组成部分：

| Component   | 作用                                        |
| ----------- | ------------------------------------------- |
| HTML        | 定义 Web Page 的内容和结构                  |
| HTTP        | 定义 Browser 和 Web Server 之间如何交换信息 |
| Web Server  | 接收请求并提供 Web Pages                    |
| Web Browser | 获取并显示 Web Pages，让用户浏览信息        |

例如，当你访问一个 Website：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.28.52-pm@2x.png" alt="CleanShot 2026-12-04 at 2.28.52 PM@2x" style="zoom:50%;" />

**3.3 Web Browser 的发展**

早期的 Web Browser 逐渐发展出 GUI（Graphical User Interface），让用户可以通过点击、图片和按钮浏览信息，而不必依赖复杂的文字指令。

**1993 — Mosaic**

早期具有 GUI 的 Web Browser 之一，让 Web 更容易使用。

<img src="https://images.openai.com/static-rsc-4/c69wUQx9hZob27ob5oGzKoKY-ex0_VKyp3azH9ZuzAlLMGcS1Co8Kp2SEg4k07nivbwyPn8tZR9O0onn493eHTzi1cFc5su8223mJrhRUfsIaDHiVLgZexdVS1srJKVe2dbtWCqV8_aL5GdVmt5CyGuVXF6TUNNvHY2kItHrnPcWGs-TED39D0yiqlVvNxlQ?purpose=fullsize" alt="Svetovni splet" style="zoom:80%;" />



**1994–1995 — Netscape**

Web Browser 开始广泛普及，大学生已经开始每天浏览 Web。

<img src="https://images.openai.com/static-rsc-4/wCe7G1OSMFlWTwypth4_kiINAHdwhcswh2ZBh2HHFLoZ1TbL8rTvVh7HYiFcF1Q4r7pxT7TUUZWzs2HGKpy6nC5AwI6re9qWO9ni4pDPaCgbufjq0qybHEzckIStmOp0k6hZuRMuDDlwWZPhq8HN15QFMZvZ6UcgOGOi1jGrhbqcEBH1XLlDEMi4Qkey3Pef?purpose=fullsize" alt="There’s a powerful new way to dig up dead websites" style="zoom:30%;" />

**1996 — Browser War**

Microsoft 和 Netscape 展开 Browser 市场竞争，最终 Microsoft 获胜。

<img src="https://images.openai.com/static-rsc-4/oQAmATFEKz8kNVp4rL42KBsxkXxzqO9aFzq6YqWAhtsNAN7mtpCeGWMA8G2n-HSXpfDyEmYIwbkFES968lqYFwmPin0pYWVFHN-WmsUZ98J7epDfW3N8c4zpdREDwB3UN0oFQZML2N7lpmEAtBdXrUh983Hy7aKC4HTu1Y2eY3-rCBeW1LrtNQ1MtOvYcNQF?purpose=fullsize" alt="Internet Explorer 3.0 build 1152 - BetaWiki" style="zoom:67%;" />

Web 的诞生也为后来的 Search Engine、E-commerce 和 Social Network 提供了发展平台。

**4. Four Killer Applications**

作者提到，到 1990s 末期，Internet 出现了四种重要的 Killer Applications。

**Killer Application** 指的是一种非常有价值、非常受欢迎的 Application，甚至能够让人们为了使用它而开始采用某项技术。

| Killer Application        | 用途                                                |
| ------------------------- | --------------------------------------------------- |
| E-mail                    | 发送电子邮件和 Attachments                          |
| World Wide Web            | 浏览 Websites、网上购物                             |
| Instant Messaging         | 实时发送消息、管理联系人                            |
| Peer-to-Peer File Sharing | 让用户直接互相分享 Files，例如通过 Napster 分享 MP3 |

作者还特别指出，前两种 Application 来自 Research Community，而后两种则由年轻的 Entrepreneurs 创造。

这说明 Internet 的创新不再局限于大学和研究机构，普通创业者也可以创造影响全球的 Applications。

**5. Dot-com Bubble（1995–2001）**

随着 Internet 快速发展，投资者相信 Internet Companies 将来会非常赚钱。

许多 Startup 即使还没有盈利，甚至没有明显的 Revenue，也能获得数十亿美元的 Valuation。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.34.42-pm@2x.png" alt="CleanShot 2026-12-04 at 2.34.42 PM@2x" style="zoom:50%;" />

2000–2001 年，Internet Stocks 大幅下跌，许多 Startup 倒闭。

不过，一些真正具有长期价值的公司成功生存或发展起来，例如 Microsoft、Cisco、Yahoo、eBay、Google 和 Amazon。

**6. 作者真正想表达什么？**

作者并不只是想让你记住 Internet 的历史事件，而是想让你理解：

**一个技术基础设施的价值，往往通过建立在它上面的 Applications 体现出来。**

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.35.02-pm@2x.png" alt="CleanShot 2026-12-04 at 2.35.02 PM@2x" style="zoom:50%;" />

Internet 在 1990s 之前就已经存在，但 Web 让普通人真正感受到 Internet 的价值，从而推动了 Internet Explosion。

**7. What should you remember?**

| Key Concept                | 你应该记住什么                                               |
| -------------------------- | ------------------------------------------------------------ |
| Internet Commercialization | 1990s，Internet 从研究用途逐渐走向商业用途                   |
| World Wide Web             | 由 Tim Berners-Lee 于 1989–1991 年开发，是 Internet 普及的关键推动因素 |
| Internet vs Web            | Internet 是基础设施，Web 是运行在其上的 Application          |
| Four Web Components        | HTML、HTTP、Web Server、Web Browser                          |
| Four Killer Applications   | E-mail、Web、Instant Messaging、P2P File Sharing             |
| Dot-com Bubble             | Internet 投资热潮最终在 2000–2001 年破裂                     |

这节属于历史背景，不需要死记每一家公司的名字或每一个年份。**最重要的是理解为什么 World Wide Web 的出现，让 Internet 从研究人员使用的技术，变成影响全球社会和经济的基础设施。**

### **1.7.5 The New Millennium**

**1. What is this section about?**

The New Millennium 指的是从 2000 年左右开始的新千年时代。

这一节主要介绍进入 21 世纪以后，Internet 经历了哪些重要的发展，以及这些发展如何改变人类的生活。

在上一节（1.7.4），我们了解到 World Wide Web 的出现让 Internet 开始普及。而这一节讲的是 Internet 如何进一步成为现代社会不可缺少的基础设施。

作者特别强调五个重要的发展方向。

**2. Five Major Developments**

**2.1 Broadband Internet Access**

**Broadband Internet Access** 指的是能够提供高速数据传输的 Internet 接入方式。

早期的 Internet 速度很慢，主要用于发送 Email、浏览简单的 Web Page 等。

随着以下技术的发展，家庭用户能够获得更快的 Internet connection：

- DSL
- Cable Modem
- Fiber to the Home (FTTH)
- 5G Fixed Wireless
- LEO Satellites

![CleanShot 2026-12-04 at 2.48.48 PM@2x](./assets/cleanshot/cleanshot-2026-12-04-at-2.48.48-pm@2x.png)

更快的 Internet connection 使许多新的 Network Application 成为可能，例如 YouTube、Netflix、TikTok 和 Zoom。

**核心思想：** Network Infrastructure 的性能提升，使更复杂、需要传输大量数据的 Application 成为可能。

**2.2 High-Speed Wireless Internet Access**

以前，人们主要通过连接 Network Cable 的 Computer 使用 Internet。

随着 Wireless Network 的发展，人们不再需要待在固定的位置才能使用 Internet。

![CleanShot 2026-12-04 at 2.49.10 PM@2x](./assets/cleanshot/cleanshot-2026-12-04-at-2.49.10-pm@2x.png)

这不仅让 Internet 更方便，还创造了许多 Location-Specific Application，例如：

| Application       | 用途                 |
| ----------------- | -------------------- |
| Google Maps、Waze | 实时导航             |
| Uber、Didi        | 叫车服务             |
| Food Delivery     | 根据当前位置配送食物 |
| Tinder            | 寻找附近的人         |

书中也提到，在 2011 年，连接 Internet 的 Wireless Device 数量已经超过 Wired Device。

**核心思想：** Wireless Network 让 Internet 从固定位置的服务，变成随时随地都能够使用的服务。

**2.3 Online Social Networks**

Online Social Networks，例如 Facebook、Instagram、TikTok 和 WeChat，在 Internet 之上建立了庞大的人际关系网络。

这里需要理解两个不同的 Network：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.49.31-pm@2x.png" alt="CleanShot 2026-12-04 at 2.49.31 PM@2x" style="zoom:50%;" />

此外，这些 Social Network 也通过 API 成为其他 Application 的开发平台。

API 是一种让其他 Software 使用某个 System 所提供功能的接口。

例如，第三方 Developer 可以利用 Social Network 提供的 API，开发 Distributed Game 或 Mobile Payment 等功能。

**核心思想：** Internet 不仅连接 Computer，也让人们建立关系、交流和分享内容。

**2.4 Private Networks of Large Internet Companies**

Google、Microsoft 等大型 Internet Company 开始建立自己的 Private Network。

为什么需要这样做？

假设 Google 完全依赖传统的 ISP hierarchy 来传输数据，那么数据可能需要经过多个不同的 ISP 才能到达用户。

于是，这些大型公司建立自己的 Network，连接分布在世界各地的 Data Center，并尽可能直接连接 Lower-Tier ISP。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.49.51-pm@2x.png" alt="CleanShot 2026-12-04 at 2.49.51 PM@2x" style="zoom:50%;" />

这样做可以减少对中间 ISP 的依赖，提高 Network Performance，并让公司更容易控制数据的传输过程。

这也是为什么 Google Search 可以非常快速地返回搜索结果的原因之一。

这部分对应之前学习过的 **1.3.3 A Network of Networks**。

**2.5 Cloud Computing**

过去，如果一家公司想要运行一个 Web Application，通常需要自己购买、安装和管理 Server。

但随着 Cloud Computing 的出现，公司可以直接租用其他公司提供的 Computing Resources。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.50.15-pm@2x.png" alt="CleanShot 2026-12-04 at 2.50.15 PM@2x" style="zoom:50%;" />

例如 Amazon EC2、Microsoft Azure 和 Alibaba Cloud。

Cloud Computing 提供两个主要优势：

- **Scalable Computing and Storage：** 可以根据 Application 的需求增加或减少 Computing 和 Storage Resources。
- **High-Performance Network：** Application 可以利用 Cloud Provider 已经建立好的高速 Private Network。

例如，你开发了一个 Spring Boot Application，不一定需要自己购买 Physical Server，而是可以将 Application 部署到 AWS EC2。

**核心思想：** 公司不再需要自己建立完整的 Computing 和 Networking Infrastructure，也可以运行大规模的 Internet Application。

**3. What is the author trying to say?**

作者想表达的是，Internet 的发展不只是连接速度越来越快，而是整个 Internet Ecosystem 都在不断演变。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-2.50.36-pm@2x.png" alt="CleanShot 2026-12-04 at 2.50.36 PM@2x" style="zoom:50%;" />

同时，新的 Application 也会产生新的 Network Requirements，进一步推动 Networking Technology 的发展。

两者是相互促进的。

**4. What should you remember?**

| Major Development         | Key Takeaway                                          |
| ------------------------- | ----------------------------------------------------- |
| Broadband Internet Access | 更快的 Internet，使 Video Application 成为可能        |
| Wireless Internet Access  | 随时随地连接 Internet                                 |
| Online Social Networks    | 在 Internet 之上建立人际关系网络                      |
| Private Networks          | 大型公司更有效地传输数据                              |
| Cloud Computing           | 按需求使用 Computing、Storage 和 Networking Resources |

最重要的是理解：

**The evolution of networking technology enables new Internet applications, and these applications transform society while driving further networking innovation.**

也就是说，Networking Technology 的进步创造了新的 Application，而新的 Application 又推动 Networking Technology 继续发展。

## **1.8 Summary**

**1. What is this section about?**

这一节是对整个 **Chapter 1: Computer Networks and the Internet** 的总结，同时也介绍了接下来整本书的学习路线（Roadmap）。

作者没有引入新的技术概念，而是希望你回顾之前学过的知识，将这些零散的概念连接起来，建立对 Computer Networking 的整体认识。

**2. What is the author trying to say?**

**2.1 回顾 Internet 的基本结构**

在 Chapter 1 的前半部分，作者主要解释了 Internet 由什么组成，以及数据如何在不同设备之间传输。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-3.01.56-pm@2x.png" alt="CleanShot 2026-12-04 at 3.01.56 PM@2x" style="zoom:50%;" />

| Concept           | 简单理解                                                     |
| ----------------- | ------------------------------------------------------------ |
| End System / Host | 运行 Application、发送或接收数据的设备。                     |
| Access Network    | 将 End System 连接到第一个 Router 的 Network。               |
| Physical Media    | 实际承载信号的媒介，例如 Optical Fiber、Copper Wire、Radio Waves。 |
| Network Core      | 由大量 Routers 和 Communication Links 组成，负责传输数据。   |
| Protocol          | 规定设备之间如何进行通信的规则。                             |
| ISP               | 提供 Internet 连接服务的组织。                               |

作者特别希望你理解：**Internet is a network of networks.**

Internet 并不是一个单独的巨大 Network，而是由大量独立的 Networks 相互连接而形成的。

**2.2 理解数据如何传输**

作者介绍了两种基本的数据传输方式：

|           | Packet Switching                | Circuit Switching                  |
| --------- | ------------------------------- | ---------------------------------- |
| 基本原理  | 将数据分成多个 Packets 进行传输 | 提前为通信预留 Network Resources   |
| Resources | 按需求共享                      | 提前分配                           |
| 优点      | Resources 利用率较高            | 可以保证已预留的 Transmission Rate |
| 缺点      | 可能出现 Delay 和 Packet Loss   | 闲置的 Resources 可能被浪费        |
| 典型例子  | Internet                        | 传统电话网络                       |

你需要理解为什么 Internet 主要采用 Packet Switching，以及这种设计带来了什么好处和问题。

**2.3 理解 Network Performance 的限制**

理想情况下，我们希望数据能够瞬间到达目的地，而且永远不会丢失。

但现实中，Computer Networks 存在三个基本问题：

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-3.02.23-pm@2x.png" alt="CleanShot 2026-12-04 at 3.02.23 PM@2x" style="zoom:50%;" />

作者也强调，之前学过的 Delay 和 Throughput 计算模型，会在后续 Chapters 和 Homework Problems 中反复使用。

**2.4 理解 Protocol Layering**

Computer Networking 是一个非常复杂的系统。如果所有功能都混在一起，就很难设计、理解和维护。

因此，我们将不同的 Networking 功能划分到不同的 Layers 中。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-3.02.45-pm@2x.png" alt="CleanShot 2026-12-04 at 3.02.45 PM@2x" style="zoom:50%;" />

每一个 Layer 都有自己的职责，并向上一个 Layer 提供 Services。

这是整本书最重要的 Architectural Principles 之一。

**2.5 Network Security and History**

最后，作者回顾了另外两个主题：

**Network Security：** Internet 并不是一个完全安全的环境，可能面临各种 Security Attacks，因此我们必须考虑如何保护数据和设备。

**History of Computer Networking：** 了解 Internet 是如何从早期的 Packet Switching Networks，逐渐发展成今天的全球性 Network。

**3. Road-Mapping This Book**

作者接下来解释了整本书的学习顺序，以及为什么这本书叫作 **Computer Networking: A Top-Down Approach**。

| Chapter | Topic                              | 主要研究的问题                                    |
| ------- | ---------------------------------- | ------------------------------------------------- |
| 1       | Computer Networks and the Internet | Internet 的整体结构是什么？                       |
| 2       | Application Layer                  | HTTP、DNS 等 Network Applications 如何工作？      |
| 3       | Transport Layer                    | TCP、UDP 等 Protocols 如何支持 Application 通信？ |
| 4       | Network Layer: Data Plane          | Router 如何 Forward Packets？                     |
| 5       | Network Layer: Control Plane       | Network 如何决定 Packets 应该走哪条路径？         |
| 6       | Link Layer and LANs                | 相邻设备之间如何传输数据？                        |
| 7       | Wireless and Mobile Networks       | WiFi、Bluetooth、4G、5G 如何工作？                |
| 8       | Security in Computer Networks      | 如何保护 Network Communication？                  |

**为什么采用 Top-Down Approach？**

传统的 Bottom-Up Approach 从 Physical Layer 开始学，而这本书选择从 Application Layer 开始学。

<img src="./assets/cleanshot/cleanshot-2026-12-04-at-3.03.14-pm@2x.png" alt="CleanShot 2026-12-04 at 3.03.14 PM@2x" style="zoom:50%;" />

作者认为，先理解我们熟悉的 Applications，例如 Web Browser、Email 和 Video Streaming，才能理解这些 Applications 需要什么 Networking Services，再进一步研究底层如何实现这些 Services。

换句话说，**先理解为什么需要某个功能，再学习这个功能是如何实现的。**

Chapter 2–6 是整本书的 Core Chapters，而 Chapter 7–8 则深入研究 Wireless Networking 和 Network Security。

作者最后特别强调，你现在不需要完全掌握 Chapter 1 中的每一个概念。

Chapter 1 本质上是一个 **Mini-Course in Computer Networking**，目的是让你建立：

- **Big Picture** — 对 Computer Networking 的整体认识。
- **Intuition** — 对各个 Network Components 如何协作的初步理解。
- **Vocabulary** — 熟悉 Computer Networking 的基本术语。

后续 Chapters 会重新深入解释这些概念。因此，只要你已经大致理解 Internet 的结构、数据传输过程和基本设计原则，就可以继续进入 **Chapter 2: Application Layer**。

## 1.9 - Exercise 

### **Section 1.1: What Is the Internet?**

## **R1. Host vs End System**

**Question:**

What is the difference between a host and an end system? List several different types of end systems. Is a Web server an end system?

### **Answer**

There is no difference between a host and an end system. Examples of end systems include desktop computers, laptops, smartphones, tablets, Web servers, and IoT devices. A Web server is also an end system.

### **Explanation**

在 Computer Networking 中，**Host 和 End System 指的是同一种设备**，只是命名的角度不同。

- **Host：** 因为设备可以运行（host）Application Programs。
- **End System：** 因为设备位于 Network Edge，通常是数据的发送方或接收方。

<img src="./assets/CleanShot%202026-12-06%20at%205.19.24%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.19.24 PM@2x" style="zoom:50%;" />

例如，当你通过 Browser 访问一个网站时，你的 Laptop 和 Web Server 都是 End Systems，而中间负责转发 Packet 的 Routers 通常不属于 End Systems。

即使 Web Server 是一台非常强大的 Computer，它仍然是 End System。

**What to remember:**

```
Host = End System
```

## **R2. Diplomatic Protocol**

**Question:**

The word protocol is often used to describe diplomatic relations. How does ChatGPT describe diplomatic protocol?

### **Answer**

Diplomatic protocol is a set of formal rules, procedures, and conventions that govern interactions between diplomats, government officials, and representatives of different countries.

### **Explanation**

首先，Diplomatic Protocol 指的是不同国家的代表在进行正式交流时，需要共同遵守的一套规则。

例如，两国领导人进行正式会面：

<img src="./assets/CleanShot%202026-12-06%20at%205.20.05%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.20.05 PM@2x" style="zoom:50%;" />

为什么作者要问这道题？

因为 **Diplomatic Protocol 和 Network Protocol 背后的思想是相似的**：双方必须遵守共同的规则，才能有效地进行交流。

例如，当 Browser 和 Web Server 进行通信时，它们也必须遵守 Network Protocol。

<img src="./assets/CleanShot%202026-12-06%20at%205.20.22%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.20.22 PM@2x" style="zoom:50%;" />

一个 Network Protocol 主要定义三件事情：

| Component      | Meaning                                               |
| -------------- | ----------------------------------------------------- |
| Message Format | Message 应该长什么样                                  |
| Message Order  | Message 应该按照什么顺序发送                          |
| Actions        | 发送、接收 Message 或发生其他事件时，应该采取什么行动 |

**What to remember:**

Protocol 是通信双方共同遵守的一套规则。

## **R3. Why are standards important for protocols?**

### **Answer**

Standards are important because they ensure that hardware and software developed by different manufacturers can communicate and interoperate with each other by following the same rules.

### **Explanation**

假设 Apple、Samsung 和 Google 都设计了自己的 Network Protocol，而且完全没有共同的 Standards。

<img src="./assets/CleanShot%202026-12-06%20at%205.21.16%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.21.16 PM@2x" style="zoom:50%;" />

如果没有共同的 Standards，不同公司开发的设备可能无法理解彼此发送的 Message。

有了 Standards，即使你使用 Apple MacBook，Server 使用 Linux，两者也可以通过共同遵守的 TCP/IP 和 HTTP 进行通信。

这种不同系统之间能够互相协作的能力，称为 **Interoperability**。

教材还介绍了以下负责制定 Standards 的组织：

| Organization | Standards / Documents                     |
| ------------ | ----------------------------------------- |
| IETF         | RFCs，例如 TCP、IP、HTTP、SMTP 的相关规范 |
| IEEE         | Ethernet、WiFi Standards                  |

**What to remember:**

Standards ensure interoperability between different systems.

### **Section 1.2 The Network Edge**

## **R4. List four access technologies and classify them.**

**题目意思：** 列出四种 Access Technologies，并判断它们属于 Home Access、Enterprise Access 还是 Wide-Area Wireless Access。

### **Answer**

| Access Technology               | Category                  |
| ------------------------------- | ------------------------- |
| DSL （Digital Subscriber Line） | Home Access               |
| FTTH （Fiber to the Home）      | Home Access               |
| Ethernet                        | Enterprise Access         |
| 5G                              | Wide-Area Wireless Access |

### **Explanation**

Access Network 是负责将 End System 连接到通往其他 End System 路径上的第一个 Router 的网络。

<img src="./assets/CleanShot%202026-12-06%20at%205.24.15%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.24.15 PM@2x" style="zoom:50%;" />

三种 Access Network 的主要区别是使用场景：

- **Home Access：** 让家庭连接 Internet，例如 DSL、HFC （Hybrid Fiber Coax）、FTTH。
- **Enterprise Access：** 让公司、大学等机构内的设备连接网络，例如 Ethernet。
- **Wide-Area Wireless Access：** 让用户在大范围内移动时仍然可以连接 Internet，例如 4G 和 5G。

Ethernet 和 WiFi 也可以用于 Home Access，这些分类并不是互斥的。

## **R5. Is HFC transmission rate dedicated or shared? Are downstream collisions possible?**

**题目意思：** HFC 的 Transmission Rate 是每个用户独享的，还是多个用户共享的？在 Downstream Channel 中会不会发生 Collision？

### **Answer**

HFC transmission rate is shared among users. Collisions do not occur in the downstream HFC channel because the cable head end is the only transmitter on that channel.

### **Explanation**

HFC（Hybrid Fiber Coaxial）利用 Fiber Optic Cable 和 Coaxial Cable 将多个家庭连接到 ISP。

![Figure 1.6. A hybrid fiber-coaxial access network](./assets/figure-1-6-hfc.png)

假设一条 HFC Channel 的 Transmission Rate 是 100 Mbps，而且三个家庭同时平均使用：

| Home   | Transmission Rate |
| ------ | ----------------- |
| Home A | 33.33 Mbps        |
| Home B | 33.33 Mbps        |
| Home C | 33.33 Mbps        |
| Total  | 100 Mbps          |

这就是 Shared Transmission Rate（假设平均分配）。

那么为什么 Downstream 不会发生 Collision？

因为 Downstream 只有 Cable Head End 一个发送方，而多个家庭只是接收方。相反，Upstream 有多个家庭可能同时发送数据，因此需要 Multiple Access Protocol 来协调。

**记住：** HFC 是 Shared Medium，但 Shared 不代表一定会发生 Collision。

## **R6. List the available residential access technologies in your city.**

**题目意思：** 列出你所在城市的 Residential Access Technologies，以及它们的 Downstream Rate、Upstream Rate 和 Monthly Price。

### **Answer**

以 Bukit Mertajam, Penang, Malaysia 为例，参考以下公开配套：

| Access Technology               | Provider                      | Downstream    | Upstream           | Monthly Price |
| ------------------------------- | ----------------------------- | ------------- | ------------------ | ------------- |
| FTTH                            | CelcomDigi Fibre              | 100 Mbps      | 50 Mbps            | RM99          |
| FWI （Fixed Wireless Internet） | CelcomDigi 5G Home WiFi       | 最高 100 Mbps | 未公布             | RM89          |
| LEO Satellite                   | Starlink Residential 100 Mbps | 最高 100 Mbps | 15–35 Mbps（参考） | RM135 起      |

以上为公开配套示例，未确认具体住宅地址的 Coverage，价格也可能随 Promotion 改变。

### **Explanation**

- **Downstream Rate：** 从 Internet 接收数据的速度，例如观看 YouTube。
- **Upstream Rate：** 向 Internet 发送数据的速度，例如上传视频到 Google Drive。

<img src="./assets/CleanShot%202026-12-06%20at%205.30.05%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.30.05 PM@2x" style="zoom:50%;" />

当 Downstream Rate 和 Upstream Rate 不同时，这种 Access 被称为 **Asymmetric Access**。

## **R7. What is the transmission rate of Ethernet LANs?**

**题目意思：** Ethernet LAN 的 Transmission Rate 是多少？

### **Answer**

Ethernet LANs typically provide transmission rates ranging from 100 Mbps to tens of Gbps, depending on the Ethernet standard and equipment used.

### **Explanation**

Ethernet 是一种常见的 LAN Technology，不同 Ethernet Standards 支持不同的 Transmission Rates。

| Ethernet Standard    | Transmission Rate |
| -------------------- | ----------------- |
| Ethernet             | 10 Mbps           |
| Fast Ethernet        | 100 Mbps          |
| Gigabit Ethernet     | 1 Gbps            |
| 10 Gigabit Ethernet  | 10 Gbps           |
| 100 Gigabit Ethernet | 100 Gbps          |

**记住：** Ethernet 是一种 Network Technology，而不是某个固定的 Transmission Rate。

## **R8. What are some of the physical media that Ethernet can run over?**

**题目意思：** Ethernet 可以使用哪些 Physical Media 来传输数据？

### **Answer**

Ethernet can run over twisted-pair copper wire, coaxial cable, and fiber-optic cable.

### **Explanation**

Physical Medium 是信号从一个设备传播到另一个设备时所使用的实际载体。

<img src="./assets/cleanshot/cleanshot-2026-12-06-at-5.37.23-pm@2x.png" alt="CleanShot 2026-12-06 at 5.37.23 PM@2x" style="zoom:50%;" />

**记住：** Ethernet 定义了设备如何通信，而 Physical Medium 是承载信号的实际媒介。Ethernet 并不等于 Ethernet Cable。

## **R9. Compare HFC, DSL, FTTH, FWI and LEO Satellite.**

**题目意思：** 比较五种 Residential Access Technologies 的 Transmission Rate，并说明它们是 Shared 还是 Dedicated。

### **Answer**

| Technology    | Downstream              | Upstream               | Shared / Dedicated   |
| ------------- | ----------------------- | ---------------------- | -------------------- |
| HFC           | 40–1,200 Mbps           | 30–100 Mbps            | Shared               |
| DSL           | 数十 Mbps 至 1 Gbps     | 最高 500 Mbps          | Dedicated local line |
| FTTH          | 100 Mbps–2 Gbps（示例） | 50 Mbps–1 Gbps（示例） | Shared / Dedicated   |
| FWI (5G)      | 170–498 Mbps（示例）    | 12–55 Mbps（示例）     | Shared               |
| LEO Satellite | 25–220 Mbps（示例）     | 5–20 Mbps（示例）      | Shared               |

HFC 和 DSL 的数值参考教材；FTTH、FWI 和 LEO Satellite 的具体范围使用实际 Provider 的公开数据补充，并不是技术的最高极限。

<img src="./assets/CleanShot%202026-12-06%20at%205.40.30%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.40.30 PM@2x" style="zoom:50%;" />

## **R10. Describe and compare popular wireless Internet access technologies.**

**题目意思：** 描述目前常见的 Wireless Internet Access Technologies，并比较它们之间的相同点和不同点。

### **Answer**

The most popular wireless Internet access technologies are WiFi and cellular networks such as 4G and 5G. WiFi provides local-area wireless access through an access point, while 4G and 5G provide wide-area wireless access through cellular base stations.

### **Explanation**

<img src="./assets/CleanShot%202026-12-06%20at%205.41.26%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.41.26 PM@2x" style="zoom:50%;" />

| Feature               | WiFi               | 4G / 5G                    |
| --------------------- | ------------------ | -------------------------- |
| Network Type          | Wireless LAN       | Wide-Area Wireless Network |
| Coverage              | 通常数十米         | 可达数公里或更远           |
| Connection Device     | Access Point       | Base Station               |
| Mobility              | 有限范围内移动     | 大范围移动                 |
| Typical Environment   | 家庭、学校、办公室 | 户外、道路、城市           |
| Transmission Medium   | Radio Waves        | Radio Waves                |
| Transmission Capacity | Shared             | Shared                     |

<img src="./assets/CleanShot%202026-12-06%20at%205.42.34%20PM@2x.png" alt="CleanShot 2026-12-06 at 5.42.34 PM@2x" style="zoom:50%;" />

两者最大的区别是 **Coverage 和 Mobility**。

