---
title: "Next.js"
description: "My notes about static, relative, absolute, fixed and sticky positioning."
pubDate: 2026-11-27
icon: "simple-icons:nextdotjs"
iconColor: "#FFFFFF"
tags:
  - Next.js
  - Frontend
draft: false
learnable: false
sources:
  - title: "Real-World Next.js"
    author: "Michele Riva"
    publishedYear: "2022"
    url: "https://drive.google.com/file/d/1kkrt6SQNzrgVRgq3pjRZ_8lcJIjGdHBQ/view?usp=drive_link"
---

## Next.js Fundamentals

### What Is Next.js?

### Next.js vs React

### Project Setup and Structure

### App Router

### File-Based Routing

### Pages and Layouts

### Nested Routes and Dynamic Segments

## Rendering Strategies

### Server-Side Rendering (SSR)

### Static Site Generation (SSG)

### Incremental Static Regeneration (ISR)

### Client-Side Rendering (CSR)

### Server Components

### Client Components

### Streaming and Suspense

## Data Fetching and Mutations

### Fetching Data

### Caching and Revalidation

### Server Actions

### Forms and Mutations

### Loading and Error States

### Parallel and Sequential Data Fetching

## Navigation and Routing

### Link and Navigation

### Programmatic Navigation

### Route Parameters and Search Parameters

### Route Groups

### Parallel and Intercepting Routes

### Middleware and Proxy

### Redirects and Rewrites

## Backend Features

### Route Handlers and API Routes

### Request and Response

### Cookies and Headers

### Authentication and Authorization

### Database Integration

## Styling and Assets

### CSS and Tailwind CSS

### CSS Modules

### Fonts and Images

### Metadata and SEO

## Advanced Concepts

### State Management

### Optimizing Performance

### Dynamic Imports and Code Splitting

### Error Boundaries

### Internationalization

## Testing and Production

### Unit and Integration Testing

### End-to-End Testing

### Environment Variables

### Build and Deployment

### Production Optimization

## Resources

## Introduction to the Next.js framework

- Next.js is an open source JavaScript web framework for React

- React was created by Facebook and became open source in 2013 and forever changed how we build websites, web apps, native apps(with React Native later on), and even VR experiences (with React VR).

- React problem: runs on the client side (web browser), so a web application written entirely with that library could negatively affect (SEO) and initial load performance, as it takes some time to be correctly rendered on screen. In fact, to display the complete web app, the browser had to download the entire application bundle, parse its content, then execute it and render the result in the browser, which could take up to a few seconds (with very large applications).

```text
react.js -> next.js
vue -> nuxt.js
angular -> Angular Universal
```

## Initialization

- create project:

  ```bash
    npx create-next-app <app-name>
  ```

- Next.js will initialize your project using the Yarn package manager if installed on your machine. You can override this option by passing a flag to tell create-next-app to use npm instead

```bash
npx create-next-app <app-name> --use-npm
```

- use next.js repo project examples:

```bash
npx create-next-app <app-name> --example with-docker
```

## Rendering Strategies

- rendering strategy: how to serve a web page (or a web application) to a web browser

### Server-side rendering (SSR)

- Next.js does the same thing like python and PHP by dynamically rendering an HTML page on the server for each request, then sending it to the web browser. The framework will also inject its own scripts to make the server-side rendered pages dynamic in a process called **hydration**.

- a user wants to access this page, so the server renders it and sends the resulting HTML to the client. At this point, the browser will download all the scripts requested by the page and hydrate the DOM, making it interactive without any kind of page refresh or glitch.

- From this point, thanks to React hydration, the web app can also become a single-page application (SPA), taking all the advantages of both CSR and SSR.

- Talking about the advantages of adopting a specific rendering strategy, SSR provides
  multiple benefits over the standard React CSR (client-side rendering):

      - More secure web apps: Rendering a page on the server side means that activities such as managing cookies, calling private APIs, and data validation happen on the
      server, so we will never expose private data to the client.

      - More compatible websites: The website will be available even if the user has
      disabled JavaScript or uses an older browser.

      - Enhanced search engine optimization: Since the client will receive the HTML
      content as soon as the server renders and sends it, the search engine spiders  will not need to wait for the page to be rendered on the client side. This will improve your web app's SEO score.

- With SSR you're adding some latency to each request; your pages might need to call some external API or data source, and they'll call it for every page render. Navigating between server-side rendered pages will always be a bit slower than navigating between client-side rendered or statically served pages.

- by default, a Next.js page is statically generated at build time.

- If you want to use any component that relies on browser-specific APIs, you will need to render it on the browser explicitly because, by default, Next.js renders the entire page content on the server, which does not expose certain APIs, such as window or document.

## Client-side rendering (CSR)

- a standard React app is rendered once the JavaScript bundle has been transferred from the server to the client.

- You may have noticed that right before the web app renders, the whole web page is entirely white. That's because the server only serves a very basic HTML markup, which contains all the required scripts and styles to make our web app dynamic.
  `<div id="root"></div>.`

