---
title: "Django"
description: "My notes about static, relative, absolute, fixed and sticky positioning."
pubDate: 2026-09-22
icon: "simple-icons:django"
iconColor: "#44B78B"
tags:
  - Django
  - Backend
draft: false
learnable: false
sources:
  - title: "Django for Beginners (Build Modern Web Applications with Python)"
    author: "William S. Vincent"
    publishedYear: "2025"
    url: "https://drive.google.com/file/d/1OPxWklfGZS5uIelhZEiVjZZfr_SEdTfv/view?usp=drive_link"
  - title: "Django for Professionals (Production websites with Python & Django)"
    author: "William S. Vincent"
    publishedYear: "2022"
    url: "https://drive.google.com/file/d/1-IVR9KNAcLcyFvbQLVduViOldBExzcHA/view?usp=drive_link"
  - title: "Django for APIs (Build web APIs with Python and Django)"
    author: "William S. Vincent"
    publishedYear: "2022"
    url: "https://drive.google.com/file/d/19A-QzHXwX2KXpdJDaxrnUZR6NyBxxvOF/view?usp=drive_link"
---

## Django Fundamentals

### What Is Django?

### Django Architecture (MVT)

### Project and App Structure

### Installation and Project Setup

### Django Settings

### URL Routing

### Views

### Templates

## Models and Database

### Django Models

### Model Fields and Relationships

### Django ORM

### QuerySets

### CRUD Operations

### Database Migrations

### Model Managers

### Transactions

## Django Admin

### Admin Interface

### Registering Models

### Customizing Admin

### Admin Actions

## Forms and Validation

### Django Forms

### ModelForms

### Form Validation

### Handling File Uploads

### CSRF Protection

## Authentication and Authorization

### User Model

### Authentication

### Login and Logout

### Permissions and Groups

### Custom User Models

### Password Management

### Session Management

## Building APIs

### Django REST Framework

### Serializers

### API Views and ViewSets

### Routers

### Authentication and Permissions

### Pagination and Filtering

### API Versioning

### API Documentation

## Advanced Django

### Middleware

### Signals

### Class-Based Views

### Function-Based Views

### Caching

### Background Tasks

### Custom Management Commands

### Static and Media Files

## Security

### CSRF Protection

### XSS Prevention

### SQL Injection Prevention

### Clickjacking Protection

### Secure Configuration

### Environment Variables

## Testing

### Django Test Framework

### Model Testing

### View and API Testing

### Test Client

### Mocking and Fixtures

## Production and Deployment

### WSGI and ASGI

### Gunicorn and Uvicorn

### Database Configuration

### Static File Collection

### Logging and Monitoring

### Docker and Deployment

## Resources

## What the heck is Django?

- Open-source python web framework
- Known as "The web framework for perfectionists on a deadline"
- The best when you want a secure, production-ready backend with built-in admin, authentication, ORM, and strong conventions
- Powerful for dashboards, CMS platforms, SaaS products, internal tools, and business applications

## Django vs other backend framework

| Framework     | Language             | Best For                                      | Main Strengths                                             | Weaknesses                                                 | Performance | Built-in Features                            | Learning Curve | API Development                 | Admin Panel              | ORM                               | Best Project Type                                     |
| ------------- | -------------------- | --------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ----------- | -------------------------------------------- | -------------- | ------------------------------- | ------------------------ | --------------------------------- | ----------------------------------------------------- |
| Django        | Python               | Full-stack backend, dashboards, CMS, SaaS     | Secure, mature, batteries-included, fast development       | Less flexible for very custom architectures                | Good        | Very rich: auth, admin, ORM, forms, security | Medium         | Good with Django REST Framework | Excellent built-in admin | Built-in Django ORM               | Content-heavy apps, admin systems, business platforms |
| FastAPI       | Python               | Modern APIs, microservices, AI/ML APIs        | Very fast, async-first, automatic API docs, type hints     | Fewer built-in full-stack features than Django             | Excellent   | Minimal but modern                           | Easy–Medium    | Excellent                       | No built-in admin        | Usually SQLAlchemy/SQLModel       | REST APIs, AI services, async backends                |
| Flask         | Python               | Small apps, simple APIs, custom backends      | Lightweight, flexible, easy to start                       | You must add many features manually                        | Good        | Minimal                                      | Easy           | Good                            | No built-in admin        | Usually SQLAlchemy                | Small services, prototypes, custom APIs               |
| Express.js    | JavaScript / Node.js | APIs, real-time apps, lightweight backends    | Huge ecosystem, simple, flexible, widely used              | Unopinionated; project structure can become messy          | Very good   | Minimal                                      | Easy           | Very good                       | No built-in admin        | Usually Prisma/Sequelize/Mongoose | REST APIs, startups, Node.js backends                 |
| NestJS        | TypeScript / Node.js | Enterprise Node.js apps                       | Structured, scalable, TypeScript-first, great architecture | More complex than Express                                  | Very good   | Richer than Express                          | Medium–Hard    | Excellent                       | No default admin         | Usually Prisma/TypeORM            | Large APIs, enterprise Node.js systems                |
| Laravel       | PHP                  | Full-stack web apps, SaaS, admin panels       | Elegant syntax, rich ecosystem, great developer experience | PHP hosting/runtime opinions may not fit every team        | Good        | Very rich: auth, queues, ORM, mail, jobs     | Easy–Medium    | Very good                       | Admin via packages       | Eloquent ORM                      | Business apps, SaaS, CRUD platforms                   |
| Spring Boot   | Java / Kotlin        | Enterprise systems, banking, large-scale apps | Extremely scalable, mature, strong enterprise ecosystem    | Verbose, heavier setup                                     | Excellent   | Very rich                                    | Hard           | Excellent                       | No default admin         | JPA/Hibernate                     | Enterprise APIs, microservices, complex systems       |
| ASP.NET Core  | C#                   | Enterprise apps, APIs, Microsoft ecosystem    | Very fast, secure, excellent tooling                       | Best experience often inside Microsoft ecosystem           | Excellent   | Rich                                         | Medium–Hard    | Excellent                       | No default admin         | Entity Framework Core             | Enterprise apps, cloud apps, APIs                     |
| Ruby on Rails | Ruby                 | SaaS, MVPs, CRUD apps                         | Very productive, convention-over-configuration, mature     | Less popular than before, performance tuning may be needed | Good        | Very rich                                    | Medium         | Good                            | Admin via packages       | Active Record                     | MVPs, SaaS, classic web apps                          |

# ⚙️ Environment Setup

## What is the point of Virtual Environment (VE)?

- You should use a dedicated virtual environment for each new Python project
- Correct approach for any new project -> Installing the latest versions of Python and Django
- But different projects not always use the same version of packages and installing and reinstalling different version globally on a computer is a pain in your ass.
- Virtual environments -> manage separate environments for each Python project on the same computer
- Simplest way to create a VE -> use _venv_ module which is a part of Python3 standard library

## How to initialize a Django project?

1. Install python on your system

- And make sure the pip (python package installer) is up to date:

```bash
python -m pip install --upgrade pip
```

2. Create and activate VE:

