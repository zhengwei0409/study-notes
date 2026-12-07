---
typora-copy-images-to: "./assets"
---

# **Preface**

*原书第 vi–xvi 页，PDF 第 8–18 页。*

Preface 是作者在正式进入 Chapter 1 之前，向读者介绍这本书的部分。

这一部分主要回答以下问题：这本书适合谁阅读？为什么采用 Top-Down Approach？第 9 版更新了什么？我们应该如何学习 Computer Networking？

## **1. Introduction**

这本书的第一版在大约 25 年前出版。根据作者的介绍，截至第 9 版：

- 全球数千所大学和学院使用这本书作为教材。
- 被翻译成 14 种语言。
- 数十万名学生和从业人员使用过这本书。

随着 Internet 和 Computer Networking Technology 不断发展，作者也不断更新教材，让学生学习现代技术，而不只是过去的技术。

## **2. What's New in the Ninth Edition?**

第 9 版保留了原本的教学理念，但更新了许多技术内容。

你现在不需要理解以下所有 Technical Terms，因为后面的章节会详细解释它们。

| Chapter   | 主要更新内容                                     |
| --------- | ------------------------------------------------ |
| Chapter 1 | 现代 Internet 的结构、大型 Datacenter 的发展。   |
| Chapter 2 | HTTP/3、QUIC、CDN、Video Streaming。             |
| Chapter 3 | Congestion Control、BBR、QUIC。                  |
| Chapter 4 | Network Architecture、Middleboxes。              |
| Chapter 5 | SDN、Google Orion Network Control Plane。        |
| Chapter 6 | Virtual Extended LAN、Datacenter Networks。      |
| Chapter 7 | WiFi 6、5G、Bluetooth、Satellite Networks、IoT。 |
| Chapter 8 | TLS 1.3、WPA3、WiFi 和 5G Authentication。       |

其中，**Chapter 7 — Wireless and Mobile Networks** 是第 9 版改动最大的章节。

这部分只需要大致了解，不需要记忆。

## **3. Audience**

**这本书适合什么人？**

作者明确表示，这本书是为第一次学习 Computer Networking 的学生编写的。

阅读本书只需要具备基本的 Programming 知识，例如 C、C++、Java 或 Python 中的任何一种。

在 Mathematics 方面，大部分内容只需要高中程度的数学知识。作者特意避免使用复杂的 Calculus、Probability 和 Stochastic Process。

因此，这本书适合 Undergraduate Student、刚开始学习 Computer Networking 的 Graduate Student，以及希望学习 Networking 基础的从业人员。

以你已经掌握的 Java 和 Backend Development 知识，完全可以开始阅读这本书，不需要额外学习其他 Prerequisites。

## **4. What Is Unique About This Textbook?**

作者认为，这本书有三个最重要的特点：

**Top-Down Approach**

从熟悉的 Application 开始，再逐步深入底层。

**Internet Focus**

通过真实的 Internet 学习 Computer Networking。

**Networking Principles**

理解技术背后的基本原理，而不只是记忆技术。

这三个特点是整个 Preface 最值得理解的内容。

### **4.1 A Top-Down Approach**

首先，你需要知道 Computer Networking 是一个非常庞大的领域，涉及许多 Hardware、Software、Protocols 和 Technologies。

为了降低学习和设计的复杂度，我们可以将 Computer Networking 的 Architecture 划分成不同的 Layers。

本书采用 Internet 的 Five-Layer Architecture。

![Internet 的五层架构，Top-Down 从 Application 往下，Bottom-Up 从 Physical 往上](./assets/redrawn/internet-five-layer-stack.png)

两种不同的学习顺序。Layers 本身没有改变，改变的是学习的起点。

**Traditional Approach — Bottom-Up**

传统的 Computer Networking 教材通常从最底层开始教学：

Physical Layer → Link Layer → Network Layer → Transport Layer → Application Layer

也就是说，你首先学习电信号、光信号、无线信号如何传输数据，最后才学习 HTTP、Web Application 等内容。

作者认为，这种学习方式并不是现代 Computer Networking 课程最理想的教学方式。

**Top-Down Approach**

这本书反过来，从 Application Layer 开始教学，再逐步深入底层。

例如，假设你在 Browser 中访问一个 Website。

![浏览网页时，五个协议层依次回答什么问题](./assets/redrawn/loading-a-web-page-by-layer.png)

你先理解自己熟悉的东西，再逐步探索它背后的工作原理。

**为什么作者选择 Top-Down Approach？**

作者提出了三个原因：

**① Application Layer 非常重要**

许多改变我们生活的 Internet Technologies，例如 Web 和 Video Streaming，都发生在 Application Layer。

**② 更容易激发学习兴趣**

学生每天都在使用 Websites、Email 和 Video Streaming，所以更容易对这些技术产生好奇心。

当你理解 Application 需要什么服务之后，就会更容易理解为什么底层需要提供这些服务。

**③ 更早接触 Network Programming**

学生不需要等到学完整个 Computer Networking 课程，才开始开发 Network Application。

本书会在 Chapter 2 就介绍 Socket Programming，让学生尝试编写自己的 Network Application。书中的 Socket Programming 示例使用 Python，以避免复杂的代码影响对 Networking Concept 的理解。

### **4.2 An Internet Focus**

Computer Network 是一个广泛的概念，而 Internet 是其中一个实际存在的大型 Computer Network。

作者选择以 Internet 作为学习 Computer Networking 的主要对象。

原因是 Internet 已经深入我们的日常生活。通过研究 Internet 的 Architecture 和 Protocols，我们可以学习 Computer Networking 的基本原理。

