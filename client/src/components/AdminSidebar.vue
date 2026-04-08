<template>
  <aside class="sidebar" :class="{ 'sidebar-open': isOpen }">
    <div class="sidebar-brand">
      <div class="brand-icon admin-brand-icon">🛡️</div>
      <div class="brand-text">
        <span class="brand-name">StudentHub</span>
        <span class="brand-tag">Admin Panel</span>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-section">
        <span class="nav-section-label">Overview</span>
        <router-link to="/admin" class="nav-item" :class="{ active: $route.name === 'admin-dashboard' }" id="nav-admin-dashboard">
          <span class="nav-icon">📊</span>
          <span class="nav-label">Dashboard</span>
        </router-link>
      </div>

      <div class="nav-section">
        <span class="nav-section-label">Manage</span>
        <router-link to="/admin/students" class="nav-item" :class="{ active: $route.name === 'admin-students' }" id="nav-admin-students">
          <span class="nav-icon">👥</span>
          <span class="nav-label">Students</span>
        </router-link>
        <router-link to="/admin/courses" class="nav-item" :class="{ active: $route.name === 'admin-courses' }" id="nav-admin-courses">
          <span class="nav-icon">📖</span>
          <span class="nav-label">Courses</span>
        </router-link>
        <router-link to="/admin/enrollments" class="nav-item" :class="{ active: $route.name === 'admin-enrollments' }" id="nav-admin-enrollments">
          <span class="nav-icon">📋</span>
          <span class="nav-label">Enrollments</span>
        </router-link>
      </div>
    </nav>

    <div class="sidebar-footer">
      <div class="footer-user">
        <div class="avatar avatar-amber">{{ auth.initials }}</div>
        <div class="footer-user-info">
          <span class="footer-name">{{ auth.displayName }}</span>
          <span class="footer-role">Administrator</span>
        </div>
      </div>
      <button class="btn-logout" @click="handleLogout" id="admin-logout-btn">
        🚪 Sign Out
      </button>
    </div>
  </aside>
  <div class="sidebar-overlay" v-if="isOpen" @click="$emit('close')"></div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const auth = useAuthStore()
const router = useRouter()

defineProps({ isOpen: Boolean })
defineEmits(['close'])

function handleLogout() {
  auth.logout()
  router.push('/login')
}
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  width: var(--sidebar-width);
  background: var(--bg-sidebar);
  border-right: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  z-index: 200;
  overflow-y: auto;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px 20px 16px;
  border-bottom: 1px solid var(--border-subtle);
}

.brand-icon {
  font-size: 1.8rem;
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
}

.admin-brand-icon {
  background: linear-gradient(135deg, #f59e0b, #f97316);
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-tag {
  font-size: 0.68rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-weight: 600;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-section {
  margin-bottom: 8px;
}

.nav-section-label {
  display: block;
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  padding: 8px 12px 6px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: all var(--transition-fast);
  position: relative;
}

.nav-item:hover {
  background: rgba(245, 158, 11, 0.06);
  color: var(--text-primary);
}

.nav-item.active {
  background: rgba(245, 158, 11, 0.12);
  color: var(--text-primary);
  font-weight: 600;
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 60%;
  background: linear-gradient(135deg, #f59e0b, #f97316);
  border-radius: 0 3px 3px 0;
}

.nav-icon {
  font-size: 1.05rem;
  width: 24px;
  text-align: center;
  flex-shrink: 0;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: var(--radius-md);
}

.footer-user-info {
  display: flex;
  flex-direction: column;
}

.footer-name {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-primary);
}

.footer-role {
  font-size: 0.7rem;
  color: var(--text-muted);
}

.avatar-amber {
  background: rgba(245, 158, 11, 0.2);
  color: #fbbf24;
}

.btn-logout {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.15);
  border-radius: var(--radius-md);
  color: #fca5a5;
  font-family: 'Inter', sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.btn-logout:hover {
  background: rgba(239, 68, 68, 0.15);
  border-color: rgba(239, 68, 68, 0.3);
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
    transition: transform var(--transition-slow);
  }
  .sidebar.sidebar-open {
    transform: translateX(0);
  }
  .sidebar-overlay {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 199;
  }
}
</style>
