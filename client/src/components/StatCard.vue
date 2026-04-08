<template>
  <div class="stat-card glass-card" :class="colorClass">
    <div class="stat-card-header">
      <span class="stat-icon">{{ icon }}</span>
      <span class="stat-trend" v-if="trend" :class="trend > 0 ? 'trend-up' : 'trend-down'">
        {{ trend > 0 ? '↑' : '↓' }} {{ Math.abs(trend) }}%
      </span>
    </div>
    <div class="stat-value">{{ value }}</div>
    <div class="stat-label">{{ label }}</div>
    <div class="stat-glow"></div>
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '📊' },
  value: { type: [String, Number], default: '0' },
  label: { type: String, default: 'Stat' },
  trend: { type: Number, default: null },
  colorClass: { type: String, default: 'stat-indigo' },
})
</script>

<style scoped>
.stat-card {
  padding: 22px;
  position: relative;
  overflow: hidden;
  cursor: default;
}

.stat-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.stat-icon {
  font-size: 1.6rem;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.04);
}

.stat-trend {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: var(--radius-full);
}

.trend-up {
  color: #34d399;
  background: rgba(16, 185, 129, 0.12);
}

.trend-down {
  color: #fb7185;
  background: rgba(244, 63, 94, 0.12);
}

.stat-value {
  font-family: 'Outfit', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.stat-label {
  font-size: 0.82rem;
  color: var(--text-muted);
  font-weight: 500;
}

.stat-glow {
  position: absolute;
  top: -50%;
  right: -30%;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  opacity: 0.08;
  pointer-events: none;
  transition: opacity var(--transition-base);
}

.stat-card:hover .stat-glow {
  opacity: 0.14;
}

.stat-indigo .stat-glow { background: var(--accent-indigo); }
.stat-cyan .stat-glow { background: var(--accent-cyan); }
.stat-emerald .stat-glow { background: var(--accent-emerald); }
.stat-purple .stat-glow { background: var(--accent-purple); }
.stat-amber .stat-glow { background: var(--accent-amber); }
</style>
