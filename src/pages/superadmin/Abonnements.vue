<template>
  <div class="superadmin-abonnements">
    <div class="container-fluid py-4">
      <!-- Statistiques des abonnements -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Abonnements Actifs"
            :value="stats.actifs"
            icon="subscriptions"
            color="success"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Revenus Mensuels"
            :value="`${stats.revenusMensuels} €`"
            icon="payments"
            color="info"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Expirant ce mois"
            :value="stats.expirant"
            icon="schedule"
            color="warning"
          />
        </div>
        <div class="col-xl-3 col-sm-6">
          <StatsCard 
            label="Revenus Annuels"
            :value="`${stats.revenusAnnuels} €`"
            icon="trending_up"
            color="primary"
          />
        </div>
      </div>

      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    Gestion des Abonnements
                  </h6>
                  <button class="btn btn-outline-light btn-sm me-3" @click="showNewAbonnementModal = true">
                    <i class="material-symbols-rounded me-1">add</i>
                    Nouvel Abonnement
                  </button>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <!-- Filtres -->
                <div class="row mb-3">
                  <div class="col-md-3">
                    <select class="form-select" v-model="filter.type">
                      <option value="">Tous les types</option>
                      <option value="basic">Basic</option>
                      <option value="premium">Premium</option>
                      <option value="enterprise">Enterprise</option>
                    </select>
                  </div>
                  <div class="col-md-3">
                    <select class="form-select" v-model="filter.statut">
                      <option value="">Tous les statuts</option>
                      <option value="active">Actif</option>
                      <option value="expire">Expiré</option>
                      <option value="suspendu">Suspendu</option>
                    </select>
                  </div>
                </div>

                <!-- Table des abonnements -->
                <DataTable 
                  :data="filteredAbonnements" 
                  :columns="columns" 
                  :loading="loading"
                >
                  <template #societe="{ item }">
                    <div class="d-flex flex-column justify-content-center">
                      <h6 class="mb-0 text-sm">{{ item.societe?.nom || 'N/A' }}</h6>
                      <p class="text-xs text-secondary mb-0">{{ item.societe?.email || 'N/A' }}</p>
                    </div>
                  </template>
                  
                  <template #type="{ item }">
                    <span class="badge" :class="getTypeBadgeClass(item.type)">
                      {{ item.type?.toUpperCase() || 'N/A' }}
                    </span>
                  </template>
                  
                  <template #periode="{ item }">
                    <div class="text-xs">
                      <div><strong>Début:</strong> {{ formatDate(item.dateDebut) }}</div>
                      <div><strong>Fin:</strong> {{ formatDate(item.dateFin) }}</div>
                    </div>
                  </template>
                  
                  <template #prix="{ item }">
                    <span class="font-weight-bold">{{ item.prix }} €/mois</span>
                  </template>
                  
                  <template #statut="{ item }">
                    <span class="badge badge-sm" :class="getStatutBadgeClass(item.statut)">
                      {{ getStatutLabel(item.statut) }}
                    </span>
                  </template>
                  
                  <template #actions="{ item }">
                    <button class="btn btn-outline-primary btn-sm me-1" @click="editAbonnement(item)">
                      <i class="material-symbols-rounded">edit</i>
                    </button>
                    <button class="btn btn-outline-info btn-sm me-1" @click="renewAbonnement(item)">
                      <i class="material-symbols-rounded">refresh</i>
                    </button>
                    <button class="btn btn-outline-danger btn-sm" @click="suspendAbonnement(item)">
                      <i class="material-symbols-rounded">pause</i>
                    </button>
                  </template>
                </DataTable>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Nouvel Abonnement -->
    <Modal v-model:show="showNewAbonnementModal" title="Nouvel Abonnement" size="lg">
      <form @submit.prevent="createAbonnement">
        <div class="mb-3">
          <label class="form-label">Société</label>
          <select class="form-select" v-model="newAbonnement.societeId" required>
            <option value="">Sélectionner une société</option>
            <option v-for="societe in societes" :key="societe.id" :value="societe.id">
              {{ societe.nom }}
            </option>
          </select>
        </div>
        <div class="mb-3">
          <label class="form-label">Type d'abonnement</label>
          <select class="form-select" v-model="newAbonnement.type" required>
            <option value="basic">Basic - 29€/mois</option>
            <option value="premium">Premium - 79€/mois</option>
            <option value="enterprise">Enterprise - 199€/mois</option>
          </select>
        </div>
        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label">Date de début</label>
            <input type="date" class="form-control" v-model="newAbonnement.dateDebut" required>
          </div>
          <div class="col-md-6 mb-3">
            <label class="form-label">Durée (mois)</label>
            <input type="number" class="form-control" v-model.number="newAbonnement.duree" min="1" required>
          </div>
        </div>
      </form>
      <template #footer>
        <button type="button" class="btn btn-secondary" @click="showNewAbonnementModal = false">Annuler</button>
        <button type="submit" class="btn btn-primary" @click="createAbonnement">Créer</button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DataTable from '@/components/DataTable.vue'
