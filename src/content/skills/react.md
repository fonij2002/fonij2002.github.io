---
title: "React"
description: "My notes about static, relative, absolute, fixed and sticky positioning."
pubDate: 2026-06-21
icon: "simple-icons:react"
iconColor: "#61DAFB"
tags:
  - React
  - Frontend
draft: false
sources:
  - title: "Beginning ReactJS Foundations (Building User Interfaces with ReactJS)"
    author: "Chris Minnick"
    publishedYear: "2020"
    url: "https://drive.google.com/file/d/18wqFIaLo_Awu3axRSl26IK8QXAeZ7ts8/view?usp=drive_link"
  - title: "Learning React (Modern Patterns for Developing React Apps)"
    author: "Alex Banks & Eve Porcello"
    publishedYear: "2020"
    url: "https://drive.google.com/file/d/11FlWGrKDDkuPYu8Nx1fC9Gxw0iH6GGAT/view?usp=drive_link"
---

## Must-Know Basics

### Document Object Model (DOM)

- browser's internal representation of a web page
- converts HTML, styles, and content into nodes that can be operated on using JS
- Changes to the DOM cause changes to what you see in your web browser

- **DOM API**
  - collection of objects that JS can use to interact with the browser to modify the DOM
  - like `document.createElement` or `document.appendChild`

- Why not changing DOM directly?
  - DOM manipulation is slow and inefficient
  - DOM’s functions are hard to use and have excessively long names
  - JS DOM manipulation libraries have been created like **jQuery** to make updates to the DOM easy
  - jQuery's result was often inefficient UI that were slower both to download and to respond to user interactions

### Asynchronous JavaScript And XML (AJAX)

> a technique that allows web pages to be updated asynchronously by exchanging data with a web server behind the scenes without reloading the whole page

- How it works:
  1. An event occurs in a web page
  2. An `XMLHttpRequest` object is created by JS
  3. The `XMLHttpRequest` object sends a request to a web server
  4. The server processes the request
  5. The server sends a response back to the web page
  6. The response is read by JS
  7. Proper action (like page update) is performed by JS

### jQuery

> JS lib that makes DOM manipulation, event handling, and AJAX simpler with an easy-to-use API, but still you must decide on when and how changes to the DOM would happen

## Before React

1. Web apps:

- consisted of independent HTML pages -> When the user navigated these pages, the browser would request and load different HTML documents
- refreshed themselves every so often for checking new data in the process

2. AJAX brought us the single-page application (SPA). Since browsers could request and load tiny bits of data using AJAX, entire web apps could now run out of a single page and rely on JS to update the user interface.

3. Facebook wanted easier way to build apps that respond or **react** to new data, rather than refreshing pages whether the underlying data has changed or not.

