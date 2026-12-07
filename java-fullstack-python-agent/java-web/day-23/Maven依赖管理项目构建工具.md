---
typora-copy-images-to: "../../assets"
---

# Maven 依赖管理 & 项目构建工具（Maven）

## 1. Maven 简介

### 1.0 本章概述

本章节主要介绍 Maven 是什么、为什么 Java 开发需要 Maven，以及 Maven 的两大核心功能：

- **Dependency Management**：管理项目需要使用的外部 Libraries。
- **Build Management**：将开发者编写的代码自动转换成可以运行或部署的 Application。

作者希望你先理解 Maven 存在的意义，再学习它的具体配置和使用方法。

### 1.1 Maven 介绍

#### 1.1.1 为什么我们需要 Maven？

假设你正在开发一个 Java Shopping Application。

你的项目可能需要以下功能：

| 功能                       | 使用的 Library / Framework |
| -------------------------- | -------------------------- |
| 连接 MySQL Database        | MySQL Connector/J          |
| 管理 Database Connections  | Druid                      |
| 将 Java Object 转换成 JSON | Jackson                    |
| 开发 Web Application       | Spring MVC                 |
| 测试 Java Code             | JUnit                      |

**Library** 是其他开发者已经编写好的、可以重复使用的代码集合。

当你的 Project 需要使用某个 Library 才能实现功能时，这个 Library 就是你的 Project 的一个 **Dependency**。

例如，你的 Java Project 需要 Jackson 来处理 JSON，那么 Jackson 就是你的一个 Dependency。

在没有 Maven 的情况下，你需要自己：

1. 上网寻找需要的 Libraries。
2. 手动下载对应的 `.jar` 文件。
3. 将这些文件添加到 Project。
4. 检查不同 Libraries 的版本是否兼容。
5. 手动编译、测试和打包整个 Project。

当 Project 规模越来越大，这些工作就会变得非常繁琐。

**Maven 的出现，就是为了自动化这些工作。**

#### 1.1.2 什么是 Maven？

Maven 是一款主要用于 Java Project 的 **Build Automation Tool**，同时提供 Dependency Management 功能。

<img src="../../assets/CleanShot%202026-12-05%20at%208.47.17%20PM@2x.png" alt="CleanShot 2026-12-05 at 8.47.17 PM@2x" style="zoom:50%;" />

注意，Maven 本身是一个独立的软件，不是 Java Programming Language 的一部分，也不是 Spring Framework。

### 1.2 Maven 的核心功能

#### 1.2.1 Dependency Management

**什么是 `pom.xml`？**

POM 是 **Project Object Model** 的缩写。

- **POM**：用于描述 Maven Project 的一种数据模型（Data Model）。
- `pom.xml`：以 XML 格式记录这个 POM 的具体文件。

要理解为什么叫 Project Object Model，我们需要先理解什么是 **Model**。

**什么是 Model？**

在 Software Engineering 中，Model 是对某个事物的结构、属性和关系的描述。

假设我们需要用 Java 表示一个 Student：

```
public class Student {
    private String name;
    private int age;
    private String studentId;
}
```

这个 Class 定义了 Student 应该包含哪些信息，因此可以作为 Student 的 Model。

同样，Maven 也需要一种 Model 来描述一个 Project，例如：

- Project 的名称是什么？
- Project 的版本是什么？
- Project 需要哪些 Dependencies？
- Project 应该如何进行 Build？
- Project 最终应该生成什么文件？

Maven 将这种用于描述 Project 的 Model 称为 **Project Object Model（POM）**。

你可以把它理解成一份给 Maven 的说明书。

假设 Maven 内部需要使用 Java Object 表示你的 Project，你可以将其简化想象成：

```
public class Project {
    private String groupId;
    private String artifactId;
    private String version;
    private String packaging;
    private List<Dependency> dependencies;
    private Build build;
}
```

以上只是帮助理解的示意代码，并非 Maven 的实际 Source Code。

但是，你不需要自己编写这个 Java Class，而是通过 `pom.xml` 提供这些信息：

例如，你想在 Project 中使用 Jackson：

```
<dependencies>
    <dependency>
        <groupId>com.fasterxml.jackson.core</groupId>
        <artifactId>jackson-databind</artifactId>
        <version>2.15.0</version>
    </dependency>
</dependencies>
```

其中三个主要属性被称为 **Dependency Coordinates**，用于识别你需要哪个 Library。

| 属性         | 作用                    |
| ------------ | ----------------------- |
| `groupId`    | 标识 Library 所属的组织 |
| `artifactId` | 标识具体的 Library      |
| `version`    | 指定 Library 的版本     |

当 Maven 读取 `pom.xml` 后，就会寻找、下载并引入对应的 Library。

<img src="../../assets/CleanShot%202026-12-05%20at%208.47.44%20PM@2x.png" alt="CleanShot 2026-12-05 at 8.47.44 PM@2x" style="zoom:50%;" />

**Maven Repository** 是存储 Maven Libraries、Project Artifacts 及其相关信息的地方，Maven 可以从中获取所需的文件。

**什么是 Transitive Dependency？**

有时候，一个 Library 本身也需要使用其他 Libraries。

例如，Jackson 的 Dependency 关系如下：

<img src="../../assets/CleanShot%202026-12-05%20at%208.48.07%20PM@2x.png" alt="CleanShot 2026-12-05 at 8.48.07 PM@2x" style="zoom:50%;" />

- **Direct Dependency**：你的 Project 直接声明需要的 Library。
- **Transitive Dependency**：你的 Dependency 所依赖的其他 Library。

你只需要在 `pom.xml` 中声明 `jackson-databind`，Maven 就会自动引入它所需要的另外两个 Libraries。

#### 1.2.2 Build Management

**什么是 Project Build？**

我们编写的 `.java` 文件属于 **Source Code**，也就是开发者编写的原始代码。

但是，开发完成后，通常不是直接将所有 `.java` 文件交给用户或 Server。

我们需要经过一系列处理：

| 步骤       | 作用                                                    |
| ---------- | ------------------------------------------------------- |
| Compile    | 将 `.java` 转换成 `.class`                              |
| Test       | 执行测试代码，检查功能是否符合预期                      |
| Package    | 将编译结果及相关 Resource Files 整理成 `.jar` 或 `.war` |
| Deployment | 将 Application 放到目标运行环境中                       |

**Project Build 就是将 Source Code、Configuration Files 和 Resource Files 等转换成可运行或可部署的 Application 或 Library 的过程。**

<img src="../../assets/image-gt6g45qgrh-22baf37a0efc.png" style="zoom:100%;" />

**Maven 如何帮助我们进行 Build？**

假设你有以下 Java Project：

```
my-project/
├── pom.xml
└── src/
    ├── main/
    │   ├── java/
    │   │   ├── Main.java
    │   │   └── User.java
    │   └── resources/
    │       └── config.properties
    └── test/
        └── java/
            └── UserTest.java
```

你只需要执行：

```
mvn package
```

Maven 就会按照预先定义的流程进行 Build。

<img src="../../assets/CleanShot%202026-12-05%20at%208.49.45%20PM@2x.png" alt="CleanShot 2026-12-05 at 8.49.45 PM@2x" style="zoom:50%;" />

最终生成的文件称为 **Build Artifact**，也就是 Build 完成后产生的文件。

**什么是 JAR 和 WAR？**

| 文件格式 | 全称                    | 用途                                                  |
| -------- | ----------------------- | ----------------------------------------------------- |
| `.jar`   | Java Archive            | 封装 Java 编译结果、Resources 等                      |
| `.war`   | Web Application Archive | 封装 Web Application，通常用于部署到 Tomcat 等 Server |

**1. 什么是 Archive？**

Archive 是一种将多个文件和文件夹整合成一个文件的格式，例如 `.zip`。

JAR 和 WAR 本质上都是基于 ZIP 格式的 Archive。

假设你有以下文件：

```
Main.class
User.class
config.properties
logo.png
```

你可以将它们打包成一个 `my-app.jar` 文件，而不需要分别传输这四个文件。

**2. JAR 和 WAR 的区别**

**两者的主要区别并不是包含什么编程语言的代码，而是内部的文件组织结构、用途以及运行方式。**

<img src="../../assets/CleanShot%202026-12-05%20at%208.59.47%20PM@2x.png" alt="CleanShot 2026-12-05 at 8.59.47 PM@2x" style="zoom:50%;" />

**3. 为什么 Spring Boot Web Application 可以打包成 JAR？**

既然 WAR 专门用于 Web Application，那么为什么 Spring Boot 通常生成 `.jar`，而不是 `.war`？

