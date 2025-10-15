/**
 * Composable pour gérer les statistiques du SuperAdmin
 * Permet de rafraîchir les compteurs depuis n'importe quelle page
 */

import { ref } from 'vue'
import societesApi from '@/api/societes'
import sitesApi from '@/api/sites'

// État global des statistiques (partagé entre tous les composants)
const stats = ref({
  societes: 0,
  sites: 0,
  abonnements: 0,
  utilisateurs: 0,
  loading: false
})

// Fonction pour charger les statistiques
async function chargerStatistiques() {
  if (stats.value.loading) return // Éviter les appels multiples
  
  stats.value.loading = true
  
  try {
    console.log('📊 Chargement des statistiques...')
    
    // Récupérer le nombre de sociétés
    try {
      const responseSocietes = await societesApi.getSocietes()
      stats.value.societes = responseSocietes.data?.length || 0
      console.log('✅ Sociétés:', stats.value.societes)
    } catch (error) {
      console.log('⚠️ Impossible de récupérer les sociétés')
      stats.value.societes = 0
    }

    // Récupérer le nombre de sites
    try {
      const responseSites = await sitesApi.getSites()
      stats.value.sites = responseSites.data?.length || 0
      console.log('✅ Sites:', stats.value.sites)
    } catch (error) {
      console.log('⚠️ Impossible de récupérer les sites')
      stats.value.sites = 0
    }

    // Abonnements (simulé - chaque société a un abonnement)
    stats.value.abonnements = stats.value.societes

    console.log('📊 Statistiques chargées:', stats.value)
  } catch (error) {
    console.error('❌ Erreur chargement statistiques:', error)
  } finally {
    stats.value.loading = false
  }
}

// Rafraîchir les statistiques (appelé depuis les pages)
async function rafraichirStats() {
  console.log('🔄 Rafraîchissement des statistiques...')
  await chargerStatistiques()
}

// Hook principal
export function useStats() {
  return {
    stats,
    chargerStatistiques,
    rafraichirStats
  }
}

export default useStats

