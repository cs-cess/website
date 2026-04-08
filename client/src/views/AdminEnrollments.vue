<template>
  <div class="admin-enrollments-page">
    <div class="page-header">
      <div>
        <h1>Manage Enrollments</h1>
        <p>Enroll students in courses, update grades, and manage records.</p>
      </div>
      <button class="btn btn-primary" @click="openCreate" id="add-enrollment-btn">
        ➕ Add Enrollment
      </button>
    </div>

    <div class="toolbar">
      <div class="search-bar">
        <span class="search-icon">🔍</span>
        <input type="text" class="form-input" placeholder="Search enrollments..." v-model="search" id="enrollment-search" />
      </div>
      <span class="toolbar-count">{{ filteredEnrollments.length }} enrollments</span>
    </div>

    <div class="glass-card" style="padding: 0; overflow: hidden;">
      <div class="data-table-wrapper">
        <table class="data-table" id="enrollments-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Course</th>
              <th>Enrolled Date</th>
              <th>Grade</th>
              <th>Status</th>
              <th style="width: 120px; text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="e in filteredEnrollments" :key="e.id">
              <td style="color: var(--text-primary); font-weight: 500;">{{ e.studentName }}</td>
              <td>{{ e.courseName }}</td>
              <td>{{ e.enrolledDate }}</td>
              <td><span class="badge" :class="gradeClass(e.grade)">{{ e.grade }}</span></td>
              <td><span class="badge" :class="e.status === 'active' ? 'badge-success' : 'badge-warning'">{{ e.status }}</span></td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-icon btn-ghost btn-sm" @click="openEdit(e)" title="Edit">✏️</button>
                  <button class="btn btn-icon btn-ghost btn-sm" @click="openDelete(e)" title="Delete">🗑️</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="empty-state" v-if="filteredEnrollments.length === 0">
        <span class="empty-icon">📋</span>
        <p>No enrollments found.</p>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <ModalForm
      v-model="showForm"
      :title="isEditing ? 'Edit Enrollment' : 'New Enrollment'"
      :confirmText="isEditing ? 'Update' : (isNewStudent ? 'Register & Enroll' : 'Enroll')"
      @confirm="saveEnrollment"
    >
      <div class="form-section-toggle" v-if="!isEditing">
        <button 
          type="button" 
          class="toggle-btn" 
          :class="{ active: !isNewStudent }"
          @click="isNewStudent = false"
          id="btn-select-student"
        >
          Select Existing
        </button>
        <button 
          type="button" 
          class="toggle-btn" 
          :class="{ active: isNewStudent }"
          @click="isNewStudent = true"
          id="btn-register-student"
        >
          Register New
        </button>
      </div>

      <!-- Existing Student Selection -->
      <div class="form-group" v-if="!isNewStudent || isEditing">
        <label class="form-label">Student</label>
        <select class="form-select" v-model="form.studentId" :disabled="isEditing" id="input-studentId">
          <option value="">Select a student</option>
          <option v-for="s in students" :key="s.id" :value="s.id">{{ s.firstName }} {{ s.lastName }}</option>
        </select>
      </div>

      <!-- New Student Registration Fields -->
      <div v-if="isNewStudent && !isEditing" class="new-student-fields fade-in">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">First Name</label>
            <input class="form-input" v-model="form.firstName" placeholder="First Name" required id="input-firstName" />
          </div>
          <div class="form-group">
            <label class="form-label">Last Name</label>
            <input class="form-input" v-model="form.lastName" placeholder="Last Name" required id="input-lastName" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="form-input" v-model="form.email" placeholder="student@university.edu" type="email" required id="input-email" />
        </div>
        <div class="form-group">
          <label class="form-label">Password</label>
          <input class="form-input" v-model="form.password" placeholder="Enter password (default: password123)" type="password" required id="input-password" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Major</label>
            <input class="form-input" v-model="form.major" placeholder="Major" required id="input-major" />
          </div>
          <div class="form-group">
            <label class="form-label">Year</label>
            <select class="form-select" v-model="form.year" id="input-year">
              <option :value="1">1st Year</option>
              <option :value="2">2nd Year</option>
              <option :value="3">3rd Year</option>
              <option :value="4">4th Year</option>
            </select>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Course</label>
        <select class="form-select" v-model="form.courseId" :disabled="isEditing" id="input-courseId">
          <option value="">Select a course</option>
          <option v-for="c in courses" :key="c.id" :value="c.id">{{ c.code }} — {{ c.name }}</option>
        </select>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Grade</label>
          <select class="form-select" v-model="form.grade" id="input-grade">
            <option value="N/A">N/A</option>
            <option value="1">1.00 (Excellent)</option>
            <option value="1.25">1.25</option>
            <option value="1.5">1.50 (Very Good)</option>
            <option value="1.75">1.75</option>
            <option value="2">2.00 (Good)</option>
            <option value="2.25">2.25</option>
            <option value="2.5">2.50 (Satisfactory)</option>
            <option value="2.75">2.75</option>
            <option value="3">3.00 (Passing)</option>
            <option value="4">4.00 (Conditional)</option>
            <option value="5">5.00 (Failing)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="form-select" v-model="form.status" id="input-status">
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="dropped">Dropped</option>
          </select>
        </div>
      </div>
    </ModalForm>

    <!-- Delete Confirm -->
    <ModalForm
      v-model="showDelete"
      title="Remove Enrollment"
      confirmText="Remove"
      confirmClass="btn-danger"
      @confirm="confirmDelete"
    >
      <div class="confirm-dialog">
        <div class="confirm-icon">⚠️</div>
        <p>Remove <strong>{{ deleteTarget?.studentName }}</strong> from <strong>{{ deleteTarget?.courseName }}</strong>?</p>
        <p class="confirm-warning">This will permanently delete this enrollment record.</p>
      </div>
    </ModalForm>

    <div class="toast" :class="toast.type" v-if="toast.show">{{ toast.message }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import ModalForm from '../components/ModalForm.vue'
import { useEnrollmentStore } from '../stores/enrollmentStore'
import { useStudentStore } from '../stores/studentStore'
import { useCourseStore } from '../stores/courseStore'

const enrollmentStore = useEnrollmentStore()
const studentStore = useStudentStore()
const courseStore = useCourseStore()

const search = ref('')
const showForm = ref(false)
const showDelete = ref(false)
const isEditing = ref(false)
const isNewStudent = ref(false)
const editId = ref(null)
const deleteTarget = ref(null)

const form = reactive({
  studentId: '', 
  courseId: '', 
  grade: 'N/A', 
  status: 'active',
  // New student fields
  firstName: '',
  lastName: '',
  email: '',
  major: '',
  year: 1,
  password: ''
})

const toast = reactive({ show: false, message: '', type: 'toast-success' })

onMounted(() => {
  enrollmentStore.fetchEnrollments()
  studentStore.fetchStudents()
  courseStore.fetchCourses()
})

const students = computed(() => studentStore.students)
const courses = computed(() => courseStore.courses)

const filteredEnrollments = computed(() => {
  if (!search.value) return enrollmentStore.enrollments
  const q = search.value.toLowerCase()
  return enrollmentStore.enrollments.filter(e =>
    (e.studentName || '').toLowerCase().includes(q) ||
    (e.courseName || '').toLowerCase().includes(q) ||
    (e.grade || '').toLowerCase().includes(q)
  )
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

function resetForm() {
  Object.assign(form, { 
    studentId: '', 
    courseId: '', 
    grade: 'N/A', 
    status: 'active',
    firstName: '',
    lastName: '',
    email: '',
    major: '',
    year: 1,
    password: ''
  })
  isEditing.value = false
  isNewStudent.value = false
  editId.value = null
}

function openCreate() {
  resetForm()
  showForm.value = true
}

function openEdit(enrollment) {
  isEditing.value = true
  isNewStudent.value = false
  editId.value = enrollment.id
  Object.assign(form, {
    studentId: enrollment.studentId,
    courseId: enrollment.courseId,
    grade: enrollment.grade,
    status: enrollment.status,
  })
  showForm.value = true
}

function openDelete(enrollment) {
  deleteTarget.value = enrollment
  showDelete.value = true
}

async function saveEnrollment() {
  try {
    let finalStudentId = form.studentId

    // 1. If register new student is checked, create student first
    if (isNewStudent.value && !isEditing.value) {
      if (!form.firstName || !form.lastName || !form.email) {
        throw new Error('Please fill in student details')
      }
      const newStudent = await studentStore.createStudent({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        major: form.major,
        year: form.year,
        password: form.password,
        gpa: 0 // Initial GPA
      })
      finalStudentId = newStudent.id
    }

    if (!finalStudentId) throw new Error('Please select or register a student')
    if (!form.courseId) throw new Error('Please select a course')

    // 2. Perform enrollment
    if (isEditing.value) {
      await enrollmentStore.updateEnrollment(editId.value, { 
        studentId: finalStudentId,
        courseId: form.courseId,
        grade: form.grade,
        status: form.status
      })
      showToast('Enrollment updated!', 'toast-success')
    } else {
      await enrollmentStore.createEnrollment({ 
        studentId: finalStudentId,
        courseId: form.courseId,
        grade: form.grade,
        status: form.status
      })
      showToast('Student enrolled successfully!', 'toast-success')
    }
    showForm.value = false
    resetForm()
  } catch (err) {
    showToast('Error: ' + (err.response?.data?.error || err.message), 'toast-error')
  }
}

async function confirmDelete() {
  try {
    await enrollmentStore.deleteEnrollment(deleteTarget.value.id)
    showToast('Enrollment removed.', 'toast-success')
    showDelete.value = false
    deleteTarget.value = null
  } catch (err) {
    showToast('Error removing enrollment.', 'toast-error')
  }
}

function showToast(message, type) {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => { toast.show = false }, 3000)
}
</script>

<style scoped>
.action-btns {
  display: flex;
  gap: 4px;
  justify-content: flex-end;
}

.toolbar-count {
  font-size: 0.82rem;
  color: var(--text-muted);
  font-weight: 600;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-section-toggle {
  display: flex;
  background: rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-sm);
  padding: 4px;
  margin-bottom: 20px;
}

.toggle-btn {
  flex: 1;
  border: none;
  background: none;
  color: var(--text-muted);
  padding: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  border-radius: calc(var(--radius-sm) - 2px);
  transition: all var(--transition-fast);
}

.toggle-btn.active {
  background: var(--accent-indigo);
  color: #fff;
}

.new-student-fields {
  background: rgba(99, 102, 241, 0.05);
  border: 1px solid rgba(99, 102, 241, 0.1);
  border-radius: var(--radius-md);
  padding: 16px;
  margin-bottom: 20px;
}

.fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