因为 Spring Boot 可以将 Tomcat 一起打包进一个 **Executable JAR**（能够独立启动的 JAR）。

<img src="../../assets/CleanShot%202026-12-05%20at%209.00.26%20PM@2x.png" alt="CleanShot 2026-12-05 at 9.00.26 PM@2x" style="zoom:50%;" />

因此，Web Application 并不一定要使用 WAR。Spring Boot 也可以打包成 WAR，只不过通常使用 Executable JAR 更方便。

**4. JAR、WAR 和 Executable JAR 对照**

|                               | 普通 JAR   | WAR             | Spring Boot Executable JAR |
| ----------------------------- | ---------- | --------------- | -------------------------- |
| 包含 Java 编译结果            | Yes        | Yes             | Yes                        |
| 包含 Resources                | Yes        | Yes             | Yes                        |
| 包含 Dependency JARs          | 默认不包含 | 通常包含        | 通常包含                   |
| 专门用于 Web                  | No         | Yes             | 不一定                     |
| 可以直接通过 `java -jar` 启动 | 取决于配置 | 普通 WAR 不可以 | Yes                        |
| 包含 Embedded Tomcat          | 通常没有   | 通常没有        | Web 项目默认包含           |

**记住：JAR 和 WAR 都是 Archive 格式。WAR 并不是一种不同于 Java 的程序，而是一种专门为 Servlet Web Application 定义了内部目录结构的 Packaging 格式。**

**什么是 Build Lifecycle 和 Plugin？**

- **Build Lifecycle**：Maven 预先规定好的一套有顺序的 Build 流程。
- **Plugin**：Maven 使用的、负责执行具体任务的扩展程序，例如 Compile、Test 和 Package。

因此，当你执行 `mvn package` 时，Maven 会根据 Build Lifecycle，调用对应的 Plugins 来完成所需的步骤。

![Screenshot 2026-11-15 at 3.07.10 PM](../../assets/screenshot-2026-11-15-at-3-07-10-pm-a8857aab18db.png)

### 1.3 Maven 工作原理

<img src="../../assets/CleanShot%202026-12-05%20at%208.50.50%20PM@2x.png" alt="CleanShot 2026-12-05 at 8.50.50 PM@2x" style="zoom:50%;" />

简单来说，你负责提供代码和配置，Maven 负责管理 Dependencies 和执行 Build 流程。

![Screenshot 2026-11-15 at 3.05.28 PM](../../assets/screenshot-2026-11-15-at-3-05-28-pm-f52961743c0e.png)

### 1.4 本章总结

#### 1.4.1 作者想表达什么？

作者想告诉你，软件开发不只是编写业务代码，还涉及 Libraries 的管理、版本控制、Compile、Test 和 Package 等工作。

这些工作具有重复性，而且可以自动化。因此，我们使用 Maven 来统一管理这些工作，让 Developer 更专注于 Application 的功能开发。

#### 1.4.2 复习要点

| Term                  | 需要记住的内容                                      |
| --------------------- | --------------------------------------------------- |
| Maven                 | Java Project 的 Build 和 Dependency Management Tool |
| Dependency            | Project 所需要使用的外部 Library 或其他软件组成部分 |
| Dependency Management | 自动获取和管理 Dependencies                         |
| Transitive Dependency | Dependency 所依赖的其他 Dependency                  |
| `pom.xml`             | Maven Project 的主要 Configuration File             |
| Project Build         | 将 Project 文件转换成可运行或可部署的产物           |
| Build Lifecycle       | 预先定义的一系列 Build 步骤                         |
| Plugin                | 真正执行具体 Build 任务的程序                       |
| `mvn package`         | 执行 Build 流程，生成打包文件                       |

**最重要的一句话：**

Maven 主要解决两个问题：你的 Project 需要哪些 Libraries（Dependency Management），以及如何将你的 Source Code 转换成最终的 Application（Build Management）。

## 2. Maven 项目定位属性和结构强化

### 2.0 本章概述

上一章节介绍了 Maven 的两个核心功能：Dependency Management 和 Project Build。

这一章节则是在解释：**一个由 Maven 管理的 Java Project，应该如何被定义和组织？**

主要解决三个问题：

| 问题                                            | 对应的概念                       |
| ----------------------------------------------- | -------------------------------- |
| Maven 如何识别一个 Project？                    | Maven Project Coordinates（GAV） |
| Maven 如何知道 Project 应该生成什么类型的文件？ | Packaging（P）                   |
| Maven 如何知道哪些文件需要编译、测试和打包？    | Maven Project Structure          |

作者希望你在正式学习 Dependency Management 和 Project Build 之前，先理解 Maven Project 的基本组成。

### 2.1 Maven Project Coordinates 与 GAVP

#### 2.1.1 为什么需要 Maven Project Coordinates？

假设世界上有很多公司开发 Java Library，而且不同公司可能使用相同的 Project Name。

例如：

<img src="../../assets/CleanShot%202026-12-05%20at%2010.16.02%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.16.02 PM@2x" style="zoom:50%;" />

这里需要先理解两个术语：

- **Artifact**：Project 经过 Build 后产生的、可以被存储或分发的文件，例如 `.jar` 文件。
- **Repository**：用于存储和管理 Artifact 的地方，Maven 可以从中获取其他 Project 产生的 Artifact。

为了解决识别问题，Maven 使用一组属性来定位 Project，这组属性称为 **Maven Project Coordinates**。

#### 2.1.2 什么是 GAVP？

GAVP 是以下四个属性的缩写：

<img src="../../assets/CleanShot%202026-12-05%20at%2010.16.50%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.16.50 PM@2x" style="zoom:50%;" />

这些属性通常定义在 `pom.xml` 中。

**POM（Project Object Model）** 是 Maven 用来描述 Project 信息和配置的模型，而 `pom.xml` 就是存放这些信息的 XML 文件。

例如：

```
<groupId>com.example</groupId>
<artifactId>student-management</artifactId>
<version>1.0.0</version>
<packaging>jar</packaging>
```

| Property     | 作用                | 是否必须提供     |
| ------------ | ------------------- | ---------------- |
| `groupId`    | 标识 Project 的归属 | Yes              |
| `artifactId` | 标识具体的 Project  | Yes              |
| `version`    | 标识 Project 的版本 | Yes              |
| `packaging`  | 决定 Packaging 类型 | No，默认为 `jar` |

**GAV 用于唯一标识 Project，而 P 用于指定 Project 的 Packaging 类型。**

#### 2.1.3 `groupId`

`groupId` 用于标识 Project 属于哪个组织、公司或团队。

例如：

```
<groupId>com.alibaba.sourcing</groupId>
```

![CleanShot 2026-12-05 at 10.17.26 PM@2x](../../assets/CleanShot%202026-12-05%20at%2010.17.26%20PM@2x.png)

常使用 Reverse Domain Name 的命名方式。例如 `example.com` 反过来就是 `com.example`。

**Reverse Domain Name 本身并不能防止 Naming Conflict**

真正减少 Naming Conflict 的原因是 **Domain Name 的唯一性，而不是 Reverse 这个操作。**

**那为什么还要 Reverse？**

主要是为了让命名结构按照**从大范围到小范围**的顺序组织，与 Java Package 的层级结构保持一致。

#### 2.1.4 `artifactId`

`artifactId` 用于标识一个组织下的具体 Project 或 Module。

**Module** 指一个较大 Project 中可以被单独组织和管理的组成部分。

例如，一个 Shopping System 可以包含多个 Maven Modules：

<img src="../../assets/CleanShot%202026-12-05%20at%2010.17.52%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.17.52 PM@2x" style="zoom:50%;" />

它们可以拥有相同的 `groupId`，但是使用不同的 `artifactId` 来区分。

#### 2.1.5 `version`

`version` 用于区分同一个 Project 的不同版本。

软件开发中常见的一种版本命名规范叫做 **Semantic Versioning（SemVer）**。

<img src="../../assets/CleanShot%202026-12-05%20at%2010.18.19%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.18.19 PM@2x" style="zoom:50%;" />

这里的 API 指 Project 对外提供的使用方式，例如其他 Developer 可以调用的 Public Methods。

| Version 变化      | 含义             |
| ----------------- | ---------------- |
| `1.0.0` → `2.0.0` | Breaking Changes |
| `1.0.0` → `1.1.0` | New Features     |
| `1.0.0` → `1.0.1` | Bug Fixes        |

注意：SemVer 是一种常见的命名规范，并不是 Maven 强制要求的版本格式。

