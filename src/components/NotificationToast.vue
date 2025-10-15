<template>
  <div 
    v-if="visible" 
    class="toast-container position-fixed top-0 end-0 p-3"
    style="z-index: 9999;"
  >
    <div 
      class="toast show" 
      :class="toastClass"
      role="alert"
    >
      <div class="toast-header">
        <div class="d-flex align-items-center">
          <i class="material-symbols-rounded me-2" :class="iconClass">{{ icon }}</i>
          <strong class="me-auto">{{ title }}</strong>
        </div>
        <button 
          type="button" 
          class="btn-close" 
          @click="hide"
        ></button>
      </div>
      <div class="toast-body">
        {{ message }}
        <div v-if="progress !== null" class="mt-2">
          <div class="progress" style="height: 4px;">
            <div 
              class="progress-bar" 
              :class="progressBarClass"
              :style="{ width: progress + '%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  type: {
    type: String,
    default: 'info',
    validator: (value) => ['success', 'error', 'warning', 'info'].includes(value)
  },
  title: {
    type: String,
    default: 'Notification'
  },
  message: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 5000
  },
  progress: {
    type: Number,
    default: null
  },
  autoHide: {
    type: Boolean,
    default: true
  }
})

const visible = ref(false)
let hideTimeout = null

const toastClass = computed(() => {
  const classes = {
    success: 'bg-success text-white',
    error: 'bg-danger text-white',
    warning: 'bg-warning text-dark',
    info: 'bg-info text-white'
  }
  return classes[props.type] || classes.info
})

const iconClass = computed(() => {
  const classes = {
    success: 'text-white',
    error: 'text-white',
    warning: 'text-dark',
    info: 'text-white'
  }
  return classes[props.type] || classes.info
})

const icon = computed(() => {
  const icons = {
    success: 'check_circle',
    error: 'error',
    warning: 'warning',
    info: 'info'
  }
  return icons[props.type] || icons.info
})

const progressBarClass = computed(() => {
  const classes = {
    success: 'bg-white',
    error: 'bg-white',
    warning: 'bg-dark',
    info: 'bg-white'
  }
  return classes[props.type] || classes.info
})

function show() {
  visible.value = true
  
  if (props.autoHide && props.duration > 0) {
    hideTimeout = setTimeout(() => {
      hide()
    }, props.duration)
  }
}

function hide() {
  visible.value = false
  
  if (hideTimeout) {
    clearTimeout(hideTimeout)
    hideTimeout = null
  }
}

// Auto-show on mount
onMounted(() => {
  show()
})

// Cleanup on unmount
onUnmounted(() => {
  if (hideTimeout) {
    clearTimeout(hideTimeout)
  }
})

// Expose methods
defineExpose({
  show,
  hide
})
</script>

<style scoped>
.toast-container {
  animation: slideInRight 0.3s ease-out;
}

@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.toast {
  min-width: 300px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border: none;
}

.toast-header {
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.progress {
  background-color: rgba(255, 255, 255, 0.2);
}

.progress-bar {
  transition: width 0.3s ease;
}
</style>
