import axios from './axios'

const societesApi = {
  /**
   * Récupérer toutes les sociétés
   * @returns {Promise} Liste des sociétés
   */
  async getSocietes() {
    try {
      console.log('🔄 Appel API: GET /Societes')
      const response = await axios.get('/Societes')
      console.log('✅ Sociétés récupérées:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération sociétés:', error)
      throw error
    }
  },

  /**
   * Récupérer une société par ID
   * @param {number} id - ID de la société
   * @returns {Promise} Société
   */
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

  /**
   * Récupérer une société par nom
   * @param {string} nomSociete - Nom de la société
   * @returns {Promise} Société
   */
  async getSocieteByNom(nomSociete) {
    try {
      console.log('🔄 Appel API: GET /Societes/nomSociete/' + nomSociete)
      const response = await axios.get(`/Societes/nomSociete/${nomSociete}`)
      console.log('✅ Société récupérée par nom:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération société par nom:', error)
      throw error
    }
  },

  /**
   * Rechercher des sociétés par site web
   * @param {string} siteWeb - Site web de la société
   * @returns {Promise} Sociétés
   */
  async getSocietesBySiteWeb(siteWeb) {
    try {
      console.log('🔄 Appel API: GET /Societes/siteWeb/' + siteWeb)
      const response = await axios.get(`/Societes/siteWeb/${siteWeb}`)
      console.log('✅ Sociétés récupérées par site web:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération sociétés par site web:', error)
      throw error
    }
  },

  /**
   * Créer une nouvelle société
   * @param {Object} societeData - Données de la société
   * @returns {Promise} Société créée
   */
  async createSociete(societeData) {
    try {
      console.log('🔄 Appel API: POST /Societes')
      console.log('📤 Données reçues:', societeData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        province: societeData.province || '',
        ville: societeData.ville || '',
        commune: societeData.commune || '',
        quartier: societeData.quartier || '',
        avenue: societeData.avenue || '',
        numero: societeData.numero || '',
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: societeData.statut !== undefined ? societeData.statut : true,
        idSociete: 0, // Sera généré par le backend
        nomSociete: societeData.nomSociete || '',
        type: societeData.type || '',
        impot: societeData.impot || '',
        rccm: societeData.rccm || '',
        idNat: societeData.idNat || '',
        email: societeData.email || '',
        contact: societeData.contact || '',
        siteWeb: societeData.siteWeb || '',
        logo: societeData.logo || '',
        // Nouveaux champs pour l'authentification
        identifiant: societeData.identifiant || '',
        motDePasseTemporaire: societeData.motDePasseTemporaire || ''
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.post('/Societes', dataToSend)
      console.log('✅ Société créée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création société:', error)
      throw error
    }
  },

  /**
   * Modifier une société existante
   * @param {number} id - ID de la société
   * @param {Object} societeData - Nouvelles données
   * @returns {Promise} Société modifiée
   */
  async updateSociete(id, societeData) {
    try {
      console.log('🔄 Appel API: PUT /Societes/' + id)
      console.log('📤 Données reçues:', societeData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        province: societeData.province || '',
        ville: societeData.ville || '',
        commune: societeData.commune || '',
        quartier: societeData.quartier || '',
        avenue: societeData.avenue || '',
        numero: societeData.numero || '',
        dateCreation: societeData.dateCreation || new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: societeData.statut !== undefined ? societeData.statut : true,
        idSociete: parseInt(id),
        nomSociete: societeData.nomSociete || '',
        type: societeData.type || '',
        impot: societeData.impot || '',
        rccm: societeData.rccm || '',
        idNat: societeData.idNat || '',
        email: societeData.email || '',
        contact: societeData.contact || '',
        siteWeb: societeData.siteWeb || '',
        logo: societeData.logo || ''
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.put(`/Societes/${id}`, dataToSend)
      console.log('✅ Société modifiée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification société:', error)
      throw error
    }
  },

  /**
   * Supprimer une société
   * @param {number} id - ID de la société
   * @returns {Promise} Confirmation de suppression
   */
  async deleteSociete(id) {
    try {
      console.log('🔄 Appel API: DELETE /Societes/' + id)
      const response = await axios.delete(`/Societes/${id}`)
      console.log('✅ Société supprimée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur suppression société:', error)
      throw error
    }
  },

  /**
   * Changer le statut d'une société
   * @param {number} id - ID de la société
   * @param {boolean} statut - Nouveau statut
   * @returns {Promise} Société mise à jour
   */
  async updateSocieteStatus(id, statut) {
    try {
      console.log('🔄 Appel API: PUT /Societes/' + id + ' (statut: ' + statut + ')')
      
      // Récupérer d'abord la société actuelle
      const currentSociete = await this.getSociete(id)
      const currentData = currentSociete.data
      
      // Mettre à jour uniquement le statut
      const updatedData = {
        ...currentData,
        statut: statut,
        dateLastModification: new Date().toISOString()
      }
      
      return await this.updateSociete(id, updatedData)
    } catch (error) {
      console.error('❌ Erreur changement statut société:', error)
      throw error
    }
  },

  /**
   * Valider les données de société
   * @param {Object} societeData - Données de la société
   * @returns {Object} Résultat de la validation
   */
  validerDonneesSociete(societeData) {
    const erreurs = []
    
    // Validation des champs requis
    if (!societeData.nomSociete || societeData.nomSociete.trim() === '') {
      erreurs.push('Le nom de la société est requis')
    }
    if (!societeData.type || societeData.type.trim() === '') {
      erreurs.push('Le type de société est requis')
    }
    if (!societeData.email || societeData.email.trim() === '') {
      erreurs.push('L\'email est requis')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(societeData.email)) {
      erreurs.push('L\'email n\'est pas valide')
    }
    if (!societeData.contact || societeData.contact.trim() === '') {
      erreurs.push('Le contact est requis')
    }
    
    return {
      valide: erreurs.length === 0,
      erreurs
    }
  }
}

export default societesApi
