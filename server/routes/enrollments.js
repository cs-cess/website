const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all enrollments (with student and course names using JOIN)
router.get('/', async (req, res) => {
  try {
    const query = `
      SELECT e.*, 
             CONCAT(s.firstName, ' ', s.lastName) as studentName,
             CONCAT(c.code, ' - ', c.name) as courseName
      FROM enrollments e
      JOIN students s ON e.studentId = s.id
      JOIN courses c ON e.courseId = c.id
      ORDER BY e.enrolledDate DESC
    `;
    const [rows] = await db.query(query);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create enrollment
router.post('/', async (req, res) => {
  const { studentId, courseId, grade, status } = req.body;

  if (!studentId || !courseId) {
    return res.status(400).json({ error: 'studentId and courseId are required' });
  }

  try {
    // 1. Check duplicate
    const [exists] = await db.query('SELECT id FROM enrollments WHERE studentId = ? AND courseId = ?', [studentId, courseId]);
    if (exists.length > 0) return res.status(400).json({ error: 'Student is already enrolled in this course' });

    // 2. Create enrollment
    const enrolledDate = new Date().toISOString().split('T')[0];
    const [result] = await db.query(
      'INSERT INTO enrollments (studentId, courseId, enrolledDate, grade, status) VALUES (?, ?, ?, ?, ?)',
      [studentId, courseId, enrolledDate, grade || 'N/A', status || 'active']
    );

    // 3. Increment course enrollment count
    await db.query('UPDATE courses SET enrolled = enrolled + 1 WHERE id = ?', [courseId]);

    // 4. Return enriched record
    const query = `
      SELECT e.*, 
             CONCAT(s.firstName, ' ', s.lastName) as studentName,
             CONCAT(c.code, ' - ', c.name) as courseName
      FROM enrollments e
      JOIN students s ON e.studentId = s.id
      JOIN courses c ON e.courseId = c.id
      WHERE e.id = ?
    `;
    const [rows] = await db.query(query, [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update enrollment
router.put('/:id', async (req, res) => {
  const { studentId, courseId, grade, status } = req.body;
  const id = req.params.id;

  try {
    const [existing] = await db.query('SELECT * FROM enrollments WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ error: 'Enrollment not found' });

    await db.query(
      'UPDATE enrollments SET studentId = ?, courseId = ?, grade = ?, status = ? WHERE id = ?',
      [
        studentId !== undefined ? studentId : existing[0].studentId,
        courseId !== undefined ? courseId : existing[0].courseId,
        grade !== undefined ? grade : existing[0].grade,
        status !== undefined ? status : existing[0].status,
        id
      ]
    );

    // Return enriched record
    const query = `
      SELECT e.*, 
             CONCAT(s.firstName, ' ', s.lastName) as studentName,
             CONCAT(c.code, ' - ', c.name) as courseName
      FROM enrollments e
      JOIN students s ON e.studentId = s.id
      JOIN courses c ON e.courseId = c.id
      WHERE e.id = ?
    `;
    const [rows] = await db.query(query, [id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE enrollment
router.delete('/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const [rows] = await db.query('SELECT * FROM enrollments WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Enrollment not found' });

    const courseId = rows[0].courseId;

    await db.query('DELETE FROM enrollments WHERE id = ?', [id]);
    
    // Decrement course enrollment count
    await db.query('UPDATE courses SET enrolled = GREATER(0, enrolled - 1) WHERE id = ?', [courseId]);

    res.json({ message: 'Enrollment deleted', enrollment: rows[0] });
  } catch (err) {
    // Note: If GREATER function fails (MySQL uses GREATEST, or just handle in logic), use simpler SQL
    // Standard MySQL way to avoid negative: SET enrolled = IF(enrolled > 0, enrolled - 1, 0)
    try {
        await db.query('UPDATE courses SET enrolled = IF(enrolled > 0, enrolled - 1, 0) WHERE id = ?', [courseId]);
        res.json({ message: 'Enrollment deleted', enrollment: rows[0] });
    } catch (innerErr) {
        res.status(500).json({ error: innerErr.message });
    }
  }
});

module.exports = router;