```bash
  python -m venv .venv  # create VE

  # Activate VE in Windows
  Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

  .venv\Scripts\Activate.ps1

  # Activate VE in Linux & MacOS
  source .venv/bin/activate
  # shell prompt now has (.venv) prefixed which means VE is active

  deactivate  # deactivate VE
```

3. Install django:

```bash
python -m pip install django~=<version>


python -m pip install django  # install the latest version
```

4. Initialize project:

```bash
django-admin startproject <project_name> .  # . will create project in the current folder
```

5. Run project:

```bash
python manage.py runserver  # use built-in lightweight local web server on 127.0.0.1:8000
```

\*\* SQLite automatically creates db.sqlite3 for the first time you try to
connect if one doesn’t already exist.

# 🧩 Django Architecture

## Web frameworks: Internet's product

- Internet -> network of connected machines (servers)
- What happens when you hit on a website link?
  1. enter a domain name into a browser
  2. browser looks up the IP address for the domain name via DNS
  3. browser establishes a network connection to the web server
  4. browser sends an HTTP request for the desired resource
  5. website processes the request and returns an HTTP response
  6. browser begins rendering the webpage

- Static website: consists of individual HTML docs, suitable for very small sites
- Dynamic website: consists of DB, HTML templates, and server
- Web Framework tasks:
  1. Map URLs to view logic for rendering pages
     2.Provide an abstraction layer for interacting with a DB
  2. Display HTML-like code via a templating system

## Django Architecture

<!-- ![Django Architecture](../../../../../assets/django/django-architecture.png "Django Architecture") -->

- Browser sends HTTP request -> URL dispatcher (urls.py) searches through patterns and stops at first matching View (views.py) -> view interacts with Model (models.py) to assembles the requested data and stryling -> view sends data to template for rendering -> view sends HTTP response to browser

## MVC vs MVTU

- Model-View-Controller:
  - Model: Manages data and core business logic
  - View: Renders data from the model in a particular format
  - Controller: Accepts user input and performs application-specific logic

- Model-View-Template-URL (more loosely coupled)
  - Model: Manages data and core business logic
  - View: Describes which data is sent to the user but not its presentation
  - Template: Presents the data as HTML with optional CSS, JavaScript, and static assets
  - URL Configuration: Regular expression components configured to a View

- View in MVC == Template in MVTU
- Controller in MVC == View + URL dispatcher in MVTU

## Project Structure

- \_\_init\_\_: indicated that the files in the folder are part of a python packages, without it we can't import files from another directory
- asgi.py: configures an optional ASGI (Asynchronous Server Gateway Interface) app
- settings.py: controls project's overall settings
- urls.py: URL dispatcher - which pages to build in response to a browser or URL request
- wsgi.py: configures a WSGI (Web Server Gateway Interface) app which helps Django serve our eventual web pages
- manage.py: used to execute management commands

## Project vs Django app

- A django project can contain many apps.
- Each app should control an isolated piece of functionality.
- A best practice is for app names to be plural – unless doing so does not make sense, such as for a “blog” app.
- Remember that apps should always have a plural name since Django will otherwise automatically add an s is the admin and other locations.

```bash
python manage.py startapp <app_name>  # create new app
```

- After creating app, you must explicitly add it to settings.py

```python
INSTALLED_APPS = [
  "django.contrib.admin",
  "django.contrib.auth",
  "django.contrib.contenttypes",
  "django.contrib.sessions",
  "django.contrib.messages",
  "django.contrib.staticfiles",

  "new_app_name",
]
```

- Django app files:
  - \_\_init\_\_.py: identify the app as a Python package
  - admin.py: a config file for the built-in Django Admin app
  - apps.py: a config file for the app itself
  - migrations/: keeps track of any changes to models.py file so it stays in sync with DB
  - models.py: where you define your DB models
  - tests.py: app-specific tests
  - views.py: where you handle the request/response logic for the web app, controls how the database model content is displayed.

## To dispatch

- create urls.py file for within each app file and then add the patterns

```python
# app_name/urls.py
from django.urls import path

from .views import app_view

urlpatterns = [
  path("", app_view),
]
```

- Django automatically prefixes the leading slash for us.
- project/urls.py -> gateway to other URL patterns distinct from each app
- Django automatically imports and sets a path for the built-in admin.

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
  path("admin/", admin.site.urls),
  path("", include("app_name.urls")),
]
```

## To response

- View -> logic layer -> combine URLs and templates while adding quite a bit of logic to the data
- View -> a python function -> accepts a Web request and returns a Web response (HTML contents of a web page, refirect, 404 error, image, ...)
- When a web page is requested, Django automatically creates a HttpRequest object that contains metadata about the request.
- Then Django loads the appropriate view, passing HttpRequest as the first parameter to the view function. The view is ultimately responsible for returning an HttpResponse object.

## To display

- template -> presentation layer that controls how data is displayed
- By default, Django’s template loading engine looks for a “templates” subdirectory in each app -> not a best practice because Django chooses the first template it finds whose name matches. What happens if there are two html files with same name within two separate apps? Django cannot easily tell which one should be used in our function.
- solution: namespace template files by placing them within another directory containing the application name, app -> templates -> app_name -> template file

## API (Application Programming Interface)

- How two computers communicate directly with one another
- Dominant architectural pattern for WebAPI -> REST (REpresentational State Transfer)
- API-first approach -> separate backend and frontend

# 🗄 Models & Database

## Migration

- Migration: special script django automatically creates to track DB changes
- when you initialize a project -> django includes several build-in apps -> you must apply their migrations
- Specify the app name to keep your migrations files as specific as possible -> if not -> if there were multiple apps with database changes, both would be added to the migrations file which makes debugging in the future more of a challenge

** Postgress Local Connection **

- Run psql: $ sudo -u postgres psql
- Quit psql: $ \q
- List all users: $ \du
- Remove user: $ DROP USER IF EXISTS username;
- List all DBs: $ \l
- Remove DB: $ DROP DATABASE database_name;
- Create new user: $ CREATE USER myuser WITH PASSWORD 'mypassword';
- Create new DB: $ CREATE DATABASE mydb OWNER myuser;
- DB URL: postgresql://{env('DB_USER')}:{env('DB_PASSWORD')}@localhost:5432/{env('DB_NAME')}
- Grant full permission: $ ALTER ROLE myuser SET client_encoding TO 'utf8';
  $ ALTER ROLE myuser SET default_transaction_isolation TO 'read committed';
  $ ALTER ROLE myuser SET timezone TO 'UTC';
  $ GRANT ALL PRIVILEGES ON DATABASE mydb TO myuser;
- CREATE DATABASE your_database_name;
- CREATE USER your_username WITH ENCRYPTED PASSWORD 'your_password';
- GRANT ALL PRIVILEGES ON DATABASE your_database_name TO your_username;
- Database-related commands:
  - Make migrations:
    - `python manage.py makemigrations`

  - Apply available migrations:
    - `python manage.py migrate`

  - Postgres DB URL: $ DATABASE_URL: postgres://<username></username>:<password></password>@<host></host>:<port></port>/<database></database>

- Test-related commands:
  - Run Tests: `python manage.py test`

- Dep-related commands:
  - Update pip: `python -m pip install –upgrade pip`

  - Output content of current VE: `pip freeze`

  - Save content of current VE: `pip freeze > requirements.txt`

  - Env vars manager lib: `pip install django-environ`

- ngrok-related commands:
  - Install:
    - `sudo snap install ngrok`

  - Connect:
    - `ngrok http 8000`

- API Schema Generation: $ python manage.py spectacular --file api.yaml
- For SSH Access: $ git@github.com:username/repo_name.git
- PAT: $ https://username:PERSONAL_ACCESS_TOKEN@github.com/username/repo.git

## Environment Variable

- Environment variables can be loaded into a codebase at runtime yet not stored in the source code -> deal way to toggle between local and production settings and store sensitive info

1- Install libs:

```bash
pip install environs[django]
```

2- create .env.dev and .env.prod in the root

- PostgreSQL Setup:

1- Install libs:

```bash
pip install psycopg[binary]
```

- Apply Available Migrations: $ python manage.py migrate
- Create An App: $ python manage.py startapp <app_name>
- Output Content of Current VE: $ pip freeze > requirements.txt
- Install Deps: $ pip install -r requirements.txt
- Run Tests: $ python manage.py test
- API Schema Generation: $ python manage.py spectacular --file api.yaml
- Postgres DB URL: $ DATABASE_URL: postgres://<username></username>:<password></password>@<host></host>:<port></port>/<database></database>
- For SSH Access: $ git@github.com:username/repo_name.git
- PAT: $ https://username:PERSONAL_ACCESS_TOKEN@github.com/username/repo.git
- .gitignore: CTRL + Shift + P
- Env vars: $ pip install django-environ

# 🔐 Authentication & Users

سیستم auth پیش‌فرض Django
user model
login / logout
custom user model (خیلی مهم)

💡 اشتباه رایج:

تغییر user model بعد از migrate ❌

# 🧠 Views (Logic Layer)

function-based vs class-based views
generic views
best practice برای تمیز نوشتن view ها

💡 نکته حرفه‌ای:

separation of concerns (business logic vs view)

# 🌐 URLs & Routing

path vs re_path
dynamic routes
modular urls per app

# 🎨 Templates (For SSR)

## SSR vs SPA

- NEDDED ACTION

## Django Templating Language

- All web frameworks need a way to generate HTML dynamically, and the most common approach is to use templates that contain static content and a special syntax for inserting dynamic content.

```HTML
{% comment %}This is just a comment.{% endcomment %}
```

## Template Context

- Whenever a django template is rendered -> a context is created -> a dictionary-like object with variable names for keys and variable values as values
- You pass the context like:

```python
from django.shortcuts import render

