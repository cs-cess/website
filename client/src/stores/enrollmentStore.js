import { defineStore } from 'pinia'
import axios from 'axios'

const API = 'http://localhost:5000/api/enrollments'

export const useEnrollmentStore = defineStore('enrollments', {
  state: () => ({
    enrollments: [],
    loading: false,
    error: null,
  }),
  getters: {
    totalEnrollments: (state) => state.enrollments.length,
  },
  actions: {
    async fetchEnrollments() {
      this.loading = true
      this.error = null
      try {
        const { data } = await axios.get(API)
        this.enrollments = data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    async createEnrollment(enrollment) {
      const { data } = await axios.post(API, enrollment)
      this.enrollments.push(data)
      return data
    },
    async updateEnrollment(id, enrollment) {
      const { data } = await axios.put(`${API}/${id}`, enrollment)
      const index = this.enrollments.findIndex(e => e.id === id)
      if (index !== -1) this.enrollments[index] = data
      return data
    },
    async deleteEnrollment(id) {
      await axios.delete(`${API}/${id}`)
      this.enrollments = this.enrollments.filter(e => e.id !== id)
    },
  },
})
