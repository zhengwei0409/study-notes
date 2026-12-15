# **Chapter 2 — The Spring context: Defining beans**

## **2.0 Introduction**

这一章正式开始介绍 Spring Framework 最基础的机制：**Spring Context**。

在 Introduction 中，作者主要希望你理解什么是 Spring Context、为什么需要它，以及什么是 Bean。

### **2.0.1 为什么需要 Spring Context？**

回想一下 Chapter 1，我们学习 Spring 的原因，是因为 Spring 提供了许多现成的功能，让我们不需要从零开始开发整个 Application。

但是，这里存在一个问题：**Spring 如何将它提供的功能应用到我们自己编写的 Java Object 上？**

假设我们编写了一个普通的 Java Class：

```
public class UserService {
    public void register() {
        System.out.println("User registered");
    }
}
```

然后，我们使用 Java SE 学过的方式创建一个 Object：

```
UserService userService = new UserService();
```

即使我们已经在 Project 中引入了 Spring Framework，Spring 默认也不会自动知道我们创建了这个 Object，更不会自动管理它。

<img src="./assets/CleanShot%202026-12-15%20at%2011.54.37%20AM.png" alt="CleanShot 2026-12-15 at 11.54.37 AM" style="zoom:67%;" />

因此，我们需要一种机制，让 Spring 知道哪些 Object 是我们希望它管理的。

这就是 Spring Context 存在的原因。

### **2.0.2 什么是 Spring Context？**

Spring Context，也称为 **Application Context**。

作者建议我们将 Spring Context 想象成 Application 内存中的一个容器，里面存放着所有我们希望 Spring 管理的 Object。

例如，我们的 Application 中有五个 Object，但是我们只希望 Spring 管理其中三个，那么我们就让这三个 Object 成为 Spring Context 的一部分。

<img src="./assets/CleanShot%202026-12-15%20at%2011.54.56%20AM.png" alt="CleanShot 2026-12-15 at 11.54.56 AM" style="zoom:67%;" />

这样，Spring 就可以管理 Object A、B 和 C，并让这些 Object 使用 Spring 提供的相关功能。

需要注意的是，作者所说的「内存中的一个容器」是一种帮助理解的比喻，并不是说 JVM 为 Spring 划分了一个特殊的 Memory Area。

目前，你可以简单地把 Spring Context 理解为：

**Spring 用来管理我们指定的 Java Object 的容器。**

### **2.0.3 什么是 Bean？**

在 Spring 中，我们将由 Spring Context 管理的 Object Instance 称为 **Bean**。

Bean 并不是一种新的 Java Data Type，也不是一种特殊的 Class。

它仍然是我们在 Java SE 中学习过的普通 Object，只不过现在由 Spring 管理。

<img src="./assets/CleanShot%202026-12-15%20at%2011.55.14%20AM.png" alt="CleanShot 2026-12-15 at 11.55.14 AM" style="zoom:80%;" />

这两个 Object 可以来自同一个 Class，它们之间最主要的区别是管理方式。

| Term              | Meaning                       |
| ----------------- | ----------------------------- |
| Class             | 定义 Object 的结构和行为      |
| Object / Instance | 根据 Class 创建出来的实际实体 |
| Bean              | 由 Spring 管理的 Object       |
| Spring Context    | 管理 Bean 的容器              |

因此，你可以记住这样一句话：

**所有 Spring Bean 都是 Java Object，但不是所有 Java Object 都是 Spring Bean。**

### **2.0.4 与 Chapter 1 的 IoC 有什么关系？**

在 Chapter 1 中，我们已经学习过 Inversion of Control（IoC）。

它的核心思想是：原本由 Application 自己掌握的部分控制权，现在交给 Framework。

Spring Context 正是实现这个思想的核心机制。

<img src="./assets/CleanShot%202026-12-15%20at%2011.55.31%20AM.png" alt="CleanShot 2026-12-15 at 11.55.31 AM" style="zoom:80%;" />

以前我们自己管理 Object，现在我们可以选择让 Spring 帮我们管理 Object。

这也解释了为什么 Spring Context 经常被称为 **IoC Container**。

IoC 是一种设计思想，而 Spring Context 是 Spring 实现这种思想的机制之一。

### **2.0.5 是否所有 Object 都需要成为 Bean？**

不需要。

作者在 Introduction 的最后特别强调，我们不需要将 Application 中所有的 Object 都放入 Spring Context。

只有我们希望 Spring 管理的 Object，才需要成为 Bean。

至于如何判断哪些 Object 应该成为 Bean，作者目前并不要求你掌握。现阶段，你只需要学习如何将 Object 加入 Spring Context。

### **2.0.6 为什么这一章叫 Defining Beans？**

这里的 Defining Beans，并不是指我们如何编写 Java Class，而是指我们如何告诉 Spring：

“哪些 Object 是我希望你管理的？”

作者将学习过程分成两个阶段：

<img src="./assets/CleanShot%202026-12-15%20at%2011.55.52%20AM.png" alt="CleanShot 2026-12-15 at 11.55.52 AM" style="zoom:87%;" />

先让 Spring 认识这些 Object，再学习如何让它们相互合作。

这就是作者安排 Chapter 2 和 Chapter 3 的逻辑。

### **2.0.7 Summary**

读完 Introduction，你只需要掌握以下四个知识点：

- **Spring Context**：Spring 用来管理指定 Object 的容器。
- **Bean**：由 Spring 管理的 Object。
- **Spring Context 的目的**：让 Spring 能够管理我们编写的 Object，并将 Framework 提供的功能应用到 Application 中。
- **不是所有 Object 都需要成为 Bean**：只有需要 Spring 管理的 Object 才需要加入 Spring Context。

