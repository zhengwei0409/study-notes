---
typora-copy-images-to: "../../assets"
---

# 04 Web&框架：持久层框架（MyBatis / MyBatis-Plus）& Spring 核心容器进阶

## 1. Spring Boot 测试环境

### 1.1 依赖引入

Spring Boot 提供了`spring-boot-starter-test` Starter，整合了 JUnit5、Mockito、AssertJ 等测试工具，无需单独引入多个依赖！

```xml
<!-- pom.xml中添加测试依赖 -->
<dependencies>
    <!-- Spring Boot 测试核心依赖 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope> <!-- 仅测试环境生效 -->
    </dependency>
    <!-- 若需测试 Web 接口，需引入 Web 依赖 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
</dependencies>
```

依赖说明：

- `scope=test`：依赖仅在测试代码编译和运行时生效，不打入生产包。
- 核心组件：JUnit5（测试框架）、AssertJ（断言工具）、Spring Test（Spring 整合测试）。

### 1.2 基础测试环境搭建

Spring Boot 默认测试代码放在`src/test/java`下，与主代码包结构一致（如主代码包为`com.example.demo`，测试类包也为`com.example.demo`）。

| 注解              | 作用                                                  |
| ----------------- | ----------------------------------------------------- |
| `@SpringBootTest` | 启动 Spring Boot 上下文，加载完整容器，适用于集成测试 |
| `@Test`           | JUnit5 注解，标记测试方法                             |
| `@Autowired`      | 注入测试所需的 Bean（如 Service、Controller）         |

### 1.3 测试非 Web 层组件

**步骤 1**：编写业务 Service

```java
@Service
public class HelloService {
    public String sayHello(String name) {
        return "Hello, " + name + "!";
    }
}
```

**步骤 2**：编写测试类

```java
import static org.assertj.core.api.Assertions.assertThat;
// 启动 Spring Boot 上下文，加载容器
@SpringBootTest
public class HelloServiceTest {

    // 注入待测试的 Service
    @Autowired
    private HelloService helloService;

    // 测试方法
    @Test
    public void testSayHello() {
        // 执行方法
        String result = helloService.sayHello("Spring Boot");
        // 断言结果是否符合预期
        assertThat(result).isEqualTo("Hello, Spring Boot!");
    }
}
```

**步骤 3**：运行测试

- 直接在 IDEA 中右键点击测试方法 / 类，选择 “Run XXXTest”。

### 1.4 测试 Web 接口

**步骤1：**编写 Controller

```java
// src/main/java/com/example/demo/controller/HelloController.java
package com.example.demo.controller;

@RestController
public class HelloController {

    @Autowired
    private HelloService helloService;

    @GetMapping("/hello/{name}")
    public String hello(@PathVariable String name) {
        return helloService.sayHello(name);
    }
}
```

**步骤2：** 接口测试

```java
// src/test/java/com/example/demo/controller/HelloControllerTest.java
package com.example.demo.controller;
// webEnvironment = RANDOM_PORT：启动随机端口，避免端口冲突
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class HelloControllerTest {

    @Autowired
    private TestRestTemplate restTemplate; // Spring提供的RestTemplate测试工具

    @Test
    public void testHelloApi() {
        // 调用接口
        String result = restTemplate.getForObject("/hello/Test", String.class);
        // 断言结果
        assertThat(result).isEqualTo("Hello, Test!");
    }
}
```

> ### 1. `@SpringBootTest`
>
> ```
> @SpringBootTest(
>     webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT
> )
> ```
>
> `@SpringBootTest` 是 Spring Boot 提供的测试注解。
>
> 主要作用是**启动 Spring Boot ApplicationContext，让测试能够使用真实的 Spring Beans 和配置**。
>
> 其中 `webEnvironment` 控制 Web 测试环境。
>
> | WebEnvironment | 作用                                      |
> | -------------- | ----------------------------------------- |
> | `MOCK`（默认） | 创建模拟 Web 环境，不启动真实 HTTP Server |
> | `RANDOM_PORT`  | 启动真实 Web Server，使用随机可用端口     |
> | `DEFINED_PORT` | 启动真实 Web Server，使用配置的端口       |
> | `NONE`         | 不创建 Web 环境                           |
>
> **为什么使用随机端口？**
>
> 因为如果固定使用 `8080`，而你的电脑已经有其他程序占用了该端口，测试就可能失败。
>
> 使用 `RANDOM_PORT` 可以减少这种端口冲突。
>
> ### 2.  `TestRestTemplate`
>
> ```
> @Autowired
> private TestRestTemplate restTemplate;
> ```
>
> `TestRestTemplate` 是 Spring Boot 提供的 HTTP 测试工具，基于 `RestTemplate`。
>
> 它可以模拟客户端，向 Web Server 发送真实的 HTTP Request。
>
> 例如：
>
> ```
> restTemplate.getForObject("/hello/Test", String.class);
> ```
>
> 这行代码可以拆成三个部分：
>
> | 部分             | 含义                                       |
> | ---------------- | ------------------------------------------ |
> | `getForObject()` | 发送 HTTP GET Request 并获取 Response Body |
> | `"/hello/Test"`  | 请求路径                                   |
> | `String.class`   | 将 Response Body 转换成 `String`           |
>
> 因为使用了 `RANDOM_PORT`，Spring Boot 配置的 `TestRestTemplate` 会自动使用测试服务器的地址和端口。
>
> 假设端口是 `54321`，那么实际发送的请求就是：
>
> ```
> GET http://localhost:54321/hello/Test
> ```
>
> 服务器返回：
>
> ```
> Hello, Test!
> ```
>
> 然后：
>
> ```
> String result = restTemplate.getForObject(
>     "/hello/Test",
>     String.class
> );
> ```
>
> 此时：
>
> ```
> result = "Hello, Test!";
> ```
>
> 注意：`TestRestTemplate` 和 `RestTemplate` 不完全一样。`RestTemplate` **默认把 HTTP 4xx/5xx 当成异常处理；**`TestRestTemplate` **默认允许你把这些错误响应当成正常的测试结果来检查。**
>
> **为什么这样设计？**
>
> 因为测试不仅需要验证成功的情况，也需要验证失败的情况。
>
> 例如测试登录 API：
>
> - 正确密码 → `200 OK`
> - 错误密码 → `401 Unauthorized`
> - 没有权限 → `403 Forbidden`
>
> 对于测试而言，`401` 和 `403` 不一定代表测试失败。只要它们符合预期，测试就应该通过。
>
> ### 3. `@Test`
>
> ```
> @Test
> public void testHelloApi() {
>     // ...
> }
> ```
>
> `@Test` 来自 JUnit 5（`org.junit.jupiter.api.Test`）。
>
> 作用是告诉 JUnit：
>
> **这个方法是一个 Test Method，运行测试时需要执行它。**
>
> 所以你不需要在 `main()` 里面手动调用 `testHelloApi()`。
>
> JUnit 会自动执行。
>
> ### 4. `assertThat()`
>
> ```
> assertThat(result).isEqualTo("Hello, Test!");
> ```
>
> `assertThat()` 来自 AssertJ，是一种 Assertion（断言）工具。
>
> 它用来判断实际结果是否符合预期。
>
> 例如：
>
> ```
> String result = "Hello, Test!";
> 
> assertThat(result).isEqualTo("Hello, Test!");
> ```
>
> **PASS**：实际结果与预期相同
>
> 如果：
>
> ```
> String result = "Hello, John!";
> 
> assertThat(result).isEqualTo("Hello, Test!");
> ```
>
> **FAIL**：实际结果与预期不同
>
> JUnit 会将该测试标记为失败，并显示 Assertion Error。
>
> ![Screenshot 2026-11-22 at 8.02.36 PM](../../assets/screenshot-2026-11-22-at-8-02-36-pm-03116b8aa63e.png)

## 2. MyBatis 介绍与快速入门

### 2.1 介绍

官网：https://mybatis.org/mybatis-3/zh_CN/index.html

![MyBatis logo](../../assets/mybatis-logo-17665432654743-17665432679126-cc7ca07d123a.png)

MyBatis 最初是 Apache 的一个开源项目 iBatis。2010 年 6 月，该项目从 Apache Software Foundation 迁移到 Google Code，随后 iBatis 3.x 正式更名为 MyBatis。它是一个基于 Java 的持久层框架，最大特点是轻量级。相对于 Hibernate 省略了大量不常用的功能，整体轻巧又高效！ 

特性：

- MyBatis 支持定制化 SQL、存储过程以及高级映射
- MyBatis 避免了几乎所有的 JDBC 代码和手动设置参数以及结果集解析操作
- MyBatis 可以使用简单的 XML 或注解实现配置和原始映射；将接口和 Java 的 POJO（Plain Ordinary Java Object，普通的 Java 对象）映射成数据库中的记录
- MyBatis 是一个半自动的 ORM or semi-ORM（Object-Relational Mapping）框架

> ORM 是一种编程技术，用于建立 **Object-Oriented Programming 中的 Object 与 Relational Database 中的数据之间的映射关系**。
>
> ## **1. ORM 的映射关系**
>
> ![Screenshot 2026-11-24 at 10.25.08 PM](../../assets/screenshot-2026-11-24-at-10-25-08-pm-68e5370fa76f.png)
>
> ## **2. 为什么需要 ORM？**
>
> 假设我们需要从 Database 查询一个 User。
>
> **使用原生 JDBC：**
>
> ```
> ResultSet rs = preparedStatement.executeQuery();
> 
> User user = new User();
> 
> if (rs.next()) {
>     user.setId(rs.getInt("id"));
>     user.setName(rs.getString("name"));
>     user.setAge(rs.getInt("age"));
> }
> ```
>
> 需要手动将 Database 中的数据映射到 Java Object。
>
> **使用 MyBatis：**
>
> ```
> User user = userMapper.findById(1);
> ```
>
> MyBatis 会自动将 SQL 查询结果映射到 `User` Object，不需要手动调用 Setter。
>
> ## **3. 常见的 Java ORM Framework**
>
> | Framework    | 特点                                              |
> | ------------ | ------------------------------------------------- |
> | MyBatis      | 手动编写 SQL，自动映射查询结果，通常称为 Semi-ORM |
> | Hibernate    | Full ORM，可以自动生成 SQL 并管理 Object 的持久化 |
> | MyBatis-Plus | 基于 MyBatis，提供通用 CRUD 操作                  |
>
> 简单记住：**ORM 的核心目的就是让 Java Object 与 Database 中的数据相互转换，减少手动处理数据映射的代码。**
>
> **Semi-ORM（半自动 ORM）和 Full ORM（全自动 ORM）的主要区别在于：SQL 是由 Developer 手动编写，还是由 Framework 自动生成，以及 Framework 是否负责管理 Object 的持久化状态。**
>
> ![Screenshot 2026-11-24 at 10.27.49 PM](../../assets/screenshot-2026-11-24-at-10-27-49-pm-d30dfa87e94e.png)

> ## Pojo , JavaBean, Spring Bean
>
> **记住这一句话就可以：**
>
> - **POJO**：普通 Java Object，没有特殊结构要求。
> - **JavaBean**：遵循 JavaBeans 规范的 POJO。
>
> 另外，在学习 Spring 时，你还会遇到 **Spring Bean**。它和 JavaBean 不一样：
>
> - **JavaBean**：强调 Class 是否遵循 JavaBeans 规范。
> - **Spring Bean**：强调 Object 是否由 Spring IoC Container 创建和管理。
>
> ![Screenshot 2026-11-23 at 12.55.35 PM](../../assets/screenshot-2026-11-23-at-12-55-35-pm-dc06d4d1664e.png)

### 2.2 MyBatis 快速入门

#### 2.2.1 创建工程（核心依赖配置）

Spring Boot 整合 MyBatis 的核心是引入 **MySQL 驱动**（连接数据库）、**MyBatis 启动器**（自动配置 MyBatis 核心组件）和 **测试依赖**，通过 Spring Boot 父工程统一管理依赖版本：

```xml
<!-- Spring Boot 官方父工程：简化依赖版本管理，无需手动指定大部分依赖版本 -->
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.3.12</version>
    <relativePath/> <!-- 从 Maven 仓库查找父工程，不依赖本地路径 -->
</parent>

<dependencies>
    <!-- MySQL驱动：实现 Java 程序与 MySQL 数据库的通信 -->
    <dependency>
        <groupId>com.mysql</groupId>
        <artifactId>mysql-connector-j</artifactId>
        <scope>runtime</scope> <!-- 仅运行时生效，编译阶段无需 -->
    </dependency>
    <!-- MyBatis 整合 Spring Boot 启动器：自动配置 SqlSessionFactory、Mapper 扫描等核心组件 -->
    <dependency>
        <groupId>org.mybatis.spring.boot</groupId>
        <artifactId>mybatis-spring-boot-starter</artifactId>
        <version>3.0.4</version>
    </dependency>
    <!-- Spring Boot 测试依赖：用于编写单元测试验证 MyBatis 功能 -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope> <!-- 仅测试环境生效 -->
    </dependency>
</dependencies>
```

#### 2.2.2 配置数据源（连接 MySQL）

数据源是 Java 程序与数据库的 “通信桥梁”，需在`application.properties`中配置 MySQL 连接信息（请根据自己的数据库地址、账号密码调整）：

```properties
# MySQL连接核心配置
# 1. 数据库登录账号（替换为你的MySQL用户名）
spring.datasource.username=atguigu
# 2. 数据库登录密码（替换为你的MySQL密码）
spring.datasource.password=atguigu
# 3. 数据库连接URL：IP+端口+数据库名，附加编码、时区等参数避免乱码/时区错误
spring.datasource.url=jdbc:mysql://192.168.100.100/db_demo_crud?characterEncoding=utf8mb4&useSSL=false&serverTimezone=Asia/Shanghai
# 4. MySQL驱动类（8.x版本必须用com.mysql.cj.jdbc.Driver，5.x用com.mysql.jdbc.Driver）
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

> 关键说明：
>
> - `characterEncoding=utf8mb4`：支持 emoji、特殊中文等字符，比传统 utf8 更全面；
>
> - `serverTimezone=Asia/Shanghai`：解决 MySQL8.x 的时区偏移问题，避免时间查询错误；
>
> - `useSSL=false`：开发环境关闭 SSL 连接，减少不必要的安全校验报错。
>
>   如果连接出现错误不支持utf8mb4可换成utf8; 或去掉characterEncoding=utf8mb4并增加：
>
>   ```
>   spring.datasource.connection-charset=utf8mb4
>   spring.datasource.char-encoding=utf8mb4
>   ```

#### 2.2.3 建模 **Modeling**（物理表 + 实体类）

> **Modeling（建模）** 指的是：**根据现实世界的需求，设计出一个能够表示这些数据及其关系的结构（Model）。**
>
> 在 Database 和 Java 开发中，Modeling 就是决定：
>
> 1. **需要存储什么数据？** 例如 User 的 `id`、`name`、`age`。
> 2. **数据应该如何组织？** 例如创建 `user` Table。
> 3. **数据之间有什么关系？** 例如一个 User 可以拥有多个 Order。
>
> Database Modeling 通常可以分为三个层次：
>
> | 类型                | 作用                           | 例子                                           |
> | ------------------- | ------------------------------ | ---------------------------------------------- |
> | Conceptual Modeling | 确定有哪些 Entity              | User、Order                                    |
> | Logical Modeling    | 确定 Attribute 和 Relationship | User 有 id、name；User 和 Order 是 One-to-Many |
> | Physical Modeling   | 决定实际 Database 如何实现     | `CREATE TABLE`、`VARCHAR`、`PRIMARY KEY`       |
>
> 先在 Database 中创建实际的 Table，然后在 Java 中创建对应的 Entity Class，让程序能够表示和处理这些数据。

##### ① 物理建模（创建数据库 & 表）

先在 MySQL 中执行以下 SQL，创建数据库、数据表并插入测试数据：

```sql
-- 1. 创建数据库（指定UTF8MB4编码，避免中文乱码）
CREATE DATABASE db_demo_crud CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_demo_crud;

-- 2. 创建t_tiger表（老虎信息表，主键自增）
CREATE TABLE t_tiger(
    tiger_id INT AUTO_INCREMENT PRIMARY KEY, -- 老虎ID（主键）
    tiger_name CHAR(100) NOT NULL,          -- 老虎名称（非空）
    tiger_age INT,                          -- 老虎年龄
    tiger_salary DOUBLE                     -- 模拟薪资（测试用）
);

-- 3. 插入测试数据
INSERT INTO t_tiger (tiger_name, tiger_age, tiger_salary)
VALUES ('王虎', 5, 500.00),
       ('李虎', 3, 800.50),
       ('张虎', 7, 200.75),
       ('赵虎', 4, 200.25),
       ('刘虎', 6, 900.00);
```

##### ② 逻辑建模（创建实体类 Tiger）

实体类（Entity/POJO）是数据库表的 “Java 映射”，字段与表字段一一对应，使用 Lombok 的`@Data`注解简化 get/set/toString 等方法编写：

```java
import lombok.Data;

/**
 * 老虎实体类：对应数据库t_tiger表
 * @Data：Lombok注解，自动生成getter、setter、toString、equals/hashCode等方法
 * 核心规则：数据库下划线命名（tiger_id）→ Java驼峰命名（tigerId），MyBatis默认支持该映射
 */
@Data
public class Tiger {
    private Integer tigerId;    // 对应tiger_id（主键）
    private String tigerName;   // 对应tiger_name
    private Integer tigerAge;   // 对应tiger_age
    private Double tigerSalary; // 对应tiger_salary
}
```

#### 2.2.4 创建 MyBatis 核心组件

> ## **传统 DAO 开发方式**
>
> ![Screenshot 2026-11-23 at 11.11.01 AM](../../assets/screenshot-2026-11-23-at-11-11-01-am-4805c1b0f390.png)
>
> 传统方式中，我们需要自己编写 DAO Interface 和 Implementation Class。
>
> 例如：
>
> **① TigerDao.java**
>
> ```
> public interface TigerDao {
>     Tiger findById(Long id);
> }
> ```
>
> **② TigerDaoImpl.java**
>
> ```
> @Repository
> public class TigerDaoImpl implements TigerDao {
> 
>     @Override
>     public Tiger findById(Long id) {
>         // 自己编写 JDBC 代码
>         // 1. 获取 Connection
>         // 2. 创建 PreparedStatement
>         // 3. 执行 SQL
>         // 4. 将 ResultSet 转换成 Tiger
>         return tiger;
>     }
> }
> ```
>
> 这种方式的问题是：我们需要自己处理 JDBC、SQL 执行以及 ResultSet Mapping 等工作。

MyBatis 的核心是`Mapper接口`（定义数据操作方法）+`Mapper配置文件`（编写 SQL 语句），二者通过`namespace`关联，实现 “接口调用 = 执行 SQL” 的解耦设计。

<img src="../../assets/image-20250604092539343-d58c07929105.png" alt="image-20250604092539343" style="zoom: 100%;" />

##### ① Mapper 接口（定义数据操作方法）

Mapper 接口对应三层架构的**DAO 层**，通过`@Mapper`注解让 Spring Boot 识别并创建代理对象，方法名需与 XML 中的 SQL 标签`id`一一对应, 我们只需要定义 Interface，不需要编写 Implementation Class。：

```java
import com.atguigu.mybatis.entity.Tiger;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

/**
 * Tiger数据访问接口（DAO层）
 * @Mapper：标识为 MyBatis 的 Mapper 接口，Spring Boot 自动创建代理实现类 Proxy Object
 */
@Mapper
public interface TigerMapper {
    /**
     * 新增老虎信息
     * @param tiger 新增的老虎对象（包含name/age/salary，无需传id，数据库自增）
     * @return 受影响的行数（新增成功返回1，失败返回0）
     */
    int insertTiger(Tiger tiger);
    /**
     * 根据ID删除老虎信息
     * @param tigerId 老虎ID
     * @return 受影响的行数（删除成功返回1）
     */
    int deleteTigerById(Integer tigerId);
    /**
     * 根据ID更新老虎信息
     * @param tiger 要更新的老虎对象（必须包含tigerId，以及要修改的属性值）
     * @return 受影响的行数（更新成功返回1）
     */
    int updateTigerById(Tiger tiger);
    /**
     * 根据ID查询老虎详情
     * @param tigerId 老虎ID
     * @return 对应的老虎对象（无数据返回null）
     */
    Tiger selectTigerById(Integer tigerId);
    /**
     * 查询所有老虎信息
     * @return 老虎列表（无数据返回空列表，不会返回null）
     */
    List<Tiger> selectTigerList();
}
```

##### ②  Mapper 配置文件（编写 SQL 语句）

Mapper 配置文件存放于`resources/mapper`目录下，通过`namespace`绑定 Mapper 接口全类名 (Fully Qualified Class Name)，每个 SQL 标签对应接口中的一个方法：

<img src="../../assets/image-20250603210215285-5ec401d5c105.png" alt="image-20250603210215285" style="zoom:100%;" />

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE mapper
        PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN"
        "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
<!-- namespace：绑定对应的Mapper接口全类名，实现接口与XML的关联 -->
<mapper namespace="com.atguigu.mybatis.mapper.TigerMapper">

    <!-- 1. 新增老虎：id=接口方法名，parameterType=参数类型（实体类全类名） -->
    <insert id="insertTiger" parameterType="com.atguigu.mybatis.entity.Tiger">
        INSERT INTO t_tiger (tiger_name, tiger_age, tiger_salary)
        VALUES (#{tigerName}, #{tigerAge}, #{tigerSalary})
    </insert>

    <!-- 2. 根据ID删除老虎：#{tigerId}为参数占位符，防止SQL注入 -->
    <delete id="deleteTigerById" parameterType="java.lang.Integer">
        DELETE FROM t_tiger WHERE tiger_id = #{tigerId}
    </delete>

    <!-- 3. 根据ID更新老虎：动态取值实体类的属性 -->
    <update id="updateTigerById" parameterType="com.atguigu.mybatis.entity.Tiger">
        UPDATE t_tiger
        SET tiger_name = #{tigerName},
            tiger_age = #{tigerAge},
            tiger_salary = #{tigerSalary}
        WHERE tiger_id = #{tigerId}
    </update>

    <!-- 4. 根据ID查询老虎：resultType=返回值类型（实体类全类名） -->
    <select id="selectTigerById" parameterType="java.lang.Integer" resultType="com.atguigu.mybatis.entity.Tiger">
        SELECT tiger_id tigerId,
               tiger_name tigerName,
               tiger_age tigerAge,
               tiger_salary tigerSalary
        FROM t_tiger
        WHERE tiger_id = #{tigerId}
    </select>

    <!-- 5. 查询所有老虎：resultType指定每行数据映射的实体类 -->
    <select id="selectTigerList" resultType="com.atguigu.mybatis.entity.Tiger">
        SELECT tiger_id tigerId,
               tiger_name tigerName,
               tiger_age tigerAge,
               tiger_salary tigerSalary
        FROM t_tiger
    </select>
</mapper>
```

> 关键说明：
>
> - `#{属性名}`：参数占位符  Parameter Placeholder（预编译），MyBatis 自动从参数对象中取值, 通过 JDBC `PreparedStatement` ，**防止 SQL 注入**；
> - `resultType`：SQL 查询结果映射的实体类（需写全类名）；
> - SQL 中`AS`别名（如`tiger_id tigerId`）：让数据库下划线字段映射到实体类的驼峰属性。
>
> **MyBatis 利用** `namespace` **+** `id`**，将 Mapper Method 和 SQL Statement 关联起来。**
>
> **使用 SQL 的** `AS`**（Alias，别名），让 Database Column Name 和 Java Entity Property Name 对应起来。**
>
> 因为 Database 和 Java 通常采用不同的命名规范：
>
> - **Database**：使用 `snake_case`，例如 `tiger_id`
> - **Java**：使用 `camelCase`，例如 `tigerId`
>
> MyBatis 默认不会自动把 `tiger_id` 识别成 `tigerId`。
>
> 因此，我们可以使用 SQL `AS`
>
> 这样，MyBatis 就能根据查询结果中的 Column Label 匹配 Java Property。
>
> 你也可以在 `application.yml` 中启用自动 Underscore-to-Camel-Case Mapping
>
> 注意： `parameterType` **在 MyBatis 中是 Optional（可选）的，不是 Required（必需）的。**
>
> MyBatis 通常可以根据实际传入的 Parameter 确定其 Java Type，并选择合适的 `TypeHandler`，所以不一定需要我们在 XML 中明确指定。

#### 2.2.5 配置 Mapper 配置文件位置

Spring Boot 默认无法自动识别`resources/mapper`下的 XML 文件，需在`application.properties`中显式指定路径：

```properties
# MyBatis配置：指定Mapper XML文件的存储路径
mybatis.mapper-locations=classpath:/mapper/*Mapper.xml
# 可选优化：开启驼峰命名自动映射（tiger_id → tigerId），可省略SQL中的AS别名
mybatis.configuration.map-underscore-to-camel-case=true
```

> `classpath:/mapper/*Mapper.xml`：匹配`resources/mapper`目录下所有以`Mapper.xml`结尾的文件，批量加载所有 Mapper 配置。

> 假设你在 `TigerServiceImpl` 中编写：
>
> ```
> @Service
> public class TigerServiceImpl implements TigerService {
> 
>     private final TigerMapper tigerMapper;
> 
>     public TigerServiceImpl(TigerMapper tigerMapper) {
>         this.tigerMapper = tigerMapper;
>     }
> 
>     public Tiger getTiger(Long id) {
>         return tigerMapper.findById(id);
>     }
> }
> ```
>
> 执行 `tigerMapper.findById(1L)` 时：
>
> 1. Spring 注入 MyBatis 创建的 Mapper Proxy Object。
> 2. 你调用 `findById(1L)`。
> 3. Proxy 拦截这个 Method Call。
> 4. MyBatis 根据 Mapper Interface 和 Method 找到对应的 SQL Statement。
> 5. MyBatis 通过 JDBC 执行 SQL。
> 6. MyBatis 将 ResultSet 映射成 `Tiger` Object。
> 7. 返回结果给 Service。
>
> 整个过程不需要自己编写 `TigerMapperImpl`。

#### 2.2.6 编写测试用例（验证功能）

通过 Spring Boot 单元测试注入`TigerMapper`，调用方法验证 CRUD 功能（`@SpringBootTest`会启动 Spring 容器，加载所有 Bean）：

```java
/**
 * MyBatis单元测试类
 * @SpringBootTest：启动 Spring 容器，自动扫描并注入 TigerMapper 代理对象
 */
@SpringBootTest
public class MyBatisTest {

    // 注入 TigerMapper（Spring Boot 自动创建的 MyBatis 代理对象）
    @Resource
    private TigerMapper tigerMapper;

    /**
     * 测试查询所有老虎信息
     */
    @Test
    public void testSelectTigerList() {
        // 调用Mapper方法执行SQL，查询所有老虎
        List<Tiger> tigerList = tigerMapper.selectTigerList();
        // 遍历输出结果
        for (Tiger tiger : tigerList) {
            System.out.println("老虎信息：" + tiger);
        }
    }
    /**
     * 可选：测试新增老虎（验证insert方法）
     */
    @Test
    public void testInsertTiger() {
        Tiger tiger = new Tiger();
        tiger.setTigerName("陈虎");
        tiger.setTigerAge(8);
        tiger.setTigerSalary(1000.0);
        // 调用新增方法，返回受影响行数
        int rows = tigerMapper.insertTiger(tiger);
        System.out.println("新增老虎受影响行数：" + rows); // 新增成功返回1
    }
}
```

**测试结果示例**：

```plaintext
老虎信息：Tiger(tigerId=1, tigerName=王虎, tigerAge=5, tigerSalary=500.0)
老虎信息：Tiger(tigerId=2, tigerName=李虎, tigerAge=3, tigerSalary=800.5)
老虎信息：Tiger(tigerId=3, tigerName=张虎, tigerAge=7, tigerSalary=200.75)
老虎信息：Tiger(tigerId=4, tigerName=赵虎, tigerAge=4, tigerSalary=200.25)
老虎信息：Tiger(tigerId=5, tigerName=刘虎, tigerAge=6, tigerSalary=900.0)
```

**核心总结**

1. Spring Boot 整合 MyBatis 核心流程：引入依赖 → 配置数据源 → 定义实体类 → 编写 Mapper 接口 + XML → 配置 XML 路径 → 单元测试；
2. MyBatis 核心匹配规则：Mapper 接口方法名 = XML SQL 标签`id`，接口全类名 = XML`namespace`；
3. 关键注解 / 配置：
   - `@Mapper`：让 Spring 识别 Mapper 接口并创建代理对象；
   - `mybatis.mapper-locations`：指定 XML 文件位置，缺一不可；
   - `map-underscore-to-camel-case`：开启驼峰自动映射，简化 SQL 编写；
4. 防坑要点：
   - MySQL8.x 必须用`com.mysql.cj.jdbc.Driver`，并配置时区`serverTimezone=Asia/Shanghai`；
   - SQL 表名需与实际一致（如`t_tiger`，而非`tiger`）；
   - 优先使用`#{}`占位符，避免`${}`导致 SQL 注入风险。

#### 2.2.7 打印执行日志

**如何在 Spring Boot 中配置 Logging，让 MyBatis 在执行 SQL 时，把实际执行的 SQL Statement 打印到 Console（控制台）中**

##### 2.2.7.1 需求

将来在项目中，SQL 语句往往是很多片段根据条件拼接到一起，所以 MyBatis 最终执行的 SQL 语句必须打印出来给我们看到！为此需要让 MyBatis 打印日志。

##### 2.2.7.2 配置

指定 Mapper 接口所在的包为打印日志的范围：

![image-20250604111251368](../../assets/image-20250604111251368-403d856426cc.png)

```properties
logging.level.com.atguigu.mybatis.mapper=debug
```

![image-20250603213438837](../../assets/image-20250603213438837-1b069136eaa8.png)

