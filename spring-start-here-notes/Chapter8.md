# Chapter 8 — Implementing web apps with Spring Boot and Spring MVC

## **8.1 Implementing web apps with a dynamic view**

在 Chapter 7，我们已经学会如何使用 Spring Boot 和 Spring MVC 来创建一个简单的 Web App。

但是，之前实现的 Web App 存在一个很大的局限性。

**无论是谁访问我们的网页，看到的内容都是一样的。**

现实中的 Web App 显然更加复杂。

例如，当你登录 Facebook 时，你会看到自己的名字、自己的朋友以及属于自己的帖子。另一个用户登录时，看到的内容却完全不同。

难道 Facebook 需要为每一个用户准备一个独立的 HTML file 吗？

当然不需要。

我们可以准备一个 HTML template，然后根据不同的数据，动态生成不同的 HTML 内容。

这就是本节要学习的 **Dynamic View**。

------

### **8.1.0 Dynamic View Basics**

**回顾 Chapter 7 的 Static View**

假设我们在上一章实现了以下 Controller。

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home() {
        return "home.html";
    }
}
```

以及一个 `home.html`。

```
<!DOCTYPE html>
<html>
<body>
    <h1>Welcome Katy!</h1>
</body>
</html>
```

当用户访问：

```
http://localhost:8080/home
```

执行流程如下。

```mermaid

flowchart TD
    A["Browser sends HTTP Request"] --> B["DispatcherServlet"]
    B --> C["HandlerMapping finds the Controller action"]
    C --> D["MainController.home()"]
    D --> E["Return home.html"]
    E --> F["Resolve and render the View"]
    F --> G["HTTP Response"]
    G --> H["Browser displays Welcome Katy!"]

```

现在，假设我们有三个不同的用户。

| User | 期望看到的内容 | 实际看到的内容 |
| ---- | -------------- | -------------- |
| Katy | Welcome Katy!  | Welcome Katy!  |
| Jane | Welcome Jane!  | Welcome Katy!  |
| John | Welcome John!  | Welcome Katy!  |

问题在哪里？

因为 `Katy` 已经被我们 hardcode 在 HTML file 里面了。

```
<h1>Welcome Katy!</h1>
```

即使 Controller 知道当前登录的用户是谁，它也没有把这些数据传递给 View。

目前 Controller 只告诉了 Spring 一件事情。

> 我要使用哪一个 View。

现在，我们希望 Controller 能够额外告诉 Spring：

> 我要使用哪一个 View，以及这个 View 应该显示什么数据。

这就是接下来需要解决的问题。

------

**如何让 Controller 传递数据给 View？**

假设我们希望实现一个简单的功能。

显示用户的名字，并且允许 Controller 决定名字的颜色。

例如：

| Username | Color | 页面显示                  |
| -------- | ----- | ------------------------- |
| Katy     | red   | Welcome **Katy**!（红色） |
| Jane     | blue  | Welcome **Jane**!（蓝色） |
| John     | green | Welcome **John**!（绿色） |

你会发现，整个页面的结构其实没有改变。

改变的只有两个数据。

- `username`
- `color`

因此，我们只需要让 HTML 中的这两个部分能够被替换即可。

从概念上来说，我们希望 HTML 可以这样写。

```
<h1>
    Welcome
    <span style="color: ${color}">
        ${username}
    </span>!
</h1>
```

这里先用伪代码表达我们的想法。

但是，这又产生了两个问题。

1. Controller 应该如何把数据传递给 View？
2. 谁负责将 HTML 中的 placeholder 替换成真正的数据？

Spring MVC 提供了相应的机制。

| 问题                  | 解决方案        |
| --------------------- | --------------- |
| 如何传递数据？        | Model           |
| 如何将数据填入 HTML？ | Template Engine |

我们一个一个来看。

------

**什么是 Template Engine？**

假设现在有一个 Template。

```
<h1>Welcome ${username}!</h1>
```

以及一份数据。

```
username = "Katy"
```

Template Engine 的工作就是将这两者结合起来，生成最终的 HTML。

```mermaid

flowchart TD
    A["HTML Template<br/>Welcome ${username}!"]
    B["Data<br/>username = Katy"]

    A --> C["Template Engine"]
    B --> C

    C --> D["Generated HTML<br/>Welcome Katy!"]
    D --> E["Browser"]

