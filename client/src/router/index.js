import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import CoursesView from '../views/CoursesView.vue'
import ProfileView from '../views/ProfileView.vue'
import AdminDashboard from '../views/AdminDashboard.vue'
import AdminStudents from '../views/AdminStudents.vue'
import AdminCourses from '../views/AdminCourses.vue'
import AdminEnrollments from '../views/AdminEnrollments.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { title: 'Sign In', guest: true },
  },

  // Student routes
  { path: '/', name: 'dashboard', component: DashboardView, meta: { title: 'Dashboard', requiresAuth: true, role: 'student' } },
  { path: '/courses', name: 'courses', component: CoursesView, meta: { title: 'Courses', requiresAuth: true, role: 'student' } },
  { path: '/profile', name: 'profile', component: ProfileView, meta: { title: 'Profile', requiresAuth: true, role: 'student' } },

  // Admin routes
  { path: '/admin', name: 'admin-dashboard', component: AdminDashboard, meta: { title: 'Admin Dashboard', requiresAuth: true, role: 'admin', isAdmin: true } },
  { path: '/admin/students', name: 'admin-students', component: AdminStudents, meta: { title: 'Manage Students', requiresAuth: true, role: 'admin', isAdmin: true } },
  { path: '/admin/courses', name: 'admin-courses', component: AdminCourses, meta: { title: 'Manage Courses', requiresAuth: true, role: 'admin', isAdmin: true } },
  { path: '/admin/enrollments', name: 'admin-enrollments', component: AdminEnrollments, meta: { title: 'Manage Enrollments', requiresAuth: true, role: 'admin', isAdmin: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Defer guard logic until after Pinia is installed by using a lazy getter
let authStore = null

router.beforeEach((to, from, next) => {
  document.title = `${to.meta.title || 'Home'} — Student Portal`

  // Lazy-initialize the store (Pinia is ready by the time navigation happens)
  if (!authStore) {
    authStore = useAuthStore()
  }

  // If route requires auth and user is not logged in
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next({ name: 'login' })
  }

  // If route is guest-only (login) and user is already logged in
  if (to.meta.guest && authStore.isAuthenticated) {
    return next(authStore.isAdmin ? '/admin' : '/')
  }

  // Role-based access: admin trying to visit student pages
  if (to.meta.role === 'student' && authStore.isAuthenticated && authStore.isAdmin) {
    return next('/admin')
  }

  // Role-based access: student trying to visit admin pages
  if (to.meta.role === 'admin' && authStore.isAuthenticated && !authStore.isAdmin) {
    return next('/')
  }

  next()
})

export default router
