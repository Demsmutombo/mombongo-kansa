import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import paiementsApi from '@/api/paiements'

export const usePaiementsStore = defineStore('paiements', () => {
  // State
  const paiements = ref([])
  const paiement = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const allPaiements = computed(() => paiements.value)
  const currentPaiement = computed(() => paiement.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Paiements par statut
  const paiementsPayes = computed(() => 
    paiements.value.filter(p => p.statut === 'Payé')
  )
  const paiementsEnAttente = computed(() => 
    paiements.value.filter(p => p.statut === 'En attente')
  )
  const paiementsAnnules = computed(() => 
    paiements.value.filter(p => p.statut === 'Annulé')
  )
  
  // Paiements par mode
  const paiementsByMode = computed(() => {
    return {
      especes: paiements.value.filter(p => p.modePaiement === 'Espèces'),
      carte: paiements.value.filter(p => p.modePaiement === 'Carte bancaire'),
      mobileMoney: paiements.value.filter(p => p.modePaiement === 'Mobile Money'),
      virement: paiements.value.filter(p => p.modePaiement === 'Virement'),
      autre: paiements.value.filter(p => !['Espèces', 'Carte bancaire', 'Mobile Money', 'Virement'].includes(p.modePaiement))
    }
  })
  
  // Statistiques
  const totalPaiements = computed(() => paiements.value.length)
  const montantTotal = computed(() => 
    paiements.value.reduce((total, p) => total + parseFloat(p.montant || 0), 0)
  )
  const montantPayes = computed(() =>
    paiementsPayes.value.reduce((total, p) => total + parseFloat(p.montant || 0), 0)
  )
  
  // Paiements du jour
  const paiementsDuJour = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return paiements.value.filter(p => 
      p.datePaiement?.split('T')[0] === today
    )
  })

  // Actions
  function setPaiements(data) {
    paiements.value = data
  }

  function setPaiement(data) {
    paiement.value = data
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
   * Récupérer tous les paiements
   */
  async function fetchPaiements() {
    try {
      setLoading(true)
      clearError()
      
      console.log('💰 Récupération de tous les paiements')
      
      const response = await paiementsApi.getAllPaiements()
      let paiementsData = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (paiementsData && !Array.isArray(paiementsData)) {
        paiementsData = [paiementsData]
      }
      
      // Mapper les données
      if (Array.isArray(paiementsData)) {
        paiementsData = paiementsData.map(p => ({
          id: p.idPaiement,
          idPaiement: p.idPaiement,
          datePaiement: p.datePaiement,
          modePaiement: p.modePaiement,
          montant: parseFloat(p.montant),
          referencePaiement: p.referencePaiemenet, // Note: faute de frappe dans l'API
          statut: p.statut,
          libelle: p.libelle,
          idCommande: p.idCommande,
          idReservation: p.idReservation,
          dateCreation: p.dateCreation,
          dateModification: p.dateLastModification
        }))
      }
      
      console.log('✅ Paiements mappés:', paiementsData.length)
      setPaiements(paiementsData || [])
      
      return paiementsData
    } catch (err) {
      console.error('❌ Erreur fetchPaiements:', err)
      setError(err.message)
      setPaiements([])
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer un paiement par ID
   */
  async function fetchPaiement(id) {
    try {
      setLoading(true)
      clearError()
      
      const response = await paiementsApi.getPaiement(id)
      const paiementData = {
        id: response.data.idPaiement,
        idPaiement: response.data.idPaiement,
        datePaiement: response.data.datePaiement,
        modePaiement: response.data.modePaiement,
        montant: parseFloat(response.data.montant),
        referencePaiement: response.data.referencePaiemenet, // Note: faute de frappe dans l'API
        statut: response.data.statut,
        libelle: response.data.libelle,
        idCommande: response.data.idCommande,
        idReservation: response.data.idReservation,
        dateCreation: response.data.dateCreation,
        dateModification: response.data.dateLastModification
      }
      
      setPaiement(paiementData)
      return paiementData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Rechercher des paiements
   */
  async function searchPaiements(searchCriteria) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🔍 Recherche paiements:', searchCriteria)
      
      const response = await paiementsApi.searchPaiements(searchCriteria)
      let paiementsData = response.data
      
      if (paiementsData && !Array.isArray(paiementsData)) {
        paiementsData = [paiementsData]
      }
      
      // Mapper les résultats
      if (Array.isArray(paiementsData)) {
        paiementsData = paiementsData.map(p => ({
          id: p.idPaiement,
          idPaiement: p.idPaiement,
          datePaiement: p.datePaiement,
          modePaiement: p.modePaiement,
          montant: parseFloat(p.montant),
          referencePaiement: p.referencePaiemenet,
          statut: p.statut,
          libelle: p.libelle,
          idCommande: p.idCommande,
          idReservation: p.idReservation
        }))
      }
      
      return paiementsData || []
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer les paiements d'une commande
   */
  async function fetchPaiementsByCommande(idCommande) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🔍 Paiements pour commande:', idCommande)
      
      const response = await paiementsApi.getPaiementsByCommande(idCommande)
      let paiementsData = response.data
      
      if (paiementsData && !Array.isArray(paiementsData)) {
        paiementsData = [paiementsData]
      }
      
      if (Array.isArray(paiementsData)) {
        paiementsData = paiementsData.map(p => ({
          id: p.idPaiement,
          idPaiement: p.idPaiement,
          datePaiement: p.datePaiement,
          modePaiement: p.modePaiement,
          montant: parseFloat(p.montant),
          referencePaiement: p.referencePaiemenet,
          statut: p.statut,
          libelle: p.libelle,
          idCommande: p.idCommande,
          idReservation: p.idReservation
        }))
      }
      
      console.log('✅ Paiements pour CMD #' + idCommande + ':', paiementsData.length)
      setPaiements(paiementsData || [])
      
      return paiementsData || []
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Créer un nouveau paiement
   */
  async function createPaiement(paiementData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Création paiement:', paiementData)
      
      const response = await paiementsApi.createPaiement(paiementData)
      
      // Recharger la liste des paiements
      await fetchPaiements()
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Modifier un paiement
   */
  async function updatePaiement(id, paiementData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Modification paiement:', id, paiementData)
      
      const response = await paiementsApi.updatePaiement(id, paiementData)
      
      // Mettre à jour la liste locale
      const index = paiements.value.findIndex(p => p.id === id)
      if (index !== -1) {
        paiements.value[index] = {
          ...paiements.value[index],
          ...paiementData,
          id: id,
          idPaiement: id
        }
      }
      
      // Mettre à jour le paiement courant si c'est le même
      if (paiement.value?.id === id) {
        setPaiement({ ...paiement.value, ...paiementData })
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
   * Supprimer un paiement
   */
  async function deletePaiement(id) {
    try {
      setLoading(true)
      clearError()
      
      await paiementsApi.deletePaiement(id)
      
      // Retirer de la liste locale
      paiements.value = paiements.value.filter(p => p.id !== id)
      
      // Réinitialiser le paiement courant si c'est celui-ci
      if (paiement.value?.id === id) {
        setPaiement(null)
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
    paiements.value = []
    paiement.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    paiements,
    paiement,
    loading,
    error,
    
    // Getters
    allPaiements,
    currentPaiement,
    isLoading,
    hasError,
    paiementsPayes,
    paiementsEnAttente,
    paiementsAnnules,
    paiementsByMode,
    totalPaiements,
    montantTotal,
    montantPayes,
    paiementsDuJour,
    
    // Actions
    fetchPaiements,
    fetchPaiement,
    searchPaiements,
    fetchPaiementsByCommande,
    createPaiement,
    updatePaiement,
    deletePaiement,
    resetStore,
    setPaiements,
    setPaiement,
    setLoading,
    setError,
    clearError
  }
})

