const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all courses
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM courses');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single course
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM courses WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Course not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create course
router.post('/', async (req, res) => {
  const { code, name, instructor, credits, capacity, department, schedule, description } = req.body;

  if (!code || !name) {
    return res.status(400).json({ error: 'code and name are required' });
  }

  try {
    const [result] = await db.query(
      'INSERT INTO courses (code, name, instructor, credits, capacity, enrolled, department, schedule, description) VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)',
      [code, name, instructor || '', parseInt(credits) || 3, parseInt(capacity) || 30, department || '', schedule || '', description || '']
    );
    
    const [rows] = await db.query('SELECT * FROM courses WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update course
router.put('/:id', async (req, res) => {
  const { code, name, instructor, credits, capacity, enrolled, department, schedule, description } = req.body;
  const id = req.params.id;

  try {
    const [existing] = await db.query('SELECT * FROM courses WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ error: 'Course not found' });

    await db.query(
      'UPDATE courses SET code = ?, name = ?, instructor = ?, credits = ?, capacity = ?, enrolled = ?, department = ?, schedule = ?, description = ? WHERE id = ?',
      [
        code || existing[0].code,
        name || existing[0].name,
        instructor !== undefined ? instructor : existing[0].instructor,
        credits !== undefined ? parseInt(credits) : existing[0].credits,
        capacity !== undefined ? parseInt(capacity) : existing[0].capacity,
        enrolled !== undefined ? parseInt(enrolled) : existing[0].enrolled,
        department !== undefined ? department : existing[0].department,
        schedule !== undefined ? schedule : existing[0].schedule,
        description !== undefined ? description : existing[0].description,
        id
      ]
    );

    const [rows] = await db.query('SELECT * FROM courses WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE course
router.delete('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM courses WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Course not found' });

    await db.query('DELETE FROM courses WHERE id = ?', [req.params.id]);
    res.json({ message: 'Course deleted', course: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
