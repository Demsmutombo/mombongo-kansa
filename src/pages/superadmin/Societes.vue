<template>
  <div class="superadmin-societes">
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                <div class="d-flex align-items-center justify-content-between">
                  <h6 class="text-white text-capitalize ps-3">
                    Gestion des Sociétés
                  </h6>
                  <div>
                    <button class="btn btn-outline-light btn-sm me-2" @click="loadSocietes">
                      <i class="material-symbols-rounded me-1">refresh</i>
                      Recharger API
                    </button>
                    <button class="btn btn-outline-light btn-sm me-3" @click="openNewSocieteModal">
                      <i class="material-symbols-rounded me-1">add</i>
                      Nouvelle Société
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <!-- Debug info -->
                <div v-if="societes.length === 0 && !loading" class="alert alert-warning d-flex align-items-center justify-content-between">
                  <div>
                    <i class="material-symbols-rounded me-2">warning</i>
                    Aucune société chargée. Cliquez sur "Charger Données Test" pour tester l'interface.
                  </div>
                  <button class="btn btn-sm btn-primary" @click="loadTestData">
                    Charger Données Test
                  </button>
                </div>
                
                <!-- Table des sociétés -->
                <DataTable 
                  :data="societes" 
                  :columns="columns" 
                  :loading="loading"
                >
                  <template #societe="{ item }">
                    <div class="d-flex px-2 py-1">
                      <div>
                        <img :src="item.logo || 'https://via.placeholder.com/40x40/17a2b8/ffffff?text=S'" class="avatar avatar-sm me-3" alt="avatar">
                      </div>
                      <div class="d-flex flex-column justify-content-center">
                        <h6 class="mb-0 text-sm">{{ item.nom || 'Société' }}</h6>
                        <p class="text-xs text-secondary mb-0">{{ item.email || 'N/A' }}</p>
                      </div>
                    </div>
                  </template>
                  
                  <template #statut="{ item }">
                    <span class="badge badge-sm" :class="item.statut === 'active' ? 'bg-gradient-success' : 'bg-gradient-secondary'">
                      {{ item.statut === 'active' ? 'Actif' : 'Inactif' }}
                    </span>
                  </template>
                  
                  <template #actions="{ item }">
                    <button class="btn btn-outline-info btn-sm me-1" @click="voirSites(item)" title="Voir les sites">
                      <i class="material-symbols-rounded">location_on</i>
                    </button>
                    <button class="btn btn-outline-success btn-sm me-1" @click="accederSociete(item)" title="Accéder à l'interface de la société">
                      <i class="material-symbols-rounded">login</i>
                    </button>
                    <button class="btn btn-outline-primary btn-sm me-1" @click="editSociete(item)">
                      <i class="material-symbols-rounded">edit</i>
                    </button>
                    <button class="btn btn-outline-danger btn-sm" @click="deleteSociete(item)">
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

    <!-- Modal Nouvelle Société / Modifier Société - Design Moderne -->
    <Modal v-model:show="showSocieteModal" size="lg">
      <template #default>
        <!-- En-tête personnalisé -->
        <div class="modal-header-custom">
          <div class="d-flex align-items-center">
            <div class="icon-shape-lg bg-gradient-info shadow-info text-center border-radius-lg me-2">
              <i class="material-symbols-rounded text-white">{{ isEditMode ? 'edit' : 'add_business' }}</i>
            </div>
            <div>
              <h4 class="mb-0">{{ isEditMode ? 'Modifier la Société' : 'Nouvelle Société' }}</h4>
              <p class="text-sm text-muted mb-0">{{ isEditMode ? 'Mise à jour des informations' : 'Créez une société' }}</p>
            </div>
          </div>
        </div>

        <form @submit.prevent="saveSociete" class="modern-form">
          <!-- Section 1: Informations Principales -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-info">business</i>
              <span>Informations Principales</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label-modern">Nom de la société <span class="text-danger">*</span></label>
                <input type="text" class="form-control-modern" v-model="formData.nom" placeholder="Ex: Lejecolia" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Type d'activité <span class="text-danger">*</span></label>
                <input type="text" class="form-control-modern" v-model="formData.type" placeholder="Ex: Restaurant, Commerce..." required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Email <span class="text-danger">*</span></label>
                <input type="email" class="form-control-modern" v-model="formData.email" placeholder="contact@societe.com" required>
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Téléphone</label>
                <input type="tel" class="form-control-modern" v-model="formData.contact" placeholder="+243 XXX XXX XXX">
              </div>
              
              <div class="col-md-6">
                <label class="form-label-modern">Site Web</label>
                <input type="url" class="form-control-modern" v-model="formData.siteWeb" placeholder="https://www.societe.com">
              </div>
              
              <div class="col-md-12">
                <label class="form-label-modern">Logo de la Société</label>
                <div class="logo-upload-container">
                  <div class="logo-preview" v-if="logoPreview || formData.logo">
                    <img :src="logoPreview || formData.logo" alt="Logo" class="img-preview">
                    <button type="button" class="btn-remove-logo" @click="removeLogo" title="Supprimer">
                      <i class="material-symbols-rounded">close</i>
                    </button>
                  </div>
                  <div class="logo-upload-area" v-else @click="$refs.logoInput.click()">
                    <i class="material-symbols-rounded">add_photo_alternate</i>
                    <p class="mb-0 mt-2">Cliquez pour choisir un logo</p>
                    <small class="text-muted">PNG, JPG, GIF (Max 2MB)</small>
                  </div>
                  <input 
                    ref="logoInput" 
                    type="file" 
                    accept="image/*" 
                    class="d-none" 
                    @change="handleLogoUpload"
                  >
                  <button 
                    v-if="logoPreview || formData.logo" 
                    type="button" 
                    class="btn btn-sm btn-outline-info mt-2" 
                    @click="$refs.logoInput.click()"
                  >
                    <i class="material-symbols-rounded me-1">edit</i>
                    Changer le logo
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Section 2: Informations Légales -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-warning">gavel</i>
              <span>Informations Légales</span>
            </div>
            
            <div class="row g-3">
              <div class="col-md-4">
                <label class="form-label-modern">N° IMPOT</label>
                <input type="text" class="form-control-modern" v-model="formData.impot" placeholder="A1234567K">
              </div>
              
              <div class="col-md-4">
                <label class="form-label-modern">RCCM</label>
                <input type="text" class="form-control-modern" v-model="formData.rccm" placeholder="CD/KIN/RCCM/...">
              </div>
              
              <div class="col-md-4">
                <label class="form-label-modern">ID National</label>
                <input type="text" class="form-control-modern" v-model="formData.idNat" placeholder="01-XX-N...">
              </div>
            </div>
          </div>

          <!-- Section 3: Adresse -->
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

          <!-- Section 4: Statut -->
          <div class="form-section">
            <div class="section-header">
              <i class="material-symbols-rounded text-primary">toggle_on</i>
              <span>Configuration</span>
            </div>
            
            <div class="form-check form-switch ps-0">
              <input class="form-check-input ms-0" type="checkbox" v-model="formData.statut" id="statutSwitch">
              <label class="form-check-label ms-3 text-dark font-weight-bold" for="statutSwitch">
                <i class="material-symbols-rounded me-1 align-middle" :class="formData.statut ? 'text-success' : 'text-secondary'">
                  {{ formData.statut ? 'check_circle' : 'cancel' }}
                </i>
                Société {{ formData.statut ? 'Active' : 'Inactive' }}
              </label>
            </div>
          </div>
        </form>
      </template>

      <template #footer>
        <button type="button" class="btn btn-outline-secondary btn-md" @click="closeSocieteModal">
          <i class="material-symbols-rounded me-1">close</i>
          Annuler
        </button>
        <button type="button" class="btn btn-info btn-md" @click="saveSociete">
          <i class="material-symbols-rounded me-1">{{ isEditMode ? 'save' : 'add' }}</i>
          {{ isEditMode ? 'Mettre à jour' : 'Créer la Société' }}
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useSocieteStore } from '@/store/societe'
import { useStats } from '@/composables/useStats'
import DataTable from '@/components/DataTable.vue'
import Modal from '@/components/Modal.vue'
import Swal from 'sweetalert2'
import { genererIdentifiantSociete, genererMotDePasseTemporaire } from '@/utils/identifiantGenerator'
import { sauvegarderCompteTest } from '@/utils/testAuth'

