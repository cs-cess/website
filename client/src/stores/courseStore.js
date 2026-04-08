import { defineStore } from 'pinia'
import axios from 'axios'

const API = 'http://localhost:5000/api/courses'

export const useCourseStore = defineStore('courses', {
  state: () => ({
    courses: [],
    loading: false,
    error: null,
  }),
  getters: {
    totalCourses: (state) => state.courses.length,
  },
  actions: {
    async fetchCourses() {
      this.loading = true
      this.error = null
      try {
        const { data } = await axios.get(API)
        this.courses = data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    async createCourse(course) {
      const { data } = await axios.post(API, course)
      this.courses.push(data)
      return data
    },
    async updateCourse(id, course) {
      const { data } = await axios.put(`${API}/${id}`, course)
      const index = this.courses.findIndex(c => c.id === id)
      if (index !== -1) this.courses[index] = data
      return data
    },
    async deleteCourse(id) {
      await axios.delete(`${API}/${id}`)
      this.courses = this.courses.filter(c => c.id !== id)
    },
  },
})
