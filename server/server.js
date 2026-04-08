const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// --- Routes ---
app.use('/api/students', require('./routes/students'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/enrollments', require('./routes/enrollments'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Dashboard stats
app.get('/api/stats', async (req, res) => {
  try {
    const [[studentCount]] = await db.query('SELECT COUNT(*) as total FROM students');
    const [[courseCount]] = await db.query('SELECT COUNT(*) as total FROM courses');
    const [[enrollCount]] = await db.query('SELECT COUNT(*) as total FROM enrollments');
    const [[avgGPA]] = await db.query('SELECT AVG(gpa) as avg FROM students');

    res.json({
      totalStudents: studentCount.total,
      totalCourses: courseCount.total,
      totalEnrollments: enrollCount.total,
      averageGPA: parseFloat(avgGPA.avg || 0).toFixed(2)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Student Portal API running on http://localhost:${PORT}`);
});