- They created React which is only concerned with the V in [MVC pattern](https://developer.mozilla.org/en-US/docs/Glossary/MVC). It takes data as input and presents it to the user in some form.

- React itself doesn’t care about the user's devide (mobile phone, web browser, screen reader, CLI, or ...). **React just renders components. How those components get presented to the user is up to a separate library.**

- In an SPA, the browser initially loads one HTML document. As users navigate through the site, they actually stay on the same page. JS destroys and creates a new user interface as the user interacts with the app. It may feel as though you’re jumping from page to page, but you’re actually still on the same HTML page, and JS is doing the heavy lifting.

## After React

- In order to work with React:
  - For **browsers**, you need:
    1. `React`: for creating views
    2. `ReactDOM`: for rendering React components in browser

  - For **mobile phones**, you need:
    1. `React`: for creating views
    2. `React Native`: for rendering React components to native mobile apps

  - For **static HTML**, you need:
    1. `React`: for creating views
    2. `ReactDOMServer`: for rendering React components to static HTML

- React is a library that’s designed to update the browser DOM for us. We no longer have to be concerned with the complexities associated with building high-performing SPAs because React can do that for us. With React, we do not interact with the DOM API directly. Instead, we provide instructions for what we want React to build, and React will take care of rendering and reconciling the elements we’ve instructed it to create.

- The browser DOM is made up of DOM elements. Similarly, the React DOM is made up of React elements. DOM elements and React elements may look the same, but they’re actually quite different. A React element is a description of what the actual DOM element should look like. In other words, React elements are the instructions for how the browser DOM should be created.

- You may hear the term “idiomatic JS used to describe React. What this means is that React code is easily understandable to people who program JS. The reverse is also true: if you know JS, understanding how to write React is not too much of a stretch.

```js
// React element
const el = React.createElement("h1", { id: "recipe-0" }, "Baked Salmon");

console.log(el);
// output:
{
  $$typeof: Symbol(React.element),
  "type": "h1",  // what type of HTML or SVG element to create
  "key": null,
  "ref": null,
  // represents the data and child elements required to construct a DOM element
  "props": {id: "recipe-0", children: "Baked Salmon"},  // children property is for displaying other nested elements as text
  "_owner": null,
  "_store": {}
}

// DOM element
<h1 id="recipe-0">Baked Salmon</h1>;
```

- A React element is just a JS literal that tells React how to construct the DOM element.

- Once we’ve created a React element, we’ll want to see it in the browser. ReactDOM contains the tools necessary to render React elements in the browser. ReactDOM is where we’ll find the render method.

- We can render a React element, including its children, to the DOM with `ReactDOM.render`. The element we want to render is passed as the first argument, and the second argument is the target node, where we should render the element:

```js
const dish = React.createElement("h1", null, "Baked Salmon");
ReactDOM.render(dish, document.getElementById("root"));

// generated HTML
<body>
  <div id="root">
    <h1>Baked Salmon</h1>
  </div>
</body>;

// rendering arrays of elements
const dish = React.createElement("h1", null, "Baked Salmon");
const dessert = React.createElement("h2", null, "Coconut Cream Pie");

ReactDOM.render([dish, dessert], document.getElementById("root"));

// generated HTML
<body>
  <div id="root">
    <h1>Baked Salmon</h1>
    <h2>Coconut Cream Pie</h2>
  </div>
</body>;
```

- React renders child elements using `props.children`. Every additional argument sent to the createElement function is another child element. React creates an array of these child elements and sets the value of `props.children` to that array.

```js
const el = React.createElement(
  "ul",
  null,
  React.createElement("li", null, "2 lb salmon"),
  React.createElement("li", null, "5 sprigs fresh rosemary"),
  React.createElement("li", null, "2 tablespoons olive oil"),
);

console.log(el);
// output:
{
  "type": "ul",
  "props": {
    "children": [
      { "type": "li", "props": { "children": "2 lb salmon" } ... },
      { "type": "li", "props": { "children": "5 sprigs fresh rosemary"} ... },
      { "type": "li", "props": { "children": "2 tablespoons olive oil" } ... },
    ]
  }
}

// or
const items = [
  "2 lb salmon",
  "5 sprigs fresh rosemary",
  "2 tablespoons olive oil"
];

// When we build a list of child elements by iterating through an array, React likes each of those elements to have a key property. The key property is used by React to help it update the DOM efficiently (facilitate updating of items in the list)
React.createElement(
"ul",
  { className: "ingredients" },
  items.map((ingredient, i) =>
    React.createElement("li", { key: i }, ingredient)
  )
);
```

### Virtual DOM

- So Facebook engineers created Virtual DOM - a layer between the code that the programmer writes and the DOM:
  1. You write a React code to render a UI, which results in a single React element being returned.

  2. ReactDOM’s render method creates a lightweight and simplified representation of the React element in memory (Virtual DOM).

  3. ReactDOM listens for events that require changes to the web page.

  4. ReactDOM.render method creates a new in-­memory representation of the web page.

  5. ReactDOM compares the new Virtual DOM to the previous one and calculates the difference between the two. This process is called **reconciliation**.

  6. ReactDOM applies just the minimal set of changes to the browser DOM in the most efficient way that it can and using the most efficient batching and timing of changes.

### Declarative UI

- React adopts declarative programming approach that allows you specifying what UI should look like and telling React to render it. React then compares the new way that the page should look with the way that it currently looks and figures out what’s different and what needs to change and how to do it.

### Project Setup

- Most React app development uses a build toolchain (such as vite) running in Node.js as its foundation.

#### Without Build Tools

- This method is far from an ideal way to do anything but a simple application.

```html
<!doctype html>

<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vanilla React!</title>
  </head>
  <body>
    <!-- container element where react renders its output -->
    <div id="app"></div>

    <!-- React for creating UI component -->
    <!-- UMD (Universal Module Definition) allows the CDN version of React to work in browsers without requiring a compile step -->
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <!-- ReactDOM for rendering -->
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>

    <script src="index.js"></script>
  </body>
</html>
```

```js
// index.js
"use strict";

class HelloWorld extends React.Component {
  // run just once, before the component is mounted
  constructor(props) {
    super(props); // import properties from the base class (React.Component)
    this.state = { personName: "World" };
  }

  render() {
    // args: HTML element, optional props, children element
    return React.createElement("h1", null, "Hello, " + this.state.personName);
  }
}

const domContainer = document.querySelector("#app");
const root = ReactDOM.createRoot(domContainer);

root.render(React.createElement(HelloWorld));
```

#### By Build Tools

- By using a toolchain, you gain a set of testing and debugging tools that can help you write better code. You also gain the ability to compile your React components so that they’ll run faster in the user’s browser.

## JSX

> XML-based syntax extension to JS, make writing React component easier but not required and has no negative impact on performance or functionality

JSX looks clean and readable, but it can’t be interpreted with a browser because it is XML and it must be converted to JS by a transpiler like Babel.

**Best practice**: Any JS that you write in your JSX should only have to do with presentation, and it should be single JS expressions, rather than functions or complex logic.

```jsx
// React with JSX
<input className="inputLabel">
  Search:
  <input type="text" id="searchInput" />
  <h1>{title.toLowerCase().replace}</h1>
</label>

// JSX elements are JS expressions, because they get converted into function calls during compilation
```

```js
// React without JSX
// args: element name, attributes, content, child elements
React.createElement(
  "label",
  { className: "inputLabel" },
  "Search:",
  React.createElement("input", { type: "text", id: "searchInput" }),
);
```

### Basics

```jsx
// Close the element
// Write HTML elements in all lowercase letters
<label>Search</label>

// Close the empty element by slash
// Use quotes for string attributes
<input type="text" id="searchInput" />

// Use curly braces to include JS expressions (won't be transpiled)
<h1>{title.toLowerCase().replace}</h1>

// Use Double Curly Braces with Objects
// React’s style attribute accepts a JS object containing style properties and values, rather than CSS, which is how the style attribute in HTML works
<h1 style={{ fontSize: "24px", color: "blue" }}>
  {/* Enclose comments in curly braces (won't be transpiled) */}
  Header
</h1>

// Explicit `true` attribute value can be omitted, so you can do either of:
<input type="text" name="username" disabled = {true}/>
<input type="text" name="username" disabled/>

// Don't use JS keywords that are similar in HTML attributes
// `className` instead of `class` attribute
// `htmlFor` instead of `for` attribute
<input className="inputLabel" />

// Use camelCase for HTML attributes that contain more than one word
<button onClick={() => func()} />

// Spread operator for props
<Ingredient {...ingredient} />

// equal to

<Ingredient
  amount={ingredient.amount}
  measurement={ingredient.measurement}
  name={ingredient.name}
/>
```

- `React.Fragment` wraps your JSX into a single JSX element, but doesn’t return any HTML. Don't use `div` instead of fragment because it decreases the accessibility of your code.

```jsx
// Use `React.Fragment` element
function Cat({ name }) {
  return (
    <React.Fragment>
      <h1>The cat's name is {name}</h1>
      <p>He's good.</p>
    </React.Fragment>
  );
}

// or Use its shorthand
function Cat({ name }) {
  return (
    <>
      <h1>The cat's name is {name}</h1>
      <p>He's good.</p>
    </>
  );
}
```

- Prior to version 17 of React, the JSX Transform converted JSX into `React.createElement()` statements. With React 17, the JSX Transform was rewritten so that it transforms JSX into browser-­readable code without using React.createElement(). The result is that developers no longer need to import React into every component in order to use JSX.

### Conditional Rendering

> Returning different subcomponents or hiding certain components based on the result of an expression

```jsx
// Use if/else for conditional rendering
function Welcome({ loggedIn }) {
  let header;

  // You must use for loops, if statements, and function declarations outside of `return` becasue they are not JS experssions
  if (loggedIn) {
    header = <Header />;
  } else {
    header = <Login />;
  }

  return <div>{header}</div>;
}

// or Use && operator
// return an expression from the right side of && if the left side of && is true
function Welcome({ loggedIn }) {
  return (
    <div>
      {loggedIn && <Header />}
      Note: if you don't see the header messsage, you're not logged in.
    </div>
  );
}

// or Use conditional operator
function Welcome({ loggedIn }) {
  return <div>{loggedIn ? <Header /> : <Login />}</div>;
}
```

## Components

> building blocks of React apps, a JS function/class that optionally accepts data and returns a React element that describes some piece of the UI - as small as a button or as large as an entire page, the point of using components is to provide a higher level of abstraction that reduces the complexity of an application and enables reuse

```jsx
// Components return an element
function WelcomeMessage() {
  // `return` in React component can only return one thing: string, number, array, boolean, or single JSX element
  return <p>Welcome!</p>;
}

// Components have a unique name
// Their name become the name of the React element when you include them in another component
function WelcomeTitle() {
  return (
    <h1>
      <WelcomeMessage />
    </h1>
  );
}

// Markup languages have attributes -> JSX is XML -> JSX elements can have attributes
export default function Farms() {
  return (
    <>
      {/* Attributes you write in JSX elements are properties (props) */}
      <Farm farmer="Old McDonald" animals={["pigs", "cows", "chickens"]} />
      <Farm farmer="Mr. Jones" animals={["pigs", "horses", "donkey", "goat"]} />
    </>
  );
}

export default function Farm(props) {
  let onHisFarm = [];

  if (props.animals) {
    onHisFarm = props.animals.map((animal,index)=>
    // For performance reasons, React requires each item in a list of JSX elements to have a unique key attribute.
    <p key={index}>On his farm he had some {animal}.</p>);
  }

  return (
    <>
      <p>{props.farmer} had a farm.</p>
      {onHisFarm}
    </>
  )
}
```

- As the programmer, it’s your job to decide how big or how small each component in your application should be, but a good rule of thumb to think about is the idea of single responsibility.

- Rather than using inheritance to create more specific components to deal with specific cases, React encourages the creation of a single component that is more broadly reusable but that can be configured by passing data into it and then combining it with other components to handle more specific cases.

> component tree: a hierarchy of components that data was able to flow through as properties

- In React, a higher‑order component is one (wrapper) that takes a component (wrapped) as input and returns another component.

### HTML Built-in Elements

> React’s built‑in HTML element components have the same names as elements from HTML5

- React Adds Several Attributes:
  - **`dangerouslySetInnerHTML`**: allows you to set the innerHTML property of an element directly from React (bad practice)

  - **`suppressContentEditableWarning`**: suppresses a warning that React will give you if you use the contentEditable attribute on an element that has children

  - **`suppressHydrationWarning`**: suppresses a warning that React gives you when content generated by server-­side React and client-­side React produce different content

- Some React Attributes Behave Differently:
  - **`checked`** and **`defaultChecked`**: The checked attribute is used to dynamically set and unset the checked status of a radio button or checkbox. The defaultChecked attribute sets whether a radio button or checkbox is checked when the component is first mounted in the browser.

  - **`selected`**: In HTML, when you want to make an option in a dropdown be the currently selected option, you use the selected attribute. In React, you set the value attribute of the containing select element instead

- Non-Standard Attributes:
  - **`autoCapitalize`** and **`autoCorrect`**: supported by Mobile Safari

  - **`property`**: used for Open Graph meta tags

  - **`itemProp`**, **`itemScope`**, **`itemType`**, **`itemRef`**, and **`itemID`** for HTML5 microdata

  - **`unselectable`** for Internet Explorer

  - **`results`** and **`autoSave`** are attributes supported by browsers built using the WebKit or Blink browser engines

### Custom Components

| Function Component                                          | Class Component           |
| ----------------------------------------------------------- | ------------------------- |
| Accepts props as arguments and returns a React element      | Extends React.Component   |
| No render method                                            | Requires a render method  |
| No internal state (can be simulated using hooks)            | Has internal state        |
| Can use hooks                                               | Cannot use hooks          |
| Cannot use lifecycle methods (can be simulated using hooks) | Can use lifecycle methods |

#### Class Components (For Older Codes)

```js
// First version of React approach for creating components, `class` was new to JS
// deprecated in React 16
const IngredientsList = React.createClass({
  displayName: "IngredientsList",
  render() {
    return React.createElement(
      "ul",
      { className: "ingredients" },
      this.props.items.map((ingredient, i) => React.createElement("li", { key: i }, ingredient)),
    );
  },
});

// Second version
class IngredientsList extends React.Component {
  render() {
    return React.createElement(
      "ul",
      { className: "ingredients" },
      this.props.items.map((ingredient, i) => React.createElement("li", { key: i }, ingredient)),
    );
  }
}
```

```JSX
import React from 'react';

class UserProfile extends React.Component {

  constructor(props) {
    // If you’re going to use the props object in the constructor, you need to pass it to the superclass’s constructor when you call super
    super(props);
    // Initializing instance's state. Constructor is the only place where you can change state directly
    this.state = {
      score: 0;
      userInput: ''
    }
    // binding event handlers, always run within the context of the class
    // With no binding your func becomes an ordinary func without an owner object -> `this` will become `undefined`
    this.saveUserInput = this.saveUserInput.bind(this);
    this.updateScore = this.updateScore.bind(this);
  }

  // or initialize the state in the public instance field
  state = {
    score: 0;
    userInput: ''
  }

  saveUserInput(event) {
    console.log(this.userInput);
  }

  updateScore(event) {
    console.log(this.score);
  }

  // only required function in a class‑based React component
  // runs when the component mounts and then again each time the component updates
  render() {
    return (
      <h1>User Profile</h1>
    );
  }
};
```

#### Function Components (Recommended Way)

> JS functions that return React elements

- Stateless functional component = Dumb component = Presentational components returns a piece of UI. They don’t perform additional operations, such as fetching and posting data, and they don’t have their own internal state data.

- then _Hooks_ were introduced in React 16.8, allow function component to interacting with data store and using state

```JSX
// No render method, no constructor, and no binding of this
// With function declaration
function Foo(props) {
  return <h1>Welcome</h1>;
}

// With arrow fucntion
const Foo = (props) => {
  return <h1>Welcome</h1>;
};
```

### Parent and Children

> Components that are rendered inside other components are called children, and the component they’re rendered inside of is called their parent. All parents except for the `root` component are also children.

```jsx
function LoginForm() {
  return (
    // Child of LoginForm
    <form>
      {/* Grandchildren of LoginForm */}
      <UsernameInput />
      <PasswordInput />
      <LoginSubmit />
    </form>
  );
}

function ThingsThatAreFunny(props) {
  return (
    <>
      <h1>Here are some funny things.</h1>
      {/* Every component in a React UI has a property called children that stores the children of that component */}
      {props.children}
    </>
  );
}

function ThingsILike(props) {
  return (
    <ThingsThatAreFunny>
      {/* These are children */}
      <ul>
        <li>
          <Joke id="0" />
        </li>
        <li>
          <Joke id="1" />
        </li>
      </ul>
    </ThingsThatAreFunny>
  );
}
```

- `React.Children` provides several utility functions that operate on the children of a component. For each of these, you can pass in `props.children` as an argument:
  - `React.Children.map`: Invokes a function for each immediate child element and returns a new array of elements

  - `React.Children.forEach`: Invokes a function for each immediate child but doesn’t return anything

  - `React.Children.count`: Returns the number of components in children.

  - `React.Children.only`: Verifies that children only has one child

  - `React.Children.toArray`: Converts children to an array

  - `React.isValidElement`: takes an object as an argument and returns either true or false depending on whether the object is a React element

  - `React.cloneElement`: creates a copy of an element passed into it, you can create new elements from a component’s child elements, and modify them in the process

    ```js
    const NewElement = React.cloneElement(element, [props], [children]);
    ```

### Component Lifecycle

> At each stage in the life of a component, certain events are fired and methods are invoked. These events and methods make up the component lifecycle.

- Class components can override their lifecycle methods to run their own code in response to lifecycle events.

- Function components can simulate lifecycle methods using a hook called `useEffect`.

- Lifecycle methods can be used to improve the performance of your React application and to prevent errors.

![The component lifecycle](../../assets/notes/react/component-lifecycle.png "The component lifecycle")

#### The Stages

1. **Mounting**: from when a component is first constructed until it is inserted into the DOM. During the mounting lifecycle stage, the following methods run, in this order:

- **`constructor()`**: initialization of the component’s state object and binding of event handlers

- **`static getDerivedStateFromProps`**: check whether the props that the component uses have changed and to use the new props to update the state, runs both during mounting stage and updating stage

- **`render`**: generates the JSX output of the component, runs once during the mounting stage and runs every time the component updates

- **`componentDidMount()`**: runs when the component has finished mounting and has been inserted in the browser DOM. This is the point at which it’s safe to do things that depend on DOM nodes, or to fetch remote data.

2. **Updating**: when the state of the component changes and the component is re‑rendered. The default behavior of a React component is to update every time the state changes. Every time a component updates, the following methods run, in this order:

- **`static getDerivedStateFromProps`**: same as mounting

- **`shouldComponentUpdate`**: If you have a component that you know will never need to be updated once it’s mounted, you can prevent it from updating by using this code:

```jsx
class YourComponent extends Component {
  // Mostly it is used for comparing the previous props and state with the new props and state and to decide whether to update the component
  shouldComponentUpdate(nextProps, nextState) {
    return nextProps.isChecked != this.props.isChecked;
  }
}
```

- **`getSnapshotBeforeUpdate`**: happens right before the rendered output from the component is made active in the DOM, allow you to capture information about the state of the browser (or other output device) prior to it changing, one example use for it is to maintain the scroll position of an element (such as a text box) between renders

- **`componentDidUpdate`**: runs immediately after a component updates, useful for performing network requests based on new props passed to the component, or for performing operations that depend on the snapshot of the DOM created during the `getSnapShotBeforeUpdate`

3. **Unmounting**: removing a component from the DOM (end of the component lifecycle). Only one lifecycle method happens during this process:

- **`componentWillUnmount`**: runs right before a component is removed from the DOM, best for cleanups like Stopping any network requests that are in progress, Stopping timers, Removing event listeners created in `componentDidMount`

- A memory leak is a fault in a computer program where memory is allocated unnecessarily. This can happen when a component is unmounted without removing timers or network requests involving the component continue to happen after the unmounting.
  Because a memory leak is a wasted use of resources, having a memory leak in your program can lead to reduced performance and unexpected behaviors. Memory leaks have a tendency to build up the longer a program is running, and so you may not notice them at first but things can start to get weird as they accumulate. So, it’s best to take action to avoid them. To avoid memory leaks, you should always make sure to properly clean up after your components using the `componentWillUnmount()`.

4. **Error handling**: The error handling methods run when an error happens during a component’s lifecycle:

- **`getDerivedStateFromError`**: If an error occurs in a component’s descendant components, the component will run the getDerivedStateFromError method. This lifecycle method receives the error that occurred and should return an object that will be used to update the state.

- **`componentDidCatch`**: runs after a descendant component throws an error. Because `componentDidCatch` doesn’t run during the render phase of the lifecycle, it’s useful for performing tasks such as error logging.

### One-Way Data Flow (Unidirectional)

> All of the data in a React app flows from parent to child components. (Data flows down(or downstream), and events flow up (or upstream))

![Unidirectional Data Flow](../../assets/notes/react/unidirectional-data-flow.png "Unidirectional Data Flow")

- Two-way data flow (Bidirectional): a component’s data can be modified by its parent and changes within the component can directly affect data in the parent -> increases the complexity and potential for errors. In bidirectional data flow, it’s not possible to tell whether the view was updated by the user interacting with the view or by the data in the model changing.

![Data Flowing in Two Directions](../../assets/notes/react/bidirectional-data-flow.png "Data Flowing in Two Directions")

- The only way that a view (what’s displayed in the browser) can be changed is by changing the data in the model (which is the state object in React).

![Data Flowing in One Direction](../../assets/notes/react/data-flowing-in-one-direction.png "Data Flowing in One Direction")

- If you want to test whether a piece of data in unidirectional data flow is being properly updated, or test that the change to a variable in unidirectional data flow has the intended consequences, there’s only one thing to test: whether changing the state of the application modifies the view as expected.

### Props

> Read-only arguments that you pass into a component from a parent component

- This is the strictest rule in React: a component must act like a pure function with regard to its props -> Changing local variables and props inside the component doesn’t update the view -> you must change the state.

```jsx
// Attributes (name=value) become properties inside the `props` object
// Like a function call: Taco({meat:"chicken",produce:[cabbage,radish,cilantro],sauce:"hot"});
<Taco meat="chicken" produce={[cabbage,radish,cilantro]} sauce="hot" />

function Taco(props) {
  return (<p>Your {props.sauce} {props.meat} taco will be ready shortly.</p>
}
```

- **Render props**: properties that are rendered. This can mean components that are sent as properties that are rendered when specific conditions are met, or it can mean function properties that return components that will be rendered. In the second case, when they’re functions, data can be passed as arguments and used when rendering the returned component.

```jsx
const tahoe_peaks = [
  { name: "Freel Peak", elevation: 10891 },
  { name: "Monument Peak", elevation: 10067 },
  { name: "Pyramid Peak", elevation: 9983 },
  { name: "Mt. Tallac", elevation: 9735 },
];

function List({ data = [], renderItem, renderEmpty }) {
  return !data.length ? (
    renderEmpty
  ) : (
    <ul>
      {data.map((item, i) => (
        <li key={i}>{renderItem(item)}</li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <List
      data={tahoe_peaks}
      renderEmpty={<p>This list is empty</p>}
      renderItem={(item) => (
        <>
          {item.name} - {item.elevation.toLocaleString()}ft
        </>
      )}
    />
  );
}
```

### Event Handling

- In HTML, it’s possible to use event attributes to call JavaScript functions. These event attributes have names starting with “on” and they take a function call as their value.

```html
<form id="signup-form" onsubmit="validate()">
  <input type="text" id="email">
  <input type="text" id="fullname">
  <input type="submit">
</form>
```

- Because HTML event attributes violate the “separation of concerns” rule that says markup and scripts should be kept separate, it’s generally not a good practice to rely on them too heavily in web apps. Instead, most JavaScript programmers use the `addEventListener` DOM method to attach event listeners to HTML elements.

```html
<html>
  <head>
    <script>
      function validate(e) {
        //do something here
      }
    </script>
  </head>
  <body>
    <form id="signup-form">
      <input type="text" id="email">
      <input type="text" id="fullname">
      <input type="submit">
    </form>
    <script>
      document
        .getElementById("signup-form")
        .addEventListener("submit", validate);
    </script>
  </body>
</html>
```

- In React, setting event listeners is a hybrid between the two approaches for doing so in HTML. The syntax in the JSX code looks very similar to an HTML event attribute, but because it’s JSX, it actually compiles to something that more closely resembles using `addEventListener`.

```jsx
function MyForm(props) {
  return (
    {/* The value of event attribute must be in curly braces and it should not have the pair of parentheses after the function name */}
    <form onSubmit={props.handleSubmit}>
      <input type="text" id="fullName" />
      <input type="text" id="phoneNumber" />
      <button>Submit</button>
    </form>
  );
}
```

- React events are actually a wrapper around native HTML DOM events, which take the same names as the native events. These wrapped events are instances of a React class called **SyntheticEvent**.

- SyntheticEvent is a cross‑browser wrapper around the browser’s native events. Historically, web browsers have always had slightly different ways of handling events. Most famously, in Microsoft’s now defunct Internet Explorer browser, the event object was a global property of the browser’s window object, whereas in Chrome and Firefox, it was a property passed to event handlers (as is the case with SyntheticEvent). Another important difference between how browsers handle events is at what point in the propagation of events do the event listeners handle them. Today, every modern browser handles events during the event “bubbling” phase, but in the earlier days of web browsers, Internet Explorer handled events during the “capture” phase.

- Event bubbling refers to the upward propagation of an event from a lower level in the element hierarchy to a higher one. Event capture is the opposite. In event bubbling, an event that happens on a button is dispatched by the button before the form element that contains the button dispatches it.

- SyntheticEvent also shields developers from the implementation details of exactly how events in React are translated to DOM events in the browser.

- To create an event listener in React, use one of the supported event listener attributes on a built‑in HTML DOM element. If the HTML event that will be created by a React component supports a certain event, it should also be supported by the React component, except in a few cases where things work differently in React.

```jsx
<MyButton onClick={handleEvent} />;

return (
  // In order for the MyButton component to actually be able to handle events, you must have an HTML DOM element inside the MyButton component that has an event listener attribute.
  <button onClick={props.onClick}>Click Me</button>
);
```

- When an event happens in React, it triggers an event in the DOM. This, in turn, creates an instance of the Event object, which triggers the creation of a SyntheticEvent object in React. This is what we mean by SyntheticEvent being a wrapper around native DOM events. The Event object contains the properties and methods that are common to all events. The most important of these base Event properties and methods are the following:
  - `Event.cancelable` indicates whether an event can be canceled. Canceling an event prevents the event from happening. Canceling events is useful when you want to prevent a user from clicking something or to prevent a form element from submitting a form, for example.
  - `Event.target` references the object onto which the event was originally dispatched (such as an element that was clicked or a form input that was typed into).
  - `Event.type` contains the name of the event, such as click, change, load, mouseover, and so forth.
  - `Event.preventDefault` cancels an event if it’s cancelable.

- The wrapper that React creates around the JavaScript Event object is named `SyntheticBaseEvent`. To access the properties and methods of the `SyntheticBaseEvent` object, specify a parameter in the function definition for your event handler. The `SyntheticBaseEvent` object will take the name of this parameter inside the function. It’s a standard practice for this parameter to be named either event or simply `e`, but there’s no restriction in React or JS on what valid JS variable name you give it.

#### Event Handler

> Once your React component has detected an event, you can write a function that will take some action in response to the event.

- **Inline event handler**: anonymous function as the value of an event listener attribute, often used as wrappers for calling another function that’s defined outside of the `return` statement or used for performing simple tasks -> Don't use it for complex or reusable functionality

```jsx
class CoffeeMachine extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: true,
      brewing: false,
      currentColor: "#ff0000",
      isArrow: false,
    };
    // Because event handler functions (only for methods defined using function or method definition syntax) are passed to child components via props, they need to be bound to the context in which they were created so that the value of this will refer to the parent component in which the event handler was defined
    this.toggleBrewing = this.toggleBrewing.bind(this);
  }

  // or For defining states, use class property
  state = {
    isOpen: true,
    brewing: false,
    currentColor: "#ff0000",
    isArrow: false,
  };

  // Event handlers in class components are methods of the class and must be bound to the specific instance of the class
  toggleBrewing = function () {
    this.setState({ brewing: !this.state.brewing });
  };

  // Event object is passed to the event handler function automatically
  changeColor(e) {
    this.setState({ currentColor: e.target.value });
  }

  // Arrow functions use lexical this binding -> automatically bound to the scope in which they’re created
  changeArrow = (e) => {
    this.setState({ isArrow: e.target.value });
  };

  render() {
    return (
      <>
        {/* Inline event handler (anonymous function) */}
        <button onClick={() => this.setState({ isOpen: !this.state.isOpen })}>
          {this.state.isOpen ? "Close the Door" : "Open the Door"}
        </button>
        The Coffee Maker is {this.state.brewing ? "on" : "off"}.<br />
        <button onClick={this.toggleBrewing}>toggle brewing state</button>
        {/* Inline event handler binding instead of constructor binding - it will re‑run every time the component renders -> not efficient */}
        <input onChange={this.changeColor.bind(this)} value={this.state.currentColor} />
      </>
    );
  }
}

function Search(props) {
  const [term, setTerm] = useState("");

  // Event handler as inner function
  const updateTerm = (searchTerm) => {
    setTerm(searchTerm);
  };

  return (
    <>
      <input
        type="text"
        value={term}
        onChange={(e) => {
          updateTerm(e.target.value);
        }}
      />
      <br />
      You're searching for: {term}
    </>
  );
}
```

## State Management

> State is an object containing a set of properties that may change over the lifetime of the component. It determines whether and when a component should re‑render.

- As a rule, if a piece of data changes over time in response to data coming in from an external source or user input, it is likely state:
  - If it’s passed from a parent component to a child component, it’s not state.
  - If it remains unchanged throughout its life, it’s not state.
  - If it can be computed based on other values, it’s not state.

- When the state of a component tree changes, so do the properties. The new data flows through the tree, causing specific leaves and branches to render to reflect the new content.

- A very important point to remember about the setState function is that `setState` is asynchronous, and changes to state that you make using `setState` may be batched for performance reasons.

- The reason that the asynchronous nature of `setState` is important is that if you try to access state immediately after setting it, you may get the old value rather than the new value that you expect.

- Each time a JS function runs, the variables inside it are initialized. Because functional components are merely JS functions, it’s not possible for them to have persistent local variables.

- React provides hooks to allow functional components to create and access data that persists from one invocation of a functional component to the next (aka “state”).

- To put it another way, props is similar to a function parameter, while state is similar to a local (private) variable defined inside the function. You can pass values from the state of a parent component to a child component (where they become part of the props object), but a component cannot modify the state of its children.

- Hooks are functions that let you “hook” into functionality of class components without writing a class. React has many built‑in hooks and even lets you write your own hooks. The hook that lets you persist data with functional components is `useState`.

### Managing State with `useState`

> The `useState` hook is a function that we can invoke to return an array. Its first value is the state variable we want to use. The second item in the array that’s returned by the useState hook is a function that can be used to change the state value.

- On the first render of a function component containing it, the useState hook creates a stateful value from the argument passed to it, along with the function for updating it. After the first render, useState returns its most recent value after updates are applied. Like class properties (such as this.state), values created with useState persist between renders.

- React keeps track of stateful values in a function component based on the order in which they appear in the code, which is how it can return the latest value for each stateful variable each time the function renders. This is why hooks can’t be used inside of conditional or looping code—doing so would cause the hooks in a function component to not always be called, or to not be called in the same order with each render, which would cause React to return unexpected values.

- To set the initial state of a stateful variable created using useState, pass the initial value into useState. The useState hook accepts a single argument, which can be any of JavaScript’s data types (or an expression that evaluates to a single value) or a function.

- If you don’t pass an argument into useState, the resulting stateful variable will be created with an initial value of undefined.

If the initial state is an expression, that expression will still run on each render, but the result will be ignored after the first render. For this reason, if your initial state is the result of an expensive calculation, pass a function that returns the initial value to useState, as shown here:

```jsx
const [mailingList, setMailingList] = useState(() => {
  const initialMailingList = loadMailingList(props);
  return initialMailingList;
});
```

- The function will only be run on the first render of the component. React calls this lazy initial state.

- In previous versions of React, before v16.8.0, the only way to add state to a component was to use a class component. This required not only a lot of syntax, but it also made it more difficult to reuse functionality across components. Hooks were designed to solve problems presented with class components by providing a solution to incorporate functionality into function components.

- `setState` in a class component merges objects, while the `setState` function returned by `useState` replaces the value of the stateful variable.

- The `setState` method takes an object or a function as its argument and uses this argument to schedule an update of the component’s state object.

- Updater function: `setState` function argument: `setState((state,props)=>{ return {};}` -> you should always use an updater function when the new state depends on the current state

```jsx
import { Component } from "react";

class CounterClass extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.increment = this.increment.bind(this);
  }

  increment() {
    // `setState` can be used inside any method in a class component except the constructor
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return <button onClick={this.increment}>{this.state.count}</button>;
  }
}
```

```jsx
import { useState } from "react";

function NewsFeed(props) {
  // The first time a function component renders, useState serves the same purpose as initializing the state object in the constructor or using a public field in a class component.
  const [date, setDate] = useState(new Date()); // If you pass no arg into useState -> state variable will be undefined
  // If you pass a function to the useState hook, the function will be invoked and its return value will be used as the initial state.

  // The first element of the array is a stateful variable. The second element is a setter function.
  const [headlines, setHeadlines] = useState([]);

  // After updating the stateful variable, the setter function causes a re-render of the component.
  return (
    <>
      <h1>Headlines for {date.toLocaleString()}</h1>
      ...
    </>
  );
}
```

- When React re-renders a function component, the function calls useState again, and useState returns a new variable with the latest state value. So, the setter function doesn’t actually modify the variable in the function at all—the function gets a new const each time it’s invoked.

```jsx
// passing value to the setter
const [guess, setGuess] = useState(""); // guess === ''
setGuess("7"); // guess === '7'
setGuess("3"); // guess === '3'

// passing function to the setter
const [score, setScore] = useState(0); // score === 0
setScore((prevScore) => prevScore + 1); // score === 1
```

- If the value that you pass into a setter function is the same as the current value of the state variable, the setter function will “bail out” without re-rendering the component’s children.

- State in function components is immutable. That is, you can’t change it; you can only replace it with a new state. If the new state of a function component depends on the previous state, this creates some interesting problems and coding patterns—especially when the stateful variable’s value is an object or array.

- If the new value depends on the previous value, you should use a function to access the previous state and return the new value: `setCounter((prevState)=>{return prevState+1});`

- If your stateful variable contains an object or array, you can replace the value by passing in a new object or array. But, if your new state depends on the old state, you’ll need to make a copy of the existing array or object, modify it, and then pass the copy of the array into the setter function.

- The copy you make of an object or array can’t be just any copy. It needs to be a shallow copy. One of the easiest ways to make a shallow copy, which is widely used in React, is by using the spread operator (...).

- Because React state is immutable and can only be changed using the setState function or the function returned by useState, if you want to change the value of an array or object inside the state, you need to make a new array or object rather than mutating the existing one.

### State Updates and Batching

- Calls to `setState` are Asynchronous When you call setState, it may not immediately update the state object. Instead, it actually just schedules, or enqueues, an update to the component’s state. The reason for this behavior is that it reduces the number of unnecessary component re-renders, which improves performance of the React app.

- For example, if a parent and child component both call `setState` in response to the same click event, this would cause two re-renders of the component if `setState` were to update state immediately. Because calls to `setState` are asynchronous, however, React will wait until both components have called setState before re-rendering.

```jsx
class CounterClass extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.testCount = 0;
    this.incrementTwice = this.incrementTwice.bind(this);
  }

  // Wrong way of using `setState`
  incrementTwice() {
    // The reason is that the second call to setState happens before state.count has been updated by the first call. It therefore uses the same value of state count that the first call used and the result is that both calls to setState change the value of state.count to the same number.
    this.setState({ count: this.state.count + 1 });
    this.testCount++;
    this.setState({ count: this.state.count + 1 });
    this.testCount++;
    console.log("Count should be: " + this.testCount);
  }

  // Correct way of using `setState`
  incrementTwice() {
    this.setState((current) => {
      return { count: current.count + 1 };
    });
    this.testCount++;
    this.setState((current) => {
      return { count: current.count + 1 };
    });
    this.testCount++;
    console.log("Count should be: " + this.testCount);
  }

  render() {
    return <button onClick={this.incrementTwice}>{this.state.count}</button>;
  }
}
```

### Derived State

### Lifting State Up

- To turn stateful components into stateless components, React developers use a technique called “lifting state up.” This means that, instead of a component controlling its own state, you can have a component at a higher level in the hierarchy of your user interface control the state. This state can then be passed down as props to the components that need it.

- Lifting state up gives you the benefit of having fewer components that can possibly cause your user interface to change, it makes your components more easily reusable, and it makes your app easier to test.

- To determine where to lift your state up to, think about where each piece of state in your application is needed, and then find a parent common to all of the components that use each piece of state.

### Sharing State Between Components

- It’s not a great idea to use state in every single component. Having state data distributed throughout too many of your components will make it harder to track down bugs and make changes within your application. This occurs because it’s hard to keep track of where the state values live within your component tree. It’s easier to understand your application’s state, or state for a specific feature, if you manage it from one location. There are several approaches to this methodology, and the first one we’ll analyze is storing state at the root of the component tree and passing it down to child components via props.

- Just as we passed data down a component tree via props, interactions can be passed back up the tree along with data via function properties.

### Context API

- It’s hard for many developers to maintain state in a single location at the root of a component tree for a complex application. Passing state down and up the tree through dozens of components is tedious and bug ridden.

- The UI elements that most of us work on are complex. The root of the tree is often very far from the leaves. This puts data the application depends on many layers away from the components that use the data. Every component must receive props that they only pass to their children. This will bloat our code and make our UI harder to scale.

- You can place data in React context by creating a context provider. A context provider is a React component you can wrap around your entire component tree or specific sections of your component tree.

- The context consumer is the React component that retrieves the data from context.

- Using context still allows to us store state data in a single location, but it doesn’t require us to pass that data through a bunch of components that don’t need it.

```jsx
import React, { createContext } from "react";
import colors from "./color-data";
import { render } from "react-dom";
import App from "./App";

// This object contains two components: Provider and Consumer (before useContext hook the child element would be wrapped with Context.Consumer to use the data)
export const ColorContext = createContext();

render(
  // Use provider to add your data to context
  <ColorContext.Provider value={{ colors }}>
    <App />
  </ColorContext.Provider>,
  document.getElementById("root"),
);
```

#### Subscribing to Global Data with `useContext`

> a hook to obtain values from context

- React Context provides a way to share global data between components without having to manually pass values as props. The useContext hook accepts a Context object as its argument and returns the most recent value of that object.

```jsx
import React, { useContext } from "react";
import { ColorContext } from "./";
import Color from "./Color";

export default function ColorList() {
  const { colors } = useContext(ColorContext);

  if (!colors.length) return <div>No Colors Listed. (Add a Color)</div>;

  return (
    <div className="color-list">
      {colors.map((color) => (
        <Color key={color.id} {...color} />
      ))}
    </div>
  );
}
```

- The context provider can place an object into context, but it can’t mutate the values in context on its own. It needs some help from a parent component. The trick is to create a stateful component (custom provider) that renders a context provider.

- When the state of the stateful component changes, it will rerender the context provider with new context data. Any of the context providers’ children will also be rerendered with the new context data.

```jsx
// Custom provider
import React, { createContext, useState, useContext } from "react";
import colorData from "./color-data.json";
import { v4 } from "uuid";

const ColorContext = createContext();

export default function ColorProvider({ children }) {
  const [colors, setColors] = useState(colorData);

  return (
    <ColorContext.Provider value={{ colors, setColors }}>
      {children}
    </ColorContext.Provider>
  );
}

// Custom hook
const ColorContext = createContext();

export const useColors = () => useContext(ColorContext);

// Wrap the whole app around the Provider
render(
  <ColorProvider>
    <App />
  </ColorProvider>,
  document.getElementById("root")
);

// Any app child can use the custom hook instead of context hook directly
export default function ColorList() {
  const { colors } = useColors();

  return ();
}
```

### Combining Logic and State with `useReducer`

> an alternative to `useState` that’s useful for complex state updates or situations where the new state depends on the previous state, takes an initial state and a reducer as its arguments

- `reducer`: pure function that takes the current state and an object called an action and returns the new state: `(state, action) => newState`

- The `useReducer` hook returns a value and a dispatch function. A dispatch function can be used in response to events, but instead of taking a value to set the stateful variable to, it takes an action object. An action object has a type and an optional payload.

- If the same input is provided to a function, the same output should be expected. This concept originates with `Array.reduce` in JS. reduce fundamentally does the same thing as a reducer: it takes in a function (to reduce all of the values into a single value) and an initial value and returns one value.

```jsx
import { useReducer } from "react";

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + action.payload };
    case "decrement":
      return { count: state.count - action.payload };
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      Count: {state.count}
      <button onClick={() => dispatch({ type: "decrement", payload: 4 })}>- 4</button>
      <button onClick={() => dispatch({ type: "increment", payload: 4 })}>+4</button>
    </>
  );
}
```

## Hooks

> Hooks contain reusable code logic that is separate from the component tree. They allow us to hook up functionality to our components. React ships with several built-in hooks we can use out of the box.

- Hooks are functions that are part of the React library which give you access to features of React that were previously only available by extending the React.Component class. These features include state and lifecycle, as well as refs and memoization. Hooks “hook into” React from functions.

- Hooks were introduced to solve several problems with the React library. The first is that React didn’t have a simple way to share reusable functionality between components. Prior to React Hooks, solutions such as higher-order components and render props were commonly used for sharing functionality. However, higher-order components tend to result in code and component trees that are difficult to read and overly complex. Code that renders multiple levels of components within components within components in order to provide reusable functionality to a deeply buried component is what is commonly known in the React world as “wrapper hell.”

- The most important thing to remember about Hooks is that they can cause the component they’re hooked into to rerender.

```jsx
// With hooks and function component
export default function StarRating({ totalStars = 5 }) {
  const [selectedStars, setSelectedStars] = useState(0);

  return (
    <>
      {createArray(totalStars).map((n, i) => (
        <Star
          key={i}
          selected={selectedStars > i}
          onSelect={() => setSelectedStars(i + 1)}
        />
      ))}
      <p>{selectedStars} of {totalStars} stars</p>
    </>
  );
}

// Withoug hooks and class component
import React, { Component } from "react";

export default class StarRating extends Component {
  static defaultProps = {
    totalStars: 5
  }

  constructor(props) {
    super(props);
    this.state = {
      starsSelected: 0
    };
    this.change = this.change.bind(this);
  }

  change(starsSelected) {
    this.setState({ starsSelected });
  }

  render() {
    const { totalStars } = this.props;
    const { starsSelected } = this.state;

    return (
      <div>
        {[...Array(totalStars)].map((n, i) => (
          <Star
            key={i}
            selected={i < starsSelected}
            onClick={() => this.change(i + 1)}
          />
        ))}
        <p>{starsSelected} of {totalStars} stars</p>
      </div>
    );
  }
}
```

### Rules of Hooks

1. Can only be used in function components.

2. Must be called at the top level of your function components not in the conditional statements, loops, or nested functions, but you can nest if statements, loops, and other conditionals within the hook.

3. It’s a good idea to break functionality out into multiple Hooks -> Since Hooks are invoked in order, it’s a good idea to keep them small

```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const [checked, toggle] = useState(false);

  useEffect(() => {
    ...
  }, [checked]);

  useEffect(() => {
    ...
  }, []);

  useEffect(() => {
    ...
  }, [count]);

  return ( ... )
}

// Once invoked, React saves the values of Hooks in an array so the values can be tracked
[count, checked, DependencyArray, DependencyArray, DependencyArray]
```

### Hooking into the Lifecycle with `useEffect`

> The useEffect hook accepts a function, which it will run after each render of the function component by default. The useEffect hook can be used to simulate the `componentDidMount()`, `componentDidUpdate()`, and `componentWillUnmount()` lifecycle methods in function components.

- The purpose of useEffect is to allow you to run imperative code that may have side effects inside a function component. These side effects are the types of things that aren’t otherwise allowed in function components, such as network requests, setting timers, and manipulating the DOM directly. The reason these types of operations aren’t otherwise possible in function components is that function components are essentially just the render method of a component. Side effects shouldn’t be done in the render method, even in class components, because the render method is likely to overwrite the results of any side effects. Instead, side effects should be performed after the render method has run and the DOM has been updated.

- This is why side effects are handled inside of lifecycle methods, such as constructor(), componentDidMount(), and componentDidUpdate() in class components.

- We use useEffect when a render needs to cause side effects. Think of a side effect as something that a function does that isn’t part of the return. Those things we want the component to do other than return UI are called effects.

- We understand that the render always comes before useEffect. The render happens first, then all effects run in order with full access to all of the values from the render.

- Every time we render, useEffect has access to the latest values from that render: props, state, refs, etc.

- Think of useEffect as being a function that happens after a render. When a render fires, we can access the current state values within our component and use them to do something else. Then, once we render again, the whole thing starts over. New values, new renders, new effects.

```jsx
function Checkbox {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    alert(`checked: ${checked.toString()}`);
  });

  return (
    <>
      <input
        type="checkbox"
        value={checked}
        onChange={() => setChecked(checked => !checked)}
      />
      {checked ? "checked" : "not checked"}
    </>
  );
};
```

- We don’t want every effect to be invoked on every render. We need to associate `useEffect` hooks with specific data changes. To solve this problem, we can incorporate the **dependency array**. The dependency array can be used to control when an effect is invoked:

```jsx
useEffect(() => {
  console.log(`typing "${val}"`);
}, [val]);
```

- An empty dependency array causes the effect to be invoked only once after the initial render (No dependencies means no changes):

```jsx
useEffect(() => {
  console.log("only once after initial render");
}, []);
```

- If you return a function from the effect, the function will be invoked when the component is removed from the tree (This means that you can use useEffect for setup and teardown):

```jsx
useEffect(() => {
  welcomeChime.play();
  return () => goodbyeChime.play();
}, []);
```

- If you use useEffect to set up subscriptions, set event listeners, or create timers, you run the risk of introducing memory leaks into your React application. In class components, the componentWillUnmount() lifecycle method is used for cleaning up and avoiding memory leaks.

- To clean up after effects in function components you can return a function from the function passed into useEffect. This function will run before the component is removed from the user interface. In addition, it will also run before every update of the component.

- Although it may seem inefficient for the cleanup function to run before every update of a component, if you think about how function components work, you’ll understand why this is necessary. Since JS functions aren’t persistent, effects will run every time a component renders. If you’re creating a subscription to a data source, or a timer, this means that a new timer or subscription will be created each time the component renders. If it renders multiple times and there’s nothing cleaning up the multiple timers or subscriptions, you’ll have a memory leak.

- Passing an empty array as the second argument of useEffect causes it to simulate the behavior of the componentDidMount() lifecycle method, and makes it a good place to put fetch requests for data that won’t change during the life of the component, for example. The empty dependency array works because the dependency array’s job is to say, “run the function when one of these values has changed.” If there are no values in the dependency array, the effect only runs when it’s first created.

- Because `useEffect` is asynchronous and runs after the component has rendered, it’s the ideal place to perform asynchronous tasks such as fetching data.

- Like conditional logic, you need to nest asynchronous behavior inside of a hook. `useEffect` takes a function as the first argument, not a promise. So you can’t use an async function as the first argument: useEffect(async () => {}). You can, however, create an async function inside of the nested function like this:

```jsx
useEffect(() => {
  const fn = async () => {
    await SomePromise();
  };
  fn();
});
```

#### Side Effects

- In computer science, a side effect is a result of an impure function. If you recall, a pure function is one whose return value is always the same when given the same arguments, and that doesn’t do anything that lasts past the running of the function except return a value. Anything that a function does that has an effect outside of the function, other than producing a return value, is a side effect.

- Side effects in a browser-based application can include:
  - Modifying global variables.
  - Making a network request.
  - Changing the DOM.
  - Writing to a database or a file.
  - Modifying an argument.

### Updating the DOM Synchronously with `useLayoutEffect`

- `useLayoutEffect` is called at a specific moment in the render cycle. The series of events is as follows:
  1. Render
  2. useLayoutEffect is called
  3. Browser paint: the time when the component’s elements are actually added to the DOM
  4. useEffect is called

- `useLayoutEffect` is invoked after the render but before the browser paints the change. In most circumstances, useEffect is the right tool for the job, but if your effect is essential to the browser paint (the appearance or placement of the UI elements on the screen), you may want to use `useLayoutEffect`.

- The useLayoutEffect hook is identical to useEffect in every way, except in when and how it executes. Whereas useEffect runs its functions asynchronously (that is, without blocking anything else) after the component appears in the browser, useLayoutEffect runs its function before the DOM is painted to the browser, and it runs synchronously.

- The useLayoutEffect hook can be used in cases where an effect results in changes to the DOM and where the useEffect hook may cause flicker or inconsistent display of the results.

```jsx
function useWindowSize {
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  const resize = () => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  };

  useLayoutEffect(() => {
    window.addEventListener("resize", resize);
    resize();
    return () => window.removeEventListener("resize", resize);
  }, []);

  return [width, height];
};

function useMousePosition {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  const setPosition = ({ x, y }) => {
    setX(x);
    setY(y);
  };

  useLayoutEffect(() => {
    window.addEventListener("mousemove", setPosition);
    return () => window.removeEventListener("mousemove", setPosition);
  }, []);

  return [x, y];
};
```

### Accessing Children Imperatively with `useRef`

> A ref is reference to a child component that allows you to modify a child component or DOM node from the parent component, rather than by using the standard method of modifying children only by passing props into them.

- The `useRef` hook returns a ref object with a mutable property named current. One use for a ref object is to imperatively access the DOM. When a DOM node that a ref is attached to changes, the ref object’s current property is updated. Changes to a ref do not cause the component to re-render.

- The official documentation for React even says that you should avoid using them, except in particular situations.

- When you create a `ref` to a DOM element, current contains the properties of the DOM node (meaning what’s rendered in the browser).

- When you create a `ref` to a custom React element, current receives the mounted instance of the component.

- Refs can only be passed to class components and DOM elements. Although they can be created inside function components, refs can’t be passed to function components. The reason why you can’t create a ref to a function component is that functions don’t have an instance.

- With access to the properties and methods of the child, the parent component can pretty much do whatever it wants with it.

```jsx
// ref in class component
import React, { Component, useRef } from "react";

class TextReader extends Component {
  constructor(props) {
    super(props);
    this.textView = React.createRef();
  }

  componentDidMount() {
    // the textarea containing the text will have focus when it mounts so that the user can scroll through it using arrow keys without having to click on it first
    this.textView.current.focus();
  }

  render() {
    return <textarea ref={this.textView}>{this.props.bookText}</textarea>;
  }
}

// ref in function component
function TextReader(props) {
  const textView = useRef(null);

  return <textarea ref={textView} value={props.bookText} />;
}
```

- A callback ref doesn’t use the createRef function or the useRef hook. Instead, it’s a function that you pass into the ref attribute, which receives the React component instance or the HTML DOM element as its argument -> useful when the child you’re attaching the ref to is dynamic -> The function you pass into the ref attribute will be called (with the instance or element passed into it) when the component mounts, and then it will be called again with null when the component unmounts.

```jsx
class TextReaderCallback extends Component {
  constructor(props) {
    super(props);
    this.textView = null;
    this.setTextViewRef = (element) => {
      this.textView = element;
    };
    this.focusTextView = () => {
      // Allows you to avoid calling the focus method on the ref if the child element is unmounted
      if (this.textView) this.textView.focus();
    };
  }
  componentDidMount() {
    this.focusTextView();
  }
  render() {
    return <textarea ref={this.setTextViewRef} value={this.props.bookText} />;
  }
}
```

- When it’s time to build a form component in React, there are several patterns available to you. One of these patterns involves accessing the DOM node directly using a React feature called refs. In React, a ref is an object that stores values for the lifetime of a component. There are several use cases that involve using refs. In this section, we’ll look at how we can access a DOM node directly with a ref. React provides us with a `useRef` hook that we can use to create a ref.

```jsx
import React, { useRef } from "react";

// uncontrolled component -> it uses the DOM to save the form values
export default function AddColorForm({ onNewColor = (f) => f }) {
  const txtTitle = useRef(); // reference the text input
  const hexColor = useRef();

  const submit = (e) => {
    // Submitting HTML forms, by default, sends a POST request to the current URL with the values of the form elements stored in the body, this prevents it. HTML buttons have a default action, which is to submit a form and reload the page.
    e.preventDefault();

    // Setting `ref` property creates a current field on the ref object that references the DOM element directly, provides you access to the DOM element and its value
    const title = txtTitle.current.value;
    const color = hexColor.current.value;

    onNewColor(title, color);

    // ءutating the value attribute of DOM nodes directly by setting them equal to "" empty strings -> imperative code
    txtTitle.current.value = "";
    hexColor.current.value = "";
  };

  return (
    <form onSubmit={submit}>
      {/* set the values for ref directly in JSX using the `ref` property */}
      <input ref={txtTitle} type="text" placeholder="color title..." required />
      <input ref={hexColor} type="color" required />
      <button>ADD</button>
    </form>
  );
}

// controlled component -> from values are managed by React and not the DOM, no refs, no imperative code
export default function AddColorForm({ onNewColor = f => f }) {
  // use state instead of red
  const [title, setTitle] = useState("");
  const [color, setColor] = useState("#000000");

  const submit = e => {
    e.preventDefault();
    onNewColor(title, color);
    setTitle("");
    setColor("");
  };

  return (
    <form onSubmit={submit}>
      <input
        {/* The only way to change the value at this point would be to change the state variable every time the user types a new character in the input element. */}
        value={title}
        {/* `event.target` is a reference to the DOM element */}
        onChange={event => setTitle(event.target.value)}
        type="text"
        placeholder="color title..."
        required
      />
      <input
        value={color}
        onChange={event => setColor(event.target.value)}
        type="color"
        required
      />
      <button>ADD</button>
    </form>
  );
}
```

- Because they allow you to directly manipulate React components and DOM elements from parent components, refs are a powerful tool. Certain important tasks in a web application are perfect jobs for refs. These include:
  - Managing focus
  - Automatically selecting text within a child element
  - Controlling media playback
  - Setting scroll position on a child element
  - Triggering imperative animations
  - Integrating with third-party libraries (such as jQuery)

- In theory, you could use refs to bypass all the features of React and just change the contents of elements, call methods of components, change element styles, and anything else you need to do in your application in an imperative way. But, this would defeat the purpose of using React. As a rule, if there’s a way to do something by passing props to children (what we call the “React Way”) that’s what you should do. Breaking out of the fundamental pattern that makes React work so well will make your app more complicated, harder to debug, and likely less performant.

- Use `ref` for:
  - Setting Scroll Position
  - Controlling Media Playback: HTML’s audio and video elements can be controlled using several DOM methods, including play, pause, and load. You can attach refs to media elements to use these methods.
  - Managing Focus

### Caching Computed Values with `useMemo`

- `useMemo` invokes a function to calculate a memoized value. In computer science in general, memoization is a technique that’s used to improve performance. In a memoized function, the result of a function call is saved and cached. Then, when the function is called again with the same inputs, the cached value is returned. In React, useMemo allows us to compare the cached value against itself to see if it has actually changed.

- Two reason to use useMemo:
  - To solve problems with unnecessary renders: using an object or array in a dependency array will result in the function running on every render of the function component because two object/array with the same values are not equal to each other (different references).
  - To solve performance problems related to computationally expensive calculations.

- When we don’t include the dependency array with `useMemo`, it function is calculated with every render.

```jsx
import { useEffect, useMemo } from "react";

function WordCount({ children = "" }) {
  useAnyKeyToRender();

  // Because a new array is declared with each render, JS assumes that words has changed, thus invoking the “fresh render” effect every time -> define words array outside of the function (not always possible) or use `useMemo` hook
  const words = children.split(" ");

  // If children changes -> a new value will be calculated for words
  const words = useMemo(() => children.split(" "), [children]);

  useEffect(() => {
    console.log("fresh render");
  }, [words]);

  return (
    <>
      <p>{children}</p>
      <p>
        <strong>{words.length} - words</strong>
      </p>
    </>
  );
}

function App() {
  return <WordCount>You are not going to believe this but...</WordCount>;
}
```

### Memoized Callbacks with `useCallback`

- Functions that you define in components are normally re-created with each render. Sometimes you should (for performance reasons) return a memoized version of a function to keep it available between renderings. This is where `useCallback` comes in.

- `useCallback` can be used like `useMemo`, but it memoizes functions instead of values.

```jsx
// this memoizes the function value for fn. just like array, functions are declared in every render
const fn = useCallback(() => {
  console.log("hello");
  console.log("world");
}, []);

useEffect(() => {
  console.log("fresh render");
  fn();
}, [fn]);

import { useEffect, useState, useRef, useCallback } from "react";

function CallMe(props) {
  const [phoneNumber, setPhoneNumber] = useState();
  const [currentNumber, setCurrentNumber] = useState();

  const phoneInputRef = useRef();

  const handleClick = (e) => {
    setPhoneNumber(currentNumber);
  };

  const placeCall = useCallback(() => {
    if (phoneNumber) {
      console.log(`dialing ${phoneNumber}`);
    }
  }, [phoneNumber]);

  // Because callback functions are re-created on each render, the effect will still call its internal function each time the component renders if you don't use `useCallback`
  useEffect(() => {
    placeCall(phoneNumber);
  }, [phoneNumber, placeCall]);

  return (
    <>
      <label>Enter the number to call:</label>
      <input
        type="phone"
        ref={phoneInputRef}
        onChange={() => {
          setCurrentNumber(phoneInputRef.current.value);
        }}
      />
      <button onClick={handleClick}>Place Call</button>
      <h1>{currentNumber}</h1>
    </>
  );
}
```

> useCallback(fn, deps) is equivalent to useMemo(() => fn, deps)

### Customizing Exposed Values with `useImperativeHandle`

> lets you create a “handle” or custom name for a value exposed to a parent component using a ref. This is useful when using React.forwardRef to forward a ref attribute from one component to its child

```jsx
import { useState, useRef, useImperativeHandle, forwardRef } from "react";

// The ref attribute passed into the CountingBox component will be forwarded and attached to the `<textarea>`
const CountingBox = forwardRef((props, ref) => {
  const [text, setText] = useState("");

  // used to make a new property of the ref.current object (called count in this case) available to the parent component
  useImperativeHandle(ref, () => {
    return { count: text.split(" ").length };
  }, [text]);

  return (
    <>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
    </>
  );
});

function TextEdit(props) {
  const countingBoxRef = useRef();
  const [wordCount, setWordCount] = useState(0);

  const handleClick = (count) => {
    setWordCount(count);
  };

  return (
    <>
      <CountingBox ref={countingBoxRef} />
      <br />
      <button onClick={() => handleClick(countingBoxRef.current.count)}>count words</button>
      <br />
      current count: {wordCount}
      <br />
    </>
  );
}
```

- In most cases, anything you want to do using `useImperativeHandle` can be better done by passing props from parent components to child components.

### Custom Hooks

> Functions that make use of the built-in hooks to encapsulate reusable functionality, To write a custom hook, write a function that uses at least one built-in hook and export a value from the function.

```jsx
import { useState } from "react";

export const useInput = (initialValue) => {
  const [value, setValue] = useState(initialValue);

  return [{ value, onChange: (e) => setValue(e.target.value) }, () => setValue(initialValue)];
};
```

### Labling Custom Hooks With `useDebugValue`

- When you use a custom hook, it shows up in the React Developer Tools as a hook when you inspect a component. It can be helpful for debugging in some cases to output a value from a custom hook.

- The useDebugValue hook lets you export a value from a custom hook that will be visible next to the name of the hook in the React Developer Tools component inspector. This value can be anything you want.

- The `useDebugValue` hook can also optionally accept a formatting function as its second parameter. This function receives the debug value and can be used for doing conversions or other formatting to the debug value. The function only runs when the hook is actually being inspected.

```jsx
import { useEffect, useState, useDebugValue } from "react";

function useZipLookup(zipcode) {
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  useDebugValue(zipcode);

  const API_URL = "https://api.zip-codes.com/ZipCodesAPI.svc/1.0/QuickGetZipCodeDetails/";
  const API_KEY = "DEMOAPIKEY";

  useEffect(() => {
    if (zipcode) {
      const loadAddressData = async () => {
        const response = await fetch(`${API_URL}${zipcode}?key=${API_KEY}`);
        const data = await response.json();
        setCity(data.City);
        setState(data.State);
      };
      loadAddressData();
    }
  }, [zipcode]);

  return [city, state];
}
```

![Viewing a Custom Hook’s debug value](../../assets/notes/react/viewing-a-custom-hook-debug-value.png "Viewing a Custom Hook’s debug value")

## Forms and User Input

- Because of one-way data flow, using forms and inputs in React is somewhat different from using them in native HTML or in other frameworks and libraries. Controlled inputs give your application complete access to user input and maintain the fundamental React pattern of data flowing down and events flowing up.

### Handling Form Inputs

- React calls a form input that can be directly manipulated by the user an **uncontrolled** input, and one that can only be changed through changes to the state object a **controlled** input.

- Unless your goal is to create an input that can’t be edited, a controlled input must also have an event listener attribute and an event handler function.

```jsx
function SignUp(props) {
  return (
    <form>
      {/* Uncontrolled input -> no value attribute */}
      <input type="text" name="emailAddress" />
      <button>Sign up for our newsletter</button>
    </form>
  );
}

function SignUp(props) {
  const [emailAddress, setEmailAddress] = useState("");

  const handleChange = (e) => {
    // typing into the input updates the value of the emailAddress state variable
    setEmailAddress(e.target.value);
  };

  return (
    <>
      <form>
        <label>
          Enter your email address:
          {/* Controlled input -> value attribute -> React controls the input */}
          {/* The input's internal state doesn’t change when you type into it -> but it fires a change event with every keystroke */}
          <input value={emailAddress} onChange={handleChange} type="text" />
        </label>
      </form>
      <p>Your email address: {emailAddress}</p>
    </>
  );
}
```

- In cases where you don’t need to track the user’s input as they’re typing and you don’t need to store the input in state, it may be a better choice to use uncontrolled inputs and simply attach an event listener to the form itself to run a function when the form is submitted.

```jsx
function BlogComment(props) {
  const [comments, setComments] = useState([]);
  // To get values from uncontrolled inputs, you can use a technique called a ref. The ref creates a reference to the underlying DOM node, which allows React to access its properties directly.
  const textAreaRef = useRef(null);

  const recordComment = (e) => {
    e.preventDefault();
    setComments([...comments, textAreaRef.current.value]);
  };

  const commentList = comments.map((comment, index) => {
    return <p key={index}>{comment}</p>;
  });

  return (
    <>
      <form onSubmit={recordComment}>
        <p>Enter your comment:</p>
        <textarea ref={textAreaRef}></textarea>
        <br />
        <button>Submit Comment</button>
        <p>All Comments:</p>
        {commentList}
      </form>
    </>
  );
}
```

- Input types to use: `button`, `checkbox`, `color`, `date`, `datetime-local`, `email`, `file`, `hidden`, `image`, `month`, `number`, `password`, `radio`, `range`, `reset`, `search`, `submit`, `tel`, `text`, `time`, `url`, `week`

- The `file` input, which allows you to choose a file from your computer to upload to the browser, is a read-only input. In React, an input with the type of file is always uncontrolled.

- When you submit a form in a browser window, the default action that the browser will take is to reload the current page, passing the values from the form as a querystring appended to the URL. You can change the default action of the form element by using the action and method attributes of the form element. The action attribute changes the URL that the form will submit to, and the method attribute changes the HTTP method used to submit the form (either using HTTP GET or HTTP POST).

- In user interfaces written using JavaScript, you don’t want the form element to submit data to a URL at all. Instead, the form data should be handled by JavaScript. The reason for this is that default action of a form reloads the form or loads a different URL, which has the effect of reloading the underlying JavaScript library and erasing the state of the user interface.

- Any time you write an event handler to respond to a submit event, you must include a call to `preventDefault`.

### Form Validation

### Requesting Data

- Fetching data from within a component requires us to orchestrate the `useState`
  and `useEffect`. `useState` is used to store the response and `useEffect` is used to make the fetch request.

```jsx
import { useState, useEffect } from "react";

const loadJSON = (key) => key && JSON.parse(localStorage.getItem(key));
const saveJSON = (key, data) => localStorage.setItem(key, JSON.stringify(data));

function GitHubUser({ login }) {
  const [data, setData] = useState(loadJSON(`user:${login}`));
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);

  // save the data to the browser
  useEffect(() => {
    if (!data) return;
    if (data.login === login) return;

    const { name, avatar_url, location } = data;

    saveJSON(`user:${login}`, {
      name,
      login,
      avatar_url,
      location,
    });
  }, [data]);

  // request more data from GitHub
  useEffect(() => {
    if (!login) return;
    if (data && data.login === login) return;

    setLoading(true);
    fetch(`https://api.github.com/users/${login}`)
      .then((response) => response.json())
      .then(setData)
      .then(() => setLoading(false))
      .catch(setError);
  }, [login]);

  if (loading) return <h1>loading...</h1>;
  if (error) return <pre>{JSON.stringify(error, null, 2)}</pre>;
  if (!data) return null;

  return (
    <div className="githubUser">
      <img src={data.avatar_url} alt={data.login} style={{ width: 200 }} />
      <div>
        <h1>{data.login}</h1>
        {data.name && <p>{data.name}</p>}
        {data.location && <p>{data.location}</p>}
      </div>
    </div>
  );
}