```

如果我们提供不同的数据，同一个 Template 就可以生成不同的 HTML。

| Template               | Data | Generated HTML  |
| ---------------------- | ---- | --------------- |
| `Welcome ${username}!` | Katy | `Welcome Katy!` |
| `Welcome ${username}!` | Jane | `Welcome Jane!` |
| `Welcome ${username}!` | John | `Welcome John!` |

这就是为什么它被称为 **Template Engine**。

Template 提供固定的结构，Engine 负责处理 Template 并填入数据。

本书使用的 Template Engine 叫作 **Thymeleaf**。

**添加 Thymeleaf dependency**

在 `pom.xml` 中，我们需要以下两个 dependencies。

```
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-thymeleaf</artifactId>
</dependency>

<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
</dependency>
```

第二个 dependency 我们在上一章已经使用过了。

| Dependency                      | Responsibility                                         |
| ------------------------------- | ------------------------------------------------------ |
| `spring-boot-starter-web`       | 提供 Spring MVC 等 Web App 所需的功能                  |
| `spring-boot-starter-thymeleaf` | 提供 Thymeleaf Template Engine 及其 Spring integration |

还记得 7.2 The magic of Spring Boot 吗？

由于 Spring Boot 的 Auto-configuration，我们添加 Thymeleaf dependency 后，Spring Boot 就能够自动完成大部分相关配置。

我们不需要自己手动配置整个 Template Engine。

------

**使用 Model 将数据传递给 View**

现在我们来解决第一个问题。

Controller 应该如何传递数据？

书中的第一个项目是 `sq-ch8-ex1`。

**修改 Controller**

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home(Model page) {

        page.addAttribute("username", "Katy");
        page.addAttribute("color", "red");

        return "home.html";
    }
}
```

相比 Chapter 7，我们只增加了几个东西。

让我们逐步理解。

**Step 1：声明 Model parameter**

```
public String home(Model page)
```

这里的 `Model` 来自：

```
import org.springframework.ui.Model;
```

Model 是 Spring MVC 提供的一个 interface，用来存放准备传递给 View 的数据。

为了方便理解，你可以暂时把它想象成一个类似 `Map<String, Object>` 的数据容器。

例如：

```
Map<String, Object> page = new HashMap<>();
```

当然，Model 本身和 HashMap 并不是同一个东西，只是存储数据的概念非常相似。

那么，你可能会产生一个疑问。

**我们没有创建 Model object，为什么可以直接使用它？**

因为 `home()` 是由 Spring MVC 负责调用的。

当 Spring MVC 准备调用这个 method 时，它发现你声明了一个 `Model` parameter，于是就会为这次 request 准备好对应的 Model，并传递给你的 method。

从概念上来说，Spring MVC 在背后完成了类似这样的工作。

```
// Conceptual pseudocode

Model model = prepareModel();

controller.home(model);
```

所以你不需要自己 `new` 一个 Model。

这里的 `page` 也只是一个普通的 parameter name，你完全可以写成：

```
public String home(Model model)
```

或者：

```
public String home(Model data)
```

真正重要的是它的 type。

**Step 2：将数据放入 Model**

```
page.addAttribute("username", "Katy");
page.addAttribute("color", "red");
```

`addAttribute()` 接受两个 arguments。

```
addAttribute(String attributeName, Object attributeValue)
```

第一个是 key，第二个是 value。

执行完这两行代码后，我们可以想象 Model 内部存储着以下数据。

| Key      | Value |
| -------- | ----- |
| username | Katy  |
| color    | red   |

这些存放在 Model 里面的数据就被称为 **Model attributes**。

之后，View 就可以通过对应的 key 获取这些数据。

**Step 3：返回 View name**

```
return "home.html";
```

这一部分和 Chapter 7 一样。

Controller 仍然返回一个 String，告诉 Spring MVC 应该使用哪一个 View。

不过，现在 Spring MVC 已经拥有了两份信息。

```mermaid

flowchart TD
    A["MainController.home()"]

    A --> B["View Name"]
    A --> C["Model"]

    B --> D["home.html"]
    C --> E["username = Katy<br/>color = red"]

    D --> F["Thymeleaf"]
    E --> F

    F --> G["Generated HTML"]

```

这里有一个非常重要的理解。

**虽然 Controller method 只 return 一个 String，但它仍然可以通过修改 Model，将额外的数据传递给 View。**

