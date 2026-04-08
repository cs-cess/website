<template>
  <!-- Login page: no sidebar/header -->
  <div v-if="isLoginPage" class="login-layout">
    <router-view />
  </div>

  <!-- Student layout -->
  <div v-else-if="isStudentPage" class="app-layout">
    <StudentSidebar :isOpen="sidebarOpen" @close="sidebarOpen = false" />
    <AppHeader @toggle-sidebar="sidebarOpen = !sidebarOpen" />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>

  <!-- Admin layout -->
  <div v-else class="app-layout">
    <AdminSidebar :isOpen="sidebarOpen" @close="sidebarOpen = false" />
    <AppHeader @toggle-sidebar="sidebarOpen = !sidebarOpen" />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import StudentSidebar from './components/StudentSidebar.vue'
import AdminSidebar from './components/AdminSidebar.vue'
import AppHeader from './components/AppHeader.vue'

const route = useRoute()
const sidebarOpen = ref(false)

const isLoginPage = computed(() => route.name === 'login')
const isStudentPage = computed(() => !route.meta.isAdmin && !isLoginPage.value)
</script>

<style>
/* Layout styles are in main.css */
.login-layout {
  min-height: 100vh;
}
</style>
