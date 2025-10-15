<template>
  <div class="superadmin-statistiques">
    <div class="container-fluid py-4">
      <!-- Statistiques globales -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Sociétés Totales"
            :value="stats.societes"
            icon="business"
            color="dark"
            :show-footer="true"
            :trend="{ value: 12, positive: true }"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Utilisateurs Actifs"
            :value="stats.utilisateurs"
            icon="group"
            color="info"
            :show-footer="true"
            :trend="{ value: 8, positive: true }"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Revenus Mensuels"
            :value="`${stats.revenus} €`"
            icon="payments"
            color="success"
            :show-footer="true"
            :trend="{ value: 15, positive: true }"
          />
        </div>
        <div class="col-xl-3 col-sm-6">
          <StatsCard 
            label="Taux de Croissance"
            :value="`${stats.croissance}%`"
            icon="trending_up"
            color="primary"
            :show-footer="true"
            :trend="{ value: 5, positive: true }"
          />
        </div>
      </div>

      <!-- Graphiques -->
      <div class="row mb-4">
        <div class="col-lg-7 mb-4">
          <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">Évolution des Revenus</h6>
              <p class="text-sm text-muted mb-0">Revenus mensuels des 12 derniers mois</p>
            </div>
            <div class="card-body p-3">
              <div class="chart">
                <canvas id="revenusChart" height="300"></canvas>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-5 mb-4">
          <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">Répartition des Abonnements</h6>
              <p class="text-sm text-muted mb-0">Par type d'abonnement</p>
            </div>
            <div class="card-body p-3">
              <div class="chart">
                <canvas id="abonnementsChart" height="300"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Activité récente -->
      <div class="row">
        <div class="col-lg-6 mb-4">
          <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">Sociétés Récemment Créées</h6>
            </div>
            <div class="card-body p-3">
              <div class="timeline timeline-one-side">
                <div class="timeline-block mb-3" v-for="societe in recentSocietes" :key="societe.id">
                  <span class="timeline-step">
                    <i class="material-symbols-rounded text-success">business</i>
                  </span>
                  <div class="timeline-content">
                    <h6 class="text-dark text-sm font-weight-bold mb-0">{{ societe.nom }}</h6>
                    <p class="text-secondary font-weight-bold text-xs mt-1 mb-0">
                      {{ formatDate(societe.dateCreation) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-6 mb-4">
          <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">Top Sociétés par Revenus</h6>
            </div>
            <div class="card-body p-3">
              <ul class="list-group">
                <li class="list-group-item border-0 d-flex justify-content-between ps-0 mb-2 border-radius-lg" 
                    v-for="(societe, index) in topSocietes" 
                    :key="societe.id">
                  <div class="d-flex align-items-center">
                    <button class="btn btn-icon-only btn-rounded btn-outline-success mb-0 me-3 btn-sm d-flex align-items-center justify-content-center">
                      <i class="material-symbols-rounded text-lg">business</i>
                    </button>
                    <div class="d-flex flex-column">
                      <h6 class="mb-1 text-dark text-sm">{{ societe.nom }}</h6>
                      <span class="text-xs">{{ societe.abonnement }}</span>
                    </div>
                  </div>
                  <div class="d-flex align-items-center text-success text-gradient text-sm font-weight-bold">
                    {{ societe.revenus }} €
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Métriques détaillées -->
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header pb-0">
              <h6 class="mb-0">Métriques Détaillées</h6>
            </div>
            <div class="card-body p-3">
              <div class="row">
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-primary mb-0">{{ metrics.nouvellesSocietes }}</h1>
                    <h6 class="mb-0 text-sm">Nouvelles Sociétés (ce mois)</h6>
                  </div>
                </div>
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-info mb-0">{{ metrics.nouvellesConnexions }}</h1>
                    <h6 class="mb-0 text-sm">Connexions (aujourd'hui)</h6>
                  </div>
                </div>
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-success mb-0">{{ metrics.tauxRenouvellement }}%</h1>
                    <h6 class="mb-0 text-sm">Taux de Renouvellement</h6>
                  </div>
                </div>
                <div class="col-md-3 mb-3">
                  <div class="p-3 text-center border-radius-lg" style="background: #f8f9fa;">
                    <h1 class="text-gradient text-warning mb-0">{{ metrics.revenuMoyen }} €</h1>
                    <h6 class="mb-0 text-sm">Revenu Moyen par Société</h6>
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
import { ref, onMounted } from 'vue'
import StatsCard from '@/components/StatsCard.vue'

const stats = ref({
  societes: 42,
  utilisateurs: 156,
  revenus: 3948,
  croissance: 23
})

const metrics = ref({
  nouvellesSocietes: 5,
  nouvellesConnexions: 28,
  tauxRenouvellement: 87,
  revenuMoyen: 94
})

const recentSocietes = ref([
  { id: 1, nom: 'Société Delta', dateCreation: '2024-10-10' },
  { id: 2, nom: 'Société Epsilon', dateCreation: '2024-10-08' },
  { id: 3, nom: 'Société Zeta', dateCreation: '2024-10-05' },
  { id: 4, nom: 'Société Eta', dateCreation: '2024-10-02' }
])

const topSocietes = ref([
  { id: 1, nom: 'Société Alpha', abonnement: 'Enterprise', revenus: 199 },
  { id: 2, nom: 'Société Beta', abonnement: 'Premium', revenus: 158 },
  { id: 3, nom: 'Société Gamma', abonnement: 'Premium', revenus: 142 },
  { id: 4, nom: 'Société Delta', abonnement: 'Basic', revenus: 87 }
])

function formatDate(date) {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

onMounted(() => {
  console.log('📊 Statistiques Super-Admin chargées')
  // TODO: Initialiser les graphiques Chart.js ici
})
</script>

<style scoped>
.superadmin-statistiques {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.chart {
  position: relative;
  height: 300px;
}

.timeline {
  margin-top: 1rem;
}

.timeline-one-side .timeline-block {
  display: flex;
  align-items: flex-start;
}

.timeline-step {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background-color: #f8f9fa;
  margin-right: 1rem;
  flex-shrink: 0;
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
  background-image: linear-gradient(195deg, #28a745 0%, #20c997 100%);
}

.text-gradient.text-warning {
  background-image: linear-gradient(195deg, #ffc107 0%, #fd7e14 100%);
}
</style>