因为 Model 本身就是 Spring MVC 提供给 Controller 的 object。

Spring MVC 自然也能够获取 Controller 放进去的数据。

------

**使用 Thymeleaf 创建 Dynamic View**

现在 Controller 已经准备好数据了。

接下来，我们需要让 HTML 使用这些数据。

**HTML file 应该放在哪里？**

在 Chapter 7，我们将 HTML file 放在：

```
src/main/resources/static/
```

但是，使用 Thymeleaf 后，我们需要将 HTML file 放在：

```
src/main/resources/templates/
```

项目结构如下。

```
src
└── main
    ├── java
    │   └── controllers
    │       └── MainController.java
    │
    └── resources
        ├── static
        │
        ├── templates
        │   └── home.html
        │
        └── application.properties
```

为什么要放在不同的 folder？

因为这两个 folder 的用途不同。

| Folder      | 用途                                         |
| ----------- | -------------------------------------------- |
| `static`    | 存放可以直接提供给 Client 的资源             |
| `templates` | 存放需要经过 Template Engine 处理的 Template |

例如，普通的 CSS、JavaScript、图片等资源，通常仍然放在 `static` folder。

而包含 Thymeleaf expressions 的 HTML 则放在 `templates` folder。

**编写 home.html**

书中的 Listing 8.2 如下。

```
<!DOCTYPE html>
<html lang="en" xmlns:th="http://www.thymeleaf.org">
<head>
    <meta charset="UTF-8">
    <title>Home Page</title>
</head>
<body>

    <h1>
        Welcome
        <span th:style="'color:' + ${color}"
              th:text="${username}"></span>!
    </h1>

</body>
</html>
```

这里出现了几个新的语法，我们逐个来看。

**① `xmlns:th`**

```
<html lang="en" xmlns:th="http://www.thymeleaf.org">
```

这里声明了 Thymeleaf 的 XML namespace。

它让我们可以在 HTML 中清楚地标识使用 `th:` prefix 的 Thymeleaf attributes，也方便 IDE 识别这些语法。

例如：

```
th:text
th:style
```

**② `${username}`**

还记得我们刚刚在 Controller 写的代码吗？

```
page.addAttribute("username", "Katy");
```

现在，我们可以在 Thymeleaf Template 中通过：

```
${username}
```

获取对应的 value。

同样的：

```
page.addAttribute("color", "red");
```

可以通过：

```
${color}
```

获取。

它们之间的关系如下。

| Controller                              | Thymeleaf Expression | Value |
| --------------------------------------- | -------------------- | ----- |
| `page.addAttribute("username", "Katy")` | `${username}`        | Katy  |
| `page.addAttribute("color", "red")`     | `${color}`           | red   |

这里需要注意，Thymeleaf 使用的是 Model attribute 的 key。

**③ `th:text`**

```
<span th:text="${username}"></span>
```

`th:text` 告诉 Thymeleaf：

将 expression 的结果作为这个 HTML element 的 text content。

假设：

```
username = "Katy"
```

那么经过 Thymeleaf 处理后，就会生成：

```
<span>Katy</span>
```

**④ `th:style`**

```
<span th:style="'color:' + ${color}"></span>
```

这个 expression 看起来比较复杂，我们拆开来看。

```
'color:' + ${color}
```

其中：

- `'color:'` 是固定的 String。
- `${color}` 从 Model 获取对应的 value。
- `+` 将两者连接起来。

假设 `color` 的值是 `red`。

那么：

```
'color:' + 'red'
```

最终得到：

```
color:red
```

Thymeleaf 就会生成：

```
<span style="color:red"></span>
```

**⑤ 将两者结合起来**

原本的 Template：

```
<h1>
    Welcome
    <span th:style="'color:' + ${color}"
          th:text="${username}"></span>!
</h1>
```

Model 中的数据：

```
username = "Katy"
color = "red"
```

Thymeleaf 处理后的 HTML：

```
<h1>
    Welcome
    <span style="color:red">Katy</span>!
</h1>
```

最终，Browser 收到的就是上面这段普通的 HTML。

页面会显示 Welcome **Katy**!，其中 Katy 是红色的。

**Browser 完全不需要认识 Thymeleaf。**

因为 Thymeleaf 已经在 Server 端完成了工作。

这也是 Server-Side Rendering（SSR）的一个例子。

------

**完整理解 Dynamic View 的执行流程**

