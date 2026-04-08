<template>
  <div class="admin-dashboard-page">
    <div class="page-header">
      <div>
        <h1>Admin Dashboard</h1>
        <p>Overview of the student portal system.</p>
      </div>
    </div>

    <div class="stats-grid stagger-in">
      <StatCard icon="👥" :value="studentStore.totalStudents" label="Total Students" :trend="8" colorClass="stat-indigo" />
      <StatCard icon="📖" :value="courseStore.totalCourses" label="Total Courses" :trend="4" colorClass="stat-cyan" />
      <StatCard icon="📋" :value="enrollmentStore.totalEnrollments" label="Enrollments" :trend="15" colorClass="stat-emerald" />
      <StatCard icon="📈" :value="studentStore.averageGPA" label="Average GPA" :trend="2" colorClass="stat-purple" />
    </div>

    <div class="admin-grid">
      <router-link to="/admin/students" class="admin-link-card glass-card" id="admin-link-students">
        <div class="link-icon" style="background: var(--gradient-primary)">👥</div>
        <div class="link-info">
          <h3>Manage Students</h3>
          <p>Create, update, or remove student records</p>
        </div>
        <span class="link-arrow">→</span>
      </router-link>

      <router-link to="/admin/courses" class="admin-link-card glass-card" id="admin-link-courses">
        <div class="link-icon" style="background: var(--gradient-accent)">📖</div>
        <div class="link-info">
          <h3>Manage Courses</h3>
          <p>Add new courses, edit details, or archive</p>
        </div>
        <span class="link-arrow">→</span>
      </router-link>

      <router-link to="/admin/enrollments" class="admin-link-card glass-card" id="admin-link-enrollments">
        <div class="link-icon" style="background: var(--gradient-success)">📋</div>
        <div class="link-info">
          <h3>Manage Enrollments</h3>
          <p>Enroll students, update grades, drop courses</p>
        </div>
        <span class="link-arrow">→</span>
      </router-link>
    </div>

    <div class="glass-card recent-section">
      <div class="card-header">
        <h3>🕐 Recent Students</h3>
      </div>
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Major</th>
              <th>Year</th>
              <th>GPA</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in recentStudents" :key="s.id">
              <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <div class="avatar avatar-indigo">{{ s.avatar }}</div>
                  {{ s.firstName }} {{ s.lastName }}
                </div>
              </td>
              <td>{{ s.email }}</td>
              <td>{{ s.major }}</td>
              <td>{{ s.year }}</td>
              <td><span class="badge badge-success">{{ s.gpa }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import StatCard from '../components/StatCard.vue'
import { useStudentStore } from '../stores/studentStore'
import { useCourseStore } from '../stores/courseStore'
import { useEnrollmentStore } from '../stores/enrollmentStore'

const studentStore = useStudentStore()
const courseStore = useCourseStore()
const enrollmentStore = useEnrollmentStore()

onMounted(() => {
  studentStore.fetchStudents()
  courseStore.fetchCourses()
  enrollmentStore.fetchEnrollments()
})

const recentStudents = computed(() => studentStore.students.slice(-5).reverse())
</script>

<style scoped>
.admin-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 28px;
}

.admin-link-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px;
  text-decoration: none;
  color: inherit;
}

.link-icon {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.4rem;
  flex-shrink: 0;
}

.link-info h3 {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.link-info p {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.link-arrow {
  margin-left: auto;
  font-size: 1.4rem;
  color: var(--text-muted);
  transition: transform var(--transition-fast), color var(--transition-fast);
}

.admin-link-card:hover .link-arrow {
  transform: translateX(4px);
  color: var(--text-primary);
}

.recent-section {
  padding: 0;
  overflow: hidden;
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
</style>
