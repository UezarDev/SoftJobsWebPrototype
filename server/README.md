# Soft Jobs Backend

This is the backend server for the Soft Jobs platform, built with Node.js, Express, and PostgreSQL. It handles user registration, authentication (via JWT), and secure profile management.

## Features

- **User Registration**: `POST /usuarios` with password hashing using `bcrypt`.
- **Authentication**: `POST /login` returns a JWT token for valid credentials.
- **Secure Profile**: `GET /usuarios` retrieves authenticated user data using the JWT from the `Authorization` header.
- **Middleware**: Includes logging, credential validation, and JWT verification.
- **Error Handling**: Centralized error management and consistent response formats.

## Setup

1.  **Database**:
    Ensure you have PostgreSQL installed and a database named `softjobs` exists. Run the following SQL to create the table:
    ```sql
    CREATE TABLE usuarios ( id SERIAL, email VARCHAR(50) NOT NULL, password VARCHAR(60) NOT NULL, rol VARCHAR(25), lenguage VARCHAR(20) );
    ```

2.  **Server Installation**:
    Navigate to the `server` directory and install dependencies:
    ```bash
    cd server
    npm install
    ```

3.  **Environment Variables**:
    Create a `.env` file in the `server` directory with the following content:
    ```env
    PORT=3000
    DB_HOST=localhost
    DB_USER=your_postgres_user
    DB_PASSWORD=your_postgres_password
    DB_DATABASE=softjobs
    JWT_SECRET=your_secret_key
    ```

4.  **Run the Server**:
    Start the server with:
    ```bash
    node index.js
    ```

## Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/usuarios` | Register a new user | No |
| POST | `/login` | Login and get JWT | No |
| GET | `/usuarios` | Get user profile | Yes (JWT) |
