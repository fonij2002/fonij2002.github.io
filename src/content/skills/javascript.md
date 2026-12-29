---
title: "Javascript"
description: "My notes about static, relative, absolute, fixed and sticky positioning."
pubDate: 2026-11-27
icon: "simple-icons:javascript"
iconColor: "#F7DF1E"
tags:
  - Javascript
  - Frontend
draft: false
sources:
  - title: "Typescript Quickly"
    author: "Yakov Fain & Anton Moiseev"
    publishedYear: "2020"
    url: "https://drive.google.com/file/d/12fZGVbrQtBuhCFQz2EeusFAXQz4C9jA4/view?usp=drive_link"

  - title: "Learning React (Modern Patterns for Developing React Apps)"
    author: "Alex Banks & Eve Porcello"
    publishedYear: "2020"
    url: "https://drive.google.com/file/d/11FlWGrKDDkuPYu8Nx1fC9Gxw0iH6GGAT/view?usp=drive_link"

  - title: "Beginning ReactJS Foundations (Building User Interfaces with ReactJS)"
    author: "Chris Minnick"
    publishedYear: "2020"
    url: "https://drive.google.com/file/d/18wqFIaLo_Awu3axRSl26IK8QXAeZ7ts8/view?usp=drive_link"
---

## ECMAScript (ES)

- standard for scripting languages
- its syntax is implemented in several languages, most popular one is JavaScript (JS)

- ES1 in 1997, ES2 in 1998, ES3 in 1999 (adding regular expressions, string handling, and more)

- ES4 was never released due to its chaotic process of agreeing.

- ES5 in 2009 brought features like new array methods, object properties, and library support for JSON.

- After ES6 was released in 2015, there have been yearly releases of new JS features.

- ESNext: the next stuff that will be part of the JS spec (part of the stage proposals)

## Node.js Tasks In Development

1. **Minification**:
   - process of removing not necessary codes (spaces, line breaks, comments) for the program to run
   - makes scripts, web pages, and stylesheets more efficient and faster

2. **Transpiling**:
   - process of converting code from one version of a programming language into another version
   - necessary because not all web browsers support the same set of new JS features, but they do all support some core subset of JS features
   - By using a JS transpiler, you can write code using the latest version of JS and then the transpiled code can be run in any web browser

3. **Module bundling**:
   - A typical website can make use of hundreds of individual JS programs. If a web browser had to download each of these programs individually, it would significantly slow down web pages due to the overhead involved with requesting files from web servers.
   - The main job of a module bundler is to combine/bundle the JS and other code involved in a web app to make serving the app faster
   - Because a bundler has to do work to all of the files in a program, it also is a good
     central place for tasks like minification and transpiling to take place, through the use of
     plugins.

<!-- [Module bundling](../../assets/module_bundling.png) -->

4. **Package management**:
   - managing all the JS programs (packages/libs) needed in your app

5. **CSS preprocessor**:
   - producing standard CSS from code written using an alternative syntax

   - A CSS preprocessor (like SASS or LESS) allows you to write style sheets using a superset of CSS (such as SCSS) that supports the programmatic features that CSS lacks (variables, mathematic operations, functions, scope, and nesting).

6. **Testing frameworks**

7. **Build automation**:
   - process of writing a script that runs all of the different tools for you in the right order to quickly and reliably optimize, compile, test, and deploy.

## No `var`, Jusr `let` or `const`

- In reality, if a global is what you want (and if you’re not using “strict” mode) you didn’t even need to use the var keyword, because if you just assigned a value to a name, the result will be a global variable, no matter where in your program you do the assignment. Another way to think about what happens when you create a variable without declaring it is that a new property is created on the global object (window in the case of a browser). This “feature” of loose‑mode JavaScript is called implicit globals, and it can be very dangerous, which is why strict mode disallows it.

### What is Hoisting?

- Hoisting: In ES5 and older versions of JS, you’d use the var keyword to declare a variable, and the JS engine would move the declaration to the top of the execution context (for example, a function).

- Because of hoisting, if you declared a variable inside a code block (for example, inside the curly braces in an if statement), this variable would be visible outside the block as well.

```js
// Variables created using var have function scope
x = 10;
console.log(x);
var x;
// same as
var x;
x = 10;
console.log(x);
// same as
var x = 10;
console.log(x);

function foo() {
  for (var i = 0; i < 10; i++) {}
  console.log("i=" + i); // print i=10, i is defined inside the loop but can be accessed outside of it
}
foo();

////////////////////////////////////////////////////

var customer = "Joe";

(function () {
  console.log("The name of the customer inside the function is " + customer);
})();

console.log("The name of the customer outside the function is " + customer);

// output:
// The name of the customer inside the function is Joe
// The name of the customer outside the function is Joe

var customer = "Joe"; // global scope

(function () {
  console.log("The name of the customer inside the function is " + customer);

  if (true) {
    var customer = "Mary"; // function scope
  }
})();

console.log("The name of the customer outside the function is " + customer);

// output:
// The name of the customer inside the function is undefined
// The name of the customer outside the function is Joe
```

- The reason is that in ES5, the variable declarations are hoisted to the top of the scope, but the variable initializations aren’t. When a variable is created, its initial value is undefined. The declaration of the second undefined customer variable was hoisted to the top of the function declaration, and console.log() printed the value of the variable declared inside the function, which has shadowed the value of the global customer variable.

- Function declarations are hoisted as well, so you can invoke a function before it’s declared.