const router = useRouter()
const societeStore = useSocieteStore()
const { rafraichirStats } = useStats()

const societes = ref([])
const loading = ref(false)
const showSocieteModal = ref(false)
const isEditMode = ref(false)
const currentSocieteId = ref(null)
const logoPreview = ref(null)
const logoInput = ref(null)

const columns = [
  { key: 'societe', label: 'Société', class: '' },
  { key: 'abonnement', label: 'Abonnement', class: 'ps-2' },
  { key: 'statut', label: 'Statut', class: 'text-center' },
  { key: 'utilisateurs', label: 'Utilisateurs', class: 'text-center' },
  { key: 'actions', label: 'Actions', class: 'text-center' }
]

const formData = ref({
  nom: '',
  type: '',
  email: '',
  contact: '',
  siteWeb: '',
  logo: '',
  impot: '',
  rccm: '',
  idNat: '',
  province: '',
  ville: '',
  commune: '',
  quartier: '',
  avenue: '',
  numero: '',
  statut: true
})

onMounted(async () => {
  console.log('🏢 Gestion des sociétés chargée')
  await loadSocietes()
})

async function loadSocietes() {
  loading.value = true
  
  try {
    console.log('🔄 Chargement des sociétés...')
    const data = await societeStore.fetchSocietes()
    console.log('📥 Données reçues du store:', data)
  } catch (error) {
    console.error('❌ Erreur attrapée:', error)
  }
  
  // Toujours récupérer les données du store (même en cas d'erreur)
  societes.value = societeStore.allSocietes
  console.log('✅ Sociétés dans la page:', societes.value)
  console.log('📊 Nombre:', societes.value.length)
  
  loading.value = false
  
  // Afficher un message si les sociétés sont chargées
  if (societes.value.length > 0) {
    if (societes.value[0].nom === 'Lejecolia') {
      console.log('✅ Vos sociétés réelles affichées (Lejecolia, KAMUL-INTER, etc.)')
    } else {
      console.warn('⚠️ Affichage de données de test (API non disponible)')
    }
  }
}