本次讲解中的 `UserService` 和示意图是我补充的理解示例，其余核心内容遵循书本 Introduction 的范围。

至于 Spring 如何管理 Bean，以及我们如何将 Object 加入 Spring Context，就是接下来需要学习的内容。目前不需要提前研究。

## **2.1 Creating a Maven project**

这一节还没有真正开始讲解 Spring，而是在为接下来学习 Spring 准备开发环境。

作者的目标是让你掌握如何创建一个普通的 Java Maven project，以及如何将 Spring 作为 dependency 引入这个 project。

你需要先建立一个重要的认知：**Spring 本质上也是别人已经写好的 Java code。我们需要先将这些 code 引入自己的 project，才能使用 Spring 提供的功能。**

### **2.1.1 为什么需要 Maven？**

假设你现在已经学完 Java SE，你能够使用 JDK 提供的功能，例如：

```
import java.util.ArrayList;
import java.util.HashMap;
```

这些 class 已经包含在 JDK 中，所以你可以直接使用。

但是，如果你想使用 Spring 提供的 class：

```
import org.springframework.context.ApplicationContext;
```

JDK 并没有提供这个 class。

因此，你需要从外部获取包含这些 class 的 JAR files，并将它们加入自己的 project。

**如果没有 Maven**

你就需要自己寻找、下载和管理这些 JAR files。

而且，一个 JAR file 可能还依赖其他 JAR files，你也需要把它们找出来。

<img src="./assets/CleanShot%202026-12-15%20at%203.06.50%20PM.png" alt="CleanShot 2026-12-15 at 3.06.50 PM" style="zoom:67%;" />

Dependency 之间的关系示意图

随着 project 越来越大，手动管理这些 files 会变得非常麻烦。

Maven 就是帮助我们自动化处理这些工作的工具之一。

### **2.1.2 什么是 Build Tool？**

Maven 属于一种 **Build Tool**。

所谓 Build，是指将开发者编写的 source code，经过一系列处理，转换成可以运行或分发的软件的过程。

作者在这一节列出了 Build Tool 可以处理的任务：

| Task                  | 作用                                       |
| --------------------- | ------------------------------------------ |
| Dependency management | 自动获取和管理 project 所需要的 dependency |
| Running tests         | 自动执行 tests                             |
| Syntax validation     | 检查 code 是否符合指定规则                 |
| Security scanning     | 检查 security vulnerabilities              |
| Compilation           | 将 `.java` 编译成 `.class`                 |
| Packaging             | 将程序打包成 JAR 等文件                    |

其中部分功能，例如 Security scanning，需要额外配置相应的 Maven plugin，并不是 Maven 默认就会执行的。

<img src="./assets/CleanShot%202026-12-15%20at%203.07.21%20PM.png" alt="CleanShot 2026-12-15 at 3.07.21 PM" style="zoom:67%;" />

需要注意，Maven 和 Spring 是两个独立的技术。

| Technology    | Responsibility                         |
| ------------- | -------------------------------------- |
| Java          | 编写 application                       |
| JDK           | 提供 Java 开发所需的工具和标准 Library |
| Maven         | 管理 dependency 和 build process       |
| Spring        | 提供 application framework 的功能      |
| IntelliJ IDEA | 提供开发环境（IDE）                    |

你可以不使用 Spring，只使用 Maven。也可以使用 Gradle 代替 Maven 来开发 Spring application。

### **2.1.3 Creating a Maven Project**

作者使用 IntelliJ IDEA 创建 Maven project。

根据书中 Figure 2.1 和 Figure 2.2，你需要完成以下步骤：

1. 选择 `File → New → Project`。
2. 选择 Maven 作为 Build Tool。
3. 选择 JDK（书中使用 Java 11）。
4. 输入 Project Name 和 Location。
5. 设置 `groupId`、`artifactId` 和 `version`。
6. 创建 project。

<img src="./assets/CleanShot%202026-12-15%20at%203.07.58%20PM.png" alt="CleanShot 2026-12-15 at 3.07.58 PM" style="zoom:87%;" />

<img src="./assets/CleanShot%202026-12-15%20at%203.08.26%20PM.png" alt="CleanShot 2026-12-15 at 3.08.26 PM" style="zoom:80%;" />

书出版于 2021 年，因此你现在使用的 IntelliJ IDEA 的界面可能和书中的 screenshots 不一样，但是基本概念相同。

**Maven Coordinates（GAV）**

创建 Maven project 时，你会看到三个重要的属性：

```
<groupId>org.example</groupId>
<artifactId>sq-ch2-ex1</artifactId>
<version>1.0-SNAPSHOT</version>
```

这三个属性通常合称为 **GAV（Group ID, Artifact ID, Version）**，是 Maven 用来识别一个 artifact 的核心信息。

假设你在开发一个 online shopping system：

![CleanShot 2026-12-15 at 3.08.54 PM](./assets/CleanShot%202026-12-15%20at%203.08.54%20PM.png)

同一个 groupId 可以包含多个不同的 project。

| 属性         | 含义                           | Example         |
| ------------ | ------------------------------ | --------------- |
| `groupId`    | 所属的组织或相关 project group | `com.mycompany` |
| `artifactId` | 具体 artifact 的名称           | `order-service` |
| `version`    | 当前 artifact 的版本           | `1.0.0`         |

`1.0-SNAPSHOT` 中的 `SNAPSHOT` 表示这是一个仍在开发中的版本，其内容可能继续发生变化，而不是一个固定的 Release version。

作者指出，在 real-world project 中，这三个属性非常重要。不过，本书主要使用小型教学 project，因此也可以使用 IDE 提供的 default values。

### **2.1.4 Maven Project Structure**

创建 project 后，你会看到类似书中 Figure 2.3 的目录结构。