现在，我们可以将 Chapter 7 所学习的 Spring MVC execution flow 补充完整了。

假设用户访问：

```
http://localhost:8080/home
```

```mermaid
sequenceDiagram
    participant B as Browser
    participant D as DispatcherServlet
    participant H as HandlerMapping
    participant C as Controller
    participant V as ViewResolver
    participant T as Thymeleaf View

    B->>D: GET /home

    D->>H: Find matching handler
    H-->>D: MainController.home()

    D->>C: Invoke home(Model page)

    Note over C: Add username = Katy
    Note over C: Add color = red

    C-->>D: Return home.html

    D->>V: Resolve home.html
    V-->>D: Thymeleaf View

    D->>T: Render using Model

    Note over T: Read HTML Template
    Note over T: Evaluate Thymeleaf expressions
    Note over T: Generate HTML

    T-->>B: HTML in HTTP Response
```

为了方便理解，这里省略了一些 Spring MVC 内部的调用细节。

整个过程可以分为以下几个阶段。

1. Browser 发送 HTTP request。
2. DispatcherServlet 通过 HandlerMapping 找到对应的 Controller action。
3. Spring MVC 准备 Model，并调用 Controller action。
4. Controller 将需要显示的数据放入 Model。
5. Controller 返回 View name。
6. ViewResolver 根据 View name 找到对应的 View。
7. Thymeleaf 使用 Model 中的数据处理 HTML Template。
8. 生成的 HTML 通过 HTTP response 返回给 Browser。

现在，你应该能够更具体地理解 MVC 这三个字母了。

| Component  | Responsibility                    | 本例                |
| ---------- | --------------------------------- | ------------------- |
| Model      | 保存准备展示的数据                | `username`, `color` |
| View       | 定义数据应该如何展示              | `home.html`         |
| Controller | 处理 request，准备数据并选择 View | `MainController`    |

------

### **8.1.1 Getting data on the HTTP request**

到目前为止，我们已经成功实现了 Dynamic View。

但是，你有没有发现一个问题？

```
page.addAttribute("username", "Katy");
page.addAttribute("color", "red");
```

虽然 HTML 里面没有 hardcode 用户的名字和颜色了，但是我们却把它们 hardcode 在 Controller 里面。

所以无论用户访问多少次 `/home`，看到的仍然是红色的 Katy。

我们已经具备动态生成 HTML 的能力，但是数据来源仍然是固定的。

现在，我们进一步增加一个需求。

**允许 Client 自己决定名字应该显示什么颜色。**

例如：

| Client 提供的数据 | 页面结果    |
| ----------------- | ----------- |
| red               | 红色的 Katy |
| blue              | 蓝色的 Katy |
| green             | 绿色的 Katy |

那么问题来了。

Controller 位于 Server，而用户操作的是 Browser。

Browser 应该如何将用户选择的颜色发送给 Server？

答案就是通过 **HTTP request**。

**为什么 Client 需要发送数据给 Server？**

这其实是 Web App 中非常常见的需求。

例如：

- 在 Shopee 搜索商品，需要发送搜索关键词。
- 登录一个网站，需要提交登录资料。
- 提交订单，需要发送购买的商品和数量。
- 发送 Email，需要提供收件人、标题和内容。

这些功能都需要 Client 将某些数据发送给 Server。

书中介绍了四种常见的方式。

| 方式              | 数据所在的位置                | Example               |
| ----------------- | ----------------------------- | --------------------- |
| Request Parameter | URL 的 query 部分（本节示例） | `/home?color=blue`    |
| Request Header    | HTTP Header                   | `Accept-Language: en` |
| Path Variable     | URL 的 path 部分              | `/home/blue`          |
| Request Body      | HTTP Body                     | JSON、文件等          |

本节主要学习其中两种。

- Request Parameter
- Path Variable

Request Body 会在 Chapter 10 学习 REST endpoints 时进一步讨论。

------

### **8.1.2 Using request parameters to send data from client to server**

我们继续刚才的例子。

现在，我们希望用户通过以下 URL 决定颜色。

```
http://localhost:8080/home?color=blue
```

相比之前的 URL，我们多写了一部分。

```
?color=blue
```

这就是 Query String，其中包含了一个 Request Parameter。

**Request Parameter 的语法**

观察以下 URL。

```
http://localhost:8080/home?color=blue&name=Jane
```

