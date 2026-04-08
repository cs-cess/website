<template>
  <Teleport to="body">
    <div class="modal-overlay" v-if="modelValue" @click.self="close" id="modal-overlay">
      <div class="modal-container">
        <div class="modal-header">
          <h3>{{ title }}</h3>
          <button class="btn btn-icon btn-ghost" @click="close" id="modal-close-btn">✕</button>
        </div>
        <div class="modal-body">
          <slot />
        </div>
        <div class="modal-footer" v-if="!hideFooter">
          <button class="btn btn-ghost" @click="close" id="modal-cancel-btn">Cancel</button>
          <button
            class="btn"
            :class="confirmClass"
            @click="$emit('confirm')"
            :disabled="confirmDisabled"
            id="modal-confirm-btn"
          >
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
  title: { type: String, default: 'Modal' },
  confirmText: { type: String, default: 'Save' },
  confirmClass: { type: String, default: 'btn-primary' },
  confirmDisabled: { type: Boolean, default: false },
  hideFooter: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue', 'confirm'])

function close() {
  emit('update:modelValue', false)
}
</script>