def about_page_view(request):
    context = {"name": "Alice"}
    return render(request, "pages/about.html", context)
```

- and use it in the template like:

```HTML
<p>My name is {{ name }}.</p>
```

# 🔌 Django REST Framework

چرا DRF؟
serializer ها
APIView vs ViewSet
routers
authentication:
JWT
Session

💡 نکات حرفه‌ای:

validation
nested serializers
pagination

# 🧪 Testing

## Unit vs Integration Test

- Unit tests check a piece of functionality in isolation, while Integration tests check multiple linked pieces.
- Unit tests run faster and are easier to maintain since they focus on only a tiny amount of code. Integration tests are slower and harder to maintain since a failure doesn’t point you in the specific direction of the cause.
- Most developers focus on writing many unit tests and a small number of integration tests.

## Django Testing Framework

- The Python standard library contains a built-in testing framework called unittest that uses TestCase instances and a long list of assert methods to check for and report failures.
- Django’s testing framework provides several extensions on top of Python’s unittest.TestCase base class. These include a test client for making dummy Web browser requests, several Django-specific additional assertions, and four test case classes:
  - SimpleTestCase: when a DB is unnecessary
  - TestCase: when you want to test the DB
  - TransactionTestCase: test DB transactions directly
  - LiveServerTestCase: launches a live server thread for testing with browser-based tools like Selenium
- All tests must start with the name test\_ in order to be run by Django

- To run tests:

```bash
python manage.py test
```

# ⚡ Performance Optimization

query optimization
caching (Redis)
database indexing
N+1 problem

# 🔒 Security

CSRF
XSS
SQL Injection
Django security features

# 📦 Static & Media Files

- Static assets like CSS, JavaScript, and images -> a core component of any modern web app

- For local development the Django web server automatically serves static files and minimal configuration is required.

- STATIC_URL -> refering to http://127.0.0.1:8000/static/

- In a production environment it is far more efficient to combine all static files into one location and serve that in a single, larger HTTP request -> do this by built-in management command `collectstatic`

- STATIC_ROOT -> sets the absolute location of these collected files

- When collecstatic is run locally it will combine all available static files as defined by STATICFILES_DIRS and place them within a directory as defined by STATIC_ROOT.

- Another major source of bottlenecks in a website is loading front-end assets. CSS and JavaScript can become quite large and therefore tools like django-compressor can help to minimize their size.

- The recommended approach is to use the very popular django-storages package alongside a dedicated CDN like S3

# ⚙️ Background Tasks

Celery + Redis
cron jobs

# 🧱 Project Structure (Real-world)

بهترین structure برای پروژه واقعی
separation:
services/
repositories/
utils/

💡 اینجا خیلی می‌تونی متفاوت باشی از بقیه

# 🔗 Third-party Packages

django-filter
django-allauth
drf-yasg (Swagger)
django-cors-headers

# 🚀 Deployment (Production)

environment variables
DEBUG=False
allowed hosts
Deployment options:
VPS (Ubuntu + Gunicorn + Nginx)
Docker
PaaS (Render / Railway / Liara)

💡 خیلی مهم:

static files config
media files config

1. environ.Env(...)

This creates the env reader and can define a scheme: variable name → cast type + default value.

import environ

env = environ.Env(
DEBUG=(bool, False),
SECRET_KEY=(str, ""),
ALLOWED_HOSTS=(list, []),
)

- SECRET_KEY is a random 50 character string generated each time startproject is run

- if your SECRET_KEY includes a dollar sign, $, then you need to add an additional dollar sign, $$ in docker-compose.

- When DEBUG is set to False it is required to add a setting for ALLOWED_HOSTS, which
  controls the specific hosts or domains that can access the website.

Officially, Env accepts \*\*scheme, meaning keyword arguments like DEBUG=(bool, False). This lets you avoid passing cast and default every time you read that variable.

| Argument        | Meaning                                            |
| --------------- | -------------------------------------------------- |
| `var`           | name of the env variable                           |
| `cast`          | convert value to a type, like`bool`, `int`, `list` |
| `default`       | fallback value if env variable does not exist      |
| `parse_default` | whether to also parse/cast the default value       |

# 📊 Monitoring & Logging

logging in Django
error tracking (Sentry)

| Aspect             | Best practice                                                                                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Exceptions         | Raise specific, domain-specific exceptions (e.g. ObjectDoesNotExist, custom ValidationError, BusinessRuleError) instead of generic Exception studygyaan+1                                |
| View layer         | Use try/except around service calls in views to catch expected errors and return consistent responses (especially for APIs) reddit+1                                                     |
| Centralization     | Implement custom exception handling via: - DRF’s exception_handler for APIs reddit+1- Middleware for global web error handling studygyaan+1                                              |
| HTTP status codes  | Return meaningful status codes: 400 for invalid input, 404 for missing resources, 422 for business-rule violations, 500 only for unexpected server errors studygyaan+1                   |
| Error messages     | Provide clear, user-friendly messages that explain the issue and possible solutions, but never expose stack traces, DB queries, or secrets studygyaan+2                                  |
| Logging            | Log all errors with context (user, request, inputs, stack trace) using Django’s logging framework; integrate with monitoring tools like Sentry or Rollbar for production stackoverflow+2 |
| Custom error pages | Define custom 404/500 views (handler404, handler500) that render friendly error templates youtube                                                                                        |
| Validation         | Use serializers/form validation first; let them raise ValidationError for invalid input (DRF auto-return 400) reddit                                                                     |
| Testing            | Write unit and integration tests that verify error paths and that your error responses are correct ittrip                                                                                |

| Technique             | Where it lives                                   | Purpose                                                                       |
| --------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------- |
| Custom middleware     | project/middleware.py (top-level, not in an app) | Global exception catching, logging, consistent responses youtubegeeksforgeeks |
| URL handlers          | project/urls.py                                  | handler404, handler500 for custom error pages youtube                         |
| Exception classes     | project/exceptions.py or utils/exceptions.py     | Domain-specific exceptions like PaymentFailedError medium                     |
| DRF exception_handler | project/api/exception_handler.py                 | Centralized API error formatting (for Django REST Framework) studygyaan+1     |
| Logging config        | project/settings.py                              | Configure loggers, Sentry integration, error email handlers stackoverflow+1   |

# 🧠 Common Mistakes

fat views
bad model design
ignoring indexes
using default user model late
no separation of logic

# 🧭 My Workflow

این مهم‌ترین بخش برای برند شخصیته 👇

چطور پروژه رو شروع می‌کنی
چطور feature اضافه می‌کنی
چطور API design می‌کنی
naming conventions
commit style

# Django for APIs

## Definitions

- API-first approach: separating back-end from front-end
- **Virtual Environment**: allow you to create and manage separate environments for each Python project on the same computer

```bash
python3 -m venv .venv  # creating a VE using venv (which is part of the Python3 standard lib)
```

```bash
source .venv/bin/activate  # activate the VE
```

```bash
deactivate  # deactivate the VE
```

```bash
python -m pip install --upgrade pip  # upgrade pip to latest version
```

### Django Installation

```bash
python -m pip install django  # install the latest version of Django
```

```bash
python -m pip install django-rest-framework  # install the latest version of DRF
```

### Setup Python Formatter for VScode

```bash
python -m pip install black
```

- search for "python formatting provider" in VScode Settings and choose black

## Web APIs

- Web API -> a collection of endpoints that expose certain parts of an underlying database

- internet -> a system of interconnected computer networks that has existed since at least the 1960s

- Tim Berners-Lee invented HTTP at 1989 -> the first standard, universal way to
  share documents over the internet -> ushered in the concept of web pages: discrete documents with a URL, links, and resources such as images, audio, or video.

- URL (Uniform Resource Locator) -> the address of a resource on the internet.

- he basis of all web communication -> request and response -> client (typically a
  web browser but also a native app or really any internet-connected device) requests information and a server responds with a response

- URL components:
  - scheme: http, https, ftp, smtp -> tells the web browser how to access resources at the location

  - hostname: www.hostname.com

  - path (optional): www.hostname.com/path

- Internet Protocol Suite: Once we know the actual URL of a resource, a whole collection of other technologies must work properly (together) to connect the client with the server and load an actual webpage.
  1. browser uses a domain name service (DNS) to translate the domain name “hostname.com” into an IP address

  2. set up a consistent connection with the desired server via the Transmission Control Protocol (TCP) which provides reliable, ordered, and error-checked delivery of bytes between two application:
  - To establish a TCP connection between two computers, a three-way “handshake” occurs between the client and server:
    1. The client sends a SYN asking to establish a connection

    2. The server responds with a SYN-ACK acknowledging the request and passing a connection

    3. The client sends an ACK back to the server confirming the connection parameter

- CRUD HTTP Verbs:

Create <--------------------> POST
Read <--------------------> GET
Update <--------------------> PUT
Delete <--------------------> DELETE

- Endpoints:
  - An endpoints contains data, typically in the JSON format, and also a list of available actions (HTTP verbs).

  - collection -> type of endpoint which returns multiple data resources

  - resource -> returns a single item

- HTTP (Hyper Text Transfer Protocol):
  - HTTP is a request-response protocol between two computers that have an existing TCP connection.

  - Every HTTP message consists of a status line, headers, and optional body data:

    ```
      Response/request line
      Headers...

      (optional) Body
    ```

  - HTTP request:

    ```
      GET / HTTP/1.1
      Host: google.com
      Accept_Language: en-US
    ```

    The top line -> request line, specifies the HTTP method to use (GET), the path (/), and the specific version of HTTP to use (HTTP/1.1)

    The two subsequent lines are HTTP headers: Host is the domain name and Accept_Language is the language to use

  - HTTP response:

    ```
      HTTP/1.1 200 OK
      Date: Mon, 24 Jan 2022 23:26:07 GMT
      Server: gws
      Accept-Ranges: bytes
      Content-Length: 13
      Content-Type: text/html; charset=UTF-8
      Hello, world!
    ```

    The top line is the response line and it specifies that we are using HTTP/1.1. The status code 200 OK indicates the request by the client was successful

    The next five lines are HTTP headers. And finally, after a line break, there is our actual body content of “Hello, world!”

- Status Codes
  - 2xx Success: the action requested by the client was received, understood, and accepted
  - 3xx Redirection: the requested URL has moved
  - 4xx Client Error: there was an error, typically a bad URL request by the client
  - 5xx Server Error: the server failed to resolve a request

  - 00 (OK), 201 (Created), 301 (Moved Permanently), 404 (Not Found), and 500 (Server Error)

- Statelessness
  - HTTP -> stateless protocol -> each request/response pair is completely independent of the previous one, no stored memory of past interactions

  - Statelessness brings a lot of benefits to HTTP. Since all electronic communication systems have signal loss over time, if we did not have a stateless protocol, things would constantly break if one request/response cycle didn’t go through. As a result, HTTP is known as a very resilient distributed protocol.

  - managing state is really, really important in web applications. State is how a website remembers that you’ve logged in and how an e-commerce site manages your shopping cart

- REST (REpresentational State Transfer)
  - api architecture first proposed in 2000 by Roy Fielding
  - an approach to building APIs on top of the HTTP protocol

  - very RESTful API (min requirement):
    - is stateless, like HTTP
    - supports common HTTP verbs (GET, POST, PUT, DELETE, etc.)
    - returns data in either the JSON or XML format

## Django Rest Framework

- In traditional Django views are used to customize what data to send to the templates. Django REST Framework views are similar except the end result is serialized data in JSON format, not the content for a web page!

- A serializer translates complex data like querysets and model instances into a format that is easy to consume over the internet, typically JSON. It is also possible to “deserialize” data, literally the same process in reverse, whereby JSON data is first validated and then transformed into a dictionary.

- What’s the difference between id and pk? They both refer to a field automatically added to Django models by the ORM. id is a built-in function from the Python standard library while pk comes from Django itself.

- The id is a model field automatically set by Django internally to auto-increment. So the first book has an id of 1, the second entry of 2, and so on. This is also, by default, treated as the primary key pk of a model. However it’s possible to manually change what the primary key is for a model. It doesn’t have to be id, but could be something like object_id depending on the use case. Additionally Python has a built-in id() object which can sometimes cause confusion and/or bugs.

## Primary Key

### Slug vs UUIDs

- Using the pk field in the URL of our DetailView is quick and easy, but not ideal for a real-world project. The pk is currently the same as our auto-incrementing id. Among other concerns, it tells a potential hacker exactly how many records you have in your database; it tells them exactly what the id is which can be used in a potential attack; and there can be synchronization issues if you have multiple front-ends.

- slug -> a newspaper term for a short label for something that is often used in URLs

- The main challenge with slugs is handling duplicates, though this can be solved by adding random strings or numbers to a given slug field. The synchronization issue remains though.

- A better approach is to use a UUID (Universally Unique IDentifier) which Django now supports via a dedicated UUIDField

```py
id = models.UUIDField(
  primary_key=True,
  default=uuid.uuid4,
  editable=False
)
```

### Foreign Key

- one-to-one relationship -> the simplest kind, like country-flag or person-passport, In practice one-to-one relationships are rare

- one-to-many relationship -> more common and is the default foreign key setting within
  Django, like a restaurant where one customer can place many orders

- many-to-many relationship like doctors and patients or employees and tasks

- Normalization -> the process of structuring a relational database

### Generic Views

- ListAPIView -> read-only endpoint collection
- RetrieveAPIView -> read-only single endpoint
- ListCreateAPIView -> read-write endpoint
- RetrieveUpdateDestroyAPIView -> read, updated, or delete endpoint

### Permissions (Authorization)

- As a general strategy, it is a good idea to set a strict project-level permissions policy such that only authenticated users can view the API. Then make view-level or custom permissions more accessible as needed on specific API endpoints.

#### Project-Level Permissions

- DRF built-in configs (DEFAULT_PERMISSION_CLASSES):
  - AllowAny: any user, authenticated or not, has full access
  - IsAuthenticated: only authenticated, registered users have access
  - IsAdminUser: only admins/superusers have access
  - IsAuthenticatedOrReadOnly: unauthorized users can view any page, but only authenticated users have write, edit, or delete privileges

#### View-Level Permissions

```py
from rest_framework import generics, permissions
from .models import Post
from .serializers import PostSerializer

