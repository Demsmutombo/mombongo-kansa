<template>
  <div class="societe-articles">
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">inventory_2</i>
                    Gestion des Articles
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadArticles">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Actualiser
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewArticleModal">
                      <i class="material-symbols-rounded me-1">add</i>
                      Nouvel Article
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
                  <p class="mt-3 text-muted">Chargement des articles...</p>
                </div>

                <!-- Message si aucun article -->
                <div v-else-if="articles.length === 0" class="alert alert-info d-flex align-items-center">
                  <i class="material-symbols-rounded me-2">info</i>
                  <span>Aucun article trouvé. Cliquez sur "Nouvel Article" pour créer votre premier article.</span>
                </div>

                <!-- Table des articles -->
                <div v-else class="table-responsive">
                  <table class="table align-items-center mb-0">
                    <thead>
                      <tr>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Article</th>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 ps-2">TVA / Remise</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Type</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Statut</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="article in articles" :key="article.id">
                        <td>
                          <div class="d-flex px-2 py-1">
                            <div>
                              <div class="avatar avatar-sm me-3 bg-gradient-info d-flex align-items-center justify-content-center text-white">
                                <i class="material-symbols-rounded">shopping_bag</i>
                              </div>
                            </div>
                            <div class="d-flex flex-column justify-content-center">
                              <h6 class="mb-0 text-sm">{{ article.libelle }}</h6>
                              <p class="text-xs text-secondary mb-0">Code: {{ article.codeBarreQR || 'N/A' }}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <p class="text-xs font-weight-bold mb-0">TVA: {{ article.tva }}%</p>
                          <p class="text-xs text-secondary mb-0">Remise: {{ article.remise }}%</p>
                        </td>
                        <td class="align-middle text-center text-sm">
                          <span v-if="article.perissable" class="badge badge-sm bg-gradient-warning">Périssable</span>
                          <span v-else class="badge badge-sm bg-gradient-success">Non périssable</span>
                          <br>
                          <span v-if="article.withStock" class="badge badge-sm bg-gradient-info mt-1">Avec stock</span>
                          <span v-else class="badge badge-sm bg-gradient-secondary mt-1">Sans stock</span>
                        </td>
                        <td class="align-middle text-center">
                          <span class="badge badge-sm" :class="article.statut ? 'bg-gradient-success' : 'bg-gradient-secondary'">
                            {{ article.statut ? 'Actif' : 'Inactif' }}
                          </span>
                        </td>
                        <td class="align-middle text-center">
                          <button class="btn btn-outline-primary btn-sm me-1" @click="editArticle(article)">
                            <i class="material-symbols-rounded">edit</i>
                          </button>
                          <button class="btn btn-outline-danger btn-sm" @click="deleteArticle(article)">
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

    <!-- Modal Article -->
    <Modal v-model:show="showArticleModal" size="lg">
      <template #default>
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditMode ? 'edit' : 'add_shopping_cart' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditMode ? 'Modifier l\'article' : 'Nouvel Article' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditMode ? 'Mise à jour des informations' : 'Créer un nouvel article' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="saveArticle" class="modern-form">
          <!-- Section 1: Informations de base -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-info">info</i>
              <span>Informations de base</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-8">
                <label class="form-label-modern">Libellé <span class="text-danger">*</span></label>
                <input type="text" class="form-control-modern" v-model="formData.libelle" placeholder="Ex: Filet de capitaine grillé" required>
              </div>
              
              <div class="col-md-4">
                <label class="form-label-modern">Code Barre/QR</label>
                <input type="text" class="form-control-modern" v-model="formData.codeBarreQR" placeholder="LEJ001">
              </div>
            </div>
          </div>

          <!-- Section 2: Prix et taxes -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-warning">payments</i>
              <span>Prix et taxes</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">TVA (%)</label>
                <input type="number" step="0.01" class="form-control-modern" v-model.number="formData.tva" placeholder="16">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Remise (%)</label>
                <input type="number" step="0.01" class="form-control-modern" v-model.number="formData.remise" placeholder="0">
              </div>
            </div>
          </div>

          <!-- Section 3: Configuration -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-success">settings</i>
              <span>Configuration</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-4">
                <div class="form-check form-switch">
                  <input class="form-check-input" type="checkbox" v-model="formData.perissable" id="perissableSwitch">
                  <label class="form-check-label" for="perissableSwitch">
                    <i class="material-symbols-rounded me-1 align-middle" :class="formData.perissable ? 'text-warning' : 'text-secondary'">
                      {{ formData.perissable ? 'schedule' : 'check_circle' }}
                    </i>
                    Périssable
                  </label>
                </div>
              </div>
              
              <div class="col-md-4">
                <div class="form-check form-switch">
                  <input class="form-check-input" type="checkbox" v-model="formData.withStock" id="stockSwitch">
                  <label class="form-check-label" for="stockSwitch">
                    <i class="material-symbols-rounded me-1 align-middle" :class="formData.withStock ? 'text-info' : 'text-secondary'">
                      {{ formData.withStock ? 'inventory' : 'close' }}
                    </i>
                    Avec stock
                  </label>
                </div>
              </div>
              
              <div class="col-md-4">
                <div class="form-check form-switch">
                  <input class="form-check-input" type="checkbox" v-model="formData.statut" id="statutSwitch">
                  <label class="form-check-label" for="statutSwitch">
                    <i class="material-symbols-rounded me-1 align-middle" :class="formData.statut ? 'text-success' : 'text-secondary'">
                      {{ formData.statut ? 'check_circle' : 'cancel' }}
                    </i>
                    Actif
                  </label>
                </div>
              </div>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closeArticleModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-info btn-md" @click="saveArticle">
          <i class="material-symbols-rounded me-1">{{ isEditMode ? 'save' : 'add' }}</i>
          {{ isEditMode ? 'Mettre à jour' : 'Créer l\'article' }}
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useArticlesStore } from '@/store/articles'
import { useAuthStore } from '@/store/auth'
import { useSocieteStore } from '@/store/societe'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'
import { getSocieteId } from '@/utils/societeHelper'

