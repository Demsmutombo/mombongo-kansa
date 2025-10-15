<template>
  <div class="societe-layout">
    <!-- Sidebar -->
    <aside class="sidenav navbar navbar-vertical navbar-expand-xs border-0 border-radius-xl my-3 fixed-start ms-3 bg-white" id="sidenav-main">
      <div class="sidenav-header">
        <i class="fas fa-times p-3 cursor-pointer text-secondary opacity-5 position-absolute end-0 top-0 d-none d-xl-none" aria-hidden="true" id="iconSidenav"></i>
        <div class="text-center w-100">
          <img 
            :src="societe?.logo || '/assets/img/logo-ct-dark.png'" 
            class="navbar-brand-img" 
            :alt="societe?.nom || 'Logo société'"
            @error="handleLogoError"
          >
          <h6 class="mt-3 mb-0 text-white font-weight-bold">{{ societe?.nom || 'Société' }}</h6>
          <p class="text-xs text-white-50 mb-0">{{ societe?.type || 'Gestion' }}</p>
        </div>
        <div v-if="isSuperAdmin" class="text-center mt-3">
          <span class="badge bg-gradient-warning text-white">
            <i class="material-symbols-rounded me-1" style="font-size: 14px;">admin_panel_settings</i>
            Mode SuperAdmin
          </span>
        </div>
      </div>
      <hr class="horizontal dark mt-0">
      <div class="collapse navbar-collapse w-auto" id="sidenav-collapse-main">
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/dashboard`" class="nav-link" :class="{ active: $route.path.includes('/dashboard') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">dashboard</i>
              </div>
              <span class="nav-link-text ms-1">Dashboard</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/articles`" class="nav-link" :class="{ active: $route.path.includes('/articles') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">inventory_2</i>
              </div>
              <span class="nav-link-text ms-1">Articles</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/clients`" class="nav-link" :class="{ active: $route.path.includes('/clients') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">people</i>
              </div>
              <span class="nav-link-text ms-1">Clients</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/commandes`" class="nav-link" :class="{ active: $route.path.includes('/commandes') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">shopping_cart</i>
              </div>
              <span class="nav-link-text ms-1">Commandes</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/paiements`" class="nav-link" :class="{ active: $route.path.includes('/paiements') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">payments</i>
              </div>
              <span class="nav-link-text ms-1">Paiements</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/reservations`" class="nav-link" :class="{ active: $route.path.includes('/reservations') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">event_available</i>
              </div>
              <span class="nav-link-text ms-1">Réservations</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/stocks`" class="nav-link" :class="{ active: $route.path.includes('/stocks') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">inventory</i>
              </div>
              <span class="nav-link-text ms-1">Stocks</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/ventes`" class="nav-link" :class="{ active: $route.path.includes('/ventes') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">point_of_sale</i>
              </div>
              <span class="nav-link-text ms-1">Ventes</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link :to="`/societe/${societe?.id}/factures`" class="nav-link" :class="{ active: $route.path.includes('/factures') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">receipt_long</i>
              </div>
              <span class="nav-link-text ms-1">Factures</span>
            </router-link>
          </li>
          <li class="nav-item" v-if="isAdmin">
            <router-link :to="`/societe/${societe?.id}/employes`" class="nav-link" :class="{ active: $route.path.includes('/employes') }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">group</i>
              </div>
              <span class="nav-link-text ms-1">Employés</span>
            </router-link>
          </li>
        </ul>
      </div>
    </aside>

    <!-- Main content -->
    <main class="main-content position-relative max-height-vh-100 h-100">
      <!-- Navbar -->
      <nav class="navbar navbar-main navbar-expand-lg px-0 mx-4 shadow-none border-radius-xl" id="navbarBlur" navbar-scroll="true">
        <div class="container-fluid py-1 px-3">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb bg-transparent mb-0 pb-0 pt-1 px-0 me-sm-6 me-5">
              <li class="breadcrumb-item text-sm d-flex align-items-center">
                <img 
                  v-if="societe?.logo" 
                  :src="societe.logo" 
                  :alt="societe.nom"
                  class="breadcrumb-logo me-2"
                  @error="handleLogoError"
                >
                <a class="opacity-5 text-dark" href="javascript:;">{{ societe?.nom || 'Société' }}</a>
              </li>
              <li class="breadcrumb-item text-sm text-dark active" aria-current="page">{{ currentPageName }}</li>
            </ol>
          </nav>
          <div class="collapse navbar-collapse mt-sm-0 mt-2 me-md-0 me-sm-4" id="navbar">
            <div class="ms-md-auto pe-md-3 d-flex align-items-center">
              <div class="input-group input-group-outline">
                <label class="form-label">Rechercher...</label>
                <input type="text" class="form-control">
              </div>
            </div>
            <ul class="navbar-nav justify-content-end">
              <li class="nav-item d-flex align-items-center" v-if="isSuperAdmin">
                <router-link to="/superadmin/societes" class="nav-link text-body font-weight-bold px-0 me-3">
                  <i class="material-symbols-rounded me-sm-1">admin_panel_settings</i>
                  <span class="d-sm-inline d-none">Retour SuperAdmin</span>
                </router-link>
              </li>
              <li class="nav-item d-flex align-items-center">
                <a href="#" class="nav-link text-body font-weight-bold px-0">
                  <i class="fa fa-user me-sm-1"></i>
                  <span class="d-sm-inline d-none">{{ user?.nomComplet || 'Utilisateur' }}</span>
                </a>
              </li>
              <li class="nav-item d-xl-none ps-3 d-flex align-items-center">
                <a href="#" class="nav-link text-body p-0" id="iconNavbarSidenav">
                  <div class="sidenav-toggler-inner">
                    <i class="sidenav-toggler-line"></i>
                    <i class="sidenav-toggler-line"></i>
                    <i class="sidenav-toggler-line"></i>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <!-- Page content -->
      <div class="container-fluid py-4">
        <router-view />
      </div>

      <!-- Footer -->
      <Footer />
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { useSocieteStore } from '@/store/societe'
import Footer from '@/components/Footer.vue'

const route = useRoute()
const authStore = useAuthStore()
const societeStore = useSocieteStore()

const user = computed(() => authStore.user)
const societe = computed(() => societeStore.societe)
const isAdmin = computed(() => user.value?.role === 'admin')
const isSuperAdmin = computed(() => user.value?.role === 'superadmin')

// Watch pour détecter les changements de société et recharger le logo
watch(() => societe.value?.logo, (newLogo, oldLogo) => {
  if (newLogo && newLogo !== oldLogo) {
    console.log('🎨 Nouveau logo détecté:', newLogo)
  }
}, { immediate: true })

// Charger la société depuis l'URL si elle n'est pas dans le store
onMounted(async () => {
  const societeId = route.params.id
  
  console.log('🏢 SocieteLayout monté')
  console.log('📍 ID société depuis URL:', societeId)
  console.log('📍 Société dans store:', societeStore.societe?.id)
  
  // Si la société n'est pas chargée et qu'on a un ID dans l'URL
  if (societeId && !societeStore.societe?.id) {
    console.log('🔄 Chargement de la société depuis l\'API...')
    
    try {
      // Charger la société depuis l'API
      await societeStore.fetchSociete(societeId)
      console.log('✅ Société chargée:', societeStore.societe)
    } catch (error) {
      console.error('❌ Erreur chargement société:', error)
    }
  }
})

// Surveiller les changements de route pour charger la nouvelle société si besoin
watch(() => route.params.id, async (newId, oldId) => {
  if (newId && newId !== oldId && newId !== societeStore.societe?.id) {
    console.log('🔄 Changement de société:', oldId, '→', newId)
    try {
      await societeStore.fetchSociete(newId)
    } catch (error) {
      console.error('❌ Erreur chargement société:', error)
    }
  }
})

// Gestion de l'erreur de chargement du logo
function handleLogoError(event) {
  console.warn('❌ Erreur chargement logo:', societe.value?.logo)
  // Remplacer par le logo par défaut
  event.target.src = '/assets/img/logo-ct-dark.png'
}

const currentPageName = computed(() => {
  const path = route.path
  if (path.includes('/dashboard')) return 'Dashboard'
  if (path.includes('/articles')) return 'Articles'
  if (path.includes('/clients')) return 'Clients'
  if (path.includes('/commandes')) return 'Commandes'
  if (path.includes('/paiements')) return 'Paiements'
  if (path.includes('/reservations')) return 'Réservations'
  if (path.includes('/stocks')) return 'Stocks'
  if (path.includes('/ventes')) return 'Ventes'
  if (path.includes('/factures')) return 'Factures'
  if (path.includes('/employes')) return 'Employés'
  return 'Société'
})
</script>

<style scoped>
.societe-layout {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.sidenav {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
  color: white;
}

.sidenav .navbar-brand {
  color: white;
}

.sidenav .sidenav-header {
  padding: 1.5rem 1rem;
}

/* Amélioration du logo centré */
.sidenav .navbar-brand-img {
  max-height: 80px;
  max-width: 80px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  transition: all 0.3s ease;
  display: block;
  margin: 0 auto;
}

.sidenav .navbar-brand-img:hover {
  transform: scale(1.05);
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.25));
}

/* Texte de la société */
.sidenav .sidenav-header h6 {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.3px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.sidenav .sidenav-header p {
  font-size: 11px;
  opacity: 0.8;
  margin-top: 4px;
}

/* Logo dans le breadcrumb */
.breadcrumb-logo {
  width: 24px;
  height: 24px;
  object-fit: contain;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
}

.sidenav .nav-link {
  color: rgba(255, 255, 255, 0.8);
}

.sidenav .nav-link:hover,
.sidenav .nav-link.active {
  color: white;
  background-color: rgba(255, 255, 255, 0.1);
}

.main-content {
  margin-left: 240px;
}

@media (max-width: 1199.98px) {
  .main-content {
    margin-left: 0;
  }
}

</style>

