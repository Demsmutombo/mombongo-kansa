import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import clientsApi from '@/api/clients'
import { useAuthStore } from '@/store/auth'

export const useClientsStore = defineStore('clients', () => {
  // State
  const clients = ref([])
  const client = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const allClients = computed(() => clients.value)
  const currentClient = computed(() => client.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Clients actifs uniquement
  const activeClients = computed(() => clients.value.filter(c => c.statut))
  
  // Clients par genre
  const clientsByGenre = computed(() => {
    return {
      homme: clients.value.filter(c => c.genre === 'Homme' || c.genre === 'M'),
      femme: clients.value.filter(c => c.genre === 'Femme' || c.genre === 'F'),
      autre: clients.value.filter(c => !c.genre || c.genre === 'Non spécifié')
    }
  })
  
  // Nombre total de clients
  const totalClients = computed(() => clients.value.length)

  // Actions
  function setClients(data) {
    clients.value = data
  }

  function setClient(data) {
    client.value = data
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
   * Récupérer tous les clients
   */
  async function fetchClients() {
    try {
      setLoading(true)
      clearError()
      
      console.log('👥 Récupération de tous les clients')
      
      const response = await clientsApi.getAllClients()
      let clientsData = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (clientsData && !Array.isArray(clientsData)) {
        clientsData = [clientsData]
      }
      
      // Mapper les données SANS filtrage
      // Le filtrage par société se fera dans la PAGE (qui connaît la société consultée via l'URL)
      if (Array.isArray(clientsData)) {
        console.log('📊 Clients récupérés de l\'API:', clientsData.length)
        
        clientsData = clientsData.map(cli => ({
          id: cli.idClient,
          idClient: cli.idClient,
          nom: cli.nom,
          prenom: cli.prenom,
          nomComplet: `${cli.prenom || ''} ${cli.nom || ''}`.trim(),
          genre: cli.genre,
          email: cli.email,
          telephone: cli.telephone,
          pieceIdentite: cli.pieceIdentite,
          idSite: cli.idSite,
          province: cli.province,
          ville: cli.ville,
          commune: cli.commune,
          quartier: cli.quartier,
          avenue: cli.avenue,
          numero: cli.numero,
          adresse: `${cli.avenue || ''} ${cli.numero || ''}, ${cli.quartier || ''}, ${cli.commune || ''}, ${cli.ville || ''}`.trim() || 'Non renseignée',
          statut: cli.statut,
          dateCreation: cli.dateCreation,
          dateModification: cli.dateLastModification
        }))
      }
      
      console.log('✅ Clients mappés:', clientsData.length)
      setClients(clientsData || [])
      
      return clientsData
    } catch (err) {
      console.error('❌ Erreur fetchClients:', err)
      setError(err.message)
      setClients([])
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer un client par ID
   */
  async function fetchClient(id) {
    try {
      setLoading(true)
      clearError()
      
      const response = await clientsApi.getClient(id)
      const clientData = {
        id: response.data.idClient,
        idClient: response.data.idClient,
        nom: response.data.nom,
        prenom: response.data.prenom,
        nomComplet: `${response.data.prenom || ''} ${response.data.nom || ''}`.trim(),
        genre: response.data.genre,
        email: response.data.email,
        telephone: response.data.telephone,
        pieceIdentite: response.data.pieceIdentite,
        idSite: response.data.idSite,
        province: response.data.province,
        ville: response.data.ville,
        commune: response.data.commune,
        quartier: response.data.quartier,
        avenue: response.data.avenue,
        numero: response.data.numero,
        adresse: `${response.data.avenue || ''} ${response.data.numero || ''}, ${response.data.quartier || ''}, ${response.data.commune || ''}, ${response.data.ville || ''}`.trim() || 'Non renseignée',
        statut: response.data.statut,
        dateCreation: response.data.dateCreation,
        dateModification: response.data.dateLastModification
      }
      
      setClient(clientData)
      return clientData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Rechercher des clients
   */
  async function searchClients(searchCriteria) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🔍 Recherche clients:', searchCriteria)
      
      const response = await clientsApi.searchClients(searchCriteria)
      let clientsData = response.data
      
      if (clientsData && !Array.isArray(clientsData)) {
        clientsData = [clientsData]
      }
      
      // Mapper les résultats
      if (Array.isArray(clientsData)) {
        clientsData = clientsData.map(cli => ({
          id: cli.idClient,
          idClient: cli.idClient,
          nom: cli.nom,
          prenom: cli.prenom,
          nomComplet: `${cli.prenom || ''} ${cli.nom || ''}`.trim(),
          genre: cli.genre,
          email: cli.email,
          telephone: cli.telephone,
          pieceIdentite: cli.pieceIdentite,
          idSite: cli.idSite,
          statut: cli.statut
        }))
      }
      
      return clientsData || []
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Créer un nouveau client
   */
  async function createClient(clientData) {
    try {
      setLoading(true)
      clearError()
      
      // Ajouter l'ID de la société depuis l'utilisateur connecté
      const authStore = useAuthStore()
      const dataToSend = {
        ...clientData,
        idSite: clientData.idSite || authStore.user?.idSite
      }
      
      console.log('📝 Création client:', dataToSend)
      
      const response = await clientsApi.createClient(dataToSend)
      
      // Recharger la liste des clients
      await fetchClients()
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Modifier un client
   */
  async function updateClient(id, clientData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Modification client:', id, clientData)
      
      const response = await clientsApi.updateClient(id, clientData)
      
      // Mettre à jour la liste locale
      const index = clients.value.findIndex(c => c.id === id)
      if (index !== -1) {
        clients.value[index] = {
          ...clients.value[index],
          ...clientData,
          id: id,
          idClient: id,
          nomComplet: `${clientData.prenom || ''} ${clientData.nom || ''}`.trim()
        }
      }
      
      // Mettre à jour le client courant si c'est le même
      if (client.value?.id === id) {
        setClient({ ...client.value, ...clientData })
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
   * Supprimer un client
   */
  async function deleteClient(id) {
    try {
      setLoading(true)
      clearError()
      
      await clientsApi.deleteClient(id)
      
      // Retirer de la liste locale
      clients.value = clients.value.filter(c => c.id !== id)
      
      // Réinitialiser le client courant si c'est celui-ci
      if (client.value?.id === id) {
        setClient(null)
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
   * Activer/Désactiver un client
   */
  async function toggleClientStatus(id, statut) {
    try {
      setLoading(true)
      clearError()
      
      await clientsApi.toggleClientStatus(id, statut)
      
      // Mettre à jour localement
      const index = clients.value.findIndex(c => c.id === id)
      if (index !== -1) {
        clients.value[index].statut = statut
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
    clients.value = []
    client.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    clients,
    client,
    loading,
    error,
    
    // Getters
    allClients,
    currentClient,
    isLoading,
    hasError,
    activeClients,
    clientsByGenre,
    totalClients,
    
    // Actions
    fetchClients,
    fetchClient,
    searchClients,
    createClient,
    updateClient,
    deleteClient,
    toggleClientStatus,
    resetStore,
    setClients,
    setClient,
    setLoading,
    setError,
    clearError
  }
})

