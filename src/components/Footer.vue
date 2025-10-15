<template>
  <footer class="footer py-3">
    <div class="container-fluid">
      <div class="row align-items-center justify-content-lg-between">
        <div class="col-lg-6 mb-lg-0 mb-4">
          <div class="copyright text-center text-sm text-muted">
            © {{ currentYear }} 
            <span class="text-info font-weight-bold">Kansa Business</span> - Tous droits réservés
          </div>
        </div>
        <div class="col-lg-6">
          <ul class="nav nav-footer justify-content-center justify-content-lg-end">
            <li class="nav-item">
              <a href="#" class="nav-link text-muted pe-0">Support</a>
            </li>
            <li class="nav-item">
              <a href="#" class="nav-link text-muted pe-0">Documentation</a>
            </li>
            <li class="nav-item">
              <a href="#" class="nav-link text-muted pe-0">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style scoped>
.footer {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.nav-link {
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: #17a2b8 !important;
}
</style>

