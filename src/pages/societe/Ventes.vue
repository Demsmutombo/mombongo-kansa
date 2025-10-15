<template>
  <div class="societe-ventes">
    <div class="container-fluid py-4">
      
      <!-- En-tête avec statistiques -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="card">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-success shadow-success border-radius-lg pt-4 pb-3">
                <h6 class="text-white text-capitalize ps-3">
                  <i class="material-symbols-rounded me-2">point_of_sale</i>
                  Point de Vente
                </h6>
              </div>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-3">
                  <div class="text-center">
                    <h3 class="text-success mb-0">{{ ventesStore.nombreArticlesPanier }}</h3>
                    <p class="text-sm text-muted mb-0">Articles</p>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="text-center">
                    <h3 class="text-info mb-0">{{ formatMontant(ventesStore.detailsPanier.sousTotal) }}</h3>
                    <p class="text-sm text-muted mb-0">Sous-total</p>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="text-center">
                    <h3 class="text-warning mb-0">{{ formatMontant(ventesStore.detailsPanier.totalTVA) }}</h3>
                    <p class="text-sm text-muted mb-0">TVA</p>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="text-center">
                    <h3 class="text-success mb-0 fw-bold">{{ formatMontant(ventesStore.montantPanier) }}</h3>
                    <p class="text-sm text-muted mb-0">Total</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row">
        <!-- Zone de sélection des articles -->
        <div class="col-lg-7 mb-4">
          <div class="card h-100">
            <div class="card-header pb-0">
              <h6>Sélection des Articles</h6>
              <div class="input-group input-group-outline mt-3">
                <label class="form-label">Rechercher un article...</label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="searchQuery"
                  @input="rechercherArticles"
                >
              </div>
            </div>
            <div class="card-body pt-2">
              <div class="row">
                <!-- Liste des stocks disponibles -->
                <div class="col-12" v-if="stocksStore.isLoading">
                  <div class="text-center py-4">
                    <div class="spinner-border text-primary" role="status">
                      <span class="visually-hidden">Chargement...</span>
                    </div>
                  </div>
                </div>
                <div class="col-md-6 mb-3" v-else v-for="stock in stocksFiltres" :key="stock.id">
                  <div class="card article-card" @click="ajouterArticle(stock)">
                    <div class="card-body p-3">
                      <div class="d-flex justify-content-between align-items-start">
                        <div>
                          <h6 class="mb-1">{{ getNomArticle(stock.idArticle) }}</h6>
                          <p class="text-sm text-muted mb-1">Stock: {{ stock.quantiteStock }} | {{ getNomSite(stock.idSite) }}</p>
                          <p class="text-sm text-success mb-0 fw-bold">{{ formatMontant(stock.prixVentHT) }}</p>
                        </div>
                        <button class="btn btn-sm btn-success">
                          <i class="material-symbols-rounded">add_shopping_cart</i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Panier et informations -->
        <div class="col-lg-5 mb-4">
          <div class="card h-100">
            <div class="card-header pb-0 d-flex justify-content-between align-items-center">
              <h6>Panier</h6>
              <button class="btn btn-sm btn-outline-danger" @click="viderPanier" v-if="ventesStore.panier.lignesCommandes.length > 0">
                <i class="material-symbols-rounded me-1">delete</i>
                Vider
              </button>
            </div>
            <div class="card-body">
              <!-- Liste des articles dans le panier -->
              <div v-if="ventesStore.panier.lignesCommandes.length === 0" class="text-center py-5">
                <i class="material-symbols-rounded text-muted" style="font-size: 48px;">shopping_cart</i>
                <p class="text-muted mt-2">Panier vide</p>
              </div>
              <div v-else>
                <div class="panier-item mb-3" v-for="(ligne, index) in ventesStore.panier.lignesCommandes" :key="index">
                  <div class="d-flex justify-content-between align-items-center">
                    <div class="flex-grow-1">
                      <h6 class="mb-1">{{ getNomArticleFromStock(ligne.idStock) }}</h6>
                      <div class="d-flex align-items-center">
                        <button class="btn btn-sm btn-outline-secondary" @click="diminuerQuantite(ligne)">
                          <i class="material-symbols-rounded">remove</i>
                        </button>
                        <input 
                          type="number" 
                          class="form-control form-control-sm mx-2 text-center" 
                          style="width: 60px;"
                          v-model="ligne.quantite"
                          @change="mettreAJourQuantite(ligne)"
                          min="1"
                        >
                        <button class="btn btn-sm btn-outline-secondary" @click="augmenterQuantite(ligne)">
                          <i class="material-symbols-rounded">add</i>
                        </button>
                      </div>
                      <p class="text-sm text-muted mb-0">{{ formatMontant(ligne.prixUnitaire) }} × {{ ligne.quantite }}</p>
                    </div>
                    <div class="text-end">
                      <p class="mb-1 fw-bold">{{ formatMontant(ligne.prixUnitaire * ligne.quantite) }}</p>
                      <button class="btn btn-sm btn-outline-danger" @click="retirerArticle(ligne.idStock)">
                        <i class="material-symbols-rounded">delete</i>
                      </button>
                    </div>
                  </div>
                  <hr class="horizontal dark mt-2 mb-0">
                </div>

                <!-- Résumé -->
                <div class="mt-4">
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-sm">Sous-total:</span>
                    <span class="text-sm fw-bold">{{ formatMontant(ventesStore.detailsPanier.sousTotal) }}</span>
                  </div>
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-sm">TVA:</span>
                    <span class="text-sm fw-bold">{{ formatMontant(ventesStore.detailsPanier.totalTVA) }}</span>
                  </div>
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-sm">Remise:</span>
                    <span class="text-sm fw-bold text-danger">-{{ formatMontant(ventesStore.detailsPanier.totalRemise) }}</span>
                  </div>
                  <hr class="horizontal dark">
                  <div class="d-flex justify-content-between">
                    <span class="fw-bold">Total:</span>
                    <span class="fw-bold text-success fs-5">{{ formatMontant(ventesStore.montantPanier) }}</span>
                  </div>
                </div>

                <!-- Boutons d'action -->
                <div class="mt-4">
                  <button 
                    class="btn btn-primary w-100 mb-2" 
                    @click="ouvrirModalClient"
                    :disabled="ventesStore.panier.lignesCommandes.length === 0"
                  >
                    <i class="material-symbols-rounded me-2">person_add</i>
                    Informations Client
                  </button>
                  <button 
                    class="btn btn-success w-100" 
                    @click="procederPaiement"
                    :disabled="!ventesStore.panierValide || ventesStore.isLoading"
                  >
                    <span v-if="ventesStore.isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    <i v-else class="material-symbols-rounded me-2">payment</i>
                    Procéder au Paiement
                  </button>
                  <div v-if="!ventesStore.panierValide && ventesStore.panier.lignesCommandes.length > 0" class="mt-2">
                    <p class="text-sm text-danger mb-1" v-for="(erreur, index) in ventesStore.erreursPanier" :key="index">
                      • {{ erreur }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Informations Client -->
    <div class="modal fade" id="clientModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="material-symbols-rounded me-2">person</i>
              Informations Client
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form>
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">Nom *</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.nom"
                    required
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Prénom</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.prenom"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Téléphone *</label>
                  <input 
                    type="tel" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.telephone"
                    required
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Email</label>
                  <input 
                    type="email" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.email"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Genre</label>
                  <select class="form-select" v-model="ventesStore.panier.client.genre">
                    <option value="">Sélectionner</option>
                    <option value="M">Masculin</option>
                    <option value="F">Féminin</option>
                  </select>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Date de Naissance</label>
                  <input 
                    type="date" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.dateNaissance"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Pièce d'Identité</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.pieceIdentite"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Province</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.province"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Ville</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.ville"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Commune</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.commune"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Quartier</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.quartier"
                  >
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Avenue</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    v-model="ventesStore.panier.client.avenue"
                  >
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
            <button type="button" class="btn btn-primary" @click="enregistrerClient">
              <i class="material-symbols-rounded me-2">save</i>
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Paiement -->
    <div class="modal fade" id="paiementModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="material-symbols-rounded me-2">payment</i>
              Paiement
            </h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-4 text-center">
              <h3 class="text-success">{{ formatMontant(ventesStore.montantPanier) }}</h3>
              <p class="text-muted">Montant à payer</p>
            </div>
            <form>
              <div class="mb-3">
                <label class="form-label">Mode de Paiement *</label>
                <select class="form-select" v-model="ventesStore.panier.paiement.modePaiement" required>
                  <option value="Espèces">Espèces</option>
                  <option value="Carte">Carte Bancaire</option>
                  <option value="Mobile Money">Mobile Money</option>
                  <option value="Virement">Virement</option>
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label">Référence de Paiement</label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="ventesStore.panier.paiement.referencePaiement"
                  placeholder="Numéro de transaction, référence..."
                >
              </div>
              <div class="mb-3">
                <label class="form-label">Libellé</label>
                <input 
                  type="text" 
                  class="form-control" 
                  v-model="ventesStore.panier.paiement.libellePaiement"
                  placeholder="Description du paiement"
                >
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
            <button 
              type="button" 
              class="btn btn-success" 
              @click="validerVente"
              :disabled="ventesStore.isLoading"
            >
              <span v-if="ventesStore.isLoading" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else class="material-symbols-rounded me-2">check_circle</i>
              Valider la Vente
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useVentesStore } from '@/store/ventes'
import { useStocksStore } from '@/store/stocks'
import { useArticlesStore } from '@/store/articles'
import { useSocieteStore } from '@/store/societe'
import { genererHTMLFacture, formatDatePrint, formatMontantPrint, getStatutLabel } from '@/utils/factureTemplate'
import Swal from 'sweetalert2'