我们可以将它拆解成以下几个部分。

| 部分         | 含义                        |
| ------------ | --------------------------- |
| `http://`    | Protocol                    |
| `localhost`  | Host                        |
| `8080`       | Port                        |
| `/home`      | Path                        |
| `?`          | Query String 的开始         |
| `color=blue` | 第一个 Request Parameter    |
| `&`          | 分隔多个 Request Parameters |
| `name=Jane`  | 第二个 Request Parameter    |

Request Parameter 使用 `key=value` 的形式传递数据。

因此，Server 可以从这个 URL 中获取：

```
color = "blue"
name = "Jane"
```

但是，Spring MVC 怎么知道应该将这些数据交给 Controller 的哪一个 parameter？

这就需要使用一个新的 annotation。

**使用 `@RequestParam`**

书中的第二个项目 `sq-ch8-ex2` 修改了 Controller。

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home(
            @RequestParam String color,
            Model page) {

        page.addAttribute("username", "Katy");
        page.addAttribute("color", color);

        return "home.html";
    }
}
```

我们先关注这一行。

```
@RequestParam String color
```

`@RequestParam` 告诉 Spring MVC：

> 请从 HTTP request 中找到名为 color 的 Request Parameter，并将它的 value 传递给这个 method parameter。

假设用户访问：

```
http://localhost:8080/home?color=blue
```

Spring MVC 就会获取：

```
color = "blue"
```

从概念上来说，相当于 Spring MVC 帮我们完成了这样的工作。

```
// Conceptual pseudocode

String color = request.getParameter("color");

controller.home(color, model);
```

然后 Controller 执行：

```
page.addAttribute("username", "Katy");
page.addAttribute("color", color);
```

此时 Model 中的数据变成：

| Key      | Value |
| -------- | ----- |
| username | Katy  |
| color    | blue  |

接下来，Thymeleaf 和之前一样处理 Template。

```
<span th:style="'color:' + ${color}"
      th:text="${username}"></span>
```

最终生成：

```
<span style="color:blue">Katy</span>
```

现在用户只需要修改 URL，就可以改变页面的颜色。

```
http://localhost:8080/home?color=red
http://localhost:8080/home?color=blue
http://localhost:8080/home?color=green
```

整个过程中，我们没有修改任何 Java 或 HTML 代码。

这才真正体现出了 Dynamic View 的价值。

**理解数据是如何一路传递的**

这里是整个 8.1 非常重要的一个知识点。

请观察 `blue` 这个 value 的完整旅程。

```mermaid

flowchart TD
    A["Browser<br/>/home?color=blue"]

    A -->|"HTTP Request"| B["Spring MVC"]

    B -->|"@RequestParam"| C["Controller parameter<br/>String color = blue"]

    C -->|"page.addAttribute()"| D["Model<br/>color = blue"]

    D -->|"${color}"| E["Thymeleaf Template"]

    E --> F["Generated HTML<br/>style = color:blue"]

    F -->|"HTTP Response"| G["Browser displays Katy in blue"]

```

这里有三个容易混淆的东西。

```
@RequestParam String color
page.addAttribute("color", color);
${color}
```

虽然它们都出现了 `color`，但它们的职责不同。

| Code                                | Responsibility           |
| ----------------------------------- | ------------------------ |
| `@RequestParam String color`        | 从 HTTP request 获取数据 |
| `page.addAttribute("color", color)` | 将数据放入 Model         |
| `${color}`                          | 从 Model 获取数据        |

换句话说，我们实际上完成了两个方向的数据传递。

| Direction           | Mechanism       |
| ------------------- | --------------- |
| Client → Controller | `@RequestParam` |
| Controller → View   | `Model`         |

这个区别一定要理解。

**它们的名字必须一样吗？**

为了让你更加清楚地理解这三个部分，我们稍微修改一下代码。

```
@RequestMapping("/home")
public String home(
        @RequestParam("color") String userColor,
        Model page) {

    page.addAttribute("username", "Katy");
    page.addAttribute("textColor", userColor);

    return "home.html";
}
```

HTML：

```
<span th:style="'color:' + ${textColor}"
      th:text="${username}"></span>