```js
doSomething();

function doSomething() {
  console.log("I'm doing something");
}
```

- On the other hand, function expressions are considered variable initializations, so they aren’t hoisted.

```js
doSomething(); // undefined

var doSomething = function () {
  console.log("I'm doing something");
};
```

### Use `let` and `const`

- `let` is used when you need to declare a variable that may be initialized with one value and then get another value assigned.

- block‑scoped variable = lexical variable scoping

- In JS, a block is created by a pair of curly braces. Since loops and conditional statements as well as functions create blocks, let makes it possible to have variables that are function‑scoped in practice (by declaring them at the top level of a function), but it also enables you to create variables that have more limited scope, such as inside of a loop.

- `const` is used if it can only have one value during its lifetime. (also block scope)

- Don’t assume that const represents immutable values. The const qualifier just means that it can be initialized only once. This doesn’t mean that the property of an object assigned to a const identifier can’t be changed.

- However, because you can’t change a constant, and because declaring a variable automatically assigns it a value of undefined, if you want your constant to have a value other than undefined, you must initialize it at the same time as the declaration: `const x = 10;`

- Declaring variables with the keywords let or const instead of var allows variables to have block scoping.

- A constant is a variable that cannot be overwritten. Once declared, you cannot change its value.

```js
const customer = "Joe";

(function () {
  console.log("1. Inside the function " + customer);

  if (true) {
    const customer = "Mary";
    console.log("2. Inside the block " + customer);
  }
})();

console.log("3. In the global scope " + customer);

// output:
// The name of the customer inside the function is Joe
// The name of the customer inside the block is Mary
// The name of the customer in the global scope is Joe
```

- If you try to use a variable defined with `let` or `const` before its declaration, you’ll get a `ReferenceError` runtime error. This is called a temporal dead zone, where you can’t access the variable before it’s defined.

> If you need to declare an identifier, make it a const. It’s never too late to change it to let if there is a need to assign a new value to it.

## Template strings (Template literals)

- Template strings provide us with an alternative to string concatenation. They also allow us to insert variables into a string.

- String literals can contain embedded expressions. This feature is known as string interpolation. In ES5, you’d use concatenation to create a string that contains string literals combined with the values of variables:

```js
const customerName = "John Smith";
console.log("Hello" + customerName);
```

- Now you can use template literals, which are strings surrounded with backtick symbols. You can embed expressions right inside the literal by placing them between the curly braces prefixed with a dollar sign. In the next code snippet, the value of the customerName variable is embedded in the string literal:

```js
const customerName = "John Smith";
console.log(`Hello ${customerName}`);

function getCustomer() {
  return "Allan Lou";
}
console.log(`Hello ${getCustomer()}`);
```

- Strings can span multiple lines in your code. Using backticks, you can write multiline strings without the need to concatenate them:

```js
const message = `Please enter a password that
has at least 8 characters and
includes a capital letter`;

console.log(message);
```

### Tagged template strings

- If a template string is preceded with a function name, the string is evaluated first and then passed to the function for further processing. The string parts of a template are given to the function as an array, and all the expressions that were evaluated in the template are passed as separate arguments. The syntax looks a little unusual, because you don’t use parentheses as in regular function calls.

```js
function currencyAdjustment(stringParts, region, amount) {
  console.log(stringParts);
  console.log(region);
  console.log(amount);

  let sign;
  if (region === 1) {
    sign = "$";
  } else {
    sign = "\u20AC"; // the euro sign
    amount = 0.9 * amount; // convert to euros using 0.9 as exchange rate
  }

  return `${stringParts[0]}${sign}${amount}${stringParts[2]}`;
}

const amount = 100;
const region = 2; // Europe: 2, USA: 1
const message = currencyAdjustment`You've earned ${region} ${amount}!`; // variables pass as func's args

console.log(message);

// output:
// ["You've earned "," ","!"]
// 2
// 100
// You've earned ?90!
```

## Strict Equality

- JS has two equality operators:
  - `==` will disregard the data type when comparing (“0” is equal to 0)
  - `===` will compare both the value and the data type of the values being compared

- In fact, the existence of `==` (and its opposite `!=`) in JS is widely regarded as a flaw in the language, because it has the potential to create mysterious behavior and errors. It is therefore best to avoid using `==` and to always perform strict equality comparisons.

## Function

### Function declaration

- A function declaration or function definition starts with the `function` keyword, which is followed by the name of the function.

```js
function logCompliment() {
  console.log("You're doing great!");
}

logCompliment();
```

### Function expression

```js
const logCompliment = function (firstName, message) {
  console.log(`${firstName}: ${message}`);
};

logCompliment("Molly", "You're so cool");
```

- One thing to be aware of when deciding between a function declaration and a function expression is that function declarations are hoisted (moved up to the top of the file’s scope) and function expressions are not. In other words, you can invoke a function before you write a function declaration. You cannot invoke a function created by a function expression.

```js
hey(); // ok
// Function Declaration
function hey() {
  alert("hey!");
}

hey(); // TypeError: hey is not a function
// Function Expression
const hey = function () {
  alert("hey!");
};
```

### Optional parameters and default values

- Starting from ES6 you can specify the default value right in the function signature.

```js
function logActivity(name = "Shane McConkey", activity = "skiing") {
  console.log(`${name} loves ${activity}`);
}
```

### Arrow function

- With arrow functions, you can create functions without using the `function` keyword. You also often do not have to use the `return` keyword.

```js
// Typical func
const lordify = function (firstName) {
  return `${firstName} of Canterbury`;
};

