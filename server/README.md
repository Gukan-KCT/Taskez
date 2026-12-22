# Taskez — Phase 1 Backend

A simple Node.js and Express backend for managing tasks. Tasks are stored in memory and are cleared whenever the server restarts.
Every endpoint uses only **GET** (to read data) and **POST** (to create, update, or delete data).

## Project Structure

```text
server/
  src/
    routes/
      taskRoutes.js # All GET and POST routes for tasks
    server.js       # Starts the Express server
  .gitignore
  package.json
  README.md
```

## Setup

1. Install packages:
   ```bash
   cd server
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

The server runs at `http://localhost:5555`.

## How a Request Works

```text
Client (Postman / curl)
  → server.js
  → taskRoutes.js
  → in-memory task list
  → JSON response sent back to the client
```

## API Endpoints

### Health Check
- **GET** `/`
- **Response (`200`)**:
  `Working`

### Create a Task
- **POST** `/api/tasks`
- **Body**:
  ```json
  { "title": "Try the API", "description": "Tasks are temporary for now" }
  ```
- **Response (`201`)**: The new task object.

### View All Tasks
- **GET** `/api/tasks`
- **Response (`200`)**: A list (array) of all tasks.

### View One Task by ID
- **GET** `/api/tasks/:id`
- **Response (`200`)**: One task object, or `400` (bad ID) / `404` (not found).

### Update a Task
- **POST** `/api/tasks/:id/update`
- **Body** (`description` and `completed` are optional):
  ```json
  { "title": "Updated title", "description": "Updated description", "completed": false }
  ```
- **Response (`200`)**: The updated task object.

### Mark Completed / Incomplete
- **POST** `/api/tasks/:id/status`
- **Body**:
  ```json
  { "completed": true }
  ```
- **Response (`200`)**: The updated task object.

### Delete a Task
- **POST** `/api/tasks/:id/delete`
- **Response (`200`)**:
  ```json
  { "message": "Task deleted.", "task": { ... } }
  ```
