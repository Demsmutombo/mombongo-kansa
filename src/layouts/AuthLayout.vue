<template>
  <div class="auth-layout">
    <router-view />
  </div>
</template>

<script setup>
// Layout pour les pages d'authentification (Login, Register)
</script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 0;
  padding: 0;
}
</style>

<style>
/* Styles globaux pour assurer la pleine hauteur */
html, body {
  height: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
  width: 100%;
}
</style>