class PostList(generics.ListCreateAPIView):
  queryset = Post.objects.all()
  serializer_class = PostSerializer

class PostDetail(generics.RetrieveUpdateDestroyAPIView):
  permission_classes = (permissions.IsAdminUser,)
  queryset = Post.objects.all()
  serializer_class = PostSerializer
```

#### Custom Permissions

- For a custom permission class you can override one or both of BasePermission method. has_permission works on list views while detail views execute both: first has_permission and then, if that passes, has_object_permission. It is strongly advised to always set both methods explicitly because each defaults to True, meaning they will allow access implicitly unless set explicitly.

```py
from rest_framework import permissions

class IsAuthorOrReadOnly(permissions.BasePermission):
  def has_permission(self, request, view):
    # Authenticated users only can see list view
    if request.user.is_authenticated:
      return True
    return False

  def has_object_permission(self, request, view, obj):
    # Read permissions are allowed to any request so we'll always
    # allow GET, HEAD, or OPTIONS requests
    if request.method in permissions.SAFE_METHODS:
      return True
    # Write permissions are only allowed to the author of a post
    return obj.author == request.user

```

### User Authentication

- Within a traditional, monolithic Django website authentication is simpler and involves a session-based cookie pattern which we will review below. But with an API things are a bit trickier. Remember that HTTP is a stateless protocol so there is no built-in way to remember if a user is authenticated from one request to the next. Each time a user requests a restricted resource it must verify itself.

- The solution is to pass along a unique identifier with each HTTP request. Confusingly, there is no universally agreed-upon approach for the form of this identifier and it can take multiple forms. DRF ships with four different built-in authentication options: basic, session, token, and default. And there are many more third-party packages that offer additional features like JSON Web Tokens (JWTs)

#### Basic Auth

- most common form of HTTP authentication -> “Basic” Authentication
- When a client makes an HTTP request, it is forced to send an approved authentication credential before access is granted.

1. Client makes an HTTP request

2. Server responds with an HTTP response containing a 401 (Unauthorized) status code and
   WWW-Authenticate HTTP header with details on how to authorize

3. Client sends credentials back via the Authorization HTTP header

4. Server checks credentials and responds with either 200 OK or 403 Forbidden status code

5. Once approved, the client sends all future requests with the Authorization HTTP header credentials.

<!-- ![Basic Authentication](../../../../../assets/django/basic-authentication.png "Basic Authentication") -->

\*\* Note that the authorization credentials sent are the unencrypted base64 encoded version of `<username>:<password>`.

- The primary advantage of this approach is its simplicity. But there are several major downsides. First, on every single request the server must look up and verify the username and password, which is inefficient. It would be better to do the look up once and then pass a token of some kind that says, this user is approved. Second, user credentials are being passed in clear text—not encrypted at all—over the internet. This is incredibly insecure. Any internet traffic that is not encrypted can easily be captured and reused. Thus basic authentication should only be used via HTTPS, the secure version of HTTP.

#### Session Auth

- Monolithic websites, like traditional Django, have long used an alternative authentication scheme that is a combination of sessions and cookies. At a high level, the client authenticates with its credentials (username/password) and then receives a session ID from the server which is stored as a cookie. This session ID is then passed in the header of every future HTTP request.
  When the session ID is passed, the server uses it to look up a session object containing all available information for a given user, including credentials.
  This approach is stateful because a record must be kept and maintained on both the server (the session object) and the client (the session ID).

1. A user enters their log in credentials (typically username/password)

2. The server verifies the credentials are correct and generates a session object that is then stored in the database

3. The server sends the client a session ID—not the session object itself—which is stored as a cookie on the browser

4. On all future requests the session ID is included as an HTTP header and, if verified by the database, the request proceeds

5. Once a user logs out of an application, the session ID is destroyed by both the client and server

6. If the user later logs in again, a new session ID is generated and stored as a cookie on the client

\*\* The default setting in Django REST Framework is actually a combination of Basic Authentication and Session Authentication. Django’s traditional session-based authentication system is used and the session ID is passed in the HTTP header on each request via Basic Authentication.

- The advantage of this approach is that it is more secure since user credentials are only sent once, not on every request/response cycle as in Basic Authentication. It is also more efficient since the server does not have to verify the user’s credentials each time, it just matches the session ID to the session object which is a fast look up.
  There are several downsides however. First, a session ID is only valid within the browser where log in was performed; it will not work across multiple domains. This is an obvious problem when an API needs to support multiple front-ends such as a website and a mobile app. Second, the session object must be kept up-to-date which can be challenging in large sites with multiple servers. How do you maintain the accuracy of a session object across each server? And third, the cookie is sent out for every single request, even those that don’t require authentication, which is inefficient.
  As a result, it is generally not advised to use a session-based authentication scheme for any API that will have multiple front-ends.

#### Token Auth

- Token-based authentication is stateless: once a client sends the initial user credentials to the server, a unique token is generated and then stored by the client as either a cookie or in local storage. This token is then passed in the header of each incoming HTTP request and the server uses it to verify that a user is authenticated. The server itself does not keep a record of the user, just whether a token is valid or not.

- Cookies vs localStorage
  - Cookies are used for reading server-side information. They are smaller (4KB) in size and automatically sent with each HTTP request. LocalStorage is designed for client-side information. It is much larger (5120KB) and its contents are not sent by default with each HTTP request. Tokens stored in both cookies and localStorage are vulnerable to XSS attacks. The current best practice is to store tokens in a cookie with the httpOnly and Secure cookie flags.

- There are multiple benefits to this approach. Since tokens are stored on the client, scaling the servers to maintain up-to-date session objects is no longer an issue. And tokens can be shared amongst multiple front-ends: the same token can represent a user on the website and the same user on a mobile app. The same session ID can not be shared amongst different front-ends, a major limitation.
  A potential downside is that tokens can grow quite large. A token contains all user information, not just an id as with a session id/session object set up. Since the token is sent on every request, managing its size can become a performance issue.

- Exactly how the token is implemented can also vary substantially. Django REST Frameworks’ built-in TokenAuthentication is deliberately quite basic. As a result, it does not support setting tokens to expire, which is a security improvement that can be added. It also only generates one token per user, so a user on a website and then later a mobile app will use the same token. Since information about the user is stored locally, this can cause problems with maintaining and updating two sets of client information.
  JSON Web Tokens (JWTs) are a newer form of token containing cryptographically signed JSON
  data. JWTs were originally designed for use in OAuth, an open standard way for websites
  to share access to user information without actually sharing user passwords. JWTs can be
  generated on the server with a third-party package like djangorestframework-simplejwt or via a third-party service like Auth0.

### DRF Auth

```py
REST_FRAMEWORK = {
  "DEFAULT_PERMISSION_CLASSES": [
    "rest_framework.permissions.IsAuthenticated",
  ],
  "DEFAULT_AUTHENTICATION_CLASSES": [
    "rest_framework.authentication.SessionAuthentication",
    "rest_framework.authentication.BasicAuthentication",
    # or
    "rest_framework.authentication.TokenAuthentication",
  ],
}
```

- Sessions are used to power the Browsable API and the ability to log in and log out of it. BasicAuthentication is used to pass the session ID in the HTTP headers for the API itself or use tokens to pass authentication credentials back and forth in our HTTP headers.

## Viewsets and Routers

- additional layer of abstraction on top of views and URLs in DRF

- a single viewset -> replace multiple related views

- a router -> work directly with viewsets to automatically generate URL patterns

- DRF has two default routers: SimpleRouter and DefaultRouter

- By using get_user_model we ensure that we are referring to the correct user model, whether it is the default User or a custom user model like CustomUser in our case.

- custom user implementation choices: either extend AbstractUser which keeps the default User fields and permissions or extend AbstractBaseUser which is even more granular, and flexible, but requires more work:
  1. Create a CustomUser model
  2. Update django_project/settings.py
  3. Customize UserCreationForm and UserChangeForm
  4. Add the custom user model to admin.py

```py
from django.contrib.auth import get_user_model

