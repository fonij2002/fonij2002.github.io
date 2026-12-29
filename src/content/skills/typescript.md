---
title: "Typescript"
description: "My notes about static, relative, absolute, fixed and sticky positioning."
pubDate: 2026-11-27
icon: "simple-icons:typescript"
iconColor: "#3178C6"
tags:
  - Typescript
  - Frontend
draft: false
sources:
  - title: "Typescript Quickly"
    author: "Yakov Fain & Anton Moiseev"
    publishedYear: "2020"
    url: "https://drive.google.com/file/d/12fZGVbrQtBuhCFQz2EeusFAXQz4C9jA4/view?usp=drive_link"

  - title: "Typescript in 50 Lessons"
    author: "Stefan Baumgartner"
    publishedYear: "2020"
    url: "https://drive.google.com/file/d/16L7et6VWCCaMf2xYDz75_wRaS-ghMdA4/view?usp=drive_link"
---

## Why Typescript (TS)?

- It is a compile-to-JavaScript language -> TS has to be transpiled into JS first, and then it can be executed in the browser or a standalone JS engine

> [!NOTE]
>
> - Compiling: turns the source code of a program into bytecode or machine code
> - Transpiling: converts the program from one language to another
>
> In the TypeScript community, the word compile is more popular and it is used in exchange of transpile.

- TypeScript is a superset of JavaScript, so you can take any JavaScript file, such as myProgram.js, change its file extension from .js to .ts, and myProgram.ts will likely become a valid TypeScript program. We say “likely” because the original JavaScript code may have hidden type-related bugs (it may dynamically change the types of object properties or add new ones after the object is declared) and other problems that will be revealed only after your JavaScript code is compiled.
- JS -> weakly-typed, TS -> strongly-typed
- In addition to the JavaScript set, TypeScript also supports static typing, whereas JavaScript supports only dynamic typing.
- Typing errors are caught by the TypeScript static code analyzer while you type, even before you compile this code with the Typescript compiler (tsc).
- This is the purpose of TypeScript: pointing out potential errorsbefore your code hits the production environment. First and foremost, TypeScript provides code analysis for JavaScript.
- With the addition of `//@ts-check`, TypeScript became active in our JavaScript file and showed the first list of problems.
- This is the first feature of TypeScript: making sure you use the correct names for the things you want to use. No more typos, no more wrong spellings or mixed up terms. We call this a type check: making sure you deliver what’s expected.
- TypeScript uses a concept called type inference. The moment we assign a value to a variable, TypeScript tries to infer the type from the assignment.
- A type is a classification of data that defines the operations that can be done on that data, the meaning of the data, and the set of allowed values Typing is checked by the compiler and/or run time to ensure the integrity of the data, enforce access restrictions, and interpret the data as meant by the developer

## Typical TypeScript workflows

- TypeScript files -> Compiles -> JavaScript files -> Bundles -> main.js -> Deploy on JavaScript engine
- JavaScript developers use different bundlers, like Webpack or Rollup, which not only concatenate multiple JavaScript files, but can optimize the code and remove unused code (performing tree-shaking). If your app consists of several modules, each module can be deployed as a separate bundle.
- If you just add the JavaScript library to your app, tsc won’t help with autocomplete or error messages when you use the APIs of these libraries. But there are special type definition files with the extension .d.ts (covered in chapter 6), and if they’re present, tsc will show you errors and offer context-sensitive help for this library.
- install tsc locally in the project directory by adding it in the devDependencies section of the project’s package.json.
- To start a new TypeScript project, run the command tsc --init in any directory. It’ll create a tsconfig.json file for you with all the compiler’s options, most of which will be commented out. Uncomment them as needed.

## tsc Options

- Turning on the noEmitOnError option means that previously generated JavaScript files won’t be replaced until all errors in the TypeScript files are fixed.

```json
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": "src", // Transpiles .ts files located in the src directory
    "outDir": "./dist", // Saves the generated .js files in the the dist directory
    "noEmitOnError": true, // If any of the files have compilation errors, don’t generate JavaScript files.
    "target": "es5", // Transpiles TypeScript files into the ES5 syntax
    "watch": true, // compiler will watch your typescript files, and when they change, tsc will recompile them.
    "strictNullCheck": true // prohibits the assignment of null to variables with known types
  }
}
```

## Basic type annotations (Primitive Types)

```ts
let firstName: string;
let age: number;
```

- **string**: For textual data
- **boolean**: For true/false values
- **number**: For numeric values
- **symbol**: A unique value created by calling the Symbol constructor (always
  unique and immutable)
- **any**: For variables that can hold values of various types, which may be unknown when you’re writing the code
- **unknown**: A counterpart of any, but no operations are permitted on an unknown without first asserting or narrowing it to a more specific type
- **never**: For representing unreachable code, assigned to a function that never returns, one that either keeps running forever or that just throws an error
- **void**: An absence of a value
- web browser types such as **HTMLElement** and **Document**
- The difference between typeof and instanceof is that the former is used with the built-in TypeScript types and the latter with the custom ones.

```ts
const sym1 = Symbol("orderID");
const sym2 = Symbol("orderID");
// sym1 !== sym2

// Symbols are typically used to create unique keys for object properties
const ord = Symbol("orderID");
const myOrder = {
  ord: "123",
};
console.log(myOrder["ord"]);

// never type
const logger = () => {
  while (true) {
    console.log("The server is up and running");
  }
};

// The void type is used to declare a function that doesn’t return a value
function logError(errorMessage: string): void {
  console.error(errorMessage);
}
```

- TypeScript also has two special values: null and undefined.
- A variable that has not been assigned a value has a value of undefined. A function that doesn’t return a value also has a value of undefined. The value of null represents an intentional absence of value.
- You should avoid using the type any, because you’re losing the benefits of type checking, and the readability of your code suffers.
- Unlike the never type, the void function does complete its execution, but it returns no value.
- If a function body doesn’t have a return statement, it still returns a value of type undefined. The void type annotation can be used to prevent programmers from accidentally returning an explicit value from the function.
- **You should avoid explicit type annotations where the Typescript compiler can infer them.**
- TypeScript also allows you to use literals as types. The following line declares a variable of type John Smith.

```ts
let name3: "John Smith";
name3 = "Mary Lou"; // error: Type '"Mary Lou"' is not assignable to type ➥ '"John Smith"'
```

- **Add explicit type annotations for function or methods signatures and public class members.**
- Composite types: object, array, function

### Type widening

- If you declare a variable without initializing it with a specific value, TypeScript uses the internal types null or undefined, which are converted to any. This is called type widening. The Typescript compiler applies type widening and assigns the type any to null and undefined values.

## Defining custom types

- The type keyword allows you to declare a new type or a type alias for an existing type.
- Declarations of type aliases don’t generate code in the compiled JavaScript.
- If you want to declare some of the properties as optional, you must add a question mark to their names.

