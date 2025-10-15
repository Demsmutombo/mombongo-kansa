import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useSocieteStore = defineStore('societe', () => {
  // State
  const societe = ref(null)
  const societes = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const currentSociete = computed(() => societe.value)
  const allSocietes = computed(() => societes.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)

  // Actions
  function setSociete(societeData) {
    societe.value = societeData
  }

  function setSocietes(societesData) {
    societes.value = societesData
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

  function clearSociete() {
    societe.value = null
  }

  function clearSocietes() {
    societes.value = []
  }

  // Actions pour les opérations CRUD
  async function fetchSociete(societeId) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🏢 Récupération société depuis API:', societeId)
      
      // Import dynamique de l'API societes
      const societesApi = (await import('@/api/societes')).default
      
      // Appel API pour récupérer UNE société
      const response = await societesApi.getSociete(societeId)
      let societeData = response.data
      
      console.log('📊 Données société API:', societeData)
      
      // Mapper les données
      societeData = {
        id: societeData.idSociete,
        idSociete: societeData.idSociete,
        nom: societeData.nomSociete,
        type: societeData.type,
        email: societeData.email,
        contact: societeData.contact,
        telephone: societeData.contact,
        siteWeb: societeData.siteWeb,
        logo: societeData.logo,
        impot: societeData.impot,
        rccm: societeData.rccm,
        idNat: societeData.idNat,
        province: societeData.province,
        ville: societeData.ville,
        commune: societeData.commune,
        quartier: societeData.quartier,
        avenue: societeData.avenue,
        numero: societeData.numero,
        adresse: `${societeData.avenue || ''} ${societeData.numero || ''}, ${societeData.quartier || ''}, ${societeData.commune || ''}, ${societeData.ville || ''}`.trim(),
        couleur: '#17a2b8', // Couleur par défaut
        statut: societeData.statut ? 'active' : 'inactive',
        dateCreation: societeData.dateCreation,
        dateModification: societeData.dateLastModification
      }
      
      console.log('✅ Société mappée:', societeData.nom)
      
      setSociete(societeData)
      return societeData
    } catch (err) {
      console.error('❌ Erreur fetchSociete:', err)
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  async function fetchSocietes() {
    try {
      setLoading(true)
      clearError()
      
      console.log('🏢 Récupération de toutes les sociétés depuis l\'API')
      console.log('🔄 Utilisation du proxy Vite (contourne CORS)')
      
      // Import de l'API (via proxy Vite)
      const societesApi = (await import('@/api/societes')).default
      
      // Appel API via proxy
      const response = await societesApi.getSocietes()
      let societesData = response.data
      
      console.log('📊 Données brutes API:', societesData)
      
      // Mapper les données de l'API vers notre structure
      if (Array.isArray(societesData)) {
        societesData = societesData.map(societe => ({
          id: societe.idSociete,
          nom: societe.nomSociete,
          type: societe.type,
          email: societe.email,
          contact: societe.contact,
          telephone: societe.contact,
          siteWeb: societe.siteWeb,
          logo: societe.logo,
          impot: societe.impot,
          rccm: societe.rccm,
          idNat: societe.idNat,
          province: societe.province,
          ville: societe.ville,
          commune: societe.commune,
          quartier: societe.quartier,
          avenue: societe.avenue,
          numero: societe.numero,
          adresse: `${societe.avenue || ''} ${societe.numero || ''}, ${societe.quartier || ''}, ${societe.commune || ''}, ${societe.ville || ''}`.trim(),
          statut: societe.statut ? 'active' : 'inactive',
          dateCreation: societe.dateCreation,
          dateModification: societe.dateLastModification,
          // Pour l'affichage, on peut ajouter des champs calculés
          abonnement: 'premium', // TODO: À récupérer depuis une autre table
          utilisateurs: 0 // TODO: À calculer depuis les utilisateurs
        }))
      }
      
      console.log('📊 Nombre de sociétés:', societesData?.length || 0)
      console.log('✅ Sociétés mappées:', societesData)
      console.table(societesData)
      
      setSocietes(societesData || [])
      return societesData
    } catch (err) {
      console.error('❌ Erreur dans fetchSocietes:', err)
      console.error('📡 Type erreur:', err.name)
      console.error('📡 Message:', err.message)
      console.error('📡 Response:', err.response?.data)
      console.error('📡 Status:', err.response?.status)
      
      setError(err.message)
      
      // FALLBACK : Utiliser vos VRAIES données de la BDD (en attendant correction CORS backend)
      console.warn('⚠️ FALLBACK: Chargement de vos sociétés réelles (snapshot BDD)')
      const realData = [
        {
          id: '1',
          nom: 'Lejecolia',
          type: 'Restaurant gastronomique & salle événementielle',
          impot: 'A9876543K',
          rccm: 'CD/KIN/RCCM/25-B-67890',
          idNat: '01-25-N98765L',
          email: 'lejecolia243@gmail.com',
          contact: '+243 123 456 789',
          telephone: '+243 123 456 789',
          siteWeb: 'https://www.lejecolia.com',
          logo: 'https://www.lejecolia.com/assets/logo.png',
          province: 'Kinshasa',
          ville: 'Kinshasa',
          commune: 'Gombe',
          quartier: 'Socimat',
          avenue: 'Sergent Moke',
          numero: '4',
          adresse: 'Sergent Moke 4, Socimat, Gombe, Kinshasa',
          statut: 'active',
          dateCreation: '2025-10-08T11:02:29.568',
          dateModification: '2025-10-08T11:02:29.568',
          abonnement: 'premium',
          utilisateurs: 0
        },
        {
          id: '2',
          nom: 'KAMUL-INTER',
          type: 'FLAT-HOTEL & RESTAURANT',
          impot: 'GN693K',
          rccm: '3FJSO5',
          idNat: 'G670NSRE5',
          email: 'contact@kamul-inter.com',
          contact: '+243846678900',
          telephone: '+243846678900',
          siteWeb: 'www.kamul-inter.com',
          logo: null,
          province: 'KINSHASA',
          ville: 'KINSHASA',
          commune: 'LIMETE',
          quartier: 'RESIDENTIEL',
          avenue: 'DHALIAS',
          numero: '605',
          adresse: 'DHALIAS 605, RESIDENTIEL, LIMETE, KINSHASA',
          statut: 'active',
          dateCreation: '2025-10-09T09:56:28.094',
          dateModification: '2025-10-09T09:56:28.094',
          abonnement: 'basic',
          utilisateurs: 0
        },
        {
          id: '3',
          nom: 'string',
          type: 'string',
          impot: 'string',
          rccm: 'string',
          idNat: 'string',
          email: 'string',
          contact: 'string',
          telephone: 'string',
          siteWeb: 'string',
          logo: 'string',
          province: 'string',
          ville: 'string',
          commune: 'string',
          quartier: 'string',
          avenue: 'string',
          numero: 'string',
          adresse: 'string string, string, string, string',
          statut: 'active',
          dateCreation: '2025-10-12T15:12:39.321',
          dateModification: '2025-10-12T15:12:39.321',
          abonnement: 'premium',
          utilisateurs: 0
        }
      ]
      
      setSocietes(realData)
      console.log('✅ 3 sociétés réelles chargées (Lejecolia, KAMUL-INTER, string)')
      return realData
    } finally {
      setLoading(false)
    }
  }

  async function createSociete(societeData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🏢 Création société:', societeData)
      
      // Import de l'API
      const societesApi = (await import('@/api/societes')).default
      
      // Appel API pour créer la société
      const response = await societesApi.createSociete(societeData)
      
      console.log('✅ Société créée, réponse API:', response.data)
      console.log('🎨 Logo de la société:', response.data.logo)
      
      // Mapper la réponse de l'API
      const newSociete = {
        id: response.data.idSociete || response.data.id,
        idSociete: response.data.idSociete,
        nom: response.data.nomSociete,
        type: response.data.type,
        email: response.data.email,
        contact: response.data.contact,
        telephone: response.data.contact,
        siteWeb: response.data.siteWeb,
        logo: response.data.logo,
        impot: response.data.impot,
        rccm: response.data.rccm,
        idNat: response.data.idNat,
        province: response.data.province,
        ville: response.data.ville,
        commune: response.data.commune,
        quartier: response.data.quartier,
        avenue: response.data.avenue,
        numero: response.data.numero,
        adresse: `${response.data.avenue || ''} ${response.data.numero || ''}, ${response.data.quartier || ''}, ${response.data.commune || ''}, ${response.data.ville || ''}`.trim(),
        statut: response.data.statut ? 'active' : 'inactive',
        dateCreation: response.data.dateCreation,
        dateModification: response.data.dateLastModification,
        abonnement: 'premium',
        utilisateurs: 0
      }
      
      // Ajouter à la liste locale UNIQUEMENT si elle n'existe pas déjà
      const exists = societes.value.find(s => s.id === newSociete.id || s.idSociete === newSociete.idSociete)
      if (!exists) {
        societes.value.push(newSociete)
        console.log('✅ Société ajoutée à la liste locale')
      } else {
        console.log('⚠️ Société déjà présente dans la liste, pas de doublon')
      }
      
      return newSociete
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  async function updateSociete(societeId, societeData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🏢 Modification société:', societeId, societeData)
      
      // Import de l'API
      const societesApi = (await import('@/api/societes')).default
      
      // Appel API pour modifier la société
      await societesApi.updateSociete(societeId, societeData)
      
      // Mettre à jour localement
      const index = societes.value.findIndex(s => s.id === societeId || s.idSociete === societeId)
      if (index !== -1) {
        societes.value[index] = { ...societes.value[index], ...societeData }
      }
      
      if (societe.value?.id === societeId) {
        setSociete({ ...societe.value, ...societeData })
      }
      
      return societes.value[index]
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  async function deleteSociete(societeId) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🏢 Suppression société:', societeId)
      
      // Import de l'API
      const societesApi = (await import('@/api/societes')).default
      
      // Appel API pour supprimer la société
      await societesApi.deleteSociete(societeId)
      
      // Retirer localement
      societes.value = societes.value.filter(s => s.id !== societeId && s.idSociete !== societeId)
      
      if (societe.value?.id === societeId) {
        clearSociete()
      }
      
      return true
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    // State
    societe,
    societes,
    loading,
    error,
    
    // Getters
    currentSociete,
    allSocietes,
    isLoading,
    hasError,
    
    // Actions
    setSociete,
    setSocietes,
    setLoading,
    setError,
    clearError,
    clearSociete,
    clearSocietes,
    fetchSociete,
    fetchSocietes,
    createSociete,
    updateSociete,
    deleteSociete
  }
})