#### 2.1.6 Packaging

首先理解两个术语：

**Build** 指将 Source Code 和 Resource Files 等转换成最终可使用的 Artifact 的整个过程。

**Packaging** 是 Build 过程的一部分，负责将编译后的文件和相关资源组织成最终的 Artifact。

Maven 中的 `packaging` 属性决定采用哪一种 Packaging 类型。

```
<packaging>jar</packaging>
```

当你执行：

```
mvn package
```

Maven 就会执行相应的 Build 步骤，并根据 `packaging` 生成对应的 Artifact。

<img src="../../assets/CleanShot%202026-12-05%20at%2010.19.01%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.19.01 PM@2x" style="zoom:50%;" />

常见的 Packaging 类型有三种：

| Packaging | 全称                    | 用途                                                  |
| --------- | ----------------------- | ----------------------------------------------------- |
| `jar`     | Java Archive            | 普通 Java Application 或 Library                      |
| `war`     | Web Application Archive | 部署到 Tomcat 等 Servlet Container 的 Web Application |
| `pom`     | Project Object Model    | 用于管理其他 Maven Projects                           |

**① `jar`**

`.jar` 本质上是一种基于 ZIP 格式的 Archive，可以包含编译后的 `.class` 文件以及 Resource Files。

```
<packaging>jar</packaging>
```

例如，生成：

```
student-management-1.0.0.jar
├── Main.class
├── Person.class
└── config.properties
```

这是 Maven 默认的 Packaging 类型，也是 Spring Boot Application 常用的 Packaging 类型。

**② `war`**

`.war` 是专门用于 Java Web Application 部署的 Archive。

```
<packaging>war</packaging>
```

传统 Java Web Application 通常采用以下部署方式：

<img src="../../assets/CleanShot%202026-12-05%20at%2010.19.39%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.19.39 PM@2x" style="zoom:50%;" />

**③ `pom`**

有时候，一个 Maven Project 本身并不负责实现应用功能，而是负责统一管理其他 Maven Projects。

这种 Project 通常使用：

```
<packaging>pom</packaging>
```

例如：

<img src="../../assets/CleanShot%202026-12-05%20at%2010.20.08%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.20.08 PM@2x" style="zoom:50%;" />

使用 `pom` 的 Project 不会生成普通的 `.jar` 或 `.war` 文件。

#### 2.1.7 为什么 GAV 如此重要？

因为 Maven 的 Dependency Management 就是建立在 GAV 的基础上的。

**Dependency** 指你的 Project 需要使用的其他 Library 或 Project。

假设你开发了一个 `student-management` Library，并将它发布到 Maven Repository。其他 Developer 就可以在自己的 `pom.xml` 中写：

```
<dependency>
    <groupId>com.example</groupId>
    <artifactId>student-management</artifactId>
    <version>1.0.0</version>
</dependency>
```

<img src="../../assets/CleanShot%202026-12-05%20at%2010.20.35%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.20.35 PM@2x" style="zoom:50%;" />

这就是为什么它们被称为 **Coordinates**：它们就像一个地址，让 Maven 能够准确找到需要的 Artifact。

### 2.2 Maven Project Structure

#### 2.2.1 为什么需要标准的 Project Structure？

假设 Maven 没有规定任何文件夹结构，每个 Developer 都可以随意存放文件。

一个 Developer 将 Java Code 放在 `code/`，另一个放在 `java/`，还有一个放在 `source/`。

那么 Maven 每次执行 Build 时，都需要 Developer 手动告诉它：

- Java Source Code 在哪里？
- Resource Files 在哪里？
- Test Code 在哪里？
- Build Artifact 应该存放在哪里？

为了避免重复配置，Maven 提供了标准的 Project Structure。

这种设计思想称为 **Convention over Configuration**：如果 Developer 遵循预先定义的规范，就不需要额外编写大量配置。

#### 2.2.2 Maven Standard Directory Layout

![Screenshot 2026-11-15 at 10.20.58 AM](../../assets/screenshot-2026-11-15-at-10-20-58-am-f6d4b405af33.png)

<img src="../../assets/CleanShot%202026-12-05%20at%2010.21.00%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.21.00 PM@2x" style="zoom:50%;" />

这是原文介绍的 Maven Project 标准结构。

| File / Directory     | 用途                          |
| -------------------- | ----------------------------- |
| `pom.xml`            | Maven Project 的配置文件      |
| `src/main/java`      | 存放正式的 Java Source Code   |
| `src/main/resources` | 存放正式的 Resource Files     |
| `src/test/java`      | 存放 Test Code                |
| `src/test/resources` | 存放测试所需的 Resource Files |

#### 2.2.3 什么是 Resource Files？

Resource Files 指程序需要使用，但通常不需要经过 Java Compiler 编译的文件。

例如 `application.properties`、`config.xml`、`logo.png`、`data.json` 等。

在 Build 时，Java Source Code 和 Resource Files 的处理方式有所不同。

<img src="../../assets/CleanShot%202026-12-05%20at%2010.21.34%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.21.34 PM@2x" style="zoom:50%;" />

#### 2.2.4 `controller`、`service`、`dao`、`model` 是 Maven 规定的吗？

**不是。** 这是需要特别区分的地方。

| Maven Directory Convention | Application Architecture Convention |
| -------------------------- | ----------------------------------- |
| `src/main/java`            | `controller`                        |
| `src/main/resources`       | `service`                           |
| `src/test/java`            | `dao`                               |
| `src/test/resources`       | `model`                             |

左边是 Maven 用于自动执行 Build 的目录规范。

右边则是 Developer 根据 Application 的职责划分而组织的 Java Packages。

其中：

- `controller`：负责接收 Request 和返回 Response。
- `service`：负责 Business Logic。
- `dao`：Data Access Object，负责访问 Database 等数据来源。
- `model`：存放表示数据结构的 Classes。

Maven 并不要求你必须创建这些 Packages。

### 2.3 本章总结

#### 2.3.1 作者真正想表达什么？

作者想让你理解 Maven 不只是一个用来下载 Dependencies 的工具，它还为 Java Project 提供了一套标准化的管理方式。

<img src="../../assets/CleanShot%202026-12-05%20at%2010.23.35%20PM@2x.png" alt="CleanShot 2026-12-05 at 10.23.35 PM@2x" style="zoom:50%;" />

#### 2.3.2 复习要点

这一章节最重要的是以下六点：

1. **GAV（GroupId + ArtifactId + Version）** 用于唯一标识 Maven Project，也是 Maven 查找 Dependencies 的基础。
2. **Packaging** 决定 Project 的 Packaging 类型，默认是 `jar`，常见的还有 `war` 和 `pom`。
3. `pom.xml` 是 Maven Project 的核心配置文件。
4. **Standard Directory Layout** 让 Maven 不需要额外配置，就可以找到 Source Code、Resource Files 和 Test Code。
5. Maven 默认将正式代码放在 `src/main/`，测试代码放在 `src/test/`。
6. `controller`、`service`、`dao` 等 Packages 属于 Application Architecture，并不是 Maven 强制规定的结构。



## 3. Maven Dependency Management

### 3.0 本章概述

这个章节主要介绍 Maven 如何帮助 Java Project 管理它所需要的第三方 Libraries。

作者想让你理解五个核心问题：

| 章节                                       | 核心问题                                                   |
| ------------------------------------------ | ---------------------------------------------------------- |
| 3.1 Dependency Management                  | 如何引入和管理 Dependency？                                |
| 3.2 Dependency Scopes & Version Management | Dependency 在什么时候生效？如何统一管理版本？              |
| 3.3 Dependency Resolution Failure          | Dependency 下载失败怎么办？                                |
| 3.4 Dependency Transitivity                | 为什么引入一个 Dependency 会自动引入其他 Dependencies？    |
| 3.5 Dependency Conflict                    | 当不同 Libraries 需要同一个 Library 的不同版本时，怎么办？ |

这个章节的重点不是背诵 XML 配置，而是**理解 Maven 背后管理 Dependencies 的机制。**

### 3.1 Dependency Management

#### 3.1.1 什么是 Dependency？

在理解 Dependency Management 之前，首先需要认识几个术语。

| Terminology                 | 含义                                                       |
| --------------------------- | ---------------------------------------------------------- |
| Library                     | 别人已经编写好的、可以重复使用的代码集合                   |
| Third-party Library         | 由其他开发者或组织提供的 Library                           |
| Dependency                  | 当前 Project 所依赖的外部 Library 或 Module                |
| JAR                         | 用于存储编译后的 Java Classes 和 Resource Files 的文件格式 |
| Repository                  | 用于存储和分发 Maven Artifacts 的地方                      |
| POM（Project Object Model） | 描述 Maven Project 信息的模型，通常通过 `pom.xml` 定义     |

