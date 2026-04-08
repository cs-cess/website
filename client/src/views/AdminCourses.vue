<template>
  <div class="admin-courses-page">
    <div class="page-header">
      <div>
        <h1>Manage Courses</h1>
        <p>Create, edit, and delete course offerings.</p>
      </div>
      <button class="btn btn-primary" @click="openCreate" id="add-course-btn">
        ➕ Add Course
      </button>
    </div>

    <div class="toolbar">
      <div class="search-bar">
        <span class="search-icon">🔍</span>
        <input type="text" class="form-input" placeholder="Search courses..." v-model="search" id="course-admin-search" />
      </div>
      <span class="toolbar-count">{{ filteredCourses.length }} courses</span>
    </div>

    <div class="glass-card" style="padding: 0; overflow: hidden;">
      <div class="data-table-wrapper">
        <table class="data-table" id="courses-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Name</th>
              <th>Instructor</th>
              <th>Department</th>
              <th>Credits</th>
              <th>Enrollment</th>
              <th style="width: 120px; text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in filteredCourses" :key="c.id">
              <td><span class="badge badge-info">{{ c.code }}</span></td>
              <td style="color: var(--text-primary); font-weight: 600;">{{ c.name }}</td>
              <td>{{ c.instructor }}</td>
              <td>{{ c.department }}</td>
              <td>{{ c.credits }}</td>
              <td>
                <div class="enrollment-cell">
                  <div class="mini-bar">
                    <div class="mini-bar-fill" :style="{ width: (c.enrolled / c.capacity * 100) + '%' }"></div>
                  </div>
                  <span>{{ c.enrolled }}/{{ c.capacity }}</span>
                </div>
              </td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-icon btn-ghost btn-sm" @click="openEdit(c)" title="Edit">✏️</button>
                  <button class="btn btn-icon btn-ghost btn-sm" @click="openDelete(c)" title="Delete">🗑️</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="empty-state" v-if="filteredCourses.length === 0">
        <span class="empty-icon">📖</span>
        <p>No courses found.</p>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <ModalForm
      v-model="showForm"
      :title="isEditing ? 'Edit Course' : 'Add New Course'"
      :confirmText="isEditing ? 'Update' : 'Create'"
      @confirm="saveCourse"
    >
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Course Code</label>
          <input class="form-input" v-model="form.code" placeholder="e.g. CS301" id="input-code" />
        </div>
        <div class="form-group">
          <label class="form-label">Credits</label>
          <input class="form-input" v-model="form.credits" type="number" min="1" max="6" id="input-credits" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Course Name</label>
        <input class="form-input" v-model="form.name" placeholder="Course title" id="input-name" />
      </div>
      <div class="form-group">
        <label class="form-label">Instructor</label>
        <input class="form-input" v-model="form.instructor" placeholder="Dr. Name" id="input-instructor" />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Department</label>
          <input class="form-input" v-model="form.department" placeholder="Department" id="input-department" />
        </div>
        <div class="form-group">
          <label class="form-label">Capacity</label>
          <input class="form-input" v-model="form.capacity" type="number" min="1" id="input-capacity" />
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Schedule</label>
        <input class="form-input" v-model="form.schedule" placeholder="e.g. Mon/Wed 10:00-11:30" id="input-schedule" />
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-textarea" v-model="form.description" placeholder="Course description..." id="input-description"></textarea>
      </div>
    </ModalForm>

    <!-- Delete Confirm -->
    <ModalForm
      v-model="showDelete"
      title="Delete Course"
      confirmText="Delete"
      confirmClass="btn-danger"
      @confirm="confirmDelete"
    >
      <div class="confirm-dialog">
        <div class="confirm-icon">⚠️</div>
        <p>Are you sure you want to delete <strong>{{ deleteTarget?.code }} — {{ deleteTarget?.name }}</strong>?</p>
        <p class="confirm-warning">All related enrollments will also be removed.</p>
      </div>
    </ModalForm>

    <div class="toast" :class="toast.type" v-if="toast.show">{{ toast.message }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import ModalForm from '../components/ModalForm.vue'
import { useCourseStore } from '../stores/courseStore'

const store = useCourseStore()

const search = ref('')
const showForm = ref(false)
const showDelete = ref(false)
const isEditing = ref(false)
const editId = ref(null)
const deleteTarget = ref(null)

const form = reactive({
  code: '', name: '', instructor: '', credits: 3, capacity: 30, department: '', schedule: '', description: '',
})

const toast = reactive({ show: false, message: '', type: 'toast-success' })

onMounted(() => { store.fetchCourses() })

const filteredCourses = computed(() => {
  if (!search.value) return store.courses
  const q = search.value.toLowerCase()
  return store.courses.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.code.toLowerCase().includes(q) ||
    c.instructor.toLowerCase().includes(q) ||
    c.department.toLowerCase().includes(q)
  )
})

function resetForm() {
  Object.assign(form, { code: '', name: '', instructor: '', credits: 3, capacity: 30, department: '', schedule: '', description: '' })
  isEditing.value = false
  editId.value = null
}

function openCreate() {
  resetForm()
  showForm.value = true
}

function openEdit(course) {
  isEditing.value = true
  editId.value = course.id
  Object.assign(form, {
    code: course.code,
    name: course.name,
    instructor: course.instructor,
    credits: course.credits,
    capacity: course.capacity,
    department: course.department,
    schedule: course.schedule,
    description: course.description,
  })
  showForm.value = true
}

function openDelete(course) {
  deleteTarget.value = course
  showDelete.value = true
}

async function saveCourse() {
  try {
    if (isEditing.value) {
      await store.updateCourse(editId.value, { ...form })
      showToast('Course updated successfully!', 'toast-success')
    } else {
      await store.createCourse({ ...form })
      showToast('Course created successfully!', 'toast-success')
    }
    showForm.value = false
    resetForm()
  } catch (err) {
    showToast('Error: ' + (err.response?.data?.error || err.message), 'toast-error')
  }
}

async function confirmDelete() {
  try {
    await store.deleteCourse(deleteTarget.value.id)
    showToast('Course deleted.', 'toast-success')
    showDelete.value = false
    deleteTarget.value = null
  } catch (err) {
    showToast('Error deleting course.', 'toast-error')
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
.enrollment-cell {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
}

.mini-bar {
  width: 60px;
  height: 4px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 2px;
  overflow: hidden;
}

.mini-bar-fill {
  height: 100%;
  background: var(--gradient-accent);
  border-radius: 2px;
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
