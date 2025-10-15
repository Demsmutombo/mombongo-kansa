<template>
  <div class="superadmin-sites">
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">location_on</i>
                    Gestion des Sites
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadSites">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Recharger
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewSiteModal">
                      <i class="material-symbols-rounded me-1">add</i>
                      Nouveau Site
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <!-- Filtres -->
              <div class="px-4 pb-3">
                <div class="row">
                  <div class="col-md-6">
                    <label class="form-label-modern">Filtrer par société</label>
                    <select class="form-control-modern" v-model="selectedSocieteId" @change="loadSitesBySociete">
                      <option value="">Toutes les sociétés</option>
                      <option v-for="societe in societes" :key="societe.id" :value="societe.id">
                        {{ societe.nom || societe.nomSociete }}
                      </option>
                    </select>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label-modern">Rechercher</label>
                    <input type="text" class="form-control-modern" v-model="searchQuery" placeholder="Rechercher un site..." @input="searchSites">
                  </div>
                </div>
              </div>

              <div class="p-4 pt-0">
                <!-- Message si aucun site -->
                <div v-if="sites.length === 0 && !loading" class="alert alert-info text-center">
                  <i class="material-symbols-rounded me-2">info</i>
                  Aucun site trouvé. Cliquez sur "Nouveau Site" pour en créer un.
                </div>
                
                <!-- Table des sites -->
                <DataTable 
                  :data="sites" 
                  :columns="columns" 
                  :loading="loading"
                >
                  <template #site="{ item }">
                    <div class="d-flex px-2 py-1">
                      <div>
                        <div class="icon-shape icon-sm bg-gradient-info shadow text-center border-radius-md d-flex align-items-center justify-content-center me-3">
                          <i class="material-symbols-rounded text-white">location_city</i>
                        </div>
                      </div>
                      <div class="d-flex flex-column justify-content-center">
                        <h6 class="mb-0 text-sm">{{ item.nomSite }}</h6>
                        <p class="text-xs text-secondary mb-0">{{ item.contact }}</p>
                      </div>
                    </div>
                  </template>
                  
                  <template #societe="{ item }">
                    <span class="text-sm">{{ getSocieteNom(item.idSociete) }}</span>
                  </template>
                  
                  <template #adresse="{ item }">
                    <div class="text-xs">
                      <div>{{ item.avenue }} {{ item.numero }}</div>
                      <div class="text-secondary">{{ item.quartier }}, {{ item.commune }}</div>
                      <div class="text-secondary">{{ item.ville }}, {{ item.province }}</div>
                    </div>
                  </template>
                  
                  <template #statut="{ item }">
                    <span class="badge badge-sm" :class="item.statut ? 'bg-gradient-success' : 'bg-gradient-secondary'">
                      {{ item.statut ? 'Actif' : 'Inactif' }}
                    </span>
                  </template>
                  
                  <template #actions="{ item }">
                    <button class="btn btn-outline-primary btn-sm me-1" @click="editSite(item)" title="Modifier">
                      <i class="material-symbols-rounded">edit</i>
                    </button>
                    <button class="btn btn-outline-danger btn-sm" @click="deleteSite(item)" title="Supprimer">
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

    <!-- Modal Nouveau Site / Modifier Site -->
    <Modal v-model:show="showSiteModal" size="lg">
      <template #default>
        <!-- En-tête personnalisé -->
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditMode ? 'edit_location' : 'add_location' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditMode ? 'Modifier le Site' : 'Nouveau Site' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditMode ? 'Mise à jour des informations' : 'Créez un nouveau site' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="saveSite" class="modern-form">
          <!-- Section 1: Informations Principales -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-info">business</i>
              <span>Informations Principales</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Société <span class="text-danger">*</span></label>
                <select 
                  class="form-control-modern" 
                  v-model="formData.idSociete" 
                  :disabled="isEditMode"
                  required
                >
                  <option value="">Sélectionnez une société</option>
                  <option v-for="societe in societes" :key="societe.id" :value="societe.id">
                    {{ societe.nom || societe.nomSociete }}
                  </option>
                </select>
                <small v-if="isEditMode" class="text-warning d-block mt-1">
                  <i class="material-symbols-rounded" style="font-size: 14px; vertical-align: middle;">lock</i>
                  La société ne peut pas être modifiée (liaison unique)
                </small>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Nom du site <span class="text-danger">*</span></label>
                <input type="text" class="form-control-modern" v-model="formData.nomSite" placeholder="Ex: Site Gombe" required>
              </div>
              
              <div class="col-md-12">
                <label class="form-label-modern">Contact <span class="text-danger">*</span></label>
                <input type="tel" class="form-control-modern" v-model="formData.contact" placeholder="+243 XXX XXX XXX" required>
              </div>
            </div>
          </div>

          <!-- Section 2: Adresse -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-success">location_on</i>
              <span>Localisation</span>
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

          <!-- Section 3: Statut -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-primary">toggle_on</i>
              <span>Configuration</span>
            </div>
            
            <div class="form-check form-switch ps-0">
              <input class="form-check-input ms-0" type="checkbox" v-model="formData.statut" id="statutSiteSwitch">
              <label class="form-check-label ms-3 text-dark font-weight-bold" for="statutSiteSwitch">
                <i class="material-symbols-rounded me-1 align-middle" :class="formData.statut ? 'text-success' : 'text-secondary'">
                  {{ formData.statut ? 'check_circle' : 'cancel' }}
                </i>
                Site {{ formData.statut ? 'Actif' : 'Inactif' }}
              </label>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closeSiteModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-info btn-md" @click="saveSite">
          <i class="material-symbols-rounded me-1">{{ isEditMode ? 'save' : 'add' }}</i>
          {{ isEditMode ? 'Mettre à jour' : 'Créer le Site' }}
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useStats } from '@/composables/useStats'
import sitesApi from '@/api/sites'
import societesApi from '@/api/societes'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const { rafraichirStats } = useStats()