const route = useRoute()
const articlesStore = useArticlesStore()
const authStore = useAuthStore()
const societeStore = useSocieteStore()

const articles = computed(() => articlesStore.allArticles)
const loading = computed(() => articlesStore.isLoading)
const showArticleModal = ref(false)
const isEditMode = ref(false)
const currentArticleId = ref(null)

const formData = ref({
  libelle: '',
  tva: 0,
  codeBarreQR: '',
  perissable: false,
  remise: 0,
  withStock: true,
  statut: true
})

onMounted(async () => {
  console.log('📦 Gestion des articles chargée')
  await loadArticles()
})

async function loadArticles() {
  try {
    console.log('🔍 Tentative chargement articles...')
    console.log('📍 URL complète:', window.location.href)
    console.log('📍 Route path:', route.path)
    console.log('📍 Route params:', route.params)
    
    // Utiliser la fonction helper pour récupérer l'ID société
    let societeId = getSocieteId(route, societeStore, authStore)
    
    if (!societeId) {
      console.error('❌ Aucune société identifiée')
      console.error('🔍 Debug - route.params:', route.params)
      console.error('🔍 Debug - societeStore.societe:', societeStore.societe)
      console.error('🔍 Debug - authStore.user:', authStore.user)
      
      Swal.fire({
        title: 'Erreur',
        text: 'Impossible de charger les articles : société non identifiée',
        icon: 'error'
      })
      return
    }
    
    console.log('🔄 Chargement articles pour société:', societeId)
    console.log('🔒 SÉCURITÉ : Chargement UNIQUEMENT des articles de la société', societeId)
    
    await articlesStore.fetchArticlesBySociete(societeId)
    
    console.log('📊 Articles dans le store:', articlesStore.allArticles.length)
    console.log('🔒 Tous les articles appartiennent à la société', societeId)
    
    if (articles.value.length > 0) {
      console.log('✅ Articles chargés:', articles.value.length)
    } else {
      console.log('ℹ️ Aucun article trouvé pour cette société')
    }
  } catch (error) {
    console.error('❌ Erreur chargement articles:', error)
    console.error('📡 Détails erreur:', error.response?.data)
    console.error('📡 Status:', error.response?.status)
    console.error('📡 Message:', error.message)
    
    Swal.fire({
      title: 'Erreur',
      text: error.response?.data?.message || error.message || 'Une erreur est survenue lors du chargement des articles',
      icon: 'error'
    })
  }
}

