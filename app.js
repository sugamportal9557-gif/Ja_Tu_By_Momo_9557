const course = [
  {
    title: 'Start here', lessons: [
      { id: 'welcome', title: 'Welcome to Java', time: '5 min', level: 'Start here', lead: 'A friendly, practical path from your very first line of code to building useful services with Spring Boot and AI.', sections: [
        { heading: 'You can start from zero', text: 'This course assumes you have never programmed before. We will introduce one idea at a time, explain the words, and connect each idea to a familiar real-world situation. You do not need to memorize everything: practice, curiosity, and a working Java Development Kit (JDK) are enough.' },
        { heading: 'Where this path goes', list: ['Java basics: values, decisions, loops, methods, and object-oriented programming.', 'Everyday Java: exceptions, collections, generics, files, and tests.', 'Data and persistence: SQL, JDBC, JPA, and Hibernate.', 'Web development: HTTP, REST APIs, Spring, and Spring Boot.', 'Production skills: configuration, security, observability, and deployment.', 'Applied AI: connect a Spring Boot application to an AI model safely.'] },
        { heading: 'How to use the course', text: 'Follow the lessons in order. Type out the examples instead of only reading them, change the values, and predict what will happen before you run the code. Your lesson checkmarks are saved in this browser. Search the course from the menu whenever you want to revisit a topic.' },
        { type: 'callout', title: 'A gentle expectation', text: 'This is a learning roadmap and a set of guided lessons, not a claim that you can master every Java library in a day. Build the small examples, then grow them into a project as your skills develop.' },
        { heading: 'Your first useful habit', text: 'When something goes wrong, read the first error message, note the file and line number, then make one small change and run again. Debugging is part of programming—not proof that you are bad at it.' }
      ], exercise: 'Write down one small thing you would like a computer program to help you do. We will use this kind of real-world question throughout the course.' },
      { id: 'setup', title: 'Install Java & run a program', time: '10 min', level: 'First steps', lead: 'Get a Java development kit, make a tiny program, and learn the difference between source code and a running application.', sections: [
        { heading: 'JDK, source, and runtime', text: 'The JDK (Java Development Kit) includes tools to compile and run Java. Choose a current long-term-support JDK such as 21 or 25 from a trusted distribution such as Eclipse Temurin or Oracle. An editor such as IntelliJ IDEA Community is helpful, but a plain text editor and terminal work too.' },
        { type: 'scenario', title: 'Think of a recipe', text: 'Your .java file is the written recipe. The compiler checks it and turns it into bytecode. The Java Virtual Machine (JVM) runs that bytecode on your operating system.' },
        { heading: 'Your first program', code: `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}`, language: 'Hello.java' },
        { heading: 'Run it from a terminal', code: `javac Hello.java
java Hello`, language: 'Terminal' },
        { heading: 'Read the structure', list: ['class Hello gives the program a class name. Save it as Hello.java.', 'main is where this simple program starts.', 'System.out.println displays a line of text.', 'Braces { } group the class and method; the semicolon ends a statement.'] },
        { type: 'callout', title: 'Modern Java shortcut', text: 'On recent JDKs you can also try java Hello.java to run a single source file directly. The javac/java steps teach what compilation does.' }
      ], exercise: 'Change the message to print your name and one sentence about what you want to build.' },
    ]
  },
  {
    title: 'Java foundations', lessons: [
      { id: 'variables', title: 'Variables & data types', time: '12 min', level: 'Foundations', lead: 'Store information with clear names, choose a type for each value, and avoid common beginner mistakes.', sections: [
        { heading: 'A named place for a value', text: 'A variable gives a value a name so the program can use it later. Java is statically typed: you declare the kind of value a variable can hold. Pick names that describe the meaning, not just its type.' },
        { type: 'scenario', title: 'A tiny shop checkout', text: 'A book title is text, the number of books is a whole number, and the price can include cents. Choosing the right type helps Java catch mistakes early.' },
        { heading: 'Declare and use values', code: `String bookTitle = "Clean Code";
int quantity = 2;
double unitPrice = 19.95;
boolean inStock = true;

double total = quantity * unitPrice;
System.out.println(bookTitle + " total: $" + total);`, language: 'Java' },
        { heading: 'Everyday types', list: ['int: whole numbers such as 12.', 'double: decimal measurements such as 3.5.', 'boolean: true or false.', 'String: text such as "Java". String is a class, not a primitive type.', 'Use long for very large whole numbers; use BigDecimal for exact money calculations.'] },
        { type: 'callout', title: 'Money deserves care', text: 'Floating-point types like double can represent some decimal fractions approximately. For financial amounts, use BigDecimal and choose a rounding rule deliberately.' }
      ], exercise: 'Create variables for a product name, quantity, and unit price. Calculate and print the subtotal.' },
      { id: 'operators', title: 'Operators & expressions', time: '9 min', level: 'Foundations', lead: 'Combine values to calculate results, compare data, and build readable decisions.', sections: [
        { heading: 'Expressions produce values', text: 'An expression combines values and operators. Arithmetic uses +, -, *, /, and %. Comparisons such as < and == produce a boolean. Parentheses make the intended order clear.' },
        { heading: 'Calculate a basket total', code: `int apples = 3;
double pricePerApple = 0.80;
double subtotal = apples * pricePerApple;
double delivery = subtotal >= 20 ? 0 : 4.50;
double total = subtotal + delivery;

System.out.println("Total: " + total);`, language: 'Java' },
        { heading: 'Keep types in mind', list: ['Integer division drops the fractional part: 5 / 2 is 2. Use 5.0 / 2 to get 2.5.', '== compares primitive values; use .equals() to compare String contents.', '&& means AND, || means OR, and ! means NOT.', 'The conditional operator (condition ? a : b) is useful for short choices; use if/else when the choice needs explanation.'] },
        { type: 'scenario', title: 'Shipping threshold', text: 'An online shop offers free delivery when the basket reaches a minimum. A comparison checks the subtotal, and a conditional expression chooses the delivery charge.' }
      ], exercise: 'Change the basket quantities and delivery threshold. Predict the total before running the program.' },
      { id: 'conditions', title: 'Decisions: if, else & switch', time: '11 min', level: 'Foundations', lead: 'Teach a program to choose what to do based on the information it receives.', sections: [
        { heading: 'Programs make decisions', text: 'An if statement runs code only when its boolean condition is true. else handles the alternative. Use else if for additional branches; use switch when one value has several clearly named cases.' },
        { type: 'scenario', title: 'A ticket kiosk', text: 'A cinema kiosk checks age and ticket type before choosing a price. In a real service you would also validate input and keep the pricing rules easy to test.' },
        { heading: 'Age-based access', code: `int age = 16;

if (age >= 18) {
    System.out.println("Adult ticket");
} else if (age >= 13) {
    System.out.println("Teen ticket");
} else {
    System.out.println("Child ticket");
}`, language: 'Java' },
        { heading: 'Use switch for a menu choice', code: `String choice = "tea";
switch (choice) {
    case "tea" -> System.out.println("Brewing tea");
    case "coffee" -> System.out.println("Brewing coffee");
    default -> System.out.println("Unknown drink");
}`, language: 'Java' },
        { type: 'callout', title: 'Order matters', text: 'In the age example, check the largest threshold first. If you check age >= 13 first, an adult would match that branch and never reach the adult case.' }
      ], exercise: 'Add a student ticket option to the kiosk. Write down the rule before changing the code.' },
      { id: 'loops', title: 'Repeat work with loops', time: '12 min', level: 'Foundations', lead: 'Use loops to repeat predictable work without copying and pasting the same instruction.', sections: [
        { heading: 'Repeat without repetition', text: 'A for loop is useful when you know the count or want to visit each item. A while loop repeats while a condition remains true. Always make sure the loop can eventually finish.' },
        { type: 'scenario', title: 'Monthly savings', text: 'A savings calculator can add one month of contributions at a time. The loop lets the same calculation work for 12 months or 120 months.' },
        { heading: 'Count a savings plan', code: `double balance = 0;
double monthlyDeposit = 100;

for (int month = 1; month <= 6; month++) {
    balance += monthlyDeposit;
    System.out.println("Month " + month + ": " + balance);
}`, language: 'Java' },
        { heading: 'Choose the right loop', list: ['for: repeat a known number of times or iterate through a range.', 'while: repeat until a condition changes.', 'break exits a loop; continue skips to the next iteration. Use them sparingly so the flow stays easy to follow.', 'For collections, prefer the enhanced for loop or collection methods over manual index handling.'] }
      ], exercise: 'Change the savings example to run for 12 months. Add a one-time opening balance.' },
      { id: 'methods', title: 'Methods & reusable code', time: '13 min', level: 'Foundations', lead: 'Give a task a name, accept inputs, and return a result so your program is easier to reuse and understand.', sections: [
        { heading: 'One method, one useful job', text: 'A method is a named block of code. Parameters are inputs; a return value is the output. A void method performs an action without returning a value. Small methods are easier to explain and test.' },
        { heading: 'Extract a calculation', code: `public class Discount {
    static double finalPrice(double price, double percentOff) {
        return price * (1 - percentOff / 100);
    }

    public static void main(String[] args) {
        double price = finalPrice(50.00, 10);
        System.out.println(price);
    }
}`, language: 'Discount.java' },
        { heading: 'Understand the signature', list: ['static: this introductory method belongs to the class.', 'double: the method returns a decimal number.', 'finalPrice: the descriptive method name.', 'double price, double percentOff: the parameter types and names.', 'return sends a result to the caller.'] },
        { type: 'callout', title: 'Validate at the boundary', text: 'If negative prices are not allowed, decide where to reject them. Clear input validation prevents invalid values from quietly spreading through the program.' }
      ], exercise: 'Add a method that calculates a price after tax, then call it with two different prices.' },
    ]
  },
  {
    title: 'Object-oriented Java', lessons: [
      { id: 'classes', title: 'Classes, objects & constructors', time: '15 min', level: 'Object-oriented Java', lead: 'Model a real thing with a class, create objects from that design, and keep each object’s data together.', sections: [
        { heading: 'A class is a design; an object is one instance', text: 'A class describes fields (state) and methods (behavior). A constructor establishes a valid initial state when an object is created. The new keyword creates an instance.' },
        { type: 'scenario', title: 'A library catalogue', text: 'A Book is not one specific book. It is the design for every book record. Each Book object can have its own title and author.' },
        { heading: 'Make a Book class', code: `public class Book {
    private final String title;
    private final String author;

    public Book(String title, String author) {
        this.title = title;
        this.author = author;
    }

    public String getTitle() {
        return title;
    }
}`, language: 'Book.java' },
        { heading: 'Create an object', code: `Book book = new Book("Dune", "Frank Herbert");
System.out.println(book.getTitle());`, language: 'Java' },
        { heading: 'Why private fields?', text: 'The private modifier prevents other code from changing the fields directly. The constructor controls how an object starts, and public methods provide an intentional way to use it. This practice is called encapsulation.' }
      ], exercise: 'Add an ISBN field to Book and pass it through the constructor.' },
      { id: 'oop', title: 'Encapsulation, inheritance & interfaces', time: '15 min', level: 'Object-oriented Java', lead: 'Understand Java’s core object-oriented ideas—and learn when composition is a better fit than inheritance.', sections: [
        { heading: 'Encapsulation protects rules', text: 'Keep an object’s internal state private and expose operations that maintain valid rules. For example, a BankAccount should offer deposit and withdraw methods instead of a public balance anyone can change.' },
        { heading: 'Interfaces describe a capability', code: `interface Notifier {
    void send(String message);
}

class EmailNotifier implements Notifier {
    public void send(String message) {
        System.out.println("Email: " + message);
    }
}`, language: 'Java' },
        { heading: 'Inheritance and composition', text: 'Inheritance (extends) represents a genuine “is a” relationship and reuses behavior from a parent class. Composition represents “has a”: a class keeps another object and delegates work to it. Prefer composition when it makes responsibilities easier to change.' },
        { type: 'scenario', title: 'Payment options', text: 'A checkout can depend on a PaymentProcessor interface. A card processor and a bank-transfer processor each implement the same capability. The checkout does not need to know the inner details of either provider.' },
        { type: 'callout', title: 'Learn the limits, too', text: 'Avoid deep inheritance trees and giant “do everything” classes. Interfaces and small collaborators help keep code replaceable and testable.' }
      ], exercise: 'Imagine two notification channels. Name the behavior both share and one detail that differs.' },
    ]
  },
  {
    title: 'Everyday Java', lessons: [
      { id: 'strings', title: 'Strings, enums & records', time: '12 min', level: 'Everyday Java', lead: 'Represent text and fixed choices clearly, and use modern Java records for simple immutable data.', sections: [
        { heading: 'Text is an object', text: 'String objects are immutable: operations create a new result rather than changing the original text. Use .equals() for text equality, and use StringBuilder when assembling text repeatedly in a loop.' },
        { heading: 'Represent fixed choices', code: `enum OrderStatus {
    NEW, PAID, SHIPPED, CANCELLED
}

record Customer(String name, String email) { }

Customer customer = new Customer("Mina", "mina@example.com");
OrderStatus status = OrderStatus.PAID;`, language: 'Java' },
        { heading: 'When records help', text: 'A record is a concise data carrier. Java generates its constructor, accessors, equals, hashCode, and toString. Use a regular class when you need mutable state or behavior beyond a simple data shape.' },
        { type: 'callout', title: 'Compare text safely', text: 'Use "paid".equals(input) when input might be null, or validate input first and call input.equals("paid"). Do not use == to compare String contents.' }
      ], exercise: 'Add a DELIVERED order status and create a Customer record for a fictional shopper.' },
      { id: 'exceptions', title: 'Exceptions & error handling', time: '14 min', level: 'Everyday Java', lead: 'Respond to failures deliberately, distinguish expected problems from bugs, and keep error messages useful.', sections: [
        { heading: 'Failures are part of real inputs', text: 'An exception interrupts normal execution. A try block contains risky work, catch handles a particular failure, and finally runs cleanup. Checked exceptions must be handled or declared; unchecked exceptions commonly represent programming errors or invalid arguments.' },
        { type: 'scenario', title: 'Loading a customer file', text: 'A file can be missing or unreadable. The program should explain the problem, not quietly pretend the file loaded successfully.' },
        { heading: 'Handle a known failure', code: `try {
    String text = java.nio.file.Files.readString(
        java.nio.file.Path.of("customer.txt")
    );
    System.out.println(text);
} catch (java.io.IOException exception) {
    System.err.println("Could not read customer.txt: "
        + exception.getMessage());
}`, language: 'Java' },
        { heading: 'Reliable handling', list: ['Catch the most specific exception you can handle meaningfully.', 'Do not swallow an exception with an empty catch block.', 'Use try-with-resources for AutoCloseable resources such as files and database connections.', 'Validate bad input near the boundary; do not use exceptions for ordinary branching.'] },
        { type: 'callout', title: 'Preserve the cause', text: 'When translating a lower-level exception into a domain-specific one, include the original exception as the cause. It makes the underlying failure traceable.' }
      ], exercise: 'Add a clear message to the file example that tells someone how to recover when the file is missing.' },
      { id: 'collections', title: 'Collections: List, Set & Map', time: '16 min', level: 'Everyday Java', lead: 'Choose the right container for a group of values and use the Java Collections Framework to work with them.', sections: [
        { heading: 'Pick by the shape of the problem', list: ['List: an ordered sequence that can contain duplicates; ArrayList is a common default.', 'Set: unique values; HashSet is useful when membership checks matter and order does not.', 'Map: key-to-value lookups; HashMap is a common default for in-memory mappings.'] },
        { type: 'scenario', title: 'An online shop’s cart', text: 'The cart preserves line items, a set can track unique coupon codes, and a map can look up a product by its SKU.' },
        { heading: 'Work with a list and map', code: `import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

List<String> cart = new ArrayList<>();
cart.add("notebook");
cart.add("pen");

Map<String, Integer> stock = new HashMap<>();
stock.put("notebook", 8);
stock.put("pen", 20);
System.out.println(stock.get("pen"));`, language: 'Java' },
        { heading: 'Prefer clear iteration', code: `for (String item : cart) {
    System.out.println(item);
}`, language: 'Java' },
        { type: 'callout', title: 'Missing keys can happen', text: 'Map.get returns null when a key is absent. Use containsKey, getOrDefault, or a deliberate null check so missing data does not cause a surprise NullPointerException.' }
      ], exercise: 'Add two more cart items. Create a stock lookup for each and print a helpful message for a product that is not in the map.' },
      { id: 'generics', title: 'Generics, lambdas & streams', time: '16 min', level: 'Everyday Java', lead: 'Keep collections type-safe, use small functions as values, and express common data transformations clearly.', sections: [
        { heading: 'Generics preserve type information', text: 'A type parameter such as List<String> says which kind of value belongs in a list. The compiler catches accidental type mismatches before the program runs.' },
        { heading: 'A lambda is a small function', code: `List<String> names = List.of("Ravi", "Asha", "Jo");
names.stream()
    .filter(name -> name.length() >= 3)
    .map(String::toUpperCase)
    .forEach(System.out::println);`, language: 'Java' },
        { heading: 'Read the pipeline', list: ['stream() starts a stream over the list.', 'filter keeps values matching the condition.', 'map transforms each remaining name.', 'forEach performs a final action.'] },
        { type: 'callout', title: 'Do not stream everything', text: 'A plain loop is often clearer for simple steps, complex branching, or code with side effects. Streams are most useful for readable transformations and aggregations.' },
        { heading: 'A word about concurrency', text: 'Streams are sequential by default. Do not switch to parallelStream() as a performance shortcut without measuring, understanding thread safety, and checking the work is independent.' }
      ], exercise: 'Filter a list of product names to those containing the letter "a", ignoring case.' },
      { id: 'files', title: 'Files, dates & useful APIs', time: '13 min', level: 'Everyday Java', lead: 'Use standard library APIs for common tasks instead of writing fragile custom parsing and date logic.', sections: [
        { heading: 'Read and write text files', text: 'The java.nio.file API provides Path and Files helpers. For small files, readString is convenient. For larger files, read line-by-line rather than loading everything into memory.' },
        { heading: 'Dates without timezone confusion', code: `import java.time.LocalDate;
import java.time.Instant;

LocalDate dueDate = LocalDate.of(2027, 1, 15);
Instant recordedAt = Instant.now();
System.out.println(dueDate);
System.out.println(recordedAt);`, language: 'Java' },
        { heading: 'Choose a time type by meaning', list: ['LocalDate: a calendar date without a time or timezone, such as a birthday.', 'Instant: a moment on the UTC timeline, useful for recording events.', 'ZonedDateTime: a date and time in a named timezone, such as Europe/Paris.', 'Avoid the older Date and Calendar APIs in new code unless integrating with legacy APIs.'] },
        { type: 'scenario', title: 'A delivery promise', text: 'A delivery date is a calendar date in a local market; the time a parcel event was recorded should be a precise timestamp. Those are different concepts, so use different types.' }
      ], exercise: 'Pick the Java time type for a birthday, a server log event, and a meeting in a named timezone.' },
    ]
  },
  {
    title: 'Build reliable software', lessons: [
      { id: 'testing', title: 'Testing with JUnit', time: '14 min', level: 'Quality', lead: 'Check behavior with small, repeatable tests so changes do not quietly break useful features.', sections: [
        { heading: 'Tests describe behavior', text: 'A unit test calls a small piece of code with known inputs and checks the result. Tests are code too: name them clearly, keep them focused, and make failure messages useful.' },
        { heading: 'A JUnit 5 example', code: `import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class DiscountTest {
    @Test
    void appliesTenPercentOff() {
        assertEquals(45.0, Discount.finalPrice(50.0, 10));
    }
}`, language: 'JUnit' },
        { heading: 'What to test', list: ['A normal, valid case.', 'An important boundary, such as zero or the minimum allowed value.', 'Invalid input if the method promises to reject it.', 'A regression: a previously discovered bug should get a test.'] },
        { type: 'callout', title: 'Test outcomes, not implementation trivia', text: 'A good test says what a user or another part of the program can rely on. Avoid tests that only repeat the internal steps of the method.' }
      ], exercise: 'Write down one normal input and one boundary input for a method that calculates shipping.' },
      { id: 'build', title: 'Maven, Gradle & project structure', time: '14 min', level: 'Quality', lead: 'Manage dependencies and repeatable builds with tools used across real Java projects.', sections: [
        { heading: 'Why use a build tool?', text: 'Maven and Gradle download declared libraries, compile code, run tests, and package applications consistently. Commit build files and the Maven Wrapper or Gradle Wrapper so teammates can use the project’s chosen build version.' },
        { heading: 'Common Maven layout', code: `my-app/
  pom.xml
  src/
    main/java/
    main/resources/
    test/java/
    test/resources/`, language: 'Project layout' },
        { heading: 'Run the Maven wrapper', code: `# Windows
./mvnw.cmd test

# macOS or Linux
./mvnw test`, language: 'Terminal' },
        { heading: 'Dependency hygiene', list: ['Use versions supported by your project and framework.', 'Keep test-only dependencies scoped to tests.', 'Do not copy unknown libraries into a project without checking their origin and maintenance.', 'Commit dependency lock files when the build tool and project use them.'] },
        { type: 'callout', title: 'The wrapper matters', text: 'The wrapper pins the build tool version for the project. A new contributor should not need to install Maven or Gradle globally just to run a build.' }
      ], exercise: 'Create a small Maven or Gradle project and run its starter test using the wrapper.' },
      { id: 'sql', title: 'SQL, JDBC & database basics', time: '16 min', level: 'Data', lead: 'Understand how an application stores data and how Java communicates with a relational database.', sections: [
        { heading: 'Relational data in a nutshell', text: 'A relational database stores structured rows in tables. A primary key identifies a row; a foreign key links related rows. SQL is used to read and change that data.' },
        { heading: 'A simple SQL query', code: `SELECT id, name, email
FROM customer
WHERE active = true
ORDER BY name;`, language: 'SQL' },
        { heading: 'JDBC connects Java to SQL', text: 'JDBC is Java’s low-level database API. A PreparedStatement keeps values separate from SQL text, which helps prevent SQL injection. Use try-with-resources so connections, statements, and result sets close reliably.' },
        { heading: 'Never build SQL by string concatenation', code: `String sql = "SELECT id, name FROM customer WHERE email = ?";
try (var statement = connection.prepareStatement(sql)) {
    statement.setString(1, email);
    try (var results = statement.executeQuery()) {
        while (results.next()) {
            System.out.println(results.getString("name"));
        }
    }
}`, language: 'Java / JDBC' },
        { type: 'callout', title: 'Transactions keep work consistent', text: 'A transaction groups database operations so they can succeed together or roll back together. Learn commit, rollback, and isolation before relying on multi-step updates.' }
      ], exercise: 'Write a SQL query to find all orders for one customer. Identify which value should be a parameter.' },
      { id: 'hibernate', title: 'JPA & Hibernate', time: '16 min', level: 'Data', lead: 'Map Java objects to database rows while learning the benefits—and sharp edges—of an ORM.', sections: [
        { heading: 'ORM in plain language', text: 'JPA (Jakarta Persistence) is a standard API for mapping Java entities to relational tables. Hibernate is a popular implementation of that standard. An entity is a Java object with persistent identity.' },
        { heading: 'A minimal entity', code: `import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
class Product {
    @Id
    @GeneratedValue
    private Long id;

    private String name;

    protected Product() { }
}`, language: 'Java / JPA' },
        { heading: 'What the ORM does—and does not do', text: 'The persistence context tracks entity changes and synchronizes them with the database. It does not make database design, queries, indexes, or transactions disappear. Learn the generated SQL and inspect it when performance matters.' },
        { type: 'callout', title: 'Watch for N+1 queries', text: 'Loading a list and then lazily reading a related object for each row can trigger many queries. Use deliberate fetch strategies, projections, and measured queries instead of blindly making every relationship eager.' }
      ], exercise: 'Sketch a Product table and identify its primary key. Which fields should be required?' },
    ]
  },
  {
    title: 'Spring & web development', lessons: [
      { id: 'http', title: 'HTTP, JSON & REST APIs', time: '14 min', level: 'Web', lead: 'Learn the language of web services before building one: requests, responses, status codes, and JSON.', sections: [
        { heading: 'A request and response', text: 'HTTP is the protocol browsers and services use to communicate. A request has a method, path, headers, and sometimes a body. A response has a status code, headers, and often a body.' },
        { heading: 'Common methods and statuses', list: ['GET reads a resource; POST creates or triggers work; PUT replaces; PATCH updates; DELETE removes.', '200 OK and 201 Created indicate successful requests; 204 No Content means success without a body.', '400 Bad Request indicates invalid input; 401 means unauthenticated; 403 means forbidden; 404 means not found.', '500 Internal Server Error signals an unexpected server failure. Avoid exposing secrets or stack traces to callers.'] },
        { heading: 'JSON describes data', code: `{
  "id": 42,
  "name": "Desk lamp",
  "available": true
}`, language: 'JSON' },
        { type: 'scenario', title: 'A package tracking API', text: 'A GET request to /api/packages/42 can return the package with status 200, or 404 if no package with that identifier exists.' },
        { type: 'callout', title: 'Design predictable APIs', text: 'Use resource-oriented paths, validate request bodies, return suitable status codes, and document the shape of successful and failed responses.' }
      ], exercise: 'Design the HTTP method, path, and response status for creating a new library book.' },
      { id: 'spring', title: 'Spring fundamentals & dependency injection', time: '15 min', level: 'Spring', lead: 'Understand the Spring container and how dependency injection keeps components loosely coupled.', sections: [
        { heading: 'Let the container connect collaborators', text: 'Spring creates and manages application objects called beans. Dependency injection means a component declares what it needs, and the container provides those dependencies. Prefer constructor injection because it makes required collaborators explicit.' },
        { heading: 'A service with an injected dependency', code: `import org.springframework.stereotype.Service;

@Service
class GreetingService {
    private final NameFormatter formatter;

    GreetingService(NameFormatter formatter) {
        this.formatter = formatter;
    }

    String greet(String name) {
        return "Hello, " + formatter.format(name);
    }
}`, language: 'Java / Spring' },
        { heading: 'What annotations signal', list: ['@Component registers a general managed component.', '@Service communicates service-layer intent.', '@Repository identifies a persistence component and participates in exception translation.', '@Configuration and @Bean explicitly define bean creation.'] },
        { type: 'callout', title: 'Avoid field injection', text: 'Constructor injection makes missing dependencies visible, supports immutable fields, and makes ordinary unit tests straightforward. A single constructor does not need @Autowired in modern Spring.' }
      ], exercise: 'Draw a small chain of collaborators for a library lookup: controller, service, and repository.' },
      { id: 'springboot', title: 'Your first Spring Boot REST API', time: '18 min', level: 'Spring Boot', lead: 'Turn the Spring foundations into a runnable web service with a healthily separated controller and service.', sections: [
        { heading: 'Create and run an app', text: 'Create a project with Spring Initializr, select a supported Java version, and add Spring Web. Spring Boot configures much of the framework from the dependencies on the classpath. Run locally with the Maven or Gradle wrapper.' },
        { heading: 'Expose a small endpoint', code: `import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class HelloController {
    @GetMapping("/api/hello")
    String hello() {
        return "Hello from Spring Boot!";
    }
}`, language: 'Java / Spring Boot' },
        { heading: 'Separate responsibilities', text: 'A controller handles HTTP details and delegates business rules to a service. A repository handles persistence. Keep the web response shape separate from database entities when the API grows.' },
        { heading: 'Run and verify', code: `# Run locally
./mvnw spring-boot:run

# Request the endpoint (PowerShell)
Invoke-RestMethod http://localhost:8080/api/hello`, language: 'Terminal' },
        { type: 'callout', title: 'This course website is separate', text: 'This tutorial is a static HTML/CSS/JavaScript site so it can be hosted for free without a Java server. A Spring Boot API is a different kind of application and usually needs a host that runs Java.' }
      ], exercise: 'Add a /api/greeting endpoint that accepts a name. Decide what should happen for an empty name.' },
      { id: 'spring-data', title: 'Spring Data, validation & API errors', time: '17 min', level: 'Spring Boot', lead: 'Connect an API to persistent data and make invalid requests and missing resources behave predictably.', sections: [
        { heading: 'Repository abstraction', text: 'Spring Data JPA can derive common queries from repository method names and provides paging support. It does not replace understanding transactions, SQL, or the data model.' },
        { heading: 'Validate incoming data', code: `import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

record CreateProductRequest(
    @NotBlank String name,
    @Positive int quantity
) { }`, language: 'Java' },
        { heading: 'Think about the API boundary', list: ['Use request DTOs to define and validate client input.', 'Return 400 for invalid input and 404 when a requested resource does not exist.', 'Use a central exception handler to create a consistent error response.', 'Do not expose internal stack traces, SQL text, credentials, or private data in an error body.'] },
        { type: 'scenario', title: 'Placing an order', text: 'An order creation request may need to check inventory and save the order in one transaction. If any required step fails, avoid leaving the system in a half-updated state.' }
      ], exercise: 'List two invalid inputs for a create-product request and the response status you would return.' },
    ]
  },
  {
    title: 'Production, deployment & AI', lessons: [
      { id: 'security', title: 'Spring Security & safe configuration', time: '17 min', level: 'Production', lead: 'Protect endpoints, handle credentials responsibly, and understand the difference between authentication and authorization.', sections: [
        { heading: 'Who are you—and what can you do?', text: 'Authentication establishes identity. Authorization checks whether that identity is allowed to perform an action. Secure defaults matter: define which routes are public and require authentication for the rest.' },
        { heading: 'Secret-handling basics', list: ['Never commit passwords, API keys, signing keys, or production tokens to source control.', 'Read secrets from environment variables or a secret manager, and rotate any credential that is exposed.', 'Use HTTPS in production; use modern password hashing rather than storing plaintext passwords.', 'Validate authorization on the server for every protected operation; hiding a button is not access control.'] },
        { type: 'callout', title: 'Security is more than a dependency', text: 'Spring Security configures authentication and request authorization, but your application still needs correct roles, object-level access checks, secure session or token handling, and careful testing.' },
        { heading: 'Keep environment config outside code', text: 'Use separate development and production configuration. Do not put a real secret in application.properties, a public repository, a screenshot, or a frontend bundle.' }
      ], exercise: 'Choose which routes in a library API could be public and which should require a signed-in user.' },
      { id: 'production', title: 'Configuration, logs & observability', time: '14 min', level: 'Production', lead: 'Prepare an application to run in different environments and make it easier to understand when something goes wrong.', sections: [
        { heading: 'Production readiness starts with visibility', text: 'Configuration externalizes settings such as a port or database URL. Logs capture useful events; metrics track numeric behavior over time; traces follow a request across services. Together these help teams diagnose issues.' },
        { heading: 'Reliable habits', list: ['Keep environment-specific settings outside the packaged application.', 'Log useful context, but never passwords, access tokens, or unnecessary personal data.', 'Expose health checks carefully; distinguish liveness from readiness.', 'Set timeouts for network calls and plan a graceful response to dependency failures.', 'Use structured logs and a request ID to connect related events.'] },
        { type: 'scenario', title: 'A slow checkout', text: 'A request takes 8 seconds. A trace can show whether the delay is in your service, a database query, or a payment provider, rather than guessing from one log line.' },
        { type: 'callout', title: 'Measure before optimizing', text: 'Use metrics and profiling to find the actual bottleneck. Premature tuning often adds complexity without fixing the user-visible problem.' }
      ], exercise: 'Name one useful metric and one secret you must never write to a log for a checkout API.' },
      { id: 'deploy', title: 'Deploy a Spring Boot application', time: '15 min', level: 'Production', lead: 'Understand what it takes to run a Java backend on a host, and why this is different from publishing a static website.', sections: [
        { heading: 'Build an executable artifact', text: 'A Spring Boot build typically produces an executable JAR. A host needs a compatible Java runtime, network access to required services, environment configuration, and a process that stays available. Free plans and quotas change; verify the provider’s current terms before choosing one.' },
        { heading: 'A simple container image', code: `FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`, language: 'Dockerfile' },
        { heading: 'Deployment checklist', list: ['Build and run tests before release.', 'Use a supported Java runtime and set the server port from the platform environment.', 'Configure database URL and secrets in the host’s secret settings.', 'Use a managed database only after checking its free tier, backup policy, and sleep/retention limits.', 'Set up health checks, inspect logs, and test the deployed URL.'] },
        { type: 'callout', title: 'Free tiers change', text: 'Some platforms sleep inactive services, require a card, or remove free services. This tutorial site is static and simpler to host free; a Java backend may have different limits.' }
      ], exercise: 'Write down the Java version, port, database settings, and secret values a hypothetical production service needs.' },
      { id: 'ai', title: 'Add AI to Spring Boot responsibly', time: '18 min', level: 'Applied AI', lead: 'Connect a Java service to an AI model through a server-side integration, then add the safety and reliability controls a real product needs.', sections: [
        { heading: 'Where AI fits in a web app', text: 'A Spring Boot endpoint can accept a user question, check access and limits, call an AI provider, and return a useful result. Spring AI offers a consistent Java abstraction for model integrations; exact providers and APIs vary by Spring AI version.' },
        { type: 'scenario', title: 'A support-answer assistant', text: 'A shop wants to suggest answers using its own help articles. The model should answer from approved material, show uncertainty, and let a human handle sensitive or unresolved cases.' },
        { heading: 'Keep the API key on the server', code: `// Illustrative service shape; configure a provider
// and API key through the host environment.
@Service
class AnswerService {
    private final ChatClient chatClient;

    AnswerService(ChatClient.Builder builder) {
        this.chatClient = builder.build();
    }

    String answer(String question) {
        return chatClient.prompt()
            .user(question)
            .call()
            .content();
    }
}`, language: 'Java / Spring AI (illustrative)' },
        { heading: 'Production controls are essential', list: ['Store provider keys in server-side secrets, never in browser JavaScript or source control.', 'Validate input, limit request size, apply user-level rate limits, and set timeouts.', 'Treat model output as untrusted text; do not execute it as code or SQL.', 'Protect private data and check provider retention, residency, and privacy terms.', 'Evaluate answer quality, handle provider failures, monitor cost, and give users a safe fallback.'] },
        { type: 'callout', title: 'AI is not a source of truth', text: 'A model may confidently produce an incorrect answer. For high-impact decisions, use verified sources and human review; communicate uncertainty rather than promising perfect accuracy.' }
      ], exercise: 'Design one AI feature for a library app. List the data the model may see, one failure case, and one safeguard.' },
    ]
  },
  {
    title: 'Put it online', lessons: [
      { id: 'publish', title: 'Publish this course site for free', time: '12 min', level: 'Publish your site', lead: 'This course is a static site, so it can be shared on a free static hosting plan. Follow one of these routes to publish your files and get a public URL.', sections: [
        { heading: 'Before you start', text: 'The site files are index.html, styles.css, and app.js. There is no build step, package install, server, or database. To publish, you need a hosting account and must upload or connect these files yourself; I cannot sign in to an account or publish it on your behalf.' },
        { type: 'callout', title: 'Choose a route', text: 'GitHub Pages is a good option when the files are in a GitHub repository. Netlify Drop is a quick no-build option: sign in, then drag the site folder onto its deploy page. Providers may change their free-plan rules.' },
        { heading: 'Option A — GitHub Pages', list: ['Create or sign in to GitHub and create a new public repository, for example java-step-by-step.', 'Upload index.html, styles.css, and app.js to the repository root. Do not upload passwords or API keys.', 'Open the repository Settings → Pages.', 'Under Build and deployment, choose Deploy from a branch. Select the main branch and the /(root) folder, then save.', 'Wait for the Pages deployment to finish. GitHub shows the public URL in Settings → Pages; open it and test the navigation and code-copy buttons.', 'After future edits, commit or upload the updated files to the same branch. Pages redeploys the site.'] },
        { heading: 'Option B — Netlify Drop', list: ['Open Netlify and create/sign in to an account.', 'Choose the manual deploy / drag-and-drop option shown in the Netlify dashboard.', 'Drag the folder containing index.html, styles.css, and app.js into the drop area.', 'Wait for the deploy to complete, then open the generated site URL.', 'For ongoing updates, connect a GitHub repository in Netlify so each push can trigger a deploy. Check the dashboard for the exact current free-plan limits.'] },
        { type: 'scenario', title: 'Check the live version', text: 'Open the published URL in a private browser window. Check that the page loads, search finds a lesson, marking a lesson complete updates progress, and refresh keeps that progress on the same device.' },
        { heading: 'Common publishing problems', list: ['A blank or old page: check that index.html is at the published root and the latest deployment finished.', 'Styles or scripts missing: confirm the filenames and relative paths use the same spelling and letter case.', 'Progress looks reset elsewhere: progress is stored in localStorage in each browser, not synced across devices.', 'Google Fonts do not load: the course falls back to system fonts; an internet connection is needed for the hosted font.'] },
        { type: 'callout', title: 'Important distinction', text: 'GitHub Pages and Netlify static hosting run this tutorial site; they do not run a Spring Boot server. To publish a Java API, choose a Java-capable application host and configure its runtime, environment variables, secrets, and database separately.' }
      ], exercise: 'Publish the folder using one route above, open the URL on your phone, and share the link with a friend.' },
      { id: 'next-steps', title: 'Your next project & learning plan', time: '8 min', level: 'Next steps', lead: 'Turn the topics into a portfolio project, build in small steps, and know what to study next.', sections: [
        { heading: 'Build a library lending API', text: 'A strong first end-to-end project is a small library service. Start with books, then add members, lending, due dates, and a clean REST API. Build one vertical slice at a time: request, validation, business rule, persistence, and test.' },
        { heading: 'Suggested milestones', list: ['Create a Java domain model and test its rules.', 'Add a Spring Boot REST endpoint with request validation.', 'Persist data with Spring Data JPA and a local database.', 'Add consistent errors, logging, and focused integration tests.', 'Add authentication and enforce who may borrow or return a book.', 'Deploy the backend, store its secrets safely, and document how to run it.', 'Only then add an AI-powered book discovery helper, with clear limits and user feedback.'] },
        { heading: 'A practical weekly rhythm', text: 'Study one concept, type and change its example, then apply it to your project. Keep a short note about one thing that confused you and how you resolved it. Revisit older code and simplify it after you have learned more.' },
        { type: 'callout', title: 'You have a path forward', text: 'You do not need to learn every framework before making something useful. Learn core Java well, build a small API, test it, then add data, security, deployment, and AI one piece at a time.' }
      ], exercise: 'Choose the first project milestone and describe what a working result would look like.' },
    ]
  }
];