例如，你正在开发一个 Java Web Application：

<img src="../../assets/CleanShot%202026-12-06%20at%209.29.37%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.29.37 PM@2x" style="zoom:50%;" />

你不需要自己编写 JSON 转换、Database 通信、Testing Framework 等功能，可以直接使用别人已经实现好的代码。

#### 3.1.2 为什么需要 Maven Dependency Management？

在没有 Maven 的情况下，如果你想使用 Jackson，你需要：

1. 在网上寻找 Jackson。
2. 手动下载 `.jar` 文件。
3. 将 `.jar` 文件添加到 Project。
4. 检查 Jackson 是否还需要其他 Libraries。
5. 手动处理不同 Libraries 之间的版本冲突。

如果一个 Project 需要几十甚至上百个 JAR，管理起来就非常麻烦。

使用 Maven 后，你只需要在 `pom.xml` 中声明：

```
<dependencies>
    <dependency>
        <groupId>com.fasterxml.jackson.core</groupId>
        <artifactId>jackson-databind</artifactId>
        <version>2.15.0</version>
    </dependency>
</dependencies>
```

这里的三个属性统称为 **GAV（Maven Coordinates）**。

| 属性         | 作用                   |
| ------------ | ---------------------- |
| `groupId`    | 标识所属的组织或项目组 |
| `artifactId` | 标识具体的 Library     |
| `version`    | 指定 Library 的版本    |

Maven 根据 GAV 找到对应的 Library，并自动将它引入 Project。

#### 3.1.3 Maven 如何下载 Dependency？

首先认识两种 Repository：

- **Local Repository**：存储在你电脑上的 Maven Repository，默认位置为 `~/.m2/repository`。
- **Remote Repository**：通过网络访问的 Repository，例如 Maven Central。

<img src="../../assets/CleanShot%202026-12-06%20at%209.29.59%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.29.59 PM@2x" style="zoom:50%;" />

![依赖管理](../../assets/image-c587ad68cbd0.png)

这个识别 Dependency、确定版本、寻找或下载所需 Library 的过程，称为 **Dependency Resolution**。

**作者想表达的是：**你只需要声明 Project 需要什么，Maven 就会负责寻找、下载和管理这些 Dependencies。

### 3.2 Dependency Scopes & Version Management

#### 3.2.1 Dependency Scopes

**什么是 Dependency Scope？**

一个 Java Project 通常会经历不同阶段：

| 阶段      | 含义                               |
| --------- | ---------------------------------- |
| Compile   | 将 `.java` 转换成 `.class`         |
| Test      | 编译和运行 Testing Code            |
| Runtime   | 实际运行 Application               |
| Packaging | 将 Project 打包成 `.jar` 或 `.war` |

并不是每一个 Library 在所有阶段都需要使用。

例如，JUnit 是 Testing Framework，你需要它来测试代码，但是正式部署 Application 后，不需要 JUnit 来处理用户的请求。

因此 Maven 提供了 **Dependency Scope，用来控制一个 Dependency 在哪些阶段可以被使用。**

**四种常见的 Dependency Scopes**

![CleanShot 2026-12-06 at 9.42.32 PM@2x](../../assets/CleanShot%202026-12-06%20at%209.42.32%20PM@2x.png)

这里的部署时携带指 Dependency 是否需要随 Application 一起提供，并不意味着普通 Maven JAR 默认会包含所有 Dependency 的内容。

**① `compile`（Default Scope）**

最常见的 Scope。如果没有指定 `scope`，Maven 默认使用 `compile`。

```
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
    <version>2.15.0</version>
    <scope>compile</scope>
</dependency>
```

例如 Jackson，你需要在 Main Code 中使用它，编译时需要，运行时也需要。

**② `provided`**

表示编译和测试时需要这个 Dependency，但是正式运行时，外部运行环境会提供它。

典型例子：Servlet API。

<img src="../../assets/CleanShot%202026-12-06%20at%209.41.20%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.41.20 PM@2x" style="zoom:50%;" />

因为部署到外部 Tomcat 时，Tomcat 已经提供 Servlet API，所以 Application 不需要再携带一份。

**③ `runtime`**

表示 Main Code 编译时不需要这个 Library，但运行时需要。

典型例子：MySQL Driver。

```
Connection connection = DriverManager.getConnection(
    url, username, password
);
```

你的代码可以使用 Java 本身提供的 JDBC API 完成编译。

但是在实际连接 MySQL 时，需要 MySQL Driver 提供具体实现。

因此可以配置：

```
<scope>runtime</scope>
```

**④ `test`**

表示这个 Dependency 只用于编译和运行 Testing Code。

例如 JUnit：

```
<dependency>
    <groupId>junit</groupId>
    <artifactId>junit</artifactId>
    <version>4.11</version>
    <scope>test</scope>
</dependency>
```

你可以在 `src/test/java` 中使用 JUnit，但是不能依靠这个 Dependency 在 `src/main/java` 中使用 JUnit。

以上对应原文 3.2.1。其中原文的 Scope 表是简化版，实际 `runtime` 也可以在 Test 阶段使用.



#### 3.2.2 Dependency Version Management

**什么是 Property？**

在 Maven 中，Property 是一个可以被定义和重复引用的配置值，类似于 Programming 中的 Variable。

假设你的 Project 需要多个使用相同版本号的 Dependencies。如果每个 Dependency 都写死版本号，那么以后修改版本时，就需要修改多个地方。

Maven 允许你使用 `<properties>` 统一管理这些值。

```
<properties>
    <junit.version>4.11</junit.version>
</properties>

<dependencies>
    <dependency>
        <groupId>junit</groupId>
        <artifactId>junit</artifactId>
        <version>${junit.version}</version>
        <scope>test</scope>
    </dependency>
</dependencies>
```

这里的执行逻辑是：

<img src="../../assets/CleanShot%202026-12-06%20at%209.32.04%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.32.04 PM@2x" style="zoom:50%;" />

除了版本，也可以使用 `<properties>` 管理其他配置：

```
<properties>
    <!-- Dependency Version -->
    <junit.version>4.11</junit.version>

    <!-- Encoding -->
    <project.build.sourceEncoding>
        UTF-8
    </project.build.sourceEncoding>

    <!-- Java Version -->
    <maven.compiler.source>1.8</maven.compiler.source>
    <maven.compiler.target>1.8</maven.compiler.target>
</properties>
```

**作者想表达的是：**将经常使用或可能发生改变的配置值集中管理，减少重复配置，提高 Maintainability。

注意，`<properties>` 本身不会引入任何 Dependency，它只是定义配置值。

### 3.3 Dependency Resolution Failure

Maven 在下载 Dependency 的过程中，有时候会出现错误。

作者介绍了三种常见原因。

| 原因                | 含义                                           |
| ------------------- | ---------------------------------------------- |
| Network Failure     | Maven 无法连接 Remote Repository               |
| Invalid Coordinates | GAV 写错，或者指定的版本不存在                 |
| Cache Problem       | 之前下载失败，导致本地留下失败记录或不完整文件 |

#### 3.3.1 什么是 Cache？

Cache 是为了避免重复执行相同操作而保存的信息。

Maven 不仅会缓存已经下载的 Libraries，也可能记录之前下载失败的信息，例如：

```
~/.m2/repository/
└── com/
    └── example/
        └── my-library/
            └── 1.0.0/
                └── my-library-1.0.0.jar.lastUpdated
```

`.lastUpdated` 文件可能记录 Maven 上一次下载失败的信息。

#### 3.3.2 如何排查 Dependency Resolution Failure？

<img src="../../assets/CleanShot%202026-12-06%20at%209.32.31%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.32.31 PM@2x" style="zoom:50%;" />

补充一个实用命令：

```
mvn clean compile -U
```

`-U` 可以强制 Maven 检查缺失的 Release 和更新后的 Snapshot。

原文说存在 `.lastUpdated` 就不会重新下载，这个描述不够严谨。Maven 还会根据 Update Policy 和是否强制更新来决定是否重试。

### 3.4 Dependency Transitivity（重点）

#### 3.4.1 什么是 Transitivity？

Transitivity 表示 Dependency 关系可以间接传递。

在这里，需要认识两个术语：

- **Direct Dependency**：你直接在 `pom.xml` 中声明的 Dependency。
- **Transitive Dependency**：你没有直接声明，但因为其他 Dependency 需要它，所以被 Maven 自动引入的 Dependency。

