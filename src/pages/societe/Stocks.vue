<template>
  <div class="societe-stocks">
    <div class="container-fluid py-4">
      
      <!-- Statistiques rapides -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Total Stocks"
            :value="stocksStore.totalStocks"
            icon="inventory"
            color="primary"
            :show-footer="true"
            :trend="{ value: 8, positive: true }"
            description="Total des stocks"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Valeur Stock"
            :value="formatMontant(stocksStore.totalValeurStock)"
            icon="account_balance_wallet"
            color="success"
            :show-footer="true"
            :trend="{ value: 12, positive: true }"
            description="Valeur totale du stock"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="En Alerte"
            :value="stocksStore.stocksEnAlerte.length"
            icon="warning"
            color="warning"
            :show-footer="true"
            :trend="{ value: 3, positive: false }"
            description="Stocks en alerte"
          />
        </div>
        <div class="col-xl-3 col-sm-6">
          <StatsCard 
            label="En Rupture"
            :value="stocksStore.stocksEnRupture.length"
            icon="error"
            color="danger"
            :show-footer="true"
            :trend="{ value: 1, positive: false }"
            description="Stocks en rupture"
          />
        </div>
      </div>

      <!-- Table des stocks -->
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">inventory</i>
                    Gestion des Stocks
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadStocks">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Actualiser
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewStockModal">
                      <i class="material-symbols-rounded me-1">add</i>
                      Nouveau Stock
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              
              <!-- Filtres -->
              <div class="row px-3 mb-3">
                <div class="col-md-3">
                  <div class="input-group input-group-outline">
                    <label class="form-label">Rechercher...</label>
                    <input 
                      type="text" 
                      class="form-control" 
                      v-model="searchQuery"
                      @input="filterStocks"
                    >
                  </div>
                </div>
                <div class="col-md-3">
                  <select class="form-select" v-model="statusFilter" @change="filterStocks">
                    <option value="">Tous les statuts</option>
                    <option value="actif">Actif</option>
                    <option value="inactif">Inactif</option>
                    <option value="alerte">En alerte</option>
                    <option value="rupture">En rupture</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <select class="form-select" v-model="siteFilter" @change="filterStocks">
                    <option value="">Tous les sites</option>
                    <option value="1">Site 1</option>
                    <option value="2">Site 2</option>
                    <option value="3">Site 3</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <button class="btn btn-outline-secondary btn-sm" @click="clearFilters">
                    <i class="material-symbols-rounded me-1">clear</i>
                    Effacer
                  </button>
                </div>
              </div>

              <!-- Table -->
              <div class="table-responsive p-0">
                <table class="table align-items-center mb-0">
                  <thead>
                    <tr>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Article</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Site</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Quantité</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Prix Achat</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Prix Vente</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Statut</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="stocksStore.isLoading">
                      <td colspan="7" class="text-center py-4">
                        <div class="d-flex align-items-center justify-content-center">
                          <div class="spinner-border text-primary me-2" role="status">
                            <span class="visually-hidden">Chargement...</span>
                          </div>
                          Chargement des stocks...
                        </div>
                      </td>
                    </tr>
                    <tr v-else-if="filteredStocks.length === 0">
                      <td colspan="7" class="text-center py-4">
                        <div class="text-muted">
                          <i class="material-symbols-rounded me-2">inventory_2</i>
                          Aucun stock trouvé
                        </div>
                      </td>
                    </tr>
                    <tr v-else v-for="stock in filteredStocks" :key="stock.id">
                      <td>
                        <div class="d-flex px-2 py-1">
                          <div class="d-flex flex-column justify-content-center">
                            <h6 class="mb-0 text-sm">{{ getNomArticle(stock.idArticle) }}</h6>
                            <p class="text-xs text-secondary mb-0">ID Article: {{ stock.idArticle }} | ID Stock: {{ stock.idStock }}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="d-flex flex-column justify-content-center">
                          <h6 class="mb-0 text-sm">{{ getNomSite(stock.idSite) }}</h6>
                          <p class="text-xs text-secondary mb-0">ID: {{ stock.idSite }}</p>
                        </div>
                      </td>
                      <td>
                        <div class="d-flex flex-column justify-content-center">
                          <h6 class="mb-0 text-sm" :class="getQuantityClass(stock.quantiteStock, stock.seuilAlerte)">
                            {{ stock.quantiteStock }}
                          </h6>
                          <p class="text-xs text-secondary mb-0">Seuil: {{ stock.seuilAlerte }}</p>
                        </div>
                      </td>
                      <td>
                        <div class="d-flex flex-column justify-content-center">
                          <h6 class="mb-0 text-sm">{{ formatMontant(stock.prixAchat) }}</h6>
                        </div>
                      </td>
                      <td>
                        <div class="d-flex flex-column justify-content-center">
                          <h6 class="mb-0 text-sm">{{ formatMontant(stock.prixVentHT) }}</h6>
                        </div>
                      </td>
                      <td>
                        <span 
                          class="badge badge-sm"
                          :class="getStatusBadgeClass(stock)"
                        >
                          {{ getStatusText(stock) }}
                        </span>
                      </td>
                      <td class="align-middle">
                        <div class="btn-group" role="group">
                          <button 
                            class="btn btn-outline-primary btn-sm"
                            @click="viewStock(stock)"
                            title="Voir les détails"
                          >
                            <i class="material-symbols-rounded">visibility</i>
                          </button>
                          <button 
                            class="btn btn-outline-info btn-sm"
                            @click="editStock(stock)"
                            title="Modifier"
                          >
                            <i class="material-symbols-rounded">edit</i>
                          </button>
                          <button 
                            class="btn btn-outline-success btn-sm"
                            @click="openQuantityModal(stock, 'ajout')"
                            title="Ajouter du stock"
                          >
                            <i class="material-symbols-rounded">add</i>
                          </button>
                          <button 
                            class="btn btn-outline-warning btn-sm"
                            @click="openQuantityModal(stock, 'retrait')"
                            title="Retirer du stock"
                          >
                            <i class="material-symbols-rounded">remove</i>
                          </button>
                          <button 
                            class="btn btn-outline-danger btn-sm"
                            @click="deleteStock(stock)"
                            title="Supprimer"
                          >
                            <i class="material-symbols-rounded">delete</i>
                          </button>
                        </div>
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

    <!-- Modal Nouveau Stock - Design Moderne -->
    <Modal v-model:show="showStockModal" size="lg">
      <template #default>
        <!-- En-tête personnalisé -->
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditing ? 'edit' : 'inventory_2' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditing ? 'Modifier le Stock' : 'Nouveau Stock' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditing ? 'Mise à jour des informations' : 'Ajoutez un nouveau stock' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="saveStock" class="modern-form">
          <!-- Section 1: Informations Principales -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-info">inventory</i>
              <span>Informations Principales</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Article <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="stockForm.idArticle" placeholder="ID de l'article" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Site <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="stockForm.idSite" placeholder="ID du site" required>
              </div>
            </div>
          </div>

          <!-- Section 2: Quantités -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-warning">scale</i>
              <span>Gestion des Quantités</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Quantité en stock <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="stockForm.quantiteStock" step="0.01" placeholder="0" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Seuil d'alerte <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="stockForm.seuilAlerte" step="0.01" placeholder="10" required>
                <small class="text-muted d-block mt-1">
                  <i class="material-symbols-rounded" style="font-size: 14px; vertical-align: middle;">info</i>
                  Alerte si quantité inférieure à ce seuil
                </small>
              </div>
            </div>
          </div>

          <!-- Section 3: Prix -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-success">attach_money</i>
              <span>Tarification</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Prix d'achat <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="stockForm.prixAchat" step="0.01" placeholder="0.00" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Prix de vente HT <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="stockForm.prixVentHT" step="0.01" placeholder="0.00" required>
              </div>
              
              <div class="col-md-12" v-if="stockForm.prixAchat && stockForm.prixVentHT">
                <div class="alert alert-info d-flex align-items-center">
                  <i class="material-symbols-rounded me-2">trending_up</i>
                  <div>
                    <small><strong>Marge bénéficiaire :</strong> {{ calculateMarge }} FC ({{ calculatePourcentageMarge }}%)</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Section 4: Statut -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-primary">toggle_on</i>
              <span>Configuration</span>
            </div>
            
            <div class="form-check form-switch ps-0">
              <input class="form-check-input ms-0" type="checkbox" v-model="stockForm.statut" id="statutStockSwitch">
              <label class="form-check-label ms-3 text-dark font-weight-bold" for="statutStockSwitch">
                <i class="material-symbols-rounded me-1 align-middle" :class="stockForm.statut ? 'text-success' : 'text-secondary'">
                  {{ stockForm.statut ? 'check_circle' : 'cancel' }}
                </i>
                Stock {{ stockForm.statut ? 'Actif' : 'Inactif' }}
              </label>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closeStockModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-info btn-md" @click="saveStock" :disabled="stocksStore.isLoading">
          <span v-if="stocksStore.isLoading" class="spinner-border spinner-border-sm me-2"></span>
          <i class="material-symbols-rounded me-1">{{ isEditing ? 'save' : 'add' }}</i>
          {{ isEditing ? 'Mettre à jour' : 'Créer le Stock' }}
        </button>
      </template>
    </Modal>

    <!-- Modal Détails Stock -->
    <div class="modal fade" id="detailsModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="material-symbols-rounded me-2">info</i>
              Détails du Stock
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedStock">
            <div class="row">
              <div class="col-md-6">
                <h6 class="text-primary">Informations de Base</h6>
                <p><strong>ID Stock:</strong> {{ selectedStock.idStock }}</p>
                <p><strong>Article:</strong> {{ getNomArticle(selectedStock.idArticle) }} (ID: {{ selectedStock.idArticle }})</p>
                <p><strong>Site:</strong> {{ getNomSite(selectedStock.idSite) }} (ID: {{ selectedStock.idSite }})</p>
                <p><strong>Statut:</strong> 
                  <span class="badge" :class="getStatusBadgeClass(selectedStock)">
                    {{ getStatusText(selectedStock) }}
                  </span>
                </p>
              </div>
              <div class="col-md-6">
                <h6 class="text-primary">Quantités</h6>
                <p><strong>Quantité en Stock:</strong> 
                  <span :class="getQuantityClass(selectedStock.quantiteStock, selectedStock.seuilAlerte)">
                    {{ selectedStock.quantiteStock }}
                  </span>
                </p>
                <p><strong>Seuil d'Alerte:</strong> {{ selectedStock.seuilAlerte }}</p>
                <p><strong>Marge:</strong> {{ selectedStock.quantiteStock - selectedStock.seuilAlerte }}</p>
              </div>
              <div class="col-md-6">
                <h6 class="text-primary">Prix</h6>
                <p><strong>Prix d'Achat:</strong> {{ formatMontant(selectedStock.prixAchat) }}</p>
                <p><strong>Prix de Vente HT:</strong> {{ formatMontant(selectedStock.prixVentHT) }}</p>
                <p><strong>Marge Bénéficiaire:</strong> {{ formatMontant(selectedStock.prixVentHT - selectedStock.prixAchat) }}</p>
              </div>
              <div class="col-md-6">
                <h6 class="text-primary">Valeurs</h6>
                <p><strong>Valeur Stock (Achat):</strong> {{ formatMontant(selectedStock.quantiteStock * selectedStock.prixAchat) }}</p>
                <p><strong>Valeur Stock (Vente):</strong> {{ formatMontant(selectedStock.quantiteStock * selectedStock.prixVentHT) }}</p>
                <p><strong>Potentiel Bénéfice:</strong> {{ formatMontant(selectedStock.quantiteStock * (selectedStock.prixVentHT - selectedStock.prixAchat)) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Quantité -->
    <div class="modal fade" id="quantityModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="material-symbols-rounded me-2">{{ quantityOperation === 'ajout' ? 'add' : 'remove' }}</i>
              {{ quantityOperation === 'ajout' ? 'Ajouter du Stock' : 'Retirer du Stock' }}
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Quantité Actuelle</label>
              <input 
                type="number" 
                class="form-control" 
                :value="selectedStock?.quantiteStock"
                readonly
              >
            </div>
            <div class="mb-3">
              <label class="form-label">Quantité à {{ quantityOperation === 'ajout' ? 'Ajouter' : 'Retirer' }}</label>
              <input 
                type="number" 
                class="form-control" 
                v-model="quantityValue"
                step="0.01"
                min="0"
                required
              >
            </div>
            <div class="mb-3">
              <label class="form-label">Nouvelle Quantité</label>
              <input 
                type="number" 
                class="form-control" 
                :value="calculateNewQuantity()"
                readonly
              >
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
            <button 
              type="button" 
              class="btn btn-primary" 
              @click="updateQuantity"
              :disabled="stocksStore.isLoading"
            >
              <span v-if="stocksStore.isLoading" class="spinner-border spinner-border-sm me-2"></span>
              {{ quantityOperation === 'ajout' ? 'Ajouter' : 'Retirer' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useStocksStore } from '@/store/stocks'
import { useArticlesStore } from '@/store/articles'
import { useSocieteStore } from '@/store/societe'
import StatsCard from '@/components/StatsCard.vue'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const stocksStore = useStocksStore()
const showStockModal = ref(false)
const articlesStore = useArticlesStore()
const societeStore = useSocieteStore()

// State
const searchQuery = ref('')
const statusFilter = ref('')
const siteFilter = ref('')
const isEditing = ref(false)
const selectedStock = ref(null)
const quantityOperation = ref('ajout')
const quantityValue = ref(0)

// Formulaire
const stockForm = ref({
  idArticle: '',
  idSite: '',
  quantiteStock: '',
  prixAchat: '',
  prixVentHT: '',
  seuilAlerte: '',
  statut: true
})

// Computed
const filteredStocks = computed(() => {
  let filtered = stocksStore.allStocks

  // Filtre par recherche
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(s => {
      const nomArticle = getNomArticle(s.idArticle).toLowerCase()
      const nomSite = getNomSite(s.idSite).toLowerCase()
      return s.idArticle.toString().includes(query) ||
             s.idSite.toString().includes(query) ||
             s.idStock.toString().includes(query) ||
             nomArticle.includes(query) ||
             nomSite.includes(query)
    })
  }

  // Filtre par statut
  if (statusFilter.value) {
    if (statusFilter.value === 'actif') {
      filtered = filtered.filter(s => s.statut === true)
    } else if (statusFilter.value === 'inactif') {
      filtered = filtered.filter(s => s.statut === false)
    } else if (statusFilter.value === 'alerte') {
      filtered = filtered.filter(s => s.quantiteStock <= s.seuilAlerte && s.statut === true)
    } else if (statusFilter.value === 'rupture') {
      filtered = filtered.filter(s => s.quantiteStock === 0 && s.statut === true)
    }
  }

  // Filtre par site
  if (siteFilter.value) {
    filtered = filtered.filter(s => s.idSite.toString() === siteFilter.value)
  }

  return filtered
})

// Methods
function getNomArticle(idArticle) {
  const article = articlesStore.articles.find(a => a.id === idArticle || a.idArticle === idArticle)
  return article ? article.nom : `Article #${idArticle}`
}

function getNomSite(idSite) {
  // Pour l'instant, on retourne le numéro du site
  // Plus tard, quand le module Sites sera créé, on pourra récupérer le vrai nom
  return `Site #${idSite}`
}

async function loadStocks() {
  try {
    await stocksStore.fetchStocks()
  } catch (error) {
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de charger les stocks',
      icon: 'error'
    })
  }
}

