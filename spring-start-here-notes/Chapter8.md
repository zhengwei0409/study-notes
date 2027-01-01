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

## **8.2 Using the GET and POST HTTP methods**

在上一节 8.1，我们学习了如何使用 **Thymeleaf、Model 和 Controller** 来实现 dynamic view。

我们已经能够让用户通过 browser 发送数据给 server，然后根据这些数据生成不同内容的 HTML page。

但是，目前为止，我们实现的 web app 都有一个共同点。

**用户只能获取数据，却还没有真正地修改 server 上的数据。**

假设现在我们要开发一个简单的商品管理系统，用户可以：

- 查看目前有哪些商品。
- 添加新的商品。

这就引出了这一节的核心知识 —— **HTTP methods**。

------

### **8.2.1 为什么需要 HTTP methods？**

假设我们现在有一个 web app，提供以下 URL：

```
http://localhost:8080/products
```

当用户访问这个 URL 时，server 应该做什么？

是获取所有商品？添加商品？修改商品？还是删除商品？

单单通过 `/products`，我们其实无法确定用户想执行什么操作。

因为 `/products` 只告诉我们用户想操作的 **resource**，却没有说明用户想对这个 resource 做什么。

因此，HTTP 引入了 HTTP method（也称为 HTTP verb），用来表达 client 想执行的操作。

例如：

```
GET /products
```

表示：

> 请给我目前所有的商品。

而：

```
POST /products
```

表示：

> 我有新的商品数据，请帮我添加进去。

虽然两者使用完全相同的 path，但是它们的意图不同。

因此，在这一节中，我们需要开始从两个角度来看待一个 HTTP request。

| 组成部分    | 代表的意思          | 例子      |
| ----------- | ------------------- | --------- |
| HTTP method | 想执行什么操作      | GET       |
| Path        | 想操作什么 resource | /products |

这也是为什么 HTTP method 有时候会被称为 **verb（动词）**。

你可以把它理解成一个英文句子。

| Verb   | Resource |
| ------ | -------- |
| Get    | Products |
| Add    | Products |
| Delete | Products |

------

### **8.2.2 常见的 HTTP methods**

书中的 Table 8.2 介绍了五种常见的 HTTP methods。

![CleanShot 2027-01-01 at 1.33.54 PM](./assets/CleanShot%202027-01-01%20at%201.33.54%20PM.png)

假设我们的系统目前有一本书。

```
{
    "id": 1,
    "name": "Spring Start Here",
    "price": 100,
    "stock": 20
}
```

我们来看看不同 HTTP methods 表达的意图。

**GET —— Retrieve data**

```
GET /books/1
```

用户想获取这本书的信息。

Server 返回：

```
{
    "id": 1,
    "name": "Spring Start Here",
    "price": 100,
    "stock": 20
}
```

Server 上的商品数据保持不变。

实际上，从 Chapter 7 开始，当我们直接在 browser 的 address bar 输入 URL 时，就已经一直在使用 GET 了。

只是之前我们没有特别注意到它。

**POST —— Add new data**

```
POST /books
```

用户提交一本新书的数据。

```
{
    "name": "Effective Java",
    "price": 150,
    "stock": 10
}
```

Server 接收到数据后，将新书添加到系统中。

这是 POST 很常见的一种用途，也是这一节要实现的功能。

**PUT —— Replace data**

假设我们想替换一本书的完整资料。

```
PUT /books/1
{
    "name": "Spring Start Here",
    "price": 120,
    "stock": 30
}
```

我们提供完整的新资料来替换原有资料。

**PATCH —— Partially update data**

假设我们只想修改 `stock`。

```
PATCH /books/1
{
    "stock": 30
}
```

其他资料保持不变。

这就是 PUT 和 PATCH 在设计意图上的区别。

作者也提到，在实际开发中，并不是所有开发者都会严格区分两者。

**DELETE —— Delete data**

```
DELETE /books/1
```

表示用户想删除这本书。

**总结**

| HTTP method | 用途                  | 对应的 CRUD |
| ----------- | --------------------- | ----------- |
| GET         | Retrieve data         | Read        |
| POST        | Add new data          | Create      |
| PUT         | Replace data          | Update      |
| PATCH       | Partially update data | Update      |
| DELETE      | Delete data           | Delete      |

这里使用 JSON 只是为了方便展示数据。接下来书中的例子会使用 HTML form 来提交数据。

**一个重要的问题**

**我们可以使用 GET 来删除数据吗？**

例如：

```
@GetMapping("/deleteProduct")
public String deleteProduct() {
    productService.deleteProduct();
    return "products.html";
}
```

