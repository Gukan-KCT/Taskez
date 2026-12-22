import express from 'express';

// Router lets us keep all /api/tasks routes in this file
const router = express.Router();
const tasks = [];
let nextTaskId = 1;

// POST /api/tasks - Create a new task
router.post('/', (req, res) => {
  const { title, description } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  let cleanDescription = '';
  if (typeof description === 'string') {
    cleanDescription = description.trim();
  }

  const task = {
    id: nextTaskId++,
    title: title.trim(),
    description: cleanDescription,
    completed: false,
    created_at: new Date().toISOString(),
  };

  tasks.push(task);
  res.status(201).json(task);
});

// GET /api/tasks - Get all tasks
router.get('/', (req, res) => {
  res.json(tasks);
});

// GET /api/tasks/:id - Get one task by its ID
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  // Make sure id is a positive whole number
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  res.json(task);
});

// POST /api/tasks/:id/update - Update a task
router.post('/:id/update', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const { title, description, completed } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  task.title = title.trim();
  if (typeof description === 'string') {
    task.description = description.trim();
  }
  if (typeof completed === 'boolean') {
    task.completed = completed;
  }

  res.json(task);
});

// POST /api/tasks/:id/status - Mark a task as completed or incomplete
router.post('/:id/status', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const { completed } = req.body;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'completed must be true or false.' });
  }

  const task = tasks.find((item) => item.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  task.completed = completed;
  res.json(task);
});

// POST /api/tasks/:id/delete - Delete a task
router.post('/:id/delete', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const taskIndex = tasks.findIndex((item) => item.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }

  const [task] = tasks.splice(taskIndex, 1);
  res.json({ message: 'Task deleted.', task });
});

export default router;