![CleanShot 2026-12-15 at 3.09.10 PM](./assets/CleanShot%202026-12-15%20at%203.09.10%20PM.png)

**src/main/java**

存放 application 的 Java source code，包括你定义的 package 和 class。

例如：

```
package main;

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

**src/main/resources**

存放 application 需要使用的非 Java source code 文件。

例如：

```
resources/
├── application.properties
├── config.xml
└── logback.xml
```

这些文件通常用于 configuration，也可以存放 application 需要读取的其他资源。

**src/test/java**

存放用于测试 application 的 Java code，例如 Unit Test。

作者会在 Chapter 15 详细讲解 Testing，因此目前只需要知道这个目录的用途。

**pom.xml**

这是 Maven project 最重要的 configuration file。

POM 全称是 **Project Object Model**，用于描述整个 Maven project，例如 project 的身份、需要哪些 dependency，以及如何进行 build。

为什么 Maven project 都有类似的目录结构？

因为 Maven 采用 **Convention over Configuration** 的设计思想。只要大家遵守同样的目录规则，Maven 就不需要开发者为每个 project 重复配置 source code 和 test code 的位置。

### **2.1.5 Understanding pom.xml**

书中的 Listing 2.1 展示了一个刚创建的 Maven project 的 `pom.xml`。

```
<?xml version="1.0" encoding="UTF-8"?>

<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
         http://maven.apache.org/xsd/maven-4.0.0.xsd">

    <modelVersion>4.0.0</modelVersion>

    <groupId>org.example</groupId>
    <artifactId>sq-ch2-ex1</artifactId>
    <version>1.0-SNAPSHOT</version>

</project>
```

**每一个部分的作用**

| Element / Attribute  | 作用                                      |
| -------------------- | ----------------------------------------- |
| `<?xml ... ?>`       | 声明这是一个 XML 文件及其 encoding        |
| `<project>`          | POM 的 root element                       |
| `xmlns`              | 定义 XML Namespace                        |
| `xmlns:xsi`          | 声明 XML Schema Instance 使用的 Namespace |
| `xsi:schemaLocation` | 指定相应 XML Schema 的位置                |
| `<modelVersion>`     | Maven POM 所使用的 Model version          |
| `<groupId>`          | Project 所属的 group                      |
| `<artifactId>`       | Artifact 的名称                           |
| `<version>`          | Artifact 的版本                           |

特别注意，`<modelVersion>4.0.0</modelVersion>` 并不表示你的 Maven 软件版本是 4.0.0。

它指的是 POM 所遵循的 Model version。

至于 XML Namespace 和 XML Schema 的内部机制，目前知道它们用于定义和描述 XML 的结构就足够了。它们不是这一章的学习重点，不需要为了理解它们而中断 Spring 的学习。

**此时 project 还没有 Spring**

因为目前的 `pom.xml` 没有声明任何 external dependency，所以你的 application 还不能使用 Spring 提供的 class。

书中的 Figure 2.5 就展示了这个状态：IntelliJ IDEA 的 External Libraries 中只有 JDK。

![CleanShot 2026-12-15 at 3.11.55 PM](./assets/CleanShot%202026-12-15%20at%203.11.55%20PM.png)

### **2.1.6 Adding External Dependencies**

现在，假设我们想要使用 Spring 提供的 JDBC 功能。

按照书中的 Listing 2.2，在 `pom.xml` 的 `<project>` 内加入以下内容：

```
<dependencies>

    <dependency>
        <groupId>org.springframework</groupId>
        <artifactId>spring-jdbc</artifactId>
        <version>5.2.6.RELEASE</version>
    </dependency>

</dependencies>
```

这段 configuration 相当于告诉 Maven：

> 我的 project 需要 `org.springframework` 提供的 `spring-jdbc`，版本是 `5.2.6.RELEASE`，请帮我获取它。

注意两个 XML element 的区别：

- `<dependencies>`：包含 project 所声明的所有 dependency。
- `<dependency>`：描述其中一个具体的 dependency。

你可以在 `<dependencies>` 中声明多个 `<dependency>`。

**Maven 从哪里下载 Dependency？**

答案是 **Maven Repository**。

Repository 可以理解为一个存放各种 Library 和 Framework artifacts 的地方。

默认情况下，Maven 可以从 [Maven Central](https://central.sonatype.com/?utm_source=chatgpt.com) 获取 external dependencies。

![CleanShot 2026-12-15 at 3.10.36 PM](./assets/CleanShot%202026-12-15%20at%203.10.36%20PM.png)

下载完成后，Maven 会将这些 JAR files 保存在 Local Repository 中。IntelliJ IDEA 则会在 External Libraries 中显示 project 所使用的这些 Library。

以后其他 project 需要相同的 dependency 时，Maven 通常可以直接使用已经下载好的文件。

**Transitive Dependency**

你可能会发现，明明只添加了一个 `spring-jdbc` dependency，External Libraries 中却出现了多个 JAR files。

例如书中 Figure 2.6 展示了：

![CleanShot 2026-12-15 at 3.11.05 PM](./assets/CleanShot%202026-12-15%20at%203.11.05%20PM.png)

这是因为 `spring-jdbc` 本身也需要其他 Library 才能正常工作。

Maven 不仅会下载你直接声明的 dependency，还会解析这些 dependency 所需要的其他 dependency。

这种机制称为 **Transitive Dependency**。

<img src="./assets/CleanShot%202026-12-15%20at%203.12.20%20PM.png" alt="CleanShot 2026-12-15 at 3.12.20 PM" style="zoom:60%;" />

这就是为什么你不需要手动一个一个下载 Spring 所需要的 JAR files。

### **2.1.7 为什么作者没有直接使用 Spring Boot？**

这是理解本书学习路线的一个重要地方。

作者希望你先创建一个普通的 Maven project，再逐步引入需要的 Spring dependency，而不是一开始就创建 Spring Boot project。

Spring Boot 帮助我们自动处理许多 Spring configurations。

但如果你还不理解 Spring 本身就直接学习 Spring Boot，你可能知道怎样使用，却不知道背后的机制。

因此，作者在 Chapter 2–6 先讲解 Spring 的核心机制，到 Chapter 7 才正式引入 Spring Boot。

这也符合从 Spring Framework fundamentals 开始，再学习 Spring Boot 的学习路线。

### **2.1.8 Summary**

这一节最核心的知识可以浓缩成以下过程：

![CleanShot 2026-12-15 at 3.12.58 PM](./assets/CleanShot%202026-12-15%20at%203.12.58%20PM.png)

在下一节 **2.2 Adding new beans to the Spring context**，作者会将 dependency 换成 `spring-context`，然后带你创建第一个 Spring context。

从那里才真正开始学习 Spring Framework 最核心的机制：如何让 Spring 管理 Java objects。

## **2.2 Adding new beans to the Spring context**

这一节是学习整个 Spring Framework 最重要的基础之一。后面学习 Dependency Injection（DI）、AOP、Spring MVC、Spring Boot 等知识时，都会用到这里的概念。

根据书中的第 29–48 页，这一节主要讨论三种将 object 加入 Spring Context 的方式：

| 章节  | 方式                                             |
| ----- | ------------------------------------------------ |
| 2.2.1 | `@Bean`                                          |
| 2.2.2 | Stereotype Annotations，例如 `@Component`        |
| 2.2.3 | Programmatic Registration，例如 `registerBean()` |

但在学习这些语法之前，我们先理解为什么需要 Spring Context，以及为什么要把 object 加入其中。

### **2.2.0 理解 Spring Context 和 Bean**

**从普通 Java 开始**

假设我们有一个 `Parrot` class：

```
public class Parrot {

