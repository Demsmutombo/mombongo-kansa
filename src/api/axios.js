import axios from 'axios'
import { useAuthStore } from '@/store/auth'
import router from '@/router'

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api', // Proxy Vite
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  withCredentials: false
})

// Request interceptor - Logs + Token
instance.interceptors.request.use(
  (config) => {
    console.log('📡 Requête API:', config.method?.toUpperCase(), config.url)
    
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers.Authorization = `Bearer ${authStore.token}`
    }

    // Ajouter l'ID de la société si disponible (pour le multi-tenant)
    if (authStore.societe?.id) {
      config.headers['X-Societe-ID'] = authStore.societe.id
    }

    return config
  },
  (error) => {
    console.error('❌ Erreur requête:', error)
    return Promise.reject(error)
  }
)

// Response interceptor - Gérer les erreurs globalement
instance.interceptors.response.use(
  (response) => {
    console.log('✅ Réponse API:', response.status, response.config.url)
    return response
  },
  (error) => {
    console.error('❌ Erreur API:', error.message)
    
    if (error.code === 'ECONNABORTED') {
      console.error('⏱️ Timeout - L\'API met trop de temps à répondre')
    }
    
    if (error.code === 'ERR_NETWORK') {
      console.error('🌐 Erreur réseau - Vérifiez votre connexion internet')
    }
    
    if (error.response) {
      const { status } = error.response
      console.error('📡 Status HTTP:', status)

      if (status === 401) {
        // Token expiré ou invalide
        console.error('🔐 Token invalide ou expiré')
        const authStore = useAuthStore()
        authStore.logout()
        router.push('/login')
      }
      
      if (status === 404) {
        console.error('🔍 Endpoint non trouvé:', error.config.url)
      }
    }

    return Promise.reject(error)
  }
)

export default instance