class UserSerializer(serializers.ModelSerializer):
  class Meta:
    model = get_user_model()
    fields = ("id", "username",)
```

```py
# generic views
from rest_framework import generics

class UserList(generics.ListCreateAPIView):
  queryset = get_user_model().objects.all()
  serializer_class = UserSerializer

class UserDetail(generics.RetrieveUpdateDestroyAPIView):
  queryset = get_user_model().objects.all()
  serializer_class = UserSerializer

# OR

# viewset
from rest_framework import viewsets

class UserViewSet(viewsets.ModelViewSet):
  permission_classes = [IsAdminUser]
  queryset = get_user_model().objects.all()
  serializer_class = UserSerializer

# router
# posts/urls.py
from rest_framework.routers import SimpleRouter

router = SimpleRouter()
router.register("users", UserViewSet, basename="users")

urlpatterns = router.urls
```

## Schemas and Documentation

- schema -> a machine-readable document that outlines all available API endpoints, URLs, and the HTTP verbs (GET, POST, PUT, DELETE, etc.)
- documentation is added to a schema that makes it easier for humans to read and consume

- The OpenAPI specification -> current default way to document an API. It describes
  common rules around format for available endpoints, inputs, authentication methods, contact information, and more

- There are two API documentation tools supported by drf-spectacular: Redoc and SwaggerUI

## CORS (Cross-Origin Resource Sharing)

- refers to the fact that whenever a client interacts with an API hosted on a different domain (mysite.com vs yoursite.com) or port (localhost:3000 vs localhost:8000) there are potential security issues.

- CORS requires the web server to include specific HTTP headers that allow for the
  client to determine if and when cross-domain requests should be allowed. Because we are using a SPA architecture the front-end will be on a different local port during development and a completely different domain once deployed!

## CSRF

- Django comes with robust CSRF protection that should be added to forms in any Django template, but with a dedicated React front-end setup this protection isn’t inherently available. Fortunately, we can allow specific cross-domain requests from our frontend by setting CSRF_TRUSTED_ORIGINS

## Deployment Checklist

- add environment variables via environs[django]
- set DEBUG to False
- set ALLOWED_HOSTS
- use environment variable for SECRET_KEY
- update DATABASES to use SQLite locally and PostgreSQL in production
- configure static files and install whitenoise
- install gunicorn for a production web server
- create a requirements.txt file

- For production it is common to swap this out for either Gunicorn311 or uWSGI312. Both offer a performance boost, but Gunicorn is more focused and simpler to implement so it will be our choice.

## Docker

- Docker -> a consistent and shareable developer environment, that can be run either locally on any computer or deployed to any server -> a way to isolate an entire operating system via Linux containers which are a type of virtualization

- How can multiple programmers use the same single machine? By virtualization and specifically virtual machines which are complete copies of a computer system from the operating system on up

- If you rent space on a cloud provider -> typically not providing you with a dedicated piece of hardware -> each client has their virtual machine running on the server, it
  appears to the client as if they have their own server -> This technology is what makes it possible to quickly add or remove servers from a cloud provider.

- What’s the downside to a virtual machine? Size and speed. A typical guest operating system can easily take up 700MB of size. So if one physical server supports three virtual machines, that’s at least 2.1GB of disk space taken up along with separate needs for CPU and memory resources.

- most computers rely on the same Linux operating system, so what if we virtualized from the Linux layer up instead? Wouldn’t that provide a lightweight, faster way to duplicate much of the same functionality? yes

- in recent years Linux containers have become widely popular. For most applications, a virtual machine provides far more resources than are needed and a container is more than
  sufficient. This, fundamentally, is what Docker is: a way to implement Linux containers!

- An analogy we can use here is that of homes and apartments. Virtual Machines are like homes: stand-alone buildings with their own infrastructure including plumbing and heating, as well as a kitchen, bathrooms, bedrooms, and so on. Docker containers are like apartments: they share common infrastructure like plumbing and heating, but come in various sizes that match the exact needs of an owner.

### Virtual Environments vs Containers

- Virtual environments are a way to isolate Python packages -> one computer can run multiple projects locally

- The important distinction between VE and Docker containers is that VE can only isolate Python packages, cannot isolate non-Python software like a PostgreSQL or MySQL

- VE rely on a global, system-level installation of Python, points to an existing Python installation; it does not contain Python itself

- Linux containers go a step further and isolate the entire operating system, not just the Python parts. In other words, we will install Python itself within Docker as well as install and run a production-level database.

- Docker Image -> a read-only template that describes how to create a Docker container

- image is the instructions while the container is the actual running instance of an image -> in the Dockerfile

- an image is the blueprint or set of plans for building an apartment; the container is the actual, fully-built building

- A .dockerignore file is a best practice way to specify certain files and directories that should not be included in a Docker image

- In order to run the container we need a list of instructions in a file called docker-compose.yml
  - create a Dockerfile with custom image instructions
  - add a .dockerignore file
  - build the image
  - create a docker-compose.yml file
  - spin up the container(s)

- Docker containers take up a lot of memory so it’s a good idea to stop them when you’re done using them. Containers are meant to be stateless which is why we use volumes to copy our code over locally where it can be saved.

- whenever you build a new Dockerfile, Docker will automatically check if it can
  use the cached results of previous builds

- Detached mode runs containers in the background, which means we can use a single command line tab without needing a separate one open as well. The downside is that if/when there is an error, the output won’t always be visible.

```bash
docker-compose up -d
```

- Since we’re working within Docker now as opposed to locally we must preface traditional commands with docker-compose exec [service] where we specify the name of the service.

```bash
docker-compose exec web python manage.py createsuperuser
```

- Docker containers are ephemeral meaning when the container stops running all information is lost.

## PostgreSQL

- Django ships with built-in support for five databases: PostgreSQL, MariaDB, MySQL, Oracle, and SQLite.

- How does a programming language connect to the database itself? via a database adapter

- Psycopg -> most popular database adapter for Python

- Note that there are actually two versions of Pyscopg2 available:
  pyscopg2 and pyscopg2-binary. We will use the binary version in this book because it is simpler to use and works just fine for most websites. Using the non-binary version requires multiple additional steps of configuration and is only relevant to truly massive websites. If way down the line you find slowness with your database, investigating pyscopg2 vs psycopg2-binary is a worthy use of time. But starting out it is not.

- there will be two separate containers running within our Docker host: web for the Django local server and db for our PostgreSQL database

```bash
docker-compose exec web python manage.py migrate
```

## Email Service

- Transactional Emails -> occur based on a user action of some kind like email confirmation and password reset

- Marketing Emails -> such as a monthly newsletter

## Media Files

- Fundamentally the difference between static and media files is that we can trust the former, but we definitely can’t trust the latter by default. There are always security concerns when dealing with user-uploaded content. Notably, it’s important to validate all uploaded files to ensure they are what they say they are. There are a number of nasty ways a malicious actor can attack a website that blindly accepts user uploads.

- MEDIA_ROOT -> the absolute file system path to the directory for user-uploaded files
- MEDIA_URL -> the URL we can use in our templates for the files

```py
class Book(models.Model):
  id = models.UUIDField(
    primary_key=True,
    default=uuid.uuid4,
    editable=False
  )
  title = models.CharField(max_length=200)
  author = models.CharField(max_length=200)
  price = models.DecimalField(max_digits=6, decimal_places=2)
  cover = models.ImageField(upload_to="covers/")