function filterStocks() {
  // Les filtres sont appliqués via computed
}

function clearFilters() {
  searchQuery.value = ''
  statusFilter.value = ''
  siteFilter.value = ''
}

function openNewStockModal() {
  isEditing.value = false
  resetForm()
  showStockModal.value = true
}

function editStock(stock) {
  isEditing.value = true
  stockForm.value = { ...stock }
  showStockModal.value = true
}

function closeStockModal() {
  showStockModal.value = false
  resetForm()
}

// Calculer la marge bénéficiaire
const calculateMarge = computed(() => {
  if (!stockForm.value.prixVentHT || !stockForm.value.prixAchat) return 0
  return (stockForm.value.prixVentHT - stockForm.value.prixAchat).toFixed(2)
})

const calculatePourcentageMarge = computed(() => {
  if (!stockForm.value.prixAchat || stockForm.value.prixAchat === 0) return 0
  return (((stockForm.value.prixVentHT - stockForm.value.prixAchat) / stockForm.value.prixAchat) * 100).toFixed(2)
})

function viewStock(stock) {
  selectedStock.value = stock
  new bootstrap.Modal(document.getElementById('detailsModal')).show()
}

function openQuantityModal(stock, operation) {
  selectedStock.value = stock
  quantityOperation.value = operation
  quantityValue.value = 0
  new bootstrap.Modal(document.getElementById('quantityModal')).show()
}