export default function App() {
  return <GitHubUser login="moonhighway" />;
}
```

- We can save data locally to the browser using the Web Storage API. Data can be saved by either using the `window.localStorage` or `window.sessionStorage` objects. The `sessionStorage` API only saves data for the user’s session. Closing the tabs or restarting the browser will clear any data saved to `sessionStorage`. On the other hand, `localStorage` will save data indefinitely until you remove it.

- Loading data from web storage, saving data to web storage, stringifying data, and parsing JSON strings are all synchronous tasks. Both the loadJSON and saveJSON functions are synchronous. So be careful—calling these functions too often with too much data can lead to performance issues. It’s typically a good idea to throttle or debounce these functions for the sake of performance.

### Managing Form State

- Form elements in HTML are unique in that they maintain their own internal state. When you type into a text input or check a checkbox or select something from a dropdown menu, it changes the internal state of the element.

- For example, in an HTML `input` element, this state is kept in the `value` attribute and in a `checkbox` element, the state is kept in a Boolean attribute named `checked`.

- It’s possible in HTML for the internal state of a form element to be set either by a person interacting with the form (typing into it) or by changing the value of the attribute that determines the state -> two-way data flow

## Styling

- React’s built-in DOM elements have a style attribute that accepts a `style` object as its value. When you pass DOM style properties into this attribute, those properties will be applied to the resulting HTML element.

```jsx
function WarningMessage(props) {
  return (
    <p style={{ color: "red", padding: "6px", backgroundColor: "#000000" }}>
      {props.warningMessage}
    </p>
  );
}
```

```css
/* CSS rule-set */
.headingStyle {
  background-color: #999999;
  color: #eee;
  border: 1px solid black;
  border-radius: 4px;
  width: 50%;
}
```

```jsx
// JS style object
const headingStyle = {
  backgroundColor: "#999999",
  color: "#eee",
  border: "1px solid black",
  borderRadius: "4px",
  width: "50%",
};
```

### CSS MODULES

- CSS Modules give you some of the benefits of using JS style objects while using standard CSS stylesheets. Specifically, CSS Modules solve the problem of name conflicts and scoping in CSS. CSS modules can be written like normal CSS files, and then imported into your components as if they were JS. In fact, what happens during the compilation of your components is that CSS modules are converted into JS objects.

```css
/* filenames must end with .module.css */
/* my-component.module.css */
.bigText {
  font-size: 4em;
}

