<template>
  <div id="app">
    <!-- Splash Screen au démarrage -->
    <SplashScreen v-if="showSplash" @finished="onSplashFinished" />
    
    <!-- Application principale avec router -->
    <router-view v-else />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/store/auth'
import SplashScreen from './components/SplashScreen.vue'

const showSplash = ref(true)
const authStore = useAuthStore()

onMounted(async () => {
  // Vérifier l'authentification au démarrage si un token existe
  if (authStore.token) {
    try {
      await authStore.checkAuth()
    } catch (error) {
      console.error('Erreur lors de la vérification de l\'authentification:', error)
    }
  }
})

function onSplashFinished() {
  showSplash.value = false
}
</script>

<style>
/* Import des styles Material Dashboard */
@import '../assets/css/material-dashboard.css';
@import '../assets/css/nucleo-icons.css';
@import '../assets/css/nucleo-svg.css';
@import '../assets/css/mombongo-colors.css';

/* Import des polices Material Symbols */
@import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0,0&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap');

/* Import Font Awesome */
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');

/* Styles globaux */
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

#app {
  font-family: 'Inter', sans-serif;
  min-height: 100vh;
  width: 100%;
  background-color: #f0f2f5;
}
</style>
