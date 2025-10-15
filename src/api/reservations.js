import axios from './axios'

const reservationsApi = {
  /**
   * Récupérer toutes les réservations
   * @returns {Promise} Liste des réservations
   */
  async getReservations() {
    try {
      console.log('🔄 Appel API: GET /Reservations')
      const response = await axios.get('/Reservations')
      console.log('✅ Réservations récupérées:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération réservations:', error)
      throw error
    }
  },

  /**
   * Récupérer une réservation par ID
   * @param {number} id - ID de la réservation
   * @returns {Promise} Réservation
   */
  async getReservation(id) {
    try {
      console.log('🔄 Appel API: GET /Reservations/' + id)
      const response = await axios.get(`/Reservations/${id}`)
      console.log('✅ Réservation récupérée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération réservation:', error)
      throw error
    }
  },

  /**
   * Créer une nouvelle réservation
   * @param {Object} reservationData - Données de la réservation
   * @returns {Promise} Réservation créée
   */
  async createReservation(reservationData) {
    try {
      console.log('🔄 Appel API: POST /Reservations')
      console.log('📤 Données reçues:', reservationData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: reservationData.statut || 'En attente',
        idReservation: 0, // Sera généré par le backend
        idArticle: parseInt(reservationData.idArticle) || 0,
        nomClient: reservationData.nomClient || '',
        telephoneClient: reservationData.telephoneClient || '',
        adresseClient: reservationData.adresseClient || '',
        dateDebut: reservationData.dateDebut || new Date().toISOString(),
        dateFin: reservationData.dateFin || new Date().toISOString(),
        dateReservation: reservationData.dateReservation || new Date().toISOString(),
        prixUnitaire: parseFloat(reservationData.prixUnitaire) || 0,
        quantite: parseFloat(reservationData.quantite) || 0,
        montantTotal: parseFloat(reservationData.montantTotal) || 0,
        montantAvance: parseFloat(reservationData.montantAvance) || 0,
        commentaire: reservationData.commentaire || '',
        modePaiement: reservationData.modePaiement || 'cash'
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.post('/Reservations', dataToSend)
      console.log('✅ Réservation créée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création réservation:', error)
      throw error
    }
  },

  /**
   * Modifier une réservation existante
   * @param {number} id - ID de la réservation
   * @param {Object} reservationData - Nouvelles données
   * @returns {Promise} Réservation modifiée
   */
  async updateReservation(id, reservationData) {
    try {
      console.log('🔄 Appel API: PUT /Reservations/' + id)
      console.log('📤 Données reçues:', reservationData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        dateCreation: reservationData.dateCreation || new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: reservationData.statut || 'En attente',
        idReservation: parseInt(id),
        idArticle: parseInt(reservationData.idArticle) || 0,
        nomClient: reservationData.nomClient || '',
        telephoneClient: reservationData.telephoneClient || '',
        adresseClient: reservationData.adresseClient || '',
        dateDebut: reservationData.dateDebut || new Date().toISOString(),
        dateFin: reservationData.dateFin || new Date().toISOString(),
        dateReservation: reservationData.dateReservation || new Date().toISOString(),
        prixUnitaire: parseFloat(reservationData.prixUnitaire) || 0,
        quantite: parseFloat(reservationData.quantite) || 0,
        montantTotal: parseFloat(reservationData.montantTotal) || 0,
        montantAvance: parseFloat(reservationData.montantAvance) || 0,
        commentaire: reservationData.commentaire || '',
        modePaiement: reservationData.modePaiement || 'cash'
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.put(`/Reservations/${id}`, dataToSend)
      console.log('✅ Réservation modifiée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification réservation:', error)
      throw error
    }
  },

  /**
   * Supprimer une réservation
   * @param {number} id - ID de la réservation
   * @returns {Promise} Confirmation de suppression
   */
  async deleteReservation(id) {
    try {
      console.log('🔄 Appel API: DELETE /Reservations/' + id)
      const response = await axios.delete(`/Reservations/${id}`)
      console.log('✅ Réservation supprimée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur suppression réservation:', error)
      throw error
    }
  },

  /**
   * Rechercher des réservations
   * @param {Object} searchParams - Paramètres de recherche
   * @returns {Promise} Résultats de recherche
   */
  async searchReservations(searchParams) {
    try {
      console.log('🔄 Appel API: GET /Reservations/search')
      console.log('📤 Paramètres de recherche:', searchParams)
      
      const response = await axios.get('/Reservations/search', {
        params: searchParams
      })
      
      console.log('✅ Résultats de recherche:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur recherche réservations:', error)
      throw error
    }
  },

  /**
   * Changer le statut d'une réservation
   * @param {number} id - ID de la réservation
   * @param {string} statut - Nouveau statut
   * @returns {Promise} Réservation mise à jour
   */
  async updateReservationStatus(id, statut) {
    try {
      console.log('🔄 Appel API: PUT /Reservations/' + id + ' (statut: ' + statut + ')')
      
      // Récupérer d'abord la réservation actuelle
      const currentReservation = await this.getReservation(id)
      const currentData = currentReservation.data
      
      // Mettre à jour uniquement le statut
      const updatedData = {
        ...currentData,
        statut: statut,
        dateLastModification: new Date().toISOString()
      }
      
      return await this.updateReservation(id, updatedData)
    } catch (error) {
      console.error('❌ Erreur changement statut réservation:', error)
      throw error
    }
  }
}

export default reservationsApi