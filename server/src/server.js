import 'dotenv/config';
import express from 'express';
import taskRoutes from './routes/taskRoutes.js';

const app = express();
const PORT = 1111;

// Lets Express read JSON data sent in POST requests (req.body)
app.use(express.json());

// Basic GET route to check if the server is running
app.get('/', (req, res) => {
  res.send("Working")
});

// Send all /api/tasks requests to taskRoutes.js
app.use('/api/tasks', taskRoutes);

// Start the server
app.listen(PORT, () => {
  console.log('Server is running on http://localhost:' + PORT);
});