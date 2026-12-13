## **1. Maven Fundamentals**

### **Q1. What is Maven, and why do we use it?**

**Answer:**

Maven is a build automation and dependency management tool primarily used for Java projects.

It has two main responsibilities:

- **Dependency Management:** Automatically downloads, resolves and manages external libraries required by a project.
- **Build Management:** Automates the process of compiling, testing, packaging and deploying a project.

Maven also provides a standardized project structure, making projects easier to maintain and collaborate on.

### **Q2. What is POM in Maven?**

**Answer:**

POM stands for **Project Object Model**. It is represented by the `pom.xml` file, which contains the configuration and information about a Maven project.

It defines information such as:

- Project coordinates
- Dependencies
- Build configurations
- Plugins
- Parent project
- Modules

Maven reads the `pom.xml` file to determine how to manage dependencies and build the project.

### **Q3. What are** `groupId`**,** `artifactId`**,** `version` **and** `packaging` **in Maven?**

**Answer:**

| Attribute    | Description                                  | Example        |
| ------------ | -------------------------------------------- | -------------- |
| `groupId`    | Identifies the organization or project group | `com.example`  |
| `artifactId` | Identifies the project or module             | `user-service` |
| `version`    | Identifies the project version               | `1.0.0`        |
| `packaging`  | Specifies the packaging type                 | `jar`          |

The combination of `groupId`, `artifactId` and `version` is known as **GAV**, which identifies a project artifact in a Maven Repository.

### **Q4. What is the difference between JAR, WAR and POM packaging?**

**Answer:**

| Packaging | Description                                                  |
| --------- | ------------------------------------------------------------ |
| `jar`     | Packages compiled Java classes and resources into a Java Archive. |
| `war`     | Packages a Web Application for deployment to a Servlet Container such as Tomcat. |
| `pom`     | Typically used for Parent Projects, Aggregator Projects or BOMs without generating a JAR or WAR. |

The default packaging type in Maven is `jar`.

> **BOM（Bill of Materials）** 在 Maven 中是一种特殊的 POM，用于集中管理一组相关 dependencies 的版本，确保它们之间的兼容性。
>
> **1. 为什么叫 Bill of Materials？**
>
> 这个名称来源于制造业。
>
> 例如，制造一辆汽车需要一份 Bill of Materials，记录所需要的零件、型号、规格和数量。
>
> Maven 借用了这个概念：一个软件项目也由许多 dependencies 组成，而 BOM 就像一份软件零件的版本清单。

### **Q5. What is the standard project structure of Maven?**

**Answer:**

```
my-project/
├── pom.xml
├── src/
│   ├── main/
│   │   ├── java/
│   │   └── resources/
│   └── test/
│       ├── java/
│       └── resources/
└── target/
```

| Directory            | Purpose                    |
| -------------------- | -------------------------- |
| `src/main/java`      | Application source code    |
| `src/main/resources` | Application resource files |
| `src/test/java`      | Test source code           |
| `src/test/resources` | Test resource files        |
| `target`             | Generated build output     |

This standard structure allows Maven to locate source code, resources and tests without requiring additional configuration.

## **2. Dependency Management**

### **Q6. How does Maven manage dependencies?**

**Answer:**

Developers declare the required dependencies in the `pom.xml` file using their Maven coordinates.

Maven automatically resolves these dependencies, downloads them from repositories when necessary, stores them in the Local Repository and makes them available to the project.

For example:

```
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
    <version>2.15.0</version>
</dependency>
```

Developers do not need to manually download and import JAR files.

### **Q7. What is a Transitive Dependency?**

**Answer:**

A Transitive Dependency is a dependency that a project indirectly depends on through another dependency.

![CleanShot 2026-12-09 at 10.57.28 AM](./assets/CleanShot%202026-12-09%20at%2010.57.28%20AM.png)

If Project A depends on Library B, and Library B depends on Library C, Maven can automatically include Library C in Project A.

This eliminates the need to manually declare every dependency required by a library.

### **Q8. What are Dependency Scopes in Maven?**

**Answer:**

Dependency Scopes determine when a dependency is available during the compilation, testing and execution of a project.