// Arrow func
const lordify = (firstName) => `${firstName} of Canterbury`;

// Multiple args
const lordify = (firstName, land) => `${firstName} of ${land}`;

// Multiple lines
const lordify = (firstName, land) => {
  if (!firstName) {
    throw new Error("A firstName is required to lordify");
  }
  if (!land) {
    throw new Error("A lord must have a land");
  }
  return `${firstName} of ${land}`;
};

// Returning obj
const person = (firstName, lastName) => ({
  first: firstName,
  last: lastName,
});
```

- Regular functions do not block this.

```js
const tahoe = {
  mountains: ["Freel", "Rose", "Tallac", "Rubicon", "Silver"],
  print: function (delay = 1000) {
    setTimeout(function () {
      console.log(this.mountains.join(", "));
    }, delay);
  },
};

tahoe.print(); // Uncaught TypeError: Cannot read property 'join' of undefined
```

- Use the arrow function syntax to protect the scope of this.

```js
const tahoe = {
  mountains: ["Freel", "Rose", "Tallac", "Rubicon", "Silver"],
  print: function (delay = 1000) {
    setTimeout(() => {
      console.log(this.mountains.join(", "));
    }, delay);
  },
};

tahoe.print(); // Freel, Rose, Tallac, Rubicon, Silver

const tahoe = {
  mountains: ["Freel", "Rose", "Tallac", "Rubicon", "Silver"],
  print: (delay = 1000) => {
    setTimeout(() => {
      console.log(this.mountains.join(", "));
    }, delay);
  },
};

tahoe.print(); // Uncaught TypeError: Cannot read property 'join' of undefined
// Changing the print function to an arrow function means that this is actually the
// window.
```

## Objects and Arrays

### Destructuring Objects

- Destructuring assignment allows you to locally scope fields within an object and to declare which values will be used

```js
const sandwich = {
  bread: "dutch crunch",
  meat: "tuna",
  cheese: "swiss",
  toppings: ["lettuce", "tomato", "mustard"],
};

const { bread, meat } = sandwich;

console.log(bread, meat); // dutch crunch tuna

// Destructuring func args
const lordify = ({ firstname, spouse: { lastName } }) => {
  console.log(`${firstname} of Canterbury`);
};

const regularPerson = {
  firstname: "Bill",
  lastname: "Wilson",
  spouse: {
    firstname: "Phil",
    lastname: "Wilson",
  },
};

lordify(regularPerson); // Bill of Canterbury
```

### Destructuring Arrays

```js
const [firstAnimal] = ["Horse", "Mouse", "Cat"];

console.log(firstAnimal); // Horse
```

- We can also pass over unnecessary values with list matching using commas. List matching occurs when commas take the place of elements that should be skipped.

```js
const [, , thirdAnimal] = ["Horse", "Mouse", "Cat"];

console.log(thirdAnimal); // Cat
```

### Object Literal Enhancement

- Object literal enhancement is the opposite of destructuring. It’s the process of restructuring or putting the object back together. With object literal enhancement, we can grab variables from the global scope and add them to an object.

```js
const name = "Tallac";
const elevation = 9738;
const print = function () {
  console.log(`Mt. ${this.name} is ${this.elevation} feet tall`);
};

const funHike = { name, elevation, print };

funHike.print(); // Mt. Tallac is 9738 feet tall
```

### Spread Operator ...

- To combine the contents of arrays:

```js
const peaks = ["Tallac", "Ralston", "Rose"];
const canyons = ["Ward", "Blackwood"];
const tahoe = [...peaks, ...canyons];

console.log(tahoe.join(", ")); // Tallac, Ralston, Rose, Ward, Blackwood
```

- To create a shallow copy of array:

```js
const peaks = ["Tallac", "Ralston", "Rose"];
const [last] = [...peaks].reverse();

console.log(last); // Rose
console.log(peaks.join(", ")); // Tallac, Ralston, Rose
```

Other ways to create a shallow copy:

1. Use `for` loop
2. Use `slice` function: `numbersCopy = numbers.slice();`

> JS arrays are reference values. When you use the = operator to make a copy of an array, the new array still has a reference to the old one.

- To get the remaining items in the array:

```js
const lakes = ["Donner", "Marlette", "Fallen Leaf", "Cascade"];
const [first, ...others] = lakes;

console.log(others.join(", ")); // Marlette, Fallen Leaf, Cascade
```

- To collect function arguments as an array. When used in a function, these are called `rest parameters`. When you use a rest parameter, the function will aggregate the arguments passed into the function where the rest parameter is and any following arguments into an array inside the function.

```js
function directions(...args) {
  let [start, ...remaining] = args;
  let [finish, ...stops] = remaining.reverse();

  console.log(`drive through ${args.length} towns`);
  console.log(`start in ${start}`);
  console.log(`the destination is ${finish}`);
  console.log(`stopping ${stops.length} times in between`);
}

directions("Truckee", "Tahoe City", "Sunnyside", "Homewood", "Tahoma");
```

- To clone and merge objects:

```js
const morning = {
  breakfast: "oatmeal",
  lunch: "peanut butter and jelly",
};

const dinner = "mac and cheese";

const backpackingMeals = {
  ...morning,
  dinner,
};

console.log(backpackingMeals);
// {
// breakfast: "oatmeal",
// lunch: "peanut butter and jelly",
// dinner: "mac and cheese"
// }