```ts
type Foot = number;
type Pound = number;

type Patient = {
  name: string;
  height: Foot;  // Uses the type alias Foot
  weight: Pound;
}

let patient: Patient = {
  name: 'Joe Smith',
  height: 5,
  weight: 100
}

// for function signature
// { [key: string]: any } means an object that can have properties of any type, but the key has to be either of type string or convertable to a string
type ValidatorFn = (c: FormControl) => { [key: string]: any } | null

class FormControl {
  constructor (initialValue: string, validator: ValidatorFn | null) {...};
}
```

- When you declare properties of a class, you can also mark them as readonly. Such properties can be initialized either at the declaration point or in the class constructor, and their values can’t be changed afterwards. The readonly qualifier is similar to the const keyword, but the latter can’t be used with class properties.

```ts
class Block {
  readonly nonce: number; // This property is initialized in the constructor
  readonly hash: string;

  constructor(
    readonly index: number, // The value for this property is provided to the constructor during instantiation
    readonly previousHash: string,
    readonly timestamp: number,
    readonly data: string,
  ) {
    const { nonce, hash } = this.mine();
    this.nonce = nonce;
    this.hash = hash;
  }
}
```

- you don’t need to explicitly declare class properties for constructor arguments that have readonly, private, protected, or public qualifiers as we would in other object-oriented languages.
- JavaScript doesn’t support interfaces, but TypeScript does.
- TypeScript includes the keywords interface and implements to support interfaces, but interfaces aren’t compiled into JavaScript code. They just help you to avoid using wrong types during development.
- The reason is that TypeScript uses a structural type system, which means that if two different types include the same members, the types are considered compatible.

### Which keyword to use: type, interface, or class?

- If the custom type doesn’t need to be used for instantiating objects at runtime, use interface or type; otherwise use class. In other words, use class for creating a custom type if it should be used to represent a value.

```ts
interface Person {
  name: string;
}

function getP(p: Person) {
  // The type checker will complain that Person only refers to a type but is being used as a value here
  if (p instanceof Person) {
    // compile error
  }
}
```

- If you are declaring a custom type just for the additional safety offered by TypeScript’s type checker, use type or interface. Neither interfaces nor types declared with the type keyword have representations in the emitted JavaScript code, which makes the runtime code smaller (bytewise). If you use classes for declaring types, they will have a footprint in the generated JavaScript.
- Defining a custom type with the type keyword offers the same features as interface plus some extras. For example, you can’t use types declared as interfaces in unions or intersections.

## Structural vs. nominal type systems

- Nominal type system:

```java
class Person {
  String name;
}

class Customer {
  String name;
}

Customer cust = new Person();  // Syntax error: the names of the classes on the left and right are not the same
```

- Structural type system:

```ts
class Person {
  name: string;
}

class Customer {
  name: string;
}

const cust: Customer = new Person(); // No errors: the type structures are the same

class Person {
  name: String;
  age: number;
}

class Customer {
  name: String;
}

const cust: Customer = new Person(); // still no errors

class Person {
  name: string;
}

class Customer {
  name: string;
  age: number;
}

const cust: Customer = new Person(); // error, the cust reference variable would point to a Person object that wouldn’t even allocate memory for the age property
```

### Union of custom types

- Discriminated unions include type members that have a common property (the discriminant). Depending on the value of the discriminant, you may want to perform different actions.

```ts
interface Rectangle {
  kind: "rectangle"; // discriminant
  width: number;
  height: number;
}

interface Circle {
  kind: "circle"; // discriminant
  radius: number;
}
type Shape = Rectangle | Circle; // union

function area(shape: Shape): number {
  switch (
    shape.kind // Switches on the discriminator’s value
  ) {
    case "rectangle":
      return shape.height * shape.width;
    case "circle":
      return Math.PI * shape.radius ** 2;
  }
}

const myRectangle: Rectangle = { kind: "rectangle", width: 10, height: 20 };
console.log(`Rectangle's area is ${area(myRectangle)}`);

const myCircle: Circle = { kind: "circle", radius: 10 };
console.log(`Circle's area is ${area(myCircle)}`);

interface A {
  a: number;
}
interface B {
  b: string;
}

function foo(x: A | B) {
  if ("a" in x) {
    // Checks for a specific property using in
    return x.a;
  }
  return x.b;
}
```

- Declaring a variable of any type allows you to assign it a value of any type. It’s like writing in JavaScript where you don’t specify a type. Similarly, trying to access a nonexistent property on an object of any type may give unexpected results at runtime.
- If you declare a variable of type unknown, the compiler will force you to narrow its type down before accessing its properties, sparing you from potential runtime surprises.

```ts
type Person = {
  address: string;
};

let person1: any;

person1 = JSON.parse('{ "adress": "25 Broadway" }');

console.log(person1.address); // prints undefined

let person2: unknown;

person2 = JSON.parse('{ "adress": "25 Broadway" }');

console.log(person2.address); // Attempting to use a variable of the unknown type results in a compilation error
```

## Classes

- The Typescript compiler converts classes into JavaScript constructor functions if ES5 is specified as the compilation target syntax. If ES6 or later is specified as the target, TypeScript classes will be compiled into JavaScript classes.
- If a class constructor defines arguments that use such keywords as readonly, public, protected, or private, TypeScript creates class properties for each of the arguments.
- Inheritance is one of the main features of any object-oriented language, and the extends keyword declares that one class inherits from another.

```ts
// Explicit declaration
// Superclass/Ancestor of Employee
class Person {
  public firstName = ""; // Member variable or Property
  public lastName = "";
  private age = 0;

  constructor(firstName: string, lastName: string, age: number) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  // Method
  sayHi(): string {
    console.log("Hi!");
  }
}

// Implicit declaration
// use this kind of declarations unless the property initialization involves some logic
class Person {
  constructor(
    public firstName: string,
    public lastName: string,
    private age: number,
  ) {}
}

// Subclass/Descendant of Person
class Employee extends Person {
  departmant = "";
}

const newEmp = new Employee();
```

- Under the hood, JavaScript supports prototypal object-based inheritance, where one object can be assigned to another object as its prototype—this happens at runtime. Once TypeScript code that uses inheritance is compiled, the generated JavaScript code uses the syntax of prototypal inheritance.

### Access modifiers public, private, protected

- **public**: Class members marked as public can be accessed from the internal class methods as well as from external scripts. This is the default access.
- **protected**: Class members marked as protected can be accessed either from the internal class code or from class descendants. Although protected class members are accessible from the descendant’s code, they are not accessible on the class instance.
- **private**:The private class members are visible only within the class.
- Access modifiers are removed during code compilation, JS doesn't support them.

### Static Property

```ts
class Gangsta {
  static totalBullets = 100;

  shoot() {
    Gangsta.totalBullets--;
    console.log(`Bullets left: ${Gangsta.totalBullets}`);
  }
}

