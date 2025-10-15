<template>
  <transition name="fade">
    <div v-if="show" class="splash-screen bg-white">
      <div class="splash-content">
        <div class="logo-container">
          <img src="/assets/img/logomombongo.png" alt="Mombongo" class="logo-animated" />
        </div>
        <div class="progress mt-4" style="width: 250px; height: 4px;">
          <div class="progress-bar bg-gradient-info progress-bar-animated" role="progressbar" style="width: 100%"></div>
        </div>
        <p class="text-dark font-weight-normal mt-3">Chargement en cours...</p>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const show = ref(true)

const emit = defineEmits(['finished'])

onMounted(() => {
  // Animation de 3 secondes puis disparition
  setTimeout(() => {
    show.value = false
    setTimeout(() => {
      emit('finished')
    }, 500)
  }, 3000)
})
</script>

<style scoped>
.splash-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.splash-content {
  text-align: center;
}

.logo-container {
  margin-bottom: 2rem;
  animation: fadeInScale 1s ease-out;
}

.logo-animated {
  width: 200px;
  height: auto;
  animation: pulse 2s ease-in-out infinite;
  box-shadow: 0 8px 26px -4px rgba(20,20,20,.15), 0 8px 9px -5px rgba(20,20,20,.06);
  border-radius: 0.75rem;
}

/* Animations */
@keyframes fadeInScale {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
