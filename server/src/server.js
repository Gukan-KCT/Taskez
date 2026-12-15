import 'dotenv/config';
import express from 'express';
import taskRoutes from './routes/taskRoutes.js';

// Create the Express application instance
const app = express();

// Choose a port for the server to listen on
const PORT = process.env.PORT || 3000;

// Middleware: parse incoming JSON request bodies so req.body is available
app.use(express.json());

// Health-check route: responds when someone sends a GET request to "/"
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Task Manager API is running',
  });
});

// Mount all task routes under /api/tasks
app.use('/api/tasks', taskRoutes);

// Start the server and listen for incoming HTTP requests
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
