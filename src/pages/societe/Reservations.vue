<template>
  <div class="societe-reservations">
    <div class="container-fluid py-4">
      
      <!-- Statistiques rapides -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Total Réservations"
            :value="reservationsStore.totalReservations"
            icon="event_available"
            color="primary"
            :show-footer="true"
            :trend="{ value: 12, positive: true }"
            description="Total des réservations"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="Montant Total"
            :value="formatMontant(reservationsStore.montantTotalReservations)"
            icon="account_balance_wallet"
            color="success"
            :show-footer="true"
            :trend="{ value: 8, positive: true }"
            description="Montant total des réservations"
          />
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <StatsCard 
            label="En Cours"
            :value="reservationsStore.reservationsEnCours.length"
            icon="schedule"
            color="info"
            :show-footer="true"
            :trend="{ value: 5, positive: true }"
            description="Réservations en cours"
          />
        </div>
        <div class="col-xl-3 col-sm-6">
          <StatsCard 
            label="Aujourd'hui"
            :value="reservationsStore.reservationsDuJour.length"
            icon="today"
            color="warning"
            :show-footer="true"
            :trend="{ value: 3, positive: true }"
            description="Nouvelles réservations"
          />
        </div>
      </div>

      <!-- Table des réservations -->
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">event_available</i>
                    Gestion des Réservations
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadReservations">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Actualiser
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewReservationModal">
                      <i class="material-symbols-rounded me-1">add</i>
                      Nouvelle Réservation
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
                      @input="filterReservations"
                    >
                  </div>
                </div>
                <div class="col-md-3">
                  <select class="form-select" v-model="statusFilter" @change="filterReservations">
                    <option value="">Tous les statuts</option>
                    <option value="En attente">En attente</option>
                    <option value="Confirmée">Confirmée</option>
                    <option value="Complétée">Complétée</option>
                    <option value="Annulée">Annulée</option>
                  </select>
                </div>
                <div class="col-md-3">
                  <select class="form-select" v-model="dateFilter" @change="filterReservations">
                    <option value="">Toutes les dates</option>
                    <option value="today">Aujourd'hui</option>
                    <option value="week">Cette semaine</option>
                    <option value="month">Ce mois</option>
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
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Client</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Article</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Période</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Montant</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Statut</th>
                      <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-if="reservationsStore.isLoading">
                      <td colspan="6" class="text-center py-4">
                        <div class="d-flex align-items-center justify-content-center">
                          <div class="spinner-border text-primary me-2" role="status">
                            <span class="visually-hidden">Chargement...</span>
                          </div>
                          Chargement des réservations...
                        </div>
                      </td>
                    </tr>
                    <tr v-else-if="filteredReservations.length === 0">
                      <td colspan="6" class="text-center py-4">
                        <div class="text-muted">
                          <i class="material-symbols-rounded me-2">event_busy</i>
                          Aucune réservation trouvée
                        </div>
                      </td>
                    </tr>
                    <tr v-else v-for="reservation in filteredReservations" :key="reservation.id">
                      <td>
                        <div class="d-flex px-2 py-1">
                          <div class="d-flex flex-column justify-content-center">
                            <h6 class="mb-0 text-sm">{{ reservation.nomClient }}</h6>
                            <p class="text-xs text-secondary mb-0">{{ reservation.telephoneClient }}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="d-flex flex-column justify-content-center">
                          <h6 class="mb-0 text-sm">Article #{{ reservation.idArticle }}</h6>
                          <p class="text-xs text-secondary mb-0">Qté: {{ reservation.quantite }}</p>
                        </div>
                      </td>
                      <td>
                        <div class="d-flex flex-column justify-content-center">
                          <h6 class="mb-0 text-sm">{{ formatDate(reservation.dateDebut) }}</h6>
                          <p class="text-xs text-secondary mb-0">au {{ formatDate(reservation.dateFin) }}</p>
                        </div>
                      </td>
                      <td>
                        <div class="d-flex flex-column justify-content-center">
                          <h6 class="mb-0 text-sm">{{ formatMontant(reservation.montantTotal) }}</h6>
                          <p class="text-xs text-secondary mb-0">Avance: {{ formatMontant(reservation.montantAvance) }}</p>
                        </div>
                      </td>
                      <td>
                        <span 
                          class="badge badge-sm"
                          :class="getStatusBadgeClass(reservation.statut)"
                        >
                          {{ reservation.statut }}
                        </span>
                      </td>
                      <td class="align-middle">
                        <div class="btn-group" role="group">
                          <button 
                            class="btn btn-outline-primary btn-sm"
                            @click="viewReservation(reservation)"
                            title="Voir les détails"
                          >
                            <i class="material-symbols-rounded">visibility</i>
                          </button>
                          <button 
                            class="btn btn-outline-info btn-sm"
                            @click="editReservation(reservation)"
                            title="Modifier"
                          >
                            <i class="material-symbols-rounded">edit</i>
                          </button>
                          <button 
                            class="btn btn-outline-success btn-sm"
                            @click="updateStatus(reservation, 'Confirmée')"
                            v-if="reservation.statut === 'En attente'"
                            title="Confirmer"
                          >
                            <i class="material-symbols-rounded">check</i>
                          </button>
                          <button 
                            class="btn btn-outline-warning btn-sm"
                            @click="updateStatus(reservation, 'Complétée')"
                            v-if="reservation.statut === 'Confirmée'"
                            title="Marquer comme complétée"
                          >
                            <i class="material-symbols-rounded">done_all</i>
                          </button>
                          <button 
                            class="btn btn-outline-danger btn-sm"
                            @click="deleteReservation(reservation)"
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

    <!-- Modal Nouvelle Réservation - Design Moderne -->
    <Modal v-model:show="showReservationModal" size="lg">
      <template #default>
        <!-- En-tête personnalisé -->
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditing ? 'edit_calendar' : 'event_available' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditing ? 'Modifier la Réservation' : 'Nouvelle Réservation' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditing ? 'Mise à jour des informations' : 'Créez une réservation' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="saveReservation" class="modern-form">
          <!-- Section 1: Informations Client -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-info">person</i>
              <span>Informations Client</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Nom du client <span class="text-danger">*</span></label>
                <input type="text" class="form-control-modern" v-model="reservationForm.nomClient" placeholder="Ex: Jean Dupont" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Téléphone <span class="text-danger">*</span></label>
                <input type="tel" class="form-control-modern" v-model="reservationForm.telephoneClient" placeholder="+243 XXX XXX XXX" required>
              </div>
              
              <div class="col-md-12">
                <label class="form-label-modern">Adresse / Email</label>
                <input type="text" class="form-control-modern" v-model="reservationForm.adresseClient" placeholder="contact@email.com">
              </div>
            </div>
          </div>

          <!-- Section 2: Article et Quantité -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-warning">shopping_bag</i>
              <span>Article Réservé</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Article <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="reservationForm.idArticle" placeholder="ID de l'article" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Quantité <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="reservationForm.quantite" step="0.01" placeholder="1" required>
              </div>
            </div>
          </div>

          <!-- Section 3: Période de Réservation -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-success">calendar_month</i>
              <span>Période de Réservation</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Date de début <span class="text-danger">*</span></label>
                <input type="datetime-local" class="form-control-modern" v-model="reservationForm.dateDebut" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Date de fin <span class="text-danger">*</span></label>
                <input type="datetime-local" class="form-control-modern" v-model="reservationForm.dateFin" required>
              </div>
            </div>
          </div>

          <!-- Section 4: Paiement -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-primary">payments</i>
              <span>Paiement</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Prix unitaire <span class="text-danger">*</span></label>
                <input type="number" class="form-control-modern" v-model="reservationForm.prixUnitaire" step="0.01" placeholder="0.00" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Montant total</label>
                <input type="number" class="form-control-modern" :value="calculatedTotal" readonly style="background-color: #f1f3f5;">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Avance versée</label>
                <input type="number" class="form-control-modern" v-model="reservationForm.montantAvance" step="0.01" placeholder="0.00">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Mode de paiement</label>
                <select class="form-control-modern" v-model="reservationForm.modePaiement">
                  <option value="cash">💵 Espèces</option>
                  <option value="card">💳 Carte bancaire</option>
                  <option value="transfer">🏦 Virement</option>
                  <option value="mobile">📱 Mobile Money</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Section 5: Statut et Notes -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-secondary">tune</i>
              <span>Configuration</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-12">
                <label class="form-label-modern">Statut</label>
                <select class="form-control-modern" v-model="reservationForm.statut">
                  <option value="En attente">⏳ En attente</option>
                  <option value="Confirmée">✅ Confirmée</option>
                  <option value="Complétée">🎉 Complétée</option>
                  <option value="Annulée">❌ Annulée</option>
                </select>
              </div>
              
              <div class="col-md-12">
                <label class="form-label-modern">Commentaire</label>
                <textarea class="form-control-modern" rows="3" v-model="reservationForm.commentaire" placeholder="Notes ou remarques..."></textarea>
              </div>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closeReservationModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-info btn-md" @click="saveReservation" :disabled="reservationsStore.isLoading">
          <span v-if="reservationsStore.isLoading" class="spinner-border spinner-border-sm me-2"></span>
          <i class="material-symbols-rounded me-1">{{ isEditing ? 'save' : 'add' }}</i>
          {{ isEditing ? 'Mettre à jour' : 'Créer la Réservation' }}
        </button>
      </template>
    </Modal>

    <!-- Modal Détails Réservation -->
    <div class="modal fade" id="detailsModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="material-symbols-rounded me-2">info</i>
              Détails de la Réservation
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body" v-if="selectedReservation">
            <div class="row">
              <div class="col-md-6">
                <h6 class="text-primary">Informations Client</h6>
                <p><strong>Nom:</strong> {{ selectedReservation.nomClient }}</p>
                <p><strong>Téléphone:</strong> {{ selectedReservation.telephoneClient }}</p>
                <p><strong>Adresse:</strong> {{ selectedReservation.adresseClient || 'Non renseignée' }}</p>
              </div>
              <div class="col-md-6">
                <h6 class="text-primary">Informations Réservation</h6>
                <p><strong>Article ID:</strong> {{ selectedReservation.idArticle }}</p>
                <p><strong>Quantité:</strong> {{ selectedReservation.quantite }}</p>
                <p><strong>Prix Unitaire:</strong> {{ formatMontant(selectedReservation.prixUnitaire) }}</p>
              </div>
              <div class="col-md-6">
                <h6 class="text-primary">Période</h6>
                <p><strong>Début:</strong> {{ formatDateTime(selectedReservation.dateDebut) }}</p>
                <p><strong>Fin:</strong> {{ formatDateTime(selectedReservation.dateFin) }}</p>
                <p><strong>Date Réservation:</strong> {{ formatDateTime(selectedReservation.dateReservation) }}</p>
              </div>
              <div class="col-md-6">
                <h6 class="text-primary">Montants</h6>
                <p><strong>Total:</strong> {{ formatMontant(selectedReservation.montantTotal) }}</p>
                <p><strong>Avance:</strong> {{ formatMontant(selectedReservation.montantAvance) }}</p>
                <p><strong>Reste:</strong> {{ formatMontant(selectedReservation.montantTotal - selectedReservation.montantAvance) }}</p>
              </div>
              <div class="col-12">
                <h6 class="text-primary">Autres Informations</h6>
                <p><strong>Statut:</strong> 
                  <span class="badge" :class="getStatusBadgeClass(selectedReservation.statut)">
                    {{ selectedReservation.statut }}
                  </span>
                </p>
                <p><strong>Mode de Paiement:</strong> {{ selectedReservation.modePaiement }}</p>
                <p v-if="selectedReservation.commentaire"><strong>Commentaire:</strong> {{ selectedReservation.commentaire }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useReservationsStore } from '@/store/reservations'