    private String name;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
```

在没有使用 Spring 的情况下，我们通常这样创建 object：

```
public class Main {

    public static void main(String[] args) {

        Parrot p = new Parrot();
        p.setName("Koko");

        System.out.println(p.getName());
    }
}
```

这是普通的 Java SE 程序。

在这个过程中，你自己决定什么时候创建 object、如何初始化 object，以及如何把这个 object 提供给其他 object 使用。

但是，当一个 application 越来越大，拥有数百甚至数千个相互依赖的 object 时，手动管理这些 object 就会变得复杂。

Spring 的其中一个核心设计，就是让 Framework 帮助我们管理这些 object。

**什么是 Spring Context？**

Spring Context，也称为 Application Context，是 Spring 用来管理 application 中特定 object 的机制。

你暂时可以把它想象成一个由 Spring 管理的 object 容器。

<img src="./assets/CleanShot%202026-12-15%20at%204.43.43%20PM.png" alt="CleanShot 2026-12-15 at 4.43.43 PM" style="zoom:67%;" />

Spring Context 是一种管理机制，并不是 JVM 中独立划分出来的 Memory Area。

Spring 并不会自动管理 Java application 中的所有 object。你必须通过某种方式告诉 Spring，哪些 object 需要由它管理。

**什么是 Bean？**

**Bean 就是由 Spring IoC Container 管理的 object instance。**

注意，是 object instance，而不是 class。

```
Parrot p = new Parrot();
```

这行代码创建了一个普通的 Java object，但它不一定是 Bean。

只有当这个 object 被纳入 Spring Context 的管理后，我们才称它为 Spring Bean。

![CleanShot 2026-12-15 at 4.44.33 PM](./assets/CleanShot%202026-12-15%20at%204.44.33%20PM.png)

**为什么要把 object 变成 Bean？**

因为 Spring 需要知道这些 object 的存在，才能对它们提供各种 Framework 功能。

例如：

| Spring 功能            | 作用                                |
| ---------------------- | ----------------------------------- |
| Dependency Injection   | 自动提供 object 所需要的 dependency |
| Lifecycle Management   | 管理 object 的初始化和销毁          |
| AOP                    | 在 method 执行前后加入额外的逻辑    |
| Transaction Management | 管理 database transaction           |
| Caching                | 缓存 method 的执行结果              |

这些功能现在不需要全部理解。你只需要知道，Spring Context 是 Spring 将这些功能连接到你的 application 的基础。

这也体现了 Chapter 1 提到的 **Inversion of Control（IoC）**：我们把部分 object 的创建、管理以及 dependency 的控制权交给 Framework，而不是完全由自己的 application code 控制。

**创建 Spring Context**

在书中的例子里，作者没有使用 Spring Boot，而是直接使用 Spring Framework。这可以让我们更清楚地看到 Spring Context 是如何被创建的。

**添加 Maven Dependency**

在 `pom.xml` 中加入：

```
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId>
    <version>5.2.6.RELEASE</version>
</dependency>
```

这是原书使用的 Spring 版本，并不是当前版本推荐。

作者在这里特别强调了 Spring 的 **Modular Design**。

意思是你不需要为了使用 Spring 的某个功能而引入整个 Spring ecosystem。现在只需要 Spring Context，所以引入 `spring-context` 即可，Maven 也会帮我们下载它需要的 transitive dependencies。

**创建 ApplicationContext**

```
import org.springframework.context.annotation
        .AnnotationConfigApplicationContext;

public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext();