假设 Project A 需要 Library B，而 Library B 需要 Library C。

<img src="../../assets/CleanShot%202026-12-06%20at%209.32.58%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.32.58 PM@2x" style="zoom:50%;" />

Project A 只需要声明 Library B，Maven 就会读取 B 的 POM，发现 B 还需要 Library C，并根据传递规则自动引入 C。

#### 3.4.2 Jackson 示例

Jackson 的核心功能涉及三个 Libraries：

<img src="../../assets/CleanShot%202026-12-06%20at%209.33.13%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.33.13 PM@2x" style="zoom:50%;" />

你只需要引入：

```
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
    <version>2.15.0</version>
</dependency>
```

Maven 就会自动引入另外两个 Libraries。

#### 3.4.3 所有 Dependencies 都可以传递吗？

不可以。Dependency Transitivity 受到 Scope 的影响。

Provided and test 不会传递

为什么 `test` 不会传递？

假设 Library B 使用 JUnit 来测试自己的代码。

当你的 Project A 使用 Library B 时，你只需要 B 的功能，不需要 B 用来测试自己的工具。

因此 Maven 不会将 B 的 JUnit 自动传递给 A。

**作者想表达的是：**Dependency Transitivity 可以自动补全 Dependency Chain，同时避免引入不必要的 Libraries。

### 3.5 Dependency Conflict（重点）

#### 3.5.1 什么是 Dependency Conflict？

Dependency Conflict 指不同 Dependency Paths 要求使用同一个 Library 的不同版本。

例如：

<img src="../../assets/CleanShot%202026-12-06%20at%209.34.46%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.34.46 PM@2x" style="zoom:50%;" />

Maven 需要决定最终使用哪个版本。这个版本选择过程称为 **Dependency Mediation**。

#### 3.5.2 Maven 自动解决 Conflict 的规则

**Rule 1：Nearest Definition（最短路径优先）**

Maven 默认优先选择距离当前 Project 最近的 Dependency Version。

<img src="../../assets/CleanShot%202026-12-06%20at%209.35.01%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.35.01 PM@2x" style="zoom:50%;" />

因为 `X v0.0.2` 距离 Project A 更近，所以 Maven 选择它。

**注意：Maven 默认不是选择最新版本，而是选择最近路径的版本。**

**Rule 2：First Declaration Wins（先声明优先）**

如果两个 Dependency Paths 的长度相同，Maven 会选择先声明的路径所对应的版本。

<img src="../../assets/CleanShot%202026-12-06%20at%209.35.16%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.35.16 PM@2x" style="zoom:50%;" />

即使 `0.0.2` 是更新的版本，Maven 仍然会选择 `0.0.1`。

#### 3.5.3 如何手动解决 Dependency Conflict？

**方法一：声明 Direct Dependency**

假设原本的 Dependency Tree 是：

```
Project A
├── Library B
│   └── Library C v1.0
└── Library D
    └── Library C v2.0
```

你可以直接在 Project A 的 `pom.xml` 中声明 C v2.0：

```
Project A
├── Library B
│   └── Library C v1.0
├── Library D
│   └── Library C v2.0
└── Library C v2.0  ← Direct Dependency
```

因为 Direct Dependency 的路径最短，所以 Maven 默认会选择 C v2.0。

但是你必须确认 Library B 是否兼容 C v2.0，否则仍然可能出现 Runtime Error。

**方法二：Manual Exclusion**

Exclusion 的意思是主动排除某个 Transitive Dependency。

假设 A 需要 B，但是不想通过 B 引入 C。

<img src="../../assets/CleanShot%202026-12-06%20at%209.35.33%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.35.33 PM@2x" style="zoom:50%;" />

在 `pom.xml` 中可以这样写：

```
<dependency>
    <groupId>com.example</groupId>
    <artifactId>library-b</artifactId>
    <version>1.0</version>

    <!-- 排除 B 所依赖的 Library C -->
    <exclusions>
        <exclusion>
            <groupId>com.example</groupId>
            <artifactId>library-c</artifactId>
        </exclusion>
    </exclusions>

</dependency>
```

注意，Exclusion 只会排除经过这个 Dependency 的路径。如果其他 Library 也依赖 C，C 仍然可能通过其他路径被引入。

**作者想表达的是：**Maven 可以自动选择 Dependency Version，但是它无法保证选择的版本一定与所有 Libraries 兼容。因此，开发者仍然需要理解和处理 Dependency Conflict。

### 3.6 本章总结

以下是整个章节最值得记住的知识点。

| Concept                 | Key Takeaway                                            |
| ----------------------- | ------------------------------------------------------- |
| Dependency Management   | 自动下载和管理 Project 所需要的 Libraries               |
| GAV                     | 使用 `groupId`、`artifactId`、`version` 标识 Artifact   |
| Dependency Resolution   | 寻找、确定版本和下载 Dependencies 的过程                |
| Dependency Scope        | 控制 Dependency 在什么阶段生效                          |
| `compile`               | Default Scope，编译、测试和运行时都可以使用             |
| `provided`              | 编译和测试时需要，运行环境负责提供                      |
| `runtime`               | Main Code 编译时不需要，运行和测试时需要                |
| `test`                  | 只用于编译和运行 Testing Code                           |
| `<properties>`          | 集中管理可以重复引用的配置值                            |
| Dependency Transitivity | 自动引入其他 Dependencies 所依赖的 Libraries            |
| Dependency Conflict     | 不同 Dependency Paths 要求使用同一个 Library 的不同版本 |
| Nearest Definition      | 最短路径优先                                            |
| First Declaration Wins  | 路径长度相同时，先声明优先                              |
| `<exclusions>`          | 手动排除指定的 Transitive Dependency                    |

### 3.7 Spring Boot Starter 中的 Dependency Transitivity

结合后续 Spring Boot 课程，你会发现 Maven Dependency Management 非常重要。

例如，为什么我们只需要在 Spring Boot Project 中添加：

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

就可以直接使用 Spring MVC、Tomcat、Jackson？

因为 Spring Boot Starter 本身就声明了其他 Dependencies。

<img src="../../assets/CleanShot%202026-12-06%20at%209.35.59%20PM@2x.png" alt="CleanShot 2026-12-06 at 9.35.59 PM@2x" style="zoom:50%;" />

这就是 Dependency Transitivity 在实际 Java Web 开发中的应用。**整个章节最核心的思想：开发者负责声明 Project 需要哪些 Dependencies，而 Maven 负责解析、下载、传递和选择 Dependencies。** 但版本之间是否真正兼容，仍然需要开发者负责。

## 4、进行 Maven 工程构建

什么是 `target` 文件夹？为什么需要它？

先看一个最基础的计算机常识：你在项目里手写的 `.java` 文件（存放在 `src` 文件夹里）是给人看的，电脑无法直接运行它，必须先翻译成电脑能懂的 `.class` 文件，最后还要打包成一个成品。

如果把电脑自动生成的翻译文件和最终成品，和你辛辛苦苦手写的代码混放在同一个文件夹里，项目很快就会乱成一团，清理旧文件时也很容易误删你写的代码。

因此，Maven 设计了 `**target**` **文件夹**——你可以把它理解成“自动生成的半成品与成品存放区”。每次你让 Maven 构建项目时，它都会自动创建 `target` 文件夹，把翻译好的 `.class` 文件、复制过来的配置文件以及最终打好的包统一放进去。你随时可以放心地把整个 `target` 文件夹删掉再重新生成，完全不会伤到你手写的 `src` 代码。

### 4.1 为什么需要 Project Build？它到底在做什么？

在看具体流程前，先认识 4 个核心术语：

- **Source Code**：你亲手写的 `.java` 源代码，存放在 `src/main/java/` 目录下。
- **Compile**：把人类能看懂的 `.java` 文件翻译成电脑能执行的 `.class` 文件的过程。
- **Resource Files**：程序运行时需要用到、但**不需要被 Compile** 的文件，存放在 `src/main/resources/` 目录下。常见的包括：配置文件（`application.properties`、`application.yml`）、图片（`logo.png`、`background.jpg`）、文本文件（`data.txt`）、数据文件（`config.json`、`settings.xml`）和数据库脚本（`schema.sql`）。
- **Package**：把 Compile 好的 `.class` 文件和 Resource Files 打包压缩成一个独立的成品文件（普通 Java 程序是 `.jar`，Java Web 网站程序是 `.war`），方便直接部署到服务器上运行。