技术上完全可以。

Spring 不会检查你的 Java method 里面有没有执行删除操作。

但是，这违反了 GET 的设计意图。

想象一下，假设用户只需要访问以下 URL 就会删除商品：

```
http://localhost:8080/deleteProduct
```

那么，当用户误点一个 link，甚至某些自动化程序尝试访问这个 link 时，都可能意外删除数据。

GET 的设计约定是让 client 能够安全地获取数据，不应该要求 server 修改业务数据。

所以作者特别强调：

**HTTP method 表达的是操作的意图，开发者有责任让实际实现符合这个意图。**

------

### **8.2.3 本节要实现什么？**

接下来进入书中的项目 **`sq-ch8-ex5`**。

我们要实现一个非常简单的商品管理页面。

假设最终的页面长这样。

**Products**

**View products**

| PRODUCT NAME | PRODUCT PRICE |
| ------------ | ------------- |
| Apple        | 5.0           |
| Banana       | 3.0           |

**Add a product**

```
Name:  [ Orange       ]

Price: [ 4            ]

       [ Add product ]
```

这个页面包含两个 use cases。

**Use case 1：查看商品**

当用户访问：

```
GET /products
```

Server 获取所有商品，然后生成 HTML page 返回给用户。

**Use case 2：添加商品**

当用户填写资料并点击 `Add product`：

```
POST /products
```

Server 添加商品，然后将更新后的商品列表显示给用户。

注意，这两个操作使用的是**同一个 path**。

```mermaid

flowchart TD
    A["Browser"] --> B["GET /products"]
    A --> C["POST /products"]

    B --> D["View all products"]
    C --> E["Add a new product"]

    E --> F["Retrieve updated product list"]
    D --> G["products.html"]
    F --> G

```

现在我们一步一步来实现它。

------

### **8.2.4 Step 1：创建项目**

作者创建了一个新的 Spring Boot project，并添加两个我们已经很熟悉的 dependencies。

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

| Dependency                    | 作用                                         |
| ----------------------------- | -------------------------------------------- |
| spring-boot-starter-web       | 提供 Spring MVC、embedded Tomcat 等 web 功能 |
| spring-boot-starter-thymeleaf | 提供 Thymeleaf template engine               |

最终的项目结构大致如下：

```
src/main
├── java
│   └── com.example
│       ├── controllers
│       │   └── ProductsController.java
│       ├── model
│       │   └── Product.java
│       ├── service
│       │   └── ProductService.java
│       └── Application.java
│
└── resources
    └── templates
        └── products.html
```

我们先从最基础的部分开始。

------

### **8.2.5 Step 2：如何表示一个商品？**

**Listing 8.5**

既然我们需要管理商品，首先就需要一种方式，在 Java 中表示一个商品。

目前一个商品只需要两个属性：

- Name
- Price

因此我们创建一个 `Product` class。

```
public class Product {

    private String name;
    private double price;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }
}
```

现在我们就可以通过以下方式创建商品。

```
Product p = new Product();

p.setName("Apple");
p.setPrice(5.0);
```

这个 class 的职责很简单，就是描述一个商品的数据。

这也是我们之前在 Chapter 5 接触过的 **model class**。

注意，`Product` 并没有使用 `@Component`。

因为它只是用来表示数据，我们可以根据需要创建任意数量的 `Product` instances。

------

### **8.2.6 Step 3：商品应该存放在哪里？**

**Listing 8.6**

现在我们已经能够创建一个商品了。

但是，如果用户添加了多个商品，我们应该将这些商品保存在哪里？

正常情况下，我们会使用 database。

不过作者希望我们先专注于 HTTP methods，所以暂时使用 Java 的 `ArrayList` 来存放商品。

```
@Service
public class ProductService {

    private List<Product> products = new ArrayList<>();

    public void addProduct(Product p) {
        products.add(p);
    }

    public List<Product> findAll() {
        return products;
    }
}
```

这个 `ProductService` 提供了两个 operations。

**addProduct()**

```
public void addProduct(Product p) {
    products.add(p);
}
```

负责将一个新的商品加入 List。

例如：

```
productService.addProduct(apple);
productService.addProduct(banana);
```

此时 List 中就有两个商品。

**findAll()**

```
public List<Product> findAll() {
    return products;
}
```

负责获取目前所有的商品。

实际上，这两个 Java methods 就是我们一开始提出的两个业务需求。

| 用户需求     | Service method |
| ------------ | -------------- |
| 查看所有商品 | `findAll()`    |
| 添加商品     | `addProduct()` |

**为什么商品不会在每次 request 后消失？**