        Parrot p = new Parrot();
    }
}
```

这里出现了一个很长的 class name：

```
AnnotationConfigApplicationContext
```

我们可以把它拆开理解：

| 部分               | 含义                     |
| ------------------ | ------------------------ |
| Annotation         | 使用 Java Annotation     |
| Config             | 读取 configuration       |
| ApplicationContext | 管理 application 的 Bean |

所以，这个 class 是一种支持 Annotation-based Configuration 的 ApplicationContext implementation。

你暂时不需要研究它的 inheritance hierarchy，也不需要记住 Spring 所有的 ApplicationContext implementations。作者在第 32 页也明确建议初学者先不要深入这些细节。

现在我们有了 Spring Context，也有了一个 `Parrot` object，但两者还没有任何关系。

![CleanShot 2026-12-15 at 4.44.49 PM](./assets/CleanShot%202026-12-15%20at%204.44.49%20PM.png)

<img src="./assets/CleanShot%202026-12-15%20at%204.45.44%20PM.png" alt="CleanShot 2026-12-15 at 4.45.44 PM" style="zoom:67%;" />

接下来要学习的三种方式，就是解决这个问题。

### **2.2.1 Using the @Bean annotation**

这是最容易理解的一种方式，因为我们仍然自己编写创建 object 的代码，只是把调用这些代码的责任交给 Spring。

**Step 1：创建 Configuration Class**

```
@Configuration
public class ProjectConfig {

}
```

`@Configuration` 是一个 Annotation，用来告诉 Spring：

这个 class 包含 application 的 Spring configuration，Spring 应该根据里面的内容进行配置。

Configuration Class 不只是用来定义 Bean。以后还可以用它配置其他 Spring 功能。

**Step 2：使用 @Bean 定义 Bean**

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }
}
```

`@Bean` 告诉 Spring：这个 method 定义了一个 Bean，请调用这个 method，并管理它返回的 object。

注意，这里不是把整个 method 加入 Spring Context，而是把 **method 返回的 object** 纳入 Spring 的管理。

**Step 3：让 Spring 读取 Configuration Class**

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        Parrot p = context.getBean(Parrot.class);

        System.out.println(p.getName());
    }
}
```

Output：

```
Koko
```

这里我们没有在 `main()` 中使用 `new Parrot()`，也没有直接调用 `parrot()` method。

那么，究竟是谁调用了 `parrot()`？

答案是 Spring。

![CleanShot 2026-12-15 at 4.47.03 PM](./assets/CleanShot%202026-12-15%20at%204.47.03%20PM.png)

**Behind the scenes**

<img src="./assets/CleanShot%202026-12-15%20at%204.46.05%20PM.png" alt="CleanShot 2026-12-15 at 4.46.05 PM" style="zoom:67%;" />

这就是 IoC 的一个具体体现。

虽然 `new Parrot()` 是你写的，但是由 Spring 决定什么时候执行这个 method，并负责管理返回的 object。

**Bean Name 和 Bean Type**

Spring Context 中的 Bean 具有两个很重要的识别信息。

```
@Bean
public Parrot parrot() {
    Parrot p = new Parrot();
    p.setName("Koko");
    return p;
}
```

| 概念                     | Value    |
| ------------------------ | -------- |
| Bean Name                | `parrot` |
| Bean Type                | `Parrot` |
| Object 中的 `name` field | `Koko`   |

尤其要注意，Bean Name 和 `Parrot` object 的 `name` field 是完全不同的东西。

<img src="./assets/CleanShot%202026-12-15%20at%204.47.39%20PM.png" alt="CleanShot 2026-12-15 at 4.47.39 PM" style="zoom:67%;" />

Bean Name 是 Spring 用来识别 Bean 的 identifier，而 `Koko` 只是 object 内部储存的数据。

默认情况下，`@Bean` method 的名字就是 Bean Name。

这也是为什么作者建议 `@Bean` method 使用 noun，而不是像普通 method 一样使用 verb。

```
// 推荐的命名方式
@Bean
public Parrot parrot() { ... }

// 合法，但不是这里推荐的命名方式
@Bean
public Parrot createParrot() { ... }
```

因为这个 method 不只是代表一个 action，它也代表一个即将由 Spring 管理的 Bean。

**添加不同 Type 的 Bean**

Spring Context 并不限制你只能加入自己定义的 class。

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }

    @Bean
    public String hello() {
        return "Hello";
    }

    @Bean
    public Integer ten() {
        return 10;
    }
}
```

现在我们定义了三个不同的 Bean。

<img src="./assets/CleanShot%202026-12-15%20at%204.58.47%20PM.png" alt="CleanShot 2026-12-15 at 4.58.47 PM" style="zoom:80%;" />

![CleanShot 2026-12-15 at 5.01.40 PM](./assets/CleanShot%202026-12-15%20at%205.01.40%20PM.png)

可以根据 Type 获取它们：

```
Parrot p = context.getBean(Parrot.class);
String s = context.getBean(String.class);
Integer n = context.getBean(Integer.class);
```

`getBean()` 返回的是 Bean 的 reference，而不是复制一个新的 object。

当然，作者使用 `String` 和 `Integer` 只是为了展示 Spring Context 的能力，并不意味着实际开发时应该把所有 String 和 Integer 都注册为 Bean。

**添加多个相同 Type 的 Bean**

假设我们需要三只不同的 `Parrot`：

```
@Configuration
public class ProjectConfig {

    @Bean
    public Parrot parrot1() {
        Parrot p = new Parrot();
        p.setName("Koko");
        return p;
    }

    @Bean
    public Parrot parrot2() {
        Parrot p = new Parrot();
        p.setName("Miki");
        return p;
    }

    @Bean
    public Parrot parrot3() {
        Parrot p = new Parrot();
        p.setName("Riki");
        return p;
    }
}
```

![CleanShot 2026-12-15 at 5.02.51 PM](./assets/CleanShot%202026-12-15%20at%205.02.51%20PM.png)

现在如果我们执行：