.redText {
  color: #ff0000;
}

/* Prefix the name of the class with :global to create a global rule */
/* header1 class will be available to all of your components */
:global .header1 {
  font-size: 2rem;
  font-weight: bold;
}

.bodyText {
  font-size: 12px;
  font-family: Georgia serif;
  color: #333;
  text-indent: 25px;
}

/* Use class composition to extend a rule */
.firstParagraph {
  composes: bodyText;
  text-indent: 0px;
}

/* Basing a new class on an external style */
.checkoutButton {
  composes: button from "./buttons";
  background-color: #4caf50;
  font-size: 32px;
}
```

- When your component is compiled, the classes in the CSS module will be rewritten using a format called ICSS, which stands for Interoperable CSS.

```jsx
import styles from "./my-component.module.css";

function DisplayMessage(props) {
  return <p className={styles.redText}>This text is red.</p>;
}
```

- **CSS-in-JS** refers to a pattern of composing styles using JavaScript. Several third-party libraries exist for implementing CSS-in-JS. Perhaps the most popular and commonly used is Styled Components. Styled Components uses tagged template literals to let you write new components using CSS.

- Styled Components creates a styled component that you can wrap around the elements you want to style. The result is that your JSX code is free from style objects, class names, and style attributes, because all the styling is done with reusable styled elements. Styled Components is a declarative way of styling React components, as we say.

```jsx
import styled from "styled-components";