const g1 = new Gangsta();
g1.shoot();
const g2 = new Gangsta();
g2.shoot();
```

- Static class members are not shared by subclasses. Subclasses will get their own copy of static property.

### Singleton

```ts
// Singleton Class
class AppState {
  counter = 0;
  private static instanceRef: AppState;

  // A private constructor prevents using the new operator with AppState
  private constructor() {}

  // This is the only method to get an instance of AppState
  static getInstance(): AppState {
    if (AppState.instanceRef === undefined) {
      AppState.instanceRef = new AppState();
    }
    return AppState.instanceRef;
  }
}

// const appState = new AppState(); // error because of the private ➥ constructor

const appState1 = AppState.getInstance();
const appState2 = AppState.getInstance();

appState1.counter++;
appState1.counter++;

appState2.counter++;
appState2.counter++;

console.log(appState1.counter);
console.log(appState2.counter);
```

### Super

```ts
// Invoking the constructor of the super class
class Person {
  constructor(
    public firstName: string,
    public lastName: string,
    private age: number,
  ) {}

  sellStock(symbol: string, numberOfShares: number) {
    console.log(`Selling ${numberOfShares} of ${symbol}`);
  }
}

class Employee extends Person {
  constructor(
    firstName: string,
    lastName: string,
    age: number,
    public department: string,
  ) {
    super(firstName, lastName, age);
  }

  sellStock(symbol: string, shares: number) {
    super.sellStock(symbol, shares);
    this.reportToCompliance(symbol, shares);
  }

  private reportToCompliance(symbol: string, shares: number) {
    console.log(`${this.lastName} from ${this.department} sold ${shares} ➥ shares of ${symbol}`);
  }
}

const empl = new Employee("Joe", "Smith", 29, "Accounting");
```

- If a method in a subclass wants to invoke a method with the same name that’s defined in the superclass, it needs to use the super keyword instead of this when referencing the superclass method.

### Abstract classes

- If you add the abstract keyword to the class declaration, it can’t be instantiated. An abstract class may include both methods that are implemented as well as abstract ones that are only declared.
- Why would you want to create a class that can’t be instantiated? You may want to delegate the implementation of some methods to its subclasses, and you want to make sure these methods will have specific signatures.

```ts
abstract class Person {
  constructor(public name: string) {}

  changeAddress(newAddress: string) {
    console.log(`Changing address to ${newAddress}`);
  }

  giveDayOff() {
    2(CO5 - 3);
    console.log(`Giving a day off to ${this.name}`);
  }

  promote(percent: number) {
    this.giveDayOff();
    this.increasePay(percent);
  }

  abstract increasePay(percent: number): void;
}

class Employee extends Person {
  increasePay(percent: number) {
    console.log(`Increasing the salary of ${this.name} by ${percent}%`);
  }
}

class Contractor extends Person {
  increasePay(percent: number) {
    console.log(`Increasing the hourly rate of ${this.name} by ➥ ${percent}%`);
  }
}
```

- If you want to create a descendant of the abstract class that can be instantiated, you must implement all the abstract methods of the ancestor.

### Method overloading

- a class can declare more than one method with the same name but with different arguments
- In strongly typed languages, the ability to overload methods, specifying the types of arguments and a return value, is important because you can’t just invoke a class method and provide an argument of an arbitrary type, and the number of arguments can be different. TypeScript, however, is a sugar coating for JavaScript, which allows you to invoke a function while passing more or fewer arguments than the function signature declares. JavaScript won’t complain, and it doesn’t need to support function overloading. Of course, you may get a runtime error if the method doesn’t properly handle the provided object, but this would happen at runtime. TypeScript offers a syntax for explicitly declaring each allowed overloaded method signature, eliminating the runtime surprises.

```ts
// An erroneous attempt of method overloading
class ProductService {
  getProducts() {
    console.log(`Getting all products`);
  }
  getProducts(id: number) {
    // error
    console.log(`Getting the product info for ${id}`);
  }
}

const prodService = new ProductService();

prodService.getProducts(123);
prodService.getProducts();
```

```ts
// Correct syntax for method overloading
class ProductService {
  getProducts(): void;
  getProducts(id: number): void;
  // The question mark declares this argument as optional. If we didn’t make this argument optional, the compiler would give us the error “Overload signature is not compatible with function implementation.”
  getProducts(id?: number) {
    if (typeof id === "number") {
      console.log(`Getting the product info for ${id}`);
    } else {
      console.log(`Getting all products`);
    }
  }
}

const prodService = new ProductService();

prodService.getProducts(123);
prodService.getProducts();
```

```ts
// Different arguments and return types
interface Product {
  id: number;
  description: string;
}

class ProductService {
  getProducts(description: string): Product[];
  getProducts(id: number): Product;
  getProducts(product: number | string): Product[] | Product {
    if (typeof product === "number") {
      console.log(`Getting the product info for id ${product}`);
      return { id: product, description: "great product" };
    } else if (typeof product === "string") {
      console.log(`Getting product with description ${product}`);
      return [
        { id: 123, description: "blue jeans" },
        { id: 789, description: "blue jeans" },
      ];
    } else {
      return {
        id: -1,
        description: "Error: getProducts() accept only number or ➥ string as args",
      };
    }
  }
}

const prodService = new ProductService();

console.log(prodService.getProducts(123));
console.log(prodService.getProducts("blue jeans"));
```

- The question is, why even declare overloaded signatures if you can simply implement a single method using unions in argument types and return values? Method overloading helps the Typescript compiler to properly map the provided argument types to the types of the return values.
- You may argue that the benefits offered by TypeScript’s method overloading are not too convincing, and we agree that it may be easier to just declare two methods with different names, such as getProduct() and getProducts(), without unionizing their argument and return types. This is true except for one use case: overloading constructors. In TypeScript classes, there’s only one name you can give to a constructor, and that’s constructor.

```ts
// Overloading constructors
class Product {
  id: number;
  description: string;
  constructor();
  constructor(id: number);
  constructor(id: number, description: string);
  constructor(id?: number, description?: string) {
    // Constructor implementation goes here )
  }
}

// or use a single constructor with an optional argument

interface ProductProperties {
  id?: number;
  description?: string;
}

class Product {
  id: number;
  description: string;
  constructor(properties?: ProductProperties) {
    // Constructor implementation goes here
  }
}
```

- Although overloading provides multiple ways of invoking a method, the logic may quickly become difficult to reason about. In our daily TypeScript work, we rarely use overloading.

## Interesting To Know

- Typescript was released as an [open source project](https://github.com/microsoft/typescript) by **Microsoft** in **2012**.

## Interface: Enforcing the contract

- An interface can declare not only properties but also methods (no implementations though). A class declaration can then include the implements keyword followed by the name of the interface. In other words, while an interface just contains method signatures, a class can contain their implementations.
- When you declare that a class implements some interface, you must implement each and every method declared in the interface else you got error.

```ts
interface MotorVehicle {
  startEngine(): boolean;
  stopEngine(): boolean;
  brake(): boolean;
  accelerate(speed: number): void;
  honk(howLong: number): void;
}

