# Soft Jobs Full-Stack Platform

Platform designed to help junior developers find small projects and build professional experience. 

## Project Structure

This repository is divided into two main parts:

- **Frontend**: A React application located in the root directory.
- **Backend (Server)**: An Express/PostgreSQL API located in the `/server` directory.

## Prerequisites

- Node.js (v18+ recommended)
- PostgreSQL
- Npm

## Getting Started

### 1. Database Setup
Create a PostgreSQL database named `softjobs` and run the following command:
```sql
CREATE TABLE usuarios ( id SERIAL, email VARCHAR(50) NOT NULL, password VARCHAR(60) NOT NULL, rol VARCHAR(25), lenguage VARCHAR(20) );
```

### 2. Backend Configuration
1. Navigate to the server folder: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example` and fill in your credentials.
4. Start the server: `node index.js`

### 3. Frontend Configuration
1. Return to the root directory: `cd ..`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`

## Available Endpoints (Backend)

- `POST /usuarios`: User registration.
- `POST /login`: Authentication and JWT generation.
- `GET /usuarios`: Secure profile retrieval (requires JWT).