const Heading = styled.h1`
  width: 50%;
  margin: 0 auto;
  font-size: 2.2em;
  color: #333300;
`;

const ExampleComponent = () => {
  return <Heading>Example Heading</Heading>;
};
```

## Routing

## React Rendering

> The end result of the mounting and updating stages of the lifecycle is a single rendered `root` component. Once React’s work has been done and the tree of components has been created, it’s the job of `ReactDOM` to render the component in the broswer.

- ReactDOM is responsible for converting a React component into HTML and inserting it into the DOM and then managing updates to the DOM.

- ReactDOM includes several methods that you can use to interact with the DOM, but the one that’s absolutely necessary for every React application designed for the browser to use is `ReactDOM.render`.

- The beauty of `ReactDOM.render` is that it performs an incredible number of calculations and DOM manipulations, controls the timing of DOM updates, manages the virtual DOM, and more—but as far as you, the programmer, are concerned, it’s a black box. All you need to do is feed it a valid React component and a DOM node where you want that component to be rendered and `ReactDOM.render` takes it from there.

- **node**: React calls anything that can be rendered in a component (number, string, element, or an array of renderable data) -> If one of your components does try to render a prop that isn’t a node, it will cause your program to crash and display an error in the browser as well as in the console.

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

### Virtual DOM

- After the root component has been mounted, the job of ReactDOM.render is to monitor changes to the rendered element coming in from React and figure out the most efficient way to update the browser DOM to match the newly rendered application through a process called reconciliation.

- As a programmer, you can think of rendering a React UI as a continual process of replacing a previous tree of elements with a new one: and this is in fact what React is doing. But, once a new tree of elements gets to ReactDOM.render’s reconciliation process, it looks for the minimal set of changes and just makes those.

- This process of rendering the new UI in memory and then comparing it with the previous UI and figuring out the minimal set of changes that can be applied to the browser DOM to make the previous state match the new one is what we call the Virtual DOM.

- One important thing to know about how reconciliation works is that updates to the browser DOM won’t always happen in the same order as when they were rendered in the Virtual DOM. This is because ReactDOM.render may batch changes if it creates more efficiency.

### Other Rendering Engines

#### React Native

- React Native converts React elements into native mobile applications. React Native has a set of built‑in elements that, when rendered, result in the creation of commonly used native app components such as View, Text, ScrollView, and Image.

- After React renders a tree of React Native elements, the React Native rendering engine compiles these elements into platform‑specific code for different mobile operating systems (such as Android or iOS)

- After you write your React Native code, it needs to be compiled to generate platform‑ specific code that you can deploy on mobile devices or to app stores. You can compile React Native components using a Node.js program called Expo CLI or by using the React Native CLI.

#### ReactDOMServer

- ReactDOMServer renders React components and returns an HTML string. It can be used on a web server to generate the initial HTML for a React application, which can then be served to web browsers to speed up the initial loading of the user interface.

- Once the initial HTML for the application is rendered on the server and served to a web browser, the regular ReactDOM renderer takes over and handles updates. This technique is referred to as “Isomorphic React” or “Universal React.”

#### React Konsul

- React Konsul renders React components to the browser console. It includes a handful of built‑in components, including container, text, image, button, and group, that allow developers to create interactive views inside the JavaScript console of a browser.

- The use cases for React Konsul are rather limited, but it can render images, interactive buttons, and styled text instead of the simple plain text console log messages that JavaScript outputs by default.

#### react-pdf

- With react‑pdf, you can use React components to render PDF files. The built‑in components for assembling PDFs include Document, Page, View, and Text. Once you’ve composed your PDF document using these components, you can render them in the browser using ReactDOM.render, or you can save them as PDF documents using ReactPDF.render.

### Reconciliation

### Rendering and Re-rendering

### State Preservation

### Strict Mode

- **React.StrictMode**: a component that you can wrap around your components to activate additional checks of your code and produce warning messages that can be helpful during development.

```jsx
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