const ventesStore = useVentesStore()
const stocksStore = useStocksStore()
const articlesStore = useArticlesStore()
const societeStore = useSocieteStore()

// State
const searchQuery = ref('')

// Computed
const stocksFiltres = computed(() => {
  let stocks = stocksStore.stocksActifs
  
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    stocks = stocks.filter(s => {
      const nomArticle = getNomArticle(s.idArticle).toLowerCase()
      const nomSite = getNomSite(s.idSite).toLowerCase()
      return s.idArticle.toString().includes(query) ||
             s.idStock.toString().includes(query) ||
             nomArticle.includes(query) ||
             nomSite.includes(query)
    })
  }
  
  // Filtrer uniquement les stocks disponibles
  return stocks.filter(s => s.quantiteStock > 0)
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

function getNomArticleFromStock(idStock) {
  const stock = stocksStore.stocks.find(s => s.idStock === idStock || s.id === idStock)
  if (stock) {
    return getNomArticle(stock.idArticle)
  }
  return `Stock #${idStock}`
}

function rechercherArticles() {
  // La recherche est gérée par le computed
}

function ajouterArticle(stock) {
  ventesStore.ajouterAuPanier({
    idStock: stock.idStock,
    quantite: 1,
    prixUnitaire: stock.prixVentHT,
    tva: 0,
    remise: 0
  })
  
  Swal.fire({
    icon: 'success',
    title: 'Article ajouté',
    text: 'L\'article a été ajouté au panier',
    timer: 1500,
    showConfirmButton: false
  })
}

function augmenterQuantite(ligne) {
  ligne.quantite = parseFloat(ligne.quantite) + 1
}

function diminuerQuantite(ligne) {
  if (ligne.quantite > 1) {
    ligne.quantite = parseFloat(ligne.quantite) - 1
  }
}

function mettreAJourQuantite(ligne) {
  if (ligne.quantite < 1) {
    ligne.quantite = 1
  }
}

function retirerArticle(idStock) {
  ventesStore.retirerDuPanier(idStock)
}

function viderPanier() {
  Swal.fire({
    title: 'Vider le panier ?',
    text: 'Tous les articles seront retirés',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, vider',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      ventesStore.viderPanier()
      Swal.fire('Panier vidé', '', 'success')
    }
  })
}