```

用户仍然访问：

```
http://localhost:8080/home?color=blue
```

这个程序依然能够正常运行。

因为它们分别属于不同的位置。

| 位置                   | Name           | Value |
| ---------------------- | -------------- | ----- |
| HTTP Request Parameter | `color`        | blue  |
| Java Method Parameter  | `userColor`    | blue  |
| Model Attribute        | `textColor`    | blue  |
| Thymeleaf Expression   | `${textColor}` | blue  |

特别注意这一行。

```
page.addAttribute("textColor", userColor);
```

第一个 argument 是我们自己定义的 Model attribute name。

第二个 argument 才是实际的数据。

理解这一点之后，你就不会觉得 Spring 好像在背后自动连接所有同名的变量了。

------

**如何接收多个 Request Parameters？**

现在，我们进一步增加需求。

除了颜色之外，我们也允许用户决定显示的名字。

```
http://localhost:8080/home?color=blue&name=Jane
```

Controller 就可以这样写。

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home(
            @RequestParam String name,
            @RequestParam String color,
            Model page) {

        page.addAttribute("username", name);
        page.addAttribute("color", color);

        return "home.html";
    }
}
```

当 Request 到达时：

```
name = "Jane"
color = "blue"
```

Controller 将它们放入 Model。

```
page.addAttribute("username", "Jane");
page.addAttribute("color", "blue");
```

最终 Thymeleaf 生成：

```
<h1>
    Welcome
    <span style="color:blue">Jane</span>!
</h1>
```

注意，我们完全不需要修改之前的 `home.html`。

因为 View 只关心 Model 提供了什么数据，并不需要知道数据是从哪里来的。

------

**Request Parameter 可以是 Optional 吗？**

假设我们的 Controller 使用以下代码。

```
@RequestParam String color
```

但是用户访问：

```
http://localhost:8080/home
```

没有提供 `color`。

会发生什么事情？

默认情况下，`@RequestParam` 的 `required` 是 `true`。

因此：

```
@RequestParam String color
```

等价于：

```
@RequestParam(required = true) String color
```

如果没有提供这个 Request Parameter，Spring MVC 默认会返回：

```
400 Bad Request
```

因为 Spring MVC 在调用 Controller action 之前，就已经发现缺少必要的数据。

如果我们希望这个 Parameter 是 Optional 的，就可以这样写。

```
@RequestParam(required = false) String color
```

这也是书中接下来的例子。

```
@Controller
public class MainController {

    @RequestMapping("/home")
    public String home(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String color,
            Model page) {

        page.addAttribute("username", name);
        page.addAttribute("color", color);

        return "home.html";
    }
}
```

现在，以下 Request 都能够进入 Controller action。

| Request                      | name | color |
| ---------------------------- | ---- | ----- |
| `/home?name=Jane&color=blue` | Jane | blue  |
| `/home?name=Jane`            | Jane | null  |
| `/home?color=red`            | null | red   |
| `/home`                      | null | null  |

当没有提供对应的 Parameter 时，这里的 String 会得到 `null`。

所以，允许 Optional Parameter 之后，我们也需要考虑缺少数据时页面应该如何显示。

> **书中的一个小错误**
>
> Page 186 的 NOTE 写了 `@RequestParam(optional=true)`，这是错误的写法。正确的写法是书中代码示例使用的 `@RequestParam(required=false)`。

**为什么 Request Parameter 特别适合 Optional Data？**

书中举了一个 Online Shop 的例子。

假设用户可以根据以下三个条件搜索商品。

- Name
- Price
- Brand

用户可能只想搜索 Apple 的商品。

```
GET /products?brand=Apple
```

也可能只想根据价格搜索。

```
GET /products?price=1000
```

或者同时提供多个条件。

```
GET /products?brand=Apple&price=1000
```

甚至不提供任何条件，直接查看全部商品。

```
GET /products
```

这些 Request 都可以由同一个 Controller action 处理。

```
@RequestMapping("/products")
public String products(
        @RequestParam(required = false) String name,
        @RequestParam(required = false) Integer price,
        @RequestParam(required = false) String brand,
        Model page) {

    // Search based on the provided parameters

    return "products.html";
}
```

由于每一个 value 都有自己的 key，Client 可以自由决定提供哪些数据。

这就是 Request Parameters 非常适合 Search、Filtering 等功能的原因。

------

### **8.1.3 Using path variables to send data from client to server**

现在，我们已经知道可以通过以下方式发送颜色。

```
http://localhost:8080/home?color=blue
```

但是，除了 Query String，我们也可以直接将数据放在 URL 的 path 里面。