function openNewArticleModal() {
  isEditMode.value = false
  currentArticleId.value = null
  resetFormData()
  showArticleModal.value = true
}

function editArticle(article) {
  isEditMode.value = true
  currentArticleId.value = article.id
  
  formData.value = {
    libelle: article.libelle || '',
    tva: article.tva || 0,
    codeBarreQR: article.codeBarreQR || '',
    perissable: article.perissable ?? false,
    remise: article.remise || 0,
    withStock: article.withStock ?? true,
    statut: article.statut ?? true,
    dateCreation: article.dateCreation
  }
  
  showArticleModal.value = true
}

async function saveArticle() {
  try {
    if (!formData.value.libelle) {
      Swal.fire({
        title: 'Erreur',
        text: 'Le libellé de l\'article est obligatoire',
        icon: 'error'
      })
      return
    }

    // Récupérer l'ID de la société - Prendre la première valeur NON-undefined
    const societeId = route.params.id || societeStore.societe?.id || authStore.user?.idSite
    
    console.log('💾 Création article pour société:', societeId)
    
    const articleData = {
      libelle: formData.value.libelle,
      tva: formData.value.tva || 0,
      codeBarreQR: formData.value.codeBarreQR || '',
      idSociete: societeId,
      perissable: formData.value.perissable ?? false,
      remise: formData.value.remise || 0,
      withStock: formData.value.withStock ?? true,
      statut: formData.value.statut ?? true
    }

    if (isEditMode.value) {
      articleData.dateCreation = formData.value.dateCreation
      await articlesStore.updateArticle(currentArticleId.value, articleData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Article mis à jour avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      await articlesStore.createArticle(articleData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Article créé avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    }

    closeArticleModal()
  } catch (error) {
    console.error('Erreur sauvegarde article:', error)
    Swal.fire({
      title: 'Erreur',
      text: error.response?.data?.message || 'Une erreur est survenue lors de la sauvegarde',
      icon: 'error'
    })
  }
}

function deleteArticle(article) {
  Swal.fire({
    title: 'Supprimer l\'article ?',
    html: `Voulez-vous vraiment supprimer <strong>${article.libelle}</strong> ?<br><br>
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
        await articlesStore.deleteArticle(article.id)
        
        Swal.fire({
          title: 'Supprimé !',
          text: 'L\'article a été supprimé avec succès',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Erreur suppression article:', error)
        
        let errorMessage = 'Une erreur est survenue lors de la suppression'
        
        // Si erreur 500, c'est probablement une contrainte de clé étrangère
        if (error.response?.status === 500) {
          errorMessage = 'Impossible de supprimer cet article. Il est peut-être utilisé dans des commandes, stocks ou réservations existantes.'
        }
        
        Swal.fire({
          title: 'Erreur de suppression',
          html: `<p>${errorMessage}</p>
                 <br>
                 <small class="text-muted">Code erreur : ${error.response?.status || 'Inconnu'}</small>`,
          icon: 'error'
        })
      }
    }
  })
}

function closeArticleModal() {
  showArticleModal.value = false
  resetFormData()
}

function resetFormData() {
  formData.value = {
    libelle: '',
    tva: 0,
    codeBarreQR: '',
    perissable: false,
    remise: 0,
    withStock: true,
    statut: true
  }
}
</script>

<style scoped>
.societe-articles {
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

/* Styles du modal (repris de Societes.vue) */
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