**什么是 Project Build（项目构建）？** 它就是把 Source Code、第三方 Dependency 库和 Resource Files 转换成可运行或可部署成品的完整过程，通常包含 Compile、链接依赖库、Package 和部署等步骤。常见构建工具包括 Maven、Gradle、Ant 等。

**为什么要用 Maven 来做，而不是自己手动弄？** 它能帮你自动化完成繁琐的构建和部署，让你专心写业务代码，还能把多位开发者的代码顺畅地汇总到一起，大幅降低手动操作出错的风险。

**具体例子：当你运行 `mvn package` 时，Maven 在后台按顺序做了 3 件事：**

1. **Compile Source Code**：把 `src/main/java/` 里的 `.java` 文件 Compile 成 `.class` 文件。
2. **Copy Resources**：把 `src/main/resources/` 里的 Resource Files 原封不动地复制到 `target/classes/` 目录中（不进行 Compile）。
3. **Package**：把 `target/classes/` 里的 `.class` 文件和 Resource Files 一起打包成一个 `.jar`（或 `.war`）文件。

### 4.2 如何指挥 Maven 干活？（常用命令）

触发构建有两种方式：在编程软件（IDE）的侧边栏里直接点按钮（可视化方式），或者在命令行终端里敲命令。

- **命令行必记前提**：敲 Maven 命令时，**当前终端必须停留在包含 `pom.xml` 文件的那个文件夹里**（Maven 需要读 `pom.xml` 才能认识你的项目）。

<img src="../../assets/image-20251201160230369-73fb368b0c6f.png" alt="image-20251201160230369" style="zoom:60%;" />

在看命令表之前，先认识两个存放成品的仓库概念：

- **Local Repository**：位于你**自己电脑本地**的 Maven 仓库，用来存你自己打包好的成品或下载下来的第三方库。
- **Remote Repository（私服仓库）**：公司或团队搭建在服务器上的共享仓库，用来把你的成品上传给团队里的其他人使用。

| 命令          | 作用                                                         |
| ------------- | ------------------------------------------------------------ |
| `mvn clean`   | 删除 `target` 文件夹，把之前 Compile 或 Package 生成的旧文件全部清空。 |
| `mvn compile` | Compile 项目源代码，自动生成 `target` 文件夹。               |
| `mvn test`    | 运行你写的测试代码。                                         |
| `mvn package` | 将项目打包，在 `target` 文件夹里生成 `.jar` 或 `.war` 文件。 |
| `mvn install` | 打包完成后，把成品上传到你电脑的 Local Repository。          |
| `mvn deploy`  | 打包完成后，把成品上传到公司/团队的私服仓库。                |
| `mvn site`    | 生成项目的文档站点/报告。                                    |

**实际开发习惯**：为了防止旧文件残留引发奇怪的 Bug，开发者经常把命令连在一起敲，比如 `mvn clean package`（先删旧 `target`，再重新打包）或 `mvn clean install`。

### 4.3 为什么敲一个 `mvn package`，它会自动先 Compile 和 Test？

**为什么需要 Maven Build Lifecycle？** 如果每次打包你都得手动按顺序敲一遍“先 Compile → 再处理资源 → 再 Test → 最后 Package”，既麻烦又容易漏步骤。为了简化流程，Maven 提前规定好了一套固定顺序的流水线，叫做 **Maven Build Lifecycle**。

流水线上的每一个步骤就是一个 **Phase**（对应上面表格里的命令）。**核心规则是：只要你触发了流水线后面的某个命令，Maven 就会自动把排在它前面的所有步骤按顺序全部执行一遍**。

Maven 一共有 **3 条彼此独立的 Lifecycle**：

1. **Clean Lifecycle（清理周期）**：只负责清理 `target`，包含 `clean`。
2. **Default Lifecycle（默认周期）**：最核心的构建流水线，按顺序包含 `compile` → `test` → `package` → `install` / `deploy`。
3. **Site Lifecycle（报告周期）**：负责生成项目报告，包含 `site`。

*(这就是为什么单独敲 `mvn package` 会自动执行 `compile` 和 `test`，但不会自动执行 `clean`——因为它们属于两条独立的流水线，所以才需要组合写 `mvn clean package`。)*

**那底层到底是谁在干活？（Lifecycle、命令、Plugin 三者关系）** 先认识 **Plugin**：它是真正在后台干具体苦力的功能插件（例如 `maven-compiler-plugin` 专门负责 Compile，`maven-surefire-plugin` 专门负责跑 Test，`maven-jar-plugin` 专门负责打 `.jar` 包）。

你只需要记住一条关系链：

> **Lifecycle（流水线） → 包含多个命令 / Phase（快捷按钮） → 对应多个 Plugin（真正干活的工人）**

敲 Lifecycle 命令只是为了让你省事，背后真正完成构建工作的是一个个 Plugin。

### 4.4 如何自定义构建规则？（`pom.xml` 中的 `<build>` 标签）

Maven 自带一套默认配置，所以普通项目什么都不写也能直接构建。但如果你需要改变默认行为，可以在 `pom.xml` 中添加 `<build>` 标签来定制，最常见有以下 3 种需求：

1. 修改打包出来的文件名（`<finalName>`）

Maven 默认的打包命名规则是 `artifactId-version.打包方式`（比如 `my-app-1.0.jar`）。如果你想自己起名，可以加上 `<finalName>`：

```xml
<build>
  <finalName>my-custom-name</finalName>
</build>
```

2. 手动控制要打包哪些 Resource Files（`<resources>`）

**初学者最容易踩的坑**：Maven 默认只会把 `src/main/java` 里的 `.java` 文件 Compile 到 `classes` 目录；如果你把 `.xml` 等非 Java 文件放在了 `src/main/java` 里，Maven **默认会忽略它，不会打包进去**。

如果你需要把特定文件夹里的静态资源打进 `classes` 目录，或者想精准控制“包含哪些文件（`<includes>`）”、“排除哪些文件（`<excludes>`）”，就用 `<resources>` 配置：

```xml
<build>
  <resources>
    <resource>
      <directory>src/main/resources</directory>
      <includes>
        <include>**/*.xml</include>
        <include>**/*.properties</include>
      </includes>
      <excludes>
        <exclude>spring/*</exclude>
      </excludes>
    </resource>
  </resources>
</build>
```

3. 配置或升级构建工具（`<plugins>`）

**一定要分清 Dependency 和 Plugin 的区别**：

- **Dependency（写在 `<dependencies>` 里）**：你的**业务代码**在编写或运行时需要调用的第三方代码库。
- **Plugin（写在 `<build><plugins>` 里）**：用来控制或扩展 **Maven 构建流程本身**的工具（比如设置 JDK 编译版本、使用 Tomcat 插件、或者升级版本过低的打包插件）。

例如，如果你使用的是 JDK 17，遇到旧版 `.war` 打包插件不兼容报错，就可以在 `<build><plugins>` 中手动把 `maven-war-plugin` 升级到更高版本：

```xml
<build>
  <plugins>
    <plugin>
      <groupId>org.apache.maven.plugins</groupId>
      <artifactId>maven-war-plugin</artifactId>
      <version>3.2.2</version>
    </plugin>
  </plugins>
</build>
```

以下是整理好的 **Q&A 笔记版**，你可以直接复制粘贴到你的笔记软件（如 Typora / Notion / Obsidian）中：

### 4.5：Maven 工程构建（核心 Q&A）

**Q1：为什么只运行 `mvn package`，Maven 会自动帮我执行 `compile` 和 `test`？** **A1：** 这是由 **Maven Build Lifecycle** 机制决定的。**Lifecycle** 是一组预先规定好顺序的构建步骤（**Phase**），当你触发排在后面的命令时，Maven 会自动把该周期内排在它前面的所有步骤按顺序全部执行一遍。因为 `compile`、`test`、`package` 都按顺序属于 **Default Lifecycle**，所以执行 `package` 会自动先跑完 `compile` 和 `test`。

**Q2：`mvn package` 会顺便清理旧的 `target` 文件夹吗？如何做到“先清理，再打包”？** **A2：** 不会。Maven 有 3 条彼此独立的 **Lifecycle**，清理 `target` 文件夹的 `clean` 属于 **Clean Lifecycle**，而 `package` 属于 **Default Lifecycle**，两者互不触发。因此，要实现“先删旧文件，再重新打包”，必须组合执行命令：`mvn clean package`。

**Q3：如果把配置文件（如 `settings.xml`）放在 `src/main/java/` 下，运行 `mvn package` 后为什么 `.java` 文件被打包了，而 `.xml` 文件却不见了？** **A3：** 在 Maven 的默认构建规则中：

