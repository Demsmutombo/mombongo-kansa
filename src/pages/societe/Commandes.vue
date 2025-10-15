<template>
  <div class="societe-commandes">
    <div class="container-fluid py-4">
      
      <!-- ⚠️ Bandeau d'avertissement sécurité -->
      <div class="alert alert-danger d-flex align-items-center mb-4" role="alert">
        <i class="material-symbols-rounded me-2">warning</i>
        <div>
          <strong>🚨 PROBLÈME DE SÉCURITÉ DÉTECTÉ</strong><br>
          <small>
            L'API <code>/Commande</code> retourne TOUTES les commandes sans filtrage par société.
            <strong>Les commandes de toutes les sociétés sont visibles ici.</strong><br>
            <span class="text-decoration-underline">Action requise Backend :</span> Créer l'endpoint <code>GET /Commande/societe/{"{id}"}</code> pour filtrer les commandes par société.
          </small>
        </div>
      </div>
      
      <!-- Statistiques rapides -->
      <div class="row mb-4">
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-info shadow-info text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">shopping_cart</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">Total Commandes</p>
                <h4 class="mb-0">{{ commandesStore.totalCommandes }}</h4>
              </div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-warning shadow-warning text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">schedule</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">En Cours</p>
                <h4 class="mb-0">{{ commandesStore.commandesEnCours.length }}</h4>
              </div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-success shadow-success text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">check_circle</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">Terminées</p>
                <h4 class="mb-0">{{ commandesStore.commandesTerminees.length }}</h4>
              </div>
            </div>
          </div>
        </div>
        <div class="col-xl-3 col-sm-6">
          <div class="card">
            <div class="card-header p-3 pt-2">
              <div class="icon icon-lg icon-shape bg-gradient-primary shadow-primary text-center border-radius-xl mt-n4 position-absolute">
                <i class="material-symbols-rounded opacity-10">today</i>
              </div>
              <div class="text-end pt-1">
                <p class="text-sm mb-0 text-capitalize">Aujourd'hui</p>
                <h4 class="mb-0">{{ commandesStore.commandesDuJour.length }}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Table des commandes -->
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">shopping_cart</i>
                    Gestion des Commandes
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadCommandes">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Actualiser
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewCommandeModal">
                    <i class="material-symbols-rounded me-1">add</i>
                    Nouvelle Commande
                  </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <!-- Filtres par statut -->
                <div class="btn-group mb-3" role="group">
                  <button type="button" class="btn btn-sm" :class="filtreStatut === 'tous' ? 'btn-info' : 'btn-outline-info'" @click="filtreStatut = 'tous'">
                    Toutes
                  </button>
                  <button type="button" class="btn btn-sm" :class="filtreStatut === 'En cours' ? 'btn-warning' : 'btn-outline-warning'" @click="filtreStatut = 'En cours'">
                    En cours
                  </button>
                  <button type="button" class="btn btn-sm" :class="filtreStatut === 'Terminée' ? 'btn-success' : 'btn-outline-success'" @click="filtreStatut = 'Terminée'">
                    Terminées
                  </button>
                  <button type="button" class="btn btn-sm" :class="filtreStatut === 'Annulée' ? 'btn-danger' : 'btn-outline-danger'" @click="filtreStatut = 'Annulée'">
                    Annulées
                  </button>
                </div>

                <!-- Indicateur de chargement -->
                <div v-if="loading" class="text-center py-5">
                  <div class="spinner-border text-info" role="status">
                    <span class="visually-hidden">Chargement...</span>
                  </div>
                  <p class="mt-3 text-muted">Chargement des commandes...</p>
                </div>

                <!-- Message si aucune commande -->
                <div v-else-if="commandesFiltrees.length === 0" class="alert alert-info d-flex align-items-center">
                  <i class="material-symbols-rounded me-2">info</i>
                  <span>Aucune commande trouvée. Cliquez sur "Nouvelle Commande" pour créer votre première commande.</span>
                </div>

                <!-- Table des commandes -->
                <div v-else class="table-responsive">
                  <table class="table align-items-center mb-0">
                    <thead>
                      <tr>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Commande</th>
                        <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 ps-2">Client</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Date</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Utilisateur</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Statut</th>
                        <th class="text-center text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="commande in commandesFiltrees" :key="commande.id">
                        <td>
                          <div class="d-flex px-2 py-1">
                            <div>
                              <div class="avatar avatar-sm me-3 bg-gradient-info d-flex align-items-center justify-content-center text-white">
                                <i class="material-symbols-rounded">receipt_long</i>
                              </div>
                            </div>
                            <div class="d-flex flex-column justify-content-center">
                              <h6 class="mb-0 text-sm">CMD #{{ commande.idCommande }}</h6>
                              <p class="text-xs text-secondary mb-0">{{ formatDate(commande.dateCreation) }}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <p class="text-xs font-weight-bold mb-0">{{ getClientNom(commande.idClient) }}</p>
                        </td>
                        <td class="align-middle text-center text-sm">
                          <span class="text-xs">{{ formatDate(commande.dateCommande) }}</span>
                        </td>
                        <td class="align-middle text-center">
                          <span class="text-xs">{{ getUserNom(commande.idUtilisateur) }}</span>
                        </td>
                        <td class="align-middle text-center">
                          <span class="badge badge-sm" :class="getStatusClass(commande.statut)">
                            {{ commande.statut }}
                          </span>
                        </td>
                        <td class="align-middle text-center">
                          <button class="btn btn-outline-info btn-sm me-1" @click="viewCommande(commande)" title="Voir détails">
                            <i class="material-symbols-rounded">visibility</i>
                          </button>
                          <button class="btn btn-outline-primary btn-sm me-1" @click="editCommande(commande)">
                            <i class="material-symbols-rounded">edit</i>
                          </button>
                          <button class="btn btn-outline-danger btn-sm" @click="deleteCommande(commande)">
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

    <!-- Modal Commande -->
    <Modal v-model:show="showCommandeModal" size="lg">
      <template #default>
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditMode ? 'edit' : 'add_shopping_cart' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditMode ? 'Modifier la commande' : 'Nouvelle Commande' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditMode ? 'Mise à jour des informations' : 'Créer une nouvelle commande' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="saveCommande" class="modern-form">
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-info">shopping_cart</i>
              <span>Informations de la commande</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Client <span class="text-danger">*</span></label>
                <select class="form-control-modern" v-model.number="formData.idClient" required>
                  <option value="">-- Sélectionner un client --</option>
                  <option v-for="client in clientsStore.allClients" :key="client.id || client.idClient" 
                          :value="client.id || client.idClient">
                    {{ client.nomComplet }}
                  </option>
                </select>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Date de commande</label>
                <input type="datetime-local" class="form-control-modern" v-model="formData.dateCommande">
              </div>
              
              <div class="col-md-12">
                <label class="form-label-modern">Statut <span class="text-danger">*</span></label>
                <select class="form-control-modern" v-model="formData.statut" required>
                  <option value="En cours">En cours</option>
                  <option value="Terminée">Terminée</option>
                  <option value="Livrée">Livrée</option>
                  <option value="Annulée">Annulée</option>
                </select>
              </div>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closeCommandeModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-info btn-md" @click="saveCommande">
          <i class="material-symbols-rounded me-1">{{ isEditMode ? 'save' : 'add' }}</i>
          {{ isEditMode ? 'Mettre à jour' : 'Créer la commande' }}
        </button>
      </template>
    </Modal>

    <!-- Modal Détails Commande -->
    <Modal v-model:show="showDetailsModal" size="lg">
      <template #default>
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-success shadow-success text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">receipt_long</i>
            </div>
            <div>
              <h4 class="mb-0">Détails de la commande</h4>
              <p class="text-sm text-muted mb-0">CMD #{{ selectedCommande?.idCommande }}</p>
            </div>
          </div>
        </div>

        <div v-if="selectedCommande" class="p-4">
          <div class="row">
            <div class="col-md-6 mb-3">
              <strong>N° Commande :</strong><br>
              {{ selectedCommande.idCommande }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Client :</strong><br>
              {{ getClientNom(selectedCommande.idClient) }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Utilisateur :</strong><br>
              {{ getUserNom(selectedCommande.idUtilisateur) }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Date de commande :</strong><br>
              {{ formatDate(selectedCommande.dateCommande) }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Date de création :</strong><br>
              {{ formatDate(selectedCommande.dateCreation) }}
            </div>
            <div class="col-md-6 mb-3">
              <strong>Statut :</strong><br>
              <span class="badge" :class="getStatusClass(selectedCommande.statut)">
                {{ selectedCommande.statut }}
              </span>
            </div>
          </div>

          <!-- Articles commandés -->
          <div class="mt-4">
            <h5 class="mb-3">📦 Articles commandés</h5>
            
            <div v-if="loadingLignes" class="text-center py-3">
              <div class="spinner-border spinner-border-sm text-primary" role="status">
                <span class="visually-hidden">Chargement...</span>
              </div>
            </div>
            
            <div v-else-if="lignesCommande.length === 0" class="alert alert-info">
              Aucun article dans cette commande
            </div>
            
            <div v-else class="table-responsive">
              <table class="table table-sm align-items-center mb-0">
                <thead>
                  <tr>
                    <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7">Article</th>
                    <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center">Quantité</th>
                    <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center">Prix unitaire</th>
                    <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center">TVA</th>
                    <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center">Remise</th>
                    <th class="text-uppercase text-secondary text-xxs font-weight-bolder opacity-7 text-center">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="ligne in lignesCommande" :key="ligne.idLigneCommande">
                    <td>
                      <p class="text-xs font-weight-bold mb-0">{{ getArticleNom(ligne.idStock) }}</p>
                      <p class="text-xs text-secondary mb-0">Stock ID: {{ ligne.idStock }}</p>
                    </td>
                    <td class="align-middle text-center">
                      <span class="text-xs">{{ ligne.quantite }}</span>
                    </td>
                    <td class="align-middle text-center">
                      <span class="text-xs">{{ ligne.prixUnitaire }} $</span>
                    </td>
                    <td class="align-middle text-center">
                      <span class="text-xs">{{ ligne.tva }}%</span>
                    </td>
                    <td class="align-middle text-center">
                      <span class="text-xs">{{ ligne.remise }}%</span>
                    </td>
                    <td class="align-middle text-center">
                      <span class="text-xs font-weight-bold">{{ calculateTotal(ligne) }} $</span>
                    </td>
                  </tr>
                </tbody>
              </table>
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
import { useCommandesStore } from '@/store/commandes'
import { useClientsStore } from '@/store/clients'
import { useLigneCommandeStore } from '@/store/ligneCommande'
import { useArticlesStore } from '@/store/articles'
import { useAuthStore } from '@/store/auth'
import { useSocieteStore } from '@/store/societe'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'
import authApi from '@/api/auth'

const route = useRoute()
const commandesStore = useCommandesStore()
const clientsStore = useClientsStore()
const ligneCommandeStore = useLigneCommandeStore()
const articlesStore = useArticlesStore()
const authStore = useAuthStore()
const societeStore = useSocieteStore()

// Cache des utilisateurs et lignes pour affichage
const utilisateurs = ref([])
const lignesCommande = ref([])
const loadingLignes = ref(false)

const commandes = computed(() => commandesStore.allCommandes)
const loading = computed(() => commandesStore.isLoading)
const showCommandeModal = ref(false)
const showDetailsModal = ref(false)
const isEditMode = ref(false)
const currentCommandeId = ref(null)
const selectedCommande = ref(null)
const filtreStatut = ref('tous')

const formData = ref({
  idClient: null,
  dateCommande: new Date().toISOString().slice(0, 16),
  statut: 'En cours'
})

// Filtrer les commandes par statut
const commandesFiltrees = computed(() => {
  if (filtreStatut.value === 'tous') {
    return commandes.value
  }
  return commandes.value.filter(c => c.statut === filtreStatut.value)
})

onMounted(async () => {
  console.log('🛒 Gestion des commandes chargée')
  
  // Charger les données nécessaires pour l'enrichissement
  const societeId = route.params.id || societeStore.societe?.id || authStore.user?.idSite
  
  await Promise.all([
    loadClients(),           // Pour afficher les noms des clients
    loadUtilisateurs(),      // Pour afficher les noms des utilisateurs
    loadArticles(societeId), // Pour afficher les noms des articles
    loadCommandes()          // Charger les commandes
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

async function loadUtilisateurs() {
  try {
    // Charger tous les utilisateurs pour affichage
    // Note : Dans une vraie app, filtrer par société
    console.log('👤 Chargement utilisateurs pour enrichissement...')
    // Pour l'instant, on garde le cache vide
    // TODO: Créer endpoint /Utilisateurs/societe/{id}
  } catch (error) {
    console.error('⚠️ Erreur chargement utilisateurs:', error)
  }
}

async function loadArticles(societeId) {
  try {
    await articlesStore.fetchArticlesBySociete(societeId)
    console.log('📦 Articles chargés pour enrichissement:', articlesStore.articles.length)
  } catch (error) {
    console.error('⚠️ Erreur chargement articles:', error)
  }
}

async function loadCommandes() {
  try {
    // Récupérer l'ID de la société CONSULTÉE
    const societeId = route.params.id || societeStore.societe?.id || authStore.user?.idSite
    
    console.log('🔄 Chargement des commandes...')
    console.log('🔒 Société consultée:', societeId)
    
    await commandesStore.fetchCommandes()
    
    console.log('📊 Total commandes dans l\'API:', commandesStore.allCommandes.length)
    console.log('📋 Commandes brutes:', commandesStore.allCommandes)
    
    // 🔒 SÉCURITÉ CRITIQUE : L'API retourne TOUTES les commandes sans filtrage
    console.error('🚨 PROBLÈME DE SÉCURITÉ : L\'API /Commande retourne toutes les commandes')
    console.error('📌 URGENT Backend : Créer endpoint /Commande/societe/{id}')
    console.error('⚠️ Les commandes de toutes les sociétés sont visibles !')
    
    if (commandes.value.length > 0) {
      console.log('✅ Commandes chargées:', commandes.value.length)
      console.warn('⚠️ ATTENTION : Ces commandes peuvent appartenir à d\'autres sociétés !')
    } else {
      console.log('ℹ️ Aucune commande trouvée')
    }
  } catch (error) {
    console.error('❌ Erreur chargement commandes:', error)
    console.error('📡 Détails:', error.response?.data)
    console.error('📡 Message:', error.message)
    
    Swal.fire({
      title: 'Erreur',
      text: 'Une erreur est survenue lors du chargement des commandes',
      icon: 'error'
    })
  }
}

// Fonction helper pour récupérer le nom du client
function getClientNom(idClient) {
  const client = clientsStore.allClients.find(c => c.id == idClient || c.idClient == idClient)
  return client ? client.nomComplet : `Client #${idClient}`
}

// Fonction helper pour récupérer le nom de l'utilisateur
function getUserNom(idUtilisateur) {
  const user = utilisateurs.value.find(u => u.id == idUtilisateur)
  return user ? user.nomComplet : `User #${idUtilisateur}`
}

// Fonction helper pour récupérer le nom de l'article
function getArticleNom(idArticle) {
  const article = articlesStore.articles.find(a => a.id == idArticle || a.idArticle == idArticle)
  return article ? article.libelle : `Article #${idArticle}`
}

// Charger les lignes de commande
async function loadLignesCommande(idCommande) {
  try {
    loadingLignes.value = true
    await ligneCommandeStore.fetchLignesByCommande(idCommande)
    lignesCommande.value = ligneCommandeStore.lignesCommande
    console.log('📋 Lignes de commande chargées:', lignesCommande.value.length)
  } catch (error) {
    console.error('⚠️ Erreur chargement lignes:', error)
    lignesCommande.value = []
  } finally {
    loadingLignes.value = false
  }
}

// Calculer le total d'une ligne
function calculateTotal(ligne) {
  const quantite = parseFloat(ligne.quantite) || 0
  const prixUnitaire = parseFloat(ligne.prixUnitaire) || 0
  const tva = parseFloat(ligne.tva) || 0
  const remise = parseFloat(ligne.remise) || 0
  
  const sousTotal = quantite * prixUnitaire
  const montantRemise = sousTotal * (remise / 100)
  const apresRemise = sousTotal - montantRemise
  const montantTva = apresRemise * (tva / 100)
  const total = apresRemise + montantTva
  
  return total.toFixed(2)
}

function openNewCommandeModal() {
  isEditMode.value = false
  currentCommandeId.value = null
  resetFormData()
  showCommandeModal.value = true
}

async function viewCommande(commande) {
  selectedCommande.value = commande
  showDetailsModal.value = true
  
  // Charger les lignes de commande avec les articles
  await loadLignesCommande(commande.idCommande)
}

function editCommande(commande) {
  isEditMode.value = true
  currentCommandeId.value = commande.idCommande || commande.id
  
  console.log('✏️ Édition commande ID:', currentCommandeId.value)
  console.log('📋 Données commande:', commande)
  
  formData.value = {
    idClient: parseInt(commande.idClient),
    idUtilisateur: parseInt(commande.idUtilisateur),
    dateCommande: commande.dateCommande ? new Date(commande.dateCommande).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
    statut: commande.statut || 'En cours',
    dateCreation: commande.dateCreation
  }
  
  console.log('📝 FormData:', formData.value)
  
  showCommandeModal.value = true
}

async function saveCommande() {
  try {
    if (!formData.value.idClient) {
      Swal.fire({
        title: 'Erreur',
        text: 'Le client est obligatoire',
        icon: 'error'
      })
      return
    }

    // Récupérer l'ID utilisateur
    // En mode édition, garder l'idUtilisateur existant
    // En mode création, prendre l'utilisateur connecté
    const userId = isEditMode.value 
      ? formData.value.idUtilisateur 
      : (authStore.user?.idUtilisateur || authStore.user?.id)
    
    const commandeData = {
      idClient: parseInt(formData.value.idClient),
      idUtilisateur: parseInt(userId),
      dateCommande: formData.value.dateCommande ? new Date(formData.value.dateCommande).toISOString() : new Date().toISOString(),
      statut: formData.value.statut || 'En cours'
    }
    
    console.log('💾 Données à sauvegarder:', commandeData)

    if (isEditMode.value) {
      commandeData.dateCreation = formData.value.dateCreation
      console.log('✏️ Mode édition - ID:', currentCommandeId.value)
      await commandesStore.updateCommande(currentCommandeId.value, commandeData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Commande mise à jour avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      await commandesStore.createCommande(commandeData)
      
      Swal.fire({
        title: 'Succès',
        text: 'Commande créée avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    }

    closeCommandeModal()
  } catch (error) {
    console.error('❌ Erreur sauvegarde commande:', error)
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

function deleteCommande(commande) {
  Swal.fire({
    title: 'Supprimer la commande ?',
    html: `Voulez-vous vraiment supprimer la commande <strong>#${commande.idCommande}</strong> ?<br><br>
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
        await commandesStore.deleteCommande(commande.id)
        
        Swal.fire({
          title: 'Supprimé !',
          text: 'La commande a été supprimée avec succès',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Erreur suppression commande:', error)
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de la suppression',
          icon: 'error'
        })
      }
    }
  })
}

function closeCommandeModal() {
  showCommandeModal.value = false
  resetFormData()
}

function resetFormData() {
  formData.value = {
    idClient: null,
    dateCommande: new Date().toISOString().slice(0, 16),
    statut: 'En cours'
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

function getStatusClass(statut) {
  switch (statut) {
    case 'En cours':
      return 'bg-gradient-warning'
    case 'Terminée':
    case 'Livrée':
      return 'bg-gradient-success'
    case 'Annulée':
      return 'bg-gradient-danger'
    default:
      return 'bg-gradient-secondary'
  }
}
</script>

<style scoped>
.societe-commandes {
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

