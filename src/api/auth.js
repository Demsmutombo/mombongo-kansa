import axios from './axios'

export default {
  // Authentification avec l'API Mombongo
  async login(credentials) {
    try {
      console.log('📤 Envoi requête à l\'API:', {
        url: '/Utilisateurs/Authentifier',
        login: credentials.email,
        passwordLength: credentials.password.length
      })
      
      const response = await axios.post('/Utilisateurs/Authentifier', {
        login: credentials.email,
        MotDePasse: credentials.password
      })
      
      console.log('📥 Réponse API BRUTE:', response.data)
      console.log('👤 Champs utilisateur:', {
        idUtilisateur: response.data.idUtilisateur,
        prenomUtilisateur: response.data.prenomUtilisateur,
        nomUtilisateur: response.data.nomUtilisateur,
        postNomUtilisateur: response.data.postNomUtilisateur,
        login: response.data.login,
        email: response.data.email
      })
      
      return response
    } catch (error) {
      console.error('❌ Erreur API:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        url: error.config?.url
      })
      throw error
    }
  },

  register(userData) {
    return axios.post('/Utilisateurs', userData)
  },

  logout() {
    // Logout local uniquement
    return Promise.resolve({ data: { message: 'Déconnecté' } })
  },

  me(userId) {
    return axios.get(`/Utilisateurs/${userId}`)
  },

  getUser(userId) {
    return axios.get(`/Utilisateurs/${userId}`)
  },

  refreshToken() {
    return axios.post('/auth/refresh')
  }
}