```
http://localhost:8080/home/blue
```

这就是 **Path Variable**。

比较一下两者。

| Approach          | URL                |
| ----------------- | ------------------ |
| Request Parameter | `/home?color=blue` |
| Path Variable     | `/home/blue`       |

两者都能够将 `blue` 发送给 Server。

但是，Spring MVC 获取数据的方式有所不同。

**为什么需要修改 @RequestMapping？**

假设我们沿用之前的代码。

```
@RequestMapping("/home")
```

它匹配的是：

```
/home
```

当用户访问：

```
/home/blue
```

或者：

```
/home/red
```

这些都是不同的 path。

Spring MVC 怎么知道 `blue` 和 `red` 是我们希望提取的数据？

我们需要告诉 Spring MVC，这个位置是可以变化的。

因此，我们可以这样写：

```
@RequestMapping("/home/{color}")
```

这里的 `{color}` 就是一个 placeholder。

它表示这个位置的内容可以变化，并且我们将该位置的值命名为 `color`。

| Request Path  | `{color}` |
| ------------- | --------- |
| `/home/red`   | red       |
| `/home/blue`  | blue      |
| `/home/green` | green     |

接下来，我们还需要将这个值传递给 Java method parameter。

**使用 `@PathVariable`**

书中的第三个项目 `sq-ch8-ex3` 使用了以下 Controller。

```
@Controller
public class MainController {

    @RequestMapping("/home/{color}")
    public String home(
            @PathVariable String color,
            Model page) {

        page.addAttribute("username", "Katy");
        page.addAttribute("color", color);

        return "home.html";
    }
}
```

这里有两个部分需要一起理解。

```
@RequestMapping("/home/{color}")
```

告诉 Spring MVC：

在哪一个位置提取数据。

```
@PathVariable String color
```

告诉 Spring MVC：

将提取出来的数据传递给哪一个 method parameter。

假设用户访问：

```
http://localhost:8080/home/blue
```

Spring MVC 就能够得到：

```
color = "blue"
```

之后的流程和之前完全一样。

```
page.addAttribute("color", color);
```

最终 Thymeleaf 生成：

```
<span style="color:blue">Katy</span>
```

完整的数据流程如下。

```mermaid

flowchart TD
    A["GET /home/blue"]

    A --> B["Match /home/{color}"]

    B --> C["Extract color = blue"]

    C --> D["@PathVariable String color"]

    D --> E["Controller"]

    E --> F["Model<br/>username = Katy<br/>color = blue"]

    F --> G["Thymeleaf"]

    G --> H["Generated HTML"]

```

你会发现，改变的只是 Client 将数据传递给 Controller 的方式。

Controller 将数据传递给 View 的方式依旧是 Model。

------

**为什么 Path Variable 更适合 Mandatory Data？**

假设我们正在开发一个 Online Shop。

用户想查看某一个商品的详细信息。

例如：

```
GET /products/1001
```

这里的 `1001` 是 Product ID。

Controller 可以这样写。

```
@RequestMapping("/products/{id}")
public String product(
        @PathVariable Integer id,
        Model page) {

    // Find product using id

    return "product.html";
}
```

这个功能有一个很明确的前提。

如果用户没有提供 Product ID，我们就不知道应该显示哪一个商品。

因此，Product ID 是这个功能不可缺少的数据。

尝试访问：

```
GET /products
```

它就无法匹配：

```
@RequestMapping("/products/{id}")
```

因为缺少了 `{id}` 对应的 path segment。

如果没有其他匹配的 mapping，通常就会得到 `404 Not Found`。

这也解释了为什么作者建议将 Path Variable 用于 Mandatory Data。

------

**为什么不建议使用太多 Path Variables？**

理论上，我们可以在同一个 URL 中定义多个 Path Variables。

例如：

```
@RequestMapping("/home/{name}/{color}")
public String home(
        @PathVariable String name,
        @PathVariable String color,
        Model page) {

    page.addAttribute("username", name);
    page.addAttribute("color", color);

    return "home.html";
}
```

对应的 URL：

```
/home/Jane/blue
```

目前还算容易理解。

但是，如果我们继续增加更多数据呢？

```
/products/Apple/1000/black/256/2026
```

你能够马上判断 `1000`、`256` 和 `2026` 分别代表什么吗？

这时候使用 Request Parameters 就更加清楚。