async function saveStock() {
  try {
    const data = { ...stockForm.value }

    if (isEditing.value) {
      await stocksStore.updateStock(stockForm.value.id, data)
      Swal.fire({
        title: 'Succès',
        text: 'Stock modifié avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      await stocksStore.createStock(data)
      Swal.fire({
        title: 'Succès',
        text: 'Stock créé avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    }

    closeStockModal()
  } catch (error) {
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de sauvegarder le stock',
      icon: 'error'
    })
  }
}

async function updateQuantity() {
  try {
    await stocksStore.updateStockQuantity(
      selectedStock.value.id, 
      quantityValue.value, 
      quantityOperation.value
    )
    
    Swal.fire('Succès', `Quantité ${quantityOperation.value === 'ajout' ? 'ajoutée' : 'retirée'} avec succès`, 'success')
    bootstrap.Modal.getInstance(document.getElementById('quantityModal')).hide()
  } catch (error) {
    Swal.fire('Erreur', 'Impossible de mettre à jour la quantité', 'error')
  }
}

async function deleteStock(stock) {
  const result = await Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: `Supprimer le stock de l'article ${stock.idArticle} ?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  })

  if (result.isConfirmed) {
    try {
      await stocksStore.deleteStock(stock.id)
      Swal.fire('Supprimé', 'Stock supprimé avec succès', 'success')
    } catch (error) {
      Swal.fire('Erreur', 'Impossible de supprimer le stock', 'error')
    }
  }
}

function resetForm() {
  stockForm.value = {
    idArticle: '',
    idSite: '',
    quantiteStock: '',
    prixAchat: '',
    prixVentHT: '',
    seuilAlerte: '',
    statut: true
  }
}

function getStatusText(stock) {
  if (!stock.statut) return 'Inactif'
  if (stock.quantiteStock === 0) return 'En rupture'
  if (stock.quantiteStock <= stock.seuilAlerte) return 'En alerte'
  return 'Actif'
}

function getStatusBadgeClass(stock) {
  if (!stock.statut) return 'badge-secondary'
  if (stock.quantiteStock === 0) return 'badge-danger'
  if (stock.quantiteStock <= stock.seuilAlerte) return 'badge-warning'
  return 'badge-success'
}

function getQuantityClass(quantite, seuil) {
  if (quantite === 0) return 'text-danger fw-bold'
  if (quantite <= seuil) return 'text-warning fw-bold'
  return 'text-success'
}

function calculateNewQuantity() {
  if (!selectedStock.value || !quantityValue.value) return selectedStock.value?.quantiteStock || 0
  
  const current = selectedStock.value.quantiteStock
  const change = parseFloat(quantityValue.value) || 0
  
  if (quantityOperation.value === 'ajout') {
    return current + change
  } else {
    return Math.max(0, current - change)
  }
}

function formatMontant(montant) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(montant)
}

// Lifecycle
onMounted(async () => {
  // Charger les articles et les stocks
  const societeId = societeStore.societe?.id || societeStore.societe?.idSociete
  if (societeId) {
    await articlesStore.fetchArticlesBySociete(societeId)
  }
  await loadStocks()
})
</script>

<style scoped>
.societe-stocks {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
}

.badge-success {
  background-color: #28a745;
  color: #fff;
}

.badge-warning {
  background-color: #ffc107;
  color: #000;
}

.badge-danger {
  background-color: #dc3545;
  color: #fff;
}

.badge-secondary {
  background-color: #6c757d;
  color: #fff;
}

.btn-group .btn {
  margin-right: 2px;
}

.btn-group .btn:last-child {
  margin-right: 0;
}

/* ============================================
   FORMULAIRE MODERNE - DESIGN AMÉLIORÉ
   ============================================ */

.modal-header-custom {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #e9ecef;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
}

.modal-header-custom h4 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #344767;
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
</style>
