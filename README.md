# Backend Task API

This is a RESTful API for a backend task that includes functionalities for user authentication, item management, and order processing. The project is built with Node.js, Express, and TypeScript, and it uses MongoDB as its database.

## Features

-   **User Authentication**: Secure signup and login using JSON Web Tokens (JWT).
-   **Item Management**: CRUD operations for items.
-   **Order Management**: Create, view, and manage orders.
-   **Role-Based Access Control**: Differentiated access for regular users and admins.
-   **Robust Error Handling**: Informative and standardized error responses.
-   **Input Validation**: Secure handling of all incoming data.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites (Local Setup)

-   [Node.js](https://nodejs.org/) (v18 or later)
-   [npm](https://www.npmjs.com/)
-   [MongoDB](https://www.mongodb.com/) (running instance, local or cloud)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone 
    cd backend-task
    ```

2.  **Install dependencies (for local setup only):**
    If you are not using Docker, install the dependencies locally.
    ```bash
    npm install
    ```

3.  **Create an environment file:**
    Create a `.env` file in the root of the project and add the following environment variables.

    ```env
    # Server Port
    PORT=4000

    # MongoDB Connection URI
    # For local setup: MONGO_URI=mongodb://localhost:27017/your_db_name
    # For Docker setup: MONGO_URI=mongodb://mongo:27017/your_db_name
    MONGO_URI=mongodb://localhost:27017/your_db_name

    # JWT Secrets
    JWT_ACCESS_SECRET=your_super_secret_access_key
    JWT_REFRESH_SECRET=your_super_secret_refresh_key
    ```

--- 

## Running the Application

### With Docker (Recommended)

This is the easiest way to get the application and database running.

**Prerequisites:**
-   [Docker](https://www.docker.com/)
-   [Docker Compose](https://docs.docker.com/compose/)

**Steps:**
1.  Ensure your `.env` file is created and the `MONGO_URI` is set for the Docker environment (e.g., `mongodb://mongo:27017/your_db_name`).
2.  Run the following command from the project root:
    ```bash
    docker-compose up --build
    ```
    -   The `--build` flag rebuilds the images if there are any changes.
    -   Add the `-d` flag to run the containers in the background (`docker-compose up --build -d`).

### Local Development

The server will run with `ts-node-dev`, which automatically restarts on file changes.

```bash
npm run dev
```

### Production Mode (Local)

This will build the TypeScript code into JavaScript in the `dist` folder and start the server.

```bash
npm run build
npm start
```

---

## Docker Compose Explained

The `docker-compose.yml` file sets up the entire development environment in a coordinated way. It defines two main services: `backend` and `mongo`.

### `backend` Service
-   **`build: .`**: Builds a Docker image from the `Dockerfile` in the current directory.
-   **`ports: - "4000:4000"`**: Maps port 4000 on your local machine to port 4000 inside the container, allowing you to access the API.
-   **`env_file: - .env`**: Loads environment variables from your `.env` file into the container. This is how the application gets its configuration.
-   **`depends_on: - mongo`**: Ensures that the `mongo` service starts before the `backend` service, preventing connection errors on startup.

### `mongo` Service
-   **`image: mongo:latest`**: Uses the official MongoDB image from Docker Hub.
-   **`ports: - "27017:27017"`**: Maps the MongoDB port, allowing you to connect to the database from your local machine if needed (e.g., with MongoDB Compass).
-   **`volumes: - mongo_data:/data/db`**: This is crucial for data persistence. It maps a named volume (`mongo_data`) to the directory where MongoDB stores its data inside the container. This ensures your data is not lost even if the container is removed and recreated.

This setup creates an isolated network where the `backend` container can reach the `mongo` container using its service name as a hostname. This is why the `MONGO_URI` in the `.env` file must be set to `mongodb://mongo:27017/your_db_name` when running with Docker.

---

## API Endpoints

### Authentication (`/auth`)

-   `POST /auth/signup`: Register a new user.
    -   **Body**: `{ "displayName": "John Doe", "email": "john@example.com", "password": "password123" }`
-   `POST /auth/login`: Log in a user and receive access and refresh tokens.
    -   **Body**: `{ "email": "john@example.com", "password": "password123" }`
-   `POST /auth/refresh-token`: Get a new access token using a refresh token.
    -   **Body**: `{ "refreshToken": "your_refresh_token" }`

### Profile (`/profile`)

-   `GET /profile`: Get the profile of the currently authenticated user.
    -   **Requires**: Authentication (Bearer Token)

### Items (`/items`)

-   `GET /`: Get a list of all items.
-   `POST /`: Create a new item.
    -   **Requires**: Authentication
    -   **Body**: `{ "name": "New Item", "description": "Item Description" }`
-   `PUT /:id`: Update an existing item.
    -   **Requires**: Authentication
-   `DELETE /:id`: Delete an item.
    -   **Requires**: Authentication

### Orders (`/orders`)

-   `GET /`: Get a list of orders for the authenticated user.
-   `POST /`: Create a new order.
    -   **Requires**: Authentication
    -   **Body**: `{ "itemId": "item_id", "quantity": 2 }`
-   `PUT /:id/status`: Update the status of an order.
    -   **Requires**: Admin Authorization
    -   **Body**: `{ "status": "Shipped" }`
-   `DELETE /:id`: Delete an order.
    -   **Requires**: Authentication

## Security

-   **Authentication**: Endpoints are protected using JWT. The access token must be included in the `Authorization` header as a `Bearer` token.
-   **Authorization**: Certain routes (e.g., updating order status) are restricted to admin users via the `authorizeAdmin` middleware.
-   **Password Hashing**: User passwords are securely hashed using `bcrypt` before being stored.
-   **Input Validation**: All incoming request bodies are validated using `express-validator` to prevent invalid or malicious data.

## Error Handling

The API provides clear, standardized error responses.
-   **Validation Errors**: Return a `400 Bad Request` status with a detailed list of errors.
-   **Authentication/Authorization Errors**: Return a `401 Unauthorized` or `403 Forbidden` status.
-   **Server Errors**: Return a `500 Internal Server Error` for unexpected issues.

## Technology Stack

-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB with Mongoose
-   **Language**: TypeScript
-   **Authentication**: JSON Web Tokens (JWT), bcrypt
-   **Validation**: express-validator
