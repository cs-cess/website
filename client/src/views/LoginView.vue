<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-orb bg-orb-1"></div>
      <div class="bg-orb bg-orb-2"></div>
      <div class="bg-orb bg-orb-3"></div>
    </div>

    <div class="login-container">
      <!-- Left: Branding -->
      <div class="login-branding">
        <div class="brand-content">
          <div class="brand-icon-lg">🎓</div>
          <h1 class="brand-title">Student<span>Hub</span></h1>
          <p class="brand-subtitle">Your gateway to academic excellence</p>
          <div class="brand-features">
            <div class="feature-item">
              <span class="feature-icon">📊</span>
              <span>Track your academic progress</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">📚</span>
              <span>Browse & enroll in courses</span>
            </div>
            <div class="feature-item">
              <span class="feature-icon">⚙️</span>
              <span>Manage records with ease</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Login Form -->
      <div class="login-form-side">
        <div class="login-card">
          <!-- Role Tabs -->
          <div class="role-tabs">
            <button
              class="role-tab"
              :class="{ active: selectedRole === 'student' }"
              @click="selectedRole = 'student'"
              id="tab-student"
            >
              <span class="role-tab-icon">🧑‍🎓</span>
              Student
            </button>
            <button
              class="role-tab"
              :class="{ active: selectedRole === 'admin' }"
              @click="selectedRole = 'admin'"
              id="tab-admin"
            >
              <span class="role-tab-icon">🛡️</span>
              Admin
            </button>
            <div class="tab-indicator" :class="{ 'tab-right': selectedRole === 'admin' }"></div>
          </div>

          <!-- Login Header -->
          <div class="login-header">
            <h2>{{ selectedRole === 'student' ? 'Student Login' : 'Admin Login' }}</h2>
            <p>{{ selectedRole === 'student' ? 'Access your dashboard and courses' : 'Manage the student portal system' }}</p>
          </div>

          <!-- Login Form -->
          <form @submit.prevent="handleLogin" class="login-form">
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <div class="input-icon-wrapper">
                <span class="input-icon">📧</span>
                <input
                  type="email"
                  class="form-input input-with-icon"
                  v-model="email"
                  :placeholder="selectedRole === 'student' ? 'student@university.edu' : 'admin@university.edu'"
                  required
                  id="login-email"
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Password</label>
              <div class="input-icon-wrapper">
                <span class="input-icon">🔒</span>
                <input
                  type="password"
                  class="form-input input-with-icon"
                  v-model="password"
                  placeholder="Enter your password"
                  required
                  id="login-password"
                />
              </div>
            </div>

            <div class="login-options">
              <label class="checkbox-label" id="remember-me">
                <input type="checkbox" v-model="remember" />
                <span class="checkmark"></span>
                Remember me
              </label>
              <a href="#" class="forgot-link">Forgot password?</a>
            </div>

            <button type="submit" class="btn btn-login" :class="selectedRole === 'admin' ? 'btn-admin' : 'btn-student'" id="login-btn">
              <span class="btn-text">{{ isLoading ? 'Signing in...' : 'Sign In' }}</span>
              <span class="btn-arrow" v-if="!isLoading">→</span>
              <span class="btn-spinner" v-if="isLoading"></span>
            </button>

            <div class="login-error" v-if="error">
              <span>⚠️</span> {{ error }}
            </div>
          </form>

          <div class="login-footer">
            <div class="demo-hint">
              💡 Contact Administrator if you don't have an account
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const auth = useAuthStore()

const selectedRole = ref('student')
const email = ref('')
const password = ref('')
const remember = ref(false)
const isLoading = ref(false)
const error = ref('')
const isRegistering = ref(false)

const regForm = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  major: '',
  year: 1,
})

async function handleLogin() {
  error.value = ''
  isLoading.value = true

  await new Promise(resolve => setTimeout(resolve, 800))

  try {
    if (selectedRole.value === 'admin') {
      auth.loginAsAdmin({ email: email.value })
      router.push('/admin')
    } else {
      auth.loginAsStudent({ email: email.value })
      router.push('/')
    }
  } catch (err) {
    error.value = 'Login failed. Please try again.'
  } finally {
    isLoading.value = false
  }
}

async function handleRegister() {
  error.value = ''
  isLoading.value = true

  try {
    await auth.registerStudent({
      firstName: regForm.value.firstName,
      lastName: regForm.value.lastName,
      email: regForm.value.email,
      major: regForm.value.major,
      year: regForm.value.year,
    })
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.error || 'Registration failed. Please try again.'
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 20px;
}

/* Animated background orbs */
.login-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  animation: float 20s ease-in-out infinite;
}

.bg-orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.3), transparent);
  top: -10%;
  left: -5%;
  animation-delay: 0s;
}

.bg-orb-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.25), transparent);
  bottom: -10%;
  right: -5%;
  animation-delay: -7s;
}

.bg-orb-3 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.2), transparent);
  top: 40%;
  left: 50%;
  animation-delay: -14s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