import StatsCard from '@/components/StatsCard.vue'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const reservationsStore = useReservationsStore()
const showReservationModal = ref(false)

// State
const searchQuery = ref('')
const statusFilter = ref('')
const dateFilter = ref('')
const isEditing = ref(false)
const selectedReservation = ref(null)

// Formulaire
const reservationForm = ref({
  nomClient: '',
  telephoneClient: '',
  adresseClient: '',
  idArticle: '',
  quantite: '',
  dateDebut: '',
  dateFin: '',
  prixUnitaire: '',
  montantAvance: '',
  statut: 'En attente',
  commentaire: '',
  modePaiement: 'cash'
})

// Computed
const filteredReservations = computed(() => {
  let filtered = reservationsStore.allReservations

  // Filtre par recherche
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(r => 
      r.nomClient.toLowerCase().includes(query) ||
      r.telephoneClient.includes(query) ||
      r.idArticle.toString().includes(query)
    )
  }

  // Filtre par statut
  if (statusFilter.value) {
    filtered = filtered.filter(r => r.statut === statusFilter.value)
  }

  // Filtre par date
  if (dateFilter.value) {
    const today = new Date()
    filtered = filtered.filter(r => {
      const dateReservation = new Date(r.dateReservation)
      switch (dateFilter.value) {
        case 'today':
          return dateReservation.toDateString() === today.toDateString()
        case 'week':
          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
          return dateReservation >= weekAgo
        case 'month':
          return dateReservation.getMonth() === today.getMonth() && 
                 dateReservation.getFullYear() === today.getFullYear()
        default:
          return true
      }
    })
  }

  return filtered
})