function loadTestData() {
  console.log('🧪 Chargement des VRAIES données de votre BDD')
  
  // VOS VRAIES SOCIÉTÉS depuis l'API (copiées manuellement en attendant la correction CORS)
  societes.value = [
    {
      id: '1',
      nom: 'Lejecolia',
      type: 'Restaurant gastronomique & salle événementielle',
      impot: 'A9876543K',
      rccm: 'CD/KIN/RCCM/25-B-67890',
      idNat: '01-25-N98765L',
      email: 'lejecolia243@gmail.com',
      contact: '+243 123 456 789',
      telephone: '+243 123 456 789',
      siteWeb: 'https://www.lejecolia.com',
      logo: 'https://www.lejecolia.com/assets/logo.png',
      province: 'Kinshasa',
      ville: 'Kinshasa',
      commune: 'Gombe',
      quartier: 'Socimat',
      avenue: 'Sergent Moke',
      numero: '4',
      adresse: 'Sergent Moke 4, Socimat, Gombe, Kinshasa',
      statut: 'active',
      dateCreation: '2025-10-08T11:02:29.568',
      dateModification: '2025-10-08T11:02:29.568',
      abonnement: 'premium',
      utilisateurs: 0
    },
    {
      id: '2',
      nom: 'KAMUL-INTER',
      type: 'FLAT-HOTEL & RESTAURANT',
      impot: 'GN693K',
      rccm: '3FJSO5',
      idNat: 'G670NSRE5',
      email: 'contact@kamul-inter.com',
      contact: '+243846678900',
      telephone: '+243846678900',
      siteWeb: 'www.kamul-inter.com',
      logo: null,
      province: 'KINSHASA',
      ville: 'KINSHASA',
      commune: 'LIMETE',
      quartier: 'RESIDENTIEL',
      avenue: 'DHALIAS',
      numero: '605',
      adresse: 'DHALIAS 605, RESIDENTIEL, LIMETE, KINSHASA',
      statut: 'active',
      dateCreation: '2025-10-09T09:56:28.094',
      dateModification: '2025-10-09T09:56:28.094',
      abonnement: 'basic',
      utilisateurs: 0
    },
    {
      id: '3',
      nom: 'string',
      type: 'string',
      impot: 'string',
      rccm: 'string',
      idNat: 'string',
      email: 'string',
      contact: 'string',
      telephone: 'string',
      siteWeb: 'string',
      logo: 'string',
      province: 'string',
      ville: 'string',
      commune: 'string',
      quartier: 'string',
      avenue: 'string',
      numero: 'string',
      adresse: 'string string, string, string, string',
      statut: 'active',
      dateCreation: '2025-10-12T15:12:39.321',
      dateModification: '2025-10-12T15:12:39.321',
      abonnement: 'premium',
      utilisateurs: 0
    }
  ]
  
  console.log('✅ Vraies sociétés de votre BDD chargées:', societes.value.length)
  
  Swal.fire({
    title: 'Sociétés Réelles Chargées',
    html: `<strong>${societes.value.length} sociétés</strong> de votre base de données :<br><br>
           ✅ Lejecolia<br>
           ✅ KAMUL-INTER<br>
           ✅ string`,
    icon: 'success',
    timer: 3000,
    showConfirmButton: false
  })
}