class Car implements MotorVehicle {
  startEngine(): boolean {
    return true;
  }

  stopEngine(): boolean {
    return true;
  }

  brake(): boolean {
    return true;
  }

  accelerate(speed: number): void {
    console.log(`Driving faster`);
  }

  honk(howLong: number): void {
    console.log(`Beep beep yeah!`);
  }
}

const car = new Car();
car.startEngine();

// Extending an interface
interface Flyable extends MotorVehicle {
  fly(howHigh: number);
  land();
}
```

- Let’s say a Car class implements eight methods: five of them come from the MotorVehicle interface and the others are some arbitrary methods. If the car constant is of type Car, you can invoke all eight methods on the instance of the object represented by car. But if the type of car is MotorVehicle, only the five methods declared in this interface can be invoked using the car constant.
- Declaring interfaces that include method signatures improves code readability because any interface describes a well-defined set of features that can be implemented by one or more concrete classes.
- It sounds weird, but in TypeScript you can declare a class that implements another class.

```ts
class MockProductService implements ProductService {
  // implementation goes here
}
```

- If methods with the same signatures exist in the superclass and a subclass, we call it method overriding. Class constructors can be overridden as well. The super keyword and the super() method allow a subclass to invoke the class members of a superclass.

## Using enums

- Enumerations (a.k.a. enums) allow you to create limited sets of named constants that have something in common. Such constants can be numbers or strings.
- We want readability, the ability to restrict values to a limited set, and efficiency in storing data. This is where enums can help.

```ts
// Numeric enum
enum Weekdays {
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5,
  Saturday = 6,
  Sunday = 7,
}

// This listing defines a new type, Weekdays, that has a limited number of values. We initialized each enum member with a numeric value, and days of the week can be referred to using dot notation:
let dayOff = Weekdays.Tuesday;

// Gets the name of the member that’s equal to 3
console.log(Weekdays[3]);

// The enum with auto-increment values
enum Weekdays {
  Monday = 1,
  Tuesday,
  Wednesday,
  Thursday,
  Friday,
  Saturday,
  Sunday,
}

// By default, enums are zero-based, so if we didn’t initialize the Monday member with 1, its value would be 0.

// String enum
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}

// Enum alternatives
function move(direction: "Up" | "Down" | "Left" | "Right") {}
move("North"); // compilation error

type Direction = "Up" | "Down" | "Left" | "Right";
function move(direction: Direction) {}
move("North"); // compilation error
```

- String enums can easily be mapped to string values coming from a server or database (order status, user role, and so on) with no additional coding, providing you with all the benefits of strong typing.
- String enums are not reversible—you can’t find a member’s name if you know its value.

### const enum

```ts
const enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}
```

- If you use the keyword const while declaring an enum, its values will be inlined and no JavaScript will be generated.
- Using const with enum results in more concise JavaScript, but keep in mind that because there is no JavaScript code to represent your enum, you may run into some limitations. For example, you won’t be able to retrieve a numeric enum member’s name with its value.
- Overall, using enums increases the readability of your programs.

## Using generics

- TypeScript generics allow you to write functions that can work with a variety of types. In other words, you can declare a function that works with a generic type, and the concrete type can be specified later by the caller of the function.
- In TypeScript, you can write generic functions, classes, or interfaces. A generic type can be represented by an arbitrary letter (or letters), such as `T` in `Array<T>`, and when you declare a specific array, you provide a concrete type in angle brackets.
- A generic is a piece of code that can handle values of multiple types, which are specified when this code is used (during a function invocation or class instantiation)

```ts
class Person {
  name: string;
}

class Employee extends Person {
  department: number;
}

class Animal {
  breed: string;
}

const workers: Array<Person> = [];

workers[0] = new Person();
workers[1] = new Employee();
workers[2] = new Animal(); // compile-time error
```

### When to use generic arrays

- We started this section by showing two different ways of declaring an array of numbers. Let’s take another example:

```ts
const values1: string[] = ["Mary", "Joe"];
const values2: Array<string> = ["Mary", "Joe"];
```

- When all elements of the array have the same type, you can use the syntax used to declare values1—it’s easier to read and write. But if an array can store elements of different types, you can use generics to restrict the types allowed in the array. For example, you may declare an array that allows only strings and numbers. In the following code snippet, the line that declares values3 will result in a compilation error because Boolean values are not allowed in this array.

```ts
const values3: Array<string | number> = ["Mary", 123, true]; // error
const values4: Array<string | number> = ["Joe", 123, 567]; // no errors
```

- But because generics aren’t supported in JavaScript, you won’t see them in the code generated by the compiler—generics (and any other types) are erased. Using type parameters is just a safety net for developers at compile time.

### Generic Interface

```ts
// Without Generic
interface Comparator {
  compareTo(value: any): number;
}

class Rectangle implements Comparator {
  compareTo(value: any): number {
    // the algorithm for comparing rectangles goes here
  }
}

class Triangle implements Comparator {
  compareTo(value: any): number {
    // the algorithm for comparing triangles goes here
  }
}

rectangle1.compareTo(rectangle2); // ok

rectangle1.compareTo(triangle1); // runtime error
```

```ts
// With Generic
// Declares a generic interface that takes one type as a parameter
interface Comparator<T> {
  compareTo(value: T): number;
}

class Rectangle implements Comparator<Rectangle> {
  compareTo(value: Rectangle): number {
    // the algorithm of comparing rectangles goes here
  }
}

class Triangle implements Comparator<Triangle> {
  compareTo(value: Triangle): number {
    // the algorithm of comparing triangles goes here
  }
}
```

#### Default values of generic types

- To use a generic type, you have to provide a concrete type. The following code won’t compile because we didn’t specify a concrete type parameter while using the type A:

```ts
class A<T> {
  value: T;
}

class B extends A {
  // Compile error
}

// Adding the type any while using the class A would fix this error:
class B extends A<any> {}

// Another way to fix that error would be to specify a default parameter while declaring
// the generic type. The following code snippet will compile without any errors:
class A<T = any> {
  // declaring default parameter type
  value: T;
}

class B extends A {
  // No errors
}

// Instead of any, you can specify another dummy type:
class A < T = {} >
```

### Generic Function

```ts
function printMe<T>(content: T): T {
  console.log(content);
  return content;
}

// or as arrow function
const printMe = <T>(content: T): T => {
  console.log(content);
  return content;
};

const a = printMe("Hello");

class Person {
  constructor(public name: string) {}
}

const b = printMe(new Person("Joe"));

// or call it with explicit type
// But using explicit types is not required here, as the Typescript compiler will infer the type of a as string and b as Person
const a = printMe<string>("Hello");
const b = printMe<Person>(new Person("Joe"));

// types are preserved, and the type of the constant a is string and the type of b is Person
// If later on in the script you need to use a and b, the TypeScript static analyzer (and compiler) will perform the proper type checking