- `src/main/java/` 目录下的 `.java` 文件会被 **Compile** 成 `.class` 文件并输出到 `target/classes/` 目录中。
- 放在 `src/main/java/` 下的 `.xml` 等非 Java 文件默认会被忽略，不会被打包。
- 只有放在 `src/main/resources/` 目录下的 **Resource Files**，才会在构建时默认被直接复制到 `target/classes/` 并一起打包。

**Q4：如何解决配置文件未被打包进去的问题？** **A4：** 有 2 种解决办法：

- **方法 1（推荐，遵循标准结构）**：将配置文件移动到 `src/main/resources/` 目录下。
- **方法 2（自定义配置）**：在 `pom.xml` 的 `<build><resources>` 标签中，手动指定需要打包的目录，并使用 `<includes>` / `<excludes>` 控制包含与排除规则。

**Q5：升级 JDK 17 后遇到 `maven-war-plugin` 版本过低报错，把它配置到 `<dependencies>` 标签里可以吗？Dependency 和 Plugin 有什么区别？** **A5：** 不可以。两者的职责完全不同：

- **Dependency（写在 `<dependencies>` 中）**：你的项目代码在编译或运行时所需要的第三方库或模块。
- **Plugin（写在 `<build><plugins>` 中）**：用于扩展或控制 Maven 自身构建过程的工具（如编译、测试、打包、配置 JDK 编译版本、升级低版本打包插件等）。

**Q6：升级 `maven-war-plugin` 这类构建插件，应该写在 `pom.xml` 的哪个标签下？** **A6：** 应该配置在 `<build>` 标签下的 `<plugins>` 标签内（具体写在 `<plugin>` 中）。

## 5、Maven 工程继承和聚合关系 Project Inheritance and Aggregation Relationships

### 5.1 Maven 工程继承关系

> Inheritance 允许多个 Maven Projects 继承同一个 Parent Project 的配置。

1. **继承概念**  

   Maven 继承是指在 Maven 项目中，让一个项目从另一个项目中继承配置信息的机制。继承可以让多个项目共享同一份**配置信息**，简化管理与维护工作。

   <img src="../../assets/image-gwh0jhem-p-d8029e802c28.png" style="zoom:50%;" />

2. **继承作用**
   - 统一版本：大型项目拆多个模块后，父工程集中管理依赖版本，所有子模块直接复用，避免各模块版本不一致导致冲突
   - 复用经验：把调试好的依赖组合声明在父工程，子模块直接继承，避免重复声明

   简单说：父工程当“依赖管家”，子模块省心又规范。

3. **继承语法**

   - 父工程 Parent Project 
     ```xml
     <groupId>com.atguigu.maven</groupId>
     <artifactId>pro03-maven-parent</artifactId>
     <version>1.0-SNAPSHOT</version>
     <!-- 当前工程作为父工程，它要去管理子工程，所以打包方式必须是 pom -->
     <packaging>pom</packaging>
     ```
   - 子工程 Child Project
     ```xml
     <!-- 使用 parent 标签指定当前工程的父工程 -->
     <parent>
       <!-- 父工程的坐标 -->
       <groupId>com.atguigu.maven</groupId>
       <artifactId>pro03-maven-parent</artifactId>
       <version>1.0-SNAPSHOT</version>
     </parent>
     
     <!-- 子工程的坐标 -->
     <!-- 如果子工程坐标中的 groupId 和 version 与父工程一致，那么可以省略 -->
     <!-- <groupId>com.atguigu.maven</groupId> -->
     <artifactId>pro04-maven-module</artifactId>
     <!-- <version>1.0-SNAPSHOT</version> -->
     ```

4. **父工程依赖统一管理**

   > dependencies(只要声明就下载) ： 父模块的dependencies里声明的依赖，子模块直接使用，无需任何声明
   >
   > dependencyManagement(只声明下载，孩子模块用时才会下载)： 父模块dependencyManagement里声明的依赖，子模块需要声明后才能使用

   - 父工程声明版本
     ```xml
     <!-- 使用 dependencyManagement 标签配置对依赖的管理 -->
     <!-- 被管理的依赖并没有真正被引入到工程 -->
     <dependencyManagement>
       <dependencies>
         <dependency>
           <groupId>org.springframework</groupId>
           <artifactId>spring-core</artifactId>
           <version>6.0.6</version>
         </dependency>
         <dependency>
           <groupId>org.springframework</groupId>
           <artifactId>spring-beans</artifactId>
           <version>6.0.6</version>
         </dependency>
         <dependency>
           <groupId>org.springframework</groupId>
           <artifactId>spring-context</artifactId>
           <version>6.0.6</version>
         </dependency>
         <dependency>
           <groupId>org.springframework</groupId>
           <artifactId>spring-expression</artifactId>
           <version>6.0.6</version>
         </dependency>
         <dependency>
           <groupId>org.springframework</groupId>
           <artifactId>spring-aop</artifactId>
           <version>6.0.6</version>
         </dependency>
       </dependencies>
     </dependencyManagement>
     ```
   - 子工程引用版本
     ```xml
     <!-- 子工程引用父工程中的依赖信息时，可以把版本号去掉 -->
     <!-- 去掉版本号表示子工程依赖版本由父工程决定 -->
     <!-- 具体来说由父工程的 dependencyManagement 决定 -->
     <dependencies>
       <dependency>
         <groupId>org.springframework</groupId>
         <artifactId>spring-core</artifactId>
       </dependency>
       <dependency>
         <groupId>org.springframework</groupId>
         <artifactId>spring-beans</artifactId>
       </dependency>
       <dependency>
         <groupId>org.springframework</groupId>
         <artifactId>spring-context</artifactId>
       </dependency>
       <dependency>
         <groupId>org.springframework</groupId>
         <artifactId>spring-expression</artifactId>
       </dependency>
       <dependency>
         <groupId>org.springframework</groupId>
         <artifactId>spring-aop</artifactId>
       </dependency>
     </dependencies>
     ```

### 5.2 Maven 工程聚合关系

> Aggregation 允许你通过一个 Maven Project，同时构建多个 Modules。

1. **聚合概念**  

   Maven 聚合是指将多个项目组织到一个父级项目中，以便一起构建和管理的机制。聚合可以帮助我们更好地管理一组相关的子项目，同时简化它们的构建与部署过程。

2. **聚合作用**
   
   1. 管理多个子项目：通过聚合将多个子项目组织在一起，方便管理与维护
   2. 构建和发布一组相关项目：一个命令构建和发布多个相关项目，简化部署与维护
   3. 优化构建**顺序**：对多个项目进行顺序控制，避免依赖混乱导致构建失败
4. 统一管理依赖项：父项目统一管理公共依赖与插件，避免重复定义
   
3. **聚合语法**  

   父项目中包含的子项目列表：

   ```xml
   <project>
       
     <groupId>com.example</groupId>
     <artifactId>parent-project</artifactId>
     <version>1.0.0</version>
       
     <packaging>pom</packaging>
     
     <modules>
       <module>child-project1</module>
       <module>child-project2</module>
     </modules>
       
   </project>
   ```

4. **聚合演示**  
   通过触发父工程构建命令，引发所有子模块构建（产生反应堆）：

   <img src="../../assets/image-sopelm6plb-79c63cae78e4.png" style="zoom: 50%;" />

## 6、Maven 仓库之间的关系和优先级

### 6.1 仓库类型介绍

Maven 仓库主要分为三类：本地仓库（Local Repository）、中央仓库（Central Repository）、远程仓库（Remote Repository）。

1. **本地仓库**  

   Maven 在本地系统上创建的目录，用于存储构建所需的依赖与插件。每个用户都有一个本地仓库，位于用户主目录下的 `.m2` 文件夹。当 Maven 需要某个依赖时，会先查本地仓库：若存在则直接使用，否则向远程仓库请求下载。

2. **中央仓库**  

   Maven 官方维护的仓库，包含大量开源构件，是默认访问的仓库。当本地仓库不存在所需依赖时，Maven 会从中央仓库下载并缓存到本地。也可以配置使用其他公共或私有的中央仓库。

3. **远程仓库**  

   通常由管理员或团队维护，用于共享内部构件或作为第三方依赖的备选源。Maven 会检查远程仓库中是否存在所需依赖：存在则下载并缓存到本地。远程仓库可以是私有的或公共的，也可能作为镜像仓库使用。

仓库优先级：**本地仓库 > 远程仓库 > 中央仓库**。也就是说，只要本地仓库中已存在所需依赖，Maven 会直接使用本地依赖，不再访问远程/中央仓库。

