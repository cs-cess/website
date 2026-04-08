import { defineStore } from 'pinia'
import axios from 'axios'

const API = 'http://localhost:5000/api/students'

export const useStudentStore = defineStore('students', {
  state: () => ({
    students: [],
    loading: false,
    error: null,
  }),
  getters: {
    totalStudents: (state) => state.students.length,
    averageGPA: (state) => {
      if (!state.students.length) return '0.00'
      return (state.students.reduce((sum, s) => sum + s.gpa, 0) / state.students.length).toFixed(2)
    },
  },
  actions: {
    async fetchStudents() {
      this.loading = true
      this.error = null
      try {
        const { data } = await axios.get(API)
        this.students = data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    async createStudent(student) {
      const { data } = await axios.post(API, student)
      this.students.push(data)
      return data
    },
    async updateStudent(id, student) {
      const { data } = await axios.put(`${API}/${id}`, student)
      const index = this.students.findIndex(s => s.id === id)
      if (index !== -1) this.students[index] = data
      return data
    },
    async deleteStudent(id) {
      await axios.delete(`${API}/${id}`)
      this.students = this.students.filter(s => s.id !== id)
    },
  },
})