- During the build phase, the compiled JavaScript and CSS files will be injected into this HTML page and use the root div as a target container for rendering the whole application.

- That means that once we publish this page to any hosting provider, the first time we call the desired URL, our browser will first render the preceding HTML. Then, following the script and link tags contained in the preceding markup (injected at build time), the browser will render the whole application, making it available for any sort of interaction.

### CSR Advantages

1. It makes your app feel like a native app: Downloading the whole JavaScript bundle means that you already have every page of your web app downloaded in your browser. If you want to navigate to a different page, it will swap the page content instead of downloading new content from the server. You don't need to refresh the page to update its content.

2. Page transitions made easy: Client-side navigation allows us to switch from one page to another without reloading the browser window. This comes in handy when you want to show some cool transitions between pages with ease because you don't have any reload that might interrupt your animations.

3. Lazy loading and performances: With CSR, the browser will only render the minimum HTML markup required for the web app to work. If you have a modal that appears once the user clicks on a button, its HTML markup is not present on the HTML page. It will be created dynamically by React once the button click event occurs.

4. Less server-side workload: Given that the whole rendering phase is delegated to the browser, the server only needs to send a very basic HTML page to the client. You then don't need a very powerful server; indeed, there are cases where you can host your web app on serverless environments.

### CSR Disadvantages

1. If the user's internet connection is slow, the downloading of JavaScript and CSS files will take some seconds to complete, leaving the user waiting with an empty screen for several moments.

2. This will also affect your web app SEO score; the search engine spiders will reach your page and will find it empty. Google bots, for instance, will wait for the JavaScript bundle to be transferred but will assign a low-performance score to your website because of their waiting time.

What each term means:

- CSR (Client-Side Rendering): the page is rendered in the browser after JS loads.
- SSR (Server-Side Rendering): the server renders HTML on each request.
- Build time rendering: HTML is generated during build/deploy, not on each request.
- Run time rendering: HTML/UI is generated while the app is being used.

In Next.js terms:

- SSR happens at request time.
- SSG / pre-rendering happens at build time.
- CSR happens in the browser after load.
- Hydration is the step where React attaches interactivity to server-rendered HTML.

- 3 ways of avoiding the server-side process crashing when using browser-specific APIs:

### Using the React.useEffect hook

- React.useEffect hook will let you perform side effects (such as data fetching and manual DOM changes) inside your function components, and it will do it after the component has been mounted.

- That means that with Next.js, the useEffect callback will run on the browser after React hydration, letting you perform certain actions only on the client side.

### Using the process.browser variable

- conditionally execute scripts and components depending on the process.
  browser global variable

```JS
function IndexPage() {
  const side = process.browser ? 'client' : 'server';

  return <div>You're currently on the {side}-side.</div>;
}

export default IndexPage;
```

### Using dynamic component loading

```JS
// dynamic imports
import dynamic from 'next/dynamic';

const Highlight = dynamic(
  () => import('../components/Highlight'),
  { ssr: false }
);

import styles from '../styles/Home.module.css';

function DynamicPage() {
  return (
    <div className={styles.main}>
      <Highlight
        code={"console.log('Hello, world!')"}
        language='js'
      />
    </div>
  );
}

export default DynamicPage;
```

## Static Site Generation

- With SSG, we will be able to pre-render some specific pages (or even the whole website if necessary) at build time; that means that when we're building our web app, there might be some pages that won't change their content very often, so it makes sense for us to serve them as static assets. Next.js will render these pages during the build phase and will always serve that specific HTML that, just like SSR, will become interactive thanks to the React hydration process.

### SSG Advantages

1. Easy to scale: Static pages are just HTML files that can be served and cached easily by any CDN. But even if you want to serve them using your own web server, it will result in a very low workload, given that no hard computations are needed for serving a static asset.

2. Outstanding performances: As said before, the HTML is pre-rendered at build time, so both the client and server can bypass the runtime rendering phase for each request. The web server will send the static file and the browser will just display it, as easy as that. No data fetching is required on the server side; everything we need is already pre-rendered inside the static HTML markup, and that reduces the potential latency for each request.

3. More secure requests: We don't need to send any sensitive data to the web server for rendering the page, and that makes life a bit harder for malicious users. No access to APIs, databases, or other private information is required because every piece of information needed is already part of the pre-rendered page.

- SSG is probably one of the best solutions for building performant and highly scalable frontend applications. The biggest concern about this rendering technique is that once the page has been built, the content will remain the same until the next deployment.

- While this is true for other static site generators, Next.js provides a unique approach for solving this problem: **incremental static regeneration (ISR)**. Thanks to ISR, we can specify at the page level how long Next.js should wait before re-rendering a static page updating its content.

