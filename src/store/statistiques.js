import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useArticlesStore } from './articles'
import { useClientsStore } from './clients'
import { usePaiementsStore } from './paiements'
import { useCommandesStore } from './commandes'
import { useReservationsStore } from './reservations'
import { useStocksStore } from './stocks'
import { useSocieteStore } from './societe'

export const useStatistiquesStore = defineStore('statistiques', () => {
  // State
  const loading = ref(false)
  const error = ref(null)
  const lastUpdate = ref(null)
  const autoRefresh = ref(true)
  const refreshInterval = ref(30000) // 30 secondes

  // Stores
  const articlesStore = useArticlesStore()
  const clientsStore = useClientsStore()
  const paiementsStore = usePaiementsStore()
  const commandesStore = useCommandesStore()
  const reservationsStore = useReservationsStore()
  const stocksStore = useStocksStore()

  // Getters - Statistiques générales
  const totalArticles = computed(() => articlesStore.articles.length)
  const totalClients = computed(() => clientsStore.clients.length)
  const totalCommandes = computed(() => commandesStore.commandes.length)
  const totalPaiements = computed(() => paiementsStore.paiements.length)
  const totalReservations = computed(() => reservationsStore.reservations.length)
  const totalStocks = computed(() => stocksStore.stocks.length)

  // Getters - Montants
  const montantTotalPaiements = computed(() => 
    paiementsStore.paiements.reduce((total, p) => total + parseFloat(p.montant || 0), 0)
  )
  
  const montantPaiementsPayes = computed(() => 
    paiementsStore.paiementsPayes.reduce((total, p) => total + parseFloat(p.montant || 0), 0)
  )

  // Getters - Activités du jour
  const activitesDuJour = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    
    return {
      articles: articlesStore.articles.filter(a => 
        a.dateCreation?.split('T')[0] === today
      ).length,
      clients: clientsStore.clients.filter(c => 
        c.dateCreation?.split('T')[0] === today
      ).length,
      commandes: commandesStore.commandes.filter(c => 
        c.dateCreation?.split('T')[0] === today
      ).length,
      paiements: paiementsStore.paiementsDuJour.length
    }
  })

  // Getters - Statistiques par période
  const statistiquesParMois = computed(() => {
    const moisActuel = new Date().getMonth()
    const anneeActuelle = new Date().getFullYear()
    
    return {
      articles: articlesStore.articles.filter(a => {
        const date = new Date(a.dateCreation)
        return date.getMonth() === moisActuel && date.getFullYear() === anneeActuelle
      }).length,
      clients: clientsStore.clients.filter(c => {
        const date = new Date(c.dateCreation)
        return date.getMonth() === moisActuel && date.getFullYear() === anneeActuelle
      }).length,
      commandes: commandesStore.commandes.filter(c => {
        const date = new Date(c.dateCreation)
        return date.getMonth() === moisActuel && date.getFullYear() === anneeActuelle
      }).length,
      paiements: paiementsStore.paiements.filter(p => {
        const date = new Date(p.datePaiement)
        return date.getMonth() === moisActuel && date.getFullYear() === anneeActuelle
      }).length
    }
  })

  // Getters - Tendances (comparaison avec le mois précédent)
  const tendances = computed(() => {
    const moisActuel = new Date().getMonth()
    const moisPrecedent = moisActuel === 0 ? 11 : moisActuel - 1
    const annee = moisActuel === 0 ? new Date().getFullYear() - 1 : new Date().getFullYear()
    
    const statsActuelles = statistiquesParMois.value
    const statsPrecedentes = {
      articles: articlesStore.articles.filter(a => {
        const date = new Date(a.dateCreation)
        return date.getMonth() === moisPrecedent && date.getFullYear() === annee
      }).length,
      clients: clientsStore.clients.filter(c => {
        const date = new Date(c.dateCreation)
        return date.getMonth() === moisPrecedent && date.getFullYear() === annee
      }).length,
      commandes: commandesStore.commandes.filter(c => {
        const date = new Date(c.dateCreation)
        return date.getMonth() === moisPrecedent && date.getFullYear() === annee
      }).length,
      paiements: paiementsStore.paiements.filter(p => {
        const date = new Date(p.datePaiement)
        return date.getMonth() === moisPrecedent && date.getFullYear() === annee
      }).length
    }

    const calculerTendance = (actuel, precedent) => {
      if (precedent === 0) return actuel > 0 ? 100 : 0
      return Math.round(((actuel - precedent) / precedent) * 100)
    }

    return {
      articles: {
        valeur: statsActuelles.articles,
        tendance: calculerTendance(statsActuelles.articles, statsPrecedentes.articles),
        positive: statsActuelles.articles >= statsPrecedentes.articles
      },
      clients: {
        valeur: statsActuelles.clients,
        tendance: calculerTendance(statsActuelles.clients, statsPrecedentes.clients),
        positive: statsActuelles.clients >= statsPrecedentes.clients
      },
      commandes: {
        valeur: statsActuelles.commandes,
        tendance: calculerTendance(statsActuelles.commandes, statsPrecedentes.commandes),
        positive: statsActuelles.commandes >= statsPrecedentes.commandes
      },
      paiements: {
        valeur: statsActuelles.paiements,
        tendance: calculerTendance(statsActuelles.paiements, statsPrecedentes.paiements),
        positive: statsActuelles.paiements >= statsPrecedentes.paiements
      }
    }
  })

  // Getters - Statistiques détaillées
  const statistiquesDetaillees = computed(() => ({
    // Articles
    articles: {
      total: totalArticles.value,
      actifs: articlesStore.articles.filter(a => a.statut === 'Actif').length,
      inactifs: articlesStore.articles.filter(a => a.statut === 'Inactif').length,
      enStock: articlesStore.articles.filter(a => parseFloat(a.stock || 0) > 0).length,
      ruptureStock: articlesStore.articles.filter(a => parseFloat(a.stock || 0) <= 0).length
    },
    
    // Clients
    clients: {
      total: totalClients.value,
      actifs: clientsStore.clients.filter(c => c.statut === 'Actif').length,
      inactifs: clientsStore.clients.filter(c => c.statut === 'Inactif').length,
      nouveaux: activitesDuJour.value.clients
    },
    
    // Commandes
    commandes: {
      total: totalCommandes.value,
      enAttente: commandesStore.commandes.filter(c => c.statut === 'En attente').length,
      confirmees: commandesStore.commandes.filter(c => c.statut === 'Confirmée').length,
      livrees: commandesStore.commandes.filter(c => c.statut === 'Livrée').length,
      annulees: commandesStore.commandes.filter(c => c.statut === 'Annulée').length
    },
    
    // Paiements
    paiements: {
      total: totalPaiements.value,
      payes: paiementsStore.paiementsPayes.length,
      enAttente: paiementsStore.paiementsEnAttente.length,
      annules: paiementsStore.paiementsAnnules.length,
      montantTotal: montantTotalPaiements.value,
      montantPayes: montantPaiementsPayes.value
    }
  }))

  // Actions
  async function refreshAllData() {
    loading.value = true
    error.value = null
    
    try {
      console.log('🔄 Actualisation de toutes les données...')
      
      // Récupérer l'ID de la société depuis le store société
      const societeStore = useSocieteStore()
      const societeId = societeStore.societe?.id
      
      if (!societeId) {
        throw new Error('ID de société non trouvé. Veuillez vous reconnecter.')
      }
      
      // Charger toutes les données en parallèle avec gestion d'erreur individuelle
      const results = await Promise.allSettled([
        articlesStore.fetchArticlesBySociete(societeId).catch(err => {
          console.warn('⚠️ Erreur chargement articles:', err.message)
          return null
        }),
        clientsStore.fetchClients().catch(err => {
          console.warn('⚠️ Erreur chargement clients:', err.message)
          return null
        }),
        commandesStore.fetchCommandes().catch(err => {
          console.warn('⚠️ Erreur chargement commandes:', err.message)
          return null
        }),
        paiementsStore.fetchPaiements().catch(err => {
          console.warn('⚠️ Erreur chargement paiements:', err.message)
          return null
        }),
        reservationsStore.fetchReservations().catch(err => {
          console.warn('⚠️ Erreur chargement réservations:', err.message)
          return null
        }),
        stocksStore.fetchStocks().catch(err => {
          console.warn('⚠️ Erreur chargement stocks:', err.message)
          return null
        })
      ])
      
      // Vérifier si au moins une requête a réussi
      const successCount = results.filter(result => result.status === 'fulfilled').length
      
      if (successCount === 0) {
        throw new Error('Aucune donnée n\'a pu être chargée. Vérifiez la connexion à l\'API.')
      } else if (successCount < results.length) {
        console.warn(`⚠️ Seulement ${successCount}/${results.length} sources de données chargées`)
      }
      
      lastUpdate.value = new Date()
      console.log('✅ Données actualisées avec succès')
      
    } catch (err) {
      error.value = err.message
      console.error('❌ Erreur lors de l\'actualisation:', err)
      
      // En cas d'erreur, essayer de charger au moins les données en cache
      if (articlesStore.articles.length === 0 && 
          clientsStore.clients.length === 0 && 
          commandesStore.commandes.length === 0 && 
          paiementsStore.paiements.length === 0 &&
          reservationsStore.reservations.length === 0 &&
          stocksStore.stocks.length === 0) {
        console.log('🔄 Tentative de chargement des données en cache...')
        // Les données en cache seront utilisées si disponibles
        lastUpdate.value = new Date() // Mettre à jour l'horodatage même en cas d'erreur partielle
      }
    } finally {
      loading.value = false
    }
  }

  function startAutoRefresh() {
    if (autoRefresh.value) {
      setInterval(() => {
        refreshAllData()
      }, refreshInterval.value)
    }
  }

  function stopAutoRefresh() {
    autoRefresh.value = false
  }

  function setRefreshInterval(interval) {
    refreshInterval.value = interval
  }

  // Formatage des montants
  function formatMontant(montant) {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(montant)
  }

  function formatNombre(nombre) {
    return new Intl.NumberFormat('fr-FR').format(nombre)
  }

  return {
    // State
    loading,
    error,
    lastUpdate,
    autoRefresh,
    refreshInterval,
    
    // Getters
    totalArticles,
    totalClients,
    totalCommandes,
    totalPaiements,
    totalReservations,
    totalStocks,
    montantTotalPaiements,
    montantPaiementsPayes,
    activitesDuJour,
    statistiquesParMois,
    tendances,
    statistiquesDetaillees,
    
    // Actions
    refreshAllData,
    startAutoRefresh,
    stopAutoRefresh,
    setRefreshInterval,
    formatMontant,
    formatNombre
  }
})