const calculatedTotal = computed(() => {
  const prix = parseFloat(reservationForm.value.prixUnitaire) || 0
  const quantite = parseFloat(reservationForm.value.quantite) || 0
  return (prix * quantite).toFixed(2)
})

// Methods
async function loadReservations() {
  try {
    await reservationsStore.fetchReservations()
  } catch (error) {
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de charger les réservations',
      icon: 'error'
    })
  }
}

function filterReservations() {
  // Les filtres sont appliqués via computed
}

function clearFilters() {
  searchQuery.value = ''
  statusFilter.value = ''
  dateFilter.value = ''
}

function openNewReservationModal() {
  isEditing.value = false
  resetForm()
  showReservationModal.value = true
}

function editReservation(reservation) {
  isEditing.value = true
  reservationForm.value = { ...reservation }
  showReservationModal.value = true
}

function closeReservationModal() {
  showReservationModal.value = false
  resetForm()
}

function viewReservation(reservation) {
  selectedReservation.value = reservation
  new bootstrap.Modal(document.getElementById('detailsModal')).show()
}

async function saveReservation() {
  try {
    const data = {
      ...reservationForm.value,
      montantTotal: calculatedTotal.value
    }

    if (isEditing.value) {
      await reservationsStore.updateReservation(reservationForm.value.id, data)
      Swal.fire({
        title: 'Succès',
        text: 'Réservation modifiée avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      await reservationsStore.createReservation(data)
      Swal.fire({
        title: 'Succès',
        text: 'Réservation créée avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    }

    closeReservationModal()
  } catch (error) {
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de sauvegarder la réservation',
      icon: 'error'
    })
  }
}

async function updateStatus(reservation, newStatus) {
  try {
    await reservationsStore.updateReservationStatus(reservation.id, newStatus)
    Swal.fire('Succès', `Réservation ${newStatus.toLowerCase()}`, 'success')
  } catch (error) {
    Swal.fire('Erreur', 'Impossible de modifier le statut', 'error')
  }
}

async function deleteReservation(reservation) {
  const result = await Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: `Supprimer la réservation de ${reservation.nomClient} ?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  })

  if (result.isConfirmed) {
    try {
      await reservationsStore.deleteReservation(reservation.id)
      Swal.fire('Supprimé', 'Réservation supprimée avec succès', 'success')
    } catch (error) {
      Swal.fire('Erreur', 'Impossible de supprimer la réservation', 'error')
    }
  }
}

function resetForm() {
  reservationForm.value = {
    nomClient: '',
    telephoneClient: '',
    adresseClient: '',
    idArticle: '',
    quantite: '',
    dateDebut: '',
    dateFin: '',
    prixUnitaire: '',
    montantAvance: '',
    statut: 'En attente',
    commentaire: '',
    modePaiement: 'cash'
  }
}

function getStatusBadgeClass(statut) {
  const classes = {
    'En attente': 'badge-warning',
    'Confirmée': 'badge-info',
    'Complétée': 'badge-success',
    'Annulée': 'badge-danger'
  }
  return classes[statut] || 'badge-secondary'
}

function formatDate(dateString) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleDateString('fr-FR')
}

function formatDateTime(dateString) {
  if (!dateString) return 'N/A'
  return new Date(dateString).toLocaleString('fr-FR')
}

function formatMontant(montant) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR'
  }).format(montant)
}

// Lifecycle
onMounted(() => {
  loadReservations()
})
</script>

<style scoped>
.societe-reservations {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
}

.badge-warning {
  background-color: #ffc107;
  color: #000;
}

.badge-info {
  background-color: #17a2b8;
  color: #fff;
}

.badge-success {
  background-color: #28a745;
  color: #fff;
}

.badge-danger {
  background-color: #dc3545;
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