这里可以联系 Chapter 5 学习过的 bean scope。

```
@Service
public class ProductService {
```

由于我们使用了 `@Service`，Spring 会创建并管理这个 bean。

而 Spring bean 默认使用什么 scope？

**Singleton scope。**

因此，在同一个 Spring context 中，这个 bean 默认只有一个 instance。

```mermaid

flowchart TD
    A["Request 1<br/>Add Apple"] --> D
    B["Request 2<br/>Add Banana"] --> D
    C["Request 3<br/>View products"] --> D

    D["ProductService<br/>Singleton bean"]

    D --> E["ArrayList"]

    E --> F["Apple"]
    E --> G["Banana"]

```

不同 request 使用的是同一个 `ProductService` instance，自然也会访问同一个 `ArrayList`。

因此，第一次 request 添加的商品，第二次 request 仍然能够获取。

不过，一旦重新启动 application，这些商品就会消失，因为数据只存在 memory 中。

**作者特别提醒的一个问题**

还记得 Chapter 5 讨论 singleton bean 时提到的 thread safety 吗？

一个 web application 可以同时处理多个 HTTP requests。

假设两个用户同时添加商品。

```mermaid

flowchart TD
    A["User A"] --> B["Thread 1"]
    C["User B"] --> D["Thread 2"]

    B --> E["productService.addProduct()"]
    D --> E

    E --> F["Shared ArrayList"]

```

两个 threads 可能同时修改同一个 `ArrayList`。

而 `ArrayList` 本身并不是 thread-safe 的，因此可能发生 race condition，导致数据丢失等问题。

需要记住：

**Singleton scope 只保证 bean instance 的数量，不保证 thread safety。**

作者这里为了简化教学才采用这种设计。到了 Chapter 12，我们就会开始学习如何使用 database 来存储数据。

------

### **8.2.7 Step 4：创建 Controller**

**Listing 8.7**

现在我们的 Service 已经实现了两个业务功能。

但是 browser 无法直接调用 Java 的 `findAll()` 或 `addProduct()`。

Browser 只能发送 HTTP request。

因此，我们需要一个 Controller 来接收 HTTP request，并调用对应的 Service method。

```
@Controller
public class ProductsController {

    private final ProductService productService;

    public ProductsController(ProductService productService) {
        this.productService = productService;
    }
}
```

这里使用了 Chapter 3 学习过的 Constructor Injection。

Spring 会从 Spring context 中找到 `ProductService` bean，然后注入到 `ProductsController`。

目前各个 class 的职责如下。

```mermaid

flowchart TD
    A["Browser"] -->|"HTTP request"| B["ProductsController"]
    B -->|"Java method call"| C["ProductService"]
    C --> D["List of Product objects"]

```

接下来，我们先实现第一个需求。

------

### **8.2.8 Step 5：使用 GET 查看所有商品**

**Listing 8.8**

我们在 Controller 中添加一个 method。

```
@GetMapping("/products")
public String viewProducts(Model model) {

    var products = productService.findAll();

    model.addAttribute("products", products);

    return "products.html";
}
```

这里我直接采用书中 Listing 8.11 最终使用的 `@GetMapping` 写法。

我们逐行理解。

**`@GetMapping("/products")`**

```
@GetMapping("/products")
```

告诉 Spring，当收到以下 HTTP request 时：

```
GET /products
```

就执行这个 Java method。

```
viewProducts()
```

**获取所有商品**

```
var products = productService.findAll();
```

Controller 向 Service 获取目前所有商品。

这里的 `var` 是 Java 的 local variable type inference。

等价于：

```
List<Product> products = productService.findAll();
```

假设目前 List 中有两个商品。

| name   | price |
| ------ | ----- |
| Apple  | 5.0   |
| Banana | 3.0   |

**将商品交给 View**

```
model.addAttribute("products", products);
```

这就是上一节 8.1 学习过的内容。

我们希望 Thymeleaf 能够获取 Java 中的商品列表，因此将它放入 Model。

```
model.addAttribute("products", products);
//                  ↑           ↑
//                 key        value
```

此时可以将 Model 理解成保存以下数据的容器。

| Key          | Value                     |
| ------------ | ------------------------- |
| `"products"` | List 包含 Apple 和 Banana |

之后 Thymeleaf 就能够使用：

```
${products}
```

来获取这个 List。

**返回 View name**

```
return "products.html";
```

告诉 Spring MVC，我们希望使用 `products.html` 这个 template 来展示数据。

最后 Thymeleaf 会结合 Model 和 HTML template，生成完整的 HTML response。

------

### **8.2.9 Step 6：如何在 HTML 中显示整个 List？**

