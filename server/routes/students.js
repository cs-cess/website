const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all students
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM students');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single student
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Student not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create student
router.post('/', async (req, res) => {
  const { firstName, lastName, email, major, year, gpa, password } = req.body;

  if (!firstName || !lastName || !email) {
    return res.status(400).json({ error: 'firstName, lastName, and email are required' });
  }

  const avatar = `${firstName[0]}${lastName[0]}`.toUpperCase();
  const studentPassword = password || 'password123';

  try {
    const [result] = await db.query(
      'INSERT INTO students (firstName, lastName, email, major, year, gpa, avatar, password) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [firstName, lastName, email, major || '', parseInt(year) || 1, parseFloat(gpa) || 0, avatar, studentPassword]
    );
    
    const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update student
router.put('/:id', async (req, res) => {
  const { firstName, lastName, email, major, year, gpa } = req.body;
  const id = req.params.id;

  try {
    // Get existing to handle avatar update if names change
    const [existing] = await db.query('SELECT * FROM students WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ error: 'Student not found' });

    const updatedFirstName = firstName !== undefined ? firstName : existing[0].firstName;
    const updatedLastName = lastName !== undefined ? lastName : existing[0].lastName;
    const avatar = `${updatedFirstName[0]}${updatedLastName[0]}`.toUpperCase();

    await db.query(
      'UPDATE students SET firstName = ?, lastName = ?, email = ?, major = ?, year = ?, gpa = ?, avatar = ? WHERE id = ?',
      [
        updatedFirstName,
        updatedLastName,
        email !== undefined ? email : existing[0].email,
        major !== undefined ? major : existing[0].major,
        year !== undefined ? parseInt(year) : existing[0].year,
        gpa !== undefined ? parseFloat(gpa) : existing[0].gpa,
        avatar,
        id
      ]
    );

    const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE student
router.delete('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Student not found' });

    await db.query('DELETE FROM students WHERE id = ?', [req.params.id]);
    res.json({ message: 'Student deleted', student: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
