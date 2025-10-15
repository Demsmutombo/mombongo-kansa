import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import ligneCommandeApi from '@/api/ligneCommande'

export const useLigneCommandeStore = defineStore('ligneCommande', () => {
  // State
  const lignesCommande = ref([])
  const ligneCommande = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const allLignesCommande = computed(() => lignesCommande.value)
  const currentLigneCommande = computed(() => ligneCommande.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Lignes actives uniquement
  const activeLignesCommande = computed(() => 
    lignesCommande.value.filter(l => l.statut)
  )
  
  // Calculer le total d'une commande
  const getTotalCommande = computed(() => (idCommande) => {
    const lignes = lignesCommande.value.filter(l => l.idCommande === idCommande)
    return lignes.reduce((total, ligne) => {
      return total + ligneCommandeApi.calculateLineTotal(ligne)
    }, 0)
  })

  // Actions
  function setLignesCommande(data) {
    lignesCommande.value = data
  }

  function setLigneCommande(data) {
    ligneCommande.value = data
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
   * Récupérer toutes les lignes de commande
   */
  async function fetchLignesCommande() {
    try {
      setLoading(true)
      clearError()
      
      console.log('📋 Récupération de toutes les lignes de commande')
      
      const response = await ligneCommandeApi.getAllLignesCommande()
      let lignesData = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (lignesData && !Array.isArray(lignesData)) {
        lignesData = [lignesData]
      }
      
      // Mapper les données
      if (Array.isArray(lignesData)) {
        lignesData = lignesData.map(ligne => ({
          id: ligne.idLigneCommande,
          idLigneCommande: ligne.idLigneCommande,
          idCommande: ligne.idCommande,
          idStock: ligne.idStock,
          quantite: parseFloat(ligne.quantite),
          prixUnitaire: parseFloat(ligne.prixUnitaire),
          tva: parseFloat(ligne.tva),
          remise: parseFloat(ligne.remise),
          total: ligneCommandeApi.calculateLineTotal(ligne),
          statut: ligne.statut,
          dateCreation: ligne.dateCreation,
          dateModification: ligne.dateLastModification
        }))
      }
      
      console.log('✅ Lignes commande mappées:', lignesData.length)
      setLignesCommande(lignesData || [])
      
      return lignesData
    } catch (err) {
      console.error('❌ Erreur fetchLignesCommande:', err)
      setError(err.message)
      setLignesCommande([])
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer une ligne de commande par ID
   */
  async function fetchLigneCommande(id) {
    try {
      setLoading(true)
      clearError()
      
      const response = await ligneCommandeApi.getLigneCommande(id)
      const ligneData = {
        id: response.data.idLigneCommande,
        idLigneCommande: response.data.idLigneCommande,
        idCommande: response.data.idCommande,
        idStock: response.data.idStock,
        quantite: parseFloat(response.data.quantite),
        prixUnitaire: parseFloat(response.data.prixUnitaire),
        tva: parseFloat(response.data.tva),
        remise: parseFloat(response.data.remise),
        total: ligneCommandeApi.calculateLineTotal(response.data),
        statut: response.data.statut,
        dateCreation: response.data.dateCreation,
        dateModification: response.data.dateLastModification
      }
      
      setLigneCommande(ligneData)
      return ligneData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer les lignes d'une commande spécifique
   */
  async function fetchLignesByCommande(idCommande) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🔍 Récupération lignes pour commande:', idCommande)
      
      const response = await ligneCommandeApi.getLignesByCommande(idCommande)
      let lignesData = response.data
      
      if (lignesData && !Array.isArray(lignesData)) {
        lignesData = [lignesData]
      }
      
      // Mapper les résultats
      if (Array.isArray(lignesData)) {
        lignesData = lignesData.map(ligne => ({
          id: ligne.idLigneCommande,
          idLigneCommande: ligne.idLigneCommande,
          idCommande: ligne.idCommande,
          idStock: ligne.idStock,
          quantite: parseFloat(ligne.quantite),
          prixUnitaire: parseFloat(ligne.prixUnitaire),
          tva: parseFloat(ligne.tva),
          remise: parseFloat(ligne.remise),
          total: ligneCommandeApi.calculateLineTotal(ligne),
          statut: ligne.statut,
          dateCreation: ligne.dateCreation,
          dateModification: ligne.dateLastModification
        }))
      }
      
      console.log('✅ Lignes commande pour CMD #' + idCommande + ':', lignesData.length)
      setLignesCommande(lignesData || [])
      
      return lignesData || []
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Créer une nouvelle ligne de commande
   */
  async function createLigneCommande(ligneData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Création ligne commande:', ligneData)
      
      const response = await ligneCommandeApi.createLigneCommande(ligneData)
      
      // Recharger les lignes de la commande
      if (ligneData.idCommande) {
        await fetchLignesByCommande(ligneData.idCommande)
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
   * Modifier une ligne de commande
   */
  async function updateLigneCommande(id, ligneData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Modification ligne commande:', id, ligneData)
      
      const response = await ligneCommandeApi.updateLigneCommande(id, ligneData)
      
      // Mettre à jour la liste locale
      const index = lignesCommande.value.findIndex(l => l.id === id)
      if (index !== -1) {
        lignesCommande.value[index] = {
          ...lignesCommande.value[index],
          ...ligneData,
          id: id,
          idLigneCommande: id,
          total: ligneCommandeApi.calculateLineTotal({ ...lignesCommande.value[index], ...ligneData })
        }
      }
      
      // Mettre à jour la ligne courante si c'est la même
      if (ligneCommande.value?.id === id) {
        setLigneCommande({ ...ligneCommande.value, ...ligneData })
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
   * Supprimer une ligne de commande
   */
  async function deleteLigneCommande(id) {
    try {
      setLoading(true)
      clearError()
      
      await ligneCommandeApi.deleteLigneCommande(id)
      
      // Retirer de la liste locale
      lignesCommande.value = lignesCommande.value.filter(l => l.id !== id)
      
      // Réinitialiser la ligne courante si c'est celle-ci
      if (ligneCommande.value?.id === id) {
        setLigneCommande(null)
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
   * Calculer le total d'une commande
   */
  function calculateCommandeTotal(idCommande) {
    const lignes = lignesCommande.value.filter(l => l.idCommande === idCommande)
    return lignes.reduce((total, ligne) => total + ligne.total, 0)
  }

  /**
   * Réinitialiser le store
   */
  function resetStore() {
    lignesCommande.value = []
    ligneCommande.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    lignesCommande,
    ligneCommande,
    loading,
    error,
    
    // Getters
    allLignesCommande,
    currentLigneCommande,
    isLoading,
    hasError,
    activeLignesCommande,
    getTotalCommande,
    
    // Actions
    fetchLignesCommande,
    fetchLigneCommande,
    fetchLignesByCommande,
    createLigneCommande,
    updateLigneCommande,
    deleteLigneCommande,
    calculateCommandeTotal,
    resetStore,
    setLignesCommande,
    setLigneCommande,
    setLoading,
    setError,
    clearError
  }
})