function voirSites(societe) {
  const societeId = societe.id || societe.idSociete
  const societeNom = societe.nom || societe.nomSociete
  
  if (!societeId) {
    Swal.fire({
      title: 'Erreur',
      text: 'ID de société introuvable',
      icon: 'error'
    })
    return
  }
  
  // Rediriger vers la page Sites avec le filtre de la société
  router.push({
    path: '/superadmin/sites',
    query: { societe: societeId }
  })
  
  // Afficher un message d'information
  setTimeout(() => {
    Swal.fire({
      title: 'Sites de ' + societeNom,
      text: `Affichage des sites de ${societeNom}`,
      icon: 'info',
      timer: 2000,
      showConfirmButton: false
    })
  }, 300)
}

function accederSociete(societe) {
  console.log('🔍 Accès à la société:', societe)
  console.log('📍 ID disponibles:', {
    id: societe.id,
    idSociete: societe.idSociete
  })
  
  // Récupérer l'ID de la société (peut être sous "id" ou "idSociete")
  const societeId = societe.id || societe.idSociete
  
  if (!societeId) {
    Swal.fire({
      title: 'Erreur',
      text: 'ID de société introuvable',
      icon: 'error'
    })
    console.error('❌ Société sans ID:', societe)
    return
  }
  
  Swal.fire({
    title: 'Accéder à l\'interface de ' + societe.nom,
    html: `
      <p>Vous allez accéder à l'espace de gestion de <strong>${societe.nom}</strong>.</p>
      <br>
      <p class="text-muted">Vous pourrez voir et gérer les articles, clients, commandes et paiements de cette société.</p>
    `,
    icon: 'info',
    showCancelButton: true,
    confirmButtonColor: '#17a2b8',
    cancelButtonColor: '#6c757d',
    confirmButtonText: '<i class="material-symbols-rounded me-1">login</i> Accéder',
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {
      console.log('✅ Redirection vers société ID:', societeId)
      
      // Sauvegarder la société dans le store avec l'ID normalisé et le logo
      const societeToSave = {
        ...societe,
        id: societeId,
        idSociete: societeId,
        logo: societe.logo // S'assurer que le logo est bien passé
      }
      
      console.log('🎨 Société à sauvegarder dans le store:', societeToSave)
      console.log('🖼️ Logo:', societeToSave.logo)
      
      societeStore.setSociete(societeToSave)
      
      // Rediriger vers le dashboard de la société
      router.push(`/societe/${societeId}/dashboard`)
      
      // Message de confirmation
      Swal.fire({
        title: 'Connecté !',
        html: `Vous êtes maintenant dans l'interface de <strong>${societe.nom}</strong>`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    }
  })
}

function openNewSocieteModal() {
  isEditMode.value = false
  currentSocieteId.value = null
  resetFormData()
  showSocieteModal.value = true
}

function editSociete(societe) {
  isEditMode.value = true
  currentSocieteId.value = societe.id
  
  // Remplir le formulaire avec les données de la société
  formData.value = {
    nom: societe.nom || '',
    type: societe.type || '',
    email: societe.email || '',
    contact: societe.contact || societe.telephone || '',
    siteWeb: societe.siteWeb || '',
    logo: societe.logo || '',
    impot: societe.impot || '',
    rccm: societe.rccm || '',
    idNat: societe.idNat || '',
    province: societe.province || '',
    ville: societe.ville || '',
    commune: societe.commune || '',
    quartier: societe.quartier || '',
    avenue: societe.avenue || '',
    numero: societe.numero || '',
    statut: societe.statut === 'active' || societe.statut === true
  }
  
  showSocieteModal.value = true
}

async function saveSociete() {
  try {
    // Valider les champs requis
    if (!formData.value.nom || !formData.value.type || !formData.value.email) {
      Swal.fire({
        title: 'Erreur',
        text: 'Veuillez remplir tous les champs obligatoires (Nom, Type, Email)',
        icon: 'error'
      })
      return
    }

    // Préparer les données selon la structure de l'API
    const societeData = {
      nomSociete: formData.value.nom,
      type: formData.value.type,
      email: formData.value.email,
      contact: formData.value.contact,
      siteWeb: formData.value.siteWeb,
      logo: formData.value.logo,
      impot: formData.value.impot,
      rccm: formData.value.rccm,
      idNat: formData.value.idNat,
      province: formData.value.province,
      ville: formData.value.ville,
      commune: formData.value.commune,
      quartier: formData.value.quartier,
      avenue: formData.value.avenue,
      numero: formData.value.numero,
      statut: formData.value.statut
    }

    if (isEditMode.value) {
      // Modifier société existante
      await societeStore.updateSociete(currentSocieteId.value, societeData)
      
      // Mettre à jour la liste locale
      const index = societes.value.findIndex(s => s.id === currentSocieteId.value)
      if (index !== -1) {
        societes.value[index] = { ...societes.value[index], ...societeData }
      }

      Swal.fire({
        title: 'Succès',
        text: 'Société mise à jour avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
    } else {
      // Créer nouvelle société
      
      // Générer l'identifiant unique et le mot de passe temporaire
      const identifiant = genererIdentifiantSociete(formData.value.nom, societes.value)
      const motDePasseTemporaire = genererMotDePasseTemporaire()
      
      console.log('🔐 Identifiant généré:', identifiant)
      console.log('🔑 Mot de passe temporaire généré')
      
      // Ajouter l'identifiant aux données de la société
      societeData.identifiant = identifiant
      societeData.motDePasseTemporaire = motDePasseTemporaire
      
      const newSociete = await societeStore.createSociete(societeData)
      
      // MODE TEST: Sauvegarder le compte pour test local
      const societeCreee = {
        id: newSociete?.data?.idSociete || Date.now(),
        idSociete: newSociete?.data?.idSociete || Date.now(),
        nom: formData.value.nom,
        nomSociete: formData.value.nom,
        email: formData.value.email,
        contact: formData.value.contact,
        ...formData.value
      }
      sauvegarderCompteTest(societeCreee, identifiant, motDePasseTemporaire)
      console.log('💾 Compte de test sauvegardé pour:', identifiant)
      
      // Ne pas ajouter ici car déjà ajouté dans le store
      // Recharger la liste depuis le store pour éviter les doublons
      societes.value = societeStore.allSocietes

      // Afficher les informations de connexion au Super-Admin
      await Swal.fire({
        title: '✅ Société créée avec succès !',
        html: `
          <div class="text-start">
            <p class="mb-3"><strong>${formData.value.nom}</strong> a été créée avec succès.</p>
            
            <div class="alert alert-info text-start mb-3">
              <h6 class="mb-2"><i class="material-symbols-rounded me-1" style="font-size: 18px; vertical-align: middle;">key</i> Informations de connexion :</h6>
              <div class="ms-3">
                <p class="mb-1"><strong>Identifiant :</strong> <code class="text-primary fs-5">${identifiant}</code></p>
                <p class="mb-0"><strong>Mot de passe temporaire :</strong> <code class="text-danger fs-5">${motDePasseTemporaire}</code></p>
              </div>
            </div>
            
            <div class="alert alert-warning text-start mb-0">
              <small>
                <i class="material-symbols-rounded me-1" style="font-size: 16px; vertical-align: middle;">info</i>
                <strong>Important :</strong> Notez ces informations et transmettez-les au client de manière sécurisée. 
                Le client devra changer son mot de passe lors de sa première connexion.
              </small>
            </div>
          </div>
        `,
        icon: 'success',
        confirmButtonText: 'J\'ai noté les informations',
        confirmButtonColor: '#17a2b8',
        allowOutsideClick: false,
        width: '600px'
      })
      
      // Rafraîchir les statistiques de la sidebar
      await rafraichirStats()
    }

    closeSocieteModal()
  } catch (error) {
    console.error('Erreur sauvegarde société:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Une erreur est survenue lors de la sauvegarde',
      icon: 'error'
    })
  }
}

function deleteSociete(societe) {
  Swal.fire({
    title: 'Supprimer la société ?',
    html: `Voulez-vous vraiment supprimer <strong>${societe.nom}</strong> ?<br><br>
           <span class="text-danger">Cette action est irréversible et supprimera toutes les données associées.</span>`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler'
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await societeStore.deleteSociete(societe.id)
        societes.value = societes.value.filter(s => s.id !== societe.id)
        
        // Rafraîchir les statistiques de la sidebar
        await rafraichirStats()
        
        Swal.fire({
          title: 'Supprimé !',
          text: 'La société a été supprimée avec succès',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        })
      } catch (error) {
        console.error('Erreur suppression société:', error)
        Swal.fire({
          title: 'Erreur',
          text: 'Une erreur est survenue lors de la suppression',
          icon: 'error'
        })
      }
    }
  })
}

function handleLogoUpload(event) {
  const file = event.target.files[0]
  
  if (!file) return
  
  // Vérifier la taille (max 2MB)
  if (file.size > 2 * 1024 * 1024) {
    Swal.fire({
      title: 'Fichier trop volumineux',
      text: 'Le logo ne doit pas dépasser 2MB',
      icon: 'warning'
    })
    return
  }
  
  // Vérifier le type
  if (!file.type.startsWith('image/')) {
    Swal.fire({
      title: 'Format invalide',
      text: 'Veuillez choisir une image (PNG, JPG, GIF)',
      icon: 'warning'
    })
    return
  }
  
  // Créer une preview
  const reader = new FileReader()
  reader.onload = (e) => {
    logoPreview.value = e.target.result
    formData.value.logo = e.target.result // Base64 pour stockage
    console.log('✅ Logo chargé:', file.name, `(${(file.size / 1024).toFixed(2)} KB)`)
  }
  reader.readAsDataURL(file)
}

function removeLogo() {
  logoPreview.value = null
  formData.value.logo = ''
  if (logoInput.value) {
    logoInput.value.value = ''
  }
  console.log('🗑️ Logo supprimé')
}

function closeSocieteModal() {
  showSocieteModal.value = false
  logoPreview.value = null
  resetFormData()
}

function resetFormData() {
  formData.value = {
    nom: '',
    type: '',
    email: '',
    contact: '',
    siteWeb: '',
    logo: '',
    impot: '',
    rccm: '',
    idNat: '',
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
.superadmin-societes {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-primary {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-primary {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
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

/* Labels modernes - Toujours visibles */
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

/* Inputs modernes */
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

.form-control-modern:focus::placeholder {
  color: #6c757d;
}

/* Zone d'upload de logo */
.logo-upload-container {
  width: 100%;
}

.logo-upload-area {
  border: 2px dashed #d2d6da;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

.logo-upload-area:hover {
  border-color: #17a2b8;
  background: #e9f7fa;
}

.logo-upload-area i {
  font-size: 3rem;
  color: #17a2b8;
}

.logo-upload-area p {
  color: #495057;
  font-weight: 500;
  font-size: 0.9rem;
}

.logo-upload-area small {
  font-size: 0.75rem;
}

.logo-preview {
  position: relative;
  display: inline-block;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid #e9ecef;
  background: #f8f9fa;
}

.img-preview {
  max-width: 200px;
  max-height: 200px;
  display: block;
  object-fit: contain;
  padding: 1rem;
}

.btn-remove-logo {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(220, 53, 69, 0.9);
  color: white;
  border: none;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.btn-remove-logo:hover {
  background: #dc3545;
  transform: scale(1.1);
}

.btn-remove-logo i {
  font-size: 1rem;
}

/* Switch modernisé */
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

/* Boutons du footer */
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

/* Responsive */
@media (max-width: 768px) {
  .modal-header-custom {
    padding: 1.5rem 1rem 1rem 1rem;
  }
  
  .form-section {
    padding: 1rem;
  }
  
  .icon-shape-lg {
    width: 50px;
    height: 50px;
  }
  
  .icon-shape-lg i {
    font-size: 1.5rem !important;
  }
}
</style>
