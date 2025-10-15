import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import reservationsApi from '@/api/reservations'

export const useReservationsStore = defineStore('reservations', () => {
  // State
  const reservations = ref([])
  const reservation = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const allReservations = computed(() => reservations.value)
  const currentReservation = computed(() => reservation.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Réservations par statut
  const reservationsEnAttente = computed(() => 
    reservations.value.filter(r => r.statut === 'En attente')
  )
  const reservationsConfirmees = computed(() => 
    reservations.value.filter(r => r.statut === 'Confirmée')
  )
  const reservationsCompletees = computed(() => 
    reservations.value.filter(r => r.statut === 'Complétée')
  )
  const reservationsAnnulees = computed(() => 
    reservations.value.filter(r => r.statut === 'Annulée')
  )
  
  // Statistiques
  const totalReservations = computed(() => reservations.value.length)
  const montantTotalReservations = computed(() => 
    reservations.value.reduce((total, r) => total + parseFloat(r.montantTotal || 0), 0)
  )
  const montantTotalAvances = computed(() => 
    reservations.value.reduce((total, r) => total + parseFloat(r.montantAvance || 0), 0)
  )
  
  // Réservations du jour
  const reservationsDuJour = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return reservations.value.filter(r => 
      r.dateReservation?.split('T')[0] === today
    )
  })

  // Réservations en cours (dateDebut <= aujourd'hui <= dateFin)
  const reservationsEnCours = computed(() => {
    const today = new Date()
    return reservations.value.filter(r => {
      const dateDebut = new Date(r.dateDebut)
      const dateFin = new Date(r.dateFin)
      return dateDebut <= today && today <= dateFin && r.statut !== 'Annulée'
    })
  })

  // Réservations à venir (dateDebut > aujourd'hui)
  const reservationsAVenir = computed(() => {
    const today = new Date()
    return reservations.value.filter(r => {
      const dateDebut = new Date(r.dateDebut)
      return dateDebut > today && r.statut !== 'Annulée'
    })
  })

  // Actions
  function setReservations(data) {
    reservations.value = data
  }

  function setReservation(data) {
    reservation.value = data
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
   * Récupérer toutes les réservations
   */
  async function fetchReservations() {
    try {
      setLoading(true)
      clearError()
      
      console.log('🏨 Récupération des réservations...')
      
      const response = await reservationsApi.getReservations()
      let reservationsData = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (reservationsData && !Array.isArray(reservationsData)) {
        reservationsData = [reservationsData]
      }
      
      // Mapper les données si nécessaire
      if (Array.isArray(reservationsData)) {
        reservationsData = reservationsData.map(res => ({
          id: res.idReservation,
          idReservation: res.idReservation,
          idArticle: res.idArticle,
          nomClient: res.nomClient,
          telephoneClient: res.telephoneClient,
          adresseClient: res.adresseClient,
          dateDebut: res.dateDebut,
          dateFin: res.dateFin,
          dateReservation: res.dateReservation,
          prixUnitaire: parseFloat(res.prixUnitaire || 0),
          quantite: parseFloat(res.quantite || 0),
          montantTotal: parseFloat(res.montantTotal || 0),
          montantAvance: parseFloat(res.montantAvance || 0),
          statut: res.statut,
          commentaire: res.commentaire,
          modePaiement: res.modePaiement,
          dateCreation: res.dateCreation,
          dateLastModification: res.dateLastModification
        }))
      }
      
      console.log('✅ Réservations mappées:', reservationsData.length)
      setReservations(reservationsData || [])
      
      return reservationsData
    } catch (err) {
      console.error('❌ Erreur fetchReservations:', err)
      setError(err.message)
      setReservations([])
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer une réservation par ID
   */
  async function fetchReservation(id) {
    try {
      setLoading(true)
      clearError()
      
      const response = await reservationsApi.getReservation(id)
      const reservationData = {
        id: response.data.idReservation,
        idReservation: response.data.idReservation,
        idArticle: response.data.idArticle,
        nomClient: response.data.nomClient,
        telephoneClient: response.data.telephoneClient,
        adresseClient: response.data.adresseClient,
        dateDebut: response.data.dateDebut,
        dateFin: response.data.dateFin,
        dateReservation: response.data.dateReservation,
        prixUnitaire: parseFloat(response.data.prixUnitaire || 0),
        quantite: parseFloat(response.data.quantite || 0),
        montantTotal: parseFloat(response.data.montantTotal || 0),
        montantAvance: parseFloat(response.data.montantAvance || 0),
        statut: response.data.statut,
        commentaire: response.data.commentaire,
        modePaiement: response.data.modePaiement,
        dateCreation: response.data.dateCreation,
        dateLastModification: response.data.dateLastModification
      }
      
      setReservation(reservationData)
      return reservationData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Créer une nouvelle réservation
   */
  async function createReservation(reservationData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Création réservation:', reservationData)
      
      const response = await reservationsApi.createReservation(reservationData)
      
      // Recharger la liste des réservations
      await fetchReservations()
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Modifier une réservation
   */
  async function updateReservation(id, reservationData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Modification réservation:', id, reservationData)
      
      const response = await reservationsApi.updateReservation(id, reservationData)
      
      // Mettre à jour la liste locale
      const index = reservations.value.findIndex(r => r.id === id)
      if (index !== -1) {
        reservations.value[index] = {
          ...reservations.value[index],
          ...reservationData,
          id: id,
          idReservation: id
        }
      }
      
      // Mettre à jour la réservation courante si c'est la même
      if (reservation.value?.id === id) {
        setReservation({ ...reservation.value, ...reservationData })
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
   * Supprimer une réservation
   */
  async function deleteReservation(id) {
    try {
      setLoading(true)
      clearError()
      
      await reservationsApi.deleteReservation(id)
      
      // Retirer de la liste locale
      reservations.value = reservations.value.filter(r => r.id !== id)
      
      // Réinitialiser la réservation courante si c'est celle-ci
      if (reservation.value?.id === id) {
        setReservation(null)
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
   * Changer le statut d'une réservation
   */
  async function updateReservationStatus(id, statut) {
    try {
      setLoading(true)
      clearError()
      
      await reservationsApi.updateReservationStatus(id, statut)
      
      // Mettre à jour localement
      const index = reservations.value.findIndex(r => r.id === id)
      if (index !== -1) {
        reservations.value[index].statut = statut
        reservations.value[index].dateLastModification = new Date().toISOString()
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
   * Rechercher des réservations
   */
  async function searchReservations(searchParams) {
    try {
      setLoading(true)
      clearError()
      
      const response = await reservationsApi.searchReservations(searchParams)
      let searchResults = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (searchResults && !Array.isArray(searchResults)) {
        searchResults = [searchResults]
      }
      
      // Mapper les résultats
      if (Array.isArray(searchResults)) {
        searchResults = searchResults.map(res => ({
          id: res.idReservation,
          idReservation: res.idReservation,
          idArticle: res.idArticle,
          nomClient: res.nomClient,
          telephoneClient: res.telephoneClient,
          adresseClient: res.adresseClient,
          dateDebut: res.dateDebut,
          dateFin: res.dateFin,
          dateReservation: res.dateReservation,
          prixUnitaire: parseFloat(res.prixUnitaire || 0),
          quantite: parseFloat(res.quantite || 0),
          montantTotal: parseFloat(res.montantTotal || 0),
          montantAvance: parseFloat(res.montantAvance || 0),
          statut: res.statut,
          commentaire: res.commentaire,
          modePaiement: res.modePaiement,
          dateCreation: res.dateCreation,
          dateLastModification: res.dateLastModification
        }))
      }
      
      return searchResults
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
    reservations.value = []
    reservation.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    reservations,
    reservation,
    loading,
    error,
    
    // Getters
    allReservations,
    currentReservation,
    isLoading,
    hasError,
    reservationsEnAttente,
    reservationsConfirmees,
    reservationsCompletees,
    reservationsAnnulees,
    totalReservations,
    montantTotalReservations,
    montantTotalAvances,
    reservationsDuJour,
    reservationsEnCours,
    reservationsAVenir,
    
    // Actions
    fetchReservations,
    fetchReservation,
    createReservation,
    updateReservation,
    deleteReservation,
    updateReservationStatus,
    searchReservations,
    resetStore,
    setReservations,
    setReservation,
    setLoading,
    setError,
    clearError
  }
})