let obj1 = { foo: "bar", x: 0 };
let clonedObj = { ...obj1 };

let obj1 = { foo: "bar", x: 0 };
let obj2 = { food: "taco", y: 1 };
let mergedObj = { ...obj1, ...obj2 }; // {foo: 'bar', x: 0, food: 'taco', y: 1}

let newObj = { ...obj1, x: 42 }; // {foo: 'bar', x:42}
```

> A shallow copy of an object is a copy that only includes the properties, and not the prototype.

### Array Functions

- `Array.push`: Adds an element from the end of an array. For immutablity use spread operator: `numbersCopy = [...numbers,14];`
- `Array.pop`: Removes an element from the end of an array.
- `Array.shift`: Adds an element to the beginning of an array.
- `Array.unshift`: Removes an element from the beginning of an array.

## Classes

- JS uses something called prototypical inheritance. This technique can be wielded to create structures that feel object-oriented. For example, we can create a Vacation constructor that needs to be invoked with a new operator:

```js
function Vacation(destination, length) {
  this.destination = destination;
  this.length = length;
}

Vacation.prototype.print = function () {
  console.log(this.destination + " | " + this.length + " days");
};

const maui = new Vacation("Maui", 7);
maui.print(); // Maui | 7 days
```

- This code creates something that feels like a custom type in an object-oriented language. A Vacation has properties (destination, length), and it has a method (print). The maui instance inherits the print method through the prototype. If you are or were a developer accustomed to more standard classes, this might fill you with a deep rage. ES6 introduced class declaration to quiet that rage, but the dirty secret is that JS still works the same way. Functions are objects, and inheritance is handled through the prototype. Classes provide a syntactic sugar on top of that gnarly prototype syntax:

```js
// class syntax: a new way to use function constructors and prototypal inheritance
// default constructor = empty function
class Vacation {
  constructor(destination, length) {
    this.destination = destination;
    this.length = length;
  }

  // By method definition syntax
  print() {
    console.log(`${this.destination} will take ${this.length} days.`);
  }
  // or By assigning a function to a property
  print = function () {
    console.log(`${this.destination} will take ${this.length} days.`);
  };
}

const trip = new Vacation("Santiago, Chile", 7);

trip.print(); // Chile will take 7 days.
```

- Syntactic sugar (introduced in ES6) refers to a simplified or abstracted way of writing something that makes it easier to write or to understand, but doesn’t actually do anything that you couldn’t previously do like class syntax (no new functionality, just a new syntax which is more familiar to oop programmers for creating class)

- Prototypal Inheritance: JS objects are collections of properties. In prototypal inheritance, every object inherits properties and methods from its prototype object. JS has several ways to create objects:
  1. By using Object Literal notation.
  2. By using the Object.create method.
  3. By using the new operator

- Every object that you create in JavaScript is a copy of another object, which is called its prototype. Objects inherit properties and values from their prototype and have a link back to their prototype. If a property is referenced on an object and that object doesn’t contain that property, JavaScript will look at the object’s prototype and so on up the chain of prototypes until it gets to the built‑in `Object`.

```js
// By using the new operator
// a is the prototype for b
let a = function () {
  this.x = 10;
  this.y = 8;
};
let b = new a();

// In prototypal inheritance, every object inherits properties and methods from its prototype object
b.x; // 10
b.y; // 8

a.prototype.z = 100; // add new properties

a.prototype.sum = function () {
  return this.x + this.y;
};

b.sum(); // 18
```

```JS
let MyPizza = new Pizza(["sausage", "cheese"], "large"); // error, class declarations are not hoisted
// classes are just another way to use function constructors
class Pizza {
  constructor(toppings, size) {
    this.toppings = toppings;
    this.size = size;
  }
}

// named class expression
let Pizza = class Pizza {
  constructor(toppings, size) {
    this.toppings = toppings;
    this.size = size;
  }
};

// when using class expression with a named class, the name after class keyword is accessible by name property
console.log(Pizza.name); // Output: "MyPizza"

// unnamed class declaration
let Pizza = class {
  constructor(toppings, size) {
    this.toppings = toppings;
    this.size = size;
  }
};

let MyPizza = new Pizza(["sausage", "cheese"], "large"); // function declarations are hoisted
function Pizza(toppings, size) {
  this.toppings = toppings;
  this.size = size;
}
```

### `this` Keyword

- By default, when you use the this keyword inside a function and then invoke that function, this gets set to the global object, which in a web browser is the window object. but in "strict" mode, this will be set to `undefined`.

```js
// this in function
function sum(a, b) {
  this.secretNumber = 100;
  return a + b;
}

let mySum = sum(2, 5);
console.log(window.secretNumber); // 100

function getSecretNumber() {
  "use strict";
  this.secretNumber = 100;
  return this.secretNumber;
}

console.log(getSecretNumber()); // error: cannot set property 'secretNumber' of undefined
```

- The reason for the different behavior of this in strict mode is that use of global variables should be discouraged because when every function has access to a variable, it makes it difficult to know which functions make use of or modify the variable, and chaos ensues.

```js
// `this` in method (a function that’s stored in a property of an object)
const author = {
  totalWords: 0,
  write: function (words) {
    this.totalWords += words;
    return this.totalWords;
  },
};
let totalWords = author.write(500); // ok

const author1 = {
  totalWords: 0,
};
const author2 = {
  totalWords: 0,
};

const write = function (words) {
  this.totalWords += words;
  return this.totalWords; // undefined (in strict mode) or will try to access window.totalWords (if not in strict mode)
};