> ## 1. What is a Logger?
>
> **Logger 是一个用于记录程序运行信息的 Object。**
>
> 例如，你可以使用 Logger 输出：
>
> - Application 启动成功的信息。
> - Debugging 信息。
> - Warning 信息。
> - Error 信息。
> - MyBatis 执行的 SQL Statement。
>
> ### **Logger 从哪里来？**
>
> 在常见的 Java 项目中，我们使用 **SLF4J** 提供的 `Logger` Interface：
>
> ```
> import org.slf4j.Logger;
> import org.slf4j.LoggerFactory;
> ```
>
> 然后通过 `LoggerFactory` 获取 Logger：
>
> ```
> private static final Logger logger =
>         LoggerFactory.getLogger(UserService.class);
> ```
>
> 这里：
>
> - `Logger`：SLF4J 提供的 Interface。
> - `LoggerFactory`：用于获取 Logger 的 Factory Class。
> - `getLogger(UserService.class)`：获取一个名称对应 `UserService` Fully Qualified Class Name 的 Logger, 也就是说，我们向 `LoggerFactory` 请求一个名称为：`com.example.service.UserService` 的 Logger。
>
> Logger 的实际工作由底层 Logging Implementation（例如 Logback）完成。
>
> ### **Logger 有哪些常用 Methods？**
>
> | Method                    | 用途                      |
> | ------------------------- | ------------------------- |
> | `logger.trace()`          | 输出最详细的调试信息      |
> | `logger.debug()`          | 输出 Debugging 信息       |
> | `logger.info()`           | 输出一般运行信息          |
> | `logger.warn()`           | 输出 Warning              |
> | `logger.error()`          | 输出 Error                |
> | `logger.isDebugEnabled()` | 检查 DEBUG Level 是否启用 |
> | `logger.getName()`        | 返回 Logger Name          |
>
> 例如：
>
> ```
> @Service
> public class UserService {
> 
>     private static final Logger logger =
>         LoggerFactory.getLogger(UserService.class);
> 
>     public void createUser(String username) {
> 
>         logger.info("Creating user: {}", username);
> 
>         logger.debug("Checking user details");
> 
>         try {
>             // Business logic
>         } catch (Exception e) {
>             logger.error("Failed to create user", e);
>         }
>     }
> }
> ```
>
> 这里 `{}` 是 SLF4J 的 Parameter Placeholder。
>
> ## **2. What is a Logging Framework?**
>
> **Logging Framework 是负责处理 Log Message 的 Library。**
>
> 它可以控制：
>
> - 哪些 Log Message 需要显示。
> - Log Message 输出到 Console 还是 File。
> - Log Message 的格式。
> - 不同 Logger 的 Logging Level。
>
> ### **Logging Framework 是 Spring Boot 提供的吗？**
>
> **不是。Spring Boot 并没有自己重新开发一个完整的 Logging Framework，而是整合现有的 Logging Libraries。**
>
> 常见的组合是：
>
> | Component   | 作用                                       |
> | ----------- | ------------------------------------------ |
> | SLF4J       | Logging Facade，提供统一的 Logging API     |
> | Logback     | Logging Framework，负责实际处理和输出 Logs |
> | Spring Boot | 自动配置和管理 Logging System              |
> | MyBatis     | 使用 Logging System 输出 SQL Logs          |
>
> 在常见的 Spring Boot 项目中，`spring-boot-starter-logging` 会提供 SLF4J 和 Logback 等依赖。
>
> ![Screenshot 2026-11-23 at 1.52.45 PM](../../assets/screenshot-2026-11-23-at-1-52-45-pm-b2711223d2de.png)
>
> MyBatis 本身也有 Logging Abstraction，可以适配不同的 Logging Implementation，并不只能使用 SLF4J。
>
> ## **3. What is a Logger Name?**
>
> **Logger Name 是用于标识一个 Logger 的 String。**
>
> 例如：
>
> ```
> Logger logger = LoggerFactory.getLogger(UserService.class);
> ```
>
> 假设这个 Class 位于：
>
> ```
> package com.example.service;
> ```
>
> 那么 Logger Name 就是：
>
> ```
> com.example.service.UserService
> ```
>
> 我们也可以直接指定 Name：
>
> ```
> Logger logger = LoggerFactory.getLogger("my.custom.logger");
> ```
>
> 这里的 Logger Name 就是 `my.custom.logger`。
>
> **Logger Name 不一定是 Java Package Name，但开发时通常使用 Fully Qualified Class Name。**
>
> ### **MyBatis 中的 Logger Name**
>
> **MyBatis 为每个 SQL Statement 使用对应的 Logger。**
>
> 假设：
>
> ```
> package com.atguigu.mybatis.mapper;
> 
> @Mapper
> public interface TigerMapper {
>     Tiger findById(Long id);
>     List<Tiger> findAll();
> }
> ```
>
> MyBatis 通常会使用以下 SQL Statement Logger Names：
>
> ```
> com.atguigu.mybatis.mapper.TigerMapper.findById
> com.atguigu.mybatis.mapper.TigerMapper.findAll
> ```
>
> MyBatis 会使用这些 Logger 来输出对应 SQL Statement 的执行信息，你不需要在 `TigerMapper` 中手动声明 Logger。
>
> ## **4. What is Logger Hierarchy?**
>
> **Logger Hierarchy 是根据 Logger Name 的** `.` **建立的父子层级关系。**
>
> 例如：
>
> ```
> root
> │
> └── com
>     └── atguigu
>         └── mybatis
>             └── mapper
>                 ├── TigerMapper
>                 │   ├── findById
>                 │   └── findAll
>                 │
>                 └── UserMapper
>                     └── findById
> ```
>
> 如果一个 Logger 没有明确配置 Level，就会继承最近的已配置 Level 的父 Logger。
>
> 例如：
>
> ```
> logging.level.root=info
> logging.level.com.atguigu.mybatis.mapper.TigerMapper=debug
> ```
>
> 那么：
>
> | Logger               | Effective Level |
> | -------------------- | --------------- |
> | TigerMapper          | DEBUG           |
> | TigerMapper.findById | DEBUG           |
> | TigerMapper.findAll  | DEBUG           |
> | UserMapper           | INFO            |
> | UserMapper.findById  | INFO            |
>
> 注意：`TigerMapper` 和 `UserMapper` 是 Sibling Loggers，互相不会继承 Logging Level。
>
> ## **5. Why doesn't MyBatis print SQL Logs by default?**
>
> 这是最重要的部分。
>
> **因为 MyBatis 的 SQL Statement Logs 通常使用** `DEBUG` **Level，而 Spring Boot 默认 Root Logging Level 通常是** `INFO`**。** 
>
> Logging Levels 从低到高：
>
> | Level | 显示哪些 Log                    |
> | ----- | ------------------------------- |
> | TRACE | TRACE、DEBUG、INFO、WARN、ERROR |
> | DEBUG | DEBUG、INFO、WARN、ERROR        |
> | INFO  | INFO、WARN、ERROR               |
> | WARN  | WARN、ERROR                     |
> | ERROR | ERROR                           |
>
> 假设 MyBatis 执行：
>
> ```
> tigerMapper.findById(1L);
> ```
>
> MyBatis 产生 DEBUG Log：
>
> ```
> ==> Preparing: SELECT * FROM tiger WHERE id = ?
> ==> Parameters: 1(Long)
> ```
>
> 如果 Effective Logging Level 是 `INFO`，这些 DEBUG Logs 就会被过滤，不会输出到 Console。
>
> ### **如何启用 SQL Logs？**
>
> 在 `application.properties` 中设置：
>
> ```
> logging.level.com.atguigu.mybatis.mapper=debug
> ```
>
> 此时该 Logger Hierarchy 下的 Mapper Methods 就可以显示 DEBUG SQL Logs（假设使用 Spring Boot 集成的 Logging System）。
>
> 如果你想看更加详细的 ResultSet Logs，可以使用：
>
> ```
> logging.level.com.atguigu.mybatis.mapper=trace
> ```
>
> MyBatis 官方文档说明：SQL Statement 使用 `DEBUG`，而 Result Details 使用 `TRACE`。
>
> ## **6. 最终总结**
>
> **完整理解整个过程：**
>
> 1. MyBatis 执行 SQL，产生 `DEBUG` Log Message。
> 2. MyBatis 根据 SQL Statement 对应的 Logger Name 输出 Log。
> 3. Logging System 查找该 Logger 的 Effective Logging Level。
> 4. 如果允许 `DEBUG`，Logback 就会将 Message 输出到配置的目的地，例如 Console。
> 5. 如果 Level 是 `INFO`，这条 `DEBUG` Message 就不会显示。
>
> 所以在 Spring Boot + MyBatis 中，最常用的配置就是：
>
> ```
> logging.level.com.atguigu.mybatis.mapper=debug
> ```
>
> 这样就能在开发时方便地查看 MyBatis 执行的 SQL。

#### 2.2.8 HelloWorld解析

![image-20250603213904033](../../assets/image-20250603213904033-7d22cf9ed097.png)

**MyBatis 如何通过 Dynamic Proxy（动态代理）自动实现 Mapper Interface，并将 Mapper Method 与 XML 中的 SQL Statement 关联起来?**

| 图片位置 | 内容                       | 作用                                 |
| -------- | -------------------------- | ------------------------------------ |
| 左边     | `tigerMapper = {$Proxy56}` | MyBatis 创建的 Dynamic Proxy Object  |
| 中间     | `TigerMapper` Interface    | 定义数据库操作 Methods               |
| 右边     | `TigerMapper.xml`          | 提供每个 Method 对应的 SQL Statement |

## 3. MyBatis 核心传入参数与返回数据

### 3.1 向 SQL 传参

**#{}**

MyBatis 会将 SQL 语句中的 #{} 转换为问号占位符 (使用 JDBC `PreparedStatement` 的 `?` Placeholder，安全地绑定 Parameter)

![image-20250604112753366](../../assets/image-20250604112753366-94ab31fed34c.png)



**${}**

${} 形式传参，底层 MyBatis 做的是字符串拼接操作, 可能造成 SQL Injection

![image-20250604113759993](../../assets/image-20250604113759993-e1f111376d2f.png)



**对比：**

通常不会采用${}的方式传值

一个特定的适用场景是：通过 Java 程序动态生成数据库表，表名部分需要 Java 程序通过参数传入；而 JDBC 对于表名部分是不能使用问号占位符的，此时只能使用 ${}

> ## **为什么动态 Table Name 必须使用** `${}`**？**
>
> 假设你想根据 Java 参数查询不同的 Table。
>
> 例如 Database 有：
>
> ```
> Database
> ├── user_2024
> ├── user_2025
> └── user_2026
> ```
>
> 你希望 Java 程序能够动态选择 Table：
>
> ```
> List<User> findAll(String tableName);
> ```
>
> ### **使用** `#{}`**（错误）**
>
> ```
> <select id="findAll" resultType="User">
>     SELECT * FROM #{tableName}
> </select>
> ```
>
> 假设传入：
>
> ```
> userMapper.findAll("user_2026");
> ```
>
> MyBatis 会生成：
>
> ```
> SELECT * FROM ?
> ```
>
> 但 JDBC 的 `?` 只能用于绑定 **Value**，不能用于替换 Table Name、Column Name 等 SQL Identifier。
>
> 所以这条 SQL 无法正常执行。

结论：实际开发中，能用 #{} 实现的，肯定不用 ${}

### 3.2 MyBatis 数据输入

#### 3.2.1 MyBatis 总体机制概括

<img src="../../assets/img005-176585643979118-85d36e9031bf.png" alt="./images" style="zoom: 50%;" />



#### 3.2.2 概念说明

这里数据输入具体是指上层方法（例如 Service 方法）调用 Mapper 接口时，数据传入的形式。

- 简单类型：只包含一个值的数据类型
  - 基本数据类型：int、byte、short、double、……
  - 基本数据类型的包装类型：Integer、Character、Double、……
  - 字符串类型：String
- 复杂类型：包含多个值的数据类型
  - 实体类类型：Employee、Department、……
  - 集合类型：List、Set、Map、……
  - 数组类型：int[]、String[]、……
  - 复合类型：List&lt;Employee&gt;、实体类中包含集合……

#### 3.2.3 单个简单类型参数

```sql
-- 创建t_emp表
CREATE TABLE t_emp(
    emp_id INT AUTO_INCREMENT PRIMARY KEY, 
    emp_name CHAR(100) NOT NULL,
    emp_salary DOUBLE 
);

-- 插入测试数据
INSERT INTO t_emp (emp_name,  emp_salary)
VALUES ('张三',500.00),
       ('李四', 800.50),
       ('王五', 200.75);
```

```java
@Data
public class Employee {
    private Long empId;
    private String empName;
    private Double empSalary;
}
```

```java
@Mapper
public interface EmployeeMapper {

}
```

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE mapper
        PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN"
        "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
<mapper namespace="com.atguigu.mybatisproject.mapper.TigerMapper">
</mapper>
```

① Mapper接口中抽象方法的声明

```java
Employee selectEmployee(Integer empId);
```

② SQL语句

```xml
<select id="selectEmployee" resultType="com.atguigu.mybatis.entity.Employee">
    select emp_id empId,emp_name empName,emp_salary empSalary from t_emp where emp_id=#{empId}
