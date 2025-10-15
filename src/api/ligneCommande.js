import axios from './axios'

/**
 * API LigneCommande - Gestion des lignes/articles de commande
 * Basé sur la documentation Swagger Mombongo API v1
 */

const ligneCommandeApi = {
  /**
   * Récupérer toutes les lignes de commande
   * @returns {Promise} Liste des lignes de commande
   */
  async getAllLignesCommande() {
    try {
      console.log('🔄 Appel API: GET /LigneCommande')
      const response = await axios.get('/LigneCommande')
      console.log('✅ Lignes commande récupérées:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération lignes commande:', error)
      throw error
    }
  },

  /**
   * Récupérer une ligne de commande par son ID
   * @param {number} id - ID de la ligne de commande
   * @returns {Promise} Détails de la ligne de commande
   */
  async getLigneCommande(id) {
    try {
      console.log('🔄 Appel API: GET /LigneCommande/' + id)
      const response = await axios.get(`/LigneCommande/${id}`)
      console.log('✅ Ligne commande récupérée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération ligne commande:', error)
      throw error
    }
  },

  /**
   * Rechercher des lignes de commande (avec critères)
   * @param {Object} searchData - Critères de recherche
   * @returns {Promise} Liste des lignes de commande trouvées
   */
  async searchLignesCommande(searchData) {
    try {
      console.log('🔄 Appel API: POST /LigneCommande/search')
      console.log('📤 Critères:', searchData)
      
      const response = await axios.post('/LigneCommande/search', searchData)
      console.log('✅ Lignes commande trouvées:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur recherche lignes commande:', error)
      throw error
    }
  },

  /**
   * Créer une nouvelle ligne de commande
   * @param {Object} ligneData - Données de la ligne de commande
   * @returns {Promise} Ligne de commande créée
   */
  async createLigneCommande(ligneData) {
    try {
      console.log('🔄 Appel API: POST /LigneCommande')
      console.log('📤 Données:', ligneData)
      
      const response = await axios.post('/LigneCommande', {
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: ligneData.statut ?? true,
        idLigneCommande: 0,
        idCommande: ligneData.idCommande,
        idStock: ligneData.idStock,
        quantite: ligneData.quantite || 0,
        prixUnitaire: ligneData.prixUnitaire || 0,
        tva: ligneData.tva || 0,
        remise: ligneData.remise || 0
      })
      
      console.log('✅ Ligne commande créée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création ligne commande:', error)
      console.error('📡 Détails:', error.response?.data)
      throw error
    }
  },

  /**
   * Modifier une ligne de commande existante
   * @param {number} id - ID de la ligne de commande
   * @param {Object} ligneData - Nouvelles données
   * @returns {Promise} Ligne de commande modifiée
   */
  async updateLigneCommande(id, ligneData) {
    try {
      console.log('🔄 Appel API: PUT /LigneCommande/' + id)
      console.log('📤 Données:', ligneData)
      
      const response = await axios.put(`/LigneCommande/${id}`, {
        dateCreation: ligneData.dateCreation,
        dateLastModification: new Date().toISOString(),
        statut: ligneData.statut ?? true,
        idLigneCommande: id,
        idCommande: ligneData.idCommande,
        idStock: ligneData.idStock,
        quantite: ligneData.quantite || 0,
        prixUnitaire: ligneData.prixUnitaire || 0,
        tva: ligneData.tva || 0,
        remise: ligneData.remise || 0
      })
      
      console.log('✅ Ligne commande modifiée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification ligne commande:', error)
      console.error('📡 Détails:', error.response?.data)
      throw error
    }
  },

  /**
   * Supprimer une ligne de commande
   * @param {number} id - ID de la ligne de commande
   * @returns {Promise} Confirmation de suppression
   */
  async deleteLigneCommande(id) {
    try {
      console.log('🔄 Appel API: DELETE /LigneCommande/' + id)
      const response = await axios.delete(`/LigneCommande/${id}`)
      console.log('✅ Ligne commande supprimée')
      return response
    } catch (error) {
      console.error('❌ Erreur suppression ligne commande:', error)
      throw error
    }
  },

  /**
   * Récupérer les lignes d'une commande spécifique
   * @param {number} idCommande - ID de la commande
   * @returns {Promise} Liste des lignes de cette commande
   */
  async getLignesByCommande(idCommande) {
    try {
      console.log('🔄 Recherche lignes pour commande:', idCommande)
      // Utiliser la recherche avec idCommande
      const response = await this.searchLignesCommande({ idCommande: idCommande })
      return response
    } catch (error) {
      console.error('❌ Erreur récupération lignes par commande:', error)
      throw error
    }
  },

  /**
   * Calculer le total d'une ligne (avec TVA et remise)
   * @param {Object} ligne - Ligne de commande
   * @returns {number} Total calculé
   */
  calculateLineTotal(ligne) {
    const sousTotal = parseFloat(ligne.quantite) * parseFloat(ligne.prixUnitaire)
    const montantTVA = sousTotal * (parseFloat(ligne.tva) / 100)
    const montantRemise = sousTotal * (parseFloat(ligne.remise) / 100)
    return sousTotal + montantTVA - montantRemise
  }
}

export default ligneCommandeApi

