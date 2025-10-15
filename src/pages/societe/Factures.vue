<template>
  <div class="factures-page">
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    <i class="material-symbols-rounded me-2">receipt_long</i>
                    Gestion des Factures
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadFactures">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Recharger
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewFactureModal">
                      <i class="material-symbols-rounded me-1">add</i>
                      Nouvelle Facture
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <!-- Filtres -->
              <div class="px-4 pb-3">
                <div class="row">
                  <div class="col-md-3">
                    <label class="form-label-modern">Statut</label>
                    <select class="form-control-modern" v-model="filtreStatut" @change="filtrerFactures">
                      <option value="">Tous</option>
                      <option value="emise">Émise</option>
                      <option value="payee">Payée</option>
                      <option value="annulee">Annulée</option>
                    </select>
                  </div>
                  <div class="col-md-3">
                    <label class="form-label-modern">Date début</label>
                    <input type="date" class="form-control-modern" v-model="dateDebut" @change="filtrerFactures">
                  </div>
                  <div class="col-md-3">
                    <label class="form-label-modern">Date fin</label>
                    <input type="date" class="form-control-modern" v-model="dateFin" @change="filtrerFactures">
                  </div>
                  <div class="col-md-3">
                    <label class="form-label-modern">Rechercher</label>
                    <input type="text" class="form-control-modern" v-model="searchQuery" placeholder="N° facture, client...">
                  </div>
                </div>
              </div>

              <div class="p-4 pt-0">
                <!-- Statistiques rapides -->
                <div class="row mb-3">
                  <div class="col-md-3">
                    <div class="mini-stats-card bg-gradient-info">
                      <div class="d-flex align-items-center">
                        <i class="material-symbols-rounded text-white">receipt</i>
                        <div class="ms-3">
                          <div class="text-white text-xs">Total Factures</div>
                          <div class="text-white font-weight-bold">{{ facturesFiltrees.length }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="mini-stats-card bg-gradient-success">
                      <div class="d-flex align-items-center">
                        <i class="material-symbols-rounded text-white">paid</i>
                        <div class="ms-3">
                          <div class="text-white text-xs">Payées</div>
                          <div class="text-white font-weight-bold">{{ facturesPayees }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="mini-stats-card bg-gradient-warning">
                      <div class="d-flex align-items-center">
                        <i class="material-symbols-rounded text-white">pending</i>
                        <div class="ms-3">
                          <div class="text-white text-xs">En Attente</div>
                          <div class="text-white font-weight-bold">{{ facturesEnAttente }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-3">
                    <div class="mini-stats-card bg-gradient-dark">
                      <div class="d-flex align-items-center">
                        <i class="material-symbols-rounded text-white">attach_money</i>
                        <div class="ms-3">
                          <div class="text-white text-xs">Total TTC</div>
                          <div class="text-white font-weight-bold">{{ formatMontant(totalTTC) }} FC</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Table des factures -->
                <DataTable 
                  :data="facturesFiltrees" 
                  :columns="columns" 
                  :loading="loading"
                >
                  <template #facture="{ item }">
                    <div class="d-flex flex-column">
                      <h6 class="mb-0 text-sm">{{ item.numeroFacture }}</h6>
                      <p class="text-xs text-secondary mb-0">{{ formatDate(item.dateFacture) }}</p>
                    </div>
                  </template>
                  
                  <template #client="{ item }">
                    <span class="text-sm">{{ item.nomClient || 'N/A' }}</span>
                  </template>
                  
                  <template #montant="{ item }">
                    <div class="d-flex flex-column">
                      <span class="text-sm font-weight-bold">{{ formatMontant(item.montantTTC) }} FC</span>
                      <small class="text-xs text-secondary">HT: {{ formatMontant(item.montantHT) }} FC</small>
                    </div>
                  </template>
                  
                  <template #statut="{ item }">
                    <span class="badge badge-sm" :class="getBadgeClass(item.statut)">
                      {{ getStatutLabel(item.statut) }}
                    </span>
                  </template>
                  
                  <template #actions="{ item }">
                    <button class="btn btn-outline-info btn-sm me-1" @click="imprimerFacture(item)" title="Imprimer">
                      <i class="material-symbols-rounded">print</i>
                    </button>
                    <button class="btn btn-outline-primary btn-sm me-1" @click="voirFacture(item)" title="Voir détails">
                      <i class="material-symbols-rounded">visibility</i>
                    </button>
                    <button 
                      v-if="item.statut === 'emise'" 
                      class="btn btn-outline-success btn-sm me-1" 
                      @click="marquerPayee(item)" 
                      title="Marquer comme payée"
                    >
                      <i class="material-symbols-rounded">check_circle</i>
                    </button>
                    <button 
                      v-if="item.statut !== 'annulee'" 
                      class="btn btn-outline-danger btn-sm" 
                      @click="annulerFacture(item)" 
                      title="Annuler"
                    >
                      <i class="material-symbols-rounded">cancel</i>
                    </button>
                  </template>
                </DataTable>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Détails Facture -->
    <Modal v-model:show="showDetailsModal" size="lg">
      <template #default>
        <div class="modal-header-custom">
          <h4 class="mb-0">
            <i class="material-symbols-rounded me-2">receipt_long</i>
            Facture {{ factureSelectionnee?.numeroFacture }}
          </h4>
        </div>

        <div v-if="factureSelectionnee" class="p-3">
          <!-- Informations client -->
          <div class="row mb-3">
            <div class="col-md-6">
              <h6>Client</h6>
              <p class="mb-0">{{ factureSelectionnee.nomClient }}</p>
              <small class="text-secondary">{{ factureSelectionnee.emailClient }}</small>
            </div>
            <div class="col-md-6 text-end">
              <h6>Date</h6>
              <p class="mb-0">{{ formatDate(factureSelectionnee.dateFacture) }}</p>
              <span class="badge" :class="getBadgeClass(factureSelectionnee.statut)">
                {{ getStatutLabel(factureSelectionnee.statut) }}
              </span>
            </div>
          </div>

          <!-- Lignes de facturation -->
          <div class="table-responsive">
            <table class="table table-sm">
              <thead>
                <tr>
                  <th>Article</th>
                  <th class="text-center">Qté</th>
                  <th class="text-end">Prix Unit.</th>
                  <th class="text-end">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="ligne in factureSelectionnee.lignes" :key="ligne.id">
                  <td>{{ ligne.nomArticle }}</td>
                  <td class="text-center">{{ ligne.quantite }}</td>
                  <td class="text-end">{{ formatMontant(ligne.prixUnitaire) }} FC</td>
                  <td class="text-end font-weight-bold">{{ formatMontant(ligne.total) }} FC</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="3" class="text-end"><strong>Montant HT</strong></td>
                  <td class="text-end"><strong>{{ formatMontant(factureSelectionnee.montantHT) }} FC</strong></td>
                </tr>
                <tr>
                  <td colspan="3" class="text-end">TVA ({{ factureSelectionnee.tauxTVA }}%)</td>
                  <td class="text-end">{{ formatMontant(factureSelectionnee.montantTVA) }} FC</td>
                </tr>
                <tr class="bg-light">
                  <td colspan="3" class="text-end"><strong class="text-primary">TOTAL TTC</strong></td>
                  <td class="text-end"><strong class="text-primary fs-5">{{ formatMontant(factureSelectionnee.montantTTC) }} FC</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <!-- Notes -->
          <div v-if="factureSelectionnee.notes" class="mt-3">
            <h6>Notes</h6>
            <p class="text-sm">{{ factureSelectionnee.notes }}</p>
          </div>
        </div>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="showDetailsModal = false">
          <i class="material-symbols-rounded me-1">close</i>
          Fermer
        </button>
        <button type="button" class="btn btn-info btn-md" @click="imprimerFacture(factureSelectionnee)">
          <i class="material-symbols-rounded me-1">print</i>
          Imprimer
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useSocieteStore } from '@/store/societe'
import facturesApi from '@/api/factures'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'

const societeStore = useSocieteStore()

const factures = ref([])
const loading = ref(false)
const showDetailsModal = ref(false)
const factureSelectionnee = ref(null)

const filtreStatut = ref('')
const dateDebut = ref('')
const dateFin = ref('')
const searchQuery = ref('')

const columns = [
  { key: 'facture', label: 'Facture', class: '' },
  { key: 'client', label: 'Client', class: 'ps-2' },
  { key: 'montant', label: 'Montant', class: 'text-end' },
  { key: 'statut', label: 'Statut', class: 'text-center' },
  { key: 'actions', label: 'Actions', class: 'text-center' }
]

onMounted(async () => {
  await loadFactures()
})

// Factures filtrées
const facturesFiltrees = computed(() => {
  let result = factures.value

  // Filtre par statut
  if (filtreStatut.value) {
    result = result.filter(f => f.statut === filtreStatut.value)
  }

  // Filtre par recherche
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(f =>
      f.numeroFacture.toLowerCase().includes(query) ||
      (f.nomClient && f.nomClient.toLowerCase().includes(query))
    )
  }

  return result
})

// Statistiques calculées
const facturesPayees = computed(() => 
  facturesFiltrees.value.filter(f => f.statut === 'payee').length
)

const facturesEnAttente = computed(() => 
  facturesFiltrees.value.filter(f => f.statut === 'emise').length
)

const totalTTC = computed(() => 
  facturesFiltrees.value
    .filter(f => f.statut !== 'annulee')
    .reduce((sum, f) => sum + (f.montantTTC || 0), 0)
)

async function loadFactures() {
  loading.value = true
  
  try {
    const response = await facturesApi.getFactures()
    factures.value = response.data
    console.log('✅ Factures chargées:', factures.value.length)
  } catch (error) {
    console.error('❌ Erreur chargement factures:', error)
    
    // Mode test - Données de démonstration
    factures.value = [
      {
        id: 1,
        numeroFacture: 'FAC-202510-0001',
        dateFacture: new Date().toISOString(),
        nomClient: 'Client Test',
        emailClient: 'client@test.com',
        montantHT: 100000,
        montantTVA: 16000,
        montantTTC: 116000,
        tauxTVA: 16,
        statut: 'emise',
        lignes: [
          {
            id: 1,
            nomArticle: 'Article 1',
            quantite: 2,
            prixUnitaire: 50000,
            total: 100000
          }
        ]
      }
    ]
  }
  
  loading.value = false
}

function filtrerFactures() {
  // Les filtres sont appliqués via le computed facturesFiltrees
  console.log('🔍 Filtres appliqués')
}

function openNewFactureModal() {
  Swal.fire({
    title: 'Créer une facture',
    text: 'Les factures sont générées automatiquement après une vente. Voulez-vous créer une vente ?',
    icon: 'info',
    showCancelButton: true,
    confirmButtonText: 'Oui, créer une vente',
    cancelButtonText: 'Annuler',
    confirmButtonColor: '#17a2b8'
  }).then((result) => {
    if (result.isConfirmed) {
      // Rediriger vers la page Ventes
      window.location.href = '/societe/' + societeStore.societe.id + '/ventes'
    }
  })
}

function voirFacture(facture) {
  factureSelectionnee.value = facture
  showDetailsModal.value = true
}

function imprimerFacture(facture) {
  console.log('🖨️ Impression de la facture:', facture.numeroFacture)
  
  // Générer le HTML de la facture
  const htmlFacture = genererHTMLFacture(facture)
  
  // Ouvrir une fenêtre d'impression
  const fenetreImpression = window.open('', '_blank', 'width=800,height=900')
  fenetreImpression.document.write(htmlFacture)
  fenetreImpression.document.close()
  
  // Attendre le chargement puis imprimer
  setTimeout(() => {
    fenetreImpression.print()
  }, 500)
}

function genererHTMLFacture(facture) {
  const societe = societeStore.societe
  
  return `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Facture ${facture.numeroFacture}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            padding: 40px;
            color: #333;
        }
        
        .facture {
            max-width: 800px;
            margin: 0 auto;
            border: 2px solid #17a2b8;
            padding: 30px;
        }
        
        .header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #17a2b8;
        }
        
        .logo-section {
            flex: 1;
        }
        
        .logo-section h1 {
            color: #17a2b8;
            font-size: 28px;
            margin-bottom: 5px;
        }
        
        .facture-info {
            text-align: right;
        }
        
        .facture-numero {
            font-size: 24px;
            color: #17a2b8;
            font-weight: bold;
            margin-bottom: 5px;
        }
        
        .info-section {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
        }
        
        .info-box {
            flex: 1;
        }
        
        .info-box h3 {
            color: #17a2b8;
            font-size: 14px;
            margin-bottom: 10px;
            text-transform: uppercase;
        }
        
        .info-box p {
            margin: 3px 0;
            font-size: 13px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        
        th {
            background: #17a2b8;
            color: white;
            padding: 12px;
            text-align: left;
            font-size: 13px;
        }
        
        td {
            padding: 10px 12px;
            border-bottom: 1px solid #ddd;
            font-size: 13px;
        }
        
        .text-center {
            text-align: center;
        }
        
        .text-end {
            text-align: right;
        }
        
        .totaux {
            margin-top: 20px;
            text-align: right;
        }
        
        .totaux table {
            margin-left: auto;
            width: 300px;
        }
        
        .totaux td {
            padding: 8px;
            border: none;
        }
        
        .total-ttc {
            background: #f8f9fa;
            font-size: 18px;
            font-weight: bold;
            color: #17a2b8;
        }
        
        .footer {
            margin-top: 40px;
            padding-top: 20px;
            border-top: 2px solid #ddd;
            text-align: center;
            font-size: 12px;
            color: #666;
        }
        
        .notes {
            margin-top: 20px;
            padding: 15px;
            background: #f8f9fa;
            border-left: 4px solid #17a2b8;
        }
        
        .notes h4 {
            color: #17a2b8;
            font-size: 14px;
            margin-bottom: 10px;
        }
        
        @media print {
            body {
                padding: 0;
            }
            
            .facture {
                border: none;
                padding: 0;
            }
        }
    </style>
</head>
<body>
    <div class="facture">
        <!-- En-tête -->
        <div class="header">
            <div class="logo-section">
                <h1>${societe?.nomSociete || 'Société'}</h1>
                <p>${societe?.email || ''}</p>
                <p>${societe?.contact || ''}</p>
                <p>${societe?.adresse || ''}</p>
            </div>
            <div class="facture-info">
                <div class="facture-numero">${facture.numeroFacture}</div>
                <p>Date: ${formatDate(facture.dateFacture)}</p>
                <p>Statut: <strong>${getStatutLabel(facture.statut)}</strong></p>
            </div>
        </div>

        <!-- Informations Client et Société -->
        <div class="info-section">
            <div class="info-box">
                <h3>Facturé à</h3>
                <p><strong>${facture.nomClient || 'N/A'}</strong></p>
                <p>${facture.emailClient || ''}</p>
                <p>${facture.telephoneClient || ''}</p>
            </div>
            <div class="info-box" style="text-align: right;">
                <h3>Informations légales</h3>
                <p>RCCM: ${societe?.rccm || 'N/A'}</p>
                <p>ID NAT: ${societe?.idNat || 'N/A'}</p>
                <p>N° IMPOT: ${societe?.impot || 'N/A'}</p>
            </div>
        </div>

        <!-- Tableau des articles -->
        <table>
            <thead>
                <tr>
                    <th>Désignation</th>
                    <th class="text-center">Quantité</th>
                    <th class="text-end">Prix Unitaire</th>
                    <th class="text-end">Total</th>
                </tr>
            </thead>
            <tbody>
                ${facture.lignes?.map(ligne => `
                    <tr>
                        <td>${ligne.nomArticle}</td>
                        <td class="text-center">${ligne.quantite}</td>
                        <td class="text-end">${formatMontant(ligne.prixUnitaire)} FC</td>
                        <td class="text-end">${formatMontant(ligne.total)} FC</td>
                    </tr>
                `).join('') || '<tr><td colspan="4">Aucune ligne</td></tr>'}
            </tbody>
        </table>

        <!-- Totaux -->
        <div class="totaux">
            <table>
                <tr>
                    <td><strong>Montant HT</strong></td>
                    <td class="text-end"><strong>${formatMontant(facture.montantHT)} FC</strong></td>
                </tr>
                <tr>
                    <td>TVA (${facture.tauxTVA}%)</td>
                    <td class="text-end">${formatMontant(facture.montantTVA)} FC</td>
                </tr>
                <tr class="total-ttc">
                    <td><strong>TOTAL TTC</strong></td>
                    <td class="text-end"><strong>${formatMontant(facture.montantTTC)} FC</strong></td>
                </tr>
            </table>
        </div>

        <!-- Notes -->
        ${facture.notes ? `
            <div class="notes">
                <h4>Notes</h4>
                <p>${facture.notes}</p>
            </div>
        ` : ''}

        <!-- Footer -->
        <div class="footer">
            <p>Merci de votre confiance !</p>
            <p>${societe?.nomSociete || 'Société'} - ${societe?.contact || ''}</p>
            <p>Cette facture a été générée électroniquement par Mombongo</p>
        </div>
    </div>
</body>
</html>
  `
}

async function marquerPayee(facture) {
  try {
    await facturesApi.marquerPayee(facture.id)
    facture.statut = 'payee'
    
    Swal.fire({
      title: 'Succès',
      text: 'Facture marquée comme payée',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false
    })
  } catch (error) {
    console.error('Erreur:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Impossible de marquer la facture comme payée',
      icon: 'error'
    })
  }
}