```
Parrot p = context.getBean(Parrot.class);
```

Spring 会抛出：

```
NoUniqueBeanDefinitionException
```

为什么？

因为你要求 Spring 提供一个 `Parrot` Bean，但是 Spring 找到了三个符合条件的 Bean，不知道应该返回哪一个。

<img src="./assets/CleanShot%202026-12-15%20at%204.59.10%20PM.png" alt="CleanShot 2026-12-15 at 4.59.10 PM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-15%20at%204.59.25%20PM.png" alt="CleanShot 2026-12-15 at 4.59.25 PM" style="zoom:67%;" />

<img src="./assets/CleanShot%202026-12-15%20at%204.59.39%20PM.png" alt="CleanShot 2026-12-15 at 4.59.39 PM" style="zoom:67%;" />

书中介绍了两种解决方式。

**方式一：通过 Bean Name 获取**

```
Parrot p = context.getBean("parrot2", Parrot.class);

System.out.println(p.getName());
```

Output：

```
Miki
```

我们也可以自定义 Bean Name。

```
@Bean(name = "miki")
public Parrot parrot2() {
    Parrot p = new Parrot();
    p.setName("Miki");
    return p;
}
```

以下三个写法在这个例子中是等价的：

```
@Bean(name = "miki")
@Bean(value = "miki")
@Bean("miki")
```

**方式二：使用 @Primary**

```
@Bean
@Primary
public Parrot parrot2() {
    Parrot p = new Parrot();
    p.setName("Miki");
    return p;
}
```

`@Primary` 告诉 Spring，当存在多个符合 Type 的 Bean，而 application 没有明确指定其中一个时，优先选择这个 Bean。

现在执行：

```
Parrot p = context.getBean(Parrot.class);
```

就会得到 Miki。

不过，如果你明确指定 Bean Name，Spring 仍然会根据指定的名字获取 Bean，而不是强制返回 `@Primary` Bean。

### **2.2.2 Using stereotype annotations**

刚才的 `@Bean` 方式需要我们为每个 Bean 编写一个 method。

假设 application 有 100 个不同的 class 需要由 Spring 管理，如果每一个都使用 `@Bean`，我们可能就需要写 100 个类似的 method。

有没有更简单的方式？

这就是 Stereotype Annotations 的用途。

**什么是 Stereotype Annotation？**

在 Spring 中，Stereotype Annotation 用于标识一个 class 是 Spring application 中的某种 component，也可以表达它所承担的责任。

常见的有：

| Annotation    | 用途                     |
| ------------- | ------------------------ |
| `@Component`  | 通用 component           |
| `@Service`    | 通常用于 business logic  |
| `@Repository` | 通常用于 data access     |
| `@Controller` | 通常用于处理 web request |

目前作者只要求我们理解最基础的 `@Component`，其他 Annotation 的具体用途会在后续章节讨论。

**使用 @Component**

直接在 `Parrot` class 上添加：

```
@Component
public class Parrot {

    private String name;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
```

`@Component` 告诉 Spring，这个 class 是一个需要被 Spring 发现和管理的 component。

当 Spring 扫描到它时，就可以负责创建它的 instance。

因此，我们不再需要之前的 `@Bean` method。

但是，仅仅添加 `@Component` 还不够。

**为什么需要 @ComponentScan？**

Spring 不会因为你创建了一个 ApplicationContext，就自动扫描整个 Java project。

你还需要告诉 Spring 应该去哪里寻找这些 component。

```
@Configuration
@ComponentScan(basePackages = "main")
public class ProjectConfig {

}
```

假设 project structure 如下：

![CleanShot 2026-12-15 at 5.00.19 PM](./assets/CleanShot%202026-12-15%20at%205.00.19%20PM.png)

`@ComponentScan(basePackages = "main")` 会让 Spring 搜索 `main` package 及其 subpackages，寻找符合条件的 component。

**Behind the scenes**

<img src="./assets/CleanShot%202026-12-15%20at%205.00.33%20PM.png" alt="CleanShot 2026-12-15 at 5.00.33 PM" style="zoom:67%;" />

这个过程称为 **Component Scanning**。

和 `@Bean` 最大的区别是：

- `@Bean`：由你编写 object 的创建逻辑，Spring 调用它。
- `@Component`：由 Spring 根据 class 定义负责创建 object。

这就是书中 Figure 2.12 的主要内容。

![CleanShot 2026-12-15 at 5.03.44 PM](./assets/CleanShot%202026-12-15%20at%205.03.44%20PM.png)

**获取 Bean**

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        Parrot p = context.getBean(Parrot.class);

        System.out.println(p);
        System.out.println(p.getName());
    }
}
```

可能的 Output：

```
main.Parrot@5e2c3d18
null
```

为什么 `name` 是 `null`？

因为之前使用 `@Bean` 时，我们自己执行了：

```
p.setName("Koko");
```

而现在 Spring 创建了 `Parrot` instance，但是我们并没有提供任何逻辑来设置 `name`。

Spring 不知道这只 Parrot 应该叫什么名字。

这就引出了下一个知识点。

**@PostConstruct**

假设你希望 Spring 创建 object 之后，自动执行一些初始化逻辑。

可以使用 `@PostConstruct`。

Post 表示在某个动作之后，而 Construct 指 object 的构建。因此，它表达的是 object 构建完成后的初始化动作。

```
@Component
public class Parrot {

    private String name;

    @PostConstruct
    public void init() {
        this.name = "Kiki";
    }