这意味着你学习的不是一个只存在于教材中的理论系统，而是每天都在实际使用的系统。

当然，本书也会介绍其他 Network Architecture 中的概念和 Protocols，只是重点仍然是 Internet。

### **4.3 Teaching Networking Principles**

这是作者特别强调的另一个教学理念。

**学习 Computer Networking 不应该只是学习现有的 Technologies 和 Protocols，而应该理解它们试图解决什么 Fundamental Problems。**

例如：

| Fundamental Problem    | 需要解决的问题                                               |
| ---------------------- | ------------------------------------------------------------ |
| Reliable Communication | 如果数据在传输过程中丢失，如何确保接收方最终收到完整的数据？ |
| Congestion Control     | 如果太多设备同时发送数据，如何避免网络过度拥堵？             |
| Flow Control           | 如果 Sender 发送得太快，Receiver 来不及处理怎么办？          |
| Routing                | 数据应该经过哪一条路径才能到达目的地？                       |
| Multiple Access        | 多个设备如何共享同一个 Communication Channel？               |
| Network Security       | 如何防止数据被窃取、修改或伪造？                             |

这些问题不会因为某个 Protocol 被淘汰而消失。

以 Reliable Communication 为例

![可靠通信中的确认、超时和重传](./assets/redrawn/reliable-communication.png)

不同的 Protocol 可以利用相似的 Fundamental Principles 来解决同一个问题。

即使未来出现新的 Protocol，或者 TCP 被其他技术取代，你已经掌握的 Fundamental Principles 仍然有价值。

作者使用了一个英文表达：**Long Shelf Life**。

Shelf Life 原本指商品的保质期，在这里是指知识能够长期保持价值，不容易过时。

## **5. Student Resources**

除了这本教材，作者还提供了许多辅助学习资源。

官方网站：[Kurose and Ross — Computer Networking Resources](https://gaia.cs.umass.edu/kurose_ross/?utm_source=chatgpt.com)

| Resource                      | 用途                                               |
| ----------------------------- | -------------------------------------------------- |
| Additional Technical Material | 阅读额外的技术知识，以及从旧版教材移除的内容。     |
| Programming Assignments       | 通过 Programming 实现所学习的 Networking Concept。 |
| Wireshark Labs                | 捕获和观察真实的 Network Traffic。                 |
| Video Lectures                | 观看作者讲解教材中的内容。                         |
| Interactive Animations        | 通过动画理解复杂的 Networking Concept。            |
| Knowledge Checks              | 测试自己是否真正理解知识。                         |
| PowerPoint Slides             | 用于学习和复习章节内容。                           |

以上资源均来自本书 Preface 的介绍。

其中，我特别建议你重视 **Wireshark Labs**。

Wireshark 是一个 Network Protocol Analyzer，可以让你观察实际在网络中传输的数据。

例如，当你学习 HTTP Request、TCP Connection 或 DNS Query 时，不只是阅读理论，还可以使用 Wireshark 观察这些 Protocol 实际如何工作。

这样可以把抽象的知识与真实的 Network Behavior 联系起来。

## **6. Pedagogical Features**

Pedagogical 是一个与 Teaching 和 Education 有关的英文单词。

Pedagogical Features 在这里指这本教材的教学特色。

两位作者拥有合计超过 70 年的教学经验。他们希望这本书能够：

- 使用 Analogies，让抽象的概念更容易理解。
- 使用 Real-World Examples，将理论与实际应用联系起来。
- 同时介绍现代 Technologies 和 Fundamental Principles。
- 让 Computer Networking 的学习过程更加有趣。

作者也刻意避免因为自己的研究兴趣，而过度偏重某些 Networking Topics。

## **7. Supplements for Instructors**

这部分主要介绍提供给 Lecturer 的教学资源，例如 PowerPoint Slides、Solutions Manual、Programming Assignments、Wireshark Labs 和 LMS Packages。

LMS 是 Learning Management System，例如 Moodle 和 Canvas，用于管理课程、教学材料和作业。

作为自学者，这部分简单了解即可。

## **8. Chapter Dependencies**

**这一部分很重要，因为它告诉我们应该按照什么顺序学习。**

Dependency 指一个事物依赖另一个事物。

Chapter Dependencies 就是不同章节之间的知识依赖关系。

![教材阅读顺序，Chapter 1 到 6 后可任选 Chapter 7 或 8](./assets/redrawn/chapter-dependencies.png)

作者建议的学习顺序。Chapter 7 和 Chapter 8 可以交换学习顺序。

Chapter 1 提供整个 Computer Networking 领域的概览，并介绍大量基础概念和 Terminology。

后续所有章节都直接依赖 Chapter 1 的知识。

作者建议按照顺序完成 Chapter 1–6。之后，你可以自由选择先学习 Wireless and Mobile Networks，还是 Security in Computer Networks。

## **9. One Final Note & Acknowledgments**

最后，作者鼓励读者提供 Feedback，例如指出教材中的错误、建议新的练习题，以及提出不同的观点。

Acknowledgments 则是感谢参与教材编写、审阅、改进和出版的人员。

这两部分没有需要掌握的 Networking 知识，因此我省略了具体人员名单和感谢内容。

## **Preface — Key Takeaways**

你只需要记住以下四点：

- **Top-Down Approach：** 从 Application Layer 开始，逐步深入底层。
- **Internet Focus：** 通过真实的 Internet 学习 Computer Networking。
- **Fundamental Principles：** 不只是学习 Protocol 如何工作，更要理解为什么需要这个 Protocol，以及它解决了什么问题。
- **Theory and Practice：** 结合 Programming Assignments 和 Wireshark Labs，加深对理论知识的理解。