const allLessons = course.flatMap((module, moduleIndex) =>
  module.lessons.map((lesson, lessonIndex) => ({ ...lesson, moduleTitle: module.title, moduleIndex, lessonIndex }))
);
const storageKey = 'java-step-by-step-completed-v1';
let completed;
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  completed = new Set(Array.isArray(stored) ? stored.filter(id => allLessons.some(lesson => lesson.id === id)) : []);
} catch (error) {
  console.warn('Could not load saved course progress.', error);
  completed = new Set();
}
let activeId = allLessons[0].id;

const nav = document.getElementById('course-nav');
const lessonHost = document.getElementById('lesson');
const searchInput = document.getElementById('lesson-search');
const sidebar = document.getElementById('sidebar');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

function renderNav(query = '') {
  const needle = query.trim().toLowerCase();
  const groups = course.map((module, moduleIndex) => {
    const items = module.lessons.filter(item =>
      !needle || `${module.title} ${item.title} ${item.lead}`.toLowerCase().includes(needle)
    );
    if (!items.length) return '';
    return `<section class="module-group">
      <h2 class="module-title"><span class="module-number">${String(moduleIndex + 1).padStart(2, '0')}</span>${escapeHtml(module.title)}</h2>
      ${items.map(item => `<button class="lesson-link${item.id === activeId ? ' active' : ''}${completed.has(item.id) ? ' completed' : ''}" data-lesson="${item.id}" aria-current="${item.id === activeId ? 'page' : 'false'}">
        <span class="lesson-marker" aria-hidden="true">${completed.has(item.id) ? '✓' : ''}</span>
        <span class="lesson-link-title">${escapeHtml(item.title)}</span>
      </button>`).join('')}
    </section>`;
  }).join('');
  nav.innerHTML = groups || '<p class="empty-state">No lessons match that search. Try a topic like “Spring” or “loops”.</p>';
  nav.querySelectorAll('[data-lesson]').forEach(button => {
    button.addEventListener('click', () => selectLesson(button.dataset.lesson));
  });
}

