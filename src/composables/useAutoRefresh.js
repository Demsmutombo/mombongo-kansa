import { ref, onMounted, onUnmounted } from 'vue'

export function useAutoRefresh(callback, interval = 30000) {
  const isActive = ref(false)
  const intervalId = ref(null)
  const lastRefresh = ref(null)
  const error = ref(null)

  function start() {
    if (intervalId.value) {
      clearInterval(intervalId.value)
    }
    
    isActive.value = true
    intervalId.value = setInterval(async () => {
      try {
        await callback()
        lastRefresh.value = new Date()
        error.value = null
      } catch (err) {
        error.value = err.message
        console.error('❌ Erreur lors de l\'actualisation automatique:', err)
      }
    }, interval)
    
    console.log(`🔄 Actualisation automatique démarrée (${interval}ms)`)
  }

  function stop() {
    if (intervalId.value) {
      clearInterval(intervalId.value)
      intervalId.value = null
    }
    
    isActive.value = false
    console.log('⏹️ Actualisation automatique arrêtée')
  }

  function restart() {
    stop()
    start()
  }

  function setInterval(newInterval) {
    if (isActive.value) {
      stop()
      interval = newInterval
      start()
    } else {
      interval = newInterval
    }
  }

  // Nettoyage automatique
  onUnmounted(() => {
    stop()
  })

  return {
    isActive,
    lastRefresh,
    error,
    start,
    stop,
    restart,
    setInterval
  }
}