| Scope      | Compile Classpath | Test Classpath | Runtime Classpath | Transitive |
| ---------- | ----------------- | -------------- | ----------------- | ---------- |
| `compile`  | Yes               | Yes            | Yes               | Yes        |
| `provided` | Yes               | Yes            | No                | No         |
| `runtime`  | No                | Yes            | Yes               | Yes        |
| `test`     | No                | Yes            | No                | No         |

Common examples:

- `compile`: Jackson
- `provided`: Servlet API when using an external Tomcat
- `runtime`: MySQL JDBC Driver
- `test`: JUnit

The default scope is `compile`.

### **Q9. What is the difference between** `compile` **and** `provided` **scope?**

**Answer:**

A dependency with `compile` scope is available during compilation, testing and runtime.

A dependency with `provided` scope is available during compilation and testing, but Maven expects the runtime environment to provide it.

For example, when deploying a traditional Web Application to an external Tomcat server, the Servlet API can use `provided` scope because Tomcat already provides it at runtime.

### **Q10. How does Maven resolve Dependency Version Conflicts?**

**Answer:**

Maven uses the **Nearest Definition** rule to resolve dependency version conflicts.

The version with the shortest dependency path from the current project is selected. If the paths have the same length, the first declared dependency path takes priority.

![CleanShot 2026-12-09 at 11.19.52 AM](./assets/CleanShot%202026-12-09%20at%2011.19.52%20AM.png)

In this example, Maven selects X version 2.0 because its dependency path is shorter.

**Maven does not necessarily select the latest version.**

### **Q11. How can you manually resolve a Dependency Conflict?**

**Answer:**

There are three common approaches:

- Explicitly declare the required dependency version in `pom.xml`.
- Use `<dependencyManagement>` to control dependency versions.
- Use `<exclusions>` to exclude unwanted Transitive Dependencies.

For example:

```
<dependency>
    <groupId>com.example</groupId>
    <artifactId>library-b</artifactId>
    <version>1.0.0</version>

    <exclusions>
        <exclusion>
            <groupId>com.example</groupId>
            <artifactId>library-c</artifactId>
        </exclusion>
    </exclusions>
</dependency>
```

This prevents `library-c` from being introduced through `library-b`.

However, developers must ensure that the selected dependency versions are compatible.

### **Q12. What is the difference between** `dependencies` **and** `dependencyManagement`**?**

**Answer:**

`<dependencies>` actually introduces dependencies into the project, whereas `<dependencyManagement>` centrally manages dependency versions and other dependency configurations without directly introducing those dependencies.

| Feature                                             | `dependencies` | `dependencyManagement`             |
| --------------------------------------------------- | -------------- | ---------------------------------- |
| Introduces dependencies                             | Yes            | No                                 |
| Manages dependency versions                         | Yes            | Yes                                |
| Child projects automatically receive the dependency | Yes            | No                                 |
| Child projects can omit the managed version         | Yes            | Yes, when declaring the dependency |

For example, a Parent POM can define the Jackson version inside `<dependencyManagement>`. Child Projects can then declare Jackson without specifying its version.

This ensures consistent dependency versions across multiple modules.

### **Q13. How do you check the Dependency Tree of a Maven project?**

**Answer:**

We can use the following command:

```
mvn dependency:tree
```

It displays the hierarchical relationship between Direct Dependencies and Transitive Dependencies.

It is particularly useful for identifying unwanted dependencies, dependency conflicts and unexpected dependency versions.



## **3. Maven Build Lifecycle**

### **Q14. What is the Maven Build Lifecycle?**

**Answer:**

The Maven Build Lifecycle is a predefined sequence of phases that defines how a project is built.

Maven provides three built-in lifecycles:

| Lifecycle | Purpose                                           |
| --------- | ------------------------------------------------- |
| `clean`   | Removes previous build outputs                    |
| `default` | Builds, tests, packages and publishes the project |
| `site`    | Generates project documentation and reports       |

Some important phases of the default lifecycle are:

<img src="./assets/CleanShot%202026-12-09%20at%2011.22.27%20AM.png" alt="CleanShot 2026-12-09 at 11.22.27 AM" style="zoom:80%;" />

When a phase is executed, all preceding phases within the same lifecycle are also executed.

### **Q15. What happens when you execute** `mvn clean package`**?**

**Answer:**