// Function Binding with call
// To invoke the write function within the context of the author1 object and pass in the number 500, binds the function with object using `call`
write.call(author1, 500);

// Function Binding with apply
write.apply(author1, [500]);

// Function Binding with bind
// it returns the function, not invoke it
let write500Words = write.bind(author1, 500);
write500Words();
```

## Asynchronous JS

- When we write synchronous JS code, we’re providing a list of instructions that execute immediately in order. While each operation is happening, nothing else is happening.

- With the modern web, we need to perform asynchronous tasks. These tasks often have to wait for some work to finish before they can be completed. We might need to access a database. We might need to stream video or audio content. We might need to fetch data from an API. With JS, asynchronous tasks do not block the main thread. JS is free to do something else while we wait for the API to return data.

### Promises

- Promises give us a way to make sense out of asynchronous behavior in JS. The promise is an object that represents whether the async operation is pending, has been completed, or has failed. Think of this like the browser saying, “Hey, I’m going to try my best to go get this data. Either way, I’ll come back and let you know how it went.”

```js
fetch("https://api.randomuser.me/?nat=US&results=1")
  .then((res) => res.json())
  .then((json) => json.results)
  .then(console.log)
  .catch(console.error);

const getPeople = (count) =>
  new Promise((resolves, rejects) => {
    const api = `https://api.randomuser.me/?nat=US&results=${count}`;
    const request = new XMLHttpRequest();
    request.open("GET", api);
    request.onload = () =>
      request.status === 200
        ? resolves(JSON.parse(request.response).results)
        : reject(Error(request.statusText));
    request.onerror = (err) => rejects(err);
    request.send();
  });

getPeople(5)
  .then((members) => console.log(members))
  .catch((error) => console.error(`getPeople failed: ${error.message}`));
```

### Async/Await

- Another popular approach for handling promises is to create an async function. Some developers prefer the syntax of async functions because it looks more familiar, like code that’s found in a synchronous function. Instead of waiting for the results of a promise to resolve and handling it with a chain of then functions, async functions can be told to wait for the promise to resolve before further executing any code found in the function.

```js
const getFakePerson = async () => {
  try {
    // await keyword is used before promise calls
    let res = await fetch("https://api.randomuser.me/?nat=US&results=1");
    let { results } = res.json();
    console.log(results);
  } catch (error) {
    console.error(error);
  }
};

getFakePerson();
```

## Modularization

- **Modularization**: organizing your program into reusable units of code

- Just as functions create units of functionality that can be reused in a JS file, modules create JS files that can be reused within a program.

- JS started its life as a scripting language for web browsers. In its early days, JS scripts were small. Because it was seen as less than a “real” programming language, no thought was given to including a way to create modules.

- Instead, programmers would just write their JS in a single file and import it into HTML files using the `script` element, or write all of their JS directly into it.

- Because JS couldn’t do modules natively, when the need for and benefits of breaking up large JS programs into smaller pieces became apparent, JS developers did what they always do and created new libraries that could be used to add modularization into JS.

- **JS module**: a piece of reusable code that can easily be incorporated into other JS files without causing variable collisions. JS modules are stored in separate files, one file per module.

### [RequireJS](https://github.com/requirejs/requirejs)

- Its method to load modules is called **Asynchronous Module Definition (AMD)**.

- AMD modules are loaded asynchronously, meaning that all of the imports in a module run prior to any of the code in those modules being executed.

```js
// exporting module
define(function () {
  return {
    getHello: function () {
      return "Hello World";
    },
  };
});

// importing module
requirejs(["messages"], function (messages) {
  // module usage here
});
```

### CommonJS (CJS)

- While RequireJS created a way to have modules in the web browser, web browsers aren’t the only place where JavaScript code runs. Prior to 2009, there was no agreed-upon standard way to modularize JavaScript code running outside the browser.

- CommonJS is a built-in Node.js modularization lib, loading modules synchronously (parsing and executing each module as it's loaded) and quickly became the most widely used modularization library for server-side JS.

- Unlike RequireJS, CommonJS loads and parses modules synchronously, parsing and executing each module as it’s loaded.

- With CommonJS, JS objects are exported using `module.exports`.

```js
// exporting module
exports.getSum = function(num1,num2) { return num1 + num2; }

// importing module
const mathHelpersModule = require('mathHelpers.js');
var theSum = mathHelpersModule.getSum(1,1);

const print(message) => log(message, new Date())
const log(message, timestamp) =>

console.log(`${timestamp.toString()}: ${message}`}

module.exports = {print, log}


const { log, print } = require("./txt-helpers");
```

### ES Modules (ESM)

- **ESM**: JS built-in standard way to modularize code, added in ES6, have asynchronous loading like RequireJS and simple syntax like CommonJS (using import and export)

- ESM features asynchronous module loading, like RequireJS, but has a simple syntax,like CommonJS. The statements that you use to create and use ES Modules are import and export.

- There are two options when creating and exporting a module: you can export multiple JS objects from a single module or one JS object per module.

- `export` can be used to export any JavaScript type that will be consumed in another module.

- Modules can also export a single main variable. In these cases, you can use `export default`.

- both `export` and `export default` can be used on any JavaScript type: primitives, objects, arrays, and functions.

- Modules can be consumed in other JS files using the import statement. Modules with multiple exports can take advantage of object destructuring. Modules that use export default are imported into a single variable.

- Both import and export statements need to be at the top level of your JS file, not inside of a function or any other statement.

- Imports must be done before any other statements in a module.

```js
export const print = (message) => log(message, new Date());
export const log = (message, timestamp) => console.log(`${timestamp.toString()}: ${message}`);