// By using the same letter T for the function argument type and return type, we place a constraint ensuring that no matter what concrete type is used during invocation, the return type of this function will be the same.
```

### Genric Pair

```ts
class Pair<K, V> {
  constructor(
    public key: K,
    public value: V,
  ) {}
}

function compare<K, V>(pair1: Pair<K, V>, pair2: Pair<K, V>): boolean {
  return pair1.key === pair2.key && pair1.value === pair2.value;
}

let p1: Pair<number, string> = new Pair(1, "Apple");
let p2 = new Pair(1, "Orange");

// Comparing apples to oranges, false
console.log(compare<number, string>(p1, p2));

let p3 = new Pair("first", "Apple");
let p4 = new Pair("first", "Apple");

// Comparing apples to apples, true
console.log(compare(p3, p4));
```

- When you write a piece of code that introduces generic type parameters represented by letters (such as K and V), you can declare variables using these letters as if they were built-in TypeScript types. When you declare (and compile) a concrete Pair with specific types for K and V, the K and V will be erased and replaced with the declared types.

```ts
// Using a higher-order function

const outerFunc = (someValue: number) => (multiplier: number) => someValue * multiplier;

const innerFunc = outerFunc(10);

let result = innerFunc(5);

console.log(result); // 50

type numFunc<T> = (arg: T) => (c: number) => number;

// Invokes the function with no arguments
const noArgFunc: numFunc<void> = () => (c: number) => c + 5;

// Invokes the function with a numeric argument
const numArgFunc: numFunc<number> = (someValue: number) => (multiplier: number) =>
  someValue * multiplier;

// Invokes the function with a string argument
const stringArgFunc: numFunc<string> = (someText: string) => (padding: number) =>
  someText.length + padding;

// Compiler error: numFunc expects another signature
const createSumString: numFunc<number> = () => (x: number) => "Hello";
```

## Decorators

- a special kind of declaration that can be attached to a class declaration, method, accessor, property, or parameter. Decorators use the form @expression, where expression must evaluate to a function that will be called at runtime with information about the decorated declaration.

- Say you have class A {...}, and there’s a magic decorator called @Injectable() that knows how to instantiate classes and inject their instances into other objects. We could decorate one of our classes like this: @Injectable() class A {}

- As you can guess, the @Injectable() decorator will somehow change the behavior of class A. Alternatively, we could change the behavior of class A without modifying its code by creating a subclass of class A and adding or overriding the behavior there. But simply adding a decorator to the class definition looks more elegant.

- We could also say that a decorator adds metadata to a specific target, which is class A in our example. In general, metadata is additional data about some other data. Take an mp3 file—we can say that the song is the data. But the mp3 file may have additional properties, like the name of the artist and album, an image, and so on—this is the metadata of the mp3 file. Thus you can use decorators to annotate a TypeScript class with metadata describing additional features you’d like this class to have.

- To make decorators useful, there should be some code that knows how to parse them and to do what these decorators prescribe.

- TypeScript doesn’t come with any built-in decorators, but you can create your own or use the ones provided by a framework or library of your choice.

- Decorators (unlike inheritance) separate the concerns and facilitate easier code maintenance, since the framework is free to interpret them as it wants. In contrast, if a component was a subclass, it could override or just expect or rely on certain behavior of the methods in the superclass.

### Creating class decorators

- A class decorator is applied to a class, and the decorator function is executed when the constructor executes. A class decorator requires one parameter—a constructor function for the class. In other words, a class decorator will receive the constructor function of the decorated class.

```ts
function whoAmI(target: Function): void {
  console.log(`You are: \n ${target}`);
}

// The constructor function of the class will be automatically provided for the decorator
@whoAmI
class Friend {
  constructor(
    private name: string,
    private age: number,
  ) {}
}

// decorator factory (function in function)
// It can take any arguments and apply some app logic to decide which decorator to return
function UIcomponent(html: string) {
  console.log(`The decorator received ${html} \n`);
  return function (target: Function) {
    console.log(`Someone wants to create a UI component from \n ${target} `);
  };
}

@UIcomponent("<h1>Hello Shopper!</h1>")
class Shopper {
  constructor(private name: string) {}
}
```

- If the return type of a class decorator is void, this function doesn’t return any value. Such a decorator won’t replace the class declaration—it’ll just observe the class. But a decorator can modify a class declaration, in which case it would need to return the modified version of the class (the constructor function).

- In JavaScript, a mixin is a piece of code that implements a certain behavior. Mixins are not meant to be used alone, but their behavior can be added to other classes. Although JavaScript doesn’t support multiple inheritance, you can compose behaviors from multiple classes using mixins.

- If a mixin has no constructor, mixing its code with other classes comes down to copying its properties and methods to the target class. But if a mixin has its own constructor, it needs to be capable of taking any number of parameters of any type; otherwise it wouldn’t be “mixable” with arbitrary constructors of target classes. TypeScript supports a constructor mixin that has the following signature:

```ts
{ new(...args: any[]): {} }
```

- It uses a single rest argument (three dots) of type any[] and can be mixed with other classes that have constructors. Let’s declare a type alias for this mixin:

```ts
type constructorMixin = { new (...args: any[]): {} };

// use this signature to create a class decorator that modifies the original constructor of a class
function <T extends constructorMixin> (target: T) {
// the decorator is implemented here
}

function useSalutation(salutation: string) {
  return function <T extends constructorMixin> (target: T) {
    // Redeclares the decorated class
    return class extends target {
      name: string;
      // Adds a private property to the new class
      private message = 'Hello ' + salutation + this.name;
      // Redeclares the method
      sayHello() { console.log(`${this.message}`); }
    }
  }
}

@useSalutation("Mr. ")
class Greeter {
  constructor(public name: string) { }
  sayHello() { console.log(`Hello ${this.name} `) }
}

const grt = new Greeter('Smith');
grt.sayHello();
```

- Avoid changing the public API of a class, because the static type analyzer won’t offer autocomplete for decorator-added public properties or methods.

#### Formal declarations of decorator signatures

- A decorator is a function, and its signature depends on the target. Signatures for class and method decorators won’t be the same. After you install TypeScript, it will include several files with type declarations. One of them is called lib.es5.d.ts, and it includes type declarations for decorators for various targets:

```ts
declare type ClassDecorator =
<TFunction extends Function>(target: TFunction) =>
➥ TFunction | void;

declare type PropertyDecorator =
(target: Object, propertyKey: string | symbol) => void;

declare type MethodDecorator =
<T>(target: Object, propertyKey: string | symbol,
descriptor: TypedPropertyDescriptor<T>) =>
➥ TypedPropertyDescriptor<T> | void;