Maven first executes the `clean` lifecycle to remove the previous build output, usually the `target` directory.

It then executes the default lifecycle up to the `package` phase, which processes resources, compiles source code, compiles and runs unit tests, and packages the application.

The generated JAR or WAR file is normally stored in the `target` directory.

### **Q16. What is the difference between** `mvn package`**,** `mvn install` **and** `mvn deploy`**?**

**Answer:**

| Command       | Purpose                            | Destination       |
| ------------- | ---------------------------------- | ----------------- |
| `mvn package` | Packages the project               | `target/`         |
| `mvn install` | Packages and installs the artifact | Local Repository  |
| `mvn deploy`  | Builds and publishes the artifact  | Remote Repository |

`mvn install` allows other Maven projects on the same machine to use the artifact as a dependency.

`mvn deploy` allows other developers or systems to obtain the artifact from a Remote Repository.

**Note:** `mvn deploy` does not mean deploying an application to a Web Server.

### **Q17. If you execute** `mvn package`**, will Maven automatically execute** `compile` **and** `test`**?**

**Answer:**

Yes. Maven automatically executes all preceding phases within the same lifecycle.

Since `compile` and `test` come before `package` in the default lifecycle, they are normally executed automatically.

However, `clean` belongs to a separate lifecycle, so it is not automatically executed.

### **Q18. What is the difference between a Dependency and a Plugin in Maven?**

**Answer:**

A Dependency is a library required by the application, whereas a Plugin is a tool that performs tasks during the Maven Build Process.

| Dependency                         | Plugin                                       |
| ---------------------------------- | -------------------------------------------- |
| Used by the application            | Used by Maven                                |
| Provides application functionality | Performs build tasks                         |
| `<dependencies>`                   | `<build><plugins>`                           |
| Jackson, MyBatis, JUnit            | Maven Compiler Plugin, Maven Surefire Plugin |

For example, Jackson helps an application process JSON, while the Maven Compiler Plugin helps Maven compile Java source code.

### **Q19. How do you skip tests when building a Maven project?**

**Answer:**

To skip test execution:

```
mvn clean package -DskipTests
```

To skip both test compilation and test execution:

```
mvn clean package -Dmaven.test.skip=true
```

The difference is that `-DskipTests` still compiles test source code.

## **4. Maven Repository**

### **Q20. What is a Maven Repository?**

**Answer:**

A Maven Repository is a storage location for project artifacts, dependencies, plugins and their associated metadata.

There are three commonly discussed repository categories:

| Repository                | Description                                        |
| ------------------------- | -------------------------------------------------- |
| Local Repository          | Stores artifacts on the developer's machine        |
| Central Repository        | Maven's default public Remote Repository           |
| Private Remote Repository | Stores and shares artifacts within an organization |

The default Local Repository location is:

```
~/.m2/repository
```

### **Q21. How does Maven download dependencies?**

**Answer:**

Maven generally checks whether the required dependency is available in the Local Repository.

If it is unavailable or needs to be updated, Maven searches the configured Remote Repositories, which include Maven Central by default.

Once downloaded, the dependency is cached in the Local Repository for future use.

<img src="./assets/CleanShot%202026-12-09%20at%2011.49.34%20AM.png" alt="CleanShot 2026-12-09 at 11.49.34 AM" style="zoom:80%;" />

### **Q22. What would you do if Maven failed to download a dependency?**

**Answer:**

I would first check whether the dependency coordinates and version are correct. Then I would check the network connection, repository configuration and whether the artifact actually exists.

If Maven has cached a previous download failure, I can force an update using:

```
mvn clean install -U
```

If the problem is caused by corrupted local files, I can remove the affected dependency directory from the Local Repository and rebuild the project.

### **Q23. What is the difference between a SNAPSHOT and a Release version?**

**Answer:**

A SNAPSHOT version represents a version that is still under development and may change over time.

A Release version represents a published, stable version that should remain unchanged.

| SNAPSHOT                  | Release                 |
| ------------------------- | ----------------------- |
| `1.0.0-SNAPSHOT`          | `1.0.0`                 |
| Under development         | Published version       |
| Can be updated            | Should remain immutable |
| Common during development | Common in production    |

Maven can periodically check Remote Repositories for updated SNAPSHOT artifacts.