export default new Expedition("Mt. Freel", 2, ["water", "snack"]);

import { print, log } from "./text-helpers"; // named import
import freel from "./mt-freel"; // default import

print("printing a message");
log("logging a message");
freel.print();

// You can scope module variables locally under different variable names
import { print as p, log as l } from "./text-helpers";

p("printing a message");
l("logging a message");
```

## Transpiling JS

- JS is an interpreted language: the browser interprets the code as text, so there’s no need to compile it.

- When a new JS feature is proposed and gains support, the community often wants to use it before it’s supported by all browsers. The only way to be sure that your code will work is to convert it to more widely compatible code before running it in the browser. This process is called transpiling (compiling).

- It’s not quite traditional compiling: our code isn’t compiled to binary. Instead, it’s transformed into syntax that can be interpreted by a wider range of browsers. Also, JS now has source code, meaning that there will be some files that belong to your project that don’t run in the browser.

## Functional Programming with JS

- If you’re wondering where this functional trend came from, the answer is the 1930s, with the invention of lambda calculus, or λ-calculus.1 Functions have been a part of calculus since it emerged in the 17th century. Functions can be sent to functions as arguments or returned from functions as results. More complex functions, called higher-order functions, can manipulate functions and use them as either arguments or results or both. In the 1930s, Alonzo Church was at Princeton experimenting with these higher-order functions when he invented lambda calculus.

- In the late 1950s, John McCarthy took the concepts derived from λ-calculus and applied them to a new programming language called Lisp. Lisp implemented the concept of higher-order functions and functions as first-class members or first-class citizens. A function is considered a first-class member when it can be declared as a variable and sent to functions as an argument. These functions can even be returned from functions.

### What It Means to Be Functional

- JS supports functional programming because JS functions are first-class citizens. This means that functions are data. They can be saved, retrieved, or flow through your applications just like variables.

- In JS, functions can represent data in your application. You may have noticed that you can declare functions with the var, let, or const keywords the same way you can declare strings, numbers, or any other variables:

```js
var log = function (message) {
  console.log(message);
};

log("In JS, functions are variables");

const log = (message) => {
  console.log(message);
};

const obj = {
  message: "They can be added to objects like variables",
  log(message) {
    console.log(message);
  },
};

obj.log(obj.message);

const messages = [
  "They can be inserted into arrays",
  (message) => console.log(message),
  "like variables",
  (message) => console.log(message),
];

messages[1](messages[0]); // They can be inserted into arrays
messages[3](messages[2]); // like variables

const insideFn = (logger) => {
  logger("They can be sent to other functions as arguments");
};

insideFn((message) => console.log(message));

const createScream = function (logger) {
  return function (message) {
    logger(message.toUpperCase() + "!!!");
  };
};

const scream = createScream((message) => console.log(message));
scream("functions can be returned from other functions");
```

- Higher-order functions: functions that either take or return other functions

### Imperative Versus Declarative

- Functional programming is a part of a larger programming paradigm: declarative programming.

- Declarative programming is a style of programming where applications are structured in a way that prioritizes describing what should happen over defining how it should happen.

- Declarative programs are easy to reason about because the code itself describes what is happening. The declarative approach is more readable and, thus, easier to reason about.

- Imperative programming is a step-by-step style.

```js
// Imperative way of making a string URL-friendly
// The structure of this program is only concerned with how such a task can be achieved
// Imperative programs require lots of comments in order to understand what’s going on
const string = "Restaurants in Hanalei";
const urlFriendly = "";

for (var i = 0; i < string.length; i++) {
  if (string[i] === " ") {
    urlFriendly += "-";
  } else {
    urlFriendly += string[i];
  }
}

console.log(urlFriendly); // "Restaurants-in-Hanalei"

// Declarative way of making a string URL-friendly
// In a declarative program, the syntax itself describes what should happen, and the details of how things happen are abstracted away
const string = "Restaurants in Hanalei";
const urlFriendly = string.replace(/ /g, "-");

console.log(urlFriendly);
```

### Functional Concepts

- **Immutability**: To mutate is to change, so to be immutable is to be unchangeable. In a functional program, data is immutable. It never changes.

- Instead of changing the original data structures, we build changed copies of those data structures and use them instead.

```js
// mutable
function rateColor(color, rating) {
  color.rating = rating;
  return color;
}

console.log(rateColor(color_lawn, 5).rating); // 5
console.log(color_lawn.rating); // 5

// immutable
const rateColor = function (color, rating) {
  return Object.assign({}, color, { rating: rating });
};

console.log(rateColor(color_lawn, 5).rating); // 5
console.log(color_lawn.rating); // 0

// or
const rateColor = (color, rating) => ({
  ...color,
  rating,
});

// mutable
let list = [{ title: "Rad Red" }, { title: "Lawn" }, { title: "Party Pink" }];

const addColor = function (title, colors) {
  colors.push({ title: title });
  return colors;
};

console.log(addColor("Glam Green", list).length); // 4
console.log(list.length); // 4

// immutable
const addColor = (title, array) => array.concat({ title });

console.log(addColor("Glam Green", list).length); // 4
console.log(list.length); // 3