### Concurrent Rendering

### Suspense and Lazy Loading

## Performance Optimization

- React is designed to be fast. It’s designed to have components render a lot. The process of optimizing for performance began when you decided to use React in the first place. It’s fast. Any further refactoring should be a last step.

- There are trade-offs to refactoring. Using useCallback and useMemo everywhere because it seems like a good idea might actually make your app less performant. You’re adding more lines of code and developer hours to your application. When you refactor for performance, it’s important to have a goal. Perhaps you want to stop the screen from freezing or flickering. Maybe you know there are some costly functions that are slowing the speed of your app unreasonably.

### Preventing Unnecessary Re-renders

- Improving performance includes preventing unnecessary renders and reducing the time a render takes to propagate. React comes with tools to help us prevent unnecessary renders: `memo`, `useMemo`, and `useCallback`.

- We don’t want to rerender a pure component if the properties haven’t changed. The memo function can be used to create a component that will only render when its properties change.

```jsx
import { useState, memo } from "react";

const Cat = ({ name }) => {
  console.log(`rendering ${name}`);
  return <p>{name}</p>;
};

const PureCat = memo(Cat);
```

- The memo function will allow us to define more specific rules around when this component should rerender:

```jsx
const RenderCatOnce = memo(Cat, () => true);
const AlwaysRenderCat = memo(Cat, () => false);
```