function renderPart(part) {
  if (part.type === 'callout') {
    return `<aside class="callout"><div class="callout-title">${escapeHtml(part.title)}</div><p>${escapeHtml(part.text)}</p></aside>`;
  }
  if (part.type === 'scenario') {
    return `<aside class="scenario"><div class="scenario-icon" aria-hidden="true">↗</div><div><strong>${escapeHtml(part.title)}</strong><p>${escapeHtml(part.text)}</p></div></aside>`;
  }
  let html = '';
  if (part.heading) html += `<h2 class="section-heading">${escapeHtml(part.heading)}</h2>`;
  if (part.text) html += `<p>${escapeHtml(part.text)}</p>`;
  if (part.list) html += `<ul>${part.list.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
  if (part.code) {
    html += `<div class="code-card"><div class="code-head"><span>${escapeHtml(part.language || 'Java')}</span><button type="button" class="copy-button">Copy code</button></div><pre><code>${escapeHtml(part.code)}</code></pre></div>`;
  }
  return html;
}

function renderLesson() {
  const index = allLessons.findIndex(lesson => lesson.id === activeId);
  const lesson = allLessons[index];
  document.getElementById('breadcrumb-current').textContent = lesson.title;
  const parts = lesson.sections.map(renderPart).join('');
  const isWelcome = lesson.id === 'welcome';
  const isPublish = lesson.id === 'publish';
  lessonHost.innerHTML = `
    <div class="eyebrow"><span class="eyebrow-dot"></span>${escapeHtml(lesson.moduleTitle)} <span aria-hidden="true">·</span> ${escapeHtml(lesson.level)}</div>
    <h1>${escapeHtml(lesson.title)}</h1>
    <p class="lead">${escapeHtml(lesson.lead)}</p>
    <div class="lesson-meta"><span>◷ <b>${escapeHtml(lesson.time)}</b></span><span>▤ <b>Practical lesson</b></span></div>
    ${isWelcome ? `<div class="hero-card"><div><span class="hero-label">Your next chapter starts here</span><h2>From your first line of code to your first AI-powered app.</h2><p>Clear explanations. Everyday examples. Skills you can use to build real things.</p></div><div class="hero-art" aria-hidden="true">{ Java }</div></div>` : ''}
    ${parts}
    ${isPublish ? `<section class="publish-panel"><h3>Files to publish</h3><p>This folder contains all the files needed for the static course site:</p><ul><li><code>index.html</code> — page structure</li><li><code>styles.css</code> — responsive visual design</li><li><code>app.js</code> — course content, navigation, search, and saved progress</li></ul></section>` : ''}
    <hr class="lesson-divider">
    <h2 class="section-heading">Try it yourself</h2>
    <p>${escapeHtml(lesson.exercise)}</p>
    <div class="checklist"><div class="check-item">Can you explain the main idea in your own words?</div><div class="check-item">Did you change the example and observe what happened?</div></div>
    <div class="lesson-actions">
      <button class="mark-complete${completed.has(lesson.id) ? ' done' : ''}" id="mark-complete">${completed.has(lesson.id) ? '✓  Completed' : 'Mark lesson complete'}</button>
      <div class="lesson-pager">
        <button class="pager-button" id="previous-lesson" ${index === 0 ? 'disabled' : ''}>← Previous</button>
        <button class="pager-button" id="next-lesson" ${index === allLessons.length - 1 ? 'disabled' : ''}>Next lesson →</button>
      </div>
    </div>`;
  lessonHost.querySelector('#mark-complete').addEventListener('click', toggleCompleted);
  lessonHost.querySelector('#previous-lesson').addEventListener('click', () => {
    if (index > 0) selectLesson(allLessons[index - 1].id);
  });
  lessonHost.querySelector('#next-lesson').addEventListener('click', () => {
    if (index < allLessons.length - 1) selectLesson(allLessons[index + 1].id);
  });
  lessonHost.querySelectorAll('.copy-button').forEach(button => {
    button.addEventListener('click', async () => {
      const code = button.closest('.code-card').querySelector('code').textContent;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = 'Copied!';
      } catch (error) {
        console.error('Could not copy code to clipboard.', error);
        button.textContent = 'Select code to copy';
      }
      window.setTimeout(() => { button.textContent = 'Copy code'; }, 1800);
    });
  });
  renderNav(searchInput.value);
}

function updateProgress() {
  const total = allLessons.length;
  const count = completed.size;
  const percent = Math.round((count / total) * 100);
  document.getElementById('progress-label').textContent = `${percent}%`;
  document.getElementById('progress-bar').style.width = `${percent}%`;
  document.getElementById('progress-detail').textContent = `${count} of ${total} lessons complete`;
}

function selectLesson(id) {
  if (!allLessons.some(lesson => lesson.id === id)) return;
  activeId = id;
  renderLesson();
  sidebar.classList.remove('open');
  document.getElementById('menu-button').setAttribute('aria-expanded', 'false');
  lessonHost.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleCompleted() {
  if (completed.has(activeId)) completed.delete(activeId);
  else completed.add(activeId);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
  } catch (error) {
    console.error('Could not save course progress in this browser.', error);
  }
  updateProgress();
  renderLesson();
}

searchInput.addEventListener('input', () => renderNav(searchInput.value));
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    const first = nav.querySelector('[data-lesson]');
    if (first) selectLesson(first.dataset.lesson);
  }
  if (event.key === 'Escape') {
    searchInput.value = '';
    renderNav();
    searchInput.blur();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
document.getElementById('menu-button').addEventListener('click', event => {
  const open = sidebar.classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(open));
});
document.getElementById('publish-link').addEventListener('click', event => {
  event.preventDefault();
  selectLesson('publish');
});

updateProgress();
renderNav();
renderLesson();