**Listing 8.9**

上一节我们主要学习了如何使用 Thymeleaf 显示单个数据。

例如：

```
<h1 th:text="${username}"></h1>
```

但是，现在有一个新的问题。

我们拿到的是一个 `List<Product>`。

而且我们事先不知道这个 List 里面有多少个商品。

可能是 0 个、2 个，也可能是 100 个。

难道我们要提前写好 100 个 `<tr>` 吗？

当然不用。

Thymeleaf 提供了 **`th:each`**，让我们能够在 template 中执行 iteration。

在 `resources/templates` 中创建 `products.html`。

```
<!DOCTYPE html>
<html lang="en"
      xmlns:th="http://www.thymeleaf.org">

<head>
    <meta charset="UTF-8">
    <title>Home Page</title>
</head>

<body>

    <h1>Products</h1>

    <h2>View products</h2>

    <table>
        <tr>
            <th>PRODUCT NAME</th>
            <th>PRODUCT PRICE</th>
        </tr>

        <tr th:each="p : ${products}">
            <td th:text="${p.name}"></td>
            <td th:text="${p.price}"></td>
        </tr>
    </table>

</body>
</html>
```

重点是这一部分。

```
<tr th:each="p : ${products}">
    <td th:text="${p.name}"></td>
    <td th:text="${p.price}"></td>
</tr>
```

**理解 `th:each`**

```
th:each="p : ${products}"
```

其实它的概念和 Java 的 enhanced for loop 非常类似。

```
for (Product p : products) {

    System.out.println(p.getName());
    System.out.println(p.getPrice());

}
```

两者的对应关系如下：

| Thymeleaf     | Java                  |
| ------------- | --------------------- |
| `${products}` | `products`            |
| `p`           | 当前的 Product object |
| `${p.name}`   | `p.getName()`         |
| `${p.price}`  | `p.getPrice()`        |
| `th:each`     | enhanced for loop     |

**Thymeleaf 实际上做了什么？**

假设我们有两个商品。

```
products = [Apple, Banana];
```

Thymeleaf 读取以下 template。

```
<tr th:each="p : ${products}">
    <td th:text="${p.name}"></td>
    <td th:text="${p.price}"></td>
</tr>
```

第一次 iteration，`p` 代表 Apple。

生成：

```
<tr>
    <td>Apple</td>
    <td>5.0</td>
</tr>
```

第二次 iteration，`p` 代表 Banana。

生成：

```
<tr>
    <td>Banana</td>
    <td>3.0</td>
</tr>
```

最终 browser 接收到的是：

```
<table>
    <tr>
        <th>PRODUCT NAME</th>
        <th>PRODUCT PRICE</th>
    </tr>

    <tr>
        <td>Apple</td>
        <td>5.0</td>
    </tr>

    <tr>
        <td>Banana</td>
        <td>3.0</td>
    </tr>
</table>
```

Browser 显示出来的结果就是：

| PRODUCT NAME | PRODUCT PRICE |
| ------------ | ------------- |
| Apple        | 5.0           |
| Banana       | 3.0           |

注意，browser 收到的 HTML 已经没有 `th:each`、`th:text` 或 `${products}` 了。

因为 Thymeleaf 已经在 server 端处理完这些内容。

这就是 **server-side rendering**。

------

### **8.2.10 GET request 的完整执行过程**

对应书中的 **Figure 8.10**。

![CleanShot 2027-01-01 at 2.00.25 PM](./assets/CleanShot%202027-01-01%20at%202.00.25%20PM.png)

现在我们可以将 Chapter 7 和 Chapter 8 学习的知识连接起来。

当用户在 browser 输入：

```
http://localhost:8080/products
```

整个过程如下：

```mermaid

sequenceDiagram
    participant B as Browser
    participant D as DispatcherServlet
    participant H as HandlerMapping
    participant C as ProductsController
    participant S as ProductService
    participant V as Thymeleaf View

    B->>D: GET /products
    D->>H: Find matching handler
    H-->>D: viewProducts()

    D->>C: viewProducts(model)

    C->>S: findAll()
    S-->>C: List of products

    C->>C: model.addAttribute()

    C-->>D: products.html

    D->>V: Render template with Model
    V-->>D: Generated HTML

    D-->>B: HTTP Response

```

为了方便理解，图中省略了 Tomcat 和 ViewResolver。

整个过程可以理解为：

