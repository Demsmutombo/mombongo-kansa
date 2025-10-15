<template>
  <div class="societe-paiements">
    <div class="container-fluid py-4">
      
      <!-- ⚠️ Bandeau d'avertissement sécurité -->
      <div class="alert alert-danger d-flex align-items-center mb-4" role="alert">
        <i class="material-symbols-rounded me-2">warning</i>
        <div>
          <strong>🚨 PROBLÈME DE SÉCURITÉ DÉTECTÉ</strong><br>
          <small>
            L'API <code>/Paiements</code> retourne TOUS les paiements sans filtrage par société.
            <strong>Les paiements de toutes les sociétés sont visibles ici.</strong><br>
            <span class="text-decoration-underline">Action requise Backend :</span> Créer l'endpoint <code>GET /Paiements/societe/{"{id}"}</code> pour filtrer les paiements par société.
          </small>
        </div>
      </div>
      
      <!-- Statistiques rapides -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-success shadow-success text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">account_balance_wallet</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">Montant Total</p>
                <h4 class="mb-0">{{ formatMontant(paiementsStore.montantTotal) }}</h4>
              </div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-info shadow-info text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">payments</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">Total Paiements</p>
                <h4 class="mb-0">{{ paiementsStore.totalPaiements }}</h4>
              </div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-primary shadow-primary text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">check_circle</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">Payés</p>
                <h4 class="mb-0">{{ paiementsStore.paiementsPayes.length }}</h4>
              </div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-sm-6">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-warning shadow-warning text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">today</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">Aujourd'hui</p>
                <h4 class="mb-0">{{ paiementsStore.paiementsDuJour.length }}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Table des paiements -->
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">payments</i>
                    Gestion des Paiements
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadPaiements">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Actualiser
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewPaiementModal">
                    <i class="material-symbols-rounded me-1">add</i>
                    Nouveau Paiement
                  </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <!-- Filtres par statut et mode -->
                <div class="row mb-3">
                  <div class="col-md-6">
                    <div class="btn-group" role="group">
                      <button type="button" class="btn btn-sm" :class="filtreStatut === 'tous' ? 'btn-info' : 'btn-outline-info'" @click="filtreStatut = 'tous'">
                        Tous
                      </button>
                      <button type="button" class="btn btn-sm" :class="filtreStatut === 'Payé' ? 'btn-success' : 'btn-outline-success'" @click="filtreStatut = 'Payé'">
                        Payés
                      </button>
                      <button type="button" class="btn btn-sm" :class="filtreStatut === 'En attente' ? 'btn-warning' : 'btn-outline-warning'" @click="filtreStatut = 'En attente'">
                        En attente
                      </button>
                      <button type="button" class="btn btn-sm" :class="filtreStatut === 'Annulé' ? 'btn-danger' : 'btn-outline-danger'" @click="filtreStatut = 'Annulé'">
                        Annulés
                      </button>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <select class="form-select form-select-sm" v-model="filtreMode">
                      <option value="tous">Tous les modes</option>
                      <option value="Espèces">Espèces</option>
                      <option value="Carte bancaire">Carte bancaire</option>
                      <option value="Mobile Money">Mobile Money</option>
                      <option value="Virement">Virement</option>
                    </select>
                  </div>
                </div>

                <!-- Indicateur de chargement -->
                <div v-if="loading" class="text-center py-5">
                  <div class="spinner-border text-info" role="status">
                    <span class="visually-hidden">Chargement...</span>
                  </div>
                  <p class="mt-3 text-muted">Chargement des paiements...</p>
                </div>

                <!-- Message si aucun paiement -->
                <div v-else-if="paiementsFiltres.length === 0" class="alert alert-info d-flex align-items-center">
                  <i class="material-symbols-rounded me-2">info</i>
                  <span>Aucun paiement trouvé. Cliquez sur "Nouveau Paiement" pour enregistrer un paiement.</span>
                </div>

                <!-- Table des paiements -->
                <div v-else class="table-responsive">
                  <table class="table align-items-center mb-0">
                    <thead>
                      <tr>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Paiement</th>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 ps-2">Client</th>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 ps-2">Commande</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Montant</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Mode</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Date</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Statut</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="paiement in paiementsFiltres" :key="paiement.id">
                        <td>
                          <div class="d-flex px-2 py-1">
                            <div>
                              <div class="avatar avatar-sm me-3 bg-gradient-success d-flex align-items-center justify-content-center text-white">
                                <i class="material-symbols-rounded">receipt</i>
                              </div>
                            </div>
                            <div class="d-flex flex-column justify-content-center">
                              <h6 class="mb-0 text-sm">{{ paiement.referencePaiement || 'PAY #' + paiement.idPaiement }}</h6>
                              <p class="text-xs text-secondary mb-0">{{ paiement.libelle || 'Sans libellé' }}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <p class="text-xs font-weight-bold mb-0">{{ getClientNomFromPaiement(paiement) }}</p>
                        </td>
                        <td>
                          <p class="text-xs font-weight-bold mb-0">
                            <span v-if="paiement.idCommande">{{ getCommandeReference(paiement.idCommande) }}</span>
                            <span v-else-if="paiement.idReservation">RES #{{ paiement.idReservation }}</span>
                            <span v-else class="text-muted">N/A</span>
                          </p>
                        </td>
                        <td class="align-middle text-center">
                          <span class="text-success text-sm font-weight-bold">{{ formatMontant(paiement.montant) }}</span>
                        </td>
                        <td class="align-middle text-center text-sm">
                          <span class="badge badge-sm" :class="getModeClass(paiement.modePaiement)">
                            {{ paiement.modePaiement }}
                          </span>
                        </td>
                        <td class="align-middle text-center">
                          <span class="text-xs">{{ formatDate(paiement.datePaiement) }}</span>
                        </td>
                        <td class="align-middle text-center">
                          <span class="badge badge-sm" :class="getStatutClass(paiement.statut)">
                            {{ paiement.statut }}
                          </span>
                        </td>
                        <td class="align-middle text-center">
                          <button class="btn btn-outline-info btn-sm me-1" @click="viewPaiement(paiement)" title="Voir détails">
                            <i class="material-symbols-rounded">visibility</i>
                          </button>
                          <button class="btn btn-outline-primary btn-sm me-1" @click="editPaiement(paiement)">
                            <i class="material-symbols-rounded">edit</i>
                          </button>
                          <button class="btn btn-outline-danger btn-sm" @click="deletePaiement(paiement)">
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

    <!-- Modal Paiement -->
    <Modal v-model:show="showPaiementModal" size="lg">
      <template #default>
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-success shadow-success text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditMode ? 'edit' : 'add_card' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditMode ? 'Modifier le paiement' : 'Nouveau Paiement' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditMode ? 'Mise à jour des informations' : 'Enregistrer un nouveau paiement' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="savePaiement" class="modern-form">
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-success">payments</i>
              <span>Informations du paiement</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Montant <span class="text-danger">*</span></label>
                <input type="number" step="0.01" class="form-control-modern" v-model.number="formData.montant" placeholder="893.20" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Mode de paiement <span class="text-danger">*</span></label>
                <select class="form-control-modern" v-model="formData.modePaiement" required>
                  <option value="Espèces">Espèces</option>
                  <option value="Carte bancaire">Carte bancaire</option>
                  <option value="Mobile Money">Mobile Money</option>
                  <option value="Virement">Virement</option>
                  <option value="Chèque">Chèque</option>
                </select>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Référence</label>
                <input type="text" class="form-control-modern" v-model="formData.referencePaiement" placeholder="FAC-20251015-12345">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Date de paiement</label>
                <input type="datetime-local" class="form-control-modern" v-model="formData.datePaiement">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Commande</label>
                <select class="form-control-modern" v-model.number="formData.idCommande">
                  <option :value="null">-- Aucune commande --</option>
                  <option v-for="commande in commandesCache" :key="commande.id || commande.idCommande" 
                          :value="commande.idCommande">
                    CMD #{{ commande.idCommande }} - {{ getClientNomFromCommandeId(commande.idCommande) }}
                  </option>
                </select>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Statut <span class="text-danger">*</span></label>
                <select class="form-control-modern" v-model="formData.statut" required>
                  <option value="Payé">Payé</option>
                  <option value="En attente">En attente</option>
                  <option value="Annulé">Annulé</option>
                  <option value="Remboursé">Remboursé</option>
                </select>
              </div>
              
              <div class="col-md-12">
                <label class="form-label-modern">Libellé</label>
                <textarea class="form-control-modern" v-model="formData.libelle" rows="2" placeholder="Description du paiement..."></textarea>
              </div>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closePaiementModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-success btn-md" @click="savePaiement">
          <i class="material-symbols-rounded me-1">{{ isEditMode ? 'save' : 'add' }}</i>
          {{ isEditMode ? 'Mettre à jour' : 'Enregistrer le paiement' }}
        </button>
      </template>
    </Modal>

    <!-- Modal Détails Paiement -->
    <Modal v-model:show="showDetailsModal" size="lg">
      <template #default>
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">receipt_long</i>
            </div>
            <div>
              <h4 class="mb-0">Détails du paiement</h4>
              <p class="text-sm text-muted mb-0">{{ selectedPaiement?.referencePaiement || 'PAY #' + selectedPaiement?.idPaiement }}</p>
            </div>
          </div>
        </div>

        <div v-if="selectedPaiement" class="p-4">
          <div class="row">
            <div class="col-md-6 mb-3">
              <strong>N° Paiement :</strong><br>
              {{ selectedPaiement.idPaiement }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Référence :</strong><br>
              {{ selectedPaiement.referencePaiement || 'N/A' }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Montant :</strong><br>
              <span class="text-success fw-bold">{{ formatMontant(selectedPaiement.montant) }}</span>
            </div>
            <div class="col-md-6 mb-3">
              <strong>Mode de paiement :</strong><br>
              <span class="badge" :class="getModeClass(selectedPaiement.modePaiement)">
                {{ selectedPaiement.modePaiement }}
              </span>
            </div>
            <div class="col-md-6 mb-3">
              <strong>Date de paiement :</strong><br>
              {{ formatDate(selectedPaiement.datePaiement) }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Statut :</strong><br>
              <span class="badge" :class="getStatutClass(selectedPaiement.statut)">
                {{ selectedPaiement.statut }}
              </span>
            </div>
            <div class="col-md-6 mb-3">
              <strong>Client :</strong><br>
              {{ getClientNomFromPaiement(selectedPaiement) }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Commande :</strong><br>
              <span v-if="selectedPaiement.idCommande">{{ getCommandeReference(selectedPaiement.idCommande) }}</span>
              <span v-else class="text-muted">N/A</span>
            </div>
            <div class="col-md-12 mb-3">
              <strong>Réservation :</strong><br>
              <span v-if="selectedPaiement.idReservation">RES #{{ selectedPaiement.idReservation }}</span>
              <span v-else class="text-muted">N/A</span>
            </div>
            <div class="col-md-12 mb-3">
              <strong>Libellé :</strong><br>
              {{ selectedPaiement.libelle || 'Sans libellé' }}
            </div>
            <div class="col-md-12 mb-3">
              <strong>Date de création :</strong><br>
              {{ formatDate(selectedPaiement.dateCreation) }}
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
import { usePaiementsStore } from '@/store/paiements'
import { useCommandesStore } from '@/store/commandes'
import { useClientsStore } from '@/store/clients'
import { useAuthStore } from '@/store/auth'
import { useSocieteStore } from '@/store/societe'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const route = useRoute()
const paiementsStore = usePaiementsStore()
const commandesStore = useCommandesStore()
const clientsStore = useClientsStore()
const authStore = useAuthStore()
const societeStore = useSocieteStore()

// Cache pour enrichissement
const commandesCache = ref([])

const paiements = computed(() => paiementsStore.allPaiements)
const loading = computed(() => paiementsStore.isLoading)
const showPaiementModal = ref(false)
const showDetailsModal = ref(false)
const isEditMode = ref(false)
const currentPaiementId = ref(null)
const selectedPaiement = ref(null)
const filtreStatut = ref('tous')
const filtreMode = ref('tous')

const formData = ref({
  montant: null,
  modePaiement: 'Espèces',
  referencePaiement: '',
  datePaiement: new Date().toISOString().slice(0, 16),
  idCommande: null,
  idReservation: null,
  statut: 'Payé',
  libelle: ''
})

// Filtrer les paiements
const paiementsFiltres = computed(() => {
  let result = paiements.value
  
  if (filtreStatut.value !== 'tous') {
    result = result.filter(p => p.statut === filtreStatut.value)
  }
  
  if (filtreMode.value !== 'tous') {
    result = result.filter(p => p.modePaiement === filtreMode.value)
  }
  
  return result
})

onMounted(async () => {
  console.log('💳 Gestion des paiements chargée')
  
  // Charger les données d'enrichissement
  await Promise.all([
    loadClients(),    // Pour afficher les noms des clients
    loadCommandes(),  // Pour lier paiements aux commandes
    loadPaiements()   // Charger les paiements
  ])
})

async function loadClients() {
  try {
    await clientsStore.fetchClients()
    console.log('👥 Clients chargés pour enrichissement:', clientsStore.allClients.length)
  } catch (error) {
    console.error('⚠️ Erreur chargement clients:', error)
  }
}

async function loadCommandes() {
  try {
    await commandesStore.fetchCommandes()
    commandesCache.value = commandesStore.allCommandes
    console.log('🛒 Commandes chargées pour enrichissement:', commandesCache.value.length)
  } catch (error) {
    console.error('⚠️ Erreur chargement commandes:', error)
  }
}

async function loadPaiements() {
  try {
    // Récupérer l'ID de la société CONSULTÉE
    const societeId = route.params.id || societeStore.societe?.id || authStore.user?.idSite
    
    console.log('🔄 Chargement des paiements...')
    console.log('🔒 Société consultée:', societeId)
    
    await paiementsStore.fetchPaiements()
    
    // 🔒 SÉCURITÉ : Filtrer les paiements par commandes de la société
    // Pour l'instant, on garde tous (à améliorer avec endpoint /Paiements/societe/{id})
    console.log('⚠️ ATTENTION : Les paiements ne sont pas filtrés par société')
    console.log('📌 TODO Backend : Créer endpoint /Paiements/societe/{id}')
    
    if (paiements.value.length > 0) {
      console.log('✅ Paiements chargés:', paiements.value.length)
    }
  } catch (error) {
    console.error('❌ Erreur chargement paiements:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Une erreur est survenue lors du chargement des paiements',
      icon: 'error'
    })
  }
}

// Fonction helper pour récupérer le nom du client via la commande
function getClientNomFromPaiement(paiement) {
  if (paiement.idCommande) {
    const commande = commandesCache.value.find(c => c.idCommande == paiement.idCommande || c.id == paiement.idCommande)
    if (commande) {
      const client = clientsStore.allClients.find(cl => cl.id == commande.idClient || cl.idClient == commande.idClient)
      return client ? client.nomComplet : `Client #${commande.idClient}`
    }
  }
  return 'N/A'
}

// Fonction helper pour récupérer la référence de commande
function getCommandeReference(idCommande) {
  const commande = commandesCache.value.find(c => c.idCommande == idCommande || c.id == idCommande)
  return commande ? `CMD #${commande.idCommande}` : `CMD #${idCommande}`
}

// Fonction helper pour récupérer le nom du client depuis l'idCommande
function getClientNomFromCommandeId(idCommande) {
  const commande = commandesCache.value.find(c => c.idCommande == idCommande || c.id == idCommande)
  if (commande) {
    const client = clientsStore.allClients.find(cl => cl.id == commande.idClient || cl.idClient == commande.idClient)
    return client ? client.nomComplet : `Client #${commande.idClient}`
  }
  return 'N/A'
}

function openNewPaiementModal() {
  isEditMode.value = false
  currentPaiementId.value = null
  resetFormData()
  showPaiementModal.value = true
}

function viewPaiement(paiement) {
  selectedPaiement.value = paiement
  showDetailsModal.value = true
}

function editPaiement(paiement) {
  isEditMode.value = true
  currentPaiementId.value = paiement.idPaiement || paiement.id
  
  console.log('✏️ Édition paiement ID:', currentPaiementId.value)
  console.log('📋 Données paiement:', paiement)
  
  formData.value = {
    montant: parseFloat(paiement.montant),
    modePaiement: paiement.modePaiement || 'Espèces',
    referencePaiement: paiement.referencePaiement || '',
    datePaiement: paiement.datePaiement ? new Date(paiement.datePaiement).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
    idCommande: paiement.idCommande ? parseInt(paiement.idCommande) : null,
    idReservation: paiement.idReservation ? parseInt(paiement.idReservation) : null,
    statut: paiement.statut || 'Payé',
    libelle: paiement.libelle || '',
    dateCreation: paiement.dateCreation
  }
  
  console.log('📝 FormData paiement:', formData.value)
  
  showPaiementModal.value = true
}

async function savePaiement() {
  try {
    if (!formData.value.montant || formData.value.montant <= 0) {
      Swal.fire({
        title: 'Erreur',
        text: 'Le montant est obligatoire et doit être supérieur à 0',
        icon: 'error'
      })
      return
    }

    const paiementData = {
      montant: parseFloat(formData.value.montant),
      modePaiement: formData.value.modePaiement,
      referencePaiement: formData.value.referencePaiement || '',
      datePaiement: formData.value.datePaiement ? new Date(formData.value.datePaiement).toISOString() : new Date().toISOString(),
      idCommande: formData.value.idCommande ? parseInt(formData.value.idCommande) : 0,
      idReservation: formData.value.idReservation ? parseInt(formData.value.idReservation) : 0,
      statut: formData.value.statut,
      libelle: formData.value.libelle || ''
    }
    
    console.log('💾 Données paiement à sauvegarder:', paiementData)
    console.log('✏️ Mode édition:', isEditMode.value)
    console.log('🆔 ID paiement:', currentPaiementId.value)

    if (isEditMode.value) {
      paiementData.dateCreation = formData.value.dateCreation
      console.log('✏️ Mise à jour paiement ID:', currentPaiementId.value)
      await paiementsStore.updatePaiement(currentPaiementId.value, paiementData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Paiement mis à jour avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      await paiementsStore.createPaiement(paiementData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Paiement enregistré avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    }

    closePaiementModal()
  } catch (error) {
    console.error('❌ Erreur sauvegarde paiement:', error)
    console.error('📡 Response:', error.response)
    console.error('📡 Data:', error.response?.data)
    console.error('📡 Status:', error.response?.status)
    console.error('📡 Errors:', error.response?.data?.errors)
    
    // Construire un message d'erreur détaillé
    let errorMessage = 'Une erreur est survenue lors de la sauvegarde'
    
    if (error.response?.data?.errors) {
      const errors = error.response.data.errors
      errorMessage = Object.keys(errors).map(key => 
        `${key}: ${errors[key].join(', ')}`
      ).join('<br>')
    } else if (error.response?.data?.message) {
      errorMessage = error.response.data.message
    } else if (error.message) {
      errorMessage = error.message
    }
    
    Swal.fire({
      title: 'Erreur',
      html: errorMessage,
      icon: 'error'
    })
  }
}

function deletePaiement(paiement) {
  Swal.fire({
    title: 'Supprimer le paiement ?',
    html: `Voulez-vous vraiment supprimer ce paiement de <strong>${formatMontant(paiement.montant)}</strong> ?<br><br>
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
        await paiementsStore.deletePaiement(paiement.id)
        
        Swal.fire({
          title: 'Supprimé !',
          text: 'Le paiement a été supprimé avec succès',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Erreur suppression paiement:', error)
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de la suppression',
          icon: 'error'
        })
      }
    }
  })
}

function closePaiementModal() {
  showPaiementModal.value = false
  resetFormData()
}

function resetFormData() {
  formData.value = {
    montant: null,
    modePaiement: 'Espèces',
    referencePaiement: '',
    datePaiement: new Date().toISOString().slice(0, 16),
    idCommande: null,
    idReservation: null,
    statut: 'Payé',
    libelle: ''
  }
}

function formatDate(dateString) {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleString('fr-FR', { 
    year: 'numeric', 
    month: '2-digit', 
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function formatMontant(montant) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'USD'
  }).format(montant || 0)
}

function getStatutClass(statut) {
  switch (statut) {
    case 'Payé':
      return 'bg-gradient-success'
    case 'En attente':
      return 'bg-gradient-warning'
    case 'Annulé':
      return 'bg-gradient-danger'
    case 'Remboursé':
      return 'bg-gradient-info'
    default:
      return 'bg-gradient-secondary'
  }
}

function getModeClass(mode) {
  switch (mode) {
    case 'Espèces':
      return 'bg-gradient-success'
    case 'Carte bancaire':
      return 'bg-gradient-info'
    case 'Mobile Money':
      return 'bg-gradient-warning'
    case 'Virement':
      return 'bg-gradient-primary'
    default:
      return 'bg-gradient-secondary'
  }
}
</script>

<style scoped>
.societe-paiements {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-info {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-info {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
}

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