const sites = ref([])
const societes = ref([])
const loading = ref(false)
const showSiteModal = ref(false)
const isEditMode = ref(false)
const currentSiteId = ref(null)
const selectedSocieteId = ref('')
const searchQuery = ref('')

const columns = [
  { key: 'site', label: 'Site', class: '' },
  { key: 'societe', label: 'Société', class: 'ps-2' },
  { key: 'adresse', label: 'Adresse', class: 'ps-2' },
  { key: 'statut', label: 'Statut', class: 'text-center' },
  { key: 'actions', label: 'Actions', class: 'text-center' }
]

const formData = ref({
  nomSite: '',
  contact: '',
  idSociete: '',
  province: '',
  ville: '',
  commune: '',
  quartier: '',
  avenue: '',
  numero: '',
  statut: true
})

onMounted(async () => {
  console.log('📍 Gestion des sites chargée')
  await loadSocietes()
  
  // Vérifier si on a un paramètre societe dans la query
  const route = useRoute()
  if (route.query.societe) {
    selectedSocieteId.value = route.query.societe
    await loadSitesBySociete()
  } else {
    await loadSites()
  }
})

async function loadSocietes() {
  try {
    const response = await societesApi.getSocietes()
    societes.value = response.data.map(s => ({
      id: s.idSociete,
      nom: s.nomSociete,
      ...s
    }))
    console.log('✅ Sociétés chargées:', societes.value.length)
  } catch (error) {
    console.error('❌ Erreur chargement sociétés:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de charger les sociétés',
      icon: 'error'
    })
  }
}

async function loadSites() {
  loading.value = true
  
  try {
    const response = await sitesApi.getSites()
    sites.value = response.data
    console.log('✅ Sites chargés:', sites.value.length)
  } catch (error) {
    console.error('❌ Erreur chargement sites:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de charger les sites',
      icon: 'error'
    })
  }
  
  loading.value = false
}

async function loadSitesBySociete() {
  if (!selectedSocieteId.value) {
    await loadSites()
    return
  }

  loading.value = true
  
  try {
    const response = await sitesApi.getSitesBySociete(selectedSocieteId.value)
    sites.value = response.data
    console.log('✅ Sites de la société chargés:', sites.value.length)
  } catch (error) {
    console.error('❌ Erreur chargement sites par société:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de charger les sites de cette société',
      icon: 'error'
    })
  }
  
  loading.value = false
}

async function searchSites() {
  if (!searchQuery.value.trim()) {
    await loadSites()
    return
  }

  loading.value = true
  
  try {
    const response = await sitesApi.searchSites(searchQuery.value)
    sites.value = response.data
    console.log('✅ Sites trouvés:', sites.value.length)
  } catch (error) {
    console.error('❌ Erreur recherche sites:', error)
  }
  
  loading.value = false
}

function getSocieteNom(idSociete) {
  const societe = societes.value.find(s => s.id == idSociete)
  return societe ? (societe.nom || societe.nomSociete) : 'N/A'
}

function openNewSiteModal() {
  isEditMode.value = false
  currentSiteId.value = null
  resetFormData()
  showSiteModal.value = true
}

function editSite(site) {
  isEditMode.value = true
  currentSiteId.value = site.idSite
  
  formData.value = {
    nomSite: site.nomSite || '',
    contact: site.contact || '',
    idSociete: site.idSociete || '',
    province: site.province || '',
    ville: site.ville || '',
    commune: site.commune || '',
    quartier: site.quartier || '',
    avenue: site.avenue || '',
    numero: site.numero || '',
    statut: site.statut !== undefined ? site.statut : true
  }
  
  showSiteModal.value = true
}

