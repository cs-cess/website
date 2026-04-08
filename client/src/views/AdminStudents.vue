<template>
  <div class="admin-students-page">
    <div class="page-header">
      <div>
        <h1>Manage Students</h1>
        <p>Create, edit, and delete student records.</p>
      </div>
      <button class="btn btn-primary" @click="openCreate" id="add-student-btn">
        ➕ Add Student
      </button>
    </div>

    <div class="toolbar">
      <div class="search-bar">
        <span class="search-icon">🔍</span>
        <input type="text" class="form-input" placeholder="Search students..." v-model="search" id="student-search" />
      </div>
      <span class="toolbar-count">{{ filteredStudents.length }} students</span>
    </div>

    <div class="glass-card" style="padding: 0; overflow: hidden;">
      <div class="data-table-wrapper">
        <table class="data-table" id="students-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Email</th>
              <th>Major</th>
              <th>Year</th>
              <th>GPA</th>
              <th style="width: 120px; text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="s in filteredStudents" :key="s.id">
              <td>
                <div class="student-cell">
                  <div class="avatar" :class="avatarColor(s.id)">{{ s.avatar }}</div>
                  <span>{{ s.firstName }} {{ s.lastName }}</span>
                </div>
              </td>
              <td>{{ s.email }}</td>
              <td>{{ s.major }}</td>
              <td>{{ s.year }}</td>
              <td><span class="badge" :class="gpaClass(s.gpa)">{{ parseFloat(s.gpa).toFixed(2) }}</span></td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-icon btn-ghost btn-sm" @click="openEdit(s)" title="Edit">✏️</button>
                  <button class="btn btn-icon btn-ghost btn-sm" @click="openDelete(s)" title="Delete">🗑️</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="empty-state" v-if="filteredStudents.length === 0">
        <span class="empty-icon">👥</span>
        <p>No students found.</p>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <ModalForm
      v-model="showForm"
      :title="isEditing ? 'Edit Student' : 'Add New Student'"
      :confirmText="isEditing ? 'Update' : 'Create'"
      @confirm="saveStudent"
    >
      <div class="form-group">
        <label class="form-label">First Name</label>
        <input class="form-input" v-model="form.firstName" placeholder="Enter first name" id="input-firstName" />
      </div>
      <div class="form-group">
        <label class="form-label">Last Name</label>
        <input class="form-input" v-model="form.lastName" placeholder="Enter last name" id="input-lastName" />
      </div>
      <div class="form-group">
        <label class="form-label">Email</label>
        <input class="form-input" v-model="form.email" placeholder="student@university.edu" type="email" id="input-email" />
      </div>
      <div class="form-group" v-if="!isEditing">
        <label class="form-label">Password</label>
        <input class="form-input" v-model="form.password" placeholder="Enter password (default: password123)" type="password" id="input-password" />
      </div>
      <div class="form-group">
        <label class="form-label">Major</label>
        <input class="form-input" v-model="form.major" placeholder="e.g. Computer Science" id="input-major" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Year</label>
          <select class="form-select" v-model="form.year" id="input-year">
            <option :value="1">1st Year</option>
            <option :value="2">2nd Year</option>
            <option :value="3">3rd Year</option>
            <option :value="4">4th Year</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">GPA</label>
          <input class="form-input" v-model="form.gpa" placeholder="1.25" type="number" step="0.01" min="1" max="5" id="input-gpa" />
        </div>
      </div>
    </ModalForm>

    <!-- Delete Confirm Modal -->
    <ModalForm
      v-model="showDelete"
      title="Delete Student"
      confirmText="Delete"
      confirmClass="btn-danger"
      @confirm="confirmDelete"
    >
      <div class="confirm-dialog">
        <div class="confirm-icon">⚠️</div>
        <p>Are you sure you want to delete <strong>{{ deleteTarget?.firstName }} {{ deleteTarget?.lastName }}</strong>?</p>
        <p class="confirm-warning">This action cannot be undone. All related enrollments will also be removed.</p>
      </div>
    </ModalForm>

    <!-- Toast -->
    <div class="toast" :class="toast.type" v-if="toast.show">{{ toast.message }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import ModalForm from '../components/ModalForm.vue'
import { useStudentStore } from '../stores/studentStore'

const store = useStudentStore()

const search = ref('')
const showForm = ref(false)
const showDelete = ref(false)
const isEditing = ref(false)
const editId = ref(null)
const deleteTarget = ref(null)

const form = reactive({
  firstName: '', lastName: '', email: '', major: '', year: 1, gpa: 0, password: '',
})

const toast = reactive({ show: false, message: '', type: 'toast-success' })

onMounted(() => { store.fetchStudents() })

const filteredStudents = computed(() => {
  if (!search.value) return store.students
  const q = search.value.toLowerCase()
  return store.students.filter(s =>
    (s.firstName || '').toLowerCase().includes(q) ||
    (s.lastName || '').toLowerCase().includes(q) ||
    (s.email || '').toLowerCase().includes(q) ||
    (s.major || '').toLowerCase().includes(q)
  )
})

function avatarColor(id) {
  const colors = ['avatar-indigo', 'avatar-cyan', 'avatar-emerald', 'avatar-purple']
  return colors[id % colors.length]
}

function gpaClass(gpa) {
  if (gpa <= 1.5) return 'badge-success'
  if (gpa <= 2.5) return 'badge-info'
  if (gpa <= 3) return 'badge-warning'
  return 'badge-danger'
}

function resetForm() {
  Object.assign(form, { firstName: '', lastName: '', email: '', major: '', year: 1, gpa: 0, password: '' })
  isEditing.value = false
  editId.value = null
}

function openCreate() {
  resetForm()
  showForm.value = true
}

function openEdit(student) {
  isEditing.value = true
  editId.value = student.id
  Object.assign(form, {
    firstName: student.firstName,
    lastName: student.lastName,
    email: student.email,
    major: student.major,
    year: student.year,
    gpa: student.gpa,
  })
  showForm.value = true
}

function openDelete(student) {
  deleteTarget.value = student
  showDelete.value = true
}

async function saveStudent() {
  try {
    if (isEditing.value) {
      await store.updateStudent(editId.value, { ...form })
      showToast('Student updated successfully!', 'toast-success')
    } else {
      await store.createStudent({ ...form })
      showToast('Student created successfully!', 'toast-success')
    }
    showForm.value = false
    resetForm()
  } catch (err) {
    showToast('Error: ' + (err.response?.data?.error || err.message), 'toast-error')
  }
}

async function confirmDelete() {
  try {
    await store.deleteStudent(deleteTarget.value.id)
    showToast('Student deleted.', 'toast-success')
    showDelete.value = false
    deleteTarget.value = null
  } catch (err) {
    showToast('Error deleting student.', 'toast-error')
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
.student-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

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
</style>