import StatsCard from '@/components/StatsCard.vue'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const loading = ref(false)
const showNewAbonnementModal = ref(false)

const stats = ref({
  actifs: 12,
  revenusMensuels: 948,
  expirant: 3,
  revenusAnnuels: 11376
})

const abonnements = ref([
  {
    id: 1,
    societe: { nom: 'Société A', email: 'contact@societe-a.com' },
    type: 'premium',
    dateDebut: '2024-01-01',
    dateFin: '2024-12-31',
    prix: 79,
    statut: 'active'
  },
  {
    id: 2,
    societe: { nom: 'Société B', email: 'contact@societe-b.com' },
    type: 'basic',
    dateDebut: '2024-01-15',
    dateFin: '2024-07-15',
    prix: 29,
    statut: 'expire'
  }
])

const societes = ref([
  { id: 1, nom: 'Société A' },
  { id: 2, nom: 'Société B' },
  { id: 3, nom: 'Société C' }
])

const filter = ref({
  type: '',
  statut: ''
})

const newAbonnement = ref({
  societeId: '',
  type: '',
  dateDebut: '',
  duree: 12
})

const columns = [
  { key: 'societe', label: 'Société', class: '' },
  { key: 'type', label: 'Type', class: 'text-center' },
  { key: 'periode', label: 'Période', class: '' },
  { key: 'prix', label: 'Prix', class: 'text-center' },
  { key: 'statut', label: 'Statut', class: 'text-center' },
  { key: 'actions', label: 'Actions', class: 'text-center' }
]

const filteredAbonnements = computed(() => {
  return abonnements.value.filter(abonnement => {
    if (filter.value.type && abonnement.type !== filter.value.type) return false
    if (filter.value.statut && abonnement.statut !== filter.value.statut) return false
    return true
  })
})

function getTypeBadgeClass(type) {
  const classes = {
    basic: 'bg-gradient-secondary',
    premium: 'bg-gradient-info',
    enterprise: 'bg-gradient-primary'
  }
  return classes[type] || 'bg-gradient-secondary'
}

function getStatutBadgeClass(statut) {
  const classes = {
    active: 'bg-gradient-success',
    expire: 'bg-gradient-danger',
    suspendu: 'bg-gradient-warning'
  }
  return classes[statut] || 'bg-gradient-secondary'
}

function getStatutLabel(statut) {
  const labels = {
    active: 'Actif',
    expire: 'Expiré',
    suspendu: 'Suspendu'
  }
  return labels[statut] || statut
}

function formatDate(date) {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('fr-FR')
}

function editAbonnement(abonnement) {
  console.log('Modifier abonnement:', abonnement)
  Swal.fire('Info', 'Fonctionnalité en cours de développement', 'info')
}

function renewAbonnement(abonnement) {
  console.log('Renouveler abonnement:', abonnement)
  Swal.fire('Info', 'Fonctionnalité en cours de développement', 'info')
}

function suspendAbonnement(abonnement) {
  Swal.fire({
    title: 'Suspendre l\'abonnement ?',
    text: `Voulez-vous vraiment suspendre l'abonnement de ${abonnement.societe.nom} ?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, suspendre',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      console.log('Suspendre abonnement:', abonnement)
      Swal.fire('Suspendu !', 'L\'abonnement a été suspendu.', 'success')
    }
  })
}

function createAbonnement() {
  console.log('Créer abonnement:', newAbonnement.value)
  showNewAbonnementModal.value = false
  Swal.fire('Succès', 'Abonnement créé avec succès', 'success')
}

onMounted(() => {
  console.log('📋 Gestion des abonnements chargée')
})
</script>

<style scoped>
.superadmin-abonnements {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-primary {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-primary {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
}
</style>
