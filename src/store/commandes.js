import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import commandesApi from '@/api/commandes'
import { useAuthStore } from '@/store/auth'

export const useCommandesStore = defineStore('commandes', () => {
  // State
  const commandes = ref([])
  const commande = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const allCommandes = computed(() => commandes.value)
  const currentCommande = computed(() => commande.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Commandes par statut
  const commandesEnCours = computed(() => 
    commandes.value.filter(c => c.statut === 'En cours')
  )
  const commandesTerminees = computed(() => 
    commandes.value.filter(c => c.statut === 'Terminée' || c.statut === 'Livrée')
  )
  const commandesAnnulees = computed(() => 
    commandes.value.filter(c => c.statut === 'Annulée')
  )
  
  // Statistiques
  const totalCommandes = computed(() => commandes.value.length)
  const commandesDuJour = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return commandes.value.filter(c => 
      c.dateCommande?.split('T')[0] === today
    )
  })

  // Actions
  function setCommandes(data) {
    commandes.value = data
  }

  function setCommande(data) {
    commande.value = data
  }

  function setLoading(value) {
    loading.value = value
  }

  function setError(errorMessage) {
    error.value = errorMessage
  }

  function clearError() {
    error.value = null
  }

  /**
   * Récupérer toutes les commandes
   */
  async function fetchCommandes() {
    try {
      setLoading(true)
      clearError()
      
      console.log('🛒 Récupération de toutes les commandes')
      
      const response = await commandesApi.getAllCommandes()
      let commandesData = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (commandesData && !Array.isArray(commandesData)) {
        commandesData = [commandesData]
      }
      
      // Mapper les données
      if (Array.isArray(commandesData)) {
        commandesData = commandesData.map(cmd => ({
          id: cmd.idCommande,
          idCommande: cmd.idCommande,
          idClient: cmd.idClient,
          idUtilisateur: cmd.idUtilisateur,
          dateCommande: cmd.dateCommande,
          statut: cmd.statut,
          dateCreation: cmd.dateCreation,
          dateModification: cmd.dateLastModification
        }))
      }
      
      console.log('✅ Commandes mappées:', commandesData.length)
      setCommandes(commandesData || [])
      
      return commandesData
    } catch (err) {
      console.error('❌ Erreur fetchCommandes:', err)
      setError(err.message)
      setCommandes([])
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer une commande par ID
   */
  async function fetchCommande(id) {
    try {
      setLoading(true)
      clearError()
      
      const response = await commandesApi.getCommande(id)
      const commandeData = {
        id: response.data.idCommande,
        idCommande: response.data.idCommande,
        idClient: response.data.idClient,
        idUtilisateur: response.data.idUtilisateur,
        dateCommande: response.data.dateCommande,
        statut: response.data.statut,
        dateCreation: response.data.dateCreation,
        dateModification: response.data.dateLastModification
      }
      
      setCommande(commandeData)
      return commandeData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Rechercher des commandes
   */
  async function searchCommandes(searchCriteria) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🔍 Recherche commandes:', searchCriteria)
      
      const response = await commandesApi.searchCommandes(searchCriteria)
      let commandesData = response.data
      
      if (commandesData && !Array.isArray(commandesData)) {
        commandesData = [commandesData]
      }
      
      // Mapper les résultats
      if (Array.isArray(commandesData)) {
        commandesData = commandesData.map(cmd => ({
          id: cmd.idCommande,
          idCommande: cmd.idCommande,
          idClient: cmd.idClient,
          idUtilisateur: cmd.idUtilisateur,
          dateCommande: cmd.dateCommande,
          statut: cmd.statut,
          dateCreation: cmd.dateCreation,
          dateModification: cmd.dateLastModification
        }))
      }
      
      return commandesData || []
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Créer une nouvelle commande
   */
  async function createCommande(commandeData) {
    try {
      setLoading(true)
      clearError()
      
      // Ajouter l'ID de l'utilisateur connecté
      const authStore = useAuthStore()
      const dataToSend = {
        ...commandeData,
        idUtilisateur: commandeData.idUtilisateur || authStore.user?.idUtilisateur
      }
      
      console.log('📝 Création commande:', dataToSend)
      
      const response = await commandesApi.createCommande(dataToSend)
      
      // Recharger la liste des commandes
      await fetchCommandes()
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Modifier une commande
   */
  async function updateCommande(id, commandeData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Modification commande:', id, commandeData)
      
      const response = await commandesApi.updateCommande(id, commandeData)
      
      // Mettre à jour la liste locale
      const index = commandes.value.findIndex(c => c.id === id)
      if (index !== -1) {
        commandes.value[index] = {
          ...commandes.value[index],
          ...commandeData,
          id: id,
          idCommande: id
        }
      }
      
      // Mettre à jour la commande courante si c'est la même
      if (commande.value?.id === id) {
        setCommande({ ...commande.value, ...commandeData })
      }
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Supprimer une commande
   */
  async function deleteCommande(id) {
    try {
      setLoading(true)
      clearError()
      
      await commandesApi.deleteCommande(id)
      
      // Retirer de la liste locale
      commandes.value = commandes.value.filter(c => c.id !== id)
      
      // Réinitialiser la commande courante si c'est celle-ci
      if (commande.value?.id === id) {
        setCommande(null)
      }
      
      return true
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Changer le statut d'une commande
   */
  async function updateCommandeStatus(id, statut) {
    try {
      setLoading(true)
      clearError()
      
      await commandesApi.updateCommandeStatus(id, statut)
      
      // Mettre à jour localement
      const index = commandes.value.findIndex(c => c.id === id)
      if (index !== -1) {
        commandes.value[index].statut = statut
      }
      
      return true
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Réinitialiser le store
   */
  function resetStore() {
    commandes.value = []
    commande.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    commandes,
    commande,
    loading,
    error,
    
    // Getters
    allCommandes,
    currentCommande,
    isLoading,
    hasError,
    commandesEnCours,
    commandesTerminees,
    commandesAnnulees,
    totalCommandes,
    commandesDuJour,
    
    // Actions
    fetchCommandes,
    fetchCommande,
    searchCommandes,
    createCommande,
    updateCommande,
    deleteCommande,
    updateCommandeStatus,
    resetStore,
    setCommandes,
    setCommande,
    setLoading,
    setError,
    clearError
  }
})