async function saveSite() {
  try {
    // Valider les champs requis
    const validation = sitesApi.validerDonneesSite(formData.value)
    if (!validation.valide) {
      Swal.fire({
        title: 'Erreur',
        html: validation.erreurs.join('<br>'),
        icon: 'error'
      })
      return
    }

    const siteData = {
      ...formData.value,
      idSociete: parseInt(formData.value.idSociete)
    }

    if (isEditMode.value) {
      // Modifier site existant
      await sitesApi.updateSite(currentSiteId.value, siteData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Site mis à jour avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      // Créer nouveau site
      await sitesApi.createSite(siteData)

      Swal.fire({
        title: 'Succès',
        text: 'Site créé avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
      
      // Rafraîchir les statistiques de la sidebar
      await rafraichirStats()
    }

    closeSiteModal()
    
    // Recharger les sites en respectant le filtre actif
    if (selectedSocieteId.value) {
      await loadSitesBySociete()
    } else {
      await loadSites()
    }
  } catch (error) {
    console.error('Erreur sauvegarde site:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Une erreur est survenue lors de la sauvegarde',
      icon: 'error'
    })
  }
}

function deleteSite(site) {
  Swal.fire({
    title: 'Supprimer le site ?',
    html: `Voulez-vous vraiment supprimer <strong>${site.nomSite}</strong> de <strong>${getSocieteNom(site.idSociete)}</strong> ?<br><br>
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
        await sitesApi.deleteSite(site.idSite)
        
        Swal.fire({
          title: 'Supprimé !',
          text: 'Le site a été supprimé avec succès',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        })
        
        // Rafraîchir les statistiques de la sidebar
        await rafraichirStats()
        
        // Recharger les sites en respectant le filtre actif
        if (selectedSocieteId.value) {
          await loadSitesBySociete()
        } else {
          await loadSites()
        }
      } catch (error) {
        console.error('Erreur suppression site:', error)
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de la suppression',
          icon: 'error'
        })
      }
    }
  })
}

function closeSiteModal() {
  showSiteModal.value = false
  resetFormData()
}

function resetFormData() {
  formData.value = {
    nomSite: '',
    contact: '',
    idSociete: '',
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
.superadmin-sites {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-primary {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-primary {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
}

/* ============================================
   FORMULAIRE MODERNE
   ============================================ */

.modal-header-custom {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e9ecef;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
}

.modal-header-custom h4 {
  font-size: 1.25rem;
  font-weight: 600;
}

.modal-header-custom p {
  font-size: 0.8rem;
}

.icon-shape-lg {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}

.icon-shape-lg i {
  font-size: 1.5rem !important;
}

.bg-gradient-info {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-info {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.3);
}

.icon-shape {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.icon-shape i {
  font-size: 1.2rem !important;
}

.modern-form {
  padding: 0;
}

.form-section {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f1f3f5;
}

.form-section:last-child {
  border-bottom: none;
  padding-bottom: 0.5rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f1f3f5;
}

.section-header i {
  font-size: 1.25rem;
}

.section-header span {
  font-size: 0.85rem;
  font-weight: 600;
  color: #344767;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-label-modern {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #344767;
  margin-bottom: 0.4rem;
  letter-spacing: 0.3px;
}

.form-label-modern .text-danger {
  color: #dc3545;
  margin-left: 2px;
}

.form-control-modern {
  width: 100%;
  border: 1.5px solid #d2d6da;
  border-radius: 8px;
  padding: 0.6rem 0.85rem;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  background-color: #fff;
  color: #495057;
}

.form-control-modern::placeholder {
  color: #adb5bd;
  font-size: 0.8rem;
}

.form-control-modern:hover {
  border-color: #17a2b8;
}

.form-control-modern:focus {
  outline: none;
  border-color: #17a2b8;
  box-shadow: 0 0 0 3px rgba(23, 162, 184, 0.15);
  background-color: #f8f9fa;
}

.form-control-modern:disabled {
  background-color: #f1f3f5;
  cursor: not-allowed;
  opacity: 0.7;
  border-color: #dee2e6;
  color: #6c757d;
}

.form-check-switch .form-check-input {
  width: 3rem;
  height: 1.5rem;
  border-radius: 3rem;
  cursor: pointer;
}

.form-check-switch .form-check-input:checked {
  background-color: #28a745;
  border-color: #28a745;
}

.form-check-label {
  cursor: pointer;
  user-select: none;
}

.btn-md {
  padding: 0.625rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.btn-info {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
  border: none;
  color: white;
  box-shadow: 0 4px 12px rgba(23, 162, 184, 0.3);
}

.btn-info:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(23, 162, 184, 0.4);
}

.btn-outline-secondary {
  border: 2px solid #6c757d;
  color: #6c757d;
  background: transparent;
}

.btn-outline-secondary:hover {
  background: #6c757d;
  color: white;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .modal-header-custom {
    padding: 1.5rem 1rem 1rem 1rem;
  }
  
  .form-section {
    padding: 1rem;
  }
}
</style>