</select>
```

#### 3.2.4 实体类类型参数

① Mapper接口中抽象方法的声明

```java
int insertEmployee(Employee employee);
```

② SQL语句

```xml
<insert id="insertEmployee">
    insert into t_emp(emp_name,emp_salary) values(#{empName},#{empSalary})
</insert>
```

③ 对应关系

<img src="../../assets/img006-176585643980419-81c9c69b1709.png" alt="./images" style="zoom:800%;" />

④ 结论

MyBatis 会根据 #{} 中传入的数据，加工成 getXxx() 方法，通过反射在实体类对象中调用这个方法，从而获取到对应的数据，填充到 #{} 这个位置。

#### 3.2.5 零散的简单类型数据

> ## **1. 为什么需要** `@Param`**？**
>
> 假设你有一个 Mapper interface：
>
> ```
> public interface UserMapper {
>     User findUser(Integer id, String name);
> }
> ```
>
> 对应的 Mapper XML：
>
> ```
> <select id="findUser" resultType="User">
>     SELECT * FROM user
>     WHERE id = #{id} AND name = #{name}
> </select>
> ```
>
> 这里有一个问题：
>
> **MyBatis 怎么知道** `#{id}` **对应 Java 的** `id` **参数，而** `#{name}` **对应** `name` **参数？**
>
> 传统做法是使用 `@Param`：
>
> ```
> public interface UserMapper {
>     User findUser(
>         @Param("id") Integer id,
>         @Param("name") String name
>     );
> }
> ```
>
> 这样 MyBatis 就能明确知道：
>
> - `#{id}` → `@Param("id")` → `Integer id`
> - `#{name}` → `@Param("name")` → `String name`
>
> ## **2. 为什么新版 MyBatis 可以省略** `@Param`**？**
>
> 从 MyBatis 3.4.1 开始，MyBatis 支持通过 Java Reflection 获取方法参数的真实名称。
>
> 例如：
>
> ```
> User findUser(Integer id, String name);
> ```
>
> MyBatis 可以利用 Reflection 获取：
>
> ```
> Parameter 1 → id
> Parameter 2 → name
> ```
>
> 因此，可以直接在 XML 使用：
>
> ```
> WHERE id = #{id} AND name = #{name}
> ```
>
> 不再需要 `@Param`。
>
> **但是有一个重要前提：Java 编译时需要启用** `-parameters`**。**
>
> ## **3. 什么是** `-parameters`**？**
>
> `-parameters` 是 Java Compiler (`javac`) 的一个编译选项。
>
> 默认情况下，Java 编译后的 `.class` 文件不一定保留方法参数的真实名称。
>
> 例如：
>
> ```
> public void hello(String username, Integer age)
> ```
>
> ![Screenshot 2026-11-23 at 2.49.51 PM](../../assets/screenshot-2026-11-23-at-2-49-51-pm-eee04139cd20.png)
>
> 如果使用 Maven，可以在 `pom.xml` 配置：
>
> ```
> <properties>
>     <maven.compiler.parameters>true</maven.compiler.parameters>
> </properties>
> ```
>
> 部分 Spring Boot 项目已经通过父 POM 或 build 配置启用了这个选项，不一定需要手动添加。
>
> ## **4. 什么时候可以省略** `@Param`**？**
>
> | 情况                                | 是否可以省略      |
> | ----------------------------------- | ----------------- |
> | 单个简单类型参数，例如 `Integer id` | 可以              |
> | 多个参数，启用了 `-parameters`      | 可以              |
> | 多个参数，未启用 `-parameters`      | 建议使用 `@Param` |
> | 想让 XML 参数名与 Java 参数名不同   | 使用 `@Param`     |
> | 多个参数，希望明确绑定关系          | 建议使用 `@Param` |

> MyBatis 从 3.4.1 版本开始支持通过反射获取方法参数名，从而允许在使用 Java 8 及以上版本编译时，省略 @Param 注解
>
> 这一特性依赖于 Java 8 的 `-parameters` 编译选项，该选项会将方法参数名保存在字节码中，使得 MyBatis 能够直接获取参数名
>
> 当前版本：3.5.17
> 只要保证接口中参数名和#{}中指定的名称一致，可以省略@Param注解
>
> 注意：这里我们说的版本，是 MyBatis 核心包的版本，而不是 mybatis-spring-boot-starter 的版本

![image-20250917102946354](../../assets/image-20250917102946354-afa9cd622ca2.png)

① Mapper接口中抽象方法的声明

```java
int updateEmployee(@Param("empId") Integer empId,@Param("empSalary") Double empSalary);
```

② SQL语句

```xml
<update id="updateEmployee">
    update t_emp set emp_salary=#{empSalary} where emp_id=#{empId}
</update>
```

③ 对应关系

<img src="../../assets/img007-176585643980420-c80b422fffd6.png" alt="./images" style="zoom:67%;" />

#### 3.2.6 Map类型参数

① Mapper接口中抽象方法的声明

```java
int updateEmployeeByMap(Map<String, Object> paramMap);
```

② SQL语句

```xml
<update id="updateEmployeeByMap">
   update t_emp set emp_salary=#{empSalaryKey} where emp_id=#{empIdKey}
</update>
```

③ JUnit 测试

```java
@Test
public void testUpdateEmpNameByMap() {
    
    Map<String, Object> paramMap = new HashMap<>();
    
    paramMap.put("empSalaryKey", 999.99);
    paramMap.put("empIdKey", 5);
    
    int result = mapper.updateEmployeeByMap(paramMap);
    
    System.out.println("result = " + result);
}
```

④ 对应关系

#{}中写Map中的key

⑤ 使用场景

有很多零散的参数需要传递，但是没有对应的实体类类型可以使用。使用 @Param 注解一个一个传入又太麻烦了，所以都封装到 Map 中。

### 3.3 MyBatis 数据输出

数据输出总体上有两种情况：

- 情况一：**增删改操作返回的受影响行数：直接使用 int 或 long 类型接收即可**
- 情况二：查询操作的查询结果，多样化，需要显示进行指定输出类型

#### 3.3.1 返回单个简单类型数据

① Mapper接口中的抽象方法

```java
int selectEmpCount();
```

② SQL语句

```xml
<select id="selectEmpCount" resultType="int">
    select count(*) from t_emp
</select>
```

③ JUnit 测试

```java
@Test
public void testEmpCount() {
    int count = employeeMapper.selectEmpCount();
    System.out.println("count = " + count);
}
```

MyBatis 内部给常用的数据类型设定了很多别名。
以 int 类型为例，可以写的名称有：int、integer、Integer、java.lang.Integer、Int、INT、INTEGER 等等。

#### 3.3.2 返回实体类对象

① Mapper接口的抽象方法

```java
Employee selectEmployee(Integer empId);
```

② SQL语句

```xml
<!-- 编写具体的SQL语句，使用id属性唯一的标记一条SQL语句 -->
<!-- resultType属性：指定封装查询结果的Java实体类的全类名 -->
<select id="selectEmployee" resultType="com.atguigu.mybatis.entity.Employee">
    <!-- MyBatis 负责把 SQL 语句中的 #{} 部分替换成“?”占位符 -->
    <!-- 给每一个字段设置一个别名，让别名和Java实体类中属性名一致 -->
    select emp_id empId,emp_name empName,emp_salary empSalary from t_emp where emp_id=#{empId}
</select>
```

通过给数据库表字段加别名，让查询结果的每一列都和Java实体类中属性对应起来。

#### 3.3.3 返回Map类型

适用于SQL查询返回的各个字段综合起来并不和任何一个现有的实体类对应，没法封装到实体类对象中。<span style="color:red;font-weight:bold;">能够封装成实体类类型的，就不使用Map类型</span>。

此时需要注意，一个 Map 只能封装查询结果的一行，如果 Mapper 方法返回的是一个 Map，对于返回多条查询结果的场景，MyBatis 会抛出异常：

> org.apache.ibatis.exceptions.TooManyResultsException: Expected one result (or null) to be returned by selectOne(), but found: 2

如果需要把多行查询结果都用Map形式封装，那么就：List<Map<String,Object>>

① Mapper接口的抽象方法

```java
Map<String,Object> selectEmpNameAndMaxSalary();
```

② SQL语句

```xml
<!-- Map<String,Object> selectEmpNameAndMaxSalary(); -->
<!-- 返回工资最高的员工的姓名和他的工资 -->
<select id="selectEmpNameAndMaxSalary" resultType="map">
        SELECT
            emp_name 员工姓名,
            emp_salary 员工工资
        FROM t_emp WHERE emp_salary=(SELECT MAX(emp_salary) FROM t_emp)
</select>
```

> 在 MyBatis 中，当你使用 `resultType="map"` 时：
>
> - **Key**：SQL 查询结果的 Column Name 或 Column Alias。
> - **Value**：对应 Column 的实际数据。
>
> 注意： 
>
> ```
> SELECT
>     emp_name 员工姓名,
>     emp_salary 员工工资
> FROM t_emp
> WHERE emp_salary = MAX(emp_salary);
> ```
>
> 在 MySQL 中会报错：
>
> ```
> ERROR 1111 (HY000): Invalid use of group function
> ```
>
> 因为 `WHERE` 是在 Aggregation 之前执行的，因此不能直接使用当前查询中的 `MAX()`、`MIN()`、`SUM()`、`AVG()`、`COUNT()`。
>
> SQL Logical Execution Order 如下：
>
> | 顺序  | Clause / Operation | 作用                                                         |
> | ----- | ------------------ | ------------------------------------------------------------ |
> | 1     | `FROM` / `JOIN`    | 获取数据                                                     |
> | 2     | `WHERE`            | 过滤 individual rows                                         |
> | 3     | `GROUP BY`         | 对数据进行分组                                               |
> | **4** | **Aggregation**    | **计算** `MAX()`**、**`MIN()`**、**`SUM()`**、**`AVG()`**、**`COUNT()` |
> | 5     | `HAVING`           | 过滤分组后的结果                                             |
> | 6     | `SELECT`           | 选择返回的数据                                               |
> | 7     | `DISTINCT`         | 去除重复数据                                                 |
> | 8     | `ORDER BY`         | 排序                                                         |
> | 9     | `LIMIT`            | 限制返回数量                                                 |
>
> **SQL 的书写顺序（Syntax Order）不等于 Logical Execution Order**以下两种写法是等价的：
>
> ```
> SELECT DISTINCT(salary) FROM employee;
> SELECT DISTINCT salary FROM employee;
> ```
>
> 推荐第二种写法，因为第一种容易让人误以为 `DISTINCT()` 是一个 Function。

③ JUnit 测试

```java
@Test
public void testQueryEmpNameAndSalary() {
    Map<String, Object> resultMap = employeeMapper.selectEmpNameAndMaxSalary();

    Set<Map.Entry<String, Object>> entrySet = resultMap.entrySet();

    for (Map.Entry<String, Object> entry : entrySet) {
        String key = entry.getKey();
        Object value = entry.getValue();
        System.out.println(key + "=" + value);
    }
}
```

#### 3.3.4 返回List类型

查询结果返回多个实体类对象，希望把多个实体类对象放在List集合中返回。此时不需要任何特殊处理，在resultType属性中还是设置实体类类型即可。

① Mapper接口中抽象方法

```java
List<Employee> selectAll();
```

② SQL语句

```xml
<select id="selectAll" resultType="com.atguigu.mybatis.entity.Employee">
    select emp_id empId,emp_name empName,emp_salary empSalary
    from t_emp
</select>
```

③ JUnit 测试

```java
@Test
public void testSelectAll() {
    List<Employee> employeeList = employeeMapper.selectAll();
    for (Employee employee : employeeList) {
        System.out.println("employee = " + employee);
    }
}
```

#### 3.3.5 返回自增主键 **Return Auto-Increment Primary Key**

> | 属性                      | 作用                                                      |
> | ------------------------- | --------------------------------------------------------- |
> | `useGeneratedKeys="true"` | 告诉 MyBatis 使用 JDBC 获取数据库生成的 Key               |
> | `keyProperty="empId"`     | 告诉 MyBatis 将获取的 Key 保存到 Java 对象的 `empId` 属性 |
>
> ![Screenshot 2026-11-23 at 4.01.15 PM](../../assets/screenshot-2026-11-23-at-4-01-15-pm-db577ca13105.png)
>
> 在 MyBatis 中，执行普通的 `INSERT` 或 `UPDATE`，**默认不会修改你传入的 Java 对象**。
>
> 只有在配置了 `useGeneratedKeys` 和 `keyProperty` 等回填机制时，MyBatis 才会主动将生成的值写回对象。

① Mapper接口中的抽象方法

```java
int insertEmployee(Employee employee);
```

② 在Mapper配置文件中设置方式

```xml
<!-- useGeneratedKeys属性字面意思就是“使用生成的主键” -->
<!-- keyProperty属性可以指定主键在实体类对象中对应的属性名，MyBatis 会将拿到的主键值存入这个属性 -->
<insert id="insertEmployee" useGeneratedKeys="true" keyProperty="empId">
    insert into t_emp(emp_name,emp_salary)
    values(#{empName},#{empSalary})
</insert>
```

JUnit 测试

```java
@Test
public void testSaveEmp() {
    Employee employee = new Employee(); 
    employee.setEmpName("john");
    employee.setEmpSalary(666.66);
    employeeMapper.insertEmployee(employee);
    System.out.println("employee.getEmpId() = " + employee.getEmpId());
}
```

③ 注意

MyBatis 是将自增主键的值设置到实体类对象中，而<span style="color:blue;font-weight:bold;">不是以 Mapper 接口方法返回值</span>的形式返回。

④ 不支持自增主键的数据库（Outdated）

而对于不支持自增型主键的数据库（例如 Oracle），则可以使用 selectKey 子元素：selectKey  元素将会首先运行，id  会被设置，然后插入语句会被调用

```xml
<insert id="insertEmployee" 
		parameterType="com.atguigu.mybatis.beans.Employee"  
			databaseId="oracle">
		<selectKey order="BEFORE" keyProperty="id" resultType="integer">
			select employee_seq.nextval from dual 
		</selectKey>
		insert into orcl_employee(id,last_name,email,gender) values(#{id},#{lastName},#{email},#{gender})
</insert>
```

或者是

```xml
<insert id="insertEmployee" 
		parameterType="com.atguigu.mybatis.beans.Employee"  
			databaseId="oracle">
		<selectKey order="AFTER" keyProperty="id" resultType="integer">
			select employee_seq.currval from dual 
		</selectKey>	
	insert into orcl_employee(id,last_name,email,gender) values(employee_seq.nextval,#{lastName},#{email},#{gender})
</insert>
```

> ## **1. Database Object**
>
> **Database Object** 是 Database 中具有特定用途的命名结构，用于存储、查询、管理或处理数据。
>
> 这里的 Object 与 Java OOP 中的 Object 不是同一个概念。
>
> | Database Object  | 作用                           |
> | ---------------- | ------------------------------ |
> | Table            | 存储数据                       |
> | View             | 基于 Query 提供虚拟 Table      |
> | Index            | 提高查询效率                   |
> | Sequence         | 生成一系列数值                 |
> | Trigger          | 指定事件发生时自动执行程序     |
> | Stored Procedure | 封装可重复调用的 Database 操作 |
> | Function         | 执行特定逻辑并返回结果         |
>
> 本节主要涉及 `Table`、`Sequence` 和 `Trigger`。
>
> ## **2. Primary Key 与 Auto Increment**
>
> Primary Key 和 Auto Increment 是两个独立的概念。
>
> | 概念           | 作用                                |
> | -------------- | ----------------------------------- |
> | Primary Key    | 唯一标识一条 Row，不允许重复或 NULL |
> | Auto Increment | 自动生成递增的数值                  |
>
> 例如，在 MySQL 中：
>
> ```
> CREATE TABLE employee (
>     id INT AUTO_INCREMENT PRIMARY KEY,
>     name VARCHAR(100)
> );
> ```
>
> 执行：
>
> ```
> INSERT INTO employee(name) VALUES ('John');
> INSERT INTO employee(name) VALUES ('Tom');
> ```
>
> Database 会自动生成 ID：
>
> | id   | name |
> | ---- | ---- |
> | 1    | John |
> | 2    | Tom  |
>
> Auto Increment 是 **DBMS 提供的功能，而不是 Java 或 MyBatis 提供的功能**。
>
> Primary Key 不一定需要 Auto Increment，Auto Increment 生成的数值也不一定是连续且无间隔的。
>
> ## **3. 不同 DBMS 的 Auto Increment 实现**
>
> 虽然不同 DBMS 都可以实现自动生成 ID 的效果，但它们使用的 SQL Syntax 和内部机制可能不同。
>
> 不同 DBMS 所支持的 SQL Syntax 和扩展功能称为 **SQL Dialect**。
>
> | DBMS              | 自动生成 ID 的方式                   |
> | ----------------- | ------------------------------------ |
> | MySQL             | `AUTO_INCREMENT`                     |
> | SQL Server        | `IDENTITY(1,1)`                      |
> | PostgreSQL        | `SERIAL` / `GENERATED AS IDENTITY`   |
> | Oracle 11g 及以前 | `SEQUENCE`，可配合 `TRIGGER`         |
> | Oracle 12c 及以后 | `GENERATED AS IDENTITY` / `SEQUENCE` |
>
> ### **3.1 Identity Column**
>
> Identity Column 是 SQL Standard 中定义的一种由 DBMS 自动生成数值的 Column。
>
> 例如，在现代 Oracle 中：
>
> ```
> CREATE TABLE employee (
>     id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
>     name VARCHAR2(100)
> );
> ```
>
> 其效果类似于 MySQL 的：
>
> ```
> id INT AUTO_INCREMENT PRIMARY KEY
> ```
>
> Identity Column 的命名容易与 Primary Key 混淆，因为 Identity 本身具有标识的意思。
>
> 但是：
>
> | 概念            | 命名侧重点         | 实际作用          |
> | --------------- | ------------------ | ----------------- |
> | Auto Increment  | 数值如何生成       | 自动生成递增数值  |
> | Identity Column | 生成数值的典型用途 | 自动生成数值      |
> | Primary Key     | 如何唯一标识 Row   | 保证唯一且非 NULL |
>
> Identity Column 本身并不保证 Uniqueness，也不一定是 Primary Key。
>
> ### **3.2 SERIAL**
>
> Serial 表示按顺序排列，例如 Serial Number。
>
> `SERIAL` 是 PostgreSQL 提供的一种定义自动递增整数 Column 的简写。
>
> ```
> CREATE TABLE employee (
>     id SERIAL PRIMARY KEY,
>     name VARCHAR(100)
> );
> ```
>
> `SERIAL` 并不是真正的 Data Type。PostgreSQL 在背后会创建 Integer Column、Sequence，并通过 `DEFAULT` 使用 Sequence 生成数值。
>
> ## **4. Oracle 的 SEQUENCE 与 TRIGGER**
>
> ### **4.1 SEQUENCE**
>
> Sequence 是一个独立的 Database Object，专门用于生成一系列数值，可以理解为一个数字生成器。
>
> 创建 Sequence：
>
> ```
> CREATE SEQUENCE employee_seq
> START WITH 1
> INCREMENT BY 1;
> ```
>
> | 参数             | 作用            |
> | ---------------- | --------------- |
> | `employee_seq`   | Sequence 的名称 |
> | `START WITH 1`   | 从 1 开始       |
> | `INCREMENT BY 1` | 每次增加 1      |
>
> ![Screenshot 2026-11-25 at 12.36.46 AM](../../assets/screenshot-2026-11-25-at-12-36-46-am-81b1d5e1b472.png)
>
> Oracle 提供两个用于访问 Sequence 的 Pseudocolumn：
>
> | Pseudocolumn | 全称          | 作用                                                    |
> | ------------ | ------------- | ------------------------------------------------------- |
> | `NEXTVAL`    | Next Value    | 生成并获取下一个数值                                    |
> | `CURRVAL`    | Current Value | 获取当前 Database Session 最后通过 `NEXTVAL` 获取的数值 |
>
> Pseudocolumn 的使用方式类似普通 Column，但它并不是真正存储在 Table 中的 Column。
>
> 例如，依次执行以下 SQL：
>
> | SQL                                      | Result |
> | ---------------------------------------- | ------ |
> | `SELECT employee_seq.NEXTVAL FROM dual;` | 1      |
> | `SELECT employee_seq.NEXTVAL FROM dual;` | 2      |
> | `SELECT employee_seq.CURRVAL FROM dual;` | 2      |
> | `SELECT employee_seq.CURRVAL FROM dual;` | 2      |
> | `SELECT employee_seq.NEXTVAL FROM dual;` | 3      |
>
> 注意：当前 Database Session 必须先调用 `NEXTVAL`，才能使用 `CURRVAL`。
>
> Sequence 可以独立于 Table 存在，也可以被多个 Table 使用。
>
> ### **4.2 DUAL Table**
>
> `DUAL` 是 Oracle Database 自动创建的特殊 Table，也称为 Dummy Table。
>
> ```
> SELECT * FROM dual;
> ```
>
> Result：
>
> | DUMMY |
> | ----- |
> | X     |
>
> 它只有一个 Column 和一条 Row，并不存储实际业务数据。
>
> **为什么需要 DUAL？**
>
> 传统 Oracle SQL 要求 `SELECT` 搭配 `FROM`，即使我们不需要查询任何实际 Table。
>
> 例如，MySQL 可以写：
>
> ```
> SELECT 10 + 20;
> ```
>
> 传统 Oracle 则需要写：
>
> ```
> SELECT 10 + 20 FROM dual;
> ```
>
> 因此：
>
> ```
> SELECT employee_seq.NEXTVAL FROM dual;
> ```
>
> 并不是从 `DUAL` 中读取 ID，而是通过 `DUAL` 提供的一条 Row，让 `NEXTVAL` Expression 执行一次。
>
> **为什么叫 DUAL？**
>
> Dual 在英文中表示两个、双重。早期的 `DUAL` Table 原本包含两条 Row，后来变成一条 Row，但保留了原来的名称。
>
> 从 Oracle 23ai 开始，这类 `SELECT` 可以省略 `FROM`。
>
> ### **4.3 TRIGGER**
>
> Trigger 在英文中表示触发。
>
> Trigger 是一种 Database Object，当指定事件发生时，DBMS 会自动执行预先定义的程序。
>
> 常见的使用场景包括 INSERT 时生成 ID、UPDATE 时记录修改时间，以及 DELETE 时记录操作日志。
>
> 在旧版 Oracle 中，可以创建 Trigger：
>
> ```
> CREATE TRIGGER employee_trigger
> BEFORE INSERT ON orcl_employee
> FOR EACH ROW
> BEGIN
>     :NEW.id := employee_seq.NEXTVAL;
> END;
> ```
>
> | Syntax             | 作用                      |
> | ------------------ | ------------------------- |
> | `BEFORE INSERT`    | 在 INSERT 之前触发        |
> | `ON orcl_employee` | 监听指定的 Table          |
> | `FOR EACH ROW`     | 每条受影响的 Row 执行一次 |
> | `:NEW.id`          | 即将插入的新 Row 的 ID    |
> | `:=`               | PL/SQL 的赋值符号         |
>
> 这样 Developer 就可以直接执行：
>
> ```
> INSERT INTO orcl_employee(last_name)
> VALUES ('John');
> ```
>
> ![Screenshot 2026-11-25 at 12.39.31 AM](../../assets/screenshot-2026-11-25-at-12-39-31-am-98e111df0739.png)
>
> 通过 `SEQUENCE` + `TRIGGER`，旧版 Oracle 也能实现类似 MySQL `AUTO_INCREMENT` 的效果。
>
> ## **5. 为什么说旧版 Oracle 不支持 Auto Increment？**
>
> 这里涉及两个概念：
>
> - **Native Support**：DBMS 直接提供该功能。
> - **Workaround**：通过组合其他功能达到相似的效果。
>
> ![Screenshot 2026-11-25 at 12.40.10 AM](../../assets/screenshot-2026-11-25-at-12-40-10-am-4a2ad67b6cea.png)
>
> | DBMS        | 原生支持自动递增 Column | 能否实现自动递增 |
> | ----------- | ----------------------- | ---------------- |
> | MySQL       | Yes                     | Yes              |
> | Oracle 11g  | No                      | Yes              |
> | Oracle 12c+ | Yes                     | Yes              |
>
> ## **6. MyBatis 的** `selectKey`
>
> 现在回到截图中的 MyBatis 内容。
>
> ### **6.1 为什么需要** `selectKey`**？**
>
> 假设有一个 Mapper Interface：
>
> ```
> int insertEmployee(Employee employee);
> ```
>
> Java Code：
>
> ```
> Employee employee = new Employee();
> employee.setLastName("John");
> 
> employeeMapper.insertEmployee(employee);
> 
> System.out.println(employee.getId());
> ```
>
> 我们希望完成 INSERT 后，不仅 Database 中的新 Row 拥有 ID，原来传入的 `employee` Object 也能获取这个 ID。
>
> ![Screenshot 2026-11-25 at 12.46.44 AM](../../assets/screenshot-2026-11-25-at-12-46-44-am-cc577ef5a192.png)
>
> 在 MySQL 中，通常使用：
>
> ```
> <insert id="insertEmployee"
>         useGeneratedKeys="true"
>         keyProperty="id">
> 
>     INSERT INTO employee(last_name)
>     VALUES(#{lastName})
> 
> </insert>
> ```
>
> MyBatis 通过 JDBC 的 `getGeneratedKeys()` 获取 Database 生成的 ID，并写回原来的 Java Object。
>
> 而在使用 Oracle Sequence 等机制时，也可以使用 MyBatis 提供的 `selectKey`。
>
> ### **6.2** `selectKey` **的定义**
>
> `<selectKey>` 是 MyBatis Mapper XML 中的一个子元素，用于在执行主要 SQL Statement 之前或之后，执行额外的 SQL 来获取 Key，并将结果赋值给传入的 Java Object。
>
> | Attribute     | 作用                                         |
> | ------------- | -------------------------------------------- |
> | `order`       | 指定执行时机：`BEFORE` 或 `AFTER`            |
> | `keyProperty` | 指定将结果赋值给 Java Object 的哪个 Property |
> | `resultType`  | 指定查询结果的 Java Type                     |
> | `keyColumn`   | 必要时指定查询结果中对应的 Column            |
>
> ## **7. 方式一：**`order="BEFORE"`
>
> 对应截图中的第一个例子：
>
> ```
> <insert id="insertEmployee"
>         parameterType="com.atguigu.mybatis.beans.Employee"
>         databaseId="oracle">
> 
>     <selectKey order="BEFORE"
>                keyProperty="id"
>                resultType="integer">
> 
>         SELECT employee_seq.NEXTVAL FROM dual
> 
>     </selectKey>
> 
>     INSERT INTO orcl_employee(id, last_name, email, gender)
>     VALUES(#{id}, #{lastName}, #{email}, #{gender})
> 
> </insert>
> ```
>
> ### **执行流程**
>
> 假设 Sequence 下一个数值为 `101`。
>
> ![Screenshot 2026-11-25 at 12.47.16 AM](../../assets/screenshot-2026-11-25-at-12-47-16-am-5a28bd89a121.png)
>
> 核心逻辑相当于以下伪代码：
>
> ```
> Integer id = executeQuery(
>     "SELECT employee_seq.NEXTVAL FROM dual"
> );
> 
> employee.setId(id);
> 
> executeInsert(employee);
> ```
>
> **先生成 ID，再更新 Java Object，最后执行 INSERT。**
>
> ### **8.1 什么是** `databaseId="oracle"`**？**
>
> 截图中还有一个 Attribute：
>
> ```
> databaseId="oracle"
> ```
>
> 它用于区分不同 DBMS 所使用的 SQL Statement。
>
> 例如：
>
> ```
> <insert id="insertEmployee" databaseId="mysql">
>     ...
> </insert>
> 
> <insert id="insertEmployee" databaseId="oracle">
>     ...
> </insert>
> ```
>
> 因为不同 DBMS 使用不同的 SQL Dialect，所以同一个 Mapper Method 可能需要不同的 SQL 实现。
>
> `databaseId` 是一个 **Optional Attribute**。如果不写，MyBatis 会将该 SQL Statement 视为通用的 SQL Statement，不限制它适用于哪个 DBMS。
>
> **不写** `databaseId` , 无论你连接的是 MySQL、Oracle 还是 PostgreSQL，MyBatis 都可以选择这个 SQL Statement。
>
> **编写** `databaseId` , 配置好 `DatabaseIdProvider` 后，MyBatis 会根据当前连接的 DBMS 选择对应的 SQL Statement。

#### 3.3.6 数据库表字段和实体类属性对应关系

① 别名

将字段的别名设置成和实体类属性一致。

```xml
<!-- 编写具体的SQL语句，使用id属性唯一的标记一条SQL语句 -->
<!-- resultType属性：指定封装查询结果的Java实体类的全类名 -->
<select id="selectEmployee" resultType="com.atguigu.mybatis.entity.Employee">
    <!-- MyBatis 负责把 SQL 语句中的 #{} 部分替换成“?”占位符 -->
    <!-- 给每一个字段设置一个别名，让别名和Java实体类中属性名一致 -->
    select emp_id empId,emp_name empName,emp_salary empSalary from t_emp where emp_id=#{empId}
</select>
```

> 关于实体类属性的约定：
>
> getXxx()方法、setXxx()方法把方法名中的get或set去掉，首字母小写。

② 全局配置自动识别驼峰式命名规则

在 Spring Boot 配置文件加入如下配置：

```properties
mybatis.configuration.map-underscore-to-camel-case=true
```

SQL语句中可以不使用别名——但前提是二者是严格对应的！

```xml
<!-- Employee selectEmployee(Integer empId); -->
<select id="selectEmployee" resultType="com.atguigu.mybatis.entity.Employee">
    select emp_id,emp_name,emp_salary from t_emp where emp_id=#{empId}
</select>
```

这样 MyBatis 就可以自动映射：

```
emp_id      → empId
emp_name    → empName
emp_salary  → empSalary
```

③ 使用resultMap **（Result Mapping）**

它的作用是：**告诉 MyBatis 如何把 SQL 查询结果中的 Column 映射到 Java 对象的 Property。**

使用resultMap标签定义对应关系，再在后面的SQL语句中引用这个对应关系

```xml
<!-- 专门声明一个resultMap设定column到property之间的对应关系 -->
<!-- attribute id : 这个 resultMap 的名称，供其他 SQL Statement 引用 -->
<!-- attribute type : 查询结果最终要映射到的 Java Class -->
<resultMap id="selectEmployeeByRMResultMap" type="com.atguigu.mybatis.entity.Employee">
    
    <!-- 使用id标签设置主键列和主键属性之间的对应关系 -->
    <!-- column属性用于指定字段名；property属性用于指定Java实体类属性名 -->
    <id column="emp_id" property="empId"/>
    
    <!-- 使用result标签设置普通字段和Java实体类属性之间的关系 -->
    <result column="emp_name" property="empName"/>
    <result column="emp_salary" property="empSalary"/>
</resultMap>
    
<!-- Employee selectEmployeeByRM(Integer empId); -->
<select id="selectEmployeeByRM" resultMap="selectEmployeeByRMResultMap">
    select emp_id,emp_name,emp_salary from t_emp where emp_id=#{empId}
</select>
```

> ## `resultType` **vs** `resultMap`
>
> 这是 MyBatis 中非常重要的区别。
>
> |          | `resultType`               | `resultMap`                                 |
> | -------- | -------------------------- | ------------------------------------------- |
> | 作用     | 指定返回结果的 Java Type   | 定义 SQL Column 与 Java Property 的映射关系 |
> | 配置方式 | 直接指定 Java Class        | 引用预先定义的 `<resultMap>`                |
> | 适用场景 | 简单查询，名称可以直接匹配 | 名称不同、复杂对象映射                      |
> | 示例     | `resultType="Employee"`    | `resultMap="employeeResultMap"`             |

## 4. 扩展 MyBatis 动态 SQL

MyBatis 框架的动态 SQL 技术是一种根据特定条件动态拼装 SQL 语句的功能，它存在的意义是为了解决拼接 SQL 语句字符串时的痛点问题。

> One of the most powerful features of MyBatis has always been its Dynamic SQL capabilities. If you have any experience with JDBC or any similar framework, you understand how painful it is to conditionally concatenate strings of SQL together, making sure not to forget spaces or to omit a comma at the end of a list of columns. Dynamic SQL can be downright painful to deal with.

MyBatis 的一个强大的特性之一通常是它的动态 SQL 能力。如果你有使用 JDBC 或其他相似框架的经验，你就明白条件地串联 SQL 字符串在一起是多么的痛苦，确保不能忘了空格或在列表的最后省略逗号。动态 SQL 可以彻底处理这种痛苦.

> 简单来说：
>
> - **Static SQL（静态 SQL）**：SQL 语句是固定的，不会根据条件改变结构。
> - **Dynamic SQL（动态 SQL）**：SQL 语句可以根据 Java 传入的参数，决定要不要添加某些 SQL 条件。
>
> ### **举个例子**
>
> 假设数据库有一个 `employee` 表：
>
> | id   | name    | salary |
> | ---- | ------- | ------ |
> | 1    | Alice   | 5000   |
> | 2    | Bob     | 7000   |
> | 3    | Charlie | 9000   |
>
> 现在我们想实现一个搜索功能：
>
> 用户可以选择：
>
> - 根据 `name` 搜索员工。
> - 根据最低 `salary` 搜索员工。
> - 同时根据 `name` 和最低 `salary` 搜索员工。
>
> 如果使用 Static SQL，我们可能需要写多条不同的 SQL。
>
> **情况 1：只有 name**
>
> ```
> SELECT * FROM employee
> WHERE name = 'Alice';
> ```
>
> **情况 2：只有 salary**
>
> ```
> SELECT * FROM employee
> WHERE salary >= 6000;
> ```
>
> **情况 3：同时提供 name 和 salary**
>
> ```
> SELECT * FROM employee
> WHERE name = 'Alice' AND salary >= 6000;
> ```
>
> 问题是：如果搜索条件有 10 个，就可能需要处理很多种不同的组合。
>
> ## **2. 如果使用传统 JDBC，会有什么问题？**
>
> 在 JDBC 中，我们可能需要通过 Java 字符串拼接来构建 SQL：
>
> ```
> String sql = "SELECT * FROM employee WHERE 1=1";
> 
> if (name != null) {
>     sql += " AND name = ?";
> }
> 
> if (salary != null) {
>     sql += " AND salary >= ?";
> }
> ```
>
> 这里的 `WHERE 1=1` 永远成立，主要是为了方便后续拼接 `AND`。
>
> 这种做法存在几个问题：
>
> 1. 需要手动拼接 SQL 字符串。
> 2. 容易忘记空格，例如 `"employeeWHERE"`。
> 3. 容易出现多余的 `AND` 或 `,`。
> 4. 条件越来越多时，代码越来越难维护。
>
> 这就是你截图中英文段落所说的：
>
> > how painful it is to conditionally concatenate strings of SQL together
>
> 意思是：**根据不同条件手动拼接 SQL 字符串，是一件非常麻烦的事情。**
>
> ## **3. MyBatis 如何解决？使用 Dynamic SQL**
>
> MyBatis 提供了 `<if>`、`<where>` 等 XML 标签，帮助我们动态构建 SQL。
>
> 例如：
>
> ```
> <select id="findEmployees" resultType="Employee">
>     SELECT * FROM employee
> 
>     <where>
>         <if test="name != null">
>             name = #{name}
>         </if>
> 
>         <if test="salary != null">
>             AND salary >= #{salary}
>         </if>
>     </where>
> </select>
> ```
>
> 假设 Mapper Interface 是：
>
> ```
> List<Employee> findEmployees(
>     @Param("name") String name,
>     @Param("salary") Integer salary
> );
> ```
>
> 根据传入的参数，MyBatis 会自动生成不同的 SQL：
>
> | Java 方法调用                  | 最终生成的 SQL                                          |
> | ------------------------------ | ------------------------------------------------------- |
> | `findEmployees("Alice", null)` | `SELECT * FROM employee WHERE name = ?`                 |
> | `findEmployees(null, 6000)`    | `SELECT * FROM employee WHERE salary >= ?`              |
> | `findEmployees("Alice", 6000)` | `SELECT * FROM employee WHERE name = ? AND salary >= ?` |
> | `findEmployees(null, null)`    | `SELECT * FROM employee`                                |
>
> 这里有两个重要标签：
>
> `<if>`**：条件判断**
>
> 只有当 `test` 条件成立时，才会将里面的 SQL 片段加入最终 SQL。
>
> `<where>`**：自动处理 WHERE**
>
> - 如果有有效的查询条件，自动添加 `WHERE`。
> - 如果没有查询条件，不添加 `WHERE`。
> - 自动删除开头多余的 `AND` 或 `OR`。
>
> 因此，你不需要再手动处理这些 SQL 拼接问题。
>
> ## **4. MyBatis Dynamic SQL 常见标签**
>
> | 标签                                | 作用                                           |
> | ----------------------------------- | ---------------------------------------------- |
> | `<if>`                              | 根据条件决定是否添加 SQL 片段                  |
> | `<where>`                           | 自动添加 `WHERE` 并处理开头多余的 `AND` / `OR` |
> | `<set>`                             | 用于动态 `UPDATE`，自动处理多余的逗号          |
> | `<choose>`、`<when>`、`<otherwise>` | 类似 Java 的 `switch` / `if-else`              |
> | `<foreach>`                         | 遍历集合，常用于 SQL `IN (...)`                |
> | `<trim>`                            | 自定义处理 SQL 前缀、后缀                      |
> | `<sql>`、`<include>`                | 定义和复用 SQL 片段                            |

### 4.1 if 和 where 标签

```xml
<!-- List<Tiger> selectTigerByCondition(Tiger tiger); -->
<select id="selectTigerByCondition" resultType="com.atguigu.mybatis.entity.Tiger">
    select tiger_id,tiger_name,tiger_salary from t_tiger
    
    <!-- where标签会自动去掉“标签体内前面多余的and/or” -->
    <where>
        <!-- 使用if标签，让我们可以有选择的加入SQL语句的片段。这个SQL语句片段是否要加入整个SQL语句，就看if标签判断的结果是否为true -->
        <!-- 在if标签的test属性中，可以访问实体类的属性，不可以访问数据库表的字段 -->
        <if test="tigerName != null">
            <!-- 在if标签内部，需要访问接口的参数时还是正常写#{} -->
            or tiger_name=#{tigerName}
        </if>
        <if test="tigerSalary &gt; 500">
            or tiger_salary>#{tigerSalary}
        </if>
        <!--
         第一种情况：所有条件都满足 WHERE tiger_name=? or tiger_salary>?
         第二种情况：部分条件满足 WHERE tiger_salary>?
         第三种情况：所有条件都不满足 没有where子句
         -->
    </where>
</select>
```

> 使用动态 SQL 标签，一定要理解清楚 MyBatis 和 SQL 语句执行顺序：
> 	1、MyBatis 根据动态 SQL 标签拼接字符串
> 	2、MyBatis 最终会拼接得到一个完整的 SQL 语句字符串
> 	3、MyBatis 会把 SQL 语句发送给 MySQL 执行
> 	4、MySQL 执行 SQL 语句时会使用查询条件到数据库表筛选数据
>
> 记住：
>
> `<where>` **负责处理 SQL 开头多余的** `AND` **/** `OR`**，但不会自动在两个条件之间添加** `AND` **/** `OR`**。**

> 在 MyBatis Dynamic SQL 中，`<if>` 标签的 `test` **属性用于指定判断条件（Boolean Expression）**。
>
> 只有当 `test` 的结果为 `true` 时，MyBatis 才会把 `<if>` 内部的 SQL 片段加入最终的 SQL。
>
> ## **例子**
>
> ```
> <if test="tigerSalary &gt; 500">
>     AND tiger_salary > 500
> </if>
> ```
>
> 这里：
>
> - `test`：用于判断条件是否成立。
> - `tigerSalary`：Java 对象的属性或 Mapper 参数。
> - &gt：XML 中的 `>`（Greater Than）。
> - `500`：用于比较的数值。
>
> 因为 Mapper XML 是 XML 文件，部分特殊字符需要转义。
>
> ![Screenshot 2026-11-23 at 5.59.02 PM](../../assets/screenshot-2026-11-23-at-5-59-02-pm-faf4c0881950.png)

### 4.2 set 标签

实际开发时，对一个实体类对象进行更新。往往不是更新所有字段，而是更新一部分字段。对 update 语句的 set 子句进行定制，此时就可以使用动态 SQL 的 set 标签！

```XML
<!-- void updateTigerDynamic(Tiger tiger) -->
<update id="updateTigerDynamic">
    update t_tiger
    <!-- set tiger_name=#{tigerName},tiger_salary=#{tigerSalary} -->
    <!-- 使用set标签动态管理set子句，并且动态去掉两端多余的逗号 -->
    <set>
        <if test="tigerName != null">
            tiger_name=#{tigerName},
        </if>
        <if test="tigerSalary &lt; 800">
            tiger_salary=#{tigerSalary},
        </if>
    </set>
    where tiger_id=#{tigerId}
    <!--
         第一种情况：所有条件都满足 SET tiger_name=?, tiger_salary=?
         第二种情况：部分条件满足 SET tiger_salary=?
         第三种情况：所有条件都不满足 update t_tiger where tiger_id=?
            没有set子句的update语句会导致SQL语法错误
     -->
</update>
```

### 4.3 trim 标签

使用 trim 标签控制条件部分两端是否包含某些字符

- prefix 属性：指定要动态添加的前缀
- suffix 属性：指定要动态添加的后缀
- prefixOverrides 属性：指定要动态去掉的前缀，使用 “|” 分隔有可能的多个值
- suffixOverrides 属性：指定要动态去掉的后缀，使用 “|” 分隔有可能的多个值

```XML
<!-- List<Tiger> selectTigerByConditionByTrim(Tiger tiger) -->
<select id="selectTigerByConditionByTrim" resultType="com.atguigu.mybatis.entity.Tiger">
    select tiger_id,tiger_name,tiger_age,tiger_salary
    from t_tiger
    
    <!-- prefix属性指定要动态添加的前缀 -->
    <!-- suffix属性指定要动态添加的后缀 -->
    <!-- prefixOverrides属性指定要动态去掉的前缀，使用“|”分隔有可能的多个值 -->
    <!-- suffixOverrides属性指定要动态去掉的后缀，使用“|”分隔有可能的多个值 -->
    <!-- 当前例子用where标签实现更简洁，但是trim标签更灵活，可以用在任何有需要的地方 -->
    <trim prefix="where" suffixOverrides="and|or">
        <if test="tigerName != null">
            tiger_name=#{tigerName} and
        </if>
        <if test="tigerSalary &gt; 300">
            tiger_salary>#{tigerSalary} and
        </if>
        <if test="tigerAge &lt;= 5">
            tiger_age=#{tigerAge} or
        </if>
        <if test="tigerName=='王虎'">
            tiger_name=#{tigerName}
        </if>
    </trim>
</select>
```

> 你可以这样记：
>
> ```
> <where>
>     ...
> </where>
> ```
>
> 相当于：
>
> ```
> <trim prefix="WHERE" prefixOverrides="AND |OR ">
>     ...
> </trim>
> ```
>
> 而：
>
> ```
> <set>
>     ...
> </set>
> ```
>
> 相当于：
>
> ```
> <trim prefix="SET" suffixOverrides=",">
>     ...
> </trim>
> ```
>
> `<trim>` 更灵活，而 `<where>`、`<set>` 更方便。

### 4.4 choose/when/otherwise 标签

在多个分支条件中，仅执行一个。

- 从上到下依次执行条件判断
- 遇到的第一个满足条件的分支会被采纳
- 被采纳分支后面的分支都将不被考虑
- 如果所有的 when 分支都不满足，那么就执行 otherwise 分支

```XML
<!-- List<Tiger> selectTigerByConditionByChoose(Tiger tiger) -->
<select id="selectTigerByConditionByChoose" resultType="com.atguigu.mybatis.entity.Tiger">
    select tiger_id,tiger_name,tiger_salary from t_tiger
    where
    <choose>
        <when test="tigerName != null">tiger_name=#{tigerName}</when>
        <when test="tigerSalary &lt; 800">tiger_salary &lt; 800</when>
        <otherwise>1=1</otherwise>
    </choose>
    
    <!--
     第一种情况：第一个when满足条件 where tiger_name=?
     第二种情况：第二个when满足条件 where tiger_salary < 800
     第三种情况：两个when都不满足 where 1=1 执行了otherwise
     -->
</select>
```

> ### `<if>` **vs** `<choose>`
>
> 这是它们最重要的区别：
>
> - `<if>`：每个条件独立判断，多个条件可以同时成立。
> - `<choose>`：按照顺序检查 `<when>`，只执行第一个符合条件的分支。
> - `<otherwise>`：所有 `<when>` 都不成立时执行，可以省略。
>
> 因此：
>
> `<if>` **类似多个独立的** `if`**，而** `<choose>` **类似 Java 的** `if-else if-else`**。**

### 4.5 foreach 标签

##### ① 基本用法

最常见的使用场景是 SQL 的 `IN` 查询。

**例子：通过多个 ID 查询员工**

假设我们要查询 ID 为 1、2、3 的员工。

普通 SQL：

```
SELECT * FROM employee
WHERE id IN (1, 2, 3);
```

但是，如果这些 ID 是从 Java List 传过来的呢？

```
List<Integer> ids = List.of(1, 2, 3);
```

我们就可以使用 `<foreach>`。

**Mapper Interface**

```
List<Employee> findByIds(
    @Param("ids") List<Integer> ids
);
```

**Mapper XML**

```
<select id="findByIds" resultType="Employee">
    SELECT * FROM employee
    WHERE id IN

    <foreach
        collection="ids"
        item="id"
        index="index"
        open="("
        close=")"
        separator=",">

        #{id}

    </foreach>
</select>
```

`<foreach>` **属性解释**

| 属性         | 作用                 | 当前例子 |
| ------------ | -------------------- | -------- |
| `collection` | 要遍历的集合         | `ids`    |
| `item`       | 每次遍历的元素变量名 | `id`     |
| `index`      | 当前元素的索引       | `index`  |
| `open`       | 开始符号             | `(`      |
| `close`      | 结束符号             | `)`      |
| `separator`  | 元素之间的分隔符     | `,`      |



用批量插入 **Batch Insert**举例

```XML
<!--
    collection属性：要遍历的集合
    item属性：遍历集合的过程中能得到每一个具体对象，在item属性中设置一个名字，将来通过这个名字引用遍历出来的对象
    separator属性：指定当foreach标签的标签体重复拼接字符串时，各个标签体字符串之间的分隔符
    open属性：整个循环把字符串拼好后，字符串整体的前面要添加的字符串
    close属性：整个循环把字符串拼好后，字符串整体的后面要添加的字符串
    index属性：这里起一个名字，便于后面引用
        遍历List集合，这里能够得到List集合的索引值
        遍历Map集合，这里能够得到Map集合的key
 -->
<insert id="insertTigerBatch">
    INSERT INTO t_tiger (tiger_name, tiger_salary)

    <foreach
        collection="tigerList"
        item="tiger"
        separator=","
        open="VALUES"
        index="myIndex">

        (#{tiger.tigerName}, #(myIndex), #{tiger.tigerSalary})

    </foreach>
</insert>
```

##### ② 批量更新 **Batch Update** 时需要注意

上面批量插入的例子本质上是一条 SQL 语句，而实现批量更新则需要多条 SQL 语句拼起来，用分号分开。也就是一次性发送多条 SQL 语句让数据库执行。此时需要在数据库连接信息的 URL 地址中设置：

```.properties
spring.datasource.url=jdbc:mysql://192.168.198.100:3306/mybatis-example?allowMultiQueries=true
```

通常 MySQL JDBC Driver 默认不允许一次执行包含多条、用分号分隔的 SQL。

> 其中：
>
> `allowMultiQueries=true` 允许 MySQL JDBC Driver 在一次请求中执行多条 SQL 语句。
>
> 不过，这种方式有一些问题：
>
> - 可能扩大 SQL Injection 的风险，尤其是代码错误使用 `${}` 时。
> - 不适合非常大的批次。
> - 它并不等于 JDBC Batch Processing。
>
> **实际开发中，更推荐使用 MyBatis 的** `ExecutorType.BATCH` **处理大量批量更新**，它使用 JDBC Batch 机制，不需要依赖 `allowMultiQueries=true`。

对应的 foreach 标签如下：

```XML
<!-- int updateTigerBatch(@Param("tigerList") List<Tiger> tigerList) -->
<update id="updateTigerBatch">

    <foreach
        collection="tigerList"
        item="tiger"
        separator=";">

        UPDATE t_tiger
        SET tiger_name = #{tiger.tigerName}
        WHERE tiger_id = #{tiger.tigerId}

    </foreach>

</update>
```

##### ③ 关于 foreach 标签的 collection 属性

在 3.4.1 版本之前，如果没有给接口中 List 类型的参数使用 @Param 注解指定一个具体的名字，那么在 collection 属性中默认可以使用 collection 或 list 来引用这个 list 集合。这一点可以通过异常信息看出来：

```XML
Parameter 'tigerList' not found. Available parameters are [arg0, collection, list]
```

在实际开发中，为了避免隐晦的表达造成一定的误会，建议使用 @Param 注解明确声明变量的名称，然后在 foreach 标签的 collection 属性中按照 @Param 注解指定的名称来引用传入的参数。

较高版本：

从 3.4.1 版本开始，@Param 注解可以省略

但是：

- 如果项目没有开启 `-parameters`，可能无法识别真实参数名。
- 如果改动 Java 参数名称，XML 也需要同步修改。
- 多参数 Mapper 方法更容易出现参数命名混淆。

因此，即使使用最新的 MyBatis，**我仍然建议初学阶段明确写** `@Param`。

### 4.6 sql 标签

抽取重复的 SQL 片段

```XML
<!-- 使用sql标签抽取重复出现的SQL片段 -->
<sql id="mySelectSql">
    select tiger_id,tiger_name,tiger_age,tiger_salary from t_tiger
</sql>
```

引用已抽取的 SQL 片段

```XML
<!-- 使用include标签引用声明的SQL片段 -->
<include refid="mySelectSql"/>
```

## 5. 案例 10：用户案例持久层真实改造

### 5.1 调整依赖

仍使用之前的依赖，无需修改：

```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <scope>runtime</scope>
</dependency>
<!-- Mybatis与SpringBoot集成 -->
<dependency>
    <groupId>org.mybatis.spring.boot</groupId>
    <artifactId>mybatis-spring-boot-starter</artifactId>
    <version>3.0.4</version>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
</dependency>
```

### 5.2 配置文件 application.properties

替换原 `application.yml`，配置数据库和 MyBatis 核心参数（替换数据库名 / 用户名 / 密码）：

```properties
# 数据库连接配置
spring.datasource.url=jdbc:mysql://localhost:3306/你的数据库名?useUnicode=true&characterEncoding=utf8mb4&useSSL=false&serverTimezone=Asia/Shanghai
# 你的数据库用户名
spring.datasource.username=root
# 你的数据库密码
spring.datasource.password=123456
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# MyBatis配置
# 驼峰命名转换（role_id → roleId）
mybatis.configuration.map-underscore-to-camel-case=true
# 实体类所在包（替换为你的实际包名）
mybatis.type-aliases-package=com.example.demo.entity
# 指定Mapper XML文件位置
mybatis.mapper-locations=classpath:mapper/*.xml
```

> ```
> mybatis.type-aliases-package=com.example.demo.entity
> ```
>
> 这是一项 **MyBatis 配置**，作用是：
>
> **指定 Java Entity Class 所在的 package，让 MyBatis 自动为这些 Class 注册 Type Alias（类型别名）。**
>
> 这样，在 Mapper XML 中就不需要每次都写完整的 Class Name。
>
> ## **1. 不使用** `type-aliases-package`
>
> 假设你的项目结构是：
>
> ```
> src/main/java/
> └── com/example/demo/
>     ├── entity/
>     │   ├── Employee.java
>     │   └── Tiger.java
>     └── mapper/
>         └── EmployeeMapper.java
> ```
>
> 你的 `Employee` Class：
>
> ```
> package com.example.demo.entity;
> 
> public class Employee {
>     private Integer id;
>     private String name;
>     private Integer salary;
> }
> ```
>
> Mapper XML：
>
> ```
> <select id="findById"
>         resultType="com.example.demo.entity.Employee">
>     SELECT * FROM employee WHERE id = #{id}
> </select>
> ```
>
> 这里的 `resultType` 必须指定完整的 Class Name（Fully Qualified Class Name）。
>
> ## **2. 使用** `type-aliases-package`
>
> 在 `application.properties` 中添加：
>
> ```
> mybatis.type-aliases-package=com.example.demo.entity
> ```
>
> MyBatis 会扫描这个 package 下的 Class，并自动注册别名。
>
> 例如：
>
> | 完整 Class Name                    | 自动注册的 Alias |
> | ---------------------------------- | ---------------- |
> | `com.example.demo.entity.Employee` | `employee`       |
> | `com.example.demo.entity.Tiger`    | `tiger`          |
>
> 于是 Mapper XML 可以简化为：
>
> ```
> <select id="findById" resultType="Employee">
>     SELECT * FROM employee WHERE id = #{id}
> </select>
> ```
>
> `resultType="Employee"` **与** `resultType="employee"` **都可以使用**，因为 MyBatis 的 Type Alias 不区分大小写。

### 5.3 改造 UserDao 接口改为SysUserMapper

删除原 `UserDaoImpl` 实现类，接口仅保留方法签名:

```java
/**
 * 用户DAO接口（XML版）
 * 配合 SysUserMapper.xml 实现SQL逻辑
 */
public interface SysUserMapper {
    /**
     * 根据ID删除用户
     */
    boolean deleteById(Long id);
    /**
     * 根据ID更新用户（动态更新非空字段）
     */
    boolean updateById(@Param("id") Long id, @Param("sysUser") SysUser sysUser);
    /**
     * 新增用户（返回受影响行数）
     */
    int insert(SysUser sysUser);

    /**
     * 兼容原逻辑：插入成功返回实体，失败返回null
     */
    default SysUser save(SysUser sysUser) {
        int rows = this.insert(sysUser);
        return rows > 0 ? sysUser : null;
    }

    /**
     * 根据ID查询用户
     */
    SysUser getById(Long id);

    /**
     * 条件查询用户列表
     */
    List<SysUser> list(@Param("username") String username, @Param("phone") String phone, @Param("status") Integer status);

    /**
     * 登录校验（密码不加密，直接匹配）
     */
    boolean login(@Param("username") String username, @Param("password") String password);
}
```

### 5.4 编写 Mapper XML 文件

位置：resources/mapper/SysUserMapper.xml

在 `resources` 目录下创建 `mapper` 文件夹，新建 `SysUserMapper.xml`，编写所有 SQL 逻辑：

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE mapper
        PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN"
        "http://mybatis.org/dtd/mybatis-3-mapper.dtd">

<!-- namespace 必须对应 SysUserMapper 接口的全类名 -->
<mapper namespace="此处自己填写">

    <!-- 通用结果集映射（复用查询字段） -->
    <resultMap id="SysUserResultMap" type="SysUser">
        <id column="id" property="id"/>
        <result column="username" property="username"/>
        <result column="password" property="password"/>
        <result column="phone" property="phone"/>
        <result column="avatar" property="avatar"/>
        <result column="status" property="status"/>
        <result column="role_id" property="roleId"/>
        <result column="create_time" property="createTime"/>
        <result column="update_time" property="updateTime"/>
    </resultMap>

    <!-- 1. 根据ID删除用户 -->
    <delete id="deleteById">
        DELETE FROM sys_user WHERE id = #{id}
    </delete>

    <!-- 2. 根据ID更新用户（动态更新非空字段） -->
    <update id="updateById">
        UPDATE sys_user
        <set>
            <if test="sysUser.username != null and sysUser.username != ''">
                username = #{sysUser.username},
            </if>
            <if test="sysUser.password != null and sysUser.password != ''">
                password = #{sysUser.password},
            </if>
            <if test="sysUser.phone != null and sysUser.phone != ''">
                phone = #{sysUser.phone},
            </if>
            <if test="sysUser.avatar != null and sysUser.avatar != ''">
                avatar = #{sysUser.avatar},
            </if>
            <if test="sysUser.status != null">
                status = #{sysUser.status},
            </if>
            <if test="sysUser.roleId != null">
                role_id = #{sysUser.roleId},
            </if>
            update_time = NOW()
        </set>
        WHERE id = #{id}
    </update>

    <!-- 3. 新增用户（返回自增ID） -->
    <insert id="insert" useGeneratedKeys="true" keyProperty="id">
        INSERT INTO sys_user (
            username, password, phone, avatar, status, role_id, create_time, update_time
        ) VALUES (
            #{username}, #{password}, #{phone}, #{avatar}, #{status}, #{roleId}, NOW(), NOW()
        )
    </insert>

    <!-- 4. 根据ID查询用户 -->
    <select id="getById" resultMap="SysUserResultMap">
        SELECT id, username, password, phone, avatar, status, role_id, create_time, update_time
        FROM sys_user
        WHERE id = #{id}
    </select>

    <!-- 5. 条件查询用户列表 -->
    <select id="list" resultMap="SysUserResultMap">
        SELECT id, username, password, phone, avatar, status, role_id, create_time, update_time
        FROM sys_user
       <where>
            <if test="username != null and username != ''">
                AND username LIKE CONCAT('%', #{username}, '%')
            </if>
            <if test="phone != null and phone != ''">
                AND phone = #{phone}
            </if>
            <if test="status != null">
                AND status = #{status}
            </if>
        </where>   
    </select>

    <!-- 6. 登录校验（密码不加密，直接匹配） -->
    <select id="login" resultType="boolean">
        SELECT COUNT(*) > 0
        FROM sys_user
        WHERE username = #{username}
          AND password = #{password}
    </select>

</mapper>
```

### 5.5 启动类配置 Mapper 扫描（关键）

在 Spring Boot 启动类添加 `@MapperScan`，指定 Mapper 接口所在包，确保 MyBatis 能扫描到接口并生成代理类：

```java
@SpringBootApplication
@MapperScan("mapper包地址！") //替代的每个Mapper添加 @Mapper注解
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

> ## **两种配置方式**
>
> ### **方式一：使用** `@Mapper`
>
> 在每个 Mapper Interface 上添加 `@Mapper`：
>
> ```
> @Mapper
> public interface EmployeeMapper {
>     Employee selectById(Integer id);
> }
> @Mapper
> public interface DepartmentMapper {
>     Department selectById(Integer id);
> }
> ```
>
> 这种方式的问题是，如果有 50 个 Mapper Interface，就需要添加 50 个 `@Mapper`。
>
> ### **方式二：使用** `@MapperScan`
>
> 假设项目结构如下：
>
> ![Screenshot 2026-11-26 at 11.13.28 AM](../../assets/screenshot-2026-11-26-at-11-13-28-am-bb35fdd28699.png)
>
> 我们只需要在 Spring Boot 启动类上添加：
>
> ```
> @SpringBootApplication
> @MapperScan("com.example.demo.mapper")
> public class DemoApplication {
> 
>     public static void main(String[] args) {
>         SpringApplication.run(DemoApplication.class, args);
>     }
> }
> ```
>
> 这样 MyBatis 就会扫描指定 Package 及其 Subpackage 中符合条件的 Mapper Interface。
>
> 每个 Mapper Interface 就不需要再添加 `@Mapper`。

### 5.6 业务层调用，与原逻辑完全兼容

注入 `SysUserMapper` 后直接调用方法，无需修改业务层代码：

```java
@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private SysUserMapper userMapper;

    // 新增用户
    public SysUser addUser(SysUser user) {
        return userMapper.save(user);
    }
    // 根据ID删除用户
    public boolean removeUser(Long id) {
        return userMapper.deleteById(id);
    }
    // 根据ID更新用户
    public boolean editUser(Long id, SysUser user) {
        return userMapper.updateById(id, user);
    }
    // 根据ID查询用户
    public SysUser getUserById(Long id) {
        return userMapper.getById(id);
    }
    // 条件查询用户列表
    public List<SysUser> listUsers(String username, String phone, Integer status) {
        return userMapper.list(username, phone, status);
    }
    // 登录校验
    public boolean login(String username, String password) {
        return userMapper.login(username, password);
    }
}
```

## 6. MyBatis 多表与配置文件解读

### 6.1 MyBatis多表查询映射说明

#### 6.1.1  关联关系概念说明

**Database Table Relationship（双向）**

在 Database 中，我们需要考虑两个 Table 之间的整体关系。

One-to-One（一对一）

![Screenshot 2026-11-26 at 6.40.26 PM](../../assets/screenshot-2026-11-26-at-6-40-26-pm-5d6bfd5a7117.png)

![Screenshot 2026-11-26 at 6.40.38 PM](../../assets/screenshot-2026-11-26-at-6-40-38-pm-9bd1bb1a9f60.png)

这里所说的**双向**，是指我们需要从双方的角度描述关系。

**MyBatis Object Relationship（单向）**

MyBatis 的主要任务是将 SQL 查询结果映射成 Java Object。

因此，定义某个 Java Class 的映射关系时，我们只需要考虑：

**当前 Object 需要关联一个其他 Object，还是多个其他 Object？**

以 `User` 和 `Order` 为例。

**从 User 的角度看 Order（对多）**

假设我们想查询一个 User，以及该 User 的所有 Order。

```
public class User {
    private Integer id;
    private String username;
    private List<Order> orders;
}
```

![Screenshot 2026-11-26 at 6.41.24 PM](../../assets/screenshot-2026-11-26-at-6-41-24-pm-4e3f33dd255d.png)

由于一个 User 可以关联多个 Order，因此：

- Java：使用 `List<Order>`。
- MyBatis：使用 `<collection>` 进行映射。

这就是**对多（To-Many）**。

**从 Order 的角度看 User（对一）**

假设我们想查询一个 Order，以及该 Order 属于哪个 User。

```
public class Order {
    private Integer id;
    private Double amount;
    private User user;
}
```

![Screenshot 2026-11-26 at 6.42.59 PM](../../assets/screenshot-2026-11-26-at-6-42-59-pm-fa92047f1f29.png)

由于一个 Order 只关联一个 User，因此：

- Java：使用 `User`。
- MyBatis：使用 `<association>` 进行映射。

这就是**对一（To-One）**。

注意，这两个例子使用的是相同的 Database Table Relationship，只是查询的角度不同。

**Database 与 MyBatis 的关系对照**

| Database Relationship | 当前 Object 的查询方向 | Java Property  | MyBatis         |
| --------------------- | ---------------------- | -------------- | --------------- |
| One-to-One            | Person → ID Card       | `IdCard`       | `<association>` |
| One-to-Many           | User → Order           | `List<Order>`  | `<collection>`  |
| Many-to-One           | Order → User           | `User`         | `<association>` |
| Many-to-Many          | Student → Course       | `List<Course>` | `<collection>`  |

可以发现，无论 Database 中存在多少种 Relationship，对于 MyBatis 的关联映射来说，都可以归纳为两种情况：

|               | 对一（To-One）  | 对多（To-Many） |
| ------------- | --------------- | --------------- |
| 关联对象数量  | 一个            | 多个            |
| Java Property | 单个 Object     | Collection      |
| MyBatis Tag   | `<association>` | `<collection>`  |

**Database 关注两个 Table 之间的整体关系，而 MyBatis 关注当前 Object 的关联属性应该存放一个 Object，还是多个 Object。**

#### 6.1.2 多表测试数据

```sql
CREATE TABLE `t_customer` (
	 `customer_id` INT NOT NULL AUTO_INCREMENT, 
	 `customer_name` CHAR(100), 
	 PRIMARY KEY (`customer_id`) 
);
CREATE TABLE `t_order` ( 
	`order_id` INT NOT NULL AUTO_INCREMENT, 
	`order_name` CHAR(100), 
	`customer_id` INT, 
	PRIMARY KEY (`order_id`) 
); 
INSERT INTO `t_customer` (`customer_name`) VALUES ('c01');
INSERT INTO `t_order` (`order_name`, `customer_id`) VALUES ('o1', '1'); 
INSERT INTO `t_order` (`order_name`, `customer_id`) VALUES ('o2', '1'); 
INSERT INTO `t_order` (`order_name`, `customer_id`) VALUES ('o3', '1'); 
```

#### 6.1.3 创建模型

创建客户实体类 （对多订单，可以存储对方集合）

```java
@Data
public class Customer {    
    private Integer customerId;
    private String customerName;
    private List<Order> orderList;// 体现的是对多的关系
}
```

创建订单实体类（对一客户，可以存储对方对象）

```java
@Data
public class Order {    
    private Integer orderId;
    private String orderName;
    private Customer customer;// 体现的是对一的关系
}
```

### 6.2 MyBatis多表查询

#### ![Screenshot 2026-11-27 at 10.56.38 AM](../../assets/screenshot-2026-11-27-at-10-56-38-am-8fba8b0209ab.png)

#### 6.2.1 关联关系-对一

> 需求：查询指定订单和订单对应的客户信息！！

##### ① 创建OrderMapper接口

```java
public interface OrderMapper {    
    Order selectOrderWithCustomer(Integer orderId);
}
```

##### ② 创建OrderMapper.xml配置文件

```xml
<!-- 创建resultMap实现“对一”关联关系映射 -->
<!-- id属性：通常设置为这个resultMap所服务的那条SQL语句的id加上“ResultMap” -->
<!-- type属性：要设置为这个resultMap所服务的那条SQL语句最终要返回的类型 -->
<resultMap id="selectOrderWithCustomerResultMap" type="com.atguigu.mybatis.entity.Order">

    <!-- 先设置Order自身属性和字段的对应关系 -->
    <id column="order_id" property="orderId"/>
    <result column="order_name" property="orderName"/>

    <!-- 使用association标签配置“对一”关联关系 -->
    <!-- property属性：在Order类中对一的一端进行引用时使用的属性名 -->
    <!-- javaType属性：一的一端类的全类名 -->
    <association property="customer" javaType="com.atguigu.mybatis.entity.Customer">
        <!-- 配置Customer类的属性和字段名之间的对应关系 -->
        <id column="customer_id" property="customerId"/>
        <result column="customer_name" property="customerName"/>
    </association>

</resultMap>

<!-- Order selectOrderWithCustomer(Integer orderId); -->
<select id="selectOrderWithCustomer" resultMap="selectOrderWithCustomerResultMap">
    SELECT order_id,order_name,c.customer_id,customer_name
    FROM t_order o
    LEFT JOIN t_customer c
    ON o.customer_id=c.customer_id
    WHERE o.order_id=#{orderId}
</select>
```

对应关系可以参考下图：

<img src="../../assets/img018-a9dc426c8a6d.png" alt="./images" style="zoom:87%;" />

##### ③ JUnit 测试程序

```java
@Test
public void testRelationshipToOne() {
    // 查询Order对象，检查是否同时查询了关联的Customer对象
    Order order = orderMapper.selectOrderWithCustomer(2);
    System.out.println("order = " + order);
}
```

关键词：

在“对一”关联关系中，我们的配置比较多，但是关键词就只有：<span style="color:blue;font-weight:bold;">association</span>和<span style="color:blue;font-weight:bold;">javaType</span>

#### 6.2.2 关联关系-对多

> 需求：查询指定客户和客户对应的订单集合！

##### ① 创建Mapper接口

```java
public interface CustomerMapper {   
    Customer selectCustomerWithOrderList(Integer customerId);
}
```

##### ② 创建CustomerMapper.xml配置文件

```xml
<!-- 配置resultMap实现从Customer到OrderList的“对多”关联关系 -->
<resultMap id="selectCustomerWithOrderListResultMap"
           type="com.atguigu.mybatis.entity.Customer">
    
    <!-- 映射Customer本身的属性 -->
    <id column="customer_id" property="customerId"/>
    <result column="customer_name" property="customerName"/>
    
    <!-- collection标签：映射“对多”的关联关系 -->
    <!-- property属性：在Customer类中，关联“多”的一端的属性名 -->
    <!-- ofType属性：集合属性中元素的类型 -->
    <collection property="orderList" ofType="com.atguigu.mybatis.entity.Order">
        <!-- 映射Order的属性 -->
        <id column="order_id" property="orderId"/>
        <result column="order_name" property="orderName"/>    
    </collection>
    
</resultMap>
    
<!-- Customer selectCustomerWithOrderList(Integer customerId); -->
<select id="selectCustomerWithOrderList" resultMap="selectCustomerWithOrderListResultMap">
    SELECT c.customer_id,c.customer_name,o.order_id,o.order_name
    FROM t_customer c
    LEFT JOIN t_order o
    ON c.customer_id=o.customer_id
    WHERE c.customer_id=#{customerId}
</select>
```



对应关系可以参考下图：

<img src="../../assets/img019-ae5281db3a0b.png" alt="./images" style="zoom:87%;" />

##### ③ JUnit 测试

```java
@Test
public void testRelationshipToMulti() {    
    // 查询Customer对象同时将关联的Order集合查询出来
    Customer customer = customerMapper.selectCustomerWithOrderList(1);
    
    System.out.println("customer.getCustomerId() = " + customer.getCustomerId());
    System.out.println("customer.getCustomerName() = " + customer.getCustomerName());
    
    List<Order> orderList = customer.getOrderList();
    for (Order order : orderList) {
        System.out.println("order = " + order);
    }
}
```

关键词：

在“对多”关联关系中，同样有很多配置，但是提炼出来最关键的就是：“<span style="color:blue;font-weight:bold;">collection</span>”和“<span style="color:blue;font-weight:bold;">ofType</span>”

#### 6.2.3  关联关系-分步查询 **Nested Select** (默认立即加载)

> 这主要讲的是 MyBatis 如何查询具有关联关系的数据，以及如何通过 **Lazy Loading（延迟加载）** 避免查询不需要的数据。
>
> 要理解这个概念，我们先从一个简单的例子开始。
>
> ## **1. 场景：Customer 和 Order**
>
> 假设 Database 中有两张 Table。
>
> t_customer
>
> | id   | name |
> | ---- | ---- |
> | 1    | Tom  |
> | 2    | Jack |
>
> t_order
>
> | id   | product | customer_id |
> | ---- | ------- | ----------- |
> | 101  | iPhone  | 1           |
> | 102  | MacBook | 1           |
> | 103  | iPad    | 2           |
>
> 一个 Customer 可以拥有多个 Order，因此这是一个 One-to-Many Relationship。
>
> 对应的 Java Entity Class：
>
> ```
> public class Customer {
>     private Integer id;
>     private String name;
>     private List<Order> orders;
> }
> public class Order {
>     private Integer id;
>     private String product;
>     private Integer customerId;
> }
> ```
>
> 现在的问题是：当我们查询一个 Customer 时，是否也需要查询他的所有 Order？
>
> ## **2. 三种查询方式**
>
> ### **2.1 JOIN Query（一次性查询）**
>
> 通过一条 SQL Statement，同时查询 Customer 和 Order。
>
> ```
> SELECT *
> FROM t_customer c
> LEFT JOIN t_order o
> ON c.id = o.customer_id
> WHERE c.id = 1;
> ```
>
> ![Screenshot 2026-11-27 at 9.26.03 AM](../../assets/screenshot-2026-11-27-at-9-26-03-am-1246f1fe4ab3.png)
>
> 即使 Java 程序只需要 Customer 的 `name`，Order 的数据也已经被查询出来了。
>
> ### **2.2 分步查询 + Eager Loading（立即加载）**
>
> 分步查询就是把原本的一条 SQL Statement 拆成两条。
>
> 第一步：查询 Customer。
>
> ```
> SELECT * FROM t_customer WHERE id = 1;
> ```
>
> 第二步：根据 Customer 的 `id` 查询他的所有 Order。
>
> ```
> SELECT * FROM t_order WHERE customer_id = 1;
> customerMapper.findById(1)
> ```
>
> ![Screenshot 2026-11-27 at 9.26.32 AM](../../assets/screenshot-2026-11-27-at-9-26-32-am-25de70442b75.png)
>
> 虽然拆成了两条 SQL Statement，但是两条 SQL 都会立即执行。
>
> 这就是第一张图所说的 **分步查询（默认立即加载）**。
>
> ### **2.3 分步查询 + Lazy Loading（延迟加载）**
>
> 同样是拆成两条 SQL Statement，但是第二条 SQL 不会立即执行，而是等到 Java 程序真正需要 Order 数据时才执行。
>
> ```
> Customer customer = customerMapper.findById(1);
> // 执行 SQL 1：查询 Customer
> 
> customer.getName();
> // 不执行额外的 SQL
> 
> customer.getOrders();
> // 此时才执行 SQL 2：查询 Order
> customerMapper.findById(1)
> ```
>
> ![Screenshot 2026-11-27 at 9.27.08 AM](../../assets/screenshot-2026-11-27-at-9-27-08-am-6c83ec995f39.png)
>
> 如果程序始终没有调用 `getOrders()`，在没有其他触发 Lazy Loading 的操作时，第二条 SQL 就永远不需要执行。
>
> 这就是第二张图所说的 **Lazy Loading**。
>
> ## **3. 如何在 MyBatis 中实现？**
>
> 以下是一个简化的 Mapper XML 示例，使用 `<collection>` 实现分步查询。
>
> ```
> <resultMap id="customerMap" type="Customer">
>     <id column="id" property="id"/>
>     <result column="name" property="name"/>
> 
>     <collection property="orders"
>                 select="findOrdersByCustomerId"
>                 column="id"
>                 fetchType="lazy"/>
> </resultMap>
> 
> <select id="findById" resultMap="customerMap">
>     SELECT * FROM t_customer WHERE id = #{id}
> </select>
> 
> <select id="findOrdersByCustomerId" resultType="Order">
>     SELECT * FROM t_order
>     WHERE customer_id = #{customerId}
> </select>
> ```
>
> 重点理解 `<collection>` 的四个 Attribute：
>
> | Attribute                         | 作用                                     |
> | --------------------------------- | ---------------------------------------- |
> | `property="orders"`               | 将查询结果存入 Customer 的 `orders` 属性 |
> | `select="findOrdersByCustomerId"` | 指定第二步查询使用的 SQL                 |
> | `column="id"`                     | 将第一步查询结果中的 `id` 传给第二步查询 |
> | `fetchType="lazy"`                | 需要使用 `orders` 时才执行第二步查询     |
>
> 如果改成 `fetchType="eager"`，第二步查询就会立即执行。
>
> 注意： 
>
> 因为传入的参数是单个简单类型的值（例如 `Integer`），而不是一个包含多个属性的 Object。
>
> 这种情况下，MyBatis 不关心 `#{}` 中的名字，而是直接使用传入的值。
>
> 所以，以下三种写法的效果完全一样：
>
> ```
> WHERE customer_id = #{customerId}
> WHERE customer_id = #{id}
> WHERE customer_id = #{abc}
> ```
>
> 最终都会使用 `1` 作为 SQL Parameter。
>
> ## **如果想明确指定参数名称呢？**
>
> 也可以使用以下写法：
>
> ```
> <collection property="orders"
>             select="findOrdersByCustomerId"
>             column="{customerId=id}"
>             fetchType="lazy"/>
> ```
>
> 这里的 `column="{customerId=id}"` 表示：
>
> - `id`：第一步 SQL 查询结果中的 Column Name。
> - `customerId`：传给第二步查询的 Parameter Name。
>
> ## **4. 为什么需要 Lazy Loading？**
>
> 使用课件中的例子，假设我们查询 Customer 1000 次，但是只有 15 次需要使用 Order 数据。
>
> 在不考虑 Cache 等因素的情况下：
>
> ![Screenshot 2026-11-27 at 9.28.41 AM](../../assets/screenshot-2026-11-27-at-9-28-41-am-a57af9e07121.png)
>
> 这样可以减少 Database 查询、Network 数据传输，以及 Java Object 占用的 Memory。
>
> 不过，如果每次都需要 Order 数据，Lazy Loading 就不一定更有效率。
>
> ## **5. 总结**
>
> |                         | JOIN Query | Eager Loading | Lazy Loading |
> | ----------------------- | ---------- | ------------- | ------------ |
> | SQL 是否分开            | 否         | 是            | 是           |
> | 何时查询 Customer       | 立即       | 立即          | 立即         |
> | 何时查询 Order          | 立即       | 立即          | 需要时       |
> | 不使用 Order 仍然查询？ | 是         | 是            | 通常不会     |
>
> 最重要的是区分这两个概念：
>
> - **分步查询：** 将关联数据的查询拆成多条 SQL Statement，解决的是**如何查询**的问题。
> - **Lazy Loading：** 等到需要使用关联数据时，才执行对应的 SQL Statement，解决的是**何时查询**的问题。
>
> 分步查询不代表 Lazy Loading，但是在这里，分步查询是实现 Lazy Loading 的前提。

##### ① 概念和需求

为了实现延迟加载，对Customer和Order的查询必须分开，分成两步来做，才能够实现。为此，我们需要单独查询Order，也就是需要在Mapper配置文件中，单独编写查询Order集合数据的SQL语句。

##### ② 具体操作

**编写查询Customer的SQL语句**

```xml
<!--Customer selectCustomerWithLazyOrderList(Integer customerId);-->
<!-- 专门指定一条SQL语句，用来查询Customer，而且是仅仅查询Customer本身，不携带Order关联 -->
<select id="selectCustomerWithLazyOrderList" resultMap="selectCustomerWithLazyOrderListResultMap">
    select customer_id,customer_name from t_customer
    where customer_id=#{customerId}
</select>
```

**编写查询Order的SQL语句**

```xml
<!--List<Order> selectOrderListByCustomerId(Integer customerId);-->
<select id="selectOrderListByCustomerId" resultType="com.atguigu.mybatis.entity.Order">
    select order_id,order_name from t_order where customer_id=#{customerId}
</select>
```

##### ③ 引用SQL语句

```xml
<!-- orderList集合属性的映射关系，使用分步查询 -->
<!-- 在collection标签中使用select属性指定要引用的SQL语句 -->
<!-- select属性值的格式是：Mapper配置文件的名称空间.SQL语句id -->
<!-- column属性：指定Customer和Order之间建立关联关系时所依赖的字段 -->
<collection
    property="orderList"
    select="com.atguigu.mybatis.mapper.CustomerMapper.selectOrderListByCustomerId"
    column="customer_id"/>
```

执行结果如下：

```java
DEBUG 11-30 11:10:05,796 ==>  Preparing: select customer_id,customer_name from t_customer where customer_id=?   (BaseJdbcLogger.java:145) 
DEBUG 11-30 11:10:05,866 ==> Parameters: 1(Integer)  (BaseJdbcLogger.java:145) 
DEBUG 11-30 11:10:05,889 ====>  Preparing: select order_id,order_name from t_order where customer_id=?   (BaseJdbcLogger.java:145) 
DEBUG 11-30 11:10:05,890 ====> Parameters: 1(Integer)  (BaseJdbcLogger.java:145) 
DEBUG 11-30 11:10:05,895 <====      Total: 3  (BaseJdbcLogger.java:145) 
DEBUG 11-30 11:10:05,896 <==      Total: 1  (BaseJdbcLogger.java:145) 
customer = c01
order = Order{orderId=1, orderName='o1'}
order = Order{orderId=2, orderName='o2'}
order = Order{orderId=3, orderName='o3'}
```

##### ④ 各个要素之间的对应关系

![./images](../../assets/img001-1-9edb09196664.png)

#### 6.2.4 关联关系-分步查询 **Nested Select** (延迟加载)

查询到Customer的时候，不一定会使用Order的List集合数据。如果Order的集合数据始终没有使用，那么这部分数据占用的内存就浪费了。对此，我们希望不一定会被用到的数据，能够在需要使用的时候再去查询。

例如：对Customer进行1000次查询中，其中只有15次会用到Order的集合数据，那么就在需要使用时才去查询能够大幅度节约内存空间。

<span style="color:blue;font-weight:bold;">延迟加载</span>的概念：对于实体类关联的属性到<span style="color:blue;font-weight:bold;">需要使用</span>时才查询。也叫<span style="color:blue;font-weight:bold;">懒加载</span>。

> 实际上，MyBatis 提供两种配置 Lazy Loading 的方式：
>
> - **Global Configuration：** 为整个 MyBatis 的关联查询设置默认加载方式。
> - **Local Configuration：** 通过 `fetchType` 单独指定某个关联属性的加载方式。
>
> Global Configuration: 
>
> ## **1.** `lazyLoadingEnabled`
>
> 这个 Setting 用于控制是否默认开启 Lazy Loading。
>
> ```
> <settings>
>     <setting name="lazyLoadingEnabled" value="true"/>
> </settings>
> ```
>
> | Value             | 行为                   |
> | ----------------- | ---------------------- |
> | `true`            | 默认使用 Lazy Loading  |
> | `false`（默认值） | 默认使用 Eager Loading |
>
> 假设有以下 `<collection>`：
>
> ```
> <collection property="orders"
>             select="findOrdersByCustomerId"
>             column="id"/>
> ```
>
> 注意，这里没有指定 `fetchType`。
>
> 如果 `lazyLoadingEnabled=true`：
>
> ```
> Customer customer = customerMapper.findById(1);
> // 只查询 Customer
> 
> customer.getName();
> // 不查询 Order
> 
> customer.getOrders();
> // 此时才查询 Order
> ```
>
> 如果 `lazyLoadingEnabled=false`：
>
> ```
> Customer customer = customerMapper.findById(1);
> // 立即查询 Customer 和 Order
> ```
>
> ## **2.** `aggressiveLazyLoading`
>
> `Aggressive` 在这里表示比较积极地加载数据。
>
> 这个 Setting 控制的是：**已经开启 Lazy Loading 的属性，应该在什么时候被加载？**
>
> 假设 Customer 有两个关联属性：
>
> ```
> public class Customer {
>     private Integer id;
>     private String name;
> 
>     private List<Order> orders;
>     private List<Address> addresses;
> }
> ```
>
> 假设 `orders` 和 `addresses` 都使用 Lazy Loading。
>
> ### **2.1** `aggressiveLazyLoading=true`
>
> 调用 Customer 的任何普通 Method，都会触发所有尚未加载的 Lazy Properties。
>
> ```
> Customer customer = customerMapper.findById(1);
> // 只查询 Customer
> 
> customer.getName();
> // 即使只是获取 name，
> // 也会查询 orders 和 addresses
> ```
>
> ![Screenshot 2026-11-27 at 11.06.25 AM](../../assets/screenshot-2026-11-27-at-11-06-25-am-a34bd0af3107.png)
>
> ### **2.2** `aggressiveLazyLoading=false`
>
> 只有访问对应的 Lazy Property 时，才会加载该属性的数据。
>
> ```
> Customer customer = customerMapper.findById(1);
> // 只查询 Customer
> 
> customer.getName();
> // 不执行额外的 SQL
> 
> customer.getOrders();
> // 只查询 orders
> 
> customer.getAddresses();
> // 只查询 addresses
> ```
>
> ![Screenshot 2026-11-27 at 11.06.53 AM](../../assets/screenshot-2026-11-27-at-11-06-53-am-3d9f0a7ac6e5.png)
>
> 这才是我们通常希望实现的 Lazy Loading 行为。
>
> 不过，某些特殊 Method（例如 `toString()`、`equals()`、`hashCode()`）默认仍然可以触发所有 Lazy Properties 的加载，这是由另一个 Setting `lazyLoadTriggerMethods` 控制的。
>
> ## **3.区分较低版本和较高版本**
>
> 因为 MyBatis 在 3.4.2 版本修改了 `aggressiveLazyLoading` 的默认值。
>
> | Setting                 | ≤ 3.4.1 | ≥ 3.4.2 |
> | ----------------------- | ------- | ------- |
> | `lazyLoadingEnabled`    | `false` | `false` |
> | `aggressiveLazyLoading` | `true`  | `false` |
>
> 这是 MyBatis 官方文档所说明的版本差异。
>
> 因此，在旧版本中，需要配置两个 Setting：
>
> ```
> <settings>
>     <setting name="lazyLoadingEnabled" value="true"/>
>     <setting name="aggressiveLazyLoading" value="false"/>
> </settings>
> ```
>
> 而在较新的版本中，只需要：
>
> ```
> <settings>
>     <setting name="lazyLoadingEnabled" value="true"/>
> </settings>
> ```
>
> 因为 `aggressiveLazyLoading` 已经默认为 `false`。
>
> ## **4. 如何在 Spring Boot 中配置？**
>
> 如果使用传统的 MyBatis，通常在 `mybatis-config.xml` 中配置 Global Configuration。
>
> 但是在 Spring Boot 项目中，使用 MyBatis Spring Boot Starter 时，可以直接在 `application.properties` 中配置：
>
> ```
> mybatis.configuration.lazy-loading-enabled=true
> ```
>
> 也可以明确指定：
>
> ```
> mybatis.configuration.aggressive-lazy-loading=false
> ```
>
> 它们与 XML Configuration 的作用相同。
>
> | MyBatis XML Setting     | Spring Boot Property                            |
> | ----------------------- | ----------------------------------------------- |
> | `lazyLoadingEnabled`    | `mybatis.configuration.lazy-loading-enabled`    |
> | `aggressiveLazyLoading` | `mybatis.configuration.aggressive-lazy-loading` |
>
> ## **5. 那么之前的** `fetchType="lazy"` **呢？**
>
> 这是最重要的部分。
>
> 即使没有在 `application.properties` 中开启 Lazy Loading，也可以通过 `fetchType="lazy"` 为某个关联属性单独开启 Lazy Loading。
>
> ```
> <collection property="orders"
>             select="findOrdersByCustomerId"
>             column="id"
>             fetchType="lazy"/>
> ```
>
> **Local Configuration 的优先级高于 Global Configuration。**

##### ① 配置

![./images](../../assets/img020-2b48443c68d7.png)

##### ② 较低版本

在 MyBatis 全局配置文件中配置 settings

```xml
<!-- 使用 settings 对 MyBatis 全局进行设置 -->
<settings>
    <!-- 开启延迟加载功能：需要配置两个配置项 -->
    <!-- 1、将lazyLoadingEnabled设置为true，开启懒加载功能 -->
    <setting name="lazyLoadingEnabled" value="true"/>

    <!-- 2、将aggressiveLazyLoading设置为false，关闭“积极的懒加载” -->
    <setting name="aggressiveLazyLoading" value="false"/>
</settings>
```

##### ③ 较高版本

```xml
<!-- MyBatis 全局配置 -->
<settings>
    <!-- 开启延迟加载功能 -->
    <setting name="lazyLoadingEnabled" value="true"/>
</settings>
```

##### ④ Spring Boot 中的配置

![image-20250604111107504](../../assets/image-20250604111251368-403d856426cc.png)

```properties
mybatis.configuration.lazy-loading-enabled=true
```

##### ⑤ 修改 junit 测试

```java
@Test
public void testSelectCustomerWithLazyOrderListResultMap() throws Exception{
    Customer customer = customerMapper.selectCustomerWithLazyOrderList(1);
    System.out.println("customer.getCustomerName() = " + customer.getCustomerName());

    // 先指定具体的时间单位，然后再让线程睡一会儿
    TimeUnit.SECONDS.sleep(5);

    List<Order> orderList = customer.getOrderList();
    for (Order order : orderList) {
        System.out.println("order = " + order);
    }
}
```

效果：刚开始先查询Customer本身，需要用到OrderList的时候才发送SQL语句去查询

```java
DEBUG .a.m.m.C.selectCustomerWithLazyOrderList : ==>  Preparing: select customer_id,customer_name from t_customer where customer_id = ?
DEBUG .a.m.m.C.selectCustomerWithLazyOrderList : ==> Parameters: 1(Integer)
DEBUG .a.m.m.C.selectCustomerWithLazyOrderList : <==      Total: 1
customer.getCustomerName() = c01
DEBUG c.a.m.m.O.selectOrderListByCustomerId    : ==>  Preparing: select order_id, order_name from t_order where customer_id = ?
DEBUG c.a.m.m.O.selectOrderListByCustomerId    : ==> Parameters: 1(Integer)
DEBUG c.a.m.m.O.selectOrderListByCustomerId    : <==      Total: 3
order = Order(orderId=1, orderName=o1, customer=null)
order = Order(orderId=2, orderName=o2, customer=null)
order = Order(orderId=3, orderName=o3, customer=null)
```

### 6.3 关键词总结

我们是在“对多”关系中举例说明延迟加载的，在“对一”中配置方式基本一样。

| 关联关系       | 配置项关键词                                                 | 所在配置文件                                                 |
| -------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 对一           | association标签/javaType属性                                 | Mapper配置文件中的resultMap                                  |
| 对多           | collection标签/ofType属性                                    | Mapper配置文件中的resultMap                                  |
| 对一分步       | association标签/select属性                                   | Mapper配置文件中的resultMap                                  |
| 对多分步       | collection标签/select属性                                    | Mapper配置文件中的resultMap                                  |
| 延迟加载[低版] | lazyLoadingEnabled设置为true<br />aggressiveLazyLoading设置为false | MyBatis 全局配置文件中的 settings<br />和 Spring Boot 整合后就是 application.properties |
| 延迟加载[高版] | lazyLoadingEnabled设置为true                                 | MyBatis 全局配置文件中的 settings<br />和 Spring Boot 整合后就是 application.properties |

### 6.4 MyBatis配置文件解读和说明

https://mybatis.org/mybatis-3/zh_CN/configuration.html#settings

```properties
# 1. 驼峰命名映射（核心必配）
mybatis.configuration.map-underscore-to-camel-case=true
# 2. 自动映射规则（支持嵌套映射）
mybatis.configuration.auto-mapping-behavior=FULL
# 3. 控制台打印SQL（调试用）
mybatis.configuration.log-impl=org.apache.ibatis.logging.stdout.StdOutImpl
# 4. 延迟加载（性能优化）
mybatis.configuration.lazy-loading-enabled=true
#mybatis.configuration.aggressive-lazy-loading=false
# 5. SQL执行超时时间（30秒）
mybatis.configuration.default-statement-timeout=30

# 之前已配置的基础参数
spring.datasource.url=jdbc:mysql://localhost:3306/你的数据库名?useUnicode=true&characterEncoding=utf8mb4&useSSL=false&serverTimezone=Asia/Shanghai
spring.datasource.username=root
spring.datasource.password=123456
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
mybatis.type-aliases-package=com.example.demo.entity
mybatis.mapper-locations=classpath:mapper/*.xml
```

> 主要分为三个部分：
>
> | Configuration Prefix      | 作用                           |
> | ------------------------- | ------------------------------ |
> | `mybatis.configuration.*` | 控制 MyBatis 的运行行为        |
> | `spring.datasource.*`     | 配置 Database Connection       |
> | `mybatis.*`               | 配置 Mapper XML、Type Alias 等 |
>
> ## **1.** `auto-mapping-behavior`
>
> ```
> mybatis.configuration.auto-mapping-behavior=FULL
> ```
>
> 用于控制 MyBatis 在什么情况下自动将 ResultSet 中的 Column 映射到 Java Object 的 Property。
>
> 有三个可选值：
>
> | Value             | 行为                                                         |
> | ----------------- | ------------------------------------------------------------ |
> | `NONE`            | 不进行 Auto Mapping                                          |
> | `PARTIAL`（默认） | 对不包含 Nested Result Mapping 的 ResultMap 进行 Auto Mapping |
> | `FULL`            | 即使包含 Nested Result Mapping，也进行 Auto Mapping          |
>
> ## **什么是 Auto Mapping？**
>
> 假设 Database 查询返回以下 ResultSet：
>
> | id   | name | salary |
> | ---- | ---- | ------ |
> | 1    | Tom  | 5000   |
>
> Java Entity Class：
>
> ```
> public class Employee {
>     private Integer id;
>     private String name;
>     private Double salary;
> }
> ```
>
> 如果使用 Manual Mapping，我们需要明确告诉 MyBatis 每个 Column 对应哪个 Property：
>
> ```
> <resultMap id="employeeMap" type="Employee">
>     <id column="id" property="id"/>
>     <result column="name" property="name"/>
>     <result column="salary" property="salary"/>
> </resultMap>
> ```
>
> 但是，由于 Column Name 和 Property Name 相同，MyBatis 可以自动完成 Mapping。
>
> ![Screenshot 2026-11-27 at 12.59.52 PM](../../assets/screenshot-2026-11-27-at-12-59-52-pm-69db0d37d5c7.png)
>
> 这就是 Auto Mapping。
>
> 而 `auto-mapping-behavior` 控制的是：**在什么情况下，MyBatis 被允许自动完成 Mapping？**
>
> ### **什么是 Nested Result Mapping？**
>
> 例如 Employee 关联一个 Department：
>
> ```
> public class Employee {
>     private Integer id;
>     private String name;
>     private Department department;
> }
> public class Department {
>     private Integer id;
>     private String name;
> }
> ```
>
> 对应的 `resultMap`：
>
> ```
> <resultMap id="employeeMap" type="Employee">
> 
>     <id column="emp_id" property="id"/>
>     <result column="emp_name" property="name"/>
> 
>     <association property="department" javaType="Department">
>         <id column="dept_id" property="id"/>
>         <result column="dept_name" property="name"/>
>     </association>
> 
> </resultMap>
> ```
>
> 这里的 `<association>` 包含了另一个 Object 的 Mapping，这就是 Nested Result Mapping。
>
> `FULL` 允许 MyBatis 在这种情况下也尝试自动映射没有被显式配置的 Property。
>
> 但是，**不建议盲目使用** `FULL`，因为 JOIN Query 中多个 Table 可能存在相同名称的 Column，导致数据被错误映射。一般保留默认的 `PARTIAL`，对于复杂的关联关系使用显式 `resultMap` 更稳妥。
>
> ## **2.** `log-impl`
>
> ```
> mybatis.configuration.log-impl=org.apache.ibatis.logging.stdout.StdOutImpl
> ```
>
> 指定 MyBatis 使用哪个 Logging Implementation。
>
> `StdOutImpl` 是 MyBatis 提供的一个 Class，负责直接将 Log 输出到 Console。
>
> 例如执行：
>
> ```
> employeeMapper.findById(1);
> ```
>
> Console 会显示类似：
>
> ```
> ==> Preparing: SELECT * FROM t_employee WHERE id = ?
> ==> Parameters: 1(Integer)
> <== Columns: id, name, salary
> <== Row: 1, Tom, 5000
> <== Total: 1
> ```
>
> 这样可以看到 MyBatis 实际执行的 SQL、传入的 Parameter 和查询结果，方便 Debugging。
>
> 不过，在 Spring Boot 项目中，更常见的做法是使用默认的 SLF4J + Logback，并配置 Logging Level：
>
> ```
> logging.level.com.example.demo.mapper=DEBUG
> ```
>
> `StdOutImpl` 更适合简单的学习和 Debugging，不适合正式的 Production Environment。
>
> ## **3.** `default-statement-timeout`
>
> ```
> mybatis.configuration.default-statement-timeout=30
> ```
>
> 设置 SQL Statement 默认的 Timeout，单位为秒。
>
> 例如，一个 SQL Statement 执行得非常慢，JDBC Driver 可以在超过 Timeout 后抛出 Exception，而不是无限等待。
>
> ![Screenshot 2026-11-27 at 12.58.09 PM](../../assets/screenshot-2026-11-27-at-12-58-09-pm-dfd11698edf0.png)
>
> 也可以为某个 SQL Statement 单独指定 Timeout：
>
> ```
> <select id="findAll" resultType="Employee" timeout="60">
>     SELECT * FROM t_employee
> </select>
> ```
>
> Local Configuration 会覆盖 Global Configuration。
>
> 具体的 Timeout 行为取决于 JDBC Driver。MyBatis 默认没有设置 `defaultStatementTimeout`。

## 7. MyBatis-Plus 进阶和实战

### 7.1 MyBatis-Plus 介绍 & 快速入门

#### 7.1.1 框架概述

> **7.1.1 什么是 MyBatis-Plus？**
>
> MyBatis-Plus（简称 MP）是一个基于 MyBatis 开发的增强工具（Enhancement Tool），主要目的是减少重复代码，简化数据库操作，提高开发效率。
>
> 在学习 MyBatis 时，你应该已经发现，即使是非常简单的 CRUD 操作，我们也需要编写 Mapper Interface 和对应的 SQL。
>
> 但是这些操作其实非常相似，只是操作的 Table、Column 和数据不同。
>
> 因此，MyBatis-Plus 将这些常用的操作封装起来，让开发者可以直接调用现成的方法，而不需要自己重复编写 SQL。
>
> **7.1.2 MyBatis-Plus 与 MyBatis 的关系**
>
> ![Screenshot 2026-11-28 at 10.42.48 AM](../../assets/screenshot-2026-11-28-at-10-42-48-am-03f603b5d412.png)
>
> MyBatis-Plus 并不是用来取代 MyBatis 的，而是在 MyBatis 的基础上提供额外功能。
>
> 原本 MyBatis 提供的功能仍然可以使用，例如：
>
> - Mapper XML
> - Dynamic SQL
> - Result Mapping
> - `<association>` 和 `<collection>`
> - 自定义 SQL
> - Lazy Loading
>
> **MyBatis-Plus = MyBatis 的能力 + 额外的便利功能。**
>
> 上图展示的是使用 MyBatis-Plus 增强功能时的简化关系，并不意味着所有 MyBatis 操作都必须经过 MyBatis-Plus。
>
> **7.1.3 为什么需要 MyBatis-Plus？**
>
> 假设我们有一个 `user` Table，对应的 Entity Class 如下：
>
> ```
> public class User {
>     private Long id;
>     private String name;
>     private Integer age;
> }
> ```
>
> **① 使用普通 MyBatis**
>
> 首先编写 Mapper Interface：
>
> ```
> public interface UserMapper {
>     User selectById(Long id);
> 
>     List<User> selectAll();
> 
>     int insert(User user);
> 
>     int update(User user);
> 
>     int deleteById(Long id);
> }
> ```
>
> 然后在 Mapper XML 中编写对应的 SQL，例如：
>
> ```
> <select id="selectById" resultType="User">
>     SELECT * FROM user WHERE id = #{id}
> </select>
> 
> <delete id="deleteById">
>     DELETE FROM user WHERE id = #{id}
> </delete>
> ```
>
> 如果有 20 个 Table，就可能需要为 20 个 Mapper 重复编写类似的 CRUD 操作。
>
> **② 使用 MyBatis-Plus**
>
> 只需要让 Mapper Interface 继承 MyBatis-Plus 提供的 `BaseMapper`：
>
> ```
> public interface UserMapper extends BaseMapper<User> {
> }
> ```
>
> 现在就可以直接调用：
>
> ```
> userMapper.selectById(1L);
> 
> userMapper.selectList(null);
> 
> userMapper.insert(user);
> 
> userMapper.updateById(user);
> 
> userMapper.deleteById(1L);
> ```
>
> 你不需要为这些基本操作编写 Mapper XML 或 SQL。
>
> 这是因为 MyBatis-Plus 会根据 `User` Entity Class 的信息，在初始化过程中自动生成并注册常用的 SQL Mapping。
>
> 底层仍然由 MyBatis 执行 SQL。
>
> **7.1.4 MyBatis-Plus 的主要功能**
>
> **① 无侵入（Non-invasive）**
>
> 意思是引入 MyBatis-Plus 后，不需要重新编写原有的 MyBatis 代码。
>
> 例如，你之前编写的：
>
> ```
> public interface UserMapper extends BaseMapper<User> {
>     List<User> findActiveUsers();
> }
> ```
>
> 其中：
>
> - `BaseMapper<User>` 提供 MyBatis-Plus 的通用方法。
> - `findActiveUsers()` 是自己定义的 MyBatis 方法，仍然可以通过 Mapper XML 编写对应的 SQL。
>
> 两者可以同时使用。不过，项目仍然需要正确配置 MyBatis-Plus 的 Dependency 和相关组件。
>
> **② 损耗小（Low Overhead）**
>
> MyBatis-Plus 在 Application 启动时，会自动生成并注册基本的 CRUD SQL Mapping。
>
> 运行时仍然利用 MyBatis 执行 SQL，因此基本 CRUD 操作通常不会产生明显的额外 Performance Overhead，但并不代表所有额外功能都没有性能成本。
>
> **③ 通用 Mapper 和通用 Service**
>
> MyBatis-Plus 提供了一些已经定义好常用方法的 Interface。
>
> | Interface       | 所属 Layer    | 作用                                |
> | --------------- | ------------- | ----------------------------------- |
> | `BaseMapper<T>` | Mapper Layer  | 提供基本 CRUD 操作                  |
> | `IService<T>`   | Service Layer | 封装常用数据库操作，包括 Batch 操作 |
>
> 例如，`BaseMapper` 提供：
>
> | Method          | 对应 SQL 操作     |
> | --------------- | ----------------- |
> | `insert()`      | `INSERT`          |
> | `deleteById()`  | `DELETE`          |
> | `updateById()`  | `UPDATE`          |
> | `selectById()`  | `SELECT`          |
> | `selectList()`  | 查询多条记录      |
> | `selectCount()` | `SELECT COUNT(*)` |
>
> 这些方法不需要自己实现。
>
> **④ 条件构造器（Wrapper）**
>
> 假设我们想查询年龄大于等于 18，而且 status 为 active 的用户。
>
> 普通 MyBatis 需要编写 SQL：
>
> ```
> SELECT * FROM user
> WHERE age >= 18 AND status = 'active';
> ```
>
> MyBatis-Plus 提供 `QueryWrapper`，允许我们通过 Java Method 构建 SQL 条件：
>
> ```
> QueryWrapper<User> wrapper = new QueryWrapper<>();
> 
> wrapper.ge("age", 18)
>        .eq("status", "active");
> 
> List<User> users = userMapper.selectList(wrapper);
> ```
>
> MyBatis-Plus 会根据 Wrapper 中的条件生成相应的 SQL。
>
> | Method   | SQL Operator |
> | -------- | ------------ |
> | `eq()`   | `=`          |
> | `ne()`   | `!=`         |
> | `gt()`   | `>`          |
> | `ge()`   | `>=`         |
> | `lt()`   | `<`          |
> | `le()`   | `<=`         |
> | `like()` | `LIKE`       |
> | `in()`   | `IN`         |
>
> Wrapper 本质上就是一个用于构建 SQL 条件的 Object。
>
> **⑤ 支持 Lambda 形式调用**
>
> 刚才的 `QueryWrapper` 使用 String 指定 Column Name：
>
> ```
> wrapper.ge("age", 18);
> ```
>
> 但是如果不小心拼写错误：
>
> ```
> wrapper.ge("aeg", 18);
> ```
>
> Java Compiler 不会发现这个错误，因为 `"aeg"` 只是一个合法的 String。
>
> 因此，MyBatis-Plus 提供了 `LambdaQueryWrapper`：
>
> ```
> LambdaQueryWrapper<User> wrapper =
>         new LambdaQueryWrapper<>();
> 
> wrapper.ge(User::getAge, 18)
>        .eq(User::getStatus, "active");
> 
> List<User> users = userMapper.selectList(wrapper);
> ```
>
> `User::getAge` 是 Java 的 Method Reference。
>
> MyBatis-Plus 会根据 Getter Method 找到对应的 Entity Property，再根据 Mapping 信息找到 Database Column。
>
> 这样可以减少 Column Name 拼写错误，也方便以后进行 Refactoring。
>
> **⑥ 支持 Primary Key 自动生成**
>
> 在新增数据时，MyBatis-Plus 可以根据配置自动生成 Primary Key，或者让 Database 负责生成。
>
> ```
> @TableId(type = IdType.AUTO)
> private Long id;
> ```
>
> 常用的 Primary Key Strategy：
>
> | Strategy      | 作用                                                      |
> | ------------- | --------------------------------------------------------- |
> | `AUTO`        | 由 Database 自动生成，例如 MySQL AUTO_INCREMENT           |
> | `INPUT`       | 由开发者手动提供 ID                                       |
> | `ASSIGN_ID`   | 由 MyBatis-Plus 自动生成 ID，默认使用 Snowflake Algorithm |
> | `ASSIGN_UUID` | 由 MyBatis-Plus 自动生成 UUID                             |
>
> 例如，使用 `ASSIGN_ID` 时，即使没有调用 `user.setId()`，MyBatis-Plus 也可以在执行 `INSERT` 前为 Entity Object 分配 ID。
>
> 这与 Database 的 `SEQUENCE` 不完全相同。
>
> **⑦ 支持 ActiveRecord 模式**
>
> ActiveRecord（AR）是一种 Design Pattern，其特点是 **Entity Object 本身就拥有操作 Database 的方法。**
>
> 一般的 Mapper 模式：
>
> ```
> User user = new User();
> user.setName("Alice");
> 
> userMapper.insert(user);
> ```
>
> ActiveRecord 模式则让 Entity Class 继承 `Model`：
>
> ```
> public class User extends Model<User> {
>     private Long id;
>     private String name;
> }
> ```
>
> 然后直接通过 Entity Object 操作 Database：
>
> ```
> User user = new User();
> user.setName("Alice");
> 
> user.insert();
> ```
>
> ![Screenshot 2026-11-28 at 10.46.37 AM](../../assets/screenshot-2026-11-28-at-10-46-37-am-f09b45bbbd0e.png)
>
> 注意：ActiveRecord 只是提供了不同的调用方式，底层仍然依赖 MyBatis-Plus 的 Mapper 和 MyBatis。
>
> 在 Controller-Service-Mapper 架构中，继续使用 Mapper Pattern 就可以，不必特意使用 ActiveRecord。
>
> **⑧ 支持自定义全局通用操作（SQL Injector）**
>
> 假设你希望所有 Mapper 都拥有一个自定义的方法：
>
> ```
> insertBatch();
> ```
>
> 而不是在每一个 Mapper 中重复编写这个方法。
>
> MyBatis-Plus 提供 SQL Injector 机制，允许开发者定义自己的通用 SQL 方法，并将它们注册到需要的 Mapper 中。
>
> 可以理解为：**扩展 MyBatis-Plus 原本提供的** `BaseMapper` **功能。**
>
> 这是比较高级的功能，初学阶段暂时不需要掌握。
>
> **⑨ Code Generator**
>
> 假设 Database 中已经存在一个 `user` Table。
>
> MyBatis-Plus 的 Code Generator 可以根据 Database Table 的结构自动生成 Java 文件：
>
> ![Screenshot 2026-11-28 at 10.47.15 AM](../../assets/screenshot-2026-11-28-at-10-47-15-am-8a012d5a3436.png)
>
> 这样就不需要手动创建大量结构相似的 Java Class 和 Interface。
>
> 需要注意的是，它主要生成基础代码（Boilerplate Code），具体的 Business Logic 仍然需要开发者实现。
>
> ### **⑩ Pagination Plugin**
>
> Pagination 是指将大量数据分成多个 Page，每次只查询其中一页的数据。
>
> 例如，Database 中有 1,000 个用户，每页显示 10 个用户。
>
> 普通 MyBatis 中，你需要自己编写 Pagination SQL：
>
> ```
> SELECT * FROM user LIMIT 10 OFFSET 20;
> ```
>
> 使用 MyBatis-Plus：
>
> ```
> Page<User> page = new Page<>(3, 10);
> 
> userMapper.selectPage(page, null);
> ```
>
> 表示查询第 3 页，每页 10 条记录。
>
> ![Screenshot 2026-11-28 at 10.47.49 AM](../../assets/screenshot-2026-11-28-at-10-47-49-am-8773345b1fb3.png)
>
> 这属于 Physical Pagination，即直接在 Database 层面限制查询的记录数量，而不是把 1,000 条记录全部加载到 Java Memory 中再进行分割。
>
> MyBatis-Plus 也可以针对不同 DBMS 生成相应的 Pagination SQL，因为 MySQL、Oracle 和 SQL Server 的 Pagination Syntax 不一定相同。
>
> 使用前需要配置 `PaginationInnerInterceptor`。
>
> **⑪ SQL Performance Analysis**
>
> 用于查看执行的 SQL Statement，以及 SQL 的 Execution Time。
>
> 例如：
>
> ```
> SQL: SELECT * FROM user WHERE id = 1
> Execution Time: 5 ms
> 
> SQL: SELECT * FROM orders WHERE status = 'pending'
> Execution Time: 2350 ms
> ```
>
> 开发者可以通过这些信息发现 Slow Query，并进一步优化 SQL。
>
> **版本注意：** 你提供的教材提到内置 Performance Analysis Plugin，但是旧版的 `PerformanceInterceptor` 已经被移除，现在官方建议使用 `P6Spy`。
>
> **⑫ 全表操作拦截（Block Attack Interceptor）**
>
> 假设开发者原本只想删除 ID 为 1 的用户：
>
> ```
> DELETE FROM user WHERE id = 1;
> ```
>
> 但是不小心忘记编写 `WHERE`：
>
> ```
> DELETE FROM user;
> ```
>
> 这会导致整个 Table 的数据被删除。
>
> MyBatis-Plus 提供 `BlockAttackInnerInterceptor`，配置后可以拦截没有有效条件的全表 `UPDATE` 和 `DELETE` 操作。
>
> | SQL                                     | 执行结果 |
> | --------------------------------------- | -------- |
> | `DELETE FROM user WHERE id = 1`         | 允许     |
> | `DELETE FROM user`                      | 拦截     |
> | `UPDATE user SET age = 20`              | 拦截     |
> | `UPDATE user SET age = 20 WHERE id = 1` | 允许     |
>
> 不过，它并不能防止所有错误的数据修改，也不能替代 Authorization 或其他 Security Validation。

[mybatis-plus中文网](https://baomidou.com/)

[MyBatis-Plus](https://github.com/baomidou/mybatis-plus) 是一个 [MyBatis](https://www.mybatis.org/mybatis-3/) 的增强工具，在 MyBatis 的基础上只做增强不做改变，为简化开发、提高效率而生。

愿景

我们的愿景是成为 MyBatis 最好的搭档，就像 **魂斗罗** 中的 1P、2P，基友搭配，效率翻倍。

<img src="../../assets/relationship-with-mybatis-0679685ffd60.webp" alt="Relationship Between MyBatis and MyBatis-Plus" style="zoom: 50%;" />

- **无侵入**：只做增强不做改变，引入它不会对现有工程产生影响，如丝般顺滑
- **损耗小**：启动即会自动注入基本 CRUD，性能基本无损耗，直接面向对象操作
- **强大的 CRUD 操作**：内置通用 Mapper、通用 Service，仅仅通过少量配置即可实现单表大部分 CRUD 操作，更有强大的条件构造器，满足各类使用需求
- **支持 Lambda 形式调用**：通过 Lambda 表达式，方便的编写各类查询条件，无需再担心字段写错
- **支持主键自动生成**：支持多达 4 种主键策略（内含分布式唯一 ID 生成器 - Sequence），可自由配置，完美解决主键问题
- **支持 ActiveRecord 模式**：支持 ActiveRecord 形式调用，实体类只需继承 Model 类即可进行强大的 CRUD 操作
- **支持自定义全局通用操作**：支持全局通用方法注入（ Write once, use anywhere ）
- **内置代码生成器**：采用代码或者 Maven 插件可快速生成 Mapper 、 Model 、 Service 、 Controller 层代码，支持模板引擎，更有超多自定义配置等您来使用
- **内置分页插件**：基于 MyBatis 物理分页，开发者无需关心具体操作，配置好插件之后，写分页等同于普通 List 查询
- **分页插件支持多种数据库**：支持 MySQL、MariaDB、Oracle、DB2、H2、HSQL、SQLite、Postgre、SQLServer 等多种数据库
- **内置性能分析插件**：可输出 SQL 语句以及其执行时间，建议开发测试时启用该功能，能快速揪出慢查询
- **内置全局拦截插件**：提供全表 delete 、 update 操作智能分析阻断，也可自定义拦截规则，预防误操作

#### 7.1.2 快速入门案例

##### 7.1.2.1 数据库准备

首先在数据库中准备一张表，为后序的学习做准备。

1. **创建数据库**

   在MySQL中创建一个数据库`hello_mp`

   ```sql
   CREATE DATABASE hello_mp CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
   ```

2. **创建表**

   在`hello_mp`库中创建一张表`user`

   ```sql
   CREATE TABLE t_tiger(
       tiger_id INT AUTO_INCREMENT PRIMARY KEY, -- 老虎ID（主键）
       tiger_name CHAR(100) NOT NULL,          -- 老虎名称（非空）
       tiger_age INT,                          -- 老虎年龄
       tiger_salary DOUBLE                     -- 模拟薪资（测试用）
   );
   ```

3. **插入数据**

   ```sql
   INSERT INTO t_tiger (tiger_name, tiger_age, tiger_salary)
   VALUES ('王虎', 5, 500.00),
          ('李虎', 3, 800.50),
          ('张虎', 7, 200.75),
          ('赵虎', 4, 200.25),
          ('刘虎', 6, 900.00);
   ```

##### 7.1.2.2 准备项目

MyBatis-Plus 与 Spring Boot 的集成十分简单，具体操作如下

提前创建好一个 Spring Boot 项目，然后在项目中引入 MyBatis-Plus 依赖

本案例完整的`pom.xml`文件如下

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.0.5</version>
        <relativePath/> <!-- lookup parent from repository -->
    </parent>
    <groupId>com.atguigu</groupId>
    <artifactId>hello-mp</artifactId>
    <version>0.0.1-SNAPSHOT</version>
    <name>hello-mp</name>
    <description>hello-mp</description>
    <properties>
        <java.version>17</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-test</artifactId>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>com.baomidou</groupId>
            <artifactId>mybatis-plus-boot-starter</artifactId>
            <version>3.5.3.2</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
```

**配置`application.yml`文件**

配置数据库相关内容如下

```yml
spring:
  datasource:
    driver-class-name: com.mysql.cj.jdbc.Driver
    username: root
    password: 123456
    url: jdbc:mysql://192.168.10.101:3306/hello_mp?useUnicode=true&characterEncoding=utf-8&serverTimezone=GMT%2b8
```

##### 7.1.2.3 准备实体类

创建与`t_tiger`表相对应的实体类，替换原有`User`类，字段与表结构完全匹配：

```java
@Data
@TableName("t_tiger") // 核心修改：指定数据库表名为t_tiger
public class Tiger {

    // 核心修改：主键字段匹配t_tiger表的tiger_id，类型为Integer（表是INT类型）
    @TableId(value = "tiger_id", type = IdType.AUTO)
    private Integer tigerId;

    // 核心修改：匹配表的tiger_name字段
    @TableField("tiger_name")
    private String tigerName;

    // 核心修改：匹配表的tiger_age字段
    @TableField("tiger_age")
    private Integer tigerAge;

    // 核心修改：匹配表的tiger_salary字段（DOUBLE类型）
    @TableField("tiger_salary")
    private Double tigerSalary;
}
```

关键说明：

1. `@TableName("t_tiger")`：必须指定实际数据库表名，与创建的`t_tiger`表一致；
2. 字段映射：`@TableField`注解值与表字段名完全匹配（如`tiger_name`），实体类属性用驼峰命名（`tigerName`）符合 Java 规范；
3. 主键类型：表中`tiger_id`是`INT`类型，实体类对应`Integer`（而非原 Long），主键策略`IdType.AUTO`适配自增规则。

##### 7.1.2.4 设计 TigerMapper

创建`TigerMapper`接口，继承`BaseMapper<T>`并指定泛型为改造后的`Tiger`实体类：

```java
// 核心修改：泛型替换为Tiger，对应新实体类
// @Mapper 
public interface TigerMapper extends BaseMapper<Tiger> {
}
```

**知识点**：

若 Mapper 接口过多，可不用逐一配置`@Mapper`注解，而使用`@MapperScan`注解指定包扫描路径进行统一管理，例如（仅修改包路径，若路径不变则无需改）：

```java
@SpringBootApplication
// 注意：若Mapper放在com.atguigu.hellomp.mapper下，路径无需改；若改名需同步调整
@MapperScan("com.atguigu.hellomp.mapper") 
public class HelloMpApplication {
    public static void main(String[] args) {
        SpringApplication.run(HelloMpApplication.class, args);
    }
}
```

##### 7.1.2.5 测试 mybatis-plus 效果

创建`TigerMapperTest`测试类,所有操作适配`t_tiger`表：

```java
@SpringBootTest
class TigerMapperTest {

    // 核心修改：注入TigerMapper
    @Autowired
    private TigerMapper tigerMapper;

    // 测试查询所有老虎数据
    @Test
    public void testSelectList() {
        List<Tiger> tigers = tigerMapper.selectList(null);
        tigers.forEach(System.out::println);
    }

    // 测试根据ID查询老虎
    @Test
    public void testSelectById() {
        // 核心修改：ID类型为Integer（匹配表的INT类型），测试数据用1（对应插入的第一条数据）
        Tiger tiger = tigerMapper.selectById(1);
        System.out.println(tiger);
    }

    // 测试新增老虎数据
    @Test
    public void testInsert() {
        Tiger tiger = new Tiger();
        tiger.setTigerName("钱虎"); // 匹配表的tiger_name字段
        tiger.setTigerAge(8);       // 匹配表的tiger_age字段
        tiger.setTigerSalary(600.00); // 匹配表的tiger_salary字段
        tigerMapper.insert(tiger);
    }

    // 测试根据ID更新老虎数据
    @Test
    public void testUpdateById() {
        Tiger tiger = tigerMapper.selectById(1);
        tiger.setTigerName("王虎-更新"); // 修改名称
        tigerMapper.updateById(tiger);
    }

    // 测试根据ID删除老虎数据
    @Test
    public void testDeleteById() {
        // 注意：测试删除后可重新插入数据，避免影响其他测试
        tigerMapper.deleteById(1);
    }
}
```

**测试说明：**

1. 运行`testSelectList`：可查询到插入的 5 条测试老虎数据；
2. 运行`testSelectById(1)`：可查询到 ID 为 1 的 “王虎” 数据；
3. 运行`testInsert`：新增 “钱虎” 数据到`t_tiger`表；
4. 运行`testUpdateById`：更新 ID 为 1 的老虎名称；
5. 运行`testDeleteById`：删除 ID 为 1 的老虎数据（测试后建议恢复）。

### 7.2 基础注解说明

在学习 MyBatis 时，我们需要自己编写 SQL，因此 MyBatis 可以从 SQL 中知道要操作哪个 Database Table、哪些 Columns。

但是在 MyBatis-Plus 中，我们只需要调用：

```
tigerMapper.selectById(1);
```

MyBatis-Plus 就会自动生成类似以下的 SQL：

```
SELECT * FROM t_tiger WHERE tiger_id = 1;
```

这里就产生了几个问题：

- MyBatis-Plus 怎么知道要操作 `t_tiger` Table？
- 怎么知道 `tiger_id` 是 Primary Key？
- 怎么知道 Java 中的 `tigerName` 对应 Database 中的 `tiger_name`？

为了解决这些问题，MyBatis-Plus 提供了三个基础 Annotations：

![Screenshot 2026-11-28 at 1.00.49 PM](../../assets/screenshot-2026-11-28-at-1-00-49-pm-bcd1fbb97874.png)

MyBatis-Plus 通过 Annotations 建立 Entity Class 与 Database Table 之间的 Mapping。

#### 7.2.1 @TableName：实体类关联数据库表

**作用：告诉 MyBatis-Plus，这个 Entity Class 对应哪个 Database Table。**

假设 Database 中有一个 Table：

```
CREATE TABLE t_tiger (
    tiger_id INT AUTO_INCREMENT PRIMARY KEY,
    tiger_name VARCHAR(100),
    tiger_age INT,
    tiger_salary DOUBLE
);
```

而 Java 中的 Entity Class 是：

```
@TableName("t_tiger")
public class Tiger {
    private Integer tigerId;
    private String tigerName;
    private Integer tigerAge;
    private Double tigerSalary;
}
```

这里的：

```
@TableName("t_tiger")
```

就是告诉 MyBatis-Plus：

> 当我操作 `Tiger` Entity 时，请操作 Database 中的 `t_tiger` Table。

**Annotation Attributes**

| Attribute | 作用                              |
| --------- | --------------------------------- |
| `value`   | 指定 Table Name                   |
| `schema`  | 指定 Table 所属的 Database Schema |

以下两种写法完全等价：

```
@TableName(value = "t_tiger")
@TableName("t_tiger")
```

因为 Java Annotation 允许在只指定 `value` 时省略 `value =`。

**如果不写** `@TableName` **会怎样？**

MyBatis-Plus 会根据 Class Name 和默认命名规则推断 Table Name。

| Entity Class  | 默认推断的 Table Name |
| ------------- | --------------------- |
| `Tiger`       | `tiger`               |
| `User`        | `user`                |
| `SysUser`     | `sys_user`            |
| `OrderDetail` | `order_detail`        |

所以，如果你的 Table Name 本身就是 `tiger`，就不需要写 `@TableName`。

**Global Configuration**

假设项目中所有 Table 都有 `t_` Prefix：

```
t_tiger
t_user
t_order
t_product
```

你可以在 `application.properties` 中配置：

```
mybatis-plus.global-config.db-config.table-prefix=t_
```

这样 MyBatis-Plus 就会自动添加 Prefix，不需要在每一个 Entity Class 上编写 `@TableName`。

#### 7.2.2 @TableId：标识主键字段

**作用：告诉 MyBatis-Plus 哪一个 Field 是 Primary Key，以及如何生成 Primary Key 的值。**

```
@TableName("t_tiger")
public class Tiger {

    @TableId(value = "tiger_id", type = IdType.AUTO)
    private Integer tigerId;

    private String tigerName;
}
```

这里提供了两个信息：

| Attribute            | 含义                                  |
| -------------------- | ------------------------------------- |
| `value = "tiger_id"` | 对应 Database 中的 `tiger_id` Column  |
| `type = IdType.AUTO` | 由 Database 自动生成 Primary Key 的值 |

**什么是 ID Generation Strategy？**

当我们向 Database 插入一条新的 Record 时，需要决定由谁负责生成 Primary Key 的值，以及如何生成。

这就是 ID Generation Strategy。

MyBatis-Plus 提供了以下几种 Strategy。

**①** `IdType.AUTO`

由 **Database** 自动生成 ID。

例如，MySQL 中的 Column：

```
tiger_id INT AUTO_INCREMENT PRIMARY KEY
```

Java Entity：

```
@TableId(type = IdType.AUTO)
private Integer tigerId;
```

执行：

```
Tiger tiger = new Tiger();
tiger.setTigerName("Tom");

tigerMapper.insert(tiger);

System.out.println(tiger.getTigerId());
```

![Screenshot 2026-11-28 at 1.11.35 PM](../../assets/screenshot-2026-11-28-at-1-11-35-pm-a4f55f30eddb.png)

注意，`IdType.AUTO` 不会自动给 Database Column 添加 `AUTO_INCREMENT`，你必须提前配置好 Database Table。

**②** `IdType.ASSIGN_ID`

由 **MyBatis-Plus** 自动生成 ID，而不是由 Database 生成。

```
@TableId(type = IdType.ASSIGN_ID)
private Long tigerId;
```

生成的 ID 可能类似：

```
1994682938475638784
```

默认使用 Snowflake Algorithm 生成 ID。

**什么是 Snowflake Algorithm？**

它是一种 Distributed ID Generation Algorithm，利用时间、机器标识和序列号等信息生成 ID，使不同 Server 能够独立生成不重复的 ID。

常用于 Distributed Systems。

**③** `IdType.ASSIGN_UUID`

由 MyBatis-Plus 自动生成 UUID（Universally Unique Identifier）。

```
@TableId(type = IdType.ASSIGN_UUID)
private String tigerId;
```

例如：

```
550e8400e29b41d4a716446655440000
```

与 `ASSIGN_ID` 不同，这里使用的是 `String` 类型的 ID。

**④** `IdType.INPUT`

由 Developer 自己提供 ID。

```
@TableId(type = IdType.INPUT)
private Integer tigerId;
```

例如：

```
Tiger tiger = new Tiger();

tiger.setTigerId(100);
tiger.setTigerName("Tom");

tigerMapper.insert(tiger);
```

MyBatis-Plus 不负责生成 ID，而是使用你提供的 `100`。

**⑤** `IdType.NONE`

没有为当前 Field 单独指定 ID Generation Strategy，而是使用 Global Configuration。

```
@TableId(type = IdType.NONE)
private Integer tigerId;
```

**五种 ID Generation Strategy 对比**

| IdType        | 谁生成 ID？                 | ID 示例               |
| ------------- | --------------------------- | --------------------- |
| `AUTO`        | Database                    | `1, 2, 3`             |
| `ASSIGN_ID`   | MyBatis-Plus                | `1994682938475638784` |
| `ASSIGN_UUID` | MyBatis-Plus                | `"550e8400..."`       |
| `INPUT`       | Developer                   | `100`                 |
| `NONE`        | 取决于 Global Configuration | 取决于配置            |

**Global Configuration**

如果整个项目都使用 Database 的 `AUTO_INCREMENT`，可以统一配置：

```
mybatis-plus.global-config.db-config.id-type=auto
```

这样就不需要在每个 `@TableId` 中重复指定 `type = IdType.AUTO`。

#### 7.2.3 @TableField：标识普通字段

**作用：告诉 MyBatis-Plus，Entity Class 中的普通 Field 应该如何与 Database Column 对应，以及如何参与 CRUD。**

**①** `value` **— 指定 Column Name**

```
@TableField(value = "tiger_name")
private String name;
```

告诉 MyBatis-Plus：

![Screenshot 2026-11-28 at 1.30.02 PM](../../assets/screenshot-2026-11-28-at-1-30-02-pm-3186689dd317.png)

如果 Field Name 已经符合默认的 `camelCase` 与 `snake_case` Mapping 规则：

```
@TableField("tiger_name")
private String tigerName;
```

就可以直接省略整个 Annotation：

```
private String tigerName;
```

因为 MyBatis-Plus 默认支持这种 Mapping。

**②** `exist` **— Database 中是否存在这个 Column**

假设你的 Entity Class 中有以下 Field：

```
public class Tiger {
    private Integer tigerId;
    private String tigerName;
    private Integer tigerAge;
    private String tempRemark;
}
```

但是 Database 中只有：

| tiger_id | tiger_name | tiger_age |
| -------- | ---------- | --------- |
| 1        | Tom        | 5         |

`tempRemark` 只是 Java 程序中临时使用的 Field，不需要存入 Database。

如果不进行额外配置，MyBatis-Plus 可能生成：

```
SELECT tiger_id, tiger_name, tiger_age, temp_remark
FROM t_tiger;
```

这会产生 SQL Error，因为 `temp_remark` Column 不存在。

**解决方法：**

```
@TableField(exist = false)
private String tempRemark;
```

MyBatis-Plus 就会知道这个 Field 不属于 Database Table，在自动生成 CRUD SQL 时忽略它。

**③** `select` **— 是否参与 SELECT**

```
@TableField(select = false)
private Double tigerSalary;
```

假设 Database 中存在以下数据：

![Screenshot 2026-11-28 at 1.30.40 PM](../../assets/screenshot-2026-11-28-at-1-30-40-pm-0399ce3ecdb9.png)

MyBatis-Plus 自动生成的 SQL 类似：

```
SELECT tiger_id, tiger_name, tiger_age
FROM t_tiger
WHERE tiger_id = 1;
```

注意：`select = false` 只影响 MyBatis-Plus 默认生成的 SELECT Columns，不影响 INSERT 和 UPDATE，也不会限制你手动编写的 SQL。

`exist = false` **vs** `select = false`

这两个 Attribute 很容易混淆。

|                          | `exist = false` | `select = false`       |
| ------------------------ | --------------- | ---------------------- |
| Database Column 是否存在 | 不对应 Column   | 存在                   |
| 默认 SELECT              | 不参与          | 不参与                 |
| INSERT                   | 不参与          | 可以参与               |
| UPDATE                   | 不参与          | 可以参与               |
| 使用场景                 | 临时 Field      | 默认不需要查询的 Field |

**④** `fill` **— Automatic Field Filling**

在实际开发中，我们经常会有以下 Columns：

```
create_time
update_time
```

我们希望：

- INSERT 时自动设置 `createTime`。
- INSERT 或 UPDATE 时自动设置 `updateTime`。

MyBatis-Plus 提供了 `fill` Attribute：

```
@TableField(fill = FieldFill.INSERT)
private LocalDateTime createTime;

@TableField(fill = FieldFill.INSERT_UPDATE)
private LocalDateTime updateTime;
```

| FieldFill       | 作用                     |
| --------------- | ------------------------ |
| `DEFAULT`       | 不进行 Automatic Filling |
| `INSERT`        | INSERT 时填充            |
| `UPDATE`        | UPDATE 时填充            |
| `INSERT_UPDATE` | INSERT 和 UPDATE 时填充  |

**注意：** 单独使用 `fill` 不会自动生成时间，你还需要配置 `MetaObjectHandler`，告诉 MyBatis-Plus 具体要填入什么值. 现阶段理解其用途即可。

#### **7.2.4 完整代码示例**

把以上三个 Annotations 组合起来：

```
@Data
@TableName("t_tiger")
public class Tiger {

    @TableId(value = "tiger_id", type = IdType.AUTO)
    private Integer tigerId;

    @TableField("tiger_name")
    private String tigerName;

    @TableField("tiger_age")
    private Integer tigerAge;

    @TableField(value = "tiger_salary", select = false)
    private Double tigerSalary;

    @TableField(exist = false)
    private String tempRemark;
}
```

由于 MyBatis-Plus 默认支持 `camelCase` 与 `snake_case` Mapping，实际上可以简化成：

```
@Data
@TableName("t_tiger")
public class Tiger {

    @TableId(type = IdType.AUTO)
    private Integer tigerId;

    private String tigerName;

    private Integer tigerAge;

    @TableField(select = false)
    private Double tigerSalary;

    @TableField(exist = false)
    private String tempRemark;
}
```

两种写法在默认 Mapping 配置下效果相同。

#### **7.2.5 总结**

| Annotation    | 使用位置          | 核心作用                                   |
| ------------- | ----------------- | ------------------------------------------ |
| `@TableName`  | Class             | 指定 Database Table                        |
| `@TableId`    | Primary Key Field | 指定 Primary Key 和 ID Generation Strategy |
| `@TableField` | 普通 Field        | 指定 Column Mapping 和 CRUD 行为           |

| Attribute | 核心作用                       |
| --------- | ------------------------------ |
| `value`   | 对应哪个 Table 或 Column       |
| `type`    | 如何生成 ID                    |
| `exist`   | 是否对应 Database Column       |
| `select`  | 是否参与默认 SELECT            |
| `fill`    | 什么时候进行 Automatic Filling |

**从 First Principles 理解：这些 Annotations 本质上就是提供给 MyBatis-Plus 的 Metadata。**

MyBatis-Plus 读取这些 Metadata 后，就知道如何根据 Entity Class 自动生成正确的 SQL。这也是为什么 MyBatis-Plus 能够在不需要我们手动编写基础 CRUD SQL 的情况下操作 Database。

### 7.3 通用Mapper&Service 

这一章节的核心是：**MyBatis-Plus 不仅帮我们省去 Mapper Layer 中重复的 CRUD 代码，还能帮我们省去 Service Layer 中重复的 CRUD 代码。**

MyBatis-Plus 提供了三个重要的 Interface / Class：

| Interface / Class   | 类型      | 作用                                       |
| ------------------- | --------- | ------------------------------------------ |
| `BaseMapper<T>`     | Interface | 提供通用 Mapper Methods                    |
| `IService<T>`       | Interface | 定义通用 Service Methods                   |
| `ServiceImpl<M, T>` | Class     | 提供通用 Service Methods 的 Implementation |

#### **7.3.1 为什么需要 Generic Mapper 和 Generic Service？**

回顾之前学习的 Three-Layer Architecture：

![Screenshot 2026-11-28 at 2.48.08 PM](../../assets/screenshot-2026-11-28-at-2-48-08-pm-f91210edaa33.png)

假设我们有三个 Database Tables：

- `t_tiger`
- `t_employee`
- `t_student`

那么我们通常需要编写 `TigerMapper`、`EmployeeMapper`、`StudentMapper`。

但是，这些 Mapper 都需要类似的 CRUD Methods，例如 `insert()`、`deleteById()`、`updateById()`、`selectById()`。

既然这些操作都是类似的，为什么不把它们提取到一个共同的 Interface 中，让所有 Mapper 直接继承？

这就是 MyBatis-Plus 提供 `BaseMapper` 的原因。Service Layer 也采用了类似的设计思想。

#### **7.3.2 Generic Mapper —** `BaseMapper<T>`

**① 使用传统 MyBatis**

之前使用 MyBatis 时，我们需要自己定义 Mapper Interface：

```
@Mapper
public interface TigerMapper {
    int insert(Tiger tiger);
    int deleteById(Integer id);
    int updateById(Tiger tiger);
    Tiger selectById(Integer id);
    List<Tiger> selectAll();
}
```

然后在 `TigerMapper.xml` 中编写每个 Method 对应的 SQL：

```
<select id="selectById" resultType="Tiger">
    SELECT * FROM t_tiger
    WHERE tiger_id = #{id}
</select>
```

如果有 20 个 Entity Classes，就需要为每个 Mapper 重复编写类似的代码。

**② 使用 MyBatis-Plus**

现在只需要这样写：

```
@Mapper
public interface TigerMapper extends BaseMapper<Tiger> {
}
```

虽然 `TigerMapper` 里面什么都没有写，但它已经继承了 `BaseMapper` 提供的 CRUD Methods。

```
tigerMapper.insert(tiger);
tigerMapper.deleteById(1);
tigerMapper.updateById(tiger);
tigerMapper.selectById(1);
tigerMapper.selectList(null);
```

**不需要自己声明这些 Methods，也不需要自己编写对应的 SQL。**

**③** `BaseMapper<T>` **到底是什么？**

它本质上就是一个使用 Generics 的 Java Interface。

下面是简化后的概念代码，并非完整 Source Code：

```
public interface BaseMapper<T> {

    int insert(T entity);

    int deleteById(Serializable id);

    int updateById(T entity);

    T selectById(Serializable id);

    List<T> selectList(Wrapper<T> wrapper);
}
```

当我们编写：

```
public interface TigerMapper extends BaseMapper<Tiger> {
}
```

Generic Type `T` 就被指定为 `Tiger`。

因此，继承的 Methods 对应：

```
int insert(Tiger entity);

int updateById(Tiger entity);

Tiger selectById(Serializable id);

List<Tiger> selectList(Wrapper<Tiger> wrapper);
```

这就是为什么它叫 **Generic Mapper**：同一个 `BaseMapper` 可以被不同的 Mapper 复用。

![BaseMapper<T> 如何复用 CRUD？](../../assets/redrawn/generic-base-mapper.png)

**④ MyBatis-Plus 怎么知道要执行什么 SQL？**

假设我们已经配置好 Entity Class：

```
@Data
@TableName("t_tiger")
public class Tiger {

    @TableId(value = "tiger_id", type = IdType.AUTO)
    private Integer tigerId;

    private String tigerName;
    private Integer tigerAge;
    private Double tigerSalary;
}
```

当 MyBatis-Plus 看到：

```
public interface TigerMapper extends BaseMapper<Tiger> {
}
```

它就可以根据 `Tiger` Class 获取以下信息：

| 信息         | 来源                               |
| ------------ | ---------------------------------- |
| Entity Class | `BaseMapper<Tiger>`                |
| Table Name   | `@TableName("t_tiger")`            |
| Primary Key  | `@TableId`                         |
| Column Names | Entity Properties 和 Mapping Rules |

MyBatis-Plus 在初始化时，会根据这些信息自动生成并注册常用 CRUD 对应的 SQL Statement。

例如，当你调用：

```
Tiger tiger = tigerMapper.selectById(1);
```

MyBatis-Plus 就会通过 MyBatis 执行类似以下 SQL：

```
SELECT * FROM t_tiger WHERE tiger_id = 1;
```

底层仍然使用你之前学习过的 MyBatis、Mapper Proxy 和 JDBC。

**⑤ BaseMapper 常用 Methods**

| Method                    | 作用                        |
| ------------------------- | --------------------------- |
| `insert(entity)`          | 新增一条 Record             |
| `deleteById(id)`          | 根据 Primary Key 删除       |
| `deleteByMap(map)`        | 根据多个等值条件删除        |
| `updateById(entity)`      | 根据 Primary Key 更新       |
| `update(entity, wrapper)` | 根据指定条件更新            |
| `selectById(id)`          | 根据 Primary Key 查询       |
| `selectList(wrapper)`     | 根据指定条件查询多条 Record |

**Example 1：Insert**

```
Tiger tiger = new Tiger();
tiger.setTigerName("Tiger A");
tiger.setTigerAge(5);
tiger.setTigerSalary(500.0);

int rows = tigerMapper.insert(tiger);
```

对应的 SQL 大致为：

```
INSERT INTO t_tiger (tiger_name, tiger_age, tiger_salary)
VALUES ('Tiger A', 5, 500.0);
```

`rows` 表示 Affected Rows。

**Example 2：Update**

```
Tiger tiger = new Tiger();
tiger.setTigerId(1);
tiger.setTigerSalary(800.0);

tigerMapper.updateById(tiger);
```

对应的 SQL 大致为：

```
UPDATE t_tiger
SET tiger_salary = 800.0
WHERE tiger_id = 1;
```

默认情况下，`null` Properties 不参与更新。

**Example 3：Conditional Query**

```
QueryWrapper<Tiger> wrapper = new QueryWrapper<>();

wrapper.gt("tiger_salary", 200)
       .orderByDesc("tiger_age");

List<Tiger> list = tigerMapper.selectList(wrapper);
```

对应的 SQL 大致为：

```
SELECT * FROM t_tiger
WHERE tiger_salary > 200
ORDER BY tiger_age DESC;
```

`Wrapper` 是用来描述 SQL Conditions 的 Object。

这里暂时理解 `gt` 代表 Greater Than 即可。下一章节 7.4 会专门介绍 Wrapper。

#### **7.3.3 Generic Service —** `IService<T>` **&** `ServiceImpl<M, T>`

**① 为什么还需要 Generic Service？**

虽然 `BaseMapper` 已经解决了 Mapper Layer 的重复代码，但 Service Layer 仍然存在重复代码。

例如，传统的 Service Layer：

**TigerService.java**

```
public interface TigerService {

    Tiger getById(Integer id);

    boolean save(Tiger tiger);

    boolean removeById(Integer id);
}
```

**TigerServiceImpl.java**

```
@Service
public class TigerServiceImpl implements TigerService {

    @Autowired
    private TigerMapper tigerMapper;

    @Override
    public Tiger getById(Integer id) {
        return tigerMapper.selectById(id);
    }

    @Override
    public boolean save(Tiger tiger) {
        return tigerMapper.insert(tiger) > 0;
    }

    @Override
    public boolean removeById(Integer id) {
        return tigerMapper.deleteById(id) > 0;
    }
}
```

你会发现，这些 Service Methods 大部分只是调用 Mapper Methods，没有额外的 Business Logic。

因此，MyBatis-Plus 也帮我们提前编写了这些代码。

**② 使用 MyBatis-Plus Generic Service**

只需要编写以下两个文件。

**TigerService.java**

```
public interface TigerService extends IService<Tiger> {
}
```

**TigerServiceImpl.java**

```
@Service
public class TigerServiceImpl
        extends ServiceImpl<TigerMapper, Tiger>
        implements TigerService {
}
```

完成！现在 `TigerService` 已经可以使用通用 CRUD Methods。

```
tigerService.save(tiger);
tigerService.getById(1);
tigerService.removeById(1);
tigerService.updateById(tiger);
tigerService.list();
```

**③** `IService` **和** `ServiceImpl` **有什么区别？**

这是这一章节最重要的地方。

`IService<T>` 是一个 Interface，主要定义通用 Service Methods。

简化后的概念代码：

```
public interface IService<T> {

    boolean save(T entity);

    T getById(Serializable id);

    boolean removeById(Serializable id);

    List<T> list();
}
```

而 `ServiceImpl<M, T>` 是一个 Class，通过继承和复用 MyBatis-Plus 提供的 Implementation，实现这些 Methods 的功能。

可以简单理解成：

```
public class ServiceImpl<M extends BaseMapper<T>, T>
        implements IService<T> {

    @Autowired
    protected M baseMapper;

    @Override
    public boolean save(T entity) {
        return baseMapper.insert(entity) > 0;
    }

    @Override
    public T getById(Serializable id) {
        return baseMapper.selectById(id);
    }

    // Other methods...
}
```

以上是为了帮助理解而简化的代码，实际 Source Code 会更复杂。

**④ 为什么** `ServiceImpl` **有两个 Generic Types？**

```
ServiceImpl<TigerMapper, Tiger>
```

| Generic Type | 实际类型      | 作用                |
| ------------ | ------------- | ------------------- |
| `M`          | `TigerMapper` | 指定使用哪个 Mapper |
| `T`          | `Tiger`       | 指定操作哪个 Entity |

这样，`ServiceImpl` 就知道应该调用哪个 Mapper 来操作 Database。

**⑤ Inheritance Relationship**

![Generic Service 的两条继承线](../../assets/redrawn/generic-service-inheritance.png)

你不需要自己实现 `TigerService` 继承的 CRUD Methods，因为 `TigerServiceImpl` 已经从 `ServiceImpl` 继承了对应的 Implementation。

**⑥ IService 常用 Methods**

| IService                | 对应的 Mapper 操作    |
| ----------------------- | --------------------- |
| `save(entity)`          | `insert(entity)`      |
| `removeById(id)`        | `deleteById(id)`      |
| `removeByMap(map)`      | `deleteByMap(map)`    |
| `updateById(entity)`    | `updateById(entity)`  |
| `getById(id)`           | `selectById(id)`      |
| `list(wrapper)`         | `selectList(wrapper)` |
| `updateBatchById(list)` | Batch Update          |
| `saveBatch(list)`       | Batch Insert          |
| `page(page, wrapper)`   | Pagination            |

Service Layer 的 Methods 通常使用更贴近 Business Logic 的名称，例如 `save`、`remove` 和 `get`。

**Example 1：Batch Insert**

```
List<Tiger> tigers = new ArrayList<>();

tigers.add(tiger1);
tigers.add(tiger2);
tigers.add(tiger3);

tigerService.saveBatch(tigers);
```

一次 Method Call 就可以完成多条 Record 的插入。

**Example 2：Pagination**

```
IPage<Tiger> page = new Page<>(1, 3);

IPage<Tiger> result = tigerService.page(page);

result.getRecords();
result.getTotal();
result.getPages();
```

假设 Database 中有 8 条 Records，每页显示 3 条：

![IService.page() 的分页结果](../../assets/redrawn/service-page-example.png)

实际使用 Pagination 还需要配置 MyBatis-Plus 的 Pagination Plugin。

#### **7.3.4 如果需要自定义 Business Logic 怎么办？**

继承 Generic Service 并不代表我们不能编写自己的 Methods。

假设我们需要为某只 Tiger 增加 Salary。

**TigerService.java**

```
public interface TigerService extends IService<Tiger> {

    boolean increaseSalary(Integer id, double amount);
}
```

**TigerServiceImpl.java**

```
@Service
public class TigerServiceImpl
        extends ServiceImpl<TigerMapper, Tiger>
        implements TigerService {

    @Override
    public boolean increaseSalary(Integer id, double amount) {

        if (amount <= 0) {
            return false;
        }

        Tiger tiger = getById(id);

        if (tiger == null) {
            return false;
        }

        tiger.setTigerSalary(
            tiger.getTigerSalary() + amount
        );

        return updateById(tiger);
    }
}
```

注意，这里直接使用了继承得到的 `getById()` 和 `updateById()`。

**MyBatis-Plus 帮你处理通用 CRUD，而你只需要专注于编写具体的 Business Logic。**

#### **7.3.5 完整的 Execution Flow**

假设 Controller 需要根据 ID 查询 Tiger：

```
@RestController
public class TigerController {

    @Autowired
    private TigerService tigerService;

    @GetMapping("/tiger/{id}")
    public Tiger getTiger(@PathVariable Integer id) {
        return tigerService.getById(id);
    }
}
```

整个 Execution Flow 如下：

![GET /tiger/{id} 如何查到 Tiger？](../../assets/redrawn/controller-service-mapper-crud.png)

MyBatis-Plus 并没有改变 Three-Layer Architecture，只是减少了每个 Layer 中需要手动编写的代码。

#### **7.3.6 BaseMapper vs IService**

| 对比           | BaseMapper           | IService                   |
| -------------- | -------------------- | -------------------------- |
| 所属 Layer     | Mapper Layer         | Service Layer              |
| 类型           | Interface            | Interface                  |
| 主要作用       | Database Operations  | 封装常用 CRUD              |
| Insert Method  | `insert()`           | `save()`                   |
| Delete Method  | `deleteById()`       | `removeById()`             |
| Query Method   | `selectById()`       | `getById()`                |
| Insert 返回值  | `int`                | `boolean`                  |
| 被谁调用       | Service              | Controller / Service       |
| Implementation | MyBatis Mapper Proxy | `ServiceImpl` 等基础 Class |

#### **7.3.7 Summary**

记住以下三个代码结构即可：

```java
// Mapper Interface
public interface TigerMapper extends BaseMapper<Tiger> {
}

// Service Interface
public interface TigerService extends IService<Tiger> {
}

// Service Implementation
@Service
public class TigerServiceImpl
        extends ServiceImpl<TigerMapper, Tiger>
        implements TigerService {
}
```

| 传统 MyBatis                  | MyBatis-Plus       |
| ----------------------------- | ------------------ |
| 自己声明 CRUD Mapper Methods  | 继承 `BaseMapper`  |
| 自己编写基础 CRUD SQL         | 自动生成 SQL       |
| 自己声明 CRUD Service Methods | 继承 `IService`    |
| 自己实现 CRUD Service Methods | 继承 `ServiceImpl` |
| 自己编写复杂 Business Logic   | 仍然自己编写       |

**Generic Mapper 和 Generic Service 的本质就是利用 Java 的 Generics、Inheritance 和 Code Reuse，将重复的 CRUD 代码提取出来，让不同的 Entity 都能够复用这些功能。**

### 7.4 动态条件拼接 **Dynamic Condition Building**

#### **7.4.1 为什么需要动态条件拼接？**

假设你正在开发一个 Employee Management System，用户可以根据不同的条件搜索 Employee，例如 Name、Age 和 Salary。

![搜索条件可以只填一部分](../../assets/redrawn/optional-employee-filters.png)

问题是，用户不一定会填写所有条件。

如果用户只填写 Age：

```
SELECT * FROM employee
WHERE age = 25;
```

如果用户填写 Age 和 Salary：

```
SELECT * FROM employee
WHERE age = 25
AND salary >= 5000;
```

如果用户什么都不填写：

```
SELECT * FROM employee;
```

**SQL Statement 的结构需要根据用户提供的参数，在 Runtime 动态改变。**

这就是为什么我们需要 Dynamic SQL。

在之前学习的 MyBatis 中，我们使用 `<if>`、`<where>` 等 XML Tag 实现 Dynamic SQL。

而 MyBatis-Plus 提供了另一种更方便的方式：**Wrapper**。

#### **7.4.2 什么是 Wrapper？**

Wrapper 是 MyBatis-Plus 提供的一种用于构建和封装 SQL 条件的 Object。

简单来说，你不需要自己编写 SQL 的 `WHERE` 条件，而是通过调用 Java Method 来告诉 MyBatis-Plus 你需要什么条件。

例如：

```
QueryWrapper<Tiger> wrapper = new QueryWrapper<>();

wrapper.eq("tiger_age", 5);
wrapper.gt("tiger_salary", 500);

List<Tiger> list = tigerMapper.selectList(wrapper);
```

![QueryWrapper 生成查询条件](../../assets/redrawn/query-wrapper-to-where.png)

注意：Wrapper 本身不会执行 SQL，它只是负责构建和保存条件。调用 `tigerMapper.selectList(wrapper)` 时才会执行查询。

**为什么叫 Wrapper？**

Wrapper 的英文意思是将某些东西包装起来。

在这里，它将 SQL Conditions 和相关 Parameters 封装在一个 Java Object 中，然后将这个 Object 传递给 Mapper。

**Wrapper 的四种主要类型**

![为什么叫 Wrapper？](../../assets/redrawn/wrapper-packages-conditions.png)

| Wrapper               | 用途 | 字段引用方式     |
| --------------------- | ---- | ---------------- |
| `QueryWrapper`        | 查询 | String           |
| `UpdateWrapper`       | 更新 | String           |
| `LambdaQueryWrapper`  | 查询 | Method Reference |
| `LambdaUpdateWrapper` | 更新 | Method Reference |

#### **7.4.3 QueryWrapper**

`QueryWrapper` 主要用于构建 `SELECT` 的条件，例如 `WHERE`、`ORDER BY`。

**基本使用**

```
QueryWrapper<Tiger> wrapper = new QueryWrapper<>();

wrapper.eq("tiger_age", 5)
       .like("tiger_name", "虎")
       .between("tiger_salary", 200, 900)
       .orderByDesc("tiger_age");

List<Tiger> list = tigerMapper.selectList(wrapper);
```

对应的 SQL：

```
SELECT * FROM t_tiger
WHERE tiger_age = 5
AND tiger_name LIKE '%虎%'
AND tiger_salary BETWEEN 200 AND 900
ORDER BY tiger_age DESC;
```

这里使用了 **Method Chaining**，因为这些条件 Method 会返回 Wrapper 本身，所以可以继续调用下一个 Method。

**常用 Method**

| Method          | 英文含义              | 对应 SQL              |
| --------------- | --------------------- | --------------------- |
| `eq()`          | Equal                 | `=`                   |
| `ne()`          | Not Equal             | `!=`                  |
| `gt()`          | Greater Than          | `>`                   |
| `ge()`          | Greater Than or Equal | `>=`                  |
| `lt()`          | Less Than             | `<`                   |
| `le()`          | Less Than or Equal    | `<=`                  |
| `like()`        | Like                  | `LIKE '%value%'`      |
| `likeLeft()`    | Like Left             | `LIKE '%value'`       |
| `likeRight()`   | Like Right            | `LIKE 'value%'`       |
| `between()`     | Between               | `BETWEEN ... AND ...` |
| `in()`          | In                    | `IN (...)`            |
| `isNull()`      | Is Null               | `IS NULL`             |
| `isNotNull()`   | Is Not Null           | `IS NOT NULL`         |
| `orderByAsc()`  | Ascending             | `ORDER BY ... ASC`    |
| `orderByDesc()` | Descending            | `ORDER BY ... DESC`   |

这些 Method 的本质就是帮助你构建对应的 SQL 片段。

#### **7.4.4 UpdateWrapper**

`UpdateWrapper` 主要用于构建 `UPDATE` 的 `SET` 和 `WHERE`。

例如，我们想修改 ID 为 1 的 Tiger 的 Name 和 Salary：

```
UpdateWrapper<Tiger> wrapper = new UpdateWrapper<>();

wrapper.set("tiger_name", "王虎")
       .set("tiger_salary", 600)
       .eq("tiger_id", 1);

tigerMapper.update(null, wrapper);
```

对应的 SQL：

```
UPDATE t_tiger
SET tiger_name = '王虎',
    tiger_salary = 600
WHERE tiger_id = 1;
```

![UpdateWrapper 的 SET 与 WHERE](../../assets/redrawn/update-wrapper-set-where.png)

**为什么** `update()` **的第一个参数是 null？**

`BaseMapper` 的 `update()` Method 大致如下：

```
int update(T entity, Wrapper<T> updateWrapper);
```

| Parameter       | 作用                                        |
| --------------- | ------------------------------------------- |
| `entity`        | 提供需要更新的属性值                        |
| `updateWrapper` | 提供更新条件，也可以通过 `set()` 指定更新值 |

因为我们已经通过 `UpdateWrapper.set()` 指定了要修改的数据，所以不需要额外提供 Entity Object。

因此：

```
tigerMapper.update(null, wrapper);
```

**UpdateWrapper 的重要功能：更新为 NULL**

假设我们想执行：

```
UPDATE t_tiger
SET tiger_salary = NULL
WHERE tiger_id = 1;
```

可以直接写：

```
wrapper.set("tiger_salary", null)
       .eq("tiger_id", 1);

tigerMapper.update(null, wrapper);
```

如果使用普通 Entity 更新，MyBatis-Plus 默认通常会忽略值为 `null` 的属性，避免意外覆盖 Database 中的数据。

使用 `set()` 则可以明确告诉 MyBatis-Plus：我就是要把这个 Column 更新为 `NULL`。

**setSql()**

如果你想进行类似自增的操作：

```
UPDATE t_tiger
SET tiger_age = tiger_age + 1
WHERE tiger_id = 1;
```

可以使用：

```
wrapper.setSql("tiger_age = tiger_age + 1")
       .eq("tiger_id", 1);

tigerMapper.update(null, wrapper);
```

`setSql()` 允许你直接提供 SQL Fragment。

> ## **SQL Statement vs SQL Fragment**
>
> 例如，下面是一个完整的 **SQL Statement**：
>
> ```
> SELECT * FROM t_tiger
> WHERE tiger_age > 3
> AND tiger_salary > 500
> ORDER BY tiger_age DESC;
> ```
>
> 我们可以将它拆分成多个 SQL Fragments：
>
> | SQL Fragment              | 作用                        |
> | ------------------------- | --------------------------- |
> | `SELECT * FROM t_tiger`   | 指定查询的 Table 和 Columns |
> | `WHERE tiger_age > 3`     | 指定查询条件                |
> | `AND tiger_salary > 500`  | 添加额外条件                |
> | `ORDER BY tiger_age DESC` | 指定排序方式                |
>
> 这些 SQL Fragments 组合起来，就形成了一个完整的 SQL Statement。

#### **7.4.5 LambdaQueryWrapper**

**为什么已经有 QueryWrapper，还需要 LambdaQueryWrapper？**

观察普通 `QueryWrapper`：

```
wrapper.eq("tiger_age", 5);
```

这里的 `"tiger_age"` 是一个普通 String。

假设你不小心写错：

```
wrapper.eq("tiger_agge", 5);
```

Java Compiler 不知道这个 Database Column 是否存在，所以代码仍然能够 Compile。

直到 Runtime 执行 SQL 时，Database 才会报错。

为了解决这类问题，MyBatis-Plus 提供了 `LambdaQueryWrapper`。

```
LambdaQueryWrapper<Tiger> wrapper =
        new LambdaQueryWrapper<>();

wrapper.eq(Tiger::getTigerAge, 5)
       .like(Tiger::getTigerName, "虎")
       .gt(Tiger::getTigerSalary, 500);

List<Tiger> list = tigerMapper.selectList(wrapper);
```

对应的 SQL：

```
SELECT * FROM t_tiger
WHERE tiger_age = 5
AND tiger_name LIKE '%虎%'
AND tiger_salary > 500;
```

**MyBatis-Plus 怎么知道** `Tiger::getTigerAge` **对应** `tiger_age`**？**

这里就用到了你之前学过的 **Method Reference**。

MyBatis-Plus 会分析 Method Reference，从中识别 Getter Method 的名称，再根据 Entity Mapping 找到对应的 Database Column。

![Getter 如何对应数据库列？](../../assets/redrawn/lambda-wrapper-getter-mapping.png)

注意，MyBatis-Plus 并不是调用 `getTigerAge()` 来获取某个 Tiger Object 的 Age，而是利用 Method Reference 来识别你想操作哪个 Property。

**两者的区别**

|                     | QueryWrapper        | LambdaQueryWrapper                  |
| ------------------- | ------------------- | ----------------------------------- |
| 写法                | `"tiger_age"`       | `Tiger::getTigerAge`                |
| 字段引用            | String              | Method Reference                    |
| 拼写错误            | Runtime 才可能发现  | Getter 名称错误在 Compile Time 发现 |
| IDE Auto-completion | 不支持字段检查      | 支持                                |
| Refactoring         | 需要手动检查 String | IDE 可以辅助修改 Method Reference   |
| 推荐程度            | 一般                | 推荐                                |

实际开发中，优先使用 `LambdaQueryWrapper`。

#### **7.4.6 LambdaUpdateWrapper**

原理与 `LambdaQueryWrapper` 一样，只不过用于 `UPDATE`。

```
LambdaUpdateWrapper<Tiger> wrapper =
        new LambdaUpdateWrapper<>();

wrapper.set(Tiger::getTigerName, "王虎")
       .set(Tiger::getTigerSalary, 600.00)
       .eq(Tiger::getTigerId, 1);

tigerMapper.update(null, wrapper);
```

对应的 SQL：

```
UPDATE t_tiger
SET tiger_name = '王虎',
    tiger_salary = 600
WHERE tiger_id = 1;
```

它的功能与普通 `UpdateWrapper` 基本一致，主要区别就是使用 Method Reference 来指定 Database Column。

#### **7.4.7 真正的动态条件拼接**

这是本章节最重要的部分。

假设 Service Method 接收到两个可选的参数：

```
String tigerName = "虎";
Integer minSalary = null;
```

**方式一：使用 Java if Statement**

```
LambdaQueryWrapper<Tiger> wrapper =
        new LambdaQueryWrapper<>();

if (tigerName != null) {
    wrapper.like(Tiger::getTigerName, tigerName);
}

if (minSalary != null) {
    wrapper.gt(Tiger::getTigerSalary, minSalary);
}

tigerMapper.selectList(wrapper);
```

这样当然可以，但如果有十几个可选参数，就需要编写很多 `if` Statement。

**方式二：使用 Wrapper 的 boolean Parameter**

MyBatis-Plus 提供了更简单的方式：

```
wrapper.like(tigerName != null,
             Tiger::getTigerName,
             tigerName);

wrapper.gt(minSalary != null,
           Tiger::getTigerSalary,
           minSalary);
```

观察 `eq()` 的两种 Method Overloading：

```
eq(R column, Object value);

eq(boolean condition, R column, Object value);
```

第二种写法多了一个 `boolean condition` Parameter。

| Parameter   | 作用                       |
| ----------- | -------------------------- |
| `condition` | 是否添加这个 SQL Condition |
| `column`    | 操作哪个 Database Column   |
| `value`     | 对应的值                   |

当 `condition` 为 `true`，MyBatis-Plus 就会添加该 SQL Condition；如果为 `false`，则忽略。

这与之前学习的 MyBatis `<if>` Tag 的作用非常相似。

**MyBatis：**

```
<where>
    <if test="minSalary != null">
        AND tiger_salary > #{minSalary}
    </if>
</where>
```

**MyBatis-Plus：**

```
wrapper.gt(minSalary != null,
           Tiger::getTigerSalary,
           minSalary);
```

两者解决的是同一个问题，只是实现方式不同。

#### **7.4.8 AND、OR 与条件分组**

**默认使用 AND**

```
wrapper.eq(Tiger::getTigerAge, 5)
       .gt(Tiger::getTigerSalary, 500);
WHERE tiger_age = 5
AND tiger_salary > 500
```

**使用 OR**

```
wrapper.eq(Tiger::getTigerAge, 5)
       .or()
       .gt(Tiger::getTigerSalary, 500);
WHERE tiger_age = 5
OR tiger_salary > 500
```

**使用 nested() 进行条件分组**

假设我们想构建：

```
WHERE (tiger_age > 3 AND tiger_salary > 500)
OR tiger_name = '王虎'
```

可以写：

```
wrapper.nested(w -> w
           .gt(Tiger::getTigerAge, 3)
           .gt(Tiger::getTigerSalary, 500))
       .or()
       .eq(Tiger::getTigerName, "王虎");
```

![nested() 让 AND / OR 按组计算](../../assets/redrawn/wrapper-nested-and-or.png)

这里的 `w -> ...` 是一个 Lambda Expression，MyBatis-Plus 会提供用于构建内部条件的 Wrapper，让你在其中添加条件。

简单理解，`nested()` **就是帮助你在 SQL 中添加一组括号。**

#### **7.4.9 Wrappers Utility Class**

除了使用 Constructor 创建 Wrapper：

```
LambdaQueryWrapper<Tiger> wrapper =
        new LambdaQueryWrapper<>();
```

MyBatis-Plus 也提供了一个叫 `Wrappers` 的 Utility Class。

```
LambdaQueryWrapper<Tiger> wrapper =
        Wrappers.lambdaQuery();
```

两种方式的用途相同。

| Constructor                   | Utility Method            |
| ----------------------------- | ------------------------- |
| `new QueryWrapper<>()`        | `Wrappers.query()`        |
| `new UpdateWrapper<>()`       | `Wrappers.update()`       |
| `new LambdaQueryWrapper<>()`  | `Wrappers.lambdaQuery()`  |
| `new LambdaUpdateWrapper<>()` | `Wrappers.lambdaUpdate()` |

选择自己喜欢的写法即可。

#### **7.4.10 Summary**

| Technology            | 负责什么                                 |
| --------------------- | ---------------------------------------- |
| MyBatis Dynamic SQL   | 使用 XML Tag 构建 Dynamic SQL            |
| MyBatis-Plus Wrapper  | 使用 Java Method 构建 SQL Conditions     |
| `QueryWrapper`        | 构建查询条件                             |
| `UpdateWrapper`       | 构建更新内容和条件                       |
| `LambdaQueryWrapper`  | 使用 Method Reference 构建查询条件       |
| `LambdaUpdateWrapper` | 使用 Method Reference 构建更新内容和条件 |
| `boolean condition`   | 决定是否添加 SQL Condition               |
| `nested()`            | 对 SQL Conditions 进行分组               |

实际开发中，重点掌握以下写法就足够应付大部分单表查询场景：

```
LambdaQueryWrapper<Tiger> wrapper =
        Wrappers.lambdaQuery();

wrapper.like(name != null, Tiger::getTigerName, name)
       .gt(salary != null, Tiger::getTigerSalary, salary)
       .orderByDesc(Tiger::getTigerAge);

return tigerMapper.selectList(wrapper);
```

**核心思想：你负责描述需要什么 SQL Conditions，MyBatis-Plus 负责构建 SQL。**

对于复杂的 `JOIN`、Subquery 等查询，仍然可以使用原本的 MyBatis XML。

### 7.5 逻辑删除 **Logical Delete**

#### **7.5.1 什么是 Logical Delete？**

在 Database 中，删除数据通常有两种方式：

- **Physical Delete（物理删除 / Hard Delete）**：真正从 Database 中移除一条 Record。
- **Logical Delete（逻辑删除 / Soft Delete）**：不移除 Record，而是将它标记为已删除，让 Application 将它视为不存在。

假设我们有一张 `t_tiger` Table：

| tiger_id | tiger_name | deleted |
| -------- | ---------- | ------- |
| 1        | Tiger A    | 0       |
| 2        | Tiger B    | 0       |
| 3        | Tiger C    | 0       |

其中 `deleted` 是一个专门用于记录删除状态的 Column，`0` 代表未删除，`1` 代表已删除。

现在，我们想删除 Tiger B。

![删除 Tiger B 后，表里有什么？](../../assets/redrawn/logical-vs-physical-delete.png)

**两者对应的 SQL**

**Physical Delete：**

```
DELETE FROM t_tiger WHERE tiger_id = 2;
```

**Logical Delete：**

```
UPDATE t_tiger SET deleted = 1 WHERE tiger_id = 2;
```

所以，**Logical Delete 本质上是一个** `UPDATE` **操作，而不是** `DELETE` **操作。**

#### **7.5.2 为什么需要 Logical Delete？**

假设你正在开发一个 E-commerce Application。当用户删除一条商品记录时，你可能仍然需要保留这条数据，因为它可能涉及历史订单、销售分析或者误删除后的恢复。

Logical Delete 的主要好处是：

- **Data Recovery**：误删除后可以恢复数据。
- **Historical Records**：保留历史记录。
- **Data Analysis**：已删除的数据仍然可以用于分析。

例如，要恢复刚才删除的 Tiger B，只需要：

```
UPDATE t_tiger SET deleted = 0 WHERE tiger_id = 2;
```

但 Logical Delete 也有缺点：已删除的数据仍然占用 Database Storage。

#### **7.5.3 如何在 MyBatis-Plus 中使用 Logical Delete？**

**1. 在 Database 添加 Column**

首先，在 `t_tiger` Table 添加 `deleted` Column：

```
ALTER TABLE t_tiger ADD deleted INT DEFAULT 0;
```

`DEFAULT 0` 表示新增 Record 时，如果没有指定 `deleted` 的值，Database 会默认设置为 `0`，即未删除。

**2. 在 Entity Class 添加 Property**

```
@Data
@TableName("t_tiger")
public class Tiger {

    @TableId(value = "tiger_id", type = IdType.AUTO)
    private Integer tigerId;

    private String tigerName;
    private Integer tigerAge;
    private Double tigerSalary;

    @TableLogic
    private Integer deleted;
}
```

`@TableLogic` 是 MyBatis-Plus 提供的 Annotation，用来告诉 MyBatis-Plus：

「这个 Property 是用来记录 Logical Delete 状态的，请在生成 SQL 时自动处理它。」

默认规则：

| Value | Meaning     |
| ----- | ----------- |
| `0`   | Not Deleted |
| `1`   | Deleted     |

完成以上两个步骤，就可以使用 Logical Delete 了。

#### **7.5.4 MyBatis-Plus 如何自动处理 Logical Delete？**

配置好之后，你不需要改变原本调用 Mapper Method 的方式。

**1. Delete Operation**

```
tigerMapper.deleteById(5);
```

没有配置 Logical Delete 时，MyBatis-Plus 生成：

```
DELETE FROM t_tiger
WHERE tiger_id = 5;
```

配置 Logical Delete 后，MyBatis-Plus 自动生成：

```
UPDATE t_tiger
SET deleted = 1
WHERE tiger_id = 5 AND deleted = 0;
```

为什么还要加上 `AND deleted = 0`？

因为已经被删除的 Record 不需要再次删除。

**2. Select Operation**

```
tigerMapper.selectList(null);
```

虽然你没有提供任何查询条件，但 MyBatis-Plus 会自动生成：

```
SELECT * FROM t_tiger
WHERE deleted = 0;
```

因此，已经被 Logical Delete 的 Record 不会出现在查询结果中。

**3. Update Operation**

同样，MyBatis-Plus 的通用 Update Operation 也会避免更新已经被删除的 Record。

例如：

```
Tiger tiger = new Tiger();
tiger.setTigerId(5);
tiger.setTigerAge(10);

tigerMapper.updateById(tiger);
```

生成的 SQL 类似于：

```
UPDATE t_tiger
SET tiger_age = 10
WHERE tiger_id = 5 AND deleted = 0;
```

**整体工作原理**

![MyBatis-Plus 如何处理 Logical Delete？](../../assets/redrawn/mybatis-plus-logical-delete-flow.png)

#### **7.5.5 两种配置方式**

**1. Local Configuration**

直接在 Entity Class 使用 Annotation：

```
@TableLogic
private Integer deleted;
```

也可以自定义 Value：

```
@TableLogic(value = "0", delval = "1")
private Integer deleted;
```

| Attribute | 作用              |
| --------- | ----------------- |
| `value`   | Not Deleted Value |
| `delval`  | Deleted Value     |

**2. Global Configuration（推荐）**

假设你的 Application 有 20 张 Table，每张 Table 都使用 `deleted` 来记录删除状态。

你不需要在每个 Entity Class 重复编写 `@TableLogic`，可以直接在 `application.yml` 统一配置：

```
mybatis-plus:
  global-config:
    db-config:
      logic-delete-field: deleted
      logic-delete-value: 1
      logic-not-delete-value: 0
```

如果使用 `application.properties`：

```
mybatis-plus.global-config.db-config.logic-delete-field=deleted
mybatis-plus.global-config.db-config.logic-delete-value=1
mybatis-plus.global-config.db-config.logic-not-delete-value=0
```

之后，具有 `deleted` Property 的 Entity Class 便可以自动启用 Logical Delete，无需再写 `@TableLogic`。

#### **7.5.6 如果我想查询已经删除的数据呢？**

你可以通过 Custom SQL 查询：

```
SELECT * FROM t_tiger WHERE deleted = 1;
```

例如，在 `TigerMapper` 中：

```
@Select("SELECT * FROM t_tiger WHERE deleted = 1")
List<Tiger> selectDeletedTigers();
```

**注意：你的原笔记在这里有一个错误。**

原笔记提到可以使用：

```
wrapper.eq("deleted", 1);
```

但是使用 `selectList(wrapper)` 时，MyBatis-Plus 仍然会自动添加 `deleted = 0`，导致两个条件互相矛盾。因此，应该使用 Custom SQL 查询已删除的数据。

同样，自己编写的 Mapper XML SQL 不会自动获得 Logical Delete 的处理，需要自己添加相应条件。

#### **7.5.7 Summary**

| Operation  | MyBatis-Plus 自动处理                                    |
| ---------- | -------------------------------------------------------- |
| Insert     | 正常新增，利用 Database Default Value 设置 `deleted = 0` |
| Delete     | 将 `DELETE` 改为 `UPDATE`，设置 `deleted = 1`            |
| Select     | 自动过滤已删除的 Record                                  |
| Update     | 避免更新已删除的 Record                                  |
| Custom SQL | 需要自行处理 Logical Delete                              |

**Logical Delete 并不是 MyBatis-Plus 独有的技术，而是一种通用的 Database Design Strategy。**

MyBatis-Plus 只是帮助你自动实现这种 Strategy，让你不需要在每个 CRUD Operation 中重复编写 Logical Delete 相关的 SQL。

## 8. 案例 11：基于 MyBatis-Plus 改造用户模块实现

### 8.1 调整依赖（pom.xml）

替换原 MyBatis 依赖为 MyBatis-Plus 核心依赖，保留 MySQL 驱动、Lombok 等基础依赖：

```xml
<!-- MySQL驱动 -->
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <scope>runtime</scope>
</dependency>

<!-- MyBatis-Plus核心依赖（替代原生MyBatis） -->
<dependency>
    <groupId>com.baomidou</groupId>
    <artifactId>mybatis-plus-boot-starter</artifactId>
    <version>3.5.3.1</version>
</dependency>

<!-- Spring Boot 测试依赖 -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
</dependency>

<!-- Lombok -->
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
</dependency>
```

### 8.2 配置文件 application.properties

简化配置（MyBatis-Plus 兼容 MyBatis 配置，新增少量 MP 专属配置）：

```properties
# 数据库连接配置（不变）
spring.datasource.url=jdbc:mysql://localhost:3306/你的数据库名?useUnicode=true&characterEncoding=utf8mb4&useSSL=false&serverTimezone=Asia/Shanghai
# 你的数据库用户名
spring.datasource.username=root
# 你的数据库密码
spring.datasource.password=123456
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# MyBatis-Plus核心配置（替代原MyBatis配置）
# 驼峰命名转换（默认开启，可省略）
mybatis-plus.configuration.map-underscore-to-camel-case=true
# 实体类所在包
mybatis-plus.type-aliases-package=com.example.demo.entity
# 无需配置mapper-locations，因为MP通用CRUD无需XML
```

### 8.3 改造 SysUserMapper 层

删除原自定义方法（MP 的 BaseMapper 已封装基础 CRUD），并且删除 Mapper XML

```java
/**
 * 用户Mapper接口（MyBatis-Plus版）
 * 继承BaseMapper<SysUser>，自动获得MP封装的通用CRUD方法
 */
public interface SysUserMapper extends BaseMapper<SysUser> {
}
```

### 8.4 改造 SysUserService 层

Service 接口

```java
/**
 * 定义所有业务方法，后续AOP可直接切入这些方法
 */
public interface UserService extends IService<SysUser> {
    // 登录校验（AOP可切入此方法做日志/权限校验）
    boolean login(String username, String password);

    // 根据ID删除用户（AOP可切入此方法做操作日志）
    boolean removeUserById(Long id);

    // 根据ID更新用户（AOP可切入此方法做数据校验/事务）
    Boolean updateUserById(Long id, SysUser sysUser);

    // 新增用户（AOP可切入此方法做数据脱敏/事务）
    SysUser saveUser(SysUser user);

    // 根据ID查询用户（AOP可切入此方法做数据权限）
    SysUser getUserById(Long id);

    // 条件查询用户列表（AOP可切入此方法做分页/数据过滤）
    List<SysUser> getUserList(String username, String phone, Integer status);
}
```

Service 实现类

```java
/**
 * 业务逻辑全部在此实现，后续AOP切面直接增强此类的方法
 */
@Service
public class UserServiceImpl extends ServiceImpl<SysUserMapper, SysUser> implements UserService {
    @Autowired
	SysUserMapper sysUserMapper;
    
    // 登录校验：核心业务逻辑（AOP可切入）
    @Override
    public boolean login(String username, String password) {
        LambdaQueryWrapper<SysUser> wrapper = new LambdaQueryWrapper<>();
        wrapper.eq(SysUser::getUsername, username)
               .eq(SysUser::getPassword, password);
        return sysUserMapper.exists(wrapper);
    }

    // 根据ID删除：核心业务逻辑（AOP可切入）
    @Override
    public boolean removeUserById(Long id) {
        return this.removeById(id);
    }

    // 根据ID更新：核心业务逻辑（AOP可切入）
    @Override
    public Boolean updateUserById(Long id, SysUser sysUser) {
        sysUser.setId(id);
        return this.updateById(sysUser);
    }

    // 新增用户：核心业务逻辑（AOP可切入）
    @Override
    public SysUser saveUser(SysUser user) {
        boolean success = this.save(user);
        return success ? user : null;
    }

    // 根据ID查询：核心业务逻辑（AOP可切入）
    @Override
    public SysUser getUserById(Long id) {
        return this.getById(id);
    }

    // 条件查询：核心业务逻辑（AOP可切入）
    @Override
    public List<SysUser> getUserList(String username, String phone, Integer status) {
        LambdaQueryWrapper<SysUser> wrapper = new LambdaQueryWrapper<>();
        wrapper.like(StringUtils.isNotBlank(username), SysUser::getUsername, username)
               .eq(StringUtils.isNotBlank(phone), SysUser::getPhone, phone)
               .eq(status != null, SysUser::getStatus, status);
        return this.list(wrapper);
    }
}
```

> `exists()` **是 MyBatis-Plus 的** `BaseMapper<T>` **提供的 Method**。
>
> 因此，只要你的 `SysUserMapper` 继承了 `BaseMapper<SysUser>`：
>
> ```
> @Mapper
> public interface SysUserMapper extends BaseMapper<SysUser> {
> }
> ```
>
> 就可以直接调用：
>
> ```
> sysUserMapper.exists(wrapper);
> ```
>
> 不需要自己定义这个 Method，也不需要编写 Mapper XML。
>
> ##  `exists()` **的作用**
>
> 判断 Database 中是否至少存在一条符合查询条件的 Record。
>
> | 查询结果            | Return Value |
> | ------------------- | ------------ |
> | 存在至少一条 Record | `true`       |
> | 不存在任何 Record   | `false`      |
>
> 该 Method 从 MyBatis-Plus **3.5.0** 开始提供。

### 8.5 启动类配置 Mapper 扫描

仍保留`@MapperScan`，指定 Mapper 接口所在包：

```java
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.example.demo.mapper") // 替换为你的SysUserMapper所在包
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}
```

### 8.6 改造Controller层

#### 8.6.1 LoginController改造

```java
@RestController
@RequestMapping("auth")
public class LoginController {

    @Autowired
    private UserService userService; // 注入Service，仅调用方法

    @PostMapping("login")
    public Result login(HttpSession session, @Valid @RequestBody SysUserLoginDto user, BindingResult bindingResult) {
        // 1. 仅做参数格式校验（表现层职责）
        if (bindingResult.hasErrors()) {
            return Result.fail(500, "账号和密码不符合规则,登录失败！");
        }

        // 2. 调用Service业务方法（无任何业务逻辑，仅转发）
        boolean logined = userService.login(user.getUsername(), user.getPassword());

        // 3. 仅做响应处理（表现层职责）
        if (!logined) {
            return Result.fail("账号或者密码错误！");
        }
        session.setAttribute("username", user.getUsername());
        return Result.success("登录成功！");
    }

    @GetMapping("logout")
    public Result logout(HttpSession session) {
        // 仅做Session操作（表现层职责）
        session.removeAttribute("username");
        session.invalidate();
        return Result.success("退出登录成功！");
    }
}
```

#### 8.6.2 UserController改造

```java
@RequestMapping("user")
@RestController
public class UserController {

    @Autowired
    private UserService userService; // 注入Service，仅调用方法

    // 删除用户：仅调用Service.removeUserById
    @DeleteMapping("{id}")
    public Result removeUser(HttpSession session, @PathVariable Long id) {
        boolean deleted = userService.removeUserById(id); // 调用Service
        if (deleted) {
            return Result.success("删除ID为" + id + "的用户成功！");
        } else {
            return Result.fail("删除失败：ID为" + id + "的用户不存在！");
        }
    }

    // 更新用户：仅调用Service.updateUserById
    @PutMapping("{id}")
    public Result updateUser(
            HttpSession session,
            @PathVariable Long id,
            @Valid @RequestBody SysUser sysUser,
            BindingResult bindingResult){

        // 仅做参数校验（表现层职责）
        if (bindingResult.hasErrors()) {
            String errorMsg = bindingResult.getFieldErrors().stream()
                    .map(error -> error.getField() + "：" + error.getDefaultMessage())
                    .collect(Collectors.joining("；"));
            return Result.fail(500, "参数校验失败：" + errorMsg);
        }

        // 调用Service业务方法
        Boolean updatedUser = userService.updateUserById(id, sysUser);

        // 仅做响应处理
        if (updatedUser){
            return Result.success("更新ID为" + id + "的用户成功！");
        }
        return Result.fail("更新失败：ID为" + id + "的用户不存在！");
    }

    // 新增用户：仅调用Service.saveUser
    @PostMapping
    public Result saveUser(
            HttpSession session,
            @Valid @RequestBody SysUser user,
            BindingResult bindingResult
    ) {
        // 仅做参数校验（表现层职责）
        if (bindingResult.hasErrors()) {
            String errorMsg = bindingResult.getFieldErrors().stream()
                    .map(error -> error.getField() + "：" + error.getDefaultMessage())
                    .collect(Collectors.joining("；"));
            return Result.fail(500, "参数校验失败：" + errorMsg);
        }

        // 调用Service业务方法
        SysUser savedUser = userService.saveUser(user);

        // 仅做响应处理
        return Result.success("新增用户成功！", savedUser);
    }

    // 查询单用户：仅调用Service.getUserById
    @GetMapping("{id}")
    public Result findById(HttpSession session, @PathVariable Long id) {
        SysUser sysUser = userService.getUserById(id); // 调用Service
        System.out.println("查询到的用户：" + sysUser);
        if (sysUser == null) {
            return Result.fail("查询失败：ID为" + id + "的用户不存在！");
        }
        return Result.success("查询成功！", sysUser);
    }

    // 条件查询：仅调用Service.getUserList
    @GetMapping("/list")
    public Result getUserList(
            HttpSession session,
            @RequestParam(required = false) String username,
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) Integer status) {

        // 调用Service业务方法
        List<SysUser> sysUserList = userService.getUserList(username, phone, status);

        // 仅做响应处理
        return Result.success("查询成功！共找到" + sysUserList.size() + "条数据", sysUserList);
    }
}
```

## 9. MyBatis-Plus 高级特性与 Spring 核心容器进阶

### 9.1 **Spring Core Container 进阶**（配置类 **Configuration Class**）

这一节虽然出现在 MyBatis-Plus 的章节中，但它实际上讲的是 **Spring Framework 的 Bean Management，而不是 MyBatis-Plus 本身的功能。**

这一节主要解决一个问题：

**如果一个 Class 不是我们自己编写的，而是来自 Third-party Library，我们应该如何将它的 Object 交给 Spring IoC Container 管理？**

#### **9.1.1 为什么需要 Configuration Class？**

**① 回顾之前学习的 Bean 注册方式**

之前学习 Spring IoC 时，我们可以通过 `@Component`、`@Service`、`@Repository` 等 Annotation，让 Spring 自动创建和管理 Object。

例如：

```
@Service
public class UserService {
}
```

当 Spring 启动时：

![@Service 如何成为 Bean？](../../assets/redrawn/service-component-scan.png)

之后，其他 Bean 就可以通过 `@Autowired` 获取这个 `UserService` Object。

**② 问题：Third-party Class 怎么办？**

假设我们通过 Maven 引入了以下 Third-party Libraries：

| Library           | Class             | 作用                     |
| ----------------- | ----------------- | ------------------------ |
| Druid             | `DruidDataSource` | Database Connection Pool |
| Apache DBUtils    | `QueryRunner`     | 简化 JDBC 操作           |
| Spring Data Redis | `RedisTemplate`   | 操作 Redis               |

例如，我们想让 Spring 管理 `DruidDataSource` Object。

但是 `DruidDataSource` 是其他开发者编写的 Class，来自 Third-party JAR，我们通常不能直接修改它的 Source Code 来添加 `@Component`。

那么，如何告诉 Spring 创建并管理这个 Object？

**解决方案：使用** `@Configuration` **+** `@Bean`**。**

#### **9.1.2 什么是 Configuration Class？**

Configuration Class 就是一个专门用来告诉 Spring **如何创建和配置 Bean** 的 Java Class。

它主要使用两个 Annotation：

| Annotation       | 作用                                                       |
| ---------------- | ---------------------------------------------------------- |
| `@Configuration` | 告诉 Spring 这个 Class 包含 Bean 的配置信息                |
| `@Bean`          | 告诉 Spring 执行这个 Method，并将返回的 Object 注册为 Bean |

例如：

```
@Configuration
public class AppConfig {

    @Bean
    public DruidDataSource dataSource() {
        return new DruidDataSource();
    }
}
```

当 Spring 发现这个 Configuration Class 时，它会处理其中的 `@Bean` Method。

![@Configuration + @Bean](../../assets/redrawn/configuration-bean-registration.png)

之后，我们就可以在其他 Bean 中使用：

```
@Autowired
private DruidDataSource dataSource;
```

注意：`@Configuration` 本身也是基于 `@Component` 实现的，因此 Configuration Class 本身也可以通过 Component Scanning 被注册为 Bean。

**@Component vs @Bean**

这是这一节最重要的区别。

|                                | `@Component`            | `@Bean`           |
| ------------------------------ | ----------------------- | ----------------- |
| 标记位置                       | Class                   | Method            |
| 谁编写 Object Creation Logic？ | Spring 负责实例化       | Developer 编写    |
| 谁管理 Object？                | Spring                  | Spring            |
| 默认 Bean ID                   | 首字母小写的 Class Name | Method Name       |
| 常见场景                       | 自己编写的 Class        | Third-party Class |

`@Component`**：** 告诉 Spring 帮我创建这个 Object。

`@Bean`**：** 我告诉你如何创建这个 Object，创建完成后由你管理。

#### **9.1.3 实践：管理 Druid + QueryRunner**

教材使用 Druid 和 Apache DBUtils 来演示 Configuration Class 的使用。

**① 首先理解这两个 Class**

- `DruidDataSource`：提供 Database Connection Pool，负责提供和管理 Database Connections。
- `QueryRunner`：Apache DBUtils 提供的工具，可以简化 JDBC 中执行 SQL 的操作。

`QueryRunner` 需要使用 `DataSource` 来获取 Database Connection。

![QueryRunner 与 DruidDataSource](../../assets/redrawn/dbutils-queryrunner-data-source.png)

如果不使用 Spring，我们可能会这样写：

```
DruidDataSource dataSource = new DruidDataSource();

dataSource.setUsername("root");
dataSource.setPassword("123456");
dataSource.setUrl("jdbc:mysql://localhost:3306/demo");

QueryRunner queryRunner = new QueryRunner(dataSource);
```

现在，我们希望这两个 Object 都由 Spring IoC Container 统一管理。

**② 创建 Configuration File**

教材将 Database Connection 的配置信息放在：

```
src/main/resources/
└── config/
    └── jdbc.properties
```

`jdbc.properties`：

```
atguigu.username=root
atguigu.password=123456
atguigu.url=jdbc:mysql://localhost:3306/demo
atguigu.driver=com.mysql.cj.jdbc.Driver
```

这样做是为了避免在 Java Source Code 中 Hardcode Database Connection 的配置信息。

**③ 使用 Configuration Class 读取配置**

```
@Configuration
@PropertySource("classpath:config/jdbc.properties")
public class Demo15Config {

    @Value("${atguigu.username}")
    private String userName;

    @Value("${atguigu.password}")
    private String password;

    @Value("${atguigu.url}")
    private String url;

    @Value("${atguigu.driver}")
    private String driverClassName;
}
```

这里使用了之前学过的两个 Annotation：

| Annotation        | 作用                                                  |
| ----------------- | ----------------------------------------------------- |
| `@PropertySource` | 将指定的 `.properties` File 加载到 Spring Environment |
| `@Value`          | 获取指定 Property 的值，并注入 Field                  |

例如：

```
@Value("${atguigu.username}")
private String userName;
```

执行注入后，`userName` 的值就是 `"root"`。

**④ 使用 @Bean 注册 DruidDataSource**

在刚才的 `Demo15Config` 中添加：

```
@Bean("myDruidDataSource")
public DataSource getDruidDataSource() {

    DruidDataSource druidDataSource = new DruidDataSource();

    druidDataSource.setUsername(userName);
    druidDataSource.setPassword(password);
    druidDataSource.setUrl(url);
    druidDataSource.setDriverClassName(driverClassName);

    return druidDataSource;
}
```

Spring 会执行这个 Method，并管理返回的 `DruidDataSource` Object。

其中：

```
@Bean("myDruidDataSource")
```

表示自定义 Bean ID 为 `myDruidDataSource`。

如果只是写：

```
@Bean
```

那么默认 Bean ID 就是 Method Name，即 `getDruidDataSource`。

`@Bean` **注册的 Bean 默认使用** `singleton` **Scope。** 因此，同一个 IoC Container 中通常只会为这个 Bean 创建一个 Instance。

> ## **1. 什么是** `@Scope`**？**
>
> `@Scope` 是 Spring Framework 提供的一个 Annotation，用于指定 **Spring Bean 的 Scope**。
>
> 这里的 Scope 决定了 **Spring IoC Container 如何创建和复用 Bean Instance**。
>
> 例如，当多个 Class 都需要使用 `UserService` 时：
>
> - Spring 应该让它们共享同一个 `UserService` Object？
> - 还是每次获取 Bean 时都创建一个新的 `UserService` Object？
>
> 这就是 `@Scope` 要控制的事情。
>
> ## **2. Spring Bean 的 Scope 类型**
>
> | Scope               | 作用                                                         |
> | ------------------- | ------------------------------------------------------------ |
> | `singleton`（默认） | 每个 IoC Container 中，每个 Bean Definition 共享一个 Instance |
> | `prototype`         | 每次向 IoC Container 获取 Bean 时，创建一个新的 Instance     |
> | `request`           | 每个 HTTP Request 使用一个 Instance                          |
> | `session`           | 每个 HTTP Session 使用一个 Instance                          |
> | `application`       | 每个 ServletContext 使用一个 Instance                        |
> | `websocket`         | 每个 WebSocket Session 使用一个 Instance                     |
>
> 后四种主要用于 Web Application。
>
> 目前，你最需要理解的是 `singleton` 和 `prototype`。
>
> ## **3. Singleton Scope**
>
> ```
> @Component
> @Scope("singleton")
> public class UserService {
> }
> ```
>
> 当不同的 Controller 获取 `UserService` Bean 时，它们会共享同一个 Object。
>
> ![Singleton Scope 如何共享？](../../assets/redrawn/spring-singleton-shared-bean.png)
>
> 例如：
>
> ```
> UserService a = context.getBean(UserService.class);
> UserService b = context.getBean(UserService.class);
> 
> System.out.println(a == b); // true
> ```
>
> 由于 `singleton` 是默认 Scope，所以下面两种写法效果相同：
>
> ```
> @Component
> @Scope("singleton")
> public class UserService {
> }
> @Component
> public class UserService {
> }
> ```

**⑤ 使用 @Bean 注册 QueryRunner**

现在，Spring IoC Container 中已经有一个 `DruidDataSource` Bean。

但是 `QueryRunner` 需要依赖它，应该如何获取呢？

教材介绍了两种方式。

**方式一：Method Parameter Injection（推荐）**

```
@Bean
public QueryRunner getQueryRunner(DataSource dataSource) {
    return new QueryRunner(dataSource);
}
```

你可能会好奇：这里的 `dataSource` Parameter 是谁传进来的？

答案是 **Spring 自动传入的**。

当 Spring 准备执行 `getQueryRunner()` 时，它发现这个 Method 需要一个 `DataSource` Object，于是从 IoC Container 中查找符合类型的 Bean，并将它作为 Argument 传入。

![@Bean Method Parameter Injection](../../assets/redrawn/bean-method-parameter-injection.png)

这里同样属于 DI，只不过之前学习的是 Field Injection、Constructor Injection，现在是 `@Bean` Method Parameter Injection。

不需要额外写 `@Autowired`。

**方式二：直接调用另一个 @Bean Method**

```
@Bean
public QueryRunner getQueryRunner() {

    DataSource dataSource = getDruidDataSource();

    return new QueryRunner(dataSource);
}
```

在 Spring 管理的默认 `@Configuration` 模式下，Spring 会通过 Proxy 拦截对 `getDruidDataSource()` 的调用，从而获取已经注册的 Singleton Bean，而不是重复创建 Object。

需要注意，如果设置了 `@Configuration(proxyBeanMethods = false)`，这种 Method Call 就会变成普通 Java Method Call，可能重复创建 Object。这是教材中没有详细说明的地方。

因此，更推荐第一种方式。

**⑥ 测试 Configuration Class**

教材使用纯 Spring Framework 的方式创建 IoC Container：

```
public class Demo15Test {

    public static void main(String[] args) throws Exception {

        AnnotationConfigApplicationContext ioc =
            new AnnotationConfigApplicationContext(
                Demo15Config.class
            );

        QueryRunner queryRunner =
            ioc.getBean(QueryRunner.class);

        String sql = """
            INSERT INTO sys_user(username, password, nickname)
            VALUES('good333', '123456', 'feifei')
            """;

        int affectedRows = queryRunner.update(sql);

        System.out.println(affectedRows);

        ioc.close();
    }
}
```

整个执行过程：

![从创建 Spring Context 到关闭连接池](../../assets/redrawn/spring-ioc-jdbc-execution.png)

如果是在 Spring Boot Application 中，则通常不需要手动创建 `AnnotationConfigApplicationContext`，因为 `SpringApplication.run()` 已经负责创建 IoC Container。

#### **9.1.4 核心知识点总结**

| Annotation        | 核心作用                            |
| ----------------- | ----------------------------------- |
| `@Component`      | 让 Spring 发现并注册 Class          |
| `@Configuration`  | 声明一个 Configuration Class        |
| `@Bean`           | 将 Method 返回的 Object 注册为 Bean |
| `@PropertySource` | 加载外部 Configuration File         |
| `@Value`          | 读取并注入 Property Value           |
| `@Scope`          | 指定 Bean Scope                     |
| `@Autowired`      | 进行 Dependency Injection           |

**最重要的是理解两种 Bean 注册方式**

![两种 Bean 注册方式](../../assets/redrawn/spring-bean-registration-options.png)

两种方式的最终目的完全相同：让 Object 成为 Spring Bean，由 Spring IoC Container 管理。

区别仅在于我们如何告诉 Spring 创建这个 Object。`@Bean` 并不局限于 Third-party Class，自己编写的 Class 也可以使用。

**Configuration Class 本质上就是使用 Java Code 来定义和配置 Spring Beans 的一种方式，也称为 Java-based Configuration。**

> 注意：
>
> `@Configuration` 不一定要在 `@ComponentScan` 的扫描范围内，但它必须通过某种方式被注册到 Spring IoC Container 中，Spring 才会处理它。
>
> ## **1. 通过 Component Scan 自动注册**
>
> `@Configuration` 本身是一个特殊的 `@Component`，因为它的源码包含：
>
> ```
> @Component
> public @interface Configuration {
>     // ...
> }
> ```
>
> 因此，`@ComponentScan` 可以自动发现并注册 `@Configuration` class。
>
> ```
> package com.example.demo;
> 
> @SpringBootApplication
> public class DemoApplication {
>     public static void main(String[] args) {
>         SpringApplication.run(DemoApplication.class, args);
>     }
> }
> ```
>
> `@SpringBootApplication` 默认会扫描当前 package 及其所有 subpackage。
>
> ## **2. 不通过 Component Scan 注册**
>
> 即使 `@Configuration` 不在扫描范围内，也可以通过以下方式注册。
>
> **方式一：使用** `@Import`
>
> ```
> @SpringBootApplication
> @Import(OtherConfig.class)
> public class DemoApplication {
>     // ...
> }
> ```
>
> **方式二：直接传入 Configuration Class**
>
> ```
> ApplicationContext context =
>     new AnnotationConfigApplicationContext(OtherConfig.class);
> ```
>
> **方式三：手动调用** `register()`
>
> ```
> AnnotationConfigApplicationContext context =
>     new AnnotationConfigApplicationContext();
> 
> context.register(OtherConfig.class);
> context.refresh();
> ```
>
> ## **3. 总结**
>
> | 注册方式             | 需要在 Component Scan 范围内？ |
> | -------------------- | ------------------------------ |
> | `@ComponentScan`     | 是                             |
> | `@Import`            | 否                             |
> | Constructor 直接传入 | 否                             |
> | `register()`         | 否                             |
>
> **记住：** `@Configuration` 只是声明一个 class 是 Configuration Class，并不意味着 Spring 会自动发现它。Component Scan 只是 Spring 发现并注册它的其中一种方式。

### 9.2 **MyBatis-Plus Pagination Plugin 分页插件**

#### 9.2.1 什么是 Pagination？为什么需要它？

**Pagination** 指的是将大量数据分成多个 Page，每次只查询和展示其中一页的数据。

例如，你正在开发一个 User Management System，Database 中有 10,000 个 User。

如果直接执行：

```
List<User> users = userMapper.selectList(null);
```

就会一次性查询所有 10,000 个 User。这会增加 Database、Backend、Network 和 Frontend 的负担。

使用 Pagination 后，每次只需要查询 10 个 User。

#### 9.2.2 手动分页（`LIMIT`、`OFFSET` 和 `COUNT`）

在 MySQL 中，我们可以使用 `LIMIT` 和 `OFFSET` 实现 Pagination。

例如，每页显示 10 条数据：

```
-- Page 1
SELECT * FROM user ORDER BY id LIMIT 10 OFFSET 0;

-- Page 2
SELECT * FROM user ORDER BY id LIMIT 10 OFFSET 10;

-- Page 3
SELECT * FROM user ORDER BY id LIMIT 10 OFFSET 20;
```

| Keyword  | 作用               |
| -------- | ------------------ |
| `LIMIT`  | 最多获取多少条数据 |
| `OFFSET` | 跳过前面多少条数据 |

计算公式：

```
offset = (pageNumber - 1) * pageSize;
```

除此之外，我们通常还需要执行另一个 SQL：

```
SELECT COUNT(*) FROM user;
```

因为 Frontend 需要知道总共有多少条数据，才能计算总共有多少个 Page。

**MyBatis-Plus Pagination Plugin 的作用，就是自动帮我们完成这些工作，不需要自己计算 OFFSET、编写 Pagination SQL 和 COUNT SQL。**

#### 9.2.3 配置 Pagination Plugin

MyBatis-Plus 虽然提供了 Pagination 功能，但需要先注册相应的 Interceptor。

教材中的配置代码：

```
@Configuration
public class MPConfiguration {

    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {

        MybatisPlusInterceptor interceptor =
                new MybatisPlusInterceptor();

        interceptor.addInnerInterceptor(
                new PaginationInnerInterceptor(DbType.MYSQL)
        );

        return interceptor;
    }
}
```

**什么是 `MybatisPlusInterceptor`？**

它是 MyBatis-Plus 提供的一个 Interceptor，用于拦截 MyBatis 执行 SQL 的过程，并添加额外功能。

它可以管理多个 `InnerInterceptor`，而 Pagination 只是其中一个功能。

![分页拦截器放在哪？](../../assets/redrawn/mybatis-plus-pagination-plugin-chain.png)

**什么是 `PaginationInnerInterceptor`？**

它才是真正负责 Pagination 的 Interceptor。

它会在 SQL 执行之前，根据 Pagination 参数修改 SQL，并在默认情况下执行 COUNT 查询。

**为什么需要 `DbType.MYSQL`？**

因为不同 DBMS 的 Pagination SQL Syntax 可能不同。

| DBMS        | Pagination Syntax       |
| ----------- | ----------------------- |
| MySQL       | `LIMIT` / `OFFSET`      |
| PostgreSQL  | `LIMIT` / `OFFSET`      |
| Oracle 12c+ | `OFFSET` / `FETCH NEXT` |
| SQL Server  | `OFFSET` / `FETCH NEXT` |

指定 `DbType.MYSQL`，就是告诉 MyBatis-Plus 使用适合 MySQL 的 SQL Syntax。

**为什么使用 `@Configuration` 和 `@Bean`？**

因为我们需要将 `MybatisPlusInterceptor` Object 注册到 Spring IoC Container 中，让 MyBatis-Plus 的配置机制能够获取并使用它。

这就是前面学过的 `@Bean` 的实际应用：将第三方 Library 的 Object 交给 Spring 管理。

#### 9.2.4 分页对象 `IPage` 和 `Page`

MyBatis-Plus 提供了两个重要的 Java Type：

- `IPage<T>`：Interface，定义 Pagination 相关的方法。
- `Page<T>`：Implementation Class，实现 `IPage<T>`。

![IPage<T> 与 Page<T>](../../assets/redrawn/ipage-interface-page-class.png)

例如：

```
IPage<Tiger> page = new Page<>(2, 3);
```

表示：

- `2`：查询第 2 页。
- `3`：每页最多查询 3 条数据。
- `Tiger`：查询结果中的 Entity Type。

**`Page` Object 包含什么？**

| Property  | Default Value | 作用                   |
| --------- | ------------- | ---------------------- |
| `current` | 1             | 当前页码               |
| `size`    | 10            | 每页的数据数量         |
| `total`   | 0             | 符合查询条件的数据总数 |
| `records` | Empty List    | 当前页的数据           |

`Page` **Object 既用于传递查询参数，也用于存储查询结果。**

假设 Database 中有 8 个 Tiger：

```
IPage<Tiger> page = new Page<>(2, 3);

tigerMapper.selectPage(page, null);
```

![selectPage(page, null) 返回哪几条？](../../assets/redrawn/mapper-select-page-result.png)

MyBatis-Plus 会将查询结果填入 `Page` Object。

#### 9.2.5 三种 Pagination 查询方式

教材介绍了三种使用方式。

**① 使用 `BaseMapper`**

假设已经定义好：

```
public interface TigerMapper extends BaseMapper<Tiger> {
}
```

由于 `BaseMapper` 已经提供 `selectPage()` Method，所以可以直接调用。

```
IPage<Tiger> page = new Page<>(2, 3);

IPage<Tiger> result = tigerMapper.selectPage(page, null);
```

`selectPage()` 接收两个 Parameter：

| Parameter      | 作用                                  |
| -------------- | ------------------------------------- |
| `page`         | 指定 Pagination 参数                  |
| `queryWrapper` | 指定查询条件，`null` 表示没有额外条件 |

底层执行的 SQL 大致相当于：

```
SELECT COUNT(*) FROM t_tiger;

SELECT * FROM t_tiger LIMIT 3 OFFSET 3;
```

如果需要添加查询条件，也可以使用之前学过的 `QueryWrapper`。

```
IPage<Tiger> page = new Page<>(1, 2);

QueryWrapper<Tiger> wrapper = new QueryWrapper<>();
wrapper.gt("tiger_salary", 200);

IPage<Tiger> result = tigerMapper.selectPage(page, wrapper);
```

对应的 SQL 大致为：

```
SELECT COUNT(*) FROM t_tiger
WHERE tiger_salary > 200;

SELECT * FROM t_tiger
WHERE tiger_salary > 200
LIMIT 2 OFFSET 0;
```

注意：这里的 `total` 是符合 `tiger_salary > 200` 条件的数据总数，而不是整个 Table 的数据总数。

**② 使用 `Service`**

如果使用 MyBatis-Plus 提供的通用 Service，也可以直接调用 `page()` Method。

```
Page<Tiger> page = new Page<>(2, 3);

Page<Tiger> result = tigerService.page(page);
```

有查询条件时：

```
Page<Tiger> result = tigerService.page(page, wrapper);
```

其底层仍然会通过 Mapper 执行 Pagination 查询。

![Service.page() 怎样完成分页？](../../assets/redrawn/service-page-delegation.png)

**③ 使用 Custom SQL**

如果 `BaseMapper` 提供的方法不能满足需求，例如需要执行复杂的 `JOIN` 查询，我们仍然可以自己编写 SQL，并使用 Pagination Plugin。

**TigerMapper.java**

```
public interface TigerMapper extends BaseMapper<Tiger> {

    IPage<Tiger> selectTigerPage(IPage<?> page);
}
```

**TigerMapper.xml**

```
<select id="selectTigerPage"
        resultType="com.atguigu.hellomp.entity.Tiger">

    SELECT tiger_id, tiger_name, tiger_age, tiger_salary
    FROM t_tiger

</select>
```

**调用 Method：**

```
IPage<Tiger> page = new Page<>(1, 4);

IPage<Tiger> result = tigerMapper.selectTigerPage(page);
```

你会发现，我们在 XML 中并没有编写 `LIMIT`。

这是因为 Pagination Plugin 会识别传入的 `IPage` Parameter，并自动处理 Pagination SQL。

**即使是自己编写的 SQL，也可以享受 MyBatis-Plus 提供的 Pagination 功能。**

#### 9.2.6 如何获取 Pagination 查询结果？

```
result.getCurrent();  // 当前页码
result.getSize();     // 每页最多显示多少条
result.getTotal();    // 符合条件的总记录数
result.getPages();    // 总页数
result.getRecords();  // 当前页的数据 List
```

#### 9.2.7 Pagination Plugin 工作原理

假设 Frontend 请求第 2 页，每页 3 条数据：

![第 2 页的 OFFSET 怎么算？](../../assets/redrawn/pagination-limit-offset.png)

**注意：** 教材提到未配置 Pagination Plugin 会返回空数据，这并不是必然的。通常是 SQL 不会自动添加 Pagination 限制，导致查询全部符合条件的数据。另外，实际开发时建议添加 `ORDER BY`，保证 Pagination 的顺序稳定。

你最需要记住的是：配置好 Pagination Plugin 之后，只需要传入一个 `Page` Object，MyBatis-Plus 就能自动处理 Pagination 查询，而不需要手动编写 `LIMIT`、`OFFSET` 和 `COUNT`。

#### 9.2.8 案例实操

创建 `PageTest` 测试类，演示 t_tiger 表的三种分页方式：

**① 测试类完整代码**

```java
@SpringBootTest
public class PageTest {

    @Autowired
    private TigerService tigerService; // 注入通用Service

    @Autowired
    private TigerMapper tigerMapper;   // 注入通用Mapper

    // 1. 通用Service无条件分页查询t_tiger表
    @Test
    public void testPageService() {
        // 构造分页对象：第2页，每页3条
        Page<Tiger> page = new Page<>(2, 3);
        // 执行分页查询
        Page<Tiger> tigerPage = tigerService.page(page);
        
        // 打印分页结果
        System.out.println("总记录数：" + tigerPage.getTotal());
        System.out.println("总页数：" + tigerPage.getPages());
        System.out.println("当前页数据：");
        tigerPage.getRecords().forEach(System.out::println);
    }

    // 2. 通用Mapper条件分页查询t_tiger表（薪资>200的老虎）
    @Test
    public void testPageMapper() {
        // 构造分页对象：第1页，每页2条
        IPage<Tiger> page = new Page<>(1, 2);
        // 构造查询条件：tiger_salary > 200
        QueryWrapper<Tiger> wrapper = new QueryWrapper<>();
        wrapper.gt("tiger_salary", 200);
        
        // 执行条件分页查询
        IPage<Tiger> tigerPage = tigerMapper.selectPage(page, wrapper);
        
        // 打印结果
        System.out.println("符合条件的总记录数：" + tigerPage.getTotal());
        System.out.println("当前页数据：");
        tigerPage.getRecords().forEach(System.out::println);
    }

    // 3. 自定义SQL分页查询t_tiger表
    @Test
    public void testCustomMapper() {
        // 构造分页对象：第1页，每页4条
        IPage<Tiger> page = new Page<>(1, 4);
        // 执行自定义SQL分页
        IPage<Tiger> tigerPage = tigerMapper.selectTigerPage(page);
        
        // 打印结果
        System.out.println("总记录数：" + tigerPage.getTotal());
        System.out.println("当前页数据：");
        tigerPage.getRecords().forEach(System.out::println);
    }
}
```

**② 补充自定义分页的 Mapper 配置**

**`TigerMapper` 接口添加方法**

```java
package com.atguigu.hellomp.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.atguigu.hellomp.entity.Tiger;

public interface TigerMapper extends BaseMapper<Tiger> {
    // 自定义t_tiger表分页查询方法
    IPage<Tiger> selectTigerPage(IPage<?> page);
}
```

**创建 `TigerMapper.xml` 文件**

路径：`resources/mapper/TigerMapper.xml`（MyBatis-Plus 默认扫描`classpath*:/mapper/**/*.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE mapper
        PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN"
        "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
<!-- namespace需与Mapper接口全类名一致 -->
<mapper namespace="com.atguigu.hellomp.mapper.TigerMapper">
    <!-- 自定义分页查询：只需写基础查询逻辑，分页由插件自动处理 -->
    <select id="selectTigerPage" resultType="com.atguigu.hellomp.entity.Tiger">
        select tiger_id, tiger_name, tiger_age, tiger_salary 
        from t_tiger
    </select>
</mapper>
```

关键配置说明（适配 t_tiger 表）

若需修改 Mapper.xml 文件路径，可在`application.yml`中配置

```yaml
mybatis-plus:
  # 自定义Mapper.xml扫描路径（适配t_tiger表的TigerMapper.xml）
  mapper-locations: classpath*:/mapper/**/*.xml
  # 可选：配置实体类别名包，简化XML中的resultType
  type-aliases-package: com.atguigu.hellomp.entity
```



### 9.3 MyBatisX 插件

MyBatis-Plus 提供了一个 IDEA 插件——`MyBatisX`，使用它可根据数据库快速生成`Entity`、`Mapper`、`Mapper.xml`、`Service`、`ServiceImpl`等代码，使用户更专注于业务。

下面演示具体用法

1. **安装插件**

   在 IDEA 插件市场搜索`MyBatisX`，进行在线安装

   <img src="../../assets/mybatisx-e398c44ea1ba.png" style="zoom: 50%;" />

2. **配置数据库连接**

   在 IDEA 中配置数据库连接

   <img src="../../assets/idea-8b9530befb15.png" style="zoom: 60%;" />

3. **生成代码**

   首先将之前编写的`User`、`UserMapper`、`UserService`、`UserServiceImpl`全部删除，然后按照下图指示使用插件生成代码

   <img src="../../assets/image-3bf96986ec32.png" style="zoom:67%;" />

   配置实体类相关信息

   <img src="../../assets/image-736b90d2376f.png" style="zoom: 50%;" />

   配置代码模版信息

   <img src="../../assets/image-f1d014f20746.png" style="zoom: 50%;" />

   点击Finish然后查看生成的代码。
