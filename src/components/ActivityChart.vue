<template>
  <div class="activity-chart">
    <div class="card">
      <div class="card-header pb-0">
        <div class="d-flex align-items-center justify-content-between">
          <h6 class="mb-0">
            <i class="material-symbols-rounded me-2">{{ icon }}</i>
            {{ title }}
          </h6>
          <div class="dropdown">
            <button 
              class="btn btn-outline-secondary btn-sm dropdown-toggle" 
              type="button" 
              data-bs-toggle="dropdown"
            >
              {{ selectedPeriod }}
            </button>
            <ul class="dropdown-menu">
              <li v-for="period in periods" :key="period.value">
                <button 
                  class="dropdown-item" 
                  @click="selectPeriod(period.value)"
                  :class="{ active: selectedPeriod === period.label }"
                >
                  {{ period.label }}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="card-body p-3">
        <div class="chart-container" :style="{ height: height + 'px' }">
          <canvas ref="chartCanvas"></canvas>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: 'analytics'
  },
  data: {
    type: Object,
    required: true
  },
  type: {
    type: String,
    default: 'line', // 'line', 'bar', 'doughnut'
    validator: (value) => ['line', 'bar', 'doughnut'].includes(value)
  },
  height: {
    type: Number,
    default: 300
  }
})

const chartCanvas = ref(null)
const selectedPeriod = ref('7 derniers jours')
let chartInstance = null

const periods = [
  { value: '7d', label: '7 derniers jours' },
  { value: '30d', label: '30 derniers jours' },
  { value: '90d', label: '3 derniers mois' },
  { value: '1y', label: '1 an' }
]

function selectPeriod(periodValue) {
  const period = periods.find(p => p.value === periodValue)
  if (period) {
    selectedPeriod.value = period.label
    updateChart()
  }
}

function generateChartData() {
  const days = selectedPeriod.value.includes('7') ? 7 : 
               selectedPeriod.value.includes('30') ? 30 :
               selectedPeriod.value.includes('3') ? 90 : 365

  const labels = []
  const datasets = []

  // Générer les labels (dates)
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    labels.push(date.toLocaleDateString('fr-FR', { 
      month: 'short', 
      day: 'numeric' 
    }))
  }

  // Générer les données pour chaque activité
  Object.keys(props.data).forEach((key, index) => {
    const color = getColor(index)
    datasets.push({
      label: key,
      data: generateRandomData(days),
      borderColor: color,
      backgroundColor: color + '20',
      tension: 0.4,
      fill: props.type === 'line'
    })
  })

  return { labels, datasets }
}

function generateRandomData(days) {
  const data = []
  let baseValue = Math.floor(Math.random() * 50) + 10
  
  for (let i = 0; i < days; i++) {
    baseValue += Math.floor(Math.random() * 10) - 5
    data.push(Math.max(0, baseValue))
  }
  
  return data
}

function getColor(index) {
  const colors = [
    '#e3f2fd', '#f3e5f5', '#e8f5e8', '#fff3e0',
    '#fce4ec', '#e0f2f1', '#f1f8e9', '#fff8e1'
  ]
  return colors[index % colors.length]
}

function createChart() {
  if (!chartCanvas.value) return

  const ctx = chartCanvas.value.getContext('2d')
  const chartData = generateChartData()

  const config = {
    type: props.type,
    data: chartData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
        },
        tooltip: {
          mode: 'index',
          intersect: false,
        }
      },
      scales: props.type !== 'doughnut' ? {
        x: {
          display: true,
          title: {
            display: true,
            text: 'Période'
          }
        },
        y: {
          display: true,
          title: {
            display: true,
            text: 'Nombre'
          }
        }
      } : undefined,
      interaction: {
        mode: 'nearest',
        axis: 'x',
        intersect: false
      }
    }
  }

  // Détruire le graphique existant
  if (chartInstance) {
    chartInstance.destroy()
  }

  // Créer le nouveau graphique
  chartInstance = new Chart(ctx, config)
}

function updateChart() {
  if (chartInstance) {
    const chartData = generateChartData()
    chartInstance.data = chartData
    chartInstance.update()
  }
}

// Watchers
watch(() => props.data, () => {
  updateChart()
}, { deep: true })

watch(() => props.type, () => {
  nextTick(() => {
    createChart()
  })
})

// Lifecycle
onMounted(() => {
  nextTick(() => {
    createChart()
  })
})

onUnmounted(() => {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
</script>

<style scoped>
.activity-chart {
  width: 100%;
}

.chart-container {
  position: relative;
  width: 100%;
}

.dropdown-item.active {
  background-color: #007bff;
  color: white;
}

.card {
  transition: transform 0.2s ease-in-out;
}

.card:hover {
  transform: translateY(-2px);
}
</style>