```
/products?brand=Apple&price=1000&color=black&storage=256&year=2026
```

每一个 value 都有对应的 key。

而 Path Variable 更多依赖它在 path 中的位置。

因此，作者建议尽量将 Path Variables 的数量控制在两个左右，以保持 URL 的可读性。

这是设计上的建议，并非 Spring MVC 的技术限制。

------

### **8.1.4 Request Parameter vs Path Variable**

这是本节需要掌握的一个重要区别。

|               | Request Parameter          | Path Variable               |
| ------------- | -------------------------- | --------------------------- |
| Annotation    | `@RequestParam`            | `@PathVariable`             |
| Example       | `/home?color=blue`         | `/home/blue`                |
| Mapping       | `/home`                    | `/home/{color}`             |
| 数据位置      | Query String               | Path                        |
| 如何识别数据  | Key                        | Path 中的位置及 placeholder |
| 默认 Required | Yes                        | Yes                         |
| Optional Data | 非常适合                   | 通常不建议                  |
| 多个数据      | 容易阅读                   | 数量多时较难阅读            |
| 常见用途      | Search、Filtering、Sorting | Resource ID                 |

这里要特别注意：

**Request Parameter 也可以是 Mandatory 的。**

作者推荐使用 Request Parameter 处理 Optional Data，并不代表它默认就是 Optional。

```
@RequestParam String color
```

默认仍然是 Required。

**用一个实际场景理解**

假设你正在开发自己的 PasarPixel。

**场景一：查看特定的 Digital Asset**

```
GET /assets/1024
@RequestMapping("/assets/{id}")
public String getAsset(
        @PathVariable Long id,
        Model page) {
    // ...
}
```

这里的 `1024` 用来确定用户想查看哪一个 Asset。

适合使用 Path Variable。

**场景二：搜索 Digital Assets**

```
GET /assets?category=3D&price=50
@RequestMapping("/assets")
public String searchAssets(
        @RequestParam(required = false) String category,
        @RequestParam(required = false) Integer price,
        Model page) {
    // ...
}
```

用户可以选择是否提供搜索条件。

适合使用 Request Parameter。

------

### **8.1.5 总结 — 这一节究竟学到了什么？**

回顾整个 8.1，其实作者是在逐步解决三个问题。

| Stage     | 遇到的问题                                 | 引入的知识                       |
| --------- | ------------------------------------------ | -------------------------------- |
| Chapter 7 | 如何根据 Request 返回网页？                | `@Controller`、`@RequestMapping` |
| 8.1       | 如何让网页显示不同的数据？                 | `Model`、Thymeleaf               |
| 8.1.2     | 如何让 Client 通过 Query String 提供数据？ | `@RequestParam`                  |
| 8.1.3     | 如何让 Client 直接在 Path 中提供数据？     | `@PathVariable`                  |

将所有知识结合起来，就得到了以下完整的架构。

```mermaid

flowchart TD
    A["Client / Browser"]

    A -->|"GET /home?color=blue"| B["@RequestParam"]
    A -->|"GET /home/blue"| C["@PathVariable"]

    B --> D["Controller"]
    C --> D

    D -->|"addAttribute()"| E["Model"]
    D -->|"return home.html"| F["View Name"]

    F --> G["ViewResolver"]
    G --> H["Thymeleaf View"]
    E --> H

    H --> I["Generated HTML"]

    I -->|"HTTP Response"| J["Browser displays the page"]

```

如果只记住这一节最核心的知识，我希望你记住下面四个角色。

| Component       | 解决的问题                            |
| --------------- | ------------------------------------- |
| `@RequestParam` | 如何从 Request Parameter 获取数据？   |
| `@PathVariable` | 如何从 Request Path 获取数据？        |
| `Model`         | 如何将 Controller 的数据传递给 View？ |
| `Thymeleaf`     | 如何将数据与 HTML Template 结合起来？ |

**整个 8.1 的核心，就是理解数据如何从 Client 进入 Controller，再从 Controller 进入 View，最后以 HTML 的形式返回给 Client。**

而目前我们所有的例子，都是通过在 Browser 的地址栏输入 URL 来发送 GET request。

那么，如果用户需要填写一个 HTML form，输入商品名称和价格，再点击 Submit button 将数据发送给 Server，又应该怎么实现呢？

这就是下一节 **8.2 Using the GET and POST HTTP methods** 要解决的问题。