1. Browser 发送 `GET /products`。
2. DispatcherServlet 通过 HandlerMapping 找到对应的 Controller method。
3. Spring MVC 调用 `viewProducts()`。
4. Controller 通过 Service 获取商品列表。
5. Controller 将商品列表放入 Model。
6. Controller 返回 View name。
7. Spring MVC 通过 ViewResolver 找到对应的 View，Thymeleaf 生成 HTML。
8. Server 将 HTML 返回给 browser。

到这里，我们已经完成了第一个需求。

但是，如果你现在启动 application，会发现一个问题。

页面只有一个空的 table。

因为我们的 `ArrayList` 一开始就是空的。

```
private List<Product> products = new ArrayList<>();
```

我们还没有提供任何方式让用户添加商品。

这就是为什么我们需要 POST。

------

### **8.2.11 Step 7：使用 POST 添加商品**

**Listing 8.10**

现在我们要实现第二个需求。

假设用户填写了以下资料：

```
Name:  Apple
Price: 5.0
```

然后将这些数据发送给 server。

我们希望 Controller 完成以下操作：

1. 接收用户提交的 name 和 price。
2. 创建一个 Product object。
3. 将 Product 添加到 List。
4. 获取更新后的商品列表。
5. 将更新后的页面返回给用户。

对应的 Java code 如下：

```
@PostMapping("/products")
public String addProduct(
        @RequestParam String name,
        @RequestParam double price,
        Model model
) {

    Product p = new Product();

    p.setName(name);
    p.setPrice(price);

    productService.addProduct(p);

    var products = productService.findAll();

    model.addAttribute("products", products);

    return "products.html";
}
```

我们再一次逐步拆解。

**接收 POST request**

```
@PostMapping("/products")
```

告诉 Spring，当收到：

```
POST /products
```

就执行 `addProduct()`。

现在我们的 Controller 中有两个相同 path 的 mappings。

```
@GetMapping("/products")
public String viewProducts(...) {
    ...
}

@PostMapping("/products")
public String addProduct(...) {
    ...
}
```

Spring 不会混淆它们，因为 Spring MVC 在寻找对应的 Controller method 时，也会考虑 HTTP method。

| HTTP method | Path        | 执行的 Java method |
| ----------- | ----------- | ------------------ |
| GET         | `/products` | `viewProducts()`   |
| POST        | `/products` | `addProduct()`     |

这就是本节最重要的概念之一。

**接收用户提交的数据**

```
@RequestParam String name,
@RequestParam double price
```

还记得上一节 8.1 学习的 `@RequestParam` 吗？

之前我们可能通过 GET 发送：

```
GET /home?name=ZhengWei
```

然后通过：

```
@RequestParam String name
```

获取数据。

现在我们同样可以通过 `@RequestParam` 获取 HTML form 使用 POST 提交的数据。

例如：

```
POST /products HTTP/1.1
Host: localhost:8080
Content-Type: application/x-www-form-urlencoded

name=Apple&price=5.0
```

Spring MVC 会将对应的 request parameters 传递给 Java method。

```
name = "Apple";
price = 5.0;
```

而且，它也会自动将 `"5.0"` 转换成 `double`。

这里有一个值得理解的地方。

**`@RequestParam` 并不局限于 GET request。**

在 Spring MVC 中，它也能够读取这种 HTML form 提交的 request parameters。

**创建 Product object**

```
Product p = new Product();

p.setName(name);
p.setPrice(price);
```

相当于执行：

```
Product p = new Product();

p.setName("Apple");
p.setPrice(5.0);
```

我们将用户提交的数据封装成一个 Java object。

**保存商品**

```
productService.addProduct(p);
```

Controller 将创建好的 Product object 交给 Service。

Service 内部执行：

```
products.add(p);
```

现在 List 中就有 Apple 了。

**为什么还要再次调用 findAll()？**

```
var products = productService.findAll();

model.addAttribute("products", products);

return "products.html";
```

这部分 code 和刚才的 GET method 完全一样。

为什么添加完商品后还需要执行这些操作？

因为用户点击 Add product 后，我们希望他能够立即看到更新后的商品列表。

假设原本页面有：

| PRODUCT NAME | PRODUCT PRICE |
| ------------ | ------------- |
| Apple        | 5.0           |
| Banana       | 3.0           |

用户添加 Orange 后，页面应该变成：

| PRODUCT NAME | PRODUCT PRICE |
| ------------ | ------------- |
| Apple        | 5.0           |
| Banana       | 3.0           |
| Orange       | 4.0           |

所以 POST method 在完成添加操作后，也需要准备 View 所需要的数据。

还有一点特别容易产生误解。

```
return "products.html";
```

**这行 code 不会自动调用 `viewProducts()`，也不会自动发送另一个 GET request。**