    public String getName() {
        return name;
    }
}
```

`init()` 只是普通的 method name，你可以使用其他名字。真正告诉 Spring 什么时候执行这个 method 的是 `@PostConstruct`。

![CleanShot 2026-12-15 at 5.04.58 PM](./assets/CleanShot%202026-12-15%20at%205.04.58%20PM.png)

简化后的 Bean Lifecycle，Chapter 5 会深入讨论。

现在执行：

```
Parrot p = context.getBean(Parrot.class);
System.out.println(p.getName());
```

Output：

```
Kiki
```

**为什么 @PostConstruct 不属于 Spring？**

作者特别提到，`@PostConstruct` 原本是 Java EE 定义的 Annotation，Spring 支持它的语义。

所以，在原书使用的 Java 11 和 Spring 5 环境下，需要加入这个 Maven dependency：

```
<dependency>
    <groupId>javax.annotation</groupId>
    <artifactId>javax.annotation-api</artifactId>
    <version>1.3.2</version>
</dependency>
```

然后 import：

```
import javax.annotation.PostConstruct;
```

这里你不需要先学完整的 Java EE。你只需要知道 Spring 可以支持其他 Java specification 定义的 Annotation，并不要求所有 Annotation 都来自 Spring 本身。

**@PreDestroy**

与 `@PostConstruct` 相对应的，还有 `@PreDestroy`。

```
@Component
public class Parrot {

    @PostConstruct
    public void init() {
        System.out.println("Initializing");
    }

    @PreDestroy
    public void destroy() {
        System.out.println("Cleaning up");
    }
}
```

| Annotation       | 执行时机                                      |
| ---------------- | --------------------------------------------- |
| `@PostConstruct` | Bean 完成 dependency injection 后的初始化阶段 |
| `@PreDestroy`    | 支持该 callback 的 Bean 被正常销毁之前        |

`@PreDestroy` 可以用来执行资源清理等操作。

不过，作者提醒，如果 application 异常终止，Spring 可能没有机会正常关闭 Context，因此不能保证这个 method 一定会被执行。

**@Bean vs @Component**

这是这一节最重要的比较之一，也是书中 Table 2.1 所讨论的内容。

| 特性                      | `@Bean`             | `@Component`                                    |
| ------------------------- | ------------------- | ----------------------------------------------- |
| Annotation 位置           | Method              | Class                                           |
| 谁编写 object 创建逻辑    | Developer           | Spring 根据 class 定义创建                      |
| 自定义初始化              | 在 method 中编写    | 可通过 Constructor 或 `@PostConstruct` 等方式   |
| 注册多个相同 Type 的 Bean | 可以定义多个 method | 通常一个被扫描的 class 对应一个 Bean Definition |
| 支持 third-party class    | 可以                | 通常不适用                                      |
| 需要 Component Scanning   | 不一定              | 使用这种扫描方式时需要                          |
| Code 数量                 | 较多                | 较少                                            |

**什么时候使用 @Component？**

当 class 是你自己编写的，而且没有特殊的 object 创建需求时，通常优先使用 Stereotype Annotation。

例如：

```
@Service
public class UserService {
    // Business logic
}
```

或者：

```
@Repository
public class UserRepository {
    // Data access logic
}
```

这样可以减少 Boilerplate Code。

Boilerplate Code 指的是那些重复、机械性、没有直接实现核心业务功能，但为了让程序正常工作而需要编写的代码。

**什么时候使用 @Bean？**

假设你想把 third-party library 提供的 object 交给 Spring 管理。

例如 Java 提供的 `Random` class。

因为 `Random` 不是你编写的 class，你无法直接在它的 source code 中添加 `@Component`。

但你可以这样做：

```
@Configuration
public class ProjectConfig {

    @Bean
    public Random random() {
        return new Random();
    }
}
```

现在 Spring 就可以管理这个 `Random` instance。

实际开发中，也经常使用 `@Bean` 配置 `DataSource`、HTTP Client 等需要额外创建和配置的 object。

所以，`@Bean` 并不是一种过时或比较差的方式，而是解决不同问题的方式。

### **2.2.3 Programmatically adding beans**

前面两种方式主要通过 Annotation 描述需要注册哪些 Bean。

但是，如果我们想根据程序执行时的条件，决定注册哪些 Bean 呢？

例如：

```
if (condition) {
    // Register Bean A
} else {
    // Register Bean B
}
```

或者像书中 Figure 2.13 的场景：假设有许多绿色和橙色的 Parrot，我们只希望把绿色的 Parrot 加入 Spring Context。

<img src="./assets/CleanShot%202026-12-15%20at%205.06.08%20PM.png" alt="CleanShot 2026-12-15 at 5.06.08 PM" style="zoom:67%;" />

根据程序的自定义逻辑，选择需要注册的 object。

这种情况需要更灵活的注册方式。

Spring 5 提供了 `registerBean()` API，让我们可以直接通过 Java code 注册 Bean。

![CleanShot 2026-12-15 at 5.06.33 PM](./assets/CleanShot%202026-12-15%20at%205.06.33%20PM.png)

**registerBean() 的基本使用**

```
public class Main {

    public static void main(String[] args) {

        var context =
            new AnnotationConfigApplicationContext(
                ProjectConfig.class
            );

        // 自己创建 object
        Parrot x = new Parrot();
        x.setName("Kiki");

        // 定义如何提供 object
        Supplier<Parrot> parrotSupplier = () -> x;

        // 注册 Bean
        context.registerBean(
            "parrot1",
            Parrot.class,
            parrotSupplier
        );

        // 获取 Bean
        Parrot p = context.getBean(Parrot.class);

        System.out.println(p.getName());
    }
}
```

Output：

```
Kiki
```

这里的 `Parrot` class 不需要任何 Annotation。

**什么是 Supplier？**

这是 Java SE 的知识，不是 Spring 独有的概念。

`Supplier<T>` 是一个 Functional Interface，定义在 `java.util.function` package 中。

它的核心 method 是：

```
public interface Supplier<T> {
    T get();
}
```

它代表一个不需要接受 parameter，但能够提供一个 value 的操作。

例如：

```
Supplier<String> supplier = () -> "Hello";

