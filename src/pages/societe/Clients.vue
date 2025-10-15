<template>
  <div class="societe-clients">
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">people</i>
                    Gestion des Clients
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadClients">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Actualiser
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewClientModal">
                      <i class="material-symbols-rounded me-1">add</i>
                      Nouveau Client
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <!-- Indicateur de chargement -->
                <div v-if="loading" class="text-center py-5">
                  <div class="spinner-border text-info" role="status">
                    <span class="visually-hidden">Chargement...</span>
                  </div>
                  <p class="mt-3 text-muted">Chargement des clients...</p>
                </div>

                <!-- Message si aucun client -->
                <div v-else-if="clients.length === 0" class="alert alert-info d-flex align-items-center">
                  <i class="material-symbols-rounded me-2">info</i>
                  <span>Aucun client trouvé. Cliquez sur "Nouveau Client" pour créer votre premier client.</span>
                </div>

                <!-- Table des clients -->
                <div v-else class="table-responsive">
                  <table class="table align-items-center mb-0">
                    <thead>
                      <tr>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Client</th>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 ps-2">Contact</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Adresse</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Statut</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="client in clients" :key="client.id">
                        <td>
                          <div class="d-flex px-2 py-1">
                            <div>
                              <div class="avatar avatar-sm me-3 d-flex align-items-center justify-content-center text-white"
                                   :class="client.genre === 'Homme' || client.genre === 'M' ? 'bg-gradient-info' : client.genre === 'Femme' || client.genre === 'F' ? 'bg-gradient-warning' : 'bg-gradient-secondary'">
                                <i class="material-symbols-rounded">person</i>
                              </div>
                            </div>
                            <div class="d-flex flex-column justify-content-center">
                              <h6 class="mb-0 text-sm">{{ client.nomComplet || 'Nom inconnu' }}</h6>
                              <p class="text-xs text-secondary mb-0">{{ client.genre || 'Non spécifié' }}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <p class="text-xs font-weight-bold mb-0">
                            <i class="material-symbols-rounded me-1" style="font-size: 14px;">call</i>
                            {{ client.telephone || 'N/A' }}
                          </p>
                          <p class="text-xs text-secondary mb-0">
                            <i class="material-symbols-rounded me-1" style="font-size: 14px;">mail</i>
                            {{ client.email || 'N/A' }}
                          </p>
                        </td>
                        <td class="align-middle text-center text-sm">
                          <span class="text-xs">{{ client.ville || 'N/A' }}</span>
                        </td>
                        <td class="align-middle text-center">
                          <span class="badge badge-sm" :class="client.statut ? 'bg-gradient-success' : 'bg-gradient-secondary'">
                            {{ client.statut ? 'Actif' : 'Inactif' }}
                          </span>
                        </td>
                        <td class="align-middle text-center">
                          <button class="btn btn-outline-info btn-sm me-1" @click="viewClient(client)" title="Voir détails">
                            <i class="material-symbols-rounded">visibility</i>
                          </button>
                          <button class="btn btn-outline-primary btn-sm me-1" @click="editClient(client)">
                            <i class="material-symbols-rounded">edit</i>
                          </button>
                          <button class="btn btn-outline-danger btn-sm" @click="deleteClient(client)">
                            <i class="material-symbols-rounded">delete</i>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Client -->
    <Modal v-model:show="showClientModal" size="xl">
      <template #default>
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditMode ? 'edit' : 'person_add' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditMode ? 'Modifier le client' : 'Nouveau Client' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditMode ? 'Mise à jour des informations' : 'Enregistrer un nouveau client' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="saveClient" class="modern-form">
          <!-- Section 1: Identité -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-info">badge</i>
              <span>Identité</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-4">
                <label class="form-label-modern">Nom <span class="text-danger">*</span></label>
                <input type="text" class="form-control-modern" v-model="formData.nom" placeholder="Dupont" required>
              </div>
              
              <div class="col-md-4">
                <label class="form-label-modern">Prénom</label>
                <input type="text" class="form-control-modern" v-model="formData.prenom" placeholder="Jean">
              </div>
              
              <div class="col-md-4">
                <label class="form-label-modern">Genre</label>
                <select class="form-control-modern" v-model="formData.genre">
                  <option value="Non spécifié">Non spécifié</option>
                  <option value="Homme">Homme</option>
                  <option value="Femme">Femme</option>
                </select>
              </div>
              
              <!-- Champ pieceIdentite désactivé - L'API attend un fichier Byte[] -->
              <!-- <div class="col-md-12">
                <label class="form-label-modern">Pièce d'identité</label>
                <input type="text" class="form-control-modern" v-model="formData.pieceIdentite" placeholder="Numéro CNI, Passeport...">
              </div> -->
            </div>
          </div>

          <!-- Section 2: Contact -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-success">contact_phone</i>
              <span>Coordonnées</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Téléphone</label>
                <input type="tel" class="form-control-modern" v-model="formData.telephone" placeholder="+243 XXX XXX XXX">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Email</label>
                <input type="email" class="form-control-modern" v-model="formData.email" placeholder="client@email.com">
              </div>
            </div>
          </div>

          <!-- Section 3: Adresse -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-warning">location_on</i>
              <span>Adresse</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Province</label>
                <input type="text" class="form-control-modern" v-model="formData.province" placeholder="Kinshasa">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Ville</label>
                <input type="text" class="form-control-modern" v-model="formData.ville" placeholder="Kinshasa">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Commune</label>
                <input type="text" class="form-control-modern" v-model="formData.commune" placeholder="Gombe">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Quartier</label>
                <input type="text" class="form-control-modern" v-model="formData.quartier" placeholder="Socimat">
              </div>
              
              <div class="col-md-8">
                <label class="form-label-modern">Avenue</label>
                <input type="text" class="form-control-modern" v-model="formData.avenue" placeholder="Sergent Moke">
              </div>
              
              <div class="col-md-4">
                <label class="form-label-modern">Numéro</label>
                <input type="text" class="form-control-modern" v-model="formData.numero" placeholder="4">
              </div>
            </div>
          </div>

          <!-- Section 4: Statut -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-primary">toggle_on</i>
              <span>Statut</span>
            </div>
            
            <div class="form-check form-switch">
              <input class="form-check-input" type="checkbox" v-model="formData.statut" id="statutClientSwitch">
              <label class="form-check-label" for="statutClientSwitch">
                <i class="material-symbols-rounded me-1 align-middle" :class="formData.statut ? 'text-success' : 'text-secondary'">
                  {{ formData.statut ? 'check_circle' : 'cancel' }}
                </i>
                Client {{ formData.statut ? 'Actif' : 'Inactif' }}
              </label>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closeClientModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-info btn-md" @click="saveClient">
          <i class="material-symbols-rounded me-1">{{ isEditMode ? 'save' : 'add' }}</i>
          {{ isEditMode ? 'Mettre à jour' : 'Créer le client' }}
        </button>
      </template>
    </Modal>

    <!-- Modal Détails Client -->
    <Modal v-model:show="showDetailsModal" size="lg">
      <template #default>
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-success shadow-success text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">account_circle</i>
            </div>
            <div>
              <h4 class="mb-0">Détails du client</h4>
              <p class="text-sm text-muted mb-0">{{ selectedClient?.nomComplet }}</p>
            </div>
          </div>
        </div>

        <div v-if="selectedClient" class="p-4">
          <div class="row">
            <div class="col-md-6 mb-3">
              <strong>Nom complet :</strong><br>
              {{ selectedClient.nomComplet }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Genre :</strong><br>
              {{ selectedClient.genre }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Téléphone :</strong><br>
              {{ selectedClient.telephone || 'Non renseigné' }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Email :</strong><br>
              {{ selectedClient.email || 'Non renseigné' }}
            </div>
            <div class="col-md-12 mb-3">
              <strong>Pièce d'identité :</strong><br>
              {{ selectedClient.pieceIdentite || 'Non renseigné' }}
            </div>
            <div class="col-md-12 mb-3">
              <strong>Adresse complète :</strong><br>
              {{ selectedClient.adresse }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Date de création :</strong><br>
              {{ new Date(selectedClient.dateCreation).toLocaleString('fr-FR') }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Statut :</strong><br>
              <span class="badge" :class="selectedClient.statut ? 'bg-success' : 'bg-secondary'">
                {{ selectedClient.statut ? 'Actif' : 'Inactif' }}
              </span>
            </div>
          </div>
        </div>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="showDetailsModal = false">
          <i class="material-symbols-rounded me-1">close</i>
          Fermer
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useClientsStore } from '@/store/clients'
import { useAuthStore } from '@/store/auth'
import { useSocieteStore } from '@/store/societe'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const route = useRoute()
const clientsStore = useClientsStore()
const authStore = useAuthStore()
const societeStore = useSocieteStore()

const clients = computed(() => clientsStore.allClients)
const loading = computed(() => clientsStore.isLoading)
const showClientModal = ref(false)
const showDetailsModal = ref(false)
const isEditMode = ref(false)
const currentClientId = ref(null)
const selectedClient = ref(null)

const formData = ref({
  nom: '',
  prenom: '',
  genre: 'Non spécifié',
  email: '',
  telephone: '',
  pieceIdentite: '',
  province: '',
  ville: '',
  commune: '',
  quartier: '',
  avenue: '',
  numero: '',
  statut: true
})

onMounted(async () => {
  console.log('👥 Gestion des clients chargée')
  await loadClients()
})

async function loadClients() {
  try {
    // Récupérer l'ID de la société CONSULTÉE (pas celle de l'utilisateur)
    const societeId = route.params.id || societeStore.societe?.id || authStore.user?.idSite
    
    console.log('🔄 Chargement des clients...')
    console.log('🔒 Société consultée:', societeId)
    
    await clientsStore.fetchClients()
    
    // FILTRAGE SÉCURISÉ : Ne garder QUE les clients de la société consultée
    const clientsFiltres = clientsStore.allClients.filter(c => 
      c.idSite == societeId || c.idSite === societeId
    )
    
    console.log('🔒 Total clients dans l\'API:', clientsStore.allClients.length)
    console.log('🔒 Clients de la société', societeId, ':', clientsFiltres.length)
    
    // Mettre à jour le store avec SEULEMENT les clients de cette société
    clientsStore.setClients(clientsFiltres)
    
    if (clients.value.length > 0) {
      console.log('✅ Clients chargés:', clients.value.length)
    }
  } catch (error) {
    console.error('❌ Erreur chargement clients:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Une erreur est survenue lors du chargement des clients',
      icon: 'error'
    })
  }
}

function openNewClientModal() {
  isEditMode.value = false
  currentClientId.value = null
  resetFormData()
  showClientModal.value = true
}

function viewClient(client) {
  selectedClient.value = client
  showDetailsModal.value = true
}

function editClient(client) {
  isEditMode.value = true
  currentClientId.value = client.id
  
  formData.value = {
    nom: client.nom || '',
    prenom: client.prenom || '',
    genre: client.genre || 'Non spécifié',
    email: client.email || '',
    telephone: client.telephone || '',
    pieceIdentite: client.pieceIdentite || '',
    province: client.province || '',
    ville: client.ville || '',
    commune: client.commune || '',
    quartier: client.quartier || '',
    avenue: client.avenue || '',
    numero: client.numero || '',
    statut: client.statut ?? true,
    dateCreation: client.dateCreation
  }
  
  showClientModal.value = true
}

async function saveClient() {
  try {
    if (!formData.value.nom) {
      Swal.fire({
        title: 'Erreur',
        text: 'Le nom du client est obligatoire',
        icon: 'error'
      })
      return
    }

    // Récupérer l'ID de la société
    const societeId = route.params.id || societeStore.societe?.id || authStore.user?.idSite
    
    const clientData = {
      nom: formData.value.nom,
      prenom: formData.value.prenom || '',
      genre: formData.value.genre || 'Non spécifié',
      email: formData.value.email || '',
      telephone: formData.value.telephone || '',
      pieceIdentite: formData.value.pieceIdentite || '',
      idSite: societeId,
      province: formData.value.province || '',
      ville: formData.value.ville || '',
      commune: formData.value.commune || '',
      quartier: formData.value.quartier || '',
      avenue: formData.value.avenue || '',
      numero: formData.value.numero || '',
      statut: formData.value.statut ?? true
    }

    if (isEditMode.value) {
      clientData.dateCreation = formData.value.dateCreation
      await clientsStore.updateClient(currentClientId.value, clientData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Client mis à jour avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      await clientsStore.createClient(clientData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Client créé avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    }

    closeClientModal()
  } catch (error) {
    console.error('Erreur sauvegarde client:', error)
    console.error('📡 Response complète:', error.response)
    
    let errorMessage = 'Une erreur est survenue lors de la sauvegarde'
    
    // Si erreur de validation (400)
    if (error.response?.status === 400 && error.response?.data?.errors) {
      const errors = error.response.data.errors
      const errorList = Object.entries(errors).map(([field, messages]) => 
        `<li><strong>${field}</strong>: ${messages.join(', ')}</li>`
      ).join('')
      
      errorMessage = `<p>Erreurs de validation :</p><ul class="text-start">${errorList}</ul>`
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message
    }
    
    Swal.fire({
      title: 'Erreur de sauvegarde',
      html: errorMessage,
      icon: 'error'
    })
  }
}

function deleteClient(client) {
  Swal.fire({
    title: 'Supprimer le client ?',
    html: `Voulez-vous vraiment supprimer <strong>${client.nomComplet}</strong> ?<br><br>
           <span class="text-danger">Cette action est irréversible.</span>`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await clientsStore.deleteClient(client.id)
        
        Swal.fire({
          title: 'Supprimé !',
          text: 'Le client a été supprimé avec succès',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Erreur suppression client:', error)
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de la suppression',
          icon: 'error'
        })
      }
    }
  })
}

function closeClientModal() {
  showClientModal.value = false
  resetFormData()
}

function resetFormData() {
  formData.value = {
    nom: '',
    prenom: '',
    genre: 'Non spécifié',
    email: '',
    telephone: '',
    pieceIdentite: '',
    province: '',
    ville: '',
    commune: '',
    quartier: '',
    avenue: '',
    numero: '',
    statut: true
  }
}
</script>

<style scoped>
.societe-clients {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-info {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-info {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
}

/* Styles du modal */
.modal-header-custom {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e9ecef;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
}

.modal-header-custom h4 {
  font-size: 1.25rem;
  font-weight: 600;
}

.icon-shape-lg {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}

.modern-form .form-section {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f1f3f5;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f1f3f5;
}

.form-label-modern {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #344767;
  margin-bottom: 0.4rem;
}

.form-control-modern {
  width: 100%;
  border: 1.5px solid #d2d6da;
  border-radius: 8px;
  padding: 0.6rem 0.85rem;
  font-size: 0.875rem;
  transition: all 0.3s ease;
}

.form-control-modern:focus {
  outline: none;
  border-color: #17a2b8;
  box-shadow: 0 0 0 3px rgba(23, 162, 184, 0.15);
}

.btn-md {
  padding: 0.625rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 8px;
}
</style>