// or
const addColor = (title, list) => [...list, { title }];
```

- **Pure Functions**: A pure function is a function that returns a value that’s computed based on its arguments. Pure functions take at least one argument and always return a value or another function. They do not cause side effects, set global variables, or change anything about application state. They treat their arguments as immutable data.

- Pure functions are naturally testable. They do not change anything about their environment or “world,” and therefore do not require a complicated test setup or teardown. Everything a pure function needs to operate it accesses via arguments. When testing a pure function, you control the arguments, and thus you can estimate the outcome.

```js
const frederick = {
  name: "Frederick Douglass",
  canRead: false,
  canWrite: false,
};

// impure
function selfEducate() {
  frederick.canRead = true;
  frederick.canWrite = true;
  return frederick;
}

selfEducate();
console.log(frederick);
// {name: "Frederick Douglass", canRead: true, canWrite: true}

// also impure
const selfEducate = (person) => {
  person.canRead = true;
  person.canWrite = true;
  return person;
};

console.log(selfEducate(frederick));
console.log(frederick);
// {name: "Frederick Douglass", canRead: true, canWrite: true}
// {name: "Frederick Douglass", canRead: true, canWrite: true}

// pure
const selfEducate = (person) => ({
  ...person,
  canRead: true,
  canWrite: true,
});

console.log(selfEducate(frederick));
console.log(frederick);
// {name: "Frederick Douglass", canRead: true, canWrite: true}
// {name: "Frederick Douglass", canRead: false, canWrite: false}
```

- Pure functions are another core concept of functional programming. They will make your life much easier because they will not affect your application’s state. When writing functions, try to follow these three rules:
  1. The function should take in at least one argument.
  2. The function should return a value or another function.
  3. The function should not change or mutate any of its arguments.

- **Data Transformations**

- How does anything change in an application if the data is immutable? Functional programming is all about transforming data from one form to another. We’ll produce transformed copies using functions. These functions make our code less imperative and thus reduce complexity.

- You do not need a special framework to understand how to produce one dataset that is based upon another. JS already has the necessary tools for this task built into the language. There are two core functions that you must master in order to be proficient with functional JS: `Array.map` and `Array.reduce`.

- `Array.filter` is a built-in JS function that produces a new array from a source array. This function takes a predicate as its only argument. A predicate is a function that always returns a Boolean value: true or false. Array.filter invokes this predicate once for every item in the array. That item is passed to the predicate as an argument, and the return value is used to decide if that item will be added to the new array.

- When it’s time to remove an item from an array, we should use `Array.filter` over `Array.pop` or Array.splice because `Array.filter` is immutable.

```js
// Array.join is a built-in JS array method that we can use to extract a delimited string from our array.
const schools = ["Yorktown", "Washington & Liberty", "Wakefield"];

console.log(schools.join(", "));
// "Yorktown, Washington & Liberty, Wakefield"

const wSchools = schools.filter((school) => school[0] === "W");
console.log(wSchools);
// ["Washington & Liberty", "Wakefield"]

const cutSchool = (cut, list) => list.filter((school) => school !== cut);

console.log(cutSchool("Washington & Liberty", schools).join(", "));
// "Yorktown, Wakefield"

console.log(schools.join("\n"));
// Yorktown
// Washington & Liberty
// Wakefield
```

- Instead of a predicate, the `Array.map` method takes a function as its argument. This function will be invoked once for every item in the array, and whatever it returns will be added to the new array. If you need to create a pure function that changes one object in an array of objects, map can be used for this, too.

```js
// its syntax
// The currentValue is the value passed into the function and will change with every iteration through the array
// The arr parameter is the array object that the currentValue belongs to
array.map(function(currentValue, index, arr),thisValue)
```

- If you need to transform an array into an object, you can use `Array.map` in conjunction with `Object.keys` - a method that can be used to return an array of keys from an object.

```js
const highSchools = schools.map((school) => `${school} High School`);

console.log(highSchools.join("\n"));
// Yorktown High School
// Washington & Liberty High School
// Wakefield High School

console.log(schools.join("\n"));
// Yorktown
// Washington & Liberty
// Wakefield

const schools = {
  Yorktown: 10,
  "Washington & Liberty": 2,
  Wakefield: 5,
};

const schoolArray = Object.keys(schools).map((key) => ({
  name: key,
  wins: schools[key],
}));

console.log(schoolArray);
// [
// {
// name: "Yorktown",
// wins: 10
// },
// {
// name: "Washington & Liberty",
// wins: 2
// },
// {
// name: "Wakefield",
// wins: 5
// }
// ]
```

- The reduce and reduceRight functions can be used to transform an array into any value, including a number, string, boolean, object, or even a function. `reduce` takes two arguments: a callback function and an original value.

- `Array.reduceRight`: Array.reduceRight works the same way as Array.reduce; the difference is that it starts reducing from the end of the array rather than the beginning.

```js
const ages = [21, 18, 42, 40, 64, 63, 34];

// The ages array has been reduced into a single value: the maximum age, 64.
const maxAge = ages.reduce((max, age) => {
  console.log(`${age} > ${max} = ${age > max}`);
  if (age > max) {
    return age;
  } else {
    return max;
  }
}, 0);

console.log("maxAge", maxAge);
// 21 > 0 = true
// 18 > 21 = false
// 42 > 21 = true
// 40 > 42 = false
// 64 > 42 = true
// 63 > 64 = false
// 34 > 64 = false
// maxAge 64

// or
const max = ages.reduce((max, value) => (value > max ? value : max), 0);