System.out.println(supplier.get());
```

Output：

```
Hello
```

在书中的代码：

```
Supplier<Parrot> parrotSupplier = () -> x;
```

意思是，当其他代码调用 `parrotSupplier.get()` 时，就返回现有的 `x` object。

注意，Supplier 本身不是 `Parrot` object，而是一个能够提供 `Parrot` object 的操作。

<img src="./assets/CleanShot%202026-12-15%20at%205.07.31%20PM.png" alt="CleanShot 2026-12-15 at 5.07.31 PM" style="zoom:80%;" />

之所以 `registerBean()` 使用 Supplier，而不是仅仅接收一个现有 object，是因为 Spring 也可以在需要创建 Bean 时调用 Supplier 来取得 object。

例如，你还可以把创建 object 的逻辑写在 Supplier 中：

```
Supplier<Parrot> supplier = () -> {
    Parrot p = new Parrot();
    p.setName("Kiki");
    return p;
};
```

这样，具体什么时候执行创建逻辑，就可以交给 Spring 决定。

**registerBean() 的 Parameters**

书中介绍的 method signature：

```
<T> void registerBean(
    String beanName,
    Class<T> beanClass,
    Supplier<T> supplier,
    BeanDefinitionCustomizer... customizers
);
```

| Parameter     | 用途                         |
| ------------- | ---------------------------- |
| `beanName`    | 指定 Bean Name               |
| `beanClass`   | 指定 Bean Type               |
| `supplier`    | 提供 Bean 的 object instance |
| `customizers` | 配置 Bean 的额外属性         |

最后一个 parameter 使用了 Varargs，也就是 `...`。

这表示你可以不传入任何 customizer，也可以传入一个或多个 customizer。

例如，我们想将这个 Bean 设置为 Primary Bean：

```
context.registerBean(
    "parrot1",
    Parrot.class,
    parrotSupplier,
    bc -> bc.setPrimary(true)
);
```

其效果类似于前面的：

```
@Bean
@Primary
```

这里不需要深入 `BeanDefinitionCustomizer` 的内部实现。现阶段理解它可以用来调整 Bean 的配置就足够了。

![CleanShot 2026-12-15 at 5.10.30 PM](./assets/CleanShot%202026-12-15%20at%205.10.30%20PM.png)

### **2.2.4 三种注册 Bean 方式的本质区别**

我们可以把三种方式放在一起观察。

<img src="./assets/CleanShot%202026-12-15%20at%205.07.55%20PM.png" alt="CleanShot 2026-12-15 at 5.07.55 PM" style="zoom:67%;" />

三种不同的注册方式，最终目的相同：让 Spring 管理 object。

| 方式             | 核心思想                          | 适用场景                                              |
| ---------------- | --------------------------------- | ----------------------------------------------------- |
| `@Component`     | 告诉 Spring 哪个 class 需要被管理 | 自己编写的 Service、Repository 等                     |
| `@Bean`          | 告诉 Spring 如何获得一个 object   | Third-party library、自定义创建逻辑、多个同 Type Bean |
| `registerBean()` | 通过 Java code 主动注册 Bean      | 复杂条件、动态注册、自定义注册机制                    |

在实际开发中，这三种方式也可以同时存在于同一个 application 中，并不是只能选择其中一种。

### **2.2.5 与 Spring Boot 的关系**

这是原书本节之外的一个补充，帮助你连接之前学过的 Spring Boot。

以前使用 Spring Boot 时，你可能写过：

```
@SpringBootApplication
public class Application {

    public static void main(String[] args) {

        SpringApplication.run(Application.class, args);

    }
}
```

但你没有手动创建：

```
new AnnotationConfigApplicationContext(...)
```

也没有手动配置：

```
@ComponentScan
```

为什么 Spring Boot 依然能够发现 `@Service`、`@Controller` 和 `@Component`？

因为 `@SpringBootApplication` 已经组合了相关的 configuration 功能。

![CleanShot 2026-12-15 at 5.08.16 PM](./assets/CleanShot%202026-12-15%20at%205.08.16%20PM.png)

其中，`@SpringBootConfiguration` 本身也是基于 `@Configuration` 的。

Spring Boot 帮我们简化了创建和配置 Spring Context 的过程，但底层仍然使用我们现在学习的 Spring Framework 核心机制。

这也是为什么先学习 Spring Framework，再学习 Spring Boot，会更容易理解 Spring Boot 到底帮我们完成了什么。

### **2.2.6 Summary**

这一节真正需要掌握的，并不是记住所有 Annotation 的语法，而是建立正确的 Mental Model。

![CleanShot 2026-12-15 at 5.08.36 PM](./assets/CleanShot%202026-12-15%20at%205.08.36%20PM.png)

学习到这里，你应该能够理解：

- Spring Context 存在的原因，以及 Bean 与普通 Java object 的区别。
- `@Bean`、`@Component` 和 `registerBean()` 的设计目的。
- Bean Name、Bean Type、`getBean()` 和 `@Primary`。
- `@Configuration` 和 `@ComponentScan` 的作用。
- `@PostConstruct` 和 `@PreDestroy` 的执行时机。

**Chapter 2 解决的问题是：如何让 Spring 管理 object？**

**Chapter 3 将解决的问题是：如何让 Spring 管理的 object 相互协作？**

例如，假设 Spring Context 已经拥有 `UserService` 和 `UserRepository`，如何让 `UserService` 自动获得 `UserRepository` 的 reference？

这就是接下来要学习的 Dependency Injection，也是 Spring 最核心的机制之一。

