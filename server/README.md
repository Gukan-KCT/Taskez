# Taskez — Phase 1 Backend

A beginner-friendly Node.js, Express, and PostgreSQL REST API for managing tasks.

## Project Structure

```text
server/
  src/
    db/
      database.js   # PostgreSQL connection pool
      schema.sql    # SQL to create the tasks table
    routes/
      taskRoutes.js # Task CRUD endpoints
    server.js       # Express app entry point
  .env              # Local environment variables (ignored by Git)
  .env.example      # Example environment variables
  .gitignore
  package.json
  README.md
```

## Installation & Setup

1. Install dependencies:
   ```bash
   cd server
   npm install
   ```

2. Create your `.env` file from `.env.example` and set your PostgreSQL credentials:
   ```bash
   cp .env.example .env
   ```

3. Start PostgreSQL, create the database, and create the `tasks` table:
   ```bash
   sudo systemctl start postgresql
   createdb -U postgres taskez
   psql -U postgres -d taskez -f src/db/schema.sql
   ```

4. Start the server:
   ```bash
   npm start
   ```

## Request Flow

```text
Client (curl / Postman)
  → Express Route (server.js → taskRoutes.js)
  → Database Query (pool.query with $1, $2 parameters)
  → PostgreSQL (tasks table)
  → Response (JSON + HTTP status code)
```

## API Endpoints

### Health Check
- **GET** `/`
- **Response (`200 OK`)**:
  ```json
  { "status": "ok", "message": "Task Manager API is running" }
  ```

### Create a Task
- **POST** `/api/tasks`
- **Body**:
  ```json
  { "title": "Learn PostgreSQL", "description": "Connect Express to pg" }
  ```
- **Response (`201 Created`)**:
  ```json
  {
    "id": 1,
    "title": "Learn PostgreSQL",
    "description": "Connect Express to pg",
    "completed": false,
    "created_at": "2026-12-15T11:00:00.000Z"
  }
  ```

### View All Tasks
- **GET** `/api/tasks`
- **Response (`200 OK`)**: Array of task objects.

### View One Task by ID
- **GET** `/api/tasks/:id`
- **Response (`200 OK`)**: Single task object, or `400` (invalid ID) / `404` (not found).

### Update a Task
- **PUT** `/api/tasks/:id`
- **Body**:
  ```json
  { "title": "Updated title", "description": "Updated description", "completed": false }
  ```
- **Response (`200 OK`)**: Updated task object.

### Mark Completed / Incomplete
- **PATCH** `/api/tasks/:id`
- **Body**:
  ```json
  { "completed": true }
  ```
- **Response (`200 OK`)**: Updated task object.

### Delete a Task
- **DELETE** `/api/tasks/:id`
- **Response (`200 OK`)**:
  ```json
  { "message": "Task deleted.", "task": { ... } }
  ```
