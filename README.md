Express.js Backend Application – Architecture and Working Process
Introduction

This project demonstrates the basic implementation of a backend server using Node.js and Express.js. Express is a lightweight web framework used to build APIs and handle HTTP requests such as GET and POST. The application creates a server that listens for requests, processes them using middleware and routes, and sends responses back to the client.

Project Architecture

The project follows a simple backend structure where the server file manages routing, middleware, and data handling. The folder structure is organized to separate the server logic and the data source.

Project Structure
backend-project
│
├── middleware1.js
├── Nodejs
│     └── data.json
├── package.json
└── node_modules

middleware1.js
This is the main server file where the Express application is created. It contains middleware configuration, route definitions, and server startup logic.

data.json
This file stores sample JSON data which can be returned to the client through API routes.

package.json
This file is automatically created using npm init and stores information about the project and its dependencies.

node_modules
This folder contains all installed packages, including the Express framework.

Server Creation Process

The server is created by importing the Express library and initializing an Express application instance. This instance acts as the core object that manages routing, middleware, and request handling.

First, the Express module is imported into the project using the require() function. After importing Express, an application instance is created using express(). This instance is stored in a variable called app, which is used to define routes and middleware for the server.

Middleware Implementation

Middleware is a function that runs between the client request and the server response. It processes incoming requests before they reach the route handler.

In this project, two middleware functions are used:

express.json() – This middleware parses incoming JSON data from client requests.

express.urlencoded() – This middleware parses form data sent through HTTP requests.

These middleware functions ensure that the server can read and process data sent by the client through POST requests. Without middleware, the request body would appear as undefined.

Data Handling

The project uses two sources of data:

Static JSON data loaded from the data.json file.

Dynamic data storage using a JavaScript array called savedata.

The savedata array temporarily stores data received through POST requests. Whenever a client sends data to the server, the server pushes the request body into this array and logs it in the terminal.

Routing System

Routing is the process of defining how the server responds to client requests for specific URLs.

In this application, several routes are defined.

The /home route is a GET request that returns the contents of the data.json file to the client. This allows the browser to retrieve static data stored in the project.

The /about route is another GET request that sends a simple HTML message to the browser.

The /home/post route is used to handle POST requests. When a client sends data to this route, the server reads the data from the request body, stores it inside the savedata array, prints it in the terminal, and sends the same data back as a response.

Another GET route for /home/post is created so that users can view all stored POST data in the browser.

Server Execution

After configuring routes and middleware, the server is started using the app.listen() function. This function tells the Express application to listen for incoming requests on a specific port number.

In this project, the server runs on port 8000, which means it can be accessed using the URL:

http://localhost:8000

Once the server starts successfully, a message appears in the terminal indicating that the server is listening on port 8000.

Request Flow Architecture

The request processing flow in this Express application follows a simple sequence.

Client (Browser / Postman)
        ↓
HTTP Request
        ↓
Express Server
        ↓
Middleware Processing
        ↓
Route Handler
        ↓
Data Processing
        ↓
Response Sent to Client

First, the client sends an HTTP request to the server. The request then passes through middleware functions that process the request data. After middleware processing, the request reaches the appropriate route handler. The route performs the required logic, such as retrieving or storing data, and then sends a response back to the client.

Testing the Application

The application can be tested using tools like Postman or a web browser.

To test the POST route, a POST request is sent to:

http://localhost:8000/home/post

The client sends JSON data in the request body, such as a name and course. The server receives this data, stores it in the array, logs it in the terminal, and returns the same data as a response.

To view stored data, the user can open the browser and visit:

http://localhost:8000/home/post

This route returns all the data stored in the server during POST requests.