declare type ParameterDecorator =
(target: Object, propertyKey: string | symbol,
➥ parameterIndex: number) => void;
```

### Creating method decorators

- MethodDecorator function requires three parameters:
  - target: An object that refers to the instantiated class that defines the method
  - propertyKey: The name of the method being decorated
  - descriptor: A descriptor of the method being decorated

- The descriptor parameter contains an object describing the method that your code is decorating. Specifically, TypedPropertyDescriptor has a value property that stores the original code of the decorated method. By changing the value of this property inside the method’s decorator, you can modify the original code of the decorated method.

```ts
function logTrade(target, key, descriptor) {
  // Stores the original method’s code
  const originalCode = descriptor.value;

  // Modifies the code of the method being decorated
  descriptor.value = function () {
    console.log(`Invoked ${key} providing:`, arguments);
    // Invokes the target method
    return originalCode.apply(this, arguments);
  };
  // Returns the modified method
  return descriptor;
}

class Trade {
  @logTrade
  placeOrder(stockName: string, quantity: number, operation: string, tradedID: number) {
    // the method implementation goes here
  }
}

const trade = new Trade();
trade.placeOrder("IBM", 100, "Buy", 123);

// Invoked placeOrder providing:
// Arguments(4)
// 0: "IBM"
// 1: 100
// 2: "Buy"
// 3: 123
```

## Mapped types

- Mapped types allow you to create new types from existing ones. This is done by applying a transformation function to an existing type.

### The Readonly mapped type

```ts
interface Person {
  name: string;
  age: number;
}

const worker: Person = { name: "John", age: 22 };

// by using Readonly you can't change the Person's properties
function doStuff(person: Readonly<Person>) {
  person.age = 25; //compile error
}

// this will work but it is a bad practice
interface ReadonlyPerson {
  readonly name: string;
  readonly age: number;
}
```

#### KEYOF AND A LOOKUP TYPE

```ts
// The declaration of the Readonly mapped type
// [P in keyof T]: give me the union of all the properties of the given type T (index type query)
// T[P]: Give me the type of a property P (lookup type)
type Readonly<T> = {
  // Find the names and types of the properties of the provided concrete type, and apply the readonly qualifier to each property
  readonly [P in keyof T]: T[P];
};

type propNames = keyof Person;

type propTypes = Person[propNames];
```

- keyof is also called an index type query, and it represents a union of allowed property names (the keys) of the given type. If the type Person is our T, then keyof T would represent a union of name and age.
- keyof type query can be used only in type declarations

- to create a mapped type from an existing one, we also need to know the property types. In case of the Person type we need to be able to find out programmatically that the property types are string and number. This is what lookup types are for.

```ts
// Checks that the provided property, P, belongs to the union [keyof T]
function filterBy<T, P extends keyof T>(
  property: P,
  value: T[P], // A value for filtering must be of the type of the provided property, P
  array: T[],
) {
  return array.filter((item) => item[property] === value);
}

// both compile error
filterBy("lastName", "John", persons);
filterBy("age", "twenty", persons);

// but below is bad practice
function filterBy<T>(property: any, value: any, array: T[]) {
  return array.filter((item) => item[property] === value);
}

console.log(filterBy("name", "John", persons));
// both runtime error
console.log(filterBy("lastName", "John", persons));
console.log(filterBy("age", "twenty", persons));
```

- First of all, the fragment `<T, P extends keyof T>` tells us that our function accepts two generic values: T and P. We also added a restriction that P extends keyof T. In other words, P must be one of the properties of the provided type T. If the concrete type of T is Person, then P can be either name or age.

### Declaring your own mapped types

```ts
interface Person {
  readonly name: string;
  readonly age: number;
}

type Modifiable<T> = {
  -readonly [P in keyof T]: T[P];
};

const worker1: Person = { name: "John", age: 25 };
worker1.age = 27; // compile error

const worker2: Modifiable<Person> = { name: "John", age: 25 };
worker2.age = 27; // ok
```

### Other built-in mapped types

- The mapped type **Partial** makes all properties in the given type optional.

```ts
type Partial<T> = {
  [P in keyof T]?: T[P];
};

interface Person {
  name: string;
  age: number;
}

const worker1: Person = { name: "Jake" }; // compile error, age is missing

const worker2: Partial<Person> = { name: "Jake" }; // ok
```

- The mapped type **Required** makes all properties in the given type mandatory.

```ts
// -? means it’s removing the modifier ?
type Required<T> = {
  [P in keyof T]-?: T[P];
};

interface Person {
  name?: string;
  age?: number;
}

const worker1: Person = { name: "Jake" }; // ok
const worker2: Required<Person> = { name: "Jake" }; // compile error, age is missing

// Applying more than one mapped type
const worker1: Readonly<Partial<Person>> = { name: "John" };
worker1.name = "Mary"; // compiler's error, name is read-only and can be initialized only once
```

- The mapped type **Pick** allows you to declare a new type by picking a subset of properties of the given type.

```ts
type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

interface Person {
  name: string;
  age: number;
  address: string;
}
// Declares the PersonNameAddress mapped type with two properties
type PersonNameAddress<T, K> = Pick<Person, "name" | "address">;
```

## Conditional types

- A conditional type uses a conditional expression, but it would check the expression’s type.

```ts
// the expression T extends U ? checks if T is assignable to U. If this is true, we’ll use type X, and otherwise type Y. The expression T extends U means that the value of type T can be assigned to a variable of type U.
T extends U ? X : Y

class Product {
  id: number;
}

const getProducts = function<T>(id?: T): T extends number ? Product : Product[] {
  // If the provided optional id is a number, we return one product; if not, we return an array of two products.
  if (typeof id === 'number') {
    return { id: 123 } as any;  // as any means “TypeScript, don’t complain about this type.”
  } else {
    return [{ id: 123 }, {id: 567}] as any;
  }
}

const result1 = getProducts(123);
const result2 = getProducts();
```

- TypeScript has a built-in conditional Exclude type, which allows you to discard the specified types. Exclude is declared in the lib.es5.d.ts file as follows:

```ts
type Exclude<T, U> = T extends U ? never : T;
```

- This type excludes types that are assignable to U. Note the use of the type never, which means “this should never exist; filter it out.” If the type T is not assignable to U, then keep it.

```ts
class Person {
  id: number;
  name: string;
  age: number;
}

// this type will contain all the prop- erties of T except those that belong to the given type K
type RemoveProps<T, K> = Exclude<keyof T, K>;

type RemainingProps = RemoveProps<Person, "name" | "age">;