function ouvrirModalClient() {
  new bootstrap.Modal(document.getElementById('clientModal')).show()
}

function enregistrerClient() {
  bootstrap.Modal.getInstance(document.getElementById('clientModal')).hide()
  Swal.fire('Client enregistré', 'Les informations ont été sauvegardées', 'success')
}

function procederPaiement() {
  if (!ventesStore.panierValide) {
    Swal.fire({
      icon: 'error',
      title: 'Erreur',
      text: 'Veuillez remplir toutes les informations requises'
    })
    return
  }
  
  new bootstrap.Modal(document.getElementById('paiementModal')).show()
}

async function validerVente() {
  try {
    const venteResult = await ventesStore.validerVente()
    
    bootstrap.Modal.getInstance(document.getElementById('paiementModal')).hide()
    
    // Proposer d'imprimer la facture
    const result = await Swal.fire({
      icon: 'success',
      title: 'Vente validée !',
      html: `
        <p>La vente a été enregistrée avec succès.</p>
        <br>
        <p class="text-muted">Voulez-vous imprimer la facture maintenant ?</p>
      `,
      showCancelButton: true,
      confirmButtonText: '<i class="material-symbols-rounded me-1">print</i> Imprimer la facture',
      cancelButtonText: 'Plus tard',
      confirmButtonColor: '#17a2b8',
      cancelButtonColor: '#6c757d'
    })

    if (result.isConfirmed) {
      // Générer et imprimer la facture
      imprimerFactureVente(venteResult)
    }
  } catch (error) {
    Swal.fire({
      icon: 'error',
      title: 'Erreur',
      text: 'Impossible de valider la vente: ' + error.message
    })
  }
}

