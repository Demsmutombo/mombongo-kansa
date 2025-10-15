<template>
  <div class="data-table">
    <div class="table-responsive">
      <table class="table align-items-center mb-0">
        <thead>
          <tr>
            <th 
              v-for="column in columns" 
              :key="column.key"
              class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7"
              :class="column.class"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="loading">
            <td :colspan="columns.length" class="text-center py-4">
              <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Chargement...</span>
              </div>
            </td>
          </tr>
          <tr v-else-if="data.length === 0">
            <td :colspan="columns.length" class="text-center py-4 text-muted">
              Aucune donnée disponible
            </td>
          </tr>
          <tr v-else v-for="(item, index) in data" :key="item.id || index">
            <td v-for="column in columns" :key="column.key" :class="column.class">
              <slot :name="column.key" :item="item" :index="index">
                {{ getNestedValue(item, column.key) }}
              </slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    default: () => []
  },
  columns: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
})

function getNestedValue(obj, path) {
  return path.split('.').reduce((current, key) => current?.[key], obj)
}
</script>

<style scoped>
.data-table {
  background: white;
  border-radius: 0.5rem;
  overflow: hidden;
}

.table th {
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table td {
  border-bottom: 1px solid #f1f3f4;
  vertical-align: middle;
}

.table tbody tr:hover {
  background-color: #f8f9fa;
}
</style>