.login-container {
  display: flex;
  width: 100%;
  max-width: 1000px;
  min-height: 600px;
  background: rgba(15, 22, 41, 0.6);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(148, 163, 184, 0.1);
  border-radius: 24px;
  overflow: hidden;
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.4),
    0 0 60px rgba(99, 102, 241, 0.08);
  position: relative;
  z-index: 1;
  animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

/* Left: Branding */
.login-branding {
  flex: 1;
  background:
    linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(6, 182, 212, 0.1)),
    rgba(15, 22, 41, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
  position: relative;
  overflow: hidden;
}

.login-branding::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366f1' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  opacity: 0.5;
}

.brand-content {
  position: relative;
  z-index: 1;
  text-align: center;
}

.brand-icon-lg {
  font-size: 3.5rem;
  width: 90px;
  height: 90px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--gradient-primary);
  border-radius: 22px;
  margin-bottom: 24px;
  box-shadow: 0 8px 30px rgba(99, 102, 241, 0.3);
}

.brand-title {
  font-family: 'Outfit', sans-serif;
  font-size: 2.4rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.brand-title span {
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-subtitle {
  color: var(--text-muted);
  font-size: 1rem;
  margin-bottom: 36px;
}

.brand-features {
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-align: left;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.feature-icon {
  font-size: 1.1rem;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.04);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

/* Right: Form */
.login-form-side {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px;
}

.login-card {
  width: 100%;
  max-width: 380px;
}

/* Role Tabs */
.role-tabs {
  display: flex;
  position: relative;
  background: rgba(30, 41, 59, 0.5);
  border-radius: var(--radius-md);
  padding: 4px;
  margin-bottom: 28px;
}

.role-tab {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  background: none;
  border: none;
  color: var(--text-muted);
  font-family: 'Inter', sans-serif;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  position: relative;
  z-index: 2;
  transition: color var(--transition-fast);
  border-radius: var(--radius-sm);
}

.role-tab.active {
  color: var(--text-primary);
}

.role-tab-icon {
  font-size: 1rem;
}

.tab-indicator {
  position: absolute;
  top: 4px;
  left: 4px;
  width: calc(50% - 4px);
  height: calc(100% - 8px);
  background: rgba(99, 102, 241, 0.15);
  border: 1px solid rgba(99, 102, 241, 0.25);
  border-radius: var(--radius-sm);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 1;
}

.tab-indicator.tab-right {
  transform: translateX(100%);
}

/* Login Header */
.login-header {
  margin-bottom: 24px;
}

.login-header h2 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.login-header p {
  font-size: 0.85rem;
  color: var(--text-muted);
}

/* Form */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.input-icon-wrapper {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.9rem;
  pointer-events: none;
}

.input-with-icon {
  padding-left: 42px !important;
  width: 100%;
}

.login-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--text-secondary);
  cursor: pointer;
}

.checkbox-label input[type="checkbox"] {
  width: 16px;
  height: 16px;
  accent-color: var(--accent-indigo);
  cursor: pointer;
}

.forgot-link {
  font-size: 0.82rem;
  color: var(--accent-indigo);
  font-weight: 500;
}

.forgot-link:hover {
  color: var(--accent-purple);
}

/* Login Button */
.btn-login {
  width: 100%;
  padding: 14px 20px;
  border: none;
  border-radius: var(--radius-md);
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
  margin-top: 4px;
}

.btn-student {
  background: var(--gradient-primary);
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.3);
}

.btn-student:hover {
  box-shadow: 0 6px 30px rgba(99, 102, 241, 0.45);
  transform: translateY(-1px);
}

.btn-admin {
  background: linear-gradient(135deg, #f59e0b, #f97316);
  box-shadow: 0 4px 20px rgba(245, 158, 11, 0.3);
}

.btn-admin:hover {
  box-shadow: 0 6px 30px rgba(245, 158, 11, 0.45);
  transform: translateY(-1px);
}

.btn-arrow {
  font-size: 1.1rem;
  transition: transform var(--transition-fast);
}

.btn-login:hover .btn-arrow {
  transform: translateX(4px);
}

.btn-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.login-error {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: var(--radius-sm);
  color: #fca5a5;
  font-size: 0.82rem;
}

.login-footer {
  margin-top: 24px;
  text-align: center;
}

.demo-hint {
  font-size: 0.78rem;
  color: var(--text-muted);
  background: rgba(99, 102, 241, 0.06);
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(99, 102, 241, 0.1);
}

.toggle-mode {
  font-size: 0.875rem;
  color: var(--text-muted);
}

.toggle-link {
  color: var(--accent-indigo);
  font-weight: 600;
  text-decoration: none;
}

.toggle-link:hover {
  text-decoration: underline;
}

.form-row-login {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive */
@media (max-width: 768px) {
  .login-container {
    flex-direction: column;
    max-width: 450px;
    min-height: auto;
  }

  .login-branding {
    padding: 32px 24px;
  }

  .brand-features {
    display: none;
  }

  .brand-icon-lg {
    width: 64px;
    height: 64px;
    font-size: 2.4rem;
    margin-bottom: 16px;
  }

  .brand-title {
    font-size: 1.8rem;
  }

  .brand-subtitle {
    margin-bottom: 0;
  }

  .login-form-side {
    padding: 32px 24px;
  }
}
</style>
