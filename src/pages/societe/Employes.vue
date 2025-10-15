<template>
  <div class="societe-employes">
    <div class="container-fluid py-4">
      <!-- Statistiques employés -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Total Employés"
            :value="stats.total"
            icon="group"
            color="dark"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Actifs"
            :value="stats.actifs"
            icon="check_circle"
            color="success"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Administrateurs"
            :value="stats.admins"
            icon="admin_panel_settings"
            color="info"
          />
        </div>
        <div class="col-xl-3 col-sm-6">
          <StatsCard 
            label="Inactifs"
            :value="stats.inactifs"
            icon="cancel"
            color="warning"
          />
        </div>
      </div>

      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">group</i>
                    Gestion des Employés
                  </h6>
                  <button class="btn btn-outline-light btn-sm me-3" @click="showNewEmployeModal = true">
                    <i class="material-symbols-rounded me-1">add</i>
                    Nouvel Employé
                  </button>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <!-- Filtres -->
                <div class="row mb-3">
                  <div class="col-md-3">
                    <select class="form-select" v-model="filter.role">
                      <option value="">Tous les rôles</option>
                      <option value="admin">Administrateur</option>
                      <option value="employe">Employé</option>
                    </select>
                  </div>
                  <div class="col-md-3">
                    <select class="form-select" v-model="filter.statut">
                      <option value="">Tous les statuts</option>
                      <option value="true">Actif</option>
                      <option value="false">Inactif</option>
                    </select>
                  </div>
                  <div class="col-md-6">
                    <div class="input-group input-group-outline">
                      <input type="text" class="form-control" placeholder="Rechercher..." v-model="filter.search">
                    </div>
                  </div>
                </div>

                <!-- Table des employés -->
                <DataTable 
                  :data="filteredEmployes" 
                  :columns="columns" 
                  :loading="loading"
                >
                  <template #employe="{ item }">
                    <div class="d-flex px-2 py-1">
                      <div>
                        <img :src="item.photo || getAvatarPlaceholder(item.prenom)" class="avatar avatar-sm me-3" alt="avatar">
                      </div>
                      <div class="d-flex flex-column justify-content-center">
                        <h6 class="mb-0 text-sm">{{ item.nomComplet }}</h6>
                        <p class="text-xs text-secondary mb-0">{{ item.email }}</p>
                      </div>
                    </div>
                  </template>
                  
                  <template #role="{ item }">
                    <span class="badge" :class="item.role === 'admin' ? 'bg-gradient-primary' : 'bg-gradient-secondary'">
                      {{ item.role === 'admin' ? 'Admin' : 'Employé' }}
                    </span>
                  </template>
                  
                  <template #telephone="{ item }">
                    <span class="text-xs">{{ item.telephone || 'N/A' }}</span>
                  </template>
                  
                  <template #dateCreation="{ item }">
                    <span class="text-xs">{{ formatDate(item.dateCreation) }}</span>
                  </template>
                  
                  <template #statut="{ item }">
                    <span class="badge badge-sm" :class="item.statut ? 'bg-gradient-success' : 'bg-gradient-danger'">
                      {{ item.statut ? 'Actif' : 'Inactif' }}
                    </span>
                  </template>
                  
                  <template #actions="{ item }">
                    <button class="btn btn-outline-primary btn-sm me-1" @click="editEmploye(item)" title="Modifier">
                      <i class="material-symbols-rounded">edit</i>
                    </button>
                    <button class="btn btn-outline-info btn-sm me-1" @click="viewEmploye(item)" title="Voir détails">
                      <i class="material-symbols-rounded">visibility</i>
                    </button>
                    <button 
                      class="btn btn-sm me-1" 
                      :class="item.statut ? 'btn-outline-warning' : 'btn-outline-success'"
                      @click="toggleStatut(item)"
                      :title="item.statut ? 'Désactiver' : 'Activer'"
                    >
                      <i class="material-symbols-rounded">{{ item.statut ? 'toggle_on' : 'toggle_off' }}</i>
                    </button>
                    <button class="btn btn-outline-danger btn-sm" @click="deleteEmploye(item)" title="Supprimer">
                      <i class="material-symbols-rounded">delete</i>
                    </button>
                  </template>
                </DataTable>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Nouvel Employé -->
    <Modal v-model:show="showNewEmployeModal" title="Nouvel Employé" size="lg">
      <form @submit.prevent="createEmploye">
        <div class="row">
          <div class="col-md-4 mb-3">
            <label class="form-label">Prénom</label>
            <input type="text" class="form-control" v-model="newEmploye.prenom" required>
          </div>
          <div class="col-md-4 mb-3">
            <label class="form-label">Nom</label>
            <input type="text" class="form-control" v-model="newEmploye.nom" required>
          </div>
          <div class="col-md-4 mb-3">
            <label class="form-label">Post-Nom</label>
            <input type="text" class="form-control" v-model="newEmploye.postNom">
          </div>
        </div>
        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control" v-model="newEmploye.email" required>
          </div>
          <div class="col-md-6 mb-3">
            <label class="form-label">Téléphone</label>
            <input type="tel" class="form-control" v-model="newEmploye.telephone">
          </div>
        </div>
        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label">Login</label>
            <input type="text" class="form-control" v-model="newEmploye.login" required>
          </div>
          <div class="col-md-6 mb-3">
            <label class="form-label">Mot de passe</label>
            <input type="password" class="form-control" v-model="newEmploye.motDePasse" required>
          </div>
        </div>
        <div class="row">
          <div class="col-md-6 mb-3">
            <label class="form-label">Rôle</label>
            <select class="form-select" v-model="newEmploye.role" required>
              <option value="employe">Employé</option>
              <option value="admin">Administrateur</option>
            </select>
          </div>
          <div class="col-md-6 mb-3">
            <label class="form-label">Sexe</label>
            <select class="form-select" v-model="newEmploye.sexe" required>
              <option value="M">Masculin</option>
              <option value="F">Féminin</option>
            </select>
          </div>
        </div>
      </form>
      <template #footer>
        <button type="button" class="btn btn-secondary" @click="showNewEmployeModal = false">Annuler</button>
        <button type="submit" class="btn btn-primary" @click="createEmploye">Créer</button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/store/auth'