```

- If we wanted to allow uploads of a regular file rather than an image file the only difference could be to change ImageField to FileField

- The most important is storing all media files on a dedicated CDN (Content
  Delivery Network) rather than on our own server. Unlike static files, which the developer controls and can trust, media files are user-generated and should always be treated with caution. The popular third-party package django-storages allows for storing Django media files on a service like Amazon’s S3.

- The last recommendation is to look at the third-party django-cleanup package which automatically deletes old files. It can be quite handy

## Basic Filtering

- In Django a QuerySet is used to filter the results from a database model.

- Using filter() is powerful and it’s even possible to chain filters together such as search for all titles that contain “beginners” and “django”. However often you’ll want more complex lookups that can use “OR” not just “AND”; that’s when it is time to turn to Q objects.

- There are several third-party packages with enhanced features such as django-watson or
  django-haystack however, given that we’re using PostgreSQL as the database, we can take
  advantage of its full text search207 and other features which are built into Django itself. A final option is either use an enterprise-level solution like ElasticSearch that must be running on a separate server (not the hardest thing with Docker), or rely on a hosted solution like Swiftype or Algolia.

## Performance

- N+1 Queries problem -> several third-party packages that can be helpful in identifying N+1 issues, most notably nplusone, django-zen-queries, and django-auto-prefetch.

- Reducing SQL queries is one of the first steps when optimizing a Django project. There are two powerful methods included in the Django ORM to help us that can boost performance by creating a single more complex QuerySet rather than multiple, smaller queries:
  - select_related for Foreign Key relationships
  - prefetch_related() for Many to Many relationships

- select_related returns a QuerySet that “follows” foreign-key relationships–either One-to-One or One-to-Many–selecting additional related-object data as needed. Under the hood the Django ORM creates a SQL join and includes the fields of a related object in the SELECT statement, which results in all related objects being included in a single more complex database query.

- prefetch_related performs a separate lookup for each relationship and “joins” them together with Python, not SQL. This allows it to prefetch many-to-many and many-to-one objects, which cannot be done using select_related

- A very useful third-party package is django-extensions226 which comes with a number of Django command extensions. Among them is shell_plus, which automatically loads all app models in the shell. This can save a lot of time over the life of a Django project and makes working with the Django ORM much easier

- Indexing is a common technique for speeding up database performance. It is a separate data structure that allows faster searches and is typically only applied to the primary key in a model. The downside is that indexes require additional space on a disk so they must be used with care.

- Tempting as it is to simply add indexes to primary keys from the beginning, it is better to start without them and only add them later based on production needs. A general rule of thumb is that if a given field is being used frequently, such as 10-25% of all queries, it is a prime candidate to be indexed.

- A cache is an in-memory storing of an expensive calculation. Once executed it doesn’t need to be run again!

- Django has its own cache framework which includes four different caching options in
  descending order of granularity:
  1. The per-site cache is the simplest to set up and caches your entire site.
  2. The per-view cache lets you cache individual views.
  3. Template fragment caching lets you specify a specific section of a template to cache.
  4. The low-level cache API lets you manually set, retrieve, and maintain specific objects in the cache.

- Why not just cache everything all the time? Two big reasons. The first is that cache memory is expensive since it is stored as RAM. Think about the cost of going from 8GB to 16GB of RAM on your laptop vs. 256GB to 512GB of hard drive space! Another is the cache must be “warm,” that is filled with updated content, so depending upon the needs of a site, optimizing the cache so it is accurate, but not wasteful, takes quite a bit of tuning.

- Implementing caching is strictly optional at this point though. Once a website is up and running the need for caching–per site, per page, and so on–will quickly become apparent. As a site grows in size, a dedicated and separate caching server often makes sense. The two most popular options for this are Redis and Memcached which, as of Django 4.0, both come with built-in Django support.

## Security

- The term social engineering refers to the technique of finding individuals with access to a system who will willingly or unwillingly share their login credentials with a bad actor.

- How to update? Django features deprecation warnings that can and should be run for each new release by typing python -Wa manage.py test. It is far better to update from 3.0 to 3.1 to 3.2 and run the deprecation warnings each time rather than skipping multiple versions.

- There is a command we can run to automate Django’s recommendations, python manage.py check --deploy, that will check if a project is deployment ready. It uses the Django system check framework which can be used to customize similar commands in mature
  projects.

### SQL Injection

- When a malicious user can execute arbitrary SQL code on a database. Consider a log in form on a site. What happens if a malicious user instead types DELETE from users WHERE user_id=user_id? If this is run against the database without proper protections it could result in the deletion of all user records! Fortunately the Django ORM automatically sanitizes user inputs by default when constructing querysets to prevent this type of attack. Where you need to be careful is that Django does provide
  the option to execute custom sql or raw queries. These should both be used with extreme
  caution since they could open up a vulnerability to SQL injection.

### XSS

- Cross-site scripting (XSS) is another classic attack that occurs when an attacker is able to inject small bits of code onto web pages viewed by other people. This code, typically JavaScript, if stored in the database will then be retrieved and displayed to other users.

- To prevent an XSS attack Django templates automatically escape specific characters that are potentially dangerous including brackets (< and >), single quotes ', double quotes ", and the ampersand &. There are some edge cases where you might want to turn autoescape off but this should be used with extreme caution.

### Cross-Site Request Forgery (CSRF)

- When a user logs in to a website, let’s call it a banking website for illustration purposes, the server sends back a session token for that user. This is included in the HTTP Headers of all future requests and authenticates the user. But what happens if a malicious actor somehow obtains access to this session token?

- For example, consider a user who logs into their bank in one browser tab. Then in another tab they open their email and click on an email link from a malicious actor. This link looks legitimate, but in fact it is pointing to the user’s bank which they are still logged into! So instead of leaving a blog comment on this fake site, behind the scenes the user’s credentials are used to transfer money from their account to the hacker’s account.

- In practice there are multiple ways to obtain a user’s credentials via a CSRF attack, not just links, but hidden forms, special image tags, and even AJAX requests.

- Django provides CSRF protection by including a random secret key both as a cookie via CSRF Middleware and in a form via the csrf_token template tag. A 3rd party website will not have access to a user’s cookies and therefore any discrepancy between the two keys causes an error.

- A good rule of thumb is whenever you have a form on your site, think about whether you need to include the csrf_token tag in it. Most of the time you will!

### Clickjacking Protection

- Clickjacking is yet another attack where a malicious site tricks a user into clicking on a hidden frame. An internal frame, known as an iframe, is commonly used to embed one website within another. For example, if you wanted to include a Google Map or YouTube video on your site you would include the iframe tag that puts that site within your own. This is very convenient.
  But it has a security risk which is that a frame can be hidden from a user. Consider if a user is already logged into their Amazon account and then visits a malicious site that purports to be a picture of kittens. The user clicks on said malicious site to see more kittens, but in fact they click an iFrame of an Amazon item that is unknowingly purchased. This is but one example of clickjacking.

- To prevent against this Django comes with a default clickjacking middleware that sets a X-Frame-Options HTTP header that indicates whether a resource is allowed to load within a frame or iframe.

### HTTPS/SSL

- All modern websites should use HTTPS, which provides encrypted communication between
  a client and server. HTTP (Hypertext Transfer Protocol) is the backbone of the modern web, but it does not, by default, have encryption.

- The “s” in HTTPS refers to its encrypted nature first due to SSL (Secure Sockets Layer) and these days its successor TLS (Transport Layer Security). With HTTPS enabled, which we will do in our deployment chapter, malicious actors can’t sniff the incoming and outgoing traffic for data like authentication credentials or API keys.

### HTTP Strict Transport Security (HSTS)

- HTTP Strict Transport Security (HSTS) is a security policy that lets our server enforce that web browsers should only interact via HTTPS by adding a Strict-Transport-Security header.

- In settings.py:
  - The SECURE_HSTS_SECONDS setting is set to 0 by default but the greater the better for security purposes. We will set it to the recommended 30 days, or 2,592,000 seconds, in our project.

  - SECURE_HSTS_INCLUDE_SUBDOMAINS forces subdomains to use SSL. We will set it to True in production.

  - SECURE*HSTS_PRELOAD only has an effect when there is a non-zero value for SECURE_HSTS*-SECONDS, but since we just set one, we’ll need to set this to True.

### Secure Cookies

- An HTTP Cookie is used to store information on a client’s computer such as authentication credentials. This is necessary because the HTTP protocol is stateless by design: there’s no way to tell if a user is authenticated other than including an identifier in the HTTP Header!

### PaaS vs IaaS

- The first question is whether to use a Platform-as-a-Service (PaaS) or Infrastructure-as-a-Service (IaaS). A PaaS is an opinionated hosting option that handles much of the initial configuration and scaling needed for a website. Popular examples include Heroku,PythonAnywhere, and Dokku among many others. While a PaaS costs more money upfront than an IaaS it saves an incredible amount of developer time, handles security updates automatically, and can be quickly scaled.

- An IaaS by contrast provides total flexibility and is typically cheaper, but it requires a high degree of knowledge and effort to properly set up. Prominent IaaS options include DigitalOcean, Linode, Amazon EC2, and Google Compute Engine among many others.

## Advanced Topics

- Pagination is a helpful way to control how data is displayed on individual API
  endpoints.

- Filtering also becomes necessary in many projects especially in conjunction with
  the excellent django-filter library.

- Throttling is often necessary on APIs as a more advanced form of permissions. For example, the public-facing side of the API might have restrictive limits for unauthenticated requests while authenticated requests face much more lenient throttling.

- The final additional area to explore is caching of the API for performance reasons. This works in a very similar manner to how caching is handled on traditional Django projects.

## Interesting To Know

- Django was initially created in the fall of 2003 at the Lawrence Journal-World newspaper.
- Named after the famous jazz guitarist Django Reinhardt.
- Originaly a newspaper content management system (CMS).
- Released as a free, open-source project in July 2005.
- Django is hosted on the Python Package Index (PyPI) , a central repository for most Python packages.
- Command line interface (CLI) is a text-only interface
- Other terms refer to CLI:
  - Console: text-based app
  - Shell: program that runs commands on the underlying OS
  - Prompt: where commands are typed and run, $ for Linux prompt, > for Windows and % for macOS
  - Terminal: program that opens up a new window to access CL, built-in terminal on mac & linux
  - PowerShell: built-in terminal & shell on windows