```JS
import fetch from 'isomorphic-unfetch';
import Dashboard from './components/Dashboard';

export async function getStaticProps() {
  const userReq = await fetch('/api/user');
  const userData = await userReq.json();

  const dashboardReq = await fetch('/api/dashboard');
  const dashboardData = await dashboardReq.json();

  return {
    props: {
      user: userData,
      data: dashboardData,
    },
    // indicates after how many seconds we should rebuild the page once a new request arrives
    revalidate: 600 // time in seconds (10 minutes)
  };
}

function IndexPage(props) {
  return (
    <div>
      <Dashboard
        user={props.user}
        data={props.data}
      />
    </div>
  );
}

export default IndexPage;
```

- **getStaticProps** is used at build time by Next.js for getting the data and rendering the page, and it won't be called again until the next build. As said before, while this can be incredibly powerful, it comes with a cost: if we want to update the page content, we have to rebuild the entire website.

- Remember that the ISR process is lazy, so if no requests occur after 10 minutes, Next.js won't rebuild its pages.

## Routing system

- libraries such as React Router, Reach Router, or Wouter allow you to create client-side routes only, meaning that all the pages will be created and rendered on the client side; no SSR is involved.

## Client-side navigation

- Next.js supports the HTML standard `<a>` tags for linking pages, but it also provides a
  more optimized way for navigating between different routes: the Link component.

- By default, Next.js will preload every single Link found on the viewport, meaning that
  once we click on one of the links, the browser will already have all the data needed to
  render the page.

- Using the router.push method is handy when you need to redirect a user on the client side after a certain action occurs, but it's not recommended to be used as a default way for handling client-side navigation.

## Serving static assets

- The easiest way to serve those assets is by using the default /public folder provided by Next.js. In fact, every file inside this folder will be considered and served as a static asset.

- Serving static assets is relatively easy. However, a specific type of file can critically affect your website performance (and SEO): the image file.

- Most of the time, serving non-optimized images will worsen your user experience, as they may take some time to load, and once they do, they'll move part of the layout after the rendering, which can cause many problems in terms of UX. When this occurs, we're talking about Cumulative Layout Shift (CLS).

- Automatic image optimization will take care of serving your images using modern formats (such as WebP) to all those browsers that support it. But it will also be able to fall back on older image formats, such as png or jpg, in case the browser you're using doesn't support it. It also resizes your images to avoid serving heavy pictures to the client as it would negatively affect the asset's download speed.

- Image component generates many different image sizes, which will be served using the srcset property of a standard img HTML tag.

- Next.js runs automatic image optimization on-demand, meaning that if a given image is never requested, it will never be optimized.

- The whole optimization phase occurs on the server where Next.js is running. If you're running a web app containing tons of images, it could affect your server performance.

- Running automatic image optimization on external services:

```js
// next.config.js
module.exports = {
  images: {
    loader: "akamai", // Imgix, Cloudinary
    domains: ["images.unsplash.com"],
  },
};
```

- Use your own custom loadre:

```js
import Image from "next/image";
const loader = ({ src, width, quality }) => {
  return `https://example.com/${src}?w=${width}&q=${quality || 75}`;
};
function CustomImage() {
  return (
    <Image
      loader={loader}
      src="/myimage.png"
      alt="My image alt text"
      width={350}
      height={540}
    />
  );
}
```

## Handling metadata

- In order to give your website information to any social network or website, we need to add some metadata to our pages.

## Public Folder Structure

- public -> assets -> [js, css, icons, images]

- atoms -> molecules -> organisms -> templates

## Lib files

- refer to scripts that explicitly wrap third-party libraries as lib files

- While the utility scripts are very generic and can be used by many different components and libraries, the lib files are specific for a certain library.

- files connecting and making queries to GrapghQL, Redis, RabbitMQ, and so on

## Pages vs. App Router

- a default Next.js project ships with a pages/ directory. Every file inside that folder represents a new page/route for your application.

- Pages Router is file-based in the pages/ directory, where each file becomes a route. App Router uses the app/ directory with route folders and special files like page.tsx, layout.tsx, loading.tsx, and error.tsx.

- App Router is server-centric by default, while Pages Router is the traditional model built around page components and classic data-fetching methods.

- Use App Router if:
  - You are starting a new project.
  - You want nested layouts and better composition.
  - You care about server components and performance.
  - You want the direction Next.js is actively moving toward.

- Use Pages Router if:
  - You already have an existing app built on it.
  - You depend heavily on older patterns like getServerSideProps and getStaticProps.
  - You want the simplest mental model for a small app or MVP.
  - You rely on a library or setup that behaves better in the older model.

## Using route variables inside our pages

- Route variables are incredibly useful for creating very dynamic page content.

```JS
export async function getServerSideProps({ params }) {
    const { name } = params;

    return {
        props: {
            name
        }
    }
}


function Greet(props) {
    return (
        <h1> Hello, {props.name}! </h1>
    )
}

export default Greet;
```

## Using route variables inside components

```JS
import { useRouter } from 'next/router';

function Greet() {
    const { query } = useRouter();
    return <h1>Hello {query.name}!</h1>;
}

export default Greet;
```

## Client-side navigation

- By default, Next.js will preload every single Link found on the viewport, meaning that once we click on one of the links, the browser will already have all the data needed to render the page.

```JS
import Link from 'next/link';

