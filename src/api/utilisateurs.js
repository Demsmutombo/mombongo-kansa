import axios from './axios'

const utilisateursApi = {
  /**
   * Connexion par identifiant (société)
   * @param {string} identifiant - Identifiant unique de la société
   * @param {string} motDePasse - Mot de passe
   * @returns {Promise} Informations de l'utilisateur et token
   */
  async loginParIdentifiant(identifiant, motDePasse) {
    try {
      console.log('🔐 Tentative de connexion par identifiant:', identifiant)
      
      const response = await axios.post('/Auth/login-identifiant', {
        identifiant: identifiant,
        motDePasse: motDePasse
      })
      
      console.log('✅ Connexion réussie')
      return response
    } catch (error) {
      console.error('❌ Erreur connexion par identifiant:', error)
      throw error
    }
  },

  /**
   * Changer le mot de passe
   * @param {Object} data - Données de changement de mot de passe
   * @param {string} data.ancienMotDePasse - Ancien mot de passe
   * @param {string} data.nouveauMotDePasse - Nouveau mot de passe
   * @returns {Promise} Confirmation
   */
  async changerMotDePasse(data) {
    try {
      console.log('🔑 Changement de mot de passe...')
      
      const response = await axios.post('/Auth/changer-mot-de-passe', {
        ancienMotDePasse: data.ancienMotDePasse,
        nouveauMotDePasse: data.nouveauMotDePasse
      })
      
      console.log('✅ Mot de passe changé avec succès')
      return response
    } catch (error) {
      console.error('❌ Erreur changement mot de passe:', error)
      throw error
    }
  },

  /**
   * Réinitialiser le mot de passe (Super-Admin)
   * @param {string} identifiant - Identifiant de la société
   * @returns {Promise} Nouveau mot de passe temporaire
   */
  async reinitialiserMotDePasse(identifiant) {
    try {
      console.log('🔄 Réinitialisation du mot de passe pour:', identifiant)
      
      const response = await axios.post('/Auth/reinitialiser-mot-de-passe', {
        identifiant: identifiant
      })
      
      console.log('✅ Mot de passe réinitialisé')
      return response
    } catch (error) {
      console.error('❌ Erreur réinitialisation mot de passe:', error)
      throw error
    }
  },

  /**
   * Obtenir le profil de l'utilisateur connecté
   * @returns {Promise} Profil utilisateur
   */
  async getProfilUtilisateur() {
    try {
      console.log('👤 Récupération du profil utilisateur...')
      
      const response = await axios.get('/Auth/profil')
      
      console.log('✅ Profil récupéré:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération profil:', error)
      throw error
    }
  },

  /**
   * Mettre à jour le profil utilisateur
   * @param {Object} profileData - Données du profil
   * @returns {Promise} Profil mis à jour
   */
  async updateProfilUtilisateur(profileData) {
    try {
      console.log('📝 Mise à jour du profil utilisateur...')
      
      const response = await axios.put('/Auth/profil', profileData)
      
      console.log('✅ Profil mis à jour')
      return response
    } catch (error) {
      console.error('❌ Erreur mise à jour profil:', error)
      throw error
    }
  },

  /**
   * Vérifier si un identifiant existe
   * @param {string} identifiant - Identifiant à vérifier
   * @returns {Promise} Résultat de la vérification
   */
  async verifierIdentifiant(identifiant) {
    try {
      const response = await axios.get(`/Auth/verifier-identifiant/${identifiant}`)
      return response
    } catch (error) {
      console.error('❌ Erreur vérification identifiant:', error)
      throw error
    }
  },

  /**
   * Forcer le changement de mot de passe au prochain login
   * @param {string} identifiant - Identifiant de la société
   * @returns {Promise} Confirmation
   */
  async forcerChangementMotDePasse(identifiant) {
    try {
      const response = await axios.post('/Auth/forcer-changement-mot-de-passe', {
        identifiant: identifiant
      })
      return response
    } catch (error) {
      console.error('❌ Erreur forcer changement mot de passe:', error)
      throw error
    }
  }
}

export default utilisateursApi