它只是告诉 Spring MVC，使用 `products.html` 来生成这一次 POST request 的 response。

因此，POST method 必须自己准备好 Model。

------

### **8.2.12 `@RequestMapping`、`@GetMapping` 和 `@PostMapping`**

在之前的章节中，我们一直使用：

```
@RequestMapping("/home")
```

为什么现在突然出现 `@GetMapping` 和 `@PostMapping`？

实际上，`@RequestMapping` 已经允许我们指定 HTTP method。

例如：

```
@RequestMapping(
    path = "/products",
    method = RequestMethod.GET
)
```

等价于：

```
@GetMapping("/products")
```

同样地：

```
@RequestMapping(
    path = "/products",
    method = RequestMethod.POST
)
```

等价于：

```
@PostMapping("/products")
```

Spring 提供了这些更加简洁、明确的 annotations，让开发者能够直接表达支持的 HTTP method。

| 简洁写法         | 对应的 `@RequestMapping` method |
| ---------------- | ------------------------------- |
| `@GetMapping`    | `RequestMethod.GET`             |
| `@PostMapping`   | `RequestMethod.POST`            |
| `@PutMapping`    | `RequestMethod.PUT`             |
| `@PatchMapping`  | `RequestMethod.PATCH`           |
| `@DeleteMapping` | `RequestMethod.DELETE`          |

**这里需要纠正书中的一个小错误**

作者在第 192 和 194 页提到，如果没有指定 `@RequestMapping` 的 method，默认会使用 GET。

这个说法并不准确。

根据 Spring 官方文档，以下写法：

```
@RequestMapping("/products")
```

默认没有限制 HTTP method，因此能够匹配多种 HTTP methods，包括 GET 和 POST。[docs.spring.io](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html?utm_source=chatgpt.com)

之前我们一直看到 GET，是因为直接在 browser address bar 访问 URL 时，browser 发送的是 GET request。

所以，如果明确只希望处理 GET，应该写：

```
@GetMapping("/products")
```

这也是为什么实际开发中，我们通常会优先使用这些专门的 mapping annotations。

------

### **8.2.13 Step 8：如何让 Browser 发送 POST request？**

**Listing 8.12**

现在 backend 已经准备好了。

但是，当我们直接在 browser 输入 URL 时，发送的是 GET request。

那么，用户应该如何发送 POST request？

HTML 本身已经提供了一个非常方便的功能。

**HTML form。**

我们在原本的 `products.html` 中添加以下内容。

```
<h2>Add a product</h2>

<form action="/products" method="post">

    Name:
    <input type="text" name="name">
    <br>

    Price:
    <input type="number" step="any" name="price">
    <br>

    <button type="submit">
        Add product
    </button>

</form>
```

这里有几个重要的部分。

**action —— 发送到哪里？**

```
<form action="/products">
```

`action` 告诉 browser，用户提交这个 form 时，应该将数据发送到哪个 path。

这里就是：

```
/products
```

**method —— 使用什么 HTTP method？**

```
<form method="post">
```

告诉 browser 使用 POST 来发送数据。

因此：

```
<form action="/products" method="post">
```

组合起来就是：

```
POST /products
```

正好对应我们的：

```
@PostMapping("/products")
```

**name —— 提交的数据叫什么？**

```
<input type="text" name="name">
```

这里第二个 `name` 是我们给 request parameter 取的名字。

假设用户输入：

```
Apple
```

Browser 就会构建：

```
name=Apple
```

同样地：

```
<input type="number" step="any" name="price">
```

假设用户输入：

```
5.0
```

Browser 就会构建：

```
price=5.0
```

其中 `step="any"` 允许用户输入小数。

最终提交的数据就是：

```
name=Apple&price=5.0
```

现在你应该能够看出 HTML 和 Java 之间的关系了。

| HTML           | HTTP request parameter | Java                         |
| -------------- | ---------------------- | ---------------------------- |
| `name="name"`  | `name=Apple`           | `@RequestParam String name`  |
| `name="price"` | `price=5.0`            | `@RequestParam double price` |

Spring 就是通过这些 parameter names 来匹配数据的。

**submit —— 什么时候发送？**

```
<button type="submit">
    Add product
</button>
```

当用户点击这个 button 时，browser 就会收集 form 中的数据，并按照 `action` 和 `method` 的设置发送 HTTP request。

整个过程甚至不需要我们编写 JavaScript。

------

### **8.2.14 完整模拟一次用户操作**

现在我们从用户的角度，完整地走一遍整个 application。

**第一次操作：打开网页**

用户输入：

```
http://localhost:8080/products
```

Browser 发送：

```
GET /products
```