- The second argument sent to the memo function is a predicate. A predicate is a function that only returns true or false. This function decides whether to rerender the component or not.

```jsx
const PureCat = memo(
  Cat,
  // When it returns false -> rerendered
  (prevProps, nextProps) => prevProps.name === nextProps.name,
);
```

### React.memo

- **Pure component**: a component that only accepts props and returns JSX, without modifying state or affecting anything outside of itself

- Pure components are opportunities to improve the performance of your React user interface. Because their output only depends on props passed to them, a simple comparison of the previous props and the new props will tell you whether the component will change when re‑rendered.

- The memo function is a new solution to a common problem. In previous versions of React, there was a method called `shouldComponentUpdate`. If present in the component, it was used to let React know under which circumstances the component should update. `shouldComponentUpdate` described which props or state would need to change for the component to rerender.

```jsx
import React from "react";

class PureComponentExample extends React.PureComponent {
  render() {
    return <div>foo</div>;
  }
}

export default PureComponentExample;
```

- PureComponent is the same as React.memo, but PureComponent is only for class components; React.memo is only for function components.

- Function components can also be pure components, but because they can’t use lifecycle methods or extend `React.PureComponent`, they use `React.memo()` - it performs a comparison of the previous and next props and skip rendering if they’re the same.

- Its name refers to memoization, which is the caching of the results of a function and using the cached result if the function has the same input as when the cache was created.

