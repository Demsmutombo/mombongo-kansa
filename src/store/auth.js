import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import authApi from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref(localStorage.getItem('mombongo_auth_token') || null)
  const user = ref(JSON.parse(localStorage.getItem('mombongo_user_data') || 'null'))
  const societe = ref(JSON.parse(localStorage.getItem('mombongo_societe_data') || 'null'))

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const isSuperAdmin = computed(() => user.value?.role === 'superadmin')
  const isSocieteAdmin = computed(() => user.value?.role === 'admin')
  const isEmployee = computed(() => user.value?.role === 'employe')
  const currentRole = computed(() => user.value?.role || null)
  const userSocieteId = computed(() => user.value?.idSite || null)

  // Actions
  async function login(credentials) {
    try {
      console.log('🔐 Appel API login...')
      const response = await authApi.login(credentials)
      console.log('📡 Réponse authentification:', response.data)
      
      const authData = response.data
      
      // Vérifier si la réponse contient des données valides
      if (!authData || !authData.idUtilisateur) {
        console.error('❌ Données authentification invalides:', authData)
        throw new Error('Données authentification invalides')
      }
      
      // ÉTAPE 2 : Récupérer les données complètes de l'utilisateur
      console.log('🔄 Récupération des données complètes utilisateur...')
      const userResponse = await authApi.getUser(authData.idUtilisateur)
      console.log('📥 Données complètes utilisateur:', userResponse.data)
      
      const userData = userResponse.data
      
      // Log des champs individuels pour debug
      console.log('🔍 Champs API bruts:', {
        prenomUtilisateur: userData.prenomUtilisateur,
        nomUtilisateur: userData.nomUtilisateur,
        postNomUtilisateur: userData.postNomUtilisateur
      })
      
      // Créer un token simulé pour l'authentification locale
      const authToken = 'Bearer_' + Date.now()
      
      // Préparer les données utilisateur avec la structure exacte de l'API
      const userFormatted = {
        id: userData.idUtilisateur,
        idUtilisateur: userData.idUtilisateur,
        nom: userData.nomUtilisateur || '',
        postNom: userData.postNomUtilisateur || '',
        prenom: userData.prenomUtilisateur || '',
        nomUtilisateur: userData.nomUtilisateur || '',
        postNomUtilisateur: userData.postNomUtilisateur || '',
        prenomUtilisateur: userData.prenomUtilisateur || '',
        nomComplet: `${userData.prenomUtilisateur || ''} ${userData.nomUtilisateur || ''} ${userData.postNomUtilisateur || ''}`.trim(),
        email: userData.email || '',
        login: userData.login || '',
        sexe: userData.sexe || '',
        dateNaissance: userData.dateNaissance || '',
        telephone: userData.numeroTelephone || '',
        idSite: userData.idSite,
        idRole: userData.idRole,
        role: userData.idRole === '1' ? 'admin' : 'employe',
        province: userData.province || '',
        ville: userData.ville || '',
        commune: userData.commune || '',
        quartier: userData.quartier || '',
        avenue: userData.avenue || '',
        numero: userData.numero || '',
        statut: userData.statut,
        dateCreation: userData.dateCreation
      }
      
      console.log('✅ Utilisateur formatté:', userFormatted)
      console.log('📋 Table utilisateur:')
      console.table(userFormatted)
      
      setAuthData(authToken, userFormatted, null)
      return response
    } catch (error) {
      console.error('❌ Erreur dans store login:', error)
      throw error
    }
  }

  async function register(userData) {
    try {
      const response = await authApi.register(userData)
      return response
    } catch (error) {
      throw error
    }
  }

  function setAuthData(authToken, userData, societeData = null) {
    token.value = authToken
    user.value = userData
    societe.value = societeData

    localStorage.setItem('mombongo_auth_token', authToken)
    localStorage.setItem('mombongo_user_data', JSON.stringify(userData))
    if (societeData) {
      localStorage.setItem('mombongo_societe_data', JSON.stringify(societeData))
    }
  }

  function logout() {
    token.value = null
    user.value = null
    societe.value = null

    localStorage.removeItem('mombongo_auth_token')
    localStorage.removeItem('mombongo_user_data')
    localStorage.removeItem('mombongo_societe_data')
  }

  async function checkAuth() {
    if (!token.value || !user.value) return false
    
    try {
      // Vérifier si l'utilisateur est toujours valide
      if (user.value.idUtilisateur) {
        const response = await authApi.getUser(user.value.idUtilisateur)
        const userData = response.data
        
        // Mettre à jour les données utilisateur avec la structure exacte de l'API
        const userFormatted = {
          id: userData.idUtilisateur,
          idUtilisateur: userData.idUtilisateur,
          nom: userData.nomUtilisateur || '',
          postNom: userData.postNomUtilisateur || '',
          prenom: userData.prenomUtilisateur || '',
          nomComplet: `${userData.prenomUtilisateur || ''} ${userData.nomUtilisateur || ''} ${userData.postNomUtilisateur || ''}`.trim(),
          email: userData.email || '',
          login: userData.login || '',
          sexe: userData.sexe || '',
          dateNaissance: userData.dateNaissance || '',
          telephone: userData.numeroTelephone || '',
          idSite: userData.idSite,
          idRole: userData.idRole,
          role: userData.idRole === '1' ? 'admin' : 'employe',
          province: userData.province || '',
          ville: userData.ville || '',
          commune: userData.commune || '',
          quartier: userData.quartier || '',
          avenue: userData.avenue || '',
          numero: userData.numero || '',
          statut: userData.statut,
          dateCreation: userData.dateCreation
        }
        
        user.value = userFormatted
        localStorage.setItem('mombongo_user_data', JSON.stringify(userFormatted))
      }
      return true
    } catch (error) {
      logout()
      return false
    }
  }

  return {
    // State
    token,
    user,
    societe,
    // Getters
    isAuthenticated,
    isSuperAdmin,
    isSocieteAdmin,
    isEmployee,
    currentRole,
    // Actions
    login,
    register,
    logout,
    checkAuth,
    setAuthData
  }
})
