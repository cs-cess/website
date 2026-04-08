<template>
  <div class="dashboard-page">
    <div class="page-header">
      <div>
        <h1>Welcome back, {{ auth.user?.firstName || 'Student' }} 👋</h1>
        <p>Here's what's happening with your studies today.</p>
      </div>
    </div>

    <div class="stats-grid stagger-in">
      <StatCard icon="📚" :value="enrolledCourses" label="Enrolled Courses" :trend="12" colorClass="stat-indigo" />
      <StatCard icon="📈" :value="gpa" label="Current GPA" :trend="3" colorClass="stat-emerald" />
      <StatCard icon="📝" :value="'4'" label="Pending Assignments" :trend="-8" colorClass="stat-amber" />
      <StatCard icon="🏆" :value="'1.25'" label="Average Grade" :trend="5" colorClass="stat-purple" />
    </div>

    <div class="dashboard-grid">
      <div class="glass-card schedule-card">
        <div class="card-header">
          <h3>📅 Today's Schedule</h3>
          <span class="card-badge badge badge-info">{{ todayDay }}</span>
        </div>
        <div class="schedule-list">
          <div class="schedule-item" v-for="(item, i) in schedule" :key="i">
            <div class="schedule-time">{{ item.time }}</div>
            <div class="schedule-bar" :style="{ background: item.color }"></div>
            <div class="schedule-info">
              <span class="schedule-name">{{ item.name }}</span>
              <span class="schedule-meta">{{ item.room }} · {{ item.instructor }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="glass-card activity-card">
        <div class="card-header">
          <h3>⚡ Recent Activity</h3>
        </div>
        <div class="activity-list">
          <div class="activity-item" v-for="(a, i) in activities" :key="i">
            <div class="activity-dot" :style="{ background: a.color }"></div>
            <div class="activity-content">
              <span class="activity-text">{{ a.text }}</span>
              <span class="activity-time">{{ a.time }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="glass-card progress-card">
        <div class="card-header">
          <h3>🎯 Semester Progress</h3>
        </div>
        <div class="progress-list">
          <div class="progress-item" v-for="(p, i) in progressItems" :key="i">
            <div class="progress-item-header">
              <span class="progress-course">{{ p.name }}</span>
              <span class="progress-pct">{{ p.progress }}%</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" :style="{ width: p.progress + '%', background: p.color }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import StatCard from '../components/StatCard.vue'
import { useEnrollmentStore } from '../stores/enrollmentStore'
import { useStudentStore } from '../stores/studentStore'
import { useAuthStore } from '../stores/authStore'

const enrollmentStore = useEnrollmentStore()
const studentStore = useStudentStore()
const auth = useAuthStore()

onMounted(() => {
  enrollmentStore.fetchEnrollments()
  studentStore.fetchStudents()
})

const enrolledCourses = computed(() => {
  if (!auth.user) return 0
  return enrollmentStore.enrollments.filter(e => e.studentId === auth.user.id).length
})

const gpa = computed(() => {
  if (!auth.user) return '0.00'
  // Try to find the user in studentStore to get the most recent GPA
  const student = studentStore.students.find(s => s.id === auth.user.id)
  return parseFloat(student?.gpa || auth.user.gpa || 0).toFixed(2)
})

const todayDay = computed(() => {
  return new Date().toLocaleDateString('en-US', { weekday: 'long' })
})

const schedule = ref([
  { time: '10:00', name: 'Advanced Algorithms', room: 'Room 301', instructor: 'Dr. Mitchell', color: 'var(--gradient-primary)' },
  { time: '13:00', name: 'Web Development', room: 'Lab 205', instructor: 'Dr. Park', color: 'var(--gradient-accent)' },
  { time: '15:00', name: 'Study Group', room: 'Library B2', instructor: 'Peer Session', color: 'var(--gradient-success)' },
])

const activities = ref([
  { text: 'Submitted Algorithms Assignment #5', time: '2 hours ago', color: '#10b981' },
  { text: 'Enrolled in Web Development', time: '1 day ago', color: '#6366f1' },
  { text: 'Grade posted: Linear Algebra — 1.00', time: '2 days ago', color: '#f59e0b' },
  { text: 'New course material available', time: '3 days ago', color: '#06b6d4' },
  { text: 'Profile updated', time: '5 days ago', color: '#8b5cf6' },
])

const progressItems = ref([
  { name: 'CS301 — Advanced Algorithms', progress: 72, color: 'var(--gradient-primary)' },
  { name: 'CS205 — Web Development', progress: 58, color: 'var(--gradient-accent)' },
  { name: 'MTH202 — Linear Algebra', progress: 85, color: 'var(--gradient-success)' },
])
</script>

<style scoped>
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 22px 16px;
}

.card-header h3 {
  font-size: 1rem;
  font-weight: 700;
}

/* Schedule */
.schedule-card {
  grid-column: 1;
}

.schedule-list {
  padding: 0 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.schedule-item {
  display: flex;
  align-items: center;
  gap: 14px;
}

.schedule-time {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-muted);
  min-width: 48px;
  font-variant-numeric: tabular-nums;
}

.schedule-bar {
  width: 3px;
  height: 40px;
  border-radius: 3px;
  flex-shrink: 0;
}

.schedule-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.schedule-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.schedule-meta {
  font-size: 0.75rem;
  color: var(--text-muted);
}

/* Activity */
.activity-card {
  grid-column: 2;
}

.activity-list {
  padding: 0 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  flex-shrink: 0;
}

.activity-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.activity-text {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

.activity-time {
  font-size: 0.72rem;
  color: var(--text-muted);
}

/* Progress */
.progress-card {
  grid-column: 1 / -1;
}

.progress-list {
  padding: 0 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.progress-item-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}

.progress-course {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.progress-pct {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--text-primary);
}

.progress-bar-bg {
  height: 6px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
  overflow: hidden;
}

.progress-bar-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 1s cubic-bezier(0.16, 1, 0.3, 1);
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .activity-card {
    grid-column: 1;
  }
}
</style>