Spring 执行：

```
@GetMapping("/products")
public String viewProducts(Model model) {

    var products = productService.findAll();

    model.addAttribute("products", products);

    return "products.html";
}
```

此时：

```
products = [];
```

用户看到一个空的 table 和一个 form。

------

**第二次操作：添加 Apple**

用户填写：

```
Name:  Apple
Price: 5.0
```

点击 Add product。

Browser 发送：

```
POST /products HTTP/1.1
Content-Type: application/x-www-form-urlencoded

name=Apple&price=5.0
```

Spring 执行：

```
addProduct("Apple", 5.0, model);
```

Service 中的 List 变成：

```
products = [Apple];
```

Thymeleaf 重新生成 HTML。

用户看到：

| PRODUCT NAME | PRODUCT PRICE |
| ------------ | ------------- |
| Apple        | 5.0           |

------

**第三次操作：添加 Banana**

用户填写：

```
Name:  Banana
Price: 3.0
```

Browser 发送：

```
POST /products HTTP/1.1
Content-Type: application/x-www-form-urlencoded

name=Banana&price=3.0
```

Service 中的 List 变成：

```
products = [Apple, Banana];
```

用户看到：

| PRODUCT NAME | PRODUCT PRICE |
| ------------ | ------------- |
| Apple        | 5.0           |
| Banana       | 3.0           |

------

**整体执行流程**

```mermaid

flowchart TD
    A["Browser opens /products"] --> B["GET /products"]

    B --> C["viewProducts()"]
    C --> D["productService.findAll()"]

    D --> E["Add products to Model"]
    E --> F["Thymeleaf renders products.html"]

    F --> G["Browser displays page"]

    G --> H["User fills in HTML form"]
    H --> I["Click Add product"]

    I --> J["POST /products"]
    J --> K["addProduct()"]

    K --> L["Create Product object"]
    L --> M["productService.addProduct()"]

    M --> N["productService.findAll()"]
    N --> E

```

你可以观察到，GET 和 POST 最后都使用同一个 HTML template。

它们的区别在于，POST 在获取商品列表之前，多执行了添加商品的操作。

------

### **8.2.15 Spring 还能进一步简化我们的 Code**

**Listing 8.13 — `sq-ch8-ex6`**

这是本节最后一个知识点，也是一个非常值得理解的 Spring 功能。

回顾一下我们原本的 POST method。

```
@PostMapping("/products")
public String addProduct(
        @RequestParam String name,
        @RequestParam double price,
        Model model
) {

    Product p = new Product();

    p.setName(name);
    p.setPrice(price);

    productService.addProduct(p);

    var products = productService.findAll();

    model.addAttribute("products", products);

    return "products.html";
}
```

仔细观察这一部分。

```
@RequestParam String name,
@RequestParam double price
```

以及：

```
Product p = new Product();

p.setName(name);
p.setPrice(price);
```

我们先接收两个 parameters，然后手动创建 Product object，再逐个调用 setter。

现在只有两个属性，所以还好。

但是，假设 Product 有 20 个属性呢？

```
private String name;
private double price;
private String description;
private String category;
private int stock;
private String brand;
// ...
```

我们岂不是需要写很多 `@RequestParam` 和 setter？

Spring 已经考虑到了这个问题。

因此，Spring MVC 允许我们直接这样写：

```
@PostMapping("/products")
public String addProduct(
        Product p,
        Model model
) {

    productService.addProduct(p);

    var products = productService.findAll();

    model.addAttribute("products", products);

    return "products.html";
}
```

所有手动创建 Product、接收单独 parameters 和调用 setter 的 code 都消失了。

但是，这里出现了一个问题。

**这个 `Product p` 到底是从哪里来的？**

**Spring MVC 自动帮我们创建 Object**

假设 HTML form 是：

```
<input type="text" name="name">

<input type="number" name="price">
```

而 Product class 是：

```
public class Product {

    private String name;
    private double price;

    // getters and setters
}
```

你会发现 HTML form 的 parameter names，刚好和 Product 的 property names 一样。

| Request parameter | Product property |
| ----------------- | ---------------- |
| name              | name             |
| price             | price            |

因此，当 Spring MVC 收到：

```
name=Apple&price=5.0
```

它可以在调用 Controller method 之前，自动完成类似以下的操作：

```
Product p = new Product();

p.setName("Apple");
p.setPrice(5.0);
```

接着才调用：

```
addProduct(p, model);
```

这个过程称为 **Data Binding**。

