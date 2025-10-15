import axios from './axios'

/**
 * API Paiements - Gestion des paiements et règlements
 * Basé sur la documentation Swagger Mombongo API v1
 * Note: L'API a une faute de frappe : "referencePaiemenet" au lieu de "referencePaiement"
 */

const paiementsApi = {
  /**
   * Récupérer tous les paiements
   * @returns {Promise} Liste des paiements
   */
  async getAllPaiements() {
    try {
      console.log('🔄 Appel API: GET /Paiements')
      const response = await axios.get('/Paiements')
      console.log('✅ Paiements récupérés:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération paiements:', error)
      throw error
    }
  },

  /**
   * Récupérer un paiement par son ID
   * @param {number} id - ID du paiement
   * @returns {Promise} Détails du paiement
   */
  async getPaiement(id) {
    try {
      console.log('🔄 Appel API: GET /Paiements/' + id)
      const response = await axios.get(`/Paiements/${id}`)
      console.log('✅ Paiement récupéré:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération paiement:', error)
      throw error
    }
  },

  /**
   * Rechercher des paiements (avec critères)
   * @param {Object} searchData - Critères de recherche
   * @returns {Promise} Liste des paiements trouvés
   */
  async searchPaiements(searchData) {
    try {
      console.log('🔄 Appel API: POST /Paiements/search')
      console.log('📤 Critères:', searchData)
      
      const response = await axios.post('/Paiements/search', searchData)
      console.log('✅ Paiements trouvés:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur recherche paiements:', error)
      throw error
    }
  },

  /**
   * Créer un nouveau paiement
   * @param {Object} paiementData - Données du paiement
   * @returns {Promise} Paiement créé
   */
  async createPaiement(paiementData) {
    try {
      console.log('🔄 Appel API: POST /Paiements')
      console.log('📤 Données reçues:', paiementData)
      
      // Préparer les IDs en s'assurant qu'ils sont des entiers valides
      // IMPORTANT : Si null/undefined, garder null (pas 0) pour idReservation
      const idCommandeValue = paiementData.idCommande ? parseInt(paiementData.idCommande) : 0
      const idReservationValue = paiementData.idReservation ? parseInt(paiementData.idReservation) : null
      
      // S'assurer que ce sont des nombres valides
      const idCommande = isNaN(idCommandeValue) ? 0 : idCommandeValue
      const idReservation = (idReservationValue === null || isNaN(idReservationValue)) ? null : idReservationValue
      
      const dataToSend = {
        datePaiement: paiementData.datePaiement || new Date().toISOString(),
        modePaiement: paiementData.modePaiement || 'Espèces',
        montant: parseFloat(paiementData.montant) || 0,
        referencePaiemenet: paiementData.referencePaiement || '',
        statut: paiementData.statut || 'Payé',
        libelle: paiementData.libelle || '',
        idCommande: idCommande,
        idReservation: idReservation,
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        idPaiement: 0
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      console.log('📊 idCommande:', idCommande, 'type:', typeof idCommande)
      console.log('📊 idReservation:', idReservation, 'type:', typeof idReservation, 'valeur:', idReservation)
      
      const response = await axios.post('/Paiements', dataToSend)
      
      console.log('✅ Paiement créé:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création paiement:', error)
      console.error('📡 Status:', error.response?.status)
      console.error('📡 Détails:', error.response?.data)
      console.error('📡 Erreurs validation:', error.response?.data?.errors)
      throw error
    }
  },

  /**
   * Modifier un paiement existant
   * @param {number} id - ID du paiement
   * @param {Object} paiementData - Nouvelles données
   * @returns {Promise} Paiement modifié
   */
  async updatePaiement(id, paiementData) {
    try {
      console.log('🔄 Appel API: PUT /Paiements/' + id)
      console.log('📤 Données reçues:', paiementData)
      
      // Préparer les IDs en s'assurant qu'ils sont des entiers valides
      // IMPORTANT : Si null/undefined, garder null (pas 0) pour idReservation
      const idCommandeValue = paiementData.idCommande ? parseInt(paiementData.idCommande) : 0
      const idReservationValue = paiementData.idReservation ? parseInt(paiementData.idReservation) : null
      
      // S'assurer que ce sont des nombres valides
      const idCommande = isNaN(idCommandeValue) ? 0 : idCommandeValue
      const idReservation = (idReservationValue === null || isNaN(idReservationValue)) ? null : idReservationValue
      
      // Ordre EXACT du Swagger
      const dataToSend = {
        dateCreation: paiementData.dateCreation || new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: paiementData.statut || 'Payé',
        idPaiement: parseInt(id),
        datePaiement: paiementData.datePaiement || new Date().toISOString(),
        modePaiement: paiementData.modePaiement || 'Espèces',
        montant: parseFloat(paiementData.montant) || 0,
        referencePaiemenet: paiementData.referencePaiement || '',
        libelle: paiementData.libelle || '',
        idCommande: idCommande,
        idReservation: idReservation
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      console.log('📊 idPaiement:', parseInt(id), 'type:', typeof parseInt(id))
      console.log('📊 idCommande:', idCommande, 'type:', typeof idCommande)
      console.log('📊 idReservation:', idReservation, 'type:', typeof idReservation, 'valeur:', idReservation)
      
      const response = await axios.put(`/Paiements/${id}`, dataToSend)
      
      console.log('✅ Paiement modifié:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification paiement:', error)
      console.error('📡 Status:', error.response?.status)
      console.error('📡 Détails:', error.response?.data)
      console.error('📡 JSON Détails:', JSON.stringify(error.response?.data, null, 2))
      console.error('📡 Erreurs validation:', error.response?.data?.errors)
      console.error('📡 JSON Erreurs:', JSON.stringify(error.response?.data?.errors, null, 2))
      throw error
    }
  },

  /**
   * Supprimer un paiement
   * @param {number} id - ID du paiement
   * @returns {Promise} Confirmation de suppression
   */
  async deletePaiement(id) {
    try {
      console.log('🔄 Appel API: DELETE /Paiements/' + id)
      const response = await axios.delete(`/Paiements/${id}`)
      console.log('✅ Paiement supprimé')
      return response
    } catch (error) {
      console.error('❌ Erreur suppression paiement:', error)
      throw error
    }
  },

  /**
   * Récupérer les paiements d'une commande
   * @param {number} idCommande - ID de la commande
   * @returns {Promise} Liste des paiements de cette commande
   */
  async getPaiementsByCommande(idCommande) {
    try {
      console.log('🔍 Recherche paiements pour commande:', idCommande)
      const response = await this.searchPaiements({ idCommande: idCommande })
      return response
    } catch (error) {
      console.error('❌ Erreur récupération paiements par commande:', error)
      throw error
    }
  },

  /**
   * Calculer le total des paiements
   * @param {Array} paiements - Liste des paiements
   * @returns {number} Total des paiements
   */
  calculateTotalPaiements(paiements) {
    return paiements.reduce((total, p) => total + parseFloat(p.montant || 0), 0)
  }
}

export default paiementsApi