function Navbar() {
    return (
        <div>
            <Link href='/about' preload={false}>Home</Link>  // preload is disabled
            <Link href='/about'>About</Link>
            <Link href='/about'>Contacts</Link>
            <Link href='/blog/2021-01-01/happy-new-year'> Read post </Link>

            <Link
                href={{
                    pathname: '/blog/[date]/[slug]'
                    query: {
                        date: '2020-01-01',
                        slug: 'happy-new-year',
                        foo: 'bar'
                    }
                }}
            />
                Read post
            </Link>
        </div>
    );
}

export default Navbar;
```

## Using the router.push method

- Using the router.push method is handy when you need to redirect a user on the client side after a certain action occurs, but it's not recommended to be used as a default way for handling client-side navigation.

```JS
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import PrivateComponent from '../components/Private';
import useAuth from '../hooks/auth';

function MyPage() {
    const router = useRouter();
    const { loggedIn } = useAuth();

    // useEffect hook to run the code on the client side only
    useEffect(() => {
        if (!loggedIn) {
            router.push('/login')

            // or

            router.push({
                pathname: '/blog/[date]/[slug]',
                query: {
                    date: '2021-01-01',
                    slug: 'happy-new-year',
                    foo: 'bar'
                }
            });
        }
    }, [loggedIn]);

    return loggedIn ? <PrivateComponent /> : null;
}