```mermaid

flowchart TD
    A["HTML Form"] --> B["POST /products"]

    B --> C["Request Parameters"]

    C --> D["name = Apple"]
    C --> E["price = 5.0"]

    D --> F["Spring MVC Data Binding"]
    E --> F

    F --> G["new Product()"]
    G --> H["setName(Apple)"]
    H --> I["setPrice(5.0)"]

    I --> J["Product object"]

    J --> K["addProduct(Product p, Model model)"]

```

在书中的这个例子里，Spring 使用 no-argument constructor 创建 Product object，再通过 setters 填入数据。

也因此，我们需要确保 Product 能够通过这种方式被创建和赋值。

**这和 Dependency Injection 一样吗？**

你可能会注意到，下面两种情况看起来非常相似。

第一种：

```
public ProductsController(ProductService productService) {
    this.productService = productService;
}
```

第二种：

```
public String addProduct(Product p, Model model) {
    ...
}
```

两者都是 Spring 自动提供 object。

但是它们背后的机制不同。

|                        | Dependency Injection            | Data Binding                 |
| ---------------------- | ------------------------------- | ---------------------------- |
| 例子                   | `ProductService productService` | `Product p`                  |
| Object 来源            | Spring context                  | HTTP request 中的数据        |
| 目的                   | 提供依赖关系                    | 将用户输入转换成 Java object |
| 本例是否为 Spring bean | 是                              | 否                           |
| 本例创建时机           | 默认在 application 启动期间     | 处理对应 request 时          |

这一点很重要。

不要因为看到 Spring 自动提供了一个 object，就认为它一定是通过 `@Autowired` 或 Spring context 得到的。

Spring MVC 也能够根据 HTTP request 创建 object。

------

### **8.2.16 本节完整的 Controller**

现在回过头来看书中的 Listing 8.11，你应该已经能够理解每一行 code 的作用了。

```
@Controller
public class ProductsController {

    private final ProductService productService;

    public ProductsController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/products")
    public String viewProducts(Model model) {

        var products = productService.findAll();

        model.addAttribute("products", products);

        return "products.html";
    }

    @PostMapping("/products")
    public String addProduct(
            @RequestParam String name,
            @RequestParam double price,
            Model model
    ) {

        Product p = new Product();

        p.setName(name);
        p.setPrice(price);

        productService.addProduct(p);

        var products = productService.findAll();

        model.addAttribute("products", products);

        return "products.html";
    }
}
```

这里其实已经综合运用了我们前面多个 Chapter 学习的知识。

| 知识                                        | 来源        |
| ------------------------------------------- | ----------- |
| Spring context                              | Chapter 2   |
| Constructor Injection                       | Chapter 3   |
| `@Service`、`@Controller`                   | Chapter 4   |
| Singleton scope                             | Chapter 5   |
| DispatcherServlet、Spring MVC               | Chapter 7   |
| Thymeleaf、Model、`@RequestParam`           | Section 8.1 |
| `@GetMapping`、`@PostMapping`、Data Binding | Section 8.2 |

你会开始发现，前面花了那么多时间学习 Spring context、DI 和 bean scope，现在终于能够将它们组合起来，实现一个真正可以与用户交互的 web application。

------

### **8.2.17 总结**

这一节最重要的是理解三个问题。

**① Spring 如何知道应该执行哪个 Controller method？**

在本节的例子中，Spring 通过 **HTTP method + Path** 来区分不同的操作。

```
@GetMapping("/products")
```

负责查看商品。

```
@PostMapping("/products")
```

负责添加商品。

**② Browser、Controller 和 View 之间如何传递数据？**

```mermaid

flowchart TD
    A["Browser"] -->|"HTML form"| B["HTTP Request"]

    B -->|"RequestParam or Data Binding"| C["Controller"]

    C -->|"Java method call"| D["Service"]

    D -->|"Product list"| C

    C -->|"model.addAttribute()"| E["Model"]

    E --> F["Thymeleaf Template"]

    F -->|"Generated HTML"| G["HTTP Response"]

    G --> A

```

- Browser → Controller：通过 request parameters。
- Controller → View：通过 Model。
- View → Browser：通过生成的 HTML response。

**③ Spring 如何自动将用户输入转换成 Java object？**

通过 Data Binding，Spring MVC 可以根据 request parameter names 和 Java object 的 property names 自动完成数据匹配及转换。

```
public String addProduct(Product p, Model model)
```

这就是为什么即使我们没有手动执行 `new Product()`，Controller 依然能够获取一个包含用户输入数据的 Product object。

**如果说 8.1 教会我们如何让 server 动态地展示数据，那么 8.2 就进一步教会我们如何让用户参与其中，提交数据、改变数据，并看到更新后的结果。**
