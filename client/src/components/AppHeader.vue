<template>
  <header class="app-header">
    <div class="header-left">
      <button class="btn-icon mobile-toggle" @click="$emit('toggle-sidebar')" id="sidebar-toggle">
        ☰
      </button>
      <div class="header-breadcrumb">
        <span class="breadcrumb-section">{{ isAdmin ? 'Admin' : 'Student' }}</span>
        <span class="breadcrumb-sep">›</span>
        <span class="breadcrumb-page">{{ currentPage }}</span>
      </div>
    </div>
    <div class="header-right">
      <div class="header-search">
        <span class="search-icon-h">🔍</span>
        <input type="text" placeholder="Quick search..." class="header-search-input" id="global-search" />
      </div>
      <div class="header-notif" id="notifications-btn">
        🔔
        <span class="notif-badge">3</span>
      </div>
      <div class="header-avatar" id="user-avatar">
        <div class="avatar avatar-indigo">AM</div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const currentPage = computed(() => route.meta.title || 'Dashboard')
const isAdmin = computed(() => route.meta.isAdmin || false)

defineEmits(['toggle-sidebar'])
</script>

<style scoped>
.app-header {
  position: fixed;
  top: 0;
  left: var(--sidebar-width);
  right: 0;
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  background: rgba(10, 14, 26, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-subtle);
  z-index: 100;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.mobile-toggle {
  display: none;
  background: transparent;
  border: 1px solid var(--border-light);
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 1.1rem;
}

.header-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
}

.breadcrumb-section {
  color: var(--text-muted);
  font-weight: 500;
}

.breadcrumb-sep {
  color: var(--text-muted);
  opacity: 0.5;
}

.breadcrumb-page {
  color: var(--text-primary);
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-search {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon-h {
  position: absolute;
  left: 12px;
  font-size: 0.8rem;
  pointer-events: none;
}

.header-search-input {
  padding: 8px 12px 8px 34px;
  width: 220px;
  background: var(--bg-input);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  color: var(--text-primary);
  font-size: 0.82rem;
  font-family: 'Inter', sans-serif;
  outline: none;
  transition: border-color var(--transition-fast), width var(--transition-base);
}

.header-search-input:focus {
  border-color: var(--accent-indigo);
  width: 280px;
}

.header-search-input::placeholder {
  color: var(--text-muted);
}

.header-notif {
  position: relative;
  cursor: pointer;
  font-size: 1.1rem;
  padding: 6px;
  transition: transform var(--transition-fast);
}

.header-notif:hover {
  transform: scale(1.15);
}

.notif-badge {
  position: absolute;
  top: 0;
  right: 0;
  width: 16px;
  height: 16px;
  background: var(--gradient-danger);
  border-radius: var(--radius-full);
  font-size: 0.6rem;
  font-weight: 700;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-avatar {
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.header-avatar:hover {
  transform: scale(1.08);
}

@media (max-width: 768px) {
  .app-header {
    left: 0;
    padding: 0 16px;
  }

  .mobile-toggle {
    display: flex;
  }

  .header-search {
    display: none;
  }
}
</style>
