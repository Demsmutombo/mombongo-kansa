import axios from './axios'

const societeApi = {
  // Récupérer toutes les sociétés (Super-Admin)
  async getAllSocietes() {
    try {
      console.log('🔄 Appel API: GET /Societes')
      console.log('📡 Proxy Vite → https://mombongo.asdc-rdc.org/api/Societes')
      
      // Appel via le proxy Vite (contourne le problème CORS du serveur)
      const response = await axios.get('/Societes', {
        timeout: 120000 // 2 minutes
      })
      
      console.log('✅ Sociétés récupérées:', response.data)
      console.log('📊 Nombre:', response.data?.length || 0)
      
      return response
    } catch (error) {
      console.error('❌ Erreur récupération sociétés:', error)
      console.error('📡 Détails erreur:', error.response?.data)
      console.error('📡 Status:', error.response?.status)
      console.error('📡 Message:', error.message)
      throw error
    }
  },

  // Récupérer une société par ID
  async getSociete(id) {
    try {
      console.log('🔄 Appel API: GET /Societes/' + id)
      const response = await axios.get(`/Societes/${id}`)
      console.log('✅ Société récupérée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération société:', error)
      throw error
    }
  },

  // Créer une nouvelle société
  async createSociete(societeData) {
    try {
      const response = await axios.post('/Societes', societeData)
      return response
    } catch (error) {
      console.error('❌ Erreur création société:', error)
      throw error
    }
  },

  // Modifier une société
  async updateSociete(id, societeData) {
    try {
      const response = await axios.put(`/Societes/${id}`, societeData)
      return response
    } catch (error) {
      console.error('❌ Erreur modification société:', error)
      throw error
    }
  },

  // Supprimer une société
  async deleteSociete(id) {
    try {
      const response = await axios.delete(`/Societes/${id}`)
      return response
    } catch (error) {
      console.error('❌ Erreur suppression société:', error)
      throw error
    }
  },

  // Récupérer les statistiques d'une société
  async getSocieteStats(id) {
    try {
      const response = await axios.get(`/Societes/${id}/stats`)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération stats société:', error)
      throw error
    }
  },

  // Récupérer les utilisateurs d'une société
  async getSocieteUsers(id) {
    try {
      const response = await axios.get(`/Societes/${id}/users`)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération utilisateurs société:', error)
      throw error
    }
  },

  // Activer/Désactiver une société
  async toggleSocieteStatus(id, status) {
    try {
      const response = await axios.patch(`/Societes/${id}/status`, { statut: status })
      return response
    } catch (error) {
      console.error('❌ Erreur changement statut société:', error)
      throw error
    }
  }
}

export default societeApi
