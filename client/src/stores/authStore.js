import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('portal_user')) || null,
    role: localStorage.getItem('portal_role') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.user,
    isAdmin: (state) => state.role === 'admin',
    isStudent: (state) => state.role === 'student',
    displayName: (state) => state.user ? `${state.user.firstName} ${state.user.lastName}` : '',
    initials: (state) => state.user ? `${state.user.firstName[0]}${state.user.lastName[0]}` : '',
  },
  actions: {
    loginAsStudent(credentials) {
      // Simulated login — in production, call the API
      const user = {
        id: 1,
        firstName: 'Ava',
        lastName: 'Martinez',
        email: credentials.email || 'ava.martinez@university.edu',
        role: 'student',
      }
      this.user = user
      this.role = 'student'
      localStorage.setItem('portal_user', JSON.stringify(user))
      localStorage.setItem('portal_role', 'student')
    },
    loginAsAdmin(credentials) {
      const user = {
        id: 0,
        firstName: 'Admin',
        lastName: 'User',
        email: credentials.email || 'admin@university.edu',
        role: 'admin',
      }
      this.user = user
      this.role = 'admin'
      localStorage.setItem('portal_user', JSON.stringify(user))
      localStorage.setItem('portal_role', 'admin')
    },
    logout() {
      this.user = null
      this.role = null
      localStorage.removeItem('portal_user')
      localStorage.removeItem('portal_role')
    },
    async registerStudent({ firstName, lastName, email, major, year }) {
      // Create the student via the API
      const { data } = await axios.post('http://localhost:5000/api/students', {
        firstName,
        lastName,
        email,
        major: major || '',
        year: parseInt(year) || 1,
        gpa: 0,
      })
      // Auto-login as the newly created student
      const user = {
        id: data.id,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        role: 'student',
      }
      this.user = user
      this.role = 'student'
      localStorage.setItem('portal_user', JSON.stringify(user))
      localStorage.setItem('portal_role', 'student')
      return data
    },
  },
})
