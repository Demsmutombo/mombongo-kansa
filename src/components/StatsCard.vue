<template>
  <div class="card">
    <div class="card-header p-3 pt-2">
      <div 
        class="icon icon-lg icon-shape shadow text-center border-radius-xl mt-n4 position-absolute"
        :class="iconClasses"
      >
        <i class="material-symbols-rounded opacity-10" :class="iconName">{{ icon }}</i>
      </div>
      <div class="text-end pt-1">
        <p class="text-sm mb-0 text-capitalize">{{ label }}</p>
        <h4 class="mb-0">{{ formattedValue }}</h4>
        <div v-if="showFooter" class="d-flex align-items-center justify-content-end">
          <span 
            class="badge badge-sm"
            :class="trendBadgeClass"
          >
            <i class="material-symbols-rounded me-1" style="font-size: 12px;">
              {{ trend?.positive ? 'trending_up' : 'trending_down' }}
            </i>
            {{ trend?.value }}%
          </span>
        </div>
      </div>
    </div>
    <div v-if="description" class="card-body pt-0">
      <p class="text-sm text-muted mb-0">{{ description }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: String,
    default: 'analytics'
  },
  color: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'dark'].includes(value)
  },
  showFooter: {
    type: Boolean,
    default: false
  },
  trend: {
    type: Object,
    default: null
  },
  description: {
    type: String,
    default: null
  },
  format: {
    type: String,
    default: 'number', // 'number', 'currency', 'percentage'
    validator: (value) => ['number', 'currency', 'percentage'].includes(value)
  },
  currency: {
    type: String,
    default: '€'
  }
})

// Classes CSS dynamiques pour l'icône
const iconClasses = computed(() => {
  const colorMap = {
    primary: 'bg-gradient-primary shadow-primary',
    secondary: 'bg-gradient-secondary shadow-secondary', 
    success: 'bg-gradient-success shadow-success',
    info: 'bg-gradient-info shadow-info',
    warning: 'bg-gradient-warning shadow-warning',
    danger: 'bg-gradient-danger shadow-danger',
    dark: 'bg-gradient-dark shadow-dark'
  }
  return colorMap[props.color] || colorMap.primary
})

// Nom de l'icône Material
const iconName = computed(() => {
  const iconMap = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    success: 'text-success', 
    info: 'text-info',
    warning: 'text-warning',
    danger: 'text-danger',
    dark: 'text-dark'
  }
  return iconMap[props.color] || iconMap.primary
})

// Formatage de la valeur
const formattedValue = computed(() => {
  if (props.format === 'currency') {
    return `${props.value} ${props.currency}`
  } else if (props.format === 'percentage') {
    return `${props.value}%`
  } else {
    return props.value
  }
})

// Classes pour le badge de tendance
const trendBadgeClass = computed(() => {
  if (!props.trend) return ''
  return props.trend.positive ? 'badge-success' : 'badge-danger'
})
</script>

<style scoped>
.card {
  transition: transform 0.2s ease-in-out;
}

.card:hover {
  transform: translateY(-2px);
}

.icon {
  transition: all 0.3s ease;
}

.card:hover .icon {
  transform: scale(1.1);
}

.badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
}

.badge-success {
  background-color: #28a745;
  color: white;
}

.badge-danger {
  background-color: #dc3545;
  color: white;
}
</style>