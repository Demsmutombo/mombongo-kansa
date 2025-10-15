import axios from './axios'

const sitesApi = {
  /**
   * Récupérer tous les sites
   * @returns {Promise} Liste des sites
   */
  async getSites() {
    try {
      console.log('🔄 Appel API: GET /Sites')
      const response = await axios.get('/Sites')
      console.log('✅ Sites récupérés:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération sites:', error)
      throw error
    }
  },

  /**
   * Récupérer un site par ID
   * @param {number} id - ID du site
   * @returns {Promise} Site
   */
  async getSite(id) {
    try {
      console.log('🔄 Appel API: GET /Sites/' + id)
      const response = await axios.get(`/Sites/${id}`)
      console.log('✅ Site récupéré:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération site:', error)
      throw error
    }
  },

  /**
   * Récupérer les sites d'une société
   * @param {number} idSociete - ID de la société
   * @returns {Promise} Sites de la société
   */
  async getSitesBySociete(idSociete) {
    try {
      console.log('🔄 Appel API: GET /Sites/societe/' + idSociete)
      const response = await axios.get(`/Sites/societe/${idSociete}`)
      console.log('✅ Sites de la société récupérés:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération sites par société:', error)
      throw error
    }
  },

  /**
   * Rechercher des sites
   * @param {string} query - Critères de recherche
   * @returns {Promise} Sites trouvés
   */
  async searchSites(query) {
    try {
      console.log('🔄 Appel API: GET /Sites/search avec query:', query)
      const response = await axios.get('/Sites/search', { params: { q: query } })
      console.log('✅ Sites trouvés:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur recherche sites:', error)
      throw error
    }
  },

  /**
   * Créer un nouveau site
   * @param {Object} siteData - Données du site
   * @returns {Promise} Site créé
   */
  async createSite(siteData) {
    try {
      console.log('🔄 Appel API: POST /Sites')
      console.log('📤 Données reçues:', siteData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        province: siteData.province || '',
        ville: siteData.ville || '',
        commune: siteData.commune || '',
        quartier: siteData.quartier || '',
        avenue: siteData.avenue || '',
        numero: siteData.numero || '',
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: siteData.statut !== undefined ? siteData.statut : true,
        idSite: 0, // Sera généré par le backend
        nomSite: siteData.nomSite || '',
        contact: siteData.contact || '',
        idSociete: siteData.idSociete || 0
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.post('/Sites', dataToSend)
      console.log('✅ Site créé:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création site:', error)
      throw error
    }
  },

  /**
   * Modifier un site existant
   * @param {number} id - ID du site
   * @param {Object} siteData - Nouvelles données
   * @returns {Promise} Site modifié
   */
  async updateSite(id, siteData) {
    try {
      console.log('🔄 Appel API: PUT /Sites/' + id)
      console.log('📤 Données reçues:', siteData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        province: siteData.province || '',
        ville: siteData.ville || '',
        commune: siteData.commune || '',
        quartier: siteData.quartier || '',
        avenue: siteData.avenue || '',
        numero: siteData.numero || '',
        dateCreation: siteData.dateCreation || new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: siteData.statut !== undefined ? siteData.statut : true,
        idSite: parseInt(id),
        nomSite: siteData.nomSite || '',
        contact: siteData.contact || '',
        idSociete: siteData.idSociete || 0
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.put(`/Sites/${id}`, dataToSend)
      console.log('✅ Site modifié:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification site:', error)
      throw error
    }
  },

  /**
   * Supprimer un site
   * @param {number} id - ID du site
   * @returns {Promise} Confirmation de suppression
   */
  async deleteSite(id) {
    try {
      console.log('🔄 Appel API: DELETE /Sites/' + id)
      const response = await axios.delete(`/Sites/${id}`)
      console.log('✅ Site supprimé:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur suppression site:', error)
      throw error
    }
  },

  /**
   * Changer le statut d'un site
   * @param {number} id - ID du site
   * @param {boolean} statut - Nouveau statut
   * @returns {Promise} Site mis à jour
   */
  async updateSiteStatus(id, statut) {
    try {
      console.log('🔄 Appel API: PUT /Sites/' + id + ' (statut: ' + statut + ')')
      
      // Récupérer d'abord le site actuel
      const currentSite = await this.getSite(id)
      const currentData = currentSite.data
      
      // Mettre à jour uniquement le statut
      const updatedData = {
        ...currentData,
        statut: statut,
        dateLastModification: new Date().toISOString()
      }
      
      return await this.updateSite(id, updatedData)
    } catch (error) {
      console.error('❌ Erreur changement statut site:', error)
      throw error
    }
  },

  /**
   * Valider les données de site
   * @param {Object} siteData - Données du site
   * @returns {Object} Résultat de la validation
   */
  validerDonneesSite(siteData) {
    const erreurs = []
    
    // Validation des champs requis
    if (!siteData.nomSite || siteData.nomSite.trim() === '') {
      erreurs.push('Le nom du site est requis')
    }
    if (!siteData.idSociete || siteData.idSociete === 0) {
      erreurs.push('La société est requise')
    }
    if (!siteData.contact || siteData.contact.trim() === '') {
      erreurs.push('Le contact est requis')
    }
    
    return {
      valide: erreurs.length === 0,
      erreurs
    }
  }
}

export default sitesApi

