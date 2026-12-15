import express from 'express';

// Create the Express application instance
const app = express();

// Choose a port for the server to listen on
const PORT = 3000;

// Health-check route: responds when someone sends a GET request to "/"
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Task Manager API is running',
  });
});

// Start the server and listen for incoming HTTP requests
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
