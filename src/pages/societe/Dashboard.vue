<template>
  <div class="societe-dashboard">
    <div class="container-fluid py-4">
      
      <!-- En-tête avec contrôles -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="card">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                <h6 class="text-white text-capitalize ps-3">
                  <i class="material-symbols-rounded me-2">dashboard</i>
                  Tableau de Bord - {{ societe?.nom || 'Société' }}
                </h6>
                  <div class="d-flex align-items-center">
                    <div class="form-check form-switch me-3">
                      <input 
                        class="form-check-input" 
                        type="checkbox" 
                        id="autoRefresh"
                        v-model="statistiquesStore.autoRefresh"
                        @change="toggleAutoRefresh"
                      >
                      <label class="form-check-label text-white" for="autoRefresh">
                        <small>Actualisation auto</small>
                      </label>
                    </div>
                    <button 
                      class="btn btn-outline-light btn-sm me-2" @click="refreshData">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Actualiser
                    </button>
                    <!-- Bouton Diagnostic masqué -->
                    <button 
                      class="btn btn-outline-warning btn-sm me-2" @click="diagnosticAPI" style="display: none;">
                      <i class="material-symbols-rounded me-1">bug_report</i>
                      Diagnostic
                    </button>
                    <!-- Horodatage masqué -->
                    <small class="text-white-50" style="display: none;">
                      <span v-if="statistiquesStore.loading" class="text-warning">
                        <i class="material-symbols-rounded me-1" style="font-size: 14px;">sync</i>
                        Chargement...
                      </span>
                      <span v-else-if="statistiquesStore.error" class="text-danger">
                        <i class="material-symbols-rounded me-1" style="font-size: 14px;">error</i>
                        Erreur: {{ statistiquesStore.error }}
                      </span>
                      <span v-else>
                        Dernière MAJ: {{ formatLastUpdate }}
                      </span>
                    </small>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <h5 class="mb-3">Bienvenue dans votre espace société</h5>
                <p class="text-muted">Gérez vos articles, clients, commandes et paiements.</p>
                        </div>
                        </div>
                      </div>
                    </div>
      </div>

      <!-- Statistiques principales -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Articles"
            :value="statistiquesStore.totalArticles"
            icon="inventory"
            color="primary"
            :show-footer="true"
            :trend="tendances.articles"
            description="Total des articles enregistrés"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Clients"
            :value="statistiquesStore.totalClients"
            icon="group"
            color="info"
            :show-footer="true"
            :trend="tendances.clients"
            description="Total des clients enregistrés"
          />
                  </div>
                  <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Commandes"
            :value="statistiquesStore.totalCommandes"
            icon="shopping_cart"
            color="success"
            :show-footer="true"
            :trend="tendances.commandes"
            description="Total des commandes"
          />
        </div>
        <div class="col-xl-3 col-sm-6">
          <StatsCard 
            label="Paiements"
            :value="statistiquesStore.formatMontant(statistiquesStore.montantTotalPaiements)"
            icon="payments"
            color="warning"
            :show-footer="true"
            :trend="tendances.paiements"
            description="Montant total des paiements"
          />
        </div>
      </div>

      <!-- Activités du jour -->
      <div class="row mb-4">
        <div class="col-12">
                    <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">
                <i class="material-symbols-rounded me-2">today</i>
                Activités d'aujourd'hui
              </h6>
            </div>
            <div class="card-body p-3">
              <div class="row">
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-primary mb-0">{{ statistiquesStore.activitesDuJour.articles }}</h1>
                    <h6 class="mb-0 text-sm">Nouveaux Articles</h6>
                  </div>
                </div>
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-info mb-0">{{ statistiquesStore.activitesDuJour.clients }}</h1>
                    <h6 class="mb-0 text-sm">Nouveaux Clients</h6>
                  </div>
                </div>
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-success mb-0">{{ statistiquesStore.activitesDuJour.commandes }}</h1>
                    <h6 class="mb-0 text-sm">Nouvelles Commandes</h6>
                  </div>
                </div>
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-warning mb-0">{{ statistiquesStore.activitesDuJour.paiements }}</h1>
                    <h6 class="mb-0 text-sm">Nouveaux Paiements</h6>
                  </div>
                </div>
                        </div>
                        </div>
                      </div>
                    </div>
                  </div>

      <!-- Graphiques d'activité -->
      <div class="row mb-4">
        <div class="col-lg-8 mb-4">
          <ActivityChart
            title="Évolution des Activités"
            icon="trending_up"
            :data="chartData"
            type="line"
            :height="350"
          />
        </div>
        <div class="col-lg-4 mb-4">
          <ActivityChart
            title="Répartition des Paiements"
            icon="pie_chart"
            :data="paiementChartData"
            type="doughnut"
            :height="350"
          />
        </div>
      </div>

      <!-- Statistiques détaillées -->
      <div class="row">
        <div class="col-lg-6 mb-4">
                    <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">
                <i class="material-symbols-rounded me-2">inventory</i>
                Détail Articles
              </h6>
            </div>
            <div class="card-body p-3">
              <div class="row">
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">Total:</span>
                    <span class="text-sm font-weight-bold">{{ statistiquesStore.statistiquesDetaillees.articles.total }}</span>
                  </div>
                </div>
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">Actifs:</span>
                    <span class="text-sm font-weight-bold text-success">{{ statistiquesStore.statistiquesDetaillees.articles.actifs }}</span>
                  </div>
                </div>
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">En stock:</span>
                    <span class="text-sm font-weight-bold text-info">{{ statistiquesStore.statistiquesDetaillees.articles.enStock }}</span>
                  </div>
                </div>
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">Rupture:</span>
                    <span class="text-sm font-weight-bold text-danger">{{ statistiquesStore.statistiquesDetaillees.articles.ruptureStock }}</span>
                  </div>
                        </div>
                        </div>
                      </div>
                    </div>
                  </div>
        
        <div class="col-lg-6 mb-4">
                    <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">
                <i class="material-symbols-rounded me-2">payments</i>
                Détail Paiements
              </h6>
            </div>
            <div class="card-body p-3">
              <div class="row">
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">Total:</span>
                    <span class="text-sm font-weight-bold">{{ statistiquesStore.statistiquesDetaillees.paiements.total }}</span>
                  </div>
                        </div>
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">Payés:</span>
                    <span class="text-sm font-weight-bold text-success">{{ statistiquesStore.statistiquesDetaillees.paiements.payes }}</span>
                        </div>
                </div>
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">En attente:</span>
                    <span class="text-sm font-weight-bold text-warning">{{ statistiquesStore.statistiquesDetaillees.paiements.enAttente }}</span>
                      </div>
                    </div>
                <div class="col-6 mb-2">
                  <div class="d-flex justify-content-between">
                    <span class="text-sm">Montant:</span>
                    <span class="text-sm font-weight-bold text-primary">{{ statistiquesStore.formatMontant(statistiquesStore.statistiquesDetaillees.paiements.montantTotal) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useSocieteStore } from '@/store/societe'
import { useStatistiquesStore } from '@/store/statistiques'
import { useArticlesStore } from '@/store/articles'
import { useClientsStore } from '@/store/clients'
import { useCommandesStore } from '@/store/commandes'
import { usePaiementsStore } from '@/store/paiements'
import StatsCard from '@/components/StatsCard.vue'
import ActivityChart from '@/components/ActivityChart.vue'

const societeStore = useSocieteStore()
const statistiquesStore = useStatistiquesStore()
const articlesStore = useArticlesStore()
const clientsStore = useClientsStore()
const commandesStore = useCommandesStore()
const paiementsStore = usePaiementsStore()
const societe = ref(societeStore.societe)

let refreshInterval = null

// Computed
const tendances = computed(() => statistiquesStore.tendances)

const formatLastUpdate = computed(() => {
  if (!statistiquesStore.lastUpdate) return 'Jamais'
  return new Date(statistiquesStore.lastUpdate).toLocaleTimeString('fr-FR')
})

// Données pour les graphiques
const chartData = computed(() => ({
  'Articles': statistiquesStore.statistiquesParMois.articles,
  'Clients': statistiquesStore.statistiquesParMois.clients,
  'Commandes': statistiquesStore.statistiquesParMois.commandes,
  'Paiements': statistiquesStore.statistiquesParMois.paiements
}))

const paiementChartData = computed(() => ({
  'Payés': statistiquesStore.statistiquesDetaillees.paiements.payes,
  'En attente': statistiquesStore.statistiquesDetaillees.paiements.enAttente,
  'Annulés': statistiquesStore.statistiquesDetaillees.paiements.annules
}))

// Methods
async function refreshData() {
  await statistiquesStore.refreshAllData()
}

async function diagnosticAPI() {
  console.log('🔍 Diagnostic de l\'API...')
  
  try {
    // Test de connexion basique
    const response = await fetch('http://localhost:3001/api/Articles')
    console.log('📡 Test Articles:', response.status, response.statusText)
    
    if (response.ok) {
      const data = await response.json()
      console.log('✅ Articles disponibles:', data.length)
    } else {
      console.error('❌ Erreur Articles:', response.status)
    }
  } catch (error) {
    console.error('❌ Erreur de connexion API:', error.message)
    alert(`Erreur de connexion à l'API:\n${error.message}\n\nVérifiez que le serveur backend est démarré sur localhost:3001`)
  }
  
  try {
    const response = await fetch('http://localhost:3001/api/Clients')
    console.log('📡 Test Clients:', response.status, response.statusText)
  } catch (error) {
    console.error('❌ Erreur Clients:', error.message)
  }
  
  try {
    const response = await fetch('http://localhost:3001/api/Paiements')
    console.log('📡 Test Paiements:', response.status, response.statusText)
  } catch (error) {
    console.error('❌ Erreur Paiements:', error.message)
  }
  
  // Test des stores
  console.log('🔍 Test des stores...')
  console.log('📊 Articles store:', articlesStore.articles.length)
  console.log('📊 Clients store:', clientsStore.clients.length)
  console.log('📊 Commandes store:', commandesStore.commandes.length)
  console.log('📊 Paiements store:', paiementsStore.paiements.length)
}

function toggleAutoRefresh() {
  if (statistiquesStore.autoRefresh) {
    startAutoRefresh()
  } else {
    stopAutoRefresh()
  }
}

function startAutoRefresh() {
  if (refreshInterval) {
    clearInterval(refreshInterval)
  }
  
  refreshInterval = setInterval(() => {
    refreshData()
  }, statistiquesStore.refreshInterval)
  
  console.log('🔄 Actualisation automatique activée')
}

function stopAutoRefresh() {
  if (refreshInterval) {
    clearInterval(refreshInterval)
    refreshInterval = null
  }
  
  console.log('⏹️ Actualisation automatique désactivée')
}

// Lifecycle
onMounted(async () => {
  console.log('🏢 Dashboard société chargé')
  
  // Charger les données initiales
  await refreshData()
  
  // Démarrer l'actualisation automatique si activée
  if (statistiquesStore.autoRefresh) {
    startAutoRefresh()
  }
})

onUnmounted(() => {
  stopAutoRefresh()
})
</script>

<style scoped>
.societe-dashboard {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-gradient.text-primary {
  background-image: linear-gradient(195deg, #ab47bc 0%, #8e24aa 100%);
}

.text-gradient.text-info {
  background-image: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.text-gradient.text-success {
  background-image: linear-gradient(195deg, #4caf50 0%, #388e3c 100%);
}

.text-gradient.text-warning {
  background-image: linear-gradient(195deg, #ff9800 0%, #f57c00 100%);
}
</style>