import DataTable from '@/components/DataTable.vue'
import StatsCard from '@/components/StatsCard.vue'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const authStore = useAuthStore()
const loading = ref(false)
const showNewEmployeModal = ref(false)

const stats = ref({
  total: 8,
  actifs: 6,
  admins: 2,
  inactifs: 2
})

const employes = ref([
  {
    id: 1,
    prenom: 'Paul',
    nom: 'Kalambayi',
    postNom: 'Billy',
    nomComplet: 'Paul Kalambayi Billy',
    email: 'bpk@gmail.com',
    telephone: '0893004260',
    login: 'bpk',
    role: 'admin',
    sexe: 'M',
    statut: true,
    dateCreation: '2024-01-15',
    photo: null
  },
  {
    id: 2,
    prenom: 'Marie',
    nom: 'Mukendi',
    postNom: 'Grace',
    nomComplet: 'Marie Mukendi Grace',
    email: 'marie.m@gmail.com',
    telephone: '0812345678',
    login: 'marie.m',
    role: 'employe',
    sexe: 'F',
    statut: true,
    dateCreation: '2024-02-10',
    photo: null
  }
])

const filter = ref({
  role: '',
  statut: '',
  search: ''
})

const newEmploye = ref({
  prenom: '',
  nom: '',
  postNom: '',
  email: '',
  telephone: '',
  login: '',
  motDePasse: '',
  role: 'employe',
  sexe: 'M'
})

const columns = [
  { key: 'employe', label: 'Employé', class: '' },
  { key: 'role', label: 'Rôle', class: 'text-center' },
  { key: 'telephone', label: 'Téléphone', class: '' },
  { key: 'dateCreation', label: 'Date création', class: 'text-center' },
  { key: 'statut', label: 'Statut', class: 'text-center' },
  { key: 'actions', label: 'Actions', class: 'text-center' }
]

const filteredEmployes = computed(() => {
  return employes.value.filter(employe => {
    if (filter.value.role && employe.role !== filter.value.role) return false
    if (filter.value.statut !== '' && employe.statut.toString() !== filter.value.statut) return false
    if (filter.value.search) {
      const search = filter.value.search.toLowerCase()
      return employe.nomComplet.toLowerCase().includes(search) ||
             employe.email.toLowerCase().includes(search) ||
             employe.login.toLowerCase().includes(search)
    }
    return true
  })
})

function getAvatarPlaceholder(prenom) {
  const initial = prenom?.charAt(0) || 'U'
  return `https://via.placeholder.com/40x40/17a2b8/ffffff?text=${initial}`
}

function formatDate(date) {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('fr-FR')
}

function editEmploye(employe) {
  console.log('Modifier employé:', employe)
  Swal.fire('Info', 'Fonctionnalité en cours de développement', 'info')
}

function viewEmploye(employe) {
  Swal.fire({
    title: employe.nomComplet,
    html: `
      <div class="text-start">
        <p><strong>Email:</strong> ${employe.email}</p>
        <p><strong>Téléphone:</strong> ${employe.telephone || 'N/A'}</p>
        <p><strong>Login:</strong> ${employe.login}</p>
        <p><strong>Rôle:</strong> ${employe.role === 'admin' ? 'Administrateur' : 'Employé'}</p>
        <p><strong>Statut:</strong> ${employe.statut ? 'Actif' : 'Inactif'}</p>
        <p><strong>Date création:</strong> ${formatDate(employe.dateCreation)}</p>
      </div>
    `,
    icon: 'info'
  })
}

function toggleStatut(employe) {
  const action = employe.statut ? 'désactiver' : 'activer'
  Swal.fire({
    title: `${action.charAt(0).toUpperCase() + action.slice(1)} l'employé ?`,
    text: `Voulez-vous vraiment ${action} ${employe.nomComplet} ?`,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: `Oui, ${action}`,
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      employe.statut = !employe.statut
      Swal.fire('Succès', `Employé ${action === 'activer' ? 'activé' : 'désactivé'} avec succès`, 'success')
    }
  })
}

function deleteEmploye(employe) {
  Swal.fire({
    title: 'Supprimer l\'employé ?',
    text: `Voulez-vous vraiment supprimer ${employe.nomComplet} ? Cette action est irréversible.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      employes.value = employes.value.filter(e => e.id !== employe.id)
      Swal.fire('Supprimé !', 'L\'employé a été supprimé.', 'success')
    }
  })
}

function createEmploye() {
  const employe = {
    id: Date.now(),
    ...newEmploye.value,
    nomComplet: `${newEmploye.value.prenom} ${newEmploye.value.nom} ${newEmploye.value.postNom}`.trim(),
    statut: true,
    dateCreation: new Date().toISOString(),
    photo: null
  }
  
  employes.value.push(employe)
  showNewEmployeModal.value = false
  
  // Reset form
  newEmploye.value = {
    prenom: '',
    nom: '',
    postNom: '',
    email: '',
    telephone: '',
    login: '',
    motDePasse: '',
    role: 'employe',
    sexe: 'M'
  }
  
  Swal.fire('Succès', 'Employé créé avec succès', 'success')
}

onMounted(() => {
  console.log('👥 Gestion des employés chargée')
})
</script>

<style scoped>
.societe-employes {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}
</style>

