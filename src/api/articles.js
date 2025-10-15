import axios from './axios'

/**
 * API Articles - Gestion des articles/produits
 * Basé sur la documentation Swagger Mombongo API v1
 */

const articlesApi = {
  /**
   * Récupérer tous les articles d'une société
   * @param {number} societeId - ID de la société
   * @returns {Promise} Liste des articles
   */
  async getArticlesBySociete(societeId) {
    try {
      console.log('🔄 Appel API: GET /Articles/societe/' + societeId)
      const response = await axios.get(`/Articles/societe/${societeId}`)
      console.log('✅ Articles récupérés:', response.data?.length || 0)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération articles:', error)
      throw error
    }
  },

  /**
   * Récupérer un article par son ID
   * @param {number} id - ID de l'article
   * @returns {Promise} Détails de l'article
   */
  async getArticle(id) {
    try {
      console.log('🔄 Appel API: GET /Articles/' + id)
      const response = await axios.get(`/Articles/${id}`)
      console.log('✅ Article récupéré:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération article:', error)
      throw error
    }
  },

  /**
   * Créer un nouvel article
   * @param {Object} articleData - Données de l'article
   * @returns {Promise} Article créé
   */
  async createArticle(articleData) {
    try {
      console.log('🔄 Appel API: POST /Articles')
      console.log('📤 Données:', articleData)
      
      const response = await axios.post('/Articles', {
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: articleData.statut ?? true,
        idArticle: 0,
        libelle: articleData.libelle,
        tva: parseFloat(articleData.tva || 0),
        codeBarreQR: articleData.codeBarreQR || '',
        idSociete: parseInt(articleData.idSociete) || 0,
        perissable: articleData.perissable ?? false,
        remise: parseFloat(articleData.remise || 0),
        withStock: articleData.withStock ?? true
      })
      
      console.log('✅ Article créé:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création article:', error)
      console.error('📡 Détails:', error.response?.data)
      throw error
    }
  },

  /**
   * Modifier un article existant
   * @param {number} id - ID de l'article
   * @param {Object} articleData - Nouvelles données
   * @returns {Promise} Article modifié
   */
  async updateArticle(id, articleData) {
    try {
      console.log('🔄 Appel API: PUT /Articles/' + id)
      console.log('📤 Données:', articleData)
      
      const response = await axios.put(`/Articles/${id}`, {
        dateCreation: articleData.dateCreation,
        dateLastModification: new Date().toISOString(),
        statut: articleData.statut ?? true,
        idArticle: parseInt(id) || 0,
        libelle: articleData.libelle,
        tva: parseFloat(articleData.tva || 0),
        codeBarreQR: articleData.codeBarreQR || '',
        idSociete: parseInt(articleData.idSociete) || 0,
        perissable: articleData.perissable ?? false,
        remise: parseFloat(articleData.remise || 0),
        withStock: articleData.withStock ?? true
      })
      
      console.log('✅ Article modifié:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification article:', error)
      console.error('📡 Détails:', error.response?.data)
      throw error
    }
  },

  /**
   * Supprimer un article
   * @param {number} id - ID de l'article
   * @returns {Promise} Confirmation de suppression
   */
  async deleteArticle(id) {
    try {
      console.log('🔄 Appel API: DELETE /Articles/' + id)
      const response = await axios.delete(`/Articles/${id}`)
      console.log('✅ Article supprimé')
      return response
    } catch (error) {
      console.error('❌ Erreur suppression article:', error)
      throw error
    }
  },

  /**
   * Activer/Désactiver un article
   * @param {number} id - ID de l'article
   * @param {boolean} statut - Nouveau statut
   * @returns {Promise} Article avec statut mis à jour
   */
  async toggleArticleStatus(id, statut) {
    try {
      // Récupérer d'abord l'article pour avoir toutes ses données
      const articleResponse = await this.getArticle(id)
      const article = articleResponse.data
      
      // Mettre à jour avec le nouveau statut
      return await this.updateArticle(id, {
        ...article,
        statut: statut
      })
    } catch (error) {
      console.error('❌ Erreur changement statut article:', error)
      throw error
    }
  }
}

export default articlesApi