// turning array into object
// the second argument sent to the reduce function is an empty object. This is our initial value for the hash. During each iteration, the callback function adds a new key to the hash using bracket notation and sets the value for that key to the id field of the array
const colors = [
  {
    id: "xekare",
    title: "rad red",
    rating: 3,
  },
  {
    id: "jbwsof",
    title: "big blue",
    rating: 2,
  },
  {
    id: "prigbj",
    title: "grizzly grey",
    rating: 5,
  },
  {
    id: "ryhbhsl",
    title: "banana",
    rating: 1,
  },
];

const hashColors = colors.reduce((hash, { id, title, rating }) => {
  hash[id] = { title, rating };
  return hash;
}, {});

console.log(hashColors);
// {
// "xekare": {
// title:"rad red",
// rating:3
// },
// "jbwsof": {
// title:"big blue",
// rating:2
// },
// "prigbj": {
// title:"grizzly grey",
// rating:5
// },
// "ryhbhsl": {
// title:"banana",
// rating:1
// }
// }

// remove the duplicated values
const colors = ["red", "red", "green", "blue", "green"];

const uniqueColors = colors.reduce(
  (unique, color) => (unique.indexOf(color) !== -1 ? unique : [...unique, color]),
  [],
);

console.log(uniqueColors);
// ["red", "green", "blue"]
```

### Higher-Order Functions

- The use of higher-order functions is also essential to functional programming. We’ve already mentioned higher-order functions, and we’ve even used a few in this chapter. Higher-order functions are functions that can manipulate other functions. They can take functions in as arguments or return functions or both.

- The first category of higher-order functions are functions that expect other functions as arguments. `Array.map`, `Array.filter`, and `Array.reduce` all take functions as arguments. They are higher-order functions.

```js
const invokeIf = (condition, fnTrue, fnFalse) => (condition ? fnTrue() : fnFalse());

const showWelcome = () => console.log("Welcome!!!");
const showUnauthorized = () => console.log("Unauthorized!!!");

invokeIf(true, showWelcome, showUnauthorized); // "Welcome!!!"
invokeIf(false, showWelcome, showUnauthorized); // "Unauthorized!!!"
```

- Higher-order functions that return other functions can help us handle the complexities associated with asynchronicity in JavaScript. They can help us create functions that can be used or reused at our convenience. Currying is a functional technique that involves the use of higher-order functions.

```js
const userLogs = (userName) => (message) => console.log(`${userName} -> ${message}`);
const log = userLogs("grandpa23");

log("attempted to load 20 fake members");
getFakeMembers(20).then(
  (members) => log(`successfully loaded ${members.length} members`),
  (error) => log("encountered an error loading members"),
);
// grandpa23 -> attempted to load 20 fake members
// grandpa23 -> successfully loaded 20 members
// grandpa23 -> attempted to load 20 fake members
// grandpa23 -> encountered an error loading members
```

### Recursion

- Recursion is a technique that involves creating functions that recall themselves. Often, when faced with a challenge that involves a loop, a recursive function can be used instead.

- Recursion is a pattern that works particularly well with asynchronous processes. Functions can recall themselves when they’re ready, like when the data is available or when a timer has finished.

- Recursion is a good technique for searching data structures. You can use recursion to iterate through subfolders until a folder that contains only files is identified. You can also use recursion to iterate though the HTML DOM until you find an element that does not contain any children.

```js
const dan = {
  type: "person",
  data: {
    gender: "male",
    info: {
      id: 22,
      fullname: {
        first: "Dan",
        last: "Deacon",
      },
    },
  },
};

deepPick("type", dan); // "person"
deepPick("data.info.fullname.first", dan); // "Dan"

const deepPick = (fields, object = {}) => {
  const [first, ...remaining] = fields.split(".");
  return remaining.length ? deepPick(remaining.join("."), object[first]) : object[first];
};

deepPick("data.info.fullname.first", dan); // "Dan"
// First Iteration
// first = "data"
// remaining.join(".") = "info.fullname.first"
// object[first] = { gender: "male", {info} }
// Second Iteration
// first = "info"
// remaining.join(".") = "fullname.first"
// object[first] = {id: 22, {fullname}}
// Third Iteration
// first = "fullname"
// remaining.join("." = "first"
// object[first] = {first: "Dan", last: "Deacon" }
// Finally...
// first = "first"
// remaining.length = 0
// object[first] = "Deacon"
```

### Composition

- Functional programs break up their logic into small, pure functions that are focused on specific tasks. Eventually, you’ll need to put these smaller functions together. Specifically, you may need to combine them, call them in series or parallel, or compose them into larger functions until you eventually have an application.

- When it comes to composition, there are a number of different implementations, patterns, and techniques. One that you may be familiar with is chaining. In JavaScript,functions can be chained together using dot notation to act on the return value of the previous function.

```js
const template = "hh:mm:ss tt";
const clockTime = template
  .replace("hh", "03")
  .replace("mm", "33")
  .replace("ss", "33")
  .replace("tt", "PM");

console.log(clockTime);
// "03:33:33 PM"
```

```js
// However, this syntax is hard to comprehend and therefore tough to maintain or scale. What happens when we need to send a value through 20 different functions?
const both = (date) => appendAMPM(civilianHours(date));

// scalable approach
const both = compose(civilianHours, appendAMPM);
both(new Date());

// The compose function is a higher-order function. It takes functions as arguments and returns a single value:
const compose =
  (...fns) =>
  (arg) =>
    fns.reduce((composed, f) => f(composed), arg);
```