function imprimerFactureVente(vente) {
  console.log('🖨️ Impression de la facture pour la vente')
  
  // Récupérer les informations de la société
  const societe = societeStore.societe
  
  // Générer le numéro de facture
  const numeroFacture = genererNumeroFacture()
  
  // Calculer les montants
  const montantHT = ventesStore.montantPanier / 1.16 // Retirer la TVA
  const montantTVA = ventesStore.montantPanier - montantHT
  const montantTTC = ventesStore.montantPanier
  
  const facture = {
    numeroFacture,
    dateFacture: new Date().toISOString(),
    nomClient: clientSelectionne.value?.nom || 'Client Direct',
    emailClient: clientSelectionne.value?.email || '',
    telephoneClient: clientSelectionne.value?.telephone || '',
    montantHT,
    montantTVA,
    montantTTC,
    tauxTVA: 16,
    statut: 'payee',
    lignes: ventesStore.panier.map(item => ({
      nomArticle: getNomArticle(item.idArticle),
      quantite: item.quantite,
      prixUnitaire: item.prixVente,
      total: item.quantite * item.prixVente
    })),
    notes: ''
  }
  
  // Générer le HTML et imprimer
  const htmlFacture = genererHTMLFacture(facture, societe)
  
  const fenetreImpression = window.open('', '_blank', 'width=800,height=900')
  fenetreImpression.document.write(htmlFacture)
  fenetreImpression.document.close()
  
  setTimeout(() => {
    fenetreImpression.print()
  }, 500)
}

function genererNumeroFacture() {
  const date = new Date()
  const annee = date.getFullYear()
  const mois = String(date.getMonth() + 1).padStart(2, '0')
  const jour = String(date.getDate()).padStart(2, '0')
  const heure = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  
  return `FAC-${annee}${mois}${jour}-${heure}${minute}`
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
  await stocksStore.fetchStocks()
})
</script>

<style scoped>
.societe-ventes {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.article-card {
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.article-card:hover {
  border-color: #4CAF50;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.panier-item {
  padding: 10px;
  border-radius: 8px;
  background-color: #f8f9fa;
}

.form-control-sm {
  font-size: 0.875rem;
}
</style>
