import express from 'express';
import pool from '../db/database.js';

// Router lets us keep all /api/tasks routes in this file
const router = express.Router();

// POST /api/tasks - Create a new task
router.post('/', async (req, res) => {
  const { title, description } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  let cleanDescription = '';
  if (typeof description === 'string') {
    cleanDescription = description.trim();
  }

  try {
    const result = await pool.query(
      `INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING*`, [title.trim(), cleanDescription]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Errpr creating task: ', error);
    res.status(500).json({ error: 'Database error while creating task.' });
  }
});

// GET /api/tasks - Get all tasks
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM tasks ORDER BY id ASC`
    );
    return res.json(result.rows);
  } catch (error) {
    console.error("Error fetching tasks: ", error);
    res.status(500).json({ error: 'Database error fetching tasks.' });
  }
});

// GET /api/tasks/:id - Get one task by its ID
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);

  // Make sure id is a positive whole number
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  try {

    const result = await pool.query(
      `SELECT * FROM tasks WHERE id= $1`, [id]
    );

    if (result.rows.length == 0) {
      return res.status(404).json({ error: 'Task not found. ' });
    }
    return res.json(result.rows[0]);
  } catch (error) {
    console.log('Error fetching task: ', error);
    res.status(500).json({ error: 'Database error while fetching task.' });
  }
});

// POST /api/tasks/:id/update - Update a task
router.post('/:id/update', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const { title, description, completed } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  try {

    const oldResult = await pool.query(
      `SELECT * FROM tasks WHERE id=$1`, [id]
    );
    if (oldResult.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const oldTask = oldResult.rows[0];

    let newDescription = oldTask.description;
    if (typeof description == 'string') {
      newDescription = description.trim();
    }

    let newCompleted = oldTask.completed;
    if (typeof completed == 'boolean') {
      newCompleted = completed;
    }


    const result = await poll.query(
      `UPDATE  tasks SET title = $1, description = $2, completed = $3 WHERE id = 4$ RUNNING *`, [title.trim(), newDescription, newCompleted, id]
    );

    res.json(result.rows[0]);

  } catch (error) {
    console.error("Error updating the task: ", error);
    res.sendStatus(500).json({ error: 'Database error while updating task.' });
  }
});

// POST /api/tasks/:id/status - Mark a task as completed or incomplete
router.post('/:id/status', async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const { completed } = req.body;

  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'completed must be true or false.' });
  }
});

// POST /api/tasks/:id/delete - Delete a task
router.post('/:id/delete', async (req, res) => {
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