// just id property
type PersonBlindAuditions = Pick<Person, RemainingProps>;
```

## The infer keyword

- Our next challenge is to try to find the return type of a function and replace it with another one. Let’s say we have an interface that declares some properties and methods, and we need to wrap each of the methods into a Promise so they run asynchronously. For simplicity, we’ll consider a SyncService interface, which declares one property, baseUrl, and one method, getA():

```ts
interface SyncService {
  baseUrl: string;
  getA(): string;
}
```

- There’s nothing to do with the baseUrl property as it is, but we want to promisify the getA() method. Here are the challenges:
  - How can we differentiate properties from methods?
  - How can we reach out to the original return type of the method before wrapping it into a Promise?
  - How can we preserve the existing argument types of the methods?

- Since we need to differentiate properties from methods, we’ll use conditional types; mapped types will help us with modifying method signatures. Our goal is to create a Promisify type and apply it to SyncService. This way the implementation of getA() will have to return a Promise. We want to be able to write code as in the following listing.

```ts
class AsyncService implements Promisify<SyncService> {
  baseUrl: string;
  getA(): Promise<string> {
    return Promise.resolve("");
  }
}
```

- We want to declare a new Promisify mapped type that will loop through all properties of a given type T and convert the signatures of its methods so they become asynchronous. The conversion will be done by a conditional type, with the condition being that the type U (the supertype of T) has to be a function that can take any number of arguments of any types and may return any value:

```ts
T extends (...args: any[]) => any ?
```

- After the question mark, you provide the type to use if T is a function; you provide another type after the colon if T isn’t a function (not shown). The type T must be assignable to a type that looks like a function signature. If the provided type is a function, we want to wrap the return of this function into a Promise. The problem is that if we use the type any, we’ll lose the type information for function arguments as well as the return type.

- Let’s assume that a generic type R represents the return type of the function. Then we can use the infer keyword with this variable R:

```ts
T extends (...args: any[]) => infer R ?
```

- By writing infer R, we instruct TypeScript to check the provided concrete return type (for example, string for the getA() method) and replace infer R with this concrete type. Similarly, we can replace the any[] type in the function arguments with infer A:

```ts
T extends (...args: infer A) => infer R ?
```

- Now we can declare our conditional type as follows:

```ts
type ReturnPromise<T> = T extends (...args: infer A) => infer R ? (...args: A) => Promise<R> : T;
```

- This instructs TypeScript: “If a concrete type for T is a function, wrap its return type: `Promise<R>`. Otherwise, just preserve its type T.” The conditional `ReturnPromise<T>` type can be applied to any type, and if we want to enumerate all the properties of a class, interface, and so on, we can use the keyof lookup type to get ahold of all the properties.

```ts
type Promisify<T> = {
  [P in keyof T]: ReturnPromise<T[P]>;
};
```

- The `Promisify<T>` mapped type will iterate through the properties of T and apply to them the conditional ReturnPromise type. In our example, we’ll do Promisify `<SyncService>`, which won’t do anything to the baseUrl property, but will change the return type of getA() to `Promise<string>`.

- Mapped types allow you to create apps that have a limited number of basic types and many derived types based on the basic ones.

- Conditional types allow you to postpone making a decision about what type to use; the decision is made at runtime based on some condition.

## Tools

- When you install TypeScript, its bin directory includes two files: tsc and tsserver. The latter is the TypeScript Language Service that IDEs use to support these productivity features. When you type your TypeScript code, the IDEs communicate with tsserver, which compiles the code in memory.

- With the help of source map files, you can debug your TypeScript code right in the browser. There are tools called linters; they allow you to enforce the coding styles in your organization.

- Type declaration files (.d.ts files) allow tsserver to offer context-sensitive help showing the signatures of available functions or of object properties. Thousands of type declaration files for popular JavaScript libraries are available publicly, and they allow you to be more productive even with code that’s not written in TypeScript.

### Source maps

- Bundling our code into a single file can cause some setbacks when it comes time to debug the application in the browser. We can eliminate this problem by providing a source map. A source map is a file that maps a bundle to the original source files.

- To debug a program, you need to provide its source code to the debugger, but we have two versions of the source code: the executable code is in JavaScript, and the original is in TypeScript. We’d like to debug the TypeScript code, and source map files allow us to do this.

- Source map files have .map extensions, and they contain JSON-formatted data that maps the corresponding code in the generated JavaScript to the original language, which in our case is TypeScript. If you decide to debug a running JavaScript program that was written in TypeScript, just have the browser download the source map files generated during compilation, and you’ll be able to place breakpoints in the TypeScript code even though the engine runs JavaScript.

```bash
tsc sourcecode.ts --sourceMap true --inlineSources true
# --inlineSources will add the ts code to the .map file
```

- This file is not expected to be read by humans, but you can see that it has a file property with the name of the generated JavaScript file and a sources property with the name of the source TypeScript file. The mappings property contains mappings of code fragments in the JavaScript and TypeScript files.

- The Typescript compiler simply adds the following line at the end of the generated sourcecode.js file:

```js
//# sourceMappingURL=greeter.js.map
```

- Deploying files with the .js.map extension in production servers doesn’t increase the size of the code downloaded by the browser. The browser downloads the source map files only if the user opens the browser’s Dev Tools. The only reason not to deploy the source maps in a production server is if you want to prevent users from reading the source code of your app.

### Linter

### Bundling code with Webpack

- Real-world applications consist of hundreds and even thousands of files, and we want to minimize, optimize, and bundle them together during deployment.

![Bundling sources with Webpack](../../assets/notes/typescript/bundling-sources-with-webpack.png "Bundling sources with Webpack")

- The two main benefits of bundling are modularity and network performance.

- Network performance is gained by only needing to load one dependency in the browser: the bundle. Each script tag makes an HTTP request, and there’s a latency penalty for each HTTP request. Bundling all the dependencies into a single file allows you to load everything with one HTTP request, thereby avoiding additional latency.

- Bundling multiple files into one can offer better performance and faster downloads. Technically, you can specify one output file in tsconfig.json, and tsc can place the generated code of multiple .ts file into a single output file, but this only works if the compiler’s module option is System or AMD; the output file generated by the bundler won’t include third-party dependencies like JavaScript libraries.

- Also, you want to be able to configure development and production builds differently. For production, you’ll add optimization and minimization, whereas in development you’ll just be bundling files together.

- Storing the output files in a separate directory will allow you to configure your version control system to exclude the generated files. If you use Git, just add the dist directory to the .gitignore file.

- There are two strategies for module resolution: Classic and Node. In the Classic strategy, tsc will look for the definition of moduleA in the moduleA.ts file and in the moduleA.d.ts type definition file. In the Node strategy, module resolution will also try to find the module in files located in the node_modules directory, which is exactly what we need, because the third-party chalk library is installed in node_modules.

```json
{
  "compilerOptions": {
    "target": "es2018",
    "moduleResolution": "node"
  }
}
```

- Webpack loaders transform files one at a time, but plugins have access to multiple files, and they can process them before or after the loaders kick in.

- Aside from code compilation, webpack also can handle:
  - Code splitting: Splits up your code into different chunks that can be loaded when you need them. Sometimes these are called rollups or layers; the aim is to break up code as needed for different pages or devices.

  - Minification: Removes whitespace, line breaks, lengthy variable names, and unnecessary code to reduce the file size.

  - Feature Flagging: Sends code to one or more—but not all—environments when testing out features.

  - Hot Module Replacement (HMR): Watches for changes in source code. Changes only the updated modules immediately.

### Using the Babel compiler

- Babel is a popular JavaScript compiler that offers a remedy for a well-known issue: not every browser supports every language feature declared in ECMAScript. We’re not even talking about the full implementation of a specific ECMAScript version. At any given time, one browser may implement a specific subset of ECMAScript 2019, while another still understands only ECMAScript 5.

- Babel allows you to write modern JavaScript and compile it down to older syntaxes. Although tsc allows you to specify a particular ECMAScript spec as a target for compiling (such as ES2019), Babel is more fine-grained. It allows you to selectively pick language features that should be transformed to the JavaScript supported by older browsers.

- Babel consists of many plugins, each compiling a particular feature of the language, but trying to find and map features to plugins would be a time-consuming task. That’s why Babel plugins are combined into presets, which are lists of plugins that you’ll want to apply for compiling. In particular, preset-env allows you to specify the ECMAScript features and the browsers that your app should support.

- When we set a preset, we tell Babel which transforms to perform. In other words, we can say, “Hey Babel. If you see some ESNext syntax here, go ahead and transform that code into syntax we’re sure the browser understands. If you see some JSX, transform that too.”

- Babel can be used to compile such programming languages as JavaScript, TypeScript, CoffeeScript, Flow, and more. For example, the React framework uses the JSX syntax which is not even standard JavaScript, and Babel understands it. In chapter 12, we’ll use Babel with a React app.

- When Babel compiles TypeScript, it doesn’t perform type checking, unlike tsc. Babel’s creators didn’t implement the full-featured Typescript compiler. Babel just parses the TypeScript code and generates the corresponding JavaScript syntax.

- Although @babel/plugin-transform-typescript turns TypeScript code into ES.Next syntax, it’s not a Typescript compiler. As strange as it sounds, Babel simply erases TypeScript. For example, it’ll turn const x: number = 0 into const x = 0. @babel/plugin-transform-typescript is a lot faster than the Typescript compiler because it does not type-check the input files.

## Type definition files

- The purpose of type definition files is to let the Typescript compiler know which types are expected by the APIs of specific JavaScript libraries or runtimes. Type definition files just include the names of the variables (with types) and function signatures (with types) used by a particular JavaScript library.

- the @types organization was created at npmjs.org, which became another repository for type definition files. All declaration files from DefinitelyTyped.org are published automatically to the @types organization.

- Definition filenames have a d.ts suffix, and you can find these files for more than 7,000 JavaScript libraries at www.npmjs.com/~types.

- WebStorm IDE automatically shows all the definitions it can find in the project, whereas VS Code prefers us to explicitly configure which d.ts files to use.

- Let’s play by the VS Code rules and create a tsconfig.json file with the compiler’s types option. In this array, you can specify which type definitions to use for autocomplete (using the names of the directories under node_modules/@types).

```json
{
  "compilerOptions": {
    "types": ["jquery"]
  }
}
```

- In some d.ts files, you’ll see the use of the word declare:

```ts
declare const Sizzle: SizzleStatic;
export declare function findNodes(node: ts.Node): ts.Node[];
```

- We’re not declaring const Sizzle or the function findNodes() here; we’re just stating that we’re going to use a JavaScript library that contains the declarations of const Sizzle and findNodes(). In other words, this line tries to calm down tsc: “Don’t scream if you see Sizzle or findNodes() in my TypeScript code. At runtime my app will include the JavaScript library that has these types.” Such declarations are known as ambient declarations—this is how you say to the compiler that the variable in question will exist at runtime. If you don’t have type definitions for jQuery, you can simply write declare var $: any in your TypeScript code and use the variable $ to access the jQuery API.

### Creating your own type definition files

```js
// hello.js
function greeting(name) {
  console.log("hello " + name);
}
```

```ts
// typings.d.ts
declare function greeting(name: string): void;
```

- Finally, you need to let TypeScript know where this type definition file is located. Because this greeting() function is not overly useful for the JavaScript community, it’s not published at npmjs.org, and no one has created a d.ts file in the @types organization either. In this case, you can use a special TypeScript reference directive (a triple-slash directive), which has to be placed at the top of the .ts file that uses greeting().

```ts
/// <reference path="src/typings.d.ts" />