总之，Maven 仓库机制为依赖与插件管理提供了核心支持，使项目构建与部署更加便捷高效。理解并掌握仓库机制对于 Maven 使用至关重要。

### 6.2 仓库关系和流程图解

<img src="../../assets/image-86438ac971a1.png" alt="仓库关系" style="zoom:100%;" />

## 7、Maven 实战案例：分布式 Maven 工程架构

### 7.1 项目需求和结构分析

<img src="../../assets/image-28575ab2a09b.png" alt="img" style="zoom:50%;" />

需求案例：搭建一个电商平台项目。该平台包括用户服务、订单服务、通用工具模块等。本案例不写业务代码，重点在于：**实现分布式项目创建与依赖管理**。

项目架构：

1. 用户服务：负责处理用户相关逻辑，例如用户信息管理、用户注册、登录等
2. 订单服务：负责处理订单相关逻辑，例如订单创建、订单支付、退货、订单查看等
3. 通用模块：存放各服务通用工具类，其他服务依赖此模块

服务依赖：

1. 用户服务（1.0.1）
   ```json
   - spring-context 6.0.6
   - spring-core 6.0.6
   - spring-beans 6.0.6
   - jackson-databind / jackson-core / jackson-annotations 2.15.0
   ```
2. 订单服务（1.0.1）
   ```json
   - shiro-core 1.10.1
   - spring-context 6.0.6
   - spring-core 6.0.6
   - spring-beans 6.0.6
   ```
3. 通用模块（1.0.1）
   ```json
   - commons-io 2.11.0
   ```

### 7.2 项目搭建与依赖管理

#### 7.2.1 父模块搭建（micro-shop）

1. 创建父工程

   <img src="../../assets/image-176458153519922-adde58072bbd.png" alt="img" style="zoom:40%;" />

2. `pom.xml` 配置

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <project xmlns="http://maven.apache.org/POM/4.0.0"
            xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
            xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
       <modelVersion>4.0.0</modelVersion>
   
       <groupId>com.atguigu</groupId>
       <artifactId>micro-shop</artifactId>
       <version>1.0.1</version>
       <!-- 父工程不打包，所以选择 pom 值 -->
       <packaging>pom</packaging>
   
       <properties>
           <spring.version>6.0.6</spring.version>
           <jackson.version>2.15.0</jackson.version>
           <shiro.version>1.10.1</shiro.version>
           <commons.version>2.11.0</commons.version>
           <maven.compiler.source>17</maven.compiler.source>
           <maven.compiler.target>17</maven.compiler.target>
           <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
       </properties>
   
       <!-- 依赖管理 -->
       <dependencyManagement>
           <dependencies>
               <!-- spring-context 会依赖传递 core / beans -->
               <dependency>
                   <groupId>org.springframework</groupId>
                   <artifactId>spring-context</artifactId>
                   <version>${spring.version}</version>
               </dependency>
   
               <!-- jackson-databind 会依赖传递 core / annotations -->
               <dependency>
                   <groupId>com.fasterxml.jackson.core</groupId>
                   <artifactId>jackson-databind</artifactId>
                   <version>${jackson.version}</version>
               </dependency>
   
               <!-- shiro-core -->
               <dependency>
                   <groupId>org.apache.shiro</groupId>
                   <artifactId>shiro-core</artifactId>
                   <version>${shiro.version}</version>
               </dependency>
   
               <!-- commons-io -->
               <dependency>
                   <groupId>commons-io</groupId>
                   <artifactId>commons-io</artifactId>
                   <version>${commons.version}</version>
               </dependency>
           </dependencies>
       </dependencyManagement>
   
       <dependencies>
           <!-- 父工程添加依赖，会自动传递给所有子工程，不推荐 -->
       </dependencies>
   
       <!-- 统一更新子工程打包插件 -->
       <build>
           <!-- JDK17 和 war 包版本插件不匹配 -->
           <plugins>
               <plugin>
                   <groupId>org.apache.maven.plugins</groupId>
                   <artifactId>maven-war-plugin</artifactId>
                   <version>3.2.2</version>
               </plugin>
           </plugins>
       </build>
   </project>
   ```

#### 7.2.2 通用模块（common-service）

1. 创建通用模块

   <img src="../../assets/image-17645815061034-b914fdc1b624.png" alt="img" style="zoom:50%;" />

   <img src="../../assets/image-17645815061045-05f182ff0670.png" alt="img" style="zoom:50%;" />

2. `pom.xml` 配置

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <project xmlns="http://maven.apache.org/POM/4.0.0"
            xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
            xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
       <modelVersion>4.0.0</modelVersion>
       <parent>
           <groupId>com.atguigu</groupId>
           <artifactId>micro-shop</artifactId>
           <version>1.0.1</version>
       </parent>
       <artifactId>common-service</artifactId>
       <!-- 打包方式默认就是 jar -->
       <packaging>jar</packaging>
   
       <properties>
           <maven.compiler.source>17</maven.compiler.source>
           <maven.compiler.target>17</maven.compiler.target>
           <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
       </properties>
   
       <dependencies>
           <!-- 声明 commons-io，继承父工程版本 -->
           <dependency>
               <groupId>commons-io</groupId>
               <artifactId>commons-io</artifactId>
           </dependency>
       </dependencies>
   </project>
   ```

#### 7.2.3 用户模块（user-service）

1. 创建模块

   <img src="../../assets/image-17645815061046-d4ea40da5e4e.png" alt="img" style="zoom:50%;" />

   <img src="../../assets/image-17645815061047-3e7e3dd4f166.png" alt="img" style="zoom:50%;" />

2. `pom.xml` 配置

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <project xmlns="http://maven.apache.org/POM/4.0.0"
            xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
            xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
     <modelVersion>4.0.0</modelVersion>
     <parent>
       <groupId>com.atguigu</groupId>
       <artifactId>micro-shop</artifactId>
       <version>1.0.1</version>
     </parent>
     <artifactId>user-service</artifactId>
     <packaging>war</packaging>
   
     <properties>
       <maven.compiler.source>17</maven.compiler.source>
       <maven.compiler.target>17</maven.compiler.target>
       <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
     </properties>
   
     <dependencies>
       <!-- 添加 spring-context 自动传递 core / beans -->
       <dependency>
         <groupId>org.springframework</groupId>
         <artifactId>spring-context</artifactId>
       </dependency>
   
       <!-- 添加 jackson-databind 自动传递 core / annotations -->
       <dependency>
         <groupId>com.fasterxml.jackson.core</groupId>
         <artifactId>jackson-databind</artifactId>
       </dependency>
     </dependencies>
   </project>
   ```

#### 7.2.4 订单模块（order-service）

1. 创建模块

   <img src="../../assets/image-17645815061048-cbf61fcb590b.png" alt="img" style="zoom:50%;" />

   <img src="../../assets/image-17645815061047-3e7e3dd4f166.png" alt="img" style="zoom:50%;" />

2. `pom.xml`

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <project xmlns="http://maven.apache.org/POM/4.0.0"
            xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
            xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
       <modelVersion>4.0.0</modelVersion>
       <parent>
           <groupId>com.atguigu</groupId>
           <artifactId>micro-shop</artifactId>
           <version>1.0.1</version>
       </parent>
   
       <artifactId>order-service</artifactId>
       <packaging>war</packaging>
   
       <properties>
           <maven.compiler.source>17</maven.compiler.source>
           <maven.compiler.target>17</maven.compiler.target>
           <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
       </properties>
   
       <dependencies>
           <!-- 继承父工程依赖版本 -->
           <dependency>
               <groupId>org.springframework</groupId>
               <artifactId>spring-context</artifactId>
           </dependency>
   
           <!-- 继承父工程依赖版本 -->
           <dependency>
               <groupId>org.apache.shiro</groupId>
               <artifactId>shiro-core</artifactId>
           </dependency>
       </dependencies>
   </project>
   ```

> 注意：
>
> 避免循环依赖，会报错 -> ProjectCycleException
>
> | Situation                            | Maven Dependency Required? | `import` Required? |
> | ------------------------------------ | -------------------------- | ------------------ |
> | Same Module, Same Package            | No                         | No                 |
> | Same Module, Different Package       | No                         | Usually Yes        |
> | Different Modules, Same Package      | Yes                        | No                 |
> | Different Modules, Different Package | Yes                        | Usually Yes        |
>
> 面试题
>
>       1) dependencies和dependencyManagement使用区别？
>                
>       2) 如何解决依赖冲突问题？