async function annulerFacture(facture) {
  const result = await Swal.fire({
    title: 'Annuler la facture ?',
    text: `Voulez-vous annuler la facture ${facture.numeroFacture} ?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Oui, annuler',
    cancelButtonText: 'Non'
  })

  if (result.isConfirmed) {
    try {
      await facturesApi.annulerFacture(facture.id)
      facture.statut = 'annulee'
      
      Swal.fire({
        title: 'Annulée',
        text: 'La facture a été annulée',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } catch (error) {
      console.error('Erreur:', error)
      Swal.fire({
        title: 'Erreur',
        text: 'Impossible d\'annuler la facture',
        icon: 'error'
      })
    }
  }
}

function formatMontant(montant) {
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(montant || 0)
}

function formatDate(date) {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function getBadgeClass(statut) {
  switch (statut) {
    case 'payee': return 'bg-gradient-success'
    case 'emise': return 'bg-gradient-warning'
    case 'annulee': return 'bg-gradient-secondary'
    default: return 'bg-gradient-info'
  }
}

function getStatutLabel(statut) {
  switch (statut) {
    case 'payee': return 'Payée'
    case 'emise': return 'Émise'
    case 'annulee': return 'Annulée'
    default: return statut
  }
}
</script>

<style scoped>
.factures-page {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-primary {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-primary {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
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

/* Mini Stats Cards */
.mini-stats-card {
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 0.5rem;
}

.mini-stats-card i {
  font-size: 2rem;
  opacity: 0.8;
}

.bg-gradient-info {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.bg-gradient-success {
  background: linear-gradient(195deg, #28a745 0%, #20873a 100%);
}

.bg-gradient-warning {
  background: linear-gradient(195deg, #ffc107 0%, #ff9800 100%);
}

.bg-gradient-dark {
  background: linear-gradient(195deg, #344767 0%, #1a2035 100%);
}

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

.btn-md {
  padding: 0.625rem 1.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  border-radius: 8px;
}
</style>

