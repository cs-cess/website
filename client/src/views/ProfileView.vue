<template>
  <div class="profile-page">
    <div class="page-header">
      <div>
        <h1>Student Profile</h1>
        <p>View and manage your personal information.</p>
      </div>
    </div>

    <div class="profile-grid">
      <div class="glass-card profile-main">
        <div class="profile-banner">
          <div class="banner-gradient"></div>
        </div>
        <div class="profile-info">
          <div class="profile-avatar">
            <div class="avatar-large">{{ auth.initials }}</div>
            <span class="online-dot"></span>
          </div>
          <h2 class="profile-name">{{ auth.displayName }}</h2>
          <p class="profile-title">{{ auth.user?.major }} · Year {{ auth.user?.year }}</p>
          <div class="profile-tags">
            <span class="badge badge-info">{{ (auth.user?.gpa || 0) <= 1.5 ? "Dean's List" : "Student" }}</span>
            <span class="badge badge-success">Active</span>
          </div>
        </div>
      </div>

      <div class="glass-card profile-details">
        <div class="card-header">
          <h3>📋 Personal Information</h3>
          <button class="btn btn-ghost btn-sm" id="edit-profile-btn">✏️ Edit</button>
        </div>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">Full Name</span>
            <span class="detail-value">{{ auth.displayName }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Email</span>
            <span class="detail-value">{{ auth.user?.email }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Student ID</span>
            <span class="detail-value">STU-2026-{{ auth.user?.id.toString().padStart(3, '0') }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Major</span>
            <span class="detail-value">{{ auth.user?.major }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Year</span>
            <span class="detail-value">{{ auth.user?.year }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">GPA</span>
            <span class="detail-value gpa-highlight">{{ parseFloat(auth.user?.gpa || 0).toFixed(2) }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Status</span>
            <span class="detail-value">Enrolled</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Registration Date</span>
            <span class="detail-value">January 2026</span>
          </div>
        </div>
      </div>

      <div class="glass-card profile-enrollments">
        <div class="card-header">
          <h3>📚 Current Enrollments</h3>
        </div>
        <div class="enrollment-list">
          <div class="enrollment-item" v-for="e in myEnrollments" :key="e.id">
            <div class="enrollment-left">
              <span class="enrollment-course-name">{{ e.courseName }}</span>
              <span class="enrollment-date">Enrolled {{ e.enrolledDate }}</span>
            </div>
            <span class="badge" :class="gradeClass(e.grade)">{{ e.grade }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useEnrollmentStore } from '../stores/enrollmentStore'
import { useAuthStore } from '../stores/authStore'

const enrollmentStore = useEnrollmentStore()
const auth = useAuthStore()

onMounted(() => {
  enrollmentStore.fetchEnrollments()
})

const myEnrollments = computed(() => {
  if (!auth.user) return []
  return enrollmentStore.enrollments.filter(e => e.studentId === auth.user.id)
})

function gradeClass(grade) {
  if (grade === 'N/A') return 'badge-info'
  const g = parseFloat(grade)
  if (isNaN(g)) return 'badge-info'
  if (g <= 1.5) return 'badge-success'
  if (g <= 2.5) return 'badge-info'
  if (g <= 3) return 'badge-warning'
  return 'badge-danger'
}
</script>

<style scoped>
.profile-grid {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 20px;
}

.profile-main {
  grid-row: 1 / 3;
  overflow: hidden;
  padding: 0;
}

.profile-banner {
  height: 120px;
  position: relative;
  overflow: hidden;
}

.banner-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #6366f1, #06b6d4, #8b5cf6);
  opacity: 0.7;
}

.profile-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 20px 24px;
  margin-top: -40px;
  position: relative;
}

.profile-avatar {
  position: relative;
}

.avatar-large {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Outfit', sans-serif;
  font-size: 1.6rem;
  font-weight: 800;
  color: #fff;
  border: 4px solid var(--bg-secondary);
}

.online-dot {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #10b981;
  border: 3px solid var(--bg-secondary);
}

.profile-name {
  margin-top: 12px;
  font-size: 1.2rem;
  font-weight: 700;
  text-align: center;
}

.profile-title {
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-top: 4px;
}

.profile-tags {
  display: flex;
  gap: 6px;
  margin-top: 12px;
}

/* Details */
.profile-details {
  padding: 0;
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

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  padding: 0 22px 20px;
}

.detail-item {
  padding: 12px 0;
  border-bottom: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-label {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
}

.detail-value {
  font-size: 0.9rem;
  color: var(--text-primary);
  font-weight: 500;
}

.gpa-highlight {
  color: #34d399;
  font-weight: 700;
}

/* Enrollments */
.profile-enrollments {
  padding: 0;
}

.enrollment-list {
  padding: 0 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.enrollment-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-subtle);
}

.enrollment-item:last-child {
  border-bottom: none;
}

.enrollment-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.enrollment-course-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
}

.enrollment-date {
  font-size: 0.72rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }

  .profile-main {
    grid-row: auto;
  }

  .detail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
