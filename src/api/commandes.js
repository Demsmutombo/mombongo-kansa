import axios from './axios'

/**
 * API Commandes - Gestion des commandes clients
 * Basé sur la documentation Swagger Mombongo API v1
 */

const commandesApi = {
  /**
   * Récupérer toutes les commandes
   * @returns {Promise} Liste des commandes
   */
  async getAllCommandes() {
    try {
      console.log('🔄 Appel API: GET /Commande')
      const response = await axios.get('/Commande')
      console.log('✅ Commandes récupérées:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération commandes:', error)
      throw error
    }
  },

  /**
   * Récupérer une commande par son ID
   * @param {number} id - ID de la commande
   * @returns {Promise} Détails de la commande
   */
  async getCommande(id) {
    try {
      console.log('🔄 Appel API: GET /Commande/' + id)
      const response = await axios.get(`/Commande/${id}`)
      console.log('✅ Commande récupérée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération commande:', error)
      throw error
    }
  },

  /**
   * Rechercher des commandes (avec critères)
   * @param {Object} searchData - Critères de recherche
   * @returns {Promise} Liste des commandes trouvées
   */
  async searchCommandes(searchData) {
    try {
      console.log('🔄 Appel API: POST /Commande/search')
      console.log('📤 Critères:', searchData)
      
      const response = await axios.post('/Commande/search', searchData)
      console.log('✅ Commandes trouvées:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur recherche commandes:', error)
      throw error
    }
  },

  /**
   * Créer une nouvelle commande
   * @param {Object} commandeData - Données de la commande
   * @returns {Promise} Commande créée
   */
  async createCommande(commandeData) {
    try {
      console.log('🔄 Appel API: POST /Commande')
      console.log('📤 Données:', commandeData)
      
      const response = await axios.post('/Commande', {
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: commandeData.statut || 'En cours',
        idCommande: 0,
        idClient: commandeData.idClient,
        idUtilisateur: commandeData.idUtilisateur,
        dateCommande: commandeData.dateCommande || new Date().toISOString()
      })
      
      console.log('✅ Commande créée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création commande:', error)
      console.error('📡 Détails:', error.response?.data)
      throw error
    }
  },

  /**
   * Modifier une commande existante
   * @param {number} id - ID de la commande
   * @param {Object} commandeData - Nouvelles données
   * @returns {Promise} Commande modifiée
   */
  async updateCommande(id, commandeData) {
    try {
      console.log('🔄 Appel API: PUT /Commande/' + id)
      console.log('📤 Données reçues:', commandeData)
      
      // Convertir les IDs en nombres
      const dataToSend = {
        dateCreation: commandeData.dateCreation || new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: commandeData.statut || 'En cours',
        idCommande: parseInt(id),
        idClient: parseInt(commandeData.idClient),
        idUtilisateur: parseInt(commandeData.idUtilisateur),
        dateCommande: commandeData.dateCommande || new Date().toISOString()
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      
      const response = await axios.put(`/Commande/${id}`, dataToSend)
      
      console.log('✅ Commande modifiée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification commande:', error)
      console.error('📡 Status:', error.response?.status)
      console.error('📡 Détails:', error.response?.data)
      console.error('📡 Erreurs validation:', error.response?.data?.errors)
      throw error
    }
  },

  /**
   * Supprimer une commande
   * @param {number} id - ID de la commande
   * @returns {Promise} Confirmation de suppression
   */
  async deleteCommande(id) {
    try {
      console.log('🔄 Appel API: DELETE /Commande/' + id)
      const response = await axios.delete(`/Commande/${id}`)
      console.log('✅ Commande supprimée')
      return response
    } catch (error) {
      console.error('❌ Erreur suppression commande:', error)
      throw error
    }
  },

  /**
   * Changer le statut d'une commande
   * @param {number} id - ID de la commande
   * @param {string} statut - Nouveau statut (En cours, Terminée, Annulée...)
   * @returns {Promise} Commande avec statut mis à jour
   */
  async updateCommandeStatus(id, statut) {
    try {
      // Récupérer d'abord la commande pour avoir toutes ses données
      const commandeResponse = await this.getCommande(id)
      const commande = commandeResponse.data
      
      // Mettre à jour avec le nouveau statut
      return await this.updateCommande(id, {
        ...commande,
        statut: statut
      })
    } catch (error) {
      console.error('❌ Erreur changement statut commande:', error)
      throw error
    }
  }
}

export default commandesApi