export default MyPage;
```

## Data fetching

- Server-side data fetching could happen in two different moments:
  - at build time (using getStaticProps for static pages)
  - at runtime (using getServerSideProps for server-side rendered pages)

- Given that Node.js doesn't support JavaScript fetch APIs like browsers do, we have two options for making HTTP requests on the server:

1. Using the Node.js' built-in http library: We can use this module without installing any external dependency, but even if its APIs are really simple and well made, it would require a bit of extra work when compared to third-party HTTP clients.

2. Using HTTP client libraries: There are several great HTTP clients for Next.js, making it really straightforward to make HTTP requests from the server. Popular libraries include isomorphic-unfetch (this renders the JavaScript fetch API available on Node.js), Undici (an official Node.js HTTP 1.1 client), and Axios (a very popular HTTP client that runs both on client and server with the same APIs).

- API Authorization: Oauth 2.0, JWT, and API Key are the most common ways that you'll likely encounter while developing your Next.js applications.

- Client-side data fetching is a crucial part of any dynamic web application. While server-side data fetching can be relatively secure (when done with caution), fetching data on the browser can add some extra complexities and vulnerabilities.

- Making HTTP requests on the server hides the API endpoint, parameters, HTTP headers, and possibly the authorization tokens from the users. However, doing so from the browser can reveal that private information, making it easy for malicious users to perform a plethora of possible attacks that exploit your data.

- When making HTTP requests on browsers, some specific rules are not optional:

1. Make HTTP requests to trusted sources only. You should always do some research about who is developing the APIs you're using and their security standards.

2. Call HTTP APIs only when secured with an SSL certificate. If a remote API is not secured under HTTPS, you're exposing yourself and your users to many attacks, such as man-in-the-middle, where a malicious user could sniff all the data passing from the client and the server using a simple proxy.

3. Never connect to a remote database from the browser. It may seem obvious, but it is technically possible for JavaScript to access remote databases. This exposes you and your users to high risk, as anyone could potentially exploit a vulnerability and gain access to your database.

- While the server-side data fetching phase in Next.js only occurs when declared inside its built-in getServerSideProps and getStaticProps functions, if we make a fetch request inside a given component, it will be executed on the client side by default.

- We usually want our client-side requests to run in two cases:
  - Right after the component has mounted
  - After a particular event occurs

- CORS (which stands for Cross-Origin Resource Sharing) is a security mechanism implemented by browsers that aims to control the requests made from domains different from those of the API domain.

- Every file inside the app/api/ directory will be considered by Next.js as an API route.

- GraphQL is basically a query language for APIs first invented by Facebook back in 2012. It improves many key aspects of data fetching and manipulation compared to other web service architectures such as REST or SOAP. In fact, it allows you to avoid data over-fetching (you can simply query the data fields you need), get multiple resources within a single request, obtain a strongly and statically typed interface for your data, avoid API versioning, and so on.

## Local state management

- When talking about local state management, we're referring to application state that is component-scoped.

- Context APIs: a straightforward way to share data between all the components inside a given context without explicitly having to pass it via props from one component to another, even from children to a parent component.

## CSS-in-JS Lib Drawbacks

- Many CSS-in-JS libraries don't provide good IDE/code editor support, making things way harder for developers (no syntax highlighting, autocomplete, linting, and so on). Also, using CSS-in-JS forces you to adopt more and more dependencies, making your application bundle bigger and slower.

- Talking about performance, here's another big drawback: even if we pre-generate CSS rules on the server side, we would need to re-generate them after React hydration on the client side. That adds a high runtime cost, making the web application slower and slower, and it will only worsen when we add more features to our app.

- Next.js compiles CSS modules using PostCSS, a popular tool for compiling CSS at build time. By default, it is configured by Next.js to include the following features:

- Autoprefixer: It adds vendor prefixes to your CSS rules using values from Can I Use (https://caniuse.com). For instance, if you're writing a rule for the ::placeholder selector, it will compile it to make it compatible with all the browsers where the selector is slightly different, such as :-ms-input-placeholder, ::-moz-placeholder, and so on. You can learn more about that feature at https://github.com/postcss/autoprefixer.

- Cross-browser flexbox bug fixes: PostCSS follows a community-curated list of flexbox issues (which can be found at https://github.com/ philipwalton/flexbugs) and adds some workarounds for making it work correctly on every browser.

- IE11 compatibility: PostCSS compiles new CSS features, making them available on older browsers such as IE11. Still, there's an exception: CSS variables are not compiled, as it is not safe to do so. If you really need to support older browsers and still want to use them, you can jump to the next section (Integrating SASS with Next.js) and use SASS/SCSS variables.

- We can edit the PostCSS default configuration by creating a postcss.config.json file inside of our project root, then adding the default Next.js configuration

## SASS and SCSS

- SASS and SCSS are two different syntaxes for the same CSS preprocessor. However, they both provide enhanced ways for writing CSS styles such as for variables, loops, mixins, and many other features.

- While the names may look similar, and the final purpose remains the same, the main difference is that SCSS (Sassy CSS) extends the CSS syntax by adding those features available in every .scss file. Any standard .css file can be renamed as .scss without any problem, as the CSS syntax is valid in .scss files.

- SASS is an older syntax that is not compatible with standard CSS. It doesn't use curly brackets or semicolons; it just uses indentation and new lines to separate properties and nested selectors. Both of those syntaxes need to be transpiled into vanilla CSS in order to be used on regular web browsers.

- Even though Next.js integrates it natively, you may still need to enable or disable some specific feature or edit the default SASS configuration.

## About using a custom server

- As we've already seen, Next.js ships with its own server, so we don't need to configure a custom one to get started with writing web applications with this framework. Still, there are some cases where we may want to serve a Next.js app from a custom web server, such as Express.js or Fastify, and the framework makes this possible by exposing some straightforward APIs that we'll be looking into in just one moment. But before looking at the implementation, let's answer an important question: do we really need a custom server?

- The short answer is, most of the time, no. Next.js is such a complete framework that we rarely need to customize the server-side logic via Express.js, Fastify, or any other server-side framework. But sometimes, it is just inevitable, as it can solve specific problems.

- Some common use cases for a custom server are as follows:
  - Integrating Next.js into an existing server: Suppose you're refactoring an existing web application to adopt Next.js; you may want to maintain as much server-side logic as possible, your middlewares, and routes. In that case, you can progressively add Next.js by choosing which pages of your websites will be served from the framework and which ones will be rendered by something else.

  - Multi-tenancy: Even though Next.js supports multiple domains and conditional rendering depending on the current hostname, there are cases where you may need more control and a simplified workflow for handling up to thousands of different domains.

  - You want more control: Even though Next.js provides everything you need for creating a robust and complete user experience, there are cases where your app is growing in complexity and you want to organize the backend code using different approaches, such as adopting the MVC philosophy, where Next.js is just the "view" part of the process.

## An introduction to testing

- Unit testing: These tests aim to make sure that every single function in your code is working. They do that by testing the codebase's functions individually against correct and incorrect inputs, asserting their results and possible errors to ensure they're working expected.

- End-to-end testing: This testing strategy reproduces a typical user interaction with your application, ensuring that the app responds with a specific output once a given action occurs, just like we would do by testing the website manually on a web browser. For instance, if we build a form, we want to automatically guarantee that it is working correctly, validating the input, and performing a specific action on the form's submission. Also, we want to test that the user interface is rendering as we intended by using particular CSS classes, mounting certain HTML elements, and so on.

- Integration testing: In this case, we want to ensure that separate parts of our application, such as functions and modules, are cohesively working together. For instance, we want to assert that composing two functions results in a certain output, and so on. Unlike unit tests, where we test our functions individually, with integration tests, we ensure that a whole group of aggregated functions and modules are producing a correct output when given a different set of inputs.

- For testing pages: Next.js serves every .js, .jsx, .ts, and .tsx file placed inside of the pages/ directory as an application page. Therefore, you should never place any test file inside that directory, or Next.js will try to render it as an application page.

- Jest alone is not enough for testing React components. We will need to mount and render them to test their output, and specific libraries do that incredibly well. The most popular options out there are react-testing-library and Enzyme.

- Cypress is a powerful testing tool that can test anything that runs on a web browser.

- It enables you to write and run unit, integration, and end-to-end tests efficiently by running them on Firefox and Chromium-based browsers (for example, Google Chrome).

## SEO and performance – an introduction

- With the evolution of frontend web frameworks, things became even more complicated While React, Angular, Vue (and many others) provide a fantastic way to deal with complex UIs, they make things a bit harder for web spiders, the bots responsible for indexing websites into a search engine. They need to execute JavaScript, wait for the UI to render, and eventually index highly dynamic web pages. In addition, many contents would be initially hidden, as they get generated dynamically by JavaScript on the frontend directly following user interaction.

- Client-side rendering is a great starting point. The application would be deployed as a JavaScript bundle that dynamically generates the HTML content once it gets downloaded to the web browser. The performances will be outstanding, as all the computation will be done on the client side. In addition, the user experience will be amazing, as the customers would feel as if they were using a native app. On the other hand, you'd have to struggle with SEO, as client-side rendering makes life harder for search engine bots.

- With SSR, we will need to set up, maintain, and scale a server. With an increase in traffic, it would get slower, more expensive, and harder to maintain.

- Client-side rendering (CSR): Great performance, highly dynamic content, but lousy SEO and security
- Server-side rendering (SSR): Better SEO, excellent security, but possibly inferior performance, and more challenging to manage the server
- Static site generation (SSG): Best possible performance, best possible SEO score, but lacking security and bad for highly dynamic content

- There are specific SEO metrics that might be a bit out of our control when developing the website. Domain authority, referring domains, page impressions, click-through rate, and organic market share are just a few of them. Even though we are unlikely to improve those metrics during the development process (as they are the product of good content management on the website), we should do our best to improve whatever we can by coding the website. This includes a series of optimizations and developments that include (but are not limited to) the following:

- Creating an SEO-friendly routing structure: A well-made routing system is essential for search engine bots to index a website correctly. URLs should always be human-friendly and composed according to a certain logic. For example, if we're creating a blog, we should use a URL structure to help the user identify the page content by just looking at the page URL. While something like https://myblog.com/posts/1 can be easier to work with, it makes things harder for blog users (and search engines too!) since, by looking at the page address, we can't tell what the content is about. https://myblog.com/posts/how-to-deal-with-seo is a better URL, which tells us that on this page, we're talking about SEO and how to deal with it.

- Fill the pages with correct and complete metadata: This is essential data that we should always include in our pages, with no exception. There are great libraries such as next-seo (https://github.com/garmeeh/next-seo) that can drastically reduce the development time required to manage the metadata during the development process.

- Optimize your images: We've already talked about how we can optimize images. The built-in image component has been developed in cooperation with the Google Chrome team to give better support for images, and that is also reflected in some SEO metrics (such as Cumulative Layout Shift and First Contentful Paint).

- Generate a proper sitemap: Once we're ready to deploy a website, we can submit the sitemap to search engines to help them index our content. A well-made sitemap is essential for any website as it allows the creation of a neat, structured path for search engines to follow to index the site. As for today, there's no built-in solution in Next.js for creating a sitemap, but there are several great libraries, including nextjs-sitemap-generator (https://github.com/IlusionDev/nextjs-sitemap-generator), that can help to create it.

- Use the correct HTML tags: Using semantic HTML tags to build a website is essential as they tell the search engine bots how to index the content in terms of priority and importance. As an example, while we always want our content to be indexed, using `<h1>` HTML tags for every text content is not the best choice for SEO. We always need to find the right balance in order for our HTML tags to be meaningful for users and search engine bots.

- One other metric that can impact SEO is the performance of the website.

- Another thing that can potentially increase (or decrease) performance is the deployment platform.

## reportWebVitals

- It has been developed in collaboration with Google and allows us to collect valuable
  information about our frontend performances, including the following:
  - Largest contentful paint (LCP): This measures the loading performance, which should occur within 2.5 seconds of the initial page load.
  - First input delay (FID): This measures how much time it takes for the page to be interactive. It should take less than 100 milliseconds.
  - Cumulative layout shift (CLS): This measures visual stability. Remember when we talked about images? A heavy picture might take a long time to load. Once it appears, it would shift the layout, causing the user to lose track of the section they were looking at. The image is a typical example, but other elements could be involved in this: ADV banners, third-party widgets, and so on.

- What Does "Serverless Function" Mean?
  - When talking about "serverless functions," we refer to a single function (written in any programming language) that gets invoked on a managed infrastructure. In fact, it's called "serverless" because we just have to write the function without really thinking about the server executing it. Unlike traditional servers, where we typically pay an hourly rate (for example, we could pay $1 for every hour, even when the server is not processing any data), serverless functions have a different pricing model: we pay them a fraction of a cent for each execution, depending on the execution duration, memory usage, and other similar metrics. For example, at the time of writing, AWS Lambda (the most popular serverless environment) costs $0.20 for every million requests and $0.0000000021 for every millisecond of duration (when allocated 128 MB of memory). As you can imagine, this pricing model can be really attractive compared to more traditional alternatives, as you only pay for what you actually use.

## Deploying to Private Server

- The first thing to consider is how we want to serve our application. Starting with an empty server means that we have to manually set up a bunch of stuff to make it ready to serve a Node.js application. That includes (but is not limited to) the following:
  - The Node.js runtime: Node.js is not pre-installed on every operating system, so we'll need to install it to serve API and server-side-rendered pages.
  - A process manager: If you have already worked with Node.js in the past, you may know that if the main process crashes, the entire application will stay down until we manually restart it. That is due to the Node.js single-threaded architecture, and it's unlikely to change in the future, so we need to be prepared for this possibility. A popular approach to solving that problem is using a process manager such as PM2 (https://github.com/Unitech/pm2), which monitors the Node.js processes and manages them to keep the application up and running. It also provides many other additional features for handling any Node.js program, so if you're interested in that, I'd recommend you read the official documentation at https://pm2.keymetrics.io.
  - A reverse proxy: Even though we could easily set up any Node.js application to manage incoming HTTP requests, it is a best practice to put it behind a reverse proxy such as NGINX, Caddy, or Envoy. This adds an extra layer of security, other than valuable features we don't want to compromise on, but also means we have to maintain a reverse proxy on our server.
  - Setting up firewall rules: We need to open the firewall to accept incoming HTTP requests to the :443 and :80 ports.
  - Setting up an efficient deployment pipeline: We could use Jenkins, CircleCI, or even GitHub Actions. But this is another thing to take care of.

## Running Next.js in a Docker container

- Docker, and virtualization in general, has changed forever the way we build and deploy our applications. It provides a set of useful utilities, commands, and configurations to make our build reproducible on any server, making our application available on almost every operating system by creating a virtual machine running our program (or web application).

## A brief introduction to user sessions and authentication

- When talking about user authentication, we refer to that process that identifies a specific user, letting them read, write, update, or delete any protected content, depending on their authorization level.

- There are many different authentication strategies, but the most common are:
  - Credentials-based authentication: This method allows us to log in to a system using personal credentials, commonly, an email address and a password.

  - Social login: We can log in to a system using our social accounts (Facebook, Twitter, LinkedIn, and so on).

  - Passwordless login: Over recent years, this has become a pretty popular authentication method. Platforms such as Medium and Slack will send you what's called a "magic link" to your email address, letting you enter your account without typing any password.

  - Single sign-on (SSO): If you've worked in a big company, you may have experienced this. Services such as Okta provide a way of using unique credentials for many different services, centralizing user authentication over their own service. Once you log in to an SSO system, it will redirect you to the desired website, granting your identity.

- But once we log in to a system, we want it to remember us, so we don't have to authenticate ourselves on every page change during our navigation. This is where session management kicks in.

- It creates a session cookie and keeps track of all the properties linked to that session. So, for example, we could associate a logged-in user email or username with that session, and every time we render a page, we can do it depending on the authenticated user data.

- We can refer to this strategy as a stateful session as the user state is kept on the server side and linked to the client via a specific session cookie. While managing stateful sessions is relatively easy during the prototyping phase, things tend to get a bit more complex once you begin to scale in production.

- If you deploy using serverless functions: Let's pretend we're rendering a welcome page for our users after they sign in. We can set a session cookie, but every instance of server-side stateful data will be canceled after the Lambda function terminates its execution. So how do we keep the session? What will happen once the users exit this page? The server-side session will be lost, and they will need to re-authenticate again.

- Stateless Sessions: Instead of setting a session cookie that links a server-side session to the frontend, we want to release some information that identifies the user on every new request. Every time the authenticated user sends a request to the backend, they must follow an authorization mechanism, such as passing a specific cookie or an HTTP header. On every new request, the server will take this information, validate it, recognize the user (if the passed cookie or header is valid), and then serve the desired content.

### Understanding JSON web tokens

- As written on the https://jwt.io website, a JWT (short for JSON Web Token) is an open, industry-standard RFC 7519 method for representing claims securely between two parties. To keep it simple, we can think of JWTs as three distinct base64-encoded JSON chunks of data.

```text
<!-- JWT Example -->
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI5MDhlYWZhNy03M-
WJkLTQyMDMtOGY3Ni1iNjA3MmNkMTFlODciLCJuYW1lIjoiSmFuZSBEb2UiL-
CJpYXQiOjE1MTYyMzkwMjJ9.HCl73CTg8960TvLP7i5mV2hKQlSJLaLAlmvHk-
38kL8o
```

- If we pay enough attention, we can see three different chunks of data separated by periods.

- The first part represents the JWT header. It contains two essential pieces of information: the token type and the algorithm used for signing it.

- The second part is the payload. Here is where we put all the non-sensitive data that can help us identify our users. Never store data such as passwords and bank details inside a JWT payload.

- The third and last part of a JWT token is its signature. This is what makes JWTs secure.

- JWT Payload Best Practices: The official RFC7519 specifies some optional payload properties, such as "sub" (subject), "aud" (audience), "exp" (expiration time), and more. Even though they are optional, it is best practice to implement them in accordance with the official RFC specification.

- Once we need personal user data, we can set this JWT as a cookie or use it as a bearer token inside an HTTP authorization header. Once the server gets this data, it will verify the token, and here is where the third token section becomes essential.

- It is pretty easy for anyone to decode a JWT token; it is just a base64-encoded JSON, so we can use JavaScript built-in functions to decode it, manipulate it (by adding an "admin": true property, for example), and then encode it again in the required format.

- It would be tremendous if it were so easy to hack a JWT token, right? The good news is: decoding, manipulating, and then encoding the token again is not enough. We also need to sign it using the same secret code used on the server that issued the JWT.

- And that's what makes a JWT secure: everyone could potentially read and manipulate it. But once you do it, you're not able to sign it using a valid signature as it remains secret and hidden on the server side.

- Why Are We Talking about Cookies?
  - Cookies are a good solution for storing session data. We could use different browser features, such as localStorage, sessionStorage, or even indexedDB. The problem is, everyone could steal this data by just injecting a malicious script into your web page. When dealing with cookies, we can (and we should) set an httpOnly flag to true to make cookies available on the server side only. That adds an extra layer of security when storing this data. Even though we should be aware that every user can have access to cookies by inspecting them using the dev tools provided by modern browsers, we should never share sensitive information there.

## Implementing authentication using Auth0

## Environment variables in production

- If you are using a /src directory, .env.\* files should remain in the root of your project.
- If the environment variable NODE_ENV is unassigned, Next.js automatically assigns development when running the next dev command, or production for all other commands.

- Environment variables are looked up in the following places, in order, stopping once the variable is found.
  1. process.env
  2. .env.$(NODE_ENV).local
  3. .env.local (Not checked when NODE_ENV is test.)
  4. .env.$(NODE_ENV)
  5. .env

- For example, if NODE_ENV is development and you define a variable in both .env.development.local and .env, the value in .env.development.local will be used.

- This one is useful when running tests with tools like jest or cypress where you need to set specific environment vars only for testing purposes. Test default values will be loaded if NODE_ENV is set to test, though you usually don't need to do this manually as testing tools will address it for you.

- .env.local: local-only overrides, usually for your own machine; it is typically gitignored and loads in development and production, but not in test.

- .env.development: variables used when you run _next dev_.

- .env.production: variables used when you run _next build_ and _next start_ in production mode.

- .env.test: variables used during tests, for example Jest or other test runners.

\*\* Also remember: anything prefixed with NEXT*PUBLIC* is exposed to the browser, so never put private secrets there.

## Real-world applications for practicing with Next.js

### Streaming website

- Streaming applications have become a massive part of our lives and changed the way we watch movies and TV shows forever. They're also an excellent use case for someone wanting to create a real-world application when learning more about a given technology.As a first real-world project, I'd like you to build a clone of your favorite streaming service. It must respect the following rules:
  - It must show a list of movies taken from the https://www.themoviedb.org database. This website exposes some beautiful free REST APIs; you can find the documentation here: https://www.themoviedb.org/ documentation/api.

  - To complicate things (just like in real-world scenarios), a user must be authenticated to see all the movies available in the application.

  - When a trailer is available, the user should be able to watch it on the movie page.
  - All the images must be served using Next.js' `<Image/>` component.
  - Users can log in and out.

- Before starting to write the code for this application, I suggest you try to answer the following questions:
  - What kind of rendering strategy should I choose for the individual movie pages?
  - Where should I deploy this application?
  - How can I ensure that the user is logged in when browsing the website?
  - How would the application perform if there were hundreds (or thousands) of concurrent users browsing it? Would that change my answer to the first question?

- Of course, there are many other things to consider when building an application, but this is a good starting point.

### Blogging platform

- Let's pretend that you're working for a company and you're required to build a blogging website by attaching Next.js to a headless CMS, in this case, GraphCMS. You must observe the following requirements:
  - You must use TailwindCSS for styling the UI.
  - You must use TypeScript for coding the application.
  - Every blog page must be statically rendered at build time.
  - The UI must be as similar as possible to your favorite blog.
  - Users can log in and save articles into a reading list.
  - All the images must be served using Next.js' `<Image/>` component.
  - SEO is essential. It must achieve a 100% Lighthouse SEO score.

- Bonus point: if you feel confident enough, you can also build a simple editing page where users can write their articles and share them on the website.

### Real-time chat website

- This is probably one of the most compelling examples of how powerful Next.js can be. For this exercise, you're required to build a real-time chat application with the following features:
  - There must be multiple chat rooms.
  - People can join any room by just inserting their name; no login is required.
  - When people enter a room, they can access the full chat room history.
  - Communication must be in real time.
  - Bonus point: allow users to create new chat rooms.

- This is a fascinating exercise because there are many different things to consider. For example, what if a user knows a given room URL and tries to join without entering their name? Where should all the messages be stored? How can those messages be sent and retrieved in real time? To answer these last two questions, there are multiple great products that can help build secure, real-time software; the most interesting one is undoubtedly Google Firebase. It provides a free real-time database with end-to-end encryption that makes creating any chat app possible with ease.