// if you have the type definition file for some library installed with npm, you can use types instead of path:
/// <reference types="some-library" />
```

### Introducing TypeScript in your JavaScript project

- TypeScript supports optional typing, which means you don’t have to modify your JavaScript code to declare types for each variable or function parameter, so why not use the Typescript compiler on your JavaScript app? Well, the code base of your JavaScript app may have tens of thousands of lines of code, and using tsc to compile all of them may reveal hidden bugs and slow down the deployment process. That may not be the best way to start.

- Instead, select a part of your app that implements some isolated functionality (such as a module for adding a new customer or for shipping) and run it through tsc as-is. Most likely, your app already has a build process that uses tools such as Grunt, Gulp, Babel, Webpack, and so on. Find the right place, and incorporate tsc into this process. You don’t even need to rename JavaScript files to give them .ts extensions. Just use the "allowJs": true Typescript compiler option, which tells tsc, “Please compile not only the .ts files but the .js files as well, and don’t perform type checking—just compile it according to the setting in the compiler’s target option.”

- You may wonder, “Why ask tsc to skip type checking if types are optional anyway?” One of the reasons is that tsc might not be able to fully infer all the type info from your JavaScript code, and it may report errors. Another reason is that your existing code can be buggy (even if the bugs aren’t showstoppers), and allowing tsc to work at its fullest may reveal lots of compile errors that you don’t have time or resources to fix If it ain’t broke, don’t fix it, right?

- Of course, you may have a different approach: “If it ain’t broke, improve it.” If you’re confident that your JavaScript code is written well, opt in to type checking by adding the "checkJs": true tsc compiler option to tsconfig.json. Some of your JavaScript files may still generate errors, and you can skip checking them by adding a //@ts-nocheck comment to these files. Conversely, you can choose to check only a few .js files by adding a //@ts-check comment to them without setting "checkJs": true. You can even turn off type checking for a specific line of code by adding //@ts-ignore on the preceding line.

- There’s another tsc option, noImplicitAny, that could help you with JavaScript-to-TypeScript migration. If you’re not planning to specify the types of function parameters and return types, tsc may have a hard time inferring the right types, and you may temporarily have to keep the compiler’s "noImplicitAny": false option (the default). In this mode, if tsc cannot infer the variable type based on how it’s used, the compiler silently defaults the type to any. That’s what is meant by implicit any. But ideally, noImplicitAny should be set to true, so don’t forget to turn it back on when the migration to TypeScript is complete.

- The Typescript compiler will go easy on your .js files. It’ll allow properties to be added to a class or a function after their declaration. The same applies to object literals in .js files: you can add properties to the object literal even if they were not defined originally. TypeScript supports the CommonJS module format and will recognize the require() function calls as module imports. All function parameters are optional by default, and calls with fewer arguments than the declared number of parameters are allowed.
