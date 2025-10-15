import axios from './axios'

/**
 * API Clients - Gestion de la clientèle
 * Basé sur la documentation Swagger Mombongo API v1
 */

const clientsApi = {
  /**
   * Récupérer tous les clients
   * @returns {Promise} Liste des clients
   */
  async getAllClients() {
    try {
      console.log('🔄 Appel API: GET /api/Clients')
      const response = await axios.get('/Clients')
      console.log('✅ Clients récupérés:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération clients:', error)
      throw error
    }
  },

  /**
   * Récupérer un client par son ID
   * @param {number} id - ID du client
   * @returns {Promise} Détails du client
   */
  async getClient(id) {
    try {
      console.log('🔄 Appel API: GET /api/Clients/' + id)
      const response = await axios.get(`/api/Clients/${id}`)
      console.log('✅ Client récupéré:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération client:', error)
      throw error
    }
  },

  /**
   * Rechercher des clients (avec critères)
   * @param {Object} searchData - Critères de recherche
   * @returns {Promise} Liste des clients trouvés
   */
  async searchClients(searchData) {
    try {
      console.log('🔄 Appel API: POST /api/Clients/search')
      console.log('📤 Critères:', searchData)
      
      const response = await axios.post('/Clients/search', searchData)
      console.log('✅ Clients trouvés:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur recherche clients:', error)
      console.error('📡 Validation:', error.response?.data?.errors)
      throw error
    }
  },

  /**
   * Créer un nouveau client
   * @param {Object} clientData - Données du client
   * @returns {Promise} Client créé
   */
  async createClient(clientData) {
    try {
      console.log('🔄 Appel API: POST /api/Clients')
      console.log('📤 Données:', clientData)
      
      // Préparer les données dans l'ORDRE du Swagger
      const dataToSend = {
        province: clientData.province || '',
        ville: clientData.ville || '',
        commune: clientData.commune || '',
        quartier: clientData.quartier || '',
        avenue: clientData.avenue || '',
        numero: clientData.numero || '',
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: clientData.statut ?? true,
        idClient: 0,
        nom: clientData.nom,
        prenom: clientData.prenom || '',
        genre: clientData.genre || 'Non spécifié',
        email: clientData.email || '',
        telephone: clientData.telephone || '',
        pieceIdentite: null, // Toujours null (Byte[] non supporté)
        idSite: parseInt(clientData.idSite) || 0
      }
      
      // Ne pas inclure pieceIdentite (format Byte[] non supporté en JSON simple)
      console.log('📤 Données POST complètes:', dataToSend)
      
      const response = await axios.post('/Clients', dataToSend)
      
      console.log('✅ Client créé:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création client:', error)
      console.error('📡 Détails:', error.response?.data)
      throw error
    }
  },

  /**
   * Modifier un client existant
   * @param {number} id - ID du client
   * @param {Object} clientData - Nouvelles données
   * @returns {Promise} Client modifié
   */
  async updateClient(id, clientData) {
    try {
      console.log('🔄 Appel API: PUT /api/Clients/' + id)
      console.log('📤 Données:', clientData)
      
      // Préparer les données dans l'ORDRE du Swagger
      const dataToSend = {
        province: clientData.province || '',
        ville: clientData.ville || '',
        commune: clientData.commune || '',
        quartier: clientData.quartier || '',
        avenue: clientData.avenue || '',
        numero: clientData.numero || '',
        dateCreation: clientData.dateCreation,
        dateLastModification: new Date().toISOString(),
        statut: clientData.statut ?? true,
        idClient: parseInt(id) || 0,
        nom: clientData.nom,
        prenom: clientData.prenom || '',
        genre: clientData.genre || 'Non spécifié',
        email: clientData.email || '',
        telephone: clientData.telephone || '',
        pieceIdentite: null, // Toujours null (Byte[] non supporté)
        idSite: parseInt(clientData.idSite) || 0
      }
      
      // Ne pas inclure pieceIdentite (format Byte[] non supporté en JSON simple)
      console.log('📤 Données PUT complètes:', dataToSend)
      
      const response = await axios.put(`/Clients/${id}`, dataToSend)
      
      console.log('✅ Client modifié:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification client:', error)
      console.error('📡 Détails COMPLETS:', error.response?.data)
      console.error('📡 Erreurs de validation:', error.response?.data?.errors)
      console.error('📡 Message:', error.response?.data?.message)
      console.error('📡 Données envoyées:', {
        dateCreation: clientData.dateCreation,
        dateLastModification: new Date().toISOString(),
        statut: clientData.statut ?? true,
        idClient: id,
        nom: clientData.nom,
        prenom: clientData.prenom || '',
        genre: clientData.genre || 'Non spécifié',
        email: clientData.email || '',
        telephone: clientData.telephone || '',
        pieceIdentite: clientData.pieceIdentite || null,
        idSite: clientData.idSite,
        province: clientData.province || '',
        ville: clientData.ville || '',
        commune: clientData.commune || '',
        quartier: clientData.quartier || '',
        avenue: clientData.avenue || '',
        numero: clientData.numero || ''
      })
      throw error
    }
  },

  /**
   * Supprimer un client
   * @param {number} id - ID du client
   * @returns {Promise} Confirmation de suppression
   */
  async deleteClient(id) {
    try {
      console.log('🔄 Appel API: DELETE /api/Clients/' + id)
      const response = await axios.delete(`/Clients/${id}`)
      console.log('✅ Client supprimé')
      return response
    } catch (error) {
      console.error('❌ Erreur suppression client:', error)
      throw error
    }
  },

  /**
   * Activer/Désactiver un client
   * @param {number} id - ID du client
   * @param {boolean} statut - Nouveau statut
   * @returns {Promise} Client avec statut mis à jour
   */
  async toggleClientStatus(id, statut) {
    try {
      // Récupérer d'abord le client pour avoir toutes ses données
      const clientResponse = await this.getClient(id)
      const client = clientResponse.data
      
      // Mettre à jour avec le nouveau statut
      return await this.updateClient(id, {
        ...client,
        statut: statut
      })
    } catch (error) {
      console.error('❌ Erreur changement statut client:', error)
      throw error
    }
  }
}

export default clientsApi

