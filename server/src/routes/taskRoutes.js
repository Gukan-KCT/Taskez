import express from 'express';
import pool from '../db/database.js';

const router = express.Router();

// Helper to parse and validate a task ID from the URL
function parseTaskId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

// 1. Create a task: POST /api/tasks
router.post('/', async (req, res) => {
  const { title, description } = req.body;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  try {
    const cleanTitle = title.trim();
    const cleanDescription = typeof description === 'string' ? description.trim() : '';

    // Parameterized query ($1, $2) prevents SQL injection
    const result = await pool.query(
      `INSERT INTO tasks (title, description)
       VALUES ($1, $2)
       RETURNING *`,
      [cleanTitle, cleanDescription]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Database error while creating task.' });
  }
});

// 2. View all tasks: GET /api/tasks
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Database error while fetching tasks.' });
  }
});

// 3. View one task by ID: GET /api/tasks/:id
router.get('/:id', async (req, res) => {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  try {
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ error: 'Database error while fetching task.' });
  }
});

// 4. Update a task: PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const { title, description, completed } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required.' });
  }

  try {
    const cleanTitle = title.trim();
    const cleanDescription = typeof description === 'string' ? description.trim() : null;
    const cleanCompleted = typeof completed === 'boolean' ? completed : null;

    // COALESCE keeps the existing column value if the new value is null
    const result = await pool.query(
      `UPDATE tasks
       SET title = $1,
           description = COALESCE($2, description),
           completed = COALESCE($3, completed)
       WHERE id = $4
       RETURNING *`,
      [cleanTitle, cleanDescription, cleanCompleted, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Database error while updating task.' });
  }
});

// 5. Mark a task as completed or incomplete: PATCH /api/tasks/:id
router.patch('/:id', async (req, res) => {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  const { completed } = req.body;
  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'completed must be a boolean (true or false).' });
  }

  try {
    const result = await pool.query(
      `UPDATE tasks
       SET completed = $1
       WHERE id = $2
       RETURNING *`,
      [completed, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).json({ error: 'Database error while updating task status.' });
  }
});

// 6. Delete a task: DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  const id = parseTaskId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid task ID.' });
  }

  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    res.json({ message: 'Task deleted.', task: result.rows[0] });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Database error while deleting task.' });
  }
});

export default router;