```jsx
function ExampleComponent(props) {
  return (
    <p>Hi, {props.firstName}. This component returns the same thing when given the same props.</p>
  );
}

export default React.memo(ExampleComponent);
```

### Code Splitting

### Lazy Loading

### Profiling React Applications

## Advanced React

### Portals

### Error Boundaries

### Refs and forwardRef

### useTransition

### useDeferredValue

### useSyncExternalStore

### Server Components

## Testing

### Component Testing

### Unit Testing with Vitest

### React Testing Library

### Mocking Dependencies

### Integration Testing

## Tools

### [React DevTools](https://github.com/facebook/react-devtools)

> Use React DevTools for inspecting the component tree, props, states, and hooks details in the `Components` tab of React DevTools

- View which sites are currently using React in production

- Although all of the custom components that make up what’s currently on the screen are showing, the built‑ in HTML components (which React DevTools refers to as “host components”) are hidden.

#### Inspecting

- In addition to finding components using the Search input box, you can also select components just by clicking on them in the tree view, or by using the Select tool (left side of the search box).

- The right side of the Components window in React DevTools displays information about the currently selected component, including its state and props data, hooks used by the component, the ancestors of the component, and the location of the component’s source code.

- The hooks, state, and props data in this pane can all be edited. Follow these steps to see how editing component data in React DevTools can be helpful for quickly testing React applications in the browser.

- React DevTools can also show you where performance issues exist in your code.

- In DevTools, what you’re changing is your web browser’s in-­memory representation of the web page. If you refresh the page, it will be re-­downloaded and will appear as it did when you first loaded it.

- The production version of React uses minified component names, and most of the debugging functionality is removed in order to increase performance and decrease the size of the download required for the browser to run React.

- The React components you can inspect through the React Developer Tools eventually produce the DOM nodes (which represent HTML and styles) that you can browse using the browser’s element inspector.

- The Profiler gives you information about the performance of your React application. Profiling is disabled in the production version of React, so this tab won’t do much when you view a public web page that uses React.

- npx is a package runner (part of npm), combination of npm install and npm start, If the package is already installed globally on your computer when you issue a command to run it with npx, the already installed package will be run. If it’s not installed, running it with npx will cause it to be downloaded, temporarily installed locally, and run.

- Look at the icons in the upper‑right corner of the component data window. Hovering over each one of these will give you a description of its purpose. As of this writing, there are four icons, which provide the following functionality:

➤➤ Suspend the selected component. Suspense is a new feature in React which allows you to wrap a component in a Suspense element to tell that component to wait for some code to be loaded. If a highlighted component is wrapped in the Suspense element, this button in DevTools will cause a component to go into this waiting (suspended) state.

➤➤ Inspect the matching DOM element. Clicking this button will open the Chrome DevTools element inspector window and highlight the HTML generated by the selected component.

➤➤ Log this component data to the console. This option will cause the data in the component data inspection window to be output to the JavaScript console. After clicking this button, switch to the Console in Chrome DevTools and you’ll see the data for the selected component under a link titled [Click to expand], as shown in Figure 5‑13.

➤➤ View source for this element. This option will take you to the JavaScript source file that creates the element, such as the function or class that defines the component.

#### Profiling

The React DevTools Profiler tab gives you information about the performance of a React application. To use it, start by recording or importing a usage session that you wish to analyze.

1. Click the Start Profiling icon in the upper‑ left corner of the Profiler, which will turn into a red Stop Profiling icon to indicate that recording is in progress.

2. Interact with the application in the browser window. Click buttons, fill out and submit any forms, and so forth.

3. Click the red Stop Profiling icon.
   Once you’ve recorded some Profiler data, you can switch to the Flamegraph tab to see how your components render.

For each time you did something while profiling the app that caused a state change (and therefore a re‑rendering of the UI), there will be a separate Flamegraph chart.
You can navigate through each rendering by clicking items in the bar graph in the upper right of the Flamegraph window or by clicking the arrows to the left and right of the bar graph.
The Ranked chart shows each of the components that rendered during your profiling, in order of how long they took to render.

### Linter

- Static-analysis tool that examines JS/TS code and reports possible problems, bad practices, and inconsistent coding styles before you run the application.

- A linter can detect:
  - Unused variables or imports
  - Incorrect or suspicious code patterns
  - Inconsistent quotes, semicolons, spacing, and naming
  - Forbidden or deprecated syntax
  - React and React Native mistakes
  - Some possible bugs and security issues
  - Project-specific coding conventions

## Naming convention

| Type                        | Convention       | Examples                    |
| --------------------------- | ---------------- | --------------------------- |
| Components                  | PascalCase       | Navbar, UserCard, LoginForm |
| Files (components)          | PascalCase       | ProductList.tsx             |
| Props/Variables             | camelCase        | userName, isActive          |
| Functions                   | camelCase        | handleSubmit, formatDate    |
| Custom Hooks                | use + camelCase  | useAuth, useFetchData       |
| Constants                   | UPPER_SNAKE_CASE | API_URL, MAX_RETRIES        |
| Folders/non-component files | kebab-case       | auth-forms/, ui-components/ |

## Interesting To Know About React

- Created by Facebook in 2011 for use on Facebook’s newsfeed and on Instagram

- Released in 2013 as [open source software](https://github.com/react/react)

- React Native in 2015, UI lib for mobile apps

| React | Angular | Vue |
| ----- | ------- | --- |

all open-source
vue is easiest to learn, framework
react bare-bones approach
angular framework, created by google, TS necessary
vue is between has its state management, routing and managing css
