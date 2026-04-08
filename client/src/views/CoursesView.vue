<template>
  <div class="courses-page">
    <div class="page-header">
      <div>
        <h1>Course Catalog</h1>
        <p>Browse and discover available courses for this semester.</p>
      </div>
    </div>

    <div class="toolbar">
      <div class="search-bar">
        <span class="search-icon">🔍</span>
        <input type="text" class="form-input" placeholder="Search courses..." v-model="search" id="course-search" />
      </div>
      <div class="filter-chips">
        <button
          v-for="dept in departments"
          :key="dept"
          class="chip"
          :class="{ 'chip-active': selectedDept === dept }"
          @click="selectedDept = selectedDept === dept ? '' : dept"
        >
          {{ dept }}
        </button>
      </div>
    </div>

    <div class="courses-grid stagger-in">
      <div class="course-card glass-card" v-for="course in filteredCourses" :key="course.id">
        <div class="course-card-top">
          <span class="course-code badge badge-info">{{ course.code }}</span>
          <span class="course-credits">{{ course.credits }} Credits</span>
        </div>
        <h3 class="course-name">{{ course.name }}</h3>
        <p class="course-desc">{{ course.description }}</p>
        <div class="course-meta">
          <div class="meta-item">
            <span class="meta-icon">👨‍🏫</span>
            <span>{{ course.instructor }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-icon">🕐</span>
            <span>{{ course.schedule }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-icon">🏢</span>
            <span>{{ course.department }}</span>
          </div>
        </div>
        <div class="course-footer">
          <div class="enrollment-bar">
            <div class="enrollment-fill" :style="{ width: (course.enrolled / course.capacity * 100) + '%' }"></div>
          </div>
          <span class="enrollment-text">{{ course.enrolled }}/{{ course.capacity }} enrolled</span>
        </div>
      </div>
    </div>

    <div class="empty-state" v-if="filteredCourses.length === 0">
      <span class="empty-icon">📭</span>
      <p>No courses found matching your search.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useCourseStore } from '../stores/courseStore'

const courseStore = useCourseStore()
const search = ref('')
const selectedDept = ref('')

onMounted(() => {
  courseStore.fetchCourses()
})

const departments = computed(() => {
  const depts = [...new Set(courseStore.courses.map(c => c.department))]
  return depts.sort()
})

const filteredCourses = computed(() => {
  let result = courseStore.courses
  if (search.value) {
    const q = search.value.toLowerCase()
    result = result.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q)
    )
  }
  if (selectedDept.value) {
    result = result.filter(c => c.department === selectedDept.value)
  }
  return result
})
</script>

<style scoped>
.filter-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.chip {
  padding: 6px 14px;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.78rem;
  font-weight: 600;
  font-family: 'Inter', sans-serif;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.chip:hover {
  border-color: var(--border-accent);
  color: var(--text-primary);
}

.chip-active {
  background: rgba(99, 102, 241, 0.15);
  border-color: var(--accent-indigo);
  color: #a5b4fc;
}

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 20px;
}

.course-card {
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.course-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.course-credits {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 600;
}

.course-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
}

.course-desc {
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.course-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.meta-icon {
  font-size: 0.85rem;
  width: 20px;
  text-align: center;
}

.course-footer {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--border-subtle);
}

.enrollment-bar {
  height: 4px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 6px;
}

.enrollment-fill {
  height: 100%;
  border-radius: 2px;
  background: var(--gradient-accent);
  transition: width 0.6s ease;
}

.enrollment-text {
  font-size: 0.72rem;
  color: var(--text-muted);
  font-weight: 600;
}

@media (max-width: 768px) {
  .courses-grid {
    grid-template-columns: 1fr;
  }
}
</style>
